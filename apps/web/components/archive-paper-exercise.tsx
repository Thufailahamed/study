"use client";

import dynamic from "next/dynamic";

// Saved answers and the active question come from the student's browser.
export const ArchivePaperExercise = dynamic(
  () => import("./paper-exercise").then(module => module.PaperExercise),
  {ssr:false,loading:() => <p role="status">Loading practice…</p>},
);
