import { describe, expect, it } from "vitest";
import { can, nextReview, scoreChoice, suggestWeek } from "../../packages/learning";

describe("learning rules", () => {
  it("scores objective questions and rejects selections outside the options", () => {
    expect(scoreChoice(["First","Second"], 1, 1)).toBe(true);
    expect(scoreChoice(["First","Second"], 1, 0)).toBe(false);
    expect(() => scoreChoice(["First","Second"], 1, 2)).toThrow(RangeError);
  });

  it("keeps ordinary and unknown roles away from privileged actions", () => {
    expect(can(["student", "constructor"], "audit:read")).toBe(false);
    expect(can(["platform_admin"], "audit:read")).toBe(true);
    expect(can(["content_author"], "lesson:review")).toBe(false);
  });

  it("schedules repeat errors quickly and caps long intervals", () => {
    const now = new Date("2026-12-11T12:00:00Z");
    expect(nextReview(30, "again", now)).toEqual({interval:0,due:"2026-12-11T12:10:00.000Z"});
    expect(nextReview(0, "good", now).interval).toBe(1);
    expect(nextReview(179, "easy", now).interval).toBe(180);
  });
});


describe("weekly plan", () => {
  it("honors selected days, daily time and the date of the exam", () => {
    const plan = suggestWeek([{id:"motion",title:"Motion",subject:"Physics",subjectId:"physics",minutes:55}],
      "2026-12-11",[5,6],30,"2026-12-12");
    expect(plan).toEqual([{date:"2026-12-11",minutes:30,lessons:[{id:"motion",title:"Motion",subject:"Physics",subjectId:"physics",minutes:30}]}]);
  });
});

