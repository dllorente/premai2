# PremAI2

AI-powered system for detecting, analyzing, and auto-participating in brand promotions and sweepstakes.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend API | FastAPI + SQLAlchemy 2.0 (async) |
| Database | PostgreSQL 16 |
| Cache / Queue broker | Redis 7 |
| Vector store | ChromaDB |
| Migrations | Alembic |
| Auth | JWT (python-jose + passlib argon2) |
| Task queue | Celery |
| Frontend web | Next.js 16 (PWA, App Router) |
| Mobile (planned) | React Native + Expo (iOS & Android) |
| Infra | Docker Compose |
| CI/CD | GitHub Actions → GHCR |

## Prerequisites

- Python 3.12+
- Poetry 2.5.1
- Docker + Docker Compose
- Node.js 20+

## Local Setup

```bash
# 1. Clone
git clone https://github.com/dllorente/premai2.git
cd premai2

# 2. Copy env vars
cp .env.example .env

# 3. Start infrastructure (postgres, redis, chromadb)
cd infra
docker compose up -d postgres redis chromadb
cd ..

# 4. Install Python dependencies
cd backend
poetry install

# 5. Run database migrations
poetry run alembic upgrade head
cd ..

# 6. Install root dev dependencies (concurrently)
npm install
```

```bash
# 7. Start frontend + backend + Celery worker with a single command
npm run dev
# Optional: also start ngrok (phone on any network, HTTPS)
npm run dev:all
```

Frontend at `http://localhost:3010` · API at `http://localhost:8000` · Docs at `http://localhost:8000/docs`

The `WORKER` process (`npm run dev:worker`, Celery with `--pool=solo`) processes ticket OCR and promo URL scraping; without it uploads stay pending.

**Testing on a phone:** on startup the `URLS` line prints the exact address to open on a phone on the same WiFi (`http://<current-LAN-IP>:3010`) and, with `dev:all`, the ngrok URL. Nothing to configure: the browser calls the API same-origin under `/api` and Next.js proxies it to FastAPI (`BACKEND_URL`, default `http://localhost:8000`), so a new IP from the router needs no `.env.local` or CORS change.

