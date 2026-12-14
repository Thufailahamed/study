ALTER TABLE curriculum_source ADD COLUMN status TEXT NOT NULL DEFAULT 'edition' CHECK(status IN ('edition','draft'));

CREATE TABLE curriculum_competency (
  topic_id TEXT NOT NULL REFERENCES topic(id),
  code TEXT NOT NULL,
  source_code TEXT,
  component TEXT NOT NULL DEFAULT '' CHECK(component IN ('','I','II')),
  pdf_page INTEGER NOT NULL CHECK(pdf_page>0),
  position INTEGER NOT NULL CHECK(position>0),
  PRIMARY KEY(topic_id,component,code)
);
CREATE INDEX curriculum_competency_code ON curriculum_competency(code,component,topic_id);
