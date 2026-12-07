/**
 * Traducciones al euskera de las páginas de zona.
 *
 * Por qué existen: Search Console (jul–sep 2026) daba impresiones para
 * búsquedas en euskera como «web diseinua donostia» sin ninguna página en
 * euskera que las recogiera. Se empieza por las tres zonas con más
 * impresiones: Donostia, Irun y Zarautz.
 *
 * Cómo funciona: herramientas/sitio/generar-euskera.mjs toma la página en castellano y
 * sustituye cada fragmento de la izquierda por el de la derecha. Si un
 * fragmento en castellano ya no está en la página (porque alguien lo ha
 * editado), o si queda texto en castellano sin traducir, el despliegue se
 * para con el aviso. Así la versión en euskera no puede quedarse a medias ni
 * desincronizada sin que nadie se entere.
 *
 * Los fragmentos pueden llevar HTML en línea (enlaces): las rutas relativas se
 * reescriben después, igual que en el resto de páginas en euskera.
 *
 * REVISAR con un hablante antes de darlas por definitivas, igual que los
 * títulos de generar-euskera.mjs.
 */

/* Menú y pie sin data-t: lo comparten TODAS las páginas en euskera (las de
   zona por COMUNES y las seis principales desde generar-euskera.mjs). Sin
   esto, el pie de /eu/index.html, /eu/precios.html… salía con las guías en
   castellano. 24/10/2026, con Itzultzaile Neuronala tal cual. */
export const MARCO_EU = [
  [`Automatizaciones para negocios`, `Negozioetarako automatizazioak`],
  [`Branding y diseño de logos`, `Brandinga eta logoen diseinua`],
  [`Llamar al 611 49 74 09`, `Deitu 611 49 74 09 zenbakira`],
  [`Abrir menú`, `Ireki menua`],
  [`Escribir por WhatsApp`, `Idatzi WhatsApp bidez`],
  [`Enviar email`, `Emaila bidali`],
  [`Instagram de OI Studio`, `OI Studioko instagrama`],
  [`Abrir menú de contacto`, `Ireki kontaktu-menua`],
  [`Cuánto cuesta una web profesional`, `Zenbat balio du webgune profesional batek?`],
  [`Página web para autónomos`, `Autonomoentzako webgunea`],
  [`Landing o web completa`, `Landing edo webgune osoa`],
  [`Crear la web de tu negocio`, `Zure negozioaren webgunea sortzea`],
  [`SEO local y Google Maps`, `SEO lokala eta Google Maps`],
  [`Guía de Google Business Profile`, `Google Business Profileren gida`],
  [`Ayudas para tu web en Gipuzkoa`, `Gipuzkoako zure webgunerako laguntzak`],
  // 7/12/2026 (auditoría): guías nuevas del pie y mensajes de WhatsApp precargados (el enlace entero), con Itzultzaile Neuronala.
  [`Diseño web profesional: qué incluye`, `Web diseinu profesionala: zer biltzen duen`],
  [`Página web en euskera y castellano`, `Webgunea euskaraz eta gaztelaniaz`],
  [`Revisión gratis de tu web`, `Zure webgunea doan berrikustea`],
  [`Web al día: cuidar tu web`, `Weba egunean: zaindu zure webgunea`],
  [`https://wa.me/34611497409?text=Hola%2C%20vengo%20de%20tu%20web%20y%20quiero%20informaci%C3%B3n%20para%20la%20web%20de%20mi%20negocio.`, `https://wa.me/34611497409?text=Kaixo%2C%20zure%20webgunetik%20nator%20eta%20nire%20negozioaren%20webgunerako%20informazioa%20nahi%20dut.`],
  [`https://wa.me/34611497409?text=Hola%2C%20quiero%20informaci%C3%B3n%20para%20la%20web%20de%20mi%20negocio.`, `https://wa.me/34611497409?text=Kaixo%2C%20nire%20negozioaren%20webgunerako%20informazioa%20nahi%20dut.`],
  [`https://wa.me/34611497409?text=Hola%2C%20quiero%20informaci%C3%B3n%20sobre%20la%20presencia%20en%20Google%20de%20mi%20negocio.`, `https://wa.me/34611497409?text=Kaixo%2C%20nire%20negozioak%20Googlen%20duen%20presentziari%20buruzko%20informazioa%20nahi%20dut.`],
];

