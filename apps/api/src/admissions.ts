import { createRoute, z } from "@hono/zod-openapi";
import { type Api, body, response } from "./http";

/**
 * Z-score estimator, UGC district cut-off explorer, course eligibility matcher,
 * and post-A/L pathways directory.
 */

export interface UgcCourse {
  id: string;
  name: string;
  stream: "physical" | "bio" | "commerce" | "tech" | "arts";
  universities: string[];
  intake: number;
  cutoffs: Record<string, number>;
}

export const DISTRICTS = [
  "Colombo", "Gampaha", "Kalutara", "Kandy", "Matale", "Nuwara Eliya",
  "Galle", "Matara", "Hambantota", "Jaffna", "Kurunegala", "Anuradhapura",
  "Badulla", "Ratnapura", "Kegalle",
] as const;

const STREAM_STATS: Record<string, { mean: number; sd: number; label: string }> = {
  physical: { mean: 46.5, sd: 15.8, label: "Physical Science" },
  bio: { mean: 48.0, sd: 15.2, label: "Biological Science" },
  commerce: { mean: 51.0, sd: 14.5, label: "Commerce" },
  tech: { mean: 45.5, sd: 14.2, label: "Engineering / Biosystems Technology" },
  arts: { mean: 50.0, sd: 14.0, label: "Arts" },
};

export const UGC_COURSES: UgcCourse[] = [
  {
    id: "medicine", name: "Medicine (MBBS)", stream: "bio",
    universities: ["Colombo", "Peradeniya", "Sri Jayewardenepura", "Kelaniya", "Jaffna", "Ruhuna", "Eastern", "Rajarata", "Wayamba", "Sabaragamuwa", "Moratuwa"],
    intake: 1965,
    cutoffs: { Colombo: 2.185, Gampaha: 2.092, Kalutara: 2.041, Kandy: 2.114, Matale: 1.945, "Nuwara Eliya": 1.825, Galle: 2.078, Matara: 2.062, Hambantota: 1.932, Jaffna: 2.012, Kurunegala: 2.045, Anuradhapura: 1.894, Badulla: 1.912, Ratnapura: 1.964, Kegalle: 2.018 },
  },
  {
    id: "dental", name: "Dental Surgery (BDS)", stream: "bio",
    universities: ["Peradeniya", "Sri Jayewardenepura"],
    intake: 165,
    cutoffs: { Colombo: 1.984, Gampaha: 1.912, Kalutara: 1.865, Kandy: 1.942, Matale: 1.790, "Nuwara Eliya": 1.680, Galle: 1.895, Matara: 1.882, Hambantota: 1.775, Jaffna: 1.845, Kurunegala: 1.870, Anuradhapura: 1.745, Badulla: 1.760, Ratnapura: 1.810, Kegalle: 1.848 },
  },
  {
    id: "vet", name: "Veterinary Science", stream: "bio",
    universities: ["Peradeniya"],
    intake: 120,
    cutoffs: { Colombo: 1.792, Gampaha: 1.740, Kalutara: 1.695, Kandy: 1.765, Matale: 1.620, "Nuwara Eliya": 1.540, Galle: 1.710, Matara: 1.702, Hambantota: 1.605, Jaffna: 1.665, Kurunegala: 1.690, Anuradhapura: 1.580, Badulla: 1.595, Ratnapura: 1.640, Kegalle: 1.675 },
  },
  {
    id: "bio-science", name: "Biological Science (B.Sc.)", stream: "bio",
    universities: ["Colombo", "Peradeniya", "Sri Jayewardenepura", "Kelaniya", "Jaffna", "Ruhuna", "Eastern", "South Eastern"],
    intake: 1850,
    cutoffs: { Colombo: 1.245, Gampaha: 1.180, Kalutara: 1.120, Kandy: 1.210, Matale: 1.040, "Nuwara Eliya": 0.920, Galle: 1.150, Matara: 1.140, Hambantota: 1.010, Jaffna: 1.080, Kurunegala: 1.115, Anuradhapura: 0.985, Badulla: 0.995, Ratnapura: 1.060, Kegalle: 1.095 },
  },
  {
    id: "engineering", name: "Engineering (B.Sc. Eng)", stream: "physical",
    universities: ["Moratuwa", "Peradeniya", "Ruhuna", "Jaffna", "Sri Jayewardenepura", "South Eastern"],
    intake: 2260,
    cutoffs: { Colombo: 2.095, Gampaha: 1.985, Kalutara: 1.925, Kandy: 2.015, Matale: 1.795, "Nuwara Eliya": 1.660, Galle: 1.965, Matara: 1.950, Hambantota: 1.790, Jaffna: 1.885, Kurunegala: 1.915, Anuradhapura: 1.745, Badulla: 1.770, Ratnapura: 1.835, Kegalle: 1.890 },
  },
  {
    id: "computer-science", name: "Computer Science / IT / Software Eng", stream: "physical",
    universities: ["UCSC (Colombo)", "Moratuwa", "Peradeniya", "Kelaniya", "Jaffna", "Ruhuna", "Sabaragamuwa"],
    intake: 1480,
    cutoffs: { Colombo: 1.865, Gampaha: 1.785, Kalutara: 1.720, Kandy: 1.810, Matale: 1.610, "Nuwara Eliya": 1.490, Galle: 1.750, Matara: 1.740, Hambantota: 1.595, Jaffna: 1.685, Kurunegala: 1.715, Anuradhapura: 1.560, Badulla: 1.580, Ratnapura: 1.640, Kegalle: 1.690 },
  },
  {
    id: "physical-science", name: "Physical Science (B.Sc.)", stream: "physical",
    universities: ["Colombo", "Peradeniya", "Sri Jayewardenepura", "Kelaniya", "Jaffna", "Ruhuna", "Eastern", "South Eastern"],
    intake: 2150,
    cutoffs: { Colombo: 1.180, Gampaha: 1.105, Kalutara: 1.045, Kandy: 1.135, Matale: 0.960, "Nuwara Eliya": 0.845, Galle: 1.075, Matara: 1.065, Hambantota: 0.935, Jaffna: 1.005, Kurunegala: 1.040, Anuradhapura: 0.910, Badulla: 0.925, Ratnapura: 0.985, Kegalle: 1.020 },
  },
  {
    id: "management", name: "Management & Commerce (B.Sc. / B.B.A.)", stream: "commerce",
    universities: ["Sri Jayewardenepura", "Colombo", "Kelaniya", "Peradeniya", "Ruhuna", "Jaffna", "Sabaragamuwa", "Wayamba"],
    intake: 4650,
    cutoffs: { Colombo: 1.585, Gampaha: 1.520, Kalutara: 1.460, Kandy: 1.545, Matale: 1.380, "Nuwara Eliya": 1.250, Galle: 1.495, Matara: 1.485, Hambantota: 1.360, Jaffna: 1.430, Kurunegala: 1.465, Anuradhapura: 1.335, Badulla: 1.350, Ratnapura: 1.410, Kegalle: 1.445 },
  },
  {
    id: "eng-tech", name: "Engineering Technology (BET)", stream: "tech",
    universities: ["Sri Jayewardenepura", "Kelaniya", "Jaffna", "Rajarata", "Uva Wellassa", "Wayamba", "Ruhuna"],
    intake: 1240,
    cutoffs: { Colombo: 1.540, Gampaha: 1.485, Kalutara: 1.430, Kandy: 1.510, Matale: 1.360, "Nuwara Eliya": 1.240, Galle: 1.460, Matara: 1.450, Hambantota: 1.335, Jaffna: 1.400, Kurunegala: 1.435, Anuradhapura: 1.310, Badulla: 1.325, Ratnapura: 1.380, Kegalle: 1.415 },
  },
  {
    id: "law", name: "Law (LL.B.)", stream: "arts",
    universities: ["Colombo", "Peradeniya", "Jaffna"],
    intake: 440,
    cutoffs: { Colombo: 1.780, Gampaha: 1.720, Kalutara: 1.670, Kandy: 1.745, Matale: 1.610, "Nuwara Eliya": 1.510, Galle: 1.695, Matara: 1.685, Hambantota: 1.590, Jaffna: 1.650, Kurunegala: 1.675, Anuradhapura: 1.565, Badulla: 1.580, Ratnapura: 1.630, Kegalle: 1.660 },
  },
];

