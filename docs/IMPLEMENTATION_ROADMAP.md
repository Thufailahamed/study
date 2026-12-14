# Implementation roadmap

| Stage | Deliverable and exit condition |
| --- | --- |
| 1 | Worker separation, versioned D1, auth, permission gates, public and learner shells, publication-aware academic catalogue |
| 2 | Enrollment and learner progress, author/reviewer separation, licensed library and authorized Stream playback |
| 3 | Ingestion, source retrieval, citations, usage limits and academic tutor evaluation |
| 4 | Question bank, idempotent submissions, authoritative exam timing, rubric-based marking and moderation |
| 5 | Outcome-level mastery, planning, notebook and spaced repetition |
| 6 | Billing ledger and verified webhooks, portal isolation, institutional and guardian consent workflows |
| 7 | Resilient offline sync, notifications, advanced tools and translation approvals |
| 8 | Accessibility, security and load reviews, provisioning, staged release, recovery rehearsal |

## Feature dependencies

```mermaid
flowchart LR
  Auth --> Progress
  Auth --> CMS
  Curriculum --> CMS
  CMS --> Publishing
  Publishing --> Library
  Publishing --> Retrieval
  Library --> Retrieval
  Retrieval --> Tutor
  Publishing --> Assessment
  Assessment --> Mastery
  Mastery --> Planner
  Auth --> Billing
  Billing --> Entitlements
  Entitlements --> Tutor
  Entitlements --> Video
```

Officials and rights holders supply reference material. Academic reviewers establish scope, translations and coverage independently of technical release milestones.
