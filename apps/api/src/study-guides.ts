import { createRoute, z } from "@hono/zod-openapi";
import { type Api, response } from "./http";

/**
 * Practical exam guides (Physics, Chemistry, Biology), formula sheets,
 * one-page revision notes, and diagram banks.
 */

export const PRACTICAL_GUIDES = [
  {
    id: "prac-phy-vernier",
    subject: "physics",
    title: "Vernier Caliper, Micrometer Screw Gauge & Travelling Microscope",
    apparatus: ["Vernier caliper (LC 0.05 mm / 0.1 mm)", "Micrometer screw gauge (LC 0.01 mm)", "Travelling microscope", "Test object / capillary tube"],
    precautions: [
      "Check and record zero error (positive or negative) before taking readings.",
      "Use the ratchet knob on the micrometer to avoid over-tightening and deforming soft specimens.",
      "Take readings at two perpendicular diameters to check for non-uniformity.",
    ],
    vivaHints: [
      "Least count = 1 MSD − 1 VSD (or Pitch / Number of circular scale divisions).",
      "Percentage error decreases when measuring larger dimensions with the same instrument.",
    ],
  },
  {
    id: "prac-phy-resonance",
    subject: "physics",
    title: "Resonance Tube — Speed of Sound & End Correction",
    apparatus: ["Resonance tube with water reservoir", "Set of tuning forks (known frequencies)", "Rubber pad", "Metre ruler"],
    precautions: [
      "Strike the tuning fork gently on the rubber pad, never on a hard table.",
      "Hold the vibrating prongs horizontally just above the open end without touching the tube.",
      "Locate both first (l1) and second (l2) resonance lengths to eliminate end correction (e).",
    ],
    vivaHints: [
      "v = 2 f (l2 − l1); end correction e = (l2 − 3 l1) / 2 ≈ 0.3 d.",
      "Speed of sound increases with temperature (v ∝ √T) and humidity.",
    ],
  },
  {
    id: "prac-chem-titration",
    subject: "chemistry",
    title: "Redox & Acid-Base Titrations (KMnO4 / Na2S2O3 / NaOH)",
    apparatus: ["50 mL burette (0.05 mL precision)", "25.0 mL pipette", "Conical flask", "White tile"],
    precautions: [
      "Rinse the burette with the titrant and the pipette with the analyte solution; never rinse the conical flask with analyte.",
      "Remove air bubbles from the burette nozzle before recording the initial reading.",
      "Read the upper meniscus for deeply coloured KMnO4 solutions and lower meniscus for colourless solutions.",
    ],
    vivaHints: [
      "Acidify KMnO4 titrations with dilute H2SO4 (never HCl, which oxidises to Cl2, nor HNO3, which is itself an oxidising agent).",
      "Add starch indicator near the end point in iodometric titrations when the solution turns pale straw yellow.",
    ],
  },
  {
    id: "prac-chem-qualitative",
    subject: "chemistry",
    title: "Qualitative Inorganic Analysis (Cations & Anions)",
    apparatus: ["Test tubes & rack", "Bunsen burner", "Nichrome wire (flame test)", "Dropper bottles (NH3, NaOH, BaCl2, AgNO3)"],
    precautions: [
      "Clean the nichrome wire in conc. HCl until it imparts no colour to the non-luminous flame.",
      "Add NH3(aq) and NaOH(aq) dropwise first, then in excess, to distinguish amphoteric hydroxides (Al3+, Zn2+, Pb2+).",
    ],
    vivaHints: [
      "Cu2+ gives a pale blue precipitate with NH3(aq) that dissolves in excess to form deep blue [Cu(NH3)4]2+.",
      "AgCl dissolves in dilute NH3(aq); AgBr dissolves only in conc. NH3(aq); AgI is insoluble in both.",
    ],
  },
  {
    id: "prac-bio-microscopy",
    subject: "biology",
    title: "Compound Light Microscopy & Temporary Slide Preparation",
    apparatus: ["Compound light microscope (10x eyepiece; 4x, 10x, 40x objectives)", "Glass slides & coverslips", "Stains (Iodine, Safranin, Methylene blue)"],
    precautions: [
      "Lower the coverslip at a 45° angle using a mounted needle to avoid trapping air bubbles.",
      "Always focus first under low power (4x/10x) using the coarse adjustment before switching to high power (40x).",
      "Never use the coarse adjustment knob while viewing under the 40x objective.",
    ],
    vivaHints: [
      "Total magnification = Eyepiece magnification × Objective magnification.",
      "Always include scale/magnification, sharp continuous lines (no sketching), and horizontal label lines in biological drawings.",
    ],
  },
  {
    id: "prac-bio-osmosis",
    subject: "biology",
    title: "Water Potential of Potato Tissue by Mass / Length Change",
    apparatus: ["Potato cylinders (cork borer)", "Sucrose solutions (0.0 M to 1.0 M)", "Electronic balance", "Filter paper"],
    precautions: [
      "Cut all potato cylinders to uniform diameter and length, removing any skin.",
      "Blot cylinders gently with filter paper before weighing to remove surface solution without squeezing out cell sap.",
    ],
    vivaHints: [
      "At zero percentage change in mass, the water potential of the tissue equals the solute potential of the external sucrose solution.",
    ],
  },
];

