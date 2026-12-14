# Examples

Every Python snippet of more than a few lines in a lesson exists here,
under `examples/mNN/` for module NN, and is covered by a test in the same
directory. One module is added per change; the next module does not start
until its predecessor passes all checks.

## Commands

```bash
uv run --project examples pytest
uv run --project examples ruff check examples
uv run --project examples pyright
```

## Rules

- Library versions are pinned in `pyproject.toml` (and `uv.lock`) before a
  lesson is written from them. APIs are checked against current official
  docs — never written from memory.
- Tests never call a paid API. Use fakes, stub transports or recorded
  responses.
- `typeCheckingMode` starts at `basic` for the skeleton and is raised per
  module as example code lands.

Layout as modules are authored:

```text
examples/
  pyproject.toml        Pinned dependencies + pytest/ruff/pyright config
  uv.lock               Reproducible resolution
  tests/                Skeleton smoke tests
  m01/ ... m22/         Per-module code + tests (added module by module)
```
