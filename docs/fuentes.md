# Catálogo de fuentes

Lo mantiene el explorador de fuentes (`.claude/agents/source-scout.md`, H24). Cada fuente es una
entrada con los mismos campos. Los estados son:

- **candidata**: encontrada, todavía sin investigar a fondo o con datos por verificar.
- **recomendada**: investigada, cumple las reglas; el explorador propone implementarla (máximo 1 por semana).
- **descartada**: no se usa, con el motivo. No se vuelve a proponer sin un dato nuevo.
- **activa**: ya se ingiere (ADR de la fuente).

Reglas que se miran en cada entrada: público masivo y no técnico primero; evidencia trazable (link a
cada post, `CLAUDE.md`); términos leídos **sólo en la fuente oficial** y con link (si no se pudo leer,
«no verificado»). El explorador no acepta términos, no paga ni crea cuentas: eso es de Felipe.

## Plantilla

```
### <Fuente>
- **Estado:** candidata | recomendada | descartada | activa
- **Público:** quién habla y de qué
- **Volumen aproximado:** posts por semana o mes, y cómo se midió
- **Acceso:** API oficial / datos abiertos / otro; costo; aprobación previa
- **Términos de uso:** resumen, link oficial y fecha de lectura (o «no verificado»)
- **Evidencia trazable:** sí/no (link a cada post)
- **Decisión / motivo:** …
```

## Activas

### Hacker News
- **Estado:** activa (ADR-0002)
- **Público:** técnico (desarrolladores, fundadores de startups).
- **Volumen aproximado:** ver «De dónde viene el radar» en `/activity` (H14).
- **Acceso:** API pública de Algolia / Firebase, sin clave ni costo.
- **Términos de uso:** no revisados por el explorador todavía.
- **Evidencia trazable:** sí, cada ítem tiene su link en news.ycombinator.com.
- **Decisión / motivo:** fuente inicial. Aporta sólo público técnico: es el sesgo que H24 busca compensar.

