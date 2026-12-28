# ADR 001: Use async SQLAlchemy

## Decision

Use SQLAlchemy 2.x async sessions with asyncpg for PostgreSQL and Neon.

## Reason

This is a FastAPI application, so async database I/O aligns with the API runtime and avoids mixing synchronous and asynchronous database approaches.
