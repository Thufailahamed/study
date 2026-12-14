import { createRoute,z } from "@hono/zod-openapi";
import { rows } from "./catalogue";
import { type Api,err,id,params,response,student } from "./http";

const resourceSchema = z.object({
  id,title:z.string(),kind:z.string(),owner:z.string(),license:z.string(),source_url:z.string(),
  subject:z.string(),access:z.enum(["public","registered"]),
});
const videoSchema = z.object({id,title:z.string(),duration_seconds:z.number(),transcript:z.string().nullable()});

const mediaSubjects = `JOIN lesson l ON l.id=m.lesson_id AND l.status='published'
  JOIN visible_topics v ON v.topic_id=l.topic_id JOIN subject s ON s.id=v.subject_id`;
const published = "(m.expires_at IS NULL OR date(m.expires_at)>=date('now')) AND m.status='published'";

export function registerMedia(api:Api) {
  api.openapi(createRoute({method:"get",path:"/resources",
    request:{query:z.object({q:z.string().trim().max(100).optional(),after:id.optional()})},
    responses:response(z.object({items:z.array(resourceSchema),next:id.nullable()})),
  }),async(c) => {
    const {q,after} = c.req.valid("query");
    const pattern = `%${(q ?? "").replace(/[!%_]/g,"!$&")}%`;
    const items = await rows<z.infer<typeof resourceSchema>>(c.env.DB,`
      SELECT m.id,m.title,m.kind,m.owner,m.license,m.source_url,m.access,s.name AS subject FROM resource m ${mediaSubjects}
      WHERE ${published} AND m.id>? AND (m.title LIKE ? ESCAPE '!' OR s.name LIKE ? ESCAPE '!') ORDER BY m.id LIMIT 21`,
      after ?? "",pattern,pattern);
    return c.json({items:items.slice(0,20),next:items.length>20?items[19].id:null},200);
  });

  api.openapi(createRoute({method:"get",path:"/resources/{id}/file",request:{params},
    responses:{200:{description:"Authorized document stream.",content:{"application/pdf":{schema:z.string().openapi({format:"binary"})},
      "text/plain":{schema:z.string()}}}},
  }),async(c) => {
    const resource = await c.env.DB.prepare(`
      SELECT m.object_key,m.content_type,m.access FROM resource m ${mediaSubjects} WHERE m.id=? AND ${published}`)
      .bind(c.req.valid("param").id).first<{object_key:string|null;content_type:string|null;access:string}>();
    if (!resource?.object_key || !resource.content_type || !["application/pdf","text/plain"].includes(resource.content_type)) throw err(404,"Resource file not found.");
    if (resource.access !== "public") await student(c.env,c.req.raw.headers);
    if (!c.env.RESOURCES) throw err(503,"Document storage is unavailable.");
    const file = await c.env.RESOURCES.get(resource.object_key);
    if (!file) throw err(404,"Resource file not found.");
    return new Response(file.body,{headers:{
      "Content-Type":resource.content_type === "text/plain" ? "text/plain; charset=utf-8" : resource.content_type,
      "Content-Disposition":"inline","Content-Security-Policy":"sandbox","X-Content-Type-Options":"nosniff",
    }});
  });

  api.openapi(createRoute({method:"get",path:"/lessons/{id}/videos",security:[{cookie:[]}],request:{params},
    responses:response(z.object({items:z.array(videoSchema)})),
  }),async(c) => {
    await student(c.env,c.req.raw.headers);
    const items = await rows<z.infer<typeof videoSchema>>(c.env.DB,`
      SELECT m.id,m.title,m.duration_seconds,m.transcript FROM video m ${mediaSubjects}
      WHERE m.lesson_id=? AND ${published} ORDER BY m.id LIMIT 30`,c.req.valid("param").id);
    return c.json({items},200);
  });

  api.openapi(createRoute({method:"post",path:"/videos/{id}/playback",security:[{cookie:[]}],request:{params},
    responses:response(z.object({embed:z.url()})),
  }),async(c) => {
    await student(c.env,c.req.raw.headers);
    const record = await c.env.DB.prepare(`SELECT m.provider_id FROM video m ${mediaSubjects}
      WHERE m.id=? AND ${published}`).bind(c.req.valid("param").id).first<{provider_id:string}>();
    if (!record) throw err(404,"Video not found.");
    if (!c.env.STREAM || !c.env.STREAM_CUSTOMER || !/^[a-z0-9]+$/.test(c.env.STREAM_CUSTOMER)) throw err(503,"Video playback is unavailable.");
    const token = await c.env.STREAM.video(record.provider_id)
      .generateToken({expiresAt:Math.floor(Date.now()/1000)+1800,downloadable:false});
    if (!/^[A-Za-z0-9_.-]+$/.test(token)) throw err(503,"Video playback could not be authorized.");
    const embed = `https://customer-${c.env.STREAM_CUSTOMER}.cloudflarestream.com/${token}/iframe`;
    return c.json({embed},200);
  });
}
