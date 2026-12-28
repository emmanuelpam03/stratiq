# STRATIQ System Overview

STRATIQ is a modular monolith delivered as separate frontend, API, and worker processes.

- **Web:** React application that provides the marketing shell and future application features.
- **API:** FastAPI application with versioned routes, environment configuration, async SQLAlchemy, and health endpoints.
- **Database:** Neon PostgreSQL is the planned managed database. SQLAlchemy 2.x uses asyncpg consistently.
- **Redis:** Local Redis supports worker coordination and caching.
- **Worker:** A separate process for future background jobs. The foundation chooses Redis primitives without adding a job framework until scheduling and retry requirements are clear.

The initial implementation does not execute trades or invent broker or account state.
