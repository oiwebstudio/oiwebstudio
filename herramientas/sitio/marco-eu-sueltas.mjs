/**
 * Menú y pie en euskera para las páginas en euskera que viven fuera de web/eu/ (14/11/2026):
 * adimen-artifiziala-negozioentzat-*.html y adimen-artifizialeko-agenteak-*.html. No cargan i18n.js (en una guía forzaría lang="es"), así que
 * menu.mjs y pie.mjs les dejan el menú y el pie en castellano. Este script los vuelve a poner en euskera
 * con el diccionario EU de assets/i18n.js y apunta a eu/ los enlaces de las páginas que tienen versión eu/.
 *
 * LANZARLO SIEMPRE DESPUÉS de menu.mjs o pie.mjs. Idempotente.
 * Uso: node herramientas/sitio/marco-eu-sueltas.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { MARCO_EU } from "./euskera-zonas.mjs";

const WEB = path.resolve("web");
const i18n = fs.readFileSync(path.join(WEB, "assets/i18n.js"), "utf8");
const DICT = Function(`return ${i18n.match(/const EU = (\{[\s\S]*?\n\});/)[1]}`)();
const CON_EU = /href="(index|precios|contacto|trabajos|sobre-mi|seo-posicionamiento-google|automatizaciones|branding|recomienda)\.html(#[^"]*)?"/g;

const sueltas = fs.readdirSync(WEB).filter((f) => /^adimen-artifizial(a-negozioentzat|eko-agenteak)-.+\.html$/.test(f));
for (const f of sueltas) {
  const abs = path.join(WEB, f);
  let h = fs.readFileSync(abs, "utf8");
  const antes = h;
  // Solo el marco: cabecera (hasta el artículo) y pie (desde <footer>).
  const ini = h.indexOf('<header class="art-hero">');
  const pie = h.indexOf('<footer class="footer">');
  const traducir = (s) => s
    /* pie.mjs toma el prefijo del enlace del logo (eu/index.html) y lo pone en todos: se quita donde no hay eu/. */
    .replace(/src="eu\/assets\//g, 'src="assets/')
    .replace(/href="eu\/(?!(?:index|precios|contacto|trabajos|sobre-mi|seo-posicionamiento-google|automatizaciones|branding|recomienda)\.html)([^"]*)"/g, 'href="$1"')
    .replace(/(<([a-z0-9]+)\b[^>]*\bdata-t="([a-z_0-9]+)"[^>]*>)([\s\S]*?)(<\/\2>)/g, (m, open, tag, k, inner, close) => (DICT[k] != null ? open + DICT[k] + close : m))
    .replace(CON_EU, (m, p, hash = "") => `href="eu/${p}.html${hash}"`);
  /* 7/12/2026 (revisión de la auditoría): los enlaces del pie sin data-t (guías, revisión gratis, web al día) van en euskera
     con los mismos pares de Itzultzaile que usan las páginas de web/eu/ (MARCO_EU de euskera-zonas.mjs). */
  const PIE_EU = new Map(MARCO_EU);
  const pieEu = (s) => s.replace(/(<a\b[^>]*>)([^<]+)(<\/a>)/g, (m, a, t, c) => (!/\bdata-t=/.test(a) && PIE_EU.has(t) ? a + PIE_EU.get(t) + c : m));
  h = traducir(h.slice(0, ini)) + h.slice(ini, pie) + pieEu(traducir(h.slice(pie)));
  /* 7/12/2026 (auditoría B11-06, B11-07): la entrada «IA» del menú y del pie lleva a la página de IA en euskera, las etiquetas
     aria-label van en euskera (las mismas de web/eu/index.html) y el WhatsApp precargado en euskera (Itzultzaile Neuronala). */
  h = h.replace(/href="(?:eu\/)?ia-para-negocios-gipuzkoa\.html"(?=[^>]*data-t="(?:nav_ia|ft_ia)")/g, 'href="adimen-artifiziala-negozioentzat-gipuzkoa.html"')
    .replaceAll('aria-label="Abrir menú"', 'aria-label="Ireki menua"')
    .replaceAll('aria-label="Escribir por WhatsApp"', 'aria-label="Idatzi WhatsApp bidez"')
    .replaceAll('aria-label="Llamar al 611 49 74 09"', 'aria-label="Deitu 611 49 74 09 zenbakira"')
    .replace(/(<a class="wa-float" href=")[^"]*"/, `$1https://wa.me/34611497409?text=${encodeURIComponent("Kaixo, zure webguneko artikulu bat irakurri dut eta informazio gehiago nahi dut.")}"`);
  if (h !== antes) fs.writeFileSync(abs, h);
  console.log(f, h !== antes ? "traducida" : "sin cambios");
}
