// Guiño DS: jugar a un juego de la estantería. jugar.html?id=<id del juego> (el id lo pone biblio.js al añadirlo).
// El emulador es EmulatorJS con el núcleo melonDS (emulador/, ver emulador/LEEME.md). El juego sale de la tablet (IndexedDB),
// se le pasa al emulador como archivo y nunca va a ningún sitio. Las partidas las guarda el emulador, también en la tablet.
//   Pantallas: en horizontal, una al lado de la otra; en vertical, una encima de otra. La de abajo se toca con el dedo.
//   Botones: los de la pantalla, el teclado (los de EmulatorJS: flechas, Z = A, X = B, A = X, S = Y, Q = L, E = R, Intro = Start,
//   V = Select) o el mando, por sitio: el botón de la derecha es A, el de abajo B, el de arriba X y el de la izquierda Y.
//   Volver: el botón de los dos aros, Escape, o Select y Start a la vez un segundo con el mando. Pregunta antes de irse.
//   ?medir  enseña arriba los fotogramas por segundo del emulador y lo que tardó en arrancar (para medir en la tablet).
(function () {
  'use strict';
  const q = new URLSearchParams(location.search), id = q.get('id'), MEDIR = q.has('medir');
  const t0 = performance.now(), carga = document.getElementById('carga'), cargaTxt = document.getElementById('cargaTxt');
  const pausa = document.getElementById('pausa'), bSeguir = document.getElementById('seguir'), bSalir = document.getElementById('salir');
  const medidas = { inicio: t0, arranque: null, fps: null, capas: [] };
  window.__dsJuego = medidas;

  // ---------- volver ----------
  let yendo = false;
  function aEstanteria() {
    if (yendo) return; yendo = true;
    try { const em = window.EJS_emulator; if (em && em.gameManager && em.started) em.gameManager.saveSaveFiles(); } catch (e) {}
    // el emulador guarda en la tablet sin esperar; se le da medio segundo antes de irse
    setTimeout(() => location.replace(`index.html?juego=${encodeURIComponent(id || '')}${MEDIR ? '&medir' : ''}${location.hash}`), 500);
  }

  // ---------- dónde van las pantallas ----------
  // Horizontal: 512×192 (2,67 a 1). Vertical: 256×384 (0,67 a 1). Debajo, lo que sobra, para los botones.
  let disp = null;
  function coloca() {
    const W = innerWidth, H = innerHeight, horiz = W > H * 1.05, minBotones = Math.min(W, H) * .47;
    const ideal = horiz ? W / (512 / 192) : W / (256 / 384);
    let alto = Math.min(ideal, H - minBotones), encima = false;
    if (alto < H * .5) { alto = Math.min(ideal, H); encima = true; }      // sin sitio debajo (un móvil en horizontal): pantallas grandes y botones encima
    document.documentElement.style.setProperty('--alto', Math.round(alto) + 'px');
    document.body.classList.toggle('encima', encima);
    const nuevo = horiz ? 'Left/Right' : 'Top/Bottom';
    if (nuevo !== disp) { disp = nuevo; ponOpcion('melonds_screen_layout', disp); }
  }
  function ponOpcion(k, v) {
    const em = window.EJS_emulator;
    if (em && em.gameManager) try { em.menuOptionChanged(k, v); } catch (e) {}
  }
  addEventListener('resize', coloca);

  // ---------- los botones de la pantalla ----------
  // data-b: el número del botón en EmulatorJS (0 B, 1 Y, 2 Select, 3 Start, 4-7 cruceta, 8 A, 9 X, 10 L, 11 R)
  function pulsa(b, v) { const em = window.EJS_emulator; if (em && em.gameManager && em.started) try { em.gameManager.simulateInput(0, b, v); } catch (e) {} }
  const dedos = new Map();
  for (const el of document.querySelectorAll('#mandos [data-b]')) {
    const b = +el.dataset.b;
    const baja = e => { e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch (er) {} dedos.set(e.pointerId, el); el.classList.add('pulsado'); pulsa(b, 1); if (navigator.vibrate) try { navigator.vibrate(8); } catch (er) {} };
    const sube = e => { if (dedos.get(e.pointerId) !== el) return; dedos.delete(e.pointerId); el.classList.remove('pulsado'); pulsa(b, 0); };
    el.addEventListener('pointerdown', baja); el.addEventListener('pointerup', sube); el.addEventListener('pointercancel', sube); el.addEventListener('lostpointercapture', sube);
    el.addEventListener('contextmenu', e => e.preventDefault());
  }
  document.getElementById('volver').addEventListener('click', () => abrePausa());

  // ---------- la pausa: seguir o volver ----------
  let foco = 0;
  function abrePausa() {
    if (!pausa.hidden || yendo) return;
    pausa.hidden = false; foco = 0; pintaFoco();
    const em = window.EJS_emulator; if (em && em.gameManager) try { em.gameManager.toggleMainLoop(0); } catch (e) {}
  }
  function cierraPausa() {
    pausa.hidden = true;
    const em = window.EJS_emulator; if (em && em.gameManager) try { em.gameManager.toggleMainLoop(1); } catch (e) {}
  }
  function pintaFoco() { bSeguir.classList.toggle('foco', foco === 0); bSalir.classList.toggle('foco', foco === 1); }
  bSeguir.addEventListener('click', cierraPausa);
  bSalir.addEventListener('click', aEstanteria);
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); if (pausa.hidden) abrePausa(); else cierraPausa(); return; }
    if (pausa.hidden) return;
    e.stopPropagation();
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { foco = 1 - foco; pintaFoco(); e.preventDefault(); }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); (foco ? aEstanteria : cierraPausa)(); }
  }, true);

  // ---------- el mando, para la pausa (lo demás del mando lo lleva el emulador) ----------
  const prev = { arr: false, aba: false, ok: false, combo: 0 };
  function mando() {
    let pads = []; try { pads = navigator.getGamepads ? [...navigator.getGamepads()].filter(Boolean) : []; } catch (e) {}
    let sel = false, start = false, arr = false, aba = false, ok = false;
    for (const p of pads) {
      const b = i => !!(p.buttons[i] && (p.buttons[i].pressed || p.buttons[i].value > .5)), ax = p.axes || [];
      if (b(8)) sel = true; if (b(9)) start = true; if (b(12) || (ax[1] || 0) < -.6) arr = true; if (b(13) || (ax[1] || 0) > .6) aba = true;
      if (b(0) || b(1)) ok = true;
    }
    const t = performance.now();
    if (pausa.hidden) {
      if (sel && start) { if (!prev.combo) prev.combo = t; else if (t - prev.combo > 1000) { prev.combo = 0; abrePausa(); prev.ok = true; } }
      else prev.combo = 0;
    } else {
      if ((arr && !prev.arr) || (aba && !prev.aba)) { foco = 1 - foco; pintaFoco(); }
      if (ok && !prev.ok) (foco ? aEstanteria : cierraPausa)();
    }
    Object.assign(prev, { arr, aba, ok });
  }

  // ---------- medir ----------
  let mide = null;
  if (MEDIR) { mide = document.createElement('div'); mide.style.cssText = 'position:fixed;left:8px;top:8px;z-index:40;font:700 14px ui-monospace,monospace;color:#f6ecd9;background:rgba(5,9,11,.7);padding:4px 8px;border-radius:8px;pointer-events:none'; document.body.appendChild(mide); }
  let muestra = null;
  function cuenta() {
    const em = window.EJS_emulator; if (!em || !em.started || !em.gameManager) return;
    let n = 0; try { n = em.gameManager.getFrameNum(); } catch (e) { return; }
    const t = performance.now();
    if (muestra && t - muestra.t >= 1000) {
      medidas.fps = Math.round((n - muestra.n) * 1000 / (t - muestra.t) * 10) / 10; medidas.capas.push(medidas.fps); if (medidas.capas.length > 120) medidas.capas.shift();
      muestra = { t, n };
      if (mide) mide.textContent = `${medidas.fps} fps · arranque ${(medidas.arranque / 1000).toFixed(1)} s`;
    } else if (!muestra) muestra = { t, n };
  }
  // EmulatorJS solo hace caso a un mando si lo ve «conectarse» después de arrancar. Uno que ya estaba (el de Guiño, que llega por
  // el marco, o uno que ya se había pulsado en la estantería) no lo ve nunca: se le apunta aquí al primer hueco libre.
  function apuntaMandos() {
    const em = window.EJS_emulator; if (!em || !em.started || !em.gamepad || !em.gamepadSelection) return;
    for (const g of em.gamepad.gamepads) {
      if (!g) continue; const clave = g.id + '_' + g.index;
      if (em.gamepadSelection.includes(clave)) continue;
      const hueco = em.gamepadSelection.indexOf(''); if (hueco < 0) return;
      em.gamepadSelection[hueco] = clave; try { em.updateGamepadLabels(); } catch (e) {}
    }
  }
  (function bucle() { mando(); cuenta(); apuntaMandos(); requestAnimationFrame(bucle); })();

  // ---------- arrancar ----------
  function fallo(txt) { cargaTxt.textContent = txt; setTimeout(aEstanteria, 3500); }
  async function arranca() {
    if (!id || !window.indexedDB) { fallo('No se encuentra el juego.'); return; }
    let r = null;
    try { r = await window.Biblio.datos(id); } catch (e) {}
    if (!r || !r.datos) { fallo('Este juego ya no está en la tablet.'); return; }
    window.Biblio.jugado(id).catch(() => {});
    const horiz = innerWidth > innerHeight * 1.05; disp = horiz ? 'Left/Right' : 'Top/Bottom';
    Object.assign(window, {
      EJS_player: '#juego', EJS_core: 'melonds', EJS_pathtodata: 'emulador/', EJS_language: 'es-ES',
      EJS_gameUrl: new File([r.datos], id + '.nds'), EJS_gameName: id, EJS_gameID: 0,
      EJS_startOnLoaded: true, EJS_threads: false, EJS_color: '#2ec4b6', EJS_backgroundColor: '#05090b00',
      EJS_Buttons: { playPause: false, restart: false, mute: false, settings: false, fullscreen: false, saveState: false, loadState: false, screenRecord: false,
        gamepad: false, cheat: false, volume: false, saveSavFiles: false, loadSavFiles: false, quickSave: false, quickLoad: false, screenshot: false,
        cacheManager: false, exitEmulation: false, netplay: false, diskButton: false, contextMenu: false, rightClick: false },
      EJS_defaultOptions: { melonds_screen_layout: disp, melonds_touch_mode: 'Touch', 'virtual-gamepad': 'disabled', 'menu-bar-button': 'hidden', lockMouse: 'disabled', 'save-save-interval': '30' },
      // el mando, por sitio (como en la DS): derecha A (1), abajo B (0), arriba X (3), izquierda Y (2)
      EJS_defaultControls: { 0: {
        0: { value: 'x', value2: 'BUTTON_1' }, 1: { value: 's', value2: 'BUTTON_3' }, 2: { value: 'v', value2: 'SELECT' }, 3: { value: 'enter', value2: 'START' },
        4: { value: 'uparrow', value2: 'DPAD_UP' }, 5: { value: 'downarrow', value2: 'DPAD_DOWN' }, 6: { value: 'leftarrow', value2: 'DPAD_LEFT' }, 7: { value: 'rightarrow', value2: 'DPAD_RIGHT' },
        8: { value: 'z', value2: 'BUTTON_2' }, 9: { value: 'a', value2: 'BUTTON_4' }, 10: { value: 'q', value2: 'LEFT_TOP_SHOULDER' }, 11: { value: 'e', value2: 'RIGHT_TOP_SHOULDER' },
      }, 1: {}, 2: {}, 3: {} },
      EJS_onGameStart: () => {
        medidas.arranque = Math.round(performance.now() - t0);
        carga.classList.add('fuera'); coloca();
        try { document.querySelector('#juego canvas').focus(); } catch (e) {}
      },
    });
    coloca();
    cargaTxt.textContent = `Abriendo «${r.nombre}»…`;
    const s = document.createElement('script'); s.src = 'emulador/loader.js';
    s.onerror = () => fallo('No se ha podido cargar el emulador.');
    document.body.appendChild(s);
  }
  arranca();
})();
