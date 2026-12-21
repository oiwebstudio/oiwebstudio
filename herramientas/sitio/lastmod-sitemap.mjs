/**
 * Pone en web/sitemap.xml el <lastmod> real de cada URL.
 *
 * Fecha = la del último commit que cambió el CONTENIDO de la página: título,
 * descripción o texto de <main> (21/12/2026). Antes valía cualquier commit, y cada
 * cambio de menú o de pie ponía el día en 130 URLs a la vez; Google deja de creerse
 * un lastmod así y no volvía a leer las páginas que sí habían cambiado (Donostia:
 * reescrita el 11/12 y sin leer desde el 20/10).
 * Si el fichero tiene cambios sin commitear que no son solo saltos de línea
 * ni la línea de analitica.js, se usa la fecha de modificación del fichero
 * (la de la edición real). En el despliegue, con el árbol limpio, sale solo
 * la del commit. Las de /eu/ llevan la fecha de su original en castellano.
 * Ejecutarlo antes de «git add» (con los cambios ya en el índice no los ve).
 *
 * Uso (desde la raíz del estudio):
 *   node herramientas/sitio/lastmod-sitemap.mjs --check   # muestra qué cambiaría
 *   node herramientas/sitio/lastmod-sitemap.mjs           # escribe sitemap.xml
 * No añade ni quita URLs ni toca changefreq/priority. Idempotente.
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const RAIZ = path.resolve("web");
const SITEMAP = path.join(RAIZ, "sitemap.xml");
const CHECK = process.argv.includes("--check");
const git = (...a) => execFileSync("git", a, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }).trim();

function ficheroDe(loc) {
  let p = loc.replace(/^https:\/\/oiwebstudio\.com\//, "");
  if (p === "" || p.endsWith("/")) p += "index.html";
  return p;
}

// Lo que Google lee como contenido: título, descripción y texto de <main>.
function contenido(html) {
  const uno = (re) => (html.match(re) || [])[1] || "";
  const main = uno(/<main[^>]*>([\s\S]*?)<\/main>/i) || uno(/<body[^>]*>([\s\S]*)<\/body>/i);
  const texto = main
    .replace(/<(script|style|svg|nav)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return [uno(/<title>([^<]*)/i), uno(/<meta name="description" content="([^"]*)/i), texto].join("|");
}

// Contenido de muchos "commit:ruta" con un solo git (en Windows, un git por página tardaba minutos).
function leerBlobs(refs) {
  const sal = execFileSync("git", ["cat-file", "--batch"], { input: refs.join("\n") + "\n", maxBuffer: 2 ** 30 });
  let i = 0;
  return refs.map(() => {
    const fin = sal.indexOf(10, i);
    const n = Number(sal.subarray(i, fin).toString().split(" ")[2]);
    if (!Number.isFinite(n)) { i = fin + 1; return null; }
    const txt = sal.subarray(fin + 1, fin + 1 + n).toString("utf8");
    i = fin + 1 + n + 1;
    return contenido(txt);
  });
}

// ruta -> [[commit, fecha], …] de más nuevo a más viejo.
const HISTORIA = new Map();
{
  let c = null;
  for (const l of git("log", "--format=C %H %cs", "--name-only", "--", "web/*.html").split("\n")) {
    if (l.startsWith("C ")) c = l.split(" ").slice(1);
    else if (l) (HISTORIA.get(l) || HISTORIA.set(l, []).get(l)).push(c);
  }
}

// Fecha del último commit en que cambió el contenido (salta los de menú, pie o versión de JS).
const FECHAS = new Map();
const EN_HEAD = new Map();
function calcularFechas(rutas) {
  let quedan = rutas.filter((r) => HISTORIA.has(r));
  for (let d = 0; quedan.length; d += 7) {
    const refs = quedan.flatMap((r) => HISTORIA.get(r).slice(d, d + 8).map(([h]) => `${h}:${r}`));
    const textos = leerBlobs(refs);
    let k = 0;
    quedan = quedan.filter((r) => {
      const h = HISTORIA.get(r), n = Math.min(8, h.length - d), t = textos.slice(k, k + n);
      k += n;
      if (d === 0) EN_HEAD.set(r, t[0]);
      for (let j = 0; j < n - 1; j++) if (t[j] !== t[j + 1]) { FECHAS.set(r, h[d + j][1]); return false; }
      if (d + 8 >= h.length) { FECHAS.set(r, h[h.length - 1][1]); return false; }
      return true;
    });
  }
}

// Una sola llamada para saber qué ficheros tienen algo sin commitear (antes, una por página).
const TOCADOS = new Set(git("diff", "--name-only", "--", "web/*.html").split("\n").filter(Boolean));

function fechaDe(rel) {
  // Las páginas en euskera (web/eu/) se generan en el despliegue y no están en git:
  // llevan la fecha de su original en castellano (auditoría 7/12/2026, D3-07).
  if (rel.startsWith("eu/")) rel = rel.slice(3);
  const ruta = `web/${rel}`;
  if (!fs.existsSync(path.join(RAIZ, rel))) return null;
  if (TOCADOS.has(ruta)) {
    const ahora = fs.readFileSync(path.join(RAIZ, rel), "utf8");
    if (contenido(ahora) !== EN_HEAD.get(ruta))
      return fs.statSync(path.join(RAIZ, rel)).mtime.toISOString().slice(0, 10);
  }
  return FECHAS.get(ruta) || null;
}

let sm = fs.readFileSync(SITEMAP, "utf8");
calcularFechas([...new Set([...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => `web/${ficheroDe(m[1]).replace(/^eu\//, "")}`))]);
let cambiadas = 0, sinFecha = 0;
sm = sm.replace(/(<loc>)([^<]+)(<\/loc><lastmod>)([\d-]+)(<\/lastmod>)/g, (m, a, loc, b, vieja, c) => {
  const f = fechaDe(ficheroDe(loc));
  if (!f) { sinFecha++; return m; }
  if (f !== vieja) { cambiadas++; if (CHECK) console.log(`${loc}  ${vieja} -> ${f}`); }
  return `${a}${loc}${b}${f}${c}`;
});
if (!CHECK) fs.writeFileSync(SITEMAP, sm);
console.log(`${CHECK ? "(solo comprobación) " : ""}lastmod cambiados: ${cambiadas} · sin fecha (se dejan): ${sinFecha}`);
