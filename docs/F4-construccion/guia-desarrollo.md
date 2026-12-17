# Guía de desarrollo (README, convenciones, DoD)

> **Etapa:** F4 · Construcción · **Tipo:** Obligatorio · **Estado:** Hecho  
> **Responsable:** David · **Fecha:** 2026-12-17

Cómo se trabaja en el código.

## Cómo arrancar el proyecto

- Pasos completos en el `README.md` de la raíz: `.env`, `docker compose up -d postgres redis chromadb`, `poetry install`, `alembic upgrade head`, `npm install` y `npm run dev`.
- `npm run dev` arranca frontend, backend y worker de Celery; `npm run dev:all` añade ngrok para probar en el móvil.

## Convenciones de código y ramas

- Backend: ruff (lint y formato) y mypy, ejecutados con pre-commit (`.pre-commit-config.yaml`).
- Commits con Conventional Commits (`feat(sprintN): …`, `fix: …`, `chore: …`, `docs: …`).
- Rama principal `main`; cambios grandes en PR.
- Cada cambio actualiza `README.md` y `CHANGELOG.md` en el mismo commit.

## Definition of Done

- Código con lint y tipos sin errores y tests en verde (`poetry run pytest`).
- Migración de Alembic creada y probada (upgrade y downgrade) si cambia el modelo.
- `README.md`, `CHANGELOG.md` y el documento de `docs/` afectado actualizados.
- CI en verde en `main` y probado en el Mac y en el móvil.

## Revisión de código

- David revisa y aprueba cada cambio antes de hacerse; CI valida lint y tests en cada push y PR.

**Más detalle:** https://github.com/dllorente/premai2#readme
