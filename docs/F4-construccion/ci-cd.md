# Pipeline CI/CD y entornos

> **Etapa:** F4 · Construcción · **Tipo:** Obligatorio · **Estado:** En curso  
> **Responsable:** David · **Fecha:** 2026-12-17

Automatiza build, pruebas y despliegues.

## Entornos (local, staging, producción)

- Local: Docker Compose + `npm run dev`.
- Staging y producción: pendiente (Sprint 8).

## Pasos del pipeline

Fichero: `.github/workflows/ci-cd.yml`, en cada push y PR a `main`.

1. **Lint:** `ruff check` y `ruff format --check` en `backend/`.
2. **Tests:** PostgreSQL 16 y Redis 7 como servicios, `alembic upgrade head` y `pytest`.
3. **Build:** solo en push a `main`, imagen Docker de la API publicada en GHCR (`ghcr.io/dllorente/premai2/api`, etiquetas `latest` y `sha-…`).

## Variables y secretos (dónde se guardan)

- Local: `.env` (plantilla en `.env.example`, nunca se sube a git).
- CI: variables de test en el workflow; `GITHUB_TOKEN` para publicar en GHCR.

## Estrategia de versiones

- Imagen etiquetada por commit (`sha-…`) y `latest`. Versionado semántico previsto en `CHANGELOG.md` cuando haya la primera release.

**Más detalle:** https://github.com/dllorente/premai2/actions
