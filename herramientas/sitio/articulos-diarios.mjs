/**
 * Artículo del día de seo-diario (Oier 15/12/2026: «pon nuestra web como automatizar gracias a la IA tareas
 * repetitivas y también blogs»). Un artículo nuevo cada día; se añade aquí y gen-articulos-nuevos.mjs lo publica.
 * Reglas: IA solo lo que funciona hoy; sin cifras sin fuente; precios solo de precios.html; FAQ visible = JSON-LD.
 */
import { consejo, cta, tabla } from "./gen-articulos-nacionales.mjs";

export const ARTICULOS_DIARIOS = [
/* ------------------------------------------------------------------ 16/12/2026 · WhatsApp y correo */
{
  slug: "contestar-whatsapp-correos-negocio-pequeno",
  fecha: "2026-12-16",
  bodyClass: "ia-pg",
  title: "Contestar WhatsApp y correos sin perder el día: guía",
  headline: "Contestar WhatsApp y correos sin perder el día: guía para un negocio pequeño",
  desc: "Cómo dejar de escribir lo mismo cien veces: respuestas rápidas de WhatsApp Business, plantillas de correo y dónde ayuda la IA. Guía para negocios de Gipuzkoa.",
  ogdesc: "Respuestas rápidas de WhatsApp Business, plantillas de correo y el papel de la IA para contestar antes sin perder tu tono, en un negocio pequeño de Gipuzkoa.",
  keywords: "contestar whatsapp negocio, respuestas rapidas whatsapp business, plantillas correo negocio, automatizar correos con ia, ia para responder clientes, automatizar tareas repetitivas negocio pequeño",
  crumb: "Contestar WhatsApp y correos",
  h1: "Contestar WhatsApp y correos sin perder el día",
  lede: "Abres el móvil entre cliente y cliente y hay doce mensajes: horario, precio, si queda hueco el sábado. Casi siempre son las mismas cinco preguntas. Esta guía te cuenta cómo contestarlas en segundos, con tu tono y sin instalar nada raro, y qué papel tiene la IA.",
  img: "stock/art-seo-local", min: 4,
  area: ["Gipuzkoa"],
  cuerpo: `
<h2 id="lista">Paso 1 · Apunta lo que contestas siempre igual</h2>
<p>Durante una semana, cada vez que escribas la misma respuesta por tercera vez, cópiala a una nota. Al cabo de unos días tendrás una lista corta: horario y cómo llegar, precios o tarifas, qué hay que traer o preparar, cómo se cancela una cita, cuándo puedes atender. Esa lista es la base de todo lo demás, con IA o sin ella.</p>
<p>Un ejemplo inventado: en una peluquería de Beasain, el 80 % de los mensajes son «¿tenéis hueco el sábado?», «¿cuánto cuesta un tinte?» y «¿abrís en agosto?». Con tres respuestas bien escritas, ese rato se queda en un toque de pantalla.</p>

<h2 id="whatsapp">Paso 2 · WhatsApp Business: saludo, ausencia y respuestas rápidas</h2>
<p>La aplicación WhatsApp Business es gratuita y trae lo básico para esto. Con tu número de negocio puedes:</p>
<ul class="check">
<li><strong>Mensaje de bienvenida:</strong> sale solo cuando alguien te escribe por primera vez («Hola, soy…, te contesto en cuanto pueda»).</li>
<li><strong>Mensaje de ausencia:</strong> fuera de horario avisa de cuándo vuelves a abrir, para que nadie se quede esperando.</li>
<li><strong>Respuestas rápidas:</strong> escribes «/» y eliges una respuesta guardada (horario, precios, cómo llegar). Las editas al enviarlas si hace falta.</li>
<li><strong>Etiquetas:</strong> «cita pendiente», «presupuesto», «pagado»: así ves de un vistazo con quién tienes algo abierto.</li>
</ul>
${consejo("Escribe las respuestas como hablas tú. Una respuesta rápida con tu tono se nota menos «de plantilla» que una copiada de otra web.")}

<h2 id="correo">Paso 3 · Correo: plantillas y respuesta automática</h2>
<p>En Gmail, desde los ajustes (apartado «Avanzada»), puedes activar las <strong>plantillas</strong>: guardas un correo tipo y lo insertas con dos clics. Para presupuestos, confirmaciones de cita o «recibido, te contesto en 24 horas» ahorra un buen rato. Para las ausencias (vacaciones, agosto) usa la respuesta automática con la fecha en que vuelves.</p>
<p>Y una regla sencilla: <strong>una hora fija de correo</strong>, una o dos veces al día. Lo urgente entra por teléfono o WhatsApp; el correo no hace falta mirarlo cada cinco minutos.</p>

<h2 id="ia">Dónde ayuda la IA y dónde no</h2>
<p>La IA es buena para <strong>redactar un borrador</strong> a partir de tus respuestas tipo: le pasas tu lista, le dices «tutea, sé breve y cercano» y te devuelve versiones pulidas, incluso en euskera y castellano. Pero ten tres cosas claras:</p>
<ul class="check">
<li><strong>Tú revisas siempre.</strong> Una IA puede equivocarse con un precio o un horario. Nada sale sin que lo hayas leído.</li>
<li><strong>Sin datos de tus clientes.</strong> No pegues nombres, teléfonos ni datos de salud en una IA sin saber dónde se guardan; el RGPD también te afecta a ti.</li>
<li><strong>Si un asistente contesta solo, tiene que avisar de que es una IA</strong> (artículo 50 del Reglamento europeo de IA). Hoy, para un negocio pequeño, lo más seguro es que la IA prepare y una persona envíe.</li>
</ul>

<h2 id="quita">Lo que de verdad quita mensajes: que no tengan que preguntarte</h2>
<p>La mejor automatización es la pregunta que nunca llega. Si tu web dice el horario, los precios y deja <a href="reservas-online-sin-comisiones.html">reservar online sin comisiones</a>, desaparecen la mitad de los mensajes. Eso no usa IA: las reservas entran tal como las pide tu cliente. Lo que sí tiene IA, con una persona que revisa, son las reseñas contestadas. Tienes el resumen en <a href="automatizaciones.html">automatizaciones</a>, y en <a href="que-automatizar-negocio-pequeno.html">qué automatizar en un negocio pequeño</a> el orden en el que yo empezaría.</p>
${tabla(["Tarea repetida", "Cómo lo resuelves", "¿Usa IA?"], [
  ["Horario, precio, cómo llegar", "Respuestas rápidas de WhatsApp Business y datos claros en tu web", "No hace falta"],
  ["Pedir cita o mesa", "Reservas online en tu web, sin comisión", "No"],
  ["Presupuestos y confirmaciones por correo", "Plantillas de Gmail revisadas por ti", "Opcional: borrador"],
  ["Reseñas de Google sin contestar", "Borrador de respuesta y tu «vale» antes de publicar", "Sí, con revisión"],
])}
${cta("¿Quieres ver qué podrías automatizar tú?", "Dime a qué negocio te dedicas y te enseño, sin compromiso, qué tareas repetidas se pueden quitar de en medio.", "Pedir una muestra gratis")}
`,
  faq: [
    ["¿Puedo usar WhatsApp Business gratis?", "Sí. La aplicación WhatsApp Business es gratuita y trae mensaje de bienvenida, mensaje de ausencia, respuestas rápidas y etiquetas. Necesitas un número que quieras usar para el negocio."],
    ["¿Se puede contestar los correos con IA?", "Sí como ayuda: la IA prepara un borrador a partir de tus respuestas tipo y tú lo revisas y lo envías. Si algún día un asistente contesta solo a tus clientes, tiene que avisar de que es una IA."],
    ["¿Qué hago con los mensajes fuera de horario?", "Activa el mensaje de ausencia en WhatsApp Business y la respuesta automática en el correo, con la hora a la que vuelves a atender. Y si tu web deja reservar online, tus clientes no tienen que esperar a que contestes."],
  ],
  cierre: `Sigue leyendo: <a href="que-automatizar-negocio-pequeno.html">qué automatizar en un negocio pequeño</a>, <a href="inteligencia-artificial-negocio-pequeno.html">inteligencia artificial para un negocio pequeño</a> y <a href="automatizaciones.html">automatizaciones para tu negocio</a>.`,
},
];
