import type { Section } from "./types";

export const workEnergyPowerNotes: Section[] = [
  {
    id: "work-and-mechanical-energy",
    title: "Work, kinetic energy and potential energy",
    outcomes: ["PHY-2.5-o1", "PHY-2.5-o2", "PHY-2.5-o3"],
    blocks: [
      {
        type: "p",
        text: "In everyday speech, holding a heavy suitcase feels like hard work. In physics, **mechanical work** is only done when a force **moves** its point of application in the direction of the force.",
      },
      {
        type: "key",
        term: "Work done by a constant force",
        text: "The work `W` done by a constant force `F` during a displacement `s` at angle `θ` to the force is `W = F s cos θ`. Unit: **joule (`J`)**, where `1 J = 1 N m`. Work is a **scalar** quantity (it can be positive, zero, or negative).",
      },
      {
        type: "list",
        items: [
          "**Positive work (`0° ≤ θ < 90°`):** force has a component in the direction of motion → adds energy to the body.",
          "**Zero work (`θ = 90°` or `s = 0`):** force is perpendicular to motion (e.g. normal reaction on a flat road, tension in a pendulum string, centripetal force in circular motion) → does **no work**!",
          "**Negative work (`90° < θ ≤ 180°`):** force opposes motion (e.g. friction, braking, gravity on a rising ball) → removes kinetic energy from the body.",
          "**Variable force:** Work done equals the **area under the Force–displacement (`F–s`) graph**.",
        ],
      },
      {
        type: "h",
        text: "Three forms of mechanical energy",
      },
      {
        type: "table",
        caption: "Mechanical energy formulas",
        head: ["Energy type", "Formula", "Variables & derivation note"],
        rows: [
          ["Translational Kinetic Energy (E_k)", "E_k = ½ m v² = p² / (2m)", "Work done accelerating mass m from rest: W = mas = m a (v²/2a) = ½mv²"],
          ["Gravitational Potential Energy (E_p)", "ΔE_p = m g h", "Work done against gravity lifting mass m vertically by height h (near Earth's surface)"],
          ["Elastic Potential Energy (E_e)", "E_e = ½ T e = ½ k e²", "Area under the F–e graph (triangle) for a Hookean spring/wire of stiffness k = T/e"],
        ],
      },
      {
        type: "note",
        tone: "careful",
        text: "Why is elastic potential energy `½ T e` and **not** `T e`? Because as you stretch a spring from `0` to extension `e`, the tension grows linearly from `0` to `T = ke`. The **average force** is `½ T`, so `W = (½ T) × e = ½ T e = ½ k e²`!",
      },
      {
        type: "quiz",
        question: "A spring of force constant k = 400 N m⁻¹ is stretched from an extension of 0.10 m to 0.20 m. How much additional elastic potential energy is stored?",
        options: ["2.0 J", "6.0 J", "8.0 J", "12.0 J"],
        answer: 1,
        why: "ΔE_e = ½ k (e₂² − e₁²) = ½ × 400 × (0.20² − 0.10²) = 200 × (0.04 − 0.01) = 6.0 J. (Do NOT compute ½ k (0.20 − 0.10)² = 2.0 J — that is a classic mistake!)",
      },
    ],
  },
  {
    id: "work-energy-and-conservation",
    title: "Work–energy principle, conservation & collisions",
    outcomes: ["PHY-2.5-o4", "PHY-2.5-o5", "PHY-2.5-o8", "PHY-2.5-o9"],
    blocks: [
      {
        type: "key",
        term: "Work–Energy Principle",
        text: "The **net work done** by all forces acting on a body equals the **change in its kinetic energy**: `W_net = ΔE_k = ½mv² − ½mu²`. More generally, `Work done by non-conservative forces (e.g. engine thrust − friction) = ΔE_k + ΔE_p`.",
      },
      {
        type: "key",
        term: "Principle of Conservation of Energy vs Mechanical Energy",
        text: "**Conservation of total energy:** Energy can neither be created nor destroyed; it only transforms from one form to another (total energy of an isolated system is constant). **Conservation of mechanical energy:** When **only conservative forces** (gravity, elastic spring force) do work—no friction or air resistance—the sum `E_k + E_p` stays **constant**: `E_k1 + E_p1 = E_k2 + E_p2`.",
      },
      {
        type: "h",
        text: "Applying conservation laws to collisions and explosions",
      },
      {
        type: "list",
        items: [
          "**In ALL isolated collisions and explosions:** total linear momentum `Σ p` is **always** conserved (`m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂`), and total energy (including heat/sound) is conserved.",
          "**Elastic collision:** BOTH linear momentum AND **kinetic energy** are conserved (`½m₁u₁² + ½m₂u₂² = ½m₁v₁² + ½m₂v₂²`).",
          "**Inelastic collision:** linear momentum is conserved, **kinetic energy is NOT conserved** (`KE_f < KE_i`; the lost KE turns into internal energy/heat, sound, and permanent deformation).",
          "**Explosion / recoil:** initially at rest (`p_i = 0`), then internal chemical/elastic energy converts into kinetic energy! Fragments fly apart with equal and opposite momenta (`m₁v₁ = m₂v₂`), so the **lighter fragment gets more KE** (`E_k = p²/(2m)` → `E_k1 / E_k2 = m₂ / m₁`).",
        ],
      },
      {
        type: "think",
        question: "A 2 kg block slides down a rough 30° incline of length 5 m from rest. If a constant friction force of 4 N opposes it (g = 10 m s⁻²), find its speed at the bottom using the work–energy principle.",
        answer: "Vertical drop h = 5 sin 30° = 2.5 m. Loss in GPE = mgh = 2 × 10 × 2.5 = 50 J. Work done against friction = f × d = 4 × 5 = 20 J. Remaining energy becomes KE: ½mv² = 50 − 20 = 30 J → ½(2)v² = 30 → v = √30 ≈ 5.48 m s⁻¹.",
      },
      {
        type: "quiz",
        question: "A stationary bomb explodes into two fragments of mass 1 kg and 3 kg. What is the ratio of the kinetic energy of the 1 kg fragment to that of the 3 kg fragment?",
        options: ["1 : 3", "1 : 9", "3 : 1", "9 : 1"],
        answer: 2,
        why: "By conservation of momentum, both fragments have equal magnitude of momentum p. Since KE = p²/(2m), KE₁ / KE₂ = m₂ / m₁ = 3 / 1.",
      },
    ],
  },
  {
    id: "power-and-efficiency",
    title: "Power, efficiency and productive use of energy",
    outcomes: ["PHY-2.5-o1", "PHY-2.5-o6", "PHY-2.5-o7"],
    blocks: [
      {
        type: "key",
        term: "Power (P)",
        text: "**Power** is the rate of doing work (or rate of energy transfer): `P = W / t = ΔE / t`. SI unit: **watt (`W`)**, where `1 W = 1 J s⁻¹`. For a force `F` moving an object at instantaneous velocity `v` in the same direction: `P = F v`.",
      },
      {
        type: "note",
        tone: "exam",
        text: "`P = F v` is one of the most tested equations in Mechanics! When a car or train reaches its **maximum (terminal) speed `v_max`** on a level road or uphill, its acceleration is zero, so **driving force `F` equals total resistive force `R`** (plus `mg sin θ` if climbing), and `P_engine = F v_max`.",
      },
      {
        type: "key",
        term: "Efficiency (η)",
        text: "`η = (Useful energy output / Total energy input) × 100% = (Useful power output / Total power input) × 100%`. Because some energy is always dissipated as heat/sound due to friction or electrical resistance, `η < 100%` for real machines.",
      },
      {
        type: "h",
        text: "Productive and sustainable use of energy",
      },
      {
        type: "list",
        items: [
          "**Minimising waste:** streamlining vehicles (reducing air drag), proper lubrication (reducing friction), regenerative braking in EVs/trains (converting KE back into stored electrical energy instead of brake heat).",
          "**Matching power to load:** running motors/engines near their optimum efficiency point and switching off idle loads.",
          "**Renewable transitions:** harnessing hydro, solar, and wind energy with high-efficiency turbines/inverters reduces fossil-fuel losses and environmental impact.",
        ],
      },
      {
        type: "quiz",
        question: "A water pump raises 600 kg of water per minute through a vertical height of 10 m and ejects it at 10 m s⁻¹. If the pump is 80% efficient (g = 10 m s⁻²), what is its electrical input power?",
        options: ["1.0 kW", "1.5 kW", "1.875 kW", "2.4 kW"],
        answer: 2,
        why: "Mass per second m/t = 600/60 = 10 kg s⁻¹. Useful power = (m/t)gh + ½(m/t)v² = 10(10)(10) + ½(10)(10²) = 1000 + 500 = 1500 W. Input power = 1500 / 0.80 = 1875 W = 1.875 kW.",
      },
    ],
  },
];
