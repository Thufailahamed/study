import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { z } from "zod";

const flags = new Set(process.argv.slice(2));
if ([...flags].some((flag) => !["--verify", "--check-only"].includes(flag))) {
  throw new Error("Supported options are --verify and --check-only. Imports are local only.");
}
const content = z.string().trim().min(1).max(1500);
const page = z.number().int().positive();
const item = z.object({
  title:content,page,periods:z.number().int().positive(), component:z.enum(["I","II"]).optional(),
  codes:z.string().regex(/^\d+\.\d+(, \d+\.\d+)*$/).optional(),
});
const code = z.string().regex(/^\d{1,2}(?:\.\d{1,2}){1,2}$/);
const level = z.union([z.tuple([code,page,page,page]),z.tuple([code,page,page,page,code.nullable()])]);
const component = z.enum(["","I","II"]);
const precision = z.enum(["column","table"]);
const outcomeSection = z.union([
  z.tuple([component,code,page,page,precision]),
  z.tuple([component,code,page,page,precision,z.array(page).min(2)]),
]);
const mediumKey = z.enum(["en","si","ta"]);
const subjectKey = z.enum(["biology","chemistry","physics","combined-mathematics"]);
const studyActions = {
  analyse:["Analyse","විශ්ලේෂණය කරන්න","பகுப்பாயுங்கள்"],
  apply:["Apply","යොදන්න","பயன்படுத்துங்கள்"],
  calculate:["Calculate","ගණනය කරන්න","கணியுங்கள்"],
  classify:["Classify","වර්ග කරන්න","வகைப்படுத்துங்கள்"],
  compare:["Compare","සසඳන්න","ஒப்பிடுங்கள்"],
  describe:["Describe","විස්තර කරන්න","விவரியுங்கள்"],
  explain:["Explain","පැහැදිලි කරන්න","விளக்குங்கள்"],
  identify:["Identify","හඳුනා ගන්න","அடையாளம் காணுங்கள்"],
  investigate:["Investigate","විමර්ශනය කරන්න","ஆராயுங்கள்"],
  observe:["Observe","නිරීක්ෂණය කරන්න","அவதானியுங்கள்"],
  predict:["Predict","පුරෝකථනය කරන්න","எதிர்வுகூறுங்கள்"],
};
const outcomeMaps = z.record(mediumKey,z.record(subjectKey,z.object({
  sha256:z.string().regex(/^[0-9a-f]{64}$/),sections:z.array(outcomeSection).min(1),
})));
const outcomeSummaries = z.record(mediumKey,z.record(subjectKey,z.array(z.object({
  component,code,page,summary:content,keywords:content,
})).min(1)));
const readCorpus = (suffix) => JSON.parse(readFileSync(new URL(`../../../infrastructure/curriculum/al-nie-2017.${suffix}.json`,import.meta.url),"utf8"));
const outcomeMap = outcomeMaps.parse(readCorpus("outcome-map"));
const summaries = outcomeSummaries.parse(readCorpus("outcome-summaries"));
const focusRows = z.record(subjectKey,z.array(z.tuple([
  component,code,z.enum(Object.keys(studyActions)),content,
  content.regex(/\p{Script=Sinhala}/u),content.regex(/\p{Script=Tamil}/u),
]))).parse(readCorpus("outcome-focus"));
const practiceItem = (script) => z.string().transform((value) => value.split("~").map((field) => field.trim())).pipe(
  z.tuple([content.regex(script),content.regex(script),content.regex(script)]),
);
const practiceRows = z.record(subjectKey,z.array(z.tuple([
  component,code,practiceItem(/[a-z]/i),practiceItem(/\p{Script=Sinhala}/u),practiceItem(/\p{Script=Tamil}/u),
]))).parse(readCorpus("outcome-practice"));
const practiceBySubject = new Map(Object.entries(practiceRows).map(([subject,entries]) => {
  const practice = new Map();
  for (const [part,level,en,si,ta] of entries) {
    const key = `${part}:${level}`;
    if (practice.has(key)) throw new Error(`Duplicate practice question for ${subject} ${key}.`);
    practice.set(key,{en,si,ta});
  }
  return [subject,practice];
}));
const focusBySubject = new Map(Object.entries(focusRows).map(([subject,entries]) => {
  const focus = new Map();
  for (const [part,level,action,en,si,ta] of entries) {
    const key = `${part}:${level}`;
    if (focus.has(key)) throw new Error(`Duplicate study summary for ${subject} ${key}.`);
    const [actionEn,actionSi,actionTa] = studyActions[action];
    focus.set(key,{en:`${actionEn} · ${en}`,si:`${actionSi} · ${si}`,ta:`${actionTa} · ${ta}`});
  }
  return [subject,focus];
}));
const subject = z.object({
  id:subjectKey,title:content,
  file:z.string().regex(/^[est]ALSyl%20(?:Biology|Chemistry|Physics|ComMaths)\.pdf$/),
  draft:z.boolean(),
  competencies:z.array(level).min(1),
  sha256:z.string().regex(/^[0-9a-f]{64}$/),
  groups:z.array(z.object({title:content,topics:z.array(item).min(1)})).min(1),
  concepts:z.array(z.object({group:page,topic:page,page,title:content,summary:content,keywords:content})),
});
const schema = z.object({
  id:z.literal("al-nie-2017"),label:content,effectiveYear:z.literal(2017),verifiedOn:z.iso.date(),
  locale:mediumKey, subjects:z.array(subject).length(4),
});
const prefixes = { en:"e",si:"s",ta:"t" };
const manifests = Object.keys(prefixes).map((locale) => {
  const manifest = schema.parse(readCorpus(locale));
  if (manifest.locale !== locale) throw new Error("The manifest locale must match its filename.");
  return manifest;
});
const base = "https://nie.lk/pdffiles/tg/";
const filenames = {biology:"Biology",chemistry:"Chemistry",physics:"Physics","combined-mathematics":"ComMaths"};
const expectedCompetencies = {biology:96,chemistry:69,physics:62,"combined-mathematics":144};
const corpusName = /^al-physics-en-202[0-6](?:-(?:new|old))?$/;
const scan = z.object({
  url:z.string().regex(/^\/papers\/al-physics-en-202[0-6](?:-(?:new|old))?\/(?:i|ii)-\d{2}[ab]?-\d{2}(?:-(?:figure|choice)-\d+)?\.webp$/),
  page,
});
const transcription = z.object({
  paragraphs:z.array(content).min(1),
  figures:z.array(scan.extend({alt:content,afterParagraph:z.number().int().nonnegative().optional()})).optional(),
  choices:z.array(z.object({text:content,figure:scan.optional()})).length(5).optional(),
});
const paperCorpusSchema = z.object({
  sourceSha256:z.string().regex(/^[0-9a-f]{64}$/),
  sourcePages:page,
  papers:z.array(z.object({
    id:z.string(),title:content,minutes:z.number().int().positive(),
    paper:z.object({
      publisher:content,code:content,instructions:content,written:z.boolean(),readingMinutes:z.number().int().min(0),
      markingSource:z.url().optional(),
      items:z.array(z.object({
        number:z.number().int().positive(),section:z.enum(["A","B"]).optional(),diagrams:z.array(scan),
        accepted:z.array(z.number().int().min(0).max(4)).min(1).max(5).optional(),
        explanation:z.string().trim().min(1).max(16000).optional(),
        transcription:transcription.optional(),
        alternatives:z.array(z.object({
          label:z.enum(["A","B"]),diagrams:z.array(scan).min(1),transcription:transcription.optional(),explanation:z.string().trim().min(1).max(16000).optional(),
        })).length(2).optional(),
      })),
    }),
  })).min(1).max(2),
});
const archive = new URL("../../../infrastructure/exam-archive/",import.meta.url);
const assessmentSuffix = ".assessment.json";
const physicsPapers = readdirSync(archive)
  .filter(file => file.endsWith(assessmentSuffix) && corpusName.test(file.slice(0,-assessmentSuffix.length)))
  .flatMap(file => {
    const name = file.slice(0,-assessmentSuffix.length);
    const {sourcePages,papers} = paperCorpusSchema.parse(JSON.parse(readFileSync(new URL(file,archive),"utf8")));
    const byPart = new Map(papers.map(entry => [entry.id,entry]));
    if (papers.some(({id}) => id !== `${name}-i` && id !== `${name}-ii`) || !byPart.has(`${name}-i`)) {
      throw new Error(`Expected Paper I, and optionally Paper II, in ${file}.`);
    }
    for (const part of ["i","ii"]) {
      const id = `${name}-${part}`;
      const paper = byPart.get(id)?.paper;
      const written = part === "ii";
      // Paper II may follow later: a year can be published with Paper I alone.
      if (written && !paper) continue;
      if (!paper || paper.written !== written || paper.items.length !== (written ? 10 : 50)) {
        throw new Error(`Incomplete question set for ${id}.`);
      }
      for (const [index,item] of paper.items.entries()) {
        const expectedSection = written ? index < 4 ? "A" : "B" : undefined;
        const alternatives = item.alternatives;
        // A Paper I item may omit accepted when the marking scan is ambiguous; the app then saves the answer for review.
        if (item.number !== index+1 || item.section !== expectedSection || (written && item.accepted) ||
          (item.accepted && new Set(item.accepted).size !== item.accepted.length) ||
          (alternatives ? expectedSection !== "B" || item.diagrams.length || item.transcription ||
            alternatives.map(({label}) => label).join() !== "A,B" : !item.diagrams.length)) {
          throw new Error(`Invalid question ${item.number} for ${id}.`);
        }
        const entries = alternatives ?? [item];
        for (const entry of entries) {
          const transcript = entry.transcription;
          if (!transcript || Boolean(transcript.choices) === written ||
            transcript.figures?.some(figure => (figure.afterParagraph ?? 0) >= transcript.paragraphs.length)) {
            throw new Error(`Incomplete transcription for question ${item.number} in ${id}.`);
          }
          const figures = transcript.figures ?? [];
          const choiceFigures = transcript.choices?.flatMap(({figure}) => figure ? [figure] : []) ?? [];
          const questionStem = `${part}-${String(item.number).padStart(2,"0")}${"label" in entry ? entry.label.toLowerCase() : ""}-`;
          for (const {url,page} of [...entry.diagrams,...figures,...choiceFigures]) {
            const pageStem = String(page).padStart(2,"0");
            if (page > sourcePages || !url.startsWith(`/papers/${name}/${questionStem}${pageStem}`) ||
              !entry.diagrams.some(scan => scan.page === page) || !existsSync(new URL(`../../web/public${url}`,import.meta.url))) {
              throw new Error(`Invalid source page or missing extraction ${url}.`);
            }
          }
        }
      }
    }
    return papers;
  });
