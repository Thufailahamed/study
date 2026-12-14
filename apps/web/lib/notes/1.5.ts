import type { Section } from "./types";

export const vectorsNotes: Section[] = [
  {
    id: "scalars-and-vectors",
    title: "Scalars, vectors and geometrical representation",
    outcomes: ["PHY-1.5-o1", "PHY-1.5-o2"],
    blocks: [
      {
        type: "p",
        text: "Some physical quantities are completely described by a single number and unit—telling someone the temperature is `30 °C` needs no direction. Other quantities, such as a force of `50 N` or a velocity of `20 m s⁻¹`, are incomplete unless you also state **which way** they act.",
      },
      {
        type: "key",
        term: "Scalar vs Vector",
        text: "A **scalar quantity** has magnitude only and obeys ordinary arithmetic. A **vector quantity** has **both magnitude and direction**, and obeys the laws of vector addition.",
      },
      {
        type: "table",
        caption: "Common scalars and vectors in A/L Physics",
        head: ["Scalar quantities (magnitude only)", "Vector quantities (magnitude + direction)"],
        rows: [
          ["Distance, speed", "Displacement, velocity, acceleration"],
          ["Mass, volume, density", "Weight, force, tension, upthrust, friction"],
          ["Work, energy, power", "Linear momentum, impulse"],
          ["Time, temperature, pressure", "Moment of a force (torque), angular velocity"],
          ["Electric charge, current, potential (V)", "Electric field intensity (E), magnetic flux density (B)"],
        ],
      },
      {
        type: "note",
        tone: "careful",
        text: "Two famous exam traps: **(1) Pressure** (`P = F/A`) is a **scalar** because it acts equally in all directions at a point inside a fluid. **(2) Electric current** (`I`) has a direction along a wire, yet it is a **scalar** because currents add algebraically at a junction, not by the parallelogram law!",
      },
      {
        type: "h",
        text: "Geometrical representation of a vector",
      },
      {
        type: "list",
        items: [
          "A vector is drawn as a **straight arrow (directed line segment)**.",
          "**Length of the arrow** represents the **magnitude** to a chosen scale (e.g. `1 cm = 10 N`).",
          "**Arrowhead** shows the **direction** (measured as an angle from a reference axis or bearing).",
          "**Equal vectors** have the same magnitude and the same direction, even if drawn at different starting points (free vectors).",
          "**Negative vector (−A)** has the exact same magnitude as **A** but points in the **opposite direction** (`180°` reversed).",
        ],
      },
      {
        type: "sort",
        prompt: "Classify each physical quantity as a Scalar or a Vector.",
        groups: ["Scalar", "Vector"],
        items: [
          { text: "Kinetic energy", group: 0, why: "Energy has no direction; ½mv² is always a scalar." },
          { text: "Impulse (F Δt)", group: 1, why: "Impulse has the same direction as the force." },
          { text: "Pressure", group: 0, why: "Fluid pressure at a point has no single direction." },
          { text: "Gravitational field intensity", group: 1, why: "Points toward the attracting mass." },
          { text: "Electric current", group: 0, why: "Adds algebraically (Kirchhoff's first law), not as a vector." },
          { text: "Displacement", group: 1, why: "Straight-line distance in a specified direction." },
        ],
      },
      {
        type: "quiz",
        question: "Which list contains ONLY vector quantities?",
        options: [
          "Force, pressure, momentum",
          "Velocity, impulse, electric field intensity",
          "Work, torque, displacement",
          "Acceleration, electric current, weight",
        ],
        answer: 1,
        why: "Pressure (option A), work (option C), and electric current (option D) are all scalars. Velocity, impulse, and electric field intensity are all vectors.",
      },
    ],
  },
  {
    id: "collinear-and-subtraction",
    title: "Adding and subtracting coplanar vectors",
    outcomes: ["PHY-1.5-o3"],
    blocks: [
      {
        type: "p",
        text: "The single vector that produces the exact same combined effect as two or more vectors acting together is called their **resultant (R)**. Before tackling inclined vectors, master vectors acting along the **same line** or **parallel lines**.",
      },
      {
        type: "table",
        caption: "Resultant of two vectors along the same line or parallel lines",
        head: ["Case", "Angle θ", "Resultant magnitude R", "Direction"],
        rows: [
          ["Same direction", "0°", "R = A + B (maximum possible)", "Same as A and B"],
          ["Opposite directions", "180°", "R = |A − B| (minimum possible)", "Direction of the larger vector"],
          ["Any angle θ", "0° ≤ θ ≤ 180°", "|A − B| ≤ R ≤ A + B", "Between A and B"],
        ],
      },
      {
        type: "h",
        text: "Subtracting vectors: A − B = A + (−B)",
      },
      {
        type: "p",
        text: "To subtract vector **B** from vector **A**, simply **reverse B** by `180°` (forming **−B**) and **add** it to **A** using ordinary vector addition. Vector subtraction appears constantly in **change in velocity (Δv = v_f − v_i)** and **relative velocity (v_AB = v_A − v_B)**.",
      },
      {
        type: "think",
        question: "A 0.2 kg ball hits a wall normally at 10 m s⁻¹ and rebounds straight back at 10 m s⁻¹. Is the magnitude of its change in velocity zero?",
        answer: "No! Velocity is a vector. Taking the rebound direction as positive: v_i = −10 m s⁻¹ and v_f = +10 m s⁻¹. Therefore Δv = v_f − v_i = (+10) − (−10) = +20 m s⁻¹ away from the wall!",
      },
      {
        type: "quiz",
        question: "Two forces of magnitude 5 N and 12 N act on a point. Which of the following CANNOT be the magnitude of their resultant?",
        options: ["7 N", "13 N", "17 N", "5 N"],
        answer: 3,
        why: "The resultant R must satisfy |12 − 5| ≤ R ≤ 12 + 5, i.e., 7 N ≤ R ≤ 17 N. A resultant of 5 N is impossible.",
      },
    ],
  },
  {
    id: "parallelogram-and-triangle",
    title: "Parallelogram law and triangle method",
    outcomes: ["PHY-1.5-o4", "PHY-1.5-o5"],
    blocks: [
      {
        type: "key",
        term: "Parallelogram Law of Vector Addition",
        text: "If two vectors acting at a point are represented in magnitude and direction by the **two adjacent sides of a parallelogram** drawn from that point, their **resultant** is represented in magnitude and direction by the **diagonal** of the parallelogram passing through that same point.",
      },
      {
        type: "p",
        text: "For two vectors **A** and **B** inclined at angle **θ** to each other, dropping a perpendicular in the parallelogram gives the exact analytical equations:",
      },
      {
        type: "list",
        items: [
          "**Magnitude of resultant**: **R = √(A² + B² + 2AB cos θ)**",
          "**Angle α of R relative to A**: **tan α = (B sin θ) / (A + B cos θ)**",
        ],
      },
      {
        type: "h",
        text: "The triangle method (head-to-tail)",
      },
      {
        type: "p",
        text: "Instead of drawing both vectors from the same tail, draw **A** first, then draw **B** starting from the **head (tip) of A**. The resultant **R** is the third side drawn from the **tail of A to the head of B**. Because the opposite side of a parallelogram is equal and parallel to **B**, the triangle method gives the **exact same resultant** with half the drawing!",
      },
      {
        type: "vectoradd",
        prompt: "Adjust magnitudes A, B and angle θ, and switch between Parallelogram and Triangle (head-to-tail) constructions.",
      },
      {
        type: "table",
        caption: "High-frequency special cases for two inclined vectors",
        head: ["Condition", "Resultant R", "Exam note"],
        rows: [
          ["θ = 90° (perpendicular)", "R = √(A² + B²),  tan α = B / A", "Classic 3–4–5 or 5–12–13 right triangles"],
          ["A = B,  θ = 60°", "R = √3 A  (at 30° to each)", "Used often in electrostatic/gravitational force problems"],
          ["A = B,  θ = 90°", "R = √2 A  (at 45° to each)", "Diagonal of a square"],
          ["A = B,  θ = 120°", "R = A  (at 60° to each)", "Resultant equals each individual force!"],
          ["Closed triangle in order", "R = 0  (A + B + C = 0)", "Condition for equilibrium of three coplanar forces"],
        ],
      },
      {
        type: "quiz",
        question: "Two forces, each of magnitude F, act at a point with an angle of 120° between them. What is the magnitude of their resultant?",
        options: ["0", "F / 2", "F", "√3 F"],
        answer: 2,
        why: "R = √(F² + F² + 2F² cos 120°) = √(2F² + 2F²(−½)) = √(F²) = F.",
      },
    ],
  },
  {
    id: "polygon-method",
    title: "System of vectors: the polygon method",
    outcomes: ["PHY-1.5-o6"],
    blocks: [
      {
        type: "p",
        text: "When **three or more coplanar vectors** act on a body, applying the parallelogram law two at a time is tedious. The **polygon method** extends the head-to-tail triangle to any number of vectors.",
      },
      {
        type: "key",
        term: "Polygon Law of Vector Addition",
        text: "If any number of coplanar vectors are represented in magnitude and direction by the sides of an open polygon taken **in order** (head-to-tail), their **resultant** is represented in magnitude and direction by the **closing side** taken in the **opposite order** (from the tail of the first vector to the head of the last vector).",
      },
      {
        type: "order",
        prompt: "Put the steps for finding the resultant of four forces using the polygon method in order.",
        steps: [
          "Choose a convenient scale (e.g. 1 cm = 10 N) and a reference direction",
          "Draw the first vector from the starting origin with the chosen length and angle",
          "Draw the second vector starting from the head of the first vector",
          "Continue placing each remaining vector tail-to-head in turn",
          "Draw the closing vector from the tail of the first vector to the head of the last vector",
          "Measure its length (multiply by scale) and its angle to state the resultant",
        ],
      },
      {
        type: "note",
        tone: "remember",
        text: "If the head of the final vector lands **back on the tail of the first vector** (a closed polygon taken in order), the **resultant is zero**—meaning the system is in translational **equilibrium**.",
      },
      {
        type: "quiz",
        question: "Four forces of equal magnitude F act along the four sides of a square taken in order (head-to-tail). What is their resultant?",
        options: ["0", "F", "2F", "4F"],
        answer: 0,
        why: "Since the four vectors form a closed square taken in order, the head of the fourth vector meets the tail of the first, so the resultant is zero.",
      },
    ],
  },
  {
    id: "resolution-of-vectors",
    title: "Resolving a vector into perpendicular components",
    outcomes: ["PHY-1.5-o7"],
    blocks: [
      {
        type: "p",
        text: "Vector addition combines several vectors into one. **Vector resolution** does the exact opposite: it splits a single vector **F** into two **mutually perpendicular components** (`Fₓ` and `Fᵧ`) that together produce the exact same physical effect.",
      },
      {
        type: "key",
        term: "Rectangular Components",
        text: "If a vector **F** makes an angle **θ** with the x-axis, its perpendicular components are: **Fₓ = F cos θ** (adjacent to θ) and **Fᵧ = F sin θ** (opposite to θ). Conversely, **F = √(Fₓ² + Fᵧ²)** and **tan θ = Fᵧ / Fₓ**.",
      },
      {
        type: "note",
        tone: "careful",
        text: "Do **not** blindly memorise 'horizontal is cos, vertical is sin'! Always ask: **which axis touches angle θ?** The component **adjacent** to θ takes **cos θ**; the component **opposite** to θ takes **sin θ**.",
      },
      {
        type: "vectorres",
        prompt: "Explore perpendicular resolution in standard (x, y) axes and on an inclined plane.",
      },
      {
        type: "h",
        text: "Adding multiple vectors by components (analytical method)",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Choose two perpendicular axes (`x` and `y`) and assign `+` and `−` signs.",
          "Resolve every vector into its `x` and `y` components.",
          "Sum algebraically: `Rₓ = Σ Fₓ` and `Rᵧ = Σ Fᵧ`.",
          "Combine into the resultant: `R = √(Rₓ² + Rᵧ²)` and `tan α = |Rᵧ / Rₓ|` (using the signs of `Rₓ` and `Rᵧ` to identify the quadrant).",
        ],
      },
      {
        type: "quiz",
        question: "A block of weight 100 N rests on a smooth plane inclined at 30° to the horizontal. What is the component of its weight acting parallel to the inclined plane?",
        options: ["50 N", "50√3 N", "100 N", "86.6 N"],
        answer: 0,
        why: "The component parallel to the slope is mg sin θ = 100 × sin 30° = 100 × 0.5 = 50 N. (The component perpendicular to the slope is 100 cos 30° ≈ 86.6 N.)",
      },
    ],
  },
  {
    id: "composition-and-resolution-examples",
    title: "Real-world composition and resolution of forces",
    outcomes: ["PHY-1.5-o8"],
    blocks: [
      {
        type: "p",
        text: "Nature and engineering use both ideas everywhere: sometimes **several forces combine into one resultant** (composition), and sometimes **one single force splits into useful perpendicular effects** (resolution).",
      },
      {
        type: "cards",
        prompt: "Read each real-world situation and flip the card to see whether it illustrates composition (several → one) or resolution (one → several).",
        cards: [
          {
            front: "Two tugboats pull a large ship with ropes at an angle",
            back: "Composition (several → one): the two cable tensions combine via the parallelogram law into one forward resultant force along the canal.",
          },
          {
            front: "Pulling a heavy suitcase by an angled handle",
            back: "Resolution (one → several): the single pull F splits into F cos θ (moves suitcase forward) and F sin θ upward (reduces normal reaction and friction).",
          },
          {
            front: "A block sliding down a ramp under gravity",
            back: "Resolution (one → several): the single vertical weight mg splits into mg sin θ (accelerates block down slope) and mg cos θ (presses block onto slope).",
          },
          {
            front: "A street lamp hung at the centre of a cable between two poles",
            back: "Composition (several → one): the upward resultant of the two angled cable tensions balances the downward weight of the lamp.",
          },
        ],
      },
      {
        type: "think",
        question: "Why is it easier to pull a lawn roller at an angle θ above the horizontal than to push it at the same angle θ below the horizontal?",
        answer: "When pulling, the vertical component F sin θ acts UPWARD, reducing the normal reaction (N = mg − F sin θ) and therefore reducing friction. When pushing, F sin θ acts DOWNWARD, increasing the normal reaction (N = mg + F sin θ) and increasing friction!",
      },
      {
        type: "quiz",
        question: "A gardener pulls a roller with a force of 80 N at 60° above the horizontal. Which pair gives the forward horizontal driving force and the upward lift reducing normal reaction?",
        options: [
          "40 N forward, 69.3 N upward",
          "69.3 N forward, 40 N upward",
          "40 N forward, 40 N upward",
          "80 N forward, 0 N upward",
        ],
        answer: 0,
        why: "Horizontal component = 80 cos 60° = 40 N. Vertical upward component = 80 sin 60° = 80 × (√3/2) ≈ 69.3 N.",
      },
    ],
  },
];
