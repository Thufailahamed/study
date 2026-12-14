"use client";

import { useMutation, useQueries, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowRight, BookOpen, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { api, write } from "@/lib/api";
import { subjectQuery, useCatalogue, useStudent } from "@/lib/queries";
import { SubjectCard } from "./dashboard";
import { ResourceFiles } from "./media";
import { VerifiedSyllabus } from "./verified-syllabus";
import { BiologyEntry, ChemistryEntry, MathsEntry, PhysicsEntry } from "./physics/entry";
import { Tutor } from "./tutor";
import { Assessments, PaperPracticeLinks, type EarlierPaper } from "./exams";
import { Flashcard } from "./activities";
import { StudyPlanner } from "./planner";

const sources = [
  { title: "National Institute of Education", url: "https://www.nie.lk/", description: "Sri Lanka’s national institute for curricula and teacher resources." },
  { title: "Department of Examinations", url: "https://www.exams.gov.lk/", description: "Examination announcements, timetables and resources." },
];

const title = {
  subjects: ["Subject catalogue","Browse published subjects and see what you can study."],
  syllabus: ["Syllabus explorer","Browse NIE’s verified A/L outlines and open the original source pages."],
  library: ["Resource library","Find authoritative sources for Sri Lankan examinations."],
  tutor: ["AI tutor","Ask a curriculum question and see the academic sources used in the response."],
  exams: ["Examinations","Attempt timed assessments and review your results."],
  practice: ["Practice questions","Answer published questions and review worked feedback."],
  flashcards: ["Flashcards","Recall the answer before you turn the card."],
  notebook: ["My notebook","Keep personal notes in one place."],
  planner: ["Study planner","Choose the examination and subjects you’re preparing for."],
  settings: ["Settings","Manage your account and study preferences."],
  help: ["Help & sources","Learn how the demonstration curriculum and progress work."],
} as const;

export type Section = keyof typeof title;

function Loading({ text }: { text: string }) {
  return <p className="panel" role="status">{text}</p>;
}

function SignIn({ text }: { text: string }) {
  return <div className="panel stack"><p>{text}</p><Link className="button primary" href="/login">Sign in <ArrowRight size={16} /></Link></div>;
}

function Notebook() {
  const student = useStudent();
  const client = useQueryClient();
  const [text,setText] = useState("");
  const [after,setAfter] = useState<string>();
  const notes = useQuery({
    queryKey:["notebook",student.data?.name,after], enabled: Boolean(student.data),
    queryFn: () => api<{items:{id:string;body:string;updated_at:string}[];next:string|null}>(`/notebook${after ? "?after="+after : ""}`),
  });
  const save = useMutation({
    mutationFn: () => api("/notebook",write("POST",{text})),
    onSuccess: () => { setText(""); setAfter(undefined); return client.invalidateQueries({queryKey:["notebook"]}); },
  });
  if (student.isError) return <p role="alert">{student.error.message}</p>;
  if (student.isPending) return <Loading text="Loading your account…" />;
  if (!student.data) return <SignIn text="Sign in to save notes to your account." />;
  return <div className="stack">
    <form className="panel form stack" onSubmit={(e) => {e.preventDefault();save.mutate();}}>
      <label>New note<textarea rows={5} required maxLength={10000} value={text} onChange={(e) => setText(e.target.value)} /></label>
      <div className="actions"><button className="button primary" disabled={save.isPending || !text.trim()}>Save note</button>{save.isError && <p role="alert">{save.error.message}</p>}</div>
    </form>
    {notes.isError && <p role="alert">{notes.error.message}</p>}
    {notes.data?.items.length === 0 && <p className="muted">Your notebook is empty.</p>}
    {notes.data?.items.map((note) => <article className="panel note" key={note.id}><p>{note.body}</p></article>)}
    <div className="actions">{after && <button className="button secondary" onClick={() => setAfter(undefined)}>First page</button>}{notes.data?.next && <button className="button secondary" onClick={() => setAfter(notes.data?.next ?? undefined)}>Next page</button>}</div>
  </div>;
}

function Settings() {
  const student = useStudent();
  const client = useQueryClient();
  const router = useRouter();
  const signOut = useMutation({
    mutationFn: () => api("/auth/sign-out",write("POST",{})),
    onSuccess: () => {
      client.removeQueries({predicate: ({queryKey}) => ["notebook","attempt","attempt-history","editorial","editorial-detail","study-plans","recordings"].includes(String(queryKey[0]))});
      client.setQueryData(["student"],null);
      router.replace("/");
    },
  });
  if (student.isError) return <p role="alert">{student.error.message}</p>;
  if (student.isPending) return <Loading text="Loading your account…" />;
  if (!student.data) return <SignIn text="Sign in to manage your study preferences." />;
  return <div className="panel stack"><h2>{student.data.name}</h2>
    <Link className="text-link" href="/study/planner">Edit study preferences <ArrowRight size={15} /></Link>
    <button className="button secondary" disabled={signOut.isPending} onClick={() => signOut.mutate()}>Sign out</button>
    {signOut.isError && <p role="alert">{signOut.error.message}</p>}
  </div>;
}

function SourceLinks() {
  return <div className="stack">{sources.map(({title,url,description}) => <a className="panel source-card" key={url} href={url}>
    <span className="next-icon sage"><BookOpen size={18} /></span><div><h2>{title}</h2><p>{description}</p></div><ExternalLink size={17} />
  </a>)}</div>;
}

function PracticeHero() {
  const student = useStudent();
  const practice = student.data?.practice;
  const rate = practice?.total ? Math.round(practice.correct/practice.total*100) : null;
  return <header className="pq-hero">
    <div className="pq-hero-copy">
      <div className="eyebrow"><span /> PRACTISE</div>
      <h1>Practice questions</h1>
      <p>Work through real past papers question by question. Check every answer and learn from the worked feedback.</p>
    </div>
    <div className="pq-hero-stats" aria-label="Your practice record">
      <div className="pq-ring" style={{["--p" as string]:rate ?? 0}} aria-hidden="true"><strong>{rate === null ? "—" : `${rate}%`}</strong><small>accuracy</small></div>
      <dl>
        <div><dt>Questions checked</dt><dd>{practice?.total ?? 0}</dd></div>
        <div><dt>Answered correctly</dt><dd>{practice?.correct ?? 0}</dd></div>
        {student.data === null && <div className="pq-hero-signin"><Link href="/login">Sign in to keep your record <ArrowRight size={14} /></Link></div>}
      </dl>
      <p className="sr-only">Accuracy {rate === null ? "not yet measured" : `${rate} percent`}.</p>
    </div>
  </header>;
}

function CatalogueContent({ section }: {section: "subjects" | "flashcards"}) {
  const catalogue = useCatalogue();
  const student = useStudent();
  const [filter,setFilter] = useState("");
  const locale = student.data?.profile?.locale ?? "en";
  const showDetails = section === "flashcards";
  const all = catalogue.data?.subjects ?? [];
  const subjects = all.filter((item) => !filter || item.id === filter);
  const details = useQueries({queries: showDetails ? subjects.map(({id}) => subjectQuery(id,locale)) : []});
  if (catalogue.isPending) return <Loading text="Loading the curriculum…" />;
  if (catalogue.isError) return <div className="panel stack" role="alert"><p>{catalogue.error.message}</p><button className="button secondary" onClick={() => catalogue.refetch()}>Try again</button></div>;

  if (section === "subjects") return subjects.length ? <div className="subject-grid">{subjects.map((item) => <SubjectCard subject={item} key={item.id} />)}</div> : <p className="panel">No subjects have been published.</p>;
  return <div className="stack">
    <div className="chips" role="group" aria-label="Subject">
      <button type="button" className="chip" aria-pressed={!filter} onClick={() => setFilter("")}>All subjects</button>
      {all.map((item) => <button type="button" className="chip" key={item.id} aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>{item.name}</button>)}
    </div>
    {details.some((entry) => entry.isPending) && <Loading text="Loading materials…" />}
    {details.some((entry) => entry.isError) && <p role="alert" className="panel">Some materials could not be loaded for the selected medium.</p>}
    {!all.length && <p className="panel">No published subjects.</p>}
    {details.map(({data}) => data && <section key={data.subject.id} className="stack">
      <div className="section-title subject-head"><h2>{data.subject.name}</h2>
        <small>{`${data.cards.length} ${data.cards.length === 1 ? "card" : "cards"}`}</small></div>
      {data.cards.length ? data.cards.map((card) => <Flashcard key={card.id} card={card} />) : <p className="muted">No published flashcards.</p>}
    </section>)}
  </div>;
}

export function StudySection({ section, earlierPapers }: {section: Section; earlierPapers:EarlierPaper[]}) {
  const [heading, description] = title[section];
  return <>
    {section === "practice" ? <PracticeHero /> : section === "planner" ? null :
      <div className="page-intro"><div><div className="eyebrow"><span /> STUDY WORKSPACE</div><h1>{heading}</h1><p>{description}</p></div></div>}
    {section === "library" && <div className="stack"><ResourceFiles /><h2>Official sources</h2><SourceLinks /></div>}
    {section === "help" && <div className="stack"><div className="panel stack"><h2>Using this workspace</h2>
      <p>Demo units and questions are original sample material. Open a subject to read a lesson, check a practice answer or reveal a flashcard.</p>
      <p>When you sign in, the workspace keeps your lesson completion, practice results and scheduled reviews in your account.</p></div><SourceLinks /></div>}
    {section === "syllabus" && <div className="stack"><div className="px-entries"><PhysicsEntry /><ChemistryEntry /><MathsEntry /><BiologyEntry /></div><VerifiedSyllabus /></div>}
    {section === "tutor" && <Tutor />}
    {section === "exams" && <Assessments />}
    {section === "practice" && <div className="stack"><PaperPracticeLinks earlierPapers={earlierPapers} /></div>}
    {section === "notebook" && <Notebook />}
    {section === "settings" && <Settings />}
    {section === "planner" && <StudyPlanner />}
    {(section === "subjects" || section === "flashcards") && <CatalogueContent section={section} />}
  </>;
}
