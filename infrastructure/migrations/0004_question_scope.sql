ALTER TABLE question ADD COLUMN audience TEXT NOT NULL DEFAULT 'practice' CHECK(audience IN ('practice','assessment'));