/* Textos que se repiten en todas las páginas de zona. */
export const COMUNES = [
  // 2/11/2026: enlaces a branding y automatizaciones en cada zona (Itzultzaile Neuronala).
  [`Además de la web, diseño tu `, `Webguneaz gain, `],
  [`logo e identidad de marca`, `zure logoa eta marka-identitatea`],
  [` y te monto `, ` diseinatu eta `],
  [`automatizaciones para tu negocio`, `zure negoziorako automatizazioak`],
  [`, como las reservas y las citas.`, ` muntatzen dizkizut, hala nola erreserbak eta hitzorduak.`],
  // 29/10: nombres del schema Service de las zonas (los mismos términos que i18n.js, ya pasados por Itzultzaile).
  [`Diseño web`, `Web diseinua`],
  [`Web de una página`, `Orrialde baten webgunea`],
  [`Web con secciones`, `Webgunea atalekin`],
  ...MARCO_EU,
  // Cabecera y migas
  [`Inicio`, `Hasiera`],
  [`Zonas`, `Eremuak`],
  [`Ayudas`, `Laguntzak`],
  [`Ver la ayuda`, `Laguntza ikusi`],
  [`Solicitar presupuesto`, `Aurrekontua eskatu`],
  [`Ver trabajos`, `Lanak ikusi`],

  // Cifras
  [`Desde Tolosa`, `Tolosatik`],
  [`Habitantes`, `Biztanle`],
  [`Desde + IVA, precio cerrado`, `Gutxieneko prezio itxia, gehi BEZa`],
  [`Propuesta`, `Proposamena`],

  // Sectores
  [`Sectores`, `Sektoreak`],
  [`Con quién trabajo`, `Norekin lan egiten dudan`],
  [`¿El tuyo no está? Escríbeme igual — trabajo con cualquier negocio local.`,
   `Zurea ez dago zerrendan? Idatzi berdin-berdin — edozein tokiko negoziorekin lan egiten dut.`],
  [`Hostelería y restauración`, `Ostalaritza eta jatetxeak`],
  [`Comercio y moda`, `Merkataritza eta moda`],

  // Portfolio
  [`Portfolio`, `Portfolioa`],
  [`Muestras publicadas y navegables`, `Lagin argitaratuak eta nabigagarriak`],
  [`Cafetería`, `Kafetegia`],
  [`Peluquería`, `Ile-apaindegia`],
  [`Restaurante`, `Jatetxea`],
  [`Taller mecánico`, `Tailer mekanikoa`],
  [`Gimnasio`, `Gimnasioa`],
  [`Cafetería, ejemplo de web para negocio local`, `Kafetegia, tokiko negozio baterako web adibidea`],
  [`Peluquería, ejemplo de web para negocio local`, `Ile-apaindegia, tokiko negozio baterako web adibidea`],
  [`Restaurante, ejemplo de web para negocio local`, `Jatetxea, tokiko negozio baterako web adibidea`],
  [`Taller mecánico, ejemplo de web para negocio local`, `Tailer mekanikoa, tokiko negozio baterako web adibidea`],
  [`Gimnasio, ejemplo de web para negocio local`, `Gimnasioa, tokiko negozio baterako web adibidea`],
  // Pie con mapa de enlaces (octubre 2026): las guías están en MARCO_EU; aquí, las comarcas
  [`Oarsoaldea`, `Oarsoaldea`],
  [`Urola Garaia`, `Urola Garaia`],
  [`Urola Erdia`, `Urola Erdia`],
  [`Debabarrena`, `Debabarrena`],
  [`Debagoiena`, `Debagoiena`],
  // Muestras nuevas del portfolio (octubre 2026)
  [`Inmobiliaria`, `Higiezin-agentzia`],
  [`Inmobiliaria, muestra de web para negocio local`, `Higiezin-agentzia, tokiko negozio baterako web lagina`],
  [`Fisioterapia`, `Fisioterapia`],
  [`Psicología`, `Psikologia`],
  [`Casa rural`, `Landetxea`],
  [`Marisquería`, `Itsaski-jatetxea`],
  [`Bar restaurante`, `Taberna-jatetxea`],
  [`Electricista`, `Elektrikaria`],
  [`Tienda de bicicletas`, `Bizikleta denda`],
  [`Restaurante, muestra de web para negocio local`, `Jatetxea, tokiko negozio baterako web lagina`],
  [`Fisioterapia, muestra de web para negocio local`, `Fisioterapia, tokiko negozio baterako web lagina`],
  [`Psicología, muestra de web para negocio local`, `Psikologia, tokiko negozio baterako web lagina`],
  [`Casa rural, muestra de web para negocio local`, `Landetxea, tokiko negozio baterako web lagina`],
  [`Marisquería, muestra de web para negocio local`, `Itsaski-jatetxea, tokiko negozio baterako web lagina`],
  [`Bar restaurante, muestra de web para negocio local`, `Taberna-jatetxea, tokiko negozio baterako web lagina`],
  [`Electricista, muestra de web para negocio local`, `Elektrikaria, tokiko negozio baterako web lagina`],
  [`Tienda de bicicletas, muestra de web para negocio local`, `Bizikleta denda, tokiko negozio baterako web lagina`],
  [`Las muestras del <a href="../trabajos.html" class="link-terra">portfolio</a> están online y puedes abrirlas.`,
   `<a href="../trabajos.html" class="link-terra">Portfolioaren</a> laginak online daude eta ireki ditzakezu.`],

  // Proceso
  [`Proceso`, `Prozesua`],
  [`De la primera llamada a la web publicada`, `Lehen deitik webgunea argitaratu arte`],
  [`Hablamos 15 min`, `15 minutuz hitz egiten dugu`],
  [`Propuesta en 48h`, `Proposamena 48 ordutan`],
  [`Estructura, referencias y precio cerrado por escrito.`, `Egitura, erreferentziak eta prezio itxia, idatziz.`],
  [`Construyo la web`, `Webgunea eraikitzen dut`],
  [`Rápida, adaptada a móvil y con SEO local desde el primer día.`, `Azkarra, mugikorrera egokitua eta lehen egunetik tokiko SEOarekin.`],
  [`Publico y acompaño`, `Argitaratu eta lagundu`],
  [`Dominio a tu nombre y 30 días de ajustes gratis.`, `Domeinua zure izenean eta 30 egunez doikuntzak doan.`],

  // Cercanos, dudas y pie
  [`También trabajo en estos municipios`, `Udalerri hauetan ere lan egiten dut`],
  [`Dudas`, `Zalantzak`],
  [`Preguntas frecuentes`, `Ohiko galderak`],
  [`También trabajo en:`, `Hauetan ere lan egiten dut:`],
  [`ver todas`, `guztiak ikusi`],
  [`Tolosa, País Vasco`, `Tolosa, Euskal Herria`],
];

/* Una entrada por página: título y descripción de la cabecera, y los textos
   propios de esa zona. */
