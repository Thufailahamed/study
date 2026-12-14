"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, Check, ChevronDown, Clock3, LayoutGrid, List, ListChecks, PenLine, Search, Timer, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api,write } from "@/lib/api";
import { useStudent } from "@/lib/queries";
import { PaperExercise, type Paper, type PaperAnswer, type PaperItem, type Variant } from "./paper-exercise";

interface Attempt { id:string; title:string; deadline:number; submitted_at:number|null; score:number|null; total:number; paper:Paper|null; reading_until:number|null }
interface Assessment { id:string; title:string; minutes:number; demo:number; paper:Paper|null }
interface ExamItem {
  id:string;prompt:string;options:string[];selection:number|null;answer?:number;explanation?:string;
  paper_item:PaperItem|null;response:string|null;variant:Variant|null;accepted?:number[];sketch:PaperAnswer["sketch"]|null;
}
interface AttemptDetail { attempt: Attempt; items: ExamItem[]; serverTime: number }

function paperKind(exam:Assessment) {
  if (!exam.paper) return "Multiple choice";
  return exam.paper.written ? "Structured & essay" : "Multiple choice";
}
const tones = ["blue","sage","lilac","peach"] as const;

type PaperProgress = {answered:number;position:number};

/** Reads the device-saved place for each paper (written by PaperExercise) after mount, so SSR and client agree. */
function usePaperProgress(keys:string[]) {
  const [progress,setProgress] = useState<Record<string,PaperProgress>>({});
  const joined = keys.join(",");
  useEffect(() => {
    const next:Record<string,PaperProgress> = {};
    for (const key of joined ? joined.split(",") : []) {
      try {
        const saved = JSON.parse(window.localStorage.getItem(key) ?? "null") as
          {position?:number;selections?:Record<string,number>;drafts?:Record<string,{text:string;sketch:unknown[]}>} | null;
        if (!saved) continue;
        const answered = Object.keys(saved.selections ?? {}).length +
          Object.values(saved.drafts ?? {}).filter(draft => draft.text.trim() || draft.sketch.length).length;
        if (answered || saved.position) next[key] = {answered,position:saved.position ?? 0};
      } catch { /* unreadable entry: treat as not started */ }
    }
    setProgress(next);
  },[joined]);
  return progress;
}

function splitTitle(title:string) {
  const [head = title,paper = ""] = title.split(" · ");
  const year = /^(\d{4})\s+/.exec(head);
  return {year:year?.[1],subject:year ? head.slice(year[0].length) : head,paper};
}

/** corpus: the transcribed-paper id prefix (e.g. al-physics-en-2025); its "-i"/"-ii" assessments replace the archive answer sheets. */
export type EarlierPaper = {id:string;corpus:string;href:string;label:string;year:string;paperI:string|null;paperII:string|null};

type PaperCardProps = {
  title:string;name:string;subject:string;year?:string;written:boolean;minutes:number;readingMinutes?:number;
  href:string|null;saved?:PaperProgress;fallback?:{href:string;label:string};
};

type PaperEntry = PaperCardProps & {key:string;group:string;earlier:boolean};

function shortSubject(subject:string) {
  return subject.replace(/^A\/L\s+/,"").replace(/\s*\([^)]*\)\s*$/,"").trim();
}

function PaperCard({title,name,subject,year,written,minutes,readingMinutes,href,saved,fallback}:PaperCardProps) {
  return <article className={`pq-paper ${written ? "written" : "mcq"}`}>
    <div className="pq-paper-top">
      <span className="pq-paper-icon" aria-hidden="true">{written ? <PenLine size={19} /> : <ListChecks size={19} />}</span>
      <span className="pq-paper-tag">{subject}{year && <b>{year}</b>}</span>
    </div>
    <h4><span className="sr-only">{title}</span><span aria-hidden="true">{name}</span></h4>
    <ul className="pq-paper-meta">
      <li>{written ? "Structured & essay" : "Multiple choice"}</li>
      <li><Clock3 size={13} /> {minutes} min{readingMinutes ? ` + ${readingMinutes} reading` : ""}</li>
    </ul>
    <div className="pq-paper-foot">
      <p className={`pq-paper-state${saved ? " on" : ""}`}>
        {saved ? <><Check size={14} /> {saved.answered} answered · resume at Q{saved.position+1}</>
          : href ? "Not started" : "Practice not ready yet"}
      </p>
      <div className="pq-paper-actions">
        {href ? <Link className="pq-start" href={href}>{saved ? "Continue" : "Start practice"} <ArrowRight size={16} /></Link>
          : fallback && <Link className="pq-ghost" href={fallback.href}>{fallback.label} <ArrowRight size={15} /></Link>}
      </div>
    </div>
  </article>;
}

