# auditoria-web · euskera de los textos que cambian

Herramienta de la auditoría de la web (6–7/12/2026) para pasar a euskera, con Itzultzaile Neuronala, los textos en castellano que cambian. Nunca se traduce a ojo.

## Uso

1. Añade a `es.json` una clave por texto (`"clave": "texto en castellano"`).
2. Lanza `node herramientas/sitio/auditoria-web/itzuli.cjs`. Usa el navegador común por turno y traduce solo las claves que aún no están en `eu.json`; con `--todo` las repite todas.
3. Copia el resultado de `eu.json` donde toque: `web/assets/i18n.js` o los pares de `herramientas/sitio/euskera-zonas.mjs`.
4. Comprueba con `node herramientas/sitio/generar-euskera.mjs --check`.

Lo que entra y lo que sale queda en `euskera/entradaN.txt` y `euskera/salidaN.txt`.

## Revisar siempre la salida

- «Estudio en Tolosa» sale como «Tolosan ikasten dut» («estudio», del verbo estudiar). La forma buena ya publicada es «Estudioa Tolosan».
- «Precio cerrado desde 420 € + IVA, propuesta en 48 h.» pierde «desde» y «propuesta». Con frase completa sale bien: «Precio cerrado desde 420 € + IVA y propuesta en 48 horas.» → «Prezioa itxita 420 €-tik aurrera + BEZa eta proposamena 48 ordutan.»
- Si solo cambia un trozo, se traduce ese trozo y se reutiliza la salida ya publicada del resto.
