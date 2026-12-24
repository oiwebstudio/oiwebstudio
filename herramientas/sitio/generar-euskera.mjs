/**
 * Genera la versión en euskera del sitio a partir de la española.
 *
 * Hasta ahora el euskera se aplicaba con JavaScript sobre la misma dirección,
 * así que Google nunca lo veía: para el buscador la web solo existía en
 * castellano. Este script escribe páginas de verdad en web/eu/, con su propia
 * URL, su lang="eu" y sus señales hreflang.
 *
 * NO se traduce a mano: se lee el mismo diccionario EU de assets/i18n.js que ya
 * usa el navegador, así que hay una sola fuente. Se ejecuta en cada despliegue,
 * de modo que las dos versiones no pueden desincronizarse.
 *
 * Uso:  node herramientas/sitio/generar-euskera.mjs [--check]
 *       --check no escribe nada; solo avisa si algo quedaría sin traducir.
 */
import fs from "node:fs";
import path from "node:path";
import { COMUNES, ZONAS_EU, NEUTRAS, MARCO_EU } from "./euskera-zonas.mjs";
import { PARES_PAGINAS_EU, PARES_LD, SE_QUEDAN } from "./euskera-paginas.mjs";

const RAIZ = path.resolve("web");
const SALIDA = path.join(RAIZ, "eu");
const SOLO_COMPROBAR = process.argv.includes("--check");

/* Las páginas con cobertura de traducción alta. Los artículos quedan fuera a
   propósito: apenas tienen texto marcado como traducible y saldrían medio en
   castellano, que es peor que no tenerlas. Las de zona no usan data-t: las que
   tienen versión en euskera se traducen con los pares de euskera-zonas.mjs. */
const PAGINAS = ["index.html", "precios.html", "contacto.html", "trabajos.html", "sobre-mi.html", "seo-posicionamiento-google.html", "automatizaciones.html", "branding.html", "recomienda.html"];
const ZONAS = Object.keys(ZONAS_EU);

/* Todo lo que existe en /eu/: los enlaces internos que apunten aquí se
   quedan en euskera; el resto va a la versión en castellano. */
const TRADUCIDAS = new Set([...PAGINAS, ...ZONAS]);

/* Los <title> y las descripciones no pueden llevar data-t, así que van aquí.
   No son traducción literal: "diseño web" y "web diseinua" no se buscan igual.

   Están escritos con la terminología que ya usa el propio sitio en euskera,
   no inventada: "webgune" (no "web"), "Prezio itxia idatziz", "ordainketa
   bakarra", "Epe-konpromisorik gabe", "Niri buruz". Si aquí se dijera de otra
   forma, el título prometería una cosa y la página diría otra.

   Aun así, conviene que lo lea un euskaldun antes de darlo por definitivo: son
   la línea que decide si alguien hace clic. */
