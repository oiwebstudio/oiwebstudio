/**
 * Artículo del día de seo-diario (Oier 15/12/2026: «pon nuestra web como automatizar gracias a la IA tareas
 * repetitivas y también blogs»). Un artículo nuevo cada día; se añade aquí y gen-articulos-nuevos.mjs lo publica.
 * Reglas: IA solo lo que funciona hoy; sin cifras sin fuente; precios solo de precios.html; FAQ visible = JSON-LD.
 * Imagen: ninguna que ya lleve otro de los diez últimos artículos (hay más en web/assets/stock y en las *-desk), y el alt dice lo que se ve en la foto.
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
  img: "stock/art-redes-sociales", min: 4,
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
/* ------------------------------------------------------------------ 17/12/2026 · Web «No segura» */
{
  slug: "web-no-segura-https-certificado-negocio",
  fecha: "2026-12-17",
  bodyClass: "ia-pg",
  title: "Web «No segura»: qué es el https y cómo arreglarlo",
  headline: "Tu web aparece como «No segura»: qué significa y cómo arreglarlo",
  desc: "Por qué el navegador marca tu web como «No segura», qué es el certificado https y cómo revisarlo en cinco minutos. Guía para negocios pequeños de Gipuzkoa.",
  ogdesc: "Qué significa el aviso «No segura» en una web de negocio, qué es el certificado https y cómo comprobar y arreglar el tuyo paso a paso.",
  keywords: "web no segura, https negocio, certificado ssl web, aviso no seguro chrome, arreglar web no segura, pagina web segura negocio pequeño",
  crumb: "Web «No segura»",
  h1: "Tu web aparece como «No segura»: qué hacer",
  lede: "Un cliente abre tu web desde el móvil y el navegador le dice «No seguro» junto a tu dirección. No hace falta que te hayan hackeado: casi siempre es que falta un certificado. Te cuento cómo comprobarlo y arreglarlo.",
  img: "stock/sec-pan-2", min: 4,
  area: ["Gipuzkoa"],
  cuerpo: `
<h2 id="que-es">Qué significa «No seguro»</h2>
<p>Las direcciones de web empiezan por <strong>http</strong> o por <strong>https</strong>. La «s» final indica que la conexión va cifrada con un certificado: lo que escribe tu cliente (un nombre, un teléfono, un mensaje) no viaja a la vista de cualquiera. Cuando una web carga solo por http, los navegadores como Chrome lo marcan como «No seguro», sobre todo si hay un formulario. No quiere decir que tu web tenga un virus: quiere decir que la conexión no está protegida.</p>
<p>Para una persona que no te conoce, un aviso así justo antes de pedirte una cita o una mesa resta confianza. Es de lo primero que arreglaría.</p>

<h2 id="comprobar">Paso 1 · Comprueba el tuyo en un minuto</h2>
<ul class="check">
<li>Abre tu web en el móvil, escribiendo la dirección a mano. Mira si junto a ella hay un candado o el aviso «No seguro».</li>
<li>Prueba las dos formas: con y sin «www». Las dos tienen que acabar en la misma dirección con https.</li>
<li>Prueba también <strong>http://</strong> delante: debería saltar solo a https.</li>
<li>Entra en una página interior (contacto, carta, precios) y mira si el candado sigue ahí.</li>
</ul>

<h2 id="causas">Paso 2 · Causas habituales</h2>
<ul class="check">
<li><strong>No hay certificado.</strong> Webs antiguas o alojamientos baratos que nunca lo activaron.</li>
<li><strong>Certificado caducado.</strong> Los certificados se renuevan; si nadie lo vigila, un día caducan y el navegador muestra una página roja de advertencia.</li>
<li><strong>Contenido mixto.</strong> La web tiene https, pero alguna imagen, tipografía o script se carga todavía por http y el candado desaparece.</li>
<li><strong>Sin redirección.</strong> Existen las dos versiones (http y https) y Google puede encontrar la antigua.</li>
</ul>

<h2 id="arreglar">Paso 3 · Cómo se arregla</h2>
<p>La mayoría de alojamientos actuales ofrecen certificados gratuitos (por ejemplo, de Let's Encrypt) que se activan desde el panel. Los pasos, en orden:</p>
<ul class="check">
<li>Activa el certificado en tu alojamiento para tu dominio, con y sin «www».</li>
<li>Redirige todo http a https, en una sola dirección final.</li>
<li>Cambia en la web las direcciones de imágenes y enlaces internos de http a https.</li>
<li>Si usas Google Business Profile, redes o tarjetas, pon en ellos la dirección con https.</li>
<li>Apunta la fecha de renovación o comprueba que se renueva sola.</li>
</ul>
${consejo("Si tu web la hizo otra persona y no sabes dónde está alojada, mira primero quién tiene el dominio. Es la llave de todo lo demás: lo cuento en la guía de dominio, alojamiento y correo.")}

<h2 id="negocio">Por qué importa a un negocio local</h2>
<p>Un ejemplo inventado: una casa rural de Tolosaldea con un formulario de solicitud de reserva. Si la web sale como «No segura», quien quiere reservar desde el móvil duda justo en el paso en que tiene que dejar su teléfono. Con https y un candado, esa duda desaparece. Además, Google prefiere en general las direcciones https, así que también ayuda a que te encuentren.</p>
<p>En mis webs el https va incluido y la web queda publicada así; está en la <a href="mantenimiento-web-al-dia.html">cuota de mantenimiento</a>, cuyo precio tienes en <a href="precios.html">precios</a>. Lo que falta de la lista de una web que da confianza lo resumo en <a href="que-debe-tener-web-negocio-local.html">qué debe tener la web de un negocio local</a>.</p>
${tabla(["Lo que ves", "Qué pasa", "Qué hacer"], [
  ["«No seguro» junto a la dirección", "La web carga por http", "Activar certificado y redirigir a https"],
  ["Página roja de advertencia", "Certificado caducado", "Renovarlo y vigilar la fecha"],
  ["Candado tachado o aviso en la web", "Contenido mixto", "Cambiar imágenes y enlaces a https"],
  ["Dos direcciones que cargan", "Falta la redirección", "Dejar una sola dirección final"],
])}
${cta("¿Quieres saber cómo está la tuya?", "Dime la dirección de tu web y te digo, sin compromiso, si tiene https bien puesto y qué más conviene revisar.", "Pedir una muestra gratis")}
`,
  faq: [
    ["¿«No seguro» significa que me han hackeado?", "No necesariamente. Casi siempre significa que la web carga por http, sin certificado, o que el certificado ha caducado. Aun así conviene arreglarlo cuanto antes."],
    ["¿Cuánto cuesta un certificado https?", "Muchos alojamientos incluyen certificados gratuitos que se activan desde el panel. Lo importante es que esté activo, bien redirigido y que se renueve."],
    ["¿Puedo perder visitas por no tener https?", "Puede restarte confianza al visitante, sobre todo si hay formularios, y Google prefiere en general las direcciones https. No prometo posiciones, pero es una de las primeras cosas a dejar bien."],
  ],
  cierre: `Sigue leyendo: <a href="dominio-alojamiento-correo-profesional.html">dominio, alojamiento y correo profesional</a>, <a href="que-debe-tener-web-negocio-local.html">qué debe tener la web de un negocio local</a> y <a href="mantenimiento-web-al-dia.html">mantenimiento web al día</a>.`,
},
/* ------------------------------------------------------------------ 18/12/2026 · Recordatorios de cita */
{
  slug: "recordatorios-de-cita-menos-ausencias-negocio",
  fecha: "2026-12-18",
  bodyClass: "ia-pg",
  title: "Recordatorios de cita: menos ausencias sin perseguir a nadie",
  headline: "Recordatorios de cita: cómo evitar que te dejen plantado sin perseguir a nadie",
  desc: "Cómo recordar las citas sin escribir una a una: confirmación al reservar, aviso por correo y un WhatsApp tipo. Guía para negocios de Gipuzkoa.",
  ogdesc: "Confirmación al reservar, aviso previo por correo y un mensaje de WhatsApp preparado: así reduces las citas en las que nadie aparece, en un negocio pequeño.",
  keywords: "recordatorio de cita cliente, evitar ausencias citas, no se presentan a la cita, recordatorios automaticos negocio, confirmar citas whatsapp, automatizar tareas repetitivas negocio pequeño",
  crumb: "Recordatorios de cita",
  h1: "Recordatorios de cita: menos ausencias sin perseguir a nadie",
  lede: "Tienes un hueco reservado, te preparas, y la persona no aparece ni avisa. Pasa en peluquerías, clínicas, talleres y restaurantes. Casi siempre no es mala fe: se les olvidó. Te cuento cómo recordárselo sin llamar a nadie.",
  img: "stock/sec-pelu-3", min: 4,
  area: ["Gipuzkoa"],
  cuerpo: `
<h2 id="por-que">Por qué se olvidan las citas</h2>
<p>Quien reserva con dos semanas de margen lo apunta en su cabeza, y a los tres días ya no está ahí. Un recordatorio a tiempo cuesta unos segundos y te ahorra un hueco vacío, que en un negocio pequeño es una hora de trabajo sin cobrar.</p>

<h2 id="paso1">Paso 1 · Que la confirmación salga en el momento de reservar</h2>
<p>El primer recordatorio es la propia confirmación: día, hora, dirección y cómo cambiarla o cancelarla. Si reservan desde tu web, el aviso por correo debería salir solo; si reservan por teléfono o WhatsApp, mándalo tú con un mensaje tipo que ya tengas guardado.</p>
<p>Un ejemplo inventado: en una peluquería de Ordizia, cada cita lleva un mensaje de confirmación con una línea final: «Si no puedes venir, avísame y te cambio el hueco». Esa frase da permiso para cancelar, y una cancelación a tiempo es mucho mejor que una ausencia.</p>

<h2 id="paso2">Paso 2 · Un aviso el día anterior o el mismo día</h2>
<p>Dos formas que funcionan hoy sin programar nada:</p>
<ul class="check">
<li><strong>Calendario con notificación:</strong> si apuntas las citas en Google Calendar y añades al cliente como invitado, le llega un aviso por correo antes del evento.</li>
<li><strong>WhatsApp con respuesta rápida:</strong> guardas un mensaje tipo («Hola, te recuerdo tu cita mañana a las…») y lo envías a cada cliente de mañana en cinco minutos al final del día. Es manual, pero lleva poco tiempo y se nota.</li>
</ul>
${consejo("Pide siempre una respuesta corta («responde OK si vienes»). Si no contestan, sabes a quién llamar y puedes ofrecer ese hueco a otra persona.")}

<h2 id="ia">Dónde ayuda la IA y dónde no</h2>
<p>La IA sirve para <strong>redactar</strong> el mensaje tipo en tu tono, en castellano o en euskera, y para proponerte variantes (más cercano, más formal). Lo que no conviene es dejar que escriba sola a tus clientes: revísalo una vez y guárdalo. Tampoco pegues en una IA nombres ni teléfonos de clientes sin saber dónde se guardan esos datos.</p>
<p>Hoy, los avisos automáticos de mis reservas van por correo; los recordatorios por WhatsApp o SMS no forman parte de lo que ofrezco. Lo que sí está hecho lo tienes en <a href="automatizaciones.html">automatizaciones</a>.</p>

<h2 id="paso3">Paso 3 · Una norma clara de cambios</h2>
<p>Escribe en tu web y en la confirmación hasta cuándo se puede cambiar una cita («hasta 24 horas antes»). Una regla visible evita discusiones y hace que la gente avise. Si tu web aún no lo dice, <a href="reservas-online-sin-comisiones.html">reservar online sin comisiones</a> y <a href="que-debe-tener-web-negocio-local.html">qué debe tener la web de un negocio local</a> te dicen por dónde empezar.</p>
${tabla(["Momento", "Qué mandas", "Cómo"], [
  ["Al reservar", "Confirmación con día, hora y cómo cambiarla", "Correo automático o mensaje guardado"],
  ["Día anterior", "Recordatorio corto con «responde OK»", "WhatsApp con texto guardado o invitación de calendario"],
  ["Sin respuesta", "Llamada breve y hueco libre si no viene", "Tú, en dos minutos"],
])}
${cta("¿Quieres ver qué podrías automatizar tú?", "Dime a qué negocio te dedicas y te enseño, sin compromiso, qué tareas repetidas se pueden quitar de en medio.", "Pedir una muestra gratis")}
`,
  faq: [
    ["¿Cómo evito que mis clientes no se presenten a la cita?", "Confirma al reservar, manda un aviso corto el día anterior pidiendo una respuesta y deja claro hasta cuándo se puede cambiar. Con eso se reducen las ausencias por olvido."],
    ["¿Puedo mandar recordatorios por WhatsApp gratis?", "Sí, a mano: con WhatsApp Business guardas un mensaje tipo como respuesta rápida y lo envías a cada cliente. Es gratis y lleva pocos minutos al día."],
    ["¿Puede la IA escribir los recordatorios?", "Puede redactar el mensaje tipo en tu tono y en el idioma que quieras. Revísalo tú una vez y no le des datos personales de clientes sin saber dónde se guardan."],
  ],
  cierre: `Sigue leyendo: <a href="contestar-whatsapp-correos-negocio-pequeno.html">contestar WhatsApp y correos sin perder el día</a>, <a href="que-automatizar-negocio-pequeno.html">qué automatizar en un negocio pequeño</a> y <a href="automatizaciones.html">automatizaciones para negocios</a>.`,
},
/* ------------------------------------------------------------------ 19/12/2026 · Publicar una web */
{
  slug: "como-publicar-pagina-web-negocio-checklist",
  fecha: "2026-12-19",
  bodyClass: "ia-pg",
  title: "Cómo publicar una página web: checklist antes y después",
  headline: "Cómo publicar una página web para tu negocio: checklist antes y después",
  desc: "Qué comprobar antes de publicar tu web (dominio, https, móvil, datos) y qué hacer después (Google, ficha, sitemap). Guía para negocios de Gipuzkoa.",
  ogdesc: "Checklist para publicar la web de tu negocio: dominio, https, móvil y datos antes; Search Console, ficha de Google y sitemap después.",
  keywords: "como publicar una pagina web, publicar web negocio, subir una web a internet, que hacer despues de publicar una web, dar de alta web en google, search console negocio",
  crumb: "Cómo publicar una página web",
  h1: "Cómo publicar una página web para tu negocio",
  lede: "Tener la web hecha no es lo mismo que tenerla publicada y encontrable. Esta checklist es la que repasaría yo antes de darle al botón y los pasos de después para que Google se entere de que existe.",
  img: "stock/sec-flor-2", min: 4,
  area: ["Gipuzkoa"],
  cuerpo: `
<h2 id="antes">Antes de publicar: seis comprobaciones</h2>
<ul class="check">
<li><strong>Dominio a tu nombre.</strong> Que el dominio esté registrado a tu nombre o al de tu empresa, no al de quien te hizo la web. Es lo que te permite cambiar de proveedor sin perder la dirección. Más en <a href="dominio-alojamiento-correo-profesional.html">dominio, alojamiento y correo profesional</a>.</li>
<li><strong>https activo.</strong> Abre la web y mira que el candado aparece sin avisos. Si sale «No segura», lo tienes en <a href="web-no-segura-https-certificado-negocio.html">qué hacer con una web No segura</a>.</li>
<li><strong>Móvil primero.</strong> Ábrela en tu teléfono: ¿se lee sin hacer zoom?, ¿el teléfono y el WhatsApp se tocan y llaman?, ¿el menú se cierra?</li>
<li><strong>Datos reales.</strong> Dirección, horario, teléfono y correo, revisados letra a letra y tal como aparecen en tu ficha de Google. Una diferencia pequeña confunde al cliente y a Google.</li>
<li><strong>Textos y fotos propios.</strong> Sin «lorem ipsum» y sin fotos que no tengas derecho a usar. Una foto real de tu local vale más que una de banco de imágenes.</li>
<li><strong>Aviso legal y privacidad.</strong> Si hay formulario, reservas o cookies de medición, la web tiene que decir quién eres y qué haces con los datos.</li>
</ul>

<h2 id="dia">El día de publicar</h2>
<p>Publicar es apuntar tu dominio al sitio donde vive la web. Suele ser un cambio de DNS que tarda desde unos minutos hasta unas horas en verse en todas partes. Mientras tanto, <strong>no toques el correo</strong>: si el dominio ya tenía correo, comprueba antes que los registros de correo se mantienen, o dejarás de recibir mensajes.</p>
<p>Un ejemplo inventado: una carpintería de Ordizia cambia su web vieja por una nueva. Antes de mover nada, apunta en un papel dónde está el dominio y cómo se llama el correo. Así, si algo se tuerce, sabe qué volver a poner.</p>

<h2 id="despues">Después de publicar: lo que ayuda a que te encuentren</h2>
<ul class="check">
<li><strong>Google Search Console.</strong> Es gratuita. Das de alta tu dominio, subes el mapa del sitio (sitemap) y ves qué páginas ha leído Google y qué consultas te traen visitas.</li>
<li><strong>Ficha de Google.</strong> Pon la dirección de la web en tu ficha de Google Business Profile y revisa que nombre, dirección y teléfono coinciden con la web.</li>
<li><strong>Un título claro por página.</strong> «Peluquería en Tolosa | Nombre» dice más que «Inicio».</li>
<li><strong>Enlaces desde donde ya estás.</strong> Redes sociales, directorios y la firma del correo. Ahí empieza a ser conocida.</li>
</ul>
${consejo("No esperes resultados el primer día. Google tarda en leer una web nueva: unos días hasta unas semanas. Lo que sí controlas es que todo esté bien puesto desde el principio.")}

<h2 id="pasados">Una semana después</h2>
<p>Entra en Search Console y mira si las páginas importantes aparecen como indexadas. Prueba el formulario o la reserva tú mismo con un dato falso y comprueba que te llega el aviso. Pregunta a dos clientes si les ha costado encontrar algo. Si la web se hizo «para que quede bonita» y no para que trabaje, <a href="que-debe-tener-web-negocio-local.html">qué debe tener la web de un negocio local</a> te da la lista de lo que suele faltar.</p>
${tabla(["Cuándo", "Qué haces", "Para qué"], [
  ["Antes", "Dominio a tu nombre, https, móvil, datos y legal", "Que no haya sustos al abrir"],
  ["El día", "Apuntar el dominio y cuidar el correo", "Que la web y los mensajes sigan funcionando"],
  ["Después", "Search Console, ficha de Google y enlaces", "Que Google y tus clientes te encuentren"],
])}
${cta("¿Quieres que te la deje publicada y comprobada?", "Dime qué negocio tienes y te enseño, sin compromiso, cómo quedaría tu web.", "Pedir una muestra gratis")}
`,
  faq: [
    ["¿Cuánto tarda en aparecer mi web en Google?", "Depende: desde unos días hasta unas semanas. Dar de alta el dominio en Google Search Console y subir el sitemap ayuda a que la lea antes, pero nadie puede prometer una posición."],
    ["¿Necesito Google Search Console?", "No es obligatoria, pero es gratuita y te dice qué páginas ha leído Google y por qué consultas te encuentran. Para un negocio local es la herramienta más útil después de publicar."],
    ["¿Qué pasa con mi correo cuando publico la web?", "Si el dominio ya tenía correo, comprueba antes de cambiar nada que sus registros se mantienen. Un cambio mal hecho puede dejarte sin recibir mensajes unas horas."],
  ],
  cierre: `Sigue leyendo: <a href="como-crear-pagina-web-negocio-paso-a-paso.html">cómo crear una página web para tu negocio paso a paso</a>, <a href="dominio-alojamiento-correo-profesional.html">dominio, alojamiento y correo profesional</a> y <a href="que-debe-tener-web-negocio-local.html">qué debe tener la web de un negocio local</a>.`,
},
/* ------------------------------------------------------------------ 20/12/2026 · Web lenta */
{
  slug: "web-lenta-por-que-y-que-hacer-negocio",
  fecha: "2026-12-20",
  bodyClass: "ia-pg",
  title: "Web lenta: por qué tarda en cargar y qué hacer",
  headline: "Web lenta: por qué tarda en cargar y qué puedes hacer en tu negocio",
  desc: "Por qué la web de tu negocio tarda en abrir en el móvil (fotos pesadas, plugins, alojamiento) y qué hacer: cómo medirla y arreglarla paso a paso.",
  ogdesc: "Fotos pesadas, demasiados plugins o un alojamiento flojo: cómo medir tu web y qué arreglar primero para que cargue rápido en el móvil.",
  keywords: "web lenta, mi web tarda en cargar, velocidad de una web, mejorar velocidad web negocio, fotos pesadas web, pagespeed insights negocio",
  crumb: "Web lenta",
  h1: "Web lenta: por qué tarda en cargar y qué hacer",
  lede: "Si tu web tarda en abrirse en el móvil, el cliente no se queda a esperar: pulsa atrás y llama al siguiente. Casi siempre la causa es una de tres, y las tres se pueden comprobar en diez minutos.",
  img: "stock/sec-cafe-2", min: 4,
  area: ["Gipuzkoa"],
  cuerpo: `
<h2 id="medir">Paso 1 · Mídela antes de tocar nada</h2>
<p>Abre la web <strong>en tu móvil con datos</strong>, no con el wifi del negocio, y cuenta hasta cuándo ves el texto y puedes tocar un botón. Después pásale la herramienta gratuita PageSpeed Insights de Google: te da una nota para móvil y una lista de lo que más pesa. No hace falta entender todo; mira solo los tres primeros avisos.</p>

<h2 id="causas">Las tres causas más habituales</h2>
<ul class="check">
<li><strong>Fotos demasiado pesadas.</strong> Una foto de cámara subida tal cual puede pesar varios megas. En una web basta una versión redimensionada al tamaño que se ve y en un formato moderno (WebP o AVIF).</li>
<li><strong>Demasiados añadidos.</strong> Plugins, chats, mapas, vídeos y contadores que cargan al abrir la página. Cada uno suma peso aunque no lo veas. Deja los que de verdad usas.</li>
<li><strong>Alojamiento flojo o mal configurado.</strong> Si el servidor tarda en responder, no hay foto que lo salve. Más en <a href="dominio-alojamiento-correo-profesional.html">dominio, alojamiento y correo profesional</a>.</li>
</ul>
<p>Un ejemplo inventado: una pastelería de Tolosa tiene en la portada diez fotos de tartas de varios megas cada una. Al reducirlas y dejar que las de más abajo carguen solo cuando se llega a ellas, la portada se abre mucho antes sin cambiar el diseño.</p>

<h2 id="arreglar">Paso 2 · Arréglalo por orden</h2>
<ol>
<li>Reduce las fotos de la portada primero: es lo que se ve antes y lo que más pesa.</li>
<li>Quita lo que no uses: plugins sin función, vídeos que arrancan solos, widgets repetidos.</li>
<li>Pon las imágenes de más abajo con carga diferida, para que no se descarguen hasta que se necesitan.</li>
<li>Vuelve a medir en el móvil y compara con la nota de antes.</li>
</ol>
${consejo("Cambia una cosa cada vez y mide. Si cambias cinco a la vez, no sabrás cuál ha funcionado.")}

<h2 id="mantener">Paso 3 · Que no vuelva a pasar</h2>
<p>Una web se vuelve lenta poco a poco: cada foto nueva, cada añadido. Fíjate una regla: toda foto se reduce antes de subirla. Y revisa la velocidad de vez en cuando; es parte de <a href="mantenimiento-web-al-dia.html">mantener la web al día</a>. La velocidad también cuenta para que te encuentren, pero es solo una parte: <a href="seo-posicionamiento-google.html">cómo funciona el posicionamiento en Google</a> lo explica entero, y no se puede prometer una posición.</p>
${tabla(["Síntoma", "Causa probable", "Qué hacer"], [
  ["La portada tarda en aparecer", "Fotos pesadas", "Reducirlas y usar WebP"],
  ["Se mueve todo al cargar", "Añadidos que llegan tarde", "Quitar los que no uses"],
  ["Todo va lento, también el panel", "Alojamiento", "Revisar el servidor"],
])}
${cta("¿Quieres que mire tu web?", "Dime cuál es y te cuento, sin compromiso, qué la frena y cómo quedaría una versión rápida.", "Pedir una muestra gratis")}
`,
  faq: [
    ["¿Qué tiempo de carga es razonable?", "No hay un número mágico: lo importante es que el móvil muestre el contenido y se pueda tocar sin esperas largas. Mídelo con PageSpeed Insights y compara contigo mismo antes y después."],
    ["¿Una web lenta me hace perder posiciones en Google?", "La velocidad es una parte de la experiencia que Google tiene en cuenta, pero no puede prometerse ninguna posición. Lo seguro es que una web lenta hace perder clientes que se van antes de leerla."],
    ["¿Puedo arreglarlo yo sin saber de webs?", "Lo más importante, reducir las fotos antes de subirlas y quitar añadidos que no uses, sí. Si el problema es el alojamiento o el diseño, conviene que lo mire quien la mantiene."],
  ],
  cierre: `Sigue leyendo: <a href="mantenimiento-web-al-dia.html">mantener la web al día</a>, <a href="que-debe-tener-web-negocio-local.html">qué debe tener la web de un negocio local</a> y <a href="web-no-segura-https-certificado-negocio.html">qué hacer con una web No segura</a>. Y si vas a cambiarla entera, antes lee <a href="renovar-pagina-web-sin-perder-google.html">cómo renovar la web sin perder lo que tienes en Google</a>.`,
},
/* ------------------------------------------------------------------ 21/12/2026 · Presupuestos */
{
  slug: "presupuestos-mas-rapidos-negocio-pequeno",
  fecha: "2026-12-21",
  bodyClass: "ia-pg",
  title: "Hacer presupuestos más rápido con IA: guía",
  headline: "Cómo hacer presupuestos más rápido en un negocio pequeño, con y sin IA",
  desc: "Plantilla, lista de precios y un borrador con IA que tú revisas: cómo mandar presupuestos en minutos en un taller, una reforma o un catering.",
  ogdesc: "Lista de precios, plantilla y borrador con IA revisado por ti: cómo mandar presupuestos antes en un negocio pequeño de Gipuzkoa.",
  keywords: "hacer presupuestos rapido, presupuestos con ia, plantilla de presupuesto negocio, automatizar presupuestos, automatizar tareas repetitivas negocio pequeño",
  crumb: "Presupuestos más rápidos",
  h1: "Cómo hacer presupuestos más rápido",
  lede: "Llegas a casa a las ocho y te quedan tres presupuestos por escribir. Se quedan para el sábado, y para entonces el cliente ya ha pedido otro. Casi todo lo que escribes en ellos se repite: te cuento cómo dejarlo preparado y qué puede hacer la IA.",
  img: "stock/sec-taller-3", min: 4,
  area: ["Gipuzkoa"],
  cuerpo: `
<h2 id="lista">Paso 1 · Haz tu lista de precios una sola vez</h2>
<p>Abre tus últimos diez presupuestos y apunta en una hoja de cálculo las líneas que se repiten: el concepto, la unidad (hora, metro, pieza, persona), tu precio sin IVA y una frase que explique qué incluye. No hace falta que esté todo; con las líneas que más salen ya has quitado casi todo el trabajo de pensar.</p>
<p>Pon al lado la fecha en que revisaste cada precio. Un precio viejo copiado deprisa sale caro.</p>

<h2 id="plantilla">Paso 2 · Una plantilla con lo que nunca cambia</h2>
<p>En un documento o en tu programa de facturación, deja fijo lo que va en todos:</p>
<ul class="check">
<li><strong>Tus datos y los del cliente</strong>, número de presupuesto y fecha.</li>
<li><strong>Las líneas</strong>, con cantidad, precio e IVA desglosado.</li>
<li><strong>Qué no incluye.</strong> Es lo que más discusiones ahorra después.</li>
<li><strong>Plazo, forma de pago y hasta cuándo vale</strong> el presupuesto.</li>
<li><strong>Cómo se acepta:</strong> una respuesta por escrito con «de acuerdo» y la fecha.</li>
</ul>
<p>Algunos oficios tienen norma propia sobre presupuestos, como los talleres de reparación de automóviles (Real Decreto 1457/1986). Comprueba la de tu sector antes de fijar la plantilla.</p>

<h2 id="datos">Paso 3 · Pide los datos una sola vez</h2>
<p>La mayor parte del tiempo no se va en escribir, sino en preguntar. Ten un mensaje guardado, o un formulario en tu web, con las cuatro o cinco cosas que siempre necesitas: qué hay que hacer, dónde, medidas, fotos y para cuándo. En WhatsApp Business puedes guardarlo como respuesta rápida; lo explico en <a href="contestar-whatsapp-correos-negocio-pequeno.html">contestar WhatsApp y correos sin perder el día</a>.</p>

<h2 id="ia">Dónde ayuda la IA</h2>
<p>Con la lista y la plantilla hechas, un asistente de IA puede convertir tus notas, incluso las que dictas al móvil al salir de la visita, en un borrador ordenado y bien escrito, en castellano o en euskera. Un ejemplo inventado: en una empresa de reformas de Ordizia, quien visita la obra dicta «baño, quitar bañera, plato de ducha, alicatar dos paredes», y el borrador sale con esas líneas para ponerles medidas y precio de la lista.</p>
<ul class="check">
<li><strong>Los precios salen de tu lista, no de la IA.</strong> Si le dejas inventar uno, lo hará.</li>
<li><strong>Tú revisas y envías.</strong> Sumas, medidas, IVA y condiciones se miran siempre.</li>
<li><strong>Sin datos personales de más.</strong> Para redactar las líneas no necesita el nombre, el teléfono ni la dirección del cliente.</li>
</ul>
${consejo("Prueba con un presupuesto que ya enviaste: mira cuánto tardas en corregir el borrador frente a escribirlo de cero. Si no ahorras, quédate con la plantilla.")}

<h2 id="seguir">Paso 4 · Que no se enfríen</h2>
<p>Apunta cada presupuesto enviado con una fecha para volver a preguntar, a los cuatro o cinco días. Basta una columna en la misma hoja o un aviso en el calendario del móvil, y un mensaje corto: «¿Te ha llegado? Si tienes alguna duda, me dices». En <a href="que-automatizar-negocio-pequeno.html">qué automatizar en un negocio pequeño</a> cuento el orden en el que yo empezaría, y en <a href="automatizaciones.html">automatizaciones</a>, lo que monto yo hoy.</p>
${tabla(["Parte del presupuesto", "Cómo lo resuelves", "¿Usa IA?"], [
  ["Precios", "Una lista propia con fecha de revisión", "No"],
  ["Datos del cliente", "Mensaje guardado o formulario en tu web", "No"],
  ["Redacción de las líneas", "Borrador a partir de tus notas, revisado por ti", "Opcional"],
  ["Seguimiento", "Fecha en el calendario y mensaje corto", "No"],
])}
${cta("¿Te piden presupuestos por la web?", "Dime a qué te dedicas y te enseño cómo quedaría una web que te deje los datos ya ordenados.", "Pedir una muestra gratis")}
`,
  faq: [
    ["¿Puede la IA hacer el presupuesto entero?", "No la dejaría sola. Puede ordenar tus notas y redactar las líneas, pero los precios, las medidas, el IVA y las condiciones los tienes que comprobar tú antes de enviarlo."],
    ["¿Necesito un programa de pago?", "Para empezar no: una hoja de cálculo con tus precios y un documento como plantilla bastan. Si ya usas un programa de facturación, mira si permite guardar conceptos y plantillas."],
    ["¿Cuánto tiempo debe valer un presupuesto?", "El que tú pongas por escrito, salvo que tu sector marque un mínimo. Pon siempre la fecha límite para no tener que mantener un precio de hace meses."],
  ],
  cierre: `Sigue leyendo: <a href="contestar-whatsapp-correos-negocio-pequeno.html">contestar WhatsApp y correos sin perder el día</a>, <a href="recordatorios-de-cita-menos-ausencias-negocio.html">recordatorios de cita</a> y <a href="que-automatizar-negocio-pequeno.html">qué automatizar en un negocio pequeño</a>.`,
},
/* ------------------------------------------------------------------ 22/12/2026 · Renovar la web */
{
  slug: "renovar-pagina-web-sin-perder-google",
  fecha: "2026-12-22",
  bodyClass: "ia-pg",
  title: "Renovar tu página web sin perder lo que tienes en Google",
  headline: "Cómo renovar la web de tu negocio sin perder lo que ya tienes en Google",
  desc: "Antes de cambiar de web: qué apuntar, qué direcciones conservar, redirecciones 301 y qué revisar después para no desaparecer de Google.",
  ogdesc: "Lista de lo que hay que apuntar, conservar y redirigir antes de cambiar la web de un negocio, y qué revisar en las semanas siguientes.",
  keywords: "renovar pagina web, rediseño web sin perder posicionamiento, cambiar de web negocio, redireccion 301, actualizar web antigua",
  crumb: "Renovar la web",
  h1: "Cómo renovar tu web sin perder lo que tienes en Google",
  lede: "La web tiene años, en el móvil se ve mal y quieres una nueva. Antes de apagar la vieja conviene saber qué te está trayendo ya: hay direcciones, textos y enlaces que Google conoce y que se pueden perder en una tarde. Te cuento cómo cambiarla sin ese susto.",
  img: "stock/sec-rest-2", min: 4,
  area: ["Gipuzkoa"],
  cuerpo: `
<h2 id="apunta">Paso 1 · Apunta lo que funciona hoy</h2>
<p>Si tienes <strong>Search Console</strong> (es gratis, de Google), abre el informe de rendimiento y exporta las páginas y las búsquedas de los últimos meses. Si no lo tienes, date de alta antes de tocar nada: hay una guía paso a paso en <a href="como-publicar-pagina-web-negocio-checklist.html">cómo publicar una web</a>. Después anota a mano:</p>
<ul class="check">
<li><strong>Todas las direcciones</strong> de la web actual (las encuentras en el menú, en el mapa del sitio si lo hay y en el propio informe).</li>
<li><strong>Las que reciben visitas</strong>, aunque sean pocas.</li>
<li><strong>Quién te enlaza:</strong> la ficha de Google, redes, asociaciones de comerciantes, directorios, la carta en un QR impreso.</li>
<li><strong>Los textos y fotos que son tuyos</strong>, copiados en una carpeta.</li>
</ul>

<h2 id="conserva">Paso 2 · Conserva lo que no haga falta cambiar</h2>
<p>Si una dirección puede seguir igual, que siga igual. Y no cambies de dominio a la vez que de diseño si puedes evitarlo: juntas dos cambios y, si algo baja, no sabrás cuál ha sido. Los textos que ya responden a lo que busca tu cliente se mejoran, no se borran para dejar tres frases bonitas.</p>
<p>Un ejemplo inventado: un restaurante de Azpeitia estrena web y la página <em>/menu-del-dia</em> pasa a llamarse <em>/carta</em>. El QR de las mesas, la ficha de Google y un enlace de una guía gastronómica siguen apuntando a la antigua. Sin hacer nada, quien entre por ahí se encuentra un error.</p>

<h2 id="redirige">Paso 3 · Redirige cada dirección que cambie</h2>
<p>Google recomienda una <strong>redirección permanente (301)</strong> de cada dirección vieja a la nueva que la sustituye. Es una lista de dos columnas, antes y después, que quien haga la web configura en el servidor. Dos errores habituales:</p>
<ul class="check">
<li><strong>Mandar todo a la portada.</strong> Cada página vieja debe ir a la que habla de lo mismo.</li>
<li><strong>Quitar las redirecciones a las pocas semanas.</strong> Google aconseja mantenerlas al menos un año.</li>
</ul>
${consejo("Pide la lista de redirecciones por escrito antes de publicar. Si quien te hace la web no sabe de qué hablas, es el momento de preguntar más.")}

<h2 id="despues">Paso 4 · El día que se publica y las semanas siguientes</h2>
<p>Prueba las direcciones viejas una por una, desde el móvil y desde el QR impreso. Comprueba que la web nueva no se ha quedado con la etiqueta que pide a Google que no la muestre (es común mientras está en pruebas), que carga con <a href="web-no-segura-https-certificado-negocio.html">https</a> y envía el mapa del sitio en Search Console. Durante unas semanas mira el informe de páginas: los errores 404 son direcciones que se te han escapado. Que las posiciones se muevan unos días es normal.</p>
${tabla(["Antes de publicar", "Para qué", "Quién"], [
  ["Exportar datos de Search Console", "Saber qué tenías y poder comparar", "Tú o quien haga la web"],
  ["Lista de direcciones viejas y nuevas", "Preparar las redirecciones 301", "Quien haga la web"],
  ["Copia de textos y fotos", "No perder contenido propio", "Tú"],
  ["Prueba en el móvil y del QR", "Que nada lleve a un error", "Los dos"],
])}
<p>Si además la web actual tarda en cargar, mira <a href="web-lenta-por-que-y-que-hacer-negocio.html">por qué una web va lenta</a>. Y si dudas entre arreglar la que tienes o hacer otra, en <a href="precios.html">precios</a> está lo que cobro por cada cosa y en <a href="automatizaciones.html">automatizaciones</a> lo que puede hacer sola la web nueva, como recoger reservas.</p>
${cta("¿Quieres ver cómo quedaría la tuya?", "Pásame la dirección de tu web actual y te enseño, sin compromiso, una muestra de cómo podría ser.", "Pedir una muestra gratis")}
`,
  faq: [
    ["¿Perderé mi posición en Google al cambiar de web?", "Puede haber movimiento durante unas semanas y nadie puede prometer que no. El riesgo baja mucho si conservas las direcciones y los textos que funcionan y rediriges con un 301 las que cambien."],
    ["¿Qué es una redirección 301?", "Es una indicación del servidor de que una dirección se ha movido de forma permanente a otra. Quien entra en la antigua llega a la nueva y Google lo tiene en cuenta."],
    ["¿Tengo que cambiar de dominio para renovar la web?", "No. Puedes estrenar diseño con el mismo dominio y es lo más sencillo. Si necesitas cambiarlo, hazlo como un paso aparte y usa la herramienta de cambio de dirección de Search Console."],
  ],
  cierre: `Sigue leyendo: <a href="como-publicar-pagina-web-negocio-checklist.html">publicar una web</a>, <a href="web-lenta-por-que-y-que-hacer-negocio.html">web lenta</a> y <a href="contacto.html">pedir una muestra</a>.`,
},
/* ------------------------------------------------------------------ 23/12/2026 · Facturas de proveedores */
{
  slug: "ordenar-facturas-proveedores-negocio-pequeno",
  fecha: "2026-12-23",
  bodyClass: "ia-pg",
  title: "Ordenar las facturas de proveedores sin perder el domingo",
  headline: "Cómo ordenar las facturas de proveedores en un negocio pequeño, con ayuda de la IA",
  desc: "Un sitio único para las facturas, foto el mismo día, una hoja sencilla y la IA leyendo los datos con tu revisión. Guía para negocios de Gipuzkoa.",
  ogdesc: "Cómo dejar de buscar facturas a fin de trimestre: un solo sitio, foto al llegar, una hoja y la IA que propone los datos para que tú los revises.",
  keywords: "ordenar facturas negocio, automatizar facturas con ia, facturas proveedores pequeño negocio, escanear facturas movil, facturas para la gestoria, automatizar tareas repetitivas",
  crumb: "Facturas de proveedores",
  h1: "Ordenar las facturas sin perder el domingo",
  lede: "Una llega por correo, otra viene dentro de la caja del pedido, la tercera está en la guantera. Cuando la gestoría las pide, toca una tarde de buscar y teclear. Esta guía te cuenta cómo juntarlas según llegan y qué parte puede hacer una IA por ti.",
  img: "stock/sec-cafe-1", min: 4,
  area: ["Gipuzkoa"],
  cuerpo: `
<h2 id="sitio">Paso 1 · Un solo sitio para todas</h2>
<p>Antes de automatizar nada, decide dónde va a vivir cada factura. Basta con una carpeta en Google Drive o similar, con una subcarpeta por trimestre. Pide a los proveedores que te las manden a la misma dirección de correo y, en Gmail, crea un filtro que les ponga la etiqueta «Facturas»: así no se mezclan con los pedidos ni con la publicidad.</p>
<p>Un ejemplo inventado: una cafetería de Tolosa recibe el café y los lácteos con albarán en mano, la luz por correo y el envasado desde la web del proveedor. Tres caminos distintos, un único destino.</p>

<h2 id="foto">Paso 2 · La de papel, foto el mismo día</h2>
<p>El móvil ya escanea: la aplicación de Google Drive en Android y la de Notas del iPhone enderezan la hoja y la guardan en PDF. Hazlo al recibirla, antes de dejarla encima de la barra. Ponle siempre el nombre igual, por ejemplo <em>2026-12-23 · proveedor · importe</em>, y la encontrarás sin abrir nada.</p>
<p>Guarda también el papel y pregunta a tu gestoría cuánto tiempo y en qué condiciones puede bastar la copia: una foto no sustituye por sí sola al original.</p>
${consejo("Pide factura completa, con tus datos fiscales, y no solo el ticket. Con un ticket normalmente no se puede deducir el IVA; confírmalo con tu gestoría.")}

<h2 id="hoja">Paso 3 · Una hoja con cinco columnas</h2>
<p>No hace falta un programa nuevo para empezar. Una hoja de cálculo con fecha, proveedor, base, IVA y si está pagada ya contesta las dos preguntas de siempre: cuánto he gastado este trimestre y qué me queda por pagar. Si tu gestoría trabaja con un programa concreto, pregunta primero qué formato le viene bien.</p>

<h2 id="ia">Qué puede hacer la IA y qué no</h2>
<p>La parte pesada es copiar los datos. Las herramientas de IA actuales leen una foto o un PDF y proponen fecha, proveedor e importes, que caen en tu hoja. Funciona bien con facturas claras y falla más con papel arrugado, sellos encima o letra a mano. Por eso:</p>
<ul class="check">
<li><strong>Tú revisas cada línea</strong> antes de darla por buena, sobre todo importes e IVA.</li>
<li><strong>La IA no decide qué es deducible</strong> ni presenta impuestos: eso es de tu gestoría.</li>
<li><strong>Mira dónde acaban los datos</strong> antes de subir documentos a una herramienta cualquiera.</li>
</ul>
<p>Si quieres que la factura que llega al correo acabe sola en la carpeta y en la hoja, eso es una conexión a medida entre tu correo y tus hojas. Lo cuento en <a href="automatizaciones.html">automatizaciones</a>, y si me dices qué usas te doy el precio en 24 horas.</p>

<h2 id="rutina">La rutina que lo mantiene</h2>
${tabla(["Cuándo", "Qué haces", "Cuánto lleva"], [
  ["Al llegar", "Foto o reenvío a la carpeta", "Un momento"],
  ["Cada viernes", "Revisar los datos de la hoja y marcar lo pagado", "Un rato corto"],
  ["Fin de trimestre", "Compartir la carpeta y la hoja con la gestoría", "Un correo"],
])}
<p>Empieza solo con las facturas que te llegan por correo durante un mes. Cuando eso vaya rodado, añade las de papel. Si dudas por dónde empezar con otras tareas, en <a href="que-automatizar-negocio-pequeno.html">qué automatizar en un negocio pequeño</a> está el orden que yo seguiría.</p>
${cta("¿Quieres ver qué se puede conectar en tu negocio?", "Cuéntame cómo te llegan las facturas y qué usas hoy, y te enseño sin compromiso qué parte puede hacerse sola.", "Pedir una muestra gratis")}
`,
  faq: [
    ["¿Puede una IA meter mis facturas en una hoja de cálculo?", "Sí: puede leer la foto o el PDF y proponer fecha, proveedor e importes. Se equivoca a veces, sobre todo con papel arrugado o letra a mano, así que hay que revisar cada línea antes de darla por buena."],
    ["¿Vale una foto de la factura o tengo que guardar el papel?", "Guarda el papel salvo que tu gestoría te confirme en qué condiciones puede sustituirlo. La foto sirve para encontrarla y para pasar los datos, no reemplaza por sí sola al original."],
    ["¿Necesito un programa de facturación para esto?", "Para ordenar las facturas que recibes puedes empezar con una carpeta y una hoja de cálculo. Para las facturas que emites hay normas propias: consulta con tu gestoría qué programa te toca."],
  ],
  cierre: `Sigue leyendo: <a href="contestar-whatsapp-correos-negocio-pequeno.html">contestar WhatsApp y correos</a>, <a href="presupuestos-mas-rapidos-negocio-pequeno.html">presupuestos más rápidos</a> y <a href="contacto.html">pedir una muestra</a>.`,
},
/* ------------------------------------------------------------------ 24/12/2026 · Fotos para la web */
{
  slug: "fotos-para-la-web-de-tu-negocio-con-el-movil",
  fecha: "2026-12-24",
  bodyClass: "ia-pg",
  title: "Fotos para la web de tu negocio hechas con el móvil",
  headline: "Cómo hacer con el móvil las fotos para la web de tu negocio",
  desc: "Qué fotos necesita la web de un negocio, cómo hacerlas con el móvil, cómo enviarlas sin que pierdan calidad y qué permisos pedir antes de publicarlas.",
  ogdesc: "Qué fotos hacer, con qué luz, cómo mandarlas sin que se estropeen y qué no publicar. Guía para negocios de Gipuzkoa.",
  keywords: "fotos para web de negocio, hacer fotos con el movil para mi web, fotos de local para pagina web, fotos de producto con el movil",
  crumb: "Fotos para tu web",
  h1: "Fotos para tu web hechas con el móvil",
  lede: "Muchas webs de negocio se quedan paradas esperando las fotos. Con el móvil que llevas en el bolsillo y una mañana tranquila se puede sacar material muy digno. Esta guía te cuenta qué fotografiar, cómo hacerlo y qué revisar antes de publicarlo.",
  img: "stock/sec-pan-1", min: 4,
  area: ["Gipuzkoa"],
  cuerpo: `
<h2 id="lista">Paso 1 · Haz la lista antes de disparar</h2>
<p>Las fotos sirven para contestar lo que alguien se pregunta antes de ir: dónde es, cómo es por dentro, quién atiende y qué se vende. Con eso sale la lista:</p>
<ul class="check">
<li><strong>La fachada</strong>, tal como se ve llegando por la calle.</li>
<li><strong>El interior</strong>, desde la puerta y desde un rincón, sin cosas de paso por medio.</li>
<li><strong>Las personas</strong> que atienden, trabajando.</li>
<li><strong>Tres a seis productos o trabajos</strong> de los que más te piden.</li>
<li><strong>Las manos en el oficio</strong>: amasar, cortar, medir, montar.</li>
</ul>
<p>Un ejemplo inventado: una panadería de Beasain apunta fachada, mostrador a primera hora, el obrador, cuatro panes y la persona que hornea. Diez fotos bien hechas valen más que cien repetidas.</p>

<h2 id="luz">Paso 2 · La luz y el encuadre</h2>
<p>Limpia la lente con un paño: el móvil vive en bolsillos y la huella deja todo lechoso. Aprovecha la luz de día, cerca de la puerta o de una ventana, y apaga las luces amarillas si tiñen la escena. No uses el flash.</p>
<p>No amplíes con los dedos: acércate tú, o usa solo los objetivos que traiga el teléfono (0,5×, 2×…). Mantén las líneas rectas, deja aire alrededor de lo importante y haz cada foto dos veces, <strong>en horizontal y en vertical</strong>. En la web, el ordenador pide una forma y el móvil otra.</p>
${consejo("Ordena el encuadre antes, no después: fuera cajas, cables, bayetas y el calendario de la pared. Es el retoque más barato que hay.")}

<h2 id="envio">Paso 3 · Envíalas sin que se estropeen</h2>
<p>WhatsApp comprime las fotos al mandarlas como imagen. Para que lleguen enteras, envíalas <strong>como documento</strong>, o súbelas a una carpeta compartida. Manda los originales, sin filtros ni texto encima: recortar y ajustar para la web es un paso posterior.</p>
<p>Una vez en la web, cada foto tiene que ir reducida a su tamaño de uso. Si se sube tal cual sale del móvil, la página tarda en cargar; lo explico en <a href="web-lenta-por-que-y-que-hacer-negocio.html">por qué una web va lenta</a>.</p>

<h2 id="permisos">Paso 4 · Permisos y fotos ajenas</h2>
<p>Si sale alguien reconocible, pídele permiso antes, a clientes y a empleados, y mejor por escrito. Con menores, el permiso lo dan sus padres o tutores. Cuida también lo que se cuela: matrículas, pantallas con datos o una agenda abierta.</p>
<p>No uses fotos que encuentres en Google ni las que subió un cliente a una reseña sin pedírselas: tienen autor. Si te falta una imagen, mejor una tuya sencilla que una de banco que no es tu local.</p>

<h2 id="donde">Dónde van esas fotos</h2>
${tabla(["Sitio", "Qué foto funciona", "Forma"], [
  ["Portada de la web", "La mejor del local o del oficio", "Horizontal y vertical"],
  ["Ficha de Google", "Fachada, interior y productos", "La que salga natural"],
  ["Redes", "Las manos y el día a día", "Vertical"],
])}
<p>La misma sesión sirve para la web y para <a href="google-business-profile-guia.html">la ficha de Google</a>. Y cuando cambie algo (reforma, carta nueva, temporada), repite solo esas fotos.</p>
${cta("¿Quieres ver tus fotos puestas en una web?", "Mándame unas cuantas, aunque sean de prueba, y te enseño sin compromiso cómo quedaría tu negocio.", "Pedir una muestra gratis")}
<p>También puedes repasar <a href="automatizaciones.html">las tareas que se pueden automatizar</a> una vez la web esté en marcha.</p>
`,
  faq: [
    ["¿Sirve el móvil para las fotos de la web de mi negocio?", "En muchos casos sí, con la lente limpia, luz de día y sin ampliar con los dedos. Para un catálogo grande o producto con reflejos puede compensar un fotógrafo."],
    ["¿Cómo mando las fotos para que no pierdan calidad?", "Como documento en WhatsApp o en una carpeta compartida. Si se envían como imagen normal, la aplicación las comprime."],
    ["¿Puedo publicar fotos en las que salen clientes?", "Pide permiso antes a quien se le reconozca, mejor por escrito. Si es menor, el permiso lo dan sus padres o tutores. Si no lo tienes, encuadra sin que se le reconozca."],
  ],
  cierre: `Sigue leyendo: <a href="web-lenta-por-que-y-que-hacer-negocio.html">web lenta</a>, <a href="google-business-profile-guia.html">ficha de Google</a> y <a href="contacto.html">pedir una muestra</a>.`,
},
/* ------------------------------------------------------------------ 25/12/2026 · Existencias y pedidos */
{
  slug: "control-de-existencias-pedidos-negocio-pequeno",
  fecha: "2026-12-25",
  bodyClass: "ia-pg",
  title: "Control de existencias y pedidos en un negocio pequeño",
  headline: "Cómo controlar las existencias y pedir a tiempo en un negocio pequeño",
  desc: "Cómo saber qué te queda y cuándo pedir en un negocio pequeño: lista corta, mínimo por producto, hoja con aviso y qué puede hacer la IA.",
  ogdesc: "Qué contar, cómo fijar el mínimo, una hoja que avisa sola y el borrador del pedido. Guía para negocios de Gipuzkoa.",
  keywords: "control de existencias negocio pequeño, inventario pequeño comercio, hacer pedidos a proveedores, automatizar inventario",
  crumb: "Existencias y pedidos",
  h1: "Control de existencias y pedidos sin ir de memoria",
  lede: "Te enteras de que falta algo cuando ya lo estás buscando, y el pedido sale deprisa y de memoria. No hace falta un programa grande para evitarlo: una lista corta, un mínimo por producto y una hoja que te avise. Te cuento cómo lo montaría.",
  img: "stock/sec-flor-1", min: 4,
  area: ["Gipuzkoa"],
  cuerpo: `
<h2 id="lista">Paso 1 · Cuenta solo lo que te deja tirado</h2>
<p>Intentar inventariar todo de golpe es la forma más rápida de abandonar. Empieza por los productos que, si faltan, te paran una venta o un trabajo. Apunta de cada uno cuatro cosas:</p>
<ul class="check">
<li><strong>Nombre</strong>, siempre escrito igual.</li>
<li><strong>Unidad</strong> en la que lo cuentas: caja, kilo, rollo, unidad suelta.</li>
<li><strong>Proveedor</strong> y cómo se le pide.</li>
<li><strong>Días que tarda en llegar</strong> desde que lo pides.</li>
</ul>
<p>Un ejemplo inventado: una floristería de Tolosa no apunta cada flor, que cambia con la temporada. Apunta papel de envolver, cinta, esponja floral, jarrones básicos y tarjetas. Lo que no caduca y nunca se puede quedar a cero.</p>

<h2 id="minimo">Paso 2 · Pon un mínimo a cada cosa</h2>
<p>El mínimo es la cantidad a partir de la cual hay que pedir. Para calcularlo, piensa cuánto gastas mientras llega el pedido y súmale un margen para una semana movida. Antes de una campaña (Navidad, fiestas del pueblo, temporada de bodas) súbelo y bájalo después.</p>
${consejo("No busques el número exacto el primer día. Pon uno prudente y corrígelo cada vez que algo se te acabe o se te amontone.")}

<h2 id="hoja">Paso 3 · Una hoja que avise sola</h2>
<p>Con Google Sheets o Excel basta. Una fila por producto y estas columnas:</p>
${tabla(["Columna", "Qué pones"], [
  ["Producto y proveedor", "Se rellena una vez"],
  ["Mínimo", "Se ajusta de vez en cuando"],
  ["Quedan", "Lo que cuentas en cada repaso"],
  ["Pedir", "Se marca sola cuando «Quedan» llega al mínimo"],
])}
<p>La última columna es una fórmula sencilla y un color que salta a la vista. Ordena las filas como están en el almacén y contarás de una pasada, con el móvil en la mano.</p>

<h2 id="ia">Qué puede hacer la IA y qué no</h2>
<p>La IA no ve tu estantería. Si nadie apunta lo que sale o lo que queda, no hay hoja que acierte. Donde sí ayuda hoy es en el papeleo de alrededor:</p>
<ul class="check">
<li><strong>Leer la foto de un albarán</strong> y proponer qué ha entrado, para que no lo teclees.</li>
<li><strong>Preparar el mensaje del pedido</strong> a partir de las filas marcadas, separado por proveedor.</li>
<li><strong>Ordenar una lista escrita a mano</strong> en filas para empezar la hoja.</li>
</ul>
<p>Revisa siempre antes de enviar: puede confundir una referencia o leer mal una cantidad, sobre todo con letra a mano. El pedido lo mandas tú.</p>
<p>Si quieres que esos pasos vayan unidos (albarán a la hoja, hoja al borrador del pedido), es una conexión a medida con las herramientas que ya usas. Mira lo que se puede <a href="automatizaciones.html">automatizar y conectar</a>, y si me cuentas tu caso te doy el precio en 24 horas.</p>

<h2 id="rutina">La rutina que lo mantiene</h2>
<p>Elige un día y una hora en los que haya poca gente, y que el repaso tenga dueño: si es de todos, no lo hace nadie. Cuenta, mira lo marcado, envía los pedidos y anota la fecha al lado. Cuando llegue la mercancía, comprueba las cajas contra el pedido antes de guardarlas.</p>
<p>A las pocas semanas verás qué mínimos están mal y qué productos no se mueven. Si tienes caja o tienda online que ya lleva existencias, úsala antes de abrir otra hoja: dos listas distintas acaban sin cuadrar.</p>
<p>Y las facturas de esos proveedores, a su sitio: lo explico en <a href="ordenar-facturas-proveedores-negocio-pequeno.html">ordenar las facturas sin perder el domingo</a>. Si dudas por qué tarea empezar, mira <a href="que-automatizar-negocio-pequeno.html">qué automatizar en un negocio pequeño</a>.</p>
${cta("¿Quieres ver cómo quedaría en tu negocio?", "Cuéntame qué pides, a quién y qué usas hoy, y te enseño sin compromiso qué parte puede hacerse sola.", "Pedir una muestra gratis")}
`,
  faq: [
    ["¿Necesito un programa de inventario para un negocio pequeño?", "No para empezar. Una hoja de cálculo con mínimo, cantidad que queda y proveedor cubre lo básico. Si tu caja o tu tienda online ya lleva existencias, usa eso antes de abrir otra lista."],
    ["¿Puede la IA hacer los pedidos sola?", "Puede preparar el borrador a partir de lo que esté marcado en la hoja, pero conviene que lo revises y lo envíes tú. Además, solo sabe lo que alguien ha apuntado."],
    ["¿Cada cuánto hay que contar?", "Depende de lo rápido que gastes y de lo que tarde el proveedor. Un repaso semanal es un buen punto de partida, y más seguido en campaña."],
  ],
  cierre: `Sigue leyendo: <a href="ordenar-facturas-proveedores-negocio-pequeno.html">ordenar las facturas</a>, <a href="que-automatizar-negocio-pequeno.html">qué automatizar</a> y <a href="contacto.html">pedir una muestra</a>.`,
},
/* ------------------------------------------------------------------ 26/12/2026 · Textos de la web */
{
  slug: "textos-para-la-web-de-tu-negocio-que-escribir",
  fecha: "2026-12-26",
  bodyClass: "ia-pg",
  title: "Textos para la web de tu negocio: qué escribir",
  headline: "Qué escribir en la web de tu negocio, página por página",
  desc: "Qué poner en la portada, los servicios, «sobre nosotros» y el contacto de la web de un negocio pequeño, con ejemplos y sin frases vacías.",
  ogdesc: "Portada, servicios, sobre nosotros y contacto: qué escribir y qué borrar, con ejemplos para un negocio de Gipuzkoa.",
  keywords: "textos para pagina web, que escribir en la web de mi negocio, textos web negocio pequeño, contenido pagina web",
  crumb: "Textos de la web",
  h1: "Qué escribir en la web de tu negocio",
  lede: "La web está medio pensada, pero llegas a los textos y te quedas en blanco, o copias frases que valdrían para cualquiera. No hace falta escribir bonito: hace falta contestar lo que se pregunta antes de llamarte. Te cuento qué pondría en cada página.",
  img: "stock/sec-taller-1",
  min: 4,
  area: ["Gipuzkoa"],
  cuerpo: `
<h2 id="antes">Antes de escribir: las preguntas que ya te hacen</h2>
<p>El mejor guion de tu web está en tu teléfono. Repasa los últimos mensajes y apunta qué te preguntan antes de venir: si trabajas en su pueblo, cuánto tarda, cómo se pide hora, qué pasa si hay que cancelar. Cada pregunta repetida es una frase que falta en la web.</p>
<p>Apunta también las palabras que usan. Si te dicen «cambiar las pastillas» y tú escribes «sistemas de frenado», pon las dos, con la suya delante.</p>

<h2 id="portada">La portada: qué haces, dónde y cómo pedirlo</h2>
<p>Quien entra tiene que entenderlo sin bajar la pantalla. Tres cosas: a qué te dedicas, en qué pueblo y un botón para llamar, escribir o reservar.</p>
<p>Un ejemplo inventado, para un taller de Azpeitia:</p>
${tabla(["En vez de esto", "Prueba con esto"], [
  ["Bienvenidos a nuestra página web", "Taller mecánico en Azpeitia: revisiones, frenos y neumáticos"],
  ["Ofrecemos un servicio de calidad y confianza", "Antes de tocar el coche te digo qué tiene y cuánto cuesta"],
  ["No dude en contactar con nosotros", "Pide cita por WhatsApp"],
])}
<p>Pon solo lo que cumples. Si no siempre das el precio antes, no lo escribas.</p>

<h2 id="servicios">Los servicios: uno por bloque</h2>
<p>Una lista de doce palabras separadas por comas no explica nada. Dale a cada servicio su bloque con cuatro datos:</p>
<ul class="check">
<li><strong>Para qué problema es</strong> («el coche vibra al frenar»).</li>
<li><strong>Qué haces tú</strong>, en una o dos frases.</li>
<li><strong>Cuánto tarda</strong>, si lo sabes.</li>
<li><strong>Precio o «desde»</strong>, si puedes darlo. Si depende, di de qué depende.</li>
</ul>

<h2 id="sobre">«Sobre nosotros»: quién va a atender</h2>
<p>No hace falta la historia completa. Di quién eres, desde cuándo, qué se te da bien y qué no haces. Una foto tuya en el local vale más que tres párrafos sobre valores. Si la foto es el problema, mira <a href="fotos-para-la-web-de-tu-negocio-con-el-movil.html">cómo hacer fotos para tu web con el móvil</a>.</p>

<h2 id="contacto">Contacto: sin nada que adivinar</h2>
<p>Dirección escrita (no solo un mapa), teléfono que se pueda tocar, horario con los días que cierras y cómo aparcar si no es fácil. Que coincida letra por letra con tu ficha de Google.</p>

<h2 id="ia">¿Puede escribirlos la IA?</h2>
<p>Puede ayudarte con el borrador. Pásale tus notas y las preguntas de tus clientes y pídele frases cortas, sin adjetivos. Lo que no puede saber es cómo trabajas: si le dejas rellenar huecos, se los inventa. Revisa precios, plazos y cualquier «el mejor» o «líder», y borra lo que no puedas demostrar.</p>
<p>Los textos en euskera, escríbelos o revísalos aparte; lo explico en <a href="web-bilingue-euskera-castellano.html">web en euskera y castellano</a>. Y si además quieres quitarte trabajo repetido, mira las <a href="automatizaciones.html">automatizaciones</a>.</p>

<h2 id="prueba">La prueba de los cinco segundos</h2>
<p>Enseña la portada en el móvil a alguien que no conozca tu negocio, tápala a los cinco segundos y pregunta qué haces y dónde. Si duda, cambia la primera frase antes que el diseño.</p>
${consejo("Lee cada texto en voz alta. Si no se lo dirías así a un cliente en el mostrador, reescríbelo.")}
${cta("¿No te salen los textos?", "Cuéntame a qué te dedicas y te preparo una muestra con un primer borrador, sin compromiso.", "Pedir una muestra gratis")}
`,
  faq: [["¿Cuánto texto necesita la web de un negocio pequeño?","El que haga falta para contestar qué haces, dónde, cuánto cuesta o de qué depende, y cómo pedirlo. Mejor pocas frases concretas que páginas de relleno."],["¿Puedo copiar los textos de otra web?","No. Los textos tienen autor, y además no cuentan cómo trabajas tú. Mira otras webs para ver qué apartados tienen, pero escribe con tus palabras."],["¿Puede la IA escribir los textos de mi web?","Puede preparar un borrador a partir de tus notas. Tú tienes que revisar datos, precios y plazos, porque lo que no sabe puede inventárselo."]],
  cierre: "Sigue leyendo: <a href=\"que-debe-tener-web-negocio-local.html\">qué debe tener la web de un negocio local</a>, <a href=\"fotos-para-la-web-de-tu-negocio-con-el-movil.html\">fotos con el móvil</a> y <a href=\"contacto.html\">pedir una muestra gratis</a>.",
},
/* ------------------------------------------------------------------ 27/12/2026 · Traducir al euskera los textos del negocio */
{
  slug: "traducir-al-euskera-carta-carteles-negocio",
  fecha: "2026-12-27",
  bodyClass: "ia-pg",
  title: "Traducir al euskera la carta y los carteles del negocio",
  headline: "Cómo traducir al euskera la carta, los carteles y los mensajes de tu negocio",
  desc: "Cómo pasar al euskera la carta, los carteles, las etiquetas y los mensajes de un negocio: qué traductor usar, qué revisar y qué no traducir. Con ejemplos.",
  ogdesc: "Carta, carteles, etiquetas y mensajes en euskera: un método corto con traductor automático y revisión, para un negocio pequeño de Gipuzkoa.",
  keywords: "traducir al euskera carta restaurante, carteles en euskera negocio, etiquetas en euskera, traductor euskera negocio, itzultzaile neuronala",
  crumb: "Traducir al euskera",
  h1: "Traducir al euskera la carta y los carteles",
  lede: "Quieres la carta, el cartel del horario o las etiquetas también en euskera, pegas el texto en un traductor y no sabes si lo que sale se puede imprimir. Te cuento cómo lo haría para que no haya que repetirlo.",
  img: "stock/sec-rest-1", min: 4,
  area: ["Gipuzkoa"],
  cuerpo: `
<h2 id="juntar">Paso 1 · Junta todos los textos en una sola hoja</h2>
<p>Antes de traducir nada, apunta lo que lee un cliente: la carta o la lista de precios, el horario, el cartel de la puerta, las etiquetas, los avisos («vuelvo en cinco minutos», «no se admiten reservas los sábados») y los mensajes que mandas por WhatsApp. Ponlos en una tabla con dos columnas, castellano y euskera. Así traduces una vez y la misma frase sale igual en todas partes.</p>

<h2 id="corregir">Paso 2 · Arregla primero el castellano</h2>
<p>Un traductor traduce lo que le das. Una frase con abreviaturas, sin tildes o a medias sale peor. Escribe frases completas y cortas:</p>
${tabla(["En vez de esto", "Escribe esto"], [
  ["Cerrado x vacaciones hasta el 8", "Cerrado por vacaciones. Volvemos el 8 de enero."],
  ["Encargos 48h antes", "Los encargos se piden con dos días de antelación."],
  ["Pan s/g bajo pedido", "Pan sin gluten por encargo."],
])}
<p>Ojo con la última: en alergias y alérgenos, una palabra mal puesta es un problema serio. No escribas «sin» nada que no puedas asegurar, en ningún idioma.</p>

<h2 id="traductor">Paso 3 · Usa un traductor hecho para el euskera</h2>
<p>El Gobierno Vasco tiene su <a href="https://www.euskadi.eus/itzuli/" rel="noopener" target="_blank">traductor neuronal</a>, gratuito y en el navegador, y Elhuyar tiene <a href="https://elia.eus" rel="noopener" target="_blank">Elia</a>. Pega frase a frase o por bloques cortos, no toda la carta de golpe. Si una frase suena rara, vuelve a traducirla al castellano: si el sentido ha cambiado, reescribe el original.</p>

<h2 id="no-traducir">Paso 4 · Decide qué no se traduce</h2>
<ul class="check">
<li><strong>El nombre del negocio</strong> y las marcas de tus productos.</li>
<li><strong>Nombres propios de platos o productos</strong> que la gente pide así en el mostrador.</li>
<li><strong>Apellidos, calles y caseríos</strong>: se copian tal cual están escritos.</li>
<li><strong>Precios, horas y teléfonos</strong>: comprueba uno a uno que no han cambiado al copiar.</li>
</ul>

<h2 id="revisar">Paso 5 · Que lo lea una persona antes de imprimir</h2>
<p>El traductor deja un buen borrador, pero no sabe cómo habláis en tu pueblo ni qué es un plato de la casa. Pide a alguien que hable euskera a diario que lo lea en voz alta. Un ejemplo inventado: una panadería de Tolosa traduce sus doce etiquetas, se las pasa a una clienta de confianza y corrige dos nombres antes de imprimirlas. Cinco minutos de revisión ahorran una tirada entera.</p>

<h2 id="colocar">Cómo ponerlo para que se lea</h2>
<p>En un cartel, los dos idiomas con el mismo tamaño y cada uno en su bloque; mezclados en la misma línea no se lee ninguno. En la carta, el nombre del plato y debajo la traducción. Si usas un código QR, que abra la versión en el idioma que se elija, no una foto de la carta que obliga a ampliar.</p>
<p>La web es otro trabajo: necesita páginas propias en cada idioma para que Google las encuentre. Está explicado en <a href="web-bilingue-euskera-castellano.html">web en euskera y castellano</a>. Para los mensajes que repites, mira <a href="contestar-whatsapp-correos-negocio-pequeno.html">cómo contestar WhatsApp y correos sin perder el día</a> y las <a href="automatizaciones.html">automatizaciones</a>.</p>
${consejo("Guarda la tabla en el móvil. La próxima vez que cambies un precio o un horario, cambias las dos columnas a la vez y nada se queda viejo en un idioma.")}
${cta("¿Quieres tu web en los dos idiomas?", "Cuéntame a qué te dedicas y te preparo una muestra, sin compromiso.", "Pedir una muestra gratis")}
`,
  faq: [
    ["¿Qué traductor de euskera puedo usar para mi negocio?", "El traductor neuronal del Gobierno Vasco, en euskadi.eus/itzuli, es gratuito y funciona en el navegador. Elia, de Elhuyar, es otra opción. Con cualquiera de los dos, revisa el resultado antes de imprimirlo."],
    ["¿Puedo imprimir la traducción automática sin revisarla?", "No te lo recomiendo. Puede fallar en nombres de platos, productos o expresiones del oficio. Pide a una persona que hable euskera que lo lea, y revisa con especial cuidado todo lo que afecte a alérgenos."],
    ["¿Se traducen los nombres de los platos?", "Depende. Los que tu clientela pide por su nombre se suelen dejar igual y se explica debajo lo que llevan en cada idioma."],
  ],
  cierre: `Sigue leyendo: <a href="web-bilingue-euskera-castellano.html">web en euskera y castellano</a>, <a href="textos-para-la-web-de-tu-negocio-que-escribir.html">qué escribir en la web de tu negocio</a> y <a href="contacto.html">pedir una muestra gratis</a>.`,
},
/* ------------------------------------------------------------------ 28/12/2026 · Facturas sin cobrar */
{
  slug: "recordatorios-facturas-sin-cobrar-negocio",
  fecha: "2026-12-28",
  bodyClass: "ia-pg",
  title: "Facturas sin cobrar: cómo automatizar los recordatorios",
  headline: "Facturas sin cobrar: cómo automatizar los recordatorios en un negocio pequeño",
  desc: "Cómo no olvidar una factura pendiente: una lista con vencimientos, avisos automáticos, mensajes ya escritos y lo que dice la ley de morosidad entre empresas.",
  ogdesc: "Una lista con vencimientos, tres mensajes ya escritos y un aviso semanal para que ninguna factura se quede sin cobrar por olvido.",
  keywords: "facturas sin cobrar, recordatorio de pago a clientes, reclamar factura impagada, automatizar cobros negocio pequeño, ley de morosidad 40 euros",
  crumb: "Facturas sin cobrar",
  h1: "Facturas sin cobrar: recordatorios que no se olvidan",
  lede: "El trabajo está hecho y la factura enviada. Pasan las semanas, nadie dice nada y a ti te da apuro preguntar. Te cuento cómo montar unos recordatorios sencillos para que el cobro no dependa de que te acuerdes.",
  img: "stock/sec-taller-2", min: 4,
  area: ["Gipuzkoa"],
  cuerpo: `
<h2 id="lista">Paso 1 · Una sola lista con las fechas</h2>
<p>Apunta en una hoja de cálculo cada factura en una línea: cliente, número, importe, fecha, <strong>fecha de vencimiento</strong> y si está cobrada. Con una fórmula la hoja calcula los días de retraso, y con un formato condicional pinta en rojo las vencidas. Un ejemplo inventado: un taller de carpintería de Azpeitia apunta sus facturas el mismo día que las manda y los lunes mira solo las filas en rojo.</p>
<p>Si ya facturas con un programa, mira primero si trae los avisos de cobro: muchos los incluyen y están sin activar.</p>

<h2 id="aviso">Paso 2 · Que el aviso te llegue solo</h2>
<p>Lo mínimo, sin pagar nada: al enviar la factura, crea en el calendario del móvil un recordatorio para el día del vencimiento. Un paso más: que la hoja te mande cada lunes un correo con lo vencido. Eso es una regla fija, no necesita inteligencia artificial.</p>

<h2 id="mensajes">Paso 3 · Tres mensajes escritos de antemano</h2>
<p>Lo que más cuesta es escribirlo en caliente. Déjalos hechos:</p>
${tabla(["Cuándo", "Mensaje"], [
  ["Tres días antes", "Hola: el viernes vence la factura 118. Te la vuelvo a adjuntar por si la necesitas."],
  ["Una semana después", "Hola: no me consta el pago de la factura 118, que venció el día 5. ¿Me confirmas cuándo sale?"],
  ["Un mes después", "Hola: la factura 118 sigue pendiente. Necesito una fecha de pago antes del viernes."],
])}
<p>Los primeros avisos pueden salir programados. El tercero mándalo tú, después de comprobar en el banco que de verdad no ha entrado: reclamar algo ya pagado sienta fatal.</p>

<h2 id="ley">Lo que dice la ley entre empresas y autónomos</h2>
<p>La <a href="https://www.boe.es/buscar/act.php?id=BOE-A-2004-21830" rel="noopener" target="_blank">Ley 3/2004 de morosidad</a> se aplica a las operaciones comerciales entre empresas y profesionales, y con la Administración; <strong>no a las ventas a particulares</strong>. En esos casos:</p>
<ul class="check">
<li>El plazo pactado no puede pasar de <strong>60 días naturales</strong>.</li>
<li>Los intereses de demora corren solos al vencer, sin necesidad de avisar.</li>
<li>Puedes cobrar <strong>40 euros</strong> fijos por costes de cobro, además de la deuda.</li>
</ul>
<p>Que puedas exigirlo no obliga a hacerlo con un buen cliente el primer día. Si la deuda se alarga, habla con tu gestoría o con un abogado.</p>

<h2 id="ia">Dónde ayuda la IA</h2>
<p>Puede redactar tus tres mensajes en tu tono, en castellano o en euskera, o sacar de una tanda de PDF el importe y el vencimiento de cada factura para pasarlos a la lista. Revisa siempre las cifras. Las facturas de tus proveedores se llevan igual, y lo cuento en <a href="ordenar-facturas-proveedores-negocio-pequeno.html">cómo ordenar las facturas de proveedores</a>.</p>
${consejo("Pon la fecha de vencimiento y la forma de pago escritas en la propia factura. «A 30 días, por transferencia» evita la primera excusa.")}
${cta("¿Persigues cobros a mano?", "Cuéntame cómo facturas hoy y te digo qué se puede automatizar y qué no.", "Pedir una muestra gratis")}
`,
  faq: [
    ["¿Se pueden enviar los recordatorios de pago de forma automática?", "Sí. Muchos programas de facturación los traen, y con una hoja de cálculo puedes recibir un aviso de lo vencido. Conviene comprobar el banco antes de reclamar."],
    ["¿Puedo cobrar intereses por una factura pagada tarde?", "Entre empresas y profesionales, la Ley 3/2004 reconoce intereses de demora desde el vencimiento y 40 euros por costes de cobro. No se aplica a las ventas a particulares."],
    ["¿Hace falta inteligencia artificial para esto?", "No. Las fechas y los avisos son reglas fijas. La IA puede ayudar a redactar los mensajes o a leer las facturas, con tu revisión."],
  ],
  cierre: `Sigue leyendo: <a href="ordenar-facturas-proveedores-negocio-pequeno.html">ordenar las facturas de proveedores</a>, <a href="presupuestos-mas-rapidos-negocio-pequeno.html">presupuestos más rápidos</a> y <a href="automatizaciones.html">automatizaciones para negocios</a>.`,
},
/* ------------------------------------------------------------------ 29/12/2026 · Formulario de contacto */
{
  slug: "formulario-de-contacto-web-no-llega",
  fecha: "2026-12-29",
  bodyClass: "ia-pg",
  title: "El formulario de tu web no llega: cómo comprobarlo",
  headline: "El formulario de contacto de tu web no llega: cómo comprobarlo y arreglarlo",
  desc: "Cómo saber si los mensajes del formulario de tu web te llegan: una prueba de cinco minutos, dónde se pierden y qué pedir a quien te lleva la web.",
  ogdesc: "Una prueba de cinco minutos para saber si los mensajes de tu web llegan, dónde suelen perderse y qué dejar a mano para que nadie se quede sin respuesta.",
  keywords: "formulario de contacto no llega, correos del formulario web en spam, comprobar formulario web, spf dkim negocio pequeño, contacto web negocio",
  crumb: "El formulario no llega",
  h1: "El formulario de tu web no llega: cómo comprobarlo",
  lede: "Un formulario roto no avisa. La persona escribe, ve que se ha enviado, espera y llama a otro sitio. Tú no te enteras. Te cuento cómo comprobarlo en cinco minutos y qué hacer si falla.",
  img: "stock/sec-cafe-3", min: 4,
  area: ["Gipuzkoa"],
  cuerpo: `
<h2 id="prueba">Paso 1 · Escríbete como si fueras un cliente</h2>
<p>Desde el móvil, con los datos del teléfono y no con el wifi del local, abre tu web y rellena el formulario. Usa un correo que no sea el del negocio y un texto que reconozcas, por ejemplo «Prueba del martes». Después mira tres cosas:</p>
<ul class="check">
<li><strong>Que en pantalla salga que se ha enviado</strong>, y no un error ni una página en blanco.</li>
<li><strong>Que el mensaje llegue</strong> al buzón que miras de verdad, en pocos minutos.</li>
<li><strong>Que al darle a «Responder»</strong> la respuesta vaya al correo de quien escribió, no a tu propia web.</li>
</ul>
<p>Repite la prueba con otro proveedor de correo (uno de Gmail y otro de Outlook, por ejemplo): a veces llega de uno y no del otro.</p>

<h2 id="perdidos">Paso 2 · Si no aparece, busca en estos sitios</h2>
${tabla(["Dónde", "Qué mirar"], [
  ["Carpeta de spam", "Busca «Prueba del martes». Si está ahí, márcalo como correo deseado y sigue leyendo."],
  ["Otro buzón", "El formulario puede enviar a una dirección antigua: la de quien hizo la web o la de un empleado que ya no está."],
  ["Buzón lleno", "Una cuenta del hosting sin espacio deja de recibir sin que lo notes."],
  ["Dominio o alojamiento", "Si has cambiado de proveedor hace poco, el correo puede haberse quedado apuntando al sitio de antes."],
])}

<h2 id="spam">Paso 3 · Por qué acaban en spam</h2>
<p>Muchas veces el formulario manda el aviso «desde» un servidor que no tiene permiso para firmar por tu dominio, y tu correo desconfía. Se arregla en la parte técnica: el envío sale de una dirección de tu propio dominio, con los registros <strong>SPF</strong> y <strong>DKIM</strong> bien puestos, y el correo del cliente va en el campo de respuesta. No hace falta que lo sepas hacer: basta con pedírselo así a quien te lleva la web. Sobre las cuentas y los dominios tienes más en <a href="dominio-alojamiento-correo-profesional.html">dominio, alojamiento y correo profesional</a>.</p>

<h2 id="mejorar">Paso 4 · Que no dependa de una sola vía</h2>
<p>Deja junto al formulario el teléfono y un botón de WhatsApp, que se puedan tocar desde el móvil. Puedes preparar el enlace con el <a href="generador-enlace-qr-whatsapp.html">generador de enlaces y QR de WhatsApp</a>. En el formulario, pide solo lo que necesitas para contestar (nombre, cómo localizarte y el mensaje) y explica para qué usas esos datos, con un enlace a tu política de privacidad.</p>
<p>Un ejemplo inventado: una tienda de muebles de Ordizia recibe el aviso por correo y además lo guarda en una lista. Si un correo se pierde, el mensaje sigue ahí.</p>

<h2 id="costumbre">Ponlo en el calendario</h2>
<p>Repite la prueba el primer lunes de cada mes y siempre que cambies algo: la web, el correo o el proveedor. Son cinco minutos. Para contestar antes lo que sí llega, mira <a href="contestar-whatsapp-correos-negocio-pequeno.html">cómo contestar WhatsApp y correos sin perder el día</a> y las <a href="automatizaciones.html">automatizaciones</a>, como el aviso automático de «lo he recibido».</p>
${consejo("Si la prueba falla, haz una captura de la pantalla y apunta la hora. Con esos dos datos, quien revise la web encuentra antes el fallo.")}
${cta("¿No sabes si te están llegando?", "Cuéntame cuál es tu web y la miramos.", "Pedir una muestra gratis")}
`,
  faq: [
    ["¿Cómo sé si el formulario de mi web funciona?", "Rellénalo tú desde el móvil con un correo distinto al del negocio y comprueba que el mensaje llega al buzón que miras, incluida la carpeta de spam."],
    ["¿Por qué los correos del formulario van a spam?", "Suele ocurrir cuando el aviso sale de un servidor que no está autorizado para tu dominio. Se corrige enviándolo desde una dirección de tu dominio con SPF y DKIM configurados."],
    ["¿Es mejor un botón de WhatsApp que un formulario?", "No tienes que elegir. Hay quien prefiere escribir por WhatsApp y quien prefiere el formulario o llamar. Deja las tres vías a la vista y comprueba que funcionan."],
  ],
  cierre: `Sigue leyendo: <a href="dominio-alojamiento-correo-profesional.html">dominio, alojamiento y correo profesional</a>, <a href="que-debe-tener-web-negocio-local.html">qué debe tener la web de un negocio local</a> y <a href="contacto.html">pedir una muestra gratis</a>.`,
},
/* ------------------------------------------------------------------ 30/12/2026 · Encargos */
{
  slug: "encargos-whatsapp-negocio-sin-perder-ninguno",
  fecha: "2026-12-30",
  bodyClass: "ia-pg",
  title: "Encargos por WhatsApp sin perder ninguno",
  headline: "Encargos por WhatsApp: cómo apuntarlos sin perder ninguno",
  desc: "Cómo recoger encargos de tartas, roscones o menús sin que se pierdan entre mensajes: qué pedir, dónde apuntarlo, cómo confirmarlo y dónde ayuda la IA.",
  ogdesc: "Qué datos pedir, una sola lista para todos los encargos, el mensaje de confirmación y dónde ayuda la IA en una panadería, pastelería o bar.",
  keywords: "encargos por whatsapp, gestionar pedidos por encargo, formulario de encargos pasteleria, apuntar encargos negocio, automatizar encargos con ia",
  crumb: "Encargos sin perder ninguno",
  h1: "Encargos por WhatsApp: que no se pierda ninguno",
  lede: "Una tarta para el sábado pedida por audio, dos roscones apuntados en una servilleta y un menú que alguien confirmó de palabra. En los días de fiesta los encargos entran por todas partes. Con una lista, seis datos y un mensaje de confirmación se ordenan sin comprar ningún programa.",
  img: "stock/sec-pan-2", min: 4,
  area: ["Gipuzkoa"],
  cuerpo: `
<h2 id="datos">Paso 1 · Pide siempre los mismos datos</h2>
<p>Casi todos los líos vienen de un dato que faltó. Antes de dar un encargo por bueno, ten estos seis:</p>
<ul class="check">
<li><strong>Nombre y teléfono</strong> de quien encarga.</li>
<li><strong>Qué y cuánto:</strong> producto, tamaño y número de unidades.</li>
<li><strong>Día y franja de recogida</strong>, con la fecha escrita, no «el sábado».</li>
<li><strong>Precio</strong> y si ha dejado algo pagado.</li>
<li><strong>Alergias o cambios</strong> sobre la receta, confirmados con la persona.</li>
<li><strong>Quién lo ha apuntado</strong>, por si hay que preguntar.</li>
</ul>
<p>No pidas más de lo que necesitas: cuantos menos datos guardes, menos tienes que proteger.</p>

<h2 id="lista">Paso 2 · Una sola lista, ordenada por día de recogida</h2>
<p>Da igual que sea un cuaderno en el mostrador o una hoja de cálculo compartida. Lo que no puede haber son dos sitios. El encargo que entra por teléfono, en la tienda o por mensaje acaba en la misma lista, y el mismo día. Cada mañana se mira lo de hoy y lo de mañana; lo entregado se marca.</p>
<p>Un ejemplo inventado: una pastelería de Azpeitia abre una hoja con una fila por encargo y la ordena por fecha. La víspera de Reyes imprime las filas del día 5 y las del 6, y en el obrador se sabe cuántos roscones hay que sacar y para qué hora.</p>

<h2 id="entrada">Paso 3 · Que el cliente te lo mande ya ordenado</h2>
<p>Si el encargo llega completo, no hay que perseguir a nadie. Tienes tres maneras sencillas:</p>
<ul class="check">
<li><strong>Un enlace o un código QR a WhatsApp con el texto ya escrito</strong> («Quiero encargar…, para el día…»). Lo puedes crear gratis con el <a href="generador-enlace-qr-whatsapp.html">generador de enlace y QR de WhatsApp</a>.</li>
<li><strong>Un formulario</strong> (Google Forms es gratuito) con esos campos. Las respuestas caen en una hoja y puedes pedir que te avise por correo.</li>
<li><strong>Un formulario en tu web</strong>, con las fechas límite a la vista: hasta cuándo se puede encargar y qué días no hay recogida.</li>
</ul>
${consejo("Pon la fecha límite en grande, en el mostrador y en el mensaje. Es más fácil avisar antes que decir que no la víspera.")}

<h2 id="confirmar">Paso 4 · Confirma por escrito y recuerda la víspera</h2>
<p>Un encargo no está cerrado hasta que la otra persona lo ha leído. Guárdalo como respuesta rápida en WhatsApp Business y rellena los huecos:</p>
<p>«Apuntado: [producto] para [nombre], recogida el [fecha] entre las [hora]. Total [precio]. Si algo no está bien, contéstame a este mensaje».</p>
<p>La víspera, un recordatorio corto a quien no haya recogido todavía. Si usas WhatsApp Business, las etiquetas («pendiente», «confirmado», «entregado») te ayudan a ver de un vistazo en qué está cada conversación. Funciona igual que los <a href="recordatorios-de-cita-menos-ausencias-negocio.html">recordatorios de cita</a>.</p>

<h2 id="ia">Dónde ayuda la IA y dónde no</h2>
<p>La IA puede <strong>convertir un mensaje largo o desordenado en una fila</strong> con producto, fecha, hora y teléfono, y redactar la confirmación en euskera o en castellano. Con dos condiciones:</p>
<ul class="check">
<li><strong>Alguien lo revisa antes de dar el encargo por bueno.</strong> Puede confundir una fecha o una cantidad.</li>
<li><strong>Las alergias no se dejan en manos de una máquina.</strong> Se preguntan, se apuntan y se confirman de persona a persona.</li>
</ul>
${tabla(["Tarea", "Cómo lo resuelves", "¿Usa IA?"], [
  ["Recoger los datos", "Formulario o mensaje ya escrito", "No"],
  ["Tener todo junto", "Una lista ordenada por día de recogida", "No"],
  ["Pasar un audio o un mensaje largo a la lista", "La IA propone la fila y tú la compruebas", "Sí, con revisión"],
  ["Confirmar y recordar", "Respuesta rápida en WhatsApp Business", "No hace falta"],
])}
<p>Si quieres ver qué más se puede quitar de en medio en tu negocio, lo tienes en <a href="automatizaciones.html">automatizaciones</a>.</p>
${cta("¿Se te acumulan los encargos?", "Cuéntame cómo los apuntas ahora y te enseño, sin compromiso, cómo quedarían ordenados.", "Pedir una muestra gratis")}
`,
  faq: [
    ["¿Hace falta un programa de pedidos para llevar los encargos?", "No para empezar. Una lista única, en papel o en una hoja de cálculo, con la fecha de recogida y los mismos datos en cada encargo, resuelve la mayoría de los casos."],
    ["¿Puedo recoger encargos con un formulario gratuito?", "Sí. Google Forms es gratuito, guarda las respuestas en una hoja de cálculo y puede avisarte por correo de cada una. Pide solo los datos que necesitas para preparar el encargo."],
    ["¿Puede la IA apuntar los encargos sola?", "Puede proponer la anotación a partir de un mensaje, pero alguien tiene que comprobar fecha, cantidad y alergias antes de darlo por confirmado."],
  ],
  cierre: `Sigue leyendo: <a href="contestar-whatsapp-correos-negocio-pequeno.html">contestar WhatsApp y correos sin perder el día</a>, <a href="control-de-existencias-pedidos-negocio-pequeno.html">control de existencias y pedidos</a> y <a href="automatizaciones.html">automatizaciones para negocios</a>.`,
},
/* ------------------------------------------------------------------ 31/12/2026 · Visitas de la web */
{
  slug: "cuantas-visitas-tiene-tu-web-como-saberlo",
  fecha: "2026-12-31",
  bodyClass: "ia-pg",
  title: "Cuántas visitas tiene tu web: cómo saberlo gratis",
  headline: "Cuántas visitas tiene la web de tu negocio y cómo saberlo gratis",
  desc: "Cómo saber cuánta gente entra en la web de tu negocio con herramientas gratuitas, qué números mirar una vez al mes y qué hacer con ellos.",
  ogdesc: "Search Console, la ficha de Google y un contador de visitas: qué dice cada uno, cuáles mirar y cada cuánto, en un negocio pequeño.",
  keywords: "cuantas visitas tiene mi web, como saber las visitas de mi pagina web, search console negocio, estadisticas web negocio pequeño, contador de visitas sin cookies",
  crumb: "Visitas de tu web",
  h1: "Cuántas visitas tiene tu web y cómo saberlo",
  lede: "Tienes web, pero no sabes si entra alguien. No hace falta pagar nada ni entender de informática: con tres herramientas gratuitas y diez minutos al mes sabes si te encuentran, qué buscan y si luego te llaman.",
  img: "stock/art-precio-web", min: 4,
  area: ["Gipuzkoa"],
  cuerpo: `
<h2 id="preguntas">Antes de mirar números: qué quieres saber</h2>
<p>«Cuántas visitas tengo» casi nunca es la pregunta de verdad. Lo que le sirve a un negocio son estas tres:</p>
<ul class="check">
<li><strong>¿Me encuentran en Google?</strong> Con qué palabras y cuántas veces.</li>
<li><strong>¿Entran en la web?</strong> Y en qué páginas.</li>
<li><strong>¿Hacen algo después?</strong> Llamar, escribir, pedir cita o mirar cómo llegar.</li>
</ul>
<p>Cada una se contesta en un sitio distinto. No hace falta más.</p>

<h2 id="search-console">Google Search Console: cómo te buscan</h2>
<p>Es gratuita y es de Google. Verificas que la web es tuya (con un registro en el dominio o un fichero en la web) y en el informe de <strong>Rendimiento</strong> ves:</p>
<ul class="check">
<li><strong>Impresiones:</strong> veces que tu web ha salido en los resultados.</li>
<li><strong>Clics:</strong> veces que alguien ha entrado desde Google.</li>
<li><strong>Consultas:</strong> las palabras exactas que escribieron.</li>
<li><strong>Posición media:</strong> por dónde sueles salir. Cuanto más bajo el número, mejor.</li>
</ul>
<p>Solo cuenta lo que viene de Google: quien escribe tu dirección a mano o llega desde Instagram no aparece aquí.</p>

<h2 id="ficha">La ficha de Google: llamadas y «cómo llegar»</h2>
<p>Si tienes tu ficha de negocio verificada, el apartado <strong>Rendimiento</strong> enseña cuánta gente la ha visto y cuántos han pulsado para llamar, pedir indicaciones o entrar en la web. Para una tienda o un bar, esto suele decir más que las visitas. Cómo dejarla bien lo cuento en la <a href="google-business-profile-guia.html">guía de la ficha de Google</a>.</p>

<h2 id="contador">Un contador de visitas en la propia web</h2>
<p>Para saber todo lo que entra, venga de donde venga, la web necesita medirlo. Dos opciones habituales y gratuitas:</p>
<ul class="check">
<li><strong>Cloudflare Web Analytics:</strong> da visitas, páginas más vistas y de dónde llegan, sin usar cookies.</li>
<li><strong>Google Analytics:</strong> da mucho más detalle, pero usa cookies: la web tiene que pedir permiso antes y explicarlo en su política. Quien dice que no, no se cuenta.</li>
</ul>
${consejo("Si nadie va a mirar informes detallados, quédate con lo sencillo. Un número que miras vale más que veinte que no abres.")}

<h2 id="mes">Diez minutos al mes: qué apuntar</h2>
<p>Abre una hoja y, el primer lunes de cada mes, apunta los últimos 28 días:</p>
${tabla(["Qué apuntar", "Dónde se mira", "Si baja o está a cero"], [
  ["Impresiones y clics", "Search Console", "Revisa que la web esté en Google y que diga qué haces y dónde"],
  ["Palabras con las que te buscan", "Search Console", "Explica en la web lo que la gente escribe y todavía no cuentas"],
  ["Llamadas e indicaciones", "Ficha de Google", "Revisa horario, fotos, categoría y reseñas"],
  ["Visitas y páginas más vistas", "Contador de la web", "Pon el teléfono y el botón de contacto en esas páginas"],
  ["Mensajes y reservas recibidos", "Tu correo, WhatsApp o panel", "Comprueba que el formulario llega"],
])}
<p>Un ejemplo inventado: una ferretería de Tolosa ve que la encuentran por «copia de llaves» y que en su web no lo pone en ningún sitio. Añade un apartado con el horario y el teléfono, y al mes siguiente vuelve a mirar ese número.</p>

<h2 id="cuidado">Tres errores al leer los números</h2>
<ul class="check">
<li><strong>Mirarlos cada día.</strong> En un negocio pequeño suben y bajan solos; compara mes con mes y, si puedes, con el mismo mes del año anterior.</li>
<li><strong>Contarte a ti.</strong> Tus propias visitas y búsquedas también suman.</li>
<li><strong>Quedarte en las visitas.</strong> Lo que importa es cuántos te escriben o vienen. Pregunta a la gente cómo te ha encontrado y apúntalo.</li>
</ul>
<p>Si el problema es que los mensajes no te llegan, mira <a href="formulario-de-contacto-web-no-llega.html">cómo comprobar el formulario</a>. Y si no tienes claro qué debería tener tu web, empieza por <a href="que-debe-tener-web-negocio-local.html">qué debe tener la web de un negocio local</a>.</p>
${cta("¿No sabes si tu web te trae a alguien?", "Dime cuál es y te enseño, sin compromiso, cómo se ve y qué mejoraría.", "Pedir una muestra gratis")}
`,
  faq: [
    ["¿Puedo saber las visitas de mi web gratis?", "Sí. Google Search Console enseña lo que llega desde Google y un contador como Cloudflare Web Analytics o Google Analytics cuenta las visitas de la web. Las tres herramientas tienen uso gratuito."],
    ["¿Necesito aviso de cookies para contar visitas?", "Depende de la herramienta. Google Analytics usa cookies y el visitante tiene que aceptarlas antes. Search Console no pone nada en tu web, y Cloudflare Web Analytics mide sin cookies."],
    ["¿Cuántas visitas son normales para un negocio pequeño?", "No hay una cifra que valga para todos: depende del oficio, del pueblo y de cómo te busquen. Compárate contigo, mes con mes, y mira cuántas acaban en una llamada o un mensaje."],
  ],
  cierre: `Sigue leyendo: <a href="google-business-profile-guia.html">la ficha de Google de tu negocio</a>, <a href="formulario-de-contacto-web-no-llega.html">el formulario de tu web no llega</a> y <a href="automatizaciones.html">automatizaciones para negocios</a>.`,
},
/* ------------------------------------------------------------------ 01/01/2027 · Partes de trabajo por voz */
{
  slug: "partes-de-trabajo-por-voz-con-ia",
  fecha: "2027-01-01",
  bodyClass: "ia-pg",
  title: "Partes de trabajo por voz: del audio al parte con IA",
  headline: "Partes de trabajo dictados por voz: del audio al parte ordenado",
  desc: "Dicta el parte al salir de la obra y que la IA lo ordene: horas, material y pendientes. Pasos para talleres, fontaneros y reformas de Gipuzkoa.",
  ogdesc: "Dictar el parte con el móvil, pedir a la IA que lo ordene y revisarlo: así se evita reconstruir la semana de memoria a la hora de facturar.",
  keywords: "partes de trabajo por voz, parte de trabajo con ia, dictar partes de obra, automatizar partes de trabajo, ia para fontaneros, ia para talleres, automatizar tareas repetitivas negocio",
  crumb: "Partes de trabajo por voz",
  h1: "Partes de trabajo dictados por voz: del audio al parte ordenado",
  lede: "Sales de casa del cliente con las manos sucias y piensas: «luego lo apunto». El viernes toca facturar y no te acuerdas de cuántas horas fueron ni de qué pieza pusiste. Dictar el parte en el momento cuesta un minuto, y la IA puede dejarlo ordenado.",
  img: "stock/sec-taller-3", min: 4,
  area: ["Gipuzkoa"],
  cuerpo: `
<h2 id="datos">Paso 1 · Decide qué lleva siempre un parte</h2>
<p>Antes de hablar de herramientas, fija los datos. Si cada parte tiene los mismos, luego se facturan sin preguntar nada:</p>
<ul class="check">
<li><strong>Cliente y sitio:</strong> un nombre o un número de obra que entiendas tú.</li>
<li><strong>Fecha y horas:</strong> cuántas personas y cuánto tiempo.</li>
<li><strong>Qué se ha hecho,</strong> en dos frases.</li>
<li><strong>Material usado,</strong> con cantidades.</li>
<li><strong>Qué queda pendiente</strong> y quién lo tiene que resolver.</li>
</ul>
<p>Apúntalos en una nota del móvil y tenla a la vista las primeras semanas.</p>

<h2 id="dictar">Paso 2 · Dicta antes de arrancar la furgoneta</h2>
<p>El teclado del móvil tiene un icono de micrófono que convierte la voz en texto. Abre una nota y di los cinco datos seguidos, como se lo contarías a un compañero. No hace falta hablar bonito: repetir, corregirte o saltar de un tema a otro no importa, porque el orden viene después.</p>
<p>Un ejemplo inventado: un fontanero de Andoain sale de una cocina y dicta «casa de la calle Mayor, segundo, dos horas yo solo, cambiado el sifón y la llave de paso, un sifón, una llave de media pulgada, queda sellar la encimera el martes».</p>
${consejo("Dilo antes de moverte. Un parte dictado en la puerta del cliente tiene el material entero; el mismo parte reconstruido el viernes, casi nunca.")}

<h2 id="ordenar">Paso 3 · Pide a la IA que lo ordene</h2>
<p>Un asistente como ChatGPT, Gemini o Claude puede convertir ese texto suelto en un parte con apartados. Guarda una instrucción fija y pégala delante del dictado, por ejemplo:</p>
<blockquote><p>«Ordena este parte con: cliente, fecha, horas, trabajo hecho, material (lista con cantidades) y pendiente. No inventes nada. Si falta un dato, escribe FALTA.»</p></blockquote>
<p>Las dos últimas frases son las importantes. Sin ellas, la IA puede rellenar huecos con algo que suena bien y no pasó. Con la palabra FALTA ves de un vistazo qué completar.</p>

<h2 id="revisar">Paso 4 · Revisa y guárdalo siempre en el mismo sitio</h2>
<p>Lee el parte antes de darlo por bueno: medidas, nombres de piezas y números son donde más se equivoca el dictado. Después, a un único sitio: una hoja de cálculo con una fila por parte o una carpeta por mes. Lo que no vale es repartirlo entre audios, fotos y mensajes.</p>
${tabla(["Momento", "Lo haces tú", "Lo hace la máquina"], [
  ["Al terminar el trabajo", "Dictar los cinco datos", "Pasar la voz a texto"],
  ["Al final del día", "Revisar y completar lo que falte", "Ordenar en apartados"],
  ["A fin de semana", "Decidir qué se factura", "Sumar horas y material en la hoja"],
])}

<h2 id="cuidado">Lo que conviene no hacer</h2>
<ul class="check">
<li><strong>Dictar datos delicados.</strong> Evita DNI, cuentas bancarias o datos de salud, y no pongas el nombre completo del cliente si te basta con un número de obra. El RGPD también te obliga a ti.</li>
<li><strong>Enviar el parte al cliente sin leerlo.</strong></li>
<li><strong>Empezar por una aplicación grande.</strong> Prueba dos semanas con la nota y la hoja; si te sirve, ya se verá si merece la pena automatizar el paso de uno a otra.</li>
</ul>
<p>Con los partes al día, el presupuesto del siguiente trabajo parecido sale antes: lo cuento en <a href="presupuestos-mas-rapidos-negocio-pequeno.html">cómo hacer presupuestos más rápidos</a>. Y si lo que se te descontrola es el material, mira <a href="control-de-existencias-pedidos-negocio-pequeno.html">cómo controlar existencias y pedidos</a>.</p>
${cta("¿Quieres ver qué tarea te puedes quitar?", "Dime a qué te dedicas y te enseño, sin compromiso, por dónde empezaría.", "Pedir una muestra gratis")}
`,
  faq: [
    ["¿Puedo hacer partes de trabajo por voz sin instalar nada?", "Sí, para probar. El teclado del móvil ya pasa la voz a texto y puedes guardar los partes en una nota. El asistente de IA solo hace falta si quieres que te los ordene en apartados."],
    ["¿Se puede fiar uno de lo que escribe la IA?", "No sin leerlo. El dictado se equivoca con medidas y nombres de piezas, y la IA puede completar huecos. Pídele que no invente y que marque lo que falta, y revísalo antes de facturar."],
    ["¿Qué datos no debo dictar?", "DNI, cuentas bancarias, contraseñas y datos de salud. Para el parte basta con un nombre corto o un número de obra, las horas, el material y lo pendiente."],
  ],
  cierre: `Sigue leyendo: <a href="presupuestos-mas-rapidos-negocio-pequeno.html">presupuestos más rápidos</a>, <a href="que-automatizar-negocio-pequeno.html">qué automatizar en un negocio pequeño</a> y <a href="automatizaciones.html">automatizaciones para negocios</a>.`,
},
/* ------------------------------------------------------------------ 02/01/2027 · Cerrado por vacaciones */
{
  slug: "cerrado-por-vacaciones-avisar-google-web",
  fecha: "2027-01-02",
  bodyClass: "ia-pg",
  title: "Cerrado por vacaciones: avisa en Google y en tu web",
  headline: "Cerrado por vacaciones: cómo avisarlo en Google y en tu web",
  desc: "Antes de cerrar unos días, cambia el horario en Google, pon el aviso en tu web y deja la respuesta de WhatsApp lista. Pasos para negocios de Gipuzkoa.",
  ogdesc: "Horario especial en Google, un aviso claro en la web y la respuesta de WhatsApp: que nadie se encuentre la persiana bajada sin saberlo.",
  keywords: "cerrado por vacaciones google, horario especial google, cambiar horario en google, avisar vacaciones en la web, cerrado temporalmente google, aviso vacaciones negocio",
  crumb: "Cerrado por vacaciones",
  h1: "Cerrado por vacaciones: cómo avisarlo en Google y en tu web",
  lede: "Bajas la persiana una semana, pegas un cartel en la puerta y te vas. El cartel solo lo lee quien ya ha llegado hasta allí. Quien mira el móvil antes de salir de casa puede seguir viendo «Abierto».",
  img: "stock/sec-pan-3", min: 4,
  area: ["Gipuzkoa"],
  cuerpo: `
<h2 id="google">Paso 1 · Cambia el horario en Google</h2>
<p>Es lo primero, porque es lo que muchos miran en Maps. Según la <a href="https://support.google.com/business/answer/6303076?hl=es" rel="noopener">ayuda de Google sobre horarios especiales</a>, en tu Perfil de Empresa se hace así:</p>
<ol>
<li>Entra en tu Perfil de Empresa y ve a Editar, Información de empresa, Horario.</li>
<li>Junto a «Horario especial», pulsa Editar.</li>
<li>Elige o añade la fecha y marca «Cerrado». Si ese día abres menos, pon las horas.</li>
<li>Repite con cada día y guarda.</li>
</ol>
<p>Si vas a cerrar más de siete días, Google indica usar la opción <a href="https://support.google.com/business/answer/15300196?hl=es" rel="noopener">«Cerrado temporalmente»</a> en vez del horario especial. En ese caso apunta en el calendario el día que vuelves, para quitarla.</p>
<p>Revisa también los festivos: Google recomienda confirmar ese horario aunque sea el de siempre.</p>

<h2 id="web">Paso 2 · Un aviso en la web que se vea sin buscar</h2>
<p>Una franja arriba, en la portada, con tres datos:</p>
<ul class="check">
<li><strong>Qué días cierras,</strong> con fecha de inicio y de vuelta.</li>
<li><strong>Qué pasa con lo pendiente:</strong> encargos, citas o reservas.</li>
<li><strong>Cómo avisarte</strong> si algo no puede esperar.</li>
</ul>
<p>Un ejemplo inventado, para una panadería de Villabona: «Cerramos del 11 al 17 de enero. Volvemos el lunes 18. Los encargos para esa semana, por WhatsApp antes del día 9».</p>
${consejo("Escribe la fecha de vuelta, no «unos días». Y pon un recordatorio para quitar el aviso: un «cerrado por vacaciones» que sigue en marzo hace pensar que has cerrado del todo.")}

<h2 id="mensajes">Paso 3 · Deja la respuesta de WhatsApp y del correo</h2>
<p>La aplicación WhatsApp Business tiene un mensaje de ausencia que puedes activar para unas fechas. En el correo, la respuesta automática hace lo mismo. Di cuándo vuelves y cuándo vas a contestar, sin prometer una hora que no vayas a cumplir. Más sobre esto en <a href="contestar-whatsapp-correos-negocio-pequeno.html">cómo contestar WhatsApp y correos sin perder el día</a>.</p>

<h2 id="reservas">Paso 4 · Cierra las reservas de esos días</h2>
<p>Si recibes citas o reservas por internet, bloquea las fechas en el calendario. Es el paso que se olvida: el aviso dice que cierras y el formulario sigue aceptando mesa para el miércoles. Haz la prueba desde tu móvil intentando reservar un día cerrado.</p>
${tabla(["Dónde", "Qué cambiar", "Al volver"], [
  ["Google", "Horario especial o «Cerrado temporalmente»", "Comprobar que vuelve el horario normal"],
  ["Web", "Franja con fechas en la portada", "Quitarla"],
  ["Reservas y citas", "Bloquear los días", "Revisar la primera semana"],
  ["WhatsApp y correo", "Mensaje de ausencia con fecha", "Desactivarlo"],
  ["Redes y puerta", "Una publicación y el cartel", "Retirar el cartel"],
])}
<p>Si tu web no te deja poner un aviso sin llamar a alguien, apúntalo como mejora. Es uno de los puntos de <a href="que-debe-tener-web-negocio-local.html">qué debe tener la web de un negocio local</a>.</p>
${cta("¿Tu web no te deja avisar de un cierre?", "Dime cuál es y te enseño, sin compromiso, cómo quedaría.", "Pedir una muestra gratis")}
`,
  faq: [
    ["¿Horario especial o «Cerrado temporalmente»?", "La ayuda de Google indica horario especial para cierres de hasta siete días y «Cerrado temporalmente» cuando vas a cerrar más de siete días en temporada baja o sin fecha de vuelta."],
    ["¿Basta con cambiarlo en Google?", "No. La web, las reservas online y el mensaje de WhatsApp van aparte: si no los tocas, siguen como siempre."],
    ["¿Cuándo conviene avisar a los clientes?", "Con margen para que puedan adelantar el encargo o la cita: una o dos semanas antes suele dar tiempo en un negocio pequeño. Los habituales agradecen además un mensaje."],
  ],
  cierre: `Sigue leyendo: <a href="google-business-profile-guia.html">la ficha de Google de tu negocio</a>, <a href="contestar-whatsapp-correos-negocio-pequeno.html">contestar WhatsApp y correos</a> y <a href="automatizaciones.html">automatizaciones para negocios</a>.`,
},
];
