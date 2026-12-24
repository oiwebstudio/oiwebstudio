/**
 * Euskera de lo que quedaba en castellano en las 8 páginas principales de /eu/
 * (auditoría de la web 6–7/12/2026, D5-03, D5-04 y D5-06): textos sin data-t,
 * alt y aria-label (PARES_PAGINAS_EU, por página) y cadenas del JSON-LD
 * (PARES_LD, en todas). Lo usa generar-euskera.mjs.
 *
 * Todo sale de Itzultzaile Neuronala (auditoria-web/euskera/salida7.txt a
 * salida10.txt) o de traducciones ya publicadas en i18n.js; nunca a ojo. Donde
 * Itzultzaile se equivocó («aipuak» por citas, «azterlana» por estudio, «5
 * izarreko 5»…) se repitió con otra frase o se juntaron trozos suyos ya buenos.
 * Las marcas (ETXEA, HAUSPO, LAINO, HIRIA…) no se traducen.
 *
 * Si cambias en castellano una de estas frases, su par deja de aplicarse y
 * generar-euskera.mjs avisa: tradúcela con auditoria-web/itzuli.cjs y cámbiala aquí.
 */

export const PARES_PAGINAS_EU = {
  // 24/12/2026: mensajes de WhatsApp ya escritos, con Itzultzaile Neuronala.
  "recomienda.html": [
    ["https://wa.me/34611497409?text=Hola%2C%20quiero%20recomendar%20negocios%20a%20OI%20Studio.%20%C2%BFMe%20mandas%20las%20condiciones%3F", "https://wa.me/34611497409?text=Kaixo%2C%20negozioak%20gomendatu%20nahi%20dizkiot%20OI%20Studiori.%20Baldintzak%20bidaliko%20dizkidazu%3F"],
    ["https://wa.me/34611497409?text=Hola%2C%20quiero%20recomendarte%20un%20negocio.", "https://wa.me/34611497409?text=Kaixo%2C%20negozio%20bat%20gomendatu%20nahi%20dizut."],
  ],
  "index.html": [
    ["Antes y después", "Lehenago eta geroago"],
    ["Arrastra y mira el cambio", "Arrastatu eta begiratu aldaketa"],
    ["La misma inmobiliaria con la web de siempre y con una web bonita. Mueve la barra.", "Higiezinen agentzia bera, betiko webgunearekin eta webgune polit batekin. Mugitu barra."],
    ["Después", "Gero"],
    ["Se lee en el móvil", "Mugikorrean irakurtzen da"],
    ["Sin zoom ni letra diminuta.", "Zoomik eta letra ñimiñorik gabe."],
    ["Llamar a un toque", "Ukitu bakarrarekin deitu"],
    ["El teléfono y la tasación, siempre a la vista.", "Telefonoa eta tasazioa, beti bistan."],
    ["Fotos que venden", "Saltzen laguntzen duten argazkiak"],
    ["Grandes y nítidas, no miniaturas en una tabla.", "Handiak eta garbiak, ez miniaturak taula batean."],
    ["ETXEA es una marca inventada para mis muestras: ninguna de las dos webs es de un negocio real.", "ETXEA nire laginetarako asmatutako marka bat da: bi webguneetako bat ere ez da benetako negozio batena."],
    ["Restaurante · Tolosa", "Jatetxea · Tolosa"],
    ["Página de citas de la peluquería en el móvil: el cliente elige persona y servicio", "Ile-apaindegiko hitzorduen orria mugikorrean: bezeroak pertsona eta zerbitzua aukeratzen ditu"],
    ["Panel del dueño en el móvil: las citas de hoy, el hueco libre y la siguiente cita", "Jabearen panela mugikorrean: gaurko hitzorduak, hutsune librea eta hurrengo hitzordua"],
    ["Cafetería y mostrador de Errotatxo en Tolosa", "Errotatxoko kafetegia eta erakusmahaia Tolosan"],
    ["El caserío de A.Berri al atardecer, en Getaria", "A.Berri baserria ilunabarrean, Getarian"],
    ["La web nueva de ETXEA: foto grande del salón con vistas al mar y el nombre en letras gigantes", "ETXEAren webgune berria: aretoaren argazki handi bat itsasora begira eta izena letra erraldoiz idatzita"],
    ["La web antigua de ETXEA: cabecera azul, menú de enlaces subrayados y fotos pequeñas en una tabla", "ETXEAren webgune zaharra: goiburu urdina, lotura azpimarratuen menua eta argazki txikiak taula batean"],
    ["Mueve para comparar la web de antes y la de después", "Mugitu lehengo eta ondorengo webguneak alderatzeko"],
    ["5 de 5 estrellas", "5 izarreko puntuazioa 5etik"],
    ["Mira tu web", "Begiratu zure webgunea"],
    ["Boceto de portada", "Hasierako orriaren zirriborroa"],
    ["Interior de la panadería y cafetería Errotatxo, en Tolosa", "Errotatxo okindegi eta kafetegiaren barrualdea, Tolosan"],
    ["La web de Errotatxo en un ordenador", "Errotatxoren webgunea ordenagailu batean"],
    ["La web de A.Berri publicada, en un móvil", "Argitaratutako A.Berriren webgunea, mugikor batean"],
    ["La web de Errotatxo, panadería de Tolosa, en un ordenador", "Errotatxo Tolosako okindegiaren webgunea ordenagailu batean"],
    ["Abrir el chat con inteligencia artificial", "Txata adimen artifizialarekin ireki"],
    ["Antes", "Lehen"],
  ],
  "sobre-mi.html": [
    ["Interior de la panadería y cafetería Errotatxo, en Tolosa", "Errotatxo okindegi eta kafetegiaren barrualdea, Tolosan"],
    ["La web de Errotatxo en un ordenador", "Errotatxoren webgunea ordenagailu batean"],
    ["La web de A.Berri publicada, en un móvil", "Argitaratutako A.Berriren webgunea, mugikor batean"],
    ["La web de Errotatxo, panadería de Tolosa", "Errotatxoren webgunea, Tolosako okindegia"],
    ["La web de A.Berri, casa rural en Getaria", "A.Berri landetxearen webgunea Getarian"],
    ["Muestra de web: Etxea Inmobiliaria", "Web lagina: Etxea Inmobiliaria"],
    ["Muestra de web: Pedala", "Web lagina: Pedala"],
    ["Muestra de web: Ekhi Psicología", "Web lagina: Ekhi Psicología"],
    ["Muestra de web: ARIN Fisioterapia", "Web lagina: ARIN Fisioterapia"],
    ["Muestra de web: HAUSPO Jatetxea", "Web lagina: HAUSPO Jatetxea"],
    ["Muestra de web: LAINO Argazkiak", "Web lagina: LAINO Argazkiak"],
    ["Muestra de web: HIRIA Etxebizitzak", "Web lagina: HIRIA Etxebizitzak"],
    ["Muestra de web: MAILA Eskailerak", "Web lagina: MAILA Eskailerak"],
    ["Muestra de web: GAINETIK Arkitektura", "Web lagina: GAINETIK Arkitektura"],
  ],
  "precios.html": [
    ["Muestra de web para inmobiliaria", "Higiezinetarako web-lagina"],
    ["Muestra de web para tienda de bicicletas", "Bizikleta-dendarako web-lagina"],
    ["Muestra de web para psicología", "Psikologiarako web-lagina"],
    ["La web de A.Berri, casa rural en Getaria, en un ordenador", "A.Berri Getariako landetxearen webgunea ordenagailu batean"],
    ["540 € + IVA", "540 € + BEZ"],
    ["28 €/mes", "28 €/hilean"],
  ],
  "contacto.html": [
    ["La web de Errotatxo, panadería de Tolosa", "Errotatxoren webgunea, Tolosako okindegia"],
    ["La web de A.Berri, casa rural en Getaria", "A.Berri landetxearen webgunea Getarian"],
    ["Muestra de web: Etxea Inmobiliaria", "Web lagina: Etxea Inmobiliaria"],
    ["Muestra de web: Pedala", "Web lagina: Pedala"],
    ["Muestra de web: Ekhi Psicología", "Web lagina: Ekhi Psicología"],
    ["Muestra de web: ARIN Fisioterapia", "Web lagina: ARIN Fisioterapia"],
    ["La página de tiendas de la web de Errotatxo", "Errotatxoren webguneko denda orria"],
  ],
  "automatizaciones.html": [
    ["Elige un servicio", "Aukeratu zerbitzu bat"],
    ["Página de citas de ejemplo: elegir día y hora", "Hitzordua hartzeko orrialdearen adibidea: eguna eta ordua aukeratu"],
    ["Web de HAUSPO, restaurante inventado, con el botón de reservas", "HAUSPOren webgunea, asmatutako jatetxea, erreserben botoiarekin"],
    ["Calendario de reservas de la web de A.Berri, casa rural de Getaria", "A.Berri Getariako landetxearen webguneko erreserben egutegia"],
    ["ARIN, centro de fisioterapia inventado: la ventana de pedir cita", "ARIN, fisioterapia zentro asmatua: hitzordua eskatzeko leihoa"],
    ["Tu negocio", "Zure negozioa"],
  ],
};

