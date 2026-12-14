import { ftsQuery, searchTerms, wantsOutline, type Source } from "@study/ai";
import { rows } from "./catalogue";

type Medium = "en" | "si" | "ta";
type Scope = {subject:string;syllabus:string;locale:Medium;topic?:string};
type ScopedSource = Source & {draft:boolean};
type Entry = {
  id:string;title:string;document_title:string;url:string;pdf_page:number;
  summary:string;keywords:string;status:"edition"|"draft"; pages?:number[];
};

const localeCopy = {
  en: { competency:"Competency", pdf:"PDF p.", draft:"NIE draft", outcomes:"Learning outcomes", paraphrases:"Selected outcome summaries", plan:"Listed in the proposed term plan only.", printed:"Printed as", unnumbered:"Unnumbered row in this PDF; code aligned to the corresponding NIE edition." },
  si: { competency:"නිපුණතා මට්ටම", pdf:"PDF පිටුව", draft:"NIE කෙටුම්පත", outcomes:"ඉගෙනුම් ඵල", paraphrases:"තෝරාගත් ඉගෙනුම් ඵල සාරාංශ", plan:"යෝජිත වාර සැලැස්මේ පමණක් දක්වා ඇත.", printed:"මුද්‍රිත අංකය", unnumbered:"මෙම PDF පේළියට අංකයක් දක්වා නොමැත. අංකය අනුරූප NIE සංස්කරණයෙන් සසඳා ඇත." },
  ta: { competency:"தேர்ச்சி மட்டம்", pdf:"PDF பக்கம்", draft:"NIE வரைவு", outcomes:"கற்றல் பேறுகள்", paraphrases:"தேர்ந்தெடுத்த கற்றல் பேறுகளின் சுருக்கம்", plan:"முன்மொழியப்பட்ட தவணைத் திட்டத்தில் மட்டும் குறிப்பிடப்பட்டுள்ளது.", printed:"அச்சிடப்பட்ட குறியீடு", unnumbered:"இந்த PDF வரியில் குறியீடு இல்லை. ஒத்த NIE பதிப்புடன் குறியீடு பொருத்தப்பட்டுள்ளது." },
};

function cited(entry:Entry,locale:Medium):ScopedSource | null {
  const url = new URL(entry.url);
  if (url.protocol !== "https:" || url.hostname !== "nie.lk") return null;
  url.hash = `page=${entry.pdf_page}`;
  const copy = localeCopy[locale];
  const pageLabel = entry.pages?.length ? entry.pages.join(", ") : entry.pdf_page;
  const title = `${entry.document_title} · ${copy.pdf} ${pageLabel}${entry.status === "draft" ? ` · ${copy.draft}` : ""}`;
  return {id:entry.id,title,url:url.href,text:entry.summary,draft:entry.status === "draft"};
}

export async function findOutcomePractice(db:D1Database,scope:Scope & {topic:string;code:string}) {
  const row = await db.prepare(`
    SELECT p.topic_id || '-' || p.code AS id,v.topic_title AS title,d.title AS document_title,
      d.url,d.status,o.start_page AS pdf_page,o.pages AS outcome_pages,p.prompt,p.reasoning,p.conclusion
    FROM curriculum_outcome_practice p
    JOIN curriculum_outcome_map o USING(topic_id,component,code)
    JOIN visible_topics v ON v.topic_id=p.topic_id
    JOIN curriculum_source d ON d.syllabus_id=v.syllabus_id AND d.subject_id=v.subject_id AND d.locale=v.locale
    WHERE v.exam_id='al' AND v.demo=0 AND v.subject_id=? AND v.syllabus_id=? AND v.locale=? AND p.topic_id=? AND p.code=?
  `).bind(scope.subject,scope.syllabus,scope.locale,scope.topic,scope.code).first<
    Omit<Entry,"summary"|"keywords"> & {outcome_pages:string;prompt:string;reasoning:string;conclusion:string}
  >();
  if (!row) return null;
  const pages = JSON.parse(row.outcome_pages) as number[];
  const source = cited({...row,pages,summary:row.reasoning,keywords:""},scope.locale);
  if (!source) return null;
  return {
    prompt:row.prompt,
    steps:[row.reasoning,row.conclusion],
    citation:{title:source.title,url:source.url,pages,draft:source.draft},
  };
}

type CompetencyEvidence = Omit<Entry,"summary"|"keywords"> & {
  code:string;source_code:string|null;component:string;reference_kind:"detail"|"plan";
  start_page:number|null;outcome_pages:string|null;focus:string|null;notes:string;
};
const outcomeJoinSql = `LEFT JOIN curriculum_outcome_map o
  ON o.topic_id=c.topic_id AND o.component=c.component AND o.code=c.code`;
const outcomeNotesSql = `(SELECT json_group_array(summary) FROM (
  SELECT summary FROM curriculum_outcome_summary os WHERE os.topic_id=c.topic_id AND os.component=c.component AND os.code=c.code
  ORDER BY position
)) AS notes`;