export const ZONAS_EU = {
  "zonas/donostia-san-sebastian.html": {
    // 20/10: «Donostia» sin declinar en el título, porque la consulta real es «web diseinua donostia» (120 impr., pos. 77). Itzultzaile Neuronala.
    title: "Donostia web diseinua: negozioetarako webguneak | OI Studio",
    desc: "Donostiako negozioetarako webguneak: 420 €-tik aurrera + BEZa, doan lagina ordaindu aurretik eta 48 orduko proposamena. Zure negozioa bisitatzen dut.",
    pares: [
      // 29/10, con Itzultzaile Neuronala («San Sebastian» y el espacio de «420 € + BEZ» corregidos).
      [`Se busca como Donostia, como San Sebastián y como Donosti: hago páginas web para negocios de toda la ciudad, en castellano y en euskera, con precio cerrado desde 420 € + IVA.`,
       `Donostia, San Sebastian eta Donosti bezala bilatzen da: hiri osoko negozioetarako webguneak egiten ditut, gaztelaniaz eta euskaraz, 420 € + BEZetik gorako prezio itxiarekin.`],
      [`¿Mejor una agencia de Donostia o un diseñador freelance?`, `Donostiako agentzia bat ala diseinatzaile autonomo bat hobe?`],
      [`Para el negocio de un barrio suele bastar un estudio pequeño: trato directo, plazos cortos y precio cerrado. Tienes los detalles en la guía de agencia o freelance en Donostia.`, `Auzo bateko negozio baterako estudio txiki batek askotan nahikoa da: zuzeneko tratua, epe laburrak eta prezio itxia. Xehetasunak Donostiako agentzia ala autonomoa gidan dituzu.`],
      [`Para el negocio de un barrio suele bastar un estudio pequeño: trato directo, plazos cortos y precio cerrado. Tienes los detalles en la guía de <a href="../diseno-web-donostia-agencia-o-freelance.html">agencia o freelance en Donostia</a>.`, `Auzo bateko negozio baterako estudio txiki batek askotan nahikoa da: zuzeneko tratua, epe laburrak eta prezio itxia. Xehetasunak <a href="../diseno-web-donostia-agencia-o-freelance.html">Donostiako agentzia ala autonomoa</a> gidan dituzu.`],
      [`toda Donostialdea`, `Donostialde osoa`],
      [`Ayudas para digitalizar tu negocio en Donostia`, `Zure negozioa digitalizatzeko laguntzak Donostian`],
      [`Fomento de San Sebastián convoca cada año ayudas de innovación y digitalización para el comercio, la hostelería y el turismo de la ciudad.`, `Fomento de San Sebastianek urtero deitzen ditu hiriko merkataritza, ostalaritza eta turismorako berrikuntza eta digitalizazio laguntzak.`],
      [`Webs para negocios de Donostia-San Sebastián: desde 420 € + IVA, muestra gratis antes de pagar y propuesta en 48 h. Visito tu negocio.`,
       `Donostiako negozioetarako webguneak: 420 €-tik aurrera + BEZa, doan lagina ordaindu aurretik eta 48 orduko proposamena. Zure negozioa bisitatzen dut.`],
      [`OI Studio — Diseño web en Donostia-San Sebastián`, `OI Studio — Web diseinua Donostian`],
      [`Diseño web en Donostia-San Sebastián`, `Web diseinua Donostian`],
      [`Diseño web en <span class="grad">Donostia-San Sebastián</span>`, `Web diseinua <span class="grad">Donostian</span>`],
      [`Aquí hay agencias de sobra. Yo trabajo con el negocio de barrio que necesita una web buena sin pagar precio de capital.`,
       `Hemen agentziak soberan daude. Nik auzoko negozioarekin lan egiten dut: web on bat behar duenarekin, hiriburuko preziorik ordaindu gabe.`],
      [`Cafetería en Donostia-San Sebastián`, `Kafetegia Donostian`],
      [`Qué necesita un negocio de Donostia-San Sebastián`, `Zer behar du Donostiako negozio batek`],
      [`Donostia es el mercado más competido de Gipuzkoa: estudios grandes, agencias con equipo comercial y presupuestos que empiezan donde los míos acaban. Mi hueco no es competir por la cuenta de una multinacional, sino atender al comercio de Gros, Egia o Amara que necesita una web rápida y bien posicionada en su barrio, con precio cerrado.`,
       `Donostia da Gipuzkoako merkaturik lehiakorrena: estudio handiak, salmenta-taldea duten agentziak eta nire aurrekontuak amaitzen diren tokian hasten diren aurrekontuak. Nire tokia ez da multinazional baten kontua lortzeko lehiatzea, baizik eta Gros, Egia edo Amarako merkataritzari erantzutea: webgune azkar bat behar du, bere auzoan ondo kokatua eta prezio itxiarekin.`],
      // 20/10, con Itzultzaile Neuronala («gutuna» corregido a «karta»: es la carta del restaurante)
      [`Cada barrio pide algo distinto. En la Parte Vieja y el Centro, bares, restaurantes y tiendas viven también del visitante: la carta, el horario y cómo llegar tienen que leerse bien en el móvil y en más de un idioma. En Gros, junto a la Zurriola, hay mucho comercio joven y escuelas de surf; en Amara, Egia, el Antiguo o Intxaurrondo manda la clientela de siempre, que busca «cerca de mí» y llama.`,
       `Auzo bakoitzak zerbait desberdina eskatzen du. Alde Zaharrean eta Erdialdean, tabernak, jatetxeak eta dendak ere bisitariarengandik bizi dira: karta, ordutegia eta nola iritsi ondo irakurri behar dira mugikorrean eta hizkuntza batean baino gehiagotan. Grosen, Zurriolaren ondoan, denda gazte asko eta surf eskolak daude; Amaran, Egian, Antiguan edo Intxaurrondon betiko bezeroek agintzen dute, «nigandik gertu» bilatu eta deitzen dutenak.`],
      [`Si recibes turistas, tener la web también en inglés ya no es un extra. La hago con el mismo diseño que la versión en castellano y euskera: <a class="link-terra" href="../caso-a-berri.html">A.Berri</a>, una casa rural de Getaria, recibe reservas en tres idiomas desde su propia web.`,
       `Turistak jasotzen badituzu, webgunea ingelesez ere edukitzea jada ez da estra bat. Gaztelaniazko eta euskarazko bertsioen diseinu berarekin egiten dut: <a class="link-terra" href="../caso-a-berri.html">A.Berri</a> Getariako landetxeak hiru hizkuntzatan jasotzen ditu erreserbak bere webgunetik.`],
      [`Muestra gratis antes de pagar`, `Lagina doan ordaindu aurretik`],
      [`Cuido que tu ficha y tu web nombren el barrio (Gros, Egia, Amara, Parte Vieja), porque muchos buscan «cerca de mí».`, `Zaindu zure fitxak eta webguneak auzoa izenda dezaten (Gros, Egia, Amara, Alde Zaharra), askok «nigandik gertu» bilatzen dutelako.`],
      [`Taberna de pintxos, muestra de web para negocio local`, `Pintxo-taberna, tokiko negozio baterako web lagina`],
      [`Peluquería, muestra de web para negocio local`, `Ile-apaindegia, tokiko negozio baterako web lagina`],
      [`Turismo y alojamiento`, `Turismoa eta ostatuak`],
      [`Servicios profesionales`, `Zerbitzu profesionalak`],
      [`Salud y bienestar`, `Osasuna eta ongizatea`],
      [`Estética`, `Estetika`],
      [`Entiendo tu negocio en Donostia-San Sebastián y si de verdad puedo ayudarte.`,
       `Donostiako zure negozioa ulertzen dut, eta benetan lagun zaitzakedan ala ez.`],
      [`Cerca de Donostia-San Sebastián`, `Donostiatik gertu`],
      [`¿Trabajas con negocios de Donostia-San Sebastián?`, `Donostiako negozioekin lan egiten duzu?`],
      [`Sí. Estoy a 26 km, así que lo normal es una primera visita presencial para ver el negocio y seguir por videollamada y WhatsApp.`,
       `Bai. 26 km-ra nago; beraz, ohikoena lehen bisita aurrez aurre egitea da, negozioa ikusteko, eta gero bideodeiz eta WhatsApp bidez jarraitzea.`],
      [`¿Cuánto cuesta una web para un negocio de Donostia-San Sebastián?`, `Zenbat balio du Donostiako negozio baten webguneak?`],
      [`Lo mismo que para uno de Tolosa: 420€ una web de una página y 540€ una web con secciones, más IVA, pago único, 30 días de ajustes gratis y, después, la cuota de 28 €/mes que lleva cada web (alojamiento, dominio, copias y hasta 3 cambios al mes, sin permanencia). Ni los 26 km ni la comarca cambian la cifra, y la recibes cerrada por escrito.`,
       `Tolosako batek bezala: 420 € orrialde bateko webgune batek eta 540 € atalak dituen webgune batek, gehi BEZa, ordainketa bakarra, 30 eguneko doikuntzak doan eta, ondoren, webgune bakoitzak hilean eramaten duen 28 €-ko kuota (ostatua, domeinua, kopiak eta gehienez 3 aldaketa hilean, iraunkortasunik gabe). Ez 26 kilometroek ez eskualdeak ez dute kopurua aldatzen, eta idatziz jasotzen duzu.`],
      [`¿Puedo competir en Google en Donostia-San Sebastián?`, `Lehiatu naiteke Googlen Donostian?`],
      [`Sí, con expectativas realistas: 190.000 habitantes significan más negocios compitiendo por las mismas búsquedas, así que aquí el SEO local pesa más que en un pueblo. La web sale preparada para Donostia-San Sebastián y el resto lo hace tu ficha de Google Business, que trabajo contigo siguiendo <a href="../google-business-profile-guia.html">esta guía</a>.`,
       `Bai, baina oinak lurrean: 190.000 biztanlek esan nahi du negozio gehiago daudela bilaketa berberak lortzeko lehian; beraz, hemen tokiko SEOak herri batean baino pisu handiagoa du. Webgunea Donostiarako prestatuta ateratzen da, eta gainerakoa zure Google Business fitxak egiten du: zurekin lantzen dut, <a href="../google-business-profile-guia.html">gida honi</a> jarraituz.`],
      [`Sí, con expectativas realistas: 190.000 habitantes significan más negocios compitiendo por las mismas búsquedas, así que aquí el SEO local pesa más que en un pueblo. La web sale preparada para Donostia-San Sebastián y el resto lo hace tu ficha de Google Business, que trabajo contigo siguiendo esta guía.`,
       `Bai, baina oinak lurrean: 190.000 biztanlek esan nahi du negozio gehiago daudela bilaketa berberak lortzeko lehian; beraz, hemen tokiko SEOak herri batean baino pisu handiagoa du. Webgunea Donostiarako prestatuta ateratzen da, eta gainerakoa zure Google Business fitxak egiten du: zurekin lantzen dut, gida honi jarraituz.`],
      [`¿Hay algún compromiso por pedir presupuesto?`, `Aurrekontua eskatzeak konpromisoren bat dakar?`],
      [`Ninguno. Me cuentas el negocio, te devuelvo una propuesta con precio cerrado en 48h y decides. Mientras tanto puedes juzgar el trabajo por ti mismo: las muestras del <a href="../trabajos.html">portfolio</a> son navegables.`,
       `Bat ere ez. Zure negozioa kontatzen didazu, prezio itxidun proposamena itzultzen dizut 48 ordutan eta zuk erabakitzen duzu. Bitartean, lana zeuk epai dezakezu: <a href="../trabajos.html">portfolioko</a> laginak nabigagarriak dira.`],
      [`Ninguno. Me cuentas el negocio, te devuelvo una propuesta con precio cerrado en 48h y decides. Mientras tanto puedes juzgar el trabajo por ti mismo: las muestras del portfolio son navegables.`,
       `Bat ere ez. Zure negozioa kontatzen didazu, prezio itxidun proposamena itzultzen dizut 48 ordutan eta zuk erabakitzen duzu. Bitartean, lana zeuk epai dezakezu: portfolioko laginak nabigagarriak dira.`],
      [`¿Tienes un negocio en Donostia-San Sebastián?`, `Negozioren bat duzu Donostian?`],
      [`Te preparo el presupuesto en menos de 48 horas, cerrado y por escrito. No cuesta nada preguntar.`,
       `Aurrekontua 48 ordu baino gutxiagotan prestatzen dizut, itxita eta idatziz. Galdetzeak ez du ezer kostatzen.`],
    ],
  },

  "zonas/tolosa.html": {
    // 7/12/2026 (revisión de la auditoría): descripciones con «+ IVA»; la frase del precio, de Itzultzaile Neuronala (auditoria-web/euskera/salida6.txt).
    // 10/11: página de Tolosa en euskera (auditoría SEO). Itzultzaile Neuronala.
    title: "Web diseinua Tolosan: webguneak negozioentzat | OI Studio",
    desc: "Web diseinua eta webguneak Tolosako negozioentzat (Tolosaldea). Prezioa itxita 420 €-tik aurrera + BEZa eta proposamena 48 ordutan. Estudioa Tolosan.",
    pares: [
      [`Diseño y desarrollo de páginas web para negocios de Tolosa (Tolosaldea). Precio cerrado desde 420 € + IVA, propuesta en 48 h. Estudio en Tolosa.`,
       `Web diseinua eta webguneak Tolosako negozioentzat (Tolosaldea). Prezioa itxita 420 €-tik aurrera + BEZa eta proposamena 48 ordutan. Estudioa Tolosan.`],
      [`Diseño web en <span class="grad">Tolosa</span>`, `Web diseinua <span class="grad">Tolosan</span>`],
      [`Aquí tengo el estudio. Trabajo con negocios de Tolosa a pie, sin desplazamientos ni cita eterna.`, `Hemen daukat estudioa. Tolosako negozioekin lan egiten dut oinez, joan-etorririk eta betiko hitzordurik gabe.`],
      [`Panadería en Tolosa`, `Okindegia Tolosan`],
      [`Panadería`, `Okindegia`],
      [`Estudio en Tolosa`, `Estudioa Tolosan`],
      [`Qué necesita un negocio de Tolosa`, `Zer behar du Tolosako negozio batek`],
      [`Tolosa es la capital de Tolosaldea: gente de toda la comarca baja a comprar, a comer y a hacer gestiones. Eso significa que tu negocio no compite solo con la calle de al lado, sino con todo lo que sale cuando alguien busca «Tolosa» en el móvil. La diferencia la marcan la ficha de Google, las reseñas y una web que cargue rápido y diga lo básico (horario, teléfono, cómo llegar) sin obligar a hacer scroll. Te lo cuento paso a paso en <a href="../seo-local-tolosa-google-maps.html" class="link-terra">cómo aparecer en Google Maps en Tolosa</a>.`, `Tolosa da Tolosaldeko hiriburua: eskualdeko jendea erostera, bazkaltzera eta gestioak egitera jaisten da. Horrek esan nahi du zure negozioa ez dela ondoko kalearekin bakarrik lehiatzen, baizik eta norbaitek mugikorrean «Tolosa» bilatzen duenean ateratzen den guztiarekin. Diferentzia Googleren fitxak, erreseinek eta azkar kargatzen duen eta oinarrizkoa dena (ordutegia, telefonoa, nola iritsi) esaten duen webgune batek markatzen dute, scrolla egitera behartu gabe. Pausoz pauso kontatzen dizut <a href="../seo-local-tolosa-google-maps.html" class="link-terra">Google Maps-en nola agertu Tolosan</a>.`],
      [`Como el estudio está en Tolosa, puedo pasarme a hacer las fotos de tu negocio y enseñarte la propuesta en persona.`, `Estudioa Tolosan dagoenez, zure negozioaren argazkiak egin eta proposamena zuzenean erakutsi ahal dizut.`],
      [`Comercio y alimentación`, `Merkataritza eta elikadura`],
      [`Hostelería y sidrerías`, `Ostalaritza eta sagardotegiak`],
      [`Servicios profesionales`, `Zerbitzu profesionalak`],
      [`Salud y estética`, `Osasuna eta estetika`],
      [`Talleres y oficios`, `Tailerrak eta lanbideak`],
      [`Caso real`, `Benetako kasua`],
      [`Un negocio de aquí, con la web hecha en este estudio`, `Hemengo negozio bat, nik egindako webgunearekin`],
      [`Errotatxo, panadería con dos tiendas en Tolosa (Andia y San Frantzisko, con cafetería) y una en Anoeta, tiene su web hecha por mí: una página por tienda con dirección, horario en directo y teléfono, en castellano y euskera. <a href="../caso-errotatxo.html" class="link-terra">Ver el caso de Errotatxo &rarr;</a>`, `Errotatxo okindegiak bi denda ditu Tolosan (Andia eta San Frantzisko, kafetegiarekin) eta bat Anoetan. Nik egindako webgunea du: orrialde bat denda bakoitzeko, helbidea, zuzeneko ordutegia eta telefonoa dituena, gaztelaniaz eta euskaraz. <a href="../caso-errotatxo.html" class="link-terra">Errotatxoren kasua ikusi →</a>`],
      [`Tolosa paga parte de tu web en euskera`, `Tolosak euskarazko webgunearen zati bat ordaintzen du`],
      [`El ayuntamiento la convoca cada año para pasar la web, los rótulos o la imagen al euskera, con una bolsa total de 4.000 €. La de 2026 cerró el 31 de octubre: vuelve a mirarla el año que viene.`, `Udalak urtero deitzen du webgunea, errotuluak edo irudia euskarara pasatzeko, 4.000 euroko poltsarekin. 2026koa urriaren 31n itxi zen: begiratu berriro datorren urtean.`],
      [`¿La quieres en euskera y castellano? Te cuento cómo se hace bien una <a href="../web-bilingue-euskera-castellano.html" class="link-terra">página web en euskera</a>: una página por idioma, qué traducir primero y los errores típicos.`, `Euskaraz eta gaztelaniaz nahi duzu? <a href="../web-bilingue-euskera-castellano.html" class="link-terra">Euskarazko web orri bat</a> nola egiten den ondo kontatzen dizut: orri bat hizkuntzaren arabera, zer itzuli lehenengo eta akats tipikoak.`],
      [`Entiendo tu negocio en Tolosa y si de verdad puedo ayudarte.`, `Zure negozioa ikusten dut Tolosan eta benetan lagundu zaitzakedan esaten dizut.`],
      [`Cerca de Tolosa`, `Tolosatik gertu`],
      [`toda Tolosaldea`, `Tolosaldea osoa`],
      [`¿Puedo verte en persona en Tolosa?`, `Tolosan ikus zaitzaket?`],
      [`Sí: tengo el estudio aquí, así que me paso por tu negocio cuando haga falta, sin cita eterna ni papeleo. Lo del día a día lo resolvemos por WhatsApp.`, `Bai: estudioa hemen daukat, beraz zure negoziotik pasatzen naiz behar denean, betiko zitarik eta paperik gabe. Egunerokoa WhatsApp bidez ebazten dugu.`],
      [`¿Hay algún extra por desplazamiento?`, `Zerbait gehiago kobratzen duzu lekuz aldatzeagatik?`],
      [`Ninguno. Web de una página desde 420 € y web con secciones desde 540 €, más IVA, precio cerrado por escrito y 30 días de ajustes incluidos; después, la cuota de 28 €/mes que lleva cada web (alojamiento, dominio, copias y hasta 3 cambios al mes, sin permanencia). El estudio está en el mismo pueblo.`, `Bat ere ez. Orrialde bateko webgune bat, 420 €-tik aurrera, eta webgune bat, atalak dituena, 540 €-tik aurrera, gehi BEZa, prezio itxia idatziz eta 30 eguneko doikuntzak barne. Ondoren, webgune bakoitzak hilean 28 €-ko kuota du: ostatua, domeinua, kopiak eta gehienez 3 aldaketa hilean, epe-konpromisorik gabe. Estudioa herri berean dago.`],
      [`¿Merece la pena el SEO en un municipio de unos 20.000 habitantes?`, `Merezi al du SEOk 20.000 biztanle inguruko udalerri batean?`],
      [`Sí. En un municipio de este tamaño hay competencia real por las búsquedas de cada sector, y las primeras posiciones del mapa se llevan casi todos los clics. La web se orienta a Tolosa y a Tolosaldea, y se trabaja junto con tu ficha de Google Business, que repaso en <a href="../google-business-profile-guia.html">esta guía</a>.`, `Bai. Tamaina horretako udalerri batean benetako lehia dago sektore bakoitzeko bilaketak egiteko, eta maparen lehen posizioek ia klik guztiak egiten dituzte. Webgunea Tolosara eta Tolosaldera bideratuta dago, eta Google Businesseko zure fitxarekin batera lantzen da. <a href="../google-business-profile-guia.html">Gida honetan</a> berrikusten dut.`],
      [`Sí. En un municipio de este tamaño hay competencia real por las búsquedas de cada sector, y las primeras posiciones del mapa se llevan casi todos los clics. La web se orienta a Tolosa y a Tolosaldea, y se trabaja junto con tu ficha de Google Business, que repaso en esta guía.`, `Bai. Tamaina horretako udalerri batean benetako lehia dago sektore bakoitzeko bilaketak egiteko, eta maparen lehen posizioek ia klik guztiak egiten dituzte. Webgunea Tolosara eta Tolosaldera bideratuta dago, eta Google Businesseko zure fitxarekin batera lantzen da. Gida honetan berrikusten dut.`],
      [`¿Puedo verlo antes de decidir?`, `Ikus dezaket erabaki aurretik?`],
      [`Claro. Las muestras del <a href="../trabajos.html">portfolio</a> están publicadas y se pueden abrir y recorrer. Con ellas y la propuesta en 48 h tienes información suficiente para decidir sin compromiso.`, `Jakina. <a href="../trabajos.html">Portfolioko laginak</a> argitaratuta daude eta ireki eta zeharkatu daitezke. Horiekin eta 48 orduko proposamenarekin nahikoa informazio duzu konpromisorik gabe erabakitzeko.`],
      [`Claro. Las muestras del portfolio están publicadas y se pueden abrir y recorrer. Con ellas y la propuesta en 48 h tienes información suficiente para decidir sin compromiso.`, `Jakina. Portfolioko laginak argitaratuta daude eta ireki eta zeharkatu daitezke. Horiekin eta 48 orduko proposamenarekin nahikoa informazio duzu konpromisorik gabe erabakitzeko.`],
      [`¿Tienes un negocio en Tolosa?`, `Ba al duzu negoziorik Tolosan?`],
      [`En 48 horas tienes la propuesta con el precio cerrado. Gratis, y si no encaja no pasa nada.`, `Proposamena bidaltzen dizut prezioa 48 ordutan itxita dagoela. Doan da, eta egokitzen ez bada, ez da ezer gertatzen.`],
      [`Diseño web en Tolosa`, `Web diseinua Tolosan`],
      [`OI Studio — Diseño web en Tolosa`, `OI Studio — Web diseinua Tolosan`],
      [`Aquí`, `Hemen`],
    ],
  },

  "zonas/irun.html": {
    title: "Web diseinua Irunen: webguneak negozioentzat | OI Studio",
    desc: "Web diseinua eta webguneak Irungo negozioentzat (Bidasoa). Prezioa itxita 420 €-tik aurrera + BEZa eta proposamena 48 ordutan. Estudioa Tolosan, 45 km-ra.",
    pares: [
      [`¿Haces SEO para negocios de Irun?`, `Irungo negozioentzat SEOa egiten duzu?`],
      [`Sí, SEO local básico en todas las webs: títulos y descripciones con Irun, estructura, velocidad y ficha de Google Business. El SEO avanzado, con campañas continuas, se contrata aparte.`, `Bai, tokiko oinarrizko SEOa webgune guztietan: Irun duten izenburuak eta azalpenak, egitura, abiadura eta Google Business fitxa. SEO aurreratua, etengabeko kanpainekin, bereiz kontratatzen da.`],
      [`toda Bidasoa`, `Bidasoa osoa`],
      [`Irun paga parte de poner tu web en euskera`, `Irunek zure webgunea euskaratzearen zati bat ordaintzen du`],
      [`Se convoca cada año: hasta el 75 % si la web queda solo en euskera (máximo 1.000 €) y el 50 % si es bilingüe (máximo 600 €). La de 2026 cerró el 30 de octubre: vuelve a mirarla el año que viene.`, `Urtero deitzen da: % 75eraino webgunea euskaraz bakarrik geratzen bada (gehienez 1.000 €) eta % 50eraino elebiduna bada (gehienez 600 €). 2026koa urriaren 30ean itxi zen; hurrengo urtean begiraiozu berriro.`],
      [`Diseño y desarrollo de páginas web para negocios de Irun (Bidasoa). Precio cerrado desde 420 € + IVA, propuesta en 48 h. Estudio en Tolosa, a 45 km.`,
       `Web diseinua eta webguneak Irungo negozioentzat (Bidasoa). Prezioa itxita 420 €-tik aurrera + BEZa eta proposamena 48 ordutan. Estudioa Tolosan, 45 km-ra.`],
      [`OI Studio — Diseño web en Irun`, `OI Studio — Web diseinua Irunen`],
      [`Diseño web en Irun`, `Web diseinua Irunen`],
      [`Diseño web en <span class="grad">Irun</span>`, `Web diseinua <span class="grad">Irunen</span>`],
      [`Frontera, logística y comercio con clientela de dos países. La web tiene que funcionar igual de bien para quien busca desde Hendaia.`,
       `Muga, logistika eta bi herrialdetako bezeroak dituen merkataritza. Webguneak berdin funtzionatu behar du Hendaiatik bilatzen duenarentzat ere.`],
      [`Restaurante en Irun`, `Jatetxea Irunen`],
      [`Qué necesita un negocio de Irun`, `Zer behar du Irungo negozio batek`],
      [`Irun tiene una particularidad que comparten pocos sitios de Gipuzkoa: parte de tu clientela busca en francés y desde el otro lado de la muga. Si tu web solo existe en castellano, renuncias a un mercado que tienes a cinco minutos. Una versión en francés llega a ese público.`,
       `Irunek badu berezitasun bat, Gipuzkoako toki gutxik partekatzen dutena: zure bezeroen zati batek frantsesez bilatzen du, mugaren beste aldetik. Zure webgunea gaztelaniaz bakarrik badago, bost minutura duzun merkatu bati uko egiten diozu. Frantsesezko bertsio bat iristen da publiko horretara.`],
      [`Puedo montar la web en castellano, euskera y francés — mismo diseño, tres públicos.`,
       `Webgunea gaztelaniaz, euskaraz eta frantsesez egin dezaket — diseinu bera, hiru publiko.`],
      [`Comercio y retail`, `Merkataritza eta txikizkako salmenta`],
      [`Logística y transporte`, `Logistika eta garraioa`],
      [`Hostelería`, `Ostalaritza`],
      [`Servicios transfronterizos`, `Mugaz gaindiko zerbitzuak`],
      [`Automoción`, `Automobilgintza`],
      [`Entiendo tu negocio en Irun y si de verdad puedo ayudarte.`,
       `Irungo zure negozioa ulertzen dut, eta benetan lagun zaitzakedan ala ez.`],
      [`Cerca de Irun`, `Irundik gertu`],
      [`Estoy en Irun, ¿es un problema?`, `Irunen nago; arazoa al da?`],
      [`Ninguno. Son 45 km, así que trabajo en remoto salvo cuando merece la pena acercarse. Que esté en Tolosa y tú en Bidasoa no cambia ni el resultado ni el trato.`,
       `Bat ere ez. 45 km dira; beraz, urrutitik lan egiten dut, hurbiltzea merezi duenean izan ezik. Ni Tolosan egoteak eta zu Bidasoan egoteak ez du aldatzen ez emaitza ez tratua.`],
      [`¿Cobras desplazamiento hasta Irun?`, `Irunera joateagatik kobratzen duzu?`],
      [`No. Ni desplazamiento ni recargo por comarca: la web de una página cuesta desde 420€ y la web con secciones, desde 540€, más IVA, igual que para un negocio de la calle de al lado, con 30 días de ajustes gratis y, después, la cuota de 28 €/mes que lleva cada web (alojamiento, dominio, copias y hasta 3 cambios al mes, sin permanencia).`,
       `Ez. Ez desplazamendurik, ez eskualde bakoitzeko errekargurik: orrialde baten webguneak 420 €-tik gora balio du, eta webguneak, berriz, sekzioekin, 540 €-tik gora, gehi BEZa, ondoko kaleko negozio batentzat bezala, 30 eguneko doikuntzarekin doan, eta, ondoren, webgune bakoitzak hilean 28 €-ko kuota darama (ostatua, domeinua, kopiak eta gehienez 3 aldaketa hilean, iraunkortasunik gabe).`],
      [`¿Es más difícil posicionar en una ciudad como Irun?`, `Zailagoa da Irun bezalako hiri batean posizionatzea?`],
      [`Más disputado, sí. Con 63.000 habitantes tienes competencia de verdad, y ahí el truco no es aparecer para todo, sino para tu barrio y tu especialidad. La web va preparada para eso; la ficha de Google Business hace el resto del trabajo y la explico paso a paso en <a href="../google-business-profile-guia.html">esta guía</a>.`,
       `Lehiatuagoa bai. 63.000 biztanlerekin benetako lehia duzu, eta hor gakoa ez da denetarako agertzea, zure auzorako eta zure espezialitaterako baizik. Webgunea horretarako prestatuta dator; Google Business fitxak egiten du gainerako lana, eta urratsez urrats azaltzen dut <a href="../google-business-profile-guia.html">gida honetan</a>.`],
      [`Más disputado, sí. Con 63.000 habitantes tienes competencia de verdad, y ahí el truco no es aparecer para todo, sino para tu barrio y tu especialidad. La web va preparada para eso; la ficha de Google Business hace el resto del trabajo y la explico paso a paso en esta guía.`,
       `Lehiatuagoa bai. 63.000 biztanlerekin benetako lehia duzu, eta hor gakoa ez da denetarako agertzea, zure auzorako eta zure espezialitaterako baizik. Webgunea horretarako prestatuta dator; Google Business fitxak egiten du gainerako lana, eta urratsez urrats azaltzen dut gida honetan.`],
      [`¿Cómo sé que me va a gustar?`, `Nola jakin gustatuko zaidan?`],
      [`Porque puedes verlo antes. Las muestras del <a href="../trabajos.html">portfolio</a> están online y abiertas: entra, navégalas y mira si ese acabado es el que quieres para tu negocio. La propuesta llega en 48h y no compromete a nada.`,
       `Aurretik ikus dezakezulako. <a href="../trabajos.html">Portfolioko</a> laginak sarean eta irekita daude: sartu, nabigatu eta begiratu akabera hori zure negoziorako nahi duzuna den. Proposamena 48 ordutan iristen da eta ez zaitu ezertara behartzen.`],
      [`Porque puedes verlo antes. Las muestras del portfolio están online y abiertas: entra, navégalas y mira si ese acabado es el que quieres para tu negocio. La propuesta llega en 48h y no compromete a nada.`,
       `Aurretik ikus dezakezulako. Portfolioko laginak sarean eta irekita daude: sartu, nabigatu eta begiratu akabera hori zure negoziorako nahi duzuna den. Proposamena 48 ordutan iristen da eta ez zaitu ezertara behartzen.`],
      [`¿Tienes un negocio en Irun?`, `Negozioren bat duzu Irunen?`],
      [`Cuéntame qué haces y te devuelvo una propuesta con precio cerrado en 48 horas. Sin compromiso.`,
       `Kontatu zer egiten duzun eta prezio itxidun proposamena itzuliko dizut 48 ordutan. Konpromisorik gabe.`],
    ],
  },

  "zonas/zarautz.html": {
    title: "Web diseinua Zarautzen: webguneak negozioentzat | OI Studio",
    desc: "Web diseinua eta webguneak Zarautzko negozioentzat (Urola Kosta). Prezioa itxita 420 €-tik aurrera + BEZa eta proposamena 48 ordutan. Estudioa Tolosan, 35 km-ra.",
    pares: [
      [`toda Urola Kosta`, `Urola Kosta osoa`],
      [`Zarautz paga parte de tu web en euskera`, `Zarautzek zure webgunea euskaraz jartzearen zati bat ordaintzen du`],
      [`Se convoca cada año: el 50 % de la web solo en euskera (hasta 450 €) o el 40 % si se abre siempre en euskera y ofrece otros idiomas (hasta 360 €). La de 2026 fue del 15 de abril al 27 de mayo: vuelve a mirarla el año que viene.`, `Urtero deitzen da: % 50 webgunea euskaraz bakarrik badago (450 € arte) edo % 40 beti euskaraz irekitzen bada eta beste hizkuntza batzuk eskaintzen baditu (360 € arte). 2026koa apirilaren 15etik maiatzaren 27ra izan zen; begiratu berriro datorren urtean.`],
      [`Diseño y desarrollo de páginas web para negocios de Zarautz (Urola Kosta). Precio cerrado desde 420 € + IVA, propuesta en 48 h. Estudio en Tolosa, a 35 km.`,
       `Web diseinua eta webguneak Zarautzko negozioentzat (Urola Kosta). Prezioa itxita 420 €-tik aurrera + BEZa eta proposamena 48 ordutan. Estudioa Tolosan, 35 km-ra.`],
      [`OI Studio — Diseño web en Zarautz`, `OI Studio — Web diseinua Zarautzen`],
      [`Diseño web en Zarautz`, `Web diseinua Zarautzen`],
      [`Diseño web en <span class="grad">Zarautz</span>`, `Web diseinua <span class="grad">Zarautzen</span>`],
      [`Zarautz multiplica su población en verano. Si dependes de la temporada, la web trabaja cuando tú no puedes coger el teléfono.`,
       `Zarautzek biztanleria biderkatzen du udan. Denboraldiaren menpe bazaude, webguneak lan egiten du zuk telefonoa hartu ezin duzunean.`],
      [`Restaurante en Zarautz`, `Jatetxea Zarautzen`],
      [`Qué necesita un negocio de Zarautz`, `Zer behar du Zarautzko negozio batek`],
      [`En Zarautz la estacionalidad lo condiciona todo: en agosto no das abasto y en febrero el pueblo es otro. La web tiene que servir para las dos realidades — en temporada alta para filtrar y automatizar (reservas, horarios, disponibilidad), y en temporada baja para que la clientela local sepa que sigues abierto y con qué horario.`,
       `Zarautzen denboraldiak dena baldintzatzen du: abuztuan ez zara iristen, eta otsailean herria beste bat da. Webguneak bi errealitateetarako balio behar du — denboraldi betean iragazteko eta automatizatzeko (erreserbak, ordutegiak, erabilgarritasuna), eta denboraldi baxuan tokiko bezeroek jakin dezaten irekita jarraitzen duzula eta zein ordutegirekin.`],
      // 20/10, con Itzultzaile Neuronala («ere» añadido: «también en francés»). Oier ofrece webs en francés (20/10).
      [`Buena parte del visitante de verano llega de Francia. Si vives de él, tener la carta, los horarios y las reservas también en francés se nota. Lo hago con el mismo diseño que la versión en castellano y euskera.`,
       `Udako bisitariaren zati handi bat Frantziatik dator. Harengandik bizi bazara, karta, ordutegiak eta erreserbak frantsesez ere izatea nabaritu egiten da. Gaztelaniazko eta euskarazko bertsioen diseinu berarekin egiten dut.`],
      // 29/10, con Itzultzaile Neuronala («Zarauz» corregido: el traductor lo cambió por «Zarautz»; «bajo petición» → «eskatuta»).
      [`Se busca igual como Zarautz que como Zarauz, y la web tiene que salir con los dos nombres. El caso real más cercano está a 5 km: `,
       `Zarautz eta Zarauz bezala bilatzen da, eta webguneak bi izenekin atera behar du. Benetako kasurik hurbilena 5 km-ra dago: `],
      [`A.Berri, una casa rural de Getaria`,
       `A.Berri, Getariako landetxe bat`],
      [`, con reservas bajo petición y la web en castellano, euskera e inglés.`,
       `, erreserbak eskatuta eta webgunea gaztelaniaz, euskaraz eta ingelesez.`],
      // 3/11, con Itzultzaile Neuronala («Zarauzko» → «Zarautzko»; «menua» → «karta»).
      [`No todos los negocios de Zarautz necesitan la misma web. A un bar o un restaurante del Malecón lo busca desde el móvil quien ya está en la playa, así que la carta, el horario y el botón de reservar tienen que verse a la primera. Una escuela de surf necesita mostrar cursos, niveles y precios. Un alquiler de apartamentos necesita mostrar fotos y fechas libres. A una tienda del centro tienen que encontrarla también en invierno, cuando la clientela es la de aquí. En hostelería, empieza por esta guía: `,
       `Zarautzko negozio guztiek ez dute webgune bera behar. Malekoiko taberna edo jatetxe bat mugikorretik bilatzen du hondartzan dagoenak; beraz, karta, ordutegia eta erreserbatzeko botoia lehenengoan ikusi behar dira. Surf eskola batek ikastaroak, mailak eta prezioak erakutsi behar ditu. Apartamentuen alokairuak argazkiak eta data libreak erakutsi behar ditu. Zentroko denda bat neguan ere aurkitu behar dute, bezeroak hemengoak direnean. Ostalaritzan, hasi gida honekin: `],
      [`qué debe tener la web de un restaurante`,
       `jatetxe baten webguneak zer eduki behar duen`],
      [`Para negocios de temporada, las reservas automáticas son lo que más se nota: en agosto responden solas.`,
       `Denboraldiko negozioetan, erreserba automatikoak dira gehien nabaritzen direnak: abuztuan beren kabuz erantzuten dute.`],
      [`Alojamiento y apartamentos`, `Ostatuak eta apartamentuak`],
      [`Surf y deporte`, `Surfa eta kirola`],
      [`Servicios`, `Zerbitzuak`],
      [`Entiendo tu negocio en Zarautz y si de verdad puedo ayudarte.`,
       `Zarautzko zure negozioa ulertzen dut, eta benetan lagun zaitzakedan ala ez.`],
      [`Cerca de Zarautz`, `Zarautztik gertu`],
      [`¿Cubres Zarautz desde Tolosa?`, `Tolosatik Zarautzen ere lan egiten duzu?`],
      // 24/10, con Itzultzaile Neuronala: la última frase no decía «o por correo».
      [`Sí. A 35 km lo práctico es empezar por videollamada y reservar el desplazamiento para cuando aporte valor: ver el local o hacer las fotos. El seguimiento se hace por WhatsApp o por correo, que es lo más ágil.`,
       `Bai. 35 km-ra, praktikoena bideodeiz hastea da, eta bidaia benetan zerbait ekartzen duenerako gordetzea: lokala ikusteko edo argazkiak egiteko. Jarraipena WhatsApp edo posta bidez egiten da, eta hori da arinena.`],
      [`¿Los 35 km se pagan aparte?`, `35 km-ak aparte ordaintzen dira?`],
      // 3/11, con Itzultzaile Neuronala («egonaldirik gabe» → «iraunkortasunik gabe», como en Donostia).
      [`No se pagan. El precio es cerrado y único en toda Gipuzkoa — 420€ la web de una página, 540€ la web con secciones, más IVA, con 30 días de ajustes incluidos y, después, la cuota de 28 €/mes que lleva cada web (alojamiento, dominio, copias y hasta 3 cambios al mes, sin permanencia) — y los viajes corren de mi cuenta. El precio firmado es el definitivo.`,
       `Ez dira ordaintzen. Prezioa itxia eta bakarra da Gipuzkoa osoan — 420 € orrialde baten webgunea, 540 € atalak dituen webgunea, gehi BEZa, 30 eguneko doikuntzak barne, eta, ondoren, webgune bakoitzak hilean daraman 28 €-ko kuota (ostatua, domeinua, kopiak eta gehienez 3 aldaketa hilean, iraunkortasunik gabe) — eta bidaiak nire kontura doaz. Sinatutako prezioa behin betikoa da.`],
      [`¿Puedo competir en Google en Zarautz?`, `Lehiatu naiteke Googlen Zarautzen?`],
      [`Sí, con expectativas realistas: 23.000 habitantes significan más negocios compitiendo por las mismas búsquedas, así que aquí el SEO local pesa más que en un pueblo. La web sale preparada para Zarautz y el resto lo hace tu ficha de Google Business, que trabajo contigo siguiendo <a href="../google-business-profile-guia.html">esta guía</a>.`,
       `Bai, baina oinak lurrean: 23.000 biztanlek esan nahi du negozio gehiago daudela bilaketa berberak lortzeko lehian; beraz, hemen tokiko SEOak herri txiki batean baino pisu handiagoa du. Webgunea Zarautzerako prestatuta ateratzen da, eta gainerakoa zure Google Business fitxak egiten du: zurekin lantzen dut, <a href="../google-business-profile-guia.html">gida honi</a> jarraituz.`],
      [`Sí, con expectativas realistas: 23.000 habitantes significan más negocios compitiendo por las mismas búsquedas, así que aquí el SEO local pesa más que en un pueblo. La web sale preparada para Zarautz y el resto lo hace tu ficha de Google Business, que trabajo contigo siguiendo esta guía.`,
       `Bai, baina oinak lurrean: 23.000 biztanlek esan nahi du negozio gehiago daudela bilaketa berberak lortzeko lehian; beraz, hemen tokiko SEOak herri txiki batean baino pisu handiagoa du. Webgunea Zarautzerako prestatuta ateratzen da, eta gainerakoa zure Google Business fitxak egiten du: zurekin lantzen dut, gida honi jarraituz.`],
      [`¿Puedo ver algo antes de decidir?`, `Erabaki aurretik zerbait ikus dezaket?`],
      [`Sí, y es lo que recomiendo. Las muestras del <a href="../trabajos.html">portfolio</a> están publicadas y se navegan enteras, no son capturas. Después te preparo la propuesta en 48h, gratis y sin compromiso.`,
       `Bai, eta hori da gomendatzen dudana. <a href="../trabajos.html">Portfolioko</a> laginak argitaratuta daude eta osorik nabigatzen dira, ez dira pantaila-argazkiak. Ondoren proposamena prestatzen dizut 48 ordutan, doan eta konpromisorik gabe.`],
      [`Sí, y es lo que recomiendo. Las muestras del portfolio están publicadas y se navegan enteras, no son capturas. Después te preparo la propuesta en 48h, gratis y sin compromiso.`,
       `Bai, eta hori da gomendatzen dudana. Portfolioko laginak argitaratuta daude eta osorik nabigatzen dira, ez dira pantaila-argazkiak. Ondoren proposamena prestatzen dizut 48 ordutan, doan eta konpromisorik gabe.`],
      [`¿Tienes un negocio en Zarautz?`, `Negozioren bat duzu Zarautzen?`],
      [`Propuesta con precio cerrado en menos de 48 horas. Gratis y sin compromiso.`,
       `Prezio itxidun proposamena 48 ordu baino gutxiagotan. Doan eta konpromisorik gabe.`],
    ],
  },
};

