import archive2020New from "../../../infrastructure/exam-archive/al-physics-en-2020-new.assessment.json";
import archive2020Old from "../../../infrastructure/exam-archive/al-physics-en-2020-old.assessment.json";
import archive2021 from "../../../infrastructure/exam-archive/al-physics-en-2021.assessment.json";
import archive2022 from "../../../infrastructure/exam-archive/al-physics-en-2022.assessment.json";
import archive2023 from "../../../infrastructure/exam-archive/al-physics-en-2023.assessment.json";
import archive2024 from "../../../infrastructure/exam-archive/al-physics-en-2024.assessment.json";
import archive2025 from "../../../infrastructure/exam-archive/al-physics-en-2025.assessment.json";
import archive from "../../../infrastructure/exam-archive/al-physics-en-2026.assessment.json";
import { materialsFor } from "./materials";

export type TopicQuestionFigure = { url: string; page: number; alt: string; afterParagraph?: number };
export type TopicQuestionChoice = { text: string; figure?: { url: string; page: number } };
export type TopicQuestionTranscription = {
  paragraphs: string[];
  figures?: TopicQuestionFigure[];
  choices?: TopicQuestionChoice[];
};

export interface TopicQuestionItem {
  id: string;
  title: string;
  detail?: string;
  href: string;
  topicId?: string;
  paperId: string;
  written: boolean;
  number: number;
  variant?: "A" | "B";
  diagrams: { url: string; page: number }[];
  accepted?: number[];
  transcription?: TopicQuestionTranscription;
}

type RawAlternative = {
  label: "A" | "B";
  diagrams: { url: string; page: number }[];
  transcription?: TopicQuestionTranscription;
};

type RawItem = {
  number: number;
  diagrams: { url: string; page: number }[];
  accepted?: number[];
  transcription?: TopicQuestionTranscription;
  alternatives?: RawAlternative[];
};

type RawPaper = {
  id: string;
  paper: { written: boolean; items: RawItem[] };
};

const papers = new Map(
  [
    ...(archive.papers as RawPaper[]),
    ...(archive2025.papers as RawPaper[]),
    ...(archive2024.papers as RawPaper[]),
    ...(archive2023.papers as RawPaper[]),
    ...(archive2022.papers as RawPaper[]),
    ...(archive2021.papers as RawPaper[]),
    ...(archive2020Old.papers as RawPaper[]),
    ...(archive2020New.papers as RawPaper[]),
  ].map((p) => [p.id, p]),
);

export function topicQuestionsFor(levelCode: string): TopicQuestionItem[] {
  return materialsFor(levelCode, "question").map((item) => {
    const url = new URL(item.href, "http://localhost");
    const paperId = url.pathname.split("/").pop() ?? "";
    const number = Number(url.searchParams.get("q") ?? "0");
    const v = url.searchParams.get("variant");
    const variant = v === "A" || v === "B" ? v : undefined;

    const entry = papers.get(paperId);
    const raw = entry?.paper.items.find((q) => q.number === number);
    const alt = variant ? raw?.alternatives?.find((a) => a.label === variant) : undefined;

    return {
      id: item.href,
      title: item.title,
      detail: item.detail,
      href: item.href,
      topicId: item.topicId,
      paperId,
      written: entry?.paper.written ?? false,
      number,
      variant,
      diagrams: alt?.diagrams ?? raw?.diagrams ?? [],
      accepted: raw?.accepted,
      transcription: alt?.transcription ?? raw?.transcription,
    };
  });
}
