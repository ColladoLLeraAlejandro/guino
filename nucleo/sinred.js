// Guiño sin conexión, la parte de la página: pone en marcha sw.js, cambia de versión solo al encender y enseña cómo va en
// Ajustes → «Sin conexión».
//
// - Solo en la consola montada (dentro.js con juegos) y en https o en la propia máquina: en la carpeta de trabajo no hace nada.
//   ?sinred=no en la dirección lo apaga para esa vez (para probar).
// - Al cargar la página (Guiño dormida, antes del encendido): si hay una versión nueva ya bajada y esperando, la pone y recarga.
//   Igual al dormirse tras media hora sin mirarla (index.html llama a alDormir()). Nunca con un juego abierto.
// - GuinoSinRed.estado(): { fase: 'no' | 'arrancando' | 'guardando' | 'guardada' | 'lista' | 'nueva' | 'fallo', hechos, total, mb, version }.
(function (global) {
  'use strict';
  const doc = global.document, nav = global.navigator, PA = () => global.GuinoPantallas;
  const q = new URLSearchParams(global.location.search);
  const montada = (global.GuinoDentro || []).length > 0;
  const local = /^(127\.0\.0\.1|localhost|\[::1\])$/.test(global.location.hostname);
  const puede = montada && !!(nav && nav.serviceWorker) && (global.location.protocol === 'https:' || local) && q.get('sinred') !== 'no';
  let est = { fase: puede ? 'arrancando' : 'no' }, reg = null, pinta = null;
  const pon = m => { est = { ...est, ...m }; if (pinta) pinta(); };
  const RECARGA = 'guino.sinred.recarga';

  function ponNueva() {   // pasa a la versión que espera y recarga (una sola vez)
    if (!reg || !reg.waiting || !nav.serviceWorker.controller) return false;
    try { if (Date.now() - (+global.sessionStorage.getItem(RECARGA) || 0) < 15000) return false; global.sessionStorage.setItem(RECARGA, String(Date.now())); } catch (e) {}   // sin bucles de recargas
    nav.serviceWorker.addEventListener('controllerchange', () => global.location.reload(), { once: true });
    reg.waiting.postMessage({ sinred: 'ponte' });
    return true;
  }
  function mira() {
    if (!reg) return;
    if (reg.installing) pon({ fase: est.fase === 'guardando' ? 'guardando' : 'arrancando' });
    else if (reg.waiting && nav.serviceWorker.controller) pon({ fase: 'nueva' });
    else if (reg.active) reg.active.postMessage({ sinred: 'como' });
  }
  if (puede) {
    nav.serviceWorker.addEventListener('message', e => {
      const d = e.data || {}; if (!d.sinred) return;
      const { sinred, ...m } = d;
      pon(m);
      if (m.fase === 'guardada') setTimeout(mira, 300);
    });
    (async () => {
      try {
        reg = await nav.serviceWorker.register('sw.js', { scope: './' });
        if (ponNueva()) return;                                                   // al arrancar: versión nueva ya bajada
        reg.addEventListener('updatefound', () => { pon({ fase: 'arrancando' }); const w = reg.installing; if (w) w.addEventListener('statechange', mira); });
        mira(); reg.update().catch(() => {});
      } catch (e) { pon({ fase: 'fallo', error: String(e.message || e) }); }
    })();
  }

  // ---------- Ajustes → Sin conexión ----------
  function texto() {
    const v = est.version && est.version !== 'sin-montar' ? ` (versión ${String(est.version).slice(0, 8)})` : '';
    switch (est.fase) {
      case 'lista': return ['Lista', `Guiño y sus juegos están guardados en este dispositivo: funcionan sin wifi${v}.${!((global.GuinoJuegos && global.GuinoJuegos.juegos) || []).some(j => j.id === 'marea-mansa') ? '' : (global.GuinoDentro || []).includes('marea-mansa') ? ' Marea Mansa también; su nube se pone al día cuando vuelve el wifi.' : ' Marea Mansa necesita internet.'}`];
      case 'guardada': return ['Lista', `Guardado en este dispositivo: ya funciona sin wifi${v}.`];
      case 'guardando': return ['Guardando…', `Guardando en este dispositivo: ${est.hechos || 0} de ${est.total || '?'} archivos${est.mb ? ` (${est.mb} MB en total)` : ''}. Deja Guiño abierta con wifi hasta que acabe.`];
      case 'nueva': return ['Versión nueva', 'Hay una versión nueva ya guardada: se pondrá la próxima vez que Guiño se encienda. Lo guardado y las partidas no cambian.'];
      case 'fallo': return ['No guardada', `No se ha podido guardar para sin wifi${est.error ? ` (${est.error})` : ''}. Se vuelve a intentar al abrir Guiño con wifi.`];
      case 'no': return ['No disponible', 'En esta dirección Guiño no se guarda para sin wifi.'];
      default: return ['Mirando…', 'Mirando si Guiño está guardada en este dispositivo…'];
    }
  }
  function pantalla(vuelve, suena) {
    const P = PA(); mira();
    const c = P.abre(`${P.ARO}<div class="pg-titulo">Sin conexión</div>
      <p class="pg-sub" id="sr-texto" aria-live="polite"></p>
      <div class="pg-botones"><button class="pg-b pg-si" data-que="volver">Volver a Ajustes</button></div>`,
      { cual: 'sinred', suena, atras: vuelve });
    const t = c.querySelector('#sr-texto');
    pinta = () => { if (!t.isConnected) { pinta = null; return; } t.textContent = texto()[1]; };
    pinta();
    c.querySelector('[data-que="volver"]').addEventListener('click', () => { pinta = null; vuelve(); });
    const b = c.querySelector('[data-que="volver"]'); if (P.enMando()) P.enfoca(b, true); else try { b.focus({ preventScroll: true }); } catch (e) {}
  }
  // La fila se esconde con extras.filaSinRed: false (juegos.js); lo de guardar para sin wifi sigue igual.
  const seVe = () => !global.GuinoJuegos || !global.GuinoJuegos.hay || global.GuinoJuegos.hay('filaSinRed');
  function arranca() { if (PA() && seVe()) PA().extra({ id: 'sinred', et: 'Sin conexión', boton: 'Ver', abre: pantalla }); }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', arranca); else arranca();

  global.GuinoSinRed = { estado: () => ({ ...est }), alDormir: () => ponNueva(), texto };
})(typeof window !== 'undefined' ? window : globalThis);
