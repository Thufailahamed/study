import { createRoute, z } from "@hono/zod-openapi";
import { suggestWeek, type PlanCandidate } from "@study/learning";
import { rows } from "./catalogue";
import { type Api, body, err, id, ok, params, response, student } from "./http";

const event = z.object({
  id, kind: z.enum(["task","revision","mock","reminder"]), title: z.string(), note: z.string(),
  date: z.string(), time: z.string().nullable(), done: z.boolean(),
});
type EventRow = Omit<z.infer<typeof event>,"done"> & {done:number};
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const clock = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);
const eventInput = z.object({
  kind: z.enum(["task","revision","mock","reminder"]), title: z.string().trim().min(1).max(140),
  note: z.string().trim().max(600).default(""), date: isoDate, time: clock.nullable().default(null),
});
const toEvent = ({done,...row}:EventRow) => ({...row,done:done === 1});

export function registerPlanner(api:Api) {
  api.openapi(createRoute({method:"get",path:"/study-plans",security:[{cookie:[]}],
    responses:response(z.object({days:z.array(z.object({date:z.string(),minutes:z.number(),
      lessons:z.array(z.object({id,title:z.string(),subject:z.string(),subjectId:id,minutes:z.number()})),
    })),examDate:z.string().nullable(),
    progress:z.object({completed:z.number(),remaining:z.number()}),
    recent:z.array(z.object({id,title:z.string(),subject:z.string(),subjectId:id,minutes:z.number(),completedAt:z.string()})),
    })),
  }),async(c) => {
    const user = await student(c.env,c.req.raw.headers);
    const db = c.env.DB;
    const profile = await db.prepare(`SELECT p.daily_minutes,p.study_days,e.date
      FROM student_profile p LEFT JOIN exam_session e ON e.exam_id=p.exam_id AND e.year=p.year WHERE p.user_id=?`).bind(user.id)
      .first<{daily_minutes:number;study_days:string;date:string|null}>();
    if (!profile) return c.json({days:[],examDate:null,progress:{completed:0,remaining:0},recent:[]},200);
    const scope = `FROM student_profile p JOIN stream st ON st.id=p.stream_id
      JOIN enrollment e ON e.user_id=p.user_id JOIN subject s ON s.id=e.subject_id
      JOIN visible_topics v ON v.subject_id=s.id AND v.locale=p.locale AND v.syllabus_id=st.syllabus_id
      JOIN lesson l ON l.topic_id=v.topic_id AND l.status='published'
      LEFT JOIN lesson_progress lp ON lp.user_id=p.user_id AND lp.lesson_id=l.id
      WHERE p.user_id=?`;
    const [candidates,counts,recent] = await Promise.all([
      rows<PlanCandidate>(db,`SELECT l.id,l.title,s.name AS subject,s.id AS subjectId,l.minutes ${scope}
        AND lp.lesson_id IS NULL ORDER BY v.unit_position,v.topic_position,l.position,s.id,l.id LIMIT 120`,user.id),
      db.prepare(`SELECT COUNT(lp.lesson_id) AS completed, COUNT(*)-COUNT(lp.lesson_id) AS remaining ${scope}`).bind(user.id)
        .first<{completed:number;remaining:number}>(),
      rows<{id:string;title:string;subject:string;subjectId:string;minutes:number;completedAt:string}>(db,
        `SELECT l.id,l.title,s.name AS subject,s.id AS subjectId,l.minutes,lp.completed_at AS completedAt ${scope}
        AND lp.lesson_id IS NOT NULL ORDER BY lp.completed_at DESC LIMIT 3`,user.id),
    ]);
    const sriLankaDate = new Date(Date.now()+330*60_000).toISOString().slice(0,10);
    const days = suggestWeek(candidates,sriLankaDate,JSON.parse(profile.study_days) as number[],profile.daily_minutes,profile.date);
    return c.json({days,examDate:profile.date,progress:counts ?? {completed:0,remaining:0},recent},200);
  });

  api.openapi(createRoute({method:"get",path:"/planner/events",security:[{cookie:[]}],
    responses:response(z.object({items:z.array(event)})),
  }),async(c) => {
    const user = await student(c.env,c.req.raw.headers);
    const items = await rows<EventRow>(c.env.DB,`SELECT id,kind,title,note,date,time,done FROM planner_event
      WHERE user_id=? ORDER BY date,COALESCE(time,'99:99'),created_at LIMIT 200`,user.id);
    return c.json({items:items.map(toEvent)},200);
  });

  api.openapi(createRoute({method:"post",path:"/planner/events",security:[{cookie:[]}],request:{body:body(eventInput)},
    responses:response(event),
  }),async(c) => {
    const user = await student(c.env,c.req.raw.headers);
    const {kind,title,note,date,time} = c.req.valid("json");
    const row = await c.env.DB.prepare(`INSERT INTO planner_event(id,user_id,kind,title,note,date,time) VALUES(?,?,?,?,?,?,?)
      RETURNING id,kind,title,note,date,time,done`).bind(crypto.randomUUID(),user.id,kind,title,note,date,time).first<EventRow>();
    if (!row) throw new Error("Planner event insert did not return a row.");
    return c.json(toEvent(row),200);
  });

  api.openapi(createRoute({method:"patch",path:"/planner/events/{id}",security:[{cookie:[]}],
    request:{params,body:body(eventInput.partial().extend({done:z.boolean().optional()}))},
    responses:response(event),
  }),async(c) => {
    const user = await student(c.env,c.req.raw.headers);
    const patch = c.req.valid("json");
    const current = await c.env.DB.prepare("SELECT id,kind,title,note,date,time,done FROM planner_event WHERE id=? AND user_id=?")
      .bind(c.req.valid("param").id,user.id).first<EventRow>();
    if (!current) throw err(404,"Event not found.");
    const next = {...toEvent(current),...patch};
    const row = await c.env.DB.prepare(`UPDATE planner_event SET kind=?,title=?,note=?,date=?,time=?,done=? WHERE id=? AND user_id=?
      RETURNING id,kind,title,note,date,time,done`)
      .bind(next.kind,next.title,next.note,next.date,next.time,next.done ? 1 : 0,current.id,user.id).first<EventRow>();
    if (!row) throw err(404,"Event not found.");
    return c.json(toEvent(row),200);
  });

  api.openapi(createRoute({method:"delete",path:"/planner/events/{id}",security:[{cookie:[]}],request:{params},
    responses:response(ok),
  }),async(c) => {
    const user = await student(c.env,c.req.raw.headers);
    await c.env.DB.prepare("DELETE FROM planner_event WHERE id=? AND user_id=?").bind(c.req.valid("param").id,user.id).run();
    return c.json({ok:true},200);
  });
}
