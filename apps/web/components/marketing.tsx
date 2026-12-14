"use client";

import { brand } from "@study/config";
import Link from "next/link";
import {
  ArrowLeft, ArrowRight, Atom, BookOpen, CalendarDays, Check, ChevronDown, ClipboardCheck, Compass, Dna,
  FileText, FlaskConical, FunctionSquare, Languages, Layers3, Menu, NotebookPen, Sparkles, Timer, X, type LucideIcon,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ThemeToggle } from "@/components/theme";

/** Photos are served by Unsplash (Unsplash License). */
const photo = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;
const P = {
  hero: "1776571661811-c311d42634d9",
  reading: "1617009762269-c062aaf6b3a0",
  desk: "1514369118554-e20d93546b30",
  pair: "1637589316488-6d4c41b335cd",
  phone: "1660734194607-2f9548670761",
  lab: "1766297248084-b32bacb4a1e4",
  floor: "1595987146581-b118732eb87a",
  outdoor: "1645538165779-81d7f49baa6f",
  teacher: "1760074032600-36943c264fbf",
  parent: "1783873231697-3909aeda2381",
  library: "1784359065403-93da31c36115",
  books: "1656266724105-302774929dfd",
  uniforms: "1603056218836-485b716ac4ad",
  notes: "1681926338131-804ed16164b4",
};

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const reduced = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Adds `in` once the element scrolls into view. */
function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { node.classList.add("in"); io.disconnect(); } }, { rootMargin: "0px 0px -10% 0px" });
    io.observe(node);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`rv ${className}`} style={{ "--d": `${delay}ms` } as CSSProperties}>{children}</div>;
}

function Logo() {
  return <Link href="/" className="mk-logo" aria-label={`${brand} home`}><img src="/mark.svg" alt="" width="32" height="32" /><span>{brand}</span></Link>;
}

function ArrowDot() { return <span className="mk-arrow-dot" aria-hidden="true"><ArrowRight size={13} strokeWidth={2.6} /></span>; }

type MenuItem = { label: string; text: string; href: string; icon: LucideIcon };
const menus: { label: string; items: MenuItem[] }[] = [
  { label: "Platform", items: [
    { label: "AI tutor", text: "Answers that cite the syllabus page", href: "/study/tutor", icon: Sparkles },
    { label: "Practice & exams", text: "Timed papers with instant marking", href: "/study/exams", icon: Timer },
    { label: "Flashcards", text: "Spaced repetition that adapts to you", href: "/study/flashcards", icon: Layers3 },
    { label: "Study planner", text: "A realistic plan to exam day", href: "/study/planner", icon: CalendarDays },
  ] },
  { label: "Subjects", items: [
    { label: "Biology", text: "Cells, systems & living organisms", href: "/study/subjects", icon: Dna },
    { label: "Chemistry", text: "Matter, structure & reactions", href: "/study/subjects", icon: FlaskConical },
    { label: "Physics", text: "Motion, energy & forces", href: "/study/subjects", icon: Atom },
    { label: "Combined Mathematics", text: "Functions, mechanics & more", href: "/study/subjects", icon: FunctionSquare },
  ] },
  { label: "Resources", items: [
    { label: "Syllabus explorer", text: "Every competency, three mediums", href: "/study/syllabus", icon: Compass },
    { label: "Resource library", text: "Summaries and study notes", href: "/study/library", icon: BookOpen },
    { label: "Help & sources", text: "How we build and cite content", href: "/study/help", icon: FileText },
  ] },
];

