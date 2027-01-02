/**
 * Publica las guías de octubre de 2026 (articulos-octubre-a.mjs, -b.mjs y -c.mjs):
 *   1. escribe cada página con la carcasa común (gen-articulos-nacionales.mjs),
 *   2. añade su bloque «Sigue leyendo»,
 *   3. las da de alta en articulos.html, sitemap.xml y llms.txt,
 *   4. enlaza hacia ellas desde guías relacionadas ya publicadas.
 * Es idempotente: se puede relanzar sin duplicar nada. Solo ESCRIBE las páginas que aún no existen en web/
 * (las ya publicadas llevan retoques posteriores, como ?v=4 en las fotos, que regenerarlas borraría);
 * con --rehacer las reescribe todas.
 *
 * Uso: node herramientas/sitio/gen-articulos-nuevos.mjs [--rehacer]
 */
import fs from "node:fs";
import path from "node:path";
import { pagina, conservarRelacionados } from "./gen-articulos-nacionales.mjs";
import { ARTICULOS_A } from "./articulos-octubre-a.mjs";
import { ARTICULOS_B } from "./articulos-octubre-b.mjs";
import { ARTICULOS_C } from "./articulos-octubre-c.mjs";
import { ARTICULOS_NOV } from "./articulos-noviembre.mjs";
import { ARTICULOS_IA, ldServicio } from "./articulos-ia.mjs";
import { ARTICULOS_AGENTES } from "./articulos-agentes.mjs";
import { ARTICULOS_DIARIOS } from "./articulos-diarios.mjs";

const WEB = path.resolve("web");
/* 22/11/2026: un artículo con `publicar` (AAAA-MM-DD) no sale hasta ese día; con --borrador sale ya, para verlo. */
const HOY_ISO = new Date().toISOString().slice(0, 10);
const listo = (a) => !a.publicar || a.publicar <= HOY_ISO || process.argv.includes("--borrador");
const TODOS = [...ARTICULOS_A, ...ARTICULOS_B, ...ARTICULOS_C, ...ARTICULOS_NOV, ...ARTICULOS_IA, ...ARTICULOS_AGENTES, ...ARTICULOS_DIARIOS].filter(listo);
const REHACER = process.argv.includes("--rehacer");
const NUEVAS = TODOS.filter((a) => REHACER || !fs.existsSync(path.join(WEB, `${a.slug}.html`)));
const rd = (f) => fs.readFileSync(path.join(WEB, f), "utf8");
const wr = (f, t) => fs.writeFileSync(path.join(WEB, f), t);

