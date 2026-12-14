ALTER TABLE point_rule ADD COLUMN window_hours INTEGER CHECK(window_hours > 0);
INSERT INTO point_rule(action, points, daily_limit, window_hours) VALUES ('rewarded_ad', 10, 3, 12);

CREATE INDEX point_event_ad_window ON point_event(user_id, created_at) WHERE action = 'rewarded_ad';

CREATE TABLE rewarded_ad_ticket(
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  ad_unit TEXT NOT NULL,
  expires_at INTEGER NOT NULL,
  transaction_id TEXT UNIQUE
);

CREATE INDEX rewarded_ad_ticket_owner ON rewarded_ad_ticket(user_id);
CREATE INDEX rewarded_ad_ticket_expiry ON rewarded_ad_ticket(expires_at);

CREATE TRIGGER rewarded_ad_verified AFTER UPDATE OF transaction_id ON rewarded_ad_ticket
WHEN OLD.transaction_id IS NULL AND NEW.transaction_id IS NOT NULL BEGIN
  INSERT INTO point_event(user_id, action, subject_key, points, earned_day)
  SELECT NEW.user_id, rule.action, NEW.id, rule.points, date('now', '+05:30')
  FROM point_rule rule
  WHERE rule.action = 'rewarded_ad'
    AND NOT EXISTS (SELECT 1 FROM account_suspension WHERE user_id = NEW.user_id)
    AND (
      SELECT COUNT(*) FROM point_event
      WHERE user_id = NEW.user_id AND action = 'rewarded_ad'
        AND created_at > datetime('now', printf('-%d hours', rule.window_hours))
    ) < rule.daily_limit;
END;