function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setDrawer(false); } };
    const onClick = (e: MouseEvent) => { if (!nav.current?.contains(e.target as Node)) setOpen(null); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("keydown", onKey); document.removeEventListener("click", onClick); };
  }, []);
  useEffect(() => { document.body.style.overflow = drawer ? "hidden" : ""; }, [drawer]);

  return <>
    <header className={scrolled ? "mk-header scrolled" : "mk-header"}>
      <div className="mk-wrap mk-header-row">
        <Logo />
        <nav ref={nav} className="mk-nav" aria-label="Main">
          <ul>{menus.map((menu) => <li key={menu.label} onMouseEnter={() => setOpen(menu.label)} onMouseLeave={() => setOpen(null)}>
            <button type="button" aria-expanded={open === menu.label} onClick={() => setOpen(open === menu.label ? null : menu.label)}>{menu.label}<ChevronDown size={15} /></button>
            <div className={open === menu.label ? "mk-menu open" : "mk-menu"}>
              {menu.items.map(({ label, text, href, icon: Icon }) => <Link key={label} href={href} onClick={() => setOpen(null)}>
                <span className="mk-menu-icon"><Icon size={18} /></span><span><strong>{label}</strong><small>{text}</small></span>
              </Link>)}
            </div>
          </li>)}
          <li><a href="#people" className="mk-nav-link">For schools</a></li></ul>
        </nav>
        <div className="mk-header-actions">
          <ThemeToggle />
          <Link href="/signup" className="mk-btn mk-btn-dark mk-hide-sm">Get started</Link>
          <Link href="/login" className="mk-btn mk-btn-line">Sign in</Link>
          <button type="button" className="mk-icon-btn mk-burger" aria-label="Open menu" aria-expanded={drawer} onClick={() => setDrawer(true)}><Menu size={20} /></button>
        </div>
      </div>
    </header>
    <div className={drawer ? "mk-drawer open" : "mk-drawer"} role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!drawer} inert={!drawer}>
      <div className="mk-drawer-head"><Logo /><button type="button" className="mk-icon-btn" aria-label="Close menu" onClick={() => setDrawer(false)}><X size={20} /></button></div>
      {menus.map((menu) => <details key={menu.label}><summary>{menu.label}<ChevronDown size={18} /></summary>
        {menu.items.map(({ label, href, icon: Icon }) => <Link key={label} href={href} onClick={() => setDrawer(false)}><Icon size={17} />{label}</Link>)}
      </details>)}
      <div className="mk-drawer-cta">
        <Link href="/signup" className="mk-btn mk-btn-dark mk-btn-lg">Get started<ArrowDot /></Link>
        <Link href="/login" className="mk-btn mk-btn-line mk-btn-lg">Sign in</Link>
      </div>
      <ThemeToggle />
    </div>
  </>;
}

const chips = [
  { label: "AI tutor", c: "violet", pos: "a" }, { label: "Syllabus", c: "blue", pos: "b" }, { label: "Flashcards", c: "orange", pos: "c" },
  { label: "Practice", c: "green", pos: "d" }, { label: "Exams", c: "pink", pos: "e" }, { label: "Planner", c: "green", pos: "f" },
];
const notes = [
  { text: "Know exactly what is on the syllabus", c: "blue", img: P.reading, pos: "n1" },
  { text: "Stop juggling tuition notes and PDFs", c: "green", img: P.pair, pos: "n2" },
  { text: "Study in Sinhala, Tamil or English", c: "orange", img: P.phone, pos: "n3" },
  { text: "Get unstuck at midnight, not next week", c: "violet", img: P.floor, pos: "n4" },
  { text: "Practise under real exam timing", c: "pink", img: P.lab, pos: "n5" },
  { text: "Remember it all the way to August", c: "green", img: P.outdoor, pos: "n6" },
];