if (!physicsPapers.length) throw new Error("Expected at least one complete English Physics exam.");

const fingerprint = z.string().regex(/^[0-9a-f]{64}$/);
const coordinate = z.number().min(0).max(1);
const crop = z.object({page,box:z.tuple([coordinate,coordinate,coordinate,coordinate])});
const chemistryCorpusSchema = z.object({
  sourcePages:page,markingPages:page,markingSha256:fingerprint,
  papers:z.array(z.object({
    id:z.string(),title:content,minutes:page,
    paper:z.object({
      publisher:content,code:content,instructions:content,written:z.boolean(),readingMinutes:z.number().int().nonnegative(),
      markingSource:z.url(),markingNote:content,
      pdfSource:z.object({sha256:fingerprint,citation:z.url(),periodicTablePage:page.optional(),periodicTableUrl:z.url().optional()}),
      essayLimits:z.object({B:page,C:page}).optional(),
      choiceGroups:z.array(z.object({from:page,through:page,labels:z.array(content).length(5)})).optional(),
      items:z.array(z.object({
        number:page,diagrams:z.array(z.never()).length(0),section:z.enum(["A","B","C"]).optional(),
        regions:z.array(crop).min(1),choiceRegions:z.array(crop).length(5).optional(),
        accepted:z.array(z.number().int().min(0).max(4)).min(1).max(5).optional(),
        solutionPage:page.optional(),amendmentPage:page.optional(),markingAttachmentPage:page.optional(),
        answerParts:z.array(z.tuple([content,z.array(content)])).min(1).optional(),
      })),
    }),
  })).length(2),
});
const chemistryPapers = [2020,2021,2022,2023,2024,2025,2026].flatMap(year => {
  const chemistryCorpus = chemistryCorpusSchema.parse(JSON.parse(readFileSync(new URL(`al-chemistry-en-${year}.assessment.json`,archive),"utf8")));
  const [chemistryI,chemistryII] = chemistryCorpus.papers;
  const firstPeriodicTable = chemistryI.paper.pdfSource.periodicTablePage;
  const secondPeriodicTable = chemistryII.paper.pdfSource.periodicTablePage;
  const firstWrittenPage = chemistryII.paper.items[0]?.regions[0].page;
  const codeYear = year >= 2021 && year <= 2023 ? `${year}(${year+1})` : year;
  for (const [index,{id,minutes,paper}] of chemistryCorpus.papers.entries()) {
    const written = index === 1;
    const part = written ? "II" : "I";
    const expectedCode = year === 2020 ? `AL/2020/02-E-${part}(NEW)` : `AL/${codeYear}/02/E-${part}`;
    if (id !== `al-chemistry-en-${year}-${part.toLowerCase()}` || paper.written !== written ||
      paper.code !== expectedCode ||
      minutes !== (written ? 180 : 120) || paper.readingMinutes !== (written ? 10 : 0) ||
      paper.items.length !== (written ? 10 : 50) || !firstWrittenPage ||
      (firstPeriodicTable !== undefined && firstPeriodicTable >= firstWrittenPage && firstPeriodicTable !== secondPeriodicTable) ||
      (paper.pdfSource.periodicTablePage ?? 0) > chemistryCorpus.sourcePages ||
      (Boolean(paper.pdfSource.periodicTablePage) === Boolean(paper.pdfSource.periodicTableUrl)) ||
      paper.pdfSource.sha256 !== chemistryI.paper.pdfSource.sha256 || paper.pdfSource.citation !== chemistryI.paper.pdfSource.citation ||
      (written ? paper.essayLimits?.B !== 2 || paper.essayLimits.C !== 2 || paper.choiceGroups
        : paper.essayLimits || paper.choiceGroups?.map(group => `${group.from}-${group.through}`).join() !== "31-40,41-50")) {
      throw new Error(`Invalid structure for ${id}.`);
    }
    for (const [position,item] of paper.items.entries()) {
      const section = written ? position < 4 ? "A" : position < 7 ? "B" : "C" : undefined;
      const leaves = item.answerParts?.flatMap(([label,subLabels]) =>
        subLabels.length ? subLabels.map(sub => `(${label})(${sub})`) : [`(${label})`]);
      const supportingPages = [item.amendmentPage,item.markingAttachmentPage].filter(page => page !== undefined);
      if (item.number !== position+1 || item.section !== section ||
        (written ? item.accepted || !item.solutionPage || item.solutionPage > chemistryCorpus.markingPages ||
          supportingPages.some(page => page <= item.solutionPage || page > chemistryCorpus.markingPages) ||
          !leaves || new Set(leaves).size !== leaves.length
          : item.solutionPage || supportingPages.length || item.answerParts || !item.accepted || new Set(item.accepted).size !== item.accepted.length) ||
        (Boolean(item.choiceRegions) !== (!written && position < 30)) ||
        item.choiceRegions?.some(({page,box:[left,top,right,bottom]}) =>
          page !== item.regions[0].page || left >= right || top >= bottom) ||
        item.regions.some(({page,box:[left,top,right,bottom]},i) =>
          left >= right || top >= bottom || (written ? page < firstWrittenPage : page >= firstWrittenPage) ||
          (paper.pdfSource.periodicTablePage !== undefined && page >= paper.pdfSource.periodicTablePage) ||
          page > chemistryCorpus.sourcePages || page !== item.regions[0].page+i)) {
        throw new Error(`Invalid question ${item.number} in ${id}.`);
      }
    }
  }
  if (flags.has("--verify")) {
    for (const [url,expected] of [[chemistryI.paper.pdfSource.citation,chemistryI.paper.pdfSource.sha256],
      [chemistryII.paper.markingSource.split("#")[0],chemistryCorpus.markingSha256]]) {
      const pdf = execFileSync("curl",["--fail","--silent","--show-error","--proto","=https","--max-time","45",url],{maxBuffer:20*1024*1024});
      if (createHash("sha256").update(pdf).digest("hex") !== expected || !pdf.subarray(0,4).equals(Buffer.from("%PDF"))) {
        throw new Error(`${year} English Chemistry source changed: ${url}.`);
      }
    }
    console.log(`Verified the ${year} English Chemistry paper and marking scan fingerprints.`);
  }
  return chemistryCorpus.papers;
});