/* Ficha de cada guía en la portada de artículos. */
const HUB = {
  "cuanto-cuesta-un-logo": { cat: "Branding", tag: "Precios", img: "stock/art-precio-web", alt: "Persona trabajando con un ordenador portátil", h2: "Cuánto cuesta un logo para tu negocio en 2026", p: "Lo que cuesta según quién lo haga, qué debe incluir cobre lo que cobre y qué preguntar antes de encargarlo." },
  "branding-para-negocio-pequeno": { cat: "Branding", tag: "Marca", img: "stock/art-redes-sociales", alt: "Pantalla con redes sociales de un negocio", h2: "Branding para un negocio pequeño: qué necesitas y qué no", p: "Cuándo basta con un logo, cuándo necesitas identidad y qué puedes dejar para más tarde." },
  "que-automatizar-negocio-pequeno": { cat: "Automatizaciones", tag: "Empezar", img: "stock/sec-pelu-1", alt: "Interior de una peluquería", h2: "Qué automatizar en un negocio pequeño y por dónde empezar", p: "Qué tareas merece la pena automatizar, cuáles no y cómo saber si te compensa." },
  "inteligencia-artificial-negocio-pequeno": { cat: "Automatizaciones", tag: "IA", img: "stock/art-seo-local", alt: "Persona buscando un negocio en el móvil", h2: "Inteligencia artificial para un negocio pequeño: qué funciona hoy", p: "Para qué sirve hoy la IA, dónde no la dejaría sola y qué exige la ley si hablas con clientes." },
  "diseno-web-profesional-que-incluye": { cat: "Empezar", tag: "Guías", h2: "Diseño web profesional: qué incluye y en qué se nota", p: "Qué debe llevar una web para llamarse profesional, en qué se diferencia de una plantilla y cómo comprobarlo antes de pagar.", img: "etxea-desk", alt: "Muestra de web de inmobiliaria, ejemplo de diseño web profesional" },
  "diseno-web-barato-merece-la-pena": { cat: "Precios y plazos", tag: "Precios", h2: "Diseño web barato: cuándo merece la pena y cuándo no", p: "Qué esperar de una web económica, las trampas del presupuesto (cuotas, permanencias, dominio ajeno) y seis preguntas antes de pagar.", img: "stock/art-precio-web", alt: "Escritorio de trabajo con portátil, representando el precio de una web" },
  "diseno-web-donostia-agencia-o-freelance": { cat: "Empezar", tag: "Donostia", h2: "Diseñador web freelance en Donostia o agencia: cuál elegir", p: "Diferencias reales en precio, trato y plazos, qué preguntar y por qué en una ciudad grande conviene pensar en tu barrio.", img: "pedala-desk", alt: "Muestra de web de tienda de bicis, ejemplo de web para un negocio de barrio" },
  "web-para-empresa-industrial-gipuzkoa": { cat: "Por sector", tag: "Industria", h2: "Web para empresa industrial en Gipuzkoa: qué necesita", p: "Capacidades, certificaciones, catálogo e idiomas: cómo convencer a un comprador técnico y captar clientes B2B.", img: "torloju-desk", alt: "Muestra de web de taller mecánico con presupuesto en un minuto" },
  "aviso-legal-privacidad-cookies-web-negocio": { cat: "Empezar", tag: "Legal", h2: "Aviso legal, privacidad y cookies en la web de tu negocio", p: "Qué exige la ley (LSSI y RGPD) a la web de un negocio, qué texto hace falta en cada caso y los errores más habituales.", img: "stock/art-redes-sociales", alt: "Móvil con redes sociales, representando los textos legales de una web" },
  "wordpress-wix-o-web-a-medida": { cat: "Empezar", tag: "Comparativa", h2: "WordPress, Wix o web a medida: cuál te conviene", p: "Comparativa sincera de coste, velocidad, mantenimiento y propiedad, y para quién sirve cada opción.", img: "stock/art-seo-local", alt: "Comercio local de calle, representando la elección de una plataforma web" },
  "web-para-fisioterapia-clinica": { cat: "Por sector", tag: "Fisioterapia", h2: "Web para fisioterapia: qué necesita una clínica", p: "Técnicas explicadas, equipo y colegiación, primera cita, precios y privacidad: lo que atrae pacientes.", img: "arin-desk", alt: "Muestra de web de fisioterapia con mapa del cuerpo" },
  "web-para-psicologo-consulta": { cat: "Por sector", tag: "Psicología", h2: "Web para psicólogo: qué necesita una consulta", p: "Tono sereno, primera sesión, privacidad de los datos de salud y euskera: cómo generar confianza antes de la primera cita.", img: "ekhi-desk", alt: "Muestra de web de psicología con tono sereno" },
  "web-para-inmobiliaria": { cat: "Por sector", tag: "Inmobiliaria", h2: "Web para inmobiliaria: qué necesita para captar vendedores", p: "Tasación gratuita, fichas, zonas y confianza: cómo captar propietarios sin depender de los portales.", img: "etxea-desk", alt: "Muestra de web de inmobiliaria con tasación gratuita" },
  "cuanto-cobra-disenador-web-freelance": { cat: "Precios y plazos", tag: "Precios", h2: "Cuánto cobra un diseñador web freelance en 2026", p: "Por proyecto o por horas, qué entra en el precio, en qué se diferencia de una agencia y seis preguntas antes de aceptar un presupuesto.", img: "stock/art-precio-web", alt: "Escritorio de trabajo con portátil, representando lo que cobra un diseñador web" },
  "diseno-web-euskadi-pais-vasco": { cat: "Empezar", tag: "Euskadi", h2: "Diseño web en Euskadi: precios y cómo elegir", p: "Qué cuesta una web en Gipuzkoa, Bizkaia y Álava, qué debe incluir, el euskera bien hecho y cómo trabajo a distancia desde Tolosa.", img: "errotatxo-desk", alt: "Web de la panadería Errotatxo de Tolosa, en castellano y euskera" },
  /* IA para negocios (6/11/2026) */
  "ia-para-negocios-gipuzkoa": { cat: "Automatizaciones", tag: "IA", img: "stock/art-seo-local", alt: "Persona buscando un negocio en el móvil", h2: "IA para negocios en Gipuzkoa: soluciones adaptadas a cada empresa", p: "Qué funciona hoy (Google y las IAs, reseñas respondidas, reservas), qué hace la IA y qué hago yo, con precio cerrado." },
  "ia-para-negocios-tolosa": { cat: "Automatizaciones", tag: "Tolosa", img: "stock/art-seo-local", alt: "Comercio de calle de un pueblo", h2: "IA para negocios en Tolosa y Tolosaldea", p: "Paso por tu negocio, te enseño en tu móvil lo que dicen Google y una IA de ti y te digo qué te ahorraría tiempo." },
  "ia-para-negocios-donostia": { cat: "Automatizaciones", tag: "Donostia", img: "hauspo-desk", alt: "Muestra de web de restaurante HAUSPO", h2: "IA para negocios en Donostia: para el negocio pequeño", p: "Reseñas en el idioma del cliente, carta en idiomas, Google y las IAs y reservas, para el bar, la tienda o el alojamiento." },
  "ia-para-restaurantes-gipuzkoa": { cat: "Por sector", tag: "Restaurantes", img: "hauspo-desk", alt: "Muestra de web de restaurante HAUSPO con reservas", h2: "IA para restaurantes y bares: reseñas, carta y reservas", p: "Reseñas contestadas con tu tono, carta en cuatro idiomas, Google y las IAs y reservas de mesa sin comisión." },
  "ia-para-peluquerias-estetica-gipuzkoa": { cat: "Por sector", tag: "Peluquerías", img: "stock/sec-pelu-1", alt: "Interior de una peluquería", h2: "IA para peluquerías y centros de estética", p: "Citas online sin IA y sin comisión, reseñas contestadas y lo que dice de ti una IA." },
  "ia-para-casas-rurales-gipuzkoa": { cat: "Por sector", tag: "Casas rurales", img: "aberri-desk", alt: "Web de la casa rural A.Berri de Getaria", h2: "IA para casas rurales: reservas propias y reseñas", p: "Reservas sin comisión con calendario, reseñas en el idioma del huésped y cómo te ven Google y las IAs." },
  /* Agentes de IA (22/11/2026; se publican el 29/11) */
  "agentes-ia-empresas-gipuzkoa": { cat: "Automatizaciones", tag: "Agentes de IA", img: "stock/art-seo-local", alt: "Persona usando el móvil en un comercio", h2: "Agentes de IA para empresas en Gipuzkoa: cuándo compensan", p: "Qué es un agente, en qué se diferencia de un chatbot, cuáles compensan en un negocio pequeño, cuánto cuestan y la ley. Con uno para probar." },
  /* Artículos diarios de seo-diario (15/12/2026) */
  "contestar-whatsapp-correos-negocio-pequeno": { cat: "Automatizaciones", tag: "WhatsApp y correo", img: "stock/art-seo-local", alt: "Persona usando el móvil en un comercio", h2: "Contestar WhatsApp y correos sin perder el día", p: "Respuestas rápidas de WhatsApp Business, plantillas de correo y dónde ayuda la IA, con tu tono." },
  "web-no-segura-https-certificado-negocio": { cat: "Empezar", tag: "Seguridad", img: "stock/art-seo-local", alt: "Persona mirando una web en el móvil", h2: "Tu web aparece como «No segura»: qué hacer", p: "Qué significa el aviso, qué es el certificado https y cómo comprobarlo y arreglarlo en un negocio pequeño." },
  "recordatorios-de-cita-menos-ausencias-negocio": { cat: "Automatizaciones", tag: "Citas", img: "stock/art-seo-local", alt: "Persona usando el móvil en un comercio", h2: "Recordatorios de cita: menos ausencias sin perseguir a nadie", p: "Confirmación al reservar, aviso previo y un mensaje tipo de WhatsApp para que no te dejen plantado, en un negocio pequeño de Gipuzkoa." },
  "como-publicar-pagina-web-negocio-checklist": { cat: "Empezar", tag: "Publicar", img: "stock/art-seo-local", alt: "Persona mirando una web en el móvil", h2: "Cómo publicar una página web para tu negocio", p: "Checklist de lo que comprobar antes de publicar (dominio, https, móvil, datos) y de lo que hacer después (Search Console, ficha de Google)." },
  "web-lenta-por-que-y-que-hacer-negocio": { cat: "Webs", tag: "Velocidad", img: "stock/art-seo-local", alt: "Persona mirando una web en el móvil", h2: "Web lenta: por qué tarda en cargar y qué hacer", p: "Fotos pesadas, demasiados añadidos o alojamiento flojo: cómo medir tu web y qué arreglar primero para que cargue rápido en el móvil." },
  "presupuestos-mas-rapidos-negocio-pequeno": { cat: "Automatizaciones", tag: "Presupuestos", img: "stock/art-precio-web", alt: "Persona trabajando con un ordenador portátil", h2: "Cómo hacer presupuestos más rápido", p: "Lista de precios, plantilla y un borrador con IA que tú revisas, para que no se queden para el sábado." },
  "renovar-pagina-web-sin-perder-google": { cat: "Webs", tag: "Renovar", img: "stock/sec-rest-2", alt: "Dos cocineros emplatando en un restaurante", h2: "Renovar tu web sin perder lo que tienes en Google", p: "Qué apuntar antes, qué direcciones conservar, redirecciones 301 y qué revisar después de publicar." },
  "ordenar-facturas-proveedores-negocio-pequeno": { cat: "Automatizaciones", tag: "Facturas", img: "stock/sec-cafe-1", alt: "Baristas preparando cafés en la barra", h2: "Ordenar las facturas sin perder el domingo", p: "Un solo sitio, foto al llegar, una hoja sencilla y la IA que propone los datos para que tú los revises." },
  "fotos-para-la-web-de-tu-negocio-con-el-movil": { cat: "Webs", tag: "Fotos", img: "stock/sec-pan-1", alt: "Panes artesanos con espigas de trigo", h2: "Fotos para tu web hechas con el móvil", p: "Qué fotografiar, con qué luz, cómo enviarlas sin que pierdan calidad y qué permisos pedir." },
  "control-de-existencias-pedidos-negocio-pequeno": { cat: "Automatizaciones", tag: "Existencias", img: "stock/sec-flor-1", alt: "Cubos de flores en la entrada de una floristería", h2: "Control de existencias y pedidos sin ir de memoria", p: "Lista corta, un mínimo por producto, una hoja que avisa y el borrador del pedido." },
  "textos-para-la-web-de-tu-negocio-que-escribir": { cat: "Webs", tag: "Textos", img: "stock/sec-taller-1", alt: "Manos de un mecánico trabajando en un motor", h2: "Qué escribir en la web de tu negocio", p: "Portada, servicios, sobre nosotros y contacto: qué poner, qué borrar y un ejemplo de taller." },
  "traducir-al-euskera-carta-carteles-negocio": { cat: "Webs", tag: "Euskera", img: "stock/sec-rest-1", alt: "Un plato servido en la mesa de un restaurante, con copas y pan", h2: "Traducir al euskera la carta y los carteles", p: "Qué traductor usar, qué revisar y qué no traducir antes de imprimir nada." },
  "recordatorios-facturas-sin-cobrar-negocio": { cat: "Automatizaciones", tag: "Cobros", img: "stock/sec-taller-2", alt: "Interior de un taller lleno de herramientas y neumáticos", h2: "Facturas sin cobrar: recordatorios que no se olvidan", p: "Una lista con vencimientos, tres mensajes ya escritos y lo que dice la ley de morosidad entre empresas." },
  "como-funciona-oi-studio-agentes-ia": { cat: "Automatizaciones", tag: "Caso propio", img: "stock/art-seo-local", alt: "Persona trabajando con el ordenador", h2: "Cómo funciona OI Studio con 44 agentes de IA", p: "Qué hace la IA, qué decido yo y qué ha fallado en un estudio que funciona con agentes. Lo que te sirve para tu negocio." },
  "formulario-de-contacto-web-no-llega": { cat: "Webs", tag: "Contacto", img: "stock/sec-cafe-3", alt: "Interior de una cafetería con el mostrador y varias mesas ocupadas", h2: "El formulario de tu web no llega: cómo comprobarlo", p: "Una prueba de cinco minutos, dónde se pierden los mensajes y qué pedir a quien te lleva la web." },
  "encargos-whatsapp-negocio-sin-perder-ninguno": { cat: "Automatizaciones", tag: "Encargos", img: "stock/sec-pan-2", alt: "Mostrador y estantes de una panadería con una persona atendiendo", h2: "Encargos por WhatsApp sin perder ninguno", p: "Qué datos pedir, una sola lista, la confirmación por escrito y dónde ayuda la IA." },
  "partes-de-trabajo-por-voz-con-ia": { cat: "Automatizaciones", tag: "Partes", img: "stock/sec-taller-3", alt: "Un mecánico sonriendo junto al motor abierto de un coche amarillo", h2: "Partes de trabajo dictados por voz: del audio al parte ordenado", p: "Dictar en la puerta del cliente, que la IA ordene horas, material y pendientes, y revisarlo antes de facturar." },
  "cuantas-visitas-tiene-tu-web-como-saberlo": { cat: "Webs", tag: "Visitas", img: "stock/art-precio-web", alt: "Persona trabajando con un ordenador portátil", h2: "Cuántas visitas tiene tu web y cómo saberlo", p: "Tres herramientas gratuitas, qué apuntar una vez al mes y qué hacer con cada número." },
  "cerrado-por-vacaciones-avisar-google-web": { cat: "Webs", tag: "Google", img: "stock/sec-pan-3", alt: "Mostrador de una panadería", h2: "Cerrado por vacaciones: cómo avisarlo en Google y en tu web", p: "Horario especial en Google, aviso con fechas en la web, reservas bloqueadas y mensaje de ausencia." },
};