function outcomeCitation(entry:CompetencyEvidence,medium:Medium,suffix = "") {
  if (entry.start_page === null || !entry.outcome_pages) return null;
  const copy = localeCopy[medium];
  const notes = JSON.parse(entry.notes) as string[];
  const pages = JSON.parse(entry.outcome_pages) as number[];
  const component = entry.component ? `${entry.component} · ` : "";
  const descriptor = `${copy.outcomes} · ${copy.competency} ${component}${entry.code} · ${entry.title}`;
  const focus = entry.focus ? `\n${entry.focus}` : "";
  const evidence = notes.length ? `\n${copy.paraphrases}\n${notes.map((note) => `• ${note}`).join("\n")}` : "";
  return cited({...entry,summary:`${descriptor}. ${copy.pdf} ${pages.join(", ")}.${suffix}${focus}${evidence}`,
    keywords:"",pdf_page:entry.start_page,pages},medium);
}

export function wantsLearningOutcomes(question:string) {
  return /\b(?:learning outcomes?|expected outcomes?|outcomes?|what (?:must|should) i be able to)\b/i.test(question)
    || /ඉගෙනුම් ?(?:ඵල|ප්‍රතිඵල)|கற்றல் ?(?:பேறு|பெறு|விளைவு)|கற்றற் ?பேறு/u.test(question);
}

const outcomeStop = new Set(["learning","outcome","outcomes","expected","able","skill","skills","topic","topics","unit","units",
  "ඉගෙනුම්","ඵල","ප්‍රතිඵල","ඒකකය","தரம்","கற்றல்","கற்றற்","பேறுகள்","பேறு","விளைவுகள்","அலகு"]);

export async function findOutcomeSources(db:D1Database,scope:Scope,question:string,requireFocus = false) {
  const terms = searchTerms(question,20,scope.locale).filter((term) => !outcomeStop.has(term));
  const unit = Number(question.match(/(?:\bunit|ඒකකය|அலகு)\s*(\d{1,2})/iu)?.[1] ?? "0");
  if (!terms.length && !unit && !scope.topic) return [];
  const entries = await rows<CompetencyEvidence & {topic_id:string;unit_position:number;keywords:string}>(db,`
    SELECT c.topic_id || '-' || c.code AS id,c.topic_id,v.unit_position,v.topic_title AS title,d.title AS document_title,
      d.url,d.status,c.pdf_page,c.code,c.source_code,c.component,c.reference_kind,o.start_page,o.pages AS outcome_pages,o.focus,${outcomeNotesSql},
      COALESCE((SELECT group_concat(os.keywords,' ') FROM curriculum_outcome_summary os
        WHERE os.topic_id=c.topic_id AND os.component=c.component AND os.code=c.code),'') AS keywords
    FROM curriculum_competency c JOIN visible_topics v ON v.topic_id=c.topic_id
    JOIN curriculum_source d ON d.syllabus_id=v.syllabus_id AND d.subject_id=v.subject_id AND d.locale=v.locale
    ${outcomeJoinSql}
    WHERE v.exam_id='al' AND v.demo=0 AND v.subject_id=? AND v.syllabus_id=? AND v.locale=?
      AND (?='' OR v.topic_id=?) AND o.start_page IS NOT NULL
    ORDER BY v.unit_position,v.topic_position,c.position LIMIT 180
  `,scope.subject,scope.syllabus,scope.locale,scope.topic ?? "",scope.topic ?? "");
  const ranked = entries.flatMap((entry) => {
    const topic = new Set(searchTerms(entry.title,80,scope.locale));
    const summary = new Set(searchTerms(entry.keywords,100,scope.locale));
    const focus = new Set(searchTerms(entry.focus?.split(" · ").slice(1).join(" ") ?? "",100,scope.locale));
    const titleMatches = terms.filter((term) => topic.has(term)).length;
    const summaryMatches = terms.filter((term) => summary.has(term)).length;
    const focusMatches = terms.filter((term) => focus.has(term)).length;
    const matches = terms.filter((term) => topic.has(term) || focus.has(term) || summary.has(term)).length;
    const exactUnit = unit > 0 && scope.subject !== "combined-mathematics" && unit === entry.unit_position;
    if (unit && !exactUnit) return [];
    if (requireFocus && (!focusMatches || (terms.length > 1 && matches < 2))) return [];
    if (!matches && !exactUnit && !scope.topic) return [];
    if (!exactUnit && !scope.topic && terms.length > 3 && matches < 2) return [];
    return [{entry,score:titleMatches*2+focusMatches*3+summaryMatches*6+(exactUnit?2:0)}];
  }).sort((a,b) => b.score-a.score);
  const matched = ranked.filter(({score}) => score === ranked[0]?.score).slice(0,4);
  return matched.map(({entry}) => outcomeCitation(entry,scope.locale)).filter((entry) => entry !== null);
}