for (const manifest of manifests) {
  if (new Set(manifest.subjects.map(({id}) => id)).size !== 4) throw new Error("Each priority subject must appear once.");
  for (const item of manifest.subjects) {
    if (item.file !== `${prefixes[manifest.locale]}ALSyl%20${filenames[item.id]}.pdf`) throw new Error(`Source file mismatch for ${item.id}.`);
    for (const concept of item.concepts) {
      if (!item.groups[concept.group-1]?.topics[concept.topic-1]) throw new Error(`Concept has no outline topic in ${item.id}.`);
    }
    const keys = new Map();
    for (const [level,pdfPage,group,topic] of item.competencies) {
      const target = item.groups[group-1]?.topics[topic-1];
      if (!target) throw new Error(`Unknown outline topic for ${level} in ${item.id}.`);
      const key = `${target.component ?? ""}:${level}`;
      if (keys.has(key)) throw new Error(`Duplicate competency ${key} in ${item.id}.`);
      keys.set(key,pdfPage);
    }
    if (keys.size !== expectedCompetencies[item.id]) throw new Error(`Incomplete competency map for ${item.id}.`);
    const map = outcomeMap[manifest.locale][item.id];
    const sections = new Map();
    if (map.sha256 !== item.sha256) throw new Error(`Outcome map source mismatch for ${item.id} (${manifest.locale}).`);
    for (const [component,code,first,last,,pages] of map.sections) {
      const key = `${component}:${code}`;
      if (!keys.has(key) || sections.has(key) || first !== keys.get(key) || last < first || last - first > 12) {
        throw new Error(`Invalid outcome section ${key} in ${item.id} (${manifest.locale}).`);
      }
      if (pages && (pages[0] !== first || pages.at(-1) !== last || pages.some((page,index) => index > 0 && page <= pages[index-1]))) {
        throw new Error(`Invalid page list for outcome ${key}.`);
      }
      sections.set(key,pages ?? Array.from({length:last-first+1},(_,index) => first+index));
    }
    if (sections.size !== keys.size) throw new Error(`Incomplete outcome map for ${item.id} (${manifest.locale}).`);
    const focus = focusBySubject.get(item.id);
    if (focus.size !== sections.size || [...sections.keys()].some((key) => !focus.has(key))) {
      throw new Error(`Study summaries do not match the outcome map for ${item.id} (${manifest.locale}).`);
    }
    const practice = practiceBySubject.get(item.id);
    if (practice.size !== sections.size || [...sections.keys()].some((key) => !practice.has(key))) {
      throw new Error(`Practice questions do not match the outcome map for ${item.id} (${manifest.locale}).`);
    }
    for (const note of summaries[manifest.locale][item.id]) {
      if (!sections.get(`${note.component}:${note.code}`)?.includes(note.page)) throw new Error(`Outcome summary page outside mapped section for ${item.id} ${note.code}.`);
    }
    if (flags.has("--verify")) {
      const pdf = execFileSync("curl",["--fail","--silent","--show-error","--proto","=https","--max-time","45",base+item.file],{maxBuffer:20*1024*1024});
      const hash = createHash("sha256").update(pdf).digest("hex");
      if (hash !== item.sha256 || !pdf.subarray(0,4).equals(Buffer.from("%PDF"))) throw new Error(`Official source changed for ${item.id} in ${manifest.locale}. Review it before importing.`);
      console.log(`Verified official PDF fingerprint for ${item.id} (${manifest.locale}).`);
    }
  }
  console.log(`Validated ${manifest.locale}: ${manifest.subjects.reduce((count,item) => count + item.competencies.length,0)} competency and outcome section mappings.`);
}