### Stack Exchange (softwarerecs, webapps, money, workplace, academia)
- **Estado:** activa (ADR-0010, activada el 2026-11-04)
- **Público:** mixto: finanzas personales, trabajo y vida académica, además de software.
- **Volumen aproximado:** ~115 preguntas al mes en los 5 sitios activos (medido el 2026-11-04; mínimo de 10 preguntas en 30 días por sitio).
- **Acceso:** API pública con clave gratuita registrada (10.000 consultas por día con clave).
- **Términos de uso:** leídos por Felipe el 2026-11-04: API Terms of Use (<https://stackoverflow.com/legal/api-terms-of-use>) y Acceptable Use Policy; detalle y riesgo aceptado en ADR-0010. Cláusula amplia contra herramientas de ML: Stack Exchange puede cortar la clave sin aviso.
- **Evidencia trazable:** sí, link a la pregunta, con autor y licencia.
- **Decisión / motivo:** primera fuente no técnica. Sitios medidos y no activados: expatriates, parenting, freelancing (poca actividad); `pm` sin medir.

## Descartadas

### Reddit
- **Estado:** descartada (issue #7; ADR-0006 y ADR-0009)
- **Público:** pymes, freelancers, profesionales (r/smallbusiness, r/freelance…): el público que se busca.
- **Volumen aproximado:** alto (no medido: nunca se obtuvo acceso).
- **Acceso:** Data API con aprobación previa para uso no comercial; Reddit rechazó el pedido de Felipe.
- **Términos de uso:** Términos de la Data API; el artículo oficial (<https://support.reddithelp.com/hc/es-es/articles/14945211791892>) lo leyó Felipe el 2026-11-04 (ver ADR-0009). Reportes de terceros sobre el cierre del Data API, no verificados en fuente oficial.
- **Evidencia trazable:** sí, cada post tiene permalink.
- **Decisión / motivo:** acceso rechazado. Sólo se reabre con un dato nuevo (Reddit cambia la política o ofrece otra vía de acceso).

### Reseñas de apps: Apple App Store
- **Estado:** descartada (explorador, 2026-11-22)
- **Público:** usuarios comunes de apps de todo tipo (salud, finanzas, trabajo, hogar).
- **Volumen aproximado:** no medido (no se llegó a probar el acceso).
- **Acceso:** sin API oficial de reseñas de apps ajenas; sólo feeds RSS no documentados o scraping.
- **Términos de uso:** Apple Media Services Terms (<https://www.apple.com/legal/internet-services/itunes/>, leído el 2026-11-22), sección F: prohíbe «scrape, copy, or perform measurement, analysis, or monitoring of, any portion of the Content or Services» con procesos automatizados. Los feeds RSS no se mencionan, pero el análisis automatizado cae en esa cláusula.
- **Evidencia trazable:** parcial (link estable por reseña no verificado).
- **Decisión / motivo:** los términos oficiales prohíben el análisis automatizado. Se reabre si Apple ofrece una vía oficial o Felipe acepta el riesgo.

### Reseñas de apps: Google Play
- **Estado:** descartada (explorador, 2026-11-22)
- **Público:** usuarios comunes de apps de todo tipo.
- **Volumen aproximado:** no medido.
- **Acceso:** la API oficial (Play Developer API) sólo da reseñas de las apps propias; para las ajenas sólo hay scraping.
- **Términos de uso:** Google Play Terms of Service (<https://play.google.com/about/play-terms/>, leído el 2026-11-22): contenido «for your personal, non-commercial use only», prohíbe redistribuirlo y recolectar datos personales de usuarios. La política de reseñas está en una página aparte que no se leyó.
- **Evidencia trazable:** parcial (link por reseña no verificado).
- **Decisión / motivo:** sin acceso oficial a reseñas ajenas y con términos restrictivos. Misma condición de reapertura que Apple.

### CFPB Consumer Complaint Database (quejas financieras, EE. UU.)
- **Estado:** descartada (explorador, 2026-11-22)
- **Público:** consumidores de EE. UU. con quejas de tarjetas, créditos, cobranzas, cuentas bancarias, hipotecas.
- **Volumen aproximado:** la API pública respondió sin clave el 2026-11-22; la base tiene 19,3 millones de quejas (`total_record_count`) y se actualiza a diario. No se pudo medir el volumen de las últimas semanas: los filtros de fecha devolvieron totales inconsistentes.
- **Acceso:** API pública y descarga CSV (<https://files.consumerfinance.gov/ccdb/complaints.csv.zip>), sin clave ni costo. La respuesta de la API declara licencia CC0.
- **Términos de uso:** «All complaint data we publish is freely available for anyone to use, analyze, and build on» (<https://www.consumerfinance.gov/data-research/consumer-complaints/>, leído el 2026-11-22). El contenido del CFPB es de dominio público (<https://www.consumerfinance.gov/privacy/website-privacy-policy/>, leído el 2026-11-22).
- **Evidencia trazable:** sí en la clasificación (cada queja tiene `complaint_id`), pero **sin texto libre**: la referencia oficial de campos (<https://cfpb.github.io/api/ccdb/fields.html>) no lista ningún campo de narrativa y las respuestas de la API (con `has_narrative=true`) no traen ninguno. Sólo trae producto, tipo de problema, empresa y estado.
- **Decisión / motivo:** la licencia es la mejor de todas las fuentes revisadas, pero sin la historia de la persona el radar no puede extraer dolores (sólo categorías). Se reabre si la API publica las narrativas (o si Felipe quiere usar sólo las categorías como señal de volumen).

### Rankia (foros de autónomos, pymes, finanzas; España y México)
- **Estado:** descartada (explorador, 2026-11-29)
- **Público:** masivo y no técnico, en español: autónomos, pymes, ahorro, impuestos, hipotecas (los foros de autónomos y pymes anuncian unos 24.000 suscriptores cada uno, dato de la propia página).
- **Volumen aproximado:** no medido (no hay API; se necesitaría raspar el HTML).
- **Acceso:** sin API pública conocida; sólo páginas HTML. `robots.txt` (<https://www.rankia.com/robots.txt>, leído el 2026-11-29) no prohíbe `/foro/` ni, en general, `/foros/`, pero bloquea hilos concretos, `*.json` y varios parámetros.
- **Términos de uso:** Aviso legal (<https://www.rankia.com/rankia/aviso-legal>, vigente desde el 19 de octubre de 2026, leído el 2026-11-29): prohíbe usar «los textos, imágenes, publicaciones» para incluirlos «en otros sitios ajenos a la plataforma» sin «autorización previa y por escrito», y reproducir o transformar los contenidos protegidos. No menciona el raspado de forma explícita, pero guardar y analizar los mensajes cae en esa reserva.
- **Evidencia trazable:** sí (cada hilo tiene URL propia).
- **Decisión / motivo:** el público es el que se busca, pero los términos exigen permiso escrito para reutilizar los mensajes. Se reabre si Rankia ofrece una vía oficial o autoriza el uso por escrito (lo pediría Felipe, no el explorador).

## Candidatas

Quedan sin investigar a fondo las ideas del issue H24 que siguen (el explorador las revisa en las
próximas corridas). Última corrida: 2026-12-27.

### Foro de MoneySavingExpert (finanzas del hogar y derechos del consumidor, Reino Unido)
- **Estado:** recomendada (explorador, 2026-12-20; propuesta en el issue #77 (H31))
- **Público:** masivo y no técnico: deudas, tarjetas, préstamos, quiebras, multas de estacionamiento, reclamos de reembolsos, banca, compras, hogar y salud. En inglés (Reino Unido).
- **Volumen aproximado:** la API pública del foro devolvió 3.094 discusiones nuevas entre el 2026-11-20 y el 2026-12-20 (525 desde el 2026-12-13). Un gran bloque son concursos y sorteos («E: 31/12 Win a…», categorías 72 y 74) que se filtran por categoría; el resto es dolor real (por ejemplo, la categoría de deudas `76` y la de multas de estacionamiento `163` aparecen en las últimas horas). Los totales históricos por categoría (`/api/v2/categories`) pasan de 100.000 discusiones en banca, deudas y consumo.
- **Acceso:** el foro corre sobre Vanilla Forums y su API de lectura `GET https://forums.moneysavingexpert.com/api/v2/discussions` respondió 200 **sin clave ni cuenta** (devuelve título, cuerpo, categoría, fecha, `url` y `countComments`; paginación por `page`/`limit`, con filtros `categoryID` y `dateInserted`). Los comentarios individuales no se probaron (el `robots.txt` cierra `/discussion/comment/`). Páginas HTML como `/categories` quedan tras el desafío de Cloudflare: sólo sirve la API. Sin costo.
- **Términos de uso:** Términos del sitio (<https://www.moneysavingexpert.com/site/terms-conditions/>, leídos el 2026-12-20): el sitio, que incluye el Foro, es «for your own personal and non-commercial use only» (sección 2); lo que escriben los usuarios sigue siendo de ellos y sólo le dan licencia a MSE (7.1); el foro obliga a cumplir las «Forum rules», que forman parte de los términos (8.1). **No mencionan raspado, acceso automatizado ni uso para IA.** `robots.txt` del foro (<https://forums.moneysavingexpert.com/robots.txt>, leído el 2026-12-20): declara `Content-Signal: ai-train=yes, search=yes, ai-input=yes` para ClaudeBot, Claude-User, GPTBot y otros, y sólo cierra `/entry/`, `/messages/`, `/profile/`, `/search?`, `/discussion/comment/`, `/categories/root/` y los feeds RSS (`/discussion/…` y la API quedan abiertas). **No verificado:** el texto de las Forum rules (la página devolvió 403 de Cloudflare desde el entorno) y si «uso personal y no comercial» alcanza a una herramienta privada como Seedbox si algún día se comercializa: es una decisión de Felipe.
- **Evidencia trazable:** sí, cada discusión tiene `url` propia (por ejemplo `https://forums.moneysavingexpert.com/discussion/5783213/…`) y `discussionID`.
- **Decisión / motivo:** es la primera fuente nueva con público masivo, volumen alto, lectura sin cuenta y sin ninguna prohibición expresa en sus términos ni en su `robots.txt` (que además lo permite para IA). Riesgo medio por la cláusula de uso personal y no comercial y por las Forum rules sin leer. Sesgo: Reino Unido y en inglés. Propuesta como historia con restricción a categorías de dolor (deudas, banca, reclamos, consumo, multas) y exclusión de concursos.

### Comunidad de Shopify (vendedores de tiendas online, Discourse)
- **Estado:** candidata (explorador, 2026-12-27)
- **Público:** emprendedores y pymes que venden online: ventas que no llegan, envíos, pagos, impuestos y facturación, proveedores. Sesgo: buena parte de las preguntas son de configuración de tema y de la plataforma. Sobre todo en inglés; la categoría «Español» (14) tiene sólo 7 temas al mes.
- **Volumen aproximado:** `GET https://community.shopify.com/categories.json` (sin clave ni cuenta, 2026-12-27) mostró en el último mes: «Ask & Offer» 565 temas, «Shopify Discussion» 295, «Store Design» 51, «Technical Q&A» 37, «Shopify Apps» 38, «Payments + Shipping & Fulfilment» 27, «Accounting & Taxes» 8, «Start a Business» 6. Unos 1.000 temas al mes en total; los más cercanos a dolor de negocio son pocos cientos.
- **Acceso:** Discourse con lectura JSON pública sin cuenta (`/latest.json`, `/c/<categoría>/<id>.json`). Sin costo. Su `robots.txt` (<https://community.shopify.com/robots.txt>, leído el 2026-12-27) sólo cierra rutas de administración, búsqueda y RSS.
- **Términos de uso:** Términos de servicio de Shopify (<https://www.shopify.com/legal/terms>, leídos el 2026-12-27): sección 1, punto 9, prohíbe acceder a los Servicios o monitorear su información con «any robot, spider, scraper, or other automated means». **No verificado** si estos términos (que son de los comerciantes) cubren el foro de la comunidad: la página no trae términos propios del foro y no se encontró su página oficial de reglas. Una lectura prudente es que sí aplican.
- **Evidencia trazable:** sí, cada tema tiene URL propia.
- **Decisión / motivo:** no se propone: la cláusula expresa contra scrapers puede alcanzar al foro y la señal mezcla mucho soporte técnico de la plataforma. Se reabre si Shopify publica reglas del foro que permitan la lectura automatizada.

### Patient.info (foros de salud, Reino Unido)
- **Estado:** descartada (explorador, 2026-12-27)
- **Público:** masivo y no técnico: pacientes y cuidadores hablando de salud y enfermedades. Inglés.
- **Volumen aproximado:** no medido (no se llegó a probar el acceso).
- **Acceso:** sólo HTML; sin API pública.
- **Términos de uso:** Términos de uso (<https://patient.info/terms-and-conditions>, leídos el 2026-12-27): «Use of any automated system or software to extract any data from this website for commercial purposes is strictly prohibited» (incluye desarrollar o entrenar herramientas de IA) y «Automated extraction or analysis of Website content is prohibited unless authorised in writing»; reservan los derechos de minería de texto y datos. Su `rsl.xml` (<https://patient.info/rsl.xml>) declara `ai-all` pero remite a un pago (<https://internetcollective.org/license>).
- **Evidencia trazable:** sí (URL por discusión).
- **Decisión / motivo:** los términos prohíben el análisis automatizado y además el tema es salud, no dolores resolubles con software. Sólo se reabre con autorización escrita.

### Tildes (comunidad tipo Reddit, inglés)
- **Estado:** descartada (explorador, 2026-12-27)
- **Público:** general en inglés, con sesgo a tecnología y noticias; comunidad pequeña, sin grupos de pymes ni de oficios que se hayan verificado.
- **Volumen aproximado:** no medido.
- **Acceso:** HTML público; `robots.txt` (<https://tildes.net/robots.txt>, leído el 2026-12-27) acepta raspadores informativos con ritmo razonable y bloquea a GPTBot y a servicios de SEO. Sin API documentada.
- **Términos de uso:** (<https://docs.tildes.net/policies/terms-of-use>, leídos el 2026-12-27): no tratan el raspado ni la IA; los usuarios dan al sitio una licencia para operar el servicio.
- **Evidencia trazable:** sí.
- **Decisión / motivo:** términos sin trabas, pero el público es pequeño y técnico: no aporta lo que Hacker News y Stack Exchange no tienen. Se reabre si se mide una comunidad no técnica con volumen.

### Consumidor.gov.br (reclamos de consumidores, Brasil)
- **Estado:** candidata (explorador, 2026-12-13)
- **Público:** masivo y no técnico: consumidores brasileños con reclamos contra bancos, telecomunicaciones, comercio y servicios (en portugués, no en español).
- **Volumen aproximado:** no medido. Un repositorio de terceros (no oficial) dice tener 4,3 millones de registros entre dic/25 y nov/26; no verificado.
- **Acceso:** datos abiertos publicados como CSV mensuales en el Portal Brasileiro de Dados Abertos (<https://dados.gov.br/dataset/reclamacoes-do-consumidor-gov-br1>). Desde esta sesión dados.gov.br respondió 401 y dados.mj.gov.br no resolvió, así que **no se pudo abrir ningún CSV ni su diccionario de campos**. Un resultado de búsqueda lista un recurso «Relato do Consumidor» (2020), pero no se confirmó que el texto libre esté en los archivos descargables.
- **Términos de uso:** Términos de Uso oficiales (<https://www.consumidor.gov.br/pages/conteudo/publico/7>, leídos el 2026-12-13): «a realização de consultas a relatórios e estatísticas divulgados pelo site é aberta a qualquer pessoa… independentemente da finalidade», y el relato de la reclamación es información pública (sección 6); los datos personales quedan fuera. No mencionan raspado ni uso para IA. Licencia de los datos abiertos: «Creative Commons Attribution» según un resultado de búsqueda de dados.gov.br; la página institucional del ministerio habla de CC BY-ND 3.0 (sin derivados): **hay divergencia y no se verificó en la página oficial del conjunto**. `robots.txt` (<https://www.consumidor.gov.br/robots.txt>, leído el 2026-12-13) sólo cierra rutas de usuario y de reclamación individual.
- **Evidencia trazable:** por verificar (no se confirmó un link estable por reclamo; el CSV tendría al menos un identificador).
- **Decisión / motivo:** es la única fuente nueva con público masivo y texto libre público de una entidad estatal, pero faltan dos datos antes de proponerla: que el CSV traiga el relato y qué licencia tiene exactamente. **2026-12-20:** la página del conjunto (<https://dados.gov.br/dados/conjuntos-dados/reclamacoes-do-consumidor-gov-br1>) ya responde 200, pero es una aplicación que carga los recursos por JavaScript y su API (`/api/publico/…`) devuelve 401 sin credenciales: sigue sin poder abrirse un CSV y sin confirmarse el relato ni la licencia. Siguiente paso: que alguien abra un CSV mensual con acceso a dados.gov.br (se necesita permitir ese dominio en la red de la rutina) y revisar si el portugués sirve a Felipe como mercado. No se propone esta semana. **2026-12-27:** sin cambios: `dados.gov.br/api/publico/…` sigue respondiendo 401 y `dados.mj.gov.br` no resuelve desde la rutina.

### Menéame (agregador de noticias, España)
- **Estado:** descartada (explorador, 2026-12-13)
- **Público:** general, en español; enlaces de noticias y comentarios de opinión, no relatos de problemas personales.
- **Volumen aproximado:** no medido.
- **Acceso:** sólo HTML; `robots.txt` (<https://www.meneame.net/robots.txt>, leído el 2026-12-13) prohíbe `/api/`, `/backend/`, `/search` y los comentarios individuales (`/c/*`).
- **Términos de uso:** no verificado (la página legal devolvió 403 desde el entorno).
- **Evidencia trazable:** sí (cada noticia tiene URL), pero los comentarios individuales están vetados a los bots.
- **Decisión / motivo:** el contenido es noticia y opinión, no dolores; además el `robots.txt` cierra los comentarios. Se reabre si ofrece una API de lectura.

### Bluesky (publicaciones públicas)
- **Estado:** candidata (explorador, 2026-11-22)
- **Público:** general y mixto (el grueso en inglés, también español); no hay comunidades por tema de dolor, así que la señal por post es baja.
- **Volumen aproximado:** no medido.
- **Acceso:** `app.bsky.feed.searchPosts`; no se pudo comprobar si exige cuenta (el host público respondió 403 desde esta sesión).
- **Términos de uso:** Terms of Service (<https://bsky.social/about/support/tos>, leídos el 2026-11-22): no mencionan scraping, acceso automatizado ni uso para IA; remiten a las Community Guidelines y la Privacy Policy, que no se leyeron. No verificado el resto.
- **Evidencia trazable:** sí (cada post tiene `at://` URI y link en bsky.app).
- **Decisión / motivo:** se deja sin proponer: falta saber si la búsqueda exige cuenta (decisión de Felipe) y el público no es claramente masivo para dolores. Revisado de nuevo el 2026-11-29: las páginas de docs.bsky.app redirigen a endpoints.bsky.app y bsky.network, y su contenido no se pudo leer; sigue sin verificar si exige cuenta y cuáles son los límites.

### Lemmy (comunidades de lemmy.world y otras instancias federadas)
- **Estado:** candidata (explorador, 2026-11-29)
- **Público:** mixto; hay comunidades de finanzas personales, trabajo y hogar, pero el grueso es de entusiastas de tecnología y de habla inglesa. Es el sustituto abierto de Reddit, con menos gente.
- **Volumen aproximado:** no medido.
- **Acceso:** API HTTP de cada instancia; no se probó si la lectura exige cuenta.
- **Términos de uso:** Términos de lemmy.world (<https://legal.lemmy.world/tos/>, leídos el 2026-11-29; revisados el 2025-06-09): la sección de bots sólo regula a los que publican o votan (deben marcarse como bot y no hacer publicidad); no dice nada sobre leer, raspar o reutilizar contenido. Cada instancia tiene sus propios términos: no verificados los de otras.
- **Evidencia trazable:** sí (cada post tiene URL y `ap_id`).
- **Decisión / motivo:** no se propone: el público masivo no está comprobado ni se midió el volumen de comunidades no técnicas. Medirlo es el siguiente paso.
- **Medición 2026-12-06:** la lectura es pública sin cuenta (`GET https://lemmy.world/api/v3/post/list?community_name=…` respondió 200 sin credenciales). Totales de posts históricos y usuarios activos en el mes, según `/api/v3/community`: `workreform` 1738 posts / 2356 activos (activismo laboral, más opinión que dolor); `antiwork` 340 / 694; `asklemmy` 10345 / 9929 (preguntas generales, sin tema); `relationship_advice` 256 / 243; `diy` 68 / 47; `smallbusiness` 2 / 11. Las comunidades de pymes y finanzas personales no existen o están vacías en lemmy.world. Sigue siendo una fuente de volumen bajo y poco concentrado en dolores: se deja como candidata sin proponer. Los términos de otras instancias siguen sin leer.

### Mastodon (líneas de tiempo públicas por hashtag)
- **Estado:** candidata (explorador, 2026-11-29)
- **Público:** general, con sesgo técnico; sin comunidades por tema de dolor, como Bluesky.
- **Volumen aproximado:** no medido.
- **Acceso:** `GET /api/v1/timelines/tag/:hashtag` es público en las instancias que lo permiten; cada servidor puede exigir token y desde la 4.5.0 puede desactivar los feeds por hashtag (<https://docs.joinmastodon.org/methods/timelines/>, leído el 2026-11-29).
- **Términos de uso:** no verificado (la página de términos de mastodon.social no devolvió su texto el 2026-11-29; los términos son de cada instancia).
- **Evidencia trazable:** sí (URL por publicación).
- **Decisión / motivo:** no se propone: público sesgado a lo técnico y términos sin leer.


### Otros sitios de Stack Exchange no técnicos
- **Estado:** candidata
- **Público:** cocina, hogar, bricolaje, salud, derecho, trabajo u otros (por elegir).
- **Volumen aproximado:** por medir con `filter=total`, como en ADR-0010 (mínimo de 10 preguntas en 30 días).
- **Acceso:** la misma API y clave que ya están activas.
- **Términos de uso:** ya leídos para Stack Exchange (ADR-0010).
- **Evidencia trazable:** sí.
- **Decisión / motivo:** costo mínimo de implementación si hay sitios con volumen. Es ampliar una fuente activa, no una fuente nueva.
- **Medición 2026-12-06** (preguntas de los últimos 30 días, `filter=total` sin clave, API pública): `diy` 96, `law` 50, `english` 39, `travel` 24, `money` 24 (activo), `cooking` 20, `workplace` 19 (activo), `fitness` 5, `gardening` 5, `spanish` 4, `pets` 3, `lifehacks` 3, `sustainability` 3, `expatriates` 2, `health` 2, `outdoors` 2, `freelancing` 1, `parenting` 1, `pm` 0. Sólo `diy`, `law`, `english`, `travel` y `cooking` pasan el mínimo de ADR-0010 (C3: 20 preguntas). Ojo: `money` y `workplace`, ya activos, están justo en el borde o debajo del mínimo.
- **Por qué no se propone esta semana:** ADR-0010 dejó fuera `diy` y `law` por densidad, no por volumen (problemas físicos o consultas legales puntuales que no se resuelven con software); la medición no cambia ese motivo. Si Felipe prefiere ampliar el radar a hogar y trámites legales aunque la señal de software sea baja, `diy` + `law` suman ~146 preguntas al mes con el mismo acceso y los mismos términos (ADR-0010): es una decisión de producto, no una fuente nueva. Los términos oficiales de la API no se pudieron releer en esta corrida (stackoverflow.com bloqueado desde el entorno): siguen valiendo los que leyó Felipe.

### Comunidades y foros en español, de oficios y de trabajo
- **Estado:** candidata
- **Público:** trabajadores, oficios, pymes de habla hispana.
- **Volumen aproximado:** por medir.
- **Acceso:** por investigar.
- **Términos de uso:** no verificado.
- **Evidencia trazable:** por verificar.
- **Decisión / motivo:** el radar hoy está casi todo en inglés. 2026-11-29: Rankia quedó descartada (ver arriba). Quedan por mirar Helpmycash, Todoexpertos y Bandaancha (foros con preguntas y respuestas de hilo propio, que aparecen en la búsqueda); no se leyeron sus términos.
- **2026-12-06, Helpmycash** (finanzas personales, España): `robots.txt` (<https://www.helpmycash.com/robots.txt>, leído el 2026-12-06) bloquea a GPTBot y sólo cierra `/search` e `/info-requested` al resto. Aviso legal (<https://www.helpmycash.com/aviso-legal/>, leído el 2026-12-06): uso «personal y privado», prohíbe «su reproducción, transformación, distribución o comunicación pública» y «el entrenamiento de sistemas de aprendizaje automático» o IA. **Descartada** como Rankia: los términos excluyen el análisis con IA. Tampoco se confirmó que tenga foro con hilos propios, sólo artículos y comentarios.
- **2026-12-06, Todoexpertos** (preguntas y respuestas en español): `robots.txt` (<https://www.todoexpertos.com/robots.txt>, leído el 2026-12-06) permite buscadores y asistentes de recuperación, pero declara «Disallow: /» a los bots de entrenamiento («el contenido no se regala para entrenamiento»). Sus términos de uso no se pudieron abrir (403 desde el entorno): **no verificado**. La señal de robots.txt apunta a la misma restricción que Helpmycash. Sigue candidata sólo hasta leer los términos. Revisado de nuevo el 2026-12-13: `/condiciones-de-uso` devolvió 403 de Cloudflare («Sorry, you have been blocked»), así que sigue **no verificado** y el sitio bloquea a clientes automáticos.
- **2026-12-06, Bandaancha** (telecomunicaciones, España): `https://www.bandaancha.eu/robots.txt` sólo respondió una redirección 301; no se leyó nada más. No verificado, y es un público de nicho técnico (conexión a internet), con poco valor sobre lo que ya hay.

### APIs públicas y datos abiertos (reclamos, consultas ciudadanas)
- **Estado:** candidata
- **Público:** ciudadanos y consumidores (reclamos, trámites).
- **Volumen aproximado:** por medir.
- **Acceso:** datos abiertos (suele ser gratuito y sin aprobación); por confirmar.
- **Términos de uso:** no verificado (licencia de cada portal).
- **Evidencia trazable:** por verificar.
- **Decisión / motivo:** las licencias abiertas resuelven la duda de términos que pesó en ADR-0010. 2026-11-29: SERNAC (Chile) publica cifras agregadas de reclamos; la búsqueda no halló datos abiertos ni API con el texto del reclamo, y no se leyó datos.gob.cl ni el portal de Profeco. Sin texto libre pasaría lo mismo que con el CFPB.

### Otras revisadas el 2026-12-20 (sin entrada propia)
- **Reclame Aqui** (reclamos de consumidores, Brasil): `robots.txt` (<https://www.reclameaqui.com.br/robots.txt>, leído el 2026-12-20) cierra `/busca/` y `/respondendo/`; no se leyeron sus términos ni se encontró API pública. Misma barrera de idioma (portugués) que Consumidor.gov.br. Sigue candidata, sin proponer.
- **MetaFilter / Ask MetaFilter** (preguntas de vida cotidiana, inglés): `robots.txt` (<https://www.metafilter.com/robots.txt>, leído el 2026-12-20) declara `ai-train=no` y bloquea a bots de IA; términos no verificados (403 de Cloudflare). Descartada por la señal expresa contra IA.
- **Quora**: `robots.txt` (<https://www.quora.com/robots.txt>, leído el 2026-12-20) prohíbe expresamente a todo bot el uso del contenido para IA salvo licencia contractual. Descartada.
- **Mumsnet** (crianza y hogar, Reino Unido): el sitio entero devolvió el desafío de Cloudflare a clientes automáticos (403); no verificado, sin acceso.

## Rutina semanal del explorador (la crea Felipe)

La rutina no es un archivo del repo: la crea Felipe en Claude Code, con el repo `fguzman01/Seedbox`
y el **entorno con internet completo** del evaluador (H19), porque necesita leer los términos y las
páginas de cada fuente.

- **Horario:** domingo ~02:00 (hora de Chile), en la ventana libre de la madrugada (`OPERACION.md` §5). Su propuesta es un issue `estado:propuesta`: Felipe la aprueba con ✅ y el `architect` (01:13 diario) la diseña desde entonces.
- **Modelo:** sonnet.
- **Prompt:**

  > Eres el explorador de fuentes de Seedbox en el repositorio fguzman01/Seedbox. Entra a su carpeta y
  > parte de origin/main. Sigue al pie de la letra `.claude/agents/source-scout.md` (puedes invocarlo
  > como el agente «source-scout»). Investiga fuentes nuevas de público masivo, actualiza
  > `docs/fuentes.md` y abre un PR hacia main con título «[explorador] fuentes <fecha>». Propón como
  > mucho 1 fuente como issue `estado:propuesta`. No aceptes términos, no pagues ni crees cuentas.
  > Termina con 3 líneas.
