# Local Development

## Prerequisites

- Node.js 24+
- pnpm 12+
- Python 3.13+
- uv
- Docker Desktop

## Environment

Copy `.env.example` to `.env` and configure `DATABASE_URL` when Neon credentials are available.

## Commands

```bash
pnpm install
pnpm dev:web
uv run --project backend uvicorn main:app --app-dir backend/src --reload
docker compose up --build
```

API documentation is available at `http://localhost:8000/docs`.

The backend uses `backend/src` as its Python source root. Database migrations are
managed with Alembic:

```bash
uv run --project backend alembic -c backend/alembic.ini upgrade head
```
