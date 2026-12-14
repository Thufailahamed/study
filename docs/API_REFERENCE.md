# Route and API inventory

The public app exposes the learning overview and catalogue at `/`, subject pages at `/subjects/[id]`, and account entry at `/login`. The learner interface links to `/study/[section]`. The API contract is at `/api/v1/openapi.json`.

| Implemented route | Audience |
| --- | --- |
| GET /api/v1/health | Public |
| GET /api/v1/catalogue | Public, published curriculum |
| GET /api/v1/subjects/{id} | Public, published curriculum |
| GET /api/v1/search | Public, published learning content |
| GET/POST /api/v1/auth/* | Better Auth |
| GET /api/v1/student | Signed in |
| PUT /api/v1/enrollment | Signed in |
| PUT /api/v1/progress/{id} | Signed in |
| POST /api/v1/practice/{id} | Public preview and signed-in tracking |
| PUT /api/v1/review/{id} | Signed in |
| GET /api/v1/admin/audit | Permission and privileged access gates |

Later API domains are listed in the roadmap. Same-origin requests preserve cookies and request identifiers. Personalized responses use private no-store.

Additional implemented routes include `/notebook`, `/assessments`, `/attempts`, `/ai/status`, `/ai/tutor` and `/admin/editorial`. The generated OpenAPI document is authoritative for request and response schemas. Authentication provider routes use Better Auth's own validation. The tutor's SSE sequence can emit a status, validated answer or failure event.

`GET /api/v1/study-plans` returns suggested sessions for the next seven Sri Lankan calendar days. It derives candidates from the signed-in learner's enrollment, unfinished published lessons, daily study minutes and available weekdays. An authoritative configured exam date limits the plan.

Published resource listings use `GET /api/v1/resources`; files use `GET /api/v1/resources/{id}/file`. A resource tagged registered requires a student session. Recorded lesson metadata and short-lived Stream player URLs require a session and a published, unexpired video record. See `/lessons/{id}/videos` and `/videos/{id}/playback`.

`GET /api/v1/curricula/{id}/subjects/{subject}` returns the source document and ordered published outline rows for the requested locale. The 2017 NIE import is scoped to A/L and supports English, Sinhala and Tamil. Each row carries its period count, source page, detailed competency links and any proposed term-plan-only references. The source includes a draft marker where applicable. The generic subject detail continues to display the demo workspace when that subject has a demo offering.

`GET /api/v1/ai/status` reports whether the local verified corpus is available and returns `sources` or `generated` for the configured capability. `POST /api/v1/ai/tutor` answers with SSE payloads marked `sources`, `generated`, or `abstained`. A model configuration cannot bypass publication scope or source matching.

Detailed competency records expose `learning_outcomes` with the PDF pages, mapping precision, and any selected summaries with their own source page. Plan references have `learning_outcomes: null`. The tutor emits `evidence: "learning-outcomes"` for outcome lookups and keeps results in the requested syllabus, subject, topic and medium. Explicit outcome lookups use the verified map and curated summaries without model calls.

`GET /api/v1/ai/practice/{topic}/{code}` returns the original practice prompt, worked solution steps and NIE citation for a mapped outcome. A signed-in request supplies `subject`, `syllabus` and `locale`. The topic and code together distinguish repeated codes in Combined Mathematics. The citation inherits the edition's Draft status and lists its mapped PDF pages.
