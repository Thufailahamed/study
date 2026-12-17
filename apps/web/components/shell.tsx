"use client";

import { brand } from "@study/config";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Dialog } from "radix-ui";
import { ArrowDownRight, ArrowRight, Award, BookOpen, Calculator, CalendarClock, CalendarDays, ChevronRight, CircleHelp, ClipboardCheck, Compass, FlaskConical, Languages, Layers3, LayoutDashboard, LibraryBig, Menu, NotebookPen, Search, Settings2, Sparkles, Target, Timer, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { api } from "@/lib/api";
import { useStudent } from "@/lib/queries";
import { ThemeToggle } from "@/components/theme";

const sections = [
  { label: "LEARN", links: [
    { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { label: "My subjects", href: "/study/subjects", icon: BookOpen },
    { label: "Syllabus", href: "/study/syllabus", icon: Compass },
    { label: "AI tutor", href: "/study/tutor", icon: Sparkles },
    { label: "Resource library", href: "/study/library", icon: LibraryBig },
  ] },
  { label: "PRACTISE", links: [
    { label: "Practice questions", href: "/study/practice", icon: ClipboardCheck },
    { label: "Examinations", href: "/study/exams", icon: Timer },
    { label: "Flashcards", href: "/study/flashcards", icon: Layers3 },
    { label: "My notebook", href: "/study/notebook", icon: NotebookPen },
  ] },
  { label: "PLAN", links: [
    { label: "Study planner", href: "/study/planner", icon: CalendarDays },
    { label: "Exam logistics", href: "/study/logistics", icon: CalendarClock },
    { label: "Admissions & Z-score", href: "/study/admissions", icon: Calculator },
    { label: "Settings", href: "/study/settings", icon: Settings2 },
  ] },
  { label: "TOOLS & GUIDES", links: [
    { label: "Topic question bank", href: "/study/topic-bank", icon: Target },
    { label: "Live mock exams", href: "/study/mocks", icon: Award },
    { label: "Trilingual glossary", href: "/study/glossary", icon: Languages },
    { label: "Practicals & sheets", href: "/study/practicals", icon: FlaskConical },
  ] },
];

const isActive = (path: string, href: string) => path === href || path.startsWith(`${href}/`);

function Sidebar({ path, close }: { path: string; close: () => void }) {
  return <>
    <Link className="brand" href="/dashboard" onClick={close}><img src="/mark.svg" alt="" width="38" height="38" /><span>{brand}<small>LEARNING SPACE</small></span></Link>
    <nav aria-label="Study navigation" className="nav">
      {sections.map((section) => <div className="nav-section" key={section.label}>
        <p>{section.label}</p>
        {section.links.map(({ href, icon: Icon, label }) => <Link
          key={href} onClick={close} href={href} className={isActive(path, href) ? "nav-link active" : "nav-link"}
          aria-current={isActive(path, href) ? "page" : undefined}
        ><Icon size={17} strokeWidth={1.7} /><span>{label}</span></Link>)}
      </div>)}
    </nav>
    <Link className="side-help" href="/study/help" onClick={close}><CircleHelp size={17} /><span>Help &amp; sources</span><ArrowDownRight size={14} /></Link>
  </>;
}

function SearchDialog({ open, setOpen }: { open: boolean; setOpen: (open: boolean) => void }) {
  const [query, setQuery] = useState("");
  const [after, setAfter] = useState<string>();
  const result = useQuery({
    queryKey: ["search",query,after], enabled: open && query.trim().length >= 2,
    queryFn: () => api<{items:{id: string; title: string; subject_id: string; subject: string}[]; next: string | null}>(
      "/search?" + new URLSearchParams({ q: query.trim(), ...(after ? { after } : {}) }),
    ),
  });
  return <Dialog.Root open={open} onOpenChange={setOpen}>
    <Dialog.Portal><Dialog.Overlay className="overlay" /><Dialog.Content className="search-dialog">
      <Dialog.Title>Search lessons</Dialog.Title>
      <Dialog.Description className="muted">Find learning materials by subject, topic or lesson title.</Dialog.Description>
      <div className="search-input"><Search size={18} /><input aria-label="Search term" value={query} onChange={(event) => { setAfter(undefined); setQuery(event.target.value); }} placeholder="Try “cell biology”" maxLength={100} /></div>
      {result.isFetching && <p role="status">Searching…</p>}
      {result.isError && <p role="alert">{result.error.message}</p>}
      {result.data && (result.data.items.length ? <ul className="search-results">{result.data.items.map((item) =>
        <li key={item.id}><Link href={`/subjects/${item.subject_id}#${item.id}`} onClick={() => setOpen(false)}>
          <span><strong>{item.title}</strong><small>{item.subject}</small></span><ArrowRight size={16} /></Link></li>)}</ul> : <p>No lessons match your search.</p>)}
      {(after || result.data?.next) && <div className="actions">
        {after && <button className="button secondary" onClick={() => setAfter(undefined)}>First page</button>}
        {result.data?.next && <button className="button secondary" onClick={() => setAfter(result.data?.next ?? undefined)}>Next page</button>}
      </div>}
      <Dialog.Close className="icon-button dialog-close" aria-label="Close search"><X size={20} /></Dialog.Close>
    </Dialog.Content></Dialog.Portal>
  </Dialog.Root>;
}

/** Marketing and account pages render full-bleed, without the study workspace chrome. */
const standalone = new Set(["/", "/login", "/signup"]);

export function Shell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const [search, setSearch] = useState(false);
  const [mobile, setMobile] = useState(false);
  const student = useStudent();
  const section = sections.flatMap(({ links }) => links).find(({ href }) => isActive(path, href));
  const current = section?.label ?? (path.startsWith("/subjects/") ? "Subject workspace" : path.startsWith("/practice/papers/") ? "Past paper" : path.startsWith("/assessments/") ? "Timed assessment" : "Study space");

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearch((current) => !current);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  if (standalone.has(path)) return <>{children}</>;
  // Past-paper practice runs full screen: the page draws its own exam-style chrome.
  if (path.startsWith("/practice/papers/")) return <><a className="skip-link" href="#main">Skip to question</a>{children}
    <SearchDialog open={search} setOpen={setSearch} /></>;
  return <div className="app-shell">
    <a className="skip-link" href="#main">Skip to content</a>
    <aside className="sidebar"><Sidebar path={path} close={() => setMobile(false)} /></aside>
    <Dialog.Root open={mobile} onOpenChange={setMobile}>
      <Dialog.Portal><Dialog.Overlay className="overlay" /><Dialog.Content className="mobile-sidebar">
        <Dialog.Title className="sr-only">Study navigation</Dialog.Title>
        <Dialog.Description className="sr-only">Navigate to another section of your study space.</Dialog.Description>
        <Sidebar path={path} close={() => setMobile(false)} />
        <Dialog.Close className="icon-button dialog-close" aria-label="Close navigation"><X size={20} /></Dialog.Close>
      </Dialog.Content></Dialog.Portal>
    </Dialog.Root>
    <div className="app-body">
      <header className="topbar">
        <div className="breadcrumb"><button className="icon-button menu-button" onClick={() => setMobile(true)} aria-label="Open navigation"><Menu size={21} /></button>
          <span className="breadcrumb-root">Workspace</span><ChevronRight className="breadcrumb-root" size={14} /><strong>{current}</strong>
        </div>
        <div className="top-actions">
          <button type="button" className="top-search" onClick={() => setSearch(true)} aria-label="Search lessons"><Search size={16} /><span>Search anything</span><kbd>⌘ K</kbd></button>
          <ThemeToggle className="icon-button" />
          <Link className="profile-button" href={student.data ? "/study/settings" : "/login"}>{student.data ? student.data.name.trim().slice(0,2).toUpperCase() : "Sign in"}</Link>
        </div>
      </header>
      <main id="main" className="main-content">{children}</main>
    </div>
    <SearchDialog open={search} setOpen={setSearch} />
  </div>;
}
