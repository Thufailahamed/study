"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import type { PDFDocumentProxy } from "pdfjs-dist/types/src/display/api";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Clock, Eye, EyeOff, ExternalLink, Flag, Keyboard, LayoutGrid, RotateCcw, Timer, X, XCircle, ZoomIn, ZoomOut } from "lucide-react";
import { Fragment, useEffect, useState, type ReactNode } from "react";
import { ThemeToggle } from "@/components/theme";
import { api } from "@/lib/api";
import { LocalPaperPreview, PdfChoiceImage, type LocalPaper, type PaperRegion, type PdfSource } from "./local-paper-preview";
import { PaperSketch, type Sketch } from "./paper-sketch";
import { RichExplanation } from "./rich-explanation";
import { EXTRA, parseStructure, splitAnswers, structureFromLabels, StructuredParts, StructuredStem, type AnswerParts } from "./structured-question";

export type Paper = {
  publisher:string;code:string;instructions:string;written:boolean;readingMinutes:number;markingSource?:string;
  markingNote?:string;pdfSource?:PdfSource;essayLimits?:{B:number;C:number};
  choiceGroups?:{from:number;through:number;labels:string[]}[];
};
type Scan = {url:string;page:number};
type Transcription = {
  paragraphs:string[];figures?:Array<Scan & {alt:string;afterParagraph?:number}>;choices?:Array<{text:string;figure?:Scan}>;
};
export type Variant = "A" | "B";
export type PaperItem = {
  section?:Variant | "C";diagrams:Scan[];transcription?:Transcription;sourceLink?:Scan;
  regions?:PaperRegion[];solutionPage?:number;amendmentPage?:number;markingAttachmentPage?:number;answerParts?:AnswerParts;
  choiceRegions?:PaperRegion[];explanation?:string;
  alternatives?:{label:Variant;diagrams:Scan[];transcription?:Transcription;sourceLink?:Scan;explanation?:string}[];
};
export type PaperAnswer = {text:string;variant:Variant|null;sketch:Sketch};
export type PaperQuestion = PaperItem & {
  number:number;selection?:number|null;accepted?:number[];response?:string|null;variant?:Variant|null;sketch?:Sketch|null;
};
type Status = "current" | "correct" | "wrong" | "answered" | "open";
type Saved = {position:number;selections:Record<number,number>;checked:Record<number,boolean>;flagged:Record<number,boolean>;drafts?:Record<string,PaperAnswer>;variants?:Record<number,Variant>};

const zooms = [1, 1.35, 1.75, 2.25];

function restore(key?:string):Partial<Saved> {
  if (!key || typeof window === "undefined") return {};
  try { return JSON.parse(window.localStorage.getItem(key) ?? "{}") as Partial<Saved>; } catch { return {}; }
}

function clockText(seconds:number) {
  const h = Math.floor(seconds/3600), m = Math.floor(seconds/60)%60, s = seconds%60;
  return `${h ? `${h}:${String(m).padStart(2,"0")}` : m}:${String(s).padStart(2,"0")}`;
}

/** Full-screen exam-style layout: own header, question rail and sticky footer. */
export type PaperFocus = {title:string;exitHref:string;exitLabel:string;actions?:ReactNode;footnote?:ReactNode};

