# Documento de arquitectura y stack

> **Etapa:** F3 · Arquitectura técnica · **Tipo:** Obligatorio · **Estado:** Hecho  
> **Responsable:** David · **Fecha:** 2026-12-17

Explica componentes, tecnologías y cómo se conectan.

## Diagrama de contexto y contenedores (C4)

```
 Usuario (móvil / escritorio)
        │  HTTPS
        ▼
 ┌──────────────────────┐   /api/* (proxy)   ┌──────────────────────┐
 │ Frontend Next.js PWA │ ─────────────────▶ │ API FastAPI (async)  │
 └──────────────────────┘                    └──────────┬───────────┘
                                                        │ encola tareas
              ┌──────────────┬──────────────┬───────────┴──────┐
              ▼              ▼              ▼                  ▼
        PostgreSQL 16     Redis 7       ChromaDB        Worker Celery
        (datos)        (broker/caché)  (vectores)   OCR · scraping · discovery
                                                           │
                                     Claude / Gemini / OpenAI · Tavily (APIs externas)
```

## Stack elegido y motivo

| Capa | Tecnología |
| --- | --- |
| API | FastAPI + SQLAlchemy 2.0 async, Pydantic |
| Base de datos | PostgreSQL 16 + Alembic (migraciones) |
| Cola y caché | Celery + Celery Beat (scraping de fuentes cada hora, zona Europe/Madrid) + Redis 7 |
| Vectores | ChromaDB |
| Autenticación | JWT (python-jose) + argon2 (passlib) |
| Agentes | LangGraph (scraper de promos) con `langchain-anthropic` |
| IA | Claude (OCR y análisis de promos), Gemini y OpenAI como alternativas de OCR, Tavily para descubrir promos |
| Frontend | Next.js (App Router, PWA), React Query |
| Infra | Docker Compose en local; imagen de la API en GHCR |

Motivo: Python para la parte de IA y scraping, API asíncrona para no bloquear con llamadas a modelos, y PWA para usarla en el móvil sin pasar por las tiendas de apps.

## Infraestructura y entornos

- Local: `infra/docker-compose.yml` (postgres, redis, chromadb, api) + `npm run dev` (frontend, backend y worker).
- Móvil en desarrollo: misma WiFi o ngrok con dominio fijo (`npm run dev:all`).
- Staging y producción: pendiente (Sprint 8 del roadmap).

## Escalabilidad y costes estimados

- Pendiente de estimar. Los costes variables principales son las llamadas a modelos de IA (OCR y análisis de promos) y a Tavily.

**Más detalle:** https://claude.ai/artifact/KhqxAdCrnmiKKJdeR5Mw2E
