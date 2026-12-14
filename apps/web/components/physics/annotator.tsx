"use client";

import { Check, Copy, MessageSquarePlus, StickyNote, Trash2 } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { addMark, colorNames, colors, removeMark, updateMark, type Color, type Mark, type Point } from "@/lib/annotations";

/*
 * Highlights are painted with the CSS Custom Highlight API: the notes' DOM is
 * never changed, so React stays in charge of it. A mark points at a reading
 * block (data-block) inside a section (data-section) and a character offset
 * in that block's text.
 */

const supported = () => typeof CSS !== "undefined" && "highlights" in CSS && typeof Highlight !== "undefined";
const names = [...colors.map((color) => `nb-${color}`), "nb-active"];

function pointAt(element: Element, target: number): [Node, number] {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  let left = target;
  let last: Text | null = null;
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node as Text;
    if (left <= text.data.length) return [text, left];
    left -= text.data.length;
    last = text;
  }
  return last ? [last, last.data.length] : [element, 0];
}

function offsetIn(element: Element, node: Node, offset: number) {
  const range = document.createRange();
  range.selectNodeContents(element);
  range.setEnd(node, offset);
  return range.toString().length;
}

const blockOf = (container: Element, mark: { section: string }, index: number) =>
  container.querySelector(`[data-section="${CSS.escape(mark.section)}"] [data-block="${index}"]`);

function resolve(container: Element, mark: Mark): Range | null {
  const start = blockOf(container, mark, mark.start.block);
  const end = blockOf(container, mark, mark.end.block);
  if (!start || !end) return null;
  const range = document.createRange();
  try {
    range.setStart(...pointAt(start, mark.start.offset));
    range.setEnd(...pointAt(end, mark.end.offset));
  } catch { return null; }
  if (range.toString() === mark.text) return range;
  // The notes changed since the mark was made: look for the same words in the first block.
  const found = (start.textContent ?? "").indexOf(mark.text);
  if (found < 0) return null;
  range.setStart(...pointAt(start, found));
  range.setEnd(...pointAt(start, found + mark.text.length));
  return range;
}

type Draft = { section: string; start: Point; end: Point; text: string };

/** Turn the browser's selection into a draft mark, or nothing if it is not in the notes' text. */
function draftFrom(container: Element, range: Range): Draft | null {
  const blocks = [...container.querySelectorAll("[data-section] [data-block]")].filter((block) => range.intersectsNode(block));
  if (!blocks.length) return null;
  const section = blocks[0]!.closest("[data-section]")!.getAttribute("data-section")!;
  const inSection = blocks.filter((block) => block.closest("[data-section]")?.getAttribute("data-section") === section);
  const first = inSection[0]!;
  let last = inSection.at(-1)!;
  const startOffset = first.contains(range.startContainer) ? offsetIn(first, range.startContainer, range.startOffset) : 0;
  let endOffset = last.contains(range.endContainer) ? offsetIn(last, range.endContainer, range.endOffset) : (last.textContent ?? "").length;
  // A triple-click ends at the very start of the next block: stop at the end of the block before.
  if (endOffset === 0 && inSection.length > 1) {
    last = inSection.at(-2)!;
    endOffset = (last.textContent ?? "").length;
  }
  const start = { block: Number(first.getAttribute("data-block")), offset: startOffset };
  const end = { block: Number(last.getAttribute("data-block")), offset: endOffset };
  const exact = document.createRange();
  exact.setStart(...pointAt(first, start.offset));
  exact.setEnd(...pointAt(last, end.offset));
  const text = exact.toString();
  if (!text.trim()) return null;
  return { section, start, end, text };
}

function caretAt(x: number, y: number): [Node, number] | null {
  const doc = document as Document & { caretRangeFromPoint?: (x: number, y: number) => Range | null };
  if (typeof doc.caretPositionFromPoint === "function") {
    const position = doc.caretPositionFromPoint(x, y);
    return position ? [position.offsetNode, position.offset] : null;
  }
  const range = doc.caretRangeFromPoint?.(x, y);
  return range ? [range.startContainer, range.startOffset] : null;
}