function PaperRow({title,name,subject,year,written,minutes,readingMinutes,href,saved,fallback}:PaperCardProps) {
  return <article className={`pq-paper-row ${written ? "written" : "mcq"}`}>
    <span className="pq-paper-icon" aria-hidden="true">{written ? <PenLine size={17} /> : <ListChecks size={17} />}</span>
    <div className="pq-row-main">
      <h4><span className="sr-only">{title}</span><span aria-hidden="true">{subject} · {name}</span></h4>
      <div className="pq-row-sub">
        {year && <span className="pq-row-year">{year}</span>}
        <span>{written ? "Structured & essay" : "Multiple choice"}</span>
        <span className="pq-row-dot" aria-hidden="true">·</span>
        <span><Clock3 size={12} aria-hidden="true" /> {minutes} min{readingMinutes ? ` + ${readingMinutes} reading` : ""}</span>
      </div>
    </div>
    <p className={`pq-paper-state pq-row-state${saved ? " on" : ""}`}>
      {saved ? <><Check size={14} /> {saved.answered} answered · Q{saved.position+1}</>
        : href ? "Not started" : "Not ready"}
    </p>
    <div className="pq-paper-actions">
      {href ? <Link className="pq-start pq-start-sm" href={href}>{saved ? "Continue" : "Start practice"} <ArrowRight size={15} /></Link>
        : fallback && <Link className="pq-ghost pq-ghost-sm" href={fallback.href}>{fallback.label} <ArrowRight size={14} /></Link>}
    </div>
  </article>;
}

const physicsSubject = "A/L Physics (English)";

