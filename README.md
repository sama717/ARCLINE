# Arcline

**An agentic AI platform for brand & business management.**

Arcline gives solo founders and small business owners one place to run
their entire operation — marketing, logistics, competitor intelligence,
and strategy — handled by specialized AI agents that work autonomously,
so founders can focus on growth instead of managing tools.

## The Problem

Most businesses worldwide are small or solo-run. Founders spend most of
their time working *in* the business instead of *on* it — juggling
branding, marketing, logistics, and strategy alone, with no unified
system and no team to lean on. It's a major reason so many small
businesses stall or fail early.

## The Solution

Arcline replaces fragmented tools with a single dashboard powered by
four autonomous agents:

- **Marketing Agent** — generates on-brand content, schedules posts, handles customer responses
- **Logistics Agent** — monitors stock, sends vendor RFQs, tracks deliveries
- **Scout Agent** — scrapes competitor data and produces positioning reports
- **Business Advisor** — synthesizes agent outputs into clear, strategic recommendations

Each business onboards with its brand identity, product catalog,
pricing, and past performance data, so every agent output is specific
to that business — not generic.

## Tech Stack

- **Frontend:** React (Vite) + TypeScript
- **Backend:** Node.js + Express
- **Database:** PostgreSQL + Prisma
- **AI Layer:** Claude / GPT-4 APIs, with open-source fallbacks (LLaMA / Mistral)
- **Scraping:** Node.js + Playwright (Scout Agent)
- **Integrations:** Meta, Instagram, LinkedIn APIs

## Who It's For

- Startup founders managing everything solo
- Entrepreneurs who can't afford a full team of specialists
- Small businesses overwhelmed by disconnected tools
- Anyone with a product and a vision but no operational infrastructure

## Status

🚧 Early development — capstone project, actively being built.

## Getting Started

### Prerequisites
Node.js (v18+ recommended)
PostgreSQL database instance
API Keys for Anthropic (Claude) and/or OpenAI (GPT-4)

### Setup Instructions

1. **Clone the repository:**
    git clone https://github.com/your-username/arcline.git
    cd arcline

2. **Install dependencies:**
    npm install

3. **Configure Environment Variables:**
    Create a `.env` file in the root directory:
  Database
     DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"

  AI APIs
     ANTHROPIC_API_KEY="your-claude-api-key"
     OPENAI_API_KEY="your-openai-api-key"

  Port Configuration
     PORT=5000

4. **Initialize Database & Prisma:**
     npx prisma migrate dev --name init
     npx prisma db seed

 5. **Start the Development Servers:**
  Start backend
     npm run dev:server

  Start frontend
     npm run dev:client


More setup instructions coming soon as the project takes shape.

## License