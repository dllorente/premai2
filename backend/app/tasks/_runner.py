"""Run async task bodies from synchronous Celery tasks.

Each task runs in a fresh event loop (``asyncio.run``). The SQLAlchemy engine is
global and pools connections, and a pooled asyncpg connection is tied to the loop
that created it. Without disposing the pool, the next task in the same worker
reuses a connection from a closed loop and fails with "attached to a different
loop". Disposing the engine at the end of every task avoids that.
"""

from __future__ import annotations

import asyncio
from collections.abc import Coroutine
from typing import Any

from app.db.session import engine


async def _with_dispose[T](coro: Coroutine[Any, Any, T]) -> T:
    try:
        return await coro
    finally:
        await engine.dispose()


def run_task[T](coro: Coroutine[Any, Any, T]) -> T:
    return asyncio.run(_with_dispose(coro))