function topicPrefix(manifest,item,group) {
  const medium = manifest.locale === "en" ? "" : `-${manifest.locale}`;
  return `${manifest.id}-${item.id}${medium}-${group}`;
}

function topicNote(locale,title,slot,count) {
  if (locale === "si") return `${slot} යටතේ ${title} සඳහා ඉගැන්වීම් කාලච්ඡේද ${count} ක් දක්වා ඇත.`;
  if (locale === "ta") return `${slot} பகுதியில் ${title} என்பதற்கு ${count} பாடவேளைகள் ஒதுக்கப்பட்டுள்ளன.`;
  return `The 2017 NIE outline lists ${title} under ${slot}, with ${count} teaching periods.`;
}

if (!flags.has("--check-only")) {
  const sql = [];
  function literal(value) {
    if (value === undefined || value === null) return "NULL";
    if (typeof value === "number") return String(value);
    return "'" + value.replaceAll("'","''") + "'";
  }
  function insert(table,columns,values,conflict = "DO NOTHING") {
    sql.push(`INSERT INTO ${table}(${columns}) VALUES(${values.map(literal).join(",")}) ON CONFLICT ${conflict};`);
  }
  insert("country","id,name",["lk","Sri Lanka"]);
  insert("board","id,country_id,name",["doe-lk","lk","Department of Examinations, Sri Lanka"]);
  insert("qualification","id,board_id,name",["gce","doe-lk","General Certificate of Education"]);
  insert("examination","id,qualification_id,name,enabled",["al","gce","G.C.E. Advanced Level",1]);
  insert("examination","id,qualification_id,name,enabled",["ol","gce","G.C.E. Ordinary Level",0]);
  const edition = manifests[0];
  insert("syllabus","id,exam_id,label,source_url,status,demo",[edition.id,"al",edition.label,"https://nie.lk/selesyll","draft",0]);
  const theme = {biology:"sage",chemistry:"lilac",physics:"blue","combined-mathematics":"peach"};
  for (const manifest of manifests) for (const item of manifest.subjects) {
    const { locale } = manifest;
    insert("subject","id,name,theme",[item.id,item.title,theme[item.id]]);
    insert("syllabus_subject","syllabus_id,subject_id,locale",[manifest.id,item.id,locale]);
    insert("curriculum_source","syllabus_id,subject_id,locale,title,publisher,url,sha256,effective_year,verified_on,status",
      [manifest.id,item.id,locale,locale === "en" ? `${item.title} syllabus` : item.title,"National Institute of Education, Sri Lanka",base+item.file,item.sha256,manifest.effectiveYear,manifest.verifiedOn,item.draft ? "draft" : "edition"]);
    for (const [g,group] of item.groups.entries()) {
      const prefix = topicPrefix(manifest,item,g+1);
      const term = item.id === "combined-mathematics";
      if (term) insert("unit","id,syllabus_id,subject_id,locale,title,position",[prefix,manifest.id,item.id,locale,group.title,g+1]);
      for (const [t,entry] of group.topics.entries()) {
        const topicId = `${prefix}-${t+1}`;
        const unitId = term ? prefix : `${topicId}-unit`;
        if (!term) insert("unit","id,syllabus_id,subject_id,locale,title,position",[unitId,manifest.id,item.id,locale,entry.title,t+1]);
        insert("topic","id,unit_id,title,position",[topicId,unitId,entry.title,term ? t+1 : 1]);
        const unit = locale === "si" ? "ඒකකය" : locale === "ta" ? "அலகு" : "Unit";
        const slot = term ? `${group.title}, ${item.title} ${entry.component}` : `${unit} ${t+1}`;
        const summary = topicNote(locale,entry.title,slot,entry.periods);
        insert("curriculum_note","id,topic_id,title,summary,keywords,pdf_page,periods,component,competency_codes,kind",
          [`${topicId}-outline`,topicId,entry.title,summary,`${slot} ${entry.codes ?? ""}`,entry.page,entry.periods,entry.component,entry.codes,"outline"]);
      }
    }
    for (const [index,note] of item.concepts.entries()) {
      const topicId = `${topicPrefix(manifest,item,note.group)}-${note.topic}`;
      insert("curriculum_note","id,topic_id,title,summary,keywords,pdf_page,kind",
        [`${topicId}-concept-${index+1}`,topicId,note.title,note.summary,note.keywords,note.page,"concept"]);
    }
    const mapped = new Map();
    const sectionEdit = new Map(outcomeMap[locale][item.id].sections.map((row) => [`${row[0]}:${row[1]}`,row]));
    const focus = focusBySubject.get(item.id);
    const practice = practiceBySubject.get(item.id);
    for (const [index,[code,pdfPage,group,topic,printed]] of item.competencies.entries()) {
      const component = item.groups[group-1].topics[topic-1].component ?? "";
      const topicId = `${topicPrefix(manifest,item,group)}-${topic}`;
      const key = `${component}:${code}`;
      mapped.set(key,topicId);
      insert("curriculum_competency","topic_id,code,source_code,component,pdf_page,position",
        [topicId,code,printed === undefined ? code : printed,component,pdfPage,index+1],
        "(topic_id,component,code) DO UPDATE SET source_code=excluded.source_code,pdf_page=excluded.pdf_page,position=excluded.position,reference_kind=excluded.reference_kind");
    }
    for (const [key,topicId] of mapped) {
      const [component,code,start,end,precision,explicitPages] = sectionEdit.get(key);
      const pages = explicitPages ?? Array.from({length:end-start+1},(_,index) => start+index);
      insert("curriculum_outcome_map","topic_id,component,code,start_page,end_page,precision,pages,focus",
        [topicId,component,code,start,end,precision,JSON.stringify(pages),focus.get(key)[locale]],
        "(topic_id,component,code) DO UPDATE SET start_page=excluded.start_page,end_page=excluded.end_page,precision=excluded.precision,pages=excluded.pages,focus=excluded.focus");
      insert("curriculum_outcome_practice","topic_id,component,code,prompt,reasoning,conclusion",
        [topicId,component,code,...practice.get(key)[locale]],
        "(topic_id,component,code) DO UPDATE SET prompt=excluded.prompt,reasoning=excluded.reasoning,conclusion=excluded.conclusion");
    }
    const notePositions = new Map();
    for (const {component,code,page,summary,keywords} of summaries[locale][item.id]) {
      const key = `${component}:${code}`;
      const position = (notePositions.get(key) ?? 0)+1;
      notePositions.set(key,position);
      insert("curriculum_outcome_summary","topic_id,component,code,position,summary,keywords,source_page",
        [mapped.get(key),component,code,position,summary,keywords,page],
        "(topic_id,component,code,position) DO UPDATE SET summary=excluded.summary,keywords=excluded.keywords,source_page=excluded.source_page");
    }
    const references = [];
    for (const [g,group] of item.groups.entries()) {
      for (const [t,topic] of group.topics.entries()) {
        for (const planCode of topic.codes?.split(", ") ?? []) {
          if (!mapped.has(`${topic.component}:${planCode}`)) {
            references.push([`${topicPrefix(manifest,item,g+1)}-${t+1}`,planCode,topic.component,topic.page]);
          }
        }
      }
    }
    if (item.id === "chemistry") {
      const planPage = {en:8,si:7,ta:13}[locale];
      references.push([`${topicPrefix(manifest,item,1)}-14`,"14.8","",planPage]);
    }
    for (const [index,[topicId,code,component,pdfPage]] of references.entries()) {
      insert("curriculum_competency","topic_id,code,source_code,component,pdf_page,position,reference_kind",
        [topicId,code,code,component,pdfPage,item.competencies.length+index+1,"plan"]);
    }
  }
  sql.push(`UPDATE syllabus SET status='published' WHERE id=${literal(edition.id)} AND exam_id='al' AND status='draft'
    AND (SELECT COUNT(*) FROM curriculum_source WHERE syllabus_id=syllabus.id)=12;`);
  for (const {id,title,minutes,paper} of [...physicsPapers,...chemistryPapers]) {
    insert("assessment","id,syllabus_id,locale,title,minutes,status,paper",
      [id,edition.id,"en",title,minutes,"published",JSON.stringify(paper)],
      "(id) DO UPDATE SET title=excluded.title,minutes=excluded.minutes,paper=excluded.paper");
  }
  const folder = mkdtempSync(join(tmpdir(),"luma-verified-al-"));
  try {
    const file = join(folder,"import.sql");
    writeFileSync(file,sql.join("\n"),{mode:0o600});
    execFileSync("pnpm",["exec","wrangler","d1","execute","DB","--local","--file",file,"--json"],{stdio:["ignore","ignore","inherit"]});
    console.log(`Imported ${edition.label} into the local A/L syllabus explorer.`);
  } finally {
    rmSync(folder,{force:true,recursive:true});
  }
}
