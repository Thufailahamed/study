import { OpenAPIHono, createRoute, z } from "@hono/zod-openapi";
import { HTTPException } from "hono/http-exception";
import { authFor } from "@study/auth";
import { can, nextReview, scoreChoice } from "@study/learning";
import { catalogue, rows, subjectDetail } from "./catalogue";

import { type App, body, err, id, locale, ok, params, pointsStudent, requestKey, response, session, string, student } from "./http";
import { registerAdRewards } from "./ad-rewards";
import { registerAdmissions } from "./admissions";
import { registerLogistics } from "./logistics";
import { registerMedia } from "./media";
import { registerMocks } from "./mocks";
import { registerWrittenFeedback } from "./paper-assessments";
import { registerPlanner } from "./planner";
import { registerEditorial } from "./editorial";
import { registerCurriculum } from "./curriculum";
import { registerStudyGuides } from "./study-guides";
import { registerTopicBank } from "./topic-bank";
import { registerTutor } from "./tutor";
import { registerExams } from "./exams";
import { registerPapers } from "./papers";
import { recordPoints, registerLeaderboard } from "./leaderboard";

const api = new OpenAPIHono<App>({
  defaultHook: (result, c) => {
    if (!result.success) return c.json({ error: "Check the request fields.", requestId: c.get("requestId") }, 400);
  },
}).basePath("/api/v1");

api.use("*", async (c, next) => {
  c.set("requestId", crypto.randomUUID());
  await next();
  c.header("X-Request-Id", c.get("requestId"));
  c.header("Cache-Control", "private, no-store");
  c.header("X-Content-Type-Options", "nosniff");
});
api.onError((error, c) => {
  if (error instanceof HTTPException) return c.json({ error: error.message, requestId: c.get("requestId") }, error.status);
  console.error(c.get("requestId"), error.name);
  return c.json({ error: "The service could not complete the request.", requestId: c.get("requestId") }, 500);
});
api.notFound((c) => c.json({ error: "Route not found.", requestId: c.get("requestId") }, 404));

const subjectSchema = z.object({ id, name: z.string(), theme: z.string(), lessons: z.number() });
const authPath = "/auth/*";

api.on(["GET", "POST"], authPath, (c) => {
  try {
    return authFor(c.env).handler(c.req.raw);
  } catch {
    throw err(503, "Account services are unavailable.");
  }
});

api.openapi(createRoute({ method: "get", path: "/health", responses: response(z.object({ status: z.literal("ok") })) }),
  (c) => c.json({ status: "ok" as const }, 200));

api.openapi(createRoute({ method: "get", path: "/catalogue", responses: response(z.object({
  subjects: z.array(subjectSchema),
  streams: z.array(z.object({ id, name: string, subjects: z.array(id) })),
  exams: z.array(z.object({ id, name: string })), demo: z.boolean(),
  curricula: z.array(z.object({id,label:string,demo:z.number(),subjects:z.array(id)})),
  offerings:z.array(z.object({syllabus_id:id,subject_id:id,locale})),
})) }), async (c) => c.json(await catalogue(c.env.DB), 200));

const lessonSchema = z.object({ id, title: string, summary: string, body: string, minutes: z.number(), source_url: string.nullable() });
api.openapi(createRoute({ method: "get", path: "/subjects/{id}", request: { params, query: z.object({ locale: locale.default("en") }) },
  responses: response(z.object({
    subject: subjectSchema,
    topics: z.array(z.object({ topic_id: id, unit_id: id, topic_title: string, unit_title: string,
      syllabus_label: string, demo: z.number(), lessons: z.array(lessonSchema), outcomes: z.array(z.object({ code: string, statement: string })) })),
    cards: z.array(z.object({ id, front: string, back: string, subject: string })),
    questions: z.array(z.object({ id, prompt: string, options: z.array(string), topic: string, subject: string })),
  })),
}), async (c) => {
  const detail = await subjectDetail(c.env.DB, c.req.valid("param").id, c.req.valid("query").locale);
  if (!detail) throw err(404, "This subject has no published content in that language.");
  return c.json(detail, 200);
});

