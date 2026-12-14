import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { expect, test } from "@playwright/test";

const headers = {Origin:"http://localhost:3000"};
const first = "al-chemistry-en-2026-i";
const second = "al-chemistry-en-2026-ii";

test("2020 Chemistry is listed and uses the Department’s multiple-answer key",async({page}) => {
  await page.goto("/study/practice");
  const year = page.getByRole("region",{name:"2020",exact:true});
  for (const part of ["I","II"]) {
    await expect(year.getByRole("heading",{name:`2020 A/L Chemistry (English) · Paper ${part}`,exact:true})).toBeVisible();
  }

  await page.goto("/practice/papers/al-chemistry-en-2020-i?q=5");
  await page.getByRole("radio",{name:"Option 1",exact:true}).click();
  await page.getByRole("button",{name:"Check answer"}).click();
  await expect(page.getByText("Correct. All five options accepted.")).toBeVisible();

  await page.getByRole("button",{name:/^Question 22,/}).click();
  for (const option of [1,4,5]) {
    await page.getByRole("radio",{name:`Option ${option}`,exact:true}).click();
    await page.getByRole("button",{name:"Check answer"}).click();
    await expect(page.getByText(`${option === 1 ? "Incorrect" : "Correct"}. Accepted options 4, 5.`)).toBeVisible();
  }
});

