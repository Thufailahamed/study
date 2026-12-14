export interface SyllabusUnit {
  title: string;
  summary: string;
  topics: string[];
  periods?: number;
}

export interface SubjectSyllabus {
  source: string;
  grades: Record<number, SyllabusUnit[]>;
}

/** Concise helper for building a syllabus unit. */
export const unit = (title: string, summary: string, topics: string[], periods?: number): SyllabusUnit =>
  periods !== undefined ? { title, summary, topics, periods } : { title, summary, topics };
