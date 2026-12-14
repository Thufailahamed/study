import { readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { execFileSync } from "node:child_process";
import { z } from "zod";

const identifier = z.string().regex(/^[a-z][a-z0-9-]{0,79}$/);
const label = z.string().trim().min(1).max(200);
const language = z.enum(["en","si","ta"]);
const topic = z.object({id:identifier,title:label,outcomes:z.array(z.object({id:identifier,code:label,statement:label})).max(100)});
const schema = z.object({
  id:identifier,exam:identifier,label,demo:z.boolean().default(false),
  source:z.url({protocol:/^https$/}).optional(),
  effectiveFrom:z.iso.date().optional(),
  effectiveTo:z.iso.date().optional(),
  subjects:z.array(z.object({
    id:identifier,name:label,theme:z.enum(["sage","lilac","blue","peach"]).default("sage"),
    locale:language,units:z.array(z.object({id:identifier,title:label,topics:z.array(topic).max(200)})).max(100),
  })).min(1).max(200),
  streams:z.array(z.object({id:identifier,name:label,subjects:z.array(identifier).min(1).max(200)})).max(50),
}).superRefine((data,context) => {
  if (!data.demo && !data.source) context.addIssue({code:"custom",path:["source"],message:"Provide an authoritative HTTPS syllabus source."});
  if (data.effectiveFrom && data.effectiveTo && data.effectiveTo < data.effectiveFrom) context.addIssue({code:"custom",path:["effectiveTo"],message:"End date must follow the start date."});
  const subjectIds = new Set(data.subjects.map(({id}) => id));
  if (data.streams.some((stream) => stream.subjects.some((id) => !subjectIds.has(id)))) {
    context.addIssue({code:"custom",path:["streams"],message:"Stream references a subject outside this import."});
  }
});

const file = process.argv[2];
if (!file) throw new Error("Pass the absolute path to a curriculum JSON file.");
const data = schema.parse(JSON.parse(readFileSync(resolve(file),"utf8")));
const sql = [];
function literal(value) {
  if (value === undefined || value === null) return "NULL";
  if (typeof value === "number") return String(value);
  return "'" + value.replaceAll("'","''") + "'";
}
function add(table,values,onConflict = "") {
  sql.push(`INSERT INTO ${table} VALUES(${values.map(literal).join(",")})${onConflict};`);
}
add("syllabus",[data.id,data.exam,data.label,data.effectiveFrom,data.effectiveTo,data.source,"draft",Number(data.demo)]);
for (const subject of data.subjects) {
  add("subject",[subject.id,subject.name,subject.theme]," ON CONFLICT(id) DO NOTHING");
  add("syllabus_subject",[data.id,subject.id,subject.locale]);
  for (const [unitIndex,unit] of subject.units.entries()) {
    add("unit",[unit.id,data.id,subject.id,subject.locale,unit.title,unitIndex+1]);
    for (const [topicIndex,entry] of unit.topics.entries()) {
      add("topic",[entry.id,unit.id,null,entry.title,topicIndex+1]);
      for (const outcome of entry.outcomes) add("outcome",[outcome.id,entry.id,outcome.code,outcome.statement]);
    }
  }
}
for (const stream of data.streams) {
  add("stream",[stream.id,data.id,stream.name,1]);
  for (const subject of stream.subjects) add("stream_subject",[stream.id,subject]);
}
if (sql.length > 1000) throw new Error("This local import supports up to 1,000 rows per syllabus snapshot.");
const temp = mkdtempSync(join(tmpdir(),"study-curriculum-"));
try {
  const migration = join(temp,"import.sql");
  writeFileSync(migration,sql.join("\n"),{mode:0o600});
  execFileSync("pnpm",["exec","wrangler","d1","execute","DB","--local","--file",migration,"--json"],{stdio:["ignore","ignore","inherit"]});
  process.stdout.write(`Imported draft syllabus ${data.id}.\n`);
} finally {
  rmSync(temp,{recursive:true,force:true});
}
