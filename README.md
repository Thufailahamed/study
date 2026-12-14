# Luma education platform

A web-first study workspace for Sri Lankan G.C.E. Advanced Level. The repository runs a Next.js frontend, an Expo mobile app ([apps/mobile](apps/mobile/README.md)), a separate Hono Worker, and Cloudflare D1. The product name defaults to Luma and can be set with `NEXT_PUBLIC_APP_NAME`.

## Run locally

Requires Node.js 24 and pnpm 11.21.0.

```sh
pnpm install --frozen-lockfile
pnpm setup
pnpm dev
```

Open [the study workspace](http://localhost:3000). Use the exact localhost origin for cookie and request-origin checks. Setup generates a development-only authentication secret, applies local D1 migrations and loads original, clearly marked demo content. The Hono Worker runs on port 8787. Local email registration works without a mail service.

- Browse English, Sinhala and Tamil NIE A/L outlines and study summaries for all 371 mapped competencies per medium in Biology, Chemistry, Physics and Combined Mathematics. The local tutor searches these summaries and cites the corresponding PDF pages. [Source details](docs/CURRICULUM_MODEL.md)
- Register to select subjects, mark lessons complete, save notes and schedule flashcard reviews.
- Start the demo assessment, save answers, resume an attempt and view objective marks after submission.
- Use the editorial workspace with separately assigned local author, reviewer and publisher accounts. [Content workflow](docs/CONTENT_MANAGEMENT.md)

## Verify

```sh
pnpm lint
pnpm check
pnpm test
pnpm exec playwright install chromium
pnpm test:e2e
pnpm build
pnpm --filter @study/web build:worker
```

See the [implementation status](docs/IMPLEMENTATION_STATUS.md), [architecture](docs/SYSTEM_ARCHITECTURE.md), [roadmap](docs/IMPLEMENTATION_ROADMAP.md), and [deployment guide](docs/DEPLOYMENT.md). The demonstration content is original and represents a small portion of A/L study. Commercial launch requires operational integrations, release testing and a verified, licensed catalogue.
