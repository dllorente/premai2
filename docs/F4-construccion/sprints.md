# Plan de sprints y releases

> **Etapa:** F4 · Construcción · **Tipo:** Obligatorio · **Estado:** En curso  
> **Responsable:** David · **Fecha:** 2026-12-17

Reparte el backlog en sprints de 1–2 semanas.

## Duración de sprint

- Variable, por bloques de funcionalidad. El detalle de cada sprint está en `CHANGELOG.md`.

## Objetivo de cada sprint

| Sprint | Objetivo | Estado |
| --- | --- | --- |
| 1 | Cimientos: auth, CI/CD, Docker, Next.js | Hecho |
| 2 | Agente OCR: subida de tickets, UI móvil, tests de integración | Hecho |
| 3 (3.1–3.7) | Scraper de promos, match ticket ↔ promo, detalle de ticket, limpieza de datos personales, agente de descubrimiento | Hecho |
| 4 | Tipo de promo, resumen legal, endpoint y página de promos, `npm run dev` | Hecho |
| 5 | Preferencias (5.1 hecho), perfil y participaciones, resumen diario por email, bot de Telegram, Google OAuth | En curso |
| — | Participación automática con Playwright | Bloqueado por ADR-P01 (se recomienda participación asistida, Fase 2) |
| 6 | Informes y notificaciones | Pendiente |
| 7 | Observabilidad y seguridad | Pendiente |
| 8 | Despliegue a producción | Pendiente |
| 9+ | App móvil (React Native + Expo) | Pendiente |

## Historias asignadas

- Ver `CHANGELOG.md`, una sección por sprint.

## Fechas de release

- Aún no hay releases versionadas; todo está en `[Unreleased]`.

Numeración igual que el roadmap del `README.md`. La propuesta de renumeración por fases (Sprint 5 = MVP personal, 6–8 = diferencial, 9–11 = lanzamiento) está en [`mvp-roadmap.md`](../F1-producto/mvp-roadmap.md), pendiente de validar.

**Más detalle:** https://claude.ai/artifact/KhqxAdCrnmiKKJdeR5Mw2E
