# Análisis de viabilidad y riesgos

> **Etapa:** F0 · Descubrimiento · **Tipo:** Opcional · **Estado:** En curso (go/no-go pendiente de firma)  
> **Responsable:** David · **Fecha:** 2026-12-17

PremAI2 es viable técnicamente (el núcleo ya funciona) y económicamente (coste < 50 €/mes). El punto débil es legal: la participación automática y los datos de los tickets. Propuesta: **go condicionado**.

**Fuentes:** [Documentación funcional, §4 Registro de riesgos y §6 ADR](https://claude.ai/artifact/1MjgCjANFFkECQMPqDF7Up), [Fichas ProjectOS](https://claude.ai/artifact/HKd97baSme5VPNidBfQww8), [Informe de mercado, legal y RGPD](https://claude.ai/artifact/KAKnRXYSnQ2gPU1NgcfU4m). Resumen orientativo, no asesoramiento jurídico.

## Viabilidad

| Dimensión | Valoración | Motivo |
| --- | --- | --- |
| Técnica | Alta, demostrada | OCR multiproveedor, scraper, discovery, match y PWA funcionan en local con CI en verde (37 tests de backend) |
| Legal | Débil | Las bases de grandes marcas anulan participaciones automáticas o de terceros (ej. Coca-Cola, cláusula 5.1.4); los tickets pueden contener datos de salud (farmacia). Necesita revisión de un abogado de protección de datos antes de abrir a terceros |
| Económica | Media | Coste operativo bajo (céntimos por ticket con Haiku); el ingreso depende de la conversión a Pro, todavía sin validar |
| Equipo | Media | Una persona con apoyo de IA; mitigado con documentación viva, CI y alcance por fases (R-15) |

## Registro de riesgos

Escala: probabilidad (P) e impacto (I) de 1 a 5; nivel = P × I. Ordenado por nivel.

| ID | Riesgo | Categoría | P | I | Nivel | Mitigación | Dueño |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R-01 | Las bases anulan participaciones automáticas o vía terceros; el usuario pierde el premio y reclama a PremAI2 | Legal | 4 | 5 | **20** | Participación asistida con confirmación (ADR-P01); bandera "prohíbe automatizar"; términos claros | David |
| R-03 | Cambios en webs de marca rompen el scraping o bloquean el acceso | Terceros | 4 | 4 | **16** | Extracción con IA tolerante a cambios; alertas de salud de fuente; cola de revisión; sugerencias de usuarios | David |
| R-08 | No se consigue tracción (< 150 MAU a 3 meses) | Negocio | 4 | 4 | **16** | Canal público SEO y Telegram desde el inicio; criterio de parada en el Charter | David |
| R-02 | Tickets con datos de salud (farmacia) u otros datos sensibles | RGPD | 3 | 5 | **15** | No guardar líneas de farmacia; sanitizar PII; borrar imagen tras uso; EIPD si hay perfilado | David + abogado |
| R-04 | Errores de la IA en fechas o requisitos llevan a participar mal | Producto | 3 | 4 | 12 | Umbral de confianza; enlace siempre a bases oficiales; revisión manual de promos destacadas | David |
| R-15 | Proyecto de una sola persona: disponibilidad y foco | Proyecto | 3 | 4 | 12 | Documentación viva, CI, alcance por fases, puertas de decisión | David |
| R-14 | Brecha de seguridad con datos de compra | Seguridad | 2 | 5 | 10 | Cifrado, mínimo privilegio, auditoría de dependencias, copias, plan de respuesta 72 h (AEPD) | David |
| R-05 | Transferencia internacional de imágenes a proveedores IA de EE. UU. | RGPD | 3 | 3 | 9 | Un proveedor por defecto; DPA firmado; base de transferencia en la política; sin entrenamiento con datos | David |
| R-07 | Coste de IA crece más rápido que los ingresos | Negocio | 3 | 3 | 9 | Haiku por defecto, caché por hash, límite de tickets en plan gratis, alerta de coste diario | David |
| R-11 | Fiscalidad de la actividad: alta, IVA de servicios digitales | Legal/Fiscal | 3 | 3 | 9 | Stripe Tax o "merchant of record"; asesor fiscal antes de cobrar | David |
| R-13 | Dependencia de un proveedor IA o de Tavily (precios, caídas) | Terceros | 3 | 3 | 9 | Capa de proveedores intercambiable (ya existe en OCR); fallback secuencial | David |
| R-16 | El usuario percibe la app como "otra de cupones" o teme por sus datos | Negocio | 3 | 3 | 9 | Mensaje "del lado del consumidor"; sin venta de datos; transparencia de patrocinio | David |
| R-06 | Automatizar acciones en redes sociales suspende cuentas del usuario | Terceros | 2 | 4 | 8 | Prohibido por diseño (RN-06): solo abrir el post | David |
| R-09 | Conflicto con marcas o con la Ley de Propiedad Intelectual por reproducir bases | Legal | 2 | 3 | 6 | Resumir y enlazar, nunca copiar bases íntegras; respetar robots.txt | David |
| R-10 | Comunicaciones comerciales sin consentimiento (LSSI) | Legal | 2 | 3 | 6 | Casillas separadas, baja en un clic, digest como servicio | David |
| R-12 | Fraude: tickets manipulados o reutilizados | Producto | 2 | 3 | 6 | PremAI2 no paga, la marca valida; detección de duplicados | David |

## Decisión go / no-go (propuesta para firmar)

**Go condicionado:**

1. **Como herramienta personal: go ya.** No hay riesgo de terceros y el coste es bajo.
2. **Como producto público: go si se cumplen las dos condiciones:**
   - David elige participación asistida (ADR-P01).
   - La revisión legal de privacidad, términos y modelo de participación no encuentra bloqueos (puerta G2).

**Criterio de parada:** menos de 150 MAU o menos del 1 % de conversión a Pro a los 3 meses del lanzamiento → PremAI2 queda como herramienta personal y portfolio.

| Decisión | Firma | Fecha |
| --- | --- | --- |
| Go / no-go de F0 | _pendiente (David)_ | _pendiente_ |
