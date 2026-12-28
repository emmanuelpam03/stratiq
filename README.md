# STRATIQ

**Your strategy. Engineered.**

STRATIQ is a cloud-based trading automation platform foundation. The initial milestone establishes account and integration infrastructure only; it does not execute trades or fabricate trading data.

## Stack

- React, TypeScript, Vite, Tailwind CSS, shadcn/ui conventions
- FastAPI, Pydantic Settings, SQLAlchemy 2.x async, asyncpg, Alembic
- Neon PostgreSQL, Redis
- pnpm workspace and uv dependency management
- Docker Compose

## Structure

```text
frontend/          React frontend
backend/           FastAPI API and database infrastructure
backend/worker/    Separate Redis worker process
infrastructure/    Docker and infrastructure assets
docs/              Architecture and setup documentation
```

## Prerequisites

- Node.js 24+
- pnpm 12+
- Python 3.13+
- uv
- Docker with Compose

## Setup

```bash
cp .env.example .env
pnpm install
pnpm dev:web
```

Configure `DATABASE_URL` with a Neon PostgreSQL connection string. The API and database readiness endpoints work without credentials but report database availability as unavailable.

## Docker

```bash
docker compose up --build
```

Services:

- Web: http://localhost:5173
- API: http://localhost:8000
- API docs: http://localhost:8000/docs
- Redis: localhost:6379

## Tests

```bash
pnpm test:api
pnpm lint:api
pnpm test:worker
pnpm build:web
pnpm lint:web
docker compose config
```

## Database migrations

```bash
uv run --project backend alembic -c backend/alembic.ini revision --autogenerate -m "describe change"
uv run --project backend alembic -c backend/alembic.ini upgrade head
```
