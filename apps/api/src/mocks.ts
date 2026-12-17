import { createRoute, z } from "@hono/zod-openapi";
import { rows } from "./catalogue";
import { type Api, body, err, params, response, session, student } from "./http";

/**
 * Live islandwide mock exams with scheduled windows and national/district rankings.
 */

export function registerMocks(api: Api) {
  api.openapi(createRoute({
    method: "get",
    path: "/mocks",
    responses: response(z.object({
      items: z.array(z.object({
        id: z.string(),
        title: z.string(),
        subject_id: z.string(),
        medium: z.string(),
        assessment_id: z.string(),
        starts_at: z.string(),
        ends_at: z.string(),
        status: z.string(),
        participants: z.number(),
        my_attempt_id: z.string().nullable(),
        my_score: z.number().nullable(),
      })),
    })),
  }), async (c) => {
    const auth = await session(c.env, c.req.raw.headers);
    const mocks = await rows<{
      id: string; title: string; subject_id: string; medium: string;
      assessment_id: string; starts_at: string; ends_at: string; status: string; participants: number;
    }>(
      c.env.DB,
      `SELECT m.id, m.title, m.subject_id, m.medium, m.assessment_id, m.starts_at, m.ends_at, m.status,
         COUNT(ma.id) AS participants
       FROM mock_exam m
       LEFT JOIN mock_attempt ma ON ma.mock_id = m.id
       GROUP BY m.id
       ORDER BY CASE m.status WHEN 'live' THEN 0 WHEN 'scheduled' THEN 1 ELSE 2 END, m.starts_at ASC`,
    );

    const mine = new Map<string, { attempt_id: string; score: number }>();
    if (auth) {
      const myRows = await rows<{ mock_id: string; attempt_id: string; score: number }>(
        c.env.DB,
        "SELECT mock_id, attempt_id, score FROM mock_attempt WHERE user_id=?",
        auth.user.id,
      );
      for (const r of myRows) mine.set(r.mock_id, { attempt_id: r.attempt_id, score: r.score });
    }

    return c.json({
      items: mocks.map((m) => ({
        ...m,
        my_attempt_id: mine.get(m.id)?.attempt_id ?? null,
        my_score: mine.get(m.id)?.score ?? null,
      })),
    }, 200);
  });

  api.openapi(createRoute({
    method: "post",
    path: "/mocks/{id}/join",
    security: [{ cookie: [] }],
    request: {
      params,
      body: body(z.object({ district: z.string().min(2).max(40).default("Colombo") })),
    },
    responses: response(z.object({
      attempt_id: z.string(),
      assessment_id: z.string(),
    })),
  }), async (c) => {
    const user = await student(c.env, c.req.raw.headers);
    const mockId = c.req.valid("param").id;
    const district = c.req.valid("json")?.district ?? "Colombo";

    const mock = await c.env.DB.prepare("SELECT id, assessment_id, status FROM mock_exam WHERE id=?")
      .bind(mockId).first<{ id: string; assessment_id: string; status: string }>();
    if (!mock) throw err(404, "Mock exam not found.");
    if (mock.status === "ended") throw err(409, "This mock exam window has ended.");

    const existing = await c.env.DB.prepare("SELECT attempt_id FROM mock_attempt WHERE mock_id=? AND user_id=?")
      .bind(mockId, user.id).first<{ attempt_id: string }>();
    if (existing) {
      return c.json({ attempt_id: existing.attempt_id, assessment_id: mock.assessment_id }, 200);
    }

    const assessment = await c.env.DB.prepare("SELECT id, minutes, paper FROM assessment WHERE id=? AND status='published'")
      .bind(mock.assessment_id).first<{ id: string; minutes: number; paper: string | null }>();
    if (!assessment) throw err(404, "Linked mock assessment is not published yet.");

    const attemptId = crypto.randomUUID();
    const now = Date.now();
    const deadline = now + assessment.minutes * 60_000;
    const items = await rows<{ id: string; prompt: string; options: string; answer: number; explanation: string; paper_item: string | null }>(
      c.env.DB,
      `SELECT q.id, q.prompt, q.options, q.answer, q.explanation, aq.paper_item
       FROM assessment_question aq JOIN question q ON q.id=aq.question_id
       WHERE aq.assessment_id=? ORDER BY aq.position`,
      assessment.id,
    );

    await c.env.DB.batch([
      c.env.DB.prepare("INSERT INTO exam_attempt(id,user_id,assessment_id,paper,started_at,reading_until,deadline) VALUES(?,?,?,?,?,?,?)")
        .bind(attemptId, user.id, assessment.id, assessment.paper, now, now, deadline),
      ...items.map((item, idx) =>
        c.env.DB.prepare("INSERT INTO exam_item(attempt_id,question_id,position,prompt,options,answer,explanation,paper_item) VALUES(?,?,?,?,?,?,?,?)")
          .bind(attemptId, item.id, idx, item.prompt, item.options, item.answer, item.explanation, item.paper_item)),
      c.env.DB.prepare("INSERT INTO mock_attempt(id,mock_id,user_id,attempt_id,max_score,district) VALUES(?,?,?,?,?,?)")
        .bind(crypto.randomUUID(), mockId, user.id, attemptId, items.length, district),
    ]);

    return c.json({ attempt_id: attemptId, assessment_id: assessment.id }, 200);
  });

  api.openapi(createRoute({
    method: "get",
    path: "/mocks/{id}/leaderboard",
    request: { params },
    responses: response(z.object({
      mock: z.object({ id: z.string(), title: z.string(), status: z.string() }),
      rankings: z.array(z.object({
        rank: z.number(),
        alias: z.string(),
        district: z.string().nullable(),
        score: z.number(),
        max_score: z.number(),
        percent: z.number(),
        duration_seconds: z.number(),
      })),
    })),
  }), async (c) => {
    const mockId = c.req.valid("param").id;
    const mock = await c.env.DB.prepare("SELECT id, title, status FROM mock_exam WHERE id=?")
      .bind(mockId).first<{ id: string; title: string; status: string }>();
    if (!mock) throw err(404, "Mock exam not found.");

    const entries = await rows<{
      user_id: string; name: string; alias: string | null; district: string | null;
      score: number; max_score: number; duration_seconds: number;
    }>(
      c.env.DB,
      `SELECT ma.user_id, u.name, lp.alias, ma.district,
         COALESCE(ea.score, ma.score) AS score,
         COALESCE(ea.total, ma.max_score) AS max_score,
         CASE WHEN ea.submitted_at IS NOT NULL THEN MAX(0, CAST((ea.submitted_at - ea.started_at) / 1000 AS INTEGER)) ELSE ma.duration_seconds END AS duration_seconds
       FROM mock_attempt ma
       JOIN user u ON u.id = ma.user_id
       LEFT JOIN leaderboard_profile lp ON lp.user_id = ma.user_id
       LEFT JOIN exam_attempt ea ON ea.id = ma.attempt_id
       WHERE ma.mock_id = ?
       ORDER BY score DESC, duration_seconds ASC
       LIMIT 100`,
      mockId,
    );

    return c.json({
      mock,
      rankings: entries.map((e, i) => ({
        rank: i + 1,
        alias: e.alias || e.name.split(" ")[0] || `Candidate ${i + 1}`,
        district: e.district,
        score: e.score,
        max_score: e.max_score,
        percent: e.max_score > 0 ? Math.round((e.score / e.max_score) * 100) : 0,
        duration_seconds: e.duration_seconds,
      })),
    }, 200);
  });
}
