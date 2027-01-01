import base64
import hashlib
import hmac
import json
import time

import pytest
from httpx import ASGITransport, AsyncClient
from sqlalchemy.ext.asyncio import async_sessionmaker, create_async_engine

import models  # noqa: F401
from api.v1.onboarding import onboarding_database
from core.config import get_settings
from db.base import Base
from main import create_app


def encode_jwt(user_id: str, secret: str) -> str:
    def encode(segment: dict) -> str:
        raw = json.dumps(segment, separators=(",", ":")).encode()
        return base64.urlsafe_b64encode(raw).rstrip(b"=").decode()

    header = encode({"alg": "HS256", "typ": "JWT"})
    payload = encode({"sub": user_id, "exp": int(time.time()) + 3600})
    signing_input = f"{header}.{payload}".encode()
    signature = hmac.new(secret.encode(), signing_input, hashlib.sha256).digest()
    signature_segment = base64.urlsafe_b64encode(signature).rstrip(b"=").decode()
    return f"{header}.{payload}.{signature_segment}"


@pytest.fixture
async def onboarding_app(monkeypatch: pytest.MonkeyPatch):
    monkeypatch.setenv("AUTH_JWT_SECRET", "test-onboarding-secret")
    monkeypatch.setenv("DATABASE_URL", "")
    get_settings.cache_clear()

    engine = create_async_engine("sqlite+aiosqlite:///:memory:")
    async with engine.begin() as connection:
        await connection.run_sync(Base.metadata.create_all)
    session_factory = async_sessionmaker(engine, expire_on_commit=False)

    async def database_override():
        async with session_factory() as session:
            yield session

    app = create_app()
    app.dependency_overrides[onboarding_database] = database_override

    yield app

    await engine.dispose()
    get_settings.cache_clear()


def authorization(user_id: str) -> dict[str, str]:
    token = encode_jwt(user_id, "test-onboarding-secret")
    return {"Authorization": f"Bearer {token}"}


@pytest.mark.asyncio
async def test_retrieve_defaults_and_profile_persistence(onboarding_app):
    async with AsyncClient(
        transport=ASGITransport(app=onboarding_app),
        base_url="http://test",
    ) as client:
        headers = authorization("user-a")
        response = await client.get("/api/v1/onboarding", headers=headers)
        assert response.status_code == 200
        assert response.json()["onboarding_completed"] is False
        assert response.json()["account_connection_status"] == "not_connected"

        response = await client.put(
            "/api/v1/onboarding/profile",
            headers=headers,
            json={"display_name": "Emmanuel", "workspace_name": "Personal workspace"},
        )
        assert response.status_code == 200
        assert response.json()["display_name"] == "Emmanuel"
        assert response.json()["workspace_name"] == "Personal workspace"


@pytest.mark.asyncio
async def test_preferences_and_account_preference(onboarding_app):
    async with AsyncClient(
        transport=ASGITransport(app=onboarding_app),
        base_url="http://test",
    ) as client:
        headers = authorization("user-b")
        preferences = await client.put(
            "/api/v1/onboarding/preferences",
            headers=headers,
            json={
                "preferred_market": "Forex & CFDs",
                "trading_experience": "Some experience",
            },
        )
        assert preferences.status_code == 200
        assert preferences.json()["preferred_market"] == "Forex & CFDs"
        assert preferences.json()["trading_experience"] == "Some experience"

        account = await client.put(
            "/api/v1/onboarding/account",
            headers=headers,
            json={"connection_choice": "connect_ctrader", "acknowledged": True},
        )
        assert account.status_code == 200
        assert account.json()["account_connection_status"] == "connection_pending"
        assert account.json()["account_connection_choice"] == "connect_ctrader"
        assert account.json()["account_connection_status"] != "connected"


@pytest.mark.asyncio
async def test_complete_and_repeat_safely(onboarding_app):
    async with AsyncClient(
        transport=ASGITransport(app=onboarding_app),
        base_url="http://test",
    ) as client:
        headers = authorization("user-c")
        await client.put(
            "/api/v1/onboarding/profile",
            headers=headers,
            json={"display_name": "Emmanuel", "workspace_name": "Personal workspace"},
        )
        await client.put(
            "/api/v1/onboarding/preferences",
            headers=headers,
            json={
                "preferred_market": "Still exploring",
                "trading_experience": "Beginner",
            },
        )
        await client.put(
            "/api/v1/onboarding/account",
            headers=headers,
            json={"connection_choice": "connect_later", "acknowledged": False},
        )

        first = await client.post("/api/v1/onboarding/complete", headers=headers)
        assert first.status_code == 200
        assert first.json()["onboarding_completed"] is True
        assert first.json()["onboarding_completed_at"] is not None

        repeated = await client.post("/api/v1/onboarding/complete", headers=headers)
        assert repeated.status_code == 200
        assert repeated.json()["onboarding_completed"] is True
        assert repeated.json()["onboarding_completed_at"] == first.json()["onboarding_completed_at"]


@pytest.mark.asyncio
async def test_incomplete_onboarding_is_rejected(onboarding_app):
    async with AsyncClient(
        transport=ASGITransport(app=onboarding_app),
        base_url="http://test",
    ) as client:
        headers = authorization("user-incomplete")
        response = await client.post("/api/v1/onboarding/complete", headers=headers)
        assert response.status_code == 400
        body = response.json()
        assert body["detail"]["code"] == "INCOMPLETE_ONBOARDING"
        assert "display_name" in body["detail"]["missing"]


@pytest.mark.asyncio
async def test_unauthorized_and_cross_user_isolation(onboarding_app):
    async with AsyncClient(
        transport=ASGITransport(app=onboarding_app),
        base_url="http://test",
    ) as client:
        unauthenticated = await client.get("/api/v1/onboarding")
        assert unauthenticated.status_code == 401

        user_a = authorization("user-a")
        await client.put(
            "/api/v1/onboarding/profile",
            headers=user_a,
            json={"display_name": "User A", "workspace_name": "Workspace A"},
        )

        user_b = authorization("user-b")
        response = await client.get("/api/v1/onboarding", headers=user_b)
        assert response.status_code == 200
        assert response.json()["display_name"] is None
        assert response.json()["workspace_name"] is None


@pytest.mark.asyncio
async def test_invalid_data_is_rejected(onboarding_app):
    async with AsyncClient(
        transport=ASGITransport(app=onboarding_app),
        base_url="http://test",
    ) as client:
        response = await client.put(
            "/api/v1/onboarding/preferences",
            headers=authorization("user-invalid"),
            json={
                "preferred_market": "Crypto",
                "trading_experience": "Expert",
            },
        )
        assert response.status_code == 422
