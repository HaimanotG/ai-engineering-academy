# AI Engineering Academy — project rules

## What this is
A local-first course site (React 19, TypeScript, Vite, Tailwind 4, MDX) that teaches AI engineering
with Python and FastAPI. It started as a copy of backend-engineering-academy. Reuse that engine.
The course content changes; the app architecture does not.

## Learner
An experienced TypeScript/Node engineer, learning Laravel in a sister course, who has built agent
features before. Do not explain programming basics. Explain what differs, why, and what breaks in production.

## Project taught through
RetailOS Copilot: a FastAPI AI service for a multi-tenant inventory and procurement platform
(invoice extraction, cited Q&A, approval-gated purchase-order agent).

## Commands
- pnpm install | pnpm dev | pnpm validate | pnpm test | pnpm build | pnpm verify
- uv run --project examples pytest
- uv run --project examples ruff check . && uv run --project examples pyright

## Content rules
- Content lives in content/, never hard-coded in React components.
- module.json is the source of truth. A lesson is "available" only when its MDX is complete.
- Every Python snippet of more than a few lines must exist in examples/mNN/ and be covered by a test.
  Tests never call a paid API: use fakes or recorded responses.
- Library APIs change fast. Before writing about a library, fetch its current docs and pin the version
  in examples/pyproject.toml. Never write an API from memory. Never invent a URL, benchmark or price.
- If something cannot be verified, say so in your report instead of writing it as fact.
- Lesson section order: What this lesson will give you; The real-world problem; concepts and internals;
  Python vs TypeScript (or FastAPI vs Laravel); Step-by-step; Production-shaped code; Trade-offs;
  Common mistakes; Testing; Challenge; Knowledge check; Summary; Further reading.
- Lab section order: Business context; Requirements; Step-by-step; Acceptance criteria; Testing;
  Progressive hints; Trade-offs; Common mistakes; Submission.
- Plain, direct English. No filler. 1,800–3,000 words per lesson.

## Engineering rules
- Storage key is "aiea:state:v1" and redirect key "aiea:redirect". Both sites share the
  haimanotg.github.io origin, so reusing "bea:*" would corrupt the other course's progress.
- Never commit API keys or .env files.
- One module per change. Do not start the next until validate, tests and build pass.
