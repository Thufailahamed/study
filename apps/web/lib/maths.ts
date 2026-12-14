import applied from "../../../infrastructure/curriculum/combined-mathematics/al-nie-2017.applied.map.json";
import pure from "../../../infrastructure/curriculum/combined-mathematics/al-nie-2017.pure.map.json";
import { subjectMap } from "@/lib/syllabus-map";

/** The two parts number their competencies separately, so each has its own map. */
export const pureMaths = subjectMap(pure, { name: "Pure Mathematics", slug: "combined-mathematics/pure", searchExamples: ["induction", "De Moivre"] });
export const appliedMaths = subjectMap(applied, { name: "Applied Mathematics", slug: "combined-mathematics/applied", searchExamples: ["Lami", "projectile"] });
