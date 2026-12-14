# AI Engineering Academy

A local-first learning platform for AI engineering with Python and FastAPI, taught
through **RetailOS Copilot** — the AI service for a multi-tenant inventory and
procurement platform (invoice extraction, cited Q&A, and an approval-gated
purchase-order agent). The curriculum starts with Python for TypeScript engineers,
moves through production FastAPI, LLM engineering, retrieval and agents, and ends
with AI production engineering and a deployed capstone.

The academy is a static React application. It has no backend and no authentication;
every piece of progress is stored in `localStorage`. Lesson code lives in
[`examples/`](examples/README.md) as a uv project with tests that never call a paid
API.

## Stack

- React 19, TypeScript 5.9, Vite 7
- Tailwind CSS v4 (CSS-first design tokens)
- MDX via `@mdx-js/rollup`, highlighted with Shiki through `rehype-pretty-code`
- Radix primitives in a shadcn-style component layer
- React Router 7, MiniSearch, Sonner
- Vitest for unit tests
- Python 3.13+ with uv, pytest, ruff and pyright for lesson examples

## Quick start

```bash
pnpm install
pnpm dev
```

Open the printed URL. The production build is:

```bash
pnpm build
pnpm preview
```

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the Vite dev server |
| `pnpm build` | Type-check and build for production |
| `pnpm preview` | Serve the production build |
| `pnpm typecheck` | TypeScript project check without emitting |
| `pnpm test` | Run the Vitest suite |
| `pnpm validate` | Check content integrity (slugs, files, milestones, assessments) |
| `pnpm test:python` | Run the Python example tests (`uv run --project examples pytest`) |
| `pnpm lint:python` | Ruff-check the Python examples |
| `pnpm typecheck:python` | Pyright-check the Python examples |
| `pnpm verify` | Validate, test, type-check, build, run Python checks and browser smoke tests |
| `pnpm smoke:routes` | Render every major route in headless Chrome |
| `pnpm smoke:interactions` | Check theme, ⌘K search and lesson completion persistence |
| `pnpm smoke:a11y` | Check mobile/desktop overflow, headings, labels and the mobile nav |

`smoke:*` expects a preview server at `http://localhost:4317` unless `SMOKE_BASE_URL`
is set. `pnpm verify` starts and stops its own preview server, and runs the Python
checks from `examples/`.

## Content model

Content lives in `content/` and is never hard-coded in React components.

```text
content/
  course.json                 Course title and framing
  stage-01/
    stage.json                Stage metadata and module order
    module-01/
      module.json             Authoritative module/lesson metadata
      lesson-01.mdx           Lesson body (added when the lesson is authored)
      ...
  labs/
    labs.json                 Lab metadata and filenames
    lab-01-*.mdx              Lab bodies (added when the lab is authored)
  assessments/
    stage-01.json             Stage assessment (blueprint until authored)
  reference/
    handbooks.json            Handbook metadata (Python, FastAPI, LLM & Agents, AI Production)
    entries.json              Entry metadata, handbook mapping and outline status
    python/*.mdx              Reference bodies
  cheatsheets/
    cheatsheets.json
    *.mdx
  glossary.json
  project/project.json         Milestones, architecture and ADR templates
```

`module.json` is the navigation source of truth. A lesson is `"available"` only when
its MDX is complete; until then it is `"outline"` with real titles, summaries and
objectives. Reference entries, cheat sheets and labs follow the same rule: outline
until authored, and the validator requires a body file only for available items.
Adding a lesson therefore means:

1. Add its metadata (id, slug, title, status, file) to `module.json`.
2. Add the `.mdx` file next to the module when the lesson is authored, backed by
   tested code in `examples/mNN/`.
3. Run `pnpm validate` to confirm every reference resolves.

MDX bodies import presentation components from `@/components/mdx` (callouts,
diagrams, trade-off tables, the generic `Comparison`/`ComparisonPanel` pair for
TypeScript vs Python and FastAPI vs Laravel contrasts, and so on). Code fences are
highlighted at build time and enhanced at runtime with languages, line numbers,
highlighted lines and a copy button.

## Progress and data

State is stored under `aiea:state:v1` and includes completed lessons, assessment
attempts and scores, bookmarks, notes, reading progress, milestones, ADRs, lab
submissions, recent activity, theme and sidebar preference. The **Learning Progress**
page can export, import and reset that state. The distinct `aiea:` namespace matters:
this site shares the `haimanotg.github.io` origin with the Backend Engineering
Academy, and reusing its `bea:` keys would corrupt that course's progress.

The store is deliberately isolated behind a small `useSyncExternalStore` wrapper, so a
future Supabase adapter can replace `localStorage` without changing page components.

## Design

A crisp, cool-toned documentation palette with a cyan-teal accent — deliberately
distinct from the sister course's indigo/violet — inspired by the developer platforms
people return to (Stripe Docs, Vercel, Linear, Tailwind). Instrument Sans gives
headings and the wordmark their own voice while Inter keeps long-form prose
comfortable; JetBrains Mono carries code. Cards use soft elevation and larger radii,
primary actions are confident and tactile, and reading progress is expressed as a
gradient rail. Light and dark themes both support `system` and follow OS changes.
The layout includes a persistent sidebar, top navigation, reading-progress rail,
keyboard-first search dialog and responsive mobile navigation.
