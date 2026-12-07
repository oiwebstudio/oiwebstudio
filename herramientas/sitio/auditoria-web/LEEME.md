# auditoria-web · euskera de los textos que cambian

Herramienta de la auditoría de la web (6–7/12/2026) para pasar a euskera, con Itzultzaile Neuronala, los textos en castellano que cambian. Nunca se traduce a ojo.

## Uso

1. Añade a `es.json` una clave por texto (`"clave": "texto en castellano"`).
2. Lanza `node herramientas/sitio/auditoria-web/itzuli.cjs`. Usa el navegador común por turno y traduce solo las claves que aún no están en `eu.json`; con `--todo` las repite todas.
3. Copia el resultado de `eu.json` donde toque: `web/assets/i18n.js`, los pares de `herramientas/sitio/euskera-zonas.mjs` (zonas) o los de `herramientas/sitio/euskera-paginas.mjs` (alt, aria-label, textos sin `data-t` y JSON-LD de las 8 páginas principales).
4. Comprueba con `node herramientas/sitio/generar-euskera.mjs --check`.

Lo que entra y lo que sale queda en `euskera/entradaN.txt` y `euskera/salidaN.txt`.

## Revisar siempre la salida

- «Estudio en Tolosa» sale como «Tolosan ikasten dut» («estudio», del verbo estudiar). La forma buena ya publicada es «Estudioa Tolosan».
- «Precio cerrado desde 420 € + IVA, propuesta en 48 h.» pierde «desde» y «propuesta». Con frase completa sale bien: «Precio cerrado desde 420 € + IVA y propuesta en 48 horas.» → «Prezioa itxita 420 €-tik aurrera + BEZa eta proposamena 48 ordutan.»
- Si solo cambia un trozo, se traduce ese trozo y se reutiliza la salida ya publicada del resto.
- «citas» sale como «aipuak» (citas de texto): con «pedir cita» o «reservar cita» sale «hitzordua». «Reseñas» junto a «citas» sale «aipamenak»; lo bueno es «erreseinak» o «erreseinen erantzuna».
- «más 20 €/mes» pierde el «más»; «(más 28 € al mes)» sí lo da («gehi»). Revisa también los espacios junto a «€» («28 €hilean»).
- Una palabra suelta puede volver sin traducir («Antes»), y las marcas en euskera pueden volver en castellano (HIRIA → CIUDAD, LAINO → Fotos): las marcas no se mandan.

## Publicar

1. `node herramientas/sitio/lastmod-sitemap.mjs` antes de `git add`, porque con los cambios ya en el índice no los ve.
2. Commit solo con rutas explícitas y push a main. El despliegue genera `web/eu/` y avisa a IndexNow solo de las páginas cambiadas en el último commit.
3. Si GitHub Actions está caído al hacer push, el despliegue puede no crearse aunque vuelva (pasó el 7/12/2026). Hay que relanzarlo a mano: Actions → «Desplegar web» → Run workflow, o un commit nuevo dentro de `web/` o `herramientas/sitio/`.
