# Estudio de mercado y competencia

> **Etapa:** F0 · Descubrimiento · **Tipo:** Obligatorio · **Estado:** Hecho  
> **Responsable:** Claude (investigación), validado por David · **Fecha:** 2026-12-12

El hueco no es participar por el usuario: es que no pierda nunca un reembolso. Las apps de cashback por ticket en España son jardines cerrados de una marca o de un catálogo de socios; nadie cruza todas las promociones públicas con todos los tickets, avisa del plazo y vigila el cobro.

**Fuentes:** [Informe de mercado PremAI2](https://claude.ai/artifact/KAKnRXYSnQ2gPU1NgcfU4m) (12/12/2026, con sus 10 fuentes) y [Documentación funcional, §3 Benchmark](https://claude.ai/artifact/1MjgCjANFFkECQMPqDF7Up).

## Tendencias y tamaño de mercado

- Los supermercados ya emiten ticket digital (Mercadona, Lidl Plus, Mi Carrefour), lo que facilita la captura sin papel.
- Las marcas publican cada vez más promociones de reembolso 100 % y sorteos con ticket en sus propias webs, fuera de las apps de cashback.
- La OCU denunció a La Cuponera en febrero de 2026 (saldo que caduca a 90 días, condiciones dispersas): hay demanda de transparencia pro-consumidor.
- **Tamaño de mercado:** el informe no da cifras de mercado total (TAM/SAM). Da escenarios propios de ingresos por número de usuarios activos:

| Usuarios activos | Ingresos/mes | Costes/mes |
| --- | --- | --- |
| 500 | ~70 € | ~50 € |
| 5.000 | ~700 € | ~150 € |
| 10.000 | ~1.400 € | ~250 € |

Supuestos: 3 % de conversión a Pro a 2,99 €, 0,05 € de afiliación por usuario activo al mes, 0,01 € de IA por ticket y 8 tickets por usuario. Son órdenes de magnitud, no previsiones. Pregunta abierta: estimar cuántos consumidores españoles participan en promociones de reembolso.

## Competidores directos e indirectos

| Servicio | Modelo | Qué adoptar | Qué evitar |
| --- | --- | --- | --- |
| Gelt (ES) | Foto de ticket en súper socios; ofertas semanales; las marcas pagan | Calendario semanal; validación visual del ticket | Validaciones lentas, retirada mínima de 20 €, 2 €/mes a inactivos |
| La Cuponera (P&G, ES) | Reembolso por ticket de marcas P&G | Experiencia guiada de una sola marca | Saldo que caduca a 90 días, bloqueos; denunciada por la OCU |
| Shopmium (FR, ES, UK) | Oferta por producto; foto de ticket y código de barras | Paso guiado "fotografía el código de barras" | Catálogo limitado a anunciantes |
| Fetch (EE. UU.) | Escanea cualquier ticket y da puntos; las marcas pagan | Captura universal; recibos desde el email; recompensa mínima por ticket | Puntos que caducan; canje mínimo; modelo que exige millones de usuarios |
| Ibotta (EE. UU.) | Activar ofertas antes de comprar; cashback | Lista "mis ofertas"; plazo claro para subir el ticket | Retirada mínima de 20 $ y cuota a inactivos |
| Paribus (EE. UU.) | Lee recibos del email y reclama bajadas de precio | Cultura de "te reclamamos lo que te deben" | Reclamar sin confirmación del usuario |
| iGraal, Widilo, Letyshop | Cashback online por afiliación (3–5 %) | Enlaces de afiliado como ingreso complementario | No sirve para tienda física ni promos de marca |
| Chollometro | Comunidad de chollos y concursos | Validación comunitaria; contenido SEO | Sin personalización ni seguimiento |
| Ticket digital de supermercados | El súper envía el ticket por email o app | Dirección de reenvío personal | Depender de integraciones con cada cadena |
| Easypromos (B2B) | Herramienta de promos para marcas, desde 149 €/mes | Referencia de precio para un futuro B2B | — |

### Mapa de capacidades

● lo hace · ◐ parcial · ○ no lo hace

| Servicio | Promos de cualquier marca | Ticket OCR | Sorteos y gratis | Bases explicadas | Vigila el cobro |
| --- | --- | --- | --- | --- | --- |
| Gelt | ○ | ● | ○ | ○ | ◐ |
| La Cuponera | ○ | ● | ○ | ○ | ◐ |
| Shopmium | ○ | ● | ○ | ○ | ◐ |
| iGraal, Letyshop, Widilo | ◐ | ○ | ○ | ○ | ◐ |
| Chollometro | ● | ○ | ● | ○ | ○ |
| Fetch | ◐ | ● | ○ | ○ | ◐ |
| **PremAI2 (propuesta)** | ● | ● | ● | ● | ● |

## Huecos detectados

1. **Radar multi-marca:** las promos que las marcas publican en sus webs no están en ninguna app.
2. **Match retroactivo:** avisar cuando una promo nueva encaja con un ticket ya guardado.
3. **Rastreo de cobros:** estados por participación, recordatorio y plantilla de reclamación.
4. **Bases en 5 líneas con banderas:** prohíbe automatizar, pide DNI, cesión de imagen, IRPF.
5. **Resumen anual de premios para la Renta.**

## Conclusión: dónde nos diferenciamos

Posicionamiento: "el que se lee la letra pequeña por ti y se asegura de que cobras". Del lado del consumidor, sin saldo que caduque ni retirada mínima, porque el dinero lo paga la marca directamente. La participación 100 % automática choca con las bases legales y con los términos de las redes sociales, así que debe ser asistida (ADR-P01, ver [viabilidad-riesgos.md](viabilidad-riesgos.md)).

Patrones que se adoptan: captura universal de tickets, bandeja única de oportunidades ordenada por plazo, estados visibles tipo pedido, contador de ahorro en Inicio, recibos por email (fase 2), transparencia radical (patrocinio siempre etiquetado) y comunidad ligera ("me pagaron" / "no pagan", fase 3).
