CREATE TABLE curriculum_outcome_practice (
  topic_id TEXT NOT NULL,
  component TEXT NOT NULL,
  code TEXT NOT NULL,
  prompt TEXT NOT NULL CHECK(length(trim(prompt)) > 0),
  reasoning TEXT NOT NULL CHECK(length(trim(reasoning)) > 0),
  conclusion TEXT NOT NULL CHECK(length(trim(conclusion)) > 0),
  PRIMARY KEY(topic_id,component,code),
  FOREIGN KEY(topic_id,component,code) REFERENCES curriculum_outcome_map(topic_id,component,code)
);
