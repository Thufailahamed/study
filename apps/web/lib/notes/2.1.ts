import type { Section } from "./types";

export const motion1D2DNotes: Section[] = [
  {
    id: "relative-motion",
    title: "Relative motion in one dimension",
    outcomes: ["PHY-2.1-o1", "PHY-2.1-o2", "PHY-2.1-o3"],
    blocks: [
      {
        type: "p",
        text: "Motion is always observed relative to a **reference frame**. A passenger sitting inside a moving train is at rest relative to the train, yet moving at `80 km h⁻¹` relative to a person standing on the platform. **Relative velocity** lets us describe the velocity of one object as seen by another moving observer.",
      },
      {
        type: "key",
        term: "Relative velocity (v_AB)",
        text: "The velocity of object **A** relative to object **B** (written `v_AB`) is the velocity of **A** as observed from **B**, given by the vector subtraction `v_AB = v_A − v_B`, where `v_A` and `v_B` are velocities measured relative to the same ground (Earth) frame.",
      },
      {
        type: "h",
        text: "Standard notation and sign convention",
      },
      {
        type: "list",
        items: [
          "`v_AG` (or simply `v_A`): velocity of A relative to the ground G.",
          "`v_BG` (or simply `v_B`): velocity of B relative to the ground G.",
          "`v_AB`: velocity of A relative to B (`v_AB = v_AG − v_BG`).",
          "**Reversal rule:** `v_BA = −v_AB` (if A appears to move east at `5 m s⁻¹` relative to B, then B appears to move west at `5 m s⁻¹` relative to A).",
          "**Chain rule:** `v_AC = v_AB + v_BC` (useful when a person walks inside a moving train or boat crosses a flowing river).",
        ],
      },
      {
        type: "table",
        caption: "Relative velocity along parallel paths (1D)",
        head: ["Situation", "Directions", "Formula (taking A's direction as +)", "Physical meaning"],
        rows: [
          ["Same direction", "A → (+v_A), B → (+v_B)", "v_AB = v_A − v_B", "Closing/separating speed is the difference of speeds"],
          ["Opposite directions", "A → (+v_A), B ← (−v_B)", "v_AB = v_A − (−v_B) = v_A + v_B", "Closing/separating speed is the sum of speeds"],
          ["Overtaking / passing", "Length L_A passing L_B", "Total relative distance = L_A + L_B", "Time to completely pass: t = (L_A + L_B) / |v_AB|"],
        ],
      },
      {
        type: "note",
        tone: "exam",
        text: "When two trains of lengths `L₁` and `L₂` pass each other completely (from front-to-front meeting to tail-to-tail clearing), the total relative displacement is `L₁ + L₂`, **not** just `L₁`. Always divide `L₁ + L₂` by `|v_AB|`!",
      },
      {
        type: "think",
        question: "Car A moves east at 25 m s⁻¹ and Car B moves west at 15 m s⁻¹ on parallel lanes. What is (a) the velocity of A relative to B, and (b) the time taken for A (length 4 m) to completely pass B (length 6 m) after their fronts meet?",
        answer: "(a) Taking east as positive: v_A = +25 m s⁻¹, v_B = −15 m s⁻¹. So v_AB = 25 − (−15) = +40 m s⁻¹ (40 m s⁻¹ east). (b) Total relative distance = 4 + 6 = 10 m. Time t = 10 / 40 = 0.25 s.",
      },
      {
        type: "quiz",
        question: "Train P (120 m long) travels north at 20 m s⁻¹. Train Q (80 m long) travels north on a parallel track at 30 m s⁻¹. How long does Train Q take to completely overtake Train P?",
        options: ["4 s", "10 s", "20 s", "40 s"],
        answer: 2,
        why: "Same direction: v_QP = 30 − 20 = 10 m s⁻¹. Total distance to overtake completely = 120 + 80 = 200 m. Time = 200 / 10 = 20 s.",
      },
    ],
  },
  {
    id: "graphs-of-motion",
    title: "Graphs of motion (s–t and v–t)",
    outcomes: ["PHY-2.1-o4", "PHY-2.1-o10", "PHY-2.1-o11"],
    blocks: [
      {
        type: "p",
        text: "Motion graphs turn algebra into geometry. In A/L Physics, almost every multi-stage motion problem (accelerating, cruising, braking, bouncing) becomes effortless once you sketch a **velocity–time (v–t)** graph.",
      },
      {
        type: "table",
        caption: "What gradients and areas represent on motion graphs",
        head: ["Graph", "Gradient (slope)", "Area under curve (between graph and t-axis)", "Zero-line / turning points"],
        rows: [
          ["Displacement–time (s–t)", "Velocity (v = Δs / Δt)", "No physical meaning", "Horizontal line = at rest (v = 0); peak/trough = direction reverses"],
          ["Velocity–time (v–t)", "Acceleration (a = Δv / Δt)", "Displacement (s = ∫ v dt); distance = sum of |areas|", "Crosses t-axis = instantaneous rest (v = 0) & reversal of motion"],
          ["Acceleration–time (a–t)", "Rate of change of acceleration (jerk)", "Change in velocity (Δv = v − u)", "a = 0 means constant velocity (not necessarily at rest!)"],
        ],
      },
      {
        type: "h",
        text: "Reading shapes on s–t and v–t graphs",
      },
      {
        type: "list",
        items: [
          "**Straight horizontal line on s–t:** zero gradient → object is **stationary**.",
          "**Straight sloped line on s–t:** constant gradient → **constant velocity** (positive slope = forward, negative slope = backward).",
          "**Curved s–t (curving upward / steeper):** gradient increasing → **accelerating**; curving flatter → **decelerating**.",
          "**Straight horizontal line on v–t:** zero gradient → **constant velocity** (zero acceleration).",
          "**Straight sloped line on v–t:** constant gradient → **uniform (constant) acceleration**.",
          "**Total distance vs net displacement from v–t:** areas **above** the time axis are positive displacement; areas **below** are negative displacement. Total **displacement** = `A_above − A_below`; total **distance** = `A_above + A_below`.",
        ],
      },
      {
        type: "note",
        tone: "careful",
        text: "Do not confuse **negative velocity** with **deceleration**! An object has **deceleration (retardation)** when acceleration opposes velocity (speed decreases). If both `v` and `a` are negative (e.g. falling downward when upward is +), the object is **speeding up** in the negative direction.",
      },
      {
        type: "sort",
        prompt: "Match each graph feature to its physical meaning.",
        groups: ["s–t graph", "v–t graph"],
        items: [
          { text: "Gradient equals acceleration", group: 1, why: "a = Δv / Δt is the slope of the v–t graph." },
          { text: "Gradient equals velocity", group: 0, why: "v = Δs / Δt is the slope of the s–t graph." },
          { text: "Area under the line equals displacement", group: 1, why: "Displacement s = ∫ v dt is the area between the v–t curve and the t-axis." },
          { text: "A horizontal line means the object is at rest", group: 0, why: "Constant s means zero velocity." },
          { text: "A horizontal line (not on the axis) means constant velocity", group: 1, why: "Constant v means zero acceleration, not zero velocity." },
        ],
      },
      {
        type: "quiz",
        question: "A ball is thrown vertically upward and caught at the same height after 4 s (taking upward as positive). On its v–t graph, what is the area below the time axis from t = 2 s to t = 4 s?",
        options: [
          "Zero, because it returns to the start",
          "Negative, equal in magnitude to the maximum height reached",
          "Positive, equal to twice the maximum height",
          "Undefined, because acceleration is constant",
        ],
        answer: 1,
        why: "From t = 2 s to 4 s the ball falls downward (negative velocity). The area below the axis is negative and equals the downward displacement, whose magnitude is the maximum height.",
      },
    ],
  },
  {
    id: "suvat-derivation-and-1d",
    title: "Equations of motion under constant acceleration",
    outcomes: ["PHY-2.1-o5", "PHY-2.1-o6", "PHY-2.1-o12"],
    blocks: [
      {
        type: "p",
        text: "When acceleration `a` is **constant (uniform)** in a straight line, the `v–t` graph is a **straight line** from `(0, u)` to `(t, v)`. All four kinematic equations (SUVAT equations) follow directly from the **gradient** and **area** of this trapezium.",
      },
      {
        type: "h",
        text: "Deriving the equations of motion from a v–t graph",
      },
      {
        type: "order",
        prompt: "Put the steps to derive the constant-acceleration equations from a v–t graph in order.",
        steps: [
          "Plot a straight-line v–t graph starting at velocity u (t = 0) and ending at velocity v (time t).",
          "Equate acceleration a to the gradient: a = (v − u) / t, giving v = u + at.",
          "Equate displacement s to the area of the trapezium under the line: s = ½(u + v)t.",
          "Substitute v = u + at into s = ½(u + v)t to obtain s = ut + ½at².",
          "Eliminate t = (v − u)/a in s = ½(u + v)t to obtain v² = u² + 2as.",
        ],
      },
      {
        type: "table",
        caption: "The five SUVAT variables and four equations (valid ONLY for constant acceleration)",
        head: ["Equation", "Missing variable", "When to use"],
        rows: [
          ["v = u + at", "s", "Finding final velocity or time without knowing distance"],
          ["s = ½(u + v)t", "a", "Finding displacement using average velocity ½(u + v)"],
          ["s = ut + ½at²", "v", "Finding displacement or time from initial velocity and acceleration"],
          ["v² = u² + 2as", "t", "Connecting speed and distance when time is not given or needed"],
        ],
      },
      {
        type: "note",
        tone: "remember",
        text: "Every SUVAT equation connects **4 of the 5** variables (`s, u, v, a, t`). List the 3 known values (with `+`/`−` signs!), circle the unknown you want, and pick the **one equation missing the 5th variable**.",
      },
      {
        type: "h",
        text: "Three classic 1D applications",
      },
      {
        type: "list",
        items: [
          "**Horizontal straight-line motion:** choose forward as `+`. Braking gives negative `a`.",
          "**Vertical motion under gravity (free fall):** neglecting air resistance, acceleration is `g ≈ 9.8 m s⁻²` (or `10 m s⁻²` if stated) **downward** at every instant—even at the highest point where `v = 0`! Choose one positive direction (e.g. upward `+`, so `a = −g`, or downward `+`, so `a = +g`).",
          "**Frictionless inclined plane (angle θ to horizontal):** the component of gravity along the slope is `mg sin θ`, so the acceleration down the slope is `a = g sin θ` (independent of mass!).",
        ],
      },
      {
        type: "think",
        question: "A stone is thrown vertically upward at 20 m s⁻¹ from the edge of a 25 m high cliff. Taking g = 10 m s⁻², find the time taken to hit the ground at the base of the cliff.",
        answer: "Take upward as positive: u = +20 m s⁻¹, a = −10 m s⁻², and net displacement s = −25 m (ends 25 m below start). Using s = ut + ½at²: −25 = 20t − 5t² → t² − 4t − 5 = 0 → (t − 5)(t + 1) = 0. Since t > 0, t = 5 s.",
      },
      {
        type: "quiz",
        question: "A block slides from rest down a smooth (frictionless) plane inclined at 30° to the horizontal (g = 10 m s⁻²). How far does it travel in 2 s?",
        options: ["5 m", "10 m", "20 m", "40 m"],
        answer: 1,
        why: "Acceleration down the smooth incline is a = g sin 30° = 10 × 0.5 = 5 m s⁻². From rest (u = 0): s = ½at² = ½ × 5 × 2² = 10 m.",
      },
    ],
  },
  {
    id: "projectile-motion",
    title: "Projectile motion under gravity (2D)",
    outcomes: ["PHY-2.1-o7", "PHY-2.1-o8", "PHY-2.1-o9", "PHY-2.1-o12"],
    blocks: [
      {
        type: "p",
        text: "A **projectile** is any object launched into the air and moving under **gravity alone** (air resistance neglected). Because horizontal and vertical motions are **perpendicular**, they are **completely independent** of each other—linked only by the same **time `t`**.",
      },
      {
        type: "key",
        term: "Independence of horizontal and vertical motion",
        text: "For a projectile launched at speed `u` at angle `θ` above the horizontal: **Horizontal:** `u_x = u cos θ`, `a_x = 0` → constant horizontal velocity (`v_x = u cos θ`, `x = (u cos θ)t`). **Vertical:** `u_y = u sin θ`, `a_y = −g` → uniform downward acceleration (`v_y = u sin θ − gt`, `y = (u sin θ)t − ½gt²`).",
      },
      {
        type: "table",
        caption: "Key projectile formulas (level ground launch and landing, upward +)",
        head: ["Quantity", "Derivation idea", "Formula"],
        rows: [
          ["Time to highest point (t_up)", "At peak, v_y = 0", "t_up = (u sin θ) / g"],
          ["Maximum height (H)", "Use v_y² = u_y² − 2gH with v_y = 0", "H = (u² sin² θ) / (2g)"],
          ["Total time of flight (T)", "Level ground: y = 0 at t = T", "T = 2 t_up = (2 u sin θ) / g"],
          ["Horizontal range (R)", "R = u_x × T", "R = (u² sin 2θ) / g"],
          ["Resultant speed at any t", "Pythagoras on v_x and v_y", "v = √(v_x² + v_y²), direction tan α = v_y / v_x"],
        ],
      },
      {
        type: "note",
        tone: "exam",
        text: "Three high-yield facts for MCQs: **(1)** At the highest point, `v_y = 0`, **not** `v = 0`—the speed is `u cos θ` horizontally! **(2)** On level ground, maximum range occurs at `θ = 45°` (`R_max = u²/g`). **(3)** Complementary angles `θ` and `(90° − θ)` give the **same horizontal range** for the same launch speed `u`.",
      },
      {
        type: "h",
        text: "Horizontal projection from a height h",
      },
      {
        type: "p",
        text: "If an object is projected **horizontally** (`θ = 0°`) from a cliff of height `h` with speed `u`: `u_x = u` and `u_y = 0`. The time to reach the ground depends **only on `h`**: `h = ½gt²` → `t = √(2h/g)`. During this time it travels horizontally by `R = u √(2h/g)`. Two balls—one dropped from rest and one thrown horizontally from the same height—hit the ground at the **exact same time**!",
      },
      {
        type: "h",
        text: "Applications of projectiles",
      },
      {
        type: "list",
        items: [
          "**Sports:** long jump, shot put, javelin, basketball, football free kicks (optimising launch angle and speed for maximum range or height).",
          "**Ballistics & rescue:** dropping relief parcels from aircraft (parcel keeps the plane's horizontal velocity, so it must be released *before* reaching the target).",
          "**Water jets & fountains:** parabolic trajectories shaped by `y = x tan θ − (gx²)/(2u² cos² θ)`.",
        ],
      },
      {
        type: "cards",
        prompt: "Test your recall on projectile motion concepts.",
        cards: [
          {
            front: "What is the acceleration of a projectile at the very top of its path?",
            back: "g (9.8 m s⁻²) vertically downward — gravity never turns off!",
          },
          {
            front: "Which angle gives the same range as 30° for the same launch speed on level ground?",
            back: "60° (since 30° + 60° = 90°, and sin 60° = sin 120° in sin 2θ).",
          },
          {
            front: "A relief plane flies horizontally at 50 m s⁻¹ at height 125 m (g = 10 m s⁻²). How far before the target should it drop a parcel?",
            back: "Time to fall: t = √(2×125/10) = 5 s. Horizontal distance: x = 50 × 5 = 250 m before the target.",
          },
        ],
      },
      {
        type: "quiz",
        question: "A ball is kicked at 20 m s⁻¹ at 30° above horizontal ground (g = 10 m s⁻²). What is its speed at the highest point of its trajectory?",
        options: ["0 m s⁻¹", "10 m s⁻¹", "10√3 m s⁻¹", "20 m s⁻¹"],
        answer: 2,
        why: "At the highest point, vertical velocity v_y = 0, so the ball only has its constant horizontal velocity v_x = u cos 30° = 20 × (√3 / 2) = 10√3 m s⁻¹.",
      },
    ],
  },
];
