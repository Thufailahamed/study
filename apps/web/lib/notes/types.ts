/**
 * Study notes are plain data: an ordered list of blocks per section.
 * Text supports **bold**. Interactive blocks sit between the reading blocks.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "key"; term: string; text: string }
  | { type: "note"; tone: "remember" | "exam" | "careful"; text: string }
  | { type: "table"; caption: string; head: string[]; rows: string[][] }
  | { type: "quiz"; question: string; options: string[]; answer: number; why: string }
  | { type: "think"; question: string; answer: string }
  | { type: "cards"; prompt: string; cards: { front: string; back: string }[] }
  | { type: "sort"; prompt: string; groups: string[]; items: { text: string; group: number; why?: string }[] }
  | { type: "order"; prompt: string; steps: string[] }
  | { type: "scale"; prompt: string; stops: { power: number; name: string; text: string }[] }
  | { type: "pendulum"; prompt: string }
  | { type: "prefix"; prompt: string; unit?: string }
  | { type: "derive"; prompt: string; quantities: { name: string; symbol: string; formula: string; derived: string; base: string; note: string }[] }
  | { type: "dimcheck"; prompt: string; cases: { equation: string; terms: { label: string; dims: string }[]; valid: boolean; physicallyRight: boolean; note: string }[] }
  | { type: "vernier"; prompt: string }
  | { type: "micrometer"; prompt: string }
  | { type: "vectoradd"; prompt: string }
  | { type: "vectorres"; prompt: string };

export interface Section {
  id: string;
  title: string;
  /** Syllabus outcomes this section teaches; finishing the section ticks them. */
  outcomes: string[];
  blocks: Block[];
}
