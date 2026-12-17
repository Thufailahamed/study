-- A/L Combined Mathematics (Pure & Applied) study notes (English, Sinhala, Tamil)

INSERT OR IGNORE INTO subject (id, name, theme) VALUES ('combined-mathematics', 'Combined Mathematics', 'peach');
INSERT OR IGNORE INTO syllabus_subject (syllabus_id, subject_id, locale) VALUES ('al-nie-2017', 'combined-mathematics', 'en');
INSERT OR IGNORE INTO syllabus_subject (syllabus_id, subject_id, locale) VALUES ('al-nie-2017', 'combined-mathematics', 'si');
INSERT OR IGNORE INTO syllabus_subject (syllabus_id, subject_id, locale) VALUES ('al-nie-2017', 'combined-mathematics', 'ta');
INSERT OR IGNORE INTO stream_subject (stream_id, subject_id) VALUES ('physical', 'combined-mathematics');

-- English units & lessons
INSERT OR REPLACE INTO unit (id, syllabus_id, subject_id, locale, title, position) VALUES
  ('al-nie-2017-maths-en-u1', 'al-nie-2017', 'combined-mathematics', 'en', 'Pure: Real Numbers, Polynomials & Rational Functions', 1),
  ('al-nie-2017-maths-en-u2', 'al-nie-2017', 'combined-mathematics', 'en', 'Pure: Differential & Integral Calculus', 2),
  ('al-nie-2017-maths-en-u3', 'al-nie-2017', 'combined-mathematics', 'en', 'Applied: Kinematics & Newton''s Laws', 3),
  ('al-nie-2017-maths-en-u4', 'al-nie-2017', 'combined-mathematics', 'en', 'Applied: Probability & Statistics', 4);

INSERT OR REPLACE INTO topic (id, unit_id, parent_id, title, position) VALUES
  ('al-nie-2017-maths-en-t1', 'al-nie-2017-maths-en-u1', NULL, 'Polynomials, Remainder Theorem & Partial Fractions', 1),
  ('al-nie-2017-maths-en-t2', 'al-nie-2017-maths-en-u2', NULL, 'Limits, Derivatives & Integration Techniques', 1),
  ('al-nie-2017-maths-en-t3', 'al-nie-2017-maths-en-u3', NULL, 'Rectilinear Motion, Projectiles & Connected Particles', 1),
  ('al-nie-2017-maths-en-t4', 'al-nie-2017-maths-en-u4', NULL, 'Conditional Probability & Discrete Distributions', 1);

INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES
  ('al-nie-2017-maths-en-1-1', 'al-nie-2017-maths-en-t1', '1.1 Remainder & Factor Theorems, Partial Fractions', 'Decomposing rational functions and solving polynomial equations.', 'Core concept
• **Remainder Theorem:** When a polynomial $P(x)$ is divided by $(ax - b)$, the remainder is $P(b/a)$.
• **Factor Theorem:** $(ax - b)$ is a factor of $P(x)$ if and only if $P(b/a) = 0$.
• **Partial Fractions:** Ensure degree(numerator) < degree(denominator) before decomposing into linear and irreducible quadratic factors.

Worked example
Divide $2x^3 - 3x^2 + x - 5$ by $(x - 2)$: remainder is $2(8) - 3(4) + 2 - 5 = 1$.', 20, 1, 'published', 1, NULL),
  ('al-nie-2017-maths-en-2-1', 'al-nie-2017-maths-en-t2', '2.1 Differentiation & Integration by Parts', 'Product, quotient, chain rules and standard integration methods.', 'Core concept
• **Chain rule:** $\frac{d}{dx}[f(g(x))] = f''(g(x))g''(x)$.
• **Integration by parts:** $\int u\,dv = uv - \int v\,du$ (choose $u$ via LIATE: Log, Inverse trig, Algebraic, Trig, Exponential).
• **Stationary points:** $f''(x) = 0$; use $f''''(x)$ or sign change of $f''(x)$ to classify maxima, minima, and points of inflexion.', 25, 1, 'published', 1, NULL),
  ('al-nie-2017-maths-en-3-1', 'al-nie-2017-maths-en-t3', '3.1 Projectiles & Relative Velocity', 'Resolving 2D motion under uniform gravity and relative velocity vectors.', 'Core concept
• Horizontal motion: $x = (u\cos\alpha)t$ (constant velocity).
• Vertical motion: $y = (u\sin\alpha)t - \frac{1}{2}gt^2$.
• Time of flight $T = \frac{2u\sin\alpha}{g}$, Horizontal range $R = \frac{u^2\sin 2\alpha}{g}$.', 25, 1, 'published', 1, NULL),
  ('al-nie-2017-maths-en-4-1', 'al-nie-2017-maths-en-t4', '4.1 Conditional Probability & Bayes'' Theorem', 'Independent events, tree diagrams, and conditional probability.', 'Core concept
• $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$ for $P(B) > 0$.
• Events $A$ and $B$ are independent iff $P(A \cap B) = P(A)P(B)$.
• Total probability: $P(B) = \sum_i P(A_i)P(B \mid A_i)$.', 20, 1, 'published', 1, NULL);

-- Sinhala units & lessons
INSERT OR REPLACE INTO unit (id, syllabus_id, subject_id, locale, title, position) VALUES
  ('al-nie-2017-maths-si-u1', 'al-nie-2017', 'combined-mathematics', 'si', 'ශුද්ධ ගණිතය: බහුපද ශ්‍රිත හා අවකලනය', 1),
  ('al-nie-2017-maths-si-u2', 'al-nie-2017', 'combined-mathematics', 'si', 'ව්‍යවහාරික ගණිතය: චලිතය හා සම්භාවිතාව', 2);

INSERT OR REPLACE INTO topic (id, unit_id, parent_id, title, position) VALUES
  ('al-nie-2017-maths-si-t1', 'al-nie-2017-maths-si-u1', NULL, 'ශේෂ ප්‍රමේයය, භාගික භින්න හා අවකලනය', 1),
  ('al-nie-2017-maths-si-t2', 'al-nie-2017-maths-si-u2', NULL, 'ප්‍රක්ෂිප්ත චලිතය හා සම්භාවිතාව', 1);

INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES
  ('al-nie-2017-maths-si-1-1', 'al-nie-2017-maths-si-t1', '1.1 ශේෂ ප්‍රමේයය හා අවකලනය', 'බහුපද ශ්‍රිත බෙදීමේ ශේෂය සහ මූලික අවකලන නීති.', '• $P(x)$ බහුපදය $(x - a)$ මගින් බෙදූ විට ශේෂය $P(a)$ වේ.
• $P(a) = 0$ නම් $(x - a)$ යනු $P(x)$ හි සාධකයකි.
• දාම නීතිය: $\frac{d}{dx}[f(g(x))] = f''(g(x))g''(x)$.', 20, 1, 'published', 1, NULL),
  ('al-nie-2017-maths-si-2-1', 'al-nie-2017-maths-si-t2', '2.1 ප්‍රක්ෂිප්ත හා සාපේක්ෂ ප්‍රවේගය', 'ගුරුත්වය යටතේ ද්විමාන චලිතය සහ සාපේක්ෂ ප්‍රවේගය.', '• තිරස් පරාසය $R = \frac{u^2\sin 2\alpha}{g}$.
• පියාසර කාලය $T = \frac{2u\sin\alpha}{g}$.', 20, 1, 'published', 1, NULL);

-- Tamil units & lessons
INSERT OR REPLACE INTO unit (id, syllabus_id, subject_id, locale, title, position) VALUES
  ('al-nie-2017-maths-ta-u1', 'al-nie-2017', 'combined-mathematics', 'ta', 'தூய கணிதம்: பல்லுறுப்புக்கோவைகளும் வகையிடலும்', 1),
  ('al-nie-2017-maths-ta-u2', 'al-nie-2017', 'combined-mathematics', 'ta', 'பிரயோக கணிதம்: இயக்கவியலும் நிகழ்தகவும்', 2);

INSERT OR REPLACE INTO topic (id, unit_id, parent_id, title, position) VALUES
  ('al-nie-2017-maths-ta-t1', 'al-nie-2017-maths-ta-u1', NULL, 'மீதித் தேற்றம், பகுதிப் பின்னங்கள் & வகையிடல்', 1),
  ('al-nie-2017-maths-ta-t2', 'al-nie-2017-maths-ta-u2', NULL, 'எறியம் & நிபந்தனை நிகழ்தகவு', 1);

INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES
  ('al-nie-2017-maths-ta-1-1', 'al-nie-2017-maths-ta-t1', '1.1 மீதித் தேற்றமும் வகையிடலும்', 'பல்லுறுப்புக்கோவை வகுத்தல் மற்றும் சங்கிலி விதி.', '• $P(x)$ ஐ $(x - a)$ ஆல் வகுக்கும்போது கிடைக்கும் மீதி $P(a)$ ஆகும்.
• $P(a) = 0$ எனில் $(x - a)$ ஒரு காரணியாகும்.', 20, 1, 'published', 1, NULL),
  ('al-nie-2017-maths-ta-2-1', 'al-nie-2017-maths-ta-t2', '2.1 எறிய இயக்கம் மற்றும் நிகழ்தகவு', 'ஈர்ப்பு விசையின் கீழ் எறிய இயக்கம் மற்றும் நிபந்தனை நிகழ்தகவு.', '• கிடை வீச்சு $R = \frac{u^2\sin 2\alpha}{g}$.
• $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$.', 20, 1, 'published', 1, NULL);
