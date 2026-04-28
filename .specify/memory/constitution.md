<!--
Sync Impact Report
Version change: (none / template) → 1.0.0
Modified principles: N/A (initial adoption from template placeholders)
Added sections: Core Principles (5), Technology & Repository, Operations & Quality, Governance
Removed sections: None (template placeholders replaced)
Templates requiring updates:
- .specify/templates/plan-template.md — ✅ Constitution Check gates aligned
- .specify/templates/spec-template.md — ✅ no mandatory section changes required
- .specify/templates/tasks-template.md — ✅ no structural change required (paths already mention backend/frontend)
- .specify/templates/commands/*.md — ⚠ directory .specify/templates/commands does not exist; skipped
Follow-up TODOs: None
-->

# Full Stack FastAPI Template Constitution

## Core Principles

### I. Contract-first API and generated client

The HTTP API is defined and documented by the FastAPI application’s OpenAPI schema at
`{API_V1_STR}/openapi.json`. The frontend HTTP client under `frontend/src/client/` MUST be
regenerated when backend routes or schemas change, using `@hey-api/openapi-ts` with
`frontend/openapi-ts.config.ts` and input `frontend/openapi.json` (produced per
`frontend/README.md`). Feature work MUST NOT hand-edit generated `sdk.gen.ts`, `types.gen.ts`,
or `schemas.gen.ts`.

**Rationale:** A single contract reduces drift between UI and API and preserves type-safe calls.

### II. Backend architecture and dependencies

The backend lives in `backend/` as a uv workspace member (`pyproject.toml` at repo root). The
application package is `backend/app/`: `main.py` mounts `api_router` from `api/main.py` with
prefix from settings; routes live in `api/routes/`; shared logic in `core/`, `crud.py`,
`models.py`; database sessions and JWT dependencies in `api/deps.py`. Python dependencies and
tooling are declared in `backend/pyproject.toml` (FastAPI, SQLModel, Pydantic, Alembic, psycopg,
JWT, Sentry, etc.). Database migrations are managed with Alembic under `backend/app/alembic/`.

**Rationale:** Keeps security, persistence, and API boundaries explicit and testable.

### III. Frontend architecture and dependencies

The frontend lives in `frontend/` (npm workspace member from root `package.json`). It uses
React 19, Vite 7, TanStack Router (file-based routes under `src/routes/`, generated
`src/routeTree.gen.ts`), TanStack Query for server state, Tailwind CSS v4 via `@tailwindcss/vite`,
and shadcn/ui-style components under `src/components/ui/`. Authentication uses JWT stored in
`localStorage` as `access_token`, wired through `OpenAPI` in `src/main.tsx` and `useAuth`.

**Rationale:** Matches the shipped template stack and keeps navigation, data, and styling
consistent.

### IV. Containers, Compose, and environment

Production-oriented service definitions are in `compose.yml` (PostgreSQL, Adminer, prestart,
backend, frontend, Traefik labels, external `traefik-public` network). Local overrides and
extra services (proxy, mailcatcher, playwright, published ports, `docker compose watch` sync)
are in `compose.override.yml`. A standalone Traefik stack for servers is described by
`compose.traefik.yml`. Runtime configuration is injected via `.env` as referenced in Compose and
in `deployment.md` / `development.md`. Image names and domains MUST remain consistent with those
documents when changing deployment.

**Rationale:** One stack definition with documented overrides avoids silent environment skew.

### V. Testing, linting, and CI expectations

Backend tests live under `backend/tests/` using pytest (`backend/scripts/test.sh`, root
`scripts/test.sh`). Frontend end-to-end tests live under `frontend/tests/` using Playwright
(`frontend/playwright.config.ts`, `frontend/Dockerfile.playwright`, `compose.override.yml`
service `playwright`). Frontend lint/format uses Biome (`frontend/biome.json`). Backend static
checks use ruff, mypy, ty per `backend/pyproject.toml`. Changes that alter API contracts MUST
include or update tests and regenerated client where applicable.

**Rationale:** The template ships with these gates; work should keep them green.

## Technology & Repository

**Monorepo layout:** Root `package.json` defines workspaces (`frontend`). Root `pyproject.toml`
declares `[tool.uv.workspace]` with member `backend`. **Backend entry:** `backend/app/main.py`.
**Frontend entry:** `frontend/src/main.tsx`. **Reverse proxy:** Traefik (labels in `compose.yml`;
local proxy in `compose.override.yml`; dedicated `compose.traefik.yml`). **Docs:** `README.md`,
`development.md`, `deployment.md`, `backend/README.md`, `frontend/README.md`. **Auxiliary:**
`scripts/` (client generation, tests), `hooks/post_gen_project.py` (Cookiecutter post-hook
normalizing shell scripts to LF), `img/github-social-preview.svg`. **Specify:** `.specify/memory/`,
`.specify/templates/`, `.specify/extensions.yml` (RRX hooks on specify/implement, not constitution).

## Operations & Quality

Local development flows are described in `development.md` (`docker compose watch`, ports
5173/8000/8080/1080/8090, optional `DOMAIN=localhost.tiangolo.com`). Deployment preparation,
Traefik public network, env vars, rsync, and GitHub Actions are described in `deployment.md`.
**Git:** `.gitattributes` sets `text=auto` and `*.sh` to `eol=lf`. **Ignore:** root `.gitignore`
covers editor artifacts, `node_modules`, Playwright reports, and test output paths.

## Governance

This constitution supersedes ad-hoc process for this repository: plans and tasks SHOULD verify
the principles above. **Amendments:** Propose a PR that edits `.specify/memory/constitution.md`,
bumps **Version** per semantic versioning (MAJOR: incompatible governance or removed principles;
MINOR: new principle or materially new section; PATCH: wording or clarification), updates **Last
Amended** to the merge date (ISO `YYYY-MM-DD`), and extends the HTML Sync Impact Report comment.
**Compliance:** Reviewers SHOULD confirm API/client sync, tests, and Compose/env documentation
when relevant. **Runtime detail:** Prefer `development.md` and `deployment.md` over duplicating
ports and URLs here.

**Version**: 1.0.0 | **Ratified**: 2026-04-27 | **Last Amended**: 2026-04-27
