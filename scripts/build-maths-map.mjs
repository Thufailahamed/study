// Builds the two Combined Mathematics syllabus maps (Pure and Applied) from their text sources.
// Usage: node scripts/build-maths-map.mjs [--check] [--allow-id-changes]
import { fileURLToPath } from "node:url";
import { createSyllabusMap } from "./lib/syllabus-map.mjs";

export { flatten, idIndex, levelsOf } from "./lib/syllabus-map.mjs";

// The term table's order is not numeric, so each code is listed with its grade and term.
const terms = (table) => table.flatMap(([grade, term, codes]) =>
  codes.split(" ").map((code) => [grade, term, code, code]));

const part = (config) => createSyllabusMap({
  dir: "combined-mathematics", command: "pnpm map:maths",
  url: "https://nie.lk/pdffiles/tg/eALSyl%20ComMaths.pdf",
  sha256: "adeb309c8b5d4fbb08a8be06e2414520bb9fb9b101fc638f21dca55b63b7385b",
  transcribedOn: "2026-12-12", ...config,
});

// 23.7 is not in the term table; it sits with the rest of unit 23.
export const pure = part({
  prefix: "CM1", subject: "Combined Mathematics I (Pure)", slug: "pure", periods: 313,
  doc: "COMBINED_MATHS_PURE_SYLLABUS_MAP.md",
  terms: terms([
    [12, 1, "1.1 1.2 2.1 2.2 8.1 8.2 17.1 17.2 9.1 9.2 9.3 9.4 11.1 4.1 4.2 4.3 10.1 10.2 10.3 10.4 5.1 6.1 7.1 7.2 7.3 9.5"],
    [12, 2, "3.1 3.2 12.1 12.2 12.3 11.2 13.1 13.2 13.3 13.4 13.5 13.6 13.7 13.8"],
    [12, 3, "14.1 14.2 14.3 14.4 14.5 14.6 14.7 14.8 15.1 15.2 15.3 15.4"],
    [13, 1, "18.1 18.2 18.3 18.4 18.5 16.1 16.2 16.3 16.4 16.5 16.6 16.7 16.8 16.9"],
    [13, 2, "26.1 27.1 27.2 27.3 27.4 27.5 24.1 24.2 24.3 24.4 19.1 20.1 20.2 21.1 21.2"],
    [13, 3, "22.1 22.2 23.1 23.2 23.3 23.4 23.5 23.6 23.7 25.1 25.2 25.3 25.4"],
  ]),
  expect: { units: 27, levels: 94, firstPage: 20, lastPage: 49 },
});

// The detailed levels add to 282 periods; the syllabus summary prints 287.
export const applied = part({
  prefix: "CM2", subject: "Combined Mathematics II (Applied)", slug: "applied", periods: 282,
  doc: "COMBINED_MATHS_APPLIED_SYLLABUS_MAP.md",
  terms: terms([
    [12, 1, "1.1 1.2 1.3 1.4 2.1 2.2 2.3"],
    [12, 2, "2.4 2.5 2.6 2.7 3.1 3.2 3.3"],
    [12, 3, "3.7 2.8 2.9 3.4 3.5 3.6 3.8"],
    [13, 1, "2.10 2.11 3.11 3.12 3.13 3.9 3.10 3.14 3.15 3.16"],
    [13, 2, "4.1 4.2 3.17 3.18 3.19 2.12 2.13 2.14 2.15 2.16 2.17"],
    [13, 3, "4.3 4.4 4.5 5.1 5.2 5.3 5.4 5.5"],
  ]),
  expect: { units: 5, levels: 50, firstPage: 50, lastPage: 77 },
});

if (process.argv[1] === fileURLToPath(import.meta.url)) { pure.run(); applied.run(); }