export function PaperExercise({paper,items,locked = false,busy = false,finished = false,onPick,onWrite,storageKey,localPaper,focus}:{
  paper:Paper;items:PaperQuestion[];locked?:boolean;busy?:boolean;finished?:boolean;
  onPick?:(number:number,selection:number|null) => void;
  onWrite?:(number:number,answer:PaperAnswer) => void;
  storageKey?:string;
  localPaper?:LocalPaper;
  focus?:PaperFocus;
}) {
  const [query] = useState(() => {
    if (typeof window === "undefined") return { q: null as number | null, variant: null as Variant | null };
    const params = new URLSearchParams(window.location.search);
    const q = Number(params.get("q"));
    const v = params.get("variant");
    return { q: Number.isInteger(q) && q > 0 ? q : null, variant: v === "A" || v === "B" ? (v as Variant) : null };
  });
  const [saved] = useState(() => restore(storageKey));
  const [position,setPosition] = useState(() => {
    const fromQuery = query.q ? items.findIndex((item) => item.number === query.q) : -1;
    if (fromQuery >= 0) return fromQuery;
    return Math.min(Math.max(saved.position ?? 0,0),Math.max(items.length-1,0));
  });
  // Practice (no onWrite) keeps written drafts on this device; attempts save through onWrite.
  const [drafts,setDrafts] = useState<Record<string,PaperAnswer>>(() => onWrite ? {} : saved.drafts ?? {});
  const [selections,setSelections] = useState<Record<number,number>>(() => onPick ? {} : saved.selections ?? {});
  const [checked,setChecked] = useState<Record<number,boolean>>(() => onPick ? {} : saved.checked ?? {});
  const [flagged,setFlagged] = useState<Record<number,boolean>>(() => saved.flagged ?? {});
  const keepAlternativeDrafts = Boolean(localPaper && paper.written && !onWrite);
  const [preview,setPreview] = useState<Record<number,Variant>>(() => ({
    ...(keepAlternativeDrafts ? saved.variants : {}),
    ...(query.q && query.variant ? { [query.q]: query.variant } : {}),
  }));
  const [zoom,setZoom] = useState(0);
  const [showOriginal,setShowOriginal] = useState(false);
  const [pdfDocument,setPdfDocument] = useState<PDFDocumentProxy|null>(null);
  const [elapsed,setElapsed] = useState(0);
  const [startedAt,setStartedAt] = useState(() => Date.now());
  // Desktop shows the question rail unless toggled off; narrow screens show it only when toggled on.
  const [railToggled,setRailToggled] = useState(false);
  const practice = !onPick && !onWrite && !finished;

  useEffect(() => {
    if (!storageKey) return;
    const state:Saved = {position,selections:onPick ? {} : selections,checked:onPick ? {} : checked,flagged,
      ...(onWrite ? {} : {drafts}),...(keepAlternativeDrafts ? {variants:preview} : {})};
    try { window.localStorage.setItem(storageKey,JSON.stringify(state)); } catch { /* storage full or blocked */ }
  },[storageKey,position,selections,checked,flagged,onPick,onWrite,drafts,keepAlternativeDrafts,preview]);

  useEffect(() => {
    if (!practice) return;
    const tick = window.setInterval(() => setElapsed(Math.floor((Date.now()-startedAt)/1000)),1000);
    return () => window.clearInterval(tick);
  },[practice,startedAt]);

  const active = items[position];
  const enabled = !locked && !finished && !busy;

  function answered(item:PaperQuestion) {
    if (paper.written) {
      const draft = onWrite ? undefined : drafts[item.number];
      if (keepAlternativeDrafts && item.alternatives) {
        return item.alternatives.some(({label}) => {
          const answer = drafts[`${item.number}.${label}`] ?? (draft?.variant === label ? draft : undefined);
          return Boolean(answer?.text.trim() || answer?.sketch.length);
        });
      }
      return Boolean(draft ? draft.text.trim() || draft.sketch.length : item.response || item.sketch?.length);
    }
    return onPick ? item.selection != null : selections[item.number] !== undefined;
  }
  function status(item:PaperQuestion, index:number):Status {
    if (index === position) return "current";
    const choice = onPick ? item.selection ?? null : selections[item.number] ?? null;
    if ((finished || checked[item.number]) && item.accepted && choice !== null) return item.accepted.includes(choice) ? "correct" : "wrong";
    return answered(item) ? "answered" : "open";
  }
  function go(index:number) {
    setPosition(Math.min(Math.max(index,0),items.length-1));
    setZoom(0);
    setShowOriginal(false);
    if (focus && window.matchMedia("(max-width: 960px)").matches) setRailToggled(false);
    if (focus) document.getElementById("pf-sheet")?.scrollTo({top:0});
  }
  function pick(selection:number) {
    if (!active) return;
    if (onPick) onPick(active.number,selection);
    else {
      setSelections((current) => ({...current,[active.number]:selection}));
      setChecked((current) => ({...current,[active.number]:false}));
    }
  }
  function check() {
    if (!active || onPick || !active.accepted || selections[active.number] === undefined) return;
    setChecked((current) => ({...current,[active.number]:true}));
  }
  function toggleFlag() {
    if (!active) return;
    setFlagged((current) => ({...current,[active.number]:!current[active.number]}));
  }

  useEffect(() => {
    function key(event:KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement;
      const tag = target.tagName;
      if (tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable || (tag === "INPUT" && (target as HTMLInputElement).type !== "radio")) return;
      if (/^[1-5]$/.test(event.key) && !paper.written && enabled) { event.preventDefault(); pick(Number(event.key)-1); }
      else if (event.key === "ArrowRight" && tag !== "INPUT") { event.preventDefault(); go(position+1); }
      else if (event.key === "ArrowLeft" && tag !== "INPUT") { event.preventDefault(); go(position-1); }
      else if (event.key === "Enter" && tag !== "BUTTON" && tag !== "A") { event.preventDefault(); check(); }
      else if (event.key.toLowerCase() === "f" && tag !== "INPUT") toggleFlag();
    }
    window.addEventListener("keydown",key);
    return () => window.removeEventListener("keydown",key);
  });

  if (!active) return null;
  const {number,section} = active;
  const baseDraft = drafts[number] ?? {text:active.response ?? "",variant:active.variant ?? null,sketch:active.sketch ?? []};
  const displayedVariant = keepAlternativeDrafts || finished || locked
    ? preview[number] ?? baseDraft.variant ?? "A" : baseDraft.variant ?? preview[number] ?? "A";
  const separateDraft = keepAlternativeDrafts && active.alternatives;
  const draftKey = separateDraft ? `${number}.${displayedVariant}` : String(number);
  const draft = separateDraft
    ? drafts[draftKey] ?? (baseDraft.variant === displayedVariant ? baseDraft : {text:"",variant:displayedVariant,sketch:[]})
    : baseDraft;
  const source = active.alternatives?.find(({label}) => label === displayedVariant) ?? active;
  const {diagrams:scans,transcription} = source;
  const pdfSource = paper.pdfSource ?? localPaper;
  const chemistryYear = /^AL\/(202[0-6])(?:\(202[2-4]\))?\/02[-/]E-I{1,2}(?:\(NEW\))?$/.exec(paper.code)?.[1];
  const localCopyUrl = process.env.NODE_ENV === "development" && chemistryYear
    ? `/api/local-papers/al-chemistry-en-${chemistryYear}` : undefined;
  const regions = active.regions ?? localPaper?.questions[active.alternatives ? `${number}.${displayedVariant}` : String(number)];
  const pdfPage = active.regions?.[0]?.page;
  const sourceLink = source.sourceLink ?? (pdfPage && pdfSource
    ? {url:`${pdfSource.citation}#page=${pdfPage}`,page:pdfPage} : undefined);
  const choiceLabels = paper.choiceGroups?.find(({from,through}) => number >= from && number <= through)?.labels;
  const markingPdf = paper.markingSource?.split("#")[0];
  const solutionUrl = active.solutionPage && markingPdf ? `${markingPdf}#page=${active.solutionPage}` : undefined;
  const amendmentUrl = active.amendmentPage && markingPdf ? `${markingPdf}#page=${active.amendmentPage}` : undefined;
  const attachmentUrl = active.markingAttachmentPage && markingPdf ? `${markingPdf}#page=${active.markingAttachmentPage}` : undefined;
  const parsed = paper.written && transcription ? parseStructure(transcription)
    : active.answerParts ? structureFromLabels(active.answerParts) : null;
  const structure = parsed && parsed.parts.length > 0 ? parsed : null;
  const picked = onPick ? active.selection ?? null : selections[number] ?? null;
  const activeExplanation = source.explanation ?? active.explanation;
  const showKey = (finished || (!onPick && checked[number])) && active.accepted;
  const showWrittenExplanation = Boolean(paper.written && (finished || (!onPick && checked[number])) && activeExplanation);
  const parsedWrittenExplanations = showWrittenExplanation && structure && activeExplanation ? splitAnswers(activeExplanation) : null;
  const hasPerPartExplanations = Boolean(parsedWrittenExplanations && Object.keys(parsedWrittenExplanations).some(key => key !== EXTRA));
  const verdict = showKey && picked !== null ? showKey.includes(picked) : null;
  function writeDraft(answer:PaperAnswer) {
    setDrafts((current) => ({...current,[draftKey]:answer}));
  }
  const dirty = draft.text.trim() !== (active.response ?? "") || draft.variant !== (active.variant ?? null) ||
    JSON.stringify(draft.sketch) !== JSON.stringify(active.sketch ?? []);

  const answeredCount = items.filter(answered).length;
  const checkedItems = items.filter((item) => (finished || checked[item.number]) && item.accepted && (onPick ? item.selection != null : selections[item.number] !== undefined));
  const correctCount = checkedItems.filter((item) => item.accepted!.includes((onPick ? item.selection : selections[item.number]) as number)).length;
  const flaggedCount = items.filter((item) => flagged[item.number]).length;
  const percent = Math.round(answeredCount/items.length*100);

  function reset() {
    setSelections({}); setChecked({}); setFlagged({}); go(0); setElapsed(0); setStartedAt(Date.now());
  }

  const head = <header className="pp-head">
    <div>
      <p className="overline">{section ? `Part ${section}` : paper.written ? "Structured question" : "Multiple choice"} · {position+1} of {items.length}</p>
      <h2 id="past-paper-question-title">Question {number}</h2>
    </div>
    <button type="button" className={`pp-flag${flagged[number] ? " on" : ""}`} aria-pressed={Boolean(flagged[number])} onClick={toggleFlag}>
      <Flag size={15} /> {flagged[number] ? "Flagged" : "Flag for review"}
    </button>
  </header>;

  const alternatives = active.alternatives && <fieldset className="pp-alts">
    <legend>{finished || locked ? "View alternative" : "Choose an alternative"}</legend>
    <div className="pp-seg">{active.alternatives.map(({label}) => <button key={label} type="button"
      className={displayedVariant === label ? "on" : ""} aria-pressed={displayedVariant === label}
      onClick={() => {
        if (keepAlternativeDrafts || finished || locked) setPreview((current) => ({...current,[number]:label}));
        else writeDraft(draft.variant && draft.variant !== label ? {variant:label,text:"",sketch:[]} : {...draft,variant:label});
      }}>Alternative {label}</button>)}</div>
  </fieldset>;

  const question = <>
    {structure && transcription && <div className="pp-transcription">
      <StructuredStem structure={structure} />
      {scans.length > 0 && <button type="button" className="pp-crop-toggle" aria-expanded={showOriginal} aria-controls="pp-original"
        onClick={() => setShowOriginal(!showOriginal)}>{showOriginal ? <EyeOff size={15} aria-hidden="true" /> : <Eye size={15} aria-hidden="true" />}{showOriginal ? "Hide original paper" : "View original paper"}</button>}
    </div>}
    {transcription && !structure && <div className="pp-transcription">
      {transcription.paragraphs.map((paragraph,index) => <Fragment key={index}>
        <p>{paragraph}</p>
        {transcription.figures?.filter(figure => (figure.afterParagraph ?? 0) === index).map(({url,alt}) =>
          <figure key={url} className="pp-transcribed-figure">
            <a href={url} target="_blank" rel="noreferrer"><img src={url} alt={alt} /></a>
          </figure>)}
      </Fragment>)}
      {scans.length > 0 && <button type="button" className="pp-crop-toggle" aria-expanded={showOriginal} aria-controls="pp-original"
        onClick={() => setShowOriginal(!showOriginal)}>{showOriginal ? <EyeOff size={15} aria-hidden="true" /> : <Eye size={15} aria-hidden="true" />}{showOriginal ? "Hide original paper" : "View original paper"}</button>}
    </div>}
    {pdfSource && <LocalPaperPreview paper={pdfSource} number={number} regions={regions} localCopyUrl={localCopyUrl}
      onDocument={setPdfDocument}
      variant={active.alternatives ? displayedVariant : undefined} />}
    {sourceLink && <div className="pp-transcription">
      <a className="button secondary" href={sourceLink.url} target="_blank" rel="noreferrer">
        Read question in PDF · Page {sourceLink.page} <ExternalLink size={15} />
      </a>
      {!active.accepted && !paper.written && <p className="muted">The marking scan is ambiguous for this question. Your answer is saved for review.</p>}
    </div>}
    {solutionUrl && (practice || finished) && <p className="actions">
      <a className="text-link" href={solutionUrl} target="_blank" rel="noreferrer">Marking scheme for Question {number} <ExternalLink size={14} /></a>
      {amendmentUrl && <a className="text-link" href={amendmentUrl} target="_blank" rel="noreferrer">
        Marking amendment for Question {number} <ExternalLink size={14} />
      </a>}
      {attachmentUrl && <a className="text-link" href={attachmentUrl} target="_blank" rel="noreferrer">
        Marking attachment for Question {number} <ExternalLink size={14} />
      </a>}
    </p>}
    {scans.length > 0 && <div id="pp-original" className="pp-paper" hidden={Boolean(transcription) && !showOriginal}>
      <div className="pp-tools">
        <span>Original paper</span>
        <button type="button" className="icon-button" aria-label="Zoom out" disabled={zoom === 0} onClick={() => setZoom(zoom-1)}><ZoomOut size={16} /></button>
        <button type="button" className="icon-button" aria-label="Zoom in" disabled={zoom === zooms.length-1} onClick={() => setZoom(zoom+1)}><ZoomIn size={16} /></button>
        {scans[0] && <a className="icon-button" href={scans[0].url} target="_blank" rel="noreferrer" aria-label="Open scan at full size"><ExternalLink size={15} /></a>}
      </div>
      <div className="pp-scroll">
        {scans.map(({url,page}) =>
          <a key={url} href={url} target="_blank" rel="noreferrer" className="past-paper-scan" style={{width:`${zooms[zoom]*100}%`}}>
            <img src={url} alt={`Original Question ${number} scan, PDF page ${page}. Open at full size.`} />
          </a>)}
      </div>
    </div>}
  </>;

  const answer = <>
    {paper.written ? <div className="form stack pp-written">
      {structure ? <StructuredParts key={`parts:${number}:${displayedVariant}`} structure={structure} idPrefix={`q${number}`} limit={12000}
        text={finished ? active.response ?? "" : draft.text} disabled={!enabled && !finished} readOnly={finished}
        explanations={parsedWrittenExplanations ?? undefined}
        onChange={(text) => writeDraft({...draft,text,variant:active.alternatives ? displayedVariant : null})} />
      : <label>Your written response<textarea rows={focus ? 12 : 9} maxLength={12000} disabled={!enabled}
        placeholder="Include the subpart labels and show your working."
        value={finished ? active.response ?? "" : draft.text}
        onChange={(event) => writeDraft({...draft,text:event.target.value,variant:active.alternatives ? displayedVariant : null})} /></label>}
      {!finished && <small className="pp-count">{draft.text.length.toLocaleString()} / 12,000 characters</small>}
      <PaperSketch key={`${number}:${displayedVariant}`} value={finished ? active.sketch ?? [] : draft.sketch} locked={!enabled}
        onChange={(sketch) => writeDraft({...draft,sketch,variant:active.alternatives ? displayedVariant : null})} />
      {finished && active.variant && <p>Saved alternative {active.variant}</p>}
      {!finished && onWrite && <div className="actions">
        <button type="button" className="button primary" disabled={!enabled || !dirty}
          onClick={() => onWrite(number,draft)}>Save response</button>
        {dirty && <small className="pp-unsaved">Unsaved changes</small>}
        {(active.response || active.sketch?.length) && !dirty && <small role="status" className="pp-saved"><Check size={14} />Response saved</small>}
      </div>}
      {!onWrite && <p className="muted pp-written-note">{structure ? "Answers are saved on this device as you type. Compare them with the marking scheme to self-review." : "Use the printed subpart labels to review your working. Written responses are for self-review."}</p>}
      {(practice || finished) && <WrittenRubricGuidance questionNumber={number} responseText={finished ? active.response ?? "" : draft.text} answerParts={active.answerParts ?? []} />}
    </div> : <fieldset disabled={!enabled} className="pp-answer">
      <legend>Your answer</legend>
      <div className={`past-paper-choices pp-choices${transcription?.choices || choiceLabels || active.choiceRegions ? " pp-transcribed-choices" : ""}`}>{[0,1,2,3,4].map(choice => {
        const key = showKey && showKey.includes(choice);
        const miss = showKey && picked === choice && !showKey.includes(choice);
        const option = transcription?.choices?.[choice];
        const label = option?.text ?? choiceLabels?.[choice];
        const pdfChoice = active.choiceRegions?.[choice];
        return <label key={choice} className={`pp-choice${picked === choice ? " chosen" : ""}${key ? " correct" : ""}${miss ? " wrong" : ""}`}>
          <input type="radio" name={`paper-choice-${number}`}
            aria-label={label ? `Option ${choice+1}. ${label}` : pdfChoice ? `Option ${choice+1}` : undefined}
            checked={picked === choice} onChange={() => pick(choice)} />
          <span className="pp-num" aria-hidden="true">{choice+1}</span>
          <span className="pp-label">{pdfDocument && pdfChoice
            ? <PdfChoiceImage key={`${number}:${choice}`} region={pdfChoice} pdf={pdfDocument} />
            : label ?? `Option ${choice+1}`}</span>
          {option?.figure && <img className="pp-choice-figure" src={option.figure.url} alt="" />}
          {key && <Check className="pp-mark" size={16} aria-hidden="true" />}
          {miss && <X className="pp-mark" size={16} aria-hidden="true" />}
        </label>;
      })}</div>
    </fieldset>}

    {showKey && <div className={`feedback pp-feedback${verdict === false ? " wrong" : ""}`} role="status">
      <p className="pp-feedback-head">
        {verdict === true && <CheckCircle2 size={17} aria-hidden="true" className="pp-feedback-icon" />}
        {verdict === false && <XCircle size={17} aria-hidden="true" className="pp-feedback-icon" />}
        <span>
          {picked !== null && (showKey.includes(picked) ? "Correct. " : "Incorrect. ")}
          {showKey.length === 5 ? "All five options accepted." : `Accepted ${showKey.length === 1 ? "option" : "options"} ${showKey.map(n => n+1).join(", ")}.`}
        </span>
      </p>
      {activeExplanation && <div className="pp-explanation">
        <strong>How to solve this</strong>
        <RichExplanation text={activeExplanation} />
      </div>}
    </div>}
    {showWrittenExplanation && activeExplanation && !hasPerPartExplanations && <div className="feedback pp-feedback" role="status">
      <div className="pp-explanation">
        <strong>How to solve this</strong>
        <RichExplanation text={activeExplanation} />
      </div>
    </div>}
  </>;

  const foot = <footer className="pp-foot">
    <button type="button" className="button secondary" disabled={position === 0} onClick={() => go(position-1)}><ArrowLeft size={16} /> {focus ? "Previous" : "Previous question"}</button>
    <div className="pp-foot-mid">
      {!paper.written && onPick && picked !== null && enabled && <button type="button" className="button secondary" onClick={() => onPick(number,null)}>Clear answer</button>}
      {!paper.written && !onPick && active.accepted && !finished && <button type="button" className="button primary" disabled={picked === null || Boolean(checked[number])}
        onClick={check}>Check answer</button>}
      {paper.written && !onPick && activeExplanation && !finished && <button type="button" className="button secondary"
        onClick={() => setChecked((current) => ({...current,[number]:!current[number]}))}>
        {checked[number] ? "Hide explanation" : "Show explanation"}
      </button>}
    </div>
    <button type="button" className="button primary" disabled={position+1 === items.length} onClick={() => go(position+1)}>{focus ? "Next" : "Next question"} <ArrowRight size={16} /></button>
  </footer>;

  const navigator = <>
    <div className="pp-grid">
      {items.map((item,index) => {
        const state = status(item,index);
        return <button type="button" key={item.number} className={`pp-cell ${state}${flagged[item.number] ? " flag" : ""}`}
          aria-current={index === position ? "step" : undefined} aria-label={`Question ${item.number}, ${state === "current" ? "current" : state}${flagged[item.number] ? ", flagged" : ""}`}
          onClick={() => go(index)}>{item.number}</button>;
      })}
    </div>
    <ul className="pp-legend" aria-hidden="true">
      <li><i className="answered" />Answered</li>
      {!paper.written && (practice || finished) && <><li><i className="correct" />Correct</li><li><i className="wrong" />Wrong</li></>}
      <li><i className="flag" />Flagged</li>
    </ul>
  </>;

  const instructions = <details className="panel pp-info">
    <summary>Paper instructions</summary>
    <p>{paper.instructions}</p>
    <small>{paper.publisher} · {paper.code}</small>
  </details>;
  const periodicTableUrl = pdfSource?.periodicTableUrl ?? (pdfSource?.periodicTablePage
    ? `${pdfSource.citation}#page=${pdfSource.periodicTablePage}` : undefined);
  const periodicTable = periodicTableUrl && <a className="text-link pf-source"
    href={periodicTableUrl} target="_blank" rel="noreferrer">
    Periodic table <ExternalLink size={14} />
  </a>;
  const keys = !paper.written && enabled && <p className="pp-keys"><Keyboard size={14} /> <span><kbd>1</kbd>–<kbd>5</kbd> choose · <kbd>Enter</kbd> check · <kbd>←</kbd><kbd>→</kbd> move · <kbd>F</kbd> flag</span></p>;
  const startOver = practice && (answeredCount > 0 || flaggedCount > 0) && <button type="button" className="text-link pp-reset" onClick={reset}><RotateCcw size={14} /> Start over</button>;

  if (focus) return <div className={`pf${railToggled ? " rail-toggled" : ""}${paper.written ? " written" : ""}`}>
    <header className="pf-top">
      <div className="pf-nav-group">
        <Link href={focus.exitHref} className="icon-button pf-exit" aria-label={focus.exitLabel} title={focus.exitLabel}><X size={17} /></Link>
        <button type="button" className="icon-button pf-rail-toggle" aria-controls="pf-rail" aria-label="Toggle question list" title="Question list"
          onClick={() => setRailToggled(!railToggled)}><LayoutGrid size={16} /></button>
      </div>
      <span className="pf-vdiv" aria-hidden="true" />
      <div className="pf-title">
        <strong>{focus.title}</strong>
        <span><i className="pf-dot" aria-hidden="true" />Question {position+1} of {items.length}{section ? ` · Part ${section}` : ""}</span>
      </div>
      <div className="pf-stats" aria-label="Progress">
        <span className="pf-stat"><span><strong>{answeredCount}</strong>/{items.length}</span> answered</span>
        {(practice || finished) && !paper.written && checkedItems.length > 0 &&
          <span className="pf-stat good"><Check size={13} strokeWidth={2.5} aria-hidden="true" /><span><strong>{correctCount}</strong>/{checkedItems.length}</span> correct</span>}
        {flaggedCount > 0 && <span className="pf-stat flagged"><Flag size={12} aria-hidden="true" /><strong>{flaggedCount}</strong> flagged</span>}
        {practice && <span className="pf-stat time" title="Time this session"><Clock size={13} aria-hidden="true" />{clockText(elapsed)}</span>}
      </div>
      <div className="pf-actions">{focus.actions}<ThemeToggle className="icon-button" /></div>
      <div className="pf-progress" role="progressbar" aria-label="Answered" aria-valuemin={0} aria-valuemax={items.length} aria-valuenow={answeredCount}>
        <span style={{width:`${percent}%`}} />
      </div>
    </header>
    <div className="pf-body">
      <aside id="pf-rail" className="pf-rail" aria-label="Questions">
        <div className="pf-rail-head"><strong>Questions</strong><span>{answeredCount} of {items.length} answered</span></div>
        {navigator}
        {instructions}
        {periodicTable}
        {keys}
        {startOver}
        {focus.footnote}
      </aside>
      <button type="button" className="pf-scrim" aria-label="Close question list" tabIndex={-1} onClick={() => setRailToggled(false)} />
      <main id="main" className="pf-stage">
        <div id="pf-sheet" className={`pf-sheet ${structure && transcription && !structure.stem.length ? "pf-single" : "pf-split"}`}>
          <section className="pf-q past-paper-question" aria-labelledby="past-paper-question-title">
            {head}
            {alternatives}
            {question}
          </section>
          <section className="pf-a" aria-label="Your answer" key={`a${number}`}>
            {structure && <p className="overline pf-a-title">Answer each part</p>}
            {answer}
          </section>
        </div>
        {foot}
      </main>
    </div>
  </div>;

  return <div className="pp">
    <article className="panel past-paper-question pp-main" aria-labelledby="past-paper-question-title">
      <div className="pp-bar" aria-hidden="true"><span style={{width:`${(position+1)/items.length*100}%`}} /></div>
      {head}
      {alternatives}
      {question}
      {answer}
      {foot}
    </article>
    <aside className="pp-rail" aria-label="Paper progress">
      <div className="panel pp-progress">
        <div className="pp-ring" style={{["--p" as string]:percent}} aria-hidden="true"><strong>{percent}%</strong></div>
        <div className="pp-figures">
          <p><strong>{answeredCount}</strong><span>/{items.length} answered</span></p>
          {(practice || finished) && !paper.written && <p className="pp-good"><Check size={14} /><span>{correctCount} correct of {checkedItems.length} checked</span></p>}
          {flaggedCount > 0 && <p className="pp-flagged"><Flag size={13} /><span>{flaggedCount} flagged</span></p>}
          {practice && <p className="pp-time"><Timer size={14} /><span>{clockText(elapsed)} this session</span></p>}
        </div>
      </div>
      <div className="panel pp-nav">
        <label className="inline-label pp-jump">Go to question<select value={position} onChange={(event) => go(Number(event.target.value))}>
          {items.map((item,index) => <option key={item.number} value={index}>Question {item.number}{item.section ? ` · Part ${item.section}` : ""}{answered(item) ? " · Answered" : ""}{flagged[item.number] ? " · Flagged" : ""}</option>)}
        </select></label>
        {navigator}
      </div>
      {instructions}
      {periodicTable}
      {keys}
      {startOver}
    </aside>
  </div>;
}

