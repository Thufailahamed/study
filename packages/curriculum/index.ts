export interface Subject { id: string; name: string; theme: string; lessons: number }
export interface Stream { id: string; name: string; subjects: string[] }
export interface Catalogue {
  subjects: Subject[];
  streams: Stream[];
  exams: { id: string; name: string }[];
  demo: boolean;
  offerings:{syllabus_id:string;subject_id:string;locale:"en"|"si"|"ta"}[];
  curricula: { id: string; label: string; demo: number; subjects: string[] }[];
}
export interface Lesson { id: string; title: string; summary: string; body: string; minutes: number; source_url: string | null }
export interface Topic { topic_id: string; topic_title: string; unit_id: string; unit_title: string; syllabus_label: string; demo: number; lessons: Lesson[]; outcomes: { code: string; statement: string }[] }
export interface Question { id: string; prompt: string; options: string[]; topic: string; subject: string }
export interface Card { id: string; front: string; back: string; subject: string }
export interface SubjectDetail { subject: Subject; topics: Topic[]; questions: Question[]; cards: Card[] }
export interface Student {
  name: string;
  profile: { exam_id: string; year: number; stream_id: string; locale: string; date: string | null; daily_minutes:number; study_days:string } | null;
  subjects: string[];
  completed: string[];
  practice: { total: number; correct: number };
  reviews: { card_id: string; due_at: string }[];
}
