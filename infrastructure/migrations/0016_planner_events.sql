-- Student-created planner events (tasks, revision sessions, mock exams, reminders) shown beside the generated study plan.
CREATE TABLE planner_event(
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK(kind IN ('task','revision','mock','reminder')),
  title TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  date TEXT NOT NULL,
  time TEXT,
  done INTEGER NOT NULL DEFAULT 0 CHECK(done IN (0,1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX planner_event_owner ON planner_event(user_id,date,time);
