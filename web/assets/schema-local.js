/* Generador de datos estructurados (JSON-LD) para negocio local · OI Studio
   Todo se calcula en el navegador: no se guarda ni se envía nada. */
(function (root) {
  'use strict';

  var TIPOS = {
    restaurante: { schema: 'Restaurant', etiqueta: 'restaurante' },
    taller: { schema: 'AutoRepair', etiqueta: 'taller' },
    peluqueria: { schema: 'HairSalon', etiqueta: 'peluquería' },
    clinica: { schema: 'MedicalClinic', etiqueta: 'clínica' },
    tienda: { schema: 'Store', etiqueta: 'tienda' },
    alojamiento: { schema: 'LodgingBusiness', etiqueta: 'alojamiento' },
    otro: { schema: 'LocalBusiness', etiqueta: 'negocio' }
  };
  var DIAS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  var DIAS_ES = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];

  function aMin(h) {
    var m = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(h || '');
    return m ? (+m[1]) * 60 + (+m[2]) : -1;
  }
  function hora(h) { var m = aMin(h); return (m < 600 ? '0' : '') + Math.floor(m / 60) + ':' + ('0' + (m % 60)).slice(-2); }
  function limpio(s) { return (s == null ? '' : String(s)).replace(/\s+/g, ' ').trim(); }

  /* Teléfono: +34 + 9 cifras (6, 7, 8 o 9 al principio) o formato internacional +XXXXXXXX */
  function normalizaTelefono(t) {
    var s = limpio(t).replace(/[\s.\-()]/g, '');
    if (!s) return '';
    if (/^(\+34|0034)?[6789]\d{8}$/.test(s)) return '+34' + s.replace(/^(\+34|0034)/, '');
    if (/^\+\d{8,15}$/.test(s)) return s;
    return null;
  }
  function urlValida(u) {
    return /^https?:\/\/[^\s/$.?#][^\s]*\.[^\s]{2,}$/i.test(u);
  }
  function arreglaUrl(u) {
    u = limpio(u);
    if (u && !/^[a-z][a-z0-9+.-]*:\/\//i.test(u)) u = 'https://' + u;
    return u;
  }

  /* datos: {tipo,nombre,calle,cp,ciudad,provincia,telefono,web,redes,descripcion,
             dias:[{abierto,tramos:[[abre,cierra],…]}×7], faq:[{p,r}], conFaq} */
  function validar(d) {
    var e = [], av = [];
    if (!limpio(d.nombre)) e.push('Falta el nombre del negocio.');
    if (!limpio(d.calle)) e.push('Falta la dirección (calle y número).');
    if (!/^\d{5}$/.test(limpio(d.cp))) e.push('El código postal debe tener 5 cifras.');
    if (!limpio(d.ciudad)) e.push('Falta la localidad.');
    if (!limpio(d.telefono)) e.push('Falta el teléfono.');
    else if (normalizaTelefono(d.telefono) === null) e.push('El teléfono no tiene un formato válido (por ejemplo 943 00 00 00 o +34 611 00 00 00).');
    var web = arreglaUrl(d.web);
    if (!web) av.push('Sin web no podrás enlazar la ficha con tu página; el campo url es muy recomendable.');
    else if (!urlValida(web)) e.push('La web no parece una dirección válida (por ejemplo https://minegocio.com).');
    limpio(d.redes).length && String(d.redes).split(/\n+/).forEach(function (l, i) {
      l = arreglaUrl(l); if (l && !urlValida(l)) e.push('La red social de la línea ' + (i + 1) + ' no parece una dirección válida.');
    });
    var algunDia = false;
    (d.dias || []).forEach(function (dia, i) {
      if (!dia || !dia.abierto) return;
      algunDia = true;
      var ts = [];
      (dia.tramos || []).forEach(function (t, j) {
        var a = aMin(t[0]), c = aMin(t[1]);
        if (a < 0 || c < 0) { e.push('Horario del ' + DIAS_ES[i] + ', tramo ' + (j + 1) + ': pon la hora de apertura y la de cierre.'); return; }
        if (c === 0) c = 1440;
        if (c <= a) { e.push('Horario del ' + DIAS_ES[i] + ', tramo ' + (j + 1) + ': el cierre tiene que ser después de la apertura (si cierras de madrugada, usa 00:00).'); return; }
        ts.push([a, c, j + 1]);
      });
      if (!(dia.tramos || []).length) e.push('El ' + DIAS_ES[i] + ' está abierto pero no tiene ningún tramo.');
      ts.sort(function (x, y) { return x[0] - y[0]; });
      for (var k = 1; k < ts.length; k++) if (ts[k][0] < ts[k - 1][1]) { e.push('Horario del ' + DIAS_ES[i] + ': los tramos se solapan.'); break; }
    });
    if (!algunDia) av.push('No has marcado ningún día abierto: el código saldrá sin horario. Lo normal es publicarlo.');
    if (d.conFaq) {
      var buenas = (d.faq || []).filter(function (f) { return limpio(f.p) && limpio(f.r); });
      var medias = (d.faq || []).filter(function (f) { return !!limpio(f.p) !== !!limpio(f.r); });
      if (medias.length) e.push('Hay preguntas frecuentes a medias: rellena pregunta y respuesta, o vacía las dos.');
      if (!buenas.length && !medias.length) e.push('Has activado las preguntas frecuentes pero están vacías.');
    }
    return { errores: e, avisos: av };
  }

  function horarios(dias) {
    var grupos = {}, orden = [];
    (dias || []).forEach(function (dia, i) {
      if (!dia || !dia.abierto) return;
      var tr = (dia.tramos || []).filter(function (t) { return aMin(t[0]) >= 0 && aMin(t[1]) >= 0; })
        .map(function (t) { return [hora(t[0]), aMin(t[1]) === 0 ? '00:00' : hora(t[1])]; })
        .sort(function (x, y) { return aMin(x[0]) - aMin(y[0]); });
      /* Un grupo por cada tramo; los días con los mismos tramos se juntan en un solo bloque */
      var clave = JSON.stringify(tr);
      if (!grupos[clave]) { grupos[clave] = { tramos: tr, dias: [] }; orden.push(clave); }
      grupos[clave].dias.push(DIAS[i]);
    });
    var out = [];
    orden.forEach(function (k) {
      grupos[k].tramos.forEach(function (t) {
        out.push({ '@type': 'OpeningHoursSpecification', dayOfWeek: grupos[k].dias.slice(), opens: t[0], closes: t[1] });
      });
    });
    return out;
  }

  function construir(d) {
    var tipo = TIPOS[d.tipo] || TIPOS.otro;
    var o = { '@type': tipo.schema, name: limpio(d.nombre) };
    if (limpio(d.descripcion)) o.description = limpio(d.descripcion);
    var web = arreglaUrl(d.web); if (web) o.url = web;
    var tel = normalizaTelefono(d.telefono); if (tel) o.telephone = tel;
    var dir = { '@type': 'PostalAddress' };
    if (limpio(d.calle)) dir.streetAddress = limpio(d.calle);
    if (limpio(d.cp)) dir.postalCode = limpio(d.cp);
    if (limpio(d.ciudad)) dir.addressLocality = limpio(d.ciudad);
    if (limpio(d.provincia)) dir.addressRegion = limpio(d.provincia);
    dir.addressCountry = 'ES';
    o.address = dir;
    var h = horarios(d.dias); if (h.length) o.openingHoursSpecification = h;
    var redes = String(d.redes || '').split(/\n+/).map(arreglaUrl).filter(Boolean); if (redes.length) o.sameAs = redes;
    var faq = null;
    if (d.conFaq) {
      var q = (d.faq || []).filter(function (f) { return limpio(f.p) && limpio(f.r); }).map(function (f) {
        return { '@type': 'Question', name: limpio(f.p), acceptedAnswer: { '@type': 'Answer', text: limpio(f.r) } };
      });
      if (q.length) faq = { '@type': 'FAQPage', mainEntity: q };
    }
    var raiz = faq ? { '@context': 'https://schema.org', '@graph': [o, faq] } : Object.assign({ '@context': 'https://schema.org' }, o);
    return raiz;
  }

  function aBloque(obj) {
    /* «<» escapado: así ningún texto del usuario puede cerrar el <script> */
    var json = JSON.stringify(obj, null, 2).replace(/</g, '\\u003c');
    return '<script type="application/ld+json">\n' + json + '\n</' + 'script>';
  }

  function generar(d) {
    var v = validar(d);
    return { errores: v.errores, avisos: v.avisos, bloque: aBloque(construir(d)), tipo: (TIPOS[d.tipo] || TIPOS.otro) };
  }

  var API = { generar: generar, validar: validar, construir: construir, aBloque: aBloque, normalizaTelefono: normalizaTelefono, TIPOS: TIPOS, DIAS_ES: DIAS_ES };
  if (typeof module !== 'undefined' && module.exports) { module.exports = API; return; }
  root.OISchemaLocal = API;

  /* ---------- Interfaz ---------- */
  var doc = root.document;
  if (!doc) return;
  var form = doc.getElementById('sl-form');
  if (!form) return;

  var $ = function (id) { return doc.getElementById(id); };
  var filas = $('sl-dias');
  var MAX_TRAMOS = 3;

  function filaDia(i) {
    var cab = DIAS_ES[i].charAt(0).toUpperCase() + DIAS_ES[i].slice(1);
    var li = doc.createElement('div');
    li.className = 'sl-dia';
    li.setAttribute('data-i', i);
    li.innerHTML =
      '<label class="sl-dia__chk"><input type="checkbox" class="sl-abierto"' + (i < 5 ? ' checked' : '') + '/> <span>' + cab + '</span></label>' +
      '<div class="sl-dia__tramos"></div>' +
      '<button type="button" class="sl-mini sl-mas" aria-label="Añadir un tramo el ' + DIAS_ES[i] + '">+ tramo</button>' +
      '<span class="sl-cerrado">Cerrado</span>';
    var cont = li.querySelector('.sl-dia__tramos');
    addTramo(cont, i, i < 5 ? ['09:00', '18:00'] : ['10:00', '14:00']);
    return li;
  }
  function addTramo(cont, i, v) {
    var n = cont.children.length + 1;
    var t = doc.createElement('div');
    t.className = 'sl-tramo';
    t.innerHTML =
      '<input type="time" class="sl-a" value="' + v[0] + '" aria-label="Abre, ' + DIAS_ES[i] + ', tramo ' + n + '"/>' +
      '<span aria-hidden="true">–</span>' +
      '<input type="time" class="sl-c" value="' + v[1] + '" aria-label="Cierra, ' + DIAS_ES[i] + ', tramo ' + n + '"/>' +
      (n > 1 ? '<button type="button" class="sl-mini sl-quita" aria-label="Quitar el tramo ' + n + ' del ' + DIAS_ES[i] + '">Quitar</button>' : '');
    cont.appendChild(t);
  }
  for (var i = 0; i < 7; i++) filas.appendChild(filaDia(i));

  function estadoDia(li) {
    var ab = li.querySelector('.sl-abierto').checked;
    li.classList.toggle('sl-dia--cerrado', !ab);
    li.querySelector('.sl-mas').hidden = !ab || li.querySelectorAll('.sl-tramo').length >= MAX_TRAMOS;
  }
  Array.prototype.forEach.call(filas.children, estadoDia);

  filas.addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b) return;
    var li = b.closest('.sl-dia'), cont = li.querySelector('.sl-dia__tramos'), idx = +li.getAttribute('data-i');
    if (b.classList.contains('sl-mas')) {
      var ult = cont.lastElementChild.querySelector('.sl-c').value || '18:00';
      addTramo(cont, idx, [ult, ult]);
      cont.lastElementChild.querySelector('.sl-a').focus();
    } else if (b.classList.contains('sl-quita')) {
      b.parentNode.remove();
      Array.prototype.forEach.call(cont.children, function (t, k) {
        t.querySelector('.sl-a').setAttribute('aria-label', 'Abre, ' + DIAS_ES[idx] + ', tramo ' + (k + 1));
        t.querySelector('.sl-c').setAttribute('aria-label', 'Cierra, ' + DIAS_ES[idx] + ', tramo ' + (k + 1));
      });
      li.querySelector('.sl-abierto').focus();
    }
    estadoDia(li); pintar();
  });
  filas.addEventListener('change', function (ev) {
    if (ev.target.classList.contains('sl-abierto')) estadoDia(ev.target.closest('.sl-dia'));
  });

  /* Copiar el lunes a lunes–viernes */
  $('sl-copiar').addEventListener('click', function () {
    var lun = filas.children[0], tr = Array.prototype.map.call(lun.querySelectorAll('.sl-tramo'), function (t) { return [t.querySelector('.sl-a').value, t.querySelector('.sl-c').value]; });
    for (var k = 1; k < 5; k++) {
      var li = filas.children[k], cont = li.querySelector('.sl-dia__tramos');
      cont.innerHTML = '';
      tr.forEach(function (v) { addTramo(cont, k, v); });
      li.querySelector('.sl-abierto').checked = lun.querySelector('.sl-abierto').checked;
      estadoDia(li);
    }
    pintar();
  });

  var chkFaq = $('sl-con-faq'), cajaFaq = $('sl-faq');
  chkFaq.addEventListener('change', function () { cajaFaq.hidden = !chkFaq.checked; pintar(); });

  function leer() {
    var dias = Array.prototype.map.call(filas.children, function (li) {
      return {
        abierto: li.querySelector('.sl-abierto').checked,
        tramos: Array.prototype.map.call(li.querySelectorAll('.sl-tramo'), function (t) { return [t.querySelector('.sl-a').value, t.querySelector('.sl-c').value]; })
      };
    });
    var faq = [1, 2, 3].map(function (n) { return { p: $('sl-fp' + n).value, r: $('sl-fr' + n).value }; });
    return {
      tipo: $('sl-tipo').value, nombre: $('sl-nombre').value, calle: $('sl-calle').value, cp: $('sl-cp').value,
      ciudad: $('sl-ciudad').value, provincia: $('sl-prov').value, telefono: $('sl-tel').value, web: $('sl-web').value,
      redes: $('sl-redes').value, descripcion: $('sl-desc').value, dias: dias, faq: faq, conFaq: chkFaq.checked
    };
  }

  var salida = $('sl-salida'), lista = $('sl-avisos'), btn = $('sl-copiar-bloque'), estado = $('sl-copiado'), wa = $('sl-wa'), tipoTxt = $('sl-tipo-txt');
  var temporizador;
  function pintar() {
    clearTimeout(temporizador);
    temporizador = setTimeout(pintarYa, 120);
  }
  function pintarYa() {
    var d = leer(), r = generar(d);
    salida.textContent = r.bloque;
    lista.innerHTML = '';
    r.errores.forEach(function (t) { var li = doc.createElement('li'); li.className = 'sl-err'; li.textContent = t; lista.appendChild(li); });
    r.avisos.forEach(function (t) { var li = doc.createElement('li'); li.className = 'sl-av'; li.textContent = t; lista.appendChild(li); });
    if (!r.errores.length && !r.avisos.length) { var ok = doc.createElement('li'); ok.className = 'sl-ok'; ok.textContent = 'Todo en orden. Antes de pegarlo, comprueba que coincide con lo que se ve en tu web y en tu ficha de Google.'; lista.appendChild(ok); }
    btn.disabled = r.errores.length > 0;
    salida.classList.toggle('sl-salida--pend', r.errores.length > 0);
    tipoTxt.textContent = r.tipo.schema;
    wa.href = 'https://wa.me/34611497409?text=' + encodeURIComponent('Hola, he usado el generador de datos estructurados para mi ' + r.tipo.etiqueta + ' y quiero que me lo revises o lo pongas en mi web.');
  }
  form.addEventListener('input', pintar);
  form.addEventListener('change', pintar);
  form.addEventListener('submit', function (e) { e.preventDefault(); });

  function copiar(texto) {
    if (root.navigator && root.navigator.clipboard && root.isSecureContext) return root.navigator.clipboard.writeText(texto);
    return new Promise(function (ok, ko) {
      var ta = doc.createElement('textarea'); ta.value = texto; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-9999px;top:0';
      doc.body.appendChild(ta); ta.select();
      try { doc.execCommand('copy') ? ok() : ko(); } catch (x) { ko(x); } finally { ta.remove(); }
    });
  }
  btn.addEventListener('click', function () {
    pintarYa();
    if (btn.disabled) return;
    copiar(salida.textContent).then(function () { estado.textContent = 'Copiado. Ya puedes pegarlo.'; }, function () {
      var rng = doc.createRange(); rng.selectNodeContents(salida); var s = root.getSelection(); s.removeAllRanges(); s.addRange(rng);
      estado.textContent = 'No he podido copiarlo solo: está seleccionado, pulsa Ctrl+C.';
    });
    setTimeout(function () { estado.textContent = ''; }, 4000);
  });
  $('sl-ejemplo').addEventListener('click', function () {
    var ej = [
      ['¿Dónde estáis?', 'Estamos en la dirección que figura en esta página.'],
      ['¿Hace falta reservar o pedir cita?', 'Puedes llamar por teléfono o escribirnos por WhatsApp.'],
      ['¿Cuál es vuestro horario?', 'El que aparece en esta página; si cambia por festivos lo avisamos aquí.']
    ];
    ej.forEach(function (x, k) { $('sl-fp' + (k + 1)).value = x[0]; $('sl-fr' + (k + 1)).value = x[1]; });
    pintar();
  });
  pintarYa();
})(typeof window !== 'undefined' ? window : globalThis);
