CREATE TABLE assessment(id TEXT PRIMARY KEY, syllabus_id TEXT NOT NULL REFERENCES syllabus(id), locale TEXT NOT NULL, title TEXT NOT NULL, minutes INTEGER NOT NULL CHECK(minutes BETWEEN 1 AND 480), status TEXT NOT NULL CHECK(status IN ('draft','published','archived')));
CREATE TABLE assessment_question(assessment_id TEXT NOT NULL REFERENCES assessment(id), question_id TEXT NOT NULL REFERENCES question(id), position INTEGER NOT NULL, PRIMARY KEY(assessment_id,question_id), UNIQUE(assessment_id,position));
CREATE TABLE exam_attempt(id TEXT PRIMARY KEY, assessment_id TEXT NOT NULL REFERENCES assessment(id), user_id TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  started_at INTEGER NOT NULL, deadline INTEGER NOT NULL, submitted_at INTEGER,
  start_key TEXT NOT NULL, title TEXT NOT NULL, score INTEGER, total INTEGER NOT NULL,
  UNIQUE(user_id,start_key));
CREATE INDEX exam_history ON exam_attempt(user_id,started_at DESC);
CREATE TABLE exam_item(attempt_id TEXT NOT NULL REFERENCES exam_attempt(id) ON DELETE CASCADE, question_id TEXT NOT NULL, position INTEGER NOT NULL, prompt TEXT NOT NULL,
  options TEXT NOT NULL CHECK(json_valid(options)), answer INTEGER NOT NULL, explanation TEXT NOT NULL, selection INTEGER,
  PRIMARY KEY(attempt_id,question_id));
