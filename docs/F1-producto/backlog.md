# Backlog inicial (épicas e historias)

> **Etapa:** F1 · Definición de producto · **Tipo:** Obligatorio · **Estado:** En curso (pendiente de validar por David)  
> **Responsable:** David · **Fecha:** 2026-12-17

24 historias de usuario en 7 épicas cubren los 13 módulos del [PRD](prd.md). 19 son Must para la v1.0; 4 ya están hechas o en marcha en el Sprint 5.

**Fuentes:** [Documentación funcional, §2.4](https://claude.ai/artifact/1MjgCjANFFkECQMPqDF7Up) (historias y criterios) y plan del Sprint 5 (tareas 5.1–5.11). Las tallas y la fase son propuestas de Claude para validar.

**Tallas:** S ≤ 2 días · M ≈ 1 semana · L ≥ 1 sprint. **Fase:** ver [roadmap](mvp-roadmap.md).

## Épicas

| Épica | Módulos | Historias | Fase principal |
| --- | --- | --- | --- |
| E1 Cuenta y onboarding | M1 | HU-01, HU-02, HU-03 | 1 (Sprint 5) y 3 |
| E2 Radar, catálogo y bases | M2, M3, M4 | HU-04 a HU-09 | 2 |
| E3 Cartera de tickets y match | M5, M6 | HU-10 a HU-14 | 2 |
| E4 Participación y cobros | M7, M8 | HU-15 a HU-18 | 2 |
| E5 Notificaciones | M9 | HU-19, HU-20 | 1 (Sprint 5) y 2 |
| E6 Perfil, ahorro y Pro | M10, M12 | HU-21, HU-22, HU-23 | 2 y 3 |
| E7 Privacidad y back-office | M13 | HU-24 | 3 |

## Historias

| ID | Épica | Historia | Criterios de aceptación | Prioridad | Talla | Fase / tarea | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- |
| HU-01 | E1 | Como usuario nuevo quiero registrarme con Google para no crear otra contraseña | Un toque crea la cuenta con nombre y email; si el email ya existe, se vincula; nunca se crean cuentas duplicadas | Must | M | 1 · 5.10 | Pendiente |
| HU-02 | E1 | Como usuario quiero elegir tipos de promo y marcas en el onboarding para recibir solo lo que me interesa | Máximo 3 pantallas; se puede saltar; las preferencias se editan después en Perfil | Must | M | 1 · 5.1 + 5.3 | Backend hecho (5.1); pantalla en 5.3 |
| HU-03 | E1 | Como usuario quiero aceptar por separado términos, privacidad y comunicaciones para saber a qué me comprometo | Casillas independientes, ninguna premarcada; se guarda fecha y versión aceptada | Must | S | 3 | Pendiente |
| HU-04 | E2 | Como operador quiero que el radar descubra y extraiga promos nuevas cada día para tener cobertura sin trabajo manual | Ejecución diaria; las promos con baja confianza van a la cola de revisión; no se re-extrae una fuente sin cambios | Must | M | 2 | Parcial: scraping cada hora con Celery Beat; discovery sin programar; sin cola de revisión |
| HU-05 | E2 | Como usuario quiero sugerir la URL de una promo para que la app la analice | La sugerencia se analiza en menos de 10 min; el usuario recibe aviso con el resultado | Should | S | 2 | Parcial: endpoint y pantalla hechos (3.7); falta el aviso |
| HU-06 | E2 | Como usuario quiero ver las bases resumidas en 5 líneas y con banderas para decidir rápido si me interesa | Resumen ≤ 5 líneas; banderas visibles en la ficha; enlace a las bases originales | Must | M | 2 | Parcial: `legal_summary` hecho (4); faltan banderas y ficha |
| HU-07 | E2 | Como usuario quiero que se me avise si una promo prohíbe la participación automatizada para no perder el premio | Bandera roja en ficha; la participación asistida muestra el aviso antes de abrir la web | Must | S | 2 | Pendiente |
| HU-08 | E2 | Como usuario quiero filtrar por tipo, marca, categoría y "termina pronto" para encontrar lo relevante | Filtros combinables; orden por fecha de fin; resultados en menos de 1 s | Must | M | 2 | Parcial: filtro por tipo (4) |
| HU-09 | E2 | Como usuario quiero guardar una promo como favorita para participar más tarde | Favoritas en su lista; aviso 3 días antes de que termine | Should | S | 3 | Pendiente |
| HU-10 | E3 | Como usuario quiero fotografiar mi ticket y ver productos, importe y fecha extraídos para no teclear nada | Resultado en ≤ 30 s (p95); puedo corregir cualquier campo; aviso si la foto es ilegible | Must | M | 2 | Parcial: cámara, galería y OCR (2, 3.6); falta corregir campos y aviso de ilegible |
| HU-11 | E3 | Como usuario quiero subir un ticket digital en PDF o reenviarlo por email para no depender del papel | Acepta PDF e imagen; dirección de reenvío personal; mismo resultado que la foto | Should | L | 3 | Pendiente |
| HU-12 | E3 | Como usuario quiero que la app guarde mis tickets ordenados para encontrarlos cuando una promo los pida | Búsqueda por tienda, fecha y producto; imagen original descargable mientras haya una participación abierta | Must | M | 2 | Parcial: listado de tickets |
| HU-13 | E3 | Como usuario quiero ver qué promos encajan con mi ticket y por qué para confiar en el resultado | Lista de promos con confianza y producto que encaja; puedo marcar "no encaja" | Must | M | 2 | Parcial: una promo con confianza (3.5) |
| HU-14 | E3 | Como usuario quiero que me avisen cuando una promo nueva encaje con un ticket que ya subí para no perder reembolsos | Revisión automática de tickets en plazo al entrar una promo; aviso con días restantes; sin avisos duplicados | Must | L | 2 | Pendiente |
| HU-15 | E4 | Como usuario quiero una guía paso a paso para participar en la web de la marca sin errores | Checklist de requisitos; datos y archivos listos para copiar o descargar; botón que abre la web oficial | Must | L | 2 | Pendiente (depende de ADR-P01) |
| HU-16 | E4 | Como usuario quiero confirmar que he enviado la participación para que la app la siga | Un toque registra fecha, promo y ticket; puedo adjuntar el justificante o número de participación | Must | M | 1–2 · 5.2 | Pendiente (alinear estados de 5.2 con el PRD) |
| HU-17 | E4 | Como usuario quiero ver el estado de cada participación y la fecha prevista de pago para saber qué me deben | Estados: preparada, enviada, validada, pagada, rechazada, en reclamación; total pendiente visible; al pasar a validada/pagada (o «ganada» en sorteos) se muestra la celebración con confeti (`components/Celebration.tsx`) | Must | M | 2 | Pendiente |
| HU-18 | E4 | Como usuario quiero que se me recuerde reclamar si no he cobrado para no dar el dinero por perdido | Recordatorio en la fecha prevista + 7 días; plantilla de reclamación con datos de la promo y del ticket | Must | M | 2 | Pendiente |
| HU-19 | E5 | Como usuario quiero un resumen diario a las 8:00 con promos nuevas según mis preferencias para no tener que abrir la app | No se envía si no hay novedades; baja en un clic; canal email o Telegram | Must | L | 1 · 5.4–5.6, 5.9 | Pendiente (siguiente en el Sprint 5) |
| HU-20 | E5 | Como usuario quiero alertas de plazo de mis participaciones y favoritas para no llegar tarde | Avisos a 3 días y el último día; configurables por canal | Must | M | 2 | Pendiente |
| HU-21 | E6 | Como usuario quiero ver cuánto he recuperado este mes y este año para sentir que merece la pena | Contador en Inicio; detalle por mes, marca y tipo | Should | M | 2 · base en 5.3 | Pendiente |
| HU-22 | E6 | Como usuario quiero un resumen anual de premios en PDF para la declaración de la Renta | Lista de premios con valor y fecha; aviso de que no es asesoramiento fiscal | Should | M | 3 | Pendiente |
| HU-23 | E6 | Como usuario quiero pasarme a Pro desde la app para quitar límites | Pago mensual o anual; cancelación en 2 toques; los datos se conservan al bajar a gratis | Should | L | 3 | Pendiente |
| HU-24 | E7 | Como usuario quiero exportar o borrar mis datos para controlar mi privacidad | Exportación en JSON y ZIP de imágenes; borrado completo en ≤ 30 días con confirmación | Must | M | 3 | Pendiente |

## Trabajo técnico sin historia de usuario

Del plan del Sprint 5 y de la auditoría:

- 5.4 Sacar `celery_app` y `beat_schedule` de `tasks/process_ticket.py` a `app/celery_app.py` y añadir el servicio `beat`.
- 5.11 Diagrama entidad-relación con las tablas nuevas (F3).
- Back-office de curación (M13): cola de revisión y métricas de coste, sin historia propia todavía.
- Canal público SEO y Telegram (M11): sin historia propia todavía; añadir al validar el roadmap.
