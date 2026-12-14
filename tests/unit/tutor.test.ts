import { describe, expect, it } from "vitest";
import { ftsQuery, generateGroundedAnswer, searchTerms, wantsOutline } from "../../packages/ai";

const source = {
  id:"motion", title:"Motion",url:"https://example.com/reference",
  text:"Average velocity equals displacement divided by elapsed time.",
};
const request = {
  model:"configured-model",gateway:"configured-gateway",language:"en",mode:"simple",
  question:"How can I calculate average velocity?",sources:[source],
};
const generate = (response:unknown) => generateGroundedAnswer({
  ...request,
  provider:{run:async () => ({response})},
});

describe("AI citation validation",() => {
  it("checks verbatim evidence and reuses the same citation number",async () => {
    const claim = {sourceId:"motion",evidence:source.text};
    const result = await generate({claims:[
      {...claim,text:"Divide displacement by elapsed time."},
      {...claim,text:"Use displacement in the numerator."},
    ]});
    expect(result?.answer).toBe("Divide displacement by elapsed time. [1]\n\nUse displacement in the numerator. [1]");
    expect(result?.citations).toEqual([{id:source.id,title:source.title,url:source.url}]);
  });
  it("discards an answer with a fabricated ID, fabricated evidence, or a model-generated link",async () => {
    const claim = {sourceId:"motion",evidence:source.text,text:"Use displacement and elapsed time."};
    for (const bad of [
      {...claim,sourceId:"invented"},
      {...claim,evidence:"Average velocity equals the distance travelled."},
      {...claim,text:"See https://example.com"},
    ]) {
      await expect(generate({claims:[claim,bad]})).resolves.toBeNull();
    }
    await expect(generate("not-json")).resolves.toBeNull();
  });
  it("quotes FTS operators and drops punctuation",() => {
    expect(searchTerms("How do I find the slope of a tangent?")).toEqual(["slope","tangent"]);
    expect(ftsQuery(["OR","slope","*"])).toBe('"OR" OR "slope"');
    expect(wantsOutline("How many periods are in Mechanics?")).toBe(true);
  });
});
