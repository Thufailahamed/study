import { describe, expect, it } from "vitest";
import { DISTRICTS, PATHWAYS, UGC_COURSES, estimateZScore, matchCourses } from "../../apps/api/src/admissions";
import { buildWrittenGuidanceHint } from "../../apps/api/src/paper-assessments";
import { DIAGRAM_BANK, FORMULA_SHEETS, ONE_PAGE_NOTES, PRACTICAL_GUIDES } from "../../apps/api/src/study-guides";

describe("admissions Z-score & pathways", () => {
  it("estimates positive Z-score for high marks and matches courses by district", () => {
    const z = estimateZScore("physical", [85, 82, 80]);
    expect(z).toBeGreaterThan(2.0);
    const matched = matchCourses(z, "physical", "Colombo");
    expect(matched.length).toBeGreaterThan(0);
    expect(matched[0]?.status).toBe("likely");
  });

  it("includes all major streams, districts, and post-A/L pathways", () => {
    expect(DISTRICTS).toContain("Colombo");
    expect(UGC_COURSES.some((c) => c.id === "medicine")).toBe(true);
    expect(PATHWAYS.some((p) => p.id === "ousl")).toBe(true);
    expect(PATHWAYS.some((p) => p.id === "nvq-tvec")).toBe(true);
  });
});

describe("written feedback guidance", () => {
  it("returns guidance-labeled feedback for empty and partial responses", () => {
    const emptyHint = buildWrittenGuidanceHint("", [["(a)", ["step 1", "step 2"]]], 0);
    expect(emptyHint).toContain("Guidance:");
    const partialHint = buildWrittenGuidanceHint("Using F = ma we get a = 2 m s^-2 and substitute into v^2 = u^2 + 2as to find s.", [["(a)", ["step 1", "step 2"]]], 1);
    expect(partialHint).toContain("1 of 2");
  });
});

describe("practicals, formulas, revision notes and diagrams", () => {
  it("provides Physics, Chemistry and Biology practical guides and formula sheets", () => {
    const subjects = new Set(PRACTICAL_GUIDES.map((g) => g.subject));
    expect(subjects.has("physics")).toBe(true);
    expect(subjects.has("chemistry")).toBe(true);
    expect(subjects.has("biology")).toBe(true);
    expect(FORMULA_SHEETS.length).toBeGreaterThanOrEqual(3);
    expect(ONE_PAGE_NOTES.length).toBeGreaterThanOrEqual(3);
    expect(DIAGRAM_BANK.length).toBeGreaterThanOrEqual(4);
  });
});
