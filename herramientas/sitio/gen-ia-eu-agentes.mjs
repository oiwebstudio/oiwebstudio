/**
 * «Agentes de IA para empresas en Gipuzkoa» en euskera (21/12/2026): web/adimen-artifizialeko-agenteak-gipuzkoa.html.
 *
 * Carcasa: la página en euskera de Gipuzkoa YA PUBLICADA (menú, pie, estilos, autoría, analítica). El globo y las cifras
 * (CSS y scripts) salen de la página en castellano. Textos: Itzultzaile Neuronala, en agentes-eu/es.json → eu.json
 * (node herramientas/sitio/agentes-eu/itzuli.cjs), tal cual salvo ARREGLOS (trampas del traductor).
 * Falta que lo lea un euskaldun. Idempotente. Uso: node herramientas/sitio/gen-ia-eu-agentes.mjs
 * Después: node herramientas/sitio/marco-eu-sueltas.mjs
 */
import fs from "node:fs";
import path from "node:path";

const WEB = path.resolve("web");
const BASE = "adimen-artifiziala-negozioentzat-gipuzkoa";
const EUS = "adimen-artifizialeko-agenteak-gipuzkoa";
const ES = "agentes-ia-empresas-gipuzkoa";
const PUBLICADA = "2026-12-21", MODIFICADA = "2026-12-21";
const U = (s) => `https://oiwebstudio.com/${s}.html`;
const leer = (f) => fs.readFileSync(path.join(WEB, f), "utf8").replace(/\r\n/g, "\n");
const T = JSON.parse(fs.readFileSync("herramientas/sitio/agentes-eu/eu.json", "utf8"));

/* «asistente» → «bertaratuak» (los que asisten), «agentes» → «eragile»; co4 junta dos salidas buenas del traductor (salía en imperativo). */
const ARREGLOS = {
  a1b: ["Bertaratuak", "Laguntzaileak"],
  mio6: ["eragile horiekin", "agente horiekin"],
  co4: [T.co4, "Elkarrekin probatzen dugu, eta lanaren amaieran ordaintzen duzu, agenteak funtzionatzen duenean."],
};
for (const [k, [a, b]] of Object.entries(ARREGLOS)) { if (!T[k].includes(a)) throw new Error("arreglo sin sitio: " + k); T[k] = T[k].replace(a, b); }
const FRASE = "Enpresa bakoitzari egokitutako adimen artifizialeko soluzioak eskaintzen ditugu."; // la frase de Oier, como en las otras dos
const BOTON = "Hitz egin IArekin"; // fm_ia de i18n.js
const DESC = T.desc;

const fila = (a, ...r) => `<tr><td>${a}</td>${r.map((x) => `<td>${x}</td>`).join("")}</tr>`;
const tabla = (cab, filas) => `<div class="tbl-wrap" tabindex="0" role="region" aria-label="Taula: ${cab.join(", ")}">
<table class="tbl">
<thead>
<tr>${cab.map((c) => `<th>${c}</th>`).join("")}</tr>
</thead>
<tbody>
${filas.join("\n")}
</tbody>
</table>
</div>`;
const li = (a, b) => `<li>${b ? `<strong>${a}</strong> ${b}` : a}</li>`;
const precio = `${T.cu1} ${T.cu2a} ${T.cu2b}`;
const FAQ = [[T.f1q, T.f1a], [T.f2q, T.f2a], [T.f3q, `${precio} ${T.cu3}`], [T.f4q, T.f4a], [T.f5q, T.f5a], [T.f6q, T.f6a]];
const abrir = "window.OIAsistente&&window.OIAsistente.abrir()";