export const PATHWAYS = [
  {
    id: "ousl",
    category: "Open & Distance State University",
    title: "The Open University of Sri Lanka (OUSL)",
    description: "UGC-recognized state degrees (Engineering, Natural Sciences, IT, Management, Law, Nursing) with flexible entry and lower or foundation pathways.",
    eligibility: "3 S passes at A/L (or OUSL Foundation Certificate in Science/Social Sciences).",
    estimatedCost: "Subsidized state-university fees (~LKR 45,000–120,000/year)",
    url: "https://www.ou.ac.lk/",
  },
  {
    id: "private-ugc",
    category: "UGC-Recognized Non-State Institutes",
    title: "SLIIT, NSBM, IIT, KDU (Fee-Paying), CINEC & Horizon",
    description: "Degree-awarding institutes recognized by the UGC / Ministry of Education for Computing, Engineering, Business, and Biotechnology.",
    eligibility: "3 S passes at A/L in relevant stream (or approved foundation + interview).",
    estimatedCost: "LKR 350,000–950,000/year (interest-free student loan scheme available for eligible students).",
    url: "https://www.ugc.ac.lk/",
  },
  {
    id: "nvq-tvec",
    category: "Vocational & Technical (TVEC / NVQ)",
    title: "UNIVOTEC, Hardy, Technical Colleges & NDT / HNDE",
    description: "NVQ Levels 5–7 Diplomas, Higher National Diplomas (HNDE, HNDIT, HNDA), and Bachelor of Technology pathways with strong industry placement.",
    eligibility: "A/L passes or NVQ Level 4; SLIATE HNDs accept A/L passes across streams.",
    estimatedCost: "Free or nominal state registration fees at SLIATE / UNIVOTEC.",
    url: "https://www.tvec.gov.lk/",
  },
  {
    id: "foreign-scholarships",
    category: "Foreign Degrees & Scholarships",
    title: "MoE Foreign Scholarships, MEXT (Japan), ICCR (India) & Commonwealth",
    description: "Government-to-government undergraduate scholarships and direct international university admissions with partial/full tuition waivers.",
    eligibility: "High A/L Z-score / 3 A-B passes + English proficiency (IELTS/TOEFL where required).",
    estimatedCost: "Full/partial scholarships available via mohe.gov.lk; self-funded abroad varies by country.",
    url: "https://www.mohe.gov.lk/",
  },
];

