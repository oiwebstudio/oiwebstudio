/**
 * Páginas fuera de Gipuzkoa: la de toda España (trabajo a distancia) y las
 * tres comunidades limítrofes. Textos a mano; nada que no se pueda sostener.
 * El plan de pago, el dominio y el hosting repiten lo que ya dice precios.html.
 */
const PAGO = "Pagas una sola vez, al final: cuando la web está terminada y publicada. Si te viene mejor otra forma de pago, lo hablamos. Los precios son sin IVA.";
const DOMINIO = "Van dentro de la cuota de 28 €/mes, que lleva cada web: registro el dominio a tu nombre y dejo la web publicada con https. La web es tuya, no queda atada a mí.";
const VER = "Sí. Las muestras del portfolio están publicadas y se pueden abrir y recorrer, y además te preparo una muestra con tu negocio, gratis y sin compromiso. Solo si te convence, seguimos.";
const REMOTO = "El precio es el mismo estés donde estés: web de una página desde 420€, web con secciones desde 540€ y tienda online desde 880€ (+ IVA).";
const PRECIO = (donde) => ["¿Cuánto cuesta una web para un negocio de " + donde + "?", "Web de una página desde 420€, web con secciones desde 540€ y tienda online desde 880€ (+ IVA), con precio cerrado por escrito y 30 días de ajustes incluidos; después, la cuota de 28 €/mes que lleva cada web (alojamiento, dominio, copias y hasta 3 cambios al mes, sin permanencia); con tienda online, 40 €/mes. El precio es el mismo que en Gipuzkoa."];

