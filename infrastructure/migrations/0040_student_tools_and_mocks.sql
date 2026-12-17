-- Student-requested features: Z-score/admissions, exam logistics, topic-wise question bank,
-- live islandwide mock exams, trilingual glossary, and Paper II rubric feedback.

CREATE TABLE IF NOT EXISTS exam_milestone (
  id TEXT PRIMARY KEY,
  exam_id TEXT NOT NULL DEFAULT 'al',
  year INTEGER NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('exam_start', 'timetable', 'admission_card', 'results')),
  title TEXT NOT NULL,
  event_date TEXT NOT NULL,
  url TEXT,
  notes TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS mock_exam (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  subject_id TEXT NOT NULL,
  medium TEXT NOT NULL DEFAULT 'en',
  assessment_id TEXT NOT NULL,
  starts_at TEXT NOT NULL,
  ends_at TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'live', 'ended')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS mock_attempt (
  id TEXT PRIMARY KEY,
  mock_id TEXT NOT NULL REFERENCES mock_exam(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  attempt_id TEXT NOT NULL REFERENCES exam_attempt(id) ON DELETE CASCADE,
  score INTEGER NOT NULL DEFAULT 0,
  max_score INTEGER NOT NULL DEFAULT 0,
  duration_seconds INTEGER NOT NULL DEFAULT 0,
  district TEXT,
  submitted_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(mock_id, user_id)
);

CREATE TABLE IF NOT EXISTS written_feedback (
  id TEXT PRIMARY KEY,
  attempt_id TEXT NOT NULL REFERENCES exam_attempt(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  question_id TEXT NOT NULL,
  self_score REAL NOT NULL DEFAULT 0,
  max_score REAL NOT NULL DEFAULT 0,
  checked_criteria TEXT NOT NULL DEFAULT '[]',
  ai_hint TEXT,
  guidance_note TEXT,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(attempt_id, question_id, user_id)
);

CREATE TABLE IF NOT EXISTS question_topic_tag (
  id TEXT PRIMARY KEY,
  subject_id TEXT NOT NULL,
  paper_id TEXT NOT NULL,
  paper_year INTEGER NOT NULL,
  paper_part TEXT NOT NULL,
  question_number INTEGER NOT NULL,
  topic_code TEXT NOT NULL,
  topic_title TEXT NOT NULL,
  outcome_code TEXT,
  prompt_preview TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS glossary_term (
  id TEXT PRIMARY KEY,
  subject_id TEXT NOT NULL,
  en TEXT NOT NULL,
  si TEXT NOT NULL,
  ta TEXT NOT NULL,
  definition_en TEXT NOT NULL,
  formula TEXT,
  unit_code TEXT
);

CREATE INDEX IF NOT EXISTS idx_question_topic_subject ON question_topic_tag(subject_id, topic_code);
CREATE INDEX IF NOT EXISTS idx_glossary_subject ON glossary_term(subject_id);
CREATE INDEX IF NOT EXISTS idx_mock_attempt_rank ON mock_attempt(mock_id, score DESC, duration_seconds ASC);

-- Exam logistics milestones (Sri Lanka G.C.E. A/L)
INSERT OR IGNORE INTO exam_milestone(id, exam_id, year, kind, title, event_date, url, notes) VALUES
  ('al-2026-timetable', 'al', 2026, 'timetable', 'Amended Written Examination Timetable', '2026-06-15', 'https://doenets.lk/', 'Department of Examinations official A/L written timetable.'),
  ('al-2026-admission', 'al', 2026, 'admission_card', 'Admission Card Release Window', '2026-07-20', 'https://doenets.lk/', 'School and private candidates download/collect admission cards via doenets.lk.'),
  ('al-2026-start', 'al', 2026, 'exam_start', 'G.C.E. A/L 2026 Written Examination', '2026-08-10', 'https://doenets.lk/', 'Written papers run from August 10 to September 5, 2026.'),
  ('al-2026-results', 'al', 2026, 'results', 'Expected Results & Z-Score Release', '2026-12-28', 'https://doenets.lk/', 'Check individual Z-scores and district ranks once released by DoE.'),
  ('al-2027-timetable', 'al', 2027, 'timetable', 'G.C.E. A/L 2027 Tentative Timetable', '2027-06-01', 'https://doenets.lk/', 'Tentative timetable release window.'),
  ('al-2027-admission', 'al', 2027, 'admission_card', 'G.C.E. A/L 2027 Admission Cards', '2027-07-15', 'https://doenets.lk/', 'Verify subject codes and medium on your admission card early.'),
  ('al-2027-start', 'al', 2027, 'exam_start', 'G.C.E. A/L 2027 Examination Window', '2027-08-09', 'https://doenets.lk/', 'Main August sitting target date.'),
  ('al-2027-results', 'al', 2027, 'results', 'G.C.E. A/L 2027 Results Window', '2027-12-20', 'https://doenets.lk/', 'Official results and UGC Z-score release.');

-- Scheduled & Live Islandwide Mock Exams
INSERT OR IGNORE INTO mock_exam(id, title, subject_id, medium, assessment_id, starts_at, ends_at, status) VALUES
  ('mock-physics-2026-island', 'Islandwide Physics Paper I Mock (Live)', 'physics', 'en', 'al-physics-en-2026-i', '2026-12-01T00:00:00Z', '2027-08-01T23:59:59Z', 'live'),
  ('mock-chemistry-2026-island', 'Islandwide Chemistry Paper I Mock (Live)', 'chemistry', 'en', 'al-chemistry-en-2026-i', '2026-12-01T00:00:00Z', '2027-08-01T23:59:59Z', 'live'),
  ('mock-physics-2027-term1', 'National Term 1 Physics Mock', 'physics', 'en', 'al-physics-en-2025-i', '2027-03-01T08:30:00+05:30', '2027-03-01T10:30:00+05:30', 'scheduled');

-- Topic-wise Question Bank tags (mapped to NIE 2017 units/outcomes)
INSERT OR IGNORE INTO question_topic_tag(id, subject_id, paper_id, paper_year, paper_part, question_number, topic_code, topic_title, outcome_code, prompt_preview) VALUES
  ('phy-2026-1-q1', 'physics', 'al-physics-en-2026-i', 2026, 'I', 1, '1.2', 'Units and Dimensions', '1.2.1', 'Check dimensional consistency of stress, pressure, momentum, impulse, force, and surface tension.'),
  ('phy-2026-1-q2', 'physics', 'al-physics-en-2026-i', 2026, 'I', 2, '1.3', 'Measuring Instruments', '1.3.2', 'Vernier caliper least count and zero-error reading with half-scale subdivisions.'),
  ('phy-2026-1-q3', 'physics', 'al-physics-en-2026-i', 2026, 'I', 3, '2.2', 'Newton''s Laws of Motion', '2.2.1', 'Two-block system on a frictionless surface: common acceleration and contact force.'),
  ('phy-2026-1-q4', 'physics', 'al-physics-en-2026-i', 2026, 'I', 4, '3.3', 'Properties of Waves & Sound', '3.3.2', 'Speed of sound in an ideal gas: dependence on temperature and independence of pressure.'),
  ('phy-2025-1-q1', 'physics', 'al-physics-en-2025-i', 2025, 'I', 1, '1.2', 'Units and Dimensions', '1.2.1', 'Identify physical quantities sharing the same dimensional formula.'),
  ('phy-2024-1-q1', 'physics', 'al-physics-en-2024-i', 2024, 'I', 1, '1.2', 'Units and Dimensions', '1.2.1', 'Dimensional analysis of derived SI quantities.'),
  ('phy-2024-1-q2', 'physics', 'al-physics-en-2024-i', 2024, 'I', 2, '2.1', 'Kinematics', '2.1.3', 'Velocity-time graph area and displacement analysis.'),
  ('phy-2023-1-q1', 'physics', 'al-physics-en-2023-i', 2023, 'I', 1, '1.2', 'Units and Dimensions', '1.2.1', 'Dimensions of universal constants and mechanical quantities.'),
  ('phy-2026-2-q1', 'physics', 'al-physics-en-2026-ii', 2026, 'II', 1, '1.3', 'Measuring Instruments', '1.3.3', 'Structured practical question on micrometer screw gauge / Vernier measurements.'),
  ('phy-2026-2-q2', 'physics', 'al-physics-en-2026-ii', 2026, 'II', 2, '2.4', 'Work, Energy and Power', '2.4.2', 'Conservation of mechanical energy and work-energy theorem on an inclined plane.'),
  ('chem-2026-1-q1', 'chemistry', 'al-chemistry-en-2026-i', 2026, 'I', 1, '1.1', 'Atomic Structure', '1.1.2', 'Quantum numbers, orbital shapes, and electronic configuration exceptions.'),
  ('chem-2026-1-q2', 'chemistry', 'al-chemistry-en-2026-i', 2026, 'I', 2, '2.1', 'Chemical Bonding', '2.1.3', 'VSEPR geometry, hybridization, and dipole moment comparison.'),
  ('chem-2025-1-q1', 'chemistry', 'al-chemistry-en-2025-i', 2025, 'I', 1, '1.1', 'Atomic Structure', '1.1.2', 'Ionization energy trends across Period 2 and Period 3.'),
  ('chem-2024-1-q1', 'chemistry', 'al-chemistry-en-2024-i', 2024, 'I', 1, '1.1', 'Atomic Structure', '1.1.1', 'Emission spectrum of hydrogen and Rydberg transitions.'),
  ('chem-2026-2-q1', 'chemistry', 'al-chemistry-en-2026-ii', 2026, 'II', 1, '2.1', 'Chemical Bonding', '2.1.4', 'Structured question on Lewis structures, resonance, and intermolecular forces.'),
  ('chem-2026-2-q5', 'chemistry', 'al-chemistry-en-2026-ii', 2026, 'II', 5, '6.1', 'Chemical Energetics', '6.1.2', 'Born-Haber cycle and Hess''s law enthalpy calculation.'),
  ('bio-2026-1-q1', 'biology', 'al-biology-en-2026-i', 2026, 'I', 1, '2.1', 'Chemical & Cellular Basis of Life', '2.1.1', 'Structure and properties of water, carbohydrates, and lipids.'),
  ('bio-2025-1-q1', 'biology', 'al-biology-en-2025-i', 2025, 'I', 1, '2.1', 'Chemical & Cellular Basis of Life', '2.1.2', 'Protein folding levels and enzyme active-site specificity.'),
  ('math-2026-1-q1', 'combined-mathematics', 'al-combined-maths-2026-i', 2026, 'I', 1, '1.1', 'Real Numbers & Polynomials', '1.1.2', 'Remainder theorem, factor theorem, and partial fractions.'),
  ('ict-2026-1-q1', 'ict', 'al-ict-2026-i', 2026, 'I', 1, '1.1', 'Concept of ICT', '1.1.1', 'Data vs information, processing cycle, and number system conversions.');

-- Trilingual Technical Glossary (English / Sinhala / Tamil)
INSERT OR IGNORE INTO glossary_term(id, subject_id, en, si, ta, definition_en, formula, unit_code) VALUES
  ('gl-phy-1', 'physics', 'Acceleration', 'ත්වරණය', 'ஆர்முடுகல்', 'Rate of change of velocity with respect to time.', 'a = dv/dt', '2.1'),
  ('gl-phy-2', 'physics', 'Momentum', 'ගම්‍යතාව', 'உந்தம்', 'Product of an object''s mass and velocity.', 'p = mv', '2.2'),
  ('gl-phy-3', 'physics', 'Surface tension', 'පෘෂ්ඨික ආතතිය', 'மேற்பரப்பு இழுவிசை', 'Force per unit length acting perpendicular to a line on a liquid surface.', 'T = F/L', '2.7'),
  ('gl-phy-4', 'physics', 'Electric potential', 'විද්‍යුත් විභවය', 'மின் அழுத்தம்', 'Work done per unit positive charge in bringing it from infinity to a point.', 'V = W/q', '7.2'),
  ('gl-phy-5', 'physics', 'Magnetic flux', 'චුම්බක ස්‍රාවය', 'காந்தப் பாயம்', 'Product of magnetic flux density normal to a surface and its area.', 'Phi = B A cos(theta)', '8.2'),
  ('gl-chem-1', 'chemistry', 'Electronegativity', 'විද්‍යුත් ඍණතාව', 'மின்னெதிர்த்தன்மை', 'Tendency of an atom in a covalent bond to attract shared electrons.', NULL, '2.1'),
  ('gl-chem-2', 'chemistry', 'Enthalpy change', 'එන්තැල්පි විපර්යාසය', 'வெப்பவுள்ளுறை மாற்றம்', 'Heat absorbed or released at constant pressure.', 'Delta H = H_products - H_reactants', '6.1'),
  ('gl-chem-3', 'chemistry', 'Chemical equilibrium', 'රසායනික සමතුලිතතාව', 'இரசாயனச் சமநிலை', 'State where forward and reverse reaction rates are equal.', 'Kc = [C]^c[D]^d / [A]^a[B]^b', '8.1'),
  ('gl-chem-4', 'chemistry', 'Nucleophile', 'නියුක්ලියෝෆයිලය', 'கருநாடி', 'Electron-pair donor species that attacks an electron-deficient centre.', NULL, '10.2'),
  ('gl-bio-1', 'biology', 'Homeostasis', 'සමස්ථිතිය', 'ஒருசீர்த்திடநிலை', 'Maintenance of a stable internal environment in an organism.', NULL, '5.4'),
  ('gl-bio-2', 'biology', 'Transcription', 'ප්‍රතිලේඛනය', 'படியெடுத்தல்', 'Synthesis of mRNA from a DNA template strand catalysed by RNA polymerase.', NULL, '7.2'),
  ('gl-bio-3', 'biology', 'Osmosis', 'ආස්‍රැතිය', 'பிரசாரணம்', 'Net movement of water molecules across a selectively permeable membrane down water potential gradient.', NULL, '2.4'),
  ('gl-math-1', 'combined-mathematics', 'Derivative', 'ව්‍යුත්පන්නය', 'வகைக்கெழு', 'Instantaneous rate of change of a function with respect to a variable.', 'f''(x) = lim(h->0) [f(x+h)-f(x)]/h', '1.6'),
  ('gl-math-2', 'combined-mathematics', 'Determinant', 'නිශ්චායකය', 'துணிகோவை', 'Scalar value computed from a square matrix indicating invertibility.', 'det(A) = ad - bc', '1.4'),
  ('gl-ict-1', 'ict', 'Normalization', 'ප්‍රමතකරණය', 'சீராக்கம்', 'Organizing relational database tables to reduce redundancy and dependency anomalies.', NULL, '7.2'),
  ('gl-ict-2', 'ict', 'Subnet mask', 'උපජාල ආවරණය', 'உபவலை மறைப்பு', '32-bit mask dividing an IPv4 address into network and host portions.', NULL, '6.2');
