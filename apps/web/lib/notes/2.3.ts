import type { Section } from "./types";

export const newtonsLawsNotes: Section[] = [
  {
    id: "inertia-mass-first-law",
    title: "Mass, frames of reference and Newton's first law",
    outcomes: ["PHY-2.3-o1", "PHY-2.3-o2", "PHY-2.3-o3", "PHY-2.3-o4", "PHY-2.3-o5", "PHY-2.3-o20"],
    blocks: [
      {
        type: "p",
        text: "Before Newton, people thought a force was needed to keep an object moving. Newton realised the opposite: an object left alone keeps whatever velocity it already has—changing velocity is what requires a net force.",
      },
      {
        type: "key",
        term: "Inertia and Mass",
        text: "**Inertia** is the natural reluctance of a body to change its state of rest or uniform motion in a straight line. **Inertial mass (`m_i`)** is the quantitative measure of a body's translational inertia (`m_i = F / a`). **Gravitational mass (`m_g`)** is the mass determined from the gravitational pull on the body (`m_g = W / g`). Experimentally, `m_i = m_g` to extremely high precision.",
      },
      {
        type: "key",
        term: "Newton's First Law of Motion",
        text: "Every body continues in its state of rest, or of uniform motion in a straight line, unless acted upon by a **net (unbalanced) external force**. This defines **force** qualitatively: a force is an external agency that changes (or tends to change) the state of rest or uniform straight-line motion of a body.",
      },
      {
        type: "h",
        text: "Inertial vs Non-inertial reference frames",
      },
      {
        type: "table",
        caption: "Comparing inertial and non-inertial frames",
        head: ["Property", "Inertial frame", "Non-inertial frame"],
        rows: [
          ["Acceleration of frame", "Zero (at rest or moving at constant velocity)", "Accelerating or rotating relative to an inertial frame"],
          ["Newton's First & Second Laws", "Hold directly without fictitious forces", "Do NOT hold directly unless pseudo-forces (like centrifugal force) are introduced"],
          ["Examples", "Stationary lab (approx.), train moving at constant velocity on straight track", "Accelerating car, braking bus, rotating merry-go-round"],
        ],
      },
      {
        type: "h",
        text: "Activity: Demonstrating Newton's laws",
      },
      {
        type: "list",
        items: [
          "**First law:** Place a coin on a stiff card over a glass. Flick the card horizontally—the card shoots away while the coin drops straight into the glass due to its **inertia of rest**.",
          "**Second law:** Pull a dynamics trolley with 1, 2, and 3 identical stretched rubber bands (or hanging masses) and record acceleration with a ticker-timer: `a ∝ F` for fixed mass, and `a ∝ 1/m` for fixed force.",
          "**Third law:** Two students on roller skates push against each other—both accelerate in opposite directions with `m₁a₁ = m₂a₂`, or release an inflated balloon and watch it propel forward as air shoots backward.",
        ],
      },
      {
        type: "quiz",
        question: "A passenger standing in a bus lurches forward when the bus suddenly brakes. Why?",
        options: [
          "A forward force pushes the passenger when the brakes are applied",
          "The passenger's upper body tends to keep moving forward due to inertia while the feet stop with the bus",
          "Gravity increases during braking",
          "Newton's third law pushes the passenger forward",
        ],
        answer: 1,
        why: "No forward force acts on the passenger! Friction stops the feet with the bus, while the upper body continues at the bus's previous forward velocity due to inertia (Newton's 1st law).",
      },
    ],
  },
  {
    id: "momentum-second-law-impulse",
    title: "Linear momentum, Newton's second law and impulse",
    outcomes: ["PHY-2.3-o4", "PHY-2.3-o6", "PHY-2.3-o7", "PHY-2.3-o8", "PHY-2.3-o12", "PHY-2.3-o13"],
    blocks: [
      {
        type: "key",
        term: "Linear momentum (p)",
        text: "Linear momentum is the product of mass and velocity: `p = mv`. It is a **vector** pointing in the same direction as velocity `v`, with SI unit `kg m s⁻¹` (equivalent to `N s`).",
      },
      {
        type: "key",
        term: "Newton's Second Law of Motion",
        text: "The rate of change of linear momentum of a body is **directly proportional** to the net external force acting on it, and takes place in the **direction of that force**: `F ∝ (dp/dt)`.",
      },
      {
        type: "h",
        text: "Deriving F = ma and defining the newton (N)",
      },
      {
        type: "order",
        prompt: "Put the derivation of F = ma from Newton's second law in logical order.",
        steps: [
          "Start from Newton's second law: F ∝ (mv − mu) / t.",
          "For constant mass m, factor out m: F ∝ m (v − u) / t = ma.",
          "Write with proportionality constant k: F = k m a.",
          "Define 1 newton (1 N) as the force that gives a 1 kg mass an acceleration of 1 m s⁻².",
          "Substituting F = 1 N, m = 1 kg, a = 1 m s⁻² gives k = 1, so F = ma.",
        ],
      },
      {
        type: "note",
        tone: "careful",
        text: "`F = ma` only applies when **mass `m` is constant**! When mass changes (e.g. a rocket burning fuel, sand falling onto a conveyor belt, or water hitting a wall), always use the general form `F = Δp / Δt = (mΔv + vΔm)/Δt`.",
      },
      {
        type: "h",
        text: "Impulse and impulsive forces",
      },
      {
        type: "p",
        text: "An **impulsive force** is a very large, usually **variable** force acting for a very short time interval `Δt` (like a bat hitting a ball or a hammer striking a nail). Since `F_avg = Δp / Δt`, we define **impulse (`I` or `J`)** as:",
      },
      {
        type: "key",
        term: "Impulse = Change in momentum",
        text: "`Impulse = F_avg × Δt = ∫ F dt = mv − mu = Δp` (unit: `N s` or `kg m s⁻¹`). Graphically, impulse is the **area under a Force–time (`F–t`) graph**.",
      },
      {
        type: "list",
        items: [
          "**Reducing peak impact force (increasing `Δt`):** crumple zones in cars, airbags, padded gym mats, bending knees when landing, and catching a fast cricket ball by pulling your hands back. Same `Δp`, larger `Δt` → much smaller `F_avg`!",
          "**Maximising impulse/speed:** following through with a tennis racket or golf club increases contact time `Δt` for a larger `Δp`.",
        ],
      },
      {
        type: "think",
        question: "A 0.15 kg ball moving horizontally at 20 m s⁻¹ hits a vertical wall and rebounds at 16 m s⁻¹. If contact lasts 0.012 s, find the impulse and the average force on the ball.",
        answer: "Take rebound direction as positive: u = −20 m s⁻¹, v = +16 m s⁻¹. Impulse = Δp = m(v − u) = 0.15 × (16 − (−20)) = 0.15 × 36 = +5.4 N s away from wall. F_avg = Δp / Δt = 5.4 / 0.012 = 450 N away from wall.",
      },
      {
        type: "quiz",
        question: "Water emerges horizontally from a nozzle of area 2.0 × 10⁻⁴ m² at 10 m s⁻¹ and strikes a vertical wall, coming to rest without rebounding (density of water = 1000 kg m⁻³). What force does the water exert on the wall?",
        options: ["2 N", "10 N", "20 N", "200 N"],
        answer: 2,
        why: "Mass hitting per second: dm/dt = ρAv = 1000 × 2.0×10⁻⁴ × 10 = 2.0 kg s⁻¹. Force = (dm/dt) Δv = 2.0 × 10 = 20 N.",
      },
    ],
  },
  {
    id: "conservation-of-momentum-collisions",
    title: "Conservation of linear momentum & collisions",
    outcomes: ["PHY-2.3-o4", "PHY-2.3-o10", "PHY-2.3-o11", "PHY-2.3-o19"],
    blocks: [
      {
        type: "key",
        term: "Newton's Third Law of Motion",
        text: "For every action, there is an **equal and opposite reaction**: if body A exerts force `F_AB` on body B, then body B simultaneously exerts force `F_BA = −F_AB` on body A.",
      },
      {
        type: "note",
        tone: "careful",
        text: "Action and reaction forces **(1) always exist in pairs**, **(2) have equal magnitude and opposite direction**, **(3) are of the same type** (both gravitational, both normal contact, etc.), and **(4) act on DIFFERENT bodies**—so they **never** cancel each other out on a single free-body diagram!",
      },
      {
        type: "key",
        term: "Principle of Conservation of Linear Momentum",
        text: "If the **net external force** acting on a system of interacting bodies is **zero** (`Σ F_ext = 0`), the **total linear momentum** of the system remains **constant**: `m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂` (as vectors!).",
      },
      {
        type: "table",
        caption: "Elastic vs Inelastic collisions (assuming no external impulse)",
        head: ["Feature", "Elastic collision", "Inelastic collision", "Perfectly inelastic"],
        rows: [
          ["Total linear momentum", "Conserved", "Conserved", "Conserved"],
          ["Total kinetic energy (KE)", "Conserved (KE_i = KE_f)", "NOT conserved (some lost to heat/sound/deformation)", "Maximum KE lost; bodies stick together"],
          ["Relative speed (1D)", "u₁ − u₂ = v₂ − v₁ (speed of approach = speed of separation)", "v₂ − v₁ < u₁ − u₂", "v₁ = v₂ = v (common velocity)"],
        ],
      },
      {
        type: "quiz",
        question: "A 4 kg trolley moving at 3 m s⁻¹ collides with and sticks to a stationary 2 kg trolley. What is their common velocity after collision, and how much KE is lost?",
        options: [
          "2 m s⁻¹, 6 J lost",
          "2 m s⁻¹, 12 J lost",
          "1.5 m s⁻¹, 6 J lost",
          "2 m s⁻¹, 0 J lost",
        ],
        answer: 0,
        why: "Momentum: 4(3) + 2(0) = (4 + 2)v → v = 2 m s⁻¹. KE_i = ½(4)(3²) = 18 J; KE_f = ½(6)(2²) = 12 J. KE lost = 18 − 12 = 6 J.",
      },
    ],
  },
  {
    id: "self-adjusting-forces-fbd",
    title: "Self-adjusting forces, friction and free-body diagrams",
    outcomes: ["PHY-2.3-o9", "PHY-2.3-o14", "PHY-2.3-o15", "PHY-2.3-o16", "PHY-2.3-o17", "PHY-2.3-o18"],
    blocks: [
      {
        type: "p",
        text: "Many contact forces have no fixed value—they automatically grow or shrink to match what is needed (up to a breaking or slipping limit). These are called **self-adjusting forces**.",
      },
      {
        type: "list",
        items: [
          "**Tension (`T`):** pulling force transmitted along a taut string, rope, or cable (always pulls **away** from the object along the string). For a **light, inextensible string** over a **smooth pulley**, `T` is uniform throughout.",
          "**Thrust / Compression (`C` or `R`):** pushing force in a rigid rod/strut or normal reaction `R` between two surfaces in contact (always acts **perpendicular** to the contact surface).",
          "**Friction (`f`):** tangential force opposing relative motion (or tendency of motion) between two surfaces in contact.",
        ],
      },
      {
        type: "h",
        text: "Three regimes of friction",
      },
      {
        type: "table",
        caption: "Static, limiting, and dynamic (kinetic) friction",
        head: ["Regime", "Condition", "Magnitude", "Key fact"],
        rows: [
          ["Static friction (f_s)", "Body is at rest; applied force P < f_max", "f_s = P (self-adjusting!)", "Matches the applied tangential force exactly"],
          ["Limiting friction (f_L)", "Body is on the verge of slipping", "f_L = μ_s R", "Maximum possible static friction; μ_s = coefficient of static friction"],
          ["Dynamic friction (f_k)", "Body is sliding over the surface", "f_k = μ_k R", "Nearly constant and slightly less than f_L (μ_k < μ_s)"],
        ],
      },
      {
        type: "note",
        tone: "exam",
        text: "A classic trap: A `5 kg` block sits on a rough floor (`μ_s = 0.4`, `R = 50 N`, so `f_L = 20 N`). If you push horizontally with **`12 N`**, what is the friction force? It is **`12 N`**, **NOT** `20 N`! Static friction only supplies what is needed until the `20 N` limit is exceeded.",
      },
      {
        type: "h",
        text: "Free-Body Force Diagrams (FBD) & solving Newton's law problems",
      },
      {
        type: "order",
        prompt: "Order the steps for solving any connected-body or inclined-plane dynamics problem.",
        steps: [
          "Isolate each object and draw its own Free-Body Diagram showing ONLY external forces acting ON that object (weight, normal reaction, tension, friction).",
          "Choose axes aligned with the direction of acceleration (e.g. parallel and perpendicular to an incline).",
          "Resolve any off-axis forces (such as weight mg on an incline: mg sin θ along slope, mg cos θ normal to slope).",
          "Apply Σ F = 0 perpendicular to motion (to find R) and Σ F = ma along the direction of acceleration for each body.",
          "Solve the simultaneous equations for acceleration a and internal forces (T or R).",
        ],
      },
      {
        type: "think",
        question: "A 4 kg block and a 6 kg block are connected by a light string over a smooth pulley (Atwood machine, g = 10 m s⁻²). Find the acceleration and the tension in the string.",
        answer: "For 6 kg (downward +): 60 − T = 6a. For 4 kg (upward +): T − 40 = 4a. Adding: 20 = 10a → a = 2 m s⁻². Substituting back: T = 40 + 4(2) = 48 N.",
      },
      {
        type: "quiz",
        question: "A 2 kg block rests on a rough horizontal table (μ_s = 0.5, μ_k = 0.4, g = 10 m s⁻²). A horizontal force of 12 N is applied. What is the acceleration of the block?",
        options: ["0 m s⁻²", "1 m s⁻²", "2 m s⁻²", "6 m s⁻²"],
        answer: 2,
        why: "Normal R = 20 N. Limiting friction f_L = 0.5 × 20 = 10 N. Since 12 N > 10 N, the block slides! Once sliding, dynamic friction applies: f_k = 0.4 × 20 = 8 N. Net force = 12 − 8 = 4 N → a = 4 / 2 = 2 m s⁻².",
      },
    ],
  },
];
