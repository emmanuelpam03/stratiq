from collections.abc import AsyncIterator
from functools import lru_cache

from sqlalchemy import text
from sqlalchemy.engine import URL, make_url
from sqlalchemy.ext.asyncio import (
    AsyncEngine,
    AsyncSession,
    async_sessionmaker,
    create_async_engine,
)

from core.config import get_settings


def _database_engine_config(database_url: str) -> tuple[URL, dict[str, str]]:
    url = make_url(database_url)
    if url.drivername in {"postgres", "postgresql"}:
        url = url.set(drivername="postgresql+asyncpg")

    connect_args: dict[str, str] = {}
    ssl_mode = url.query.get("sslmode")
    if ssl_mode:
        url = url.difference_update_query(["sslmode"])
        if ssl_mode in {"require", "verify-ca", "verify-full"}:
            connect_args["ssl"] = ssl_mode
    return url, connect_args


@lru_cache(maxsize=4)
def get_engine(database_url: str) -> AsyncEngine:
    url, connect_args = _database_engine_config(database_url)
    return create_async_engine(url, pool_pre_ping=True, connect_args=connect_args)


def get_session_factory() -> async_sessionmaker[AsyncSession]:
    database_url = get_settings().database_url
    if database_url is None:
        raise RuntimeError("DATABASE_URL is not configured")
    return async_sessionmaker(get_engine(database_url), expire_on_commit=False)


async def get_db_session() -> AsyncIterator[AsyncSession]:
    async with get_session_factory()() as session:
        yield session


async def check_database() -> bool:
    database_url = get_settings().database_url
    if database_url is None:
        return False
    try:
        async with get_engine(database_url).connect() as connection:
            await connection.execute(text("SELECT 1"))
    except Exception:
        return False
    return True