/** Pinned hero: headline blurs away, the photo shrinks, then a statement and note cards take its place. */
function Hero() {
  const section = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const statement = useRef<HTMLDivElement>(null);
  const noteRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const desktop = matchMedia("(min-width: 900px)");
    let frame = 0;
    let offset = 0;
    const measure = () => {
      const m = media.current, c = copy.current;
      if (!m || !c) return;
      offset = c.offsetTop + c.offsetHeight + 40 + m.offsetHeight / 2 - window.innerHeight / 2;
    };
    const reset = () => {
      [copy.current, media.current, statement.current, ...noteRefs.current].forEach((el) => { if (el) { el.style.transform = ""; el.style.opacity = ""; el.style.filter = ""; } });
    };
    const update = () => {
      frame = 0;
      const s = section.current;
      if (!s || !desktop.matches || reduced()) { reset(); return; }
      const rect = s.getBoundingClientRect();
      const p = clamp(-rect.top / (rect.height - window.innerHeight));
      const ease = (t: number) => 1 - Math.pow(1 - t, 3);
      const a = ease(clamp(p / 0.42));
      const b = ease(clamp((p - 0.36) / 0.34));
      if (copy.current) {
        copy.current.style.opacity = String(Math.max(0, 1 - a * 1.4));
        copy.current.style.filter = `blur(${a * 14}px)`;
        copy.current.style.transform = `translateY(${-a * 70}px)`;
      }
      if (media.current) {
        media.current.style.transform = `translate(-50%, calc(-50% + ${(1 - a) * offset}px)) scale(${1 - a * 0.5})`;
        media.current.style.opacity = String(Math.max(0, 1 - b * 1.3));
      }
      if (statement.current) {
        statement.current.style.opacity = String(b);
        statement.current.style.filter = `blur(${(1 - b) * 10}px)`;
        statement.current.style.transform = `translate(-50%, calc(-50% + ${(1 - b) * 40}px))`;
      }
      noteRefs.current.forEach((el, i) => {
        if (!el) return;
        const t = ease(clamp((p - 0.42 - i * 0.03) / 0.3));
        el.style.opacity = String(t);
        el.style.transform = `translateY(${(1 - t) * 60}px) scale(${0.9 + t * 0.1})`;
      });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const onResize = () => { measure(); onScroll(); };
    measure(); update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    desktop.addEventListener("change", onResize);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onResize); desktop.removeEventListener("change", onResize); cancelAnimationFrame(frame); };
  }, []);

  return <section ref={section} className="hp" aria-label="Introduction">
    <div className="hp-sticky">
      <div ref={copy} className="hp-copy mk-wrap">
        <h1>The A/L study platform built to reach every student</h1>
        <p>One workspace for lessons, an AI tutor, practice exams and flashcards—mapped to the syllabus, in English, Sinhala and Tamil.</p>
        <div className="mk-actions center">
          <Link href="/signup" className="mk-btn mk-btn-dark mk-btn-lg">Start studying<ArrowDot /></Link>
          <a href="#platform" className="mk-btn mk-btn-line mk-btn-lg">Explore the platform</a>
        </div>
      </div>
      <div ref={media} className="hp-media">
        <img src={photo(P.hero, 1800)} alt="Students in school uniform studying together at library tables" fetchPriority="high" />
        {chips.map((chip) => <span key={chip.label} className={`hp-chip ${chip.pos}`}><i className={`dot ${chip.c}`} />{chip.label}</span>)}
      </div>
      <div ref={statement} className="hp-statement"><p>We build study tools that meet the real demands of A/L—one competency at a time.</p></div>
      <div className="hp-notes">
        {notes.map((note, i) => <div key={note.text} ref={(el) => { noteRefs.current[i] = el; }} className={`hp-note ${note.pos}`}>
          <img src={photo(note.img, 240)} alt="" loading="lazy" />
          <span className={`tint ${note.c}`}><i className={`dot ${note.c}`} />{note.text}</span>
        </div>)}
      </div>
    </div>
  </section>;
}

function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (reduced()) { setValue(to); return; }
      const start = performance.now();
      const tick = (now: number) => {
        const t = clamp((now - start) / 1400);
        setValue(Math.round(to * (1 - Math.pow(1 - t, 3))));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(node);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <span ref={ref}>{value}{suffix}</span>;
}

const stats = [
  { to: 371, label: "syllabus competencies mapped" },
  { to: 3, label: "mediums: English, Sinhala, Tamil" },
  { to: 4, label: "core science & maths subjects" },
  { to: 100, suffix: "%", label: "of tutor answers cite a source" },
];

function Stats() {
  return <section className="mk-stats" aria-label="Platform facts"><div className="mk-wrap mk-stats-grid">
    {stats.map((s, i) => <Reveal key={s.label} delay={i * 90}><strong><Count to={s.to} suffix={s.suffix} /></strong><span>{s.label}</span></Reveal>)}
  </div></section>;
}

function Eyebrow({ c, children }: { c: string; children: ReactNode }) {
  return <p className="mk-eyebrow"><i className={`dot ${c}`} />{children}</p>;
}

