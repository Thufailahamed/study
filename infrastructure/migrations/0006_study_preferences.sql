ALTER TABLE student_profile ADD COLUMN daily_minutes INTEGER NOT NULL DEFAULT 45 CHECK(daily_minutes BETWEEN 15 AND 240);
ALTER TABLE student_profile ADD COLUMN study_days TEXT NOT NULL DEFAULT '[1,2,3,4,5]' CHECK(json_valid(study_days));
