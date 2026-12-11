/* Tarjeta de visita digital con QR (vCard 3.0) · OI Studio
   Todo ocurre en el navegador: los datos no se envían, no se guardan y no van a la URL de la página.
   Lógica pura (testable con node) arriba; interfaz abajo. Necesita assets/qr-wa.js (OIQR40). */
(function (root) {
  'use strict';

  var LIM = { nombre: 60, apellidos: 60, negocio: 80, cargo: 80, direccion: 160, telefono: 30, email: 120, web: 160 };

  var TXT = {
    falta: 'Escribe al menos tu nombre o el de tu negocio.',
    sinDatos: 'Añade un teléfono, un correo, una web o una dirección para que haya algo que guardar.',
    tel: 'Escribe el teléfono con prefijo (+34 600 00 00 00) o, si es de España, con sus 9 cifras.',
    email: 'Ese correo no parece válido. Revisa que lleve la @ y el dominio.',
    web: 'Esa web no parece válida. Prueba con tunegocio.com o con https://tunegocio.com.',
    ok: 'Tarjeta lista. Escanea el QR con tu móvil antes de imprimir nada.',
    descargado: 'Fichero .vcf descargado.',
    denso: 'Con tantos datos el QR sale denso y cuesta leerlo en papel pequeño. Quita algún campo o imprímelo más grande.',
    qrLargo: 'Hay demasiado texto para un QR. Acorta algún campo.',
    descargaNo: 'No he podido crear la imagen en este navegador. Prueba con el SVG.'
  };

  /* ---------- lógica pura ---------- */

  // Texto de una sola línea: sin saltos ni tabuladores ni caracteres de control
  function linea(s, max) {
    var t = String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim();
    return max ? t.slice(0, max) : t;
  }

  // Escapado de valores de texto vCard (RFC 2426): \ ; , y saltos de línea
  function escapaVcard(s) {
    return String(s == null ? '' : s)
      .replace(/\\/g, '\\\\')
      .replace(/\r\n|\r|\n/g, '\\n')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,');
  }

  function bytesUtf8(cp) { return cp < 0x80 ? 1 : cp < 0x800 ? 2 : cp < 0x10000 ? 3 : 4; }

  // Plegado de líneas a 75 octetos UTF-8 sin partir caracteres; las continuaciones empiezan por un espacio
  function plegarLinea(l) {
    var salida = [], actual = '', octetos = 0, limite = 75, cp, ch, n;
    for (var i = 0; i < l.length; i += ch.length) {
      cp = l.codePointAt(i); ch = String.fromCodePoint(cp); n = bytesUtf8(cp);
      if (octetos + n > limite) { salida.push(actual); actual = ' '; octetos = 1; limite = 75; }
      actual += ch; octetos += n;
    }
    salida.push(actual);
    return salida.join('\r\n');
  }

  // Devuelve {ok:true, valor} (valor '' si estaba vacío) o {ok:false, error}
  function normalizaTelefono(t) {
    var s = linea(t, LIM.telefono);
    if (!s) return { ok: true, valor: '' };
    if (/[^\d\s\-().+]/.test(s)) return { ok: false, error: TXT.tel };
    var c = s.replace(/[\s\-().]/g, '');
    if (/^00/.test(c)) c = '+' + c.slice(2);
    if (c.charAt(0) === '+') {
      var d = c.slice(1);
      if (!/^[1-9]\d{7,14}$/.test(d)) return { ok: false, error: TXT.tel };
      if (d.indexOf('34') === 0 && !/^34[6789]\d{8}$/.test(d)) return { ok: false, error: TXT.tel };
      return { ok: true, valor: '+' + d };
    }
    if (/^[6789]\d{8}$/.test(c)) return { ok: true, valor: '+34' + c };
    return { ok: false, error: TXT.tel };
  }

  function normalizaEmail(e) {
    var s = linea(e, LIM.email);
    if (!s) return { ok: true, valor: '' };
    if (!/^[^\s@;,<>"]+@[^\s@;,<>"]+\.[^\s@;,<>".]{2,}$/.test(s)) return { ok: false, error: TXT.email };
    return { ok: true, valor: s };
  }

  function normalizaWeb(w) {
    var s = linea(w, LIM.web);
    if (!s) return { ok: true, valor: '' };
    var conEsquema = /^[a-z][a-z0-9+.\-]*:\/\//i.test(s) ? s : 'https://' + s;
    var u;
    try { u = new URL(conEsquema); } catch (e) { return { ok: false, error: TXT.web }; }
    if ((u.protocol !== 'http:' && u.protocol !== 'https:') || u.username || u.password) return { ok: false, error: TXT.web };
    if (!/^[^.]+(\.[^.]+)+$/.test(u.hostname) || /\.$/.test(u.hostname)) return { ok: false, error: TXT.web };
    return { ok: true, valor: conEsquema };
  }

  // datos: {nombre, apellidos, negocio, cargo, telefono, email, web, direccion}
  // Devuelve {ok, errores:{campo:msg}, limpio, aviso}
  function validaDatos(d) {
    d = d || {};
    var limpio = {
      nombre: linea(d.nombre, LIM.nombre), apellidos: linea(d.apellidos, LIM.apellidos),
      negocio: linea(d.negocio, LIM.negocio), cargo: linea(d.cargo, LIM.cargo),
      direccion: linea(d.direccion, LIM.direccion), telefono: '', email: '', web: ''
    };
    var errores = {};
    var t = normalizaTelefono(d.telefono); if (t.ok) limpio.telefono = t.valor; else errores.telefono = t.error;
    var e = normalizaEmail(d.email); if (e.ok) limpio.email = e.valor; else errores.email = e.error;
    var w = normalizaWeb(d.web); if (w.ok) limpio.web = w.valor; else errores.web = w.error;
    var hayNombre = !!(limpio.nombre || limpio.apellidos || limpio.negocio);
    var hayContacto = !!(limpio.telefono || limpio.email || limpio.web || limpio.direccion);
    var hayError = Object.keys(errores).length > 0;
    var aviso = '';
    if (!hayError && !hayNombre) aviso = TXT.falta;
    else if (!hayError && !hayContacto) aviso = TXT.sinDatos;
    return { ok: !hayError && hayNombre && hayContacto, errores: errores, limpio: limpio, aviso: aviso };
  }

  function nombreCompleto(l) {
    var p = [l.nombre, l.apellidos].filter(Boolean).join(' ');
    return p || l.negocio;
  }

  // vCard 3.0. opciones.plegar = true para el fichero (líneas de 75 octetos); el QR va sin plegar.
  function construyeVcard(l, opciones) {
    var plegar = !!(opciones && opciones.plegar);
    var persona = !!(l.nombre || l.apellidos);
    var f = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:' + escapaVcard(l.apellidos) + ';' + escapaVcard(l.nombre) + ';;;',
      'FN:' + escapaVcard(nombreCompleto(l))
    ];
    if (l.negocio) f.push('ORG:' + escapaVcard(l.negocio));
    if (l.cargo) f.push('TITLE:' + escapaVcard(l.cargo));
    if (l.telefono) f.push('TEL;TYPE=WORK,VOICE:' + escapaVcard(l.telefono));
    if (l.email) f.push('EMAIL;TYPE=INTERNET,WORK:' + escapaVcard(l.email));
    if (l.web) f.push('URL:' + escapaVcard(l.web));
    if (l.direccion) f.push('ADR;TYPE=WORK:;;' + escapaVcard(l.direccion) + ';;;;');
    if (!persona) f.push('X-ABShowAs:COMPANY');
    f.push('END:VCARD');
    if (plegar) f = f.map(plegarLinea);
    return f.join('\r\n') + '\r\n';
  }

  function slug(s) {
    var t = String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, '');
    return t || 'contacto';
  }

  var api = {
    escapaVcard: escapaVcard, plegarLinea: plegarLinea, normalizaTelefono: normalizaTelefono,
    normalizaEmail: normalizaEmail, normalizaWeb: normalizaWeb, validaDatos: validaDatos,
    construyeVcard: construyeVcard, nombreCompleto: nombreCompleto, slug: slug, linea: linea, LIM: LIM
  };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  root.OIVcard = api;

  /* ---------- interfaz ---------- */
  var doc = root.document;
  var $ = function (id) { return doc.getElementById(id); };
  var form = $('tv-form');
  if (!form || !root.OIQR40) return;

  var CAMPOS = ['nombre', 'apellidos', 'negocio', 'cargo', 'telefono', 'email', 'web', 'direccion'];
  var el = {}; CAMPOS.forEach(function (c) { el[c] = $('tv-' + c); });
  var salida = $('tv-salida'), vacio = $('tv-vacio'), elEstado = $('tv-estado'), aviso = $('tv-aviso');
  var elQr = $('tv-qr'), tarjeta = $('tv-tarjeta');
  var quieto = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var actual = null, svgActual = '', tocado = {};

  function estado(t) { elEstado.textContent = t; }

  function pintaError(c, msg) {
    var inp = el[c], err = $('tv-' + c + '-err');
    if (!err) return;
    inp.setAttribute('aria-invalid', msg ? 'true' : 'false');
    err.textContent = msg || '';
  }

  function texto(id, valor) {
    var n = $(id); if (!n) return;
    n.textContent = valor || ''; n.hidden = !valor;
  }

  function pintaTarjeta(l, svg) {
    texto('tv-t-nombre', nombreCompleto(l));
    texto('tv-t-cargo', l.cargo);
    texto('tv-t-negocio', l.negocio && (l.nombre || l.apellidos) ? l.negocio : '');
    texto('tv-t-tel', l.telefono);
    texto('tv-t-email', l.email);
    texto('tv-t-web', l.web.replace(/^https?:\/\//i, '').replace(/\/$/, ''));
    texto('tv-t-dir', l.direccion);
    $('tv-t-qr').innerHTML = svg;
    var s = $('tv-t-qr').firstChild; if (s) s.setAttribute('aria-hidden', 'true');
  }

  function render() {
    var r = validaDatos(CAMPOS.reduce(function (o, c) { o[c] = el[c].value; return o; }, {}));
    CAMPOS.forEach(function (c) {
      var hay = r.errores[c] && (tocado[c] || el[c].value.trim() !== '');
      pintaError(c, hay ? r.errores[c] : '');
    });
    if (!r.ok) {
      actual = null; svgActual = '';
      salida.hidden = true; vacio.hidden = false; aviso.hidden = true;
      return;
    }
    var vcQr = construyeVcard(r.limpio, { plegar: false });
    var qr;
    try { qr = root.OIQR40.encode(vcQr, 'M'); }
    catch (e1) {
      try { qr = root.OIQR40.encode(vcQr, 'L'); }
      catch (e2) { actual = null; svgActual = ''; salida.hidden = true; vacio.hidden = true; estado(TXT.qrLargo); return; }
    }
    svgActual = root.OIQR40.toSvg(qr, { border: 4 });
    actual = { limpio: r.limpio, qr: qr, vcf: construyeVcard(r.limpio, { plegar: true }), base: slug(nombreCompleto(r.limpio)) };
    elQr.innerHTML = svgActual;
    var s = elQr.firstChild;
    s.setAttribute('role', 'img'); s.setAttribute('aria-label', 'Código QR con tu contacto: al escanearlo se guarda en el móvil');
    aviso.hidden = qr.version <= 10; aviso.textContent = qr.version <= 10 ? '' : TXT.denso;
    pintaTarjeta(r.limpio, svgActual);
    salida.hidden = false; vacio.hidden = true;
  }

  function baja(blob, nombre) {
    var url = URL.createObjectURL(blob), a = doc.createElement('a');
    a.href = url; a.download = nombre; doc.body.appendChild(a); a.click(); doc.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    CAMPOS.forEach(function (c) { tocado[c] = true; });
    render();
    if (actual) { estado(TXT.ok); if (!quieto) salida.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
    else { var r = validaDatos(CAMPOS.reduce(function (o, c) { o[c] = el[c].value; return o; }, {})); estado(r.aviso || ''); }
  });
  CAMPOS.forEach(function (c) {
    el[c].addEventListener('input', function () { estado(''); render(); });
    el[c].addEventListener('blur', function () { tocado[c] = true; render(); });
  });

  $('tv-vcf').addEventListener('click', function () {
    if (!actual) return;
    baja(new Blob([actual.vcf], { type: 'text/vcard;charset=utf-8' }), 'tarjeta-' + actual.base + '.vcf');
    estado(TXT.descargado);
  });
  $('tv-svg').addEventListener('click', function () {
    if (actual) baja(new Blob([svgActual], { type: 'image/svg+xml' }), 'qr-tarjeta-' + actual.base + '.svg');
  });
  $('tv-png').addEventListener('click', function () {
    if (!actual) return;
    root.OIQR40.toPng(actual.qr, { px: 1024, border: 4 }, function (blob) {
      if (blob) baja(blob, 'qr-tarjeta-' + actual.base + '.png'); else estado(TXT.descargaNo);
    });
  });
  $('tv-imprimir').addEventListener('click', function () { if (actual) root.print(); });

  // Título: entrada palabra a palabra (sin movimiento si el sistema lo pide)
  var h1 = doc.querySelector('.art-hero h1');
  if (h1 && !quieto) {
    var i = 0;
    var trocear = function (n) {
      Array.prototype.slice.call(n.childNodes).forEach(function (hijo) {
        if (hijo.nodeType === 3) {
          var f = doc.createDocumentFragment();
          hijo.textContent.split(/(\s+)/).forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { f.appendChild(doc.createTextNode(p)); return; }
            var s = doc.createElement('span'); s.className = 'tv-p'; s.style.setProperty('--i', i++); s.textContent = p; f.appendChild(s);
          });
          n.replaceChild(f, hijo);
        } else if (hijo.nodeType === 1) trocear(hijo);
      });
    };
    trocear(h1);
  }

  render();
})(typeof window !== 'undefined' ? window : this);