api.openapi(createRoute({ method: "get", path: "/search", request: { query: z.object({ q: string.trim().min(2).max(100), after: id.optional() }) },
  responses: response(z.object({ items: z.array(z.object({ id, title: string, subject_id: id, subject: string })), next: id.nullable() })),
}), async (c) => {
  const { q, after } = c.req.valid("query");
  const pattern = `%${q.replace(/[!%_]/g, "!$&")}%`;
  const matches = await rows<{ id: string; title: string; subject_id: string; subject: string }>(c.env.DB, `
    SELECT l.id,l.title,v.subject_id,s.name AS subject FROM lesson l
    JOIN visible_topics v ON v.topic_id=l.topic_id JOIN subject s ON s.id=v.subject_id
    WHERE l.status='published' AND l.id>? AND (l.title LIKE ? ESCAPE '!' OR s.name LIKE ? ESCAPE '!' OR v.topic_title LIKE ? ESCAPE '!')
    ORDER BY l.id LIMIT 21`, after ?? "", pattern, pattern, pattern);
  return c.json({ items: matches.slice(0, 20), next: matches.length > 20 ? matches[19].id : null }, 200);
});

const profileSchema = z.object({ exam_id: id, year: z.number(), stream_id: id, locale: string, date: string.nullable(), daily_minutes:z.number(), study_days:z.string() });
api.openapi(createRoute({ method: "get", path: "/student", security: [{ cookie: [] }], responses: response(z.object({
  name: string, profile: profileSchema.nullable(), subjects: z.array(id), completed: z.array(id),
  practice: z.object({ total: z.number(), correct: z.number() }),
  reviews: z.array(z.object({ card_id: id, due_at: string })),
})) }), async (c) => {
  const user = await student(c.env, c.req.raw.headers);
  const db = c.env.DB;
  const [profile, enrolled, completed, practice, reviews] = await Promise.all([
    db.prepare(`SELECT p.exam_id,p.year,p.stream_id,p.locale,p.daily_minutes,p.study_days,e.date FROM student_profile p
      LEFT JOIN exam_session e ON e.exam_id=p.exam_id AND e.year=p.year WHERE p.user_id=?`).bind(user.id).first<z.infer<typeof profileSchema>>(),
    rows<{ subject_id: string }>(db, "SELECT subject_id FROM enrollment WHERE user_id=? ORDER BY subject_id", user.id),
    rows<{ lesson_id: string }>(db, "SELECT lesson_id FROM lesson_progress WHERE user_id=? ORDER BY completed_at DESC", user.id),
    db.prepare("SELECT COUNT(*) AS total, COALESCE(SUM(correct),0) AS correct FROM practice_attempt WHERE user_id=?")
      .bind(user.id).first<{ total: number; correct: number }>(),
    rows<{ card_id: string; due_at: string }>(db, "SELECT card_id,due_at FROM flashcard_review WHERE user_id=? ORDER BY due_at", user.id),
  ]);
  return c.json({ name: user.name, profile, subjects: enrolled.map((item) => item.subject_id), completed: completed.map((item) => item.lesson_id), practice: practice ?? { total: 0, correct: 0 }, reviews }, 200);
});

const enrollmentSchema = z.object({
  exam: id, year: z.number().int().min(2020).max(2100), stream: id, locale,
  subjects: z.array(id).min(1).max(10).refine((list) => new Set(list).size === list.length),
  dailyMinutes: z.number().int().min(15).max(240).default(45),
  studyDays: z.array(z.number().int().min(0).max(6)).min(1).max(7).refine((list) => new Set(list).size === list.length).default([1,2,3,4,5]),
});
api.openapi(createRoute({ method: "put", path: "/enrollment", security: [{ cookie: [] }], request: { body: body(enrollmentSchema) }, responses: response(ok) }), async (c) => {
  const user = await student(c.env, c.req.raw.headers);
  const data = c.req.valid("json");
  const db = c.env.DB;
  const allowed = await rows<{ subject_id: string }>(db, `
    SELECT ss.subject_id FROM stream_subject ss JOIN stream st ON st.id=ss.stream_id
    JOIN syllabus sy ON sy.id=st.syllabus_id JOIN examination e ON e.id=sy.exam_id
    JOIN syllabus_subject lang ON lang.syllabus_id=sy.id AND lang.subject_id=ss.subject_id
    WHERE sy.status='published' AND st.enabled=1 AND e.enabled=1 AND e.id=? AND st.id=? AND lang.locale=?`,
    data.exam, data.stream, data.locale);
  if (!data.subjects.every((subject) => allowed.some((rule) => rule.subject_id === subject))) {
    throw err(400, "Select subjects available for this stream and medium.");
  }
  await db.batch([
    db.prepare(`INSERT INTO student_profile(user_id,exam_id,year,stream_id,locale,daily_minutes,study_days) VALUES(?,?,?,?,?,?,?)
      ON CONFLICT(user_id) DO UPDATE SET exam_id=excluded.exam_id,year=excluded.year,stream_id=excluded.stream_id,locale=excluded.locale,daily_minutes=excluded.daily_minutes,study_days=excluded.study_days,updated_at=CURRENT_TIMESTAMP`)
      .bind(user.id, data.exam, data.year, data.stream, data.locale,data.dailyMinutes,JSON.stringify(data.studyDays)),
    db.prepare("DELETE FROM enrollment WHERE user_id=?").bind(user.id),
    ...data.subjects.map((subject) => db.prepare("INSERT INTO enrollment VALUES(?,?)").bind(user.id, subject)),
  ]);
  return c.json({ ok: true }, 200);
});

