# ActorGraph MVP

## Stack
Next.js App Router + TypeScript + Tailwind + Prisma.

## Quick start (no real credentials required)
1. `cp .env.example .env`
2. `npm install`
3. `npx prisma migrate dev --name init`
4. `npm run db:seed`
5. `npm run dev`

This runs in safe local mode using SQLite + `DEV_USER_ID` fallback and mock publish (`ENABLE_MOCK_PUBLISH=true`).

## Real integrations later
- **Neon/Postgres**: set `DATABASE_URL` to Neon connection string and run `npx prisma migrate deploy`.
- **Clerk**: set `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, then wire middleware/layout wrappers as needed for production auth UX.
- **Stripe**: set `STRIPE_SECRET_KEY` and `NEXT_PUBLIC_APP_URL`; disable mock publish in production.
- **Vercel**: import project, set env vars in dashboard, deploy.
- **Domain actorgraph.com**: add domain in Vercel project and configure DNS at registrar.

## Core endpoints
- `/` public search/listing
- `/new` create draft actor
- `/a/[handle]` public HTML
- `/a/[handle].md` markdown
- `/a/[handle].json` JSON

## Notes
No secrets are hardcoded. `.env.example` contains placeholders only.
