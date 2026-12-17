"use client";

import { useQuery } from "@tanstack/react-query";
import { BookMarked, FileSpreadsheet, FlaskConical, ImageIcon } from "lucide-react";
import { useState } from "react";
import { api } from "@/lib/api";

export default function PracticalsPage() {
  const [subject, setSubject] = useState("");
  const query = useQuery({
    queryKey: ["study-guides", subject],
    queryFn: () => api<{
      practicals: Array<{ id: string; subject: string; title: string; apparatus: string[]; precautions: string[]; vivaHints: string[] }>;
      formulaSheets: Array<{ id: string; subject: string; title: string; items: Array<{ label: string; formula: string }> }>;
      onePageNotes: Array<{ id: string; subject: string; title: string; bullets: string[] }>;
      diagrams: Array<{ id: string; subject: string; title: string; unit: string; previewUrl: string }>;
    }>(`/study-guides${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`),
  });

  return <div className="stack">
    <div className="page-intro">
      <div>
        <div className="eyebrow"><span /> PRACTICALS, FORMULAS &amp; REVISION</div>
        <h1>Practical Guides, Formula Sheets &amp; Diagram Bank</h1>
        <p>Lab precautions and viva preparation for Physics, Chemistry, and Biology, plus quick-reference formula sheets and one-page notes.</p>
      </div>
      <label className="inline-label">Subject
        <select value={subject} onChange={(e) => setSubject(e.target.value)}>
          <option value="">All subjects</option>
          <option value="physics">Physics</option>
          <option value="chemistry">Chemistry</option>
          <option value="biology">Biology</option>
          <option value="combined-mathematics">Combined Mathematics</option>
        </select>
      </label>
    </div>

    {query.isPending && <p className="panel" role="status">Loading practicals and revision sheets…</p>}
    {query.data && <>
      <section className="panel stack" aria-labelledby="prac-heading">
        <h2 id="prac-heading"><FlaskConical size={18} /> Practical Exam Support</h2>
        {query.data.practicals.map((p) => (
          <article className="panel stack" key={p.id}>
            <div className="actions" style={{ justifyContent: "space-between" }}>
              <h3>{p.title}</h3>
              <span className="mode-tag">{p.subject}</span>
            </div>
            <p><strong>Apparatus:</strong> {p.apparatus.join(", ")}</p>
            <div><strong>Key Precautions:</strong><ul>{p.precautions.map((x, i) => <li key={i}>{x}</li>)}</ul></div>
            <div><strong>Viva &amp; Error Hints:</strong><ul>{p.vivaHints.map((x, i) => <li key={i}>{x}</li>)}</ul></div>
          </article>
        ))}
      </section>

      <section className="panel stack" aria-labelledby="formula-heading">
        <h2 id="formula-heading"><FileSpreadsheet size={18} /> Formula Sheets</h2>
        {query.data.formulaSheets.map((fs) => (
          <article className="panel stack" key={fs.id}>
            <h3>{fs.title}</h3>
            <ul>
              {fs.items.map((item, i) => (
                <li key={i}><strong>{item.label}:</strong> <code>{item.formula}</code></li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="panel stack" aria-labelledby="onepage-heading">
        <h2 id="onepage-heading"><BookMarked size={18} /> One-Page Revision Notes</h2>
        {query.data.onePageNotes.map((note) => (
          <article className="panel stack" key={note.id}>
            <h3>{note.title}</h3>
            <ul>{note.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>
          </article>
        ))}
      </section>

      <section className="panel stack" aria-labelledby="diagram-heading">
        <h2 id="diagram-heading"><ImageIcon size={18} /> Diagram Bank</h2>
        <div className="subject-grid">
          {query.data.diagrams.map((d) => (
            <a className="panel stack" key={d.id} href={d.previewUrl} target="_blank" rel="noreferrer">
              <strong>{d.title}</strong>
              <small className="muted">{d.subject} · Unit {d.unit}</small>
              <img src={d.previewUrl} alt={d.title} style={{ maxHeight: 160, objectFit: "contain" }} />
            </a>
          ))}
        </div>
      </section>
    </>}
  </div>;
}
