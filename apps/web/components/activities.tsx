"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Card, Question } from "@study/curriculum";
import Link from "next/link";
import { Check, RotateCcw, X } from "lucide-react";
import { useState } from "react";
import { api, write } from "@/lib/api";
import { useStudent } from "@/lib/queries";

export function PracticeQuestion({ question }: { question: Question }) {
  const [selected,setSelected] = useState<number>();
  const client = useQueryClient();
  const result = useMutation({
    mutationFn: (data: {selected: number; requestKey: string}) => api<{correct: boolean; answer: number; explanation: string}>(`/practice/${question.id}`, write("POST",data)),
    onSuccess: () => client.invalidateQueries({ queryKey: ["student"] }),
  });
  return <article className="panel practice-panel">
    <p className="overline">{question.subject} · {question.topic}</p>
    <fieldset disabled={result.isPending || result.isSuccess}>
      <legend>{question.prompt}</legend>
      {question.options.map((item, idx) => {
        const correct = result.data?.answer === idx;
        const wrong = result.data && !result.data.correct && selected === idx;
        return <label className={`option ${selected === idx ? "chosen" : ""} ${correct ? "correct" : ""} ${wrong ? "wrong" : ""}`} key={idx}>
          <input name={question.id} type="radio" checked={selected === idx} onChange={() => { setSelected(idx); result.reset(); }} />
          <span className="option-key" aria-hidden="true">{String.fromCharCode(65+idx)}</span><span>{item}</span>
          {correct && <Check className="option-mark" size={16} aria-hidden="true" />}
          {wrong && <X className="option-mark" size={16} aria-hidden="true" />}
        </label>;
      })}
    </fieldset>
    {result.data && <div role="status" className={`feedback ${result.data.correct ? "" : "wrong"}`}><strong>{result.data.correct ? "Correct" : "Review this answer"}</strong><p>{result.data.explanation}</p></div>}
    {result.isError && <p role="alert">{result.error.message}</p>}
    <div className="actions">
      {result.isSuccess ? <button className="button secondary" onClick={() => { result.reset(); setSelected(undefined); }}><RotateCcw size={15} /> Try again</button>
        : <button className="button primary" disabled={selected === undefined || result.isPending} onClick={() => {
          if (selected !== undefined) result.mutate(result.variables ?? {selected,requestKey:crypto.randomUUID()});
        }}>{result.isPending ? "Checking…" : "Check answer"}</button>}
    </div>
  </article>;
}

export function Flashcard({ card }: { card: Card }) {
  const [turned,setTurned] = useState(false);
  const client = useQueryClient();
  const student = useStudent();
  const current = student.data?.reviews.find((review) => review.card_id === card.id);
  const review = useMutation({
    mutationFn: (data: {rating: string; requestKey: string}) =>
      api<{due: string}>(`/review/${card.id}`,write("PUT",data)),
    onSuccess: () => Promise.all([client.invalidateQueries({queryKey:["student"]}),client.invalidateQueries({queryKey:["study-plans"]})]),
  });
  const due = review.data?.due ?? current?.due_at;
  const scheduled = due && new Date(due).getTime() > Date.now();
  return <article className="panel flashcard">
    <p className="overline">{card.subject}</p>
    <h3>{card.front}</h3>
    {turned && <p className="flash-answer">{card.back}</p>}
    <button type="button" className="button secondary" onClick={() => setTurned(!turned)} aria-expanded={turned}>{turned ? "Hide answer" : "Reveal answer"}</button>
    {turned && student.data && !scheduled && <div className="actions">
      {["again","good","easy"].map((rating) => <button type="button" className="button secondary" key={rating} disabled={review.isPending}
        onClick={() => review.mutate(review.variables?.rating === rating ? review.variables : {rating,requestKey:crypto.randomUUID()})}>{rating}</button>)}
    </div>}
    {scheduled && <p role="status" className="muted">Next review {new Intl.DateTimeFormat("en-LK",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Colombo"}).format(new Date(due))}</p>}
    {turned && student.data === null && <p className="muted"><Link href="/login">Sign in</Link> to schedule reviews.</p>}
    {review.isError && <p role="alert">{review.error.message}</p>}
  </article>;
}

export function MarkComplete({ id }: { id: string }) {
  const student = useStudent();
  const client = useQueryClient();
  const completion = useMutation({
    mutationFn: () => api(`/progress/${id}`,write("PUT")),
    onSuccess: () => Promise.all([client.invalidateQueries({queryKey:["student"]}),client.invalidateQueries({queryKey:["study-plans"]})]),
  });
  if (student.data === null) return <p className="muted"><Link href="/login">Sign in</Link> to save lesson progress.</p>;
  if (!student.data) return null;
  if (student.data.completed.includes(id)) return <span className="complete"><Check size={16} /> Lesson completed</span>;
  return <div className="actions"><button className="button primary" disabled={completion.isPending}
    onClick={() => completion.mutate()}>{completion.isPending ? "Saving…" : "Mark complete"}</button>
    {completion.isError && <p role="alert">{completion.error.message}</p>}</div>;
}
