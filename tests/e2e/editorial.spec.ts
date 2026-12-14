import { execFileSync } from "node:child_process";
import { test, expect, type Browser } from "@playwright/test";

async function editor(browser:Browser, role:string) {
  const context = await browser.newContext({baseURL:"http://localhost:3000"});
  const email = `editor-${crypto.randomUUID()}@example.com`;
  const signup = await context.request.post("/api/v1/auth/sign-up/email",{
    headers:{Origin:"http://localhost:3000"},data:{name:role,email,password:"study-test-editor-2026"},
  });
  expect(signup.ok()).toBe(true);
  execFileSync("node",["scripts/grant-local-role.mjs",email,role],{stdio:"pipe"});
  return context;
}

test("separate local author, reviewer and publisher control lesson visibility",async({browser}) => {
  test.setTimeout(60_000);
  const author = await editor(browser,"content_author");
  const reviewer = await editor(browser,"academic_reviewer");
  const publisher = await editor(browser,"platform_admin");
  const headers = {Origin:"http://localhost:3000"};
  const marker = crypto.randomUUID();
  const response = await author.request.post("/api/v1/admin/editorial/lessons",{
    headers,data:{topic:"biology-t",title:`Editorial test ${marker}`,summary:"Local integration test lesson.",
      content:"Original lesson text used by the local editorial integration test.",minutes:10,source:"https://example.com/reference",
      rightsHolder:"Integration fixture",license:"Local test fixture"},
  });
  expect(response.ok()).toBe(true);
  const {id} = await response.json() as {id:string};
  try {
    const path = `/api/v1/admin/editorial/lessons/${id}/transition`;
    expect((await author.request.post(path,{headers,data:{stage:"review"}})).status()).toBe(200);
    expect((await author.request.post(path,{headers,data:{stage:"approved"}})).status()).toBe(403);
    const before = await reviewer.request.get("/api/v1/subjects/biology");
    expect(JSON.stringify(await before.json())).not.toContain(marker);
    expect((await reviewer.request.post(path,{headers,data:{stage:"approved"}})).status()).toBe(200);
    expect((await publisher.request.post(path,{headers,data:{stage:"published"}})).status()).toBe(200);
    const after = await publisher.request.get("/api/v1/subjects/biology");
    expect(JSON.stringify(await after.json())).toContain(marker);
  } finally {
    execFileSync("pnpm",["--filter","@study/api","exec","wrangler","d1","execute","DB","--local","--command",
      `UPDATE lesson SET status='archived' WHERE id='${id}' AND title='Editorial test ${marker}'`],{stdio:"pipe"});
    await Promise.all([author.close(),reviewer.close(),publisher.close()]);
  }
});
