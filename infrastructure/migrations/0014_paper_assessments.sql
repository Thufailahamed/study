ALTER TABLE assessment ADD COLUMN paper TEXT CHECK(paper IS NULL OR json_valid(paper));
ALTER TABLE exam_attempt ADD COLUMN paper TEXT CHECK(paper IS NULL OR json_valid(paper));
ALTER TABLE exam_attempt ADD COLUMN reading_until INTEGER;
ALTER TABLE exam_item ADD COLUMN paper_item TEXT CHECK(paper_item IS NULL OR json_valid(paper_item));
ALTER TABLE exam_item ADD COLUMN response TEXT;
ALTER TABLE exam_item ADD COLUMN variant TEXT;
ALTER TABLE exam_item ADD COLUMN accepted TEXT CHECK(accepted IS NULL OR json_valid(accepted));
