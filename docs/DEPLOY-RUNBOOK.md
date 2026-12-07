# CatchFair — Deploy runbook (Amplify Gen 3, Basic free tier, $0)

## Blocker (hand step, AL)

Deploying needs an **AWS account** with credentials in this environment.
There is no AWS account/credentials in the VM as of Round 1 (7 Dec 2026):
`aws sts get-caller-identity` has no credentials configured. Creating an
AWS account needs AL: sign up at aws.amazon.com with aldyfitry67@gmail.com,
verify email, and add a payment method (AWS requires a card for account
verification even on the free tier). **Do not create the account with a
different email, and never put card details in chat.** Once the account
exists, configure credentials (`aws configure`) and continue below.

## 0. Prereqs (done in Round 1)

- AWS CLI v2 installed (user-local): `~/.local/bin/aws`, version 2.43.3.
  (`aws amplifygen3 help` needs groff/mandoc for its pager — use
  `aws amplifygen3 <command> --help` output or the docs instead.)
- Node.js 24.22.1, npm 10.9.4, bun 1.4.4.
- GitHub repo: https://github.com/HasanAsgap/catchfair (public).

## 1. Install the Amplify skill (proof for submission requirement #1)

Canonical command (AWS Agent Toolkit):

```bash
aws agent-toolkit add-skill --skill-name aws-amplify
# then restart the agent
```

Status 7 Dec 2026 (Round 1): **NOT completed from this VM.**
- Via the VM proxy: `Failed to connect to proxy URL: http://...@hatch-egress-proxy:3128`.
- Direct (proxy vars unset): `SSL validation failed for
  https://agent-toolkit.us-east-1.api.aws/skills/aws-amplify/latest
  [SSL: WRONG_VERSION_NUMBER]`.
- Fallback tried: `npx skills add aws/agent-toolkit-for-aws --skill
  aws-amplify -a claude-code` — KILLED (SIGTERM) after ~109 min, no output,
  no skill directory created. The VM's network cannot reach what that
  command needs in a reasonable time.
- Reference copy saved instead: the skill's SKILL.md + 20 reference files
  (fetched from https://github.com/aws/agent-toolkit-for-aws,
  path skills/core-skills/aws-amplify/) live in the goal's
  hidden_files/amplify-skill/. That is NOT an install — it is a reference
  copy so Round 2 can follow the skill's exact commands. The canonical
  install must still be retried from a network where
  agent-toolkit.us-east-1.api.aws is reachable, and its terminal output
  kept as the submission proof.

## 2. Create the Amplify app (needs AWS credentials)

```bash
cd work/catchfair            # the repo (after scaffold files are moved in)
aws amplifygen3 app list     # credentials check (skill's canonical check)
aws amplifygen3 create --name catchfair   # detects Next.js, writes amplify.jsonc
aws amplifygen3 local init --type fullstack   # local stack: Postgres + auth + Data API
aws amplifygen3 local run    # starts the local backend + the dev server
# in a second shell, create the migration file, then paste the SQL from
# amplify/migrations/20261207180500_create_catchfair_tables.sql into it:
aws amplifygen3 local migration create --description "create catchfair tables"
aws amplifygen3 local migration apply   # needs the local stack running
aws amplifygen3 deploy       # preview deploy; prints the preview URL
# production only with AL's yes (skill Critical Rule 3):
aws amplifygen3 deploy -e production
```

Notes: Next.js 15.5.29 is inside the adapter's supported range (15.5.15+
on 15.x). The adapter is `@aws-amplifygen3/adapter-nextjs` (the build
command in amplify.jsonc, output `.amplify`). Node.js 24.22.1 is installed
(22.12+ required for a backend). Never edit an applied migration; a schema
change is a new `local migration create` file. `deploy` applies
destructive SQL without asking — get AL's go-ahead before a production
deploy that drops or rewrites data.

## 3. Wire the app to the backend (Round 2)

- Replace `lib/store.ts` (localStorage) with Data API calls behind the
  same function names (`useCatches`, `addCatch`, `reserve`). Pages do not
  change.
- Replace the `YESTERDAY_MEDIAN_IDR` constant in `lib/data.ts` with a
  query over yesterday's listings.
- Add sign-in (Better Auth via Amplify) to `/post` — browsing stays public.

## 4. Cost guardrails (per the Amplify skill's what-not-to-do)

- Do NOT estimate the cost from Cost Explorer (it shows the whole
  account's charges, not this app's). Quote prices and plan allowances
  only from the Amplify pricing page
  (https://aws.amazon.com/amplify/pricing/) and copy none into the app's
  files. No command shows which plan the account is on — say so, do not
  guess a plan or a cost, and do not promise the backend will not pause.
- During judging (Jan–Feb 2027) keep a weekly uptime check on the live
  URL and wake the app if it paused.
- Do not add S3, Bedrock or any other AWS service — those bill separately
  at standard rates.

## 5. Submission checklist (before 16 Jan 2027 14:59 WIB)

- [ ] Amplify skill install proof (step 1)
- [ ] Live public Amplify URL, reachable during judging
- [ ] GitHub repo + README (this file)
- [ ] Demo video < 3 minutes, app in action
- [ ] Article 500+ words (overview, problem, aha moment, tip/resource,
      what was learned / would do differently, cost to run)
- [ ] Category tag `#commercial-potential` on the Builder Center project
- [ ] Original work, never published before
- [ ] Re-judge Neon/Argon ≥ 95 before submit
