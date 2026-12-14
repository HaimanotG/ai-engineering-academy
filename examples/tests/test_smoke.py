"""Skeleton smoke tests.

Module example code lives in examples/mNN/ and is added one module at a
time, each with its tests. These two tests only prove the uv/pytest wiring
and the runtime floor every later module assumes (>= 3.13, asyncio
TaskGroup). No test in this project may call a paid API — use fakes or
recorded responses.
"""

import asyncio
import sys


def test_python_runtime_is_supported() -> None:
    assert sys.version_info >= (3, 13)


def test_taskgroup_is_available() -> None:
    # Module 03 builds structured concurrency on TaskGroup (Python 3.11+).
    assert hasattr(asyncio, "TaskGroup")
