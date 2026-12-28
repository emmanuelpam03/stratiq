# ADR 002: Defer a worker framework

## Decision

Start with a standalone Redis-connected worker process and defer Celery versus ARQ until job retry, scheduling, and monitoring requirements are established.

ARQ would be smaller and natively async; Celery would offer broader ecosystem support and operational tooling. Redis primitives are sufficient for the foundation milestone.