export function PaperPracticeLinks({earlierPapers}:{earlierPapers:EarlierPaper[]}) {
  const list = useQuery({queryKey:["assessments"],queryFn:() => api<{items:Assessment[]}>("/assessments")});
  const all = list.data?.items.filter(({paper}) => paper) ?? [];
  const byId = new Map(all.map(exam => [exam.id,exam]));
  const archived = new Set(earlierPapers.flatMap(({corpus}) => [`${corpus}-i`,`${corpus}-ii`]));
  const papers = all.filter(({id}) => !archived.has(id));
  const progress = usePaperProgress([
    ...all.map(({id}) => `paper-practice:${id}`),
    ...earlierPapers.flatMap(({id}) => [`paper-answer-sheet:${id}`,`paper-written-practice:${id}`]),
  ]);

  const [search,setSearch] = useState("");
  const [subjectFilter,setSubjectFilter] = useState("all");
  const [kindFilter,setKindFilter] = useState<"all" | "mcq" | "written">("all");
  const [yearFilter,setYearFilter] = useState("all");
  const [view,setView] = useState<"grid" | "list">("list");
  const [showEarlier,setShowEarlier] = useState(false);

  useEffect(() => {
    try {
      const savedView = window.localStorage.getItem("practice-papers-view");
      if (savedView === "list" || savedView === "grid") setView(savedView);
    } catch { /* ignore */ }
  },[]);

  function changeView(next:"grid" | "list") {
    setView(next);
    try { window.localStorage.setItem("practice-papers-view",next); } catch { /* ignore */ }
  }

  const entries:PaperEntry[] = [
    ...papers.map((exam) => {
      const {year,subject,paper} = splitTitle(exam.title);
      return {
        key: exam.id,
        group: year ?? "Latest",
        earlier: false,
        title: exam.title,
        name: paper || exam.title,
        subject,
        year,
        written: Boolean(exam.paper?.written),
        minutes: exam.minutes,
        readingMinutes: exam.paper?.readingMinutes,
        href: `/practice/papers/${exam.id}`,
        saved: progress[`paper-practice:${exam.id}`],
      };
    }),
    ...earlierPapers.flatMap(({id,corpus,href,label,year,paperI,paperII}) =>
      ([["I",paperI,`paper-answer-sheet:${id}`],["II",paperII,`paper-written-practice:${id}`]] as const).map(([part,sheet,sheetKey]) => {
        const full = byId.get(`${corpus}-${part.toLowerCase()}`);
        const written = part === "II";
        return {
          key: `${id}-${part}`,
          group: label,
          earlier: true,
          title: `${label} A/L Physics · Paper ${part}`,
          name: `Paper ${part}`,
          subject: physicsSubject,
          year,
          written,
          minutes: written ? 180 : 120,
          readingMinutes: written ? 10 : undefined,
          href: full ? `/practice/papers/${full.id}` : sheet,
          saved: full ? progress[`paper-practice:${full.id}`] : progress[sheetKey],
          fallback: {href,label:"Open in archive"},
        };
      }),
    ),
  ];

  const subjectOptions = [...new Set(entries.map(item => shortSubject(item.subject)))].sort();
  const yearOptions = [...new Set(entries.map(item => item.group))].sort((a,b) => b.localeCompare(a));
  const hasActiveFilter = Boolean(search.trim()) || subjectFilter !== "all" || kindFilter !== "all" || yearFilter !== "all";
  const includeEarlier = showEarlier || hasActiveFilter;
  const queryText = search.trim().toLowerCase();

  const filtered = entries.filter(item => {
    if (!includeEarlier && item.earlier) return false;
    if (subjectFilter !== "all" && shortSubject(item.subject) !== subjectFilter) return false;
    if (kindFilter === "mcq" && item.written) return false;
    if (kindFilter === "written" && !item.written) return false;
    if (yearFilter !== "all" && item.group !== yearFilter) return false;
    if (queryText) {
      const hay = `${item.title} ${item.subject} ${item.name} ${item.group} ${item.written ? "written structured essay paper ii" : "mcq multiple choice paper i"}`.toLowerCase();
      if (!queryText.split(/\s+/).every(term => hay.includes(term))) return false;
    }
    return true;
  });

  const grouped = new Map<string,PaperEntry[]>();
  for (const item of filtered) {
    const bucket = grouped.get(item.group);
    if (bucket) bucket.push(item);
    else grouped.set(item.group,[item]);
  }
  const sortedGroups = [...grouped.keys()].sort((a,b) => b.localeCompare(a));
  const inProgress = entries.filter(item => item.saved && item.href);

  function clearFilters() {
    setSearch("");
    setSubjectFilter("all");
    setKindFilter("all");
    setYearFilter("all");
  }

  return <section className="pq-section" aria-labelledby="pq-papers-title">
    <div className="pq-section-head">
      <div><p className="pq-kicker">Past papers</p><h2 id="pq-papers-title">Practise the real paper</h2>
        <p>Question by question, at your own pace. Your place is saved on this device.</p></div>
      <div className="pq-head-links">
        <Link className="pq-ghost" href="/practice/physics-archive">Physics paper archive <ArrowRight size={15} /></Link>
        <Link className="pq-ghost" href="/study/exams"><Timer size={15} /> Timed exams</Link>
      </div>
    </div>

    {inProgress.length > 0 && !hasActiveFilter && <div className="pq-resume" aria-label="In progress papers">
      <span className="pq-resume-label">Resume practicing</span>
      <div className="pq-resume-list">
        {inProgress.slice(0,4).map(item => <Link key={item.key} href={item.href!} className="pq-resume-pill">
          <strong>{shortSubject(item.subject)} {item.year} · {item.name}</strong>
          <span>Q{item.saved!.position+1} ({item.saved!.answered} answered)</span>
          <ArrowRight size={13} aria-hidden="true" />
        </Link>)}
      </div>
    </div>}

    <div className="pq-toolbar" role="region" aria-label="Filter and view papers">
      <div className="pq-search">
        <Search size={15} aria-hidden="true" />
        <input type="search" value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="Search papers by subject, year, or type…" aria-label="Search papers" />
        {search && <button type="button" className="pq-search-clear" aria-label="Clear search" onClick={() => setSearch("")}>
          <X size={14} />
        </button>}
      </div>

      <div className="pq-toolbar-controls">
        <div className="pq-seg" role="group" aria-label="Filter by subject">
          <button type="button" aria-pressed={subjectFilter === "all"} onClick={() => setSubjectFilter("all")}>All</button>
          {subjectOptions.map(subj => <button key={subj} type="button" aria-pressed={subjectFilter === subj}
            onClick={() => setSubjectFilter(subj)}>{subj}</button>)}
        </div>

        <div className="pq-seg" role="group" aria-label="Filter by paper type">
          <button type="button" aria-pressed={kindFilter === "all"} onClick={() => setKindFilter("all")}>All types</button>
          <button type="button" aria-pressed={kindFilter === "mcq"} onClick={() => setKindFilter("mcq")}>Paper I (MCQ)</button>
          <button type="button" aria-pressed={kindFilter === "written"} onClick={() => setKindFilter("written")}>Paper II (Written)</button>
        </div>

        <select className="pq-year-select" aria-label="Filter by year" value={yearFilter} onChange={(e) => setYearFilter(e.target.value)}>
          <option value="all">All years</option>
          {yearOptions.map(y => <option key={y} value={y}>{y}</option>)}
        </select>

        <div className="pq-view-toggle" role="group" aria-label="View mode">
          <button type="button" aria-pressed={view === "grid"} title="Grid view" aria-label="Grid view" onClick={() => changeView("grid")}>
            <LayoutGrid size={15} />
          </button>
          <button type="button" aria-pressed={view === "list"} title="List view" aria-label="List view" onClick={() => changeView("list")}>
            <List size={15} />
          </button>
        </div>
      </div>
    </div>

    {list.isPending && <div className="pq-papers"><div className="pq-paper skeleton" /><div className="pq-paper skeleton" /></div>}
    {list.isError && <p role="alert" className="panel">{list.error.message}</p>}

    {!list.isPending && filtered.length === 0 && <div className="panel pq-empty">
      <p>No papers match your current filters.</p>
      <button type="button" className="button secondary" onClick={clearFilters}>Clear filters</button>
    </div>}

    {sortedGroups.map(group => <section className="pq-year" key={group} aria-labelledby={`pq-year-${group}`}>
      <div className="pq-year-head">
        <h3 id={`pq-year-${group}`} className="pq-year-title">{group}</h3>
        <span className="pq-year-count">{grouped.get(group)!.length} {grouped.get(group)!.length === 1 ? "paper" : "papers"}</span>
      </div>
      {view === "grid" ? <div className="pq-papers">
        {grouped.get(group)!.map(({key,...item}) => <PaperCard key={key} {...item} />)}
      </div> : <div className="pq-papers-list">
        {grouped.get(group)!.map(({key,...item}) => <PaperRow key={key} {...item} />)}
      </div>}
    </section>)}

    {earlierPapers.length > 0 && !hasActiveFilter && <button type="button" className="pq-ghost pq-earlier-toggle" aria-expanded={showEarlier}
      onClick={() => setShowEarlier(open => !open)}>
      {showEarlier ? "Hide earlier years" : `Show earlier years (${earlierPapers[earlierPapers.length-1]?.year.slice(0,4)}–${earlierPapers[0]?.year.slice(0,4)})`}
      <ChevronDown size={15} />
    </button>}
  </section>;
}

