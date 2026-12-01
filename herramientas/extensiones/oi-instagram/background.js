/* OI Instagram · fondo.
   - El icono abre el panel; el aviso «enviado» que manda la página se apunta aunque el panel esté cerrado.
   - 30/11 Oier («escribe automáticamente… que mande a las mañanas»): MODO AUTOMÁTICO. Cada minuto mira si toca mandar
     (L–V 10:00–13:30, tope TOPE, pausa 4–9 min entre DM, CRM encendido y sin fichero de pausa) y abre el perfil del
     siguiente negocio SIN WEB en una pestaña fija de Instagram; instagram.js elige idioma, escribe y pulsa Enviar.
     Se para solo (pausa + Telegram) si Instagram avisa de bloqueo, si no hay sesión o tras 2 fallos seguidos. */
import { TOPE, marcarEnviado, leerTodo, crmFetch, hoy } from './comun.js';

chrome.sidePanel?.setPanelBehavior?.({ openPanelOnActionClick: true }).catch(() => {});

const DESDE = 10 * 60, HASTA = 13 * 60 + 30;        // minutos del día (hora del PC = Madrid)
const CADUCA = 6 * 60_000;                          // un DM automático que no acaba en 6 min cuenta como fallo
const esIG = (u) => /^https:\/\/www\.instagram\.com\//.test(u || '');

const programar = () => chrome.alarms.get('ig-auto', (a) => { if (!a) chrome.alarms.create('ig-auto', { periodInMinutes: 1 }); });
chrome.runtime.onInstalled.addListener(programar);
chrome.runtime.onStartup.addListener(programar);
programar();
chrome.alarms.onAlarm.addListener((a) => { if (a.name === 'ig-auto') ciclo().catch(() => {}); });

chrome.runtime.onMessage.addListener((msg, sender, responder) => {
  const url = sender.tab?.url || sender.url || '';
  // perfil en euskera → texto de Itzultzaile por el CRM (POST /api/instagram/euskera)
  if (msg?.tipo === 'euskera' && esIG(url)) {
    leerTodo().then(({ ajustes }) => crmFetch(ajustes.crm, '/api/instagram/euskera', { method: 'POST', body: JSON.stringify({ texto: msg.texto }) }))
      .then(({ status, cuerpo }) => responder(status === 200 ? cuerpo : null), () => responder(null));
    return true;
  }
  if (msg?.tipo === 'soy-auto') {
    chrome.storage.local.get('pestanaAuto', (s) => responder({ si: !!sender.tab && sender.tab.id === s.pestanaAuto }));
    return true;
  }
  if (msg?.tipo === 'auto-resultado' && esIG(url)) {
    resultadoAuto(msg).then(() => responder({ ok: true }), () => responder({ ok: false }));
    return true;
  }
  if (msg?.tipo !== 'enviado' || !esIG(url)) return false;
  marcarEnviado(msg.id, 'detectado en el chat').then(() => responder({ ok: true }), (e) => responder({ ok: false, error: String(e) }));
  return true;
});

async function avisoCrm(cuerpo) {
  const { ajustes } = await leerTodo();
  try { await crmFetch(ajustes.crm, '/api/instagram/auto', { method: 'POST', body: JSON.stringify(cuerpo) }); } catch { /* CRM apagado */ }
}
async function parar(motivo) {
  const { dia } = await leerTodo();
  dia.parado = motivo;
  await chrome.storage.local.set({ dia, pendiente: null });
  await avisoCrm({ tipo: 'parada', motivo });
}

/** Lo que cuenta instagram.js en modo automático: saltado, sin DM, fallo, bloqueo o sin sesión. */
async function resultadoAuto({ id, estado, motivo }) {
  const { tanda, dia, pendiente } = await leerTodo();
  if (pendiente?.id !== id) return;
  const it = tanda?.items?.find((x) => x.id === id);
  if (it) { it.estado = estado; it.hora = new Date().toISOString(); it.origen = `automático${motivo ? `: ${motivo}` : ''}`; }
  dia.esperaHasta = Date.now() + 60_000;
  if (estado === 'saltado' || estado === 'sin DM') dia.saltados = (dia.saltados || 0) + 1;
  if (estado === 'fallo') dia.fallos = (dia.fallos || 0) + 1;
  await chrome.storage.local.set({ tanda, dia, pendiente: null });
  if (estado === 'bloqueo') return parar(`Instagram avisa: «${String(motivo).slice(0, 120)}»`);
  if (estado === 'sin-sesion') return parar('la pestaña de Instagram no tiene la sesión de @oi.webstudio');
  if ((dia.fallos || 0) >= 2) return parar('2 fallos seguidos al escribir o enviar (Instagram puede haber cambiado la página)');
}

