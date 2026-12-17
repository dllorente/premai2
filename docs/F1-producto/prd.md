# Documento funcional (PRD)

> **Etapa:** F1 · Definición de producto · **Tipo:** Obligatorio · **Estado:** En curso (pendiente de validar por David)  
> **Responsable:** David · **Fecha:** 2026-12-17

PremAI2 se organiza en 13 módulos alrededor de un ciclo único: **detectar → cruzar con tickets → participar → cobrar → recordar**. Cinco existen en parte (Sprints 1–4); los diferenciales (match retroactivo, participación asistida, seguimiento de cobros, banderas legales) son nuevos.

**Fuente:** [Documentación funcional, §2](https://claude.ai/artifact/1MjgCjANFFkECQMPqDF7Up) (15/12/2026), con diagramas del ciclo de la participación y de la arquitectura funcional. Redactado con la opción recomendada de ADR-P01 (participación asistida); si David elige la automática cambian M7, RN-05 y el riesgo R-01.

## Contexto y objetivos

Ver [brief](../F0-descubrimiento/brief.md) y [visión y OKR](vision-okr.md). North Star: ≥ 5 € recuperados por usuario activo al mes.

## Usuarios y roles

| Rol | Quién | Qué puede hacer |
| --- | --- | --- |
| Usuario (plan gratis) | Laura, Javier, Carmen ([personas](personas-journey.md)) | 5 tickets/mes, catálogo, match al subir, digest diario |
| Usuario Pro | Igual, con suscripción | Tickets ilimitados, match retroactivo, seguimiento de cobros, alertas instantáneas, resumen anual |
| Operador | David | Back-office: curación de promos, fuentes, cola de revisión, métricas de coste |

## Módulos y funcionalidades

| ID | Módulo | Qué resuelve | Estado hoy | Prioridad v1.0 |
| --- | --- | --- | --- | --- |
| M1 | Cuenta y onboarding | Registro (email, Google), datos básicos, preferencias, consentimientos | Parcial: JWT y registro hechos; preferencias (5.1) hechas; Google en 5.10 | Must |
| M2 | Radar de promociones | Descubrir fuentes (Tavily), extraer y normalizar promos, clasificar tipo, resumen legal | Hecho en gran parte: scraper LangGraph, discovery, `promo_type`, `legal_summary` | Must |
| M3 | Banderas legales | Detectar en las bases: prohíbe automatizar, pide DNI, cesión de imagen, premio con IRPF, una participación por persona | Nuevo | Must |
| M4 | Catálogo y ficha de promo | Buscar y filtrar por tipo, marca, categoría, plazo, requisitos; ficha con checklist | Parcial: listado con filtro por tipo | Must |
| M5 | Cartera de tickets | Capturar por cámara, galería, PDF o reenvío de email; OCR; líneas de producto; guardar con caducidad | Parcial: cámara, galería, OCR multiproveedor, PII | Must |
| M6 | Motor de match | Cruce ticket–promo con confianza y explicación; match retroactivo al llegar promos nuevas | Parcial: match al subir ticket | Must |
| M7 | Participación asistida | Checklist, datos listos para copiar o prerrelleno, abrir la web de la marca, confirmación del usuario | Nuevo (tabla `participations` en 5.2) | Must |
| M8 | Seguimiento de cobros y premios | Estados, fecha prevista de pago, recordatorios, plantilla de reclamación, registro del cobro | Nuevo | Must |
| M9 | Notificaciones | Digest diario, alertas de plazo, push web, Telegram, preferencias de canal | Planificado en Sprint 5 (5.4–5.9) | Must |
| M10 | Perfil, historial y estadísticas | Ahorro acumulado, historial, resumen anual de premios (PDF) | Placeholder | Should |
| M11 | Canal público y SEO | Páginas públicas por promo y temáticas, canal de Telegram, enlaces de afiliado | Nuevo | Should |
| M12 | Suscripción Pro | Límites del plan gratuito, pago mensual y anual, gestión de suscripción | Nuevo | Should |
| M13 | Back-office y privacidad | Curación de promos, fuentes, cola de revisión, sugerencias; exportar y borrar cuenta, retención | Parcial: sugerir URL | Must |

Las 24 historias de usuario con sus criterios de aceptación están en el [backlog](backlog.md).

## Flujos principales

Todos terminan en una acción del usuario o en un aviso; ninguno envía datos a una marca sin su confirmación.

**F1. Escanear un ticket**
1. El usuario abre la pestaña Ticket (FAB central) y elige cámara, galería o PDF.
2. La app comprueba nitidez y recorte; si no es legible, pide repetir la foto.
3. El OCR extrae tienda, fecha, líneas de producto, importe y número de ticket; se eliminan datos personales y líneas sensibles (farmacia).
4. El usuario revisa y corrige si hace falta (opcional).
5. El motor de match cruza el ticket con las promos activas y muestra las coincidencias con su confianza.
6. Desde cada coincidencia, el usuario puede pasar a F3 o descartarla.

**F2. Match retroactivo**
1. El radar publica una promo nueva o actualizada.
2. El motor busca tickets de todos los usuarios con compras dentro del periodo de la promo.
3. Para cada coincidencia con confianza suficiente, crea una oportunidad y avisa al usuario con los días restantes.
4. Si el usuario no actúa, recibe un recordatorio 3 días antes del fin del plazo.

**F3. Participación asistida**
1. La ficha muestra checklist de requisitos y banderas legales.
2. La app prepara lo necesario: datos del usuario para copiar, imagen del ticket, foto del código de barras si se pide.
3. El usuario pulsa "Participar en la web oficial" y completa el envío allí.
4. Vuelve a la app y confirma "Lo he enviado", opcionalmente con justificante.
5. La participación pasa a Enviada y se calcula la fecha prevista de pago según las bases.

**F4. Seguimiento de cobro**
1. Cada participación tiene estado y fecha prevista.
2. El usuario marca Validada, Pagada o Rechazada cuando recibe noticias de la marca.
3. Si llega la fecha prevista + 7 días sin pago, la app propone reclamar con plantilla.
4. Al marcar Pagada se suma al ahorro acumulado y al resumen anual.

**F5. Digest diario**
1. A las 8:00 (Europe/Madrid) se seleccionan promos nuevas de las últimas 24 h según preferencias.
2. Se añaden oportunidades de match y plazos que vencen.
3. Si no hay nada, no se envía.
4. Se envía por el canal elegido con enlace de baja en un clic.

## Ciclo de vida de una participación

```
Oportunidad ──▶ Preparada ──(usuario confirma, RN-05)──▶ Enviada ──▶ Validada ──▶ Pagada
                    │                                        │            │
                    └──▶ Descartada                          └──▶ Rechazada ◀┘
                                      Enviada/Validada + (fecha prevista + 7 días, RN-09) ──▶ En reclamación ──▶ Pagada | Rechazada
```

> **Nota para Sprint 5, tarea 5.2:** el plan técnico propone `status` = pending / submitted / won / lost. Debe alinearse con estos estados (preparada, enviada, validada, pagada, rechazada, en reclamación) y guardar la fecha prevista de pago antes de programarse.

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-01 | Una promoción es activa si hoy está entre su fecha de inicio y fin y no está marcada como agotada. |
| RN-02 | Un ticket es elegible para una promo si la fecha de compra está en el periodo de compra de la promo, contiene al menos un producto que cumple y el plazo de participación sigue abierto. |
| RN-03 | El match se muestra con confianza ≥ 0,7; entre 0,5 y 0,7 como "posible"; por debajo no se muestra. (Umbrales a calibrar con datos reales.) |
| RN-04 | Un mismo ticket no se ofrece dos veces para la misma promo; si las bases limitan participaciones por persona, se respeta el límite. |
| RN-05 | PremAI2 nunca envía una participación sin confirmación explícita del usuario (sujeto a ADR-P01). |
| RN-06 | PremAI2 nunca realiza acciones en redes sociales (seguir, comentar, dar "me gusta") en nombre del usuario. |
| RN-07 | Si las bases prohíben participación automatizada o mediante terceros, la ficha lo indica en rojo y la guía lo recuerda antes de abrir la web. |
| RN-08 | Fecha prevista de pago = fecha de envío + plazo de pago de las bases; si las bases no lo dicen, 45 días. |
| RN-09 | Recordatorio de reclamación = fecha prevista de pago + 7 días, si la participación no está Pagada ni Rechazada. |
| RN-10 | La imagen del ticket se conserva mientras haya una participación abierta que la use o hasta que termine la última promo en la que podría entrar; después se borra y se conservan solo los datos extraídos. Máximo propuesto: 12 meses. |
| RN-11 | Las líneas de farmacia y parafarmacia no se almacenan (posible dato de salud). |
| RN-12 | Plan gratuito: 5 tickets/mes y digest diario. Pro (2,99 €/mes o 24 €/año): tickets ilimitados, match retroactivo, seguimiento de cobros, alertas instantáneas y resumen anual. (Reparto a validar.) |
| RN-13 | El dinero de los reembolsos va siempre de la marca al usuario; PremAI2 no custodia saldos ni fija mínimos de retirada. |
| RN-14 | El contenido patrocinado se marca siempre como "Patrocinado" y nunca altera el orden del match personal. |
| RN-15 | Las comunicaciones comerciales solo se envían con consentimiento explícito; el digest pedido por el usuario es servicio y lleva baja en un clic. |

## Modelo de información funcional

| Entidad | Datos clave | Existe hoy |
| --- | --- | --- |
| Usuario | Nombre, email, método de acceso, plan | Sí |
| Preferencias | Tipos de promo, marcas, canal y hora del digest, Telegram vinculado | Sí (5.1) |
| Consentimiento | Tipo, versión, fecha, revocación | Nueva |
| Fuente | URL, marca, tipo de fuente, frecuencia, salud | Sí |
| Promoción | Tipo, marca, periodo de compra, plazo de participación, requisitos, premio, resumen legal, URL oficial | Sí |
| Bandera legal | Tipo (prohíbe automatizar, DNI, imagen, IRPF, límite), evidencia textual | Nueva |
| Requisito | Productos o EAN, importe mínimo, tiendas, documentos a aportar | Nueva (hoy texto libre) |
| Ticket | Tienda, fecha, importe, número, imagen, estado OCR | Sí |
| Línea de ticket | Descripción, marca, cantidad, precio, EAN | Nueva (hoy JSON) |
| Match / oportunidad | Confianza, explicación, origen (al subir o retroactivo), estado visto/descartado | Sí, ampliar |
| Participación | Estado, fechas de envío y pago previsto, justificante, importe cobrado | 5.2, ampliar estados |
| Evento de cobro | Estado anterior y nuevo, nota, origen (usuario o sistema) | Nueva |
| Notificación | Canal, tipo, contenido, fecha, abierta | Nueva |
| Suscripción | Plan, estado, renovación, proveedor de pago | Nueva |
| Favorito | Usuario, promo, fecha | Nueva |

Modelo físico actual en [modelo-datos.md](../F3-arquitectura/modelo-datos.md).

## Requisitos no funcionales

Se miden en producción desde el lanzamiento público. Son propuestas para validar en F3.

| ID | Categoría | Requisito | Objetivo medible |
| --- | --- | --- | --- |
| RNF-01 | Rendimiento | Procesar un ticket de la foto al resultado | ≤ 30 s p95; ≤ 15 s mediana |
| RNF-02 | Rendimiento | Cargar catálogo y ficha de promo | ≤ 1 s p95 en 4G |
| RNF-03 | Disponibilidad | API y PWA disponibles | ≥ 99,5 % mensual |
| RNF-04 | Fiabilidad | Ningún aviso de plazo perdido o duplicado | 0 incidencias por mes; reintentos idempotentes |
| RNF-05 | Calidad IA | Precisión de extracción de promos | ≥ 90 % en muestra revisada mensual |
| RNF-06 | Calidad IA | Precisión del OCR en importe y fecha | ≥ 95 % |
| RNF-07 | Coste | Coste IA por ticket y por promo extraída | ≤ 0,02 € y ≤ 0,01 € |
| RNF-08 | Seguridad | Autenticación, cifrado y secretos | JWT con rotación, TLS 1.2+, datos en reposo cifrados, OWASP ASVS nivel 1 |
| RNF-09 | Privacidad | Minimización, retención y derechos RGPD | PII sanitizada antes de guardar; borrado de cuenta ≤ 30 días; exportación inmediata |
| RNF-10 | Privacidad | Proveedores fuera de la UE | Un proveedor IA por defecto, listado en la política con su base de transferencia |
| RNF-11 | Accesibilidad | Lector de pantalla y alto contraste | WCAG 2.2 AA en pantallas principales |
| RNF-12 | Usabilidad | Tareas clave sin ayuda | Escanear ticket en ≤ 3 toques; participar en ≤ 5 pasos |
| RNF-13 | Compatibilidad | Navegadores y dispositivos | iOS Safari 17+, Chrome Android 120+, escritorio actuales; instalable como PWA |
| RNF-14 | Sin red | Consultar cartera y participaciones sin conexión | Lectura offline de los últimos 90 días |
| RNF-15 | Escalabilidad | Capacidad sin rediseño | 10.000 usuarios y 100.000 tickets/mes |
| RNF-16 | Observabilidad | Trazas, métricas y alertas | Alertas por fallo de scraping, cola atascada y coste diario de IA |
| RNF-17 | Legal | Textos legales y consentimientos | Versión y fecha de cada aceptación guardadas |
| RNF-18 | Idioma | Español de España, formatos locales | Fechas dd/mm/aaaa, euros con coma decimal, zona Europe/Madrid |

## Fuera de alcance (v1.0)

- Envío automático de formularios sin confirmación del usuario (pendiente de ADR-P01).
- Automatizar acciones en redes sociales.
- Custodiar o pagar dinero; cashback online por afiliación propio.
- App nativa iOS/Android (Sprint 9+ técnico queda tras la v1.0).
- Otros países e idiomas.
- Venta de datos de compra; producto B2B para marcas.

## Criterios de aceptación del PRD

- [ ] David valida los 13 módulos y su prioridad.
- [ ] David decide ADR-P01 y, si elige automática, se reescriben M7, RN-05 y F3.
- [ ] David valida RN-10 (retención) y RN-12 (reparto gratis/Pro).
- [ ] Cada historia Must del [backlog](backlog.md) tiene criterios de aceptación verificables (hecho).

## Glosario

Ver §8 de la [Documentación funcional](https://claude.ai/artifact/1MjgCjANFFkECQMPqDF7Up): bandera legal, bases legales, cartera de tickets, confianza, digest, fuente, match, match retroactivo, MAU, North Star, oportunidad, participación, participación asistida, promo de compra / gratuita / social, radar, reembolso, resumen legal, EIPD, PWA.
