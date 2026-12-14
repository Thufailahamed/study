ALTER TABLE lesson ADD COLUMN author_id TEXT REFERENCES user(id) ON DELETE SET NULL;
ALTER TABLE lesson ADD COLUMN rights_holder TEXT;
ALTER TABLE lesson ADD COLUMN license TEXT;
CREATE TABLE editorial_event(id TEXT PRIMARY KEY, lesson_id TEXT NOT NULL REFERENCES lesson(id), actor_id TEXT REFERENCES user(id) ON DELETE SET NULL,
  stage TEXT NOT NULL, comment TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX editorial_lesson ON editorial_event(lesson_id,created_at DESC);
CREATE TABLE ai_usage(id TEXT PRIMARY KEY, user_id TEXT REFERENCES user(id) ON DELETE SET NULL, day TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX ai_usage_by_day ON ai_usage(day,user_id);
