# ADR-0015: Ronda de demanda probada en el evaluador

- Estado: aceptada (Felipe, 2026-12-07, en la sesión central)
- Fecha: 2026-12-07
- Relacionado: H29, ADR-0013 (evaluador), ADR-0014 (cuota no técnica), H24 (explorador de fuentes)

## Contexto

En las cuatro semanas desde el 9-nov el radar dio 23 fichas. 18 eran herramientas para
desarrolladores o para IA, ninguna pasó de 5,7/10 de viabilidad y ninguna llegó a «construir». Felipe
las descartó sobre todo por «sin quién pague» y «nicho técnico». Hay dos causas:

1. **Lo que entra:** las únicas fuentes activas (Hacker News y Stack Exchange) son técnicas, y el
   explorador de fuentes no consiguió ninguna masiva en cuatro semanas (Reddit rechazó el acceso, las
   tiendas de apps prohíben el análisis automatizado, Rankia pide permiso escrito).
2. **La señal:** una queja dice que algo duele, no que alguien pague, y quién paga se miraba recién
   al final.

El 2026-12-07 se hizo a mano una ronda distinta: 10 productos con ingresos verificados (TrustMRR) para
público no técnico, cruzados con lo que existe en español. Uno llegó a 7,3/10 (app de ajuar del bebé,
referente Enxovaly de Brasil, #67). Ninguna ficha del radar había pasado de 5,7.

## Decisión

- El evaluador corre cada semana una **ronda de demanda probada** (SKILL.md, sección H29): revisa
  8–10 productos nuevos con ingresos verificados de al menos US$ 1.000 en 30 días y público masivo,
  mira si existe una buena versión en español, los puntúa con la misma tabla de viabilidad y ficha los
  1–2 mejores con viabilidad ≥ 6,0.
- Todo producto revisado queda en `docs/demanda-probada.md`, para no repetirlo.
- Las fichas se titulan `Demanda probada: … (ref. <producto>)` y siguen el mismo ciclo (tarjeta,
  cola de exploración, validación).
- El radar sigue igual y llena los cupos que queden, hasta 5 fichas por corrida en total. Una lista
  corta vacía ya no termina la corrida.

## Alternativas

- **Seguir buscando fuentes masivas para el radar:** se sigue haciendo (explorador de fuentes), pero
  no dio resultado en cuatro semanas y no corrige la señal.
- **Reemplazar el radar:** prematuro. Se revisa después de dos semanas comparando las fichas de cada
  origen; si la ronda sigue dando mejores candidatos, se baja el ritmo del analista diario.

## Consecuencias

- La corrida del evaluador hace más búsquedas web: se estima medio punto más del cupo semanal, a
  confirmar con el analista de consumo.
- Las fichas de esta ronda no traen citas del radar: su evidencia es el ingreso verificado del
  referente, con link.
- Depende de que TrustMRR y similares sigan siendo públicos. Si cierran, se vuelve a la búsqueda
  general y a las tiendas de apps.