const META = {
  // 22/10/2026, identidad «webs bonitas», con Itzultzaile Neuronala tal cual.
  "index.html": {
    title: "Web politak: web diseinua Tolosan eta Gipuzkoan | OI Studio",
    desc: "Lan errepikakorrak (posta elektronikoa, WhatsApp eta erreserbak) adimen artifizialarekin automatizatzen ditut eta webgune politak egiten ditut 420 € + BEZetik aurrera Gipuzkoako negozioetarako. Ordainketa amaieran.",
    // 24/10/2026, con Itzultzaile Neuronala tal cual: el alt de la imagen al compartir.
    imgAlt: "OI Studio: Tolosa eta Gipuzkoako negozioetarako neurrira egindako webguneak, ordenagailuan, tabletean eta mugikorrean erakutsiak",
  },
  "precios.html": {
    title: "Webgune baten prezioa: itxia eta idatzita | OI Studio",
    // 26/10/2026, dos webs al mismo nivel y la presencia aparte, con Itzultzaile Neuronala tal cual (solo espacios ante «€»).
    desc: "Orrialde baten webgunea: 420 €. Webgunea atalekin: 540 €. Presentzia Googlen: 120 €. Packak erreserbekin 580 €-tik aurrera eta online denda: 880 € + BEZ. Ordainketa amaieran.",
  },
  "contacto.html": {
    title: "Kontaktua: hitz egin dezagun zure webaz | OI Studio",
    desc: "Kontatu zure negozioa zertan datzan eta proposamen zintzoa jasoko duzu 48 ordu baino gutxiagotan. Konpromisorik gabe.",
  },
  "trabajos.html": {
    title: "Webgune adibideak negozio lokalentzat | OI Studio",
    // 7/12/2026 (auditoría): sin número de muestras, como en castellano; con Itzultzaile Neuronala tal cual.
    desc: "Tolosan egindako webguneak: Errotatxo, A.Berri, Torino, Beko Errota, Muniota, Plakodur eta Arkitalde, eta tokiko negozioetarako sektoreko lagin nabigagarriak.",
  },
  "sobre-mi.html": {
    title: "OI Studio: web diseinua Tolosan ingeniaritza metodoarekin",
    // 7/12/2026 (auditoría): la misma descripción que en castellano, con Itzultzaile Neuronala tal cual.
    desc: "OI Studio: webgune politak, IA duten automatizazioak eta brandinga Tolosan eta Gipuzkoan. Prestakuntzako ingeniari mekanikoa: zure webgunea eraikitzen duenarekin hitz egiten duzu beti.",
  },
  // 21/10/2026, con Itzultzaile Neuronala («azterketa» → «berrikuspena», como en la página).
  "seo-posicionamiento-google.html": {
    // 23/10/2026: «Presencia en Google y en las IAs», con Itzultzaile Neuronala.
    title: "Presentzia Googlen eta IAetan: SEO lokala Tolosan | OI Studio",
    desc: "Google fitxa osoa, erreseinen QR, Bing eta Apple Maps, eta Google eta ChatGPT nola ikusten zaituzten: 120 € + BEZ. Presentzia-kuota, 28 € hilean.",
  },
  // 28/10/2026: automatizaciones y branding salen de la portada a su página, con Itzultzaile Neuronala (solo espacios ante «€» y «erreseinak», como en el resto del sitio).
  "automatizaciones.html": {
    title: "Gipuzkoako negozioetarako automatizazioak | OI Studio",
    desc: "Gipuzkoako negozioetarako automatizazioak: erreserbak eta hitzorduak komisiorik gabe, Googleko zure fitxa eta zure erreseinak egunean.",
  },
  "branding.html": {
    title: "Branding eta logoen diseinua Gipuzkoan, 220 €-tik aurrera | OI Studio",
    desc: "Logotipoa eta nortasun korporatiboa diseinatzea Gipuzkoako negozioetarako: logoa 220 €, identitatea 440 € eta marka osoa 820 € + BEZ.",
  },
  // 24/12/2026, con Itzultzaile Neuronala (salida33-35).
  "recomienda.html": {
    title: "Gomendatu negozio bat eta eraman % 20 | OI Studio",
    desc: "Ezagutzen duzu webgunea behar duen negozio bat? Aurkez iezadazu. Negozioak kontratatzen badu eta webgunea ordaintzen badu, zuk prezioaren % 20 jasoko duzu.",
  },
};

/* Textos sin data-t de las seis páginas principales que se quedaban en
   castellano en /eu/. Los del menú y el pie (MARCO_EU) son los mismos que en
   las zonas. 24/10/2026: «40 €/mes» de la calculadora no lo cambia el JS (el de
   25 sí, con calc_pormes) y el aria-label repite el título pre_elige_h. */
const PARES_PAGINAS = {
  "precios.html": [
    [`40 €/mes`, `40 €/hilean`],
    [`¿Cuál te conviene?`, `Zein komeni zaizu?`],
  ],
};

const BASE = "https://oiwebstudio.com";

/* ---------------------------------------------------------------- diccionario */

function leerDiccionario() {
  const src = fs.readFileSync(path.join(RAIZ, "assets/i18n.js"), "utf8");
  const ini = src.indexOf("const EU = {");
  if (ini === -1) throw new Error("No encuentro el objeto EU en assets/i18n.js");
  // Buscar la llave de cierre que corresponde a la de apertura.
  const desde = src.indexOf("{", ini);
  let nivel = 0, fin = -1, enCadena = null;
  for (let i = desde; i < src.length; i++) {
    const c = src[i];
    if (enCadena) {
      if (c === "\\") i++;
      else if (c === enCadena) enCadena = null;
      continue;
    }
    if (c === '"' || c === "'" || c === "`") enCadena = c;
    else if (c === "{") nivel++;
    else if (c === "}") { nivel--; if (nivel === 0) { fin = i; break; } }
  }
  if (fin === -1) throw new Error("El objeto EU no cierra bien");
  return new Function("return " + src.slice(desde, fin + 1))();
}

