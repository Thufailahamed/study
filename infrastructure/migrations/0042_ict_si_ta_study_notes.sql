-- A/L ICT (Sinhala & Tamil media) core study notes

INSERT OR IGNORE INTO subject (id, name, theme) VALUES ('ict', 'ICT', 'blue');
INSERT OR IGNORE INTO syllabus_subject (syllabus_id, subject_id, locale) VALUES ('al-nie-2017', 'ict', 'si');
INSERT OR IGNORE INTO syllabus_subject (syllabus_id, subject_id, locale) VALUES ('al-nie-2017', 'ict', 'ta');

-- Sinhala
INSERT OR REPLACE INTO unit (id, syllabus_id, subject_id, locale, title, position) VALUES
  ('al-nie-2017-ict-si-u1', 'al-nie-2017', 'ict', 'si', 'ඒකකය 1–3: තොරතුරු, පරිගණක හා දත්ත නිරූපණය', 1),
  ('al-nie-2017-ict-si-u2', 'al-nie-2017', 'ict', 'si', 'ඒකකය 6–8: ජාලකරණය හා දත්ත සමුදා කළමනාකරණය', 2);

INSERT OR REPLACE INTO topic (id, unit_id, parent_id, title, position) VALUES
  ('al-nie-2017-ict-si-t1', 'al-nie-2017-ict-si-u1', NULL, 'දත්ත, තොරතුරු හා සංඛ්‍යා පද්ධති', 1),
  ('al-nie-2017-ict-si-t2', 'al-nie-2017-ict-si-u2', NULL, 'IP යොමුකරණය හා ප්‍රමතකරණය (Normalization)', 1);

INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES
  ('al-nie-2017-ict-si-1-1', 'al-nie-2017-ict-si-t1', '1.1 දත්ත, තොරතුරු හා ද්වීමය සංඛ්‍යා', 'දත්ත සහ තොරතුරු අතර වෙනස හා ද්වීමය/ෂඩ්දශම පරිවර්තන.', '• **දත්ත:** සකස් නොකළ මූලික කරුණු හා සංඛ්‍යා වේ.
• **තොරතුරු:** අර්ථවත් ලෙස සකස් කළ දත්ත වේ.
• ද්වීමය ($Base\ 2$), අෂ්ටම ($Base\ 8$), දශම ($Base\ 10$), ෂඩ්දශම ($Base\ 16$) පරිවර්තන.', 20, 1, 'published', 1, NULL),
  ('al-nie-2017-ict-si-2-1', 'al-nie-2017-ict-si-t2', '2.1 සම්බන්ධතා දත්ත සමුදා හා 1NF–3NF ප්‍රමතකරණය', 'ප්‍රාථමික යතුරු, ආගන්තුක යතුරු හා ප්‍රමතකරණ අදියර.', '• **1NF:** පරමාණුක (Atomic) අගයන් පමණක් තිබීම.
• **2NF:** අර්ධ පරායත්තතා ඉවත් කිරීම.
• **3NF:** සංක්‍රාන්ති පරායත්තතා ඉවත් කිරීම.', 20, 1, 'published', 1, NULL);

-- Tamil
INSERT OR REPLACE INTO unit (id, syllabus_id, subject_id, locale, title, position) VALUES
  ('al-nie-2017-ict-ta-u1', 'al-nie-2017', 'ict', 'ta', 'அலகு 1–3: தகவல், கணினி மற்றும் தரவுப் பிரதிநிதித்துவம்', 1),
  ('al-nie-2017-ict-ta-u2', 'al-nie-2017', 'ict', 'ta', 'அலகு 6–8: வலையமைப்பு மற்றும் தரவுத்தள முகாமைத்துவம்', 2);

INSERT OR REPLACE INTO topic (id, unit_id, parent_id, title, position) VALUES
  ('al-nie-2017-ict-ta-t1', 'al-nie-2017-ict-ta-u1', NULL, 'தரவு, தகவல் மற்றும் எண் முறைமைகள்', 1),
  ('al-nie-2017-ict-ta-t2', 'al-nie-2017-ict-ta-u2', NULL, 'IP முகவரியிடல் மற்றும் சீராக்கம் (Normalization)', 1);

INSERT OR REPLACE INTO lesson (id, topic_id, title, summary, body, minutes, position, status, version, source_url) VALUES
  ('al-nie-2017-ict-ta-1-1', 'al-nie-2017-ict-ta-t1', '1.1 தரவு, தகவல் மற்றும் இரும எண்கள்', 'தரவு-தகவல் வேறுபாடு மற்றும் எண் முறைமை மாற்றங்கள்.', '• **தரவு (Data):** முறைப்படுத்தப்படாத மூல உண்மைகள்.
• **தகவல் (Information):** அர்த்தமுள்ளதாக முறைப்படுத்தப்பட்ட தரவு.
• இருமம் (Base 2), எண்மம் (Base 8), பதின்மம் (Base 10), பதினாறுமம் (Base 16).', 20, 1, 'published', 1, NULL),
  ('al-nie-2017-ict-ta-2-1', 'al-nie-2017-ict-ta-t2', '2.1 தொடர்புத் தரவுத்தளங்களும் 1NF–3NF சீராக்கமும்', 'முதன்மைச் சாவி, அந்நியச் சாவி மற்றும் சீராக்க நிலைகள்.', '• **1NF:** அணுத்தன்மை கொண்ட (Atomic) மதிப்புகள்.
• **2NF:** பகுதிச் சார்புகளை நீக்குதல்.
• **3NF:** இடைநிலைச் சார்புகளை நீக்குதல்.', 20, 1, 'published', 1, NULL);
