import type { Section } from "./types";

export const rotationalCircularNotes: Section[] = [
  {
    id: "rotational-kinematics",
    title: "Angular quantities and equations of rotational motion",
    outcomes: ["PHY-2.6-o1", "PHY-2.6-o2", "PHY-2.6-o3", "PHY-2.6-o4", "PHY-2.6-o5", "PHY-2.6-o6"],
    blocks: [
      {
        type: "p",
        text: "When a rigid body rotates about a fixed axis, every particle in the body turns through the **same angle** in the same time, even though particles further from the axis move faster in metres per second. That is why rotational motion uses **angular quantities**.",
      },
      {
        type: "table",
        caption: "Angular quantities, definitions, and SI units",
        head: ["Quantity", "Symbol", "Definition", "SI Unit", "Link to linear (at radius r)"],
        rows: [
          ["Angular displacement", "θ", "Angle swept by a radius line (θ = s / r)", "radian (rad)", "s = r θ"],
          ["Angular velocity", "ω", "Rate of change of angular displacement (ω = Δθ / Δt)", "rad s⁻¹", "v = r ω (tangential speed)"],
          ["Angular acceleration", "α", "Rate of change of angular velocity (α = Δω / Δt)", "rad s⁻²", "a_t = r α (tangential accel.)"],
          ["Period & Frequency", "T, f", "T = time for 1 revolution; f = 1/T = revolutions per second", "s, Hz (s⁻¹)", "ω = 2πf = 2π / T"],
        ],
      },
      {
        type: "key",
        term: "Converting rpm to rad s⁻¹",
        text: "One complete revolution is `2π` radians, and 1 minute is `60 s`. Therefore, a rotation rate of `N` revolutions per minute (**rpm**) equals `ω = (2π N) / 60 rad s⁻¹` (and frequency `f = N / 60 Hz`).",
      },
      {
        type: "h",
        text: "Equations of rotational motion under uniform angular acceleration",
      },
      {
        type: "p",
        text: "Just replace `s → θ`, `u → ω₀`, `v → ω`, and `a → α` in the linear SUVAT equations! For **constant angular acceleration `α`**:",
      },
      {
        type: "list",
        items: [
          "`ω = ω₀ + α t`",
          "`θ = ½ (ω₀ + ω) t`",
          "`θ = ω₀ t + ½ α t²`",
          "`ω² = ω₀² + 2 α θ`",
          "Number of revolutions completed in angle `θ`: `n = θ / (2π)`.",
        ],
      },
      {
        type: "think",
        question: "A flywheel speeds up uniformly from 300 rpm to 900 rpm in 10 s. Find (a) its angular acceleration α, and (b) the number of revolutions made during these 10 s.",
        answer: "(a) ω₀ = 2π(300)/60 = 10π rad s⁻¹; ω = 2π(900)/60 = 30π rad s⁻¹. α = (30π − 10π)/10 = 2π ≈ 6.28 rad s⁻². (b) θ = ½(10π + 30π)(10) = 200π rad. Number of revolutions n = 200π / (2π) = 100 revolutions.",
      },
      {
        type: "quiz",
        question: "A bicycle wheel of radius 0.35 m rotates at 120 rpm without slipping. What is the linear speed of the bicycle?",
        options: ["1.4π m s⁻¹", "2.8π m s⁻¹", "4.2π m s⁻¹", "42π m s⁻¹"],
        answer: 0,
        why: "ω = 2π × 120 / 60 = 4π rad s⁻¹. Linear speed v = rω = 0.35 × 4π = 1.4π m s⁻¹.",
      },
    ],
  },
  {
    id: "moment-of-inertia-and-torque",
    title: "Moment of inertia, torque and rotational dynamics",
    outcomes: ["PHY-2.6-o7", "PHY-2.6-o8", "PHY-2.6-o9", "PHY-2.6-o10", "PHY-2.6-o11", "PHY-2.6-o13", "PHY-2.6-o14"],
    blocks: [
      {
        type: "p",
        text: "In linear motion, **mass `m`** measures how hard it is to accelerate a body. In rotation, how hard it is to spin a body depends not only on its total mass, but also on **how far that mass is placed from the axis of rotation**!",
      },
      {
        type: "key",
        term: "Moment of Inertia (I)",
        text: "**Moment of inertia (`I`)** is the measure of **rotational inertia**—a body's resistance to changes in its rotational motion about a given axis. For a point mass `m` at perpendicular distance `r` from the axis: `I = m r²`. For a rigid body made of particles: `I = Σ mᵢ rᵢ²` (SI unit: `kg m²`).",
      },
      {
        type: "note",
        tone: "remember",
        text: "Moment of inertia `I` depends on **three** things: **(1)** total mass `M`, **(2)** the **position and orientation of the axis** of rotation, and **(3)** the **distribution of mass** relative to that axis (mass further from the axis increases `I` with `r²`!).",
      },
      {
        type: "table",
        caption: "Standard moments of inertia of uniform bodies (mass M)",
        head: ["Body", "Axis of rotation", "Moment of Inertia I"],
        rows: [
          ["Thin uniform ring / hollow cylinder (radius R)", "Through centre, perpendicular to plane (axis of symmetry)", "I = M R²"],
          ["Uniform circular disc / solid cylinder (radius R)", "Through centre, perpendicular to plane (axis of symmetry)", "I = ½ M R²"],
          ["Uniform solid sphere (radius R)", "Any diameter (through centre)", "I = (2/5) M R²"],
          ["Thin uniform rod (length L)", "Through centre, perpendicular to rod", "I = (1/12) M L²"],
          ["Thin uniform rod (length L)", "Through one end, perpendicular to rod", "I = (1/3) M L²"],
        ],
      },
      {
        type: "key",
        term: "Newton's Second Law for Rotation: τ = I α",
        text: "A net **torque `τ`** about an axis produces an angular acceleration `α` given by `τ = I α` (unit of `τ`: `N m`). If `τ > 0` in the direction of `ω`, the body spins faster; if `τ` opposes `ω`, it slows down; if `τ = 0`, `ω` stays constant.",
      },
      {
        type: "h",
        text: "Rotational work, rotational kinetic energy, and the linear–rotational analogy",
      },
      {
        type: "table",
        caption: "Complete analogy between linear and rotational motion",
        head: ["Linear (translational) quantity", "Rotational equivalent", "Formula link"],
        rows: [
          ["Displacement s (m)", "Angular displacement θ (rad)", "s = rθ"],
          ["Velocity v (m s⁻¹)", "Angular velocity ω (rad s⁻¹)", "v = rω"],
          ["Acceleration a (m s⁻²)", "Angular acceleration α (rad s⁻²)", "a_t = rα"],
          ["Mass m (kg)", "Moment of inertia I (kg m²)", "I = Σ mᵢrᵢ²"],
          ["Force F = ma (N)", "Torque τ = Iα (N m)", "τ = F × d"],
          ["Linear momentum p = mv", "Angular momentum L = Iω", "L = r × p"],
          ["Work W = F s", "Rotational work W = τ θ", "Power P = τ ω"],
          ["Translational KE = ½ m v²", "Rotational KE = ½ I ω²", "Rolling KE_total = ½mv² + ½Iω²"],
        ],
      },
      {
        type: "quiz",
        question: "A uniform solid disc and a thin uniform ring have the same mass M and radius R. Both start from rest and roll down the same incline, or are spun by the same torque τ. Which has the LARGER angular acceleration under the same torque τ?",
        options: [
          "The thin ring, because all its mass is at radius R",
          "The solid disc, because its moment of inertia (½MR²) is smaller than the ring's (MR²)",
          "Both have the same angular acceleration because M and R are equal",
          "It depends on the value of g",
        ],
        answer: 1,
        why: "Since α = τ / I, a smaller moment of inertia gives a larger angular acceleration. I_disc = ½MR² < I_ring = MR², so the disc accelerates twice as fast angularly.",
      },
    ],
  },
  {
    id: "angular-momentum-conservation",
    title: "Angular momentum and its conservation",
    outcomes: ["PHY-2.6-o12", "PHY-2.6-o14", "PHY-2.6-o15", "PHY-2.6-o16"],
    blocks: [
      {
        type: "key",
        term: "Angular momentum (L)",
        text: "The angular momentum of a rigid body rotating about a fixed axis with moment of inertia `I` and angular velocity `ω` is `L = I ω` (SI unit: `kg m² s⁻¹` or `N m s`). Just as `F = dp/dt`, net torque equals the rate of change of angular momentum: `τ = dL/dt`.",
      },
      {
        type: "key",
        term: "Principle of Conservation of Angular Momentum",
        text: "If the **net external torque** acting on a system about an axis is **zero** (`Σ τ_ext = 0`), the **total angular momentum** of the system remains **constant**: `I₁ ω₁ = I₂ ω₂`.",
      },
      {
        type: "h",
        text: "Classic examples & classroom activity",
      },
      {
        type: "list",
        items: [
          "**Ice skater / ballet dancer:** Pulling arms and legs close to the spin axis **decreases `I`**, so `ω` **increases** (`I₁ω₁ = I₂ω₂`) and they spin much faster!",
          "**Springboard diver:** Tucking into a tight ball lowers `I` to perform rapid somersaults; extending the body before entering the water increases `I` to slow the spin.",
          "**Activity (rotating stool / turntable):** Sit on a low-friction rotating stool holding two dumbbells with arms outstretched, get spun gently, then pull the dumbbells inward toward your chest—your rotation speed noticeably jumps! Extending your arms again slows you back down.",
          "**Clutch / dropping a disc onto a spinning disc:** Two coaxial discs couple together (`I₁ω₁ = (I₁ + I₂)ω_common`); angular momentum is conserved, though some rotational KE is lost to friction heat.",
        ],
      },
      {
        type: "think",
        question: "An ice skater spins at 2.0 rad s⁻¹ with arms outstretched (I₁ = 4.5 kg m²). She pulls her arms in, reducing her moment of inertia to I₂ = 1.5 kg m². Find her new angular velocity AND check whether her rotational KE stays the same.",
        answer: "By conservation of L: I₁ω₁ = I₂ω₂ → 4.5 × 2.0 = 1.5 × ω₂ → ω₂ = 6.0 rad s⁻¹. Initial KE = ½(4.5)(2²) = 9.0 J. Final KE = ½(1.5)(6²) = 27.0 J! Rotational KE tripled—the extra 18 J came from the chemical work her muscles did pulling her arms inward.",
      },
      {
        type: "quiz",
        question: "A turntable of moment of inertia 0.04 kg m² rotates freely at 10 rad s⁻¹. A stationary ring of moment of inertia 0.01 kg m² is dropped coaxially onto it. What is their common angular velocity?",
        options: ["2.5 rad s⁻¹", "8.0 rad s⁻¹", "10.0 rad s⁻¹", "12.5 rad s⁻¹"],
        answer: 1,
        why: "No external torque acts on the turntable+ring system: I₁ω₁ = (I₁ + I₂)ω → 0.04 × 10 = (0.04 + 0.01)ω → ω = 0.40 / 0.05 = 8.0 rad s⁻¹.",
      },
    ],
  },
  {
    id: "uniform-circular-motion",
    title: "Uniform circular motion in a horizontal plane",
    outcomes: ["PHY-2.6-o17", "PHY-2.6-o18", "PHY-2.6-o19", "PHY-2.6-o20"],
    blocks: [
      {
        type: "p",
        text: "An object moving in a circle of radius `r` at **constant speed `v`** is **accelerating**! Why? Because **velocity is a vector**, and its **direction** is continuously turning toward the centre of the circle.",
      },
      {
        type: "key",
        term: "Centripetal acceleration (a_c) and Centripetal force (F_c)",
        text: "For uniform circular motion of speed `v` (`= rω`) in a circle of radius `r`: **Centripetal acceleration:** `a_c = v² / r = r ω² = v ω`, directed **radially inward** toward the centre. **Centripetal force:** `F_c = m a_c = m v² / r = m r ω²`, also directed **toward the centre**.",
      },
      {
        type: "note",
        tone: "careful",
        text: "**Centripetal force is NOT a new type of force!** It is the **net inward force** provided by real forces already acting on the body. Never draw an extra arrow labelled \"centripetal force\" on a free-body diagram—instead, identify *which* real force(s) provide `mv²/r`!",
      },
      {
        type: "table",
        caption: "Real forces that provide the centripetal force in horizontal circular motion",
        head: ["Physical situation", "What provides F_c = mv²/r?", "Key equation"],
        rows: [
          ["Stone whirled on a horizontal string", "Horizontal component of string tension T", "T = mv² / r (flat) or T sin θ = mv² / r (conical pendulum)"],
          ["Car turning on a FLAT rough road", "Static friction f_s toward the centre", "f_s = mv² / r ≤ μ_s mg → v_max = √(μ_s r g)"],
          ["Car turning on a BANKED frictionless track (angle θ)", "Horizontal component of normal reaction N", "N sin θ = mv² / r and N cos θ = mg → tan θ = v² / (rg)"],
          ["Conical pendulum (length L, angle θ to vertical)", "Horizontal component of tension T sin θ", "T cos θ = mg and T sin θ = mrω² (with r = L sin θ)"],
          ["Planet / satellite in circular orbit", "Gravitational attraction", "GMm / r² = mv² / r"],
        ],
      },
      {
        type: "think",
        question: "A 0.5 kg mass on a 1.0 m string moves as a conical pendulum at an angle of 37° to the vertical (sin 37° = 0.6, cos 37° = 0.8, g = 10 m s⁻²). Find the tension T and the speed v of the mass.",
        answer: "Vertical balance: T cos 37° = mg → 0.8 T = 5 → T = 6.25 N. Radius r = L sin 37° = 0.6 m. Horizontal centripetal force: T sin 37° = mv²/r → 6.25(0.6) = 0.5 v² / 0.6 → 3.75 = (0.5/0.6) v² → v² = 4.5 → v ≈ 2.12 m s⁻¹.",
      },
      {
        type: "quiz",
        question: "A car travels around a flat circular curve of radius 40 m. If the coefficient of static friction between tyres and road is 0.40 (g = 10 m s⁻²), what is the maximum safe speed without skidding?",
        options: ["4 m s⁻¹", "4√10 m s⁻¹", "16 m s⁻¹", "40 m s⁻¹"],
        answer: 1,
        why: "Max friction f_max = μ_s mg provides mv²/r → v_max = √(μ_s r g) = √(0.40 × 40 × 10) = √160 = 4√10 ≈ 12.6 m s⁻¹.",
      },
    ],
  },
];
