import { unit, type SubjectSyllabus } from "./types";

const SOURCE = "NIE Primary National Syllabus";

export const primarySyllabus: Record<string, SubjectSyllabus> = {
  "primary-mathematics": {
    source: SOURCE,
    grades: {
      1: [
        unit("Sorting, Matching & Patterns", "Pre-number concepts using everyday objects", ["Grouping by colour, shape & size", "Comparing long/short, heavy/light, full/empty", "Simple repeating patterns"]),
        unit("Numbers 1 to 20", "Counting, reading and writing early numbers", ["Counting objects 1 to 9", "Introducing zero (0)", "Numbers 10 to 20 & place value tens/ones", "Comparing & ordering numbers"]),
        unit("Early Addition & Subtraction", "Combining and taking away within 20", ["Addition without carrying", "Subtraction without borrowing", "Simple oral word problems"]),
        unit("Shapes & Measurement", "Basic 2D shapes, time and money", ["Circle, triangle, square & rectangle", "Day/night & days of the week", "Identifying Sri Lankan coins"]),
      ],
      2: [
        unit("Numbers up to 100", "Place value and number patterns", ["Reading & writing numbers to 100", "Tens and ones place value", "Skip counting by 2s, 5s and 10s", "Odd and even numbers"]),
        unit("Addition & Subtraction", "Two-digit operations with regrouping", ["Addition with carrying up to 99", "Subtraction with borrowing", "Missing number problems"]),
        unit("Intro to Multiplication & Division", "Repeated addition and equal sharing", ["Multiplication tables 2, 3, 4, 5 & 10", "Equal grouping & sharing", "Halves and quarters"]),
        unit("Length, Mass, Time & Money", "Standard and non-standard measurements", ["Measuring length in centimetres", "Reading the clock (hour & half-hour)", "Rupees and cents transactions"]),
      ],
      3: [
        unit("Numbers up to 1,000", "Three-digit place value and rounding", ["Hundreds, tens and ones", "Expanding and ordering 3-digit numbers", "Roman numerals up to XII"]),
        unit("Four Operations", "Multi-digit arithmetic and multiplication tables", ["3-digit addition and subtraction", "Multiplication tables up to 12", "Simple division with remainders"]),
        unit("Fractions", "Understanding parts of a whole", ["Unit fractions: 1/2, 1/3, 1/4, 1/5", "Comparing simple fractions", "Adding like fractions"]),
        unit("Geometry & Data Handling", "2D/3D shapes and simple charts", ["Properties of squares, rectangles & triangles", "Metres & centimetres, kilograms & grams", "Reading pictograms & bar charts"]),
      ],
      4: [
        unit("Numbers up to 10,000", "Four-digit numbers and number properties", ["Thousands, hundreds, tens and ones", "Rounding to nearest 10 and 100", "Factors and multiples"]),
        unit("Operations & Decimals", "Long multiplication, division and tenths", ["Multiplying by 1- and 2-digit numbers", "Long division by 1-digit divisors", "Introductory decimals (tenths)"]),
        unit("Fractions & Percentages", "Equivalent fractions and mixed numbers", ["Equivalent and simplified fractions", "Proper, improper & mixed fractions", "Adding and subtracting fractions"]),
        unit("Perimeter, Area & Time", "Measuring space and duration", ["Perimeter of rectangles and triangles", "Area by counting unit squares", "24-hour clock & calendar calculations"]),
      ],
      5: [
        unit("Large Numbers & Number Theory", "Numbers up to 100,000 and divisibility", ["Place value up to 100,000", "Prime and composite numbers", "HCF and LCM basics", "Number sequences & patterns"]),
        unit("Fractions, Decimals & Ratios", "Operations across number forms", ["All four operations with fractions", "Decimals to hundredths", "Simple ratios and unitary method"]),
        unit("Measurement & Geometry", "Area, volume, angles and symmetry", ["Area of squares and rectangles", "Volume of cubes and cuboids", "Types of angles & lines of symmetry", "Scale drawings & direction"]),
        unit("Problem Solving & Data", "Multi-step word problems and graphs", ["Profit, loss and simple interest basics", "Speed, distance and time", "Interpreting tables and bar graphs"]),
      ],
    },
  },
  "primary-first-language": {
    source: SOURCE,
    grades: {
      1: [
        unit("Listening & Speaking", "Oral expression and classroom communication", ["Following simple instructions", "Picture-based storytelling", "Rhymes, songs and action poems"]),
        unit("Letters & Phonics", "Recognizing vowels, consonants and syllables", ["Letter formation and strokes", "Matching sounds to letters", "Reading two- and three-letter words"]),
        unit("Early Reading & Writing", "Simple words and short sentences", ["Sight words from home and school", "Copying words neatly", "Writing simple 2–3 word sentences"]),
      ],
      2: [
        unit("Reading Fluency", "Short stories, dialogues and poems", ["Reading aloud with expression", "Answering who/what/where questions", "Sequencing story events"]),
        unit("Grammar & Vocabulary", "Building everyday word knowledge", ["Nouns and action verbs", "Singular and plural forms", "Opposites and naming words"]),
        unit("Guided Writing", "Sentence construction and punctuation", ["Using full stops and question marks", "Writing 3–5 sentences on a picture", "Dictation of familiar words"]),
      ],
      3: [
        unit("Comprehension & Literature", "Prose passages and children's poetry", ["Main idea and supporting details", "Reciting and explaining simple poems", "Silent reading habits"]),
        unit("Grammar Foundations", "Parts of speech and tense", ["Nouns, pronouns, verbs and adjectives", "Past, present and future tense", "Synonyms and antonyms"]),
        unit("Paragraph Writing", "Structured short compositions", ["Writing a 5–6 sentence paragraph", "Informal notes and invitations", "Correct spelling and punctuation"]),
      ],
      4: [
        unit("Reading & Appreciation", "Folk tales, biographies and verse", ["Inferring character feelings", "Proverbs and idioms in context", "Summarizing short passages"]),
        unit("Sentence Structure & Grammar", "Compound sentences and agreement", ["Subject-verb agreement", "Conjunctions and prepositions", "Direct speech punctuation"]),
        unit("Creative & Functional Writing", "Letters, descriptions and stories", ["Writing friendly letters", "Descriptive essays on nature & events", "Completing story outlines"]),
      ],
      5: [
        unit("Advanced Comprehension", "Critical reading of prose and poetry", ["Unseen passage comprehension", "Identifying tone and moral lessons", "Vocabulary in context"]),
        unit("Applied Grammar", "Refining accuracy for Grade 5 assessment", ["Active and passive voice basics", "Complex sentences & clauses", "Idioms, proverbs and collective nouns"]),
        unit("Composition & Essays", "Structured essays and formal writing", ["Narrative and descriptive essays", "Formal & informal letter writing", "Summary and dialogue writing"]),
      ],
    },
  },
  "primary-english": {
    source: SOURCE,
    grades: {
      1: [
        unit("Oral English & Greetings", "Everyday classroom English through activity", ["Greetings: Good morning, thank you, please", "Introducing oneself and family", "Classroom commands and action songs"]),
        unit("Alphabet & Phonics", "Letter names, sounds and tracing", ["A–Z recognition and phonics sounds", "Colours, numbers 1–10 and animals", "Tracing and copying letters"]),
      ],
      2: [
        unit("Phonics & Sight Words", "Blending sounds into simple words", ["Short vowel CVC words", "Days of the week and months", "Reading short picture captions"]),
        unit("Simple Sentences", "Speaking and writing short phrases", ["This is / That is, I have / I like", "Action verbs and classroom objects", "Answering simple yes/no questions"]),
      ],
      3: [
        unit("Reading & Vocabulary", "Short dialogues and illustrated stories", ["Reading aloud short paragraphs", "Family, food, transport and occupations", "Finding answers in short texts"]),
        unit("Basic Grammar", "Nouns, articles and present tense", ["A / An / The articles", "Singular and plural nouns", "Simple present & present continuous", "Prepositions: in, on, under, near"]),
      ],
      4: [
        unit("Comprehension & Speaking", "Conversations and short passages", ["Role-play dialogues (shopping, school)", "Reading short informational texts", "Asking Wh- questions"]),
        unit("Grammar & Writing", "Tenses, adjectives and short paragraphs", ["Simple past tense (regular & common irregular)", "Adjectives and comparatives", "Writing 5-sentence guided paragraphs"]),
      ],
      5: [
        unit("Reading & Functional English", "Stories, notices and letters", ["Reading comprehension & inference", "Interpreting posters, timetables & notices", "Dictionary skills"]),
        unit("Grammar & Composition", "Tenses, conjunctions and essays", ["Present, past and future tenses", "Pronouns, prepositions & conjunctions", "Writing short essays & friendly letters"]),
      ],
    },
  },
  "primary-environment": {
    source: SOURCE,
    grades: {
      1: [
        unit("Myself & My Family", "Identity, home and daily routines", ["Parts of the body and senses", "Family members and helping at home", "Personal cleanliness and hygiene"]),
        unit("School & Immediate Surroundings", "Exploring plants, animals and weather", ["Things in the classroom and garden", "Common plants and domestic animals", "Sunny, rainy and windy days"]),
      ],
      2: [
        unit("Healthy Living & Food", "Nutritious food and safe habits", ["Healthy meals and clean drinking water", "Road safety and home safety", "Good manners and sharing"]),
        unit("Living Things Around Us", "Habitats and plant parts", ["Parts of a plant (root, stem, leaf, flower)", "Wild vs. domestic animals", "Caring for pets and garden plants"]),
      ],
      3: [
        unit("Our Community & Culture", "Places, helpers and Sri Lankan festivals", ["Community helpers and public places", "National and religious festivals", "Respecting cultural diversity"]),
        unit("Water, Soil & Air", "Natural resources in everyday life", ["Sources and uses of water", "Types of soil and keeping air clean", "Simple weather observations"]),
      ],
      4: [
        unit("Human Body & Health", "Body systems and disease prevention", ["Digestive and respiratory basics", "Balanced diet and food preservation", "Preventing common illnesses"]),
        unit("Sri Lanka: Land & Heritage", "Provinces, transport and ancient sites", ["Directions (N, S, E, W) & simple maps", "Major rivers and agricultural crops", "Historical places and national symbols"]),
      ],
      5: [
        unit("Science in Everyday Life", "Energy, matter and simple machines", ["Sources of energy (solar, wind, electricity)", "Simple machines (lever, pulley, wheel)", "Magnetism and states of water"]),
        unit("Environment & Conservation", "Ecosystems, disasters and civic duty", ["Forests, wetlands and biodiversity", "Waste management & recycling (3Rs)", "Natural disasters & safety preparedness"]),
      ],
    },
  },
  "primary-religion": {
    source: SOURCE,
    grades: {
      1: [
        unit("Good Habits & Respect", "Kindness, honesty and respect for elders", ["Greeting parents and teachers", "Sharing and speaking truthfully", "Stories of compassion"]),
        unit("Places of Worship", "Introduction to religious traditions", ["Respecting sacred spaces", "Simple daily prayers and blessings", "Major religious festivals in Sri Lanka"]),
      ],
      2: [
        unit("Moral Values in Daily Life", "Caring for family, friends and nature", ["Helping the needy and elderly", "Gratitude and patience", "Protecting animals and trees"]),
        unit("Founders & Sacred Stories", "Early life of religious teachers", ["Inspirational childhood stories", "Symbols and meanings of worship", "Celebrating festivals together"]),
      ],
      3: [
        unit("Core Teachings & Virtues", "Right conduct and self-discipline", ["Five precepts / moral commandments", "Truthfulness, generosity and forgiveness", "Observing religious days"]),
        unit("Religious Heritage", "Sacred places and traditions in Sri Lanka", ["Historic temples, kovils, churches & mosques", "Community service and charity"]),
      ],
      4: [
        unit("Living With Others", "Harmony, tolerance and responsibility", ["Respecting all faiths and cultures", "Overcoming anger and greed", "Teamwork and honesty at school"]),
        unit("Scriptural Stories & Lessons", "Applying teachings to real life", ["Parables and Jataka / sacred stories", "Importance of meditation and prayer"]),
      ],
      5: [
        unit("Ethics & Character", "Building moral leadership", ["Rights and duties in family & school", "Compassion, non-violence and justice", "Self-reflection and mindfulness"]),
        unit("History & Practices", "Deeper understanding of faith traditions", ["Key teachings and life events", "Cultural contributions of religion in Sri Lanka"]),
      ],
    },
  },
  "primary-second-language": {
    source: SOURCE,
    grades: {
      1: [
        unit("Listening & Spoken Basics", "Fun oral introduction to Sinhala / Tamil", ["Simple greetings and polite words", "Classroom objects and colours", "Action songs and counting 1–10"]),
      ],
      2: [
        unit("Everyday Vocabulary", "Naming people, animals and food", ["Family members and friends", "Common fruits, vegetables & animals", "Following two-step oral instructions"]),
      ],
      3: [
        unit("Letters & Short Words", "Introducing the second language script", ["Recognizing basic letters and sounds", "Reading simple labels and signs", "Short spoken dialogues"]),
      ],
      4: [
        unit("Simple Sentences & Reading", "Building short conversations", ["Asking and answering simple questions", "Reading 3–4 line dialogues", "Writing familiar words and short phrases"]),
      ],
      5: [
        unit("Functional Communication", "Practical reading, speaking and writing", ["Conversations at market, bus & school", "Reading short notices and passages", "Writing 4–5 simple sentences"]),
      ],
    },
  },
};
