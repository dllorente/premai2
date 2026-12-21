"""Integration tests for GET /promos/{id} (ficha de promo)."""

from datetime import date
from unittest.mock import AsyncMock

from httpx import ASGITransport, AsyncClient

from app.main import app
from app.models.promotion import Promotion, PromoType


def _client() -> AsyncClient:
    return AsyncClient(transport=ASGITransport(app=app), base_url="http://test")


def _promo() -> Promotion:
    return Promotion(
        id=12,
        source_id=1,
        title="Ariel PODS y Líquido",
        promo_type=PromoType.purchase,
        brand="Ariel",
        description="Reembolso por la compra de Ariel",
        requirements="Compra 1 unidad de Ariel Líquido o PODS",
        participation_url="https://example.com/ariel",
        prize_description="Te reembolsamos 2€",
        legal_summary="Máximo 1 participación por persona. Hasta 22.000 tickets.",
        start_date=date(2026, 10, 1),
        end_date=date(2027, 1, 31),
        requires_ticket=True,
        tickets_required=1,
        is_active=True,
    )


class TestPromoDetail:
    async def test_get_promo(self, auth_client):
        auth_client.get = AsyncMock(return_value=_promo())
        async with _client() as client:
            response = await client.get("/promos/12")
        assert response.status_code == 200
        body = response.json()
        assert body["id"] == 12
        assert body["legal_summary"].startswith("Máximo 1 participación")
        assert body["promo_type"] == "purchase"
        assert body["end_date"] == "2027-01-31"

    async def test_not_found(self, auth_client):
        auth_client.get = AsyncMock(return_value=None)
        async with _client() as client:
            response = await client.get("/promos/999")
        assert response.status_code == 404

    async def test_requires_auth(self, anon_client):
        async with anon_client as client:
            response = await client.get("/promos/12")
        assert response.status_code == 401
