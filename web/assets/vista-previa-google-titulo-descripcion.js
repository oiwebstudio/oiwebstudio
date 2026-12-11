/* Vista previa de tu web en Google: título y descripción · OI Studio
   Todo ocurre en el navegador: lo que escribes no se envía, no se guarda y no va a la URL de la página.
   Lógica pura (testable con node) arriba; interfaz abajo. */
(function (root) {
  'use strict';

  /* Medidas de referencia APROXIMADAS (Google no las publica ni son fijas).
     Fuente de los resultados: Arial; título 20 px y descripción 14 px. */
  var LIM = {
    ordenador: { tituloW: 600, tituloL: 1, descW: 600, descL: 2 },
    movil: { tituloW: 340, tituloL: 2, descW: 340, descL: 3 }
  };
  var F_TIT = 20, F_DESC = 14;
  var MAX_TIT = 200, MAX_DESC = 400;

  /* Anchos de Arial en milésimas de em (los mismos que usa Liberation Sans o Arimo) */
  var AW = {
    ' ': 278, '!': 278, '"': 355, '#': 556, '$': 556, '%': 889, '&': 667, "'": 191, '(': 333, ')': 333, '*': 389, '+': 584,
    ',': 278, '-': 333, '.': 278, '/': 278, ':': 278, ';': 278, '<': 584, '=': 584, '>': 584, '?': 556, '@': 1015,
    '[': 278, '\\': 278, ']': 278, '^': 469, '_': 556, '`': 333, '{': 334, '|': 260, '}': 334, '~': 584,
    'a': 556, 'b': 556, 'c': 500, 'd': 556, 'e': 556, 'f': 278, 'g': 556, 'h': 556, 'i': 222, 'j': 222, 'k': 500, 'l': 222, 'm': 833,
    'n': 556, 'o': 556, 'p': 556, 'q': 556, 'r': 333, 's': 500, 't': 278, 'u': 556, 'v': 500, 'w': 722, 'x': 500, 'y': 500, 'z': 500,
    'A': 667, 'B': 667, 'C': 722, 'D': 722, 'E': 667, 'F': 611, 'G': 778, 'H': 722, 'I': 278, 'J': 500, 'K': 667, 'L': 556, 'M': 833,
    'N': 722, 'O': 778, 'P': 667, 'Q': 778, 'R': 722, 'S': 667, 'T': 611, 'U': 722, 'V': 667, 'W': 944, 'X': 667, 'Y': 667, 'Z': 611,
    '·': 278, '–': 556, '—': 1000, '€': 556, '¿': 611, '¡': 333, '…': 1000, '«': 556, '»': 556, '’': 222, '“': 333, '”': 333, 'º': 365, 'ª': 370
  };
  for (var d = 0; d <= 9; d++) AW[String(d)] = 556;

  function baseLetra(ch) {
    var b = ch.normalize ? ch.normalize('NFD').charAt(0) : ch;
    return b || ch;
  }

  // Anchura en px con la tabla de Arial (sirve en node y si el navegador no tiene Arial)
  function medidaTabla(texto, px) {
    var t = String(texto), total = 0, ch, w;
    for (var i = 0; i < t.length; i++) {
      ch = t.charAt(i);
      w = AW[ch];
      if (w === undefined) w = AW[baseLetra(ch)];
      if (w === undefined) w = t.charCodeAt(i) > 0x2e80 ? 1000 : 556;
      total += w;
    }
    return total * px / 1000;
  }

  function normaliza(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();
  }

  function limpia(s) {
    return String(s || '').replace(/\s+/g, ' ').trim();
  }

  /* Reparte el texto en líneas de como mucho `ancho` px; si no cabe en `maxLineas`, corta con «…»
     Devuelve {lineas:[…], cortado:bool, resto:'texto que se perdería'} */
  function reparte(texto, px, ancho, maxLineas, mide) {
    var palabras = limpia(texto).split(' ').filter(Boolean);
    var lineas = [], actual = '', i = 0, p, prueba;
    if (!palabras.length) return { lineas: [], cortado: false, resto: '' };
    while (i < palabras.length) {
      p = palabras[i];
      prueba = actual ? actual + ' ' + p : p;
      if (mide(prueba, px) <= ancho) { actual = prueba; i++; continue; }
      if (actual) { lineas.push(actual); actual = ''; if (lineas.length === maxLineas) break; continue; }
      // palabra más ancha que la línea: se parte por letras
      var trozo = '';
      for (var k = 0; k < p.length; k++) {
        if (mide(trozo + p.charAt(k), px) > ancho && trozo) break;
        trozo += p.charAt(k);
      }
      lineas.push(trozo);
      palabras[i] = p.slice(trozo.length);
      if (!palabras[i]) i++;
      if (lineas.length === maxLineas) break;
    }
    if (actual && lineas.length < maxLineas) lineas.push(actual);
    var cortado = i < palabras.length && lineas.length === maxLineas;
    var resto = '';
    if (cortado) {
      var ult = lineas[lineas.length - 1], quitadas = [];
      while (ult && mide(ult + '…', px) > ancho) {
        var sp = ult.lastIndexOf(' ');
        if (sp < 0) { quitadas.unshift(ult.slice(-1)); ult = ult.slice(0, -1); }
        else { quitadas.unshift(ult.slice(sp + 1)); ult = ult.slice(0, sp); }
      }
      lineas[lineas.length - 1] = ult.replace(/[\s,;:.\-–—|·]+$/, '') + '…';
      resto = quitadas.concat(palabras.slice(i)).join(' ');
    }
    return { lineas: lineas, cortado: cortado, resto: resto };
  }

  function etiquetaEstado(pct, cortado, vacio, minimo) {
    if (vacio) return 'vacio';
    if (cortado) return 'corta';
    if (pct >= 90) return 'justo';
    if (pct < minimo) return 'poco';
    return 'bien';
  }

  /* Un campo (título o descripción) en un dispositivo.
     pct = ancho medido de todo el texto en una línea / (líneas permitidas × ancho de línea) */
  function analizaCampo(texto, px, ancho, lineas, minimo, mide) {
    var t = limpia(texto);
    var total = t ? mide(t, px) : 0;
    var limite = ancho * lineas;
    var r = reparte(t, px, ancho, lineas, mide);
    var pct = limite ? Math.round(total / limite * 100) : 0;
    return {
      ancho: Math.round(total), limite: limite, pct: pct, lineas: r.lineas, cortado: r.cortado, resto: r.resto,
      estado: etiquetaEstado(pct, r.cortado, !t, minimo)
    };
  }

  function analiza(titulo, descripcion, mide) {
    mide = mide || medidaTabla;
    var out = {};
    Object.keys(LIM).forEach(function (k) {
      var L = LIM[k];
      out[k] = {
        titulo: analizaCampo(titulo, F_TIT, L.tituloW, L.tituloL, 45, mide),
        desc: analizaCampo(descripcion, F_DESC, L.descW, L.descL, 35, mide)
      };
    });
    return out;
  }

  /* Interpreta la URL que escribe la persona. {ok, https, host, sitio, segs, mostrar, params} o {ok:false, vacio?, error} */
  function interpretaUrl(entrada) {
    var s = String(entrada || '').trim();
    if (!s) return { ok: false, vacio: true, error: '' };
    if (/\s/.test(s)) return { ok: false, error: 'La dirección no puede llevar espacios.' };
    if (/^[a-z][a-z0-9+.\-]*:/i.test(s) && !/^https?:\/\//i.test(s)) return { ok: false, error: 'Usa una dirección que empiece por https:// o escribe solo el dominio.' };
    var con = /^https?:\/\//i.test(s) ? s : 'https://' + s;
    var u;
    try { u = new URL(con); } catch (e) { return { ok: false, error: 'No reconozco esa dirección. Prueba con algo como https://www.minegocio.com/servicio.' }; }
    var host = u.hostname.toLowerCase();
    if (host.indexOf('.') < 1 || /\.$/.test(host)) return { ok: false, error: 'Falta el dominio completo, por ejemplo minegocio.com.' };
    var segs = u.pathname.split('/').filter(Boolean).map(function (x) { try { return decodeURIComponent(x); } catch (e) { return x; } });
    var https = u.protocol === 'https:';
    return {
      ok: true, https: https, host: host, sitio: host.replace(/^www\./, ''), segs: segs, params: !!u.search,
      mostrar: (https ? 'https://' : 'http://') + host + segs.map(function (x) { return ' › ' + x; }).join('')
    };
  }

  function contiene(texto, palabra) {
    var p = normaliza(palabra);
    return p !== '' && normaliza(texto).indexOf(p) !== -1;
  }

  function mayusculas(t) {
    var letras = String(t).replace(/[^A-Za-zÀ-ÿ]/g, '');
    if (letras.length < 8) return false;
    var may = letras.replace(/[^A-ZÀ-Þ]/g, '').length;
    return may / letras.length > 0.6;
  }

  /* Consejos que salen solo de lo que ha escrito la persona. [{tipo:'ok'|'aviso'|'idea', texto}] */
  function consejos(datos, res, url) {
    var c = [], t = limpia(datos.titulo), d = limpia(datos.descripcion);
    var pueblo = limpia(datos.pueblo), servicio = limpia(datos.servicio);
    if (!t) return c;
    if (servicio) c.push(contiene(t, servicio) ? { tipo: 'ok', texto: 'El servicio («' + servicio + '») aparece en el título.' } : { tipo: 'aviso', texto: 'El servicio («' + servicio + '») no aparece en el título. Es lo primero que busca quien te necesita: ponlo al principio.' });
    if (pueblo) c.push(contiene(t, pueblo) ? { tipo: 'ok', texto: 'El pueblo («' + pueblo + '») aparece en el título.' } : { tipo: 'aviso', texto: 'El pueblo («' + pueblo + '») no aparece en el título. En un negocio local, servicio y pueblo juntos dicen dónde y para qué.' });
    if (d && servicio && !contiene(d, servicio) && !contiene(t, servicio)) c.push({ tipo: 'idea', texto: 'Ni el título ni la descripción nombran el servicio. Una de las dos tiene que decir qué haces.' });
    if (d && pueblo && !contiene(d, pueblo) && !contiene(t, pueblo)) c.push({ tipo: 'idea', texto: 'Ni el título ni la descripción nombran el pueblo.' });
    if (!servicio && !pueblo) c.push({ tipo: 'idea', texto: 'Escribe tu servicio y tu pueblo en las casillas de abajo y te digo si salen en el título.' });
    if (mayusculas(t)) c.push({ tipo: 'aviso', texto: 'El título está casi todo en mayúsculas: ocupa más ancho y cuesta más leerlo en la lista de resultados.' });
    if (/[!¡]{1,}/.test(t)) c.push({ tipo: 'aviso', texto: 'Evita las exclamaciones en el título: en una lista de resultados restan seriedad.' });
    var pal = normaliza(t).replace(/[^a-z0-9ñ ]/g, ' ').split(' ').filter(function (x) { return x.length > 3; });
    var vistas = {}, rep = null;
    pal.forEach(function (x) { if (vistas[x] && !rep) rep = x; vistas[x] = true; });
    if (rep) c.push({ tipo: 'aviso', texto: 'Repites «' + rep + '» en el título. Usa ese espacio para otra palabra que te describa.' });
    if (d && normaliza(d) === normaliza(t)) c.push({ tipo: 'aviso', texto: 'La descripción es igual que el título. Aprovéchala para añadir algo que el título no dice.' });
    if (res) {
      if (res.ordenador.titulo.cortado) c.push({ tipo: 'aviso', texto: 'En ordenador el título se corta y se perdería: «' + res.ordenador.titulo.resto + '». Lo importante, al principio.' });
      else if (res.movil.titulo.cortado) c.push({ tipo: 'aviso', texto: 'En móvil el título se corta y se perdería: «' + res.movil.titulo.resto + '».' });
      if (d && (res.ordenador.desc.cortado || res.movil.desc.cortado)) c.push({ tipo: 'aviso', texto: 'La descripción se corta en alguno de los dos dispositivos. Pon lo más importante en la primera frase.' });
      if (!d) c.push({ tipo: 'idea', texto: 'Sin descripción, Google elegirá un trozo de tu página. Escribir la tuya te deja contar por qué elegirte.' });
      else if (res.ordenador.desc.estado === 'poco') c.push({ tipo: 'idea', texto: 'La descripción es corta: tienes sitio para añadir horario, zona o cómo pedir cita.' });
      if (res.ordenador.titulo.estado === 'poco') c.push({ tipo: 'idea', texto: 'El título deja mucho hueco libre: puedes sumar el pueblo o una palabra que diga qué te distingue.' });
    }
    if (url && url.ok) {
      if (!url.https) c.push({ tipo: 'aviso', texto: 'La dirección empieza por http, sin https. Tu web debería abrirse con https.' });
      if (url.params) c.push({ tipo: 'idea', texto: 'La dirección lleva parámetros (?…). Para la página que quieres posicionar, mejor una dirección limpia.' });
      if (url.segs.length > 3) c.push({ tipo: 'idea', texto: 'La dirección tiene muchos niveles. Cuanto más corta, más clara.' });
    }
    return c;
  }

  function etiquetasHtml(titulo, descripcion) {
    var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
    var t = limpia(titulo), d = limpia(descripcion);
    return '<title>' + esc(t) + '</title>' + (d ? '\n<meta name="description" content="' + esc(d) + '">' : '');
  }

  var api = {
    LIM: LIM, MAX_TIT: MAX_TIT, MAX_DESC: MAX_DESC, medidaTabla: medidaTabla, reparte: reparte, analiza: analiza,
    interpretaUrl: interpretaUrl, consejos: consejos, etiquetasHtml: etiquetasHtml, normaliza: normaliza
  };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  root.OIVistaGoogle = api;

  /* ---------- interfaz ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var form = $('vp-form');
  if (!form) return;

  var elT = $('vp-titulo'), elU = $('vp-url'), elD = $('vp-desc'), elP = $('vp-pueblo'), elS = $('vp-servicio');
  var cuentaT = $('vp-cuenta-t'), cuentaD = $('vp-cuenta-d'), errU = $('vp-url-err');
  var estado = $('vp-estado'), cajaCons = $('vp-consejos'), codigo = $('vp-codigo');
  var quieto = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Medida: canvas con Arial si el navegador la tiene; si no, la tabla de Arial
  var mide = medidaTabla, usaCanvas = false;
  try {
    var cv = document.createElement('canvas'), cx = cv.getContext('2d');
    if (cx && cx.measureText) {
      var fam = 'Arial, "Liberation Sans", Arimo, Helvetica, sans-serif';
      var prueba = 'Hamburgefonstiv, taller en Tolosa';
      cx.font = '100px ' + fam;
      var a = cx.measureText(prueba).width, b = medidaTabla(prueba, 100);
      if (a > 0 && Math.abs(a - b) / b < 0.03) {
        usaCanvas = true;
        mide = function (t, px) { cx.font = px + 'px ' + fam; return cx.measureText(t).width; };
      }
    }
  } catch (e) { /* se queda la tabla */ }
  var elMetodo = $('vp-metodo');
  if (elMetodo) elMetodo.textContent = usaCanvas ? 'Mido con el lienzo del navegador (canvas) y la fuente Arial.' : 'Tu navegador no tiene Arial: uso las medidas de Arial de una tabla.';

  var TXT_ESTADO = { vacio: 'sin texto', bien: 'cabe', justo: 'cabe, pero justo', corta: 'se corta', poco: 'queda corto' };

  function el(tag, cls, texto) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (texto != null) n.textContent = texto;
    return n;
  }

  function lineasEn(contenedor, lineas) {
    lineas.forEach(function (l) { contenedor.appendChild(el('span', 'vp-l', l)); });
  }

  function medidor(nombre, campo, lim) {
    var box = el('div', 'vp-med');
    var fila = el('p', 'vp-med__txt');
    fila.appendChild(el('strong', null, nombre + ': '));
    fila.appendChild(document.createTextNode(campo.estado === 'vacio' ? 'sin texto' : '≈ ' + campo.ancho + ' px de ' + lim + ' (' + campo.pct + ' %) · ' + TXT_ESTADO[campo.estado]));
    var barra = el('div', 'vp-barra');
    barra.setAttribute('aria-hidden', 'true');
    var rel = el('i', 'vp-barra__rel vp-e-' + campo.estado);
    rel.style.width = Math.min(100, campo.pct) + '%';
    barra.appendChild(rel);
    box.appendChild(fila); box.appendChild(barra);
    return box;
  }

  function tarjeta(modo, r, url, datos) {
    var L = LIM[modo];
    var cont = el('div', 'vp-fijo vp-' + modo);
    var card = el('div', 'vp-serp');
    var cab = el('div', 'vp-serp__cab');
    var host = url.ok ? url.sitio : 'minegocio.com';
    cab.appendChild(el('span', 'vp-fav', host.charAt(0).toUpperCase()));
    var sitio = el('span', 'vp-sitio');
    sitio.appendChild(el('span', 'vp-sitio__n', host));
    sitio.appendChild(el('span', 'vp-sitio__u', url.ok ? url.mostrar : 'https://minegocio.com'));
    cab.appendChild(sitio);
    card.appendChild(cab);
    var h = el('p', 'vp-serp__t');
    if (r.titulo.lineas.length) lineasEn(h, r.titulo.lineas); else h.appendChild(el('span', 'vp-l vp-vacio', 'Tu título aparecerá aquí'));
    card.appendChild(h);
    var p = el('p', 'vp-serp__d');
    if (r.desc.lineas.length) lineasEn(p, r.desc.lineas); else p.appendChild(el('span', 'vp-l vp-vacio', datos.descripcion ? '' : 'Sin descripción: Google elegirá un trozo de tu página'));
    card.appendChild(p);
    cont.appendChild(card);
    return cont;
  }

  function dibuja(modo, r, url, datos) {
    var cuerpo = $('vp-' + modo);
    cuerpo.textContent = '';
    var marco = el('div', 'vp-marco');
    marco.tabIndex = 0;
    marco.setAttribute('role', 'group');
    marco.setAttribute('aria-label', 'Vista previa en ' + (modo === 'movil' ? 'móvil' : 'ordenador'));
    var fijo = tarjeta(modo, r, url, datos);
    marco.appendChild(fijo);
    cuerpo.appendChild(marco);
    var L = LIM[modo];
    cuerpo.appendChild(medidor('Título', r.titulo, L.tituloL * L.tituloW));
    cuerpo.appendChild(medidor('Descripción', r.desc, L.descL * L.descW));
    if (r.titulo.cortado) cuerpo.appendChild(el('p', 'vp-resto', 'Del título se perdería: «' + r.titulo.resto + '»'));
    if (r.desc.cortado) cuerpo.appendChild(el('p', 'vp-resto', 'De la descripción se perdería: «' + r.desc.resto + '»'));
    ajusta(marco, fijo);
  }

  // En pantallas estrechas el móvil se reduce; el ordenador se desliza dentro de su marco
  function ajusta(marco, fijo) {
    fijo.style.transform = ''; marco.style.height = '';
    if (!fijo.classList.contains('vp-movil')) return;
    var disp = marco.clientWidth, real = fijo.offsetWidth;
    if (disp && real > disp) {
      var e = disp / real;
      fijo.style.transform = 'scale(' + e.toFixed(3) + ')';
      marco.style.height = Math.ceil(fijo.offsetHeight * e) + 'px';
    }
  }

  function resumen(res, datos) {
    if (!limpia(datos.titulo) && !limpia(datos.descripcion)) return '';
    var o = res.ordenador, m = res.movil;
    function f(c) { return c.estado === 'vacio' ? 'sin texto' : TXT_ESTADO[c.estado]; }
    return 'Ordenador: título ' + f(o.titulo) + ', descripción ' + f(o.desc) + '. Móvil: título ' + f(m.titulo) + ', descripción ' + f(m.desc) + '.';
  }

  var temporizador = null;
  function render() {
    var datos = { titulo: elT.value, descripcion: elD.value, pueblo: elP.value, servicio: elS.value };
    cuentaT.textContent = limpia(elT.value).length + ' caracteres';
    cuentaD.textContent = limpia(elD.value).length + ' caracteres';
    var url = interpretaUrl(elU.value);
    elU.setAttribute('aria-invalid', url.ok || url.vacio ? 'false' : 'true');
    errU.textContent = url.ok || url.vacio ? '' : url.error;
    var res = analiza(datos.titulo, datos.descripcion, mide);
    dibuja('ordenador', res.ordenador, url, datos);
    dibuja('movil', res.movil, url, datos);
    codigo.value = limpia(datos.titulo) ? etiquetasHtml(datos.titulo, datos.descripcion) : '';
    // consejos
    cajaCons.textContent = '';
    var lista = consejos(datos, res, url);
    if (!lista.length) cajaCons.appendChild(el('li', 'vp-c vp-c--idea', 'Escribe un título para recibir consejos.'));
    lista.forEach(function (c) { cajaCons.appendChild(el('li', 'vp-c vp-c--' + c.tipo, c.texto)); });
    // aviso hablado, con pausa para no leer cada letra
    clearTimeout(temporizador);
    temporizador = setTimeout(function () { estado.textContent = resumen(res, datos); }, 700);
  }

  function copia(texto, ok) {
    function viejo() {
      var t = document.createElement('textarea');
      t.value = texto; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      var hecho = false;
      try { hecho = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(t);
      estado.textContent = hecho ? ok : 'No he podido copiar solo: selecciona el código y cópialo a mano.';
    }
    if (navigator.clipboard && root.isSecureContext) navigator.clipboard.writeText(texto).then(function () { estado.textContent = ok; }, viejo);
    else viejo();
  }

  var EJEMPLOS = {
    taller: { titulo: 'Taller mecánico en Tolosa | Reparación y revisión de coches', url: 'https://www.ejemplo-taller.com/', desc: 'Taller mecánico en Tolosa: mantenimiento, frenos, neumáticos y preparación para la ITV. Pide cita por teléfono o por WhatsApp y te damos el presupuesto antes de empezar.', pueblo: 'Tolosa', servicio: 'taller mecánico' },
    peluqueria: { titulo: 'Peluquería en Hernani · Corte, color y peinados | Ejemplo', url: 'https://www.ejemplo-peluqueria.com/servicios', desc: 'Peluquería en Hernani con cita online. Corte, color, mechas y peinados para eventos. Abrimos de martes a sábado.', pueblo: 'Hernani', servicio: 'peluquería' },
    largo: { titulo: 'Reformas integrales de cocinas y baños en toda Gipuzkoa con presupuesto sin compromiso y las mejores calidades', url: 'ejemplo-reformas.com/reformas/cocinas-y-banos/presupuesto', desc: 'Somos una empresa de reformas con muchos años de experiencia en el sector que ofrece un servicio integral de reformas de cocinas, baños y viviendas completas, con trato cercano, plazos de entrega claros y garantía en todos los trabajos que realizamos para nuestros clientes en cualquier zona.', pueblo: 'Gipuzkoa', servicio: 'reformas' }
  };

  function rellena(ej) {
    elT.value = ej.titulo; elU.value = ej.url; elD.value = ej.desc; elP.value = ej.pueblo; elS.value = ej.servicio;
    render();
    elT.focus();
  }

  document.querySelectorAll('[data-ejemplo]').forEach(function (b) {
    b.addEventListener('click', function () {
      rellena(EJEMPLOS[b.getAttribute('data-ejemplo')]);
      document.querySelectorAll('[data-ejemplo]').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
    });
  });
  $('vp-borrar').addEventListener('click', function () {
    form.reset(); render(); estado.textContent = 'Campos vaciados.'; elT.focus();
    document.querySelectorAll('[data-ejemplo]').forEach(function (o) { o.setAttribute('aria-pressed', 'false'); });
  });
  $('vp-copiar').addEventListener('click', function () { if (codigo.value) copia(codigo.value, 'Código copiado.'); else estado.textContent = 'Escribe primero un título.'; });
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  [elT, elU, elD, elP, elS].forEach(function (x) { x.addEventListener('input', render); });
  var espera;
  root.addEventListener('resize', function () {
    clearTimeout(espera);
    espera = setTimeout(function () {
      document.querySelectorAll('.vp-marco').forEach(function (m) { ajusta(m, m.firstChild); });
    }, 120);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(render);

  /* Animación del titular: palabra a palabra (en reposo si el sistema pide menos movimiento) */
  var h1 = document.querySelector('.art-hero h1');
  if (h1 && !quieto) {
    var n = 0;
    (function envuelve(nodo) {
      Array.prototype.slice.call(nodo.childNodes).forEach(function (hijo) {
        if (hijo.nodeType === 3) {
          var frag = document.createDocumentFragment();
          hijo.nodeValue.split(/(\s+)/).forEach(function (parte) {
            if (!parte) return;
            if (/^\s+$/.test(parte)) { frag.appendChild(document.createTextNode(parte)); return; }
            var s = document.createElement('span');
            s.className = 'vp-p'; s.style.setProperty('--i', n++); s.textContent = parte;
            frag.appendChild(s);
          });
          nodo.replaceChild(frag, hijo);
        } else if (hijo.nodeType === 1) envuelve(hijo);
      });
    })(h1);
  }

  render();
})(typeof window !== 'undefined' ? window : this);
