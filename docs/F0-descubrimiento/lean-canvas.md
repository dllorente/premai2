# Modelo de negocio (Lean Canvas)

> **Etapa:** F0 · Descubrimiento · **Tipo:** Obligatorio · **Estado:** En curso (borrador pendiente de validar por David)  
> **Responsable:** David · **Fecha:** 2026-12-17

PremAI2 gana dinero con freemium (Pro a 2,99 €/mes) y afiliación en un canal público, nunca custodiando dinero ni vendiendo datos.

**Fuentes:** [Fichas ProjectOS](https://claude.ai/artifact/HKd97baSme5VPNidBfQww8), [Informe de mercado, monetización](https://claude.ai/artifact/KAKnRXYSnQ2gPU1NgcfU4m), ADR-P03, P04 y P08 de la [Documentación funcional](https://claude.ai/artifact/1MjgCjANFFkECQMPqDF7Up).

| Bloque | Contenido |
| --- | --- |
| **Problema** | Promos dispersas y difíciles de leer; tickets perdidos y plazos vencidos; cobros que no llegan sin que nadie avise. Alternativas actuales: apps de cashback de catálogo cerrado, Chollometro, hacerlo a mano. |
| **Segmentos de cliente** | Consumidores de supermercado en España. *Early adopters:* "cazadores de promos" que ya participan en 3–5 al mes y siguen canales de Telegram de chollos. |
| **Propuesta de valor única** | Radar neutral de todas las marcas con cartera de tickets, participación asistida y seguimiento de cobros; sin saldo retenido. *Concepto de alto nivel:* "el gestor de reembolsos que se lee la letra pequeña por ti". |
| **Solución** | Radar con IA (discovery con Tavily, scraper LangGraph con Claude Haiku, resumen legal); OCR de tickets con match automático y retroactivo; ficha con checklist y banderas legales; recordatorios de plazo y de cobro; digest diario y bot de Telegram. |
| **Canales** | Canal público de Telegram y páginas SEO por promoción (se alimentan solos del scraper); PWA instalable; boca a boca por el contador de ahorro. |
| **Fuentes de ingresos** | Freemium: gratis 5 tickets/mes y digest; Pro 2,99 €/mes o 24 €/año con tickets ilimitados, match retroactivo, seguimiento de cobros, alertas y resumen anual. Afiliación en el canal público (Amazon, Awin, referidos). A futuro: destacados de marca siempre etiquetados. **No:** publicidad display ni venta de datos. |
| **Estructura de costes** | IA (OCR y extracción, Claude Haiku por defecto), búsqueda (Tavily), hosting (Vercel y Railway o Render, ~20–50 €), email (SendGrid), revisión legal puntual, cuota de autónomo cuando haya ingresos habituales. Objetivo: < 50 €/mes antes de ingresos. |
| **Métricas clave** | Euros recuperados por usuario activo al mes (North Star), MAU, conversión a Pro, precisión del match, promociones activas indexadas, coste IA por ticket. |
| **Ventaja injusta** | Neutralidad (el orden nunca depende del patrocinio), match retroactivo sobre una cartera universal de tickets y un pipeline de IA ya construido con coste unitario bajo. |

## Viabilidad de cada modelo de ingresos

| Modelo | Pasivo | Potencial | Veredicto |
| --- | --- | --- | --- |
| Freemium (Pro) | Alto | Medio | Hacer |
| Canal público + afiliación | Alto | Medio | Hacer |
| Destacados de marca | Bajo | Medio | Más adelante, con tracción |
| API de promos | Medio | Bajo | Opcional |
| Validación de tickets B2B | Bajo | Alto | No ahora: exige venta y soporte |
| Publicidad display | Alto | Muy bajo | No: estropea la confianza |
| Venta de datos de compra | — | Solo a gran escala | No: RGPD y reputación |

## Pendiente de validar

- [ ] Reparto exacto entre plan gratis y Pro (RN-12).
- [ ] Precio de Pro: 2,99 €/mes y 24 €/año.
- [ ] Proveedor de pago: Stripe Tax o "merchant of record" (Paddle, Lemon Squeezy) — riesgo R-11.