/* Enlaces «Sigue leyendo» de cada guía nueva. */
const REL = {
  "cerrado-por-vacaciones-avisar-google-web": ["google-business-profile-guia", "contestar-whatsapp-correos-negocio-pequeno", "que-debe-tener-web-negocio-local"],
  "encargos-whatsapp-negocio-sin-perder-ninguno": ["contestar-whatsapp-correos-negocio-pequeno", "control-de-existencias-pedidos-negocio-pequeno", "recordatorios-de-cita-menos-ausencias-negocio"],
  "partes-de-trabajo-por-voz-con-ia": ["presupuestos-mas-rapidos-negocio-pequeno", "control-de-existencias-pedidos-negocio-pequeno", "que-automatizar-negocio-pequeno"],
  "cuantas-visitas-tiene-tu-web-como-saberlo": ["google-business-profile-guia", "formulario-de-contacto-web-no-llega", "que-debe-tener-web-negocio-local"],
  "formulario-de-contacto-web-no-llega": ["dominio-alojamiento-correo-profesional", "que-debe-tener-web-negocio-local", "contestar-whatsapp-correos-negocio-pequeno"],
  "textos-para-la-web-de-tu-negocio-que-escribir": ["que-debe-tener-web-negocio-local", "fotos-para-la-web-de-tu-negocio-con-el-movil", "como-publicar-pagina-web-negocio-checklist"],
  "traducir-al-euskera-carta-carteles-negocio": ["web-bilingue-euskera-castellano", "textos-para-la-web-de-tu-negocio-que-escribir", "contestar-whatsapp-correos-negocio-pequeno"],
  "recordatorios-facturas-sin-cobrar-negocio": ["ordenar-facturas-proveedores-negocio-pequeno", "presupuestos-mas-rapidos-negocio-pequeno", "control-de-existencias-pedidos-negocio-pequeno"],
  "control-de-existencias-pedidos-negocio-pequeno": ["ordenar-facturas-proveedores-negocio-pequeno", "que-automatizar-negocio-pequeno", "presupuestos-mas-rapidos-negocio-pequeno"],
  "fotos-para-la-web-de-tu-negocio-con-el-movil": ["web-lenta-por-que-y-que-hacer-negocio", "google-business-profile-guia", "como-publicar-pagina-web-negocio-checklist"],
  "ordenar-facturas-proveedores-negocio-pequeno": ["que-automatizar-negocio-pequeno", "presupuestos-mas-rapidos-negocio-pequeno", "contestar-whatsapp-correos-negocio-pequeno"],
  "cuanto-cuesta-un-logo": ["branding-para-negocio-pequeno", "precio-diseno-web-profesional", "como-elegir-disenador-web-gipuzkoa"],
  "branding-para-negocio-pequeno": ["cuanto-cuesta-un-logo", "que-debe-tener-web-negocio-local", "conseguir-resenas-google-negocio-local"],
  "que-automatizar-negocio-pequeno": ["inteligencia-artificial-negocio-pequeno", "conseguir-resenas-google-negocio-local", "google-business-profile-guia"],
  "inteligencia-artificial-negocio-pequeno": ["que-automatizar-negocio-pequeno", "conseguir-resenas-google-negocio-local", "aviso-legal-privacidad-cookies-web-negocio"],
  "diseno-web-profesional-que-incluye": ["precio-diseno-web-profesional", "que-debe-tener-web-negocio-local", "aviso-legal-privacidad-cookies-web-negocio"],
  "diseno-web-barato-merece-la-pena": ["precio-diseno-web-profesional", "cuanto-cuesta-mantener-una-web-al-ano", "ayudas-subvenciones-pagina-web-gipuzkoa"],
  "diseno-web-donostia-agencia-o-freelance": ["como-elegir-disenador-web-gipuzkoa", "google-business-profile-guia", "precio-diseno-web-profesional"],
  "web-para-empresa-industrial-gipuzkoa": ["web-para-taller-mecanico", "web-bilingue-euskera-castellano", "seo-local-tolosa-google-maps"],
  "aviso-legal-privacidad-cookies-web-negocio": ["que-debe-tener-web-negocio-local", "pagina-web-para-autonomos", "como-crear-pagina-web-negocio-paso-a-paso"],
  "wordpress-wix-o-web-a-medida": ["landing-page-o-web-completa", "cuanto-cuesta-mantener-una-web-al-ano", "precio-diseno-web-profesional"],
  "web-para-fisioterapia-clinica": ["web-para-psicologo-consulta", "web-para-clinica-veterinaria", "google-business-profile-guia"],
  "web-para-psicologo-consulta": ["web-para-fisioterapia-clinica", "web-bilingue-euskera-castellano", "aviso-legal-privacidad-cookies-web-negocio"],
  "web-para-inmobiliaria": ["google-business-profile-guia", "conseguir-resenas-google-negocio-local", "precio-diseno-web-profesional"],
  "cuanto-cobra-disenador-web-freelance": ["precio-diseno-web-profesional", "diseno-web-barato-merece-la-pena", "diseno-web-donostia-agencia-o-freelance"],
  "diseno-web-euskadi-pais-vasco": ["web-bilingue-euskera-castellano", "ayudas-subvenciones-pagina-web-gipuzkoa", "como-elegir-disenador-web-gipuzkoa"],
  "ia-para-negocios-gipuzkoa": ["ia-para-negocios-tolosa", "ia-para-restaurantes-gipuzkoa", "inteligencia-artificial-negocio-pequeno"],
  "ia-para-negocios-tolosa": ["ia-para-negocios-gipuzkoa", "seo-local-tolosa-google-maps", "conseguir-resenas-google-negocio-local"],
  "ia-para-negocios-donostia": ["ia-para-negocios-gipuzkoa", "ia-para-restaurantes-gipuzkoa", "diseno-web-donostia-agencia-o-freelance"],
  "ia-para-restaurantes-gipuzkoa": ["ia-para-negocios-gipuzkoa", "web-para-restaurante-hosteleria", "conseguir-resenas-google-negocio-local"],
  "ia-para-peluquerias-estetica-gipuzkoa": ["ia-para-negocios-gipuzkoa", "web-para-peluqueria-centro-estetica", "conseguir-resenas-google-negocio-local"],
  "ia-para-casas-rurales-gipuzkoa": ["ia-para-negocios-gipuzkoa", "google-business-profile-guia", "conseguir-resenas-google-negocio-local"],
  "agentes-ia-empresas-gipuzkoa": ["como-funciona-oi-studio-agentes-ia", "ia-para-negocios-gipuzkoa", "inteligencia-artificial-negocio-pequeno"],
  "como-funciona-oi-studio-agentes-ia": ["agentes-ia-empresas-gipuzkoa", "ia-para-negocios-gipuzkoa", "que-automatizar-negocio-pequeno"],
  "web-no-segura-https-certificado-negocio": ["dominio-alojamiento-correo-profesional", "que-debe-tener-web-negocio-local", "mantenimiento-web-al-dia"],
  "recordatorios-de-cita-menos-ausencias-negocio": ["contestar-whatsapp-correos-negocio-pequeno", "reservas-online-sin-comisiones", "que-automatizar-negocio-pequeno"],
  "como-publicar-pagina-web-negocio-checklist": ["como-crear-pagina-web-negocio-paso-a-paso", "dominio-alojamiento-correo-profesional", "que-debe-tener-web-negocio-local"],
  "presupuestos-mas-rapidos-negocio-pequeno": ["contestar-whatsapp-correos-negocio-pequeno", "recordatorios-de-cita-menos-ausencias-negocio", "que-automatizar-negocio-pequeno"],
  "web-lenta-por-que-y-que-hacer-negocio": ["mantenimiento-web-al-dia", "que-debe-tener-web-negocio-local", "web-no-segura-https-certificado-negocio"],
  "renovar-pagina-web-sin-perder-google": ["como-publicar-pagina-web-negocio-checklist", "web-lenta-por-que-y-que-hacer-negocio", "como-elegir-disenador-web-gipuzkoa"],
  "contestar-whatsapp-correos-negocio-pequeno": ["que-automatizar-negocio-pequeno", "inteligencia-artificial-negocio-pequeno", "reservas-online-sin-comisiones"],
};

