// Builds the Physics syllabus map JSON and readable doc from the text source.
// Usage: node scripts/build-physics-map.mjs [--check] [--allow-id-changes]
import { fileURLToPath } from "node:url";
import { createSyllabusMap } from "./lib/syllabus-map.mjs";

export { flatten, idIndex, levelsOf } from "./lib/syllabus-map.mjs";

export const { parse, validate, render, sources, run } = createSyllabusMap({
  prefix: "PHY", subject: "Physics", slug: "physics", command: "pnpm map:physics",
  url: "https://nie.lk/pdffiles/tg/eALSyl%20Physics.pdf",
  sha256: "a9e1db067f9998a182d9a915434a0b9c557f9413c7c1ecc5fc980710cf19fdb9",
  transcribedOn: "2026-12-12", periods: 600,
  // Term ranges from the syllabus. Its "number of levels" column disagrees with these ranges.
  terms: [
    [12, 1, "1.1", "2.5"], [12, 2, "2.6", "3.5"], [12, 3, "3.6", "4.9"],
    [13, 1, "5.1", "7.3"], [13, 2, "8.1", "10.2"], [13, 3, "10.3", "11.7"],
  ],
  expect: { units: 11, levels: 62, firstPage: 9, lastPage: 70 },
});

if (process.argv[1] === fileURLToPath(import.meta.url)) run();