/* ------------------------------------------------------------------ utilidades */

/** Encuentra el cierre del elemento que empieza en `desdeFin`, contando anidados. */
function finDeElemento(html, tag, desdeFin) {
  const abre = new RegExp(`<${tag}\\b`, "gi");
  const cierra = new RegExp(`</${tag}\\s*>`, "gi");
  let nivel = 1, i = desdeFin;
  while (i < html.length) {
    abre.lastIndex = i; cierra.lastIndex = i;
    const a = abre.exec(html);
    const c = cierra.exec(html);
    if (!c) return -1;
    if (a && a.index < c.index) { nivel++; i = a.index + a[0].length; continue; }
    nivel--;
    if (nivel === 0) return { ini: c.index, fin: c.index + c[0].length };
    i = c.index + c[0].length;
  }
  return -1;
}

/** Sustituye el contenido de cada [data-t] por su traducción. */
function traducirElementos(html, dic, faltan) {
  const re = /<([a-z0-9]+)\b([^>]*\bdata-t="([^"]+)"[^>]*)>/gi;
  let out = "", ultimo = 0, m;
  while ((m = re.exec(html))) {
    const [completo, tag, , clave] = m;
    const inicioContenido = m.index + completo.length;
    const cierre = finDeElemento(html, tag, inicioContenido);
    if (cierre === -1) continue;
    const valor = dic[clave];
    if (valor == null) { faltan.add(clave); continue; }
    out += html.slice(ultimo, inicioContenido) + valor;
    ultimo = cierre.ini;
    re.lastIndex = cierre.ini;
  }
  return out + html.slice(ultimo);
}

