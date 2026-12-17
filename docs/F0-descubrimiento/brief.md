# Brief del proyecto (one-pager)

> **Etapa:** F0 · Descubrimiento · **Tipo:** Obligatorio · **Estado:** En curso (pendiente de validar por David)  
> **Responsable:** David · **Fecha:** 2026-12-17

PremAI2 será el gestor personal de promociones y reembolsos del consumidor español: detecta las promociones de cualquier marca, las cruza con los tickets del usuario, le guía para participar y vigila que la marca pague.

**Fuentes:** [Documentación funcional, §1 Project Charter](https://claude.ai/artifact/1MjgCjANFFkECQMPqDF7Up) (15/12/2026), [Fichas ProjectOS](https://claude.ai/artifact/HKd97baSme5VPNidBfQww8), [Informe de mercado](https://claude.ai/artifact/KAKnRXYSnQ2gPU1NgcfU4m) (12/12/2026).

## Problema y oportunidad

- Las promociones de marca (reembolso 100 %, "prueba gratis", sorteos con ticket) están dispersas en cientos de webs, con bases legales largas y plazos cortos.
- El consumidor pierde el ticket, se le pasa el plazo o no sabe si cumple los requisitos.
- Cuando participa, el cobro tarda semanas y una parte no llega; nadie le avisa ni le ayuda a reclamar.
- Las apps existentes (Gelt, La Cuponera, Shopmium) solo cubren las marcas que les pagan y retienen el saldo con mínimos de retirada o caducidad.

**Oportunidad:** ninguna app cruza *todas* las promociones públicas de las marcas con *todos* los tickets del usuario y vigila el cobro (ver [mercado-competencia.md](mercado-competencia.md)).

## Usuario objetivo

Consumidor español que compra en supermercado. Detalle en [personas-journey.md](../F1-producto/personas-journey.md).

| Persona | En una línea |
| --- | --- |
| Laura, cazadora de promos | 38 años, participa en 3–5 promos al mes; pierde tickets y plazos |
| Javier, ahorrador ocasional | 29 años, no sabe que existen los reembolsos; leer bases le da pereza |
| Carmen, organizadora del hogar | 55 años, usa poco las apps, prefiere Telegram o email |

## Propuesta de valor en una frase

> "Que nadie vuelva a perder un reembolso o un premio por no enterarse, por perder el ticket o porque la marca no pagó."

Para consumidores que compran en supermercado y pierden dinero por desconocimiento, olvido o falta de seguimiento, PremAI2 es un radar neutral de todas las marcas con cartera de tickets, participación asistida y seguimiento de cobros; a diferencia de las apps de cashback, que son catálogos cerrados de anunciantes y custodian el saldo del usuario.

## Objetivos y métrica de éxito

| ID | Objetivo | Métrica | Meta | Plazo |
| --- | --- | --- | --- | --- |
| O1 | Cobertura del radar | Promociones activas indexadas en España | ≥ 300 | Lanzamiento público |
| O2 | Precisión del match | Matches ticket–promo confirmados por el usuario | ≥ 85 % | Lanzamiento público |
| O3 | Tracción | Usuarios activos mensuales (MAU) | 500 | 3 meses tras lanzamiento |
| O4 | Monetización | Conversión a Pro | 3 % | 3 meses tras lanzamiento |
| O5 | Valor entregado (North Star) | Euros recuperados por usuario activo al mes | ≥ 5 € | 3 meses tras lanzamiento |
| O6 | Coste unitario | Coste IA por ticket procesado | ≤ 0,02 € | Continuo |

O3 y O4 proceden del informe de mercado; O1, O2, O5 y O6 son propuestas para validar. Detalle en [vision-okr.md](../F1-producto/vision-okr.md).

## Restricciones

- **Equipo:** una persona (David) con apoyo de IA; un sprint cada 2–3 semanas.
- **Presupuesto:** operativo por debajo de 50 €/mes hasta tener ingresos (hosting, IA, búsqueda, email).
- **Plazo:** sin fecha de lanzamiento público fijada (ver preguntas abiertas).
- **Modelo:** el dinero nunca pasa por PremAI2 (ADR-P03); nunca se automatizan acciones en redes sociales (ADR-P05).

## Estado actual

El núcleo técnico ya está construido (Sprints 1–4 y tarea 5.1): auth JWT, PWA, OCR multiproveedor con sanitización de datos personales, radar de promos (discovery con Tavily + scraper LangGraph con Claude Haiku), match al subir ticket y preferencias de usuario. El proyecto se programó antes de definirse, por eso F0 y F1 se cierran ahora documentando lo decidido.

## Preguntas abiertas

- [ ] **ADR-P01:** participación asistida (recomendada) o automática. Condiciona M7, RN-05 y el riesgo R-01.
- [ ] Reparto entre plan gratis y Pro (RN-12).
- [ ] Retención máxima de imágenes de ticket: ¿12 meses? (RN-10).
- [ ] Lanzamiento público en 2027 o seguir como herramienta personal hasta cerrar la Fase 2.
- [ ] Revisión legal: ¿antes del lanzamiento público o antes de cobrar?
