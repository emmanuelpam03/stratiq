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
uv run --project apps/api uvicorn app.main:app --app-dir apps/api --reload
docker compose up --build
```

API documentation is available at `http://localhost:8000/docs`.
