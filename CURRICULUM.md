# AI Engineering Academy — curriculum

Project: RetailOS Copilot. Six stages, 22 modules, about 13 weeks at 12–15 hours a week.
Each module has 4–6 lessons. "Lab" modules end with a lab.

## Stage 1 — Python for TypeScript engineers (slug: python-foundations, weeks 1–2)
- M01 Execution model and tooling: interpreter and bytecode; imports and packaging; uv; ruff; pyright; GIL and free-threaded Python.
- M02 Types and data model: type hints, generics, Protocol, dataclasses, dunder methods, iterators and generators, context managers, exceptions, Pydantic v2. Lab: port a typed inventory domain.
- M03 Async Python: event loop vs Node; TaskGroup; cancellation; timeouts; semaphores; blocking calls; threads and processes. Lab: rate-limited concurrent supplier sync.
- M04 Testing: pytest, fixtures, parametrize, async tests, HTTP mocking, property-based tests.

## Stage 2 — Production FastAPI (slug: fastapi, weeks 3–4)
- M05 FastAPI core: ASGI, routing, dependency injection, lifespan, validation, error contracts, OpenAPI, SSE streaming.
- M06 Data: SQLAlchemy 2 async, sessions and transactions, Alembic, Postgres locking and N+1.
- M07 Auth, tenancy, background work: tokens, authorization, tenant scoping, idempotency, task queues. Lab: attack and fix tenant isolation.
  (Do not re-teach concepts from the Laravel academy. Show the FastAPI way and the differences.)

## Stage 3 — LLM engineering (slug: llm-engineering, weeks 5–6)
- M08 Model behaviour: tokens, context windows, sampling, reasoning models, latency, cost, model selection.
- M09 Model APIs: provider SDKs, streaming, structured outputs, tool calling, prompt caching, retries, timeouts, fallbacks, routing. Lab: supplier-invoice extraction with a cost and latency budget.
- M10 Context engineering and first evals: instructions, examples, context assembly, prompt versioning, a 30-example golden set.

## Stage 4 — Retrieval (slug: retrieval, weeks 7–8)
- M11 Embeddings and pgvector: similarity, indexes, metadata filtering, tenant scoping.
- M12 Ingestion: PDF and image parsing, OCR and multimodal models, chunking, incremental re-indexing.
- M13 Retrieval quality: full-text plus vector search, reranking, query rewriting, citations, recall@k and MRR, when not to use RAG. Lab: cited answers with before/after metrics.

## Stage 5 — Agents (slug: agents, weeks 9–10)
- M14 Agent loop from scratch: tool loop, state, stop conditions, budgets, failure handling. Lab: agent without a framework.
- M15 Frameworks and durability: Pydantic AI (current major version), LangGraph, persistence, resumability, human approval, when multi-agent is justified. Lab: approval-gated purchase orders.
- M16 MCP and tool design: servers, clients, auth, tool descriptions, error messages. Lab: inventory MCP server.
- M17 Agent security: prompt injection (direct and indirect), least privilege, sandboxing, data leaks. Lab: red-team your agent.

## Stage 6 — Production and hiring (slug: production, weeks 11–13)
- M18 Evals: error analysis, datasets, code checks, LLM judges and calibrating them, agent trajectories, online evals. Lab: eval gate in CI.
- M19 Observability: structured logs, OpenTelemetry tracing, token and cost accounting, alerts, feedback loops.
- M20 Shipping: Docker, GitHub Actions, Dokploy on Hetzner, AWS basics (IAM, containers, object storage, managed Postgres, secrets).
- M21 Model layer literacy: fine-tuning vs RAG vs prompting, open-weight models, vLLM, quantisation, just enough PyTorch.
- M22 Capstone and hiring: finish and deploy RetailOS Copilot, ADRs, eval report, portfolio write-up, AI system design and live-coding interview practice. Lab: capstone.
