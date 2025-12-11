# Bricabroc Monorepo

A pnpm-workspaces monorepo with:

- **Next.js 14** web app (App Router + Tailwind) in `apps/web`
- **Node.js/Express** API in `apps/api`
- **Prisma + PostgreSQL** wired in the API
- Shared, validated environment variables via **Zod** in `packages/env`

## Requirements

- Node.js **20+**
- pnpm (via Corepack): `corepack enable`
- PostgreSQL (local or hosted)

## Getting started (local)

1. Create your env file:

```bash
cp .env.example .env
```

2. Install dependencies:

```bash
pnpm install
```

3. Initialize the database (choose one):

- Push the schema (fastest for local dev):

```bash
pnpm --filter @bricabroc/api db:push
pnpm --filter @bricabroc/api db:generate
```

- Or create and run a migration:

```bash
pnpm --filter @bricabroc/api db:migrate
```

4. Start the stack:

```bash
pnpm dev
```

- Web: http://localhost:3000
- API: http://localhost:3001/health

The web homepage will attempt to fetch branding data from the API to confirm end-to-end wiring.

## Useful scripts

- `pnpm dev` – run web + api
- `pnpm lint` – lint all workspaces
- `pnpm typecheck` – typecheck all workspaces
- `pnpm build` – build all workspaces
- `pnpm ci` – format check + lint + typecheck + build

## Deployment

### Web (Vercel)

1. Create a new Vercel project from this repo.
2. Set **Root Directory** to `apps/web`.
3. Set **Install Command** to `pnpm install`.
4. Set **Build Command** to `pnpm --filter @bricabroc/web build`.
5. Add environment variables:

- `NEXT_PUBLIC_API_URL` = your deployed API base URL (e.g. `https://bricabroc-api.up.railway.app`)

Vercel will handle Next.js output automatically.

### API (Railway)

Recommended approach: deploy the API service from the repo using the Dockerfile at `apps/api/Dockerfile`.

1. Create a new Railway project.
2. Add a **PostgreSQL** database.
3. Create a new service from this repo and configure it to use the Dockerfile:
   - Dockerfile path: `apps/api/Dockerfile`
4. Configure environment variables:

- `DATABASE_URL` (from Railway Postgres)
- `CORS_ORIGIN` = your Vercel web URL (e.g. `https://bricabroc.vercel.app`)

If you use migrations, run them during deploy (example start command):

```bash
pnpm --filter @bricabroc/api db:deploy && pnpm --filter @bricabroc/api start
```

## Project layout

- `apps/web` – Next.js (App Router) + Tailwind
- `apps/api` – Express + Prisma
- `packages/env` – shared Zod env schemas
