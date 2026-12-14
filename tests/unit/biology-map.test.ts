import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
// @ts-expect-error plain ESM build script without type declarations
import { biology, flatten, levelsOf } from "../../scripts/build-biology-map.mjs";

const { text, paths } = biology.sources();
const map = biology.parse(text);
const levels = levelsOf(map);

describe("biology syllabus map", () => {
  it("matches the syllabus totals", () => {
    expect(biology.validate(map)).toEqual([]);
  });

  it("uses the same competency codes and pages as the imported manifest", () => {
    const manifest = JSON.parse(readFileSync("infrastructure/curriculum/al-nie-2017.en.json", "utf8"));
    const subject = manifest.subjects.find((item: { id: string }) => item.id === "biology");
    expect(levels.map((l: { code: string; pdfPages: { start: number } }) => [l.code, l.pdfPages.start]))
      .toEqual(subject.competencies.map((row: [string, number]) => [row[0], row[1]]));
  });

  it("has unique ids", () => {
    const ids = levels.flatMap((l: { id: string; topics: unknown[]; outcomes: { id: string }[] }) =>
      [l.id, ...flatten(l.topics).map((t: { id: string }) => t.id), ...l.outcomes.map((o) => o.id)]);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has up to date generated files", () => {
    expect(JSON.parse(readFileSync(paths.json, "utf8"))).toEqual(map);
    expect(readFileSync(paths.doc, "utf8")).toBe(biology.render(map));
  });
});
