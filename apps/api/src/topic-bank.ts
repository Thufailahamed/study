import { createRoute, z } from "@hono/zod-openapi";
import { rows } from "./catalogue";
import { type Api, response, session } from "./http";

/**
 * Topic-wise question bank, "most repeated topics" analysis, weak-topic diagnosis,
 * and trilingual (English / Sinhala / Tamil) technical glossary.
 */

export function registerTopicBank(api: Api) {
  api.openapi(createRoute({
    method: "get",
    path: "/topic-bank",
    request: {
      query: z.object({
        subject: z.string().max(40).optional(),
        topic: z.string().max(40).optional(),
        year: z.coerce.number().int().min(1990).max(2030).optional(),
      }),
    },
    responses: response(z.object({
      questions: z.array(z.object({
        id: z.string(),
        subject_id: z.string(),
        paper_id: z.string(),
        paper_year: z.number(),
        paper_part: z.string(),
        question_number: z.number(),
        topic_code: z.string(),
        topic_title: z.string(),
        outcome_code: z.string().nullable(),
        prompt_preview: z.string(),
      })),
      repeatedTopics: z.array(z.object({
        subject_id: z.string(),
        topic_code: z.string(),
        topic_title: z.string(),
        question_count: z.number(),
        years: z.array(z.number()),
      })),
      weakTopics: z.array(z.object({
        subject_id: z.string(),
        topic_title: z.string(),
        attempts: z.number(),
        correct: z.number(),
        accuracy: z.number(),
      })),
    })),
  }), async (c) => {
    const { subject, topic, year } = c.req.valid("query");
    const clauses: string[] = [];
    const params: (string | number)[] = [];
    if (subject) { clauses.push("subject_id=?"); params.push(subject); }
    if (topic) { clauses.push("topic_code=?"); params.push(topic); }
    if (year) { clauses.push("paper_year=?"); params.push(year); }
    const where = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";

    const questions = await rows<{
      id: string; subject_id: string; paper_id: string; paper_year: number;
      paper_part: string; question_number: number; topic_code: string;
      topic_title: string; outcome_code: string | null; prompt_preview: string;
    }>(
      c.env.DB,
      `SELECT id, subject_id, paper_id, paper_year, paper_part, question_number, topic_code, topic_title, outcome_code, prompt_preview
       FROM question_topic_tag ${where} ORDER BY paper_year DESC, question_number ASC LIMIT 200`,
      ...params,
    );

    const grouped = new Map<string, { subject_id: string; topic_code: string; topic_title: string; question_count: number; years: Set<number> }>();
    for (const q of questions) {
      const key = `${q.subject_id}|${q.topic_code}`;
      const existing = grouped.get(key) ?? {
        subject_id: q.subject_id,
        topic_code: q.topic_code,
        topic_title: q.topic_title,
        question_count: 0,
        years: new Set<number>(),
      };
      existing.question_count += 1;
      existing.years.add(q.paper_year);
      grouped.set(key, existing);
    }
    const repeatedTopics = [...grouped.values()]
      .map((item) => ({ ...item, years: [...item.years].sort((a, b) => b - a) }))
      .sort((a, b) => b.question_count - a.question_count || a.topic_code.localeCompare(b.topic_code));

    let weakTopics: Array<{ subject_id: string; topic_title: string; attempts: number; correct: number; accuracy: number }> = [];
    const auth = await session(c.env, c.req.raw.headers);
    if (auth) {
      const stats = await rows<{ subject_id: string; topic_title: string; attempts: number; correct: number }>(
        c.env.DB,
        `SELECT v.subject_id, v.topic_title, COUNT(*) AS attempts, COALESCE(SUM(pa.correct), 0) AS correct
         FROM practice_attempt pa
         JOIN question q ON q.id = pa.question_id
         JOIN visible_topics v ON v.topic_id = q.topic_id
         WHERE pa.user_id = ?
         GROUP BY v.subject_id, v.topic_title
         HAVING attempts > 0
         ORDER BY (CAST(correct AS REAL) / attempts) ASC, attempts DESC
         LIMIT 10`,
        auth.user.id,
      );
      weakTopics = stats.map((s) => ({
        ...s,
        accuracy: Math.round((s.correct / s.attempts) * 100),
      }));
    }

    return c.json({ questions, repeatedTopics, weakTopics }, 200);
  });

  api.openapi(createRoute({
    method: "get",
    path: "/glossary",
    request: {
      query: z.object({
        subject: z.string().max(40).optional(),
        q: z.string().trim().max(80).optional(),
      }),
    },
    responses: response(z.object({
      items: z.array(z.object({
        id: z.string(),
        subject_id: z.string(),
        en: z.string(),
        si: z.string(),
        ta: z.string(),
        definition_en: z.string(),
        formula: z.string().nullable(),
        unit_code: z.string().nullable(),
      })),
    })),
  }), async (c) => {
    const { subject, q } = c.req.valid("query");
    const clauses: string[] = [];
    const params: string[] = [];
    if (subject) {
      clauses.push("subject_id=?");
      params.push(subject);
    }
    if (q) {
      const pattern = `%${q.replace(/[!%_]/g, "!$&")}%`;
      clauses.push("(en LIKE ? ESCAPE '!' OR si LIKE ? ESCAPE '!' OR ta LIKE ? ESCAPE '!' OR definition_en LIKE ? ESCAPE '!')");
      params.push(pattern, pattern, pattern, pattern);
    }
    const where = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
    const items = await rows<{
      id: string; subject_id: string; en: string; si: string; ta: string;
      definition_en: string; formula: string | null; unit_code: string | null;
    }>(
      c.env.DB,
      `SELECT id, subject_id, en, si, ta, definition_en, formula, unit_code FROM glossary_term ${where} ORDER BY subject_id, en LIMIT 200`,
      ...params,
    );
    return c.json({ items }, 200);
  });
}
