# Preferencias de Felipe sobre las fichas de oportunidad

Lo mantiene el evaluador (`seedbox-evaluator`, H20, ADR-0013) a partir de los issues `tipo:oportunidad`:
✅ = quiere explorarla (cerrado `completed` o `estado:hecha`, o en la cola con `estado:aprobada`); ❌ = descartada
(cerrado `not_planned` o `estado:descartada`). Se actualiza sólo cuando hay decisiones nuevas, por PR (pide ✅ de
Felipe). Cada ficha cita la versión usada. Si no dejó motivo se anota «sin motivo»; no se inventa.

## Decisiones

| Oportunidad #id | Título | Decisión | Motivo | Fecha |
|---|---|---|---|---|
| Oportunidad #8 | Difícil comparar el valor de las suscripciones de IA para programar | ❌ descartada (issue #18; antes ✅ aprobada) | sin quién pague: comparadores y trackers existentes son gratis y el ingreso mínimo no cierra; evitar herramientas para desarrolladores donde la alternativa gratuita ya resuelve el problema | 2026-11-17 |
| Oportunidad #2 | Pérdida de contexto y visibilidad al trabajar con varios agentes de código | ✅ aprobada; hoy en validación (`estado:en-curso`, issue #20; reconfirmada 🧪 Validar el 2026-11-29) | sin motivo | 2026-11-29 |
| Oportunidad #13 | Fundadores tempranos sin estrategia de distribución | ❌ descartada (issue #21; antes ✅ aprobada) | dolor difuso y sin precio verificado; el resultado depende de la ejecución del fundador y el mercado de consejos está saturado | 2026-11-17 |
| Oportunidad #19 | Límites de uso y soporte deficiente en suscripciones de IA | ❌ descartada (issue #19) | sin motivo | 2026-11-11 |
| Oportunidad #36 | Cuentas de GitHub suspendidas sin vía de apelación | ❌ descartada (issue #22) | sin motivo | 2026-11-11 |
| Oportunidad #42 | Desconfianza en la verificación de agentes de código más allá del camino feliz | ✅ aprobada; hoy en validación (`estado:en-curso`, issue #28) | sin motivo | 2026-11-29 |
| Oportunidad #4 | Riesgo de seguridad por el acceso amplio de los agentes de código | ❌ descartada (issue #29) | nicho técnico ya cubierto gratis (sandboxes open source y Docker) | 2026-11-17 |
| Oportunidad #76 | Herramientas de desarrollo que envían datos a terceros sin consentimiento | ❌ descartada (issue #30) | nicho técnico y sin quién pague (voluntad de pago baja, alternativas gratuitas) | 2026-11-17 |
| Oportunidad #67 | Incertidumbre sobre brechas de datos tras nuevas vulnerabilidades | ❌ descartada (issue #37; antes 🧪 Validar) | sin motivo (el brief proponía descartar: precio piso de US$4–25/mes con planes gratis) | 2026-11-29 |
| Oportunidad #41 | Medir de dónde llega la audiencia de un blog técnico | ❌ descartada (issue #38) | nicho técnico y baja viabilidad (mercado chico y cubierto) | 2026-11-17 |
| Oportunidad #1 | Procesos de equipo obsoletos con código generado por IA | ❌ descartada (issue #39) | nicho técnico | 2026-11-17 |
| Oportunidad #23 | Fatiga mental por supervisar el trabajo de la IA | ❌ descartada (issue #40) | sin quién pague | 2026-11-17 |
| Oportunidad #73 | Caídas frecuentes de GitHub sin alternativa fácil | ❌ descartada (issue #48; antes 🧪 Validar) | sin motivo (el brief se inclinaba a descartar: sin evidencia de que alguien pague por continuidad) | 2026-11-29 |
| Oportunidad #113 | Código generado por agentes que se vuelve ilegible y difícil de mantener | ❌ descartada (issue #49) | descartada como proponía la ficha; Felipe no dejó otro motivo | 2026-11-24 |
| Oportunidad #66 | Respuestas de LLM falsas o lentas sin verificación rápida | ❌ descartada (issue #50) | descartada como proponía la ficha; Felipe no dejó otro motivo | 2026-11-24 |
| Oportunidad #63 | Créditos de IA y nube que expiran sin usarse | ❌ descartada (issue #51) | descartada como proponía la ficha; Felipe no dejó otro motivo | 2026-11-24 |
| Oportunidad #100 | Mantener integraciones con APIs de terceros ante cambios que rompen | ❌ descartada (issue #58; antes ✅ aprobada) | sin motivo | 2026-11-29 |
| Oportunidad #90 | Degradación percibida del rendimiento de los modelos de código | ❌ descartada (issue #60; antes ✅ aprobada) | sin motivo | 2026-11-29 |
| Oportunidad #160 | Fundadores solos sin guía práctica de seguridad | ✅ aprobada (`estado:aprobada`, issue #57; en la cola de exploración) | sin motivo | 2026-11-29 |
| Oportunidad #108 | Profesionales veteranos sin respuesta a sus postulaciones | ✅ aprobada (`estado:aprobada`, issue #59; en la cola) pese a que la ficha proponía descartar | sin motivo | 2026-11-29 |

## Patrones

- «Sin quién pague» y «nicho técnico» siguen siendo los motivos dominantes (6 de 12 descartes con motivo: #8, #4, #76, #41, #1, #23): descarta cuando la alternativa gratuita ya resuelve el problema o el público es de desarrolladores sin presupuesto.
- Tras un brief que recomienda descartar, descarta: #67 y #73 pasaron por 🧪 Validar y el 2026-11-29 se cerraron ❌; #113, #66 y #63 también «como proponía la ficha».
- Revirtió aprobaciones tras ver más datos: #8, #13, #100 y #90 pasaron de ✅ a ❌; una aprobación para explorar no es compromiso y el precio real verificado pesa más que la afinidad con el tema.
- Sigue adelante con #2 y #42 (en validación, `en-curso`); en la cola de exploración esperan #160 (seguridad para fundadores solos) y #108 (veteranos sin respuesta, aprobada aunque la ficha proponía descartar).
- Descarta quejas sobre el servicio de una plataforma (#19, #36) que ninguna herramienta propia puede arreglar.
- Los patrones son hipótesis (20 decisiones, casi todas sin motivo explícito) y no cambian pesos.
