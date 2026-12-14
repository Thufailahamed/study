"use client";

import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, BookOpen, Clock3 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { subjectQuery, useStudent } from "@/lib/queries";
import { LessonVideos } from "./media";
import { Flashcard, MarkComplete, PracticeQuestion } from "./activities";

export function SubjectWorkspace({ id }: {id: string}) {
  const student = useStudent();
  const [locale,setLocale] = useState<string>();
  const language = locale ?? student.data?.profile?.locale ?? "en";
  const detail = useQuery(subjectQuery(id,language));
  if (detail.isPending) return <p className="panel" role="status">Loading subject…</p>;

  return <>
    <Link href="/study/subjects" className="back-link"><ArrowLeft size={16} /> Subject catalogue</Link>
    <div className="page-intro">
      <div><p className="overline">SUBJECT WORKSPACE</p><h1>{detail.data?.subject.name ?? "Subject"}</h1>
        <p>{detail.data?.topics.some((topic) => topic.demo) ? "Original demo lessons and activities" : "Lessons and study resources"}</p></div>
      <label className="inline-label">Medium<select value={language} onChange={(e) => setLocale(e.target.value)}>
        <option value="en">English</option><option value="si">සිංහල</option><option value="ta">தமிழ்</option>
      </select></label>
    </div>
    {detail.isError && <p className="panel" role="alert">{detail.error.message}</p>}
    {detail.data && <>
      <nav className="tabs" aria-label="Subject sections">
        <Link href="/study/syllabus">Verified A/L outline</Link>
        <a href="#lessons">Lessons &amp; syllabus</a><a href="#practice">Practice</a><a href="#revision">Flashcards</a>
      </nav>
      <section className="section stack" id="lessons">
        {detail.data.topics.length === 0 && <p className="panel">There are no published topics in this subject.</p>}
        {detail.data.topics.map((topic) => <div className="panel lesson" key={topic.topic_id}>
          <p className="overline">{topic.syllabus_label} / {topic.unit_title}</p><h2>{topic.topic_title}</h2>
          {!!topic.outcomes.length && <details className="outcomes"><summary>Learning outcomes</summary><ul>{topic.outcomes.map((outcome) => <li key={outcome.code}>{outcome.statement}</li>)}</ul></details>}
          {topic.lessons.map((lesson) => <article id={lesson.id} key={lesson.id} className="lesson-article">
            <div className="lesson-heading"><BookOpen size={19} /><h3>{lesson.title}</h3><span><Clock3 size={14} /> {lesson.minutes} min</span></div>
            <p className="muted">{lesson.summary}</p>
            {lesson.body.split("\n\n").map((paragraph,idx) => <p className="lesson-paragraph" key={idx}>{paragraph}</p>)}
            {lesson.source_url?.startsWith("https://") && <p><a className="text-link" href={lesson.source_url}>Lesson source</a></p>}
            <LessonVideos id={lesson.id} />
            <MarkComplete id={lesson.id} />
          </article>)}
        </div>)}
      </section>
      <section id="practice" className="section stack"><h2>Practice</h2>{detail.data.questions.length ? detail.data.questions.map((question) =>
        <PracticeQuestion key={question.id} question={question} />) : <p className="panel">There are no published practice questions.</p>}</section>
      <section id="revision" className="section stack"><h2>Flashcards</h2>{detail.data.cards.length ? detail.data.cards.map((card) =>
        <Flashcard key={card.id} card={card} />) : <p className="panel">There are no published flashcards.</p>}</section>
    </>}
  </>;
}
