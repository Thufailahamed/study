"use client";

import {
  ArrowLeft, ArrowRight, Check, CheckCircle2, Expand, Minimize, Minus, NotebookPen, PanelLeft, Plus, Type, X,
} from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  openReader, setLast, setSettings, sizes, useLevel, useReaderTarget, useSettings, type Settings,
} from "@/lib/annotations";
import type { Section } from "@/lib/notes/types";
import { Annotator } from "./annotator";
import { BlockView, minutesFor } from "./note-blocks";
import { Notebook } from "./notebook";
import { setDone, useDone } from "./progress";

interface Props {
  code: string;
  title: string;
  /** Short trail shown in the top bar, e.g. "Physics · Unit 1". */
  trail: string;
  hue: string;
  sections: Section[];
}

const typing = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

/** The full-screen reader. Opens when anything calls openReader(). */
export function StudyMode(props: Props) {
  const target = useReaderTarget();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  // A link such as #scale or #read opens the reader at that part.
  useEffect(() => {
    const wanted = window.location.hash.slice(1);
    if (wanted === "read") openReader({ section: props.sections[0]!.id });
    else if (props.sections.some((section) => section.id === wanted)) openReader({ section: wanted });
  }, [props.sections]);
  if (!mounted || !target) return null;
  return createPortal(<Screen {...props} start={target.section} mark={target.mark} notebook={target.notebook} />, document.body);
}