function Coverage() {
  return <section className="mk-section" id="platform"><div className="mk-wrap mk-split">
    <Reveal className="mk-split-copy">
      <Eyebrow c="green">COVERAGE</Eyebrow>
      <h2 className="mk-h2">We help students prepare—every topic, every medium</h2>
      <p className="mk-lead">{brand} is the study platform for Sri Lankan G.C.E. Advanced Level, organised the way the examination is.</p>
      <p className="mk-body">Biology, Chemistry, Physics and Combined Mathematics, mapped competency by competency. No tuition timetable to chase, no hunting through PDFs—open a subject and see exactly how far you have come.</p>
      <div className="mk-actions">
        <Link href="/signup" className="mk-btn mk-btn-dark mk-btn-lg">Create your account<ArrowDot /></Link>
        <Link href="/study/syllabus" className="mk-btn mk-btn-line mk-btn-lg">Browse the syllabus</Link>
      </div>
    </Reveal>
    <Reveal className="mk-panel green" delay={120}>
      <div className="mk-ui">
        <div className="mk-ui-head"><img src="/mark.svg" alt="" width="22" height="22" /><strong>{brand}</strong></div>
        <h4>Your progress</h4>
        <div className="mk-ui-kpis"><div><b>128</b><small>Competencies</small></div><div><b>86</b><small>Questions</small></div><div><b>24</b><small>Cards due</small></div></div>
        <div className="mk-ui-donut">
          <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="46" className="track" /><circle cx="60" cy="60" r="46" className="fill" pathLength="100" /></svg>
          <div><b>82%</b><small>practice accuracy this week</small></div>
        </div>
        <ul className="mk-ui-subjects">
          <li><span>Biology</span><i style={{ "--w": "64%" } as CSSProperties} /></li>
          <li><span>Chemistry</span><i style={{ "--w": "41%" } as CSSProperties} /></li>
          <li><span>Physics</span><i style={{ "--w": "28%" } as CSSProperties} /></li>
        </ul>
      </div>
      <div className="mk-checks"><span><Check size={13} strokeWidth={3} />Syllabus-mapped</span><span><Check size={13} strokeWidth={3} />Three mediums</span><span><Check size={13} strokeWidth={3} />Cited sources</span></div>
    </Reveal>
  </div></section>;
}

function Engaged() {
  const points = ["Every lesson tied to a syllabus competency", "One place for notes, papers and progress", "Designed for how students revise today", "An AI tutor that shows its sources", "Works on any phone or laptop", "Shaped by teachers and students"];
  return <section className="mk-section mk-pt0"><div className="mk-wrap mk-split reverse">
    <Reveal className="mk-panel pink">
      <div className="mk-ui chart">
        <div className="mk-ui-head"><img src="/mark.svg" alt="" width="22" height="22" /><strong>{brand}</strong></div>
        <h4>Practice accuracy</h4>
        <svg className="mk-line" viewBox="0 0 300 120" preserveAspectRatio="none" aria-hidden="true">
          <path className="area" d="M0 95 C40 90 50 70 80 72 S130 50 160 55 S210 30 240 34 S280 18 300 14 V120 H0Z" />
          <path className="stroke" pathLength="100" d="M0 95 C40 90 50 70 80 72 S130 50 160 55 S210 30 240 34 S280 18 300 14" />
        </svg>
        <div className="mk-ui-axis"><span>Jan</span><span>Mar</span><span>May</span><span>Jul</span></div>
      </div>
      <figure className="mk-avatar a1"><img src={photo(P.reading, 200)} alt="" loading="lazy" /><figcaption>Students</figcaption></figure>
      <figure className="mk-avatar a2"><img src={photo(P.teacher, 200)} alt="" loading="lazy" /><figcaption>Teachers</figcaption></figure>
      <figure className="mk-avatar a3"><img src={photo(P.parent, 200)} alt="" loading="lazy" /><figcaption>Parents</figcaption></figure>
    </Reveal>
    <Reveal className="mk-split-copy" delay={120}>
      <h2 className="mk-h2">Engaged students walk into the exam hall confident</h2>
      <ul className="mk-bullets">{points.map((p) => <li key={p}>{p}</li>)}</ul>
      <div className="mk-actions"><Link href="/study/subjects" className="mk-btn mk-btn-dark mk-btn-lg">Explore features<ArrowDot /></Link></div>
    </Reveal>
  </div></section>;
}

