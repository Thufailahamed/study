"use client";

import { Fragment, type ReactNode } from "react";
import { RichExplanation } from "./rich-explanation";

/**
 * Structured (Paper II) questions arrive as transcribed paragraphs such as
 * "(b) (i) Name the items…\n(ii) What is the purpose…". This module turns them into
 * a stem, lettered parts and roman subparts, and keeps one answer per subpart.
 * Answers are stored as a single text so the API shape stays the same:
 * "## (b)(i)\n…answer…\n\n## (b)(ii)\n…".
 */

type Figure = {url:string;page:number;alt:string;afterParagraph?:number};
export type Transcribed = {paragraphs:string[];figures?:Figure[]};

type Block = {kind:"text";text:string} | {kind:"equation";text:string} | {kind:"figure";figure:Figure} |
  {kind:"options";prefix?:string;options:string[]};
type Sub = {label:string;key:string;body:Block[]};
type Part = {label:string;key:string;intro:Block[];subs:Sub[]};
export type Structure = {stem:Block[];parts:Part[]};
export type AnswerParts = [label:string,subLabels:string[]][];

const ROMAN = /^(?:i|ii|iii|iv|v|vi|vii|viii|ix|x)$/;
const LABEL = /^\(([a-z]{1,4})\)\s*/;
export const EXTRA = "Additional working";

function classify(line:string):Block {
  const text = line.trim();
  const slash = text.indexOf(" / ");
  if (slash > -1 && text.length < 160 && !text.endsWith("?")) {
    const colon = text.indexOf(":");
    const prefix = colon > -1 && colon < slash ? text.slice(0,colon).trim() : undefined;
    const rest = (prefix ? text.slice(colon+1) : text).replace(/\.\s*$/,"");
    const options = rest.split(" / ").map(option => option.trim()).filter(Boolean);
    if (options.length > 1 && options.every(option => option.length < 70)) return {kind:"options",prefix,options};
  }
  if (text.length < 60 && /\s=\s/.test(text) && !/[?]/.test(text) && text.split(/\s+/).length < 12) return {kind:"equation",text:text.replace(/\.\s*$/,"")};
  return {kind:"text",text};
}

export function parseStructure(source:Transcribed):Structure {
  const stem:Block[] = [];
  const parts:Part[] = [];
  let part:Part|undefined, sub:Sub|undefined;
  const target = () => sub ? sub.body : part ? part.intro : stem;

  source.paragraphs.forEach((paragraph,index) => {
    for (const raw of paragraph.split("\n")) {
      let line = raw.trim();
      if (!line) continue;
      let match = LABEL.exec(line);
      // A lettered part, unless it is a roman numeral inside an existing part: "(i)" after "(h)" stays roman.
      if (match && !(ROMAN.test(match[1]) && part) && /^[a-z]$/.test(match[1])) {
        part = {label:match[1],key:`(${match[1]})`,intro:[],subs:[]};
        parts.push(part); sub = undefined;
        line = line.slice(match[0].length);
        match = LABEL.exec(line);
      }
      if (match && ROMAN.test(match[1]) && part) {
        sub = {label:match[1],key:`${part.key}(${match[1]})`,body:[]};
        part.subs.push(sub);
        line = line.slice(match[0].length);
      }
      if (line) target().push(classify(line));
    }
    for (const figure of source.figures ?? []) if ((figure.afterParagraph ?? 0) === index) target().push({kind:"figure",figure});
  });
  return {stem,parts};
}

export function leaves(structure:Structure) {
  return structure.parts.flatMap(part => part.subs.length ? part.subs.map(sub => sub.key) : [part.key]);
}

export function structureFromLabels(labels:AnswerParts):Structure {
  return {stem:[],parts:labels.map(([label,subLabels]) => {
    const key = `(${label})`;
    return {label,key,intro:[],subs:subLabels.map(sub => ({label:sub,key:`${key}(${sub})`,body:[]}))};
  })};
}

export function splitAnswers(text:string):Record<string,string> {
  const answers:Record<string,string> = {};
  let key = EXTRA;
  const buffer:Record<string,string[]> = {};
  for (const line of text.split("\n")) {
    const header = /^## (.+)$/.exec(line);
    if (header) {
      if (buffer[key]?.at(-1) === "") buffer[key].pop();
      key = header[1].trim();
      continue;
    }
    (buffer[key] ??= []).push(line);
  }
  for (const [key,lines] of Object.entries(buffer)) {
    const value = lines.join("\n");
    if (value) answers[key] = value;
  }
  return answers;
}

export function joinAnswers(order:string[],answers:Record<string,string>) {
  return [...order,EXTRA].filter(key => answers[key]?.trim()).map(key => `## ${key}\n${answers[key]}`).join("\n\n");
}

/** Turns "d_w" and "h_l" into subscripts. */
function rich(text:string):ReactNode {
  const pieces = text.split(/([A-Za-z])_([A-Za-z0-9]+)/);
  if (pieces.length === 1) return text;
  const out:ReactNode[] = [];
  for (let i = 0; i < pieces.length; i += 3) {
    out.push(pieces[i]);
    if (i+1 < pieces.length) out.push(<Fragment key={i}>{pieces[i+1]}<sub>{pieces[i+2]}</sub></Fragment>);
  }
  return out;
}

function chosen(answer:string,prefix:string|undefined,option:string) {
  const lines = answer.split("\n").map(line => line.trim().toLowerCase());
  return lines.includes((prefix ? `${prefix}: ${option}` : option).toLowerCase());
}

