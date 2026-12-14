import { execFileSync } from "node:child_process";
import { expect, test } from "@playwright/test";

const headers = {Origin:"http://localhost:3000"};
const first = "al-physics-en-2026-i";
const second = "al-physics-en-2026-ii";

test("the Physics archive links shared and distinct Old Syllabus questions to the correct sources",async({page}) => {
  await page.goto("/practice/physics-archive");
  await expect(page.getByRole("link",{name:"Practise Paper I",exact:true})).toBeVisible();
  await page.getByRole("link",{name:"2020 Old Syllabus"}).click();
  await expect(page.getByRole("heading",{name:"2020 Old Syllabus Physics"})).toBeVisible();
  await expect(page.getByRole("link",{name:"Question 6, PDF page 16",exact:true})).toHaveAttribute("href",/doenets\.lk.*#page=16$/);
  await expect(page.getByRole("link",{name:"Question 7, PDF page 2",exact:true})).toHaveAttribute("href",/papervault\.edu\.lk.*#page=2$/);
  await page.getByRole("link",{name:"2024",exact:true}).click();
  await expect(page.getByText(/Ministry copy omits printed page 10/)).toBeVisible();
  await page.getByText(/Paper II Part B · Essays/).click();
  await expect(page.getByRole("link",{name:"Question 6, PDF page 20",exact:true})).toHaveAttribute("href",/papermaster\.lk.*#page=20$/);
});

test("an earlier Paper I answer sheet uses the source page and accepts both marked options",async({page}) => {
  await page.goto("/practice/physics-archive?paper=physics-2025-en");
  await page.getByRole("link",{name:"Start Paper I answer sheet"}).click();
  await page.getByLabel("Go to question").selectOption("14");
  await expect(page.getByRole("link",{name:/Read question in PDF/})).toHaveAttribute("href",/#page=3$/);
  for (const number of [2,4]) {
    await page.getByRole("radio",{name:`Option ${number}`,exact:true}).click();
    await page.getByRole("button",{name:"Check answer"}).click();
    await expect(page.getByText("Correct. Accepted options 2, 4.")).toBeVisible();
  }
  await page.reload();
  await expect(page.getByRole("radio",{name:"Option 4",exact:true})).toBeChecked();

  await page.goto("/practice/physics-archive/physics-2023-en");
  await page.getByLabel("Choose PDF").setInputFiles({
    name:"different-scan.pdf",mimeType:"application/pdf",buffer:Buffer.from("%PDF-1.7\n"),
  });
  await expect(page.getByRole("alert").filter({hasText:"This PDF differs from the reviewed scan"})).toBeVisible();
  await page.getByLabel("Go to question").selectOption("24");
  await expect(page.getByText(/marking scan is ambiguous/)).toBeVisible();
  await expect(page.getByRole("button",{name:"Check answer"})).toHaveCount(0);
});

test("2023 Paper II links each alternative and preserves the written draft",async({page}) => {
  await page.goto("/practice/physics-archive?paper=physics-2023-en");
  await page.getByRole("link",{name:"Start Paper II practice"}).click();
  await page.getByLabel("Go to question").selectOption("8");
  await expect(page.getByRole("link",{name:/Read question in PDF/})).toHaveAttribute("href",/#page=23$/);
  await page.getByLabel("Your written response").fill("Alternative A working.");
  await page.getByRole("button",{name:"Alternative B"}).click();
  await expect(page.getByRole("link",{name:/Read question in PDF/})).toHaveAttribute("href",/#page=24$/);
  await page.getByLabel("Your written response").fill("(a) The depletion region widens.");
  await page.reload();
  await expect(page.getByRole("button",{name:"Alternative B"})).toHaveAttribute("aria-pressed","true");
  await expect(page.getByLabel("Your written response")).toHaveValue("(a) The depletion region widens.");
  await page.getByRole("button",{name:"Alternative A"}).click();
  await expect(page.getByLabel("Your written response")).toHaveValue("Alternative A working.");
});

test("the supplied Physics Paper I opens question by question in practice and scores a timed attempt",async({page}) => {
  await page.goto("/study/practice");
  await page.locator("article").filter({has:page.getByRole("heading",{name:/2026 A\/L Physics.*· Paper I$/})})
    .getByRole("link",{name:"Start practice"}).click();
  await expect(page.getByRole("heading",{name:"Question 1",exact:true})).toBeVisible();
  await expect(page.getByText("Which of the following pairs does not have similar dimensions?")).toBeVisible();
  await page.getByRole("button",{name:"View original paper"}).click();
  const figures = page.locator(".past-paper-scan img");
  await expect(figures).toBeVisible();
  await expect(figures).toHaveCount(1);
  await expect.poll(() => figures.evaluate(node => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await page.getByRole("radio",{name:"Option 3. Force and surface tension"}).click();
  await page.getByRole("button",{name:"Check answer"}).click();
  await expect(page.getByText("Correct. Accepted option 3.")).toBeVisible();
  await page.getByRole("button",{name:/^Question 7,/}).click();
  await expect(page.getByAltText(/positive rectangular pulse/)).toBeVisible();
  await expect(page.locator(".pp-choice-figure")).toHaveCount(5);
  await page.getByRole("radio",{name:/Option 4. Positive before C/}).click();
  await page.getByRole("button",{name:"Check answer"}).click();
  await expect(page.getByText("Correct. Accepted option 4.")).toBeVisible();
  await page.getByRole("button",{name:/^Question 50,/}).click();
  await expect(page.getByRole("heading",{name:"Question 50",exact:true})).toBeVisible();
  await expect(page.getByRole("button",{name:"Next",exact:true})).toBeDisabled();

  const auth = await page.request.post("/api/v1/auth/sign-up/email",{headers,data:{
    email:`physics-${crypto.randomUUID()}@example.com`,name:"Paper I test",password:"physics-online-paper-tests-2026",
  }});
  expect(auth.ok()).toBeTruthy();
  await page.goto("/study/exams");
  await page.locator("article").filter({has:page.getByRole("heading",{name:/2026 A\/L Physics.*· Paper I$/})})
    .getByRole("button",{name:"Start paper"}).click();
  await expect(page).toHaveURL(/\/assessments\//,{timeout:25_000});
  const id = page.url().split("/").at(-1);
  const route = `/api/v1/attempts/${id}`;
  const open = await page.request.get(route).then(result => result.json());
  expect(open.items).toHaveLength(50);
  expect(open.items[0]).not.toHaveProperty("accepted");
  expect((await page.request.get(`/api/v1/assessments/${first}/practice`)).ok()).toBeTruthy();
  await page.getByRole("radio",{name:"Option 3. Force and surface tension"}).click();
  await expect(page.getByText("1 of 50 saved")).toBeVisible();
  for (const [question,selection] of [["q-32",0],["q-39",4],["q-46",2]] as const) {
    expect((await page.request.put(route+"/answer",{headers,data:{question,selection}})).ok()).toBeTruthy();
  }
  await page.getByRole("button",{name:"Submit assessment"}).click();
  await page.getByRole("button",{name:"Submit now"}).click();
  await expect(page.getByText("Score 4 of 50")).toBeVisible();
  await expect(page.getByText("Correct. Accepted option 3.")).toBeVisible();
});

test("Paper II enforces its reading period and essay choices and preserves a written answer with a sketch",async({page}) => {
  const auth = await page.request.post("/api/v1/auth/sign-up/email",{headers,data:{
    email:`physics-${crypto.randomUUID()}@example.com`,name:"Paper II test",password:"physics-online-paper-tests-2026",
  }});
  expect(auth.ok()).toBeTruthy();
  const start = await page.request.post(`/api/v1/assessments/${second}/attempts`,{headers,data:{requestKey:crypto.randomUUID()}});
  expect(start.ok()).toBeTruthy();
  const {id} = await start.json() as {id:string};
  expect(id).toMatch(/^[0-9a-f-]{36}$/);
  const route = `/api/v1/attempts/${id}`;
  const snapshot = await page.request.get(route).then(result => result.json());
  expect(snapshot.items).toHaveLength(10);
  for (const {paper_item: item} of snapshot.items) {
    for (const entry of item.alternatives ?? [item]) expect(entry.transcription.paragraphs.length).toBeGreaterThan(0);
  }
  expect(snapshot.attempt.deadline-snapshot.attempt.reading_until).toBe(180*60_000);
  const save = (question:string,text:string,variant:"A"|"B"|null = null) => page.request.put(route+"/written",{headers,data:{question,text,variant}});
  expect((await save("q-1","Reading-time answer.")).status()).toBe(409);
  expect((await page.request.post(route+"/submit",{headers})).status()).toBe(409);
  execFileSync("pnpm",["--filter","@study/api","exec","wrangler","d1","execute","DB","--local","--command",
    `UPDATE exam_attempt SET reading_until=started_at WHERE id='${id}'`],{stdio:"pipe"});
  expect((await save("q-9","Missing alternative.")).status()).toBe(409);
  for (const question of ["q-5","q-6","q-7"]) expect((await save(question,"Part B test answer.")).status()).toBe(200);
  await page.goto(`/assessments/${id}`);
  await page.getByLabel("Go to question").selectOption("8");
  await expect(page.getByRole("textbox",{name:"Answer (a)(i)",exact:true})).toBeEnabled();
  await expect(page.getByText(/An induction cooker shown in Figure/)).toBeVisible();
  await page.getByRole("button",{name:"Alternative B"}).click();
  await expect(page.getByText(/A factory uses an electric motor/)).toBeVisible();
  await expect(page.getByAltText(/The flip-flop has S and R inputs/)).toBeVisible();
  await page.getByRole("button",{name:"View original paper"}).click();
  await expect(page.locator(".past-paper-scan img")).toBeVisible();
  await expect(page.locator(".past-paper-scan img")).toHaveAttribute("src",/ii-09b-24\.webp$/);
  const response = page.getByRole("textbox",{name:"Answer (a)",exact:true});
  await response.fill("My working for alternative B.");
  await page.getByText("Sketch or graph",{exact:true}).click();
  await page.getByLabel("Sketch grid").scrollIntoViewIfNeeded();
  const sketch = await page.getByLabel("Sketch grid").boundingBox();
  expect(sketch).not.toBeNull();
  await page.mouse.move(sketch!.x+20,sketch!.y+20);
  await page.mouse.down();
  await page.mouse.move(sketch!.x+100,sketch!.y+60,{steps:5});
  await page.mouse.up();
  await page.getByRole("button",{name:"Save response"}).click();
  await expect(page.getByText("Response saved",{exact:true})).toBeVisible();
  expect((await save("q-8","Fifth essay answer.")).status()).toBe(409);
  await page.reload();
  await page.getByLabel("Go to question").selectOption("8");
  await expect(response).toHaveValue("My working for alternative B.");
  await expect(page.locator(".past-paper-scan img")).toHaveAttribute("src",/ii-09b-24\.webp$/);
  const persisted = await page.request.get(route).then(result => result.json());
  expect(persisted.items[8].sketch).toHaveLength(1);
  await page.getByRole("button",{name:"Submit assessment"}).click();
  await page.getByRole("button",{name:"Submit now"}).click();
  await expect(page.getByText(/Submitted.*self-review/)).toBeVisible();
  expect((await save("q-1","Late answer.")).status()).toBe(409);
});
