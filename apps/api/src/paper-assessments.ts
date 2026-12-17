import { createRoute, z } from "@hono/zod-openapi";
import { type Api, body, err, id, ok, params, response, student } from "./http";

export const paperMetadata = z.object({
  publisher:z.string(), code:z.string(), instructions:z.string(), written:z.boolean(),
  readingMinutes:z.number(), markingSource:z.url().optional(), markingNote:z.string().optional(),
  essayLimits:z.object({B:z.number().int().positive(),C:z.number().int().positive()}).optional(),
  pdfSource:z.object({sha256:z.string(),citation:z.url(),periodicTablePage:z.number().int().positive().optional(),periodicTableUrl:z.url().optional()}).optional(),
  choiceGroups:z.array(z.object({from:z.number(),through:z.number(),labels:z.array(z.string()).length(5)})).optional(),
});
const figure = z.object({url:z.string(),page:z.number()});
const paperRegion = z.object({page:z.number().int().positive(),box:z.array(z.number()).length(4)});
const transcription = z.object({
  paragraphs:z.array(z.string()),
  figures:z.array(figure.extend({alt:z.string(),afterParagraph:z.number().int().nonnegative().optional()})).optional(),
  choices:z.array(z.object({text:z.string(),figure:figure.optional()})).optional(),
});
export const paperQuestion = z.object({
  section:z.enum(["A","B","C"]).optional(), diagrams:z.array(figure),
  regions:z.array(paperRegion).optional(), choiceRegions:z.array(paperRegion).length(5).optional(),
  solutionPage:z.number().int().positive().optional(), amendmentPage:z.number().int().positive().optional(),
  markingAttachmentPage:z.number().int().positive().optional(),
  answerParts:z.array(z.tuple([z.string(),z.array(z.string())])).optional(),
  explanation:z.string().optional(),
  transcription:transcription.optional(),
  alternatives:z.array(z.object({label:z.enum(["A","B"]),diagrams:z.array(figure),transcription:transcription.optional(),explanation:z.string().optional()})).optional(),
});
const practiceItem = paperQuestion.extend({number:z.number(),accepted:z.array(z.number()).optional()});
export const paperSketch = z.array(z.array(z.tuple([z.number().int().min(0).max(600),z.number().int().min(0).max(360)])).min(2).max(160)).max(80);

export function registerPaperAssessments(api:Api) {
  api.openapi(createRoute({
    method:"get",path:"/assessments/{id}/practice",request:{params},
    responses:response(z.object({title:z.string(),paper:paperMetadata,items:z.array(practiceItem)})),
  }),async(c) => {
    const source = await c.env.DB.prepare(`
      SELECT a.title,a.paper FROM assessment a JOIN syllabus s ON s.id=a.syllabus_id
      JOIN examination e ON e.id=s.exam_id
      WHERE a.id=? AND a.paper IS NOT NULL AND a.status='published' AND s.status='published' AND e.enabled=1
    `).bind(c.req.valid("param").id).first<{title:string;paper:string}>();
    if (!source) throw err(404,"Practice paper not found.");
    const content = JSON.parse(source.paper) as z.infer<typeof paperMetadata> & {items:z.infer<typeof practiceItem>[]};
    const {items,...paper} = content;
    return c.json({title:source.title,paper,items},200);
  });

  api.openapi(createRoute({
    method:"put",path:"/attempts/{id}/written",security:[{cookie:[]}],
    request:{params,body:body(z.object({question:id,text:z.string().trim().max(12000),variant:z.enum(["A","B"]).nullable(),sketch:paperSketch.default([])}))},
    responses:response(ok),
  }),async(c) => {
    const user = await student(c.env,c.req.raw.headers);
    const attempt = c.req.valid("param").id;
    const {question,text,variant,sketch} = c.req.valid("json");
    const blank = !text && !sketch.length;
    const {meta} = await c.env.DB.prepare(`
      UPDATE exam_item SET response=NULLIF(?,''),variant=?,sketch=?
      WHERE attempt_id=? AND question_id=? AND paper_item IS NOT NULL AND json_array_length(options)=0
      AND ((json_type(paper_item,'$.alternatives') IS NULL AND ? IS NULL)
        OR (? IS NOT NULL AND EXISTS(SELECT 1 FROM json_each(paper_item,'$.alternatives') WHERE json_extract(value,'$.label')=?))
        OR (?=1 AND ? IS NULL))
      AND (?=1 OR json_extract(paper_item,'$.section')='A' OR response IS NOT NULL OR sketch IS NOT NULL OR (
        SELECT COUNT(*) FROM exam_item i
        WHERE i.attempt_id=exam_item.attempt_id AND (i.response IS NOT NULL OR i.sketch IS NOT NULL)
          AND json_extract(i.paper_item,'$.section')=json_extract(exam_item.paper_item,'$.section')
      )<COALESCE((SELECT json_extract(a.paper,'$.essayLimits.'||json_extract(exam_item.paper_item,'$.section'))
        FROM exam_attempt a WHERE a.id=exam_item.attempt_id),4))
      AND EXISTS(SELECT 1 FROM exam_attempt a WHERE a.id=exam_item.attempt_id AND a.user_id=?
        AND a.submitted_at IS NULL AND a.reading_until<=CAST(unixepoch('subsec')*1000 AS INTEGER)
        AND a.deadline>CAST(unixepoch('subsec')*1000 AS INTEGER))
    `).bind(text,variant,sketch.length ? JSON.stringify(sketch) : null,attempt,question,variant,variant,variant,
      Number(blank),variant,Number(blank),user.id).run();
    if (!meta.changes) throw err(409,"Response could not be saved. Check the time and the paper’s instructions for essay limits or alternatives.");
    return c.json({ok:true},200);
  });
}

