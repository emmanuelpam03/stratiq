FROM python:3.13-slim AS runtime

ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    PATH="/app/.venv/bin:$PATH"

WORKDIR /app
RUN apt-get update && apt-get install --no-install-recommends -y curl && rm -rf /var/lib/apt/lists/*
COPY --from=ghcr.io/astral-sh/uv:0.14.0 /uv /uvx /bin/

COPY backend/pyproject.toml backend/uv.lock ./backend/
COPY backend/worker/pyproject.toml backend/worker/uv.lock ./backend/worker/
RUN uv sync --project backend --frozen --no-dev && \
    uv sync --project backend/worker --frozen --no-dev

COPY backend/app ./backend/app
COPY backend/alembic ./backend/alembic
COPY backend/alembic.ini ./backend/alembic.ini
COPY backend/worker/src ./backend/worker/src

RUN addgroup --system stratiq && adduser --system --ingroup stratiq stratiq
USER stratiq
EXPOSE 8000
HEALTHCHECK --interval=30s --timeout=3s CMD curl --fail http://127.0.0.1:8000/api/v1/health || exit 1
CMD ["uv", "run", "--project", "backend", "uvicorn", "app.main:app", "--app-dir", "backend", "--host", "0.0.0.0", "--port", "8000"]
