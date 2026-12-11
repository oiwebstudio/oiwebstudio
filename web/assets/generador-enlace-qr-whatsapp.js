/* Generador de enlace y QR de WhatsApp con mensaje · OI Studio
   Todo ocurre en el navegador: el número y el mensaje no se envían, no se guardan y no van a la URL de la página.
   Lógica pura (testable con node) arriba; interfaz abajo. Necesita assets/qr-wa.js (OIQR40). */
(function (root) {
  'use strict';

  var MAX_MENSAJE = 400;

  var TXT = {
    sinPrefijo: 'Escribe el prefijo del país, por ejemplo +34.',
    prefijoMal: 'El prefijo no es válido: son de 1 a 3 cifras y no empieza por 0 (España es +34).',
    sinNumero: 'Escribe el número de WhatsApp.',
    numeroRaro: 'El número solo puede llevar cifras, espacios o guiones.',
    esp: 'Un móvil o fijo de España tiene 9 cifras y empieza por 6, 7, 8 o 9.',
    largo: 'Con el prefijo, el número debe tener entre 8 y 15 cifras.',
    ok: 'Enlace listo. Pruébalo antes de imprimir nada.',
    copiado: 'Enlace copiado.',
    copiadoCodigo: 'Código copiado.',
    noCopia: 'No he podido copiar solo: selecciona el enlace y cópialo a mano.',
    qrLargo: 'El mensaje es demasiado largo para un QR. Acórtalo.',
    qrDenso: 'Con tanto texto el QR sale muy denso y cuesta leerlo de lejos. Acorta el mensaje para que sea más fácil de escanear.',
    esperando: 'Escribe tu número para crear el enlace y el QR.',
    descargaNo: 'No he podido crear la imagen en este navegador. Prueba con el SVG.'
  };

  /* ---------- lógica pura ---------- */

  function limpiaPrefijo(p) {
    return String(p || '').replace(/\D/g, '').replace(/^0+/, '');
  }

  // Devuelve {ok:true, digits} o {ok:false, campo:'prefijo'|'numero', error}
  function numeroWhatsapp(prefijo, numero) {
    var n = String(numero || '').trim();
    var p = limpiaPrefijo(prefijo);
    if (!n) return { ok: false, campo: 'numero', error: TXT.sinNumero };
    if (/[^\d\s\-().+]/.test(n)) return { ok: false, campo: 'numero', error: TXT.numeroRaro };
    var compacto = n.replace(/[\s\-().]/g, '');
    // Si lo escribe entero en formato internacional (+34… o 0034…), manda eso
    if (/^(\+|00)/.test(compacto)) {
      var d = compacto.replace(/^(\+|00)/, '');
      if (/\D/.test(d) || !d) return { ok: false, campo: 'numero', error: TXT.numeroRaro };
      return validaTotal(d);
    }
    if (/\D/.test(compacto)) return { ok: false, campo: 'numero', error: TXT.numeroRaro };
    if (!p) return { ok: false, campo: 'prefijo', error: TXT.sinPrefijo };
    if (p.length > 3) return { ok: false, campo: 'prefijo', error: TXT.prefijoMal };
    return validaTotal(p + compacto.replace(/^0+/, ''));
  }

  function validaTotal(digits) {
    if (!digits || digits.charAt(0) === '0') return { ok: false, campo: 'prefijo', error: TXT.prefijoMal };
    if (digits.indexOf('34') === 0 && !/^34[6789]\d{8}$/.test(digits)) return { ok: false, campo: 'numero', error: TXT.esp };
    if (digits.length < 8 || digits.length > 15) return { ok: false, campo: 'numero', error: TXT.largo };
    return { ok: true, digits: digits };
  }

  function construyeEnlace(digits, mensaje) {
    var m = String(mensaje || '').replace(/\r\n?/g, '\n').trim().slice(0, MAX_MENSAJE);
    return 'https://wa.me/' + digits + (m ? '?text=' + encodeURIComponent(m) : '');
  }

  function fragmentoHtml(enlace, texto) {
    var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
    return '<a href="' + esc(enlace) + '" target="_blank" rel="noopener">' + esc(texto || 'Escríbenos por WhatsApp') + '</a>';
  }

  var api = { numeroWhatsapp: numeroWhatsapp, construyeEnlace: construyeEnlace, fragmentoHtml: fragmentoHtml, MAX_MENSAJE: MAX_MENSAJE };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  root.OIWaLink = api;

  /* ---------- interfaz ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var form = $('wa-form');
  if (!form || !root.OIQR40) return;

  var elPref = $('wa-pref'), elNum = $('wa-num'), elMsg = $('wa-msg'), elCuenta = $('wa-cuenta');
  var errPref = $('wa-pref-err'), errNum = $('wa-num-err');
  var salida = $('wa-salida'), vacio = $('wa-vacio'), elLink = $('wa-link'), elQr = $('wa-qr');
  var elEstado = $('wa-estado'), aviso = $('wa-aviso'), btnProbar = $('wa-probar');
  var elCodigo = $('wa-codigo'), cajaWeb = $('wa-caja-web');
  var quieto = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var actual = null, svgActual = '', tocado = false;

  function estado(t) { elEstado.textContent = t; }

  function error(campo, el, errEl, msg) {
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    errEl.textContent = msg || '';
  }

  function render() {
    elCuenta.textContent = elMsg.value.length + ' / ' + MAX_MENSAJE;
    var r = numeroWhatsapp(elPref.value, elNum.value);
    var mostrar = tocado || elNum.value.trim() !== '';
    error('prefijo', elPref, errPref, mostrar && !r.ok && r.campo === 'prefijo' ? r.error : '');
    error('numero', elNum, errNum, mostrar && !r.ok && r.campo === 'numero' && elNum.value.trim() !== '' ? r.error : '');
    if (!r.ok) {
      actual = null; svgActual = '';
      salida.hidden = true; vacio.hidden = false; cajaWeb.hidden = true;
      btnProbar.setAttribute('aria-disabled', 'true'); btnProbar.removeAttribute('href');
      estado('');
      return;
    }
    var enlace = construyeEnlace(r.digits, elMsg.value);
    var qr;
    try { qr = root.OIQR40.encode(enlace, 'M'); }
    catch (e) {
      try { qr = root.OIQR40.encode(enlace, 'L'); }
      catch (e2) {
        actual = null; svgActual = '';
        salida.hidden = true; vacio.hidden = true; cajaWeb.hidden = true;
        btnProbar.setAttribute('aria-disabled', 'true'); btnProbar.removeAttribute('href');
        estado(TXT.qrLargo);
        return;
      }
    }
    actual = { enlace: enlace, qr: qr };
    svgActual = root.OIQR40.toSvg(qr, { border: 4 });
    elLink.value = enlace;
    elQr.innerHTML = svgActual;
    var s = elQr.firstChild;
    s.setAttribute('role', 'img'); s.setAttribute('aria-label', 'Código QR de tu enlace de WhatsApp');
    aviso.hidden = qr.version <= 10; aviso.textContent = qr.version <= 10 ? '' : TXT.qrDenso;
    btnProbar.setAttribute('href', enlace); btnProbar.removeAttribute('aria-disabled');
    elCodigo.value = fragmentoHtml(enlace, 'Escríbenos por WhatsApp');
    cajaWeb.hidden = false;
    salida.hidden = false; vacio.hidden = true;
  }

  function copia(texto, ok) {
    function viejo() {
      var t = document.createElement('textarea');
      t.value = texto; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      var hecho = false;
      try { hecho = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(t);
      estado(hecho ? ok : TXT.noCopia);
    }
    if (navigator.clipboard && root.isSecureContext) navigator.clipboard.writeText(texto).then(function () { estado(ok); }, viejo);
    else viejo();
  }

  function baja(blob, nombre) {
    var url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = nombre; document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); tocado = true; render(); if (actual) { estado(TXT.ok); if (!quieto) salida.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } });
  [elPref, elNum, elMsg].forEach(function (el) { el.addEventListener('input', render); });
  elNum.addEventListener('blur', function () { tocado = true; render(); });

  $('wa-copiar').addEventListener('click', function () { if (actual) copia(actual.enlace, TXT.copiado); });
  $('wa-copiar-codigo').addEventListener('click', function () { if (actual) copia(elCodigo.value, TXT.copiadoCodigo); });
  elLink.addEventListener('focus', function () { elLink.select(); });
  btnProbar.addEventListener('click', function (e) { if (!actual) e.preventDefault(); });
  $('wa-svg').addEventListener('click', function () {
    if (actual) baja(new Blob([svgActual], { type: 'image/svg+xml' }), 'qr-whatsapp.svg');
  });
  $('wa-png').addEventListener('click', function () {
    if (!actual) return;
    root.OIQR40.toPng(actual.qr, { px: 1024, border: 4 }, function (blob) { if (blob) baja(blob, 'qr-whatsapp.png'); else estado(TXT.descargaNo); });
  });

  document.querySelectorAll('[data-plantilla]').forEach(function (b) {
    b.addEventListener('click', function () {
      elMsg.value = b.getAttribute('data-plantilla');
      document.querySelectorAll('[data-plantilla]').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      render();
      elMsg.focus();
    });
  });
  elMsg.addEventListener('input', function () {
    document.querySelectorAll('[data-plantilla]').forEach(function (o) { o.setAttribute('aria-pressed', 'false'); });
  });

  render();
})(typeof window !== 'undefined' ? window : this);
