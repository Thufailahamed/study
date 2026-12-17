import { createRoute, z } from "@hono/zod-openapi";
import { rows } from "./catalogue";
import { type Api, response, session } from "./http";

/**
 * Exam logistics: countdown to next G.C.E. A/L sitting, official milestones
 * (timetable, admission card, exam dates, results), and learner syllabus completion.
 */

export function registerLogistics(api: Api) {
  api.openapi(createRoute({
    method: "get",
    path: "/logistics",
    request: { query: z.object({ year: z.coerce.number().int().min(2024).max(2030).optional() }) },
    responses: response(z.object({
      targetYear: z.number(),
      examDate: z.string(),
      daysRemaining: z.number(),
      milestones: z.array(z.object({
        id: z.string(),
        year: z.number(),
        kind: z.string(),
        title: z.string(),
        event_date: z.string(),
        url: z.string().nullable(),
        notes: z.string(),
      })),
      syllabusCompletion: z.array(z.object({
        subject_id: z.string(),
        subject_name: z.string(),
        completed_lessons: z.number(),
        total_lessons: z.number(),
        percent: z.number(),
      })),
    })),
  }), async (c) => {
    const auth = await session(c.env, c.req.raw.headers);
    const requestedYear = c.req.valid("query").year;

    let targetYear = requestedYear ?? 2027;
    if (!requestedYear && auth) {
      const profile = await c.env.DB.prepare("SELECT year FROM student_profile WHERE user_id=?")
        .bind(auth.user.id).first<{ year: number }>();
      if (profile?.year) targetYear = profile.year;
    }

    const milestones = await rows<{
      id: string; year: number; kind: string; title: string;
      event_date: string; url: string | null; notes: string;
    }>(
      c.env.DB,
      "SELECT id, year, kind, title, event_date, url, notes FROM exam_milestone WHERE year=? ORDER BY event_date ASC",
      targetYear,
    );

    const examStart = milestones.find((m) => m.kind === "exam_start")?.event_date ?? `${targetYear}-08-10`;
    const diffMs = Date.parse(`${examStart}T08:30:00+05:30`) - Date.now();
    const daysRemaining = Math.max(0, Math.ceil(diffMs / 86_400_000));

    let syllabusCompletion: Array<{
      subject_id: string; subject_name: string;
      completed_lessons: number; total_lessons: number; percent: number;
    }> = [];

    if (auth) {
      const totals = await rows<{
        subject_id: string; subject_name: string;
        completed_lessons: number; total_lessons: number;
      }>(
        c.env.DB,
        `SELECT s.id AS subject_id, s.name AS subject_name,
          COUNT(DISTINCT CASE WHEN lp.user_id=? THEN lp.lesson_id END) AS completed_lessons,
          COUNT(DISTINCT l.id) AS total_lessons
         FROM subject s
         JOIN enrollment e ON e.subject_id = s.id AND e.user_id = ?
         LEFT JOIN visible_topics v ON v.subject_id = s.id
         LEFT JOIN lesson l ON l.topic_id = v.topic_id AND l.status = 'published'
         LEFT JOIN lesson_progress lp ON lp.lesson_id = l.id AND lp.user_id = ?
         GROUP BY s.id, s.name
         ORDER BY s.name`,
        auth.user.id, auth.user.id, auth.user.id,
      );
      syllabusCompletion = totals.map((row) => ({
        ...row,
        percent: row.total_lessons > 0 ? Math.round((row.completed_lessons / row.total_lessons) * 100) : 0,
      }));
    }

    return c.json({
      targetYear,
      examDate: examStart,
      daysRemaining,
      milestones,
      syllabusCompletion,
    }, 200);
  });
}
