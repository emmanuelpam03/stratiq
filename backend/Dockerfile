FROM python:3.13-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

WORKDIR /app

RUN pip install --no-cache-dir uv

COPY backend/pyproject.toml backend/README.md ./backend/
COPY backend/src ./backend/src
COPY backend/alembic.ini ./backend/alembic.ini
COPY backend/alembic ./backend/alembic

RUN uv sync --project backend --no-dev

EXPOSE 8000

CMD ["uv", "run", "--project", "backend", "uvicorn", "main:app", "--app-dir", "backend/src", "--host", "0.0.0.0", "--port", "8000"]
