"use client";

import { ArrowRight, BookOpen, Check, Clock, Highlighter, Maximize2, NotebookPen, Play, StickyNote } from "lucide-react";
import { openReader, useLevel, usePageNote } from "@/lib/annotations";
import type { Section } from "@/lib/notes/types";
import { minutesFor } from "./note-blocks";
import { Notebook } from "./notebook";
import { useDone } from "./progress";

const isRead = (done: Set<string>, section: Section) => section.outcomes.length > 0 && section.outcomes.every((id) => done.has(id));
const preview = (section: Section) => {
  const first = section.blocks.find((block) => block.type === "p");
  return first?.type === "p" ? first.text.replaceAll("**", "") : "";
};

/** Where to pick up: the last part opened, else the first part not yet learned. */
function useResume(code: string, sections: Section[]) {
  const { last } = useLevel(code);
  const done = useDone();
  const lastPart = sections.find((section) => section.id === last);
  const firstOpen = sections.find((section) => !isRead(done, section));
  const part = lastPart && !isRead(done, lastPart) ? lastPart : firstOpen ?? lastPart ?? sections[0]!;
  const started = !!last || sections.some((section) => isRead(done, section));
  return { part, started, index: sections.indexOf(part) };
}

/** The main call to action in the page header. */
export function StartReading({ code, sections }: { code: string; sections: Section[] }) {
  const { part, started, index } = useResume(code, sections);
  return <button type="button" className="lv-start" onClick={() => openReader({ section: part.id })}>
    <span className="lv-start-icon" aria-hidden><Play size={16} fill="currentColor" /></span>
    <span><small>{started ? `Continue · Part ${index + 1}` : "Start studying"}</small>{part.title}</span>
    <ArrowRight size={18} aria-hidden />
  </button>;
}

/** Progress ring and annotation counts for the page header. */
export function LevelStats({ code, outcomes, sections }: { code: string; outcomes: string[]; sections?: Section[] }) {
  const done = useDone();
  const { marks } = useLevel(code);
  const page = usePageNote(code);
  const learned = outcomes.filter((id) => done.has(id)).length;
  const share = outcomes.length ? learned / outcomes.length : 0;
  const notes = marks.filter((mark) => mark.note.trim()).length + (page.trim() ? 1 : 0);
  const minutes = sections?.reduce((total, section) => total + minutesFor(section), 0);
  const radius = 34;
  const length = 2 * Math.PI * radius;
  return <div className="lv-stats">
    <div className="lv-ring" role="progressbar" aria-label="Outcomes learned" aria-valuenow={Math.round(share * 100)} aria-valuemin={0} aria-valuemax={100}>
      <svg viewBox="0 0 80 80" aria-hidden>
        <circle cx="40" cy="40" r={radius} className="track" />
        <circle cx="40" cy="40" r={radius} className="fill" strokeDasharray={length} strokeDashoffset={length * (1 - share)} />
      </svg>
      <span><strong>{Math.round(share * 100)}%</strong><small>{learned}/{outcomes.length} learned</small></span>
    </div>
    <dl>
      {minutes !== undefined && <div><dt><Clock size={14} aria-hidden />Reading</dt><dd>{minutes} min</dd></div>}
      <div><dt><Highlighter size={14} aria-hidden />Highlights</dt><dd>{marks.length}</dd></div>
      <div><dt><StickyNote size={14} aria-hidden />Notes</dt><dd>{notes}</dd></div>
    </dl>
  </div>;
}

/** The Study notes tab: a contents page that opens the full-screen reader. */
export function Reader({ code, sections }: { code: string; sections: Section[] }) {
  const done = useDone();
  const { marks } = useLevel(code);
  const { part, started, index } = useResume(code, sections);
  const learned = sections.filter((section) => isRead(done, section)).length;
  const total = sections.reduce((sum, section) => sum + minutesFor(section), 0);

  return <div className="lv-study">
    <section className="lv-resume">
      <div className="lv-resume-copy">
        <p className="lv-eyebrow"><BookOpen size={14} aria-hidden />{started ? "Pick up where you left off" : "Ready when you are"}</p>
        <h2>{part.title}</h2>
        <p>Part {index + 1} of {sections.length} · {minutesFor(part)} min · {total} min for the whole sub-unit</p>
        <div className="lv-resume-actions">
          <button type="button" className="lv-primary" onClick={() => openReader({ section: part.id })}>
            <Maximize2 size={16} aria-hidden />{started ? "Continue in focus mode" : "Open focus mode"}
          </button>
          <button type="button" className="lv-ghost" onClick={() => openReader({ section: part.id, notebook: true })}>
            <NotebookPen size={16} aria-hidden />Read with notebook
          </button>
        </div>
      </div>
      <ol className="lv-track" aria-label={`${learned} of ${sections.length} parts learned`}>
        {sections.map((section, position) => <li key={section.id}
          className={`${isRead(done, section) ? "done" : ""}${section.id === part.id ? " here" : ""}`}>
          <span>{isRead(done, section) ? <Check size={12} strokeWidth={3} aria-hidden /> : position + 1}</span>
        </li>)}
      </ol>
    </section>

    <div className="lv-parts-head">
      <h2>All parts</h2>
      <p>{learned} of {sections.length} learned · select words in the reader to highlight them and add notes</p>
    </div>
    <ol className="lv-parts">{sections.map((section, position) => {
      const count = marks.filter((mark) => mark.section === section.id).length;
      const read = isRead(done, section);
      return <li key={section.id}>
        <button type="button" className={read ? "lv-part done" : "lv-part"} onClick={() => openReader({ section: section.id })}>
          <span className="lv-part-number">{read ? <Check size={16} strokeWidth={3} aria-label="Learned" /> : String(position + 1).padStart(2, "0")}</span>
          <span className="lv-part-main">
            <strong>{section.title}</strong>
            <span className="lv-part-preview">{preview(section)}</span>
            <span className="lv-part-meta">
              <span><Clock size={13} aria-hidden />{minutesFor(section)} min</span>
              {count > 0 && <span><Highlighter size={13} aria-hidden />{count}</span>}
              {read && <span className="ok">Learned</span>}
            </span>
          </span>
          <ArrowRight className="lv-part-arrow" size={18} aria-hidden />
        </button>
      </li>;
    })}</ol>
  </div>;
}

/** The My notes tab: every highlight and the free notes, outside the reader. */
export function LevelNotebook({ code, title, sections }: { code: string; title: string; sections: Section[] }) {
  return <div className="lv-notebook">
    <Notebook code={code} title={title} variant="page" parts={sections.map(({ id, title }) => ({ id, title }))}
      onOpen={(mark) => openReader({ section: mark.section, mark: mark.id })} />
  </div>;
}