/* Y las guías ya publicadas que enlazan hacia las nuevas (se añade una tarjeta al final). */
const RECIPROCO = {
  "control-de-existencias-pedidos-negocio-pequeno": ["encargos-whatsapp-negocio-sin-perder-ninguno"],
  "conseguir-resenas-google-negocio-local": ["inteligencia-artificial-negocio-pequeno", "que-automatizar-negocio-pequeno"],
  "web-para-peluqueria-centro-estetica": ["que-automatizar-negocio-pequeno"],
  "web-para-restaurante-hosteleria": ["que-automatizar-negocio-pequeno"],
  "pagina-web-para-autonomos": ["cuanto-cuesta-un-logo", "branding-para-negocio-pequeno"],
  "que-debe-tener-web-negocio-local": ["branding-para-negocio-pequeno"],
  "precio-diseno-web-profesional": ["diseno-web-barato-merece-la-pena", "diseno-web-profesional-que-incluye", "cuanto-cobra-disenador-web-freelance"],
  "cuanto-cuesta-mantener-una-web-al-ano": ["wordpress-wix-o-web-a-medida"],
  "landing-page-o-web-completa": ["wordpress-wix-o-web-a-medida"],
  "dominio-eus-es-com": ["wordpress-wix-o-web-a-medida", "diseno-web-euskadi-pais-vasco"],
  "que-debe-tener-web-negocio-local": ["diseno-web-profesional-que-incluye", "aviso-legal-privacidad-cookies-web-negocio"],
  "pagina-web-para-autonomos": ["aviso-legal-privacidad-cookies-web-negocio", "web-para-psicologo-consulta"],
  "como-crear-pagina-web-negocio-paso-a-paso": ["aviso-legal-privacidad-cookies-web-negocio"],
  "como-elegir-disenador-web-gipuzkoa": ["diseno-web-donostia-agencia-o-freelance", "diseno-web-profesional-que-incluye", "cuanto-cobra-disenador-web-freelance", "diseno-web-euskadi-pais-vasco"],
  "web-para-clinica-veterinaria": ["web-para-fisioterapia-clinica"],
  "web-para-peluqueria-centro-estetica": ["web-para-fisioterapia-clinica"],
  "web-para-taller-mecanico": ["web-para-empresa-industrial-gipuzkoa"],
  "web-bilingue-euskera-castellano": ["web-para-psicologo-consulta", "web-para-empresa-industrial-gipuzkoa", "diseno-web-euskadi-pais-vasco"],
  "seo-local-tolosa-google-maps": ["web-para-inmobiliaria"],
  "google-business-profile-guia": ["web-para-fisioterapia-clinica", "web-para-inmobiliaria"],
  "diseno-web-barato-merece-la-pena": ["cuanto-cobra-disenador-web-freelance"],
  "diseno-web-donostia-agencia-o-freelance": ["cuanto-cobra-disenador-web-freelance"],
  "diseno-web-profesional-que-incluye": ["cuanto-cobra-disenador-web-freelance"],
  "ayudas-subvenciones-pagina-web-gipuzkoa": ["diseno-web-euskadi-pais-vasco"],
  /* IA para negocios (6/11/2026). Van al final: las claves repetidas de arriba se pisarían. */
  "inteligencia-artificial-negocio-pequeno": ["ia-para-negocios-gipuzkoa"],
  "que-automatizar-negocio-pequeno": ["ia-para-negocios-gipuzkoa"],
  "web-para-restaurante-hosteleria": ["ia-para-restaurantes-gipuzkoa"],
  "web-para-peluqueria-centro-estetica": ["ia-para-peluquerias-estetica-gipuzkoa"],
  "seo-local-tolosa-google-maps": ["ia-para-negocios-tolosa"],
  "diseno-web-donostia-agencia-o-freelance": ["ia-para-negocios-donostia"],
  /* Agentes de IA (22/11/2026). */
  "ia-para-negocios-gipuzkoa": ["agentes-ia-empresas-gipuzkoa", "como-funciona-oi-studio-agentes-ia"],
  "inteligencia-artificial-negocio-pequeno": ["agentes-ia-empresas-gipuzkoa"],
  "que-automatizar-negocio-pequeno": ["como-funciona-oi-studio-agentes-ia"],
  "ia-para-negocios-donostia": ["agentes-ia-empresas-gipuzkoa"],
  /* Artículos diarios (16/12/2026). */
  "que-automatizar-negocio-pequeno": ["como-funciona-oi-studio-agentes-ia", "contestar-whatsapp-correos-negocio-pequeno"],
  "inteligencia-artificial-negocio-pequeno": ["agentes-ia-empresas-gipuzkoa", "contestar-whatsapp-correos-negocio-pequeno"],
};
/* 31/12/2026: enlaces de entrada al artículo de las visitas (se suman a lo que ya tenga cada guía). */
for (const p of ["formulario-de-contacto-web-no-llega", "google-business-profile-guia"]) RECIPROCO[p] = [...(RECIPROCO[p] || []), "cuantas-visitas-tiene-tu-web-como-saberlo"];
/* 01/01/2027: enlaces de entrada al artículo de los partes por voz. */
for (const p of ["presupuestos-mas-rapidos-negocio-pequeno", "control-de-existencias-pedidos-negocio-pequeno"]) RECIPROCO[p] = [...(RECIPROCO[p] || []), "partes-de-trabajo-por-voz-con-ia"];