const articulo = `<article class="art">
<h2 id="zer-da">${T.h_que}</h2>
<p>${T.que1} ${T.que2} ${T.que3}</p>
${tabla(["Alderdia", "Chatbota", "Agentea"], [fila(T.t1a, T.t1b, T.t1c), fila(T.t2a, T.t2b, T.t2c), fila(T.t3a, T.t3b, T.t3c)])}

<h2 id="probatu">${T.h_probar}</h2>
<p>${T.pro1}</p>
<ul class="check">
${[li(T.pro2a, T.pro2b), li(T.pro3), li(T.pro4), li(T.pro5), li(T.pro6)].join("\n")}
</ul>
<p><button type="button" class="btn btn--accent" onclick="${abrir}">${BOTON}</button></p>

<h2 id="nireak">${T.h_mios}</h2>
<div class="ia-cifras"><div><b data-cuenta="44">44</b><span>adimen artifizialeko agente</span></div><div><b data-cuenta="12">12</b><span>sail</span></div><div><b data-cuenta="4">4</b><span>akats izan ditugu</span></div></div>
<p>${T.mio1} ${T.mio2} ${T.mio3}</p>
<p><strong>${T.mio4}</strong> ${T.mio5}</p>
<p>${T.mio6.replace("Gaztelaniazko artikulu honetan", '<a href="como-funciona-oi-studio-agentes-ia.html" hreflang="es">Gaztelaniazko artikulu honetan</a>')}</p>

<h2 id="zeintzuk">${T.h_cuales}</h2>
${tabla([T.th1, T.th2, T.th3], [1, 2, 3, 4, 5, 6].map((n) => fila(T[`a${n}a`], T[`a${n}b`], T[`a${n}c`])))}
<p>${T.amed}</p>

<h2 id="noiz-ez">${T.h_no}</h2>
<ul>
${[1, 2, 3, 4].map((n) => li(T[`no${n}a`], T[`no${n}b`])).join("\n")}
</ul>
<div class="dev-tip">
<div class="who">
<img src="favicon-96.png" alt="OI Studio" width="96" height="96"/>
<div><b>${T.tip0}</b><small>OI Studio · Tolosa</small></div>
</div>
<p>"${T.tip1}"</p>
</div>

<h2 id="zenbat">${T.h_cuanto}</h2>
<p>${precio}</p>
<p>${T.cu3} ${T.cu4}</p>
<ul>
${[li(T.cu5a, T.cu5b), li(T.cu6a, `${T.cu6b} ${T.cu6c}`), li(T.cu7a, T.cu7b)].join("\n")}
</ul>

<h2 id="legea">${T.h_ley}</h2>
<p>${T.ley1} ${T.ley2} ${T.ley3} ${T.ley4}</p>

<h2 id="nola">Nola egiten dut lan</h2>
<ol>
${[1, 2, 3, 4].map((n) => li(T[`co${n}`])).join("\n")}
</ol>
<div class="cta-band">
<div>
<h3>${T.cta1}</h3>
<p>${T.cta2}</p>
</div>
<a class="btn btn--light" href="https://wa.me/34611497409">${T.cta3}</a>
</div>

<h2 id="faq">Ohiko galderak</h2>
<div class="faq-pre">
${FAQ.map(([q, r]) => `<details>\n<summary>${q}</summary>\n<p>${r}</p>\n</details>`).join("\n")}
</div>

<p style="margin-top:40px;"><a href="${BASE}.html">Gehiago Gipuzkoako negozioetarako adimen artifizialari buruz.</a></p>
<p><a href="${ES}.html" hreflang="es" lang="es">Orrialde hau gaztelaniaz dago.</a></p>

</article>`;

let h = leer(`${BASE}.html`);
const es = leer(`${ES}.html`);
const rep = (a, b) => { if (!h.includes(a)) throw new Error("no: " + a.slice(0, 80)); h = h.split(a).join(b); };
h = h.replace(/<title>[^<]*<\/title>/, `<title>${T.titulo}</title>`)
  .replace(/<meta property="og:title" content="[^"]*"\/>/, `<meta property="og:title" content="${T.titulo} | OI Studio"/>`)
  .replace(/<meta name="description" content="[^"]*"\/>/, `<meta name="description" content="${DESC}"/>`)
  .replace(/<meta property="og:description" content="[^"]*"\/>/, `<meta property="og:description" content="${DESC}"/>`)
  .replace(/<meta name="keywords" content="[^"]*"\/>/, '<meta name="keywords" content="adimen artifizialeko agenteak, adimen artifiziala enpresak gipuzkoa, chatbota euskaraz, webguneko laguntzailea, oi studio"/>');
