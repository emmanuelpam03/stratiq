from __future__ import annotations

from fastapi import APIRouter
from pydantic import BaseModel
from redis.asyncio import Redis

from app.core.config import get_settings
from app.infrastructure.database import check_database

router = APIRouter(prefix="/health", tags=["health"])


class HealthResponse(BaseModel):
    status: str
    service: str = "stratiq-api"


class ReadyResponse(BaseModel):
    status: str
    database: str
    redis: str


@router.get("", response_model=HealthResponse)
async def health() -> HealthResponse:
    return HealthResponse(status="operational")


@router.get("/ready", response_model=ReadyResponse)
async def ready() -> ReadyResponse:
    settings = get_settings()
    database_status = "available" if await check_database() else "unavailable"

    redis_status = "not_configured"
    if settings.redis_url:
        redis_status = "unavailable"
        try:
            redis = Redis.from_url(settings.redis_url)
            if await redis.ping():
                redis_status = "available"
            await redis.aclose()
        except Exception:
            redis_status = "unavailable"

    required_available = database_status == "available"
    optional_unavailable = redis_status in {"available", "not_configured"}
    overall = "ready" if required_available and optional_unavailable else "degraded"
    return ReadyResponse(status=overall, database=database_status, redis=redis_status)