/* 02/01/2027: enlaces de entrada al artículo de las vacaciones. */
for (const p of ["google-business-profile-guia", "contestar-whatsapp-correos-negocio-pequeno"]) RECIPROCO[p] = [...(RECIPROCO[p] || []), "cerrado-por-vacaciones-avisar-google-web"];

const INI = "<!-- RELACIONADOS:inicio -->", FIN = "<!-- RELACIONADOS:fin -->";
const hub0 = rd("articulos.html");
const catDe = (slug) => HUB[slug]?.cat || hub0.match(new RegExp(`data-cat="([^"]+)" href="${slug}\\.html"`))?.[1] || "Empezar";
const tituloDe = (slug) => (rd(`${slug}.html`).match(/<title>([^<]*)<\/title>/)?.[1] || slug).replace(/ \| OI Studio$/, "");
const descDe = (slug) => {
  const d = (rd(`${slug}.html`).match(/<meta name="description" content="([^"]*)"/)?.[1] || "").replace(/&amp;/g, "&").replace(/&quot;/g, '"');
  if (d.length <= 112) return d;
  return d.slice(0, 112).replace(/\s+\S*$/, "") + "…";
};
const li = (slug) => `<li><a href="${slug}.html"><span class="rel__k">${catDe(slug)}</span><b>${tituloDe(slug)}</b><span>${descDe(slug)}</span></a></li>`;

