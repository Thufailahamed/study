"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { Calculator, ExternalLink, GraduationCap } from "lucide-react";
import { useState } from "react";
import { api } from "@/lib/api";

const STREAMS = [
  { id: "physical", label: "Physical Science (Combined Maths, Physics, Chemistry)" },
  { id: "bio", label: "Biological Science (Biology, Chemistry, Physics)" },
  { id: "commerce", label: "Commerce (Accounting, Business Studies, Economics)" },
  { id: "tech", label: "Technology (ET/BST, SFT, 3rd Subject)" },
  { id: "arts", label: "Arts" },
] as const;

export default function AdmissionsPage() {
  const [stream, setStream] = useState<(typeof STREAMS)[number]["id"]>("physical");
  const [district, setDistrict] = useState("Colombo");
  const [marks, setMarks] = useState<[number, number, number]>([78, 74, 70]);

  const coursesQuery = useQuery({
    queryKey: ["admissions-courses", stream, district],
    queryFn: () => api<{
      districts: string[];
      courses: Array<{ id: string; name: string; stream: string; universities: string[]; intake: number; cutoff: number }>;
    }>(`/admissions/courses?stream=${stream}&district=${encodeURIComponent(district)}`),
  });

  const pathwaysQuery = useQuery({
    queryKey: ["admissions-pathways"],
    queryFn: () => api<{
      items: Array<{ id: string; category: string; title: string; description: string; eligibility: string; estimatedCost: string; url: string }>;
    }>("/admissions/pathways"),
  });

  const estimate = useMutation({
    mutationFn: () => api<{
      estimatedZScore: number;
      disclaimer: string;
      courses: Array<{ id: string; name: string; universities: string[]; intake: number; cutoff: number; margin: number; status: "likely" | "borderline" | "reach" }>;
    }>("/admissions/z-score", {
      method: "POST",
      body: JSON.stringify({ stream, district, marks }),
    }),
  });

  return <div className="stack">
    <div className="page-intro">
      <div>
        <div className="eyebrow"><span /> UNIVERSITY ADMISSIONS &amp; PATHWAYS</div>
        <h1>Z-Score Estimator &amp; Post-A/L Pathways</h1>
        <p>Estimate your Z-score, check UGC district cut-off marks, find eligible degree programmes, and explore alternative pathways.</p>
      </div>
    </div>

    <section className="panel stack" aria-labelledby="zscore-heading">
      <h2 id="zscore-heading"><Calculator size={18} /> Z-Score Estimator &amp; Course Finder</h2>
      <div className="form-grid">
        <label>A/L Stream
          <select value={stream} onChange={(e) => setStream(e.target.value as (typeof STREAMS)[number]["id"])}>
            {STREAMS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
          </select>
        </label>
        <label>District
          <select value={district} onChange={(e) => setDistrict(e.target.value)}>
            {(coursesQuery.data?.districts ?? ["Colombo", "Gampaha", "Kandy", "Galle", "Jaffna", "Kurunegala"]).map((d) =>
              <option key={d} value={d}>{d}</option>)}
          </select>
        </label>
      </div>
      <div className="form-grid">
        {[0, 1, 2].map((idx) => (
          <label key={idx}>Subject {idx + 1} Expected Mark (0–100)
            <input type="number" min={0} max={100} value={marks[idx]}
              onChange={(e) => {
                const next = [...marks] as [number, number, number];
                next[idx] = Math.min(100, Math.max(0, Number(e.target.value) || 0));
                setMarks(next);
              }} />
          </label>
        ))}
      </div>
      <div className="actions">
        <button type="button" className="button primary" disabled={estimate.isPending} onClick={() => estimate.mutate()}>
          {estimate.isPending ? "Calculating…" : "Estimate Z-Score & Match Courses"}
        </button>
      </div>

      {estimate.data && <div className="stack">
        <div className="panel">
          <small>Estimated Z-Score ({district})</small>
          <h3>{estimate.data.estimatedZScore.toFixed(4)}</h3>
          <p className="muted">{estimate.data.disclaimer}</p>
        </div>
        <div className="stack">
          {estimate.data.courses.map((c) => (
            <div className="panel" key={c.id}>
              <div className="actions" style={{ justifyContent: "space-between" }}>
                <strong>{c.name}</strong>
                <span className="mode-tag">{c.status.toUpperCase()} ({c.margin >= 0 ? `+${c.margin.toFixed(3)}` : c.margin.toFixed(3)})</span>
              </div>
              <small className="muted">District cut-off: {c.cutoff.toFixed(3)} · Intake: {c.intake.toLocaleString()} · Universities: {c.universities.join(", ")}</small>
            </div>
          ))}
        </div>
      </div>}
    </section>

    <section className="panel stack" aria-labelledby="cutoffs-heading">
      <h2 id="cutoffs-heading">UGC Cut-off Reference ({district})</h2>
      {coursesQuery.isPending && <p className="muted">Loading cut-offs…</p>}
      <div className="stack">
        {coursesQuery.data?.courses.map((c) => (
          <div className="panel" key={c.id}>
            <div className="actions" style={{ justifyContent: "space-between" }}>
              <strong>{c.name}</strong>
              <strong>{c.cutoff.toFixed(3)}</strong>
            </div>
            <small className="muted">{c.universities.join(" · ")}</small>
          </div>
        ))}
      </div>
    </section>

    <section className="panel stack" aria-labelledby="pathways-heading">
      <h2 id="pathways-heading"><GraduationCap size={18} /> Post-A/L Pathways &amp; Scholarships</h2>
      <p className="muted">State open-distance degrees, UGC-recognized non-state institutes, NVQ/TVEC diplomas, and foreign scholarship options.</p>
      <div className="stack">
        {pathwaysQuery.data?.items.map((p) => (
          <article className="panel stack" key={p.id}>
            <small className="overline">{p.category}</small>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <small className="muted"><strong>Eligibility:</strong> {p.eligibility}</small>
            <small className="muted"><strong>Estimated Cost:</strong> {p.estimatedCost}</small>
            <div><a className="text-link" href={p.url} target="_blank" rel="noreferrer">Official website <ExternalLink size={14} /></a></div>
          </article>
        ))}
      </div>
    </section>
  </div>;
}
