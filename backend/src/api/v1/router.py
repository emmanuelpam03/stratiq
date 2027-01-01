from fastapi import APIRouter
from pydantic import BaseModel

from api.v1.onboarding import router as onboarding_router

router = APIRouter()
router.include_router(onboarding_router)


class ApiInfo(BaseModel):
    name: str
    version: str


@router.get("/", response_model=ApiInfo, tags=["api"])
async def api_info() -> ApiInfo:
    return ApiInfo(name="STRATIQ API", version="v1")
