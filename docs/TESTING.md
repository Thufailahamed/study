# Testing

Run `pnpm lint`, `pnpm check`, `pnpm test`, `pnpm setup`, `pnpm exec playwright install chromium`, and `pnpm test:e2e`. The browser tests use real local Wrangler D1 and the Next.js API proxy. They expect a local demo seed and can reuse the development servers. Each registration uses a unique synthetic email.

The tests cover public curriculum visibility, lesson search, scoring, sign-up, enrollment, progress, review scheduling, assessment answer isolation and submission, private notebook access, and mobile navigation. Extend the suite for provider callbacks, recovery, institution isolation, operational performance, accessibility, and multilingual academic evaluation before commercial release.

The local editorial integration test registers three synthetic accounts, uses local role assignment, and verifies that the lesson becomes public only after review and publication. It archives its temporary lesson when finished. The tutor unit tests use a provider double to verify citation allowlisting without a live inference call.
