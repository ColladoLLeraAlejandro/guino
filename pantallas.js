// Guiño: las dos pantallas que van encima del menú, hechas con sus colores, su letra y sus aros:
//   - la pregunta del nombre (la primera vez, o «Cambiar» desde los ajustes);
//   - los ajustes (nombre, sonido, encendido, mando y «empezar de cero en este dispositivo», con su confirmación).
// Van con dedo, teclado y mando. index.html les pasa el mando ya leído con GuinoPantallas.mando({ dx, dy, ok, atras }) y
// les da los sonidos del menú (suena). No guardan nada: avisan con alAcabar / alCambiar / alOlvidar y lo guarda index.html.
(function (global) {
  'use strict';
  const COL = { turq: '#2ec4b6', turqClaro: '#8be8dc', turqOsc: '#1e9f93', crema: '#f6ecd9', tinta: '#06302c', rojo: '#e2725b' };
  const FUENTE = 'ui-rounded, "SF Pro Rounded", "Arial Rounded MT Bold", "Nunito", system-ui, sans-serif';
  const doc = global.document;
  // Lo que tiene además de los juegos y si se ve (extras en juegos.js; sin juegos.js, todo).
  const hay = id => !global.GuinoJuegos || !global.GuinoJuegos.hay || global.GuinoJuegos.hay(id);
  const ARO = `<svg class="pg-aros" viewBox="0 0 120 56" aria-hidden="true"><circle cx="31" cy="28" r="22"/><circle cx="89" cy="28" r="22"/></svg>`;

  // ---------- el aspecto ----------
  const css = `
  #pg { position: fixed; inset: 0; z-index: 5; display: flex; align-items: center; justify-content: center; overflow-y: auto;
    padding: max(16px, env(safe-area-inset-top)) max(16px, env(safe-area-inset-right)) max(16px, env(safe-area-inset-bottom)) max(16px, env(safe-area-inset-left));
    box-sizing: border-box; background: radial-gradient(ellipse at 50% 30%, rgba(16,52,62,.78), rgba(3,10,13,.9)); -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px);
    font-family: ${FUENTE}; color: ${COL.crema}; touch-action: pan-y; -webkit-user-select: none; user-select: none; animation: pg-entra .32s ease-out; }
  @keyframes pg-entra { from { opacity: 0; transform: scale(1.02); } }
  #pg * { box-sizing: border-box; }
  .pg-caja { width: min(620px, 100%); margin: auto; padding: clamp(18px, 4vmin, 38px); border-radius: 30px; text-align: center;
    background: linear-gradient(180deg, rgba(20,62,72,.92), rgba(9,32,40,.94)); border: 2px solid rgba(46,196,182,.32);
    box-shadow: 0 24px 60px rgba(0,0,0,.45), inset 0 1px 0 rgba(139,232,220,.12); }
  .pg-caja.pg-ancha { width: min(780px, 100%); }
  .pg-aros { width: clamp(64px, 12vmin, 96px); height: auto; fill: none; stroke: ${COL.turq}; stroke-width: 9; display: block; margin: 0 auto 6px;
    filter: drop-shadow(0 0 10px rgba(139,232,220,.35)); }
  .pg-titulo { font-weight: 800; font-size: clamp(24px, 5vmin, 40px); margin: 6px 0 4px; letter-spacing: .01em; text-shadow: 0 2px 10px rgba(3,12,16,.5); }
  .pg-sub { font-weight: 600; font-size: clamp(14px, 2.6vmin, 19px); opacity: .72; margin: 0 0 18px; }
  .pg-nombre { width: 100%; font: 700 clamp(22px, 4.6vmin, 34px) ${FUENTE}; color: ${COL.crema}; text-align: center; padding: .42em .8em; border-radius: 999px;
    background: rgba(246,236,217,.07); border: 3px solid rgba(46,196,182,.45); outline: none; -webkit-user-select: text; user-select: text; caret-color: ${COL.turq}; }
  .pg-nombre::placeholder { color: rgba(246,236,217,.32); }
  .pg-nombre:focus { border-color: ${COL.turq}; box-shadow: 0 0 0 5px rgba(46,196,182,.18); }
  .pg-botones { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; margin-top: 20px; }
  .pg-b { font: 700 clamp(16px, 2.8vmin, 21px) ${FUENTE}; color: ${COL.crema}; background: rgba(246,236,217,.06); border: 2px solid rgba(246,236,217,.28);
    border-radius: 999px; padding: .62em 1.3em; cursor: pointer; transition: transform .12s, background .12s, box-shadow .12s; -webkit-tap-highlight-color: transparent; }
  .pg-b:active { transform: scale(.96); }
  .pg-b.pg-si { background: ${COL.turq}; border-color: ${COL.turq}; color: ${COL.tinta}; box-shadow: 0 6px 18px rgba(46,196,182,.28); }
  .pg-b.pg-ojo { border-color: rgba(226,114,91,.7); color: #ffd9cf; }
  .pg-b.pg-ojo.pg-si { background: ${COL.rojo}; border-color: ${COL.rojo}; color: #2a0d06; box-shadow: 0 6px 18px rgba(226,114,91,.3); }
  #pg .pg-foco { outline: none; box-shadow: 0 0 0 4px ${COL.turqClaro}, 0 0 22px rgba(139,232,220,.55) !important; transform: scale(1.04); }
  #pg :focus-visible { outline: none; box-shadow: 0 0 0 4px ${COL.turqClaro}; }
  .pg-filas { display: flex; flex-direction: column; gap: 14px; text-align: left; margin: 6px 0 4px; }
  .pg-fila { display: flex; align-items: center; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; padding: 12px 14px; border-radius: 20px; background: rgba(3,12,16,.22); }
  .pg-et { font-weight: 700; font-size: clamp(15px, 2.6vmin, 19px); opacity: .85; }
  .pg-valor { font-weight: 800; font-size: clamp(17px, 3vmin, 22px); margin-right: 6px; }
  .pg-grupo { display: flex; gap: 8px; flex-wrap: wrap; }
  .pg-grupo .pg-b, .pg-fila > div > .pg-b { padding: .48em 1em; font-size: clamp(14px, 2.4vmin, 18px); }
  .pg-pie { font-weight: 600; font-size: clamp(12px, 2vmin, 15px); opacity: .5; margin-top: 16px; }
  .pg-teclas { display: none; margin-top: 16px; gap: 6px; flex-direction: column; align-items: center; }
  #pg.pg-mando .pg-teclas { display: flex; }
  .pg-hilera { display: flex; gap: 6px; justify-content: center; }
  .pg-tecla { font: 700 clamp(14px, 2.6vmin, 20px) ${FUENTE}; color: ${COL.crema}; min-width: 2.1em; height: 2.1em; border-radius: 12px; border: 0;
    background: rgba(246,236,217,.09); cursor: pointer; padding: 0 .5em; }
  .pg-tecla.pg-ancha { min-width: 5em; }
  @media (max-height: 460px) { .pg-sub { margin-bottom: 10px; } .pg-aros { display: none; } .pg-botones { margin-top: 12px; } .pg-filas { gap: 8px; } .pg-fila { padding: 8px 12px; } }
  #pg-abre { position: fixed; z-index: 3; right: max(14px, env(safe-area-inset-right)); bottom: max(12px, env(safe-area-inset-bottom)); display: none;
    align-items: center; gap: 8px; padding: 9px 14px 9px 11px; border-radius: 999px; border: 2px solid rgba(46,196,182,.32); background: rgba(3,12,16,.28);
    color: rgba(246,236,217,.7); font: 700 14px ${FUENTE}; cursor: pointer; -webkit-tap-highlight-color: transparent; transition: opacity .3s; }
  #pg-abre svg { width: 20px; height: 20px; fill: none; stroke: ${COL.turq}; stroke-width: 2.4; stroke-linecap: round; }
  #pg-abre.pg-ve { display: flex; }
  #pg-abre .pg-tecla-mando { display: none; opacity: .7; font-size: 12px; border: 1.5px solid rgba(246,236,217,.4); border-radius: 6px; padding: 0 5px; }
  #pg-abre.pg-mando .pg-tecla-mando { display: inline; }
  .pg-mando-de { display: flex; flex-direction: column; align-items: flex-end; gap: 8px; }
  .pg-tenue { opacity: .6; font-weight: 700; font-size: clamp(14px, 2.4vmin, 18px); }
  .pg-luces { display: flex; flex-wrap: wrap; gap: 5px; justify-content: flex-end; }
  .pg-luz { font: 800 clamp(12px, 2vmin, 15px) ${FUENTE}; min-width: 2.2em; padding: .3em .5em; border-radius: 9px; text-align: center;
    background: rgba(246,236,217,.08); border: 1.5px solid rgba(246,236,217,.22); color: rgba(246,236,217,.75); transition: background .08s; }
  .pg-luz.pg-on { background: ${COL.turq}; border-color: ${COL.turqClaro}; color: ${COL.tinta}; box-shadow: 0 0 12px rgba(139,232,220,.6); }
  .pg-pide { font-weight: 800; font-size: clamp(26px, 6vmin, 46px); color: ${COL.turqClaro}; margin: 10px 0 4px; }
  .pg-cuenta { font-weight: 700; font-size: clamp(13px, 2.2vmin, 16px); opacity: .6; }
  `;
  let estilo = null;
  function ponEstilo() { if (estilo) return; estilo = doc.createElement('style'); estilo.textContent = css; doc.head.appendChild(estilo); }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- la pantalla abierta ----------
  let capa = null, ops = null, atras = null, enMando = false;
  doc.addEventListener('keydown', e => teclado(e));
  const dedo = () => !!(global.matchMedia && global.matchMedia('(pointer: coarse)').matches);
  const abierta = () => !!capa;
  function abre(html, o) {
    ponEstilo(); cierra();
    capa = doc.createElement('div'); capa.id = 'pg'; capa.setAttribute('role', 'dialog'); capa.setAttribute('aria-modal', 'true');
    if (enMando) capa.classList.add('pg-mando');
    capa.dataset.pantalla = o.cual || ''; capa.innerHTML = `<div class="pg-caja${o.cual === 'ajustes' || o.ancha ? ' pg-ancha' : ''}">${html}</div>`; doc.body.appendChild(capa);
    ops = o; atras = o.atras || null; if (o.sujeta) suelta = sujeta(o.sujeta);
    capa.addEventListener('pointerdown', () => { if (enMando) { enMando = false; capa.classList.remove('pg-mando'); quitaFoco(); } }, true);
    return capa;
  }
  // El «atrás» de la tableta, mientras se calibra un mando: algunos lo mandan con Select o con el de volver, y sacaba de Guiño. No se distingue del dedo, así que
  // no saca nunca y se avisa (`alIntentar`). Con CloseWatcher si el navegador lo tiene; si no, con una entrada de más en el historial.
  let suelta = null;
  function sujeta(alIntentar) {
    let viva = true, vela = null; const CW = global.CloseWatcher;
    if (CW) { const pon = () => { try { vela = new CW(); vela.onclose = () => { vela = null; if (viva) { alIntentar(); pon(); } }; } catch (e) { vela = null; } }; pon(); }
    const marca = { guinoSujeta: 1 }, empuja = () => { try { history.pushState(marca, ''); } catch (e) {} }, vuelto = () => { if (viva) { alIntentar(); empuja(); } };
    empuja(); global.addEventListener('popstate', vuelto);
    return () => { viva = false; global.removeEventListener('popstate', vuelto); if (vela) { vela.onclose = null; vela.destroy(); } if (history.state && history.state.guinoSujeta) history.back(); };
  }
  function cierra() { if (!capa) return; if (suelta) { const s = suelta; suelta = null; s(); } capa.remove(); capa = null; ops = null; atras = null; }
  const suena = (n, d) => { try { ops && ops.suena && ops.suena(n, d); } catch (e) {} };

  // ---------- el foco del mando ----------
  const enfocables = () => capa ? [...capa.querySelectorAll('button, input')].filter(e => e.offsetParent !== null) : [];
  const enfocado = () => capa && capa.querySelector('.pg-foco');
  function quitaFoco() { const f = enfocado(); if (f) f.classList.remove('pg-foco'); }
  function enfoca(el, callado) {
    if (!el) return; quitaFoco(); el.classList.add('pg-foco');
    try { el.focus({ preventScroll: true }); } catch (e) {}
    try { el.scrollIntoView({ block: 'nearest' }); } catch (e) {}
    if (!callado) suena('mueve', { i: enfocables().indexOf(el) });
  }
  function hacia(dx, dy) {
    const act = enfocado() || (doc.activeElement && capa.contains(doc.activeElement) ? doc.activeElement : null);
    const todos = enfocables(); if (!todos.length) return;
    if (!act) { enfoca(todos.find(e => e.dataset.primero) || todos[0]); return; }
    const r = act.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    let mejor = null, md = Infinity;
    for (const e of todos) {
      if (e === act) continue;
      const q = e.getBoundingClientRect(), ex = q.left + q.width / 2, ey = q.top + q.height / 2, vx = ex - cx, vy = ey - cy;
      const delante = dx ? Math.sign(vx) === dx && Math.abs(vx) > 4 : Math.sign(vy) === dy && Math.abs(vy) > 4;
      if (!delante) continue;
      const d = dx ? Math.abs(vx) + Math.abs(vy) * 2.5 : Math.abs(vy) + Math.abs(vx) * .6;
      if (d < md) { md = d; mejor = e; }
    }
    if (mejor) enfoca(mejor); else suena('tope');
  }
  /** El mando, ya leído por index.html: flancos de cruceta (dx, dy), A (ok) y B (atras). */
  function mando({ dx = 0, dy = 0, ok = false, atras: b = false }) {
    if (!capa || (ops && ops.sinMando)) return;   // (sinMando: la pantalla lee el mando ella sola, p. ej. «Cambiar botones»)
    if (!enMando) {
      enMando = true; capa.classList.add('pg-mando');
      const t = capa.querySelector('.pg-tecla'); if (t && !enfocado()) { enfoca(t, true); return; }   // el nombre: a las letras
    }
    if (dx || dy) { hacia(dx, dy); return; }
    if (ok) { const f = enfocado(); if (f) { if (f.tagName === 'INPUT') hacia(0, 1); else f.click(); } else hacia(0, 0); return; }
    if (b && atras) atras();
  }
  function teclado(e) {
    if (!capa) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); if (atras) atras(); return; }
    const flecha = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (flecha && !(e.target.tagName === 'INPUT' && flecha[0])) { e.preventDefault(); hacia(...flecha); }
  }

  // ---------- el nombre ----------
  // o: { nombre, desdeAjustes, alAcabar(nombre | null): null es «saltar» / «volver», suena }
  const HILERAS = ['QWERTYUIOP', 'ASDFGHJKLÑ', 'ZXCVBNM'];
  function nombre(o) {
    const MAX = (global.GuinoPerfil && global.GuinoPerfil.MAX) || 18;
    const teclas = HILERAS.map((h, i) => `<div class="pg-hilera">${[...h].map(l => `<button class="pg-tecla" data-l="${l}">${l}</button>`).join('')}${
      i === 2 ? '<button class="pg-tecla" data-l="´" aria-label="Tilde">´</button><button class="pg-tecla" data-l="borra" aria-label="Borrar">⌫</button>' : ''}</div>`).join('')
      + '<div class="pg-hilera"><button class="pg-tecla pg-ancha" data-l=" ">espacio</button><button class="pg-tecla pg-ancha" data-l="listo">listo</button></div>';
    const c = abre(`${ARO}
      <div class="pg-titulo">${o.desdeAjustes ? '¿Cómo te llamo?' : '¡Hola! ¿Cómo te llamas?'}</div>
      <p class="pg-sub">Así te saludo cada vez que me enciendes.</p>
      <input class="pg-nombre" type="text" maxlength="${MAX}" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done"
        placeholder="Tu nombre" aria-label="Tu nombre" value="${esc(o.nombre || '')}">
      <div class="pg-teclas">${teclas}</div>
      <div class="pg-botones">
        <button class="pg-b pg-si" data-que="listo" data-primero="1">Listo</button>
        <button class="pg-b" data-que="saltar">${o.desdeAjustes ? 'Volver' : 'Saltar'}</button>
      </div>
      <div class="pg-pie">${o.desdeAjustes ? 'Déjalo vacío para que salude sin nombre.' : 'Si lo saltas, te saludo sin nombre. Se puede cambiar en Ajustes.'}</div>`,
      { cual: 'nombre', suena: o.suena, atras: () => fin(null) });
    const inp = c.querySelector('.pg-nombre');
    let hecho = false;
    function fin(v) { if (hecho) return; hecho = true; cierra(); o.alAcabar(v); }
    const listo = () => fin(inp.value);
    c.querySelector('[data-que="listo"]').addEventListener('click', listo);
    c.querySelector('[data-que="saltar"]').addEventListener('click', () => fin(null));
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); listo(); } });
    const VOC = { A: 'Á', E: 'É', I: 'Í', O: 'Ó', U: 'Ú', a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' };
    c.querySelector('.pg-teclas').addEventListener('click', e => {
      const l = e.target.closest('[data-l]'); if (!l) return; const k = l.dataset.l, v = inp.value;
      if (k === 'listo') { listo(); return; }
      if (k === 'borra') inp.value = v.slice(0, -1);
      else if (k === '´') { const u = v.slice(-1); if (VOC[u]) inp.value = v.slice(0, -1) + VOC[u]; else { suena('no'); return; } }
      else if (v.length < MAX) { const may = !v || v.endsWith(' '); inp.value = v + (may ? k : k.toLowerCase()); }
      else { suena('no'); return; }
      suena('mueve', { i: 0 });
    });
    // con teclado o dedo, el campo listo para escribir; con mando, el foco en la primera letra
    if (enMando) enfoca(c.querySelector('.pg-tecla'), true);
    else if (!dedo()) try { inp.focus({ preventScroll: true }); inp.setSelectionRange(inp.value.length, inp.value.length); } catch (e) {}
    return c;
  }

  // ---------- los ajustes ----------
  // o: { perfil, alCambiar(ajustes), alNombre(), alOlvidar(), alCerrar(), suena }
  const OPC = {
    sonido: [['alto', 'Alto'], ['bajo', 'Bajo'], ['no', 'Sin sonido']],
    encendido: [['sorpresas', 'Con sorpresas'], ['tranquilo', 'Siempre Despierta'], ['no', 'Directo al menú']],
  };
  function ajustes(o) {
    const p = typeof o.perfil === 'function' ? o.perfil() : o.perfil, grupo = k => `<div class="pg-grupo" role="radiogroup">${OPC[k].map(([v, t]) =>
      `<button class="pg-b${p.ajustes[k] === v ? ' pg-si' : ''}" role="radio" aria-checked="${p.ajustes[k] === v}" data-ajuste="${k}" data-valor="${v}">${t}</button>`).join('')}</div>`;
    const c = abre(`
      <div class="pg-titulo">Ajustes</div>
      <p class="pg-sub">Se guardan en este dispositivo.</p>
      <div class="pg-filas">
        <div class="pg-fila"><span class="pg-et">Tu nombre</span><div><span class="pg-valor">${p.nombre ? esc(p.nombre) : '<span style="opacity:.5">sin nombre</span>'}</span><button class="pg-b" data-que="nombre">Cambiar</button></div></div>
        <div class="pg-fila"><span class="pg-et">Sonido</span>${grupo('sonido')}</div>
        ${hay('alEncender') ? `<div class="pg-fila"><span class="pg-et">Al encender</span>${grupo('encendido')}</div>` : ''}
        ${global.GuinoMando ? '<div class="pg-fila" data-fila="mando"></div>' : ''}
        ${EXTRAS.map(x => `<div class="pg-fila"><span class="pg-et">${esc(x.et)}</span><div><button class="pg-b" data-extra="${esc(x.id)}">${esc(x.boton)}</button></div></div>`).join('')}
      </div>
      <div class="pg-botones">
        <button class="pg-b pg-si" data-que="volver" data-primero="1">Volver al menú</button>
        <button class="pg-b pg-ojo" data-que="cero">Empezar de cero en este dispositivo</button>
      </div>
      <div class="pg-pie">Con mando: la cruceta para moverse, A para elegir y B para volver.</div>`,
      { cual: 'ajustes', suena: o.suena, atras: () => { cierra(); o.alCerrar(); } });
    c.querySelector('[data-que="volver"]').addEventListener('click', () => { cierra(); o.alCerrar(); });
    c.querySelector('[data-que="nombre"]').addEventListener('click', () => o.alNombre());
    c.querySelector('[data-que="cero"]').addEventListener('click', () => confirma(o));
    c.querySelectorAll('[data-extra]').forEach(b => b.addEventListener('click', () => { const x = EXTRAS.find(e => e.id === b.dataset.extra); if (x) x.abre(() => ajustes(o), o.suena); }));
    c.querySelectorAll('[data-ajuste]').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.ajuste, v = b.dataset.valor;
      c.querySelectorAll(`[data-ajuste="${k}"]`).forEach(x => { const si = x === b; x.classList.toggle('pg-si', si); x.setAttribute('aria-checked', si); });
      o.alCambiar({ [k]: v });
    }));
    const filaM = c.querySelector('[data-fila="mando"]'); if (filaM) vigilaMando(c, filaM, o);
    if (enMando) enfoca(c.querySelector('[data-primero]'), true);
    else if (!dedo()) try { c.querySelector('[data-primero]').focus({ preventScroll: true }); } catch (e) {}   // teclado: Intro, Tab y flechas
    return c;
  }
  function confirma(o) {
    const c = abre(`${ARO}
      <div class="pg-titulo">¿Empezar de cero?</div>
      <p class="pg-sub" style="opacity:.85">Guiño olvidará en este dispositivo tu nombre, los ajustes${hay('cartas') ? ', qué juegos has abierto y qué cartas has leído' : ' y qué juegos has abierto'},
        y se encenderá como la primera vez.<br><b>Las partidas de los juegos no se borran.</b></p>
      <div class="pg-botones">
        <button class="pg-b pg-si" data-que="no" data-primero="1">No, volver</button>
        <button class="pg-b pg-ojo" data-que="si">Sí, empezar de cero</button>
      </div>`, { cual: 'confirma', suena: o.suena, atras: () => ajustes(o) });
    c.querySelector('[data-que="no"]').addEventListener('click', () => ajustes(o));
    c.querySelector('[data-que="si"]').addEventListener('click', () => { cierra(); o.alOlvidar(); });
    // el foco empieza en «No» (también con teclado: Intro no borra nada sin querer)
    enfoca(c.querySelector('[data-que="no"]'), true); if (!enMando) quitaFoco();
    try { c.querySelector('[data-que="no"]').focus({ preventScroll: true }); } catch (e) {}
    return c;
  }

  // ---------- el mando: probarlo y cambiar sus botones (las reglas y lo guardado, en mando.js) ----------
  // La fila de Ajustes mira el mando en cada cuadro: sin mando, pide que se pulse algo (el navegador no lo enseña antes);
  // con mando, su nombre, las catorce piezas que se encienden al pulsar (ya con la colocación guardada) y los dos botones.
  const LUCES = { a: 'A', b: 'B', x: 'X', y: 'Y', start: 'Start', select: 'Select', arriba: '↑', abajo: '↓', izq: '←', der: '→', l: 'L', r: 'R', l2: 'L2', r2: 'R2' };
  function vigilaMando(c, fila, o) {
    const MD = global.GuinoMando;
    function pinta() {
      const pad = MD.mandos()[0] || null, clave = pad ? pad.id + '|' + MD.tiene(pad) : '-';
      if (fila.dataset.clave !== clave) {
        const f = fila.querySelector('.pg-foco'), que = f && f.dataset.que;
        fila.dataset.clave = clave;
        fila.innerHTML = '<span class="pg-et">Mando</span>' + (!pad ? '<span class="pg-tenue" data-mando="sin">Pulsa un botón del mando</span>'
          : `<div class="pg-mando-de"><span class="pg-valor" data-mando="nombre">${esc(MD.nombreCorto(pad.id))}</span>
            <div class="pg-luces" aria-label="Lo que pulsas se enciende">${MD.PIEZAS.map(([k]) => `<span class="pg-luz" data-luz="${k}">${LUCES[k]}</span>`).join('')}</div>
            <div class="pg-grupo"><button class="pg-b" data-que="cambia">Cambiar botones</button>${MD.tiene(pad) ? '<button class="pg-b" data-que="como">Como venía</button>' : ''}</div></div>`);
        if (que) enfoca(fila.querySelector(`[data-que="${que}"]`) || fila.querySelector('[data-que="cambia"]'), true);
      }
      if (pad) { const on = MD.pulsadas(MD.arregla(pad)); fila.querySelectorAll('[data-luz]').forEach(l => l.classList.toggle('pg-on', !!on[l.dataset.luz])); }
    }
    fila.addEventListener('click', e => {
      const b = e.target.closest('[data-que]'), pad = MD.mandos()[0]; if (!b || !pad) return;
      if (b.dataset.que === 'cambia') cambiaBotones(o, pad.id);
      else if (b.dataset.que === 'como') { MD.guarda(MD.quita(MD.carga(), pad.id)); suena('mueve', { i: 0 }); pinta(); }
    });
    (function bucle() { if (capa !== c) return; pinta(); global.requestAnimationFrame(bucle); })();
  }
  // «Cambiar botones»: pide una a una las catorce piezas; cada una, con lo que se pulse en el mando (botón o eje). «Saltar» la deja
  // como venía. Escape o «Cancelar» salen sin guardar (el mando aquí no maneja la pantalla, para no quedarse encerrado).
  function cambiaBotones(o, id) {
    const MD = global.GuinoMando, col = {}; let paso = 0;
    const busca = () => MD.foto(MD.mandos().find(p => p.id === id) || null);
    const c = abre(`${ARO}
      <div class="pg-titulo">Cambiar botones</div>
      <p class="pg-sub">${esc(MD.nombreCorto(id))}</p>
      <div class="pg-pide" aria-live="polite" data-mando="pide"></div>
      <div class="pg-cuenta" data-mando="cuenta"></div>
      <div class="pg-botones">
        <button class="pg-b" data-que="saltar">Saltar</button>
        <button class="pg-b pg-ojo" data-que="cancelar">Cancelar</button>
      </div>
      <div class="pg-pie" data-mando="salir" style="opacity:.85">Pulsa en el mando lo que se pide: ningún botón te saca de aquí. Para salir sin guardar, toca «Cancelar».</div>`,
      { cual: 'mando', suena: o.suena, sinMando: true, sujeta: () => avisa(), atras: () => setTimeout(() => { if (capa !== c) return; if (tocado != null && performance.now() - tocado < 3000) avisa(); else ajustes(o); }, 90) });
    // Escape puede venir del propio mando: si se acaba de tocar, no saca
    let huella = '', tocado = null; const avisa = () => { const p = c.querySelector('[data-mando="salir"]'); p.textContent = 'Eso era «atrás», del mando o de la tableta. Aquí no saca: para salir, toca «Cancelar».'; p.style.opacity = 1; };
    const pide = c.querySelector('[data-mando="pide"]'), cuenta = c.querySelector('[data-mando="cuenta"]');
    function muestra() {
      const [k, nom] = MD.PIEZAS[paso];
      pide.textContent = 'Pulsa ' + (['arriba', 'abajo', 'izq', 'der'].includes(k) ? nom.toLowerCase() + ' en la cruceta' : nom)
        + (MD.ARRIBA.includes(k) ? ' (si tu mando no lo tiene, «Saltar»)' : '');
      pide.dataset.pieza = k; cuenta.textContent = `${paso + 1} de ${MD.PIEZAS.length}`;
    }
    function avanza() {
      if (++paso < MD.PIEZAS.length) { muestra(); return; }
      if (Object.keys(col).length) MD.guarda(MD.pon(MD.carga(), id, col));
      suena('abre'); ajustes(o);
    }
    c.querySelector('[data-que="saltar"]').addEventListener('click', () => { suena('mueve', { i: paso }); avanza(); });
    c.querySelector('[data-que="cancelar"]').addEventListener('click', () => ajustes(o));
    muestra();
    const base = busca(); let antes = base;   // lo que ya esté pulsado al abrir (la A con que se ha entrado) no cuenta
    const gatillos = new Set();               // ejes que ya son un gatillo: al soltarlo vuelven a moverse y no son otra pulsación
    (function bucle() {
      if (capa !== c) return;
      const h = MD.mandos().map(p => [...p.buttons].map(q => +(q.pressed || q.value > .5)).join('') + p.axes.map(v => Math.round(v * 2)).join()).join('|'); if (huella && h !== huella) tocado = performance.now(); huella = h;
      const ahora = busca(); let x = ahora && MD.nuevaPulsacion(antes, ahora, base); if (ahora) antes = ahora;
      if (x && x.e != null && gatillos.has(x.e)) x = null;
      // un gatillo que llega como eje va de su reposo (−1 o 0) al otro lado: se guarda el lado, no el valor del momento
      if (x && x.e != null && ['l2', 'r2'].includes(MD.PIEZAS[paso][0])) {
        const r = base && typeof base.axes[x.e] === 'number' ? base.axes[x.e] : 0;
        x = { e: x.e, v: Math.sign(x.v - r) || 1 }; gatillos.add(x.e);
      }
      if (x) {
        if (Object.values(col).some(y => JSON.stringify(y) === JSON.stringify(x))) suena('no');   // ya hace otra cosa
        else { col[MD.PIEZAS[paso][0]] = x; suena('mueve', { i: paso }); avanza(); }
      }
      global.requestAnimationFrame(bucle);
    })();
    return c;
  }

  // ---------- filas de más en los ajustes, que ponen otros archivos (copia.js, …) ----------
  // extra({ id, et: 'Copia de seguridad', boton: 'Abrir', abre(vuelve, suena) }): la fila sale en Ajustes; al pulsar, abre(vuelve, suena) abre su
  // pantalla con GuinoPantallas.abre(html, { cual, suena, atras: vuelve }) y vuelve() regresa a los ajustes. Llega también suena (los sonidos del menú).
  const EXTRAS = [];
  function extra(x) { const i = EXTRAS.findIndex(e => e.id === x.id); if (i >= 0) EXTRAS[i] = x; else EXTRAS.push(x); }

  // ---------- el botón que abre los ajustes desde el menú ----------
  let boton = null;
  function botonAjustes(alPulsar) {
    ponEstilo();
    boton = doc.createElement('button'); boton.id = 'pg-abre'; boton.type = 'button'; boton.setAttribute('aria-label', 'Ajustes');
    boton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.3"/><circle cx="9" cy="17" r="2.3"/></svg><span>Ajustes</span><span class="pg-tecla-mando">Select</span>';
    boton.addEventListener('click', e => { e.stopPropagation(); alPulsar(); });
    boton.addEventListener('pointerdown', e => e.stopPropagation());
    doc.body.appendChild(boton);
    return { ve(si, mando) { boton.classList.toggle('pg-ve', !!si); boton.classList.toggle('pg-mando', !!mando); } };
  }

  global.GuinoPantallas = { abierta, nombre, ajustes, mando, cierra, botonAjustes, enMando: () => enMando,
    // para las pantallas de otros archivos: abrir y cerrar con el mismo aspecto, el foco del mando, y su fila en Ajustes
    abre, enfoca, quitaFoco, esc, ARO, COL, FUENTE, extra };
})(typeof window !== 'undefined' ? window : globalThis);
