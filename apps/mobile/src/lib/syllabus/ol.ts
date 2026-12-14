import { unit, type SubjectSyllabus } from "./types";

const SOURCE = "NIE G.C.E. O/L Syllabus";

export const olSyllabus: Record<string, SubjectSyllabus> = {
  "ol-mathematics": {
    source: SOURCE,
    grades: {
      10: [
        unit("Numbers, Indices & Logarithms", "Real numbers, approximations and laws of powers", ["Perimeter & area of plane figures", "Indices and logarithms (base 10)", "Scientific notation & estimations"]),
        unit("Algebraic Expressions & Equations", "Expansion, factorisation and simultaneous equations", ["Binomial expansion & factorisation of quadratics", "Algebraic fractions", "Simultaneous linear equations", "Arithmetic progressions intro"]),
        unit("Sets & Probability", "Venn diagrams and basic chance", ["Two- and three-set Venn diagrams", "Set notation and problem solving", "Probability of single events"]),
        unit("Geometry & Trigonometry", "Triangles, circles and right-angled trig", ["Congruency & properties of parallelograms", "Midpoint theorem & angle properties of circles", "Trigonometric ratios (sin, cos, tan)", "Scale diagrams and bearings"]),
        unit("Mensuration & Statistics", "Solids and data representation", ["Surface area & volume of prisms, cylinders, pyramids, cones & spheres", "Frequency distributions, mean, median & mode"]),
      ],
      11: [
        unit("Quadratic Equations & Graphs", "Solving quadratics and sketching parabolas", ["Solving by factorisation, completing the square & formula", "Graphs of quadratic functions", "Inequalities and linear programming"]),
        unit("Sequences, Matrices & Transformations", "Progressions and geometric transformations", ["Arithmetic & geometric progressions", "Matrix operations and determinants", "Reflections, rotations, translations & enlargements"]),
        unit("Commercial Arithmetic", "Real-world financial calculations", ["Percentages, profit, loss & discounts", "Compound interest, taxes (VAT, income tax) & rates", "Shares, dividends and hire purchase"]),
        unit("Advanced Geometry & Constructions", "Circle tangents, loci and constructions", ["Cyclic quadrilaterals & alternate segment theorem", "Tangents to circles", "Loci and geometric constructions"]),
        unit("Statistics & Probability", "Grouped data and combined events", ["Histograms and cumulative frequency curves", "Quartiles and interquartile range", "Tree diagrams and combined probability"]),
      ],
    },
  },
  "ol-science": {
    source: SOURCE,
    grades: {
      10: [
        unit("Biology: Cells, Diversity & Nutrition", "Chemical basis of life and classification", ["Biological molecules (carbohydrates, proteins, lipids)", "Cell structure and organelles", "Classification of organisms", "Plant and human nutrition"]),
        unit("Chemistry: Atomic Structure & Bonding", "Periodic table and chemical calculations", ["Atomic structure & electronic configuration", "Periodic trends", "Ionic, covalent & metallic bonding", "Mole concept & chemical equations"]),
        unit("Physics: Motion, Forces & Energy", "Newtonian mechanics and work", ["Linear motion, velocity-time graphs", "Newton's laws of motion & momentum", "Work, energy, power & equilibrium of forces", "Hydrostatic pressure & upthrust"]),
        unit("Waves, Sound & Heat", "Thermal physics and wave behaviour", ["Heat capacity & latent heat", "Wave properties, sound & electromagnetic spectrum"]),
      ],
      11: [
        unit("Biology: Physiology, Genetics & Ecology", "Human systems, inheritance and environment", ["Respiration, excretion & coordination", "Reproduction in plants & humans", "Mendelian genetics & heredity", "Ecosystems and environmental conservation"]),
        unit("Chemistry: Acids, Metals & Organics", "Reactions, electrochemistry and hydrocarbons", ["Acids, bases, salts & pH", "Rates of reaction & chemical equilibrium", "Extraction of metals & electrochemistry", "Hydrocarbons, polymers & industrial chemistry"]),
        unit("Physics: Electricity & Electronics", "Circuits, electromagnetism and semiconductors", ["Current, voltage, resistance & Ohm's law", "Electrical power & domestic circuits", "Electromagnetic induction & transformers", "Diodes, transistors & logic gates"]),
      ],
    },
  },
  "ol-english": {
    source: SOURCE,
    grades: {
      10: [
        unit("Reading & Vocabulary", "Comprehension strategies and word formation", ["Skimming, scanning and inference", "Prefixes, suffixes and collocations", "Interpreting notices, charts and advertisements"]),
        unit("Core Grammar", "Tenses, voice and sentence connectors", ["All 12 tenses in context", "Active and passive voice", "Prepositions, conjunctions & relative clauses"]),
        unit("Writing Skills", "Functional and creative writing", ["Informal & formal letters", "Guided descriptions of graphs and pictures", "Short essays and dialogues"]),
      ],
      11: [
        unit("Exam Comprehension & Summary", "O/L Paper I & II reading mastery", ["Unseen passage comprehension", "Cloze tests and editing", "Note-making and summary writing"]),
        unit("Advanced Grammar", "Reported speech, conditionals & modals", ["Direct and indirect speech", "Conditionals (Types 0, 1, 2, 3)", "Modals and phrasal verbs"]),
        unit("Extended Composition", "Essays, reports and formal letters", ["Narrative, descriptive & argumentative essays", "Formal letters of complaint, application & inquiry", "Speeches and newspaper articles"]),
      ],
    },
  },
  "ol-first-language": {
    source: SOURCE,
    grades: {
      10: [
        unit("Prose & Poetry Anthology", "Prescribed literary texts (Grade 10)", ["Detailed analysis of prescribed prose", "Poetic devices, metre and themes", "Contextual explanations"]),
        unit("Grammar & Morphology", "Classical and modern grammar rules", ["Word formation, sandhi & samasa", "Sentence analysis and transformation", "Idioms, proverbs and synonyms"]),
        unit("Composition & Comprehension", "Structured essays and unseen passages", ["Descriptive and narrative essays", "Formal letters and reports"]),
      ],
      11: [
        unit("Drama & Advanced Literature", "Prescribed drama and Grade 11 texts", ["Character sketches and plot analysis", "Critical appreciation of poetry & prose", "Comparing literary themes"]),
        unit("Précis, Grammar & Essay", "O/L Paper I, II & III preparation", ["Précis / summary writing", "Error correction and complex syntax", "Argumentative essays and creative writing"]),
      ],
    },
  },
  "ol-history": {
    source: SOURCE,
    grades: {
      10: [
        unit("Ancient & Medieval Sri Lanka", "From early settlements to Polonnaruwa", ["Sources of Sri Lankan history", "Anuradhapura kingdom: governance, irrigation & culture", "Polonnaruwa kingdom & medieval shifts"]),
        unit("Kandyan Kingdom & European Arrival", "Portuguese and Dutch periods", ["Rise and administration of Kandy", "Portuguese arrival and Sitawaka resistance", "Dutch rule in the maritime provinces"]),
      ],
      11: [
        unit("British Rule & Freedom Struggle", "1796 to Independence in 1948", ["Fall of Kandy (1815) & 1818/1848 rebellions", "Colebrooke-Cameron reforms & plantation economy", "Constitutional reforms & 1948 Independence"]),
        unit("World History", "Revolutions, World Wars and global institutions", ["Industrial Revolution", "World War I and World War II", "Formation of the United Nations & Cold War basics"]),
      ],
    },
  },
  "ol-religion": {
    source: SOURCE,
    grades: {
      10: [
        unit("Scriptural Foundations & History", "Core doctrines and historical development", ["Fundamental teachings and sacred texts", "Religious heritage and institutions in Sri Lanka"]),
        unit("Moral Conduct & Worship", "Observances, ethics and daily practice", ["Rules of right conduct and spiritual discipline", "Significance of festivals and rituals"]),
      ],
      11: [
        unit("Philosophy & Social Ethics", "Applying faith to modern challenges", ["Ethics in family, economy and environment", "Compassion, justice and inter-religious harmony", "Exam-focused doctrinal analysis"]),
      ],
    },
  },
  "ol-commerce": {
    source: SOURCE,
    grades: {
      10: [
        unit("Business Environment & Organizations", "Foundations of commerce and enterprise", ["Needs, wants and business functions", "Sole proprietorships, partnerships & companies", "Co-operatives and state enterprises"]),
        unit("Banking, Insurance & Trade", "Support services to business", ["Commercial banks, cheques & electronic banking", "Principles of insurance", "Domestic and international trade"]),
        unit("Introduction to Accounting", "Double-entry bookkeeping basics", ["Accounting equation (Assets = Equity + Liabilities)", "Source documents & prime entry books", "Ledger accounts and Trial Balance"]),
      ],
      11: [
        unit("Adjustments & Financial Statements", "Preparing final accounts", ["Accruals, prepayments & depreciation", "Bad debts and correction of errors", "Income Statement & Balance Sheet (Sole Trader)"]),
        unit("Control Accounts, BRS & Non-Profit", "Reconciliations and specialized accounts", ["Bank Reconciliation Statements (BRS)", "Debtors & creditors control accounts", "Receipts & payments / non-profit accounts"]),
        unit("Management, Marketing & Finance", "Running and growing a business", ["Marketing mix (4Ps)", "Human resource basics & entrepreneurship", "Stock market & government economic role"]),
      ],
    },
  },
  "ol-geography": {
    source: SOURCE,
    grades: {
      10: [
        unit("Physical Geography", "Earth structure, landforms and climate", ["Plate tectonics, volcanoes & earthquakes", "Weathering, rivers, glaciers & coastal landforms", "Global climate zones & Sri Lankan weather"]),
        unit("Map Reading & Topographic Skills", "Interpreting 1:50,000 Sri Lankan maps", ["Grid references, scale & gradient", "Cross-sections and drainage patterns"]),
      ],
      11: [
        unit("Human & Economic Geography", "Population, agriculture and industry", ["World & Sri Lankan population trends", "Agricultural systems and green revolution", "Industries, energy & transport networks"]),
        unit("Environmental Management", "Conservation and disaster mitigation", ["Deforestation, soil erosion & climate change", "Natural hazards and sustainable development"]),
      ],
    },
  },
  "ol-civics": {
    source: SOURCE,
    grades: {
      10: [
        unit("Society, Culture & Rights", "Living in a democratic, multi-ethnic nation", ["Socialization and multicultural harmony", "Human rights & fundamental rights in Sri Lanka"]),
        unit("State & Democratic Governance", "Structure of government", ["Legislature, Executive & Judiciary", "Electoral systems & local government"]),
      ],
      11: [
        unit("Constitution, Law & Public Finance", "How the state operates", ["Constitutional evolution of Sri Lanka", "State revenue, budgets & public expenditure"]),
        unit("Global Citizenship & Peace", "International relations and conflict resolution", ["UN, SAARC, Commonwealth & international law", "Peaceful conflict resolution & sustainable growth"]),
      ],
    },
  },
  "ol-ict": {
    source: SOURCE,
    grades: {
      10: [
        unit("Computer Architecture & Data", "How computers represent and process data", ["Evolution of computers & hardware components", "Number systems (Binary, Octal, Hexadecimal)", "Logic gates (AND, OR, NOT, NAND, NOR)"]),
        unit("Operating Systems & Office Tools", "Productivity software and OS basics", ["Functions of an Operating System", "Word processing, spreadsheets & presentations"]),
      ],
      11: [
        unit("Databases & Web Design", "Structured data and HTML", ["Relational database concepts, tables, queries & forms", "HTML tags, lists, tables, links & forms"]),
        unit("Algorithms & Programming", "Problem solving and Pascal/Python basics", ["Flowcharts and pseudocode", "Variables, selection (if-else) and loops", "Arrays and sub-programs"]),
        unit("Networks & ICT in Society", "Internet, security and ethics", ["Network topologies, OSI basics & protocols", "Cyber security, privacy and legal issues"]),
      ],
    },
  },
  "ol-art": {
    source: SOURCE,
    grades: {
      10: [
        unit("Elements & Principles of Design", "Line, form, colour, texture and balance", ["Still life & nature drawing", "Colour theory and mixing", "Poster and decorative pattern design"]),
        unit("Sri Lankan Art Heritage", "Ancient murals, sculpture and crafts", ["Sigiriya, Polonnaruwa & Kandyan paintings", "Traditional Sri Lankan crafts"]),
      ],
      11: [
        unit("Creative Composition & Craft", "Imaginative painting and 3D work", ["Figure drawing & landscape composition", "Printmaking, collage and clay/relief work"]),
        unit("World Art & Critical Appreciation", "Comparative art history", ["Renaissance & modern art movements", "Analyzing composition and artistic style"]),
      ],
    },
  },
  "ol-health": {
    source: SOURCE,
    grades: {
      10: [
        unit("Human Body & Nutrition", "Health, diet and life stages", ["Balanced nutrition & deficiency disorders", "Body systems & adolescent health", "Mental health & stress management"]),
        unit("Physical Fitness & Athletics", "Training principles and track events", ["Warm-up, cool-down & fitness components", "Sprints, relays, jumps and throws"]),
      ],
      11: [
        unit("Disease Prevention & First Aid", "Public health and emergency care", ["Communicable & non-communicable diseases", "First aid, CPR basics & sports injuries"]),
        unit("Organized Sports & Recreation", "Rules, tactics and sportsmanship", ["Team sports rules and officiating", "Sports psychology, ethics and anti-doping"]),
      ],
    },
  },
};
