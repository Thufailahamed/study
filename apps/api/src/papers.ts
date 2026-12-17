import { createRoute, z } from "@hono/zod-openapi";
import archive from "../../../infrastructure/exam-archive/al-1997-2026.json";
import biologyFiles from "../../../infrastructure/exam-archive/al-biology-r2.json";
import chemistryFiles from "../../../infrastructure/exam-archive/al-chemistry-r2.json";
import mathsFiles from "../../../infrastructure/exam-archive/al-combined-mathematics-r2.json";
import ictFiles from "../../../infrastructure/exam-archive/al-ict-r2.json";
import physicsFiles from "../../../infrastructure/exam-archive/al-physics-r2.json";
import { type Api, err, pointsStudent, response } from "./http";

/**
 * A/L past papers, marking schemes and paper listings. R2-backed PDFs
 * are served from /papers/{id}/file.
 */
type ArchiveRecord = (typeof archive.records)[number];

const kinds = ["Question paper", "Paper with answers", "Marking scheme", "Question paper listing"] as const;
const media = ["en", "si", "ta"] as const;

const paperSchema = z.object({
  id: z.string(), year: z.number(), label_year: z.string(), subject: z.string(), medium: z.enum(media),
  source_subject: z.string().optional(),
  kind: z.string(), parts: z.array(z.string()), title: z.string(), section: z.string().nullable(),
  syllabus_variant: z.string().nullable(), evidence: z.string(), source_name: z.string(),
  source_url: z.string(), pdf_url: z.string().nullable(), rights: z.string().nullable(), questions: z.number(),
  pages: z.number().nullable(), file_size: z.number().nullable(), stored: z.boolean(),
});
type Paper = z.infer<typeof paperSchema>;
type IndexedPaper = Paper & { r2_key: string | null };

const questionCounts = new Map<string, number>();
for (const question of archive.questions) questionCounts.set(question.paper_id, (questionCounts.get(question.paper_id) ?? 0) + 1);

const kindRank = (kind: string) => { const rank = kinds.indexOf(kind as (typeof kinds)[number]); return rank < 0 ? kinds.length : rank; };
const storedRecords = [...physicsFiles.records, ...chemistryFiles.records, ...biologyFiles.records, ...mathsFiles.records, ...ictFiles.records];
const stored = new Set(storedRecords.map((record) => record.id));
const storedYearMedium = new Set(storedRecords.map((record) => `${record.subject}|${record.year}|${record.medium}`));
const publishedArchiveSubjects = new Set(["Physics"]);
const fromArchive: IndexedPaper[] = archive.records
  .filter((record: ArchiveRecord) => publishedArchiveSubjects.has(record.subject) && media.includes(record.medium as (typeof media)[number]))
  // A stored copy replaces the archive record with the same id; source-only listings for a year and medium we hold are dropped.
  .filter((record: ArchiveRecord) => !stored.has(record.id) && !(storedYearMedium.has(`${record.subject}|${record.year}|${record.medium}`) && !record.pdf_url))
  .map((record: ArchiveRecord) => ({
    id: record.id, year: record.year, label_year: record.label_year, subject: record.subject,
    medium: record.medium as Paper["medium"], kind: record.kind, parts: record.parts ?? [], title: record.title,
    section: record.section ?? null, syllabus_variant: record.syllabus_variant ?? null, evidence: record.evidence,
    source_name: record.source_name, source_url: record.source_url, pdf_url: record.pdf_url ?? null,
    rights: "rights" in record ? (record.rights as string | null) ?? null : null,
    questions: questionCounts.get(record.id) ?? 0, pages: null, file_size: null, stored: false, r2_key: null,
  }));
const fromStorage: IndexedPaper[] = storedRecords.map((record) => ({
  id: record.id, year: record.year, label_year: record.label_year, subject: record.subject,
  ...("source_subject" in record && typeof record.source_subject === "string" ? { source_subject: record.source_subject } : {}),
  medium: record.medium as Paper["medium"], kind: record.kind, parts: record.parts, title: record.title,
  section: "section" in record ? record.section as string | null : null,
  syllabus_variant: record.syllabus_variant ?? null, evidence: record.evidence, source_name: record.source_name,
  source_url: record.source_url, pdf_url: null, rights: "All rights reserved", questions: questionCounts.get(record.id) ?? 0,
  pages: record.pages, file_size: record.bytes, stored: true, r2_key: record.r2_key,
}));
const papers: IndexedPaper[] = [...fromArchive, ...fromStorage]
  .sort((a, b) => b.year - a.year || a.subject.localeCompare(b.subject) || kindRank(a.kind) - kindRank(b.kind) || a.medium.localeCompare(b.medium) || a.id.localeCompare(b.id));

/** Public view of a paper: stored files are downloaded through this API, never from the bucket directly. */
const view = (paper: IndexedPaper, origin: string): Paper => {
  const { r2_key, ...rest } = paper;
  return r2_key ? { ...rest, pdf_url: `${origin}/api/v1/papers/${encodeURIComponent(paper.id)}/file` } : rest;
};
const byId = new Map(papers.map((paper) => [paper.id, paper]));
const count = <T extends string | number>(values: T[]) => {
  const totals = new Map<T, number>();
  for (const value of values) totals.set(value, (totals.get(value) ?? 0) + 1);
  return [...totals].map(([value, total]) => ({ value, total }));
};
const facets = {
  as_of: [archive.as_of, physicsFiles.as_of, chemistryFiles.as_of, biologyFiles.as_of, mathsFiles.as_of, ictFiles.as_of].sort().at(-1)!, total: papers.length,
  first_year: Math.min(...papers.map((paper) => paper.year)), last_year: Math.max(...papers.map((paper) => paper.year)),
  subjects: count(papers.map((paper) => paper.subject)).sort((a, b) => b.total - a.total || a.value.localeCompare(b.value)),
  years: count(papers.map((paper) => paper.year)).sort((a, b) => b.value - a.value),
  kinds: count(papers.map((paper) => paper.kind)).sort((a, b) => kindRank(a.value) - kindRank(b.value)),
  media: count(papers.map((paper) => paper.medium)),
};
const facetSchema = <T extends z.ZodType>(value: T) => z.array(z.object({ value, total: z.number() }));

