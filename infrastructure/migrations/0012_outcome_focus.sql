ALTER TABLE curriculum_outcome_map
  ADD COLUMN focus TEXT CHECK(focus IS NULL OR length(trim(focus)) > 0);
