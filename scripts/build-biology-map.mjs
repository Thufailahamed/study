// Builds the Biology syllabus map from its text source.
// Usage: node scripts/build-biology-map.mjs [--check] [--allow-id-changes]
import { fileURLToPath } from "node:url";
import { createSyllabusMap } from "./lib/syllabus-map.mjs";

export const biology = createSyllabusMap({
  prefix: "BIO", subject: "Biology", slug: "biology", command: "pnpm map:biology",
  url: "https://nie.lk/pdffiles/tg/eALSyl%20Biology.pdf",
  sha256: "a3ce550b92dbd59506801d7802d81620d7d40abe6f73afded25350ced2bb5665",
  transcribedOn: "2026-12-12", periods: 600,
  terms: [
    [12, 1, "1.1.1", "3.2.3"], [12, 2, "3.2.4", "4.5.1"], [12, 3, "4.5.2", "5.5.3"],
    [13, 1, "5.6.1", "6.1.5"], [13, 2, "7.1.1", "8.5.1"], [13, 3, "9.1.1", "10.1.5"],
  ],
  expect: { units: 10, levels: 96, firstPage: 8, lastPage: 89 },
});

export const { flatten, idIndex, levelsOf } = biology;

if (process.argv[1] === fileURLToPath(import.meta.url)) biology.run();
