import { unit, type SubjectSyllabus } from "./types";

const SOURCE = "Dept. of Examinations · Grade 5 Scholarship";

export const scholarshipSyllabus: Record<string, SubjectSyllabus> = {
  "scholarship-paper-1": {
    source: SOURCE,
    grades: {
      5: [
        unit("Verbal Reasoning & Language", "Word relationships, grammar and quick comprehension", ["Synonyms, antonyms and homonyms", "Analogies and odd-one-out words", "Sentence completion and proverb meanings", "Short passage inference"]),
        unit("Non-Verbal & Visual Patterns", "Shapes, rotations and spatial logic", ["Figure series and matrix completion", "Mirror images and paper folding", "Counting hidden shapes and cubes", "Pattern matching"]),
        unit("Numerical & Logical Reasoning", "Fast mental math and number puzzles", ["Number sequences and missing numbers", "Age, time and calendar puzzles", "Direction sense and ranking order", "Venn diagram & logic riddles"]),
      ],
    },
  },
  "scholarship-paper-2": {
    source: SOURCE,
    grades: {
      5: [
        unit("Mathematics Application", "Structured word problems across primary math", ["Fractions, decimals and percentages", "Perimeter, area and volume problems", "Time, speed, money and ratios", "Multi-step arithmetic puzzles"]),
        unit("Environment & General Knowledge", "Science, Sri Lanka and everyday awareness", ["Plants, animals and ecosystems", "Human body, nutrition and health", "Sri Lankan geography, history & culture", "Current affairs and inventions"]),
        unit("First Language & Essay", "Comprehension, grammar and structured writing", ["Unseen passage questions", "Grammar correction and vocabulary", "Guided essay and letter writing"]),
      ],
    },
  },
  "scholarship-mathematics": {
    source: SOURCE,
    grades: {
      5: [
        unit("Number Operations & Patterns", "Speed and accuracy in arithmetic", ["Place value up to 100,000", "BODMAS / order of operations", "Factors, multiples, prime numbers & divisibility", "Number series and magic squares"]),
        unit("Fractions, Decimals & Percentages", "Converting and solving applied problems", ["Comparing and operating on fractions", "Decimal arithmetic", "Percentage increase/decrease & simple profit/loss"]),
        unit("Measurement & Geometry", "Length, mass, capacity, time and shapes", ["Unit conversions (km/m/cm, kg/g, l/ml)", "Perimeter and area of compound shapes", "Volume of cubes and cuboids", "Angles, symmetry and nets of solids"]),
        unit("Word Problems & Data", "Scholarship-style multi-step problems", ["Unitary method and ratio problems", "Age, distance-time & work problems", "Reading tables, pictograms & bar charts"]),
      ],
    },
  },
  "scholarship-language": {
    source: SOURCE,
    grades: {
      5: [
        unit("Reading Comprehension", "Extracting facts and inferring meaning", ["Prose and poetry comprehension", "Identifying main ideas and titles", "Contextual vocabulary"]),
        unit("Grammar & Usage", "Core rules tested in Paper I & II", ["Nouns, verbs, adjectives and adverbs", "Singular/plural, gender & tenses", "Correct spelling and punctuation", "Idioms, proverbs and collective nouns"]),
        unit("Structured Writing", "Clear and concise expression", ["Paragraph and essay writing (10–12 sentences)", "Informal & formal letters", "Dialogue and picture-story writing"]),
      ],
    },
  },
  "scholarship-environment": {
    source: SOURCE,
    grades: {
      5: [
        unit("Nature, Plants & Animals", "Living world and adaptations", ["Classification of plants & animals", "Seed dispersal and pollination", "Food chains and conservation"]),
        unit("Human Body & Health", "Anatomy, nutrition and hygiene", ["Major organs and their functions", "Balanced diet, vitamins & deficiency diseases", "First aid and communicable disease prevention"]),
        unit("Sri Lanka & Our World", "Geography, heritage and civic life", ["Provinces, districts, rivers & mountains", "Ancient kingdoms and historical monuments", "National symbols, festivals & governance"]),
        unit("Everyday Science & Tech", "Matter, energy and simple machines", ["States of matter and water cycle", "Electricity, magnets and light", "Simple machines and environmental care"]),
      ],
    },
  },
  "scholarship-iq": {
    source: SOURCE,
    grades: {
      5: [
        unit("Number & Letter Sequences", "Identifying rules in series", ["Arithmetic, geometric & alternating series", "Missing numbers in grids and triangles", "Alphabetical coding and decoding"]),
        unit("Visual & Spatial Puzzles", "Shape logic and 3D visualization", ["Figure analogies and odd-one-out", "Mirror and water reflections", "Paper cutting, folding & dice faces", "Counting triangles, squares and blocks"]),
        unit("Analytical & Situational Logic", "Everyday reasoning problems", ["Direction and compass turns", "Blood relations and seating order", "Calendar, clock & balance-scale puzzles"]),
      ],
    },
  },
};
