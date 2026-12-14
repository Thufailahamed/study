import { createRoute, z } from "@hono/zod-openapi";
import { streamSSE } from "hono/streaming";
import { generateGroundedAnswer, wantsOutline, type Source } from "@study/ai";
import { findCompetencies, findNotes, findOutcomePractice, findOutcomeSources, wantsLearningOutcomes } from "./tutor-sources";
import { type Api, type Env, body, err, id, locale, response, student } from "./http";

const noSource = {
  en:"The verified notes do not cover this question. Try a more specific term or open the official syllabus.",
  si:"මෙම ප්‍රශ්නය සත්‍යාපිත සටහන්වල ආවරණය නොවේ. වඩාත් නිශ්චිත පදයක් යොදන්න හෝ නිල විෂය නිර්දේශය බලන්න.",
  ta:"சரிபார்க்கப்பட்ட குறிப்புகளில் இந்தக் கேள்விக்கான தகவல் இல்லை. இன்னும் குறிப்பான சொல்லைப் பயன்படுத்துங்கள் அல்லது அதிகாரப்பூர்வ பாடத்திட்டத்தைப் பாருங்கள்.",
};
const cite = ({id,title,url}:Source) => ({id,title,url});

function liveConfigured(env: Env) {
  const budget = Number(env.AI_DAILY_BUDGET);
  return Boolean(env.AI && env.AI_MODEL && env.AI_GATEWAY && Number.isInteger(budget) && budget > 0);
}

export function registerTutor(api: Api) {
  api.openapi(createRoute({
    method:"get",path:"/ai/practice/{topic}/{code}",security:[{cookie:[]}],
    request:{
      params:z.object({topic:id,code:z.string().regex(/^\d{1,2}(?:\.\d{1,2}){1,2}$/)}),
      query:z.object({subject:id,syllabus:id,locale}),
    },
    responses:response(z.object({
      prompt:z.string(),steps:z.array(z.string()),
      citation:z.object({title:z.string(),url:z.url(),pages:z.array(z.number()),draft:z.boolean()}),
    })),
  }),async(c) => {
    await student(c.env,c.req.raw.headers);
    const exercise = await findOutcomePractice(c.env.DB,{...c.req.valid("query"),...c.req.valid("param")});
    if (!exercise) throw err(404,"No practice question is available for this competency and medium.");
    return c.json(exercise,200);
  });

  api.openapi(createRoute({method:"get",path:"/ai/status",responses:response(z.object({
    enabled:z.boolean(),mode:z.enum(["sources","generated"]),
  }))}),async(c) => {
    const hasCorpus = await c.env.DB.prepare("SELECT 1 FROM verified_curriculum_note LIMIT 1").first();
    return c.json({enabled:Boolean(hasCorpus),mode:liveConfigured(c.env) ? "generated" as const : "sources" as const},200);
  });

  api.openapi(createRoute({method:"post",path:"/ai/tutor",security:[{cookie:[]}],
    request:{body:body(z.object({subject:id,syllabus:id,topic:id.optional(),locale,question:z.string().trim().min(3).max(800),
      mode:z.enum(["simple","socratic","revision"])}))},
    responses:{200:{description:"Server-sent status, answer, citations and terminal events.",content:{"text/event-stream":{schema:z.string()}}}},
  }),async(c) => {
    const user = await student(c.env,c.req.raw.headers);
    const {AI,AI_MODEL,AI_GATEWAY,AI_DAILY_BUDGET,DB} = c.env;
    const input = c.req.valid("json");
    const outcomeQuestion = wantsLearningOutcomes(input.question);
    const competencySources = await findCompetencies(DB,input,input.question,outcomeQuestion);
    const notes = competencySources || outcomeQuestion ? [] : await findNotes(DB,input,input.question);
    const fallbackToOutcomes = !competencySources && !outcomeQuestion && !notes.length && !wantsOutline(input.question);
    const sources = competencySources ?? (outcomeQuestion || fallbackToOutcomes
      ? await findOutcomeSources(DB,input,input.question,fallbackToOutcomes)
      : notes);
    const outcomeEvidence = outcomeQuestion || fallbackToOutcomes;
    if (!sources.length) return streamSSE(c,(stream) => stream.writeSSE({
      event:"answer",data:JSON.stringify({answer:noSource[input.locale],citations:[],kind:"abstained"}),
    }));
    const sourceResult = {
      answer:sources.map(({text},i) => `[${i+1}] ${text}`).join("\n\n"),
      citations:sources.map(cite),
      kind:"sources",
      evidence:outcomeEvidence ? "learning-outcomes" : "reference",
    };
    if (outcomeEvidence || competencySources || sources.some(({draft}) => draft) || !liveConfigured(c.env) || !AI || !AI_MODEL || !AI_GATEWAY) return streamSSE(c,(stream) => stream.writeSSE({
      event:"answer",data:JSON.stringify(sourceResult),
    }));

    const day = new Date().toISOString().slice(0,10);
    const reservation = await DB.prepare(`INSERT INTO ai_usage(id,user_id,day)
      SELECT ?,?,? WHERE (SELECT COUNT(*) FROM ai_usage WHERE day=?)<?
      AND (SELECT COUNT(*) FROM ai_usage WHERE day=? AND user_id=?)<10`)
      .bind(crypto.randomUUID(),user.id,day,day,Number(AI_DAILY_BUDGET),day,user.id).run();
    if (!reservation.meta.changes) return streamSSE(c,(stream) => stream.writeSSE({
      event:"answer",data:JSON.stringify(sourceResult),
    }));
    return streamSSE(c,async (stream) => {
      await stream.writeSSE({event:"status",data:"Reviewing verified syllabus notes"});
      let result: Awaited<ReturnType<typeof generateGroundedAnswer>> = null;
      try {
        result = await generateGroundedAnswer({provider:AI,model:AI_MODEL,gateway:AI_GATEWAY,
          sources,question:input.question,language:input.locale,mode:input.mode});
      } catch {
        // Return verified notes when inference fails. No student question or provider payload is logged.
      }
      await stream.writeSSE({event:"answer",data:JSON.stringify(result ? {...result,kind:"generated"} : sourceResult)});
    });
  });
}
