import type { Section } from "./types";

export const usingUnits: Section[] = [
  {
    id: "quantities",
    title: "Fundamental, derived and supplementary quantities",
    outcomes: ["PHY-1.2-o1"],
    blocks: [
      {
        type: "p",
        text: "Any property of a body or phenomenon that can be measured—directly or indirectly—and expressed as a number is a **physical quantity**. Length, mass, time, temperature, and electric current are physical quantities; beauty, pain, or honesty are not, because they cannot be measured on a standard physical scale.",
      },
      {
        type: "key",
        term: "Fundamental (base) vs Derived quantities",
        text: "A **fundamental (base) physical quantity** is defined independently and is not expressed in terms of other quantities. A **derived physical quantity** is defined by multiplying or dividing base quantities according to a physical law.",
      },
      {
        type: "h",
        text: "The seven SI base quantities and base units",
      },
      {
        type: "p",
        text: "In 1960, scientists agreed on the **International System of Units (SI)** so measurements made anywhere in the world share one exact standard. Every derived SI unit is built from just **seven base units**.",
      },
      {
        type: "table",
        caption: "The seven fundamental physical quantities and their SI base units",
        head: ["Base quantity", "Quantity symbol", "SI base unit", "Unit symbol"],
        rows: [
          ["Length", "l, s, r", "metre", "m"],
          ["Mass", "m", "kilogram", "kg"],
          ["Time", "t", "second", "s"],
          ["Electric current", "I", "ampere", "A"],
          ["Thermodynamic temperature", "T", "kelvin", "K"],
          ["Amount of substance", "n", "mole", "mol"],
          ["Luminous intensity", "Iᵥ", "candela", "cd"],
        ],
      },
      {
        type: "note",
        tone: "careful",
        text: "In electricity, **electric current (A)** is the base quantity—not electric charge! **Electric charge (C)** is derived from current and time using Q = I t, so 1 C = 1 A s.",
      },
      {
        type: "h",
        text: "Supplementary units: radian and steradian",
      },
      {
        type: "p",
        text: "Two geometric quantities sit alongside the seven base units as **supplementary units** (often treated as dimensionless derived units in modern SI): **plane angle** and **solid angle**.",
      },
      {
        type: "table",
        caption: "SI supplementary units",
        head: ["Quantity", "Definition", "Unit name", "Symbol", "Base equivalent"],
        rows: [
          ["Plane angle (θ)", "Arc length / radius (θ = s / r)", "radian", "rad", "m m⁻¹ = 1 (dimensionless)"],
          ["Solid angle (Ω)", "Surface area / radius² (Ω = A / r²)", "steradian", "sr", "m² m⁻² = 1 (dimensionless)"],
        ],
      },
      {
        type: "p",
        text: "Remember that a full circle subtends **2π rad** (= 360°), so **1 rad ≈ 57.3°**. A full sphere subtends **4π sr** around its centre.",
      },
      {
        type: "sort",
        prompt: "Classify each physical quantity as a Base quantity or a Derived quantity.",
        groups: ["Base quantity", "Derived quantity"],
        items: [
          { text: "Electric current (I)", group: 0, why: "Ampere (A) is one of the 7 SI base units." },
          { text: "Electric charge (Q)", group: 1, why: "Derived from Q = I t (unit: A s = C)." },
          { text: "Thermodynamic temperature (T)", group: 0, why: "Kelvin (K) is an SI base unit." },
          { text: "Force (F)", group: 1, why: "Derived from F = m a (unit: kg m s⁻² = N)." },
          { text: "Amount of substance (n)", group: 0, why: "Mole (mol) is an SI base unit." },
          { text: "Density (ρ)", group: 1, why: "Derived from ρ = m / V (unit: kg m⁻³)." },
          { text: "Speed (v)", group: 1, why: "Derived from v = s / t (unit: m s⁻¹)." },
          { text: "Mass (m)", group: 0, why: "Kilogram (kg) is an SI base unit." },
        ],
      },
      {
        type: "quiz",
        question: "Which of the following lists contains ONLY SI base physical quantities?",
        options: [
          "Mass, force, time, electric current",
          "Length, mass, electric charge, temperature",
          "Length, mass, time, electric current, temperature",
          "Velocity, acceleration, time, amount of substance",
        ],
        answer: 2,
        why: "Force, electric charge, velocity, and acceleration are all derived quantities. Length, mass, time, electric current, and thermodynamic temperature are five of the seven SI base quantities.",
      },
    ],
  },
  {
    id: "si-units",
    title: "SI derived units and writing conventions",
    outcomes: ["PHY-1.2-o2"],
    blocks: [
      {
        type: "p",
        text: "Every derived quantity's SI unit comes directly from its defining equation. Many frequently used combinations are given **special names** (such as newton, joule, watt, and pascal) to keep equations compact, but in unit checks and dimensional analysis you must be able to unpack any special unit back into **SI base units**.",
      },
      {
        type: "derive",
        prompt: "Explore each derived quantity, its defining equation, and its SI base-unit breakdown. Switch to Quiz mode to test yourself.",
        quantities: [
          { name: "Force", symbol: "F", formula: "F = m a", derived: "N (newton)", base: "kg m s⁻²", note: "1 N accelerates 1 kg at 1 m s⁻²." },
          { name: "Pressure / Stress", symbol: "P", formula: "P = F / A", derived: "Pa (pascal)", base: "kg m⁻¹ s⁻²", note: "1 Pa = 1 N m⁻² = (kg m s⁻²) / m²." },
          { name: "Work / Energy", symbol: "W, E", formula: "W = F s", derived: "J (joule)", base: "kg m² s⁻²", note: "1 J = 1 N m. Torque (moment) has the same base units but is written N m, never J." },
          { name: "Power", symbol: "P", formula: "P = W / t", derived: "W (watt)", base: "kg m² s⁻³", note: "1 W = 1 J s⁻¹." },
          { name: "Frequency", symbol: "f", formula: "f = 1 / T", derived: "Hz (hertz)", base: "s⁻¹", note: "Used for cycles per second (not angular velocity ω in rad s⁻¹)." },
          { name: "Momentum / Impulse", symbol: "p", formula: "p = m v", derived: "N s", base: "kg m s⁻¹", note: "Impulse F Δt = N s = (kg m s⁻²) s = kg m s⁻¹." },
          { name: "Electric charge", symbol: "Q", formula: "Q = I t", derived: "C (coulomb)", base: "A s", note: "1 C is the charge passing in 1 s when current is 1 A." },
          { name: "Potential difference", symbol: "V", formula: "V = W / Q", derived: "V (volt)", base: "kg m² s⁻³ A⁻¹", note: "1 V = 1 J C⁻¹ = (kg m² s⁻²) / (A s)." },
          { name: "Electrical resistance", symbol: "R", formula: "R = V / I", derived: "Ω (ohm)", base: "kg m² s⁻³ A⁻²", note: "1 Ω = 1 V A⁻¹." },
          { name: "Surface tension", symbol: "T, γ", formula: "γ = F / l", derived: "N m⁻¹", base: "kg s⁻²", note: "Also equals energy per unit area (J m⁻² = kg s⁻²)." },
        ],
      },
      {
        type: "h",
        text: "Official SI writing rules (Paper II marks depend on these)",
      },
      {
        type: "table",
        caption: "SI formatting rules and common mistakes to avoid",
        head: ["Rule", "Correct", "Incorrect"],
        rows: [
          ["Full unit names are lowercase (even after scientists)", "5 newton, 20 joule, 300 kelvin", "5 Newton, 20 Joule"],
          ["Symbols named after scientists use a capital letter", "N, J, W, Pa, A, K, V, Hz, Ω", "n, j, w, pa, a, k"],
          ["Never add 's' for plural on unit symbols", "10 kg, 25 m", "10 kgs, 25 ms"],
          ["Leave a space between number and unit", "5.0 m s⁻¹", "5.0m s⁻¹"],
          ["Do not put a full stop after a unit symbol", "12 cm", "12 cm."],
          ["Use negative indices rather than multiple slashes", "m s⁻² or kg m⁻³", "m/s/s or kg/m/m/m"],
          ["Separate multiplied units with a space or middle dot", "N m or N·m", "Nm (ambiguous)"],
        ],
      },
      {
        type: "note",
        tone: "exam",
        text: "Watch out for **ms** vs **m s**: `10 ms` means 10 milliseconds ($10 \\times 10^{-3}\\text{ s}$), whereas `10 m s` is metre-seconds! Always put a space between distinct unit symbols.",
      },
      {
        type: "quiz",
        question: "Which of the following is the correct expression for 1 volt (V) in SI base units?",
        options: [
          "kg m s⁻² A⁻¹",
          "kg m² s⁻² A⁻¹",
          "kg m² s⁻³ A⁻¹",
          "kg m² s⁻³ A⁻²",
        ],
        answer: 2,
        why: "V = W / Q = (F × s) / (I × t) = (kg m s⁻² × m) / (A s) = kg m² s⁻³ A⁻¹.",
      },
    ],
  },
  {
    id: "magnitude-and-unitless",
    title: "Magnitude, unit size, and unitless quantities",
    outcomes: ["PHY-1.2-o3"],
    blocks: [
      {
        type: "p",
        text: "Every measured physical quantity consists of two parts: a **numerical magnitude (n)** and a **unit (u)**, written as **Q = n u**. Saying a table has length '2' tells us nothing—it could be 2 cm, 2 m, or 2 km.",
      },
      {
        type: "key",
        term: "Inverse relation: n₁ u₁ = n₂ u₂",
        text: "For a fixed physical quantity Q, the numerical value n is **inversely proportional** to the size of the unit u. Choosing a smaller unit gives a larger number (e.g. 2 m = 200 cm = 2000 mm).",
      },
      {
        type: "h",
        text: "Physical quantities without units",
      },
      {
        type: "p",
        text: "Not every physical quantity has a unit. Whenever a quantity is defined as the **ratio of two quantities of the same kind**, their units cancel completely, leaving a **pure number (unitless / dimensionless quantity)**.",
      },
      {
        type: "table",
        caption: "Important unitless physical quantities in the A/L syllabus",
        head: ["Quantity", "Defining ratio", "Why it has no unit"],
        rows: [
          ["Relative density", "Density of substance / density of water", "(kg m⁻³) / (kg m⁻³) = 1"],
          ["Refractive index (n)", "Speed of light in vacuum / speed in medium (c / v)", "(m s⁻¹) / (m s⁻¹) = 1"],
          ["Tensile strain (ε)", "Extension / original length (Δl / l)", "m / m = 1"],
          ["Coefficient of friction (μ)", "Limiting friction / normal reaction (F / R)", "N / N = 1"],
          ["Efficiency (η)", "Useful power output / total power input", "W / W = 1 (or % = × 100)"],
          ["Relative permittivity (εᵣ)", "Permittivity of medium / permittivity of free space", "(F m⁻¹) / (F m⁻¹) = 1"],
          ["Plane angle (θ) & solid angle (Ω)", "s / r  and  A / r²", "m / m = 1  and  m² / m² = 1 (named rad, sr)"],
        ],
      },
      {
        type: "cards",
        prompt: "Check your understanding of magnitudes and unitless quantities, then flip each card.",
        cards: [
          {
            front: "If 1 m² = n cm², why is n = 10 000 and not 100?",
            back: "Because n u is constant and the unit cm² is 100 × 100 = 10 000 times smaller than m², so the numerical value must be 10 000 times larger.",
          },
          {
            front: "Does refractive index (n = 1.5 for glass) have a unit?",
            back: "No. It is the ratio of two speeds (c / v), so m s⁻¹ cancels out completely.",
          },
          {
            front: "Why does stress have units (Pa) while strain has no unit?",
            back: "Stress = F / A (N m⁻² = Pa), whereas strain = Δl / l (m / m), which is a ratio of two lengths.",
          },
          {
            front: "Why is 'radian' often omitted in equations like v = r ω?",
            back: "Because radian is a dimensionless ratio (arc length / radius), so m × (rad s⁻¹) simplifies directly to m s⁻¹.",
          },
        ],
      },
      {
        type: "quiz",
        question: "Which of the following physical quantities has NO unit?",
        options: [
          "Tensile stress",
          "Young's modulus",
          "Tensile strain",
          "Spring constant",
        ],
        answer: 2,
        why: "Tensile strain is extension divided by original length (Δl / l), so metres cancel metres. Stress and Young's modulus have unit Pa (N m⁻²), and spring constant has unit N m⁻¹.",
      },
    ],
  },
  {
    id: "prefixes",
    title: "Multiples, submultiples and SI prefixes",
    outcomes: ["PHY-1.2-o4"],
    blocks: [
      {
        type: "p",
        text: "Writing `0.000 000 005 m` or `3 000 000 000 Hz` is error-prone. SI **prefixes** attach directly before a unit symbol to represent a fixed power of 10—either a **multiple** (larger than 1) or a **submultiple** (smaller than 1).",
      },
      {
        type: "table",
        caption: "SI prefixes you must know for G.C.E. A/L Physics",
        head: ["Prefix", "Symbol", "Factor", "Example"],
        rows: [
          ["tera", "T", "10¹²", "1 TW = 10¹² W"],
          ["giga", "G", "10⁹", "1 GHz = 10⁹ Hz"],
          ["mega", "M", "10⁶", "1 MΩ = 10⁶ Ω"],
          ["kilo", "k", "10³", "1 km = 10³ m"],
          ["hecto", "h", "10²", "1 hPa = 10² Pa"],
          ["deca", "da", "10¹", "1 dam = 10 m"],
          ["deci", "d", "10⁻¹", "1 dm³ = 10⁻³ m³"],
          ["centi", "c", "10⁻²", "1 cm = 10⁻² m"],
          ["milli", "m", "10⁻³", "1 mA = 10⁻³ A"],
          ["micro", "μ", "10⁻⁶", "1 μF = 10⁻⁶ F"],
          ["nano", "n", "10⁻⁹", "1 nm = 10⁻⁹ m"],
          ["pico", "p", "10⁻¹²", "1 pF = 10⁻¹² F"],
          ["femto", "f", "10⁻¹⁵", "1 fm = 10⁻¹⁵ m"],
        ],
      },
      {
        type: "note",
        tone: "careful",
        text: "Three classic prefix traps: **(1)** Case matters—`M` is mega ($10^6$), `m` is milli ($10^{-3}$). **(2)** Never stack prefixes—write `1 pF`, never `1 μμF`. **(3)** `kg` already has `k`—attach prefixes to `g` (gram), so $10^{-6}\\text{ kg} = 1\\text{ mg}$, not `1 μkg`.",
      },
      {
        type: "h",
        text: "Powers apply to the prefix too",
      },
      {
        type: "p",
        text: "When a unit is squared or cubed, the prefix's power of 10 is also squared or cubed: **1 cm² = (10⁻² m)² = 10⁻⁴ m²**, and **1 mm³ = (10⁻³ m)³ = 10⁻⁹ m³**. Never write `1 cm² = 10⁻² m²`!",
      },
      {
        type: "sort",
        prompt: "Match each prefix symbol to its power of 10.",
        groups: ["10⁻⁹ (nano)", "10⁻⁶ (micro)", "10⁻³ (milli)", "10⁶ (mega)", "10⁹ (giga)"],
        items: [
          { text: "5 nF", group: 0, why: "n = nano = 10⁻⁹." },
          { text: "20 μA", group: 1, why: "μ = micro = 10⁻⁶." },
          { text: "4.5 mV", group: 2, why: "m = milli = 10⁻³." },
          { text: "12 MΩ", group: 3, why: "M = mega = 10⁶." },
          { text: "2.4 GHz", group: 4, why: "G = giga = 10⁹." },
        ],
      },
      {
        type: "quiz",
        question: "What is 1.5 × 10⁻⁶ kg expressed using an appropriate SI prefix on gram (g)?",
        options: ["1.5 μg", "1.5 mg", "1.5 ng", "150 μg"],
        answer: 1,
        why: "1.5 × 10⁻⁶ kg = 1.5 × 10⁻⁶ × 10³ g = 1.5 × 10⁻³ g = 1.5 mg.",
      },
    ],
  },
  {
    id: "conversions",
    title: "Converting units accurately",
    outcomes: ["PHY-1.2-o5"],
    blocks: [
      {
        type: "p",
        text: "Before substituting values into any physics formula, convert every quantity into consistent SI units. The safest way—so you never guess whether to multiply or divide—is to **replace each prefix with its power of 10** and simplify.",
      },
      {
        type: "h",
        text: "Four conversions every A/L student must master",
      },
      {
        type: "table",
        caption: "Step-by-step unit conversions",
        head: ["Type", "Example", "Step-by-step working", "Result"],
        rows: [
          ["Linear prefix", "450 nm → m", "450 × (10⁻⁹ m)", "4.5 × 10⁻⁷ m"],
          ["Area (squared)", "2.5 mm² → m²", "2.5 × (10⁻³ m)² = 2.5 × 10⁻⁶ m²", "2.5 × 10⁻⁶ m²"],
          ["Volume (cubed)", "500 cm³ → m³", "500 × (10⁻² m)³ = 500 × 10⁻⁶ m³", "5.0 × 10⁻⁴ m³"],
          ["Speed", "72 km h⁻¹ → m s⁻¹", "72 × (10³ m) / (3600 s) = 72 / 3.6", "20 m s⁻¹"],
          ["Density", "0.8 g cm⁻³ → kg m⁻³", "0.8 × (10⁻³ kg) / (10⁻² m)³ = 0.8 × 10³", "800 kg m⁻³"],
          ["Pressure", "120 kPa → Pa", "120 × 10³ Pa", "1.2 × 10⁵ Pa"],
        ],
      },
      {
        type: "prefix",
        prompt: "Experiment with linear, area (²), and volume (³) conversions and watch the power-of-ten shift.",
        unit: "m",
      },
      {
        type: "note",
        tone: "remember",
        text: "Two high-speed exam shortcuts: **(1)** `km h⁻¹ → m s⁻¹`: **divide by 3.6** (e.g. `36 km h⁻¹ = 10 m s⁻¹`). **(2)** `g cm⁻³ → kg m⁻³`: **multiply by 1000** (e.g. water `1 g cm⁻³ = 1000 kg m⁻³`).",
      },
      {
        type: "quiz",
        question: "The cross-sectional area of a metal wire is 0.50 mm². What is this area in m²?",
        options: [
          "5.0 × 10⁻⁴ m²",
          "5.0 × 10⁻⁶ m²",
          "5.0 × 10⁻⁷ m²",
          "5.0 × 10⁻⁹ m²",
        ],
        answer: 2,
        why: "1 mm² = (10⁻³ m)² = 10⁻⁶ m². Therefore 0.50 mm² = 0.50 × 10⁻⁶ m² = 5.0 × 10⁻⁷ m².",
      },
      {
        type: "quiz",
        question: "A liquid has a density of 1.25 g cm⁻³. What is its density in kg m⁻³?",
        options: ["1.25 kg m⁻³", "12.5 kg m⁻³", "125 kg m⁻³", "1250 kg m⁻³"],
        answer: 3,
        why: "1.25 g cm⁻³ = 1.25 × (10⁻³ kg) / (10⁻² m)³ = 1.25 × 10⁻³ / 10⁻⁶ = 1.25 × 10³ = 1250 kg m⁻³.",
      },
    ],
  },
  {
    id: "scientific-notation",
    title: "Scientific notation and non-calculator arithmetic",
    outcomes: ["PHY-1.2-o6"],
    blocks: [
      {
        type: "p",
        text: "In G.C.E. A/L Physics, **calculators are prohibited**. You will routinely multiply and divide numbers like the mass of an electron (`9.11 × 10⁻³¹ kg`), the charge on an electron (`1.6 × 10⁻¹⁹ C`), and the speed of light (`3.0 × 10⁸ m s⁻¹`). **Scientific notation** keeps the arithmetic clean and prevents decimal-point errors.",
      },
      {
        type: "key",
        term: "Standard scientific notation",
        text: "A number written in the form **a × 10ⁿ**, where the coefficient satisfies **1 ≤ |a| < 10** and the exponent **n** is an integer (positive, negative, or zero).",
      },
      {
        type: "h",
        text: "Converting to and from scientific notation",
      },
      {
        type: "list",
        items: [
          "**Large numbers (> 10)**: move the decimal point **left** until one non-zero digit remains before it; **n is positive** (e.g. `300 000 000 = 3.0 × 10⁸`).",
          "**Small numbers (< 1)**: move the decimal point **right** past the first non-zero digit; **n is negative** (e.g. `0.000 42 = 4.2 × 10⁻⁴`).",
          "**Significant figures**: trailing zeros become unambiguous—`2.50 × 10³` clearly has **3 significant figures**, whereas `2500` is ambiguous.",
        ],
      },
      {
        type: "h",
        text: "Arithmetic rules without a calculator",
      },
      {
        type: "table",
        caption: "Operations in scientific notation",
        head: ["Operation", "Rule", "Example"],
        rows: [
          ["Multiply", "Multiply coefficients, **add** exponents", "(4.0 × 10⁵) × (3.0 × 10⁻²) = 12 × 10³ = 1.2 × 10⁴"],
          ["Divide", "Divide coefficients, **subtract** exponents", "(6.0 × 10⁸) ÷ (2.0 × 10⁻³) = 3.0 × 10¹¹"],
          ["Power", "Raise coefficient to power, **multiply** exponent", "(3.0 × 10⁴)² = 9.0 × 10⁸"],
          ["Square root", "Make exponent **even** first, then halve it", "√(4.0 × 10⁻⁵) = √(40 × 10⁻⁶) ≈ 6.32 × 10⁻³"],
          ["Add / Subtract", "Match the **same exponent** first", "3.2 × 10⁴ + 5.0 × 10³ = 3.2 × 10⁴ + 0.50 × 10⁴ = 3.7 × 10⁴"],
        ],
      },
      {
        type: "think",
        question: "How do you estimate √(2.5 × 10⁷) quickly without a calculator?",
        answer: "First shift the exponent to an even number: 2.5 × 10⁷ = 25 × 10⁶. Now take the square root of each factor: √25 × √(10⁶) = 5.0 × 10³.",
      },
      {
        type: "quiz",
        question: "What is (4.0 × 10⁻⁶) × (5.0 × 10⁻⁴) written in standard scientific notation?",
        options: [
          "20 × 10⁻¹⁰",
          "2.0 × 10⁻⁹",
          "2.0 × 10⁻¹¹",
          "0.2 × 10⁻⁸",
        ],
        answer: 1,
        why: "4.0 × 5.0 = 20 and 10⁻⁶ × 10⁻⁴ = 10⁻¹⁰, giving 20 × 10⁻¹⁰. Re-normalising so 1 ≤ a < 10 gives 2.0 × 10⁻⁹.",
      },
      {
        type: "note",
        tone: "exam",
        text: "Always check the final line of a calculation: if your coefficient is ≥ 10 (like `20 × 10⁻¹⁰`) or < 1 (like `0.2 × 10⁻⁸`), adjust it so **1 ≤ |a| < 10** before writing the final answer.",
      },
    ],
  },
];