export const ESPANA = [
  {
    slug: "diseno-web-negocios-espana", ambito: "España", nombre: "toda España",
    titulo: "Diseño web para negocios en toda España | OI Studio",
    desc: "Diseño y desarrollo de páginas web para negocios de toda España, a distancia y con precio cerrado desde 420 € + IVA. Propuesta en 48 h. Estudio en Tolosa.",
    h1: "Diseño web para negocios en", acento: "toda España",
    lede: "Trabajo desde Tolosa, pero tu web no necesita que estemos en la misma ciudad. Videollamada, WhatsApp y una propuesta por escrito en 48 horas.",
    kw: "diseño web España, páginas web para negocios, diseñador web freelance, diseño web a distancia, página web autónomos, web para pymes",
    hechos: [["100 %", "A distancia, si quieres"], ["420€", "Desde + IVA, precio cerrado"], ["48h", "Propuesta"], ["30 días", "Ajustes incluidos"]],
    k: "A distancia", h2: "Cómo se hace una web sin vernos en persona",
    texto: [
      "Si tu negocio está fuera de Gipuzkoa, el proceso es el mismo: hablamos 15 minutos por videollamada o por WhatsApp, te mando la propuesta con el precio cerrado y, cuando la aceptas, voy enseñándote la web por un enlace privado hasta que está lista.",
      "La web no depende de dónde estés tú, pero sí de dónde está tu cliente. Por eso cada proyecto se escribe para tu ciudad y tu comarca —con los nombres con los que la gente busca de verdad— y la ficha de Google Business se prepara para tu zona de servicio.",
    ],
    pull: REMOTO,
    sectores: ["Comercio y alimentación", "Hostelería y restauración", "Salud y estética", "Talleres y oficios", "Despachos y servicios profesionales", "Turismo rural y alojamiento"],
    pasos: [["Videollamada de 15 min", "Me cuentas qué haces y qué necesitas. Sin compromiso."], ["Propuesta en 48h", "Estructura, referencias y precio cerrado por escrito."], ["Revisas con un enlace privado", "Ves la web mientras se construye y me dices qué cambiarías."], ["Publico y acompaño", "Dominio a tu nombre y 30 días de ajustes gratis."]],
    faq: [
      ["¿Trabajas con negocios de fuera de Gipuzkoa?", "Sí. El estudio está en Tolosa, pero una web se puede hacer a distancia sin perder nada: videollamada, WhatsApp y un enlace privado para revisar. El precio es el mismo que para un negocio de Tolosa."],
      ["¿Necesito reunirme en persona?", "No. Si estás en Gipuzkoa y prefieres vernos, quedamos; si no, con una videollamada y las fotos y textos que ya tengas es suficiente. Si no tienes fotos buenas, te oriento sobre cómo hacerlas con el móvil o puedes contratar a un fotógrafo de tu zona."],
      ["¿Cómo se paga?", PAGO],
      ["¿Qué pasa con el dominio y el hosting?", DOMINIO],
      ["¿Puedo ver ejemplos antes de decidir?", VER],
      ["¿Hay ayudas para pagar la web fuera de Gipuzkoa?", "Las ayudas que tengo recopiladas son de ayuntamientos y entidades de Gipuzkoa. Fuera, cada comunidad y cada ayuntamiento tiene lo suyo: conviene mirar en el tuyo o en tu cámara de comercio antes de empezar la web."],
    ],
  },
  {
    slug: "diseno-web-bizkaia", ambito: "Bizkaia", nombre: "Bizkaia",
    titulo: "Diseño y páginas web en Bizkaia (Vizcaya) | OI Studio",
    desc: "Diseño y páginas web para negocios de Bizkaia (Vizcaya): Bilbao, Barakaldo, Getxo, Durango y Urdaibai. A distancia, desde 420 € + IVA y propuesta en 48 h.",
    h1: "Diseño web en", acento: "Bizkaia",
    lede: "Bilbao, la costa de Uribe, Urdaibai y el Duranguesado: cuatro formas distintas de buscar en Google. Webs a distancia con precio cerrado.",
    kw: "diseño web Bizkaia, páginas web Bilbao, diseño web Vizcaya, diseñador web Bilbao, web negocio Bizkaia",
    hechos: [["A distancia", "Videollamada y WhatsApp"], ["420€", "Desde + IVA, precio cerrado"], ["48h", "Propuesta"], ["Euskera", "Y castellano si lo pides"]],
    k: "Bizkaia", h2: "Cómo se busca en Bizkaia",
    texto: [
      "Bizkaia (Vizcaya, en castellano) es la provincia más poblada de Euskadi. Bilbao y su área metropolitana, con Barakaldo y la Margen Izquierda, concentran agencias y estudios de todos los tamaños; fuera de ahí, cada comarca tiene su propia realidad: la costa de Uribe y Urdaibai viven mucho del visitante, con Getxo, Mundaka o Bermeo; Durangaldea, con Durango a la cabeza, tiene un tejido industrial fuerte, y Enkarterri un comercio muy de pueblo.",
      "Mi hueco no son las cuentas grandes, sino el negocio local que necesita una web clara, rápida y bien encontrada en su zona, sin pagar precio de capital. Trabajo a distancia: videollamada, WhatsApp y un enlace privado para revisar la web mientras se construye.",
    ],
    pull: REMOTO,
    parrafoHtml: ["Si vendes por internet, la <a href=\"cuanto-cuesta-tienda-online-pequeno-comercio.html\">tienda online</a> sale desde 880 € + IVA, con hasta 50 productos, tarjeta y Bizum. Y si tu negocio está en Durango, Getxo o Erandio, escribo la web para tu pueblo y tu barrio, no solo para «Bilbao»: quien busca «fisioterapeuta en Getxo» no es el mismo cliente que quien busca «fisioterapeuta en Bilbao»."],
    sectores: ["Hostelería y turismo de costa", "Industria y servicios técnicos", "Comercio de proximidad", "Salud y estética", "Oficios y reformas"],
    faq: [
      ["¿Trabajas en Bizkaia si el estudio está en Tolosa?", "Sí. Una web se hace a distancia sin perder nada: videollamada, WhatsApp y un enlace privado para revisar. Si prefieres vernos en persona, lo hablamos y quedamos a medio camino."],
      ["¿Compites con las agencias de Bilbao?", "No por las cuentas grandes. Trabajo con el comercio, la hostelería y los servicios que necesitan una web clara y bien posicionada en su zona, con precio cerrado y propuesta en 48 horas."],
      PRECIO("Bizkaia"),
      ["¿Puedes hacerla en euskera?", "Sí: en castellano, en euskera o en las dos lenguas con el mismo diseño. Lo vemos en la propuesta."],
    ],
  },
  {
    slug: "diseno-web-alava-araba", ambito: "Álava", nombre: "Álava (Araba)",
    titulo: "Diseño web en Álava (Araba): Vitoria y Rioja Alavesa",
    desc: "Diseño web para negocios de Álava (Araba): Vitoria-Gasteiz, Rioja Alavesa, Llanada y Ayala. A distancia, desde 420 € + IVA y propuesta en 48 h.",
    h1: "Diseño web en", acento: "Álava",
    lede: "Vitoria-Gasteiz, la Llanada, la Rioja Alavesa y el valle de Ayala. Webs a distancia para negocios locales, con precio cerrado.",
    kw: "diseño web Álava, diseño web Araba, páginas web Vitoria-Gasteiz, diseñador web Vitoria, web bodega Rioja Alavesa",
    hechos: [["A distancia", "Videollamada y WhatsApp"], ["420€", "Desde + IVA, precio cerrado"], ["48h", "Propuesta"], ["Euskera", "Y castellano si lo pides"]],
    k: "Álava", h2: "Cómo se busca en Álava: Vitoria, Rioja Alavesa y la Llanada",
    texto: [
      "Álava tiene a Vitoria-Gasteiz, capital de Euskadi, con comercio, servicios e industria, y alrededor territorios muy distintos: la Llanada con su tejido industrial y agroalimentario, la Rioja Alavesa con bodegas y enoturismo —Laguardia, Elciego—, Añana con sus salinas y el valle de Ayala. Una bodega, un alojamiento rural y una tienda de barrio en Vitoria buscan en Google de maneras distintas, y la web tiene que estar escrita para cada una.",
      "Trabajo a distancia: videollamada, WhatsApp y un enlace privado para revisar la web mientras se construye. Para bodegas y alojamientos, la información práctica —visitas, reservas, cómo llegar— va al frente y en más de un idioma si tu visitante lo pide.",
    ],
    parrafoHtml: [
      "En la Rioja Alavesa, quien busca una bodega para visitar o un sitio donde dormir en Laguardia, Elciego, Labastida o Samaniego suele venir de fuera (de Bilbao, de Vitoria, de Logroño o del extranjero) y decide desde el móvil: qué visitas hay, a qué hora y cómo se reserva. Si tu web no lo deja claro en un vistazo, esa visita acaba en otra bodega. Para un alojamiento, mira el caso de <a href=\"caso-a-berri.html\">A.Berri, una casa rural de Getaria</a>, con reservas por solicitud y la web en castellano, euskera e inglés; y si quieres que te reserven sin intermediarios, las <a href=\"reservas-online-sin-comisiones.html\">reservas online sin comisiones</a>.",
      "En Vitoria-Gasteiz el caso es otro: se busca igual como Vitoria que como Gasteiz, y el vecino mira por barrio (Casco Viejo, Ensanche, Lakua, Salburua, Zabalgana). La web tiene que decir dónde estás con los dos nombres y con el barrio, y si tienes bar o restaurante, enseñar la carta y el horario sin obligar a descargar nada: lo cuento en la guía de <a href=\"web-para-restaurante-hosteleria.html\">web para restaurante y hostelería</a>.",
      "<strong>Presupuesto de una página web en Álava.</strong> Te lo doy por escrito en 48 horas y cerrado: diseño, desarrollo web, publicación y 30 días de ajustes. Lo que más lo cambia es cuántas páginas necesitas, si vendes por internet y si la quieres en más de un idioma. Pagas al final, cuando la web está publicada, y cada web lleva una cuota mensual con el dominio, el alojamiento y el mantenimiento; la tienes en <a href=\"precios.html\">precios</a>.",
    ],
    pull: REMOTO,
    sectores: ["Bodegas y enoturismo", "Hostelería y alojamiento rural", "Comercio y servicios en Vitoria-Gasteiz", "Industria y agroalimentación", "Oficios y reformas"],
    faq: [
      ["¿Haces webs para negocios de Álava?", "Sí, a distancia. El estudio está en Tolosa, pero el proceso funciona igual por videollamada y WhatsApp, con un enlace privado para revisar la web."],
      ["¿Haces webs para bodegas y alojamientos de la Rioja Alavesa?", "Sí. Es un tipo de negocio que vive del visitante: la web muestra las visitas, los horarios y la reserva con claridad, con fotos propias y en varios idiomas si hace falta."],
      PRECIO("Álava"),
    ],
  },
  {
    slug: "diseno-web-navarra", ambito: "Navarra", nombre: "Navarra",
    titulo: "Diseño web en Navarra | Páginas web para negocios | OI Studio",
    desc: "Diseño y desarrollo de páginas web para negocios de Navarra: Pamplona, Ribera, Tierra Estella y Pirineo. A distancia, desde 420 € + IVA y propuesta en 48 h.",
    h1: "Diseño web en", acento: "Navarra",
    lede: "Iruña-Pamplona, la Ribera, Tierra Estella y el Pirineo. Webs a distancia para negocios locales, con precio cerrado.",
    kw: "diseño web Navarra, páginas web Pamplona, diseñador web Pamplona, diseño web Iruña, web negocio Navarra",
    hechos: [["A distancia", "Videollamada y WhatsApp"], ["420€", "Desde + IVA, precio cerrado"], ["48h", "Propuesta"], ["Euskera", "Y castellano si lo pides"]],
    k: "Navarra", h2: "Cómo se busca en Navarra",
    texto: [
      "Navarra se busca de formas muy distintas según la zona: en Iruña-Pamplona hay comercio, servicios y mucha competencia; la Ribera, con Tudela, tiene agroalimentación y comercio de pueblo; Tierra Estella vive en buena parte del Camino de Santiago y del turismo; y el Pirineo —Roncal, Baztan, Salazar— depende del visitante de fin de semana y de vacaciones. Cada zona pide una web con el foco puesto en lo que busca su cliente.",
      "Trabajo a distancia: videollamada, WhatsApp y un enlace privado para revisar la web mientras se construye. Si tu negocio está en una zona vascófona, la preparo en castellano y euskera con el mismo diseño.",
    ],
    pull: REMOTO,
    parrafoHtml: ["Si tu negocio es un alojamiento rural en el Pirineo o en Tierra Estella, mira el caso de <a href=\"caso-a-berri.html\">A.Berri, una casa rural de Getaria</a>: reservas directas, sin depender solo de los portales. Y si la web va en castellano y euskera, cómo se hace bien está en la <a href=\"web-bilingue-euskera-castellano.html\">guía de web bilingüe</a>."],
    sectores: ["Turismo rural y alojamiento", "Hostelería y bodegas", "Comercio y servicios", "Agroalimentación", "Oficios y reformas"],
    faq: [
      ["¿Haces webs para negocios de Navarra?", "Sí, a distancia. El estudio está en Tolosa, a una hora de Pamplona, pero el proceso funciona igual por videollamada y WhatsApp, con un enlace privado para revisar la web."],
      ["¿Puedes hacer la web en euskera y castellano?", "Sí: las dos lenguas con el mismo diseño, o solo una de ellas. Lo vemos en la propuesta."],
      PRECIO("Navarra"),
    ],
  },
];
