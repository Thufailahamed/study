import type { Section } from "./types";

export const resultantMomentsCGNotes: Section[] = [
  {
    id: "resultant-of-forces",
    title: "Resultant of two and more coplanar forces",
    outcomes: ["PHY-2.2-o1", "PHY-2.2-o2", "PHY-2.2-o3"],
    blocks: [
      {
        type: "p",
        text: "When several forces act on a body at the same time, we can replace them with a single force that produces the **exact same translational effect**. This single equivalent force is the **resultant force (`R`)**.",
      },
      {
        type: "key",
        term: "Parallelogram law of forces",
        text: "If two forces `P` and `Q` acting at a point are represented in magnitude and direction by two adjacent sides of a parallelogram, then their **resultant `R`** is represented in magnitude and direction by the **diagonal** of the parallelogram passing through that same point.",
      },
      {
        type: "h",
        text: "Algebraic expression for the resultant of two forces",
      },
      {
        type: "p",
        text: "If two forces `P` and `Q` act at an angle `θ` to each other, the magnitude `R` of their resultant and the angle `α` that `R` makes with `P` are given by:",
      },
      {
        type: "list",
        items: [
          "**Magnitude:** `R = √(P² + Q² + 2PQ cos θ)`",
          "**Direction (angle `α` with `P`):** `tan α = (Q sin θ) / (P + Q cos θ)`",
          "**Special cases:** when `θ = 0°`, `R_max = P + Q`; when `θ = 90°`, `R = √(P² + Q²)`; when `θ = 180°`, `R_min = |P − Q|`; when `P = Q`, `R = 2P cos(θ/2)` bisecting the angle.",
        ],
      },
      {
        type: "vectoradd",
        prompt: "Explore how changing the magnitudes and angle between two forces changes their resultant R.",
      },
      {
        type: "h",
        text: "Resultant of a system of coplanar forces (Resolution method)",
      },
      {
        type: "p",
        text: "For three or more coplanar forces acting at a point, drawing parallelograms one by one is slow. Instead, **resolve** every force into two perpendicular axes (`x` and `y`):",
      },
      {
        type: "order",
        prompt: "Arrange the steps to find the resultant of several coplanar forces by resolution.",
        steps: [
          "Choose two mutually perpendicular axes (usually horizontal x and vertical y).",
          "Resolve each force Fᵢ into x-component (Fᵢ cos θᵢ) and y-component (Fᵢ sin θᵢ) with proper +/− signs.",
          "Sum all x-components to get R_x = Σ F_x, and all y-components to get R_y = Σ F_y.",
          "Find the magnitude using Pythagoras: R = √(R_x² + R_y²).",
          "Find the direction θ = arctan(|R_y / R_x|) and check the quadrant from the signs of R_x and R_y.",
        ],
      },
      {
        type: "vectorres",
        prompt: "Practice resolving a force into perpendicular components.",
      },
      {
        type: "quiz",
        question: "Two forces of 6 N and 6 N act at a point with an angle of 120° between them. What is the magnitude of their resultant?",
        options: ["0 N", "6 N", "6√2 N", "12 N"],
        answer: 1,
        why: "R = √(6² + 6² + 2(6)(6) cos 120°) = √(36 + 36 + 72(−0.5)) = √36 = 6 N. Whenever two equal forces act at 120°, the resultant equals each force!",
      },
    ],
  },
  {
    id: "moments-couples-parallel",
    title: "Moment of a force, couples and parallel forces",
    outcomes: ["PHY-2.2-o4", "PHY-2.2-o8"],
    blocks: [
      {
        type: "p",
        text: "A force does not only push or pull a body in a straight line—it can also **turn (rotate)** it about a pivot or axis. The turning effect of a force is called its **moment** (or **torque**).",
      },
      {
        type: "key",
        term: "Moment of a force",
        text: "The moment of a force `F` about a point `O` is the product of the force and the **perpendicular distance (`d`)** from `O` to the **line of action** of the force: `M = F × d` (unit: `N m`). Always specify **clockwise (CW)** or **anticlockwise (ACW)**.",
      },
      {
        type: "note",
        tone: "careful",
        text: "The unit of moment is `N m` — **never** write it as joules (`J`), even though `1 N m` has the same base units as `1 J`! Work/energy is a scalar (`F · s` along motion), whereas moment is a vector/axial turning effect (`F × d` perpendicular distance). Also, if the line of action passes through the pivot (`d = 0`), the moment is **zero**.",
      },
      {
        type: "h",
        text: "Moment of a couple",
      },
      {
        type: "p",
        text: "A **couple** consists of **two equal and opposite parallel forces** whose lines of action do **not** coincide (separated by perpendicular distance `d`). A couple has **zero resultant force** (`F − F = 0`), so it causes **pure rotation** with no translation.",
      },
      {
        type: "key",
        term: "Torque (moment) of a couple",
        text: "The moment of a couple about **any** point in its plane is **constant** and equals `τ = F × d`, where `F` is the magnitude of one force and `d` is the perpendicular distance between the two forces.",
      },
      {
        type: "h",
        text: "Resultant of two like parallel forces and its line of action",
      },
      {
        type: "p",
        text: "Suppose two **like parallel forces** `P` and `Q` (acting in the same direction) act at points `A` and `B` separated by distance `L`:",
      },
      {
        type: "list",
        items: [
          "**Magnitude and direction of resultant:** `R = P + Q`, acting parallel to `P` and `Q` in the same direction.",
          "**Line of action:** passes through a point `C` on `AB` between `A` and `B` such that moments about `C` balance: `P × AC = Q × BC`.",
          "Notice that `C` is always **closer to the larger force** (since `AC / BC = Q / P`).",
          "If `P` and `Q` are **unlike parallel forces** (`P > Q` in opposite directions), `R = P − Q` in the direction of `P`, and its line of action lies **outside `AB`** on the side of `P` such that `P × AC = Q × BC`.",
        ],
      },
      {
        type: "think",
        question: "Two like parallel forces of 12 N and 8 N act downward at the ends A and B of a light 1.0 m rod. Where does their resultant act, and what is its magnitude?",
        answer: "Resultant R = 12 + 8 = 20 N downward. Let it act at distance x from A (so 1.0 − x from B). Taking moments about C: 12x = 8(1.0 − x) → 20x = 8 → x = 0.40 m from A (0.60 m from B).",
      },
      {
        type: "quiz",
        question: "Why is the moment of a couple independent of the pivot point chosen?",
        options: [
          "Because the two forces have zero perpendicular distance between them",
          "Because the two forces are equal and opposite, so shifting the pivot adds +Fx to one moment and −Fx to the other, cancelling out",
          "Because a couple always passes through the centre of mass",
          "Because moments of a couple are measured in joules",
        ],
        answer: 1,
        why: "If a pivot is at distance x from the nearer force and (x + d) from the further force (with opposite turning senses), the net moment is F(x + d) − Fx = Fd, independent of x.",
      },
    ],
  },
  {
    id: "centre-of-gravity-and-mass",
    title: "Centre of gravity, compound bodies and centre of mass",
    outcomes: ["PHY-2.2-o5", "PHY-2.2-o6", "PHY-2.2-o9", "PHY-2.2-o10", "PHY-2.2-o11"],
    blocks: [
      {
        type: "p",
        text: "Every tiny particle of a body has weight `Δw = Δm g` acting vertically downward. Since these weights are **like parallel forces**, they combine into a single resultant force—the **total weight `W`**—acting through one fixed point.",
      },
      {
        type: "key",
        term: "Centre of Gravity (CG) vs Centre of Mass (CM)",
        text: "The **centre of gravity (CG)** is the point through which the **resultant weight** of the body acts, regardless of the body's orientation. The **centre of mass (CM)** is the mean position of mass (`Σ mᵢrᵢ / Σ mᵢ`). In a **uniform gravitational field**, CG and CM coincide at the exact same point.",
      },
      {
        type: "table",
        caption: "Centre of gravity of uniform regular-shaped bodies",
        head: ["Uniform body", "Position of Centre of Gravity"],
        rows: [
          ["Uniform rod / wire", "Midpoint of the rod"],
          ["Circular ring, disc, sphere, cylinder", "Geometric centre"],
          ["Rectangle / parallelogram / square lamina", "Intersection of the two diagonals"],
          ["Triangular lamina", "Centroid (intersection of medians: 1/3 height from base, 2/3 from vertex)"],
          ["Solid cone / pyramid", "On the axis of symmetry, h/4 from the base (3h/4 from apex)"],
          ["Hollow cone (thin shell, open base)", "On the axis of symmetry, h/3 from the base"],
        ],
      },
      {
        type: "h",
        text: "Finding CG of regular compound bodies (and bodies with cut-outs)",
      },
      {
        type: "p",
        text: "To find the CG of a composite body made of regular uniform parts, replace each part by its weight `Wᵢ` (or area `Aᵢ` for a uniform thin lamina, or volume `Vᵢ` for a uniform 3D solid) acting at its own CG, then take moments about a convenient reference axis:",
      },
      {
        type: "list",
        items: [
          "`x_CG = (Σ wᵢ xᵢ) / (Σ wᵢ)` and `y_CG = (Σ wᵢ yᵢ) / (Σ wᵢ)`",
          "**Cut-out / hole trick:** treat a removed piece as having **negative weight (or negative area/volume)**! For example, `x_CG = (A_whole x_whole − A_hole x_hole) / (A_whole − A_hole)`.",
          "Always check **axes of symmetry** first: if a uniform body has a line of symmetry, the CG **must** lie on it.",
        ],
      },
      {
        type: "h",
        text: "Effect of a force acting through vs away from the Centre of Mass",
      },
      {
        type: "list",
        items: [
          "**Force line of action passes THROUGH the CM:** zero torque about the CM (`τ = 0`) → **pure translational motion** (the body accelerates linearly without rotating).",
          "**Force line of action acts AWAY from the CM (at perpendicular distance `d`):** produces both a **linear acceleration** of the CM (`a = F/m`) **AND** an **angular acceleration** (`α = Fd / I`) → **combined translation and rotation**.",
        ],
      },
      {
        type: "h",
        text: "Activity: Finding the CG of an irregular plane lamina (plumb-line method)",
      },
      {
        type: "order",
        prompt: "Order the steps to find the centre of gravity of an irregular cardboard lamina.",
        steps: [
          "Make three small holes near the edge of the lamina well spaced around it.",
          "Suspend the lamina freely from a horizontal pin through hole 1 so it swings without friction.",
          "Hang a plumb line from the same pin and mark the vertical line on the lamina once settled.",
          "Repeat by suspending from hole 2 (and hole 3 as a check) and drawing the vertical lines.",
          "The point where the lines intersect is the centre of gravity.",
        ],
      },
      {
        type: "quiz",
        question: "A uniform circular disc of radius R has a smaller circular hole of radius R/2 cut out so that the hole's edge touches the centre and outer rim of the disc. How far from the disc's original centre is the new CG?",
        options: ["R/6 toward the hole", "R/6 away from the hole", "R/4 away from the hole", "R/3 away from the hole"],
        answer: 1,
        why: "Original area A₁ = πR² at x₁ = 0. Hole area A₂ = π(R/2)² = A₁/4 at x₂ = +R/2. Using negative area: x_CG = (A₁(0) − (A₁/4)(R/2)) / (A₁ − A₁/4) = (−R/8) / (3/4) = −R/6, i.e. R/6 on the opposite side of the centre from the hole.",
      },
    ],
  },
  {
    id: "parallelogram-practical",
    title: "Practical: Verifying the parallelogram law & finding weight",
    outcomes: ["PHY-2.2-o7"],
    blocks: [
      {
        type: "p",
        text: "In the laboratory, we verify the **parallelogram law of forces** and determine an **unknown weight `W`** using a vertical drawing board, two smooth pulleys, three strings knotted at `O`, known slotted masses (`P` and `Q`), and white paper.",
      },
      {
        type: "order",
        prompt: "Arrange the experimental procedure to verify the parallelogram law and find an unknown weight.",
        steps: [
          "Fix white paper on a vertical board behind two smooth pulleys, and knot three strings at O with P and Q over the pulleys and W hanging vertically.",
          "Gently tap the board to overcome pulley friction so the knot O settles at equilibrium.",
          "Mark the directions of the three strings on the paper using a mirror strip (to avoid parallax) and two pencil dots per string.",
          "Remove the paper, choose a suitable force scale (e.g. 1 cm = 0.5 N), and draw vectors OA = P and OB = Q.",
          "Complete the parallelogram OACB and measure the diagonal OC: verify OC is equal in magnitude and opposite in direction to W (or calculate W = OC × scale).",
        ],
      },
      {
        type: "note",
        tone: "exam",
        text: "Common practical exam questions: **(1) Why tap the board?** To minimise static friction at the pulleys so tension equals the hanging weight. **(2) Why use a plane mirror strip?** To align the eye perpendicular to the board and eliminate **parallax error** when marking string directions. **(3) Why must the knot not touch the board?** Contact friction would add an unknown force.",
      },
    ],
  },
];
