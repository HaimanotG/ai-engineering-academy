# Prompts for opencode

## Setup (once)
    gh repo create ai-engineering-academy --public --clone
    cd ai-engineering-academy
    git clone --depth 1 https://github.com/haimanotg/backend-engineering-academy /tmp/bea
    rsync -a --exclude .git /tmp/bea/ ./
    mkdir -p docs && cp /tmp/bea/content/stage-01/module-01/lesson-01.mdx docs/quality-bar.mdx
    cp /path/to/AGENTS.md /path/to/CURRICULUM.md /path/to/PROMPTS.md .
    git add -A && git commit -m "Start from backend-engineering-academy"
    opencode

In opencode: /connect (choose DeepSeek and paste your key), then /models and pick
deepseek/deepseek-flash. In the repo settings on GitHub, set Pages to deploy from GitHub Actions.

## Prompt 1 — plan (use the plan agent)
Read AGENTS.md, CURRICULUM.md, README.md, src/types/academy.ts, src/lib/content/loaders.ts,
scripts/validate-content.ts and every file under src that mentions Laravel, RetailOS, NestJS or "bea:".
Write a plan for turning this copy of the Laravel academy into the AI Engineering Academy:
1. every file to change and why,
2. the content files to delete and create,
3. how the smoke scripts must change,
4. risks.
Do not edit anything. Ask me about anything ambiguous.

## Prompt 2 — convert the engine and build the skeleton (build agent)
Carry out the approved plan.
- Rebrand to "AI Engineering Academy" and RetailOS Copilot. Use a distinct accent colour.
- Change the storage and redirect keys as AGENTS.md says, including index.html and vite.config.ts.
- Replace NestComparison/NestPanel/LaravelPanel with a generic comparison component with two labelled
  panels, used for TypeScript vs Python and Laravel vs FastAPI.
- Update glossary categories, handbooks (Python, FastAPI, LLM and agents, AI production) and navigation.
- Delete the Laravel content. Create all 6 stages and 22 modules from CURRICULUM.md, with every lesson
  as status "outline" and real titles, summaries and objectives. Add milestones for RetailOS Copilot.
- Add examples/ as a uv project with pytest, ruff and pyright, and run it in the deploy workflow.
- Update tests, validate script and smoke scripts.
Finish with pnpm verify passing, then show me what changed.

## Prompt 3 — write one module (new session each time; change NN)
Write module NN from CURRICULUM.md completely.
1. List the libraries it needs, fetch their current official docs, and pin versions.
2. Write and test the code in examples/mNN/ first.
3. Then write each lesson MDX from that code, following the section order in AGENTS.md. Use
   docs/quality-bar.mdx (lesson 1 of the Laravel course) as the quality bar.
4. Add the lab if the module has one, glossary terms, references and search coverage.
5. Add this stage's assessment questions for the module: a mix of multiple-choice, code-reading,
   debugging and short-answer, each with an explanation.
6. Set lessons to "available", run validate, tests, build and the Python checks.
Report what you could not verify.

## Prompt 4 — review (new session, plan agent so it cannot edit)
Review module NN as a sceptical senior AI engineer. Run the examples. Open every reference link.
Check each library claim against current docs. List factual errors, outdated APIs, code in MDX that
differs from examples/, vague explanations and answers in the assessment that are wrong. Rank by severity.
