DROP TRIGGER rewarded_ad_verified;
DROP INDEX point_event_ad_window;
ALTER TABLE point_rule DROP COLUMN window_hours;

UPDATE point_rule SET points = 5 WHERE action = 'rewarded_ad';

CREATE TRIGGER rewarded_ad_verified AFTER UPDATE OF transaction_id ON rewarded_ad_ticket
WHEN OLD.transaction_id IS NULL AND NEW.transaction_id IS NOT NULL BEGIN
  INSERT INTO point_event(user_id, action, subject_key, points, earned_day)
  SELECT NEW.user_id, rule.action, NEW.id, rule.points, date('now', '+05:30')
  FROM point_rule rule
  WHERE rule.action = 'rewarded_ad'
    AND NOT EXISTS (SELECT 1 FROM account_suspension WHERE user_id = NEW.user_id);
END;
