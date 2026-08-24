# Arcline — Agentic AI Platform for Brand & Business Management

## Overview
Arcline gives solo founders and small business owners one place to run
marketing, logistics, market intelligence, and strategic advisory —
handled by specialized autonomous AI agents instead of a full team.

## Core Agents
- **Marketing Agent** — generates on-brand content, schedules posts, handles customer responses
- **Logistics Agent** — monitors stock, sends vendor RFQs, tracks deliveries
- **Scout Agent** — scrapes competitor data, produces positioning reports
- **Business Advisor** — synthesizes agent outputs into strategic recommendations

## Tech Stack
- Frontend: React (Vite) + TypeScript
- Backend: Node.js + Express
- Database: PostgreSQL + Prisma
- AI Layer: Claude/GPT-4 APIs, with open-source fallbacks (LLaMA/Mistral) as needed
- Scraping: Node.js + Playwright (Scout Agent)
- Integrations: Meta, Instagram, LinkedIn APIs

## Roadmap Note
Scout Agent starts in Node + Playwright. Once competitor-data analysis
needs grow (trend detection, sentiment, categorization), a Python service
(pandas/spaCy) may be added as a separate microservice that the Express
backend calls over HTTP.

## Conventions
- Commits: Conventional Commits (feat, fix, docs, chore, refactor)
- Branching: main + feature branches
- Code style: ESLint + Prettier

## Rules Learned (FE-04)

- **Backend validation must check format, not just truthiness.**
  `if (email && password)` is not validation — it accepts whitespace,
  garbage strings, and any non-empty value. Every endpoint accepting
  user input must validate actual format/type (e.g. regex for email)
  server-side, even if the client already validates.

- **All form inputs must trim and reject whitespace-only values.**
  Native HTML `required` does not catch `"   "` as empty. Explicit
  `.trim() !== ''` checks are required on both client and server for
  any required field.

- **No form or endpoint is done without passing tests.** Every new
  form/validation change requires Jest tests covering the validation
  rules and error states before being considered complete — a form
  that "looks like it works" in manual testing is not sufficient
  (see: round one's fake-auth bug, which was invisible without
  reading the code).

- **Error messages must never reveal which field failed** on
  authentication endpoints (e.g. "Incorrect email or password.", not
  "Email not found").