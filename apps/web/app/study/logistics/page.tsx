"use client";

import { useQuery } from "@tanstack/react-query";
import { CalendarClock, CheckCircle2, ExternalLink } from "lucide-react";
import { useState } from "react";
import { api } from "@/lib/api";

export default function LogisticsPage() {
  const [year, setYear] = useState<number>(2027);
  const query = useQuery({
    queryKey: ["logistics", year],
    queryFn: () => api<{
      targetYear: number;
      examDate: string;
      daysRemaining: number;
      milestones: Array<{ id: string; year: number; kind: string; title: string; event_date: string; url: string | null; notes: string }>;
      syllabusCompletion: Array<{ subject_id: string; subject_name: string; completed_lessons: number; total_lessons: number; percent: number }>;
    }>(`/logistics?year=${year}`),
  });

  return <div className="stack">
    <div className="page-intro">
      <div>
        <div className="eyebrow"><span /> EXAM LOGISTICS</div>
        <h1>Countdown, Milestones &amp; Syllabus Progress</h1>
        <p>Track days left to G.C.E. A/L, timetable and admission card windows, and your syllabus completion.</p>
      </div>
      <label className="inline-label">Exam Year
        <select value={year} onChange={(e) => setYear(Number(e.target.value))}>
          <option value={2026}>2026</option>
          <option value={2027}>2027</option>
        </select>
      </label>
    </div>

    {query.isPending && <p className="panel" role="status">Loading exam logistics…</p>}
    {query.data && <>
      <section className="progress-grid" aria-label="Exam countdown">
        <div className="panel"><small>Target Sitting</small><strong>G.C.E. A/L {query.data.targetYear}</strong></div>
        <div className="panel"><small>Exam Start Date</small><strong>{query.data.examDate}</strong></div>
        <div className="panel"><small>Days Remaining</small><strong>{query.data.daysRemaining} days</strong></div>
      </section>

      <section className="panel stack" aria-labelledby="milestones-heading">
        <h2 id="milestones-heading"><CalendarClock size={18} /> Official Reminders &amp; Milestones</h2>
        {query.data.milestones.map((m) => (
          <div className="panel" key={m.id}>
            <div className="actions" style={{ justifyContent: "space-between" }}>
              <strong>{m.title}</strong>
              <span className="mode-tag">{m.event_date}</span>
            </div>
            <p className="muted">{m.notes}</p>
            {m.url && <a className="text-link" href={m.url} target="_blank" rel="noreferrer">Department notice <ExternalLink size={13} /></a>}
          </div>
        ))}
      </section>

      <section className="panel stack" aria-labelledby="completion-heading">
        <h2 id="completion-heading"><CheckCircle2 size={18} /> Syllabus Completion</h2>
        {query.data.syllabusCompletion.length === 0 ? (
          <p className="muted">Sign in and enrol in your A/L subjects to track lesson-by-lesson syllabus completion here.</p>
        ) : query.data.syllabusCompletion.map((s) => (
          <div className="panel stack" key={s.subject_id}>
            <div className="actions" style={{ justifyContent: "space-between" }}>
              <strong>{s.subject_name}</strong>
              <strong>{s.percent}% ({s.completed_lessons}/{s.total_lessons} lessons)</strong>
            </div>
            <div className="pf-progress" aria-label={`${s.subject_name} completion`}>
              <span style={{ width: `${s.percent}%` }} />
            </div>
          </div>
        ))}
      </section>
    </>}
  </div>;
}