/* Estilo del bloque: se toma de una guía que ya lo tiene. */
const molde = rd("landing-page-o-web-completa.html");
const estiloRel = molde.slice(molde.indexOf(INI), molde.indexOf("<h2 id=\"rel-t\""));
const bloque = (slugs) => `${estiloRel}<h2 id="rel-t" class="rel__h">Sigue leyendo</h2>\n<ul class="rel__grid">\n${slugs.map(li).join("\n")}\n</ul>\n</div>\n</section>\n${FIN}\n`;

/* 1. Páginas. */
let escritas = 0;
for (const a of NUEVAS) {
  const ruta = path.join(WEB, `${a.slug}.html`);
  let h = pagina(a).replace(/\r?\n/g, "\n");
  if (a.bodyClass) {
    /* Páginas de IA: títulos en mayúsculas y nodo Service en el JSON-LD. */
    h = h.replace("<body>", `<body class="${a.bodyClass}">`);
    h = h.replace("</head>", "<style>.ia-pg .art-hero h1,.ia-pg .art h2,.ia-pg .cta-band h3{text-transform:uppercase;letter-spacing:0;}</style>\n</head>");
    h = h.replace('"@graph": [', '"@graph": [\n    ' + JSON.stringify(ldServicio(a)) + ",");
  }
  if (a.globo) {
    /* 22/11/2026 (Oier: «bolas del mundo y animaciones muy pros»): globo 3D bajo la entradilla y cifras que cuentan. */
    const CSS = `<style>
.art-hero .ia-globo{position:relative;width:min(560px,100%);aspect-ratio:1;margin:26px auto -12%;opacity:0;transform:translateY(26px) scale(.96);animation:iaGloboIn 1.5s cubic-bezier(.2,.75,.25,1) .1s forwards;-webkit-mask-image:linear-gradient(#000 58%,transparent 90%);mask-image:linear-gradient(#000 58%,transparent 90%);}
.ia-globo canvas{width:100%;height:100%;display:block;cursor:grab;touch-action:pan-y;}
.ia-globo.is-arrastrando canvas{cursor:grabbing;}
.ia-globo__lbl{position:absolute;position-anchor:--cobe-tolosa;bottom:anchor(top);left:anchor(center);transform:translate(-50%,-8px);font-size:11.5px;letter-spacing:.09em;text-transform:uppercase;background:var(--ink);color:#fff;padding:5px 10px;border-radius:999px;opacity:var(--cobe-visible-tolosa,0);transition:opacity .5s;pointer-events:none;white-space:nowrap;}
@supports not (position-anchor:--a){.ia-globo__lbl{display:none;}}
.ia-globo--sin-webgl{display:none;}
@keyframes iaGloboIn{to{opacity:1;transform:none;}}
.ia-cifras{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:30px 0 34px;}
.ia-cifras>div{background:var(--surface);border:1px solid var(--border);border-radius:var(--r-md);padding:22px 18px;}
.ia-cifras.ia-anim>div{opacity:0;transform:translateY(18px);transition:opacity .9s ease,transform 1s cubic-bezier(.2,.75,.25,1);}
.ia-cifras.ia-anim.is-visto>div{opacity:1;transform:none;}
.ia-cifras.ia-anim>div:nth-child(2){transition-delay:.12s;}
.ia-cifras.ia-anim>div:nth-child(3){transition-delay:.24s;}
.ia-cifras b{display:block;font-family:"Fraunces",serif;font-weight:500;font-size:clamp(40px,7vw,64px);line-height:1;color:var(--ink);font-variant-numeric:tabular-nums;}
.ia-cifras span{display:block;margin-top:10px;font-size:12.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--text-muted);}
@media(max-width:600px){.ia-cifras{gap:8px;}.ia-cifras>div{padding:16px 12px;}.ia-cifras span{font-size:11px;}}
@media(prefers-reduced-motion:reduce){.art-hero .ia-globo{animation:none;opacity:1;transform:none;}}
</style>`;
    h = h.replace("</head>", CSS + "\n</head>");
    h = h.replace(/(<p class="lede">[\s\S]*?<\/p>)/, '$1\n<div class="ia-globo" aria-hidden="true"><canvas></canvas><span class="ia-globo__lbl">Tolosa</span></div>');
    h = h.replace("</body>", '<script type="module" src="/assets/globo-ia.js?v=1"></script>\n</body>');
  }
  if (a.asistente) {
    /* Asistente con IA de la web, sin botón flotante: lo abre el botón «Habla con la IA» de la página. */
    h = h.replace("</body>", '<script src="/assets/js/oi-asistente.js?v=1" data-api="https://oi-asistente.oi-studio-web.workers.dev" data-negocio="oiwebstudio" data-boton="no" defer></script>\n</body>');
  }
  h = conservarRelacionados(ruta, h);
  fs.writeFileSync(ruta, h);
  escritas++;
}
/* 2. «Sigue leyendo» (necesita que todas las páginas existan ya). */
for (const a of NUEVAS) {
  let h = rd(`${a.slug}.html`);
  if (h.includes(INI)) h = h.slice(0, h.indexOf(INI)) + h.slice(h.indexOf(FIN) + FIN.length).replace(/^\n/, "");
  /* Dentro de <main> si lo hay (auditoría 7/12/2026, B03-12): «Sigue leyendo» es contenido, no pie. */
  const ancla = h.includes("</main>") ? h.indexOf("</main>") : h.indexOf('<footer class="footer">');
  if (ancla < 0) throw new Error("sin pie en " + a.slug);
  h = h.slice(0, ancla) + bloque(REL[a.slug]) + h.slice(ancla);
  wr(`${a.slug}.html`, h);
}
console.log("páginas escritas:", escritas, NUEVAS.map((a) => a.slug).join(", "));

