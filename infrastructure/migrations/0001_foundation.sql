CREATE TABLE user(id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE, email_verified INTEGER NOT NULL DEFAULT 0, image TEXT, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, two_factor_enabled INTEGER NOT NULL DEFAULT 0);
CREATE TABLE session(id TEXT PRIMARY KEY, expires_at INTEGER NOT NULL, token TEXT NOT NULL UNIQUE, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, ip_address TEXT, user_agent TEXT, user_id TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE);
CREATE INDEX session_user ON session(user_id);
CREATE TABLE account(id TEXT PRIMARY KEY, account_id TEXT NOT NULL, provider_id TEXT NOT NULL, user_id TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE, access_token TEXT, refresh_token TEXT, id_token TEXT, access_token_expires_at INTEGER, refresh_token_expires_at INTEGER, scope TEXT, password TEXT, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, UNIQUE(provider_id,account_id));
CREATE INDEX account_user ON account(user_id);
CREATE TABLE verification(id TEXT PRIMARY KEY, identifier TEXT NOT NULL, value TEXT NOT NULL, expires_at INTEGER NOT NULL, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL);
CREATE INDEX verification_identifier ON verification(identifier);
CREATE TABLE rate_limit(id TEXT PRIMARY KEY, key TEXT NOT NULL UNIQUE, count INTEGER NOT NULL, last_request INTEGER NOT NULL);
CREATE TABLE two_factor(id TEXT PRIMARY KEY, secret TEXT NOT NULL, backup_codes TEXT NOT NULL, user_id TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE, verified INTEGER NOT NULL DEFAULT 0);
CREATE INDEX two_factor_user ON two_factor(user_id);

