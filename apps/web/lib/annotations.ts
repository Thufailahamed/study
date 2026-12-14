"use client";

import { useSyncExternalStore } from "react";

/**
 * Highlights, notes and reader preferences. Kept in this browser only
 * (localStorage), one key per sub-unit, so nothing leaves the device.
 */

export const colors = ["yellow", "green", "blue", "pink"] as const;
export type Color = (typeof colors)[number];
export const colorNames: Record<Color, string> = { yellow: "Yellow", green: "Green", blue: "Blue", pink: "Pink" };

/** A position inside one reading block: the block's index in its section and a character offset in its text. */
export interface Point { block: number; offset: number }

export interface Mark {
  id: string;
  section: string;
  start: Point;
  end: Point;
  /** The highlighted words, kept so the mark still makes sense if the notes are rewritten. */
  text: string;
  color: Color;
  note: string;
  created: number;
  updated: number;
}

interface LevelData { marks: Mark[]; last?: string }
const emptyLevel: LevelData = { marks: [] };

export interface Settings { size: number; font: "sans" | "serif" | "easy"; theme: "auto" | "paper" | "sepia" | "night"; width: "narrow" | "wide" }
export const defaultSettings: Settings = { size: 1, font: "sans", theme: "auto", width: "narrow" };
export const sizes = [16, 18, 20, 22];

/* A tiny localStorage-backed store with one cache entry per key. */
const listeners = new Map<string, Set<() => void>>();
const cache = new Map<string, { raw: string | null; value: unknown }>();

function readKey<T>(key: string, fallback: T): T {
  let raw: string | null = null;
  try { raw = localStorage.getItem(key); } catch { return (cache.get(key)?.value as T) ?? fallback; }
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.value as T;
  let value = fallback;
  if (raw !== null) {
    try { value = { ...fallback, ...JSON.parse(raw) }; } catch { /* ignore a damaged value */ }
  }
  cache.set(key, { raw, value });
  return value;
}

function writeKey<T>(key: string, value: T) {
  const raw = JSON.stringify(value);
  cache.set(key, { raw, value });
  try { localStorage.setItem(key, raw); } catch { /* storage full or blocked: keep it for this visit */ }
  listeners.get(key)?.forEach((listener) => listener());
}

function subscribeKey(key: string, listener: () => void) {
  const set = listeners.get(key) ?? new Set();
  set.add(listener);
  listeners.set(key, set);
  const onStorage = (event: StorageEvent) => { if (event.key === key) listener(); };
  window.addEventListener("storage", onStorage);
  return () => { set.delete(listener); window.removeEventListener("storage", onStorage); };
}

function useKey<T>(key: string, fallback: T): T {
  return useSyncExternalStore(
    (listener) => subscribeKey(key, listener),
    () => readKey(key, fallback),
    () => fallback,
  );
}

/* Highlights and notes */
const levelKey = (code: string) => `physics-annotations-${code}`;
export const useLevel = (code: string) => useKey(levelKey(code), emptyLevel);
const level = (code: string) => readKey(levelKey(code), emptyLevel);

const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

export function addMark(code: string, mark: Omit<Mark, "id" | "created" | "updated">) {
  const now = Date.now();
  const created: Mark = { ...mark, id: uid(), created: now, updated: now };
  const data = level(code);
  writeKey(levelKey(code), { ...data, marks: [...data.marks, created] });
  return created;
}

export function updateMark(code: string, id: string, patch: Partial<Pick<Mark, "color" | "note">>) {
  const data = level(code);
  writeKey(levelKey(code), { ...data, marks: data.marks.map((mark) => mark.id === id ? { ...mark, ...patch, updated: Date.now() } : mark) });
}

export function removeMark(code: string, id: string) {
  const data = level(code);
  writeKey(levelKey(code), { ...data, marks: data.marks.filter((mark) => mark.id !== id) });
}

export function setLast(code: string, section: string) {
  const data = level(code);
  if (data.last !== section) writeKey(levelKey(code), { ...data, last: section });
}

/** Marks in reading order: by section, then by position. */
export function ordered(marks: Mark[], sectionOrder: string[]) {
  const rank = (mark: Mark) => sectionOrder.indexOf(mark.section);
  return [...marks].sort((a, b) => rank(a) - rank(b) || a.start.block - b.start.block || a.start.offset - b.start.offset);
}

/* Free-form page notes. Same key as before, so earlier notes are kept. */
const pageKey = (code: string) => `physics-notes-${code}`;
const pageListeners = new Map<string, Set<() => void>>();
export function usePageNote(code: string) {
  const key = pageKey(code);
  return useSyncExternalStore(
    (listener) => {
      const set = pageListeners.get(key) ?? new Set();
      set.add(listener);
      pageListeners.set(key, set);
      const onStorage = (event: StorageEvent) => { if (event.key === key) listener(); };
      window.addEventListener("storage", onStorage);
      return () => { set.delete(listener); window.removeEventListener("storage", onStorage); };
    },
    () => { try { return localStorage.getItem(key) ?? ""; } catch { return ""; } },
    () => "",
  );
}
export function setPageNote(code: string, text: string) {
  const key = pageKey(code);
  try { localStorage.setItem(key, text); } catch { return false; }
  pageListeners.get(key)?.forEach((listener) => listener());
  return true;
}

/* Reader preferences, shared by every sub-unit. */
const settingsKey = "physics-reader-settings";
export const useSettings = () => useKey(settingsKey, defaultSettings);
export const setSettings = (patch: Partial<Settings>) => writeKey(settingsKey, { ...readKey(settingsKey, defaultSettings), ...patch });

/* Which part the full-screen reader shows. Any component can open it. */
export interface ReaderTarget { section: string; mark?: string; notebook?: boolean }
let target: ReaderTarget | null = null;
const targetListeners = new Set<() => void>();
export function openReader(next: ReaderTarget | null) {
  target = next;
  targetListeners.forEach((listener) => listener());
}
export const useReaderTarget = () => useSyncExternalStore(
  (listener) => { targetListeners.add(listener); return () => targetListeners.delete(listener); },
  () => target,
  () => null,
);
