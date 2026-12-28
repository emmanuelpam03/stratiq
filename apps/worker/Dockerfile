FROM python:3.13-slim AS runtime

ENV PYTHONUNBUFFERED=1 PYTHONDONTWRITEBYTECODE=1
WORKDIR /app
COPY --from=ghcr.io/astral-sh/uv:0.14.0 /uv /uvx /bin/
COPY apps/worker/pyproject.toml apps/worker/uv.lock ./apps/worker/
RUN uv sync --project apps/worker --frozen --no-dev
COPY apps/worker/src ./apps/worker/src
RUN addgroup --system stratiq && adduser --system --ingroup stratiq stratiq
USER stratiq
CMD ["uv", "run", "--project", "apps/worker", "stratiq-worker"]
