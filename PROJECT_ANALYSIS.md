# Luma Education Platform — Full Project Analysis

> **Workspace:** `c:\Users\itsme\OneDrive\Desktop\study`  
> **Analysis Date:** 2026-12-15

---

## 1. What Is This Project?

**Luma** (`education-platform`) is a full-stack, multi-platform study workspace built primarily for **Sri Lankan G.C.E. Advanced Level (A/L)** students, with mobile UI scaffolding extending down to Primary (Grades 1–5), Grade 5 Scholarship, Junior Secondary (Grades 6–9), and G.C.E. Ordinary Level (Grades 10–11).

It is organized as a **pnpm + Turborepo monorepo** targeting **Cloudflare Workers / D1 / R2** on the backend and web, and **Expo (React Native)** on iOS and Android.

### Monorepo Architecture

| Path | Stack & Purpose |
| --- | --- |
| [`apps/web`](apps/web) | **Next.js App Router** (OpenNext for Cloudflare Workers). Public marketing/syllabus pages, student dashboard, study planner, notebook, flashcards, AI tutor UI, editorial CMS, and interactive past-paper/assessment runner. Proxies `/api/v1/*` to the API Worker. |
| [`apps/api`](apps/api) | **Hono + `@hono/zod-openapi`** REST/OpenAPI Worker (`study-api` / `luma-api`). Owns Better Auth, Cloudflare D1 (`DB`), Cloudflare R2 (`RESOURCES` & `PAPERS` `luma-past-papers`), past papers, assessments, study planner, leaderboard, rewarded-ad callbacks, editorial workflow, and AI tutor endpoints. |
| [`apps/mobile`](apps/mobile) | **Expo SDK 58 + Expo Router** (`lk.luma.study`) iOS & Android app. Shares Better Auth (`@better-auth/expo`, `luma://`) and the Hono API. Supports offline PDF downloads, study notes (`en`/`si`/`ta`), interactive lessons, weekly leaderboard, Google Mobile Ads (banner/native/app-open/rewarded), and **Luma Premium** via RevenueCat. |
| [`apps/jobs`](apps/jobs) | **Cloudflare Worker placeholder** for async queue/background jobs. Currently returns `404` for all requests with no active handlers. |
| [`packages/ai`](packages/ai) | AI tutor retrieval (`retrieval.ts`) and claim-level citation verification over the NIE 2017 curriculum corpus (`index.ts`). |
| [`packages/auth`](packages/auth) | Better Auth + Drizzle/D1 + Expo plugin configuration (`index.ts`). |
| [`packages/learning`](packages/learning) | Spaced-repetition scheduling (`nextReview`), objective MCQ scoring (`scoreChoice`), and role/permission helpers (`can`). |
| [`packages/curriculum`](packages/curriculum) | Curriculum mapping and helper utilities (`index.ts`). |
| [`packages/database`](packages/database) | D1/Drizzle database utilities (`index.ts`). |
| [`packages/config`](packages/config) | Shared configuration constants (`index.ts`). |
| [`infrastructure/`](infrastructure) | 39 D1 SQL migrations (`0001`–`0039`), NIE A/L 2017 curriculum JSONs/texts, and exam-archive manifests/assessments (`infrastructure/exam-archive/`). |
| [`scripts/`](scripts) | Local setup (`local-init.mjs`), role granting (`grant-local-role.mjs`), and syllabus map builders for Biology, Chemistry, Physics, and Combined Maths. |
| [`tests/`](tests) | 7 Vitest unit tests (`tests/unit/`) and 6 Playwright Chromium E2E tests (`tests/e2e/`). |

### Key Implemented Features

1. **Authentication & Enrollment**: Better Auth (email/password, lockout protection, Expo native support), stream & exam year selection, subject enrollment.
2. **A/L Curriculum & Study Notes**: NIE A/L 2017 English, Sinhala, and Tamil outlines, detailed competencies, learning outcomes, focus summaries, practice items, and rich study notes stored in D1.
3. **Past Papers Archive & Offline Downloads**: 770 PDFs stored in Cloudflare R2 (`luma-past-papers`) served via `GET /api/v1/papers` and `/papers/{id}/file`, with mobile offline storage, Quick Look/sharing, and rewarded-ad / Premium gating.
4. **Interactive Past-Paper Assessments**: Timed MCQ (Paper I) and Written (Paper II) exam engine with reading time, essay section limits (`essayLimits`), answer saving, sketch pad (`paperSketch`), and objective auto-scoring.
5. **Learning Tools**: Study planner (`/study-plans`, `/planner/events`), personal notebook (`/notebook`), spaced-repetition flashcards (`/review/{id}`), and cited AI tutor (`/ai/tutor`).
6. **Gamification & Monetization**: Daily-visit, paper-download, note-completion, and rewarded-ad points feeding a Sri Lanka-timezone weekly leaderboard (`/leaderboard`), plus AdMob SSV (`/api/v1/ads/admob/reward`) and RevenueCat `premium` entitlement.
7. **Editorial CMS**: Multi-role (author, reviewer, publisher) draft/review/publish workflow with audit logging (`/admin/editorial/*`).