function WrittenRubricGuidance({ questionNumber, responseText, answerParts }: {
  questionNumber: number;
  responseText: string;
  answerParts: AnswerParts;
}) {
  const criteria = answerParts.flatMap(([label, lines]) =>
    lines.length ? lines.map((line, idx) => ({ id: `${label}:${idx}`, text: `${label}: ${line}` })) : [{ id: label, text: label }],
  );
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const checkedCount = Object.values(checked).filter(Boolean).length;
  const wordCount = responseText.trim() ? responseText.trim().split(/\s+/).length : 0;

  const hint = wordCount === 0
    ? "Guidance: Draft your working above first, then tick each marking-scheme criterion you satisfied."
    : wordCount < 15
      ? "Guidance: Your response is brief — verify you included intermediate equations, SI units, and final values."
      : criteria.length > 0 && checkedCount < criteria.length
        ? `Guidance: You checked ${checkedCount} of ${criteria.length} marking-scheme points. Review unchecked subparts for missed method/accuracy marks.`
        : "Guidance: All listed marking-scheme checkpoints are ticked. Double-check units and significant figures.";

  return <div className="panel stack" aria-label={`Self-marking rubric for Question ${questionNumber}`}>
    <div className="actions" style={{ justifyContent: "space-between" }}>
      <strong>Rubric Self-Marking (Guidance Only)</strong>
      {criteria.length > 0 && <span className="mode-tag">{checkedCount}/{criteria.length} points</span>}
    </div>
    <small className="muted">Self-marking guidance only — not an official Department of Examinations score.</small>
    {criteria.length > 0 ? (
      <div className="stack">
        {criteria.map((c) => (
          <label key={c.id} className="actions" style={{ alignItems: "flex-start", gap: 8 }}>
            <input type="checkbox" checked={Boolean(checked[c.id])}
              onChange={(e) => setChecked((prev) => ({ ...prev, [c.id]: e.target.checked }))} />
            <span>{c.text}</span>
          </label>
        ))}
      </div>
    ) : (
      <small className="muted">No itemized marking-scheme checkpoints loaded for this question; use the linked marking scheme PDF to self-review.</small>
    )}
    <p className="muted">{hint}</p>
  </div>;
}

export function PaperPractice({id}:{id:string}) {
  const practice = useQuery({
    queryKey:["paper-practice",id],
    queryFn:() => api<{title:string;paper:Paper;items:PaperQuestion[]}>(`/assessments/${id}/practice`),
  });
  if (practice.isPending) return <div className="pf-status"><p role="status">Loading practice paper…</p></div>;
  if (practice.isError) return <div className="pf-status"><p role="alert">{practice.error.message}</p>
    <Link href="/study/practice" className="button secondary"><ArrowLeft size={16} /> Practice questions</Link></div>;
  const {title,paper,items} = practice.data;
  return <PaperExercise paper={paper} items={items} storageKey={`paper-practice:${id}`} focus={{
    title,exitHref:"/study/practice",exitLabel:"Exit to practice questions",
    actions:<Link className="button secondary pf-timed" href="/study/exams"><Timer size={16} /><span>Take it timed</span></Link>,
    footnote:paper.markingSource && <div className="stack">
      <a className="text-link pf-source" href={paper.markingSource} target="_blank" rel="noreferrer">
        Marking scheme <ExternalLink size={13} />
      </a>
      {paper.markingNote && <small className="muted">{paper.markingNote}</small>}
    </div>,
  }} />;
}
