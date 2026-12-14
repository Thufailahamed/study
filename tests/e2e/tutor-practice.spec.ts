import { expect, test } from "@playwright/test";

const route = (topic:string,code:string,subject:string,locale:string,syllabus = "al-nie-2017") =>
  `/api/v1/ai/practice/${topic}/${code}?${new URLSearchParams({subject,syllabus,locale})}`;

test("tutor practice reveals localized solutions and cites the selected NIE edition",async({page,request}) => {
  const physics = "al-nie-2017-physics-1-1";
  expect((await request.get(route(physics,"1.2","physics","en"))).status()).toBe(401);
  const auth = await page.request.post("/api/v1/auth/sign-up/email",{
    headers:{Origin:"http://localhost:3000"},
    data:{email:`practice-${crypto.randomUUID()}@example.com`,name:"Practice tests",password:"local-outcome-practice-tests-2026"},
  });
  expect(auth.ok()).toBeTruthy();

  await page.goto("/study/tutor");
  const subject = page.getByRole("combobox",{name:"Subject",exact:true});
  const medium = page.getByRole("combobox",{name:"Medium",exact:true});
  await subject.selectOption("physics");
  await page.getByRole("combobox",{name:"Practice topic",exact:true}).selectOption(physics);
  await page.getByRole("combobox",{name:"Practice outcome",exact:true}).selectOption("1.2");
  await expect(page.getByText("Express 72 km h⁻¹ in SI units.")).toBeVisible();
  const answer = page.getByText(/speed is 72 × 1000 ÷ 3600/);
  await expect(answer).toBeHidden();
  await page.getByText("Show worked solution",{exact:true}).click();
  await expect(answer).toBeVisible();
  await expect(page.getByRole("link",{name:/Physics syllabus · PDF p. 10/})).toHaveAttribute("href",/eALSyl%20Physics\.pdf#page=10$/);
  await page.getByRole("combobox",{name:"Practice outcome",exact:true}).selectOption("1.3");
  await expect(page.getByText(/Can s = vt² be dimensionally valid/)).toBeVisible();
  await expect(page.getByText(/equation fails the check/)).toBeHidden();

  await medium.selectOption("si");
  await page.getByRole("combobox",{name:"පුහුණු මාතෘකාව",exact:true}).selectOption("al-nie-2017-physics-si-1-1");
  await page.getByRole("combobox",{name:"පුහුණු ඉගෙනුම් ඵලය",exact:true}).selectOption("1.2");
  await expect(page.getByText("72 km h⁻¹ SI ඒකකවලින් දක්වන්න.")).toBeVisible();
  await expect(page.getByRole("link",{name:/PDF පිටුව 10/})).toHaveAttribute("href",/sALSyl%20Physics\.pdf#page=10$/);

  await medium.selectOption("ta");
  await subject.selectOption("chemistry");
  await page.getByRole("combobox",{name:"பயிற்சித் தலைப்பு",exact:true}).selectOption("al-nie-2017-chemistry-ta-1-1");
  await page.getByRole("combobox",{name:"பயிற்சிக்கான கற்றல் பேறு",exact:true}).selectOption("1.1");
  await expect(page.getByText(/கருவில் எத்தனை நியூத்திரன்கள்/)).toBeVisible();
  await page.getByText("விளக்கத்துடன் தீர்வைக் காண்க",{exact:true}).click();
  await expect(page.getByText("நியூத்திரன் எண்ணிக்கை 23 − 11 = 12.")).toBeVisible();
  await expect(page.getByRole("link",{name:/NIE வரைவு/})).toHaveAttribute("href",/tALSyl%20Chemistry\.pdf#page=14$/);

  for (const url of [
    route(physics,"1.2","physics","si"),
    route(physics,"1.2","chemistry","en"),
    route(physics,"1.2","physics","en","al-demo"),
    route("al-nie-2017-chemistry-ta-1-14","14.8","chemistry","ta"),
  ]) expect((await page.request.get(url)).status()).toBe(404);

  const real = await page.request.get(route("al-nie-2017-combined-mathematics-1-1","1.1","combined-mathematics","en"));
  const vectors = await page.request.get(route("al-nie-2017-combined-mathematics-1-13","1.1","combined-mathematics","en"));
  expect(await real.json()).toMatchObject({prompt:expect.stringContaining("irrational"),citation:{pages:[20]}});
  expect(await vectors.json()).toMatchObject({prompt:expect.stringContaining("vectors"),citation:{pages:[50,51]}});
});
