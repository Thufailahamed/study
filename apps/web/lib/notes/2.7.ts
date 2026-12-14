import type { Section } from "./types";

export const hydrostaticsNotes: Section[] = [
  {
    id: "hydrostatic-and-atmospheric-pressure",
    title: "Hydrostatic pressure, atmospheric pressure & density comparison",
    outcomes: ["PHY-2.7-o1", "PHY-2.7-o5", "PHY-2.7-o7"],
    blocks: [
      {
        type: "p",
        text: "A fluid (liquid or gas) at rest cannot sustain a shear force—so any force exerted by a static fluid on a surface is **normal (perpendicular)** to that surface. Pressure at a point inside a fluid acts **equally in all directions**.",
      },
      {
        type: "key",
        term: "Hydrostatic Pressure",
        text: "The pressure due to a liquid column of vertical height (depth) `h` and uniform density `ρ` is `P = h ρ g`. Including the atmospheric pressure `P₀` above the free surface, the **total (absolute) pressure** at depth `h` is `P_total = P₀ + h ρ g` (unit: `Pa` or `N m⁻²`; `1 atm ≈ 1.01 × 10⁵ Pa ≈ 760 mm Hg`).",
      },
      {
        type: "note",
        tone: "remember",
        text: "**Hydrostatic paradox:** Pressure at depth `h` depends **only** on vertical depth `h`, density `ρ`, and `g`—**not** on the shape, tilt, or cross-sectional area of the container! In any connected static liquid, **pressure is equal at all points on the same horizontal level**.",
      },
      {
        type: "h",
        text: "Comparing liquid densities: U-tube & Hare's apparatus (Practicals)",
      },
      {
        type: "table",
        caption: "U-tube vs Hare's apparatus for comparing liquid densities",
        head: ["Apparatus", "When used", "Working principle & formula", "Key practical precaution"],
        rows: [
          ["U-tube", "Two IMMISCIBLE liquids (e.g. oil and water, or mercury and water)", "Equate pressures at the horizontal interface level: P₀ + h₁ρ₁g = P₀ + h₂ρ₂g → ρ₁ / ρ₂ = h₂ / h₁", "Measure heights h₁, h₂ strictly from the common interface level; clean tube so meniscus is clear"],
          ["Hare's apparatus", "Two MISCIBLE (or immiscible) liquids that must NOT mix (e.g. alcohol and water)", "Suck air out at top to lower pressure to P_air (< P₀). Both columns rise: P₀ = P_air + h₁ρ₁g = P_air + h₂ρ₂g → ρ₁ / ρ₂ = h₂ / h₁", "Wait until columns are steady; close clip tightly; measure vertical heights from each beaker's free surface"],
        ],
      },
      {
        type: "think",
        question: "In a Hare's apparatus experiment, water (density 1000 kg m⁻³) rises 24.0 cm while an unknown oil rises 30.0 cm above their respective beaker surfaces. What is the density of the oil?",
        answer: "Since h_water ρ_water = h_oil ρ_oil: 24.0 × 1000 = 30.0 × ρ_oil → ρ_oil = 24000 / 30 = 800 kg m⁻³.",
      },
      {
        type: "quiz",
        question: "A U-tube contains mercury (density 13 600 kg m⁻³). Water (density 1000 kg m⁻³) is poured into the left arm to a height of 27.2 cm. How much higher is the mercury level in the right arm than the water–mercury interface?",
        options: ["1.0 cm", "2.0 cm", "4.0 cm", "13.6 cm"],
        answer: 1,
        why: "Equating pressure at the water–mercury interface: h_w ρ_w = h_Hg ρ_Hg → 27.2 × 1000 = h_Hg × 13600 → h_Hg = 27200 / 13600 = 2.0 cm.",
      },
    ],
  },
  {
    id: "pascals-principle",
    title: "Pascal's principle and hydraulic systems",
    outcomes: ["PHY-2.7-o2"],
    blocks: [
      {
        type: "key",
        term: "Pascal's Principle",
        text: "Pressure applied to an **enclosed, incompressible fluid** at rest is transmitted **undiminished** to every portion of the fluid and to the walls of the containing vessel.",
      },
      {
        type: "h",
        text: "How a hydraulic press / jack multiplies force",
      },
      {
        type: "list",
        items: [
          "A small force `F₁` on a small piston of area `A₁` creates an extra pressure `ΔP = F₁ / A₁`.",
          "By Pascal's principle, this same pressure acts on the large piston of area `A₂`: `F₂ / A₂ = F₁ / A₁` → `F₂ = F₁ × (A₂ / A₁)`.",
          "**Conservation of volume & energy:** If the small piston moves down by `d₁` and the large piston rises by `d₂`, fluid volume displaced is equal: `A₁ d₁ = A₂ d₂`. Thus `F₁ d₁ = F₂ d₂` (ideal work input = work output; you trade **distance** for **force**!).",
          "**Applications:** hydraulic car brakes, hydraulic lifts/jacks, dentist/barber chairs, heavy earth-moving excavators.",
        ],
      },
      {
        type: "quiz",
        question: "In a hydraulic lift, the small piston has radius 2 cm and the large piston has radius 20 cm. If a 50 N force is applied to the small piston, what maximum load can the large piston support?",
        options: ["500 N", "1000 N", "5000 N", "10 000 N"],
        answer: 2,
        why: "Area ratio A₂ / A₁ = (r₂ / r₁)² = (20 / 2)² = 100. Therefore F₂ = 50 × 100 = 5000 N.",
      },
    ],
  },
  {
    id: "archimedes-and-flotation",
    title: "Upthrust, Archimedes' principle and flotation",
    outcomes: ["PHY-2.7-o3", "PHY-2.7-o4", "PHY-2.7-o6"],
    blocks: [
      {
        type: "p",
        text: "When you submerge a block in water, the fluid pressure on the **bottom** face (`P₀ + h₂ρg`) is greater than the pressure on the **top** face (`P₀ + h₁ρg`). This net upward pressure difference creates an upward force called **upthrust (buoyant force, `U`)**.",
      },
      {
        type: "key",
        term: "Archimedes' Principle",
        text: "When a body is wholly or partially immersed in a fluid, it experiences an **upthrust (`U`)** equal to the **weight of the fluid displaced** by the body: `U = V_disp × ρ_fluid × g`, acting vertically upward through the **centre of buoyancy** (the CG of the displaced fluid).",
      },
      {
        type: "h",
        text: "Theoretical & practical verification of Archimedes' principle",
      },
      {
        type: "list",
        items: [
          "**Theoretical proof (vertical cylinder of area `A`, height `h`):** Top face at depth `h₁` feels downward force `F₁ = (P₀ + h₁ρg)A`; bottom face at depth `h₂ = h₁ + h` feels upward force `F₂ = (P₀ + h₂ρg)A`. Net upthrust `U = F₂ − F₁ = (h₂ − h₁)Aρg = V ρ g = weight of displaced fluid`.",
          "**Practical verification (overflow can / Eureka can + spring balance):** Weigh a solid in air (`W_air`). Lower it completely into a full Eureka can and read its apparent weight (`W_app`) on the spring balance, while collecting the overflowed water in a pre-weighed beaker to find the displaced water's weight (`W_disp`). Verify that **apparent loss in weight (`W_air − W_app`) = `W_disp`**!",
        ],
      },
      {
        type: "h",
        text: "Conditions for sinking vs floating & Principle of Flotation",
      },
      {
        type: "table",
        caption: "Comparing body weight W and maximum possible upthrust U_max",
        head: ["Condition", "Average density comparison", "What happens"],
        rows: [
          ["W > U_max", "ρ_body > ρ_fluid", "Body sinks to the bottom (net downward force W − U_max)"],
          ["W = U_max (fully submerged)", "ρ_body = ρ_fluid", "Neutral buoyancy: floats completely submerged at any depth"],
          ["W < U_max", "ρ_body < ρ_fluid", "Body rises until partially submerged so that U = W (floating!)"],
        ],
      },
      {
        type: "key",
        term: "Principle of Flotation",
        text: "A **floating body** displaces a **weight of fluid equal to its own total weight**: `W_body = U = V_submerged × ρ_fluid × g`. Fraction of volume submerged = `V_sub / V_total = ρ_body / ρ_fluid`.",
      },
      {
        type: "h",
        text: "Hydrometer & weighted test tube (Practical)",
      },
      {
        type: "p",
        text: "A **hydrometer** floats vertically in a liquid (weighted at the bottom with lead shot for low CG and stability, with a wide bulb for buoyancy and a narrow stem for sensitivity). Because `W = A h ρ g` is constant, **depth of immersion `h` is inversely proportional to liquid density `ρ`**: it sinks **deeper** in less dense liquids and floats **higher** in denser liquids!",
      },
      {
        type: "order",
        prompt: "Order the steps to find an unknown liquid's density using a weighted test tube.",
        steps: [
          "Add lead shot/sand to a uniform-diameter test tube with a millimetre scale inside until it floats upright in water.",
          "Measure the immersed length h_w in pure water (density ρ_w = 1000 kg m⁻³).",
          "Dry the tube and float it upright in the unknown liquid; measure the new immersed length h_L.",
          "Apply the principle of flotation (A h_w ρ_w g = A h_L ρ_L g) to calculate ρ_L = ρ_w × (h_w / h_L).",
        ],
      },
      {
        type: "quiz",
        question: "An iceberg of density 900 kg m⁻³ floats in seawater of density 1025 kg m⁻³. What fraction of the iceberg's total volume is visible ABOVE the water surface?",
        options: ["5 / 41", "36 / 41", "9 / 10", "1 / 10"],
        answer: 0,
        why: "Fraction submerged = ρ_ice / ρ_sea = 900 / 1025 = 36 / 41. Therefore, fraction ABOVE the surface = 1 − 36/41 = 5 / 41 (about 12.2%).",
      },
    ],
  },
];
