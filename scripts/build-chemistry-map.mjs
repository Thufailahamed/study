// Builds the Chemistry syllabus map JSON and readable doc from the text source.
// Usage: node scripts/build-chemistry-map.mjs [--check] [--allow-id-changes]
import { fileURLToPath } from "node:url";
import { createSyllabusMap } from "./lib/syllabus-map.mjs";

export { flatten, idIndex, levelsOf } from "./lib/syllabus-map.mjs";

export const { parse, validate, render, sources, run } = createSyllabusMap({
  prefix: "CHE", subject: "Chemistry", slug: "chemistry", command: "pnpm map:chemistry",
  url: "https://nie.lk/pdffiles/tg/eALSyl%20Chemistry.pdf",
  sha256: "c4bcbb2e4c9bb9ee124a4631fc2048ae7bdf44b216b15dc7fc1da89cd1ffd430",
  transcribedOn: "2026-12-12", periods: 600,
  // Term ranges from the syllabus. It lists 14.1 to 14.8 for the last term; only 14.7 levels exist.
  terms: [
    [12, 1, "1.1", "3.3"], [12, 2, "4.1", "6.6"], [12, 3, "7.1", "10.3"],
    [13, 1, "11.1", "12.2"], [13, 2, "12.3", "13.4"], [13, 3, "14.1", "14.8"],
  ],
  expect: { units: 14, levels: 69, firstPage: 9, lastPage: 76 },
  // Unit 1 prints 35 periods but its levels add up to 33.
  levelTotals: { "CHE-U01": 33 },
});

if (process.argv[1] === fileURLToPath(import.meta.url)) run();
