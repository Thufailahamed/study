import type { Section } from "./types";

export const equilibriumNotes: Section[] = [
  {
    id: "conditions-and-principle-of-moments",
    title: "Conditions for equilibrium & principle of moments",
    outcomes: ["PHY-2.4-o1", "PHY-2.4-o2", "PHY-2.4-o5"],
    blocks: [
      {
        type: "p",
        text: "A body is in **mechanical equilibrium** when it has **no linear acceleration** (`a = 0`) and **no angular acceleration** (`α = 0`). It may be **at rest** (static equilibrium) or moving at **constant velocity without rotating** (dynamic equilibrium).",
      },
      {
        type: "key",
        term: "Two necessary and sufficient conditions for equilibrium of a rigid body",
        text: "**(1) Translational equilibrium:** The resultant external force is zero: `Σ F_x = 0` and `Σ F_y = 0`. **(2) Rotational equilibrium:** The algebraic sum of moments of all forces about **any** point in the plane is zero: `Σ M = 0`.",
      },
      {
        type: "key",
        term: "Principle of Moments",
        text: "When a body is in rotational equilibrium under coplanar forces, the **sum of clockwise moments** about any chosen pivot equals the **sum of anticlockwise moments** about that same pivot: `Σ M_CW = Σ M_ACW`.",
      },
      {
        type: "note",
        tone: "exam",
        text: "**Smart pivot tip:** You are free to take moments about **any** point—choose a point where an **unknown force** acts (such as a hinge reaction or support reaction). Because its perpendicular distance `d = 0`, that unknown drops out of the moment equation immediately!",
      },
      {
        type: "h",
        text: "Activities: Testing equilibrium of a point object and a rigid body",
      },
      {
        type: "list",
        items: [
          "**Point object (concurrent forces):** Hang three known weights over two smooth pulleys knotted at `O`. Verify that resolving forces horizontally and vertically gives `Σ F_x ≈ 0` and `Σ F_y ≈ 0` (no moment condition needed since all forces pass through `O`).",
          "**Rigid body (non-concurrent coplanar forces):** Suspend a uniform metre rule horizontally from two spring balances at different positions, hang several known weights along it, and verify both: (1) total upward force equals total downward force (`Σ F_y = 0`), and (2) `Σ M_CW = Σ M_ACW` about any mark on the rule.",
        ],
      },
      {
        type: "quiz",
        question: "A uniform 4.0 m plank of mass 20 kg rests horizontally on two supports A (at the left end) and B (1.0 m from the right end). What is the upward reaction at support B? (g = 10 m s⁻²)",
        options: ["100 N", "133 N", "150 N", "200 N"],
        answer: 1,
        why: "Weight W = 200 N acts at the centre (2.0 m from A). Support B is at 3.0 m from A. Taking moments about A: R_B × 3.0 = 200 × 2.0 → R_B = 400 / 3 ≈ 133 N.",
      },
    ],
  },
  {
    id: "two-and-three-force-equilibrium",
    title: "Equilibrium under two, three and many coplanar forces",
    outcomes: ["PHY-2.4-o3", "PHY-2.4-o4", "PHY-2.4-o6", "PHY-2.4-o7"],
    blocks: [
      {
        type: "h",
        text: "1. Equilibrium under two forces",
      },
      {
        type: "p",
        text: "If a body is in equilibrium under **only two forces** `F₁` and `F₂`, they must be **(a) equal in magnitude**, **(b) opposite in direction**, and **(c) collinear** (acting along the exact same line—otherwise they would form a couple!).",
      },
      {
        type: "h",
        text: "2. Equilibrium under three coplanar forces",
      },
      {
        type: "table",
        caption: "Two ways three coplanar forces can be in equilibrium",
        head: ["Case", "Geometric condition", "Force balance & moment condition"],
        rows: [
          ["Three PARALLEL forces", "All three lines of action are parallel; the middle force opposes the outer two", "F_middle = F₁ + F₂, and F₁ d₁ = F₂ d₂ about the middle force's point"],
          ["Three NON-PARALLEL forces", "Their lines of action MUST be concurrent (meet at a single point)!", "They form a closed Triangle of Forces (taken in order)"],
        ],
      },
      {
        type: "key",
        term: "Theorem of Triangle of Forces & Lami's Theorem",
        text: "If three coplanar forces acting at a point are in equilibrium, they can be represented in magnitude and direction by the **three sides of a triangle taken in order** (head-to-tail). Equivalently (**Lami's Theorem**): `F₁ / sin α = F₂ / sin β = F₃ / sin γ`, where `α, β, γ` are the angles opposite each force.",
      },
      {
        type: "h",
        text: "3. Polygon of forces (4 or more concurrent forces)",
      },
      {
        type: "p",
        text: "If `n` coplanar forces acting at a point are in equilibrium, their vectors drawn head-to-tail form a **closed polygon** (the final arrowhead lands back at the starting tail). Algebraically, **resolving** into perpendicular axes (`Σ F_x = 0`, `Σ F_y = 0`) is usually fastest for 3+ forces.",
      },
      {
        type: "think",
        question: "A 30 N traffic light hangs from two cables making 30° and 60° with the horizontal ceiling (so they meet at 90°). Find the tensions T₁ (30° cable) and T₂ (60° cable).",
        answer: "The three forces (T₁, T₂, W = 30 N) form a right-angled triangle! T₁ is opposite 60° from vertical? Wait: resolving horizontally gives T₁ cos 30° = T₂ cos 60°. Even faster with the right triangle: T₁ = W sin 30° = 30 × 0.5 = 15 N, and T₂ = W cos 30° = 30 × (√3/2) = 15√3 ≈ 26.0 N. (Check: steeper cable T₂ carries more load!)",
      },
      {
        type: "quiz",
        question: "A uniform ladder leans in equilibrium against a smooth vertical wall and rests on a rough horizontal floor. Which statement MUST be true about the three forces acting on the ladder (weight W, wall normal R_w, and total floor reaction R_f)?",
        options: [
          "They are all parallel",
          "Their lines of action pass through a single common point",
          "R_w equals W",
          "The floor reaction R_f is purely vertical",
        ],
        answer: 1,
        why: "Because the ladder is in equilibrium under three non-parallel coplanar forces (W, R_w, and R_f = resultant of floor normal + friction), their lines of action MUST be concurrent (meet at one point).",
      },
    ],
  },
  {
    id: "states-of-equilibrium-and-stability",
    title: "States of equilibrium and stability",
    outcomes: ["PHY-2.4-o8", "PHY-2.4-o9"],
    blocks: [
      {
        type: "p",
        text: "Suppose an object in equilibrium is given a **small displacement** (a slight tilt or nudge). What happens next—and what happens to the height of its **centre of gravity (CG)**—defines the three states of equilibrium.",
      },
      {
        type: "table",
        caption: "The three states of equilibrium",
        head: ["State", "When slightly displaced, the body…", "Height of CG (and PE)", "Example"],
        rows: [
          ["Stable", "Returns to its original equilibrium position (restoring moment acts)", "CG rises (PE increases)", "Cone resting on its flat base; marble at bottom of a bowl"],
          ["Unstable", "Moves further away / topples (toppling moment acts)", "CG falls (PE decreases)", "Cone balanced on its apex; marble on top of an inverted bowl"],
          ["Neutral", "Remains in equilibrium at its new position (zero net moment)", "CG stays at the same height (PE unchanged)", "Cone lying on its curved side; sphere on a flat horizontal table"],
        ],
      },
      {
        type: "h",
        text: "How to increase stability (toppling condition)",
      },
      {
        type: "p",
        text: "A rigid body resting on a base **topples** the instant the vertical line through its CG falls **outside** the base area. To make a structure (like a racing car, bus, or laboratory stand) more stable:",
      },
      {
        type: "list",
        items: [
          "**Lower the centre of gravity** (heavy engine/batteries placed low down; wide heavy base on retort stands).",
          "**Widen the base area** (wide wheelbase on racing cars; spreading legs on a tripod).",
        ],
      },
      {
        type: "sort",
        prompt: "Classify each object into its state of equilibrium.",
        groups: ["Stable", "Unstable", "Neutral"],
        items: [
          { text: "A uniform sphere resting on a flat horizontal table", group: 2, why: "Rolling it neither raises nor lowers its CG." },
          { text: "A pendulum bob hanging vertically at its lowest point", group: 0, why: "Displacing it raises its CG and gravity pulls it back." },
          { text: "A pencil balanced vertically on its sharpened tip", group: 1, why: "Any tiny tilt lowers its CG and makes it fall." },
          { text: "A heavy-bottomed Bunsen burner standing upright", group: 0, why: "Wide base and low CG create a restoring moment when tilted slightly." },
        ],
      },
    ],
  },
  {
    id: "principle-of-moments-practical",
    title: "Practical: Finding the weight of a body with the principle of moments",
    outcomes: ["PHY-2.4-o10"],
    blocks: [
      {
        type: "p",
        text: "Using a **uniform metre rule**, a **knife-edge pivot**, a **known standard mass `m₀`**, and thread, we can accurately find the **unknown mass `m`** (and weight `mg`) of a body—and even the mass of the metre rule itself!",
      },
      {
        type: "order",
        prompt: "Order the steps for determining an unknown mass m using a metre rule balanced on a knife-edge.",
        steps: [
          "First balance the unloaded metre rule on the knife-edge to locate its centre of gravity G (around the 50.0 cm mark).",
          "Keep the knife-edge fixed at G so the rule's own weight produces zero moment about the pivot.",
          "Hang the known mass m₀ at a fixed distance d₀ on one side, and adjust the unknown mass m on the other side until the rule balances horizontally.",
          "Record distances d₀ and d from G, then repeat for several values of d₀ and d.",
          "Plot d₀ against d (or use m₀ d₀ = m d): the gradient d₀ / d equals m / m₀, giving m.",
        ],
      },
      {
        type: "note",
        tone: "exam",
        text: "Why is keeping the pivot at `G` (the rule's balance point) so important? Because the rule's own weight `W_rule` passes through `G`, giving **zero moment** about `G` and eliminating it from the equation! If the pivot is shifted away from `G` by `x`, you must include `W_rule × x` (which lets you measure `W_rule` too!).",
      },
    ],
  },
];