export const FORMULA_SHEETS = [
  {
    id: "fs-phy-mech",
    subject: "physics",
    title: "Mechanics, Waves & Fields — Core Formula Sheet",
    items: [
      { label: "Kinematics (constant a)", formula: "v = u + at;  s = ut + 1/2 at^2;  v^2 = u^2 + 2as" },
      { label: "Circular motion", formula: "a_c = v^2 / r = r omega^2;  F_c = mv^2 / r" },
      { label: "SHM", formula: "a = -omega^2 x;  v = omega sqrt(A^2 - x^2);  T = 2 pi sqrt(l/g)" },
      { label: "Ideal gas & sound", formula: "PV = nRT;  v_sound = sqrt(gamma P / rho) = sqrt(gamma RT / M)" },
      { label: "Electrostatics", formula: "F = (1 / 4 pi eps_0) q1 q2 / r^2;  E = -dV/dr" },
      { label: "Current electricity", formula: "V = IR;  P = VI = I^2 R;  E = V + Ir" },
      { label: "Electromagnetism", formula: "F = BIl sin(theta);  e = -N dPhi/dt" },
    ],
  },
  {
    id: "fs-chem-phys",
    subject: "chemistry",
    title: "Physical & Analytical Chemistry — Formula Sheet",
    items: [
      { label: "Moles & Concentration", formula: "n = m / M;  n = CV;  pV = nRT (R = 8.314 J mol^-1 K^-1)" },
      { label: "Thermochemistry", formula: "q = mc Delta T;  Delta H_rxn = sum Delta H_f(products) - sum Delta H_f(reactants)" },
      { label: "Equilibrium & pH", formula: "Kp = Kc (RT)^(Delta n);  pH = -log10[H+];  pH + pOH = 14 (25 C)" },
      { label: "Buffer (Henderson-Hasselbalch)", formula: "pH = pKa + log10([A-] / [HA])" },
      { label: "Electrochemistry", formula: "E_cell = E_cathode - E_anode;  Delta G = -n F E_cell" },
    ],
  },
  {
    id: "fs-math-pure",
    subject: "combined-mathematics",
    title: "Pure & Applied Mathematics — Core Formula Sheet",
    items: [
      { label: "Quadratic roots", formula: "alpha + beta = -b/a;  alpha beta = c/a" },
      { label: "Trigonometry", formula: "sin(A +/- B) = sin A cos B +/- cos A sin B;  cos 2A = cos^2 A - sin^2 A" },
      { label: "Calculus", formula: "d/dx(u v) = u v' + v u';  int u dv = uv - int v du" },
      { label: "Projectiles", formula: "Range R = u^2 sin(2 theta) / g;  Max height H = u^2 sin^2(theta) / (2g)" },
    ],
  },
];

