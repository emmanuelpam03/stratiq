from typing import Literal

from fastapi import APIRouter, Response, status
from pydantic import BaseModel

from db.session import check_database

router = APIRouter(tags=["health"])


class LiveResponse(BaseModel):
    status: Literal["ok"]


class ReadinessResponse(BaseModel):
    status: Literal["ready", "not_ready"]
    checks: dict[str, Literal["available", "unavailable"]]


@router.get("/health/live", response_model=LiveResponse)
async def liveness() -> LiveResponse:
    return LiveResponse(status="ok")


@router.get("/health/ready", response_model=ReadinessResponse)
async def readiness(response: Response) -> ReadinessResponse:
    database_available = await check_database()
    response.status_code = (
        status.HTTP_200_OK if database_available else status.HTTP_503_SERVICE_UNAVAILABLE
    )
    return ReadinessResponse(
        status="ready" if database_available else "not_ready",
        checks={"database": "available" if database_available else "unavailable"},
    )