---

## 2. What Papers Does It Contain Right Now?

The project holds past papers in **three distinct layers**:

### A. Live Downloadable PDFs in Cloudflare R2 (`luma-past-papers` — 770 PDFs)

Served by `apps/api/src/papers.ts` from the five `infrastructure/exam-archive/al-*-r2.json` manifests:

| Subject | Total PDFs | Years | English (`en`) | Sinhala (`si`) | Tamil (`ta`) |
| --- | ---: | --- | --- | --- | --- |
| **Physics** (`al-physics-r2.json`) | **150** | 1990–2026 | 11 QP, 8 MS, 4 PwA (23) | 36 QP, 29 MS, 5 PwA (70) | 32 QP, 22 MS, 3 PwA (57) |
| **Chemistry** (`al-chemistry-r2.json`) | **188** | 1990–2026 | 38 QP, 13 MS (51) | 53 QP, 31 MS (84) | 37 QP, 16 MS (53) |
| **Biology** (`al-biology-r2.json`) | **165** | 1990–2026 | 29 QP, 9 MS (38) | 56 QP, 21 MS (77) | 36 QP, 14 MS (50) |
| **Combined Mathematics** (`al-combined-mathematics-r2.json`) | **176** | 1990–2026 | 29 QP, 10 MS (39) | 81 QP, 26 MS (107) | 16 QP, 14 MS (30) |
| **ICT** (`al-ict-r2.json`) | **91** | 2011–2026 | 18 QP, 16 MS (34) | 18 QP, 16 MS (34) | 18 QP, 5 MS (23) |
| **Total in R2** | **770** | 1990–2026 | **185** | **365** | **220** |

*Legend: `QP` = Question paper, `MS` = Marking scheme, `PwA` = Paper with answers. (Note: A/L ICT was first examined in 2011.)*

### B. Interactive Online Assessments (`*.assessment.json` — 15 files, 27 papers)

Interactive digitised papers for timed online practice in `infrastructure/exam-archive/`:

1. **Physics — English Medium (8 files, 13 papers)**
   - **2020 New**: Paper I (50 MCQ, 120m) & Paper II (10 Written, 180m)
   - **2020 Old**: Paper I (50 MCQ, 120m)
   - **2021**: Paper I (50 MCQ, 120m) & Paper II (10 Written, 180m)
   - **2022**: Paper I (50 MCQ, 120m)
   - **2023**: Paper I (50 MCQ, 120m) & Paper II (10 Written, 180m)
   - **2024**: Paper I (50 MCQ, 120m) & Paper II (10 Written, 180m)
   - **2025**: Paper I (50 MCQ, 120m)
   - **2026**: Paper I (50 MCQ, 120m) & Paper II (10 Written, 180m)
   - Includes full text transcriptions, worked explanations, and **1,050 cropped WebP diagram/question images** in `apps/web/public/papers/`.

2. **Chemistry — English Medium (7 files, 14 papers)**
   - **2020, 2021, 2022, 2023, 2024, 2025, 2026**: Paper I (50 MCQ, 120m) & Paper II (10 Written, 180m) for each year.
   - Uses PDF `regions` (`50` MCQ + `10` Written per year) and marking-scheme page references rather than full text transcriptions.

### C. Catalogued Metadata Archive (`al-1997-2026.json`)

- Contains **931 records** across **67 A/L subjects** (1997–2026) plus **707 question locators**.
- Breakdown: 697 Question paper listings, 145 Marking schemes, 55 Papers with answers, 34 Question papers (`si`: 603, `ta`: 275, `en`: 53).
- **Important**: In `apps/api/src/papers.ts` (`publishedArchiveSubjects = new Set(["Physics"])`), the **895 non-Physics records (66 subjects)** are currently **filtered out** and not served by `/api/v1/papers`.

---

## 3. What Is Missing Across the Entire Project?

### 3.1 Missing Past Papers & Marking Schemes (1990–2026)

From `missing.md` and the R2 manifests, the following PDFs are still missing for the 5 core R2 subjects:

| Subject | Medium | Missing Question Papers | Missing Marking Schemes |
| --- | --- | --- | --- |
| **Physics** | `en` | 1990–2011, 2013–2014 | 1990–2011, 2013–2014, 2023, 2026 |
| **Physics** | `si` | None | 2002, 2005, 2026 |
| **Physics** | `ta` | 1992, 1994 | 1990–1999, 2002, 2026 |
| **Chemistry** | `en` | None | 1990–2011, 2017, 2023 |
| **Chemistry** | `si` | None | 2001–2005, 2026 |
| **Chemistry** | `ta` | None | 1990–2009, 2026 |
| **Biology** | `en` | 1990–1999 | 1990–2012, 2014–2015, 2017, 2022, 2026 |
| **Biology** | `si` | None | 1990–2000, 2002–2005, 2026 |
| **Biology** | `ta` | 1990–1993 | 1990–2011, 2026 |
| **Combined Maths** | `en` | 1990–1999 | 1990–2010, 2012–2013, 2015, 2023, 2025–2026 |
| **Combined Maths** | `si` | None | 1990–1999, 2026 |
| **Combined Maths** | `ta` | 1990–2009, 2012–2014 | 1990–2009, 2019, 2023, 2026 |
| **ICT** *(from 2011)* | `en` | None | None |
| **ICT** *(from 2011)* | `si` | None | 2024, 2026 |
| **ICT** *(from 2011)* | `ta` | None | 2011–2018, 2022–2023, 2026 |

- **62+ Other A/L Subjects**: Subjects catalogued in `al-1997-2026.json` (Accounting, Economics, Business Studies, Engineering Technology, SFT, Arts, Languages, etc.) have **no R2 PDFs** and are hidden by `publishedArchiveSubjects` in `apps/api/src/papers.ts`.

### 3.2 Missing Interactive Assessments

- **Biology, Combined Mathematics, and ICT**: Zero interactive `.assessment.json` papers exist.
- **Sinhala & Tamil mediums**: Zero interactive assessments exist for any subject (only English Physics & Chemistry 2020–2026 exist).
- **Physics Paper II gaps**: `2020-old`, `2022`, and `2025` are missing Paper II interactive assessments.
- **Chemistry text transcriptions**: All 7 Chemistry assessment files (`2020–2026`) have `0` text transcriptions and rely solely on PDF region crops.
- **Written Paper Marking**: Paper II supports answer saving, sketch pads, and marking-scheme self-review, but has **no automated rubric or AI grading**.

### 3.3 Missing Study Notes & Curriculum Content

- **Combined Mathematics**: Has **no study notes or rich notes migrations** at all (`0020`–`0039` skip Combined Maths).
- **ICT**: Has **English (`en`) study notes & rich notes only** (`0038`–`0039`); **Sinhala (`si`) and Tamil (`ta`)** notes are missing.
- **Other A/L Subjects**: Commerce, Technology, Arts, and General English are listed in `apps/mobile/src/lib/levels.ts` (`live: false`) with static outlines in `al.ts`, but have **no D1 content, study notes, or NIE corpus**.
- **Lower School Levels (Primary, Scholarship, Junior Secondary, O/L)**: Present in mobile UI (`levels.ts` and `apps/mobile/src/lib/syllabus/*.ts`) as static subject/grade outlines, with **no backend D1 lessons, notes, or past papers**.
- **Syllabus Editions**: Only the **NIE A/L 2017** syllabus corpus is imported; newer or alternate syllabus editions are not yet present.

### 3.4 Missing Technical, AI & Operational Features

- **Background Jobs (`apps/jobs`)**: Empty stub (`404`); no queue consumers, ingestion pipelines, or scheduled maintenance jobs.
- **AI Tutor**: Currently uses local D1/corpus lookup + optional Workers AI Gateway; missing **Vectorize** semantic search, automated PDF ingestion, content moderation, and academic evaluation at scale.
- **Auth & Account Lifecycle**: Missing verified email/OAuth provider tests, Turnstile UI, email verification & password recovery UI, production MFA, and account deletion/lifecycle flows.
- **Video & Media**: Schema for Cloudflare Stream exists (`0007_media.sql`), but live Stream verification, video entitlements, and creator uploads are incomplete.
- **Learning Engine**: Spaced repetition uses a simple interval algorithm rather than FSRS; missing editable study schedules and deeper outcome-level mastery analytics.
- **Billing, Licensing & Compliance**:
  - Web billing and entitlement ledger are missing; mobile RevenueCat (`luma_premium_monthly` / `luma_premium_quarterly`) and AdMob SSV require store credentials and EAS release verification.
  - `al-physics-r2.json` is missing `rights_holder` and `redistribution_permission` metadata fields (present in the other 4 R2 manifests), and commercial launch still requires verified content licensing.
- **Operations & Security**: Missing remote editorial access, privileged MFA, version history UI, guardian/institution portals, offline sync conflict resolution, load testing, and independent security audit.