`dev:all` always uses the same ngrok domain (`tarot-friction-barbell.ngrok-free.dev`, the account's free static domain), so an app added to the iPhone home screen from that URL keeps working across restarts. Override it with `NGROK_URL=<your-domain> npm run dev:all`.

## Project Structure

```
premai2/
├── backend/               # FastAPI application
│   ├── app/
│   │   ├── api/           # Route handlers
│   │   ├── core/          # Config, security, deps, logging
│   │   ├── db/            # SQLAlchemy engine & base
│   │   ├── models/        # ORM models
│   │   ├── schemas/       # Pydantic request/response models
│   │   ├── services/      # Business logic
│   │   ├── agents/        # AI agents
│   │   └── tasks/         # Celery tasks
│   ├── alembic/           # Database migrations
│   ├── tests/
│   └── Dockerfile
├── frontend/              # Next.js 16 PWA
│   └── src/
│       ├── app/           # App Router pages (inicio, tickets, promos, perfil, ajustes)
│       ├── components/    # DashboardShell (App/Web toggle), TicketScreen (camera+gallery), shared UI
│       ├── contexts/      # ViewModeContext (app/web mode, persisted in localStorage)
│       ├── lib/           # API client, auth helpers, tickets API
│       └── middleware.ts  # Route protection
├── docs/                  # Project documentation (ProjectOS methodology, F0–F7)
├── infra/                 # Docker Compose
│   └── docker-compose.yml
├── logs/                  # Daily rotating logs (gitignored)
└── .github/workflows/     # CI/CD pipeline
```

## API Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/health` | — | Health check |
| POST | `/auth/register` | — | Create account |
| POST | `/auth/login` | — | Get tokens |
| POST | `/auth/refresh` | — | Rotate tokens |
| GET | `/auth/me` | Bearer | Current user |
| POST | `/tickets/upload` | Bearer | Upload ticket image (OCR async) |
| GET | `/tickets/` | Bearer | List user tickets |
| GET | `/tickets/{id}` | Bearer | Get ticket detail (includes matched promo) |
| POST | `/tickets/{id}/feedback` | Bearer | Submit 👍/👎 OCR accuracy feedback |
| GET | `/promos/` | Bearer | List active promos (`?promo_type=social|free|purchase`) |
| GET | `/promos/{id}` | Bearer | Promo detail incl. `legal_summary` (404 if not found) |
| POST | `/promo-sources/submit` | Bearer | Submit a promo URL for AI analysis |
| GET / PATCH | `/users/me` | Bearer | Current user profile / update `full_name` |
| GET / PATCH | `/users/me/preferences` | Bearer | Promo types, brands and digest settings (defaults created on first read) |

## Documentation

Project documentation follows the [ProjectOS methodology](https://claude.ai/artifact/7s9hK8eLpshBz2oyzNCkqN): 8 stages (F0 Discovery → F7 Operations), each closed by a decision gate, and 38 documents (29 mandatory). Start at [`docs/README.md`](docs/README.md), which lists every document with its type and status.

| Folder | Stage |
|--------|-------|
| `docs/F0-descubrimiento/` | Discovery: brief, market, Lean Canvas, feasibility |
| `docs/F1-producto/` | Product definition: vision, PRD, personas, MVP scope, backlog |
| `docs/F2-ux-ui/` | UX/UI design: flows, wireframes ([clickable canvas](https://claude.ai/artifact/3zGTXiARv1dubV656GxuxF)), prototype, design system, 5-user usability test plan |
| `docs/F3-arquitectura/` | Technical architecture: stack, data model, API, ADRs, security/GDPR, plan |
| `docs/F4-construccion/` | Build: sprints, dev guide, CI/CD, sprint reports |
| `docs/F5-calidad/` | QA: test plan, test cases, UAT |
| `docs/F6-lanzamiento/` | Launch: deploy/rollback, go-live, user help, legal texts |
| `docs/F7-operacion/` | Operations: runbook, monitoring/SLO, incidents, retrospective |

## Development

```bash
# Run pre-commit hooks manually
cd backend
poetry run pre-commit run --all-files -c ../.pre-commit-config.yaml

# Create a new migration after model changes
poetry run alembic revision --autogenerate -m "description"
poetry run alembic upgrade head

# View logs
tail -f ../logs/premai2.log

# Frontend: UI logic tests (node:test, no extra deps) and type check
cd ../frontend
npm test
npx tsc --noEmit
```

### Frontend design tokens

`frontend/src/app/globals.css` defines the design tokens (from the La Cuponera benchmark): one colour per meaning (`--primary` action, `--money` yellow for the benefit, `--raffle` violet, `--free` green, `--urgent` red), 4 radii (`--r-sm/md/lg/pill`) and a 4px spacing scale (`--s1`…`--s6`). Reusable pieces live in `frontend/src/components/ui/` (`Chip`, `BenefitPill`, `ExpiryChip`) and `frontend/src/components/PromoCard.tsx` (opens the promo page `/promos/[id]`, with a fixed «Subir ticket» button); display logic (benefit label, expiry urgency, brand colour, accent-insensitive search) is in `frontend/src/lib/promoDisplay.ts`.

## Roadmap

| Sprint | Feature |
|--------|---------|
| ✅ 1 | Foundations: auth, CI/CD, Docker, Next.js |
| ✅ 2 | OCR Agent — ticket ingestion, mobile-first UI, integration tests |
| ✅ 3 (3.1–3.7) | Promo Scraper + OCR Match + Ticket Detail + PII Sanitization + Discovery Agent |
| ✅ 4 | PromoType enum + legal_summary + GET /promos endpoint + Promos page with filters + `npm run dev` |
| 🚧 5 | User preferences (5.1 ✅) · confetti celebration when a ticket matches a promo ✅ · design tokens + new promo card + promo page ✅ → profile + participations → daily email digest → Telegram bot → Google OAuth |
| ⏸ — | Auto-participation with Playwright — **blocked by ADR-P01** (assisted participation recommended; see `docs/F1-producto/mvp-roadmap.md`) |
| 6 | Reports & notifications |
| 7 | Observability & security |
| 8 | Production deploy |
| 9+ | Mobile app (iOS & Android with React Native + Expo) |

**Planned auth additions:** Google OAuth (Sprint 5, task 5.10)

The product roadmap (phases, gates G1–G3 and proposed sprint numbering) lives in [`docs/F1-producto/mvp-roadmap.md`](docs/F1-producto/mvp-roadmap.md).

## License

Private — all rights reserved.
