# Catálogo de demanda probada

Lo mantiene el evaluador (`seedbox-evaluator`, ronda H29, ADR-0015). Una fila por producto revisado,
también los que no se ficharon, para no volver a revisarlos. «Ingreso» es el ingreso verificado que
muestra la fuente (Stripe, RevenueCat o similar); si sólo se vio en un resultado de búsqueda, va
marcado «(snippet)». El puntaje usa la tabla de viabilidad del skill: construirlo solo con IA en menos
de un mes / ingreso mínimo / mercado en español o global.

| Fecha | Producto (país) | Idea en español | Ingreso verificado | ¿Existe en español? | Viabilidad | Decisión |
|---|---|---|---|---|---|---|
| 2026-12-07 | [Enxovaly](https://trustmrr.com/startup/enxovaly) (BR) | App de ajuar del bebé y lista de regalos compartida | US$ 14.738 en 30 días, 2.434 suscripciones; ~US$ 8k MRR al 28-nov | BabyPlanned, Baby Checklist (solo iPhone), V-Baby; ninguno dominante | 7,3 | Fichada: #67 |
| 2026-12-07 | [nutrIA](https://trustmrr.com/country/CL) (CL) | Nutrición con IA | ~US$ 13k en 30 días (snippet) | Sí: es la versión en español, y el nicho está saturado | 6,0 | No: ya existe en español |
| 2026-12-07 | [Refined Listings](https://trustmrr.com/startup/refined-listings) (EE. UU.) | Home staging virtual con IA para corredores | Contradictorio: US$ 35.882 en 30 días en el título, US$ 433 de MRR en otro corte (snippet) | Sí: Genroom, Pedra (29 €/mes), Canva | 6,0 | No: cubierto en español |
| 2026-12-07 | [Wazzap AI](https://trustmrr.com/startup/wazzap-ai) | Asistente de WhatsApp que agenda citas | US$ 1.410 en 30 días, US$ 61k en total (snippet) | Muchos competidores; depende de la API de Meta | 5,7 | No |
| 2026-12-07 | [Scritches](https://trustmrr.com/startup/scritches.md) | Software para paseadores y cuidadores de mascotas | ~US$ 4,2k MRR (snippet) | Sí: Koalendar, Anolla, Easy Busy Pets | 5,7 | No |
| 2026-12-07 | [lovelee](https://trustmrr.com/startup/lovelee) | App para parejas | US$ 2.394 en 30 días, 256 suscripciones (snippet) | No revisado | 5,7 | Pendiente: revisar el español |
| 2026-12-07 | Marea Alcalina ([TrustMRR México](https://trustmrr.com/country/MX)) | Tiendas online con IA | ~US$ 7,9k en 30 días (snippet) | Choca con Shopify y similares | 5,3 | No |
| 2026-12-07 | ContaCerta | Facturas con IA para pymes | US$ 2,7k en 30 días (snippet) | La factura electrónica cambia por país | 5,0 | No |
| 2026-12-07 | [Private Enterprise](https://trustmrr.com/startup/private-enterprise-3) | Gestión de clínicas privadas | ~US$ 5,7k MRR (snippet, dato dudoso) | Mercado lleno; maneja datos clínicos | 4,7 | No |
| 2026-12-07 | Pluma ([TrustMRR Brasil](https://trustmrr.com/country/br)) | Finanzas personales conectadas al banco | ~US$ 1,1k MRR (snippet) | Conectarse a bancos es difícil en cada país | 4,3 | No |

## Patrones

- Las apps móviles para momentos de la vida personal (bebé, salud, pareja) cobran suscripción en
  Latinoamérica (Enxovaly en Brasil, nutrIA en Chile); el software para pymes casi siempre ya existe
  en español.
- La primera ronda (2026-12-07) se hizo a mano y sin acceso directo a TrustMRR: casi todas las cifras
  son de resultados de búsqueda. Las rondas del evaluador abren cada ficha.
