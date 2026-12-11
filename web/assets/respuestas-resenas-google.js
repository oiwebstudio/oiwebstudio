/* Generador de respuestas a reseñas de Google (plantillas) · OI Studio
   Sin IA ni API: plantillas fijas que se combinan en tu navegador. Nada se envía ni se guarda.
   Lógica pura (testable con node) arriba; interfaz abajo. */
(function (root) {
  'use strict';

  var SECTORES = {
    restaurante: {
      nombre: 'Restaurante o bar',
      vuelta: ['Te esperamos de nuevo en la mesa cuando quieras.', 'Cuando te apetezca volver, aquí tienes tu sitio.', 'Gracias por sentarte con nosotros; la próxima ronda la preparamos con el mismo cuidado.'],
      aspecto: ['lo ocurrido en sala y en cocina', 'el servicio y los platos que nombras'],
      aviso: ''
    },
    taller: {
      nombre: 'Taller de coches',
      vuelta: ['Ya sabes dónde estamos para la próxima revisión.', 'Gracias por confiarnos tu coche; cuando necesite algo, aquí tienes tu taller.', 'Cuidaremos tu coche igual de bien la próxima vez.'],
      aspecto: ['el plazo y el trabajo realizado', 'cómo te explicamos la reparación y el presupuesto'],
      aviso: ''
    },
    peluqueria: {
      nombre: 'Peluquería o estética',
      vuelta: ['Te esperamos en tu próxima cita.', 'Cuando quieras cambiar de look, aquí estamos.', 'Gracias por dejarnos cuidar de ti; nos vemos pronto.'],
      aspecto: ['el servicio y el resultado que te llevaste', 'la atención y el tiempo de espera'],
      aviso: ''
    },
    clinica: {
      nombre: 'Clínica o consulta',
      vuelta: ['Seguimos a tu disposición para lo que necesites.', 'Gracias por tu comentario; aquí seguimos para cuidarte.', 'Nos alegra poder ayudarte; cualquier duda, ya sabes dónde estamos.'],
      aspecto: ['la atención recibida', 'el trato y la información que te dimos'],
      aviso: 'En una clínica no confirmes que la persona es paciente ni nombres su tratamiento, diagnóstico o fechas: aunque lo cuente ella, tu respuesta es pública. Responde en general y lleva los detalles a un canal privado.'
    },
    tienda: {
      nombre: 'Tienda',
      vuelta: ['Te esperamos de nuevo por la tienda.', 'Cuando necesites algo, ya sabes dónde estamos.', 'Gracias por elegirnos; aquí seguimos para tu próxima compra.'],
      aspecto: ['el producto y la atención', 'cómo gestionamos tu compra o tu cambio'],
      aviso: ''
    },
    alojamiento: {
      nombre: 'Alojamiento',
      vuelta: ['Será un placer recibirte de nuevo.', 'Esperamos verte pronto de vuelta.', 'Gracias por alojarte con nosotros; aquí tienes tu casa cuando quieras volver.'],
      aspecto: ['lo ocurrido durante tu estancia', 'la limpieza, el descanso y la atención'],
      aviso: ''
    }
  };

  /* Aperturas, cuerpos con y sin detalle, y petición/contacto por número de estrellas.
     Marcas: {saludo} = "Hola Ane," o "Hola,"  ·  {,n} = ", Ane" o nada  ·  {detalle}  ·  {aspecto}  ·  {contacto} */
  var PLANTILLAS = {
    5: {
      apertura: ['{saludo} muchas gracias por tu reseña y por las cinco estrellas.', 'Muchas gracias por dedicar un momento a escribirnos{,n}.', '{saludo} nos hace mucha ilusión leer tu reseña.', 'Gracias por tu valoración y por tus palabras{,n}.'],
      conDetalle: ['Nos alegra mucho que destaques {detalle}: es justo lo que más cuidamos.', 'Gracias por mencionar {detalle}; se lo haremos llegar a todo el equipo.', 'Que menciones {detalle} nos dice que vamos por buen camino.'],
      sinDetalle: ['Comentarios así nos dan ganas de seguir haciéndolo bien.', 'Es lo que nos anima cada día a cuidar los detalles.', 'Leerlo nos alegra el día a todo el equipo.'],
      accion: null
    },
    4: {
      apertura: ['{saludo} gracias por tu valoración y por las cuatro estrellas.', 'Gracias por tomarte el tiempo de dejarnos tu opinión{,n}.', '{saludo} nos alegra que te haya gustado.', 'Muchas gracias por tu reseña{,n}.'],
      conDetalle: ['Gracias por contarnos lo que piensas sobre {detalle}: nos ayuda a saber qué mantener.', 'Tomamos nota de lo que dices sobre {detalle}.', 'Nos alegra que {detalle} haya contado en tu valoración.'],
      sinDetalle: ['Nos alegra que la experiencia haya sido buena.', 'Nos anima mucho saber que ha ido bien.', 'Es una valoración que nos motiva a seguir.'],
      accion: ['Si hubo algo que te quedó a medias para darnos la quinta estrella, cuéntanoslo: queremos mejorarlo.', 'Si se nos escapó algún detalle, dínoslo y lo tendremos en cuenta.', 'Si puedes decirnos qué nos faltó para las cinco estrellas, lo miraremos con ganas.']
    },
    3: {
      apertura: ['{saludo} gracias por tomarte el tiempo de valorarnos.', 'Gracias por tu sinceridad y por tu opinión{,n}.', '{saludo} agradecemos que nos cuentes cómo fue.', 'Gracias por tu reseña; nos sirve para mejorar{,n}.'],
      conDetalle: ['Tomamos nota de lo que cuentas sobre {detalle}.', 'Lo que dices sobre {detalle} nos hace pensar en cómo mejorarlo.', 'Revisaremos con el equipo lo que cuentas sobre {detalle}.'],
      sinDetalle: ['Tomamos nota de tus comentarios.', 'Nos gustaría que la experiencia hubiera sido mejor.', 'Sabemos que podemos hacerlo mejor y vamos a intentarlo.'],
      accion: ['Nos gustaría saber qué habría hecho falta para que fuera una experiencia de cinco estrellas: {contacto}', 'Si quieres contarnos más, estamos encantados de escucharte: {contacto}', 'Cuéntanos qué cambiarías y lo tendremos en cuenta: {contacto}']
    },
    2: {
      apertura: ['{saludo} gracias por escribirnos y sentimos que la experiencia no haya sido buena.', 'Lamentamos que no hayamos estado a la altura{,n}.', '{saludo} lamentamos que tu visita no saliera como esperabas.'],
      conDetalle: ['Sentimos lo que cuentas sobre {detalle}.', 'Lo que dices sobre {detalle} nos importa y lo vamos a revisar.', 'Tomamos buena nota de lo que cuentas sobre {detalle}.'],
      sinDetalle: ['Nos importa tu opinión y la tomamos en serio.', 'Queremos entender qué falló para poder arreglarlo.', 'Lo que cuentas merece que le dediquemos tiempo.'],
      accion: ['Vamos a revisar {aspecto} y nos gustaría hablarlo contigo: {contacto}', 'Nos gustaría entender mejor qué pasó y ponerle solución: {contacto}', 'Dinos cómo podemos compensarlo o corregirlo: {contacto}']
    },
    1: {
      apertura: ['{saludo} lamentamos mucho lo ocurrido y te pedimos disculpas.', 'Sentimos de verdad que tu experiencia haya sido así{,n}.', '{saludo} gracias por avisarnos y perdona las molestias.'],
      conDetalle: ['Lo que cuentas sobre {detalle} no es lo que queremos que viva nadie.', 'Tomamos muy en serio lo que cuentas sobre {detalle} y lo vamos a revisar.', 'Lamentamos especialmente lo que cuentas sobre {detalle}.'],
      sinDetalle: ['No es la experiencia que queremos ofrecer y lo tomamos muy en serio.', 'Queremos saber qué ocurrió para que no se repita.', 'Tu opinión nos importa y vamos a revisar lo sucedido.'],
      accion: ['Vamos a revisar {aspecto}. Nos gustaría hablarlo contigo para solucionarlo: {contacto}', 'Si te parece, lo resolvemos con calma: {contacto}', 'Danos la oportunidad de arreglarlo: {contacto}']
    }
  };

  var CONSEJOS = {
    5: 'Una reseña de cinco estrellas también merece respuesta: agradece, menciona un detalle real y no copies el mismo texto en todas.',
    4: 'Agradece y, con tacto, pregunta qué faltó para la quinta estrella. No pidas que cambien la nota.',
    3: 'Reconoce lo bueno y lo mejorable, y ofrece hablarlo en privado. Sin excusas ni explicaciones largas.',
    2: 'Disculpa breve, sin discutir y sin dar tu versión en público. Lleva el detalle a una llamada o un mensaje.',
    1: 'Respira antes de publicar. Una disculpa corta, ninguna acusación y un contacto. La lee más gente de la que parece, no solo quien la escribió.'
  };

  var ESTRELLAS = [5, 4, 3, 2, 1];

  /* ---------- lógica pura ---------- */

  function limpia(t, max) {
    t = String(t == null ? '' : t).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim();
    return t.length > max ? t.slice(0, max).trim() : t;
  }

  function primerNombre(t) {
    t = limpia(t, 60).replace(/<[^>]*>/g, ' ').replace(/[^A-Za-zÀ-ÖØ-öø-ÿ'’\- ]/g, '').trim();
    if (!t) return '';
    var p = t.split(' ')[0];
    return p.charAt(0).toUpperCase() + p.slice(1);
  }

  function detalleLimpio(t) {
    t = limpia(t, 80).replace(/[.!?,;:\s]+$/, '');
    if (!t) return '';
    // minúscula inicial salvo siglas o nombres en mayúsculas (p. ej. "WiFi" o "IVA")
    if (!/^[A-ZÁÉÍÓÚÑ]{2,}/.test(t)) t = t.charAt(0).toLowerCase() + t.slice(1);
    return t;
  }

  function contactoLimpio(t) {
    return limpia(t, 80).replace(/[.\s]+$/, '');
  }

  function normalizaEstrellas(e) {
    var n = parseInt(e, 10);
    return ESTRELLAS.indexOf(n) >= 0 ? n : null;
  }

  function rellena(plantilla, d) {
    return plantilla
      .replace(/\{saludo\}/g, d.nombre ? 'Hola ' + d.nombre + ',' : 'Hola,')
      .replace(/\{,n\}/g, d.nombre ? ', ' + d.nombre : '')
      .replace(/\{detalle\}/g, d.detalle)
      .replace(/\{aspecto\}/g, d.aspecto)
      .replace(/\{contacto\}/g, d.contacto);
  }

  function mayus(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* Devuelve { texto, estrellas, sector, variante, total } o { error } */
  function generar(op) {
    op = op || {};
    var sec = SECTORES[op.sector];
    var n = normalizaEstrellas(op.estrellas);
    if (!sec) return { error: 'Elige un sector.' };
    if (!n) return { error: 'Elige las estrellas de la reseña.' };
    var pl = PLANTILLAS[n];
    var v = Math.max(0, parseInt(op.variante, 10) || 0);
    var negocio = limpia(op.negocio, 60);
    var d = {
      nombre: primerNombre(op.nombre),
      detalle: detalleLimpio(op.detalle),
      contacto: contactoLimpio(op.contacto),
      aspecto: sec.aspecto[v % sec.aspecto.length]
    };
    if (!d.contacto) d.contacto = 'escríbenos o llámanos y lo vemos con calma.';
    else d.contacto = 'contáctanos en ' + d.contacto + ' y lo vemos con calma.';
    var cuerpos = d.detalle ? pl.conDetalle : pl.sinDetalle;
    var partes = [
      rellena(pl.apertura[v % pl.apertura.length], d),
      rellena(cuerpos[(v + 1) % cuerpos.length], d)
    ];
    if (pl.accion) partes.push(rellena(pl.accion[(v + 2) % pl.accion.length], d));
    else partes.push(sec.vuelta[(v + 2) % sec.vuelta.length]);
    if (n === 4) partes.push(sec.vuelta[(v + 1) % sec.vuelta.length]);
    partes = partes.map(mayus);
    var texto = partes.join(' ') + '\n\n' + (negocio ? 'Un saludo,\n' + negocio : 'Un saludo.');
    return {
      texto: texto,
      estrellas: n,
      sector: op.sector,
      variante: v,
      consejo: CONSEJOS[n],
      aviso: sec.aviso,
      total: pl.apertura.length * (d.detalle ? pl.conDetalle.length : pl.sinDetalle.length) * sec.vuelta.length
    };
  }

  var api = { SECTORES: SECTORES, PLANTILLAS: PLANTILLAS, CONSEJOS: CONSEJOS, limpia: limpia, primerNombre: primerNombre, detalleLimpio: detalleLimpio, contactoLimpio: contactoLimpio, normalizaEstrellas: normalizaEstrellas, generar: generar };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.OIRespuestasResenas = api;

  /* ---------- interfaz ---------- */
  var doc = root.document;
  if (!doc || !doc.getElementById('rr-form')) return;

  var $ = function (id) { return doc.getElementById(id); };
  var reduce = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var elSector = $('rr-sector'), elNeg = $('rr-negocio'), elNom = $('rr-nombre'), elDet = $('rr-detalle'), elCon = $('rr-contacto');
  var elTexto = $('rr-texto'), elEstado = $('rr-estado'), elConsejo = $('rr-consejo'), elAviso = $('rr-aviso'), elCuenta = $('rr-cuenta');
  var variante = 0, editado = false;

  function estrellas() {
    var r = doc.querySelector('input[name="rr-est"]:checked');
    return r ? r.value : '';
  }
  function estado(t) { elEstado.textContent = ''; setTimeout(function () { elEstado.textContent = t; }, 30); }

  function pinta(conservaVariante) {
    var r = generar({ sector: elSector.value, estrellas: estrellas(), negocio: elNeg.value, nombre: elNom.value, detalle: elDet.value, contacto: elCon.value, variante: variante });
    if (r.error) { elTexto.value = ''; elCuenta.textContent = r.error; elConsejo.textContent = ''; elAviso.hidden = true; return; }
    elTexto.value = r.texto; editado = false;
    elCuenta.textContent = r.texto.length + ' caracteres · variante ' + (variante + 1);
    elConsejo.textContent = r.consejo;
    elAviso.textContent = r.aviso; elAviso.hidden = !r.aviso;
  }

  function copia(texto, ok) {
    function viejo() {
      var t = doc.createElement('textarea'); t.value = texto; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      doc.body.appendChild(t); t.select();
      var hecho = false;
      try { hecho = doc.execCommand('copy'); } catch (e) {}
      doc.body.removeChild(t);
      estado(hecho ? ok : 'No he podido copiar solo: selecciona el texto y cópialo a mano.');
    }
    if (root.navigator.clipboard && root.isSecureContext) root.navigator.clipboard.writeText(texto).then(function () { estado(ok); }, viejo); else viejo();
  }

  $('rr-form').addEventListener('submit', function (e) { e.preventDefault(); pinta(); });
  [elSector, elNeg, elNom, elDet, elCon].forEach(function (el) { el.addEventListener('input', function () { pinta(); }); });
  doc.querySelectorAll('input[name="rr-est"]').forEach(function (r) { r.addEventListener('change', function () { variante = 0; pinta(); }); });
  elSector.addEventListener('change', function () { variante = 0; pinta(); });
  elTexto.addEventListener('input', function () { editado = true; elCuenta.textContent = elTexto.value.length + ' caracteres · texto editado por ti'; });
  $('rr-otra').addEventListener('click', function () {
    if (editado && !root.confirm('Si pides otra variante se pierden tus cambios en el texto. ¿Seguimos?')) return;
    variante++; pinta(); estado('Variante nueva.');
  });
  $('rr-copiar').addEventListener('click', function () { if (elTexto.value) copia(elTexto.value, 'Respuesta copiada. Pégala en tu ficha de Google.'); });
  pinta();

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
            var s = doc.createElement('span'); s.className = 'rr-p'; s.style.setProperty('--i', i++); s.textContent = p; f.appendChild(s);
          });
          n.replaceChild(f, hijo);
        } else if (hijo.nodeType === 1) trocear(hijo);
      });
    };
    trocear(h1);
  }
})(typeof window !== 'undefined' ? window : this);
