"""run_task must dispose the engine pool so the next task's loop gets fresh connections."""

from unittest.mock import AsyncMock, MagicMock, patch

from app.tasks import _runner


def test_run_task_returns_result_and_disposes_engine() -> None:
    async def body() -> int:
        return 42

    fake_engine = MagicMock(dispose=AsyncMock())
    dispose = fake_engine.dispose
    with patch.object(_runner, "engine", fake_engine):
        assert _runner.run_task(body()) == 42
        assert _runner.run_task(body()) == 42  # second run in a new loop works too
    assert dispose.await_count == 2


def test_run_task_disposes_engine_on_error() -> None:
    async def body() -> None:
        raise RuntimeError("boom")

    fake_engine = MagicMock(dispose=AsyncMock())
    dispose = fake_engine.dispose
    with patch.object(_runner, "engine", fake_engine):
        try:
            _runner.run_task(body())
        except RuntimeError:
            pass
        else:  # pragma: no cover
            raise AssertionError("expected RuntimeError")
    dispose.assert_awaited_once()
