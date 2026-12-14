import { createRoute, z } from "@hono/zod-openapi";
import { rows } from "./catalogue";
import { type Api, err, id, locale, response } from "./http";

const sourceSchema = z.object({
  title:z.string(),publisher:z.string(),url:z.url(),effective_year:z.number(),verified_on:z.string(),status:z.enum(["edition","draft"]),
});
const levelSchema = z.object({
  code:z.string(),source_code:z.string().nullable(),pdf_page:z.number(),
  learning_outcomes:z.object({
    pages:z.array(z.number()),precision:z.enum(["column","table"]),
    focus:z.string().nullable(),
    summaries:z.array(z.object({text:z.string(),page:z.number()})),
  }).nullable(),
});
const outlineSchema = z.object({
  id, unit_id:id, unit_title:z.string(), title:z.string(), periods:z.number(),
  component:z.string().nullable(), competency_codes:z.string().nullable(), pdf_page:z.number(),
  competencies:z.array(levelSchema), plan_references:z.array(levelSchema),
});

export function registerCurriculum(api:Api) {
  api.openapi(createRoute({
    method:"get",path:"/curricula/{id}/subjects/{subject}",
    request:{params:z.object({id,subject:id}),query:z.object({locale:locale.default("en")})},
    responses:response(z.object({source:sourceSchema,items:z.array(outlineSchema)})),
  }),async(c) => {
    const {id:syllabus,subject} = c.req.valid("param");
    const {locale} = c.req.valid("query");
    const db = c.env.DB;
    const source = await db.prepare(`
      SELECT d.title,d.publisher,d.url,d.effective_year,d.verified_on,d.status
      FROM curriculum_source d JOIN syllabus s ON s.id=d.syllabus_id
      JOIN examination e ON e.id=s.exam_id
      WHERE s.id=? AND d.subject_id=? AND d.locale=? AND s.status='published' AND s.demo=0 AND e.id='al' AND e.enabled=1
    `).bind(syllabus,subject,locale).first<z.infer<typeof sourceSchema>>();
    if (!source) throw err(404,"A verified outline is unavailable for this subject and language.");
    const items = await rows<Omit<z.infer<typeof outlineSchema>,"competencies"|"plan_references">>(db,`
      SELECT n.topic_id AS id,v.unit_id,v.unit_title,n.title,n.periods,n.component,n.competency_codes,n.pdf_page
      FROM verified_curriculum_note n JOIN visible_topics v ON v.topic_id=n.topic_id
      WHERE n.syllabus_id=? AND n.subject_id=? AND n.locale=? AND n.kind='outline'
      ORDER BY v.unit_position,v.topic_position,n.id`,syllabus,subject,locale);
    const levels = await rows<Omit<z.infer<typeof levelSchema>,"learning_outcomes"> & {
      topic_id:string;reference_kind:"detail"|"plan";pages_json:string|null; precision:"column"|"table"|null; focus:string|null; notes_json:string;
    }>(db,`
      SELECT c.topic_id,c.code,c.source_code,c.pdf_page,c.reference_kind,map.pages AS pages_json,map.precision,map.focus,
        (SELECT json_group_array(json_object('text', summary,'page',source_page)) FROM (
          SELECT summary,source_page FROM curriculum_outcome_summary os
          WHERE os.topic_id=c.topic_id AND os.component=c.component AND os.code=c.code ORDER BY os.position
        )) AS notes_json
      FROM curriculum_competency c JOIN visible_topics v ON v.topic_id=c.topic_id
      LEFT JOIN curriculum_outcome_map map ON map.topic_id=c.topic_id AND map.component=c.component AND map.code=c.code
      WHERE v.syllabus_id=? AND v.subject_id=? AND v.locale=?
      ORDER BY c.position`,syllabus,subject,locale);
    const mappings = new Map<string,{competencies:z.infer<typeof levelSchema>[];plan_references:z.infer<typeof levelSchema>[]}>();
    for (const {topic_id,reference_kind,pages_json,precision,focus,notes_json,...level} of levels) {
      const entry = mappings.get(topic_id) ?? {competencies:[],plan_references:[]};
      const learning_outcomes = pages_json && precision ? {
        pages:JSON.parse(pages_json) as number[],
        precision,
        focus,
        summaries:JSON.parse(notes_json) as {text:string;page:number}[],
      } : null;
      entry[reference_kind === "plan" ? "plan_references" : "competencies"].push({...level,learning_outcomes});
      mappings.set(topic_id,entry);
    }
    return c.json({source,items:items.map((row) => ({...row,...(mappings.get(row.id) ?? {competencies:[],plan_references:[]})}))},200);
  });
}