export function Assessments() {
  const student = useStudent();
  const router = useRouter();
  const list = useQuery({queryKey:["assessments"],queryFn:() => api<{items:Assessment[]}>("/assessments")});
  const history = useQuery({queryKey:["attempt-history"],enabled:Boolean(student.data),queryFn:() => api<{items:Attempt[]}>("/attempts")});
  const start = useMutation({
    mutationFn: ({id,requestKey}:{id:string;requestKey:string}) => api<{id:string}>(`/assessments/${id}/attempts`,write("POST",{requestKey})),
    onSuccess: ({id}) => router.push(`/assessments/${id}`),
  });
  return <div className="stack">
    <div className="actions">
      <Link className="button secondary" href="/practice/physics-archive">
        Browse 2020–2026 Physics papers <ArrowRight size={16} />
      </Link>
    </div>
    {list.isPending && <p role="status" className="panel">Loading assessments…</p>}
    {list.isError && <p role="alert" className="panel">{list.error.message}</p>}
    {list.data?.items.length === 0 && <p className="panel">No assessments have been published.</p>}
    <div className="exam-cards">{list.data?.items.map((exam,index) => <article className={`panel exam-card tone-${tones[index % tones.length]}`} key={exam.id}>
      <div className="exam-card-top">
        <span className={`subject-icon ${tones[index % tones.length]}`} aria-hidden="true">{exam.paper ? exam.paper.written ? <PenLine size={20} /> : <ListChecks size={20} /> : <Timer size={20} />}</span>
        <p className="overline">{exam.demo ? "DEMONSTRATION ASSESSMENT" : "ASSESSMENT"}</p>
      </div>
      <h2>{exam.title}</h2>
      <ul className="paper-card-meta">
        <li><Clock3 size={13} /> {exam.minutes} minutes{Boolean(exam.paper?.readingMinutes) && ` + ${exam.paper?.readingMinutes} minutes reading`}</li>
        <li>{paperKind(exam)}</li>
      </ul>
      <div className="exam-card-actions">
        {student.data ? <button className="button primary" disabled={start.isPending} onClick={() => {
          start.mutate(start.isError && start.variables?.id === exam.id ? start.variables : { id:exam.id,requestKey:crypto.randomUUID() });
        }}>{start.isPending && start.variables?.id === exam.id ? "Starting…" : exam.paper ? "Start paper" : "Start timed attempt"} <ArrowRight size={16} /></button> : <Link className="button primary" href="/login">Sign in to start</Link>}
        {exam.paper && <Link className="button secondary" href={`/practice/papers/${exam.id}`}>Practise this paper</Link>}
      </div>
    </article>)}</div>
    {start.isError && <p role="alert">{start.error.message}</p>}
    {student.data && <section className="stack section">
      <div className="section-title"><div><h2>Your attempts</h2><p>Open an attempt to continue it or review your marks.</p></div></div>
      {history.isError && <p role="alert">{history.error.message}</p>}
      {history.data?.items.length === 0 && <p className="panel muted">Your attempts will appear here.</p>}
      <div className="attempt-list">{history.data?.items.map((attempt) => {
        const pct = attempt.score !== null && attempt.total ? Math.round(attempt.score/attempt.total*100) : null;
        return <Link className="panel source-card attempt-row" href={`/assessments/${attempt.id}`} key={attempt.id}>
          <span className={`attempt-score${attempt.submitted_at ? "" : " open"}`} aria-hidden="true">{attempt.submitted_at ? pct === null ? <Check size={16} /> : `${pct}%` : <Timer size={16} />}</span>
          <div><strong>{attempt.title}</strong><small>{attempt.submitted_at ? attempt.score === null ? "Submitted for self-review" : `${attempt.score}/${attempt.total} scored` : "Open attempt"}</small></div>
          <ArrowRight size={16} />
        </Link>;
      })}</div>
    </section>}
  </div>;
}

