import type { Section } from "./types";

export const scopeOfPhysics: Section[] = [
  {
    id: "what",
    title: "What physics studies",
    outcomes: ["PHY-1.1-o1"],
    blocks: [
      {
        type: "p",
        text: "Physics is the foundational branch of science that studies **matter**, **energy**, and the laws governing how they interact and transform. It asks what the Universe is made of, how objects move, how forces act, and why natural systems behave the way they do.",
      },
      {
        type: "key",
        term: "Physics",
        text: "The study of energy, of the behaviour of matter in relation to energy, and of how energy transforms from one form to another.",
      },
      {
        type: "h",
        text: "Matter, energy, and conservation",
      },
      {
        type: "p",
        text: "**Matter** is anything that has mass and occupies space—a granite rock, water, or the air in a bicycle tyre. **Energy** is the capacity to do work. Unlike matter, energy has no shape or volume of its own; we observe it through what it produces: motion, heat, light, sound, or chemical and nuclear change.",
      },
      {
        type: "p",
        text: "Across all of physics, one rule holds without exception: **energy cannot be created or destroyed**—it only converts from one form to another or transfers between systems. In nuclear and particle physics, Einstein's relation **E = mc²** shows that mass itself is a concentrated form of energy, uniting matter and energy into a single conservation law.",
      },
      {
        type: "table",
        caption: "Energy transformations in everyday devices and natural systems",
        head: ["Device or process", "Primary energy before", "Useful energy after", "Unwanted / dissipated energy"],
        rows: [
          ["Hydro-power station", "Gravitational potential energy of water", "Electrical energy", "Thermal & sound energy in turbines"],
          ["Electric fan", "Electrical energy", "Kinetic energy of air", "Thermal energy in motor coils"],
          ["Solar photovoltaic cell", "Radiant (light) energy", "Electrical energy", "Thermal energy (panel heating)"],
          ["Loudspeaker", "Electrical energy", "Sound energy", "Thermal energy in voice coil"],
          ["Photosynthesis", "Radiant (light) energy", "Chemical energy in glucose", "Thermal energy"],
          ["Car brakes", "Kinetic energy of car", "— (stopping the car)", "Thermal energy in brake pads & discs"],
        ],
      },
      {
        type: "think",
        question: "A rubber ball is dropped, bounces several times, and eventually comes to rest on the floor. Where did its initial gravitational potential energy go?",
        answer: "During the fall, air resistance turns a small fraction into thermal energy. At each bounce, inelastic deformation of the ball and floor converts mechanical energy into thermal energy and sound. The total energy of the ball, floor, and air is unchanged—it has simply spread out into less usable thermal energy.",
      },
      {
        type: "note",
        tone: "exam",
        text: "When describing an energy transformation in an exam, always state **both** the initial form and the final form(s). Remember that in every real machine, some energy is dissipated as thermal energy, so efficiency is always less than 100%.",
      },
      {
        type: "h",
        text: "The core branches of the A/L syllabus",
      },
      {
        type: "list",
        items: [
          "**Measurement & Mechanics**: physical quantities, kinematics, Newton's laws, equilibrium, work, energy, rotational and fluid dynamics.",
          "**Oscillations & Waves**: simple harmonic motion, mechanical waves, acoustics, electromagnetic waves, and optics.",
          "**Thermal Physics**: temperature, expansion, gas laws, kinetic theory, heat exchange, and thermodynamics.",
          "**Fields**: gravitational, electrostatic, and magnetic fields.",
          "**Current Electricity & Electronics**: DC circuits, electrical measurements, electromagnetic induction, diodes, transistors, op-amps, and digital logic.",
          "**Mechanical Properties & Matter and Radiation**: elasticity, viscosity, surface tension, quantum phenomena, nuclear physics, and elementary particles.",
        ],
      },
      {
        type: "quiz",
        question: "Which statement best defines the scope of physics?",
        options: [
          "Only the study of forces and motion of large objects",
          "The study of matter, energy, and how energy transforms and interacts with matter",
          "The study of chemical reactions and the composition of substances",
          "The classification of living organisms and ecosystems",
        ],
        answer: 1,
        why: "Mechanics is just one branch of physics. Chemistry focuses on chemical reactions and biology on living systems, though both ultimately rest on physical laws of matter and energy.",
      },
    ],
  },
  {
    id: "scale",
    title: "From particles to the Universe",
    outcomes: ["PHY-1.1-o2"],
    blocks: [
      {
        type: "p",
        text: "Physics spans a broader range of scales than any other discipline—from subatomic quarks smaller than **10⁻¹⁸ m** to cosmic structures spanning **10²⁷ m**, and from nuclear collision times of **10⁻²³ s** to the age of the Universe (**~4.3 × 10¹⁷ s**). To compare such vast extremes cleanly, physicists use **powers of ten**, called orders of magnitude.",
      },
      {
        type: "scale",
        prompt: "Drag the slider to travel from inside the proton to the edge of the observable Universe.",
        stops: [
          { power: -15, name: "Proton", text: "About 10⁻¹⁵ m. Even a proton is not fundamental—it is built from three quarks." },
          { power: -10, name: "Atom", text: "About 10⁻¹⁰ m. Roughly 100 000 times wider than its nucleus, meaning an atom is almost entirely empty space." },
          { power: -7, name: "Wavelength of light", text: "Visible light has wavelengths from about 4 × 10⁻⁷ m (violet) to 7 × 10⁻⁷ m (red)." },
          { power: -5, name: "Red blood cell", text: "About 8 × 10⁻⁶ m across, close to 10⁻⁵ m." },
          { power: 0, name: "A person", text: "About 1 m (10⁰ m)—the scale of everyday human experience." },
          { power: 3, name: "A mountain", text: "Adam's Peak (Sri Pada) rises about 2.2 × 10³ m above sea level." },
          { power: 7, name: "The Earth", text: "Diameter is about 1.3 × 10⁷ m." },
          { power: 11, name: "Earth to Sun", text: "About 1.5 × 10¹¹ m (1 astronomical unit). Light takes just over 8 minutes to cross it." },
          { power: 16, name: "A light year", text: "The distance light travels in one year: 9.5 × 10¹⁵ m, close to 10¹⁶ m." },
          { power: 21, name: "Our galaxy", text: "The Milky Way is roughly 10²¹ m across and contains hundreds of billions of stars." },
          { power: 27, name: "Observable Universe", text: "About 9 × 10²⁶ m across, close to 10²⁷ m." },
        ],
      },
      {
        type: "key",
        term: "Fundamental particle",
        text: "A particle with no known internal structure or smaller constituents. Electrons and quarks are fundamental particles; protons and neutrons are composite particles made of quarks.",
      },
      {
        type: "h",
        text: "Domains of physics across scale and speed",
      },
      {
        type: "table",
        caption: "Which framework of physics applies at different scales",
        head: ["Domain", "Typical scale / speed", "Framework used", "Example"],
        rows: [
          ["Everyday macroscopic", "10⁻⁶ m to 10⁹ m, v ≪ c", "Classical mechanics & electromagnetism", "Projectiles, bridges, electric motors"],
          ["Atomic & subatomic", "< 10⁻⁹ m, v ≪ c", "Quantum mechanics", "Photoelectric effect, atomic spectra, semiconductors"],
          ["High-speed", "v comparable to c (3 × 10⁸ m s⁻¹)", "Special relativity", "Particle accelerators, GPS satellite clock corrections"],
          ["Cosmic & strong gravity", "Stars, galaxies, black holes", "General relativity & astrophysics", "Planetary orbits, gravitational lensing, expanding Universe"],
        ],
      },
      {
        type: "sort",
        prompt: "Match each object or distance to its approximate length scale.",
        groups: ["Subatomic / Atomic (< 10⁻⁹ m)", "Human / Earth (10⁰ to 10⁷ m)", "Astronomical (> 10¹⁰ m)"],
        items: [
          { text: "Diameter of a hydrogen atom (~10⁻¹⁰ m)", group: 0, why: "Atomic scale is around 10⁻¹⁰ m (1 ångström)." },
          { text: "Radius of a gold nucleus (~10⁻¹⁴ m)", group: 0, why: "Nuclei are ~10 000 times smaller than atoms." },
          { text: "Height of Pidurutalagala (~2.5 × 10³ m)", group: 1, why: "Kilometre scale is 10³ m." },
          { text: "Diameter of the Earth (~1.3 × 10⁷ m)", group: 1, why: "Planetary diameter is on the order of 10⁷ m." },
          { text: "Distance from Earth to Sun (~1.5 × 10¹¹ m)", group: 2, why: "Interplanetary distances are 10¹¹ m and above." },
          { text: "Diameter of the Milky Way (~10²¹ m)", group: 2, why: "Galactic distances span tens of thousands of light years." },
        ],
      },
      {
        type: "note",
        tone: "remember",
        text: "Each step of 1 in the power of ten is a factor of **10**. From an atom (10⁻¹⁰ m) to a red blood cell (10⁻⁵ m) is 5 orders of magnitude—a factor of **100 000**.",
      },
      {
        type: "quiz",
        question: "How many orders of magnitude separate the diameter of an atom (~10⁻¹⁰ m) from the diameter of the Earth (~10⁷ m)?",
        options: ["3", "10", "17", "70"],
        answer: 2,
        why: "Subtract the exponents: 7 − (−10) = 17 orders of magnitude, meaning the Earth is roughly 10¹⁷ times wider than an atom.",
      },
    ],
  },
  {
    id: "daily",
    title: "Physics in daily life and nature",
    outcomes: ["PHY-1.1-o3"],
    blocks: [
      {
        type: "p",
        text: "Physics is not confined to laboratories—every natural phenomenon and everyday tool operates on physical principles. In A/L Physics, you are expected to look at an ordinary observation or natural event and **identify the exact principle** that explains it.",
      },
      {
        type: "table",
        caption: "Everyday events, natural phenomena, and the physics behind them",
        head: ["Observation or phenomenon", "Governing principle", "Physical explanation"],
        rows: [
          ["A sharp knife cuts easily", "Pressure (P = F/A)", "Concentrating the same force onto a tiny edge area produces very high pressure."],
          ["Water stays cool in a clay pot", "Evaporation & latent heat", "Water seeping through porous clay evaporates, drawing latent heat from the remaining water."],
          ["Lightning is seen before thunder is heard", "Wave speeds", "Light travels at ~3 × 10⁸ m s⁻¹, whereas sound in air travels at ~330 m s⁻¹."],
          ["Passengers lurch forward when a bus brakes", "Inertia (Newton's 1st law)", "Their bodies tend to maintain their state of forward motion while the bus decelerates."],
          ["Sea breeze blows onto the coast by day", "Specific heat capacity & convection", "Land heats faster than water; warm air rises over land and cooler air flows in from the sea."],
          ["A rainbow forms after rain", "Refraction, dispersion & internal reflection", "Raindrops refract and disperse sunlight by wavelength, reflecting it back to the observer."],
          ["Food cooks faster in a pressure cooker", "Boiling point & pressure", "Trapped steam raises pressure, raising water's boiling point above 100 °C."],
          ["Ice floats on water", "Anomalous expansion & upthrust", "Ice is less dense than liquid water at 0 °C, so it displaces its weight before submerging."],
        ],
      },
      {
        type: "cards",
        prompt: "Think through the physics explanation for each everyday question, then flip the card to check.",
        cards: [
          {
            front: "Why does a metal spoon feel colder than a wooden spoon in the same room?",
            back: "Both are at room temperature, but metal has much higher thermal conductivity and draws heat away from your warmer hand faster.",
          },
          {
            front: "Why does a straight pencil look bent when placed in a glass of water?",
            back: "Light from the submerged part changes speed and bends away from the normal as it passes from water into air (refraction).",
          },
          {
            front: "Why do wet clothes dry faster on a windy day?",
            back: "Moving air sweeps away humid air near the cloth, keeping the vapour pressure gradient steep so net evaporation stays high.",
          },
          {
            front: "Why do tractors have wide rear tyres?",
            back: "Increasing the contact area reduces the pressure on soft soil (P = F/A), preventing the tractor from sinking.",
          },
          {
            front: "Why does water rise up narrow xylem vessels or a cotton wick?",
            back: "Capillary action driven by surface tension and adhesive forces between water molecules and the narrow walls.",
          },
          {
            front: "Why do coastal towns have milder day–night temperature swings than inland towns?",
            back: "Water has a very high specific heat capacity, so the nearby ocean absorbs and releases large amounts of heat with little temperature change.",
          },
        ],
      },
      {
        type: "quiz",
        question: "Why does a steel ship float on water even though steel is nearly eight times denser than water?",
        options: [
          "Surface tension supports the hull",
          "The ship's hollow shape makes its average density less than that of water, so upthrust balances its weight",
          "Salt water reduces the gravitational force on steel",
          "The engines continuously push the ship upward",
        ],
        answer: 1,
        why: "By Archimedes' principle, the hollow hull encloses air so the ship's overall average density is less than water's density; it displaces a weight of water equal to its own weight.",
      },
      {
        type: "note",
        tone: "exam",
        text: "When answering 'explain why' questions, **name the physical principle first** (e.g., *thermal conduction*, *refraction*, *Archimedes' principle*), then link it step by step to the observation.",
      },
    ],
  },
  {
    id: "technology",
    title: "Physics, society and technology",
    outcomes: ["PHY-1.1-o4"],
    blocks: [
      {
        type: "p",
        text: "Major technological breakthroughs almost always grow out of curiosity-driven physics research. Faraday's studies of **electromagnetic induction** made power grids and generators possible; quantum mechanics of **semiconductors** led to transistors, integrated circuits, and modern computing.",
      },
      {
        type: "table",
        caption: "The five syllabus technology areas and their underlying physics",
        head: ["Sector", "Key technologies", "Underlying physics principles"],
        rows: [
          ["Transport", "Efficient engines, airbags & ABS, aircraft wings, bullet/maglev trains, GPS", "Thermodynamics, Newton's laws & impulse, fluid dynamics (Bernoulli), electromagnetism, relativity (GPS timing)"],
          ["Communication", "Radio, mobile networks, optical fibres, communication satellites", "Electromagnetic waves, modulation, total internal reflection (optical fibres), orbital mechanics"],
          ["Energy production & use", "Hydro-power, solar PV panels, wind turbines, nuclear reactors, LED lighting", "Gravitational PE & electromagnetic induction, photoelectric/semiconductor physics, nuclear fission, energy efficiency"],
          ["Medicine", "X-ray imaging, ultrasound, MRI, laser eye surgery, radiotherapy", "High-energy EM radiation, high-frequency sound reflection, nuclear magnetic resonance, stimulated emission, ionising radiation"],
          ["Earth & space exploration", "Seismographs, weather satellites, space telescopes, rockets", "Seismic wave refraction/reflection, remote sensing, optics & radio waves, conservation of momentum"],
        ],
      },
      {
        type: "cards",
        prompt: "Test yourself: name the exact physics principle behind each modern technology.",
        cards: [
          {
            front: "Optical fibre internet cables",
            back: "Total internal reflection of light pulses inside glass fibres of higher refractive index than the cladding.",
          },
          {
            front: "Hydro-electric generators",
            back: "Electromagnetic induction (Faraday's law): falling water turns turbines that rotate coils in a magnetic field.",
          },
          {
            front: "Ultrasound medical imaging",
            back: "Reflection (echoes) of high-frequency sound waves (> 20 kHz) at boundaries between tissues of different acoustic impedance.",
          },
          {
            front: "Rocket propulsion in vacuum",
            back: "Newton's third law and conservation of linear momentum: hot exhaust gases expelled backward push the rocket forward.",
          },
        ],
      },
      {
        type: "sort",
        prompt: "Sort each technology into the syllabus sector where it primarily belongs.",
        groups: ["Transport", "Communication", "Energy", "Medicine", "Earth & space"],
        items: [
          { text: "Optical fibre network", group: 1, why: "Transmits high-speed data as light pulses." },
          { text: "Ultrasound scanner", group: 3, why: "Images internal organs using high-frequency sound waves." },
          { text: "Seismograph", group: 4, why: "Detects seismic waves to map earthquakes and Earth's interior." },
          { text: "Solar photovoltaic panel", group: 2, why: "Converts sunlight directly into electrical energy via semiconductors." },
          { text: "Airbag and crumple zone", group: 0, why: "Increases collision time to reduce impact force in vehicles." },
          { text: "Radio telescope", group: 4, why: "Collects radio waves from distant celestial objects." },
        ],
      },
      {
        type: "think",
        question: "Physics-based technology solves problems, yet can also create new challenges for society. Give one example of a side effect and how physics helps address it.",
        answer: "Example: fossil-fuel power stations and vehicles emit greenhouse gases and waste heat. Physics helps mitigate this through higher-efficiency solar cells and wind turbines, LED lighting, regenerative braking in electric vehicles, and improved thermal insulation.",
      },
    ],
  },
  {
    id: "method",
    title: "The scientific method",
    outcomes: ["PHY-1.1-o5"],
    blocks: [
      {
        type: "p",
        text: "Physics does not accept an idea merely because it sounds logical or comes from authority. Every claim must be **tested against repeatable observation and experiment**. The scientific method is the structured workflow physicists use to investigate nature reliably.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "**Observe**: notice a pattern, discrepancy, or physical phenomenon.",
          "**Ask a question**: frame a specific question that can be answered by measurement.",
          "**Form a hypothesis**: propose a testable, falsifiable explanation or prediction.",
          "**Design & conduct an experiment**: vary one independent variable, measure the dependent variable, and hold all other variables constant.",
          "**Analyse the data**: record readings with units, plot graphs, calculate gradients, and assess uncertainties.",
          "**Draw a conclusion**: check whether the evidence supports or refutes the hypothesis; revise the hypothesis if needed.",
          "**Communicate & replicate**: publish methods and results so other scientists can independently verify them.",
        ],
      },
      {
        type: "key",
        term: "Testable (falsifiable) hypothesis",
        text: "A proposed explanation that makes clear predictions capable of being proved wrong by experiment. If no conceivable observation could disprove a claim, it lies outside science.",
      },
      {
        type: "order",
        prompt: "A student notices that long pendulum clocks tick more slowly. Put the steps of the investigation in the correct order.",
        steps: [
          "Notice that long pendulums seem to swing more slowly",
          "Ask how the length of a pendulum affects its period",
          "Hypothesise that a longer pendulum has a longer period",
          "Measure the time for 10 swings at several different lengths",
          "Plot a graph of period squared against length",
          "Conclude whether the data supports the hypothesis",
        ],
      },
      {
        type: "h",
        text: "Variables and a fair test",
      },
      {
        type: "table",
        caption: "The three types of variable in a controlled experiment",
        head: ["Variable type", "Role in experiment", "Example: simple pendulum"],
        rows: [
          ["Independent variable", "Deliberately changed by the experimenter", "Length of the pendulum (l)"],
          ["Dependent variable", "Measured as the outcome", "Period of one oscillation (T)"],
          ["Controlled variables", "Kept constant so they do not confound the result", "Mass of bob, small angular amplitude (< 10°), location (g)"],
        ],
      },
      {
        type: "p",
        text: "If two variables change at the same time, you cannot know which one caused the change. Test this yourself with the interactive pendulum lab below—change **one** variable at a time and record your readings.",
      },
      {
        type: "pendulum",
        prompt: "Investigate what determines the period of a simple pendulum: length, mass, or release angle.",
      },
      {
        type: "think",
        question: "Which variable changed the period, and why is it good laboratory practice to time 10 or 20 oscillations instead of just 1?",
        answer: "Only length significantly affects the period (T = 2π√(l/g)); mass has no effect, and small angles barely change T. Timing 20 oscillations and dividing by 20 reduces human reaction-time error per period by a factor of 20.",
      },
      {
        type: "quiz",
        question: "A student wants to test how the electrical resistance of a copper wire depends on its length. Which set of variables is correct?",
        options: [
          "Independent: resistance; Dependent: length; Controlled: temperature",
          "Independent: length; Dependent: resistance; Controlled: cross-sectional area and temperature",
          "Independent: cross-sectional area; Dependent: length; Controlled: resistance",
          "Independent: temperature; Dependent: cross-sectional area; Controlled: length",
        ],
        answer: 1,
        why: "The student deliberately varies length (independent) and measures resistance (dependent), while keeping material, cross-sectional area, and temperature constant.",
      },
      {
        type: "note",
        tone: "careful",
        text: "An experiment whose results disagree with your hypothesis is **not** a failed experiment. Ruling out an incorrect idea is a genuine scientific advance.",
      },
    ],
  },
  {
    id: "inference",
    title: "Observation and inference",
    outcomes: ["PHY-1.1-o6"],
    blocks: [
      {
        type: "p",
        text: "Progress in physics depends on two distinct mental steps: **observations** (what instruments or senses directly record) and **inferences** (what we deduce from those observations). Separating the two is vital because a careful observation remains valid forever, whereas an inference can be refined as better evidence arrives.",
      },
      {
        type: "key",
        term: "Observation vs Inference",
        text: "An observation is direct data obtained using the senses or measuring instruments. An inference is a logical conclusion or model reasoned out to explain those observations.",
      },
      {
        type: "h",
        text: "Landmark examples of observation leading to inference",
      },
      {
        type: "p",
        text: "In Rutherford's gold-foil experiment, alpha particles were fired at an ultra-thin gold sheet. **Observation**: most particles passed straight through, a few deflected sharply, and a tiny fraction bounced nearly straight back. **Inference**: an atom is mostly empty space, with its positive charge and nearly all its mass concentrated in a tiny central nucleus.",
      },
      {
        type: "cards",
        prompt: "Turn each card to see how physicists separated raw observation from inference.",
        cards: [
          {
            front: "Rutherford (1911): Alpha-particle scattering",
            back: "Observation: ~1 in 8000 alpha particles deflected > 90°. Inference: Positive charge and mass are concentrated in a tiny, dense nucleus.",
          },
          {
            front: "Faraday (1831): Moving magnet near a coil",
            back: "Observation: Galvanometer needle deflects only while the magnet moves. Inference: Changing magnetic flux induces an electromotive force.",
          },
          {
            front: "Hubble (1929): Light from distant galaxies",
            back: "Observation: Spectral lines from distant galaxies are redshifted proportionally to distance. Inference: The Universe is expanding.",
          },
        ],
      },
      {
        type: "sort",
        prompt: "Classify each statement as an Observation or an Inference.",
        groups: ["Observation", "Inference"],
        items: [
          { text: "Most alpha particles passed straight through the gold foil", group: 0, why: "Directly detected on the zinc-sulphide screen." },
          { text: "Atoms are mostly empty space", group: 1, why: "A conclusion deduced from the alpha-scattering pattern." },
          { text: "The mercury thermometer reads 31.5 °C", group: 0, why: "A direct instrument reading." },
          { text: "The liquid was heated recently", group: 1, why: "An explanation inferred from the high temperature reading." },
          { text: "A compass needle deflects near a current-carrying wire", group: 0, why: "Directly seen." },
          { text: "An electric current produces a magnetic field", group: 1, why: "The underlying physical conclusion." },
        ],
      },
      {
        type: "h",
        text: "Scientific laws and scientific theories",
      },
      {
        type: "table",
        caption: "Comparing a scientific law and a scientific theory",
        head: ["Feature", "Scientific law", "Scientific theory"],
        rows: [
          ["What it does", "Describes *what* happens (often as a mathematical relation)", "Explains *why* and *how* phenomena occur"],
          ["Examples", "Ohm's law (V = IR), Boyle's law (PV = constant), Newton's law of gravitation", "Kinetic theory of gases, quantum theory, general theory of relativity"],
          ["Can one become the other?", "No—laws and theories serve different roles", "No—a well-tested theory does not 'graduate' into a law"],
        ],
      },
      {
        type: "p",
        text: "Physics always remains open to revision. Newton's laws describe everyday motion with extraordinary precision, yet fail near the speed of light or at atomic scales—where Einstein's relativity and quantum mechanics take over. Older laws are not discarded; rather, **their domain of validity is defined**.",
      },
      {
        type: "note",
        tone: "remember",
        text: "A scientific **theory** is not a guess—it is a thoroughly tested explanatory framework supported by a large body of independent observations.",
      },
      {
        type: "quiz",
        question: "Careful, repeated measurements in several independent laboratories contradict an established physics theory. What is the proper scientific response?",
        options: [
          "Discard the new measurements because the theory is well known",
          "Adjust the measured values so they match the theory",
          "Revise, refine, or replace the theory so it accounts for the new observations",
          "Declare that physics cannot study that phenomenon",
        ],
        answer: 2,
        why: "Observation is the final judge in physics. Once measurements are verified and reproducible, the theory must be modified or extended to explain them.",
      },
    ],
  },
];
