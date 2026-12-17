# Documentación de PremAI2

PremAI2 sigue la metodología [ProjectOS](https://claude.ai/artifact/7s9hK8eLpshBz2oyzNCkqN): 8 etapas (F0–F7), cada una cerrada por una puerta de decisión, y 38 documentos (29 obligatorios). Cada documento vive en la carpeta de su etapa y empieza con su plantilla.

**Estados:** Pendiente · En curso · Hecho · No aplica. Al cambiar el estado de un documento, actualízalo en su cabecera, en esta tabla y en el README de su etapa.

| Etapa | Documento | Tipo | Estado |
| --- | --- | --- | --- |
| F0 | [Brief del proyecto (one-pager)](F0-descubrimiento/brief.md) | Obligatorio | En curso |
| F0 | [Estudio de mercado y competencia](F0-descubrimiento/mercado-competencia.md) | Obligatorio | Hecho |
| F0 | [Modelo de negocio (Lean Canvas)](F0-descubrimiento/lean-canvas.md) | Obligatorio | En curso |
| F0 | [Análisis de viabilidad y riesgos](F0-descubrimiento/viabilidad-riesgos.md) | Opcional | En curso |
| F1 | [Visión de producto y objetivos (OKR/KPI)](F1-producto/vision-okr.md) | Obligatorio | En curso |
| F1 | [Documento funcional (PRD)](F1-producto/prd.md) | Obligatorio | En curso |
| F1 | [Personas y customer journey](F1-producto/personas-journey.md) | Obligatorio | En curso |
| F1 | [Alcance del MVP y roadmap](F1-producto/mvp-roadmap.md) | Obligatorio | En curso |
| F1 | [Backlog inicial (épicas e historias)](F1-producto/backlog.md) | Obligatorio | En curso |
| F2 | [Arquitectura de información y flujos](F2-ux-ui/ia-flujos.md) | Obligatorio | En curso |
| F2 | [Wireframes](F2-ux-ui/wireframes.md) | Obligatorio | Pendiente |
| F2 | [Prototipo navegable / maquetas UI](F2-ux-ui/prototipo.md) | Obligatorio | En curso |
| F2 | [Sistema de diseño y guía de marca](F2-ux-ui/design-system.md) | Opcional | Hecho |
| F2 | [Test de usabilidad](F2-ux-ui/usabilidad.md) | Opcional | Pendiente |
| F3 | [Documento de arquitectura y stack](F3-arquitectura/arquitectura-stack.md) | Obligatorio | Hecho |
| F3 | [Modelo de datos](F3-arquitectura/modelo-datos.md) | Obligatorio | En curso |
| F3 | [Especificación de API e integraciones](F3-arquitectura/api.md) | Obligatorio | En curso |
| F3 | [Registro de decisiones (ADR)](F3-arquitectura/adr/README.md) | Opcional | En curso |
| F3 | [Seguridad, privacidad y RGPD](F3-arquitectura/seguridad-rgpd.md) | Obligatorio | En curso |
| F3 | [Estimación y plan de proyecto](F3-arquitectura/plan-proyecto.md) | Obligatorio | En curso |
| F4 | [Plan de sprints y releases](F4-construccion/sprints.md) | Obligatorio | En curso |
| F4 | [Guía de desarrollo (README, convenciones, DoD)](F4-construccion/guia-desarrollo.md) | Obligatorio | Hecho |
| F4 | [Pipeline CI/CD y entornos](F4-construccion/ci-cd.md) | Obligatorio | En curso |
| F4 | [Informes de sprint y demos](F4-construccion/informes-sprint/README.md) | Opcional | En curso |
| F5 | [Plan de pruebas](F5-calidad/plan-pruebas.md) | Obligatorio | Pendiente |
| F5 | [Casos de prueba](F5-calidad/casos-prueba.md) | Obligatorio | En curso |
| F5 | [Informe de pruebas y UAT](F5-calidad/informe-uat.md) | Obligatorio | Pendiente |
| F5 | [Pruebas de rendimiento y seguridad](F5-calidad/rendimiento-seguridad.md) | Opcional | Pendiente |
| F6 | [Plan de despliegue y rollback](F6-lanzamiento/despliegue-rollback.md) | Obligatorio | Pendiente |
| F6 | [Checklist de go-live](F6-lanzamiento/go-live.md) | Obligatorio | Pendiente |
| F6 | [Documentación de usuario y ayuda](F6-lanzamiento/ayuda-usuario.md) | Obligatorio | Pendiente |
| F6 | [Textos legales (aviso legal, privacidad, cookies)](F6-lanzamiento/legales.md) | Obligatorio | Pendiente |
| F6 | [Plan de lanzamiento y comunicación](F6-lanzamiento/comunicacion.md) | Opcional | Pendiente |
| F7 | [Runbook de operación](F7-operacion/runbook.md) | Obligatorio | Pendiente |
| F7 | [Monitorización, métricas y SLO](F7-operacion/monitorizacion-slo.md) | Obligatorio | Pendiente |
| F7 | [Gestión de incidencias y postmortems](F7-operacion/incidencias/README.md) | Opcional | Pendiente |
| F7 | [Retrospectiva y lecciones aprendidas](F7-operacion/retrospectiva.md) | Obligatorio | Pendiente |
| F7 | [Roadmap de evolución (v2)](F7-operacion/roadmap-v2.md) | Opcional | Pendiente |

## Auditoría del 17/12/2026

Los 9 documentos de F0 y F1 tienen ya su contenido completo en este repositorio, consolidado desde la [Documentación funcional](https://claude.ai/artifact/1MjgCjANFFkECQMPqDF7Up), las [Fichas ProjectOS](https://claude.ai/artifact/HKd97baSme5VPNidBfQww8) y el [Informe de mercado](https://claude.ai/artifact/KAKnRXYSnQ2gPU1NgcfU4m). Siguen En curso hasta que David los valide. Informe completo: [Auditoría de documentación](https://claude.ai/artifact/LXNtLZYSjB7Ac9E1X9Km6y).

Para cerrar F0 y F1 faltan cinco decisiones de David: ADR-P01 (participación asistida o automática), reparto gratis/Pro (RN-12), retención de imágenes (RN-10), fecha de lanzamiento público y momento de la revisión legal; y la firma del go/no-go en [viabilidad-riesgos.md](F0-descubrimiento/viabilidad-riesgos.md).

## Etapas y puertas de decisión

- **[F0 · Descubrimiento](F0-descubrimiento/README.md)** — Problema validado, mercado entendido y decisión go/no-go firmada.
- **[F1 · Definición de producto](F1-producto/README.md)** — Documento funcional aprobado y alcance del MVP cerrado.
- **[F2 · Diseño UX/UI](F2-ux-ui/README.md)** — Prototipo validado con usuarios y sistema de diseño listo para desarrollo.
- **[F3 · Arquitectura técnica](F3-arquitectura/README.md)** — Arquitectura, datos y plan de proyecto aprobados.
- **[F4 · Construcción](F4-construccion/README.md)** — Funcionalidades del MVP terminadas según la Definition of Done.
- **[F5 · Calidad y pruebas](F5-calidad/README.md)** — Pruebas superadas y UAT firmada sin errores bloqueantes.
- **[F6 · Lanzamiento](F6-lanzamiento/README.md)** — Producto en producción, monitorizado y comunicado.
- **[F7 · Operación y mejora](F7-operacion/README.md)** — Retrospectiva hecha y roadmap de la siguiente versión aprobado.
