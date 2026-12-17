# Investigación #76: app de micrometas diarias en varios temas

Fecha: 2026-12-17. Hecha por el arquitecto con búsquedas web (sin cuentas ni gasto). Las cifras de
terceros son **estimaciones**; ninguna viene de Stripe/RevenueCat. No se abrió Reddit ni reseñas
de tiendas (las búsquedas no devolvieron hilos), así que los reclamos de usuarios son indirectos.

## 1. Demanda probada (cifras con fuente)

| App | Dato | Fuente | Calidad |
|---|---|---|---|
| Finch | ~US$ 1 M/mes y ~600 mil descargas/mes (estimado); Finch Plus US$ 39,99–69,99/año | [Adapty](https://adapty.io/paywall-library/finch/) | Estimación sin fecha |
| Headway (micro-aprendizaje) | 1,4 M descargas/mes en jun-2023; US$ 44 M de ingreso neto acumulado en App Store | [Appfigures](https://appfigures.com/resources/insights/20230714/4-is-anyone-still-reading-real-books) | Dato de 2023 |
| Imprint | US$ 150–250 mil de ingreso (estimado), 4,8 de nota, ~160 mil instalaciones | [ScreensDesign](https://screensdesign.com/apps/imprint-learn-visually/), [AppGoblin](https://appgoblin.info/apps/co.imprint.consumer/trends) | Estimaciones contradictorias |
| Habitica | US$ 47,99/año, US$ 4,99/mes | [App Store](https://apps.apple.com/app/id994882113) | Precio de lista |
| Fabulous | ~US$ 12,99/mes (blog); sin cifras de ingreso | blog de terceros | No verificado |
| Zenit (hábitos, ES) | US$ 3.069 en 30 días, MRR US$ 4.131 (RevenueCat) | [TrustMRR](https://trustmrr.com/startup/zenit-wellness-habits), ver `docs/demanda-probada.md` | Verificado, ya en el catálogo |

Conclusión: la categoría cobra (Finch y Headway son grandes), pero lo que se verificó con fuente
primaria es poco.

## 2. ¿Existe el ángulo «muchos intereses, 5 min cada uno, tarea armada»?

- Ninguna app encontrada junta las tres cosas (tarea armada con IA + rotación de temas + avance acumulado sin rachas).
- Cercanas: [Not Boring Habits](https://apps.apple.com/us/app/not-boring-habits/id1593891243) (sin rachas ni trofeos, sí en español), DopaLoop (progreso por meta), Habitomic (sugerencias con IA), Grit (rachas desactivables), EverHabit (rachas que perdonan).
- Reclamos indirectos: presión de rachas y culpa (Finch, según reseñas de blogs), HP perdido por fallar (Habitica), mucha notificación. Son blogs con afiliados: confianza media.
- Español: hay decenas de rastreadores genéricos (Habitify, HabitX, Grit, EverHabit…), todos «marcar hábitos», ninguno entrega la tarea.

## 3. Público

No hay evidencia en las búsquedas de una comunidad medible («multipotenciales», TDAH sin rachas). Las apps para TDAH sin rachas existen pero son pequeñas (varias sólo iPad/iPhone). Falta contrastar con Reddit (r/ADHD, r/getdisciplined) y búsquedas de Google Trends.

## 4. Cobro

Referentes: US$ 40–70/año (Finch Plus), US$ 48/año (Habitica), ~US$ 13/mes (Fabulous). En español, un precio plausible es US$ 20–30/año o US$ 3–4/mes; **no verificado**.

## 5. Cómo validarla barato

1. **Primero para Felipe, sin código nuevo:** 2 semanas con Claude (o una hoja) que le dé cada día la tarea de 5–10 min según tema, ganas y tiempo. Si no la usa 10 de 14 días, no hay producto.
2. Si funciona, un bot de Telegram (Seedbox ya tiene canal) con 10 personas conocidas, 14 días, medir días activos, no clics.
3. No repetir Ajuarito (#67): la señal válida es uso/retorno, no clics en Meta ni inscritos en una landing.

## Puntaje

Viabilidad 5,5/10 (demanda de la categoría probada, pero ángulo sin evidencia de público y mercado lleno de rastreadores).
Factibilidad 8/10 (MVP con IA y Telegram en pocos días). Por debajo de 6,0: **no se abre ficha `tipo:oportunidad`**.
