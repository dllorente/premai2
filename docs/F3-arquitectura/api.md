# Especificación de API e integraciones

> **Etapa:** F3 · Arquitectura técnica · **Tipo:** Obligatorio · **Estado:** En curso  
> **Responsable:** David · **Fecha:** 2026-12-17

Contratos entre frontend, backend y terceros.

## Endpoints (OpenAPI)

La especificación completa está en `http://localhost:8000/docs` con el backend arrancado.

| Método | Ruta | Auth | Descripción |
| --- | --- | --- | --- |
| GET | `/health` | — | Estado del servicio |
| POST | `/auth/register` · `/auth/login` · `/auth/refresh` | — | Alta, login y renovación de tokens |
| GET | `/auth/me` | Bearer | Usuario actual |
| POST | `/tickets/upload` | Bearer | Subir foto de ticket (OCR asíncrono) |
| GET | `/tickets/` · `/tickets/{id}` | Bearer | Listar tickets y ver detalle con promo asociada |
| POST | `/tickets/{id}/feedback` | Bearer | Valorar el OCR (👍/👎) |
| GET | `/promos/` | Bearer | Promos activas (`?promo_type=social\|free\|purchase`) |
| POST | `/promo-sources/submit` | Bearer | Enviar una URL de promo para análisis |
| GET / PATCH | `/users/me` · `/users/me/preferences` | Bearer | Perfil y preferencias |

## Autenticación

- JWT Bearer con access y refresh token; contraseñas con argon2. Google OAuth previsto en el Sprint 5.

## Integraciones externas y límites

- Anthropic (Claude), Google Gemini y OpenAI para OCR (`OCR_PROVIDER`: claude, gemini, openai o ensemble).
- Tavily para descubrir promos en la web.
- Límites y costes por proveedor: pendiente de documentar.

## Gestión de errores

- Errores HTTP estándar de FastAPI con `detail`. Los fallos de OCR se guardan en `tickets.ocr_error` y el ticket queda con su `status`.

**Más detalle:** https://claude.ai/artifact/KhqxAdCrnmiKKJdeR5Mw2E
