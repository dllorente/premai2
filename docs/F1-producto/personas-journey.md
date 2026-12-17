# Personas y customer journey

> **Etapa:** F1 · Definición de producto · **Tipo:** Obligatorio · **Estado:** En curso (pendiente de validar por David)  
> **Responsable:** David · **Fecha:** 2026-12-17

Tres personas de consumidor, un operador interno y una marca futura. El journey de referencia es el de Laura, la usuaria que más valor obtiene.

**Fuente:** [Documentación funcional, §2.1 y §2.2](https://claude.ai/artifact/1MjgCjANFFkECQMPqDF7Up). Las personas son hipótesis: no se han validado con entrevistas.

## Personas

| Persona | Perfil | Objetivo | Frustración actual | Qué valora de PremAI2 |
| --- | --- | --- | --- | --- |
| **Laura**, cazadora de promos | 38 años, dos hijos, compra semanal en supermercado, participa en 3–5 promos al mes | Recuperar el máximo dinero posible | Pierde tickets, se le pasan plazos, no sabe si le pagaron | Cartera de tickets, alertas de plazo, seguimiento de cobros |
| **Javier**, ahorrador ocasional | 29 años, vive solo, compra online y en tienda, no conoce las promos de reembolso | Ahorrar sin dedicarle tiempo | No sabe que existen; leer bases le da pereza | Digest diario, resumen de bases en 5 líneas, aviso "tu ticket ya vale" |
| **Carmen**, organizadora del hogar | 55 años, usa poco las apps, prefiere Telegram o email | Participar con seguridad, sin errores | Formularios largos, miedo a fraudes | Participación guiada paso a paso, avisos por Telegram, bandera "promo verificada" |
| **David**, operador (interno) | Administra la plataforma | Catálogo fiable y costes bajos | Promos mal extraídas, fuentes caídas | Back-office de curación, cola de revisión, métricas de coste |
| Marca pequeña (futuro, B2B) | Marca que hace promos con ticket | Llegar a consumidores y validar tickets | Herramientas caras (Easypromos desde 149 €/mes) | Destacado patrocinado y validación de tickets |

## Journey de Laura

| Etapa | Qué hace Laura | Qué hace PremAI2 | Módulo | Momento clave / oportunidad |
| --- | --- | --- | --- | --- |
| **Descubrir** | Ve en el canal de Telegram "Reembolso 100 % en detergente X hasta el 31/01" | Publica la promo en el canal público con enlace a la PWA | M11 | El canal público es el motor de captación gratuito |
| **Probar** | Instala la PWA, se registra con Google, elige tipos de promo y marcas, acepta el digest de las 8:00 | Onboarding de ≤ 3 pantallas, consentimientos separados | M1 | Registro en un toque (HU-01) |
| **Usar: escanear** | Al volver del súper fotografía el ticket | OCR en ≤ 30 s; encaja con 2 promos | M5, M6 | **"Ajá":** el ticket ya vale dinero |
| **Usar: participar** | Abre la primera promo y participa en la web de la marca | Checklist, bandera "pide foto del código de barras", datos listos para copiar, botón a la web oficial | M3, M7 | Participar en ≤ 5 pasos sin errores |
| **Usar: confirmar** | Pulsa "Lo he enviado" | Registra la participación y calcula la fecha prevista de pago | M7, M8 | La app empieza a vigilar el cobro |
| **Volver** | Una semana después recibe "tu ticket del martes vale para el reembolso de Y, quedan 9 días" | Match retroactivo con aviso de plazo | M6, M9 | Diferencial que ningún competidor tiene |
| **Volver: reclamar** | A los 30 días sin cobrar recibe un recordatorio | Plantilla de reclamación con datos de la promo y del ticket | M8 | Dinero que se habría perdido |
| **Fidelizar** | Marca la promo como cobrada; su contador sube; en enero recibe el resumen anual | Contador de ahorro y PDF de premios | M10 | Motivo para pagar Pro y recomendar |

## Momentos clave y oportunidades

1. **Primer ticket con match:** si el primer ticket no encaja con nada, el usuario se va. Captura universal (ADR-P10) + match retroactivo convierten ese ticket en valor futuro.
2. **Participación sin miedo:** para Carmen, la bandera "promo verificada" y la guía paso a paso son la condición para usarla.
3. **Cobro vigilado:** es el dolor que la denuncia de la OCU pone sobre la mesa y el argumento de venta de Pro.
4. **Digest sin ruido:** para Javier, no se envía si no hay novedades y la baja es en un clic.

## Pendiente

- [ ] Validar las personas con 5 entrevistas (encaja con el test de usabilidad de F2).
- [ ] Journey de Javier y de Carmen si las entrevistas muestran diferencias relevantes.
