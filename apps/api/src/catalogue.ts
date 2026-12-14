export async function rows<T>(db: D1Database, sql: string, ...args: (string | number)[]) {
  return (await db.prepare(sql).bind(...args).all<T>()).results;
}

export async function catalogue(db: D1Database) {
  const [subjects, rules, exams, preview, versions, offerings] = await Promise.all([
    rows<{id: string; name: string; theme: string; lessons: number}>(db, `
      SELECT s.id,s.name,s.theme,COUNT(DISTINCT l.id) AS lessons FROM subject s
      JOIN syllabus_subject ss ON ss.subject_id=s.id JOIN syllabus sy ON sy.id=ss.syllabus_id
      JOIN examination e ON e.id=sy.exam_id LEFT JOIN visible_topics vt ON vt.subject_id=s.id AND vt.syllabus_id=sy.id AND vt.locale=ss.locale
      LEFT JOIN lesson l ON l.topic_id=vt.topic_id AND l.status='published'
      WHERE sy.status='published' AND e.enabled=1 GROUP BY s.id ORDER BY
      CASE s.id WHEN 'biology' THEN 1 WHEN 'chemistry' THEN 2 WHEN 'physics' THEN 3 WHEN 'combined-mathematics' THEN 4 ELSE 5 END,s.name`),
    rows<{id: string; name: string; subject_id: string | null}>(db, `
      SELECT st.id,st.name,ss.subject_id FROM stream st
      JOIN syllabus sy ON sy.id=st.syllabus_id JOIN examination e ON e.id=sy.exam_id
      LEFT JOIN stream_subject ss ON ss.stream_id=st.id WHERE st.enabled=1 AND sy.status='published' AND e.enabled=1
      ORDER BY st.id, ss.subject_id`),
    rows<{id: string; name: string}>(db, "SELECT id,name FROM examination WHERE enabled=1 ORDER BY name"),
    db.prepare("SELECT 1 FROM syllabus s JOIN examination e ON e.id=s.exam_id WHERE s.status='published' AND s.demo=1 AND e.enabled=1 LIMIT 1").first(),
    rows<{id:string;label:string;demo:number;subject_id:string|null}>(db, `SELECT s.id,s.label,s.demo,ss.subject_id
      FROM syllabus s JOIN examination e ON e.id=s.exam_id LEFT JOIN syllabus_subject ss ON ss.syllabus_id=s.id
      WHERE s.status='published' AND e.enabled=1 GROUP BY s.id,ss.subject_id ORDER BY s.id`),
    rows<{syllabus_id:string;subject_id:string;locale:"en"|"si"|"ta"}>(db, `
      SELECT d.syllabus_id,d.subject_id,d.locale FROM curriculum_source d
      JOIN syllabus s ON s.id=d.syllabus_id JOIN examination e ON e.id=s.exam_id
      WHERE s.status='published' AND s.demo=0 AND e.id='al' AND e.enabled=1 ORDER BY d.locale,d.subject_id`),
  ]);
  const streams = new Map<string, {id: string; name: string; subjects: string[]}>();
  for (const { id, name, subject_id } of rules) {
    const stream = streams.get(id) ?? { id, name, subjects: [] };
    if (subject_id) stream.subjects.push(subject_id);
    streams.set(id, stream);
  }
  const curricula = new Map<string,{id:string;label:string;demo:number;subjects:string[]}>();
  for (const {id,label,demo,subject_id} of versions) {
    const version = curricula.get(id) ?? {id,label,demo,subjects:[]};
    if (subject_id) version.subjects.push(subject_id);
    curricula.set(id,version);
  }
  return { subjects, streams: [...streams.values()], exams, demo: Boolean(preview),curricula:[...curricula.values()],offerings };
}

export async function subjectDetail(db: D1Database, id: string, locale: string) {
  const subject = await db.prepare(`
    SELECT sub.id,sub.name,sub.theme,s.id AS syllabus_id FROM subject sub JOIN syllabus_subject ss ON ss.subject_id=sub.id
    JOIN syllabus s ON s.id=ss.syllabus_id JOIN examination e ON e.id=s.exam_id
    WHERE e.enabled=1 AND s.status='published' AND sub.id=? AND ss.locale=?
    AND (NOT EXISTS(SELECT 1 FROM curriculum_source d WHERE d.syllabus_id=s.id AND d.subject_id=sub.id AND d.locale=ss.locale)
      OR EXISTS(SELECT 1 FROM visible_topics t JOIN lesson l ON l.topic_id=t.topic_id AND l.status='published'
        WHERE t.syllabus_id=s.id AND t.subject_id=sub.id AND t.locale=ss.locale))
    ORDER BY s.demo DESC,s.effective_from DESC,s.id LIMIT 1`).bind(id,locale)
    .first<{id: string; name: string; theme: string; syllabus_id: string}>();
  if (!subject) return null;
  const [topics, lessons, outcomes, questions, cards] = await Promise.all([
    rows<{topic_id: string; unit_id: string; topic_title: string; unit_title: string; syllabus_label: string; demo: number}>(db,
      "SELECT topic_id,unit_id,topic_title,unit_title,syllabus_label,demo FROM visible_topics WHERE subject_id=? AND locale=? AND syllabus_id=? ORDER BY unit_position,topic_position,topic_id", id, locale, subject.syllabus_id),
    rows<{id: string; topic_id: string; title: string; summary: string; body: string; minutes: number; source_url: string | null}>(db,
      "SELECT l.id,l.topic_id,l.title,l.summary,l.body,l.minutes,l.source_url FROM lesson l JOIN visible_topics v ON v.topic_id=l.topic_id WHERE l.status='published' AND v.subject_id=? AND v.locale=? AND v.syllabus_id=? ORDER BY l.position,l.id", id, locale, subject.syllabus_id),
    rows<{topic_id: string; code: string; statement: string}>(db,
      "SELECT o.topic_id,o.code,o.statement FROM outcome o JOIN visible_topics v ON v.topic_id=o.topic_id WHERE v.subject_id=? AND v.locale=? AND v.syllabus_id=? ORDER BY o.code", id, locale, subject.syllabus_id),
    rows<{id: string; prompt: string; options: string; topic: string; subject: string}>(db,
      "SELECT q.id,q.prompt,q.options,v.topic_title AS topic,s.name AS subject FROM question q JOIN visible_topics v ON v.topic_id=q.topic_id JOIN subject s ON s.id=v.subject_id WHERE q.status='published' AND q.audience='practice' AND v.subject_id=? AND v.locale=? AND v.syllabus_id=? ORDER BY q.id", id, locale, subject.syllabus_id),
    rows<{id: string; front: string; back: string; subject: string}>(db,
      "SELECT f.id,f.front,f.back,s.name AS subject FROM flashcard f JOIN visible_topics v ON v.topic_id=f.topic_id JOIN subject s ON s.id=v.subject_id WHERE f.status='published' AND v.subject_id=? AND v.locale=? AND v.syllabus_id=? ORDER BY f.id", id, locale, subject.syllabus_id),
  ]);
  return {
    subject: { id:subject.id,name:subject.name,theme:subject.theme,lessons:lessons.length },
    topics: topics.map((topic) => ({
      ...topic,
      lessons: lessons.filter((lesson) => lesson.topic_id === topic.topic_id),
      outcomes: outcomes.filter((outcome) => outcome.topic_id === topic.topic_id),
    })),
    questions: questions.map((question) => ({ ...question, options: JSON.parse(question.options) as string[] })),
    cards,
  };
}
