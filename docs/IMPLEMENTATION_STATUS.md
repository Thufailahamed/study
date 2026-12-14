# Implementation status

| Feature | Status and evidence | Remaining work |
| --- | --- | --- |
| Platform | Local Next.js App Router, Hono REST/OpenAPI and D1 with Drizzle-backed Better Auth. Worker configs in `apps/*/wrangler.jsonc`. | Provision cloud environments and complete release controls. Jobs Worker has no active queue handlers. |
| Sign-in and enrollment | Local browser flows for sign-up, stream selection and configurable year. `/auth/*`, `/student`, `/enrollment`; migrations 0001–0002. | Verified email and OAuth provider tests, Turnstile UI, verification and recovery UI, production MFA, account lifecycle. |
| Catalogue and lessons | Published D1 views, ordered subjects and levels, keyword search, draft JSON template, lesson completion. `/catalogue`, `/subjects/{id}`, `/search`, `/progress/{id}`. Local R2 document listing and delivery, optional signed Stream playback in migration 0007. NIE A/L 2017 English, Sinhala and Tamil references for four subjects, with 243 outlines, 1,113 detailed competency records and associated learning-outcome sections in migrations 0008–0011, exposed through `/curricula/{id}/subjects/{subject}`. Original sample lessons via `infrastructure/demo.sql`. | Broader outcome summaries, verified editions for other years, a final Tamil Chemistry source, licensed resources, live Stream verification, video entitlements, uploads, translations and marketing. |
| Editorial | Local multi-role draft/review/publish and audit events. `/admin/editorial/*`; migration 0005. | Remote editorial access, privileged MFA, version history UI, sourcing and moderation controls. |
| Practice and exams | Objective scoring, retry-safe timed attempts, assessed questions scoped separately from practice. `/practice/{id}`, `/assessments`, `/attempts`; migrations 0003–0004. | Full papers, rubric marking, ranking, offline submissions and grading moderation. |
| Learning records | Notebook, lesson completion, study preferences, weekly lesson suggestions, simple spaced repetition and learner-practice totals. `/notebook`, `/review/{id}`, `/study-plans`; migrations 0001 and 0006. | Rich notes, editable schedules, FSRS, mastery and recommendations. |
| AI tutor | Local cited source lookup over 243 outline entries, 1,113 detailed competency levels plus proposed term-plan references, 22 selected concept notes, and 48 selected outcome paraphrases. Optional Workers AI Gateway with claim-level citation checks and bounded usage. `/ai/tutor`; migrations 0005 and 0008–0011. | Live provider, broader approved corpus, vectors, ingestion, academic evaluation, moderation and additional tutor modes. |
| PWA | Web manifest and public offline fallback. | Browser installation and offline sync release validation. |
| Operations | CI build and test workflow, private-by-default D1 and web API proxy. | Billing, entitlement ledger, guardian and institution portals, production deployment, load testing and independent security review. |

Verified demo content and technical release are independent. This implementation remains a local demonstration of selected study and editorial flows.

## Verification

Type checking, lint, seven unit tests, eight Chromium end-to-end tests, the Next.js production build, Wrangler dry runs and the OpenNext build passed. A local Cloudflare runtime smoke test confirmed catalogue access through the API service binding and the public offline fallback. A draft import was exercised with the training example. All 12 official NIE documents were fetched and matched against the pinned source fingerprints. Curriculum and tutor tests cover official PDF anchors, scope isolation, missing evidence, localized outcome summaries and multi-page outcome references. Live AI inference, remote Workers and commercial readiness remain unverified.
