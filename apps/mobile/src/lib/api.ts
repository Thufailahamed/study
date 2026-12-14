import { authHeaders } from "./auth";
import { API_BASE } from "./config";

export class ApiError extends Error {
  constructor(message: string, public status: number) { super(message); }
}

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);
  for (const [key, value] of Object.entries(await authHeaders())) headers.set(key, value);
  if (init?.body) headers.set("Content-Type", "application/json");
  let response: Response;
  try {
    response = await fetch(`${API_BASE}${path}`, { ...init, headers, credentials: "omit" });
  } catch {
    throw new ApiError("Luma can't reach the study service. Check your connection and try again.", 0);
  }
  if (!response.ok) {
    const payload = await response.json().catch(() => null) as { error?: string; message?: string } | null;
    const fallback = response.status === 429 ? "Too many requests. Wait a moment and try again." : "Something went wrong. Please try again.";
    throw new ApiError(payload?.error || payload?.message || fallback, response.status);
  }
  return response.json() as Promise<T>;
}

export const query = (params: Record<string, string | number | undefined | null | false>) => {
  const search = Object.entries(params).filter(([, value]) => value !== undefined && value !== null && value !== false && value !== "")
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`).join("&");
  return search ? `?${search}` : "";
};

export type Medium = "en" | "si" | "ta";

export interface Paper {
  id: string; year: number; label_year: string; subject: string; medium: Medium; kind: string; parts: string[];
  source_subject?: string;
  title: string; section: string | null; syllabus_variant: string | null; evidence: string; source_name: string;
  source_url: string; pdf_url: string | null; rights: string | null; questions: number;
  pages?: number | null; file_size?: number | null; stored?: boolean;
}
export interface Facet<T> { value: T; total: number }
export interface PaperFacets {
  as_of: string; total: number; first_year: number; last_year: number;
  subjects: Facet<string>[]; years: Facet<number>[]; kinds: Facet<string>[]; media: Facet<string>[];
}
export interface PaperPage { items: Paper[]; total: number; next: number | null }

export interface Subject { id: string; name: string; theme: string; lessons: number }
export interface Catalogue {
  subjects: Subject[]; streams: { id: string; name: string; subjects: string[] }[];
  exams: { id: string; name: string }[]; demo: boolean;
  offerings: { syllabus_id: string; subject_id: string; locale: Medium }[];
}
export interface Lesson { id: string; title: string; summary: string; body: string; minutes: number; source_url: string | null }
export interface Topic {
  topic_id: string; unit_id: string; topic_title: string; unit_title: string; syllabus_label: string; demo: number;
  lessons: Lesson[]; outcomes: { code: string; statement: string }[];
}
export interface SubjectDetail {
  subject: Subject; topics: Topic[];
  cards: { id: string; front: string; back: string; subject: string }[];
  questions: { id: string; prompt: string; options: string[]; topic: string; subject: string }[];
}
export interface Resource {
  id: string; title: string; kind: string; owner: string; license: string; source_url: string;
  subject: string; access: "public" | "registered";
}
export interface Assessment { id: string; title: string; minutes: number; demo: number; paper: { code: string; publisher: string; written: boolean } | null }
export interface Student {
  name: string; subjects: string[]; completed: string[];
  profile: { exam_id: string; year: number; stream_id: string; locale: string; date: string | null } | null;
  practice: { total: number; correct: number };
  reviews: { card_id: string; due_at: string }[];
}
