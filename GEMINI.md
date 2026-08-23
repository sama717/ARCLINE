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
