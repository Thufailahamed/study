ALTER TABLE curriculum_competency ADD COLUMN reference_kind TEXT NOT NULL DEFAULT 'detail' CHECK(reference_kind IN ('detail','plan'));
