import data from "../../../infrastructure/curriculum/chemistry/al-nie-2017.chemistry.map.json";
import { subjectMap } from "@/lib/syllabus-map";

/** Chemistry has no notes or linked materials yet; add them here as they are written. */
export const chemistry = subjectMap(data, { name: "Chemistry", slug: "chemistry", searchExamples: ["Grignard", "buffer"] });
