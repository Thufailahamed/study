"use client";

import { useQuery } from "@tanstack/react-query";
import { BarChart3, Filter, Target } from "lucide-react";
import { useState } from "react";
import { api } from "@/lib/api";

const SUBJECTS = [
  { id: "", label: "All subjects" },
  { id: "physics", label: "Physics" },
  { id: "chemistry", label: "Chemistry" },
  { id: "biology", label: "Biology" },
  { id: "combined-mathematics", label: "Combined Mathematics" },
  { id: "ict", label: "ICT" },
];

export default function TopicBankPage() {
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");

  const query = useQuery({
    queryKey: ["topic-bank", subject, topic],
    queryFn: () => {
      const params = new URLSearchParams();
      if (subject) params.set("subject", subject);
      if (topic) params.set("topic", topic);
      return api<{
        questions: Array<{
          id: string; subject_id: string; paper_id: string; paper_year: number;
          paper_part: string; question_number: number; topic_code: string;
          topic_title: string; outcome_code: string | null; prompt_preview: string;
        }>;
        repeatedTopics: Array<{ subject_id: string; topic_code: string; topic_title: string; question_count: number; years: number[] }>;
        weakTopics: Array<{ subject_id: string; topic_title: string; attempts: number; correct: number; accuracy: number }>;
      }>(`/topic-bank?${params.toString()}`);
    },
  });

  return <div className="stack">
    <div className="page-intro">
      <div>
        <div className="eyebrow"><span /> TOPIC-WISE QUESTION BANK</div>
        <h1>Past Questions by NIE Topic &amp; Repeated-Topic Analysis</h1>
        <p>Filter past-paper questions by syllabus topic, spot high-frequency topics, and diagnose weak areas.</p>
      </div>
      <div className="actions">
        <label className="inline-label"><Filter size={14} /> Subject
          <select value={subject} onChange={(e) => { setSubject(e.target.value); setTopic(""); }}>
            {SUBJECTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
          </select>
        </label>
      </div>
    </div>

    {query.isPending && <p className="panel" role="status">Loading topic bank…</p>}
    {query.data && <>
      <section className="panel stack" aria-labelledby="repeated-heading">
        <h2 id="repeated-heading"><BarChart3 size={18} /> Most Repeated Topics</h2>
        <div className="actions">
          {topic && <button type="button" className="button secondary" onClick={() => setTopic("")}>Clear topic filter</button>}
        </div>
        <div className="stack">
          {query.data.repeatedTopics.map((t) => (
            <button type="button" key={`${t.subject_id}-${t.topic_code}`} className="panel"
              style={{ textAlign: "left", cursor: "pointer" }}
              onClick={() => { setSubject(t.subject_id); setTopic(t.topic_code); }}>
              <div className="actions" style={{ justifyContent: "space-between" }}>
                <strong>{t.topic_code} · {t.topic_title}</strong>
                <span className="mode-tag">{t.question_count} questions · Years: {t.years.join(", ")}</span>
              </div>
              <small className="muted">Subject: {t.subject_id}</small>
            </button>
          ))}
        </div>
      </section>

      <section className="panel stack" aria-labelledby="weak-heading">
        <h2 id="weak-heading"><Target size={18} /> Weak-Topic Diagnosis</h2>
        {query.data.weakTopics.length === 0 ? (
          <p className="muted">Complete practice questions while signed in to see your lowest-accuracy topics ranked here.</p>
        ) : query.data.weakTopics.map((w) => (
          <div className="panel" key={`${w.subject_id}-${w.topic_title}`}>
            <div className="actions" style={{ justifyContent: "space-between" }}>
              <strong>{w.topic_title} ({w.subject_id})</strong>
              <span className="mode-tag">{w.accuracy}% ({w.correct}/{w.attempts})</span>
            </div>
          </div>
        ))}
      </section>

      <section className="panel stack" aria-labelledby="questions-heading">
        <h2 id="questions-heading">Tagged Past-Paper Questions ({query.data.questions.length})</h2>
        {query.data.questions.map((q) => (
          <div className="panel" key={q.id}>
            <div className="actions" style={{ justifyContent: "space-between" }}>
              <strong>{q.paper_year} {q.subject_id} · Paper {q.paper_part} Q{q.question_number}</strong>
              <span className="mode-tag">Topic {q.topic_code}{q.outcome_code ? ` · Outcome ${q.outcome_code}` : ""}</span>
            </div>
            <p>{q.prompt_preview}</p>
            <small className="muted">{q.topic_title}</small>
          </div>
        ))}
      </section>
    </>}
  </div>;
}