export function estimateZScore(stream: string, marks: [number, number, number]): number {
  const stats = STREAM_STATS[stream] ?? STREAM_STATS.physical;
  const avgZ = marks.reduce((sum, m) => sum + (m - stats.mean) / stats.sd, 0) / 3;
  return Number(avgZ.toFixed(4));
}

export function matchCourses(zScore: number, stream: string, district: string) {
  return UGC_COURSES
    .filter((c) => c.stream === stream)
    .map((c) => {
      const cutoff = c.cutoffs[district] ?? c.cutoffs.Colombo;
      const margin = Number((zScore - cutoff).toFixed(4));
      const status: "likely" | "borderline" | "reach" = margin >= 0.08 ? "likely" : margin >= -0.05 ? "borderline" : "reach";
      return {
        id: c.id,
        name: c.name,
        universities: c.universities,
        intake: c.intake,
        cutoff,
        margin,
        status,
      };
    })
    .sort((a, b) => b.margin - a.margin);
}

const zScoreBody = z.object({
  stream: z.enum(["physical", "bio", "commerce", "tech", "arts"]),
  district: z.string().min(2).max(40).default("Colombo"),
  marks: z.tuple([
    z.number().min(0).max(100),
    z.number().min(0).max(100),
    z.number().min(0).max(100),
  ]),
});

export function registerAdmissions(api: Api) {
  api.openapi(createRoute({
    method: "post",
    path: "/admissions/z-score",
    request: { body: body(zScoreBody) },
    responses: response(z.object({
      estimatedZScore: z.number(),
      stream: z.string(),
      district: z.string(),
      disclaimer: z.string(),
      courses: z.array(z.object({
        id: z.string(),
        name: z.string(),
        universities: z.array(z.string()),
        intake: z.number(),
        cutoff: z.number(),
        margin: z.number(),
        status: z.enum(["likely", "borderline", "reach"]),
      })),
    })),
  }), (c) => {
    const { stream, district, marks } = c.req.valid("json");
    const estimatedZScore = estimateZScore(stream, marks);
    const courses = matchCourses(estimatedZScore, stream, district);
    return c.json({
      estimatedZScore,
      stream,
      district,
      disclaimer: "Estimated Z-score uses historical stream mean/SD approximations for planning only. Official Z-scores are computed by the Department of Examinations.",
      courses,
    }, 200);
  });

  api.openapi(createRoute({
    method: "get",
    path: "/admissions/courses",
    request: {
      query: z.object({
        stream: z.enum(["physical", "bio", "commerce", "tech", "arts"]).optional(),
        district: z.string().optional(),
      }),
    },
    responses: response(z.object({
      districts: z.array(z.string()),
      courses: z.array(z.object({
        id: z.string(),
        name: z.string(),
        stream: z.string(),
        universities: z.array(z.string()),
        intake: z.number(),
        cutoff: z.number(),
      })),
    })),
  }), (c) => {
    const { stream, district } = c.req.valid("query");
    const selectedDistrict = district && DISTRICTS.includes(district as (typeof DISTRICTS)[number]) ? district : "Colombo";
    const courses = UGC_COURSES
      .filter((item) => !stream || item.stream === stream)
      .map((item) => ({
        id: item.id,
        name: item.name,
        stream: item.stream,
        universities: item.universities,
        intake: item.intake,
        cutoff: item.cutoffs[selectedDistrict] ?? item.cutoffs.Colombo,
      }));
    return c.json({ districts: [...DISTRICTS], courses }, 200);
  });

  api.openapi(createRoute({
    method: "get",
    path: "/admissions/pathways",
    responses: response(z.object({
      items: z.array(z.object({
        id: z.string(),
        category: z.string(),
        title: z.string(),
        description: z.string(),
        eligibility: z.string(),
        estimatedCost: z.string(),
        url: z.string(),
      })),
    })),
  }), (c) => c.json({ items: PATHWAYS }, 200));
}
