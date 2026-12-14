# Development setup

Use Node.js 24 and pnpm 11.21.0. Run `pnpm install --frozen-lockfile`, `pnpm setup`, and `pnpm dev` from the repository root. Setup creates the ignored `apps/api/.dev.vars` file when needed and initializes local D1. Work at port 3000 using the hostname localhost.

`pnpm db:migrate` applies checked-in SQL migrations to local D1. `pnpm db:seed` is a demonstration-only fixture. Keep preview and production resources and secrets in their own configurations.
