import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
// @ts-expect-error plain ESM build script without type declarations
import { flatten, levelsOf, parse, render, sources, validate } from "../../scripts/build-chemistry-map.mjs";

const { text, paths } = sources();
const map = parse(text);

describe("chemistry syllabus map", () => {
  it("matches the syllabus totals", () => {
    expect(validate(map)).toEqual([]);
  });

  it("uses the same competency codes and first pages as the imported manifest", () => {
    const manifest = JSON.parse(readFileSync("infrastructure/curriculum/al-nie-2017.en.json", "utf8"));
    const chemistry = manifest.subjects.find((subject: { id: string }) => subject.id === "chemistry");
    expect(levelsOf(map).map((l: { code: string; pdfPages: { start: number } }) => [l.code, l.pdfPages.start]))
      .toEqual(chemistry.competencies.map((row: [string, number]) => [row[0], row[1]]));
  });

  it("has unique ids", () => {
    const ids = levelsOf(map).flatMap((l: { id: string; topics: unknown[]; outcomes: { id: string }[] }) =>
      [l.id, ...flatten(l.topics).map((t: { id: string }) => t.id), ...l.outcomes.map((o) => o.id)]);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has up to date generated files", () => {
    expect(JSON.parse(readFileSync(paths.json, "utf8"))).toEqual(map);
    expect(readFileSync(paths.doc, "utf8")).toBe(render(map));
  });
});
