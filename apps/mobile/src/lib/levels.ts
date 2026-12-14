import type { IconName } from "@/components/icons";

/**
 * Study levels across the Sri Lankan school system. Subjects follow the national curriculum for each stage.
 * `live` marks a subject whose notes the API already serves (its id matches a catalogue subject id).
 */
export type LevelId = "primary" | "scholarship" | "junior" | "ol" | "al";

export interface LevelSubject {
  id: string;
  name: string;
  blurb: string;
  icon: IconName;
  group: string;
  live?: boolean;
}

export interface Level {
  id: LevelId;
  name: string;
  short: string;
  grades: number[];
  exam: string | null;
  tagline: string;
  icon: IconName;
  tint: string;
  soft: string;
  grad: [string, string];
  subjects: LevelSubject[];
}

const s = (group: string, id: string, name: string, blurb: string, icon: IconName, live = false): LevelSubject =>
  ({ group, id, name, blurb, icon, live });

export const levels: Level[] = [
  {
    id: "primary", name: "Primary", short: "Grade 1–5", grades: [1, 2, 3, 4, 5], exam: null,
    tagline: "Reading, numbers and the world around us",
    icon: "sparkle", tint: "#F5A524", soft: "#FDF2DB", grad: ["#FDEBC8", "#FFF8EA"],
    subjects: [
      s("Core", "primary-mathematics", "Mathematics", "Numbers, shapes and measuring", "calculator"),
      s("Core", "primary-first-language", "First Language", "Sinhala or Tamil reading and writing", "pen"),
      s("Core", "primary-english", "English", "Words, phonics and simple sentences", "globe"),
      s("Core", "primary-environment", "Environment", "Environment related activities", "leaf"),
      s("Core", "primary-religion", "Religion", "Values and religious studies", "heart"),
      s("Core", "primary-second-language", "Second Language", "Sinhala or Tamil as a second language", "mail"),
    ],
  },
  {
    id: "scholarship", name: "Scholarship", short: "Scholarship", grades: [5], exam: "Grade 5 Scholarship",
    tagline: "Practice for both scholarship papers",
    icon: "trophy", tint: "#EF6F8E", soft: "#FDE6EC", grad: ["#FCD9E2", "#FFF3F6"],
    subjects: [
      s("Exam papers", "scholarship-paper-1", "Paper I", "General ability and reasoning", "compass"),
      s("Exam papers", "scholarship-paper-2", "Paper II", "Language, maths and environment", "pen"),
      s("Practice by topic", "scholarship-mathematics", "Mathematics", "Problem solving drills", "calculator"),
      s("Practice by topic", "scholarship-language", "Language", "Comprehension and grammar", "book"),
      s("Practice by topic", "scholarship-environment", "Environment", "General knowledge of our world", "leaf"),
      s("Practice by topic", "scholarship-iq", "IQ & Patterns", "Sequences, shapes and logic", "layers"),
    ],
  },
  {
    id: "junior", name: "Junior Secondary", short: "Grade 6–9", grades: [6, 7, 8, 9], exam: null,
    tagline: "Build strong foundations before O/L",
    icon: "compass", tint: "#2FB3A8", soft: "#DDF5F2", grad: ["#D2F2EE", "#F1FBF9"],
    subjects: [
      s("Core", "junior-mathematics", "Mathematics", "Algebra, geometry and statistics", "calculator"),
      s("Core", "junior-science", "Science", "Living things, matter and energy", "flask"),
      s("Core", "junior-english", "English", "Reading, writing and grammar", "globe"),
      s("Core", "junior-first-language", "First Language", "Sinhala or Tamil literature", "pen"),
      s("Core", "junior-history", "History", "Sri Lanka and the world", "clock"),
      s("Core", "junior-geography", "Geography", "Maps, climate and resources", "compass"),
      s("More subjects", "junior-civics", "Civic Education", "Citizenship and governance", "shield"),
      s("More subjects", "junior-ict", "ICT", "Computers and digital skills", "cpu"),
      s("More subjects", "junior-health", "Health & PE", "Healthy living and sport", "heart"),
      s("More subjects", "junior-pts", "Practical Skills", "Practical and technical skills", "layers"),
      s("More subjects", "junior-aesthetic", "Aesthetics", "Art, music and dance", "palette"),
      s("More subjects", "junior-religion", "Religion", "Values and religious studies", "heart"),
    ],
  },
  {
    id: "ol", name: "Ordinary Level", short: "G.C.E. O/L", grades: [10, 11], exam: "G.C.E. O/L",
    tagline: "Core subjects and your three baskets",
    icon: "star", tint: "#5B8DEF", soft: "#E2EBFD", grad: ["#DCE6FD", "#F3F6FF"],
    subjects: [
      s("Core subjects", "ol-mathematics", "Mathematics", "Algebra, geometry and graphs", "calculator"),
      s("Core subjects", "ol-science", "Science", "Biology, chemistry and physics", "flask"),
      s("Core subjects", "ol-english", "English", "Language and comprehension", "globe"),
      s("Core subjects", "ol-first-language", "First Language", "Sinhala or Tamil language and literature", "pen"),
      s("Core subjects", "ol-history", "History", "Sri Lankan and world history", "clock"),
      s("Core subjects", "ol-religion", "Religion", "Buddhism, Hinduism, Islam or Christianity", "heart"),
      s("Basket subjects", "ol-commerce", "Business & Accounting", "Trade, accounts and enterprise", "briefcase"),
      s("Basket subjects", "ol-geography", "Geography", "Physical and human geography", "compass"),
      s("Basket subjects", "ol-civics", "Civic Education", "Citizenship and governance", "shield"),
      s("Basket subjects", "ol-ict", "ICT", "Information and communication technology", "cpu"),
      s("Basket subjects", "ol-art", "Art", "Drawing, painting and design", "palette"),
      s("Basket subjects", "ol-health", "Health & PE", "Health and physical education", "heart"),
    ],
  },
  {
    id: "al", name: "Advanced Level", short: "G.C.E. A/L", grades: [12, 13], exam: "G.C.E. A/L",
    tagline: "Stream subjects mapped to the NIE syllabus",
    icon: "grad", tint: "#7C5CFA", soft: "#EDE4FE", grad: ["#E6DAFE", "#F7F2FF"],
    subjects: [
      s("Science", "biology", "Biology", "Cells, genetics, physiology and ecology", "sparkle", true),
      s("Science", "chemistry", "Chemistry", "Atomic structure to organic reactions", "flask", true),
      s("Science", "physics", "Physics", "Mechanics, waves, fields and matter", "star", true),
      s("Science", "combined-mathematics", "Combined Maths", "Pure and applied mathematics", "calculator", true),
      s("Commerce", "al-accounting", "Accounting", "Financial and cost accounting", "chart"),
      s("Commerce", "al-business-studies", "Business Studies", "Management and enterprise", "briefcase"),
      s("Commerce", "al-economics", "Economics", "Micro and macro economics", "chart"),
      s("Technology", "al-ict", "ICT", "Programming, networks and systems", "cpu"),
      s("Technology", "al-engineering-technology", "Engineering Tech", "Mechanical, civil and electrical", "layers"),
      s("Technology", "al-sft", "Science for Tech", "Science behind technology", "flask"),
      s("Arts", "al-political-science", "Political Science", "Government and political theory", "shield"),
      s("Arts", "al-geography", "Geography", "Physical and human geography", "compass"),
      s("Common", "al-general-english", "General English", "English for A/L students", "globe"),
    ],
  },
];

export const levelById = (id: LevelId) => levels.find((level) => level.id === id) ?? levels[levels.length - 1];

/** The level a grade belongs to. Grade 5 maps to Scholarship, since that is the exam year. */
export const levelForGrade = (grade: number): LevelId =>
  grade <= 4 ? "primary" : grade === 5 ? "scholarship" : grade <= 9 ? "junior" : grade <= 11 ? "ol" : "al";

export const gradeLabel = (grade: number) => `Grade ${grade}`;

/** Short line describing where the student is, e.g. "Grade 10 · G.C.E. O/L". */
export const levelLine = (id: LevelId, grade: number) => {
  const level = levelById(id);
  if (level.exam?.startsWith("Grade")) return level.exam;
  return `${gradeLabel(grade)} · ${level.exam ?? level.name}`;
};

export const groupSubjects = (subjects: LevelSubject[]) => {
  const groups = new Map<string, LevelSubject[]>();
  for (const subject of subjects) groups.set(subject.group, [...(groups.get(subject.group) ?? []), subject]);
  return [...groups.entries()].map(([title, items]) => ({ title, items }));
};