const wantedCodes = (question:string) => [...new Set(question.match(/\b\d{1,2}(?:\.\d{1,2}){1,2}\b/g) ?? [])].slice(0,4);

export async function findCompetencies(db:D1Database, scope:Scope, question:string, includeOutcomes = false) {
  const codes = wantedCodes(question);
  if (!codes.length) return null;
  const slots = codes.map(() => "?").join(",");
  const requestedPart = question.match(/(?:\bpart|\bcomponent|කොටස|பகுதி)\s+(II|I)\b/iu)?.[1]?.toUpperCase() ?? "";
  const entries = await rows<CompetencyEvidence>(db,`
    SELECT c.topic_id || '-' || c.code AS id,v.topic_title AS title,d.title AS document_title,
      d.url,d.status,c.pdf_page,c.code,c.source_code,c.component,c.reference_kind,
      o.start_page,o.pages AS outcome_pages,o.focus,${outcomeNotesSql}
    FROM curriculum_competency c JOIN visible_topics v ON v.topic_id=c.topic_id
    JOIN curriculum_source d ON d.syllabus_id=v.syllabus_id AND d.subject_id=v.subject_id AND d.locale=v.locale
    ${outcomeJoinSql}
    WHERE v.exam_id='al' AND v.demo=0 AND v.subject_id=? AND v.syllabus_id=? AND v.locale=?
      AND (?='' OR v.topic_id=?) AND (?='' OR c.component=?)
      AND (c.code IN (${slots}) OR c.source_code IN (${slots}))
    ORDER BY c.component,c.position LIMIT 8
  `,scope.subject,scope.syllabus,scope.locale,scope.topic ?? "",scope.topic ?? "",requestedPart,requestedPart,...codes,...codes);
  const copy = localeCopy[scope.locale];
  return entries.map((entry) => {
    const marker = entry.component ? `${entry.component} · ` : "";
    const suffix = entry.reference_kind === "plan" ? ` ${copy.plan}` : entry.source_code === entry.code ? ""
      : entry.source_code ? ` (${copy.printed} ${entry.source_code})` : ` ${copy.unnumbered}`;
    if (entry.start_page !== null && (includeOutcomes || entry.focus)) return outcomeCitation(entry,scope.locale,suffix);
    return cited({...entry,keywords:"",summary:`${copy.competency} ${marker}${entry.code} · ${entry.title}.${suffix}`},scope.locale);
  }).filter((entry) => entry !== null);
}

export async function findNotes(db:D1Database, scope:Scope, question:string) {
  const terms = searchTerms(question,12,scope.locale);
  if (!terms.length) return [];
  const kind = wantsOutline(question) ? "outline" : "concept";
  const scopeSql = "n.subject_id=? AND n.syllabus_id=? AND n.locale=? AND (?='' OR n.topic_id=?) AND n.kind=?";
  const bind = [scope.subject,scope.syllabus,scope.locale,scope.topic ?? "",scope.topic ?? "",kind];
  const select = "n.id,n.title,n.document_title,n.url,n.pdf_page,n.summary,n.keywords,d.status";
  const docJoin = "JOIN curriculum_source d USING(syllabus_id,subject_id,locale)";
  const entries = scope.locale === "en"
    ? await rows<Entry>(db,`SELECT ${select}
      FROM curriculum_note_fts f JOIN verified_curriculum_note n ON n.note_rowid=f.rowid ${docJoin}
      WHERE curriculum_note_fts MATCH ? AND ${scopeSql}
      ORDER BY bm25(curriculum_note_fts,7,2,3),n.id LIMIT 16`,ftsQuery(terms),...bind)
    : await rows<Entry>(db,`SELECT ${select} FROM verified_curriculum_note n ${docJoin}
      WHERE ${scopeSql} AND (${terms.map(() => "instr(n.title || ' ' || n.keywords,?)>0").join(" OR ")})
      ORDER BY n.unit_position,n.topic_position,n.id LIMIT 81`,...bind,...terms);
  const generic = new Set(["syllabus","period","periods","curriculum","unit","units","grade","grades","term","competency","lesson","hours",
    "ඒකකය","වාරය","නිපුණතාව","කාලච්ඡේද","அலகு","தவணை","தேர்ச்சி","பாடத்திட்டம்","பாடவேளைகள்"]);
  const specific = terms.filter((term) => !generic.has(term));
  return entries.flatMap((entry) => {
    const known = new Set(searchTerms(`${entry.title} ${entry.keywords}`,100,scope.locale));
    const matches = specific.filter((term) => known.has(term)).length;
    if (!matches || (specific.length > 2 && matches < 2)) return [];
    const reference = cited(entry,scope.locale);
    return reference ? [{reference,matches}] : [];
  }).sort((a,b) => b.matches-a.matches).slice(0,3).map(({reference}) => reference);
}
