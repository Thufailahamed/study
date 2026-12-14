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