/* Palabras que no se traducen: nombres propios, marcas y unidades. El
   comprobador de restos de castellano las ignora. */
export const NEUTRAS = [
  "OI Studio", "OI STUDIO", "WhatsApp", "Instagram", "@oi.webstudio", "Google", "Business", "SEO",
  "Landing", "km", "h", "ES", "EU", "Idioma / Hizkuntza",
  // Etiquetas del selector de idioma: cada una va en la lengua a la que lleva.
  "Ver en castellano", "Euskaraz ikusi",
  "Tolosa", "Tolosaldea", "Gipuzkoa", "Donostialdea", "Bidasoa", "Urola Kosta", "Goierri",
  "Donostia-San Sebastián", "Donostia", "Irun", "Zarautz", "Orio", "Zumaia", "Hondarribia", "Errenteria", "Hernani",
  "Lasarte-Oria", "Ibarra", "Villabona", "Anoeta", "Alegia", "Andoain", "Beasain", "Azpeitia",
  "Zumarraga", "Ordizia", "Eibar", "Bergara", "Irura", "Zizurkil", "Berastegi", "Asteasu", "Oñati", "Arrasate-Mondragón",
  "Pasaia", "Astigarraga", "Lezo", "Urnieta", "Usurbil", "Oiartzun", "Aia", "Zestoa",
];