export function ExamAttempt({ id }: {id:string}) {
  const client = useQueryClient();
  const key = ["attempt",id];
  const detail = useQuery({queryKey:key,queryFn:() => api<AttemptDetail>(`/attempts/${id}`)});
  const [clock,setClock] = useState(0);
  const [confirm,setConfirm] = useState(false);
  const refetch = detail.refetch;
  useEffect(() => {
    const data = detail.data;
    if (!data || data.attempt.submitted_at) return;
    const began = performance.now();
    const remaining = Math.max(0, data.attempt.deadline - data.serverTime);
    const update = () => setClock(Math.max(0,Math.ceil((remaining - (performance.now()-began))/1000)));
    const tick = window.setInterval(update,250);
    const end = window.setTimeout(() => { window.clearInterval(tick); setClock(0); void refetch(); },remaining+250);
    return () => { window.clearInterval(tick); window.clearTimeout(end); };
  },[detail.data,refetch]);
  const save = useMutation({
    mutationFn: (data: {question:string;selection:number|null}) => api(`/attempts/${id}/answer`,write("PUT",data)),
    onSuccess: () => client.invalidateQueries({queryKey:key}),
  });
  const written = useMutation({
    mutationFn: (data:PaperAnswer & {question:string}) => api(`/attempts/${id}/written`,write("PUT",data)),
    onSuccess: () => client.invalidateQueries({queryKey:key}),
  });
  const submit = useMutation({
    mutationFn: () => api(`/attempts/${id}/submit`,write("POST")),
    onSuccess: async () => {
      setConfirm(false);
      await Promise.all([client.invalidateQueries({queryKey:key}),client.invalidateQueries({queryKey:["attempt-history"]})]);
    },
  });
  if (detail.isPending) return <p role="status" className="panel">Loading your attempt…</p>;
  if (detail.isError) return <p role="alert" className="panel">{detail.error.message}</p>;
  const {attempt,items} = detail.data;
  const finished = Boolean(attempt.submitted_at);
  const reading = Boolean(attempt.reading_until && clock > Math.ceil((attempt.deadline-attempt.reading_until)/1000));
  const busy = save.isPending || written.isPending || submit.isPending;
  const savedCount = items.filter((item) => attempt.paper?.written ? item.response || item.sketch?.length : item.selection !== null).length;
  const limits = attempt.paper?.essayLimits;
  const totalToAnswer = limits
    ? items.filter(({paper_item}) => paper_item?.section === "A").length + limits.B + limits.C
    : attempt.paper?.written ? 8 : items.length;
  const paperItems = items.flatMap((item,index) => item.paper_item ? [{
    ...item.paper_item,number:index+1,
    selection:save.isPending && save.variables?.question === item.id ? save.variables.selection : item.selection,
    response:item.response,variant:item.variant,accepted:item.accepted,explanation:item.explanation,sketch:item.sketch,
  }] : []);
  const low = !finished && clock > 0 && clock <= 300;
  return <div className="stack pp-page">
    <Link className="back-link" href="/study/exams"><ArrowLeft size={16} /> Examinations</Link>
    <div className="page-intro"><div><p className="overline">TIMED ASSESSMENT</p><h1>{attempt.title}</h1>
      <p>{finished ? attempt.paper?.written ? `Submitted. ${savedCount} written responses saved for self-review.` : `Score ${attempt.score} of ${attempt.total}` : `${savedCount} of ${totalToAnswer} saved`}</p></div>
      {finished && attempt.score !== null && attempt.total > 0 && <p className="exam-result" aria-hidden="true"><strong>{Math.round(attempt.score/attempt.total*100)}%</strong><span>score</span></p>}
    </div>
    {!finished && <div className={`exam-bar${low ? " low" : ""}${reading ? " reading" : ""}`}>
      <p className="exam-clock" aria-label="Time remaining"><Clock3 size={18} /> {Math.floor(clock/3600) ? `${Math.floor(clock/3600)}:${String(Math.floor(clock/60)%60).padStart(2,"0")}` : Math.floor(clock/60)}:{String(clock%60).padStart(2,"0")}</p>
      <div className="exam-meter" aria-hidden="true"><span style={{width:`${Math.min(100,savedCount/Math.max(totalToAnswer,1)*100)}%`}} /></div>
      <small>{reading ? "Reading time" : low ? "Under 5 minutes left" : `${savedCount}/${totalToAnswer} saved`}</small>
    </div>}
    {reading && <p className="feedback" role="status">Reading time. Answers open when the 10 minutes end.</p>}
    {attempt.paper ? <PaperExercise paper={attempt.paper} items={paperItems} finished={finished} locked={reading || clock===0} busy={busy} storageKey={`attempt:${id}`}
      onPick={attempt.paper.written ? undefined : (number,selection) => save.mutate({question:`q-${number}`,selection})}
      onWrite={attempt.paper.written ? (number,data) => written.mutate({question:`q-${number}`,...data}) : undefined} /> :
    items.map((item,index) => <article className="panel practice-panel" key={item.id}>
      <fieldset disabled={finished || save.isPending || submit.isPending || clock === 0}>
        <legend>{index+1}. {item.prompt}</legend>
        {item.options.map((option,idx) => <label className={`option ${item.answer === idx ? "correct" : ""} ${item.selection === idx ? "chosen" : ""}`} key={idx}>
          <input type="radio" name={item.id} checked={(save.isPending && save.variables?.question === item.id ? save.variables.selection : item.selection) === idx}
            onChange={() => save.mutate({question:item.id,selection:idx})} />{option}
        </label>)}
      </fieldset>
      {finished && <p className="feedback">{item.explanation}</p>}
    </article>)}
    {save.isError && <p role="alert">{save.error.message}</p>}
    {written.isError && <p role="alert">{written.error.message}</p>}
    {submit.isError && <p role="alert">{submit.error.message}</p>}
    {finished && attempt.paper?.markingSource && <div className="stack">
      <a className="text-link" href={attempt.paper.markingSource} target="_blank" rel="noreferrer">Marking scheme</a>
      {attempt.paper.markingNote && <small className="muted">{attempt.paper.markingNote}</small>}
    </div>}
    {!finished && (confirm ? <div className="panel stack"><strong>Submit this assessment?</strong><p>{attempt.paper?.written ? "Only saved responses will be submitted for self-review." : "Your saved answers will be marked."}</p><div className="actions">
      <button className="button primary" disabled={submit.isPending} onClick={() => submit.mutate()}>Submit now</button>
      <button className="button secondary" disabled={submit.isPending} onClick={() => setConfirm(false)}>Keep working</button>
    </div></div> : <button className="button primary" disabled={busy || (Boolean(attempt.paper) && (reading || clock===0))} onClick={() => setConfirm(true)}>Submit assessment</button>)}
  </div>;
}