function choose(answer:string,prefix:string|undefined,option:string,options:string[]) {
  const lines = answer ? answer.split("\n") : [];
  if (prefix) {
    const at = lines.findIndex(line => line.trim().toLowerCase().startsWith(`${prefix.toLowerCase()}:`));
    const value = `${prefix}: ${option}`;
    if (at > -1) lines[at] = value; else lines.push(value);
    return lines.join("\n");
  }
  const at = lines.findIndex(line => options.some(o => o.toLowerCase() === line.trim().toLowerCase()));
  if (at > -1) lines[at] = option; else lines.unshift(option);
  return lines.join("\n");
}

function Blocks({blocks,answer,onAnswer,disabled}:{blocks:Block[];answer?:string;onAnswer?:(value:string) => void;disabled?:boolean}) {
  return <>{blocks.map((block,index) => {
    if (block.kind === "figure") return <figure key={index} className="sq-figure">
      <a href={block.figure.url} target="_blank" rel="noreferrer"><img src={block.figure.url} alt={block.figure.alt} /></a>
    </figure>;
    if (block.kind === "equation") return <p key={index} className="sq-equation">{rich(block.text)}</p>;
    if (block.kind === "options") return <div key={index} className="sq-options" role={onAnswer ? "group" : undefined}
      aria-label={block.prefix ? `Choose for ${block.prefix}` : "Choose one"}>
      {block.prefix && <span className="sq-options-prefix">{block.prefix}</span>}
      {!block.prefix && <span className="sq-options-hint">{onAnswer ? "Choose one" : "Options"}</span>}
      {block.options.map(option => {
        const on = answer !== undefined && chosen(answer,block.prefix,option);
        return onAnswer ? <button key={option} type="button" className={`sq-chip${on ? " on" : ""}`} aria-pressed={on} disabled={disabled}
          onClick={() => onAnswer(choose(answer ?? "",block.prefix,option,block.options))}>{option}</button>
          : <span key={option} className="sq-chip static">{option}</span>;
      })}
    </div>;
    return <p key={index} className="sq-text">{rich(block.text)}</p>;
  })}</>;
}

export function StructuredStem({structure}:{structure:Structure}) {
  if (!structure.stem.length) return null;
  return <div className="sq-stem"><Blocks blocks={structure.stem} /></div>;
}

function AnswerBox({id,label,value,onChange,disabled,readOnly,max}:{
  id:string;label:string;value:string;onChange:(value:string) => void;disabled:boolean;readOnly:boolean;max:number;
}) {
  return <div className="sq-answer">
    <label className="sr-only" htmlFor={id}>Answer {label}</label>
    <textarea id={id} rows={2} value={value} disabled={disabled} readOnly={readOnly} maxLength={max}
      placeholder={readOnly ? "No answer" : `Answer ${label}`} onChange={(event) => onChange(event.target.value)} />
  </div>;
}

export function StructuredParts({structure,text,onChange,disabled,readOnly,limit,idPrefix,explanations}:{
  structure:Structure;text:string;onChange:(text:string) => void;disabled:boolean;readOnly:boolean;limit:number;idPrefix:string;explanations?:Record<string,string>;
}) {
  const answers = splitAnswers(text);
  const order = leaves(structure);
  const used = text.length;
  function set(key:string,value:string) {
    onChange(joinAnswers(order,{...answers,[key]:value}));
  }
  const room = (key:string) => Math.max((answers[key]?.length ?? 0) + limit - used - 16,0);
  const box = (key:string) => <AnswerBox id={`${idPrefix}-${key}`} label={key} value={answers[key] ?? ""}
    onChange={(value) => set(key,value)} disabled={disabled} readOnly={readOnly} max={room(key)} />;
  const explanation = (key:string) => explanations?.[key] ? (
    <div className="feedback pp-feedback sq-explanation" role="status">
      <div className="pp-explanation">
        <strong>Answer</strong>
        <RichExplanation text={explanations[key]} />
      </div>
    </div>
  ) : null;
  const extra = Object.keys(answers).filter(key => key === EXTRA || !order.includes(key));

  return <ol className="sq-parts">
    {structure.parts.map(part => {
      const leaf = !part.subs.length;
      return <li key={part.key} className="sq-part">
        <span className="sq-label" aria-hidden="true">({part.label})</span>
        <div className="sq-part-body">
          <span className="sr-only">Part ({part.label}).</span>
          <Blocks blocks={part.intro} answer={leaf ? answers[part.key] ?? "" : undefined}
            onAnswer={leaf && !readOnly ? (value) => set(part.key,value) : undefined} disabled={disabled} />
          {leaf && box(part.key)}
          {leaf && explanation(part.key)}
          {part.subs.length > 0 && <ol className="sq-subs">
            {part.subs.map(sub => <li key={sub.key} className="sq-sub">
              <span className="sq-label sub" aria-hidden="true">({sub.label})</span>
              <div className="sq-part-body">
                <span className="sr-only">Subpart ({sub.label}).</span>
                <Blocks blocks={sub.body} answer={answers[sub.key] ?? ""} onAnswer={readOnly ? undefined : (value) => set(sub.key,value)} disabled={disabled} />
                {box(sub.key)}
                {explanation(sub.key)}
              </div>
            </li>)}
          </ol>}
        </div>
      </li>;
    })}
    {extra.map(key => <li key={key} className="sq-part extra">
      <span className="sq-label" aria-hidden="true">+</span>
      <div className="sq-part-body"><p className="sq-text muted">{key}</p>{box(key)}</div>
    </li>)}
  </ol>;
}
