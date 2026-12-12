// Guiño DS: la estantería de los juegos de DS. Es el menú de Guiño tal cual (menu.js pinta y suena), con otros juegos:
// los que se han cargado desde la tablet (biblio.js) y, al final, «Añadir un juego», que abre el selector de archivos.
//   Dedo: tocar el ojo del centro entra; los de los lados, moverse; arrastrar, también. Dejar el dedo en un juego: quitarlo.
//   Teclado: flechas, Intro; Escape o Retroceso vuelve a Guiño.   Mando: cruceta, A para entrar, B para volver a Guiño.
//   Tocar el logotipo de arriba también vuelve a Guiño.
//   ?medir (en la dirección de la estantería): el juego enseña sus fotogramas por segundo y lo que tardó en arrancar.
// Entrar en un juego lleva a jugar.html?id=<su id>, en el mismo marco, sin perder la pantalla completa.
(function () {
  'use strict';
  const M = window.Menu, G = window.Guino, B = window.Biblio;
  const cv = document.getElementById('escena'), ctx = cv.getContext('2d'), sonda = document.getElementById('sonda');
  const archivo = document.getElementById('archivo'), aviso = document.getElementById('aviso');
  const q = new URLSearchParams(location.search), GRABAR = q.has('grabar');
  const ahora = () => performance.now() / 1000;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

  // ---------- los juegos ----------
  const LUZ = '46,196,182';   // el color con que se tiñe el fondo (el turquesa de Guiño)
  const NUEVO = { id: 'anadir', nombre: 'Añadir un juego', tipo: 'juego', img: null, nuevo: true, luz: LUZ };
  NUEVO.img = (() => {                                                // su portada: un «+» crema sobre la noche de Guiño
    const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
    const g = x.createRadialGradient(128, 118, 10, 128, 128, 190); g.addColorStop(0, '#236069'); g.addColorStop(1, '#0c2c37');
    x.fillStyle = g; x.fillRect(0, 0, 256, 256); x.fillStyle = '#f6ecd9'; x.lineCap = 'round';
    x.strokeStyle = '#f6ecd9'; x.lineWidth = 26; x.beginPath(); x.moveTo(128, 78); x.lineTo(128, 178); x.moveTo(78, 128); x.lineTo(178, 128); x.stroke();
    return c;
  })();
  const E = { items: [NUEVO], sel: 0, pos: { de: 0, a: 0, t0: -9 }, arrastre: null, tLlegada: -9, llegada: null, tTope: null, dirTope: 0, tNo: null, tEntra: null,
    tVuelta: null, tGuino: null, tAbre: {}, mando: false, hora: new Date().getHours() + new Date().getMinutes() / 60, navidad: false, saludo: 'Juegos de DS', margen: {} };
  let listo = false, cargando = false;
  async function carga(elige) {
    let fichas = [];
    try { fichas = await B.lista(); } catch (e) { di('Esta tablet no deja guardar juegos aquí.'); }
    const items = fichas.map(f => {
      const it = { id: f.id, nombre: f.nombre, linea: f.linea || '', tipo: 'juego', img: null, luz: LUZ, ficha: f };
      const im = new Image(); im.onload = () => { it.img = im; }; im.src = f.icono; return it;
    });
    E.items = [...items, NUEVO];
    const i = elige ? E.items.findIndex(it => it.id === elige) : 0;
    E.sel = Math.max(0, i); E.pos = { de: E.sel, a: E.sel, t0: -9 };
    listo = true; etiqueta();
  }

  // ---------- el sonido (el de Guiño) ----------
  let ac = null, kit = null;
  function despiertaAudio() {
    if (GRABAR) return;
    try { if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume(); } catch (e) {}
  }
  function suena(nombre, datos) {
    if (!ac || ac.state !== 'running') return;
    try { if (!kit) kit = M.kit(ac, ac.destination); M.suena(kit, ac.currentTime + .012, nombre, datos); } catch (e) {}
  }

  // ---------- avisos ----------
  let tAviso = null;
  function di(txt) { aviso.textContent = txt; aviso.classList.add('ve'); clearTimeout(tAviso); tAviso = setTimeout(() => aviso.classList.remove('ve'), 3200); }
  function etiqueta() { const it = E.items[E.sel]; cv.setAttribute('aria-label', `Guiño DS. ${it ? it.nombre : ''}. ${E.sel + 1} de ${E.items.length}.`); }

  // ---------- moverse, entrar, volver ----------
  function mover(dir) {
    if (!listo || !M.acepta(E, ahora())) return;
    const n = E.sel + dir, t = ahora();
    if (n < 0 || n >= E.items.length) { E.tTope = t; E.dirTope = dir; suena('tope'); return; }
    M.ir(E, t, n); suena('mueve', { i: n }); etiqueta();
  }
  function elegir() {
    if (!listo || !M.acepta(E, ahora()) || cargando) return;
    const it = E.items[E.sel];
    if (it.nuevo) { abreSelector(); return; }
    E.tEntra = ahora(); suena('entra');
  }
  function abreSelector() {
    archivo.value = '';
    try { archivo.click(); } catch (e) { di('Toca «Añadir un juego» con el dedo.'); }
  }
  archivo.addEventListener('change', async () => {
    const f = archivo.files && archivo.files[0]; if (!f) return;
    cargando = true; di('Guardando el juego en esta tablet…');
    try { const ficha = await B.anade(f); await carga(ficha.id); E.tAbre[ficha.id] = ahora(); suena('abre'); di(`«${ficha.nombre}» ya está en la estantería.`); }
    catch (e) { E.tNo = ahora(); suena('no'); di(e && e.message ? e.message : 'No se ha podido guardar.'); }
    cargando = false;
  });
  async function quitar() {
    const it = E.items[E.sel]; if (!it || it.nuevo) return;
    if (!confirm(`¿Quitar «${it.nombre}» de la estantería? Las partidas guardadas se quedan.`)) return;
    try { await B.quita(it.id); await carga(); di(`«${it.nombre}» se ha quitado.`); } catch (e) { di('No se ha podido quitar.'); }
  }
  function entra() {
    const it = E.items[E.sel];
    location.href = `jugar.html?id=${encodeURIComponent(it.id)}${q.has('medir') ? '&medir' : ''}${location.hash}`;   // ?medir pasa al juego
  }
  // Volver a Guiño: si Guiño nos tiene en su marco, se le avisa; si no, a la dirección que dejó (#guino=…) o a la carpeta de arriba.
  function aGuino() {
    if (window.parent !== window) { try { window.parent.postMessage({ guino: 'vuelve' }, location.origin); return; } catch (e) {} }
    const m = /guino=([^&]+)/.exec(location.hash);
    location.href = m ? decodeURIComponent(m[1]) : '../';
  }

  // ---------- el dedo ----------
  let pt = null, tLargo = null;
  const xy = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  cv.addEventListener('pointerdown', e => {
    despiertaAudio(); E.mando = false; if (!listo || !M.acepta(E, ahora())) return;
    const [x] = xy(e); pt = { x0: x, pos0: M.posEn(E, ahora()), movido: false, id: e.pointerId };
    try { cv.setPointerCapture(e.pointerId); } catch (er) {}
    const [, y] = xy(e);
    clearTimeout(tLargo);
    if (M.donde(W, H, E, x, y) === 'elegido') tLargo = setTimeout(() => { if (pt && !pt.movido) { pt = null; quitar(); } }, 900);   // dejar el dedo: quitar
  });
  cv.addEventListener('pointermove', e => {
    if (!pt || pt.id !== e.pointerId) return; const dx = xy(e)[0] - pt.x0;
    if (!pt.movido && Math.abs(dx) > 10) { pt.movido = true; clearTimeout(tLargo); }
    if (pt.movido) E.arrastre = clamp(pt.pos0 - dx / M.disp(W, H, E.margen).D1, -.3, E.items.length - .7);
  });
  cv.addEventListener('pointerup', e => {
    clearTimeout(tLargo); if (!pt || pt.id !== e.pointerId) return;
    const p = pt, t = ahora(), [x, y] = xy(e); pt = null;
    if (!p.movido) {
      const d = M.donde(W, H, E, x, y);
      if (d === 'elegido') elegir(); else if (d === 'izquierda') mover(-1); else if (d === 'derecha') mover(1);
      else if (d === 'logo') { E.tGuino = t; suena('guino'); setTimeout(aGuino, 380); }
      return;
    }
    const pos = E.arrastre; let n = Math.round(pos);
    if (n === E.sel && Math.abs(x - p.x0) > 28) n = E.sel - Math.sign(x - p.x0);
    n = clamp(n, 0, E.items.length - 1); E.arrastre = null; E.pos = { de: pos, a: n, t0: t };
    if (n !== E.sel) { E.sel = n; suena('mueve', { i: n }); etiqueta(); }
  });
  cv.addEventListener('pointercancel', () => { clearTimeout(tLargo); if (pt && pt.movido) { E.pos = { de: E.arrastre, a: E.sel, t0: ahora() }; E.arrastre = null; } pt = null; });
  cv.addEventListener('contextmenu', e => e.preventDefault());

  // ---------- el teclado ----------
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key; despiertaAudio(); E.mando = false;
    if (k === 'Escape' || k === 'Backspace') { e.preventDefault(); aGuino(); return; }
    if (k === 'Delete') { e.preventDefault(); quitar(); return; }
    if (k === 'Enter' || k === ' ') { e.preventDefault(); if (!e.repeat) elegir(); return; }
    if (k === 'ArrowLeft' || k === 'a') { e.preventDefault(); mover(-1); } else if (k === 'ArrowRight' || k === 'd') { e.preventDefault(); mover(1); }
  });

  // ---------- el mando ----------
  // Como en Guiño: cruceta o palanca para moverse; A (o Start) entra; B vuelve a Guiño.
  // Al llegar, lo que ya estaba pulsado (el botón con que se ha entrado) no cuenta hasta soltarlo.
  const pad = { dx: 0, rep: 0, a: true, b: true };
  function leeMando() {
    let pads = []; try { pads = navigator.getGamepads ? [...navigator.getGamepads()].filter(Boolean) : []; } catch (e) {}
    let dx = 0, a = false, b = false;
    for (const p of pads) {
      const bt = i => !!(p.buttons[i] && (p.buttons[i].pressed || p.buttons[i].value > .5)), ax = p.axes || [];
      if (bt(14)) dx = -1; if (bt(15)) dx = 1; if (Math.abs(ax[0] || 0) > .6) dx = Math.sign(ax[0]);
      if (bt(0) || bt(9)) a = true; if (bt(1)) b = true;
    }
    return { dx, a, b };
  }
  function mandoPaso(t) {
    const m = leeMando();
    if (m.dx !== pad.dx) { pad.dx = m.dx; if (m.dx) { E.mando = true; mover(m.dx); pad.rep = t + .42; } }
    else if (m.dx && t >= pad.rep) { mover(m.dx); pad.rep = t + .2; }
    if (m.a && !pad.a) { E.mando = true; elegir(); }
    if (m.b && !pad.b) { E.mando = true; aGuino(); }
    pad.a = m.a; pad.b = m.b;
  }

  // ---------- pintar ----------
  let W = 1, H = 1, dpr = 1;
  function medir() {
    dpr = Math.min(window.devicePixelRatio || 1, 2); W = Math.max(1, innerWidth); H = Math.max(1, innerHeight);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    const s = getComputedStyle(sonda); E.margen = { sup: parseFloat(s.paddingTop) || 0, der: parseFloat(s.paddingRight) || 0, inf: parseFloat(s.paddingBottom) || 0, izq: parseFloat(s.paddingLeft) || 0 };
  }
  addEventListener('resize', medir); medir();
  let salido = false;
  function paso() {
    const t = ahora(); mandoPaso(t);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    M.pinta(ctx, W, H, E, t);
    if (E.tEntra != null && t - E.tEntra >= M.DUR.entra && !salido) { salido = true; entra(); }
  }
  addEventListener('pageshow', e => { if (e.persisted) { salido = false; E.tEntra = null; E.tVuelta = ahora(); } });
  window.__ds = { estado: () => ({ listo, sel: E.sel, ids: E.items.map(i => i.id), nombres: E.items.map(i => i.nombre) }), E };
  carga(q.get('juego')).then(() => { if (q.has('juego')) { E.tVuelta = ahora(); suena('vuelta'); } });
  (function bucle() { paso(); requestAnimationFrame(bucle); })();
  try { cv.focus({ preventScroll: true }); } catch (e) {}
})();