type Pop =
  | { kind: "new"; draft: Draft; range: Range }
  | { kind: "mark"; id: string; editing: boolean };

export interface AnnotatorProps {
  code: string;
  marks: Mark[];
  /** The element holding the sections. It must be position: relative for the note pins. */
  container: RefObject<HTMLElement | null>;
  /** A mark to scroll to and flash, then cleared with onFocused. */
  focus?: string;
  onFocused?: () => void;
  /** Bumped when the layout changes size (font, width), so pins move with the text. */
  layout?: string;
}

export function Annotator({ code, marks, container, focus, onFocused, layout }: AnnotatorProps) {
  const [pop, setPop] = useState<Pop | null>(null);
  const [box, setBox] = useState<DOMRect | null>(null);
  const [pins, setPins] = useState<{ id: string; top: number; color: Color }[]>([]);
  const [active, setActive] = useState<string>();
  const [tick, setTick] = useState(0);
  const ranges = useRef(new Map<string, Range>());
  const pointerDown = useRef(false);

  // Resolve every mark to a live range, then paint them.
  useLayoutEffect(() => {
    const root = container.current;
    if (!root) return;
    const next = new Map<string, Range>();
    for (const mark of marks) {
      const range = resolve(root, mark);
      if (range) next.set(mark.id, range);
    }
    ranges.current = next;
    if (!supported()) return;
    for (const color of colors) {
      const own = marks.filter((mark) => mark.color === color && next.has(mark.id)).map((mark) => next.get(mark.id)!);
      CSS.highlights.set(`nb-${color}`, new Highlight(...own));
    }
    const lit = active ?? (pop?.kind === "mark" ? pop.id : undefined);
    CSS.highlights.set("nb-active", new Highlight(...(lit && next.has(lit) ? [next.get(lit)!] : [])));
  }, [marks, container, active, pop, tick]);

  useEffect(() => () => { if (supported()) names.forEach((name) => CSS.highlights.delete(name)); }, []);

  // Pins in the margin for marks that carry a note.
  useLayoutEffect(() => {
    const root = container.current;
    if (!root) return;
    const top = root.getBoundingClientRect().top;
    const placed: { id: string; top: number; color: Color }[] = [];
    for (const mark of marks) {
      if (!mark.note.trim()) continue;
      const rect = ranges.current.get(mark.id)?.getClientRects()[0];
      if (!rect) continue;
      let y = rect.top - top;
      // Keep pins on the same line from sitting on top of each other.
      while (placed.some((pin) => Math.abs(pin.top - y) < 26)) y += 28;
      placed.push({ id: mark.id, top: y, color: mark.color });
    }
    setPins(placed);
  }, [marks, container, layout, tick]);

  // Re-measure when the article changes size (activities open, images load, window resizes).
  useEffect(() => {
    const root = container.current;
    if (!root) return;
    const observer = new ResizeObserver(() => setTick((value) => value + 1));
    observer.observe(root);
    return () => observer.disconnect();
  }, [container]);

  const rangeFor = useCallback((current: Pop | null) => {
    if (!current) return null;
    return current.kind === "new" ? current.range : ranges.current.get(current.id) ?? null;
  }, []);

  // Keep the toolbar next to its words while the page scrolls.
  useEffect(() => {
    if (!pop) { setBox(null); return; }
    let frame = 0;
    const place = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const range = rangeFor(pop);
        const rects = range ? [...range.getClientRects()].filter((rect) => rect.width > 0) : [];
        const first = rects[0];
        if (!first) { setBox(range?.getBoundingClientRect() ?? null); return; }
        // The first line of the selection, joined across inline elements such as bold words.
        const line = rects.filter((rect) => Math.abs(rect.top - first.top) < 6);
        const left = Math.min(...line.map((rect) => rect.left));
        const right = Math.max(...line.map((rect) => rect.right));
        setBox(new DOMRect(left, first.top, right - left, Math.max(...line.map((rect) => rect.bottom)) - first.top));
      });
    };
    place();
    window.addEventListener("scroll", place, true);
    window.addEventListener("resize", place);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", place, true); window.removeEventListener("resize", place); };
  }, [pop, rangeFor, tick]);

  // Selecting text opens the toolbar; clicking a highlight opens it for that mark.
  useEffect(() => {
    const root = container.current;
    if (!root) return;
    const check = (event?: PointerEvent) => {
      const selection = window.getSelection();
      if (selection && !selection.isCollapsed && selection.rangeCount) {
        const range = selection.getRangeAt(0);
        if (!root.contains(range.commonAncestorContainer)) return;
        const draft = draftFrom(root, range);
        if (draft) setPop({ kind: "new", draft, range: range.cloneRange() });
        return;
      }
      if (!event || !root.contains(event.target as Node)) return;
      if ((event.target as Element).closest("button, a, input, textarea, label, .nb-toolbar")) return;
      const caret = caretAt(event.clientX, event.clientY);
      if (!caret) return;
      const hits = [...ranges.current].filter(([, range]) => {
        try { return range.comparePoint(caret[0], caret[1]) === 0; } catch { return false; }
      });
      const hit = hits.at(-1);
      setPop(hit ? { kind: "mark", id: hit[0], editing: false } : null);
    };
    const down = (event: PointerEvent) => {
      pointerDown.current = true;
      if (!(event.target as Element).closest(".nb-toolbar")) setPop((current) => current?.kind === "mark" && current.editing ? current : null);
    };
    const up = (event: PointerEvent) => { pointerDown.current = false; setTimeout(() => check(event), 0); };
    const keys = (event: KeyboardEvent) => { if (event.shiftKey || event.key === "Shift") check(); };
    let timer = 0;
    const changed = () => {
      window.clearTimeout(timer);
      // Touch screens change the selection with handles, without pointer events we can rely on.
      timer = window.setTimeout(() => { if (!pointerDown.current) check(); }, 260);
    };
    document.addEventListener("pointerdown", down);
    document.addEventListener("pointerup", up);
    document.addEventListener("keyup", keys);
    document.addEventListener("selectionchange", changed);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("pointerup", up);
      document.removeEventListener("keyup", keys);
      document.removeEventListener("selectionchange", changed);
    };
  }, [container]);

  // Scroll to a mark asked for from the notebook, and flash it.
  useEffect(() => {
    if (!focus) return;
    const range = ranges.current.get(focus);
    const root = container.current;
    const mark = marks.find((item) => item.id === focus);
    if (!range || !root || !mark) { onFocused?.(); return; }
    blockOf(root, mark, mark.start.block)?.scrollIntoView({ behavior: "smooth", block: "center" });
    setActive(focus);
    onFocused?.();
    const timer = window.setTimeout(() => setActive(undefined), 1800);
    return () => window.clearTimeout(timer);
  }, [focus, marks, container, onFocused]);

  const create = useCallback((color: Color, note: boolean) => {
    if (pop?.kind !== "new") return;
    const mark = addMark(code, { ...pop.draft, color, note: "" });
    window.getSelection()?.removeAllRanges();
    setPop(note ? { kind: "mark", id: mark.id, editing: true } : null);
  }, [pop, code]);

  // Shortcuts while the toolbar is open: 1–4 colours, N note, Delete removes, Esc closes.
  useEffect(() => {
    if (!pop || (pop.kind === "mark" && pop.editing)) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const index = Number(event.key) - 1;
      if (index >= 0 && index < colors.length) {
        event.preventDefault();
        if (pop.kind === "new") create(colors[index]!, false);
        else updateMark(code, pop.id, { color: colors[index]! });
      } else if (event.key.toLowerCase() === "n") {
        event.preventDefault();
        if (pop.kind === "new") create("yellow", true);
        else setPop({ ...pop, editing: true });
      } else if ((event.key === "Delete" || event.key === "Backspace") && pop.kind === "mark") {
        event.preventDefault();
        removeMark(code, pop.id);
        setPop(null);
      } else if (event.key === "Escape") {
        event.stopPropagation();
        setPop(null);
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [pop, code, create]);

  const mark = pop?.kind === "mark" ? marks.find((item) => item.id === pop.id) : undefined;
  const lost = pop?.kind === "mark" && !mark;
  useEffect(() => { if (lost) setPop(null); }, [lost]);

  return <>
    {pins.map((pin) => <button type="button" key={pin.id} className={`nb-pin ${pin.color}`} style={{ top: pin.top }}
      aria-label="Open the note on this highlight" onClick={() => setPop({ kind: "mark", id: pin.id, editing: false })}>
      <StickyNote size={14} aria-hidden />
    </button>)}
    {pop && box && <Toolbar box={box} editing={pop.kind === "mark" && pop.editing}>
      {pop.kind === "mark" && pop.editing && mark
        ? <NoteEditor key={mark.id} mark={mark} onSave={(note) => { updateMark(code, mark.id, { note }); setPop(null); }}
          onCancel={() => setPop({ kind: "mark", id: mark.id, editing: false })} />
        : <div className="nb-toolbar-row">
          <div className="nb-swatches" role="group" aria-label="Highlight colour">
            {colors.map((color, index) => <button type="button" key={color} className={`nb-swatch ${color}`}
              aria-pressed={mark?.color === color} title={`${colorNames[color]} (${index + 1})`} aria-label={`Highlight ${colorNames[color].toLowerCase()}`}
              onClick={() => pop.kind === "new" ? create(color, false) : updateMark(code, pop.id, { color })}>
              {mark?.color === color && <Check size={13} strokeWidth={3} aria-hidden />}
            </button>)}
          </div>
          <span className="nb-toolbar-sep" aria-hidden />
          <button type="button" className="nb-tool" title="Add a note (N)"
            onClick={() => pop.kind === "new" ? create("yellow", true) : setPop({ ...pop, editing: true })}>
            <MessageSquarePlus size={16} aria-hidden /><span>{mark?.note ? "Edit note" : "Note"}</span>
          </button>
          <button type="button" className="nb-tool icon" title="Copy" aria-label="Copy the text"
            onClick={() => { void navigator.clipboard?.writeText(pop.kind === "new" ? pop.draft.text : mark?.text ?? ""); if (pop.kind === "new") window.getSelection()?.removeAllRanges(); setPop(null); }}>
            <Copy size={15} aria-hidden />
          </button>
          {pop.kind === "mark" && <button type="button" className="nb-tool icon danger" title="Remove highlight (Delete)" aria-label="Remove highlight"
            onClick={() => { removeMark(code, pop.id); setPop(null); }}>
            <Trash2 size={15} aria-hidden />
          </button>}
        </div>}
      {pop.kind === "mark" && !pop.editing && mark?.note && <p className="nb-toolbar-note">{mark.note}</p>}
    </Toolbar>}
  </>;
}

function Toolbar({ box, editing, children }: { box: DOMRect; editing: boolean; children: React.ReactNode }) {
  const width = editing ? 340 : 300;
  const left = Math.min(Math.max(box.left + box.width / 2, width / 2 + 12), window.innerWidth - width / 2 - 12);
  const below = box.top < (editing ? 260 : 140);
  return <div className={`nb-toolbar${below ? " below" : ""}${editing ? " editing" : ""}`} role="dialog" aria-label="Highlight"
    style={{ left, top: below ? box.bottom + 12 : box.top - 12 }}
    onMouseDown={(event) => { if (!(event.target as Element).closest("textarea")) event.preventDefault(); }}>
    {children}
  </div>;
}

function NoteEditor({ mark, onSave, onCancel }: { mark: Mark; onSave: (note: string) => void; onCancel: () => void }) {
  const [text, setText] = useState(mark.note);
  return <form className="nb-note-editor" onSubmit={(event) => { event.preventDefault(); onSave(text.trim()); }}>
    <blockquote className={mark.color}>{mark.text.length > 140 ? `${mark.text.slice(0, 140)}…` : mark.text}</blockquote>
    <textarea autoFocus value={text} onChange={(event) => setText(event.target.value)} rows={4} aria-label="Your note"
      placeholder="Why does this matter? Put it in your own words…"
      onKeyDown={(event) => {
        if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) { event.preventDefault(); onSave(text.trim()); }
        if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); onCancel(); }
      }} />
    <div><small>⌘ Enter to save</small><button type="button" onClick={onCancel}>Cancel</button><button type="submit" className="primary">Save note</button></div>
  </form>;
}