export function registerPapers(api: Api) {
  api.openapi(createRoute({ method: "get", path: "/papers", request: { query: z.object({
    q: z.string().trim().max(100).optional(), subject: z.string().max(100).optional(), medium: z.enum(media).optional(),
    kind: z.enum(kinds).optional(), year: z.coerce.number().int().min(1990).max(2100).optional(),
    downloadable: z.enum(["1"]).optional(), offset: z.coerce.number().int().min(0).max(5000).default(0),
    limit: z.coerce.number().int().min(1).max(100).default(30),
  }) }, responses: response(z.object({ items: z.array(paperSchema), total: z.number(), next: z.number().nullable() })) }), (c) => {
    const { q, subject, medium, kind, year, downloadable, offset, limit } = c.req.valid("query");
    const terms = (q ?? "").toLowerCase().split(/\s+/).filter(Boolean);
    const matches = papers.filter((paper) =>
      (!subject || paper.subject === subject) && (!medium || paper.medium === medium) && (!kind || paper.kind === kind) &&
      (!year || paper.year === year) && (!downloadable || paper.stored || Boolean(paper.pdf_url)) &&
      terms.every((term) => `${paper.title} ${paper.subject} ${paper.year} ${paper.kind}`.toLowerCase().includes(term)));
    const origin = new URL(c.req.url).origin;
    const items = matches.slice(offset, offset + limit).map((paper) => view(paper, origin));
    return c.json({ items, total: matches.length, next: offset + limit < matches.length ? offset + limit : null }, 200);
  });

  api.openapi(createRoute({ method: "get", path: "/papers/facets", responses: response(z.object({
    as_of: z.string(), total: z.number(), first_year: z.number(), last_year: z.number(),
    subjects: facetSchema(z.string()), years: facetSchema(z.number()), kinds: facetSchema(z.string()), media: facetSchema(z.string()),
  })) }), (c) => {
    return c.json(facets, 200);
  });

  api.openapi(createRoute({ method: "get", path: "/papers/downloaded", responses: response(z.object({
    items: z.array(z.object({
      id: z.string(), filename: z.string(), relative_path: z.string(),
      subject_id: z.string(), medium: z.string(), year: z.number(),
      kind: z.string(), sha256: z.string(), bytes: z.number(),
    })),
  })) }), async (c) => {
    const result = await c.env.DB.prepare(
      "SELECT id, filename, relative_path, subject_id, medium, year, kind, sha256, bytes FROM downloaded_paper ORDER BY year DESC, filename ASC",
    ).all<{
      id: string; filename: string; relative_path: string; subject_id: string;
      medium: string; year: number; kind: string; sha256: string; bytes: number;
    }>();
    return c.json({ items: result.results }, 200);
  });

  api.openapi(createRoute({ method: "get", path: "/papers/{id}", request: { params: z.object({ id: z.string().min(1).max(100) }) },
    responses: response(paperSchema) }), (c) => {
    const paper = byId.get(c.req.valid("param").id);
    if (!paper) throw err(404, "Paper not found.");
    return c.json(view(paper, new URL(c.req.url).origin), 200);
  });

  api.openapi(createRoute({ method: "get", path: "/papers/{id}/file", request: { params: z.object({ id: z.string().min(1).max(100) }) },
    responses: { 200: { description: "Stored past paper PDF.", content: { "application/pdf": { schema: z.string().openapi({ format: "binary" }) } } } } }), async (c) => {
    const paper = byId.get(c.req.valid("param").id);
    if (!paper?.r2_key) throw err(404, "Paper file not found.");
    if (!c.env.PAPERS) throw err(503, "Paper storage is unavailable.");
    const account = c.req.header("X-Luma-Account")
      ? await pointsStudent(c.env, c.req.raw.headers)
      : null;
    const file = await c.env.PAPERS.get(paper.r2_key);
    if (!file) throw err(404, "Paper file not found.");
    const label = paper.subject === "Physics" ? `${paper.subject}-${paper.label_year}-${paper.medium}-${paper.kind}` : paper.id;
    const name = label.replace(/[^A-Za-z0-9()-]+/g, "-").toLowerCase();
    const db = c.env.DB;
    // A verified save needs both a fully served file and the app's local save acknowledgement.
    let lastChunk: Uint8Array | undefined;
    const fileBody = account ? file.body.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        if (lastChunk) controller.enqueue(lastChunk);
        lastChunk = chunk;
      },
      async flush(controller) {
        await db.prepare(`
          INSERT INTO paper_download_receipt(user_id, paper_id, served_at) VALUES (?, ?, CURRENT_TIMESTAMP)
          ON CONFLICT(user_id, paper_id) DO UPDATE SET served_at = excluded.served_at WHERE claimed = 0
        `).bind(account.id, paper.id).run();
        if (lastChunk) controller.enqueue(lastChunk);
      },
    })) : file.body;
    return new Response(fileBody, { headers: {
      "Content-Type": "application/pdf", "Content-Length": String(file.size), "ETag": file.httpEtag,
      "Cache-Control": account ? "private, no-store" : "public, max-age=86400", "Content-Disposition": `inline; filename="${name}.pdf"`,
      "Content-Security-Policy": "sandbox", "X-Content-Type-Options": "nosniff",
    } });
  });
}