rep(U(BASE), U(EUS));
rep(U("ia-para-negocios-gipuzkoa"), U(ES));
rep('class="lang-link" href="ia-para-negocios-gipuzkoa.html"', `class="lang-link" href="${ES}.html"`);
rep(`class="lang-link is-active" href="${BASE}.html"`, `class="lang-link is-active" href="${EUS}.html"`);
rep("/ Gipuzkoako negozioetarako adimen artifiziala</p>", `/ ${T.miga}</p>`);
rep("<h1>Gipuzkoako negozioetarako adimen artifiziala</h1>", `<h1>${T.titulo}</h1>`);
h = h.replace(/<p class="lede">[\s\S]*?<\/p>/, `<p class="lede">${FRASE} ${T.lede1} ${T.lede2}</p>\n<div class="ia-globo" aria-hidden="true"><canvas></canvas><span class="ia-globo__lbl">Tolosa</span></div>`);
h = h.replace(/<article class="art">[\s\S]*?<\/article>/, () => articulo);

/* Estilo del globo y las cifras, y scripts, de la página en castellano. */
const css = [...es.matchAll(/<style>(?:(?!<\/style>)[\s\S])*?<\/style>/g)].map((m) => m[0]).find((s) => s.includes(".ia-cifras") && s.includes(".ia-globo"));
const globo = es.match(/<script type="module" src="\/assets\/globo-ia\.js[^>]*><\/script>/);
const asis = es.match(/<script src="\/assets\/js\/oi-asistente\.js[^>]*><\/script>/);
if (!css || !globo || !asis) throw new Error("no encuentro el globo o el asistente en la página en castellano");
rep("</head>", `${css}\n</head>`);
rep("</body>", `${globo[0]}\n${asis[0].replace(" defer>", ' data-idioma="eu" defer>')}\n</body>`);

{
  const m = h.match(/<script type="application\/ld\+json">\n?([\s\S]*?)\n?<\/script>/);
  const ld = JSON.parse(m[1]);
  for (const n of ld["@graph"]) {
    if (n["@type"] === "Service") n.description = DESC;
    if (n["@type"] === "Article") Object.assign(n, { headline: T.titulo, description: DESC, mainEntityOfPage: U(EUS), datePublished: PUBLICADA, dateModified: MODIFICADA });
    if (n["@type"] === "BreadcrumbList") Object.assign(n.itemListElement.at(-1), { name: T.miga, item: U(EUS) });
    if (n["@type"] === "FAQPage") n.mainEntity = FAQ.map(([q, r]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: r } }));
  }
  h = h.replace(m[1], () => JSON.stringify(ld, null, 2));
}
if (/undefined/.test(h.slice(h.indexOf("<main>"), h.indexOf("</main>")))) throw new Error("falta un texto");
fs.writeFileSync(path.join(WEB, `${EUS}.html`), h);

/* Enlace desde la página en euskera de Gipuzkoa, sitemap y llms.txt. */
{
  const f = path.join(WEB, `${BASE}.html`);
  let g = fs.readFileSync(f, "utf8");
  const a = '<a href="adimen-artifiziala-negozioentzat-tolosa.html">Tolosa eta Tolosaldeko negozioetarako adimen artifiziala</a></p>';
  if (!g.includes(`${EUS}.html`)) { if (!g.includes(a)) throw new Error("sin sitio para el enlace"); fs.writeFileSync(f, g.replace(a, `${a.replace("</p>", "")} · <a href="${EUS}.html">${T.titulo}</a></p>`)); }
  const s = fs.readFileSync(path.join(WEB, "sitemap.xml"), "utf8");
  if (!s.includes(`/${EUS}.html`)) fs.writeFileSync(path.join(WEB, "sitemap.xml"), s.replace("</urlset>", `  <url><loc>${U(EUS)}</loc><lastmod>${MODIFICADA}</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>\n</urlset>`));
  const l = fs.readFileSync(path.join(WEB, "llms.txt"), "utf8");
  if (!l.includes(`/${EUS}.html`)) fs.writeFileSync(path.join(WEB, "llms.txt"), l.replace(`(${U(ES)}):`, `(${U(ES)}) ([euskaraz](${U(EUS)})):`));
}
console.log("escrita", `${EUS}.html`);
