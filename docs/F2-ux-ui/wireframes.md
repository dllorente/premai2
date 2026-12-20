# Wireframes

> **Etapa:** F2 · Diseño UX/UI · **Tipo:** Obligatorio · **Estado:** Hecho (flujos clave)  
> **Responsable:** David · **Fecha:** 2026-12-20

Bocetos de baja fidelidad de cada pantalla. Esta versión cubre los dos flujos clave de la v1.0 con la participación asistida (ADR-P01): **participar** (PRD F3, M7) y **seguir el cobro** (PRD F4, M8). Aprobados por David el 20/12/2026.

**Lienzo navegable:** [Wireframes F2 PremAI2](https://claude.ai/artifact/3zGTXiARv1dubV656GxuxF) · móvil 390 × 844 · pulsa Play en una pantalla para recorrer el flujo. Es el mismo prototipo que se usa en el [test de usabilidad](usabilidad.md).

## Lista de pantallas

| ID | Pantalla | Flujo | Ruta propuesta | Reglas |
| --- | --- | --- | --- | --- |
| A1 | Ficha de la oportunidad | Participar | `/promos/[id]` | RN-03, RN-07 |
| A2 | Preparar participación | Participar | `/promos/[id]/participar` | RN-05 |
| A3 | Vuelta a la app: ¿lo has enviado? (hoja inferior) | Participar | sobre A2 | RN-05 |
| A4 | Participación enviada | Participar | `/cobros/[id]?nueva=1` | RN-08, RN-09 |
| B1 | Mis cobros | Cobrar | `/cobros` (pestaña nueva) | RN-09 |
| B2 | Detalle y cambio de estado | Cobrar | `/cobros/[id]` | RN-08 |
| B3 | Reclamar a la marca | Cobrar | `/cobros/[id]/reclamar` | RN-09 |

## Wireframe por pantalla

**A1 · Ficha de la oportunidad.** Cabecera con "Promo verificada". Tarjeta de la promo con el match explicado ("Tu ticket del 12/12 encaja · 92 %") y el plazo ("Quedan 9 días"). Debajo, en rojo, las banderas legales: si las bases prohíben participar mediante terceros va la primera (RN-07). Checklist "Lo que necesitas" con lo cumplido y lo pendiente, y enlace al resumen de las bases. Acciones: **Preparar participación** y "Ahora no".

**A2 · Preparar participación (paso 2 de 4).** Datos del usuario listos para copiar, cada uno con su botón Copiar: nombre, email, número de ticket e importe, IBAN enmascarado. Archivos que pide la marca: imagen del ticket (Guardar imagen) y foto del código de barras (Hacer foto). Recordatorio de que participa el propio usuario. Acción: **Abrir la web oficial**.

**A3 · ¿Has enviado la participación? (paso 3 de 4).** Hoja inferior que aparece al volver a la app tras abrir la web. Justificante opcional (captura o email de la marca). Acciones: **Sí, lo he enviado**, "Todavía no" y "He tenido un problema con la web".

**A4 · Participación enviada (paso 4 de 4).** Confirmación con la línea de estados: Enviada (hecho), Validada y Pagada con la fecha prevista. Aviso "Te avisamos el 09/02/2027" si no se ha marcado el cobro. Acciones: **Ver mis cobros** y "Seguir con otras promos".

**B1 · Mis cobros.** Resumen "Pendiente de cobrar" y "Cobrado en el año". Filtros: Todas, En curso, Reclamar (con contador), Cobradas. Lista de participaciones con importe, estado y fecha prevista; las que piden acción (reclamar) van primero y resaltadas, el resto por fecha prevista.

**B2 · Detalle y cambio de estado.** Importe esperado y línea de tiempo (Preparada, Enviada, Validada, Pagada prevista y fecha del aviso). Bloque "¿Novedades de la marca?" con Validada, Pagada y Rechazada; al elegir Pagada pide el importe recibido y **Guardar cobro**. Enlaces a ver ticket, ver bases y reclamar.

**B3 · Reclamar a la marca.** Aviso con los días de retraso y la fecha que decían las bases. Mensaje editable ya rellenado con promo, fecha de envío, ticket e importe. Acciones: Copiar texto, Abrir en el email, **He reclamado** (pasa a En reclamación) y "Ya he cobrado".

## Notas de comportamiento

- **Navegación:** la barra inferior queda Inicio · Promos · Ticket (botón central) · **Cobros** · Perfil. Ajustes pasa a Perfil.
- **PremAI2 no envía nada** a la marca ni la reclamación: el usuario lo hace en la web oficial o en su email (RN-05, RN-06).
- **Estado Enviada** solo con la confirmación explícita de A3. "Todavía no" deja la participación en Preparada.
- **Fecha prevista de pago** = fecha de envío + plazo de las bases, o 45 días si no lo dicen (RN-08). **Aviso de reclamación** = prevista + 7 días sin Pagada ni Rechazada (RN-09).
- **Pagada** suma el importe al ahorro acumulado y al resumen anual (M10) y lanza la celebración con confeti (HU-17). **Rechazada** pide un motivo opcional.
- **Participar en ≤ 5 pasos** (RNF-12): A1 → A2 → web de la marca → A3 → A4.
- **Pendiente de dibujar:** estados vacío (sin participaciones), carga y error (web de la marca caída, sin red); variante plan gratuito cuando el seguimiento de cobros es Pro (RN-12).
