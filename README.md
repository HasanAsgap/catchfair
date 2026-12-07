# CatchFair — Today's catch, fairly priced

A daily-catch marketplace and transparent price reference for small-scale
fishers. Built for the **AWS Amplify Your Ideas Hackathon** (Builder Center),
category **Commercial Potential** (`#commercial-potential`).

Live app: *(Amplify URL — added after deploy, Round 2)*
Builder Center: https://builder.aws.com/community/@hasanasgap

## The problem

The fisher who catches the fish rarely sets the price. A middleman buys at
dawn, resells at noon, and the fisher never learns what the fish was really
worth. In Lekok, Pasuruan (East Java, Indonesia), small-scale fishers sell
through informal chains with no public price at all.

## How CatchFair works

1. **Fisher posts the catch** — species, kilos, price per kilo, landing
   site. Under a minute on a phone.
2. **Everyone sees the fair price** — the price reference is the **median**
   of today's listings per species. A median, not an average, so one outlier
   cannot move it. Fishers and buyers see the same number.
3. **Buyer reserves, pays cash on pickup** — no payment inside the app, no
   fees, no account needed to browse.

Seed community: KUB Nelayan "Bintang Sejahtera", a small-scale fishing group
in Lekok, Pasuruan. If the board works there, the same board works for any
landing site.

Species on the board (10): Tongkol, Cakalang, Layang, Kembung, Selar, Teri,
Cumi, Udang, Bandeng, Kakap.

## Tech

**Round 1 (this repo, demo):** Next.js 15.5.29 (App Router, React 19,
TypeScript). Listings live in the browser (localStorage), so the app runs
and builds with no AWS account. The board, the median math, the post form
and the reservation flow all work end to end. Times are shown in WIB
(Asia/Jakarta).

**Round 2 (target, after the AWS account exists):** AWS Amplify Gen 3.

- **Hosting:** Next.js 15 (App Router, SSR) on Amplify Hosting, global CDN.
- **Database:** managed PostgreSQL 17 — tables defined as SQL migrations in
  `amplify/migrations/` (see `20261207180500_create_catchfair_tables.sql`).
- **Auth:** sign-in via Amplify managed auth (Better Auth, per the skill's
  backend-auth template) on `/post` — browsing stays public.
- **Data API:** auto-generated PostgREST-compatible HTTPS endpoints over the
  same Postgres tables.
- **Skill:** the Amplify skill from the AWS Agent Toolkit for AWS
  (`aws agent-toolkit add-skill --skill-name aws-amplify`). Status: the
  canonical install is **not yet done** — it failed from this VM in Round 1
  (proxy + SSL errors); a reference copy of the skill lives in the goal's
  `hidden_files/amplify-skill/`. The install must be retried from a network
  where the Agent Toolkit API is reachable, and its terminal output kept as
  the submission proof. See `docs/DEPLOY-RUNBOOK.md` §1.

Round 2 swaps `lib/store.ts` for the Amplify Data API behind the same
function names — pages do not change. No S3, no Bedrock, no paid AWS
service is used.

## Rubric mapping (25% each)

- **Impact:** a real problem for a real underserved community, with a
  measurable mechanism (public median price vs. hidden middleman price).
- **Technical execution:** a real full-stack app on Amplify — hosting +
  Postgres + auth + Data API — with a working reservation flow.
- **Communication quality:** this README, a 500+ word article, and a
  sub-3-minute demo video showing the app in action (all part of the
  submission package).
- **Originality:** a daily-catch board with a public median price reference
  for Indonesian artisanal fishers, built on the Amplify Gen 3 stack.

## Run locally (Round 1 demo)

```bash
bun install   # or: npm install
bun run dev   # or: npm run dev
bun run build # production build — 7/7 pages generated (Next.js 15.5.29)
```

## Cost to run

The app is designed to stay within the Amplify Basic plan and uses no S3,
Bedrock or other paid AWS service. Do not take a cost promise from this
README: confirm the current plan and pricing on the Amplify pricing page
(https://aws.amazon.com/amplify/pricing/) before stating a cost, and do not
promise the backend will not pause — keep a weekly uptime check during
judging (Jan–Feb 2027) and wake the app if it paused.

## Honesty notes

- **Seed data is fictional demo data.** The 10 species are real; the 10
  listings (fishers Slamet, Sugeng, Mulyadi, Sari, Budi) are fictional
  examples — no real person's data is used. Real fishers replace them at
  launch. The "vs yesterday" column compares today's median with
  yesterday's median; in the demo, yesterday's medians are seed values so
  the column has a baseline, and in production they come from the database.
- **Similar apps exist elsewhere** (Local Catch in the US, Fair Fish in
  Australia, FISH MARKET in Japan). CatchFair is original code for a
  different market — Indonesian artisanal fishers — with a public median
  price reference as its core mechanism. It does not copy any of them.

## Deploy

See `docs/DEPLOY-RUNBOOK.md`. Deploying needs an AWS account (a hand step:
account + credentials). The runbook lists every command.
