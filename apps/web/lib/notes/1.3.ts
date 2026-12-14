import type { Section } from "./types";

export const dimensionsNotes: Section[] = [
  {
    id: "basic-and-derived-dimensions",
    title: "Dimensions of basic and derived quantities",
    outcomes: ["PHY-1.3-o1"],
    blocks: [
      {
        type: "p",
        text: "A physical quantity can be measured in different units—length in metres, centimetres, or miles—but its **physical nature** does not change. The **dimensions** of a physical quantity express how it depends on the fundamental (base) quantities, independent of the specific unit system used.",
      },
      {
        type: "key",
        term: "Dimension of a physical quantity",
        text: "The powers to which the fundamental quantities are raised to represent a physical quantity. We denote the dimensions of quantity Q using square brackets: **[Q]**.",
      },
      {
        type: "h",
        text: "Dimensions of basic quantities in mechanics",
      },
      {
        type: "p",
        text: "All mechanical quantities are built from three fundamental quantities: **Mass**, **Length**, and **Time**. Outside mechanics, we occasionally add **Electric current [I]** (or [A]), **Thermodynamic temperature [Θ]**, and **Amount of substance [N]**.",
      },
      {
        type: "table",
        caption: "Dimensions of fundamental physical quantities",
        head: ["Fundamental quantity", "Dimension symbol", "Dimensional formula", "SI base unit"],
        rows: [
          ["Mass", "M", "[M¹ L⁰ T⁰] or [M]", "kg"],
          ["Length", "L", "[M⁰ L¹ T⁰] or [L]", "m"],
          ["Time", "T", "[M⁰ L⁰ T¹] or [T]", "s"],
          ["Electric current (when needed)", "I (or A)", "[I]", "A"],
          ["Temperature (when needed)", "Θ", "[Θ]", "K"],
        ],
      },
      {
        type: "h",
        text: "Dimensions of derived physical quantities",
      },
      {
        type: "p",
        text: "To find the dimensions of any derived quantity, start from its **defining equation** and replace each quantity with its dimensions. Pure numbers (like ½, 2, or π) have **no dimensions**—they are dimensionless (`[M⁰ L⁰ T⁰]`, often written as `1`).",
      },
      {
        type: "derive",
        prompt: "Inspect the dimensions and SI base units of key mechanics quantities. Switch to Quiz mode to test yourself.",
        quantities: [
          { name: "Velocity / Speed", symbol: "v", formula: "v = s / t", derived: "[M⁰ L T⁻¹]", base: "L T⁻¹ (m s⁻¹)", note: "Both speed and velocity have the same dimensions." },
          { name: "Acceleration", symbol: "a", formula: "a = Δv / t", derived: "[M⁰ L T⁻²]", base: "L T⁻² (m s⁻²)", note: "Also applies to acceleration due to gravity g." },
          { name: "Force / Weight", symbol: "F", formula: "F = m a", derived: "[M L T⁻²]", base: "M L T⁻² (kg m s⁻²)", note: "Tension, upthrust, friction, and weight all share [M L T⁻²]." },
          { name: "Momentum / Impulse", symbol: "p, J", formula: "p = m v  |  J = F Δt", derived: "[M L T⁻¹]", base: "M L T⁻¹ (kg m s⁻¹)", note: "Momentum and impulse have identical dimensions." },
          { name: "Work / Energy", symbol: "W, E", formula: "W = F s  |  K = ½mv²", derived: "[M L² T⁻²]", base: "M L² T⁻² (kg m² s⁻²)", note: "All forms of energy (kinetic, potential, heat) share [M L² T⁻²]." },
          { name: "Torque (Moment)", symbol: "τ", formula: "τ = F d", derived: "[M L² T⁻²]", base: "M L² T⁻² (N m)", note: "Same dimensions as work/energy, though torque is a vector." },
          { name: "Pressure / Stress", symbol: "P, σ", formula: "P = F / A", derived: "[M L⁻¹ T⁻²]", base: "M L⁻¹ T⁻² (kg m⁻¹ s⁻²)", note: "Young's modulus (stress / strain) also has [M L⁻¹ T⁻²] because strain is dimensionless." },
          { name: "Power", symbol: "P", formula: "P = W / t = F v", derived: "[M L² T⁻³]", base: "M L² T⁻³ (kg m² s⁻³)", note: "Rate of doing work." },
          { name: "Frequency", symbol: "f", formula: "f = 1 / T", derived: "[M⁰ L⁰ T⁻¹]", base: "T⁻¹ (s⁻¹)", note: "Angular velocity ω = Δθ / t also has dimensions [T⁻¹]." },
          { name: "Surface tension", symbol: "γ", formula: "γ = F / l", derived: "[M L⁰ T⁻²]", base: "M T⁻² (kg s⁻²)", note: "Force per unit length: [MLT⁻²] / [L] = [MT⁻²]. Not the same as force!" },
          { name: "Coefficient of viscosity", symbol: "η", formula: "F = 6π η r v", derived: "[M L⁻¹ T⁻¹]", base: "M L⁻¹ T⁻¹ (kg m⁻¹ s⁻¹)", note: "From Stokes' law or F = η A (dv/dx)." },
          { name: "Gravitational constant", symbol: "G", formula: "F = G m₁ m₂ / r²", derived: "[M⁻¹ L³ T⁻²]", base: "M⁻¹ L³ T⁻² (kg⁻¹ m³ s⁻²)", note: "[G] = [F][r²]/[m²] = (MLT⁻²)(L²)/M²." },
        ],
      },
      {
        type: "note",
        tone: "exam",
        text: "A classic Paper I question asks which pair **does not** have the same dimensions. Memorise the matching pairs (**Work & Torque**, **Momentum & Impulse**, **Stress & Pressure & Young's modulus**, **Speed & Velocity**) and watch out for traps like **Force (`MLT⁻²`) vs Surface tension (`MT⁻²`)**.",
      },
      {
        type: "sort",
        prompt: "Sort each physical quantity by its dimensional formula.",
        groups: ["[M L T⁻²]", "[M L² T⁻²]", "[M L⁻¹ T⁻²]", "[M T⁻²]"],
        items: [
          { text: "Upthrust", group: 0, why: "Upthrust is a force: [M L T⁻²]." },
          { text: "Kinetic energy", group: 1, why: "[½mv²] = [M][LT⁻¹]² = [M L² T⁻²]." },
          { text: "Moment of a force (torque)", group: 1, why: "[F × d] = [MLT⁻²][L] = [M L² T⁻²]." },
          { text: "Young's modulus", group: 2, why: "Stress / strain = [ML⁻¹T⁻²] / 1 = [M L⁻¹ T⁻²]." },
          { text: "Pressure", group: 2, why: "Force / area = [MLT⁻²] / [L²] = [M L⁻¹ T⁻²]." },
          { text: "Surface tension", group: 3, why: "Force / length = [MLT⁻²] / [L] = [M T⁻²]." },
          { text: "Spring constant (k = F/x)", group: 3, why: "Force / extension = [MLT⁻²] / [L] = [M T⁻²]." },
        ],
      },
      {
        type: "quiz",
        question: "Which of the following pairs of physical quantities does NOT have the same dimensions?",
        options: [
          "Stress and pressure",
          "Momentum and impulse",
          "Force and surface tension",
          "Work and torque",
        ],
        answer: 2,
        why: "Force has dimensions [M L T⁻²], whereas surface tension (force per unit length) has dimensions [M T⁻²]. All other pairs share identical dimensions.",
      },
    ],
  },
  {
    id: "checking-equations",
    title: "Testing the correctness of an equation",
    outcomes: ["PHY-1.3-o2"],
    blocks: [
      {
        type: "p",
        text: "You can only add, subtract, or equate quantities of the **same physical kind**—you cannot add 5 kg to 3 metres. This simple truth gives us the **Principle of Dimensional Homogeneity**, our first check on any physics formula.",
      },
      {
        type: "key",
        term: "Principle of Dimensional Homogeneity",
        text: "In any physically valid equation, **every single term** separated by `+`, `−`, or `=` must have the exact same dimensions.",
      },
      {
        type: "h",
        text: "Rules for special functions and constants",
      },
      {
        type: "list",
        items: [
          "**Pure numbers** (`2`, `π`, `½`, `√3`) have no dimensions: `[M⁰ L⁰ T⁰]`.",
          "**Trigonometric, logarithmic, and exponential functions** (`sin θ`, `cos ωt`, `ln x`, `e⁻ᵏᵗ`) are **dimensionless**, and **the argument inside them must also be dimensionless**. For example, in `y = A sin(ωt − kx)`, `[ωt] = 1`, `[kx] = 1`, and `[y] = [A]`.",
          "**If an equation fails dimensional consistency**, it is **definitely wrong**.",
          "**If an equation passes dimensional consistency**, it is *possible*—but **not guaranteed**—to be physically right, because dimensional analysis cannot check numerical constants like `½` or `2π`.",
        ],
      },
      {
        type: "dimcheck",
        prompt: "Test each equation for dimensional consistency, then check the term-by-term breakdown.",
        cases: [
          {
            equation: "v² = u² + 2as",
            valid: true,
            physicallyRight: true,
            note: "Every term has dimensions [L² T⁻²], and the factor 2 is dimensionless.",
            terms: [
              { label: "v²", dims: "[L T⁻¹]² = L² T⁻²" },
              { label: "u²", dims: "[L T⁻¹]² = L² T⁻²" },
              { label: "2as", dims: "1 · [L T⁻²][L] = L² T⁻²" },
            ],
          },
          {
            equation: "s = ut + at²",
            valid: true,
            physicallyRight: false,
            note: "Each term has dimensions [L], so it passes the dimensional check—even though the true equation is s = ut + ½at².",
            terms: [
              { label: "s", dims: "L" },
              { label: "ut", dims: "[L T⁻¹][T] = L" },
              { label: "at²", dims: "[L T⁻²][T²] = L" },
            ],
          },
          {
            equation: "T = 2π √(g / l)",
            valid: false,
            physicallyRight: false,
            note: "LHS has dimensions [T], while RHS gives √([L T⁻²] / [L]) = [T⁻¹]. The fraction is inverted!",
            terms: [
              { label: "T (LHS)", dims: "T" },
              { label: "2π √(g / l)", dims: "√(T⁻²) = T⁻¹" },
            ],
          },
          {
            equation: "F = m v² / r",
            valid: true,
            physicallyRight: true,
            note: "Both sides have dimensions [M L T⁻²].",
            terms: [
              { label: "F (LHS)", dims: "M L T⁻²" },
              { label: "mv² / r", dims: "[M][L² T⁻²] / [L] = M L T⁻²" },
            ],
          },
          {
            equation: "E = m c² + m v",
            valid: false,
            physicallyRight: false,
            note: "You cannot add energy [M L² T⁻²] to momentum [M L T⁻¹].",
            terms: [
              { label: "E", dims: "M L² T⁻²" },
              { label: "mc²", dims: "M L² T⁻²" },
              { label: "mv", dims: "M L T⁻¹ (mismatch!)" },
            ],
          },
          {
            equation: "y = A sin(ωt − kx)",
            valid: true,
            physicallyRight: true,
            note: "ωt ([T⁻¹][T]) and kx ([L⁻¹][L]) are both dimensionless, and [y] = [A] = [L].",
            terms: [
              { label: "y", dims: "L" },
              { label: "A", dims: "L" },
              { label: "ωt and kx", dims: "M⁰ L⁰ T⁰ (dimensionless)" },
            ],
          },
        ],
      },
      {
        type: "note",
        tone: "careful",
        text: "What about `s = 4.9 t²`? If `4.9` is treated as a pure number, the equation looks dimensionally wrong (`[L] ≠ [T²]`). In reality, `4.9` equals `½ g` and carries hidden units of `m s⁻²`. Dimensional analysis only works cleanly on **symbolic** equations.",
      },
      {
        type: "quiz",
        question: "In the wave equation y = A cos(ωt − kx), where y and x are in metres and t is in seconds, what are the dimensions of k / ω?",
        options: ["[L T⁻¹]", "[L⁻¹ T]", "[L T]", "[M⁰ L⁰ T⁰]"],
        answer: 1,
        why: "Inside cos(...), ωt and kx must both be dimensionless. Thus [ω] = [T⁻¹] and [k] = [L⁻¹], so [k / ω] = [L⁻¹] / [T⁻¹] = [L⁻¹ T] (which is 1 / wave speed).",
      },
    ],
  },
  {
    id: "deriving-expressions",
    title: "Deriving expressions using dimensions",
    outcomes: ["PHY-1.3-o3"],
    blocks: [
      {
        type: "p",
        text: "When you know *which* physical quantities a variable depends on—even before solving differential equations—dimensional analysis lets you **derive the form of the relationship** up to a dimensionless constant `k`.",
      },
      {
        type: "order",
        prompt: "Arrange the steps for deriving a physical expression using dimensional analysis.",
        steps: [
          "Write the dependent quantity as k times the product of the independent variables raised to unknown powers a, b, c",
          "Substitute the [M L T] dimensions of every quantity on both sides",
          "Collect the total powers of M, L, and T on the right-hand side",
          "Equate the exponents of M, L, and T on both sides to form equations",
          "Solve the simultaneous equations for a, b, and c",
          "Substitute a, b, c back into the expression (leaving k to be found by experiment)",
        ],
      },
      {
        type: "h",
        text: "Worked examples you must be able to reproduce",
      },
      {
        type: "table",
        caption: "Classic A/L dimensional derivations",
        head: ["Target quantity", "Assumed dependence", "Equating M, L, T powers", "Result"],
        rows: [
          [
            "Period of a simple pendulum (T)",
            "T = k mᵃ lᵇ gᶜ",
            "[T¹] = [M]ᵃ [L]ᵇ [L T⁻²]ᶜ → a = 0, b + c = 0, −2c = 1 → c = −½, b = ½",
            "T = k √(l / g)  (k = 2π by theory)",
          ],
          [
            "Centripetal force (F)",
            "F = k mᵃ vᵇ rᶜ",
            "[M L T⁻²] = [M]ᵃ [L T⁻¹]ᵇ [L]ᶜ → a = 1, −b = −2 → b = 2, b + c = 1 → c = −1",
            "F = k m v² / r  (k = 1)",
          ],
          [
            "Speed of wave on a string (v)",
            "v = k Tᵃ μᵇ  (T = tension, μ = mass/length)",
            "[L T⁻¹] = [M L T⁻²]ᵃ [M L⁻¹]ᵇ → a + b = 0, a − b = 1, −2a = −1 → a = ½, b = −½",
            "v = k √(T / μ)  (k = 1)",
          ],
        ],
      },
      {
        type: "think",
        question: "Stokes' law states that the viscous drag force F on a small sphere moving at speed v depends on viscosity η ([M L⁻¹ T⁻¹]), radius r ([L]), and speed v ([L T⁻¹]). Derive the powers a, b, c in F = k ηᵃ rᵇ vᶜ.",
        answer: "[M L T⁻²] = [M L⁻¹ T⁻¹]ᵃ [L]ᵇ [L T⁻¹]ᶜ = [Mᵃ L⁻ᵃ⁺ᵇ⁺ᶜ T⁻ᵃ⁻ᶜ]. Equating M: a = 1. Equating T: −a − c = −2 → c = 1. Equating L: −1 + b + 1 = 1 → b = 1. Thus F = k η r v (with k = 6π).",
      },
      {
        type: "h",
        text: "Limitations of dimensional analysis",
      },
      {
        type: "list",
        items: [
          "**Cannot determine dimensionless constants**: it gives `T = k √(l/g)`, never `2π`.",
          "**Maximum of 3 independent variables in mechanics**: since there are only 3 base dimensions (`M`, `L`, `T`), 4 unknown exponents cannot be solved uniquely.",
          "**Cannot derive multi-term equations**: expressions containing `+` or `−` (like `s = ut + ½at²`) cannot be derived as a single product.",
          "**Cannot derive trig, log, or exponential functions** (like `N = N₀ e⁻λᵗ`).",
          "**Cannot distinguish scalar vs vector** or quantities with identical dimensions (like work and torque).",
        ],
      },
      {
        type: "quiz",
        question: "The escape velocity v from a planet depends on the gravitational constant G ([M⁻¹ L³ T⁻²]), planet mass M, and radius R as v = k Gᵃ Mᵇ Rᶜ. What are a, b, and c?",
        options: [
          "a = 1, b = 1, c = −1",
          "a = ½, b = ½, c = −½",
          "a = ½, b = −½, c = ½",
          "a = −½, b = ½, c = ½",
        ],
        answer: 1,
        why: "[L T⁻¹] = [M⁻¹ L³ T⁻²]ᵃ [M]ᵇ [L]ᶜ = [M⁻ᵃ⁺ᵇ L³ᵃ⁺ᶜ T⁻²ᵃ]. From T: −2a = −1 → a = ½. From M: −a + b = 0 → b = ½. From L: 3(½) + c = 1 → c = −½. Thus v = k √(GM / R).",
      },
    ],
  },
  {
    id: "finding-units",
    title: "Determining units of quantities and constants",
    outcomes: ["PHY-1.3-o4"],
    blocks: [
      {
        type: "p",
        text: "Once you know the dimensional formula of a quantity or an unknown constant in `[Mᵃ Lᵇ Tᶜ]`, you can read off its **SI base unit** immediately by replacing `M → kg`, `L → m`, `T → s` (and `I → A`, `Θ → K` when present).",
      },
      {
        type: "key",
        term: "Dimensions → SI base units",
        text: "If **[X] = [Mᵃ Lᵇ Tᶜ]**, then the SI base unit of X is **kgᵃ mᵇ sᶜ**.",
      },
      {
        type: "h",
        text: "Finding units of constants in equations",
      },
      {
        type: "p",
        text: "Exam questions often give an unfamiliar empirical equation—such as `F = A√x + B t²` or `(P + a/V²)(V − b) = RT`—and ask for the dimensions or SI units of constants `A`, `B`, `a`, or `b`. Apply **dimensional homogeneity** term by term:",
      },
      {
        type: "list",
        items: [
          "**In F = A√x + B t²**: `[A√x] = [F]` → `[A] = [F]/[L^(1/2)] = [M L^(1/2) T⁻²]`, so unit of `A` is `kg m^(1/2) s⁻²` (or `N m⁻¹/²`). Similarly `[B t²] = [F]` → `[B] = [M L T⁻⁴]`, unit `kg m s⁻⁴` (or `N s⁻²`).",
          "**In (P + a/V²)(V − b) = RT**: `a/V²` is added to pressure `P`, so `[a/V²] = [P]` → `[a] = [P][V²] = [ML⁻¹T⁻²][L⁶] = [M L⁵ T⁻²]`, unit `kg m⁵ s⁻²` (or `Pa m⁶`). Meanwhile `b` is subtracted from volume `V`, so `[b] = [V] = [L³]`, unit `m³`.",
        ],
      },
      {
        type: "cards",
        prompt: "Work out the dimensions and SI units of each constant, then flip the card to check.",
        cards: [
          {
            front: "Universal gravitational constant G in F = G m₁ m₂ / r²",
            back: "[G] = [F][r²]/[m²] = (M L T⁻²)(L²) / M² = [M⁻¹ L³ T⁻²]. SI unit: kg⁻¹ m³ s⁻² (or N m² kg⁻²).",
          },
          {
            front: "Planck's constant h in E = h f",
            back: "[h] = [E]/[f] = (M L² T⁻²) / (T⁻¹) = [M L² T⁻¹]. SI unit: kg m² s⁻¹ (or J s).",
          },
          {
            front: "Spring constant k in F = k x",
            back: "[k] = [F]/[x] = (M L T⁻²) / L = [M T⁻²]. SI unit: kg s⁻² (or N m⁻¹).",
          },
          {
            front: "Constant C in v = A t + B / (t + C)",
            back: "C is added to time t, so [C] = [T]. SI unit: s (second).",
          },
        ],
      },
      {
        type: "quiz",
        question: "The velocity v of a particle at time t is given by v = A t + B / (t + C), where v is in m s⁻¹ and t is in s. What are the SI units of A and B respectively?",
        options: [
          "m s⁻² and m",
          "m s⁻¹ and m s",
          "m s⁻² and m s⁻¹",
          "m and m s⁻²",
        ],
        answer: 0,
        why: "By homogeneity, [At] = [v] → [A] = [L T⁻¹]/[T] = [L T⁻²] (m s⁻²). Since C is added to t, [t + C] = [T], so [B / T] = [v] → [B] = [L T⁻¹][T] = [L] (m).",
      },
      {
        type: "note",
        tone: "exam",
        text: "When a question asks for **SI base units**, never stop at `N m² kg⁻²` or `J s`—always unpack `N` (`kg m s⁻²`) and `J` (`kg m² s⁻²`) into `kg`, `m`, and `s`.",
      },
    ],
  },
];
