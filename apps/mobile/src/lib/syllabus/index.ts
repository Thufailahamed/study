import { levelById, levels, type Level, type LevelSubject } from "@/lib/levels";
import { alSyllabus } from "./al";
import { juniorSyllabus } from "./junior";
import { olSyllabus } from "./ol";
import { primarySyllabus } from "./primary";
import { scholarshipSyllabus } from "./scholarship";
import type { SubjectSyllabus, SyllabusUnit } from "./types";

export type { SubjectSyllabus, SyllabusUnit } from "./types";

export const syllabi: Record<string, SubjectSyllabus> = {
  ...primarySyllabus,
  ...scholarshipSyllabus,
  ...juniorSyllabus,
  ...olSyllabus,
  ...alSyllabus,
};

export const getSyllabus = (subjectId: string): SubjectSyllabus | null => syllabi[subjectId] ?? null;

export const getGradeUnits = (subjectId: string, grade: number): SyllabusUnit[] => {
  const entry = syllabi[subjectId];
  if (!entry) return [];
  if (entry.grades[grade]) return entry.grades[grade];
  const firstGrade = Number(Object.keys(entry.grades)[0]);
  return Number.isFinite(firstGrade) ? entry.grades[firstGrade] : [];
};

export const findLevelSubject = (subjectId: string): { level: Level; subject: LevelSubject } | null => {
  for (const level of levels) {
    const subject = level.subjects.find((item) => item.id === subjectId);
    if (subject) return { level, subject };
  }
  return null;
};

export const resolveGradeForSubject = (subjectId: string, preferredGrade: number): number => {
  const found = findLevelSubject(subjectId);
  if (!found) return preferredGrade;
  if (found.level.grades.includes(preferredGrade)) return preferredGrade;
  const entry = syllabi[subjectId];
  if (entry) {
    const available = Object.keys(entry.grades).map(Number);
    if (available.includes(preferredGrade)) return preferredGrade;
    if (available.length) return available[0];
  }
  return found.level.grades[0] ?? levelById("al").grades[0];
};
