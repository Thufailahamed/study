import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
// @ts-expect-error plain ESM build script without type declarations
import { applied, flatten, levelsOf, pure } from "../../scripts/build-maths-map.mjs";

const parts = [pure, applied].map((part) => {
  const { text, paths } = part.sources();
  return { ...part, paths, map: part.parse(text) };
});
const levels = parts.flatMap((part) => levelsOf(part.map));

describe("combined mathematics syllabus maps", () => {
  it("matches the syllabus totals", () => {
    for (const part of parts) expect(part.validate(part.map)).toEqual([]);
  });

  it("uses the same competency codes as the imported manifest", () => {
    const manifest = JSON.parse(readFileSync("infrastructure/curriculum/al-nie-2017.en.json", "utf8"));
    const maths = manifest.subjects.find((subject: { id: string }) => subject.id === "combined-mathematics");
    expect(levels.map((l: { code: string; pdfPages: { start: number } }) => [l.code, l.pdfPages.start]))
      .toEqual(maths.competencies.map((row: [string, number]) => [row[0], row[1]]));
  });

  it("has unique ids across both parts", () => {
    const ids = levels.flatMap((l: { id: string; topics: unknown[]; outcomes: { id: string }[] }) =>
      [l.id, ...flatten(l.topics).map((t: { id: string }) => t.id), ...l.outcomes.map((o) => o.id)]);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has up to date generated files", () => {
    for (const part of parts) {
      expect(JSON.parse(readFileSync(part.paths.json, "utf8"))).toEqual(part.map);
      expect(readFileSync(part.paths.doc, "utf8")).toBe(part.render(part.map));
    }
  });
});
