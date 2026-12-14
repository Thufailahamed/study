import { expect, test } from "@playwright/test";

test("verified A/L outlines expose all mapped editions and keep O/L unpublished",async({page,request}) => {
  const catalogue = await request.get("/api/v1/catalogue");
  const {exams} = await catalogue.json();
  expect(exams.map(({id}:{id:string}) => id)).toEqual(["al"]);
  const expected = {
    biology:[10,96],chemistry:[14,69],physics:[11,62],"combined-mathematics":[46,144],
  };
  const editions = [["en","e",/[a-z]/i],["si","s",/\p{Script=Sinhala}/u],["ta","t",/\p{Script=Tamil}/u]] as const;
  for (const [locale,prefix,script] of editions) {
    for (const [subject,[outlineCount,levelCount]] of Object.entries(expected)) {
      const response = await request.get(`/api/v1/curricula/al-nie-2017/subjects/${subject}?locale=${locale}`);
      expect(response.ok()).toBeTruthy();
      const {items,source} = await response.json();
      expect(items).toHaveLength(outlineCount);
      const competencies = items.flatMap(({competencies}:{competencies:{
        learning_outcomes:{pages:number[];focus:string;summaries:unknown[]}|null;
      }[]}) => competencies);
      expect(competencies).toHaveLength(levelCount);
      expect(competencies.every(({learning_outcomes}) => Boolean(learning_outcomes?.pages.length))).toBe(true);
      expect(competencies.every(({learning_outcomes}) => script.test(learning_outcomes?.focus ?? ""))).toBe(true);
      expect(new Set(competencies.map(({learning_outcomes}) => learning_outcomes?.focus)).size).toBe(levelCount);
      expect(competencies.flatMap(({learning_outcomes}) => learning_outcomes?.summaries ?? [])).toHaveLength(4);
      expect(source.effective_year).toBe(2017);
      expect(new URL(source.url).hostname).toBe("nie.lk");
      expect(new URL(source.url).pathname).toContain(`/${prefix}ALSyl`);
      expect(source.status).toBe(locale === "ta" && subject === "chemistry" ? "draft" : "edition");
    }
  }
  const biology = await request.get("/api/v1/curricula/al-nie-2017/subjects/biology");
  const {items:biologyRows} = await biology.json();
  expect(biologyRows[1].competencies).toContainEqual(expect.objectContaining({code:"2.3.1",source_code:"2.3.1",pdf_page:14}));
  const maths = await request.get("/api/v1/curricula/al-nie-2017/subjects/combined-mathematics");
  const {items:mathsRows} = await maths.json();
  const binomial = mathsRows.find(({title}:{title:string}) => title === "Binomial expansion");
  expect(binomial.competencies).toHaveLength(2);
  expect(binomial.plan_references[0]).toMatchObject({code:"22.3",learning_outcomes:null});
  expect((await request.get("/api/v1/curricula/al-demo/subjects/physics")).status()).toBe(404);
  await page.goto("/study/syllabus");
  await page.getByRole("combobox",{name:"Subject",exact:true}).selectOption("physics");
  await expect(page.getByRole("heading",{name:"Physics syllabus"})).toBeVisible();
  const link = page.getByRole("link",{name:"Mechanics · official PDF page 7",exact:true});
  await expect(link).toHaveAttribute("href",/Physics\.pdf#page=7$/);
  await expect(link.locator("xpath=ancestor::tr")).toContainText("110");
  await page.getByRole("combobox",{name:"Medium",exact:true}).selectOption("si");
  await expect(page.getByRole("heading",{name:"භෞතික විද්‍යාව"})).toBeVisible();
  const electricity = page.getByRole("row",{name:/ධාරා විද්‍යුතය/});
  await electricity.locator("summary").click();
  await expect(electricity.getByText("Printed as 8.8")).toBeVisible();
  await expect(electricity.getByRole("link",{name:"8.6 · PDF page 55"})).toHaveAttribute("href",/sALSyl%20Physics\.pdf#page=55$/);
  await expect(electricity.getByRole("link",{name:"Learning outcomes for 8.6, PDF page 55"})).toHaveAttribute("href",/sALSyl%20Physics\.pdf#page=55$/);
  await page.getByRole("combobox",{name:"Medium",exact:true}).selectOption("ta");
  await page.getByRole("combobox",{name:"Subject",exact:true}).selectOption("chemistry");
  await expect(page.getByText(/source PDF is marked Draft/)).toBeVisible();
  await expect(page.getByRole("row",{name:/அணுக்கட்டமைப்பு/})).toContainText("33");
});

test("tutor retrieves newly covered outcomes in all three mediums",async({request}) => {
  const headers = {Origin:"http://localhost:3000"};
  const auth = await request.post("/api/v1/auth/sign-up/email",{
    headers,data:{email:`focus-test-${crypto.randomUUID()}@example.com`,name:"Study summary tests",password:"local-study-summary-tests-2026"},
  });
  expect(auth.ok()).toBeTruthy();
  const lookups = [
    {subject:"combined-mathematics",locale:"en",question:"How do orthogonal intersections work?",
      text:"condition for orthogonal intersections",file:"eALSyl%20ComMaths.pdf#page=49"},
    {subject:"combined-mathematics",locale:"en",question:"Learning outcomes Part II 1.1",
      text:"Vectors by magnitude and direction",file:"eALSyl%20ComMaths.pdf#page=50"},
    {subject:"biology",locale:"si",question:"ඉගෙනුම් ඵල 1.1.2",
      text:"දේහ හැඩ හා වාසස්ථාන විවිධත්වය",file:"sALSyl%20Biology.pdf#page=11"},
    {subject:"physics",locale:"ta",question:"கற்றல் பேறுகள் 1.2",
      text:"SI அடிப்படை மற்றும் பெறப்பட்ட அலகுகள்",file:"tALSyl%20Physics.pdf#page=10"},
    {subject:"chemistry",locale:"ta",question:"கற்றல் பேறுகள் அலைநீளம் அதிர்வெண்",
      text:"மின்காந்த நிறமாலையில் அலைநீளம்",file:"tALSyl%20Chemistry.pdf#page=14",draft:true},
  ];
  for (const {subject,locale,question,text,file,draft} of lookups) {
    const response = await request.post("/api/v1/ai/tutor",{headers,data:{
      subject,locale,question,syllabus:"al-nie-2017",mode:"simple",
    }});
    expect(response.ok()).toBeTruthy();
    const body = await response.text();
    expect(body).toContain('"evidence":"learning-outcomes"');
    expect(body).toContain(text);
    expect(body).toContain(file);
    expect(body.includes("NIE வரைவு")).toBe(Boolean(draft));
  }
});

test("local tutor cites verified evidence, separates syllabuses and abstains on unrelated questions",async({page}) => {
  const origin = "http://localhost:3000";
  const auth = await page.request.post("/api/v1/auth/sign-up/email",{
    headers:{Origin:origin},data:{email:`source-test-${crypto.randomUUID()}@example.com`,name:"Source tests",password:"local-verified-source-tests-2026"},
  });
  expect(auth.ok()).toBeTruthy();
  await page.goto("/study/tutor");
  await page.getByRole("combobox",{name:"Subject",exact:true}).selectOption("physics");
  await page.getByRole("textbox",{name:"Question"}).fill("How do I read a velocity time graph?");
  await page.getByRole("button",{name:"Ask tutor"}).click();
  await expect(page.getByRole("heading",{name:"Verified source notes"})).toBeVisible();
  await expect(page.getByText(/signed area gives displacement/)).toBeVisible();
  await expect(page.getByRole("link",{name:/Physics syllabus · PDF p. 13/})).toHaveAttribute("href",/Physics\.pdf#page=13$/);

  await page.getByRole("textbox",{name:"Question"}).fill("How many periods are in Mechanics?");
  await page.getByRole("button",{name:"Ask tutor"}).click();
  await expect(page.getByText(/with 110 teaching periods/)).toBeVisible();

  await page.getByRole("textbox",{name:"Question"}).fill("What is the capital of Italy?");
  await page.getByRole("button",{name:"Ask tutor"}).click();
  await expect(page.getByRole("heading",{name:"No source match"})).toBeVisible();
  await expect(page.getByRole("link",{name:/Physics syllabus · PDF p./})).toHaveCount(0);

  for (const blocked of [{syllabus:"al-demo"},{locale:"ta"},{subject:"chemistry"},{topic:"al-nie-2017-physics-1-1"}]) {
    const out = await page.request.post("/api/v1/ai/tutor",{headers:{Origin:origin},data:{
      subject:"physics",syllabus:"al-nie-2017",locale:"en",question:"What is the area of a velocity time graph?",mode:"simple",
      ...blocked,
    }});
    expect(await out.text()).toContain('"kind":"abstained"');
  }
});

test("tutor answers in Sinhala and Tamil from edition-specific sources",async({page}) => {
  const origin = "http://localhost:3000";
  const auth = await page.request.post("/api/v1/auth/sign-up/email",{
    headers:{Origin:origin},data:{email:`medium-test-${crypto.randomUUID()}@example.com`,name:"Medium tests",password:"verified-medium-tests-2026"},
  });
  expect(auth.ok()).toBeTruthy();
  await page.goto("/study/tutor");
  await page.getByRole("combobox",{name:"Medium",exact:true}).selectOption("si");
  await page.getByRole("combobox",{name:"Subject",exact:true}).selectOption("physics");
  await page.getByRole("textbox",{name:"Question"}).fill("ප්‍රවේගය ප්‍රස්තාර");
  await page.getByRole("button",{name:"Ask tutor"}).click();
  await expect(page.getByText(/සලකුණු සහිත වර්ගඵලයෙන්/)).toBeVisible();
  await expect(page.getByRole("link",{name:/PDF පිටුව 13/})).toHaveAttribute("href",/sALSyl%20Physics\.pdf#page=13$/);
  await page.getByRole("textbox",{name:"Question"}).fill("නිපුණතා 8.6");
  await page.getByRole("button",{name:"Ask tutor"}).click();
  await expect(page.getByText(/මුද්‍රිත අංකය 8\.8/)).toBeVisible();
  await page.getByRole("combobox",{name:"Medium",exact:true}).selectOption("ta");
  await page.getByRole("combobox",{name:"Subject",exact:true}).selectOption("chemistry");
  await page.getByRole("textbox",{name:"Question"}).fill("சமதானிகள் என்ன");
  await page.getByRole("button",{name:"Ask tutor"}).click();
  await expect(page.getByText(/நியூத்திரன் எண்ணிக்கை வேறாகவும்/)).toBeVisible();
  await expect(page.getByRole("link",{name:/NIE வரைவு/})).toHaveAttribute("href",/tALSyl%20Chemistry\.pdf#page=14$/);
  await page.getByRole("textbox",{name:"Question"}).fill("தேர்ச்சி 14.8");
  await page.getByRole("button",{name:"Ask tutor"}).click();
  await expect(page.getByText(/தவணைத் திட்டத்தில் மட்டும்/)).toBeVisible();
  await expect(page.getByRole("link",{name:/PDF பக்கம் 13/})).toHaveAttribute("href",/tALSyl%20Chemistry\.pdf#page=13$/);
});

test("tutor finds summarized outcomes and official continuation pages in the selected medium",async({page}) => {
  const origin = "http://localhost:3000";
  const headers = {Origin:origin};
  const auth = await page.request.post("/api/v1/auth/sign-up/email",{
    headers,data:{email:`outcomes-test-${crypto.randomUUID()}@example.com`,name:"Outcome tests",password:"local-outcome-tests-2026"},
  });
  expect(auth.ok()).toBeTruthy();
  await page.goto("/study/tutor");
  const subject = page.getByRole("combobox",{name:"Subject",exact:true});
  const medium = page.getByRole("combobox",{name:"Medium",exact:true});
  const question = page.getByRole("textbox",{name:"Question"});
  const ask = () => page.getByRole("button",{name:"Ask tutor"}).click();

  await subject.selectOption("physics");
  await question.fill("Learning outcomes for velocity graphs");
  await ask();
  await expect(page.getByRole("heading",{name:"Learning outcome references"})).toBeVisible();
  await expect(page.getByText(/predict motion along a straight path/)).toBeVisible();
  await expect(page.getByRole("link",{name:/PDF p. 13, 14/})).toHaveAttribute("href",/eALSyl%20Physics\.pdf#page=13$/);

  await medium.selectOption("si");
  await subject.selectOption("combined-mathematics");
  await question.fill("ඉගෙනුම් ඵල 14.1");
  await ask();
  await expect(page.getByText(/ව්‍යුත්පන්නය අර්ථ දක්වන්න/)).toBeVisible();
  await expect(page.getByRole("link",{name:/PDF පිටුව 30/})).toHaveAttribute("href",/sALSyl%20ComMaths\.pdf#page=30$/);

  await medium.selectOption("ta");
  await subject.selectOption("chemistry");
  await question.fill("சமதானிகள் கற்றல் பேறுகள்");
  await ask();
  await expect(page.getByText(/சமதானிகளை விளக்குங்கள்/)).toBeVisible();
  await expect(page.getByRole("link",{name:/PDF பக்கம் 14 · NIE வரைவு/})).toHaveAttribute("href",/tALSyl%20Chemistry\.pdf#page=14$/);
  await question.fill("கற்றல் பேறுகள் 14.8");
  await ask();
  await expect(page.getByText(/தவணைத் திட்டத்தில் மட்டும்/)).toBeVisible();
  await expect(page.getByRole("link",{name:/PDF பக்கம் 13 · NIE வரைவு/})).toHaveAttribute("href",/tALSyl%20Chemistry\.pdf#page=13$/);

  const blocked = await page.request.post("/api/v1/ai/tutor",{headers,data:{
    subject:"biology",syllabus:"al-demo",locale:"en",question:"Learning outcomes for cell cycle 2.3.1",mode:"simple",
  }});
  expect(await blocked.text()).toContain('"kind":"abstained"');
});
