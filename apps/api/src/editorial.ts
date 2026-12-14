import { createRoute, z } from "@hono/zod-openapi";
import { can } from "@study/learning";
import { rows } from "./catalogue";
import { type Api, type Env, body, err, id, params, response, student } from "./http";

const text = z.string().trim();
const roleSchema = z.object({author:z.boolean(),reviewer:z.boolean(),publish:z.boolean()});
const fields = z.object({topic:id,title:text.min(3).max(160),summary:text.min(5).max(400),
  content:text.min(20).max(16000),minutes:z.number().int().min(1).max(240), source:z.url({protocol:/^https$/}),
  rightsHolder:text.min(2).max(240),license:text.min(2).max(240),
});
const record = z.object({id,title:z.string(),topic_id:id,topic_title:z.string(),status:z.string(),own:z.number()});
const stagePermission = { review:"lesson:author",revision:"lesson:review",approved:"lesson:review",published:"catalogue:manage" } as const;

async function actor(env:Env,headers:Headers) {
  const user = await student(env,headers);
  if (env.APP_ENV !== "local" || new URL(env.APP_ORIGIN).hostname !== "localhost") throw err(503,"The editorial workspace is unavailable.");
  const roles = (await rows<{role:string}>(env.DB,"SELECT role FROM user_role WHERE user_id=?",user.id)).map(({role}) => role);
  const capabilities = {author:can(roles,"lesson:author"),reviewer:can(roles,"lesson:review"),publish:can(roles,"catalogue:manage")};
  if (!Object.values(capabilities).some(Boolean)) throw err(403,"An editorial role is required.");
  return {id:user.id,roles,capabilities};
}