CREATE TABLE user_role(user_id TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE, role TEXT NOT NULL CHECK(role IN ('student','guardian','teacher','content_author','academic_reviewer','translator','marker','institution_admin','support','finance_admin','marketing_admin','platform_admin','super_admin')), PRIMARY KEY(user_id,role));
CREATE TABLE account_suspension(user_id TEXT PRIMARY KEY REFERENCES user(id) ON DELETE CASCADE, reason TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE audit_log(id TEXT PRIMARY KEY, actor_id TEXT REFERENCES user(id) ON DELETE SET NULL, action TEXT NOT NULL, target_id TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX audit_recent ON audit_log(created_at DESC,id DESC);

CREATE TABLE country(id TEXT PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE board(id TEXT PRIMARY KEY, country_id TEXT NOT NULL REFERENCES country(id), name TEXT NOT NULL);
CREATE TABLE qualification(id TEXT PRIMARY KEY, board_id TEXT NOT NULL REFERENCES board(id), name TEXT NOT NULL);
CREATE TABLE examination(id TEXT PRIMARY KEY, qualification_id TEXT NOT NULL REFERENCES qualification(id), name TEXT NOT NULL, enabled INTEGER NOT NULL DEFAULT 0 CHECK(enabled IN (0,1)));
CREATE TABLE exam_session(exam_id TEXT NOT NULL REFERENCES examination(id), year INTEGER NOT NULL, date TEXT NOT NULL, source_url TEXT NOT NULL, PRIMARY KEY(exam_id,year));
CREATE TABLE syllabus(id TEXT PRIMARY KEY, exam_id TEXT NOT NULL REFERENCES examination(id), label TEXT NOT NULL, effective_from TEXT, effective_to TEXT, source_url TEXT, status TEXT NOT NULL CHECK(status IN ('draft','published','archived')), demo INTEGER NOT NULL DEFAULT 0 CHECK(demo IN (0,1)), CHECK(demo=1 OR status!='published' OR source_url IS NOT NULL));
CREATE INDEX syllabus_exam ON syllabus(exam_id,status);
CREATE TABLE stream(id TEXT PRIMARY KEY, syllabus_id TEXT NOT NULL REFERENCES syllabus(id), name TEXT NOT NULL, enabled INTEGER NOT NULL DEFAULT 1);
CREATE TABLE subject(id TEXT PRIMARY KEY, name TEXT NOT NULL, theme TEXT NOT NULL);
CREATE TABLE syllabus_subject(syllabus_id TEXT NOT NULL REFERENCES syllabus(id), subject_id TEXT NOT NULL REFERENCES subject(id), locale TEXT NOT NULL CHECK(locale IN ('en','si','ta')), PRIMARY KEY(syllabus_id,subject_id,locale));
CREATE TABLE stream_subject(stream_id TEXT NOT NULL REFERENCES stream(id), subject_id TEXT NOT NULL REFERENCES subject(id), PRIMARY KEY(stream_id,subject_id));
CREATE TABLE unit(id TEXT PRIMARY KEY, syllabus_id TEXT NOT NULL, subject_id TEXT NOT NULL, locale TEXT NOT NULL, title TEXT NOT NULL, position INTEGER NOT NULL, FOREIGN KEY(syllabus_id,subject_id,locale) REFERENCES syllabus_subject(syllabus_id,subject_id,locale));
CREATE INDEX unit_subject ON unit(syllabus_id,subject_id,locale,position);
CREATE TABLE topic(id TEXT PRIMARY KEY, unit_id TEXT NOT NULL REFERENCES unit(id), parent_id TEXT REFERENCES topic(id), title TEXT NOT NULL, position INTEGER NOT NULL);
CREATE INDEX topic_unit ON topic(unit_id,position);
CREATE TABLE outcome(id TEXT PRIMARY KEY, topic_id TEXT NOT NULL REFERENCES topic(id), code TEXT NOT NULL, statement TEXT NOT NULL, UNIQUE(topic_id,code));
CREATE TABLE lesson(id TEXT PRIMARY KEY, topic_id TEXT NOT NULL REFERENCES topic(id), title TEXT NOT NULL, summary TEXT NOT NULL, body TEXT NOT NULL, minutes INTEGER NOT NULL CHECK(minutes>0), position INTEGER NOT NULL, status TEXT NOT NULL CHECK(status IN ('draft','review','revision','approved','published','archived')), version INTEGER NOT NULL DEFAULT 1, source_url TEXT);
CREATE INDEX lesson_topic ON lesson(topic_id,status,position);
CREATE TABLE lesson_outcome(lesson_id TEXT NOT NULL REFERENCES lesson(id), outcome_id TEXT NOT NULL REFERENCES outcome(id), PRIMARY KEY(lesson_id,outcome_id));
CREATE TABLE resource(id TEXT PRIMARY KEY, lesson_id TEXT NOT NULL REFERENCES lesson(id), title TEXT NOT NULL, kind TEXT NOT NULL, owner TEXT NOT NULL, license TEXT NOT NULL, source_url TEXT NOT NULL, expires_at TEXT, object_key TEXT, status TEXT NOT NULL CHECK(status IN ('draft','published','archived')));
CREATE TABLE question(id TEXT PRIMARY KEY, topic_id TEXT NOT NULL REFERENCES topic(id), prompt TEXT NOT NULL, options TEXT NOT NULL CHECK(json_valid(options)), answer INTEGER NOT NULL CHECK(answer>=0), explanation TEXT NOT NULL, status TEXT NOT NULL CHECK(status IN ('draft','published','archived')));
CREATE INDEX question_topic ON question(topic_id,status);
CREATE TABLE flashcard(id TEXT PRIMARY KEY, topic_id TEXT NOT NULL REFERENCES topic(id), front TEXT NOT NULL, back TEXT NOT NULL, status TEXT NOT NULL CHECK(status IN ('draft','published','archived')));
CREATE INDEX flashcard_topic ON flashcard(topic_id,status);

CREATE TABLE student_profile(user_id TEXT PRIMARY KEY REFERENCES user(id) ON DELETE CASCADE, exam_id TEXT NOT NULL REFERENCES examination(id), year INTEGER NOT NULL, stream_id TEXT NOT NULL REFERENCES stream(id), locale TEXT NOT NULL, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE enrollment(user_id TEXT NOT NULL REFERENCES student_profile(user_id) ON DELETE CASCADE, subject_id TEXT NOT NULL REFERENCES subject(id), PRIMARY KEY(user_id,subject_id));
CREATE TABLE lesson_progress(user_id TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE, lesson_id TEXT NOT NULL REFERENCES lesson(id), completed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(user_id,lesson_id));
CREATE TABLE practice_attempt(user_id TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE, request_key TEXT NOT NULL, question_id TEXT NOT NULL REFERENCES question(id), selected INTEGER NOT NULL, correct INTEGER NOT NULL CHECK(correct IN (0,1)), created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(user_id,request_key));
CREATE INDEX attempt_recent ON practice_attempt(user_id,created_at DESC);
CREATE TABLE flashcard_review(user_id TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE, card_id TEXT NOT NULL REFERENCES flashcard(id), due_at TEXT NOT NULL, interval_days INTEGER NOT NULL, PRIMARY KEY(user_id,card_id));
CREATE TABLE flashcard_review_event(user_id TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE, request_key TEXT NOT NULL, card_id TEXT NOT NULL REFERENCES flashcard(id), rating TEXT NOT NULL, due_at TEXT NOT NULL, interval_days INTEGER NOT NULL, applied INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(user_id,request_key));
CREATE TABLE notebook_entry(id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE, body TEXT NOT NULL, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX notebook_owner ON notebook_entry(user_id,updated_at DESC);

CREATE VIEW visible_topics AS
SELECT t.id AS topic_id, t.title AS topic_title, t.position AS topic_position, t.parent_id,
       u.id AS unit_id, u.title AS unit_title, u.position AS unit_position, u.locale, u.subject_id,
       s.id AS syllabus_id, s.label AS syllabus_label, s.demo, s.exam_id
FROM topic t JOIN unit u ON u.id=t.unit_id JOIN syllabus s ON s.id=u.syllabus_id
JOIN examination e ON e.id=s.exam_id
WHERE s.status='published' AND e.enabled=1;
