import { unit, type SubjectSyllabus } from "./types";

const SOURCE = "NIE Junior Secondary Syllabus";

export const juniorSyllabus: Record<string, SubjectSyllabus> = {
  "junior-mathematics": {
    source: SOURCE,
    grades: {
      6: [
        unit("Numbers & Operations", "Place value, factors, multiples and number patterns", ["Circles and angles introduction", "Estimation and rounding", "Factors, prime numbers, HCF & LCM", "Number patterns: triangular & square numbers"]),
        unit("Fractions & Decimals", "Comparing and operating on parts of a whole", ["Equivalent fractions & mixed numbers", "Addition & subtraction of fractions", "Decimal place value & operations"]),
        unit("Integers & Algebra Intro", "Directed numbers and simple expressions", ["Number line & negative numbers", "Using letters for unknown values", "Simple linear expressions"]),
        unit("Geometry & Measurement", "Angles, perimeter, area and time", ["Types of angles & measuring with a protractor", "Perimeter & area of rectangles", "Time, mass & liquid volume"]),
      ],
      7: [
        unit("Directed Numbers & Indices", "Integer operations and powers", ["Addition, subtraction, multiplication & division of integers", "Index notation and laws of indices", "Scientific notation basics"]),
        unit("Algebraic Expressions & Equations", "Simplifying and solving linear equations", ["Expanding brackets & collecting like terms", "Solving one-step and two-step equations", "Substitution into formulae"]),
        unit("Ratio, Proportion & Percentages", "Comparing quantities and percentage change", ["Simplifying ratios and sharing", "Direct proportion", "Converting fractions, decimals & percentages"]),
        unit("Geometry & Solids", "Triangles, parallel lines and volume", ["Angles on parallel lines", "Properties of triangles and quadrilaterals", "Volume of cubes and cuboids", "Sets & Venn diagrams intro"]),
      ],
      8: [
        unit("Algebra & Factorisation", "Binomial products and algebraic fractions", ["Expanding products of two binomials", "Factorising by common factor & grouping", "Algebraic fractions & simple equations"]),
        unit("Geometry & Constructions", "Polygons, congruency and geometric drawing", ["Interior & exterior angles of polygons", "Congruent triangles (SSS, SAS, ASA, RHS)", "Constructions with compass & straightedge"]),
        unit("Pythagoras & Mensuration", "Right triangles, circles and prisms", ["Pythagoras' theorem", "Circumference and area of a circle", "Surface area & volume of prisms and cylinders"]),
        unit("Coordinate Plane & Statistics", "Linear graphs and data analysis", ["Plotting points and straight-line graphs", "Mean, median and mode", "Pie charts and frequency tables"]),
      ],
      9: [
        unit("Indices, Logarithms & Quadratics", "Foundations for O/L algebra", ["Laws of indices (negative & fractional)", "Simultaneous linear equations", "Factorising quadratic expressions", "Solving quadratic equations by factorisation"]),
        unit("Geometry & Trigonometry", "Circle theorems, similarity and right-angle trig", ["Midpoint theorem and similar triangles", "Introductory trigonometry (sin, cos, tan)", "Bearings and scale diagrams"]),
        unit("Consumer Math & Sets", "Interest, taxes and set operations", ["Simple and compound interest", "Profit, loss, discount & VAT", "Set notation, union & intersection"]),
        unit("Probability & Statistics", "Grouped data and chance", ["Frequency distributions & histograms", "Cumulative frequency", "Basic probability of single events"]),
      ],
    },
  },
  "junior-science": {
    source: SOURCE,
    grades: {
      6: [
        unit("Wonders of Living World", "Characteristics and diversity of living things", ["Living vs. non-living things", "Plant and animal diversity", "Microorganisms around us"]),
        unit("Matter & Water", "States of matter and properties of water", ["Solids, liquids and gases", "Water as a solvent & water pollution", "Air and its components"]),
        unit("Energy, Magnets & Light", "Everyday physical phenomena", ["Forms and sources of energy", "Properties of magnets", "Light sources, shadows and reflection"]),
      ],
      7: [
        unit("Plant & Animal Systems", "Nutrition, respiration and transport", ["Photosynthesis and plant adaptations", "Human digestive & respiratory systems", "Ecosystems and food webs"]),
        unit("Acids, Bases & Mixtures", "Separating mixtures and chemical properties", ["Filtration, evaporation and distillation", "Acids, bases and indicators", "Physical vs. chemical changes"]),
        unit("Forces, Sound & Electricity", "Motion, circuits and sound waves", ["Balanced & unbalanced forces", "Simple electric circuits & conductors", "Production and transmission of sound"]),
      ],
      8: [
        unit("Cells & Human Physiology", "Microscopic life and body coordination", ["Plant and animal cell structure", "Human circulatory & excretory systems", "Reproduction in plants and humans"]),
        unit("Atoms, Elements & Reactions", "Building blocks of matter", ["Atoms, molecules and symbols", "Periodic table introduction", "Metals, non-metals and rusting"]),
        unit("Heat, Optics & Pressure", "Thermal expansion, lenses and pressure", ["Heat transfer (conduction, convection, radiation)", "Mirrors, lenses and refraction", "Pressure in solids and liquids"]),
      ],
      9: [
        unit("Genetics, Evolution & Ecology", "Inheritance and environmental balance", ["Chromosomes, DNA & basic inheritance", "Biodiversity & conservation", "Biogeochemical cycles (carbon, nitrogen)"]),
        unit("Chemical Bonding & Equations", "Forming compounds and balancing reactions", ["Ionic and covalent bonding", "Writing and balancing chemical equations", "Rates of reaction basics"]),
        unit("Mechanics, Waves & Electronics", "Quantitative physics foundations", ["Speed, velocity, acceleration & Newton's laws", "Work, power & mechanical energy", "Ohm's law & simple electronic components"]),
      ],
    },
  },
  "junior-english": {
    source: SOURCE,
    grades: {
      6: [
        unit("Reading & Comprehension", "Stories, dialogues and informational texts", ["Skimming and scanning short texts", "Answering factual & inferential questions", "Expanding everyday vocabulary"]),
        unit("Grammar & Sentence Building", "Tenses, nouns and prepositions", ["Present simple, continuous & past simple", "Countable & uncountable nouns", "Prepositions of time and place"]),
        unit("Guided Writing", "Paragraphs, notes and simple letters", ["Writing short descriptive paragraphs", "Informal notes and invitations", "Punctuation and capitalization"]),
      ],
      7: [
        unit("Reading & Literature", "Short narratives, poems and articles", ["Identifying main ideas & character traits", "Using context clues for new words", "Reciting and discussing short poems"]),
        unit("Grammar in Context", "Perfect tenses, modals and conjunctions", ["Present perfect & past continuous", "Modal verbs (can, must, should, may)", "Coordinating conjunctions"]),
        unit("Functional Writing", "Letters, notices and picture compositions", ["Friendly letters and email format", "Writing notices and short dialogues", "Describing events in sequence"]),
      ],
      8: [
        unit("Critical Reading", "Newspaper reports, biographies and essays", ["Distinguishing fact from opinion", "Summarizing short articles", "Interpreting charts and timetables"]),
        unit("Intermediate Grammar", "Passive voice, conditionals and clauses", ["Active & passive voice (present/past)", "Zero and first conditionals", "Relative clauses (who, which, that)"]),
        unit("Composition & Formal Writing", "Formal letters and structured essays", ["Formal letters of request and apology", "Narrative & descriptive essays", "Dialogue and report writing"]),
      ],
      9: [
        unit("Advanced Comprehension", "Unseen passages and literary appreciation", ["Inferring tone, attitude and purpose", "Note-making and summary writing", "Idioms and phrasal verbs"]),
        unit("O/L Grammar Readiness", "Reported speech and complex structures", ["Direct and indirect (reported) speech", "Second conditional & perfect continuous", "Prepositional phrases & error correction"]),
        unit("Extended Writing", "Essays, reports and formal correspondence", ["Argumentative & expository paragraphs", "Formal letters and event reports", "Editing and proofreading"]),
      ],
    },
  },
  "junior-first-language": {
    source: SOURCE,
    grades: {
      6: [
        unit("Prose & Poetry", "Folk literature, stories and classical verse", ["Reading comprehension and vocabulary", "Appreciating rhythm and imagery in poetry", "Moral lessons from folk tales"]),
        unit("Grammar & Composition", "Word classes, spelling and paragraph writing", ["Nouns, verbs, adjectives and particles", "Correct spelling and punctuation", "Short essays and informal letters"]),
      ],
      7: [
        unit("Literary Appreciation", "Short stories, drama excerpts and verse", ["Character analysis and story structure", "Figures of speech (simile, metaphor)", "Recitation and oral presentation"]),
        unit("Language Structure & Writing", "Sentence types and functional writing", ["Simple and compound sentences", "Formal & informal letters", "Summarizing passages"]),
      ],
      8: [
        unit("Classical & Modern Texts", "Prose essays, poetry and historical writing", ["Understanding cultural context in texts", "Proverbs, idioms and classical usage", "Critical comprehension"]),
        unit("Grammar & Essay Craft", "Complex sentences and structured essays", ["Active/passive constructions & case", "Descriptive and narrative essays", "Notice and dialogue writing"]),
      ],
      9: [
        unit("O/L Literature Foundation", "Selected prose, poetry and drama", ["Theme, tone and literary devices", "Answering appreciation questions", "Comparative reading"]),
        unit("Advanced Grammar & Composition", "Accuracy and fluency in writing", ["Sentence transformation & sandhi/morphology", "Argumentative essays and formal reports", "Précis / summary writing"]),
      ],
    },
  },
  "junior-history": {
    source: SOURCE,
    grades: {
      6: [
        unit("Sources of History", "How historians study the past", ["Archaeological, literary & epigraphic sources", "Pre-historic Sri Lanka (Balangoda man)"]),
        unit("Early Civilizations & Anuradhapura", "Settlements, irrigation and Buddhism", ["Arrival of Vijaya & early settlements", "Introduction of Buddhism & Mahavihara", "Ancient irrigation tanks and canals"]),
      ],
      7: [
        unit("Golden Age of Anuradhapura", "Culture, art, architecture and trade", ["Stupas, statues and Sigiriya", "Foreign trade relations (Silk Road)", "Decline of Anuradhapura"]),
        unit("Polonnaruwa Kingdom", "Restoration and medieval Sri Lanka", ["Vijayabahu I & Parakramabahu the Great", "Irrigation networks (Parakrama Samudra)", "Art and literature of Polonnaruwa"]),
      ],
      8: [
        unit("Shifting Kingdoms", "Dambadeniya, Yapahuwa, Gampola & Kotte", ["Political instability and shifting capitals", "Literary revival in Dambadeniya & Kotte", "Rise of the Kingdom of Kandy"]),
        unit("World History & Exploration", "Renaissance and European expansion", ["European Renaissance & voyages of discovery", "Arrival of the Portuguese in Sri Lanka"]),
      ],
      9: [
        unit("Colonial Encounters", "Portuguese, Dutch and British periods", ["Resistance by Sitawaka & Kandyan kingdoms", "Dutch administration and trade", "British conquest & 1815 Kandyan Convention"]),
        unit("Global Transformations", "Industrial Revolution and modern world", ["1818 & 1848 freedom struggles", "Industrial Revolution and its global impact", "Early nationalist movements"]),
      ],
    },
  },
  "junior-geography": {
    source: SOURCE,
    grades: {
      6: [
        unit("The Earth & Solar System", "Our planet in space", ["Rotation, revolution and seasons", "Latitudes, longitudes and time zones", "Continents and oceans"]),
        unit("Local Environment & Maps", "Reading basic maps and symbols", ["Compass directions and map symbols", "Physical features of our immediate area"]),
      ],
      7: [
        unit("Weather & Climate", "Atmospheric conditions and Sri Lankan zones", ["Weather instruments and measurement", "Wet, dry and intermediate zones of Sri Lanka", "Monsoon winds"]),
        unit("Landforms & Water", "Mountains, rivers and coastal features", ["Major river basins of Sri Lanka", "Erosion and weathering basics"]),
      ],
      8: [
        unit("Natural Resources & Population", "Using resources sustainably", ["Forests, minerals and soil conservation", "Population distribution in Sri Lanka", "Settlement patterns (rural & urban)"]),
        unit("Topographic Maps", "Contours, scale and grid references", ["Measuring distance using map scales", "Identifying slopes and valleys via contours"]),
      ],
      9: [
        unit("Economic Geography", "Agriculture, industry and transport", ["Paddy, tea, rubber & coconut cultivation", "Major industries and tourism in Sri Lanka", "Global trade and transport links"]),
        unit("Environmental Challenges", "Disasters and sustainable development", ["Floods, landslides and droughts in Sri Lanka", "Climate change and conservation"]),
      ],
    },
  },
  "junior-civics": {
    source: SOURCE,
    grades: {
      6: [
        unit("Family, School & Community", "Roles, responsibilities and teamwork", ["Duties of a student in family & school", "Respecting elders and school rules", "Working together in community projects"]),
      ],
      7: [
        unit("Culture & Social Harmony", "Sri Lanka's multi-ethnic heritage", ["Cultural traditions, languages & festivals", "Values of tolerance, empathy and unity", "Protecting public property"]),
      ],
      8: [
        unit("Rights, Laws & Governance", "Introduction to democracy and human rights", ["Fundamental rights and child rights", "Local government (Pradeshiya Sabha, Municipal)", "Rule of law and road/civic discipline"]),
      ],
      9: [
        unit("State & Global Citizenship", "Constitutional structure and world bodies", ["Legislature, Executive and Judiciary", "Electoral process and citizen participation", "United Nations, SAARC & environmental stewardship"]),
      ],
    },
  },
  "junior-ict": {
    source: SOURCE,
    grades: {
      6: [
        unit("Introduction to Computers", "Hardware, software and safe use", ["Uses of computers in daily life", "Input, output and storage devices", "Healthy posture and lab safety"]),
        unit("Word Processing & Drawing", "Creating simple digital documents", ["Typing, formatting text & inserting images", "File and folder management"]),
      ],
      7: [
        unit("Operating Systems & Data", "How computers store and process data", ["System vs. application software", "Binary representation basics", "Creating multimedia presentations"]),
        unit("Internet & Digital Safety", "Browsing, email and cyber hygiene", ["Search engines and reliable sources", "Safe passwords and online etiquette"]),
      ],
      8: [
        unit("Spreadsheets & Databases", "Organizing and calculating with data", ["Formulas, functions (SUM, AVERAGE) & charts", "Introduction to tables and records"]),
        unit("Algorithms & Block Coding", "Logical thinking with flowcharts & Scratch", ["Sequential, selection and loop logic", "Building simple interactive animations"]),
      ],
      9: [
        unit("Web Design & Programming", "HTML basics and structured problem solving", ["Creating simple web pages with HTML", "Writing flowcharts and pseudocode", "Introductory text-based programming"]),
        unit("Networking & ICT Ethics", "Connecting devices and responsible tech", ["LAN, WAN and network devices", "Copyright, privacy and cyber laws"]),
      ],
    },
  },
  "junior-health": {
    source: SOURCE,
    grades: {
      6: [
        unit("Personal Hygiene & Nutrition", "Healthy habits for growing bodies", ["Daily hygiene and dental care", "Food groups and balanced meals"]),
        unit("Movement & Athletics", "Posture, warm-ups and basic games", ["Correct walking, sitting & lifting posture", "Track events and team play rules"]),
      ],
      7: [
        unit("Physical Fitness & Safety", "Preventing injuries and staying active", ["Components of physical fitness", "First aid for cuts, sprains and burns", "Organized games (volleyball, netball, football)"]),
      ],
      8: [
        unit("Adolescent Health & Diseases", "Body changes and disease prevention", ["Physical & emotional changes in adolescence", "Communicable vs. non-communicable diseases", "Mental well-being and stress management"]),
      ],
      9: [
        unit("Sports Science & Community Health", "Nutrition for sport and public health", ["Energy systems and sports nutrition", "Dengue & lifestyle disease prevention", "Sports ethics, leadership and officiating"]),
      ],
    },
  },
  "junior-pts": {
    source: SOURCE,
    grades: {
      6: [
        unit("Everyday Materials & Tools", "Safe handling of basic hand tools", ["Wood, paper, clay and fabric properties", "Measuring, cutting and joining safely"]),
        unit("Home Garden & Craft", "Growing plants and simple crafts", ["Preparing seed beds and composting", "Simple origami and recycled crafts"]),
      ],
      7: [
        unit("Home Economics & Agriculture", "Food preparation and plant propagation", ["Balanced meal planning and kitchen safety", "Vegetative propagation and pest care"]),
        unit("Technical Drawing & Circuits", "Sketching objects and simple circuits", ["Freehand orthographic sketching", "Simple battery-bulb-switch circuits"]),
      ],
      8: [
        unit("Woodwork, Metalwork & Sewing", "Practical fabrication skills", ["Joinery, filing and finishing surfaces", "Basic hand and machine stitching"]),
        unit("Domestic Wiring & Plumbing", "Understanding household utilities", ["Reading an electric bill and fuse safety", "Fixing a leaking tap washer"]),
      ],
      9: [
        unit("Design & Entrepreneurship", "Planning and costing a small project", ["Design process: problem to prototype", "Material estimation and budgeting", "Quality control and marketing basics"]),
      ],
    },
  },
  "junior-aesthetic": {
    source: SOURCE,
    grades: {
      6: [
        unit("Elements of Art & Rhythm", "Line, colour, beat and movement", ["Primary & secondary colours, basic drawing", "Clapping rhythms and folk songs", "Basic body postures in dance"]),
      ],
      7: [
        unit("Traditional Forms", "Sri Lankan folk art, music and dance", ["Traditional motifs (liyawela, lotus)", "Folk melodies and percussion instruments", "Basic steps of Kandyan / Bharatha dance"]),
      ],
      8: [
        unit("Composition & Performance", "Creating artwork and stage pieces", ["Perspective, shading and collage", "Scales, ragas / chords and vocal practice", "Short drama skits and mime"]),
      ],
      9: [
        unit("Appreciation & Creative Expression", "Critical appreciation and project work", ["History of Sri Lankan visual & performing arts", "Designing posters, compositions or performances"]),
      ],
    },
  },
  "junior-religion": {
    source: SOURCE,
    grades: {
      6: [
        unit("Moral Foundations", "Virtues, discipline and respect", ["Respecting parents, teachers and elders", "Core teachings and daily observances"]),
      ],
      7: [
        unit("Sacred Texts & History", "Key stories and religious heritage", ["Scriptural lessons on honesty & compassion", "Historical spread of the faith in Sri Lanka"]),
      ],
      8: [
        unit("Ethics in Society", "Applying values to friendships and community", ["Avoiding harmful habits and speech", "Charity, social service and harmony"]),
      ],
      9: [
        unit("Spiritual Growth & Philosophy", "Deeper doctrines and mindful living", ["Philosophical teachings on peace & purpose", "Interfaith respect and civic ethics"]),
      ],
    },
  },
};