api.openapi(createRoute({ method: "put", path: "/progress/{id}", security: [{ cookie: [] }], request: { params }, responses: response(ok) }), async (c) => {
  const user = await pointsStudent(c.env, c.req.raw.headers);
  const lesson = c.req.valid("param").id;
  const db = c.env.DB;
  const exists = await db.prepare("SELECT l.id FROM lesson l JOIN visible_topics v ON v.topic_id=l.topic_id WHERE l.id=? AND l.status='published'").bind(lesson).first();
  if (!exists) throw err(404, "Lesson not found.");
  await db.batch([
    recordPoints(db, user.id, "lesson_complete", lesson),
    db.prepare("INSERT INTO lesson_progress(user_id,lesson_id) VALUES(?,?) ON CONFLICT DO NOTHING").bind(user.id, lesson),
  ]);
  return c.json({ ok: true }, 200);
});

api.openapi(createRoute({ method: "post", path: "/practice/{id}", request: { params, body: body(z.object({ selected: z.number().int().min(0), requestKey })) },
  responses: response(z.object({ correct: z.boolean(), answer: z.number(), explanation: string })),
}), async (c) => {
  const user = await session(c.env, c.req.raw.headers);
  const question = c.req.valid("param").id;
  const { selected, requestKey } = c.req.valid("json");
  const db = c.env.DB;
  const item = await db.prepare(`SELECT q.options,q.answer,q.explanation FROM question q JOIN visible_topics v
    ON v.topic_id=q.topic_id WHERE q.id=? AND q.status='published' AND q.audience='practice'`).bind(question)
    .first<{ options: string; answer: number; explanation: string }>();
  if (!item) throw err(404, "Question not found.");
  const options = JSON.parse(item.options) as string[];
  if (selected >= options.length) throw err(400, "Select a valid answer.");
  let correct = scoreChoice(options, item.answer, selected);
  if (user) {
    const [, previous] = await db.batch<{ question_id: string; selected: number; correct: number }>([
      db.prepare("INSERT INTO practice_attempt(user_id,request_key,question_id,selected,correct) VALUES(?,?,?,?,?) ON CONFLICT DO NOTHING")
        .bind(user.user.id, requestKey, question, selected, Number(correct)),
      db.prepare("SELECT question_id,selected,correct FROM practice_attempt WHERE user_id=? AND request_key=?").bind(user.user.id, requestKey),
    ]);
    const saved = previous.results[0];
    if (!saved || saved.question_id !== question || saved.selected !== selected) throw err(409, "This submission key was already used.");
    correct = Boolean(saved.correct);
  }
  return c.json({ correct, answer: item.answer, explanation: item.explanation }, 200);
});