async function cargarTanda(ajustes, vieja) {
  const { status, cuerpo } = await crmFetch(ajustes.crm, '/api/instagram/tanda');
  if (status !== 200) return null;
  const hechos = new Map((vieja?.fecha === cuerpo.fecha ? vieja.items : []).filter((x) => x.estado).map((x) => [x.id, x]));
  const tanda = { fecha: cuerpo.fecha, items: [...hechos.values(), ...cuerpo.items.filter((x) => !hechos.has(x.id))] };
  await chrome.storage.local.set({ tanda });
  return tanda;
}

/** Una pestaña fija (anclada, en segundo plano) solo para el automático: no toca la que use Oier. */
async function pestanaAuto(url) {
  const { pestanaAuto: idViejo } = await chrome.storage.local.get('pestanaAuto');
  if (idViejo) { try { const t = await chrome.tabs.get(idViejo); if (t && esIG(t.url)) return chrome.tabs.update(t.id, { url }); } catch { /* cerrada */ } }
  const t = await chrome.tabs.create({ url, active: false, pinned: true });
  await chrome.storage.local.set({ pestanaAuto: t.id });
  return t;
}

async function resumen(dia, tanda) {
  if (dia.resumen || !(dia.auto || dia.saltados || dia.fallos || dia.parado)) return;
  dia.resumen = true;
  await chrome.storage.local.set({ dia });
  const eu = (tanda?.items || []).filter((x) => x.estado === 'enviado' && x.idioma === 'eu').length;
  await avisoCrm({ tipo: 'resumen', texto: `${dia.auto || 0} DM enviados (${eu} en euskera), ${dia.saltados || 0} saltados, ${dia.fallos || 0} fallos${dia.parado ? ` · PARADO: ${dia.parado}` : ''}` });
}

function aviso(texto, titulo) {
  chrome.action.setBadgeText({ text: texto }).catch(() => {});
  if (texto) chrome.action.setBadgeBackgroundColor({ color: "#d00" }).catch(() => {});
  chrome.action.setTitle({ title: titulo || "OI Instagram" }).catch(() => {});
}

async function ciclo() {
  const ahora = new Date();
  const min = ahora.getHours() * 60 + ahora.getMinutes();
  if (ahora.getDay() === 0 || ahora.getDay() === 6 || min < DESDE) return;
  let { tanda, ajustes, dia, pendiente } = await leerTodo();
  if (min >= HASTA || dia.enviados >= TOPE || dia.parado) return resumen(dia, tanda);
  if (pendiente) {
    if (pendiente.auto && Date.now() - pendiente.desde > CADUCA) await resultadoAuto({ id: pendiente.id, estado: 'fallo', motivo: 'no acabó en 6 min' });
    return;                                          // uno a uno; los que prepara Oier a mano no se tocan
  }
  if (Date.now() < dia.esperaHasta) return;
  let auto;
  try { auto = await crmFetch(ajustes.crm, '/api/instagram/auto'); } catch { return; }   // CRM apagado: no sale nada
  // 1/12: sin sesión del CRM en este Chrome el automático no salía y nadie se enteraba → aviso en el icono.
  aviso(auto.status === 401 ? "CRM" : "", auto.status === 401 ? "OI Instagram: entra en el CRM (http://localhost:4321) en este Chrome; sin sesión no sale ningún DM automático" : "");
  if (auto.status !== 200 || !auto.cuerpo?.activo) return;
  if (tanda?.fecha !== hoy()) tanda = await cargarTanda(ajustes, tanda);
  // Solo negocios SIN WEB: los de «fallo en el móvil» afirman algo de su web que Oier debe mirar antes.
  const it = tanda?.items?.find((x) => !x.estado && x.motivo === 'sin-web');
  if (!it) return resumen(dia, tanda);
  await chrome.storage.local.set({ pendiente: { id: it.id, cuenta: it.cuenta, texto: (it.textoEditado || it.texto).trim(), paso: 'perfil', desde: Date.now(), auto: true } });
  await pestanaAuto(`https://www.instagram.com/${it.cuenta}/`);
}