/** Sustituye los placeholder de los [data-tp]. */
function traducirPlaceholders(html, dic, faltan) {
  return html.replace(/<([a-z0-9]+)\b([^>]*\bdata-tp="([^"]+)"[^>]*)>/gi, (todo, tag, attrs, clave) => {
    const valor = dic[clave];
    if (valor == null) { faltan.add(clave); return todo; }
    if (!/\bplaceholder="/.test(attrs)) return todo;
    const nuevos = attrs.replace(/\bplaceholder="[^"]*"/, `placeholder="${valor.replace(/"/g, "&quot;")}"`);
    return `<${tag}${nuevos}>`;
  });
}

/**
 * Reescribe las rutas relativas.
 *
 * Las páginas en euskera cuelgan de /eu/, un nivel más abajo, así que cualquier
 * ruta relativa se rompería. Se pasan todas a absolutas: los recursos apuntan a
 * la raíz y los enlaces internos van a /eu/ si esa página está traducida, o a la
 * versión en castellano si no lo está.
 */
function absolutizarRutas(html, pagina) {
  // Se resuelve contra la URL de la página de origen: así "../assets/x.png"
  // desde zonas/ y "assets/x.png" desde la raíz acaban en el mismo sitio.
  const base = `${BASE}/${pagina}`;
  const resolver = (u) => {
    const url = new URL(u, base);
    const ruta = decodeURI(url.pathname).replace(/^\//, "");
    const destino = TRADUCIDAS.has(ruta) ? `/eu/${ruta}` : `/${ruta}`;
    return destino + url.search + url.hash;
  };
  return html.replace(/\b(href|src|srcset)="([^"]+)"/gi, (todo, attr, valor) => {
    if (/^(https?:|mailto:|tel:|data:|#|\/)/i.test(valor)) return todo;
    if (attr === "srcset") {
      const partes = valor.split(",").map((p) => {
        const [u, ...resto] = p.trim().split(/\s+/);
        return [resolver(u), ...resto].join(" ");
      });
      return `${attr}="${partes.join(", ")}"`;
    }
    return `${attr}="${resolver(valor)}"`;
  });
}

/* ------------------------------------------------------------ zonas (pares) */

const escaparRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Páginas principales: menú, pie y sus pares propios, solo en el cuerpo y
 *  solo si el fragmento ocupa el texto o el atributo entero (como en las zonas). */
function traducirMarco(html, pagina) {
  const pares = [...(PARES_PAGINAS[pagina] || []), ...(PARES_PAGINAS_EU[pagina] || []), ...MARCO_EU].sort((a, b) => b[0].length - a[0].length);
  const cab = html.indexOf("</head>");
  let body = html.slice(cab);
  for (const [es, eu] of pares) body = body.replace(new RegExp(`(?<=[>"])${escaparRe(es)}(?=[<"])`, "g"), eu);
  return html.slice(0, cab) + body;
}

/**
 * Sustituye cada fragmento en castellano por su traducción. Solo cuenta si
 * el fragmento ocupa un texto o un atributo entero (va entre > y <, o entre
 * comillas): así "Servicios" no se come el principio de "Servicios
 * profesionales" ni una palabra suelta dentro de otra frase.
 */
function traducirZona(html, pagina, errores) {
  const propios = ZONAS_EU[pagina].pares;
  // De más largo a más corto, para que las frases completas vayan antes que
  // las palabras sueltas que contienen.
  const pares = [...propios, ...COMUNES].sort((a, b) => b[0].length - a[0].length);
  const cab = html.indexOf("</head>");
  let head = html.slice(0, cab), body = html.slice(cab);

  const aplicar = (trozo, es, eu, enJson) => {
    const re = new RegExp(`(?<=[>"])${escaparRe(es)}(?=[<"])`, "g");
    let n = 0;
    // Dentro del JSON-LD unas comillas sin escapar romperían el bloque.
    const out = trozo.replace(re, () => { n++; return enJson ? eu.replace(/"/g, '\\"') : eu; });
    return [out, n];
  };

  for (const [es, eu] of pares) {
    // En la cabecera solo se toca el JSON-LD (el título y las meta van aparte).
    let n1 = 0;
    head = head.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (t, a, json, c) => {
      const [out, n] = aplicar(json, es, eu, true); n1 += n; return a + out + c;
    });
    const [nuevoBody, n2] = aplicar(body, es, eu, false);
    body = nuevoBody;
    // Los comunes pueden no salir en todas las zonas; los propios, sí.
    if (!(n1 + n2) && propios.some((p) => p[0] === es)) {
      errores.push(`${pagina}: ya no aparece «${es.slice(0, 70)}…» — ¿se editó en castellano? Actualiza euskera-zonas.mjs.`);
    }
  }

  // El JSON-LD apunta a la URL en castellano; aquí tiene que ser la propia.
  head = head.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (t, a, json, c) =>
    a + json.split(`${BASE}/${pagina}`).join(`${BASE}/eu/${pagina}`)
            .split(`"item":"${BASE}/"`).join(`"item":"${BASE}/eu/index.html"`) + c);

  return head + body;
}

/**
 * Red de seguridad: busca texto que haya quedado en castellano. Cada texto
 * visible, alt, aria-label y cadena del JSON-LD tiene que estar dentro de
 * alguna traducción conocida o ser solo nombres propios y cifras.
 */
function restosDeCastellano(html, dic, pagina, { grafo = false } = {}) {
  /* 7/12/2026 (auditoría D5-03): también las páginas principales (solo aviso, ver abajo), con sus pares.
     En ellas se mira además dentro de "@graph" del JSON-LD (grafo), que antes se saltaba. */
  const conocidos = [
    ...COMUNES.map((p) => p[1]),
    ...(ZONAS_EU[pagina]?.pares || []).map((p) => p[1]),
    ...MARCO_EU.map((p) => p[1]),
    ...(PARES_PAGINAS[pagina] || []).map((p) => p[1]),
    ...(PARES_PAGINAS_EU[pagina] || []).map((p) => p[1]),
    ...PARES_LD.map((p) => p[1]),
    ...SE_QUEDAN,
    ...[META[pagina]?.title, META[pagina]?.desc].filter(Boolean),
    ...Object.values(dic).filter((v) => typeof v === "string"),
  ].map((t) => t.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " "));
  const neutras = [...NEUTRAS].sort((a, b) => b.length - a.length);
  const esNeutro = (t) => {
    let r = t.replace(/\S+@\S+\.\w+/g, " ");
    for (const n of neutras) r = r.split(n).join(" ");
    return !/\p{L}{2,}/u.test(r);
  };
  const ok = (t) => {
    t = t.replace(/&rarr;/g, "→").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    if (!t || esNeutro(t)) return true;
    return conocidos.some((c) => c.includes(t));
  };

  const restos = new Set();
  const cab = html.indexOf("</head>");
  const body = html.slice(cab).replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/gi, "");
  for (const m of body.matchAll(/>([^<]+)</g)) if (!ok(m[1])) restos.add(m[1].trim());
  for (const m of body.matchAll(/\b(?:alt|aria-label|title)="([^"]*)"/g)) if (!ok(m[1])) restos.add(m[1]);
  for (const m of html.slice(0, cab).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    const recorrer = (o) => {
      if (typeof o === "string") { if (!/^(https?:|\+|\S+@\S+$)/.test(o) && !ok(o)) restos.add(o); }
      else if (o && typeof o === "object") {
        for (const [k, v] of Object.entries(o)) {
          if (grafo ? LD_SIN_TEXTO.has(k) : k.startsWith("@")) continue;
          recorrer(v);
        }
      }
    };
    recorrer(JSON.parse(m[1]));
  }
  return [...restos];
}

/** Cabecera: idioma, título, descripción, canónica y hreflang. */
function ajustarCabecera(html, pagina) {
  const meta = META[pagina] || ZONAS_EU[pagina];
  // Las palabras clave en castellano no pintan nada en la versión en euskera.
  html = html.replace(/[ \t]*<meta\s+name="keywords"[^>]*>\s*\n?/i, "");
  const urlEu = `${BASE}/eu/${pagina}`;
  const urlEs = `${BASE}/${pagina === "index.html" ? "" : pagina}`;

  html = html.replace(/<html\s+lang="[^"]*"/i, '<html lang="eu"');
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${meta.title}</title>`);
  html = html.replace(/(<meta\s+name="description"\s+content=")[^"]*(")/i, `$1${meta.desc}$2`);
  html = html.replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/i, `$1${meta.title}$2`);
  html = html.replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/i, `$1${meta.desc}$2`);
  // 24/10/2026: en /eu/index.html las de Twitter y el alt de la imagen seguían en castellano.
  html = html.replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/i, `$1${meta.title}$2`);
  html = html.replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/i, `$1${meta.desc}$2`);
  if (meta.imgAlt) {
    html = html.replace(/(<meta\s+property="og:image:alt"\s+content=")[^"]*(")/i, `$1${meta.imgAlt}$2`);
    html = html.replace(/(<meta\s+name="twitter:image:alt"\s+content=")[^"]*(")/i, `$1${meta.imgAlt}$2`);
  }
  html = html.replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/i, `$1${urlEu}$2`);
  html = html.replace(/(<meta\s+property="og:locale"\s+content=")[^"]*(")/i, `$1eu_ES$2`);
  html = html.replace(/<meta\s+property="og:locale:alternate"[^>]*>\s*/i, "");

  // La página de origen ya trae sus propias alternates: se quitan antes de
  // poner las de esta versión, o quedarían por duplicado y Google se lía.
  html = html.replace(/[ \t]*<link\s+rel="alternate"\s+hreflang="[^"]*"[^>]*>\s*\n?/gi, "");

  // Canónica propia + el par de idiomas. x-default manda al castellano.
  const señales =
    `<link rel="canonical" href="${urlEu}"/>\n` +
    `<link rel="alternate" hreflang="es" href="${urlEs}"/>\n` +
    `<link rel="alternate" hreflang="eu" href="${urlEu}"/>\n` +
    `<link rel="alternate" hreflang="x-default" href="${urlEs}"/>`;

  if (/<link\s+rel="canonical"[^>]*>/i.test(html)) {
    html = html.replace(/<link\s+rel="canonical"[^>]*>/i, señales);
  } else {
    html = html.replace(/<\/head>/i, señales + "\n</head>");
  }
  return html;
}

/**
 * JSON-LD de las páginas principales (29/10/2026, auditoría Claude SEO): venía
 * copiado del castellano, con la URL, el @id y inLanguage "es" de la otra página
 * y una FAQ en castellano. La página propia pasa a ser la de /eu/ con su título
 * y descripción, y la FAQ en castellano se quita (no coincide con lo que se ve).
 */
/* Claves del JSON-LD que no llevan texto para leer (direcciones, códigos, fechas…): ni se traducen ni se revisan. */
const LD_SIN_TEXTO = new Set([
  "@type", "@context", "@id", "url", "item", "image", "logo", "sameAs", "telephone", "email", "inLanguage",
  "priceCurrency", "price", "addressCountry", "postalCode", "openingHours", "contactType", "target", "unitCode",
  "unitText", "billingDuration", "alternateName", "knowsLanguage", "availableLanguage", "dateModified",
  "datePublished", "foundingDate", "priceValidUntil", "validFrom",
]);
const LD_EU = new Map(PARES_LD);
/** 7/12/2026 (auditoría D5-04): nombres de servicios, migas de pan y descripciones del JSON-LD, con PARES_LD
 *  (euskera-paginas.mjs). Solo cambia una cadena si es entera la de un par. */
function traducirLd(o) {
  if (Array.isArray(o)) return o.map((x) => (typeof x === "string" ? LD_EU.get(x) ?? x : traducirLd(x)));
  if (o && typeof o === "object") {
    for (const [k, v] of Object.entries(o)) {
      if (LD_SIN_TEXTO.has(k)) continue;
      o[k] = typeof v === "string" ? LD_EU.get(v) ?? v : traducirLd(v);
    }
  }
  return o;
}

function ldEuskera(html, pagina) {
  const meta = META[pagina];
  const urlEu = `${BASE}/eu/${pagina}`;
  const urlEs = `${BASE}/${pagina === "index.html" ? "" : pagina}`;
  return html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (todo, a, json, c) => {
    let j;
    try { j = JSON.parse(json); } catch { return todo; }
    const conGrafo = Array.isArray(j["@graph"]);
    let nodos = conGrafo ? j["@graph"] : [j];
    nodos = nodos.filter((n) => n["@type"] !== "FAQPage");
    for (const n of nodos) {
      const tipos = [].concat(n["@type"] || []);
      if (tipos.some((t) => /Page$/.test(t)) && n.url === urlEs) {
        n["@id"] = `${urlEu}#orria`;
        n.url = urlEu;
        n.inLanguage = "eu";
        if (meta?.title) n.name = meta.title;
        if (meta?.desc) n.description = meta.desc;
      } else if (n.url === urlEs && !String(n["@id"] || "").startsWith(`${BASE}/#`)) {
        n.url = urlEu;
      }
      if (n["@type"] === "BreadcrumbList") {
        for (const it of n.itemListElement || []) if (it.item === urlEs) it.item = urlEu;
      }
      traducirLd(n);
    }
    if (!nodos.length) return "";
    const salida = conGrafo ? { ...j, "@graph": nodos } : nodos[0];
    return `${a}\n${JSON.stringify(salida, null, 2)}\n${c}`;
  });
}

/**
 * Da la vuelta al selector de idioma.
 *
 * La página de origen ya viene con ES marcado como activo y EU como enlace
 * (lo deja herramientas/sitio/enlazar-euskera.mjs). Aquí es al revés: EU es la página en
 * la que estás y ES es a donde puedes ir.
 */
function enlazarSelectorIdioma(html, pagina) {
  const es = `/${pagina === "index.html" ? "" : pagina}`;
  return html
    // ES: de activo a enlace de salida.
    .replace(
      /<span class="lang-link is-active"[^>]*>ES<\/span>/gi,
      `<a class="lang-link" href="${es}" hreflang="es" lang="es" aria-label="Ver en castellano">ES</a>`
    )
    // EU: de enlace a activo.
    .replace(
      /<a class="lang-link"[^>]*>EU<\/a>/gi,
      `<span class="lang-link is-active" aria-current="true">EU</span>`
    )
    // Por si alguna página aún tuviera los botones originales.
    .replace(
      /<button\s+type="button"\s+data-lang="es"\s*>ES<\/button>/gi,
      `<a class="lang-link" href="${es}" hreflang="es" lang="es" aria-label="Ver en castellano">ES</a>`
    )
    .replace(
      /<button\s+type="button"\s+data-lang="eu"\s*>EU<\/button>/gi,
      `<span class="lang-link is-active" aria-current="true">EU</span>`
    );
}

/* ------------------------------------------------------------------------ main */

const dic = leerDiccionario();
const faltan = new Set();
const errores = [];
const avisos = [];
let escritas = 0;

if (!SOLO_COMPROBAR) fs.mkdirSync(path.join(SALIDA, "zonas"), { recursive: true });

for (const pagina of [...PAGINAS, ...ZONAS]) {
  const origen = path.join(RAIZ, pagina);
  const esZona = ZONAS.includes(pagina);
  if (!fs.existsSync(origen)) throw new Error(`No existe ${pagina}`);
  if (!META[pagina] && !esZona) throw new Error(`Falta el título en euskera de ${pagina}`);

  let html = fs.readFileSync(origen, "utf8");
  html = traducirElementos(html, dic, faltan);
  html = traducirPlaceholders(html, dic, faltan);
  if (esZona) html = traducirZona(html, pagina, errores);
  else html = traducirMarco(html, pagina);

  /* Fuera i18n.js: aquí sobra y además estorba. La página ya viene traducida en
     el HTML, y ese script reescribía document.documentElement.lang a "es" al
     cargar, deshaciendo justo la señal que le dice a Google en qué idioma está
     esta página. El idioma lo decide la URL, no el navegador. */
  html = html.replace(/[ \t]*<script[^>]*src="[^"]*i18n\.js[^"]*"[^>]*><\/script>\s*\n?/gi, "");
  html = absolutizarRutas(html, pagina);
  // 7/12/2026 (auditoría D5-12): en euskera, «IA» del menú y del pie lleva a la página de IA en euskera.
  html = html.replace(/href="\/ia-para-negocios-gipuzkoa\.html"(?=[^>]*data-t="(?:nav_ia|ft_ia)")/g, 'href="/adimen-artifiziala-negozioentzat-gipuzkoa.html"');
  html = ajustarCabecera(html, pagina);
  if (!esZona) html = ldEuskera(html, pagina);
  html = enlazarSelectorIdioma(html, pagina);

  // Sobre la página ya terminada: lo que se vaya a publicar es lo que se mira.
  if (esZona) {
    for (const r of restosDeCastellano(html, dic, pagina)) errores.push(`${pagina}: queda sin traducir «${r.slice(0, 80)}»`);
  } else {
    // 7/12/2026 (auditoría D5-03): en las principales solo avisa (no para el despliegue); las marcas sueltas no cuentan.
    const marca = /^[A-ZÁÉÍÓÚÑ0-9][\w.&'’-]*(?: [A-ZÁÉÍÓÚÑ0-9][\w.&'’-]*){0,2}(?: ·)?$|^[\w.-]+\.(?:com|eus|es)(?: ·)?$|^@\w+$/u;
    for (const r of restosDeCastellano(html, dic, pagina, { grafo: true })) if (!marca.test(r.trim())) avisos.push(`${pagina}: queda en castellano «${r.slice(0, 80)}»`);
  }

  // Aviso para quien abra el fichero generado.
  html = html.replace(
    /<head>/i,
    "<head>\n<!-- GENERADO por herramientas/sitio/generar-euskera.mjs — no editar a mano.\n     Se reescribe en cada despliegue desde la versión en castellano. -->"
  );

  if (!SOLO_COMPROBAR) fs.writeFileSync(path.join(SALIDA, pagina), html);
  escritas++;
}

if (avisos.length) {
  console.warn(`\n  Aviso: en las páginas principales en euskera queda texto en castellano (no para el despliegue):`);
  for (const a of avisos) console.warn("    " + a);
  console.warn("  Tradúcelo con auditoria-web/itzuli.cjs y añádelo a herramientas/sitio/euskera-paginas.mjs.\n");
}

if (errores.length) {
  console.error(`\n  ¡OJO! Las páginas de zona en euskera no están completas:`);
  for (const e of errores) console.error("    " + e);
  console.error("  Revisa herramientas/sitio/euskera-zonas.mjs.\n");
  process.exit(1);
}

if (faltan.size) {
  console.error(`\n  ¡OJO! ${faltan.size} claves sin traducción en euskera:`);
  console.error("    " + [...faltan].join(", "));
  console.error("  Esas partes se quedarían en castellano. Añádelas a assets/i18n.js.\n");
  process.exit(1);
}

console.log(SOLO_COMPROBAR ? `  comprobadas ${escritas} páginas, sin claves sueltas ✓` : `  páginas en euskera generadas: ${escritas} → web/eu/`);
