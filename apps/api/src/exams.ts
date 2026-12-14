import { createRoute, z } from "@hono/zod-openapi";
import { rows } from "./catalogue";
import { type Api, body, err, id, ok, params, requestKey, response, student } from "./http";
import { paperMetadata, paperQuestion, paperSketch, registerPaperAssessments } from "./paper-assessments";

const exam = z.object({id,title:z.string(),minutes:z.number(),demo:z.number(),paper:paperMetadata.nullable()});
const attemptSchema = z.object({
  id, title: z.string(), deadline: z.number(), submitted_at: z.number().nullable(),
  score: z.number().nullable(), total: z.number(), paper:paperMetadata.nullable(), reading_until:z.number().nullable(),
});
const itemSchema = z.object({
  id, prompt: z.string(), options:z.array(z.string()),
  selection: z.number().nullable(), answer:z.number().optional(), explanation:z.string().optional(),
  paper_item:paperQuestion.nullable(), response:z.string().nullable(),variant:z.enum(["A","B"]).nullable(),
  sketch:paperSketch.nullable(),accepted:z.array(z.number()).optional(),
});
type Attempt = z.infer<typeof attemptSchema>;
type StoredAttempt = Omit<Attempt,"paper"> & {paper:string|null};
const attemptFields = "id,title,deadline,submitted_at,score,total,paper,reading_until";
const readAttempt = (row:StoredAttempt):Attempt => ({...row,paper:row.paper ? JSON.parse(row.paper) as Attempt["paper"] : null});
const closeAttempt = `UPDATE exam_attempt SET
  submitted_at=MIN(deadline,CAST(unixepoch('subsec')*1000 AS INTEGER)),
  score=CASE WHEN json_extract(paper,'$.written')=1 THEN NULL ELSE (
    SELECT COUNT(*) FROM exam_item WHERE attempt_id=exam_attempt.id AND
    ((accepted IS NULL AND selection=answer) OR EXISTS(SELECT 1 FROM json_each(accepted) WHERE value=selection))
  ) END
  WHERE id=? AND user_id=? AND submitted_at IS NULL`;

