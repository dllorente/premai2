# Modelo de datos

> **Etapa:** F3 · Arquitectura técnica · **Tipo:** Obligatorio · **Estado:** En curso  
> **Responsable:** David · **Fecha:** 2026-12-17

Define entidades, relaciones y origen de los datos.

## Diagrama entidad-relación

```
users 1──1 user_preferences
users 1──N tickets 1──1 ticket_feedbacks
tickets N──M promotions   (vía ticket_promotions)
promo_sources 1──N promotions
```

## Diccionario de datos

| Tabla | Campos principales |
| --- | --- |
| `users` | email (único), full_name, hashed_password, is_active, is_superuser |
| `user_preferences` | user_id (PK, FK), promo_types, brands (JSON), email_digest, digest_hour, telegram_chat_id |
| `tickets` | user_id, image_path, status, store, purchased_at, total_amount, ticket_number, brands, products, raw_text (sin datos personales), ocr_provider, ocr_error |
| `ticket_feedbacks` | ticket_id (único), vote (up/down) |
| `ticket_promotions` | ticket_id, promotion_id, confidence (high/medium/low), matched_at |
| `promo_sources` | url (única), name, source_type, brand, scrape_frequency_hours, last_scraped_at, is_active |
| `promotions` | source_id, title, promo_type (social/free/purchase), brand, requirements, participation_url, prize_description, legal_summary, start_date, end_date, requires_ticket, tickets_required, is_active, content_hash |

Todas las tablas tienen `created_at` y, cuando aplica, `updated_at`. Fuente de verdad: `backend/app/models/` y `backend/alembic/versions/`.

## Fuentes y carga de datos

- Tickets: foto subida por el usuario, procesada por OCR en el worker.
- Promos: fuentes semilla (`backend/fixtures/promo_sources.json`, `scripts/seed_promo_sources.py`), URLs enviadas por el usuario y el agente de descubrimiento (Tavily).

## Retención y copias de seguridad

- Pendiente de definir.

**Más detalle:** https://claude.ai/artifact/KhqxAdCrnmiKKJdeR5Mw2E