export function buildWrittenGuidanceHint(responseText: string, answerParts: Array<[string, string[]]>, checkedCount: number) {
  const totalParts = answerParts.reduce((sum, [, lines]) => sum + Math.max(lines.length, 1), 0);
  const wordCount = responseText.trim() ? responseText.trim().split(/\s+/).length : 0;
  const tips: string[] = [];
  if (wordCount === 0) {
    tips.push("Guidance: Write your full step-by-step working before checking the marking scheme.");
  } else if (wordCount < 15) {
    tips.push("Guidance: Your answer is brief — check whether you stated all intermediate equations, units, and final numerical values.");
  } else {
    tips.push("Guidance: Compare each step of your working against the marking-scheme criteria below and verify SI units.");
  }
  if (totalParts > 0 && checkedCount < totalParts) {
    tips.push(`Guidance: You matched ${checkedCount} of ${totalParts} marking-scheme points; review the unchecked subparts for missed marks.`);
  }
  return tips.join(" ");
}

export function registerWrittenFeedback(api: Api) {
  api.openapi(createRoute({
    method: "get",
    path: "/attempts/{id}/written/feedback",
    security: [{ cookie: [] }],
    request: { params },
    responses: response(z.object({
      items: z.array(z.object({
        question_id: z.string(),
        self_score: z.number(),
        max_score: z.number(),
        checked_criteria: z.array(z.string()),
        ai_hint: z.string().nullable(),
        guidance_note: z.string().nullable(),
      })),
    })),
  }), async (c) => {
    const user = await student(c.env, c.req.raw.headers);
    const attemptId = c.req.valid("param").id;
    const rowsResult = await c.env.DB.prepare(
      "SELECT question_id, self_score, max_score, checked_criteria, ai_hint, guidance_note FROM written_feedback WHERE attempt_id=? AND user_id=?",
    ).bind(attemptId, user.id).all<{
      question_id: string; self_score: number; max_score: number;
      checked_criteria: string; ai_hint: string | null; guidance_note: string | null;
    }>();
    return c.json({
      items: rowsResult.results.map((r) => ({
        ...r,
        checked_criteria: JSON.parse(r.checked_criteria) as string[],
      })),
    }, 200);
  });

  api.openapi(createRoute({
    method: "post",
    path: "/attempts/{id}/written/feedback",
    security: [{ cookie: [] }],
    request: {
      params,
      body: body(z.object({
        question: id,
        selfScore: z.number().min(0).max(100),
        maxScore: z.number().min(1).max(100),
        checkedCriteria: z.array(z.string().max(120)).max(50),
        responseText: z.string().max(12000).default(""),
        answerParts: z.array(z.tuple([z.string(), z.array(z.string())])).default([]),
      })),
    },
    responses: response(z.object({
      ok: z.boolean(),
      aiHint: z.string(),
      guidanceLabel: z.string(),
    })),
  }), async (c) => {
    const user = await student(c.env, c.req.raw.headers);
    const attemptId = c.req.valid("param").id;
    const { question, selfScore, maxScore, checkedCriteria, responseText, answerParts } = c.req.valid("json");
    const aiHint = buildWrittenGuidanceHint(responseText, answerParts, checkedCriteria.length);
    const guidanceLabel = "Self-marking guidance only — not an official Department of Examinations score.";

    await c.env.DB.prepare(
      `INSERT INTO written_feedback(id, attempt_id, user_id, question_id, self_score, max_score, checked_criteria, ai_hint, guidance_note)
       VALUES(?,?,?,?,?,?,?,?,?)
       ON CONFLICT(attempt_id, question_id, user_id) DO UPDATE SET
         self_score=excluded.self_score, max_score=excluded.max_score, checked_criteria=excluded.checked_criteria,
         ai_hint=excluded.ai_hint, guidance_note=excluded.guidance_note, updated_at=CURRENT_TIMESTAMP`,
    ).bind(
      crypto.randomUUID(), attemptId, user.id, question, selfScore, maxScore,
      JSON.stringify(checkedCriteria), aiHint, guidanceLabel,
    ).run();

    return c.json({ ok: true, aiHint, guidanceLabel }, 200);
  });
}
