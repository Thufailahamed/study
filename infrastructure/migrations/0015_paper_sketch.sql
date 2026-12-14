ALTER TABLE exam_item ADD COLUMN sketch TEXT CHECK(sketch IS NULL OR json_valid(sketch));
