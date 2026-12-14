import type { Material, MaterialKind } from "@/lib/materials";
import type { Section } from "@/lib/notes/types";
import type { TopicQuestionItem } from "@/lib/physics-questions";

export interface Topic { id: string; title: string; practical: boolean; children: Topic[] }
export interface Level {
  id: string; code: string; title: string; periods: number; grade: number; term: number;
  pdfPages: { start: number; end: number }; notes: string[]; topics: Topic[];
  outcomes: { id: string; text: string }[];
}
export interface Unit {
  id: string; number: number; title: string; periods: number; notes: string[];
  competencies: { id: string; number: number; statement: string; levels: Level[] }[];
}
interface MapData { syllabus: { url: string; periods: number; effectiveFrom: number }; units: Unit[] }

export const levelsOf = (unit: Unit) => unit.competencies.flatMap((competency) => competency.levels);
export const flatten = (topics: Topic[]): Topic[] => topics.flatMap((topic) => [topic, ...flatten(topic.children)]);
export const practicalsIn = (level: Level) => flatten(level.topics).filter((topic) => topic.practical).length;
export const outcomeIds = (levels: Level[]) => levels.flatMap((level) => level.outcomes.map((outcome) => outcome.id));

export function statsOf(unit: Unit) {
  const levels = levelsOf(unit);
  return {
    levels: levels.length,
    practicals: levels.reduce((total, level) => total + practicalsIn(level), 0),
    outcomes: levels.reduce((total, level) => total + level.outcomes.length, 0),
    grade: levels[0]!.grade,
  };
}

/** One hue per unit, used for its number badge and weight bar. */
export const hues = ["#7fdc5c", "#4ea4f4", "#a283f3", "#f4b240", "#35c9b0", "#ec6fd8", "#f2765c", "#d9c33a", "#5cc7ec", "#8fbf4a", "#c58cf0", "#f08c6a", "#6ad0a0", "#e8a0c8"];
export const hueOf = (unit: Unit) => hues[(unit.number - 1) % hues.length]!;

const noMaterials = () => [] as Material[];

/** Everything a subject's syllabus map pages need: the map, its links, and any notes or materials written for it. */
export function subjectMap(data: unknown, options: {
  name: string; slug: string;
  /** Two topic names shown as hints in the topic search box. */
  searchExamples: [string, string];
  notes?: Record<string, Section[]>;
  materialsFor?: (key: string, kind: MaterialKind) => Material[];
  /** Past questions with their text, so the Past questions tab can show them in place. */
  questionsFor?: (levelCode: string) => TopicQuestionItem[];
}) {
  const map = data as MapData;
  const base = `/study/syllabus/${options.slug}`;
  return {
    name: options.name,
    slug: options.slug,
    searchExamples: options.searchExamples,
    syllabus: map.syllabus,
    units: map.units,
    base,
    notes: options.notes ?? {},
    materialsFor: options.materialsFor ?? noMaterials,
    questionsFor: options.questionsFor,
    unitHref: (unit: Unit) => `${base}/${unit.number}`,
    /** "2.3" is unit 2, sub-unit 3. Biology's "2.1.3" is unit 2, sub-unit "1.3". */
    levelHref: (code: string) => {
      const [unit, ...rest] = code.split(".");
      return `${base}/${unit}/${rest.join(".")}`;
    },
  };
}

export type SubjectMap = ReturnType<typeof subjectMap>;
