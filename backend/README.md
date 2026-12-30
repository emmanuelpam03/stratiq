# Backend

The backend is a Python 3.13 modular monolith. The source root is `src/`; the
FastAPI application and the worker entrypoint are separate processes from the
same package.

## Run locally

From the repository root:

```bash
uv sync --project backend
uv run --project backend uvicorn main:app --app-dir backend/src --reload
```

The API is available at `http://localhost:8000`. OpenAPI docs are at `/docs`.
`GET /health/live` checks that the API process is running. `GET /health/ready`
checks PostgreSQL and returns unavailable until `DATABASE_URL` is configured.

## Migrations

```bash
uv run --project backend alembic -c backend/alembic.ini upgrade head
uv run --project backend alembic -c backend/alembic.ini revision --autogenerate -m "describe change"
```

## Worker

`stratiq-worker` is a lifecycle placeholder that verifies Redis connectivity and
waits for shutdown. No job framework or job handlers are selected yet; those
will be added once scheduling, retries, and monitoring needs are defined.
