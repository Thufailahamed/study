"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { api, write } from "@/lib/api";
import { syllabusMediums, type SyllabusMedium } from "@/lib/syllabus-medium";
import { useCatalogue, useStudent } from "@/lib/queries";
import { TutorPractice } from "./tutor-practice";

type Answer = {evidence?:"learning-outcomes"|"reference";kind:"sources"|"generated"|"abstained";answer:string;citations:{id:string;title:string;url:string}[]};

export function Tutor() {
  const status = useQuery({queryKey:["tutor-status"],queryFn:() => api<{enabled:boolean;mode:"sources"|"generated"}>("/ai/status")});
  const catalogue = useCatalogue();
  const student = useStudent();
  const [question,setQuestion] = useState("");
  const [medium,setMedium] = useState<SyllabusMedium>("en");
  const [subject,setSubject] = useState("");
  const [selectedSyllabus,setSyllabus] = useState("");
  const [mode,setMode] = useState("simple");
  const [running,setRunning] = useState(false);
  const [error,setError] = useState("");
  const [progress,setProgress] = useState("");
  const [answer,setAnswer] = useState<Answer>();

  const offerings = catalogue.data?.offerings.filter(({locale}) => locale === medium) ?? [];
  const versions = catalogue.data?.curricula.filter((version) =>
    offerings.some((item) => item.subject_id === subject && item.syllabus_id === version.id)) ?? [];
  const syllabus = selectedSyllabus || versions[0]?.id || "";

  async function ask(event: FormEvent) {
    event.preventDefault();
    setError("");
    setAnswer(undefined);
    setRunning(true);
    setProgress("Finding curriculum sources…");
    try {
      const result = await fetch("/api/v1/ai/tutor",{
        ...write("POST",{subject,syllabus,question,mode,locale:medium}),
        headers:{"Content-Type":"application/json"},
      });
      if (!result.ok || !result.body) {
        const data = await result.json();
        throw new Error(data.error ?? "The tutor is unavailable.");
      }
      let buffer = "";
      let completed = false;
      const reader = result.body.pipeThrough(new TextDecoderStream()).getReader();
      for (;;) {
        const {done,value} = await reader.read();
        if (done) break;
        buffer += value;
        const events = buffer.split(/\r?\n\r?\n/);
        buffer = events.pop() ?? "";
        for (const message of events) {
          const type = message.match(/^event: ?(.+)$/m)?.[1];
          const data = message.match(/^data: ?(.+)$/m)?.[1];
          if (!data) continue;
          if (type === "status") setProgress(data);
          if (type === "failure") throw new Error(data);
          if (type === "answer") {
            setAnswer(JSON.parse(data) as Answer);
            completed = true;
          }
        }
      }
      if (!completed) throw new Error("The connection ended before an answer arrived.");
    } catch (error) {
      setError(error instanceof Error ? error.message : "The tutor is unavailable.");
    } finally {
      setRunning(false);
    }
  }

  if (status.isPending) return <p className="panel" role="status">Checking tutor availability…</p>;
  if (status.isError) return <p className="panel" role="alert">{status.error.message}</p>;
  if (!status.data.enabled) return <div className="panel stack"><h2>AI tutoring is unavailable</h2>
    <p>Verified source notes have not been imported in this environment.</p>
    <Link href="/study/subjects" className="button primary">Explore subjects</Link></div>;
  if (student.isPending || catalogue.isPending) return <p className="panel" role="status">Loading tutor settings…</p>;
  if (student.isError || catalogue.isError) return <p className="panel" role="alert">Tutor settings could not be loaded.</p>;
  if (!student.data) return <div className="panel stack"><p>Sign in to ask the tutor a question.</p><Link className="button primary" href="/login">Sign in</Link></div>;
  return <div className="stack">
    <form className="panel form stack" onSubmit={ask}>
      <p className="muted">{status.data.mode === "sources" ? "Ask about a topic, competency code or learning outcomes in the selected medium." : "Responses use the verified notes for the selected syllabus and medium."}</p>
      <div className="form-grid syllabus-filters">
        <label>Medium<select value={medium} disabled={running} onChange={(event) => {
          setMedium(event.target.value as SyllabusMedium);setSyllabus("");setAnswer(undefined);setError("");
        }}>
          {Object.entries(syllabusMediums).map(([key,label]) => <option key={key} value={key} lang={key}>{label}</option>)}
        </select></label>
        <label>Subject<select value={subject} required disabled={running} onChange={(event) => {setSubject(event.target.value);setSyllabus("");setAnswer(undefined);}}>
          <option value="">Select subject</option>{catalogue.data.subjects.filter(({id}) => offerings.some(({subject_id}) => subject_id === id)).map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
        <label>Syllabus version<select value={syllabus} required disabled={running} onChange={(event) => {setSyllabus(event.target.value);setAnswer(undefined);}}>
          <option value="">Select version</option>{versions.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
      </div>
      {status.data.mode === "generated" && <label>Tutoring style<select value={mode} onChange={(event) => setMode(event.target.value)}>
        <option value="simple">Explain simply</option><option value="socratic">Guide me</option><option value="revision">Revise with me</option>
      </select></label>}
      <label>Question<textarea lang={medium} value={question} onChange={(event) => setQuestion(event.target.value)} maxLength={800} required rows={4} /></label>
      {medium === "ta" && subject === "chemistry" && <p className="feedback">The currently available Tamil Chemistry syllabus is draft-marked.</p>}
      <button type="submit" className="button primary" disabled={running || !syllabus || question.trim().length < 3}>Ask tutor</button>
      {running && <p role="status">{progress}</p>}
      {error && <p role="alert">{error}</p>}
    </form>
    {answer && <article className="panel stack"><h2>{answer.kind === "sources" ? answer.evidence === "learning-outcomes" ? "Learning outcome references" : "Verified source notes" : answer.kind === "abstained" ? "No source match" : "Tutor response"}</h2><p className="note" lang={medium}>{answer.answer}</p>
      {answer.citations.map(({id,title,url},index) => <a className="text-link" key={id} href={url}>[{index+1}] {title}</a>)}
    </article>}
    {versions.some(({id,demo}) => id === syllabus && !demo) &&
      <TutorPractice key={`${syllabus}:${subject}:${medium}`} subject={subject} syllabus={syllabus} medium={medium} />}
  </div>;
}
