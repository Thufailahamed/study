"use client";

import { ArrowUpRight, ClipboardCopy, Highlighter, NotebookPen, Search, StickyNote, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { colorNames, colors, ordered, removeMark, setPageNote, useLevel, usePageNote, type Color, type Mark } from "@/lib/annotations";

interface Part { id: string; title: string }

const when = (time: number) => {
  const minutes = Math.round((Date.now() - time) / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;
  if (minutes < 60 * 24) return `${Math.round(minutes / 60)} h ago`;
  return new Date(time).toLocaleDateString(undefined, { day: "numeric", month: "short" });
};

function asText(title: string, parts: Part[], marks: Mark[], page: string) {
  const lines = [`# ${title}`, ""];
  for (const part of parts) {
    const own = marks.filter((mark) => mark.section === part.id);
    if (!own.length) continue;
    lines.push(`## ${part.title}`, "");
    for (const mark of own) {
      lines.push(`> ${mark.text.replace(/\s+/g, " ").trim()}`);
      if (mark.note) lines.push("", mark.note);
      lines.push("");
    }
  }
  if (page.trim()) lines.push("## My notes", "", page.trim(), "");
  return lines.join("\n");
}

export function Notebook({ code, title, parts, onOpen, variant = "panel" }: {
  code: string; title: string; parts: Part[];
  /** Jump to a mark in the reader. */
  onOpen: (mark: Mark) => void;
  variant?: "panel" | "page";
}) {
  const { marks } = useLevel(code);
  const page = usePageNote(code);
  const [tab, setTab] = useState<"marks" | "page">("marks");
  const [filter, setFilter] = useState<Color | "notes" | null>(null);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(true);

  const order = useMemo(() => parts.map((part) => part.id), [parts]);
  const all = useMemo(() => ordered(marks, order), [marks, order]);
  const shown = all.filter((mark) => {
    if (filter === "notes" && !mark.note.trim()) return false;
    if (filter && filter !== "notes" && mark.color !== filter) return false;
    const needle = query.trim().toLowerCase();
    return !needle || mark.text.toLowerCase().includes(needle) || mark.note.toLowerCase().includes(needle);
  });
  const withNotes = all.filter((mark) => mark.note.trim()).length;

  async function copy() {
    try {
      await navigator.clipboard.writeText(asText(title, parts, all, page));
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch { /* clipboard blocked */ }
  }

  return <div className={`nbk ${variant === "page" ? "nbk-page-view" : "nbk-panel"}`}>
    <div className="nbk-tabs" role="tablist" aria-label="Notebook">
      <button type="button" role="tab" aria-selected={tab === "marks"} onClick={() => setTab("marks")}>
        <Highlighter size={15} aria-hidden />Highlights<span>{all.length}</span>
      </button>
      <button type="button" role="tab" aria-selected={tab === "page"} onClick={() => setTab("page")}>
        <NotebookPen size={15} aria-hidden />My notes{page.trim() && <span className="dot" aria-label="has notes" />}
      </button>
      <button type="button" className="nbk-copy" onClick={copy} title="Copy highlights and notes as text" aria-label={copied ? "Copied" : "Copy all highlights and notes"} disabled={!all.length && !page.trim()}>
        <ClipboardCopy size={15} aria-hidden /><span>{copied ? "Copied" : "Copy all"}</span>
      </button>
    </div>

    {tab === "marks" ? <div className="nbk-body" role="tabpanel">
      {all.length > 0 && <div className="nbk-filters">
        <label className="nbk-search"><Search size={14} aria-hidden />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search highlights" aria-label="Search highlights and notes" />
        </label>
        <div className="nbk-chips" role="group" aria-label="Filter">
          <button type="button" aria-pressed={filter === null} onClick={() => setFilter(null)}>All</button>
          <button type="button" aria-pressed={filter === "notes"} onClick={() => setFilter(filter === "notes" ? null : "notes")}>
            <StickyNote size={12} aria-hidden />With notes · {withNotes}
          </button>
          {colors.filter((color) => all.some((mark) => mark.color === color)).map((color) =>
            <button type="button" key={color} aria-pressed={filter === color} aria-label={`${colorNames[color]} only`}
              className={`swatch ${color}`} onClick={() => setFilter(filter === color ? null : color)} />)}
        </div>
      </div>}

      {!all.length ? <div className="nbk-empty">
        <span><Highlighter size={22} aria-hidden /></span>
        <strong>Nothing highlighted yet</strong>
        <p>Select any words in the notes to highlight them in one of four colours, or attach a note in your own words.</p>
        <ol><li><kbd>1</kbd>–<kbd>4</kbd> pick a colour</li><li><kbd>N</kbd> adds a note</li></ol>
      </div> : !shown.length ? <p className="nbk-none">No highlights match.</p>
        : parts.map((part) => {
          const own = shown.filter((mark) => mark.section === part.id);
          if (!own.length) return null;
          return <section key={part.id} className="nbk-group">
            <h3>{part.title}<span>{own.length}</span></h3>
            <ul>{own.map((mark) => <li key={mark.id} className={`nbk-mark ${mark.color}`}>
              <button type="button" className="nbk-open" onClick={() => onOpen(mark)}>
                <q>{mark.text.replace(/\s+/g, " ").trim()}</q>
                {mark.note && <p><StickyNote size={13} aria-hidden />{mark.note}</p>}
                <small>{when(mark.updated)}<ArrowUpRight size={13} aria-hidden /></small>
              </button>
              <button type="button" className="nbk-remove" aria-label="Remove highlight" onClick={() => removeMark(code, mark.id)}>
                <Trash2 size={14} aria-hidden />
              </button>
            </li>)}</ul>
          </section>;
        })}
    </div> : <div className="nbk-body nbk-page" role="tabpanel">
      <textarea value={page} aria-label={`Your notes for ${code}`}
        placeholder={"Write formulae, definitions and the mistakes you don't want to repeat…\n\nTip: summarise each part in two lines once you finish it."}
        onChange={(event) => setSaved(setPageNote(code, event.target.value))} />
      <p role="status">{saved ? "Saved on this device." : "Could not save. Copy your notes somewhere safe."}</p>
    </div>}
  </div>;
}
