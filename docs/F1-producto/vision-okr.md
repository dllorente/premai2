# Visión de producto y objetivos (OKR/KPI)

> **Etapa:** F1 · Definición de producto · **Tipo:** Obligatorio · **Estado:** En curso (pendiente de validar por David)  
> **Responsable:** David · **Fecha:** 2026-12-17

La North Star de PremAI2 es **euros recuperados por usuario activo al mes (≥ 5 €)**; el resto de objetivos la sostienen.

**Fuentes:** [Documentación funcional, §1 Project Charter y §7 Roadmap](https://claude.ai/artifact/1MjgCjANFFkECQMPqDF7Up), [Informe de mercado](https://claude.ai/artifact/KAKnRXYSnQ2gPU1NgcfU4m).

## Declaración de visión

> "Que nadie vuelva a perder un reembolso o un premio por no enterarse, por perder el ticket o porque la marca no pagó."

PremAI2 será el gestor personal de promociones y reembolsos del consumidor español: detecta las promociones de cualquier marca, las cruza con los tickets del usuario, le guía para participar y vigila que la marca pague.

## Objetivos a 3, 6 y 12 meses

Los plazos cuentan desde hoy (diciembre de 2026) y siguen las fases del [roadmap](mvp-roadmap.md). Son una propuesta: dependen de la fecha de lanzamiento, que sigue abierta.

| Horizonte | Fase | Objetivo | Resultado clave |
| --- | --- | --- | --- |
| 3 meses (mar 2027) | Fase 1 cerrada, Fase 2 en curso | MVP personal en uso diario | Sprint 5 cerrado (G1); David usa PremAI2 con sus propios tickets; ADR-P01 decidida |
| 6 meses (jun 2027) | Fase 2 cerrada | Producto diferencial listo | Participación asistida, seguimiento de cobros y match retroactivo funcionando; match ≥ 85 % en 100 tickets reales (O2); ≥ 300 promos activas (O1) |
| 12 meses (dic 2027) | Fase 3 y 4 | Lanzamiento y medida | Revisión legal superada (G2); beta pública; 500 MAU y 3 % Pro a los 3 meses del lanzamiento (G3) |

## KPI principales y valor objetivo

| ID | KPI | Meta | Plazo | Origen |
| --- | --- | --- | --- | --- |
| O5 | Euros recuperados por usuario activo al mes (**North Star**) | ≥ 5 € | 3 meses tras lanzamiento | Propuesta |
| O1 | Promociones activas indexadas en España | ≥ 300 | Lanzamiento público | Propuesta |
| O2 | Matches ticket–promo confirmados por el usuario | ≥ 85 % | Lanzamiento público | Propuesta |
| O3 | Usuarios activos mensuales (MAU) | 500 | 3 meses tras lanzamiento | Informe de mercado |
| O4 | Conversión a Pro | 3 % | 3 meses tras lanzamiento | Informe de mercado |
| O6 | Coste IA por ticket procesado | ≤ 0,02 € | Continuo | Propuesta |

**Éxito:** O3 y O4 cumplidos a los 3 meses; se exploran destacados de marca.  
**Parada o pivote:** < 150 MAU o < 1 % de conversión a los 3 meses; PremAI2 queda como herramienta personal y portfolio.

## Lo que NO es el producto

- No participa por el usuario sin su confirmación (ADR-P01, pendiente) ni automatiza acciones en redes sociales (ADR-P05).
- No es una app de cashback con saldo propio: el dinero va siempre de la marca al usuario (ADR-P03).
- No es un catálogo de anunciantes: el orden personal nunca depende del patrocinio (ADR-P08).
- No vende datos de compra ni muestra publicidad display (ADR-P04).
- No es una app nativa en la v1.0 (ADR-P06) ni sale de España y del español (ADR-P07).
- No es un producto B2B para marcas (de momento).
- No es asesoramiento fiscal ni jurídico: el resumen anual de premios es una ayuda.
