/* Test: ¿está tu negocio preparado para la IA? · OI Studio
   Todo ocurre en el navegador: las respuestas no se envían, no se guardan y no van a la URL.
   Lógica pura (testable con node) arriba; interfaz abajo. */
(function (root) {
  'use strict';

  var PUNTOS = { si: 2, medias: 1, no: 0 };
  var NIVELES = [
    { id: 'empezar', desde: 0, nombre: 'Por empezar', frase: 'Aún hay poco montado, y eso es una buena noticia: cada paso que des ahora se nota rápido. Empieza por lo que te encuentran y te escriben, no por la IA en sí.' },
    { id: 'camino', desde: 40, nombre: 'En camino', frase: 'Tienes buena parte de la base. Te faltan algunas piezas concretas para que Google, los asistentes de IA y tus clientes te encuentren y te contesten sin que tú estés delante.' },
    { id: 'listo', desde: 75, nombre: 'Bien preparado', frase: 'La base está sólida. Lo siguiente es automatizar lo que repites a diario y vigilar que lo que cuentan de ti en internet siga siendo cierto.' }
  ];
  var AREAS = [
    { id: 'encuentren', nombre: 'Que te encuentren', preguntas: ['web', 'ficha', 'datos', 'coherencia'] },
    { id: 'confianza', nombre: 'Que se fíen de ti', preguntas: ['resenas', 'textos', 'ia'] },
    { id: 'contacto', nombre: 'Que te escriban o reserven', preguntas: ['reservas', 'whatsapp'] },
    { id: 'orden', nombre: 'Que tu día a día esté ordenado', preguntas: ['orden', 'repetitivo', 'avisos'] }
  ];

  /* El orden de la lista es también el orden de prioridad cuando dos respuestas puntúan igual. */
  var PREGUNTAS = [
    { id: 'web', texto: '¿Tu negocio tiene web propia y se ve bien en el móvil?', ayuda: 'Una web que cargue rápido y se lea sin hacer zoom.',
      accion: 'Ten una web propia clara en el móvil: es lo primero que lee una persona o una IA cuando busca tu negocio.', href: 'revision-web-gratis.html', etiqueta: 'Pide la revisión gratis de tu web' },
    { id: 'ficha', texto: '¿Tienes reclamada tu ficha de Google, con horario, fotos y servicios al día?', ayuda: 'La ficha es lo que sale en Google Maps al buscar tu negocio.',
      accion: 'Reclama y completa tu ficha de Google: horario, servicios, fotos y enlace a tu web.', href: 'google-business-profile-guia.html', etiqueta: 'Guía de la ficha de Google' },
    { id: 'coherencia', texto: '¿Tu nombre, dirección y teléfono son idénticos en la web, en Google y en directorios?', ayuda: 'Una calle escrita de dos maneras ya cuenta como diferencia.',
      accion: 'Unifica nombre, dirección y teléfono en todos los sitios, letra por letra.', href: 'generador-schema-negocio-local.html', etiqueta: 'Genera tus datos de negocio ordenados' },
    { id: 'datos', texto: '¿Tu web lleva datos estructurados (schema) con tu nombre, horario y servicios?', ayuda: 'Es un bloque oculto que explica a los buscadores quién eres. Si no lo sabes, responde que no.',
      accion: 'Añade datos estructurados de negocio local a tu web para que buscadores y asistentes entiendan quién eres.', href: 'generador-schema-negocio-local.html', etiqueta: 'Generador de datos estructurados' },
    { id: 'resenas', texto: '¿Pides reseñas a tus clientes de forma habitual y las respondes?', ayuda: 'Cuenta que lo hagas sin esperar a acordarte un día suelto.',
      accion: 'Pide reseñas con un enlace directo y un QR en el mostrador, y respóndelas todas.', href: 'generador-qr-resenas-google.html', etiqueta: 'QR para pedir reseñas en Google' },
    { id: 'whatsapp', texto: '¿Tienes un enlace o botón de WhatsApp con el mensaje ya escrito?', ayuda: 'Que el cliente solo tenga que darle a enviar.',
      accion: 'Crea un enlace de WhatsApp con el mensaje preparado y ponlo en la web, la carta o el mostrador.', href: 'generador-enlace-qr-whatsapp.html', etiqueta: 'Enlace y QR de WhatsApp' },
    { id: 'reservas', texto: '¿Tus clientes pueden reservar o pedir cita online sin llamarte?', ayuda: 'A cualquier hora, sin depender de que cojas el teléfono.',
      accion: 'Pon una reserva o cita online propia, para que nadie se pierda porque no contestaste a tiempo.', href: 'reservas-online-sin-comisiones.html', etiqueta: 'Reservas online sin comisiones' },
    { id: 'textos', texto: '¿Tu web responde con texto claro a lo que más te preguntan (servicios, zona, cómo trabajas)?', ayuda: 'Una IA solo puede citar lo que está escrito.',
      accion: 'Escribe en tu web las respuestas a las preguntas que más te hacen: qué haces, dónde y cómo se empieza.', href: 'ia-para-negocios-gipuzkoa.html', etiqueta: 'IA para negocios: qué cambia' },
    { id: 'ia', texto: '¿Has preguntado a ChatGPT o a otro asistente por tu tipo de negocio en tu zona y sabes si te nombra?', ayuda: 'Pruébalo con una frase como lo haría un cliente.',
      accion: 'Haz hoy la prueba: pregunta a un asistente de IA por tu tipo de negocio en tu zona y apunta si sales y qué dice.', href: 'inteligencia-artificial-negocio-pequeno.html', etiqueta: 'IA en un negocio pequeño' },
    { id: 'orden', texto: '¿Tus clientes, citas y facturas están en un sitio ordenado y no solo en papel o en tu cabeza?', ayuda: 'Una hoja de cálculo ordenada también cuenta.',
      accion: 'Junta clientes, citas y facturas en un único sitio digital: una IA no puede ayudarte con lo que no está escrito.', href: 'que-automatizar-negocio-pequeno.html', etiqueta: 'Qué automatizar en un negocio pequeño' },
    { id: 'repetitivo', texto: '¿Tienes anotadas las tareas que repites cada día (confirmar citas, contestar lo mismo…)?', ayuda: 'Apunta durante una semana lo que repites. Es el mejor punto de partida.',
      accion: 'Apunta durante una semana las tareas que repites: de esa lista sale lo primero que conviene automatizar.', href: 'que-automatizar-negocio-pequeno.html', etiqueta: 'Qué automatizar primero' },
    { id: 'avisos', texto: '¿Algún aviso a tus clientes sale solo (recordatorio de cita, confirmación, agradecimiento)?', ayuda: 'Por correo, SMS o WhatsApp, sin que lo mandes a mano.',
      accion: 'Automatiza un primer aviso: el recordatorio de cita o la confirmación de reserva.', href: 'automatizaciones.html', etiqueta: 'Automatizaciones para negocios' }
  ];

  var TEMAS = { web: 'la web en el móvil', ficha: 'la ficha de Google', coherencia: 'datos de contacto iguales en todos los sitios', datos: 'datos estructurados', resenas: 'reseñas', whatsapp: 'WhatsApp con mensaje', reservas: 'reservas online', textos: 'textos que respondan a los clientes', ia: 'aparecer en asistentes de IA', orden: 'datos ordenados', repetitivo: 'tareas repetitivas', avisos: 'avisos automáticos' };
  var MAX = PREGUNTAS.length * 2;

  /* ---------- lógica pura ---------- */

  function valido(r) { return r === 'si' || r === 'medias' || r === 'no'; }

  // respuestas: {id: 'si'|'medias'|'no'}. Devuelve {completo, faltan:[ids], total, max, pct}
  function puntua(respuestas) {
    var res = respuestas || {};
    var total = 0, faltan = [];
    PREGUNTAS.forEach(function (p) {
      if (valido(res[p.id])) total += PUNTOS[res[p.id]]; else faltan.push(p.id);
    });
    return { completo: faltan.length === 0, faltan: faltan, total: total, max: MAX, pct: Math.round(total * 100 / MAX) };
  }

  function nivel(pct) {
    var elegido = NIVELES[0];
    NIVELES.forEach(function (n) { if (pct >= n.desde) elegido = n; });
    return elegido;
  }

  // Preguntas no cubiertas del todo, ordenadas: primero los «no», luego «a medias»; a igualdad, el orden de la lista.
  function pendientes(respuestas) {
    var res = respuestas || {};
    return PREGUNTAS.map(function (p, i) { return { p: p, i: i, v: res[p.id] }; })
      .filter(function (x) { return x.v === 'no' || x.v === 'medias'; })
      .sort(function (a, b) { return (PUNTOS[a.v] - PUNTOS[b.v]) || (a.i - b.i); })
      .map(function (x) { return { id: x.p.id, tema: TEMAS[x.p.id], estado: x.v, accion: x.p.accion, href: x.p.href, etiqueta: x.p.etiqueta }; });
  }

  function porAreas(respuestas) {
    var res = respuestas || {};
    return AREAS.map(function (a) {
      var t = 0;
      a.preguntas.forEach(function (id) { if (valido(res[id])) t += PUNTOS[res[id]]; });
      var max = a.preguntas.length * 2;
      return { id: a.id, nombre: a.nombre, total: t, max: max, pct: Math.round(t * 100 / max) };
    });
  }

  function titulo(p) {
    var x = PREGUNTAS.filter(function (q) { return q.id === p; })[0];
    return x ? x.texto : '';
  }

  // Texto para WhatsApp: solo el resultado, sin datos personales.
  function textoWhatsapp(respuestas) {
    var s = puntua(respuestas);
    if (!s.completo) return '';
    var n = nivel(s.pct);
    var pend = pendientes(respuestas).slice(0, 3).map(function (x) { return x.tema; });
    var t = 'Hola, he hecho el test de IA de tu web. Mi resultado: ' + s.total + ' de ' + s.max + ' (' + s.pct + ' %), nivel «' + n.nombre + '».';
    if (pend.length) t += ' Lo primero que me sale pendiente: ' + pend.join('; ') + '.';
    t += ' ¿Podemos hablar de por dónde empezar?';
    return t;
  }

  function enlaceWhatsapp(respuestas) {
    var t = textoWhatsapp(respuestas);
    return t ? 'https://wa.me/34611497409?text=' + encodeURIComponent(t) : '';
  }

  var api = { PREGUNTAS: PREGUNTAS, AREAS: AREAS, NIVELES: NIVELES, MAX: MAX, puntua: puntua, nivel: nivel, pendientes: pendientes, porAreas: porAreas, textoWhatsapp: textoWhatsapp, enlaceWhatsapp: enlaceWhatsapp };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  root.OITestIA = api;

  /* ---------- interfaz ---------- */

  var form = document.getElementById('ti-form');
  if (!form) return;
  var elEstado = document.getElementById('ti-estado');
  var elProg = document.getElementById('ti-prog');
  var elBarra = document.getElementById('ti-barra');
  var elRes = document.getElementById('ti-resultado');
  var respuestas = {};

  // Animación de texto del titular, palabra a palabra
  var h1 = document.querySelector('.art-hero h1');
  if (h1 && !(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    var i = 0;
    var envuelve = function (nodo) {
      Array.prototype.slice.call(nodo.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (w) {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
            var sp = document.createElement('span'); sp.className = 'ti-p'; sp.style.setProperty('--i', i++); sp.textContent = w; frag.appendChild(sp);
          });
          nodo.replaceChild(frag, c);
        } else if (c.nodeType === 1) envuelve(c);
      });
    };
    envuelve(h1);
  }

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  // Construye las preguntas
  var cont = document.getElementById('ti-preguntas');
  PREGUNTAS.forEach(function (p, idx) {
    var fs = el('fieldset', 'ti-q'); fs.id = 'q-' + p.id;
    var lg = el('legend'); lg.appendChild(el('span', 'ti-n', String(idx + 1))); lg.appendChild(document.createTextNode(p.texto));
    fs.appendChild(lg);
    fs.appendChild(el('p', 'ti-ayuda', p.ayuda));
    var op = el('div', 'ti-op');
    [['si', 'Sí'], ['medias', 'A medias'], ['no', 'No']].forEach(function (o) {
      var id = 'r-' + p.id + '-' + o[0];
      var lab = el('label', 'ti-radio'); lab.setAttribute('for', id);
      var inp = el('input'); inp.type = 'radio'; inp.name = 'q-' + p.id; inp.id = id; inp.value = o[0];
      inp.addEventListener('change', function () { respuestas[p.id] = o[0]; fs.classList.remove('ti-falta'); progreso(); });
      lab.appendChild(inp); lab.appendChild(el('span', null, o[1]));
      op.appendChild(lab);
    });
    fs.appendChild(op);
    cont.appendChild(fs);
  });

  function progreso() {
    var n = PREGUNTAS.filter(function (p) { return valido(respuestas[p.id]); }).length;
    elProg.textContent = n + ' de ' + PREGUNTAS.length + ' respondidas';
    elBarra.style.width = Math.round(n * 100 / PREGUNTAS.length) + '%';
  }

  function pinta() {
    var s = puntua(respuestas);
    if (!s.completo) {
      elRes.hidden = true;
      var primera = null;
      PREGUNTAS.forEach(function (p) {
        var f = document.getElementById('q-' + p.id);
        var falta = s.faltan.indexOf(p.id) !== -1;
        f.classList.toggle('ti-falta', falta);
        if (falta && !primera) primera = f;
      });
      elEstado.textContent = 'Te faltan ' + s.faltan.length + ' pregunta' + (s.faltan.length === 1 ? '' : 's') + ' por responder. Las he marcado.';
      if (primera) { var r = primera.querySelector('input'); if (r) r.focus(); }
      return;
    }
    var n = nivel(s.pct);
    elEstado.textContent = 'Resultado listo: ' + s.total + ' de ' + s.max + ', nivel ' + n.nombre + '.';
    elRes.hidden = false;
    elRes.className = 'ti-resultado ti-' + n.id;
    document.getElementById('ti-nivel').textContent = n.nombre;
    document.getElementById('ti-puntos').textContent = s.total + ' de ' + s.max + ' puntos · ' + s.pct + ' %';
    document.getElementById('ti-frase').textContent = n.frase;

    var ar = document.getElementById('ti-areas'); ar.textContent = '';
    porAreas(respuestas).forEach(function (a) {
      var li = el('li');
      li.appendChild(el('span', 'ti-an', a.nombre));
      var b = el('span', 'ti-ab'); var r = el('i'); r.style.width = a.pct + '%'; b.appendChild(r); li.appendChild(b);
      li.appendChild(el('span', 'ti-av', a.total + '/' + a.max));
      ar.appendChild(li);
    });

    var pend = pendientes(respuestas);
    var lp = document.getElementById('ti-primero'); lp.textContent = '';
    var lr = document.getElementById('ti-despues'); lr.textContent = '';
    var wrapD = document.getElementById('ti-despues-wrap');
    function item(x) {
      var li = el('li');
      li.appendChild(el('span', 'ti-tag ti-tag-' + x.estado, x.estado === 'no' ? 'Falta' : 'A medias'));
      li.appendChild(document.createTextNode(' ' + x.accion + ' '));
      var a = el('a', null, x.etiqueta); a.href = x.href; li.appendChild(a);
      return li;
    }
    pend.slice(0, 3).forEach(function (x) { lp.appendChild(item(x)); });
    pend.slice(3).forEach(function (x) { lr.appendChild(item(x)); });
    wrapD.hidden = pend.length <= 3;
    document.getElementById('ti-nada').hidden = pend.length > 0;
    document.getElementById('ti-primero-wrap').hidden = pend.length === 0;

    document.getElementById('ti-wa').href = enlaceWhatsapp(respuestas);
    elRes.scrollIntoView({ behavior: root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    elRes.setAttribute('tabindex', '-1'); elRes.focus({ preventScroll: true });
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); pinta(); });
  document.getElementById('ti-reiniciar').addEventListener('click', function () {
    respuestas = {};
    form.reset();
    elRes.hidden = true;
    document.querySelectorAll('.ti-q').forEach(function (f) { f.classList.remove('ti-falta'); });
    elEstado.textContent = 'Test reiniciado.';
    progreso();
    document.getElementById('herramienta').scrollIntoView({ block: 'start' });
  });
  progreso();
})(typeof window !== 'undefined' ? window : this);
