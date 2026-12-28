import asyncio
import os

import redis.asyncio as redis


async def initialize() -> None:
    redis_url = os.getenv("REDIS_URL", "redis://localhost:6379/0")
    client = redis.from_url(redis_url)
    try:
        await client.ping()
        await client.set("stratiq:worker:initialized", "true", ex=300)
        print("STRATIQ worker initialized; Redis connectivity confirmed", flush=True)
        await asyncio.sleep(3600)
    finally:
        await client.aclose()


def main() -> None:
    asyncio.run(initialize())
