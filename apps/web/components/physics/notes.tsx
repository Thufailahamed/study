"use client";

import { useEffect, useState } from "react";

/** `subject` keeps each subject's notes apart, since sub-unit codes repeat across subjects. */
export function LevelNotes({ code, subject = "physics" }: { code: string; subject?: string }) {
  const [text, setText] = useState("");
  const [status, setStatus] = useState("Saved on this device only.");
  const key = `${subject}-notes-${code}`;
  useEffect(() => {
    try { setText(localStorage.getItem(key) ?? ""); } catch { setStatus("This browser blocks saving."); }
  }, [key]);
  function save(value: string) {
    setText(value);
    try { localStorage.setItem(key, value); setStatus("Saved on this device only."); }
    catch { setStatus("Could not save. Copy your notes somewhere safe."); }
  }
  return <div className="px-notepad">
    <textarea value={text} onChange={(event) => save(event.target.value)} aria-label={`Your notes for ${code}`}
      placeholder="Write formulae, definitions and the mistakes you don't want to repeat…" />
    <p role="status">{status}</p>
  </div>;
}