api.openapi(createRoute({ method: "put", path: "/review/{id}", security: [{ cookie: [] }],
  request: { params, body: body(z.object({ rating: z.enum(["again", "good", "easy"]), requestKey })) },
  responses: response(z.object({ due: string })),
}), async (c) => {
  const user = await student(c.env, c.req.raw.headers);
  const card = c.req.valid("param").id;
  const { rating, requestKey } = c.req.valid("json");
  const db = c.env.DB;
  const published = await db.prepare("SELECT f.id FROM flashcard f JOIN visible_topics v ON v.topic_id=f.topic_id WHERE f.id=? AND f.status='published'").bind(card).first();
  if (!published) throw err(404, "Flashcard not found.");
  const current = await db.prepare("SELECT interval_days,due_at FROM flashcard_review WHERE user_id=? AND card_id=?").bind(user.id,card).first<{ interval_days: number; due_at: string }>();
  const now = new Date();
  const { interval, due } = nextReview(current?.interval_days ?? 0, rating, now);
  const [, , , event] = await db.batch<{card_id: string; rating: string; due_at: string}>([
    db.prepare(`INSERT INTO flashcard_review_event(user_id,request_key,card_id,rating,due_at,interval_days)
      SELECT ?,?,?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM flashcard_review WHERE user_id=? AND card_id=? AND due_at>?) ON CONFLICT DO NOTHING`)
      .bind(user.id, requestKey, card, rating, due, interval, user.id, card, now.toISOString()),
    db.prepare(`INSERT INTO flashcard_review(user_id,card_id,due_at,interval_days)
      SELECT user_id,card_id,due_at,interval_days FROM flashcard_review_event WHERE user_id=? AND request_key=? AND applied=0
      ON CONFLICT(user_id,card_id) DO UPDATE SET due_at=excluded.due_at, interval_days=excluded.interval_days`).bind(user.id,requestKey),
    db.prepare("UPDATE flashcard_review_event SET applied=1 WHERE user_id=? AND request_key=?").bind(user.id,requestKey),
    db.prepare("SELECT card_id,rating,due_at FROM flashcard_review_event WHERE user_id=? AND request_key=?").bind(user.id,requestKey),
  ]);
  const saved = event.results[0];
  if (!saved) throw err(409, "This card has already been scheduled for review.");
  if (saved.card_id !== card || saved.rating !== rating) throw err(409, "This review key was already used.");
  return c.json({ due: saved.due_at }, 200);
});

const note = z.object({ id, body: string, updated_at: string });
api.openapi(createRoute({ method: "get", path: "/notebook", security: [{ cookie: [] }], request: { query: z.object({ after: id.optional() }) },
  responses: response(z.object({ items: z.array(note), next: id.nullable() })),
}), async (c) => {
  const user = await student(c.env, c.req.raw.headers);
  const items = await rows<z.infer<typeof note>>(c.env.DB, "SELECT id,body,updated_at FROM notebook_entry WHERE user_id=? AND id>? ORDER BY id LIMIT 51", user.id, c.req.valid("query").after ?? "");
  return c.json({ items: items.slice(0,50), next: items.length > 50 ? items[49].id : null }, 200);
});
api.openapi(createRoute({ method: "post", path: "/notebook", security: [{ cookie: [] }], request: { body: body(z.object({ text: string.trim().min(1).max(10000) })) },
  responses: response(note),
}), async (c) => {
  const user = await student(c.env, c.req.raw.headers);
  const entry = await c.env.DB.prepare("INSERT INTO notebook_entry(id,user_id,body) VALUES(?,?,?) RETURNING id,body,updated_at")
    .bind(crypto.randomUUID(),user.id,c.req.valid("json").text).first<z.infer<typeof note>>();
  if (!entry) throw new Error("Notebook insert did not return a row.");
  return c.json(entry, 200);
});

api.openapi(createRoute({ method: "get", path: "/admin/audit", security: [{ cookie: [] }],
  responses: response(z.object({ events: z.array(z.object({ id, actor_id: string.nullable(), action: string, target_id: string, created_at: string })) })),
}), async (c) => {
  const user = await student(c.env, c.req.raw.headers);
  const roles = await rows<{ role: string }>(c.env.DB, "SELECT role FROM user_role WHERE user_id=?", user.id);
  if (!can(roles.map(({ role }) => role), "audit:read")) throw err(403, "Administrative access is required.");
  if (c.env.APP_ENV !== "local" || new URL(c.env.APP_ORIGIN).hostname !== "localhost") throw err(503, "Privileged access is unavailable in this environment.");
  const events = await rows<{ id: string; actor_id: string | null; action: string; target_id: string; created_at: string }>(
    c.env.DB, "SELECT id,actor_id,action,target_id,created_at FROM audit_log ORDER BY created_at DESC,id DESC LIMIT 100");
  return c.json({ events }, 200);
});

registerExams(api);
registerTutor(api);
registerCurriculum(api);
registerEditorial(api);
registerPlanner(api);
registerMedia(api);
registerPapers(api);
registerLeaderboard(api);
registerAdRewards(api);
registerAdmissions(api);
registerLogistics(api);
registerTopicBank(api);
registerMocks(api);
registerStudyGuides(api);
registerWrittenFeedback(api);

api.openAPIRegistry.registerComponent("securitySchemes", "cookie", { type: "apiKey", in: "cookie", name: "better-auth.session_token" });
api.doc("/openapi.json", { openapi: "3.0.3", info: { title: "Education platform API", version: "1.0.0" }, servers: [{ url: "/" }] });

export default api;