export function registerEditorial(api:Api) {
  api.openapi(createRoute({method:"get",path:"/admin/editorial",security:[{cookie:[]}],
    responses:response(z.object({roles:roleSchema, lessons:z.array(record),topics:z.array(z.object({id,title:z.string(),syllabus:z.string()}))})),
  }),async(c) => {
    const current = await actor(c.env,c.req.raw.headers);
    const database = c.env.DB;
    const [lessons,topics] = await Promise.all([
      rows<z.infer<typeof record>>(database,`SELECT l.id,l.title,l.topic_id,t.title AS topic_title,l.status,(l.author_id=?) AS own FROM lesson l
        JOIN topic t ON t.id=l.topic_id WHERE l.author_id IS NOT NULL AND (l.author_id=? OR (?=1 AND l.status='review') OR (?=1 AND l.status='approved'))
        ORDER BY l.id DESC LIMIT 100`,current.id,current.id,Number(current.capabilities.reviewer),Number(current.capabilities.publish)),
      rows<{id:string;title:string;syllabus:string}>(database,`SELECT t.id,t.title,s.label AS syllabus FROM topic t JOIN unit u ON u.id=t.unit_id JOIN syllabus s ON s.id=u.syllabus_id
        WHERE s.status IN ('draft','published') ORDER BY s.label,u.position,t.position LIMIT 100`),
    ]);
    return c.json({roles:current.capabilities,lessons,topics},200);
  });
  api.openapi(createRoute({method:"post",path:"/admin/editorial/lessons",security:[{cookie:[]}],
    request:{body:body(fields)},responses:response(z.object({id})),
  }),async(c) => {
    const current = await actor(c.env,c.req.raw.headers);
    if (!current.capabilities.author) throw err(403,"A lesson author role is required.");
    const {topic,title,summary,content,minutes,source,rightsHolder,license} = c.req.valid("json");
    const db = c.env.DB;
    const lesson = crypto.randomUUID();
    const event = crypto.randomUUID();
    const [created] = await db.batch([
      db.prepare(`INSERT INTO lesson(id,topic_id,title,summary,body,minutes,position,status,source_url,author_id,rights_holder,license)
        SELECT ?,t.id,?,?,?,?,COALESCE((SELECT MAX(position) FROM lesson WHERE topic_id=t.id),0)+1,'draft',?,?,?,?
        FROM topic t JOIN unit u ON u.id=t.unit_id JOIN syllabus s ON s.id=u.syllabus_id WHERE t.id=? AND s.status!='archived'`)
        .bind(lesson,title,summary,content,minutes,source,current.id,rightsHolder,license,topic),
      db.prepare(`INSERT INTO editorial_event(id,lesson_id,actor_id,stage) SELECT ?,id,?,'draft' FROM lesson WHERE id=?`).bind(event,current.id,lesson),
      db.prepare(`INSERT INTO audit_log(id,actor_id,action,target_id) SELECT ?,?,'lesson:draft',id FROM lesson WHERE id=?`).bind(event,current.id,lesson),
    ]);
    if (!created.meta.changes) throw err(404,"Topic not found.");
    return c.json({id:lesson},200);
  });
  api.openapi(createRoute({method:"get",path:"/admin/editorial/lessons/{id}",security:[{cookie:[]}],
    request:{params},responses:response(z.object({lesson:fields,events:z.array(z.object({stage:z.string(),comment:z.string(),created_at:z.string()}))})),
  }),async(c) => {
    const current = await actor(c.env,c.req.raw.headers);
    const lessonId = c.req.valid("param").id;
    const lesson = await c.env.DB.prepare(`SELECT topic_id AS topic,title,summary,body AS content,minutes,source_url AS source,rights_holder AS rightsHolder,license
      FROM lesson WHERE id=? AND author_id IS NOT NULL AND (author_id=? OR (?=1 AND status='review') OR (?=1 AND status='approved'))`)
      .bind(lessonId,current.id,Number(current.capabilities.reviewer),Number(current.capabilities.publish)).first<z.infer<typeof fields>>();
    if (!lesson) throw err(404,"Lesson not found.");
    const events = await rows<{stage:string;comment:string;created_at:string}>(c.env.DB,"SELECT stage,comment,created_at FROM editorial_event WHERE lesson_id=? ORDER BY created_at DESC,rowid DESC LIMIT 30",lessonId);
    return c.json({lesson,events},200);
  });
  api.openapi(createRoute({method:"put",path:"/admin/editorial/lessons/{id}",security:[{cookie:[]}],
    request:{params,body:body(fields)},responses:response(z.object({id})),
  }),async(c) => {
    const current = await actor(c.env,c.req.raw.headers);
    if (!current.capabilities.author) throw err(403,"A lesson author role is required.");
    const lesson = c.req.valid("param").id;
    const update = c.req.valid("json");
    const event = crypto.randomUUID();
    const db = c.env.DB;
    const [logged] = await db.batch([
      db.prepare(`INSERT INTO editorial_event(id,lesson_id,actor_id,stage)
        SELECT ?,id,?,'edited' FROM lesson WHERE id=? AND author_id=? AND topic_id=? AND status IN ('draft','revision')`)
        .bind(event,current.id,lesson,current.id,update.topic),
      db.prepare(`UPDATE lesson SET title=?,summary=?,body=?,minutes=?,source_url=?,rights_holder=?,license=?,version=version+1
        WHERE id=? AND EXISTS(SELECT 1 FROM editorial_event WHERE id=?)`)
        .bind(update.title,update.summary,update.content,update.minutes,update.source,update.rightsHolder,update.license,lesson,event),
      db.prepare(`INSERT INTO audit_log(id,actor_id,action,target_id) SELECT id,actor_id,'lesson:edited',lesson_id FROM editorial_event WHERE id=?`).bind(event),
    ]);
    if (!logged.meta.changes) throw err(409,"This lesson cannot be edited.");
    return c.json({id:lesson},200);
  });
  api.openapi(createRoute({method:"post",path:"/admin/editorial/lessons/{id}/transition",security:[{cookie:[]}],
    request:{params,body:body(z.object({stage:z.enum(["review","revision","approved","published"]),comment:text.max(1800).default("")}))},
    responses:response(z.object({id})),
  }),async(c) => {
    const current = await actor(c.env,c.req.raw.headers);
    const lesson = c.req.valid("param").id;
    const {stage,comment} = c.req.valid("json");
    if (!can(current.roles,stagePermission[stage])) throw err(403,"This editorial action is unavailable for your role.");
    if (stage === "revision" && !comment) throw err(400,"Add a comment describing the requested changes.");
    const event = crypto.randomUUID();
    const db = c.env.DB;
    const [checked] = await db.batch([
      db.prepare(`INSERT INTO editorial_event(id,lesson_id,actor_id,stage,comment)
        SELECT ?,id,?,?,? FROM lesson WHERE id=? AND author_id IS NOT NULL AND (
          (?='review' AND status IN ('draft','revision') AND author_id=?) OR
          (? IN ('revision','approved') AND status='review' AND author_id!=?) OR
          (?='published' AND status='approved' AND author_id!=?)
        )`).bind(event,current.id,stage,comment,lesson,stage,current.id,stage,current.id,stage,current.id),
      db.prepare("UPDATE lesson SET status=? WHERE id=? AND EXISTS(SELECT 1 FROM editorial_event WHERE id=?)").bind(stage,lesson,event),
      db.prepare(`INSERT INTO audit_log(id,actor_id,action,target_id) SELECT id,actor_id,'lesson:'||stage,lesson_id
        FROM editorial_event WHERE id=?`).bind(event),
    ]);
    if (!checked.meta.changes) throw err(409,"This lesson cannot move to the requested stage.");
    return c.json({id:lesson},200);
  });
}
