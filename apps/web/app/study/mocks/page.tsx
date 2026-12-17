"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { Award, Play, Trophy } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "@/lib/api";

export default function MocksPage() {
  const router = useRouter();
  const [district, setDistrict] = useState("Colombo");
  const [selectedMock, setSelectedMock] = useState<string | null>(null);

  const mocksQuery = useQuery({
    queryKey: ["mocks"],
    queryFn: () => api<{
      items: Array<{
        id: string; title: string; subject_id: string; medium: string;
        assessment_id: string; starts_at: string; ends_at: string;
        status: string; participants: number; my_attempt_id: string | null; my_score: number | null;
      }>;
    }>("/mocks"),
  });

  const boardQuery = useQuery({
    queryKey: ["mock-leaderboard", selectedMock],
    enabled: Boolean(selectedMock),
    queryFn: () => api<{
      mock: { id: string; title: string; status: string };
      rankings: Array<{ rank: number; alias: string; district: string | null; score: number; max_score: number; percent: number; duration_seconds: number }>;
    }>(`/mocks/${selectedMock}/leaderboard`),
  });

  const join = useMutation({
    mutationFn: (mockId: string) => api<{ attempt_id: string; assessment_id: string }>(`/mocks/${mockId}/join`, {
      method: "POST",
      body: JSON.stringify({ district }),
    }),
    onSuccess: (data) => {
      router.push(`/assessments/${data.assessment_id}`);
    },
  });

  return <div className="stack">
    <div className="page-intro">
      <div>
        <div className="eyebrow"><span /> ISLANDWIDE MOCK EXAMS</div>
        <h1>Live &amp; Scheduled Mock Exams with Ranking</h1>
        <p>Join timed islandwide mock papers, submit your answers, and compare your district and national rank.</p>
      </div>
      <label className="inline-label">Your District
        <select value={district} onChange={(e) => setDistrict(e.target.value)}>
          {["Colombo", "Gampaha", "Kalutara", "Kandy", "Galle", "Matara", "Jaffna", "Kurunegala", "Kegalle"].map((d) =>
            <option key={d} value={d}>{d}</option>)}
        </select>
      </label>
    </div>

    {mocksQuery.isPending && <p className="panel" role="status">Loading islandwide mock exams…</p>}
    {join.isError && <p className="panel" role="alert">{join.error.message}</p>}

    <div className="stack">
      {mocksQuery.data?.items.map((m) => (
        <article className="panel stack" key={m.id}>
          <div className="actions" style={{ justifyContent: "space-between" }}>
            <h3>{m.title}</h3>
            <span className="mode-tag">{m.status.toUpperCase()} · {m.participants} candidates</span>
          </div>
          <small className="muted">Subject: {m.subject_id} · Medium: {m.medium.toUpperCase()} · Window: {m.starts_at.slice(0, 10)} → {m.ends_at.slice(0, 10)}</small>
          <div className="actions">
            {m.status !== "ended" && (
              <button type="button" className="button primary" disabled={join.isPending} onClick={() => join.mutate(m.id)}>
                <Play size={15} /> {m.my_attempt_id ? "Resume Mock" : "Join Live Mock"}
              </button>
            )}
            <button type="button" className="button secondary" onClick={() => setSelectedMock(m.id)}>
              <Trophy size={15} /> View Rankings
            </button>
          </div>
        </article>
      ))}
    </div>

    {selectedMock && boardQuery.data && (
      <section className="panel stack" aria-labelledby="mock-rank-heading">
        <h2 id="mock-rank-heading"><Award size={18} /> Rankings — {boardQuery.data.mock.title}</h2>
        {boardQuery.data.rankings.length === 0 ? (
          <p className="muted">No submissions recorded yet. Join the mock above to set the first benchmark!</p>
        ) : boardQuery.data.rankings.map((r) => (
          <div className="panel" key={`${r.rank}-${r.alias}`}>
            <div className="actions" style={{ justifyContent: "space-between" }}>
              <strong>#{r.rank} {r.alias} {r.district ? `(${r.district})` : ""}</strong>
              <strong>{r.score}/{r.max_score} ({r.percent}%) · {r.duration_seconds}s</strong>
            </div>
          </div>
        ))}
      </section>
    )}
  </div>;
}