export const ONE_PAGE_NOTES = [
  {
    id: "op-phy-dimensions",
    subject: "physics",
    title: "One-Page Revision: Units, Dimensions & Errors",
    bullets: [
      "Seven SI base quantities: Mass [M] kg, Length [L] m, Time [T] s, Current [I] A, Temperature [Theta] K, Amount [N] mol, Luminous intensity [J] cd.",
      "Only quantities with identical dimensions can be added, subtracted, or equated.",
      "Fractional error in Z = A^a B^b / C^c is: Delta Z / Z = a(Delta A / A) + b(Delta B / B) + c(Delta C / C).",
    ],
  },
  {
    id: "op-chem-bonding",
    subject: "chemistry",
    title: "One-Page Revision: VSEPR & Intermolecular Forces",
    bullets: [
      "2 electron pairs: Linear (180°); 3 pairs: Trigonal planar (120°); 4 pairs: Tetrahedral (109.5°), Trigonal pyramidal (107°), Bent (104.5°).",
      "Boiling point order (comparable molar mass): Hydrogen bonding > Dipole-dipole > London dispersion.",
      "sp3 (tetrahedral, 109.5°), sp2 (trigonal planar, 120°), sp (linear, 180°).",
    ],
  },
  {
    id: "op-bio-enzymes",
    subject: "biology",
    title: "One-Page Revision: Enzymes & Inhibition",
    bullets: [
      "Competitive inhibitor: binds active site, increases apparent Km, Vmax unchanged (overcome by high [S]).",
      "Non-competitive inhibitor: binds allosteric site, lowers Vmax, Km unchanged.",
      "Optimum temperature and pH maintain tertiary structure; extremes denature hydrogen and ionic bonds.",
    ],
  },
];

export const DIAGRAM_BANK = [
  { id: "diag-phy-vernier", subject: "physics", title: "Vernier Caliper & Zero-Error Diagram", unit: "1.3", previewUrl: "/papers/al-physics-en-2026/i-02-01-figure-1.webp" },
  { id: "diag-phy-blocks", subject: "physics", title: "Two-Block Contact Force Free-Body Diagram", unit: "2.2", previewUrl: "/papers/al-physics-en-2026/i-03-01-figure-1.webp" },
  { id: "diag-phy-circuits", subject: "physics", title: "Potentiometer & Wheatstone Bridge Setup", unit: "7.4", previewUrl: "/papers/al-physics-en-2026/ii-07-21-figure-1.webp" },
  { id: "diag-phy-optics", subject: "physics", title: "Ray Diagrams for Lenses & Optical Instruments", unit: "4.2", previewUrl: "/papers/al-physics-en-2026/ii-04-17-figure-1.webp" },
];

export function registerStudyGuides(api: Api) {
  api.openapi(createRoute({
    method: "get",
    path: "/study-guides",
    request: { query: z.object({ subject: z.string().max(40).optional() }) },
    responses: response(z.object({
      practicals: z.array(z.object({
        id: z.string(),
        subject: z.string(),
        title: z.string(),
        apparatus: z.array(z.string()),
        precautions: z.array(z.string()),
        vivaHints: z.array(z.string()),
      })),
      formulaSheets: z.array(z.object({
        id: z.string(),
        subject: z.string(),
        title: z.string(),
        items: z.array(z.object({ label: z.string(), formula: z.string() })),
      })),
      onePageNotes: z.array(z.object({
        id: z.string(),
        subject: z.string(),
        title: z.string(),
        bullets: z.array(z.string()),
      })),
      diagrams: z.array(z.object({
        id: z.string(),
        subject: z.string(),
        title: z.string(),
        unit: z.string(),
        previewUrl: z.string(),
      })),
    })),
  }), (c) => {
    const subject = c.req.valid("query").subject;
    const bySubj = <T extends { subject: string }>(list: T[]) => subject ? list.filter((i) => i.subject === subject) : list;
    return c.json({
      practicals: bySubj(PRACTICAL_GUIDES),
      formulaSheets: bySubj(FORMULA_SHEETS),
      onePageNotes: bySubj(ONE_PAGE_NOTES),
      diagrams: bySubj(DIAGRAM_BANK),
    }, 200);
  });
}
