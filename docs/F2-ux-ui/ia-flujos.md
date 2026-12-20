# Arquitectura de información y flujos

> **Etapa:** F2 · Diseño UX/UI · **Tipo:** Obligatorio · **Estado:** En curso  
> **Responsable:** David · **Fecha:** 2026-12-20

Organiza pantallas, navegación y flujos principales.

**Documento de trabajo actual:** https://claude.ai/artifact/KhqxAdCrnmiKKJdeR5Mw2E  
El contenido de este documento está en ese enlace; este fichero lo indexa en el repositorio y guarda la plantilla.

## Mapa de la app

Barra inferior (aprobada el 20/12/2026): **Inicio · Promos · Ticket** (botón central) **· Cobros · Perfil**. Ajustes pasa a Perfil. Cobros es la pestaña nueva del seguimiento (M8).

## Flujos de usuario de las tareas clave

Detalle de cada pantalla en [wireframes](wireframes.md); lienzo navegable en [Wireframes F2 PremAI2](https://claude.ai/artifact/3zGTXiARv1dubV656GxuxF).

- **Participación asistida (PRD F3):** A1 Ficha de la oportunidad → A2 Preparar participación → web oficial de la marca → A3 ¿Lo has enviado? → A4 Participación enviada. "Todavía no" vuelve a A2 y deja la participación en Preparada.
- **Seguimiento de cobro (PRD F4):** B1 Mis cobros → B2 Detalle (Validada, Pagada con importe, Rechazada) · B1 o B2 → B3 Reclamar cuando pasan 7 días de la fecha prevista sin pago (RN-09).

## Estados (vacío, carga, error)

Pendiente de dibujar tras el test: sin participaciones, carga de OCR o cálculo, web de la marca caída y sin red (lectura offline, RNF-14).
