"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowRight, BellRing, BookOpenCheck, CalendarDays, Check, Clock3, GraduationCap, LayoutGrid, List, Lock, MoreHorizontal,
  NotebookPen, Pin, Play, Plus, Route, Search, Settings2, Sparkles, Trash2, X,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import type { Catalogue, Student } from "@study/curriculum";
import { api, write } from "@/lib/api";
import { useCatalogue, useStudent } from "@/lib/queries";

type Lesson = {id:string;title:string;subject:string;subjectId:string;minutes:number};
type Plan = {
  days:{date:string;minutes:number;lessons:Lesson[]}[];examDate:string|null;
  progress:{completed:number;remaining:number};recent:(Lesson & {completedAt:string})[];
};
type Kind = "task" | "revision" | "mock" | "reminder";
type PlannerEvent = {id:string;kind:Kind;title:string;note:string;date:string;time:string|null;done:boolean};
type View = "path" | "list" | "week";
type Step = Lesson & {state:"done" | "current" | "upcoming";date?:string};

const kinds:Record<Kind | "exam",{label:string;icon:typeof Pin}> = {
  task: {label:"Task",icon:Pin},
  revision: {label:"Revision",icon:NotebookPen},
  mock: {label:"Mock exam",icon:BookOpenCheck},
  reminder: {label:"Reminder",icon:BellRing},
  exam: {label:"Examination",icon:GraduationCap},
};

