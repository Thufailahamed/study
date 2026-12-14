import type { Section } from "./types";

export const measurementAccuracy: Section[] = [
  {
    id: "importance-and-selection",
    title: "Measuring instruments, least count and range",
    outcomes: ["PHY-1.4-o1", "PHY-1.4-o2", "PHY-1.4-o3"],
    blocks: [
      {
        type: "p",
        text: "Physics is an experimental science: theories are tested by comparing predicted values against measured numbers. Accurate measurement also underpins daily life—trade, medicine (drug dosing, blood pressure), engineering tolerances, and construction.",
      },
      {
        type: "key",
        term: "Least count and range",
        text: "The **least count (LC)** is the smallest value an instrument can measure reliably on its scale. The **range** is the span from the minimum to the maximum value the instrument can measure.",
      },
      {
        type: "h",
        text: "Laboratory measuring instruments at a glance",
      },
      {
        type: "table",
        caption: "Standard A/L Physics measuring instruments, their range, and least count",
        head: ["Instrument", "Typical range", "Least count (LC)", "Best suited for"],
        rows: [
          ["Metre ruler", "0 – 100 cm", "1 mm (0.1 cm)", "Lengths > 10 cm (e.g. pendulum string, bench distances)"],
          ["Vernier calipers", "0 – 15 cm", "0.1 mm (0.01 cm) or 0.05 mm", "Diameters, depths, internal widths (1 cm – 10 cm)"],
          ["Micrometer screw gauge", "0 – 25 mm", "0.01 mm (0.001 cm)", "Thin wires, coin thickness, sphere diameters (< 2.5 cm)"],
          ["Spherometer", "± 10 mm", "0.01 mm (or 0.005 mm)", "Curvature (sagitta h) of spherical mirrors/lenses, thin plates"],
          ["Travelling microscope", "0 – 15 cm", "0.01 mm (0.001 cm)", "Soft/fragile objects (rubber tube, capillary bore, meniscus)"],
          ["Triple / Four-beam balance", "0 – 610 g / 311 g", "0.1 g / 0.01 g", "Laboratory masses without power supply"],
          ["Electronic balance", "0 – 500 g (varies)", "0.01 g or 0.001 g", "Fast, high-precision mass readings with tare"],
          ["Stop clock / Stopwatch / Digital", "0 – 60 min+", "1 s / 0.1 s / 0.01 s", "Time intervals (use ≥ 20 oscillations for short periods)"],
          ["Digital multimeter", "mV–600 V, μA–10 A, Ω–MΩ", "Depends on selected range", "DC/AC voltage, current, and resistance"],
        ],
      },
      {
        type: "h",
        text: "How to choose the right instrument",
      },
      {
        type: "list",
        items: [
          "**Check the range**: the quantity must fit comfortably within the instrument's maximum capacity.",
          "**Apply the 1% rule**: choose an instrument whose least count gives a **fractional error ≤ 1%** (i.e. `LC / reading ≤ 0.01`, or `reading ≥ 100 × LC`). For example, a metre ruler (`LC = 1 mm`) is great for `25 cm` (`0.4%`), but terrible for `2 mm` (`50%`)—use a micrometer (`LC = 0.01 mm`, `0.5%`) instead.",
          "**Do not deform the object**: never clamp a soft rubber tube or thin glass capillary with steel Vernier jaws—use a **non-contact optical instrument** (travelling microscope).",
        ],
      },
      {
        type: "sort",
        prompt: "Choose the most suitable instrument for each measurement.",
        groups: ["Metre ruler", "Vernier calipers", "Micrometer screw gauge", "Travelling microscope"],
        items: [
          { text: "Length of a 1.2 m pendulum string", group: 0, why: "Longer than 15 cm; metre ruler gives < 0.1% error." },
          { text: "Depth of a 4.5 cm test tube", group: 1, why: "Depth probe of a Vernier caliper measures internal depth to 0.01 cm." },
          { text: "Diameter of a 0.45 mm copper wire", group: 2, why: "Micrometer (LC 0.01 mm) gives ~2% precision; Vernier would give > 20% error." },
          { text: "Internal diameter of a soft rubber tube", group: 3, why: "Jaws would squash soft rubber; travelling microscope measures optically without contact." },
          { text: "Internal diameter of a 2.4 cm metal pipe", group: 1, why: "Internal jaws of a Vernier caliper fit rigid pipes cleanly." },
          { text: "Thickness of a 1.8 mm coin", group: 2, why: "Micrometer gives 0.01 mm resolution (~0.5% error)." },
        ],
      },
      {
        type: "quiz",
        question: "A student needs to measure the diameter of a rigid metal cylinder of about 2.0 cm so that the percentage error in a single reading is at most 0.5%. Which instrument is best?",
        options: [
          "Metre ruler (LC = 0.1 cm)",
          "Vernier caliper (LC = 0.01 cm)",
          "Micrometer screw gauge (LC = 0.001 cm)",
          "Spherometer (LC = 0.001 cm)",
        ],
        answer: 1,
        why: "For 2.0 cm, a Vernier caliper gives (0.01 / 2.0) × 100% = 0.5%, and its range easily covers 2.0 cm. A metre ruler gives 5% error, while a micrometer is slower and less convenient for 20 mm if a Vernier already meets 0.5%.",
      },
    ],
  },
  {
    id: "vernier-and-travelling-microscope",
    title: "Vernier principle, calipers and travelling microscope",
    outcomes: ["PHY-1.4-o4", "PHY-1.4-o5"],
    blocks: [
      {
        type: "p",
        text: "A metre ruler has 1 mm divisions. To read fractions of a millimetre accurately without guessing, Pierre Vernier placed a short sliding **Vernier scale** alongside the **main scale**.",
      },
      {
        type: "key",
        term: "The Vernier Principle",
        text: "When **n** divisions on the Vernier scale equal **(n − 1)** main scale divisions (MSD), each Vernier division is slightly shorter than a main scale division. The difference is the **least count**: **LC = 1 MSD − 1 VSD = (1 MSD) / n**.",
      },
      {
        type: "p",
        text: "For a standard caliper: `1 MSD = 1 mm = 0.1 cm`, and `10 VSD = 9 MSD`, so `1 VSD = 0.9 mm` and **LC = 1.0 − 0.9 = 0.1 mm = 0.01 cm**. If `20 VSD = 19 MSD` (or `50 VSD = 49 MSD`), then **LC = 1 mm / 20 = 0.05 mm (0.005 cm)** or **0.02 mm (0.002 cm)**.",
      },
      {
        type: "h",
        text: "Reading a Vernier caliper & handling zero error",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "**Check zero error** with the jaws gently closed. If the Vernier `0` is to the **right** of the main scale `0`, the zero error is **positive (+)**; if to the **left**, it is **negative (−)**.",
          "**Read MSR**: note the main scale mark **just to the left** of the Vernier `0`.",
          "**Read VSR**: find the Vernier mark `v` that aligns most closely with any main scale mark; `VSR = v × LC`.",
          "**Calculate**: `Observed = MSR + VSR`, and **`Corrected = Observed − Zero error`** (subtracting a negative zero error *adds* its magnitude).",
        ],
      },
      {
        type: "note",
        tone: "careful",
        text: "To read a **negative zero error** (Vernier `0` is to the left of main `0`): find which Vernier mark `v` aligns, then **subtract from n**: `Zero error = −(n − v) × LC`. Never read `−v × LC` directly!",
      },
      {
        type: "vernier",
        prompt: "Slide the jaws, switch between 10-division and 20-division Vernier scales, and practise reading with positive and negative zero errors.",
      },
      {
        type: "h",
        text: "The travelling microscope",
      },
      {
        type: "p",
        text: "A **travelling microscope** is a low-power microscope mounted on a precision horizontal/vertical carriage fitted with a **Vernier scale**. Typically `1 MSD = 0.5 mm` and `50 VSD = 49 MSD`, giving **LC = 0.5 mm / 50 = 0.01 mm (0.001 cm)**.",
      },
      {
        type: "list",
        items: [
          "**No-parallax focusing**: focus the eyepiece on the cross-wires first, then move the microscope body until the object's image is sharp and shows **no relative shift** against the cross-wires when you move your eye slightly.",
          "**Avoid backlash error**: wear in the screw threads causes slack when you reverse direction. Always approach every reading by turning the fine-adjustment screw in the **same direction**.",
        ],
      },
      {
        type: "quiz",
        question: "In a Vernier caliper, 1 main scale division is 0.5 mm and 25 Vernier divisions equal 24 main scale divisions. What is its least count?",
        options: ["0.002 cm", "0.005 cm", "0.010 cm", "0.020 cm"],
        answer: 0,
        why: "LC = 1 MSD / n = 0.5 mm / 25 = 0.02 mm = 0.002 cm.",
      },
    ],
  },
  {
    id: "micrometer-and-spherometer",
    title: "Micrometer principle, screw gauge and spherometer",
    outcomes: ["PHY-1.4-o4", "PHY-1.4-o5"],
    blocks: [
      {
        type: "p",
        text: "To measure down to **0.01 mm** (`10 μm`), we convert tiny linear advances into easily visible rotations using a precision screw.",
      },
      {
        type: "key",
        term: "The Micrometer (Screw) Principle",
        text: "**Pitch** is the linear distance moved by the screw in **one complete rotation**. If the circular thimble scale has **N** equal divisions, then **Least Count = Pitch / N**.",
      },
      {
        type: "p",
        text: "A standard micrometer screw gauge has a **pitch of 0.5 mm** (two full turns advance `1.0 mm`) and **50 divisions** on the thimble, giving **LC = 0.5 mm / 50 = 0.01 mm**.",
      },
      {
        type: "h",
        text: "Using the micrometer screw gauge",
      },
      {
        type: "list",
        items: [
          "**Always use the ratchet knob** when closing onto an object—stop at 2–3 clicks so constant gentle torque is applied without squashing soft wires or straining the threads.",
          "**Zero error**: close the anvil and spindle gently with the ratchet. If the thimble `0` is **below** the datum line, the zero error is **positive (+)**; if **above** the datum line, it is **negative (−)**.",
          "**Reading**: `Observed = Sleeve reading (0.5 mm steps) + (Thimble division × 0.01 mm)`, then `Corrected = Observed − Zero error`.",
        ],
      },
      {
        type: "micrometer",
        prompt: "Turn the micrometer thimble, test positive/negative zero errors, and verify your readings.",
      },
      {
        type: "h",
        text: "The spherometer",
      },
      {
        type: "p",
        text: "A **spherometer** uses the same screw principle to measure the height (**sagitta h**) of a spherical cap—such as a convex or concave mirror or lens—resting on three outer legs that form an equilateral triangle of side **a**.",
      },
      {
        type: "list",
        items: [
          "**Least count**: typically `Pitch = 0.5 mm` or `1.0 mm` with `100` circular divisions on the disc (`LC = 0.005 mm` or `0.01 mm`).",
          "**Exact contact check**: place the spherometer on a flat glass plate and turn the central screw until it *just* touches—any further turn makes the spherometer rock or spin easily on the central leg. Record the flat-plate reading `h₀`.",
          "**Curved surface reading**: repeat on the curved mirror/lens to get `h₁`, so `h = |h₁ − h₀|`.",
          "**Radius of curvature formula**: **R = a² / (6h) + h / 2**, where `a` is the mean distance between the three outer legs (measured by pressing the legs onto paper to leave pinpricks and measuring the triangle sides).",
        ],
      },
      {
        type: "quiz",
        question: "A micrometer screw gauge has a negative zero error of −0.03 mm. When measuring a wire, the sleeve shows 2.5 mm and the 34th thimble division aligns with the datum line. What is the true diameter?",
        options: ["2.81 mm", "2.84 mm", "2.87 mm", "3.17 mm"],
        answer: 2,
        why: "Observed = 2.5 + 34 × 0.01 = 2.84 mm. Corrected = Observed − Zero error = 2.84 − (−0.03) = 2.87 mm.",
      },
    ],
  },
  {
    id: "balances-timers-multimeter",
    title: "Balances, timers and the digital multimeter",
    outcomes: ["PHY-1.4-o5"],
    blocks: [
      {
        type: "p",
        text: "Beyond length instruments, A/L practicals rely on accurate measurements of **mass**, **time**, and **electrical quantities**.",
      },
      {
        type: "table",
        caption: "Proper operating procedure for balances, timers, and multimeters",
        head: ["Instrument", "Key resolution", "Essential operating rules"],
        rows: [
          ["Triple-beam balance", "0.1 g", "Check zero with all riders at 0; place largest rider first, then middle, then fine front beam until pointer balances at 0."],
          ["Four-beam balance", "0.01 g", "Same rider-balancing method with an extra 0.01 g beam; keep away from air draughts."],
          ["Electronic balance", "0.01 g / 0.001 g", "Level using spirit bubble, press **Tare/Zero** with empty container on pan, wait for stable indicator."],
          ["Stop clock / Stopwatch / Digital", "1 s / 0.1 s / 0.01 s", "Human reaction time (~0.2 s) is much larger than 0.01 s! Always time **N ≥ 20 oscillations** and divide by N."],
          ["Digital multimeter (DMM)", "Range-dependent", "**Voltage**: connect in **parallel**. **Current**: break circuit & connect in **series** (start on 10 A / highest range). **Resistance**: **disconnect power** and isolate component first."],
        ],
      },
      {
        type: "cards",
        prompt: "Test yourself on laboratory best practices for mass, time, and electrical measurements.",
        cards: [
          {
            front: "Why is a digital stopwatch (LC 0.01 s) still inaccurate for timing a single 0.8 s drop?",
            back: "Human reaction time (~0.2 s at start and stop) causes a random error ~25–50% of 0.8 s regardless of the 0.01 s display.",
          },
          {
            front: "What happens if you measure resistance with a multimeter while the circuit power is ON?",
            back: "External circuit currents and voltages corrupt the multimeter's internal test current—giving wrong readings or blowing the fuse.",
          },
          {
            front: "Why should you start on the highest current/voltage range on a multimeter?",
            back: "To prevent overloading the meter or blowing its internal protection fuse if the unknown value is larger than expected.",
          },
          {
            front: "What does the 'Tare' button do on an electronic balance?",
            back: "It resets the display to 0.00 g with a beaker or weighing boat on the pan so you read the net mass of the added substance directly.",
          },
        ],
      },
      {
        type: "quiz",
        question: "A student measures the period T of a pendulum (~1.5 s) using a digital stopwatch (LC = 0.01 s). What is the most effective way to reduce the timing error?",
        options: [
          "Repeat a single swing 2 times and round to 2 decimal places",
          "Time 20 consecutive oscillations from the centre (mean) position and divide by 20",
          "Start timing from the extreme turning point of a single swing",
          "Use a heavier bob",
        ],
        answer: 1,
        why: "Timing 20 oscillations divides the ~0.2 s human reaction-time error across 20 periods (0.01 s per period), and timing past the equilibrium position (fiducial mark) is sharpest because the bob moves fastest there.",
      },
    ],
  },
  {
    id: "errors-systematic-random",
    title: "Accuracy, precision, systematic and random errors",
    outcomes: ["PHY-1.4-o6"],
    blocks: [
      {
        type: "p",
        text: "Every measurement has an unavoidable **uncertainty (error)**. Understanding the *type* of error tells you whether repeating the reading will help—or whether you must fix the instrument or method.",
      },
      {
        type: "key",
        term: "Accuracy vs Precision",
        text: "**Accuracy** is how close a measured value is to the **true value**. **Precision** is how closely repeated measurements agree with **each other** (and how fine the instrument's least count is). Readings can be precise yet inaccurate if a systematic error is present!",
      },
      {
        type: "table",
        caption: "Comparing Systematic Errors and Random Errors",
        head: ["Feature", "Systematic error", "Random error"],
        rows: [
          ["Direction", "Consistent bias—always too high OR always too low", "Unpredictable—fluctuates above and below the true value"],
          ["Effect on results", "Reduces **accuracy**; shifts a graph away from the origin (non-zero intercept)", "Reduces **precision**; scatters points on both sides of the best-fit line"],
          ["Common causes", "Zero error, faulty calibration, constant heat loss, fixed-angle parallax, backlash", "Human reaction time, estimating between ticks, draughts, voltage fluctuations"],
          ["Does repeating & averaging help?", "**NO**—averaging biased readings preserves the exact same bias", "**YES**—random positive and negative deviations tend to cancel out"],
          ["How to minimise", "Check & subtract zero error, recalibrate, use a graph's gradient instead of a single ratio", "Repeat readings and take the mean, plot a line of best fit, time multiple oscillations"],
        ],
      },
      {
        type: "sort",
        prompt: "Classify each error source as Systematic or Random.",
        groups: ["Systematic error", "Random error"],
        items: [
          { text: "A Vernier caliper reads +0.02 cm when its jaws are closed", group: 0, why: "Zero error shifts every reading by +0.02 cm." },
          { text: "Slight variations in your reaction time when starting and stopping a stopwatch", group: 1, why: "Sometimes you press slightly early, sometimes slightly late." },
          { text: "Measuring from the worn 0 cm end of a wooden ruler", group: 0, why: "Every reading is shifted by the same missing length." },
          { text: "Fluctuations in room air currents while weighing on a sensitive 0.001 g balance", group: 1, why: "Air draughts push the pan unpredictably up and down." },
          { text: "A thermometer's scale was printed 1.5 °C too high at the factory", group: 0, why: "Calibration offset biases all temperatures upward." },
          { text: "Estimating the last digit between two millimetre marks on a ruler", group: 1, why: "Visual estimation varies slightly from trial to trial." },
        ],
      },
      {
        type: "quiz",
        question: "A student plots extension e against load F for a spring and gets a straight line with the expected slope, but it passes through (0, 0.4 cm) instead of (0, 0). What is the most likely cause?",
        options: [
          "Random errors in reading the ruler",
          "A systematic zero error in the ruler or pointer reading",
          "The spring exceeded its elastic limit",
          "Repeating too few readings",
        ],
        answer: 1,
        why: "A straight line with the correct gradient but a constant vertical offset is the classic signature of a systematic zero error.",
      },
    ],
  },
  {
    id: "fractional-and-percentage-error",
    title: "Fractional error, percentage error and propagation",
    outcomes: ["PHY-1.4-o7", "PHY-1.4-o8"],
    blocks: [
      {
        type: "p",
        text: "Knowing that a ruler has a `1 mm` error is not enough by itself: `1 mm` out of `5 mm` is huge (`20%`), whereas `1 mm` out of `1.0 m` is tiny (`0.1%`). **Fractional** and **percentage** errors put every measurement's uncertainty on a fair, comparable scale.",
      },
      {
        type: "key",
        term: "Error definitions (for a reading x with uncertainty Δx)",
        text: "**Absolute error** = Δx (typically the instrument's least count for a single reading). **Fractional error** = **Δx / x**. **Percentage error** = **(Δx / x) × 100%**.",
      },
      {
        type: "h",
        text: "Why we calculate fractional and percentage errors",
      },
      {
        type: "list",
        items: [
          "**Compare measurement quality** across different quantities and scales (e.g. comparing `2.0 ± 0.1 s` = `5%` against `50.0 ± 0.5 cm` = `1%`).",
          "**Select suitable instruments** using the `≤ 1%` rule before starting an experiment.",
          "**Identify the dominant error source** in a calculated result so you know which measurement to improve first.",
        ],
      },
      {
        type: "h",
        text: "Combining errors in calculations (Error Propagation)",
      },
      {
        type: "table",
        caption: "Rules for maximum possible error in calculated quantities",
        head: ["Formula", "Rule", "Example"],
        rows: [
          ["Z = A + B  or  Z = A − B", "Add **absolute** errors: ΔZ = ΔA + ΔB", "x₂ − x₁: errors add even when subtracting readings!"],
          ["Z = A × B  or  Z = A / B", "Add **fractional** (or %) errors: ΔZ/Z = ΔA/A + ΔB/B", "ρ = m/V → %Δρ = %Δm + %ΔV"],
          ["Z = k Aᵖ Bᑫ / Cʳ", "Multiply each fractional error by its **power**: ΔZ/Z = p(ΔA/A) + q(ΔB/B) + r(ΔC/C)", "V = πr²l → %ΔV = 2(%Δr) + %Δl"],
        ],
      },
      {
        type: "note",
        tone: "careful",
        text: "When you **subtract** two readings (such as `h = h₁ − h₀` in a spherometer or `d = x₂ − x₁` on a travelling microscope), the **absolute errors still ADD**: `Δh = Δh₁ + Δh₀ = 2 × LC`!",
      },
      {
        type: "think",
        question: "The density of a wire is calculated using ρ = 4m / (π d² l). Which measurement—mass m, diameter d, or length l—needs the highest percentage precision, and why?",
        answer: "Diameter d! Because d is squared in the formula, its percentage error is doubled in the final result: %Δρ = %Δm + 2(%Δd) + %Δl. Even a 1% error in d contributes 2% error to ρ—which is why we measure d with a micrometer screw gauge.",
      },
      {
        type: "quiz",
        question: "A cylinder has measured diameter d = 2.00 ± 0.02 cm and length l = 5.00 ± 0.05 cm. What is the maximum percentage error in its calculated volume V = (π/4) d² l?",
        options: ["1%", "2%", "3%", "4%"],
        answer: 2,
        why: "%Δd = (0.02 / 2.00) × 100% = 1%. %Δl = (0.05 / 5.00) × 100% = 1%. Since V ∝ d² l, %ΔV = 2(%Δd) + %Δl = 2(1%) + 1% = 3%.",
      },
    ],
  },
  {
    id: "practicals-vernier-micrometer-spherometer",
    title: "Practicals: Vernier caliper, micrometer and spherometer",
    outcomes: ["PHY-1.4-o9", "PHY-1.4-o10", "PHY-1.4-o11"],
    blocks: [
      {
        type: "h",
        text: "Practical 1: Hollow cylinder using a Vernier caliper",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "**Check zero error** of the Vernier caliper with jaws gently closed.",
          "**External diameter (dₑₓₜ)**: grip the cylinder gently between the **external jaws** at 3–4 positions/orientations along its length, take the mean, apply zero-error correction, and divide by 2 for `rₑₓₜ`.",
          "**Internal diameter (dᵢₙₜ)**: insert the **internal jaws** inside the hollow bore, expand gently until they touch opposite walls, rotate slightly to find the true maximum diameter, repeat at 3 orientations, correct for zero error, and divide by 2 for `rᵢₙₜ`.",
          "**Internal depth (h)**: rest the flat end of the main scale squarely on the cylinder rim and slide the **depth probe** down until it touches the inside bottom; repeat at 3 points around the rim.",
          "**Wall thickness & volume**: `t = rₑₓₜ − rᵢₙₜ`, and material volume `V = π (rₑₓₜ² − rᵢₙₜ²) h`.",
        ],
      },
      {
        type: "h",
        text: "Practical 2: Diameter and thickness of a coin using a micrometer",
      },
      {
        type: "list",
        items: [
          "**Check zero error** using the ratchet knob.",
          "**Thickness (t)**: measure at 4–5 different points across the face of the coin (avoiding raised patterns if measuring the rim, or sampling evenly across the face) using the **ratchet**; find the mean and subtract zero error.",
          "**Diameter (d)**: measure across two **perpendicular diameters** (and at two angles) to check circularity, take the mean, and apply zero-error correction.",
          "**Note**: if the coin is larger than 25 mm, a 0–25 mm micrometer cannot fit it—select a Vernier caliper instead!",
        ],
      },
      {
        type: "h",
        text: "Practical 3: Radius of curvature of a mirror or lens using a spherometer",
      },
      {
        type: "order",
        prompt: "Put the steps for finding the radius of curvature R of a curved mirror with a spherometer in the correct order.",
        steps: [
          "Place the spherometer on a flat glass plate and turn the central screw until it just touches without rocking; record h₀",
          "Place the spherometer on the curved mirror and adjust the central screw until all four points just touch; record h₁",
          "Calculate the sagitta h = |h₁ − h₀|",
          "Press the three outer legs lightly onto paper to mark their positions and measure the three sides of the triangle to find mean a",
          "Calculate the radius of curvature using R = a²/(6h) + h/2",
        ],
      },
      {
        type: "note",
        tone: "exam",
        text: "In the spherometer practical, always check whether the central leg has crossed the `0` mark between `h₀` and `h₁` (on a concave vs convex surface). Also remember `a` is squared in `a²/(6h)`, so measure `a` carefully!",
      },
      {
        type: "quiz",
        question: "In a spherometer experiment on a concave lens, the mean leg separation is a = 3.0 cm and the measured sagitta is h = 0.15 cm. What is the radius of curvature R?",
        options: ["5.08 cm", "10.08 cm", "15.08 cm", "30.08 cm"],
        answer: 1,
        why: "R = a²/(6h) + h/2 = (3.0)² / (6 × 0.15) + 0.15 / 2 = 9.0 / 0.90 + 0.075 = 10.0 + 0.075 = 10.08 cm.",
      },
    ],
  },
  {
    id: "practicals-microscope-and-density",
    title: "Practicals: Travelling microscope and density of a regular object",
    outcomes: ["PHY-1.4-o12", "PHY-1.4-o13"],
    blocks: [
      {
        type: "h",
        text: "Practical 4: Internal & external radius of a rubber tube (travelling microscope)",
      },
      {
        type: "p",
        text: "Why not use a Vernier caliper on a rubber tube? Because **rubber is soft and compressible**—the metal jaws squeeze it and give an underestimate for the outer diameter and an overestimate for the inner diameter. A **travelling microscope** measures optically with zero contact force.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Cut a **clean, flat cross-section** of the rubber tube and mount it vertically facing the objective lens.",
          "Focus the eyepiece on the cross-wires, then focus the microscope on the cut end of the tube without parallax.",
          "**Horizontal traverse** (always moving the screw in **one direction only** to avoid backlash): align the vertical cross-wire tangentially with the left outer edge (`x₁`), left inner edge (`x₂`), right inner edge (`x₃`), and right outer edge (`x₄`).",
          "**Vertical traverse** (moving in one direction): align the horizontal cross-wire with the four edges (`y₁, y₂, y₃, y₄`) in case the tube is slightly oval.",
          "Compute mean internal diameter `dᵢₙₜ = ½[(x₃ − x₂) + (y₃ − y₂)]` and mean external diameter `dₑₓₜ = ½[(x₄ − x₁) + (y₄ − y₁)]`, then halve to get `rᵢₙₜ` and `rₑₓₜ`.",
        ],
      },
      {
        type: "h",
        text: "Practical 5: Density of a regular object, choosing suitable instruments",
      },
      {
        type: "p",
        text: "To find the density **ρ = m / V** of a regular solid (such as a metal cylinder, rectangular block, or sphere), you must **justify your choice of instrument** for every measurement so that no single dimension introduces a large percentage error.",
      },
      {
        type: "table",
        caption: "Instrument selection and error analysis for density ρ = m / V",
        head: ["Object shape", "Volume formula", "Instrument choices (example)", "Percentage error formula"],
        rows: [
          ["Solid cylinder", "V = π d² l / 4", "m: electronic balance; d: micrometer (if < 25 mm) or Vernier; l: Vernier or ruler", "%Δρ = %Δm + 2(%Δd) + %Δl"],
          ["Rectangular block", "V = l × b × h", "m: triple/electronic balance; l, b: Vernier; thin h: micrometer", "%Δρ = %Δm + %Δl + %Δb + %Δh"],
          ["Solid sphere", "V = π d³ / 6", "m: electronic balance; d: micrometer or Vernier (3 perpendicular axes)", "%Δρ = %Δm + 3(%Δd)"],
        ],
      },
      {
        type: "think",
        question: "Why is it especially critical to measure the diameter d of a sphere with the highest possible precision when finding its density?",
        answer: "Because V = (π/6) d³, the diameter is cubed! Any percentage error in d is multiplied by 3 in %Δρ = %Δm + 3(%Δd). A 1% error in diameter causes a 3% error in density.",
      },
      {
        type: "quiz",
        question: "When measuring the four edges x₁, x₂, x₃, x₄ of a rubber tube cross-section with a travelling microscope, why must you never turn the fine-adjustment screw backwards if you overshoot an edge?",
        options: [
          "It changes the magnification of the objective lens",
          "It introduces backlash error from slack in the screw threads",
          "It alters the least count of the Vernier scale",
          "It causes parallax error in the eyepiece",
        ],
        answer: 1,
        why: "Reversing the screw direction introduces backlash (thread play), so the carriage does not move immediately when the drum turns. Always back up well past the mark and approach from the same direction.",
      },
    ],
  },
];
