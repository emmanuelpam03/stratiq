import asyncio
import logging
import signal

from redis.asyncio import Redis

from core.config import get_settings

logger = logging.getLogger(__name__)


async def run_worker() -> None:
    settings = get_settings()
    redis = Redis.from_url(settings.redis_url, decode_responses=True)
    await redis.ping()
    logger.info("Worker foundation started; no job handlers are registered")

    stop = asyncio.Event()
    loop = asyncio.get_running_loop()
    for stop_signal in (signal.SIGINT, signal.SIGTERM):
        loop.add_signal_handler(stop_signal, stop.set)
    try:
        await stop.wait()
    finally:
        await redis.aclose()
        logger.info("Worker foundation stopped")


def run() -> None:
    logging.basicConfig(level=get_settings().log_level)
    asyncio.run(run_worker())