test("2020 Chemistry shows graph choices and three-page written questions inline",async({page}) => {
  test.skip(!existsSync(new URL("../../apps/web/.local-papers/al-chemistry-en-2020.pdf",import.meta.url)), "Reviewed local PDF is unavailable");
  await page.goto("/practice/papers/al-chemistry-en-2020-i?q=11");
  await expect(page.getByRole("img",{name:"Original crop of Question 11, PDF page 2"})).toBeVisible();
  await expect(page.locator(".pp-pdf-choice:visible")).toHaveCount(5);
  await expect(page.getByRole("link",{name:"Periodic table"})).toHaveAttribute("href",/doenets\.lk.*#page=9$/);

  await page.goto("/practice/papers/al-chemistry-en-2020-ii?q=1");
  await expect(page.getByRole("img",{name:/Original crop of Question 1,/})).toHaveCount(3);
  await expect(page.getByRole("img",{name:"Original crop of Question 1, PDF page 14"})).toBeVisible();
  await expect(page.getByRole("textbox",{name:"Answer (c)(iv)",exact:true})).toBeEnabled();
  await expect(page.getByRole("link",{name:"Marking scheme for Question 1"})).toHaveAttribute("href",/#page=6$/);
  await expect(page.getByLabel("Choose PDF")).toHaveCount(0);
});

test("2021 and 2022 Chemistry show both papers in the practice archive",async({page}) => {
  await page.goto("/study/practice");
  for (const year of [2021,2022]) {
    const group = page.getByRole("region",{name:String(year),exact:true});
    for (const part of ["I","II"]) {
      await expect(group.getByRole("heading",{name:`${year} A/L Chemistry (English) · Paper ${part}`,exact:true})).toBeVisible();
    }
  }
  await page.goto("/practice/papers/al-chemistry-en-2021-i?q=29");
  for (const choice of [3,4]) {
    await page.getByRole("radio",{name:`Option ${choice}`,exact:true}).click();
    await page.getByRole("button",{name:"Check answer"}).click();
    await expect(page.getByText("Correct. Accepted options 3, 4.")).toBeVisible();
  }
});

test("2022 Chemistry shows written graphs and links the marking attachment",async({page}) => {
  test.skip(!existsSync(new URL("../../apps/web/.local-papers/al-chemistry-en-2022.pdf",import.meta.url)), "Reviewed local PDF is unavailable");
  await page.goto("/practice/papers/al-chemistry-en-2022-ii?q=3");
  await expect(page.getByRole("img",{name:/Original crop of Question 3,/})).toHaveCount(3);
  await expect(page.getByRole("img",{name:"Original crop of Question 3, PDF page 14"})).toBeVisible();
  await expect(page.getByRole("link",{name:"Periodic table"})).toHaveAttribute("href",/examresults\.lk.*#page=23$/);
  await expect(page.getByLabel("Choose PDF")).toHaveCount(0);
  await page.getByRole("button",{name:/^Question 6,/}).click();
  await expect(page.getByRole("link",{name:"Marking attachment for Question 6"})).toHaveAttribute("href",/#page=31$/);
});

test("2023 Chemistry is listed and accepts both answers on Questions 7 and 49",async({page}) => {
  await page.goto("/study/practice");
  const year = page.getByRole("region",{name:"2023",exact:true});
  for (const part of ["I","II"]) {
    await expect(year.getByRole("heading",{name:`2023 A/L Chemistry (English) · Paper ${part}`,exact:true})).toBeVisible();
  }

  for (const [number,options] of [[7,[3,5]],[49,[2,3]]] as const) {
    await page.goto(`/practice/papers/al-chemistry-en-2023-i?q=${number}`);
    for (const choice of options) {
      await page.getByRole("radio",{name:new RegExp(`^Option ${choice}(?:\\.|$)`)}).click();
      await page.getByRole("button",{name:"Check answer"}).click();
      await expect(page.getByText(`Correct. Accepted options ${options.join(", ")}.`)).toBeVisible();
    }
  }
});

test("2023 Chemistry shows graph options and written continuation pages inline",async({page}) => {
  test.skip(!existsSync(new URL("../../apps/web/.local-papers/al-chemistry-en-2023.pdf",import.meta.url)), "Reviewed local PDF is unavailable");
  await page.goto("/practice/papers/al-chemistry-en-2023-i?q=18");
  await expect(page.getByRole("img",{name:"Original crop of Question 18, PDF page 4"})).toBeVisible();
  await expect(page.locator(".pp-pdf-choice:visible")).toHaveCount(5);
  await expect(page.getByRole("link",{name:"Periodic table"})).toHaveAttribute("href",/#page=23$/);

  await page.goto("/practice/papers/al-chemistry-en-2023-ii?q=9");
  await expect(page.getByRole("img",{name:"Original crop of Question 9, PDF page 20"})).toBeVisible();
  await expect(page.getByRole("img",{name:"Original crop of Question 9, PDF page 21"})).toBeVisible();
  await expect(page.getByRole("textbox",{name:"Answer (b)(ii)",exact:true})).toBeEnabled();
  await expect(page.getByRole("link",{name:"Marking scheme for Question 9"})).toHaveAttribute("href",/#page=29$/);
  await expect(page.getByLabel("Choose PDF")).toHaveCount(0);
});

test("2024 Chemistry uses the Department’s multiple-answer key",async({page}) => {
  await page.goto("/study/practice");
  const year = page.getByRole("region",{name:"2024",exact:true});
  for (const part of ["I","II"]) {
    await expect(year.getByRole("heading",{name:`2024 A/L Chemistry (English) · Paper ${part}`,exact:true})).toBeVisible();
  }
  await page.goto("/practice/papers/al-chemistry-en-2024-i?q=29");
  await page.getByRole("radio",{name:"Option 3",exact:true}).click();
  await page.getByRole("button",{name:"Check answer"}).click();
  await expect(page.getByText("Correct. All five options accepted.")).toBeVisible();
  await page.getByRole("button",{name:/^Question 31,/}).click();
  for (const choice of [3,4,5]) {
    await page.getByRole("radio",{name:new RegExp(`^Option ${choice}\\.`)}).click();
    await page.getByRole("button",{name:"Check answer"}).click();
    await expect(page.getByText(`${choice === 3 ? "Incorrect" : "Correct"}. Accepted options 4, 5.`)).toBeVisible();
  }
});

test("2024 Chemistry loads diagram choices and written continuations inline",async({page}) => {
  test.skip(!existsSync(new URL("../../apps/web/.local-papers/al-chemistry-en-2024.pdf",import.meta.url)), "Reviewed local PDF is unavailable");
  await page.goto("/practice/papers/al-chemistry-en-2024-i?q=13");
  await expect(page.getByRole("img",{name:"Original crop of Question 13, PDF page 3"})).toBeVisible();
  await expect(page.locator(".pp-pdf-choice:visible")).toHaveCount(5);
  await expect(page.getByLabel("Choose PDF")).toHaveCount(0);
  await page.goto("/practice/papers/al-chemistry-en-2024-ii?q=9");
  await expect(page.getByRole("img",{name:"Original crop of Question 9, PDF page 27"})).toBeVisible();
  await expect(page.getByRole("img",{name:"Original crop of Question 9, PDF page 28"})).toBeVisible();
  await expect(page.getByRole("textbox",{name:"Answer (b)(iii)",exact:true})).toBeEnabled();
  await expect(page.getByRole("link",{name:"Marking scheme for Question 9"})).toHaveAttribute("href",/e-thaksalawa\.moe\.gov\.lk.*#page=59$/);
});

test("2025 Chemistry appears under its own year and shows the Paper II amendment",async({page}) => {
  await page.goto("/study/practice");
  const year = page.getByRole("region",{name:"2025",exact:true});
  await expect(year.getByRole("heading",{name:"2025 A/L Chemistry (English) · Paper I",exact:true})).toBeVisible();
  const written = year.locator("article").filter({
    has:page.getByRole("heading",{name:"2025 A/L Chemistry (English) · Paper II",exact:true}),
  });
  await written.getByRole("link",{name:"Start practice"}).click();
  await expect(page).toHaveURL(/\/practice\/papers\/al-chemistry-en-2025-ii$/);
  await page.getByRole("button",{name:/^Question 9,/}).click();
  await expect(page.getByRole("link",{name:"Marking amendment for Question 9"})).toHaveAttribute("href",/#page=40$/);
  await expect(page.getByRole("textbox",{name:"Answer (b)(iii)",exact:true})).toBeEnabled();

  await page.goto("/practice/papers/al-chemistry-en-2025-i?q=38");
  await page.getByRole("radio",{name:/^Option 2\./}).click();
  await page.getByRole("button",{name:"Check answer"}).click();
  await expect(page.getByText("Correct. All five options accepted.")).toBeVisible();
});

test("local Chemistry opens both papers inline without choosing a file",async({page}) => {
  test.skip(!existsSync(new URL("../../apps/web/.local-papers/al-chemistry-en-2026.pdf",import.meta.url)), "Reviewed local PDF is unavailable");
  await page.goto(`/practice/papers/${first}?q=13`);
  await expect(page.getByRole("img",{name:"Original crop of Question 13, PDF page 3"})).toBeVisible();
  await expect(page.locator(".pp-pdf-choice:visible")).toHaveCount(5);
  await expect(page.getByLabel("Choose PDF")).toHaveCount(0);
  await page.getByRole("radio",{name:"Option 3",exact:true}).click();
  await page.getByRole("button",{name:"Check answer"}).click();
  await expect(page.getByText("Correct. Accepted option 3.")).toBeVisible();
  await page.getByRole("button",{name:"Next",exact:true}).click();
  await expect(page.getByRole("img",{name:"Original crop of Question 14, PDF page 4"})).toBeVisible();

  await page.goto(`/practice/papers/${second}?q=3`);
  await expect(page.getByRole("img",{name:/Original crop of Question 3,/})).toHaveCount(3);
  await expect(page.getByRole("img",{name:"Original crop of Question 3, PDF page 17"})).toBeVisible();
  await expect(page.getByLabel("Choose PDF")).toHaveCount(0);
  await expect(page.getByRole("textbox",{name:"Answer (viii)",exact:true})).toBeEnabled();
});

test("Chemistry offers the source and file picker if the local copy is absent",async({page}) => {
  await page.route("**/api/local-papers/al-chemistry-en-2026",route => route.fulfill({status:404}));
  await page.goto(`/practice/papers/${second}?q=1`);
  await expect(page.getByLabel("Choose PDF")).toBeVisible();
  await expect(page.getByRole("link",{name:/Read question in PDF/})).toHaveAttribute("href",/#page=12$/);
});

test("2026 Chemistry is discoverable and Paper I uses the marked assertion choices",async({page}) => {
  await page.goto("/study/practice");
  await page.locator("article").filter({has:page.getByRole("heading",{name:"2026 A/L Chemistry (English) · Paper I",exact:true})})
    .getByRole("link",{name:"Start practice"}).click();
  await expect(page).toHaveURL(new RegExp(`/practice/papers/${first}$`));
  await page.getByRole("button",{name:/^Question 41,/}).click();
  await expect(page.getByRole("link",{name:/Read question in PDF/})).toHaveAttribute("href",/#page=9$/);
  await expect(page.getByRole("link",{name:"Periodic table"})).toHaveAttribute("href",/#page=10$/);
  await page.getByRole("radio",{name:/^Option 2\./}).click();
  await page.getByRole("button",{name:"Check answer"}).click();
  await expect(page.getByText("Incorrect. Accepted options 1, 3, 4, 5.")).toBeVisible();
  await page.getByRole("radio",{name:/^Option 5\./}).click();
  await page.getByRole("button",{name:"Check answer"}).click();
  await expect(page.getByText("Correct. Accepted options 1, 3, 4, 5.")).toBeVisible();
  await page.getByRole("button",{name:/^Question 50,/}).click();
  await expect(page.getByRole("button",{name:"Next",exact:true})).toBeDisabled();
});

test("Chemistry timed attempts score multi-key MCQs and enforce independent essay limits",async({page}) => {
  const signUp = await page.request.post("/api/v1/auth/sign-up/email",{headers,data:{
    email:`chemistry-${crypto.randomUUID()}@example.com`,name:"Chemistry test",password:"chemistry-paper-test-2026",
  }});
  expect(signUp.ok()).toBeTruthy();
  async function start(paper:string) {
    const response = await page.request.post(`/api/v1/assessments/${paper}/attempts`,{headers,data:{requestKey:crypto.randomUUID()}});
    expect(response.ok()).toBeTruthy();
    const {id} = await response.json() as {id:string};
    expect(id).toMatch(/^[0-9a-f-]{36}$/);
    return {id,route:`/api/v1/attempts/${id}`};
  }
  const mcq = await start(first);
  const open = await page.request.get(mcq.route).then(response => response.json());
  expect(open.items).toHaveLength(50);
  expect(open.items[40]).not.toHaveProperty("accepted");
  for (const [question,selection] of [["q-1",3],["q-41",4],["q-50",1]] as const) {
    expect((await page.request.put(mcq.route+"/answer",{headers,data:{question,selection}})).ok()).toBeTruthy();
  }
  const score = await page.request.post(mcq.route+"/submit",{headers}).then(response => response.json());
  expect(score).toMatchObject({score:2,total:50});

  const written = await start(second);
  const {attempt,items} = await page.request.get(written.route).then(response => response.json());
  expect(attempt.deadline-attempt.reading_until).toBe(180*60_000);
  expect(items.map(({paper_item}:{paper_item:{section:string}}) => paper_item.section)).toEqual(["A","A","A","A","B","B","B","C","C","C"]);
  const save = (number:number,text:string) =>
    page.request.put(written.route+"/written",{headers,data:{question:`q-${number}`,text,variant:null}});
  expect((await save(1,"During reading time.")).status()).toBe(409);
  execFileSync("pnpm",["--filter","@study/api","exec","wrangler","d1","execute","DB","--local","--command",
    `UPDATE exam_attempt SET reading_until=started_at WHERE id='${written.id}'`],{stdio:"pipe"});

  for (const number of [5,6,8,9]) expect((await save(number,"Sample answer.")).status()).toBe(200);
  expect((await save(7,"Third in Part B.")).status()).toBe(409);
  expect((await save(10,"Third in Part C.")).status()).toBe(409);
  expect((await save(5,"")).status()).toBe(200);
  expect((await save(7,"Replacement essay in Part B.")).status()).toBe(200);

  await page.goto(`/assessments/${written.id}`);
  await expect(page.getByRole("link",{name:/Marking scheme/})).toHaveCount(0);
  const answer = page.getByRole("textbox",{name:"Answer (a)(i)",exact:true});
  await expect(answer).toBeEnabled();
  await answer.pressSequentially("My working has spaces.");
  await page.getByRole("button",{name:"Save response"}).click();
  await expect(page.getByText("Response saved", {exact:true})).toBeVisible();
  await page.reload();
  await expect(answer).toHaveValue("My working has spaces.");
  await page.getByRole("button",{name:"Submit assessment"}).click();
  await page.getByRole("button",{name:"Submit now"}).click();
  await expect(page.getByRole("link",{name:"Marking scheme for Question 1"})).toHaveAttribute("href",/#page=4$/);
});
