-- Local demonstration content. This file is separate from deployable migrations.
INSERT OR IGNORE INTO country VALUES('lk','Sri Lanka');
INSERT OR IGNORE INTO board VALUES('doe-lk','lk','Department of Examinations, Sri Lanka');
INSERT OR IGNORE INTO qualification VALUES('gce','doe-lk','General Certificate of Education');
INSERT OR IGNORE INTO examination VALUES('al','gce','G.C.E. Advanced Level',1);
INSERT OR IGNORE INTO examination VALUES('ol','gce','G.C.E. Ordinary Level',0);
INSERT OR IGNORE INTO syllabus(id,exam_id,label,status,demo) VALUES('al-demo','al','A/L demonstration curriculum','published',1);
INSERT OR IGNORE INTO stream VALUES('bio','al-demo','Biological Science',1);
INSERT OR IGNORE INTO stream VALUES('physical','al-demo','Physical Science',1);
INSERT OR IGNORE INTO stream VALUES('commerce','al-demo','Commerce',1);
INSERT OR IGNORE INTO stream VALUES('engineering','al-demo','Engineering Technology',1);
INSERT OR IGNORE INTO stream VALUES('biosystems','al-demo','Biosystems Technology',1);
INSERT OR IGNORE INTO stream VALUES('arts','al-demo','Arts',1);
INSERT OR IGNORE INTO subject VALUES('biology','Biology','sage');
INSERT OR IGNORE INTO syllabus_subject VALUES('al-demo','biology','en');
INSERT OR IGNORE INTO stream_subject VALUES('bio','biology');
INSERT OR IGNORE INTO unit VALUES('biology-u','al-demo','biology','en','Cell biology',1);
INSERT OR IGNORE INTO topic VALUES('biology-t','biology-u',NULL,'The structure of cells',1);
INSERT OR IGNORE INTO outcome VALUES('biology-o','biology-t','DEMO-01','Describe how selected organelles support cellular functions.');
INSERT OR IGNORE INTO lesson(id,topic_id,title,summary,body,minutes,position,status) VALUES('biology-l','biology-t','A tour of the cell','Explore the structures that keep a cell running.','A eukaryotic cell is organized into compartments. The plasma membrane regulates movement between the cell and its surroundings. The nucleus houses most of the cell’s DNA. Ribosomes build proteins. Mitochondria produce much of the ATP used by many eukaryotic cells.

Worked example
A muscle cell has a high demand for ATP. Many mitochondria help meet that demand through aerobic respiration.

Check your understanding
Which structure makes proteins, and how is that role different from releasing usable energy?',8,1,'published');
INSERT OR IGNORE INTO lesson_outcome VALUES('biology-l','biology-o');
INSERT OR IGNORE INTO question(id,topic_id,prompt,options,answer,explanation,status) VALUES('biology-q','biology-t','Where are proteins assembled?','["Ribosomes", "Nucleus", "Mitochondria", "Plasma membrane"]',0,'Ribosomes link amino acids together during translation.','published');
INSERT OR IGNORE INTO flashcard VALUES('biology-f','biology-t','What is the role of the plasma membrane?','It selectively regulates the movement of substances across the cell boundary.','published');
INSERT OR IGNORE INTO subject VALUES('chemistry','Chemistry','lilac');
INSERT OR IGNORE INTO syllabus_subject VALUES('al-demo','chemistry','en');
INSERT OR IGNORE INTO stream_subject VALUES('bio','chemistry');
INSERT OR IGNORE INTO stream_subject VALUES('physical','chemistry');
INSERT OR IGNORE INTO unit VALUES('chemistry-u','al-demo','chemistry','en','Atomic structure',1);
INSERT OR IGNORE INTO topic VALUES('chemistry-t','chemistry-u',NULL,'Atoms and isotopes',1);
INSERT OR IGNORE INTO outcome VALUES('chemistry-o','chemistry-t','DEMO-01','Determine proton and neutron counts from isotope notation.');
INSERT OR IGNORE INTO lesson(id,topic_id,title,summary,body,minutes,position,status) VALUES('chemistry-l','chemistry-t','Inside the atom','Use atomic and mass numbers to read isotope notation.','The atomic number equals the number of protons. The mass number counts protons and neutrons together. Isotopes of the same element have the same number of protons and different numbers of neutrons.

Worked example
Carbon-14 has six protons and 14 − 6 = 8 neutrons.',8,1,'published');
INSERT OR IGNORE INTO lesson_outcome VALUES('chemistry-l','chemistry-o');
INSERT OR IGNORE INTO question(id,topic_id,prompt,options,answer,explanation,status) VALUES('chemistry-q','chemistry-t','How many neutrons does carbon-13 have?','["6", "7", "13", "19"]',1,'Carbon has atomic number 6, so carbon-13 has 13 − 6 = 7 neutrons.','published');
INSERT OR IGNORE INTO flashcard VALUES('chemistry-f','chemistry-t','What do isotopes of one element share?','They have the same atomic number, which is the number of protons.','published');
INSERT OR IGNORE INTO subject VALUES('physics','Physics','blue');
INSERT OR IGNORE INTO syllabus_subject VALUES('al-demo','physics','en');
INSERT OR IGNORE INTO stream_subject VALUES('bio','physics');
INSERT OR IGNORE INTO stream_subject VALUES('physical','physics');
INSERT OR IGNORE INTO unit VALUES('physics-u','al-demo','physics','en','Mechanics',1);
INSERT OR IGNORE INTO topic VALUES('physics-t','physics-u',NULL,'Motion in one dimension',1);
INSERT OR IGNORE INTO outcome VALUES('physics-o','physics-t','DEMO-01','Relate displacement, time and velocity in simple cases.');
INSERT OR IGNORE INTO lesson(id,topic_id,title,summary,body,minutes,position,status) VALUES('physics-l','physics-t','Understanding motion','Interpret direction and displacement along a line.','Displacement is a change in position with direction. Average velocity is displacement divided by elapsed time. Average speed uses total distance instead.

Worked example
Walk 12 m east and then 4 m west in 4 seconds. Your displacement is 8 m east and your average velocity is 2 m/s east.',8,1,'published');
INSERT OR IGNORE INTO lesson_outcome VALUES('physics-l','physics-o');
INSERT OR IGNORE INTO question(id,topic_id,prompt,options,answer,explanation,status) VALUES('physics-q','physics-t','A runner finishes a lap at their starting point. What is their average velocity?','["The same as their average speed", "Zero", "One lap per second", "It cannot be determined"]',1,'Total displacement is zero, so average velocity is zero.','published');
INSERT OR IGNORE INTO flashcard VALUES('physics-f','physics-t','How is average velocity calculated?','Divide the displacement by the elapsed time.','published');
INSERT OR IGNORE INTO subject VALUES('combined-mathematics','Combined Mathematics','peach');
INSERT OR IGNORE INTO syllabus_subject VALUES('al-demo','combined-mathematics','en');
INSERT OR IGNORE INTO stream_subject VALUES('physical','combined-mathematics');
INSERT OR IGNORE INTO unit VALUES('combined-mathematics-u','al-demo','combined-mathematics','en','Functions and graphs',1);
INSERT OR IGNORE INTO topic VALUES('combined-mathematics-t','combined-mathematics-u',NULL,'Linear functions',1);
INSERT OR IGNORE INTO outcome VALUES('combined-mathematics-o','combined-mathematics-t','DEMO-01','Interpret the slope and intercept of a linear function.');
INSERT OR IGNORE INTO lesson(id,topic_id,title,summary,body,minutes,position,status) VALUES('combined-mathematics-l','combined-mathematics-t','Reading straight-line graphs','Connect a line’s equation to its graph.','A straight-line graph can be written as y = mx + c when it is not vertical. The slope m measures the change in y per unit change in x. The y-intercept c is the value of y when x is zero.

Worked example
For y = 3x − 2, the slope is 3 and the y-intercept is −2.',8,1,'published');
INSERT OR IGNORE INTO lesson_outcome VALUES('combined-mathematics-l','combined-mathematics-o');
INSERT OR IGNORE INTO question(id,topic_id,prompt,options,answer,explanation,status) VALUES('combined-mathematics-q','combined-mathematics-t','What is the slope of y = −2x + 5?','["5", "2", "−2", "−5"]',2,'The slope is the coefficient of x, which is −2.','published');
INSERT OR IGNORE INTO flashcard VALUES('combined-mathematics-f','combined-mathematics-t','What does the y-intercept represent?','The y-coordinate where the graph crosses the y-axis.','published');

INSERT OR IGNORE INTO question(id,topic_id,prompt,options,answer,explanation,status,audience) VALUES
('checkpoint-1','biology-t','Which cell structure contains most eukaryotic DNA?','["Nucleus","Plasma membrane","Ribosome","Cell wall"]',0,'Most DNA is housed in the nucleus.','published','assessment'),
('checkpoint-2','chemistry-t','An atom has atomic number 8 and mass number 18. How many neutrons does it have?','["8","18","10","26"]',2,'The neutron count is the mass number minus the atomic number.','published','assessment'),
('checkpoint-3','physics-t','An object moves 6 m east and then 2 m west. What is its displacement?','["8 m east","4 m west","8 m west","4 m east"]',3,'Displacement along the east axis is 6 − 2 = 4 m.','published','assessment'),
('checkpoint-4','combined-mathematics-t','Where does y = 4x + 1 meet the y-axis?','["(1, 0)","(0, 1)","(4, 0)","(0, 4)"]',1,'At the y-axis x equals zero, so y equals one.','published','assessment');
INSERT OR IGNORE INTO assessment(id,syllabus_id,locale,title,minutes,status) VALUES('science-demo','al-demo','en','Science and mathematics checkpoint',8,'published');
DELETE FROM assessment_question WHERE assessment_id='science-demo' AND question_id IN ('biology-q','chemistry-q','physics-q','combined-mathematics-q');
INSERT OR IGNORE INTO assessment_question VALUES('science-demo','checkpoint-1',1),('science-demo','checkpoint-2',2),('science-demo','checkpoint-3',3),('science-demo','checkpoint-4',4);
INSERT OR IGNORE INTO resource(id,lesson_id,title,kind,owner,license,source_url,object_key,status,content_type,access)
VALUES('physics-demo-revision','physics-l','Motion in one dimension · revision note','revision-note','Original demonstration material','Local demonstration use','/subjects/physics#physics-l','demo/physics-motion.txt','published','text/plain','public');