function Screen({ code, title, trail, hue, sections, start, mark, notebook: openNotebook }: Props & { start: string; mark?: string; notebook?: boolean }) {
  const settings = useSettings();
  const { marks } = useLevel(code);
  const done = useDone();
  const root = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const article = useRef<HTMLElement>(null);
  // Only rendered in the browser (see StudyMode), so the media query can set the first state.
  const [wide, setWide] = useState(() => window.matchMedia("(min-width: 1100px)").matches);
  const [contents, setContents] = useState(wide);
  const [notebook, setNotebook] = useState(!!openNotebook);
  const [menu, setMenu] = useState(false);
  const [current, setCurrent] = useState(start);
  const [progress, setProgress] = useState(0);
  const [focus, setFocus] = useState<string | undefined>(mark);
  const [full, setFull] = useState(false);
  const parts = sections.map(({ id, title }) => ({ id, title }));
  const index = Math.max(0, sections.findIndex((section) => section.id === current));
  const read = (section: Section) => section.outcomes.length > 0 && section.outcomes.every((id) => done.has(id));
  const learned = sections.filter(read).length;

  // Narrow screens start with both side panels closed; they slide over the text.
  useLayoutEffect(() => {
    const query = window.matchMedia("(min-width: 1100px)");
    const apply = () => { setWide(query.matches); if (!query.matches) setContents(false); };
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  // Freeze the page behind, and give focus to the reader.
  useEffect(() => {
    const html = document.documentElement;
    const before = html.style.overflow;
    html.style.overflow = "hidden";
    root.current?.focus({ preventScroll: true });
    return () => { html.style.overflow = before; };
  }, []);

  const jump = useCallback((id: string, smooth = true) => {
    const box = scroller.current;
    // Aim at the part's header, past the divider above it.
    const element = box?.querySelector<HTMLElement>(`[data-section="${CSS.escape(id)}"] > header`);
    if (!element || !box) return;
    const top = element.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop;
    box.scrollTo({ top: Math.max(0, top - 28), behavior: smooth ? "smooth" : "auto" });
    if (!window.matchMedia("(min-width: 1100px)").matches) setContents(false);
  }, []);

  // Open at the part asked for, once.
  const opened = useRef(false);
  useLayoutEffect(() => {
    if (opened.current) return;
    opened.current = true;
    if (!mark) jump(start, false);
  }, [start, mark, jump]);
  useEffect(() => { if (mark) setFocus(mark); }, [mark]);

  // Which part is on screen, and how far through the whole sub-unit the reader is.
  useEffect(() => {
    const box = scroller.current;
    if (!box) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const top = box.getBoundingClientRect().top;
        const elements = [...box.querySelectorAll<HTMLElement>("[data-section]")];
        const atEnd = box.scrollTop + box.clientHeight >= box.scrollHeight - 4;
        const passed = elements.filter((element) => element.getBoundingClientRect().top - top < box.clientHeight * 0.35);
        const id = (atEnd ? elements.at(-1) : passed.at(-1) ?? elements[0])?.dataset.section;
        if (id) setCurrent(id);
        const max = box.scrollHeight - box.clientHeight;
        setProgress(max > 0 ? box.scrollTop / max : 1);
      });
    };
    update();
    box.addEventListener("scroll", update, { passive: true });
    return () => { cancelAnimationFrame(frame); box.removeEventListener("scroll", update); };
  }, []);

  // Remember where the student is, and keep it in the address bar for sharing and reloads.
  useEffect(() => {
    setLast(code, current);
    window.history.replaceState(null, "", `#${current}`);
  }, [code, current]);

  const close = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen();
    window.history.replaceState(null, "", "#study");
    openReader(null);
  }, []);

  const toggleFull = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void root.current?.requestFullscreen?.().catch(() => undefined);
  }, []);
  useEffect(() => {
    const sync = () => setFull(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  const go = useCallback((step: number) => {
    const next = sections[index + step];
    if (next) jump(next.id);
  }, [sections, index, jump]);

  const size = (step: number) => setSettings({ size: Math.min(sizes.length - 1, Math.max(0, settings.size + step)) });

  // Keyboard: Esc closes, ←/→ change part, T contents, N notebook, F full screen, +/− text size.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || typing(event.target) || event.metaKey || event.ctrlKey || event.altKey) return;
      const selection = window.getSelection();
      const selecting = selection && !selection.isCollapsed;
      switch (event.key) {
        case "Escape":
          if (menu) setMenu(false);
          else if (!wide && (contents || notebook)) { setContents(false); setNotebook(false); }
          else if (!document.fullscreenElement) close();
          return;
        case "ArrowRight": if (!selecting) { event.preventDefault(); go(1); } return;
        case "ArrowLeft": if (!selecting) { event.preventDefault(); go(-1); } return;
      }
      if (selecting) return;
      switch (event.key.toLowerCase()) {
        case "t": setContents((value) => !value); break;
        case "n": setNotebook((value) => !value); break;
        case "f": toggleFull(); break;
        case "+": case "=": size(1); break;
        case "-": size(-1); break;
        default: return;
      }
      event.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const section = sections[index]!;
  const style = {
    "--hue": hue,
    "--read-size": `${sizes[settings.size] ?? 18}px`,
    "--read-width": settings.width === "wide" ? "820px" : "680px",
  } as React.CSSProperties;

  return <div ref={root} className={`sm${contents ? " with-contents" : ""}${notebook ? " with-notebook" : ""}${settings.font === "sans" ? "" : ` ${settings.font}`}`}
    data-reader-theme={settings.theme} style={style} role="dialog" aria-modal="true" aria-label={`Study ${code} ${title}`} tabIndex={-1}>
    <header className="sm-bar">
      <div className="sm-bar-side">
        <button type="button" className="sm-icon" onClick={close} aria-label="Close the reader (Esc)" title="Close (Esc)"><X size={19} /></button>
        <button type="button" className="sm-icon" aria-pressed={contents} onClick={() => setContents(!contents)} aria-label="Contents (T)" title="Contents (T)"><PanelLeft size={18} /></button>
        <div className="sm-title">
          <small>{trail} · {code}</small>
          <strong>{title}</strong>
        </div>
      </div>
      <div className="sm-bar-mid" aria-live="polite">
        <span className="sm-part-count">Part {index + 1}<span> of {sections.length}</span></span>
        <span className="sm-part-title">{section.title}</span>
      </div>
      <div className="sm-bar-side end">
        <div className="sm-menu-wrap">
          <button type="button" className="sm-icon" aria-expanded={menu} onClick={() => setMenu(!menu)} aria-label="Reading settings" title="Reading settings"><Type size={18} /></button>
          {menu && <ReadingMenu settings={settings} size={size} close={() => setMenu(false)} />}
        </div>
        <button type="button" className="sm-icon hide-small" onClick={toggleFull} aria-label={full ? "Leave full screen (F)" : "Full screen (F)"} title={full ? "Leave full screen (F)" : "Full screen (F)"}>
          {full ? <Minimize size={17} /> : <Expand size={17} />}
        </button>
        <button type="button" className="sm-notebook-toggle" aria-pressed={notebook} onClick={() => setNotebook(!notebook)} title="Notebook (N)">
          <NotebookPen size={16} aria-hidden /><span>Notebook</span>{marks.length > 0 && <em>{marks.length}</em>}
        </button>
      </div>
      <span className="sm-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden />
    </header>

    <div className="sm-body">
      {(contents || notebook) && !wide && <button type="button" className="sm-scrim" aria-label="Close panel" onClick={() => { setContents(false); setNotebook(false); }} />}

      <nav className="sm-contents" aria-label="Parts" aria-hidden={!contents} inert={!contents}>
        <div className="sm-contents-head">
          <p>Contents</p>
          <span>{learned}/{sections.length} learned</span>
        </div>
        <div className="sm-ring" aria-hidden><span style={{ width: `${(learned / sections.length) * 100}%` }} /></div>
        <ol>{sections.map((item, position) => {
          const count = marks.filter((mark) => mark.section === item.id).length;
          const isDone = read(item);
          return <li key={item.id}>
            <button type="button" aria-current={item.id === section.id ? "step" : undefined} onClick={() => jump(item.id)}>
              <span className={`sm-step${isDone ? " done" : ""}`}>{isDone ? <Check size={12} strokeWidth={3} aria-label="Learned" /> : position + 1}</span>
              <span className="sm-step-text">
                <strong>{item.title}</strong>
                <small>{minutesFor(item)} min{count > 0 && <> · {count} highlight{count > 1 ? "s" : ""}</>}</small>
              </span>
            </button>
          </li>;
        })}</ol>
        <div className="sm-keys">
          <p>Shortcuts</p>
          <dl>
            <div><dt><kbd>←</kbd><kbd>→</kbd></dt><dd>Previous / next part</dd></div>
            <div><dt><kbd>1</kbd>–<kbd>4</kbd></dt><dd>Highlight selection</dd></div>
            <div><dt><kbd>N</kbd></dt><dd>Note on selection, or notebook</dd></div>
            <div><dt><kbd>T</kbd></dt><dd>Contents</dd></div>
            <div><dt><kbd>F</kbd></dt><dd>Full screen</dd></div>
            <div><dt><kbd>Esc</kbd></dt><dd>Close</dd></div>
          </dl>
        </div>
      </nav>

      <div className="sm-scroll" ref={scroller}>
        <article className="sm-article" ref={article}>
          {sections.map((item, position) => {
            const isDone = read(item);
            const next = sections[position + 1];
            return <section key={item.id} data-section={item.id} className="sm-section" aria-labelledby={`part-${item.id}`}>
              <header>
                <span className="sm-kicker"><b>{String(position + 1).padStart(2, "0")}</b>Part {position + 1} of {sections.length} · {minutesFor(item)} min read</span>
                <h2 id={`part-${item.id}`}>{item.title}</h2>
              </header>
              {item.blocks.map((block, blockIndex) => <BlockView block={block} index={blockIndex} key={blockIndex} />)}
              <footer className="sm-section-end">
                <button type="button" className={isDone ? "sm-learned on" : "sm-learned"} aria-pressed={isDone}
                  onClick={() => setDone(item.outcomes, !isDone)}>
                  <CheckCircle2 size={18} aria-hidden />{isDone ? "Learned" : "I understand this part"}
                </button>
                {next ? <button type="button" className="sm-next" onClick={() => { if (!isDone) setDone(item.outcomes, true); jump(next.id); }}>
                  <span><small>{isDone ? "Next part" : "Mark learned & continue"}</small>{next.title}</span><ArrowRight size={18} aria-hidden />
                </button> : <button type="button" className="sm-next" onClick={() => { if (!isDone) setDone(item.outcomes, true); close(); }}>
                  <span><small>You reached the end</small>Finish {code}</span><Check size={18} aria-hidden />
                </button>}
              </footer>
            </section>;
          })}
          <Annotator code={code} marks={marks} container={article} focus={focus} onFocused={() => setFocus(undefined)}
            layout={`${settings.size}-${settings.width}-${settings.font}-${contents}-${notebook}`} />
        </article>
        <nav className="sm-pager" aria-label="Parts">
          <button type="button" onClick={() => go(-1)} disabled={index === 0} aria-label="Previous part (←)"><ArrowLeft size={17} /></button>
          <div className="sm-dots">{sections.map((item, position) =>
            <button type="button" key={item.id} aria-label={`Part ${position + 1}: ${item.title}`} aria-current={position === index ? "step" : undefined}
              className={read(item) ? "done" : undefined} onClick={() => jump(item.id)} />)}
          </div>
          <button type="button" onClick={() => go(1)} disabled={index === sections.length - 1} aria-label="Next part (→)"><ArrowRight size={17} /></button>
        </nav>
      </div>

      <aside className="sm-notebook" aria-label="Notebook" aria-hidden={!notebook} inert={!notebook}>
        <div className="sm-notebook-head">
          <strong>Notebook</strong>
          <button type="button" className="sm-icon" onClick={() => setNotebook(false)} aria-label="Close notebook"><X size={17} /></button>
        </div>
        <Notebook code={code} title={`${code} ${title}`} parts={parts} onOpen={(item) => { setFocus(item.id); if (!wide) setNotebook(false); }} />
      </aside>

    </div>
  </div>;
}

function ReadingMenu({ settings, size, close }: { settings: Settings; size: (step: number) => void; close: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const away = (event: PointerEvent) => { if (!ref.current?.parentElement?.contains(event.target as Node)) close(); };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [close]);
  const themes: { id: Settings["theme"]; label: string }[] = [
    { id: "auto", label: "Auto" }, { id: "paper", label: "Paper" }, { id: "sepia", label: "Sepia" }, { id: "night", label: "Night" },
  ];
  return <div className="sm-menu" ref={ref} role="dialog" aria-label="Reading settings">
    <p>Text size</p>
    <div className="sm-size">
      <button type="button" onClick={() => size(-1)} disabled={settings.size === 0} aria-label="Smaller text"><Minus size={16} /></button>
      <span aria-live="polite">{sizes[settings.size]}px</span>
      <button type="button" onClick={() => size(1)} disabled={settings.size === sizes.length - 1} aria-label="Larger text"><Plus size={16} /></button>
    </div>
    <p>Typeface</p>
    <div className="sm-seg three">
      <button type="button" aria-pressed={settings.font === "sans"} onClick={() => setSettings({ font: "sans" })}>Sans</button>
      <button type="button" className="serif" aria-pressed={settings.font === "serif"} onClick={() => setSettings({ font: "serif" })}>Serif</button>
      <button type="button" className="easy" aria-pressed={settings.font === "easy"} onClick={() => setSettings({ font: "easy" })}>Easy read</button>
    </div>
    <p>Line length</p>
    <div className="sm-seg">
      <button type="button" aria-pressed={settings.width === "narrow"} onClick={() => setSettings({ width: "narrow" })}>Focused</button>
      <button type="button" aria-pressed={settings.width === "wide"} onClick={() => setSettings({ width: "wide" })}>Wide</button>
    </div>
    <p>Page</p>
    <div className="sm-themes">{themes.map((theme) =>
      <button type="button" key={theme.id} className={theme.id} aria-pressed={settings.theme === theme.id} onClick={() => setSettings({ theme: theme.id })}>
        <span aria-hidden>Aa</span>{theme.label}
      </button>)}
    </div>
  </div>;
}