const sriLankaToday = () => new Date(Date.now()+330*60_000).toISOString().slice(0,10);
const day = (date:string) => new Date(`${date.slice(0,10)}T00:00:00Z`);
const shortDate = (date:string) => {
  const d = day(date);
  return `${new Intl.DateTimeFormat("en",{weekday:"short",timeZone:"UTC"}).format(d).slice(0,2)}, ${String(d.getUTCDate()).padStart(2,"0")}.${String(d.getUTCMonth()+1).padStart(2,"0")}`;
};
const longDate = (date:string) => new Intl.DateTimeFormat("en-LK",{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"}).format(day(date));
const daysBetween = (from:string,to:string) => Math.round((day(to).getTime()-day(from).getTime())/86_400_000);
const relative = (date:string,today:string) => {
  const diff = daysBetween(today,date);
  return diff === 0 ? "Today" : diff === 1 ? "Tomorrow" : diff > 1 && diff < 7 ? new Intl.DateTimeFormat("en",{weekday:"long",timeZone:"UTC"}).format(day(date)) : shortDate(date);
};

export function StudyPlanner() {
  const student = useStudent();
  const catalogue = useCatalogue();
  if (student.isError) return <p role="alert" className="panel">{student.error.message}</p>;
  if (student.isPending || catalogue.isPending) return <div className="pl-loading" role="status">Loading your planner…</div>;
  if (catalogue.isError) return <p role="alert" className="panel">{catalogue.error.message}</p>;
  if (!student.data) return <div className="pl-empty-state">
    <span className="pl-sticker" aria-hidden="true">🗓️</span>
    <h1>Your study plan lives here</h1>
    <p>Sign in to get a day-by-day plan to exam day, track completed lessons and keep your own tasks and reminders.</p>
    <Link className="pl-btn dark" href="/login">Sign in <ArrowRight size={16} /></Link>
  </div>;
  if (!student.data.profile) return <div className="pl-onboard">
    <header className="pl-onboard-head">
      <span className="pl-sticker" aria-hidden="true">🧭</span>
      <div><h1>Set up your study plan</h1><p>Tell us what you’re preparing for. We’ll spread the lessons across the days you can study.</p></div>
    </header>
    <StudyPreferences catalogue={catalogue.data} user={student.data} />
  </div>;
  return <PlannerBoard catalogue={catalogue.data} user={student.data} />;
}

function PlannerBoard({catalogue,user}:{catalogue:Catalogue;user:Student}) {
  const client = useQueryClient();
  const plan = useQuery({queryKey:["study-plans"],queryFn:() => api<Plan>("/study-plans")});
  const events = useQuery({queryKey:["planner-events"],queryFn:() => api<{items:PlannerEvent[]}>("/planner/events")});
  const [view,setView] = useState<View>("path");
  const [query,setQuery] = useState("");
  const [composer,setComposer] = useState<{kind:Kind;date?:string} | null>(null);
  const [showSettings,setShowSettings] = useState(false);
  const today = sriLankaToday();

  useEffect(() => {
    try { const saved = localStorage.getItem("planner-view"); if (saved === "path" || saved === "list" || saved === "week") setView(saved); } catch { /* ignore */ }
  },[]);
  function changeView(next:View) { setView(next); try { localStorage.setItem("planner-view",next); } catch { /* ignore */ } }

  const complete = useMutation({
    mutationFn:(lesson:string) => api(`/progress/${lesson}`,write("PUT")),
    onSuccess:() => Promise.all([client.invalidateQueries({queryKey:["study-plans"]}),client.invalidateQueries({queryKey:["student"]})]),
  });

  const q = query.trim().toLowerCase();
  const match = (...text:string[]) => !q || text.join(" ").toLowerCase().includes(q);
  const steps:Step[] = useMemo(() => {
    if (!plan.data) return [];
    const done = [...plan.data.recent].reverse().map(lesson => ({...lesson,state:"done" as const}));
    const upcoming = plan.data.days.flatMap(({date,lessons}) => lessons.map(lesson => ({...lesson,date,state:"upcoming" as const})));
    const merged:Step[] = [...done,...upcoming];
    const first = merged.findIndex(step => step.state === "upcoming");
    if (first >= 0) merged[first] = {...merged[first],state:"current"};
    return merged;
  },[plan.data]);
  const visibleSteps = steps.filter(step => match(step.title,step.subject));
  const allEvents = useMemo(() => {
    const items = (events.data?.items ?? []).map(item => ({...item,source:"user" as const}));
    const exam = plan.data?.examDate;
    return exam ? [...items,{id:"exam",kind:"exam" as const,title:"A/L examination begins",note:`${daysBetween(today,exam)} days to go. Keep revision steady and sleep well the week before.`,date:exam,time:null,done:false,source:"exam" as const}]
      .sort((a,b) => a.date.localeCompare(b.date) || (a.time ?? "99").localeCompare(b.time ?? "99")) : items;
  },[events.data,plan.data?.examDate,today]);
  const visibleEvents = allEvents.filter(item => match(item.title,item.note,kinds[item.kind].label));
  const progress = plan.data?.progress ?? {completed:0,remaining:0};
  const total = progress.completed+progress.remaining;
  const examIn = plan.data?.examDate ? daysBetween(today,plan.data.examDate) : null;
  const openTasks = allEvents.filter(item => !item.done && item.source === "user").length;

  return <div className="pl-board">
    <section className="pl-main" aria-labelledby="pl-title">
      <header className="pl-head">
        <h1 id="pl-title">My Study Plan <span aria-hidden="true">⏰</span></h1>
        <div className="pl-head-tools">
          <label className="pl-search"><Search size={18} aria-hidden="true" />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search lessons and events" aria-label="Search lessons and events" />
            {query && <button type="button" aria-label="Clear search" onClick={() => setQuery("")}><X size={14} /></button>}
          </label>
          <button type="button" className={`pl-round${showSettings ? " on" : ""}`} aria-expanded={showSettings} aria-label="Plan settings" title="Plan settings" onClick={() => setShowSettings(open => !open)}><Settings2 size={18} /></button>
        </div>
      </header>

      {showSettings && <div className="pl-settings"><StudyPreferences catalogue={catalogue} user={user} onSaved={() => setShowSettings(false)} /></div>}

      <div className="pl-body">
        <nav className="pl-rail" aria-label="Planner view">
          <div className="pl-rail-group" role="group" aria-label="View">
            <button type="button" aria-pressed={view === "path"} title="Learning path" aria-label="Learning path" onClick={() => changeView("path")}><Route size={18} /></button>
            <button type="button" aria-pressed={view === "list"} title="Day by day" aria-label="Day by day" onClick={() => changeView("list")}><List size={18} /></button>
            <button type="button" aria-pressed={view === "week"} title="Week grid" aria-label="Week grid" onClick={() => changeView("week")}><LayoutGrid size={18} /></button>
          </div>
          <div className="pl-rail-bottom">
            {examIn !== null && examIn >= 0 && <div className="pl-countdown" title={`${examIn} days until your examination`}>
              <b>{examIn}</b><span aria-hidden="true">🔔</span><small>days</small>
            </div>}
            <div className="pl-rail-group">
              <button type="button" title="Add task" aria-label="Add task" onClick={() => setComposer({kind:"task"})}><Plus size={18} /></button>
              <button type="button" title="Plan settings" aria-label="Plan settings" onClick={() => setShowSettings(open => !open)}><Settings2 size={17} /></button>
            </div>
          </div>
        </nav>

        <div className="pl-content">
          <div className="pl-stats" aria-label="Lesson progress">
            <div className="pl-stat blue"><b>{total}</b><span>Total</span></div>
            <div className="pl-stat green">{progress.completed > 0 && <i aria-hidden="true">🎉</i>}<b>{progress.completed}</b><span>Completed</span></div>
            <div className="pl-stat dashed"><b>{progress.remaining}</b><span>Upcoming</span></div>
            <div className="pl-stat-meter" aria-hidden="true"><span style={{width:`${total ? progress.completed/total*100 : 0}%`}} /></div>
          </div>

          {plan.isPending && <div className="pl-loading" role="status">Making your study plan…</div>}
          {plan.isError && <p role="alert" className="panel">{plan.error.message}</p>}
          {plan.data && visibleSteps.length === 0 && <div className="pl-none">
            <span aria-hidden="true">{q ? "🔎" : "🏁"}</span>
            <p>{q ? "No lessons match your search." : "Nothing left to schedule this week. Add revision or a mock exam from the dock below."}</p>
          </div>}

          {plan.data && view === "path" && <PathView steps={visibleSteps} today={today} onComplete={(id) => complete.mutate(id)} busy={complete.isPending ? complete.variables : undefined} />}
          {plan.data && view === "list" && <ListView plan={plan.data} events={visibleEvents} match={match} today={today} onComplete={(id) => complete.mutate(id)} />}
          {plan.data && view === "week" && <WeekView plan={plan.data} events={visibleEvents} match={match} today={today} onAdd={(date) => setComposer({kind:"task",date})} />}
          {complete.isError && <p role="alert" className="pl-error">{complete.error.message}</p>}
        </div>
      </div>

      <div className="pl-dock" role="toolbar" aria-label="Add to your plan">
        {(["task","revision","mock","reminder"] as const).map(kind => {
          const Icon = kinds[kind].icon;
          return <button key={kind} type="button" className={`pl-dock-btn ${kind}`} title={`Add ${kinds[kind].label.toLowerCase()}`} aria-label={`Add ${kinds[kind].label.toLowerCase()}`} onClick={() => setComposer({kind})}><Icon size={18} /></button>;
        })}
        <Link className="pl-dock-btn lesson" href="/study/subjects" title="Browse lessons" aria-label="Browse lessons"><CalendarDays size={18} /></Link>
        <button type="button" className="pl-dock-btn add" title="New event" aria-label="New event" onClick={() => setComposer({kind:"task"})}><Plus size={20} /></button>
      </div>
    </section>

    <aside className="pl-events" aria-labelledby="pl-events-title">
      <header className="pl-events-head">
        <h2 id="pl-events-title">My Events <span aria-hidden="true">🧐</span></h2>
        {openTasks > 0 && <span className="pl-pill">{openTasks} open</span>}
      </header>
      {events.isError && <p role="alert" className="pl-error">{events.error.message}</p>}
      <div className="pl-event-list">
        {visibleEvents.map((item,index) => <EventCard key={item.id} item={item} today={today} tilt={index === visibleEvents.length-1 && index > 1} />)}
        <button type="button" className="pl-event-add" onClick={() => setComposer({kind:"task"})}>
          <Plus size={18} /> <span>Add an event</span>
        </button>
      </div>
    </aside>

    {composer && <Composer initial={composer} today={today} onClose={() => setComposer(null)} />}
  </div>;
}

function StepActions({step,onComplete,busy}:{step:Step;onComplete:(id:string) => void;busy:boolean}) {
  return <div className="pl-actions">
    <Link className="pl-icon-btn" href={`/subjects/${step.subjectId}#${step.id}`} aria-label={`Open ${step.title}`} title="Open lesson"><MoreHorizontal size={16} /></Link>
    {step.state !== "done" && <button type="button" className="pl-icon-btn dark" disabled={busy} onClick={() => onComplete(step.id)} aria-label={`Mark ${step.title} complete`} title="Mark complete">
      <Check size={16} /></button>}
  </div>;
}

function PathView({steps,today,onComplete,busy}:{steps:Step[];today:string;onComplete:(id:string) => void;busy?:string}) {
  return <ol className="pl-path">
    {steps.map((step,index) => {
      const side = index % 2 ? "right" : "left";
      const style = {gridRow:`${index+1} / span 2`};
      if (step.state === "current") return <li key={step.id} className={`pl-step current ${side}`} style={style}>
        <span className="pl-step-dot" aria-hidden="true" />
        <span className="pl-note" aria-hidden="true">♪</span>
        <p className="pl-step-kicker">{step.subject}</p>
        <h3>{step.title}</h3>
        <p className="pl-step-text">Your next lesson. About {step.minutes} minutes of reading and practice.</p>
        <Link className="pl-play" href={`/subjects/${step.subjectId}#${step.id}`} aria-label={`Start ${step.title}`}><Play size={26} fill="currentColor" /></Link>
        <div className="pl-step-foot">
          <span className="pl-chip white"><Clock3 size={15} /> {step.date ? relative(step.date,today) : "Today"} · {step.minutes} min</span>
          <StepActions step={step} onComplete={onComplete} busy={busy === step.id} />
        </div>
      </li>;
      return <li key={`${step.id}-${step.state}`} className={`pl-step ${step.state} ${side}`} style={style}>
        <span className="pl-step-dot" aria-hidden="true" />
        <span className={`pl-corner ${step.state}`} aria-hidden="true">{step.state === "done" ? <Check size={18} /> : <Lock size={16} />}</span>
        <p className="pl-step-kicker">{step.subject}</p>
        <h3>{step.title}</h3>
        <p className="pl-step-text">{step.state === "done" ? "Finished. Revisit any time to refresh it." : `Planned for ${step.date ? relative(step.date,today).toLowerCase() : "later"} · ${step.minutes} min`}</p>
        <div className="pl-step-foot">
          {step.state === "done" ? <span className="pl-chip green">Completed <span aria-hidden="true">👏</span></span>
            : <span className="pl-chip grey">Upcoming <Clock3 size={14} /></span>}
          <StepActions step={step} onComplete={onComplete} busy={busy === step.id} />
        </div>
      </li>;
    })}
  </ol>;
}

function ListView({plan,events,match,today,onComplete}:{plan:Plan;events:(PlannerEvent | {kind:"exam";id:string;title:string;note:string;date:string;time:null;done:boolean})[];match:(...t:string[]) => boolean;today:string;onComplete:(id:string) => void}) {
  const dates = [...new Set([...plan.days.map(({date}) => date.slice(0,10)),...events.map(item => item.date)])]
    .filter(date => daysBetween(today,date) >= 0).sort();
  return <div className="pl-days">
    {dates.length === 0 && <div className="pl-none"><span aria-hidden="true">📭</span><p>Nothing scheduled from today onwards.</p></div>}
    {dates.map(date => {
      const planned = plan.days.find(entry => entry.date.slice(0,10) === date);
      const minutes = planned?.minutes ?? 0;
      const shown = (planned?.lessons ?? []).filter(lesson => match(lesson.title,lesson.subject));
      const dayEvents = events.filter(item => item.date === date);
      if (!shown.length && !dayEvents.length) return null;
      return <section key={date} className={`pl-day${daysBetween(today,date) === 0 ? " today" : ""}`}>
        <header><h3>{relative(date,today)}</h3><span>{longDate(date)}{minutes ? ` · ${minutes} min` : ""}</span></header>
        <ul>
          {shown.map(lesson => <li key={lesson.id} className="pl-day-row">
            <span className="pl-day-dot" aria-hidden="true" />
            <Link href={`/subjects/${lesson.subjectId}#${lesson.id}`}><strong>{lesson.title}</strong><small>{lesson.subject} · {lesson.minutes} min</small></Link>
            <button type="button" className="pl-icon-btn" onClick={() => onComplete(lesson.id)} aria-label={`Mark ${lesson.title} complete`} title="Mark complete"><Check size={15} /></button>
          </li>)}
          {dayEvents.map(item => <li key={item.id} className={`pl-day-row event ${item.kind}`}>
            <span className="pl-day-dot" aria-hidden="true" />
            <div><strong>{item.title}</strong><small>{kinds[item.kind].label}{item.time ? ` · ${item.time}` : ""}</small></div>
          </li>)}
        </ul>
      </section>;
    })}
  </div>;
}

function WeekView({plan,events,match,today,onAdd}:{plan:Plan;events:{id:string;kind:Kind | "exam";title:string;date:string;time:string|null}[];match:(...t:string[]) => boolean;today:string;onAdd:(date:string) => void}) {
  const dates = Array.from({length:7},(_,i) => new Date(day(today).getTime()+i*86_400_000).toISOString().slice(0,10));
  return <div className="pl-week">
    {dates.map(date => {
      const planned = plan.days.find(entry => entry.date.slice(0,10) === date);
      const lessons = (planned?.lessons ?? []).filter(lesson => match(lesson.title,lesson.subject));
      const dayEvents = events.filter(item => item.date === date);
      return <section key={date} className={`pl-week-col${date === today ? " today" : ""}`}>
        <header><span>{new Intl.DateTimeFormat("en",{weekday:"short",timeZone:"UTC"}).format(day(date))}</span><b>{day(date).getUTCDate()}</b></header>
        {planned ? <small className="pl-week-min">{planned.minutes} min</small> : <small className="pl-week-min rest">Rest day</small>}
        {lessons.map(lesson => <Link key={lesson.id} className="pl-week-item" href={`/subjects/${lesson.subjectId}#${lesson.id}`}><strong>{lesson.title}</strong><small>{lesson.subject}</small></Link>)}
        {dayEvents.map(item => <div key={item.id} className={`pl-week-item ${item.kind}`}><strong>{item.title}</strong><small>{kinds[item.kind].label}{item.time ? ` · ${item.time}` : ""}</small></div>)}
        <button type="button" className="pl-week-add" onClick={() => onAdd(date)} aria-label={`Add event on ${longDate(date)}`}><Plus size={14} /></button>
      </section>;
    })}
  </div>;
}

function EventCard({item,today,tilt}:{item:PlannerEvent & {source?:"user"} | {id:string;kind:"exam";title:string;note:string;date:string;time:null;done:boolean;source:"exam"};today:string;tilt:boolean}) {
  const client = useQueryClient();
  const refresh = () => client.invalidateQueries({queryKey:["planner-events"]});
  const toggle = useMutation({mutationFn:() => api(`/planner/events/${item.id}`,write("PATCH",{done:!item.done})),onSuccess:refresh});
  const remove = useMutation({mutationFn:() => api(`/planner/events/${item.id}`,write("DELETE")),onSuccess:refresh});
  const Icon = kinds[item.kind].icon;
  const editable = item.kind !== "exam";
  const past = daysBetween(today,item.date) < 0;
  return <article className={`pl-event ${item.kind}${item.done ? " done" : ""}${tilt ? " tilt" : ""}`}>
    <header>
      <span className="pl-event-kind"><Icon size={18} /> {kinds[item.kind].label}</span>
      <time dateTime={item.date}>{shortDate(item.date)}</time>
    </header>
    <div className="pl-event-body">
      <strong>{item.title}</strong>
      {item.note && <p>{item.note}</p>}
    </div>
    <footer>
      <span className="pl-event-when"><Clock3 size={15} /> {item.time ? `Start at ${item.time}` : past ? "Past" : relative(item.date,today)}</span>
      {editable && <span className="pl-event-actions">
        <button type="button" className="pl-icon-btn" disabled={remove.isPending} onClick={() => remove.mutate()} aria-label={`Delete ${item.title}`} title="Delete"><Trash2 size={14} /></button>
        <button type="button" className={`pl-icon-btn${item.done ? " dark" : ""}`} disabled={toggle.isPending} onClick={() => toggle.mutate()} aria-pressed={item.done} aria-label={item.done ? `Mark ${item.title} not done` : `Mark ${item.title} done`} title={item.done ? "Done" : "Mark done"}><Check size={14} /></button>
      </span>}
    </footer>
    {(toggle.isError || remove.isError) && <p role="alert" className="pl-error">{(toggle.error ?? remove.error)?.message}</p>}
  </article>;
}

function Composer({initial,today,onClose}:{initial:{kind:Kind;date?:string};today:string;onClose:() => void}) {
  const client = useQueryClient();
  const [kind,setKind] = useState<Kind>(initial.kind);
  const [title,setTitle] = useState("");
  const [note,setNote] = useState("");
  const [date,setDate] = useState(initial.date ?? today);
  const [time,setTime] = useState("");
  const save = useMutation({
    mutationFn:() => api("/planner/events",write("POST",{kind,title,note,date,time:time || null})),
    onSuccess:async () => { await client.invalidateQueries({queryKey:["planner-events"]}); onClose(); },
  });
  useEffect(() => {
    const onKey = (e:KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown",onKey);
    return () => window.removeEventListener("keydown",onKey);
  },[onClose]);
  function submit(e:FormEvent) { e.preventDefault(); save.mutate(); }
  return createPortal(<div className="pl-modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
    <form className={`pl-modal ${kind}`} role="dialog" aria-modal="true" aria-labelledby="pl-modal-title" onSubmit={submit}>
      <header><h2 id="pl-modal-title"><Sparkles size={18} /> New {kinds[kind].label.toLowerCase()}</h2>
        <button type="button" className="pl-icon-btn" onClick={onClose} aria-label="Close"><X size={16} /></button></header>
      <div className="pl-kind-pick" role="radiogroup" aria-label="Event type">
        {(["task","revision","mock","reminder"] as const).map(k => {
          const Icon = kinds[k].icon;
          return <button key={k} type="button" role="radio" aria-checked={kind === k} className={k} onClick={() => setKind(k)}><Icon size={15} /> {kinds[k].label}</button>;
        })}
      </div>
      <label>Title<input autoFocus required maxLength={140} value={title} onChange={(e) => setTitle(e.target.value)} placeholder={kind === "mock" ? "Physics Paper I, timed" : kind === "revision" ? "Revise mechanics formulas" : "What do you need to do?"} /></label>
      <label>Details <small>(optional)</small><textarea rows={3} maxLength={600} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add a short note" /></label>
      <div className="pl-modal-row">
        <label>Date<input type="date" required value={date} onChange={(e) => setDate(e.target.value)} /></label>
        <label>Time <small>(optional)</small><input type="time" value={time} onChange={(e) => setTime(e.target.value)} /></label>
      </div>
      {save.isError && <p role="alert" className="pl-error">{save.error.message}</p>}
      <footer><button type="button" className="pl-btn" onClick={onClose}>Cancel</button>
        <button type="submit" className="pl-btn dark" disabled={save.isPending || !title.trim()}>{save.isPending ? "Adding…" : "Add to plan"}</button></footer>
    </form>
  </div>,document.body);
}

function StudyPreferences({ catalogue, user, onSaved }: { catalogue: Catalogue; user: Student; onSaved?: () => void }) {
  const [exam,setExam] = useState(user.profile?.exam_id ?? catalogue.exams[0]?.id ?? "");
  const [year,setYear] = useState(user.profile?.year ?? new Date().getFullYear()+1);
  const [stream,setStream] = useState(user.profile?.stream_id ?? "");
  const [medium,setMedium] = useState(user.profile?.locale ?? "en");
  const [subjects,setSubjects] = useState(user.subjects);
  const [dailyMinutes,setDailyMinutes] = useState(user.profile?.daily_minutes ?? 45);
  const [studyDays,setStudyDays] = useState<number[]>(user.profile ? JSON.parse(user.profile.study_days) : [1,2,3,4,5]);
  const client = useQueryClient();
  const save = useMutation({
    mutationFn: () => api("/enrollment",write("PUT",{ exam,year,stream,locale: medium,subjects,dailyMinutes,studyDays })),
    onSuccess: async () => { await Promise.all([client.invalidateQueries({queryKey:["student"]}),client.invalidateQueries({queryKey:["study-plans"]})]); onSaved?.(); },
  });
  const entries = catalogue.streams.find((item) => item.id === stream)?.subjects ?? [];
  function savePreferences(event: FormEvent) { event.preventDefault(); save.mutate(); }
  return <form className="panel form stack pl-prefs" onSubmit={savePreferences}>
    <div className="form-grid">
      <label>Examination<select required value={exam} onChange={(e) => { setExam(e.target.value); setStream(""); setSubjects([]); }}>
        {catalogue.exams.length === 0 && <option value="">No published examination</option>}
        {catalogue.exams.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
      </select></label>
      <label>Exam year<input required type="number" min={2020} max={2100} value={year || ""} onChange={(e) => setYear(Number(e.target.value))} /></label>
      <label>Stream<select required value={stream} onChange={(e) => { setStream(e.target.value); setSubjects([]); }}>
        <option value="">Select a stream</option>{catalogue.streams.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
      </select></label>
      <label>Medium<select value={medium} onChange={(e) => { setMedium(e.target.value); setSubjects([]); }}>
        <option value="en">English</option><option value="si">සිංහල</option><option value="ta">தமிழ்</option>
      </select></label>
    </div>
    <fieldset><legend>Subjects</legend>
      {entries.length && (medium === "en" || !catalogue.demo) ? <div className="actions">
        {catalogue.subjects.filter((item) => entries.includes(item.id)).map((item) => <label className="option" key={item.id}>
          <input type="checkbox" checked={subjects.includes(item.id)} onChange={(e) =>
            setSubjects(e.target.checked ? [...subjects,item.id] : subjects.filter((id) => id !== item.id))} />{item.name}
        </label>)}
      </div> : <p className="muted">{stream ? "No demo subjects are available for this stream and medium." : "Choose a stream first."}</p>}
    </fieldset>
    <fieldset><legend>Weekly availability</legend><div className="actions">
      {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map((name,idx) => <label className="option" key={name}>
        <input type="checkbox" checked={studyDays.includes(idx)} onChange={(e) => setStudyDays(e.target.checked ? [...studyDays,idx] : studyDays.filter((day) => day !== idx))} />{name}
      </label>)}
    </div><label>Minutes per study day<input type="number" required min={15} max={240} value={dailyMinutes || ""} onChange={(e) => setDailyMinutes(Number(e.target.value))} /></label></fieldset>
    <div className="actions"><button className="button primary" type="submit" disabled={save.isPending || !subjects.length || !studyDays.length}>Save study preferences</button>
      {save.isSuccess && <p role="status">Your preferences were saved.</p>}{save.isError && <p role="alert">{save.error.message}</p>}
    </div>
  </form>;
}