export function registerExams(api: Api) {
  registerPaperAssessments(api);
  api.openapi(createRoute({method:"get",path:"/assessments",responses: response(z.object({items:z.array(exam)}))}),async(c) => {
    const items = await rows<Omit<z.infer<typeof exam>,"paper"> & {paper:string|null}>(c.env.DB,`
      SELECT a.id,a.title,a.minutes,s.demo,json_remove(a.paper,'$.items') AS paper FROM assessment a JOIN syllabus s ON s.id=a.syllabus_id
      JOIN examination e ON e.id=s.exam_id WHERE a.status='published' AND s.status='published' AND e.enabled=1 ORDER BY a.id LIMIT 100`);
    return c.json({items:items.map(row => ({...row,paper:row.paper ? JSON.parse(row.paper) as Attempt["paper"] : null}))},200);
  });
  api.openapi(createRoute({method:"get",path:"/attempts",security:[{cookie:[]}],
    responses: response(z.object({items:z.array(attemptSchema)}))}),async(c) => {
    const user = await student(c.env,c.req.raw.headers);
    const items = await rows<StoredAttempt>(c.env.DB,`
      SELECT ${attemptFields} FROM exam_attempt WHERE user_id=? ORDER BY started_at DESC LIMIT 30`,user.id);
    return c.json({items:items.map(readAttempt)},200);
  });
  api.openapi(createRoute({method:"post",path:"/assessments/{id}/attempts",security:[{cookie:[]}],
    request:{params,body:body(z.object({requestKey}))},responses:response(z.object({id}))}),async(c) => {
    const user = await student(c.env,c.req.raw.headers);
    const examId = c.req.valid("param").id;
    const key = c.req.valid("json").requestKey;
    const db = c.env.DB;
    const attemptId = crypto.randomUUID();
    const [, , , read] = await db.batch<{id:string;assessment_id:string}>([
      db.prepare(`INSERT INTO exam_attempt(id,assessment_id,user_id,started_at,deadline,start_key,title,total,paper,reading_until)
        SELECT ?,a.id,?,CAST(unixepoch('subsec')*1000 AS INTEGER),
          CAST(unixepoch('subsec')*1000 AS INTEGER)+(a.minutes+COALESCE(json_extract(a.paper,'$.readingMinutes'),0))*60000,?,a.title,
          COALESCE(json_array_length(a.paper,'$.items'),(SELECT COUNT(*) FROM assessment_question WHERE assessment_id=a.id)),
          json_remove(a.paper,'$.items'),
          CASE WHEN a.paper IS NOT NULL THEN CAST(unixepoch('subsec')*1000 AS INTEGER)+json_extract(a.paper,'$.readingMinutes')*60000 END
        FROM assessment a JOIN syllabus s ON s.id=a.syllabus_id JOIN examination e ON e.id=s.exam_id
        WHERE a.id=? AND a.status='published' AND s.status='published' AND e.enabled=1
        AND (json_array_length(a.paper,'$.items')>0 OR (
          a.paper IS NULL AND EXISTS(SELECT 1 FROM assessment_question WHERE assessment_id=a.id)
          AND NOT EXISTS(SELECT 1 FROM assessment_question aq JOIN question q ON q.id=aq.question_id
          LEFT JOIN visible_topics v ON v.topic_id=q.topic_id WHERE aq.assessment_id=a.id
          AND (q.status!='published' OR q.audience!='assessment' OR v.locale IS NULL OR v.locale!=a.locale OR v.syllabus_id!=a.syllabus_id))))
        ON CONFLICT(user_id,start_key) DO NOTHING`).bind(attemptId,user.id,key,examId),
      db.prepare(`INSERT INTO exam_item(attempt_id,question_id,position,prompt,options,answer,explanation)
        SELECT a.id,q.id,aq.position,q.prompt,q.options,q.answer,q.explanation FROM exam_attempt a
        JOIN assessment_question aq ON aq.assessment_id=a.assessment_id JOIN question q ON q.id=aq.question_id
        WHERE a.id=? AND a.user_id=? AND a.paper IS NULL`).bind(attemptId,user.id),
      db.prepare(`INSERT INTO exam_item(attempt_id,question_id,position,prompt,options,answer,explanation,paper_item,accepted)
        SELECT a.id,'q-'||json_extract(item.value,'$.number'),json_extract(item.value,'$.number'),
          '',CASE WHEN json_extract(a.paper,'$.written')=1 THEN '[]' ELSE '["Option 1","Option 2","Option 3","Option 4","Option 5"]' END,
          COALESCE(json_extract(item.value,'$.accepted[0]'),-1),COALESCE(json_extract(item.value,'$.explanation'),''),json_remove(item.value,'$.number','$.accepted','$.explanation','$.alternatives[0].explanation','$.alternatives[1].explanation'),json_extract(item.value,'$.accepted')
        FROM exam_attempt a JOIN assessment e ON e.id=a.assessment_id JOIN json_each(e.paper,'$.items') item
        WHERE a.id=? AND a.user_id=? AND a.paper IS NOT NULL`).bind(attemptId,user.id),
      db.prepare("SELECT id,assessment_id FROM exam_attempt WHERE user_id=? AND start_key=?").bind(user.id,key),
    ]);
    const created = read.results[0];
    if (!created) throw err(404,"Assessment is unavailable.");
    if (created.assessment_id !== examId) throw err(409,"The attempt key was already used.");
    return c.json({id:created.id},200);
  });
  api.openapi(createRoute({method:"get",path:"/attempts/{id}",security:[{cookie:[]}],
    request:{params},responses:response(z.object({attempt:attemptSchema,items:z.array(itemSchema),serverTime:z.number()}))}),async(c) => {
    const user = await student(c.env,c.req.raw.headers);
    const attemptId = c.req.valid("param").id;
    const db = c.env.DB;
    await db.prepare(`${closeAttempt} AND deadline<=CAST(unixepoch('subsec')*1000 AS INTEGER)`).bind(attemptId,user.id).run();
    const attempt = await db.prepare(`SELECT ${attemptFields} FROM exam_attempt WHERE id=? AND user_id=?`).bind(attemptId,user.id).first<StoredAttempt>();
    if (!attempt) throw err(404,"Attempt not found.");
    const items = await rows<Omit<z.infer<typeof itemSchema>,"options"|"accepted"|"paper_item"|"sketch"> &
      {options:string;accepted:string|null;paper_item:string|null;sketch:string|null}>(db,
      "SELECT question_id AS id,prompt,options,selection,answer,explanation,paper_item,response,variant,accepted,sketch FROM exam_item WHERE attempt_id=? ORDER BY position",attemptId);
    return c.json({attempt:readAttempt(attempt),serverTime:Date.now(),items:items.map(({options,paper_item,answer,explanation,accepted,sketch,...fields}) => ({
      ...fields,options:JSON.parse(options) as string[],paper_item:paper_item ? JSON.parse(paper_item) as z.infer<typeof paperQuestion> : null,
      sketch:sketch ? JSON.parse(sketch) as z.infer<typeof paperSketch> : null,
      ...(attempt.submitted_at && (paper_item ? {...(accepted ? {accepted:JSON.parse(accepted) as number[]} : {}),...(explanation ? {explanation} : {})} : {answer,explanation})),
    }))},200);
  });
  api.openapi(createRoute({method:"put",path:"/attempts/{id}/answer",security:[{cookie:[]}],
    request:{params,body:body(z.object({question:id,selection:z.number().int().min(0).nullable()}))},responses:response(ok)}),async(c) => {
    const user = await student(c.env,c.req.raw.headers);
    const attemptId = c.req.valid("param").id;
    const {question,selection} = c.req.valid("json");
    const result = await c.env.DB.prepare(`UPDATE exam_item SET selection=? WHERE attempt_id=? AND question_id=?
      AND (? IS NULL OR ?<json_array_length(options))
      AND EXISTS(SELECT 1 FROM exam_attempt WHERE id=? AND user_id=? AND submitted_at IS NULL
        AND (reading_until IS NULL OR reading_until<=CAST(unixepoch('subsec')*1000 AS INTEGER))
        AND deadline>CAST(unixepoch('subsec')*1000 AS INTEGER))`)
      .bind(selection,attemptId,question,selection,selection,attemptId,user.id).run();
    if (!result.meta.changes) throw err(409,"The answer could not be saved. The attempt may have ended.");
    return c.json({ok:true},200);
  });
  api.openapi(createRoute({method:"post",path:"/attempts/{id}/submit",security:[{cookie:[]}],
    request:{params},responses:response(attemptSchema)}),async(c) => {
    const user = await student(c.env,c.req.raw.headers);
    const attemptId = c.req.valid("param").id;
    const db = c.env.DB;
    const [,read] = await db.batch<StoredAttempt>([
      db.prepare(`${closeAttempt} AND (reading_until IS NULL OR reading_until<=CAST(unixepoch('subsec')*1000 AS INTEGER))`).bind(attemptId,user.id),
      db.prepare(`SELECT ${attemptFields} FROM exam_attempt WHERE id=? AND user_id=?`).bind(attemptId,user.id),
    ]);
    const attempt = read.results[0];
    if (!attempt) throw err(404,"Attempt not found.");
    if (attempt.submitted_at === null) throw err(409,"The reading period is still active.");
    return c.json(readAttempt(attempt),200);
  });
}
