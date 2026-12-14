import { unit, type SubjectSyllabus } from "./types";

const SOURCE = "NIE G.C.E. A/L Syllabus";

export const alSyllabus: Record<string, SubjectSyllabus> = {
  biology: {
    source: "NIE A/L Syllabus · 2017",
    grades: {
      12: [
        unit("Introduction to Biology", "Nature, scope and scientific method in biology", ["Characteristics of living organisms", "Hierarchy of biological organization"], 5),
        unit("Chemistry & Cell Biology", "Biological molecules, cell structure and metabolism", ["Water, carbohydrates, lipids, proteins & nucleic acids", "Prokaryotic vs. eukaryotic cells & organelles", "Enzymes, cellular respiration & photosynthesis"], 80),
        unit("Evolution & Organism Diversity", "Origin of life, taxonomy and kingdoms", ["Theories of evolution & natural selection", "Classification: Bacteria, Protista, Fungi, Plantae, Animalia"], 60),
        unit("Plant Structures & Functions", "Anatomy, transport, nutrition and growth", ["Plant tissues & primary/secondary growth", "Water/mineral transport & translocation", "Plant hormones & responses"], 80),
      ],
      13: [
        unit("Animal Structures & Functions", "Human and animal organ systems", ["Nutrition, gas exchange & circulation", "Excretion, osmoregulation & homeostasis", "Nervous & endocrine coordination", "Immunity, locomotion & reproduction"], 195),
        unit("Genetics", "Mendelian and non-Mendelian inheritance", ["Monohybrid & dihybrid crosses", "Sex linkage, epistasis & population genetics"], 25),
        unit("Molecular Biology & Recombinant DNA", "DNA replication, gene expression and biotech", ["Transcription, translation & gene regulation", "PCR, gel electrophoresis & GMOs"], 40),
        unit("Ecology & Environmental Biology", "Ecosystems, biomes and conservation", ["Energy flow, biogeochemical cycles & Sri Lankan ecosystems", "Biodiversity & climate change"], 40),
        unit("Microbiology & Biology in Practice", "Microorganisms and applied lab techniques", ["Bacteria, viruses & industrial microbiology", "Applied biotechnology & laboratory skills"], 75),
      ],
    },
  },
  chemistry: {
    source: "NIE A/L Syllabus · 2017",
    grades: {
      12: [
        unit("Atomic Structure", "Quantum model, orbitals and periodic properties", ["Subatomic particles & electromagnetic spectra", "Electron configuration & ionization energy trends"], 35),
        unit("Chemical Bonding & Structure", "Ionic, covalent, metallic and intermolecular forces", ["VSEPR shapes & hybridization", "Hydrogen bonding, dipole & London forces"], 35),
        unit("Quantitative Chemistry & Gases", "Stoichiometry, mole concept and gas laws", ["Molarity, titrations & empirical formulae", "Ideal gas equation & Dalton's law"], 69),
        unit("Energy Changes (Thermochemistry)", "Enthalpy, Hess's law and Born-Haber cycles", ["Standard enthalpy changes", "Entropy & Gibbs free energy"], 41),
        unit("s-, p- and d-Block Chemistry", "Inorganic trends and coordination compounds", ["Group 1, 2, 13–18 elements & compounds", "Transition metals, oxidation states & ligands"], 64),
      ],
      13: [
        unit("Foundations & Hydrocarbons", "Organic nomenclature, isomerism and mechanisms", ["Alkanes, alkenes, alkynes & benzene", "Halogenoalkanes & nucleophilic substitution"], 63),
        unit("Oxygen & Nitrogen Organics", "Functional groups and biomolecules", ["Alcohols, phenols, aldehydes & ketones", "Carboxylic acids, esters & amines"], 60),
        unit("Reaction Rates & Equilibrium", "Kinetics, Kc, Kp, acids/bases and solubility", ["Rate equations & activation energy", "pH, buffer solutions & Ksp"], 135),
        unit("Electrochemistry", "Redox, electrode potentials and electrolysis", ["Galvanic cells & Nernst basics", "Faraday's laws & industrial electrolysis"], 33),
        unit("Industrial Chemistry & Pollution", "Chemical manufacturing and environmental impact", ["Haber, Contact & Solvay processes", "Air, water & soil pollution chemistry"], 65),
      ],
    },
  },
  physics: {
    source: "NIE A/L Syllabus · 2017",
    grades: {
      12: [
        unit("Measurement", "SI units, dimensional analysis and errors", ["Vernier caliper, micrometer & spherometer", "Dimensional analysis & uncertainty"], 30),
        unit("Mechanics", "Kinematics, Newton's laws, work and rotational motion", ["Linear & projectile motion", "Momentum, equilibrium & rotational dynamics", "Fluid mechanics & Bernoulli's principle"], 110),
        unit("Waves & Oscillations", "SHM, mechanical waves, sound and optics", ["Simple harmonic motion & resonance", "Doppler effect, interference & diffraction", "Geometrical optics: lenses & optical instruments"], 100),
        unit("Thermal Physics", "Thermometry, gas laws and thermodynamics", ["Heat transfer, calorimetry & latent heat", "Kinetic theory & first law of thermodynamics"], 60),
      ],
      13: [
        unit("Gravitational, Electric & Magnetic Fields", "Field theory and electromagnetism", ["Newton's law of gravitation & orbits", "Coulomb's law, Gauss's law & capacitors", "Biot-Savart, Ampere's law & electromagnetic induction"], 120),
        unit("Electric Current", "DC circuits, Kirchhoff's laws and meters", ["Ohm's law, Wheatstone bridge & potentiometer", "Internal resistance & electrical power"], 70),
        unit("Electronics", "Semiconductors, op-amps and digital logic", ["p-n junction diodes & transistors", "Operational amplifiers & logic gates"], 40),
        unit("Materials & Matter-Radiation", "Elasticity, viscosity and quantum physics", ["Young's modulus, surface tension & viscosity", "Photoelectric effect, X-rays & nuclear physics"], 70),
      ],
    },
  },
  "combined-mathematics": {
    source: "NIE A/L Syllabus · 2017",
    grades: {
      12: [
        unit("Real Numbers, Functions & Algebra", "Polynomials, rational functions, quadratics and inequalities", ["Real numbers, indices & logarithms", "Functions, polynomials & rational functions", "Quadratic functions & inequalities"], 59),
        unit("Trigonometry & Coordinate Geometry", "Circular functions, identities and straight lines", ["Radian measure & circular functions", "Trig identities, equations & inverse functions", "Cartesian coordinates & line equations"], 50),
        unit("Calculus I: Limits & Differentiation", "Limits, derivatives and curve sketching", ["Limits & continuity", "Differentiation rules & applications of derivatives"], 63),
        unit("Applied I: Vectors, Statics & Kinematics", "Coplanar forces, motion and Newton's laws", ["Vectors & coplanar forces at a point/rigid bodies", "Straight-line & projectile motion", "Friction, relative motion & Newton's laws"], 138),
      ],
      13: [
        unit("Calculus II: Integration", "Definite and indefinite integrals", ["Integration techniques (substitution, parts, partial fractions)", "Areas, volumes of revolution & differential equations"], 28),
        unit("Geometry, Series & Complex Numbers", "Straight-line/circle geometry, binomial, matrices & induction", ["Straight-line & circle geometry", "Permutations, combinations & mathematical induction", "Series, binomial expansion, complex numbers & matrices"], 113),
        unit("Applied II: Dynamics & Collisions", "Impulse, work-energy, circular motion & SHM", ["Jointed rods & frameworks", "Impulse, collisions, work, energy & power", "Circular motion, SHM & centre of mass"], 104),
        unit("Probability & Statistics", "Conditional probability and distributions", ["Probability & Bayes' theorem", "Random variables & statistical measures"], 46),
      ],
    },
  },
  "al-accounting": {
    source: SOURCE,
    grades: {
      12: [
        unit("Accounting Framework & Double Entry", "Foundations, concepts and prime entry books", ["Accounting principles & qualitative characteristics", "Accounting equation & double-entry system", "Source documents, journals & ledgers"]),
        unit("Inventories, BRS & Error Correction", "LKAS 2, reconciliations and suspense accounts", ["Inventory valuation (FIFO, weighted average, LKAS 2)", "Bank Reconciliation Statements", "Control accounts & correction of errors"]),
        unit("Sole Trader & Non-Profit Accounts", "Adjustments and financial statements", ["Accruals, prepayments, depreciation & provisions", "Financial statements of sole proprietorships", "Accounts of non-profit organizations"]),
      ],
      13: [
        unit("Partnership & Incomplete Records", "Changes in ownership and single-entry systems", ["Partnership admission, retirement & dissolution", "Preparing accounts from incomplete records"]),
        unit("Company Accounts (LKAS 1)", "Limited liability company reporting", ["Share & debenture issues", "Statement of Profit or Loss, Equity & Financial Position", "Cash flow statements (LKAS 7)"]),
        unit("Ratio Analysis & Cost/Management Accounting", "Interpreting performance and decision making", ["Liquidity, profitability & solvency ratios", "Cost classification, absorption & marginal costing", "Budgeting & capital investment appraisal"]),
      ],
    },
  },
  "al-business-studies": {
    source: SOURCE,
    grades: {
      12: [
        unit("Business Environment & Ethics", "Nature of business, stakeholders and CSR", ["Needs, wants & business evolution", "Internal & external business environment", "Social responsibility, ethics & government interaction"]),
        unit("Entrepreneurship & Ownership", "Starting and structuring enterprises", ["Entrepreneurial traits & business plans", "Sole traders, partnerships, companies & co-operatives"]),
        unit("Management Functions", "Planning, organizing, leading and controlling", ["Levels of management & decision making", "Leadership styles, motivation & communication"]),
      ],
      13: [
        unit("Human Resource & Operations Management", "People, production and quality", ["Recruitment, training & performance appraisal", "Production methods, inventory & quality control"]),
        unit("Marketing & Financial Management", "4Ps, market research and business finance", ["Product, price, place & promotion strategies", "Sources of finance, capital markets & financial planning"]),
        unit("Global Business & Contemporary Trends", "International trade and e-business", ["Export/import procedures & trade blocs", "E-commerce, digital transformation & SMEs"]),
      ],
    },
  },
  "al-economics": {
    source: SOURCE,
    grades: {
      12: [
        unit("Basic Economic Problems & Systems", "Scarcity, choice and resource allocation", ["Opportunity cost & production possibility frontier", "Market, command & mixed economies"]),
        unit("Demand, Supply & Market Equilibrium", "Price mechanism and elasticity", ["Laws of demand & supply", "Price, income & cross elasticity", "Government price controls, taxes & subsidies"]),
        unit("Production, Costs & Market Structures", "Firm behaviour and competition", ["Short-run & long-run production and costs", "Perfect competition, monopoly, monopolistic & oligopoly"]),
        unit("National Income Accounting", "Measuring GDP, GNP and circular flow", ["Circular flow of income", "Output, income & expenditure approaches"]),
      ],
      13: [
        unit("Macroeconomic Equilibrium & Money", "Aggregate demand/supply, banking and inflation", ["Keynesian multiplier & AD-AS model", "Money supply, central banking & monetary policy", "Inflation and unemployment"]),
        unit("Public Finance & Fiscal Policy", "Government revenue, expenditure and debt", ["Taxation principles & budget deficits", "Fiscal policy instruments"]),
        unit("International Trade & Finance", "Comparative advantage, BOP and exchange rates", ["Trade theories & protectionism", "Balance of Payments & exchange rate regimes"]),
        unit("Economic Growth & Sri Lankan Economy", "Development indicators and policy", ["Human development & sustainable growth", "Sectoral structure & current policies of Sri Lanka"]),
      ],
    },
  },
  "al-ict": {
    source: SOURCE,
    grades: {
      12: [
        unit("Information, Hardware & Data Representation", "Number systems, encoding and architecture", ["Data vs. information & computer evolution", "Binary, octal, hex, 2's complement & floating point", "Logic gates, Boolean algebra & Karnaugh maps"]),
        unit("Operating Systems & Networking", "OS internals, TCP/IP and subnetting", ["Process scheduling & memory management", "OSI/TCP-IP layers, IPv4 subnetting & routing"]),
        unit("Systems Analysis & Database Systems", "SDLC, ER diagrams and SQL", ["SDLC models, DFDs & feasibility", "Relational model, normalization (1NF–3NF) & SQL"]),
      ],
      13: [
        unit("Programming in Python", "Structured algorithms and data structures", ["Flowcharts, pseudocode & Python syntax", "Control structures, functions, lists & file handling"]),
        unit("Web Development", "HTML, CSS, JavaScript and PHP/MySQL", ["Semantic HTML & CSS styling", "Client-side validation & server-side database connectivity"]),
        unit("IoT, E-Commerce & Ethics", "Emerging technologies and digital society", ["Arduino/IoT sensors & actuators", "E-commerce models, AI, cloud & cyber law"]),
      ],
    },
  },
  "al-engineering-technology": {
    source: SOURCE,
    grades: {
      12: [
        unit("Safety, Metrology & Engineering Drawing", "Standards, precision tools and orthographic drawing", ["Workshop safety & quality standards", "Precision measuring instruments", "Orthographic, isometric & CAD basics"]),
        unit("Construction & Mechanical Systems", "Civil elements, power transmission and automotive", ["Building materials, foundations & concrete", "Gears, belts, clutches & internal combustion engines"]),
        unit("Basic Electrical & Production Tech", "House wiring and workshop fabrication", ["Single-phase domestic wiring & earthing", "Lathe, milling, welding & fitting processes"]),
      ],
      13: [
        unit("Electrical Machinery & Electronics", "Transformers, motors and semiconductor circuits", ["DC/AC motors, generators & three-phase power", "Diodes, transistors, op-amps & digital logic"]),
        unit("Fluid Machinery, Water & Waste", "Pumps, turbines and environmental engineering", ["Centrifugal/reciprocating pumps & turbines", "Water supply systems & waste management"]),
        unit("Surveying, Estimating & Management", "Levelling, BOQs and project entrepreneurship", ["Chain & levelling surveys", "Preparing estimates & Bills of Quantities (BOQ)", "Technology management & entrepreneurship"]),
      ],
    },
  },
  "al-sft": {
    source: SOURCE,
    grades: {
      12: [
        unit("Applied Mathematics for Technology", "Algebra, trigonometry, calculus & statistics", ["Mensuration, indices & logarithms", "Trigonometric applications & coordinate geometry", "Descriptive statistics & probability"]),
        unit("Applied Mechanics, Fluids & Thermal", "Forces, hydrostatics and heat in engineering", ["Vectors, equilibrium, moments & friction", "Pressure, Archimedes' principle & viscosity", "Thermal expansion & heat transfer"]),
        unit("Matter, Bonding & Electrochemistry", "Chemical foundations for materials", ["Atomic structure, bonding & stoichiometry", "Acids, bases, corrosion & electrochemistry"]),
      ],
      13: [
        unit("Electricity, Optics & Modern Physics", "Circuits, waves and instrumentation", ["DC/AC circuits, transformers & sensors", "Optics, lasers & electromagnetic waves"]),
        unit("Industrial Chemistry & Polymers", "Materials, water quality and fuels", ["Polymers, ceramics & composite materials", "Water treatment & renewable energy sources"]),
        unit("Applied Biology & ICT Tools", "Microbiology, nutrition and data analysis", ["Microorganisms in food & industry", "Human nutrition, ergonomics & spreadsheet data analysis"]),
      ],
    },
  },
  "al-political-science": {
    source: SOURCE,
    grades: {
      12: [
        unit("Nature & Scope of Political Science", "Core concepts: power, authority and sovereignty", ["Evolution and approaches to political science", "Power, legitimacy, rights and liberty"]),
        unit("The State & Systems of Government", "Origins, organs and constitutional models", ["Theories of the state & welfare state", "Unitary vs. federal; parliamentary vs. presidential", "Separation of powers"]),
        unit("Political Ideologies", "Major modern political thought", ["Liberalism, Socialism, Marxism, Fascism & Nationalism"]),
      ],
      13: [
        unit("Participation, Parties & Good Governance", "Elections, civil society and human rights", ["Political parties, pressure groups & electoral systems", "Rule of law, accountability & human rights"]),
        unit("Constitutional History of Sri Lanka", "Colonial rule to the 1978 Constitution", ["British administrative & constitutional reforms", "Soulbury, 1972 Republican & 1978 Constitutions"]),
        unit("Contemporary Global Politics", "International organizations and foreign policy", ["UN, SAARC, NAM, EU & globalization", "Sri Lanka's foreign policy & global conflicts"]),
      ],
    },
  },
  "al-geography": {
    source: SOURCE,
    grades: {
      12: [
        unit("Geomorphology & Earth Processes", "Plate tectonics, weathering and landforms", ["Internal earth structure & plate boundaries", "Fluvial, coastal, arid & glacial landforms"]),
        unit("Climatology & Hydrology", "Atmosphere, global climate and water cycle", ["Heat budget, pressure belts & monsoons", "Hydrological cycle, oceans & climate change"]),
        unit("Biogeography & Soils", "Ecosystems, biomes and soil profiles", ["Soil formation & degradation", "Global biomes & biodiversity conservation"]),
      ],
      13: [
        unit("Population & Settlement Geography", "Demographics, migration and urbanization", ["Demographic transition & population pyramids", "Rural/urban settlements & urban planning"]),
        unit("Economic & Regional Geography", "Agriculture, industry and Sri Lanka's regions", ["Agricultural & industrial location theories", "Regional development disparities in Sri Lanka"]),
        unit("Practical Geography & GIS", "Topographic maps, weather maps and spatial data", ["1:50,000 map analysis & cross-sections", "Statistical cartography & GIS fundamentals"]),
      ],
    },
  },
  "al-general-english": {
    source: SOURCE,
    grades: {
      12: [
        unit("Sri Lankan Achievers & Living in Harmony", "Reading, vocabulary and cultural comprehension", ["Reading biographical & multicultural texts", "Contextual vocabulary & word formation", "Paragraph cohesion & coherence"]),
        unit("Relationships, Health & Well-being", "Grammar in use and functional communication", ["Tense consistency, modals & conditionals", "Formal/informal letters & notices", "Listening & speaking fluency"]),
      ],
      13: [
        unit("Science, Technology & Environment", "Critical reading and academic writing", ["Analyzing informational & argumentative texts", "Summary writing & note-making", "Passive voice & reported speech"]),
        unit("Arts, Media, Economics & Work", "Exam mastery for Paper I & II", ["Interpreting charts, graphs & advertisements", "Argumentative & expository essays", "CVs, cover letters & workplace English"]),
      ],
    },
  },
};
