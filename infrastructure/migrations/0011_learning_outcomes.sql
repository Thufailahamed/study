CREATE TABLE curriculum_outcome_map (
  topic_id TEXT NOT NULL,
  component TEXT NOT NULL,
  code TEXT NOT NULL,
  start_page INTEGER NOT NULL CHECK(start_page > 0),
  end_page INTEGER NOT NULL CHECK(end_page >= start_page),
  precision TEXT NOT NULL CHECK(precision IN ('column','table')),
  pages TEXT NOT NULL CHECK(json_valid(pages)),
  PRIMARY KEY(topic_id,component,code),
  FOREIGN KEY(topic_id,component,code) REFERENCES curriculum_competency(topic_id,component,code)
);

CREATE TABLE curriculum_outcome_summary (
  topic_id TEXT NOT NULL,
  component TEXT NOT NULL,
  code TEXT NOT NULL,
  position INTEGER NOT NULL CHECK(position > 0),
  summary TEXT NOT NULL,
  keywords TEXT NOT NULL,
  source_page INTEGER NOT NULL CHECK(source_page > 0),
  PRIMARY KEY(topic_id,component,code,position),
  FOREIGN KEY(topic_id,component,code) REFERENCES curriculum_outcome_map(topic_id,component,code)
);
