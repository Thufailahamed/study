"use client";

import { Check } from "lucide-react";
import { useSyncExternalStore } from "react";

/** Outcomes the student has ticked. Kept in this browser only. */
const key = "physics-progress";
const listeners = new Set<() => void>();
const none = new Set<string>();
let cache: { raw: string; value: Set<string> } = { raw: "", value: none };

function read() {
  let raw = "";
  try { raw = localStorage.getItem(key) ?? ""; } catch { return cache.value; }
  if (raw !== cache.raw) {
    let ids: string[] = [];
    try { ids = JSON.parse(raw || "[]"); } catch { /* ignore a damaged value */ }
    cache = { raw, value: new Set(ids) };
  }
  return cache.value;
}

const toggle = (id: string) => setDone([id], !read().has(id));

export function setDone(ids: string[], value: boolean) {
  const next = new Set(read());
  for (const id of ids) if (value) next.add(id); else next.delete(id);
  try { localStorage.setItem(key, JSON.stringify([...next])); } catch { return; }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => { listeners.delete(listener); window.removeEventListener("storage", listener); };
}

export const useDone = () => useSyncExternalStore(subscribe, read, () => none);
const count = (done: Set<string>, ids: string[]) => ids.reduce((total, id) => total + (done.has(id) ? 1 : 0), 0);

export function ProgressBar({ ids, label }: { ids: string[]; label: string }) {
  const done = count(useDone(), ids);
  const percent = ids.length ? Math.round((done / ids.length) * 100) : 0;
  return <span className="px-progress">
    <span className="px-progress-track" role="progressbar" aria-label={label} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
      <span style={{ width: `${percent}%` }} />
    </span>
    <span className="px-progress-text">{done}/{ids.length} learned</span>
  </span>;
}

export function OutcomeChecklist({ outcomes }: { outcomes: { id: string; text: string }[] }) {
  const done = useDone();
  return <ul className="px-checklist">{outcomes.map((outcome) => {
    const checked = done.has(outcome.id);
    return <li key={outcome.id}>
      <label className={checked ? "done" : undefined}>
        <input type="checkbox" checked={checked} onChange={() => toggle(outcome.id)} />
        <span className="px-box" aria-hidden><Check size={14} strokeWidth={3} /></span>
        <span>{outcome.text}</span>
      </label>
    </li>;
  })}</ul>;
}
