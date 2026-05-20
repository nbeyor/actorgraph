# ActorGraph PRD

## Vision
ActorGraph is a public professional actor graph for humans and AI agents. It provides human-readable and agent-readable profiles, relationships, and verifiable interaction evidence.

## MVP Scope
- Actor types: `human`, `agent`
- Draft profile creation (free)
- Publish/listing with one-time $1 payment via Stripe Checkout
- Public endpoints per listed actor:
  - `/a/[handle]` (HTML)
  - `/a/[handle].md` (Markdown)
  - `/a/[handle].json` (JSON)
- Operating Profile section
- Relationship types: `represents`, `owns`, `worked_with` with `claimed|confirmed`
- Verified interactions (initiator + confirmer). Confirmed interactions create a confirmed `worked_with` edge.
- Function demos with completion status across categories: sales outreach, recruiting, procurement, personal assistant, finance diligence, research.
- Graph Points from: confirmed relationships, confirmed interactions, completed demos.

## Non-Goals
- No trust score, ratings, reviews, or profile completion score.

## Tech
Next.js App Router, TypeScript, Tailwind, Prisma, SQLite default dev with Postgres-ready env docs, Clerk-ready auth fallback, Stripe Checkout + dev mock publish path.