/* 3. Portada de artículos. */
{
  let h = rd("articulos.html");
  const tarjetas = TODOS.filter((a) => !h.includes(`href="${a.slug}.html"`)).map((a) => {
    const c = HUB[a.slug];
    return `<a class="post-card" data-cat="${c.cat}" href="${a.slug}.html">
<div class="thumb"><picture><source srcset="assets/${c.img}.webp" type="image/webp"/><img src="assets/${c.img}.jpg" alt="${c.alt}" loading="lazy" width="900" height="562" style="object-fit:cover"/></picture></div>
<div class="body">
<span class="tag">${c.tag}</span>
<h2>${c.h2}</h2>
<p>${c.p}</p>
<div class="meta"><span>${["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"][Number(a.fecha.slice(5, 7)) - 1]} ${a.fecha.slice(0, 4)}</span><span class="rd">Leer · ${a.min} min</span></div>
</div>
</a>

`;
  });
  if (tarjetas.length) {
    const i = h.indexOf('<a class="post-card"');
    h = h.slice(0, i) + tarjetas.join("") + h.slice(i);
    wr("articulos.html", h);
  }
  console.log("tarjetas nuevas en articulos.html:", tarjetas.length);
}

/* 4. Sitemap y llms.txt. */
{
  let s = rd("sitemap.xml");
  let n = 0;
  for (const a of TODOS) {
    if (s.includes(`/${a.slug}.html`)) continue;
    s = s.replace("</urlset>", `  <url><loc>https://oiwebstudio.com/${a.slug}.html</loc><lastmod>${a.fecha}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>\n</urlset>`);
    n++;
  }
  wr("sitemap.xml", s);
  let l = rd("llms.txt");
  let m = 0;
  for (const a of TODOS) {
    if (l.includes(`/${a.slug}.html`)) continue;
    const linea = `- [${a.crumb}](https://oiwebstudio.com/${a.slug}.html): ${a.ogdesc}\n`;
    const fin = l.indexOf("\n\n", l.indexOf("## Guías"));
    l = fin < 0 ? l.trimEnd() + "\n" + linea : l.slice(0, fin + 1) + linea + l.slice(fin + 1);
    m++;
  }
  wr("llms.txt", l);
  console.log("sitemap +", n, "· llms.txt +", m);
}

/* 5. Enlaces desde guías ya publicadas. */
{
  let n = 0;
  for (const [pag, nuevos] of Object.entries(RECIPROCO)) {
    let h = rd(`${pag}.html`);
    if (!h.includes(FIN)) { console.log("  (sin bloque «Sigue leyendo»)", pag); continue; }
    const fin = h.indexOf("</ul>", h.indexOf('class="rel__grid"'));
    let anadir = "";
    for (const s of nuevos) if (!h.includes(`href="${s}.html"><span class="rel__k">`)) anadir += li(s) + "\n";
    if (!anadir) continue;
    h = h.slice(0, fin) + anadir + h.slice(fin);
    wr(`${pag}.html`, h);
    n++;
  }
  console.log("guías con enlaces nuevos:", n);
}
