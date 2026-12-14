"use client";

import Link from "next/link";
import { ArrowDownRight, ArrowRight, Atom, BookOpen, CalendarDays, ChevronRight, ClipboardCheck, Dna, FlaskConical, FunctionSquare, Layers3, Sparkles } from "lucide-react";
import type { Subject } from "@study/curriculum";
import { useCatalogue, useStudent } from "@/lib/queries";

const icons = { sage: Dna, lilac: FlaskConical, blue: Atom, peach: FunctionSquare };
const labels = {
  sage: "Cells, systems & living organisms",
  lilac: "Matter, structure & reactions",
  blue: "Motion, energy & forces",
  peach: "Functions, mechanics & more",
};

export function SubjectCard({ subject }: { subject: Subject }) {
  const theme = Object.hasOwn(icons,subject.theme) ? subject.theme as keyof typeof icons : "sage";
  const Icon = icons[theme];
  return <Link className="subject-card" href={`/subjects/${subject.id}`}>
    <div className="subject-card-top"><span className={`subject-icon ${theme}`}><Icon size={23} strokeWidth={1.65} /></span><ArrowDownRight size={17} className="card-arrow" /></div>
    <h3>{subject.name}</h3>
    <p>{labels[theme]}</p>
    <span className="subject-meta"><BookOpen size={13} /> {subject.lessons} {subject.lessons === 1 ? "lesson" : "lessons"}</span>
  </Link>;
}

export function Dashboard() {
  const catalogue = useCatalogue();
  const student = useStudent();
  const user = student.data;
  const selected = catalogue.data?.subjects.filter((subject) => user?.subjects.includes(subject.id));
  const targets = [
    { title: "Practise a topic", text: "Work through a question and check your answer.", href: "/study/practice", icon: ClipboardCheck, theme: "sage" },
    { title: "Review flashcards", text: "Use active recall to revisit key concepts.", href: "/study/flashcards", icon: Layers3, theme: "lilac" },
    { title: "Plan your studies", text: "Set your exam year, stream and subjects.", href: "/study/planner", icon: CalendarDays, theme: "peach" },
  ];

  return <>
    <div className="page-intro"><div><div className="eyebrow"><span /> G.C.E. ADVANCED LEVEL</div><h1>{user ? `Welcome, ${user.name.split(" ")[0]}` : "Your study space"}</h1><p>Build understanding, one topic at a time.</p></div>
      {catalogue.data?.demo && <span className="mode-tag"><span /> Demo curriculum</span>}
    </div>
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="hero-tag"><Sparkles size={14} /> SELF-PACED LEARNING</div>
        <h2 id="hero-title">Small steps.<br /><em>Big possibilities.</em></h2>
        <p>Make time for what matters. Pick a subject and take your next step towards A/Ls.</p>
        <Link href={selected?.length ? `/subjects/${selected[0].id}` : "/study/subjects"} className="button hero-button">{selected?.length ? "Continue learning" : "Explore subjects"}<ArrowRight size={17} /></Link>
      </div>
      <div className="hero-photo">
        <img src="https://images.unsplash.com/photo-1617009762269-c062aaf6b3a0?auto=format&fit=crop&w=1100&q=72" alt="A student reading at a desk" />
        <span className="hero-chip c1" aria-hidden="true"><i /> One step at a time</span>
        <span className="hero-chip c2" aria-hidden="true"><i /> Built for A/Ls</span>
      </div>
    </section>
    {user && <section className="progress-grid" aria-label="Your learning activity">
      <div className="panel"><small>Lessons completed</small><strong>{user.completed.length}</strong></div>
      <div className="panel"><small>Questions answered</small><strong>{user.practice.total}</strong></div>
      <div className="panel"><small>Practice accuracy</small><strong>{user.practice.total ? `${Math.round(user.practice.correct / user.practice.total * 100)}%` : "—"}</strong></div>
    </section>}
    <section className="section" aria-labelledby="subject-heading">
      <div className="section-title"><div><h2 id="subject-heading">{selected?.length ? "My subjects" : "Explore subjects"}</h2><p>{selected?.length ? "Return to your selected subjects." : "Find a place to start in the A/L catalogue."}</p></div><Link className="text-link" href="/study/subjects">View catalogue <ArrowRight size={16} /></Link></div>
      {catalogue.isPending && <p className="panel" role="status">Loading the subject catalogue…</p>}
      {catalogue.isError && <div className="panel" role="alert"><p>{catalogue.error.message}</p><button className="button secondary" onClick={() => catalogue.refetch()}>Try again</button></div>}
      {catalogue.data?.subjects.length === 0 && <p className="panel">Published subjects will appear here.</p>}
      <div className="subject-grid">{(selected?.length ? selected : catalogue.data?.subjects)?.slice(0,4).map((subject) => <SubjectCard key={subject.id} subject={subject} />)}</div>
    </section>
    <section className="section next-section" aria-labelledby="next-heading">
      <div className="section-title"><div><h2 id="next-heading">Your next steps</h2><p>Choose how you want to study today.</p></div></div>
      <div className="next-grid">{targets.map(({ title, text, href, icon: Icon, theme }) => <Link className="next-card" key={href} href={href}>
        <span className={`next-icon ${theme}`}><Icon size={18} /></span><span><strong>{title}</strong><small>{text}</small></span><ChevronRight size={16} />
      </Link>)}</div>
    </section>
  </>;
}
