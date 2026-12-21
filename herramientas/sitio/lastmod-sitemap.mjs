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

// Fecha del último commit en que cambió ese contenido (salta los de menú, pie o versión de JS).
function fechaContenido(ruta) {
  const commits = git("log", "--format=%H %cs", "--", ruta).split("\n").filter(Boolean).map((l) => l.split(" "));
  if (!commits.length) return null;
  const leer = (lista) => {
    const sal = execFileSync("git", ["cat-file", "--batch"], {
      input: lista.map(([h]) => `${h}:${ruta}`).join("\n") + "\n",
      maxBuffer: 256 * 1024 * 1024,
    });
    let i = 0;
    return lista.map(() => {
      const fin = sal.indexOf(10, i);
      const cab = sal.subarray(i, fin).toString();
      const n = Number(cab.split(" ")[2]);
      if (!Number.isFinite(n)) { i = fin + 1; return null; }
      const txt = sal.subarray(fin + 1, fin + 1 + n).toString("utf8");
      i = fin + 1 + n + 1;
      return contenido(txt);
    });
  };
  for (let d = 0; d < commits.length; d += 11) {
    const lista = commits.slice(d, d + 12);
    const textos = leer(lista);
    for (let k = 0; k < lista.length - 1; k++) if (textos[k] !== textos[k + 1]) return lista[k][1];
    if (d + 12 >= commits.length) break;
  }
  return commits[commits.length - 1][1];
}

// Una sola llamada para saber qué ficheros tienen algo sin commitear (antes, una por página).
const TOCADOS = new Set(git("diff", "--name-only", "--", "web/*.html").split("\n").filter(Boolean));

function fechaDe(rel) {
  // Las páginas en euskera (web/eu/) se generan en el despliegue y no están en git:
  // llevan la fecha de su original en castellano (auditoría 7/12/2026, D3-07).
  if (rel.startsWith("eu/")) rel = rel.slice(3);
  const ruta = `web/${rel}`;
  if (!fs.existsSync(path.join(RAIZ, rel))) return null;
  const cambios = !TOCADOS.has(ruta) ? [] : git("diff", "--ignore-cr-at-eol", "-U0", "--", ruta)
    .split("\n")
    .filter((l) => /^[+-]/.test(l) && !/^(\+\+\+|---)/.test(l) && !l.includes("analitica.js"));
  if (cambios.length) return fs.statSync(path.join(RAIZ, rel)).mtime.toISOString().slice(0, 10);
  return fechaContenido(ruta);
}

let sm = fs.readFileSync(SITEMAP, "utf8");
let cambiadas = 0, sinFecha = 0;
sm = sm.replace(/(<loc>)([^<]+)(<\/loc><lastmod>)([\d-]+)(<\/lastmod>)/g, (m, a, loc, b, vieja, c) => {
  const f = fechaDe(ficheroDe(loc));
  if (!f) { sinFecha++; return m; }
  if (f !== vieja) { cambiadas++; if (CHECK) console.log(`${loc}  ${vieja} -> ${f}`); }
  return `${a}${loc}${b}${f}${c}`;
});
if (!CHECK) fs.writeFileSync(SITEMAP, sm);
console.log(`${CHECK ? "(solo comprobación) " : ""}lastmod cambiados: ${cambiadas} · sin fecha (se dejan): ${sinFecha}`);
