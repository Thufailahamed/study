import type { Section } from "./types";

export const fluidDynamicsNotes: Section[] = [
  {
    id: "streamline-turbulent-continuity",
    title: "Streamline vs turbulent flow & equation of continuity",
    outcomes: ["PHY-2.8-o1", "PHY-2.8-o2"],
    blocks: [
      {
        type: "p",
        text: "When a fluid moves through a pipe or around an object, its motion can be smooth and orderly—or chaotic and swirling. Distinguishing these two regimes is the first step in fluid dynamics.",
      },
      {
        type: "table",
        caption: "Comparing streamline (laminar) and turbulent flow",
        head: ["Feature", "Streamline (steady / laminar) flow", "Turbulent flow"],
        rows: [
          ["Velocity at any fixed point", "Constant in both magnitude and direction over time", "Fluctuates randomly in magnitude and direction"],
          ["Path of fluid particles", "Follow smooth, non-crossing streamlines (tangent gives velocity direction)", "Chaotic paths with eddies, vortices, and mixing"],
          ["Speed & obstacles", "Occurs at low speeds in smooth, narrow pipes", "Occurs above a critical speed or past sharp obstacles"],
          ["Energy loss", "Minimal (layers slide smoothly)", "High (kinetic energy dissipates as heat and sound)"],
        ],
      },
      {
        type: "note",
        tone: "remember",
        text: "Two **streamlines can never cross** each other! If they crossed, a fluid particle at the intersection would have two different velocities at the same instant, which is impossible in steady flow. Closer streamlines indicate **higher fluid speed**.",
      },
      {
        type: "key",
        term: "Equation of Continuity (for steady, incompressible flow)",
        text: "Because mass is conserved and an incompressible liquid has constant density `ρ`, the volume flow rate (`Q = V / t`) is constant along a flow tube: `A₁ v₁ = A₂ v₂` (where `A` is cross-sectional area and `v` is flow speed; unit of `Av`: `m³ s⁻¹`).",
      },
      {
        type: "p",
        text: "This explains why water shoots out much faster when you partially cover the end of a garden hose with your thumb: reducing `A` forces `v` to increase (`v ∝ 1/A`, or `v ∝ 1/d²` for a circular pipe of diameter `d`).",
      },
      {
        type: "quiz",
        question: "Water flows steadily through a horizontal pipe whose diameter narrows from 4.0 cm to 2.0 cm. If the speed in the wide section is 1.5 m s⁻¹, what is the speed in the narrow section?",
        options: ["0.375 m s⁻¹", "3.0 m s⁻¹", "6.0 m s⁻¹", "12.0 m s⁻¹"],
        answer: 2,
        why: "A₁v₁ = A₂v₂ → (π d₁² / 4) v₁ = (π d₂² / 4) v₂. Halving the diameter reduces area by a factor of 4, so speed increases 4 times: v₂ = 4 × 1.5 = 6.0 m s⁻¹.",
      },
    ],
  },
  {
    id: "bernoullis-principle-and-applications",
    title: "Bernoulli's principle, conditions & applications",
    outcomes: ["PHY-2.8-o3", "PHY-2.8-o4", "PHY-2.8-o5"],
    blocks: [
      {
        type: "p",
        text: "**Bernoulli's principle** is simply **conservation of mechanical energy** applied to a flowing ideal fluid. Where fluid speeds up, its kinetic energy per unit volume (`½ρv²`) increases—so its static pressure `P` (or gravitational energy `ρgh`) must decrease!",
      },
      {
        type: "key",
        term: "Bernoulli's Equation (derivation not required)",
        text: "Along a streamline in an ideal fluid: `P + ½ ρ v² + ρ g h = constant` (or `P₁ + ½ρv₁² + ρgh₁ = P₂ + ½ρv₂² + ρgh₂`). For a **horizontal** flow (`h₁ = h₂`), `P + ½ ρ v² = constant`: **higher speed means lower pressure**!",
      },
      {
        type: "h",
        text: "Four conditions required for Bernoulli's principle",
      },
      {
        type: "list",
        items: [
          "**Steady (streamline) flow** — velocity at any point does not change with time.",
          "**Incompressible fluid** — density `ρ` remains constant throughout.",
          "**Non-viscous (ideal) fluid** — no internal friction/viscous energy losses.",
          "**Irrotational flow** — applied along a single streamline (no eddies/turbulence).",
        ],
      },
      {
        type: "note",
        tone: "exam",
        text: "Exam-favourite **Torricelli's theorem** (efflux speed from a small hole at depth `h` below the free surface of a large open tank): At both the top surface (`v₁ ≈ 0`, `P₁ = P₀`) and the hole (`P₂ = P₀`), pressure is `P₀`. Applying Bernoulli gives `ρgh = ½ρv₂²` → `v = √(2gh)`—the exact same speed as free fall from height `h`!",
      },
      {
        type: "h",
        text: "Applications & demonstrations of Bernoulli's principle",
      },
      {
        type: "table",
        caption: "Real-world applications of Bernoulli's principle",
        head: ["Application", "Where speed is higher (lower P)", "Resulting pressure force"],
        rows: [
          ["Aerofoil / aircraft wing", "Air flows faster over the curved upper surface than beneath the flat lower surface", "P_bottom > P_top → net upward aerodynamic lift"],
          ["Cyclone blowing off a roof", "High-speed wind passes over the roof while air inside the house is still (v_in = 0)", "ΔP = ½ρv²; upward lifting force F = ½ρv² × A_roof"],
          ["Venturi meter", "Fluid speeds up in the narrow throat (by A₁v₁ = A₂v₂)", "Pressure drop ΔP = ½ρ(v₂² − v₁²) measures flow rate"],
          ["Bunsen burner / perfume atomiser / carburettor", "Fast jet of gas or air passes over a side/vertical tube", "Low pressure in the jet draws air or liquid up into the stream"],
          ["Spinning ball (Magnus effect)", "Air dragged with the spin moves faster on one side relative to oncoming air", "Ball curves toward the low-pressure (faster-air) side"],
        ],
      },
      {
        type: "h",
        text: "Activity: Demonstrating Bernoulli's principle",
      },
      {
        type: "list",
        items: [
          "**Two hanging sheets of paper / ping-pong balls:** Suspend two light paper strips (or two ping-pong balls on threads) a few centimetres apart and blow steadily **between** them. Instead of blowing apart, they **pull together** because the fast air jet between them has lower pressure than the still air outside!",
          "**Blowing over a curved paper strip:** Hold one end of a strip of paper just below your bottom lip and blow horizontally over its top surface—the strip rises upward.",
        ],
      },
      {
        type: "think",
        question: "During a cyclone, wind of speed 30 m s⁻¹ blows horizontally over a flat house roof of area 100 m². Assuming air inside the house is still and air density is 1.3 kg m⁻³, find the upward lifting force on the roof.",
        answer: "By Bernoulli's equation (same height): P_in + 0 = P_out + ½ρv², so pressure difference ΔP = P_in − P_out = ½ × 1.3 × 30² = 0.65 × 900 = 585 Pa. Lifting force F = ΔP × A = 585 × 100 = 58 500 N = 5.85 × 10⁴ N.",
      },
      {
        type: "quiz",
        question: "Water stands to a depth h in a large open tank. A small hole is opened in the side wall at depth h/4 below the water surface. What is the speed of the water emerging from the hole?",
        options: ["√(gh / 2)", "√(gh)", "√(3gh / 2)", "√(2gh)"],
        answer: 0,
        why: "By Torricelli's theorem, efflux speed depends on the depth below the free surface: v = √(2g × depth) = √(2g × h/4) = √(gh / 2).",
      },
    ],
  },
];
