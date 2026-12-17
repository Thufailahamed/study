"use client";

import { useQuery } from "@tanstack/react-query";
import { Languages, Search } from "lucide-react";
import { useState } from "react";
import { api } from "@/lib/api";

type Medium = "all" | "en" | "si" | "ta";

export default function GlossaryPage() {
  const [subject, setSubject] = useState("");
  const [q, setQ] = useState("");
  const [medium, setMedium] = useState<Medium>("all");

  const query = useQuery({
    queryKey: ["glossary", subject, q],
    queryFn: () => {
      const params = new URLSearchParams();
      if (subject) params.set("subject", subject);
      if (q.trim()) params.set("q", q.trim());
      return api<{
        items: Array<{
          id: string; subject_id: string; en: string; si: string; ta: string;
          definition_en: string; formula: string | null; unit_code: string | null;
        }>;
      }>(`/glossary?${params.toString()}`);
    },
  });

  return <div className="stack">
    <div className="page-intro">
      <div>
        <div className="eyebrow"><span /> TRILINGUAL TECHNICAL GLOSSARY</div>
        <h1>English · සිංහල · தமிழ் Technical Terms</h1>
        <p>Cross-reference A/L technical vocabulary across all three media with definitions and formulas.</p>
      </div>
    </div>

    <section className="panel stack">
      <div className="form-grid">
        <label><Search size={14} /> Search term
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. Momentum, ත්වරණය, உந்தம்…" />
        </label>
        <label>Subject
          <select value={subject} onChange={(e) => setSubject(e.target.value)}>
            <option value="">All subjects</option>
            <option value="physics">Physics</option>
            <option value="chemistry">Chemistry</option>
            <option value="biology">Biology</option>
            <option value="combined-mathematics">Combined Mathematics</option>
            <option value="ict">ICT</option>
          </select>
        </label>
        <label><Languages size={14} /> Display Medium
          <select value={medium} onChange={(e) => setMedium(e.target.value as Medium)}>
            <option value="all">All 3 Languages (EN / SI / TA)</option>
            <option value="en">English + Sinhala/Tamil</option>
            <option value="si">Sinhala Focus (සිංහල + EN)</option>
            <option value="ta">Tamil Focus (தமிழ் + EN)</option>
          </select>
        </label>
      </div>
    </section>

    {query.isPending && <p className="panel" role="status">Loading glossary…</p>}
    <div className="stack">
      {query.data?.items.map((term) => (
        <article className="panel stack" key={term.id}>
          <div className="actions" style={{ justifyContent: "space-between" }}>
            <h3>
              {medium === "si" ? `${term.si} (${term.en})` : medium === "ta" ? `${term.ta} (${term.en})` : term.en}
            </h3>
            <span className="mode-tag">{term.subject_id}{term.unit_code ? ` · Unit ${term.unit_code}` : ""}</span>
          </div>
          {medium === "all" && (
            <p><strong>සිංහල:</strong> {term.si} &nbsp;|&nbsp; <strong>தமிழ்:</strong> {term.ta}</p>
          )}
          <p className="muted">{term.definition_en}</p>
          {term.formula && <code>{term.formula}</code>}
        </article>
      ))}
    </div>
  </div>;
}