/** Cadenas del JSON-LD (nombres de servicios, migas de pan, descripciones): solo si son el valor entero. */
export const PARES_LD = [
  ["Recomienda un negocio", "Gomendatu negozio bat"],
  ["Webs hechas en Tolosa: Errotatxo, A.Berri, Torino, Beko Errota, Muniota, Plakodur y Arkitalde, y muestras navegables por sector para negocios locales.", "Tolosan egindako webguneak: Errotatxo, A.Berri, Torino, Beko Errota, Muniota, Plakodur eta Arkitalde, eta tokiko negozioetarako sektoreko lagin nabigagarriak."],
  ["Estudio de diseño y desarrollo web con base en Tolosa (Gipuzkoa, País Vasco). No confundir con otras empresas llamadas OI Studio o Studio Oi de otros países.", "Web diseinu eta garapeneko enpresa, egoitza Tolosan (Gipuzkoa, Euskadi) duena. Ez nahastu beste herrialde batzuetako OI Studio edo Studio Oi izeneko enpresekin."],
  ["Webs bonitas para cualquier tipo de negocio.", "Web politak edozein negozio motatarako."],
  ["Diseño de webs bonitas y a medida para negocios locales de Tolosa y toda Gipuzkoa, con precio cerrado y pago al final.", "Tolosako eta Gipuzkoa osoko tokiko negozioetarako neurrira egindako webgune ederren diseinua, prezio itxiarekin eta amaieran ordainduta."],
  ["Desarrollo web", "Web-garapena"],
  ["SEO local", "SEO lokala"],
  ["Posicionamiento web", "Web-posizionamendua"],
  ["Reservas online", "Erreserbak online"],
  ["Automatización de reservas y citas", "Erreserbak eta hitzorduak automatizatzea"],
  ["Diseño de logotipos", "Logotipoak diseinatzea"],
  ["Identidad corporativa", "Nortasun korporatiboa"],
  ["Webs, automatizaciones y branding para negocios locales", "Tokiko negozioetarako webak, automatizazioak eta brandinga"],
  ["Web con secciones (hasta 5 páginas)", "Webgunea atalekin (gehienez 5 orrialde)"],
  ["Diseño de página web", "Web orriaren diseinua"],
  ["Presencia en Google: ficha de Google, QR de reseñas, Bing Places y Apple Maps", "Presentzia Googlen: Googleren fitxa, erreseinen QR, Bing Places eta Apple Maps"],
  ["Diseño de tienda online", "Online dendaren diseinua"],
  ["Agenda de citas online para la web que ya tienes", "Dagoeneko baduzun webgunerako online hitzorduen agenda"],
  ["Citas y reservas online", "Hitzorduak eta erreserbak online"],
  ["Pack web + reservas: una página con citas online", "Web pack + erreserbak: online hitzorduak dituen orri bat"],
  ["Página web con reservas online", "Erreserbak online dituen webgune bat"],
  ["Pack restaurante: web, petición de mesa y carta editable", "Jatetxe-packa: weba, mahaiaren eskaera eta karta editagarria"],
  ["Página web para restaurante con reservas", "Erreserbak dituen jatetxerako webgunea"],
  ["Pack casa rural: web y reservas por solicitud con calendario", "Landetxeko pack-a: web orria eta erreserbak eskatuta, egutegiarekin"],
  ["Página web para casa rural con reservas", "Landetxeentzako webgunea erreserbekin"],
  ["Branding: logo con versiones", "Brandinga: logoa bertsioekin"],
  ["Diseño de logotipo", "Logotipoaren diseinua"],
  ["Identidad de marca: logo, colores, letras, hoja de marca, tarjeta y redes", "Markaren identitatea: logoa, koloreak, letrak, marka-orria, txartela eta sareak"],
  ["Marca completa: identidad, manual corto y aplicaciones", "Marka osoa: identitatea, eskuliburu laburra eta aplikazioak"],
  ["Cuota mensual de 28 € (40 € con tienda online): alojamiento, dominio, copias, hasta 3 cambios al mes, reservas y ficha de Google al día", "Hileko kuota: 28 € (40 € online dendarekin): ostatua, domeinua, kopiak, gehienez 3 aldaketa hilean, erreserbak eta Googleren fitxa egunean"],
  ["Mantenimiento de páginas web", "Web-orrien mantentze-lanak"],
  ["Presencia en Google y en las IAs", "Presentzia Googlen eta adimen artifizialetan"],
  ["Ficha de Google Business Profile completa (categorías, horario, servicios, descripción en castellano y euskera, fotos), QR de reseñas con cartel, alta en Bing Places y Apple Maps con los mismos datos, y una página con cómo ven al negocio Google y ChatGPT, antes y después. También para negocios con una web que no ha hecho OI Studio o sin web. 120 € + IVA, pago al final; cuota de presencia opcional de 28 €/mes + IVA, sin permanencia.", "Google Business Profile fitxa osoa (kategoriak, ordutegia, zerbitzuak, deskribapena gaztelaniaz eta euskaraz, argazkiak), erreseinen QRa kartelarekin, Bing Places eta Apple Mapsen alta datu berberekin, eta Google eta ChatGPT negozioa nola ikusten duten jasotzen duen orri bat, aurretik eta ondoren. Baita OI Studiok egin ez duen web batekin edo web gabe egindako negozioetarako ere. 120 € + BEZa, azken ordainketa; 28 €/hileko aukerako kuota + BEZa, iraunkortasunik gabe."],
  ["Automatización de reservas, citas, ficha de Google y reseñas", "Erreserbak, hitzorduak, Googleren fitxa eta erreseinen erantzuna automatizatzea"],
  ["Automatizo las reservas y las citas, tu ficha de Google y la respuesta a tus reseñas, para que atiendas mejor con menos trabajo. En cada servicio te digo qué parte hace la IA y qué parte hago yo. Tus reservas, por ejemplo, funcionan sin IA.", "Erreserbak eta hitzorduak automatizatzen ditut, baita Googleko zure fitxa eta zure erreseinen erantzuna ere, lan gutxiagorekin hobeto erantzun dezazun. Zerbitzu bakoitzean esaten dizut zer zati egiten duen adimen artifizialak eta zer zati egiten dudan nik. Zure erreserbek, adibidez, adimen artifizialik gabe funtzionatzen dute."],
  ["España", "Espainia"],
  ["Agenda de citas para la web que ya tienes (más 20 €/mes con un profesional y 8 €/mes por cada profesional más)", "Dagoeneko baduzun webgunerako hitzorduen agenda (+ 20 €/hileko profesional batekin, 8 € gehiago hilean profesional bakoitzeko)"],
  ["Web de una página con reservas o citas (más 28 €/mes)", "Erreserbak edo hitzorduak dituen orri baten webgunea (gehi 28 €/hilean)"],
  ["Restaurante o casa rural: web, reservas y presencia en Google (más 28 €/mes)", "Jatetxea edo landetxea: webgunea, erreserbak eta presentzia Googlen (gehi 28 €/hilean)"],
  ["Diseño de logotipos e identidad corporativa", "Logotipoak eta identitate korporatiboa diseinatzea"],
  ["Logo con sus versiones", "Logoa bere bertsioekin"],
  ["Identidad: logo, colores, letras, hoja de marca, tarjeta y redes", "Nortasuna: logoa, koloreak, letrak, marka-orria, txartela eta sareak"],
  ["Diseño web", "Web diseinua"],
  ["Automatizaciones para negocios", "Negozioetarako automatizazioak"],
  ["Web de una página", "Orri baten webgunea"],
  ["Sobre mí", "Niri buruz"],
  ["Presencia en Google", "Presentzia Googlen"],
  ["Branding y diseño de logos", "Brandinga eta logoen diseinua"],
  ["Inicio", "Hasiera"],
  ["Precios", "Prezioak"],
  ["Contacto", "Kontaktua"],
  ["Trabajos", "Lanak"],
  ["Automatizaciones", "Automatizazioak"],
  ["Branding", "Brandinga"],
  ["Diseño el logo, los colores y las letras de tu negocio, pensados juntos y con la web, y cómo se aplican en lo que ve tu cliente. Trabajo desde Tolosa para negocios de toda Gipuzkoa.", "Nik zure negozioaren logoa, koloreak eta letrak diseinatzen ditut, elkarrekin eta webgunearekin pentsatuta, eta nola aplikatzen diren zure bezeroak ikusten duen horretan. Tolosatik lan egiten dut Gipuzkoa osoko negozioetarako."],
];

/** Se quedan como están a propósito: marcas, créditos de letra y foto, el enlace a la versión en castellano. */
export const SE_QUEDAN = [
  "HAUSPO · Anton · Archivo", "Jason Leung / Unsplash", "© 2026 OI Studio ·", "Idioma / Hizkuntza", "Ver en castellano",
  "Ekhi Psicología", "Donostia-San Sebastián", "Anton · Archivo · OFL", "943 00 00 00 · Tolosa",
];
