import type { Metadata } from "next";
import { brand } from "@study/config";
import { Marketing } from "@/components/marketing";

export const metadata: Metadata = {
  title: { absolute: `${brand} · The A/L study platform built for every student` },
  description: "Syllabus-mapped lessons, an AI tutor that cites its sources, practice exams and spaced-repetition flashcards for Sri Lankan G.C.E. Advanced Level students.",
};
export default function Page() { return <Marketing />; }
