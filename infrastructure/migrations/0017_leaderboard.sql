CREATE TABLE point_rule(
  action TEXT PRIMARY KEY,
  points INTEGER NOT NULL CHECK(points > 0),
  daily_limit INTEGER NOT NULL CHECK(daily_limit > 0)
);

INSERT INTO point_rule(action, points, daily_limit) VALUES
  ('daily_visit', 10, 1),
  ('paper_download', 5, 5),
  ('lesson_complete', 15, 5);

CREATE TABLE point_event(
  user_id TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  action TEXT NOT NULL REFERENCES point_rule(action),
  subject_key TEXT NOT NULL,
  points INTEGER NOT NULL CHECK(points > 0),
  earned_day TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(user_id, action, subject_key)
);

CREATE INDEX point_event_daily ON point_event(user_id, action, earned_day);
CREATE INDEX point_event_recent ON point_event(user_id, created_at DESC, action, subject_key);

CREATE TABLE leaderboard_profile(
  user_id TEXT PRIMARY KEY REFERENCES user(id) ON DELETE CASCADE,
  alias TEXT NOT NULL UNIQUE DEFAULT (upper(hex(randomblob(6)))),
  visible INTEGER NOT NULL CHECK(visible IN (0, 1))
);

CREATE TABLE leaderboard_score(
  period TEXT NOT NULL,
  user_id TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  points INTEGER NOT NULL CHECK(points > 0),
  PRIMARY KEY(period, user_id)
);

CREATE INDEX leaderboard_score_rank ON leaderboard_score(period, points DESC, user_id);
CREATE INDEX leaderboard_score_owner ON leaderboard_score(user_id);

CREATE TRIGGER point_event_score AFTER INSERT ON point_event BEGIN
  INSERT INTO leaderboard_score(period, user_id, points)
  VALUES ('all', NEW.user_id, NEW.points),
    (date(NEW.earned_day, '-6 days', 'weekday 1'), NEW.user_id, NEW.points)
  ON CONFLICT(period, user_id) DO UPDATE SET points = points + excluded.points;
END;

CREATE TABLE paper_download_receipt(
  user_id TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  paper_id TEXT NOT NULL,
  served_at TEXT NOT NULL,
  claimed INTEGER NOT NULL DEFAULT 0 CHECK(claimed IN (0, 1)),
  PRIMARY KEY(user_id, paper_id)
);
