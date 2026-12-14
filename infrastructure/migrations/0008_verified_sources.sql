CREATE TABLE curriculum_source (
  syllabus_id TEXT NOT NULL,
  subject_id TEXT NOT NULL,
  locale TEXT NOT NULL,
  title TEXT NOT NULL,
  publisher TEXT NOT NULL,
  url TEXT NOT NULL CHECK(url LIKE 'https://%'),
  sha256 TEXT NOT NULL CHECK(length(sha256)=64),
  effective_year INTEGER NOT NULL CHECK(effective_year BETWEEN 1900 AND 2200),
  verified_on TEXT NOT NULL,
  PRIMARY KEY(syllabus_id, subject_id, locale),
  FOREIGN KEY(syllabus_id,subject_id,locale) REFERENCES syllabus_subject(syllabus_id,subject_id,locale)
);
CREATE TABLE curriculum_note (
  id TEXT PRIMARY KEY,
  topic_id TEXT NOT NULL REFERENCES topic(id),
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  keywords TEXT NOT NULL DEFAULT '',
  pdf_page INTEGER NOT NULL CHECK(pdf_page>0),
  periods INTEGER CHECK(periods>0),
  component TEXT,
  competency_codes TEXT,
  kind TEXT NOT NULL CHECK(kind IN ('outline','concept')),
  UNIQUE(topic_id,id)
);
CREATE INDEX curriculum_note_topic ON curriculum_note(topic_id);
CREATE VIRTUAL TABLE curriculum_note_fts USING fts5(title,summary,keywords,tokenize='unicode61');
CREATE TRIGGER curriculum_note_insert AFTER INSERT ON curriculum_note BEGIN
  INSERT INTO curriculum_note_fts(rowid,title,summary,keywords) VALUES(new.rowid,new.title,new.summary,new.keywords);
END;
CREATE TRIGGER curriculum_note_update AFTER UPDATE ON curriculum_note BEGIN
  DELETE FROM curriculum_note_fts WHERE rowid=old.rowid;
  INSERT INTO curriculum_note_fts(rowid,title,summary,keywords) VALUES(new.rowid,new.title,new.summary,new.keywords);
END;
CREATE TRIGGER curriculum_note_delete AFTER DELETE ON curriculum_note BEGIN
  DELETE FROM curriculum_note_fts WHERE rowid=old.rowid;
END;
CREATE VIEW verified_curriculum_note AS
SELECT n.*, n.rowid AS note_rowid, v.syllabus_id, v.subject_id, v.locale, v.unit_position, v.topic_position,
       d.title AS document_title,d.url,d.publisher,d.effective_year,d.verified_on
FROM curriculum_note n JOIN visible_topics v ON v.topic_id=n.topic_id
JOIN curriculum_source d ON d.syllabus_id=v.syllabus_id AND d.subject_id=v.subject_id AND d.locale=v.locale
WHERE v.demo=0 AND v.exam_id='al';
