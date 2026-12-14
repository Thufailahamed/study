import data from "../../../infrastructure/curriculum/physics/al-nie-2017.physics.map.json";
import { materialsFor } from "@/lib/materials";
import { notes } from "@/lib/notes";
import { topicQuestionsFor } from "@/lib/physics-questions";
import { subjectMap } from "@/lib/syllabus-map";

export { flatten, hueOf, hues, levelsOf, outcomeIds, practicalsIn, statsOf, type Level, type Topic, type Unit } from "@/lib/syllabus-map";

export const physics = subjectMap(data, { name: "Physics", slug: "physics", searchExamples: ["Doppler", "potentiometer"], notes, materialsFor, questionsFor: topicQuestionsFor });
export const { syllabus, units, base, unitHref, levelHref } = physics;
