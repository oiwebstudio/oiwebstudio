/* Generador de enlace y QR para reseñas de Google (OI Studio, 11/12/2026).
   Todo se hace en este navegador: no hay peticiones, no se guarda nada y el enlace no sale de la página.
   La lógica de validación (analizar) se puede probar con node: require('./resenas-qr.js').analizar(texto). */
(function (raiz) {
  'use strict';

  var HOSTS_DIRECTOS = ['g.page', 'g.co', 'search.google.com', 'maps.app.goo.gl', 'goo.gl'];
  var HOSTS_GOOGLE = ['www.google.com', 'google.com', 'www.google.es', 'google.es', 'maps.google.com'];
  var ID_LUGAR = /^(ChIJ|GhIJ)[A-Za-z0-9_-]{10,}$/;

  /* Devuelve {url, aviso?} si el enlace sirve, o {error} si no. */
  function analizar(entrada) {
    var t = String(entrada || '').trim();
    if (!t) return { error: 'vacio' };
    if (/\s/.test(t)) return { error: 'espacios' };
    if (ID_LUGAR.test(t)) return { url: 'https://search.google.com/local/writereview?placeid=' + t, id: true };
    if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(t)) t = 'https://' + t;
    var u;
    try { u = new URL(t); } catch (e) { return { error: 'formato' }; }
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return { error: 'formato' };
    var h = u.hostname.toLowerCase();
    var ruta = u.pathname;
    var directo = HOSTS_DIRECTOS.indexOf(h) !== -1;
    var google = HOSTS_GOOGLE.indexOf(h) !== -1 && /^\/(maps|local|search)/.test(ruta);
    if (!directo && !google) return { error: 'no-google' };
    u.protocol = 'https:';
    var url = u.toString();
    var aviso = null;
    if (h === 'g.page' && !/\/review\/?$/i.test(ruta)) aviso = 'g-page';
    else if (h === 'search.google.com' && !/writereview/i.test(ruta)) aviso = 'ruta';
    else if (h === 'search.google.com' && !/[?&]placeid=/i.test(u.search)) aviso = 'ruta';
    else if (google) aviso = 'ruta';
    return { url: url, aviso: aviso };
  }

  function slug(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'negocio';
  }

  if (typeof module !== 'undefined' && module.exports) { module.exports = { analizar: analizar, slug: slug }; return; }

  var doc = raiz.document;
  var forma = doc.getElementById('rq-form');
  if (!forma || !raiz.OIQR) return;

  var reduce = raiz.matchMedia && raiz.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (id) { return doc.getElementById(id); };
  var entrada = $('rq-enlace'), nombre = $('rq-nombre'), frase = $('rq-frase'), estado = $('rq-estado');
  var resultado = $('rq-resultado'), rejilla = $('rq-grid');
  var tarjeta = { nombre: $('rq-c-nombre'), frase: $('rq-c-frase'), qr: $('rq-c-qr'), scan: $('rq-c-scan') };
  var gracias = $('rq-gracias');
  var textos = {
    es: { frase: forma.getAttribute('data-frase-es'), scan: forma.getAttribute('data-scan-es') },
    eu: { frase: forma.getAttribute('data-frase-eu'), scan: forma.getAttribute('data-scan-eu') }
  };
  var mensajes = {
    vacio: 'Pega el enlace de «Pedir reseñas» de tu ficha de Google o su Place ID.',
    espacios: 'El enlace no puede llevar espacios. Cópialo entero desde tu ficha.',
    formato: 'Eso no parece un enlace. Debe empezar por https:// o ser un Place ID (empieza por ChIJ).',
    'no-google': 'Ese enlace no es de Google. Tiene que venir de tu ficha: g.page/…, search.google.com/… o maps.app.goo.gl/…',
    largo: 'El enlace es demasiado largo para este generador. Usa el que te da la ficha («Pedir reseñas»), que es mucho más corto.'
  };
  var avisos = {
    'g-page': 'Ojo: este enlace de g.page no acaba en /review, así que puede abrir tu ficha en vez del formulario de reseña. Pruébalo con el móvil antes de imprimir.',
    ruta: 'Ojo: este enlace no parece el del formulario de reseña. Pruébalo con el móvil antes de imprimir; si abre tu ficha en lugar de pedir la reseña, usa el botón «Pedir reseñas» de tu ficha.'
  };
  var actual = null, fraseEditada = false;

  function idioma() { var r = forma.querySelector('input[name="idioma"]:checked'); return r ? r.value : 'es'; }
  function decir(texto, clase) { estado.textContent = texto || ''; estado.className = 'rq-estado' + (clase ? ' ' + clase : ''); }

  frase.addEventListener('input', function () { fraseEditada = true; if (actual) pintarTarjeta(); });
  nombre.addEventListener('input', function () { if (actual) pintarTarjeta(); });
  Array.prototype.forEach.call(forma.querySelectorAll('input[name="idioma"]'), function (r) {
    r.addEventListener('change', function () {
      if (!fraseEditada) frase.value = textos[idioma()].frase;
      if (actual) pintarTarjeta();
    });
  });
  frase.value = textos.es.frase;

  function pintarTarjeta() {
    tarjeta.nombre.textContent = nombre.value.trim();
    tarjeta.nombre.hidden = !nombre.value.trim();
    tarjeta.frase.textContent = frase.value.trim();
    tarjeta.scan.textContent = textos[idioma()].scan;
  }

  function evento(formato) {
    if (typeof raiz.gtag === 'function') raiz.gtag('event', 'descargar_qr', { herramienta: 'qr_resenas_google', formato: formato });
  }
  function mostrarGracias() { gracias.hidden = false; }

  function bajar(blob, nom) {
    var a = doc.createElement('a');
    var u = raiz.URL.createObjectURL(blob);
    a.href = u; a.download = nom; a.rel = 'noopener';
    doc.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { raiz.URL.revokeObjectURL(u); }, 4000);
  }
  function nombreFichero(ext) { return 'qr-resenas-google-' + slug(nombre.value) + '.' + ext; }

  forma.addEventListener('submit', function (e) {
    e.preventDefault();
    gracias.hidden = true;
    var r = analizar(entrada.value);
    if (r.error) {
      entrada.setAttribute('aria-invalid', 'true');
      decir(mensajes[r.error], 'es-error');
      entrada.focus();
      return;
    }
    var qr;
    try { qr = raiz.OIQR.crear(r.url); } catch (err) {
      entrada.setAttribute('aria-invalid', 'true'); decir(mensajes.largo, 'es-error'); entrada.focus(); return;
    }
    entrada.removeAttribute('aria-invalid');
    actual = { url: r.url, qr: qr };
    tarjeta.qr.innerHTML = raiz.OIQR.svg(qr, { margen: 4 });
    tarjeta.qr.firstChild.removeAttribute('width'); tarjeta.qr.firstChild.removeAttribute('height');
    pintarTarjeta();
    resultado.hidden = false;
    rejilla.classList.add('tiene-qr');
    decir(r.aviso ? avisos[r.aviso] : (r.id ? 'Listo. He montado el enlace de reseña con tu Place ID.' : 'Listo. Escanéalo con tu móvil para comprobar que abre el formulario de reseña.'), r.aviso ? 'es-aviso' : '');
    resultado.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
  });

  $('rq-png').addEventListener('click', function () {
    if (!actual) return;
    var c = doc.createElement('canvas');
    raiz.OIQR.dibujar(actual.qr, c, 1200, { margen: 4 });
    c.toBlob(function (b) { if (b) { bajar(b, nombreFichero('png')); evento('png'); mostrarGracias(); } }, 'image/png');
  });
  $('rq-svg').addEventListener('click', function () {
    if (!actual) return;
    bajar(new Blob([raiz.OIQR.svg(actual.qr, { margen: 4 })], { type: 'image/svg+xml' }), nombreFichero('svg'));
    evento('svg'); mostrarGracias();
  });
  $('rq-imprimir').addEventListener('click', function () {
    if (!actual) return;
    evento('imprimir'); mostrarGracias(); raiz.print();
  });
  $('rq-copiar').addEventListener('click', function () {
    if (!actual) return;
    var ok = function () { decir('Enlace copiado. Es el mismo que lleva el QR.', ''); };
    var viejo = function () {
      var t = doc.createElement('textarea'); t.value = actual.url; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      doc.body.appendChild(t); t.select();
      try { doc.execCommand('copy') ? ok() : decir('No he podido copiarlo. Selecciónalo a mano: ' + actual.url, 'es-aviso'); } catch (x) { decir('No he podido copiarlo. Selecciónalo a mano: ' + actual.url, 'es-aviso'); }
      t.remove();
    };
    if (raiz.navigator.clipboard && raiz.isSecureContext) raiz.navigator.clipboard.writeText(actual.url).then(ok, viejo); else viejo();
  });

  // Título: entrada palabra a palabra (sin movimiento si el sistema lo pide)
  var h1 = doc.querySelector('.art-hero h1');
  if (h1 && !reduce) {
    var i = 0;
    var trocear = function (n) {
      Array.prototype.slice.call(n.childNodes).forEach(function (hijo) {
        if (hijo.nodeType === 3) {
          var f = doc.createDocumentFragment();
          hijo.textContent.split(/(\s+)/).forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { f.appendChild(doc.createTextNode(p)); return; }
            var s = doc.createElement('span'); s.className = 'rq-p'; s.style.setProperty('--i', i++); s.textContent = p; f.appendChild(s);
          });
          n.replaceChild(f, hijo);
        } else if (hijo.nodeType === 1) trocear(hijo);
      });
    };
    trocear(h1);
  }
})(typeof window !== 'undefined' ? window : this);
