#!/bin/bash
# Runtime smoke test: render each route in headless Chrome and assert content.
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
BASE="${SMOKE_BASE_URL:-http://localhost:4317}"
TMP="/private/var/folders/yt/1ryqll_d3y7802qc2_vfw6km0000gn/T/aiea-smoke"
mkdir -p "$TMP"

fail=0
check() {
  local route="$1"; local marker="$2"
  local slug
  slug=$(echo "$route" | tr '/?=&' '____')
  local html="$TMP/$slug.html"
  local err="$TMP/$slug.err"
  rm -rf "$TMP/profile-$slug"
  "$CHROME" --headless=new --disable-gpu --no-sandbox \
    --user-data-dir="$TMP/profile-$slug" --virtual-time-budget=8000 \
    --enable-logging=stderr --v=0 --dump-dom "$BASE$route" > "$html" 2> "$err"

  local text
  text=$(sed -e 's/<[^>]*>/ /g' "$html" | tr -s ' \n' ' ')
  local console
  console=$(grep -iE "Uncaught|CONSOLE.*(error|Error)" "$err" | grep -v "CVDisplayLink" | head -3)

  if echo "$text" | grep -qF "$marker"; then
    printf "PASS  %-52s (%s chars)\n" "$route" "${#text}"
  else
    printf "FAIL  %-52s missing %q (%s chars)\n" "$route" "$marker" "${#text}"
    fail=1
  fi
  if [ -n "$console" ]; then
    echo "      console: $console"
    fail=1
  fi
}

check "/" "AI Engineering Academy"
check "/roadmap" "Python for TypeScript Engineers"
check "/modules" "Execution Model and Tooling"
check "/learn/python-foundations/execution-model-and-tooling" "Execution Model and Tooling"
check "/learn/python-foundations/execution-model-and-tooling/interpreter-and-bytecode" "The Interpreter and Bytecode"
check "/learn/python-foundations/types-and-data-model" "Types and Data Model"
check "/learn/python-foundations/types-and-data-model/type-hints-and-generics" "Type Hints and Generics"
check "/learn/python-foundations/async-python" "Async Python"
check "/learn/python-foundations/async-python/event-loop-vs-node" "The Event Loop vs Node"
check "/learn/python-foundations/testing-python" "Testing Python with pytest"
check "/learn/python-foundations/testing-python/pytest-and-fixtures" "Pytest and Fixtures"
check "/learn/fastapi/fastapi-core" "FastAPI Core"
check "/learn/fastapi/fastapi-core/asgi-and-routing" "ASGI and Routing"
check "/learn/fastapi/data-sqlalchemy" "Data with SQLAlchemy 2"
check "/learn/fastapi/data-sqlalchemy/models-and-relationships" "Models and Relationships"
check "/learn/fastapi/auth-tenancy-background-work" "Auth, Tenancy and Background Work"
check "/learn/fastapi/auth-tenancy-background-work/tokens-and-authentication" "Tokens and Authentication"
check "/learn/llm-engineering/model-behaviour" "Model Behaviour"
check "/learn/llm-engineering/model-behaviour/tokens-and-context-windows" "Tokens and Context Windows"
check "/learn/llm-engineering/model-apis" "Model APIs"
check "/learn/llm-engineering/model-apis/provider-sdks-and-streaming" "Provider SDKs and Streaming"
check "/learn/llm-engineering/context-engineering-and-first-evals" "Context Engineering and First Evals"
check "/learn/llm-engineering/context-engineering-and-first-evals/instructions-and-examples" "Instructions and Examples"
check "/learn/retrieval/embeddings-and-pgvector" "Embeddings and pgvector"
check "/learn/retrieval/embeddings-and-pgvector/embeddings-and-similarity" "Embeddings and Similarity"
check "/learn/retrieval/ingestion" "Ingestion"
check "/learn/retrieval/ingestion/pdf-and-document-parsing" "PDF and Document Parsing"
check "/learn/retrieval/retrieval-quality" "Retrieval Quality"
check "/learn/retrieval/retrieval-quality/hybrid-search" "Hybrid Search"
check "/learn/agents/agent-loop-from-scratch" "The Agent Loop from Scratch"
check "/learn/agents/agent-loop-from-scratch/the-tool-loop" "The Tool Loop"
check "/learn/agents/frameworks-and-durability" "Frameworks and Durability"
check "/learn/agents/frameworks-and-durability/pydantic-ai" "Pydantic AI"
check "/learn/agents/mcp-and-tool-design" "MCP and Tool Design"
check "/learn/agents/mcp-and-tool-design/mcp-servers-and-clients" "MCP Servers and Clients"
check "/learn/agents/agent-security" "Agent Security"
check "/learn/agents/agent-security/prompt-injection" "Prompt Injection"
check "/learn/production/evals" "Evals"
check "/learn/production/evals/error-analysis" "Error Analysis"
check "/learn/production/observability" "Observability"
check "/learn/production/observability/structured-logs" "Structured Logs"
check "/learn/production/shipping" "Shipping"
check "/learn/production/shipping/docker-for-python-services" "Docker for Python Services"
check "/learn/production/model-layer-literacy" "Model Layer Literacy"
check "/learn/production/model-layer-literacy/prompting-vs-rag-vs-fine-tuning" "Prompting vs RAG vs Fine-Tuning"
check "/learn/production/capstone-and-hiring" "Capstone and Hiring"
check "/learn/production/capstone-and-hiring/finishing-retailos-copilot" "Finishing RetailOS Copilot"
check "/labs" "Practical engineering labs"
check "/labs/typed-inventory-domain" "Port the inventory domain to typed Python"
check "/labs/retailos-copilot-capstone" "RetailOS Copilot capstone"
check "/assessments" "Stage 1"
check "/assessments/stage-1-python-foundations" "Python Foundations Assessment"
check "/assessments/stage-2-production-fastapi" "Production FastAPI Assessment"
check "/assessments/stage-3-llm-engineering" "LLM Engineering Assessment"
check "/assessments/stage-4-retrieval" "Retrieval Assessment"
check "/assessments/stage-5-agents" "Agents Assessment"
check "/assessments/stage-6-production-and-hiring" "Production and Hiring Assessment"
check "/project" "RetailOS Copilot"
check "/reference" "Python Handbook"
check "/reference/python" "Python Handbook"
check "/reference/python/execution-model" "The Python execution model"
check "/reference/llm-agents" "LLM and Agents Handbook"
check "/cheatsheets" "Cheat sheets"
check "/cheatsheets/python-for-typescript-engineers" "Python for TypeScript engineers"
check "/glossary" "Glossary"
check "/bookmarks" "Bookmarks"
check "/notes" "Notes"
check "/progress" "Progress"
check "/search?q=pgvector" "pgvector"
check "/nope" "off the map"

if [ "$fail" -ne 0 ]; then echo "SMOKE FAILED"; exit 1; fi
echo "ALL ROUTES PASSED"
