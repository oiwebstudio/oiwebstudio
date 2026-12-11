/* Calculadora de horas y dinero que ahorras automatizando · OI Studio
   Todo ocurre en el navegador: no se envía ni se guarda nada, ni va a la URL.
   Lógica pura (testable con node) arriba; interfaz abajo. */
(function (root) {
  'use strict';

  var SEMANAS_AÑO = 52;
  var MAX_VECES = 1000, MAX_MIN = 1440, MAX_COSTE = 1000;

  var TXT = {
    raro: 'Solo cifras, por favor.',
    neg: 'No puede ser negativo.',
    veces: 'Máximo ' + MAX_VECES + ' veces por semana.',
    minutos: 'Máximo ' + MAX_MIN + ' minutos por vez (un día entero).',
    coste: 'Máximo ' + MAX_COSTE + ' € por hora.',
    pct: 'El porcentaje va de 0 a 100.',
    vacio: 'Rellena al menos una tarea (veces a la semana y minutos) para ver el cálculo.',
    copiado: 'Resumen copiado.',
    noCopia: 'No he podido copiar solo: selecciona el texto y cópialo a mano.'
  };

  /* ---------- lógica pura ---------- */

  // Acepta "12", "12,5", "12.5". Devuelve {ok, valor, vacio} o {ok:false, error}
  function numero(txt) {
    var s = String(txt == null ? '' : txt).trim().replace(/\s/g, '').replace(',', '.');
    if (s === '') return { ok: true, valor: 0, vacio: true };
    if (!/^-?\d*\.?\d+$|^-?\d+\.$/.test(s)) return { ok: false, error: TXT.raro };
    var v = parseFloat(s);
    if (!isFinite(v)) return { ok: false, error: TXT.raro };
    if (v < 0) return { ok: false, error: TXT.neg };
    return { ok: true, valor: v, vacio: false };
  }

  function validaCampo(tipo, txt) {
    var r = numero(txt);
    if (!r.ok) return r;
    var max = { veces: MAX_VECES, minutos: MAX_MIN, coste: MAX_COSTE, pct: 100 }[tipo];
    if (r.valor > max) return { ok: false, error: TXT[tipo] };
    return r;
  }

  // horas por semana de una tarea = veces por semana × minutos por vez ÷ 60
  function horasSemana(veces, minutos) {
    return (veces * minutos) / 60;
  }

  // tareas: [{nombre, veces, minutos}], costeHora en €, pct 0-100 (lo elige el usuario)
  function calcular(tareas, costeHora, pct) {
    var detalle = [];
    var semana = 0;
    (tareas || []).forEach(function (t) {
      var hs = horasSemana(t.veces || 0, t.minutos || 0);
      if (hs <= 0) return;
      semana += hs;
      detalle.push({ nombre: t.nombre, veces: t.veces, minutos: t.minutos, semana: hs, mes: hs * SEMANAS_AÑO / 12, anio: hs * SEMANAS_AÑO });
    });
    var mes = semana * SEMANAS_AÑO / 12;
    var anio = semana * SEMANAS_AÑO;
    var f = Math.min(100, Math.max(0, pct || 0)) / 100;
    var c = costeHora || 0;
    detalle.forEach(function (d) { d.parte = semana > 0 ? d.semana / semana : 0; });
    return {
      horasSemana: semana, horasMes: mes, horasAnio: anio,
      costeMes: mes * c, costeAnio: anio * c,
      autoHorasMes: mes * f, autoHorasAnio: anio * f,
      autoCosteMes: mes * c * f, autoCosteAnio: anio * c * f,
      pct: f * 100, costeHora: c, detalle: detalle
    };
  }

  function formatoHoras(h) {
    var min = Math.round(h * 60);
    if (min <= 0) return '0 h';
    var hh = Math.floor(min / 60), mm = min % 60;
    if (hh === 0) return mm + ' min';
    return mm === 0 ? hh + ' h' : hh + ' h ' + mm + ' min';
  }
  function formatoHorasCorto(h) {
    var r = Math.round(h * 10) / 10;
    return String(r).replace('.', ',') + ' h';
  }
  function formatoEuros(e) {
    var r = Math.round(e);
    return String(r).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' €';
  }

  function resumenTexto(r) {
    var l = ['Mi cálculo de tiempo en tareas repetitivas (calculadora de OI Studio)'];
    r.detalle.forEach(function (d) {
      l.push('- ' + d.nombre + ': ' + d.veces + ' veces/semana × ' + d.minutos + ' min = ' + formatoHoras(d.semana) + ' a la semana');
    });
    l.push('Total: ' + formatoHorasCorto(r.horasMes) + ' al mes, ' + formatoHorasCorto(r.horasAnio) + ' al año.');
    if (r.costeHora > 0) l.push('A ' + String(r.costeHora).replace('.', ',') + ' €/h: ' + formatoEuros(r.costeMes) + ' al mes, ' + formatoEuros(r.costeAnio) + ' al año.');
    l.push('Si automatizara el ' + Math.round(r.pct) + ' % (mi estimación): ' + formatoHorasCorto(r.autoHorasAnio) + ' al año' + (r.costeHora > 0 ? ' (' + formatoEuros(r.autoCosteAnio) + ')' : '') + '.');
    return l.join('\n');
  }

  var api = {
    numero: numero, validaCampo: validaCampo, horasSemana: horasSemana, calcular: calcular,
    formatoHoras: formatoHoras, formatoHorasCorto: formatoHorasCorto, formatoEuros: formatoEuros,
    resumenTexto: resumenTexto, SEMANAS_AÑO: SEMANAS_AÑO
  };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  root.OICalcAhorro = api;

  /* ---------- interfaz ---------- */
  if (typeof document === 'undefined') return;
  var $ = function (id) { return document.getElementById(id); };
  var filas = Array.prototype.slice.call(document.querySelectorAll('[data-tarea]'));
  var elCoste = $('ca-coste'), elPct = $('ca-pct'), elPctVal = $('ca-pct-val');
  var elVacio = $('ca-vacio'), elRes = $('ca-resultado'), elEstado = $('ca-estado');
  var ultimo = null;

  // Título: palabra a palabra, como las otras herramientas
  var h1 = document.querySelector('.art-hero h1');
  if (h1 && !h1.querySelector('.rq-p')) {
    var i = 0;
    (function envuelve(nodo) {
      Array.prototype.slice.call(nodo.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (w) {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
            var s = document.createElement('span');
            s.className = 'rq-p'; s.style.setProperty('--i', i++); s.textContent = w;
            frag.appendChild(s);
          });
          nodo.replaceChild(frag, n);
        } else if (n.nodeType === 1) envuelve(n);
      });
    })(h1);
  }

  function setErr(input, msg) {
    var e = $(input.id + '-err');
    if (msg) { input.setAttribute('aria-invalid', 'true'); if (e) e.textContent = msg; }
    else { input.removeAttribute('aria-invalid'); if (e) e.textContent = ''; }
  }

  function leeTareas() {
    var out = [], hayError = false;
    filas.forEach(function (f) {
      var iv = f.querySelector('[data-campo="veces"]'), im = f.querySelector('[data-campo="minutos"]');
      var rv = validaCampo('veces', iv.value), rm = validaCampo('minutos', im.value);
      setErr(iv, rv.ok ? '' : rv.error); setErr(im, rm.ok ? '' : rm.error);
      if (!rv.ok || !rm.ok) { hayError = true; return; }
      var nombreEl = f.querySelector('[data-campo="nombre"]');
      var nombre = nombreEl ? (nombreEl.value.trim() || 'Mi tarea') : f.getAttribute('data-nombre');
      out.push({ nombre: nombre, veces: rv.valor, minutos: rm.valor });
    });
    return { tareas: out, hayError: hayError };
  }

  function pintaBarras(r) {
    var ul = $('ca-desglose');
    ul.textContent = '';
    r.detalle.slice().sort(function (a, b) { return b.semana - a.semana; }).forEach(function (d) {
      var li = document.createElement('li');
      var t = document.createElement('span'); t.className = 'ca-d-nombre'; t.textContent = d.nombre;
      var c = document.createElement('span'); c.className = 'ca-d-cuenta';
      c.textContent = d.veces + ' × ' + d.minutos + ' min = ' + formatoHoras(d.semana) + '/semana · ' + formatoHorasCorto(d.anio) + '/año';
      var b = document.createElement('span'); b.className = 'ca-barra'; b.setAttribute('aria-hidden', 'true');
      var bi = document.createElement('i'); bi.style.width = Math.max(3, Math.round(d.parte * 100)) + '%'; b.appendChild(bi);
      li.appendChild(t); li.appendChild(c); li.appendChild(b);
      ul.appendChild(li);
    });
  }

  function render() {
    var lt = leeTareas();
    var rc = validaCampo('coste', elCoste.value), rp = validaCampo('pct', elPct.value);
    setErr(elCoste, rc.ok ? '' : rc.error);
    elPctVal.textContent = Math.round(rp.ok ? rp.valor : 0) + ' %';
    if (lt.hayError || !rc.ok || !rp.ok) { elEstado.textContent = 'Revisa los campos marcados.'; return; }
    var r = calcular(lt.tareas, rc.valor, rp.valor);
    ultimo = r;
    if (r.horasSemana <= 0) {
      elVacio.hidden = false; elRes.hidden = true; elEstado.textContent = ''; return;
    }
    elVacio.hidden = true; elRes.hidden = false;
    $('ca-h-mes').textContent = formatoHorasCorto(r.horasMes);
    $('ca-h-anio').textContent = formatoHorasCorto(r.horasAnio);
    var conCoste = rc.valor > 0;
    $('ca-e-mes').textContent = conCoste ? formatoEuros(r.costeMes) : 'Pon tu coste por hora';
    $('ca-e-anio').textContent = conCoste ? formatoEuros(r.costeAnio) : 'Pon tu coste por hora';
    $('ca-auto-pct').textContent = Math.round(r.pct) + ' %';
    $('ca-auto-h').textContent = formatoHorasCorto(r.autoHorasAnio);
    $('ca-auto-e').textContent = conCoste ? formatoEuros(r.autoCosteAnio) : 'sin coste por hora no puedo darte euros';
    $('ca-formula').textContent = 'horas al mes = veces a la semana × minutos ÷ 60 × 52 semanas ÷ 12 meses · coste = horas × ' + (conCoste ? String(rc.valor).replace('.', ',') + ' €/h' : 'tu coste por hora');
    pintaBarras(r);
    elEstado.textContent = 'Resultado actualizado: ' + formatoHorasCorto(r.horasMes) + ' al mes en tareas repetitivas.';
  }

  document.querySelectorAll('.ca-herr input').forEach(function (el) { el.addEventListener('input', render); });
  $('ca-form').addEventListener('submit', function (e) { e.preventDefault(); render(); });
  $('ca-copiar').addEventListener('click', function () {
    if (!ultimo || ultimo.horasSemana <= 0) return;
    var txt = resumenTexto(ultimo);
    function ok() { elEstado.textContent = TXT.copiado; }
    function mal() { elEstado.textContent = TXT.noCopia; }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, mal); else mal();
  });
  $('ca-borrar').addEventListener('click', function () {
    document.querySelectorAll('.ca-herr input[type=text]').forEach(function (el) { el.value = ''; });
    elPct.value = 50; filas[0].querySelector('input').focus(); render();
  });

  render();
})(typeof window !== 'undefined' ? window : this);
