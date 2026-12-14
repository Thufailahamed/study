ALTER TABLE resource ADD COLUMN content_type TEXT;
ALTER TABLE resource ADD COLUMN access TEXT NOT NULL DEFAULT 'registered' CHECK(access IN ('public','registered'));
CREATE INDEX resource_lesson ON resource(lesson_id,status,id);
CREATE TABLE video(id TEXT PRIMARY KEY,lesson_id TEXT NOT NULL REFERENCES lesson(id),title TEXT NOT NULL,
  provider_id TEXT NOT NULL UNIQUE,duration_seconds INTEGER NOT NULL CHECK(duration_seconds>0),transcript TEXT,
  owner TEXT NOT NULL,license TEXT NOT NULL,expires_at TEXT,
  status TEXT NOT NULL CHECK(status IN ('draft','published','archived')));
CREATE INDEX video_lesson ON video(lesson_id,status,id);
