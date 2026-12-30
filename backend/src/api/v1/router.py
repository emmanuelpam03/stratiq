from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


class ApiInfo(BaseModel):
    name: str
    version: str


@router.get("/", response_model=ApiInfo, tags=["api"])
async def api_info() -> ApiInfo:
    return ApiInfo(name="STRATIQ API", version="v1")
