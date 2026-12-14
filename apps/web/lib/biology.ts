import data from "../../../infrastructure/curriculum/biology/al-nie-2017.biology.map.json";
import { subjectMap } from "@/lib/syllabus-map";

/** Biology has no notes or linked materials yet; add them here as they are written. */
export const biology = subjectMap(data, { name: "Biology", slug: "biology", searchExamples: ["enzyme", "nephron"] });
