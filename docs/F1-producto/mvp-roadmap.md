# Alcance del MVP y roadmap

> **Etapa:** F1 · Definición de producto · **Tipo:** Obligatorio · **Estado:** En curso (pendiente de validar por David)  
> **Responsable:** David · **Fecha:** 2026-12-17

El producto diferencial (participación asistida, seguimiento de cobros y match retroactivo) llega en la Fase 2, después de cerrar el Sprint 5 y decidir ADR-P01. El lanzamiento público solo se abre tras la revisión legal y con la precisión del match validada.

**Fuentes:** [Documentación funcional, §1 Alcance y §7 Roadmap](https://claude.ai/artifact/1MjgCjANFFkECQMPqDF7Up), [plan de sprints](../F4-construccion/sprints.md), plan del Sprint 5.

## Alcance de la v1.0

**Dentro:** radar de promociones de marca en España; catálogo con filtros; cartera de tickets con OCR; match automático y retroactivo; participación asistida; seguimiento de cobros y premios; notificaciones (email, push, Telegram); perfil y estadísticas; resumen anual de premios; plan Pro; canal público SEO y Telegram; back-office de curación; cumplimiento RGPD.

**Fuera:** envío automático de formularios sin confirmación (pendiente de ADR-P01); automatizar acciones en redes sociales; custodiar o pagar dinero; cashback online por afiliación propio; app nativa iOS/Android; otros países e idiomas; venta de datos de compra; producto B2B para marcas.

**MVP personal (Fase 1):** lo mínimo para que David use PremAI2 a diario con sus tickets: preferencias, participaciones, digest de las 8:00, Telegram y Google.

## Fases y puertas

| Fase | Nombre | Contenido | Duración | Sprints (propuesta) | Estado |
| --- | --- | --- | --- | --- | --- |
| 0 | Fundaciones | Auth JWT y PWA, OCR multiproveedor, radar de promos, match al subir | — | 1–4 | Hecho |
| 1 | MVP personal | Preferencias, participaciones, digest de las 8:00, Telegram y Google OAuth | 1 sprint | 5 (tareas 5.1–5.11) | En curso (5.1 hecha) |
| **G1** | Puerta | ADR-P01 decidida; Sprint 5 cerrado con CI en verde | | | |
| 2 | Diferencial | Participación asistida (M7), cobros (M8), match retroactivo (M6), banderas legales (M3) | ≈ 3 sprints | 6–8 | Pendiente |
| **G2** | Puerta | Revisión legal de privacidad, términos y participación; match confirmado ≥ 85 % en 100 tickets reales | | | |
| 3 | Lanzamiento | Privacidad RGPD, web SEO y canal, plan Pro (Stripe), back-office, despliegue a producción y observabilidad | ≈ 3 sprints | 9–11 | Pendiente |
| 4 | Medir y decidir | Beta pública, North Star y MAU, conversión a Pro, iterar o parar | 3 meses | — | Pendiente |
| **G3** | Puerta | 500 MAU y 3 % de conversión a Pro a los 3 meses | | | |

Un sprint son 2–3 semanas. Si una puerta no se cumple: G1 → se mantiene la Fase 1 y se revisa el alcance; G2 → se corrige antes de abrir a terceros; G3 → por debajo de 150 MAU o 1 %, PremAI2 queda como herramienta personal y portfolio.

## Cruce con el roadmap técnico anterior

El README tenía otra numeración (6 informes y notificaciones, 7 observabilidad y seguridad, 8 despliegue, 9+ app nativa) y una "participación automática con Playwright" también como Sprint 5. La propuesta:

| Roadmap técnico anterior | Encaje en las fases |
| --- | --- |
| Sprint 5 "Participación automática con Playwright" | **Bloqueado por ADR-P01.** Si se elige asistida, se sustituye por M7 en la Fase 2 (Sprints 6–8) |
| Sprint 6 Informes y notificaciones | Notificaciones en Sprint 5 (5.4–5.9); informes (M10) en la Fase 2–3 |
| Sprint 7 Observabilidad y seguridad | Fase 3 (RNF-08, RNF-16) |
| Sprint 8 Despliegue a producción | Fase 3 |
| Sprint 9+ App móvil nativa | Fuera de la v1.0 (ADR-P06); revisar con tracción |

La numeración nueva de sprints se confirma cuando David valide este documento.
