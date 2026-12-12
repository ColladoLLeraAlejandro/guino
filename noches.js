// Guiño, «Buenas noches»: un minuto cada noche. Una constelación que se une de un solo trazo, sin repetir línea; al cerrarla,
// su nombre y una frase absurda para dormir, y se queda en «tu cielo». Las constelaciones y las frases, en noches-datos.js.
//
//   GuinoNoches.boton(alPulsar)   la luna del menú (solo de noche); devuelve { ve(si, mando, pendiente) }
//   GuinoNoches.abre(o)           abre la pantalla. o: { momento(), fechas, nieve, audio(), guardar, forzada, cielo, alCerrar() }
//   GuinoNoches.abierta()         ¿está abierta?
//   GuinoNoches.mando(f)          el mando ya leído por index.html: { dx, dy, ok, atras } (solo flancos)
//   GuinoNoches.pendiente(mo, fechas)  ¿queda por hacer la de esta noche?
// La parte sin pantalla (qué noche toca, el camino de cada figura, la luna, las mantas) se prueba en pruebas/noches.test.mjs.
// En la dirección, para probar: ?noche=<id> (esa constelación, sin dejar huella), ?cielo=todas (el cielo lleno), ?noches (abre
// la pantalla nada más llegar al menú). Con ?prueba no se guarda nada.
(function (global) {
  'use strict';
  const D = global.GuinoNochesDatos, TAU = Math.PI * 2, CLAVE = 'guino.noches';
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, p) => a + (b - a) * p;
  const tramo = (t, a, b) => clamp((t - a) / (b - a));
  const eOut = p => 1 - Math.pow(1 - p, 3);
  const eIO = p => (p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

  // =====================================================================
  // Sin pantalla: las figuras, la noche que toca, la luna y las mantas
  // =====================================================================
  function figura(c) {
    const letras = {}, pts = [];
    for (const tok of c.estrellas.trim().split(/\s+/)) {
      const m = /^([A-Za-z])(-?[\d.]+),(-?[\d.]+)$/.exec(tok); if (!m) throw new Error(`${c.id}: estrella mal escrita «${tok}»`);
      if (m[1] in letras) throw new Error(`${c.id}: la letra ${m[1]} está dos veces`);
      letras[m[1]] = pts.length; pts.push({ x: +m[2], y: +m[3], l: m[1] });
    }
    const lineas = c.lineas.trim().split(/\s+/).map(par => {
      if (par.length !== 2 || !(par[0] in letras) || !(par[1] in letras)) throw new Error(`${c.id}: línea mal escrita «${par}»`);
      return [letras[par[0]], letras[par[1]]];
    });
    return { ...c, pts, lineas };
  }
  const FIGURAS = D.constelaciones.map(figura), SENALADAS = D.senaladas.map(figura);
  const porId = id => FIGURAS.find(f => f.id === id) || SENALADAS.find(f => f.id === id) || null;

  const grados = f => { const g = f.pts.map(() => 0); for (const [a, b] of f.lineas) { g[a]++; g[b]++; } return g; };
  const impares = f => grados(f).map((g, i) => (g % 2 ? i : -1)).filter(i => i >= 0);
  // Por dónde conviene empezar: si hay dos estrellas con un número impar de líneas, por una de ellas; si no, por cualquiera.
  const salidas = f => { const im = impares(f); return im.length ? im : f.pts.map((_, i) => i); };
  // Un camino que pasa por todas las líneas una vez (o null si no lo hay). Lo usan la prueba y los bots.
  function camino(f, desde) {
    const ady = f.pts.map(() => []); f.lineas.forEach(([a, b], i) => { ady[a].push([b, i]); ady[b].push([a, i]); });
    const usada = f.lineas.map(() => false), pila = [desde ?? salidas(f)[0]], ruta = [];
    while (pila.length) {
      const v = pila[pila.length - 1], sig = ady[v].find(([, i]) => !usada[i]);
      if (sig) { usada[sig[1]] = true; pila.push(sig[0]); } else ruta.push(pila.pop());
    }
    return ruta.length === f.lineas.length + 1 ? ruta.reverse() : null;
  }

  const dos = n => String(n).padStart(2, '0');
  // La noche va de las 6 de la tarde a las 6 de la mañana: a las 2 de la madrugada aún es la noche de ayer.
  function laNoche(mo) {
    const f = new Date(mo.a, mo.m - 1, mo.d, 12); if (mo.h < 6) f.setDate(f.getDate() - 1);
    return { clave: `${f.getFullYear()}-${dos(f.getMonth() + 1)}-${dos(f.getDate())}`, dm: `${dos(f.getDate())}-${dos(f.getMonth() + 1)}`, fecha: f };
  }
  const deNoche = h => h >= 20 || h < 6;
  function senalada(n, fechas) {
    for (const e of SENALADAS) {
      if (e.fecha && e.fecha === n.dm) return e;
      if (e.fechaDe) { const f = (fechas || []).find(x => x.nombre === e.fechaDe); if (f && f.dia && f.dia === n.dm) return e; }
    }
    return null;
  }
  const nuevo = () => ({ v: 1, noches: [] });
  function lee(txt) { try { const r = JSON.parse(txt); if (r && r.v === 1 && Array.isArray(r.noches)) return r; } catch (e) {} return nuevo(); }
  // La de esta noche. Si ya está apuntada, esa. Si no, se apunta: la constelación de la fecha señalada, o la primera de la lista que
  // aún no está en tu cielo; y la primera frase que aún no ha salido. Cuando se acaban, vuelven a empezar.
  function hoy(rec, mo, fechas, forzada) {
    const n = laNoche(mo), ya = rec.noches.find(x => x.d === n.clave);
    if (ya && !forzada) return { rec, noche: ya };
    const esp = forzada ? (SENALADAS.find(f => f.id === forzada) || null) : senalada(n, fechas);
    const hechas = rec.noches.filter(x => x.hecha), normales = rec.noches.filter(x => x.f >= 0).length;
    let c, f = -1;
    if (esp) c = esp.id;
    else {
      const enCielo = new Set(hechas.map(x => x.c)), libre = FIGURAS.find(x => !enCielo.has(x.id));
      c = forzada && porId(forzada) ? forzada : libre ? libre.id : FIGURAS[normales % FIGURAS.length].id;
      const usadas = new Set(hechas.map(x => x.f)), fl = D.frases.findIndex((_, i) => !usadas.has(i));
      f = fl >= 0 ? fl : normales % D.frases.length;
    }
    const noche = { d: n.clave, c, f, hecha: false };
    if (forzada) return { rec, noche };
    return { rec: { ...rec, noches: [...rec.noches, noche] }, noche };
  }
  const hecha = (rec, clave) => ({ ...rec, noches: rec.noches.map(x => (x.d === clave ? { ...x, hecha: true } : x)) });
  const fraseDe = noche => (noche.f >= 0 ? D.frases[noche.f % D.frases.length] : (porId(noche.c) || {}).frase || '');
  // Tu cielo: cada constelación una vez, con la primera noche que se hizo.
  function cielo(rec) {
    const vistas = new Set(), out = [];
    for (const x of rec.noches) if (x.hecha && !vistas.has(x.c) && porId(x.c)) { vistas.add(x.c); out.push({ fig: porId(x.c), frase: fraseDe(x), d: x.d }); }
    return out;
  }
  // La fase de la luna (0 nueva, .5 llena), a partir de una luna nueva conocida (6-1-2000).
  const luna = fecha => { const dias = (fecha.getTime() - Date.UTC(2000, 0, 6, 18, 14)) / 864e5, p = 29.530588; return (((dias % p) + p) % p) / p; };
  // Las mantas de la cama: dos en noviembre, una más cada semana desde el 1 de diciembre (hasta 16), y una sola en verano.
  function mantas(fecha) {
    const m = fecha.getMonth() + 1, y = m >= 11 ? fecha.getFullYear() : fecha.getFullYear() - 1;
    if (m >= 4 && m <= 10) return 1;
    const sem = Math.floor((fecha - new Date(y, 11, 1)) / (7 * 864e5));
    return sem < 0 ? 2 : Math.min(16, 3 + sem);
  }
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const diaBonito = clave => { const [a, m, d] = clave.split('-').map(Number); return `${d} de ${MESES[m - 1]}`; };

  // ¿Queda por hacer la de esta noche? (para la estrellita junto a la luna del menú; se mira como mucho una vez por segundo)
  let enMemoria = null, pend = { t: -9, k: '', v: false };
  function pendiente(mo, fechas, guardar) {
    if (!deNoche(mo.h)) return false;
    const clave = laNoche(mo).clave, t = Date.now();
    if (pend.k === clave && t - pend.t < 1000) return pend.v;
    let r = enMemoria || nuevo(); if (guardar) try { r = lee(global.localStorage.getItem(CLAVE)); } catch (e) {}
    const ya = r.noches.find(x => x.d === clave); pend = { t, k: clave, v: !ya || !ya.hecha }; return pend.v;
  }

  const logica = { FIGURAS, SENALADAS, figura, porId, grados, impares, salidas, camino, laNoche, deNoche, senalada, nuevo, lee, hoy, hecha, fraseDe, cielo, luna, mantas, diaBonito };
  if (!global.document) { global.GuinoNoches = logica; return; }

  // =====================================================================
  // La pantalla
  // =====================================================================
  const doc = global.document, FUENTE = 'ui-rounded, "SF Pro Rounded", "Arial Rounded MT Bold", "Nunito", system-ui, sans-serif';
  const C = { turq: '#2ec4b6', turqClaro: '#8be8dc', crema: '#f6ecd9', tinta: '#06302c', rosa: '#f2a7c3' };
  const css = `
  #bn { position: fixed; inset: 0; z-index: 6; background: #0a1e26; font-family: ${FUENTE}; color: ${C.crema}; touch-action: none;
    -webkit-user-select: none; user-select: none; animation: bn-entra .5s ease-out; }
  @keyframes bn-entra { from { opacity: 0; } }
  #bn canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
  #bn .bn-b { position: absolute; font: 700 clamp(15px, 2.4vmin, 19px) ${FUENTE}; color: ${C.crema}; background: rgba(3,12,16,.32);
    border: 2px solid rgba(46,196,182,.36); border-radius: 999px; padding: .55em 1.15em; cursor: pointer; display: none; align-items: center; gap: .45em;
    -webkit-tap-highlight-color: transparent; transition: transform .12s, box-shadow .12s, opacity .4s; }
  #bn .bn-b.bn-ve { display: inline-flex; }
  #bn .bn-b:active { transform: scale(.96); }
  #bn .bn-b.bn-si { background: ${C.turq}; border-color: ${C.turq}; color: ${C.tinta}; box-shadow: 0 6px 18px rgba(46,196,182,.28); }
  #bn .bn-b.bn-foco { box-shadow: 0 0 0 4px ${C.turqClaro}, 0 0 22px rgba(139,232,220,.55); transform: scale(1.05); }
  #bn .bn-b:focus-visible { outline: none; box-shadow: 0 0 0 4px ${C.turqClaro}; }
  #bn .bn-volver { left: max(14px, env(safe-area-inset-left)); top: max(14px, env(safe-area-inset-top)); }
  #bn .bn-cielo { right: max(14px, env(safe-area-inset-right)); top: max(14px, env(safe-area-inset-top)); }
  #bn .bn-pie { position: absolute; left: 0; right: 0; display: flex; justify-content: center; gap: 12px; pointer-events: none; }
  #bn .bn-pie .bn-b { position: static; pointer-events: auto; }
  #bn .bn-tecla { display: none; font-size: .72em; opacity: .75; border: 1.5px solid currentColor; border-radius: 6px; padding: 0 5px; }
  #bn.bn-mando .bn-tecla { display: inline; }
  #bn-luna { position: fixed; z-index: 3; top: max(10px, env(safe-area-inset-top)); left: 50%; transform: translateX(-50%); display: none;
    align-items: center; gap: 6px; padding: 6px 12px 6px 8px; border: 0; background: transparent; cursor: pointer; -webkit-tap-highlight-color: transparent;
    color: rgba(246,236,217,.75); font: 700 13px ${FUENTE}; animation: bn-flota 6s ease-in-out infinite; }
  @media (orientation: portrait) { #bn-luna { left: auto; transform: none; right: max(12px, env(safe-area-inset-right)); } }
  #bn-luna.bn-ve { display: flex; }
  #bn-luna canvas { width: 58px; height: 58px; display: block; filter: drop-shadow(0 0 10px rgba(246,236,217,.35)); }
  #bn-luna .bn-chispa { position: absolute; left: 54px; top: 6px; width: 9px; height: 9px; border-radius: 50%; background: ${C.crema};
    box-shadow: 0 0 8px 3px rgba(139,232,220,.7); animation: bn-titila 1.6s ease-in-out infinite; display: none; }
  #bn-luna.bn-pend .bn-chispa { display: block; }
  #bn-luna .bn-tecla { display: none; font-size: 11px; border: 1.5px solid rgba(246,236,217,.4); border-radius: 6px; padding: 0 5px; }
  #bn-luna.bn-mando .bn-tecla { display: inline; }
  @keyframes bn-flota { 50% { margin-top: 4px; } }
  @keyframes bn-titila { 50% { opacity: .25; transform: scale(.6); } }
  `;
  let estilo = null;
  function ponEstilo() { if (estilo) return; estilo = doc.createElement('style'); estilo.textContent = css; doc.head.appendChild(estilo); }

  // ---------- la luna dibujada, con su fase ----------
  function pintaLuna(ctx, x, y, r, fase, alfa = 1) {
    ctx.save(); ctx.globalAlpha *= alfa;
    const g = ctx.createRadialGradient(x, y, r * .6, x, y, r * 3.2); g.addColorStop(0, 'rgba(246,236,217,.16)'); g.addColorStop(1, 'rgba(246,236,217,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r * 3.2, y - r * 3.2, r * 6.4, r * 6.4);
    ctx.fillStyle = 'rgba(246,236,217,.15)'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();   // la parte a oscuras, apenas
    // la parte iluminada: medio círculo y el borde de la sombra (una elipse)
    const crece = fase < .5, ilum = crece ? fase * 2 : (1 - fase) * 2, rx = r * Math.abs(Math.cos(Math.PI * ilum));
    ctx.fillStyle = '#fbf1dc'; ctx.beginPath();
    ctx.arc(x, y, r, -Math.PI / 2, Math.PI / 2, !crece);
    ctx.ellipse(x, y, rx, r, 0, Math.PI / 2, -Math.PI / 2, ilum > .5 ? !crece : crece);
    ctx.fill(); ctx.restore();
  }

  // ---------- la luna del menú ----------
  let lunaBoton = null;
  function boton(alPulsar) {
    ponEstilo();
    const b = doc.createElement('button'); b.id = 'bn-luna'; b.type = 'button'; b.setAttribute('aria-label', 'Buenas noches');
    b.innerHTML = '<canvas width="92" height="92"></canvas><span class="bn-chispa"></span><span class="bn-tecla">▲</span>';
    b.addEventListener('click', e => { e.stopPropagation(); alPulsar(); });
    b.addEventListener('pointerdown', e => e.stopPropagation());
    doc.body.appendChild(b); lunaBoton = b;
    let faseDibujada = -1;
    return { ve(si, mando, pend, fecha) {
      b.classList.toggle('bn-ve', !!si); if (!si) return;
      b.classList.toggle('bn-mando', !!mando); b.classList.toggle('bn-pend', !!pend);
      const f = Math.round(luna(fecha || new Date()) * 60) / 60;
      if (f !== faseDibujada) { faseDibujada = f; const c = b.querySelector('canvas').getContext('2d'); c.clearRect(0, 0, 92, 92); pintaLuna(c, 46, 46, 19, f); }
    } };
  }

  // ---------- la pantalla abierta ----------
  let S = null;   // el estado mientras está abierta
  const abierta = () => !!S;
  const ahora = () => performance.now() / 1000;

  function abre(o) {
    if (S) return; ponEstilo();
    const mo = o.momento(), n = laNoche(mo);
    let rec = nuevo(); if (o.guardar) try { rec = lee(global.localStorage.getItem(CLAVE)); } catch (e) {}
    if (!o.guardar && enMemoria) rec = enMemoria;   // con ?prueba: lo de esta visita, sin guardar
    if (o.cielo === 'todas') rec = { v: 1, noches: [...FIGURAS, ...SENALADAS].map((f, i) => ({ d: `2026-12-${dos(1 + (i % 28))}`, c: f.id, f: f.frase ? -1 : i, hecha: true })) };
    const h = hoy(rec, mo, o.fechas, o.forzada); rec = h.rec;
    const fig = porId(h.noche.c);
    const raiz = doc.createElement('div'); raiz.id = 'bn'; raiz.setAttribute('role', 'dialog'); raiz.setAttribute('aria-label', 'Buenas noches');
    raiz.innerHTML = `<canvas></canvas>
      <button class="bn-b bn-volver" type="button" data-b="volver"><span aria-hidden="true">‹</span> Menú <span class="bn-tecla">B</span></button>
      <button class="bn-b bn-cielo" type="button" data-b="cielo"><span aria-hidden="true">✦</span> <span class="bn-cuenta">Tu cielo</span></button>
      <div class="bn-pie"><button class="bn-b bn-si" type="button" data-b="cielo2">Tu cielo</button><button class="bn-b" type="button" data-b="cerrar">Hasta mañana</button><button class="bn-b bn-si" type="button" data-b="esta">Esta noche</button></div>`;
    doc.body.appendChild(raiz);
    const cv = raiz.querySelector('canvas');
    S = { o, raiz, cv, ctx: cv.getContext('2d'), rec, noche: h.noche, fig, n, mo, fase: h.noche.hecha ? 'hecha' : 'trazar',
      ruta: [], usadas: new Set(), dedo: null, pt: null, cursor: null, ayuda: false, tDeshace: null, fantasma: null, tFantasma: 0,
      t0: ahora(), tHecha: h.noche.hecha ? ahora() - 9 : null, tRepite: null, tNo: null, fugaces: [], tFugaz: ahora() + 3, foco: 0, mando: !!o.mando,
      cielo: cielo(rec), cieloSel: 0, tCielo: 0, luna: luna(n.fecha), mantas: mantas(n.fecha), W: 1, H: 1, dpr: 1, kit: null, sonado: false };
    S.cieloSel = Math.max(0, S.cielo.length - 1);
    guarda();
    raiz.addEventListener('click', e => { const b = e.target.closest('[data-b]'); if (b) { e.stopPropagation(); pulsa(b.dataset.b); } });
    cv.addEventListener('pointerdown', alBajar); cv.addEventListener('pointermove', alMover);
    cv.addEventListener('pointerup', alSubir); cv.addEventListener('pointercancel', () => { if (S) { S.pt = null; S.dedo = null; } });
    raiz.addEventListener('pointerdown', () => { if (S && S.mando) { S.mando = false; } }, true);
    medir(); addEventListener('resize', medir);
    suena('abre'); botones();
    (function bucle() { if (!S || S.raiz !== raiz) return; paso(); requestAnimationFrame(bucle); })();
    return S;
  }
  function cierra() {
    if (!S) return; const o = S.o; S.raiz.remove(); removeEventListener('resize', medir); S = null;
    if (o.alCerrar) o.alCerrar();
  }
  function guarda() {
    if (!S || S.o.forzada || S.o.cielo) return; pend.t = -9;
    if (!S.o.guardar) { enMemoria = S.rec; return; } try { global.localStorage.setItem(CLAVE, JSON.stringify(S.rec)); } catch (e) {} }

  function medir() {
    if (!S) return; S.dpr = Math.min(global.devicePixelRatio || 1, 2); S.W = Math.max(1, global.innerWidth); S.H = Math.max(1, global.innerHeight);
    S.cv.width = Math.round(S.W * S.dpr); S.cv.height = Math.round(S.H * S.dpr);
  }

  // ---------- dónde va cada cosa ----------
  function lay() {
    const W = S.W, H = S.H, v = H > W * 1.05, u = Math.min(W, H);
    const k = S.fase === 'hecha' ? eIO(tramo(ahora() - S.tHecha, 1.2, 2.2)) : 0;
    const s0 = v ? Math.min(W * .84, H * .44) : Math.min(W * .5, H * .58), s = s0 * lerp(1, .8, k);
    const cy = v ? lerp(H * .39, H * .33, k) : lerp(H * .42, H * .35, k);
    return { v, u, W, H, s, cx: W / 2, cy, k, hit: Math.max(30, s * .07), yNombre: v ? H * .6 : H * .69, yFrase: v ? H * .655 : H * .755, yPie: v ? H * .75 : H * .84,
      luna: v ? { x: W * .8, y: H * .14, r: u * .045 } : { x: W * .86, y: H * .22, r: u * .05 } };
  }
  const aPantalla = (L, p) => ({ x: L.cx + (p.x - 5) / 10 * L.s, y: L.cy + (p.y - 5) / 10 * L.s });
  function estrellaEn(L, x, y) {
    let mejor = -1, d = L.hit;
    S.fig.pts.forEach((p, i) => { const q = aPantalla(L, p), dd = Math.hypot(q.x - x, q.y - y); if (dd < d) { d = dd; mejor = i; } });
    return mejor;
  }
  const lineaEntre = (a, b) => S.fig.lineas.findIndex(([p, q], i) => !S.usadas.has(i) && ((p === a && q === b) || (p === b && q === a)));
  const libresDe = v => S.fig.lineas.map((l, i) => i).filter(i => !S.usadas.has(i) && S.fig.lineas[i].includes(v));

  // ---------- trazar ----------
  function empieza(i) {
    S.ruta = [i]; S.usadas = new Set(); S.tDeshace = null; S.cursor = i; suena('empieza');
  }
  function une(j) {
    const a = S.ruta[S.ruta.length - 1], li = lineaEntre(a, j); if (li < 0) return false;
    S.usadas.add(li); S.ruta.push(j); S.cursor = j; suena('une', { i: S.usadas.size - 1 });
    if (S.usadas.size === S.fig.lineas.length) acaba();
    return true;
  }
  function deshace() {
    S.fantasma = { ruta: S.ruta.slice() }; S.tFantasma = ahora(); S.ruta = []; S.usadas = new Set(); S.tDeshace = null; S.ayuda = true; S.dedo = null;
    suena('deshace');
  }
  function acaba() {
    S.fase = 'hecha'; S.tHecha = ahora(); S.dedo = null; S.pt = null;
    S.rec = hecha(S.rec, S.noche.d); S.noche = { ...S.noche, hecha: true }; guarda();
    S.cielo = cielo(S.rec); S.cieloSel = Math.max(0, S.cielo.findIndex(c => c.fig.id === S.fig.id));
    suena(S.fig.campanadas ? 'campanadas' : 'acaba'); S.foco = 0;
    setTimeout(botones, 2300);
  }

  // ---------- el dedo ----------
  function xy(e) { const r = S.cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  function alBajar(e) {
    if (!S) return; const [x, y] = xy(e), L = lay(); S.pt = { id: e.pointerId, x0: x, y0: y, movido: false };
    try { S.cv.setPointerCapture(e.pointerId); } catch (er) {}
    if (S.fase === 'trazar') {
      const i = estrellaEn(L, x, y);
      if (S.ruta.length === 0 && i >= 0) empieza(i);
      else if (i >= 0 && i !== S.ruta[S.ruta.length - 1]) une(i);
      if (S.ruta.length) S.dedo = { x, y };
    }
  }
  function alMover(e) {
    if (!S || !S.pt || S.pt.id !== e.pointerId) return; const [x, y] = xy(e), L = lay();
    if (Math.hypot(x - S.pt.x0, y - S.pt.y0) > 12) S.pt.movido = true;
    if (S.fase !== 'trazar') return;
    const i = estrellaEn(L, x, y);
    if (S.ruta.length === 0) { if (i >= 0) empieza(i); }
    else if (i >= 0 && i !== S.ruta[S.ruta.length - 1]) une(i);
    if (S.ruta.length && S.fase === 'trazar') S.dedo = { x, y };
  }
  function alSubir(e) {
    if (!S || !S.pt || S.pt.id !== e.pointerId) return; const [x, y] = xy(e), p = S.pt, L = lay(); S.pt = null; S.dedo = null;
    if (p.movido) return;
    if (S.fase === 'cielo') { eligeEnCielo(x, y); return; }
    if (S.fase === 'hecha') {
      const enFigura = Math.abs(x - L.cx) < L.s * .55 && Math.abs(y - L.cy) < L.s * .55;
      if (enFigura && ahora() - S.tHecha > 2) { S.tRepite = ahora(); suena('acaba'); return; }
    }
    if (S.fase !== 'trazar' || estrellaEn(L, x, y) < 0) fugaz(x, y);
  }

  // ---------- el mando y el teclado ----------
  function direccion(desde, dx, dy, candidatas) {
    const L = lay(), p = aPantalla(L, S.fig.pts[desde]); let mejor = -1, nota = Infinity;
    for (const j of candidatas) {
      if (j === desde) continue; const q = aPantalla(L, S.fig.pts[j]), vx = q.x - p.x, vy = q.y - p.y, d = Math.hypot(vx, vy);
      const cos = (vx * dx + vy * dy) / (d || 1); if (cos < .3) continue;
      const n = d / (cos * cos); if (n < nota) { nota = n; mejor = j; }
    }
    return mejor;
  }
  function mando(f) {
    if (!S) return; S.mando = true; S.raiz.classList.add('bn-mando');
    if (f.atras) { pulsa(S.fase === 'cielo' ? 'esta' : 'volver'); return; }
    const vis = visibles();
    if (S.fase === 'trazar') {
      const todos = S.fig.pts.map((_, i) => i);
      if (S.cursor == null) S.cursor = salidas(S.fig)[0];
      if (f.dx || f.dy) {
        if (!S.ruta.length) { const j = direccion(S.cursor, f.dx, f.dy, todos); if (j >= 0) { S.cursor = j; suena('mueve'); } else suena('tope'); }
        else {
          const a = S.ruta[S.ruta.length - 1], vecinos = libresDe(a).map(i => S.fig.lineas[i].find(v => v !== a) ?? a);
          const j = direccion(a, f.dx, f.dy, vecinos);
          if (j >= 0) une(j); else { S.tNo = ahora(); suena('no'); }
        }
      }
      if (f.ok && !S.ruta.length) empieza(S.cursor);
      return;
    }
    if (S.fase === 'cielo') {
      if (f.dx || f.dy) muevesCielo(f.dx, f.dy);
      if (f.ok && vis.length) pulsa(vis[S.foco % vis.length].dataset.b);
      return;
    }
    if (f.dx && vis.length) { S.foco = (S.foco + f.dx + vis.length) % vis.length; suena('mueve'); botones(); }
    if (f.ok && vis.length) pulsa(vis[S.foco % vis.length].dataset.b);
  }
  doc.addEventListener('keydown', e => {
    if (!S || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key, enBoton = e.target && e.target.closest && e.target.closest('#bn [data-b]');
    if (k === 'Escape' || k === 'Backspace') { e.preventDefault(); mando({ atras: true }); return; }
    if ((k === 'Enter' || k === ' ') && enBoton) return;   // un botón con el foco del teclado: que lo pulse él
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1], a: [-1, 0], d: [1, 0], w: [0, -1], s: [0, 1] }[k];
    if (d) { e.preventDefault(); mando({ dx: d[0], dy: d[1] }); return; }
    if (k === 'Enter' || k === ' ') { e.preventDefault(); if (!e.repeat) mando({ ok: true }); return; }
    if (k === 'c' || k === 'C') { e.preventDefault(); if (S.cielo.length) pulsa('cielo'); }
  }, true);

  // ---------- los botones ----------
  function visibles() { return [...S.raiz.querySelectorAll('.bn-pie .bn-b.bn-ve')]; }
  function botones() {
    if (!S) return; const R = S.raiz, L = lay(), listo = S.fase === 'hecha' && ahora() - S.tHecha > 2.1;
    const ve = (b, si) => R.querySelector(`[data-b="${b}"]`).classList.toggle('bn-ve', !!si);
    ve('volver', true); ve('cielo', S.cielo.length > 0 && S.fase !== 'cielo');
    R.querySelector('.bn-cuenta').textContent = S.cielo.length ? `Tu cielo · ${S.cielo.length}` : 'Tu cielo';
    ve('cielo2', listo && S.cielo.length > 0); ve('cerrar', listo); ve('esta', S.fase === 'cielo');
    R.querySelector('.bn-pie').style.top = `${S.fase === 'cielo' ? L.H - 70 - Math.min(L.H * .02, 20) : L.yPie}px`;
    const vis = visibles(); vis.forEach((b, i) => b.classList.toggle('bn-foco', S.mando && i === S.foco % vis.length));
  }
  function pulsa(b) {
    if (!S) return;
    if (b === 'volver' || b === 'cerrar') { suena(b === 'cerrar' ? 'buenas' : 'vuelta'); cierra(); return; }
    if (b === 'cielo' || b === 'cielo2') { if (!S.cielo.length) return; S.antes = S.fase; S.fase = 'cielo'; S.tCielo = ahora(); S.foco = 0; suena('cielo'); botones(); return; }
    if (b === 'esta') { S.fase = S.antes && S.antes !== 'cielo' ? S.antes : (S.noche.hecha ? 'hecha' : 'trazar'); if (S.fase === 'hecha') S.tHecha = Math.min(S.tHecha ?? -9, ahora() - 3); S.foco = 0; suena('vuelta'); botones(); }
  }

  // ---------- tu cielo ----------
  function rejilla() {
    const n = S.cielo.length, W = S.W, H = S.H, top = Math.max(70, H * .1), bot = H - Math.max(150, H * .24), aw = W * .92, ah = Math.max(60, bot - top);
    let cols = Math.max(1, Math.round(Math.sqrt(n * aw / ah))); let filas = Math.ceil(n / cols);
    while (cols > 1 && Math.ceil(n / (cols - 1)) * (aw / (cols - 1)) <= ah * 1.02) { cols--; filas = Math.ceil(n / cols); }
    const celda = Math.min(aw / cols, ah / filas, Math.min(W, H) * .42), x0 = W / 2 - celda * cols / 2, y0 = top + (ah - celda * filas) / 2;
    return S.cielo.map((c, i) => {
      const r = global.Guino.piezas.azar(i * 97 + 13), fila = Math.floor(i / cols), col = i % cols;
      const enFila = fila === filas - 1 ? n - fila * cols : cols, desp = (cols - enFila) * celda / 2;
      return { x: x0 + desp + (col + .5) * celda + (r() - .5) * celda * .18, y: y0 + (fila + .5) * celda + (r() - .5) * celda * .18, s: celda * .78, rot: (r() - .5) * .35, cols };
    });
  }
  function muevesCielo(dx, dy) {
    const g = rejilla(), cols = g.length ? g[0].cols : 1, n = S.cielo.length; let i = S.cieloSel + dx + dy * cols;
    if (i < 0 || i >= n) { suena('tope'); return; } S.cieloSel = i; suena('mueve');
  }
  function eligeEnCielo(x, y) {
    const g = rejilla(); let mejor = -1, d = Infinity;
    g.forEach((c, i) => { const dd = Math.hypot(c.x - x, c.y - y); if (dd < c.s * .7 && dd < d) { d = dd; mejor = i; } });
    if (mejor >= 0) { S.cieloSel = mejor; suena('mueve'); } else fugaz(x, y);
  }

  // ---------- estrellas fugaces ----------
  function fugaz(x, y, callada) {
    const L = lay(), a = Math.PI * (.12 + Math.random() * .14) * (Math.random() < .5 ? 1 : -1) + (Math.random() < .5 ? 0 : Math.PI);
    S.fugaces.push({ x, y, vx: Math.cos(a) * L.u * .9, vy: Math.abs(Math.sin(a)) * L.u * .45, t0: ahora(), dur: .9 + Math.random() * .4 });
    if (!callada) suena('fugaz');
  }

  // =====================================================================
  // Pintar
  // =====================================================================
  function paso() {
    const t = ahora(), L = lay(), ctx = S.ctx, W = S.W, H = S.H, G = global.Guino, P = G.piezas;
    ctx.setTransform(S.dpr, 0, 0, S.dpr, 0, 0);
    // si te quedas sin camino, el trazo se deshace solo
    if (S.fase === 'trazar' && S.ruta.length > 1 && !libresDe(S.ruta[S.ruta.length - 1]).length) {
      if (S.tDeshace == null) S.tDeshace = t + .55; else if (t >= S.tDeshace && !S.pt) deshace();
    }
    // el cielo de esta noche
    P.radial(ctx, W, H, '#16394a', '#071820', W * .5, H * .3);
    const rnd = P.azar(+S.n.clave.replace(/-/g, '') % 100000);
    ctx.save(); ctx.fillStyle = '#fff3d6';
    for (let i = 0; i < 110; i++) {
      const sx = rnd() * W, sy = rnd() * H * .8, r = L.u * (.0012 + rnd() * .0028), f = rnd() * TAU, v = .4 + rnd();
      ctx.globalAlpha = .1 + .42 * (.5 + .5 * Math.sin(t * v * 1.2 + f)); ctx.beginPath(); ctx.arc(sx, sy, r, 0, TAU); ctx.fill();
    }
    ctx.restore();
    // dos aros enormes, casi invisibles (los del menú)
    ctx.save(); ctx.globalAlpha = .045;
    P.aro(ctx, W * .06 + Math.sin(t * .05) * L.u * .02, H * 1.02, L.u * .6, L.u * .1, { color: C.turqClaro });
    ctx.restore();
    if (S.fase !== 'cielo') pintaLuna(ctx, L.luna.x, L.luna.y, L.luna.r, S.luna);
    if (S.o.nieve) nieve(ctx, t, L);
    // estrellas fugaces: las que tocas, alguna sola de vez en cuando, y muchas la noche de la lluvia
    const cada = S.fig.lluvia ? .7 : 9;
    if (t > S.tFugaz) { S.tFugaz = t + cada * (.6 + Math.random() * .8); fugaz(Math.random() * W, Math.random() * H * .35, true); }
    S.fugaces = S.fugaces.filter(f => t - f.t0 < f.dur);
    for (const f of S.fugaces) {
      const p = (t - f.t0) / f.dur, x = f.x + f.vx * p, y = f.y + f.vy * p, a = Math.sin(Math.PI * p);
      const g = ctx.createLinearGradient(x, y, x - f.vx * .25, y - f.vy * .25); g.addColorStop(0, `rgba(255,246,222,${.9 * a})`); g.addColorStop(1, 'rgba(255,246,222,0)');
      ctx.strokeStyle = g; ctx.lineWidth = L.u * .004; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - f.vx * .25, y - f.vy * .25); ctx.stroke();
    }
    cuarto(ctx, t, L);
    if (S.fase === 'cielo') pintaCielo(ctx, t, L); else pintaFigura(ctx, t, L);
    botones();
  }

  function nieve(ctx, t, L) {
    const rnd = global.Guino.piezas.azar(24); ctx.save(); ctx.fillStyle = '#f3fbff';
    for (let i = 0; i < 40; i++) {
      const x0 = rnd() * S.W, y0 = rnd() * S.H, v = S.H * (.03 + rnd() * .04), f = rnd() * TAU, r = L.u * (.002 + rnd() * .003);
      ctx.globalAlpha = .5 * (.5 + rnd() * .5); ctx.beginPath(); ctx.arc(x0 + Math.sin(t * .8 + f) * L.u * .026, (y0 + v * t) % (S.H + 20) - 10, r, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  // El cuarto, abajo: la mesilla con su lamparita y la botellita rosa, y los pies de la cama con su montón de mantas.
  const COLORES_MANTA = ['#b8574a', '#e9d6b4', '#2f7f7a', '#d39b45', '#7d6a9c', '#5f8f5a', '#c97c8f', '#3d6c8f'];
  function cuarto(ctx, t, L) {
    const W = S.W, H = S.H, u = L.u, suelo = H * (L.v ? .97 : .985);
    ctx.save();
    // la mesilla
    const mx = W * (L.v ? .05 : .04), mw = u * .2, mh = u * .17, my = suelo - mh;
    P().halo(ctx, mx + mw * .35, my - u * .06, u * .32, '255,196,120', .16 + .02 * Math.sin(t * 1.3));
    ctx.fillStyle = '#123039'; P().redondo(ctx, mx, my, mw, mh, u * .012); ctx.fill();
    ctx.fillStyle = '#0d252d'; P().redondo(ctx, mx + mw * .1, my + mh * .3, mw * .8, mh * .26, u * .008); ctx.fill();
    ctx.fillStyle = 'rgba(246,236,217,.35)'; ctx.beginPath(); ctx.arc(mx + mw * .5, my + mh * .43, u * .006, 0, TAU); ctx.fill();
    // la lamparita: pie y pantalla, encendida
    const lx = mx + mw * .3; ctx.fillStyle = '#1f4a52'; ctx.fillRect(lx - u * .005, my - u * .07, u * .01, u * .07);
    ctx.fillStyle = '#f7d9a8'; ctx.beginPath(); ctx.moveTo(lx - u * .045, my - u * .07); ctx.lineTo(lx + u * .045, my - u * .07); ctx.lineTo(lx + u * .028, my - u * .125); ctx.lineTo(lx - u * .028, my - u * .125); ctx.closePath(); ctx.fill();
    // la botellita rosa
    const bx = mx + mw * .72, bh = u * .055;
    ctx.fillStyle = C.rosa; P().redondo(ctx, bx - u * .016, my - bh, u * .032, bh, u * .01); ctx.fill();
    ctx.fillStyle = '#d97ea3'; ctx.fillRect(bx - u * .007, my - bh - u * .016, u * .014, u * .018);
    ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fillRect(bx - u * .01, my - bh * .8, u * .005, bh * .5);
    // la cama: el pie, el colchón y las mantas
    const cw = u * (L.v ? .44 : .5), cx = W - cw * .92, ch = u * .05, cy = suelo - ch;
    ctx.fillStyle = '#123039'; P().redondo(ctx, cx, cy, cw * 1.2, ch, u * .012); ctx.fill();
    ctx.fillStyle = '#0d252d'; ctx.fillRect(cx + u * .02, suelo - u * .005, u * .03, u * .02);
    let y = cy; const mh2 = u * .022, r = P().azar(5);
    ctx.fillStyle = '#dfe9ea'; P().redondo(ctx, cx + u * .01, y - u * .02, cw * 1.2, u * .022, u * .01); ctx.fill(); y -= u * .02;   // la sábana
    for (let i = 0; i < S.mantas; i++) {
      const dx = (r() - .5) * u * .03, al = mh2 * (.8 + r() * .5); y -= al * .86;
      ctx.fillStyle = COLORES_MANTA[i % COLORES_MANTA.length]; ctx.globalAlpha = .92;
      P().redondo(ctx, cx + dx - u * .005, y, cw * 1.25, al, al * .45); ctx.fill();
      ctx.globalAlpha = .18; ctx.fillStyle = '#000'; ctx.fillRect(cx + dx, y + al * .72, cw * 1.2, al * .14);
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }
  const P = () => global.Guino.piezas;

  function pintaFigura(ctx, t, L) {
    const f = S.fig, pts = f.pts.map(p => aPantalla(L, p)), hecha = S.fase === 'hecha', th = hecha ? t - S.tHecha : -1;
    const lw = Math.max(2.5, L.s * .009), r0 = Math.max(3.5, L.s * .016);
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    // al acabar, un resplandor detrás de la figura
    if (hecha) P().halo(ctx, L.cx, L.cy, L.s * .75, '139,232,220', .14 * tramo(th, 0, .6) * (1 - .3 * Math.sin(t * .8) ** 2));
    // las líneas por hacer, en punteado suave
    if (!hecha) {
      ctx.setLineDash([lw * .3, lw * 2.6]); ctx.strokeStyle = 'rgba(139,232,220,.38)'; ctx.lineWidth = lw * .7;
      f.lineas.forEach(([a, b], i) => { if (S.usadas.has(i)) return; ctx.beginPath(); ctx.moveTo(pts[a].x, pts[a].y); ctx.lineTo(pts[b].x, pts[b].y); ctx.stroke(); });
      ctx.setLineDash([]);
    }
    // el trazo que se deshace
    if (S.fantasma && t - S.tFantasma < .7) {
      const a = 1 - (t - S.tFantasma) / .7; ctx.strokeStyle = `rgba(246,236,217,${.7 * a})`; ctx.lineWidth = lw;
      ctx.beginPath(); S.fantasma.ruta.forEach((v, i) => { const p = pts[v]; i ? ctx.lineTo(p.x, p.y + (1 - a) * L.s * .02) : ctx.moveTo(p.x, p.y); }); ctx.stroke();
    }
    // lo trazado (o, al acabar, todo encendido; al repetir, se vuelve a encender línea a línea)
    const rep = S.tRepite != null ? t - S.tRepite : 99, todas = hecha ? f.lineas.map((_, i) => i) : [...S.usadas];
    ctx.shadowColor = 'rgba(139,232,220,.9)'; ctx.shadowBlur = lw * (hecha ? 4 + 2 * Math.sin(t * 1.6) : 3);
    todas.forEach((i, n) => {
      const [a, b] = f.lineas[i], q = hecha && rep < 3 ? tramo(rep, n * .12, n * .12 + .2) : 1; if (q <= 0) return;
      ctx.strokeStyle = hecha ? `rgba(246,236,217,${.95})` : C.turqClaro; ctx.lineWidth = hecha ? lw * 1.1 : lw;
      ctx.beginPath(); ctx.moveTo(pts[a].x, pts[a].y); ctx.lineTo(lerp(pts[a].x, pts[b].x, q), lerp(pts[a].y, pts[b].y, q)); ctx.stroke();
    });
    if (!hecha && S.ruta.length) {   // el orden real del trazo, para que se vea por dónde vas
      ctx.strokeStyle = C.turqClaro; ctx.lineWidth = lw; ctx.beginPath(); S.ruta.forEach((v, i) => (i ? ctx.lineTo(pts[v].x, pts[v].y) : ctx.moveTo(pts[v].x, pts[v].y))); ctx.stroke();
    }
    ctx.shadowBlur = 0;
    // la goma: del último punto al dedo
    if (!hecha && S.dedo && S.ruta.length) {
      const p = pts[S.ruta[S.ruta.length - 1]]; ctx.strokeStyle = 'rgba(246,236,217,.5)'; ctx.lineWidth = lw * .6; ctx.setLineDash([lw, lw * 1.4]);
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(S.dedo.x, S.dedo.y); ctx.stroke(); ctx.setLineDash([]);
    }
    // las estrellas
    const sal = new Set(salidas(f)), fin = S.ruta.length ? S.ruta[S.ruta.length - 1] : -1;
    pts.forEach((p, i) => {
      const enRuta = S.ruta.includes(i) || hecha, brillo = enRuta ? 1 : .75, tw = .85 + .15 * Math.sin(t * 2.2 + i * 1.7);
      P().halo(ctx, p.x, p.y, r0 * (hecha ? 5 : 3.6), '255,240,205', (hecha ? .5 : .3) * brillo * tw);
      ctx.fillStyle = '#fff6e2'; ctx.beginPath(); ctx.arc(p.x, p.y, r0 * (enRuta ? 1.05 : .85) * tw, 0, TAU); ctx.fill();
      // por dónde empezar: un aro que late (suave al principio; más claro si ya te has quedado sin camino)
      if (!hecha && !S.ruta.length && sal.has(i) && (S.ayuda || i === salidas(f)[0])) {
        const q = (t * .9 + i * .13) % 1;
        P().aro(ctx, p.x, p.y, r0 * lerp(1.6, 4.2, q), lw * .5, { color: C.turqClaro, alfa: (S.ayuda ? .9 : .55) * (1 - q) });
      }
      if (!hecha && i === fin) P().aro(ctx, p.x, p.y, r0 * 2.6, lw * .55, { color: C.turqClaro, alfa: .9 });
    });
    // el cursor del mando
    if (!hecha && S.mando && S.cursor != null) {
      const p = pts[S.cursor], sh = S.tNo != null && t - S.tNo < .4 ? Math.sin((t - S.tNo) * 60) * L.s * .01 * (1 - (t - S.tNo) / .4) : 0;
      P().aro(ctx, p.x + sh, p.y, r0 * 3.4, lw * .7, { color: C.crema, alfa: .9 });
    }
    ctx.restore();
    // el nombre y la frase
    if (hecha) {
      const an = tramo(th, .9, 1.6), af = tramo(th, 1.6, 2.4);
      texto(ctx, f.nombre, L.cx, L.yNombre, Math.max(22, L.u * .055), an, 800);
      frase(ctx, fraseDe(S.noche), L.cx, L.yFrase, Math.max(16, L.u * .03), af, S.W * (L.v ? .86 : .6));
    }
  }

  function texto(ctx, txt, x, y, px, alfa, peso = 700) {
    if (alfa <= 0) return; ctx.save(); ctx.globalAlpha = alfa; ctx.font = `${peso} ${px}px ${FUENTE}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(3,12,16,.7)'; ctx.shadowBlur = px * .4; ctx.fillStyle = C.crema; ctx.fillText(txt, x, y); ctx.restore();
  }
  function frase(ctx, txt, x, y, px, alfa, ancho) {
    if (alfa <= 0) return; ctx.save(); ctx.font = `600 ${px}px ${FUENTE}`;
    const palabras = txt.split(' '), lineas = []; let l = '';
    for (const w of palabras) { const p = l ? l + ' ' + w : w; if (ctx.measureText(p).width > ancho && l) { lineas.push(l); l = w; } else l = p; }
    if (l) lineas.push(l); ctx.restore();
    lineas.forEach((ln, i) => texto(ctx, ln, x, y + i * px * 1.3, px, alfa * .9, 600));
  }

  function pintaCielo(ctx, t, L) {
    const g = rejilla(), entra = eOut(tramo(t - S.tCielo, 0, .6));
    g.forEach((c, i) => {
      const it = S.cielo[i], sel = i === S.cieloSel, f = it.fig, a = entra * tramo(t - S.tCielo, i * .03, i * .03 + .4);
      ctx.save(); ctx.globalAlpha = a; ctx.translate(c.x, c.y); ctx.rotate(c.rot);
      const pts = f.pts.map(p => ({ x: (p.x - 5) / 10 * c.s, y: (p.y - 5) / 10 * c.s })), lw = Math.max(1.2, c.s * (sel ? .02 : .013));
      if (sel) P().halo(ctx, 0, 0, c.s * .8, '139,232,220', .16);
      ctx.strokeStyle = sel ? C.turqClaro : 'rgba(246,236,217,.55)'; ctx.lineWidth = lw; ctx.lineCap = 'round';
      if (sel) { ctx.shadowColor = 'rgba(139,232,220,.9)'; ctx.shadowBlur = lw * 3; }
      for (const [p, q] of f.lineas) { ctx.beginPath(); ctx.moveTo(pts[p].x, pts[p].y); ctx.lineTo(pts[q].x, pts[q].y); ctx.stroke(); }
      ctx.shadowBlur = 0; ctx.fillStyle = '#fff6e2';
      for (const p of pts) { ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(1.6, c.s * (sel ? .03 : .022)) * (.85 + .15 * Math.sin(t * 2 + p.x)), 0, TAU); ctx.fill(); }
      ctx.restore();
    });
    const it = S.cielo[S.cieloSel]; if (!it) return;
    const yb = S.H - Math.max(150, S.H * .24) + 10, px = Math.max(19, L.u * .04);
    texto(ctx, it.fig.nombre, S.W / 2, yb + px * .8, px, entra, 800);
    frase(ctx, it.frase, S.W / 2, yb + px * 2.05, px * .62, entra, S.W * .86);
    texto(ctx, diaBonito(it.d), S.W / 2, yb + px * 3.2, px * .5, entra * .5, 600);
  }

  // =====================================================================
  // El sonido: las notas de Guiño (re, fa sostenido, la, si), con la caja de guino.js
  // =====================================================================
  const RE = 587.33, MI = 659.25, FA = 739.99, LA = 880, SI = 987.77;
  const NOTAS = [RE / 2, MI / 2, FA / 2, LA / 2, SI / 2, RE, MI, FA, LA, SI, RE * 2, MI * 2, FA * 2];
  const SON = {
    abre(k, t) { k.campana(t, LA, { g: .1, tau: .5 }); k.campana(t + .22, RE, { g: .13, tau: .7 }); k.ruido(t, 1.2, { f1: 300, f2: 900, Q: .8, g: .035, ataque: .6 }); },
    empieza(k, t) { k.campana(t, NOTAS[3], { g: .16, tau: .3 }); },
    une(k, t, d) { const n = NOTAS[Math.min(NOTAS.length - 1, 4 + (d.i || 0) % 9)]; k.campana(t, n, { g: .18, tau: .32 }); k.pellizco(t, n / 2, { g: .08, tau: .12 }); },
    mueve(k, t) { k.pellizco(t, LA, { g: .12, tau: .07 }); },
    tope(k, t) { k.golpe(t, 170, 105, .09, .25); },
    no(k, t) { k.pellizco(t, LA / 2, { g: .18, tau: .08 }); k.pellizco(t + .12, FA / 2, { g: .18, tau: .12 }); },
    deshace(k, t) { [SI, LA, FA, RE].forEach((n, i) => k.pellizco(t + i * .07, n / 2, { g: .12, tau: .1 })); k.ruido(t, .5, { f1: 2400, f2: 600, Q: .9, g: .05, ataque: .05 }); },
    acaba(k, t) {
      [RE, FA, LA, RE * 2, FA * 2].forEach((n, i) => k.arpa(t + i * .11, n, .2)); k.campana(t + .7, SI, { g: .2, tau: .8 }); k.campana(t + .7, RE / 2, { g: .1, tau: .9, brillo: .05 });
      k.ruido(t + .1, 1.6, { f1: 3000, f2: 7000, Q: .6, g: .035, ataque: .5 });
    },
    campanadas(k, t) { for (let i = 0; i < 12; i++) k.campana(t + i * .42, i === 11 ? RE / 2 : LA / 2, { g: .2, tau: .55, brillo: .08 }); SON.acaba(k, t + 12 * .42); },
    fugaz(k, t) { k.ruido(t, .6, { tipo: 'highpass', f1: 6000, f2: 2500, Q: .7, g: .05, ataque: .05 }); k.campana(t + .32, RE * 2 * (1 + Math.floor(Math.random() * 3) / 8), { g: .06, tau: .3 }); },
    cielo(k, t) { [LA, RE * 2, FA * 2].forEach((n, i) => k.campana(t + i * .09, n, { g: .09, tau: .4 })); },
    vuelta(k, t) { k.campana(t, LA, { g: .15, tau: .24 }); k.campana(t + .16, RE, { g: .2, tau: .4 }); },
    buenas(k, t) { k.campana(t, FA, { g: .12, tau: .4 }); k.campana(t + .3, RE, { g: .14, tau: .6 }); k.campana(t + .7, LA / 2, { g: .14, tau: 1.1, brillo: .05 }); },
  };
  function suena(nombre, datos) {
    if (!S) return; if (S.o.registro) S.o.registro.push(nombre);
    const a = S.o.audio && S.o.audio(); if (!a) return;
    try {
      if (!S.kit || S.kitAc !== a.ac) { S.kit = global.Menu.kit(a.ac, a.salida); S.kitAc = a.ac; }
      SON[nombre](S.kit, a.ac.currentTime + .015, datos || {});
    } catch (e) { console.warn('sin sonido: ' + e); }
  }

  // Para las pruebas: el estado y unas ayudas para jugar sin dedo.
  function estado() {
    if (!S) return { abierta: false };
    const L = lay();
    return { abierta: true, fase: S.fase, noche: S.noche, id: S.fig.id, nombre: S.fig.nombre, frase: fraseDe(S.noche), ruta: S.ruta.slice(), usadas: S.usadas.size,
      lineas: S.fig.lineas.length, cielo: S.cielo.map(c => c.fig.id), mantas: S.mantas, luna: S.luna, ayuda: S.ayuda,
      pantalla: S.fig.pts.map(p => aPantalla(L, p)), camino: camino(S.fig), rec: S.rec };
  }

  // Para la prueba: cada sonido calculado sin altavoz; devuelve el pico (0 sería que no suena)
  async function pruebaSonidos() {
    const out = {};
    for (const n of Object.keys(SON)) {
      const oac = new OfflineAudioContext(1, 48000 * 6, 48000), k = global.Menu.kit(oac, oac.destination); SON[n](k, .02, { i: 3 });
      const d = (await oac.startRendering()).getChannelData(0); let m = 0; for (const v of d) m = Math.max(m, Math.abs(v)); out[n] = +m.toFixed(3);
    }
    return out;
  }

  global.GuinoNoches = { ...logica, boton, abre, abierta, cierra, mando, pendiente, estado, pintaLuna, pruebaSonidos };
})(typeof window !== 'undefined' ? window : globalThis);