const slides = [
  { img: P.desk, lead: "Small, finishable steps beat long, scattered sessions.", hi: "Each competency is a short lesson with practice built in,", rest: " so every evening ends with something done.", tag: "Guided lessons" },
  { img: P.lab, lead: "Understanding comes from asking the next question.", hi: "The tutor answers in your medium and cites the page it used,", rest: " so you can check every explanation yourself.", tag: "AI tutor" },
  { img: P.notes, lead: "Memory needs a schedule, not a cram.", hi: "Spaced-repetition flashcards bring ideas back just before you forget them,", rest: " a few minutes a day.", tag: "Flashcards" },
  { img: P.books, lead: "Exam day should feel familiar.", hi: "Timed papers save as you go and mark themselves,", rest: " so you know where you stand long before August.", tag: "Examinations" },
];

function Principles() {
  const [i, setI] = useState(0);
  const go = useCallback((d: number) => setI((v) => (v + d + slides.length) % slides.length), []);
  useEffect(() => {
    if (reduced()) return;
    const t = setInterval(() => go(1), 7000);
    return () => clearInterval(t);
  }, [go, i]);
  const s = slides[i];
  return <section className="mk-band">
    <div className="mk-wrap">
      <Reveal className="mk-center"><h2 className="mk-h2 light">Study infrastructure built around the official A/L syllabus</h2></Reveal>
      <Reveal className="mk-subjects" delay={80}>
        {([["Biology", Dna], ["Chemistry", FlaskConical], ["Physics", Atom], ["Combined Mathematics", FunctionSquare], ["English · සිංහල · தமிழ்", Languages]] as const).map(([name, Icon]) =>
          <span key={name}><Icon size={22} strokeWidth={1.6} />{name}</span>)}
      </Reveal>
      <div className="mk-slide" key={i}>
        <div className="mk-slide-img"><img src={photo(s.img, 900)} alt="" loading="lazy" /><span>{s.tag}</span></div>
        <div className="mk-slide-copy">
          <p className="q">{s.lead} <em>{s.hi}</em>{s.rest}</p>
          <p className="by">How {brand} works · {s.tag}</p>
        </div>
      </div>
      <div className="mk-slide-nav">
        <span>{String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
        <button type="button" aria-label="Previous" onClick={() => go(-1)}><ArrowLeft size={18} /></button>
        <button type="button" aria-label="Next" onClick={() => go(1)}><ArrowRight size={18} /></button>
      </div>
    </div>
  </section>;
}

const people = [
  { key: "Students", c: "green", img: P.reading, title: "Clarity, consistency and confidence, topic by topic", text: `${brand} turns a two-year syllabus into small, finishable steps, with practice and review built into every one—so you always know what to do next.`, link: `See how students study with ${brand}` },
  { key: "Teachers & tutors", c: "blue", img: P.teacher, title: "Content you can trust and point students to", text: "Every summary is tied to a syllabus competency and a source page. An editorial workflow keeps authoring, review and publishing separate.", link: "Explore the editorial workspace" },
  { key: "Parents", c: "orange", img: P.parent, title: "Know your child is on track, without hovering", text: "A calm, ad-free space that shows real progress: lessons completed, questions answered and how accuracy is improving week to week.", link: "Learn how progress is shared" },
  { key: "Schools", c: "pink", img: P.library, title: "One consistent study space for every A/L class", text: "Give every student the same syllabus-aligned foundation, in the medium they learn in, without new hardware or installs.", link: "Talk to us about schools" },
];

function People() {
  const [tab, setTab] = useState(0);
  const p = people[tab];
  return <section className="mk-section" id="people"><div className="mk-wrap">
    <Reveal className="mk-center">
      <Eyebrow c="pink">PEOPLE</Eyebrow>
      <h2 className="mk-h2">Built for students, designed with teachers</h2>
      <p className="mk-lead">A/L preparation involves more than the student. {brand} is shaped around how students, teachers and families actually work together.</p>
    </Reveal>
    <div className="mk-ptabs" role="tablist" aria-label="Who it is for">
      {people.map((x, n) => <button key={x.key} type="button" role="tab" aria-selected={tab === n} className={tab === n ? "on" : ""} onClick={() => setTab(n)}><i className={`dot ${x.c}`} />{x.key}</button>)}
    </div>
    <div className="mk-person" role="tabpanel" key={tab}>
      <div className="mk-person-photo"><span className="stack" /><img src={photo(p.img, 1100)} alt="" /></div>
      <div className="mk-person-copy">
        <h3>{p.title}</h3>
        <p>{p.text}</p>
        <Link href="/study/help" className="mk-link"><ArrowDot />{p.link}</Link>
      </div>
    </div>
  </div></section>;
}

const uses = [
  { c: "green", title: "Know exactly what is on the paper", tag: "Syllabus coverage" },
  { c: "pink", title: "Ask until it finally clicks", tag: "AI tutor" },
  { c: "blue", title: "Practise under real exam conditions", tag: "Examinations" },
  { c: "orange", title: "Remember it on exam day", tag: "Spaced repetition" },
  { c: "violet", title: "Learn in the language you think in", tag: "Three mediums" },
  { c: "green", title: "Stay on a plan you can keep", tag: "Study planner" },
];

function UseCases() {
  const track = useRef<HTMLDivElement>(null);
  const move = (d: number) => {
    const el = track.current;
    if (el) el.scrollBy({ left: d * Math.min(el.clientWidth * 0.8, 360), behavior: reduced() ? "auto" : "smooth" });
  };
  return <section className="mk-band dark">
    <div className="mk-wrap">
      <Reveal>
        <Eyebrow c="blue">USE CASES</Eyebrow>
        <h2 className="mk-h2 light">Made for how students actually study</h2>
        <p className="mk-lead light">Revision is not just reading. It is planning, practising, forgetting and remembering again. {brand} brings all of it into one place.</p>
      </Reveal>
    </div>
    <div className="mk-cards" ref={track}>
      {uses.map((u, i) => <Reveal key={u.title} delay={i * 70} className={`mk-card ${u.c}`}>
        <Link href="/signup"><h3>{u.title}</h3><span>{u.tag}<ArrowRight size={18} /></span></Link>
      </Reveal>)}
    </div>
    <div className="mk-wrap mk-cards-nav">
      <button type="button" aria-label="Scroll use cases left" onClick={() => move(-1)}><ArrowLeft size={18} /></button>
      <button type="button" aria-label="Scroll use cases right" onClick={() => move(1)}><ArrowRight size={18} /></button>
    </div>
  </section>;
}

const tools = [
  { c: "pink", icon: BookOpen, title: "Guided lessons", text: "Syllabus-ordered summaries with learning outcomes, so every session has a clear finish line.", href: "/study/subjects" },
  { c: "green", icon: ClipboardCheck, title: "Practice questions", text: "Objective questions with instant feedback and an explanation for every option.", href: "/study/practice" },
  { c: "blue", icon: Timer, title: "Examinations", text: "Timed papers that save as you go. Resume any attempt and review marks after submitting.", href: "/study/exams" },
  { c: "violet", icon: Layers3, title: "Flashcards", text: "Spaced-repetition reviews scheduled for you, a few minutes a day.", href: "/study/flashcards" },
  { c: "orange", icon: NotebookPen, title: "Notebook & planner", text: "Notes beside every lesson and a study plan that counts down to exam day.", href: "/study/planner" },
];

function Platform() {
  return <section className="mk-section mint"><div className="mk-wrap mk-narrow">
    <Reveal className="mk-center">
      <h2 className="mk-h2">The platform behind better revision: all of your study tools, one place</h2>
      <p className="mk-lead">Students get one place to go. Every tool shares the same subjects, the same progress and the same medium.</p>
    </Reveal>
    <div className="mk-rows">{tools.map((t, i) => <Reveal key={t.title} delay={i * 60}>
      <Link href={t.href} className="mk-row"><span className={`sq ${t.c}`}><t.icon size={18} /></span><span><strong>{t.title}</strong><small>{t.text}</small></span><ArrowRight size={18} className="go" /></Link>
    </Reveal>)}</div>
    <Reveal className="mk-intel">
      <span className="mk-intel-badge"><span className="sq dark"><Sparkles size={16} /></span><span><small>POWERED BY</small>{brand} Intelligence</span></span>
      <p>An AI tutor grounded in the syllabus. It explains in plain language, answers in your medium, and shows the page every answer came from.</p>
      <Link href="/study/tutor" className="mk-link"><ArrowDot />Try the tutor</Link>
    </Reveal>
  </div></section>;
}

function Cta() {
  return <section className="mk-section"><div className="mk-wrap">
    <Reveal className="mk-cta">
      <div className="mk-cta-img"><img src={photo(P.uniforms, 1000)} alt="A teacher talking with a student in school uniform" loading="lazy" /></div>
      <div className="mk-cta-copy">
        <h2 className="mk-h2">Take the first step toward exam day</h2>
        <p>Create an account, choose your subjects and medium, and start your first lesson in under a minute.</p>
        <div className="mk-actions"><Link href="/signup" className="mk-btn mk-btn-dark mk-btn-lg">Get started<ArrowDot /></Link><Link href="/login" className="mk-btn mk-btn-line mk-btn-lg">I have an account</Link></div>
      </div>
    </Reveal>
  </div></section>;
}

const resources = [
  { tag: "GUIDE", c: "green", title: "How to plan the final six months before your A/Ls", href: "/study/planner", img: P.desk },
  { tag: "SYLLABUS", c: "blue", title: "Explore all 371 competencies across four subjects", href: "/study/syllabus", img: P.library },
  { tag: "HOW WE WORK", c: "violet", title: "Where our summaries come from and how we cite them", href: "/study/help", img: P.books },
];

function Resources() {
  return <section className="mk-section mk-pt0"><div className="mk-wrap">
    <Reveal className="mk-head-row"><h2 className="mk-h2 sm">Latest insights and resources</h2><Link href="/study/library" className="mk-link"><ArrowDot />View all</Link></Reveal>
    <div className="mk-res">{resources.map((r, i) => <Reveal key={r.title} delay={i * 90}>
      <Link href={r.href} className="mk-res-card">
        <div className="mk-res-img"><img src={photo(r.img, 800)} alt="" loading="lazy" /></div>
        <p className="mk-eyebrow sm"><i className={`dot ${r.c}`} />{r.tag}</p>
        <h3>{r.title}</h3>
        <span className="mk-link"><ArrowDot />Read now</span>
      </Link>
    </Reveal>)}</div>
  </div></section>;
}

function Footer() {
  const cols = [{ title: "Platform", links: menus[0].items }, { title: "Subjects", links: menus[1].items }, { title: "Resources", links: menus[2].items }];
  return <footer className="mk-footer"><div className="mk-wrap">
    <div className="mk-footer-top">
      <div className="mk-footer-brand"><Logo /><p>The independent study platform for Sri Lankan G.C.E. Advanced Level students.</p>
        <Link href="/signup" className="mk-btn mk-btn-lime">Get started<ArrowDot /></Link></div>
      {cols.map((c) => <div key={c.title}><h4>{c.title}</h4><ul>{c.links.map((l) => <li key={l.label}><Link href={l.href}>{l.label}</Link></li>)}</ul></div>)}
      <div><h4>Account</h4><ul><li><Link href="/login">Sign in</Link></li><li><Link href="/signup">Create account</Link></li><li><Link href="/dashboard">Open workspace</Link></li></ul></div>
    </div>
    <div className="mk-footer-base">
      <span>© {new Date().getFullYear()} {brand}. Independent; not affiliated with the NIE or the Department of Examinations.</span>
      <span>Photography via <a href="https://unsplash.com" rel="noreferrer" target="_blank">Unsplash</a></span>
    </div>
  </div></footer>;
}

export function Marketing() {
  return <div className="mk">
    <a className="skip-link" href="#mk-main">Skip to content</a>
    <Link href="/study/syllabus" className="mk-announce"><span>New: study summaries in Sinhala and Tamil for every mapped competency.</span><b>Explore the syllabus</b></Link>
    <Header />
    <main id="mk-main">
      <Hero />
      <Stats />
      <Coverage />
      <Engaged />
      <Principles />
      <People />
      <UseCases />
      <Platform />
      <Cta />
      <Resources />
    </main>
    <Footer />
  </div>;
}
