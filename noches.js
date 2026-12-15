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
  #bn-luna canvas { width: 58px; height: 58px; display: block; }
  #bn-luna .bn-chispa { position: absolute; left: 54px; top: 6px; width: 9px; height: 9px; border-radius: 50%; background: ${C.crema};
    box-shadow: 0 0 8px 3px rgba(139,232,220,.7); animation: bn-titila 1.6s ease-in-out infinite; display: none; }
  #bn-luna.bn-pend .bn-chispa { display: block; }
  #bn-luna .bn-tecla { display: none; font-size: 11px; border: 1.5px solid rgba(246,236,217,.4); border-radius: 6px; padding: 0 5px; }
  #bn-luna.bn-mando .bn-tecla { display: inline; }
  @keyframes bn-flota { 50% { margin-top: 4px; } }
  @keyframes bn-titila { 50% { opacity: .25; transform: scale(.6); } }
  @media (prefers-reduced-motion: reduce) { #bn, #bn-luna, #bn-luna .bn-chispa { animation: none; } #bn .bn-b { transition: none; } }
  `;
  let estilo = null;
  function ponEstilo() { if (estilo) return; estilo = doc.createElement('style'); estilo.textContent = css; doc.head.appendChild(estilo); }

  // ---------- la luna dibujada, con su fase, cráteres suaves y halo ----------
  // o.halo: hasta dónde llega el halo, en radios (en el botón del menú, dentro de su lienzo para que no se vea el borde)
  const CRATERES = [[-.38, -.3, .2], [.22, -.46, .13], [.3, .12, .24], [-.18, .34, .16], [-.52, .18, .09], [.55, -.12, .08], [.02, -.05, .1], [.12, .58, .08]];
  function pintaLuna(ctx, x, y, r, fase, alfa = 1, o = {}) {
    ctx.save(); ctx.globalAlpha *= alfa;
    const hr = r * (o.halo ?? 3.6), crece = fase < .5, ilum = crece ? fase * 2 : (1 - fase) * 2, luz = Math.sin(Math.PI * ilum / 2);
    const g = ctx.createRadialGradient(x, y, r * .8, x, y, hr);
    g.addColorStop(0, `rgba(255,244,220,${.1 + .16 * luz})`); g.addColorStop(.35, `rgba(220,240,236,${.03 + .06 * luz})`); g.addColorStop(1, 'rgba(220,240,236,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, hr, 0, TAU); ctx.fill();
    // la parte a oscuras: azul de noche, con la luz de la Tierra apenas
    const gd = ctx.createRadialGradient(x - r * .3, y - r * .3, r * .1, x, y, r);
    gd.addColorStop(0, '#3a6670'); gd.addColorStop(1, '#22444e');
    ctx.fillStyle = gd; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    // la parte iluminada: medio círculo y el borde de la sombra (una elipse)
    const rx = r * Math.abs(Math.cos(Math.PI * ilum)), lado = crece ? 1 : -1;
    ctx.beginPath();
    ctx.arc(x, y, r, -Math.PI / 2, Math.PI / 2, !crece);
    ctx.ellipse(x, y, rx, r, 0, Math.PI / 2, -Math.PI / 2, ilum > .5 ? !crece : crece);
    ctx.closePath();
    const gl = ctx.createRadialGradient(x + lado * r * .35, y - r * .35, r * .1, x, y, r * 1.05);
    gl.addColorStop(0, '#fffaec'); gl.addColorStop(.7, '#f8ebcf'); gl.addColorStop(1, '#e9d3a8');
    ctx.fillStyle = gl; ctx.fill();
    // los cráteres: manchas suaves con su borde de luz, solo en lo iluminado (y un recuerdo en lo oscuro)
    ctx.save(); ctx.clip();
    for (const [cx, cy, cr] of CRATERES) {
      ctx.fillStyle = 'rgba(190,160,118,.32)'; ctx.beginPath(); ctx.arc(x + cx * r, y + cy * r, cr * r, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,252,240,.5)'; ctx.beginPath(); ctx.arc(x + cx * r + lado * cr * r * .25, y + cy * r + cr * r * .2, cr * r * .72, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(200,172,130,.28)'; ctx.beginPath(); ctx.arc(x + cx * r - lado * cr * r * .12, y + cy * r - cr * r * .1, cr * r * .62, 0, TAU); ctx.fill();
    }
    ctx.restore();
    ctx.restore();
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
      if (f !== faseDibujada) { faseDibujada = f; const c = b.querySelector('canvas').getContext('2d'); c.clearRect(0, 0, 92, 92); pintaLuna(c, 46, 46, 21, f, 1, { halo: 2.15 }); }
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
      cielo: cielo(rec), cieloSel: 0, tCielo: 0, luna: luna(n.fecha), mantas: mantas(n.fecha), W: 1, H: 1, dpr: 1, kit: null, sonado: false,
      tSeg: [], quieto: quieto(), capas: {} };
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
    S.cv.width = Math.round(S.W * S.dpr); S.cv.height = Math.round(S.H * S.dpr); S.capas = {};
  }
  const quieto = () => { try { return !!global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };

  // ---------- dónde va cada cosa ----------
  function lay() {
    const W = S.W, H = S.H, v = H > W * 1.05, u = Math.min(W, H);
    const k = S.fase === 'hecha' ? eIO(tramo(ahora() - S.tHecha, 1.2, 2.2)) : 0;
    const s0 = v ? Math.min(W * .84, H * .44) : Math.min(W * .5, H * .58), s = s0 * lerp(1, .8, k);
    const cy = v ? lerp(H * .39, H * .33, k) : lerp(H * .42, H * .35, k);
    return { v, u, W, H, s, cx: W / 2, cy, k, alf: H * (v ? .915 : .9), hit: Math.max(30, s * .07), yNombre: v ? H * .6 : H * .69, yFrase: v ? H * .655 : H * .755, yPie: v ? H * .75 : H * .84,
      luna: v ? { x: W * .8, y: H * .14, r: u * .058 } : { x: W * .86, y: H * .22, r: u * .05 } };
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
    S.ruta = [i]; S.tSeg = [ahora()]; S.usadas = new Set(); S.tDeshace = null; S.cursor = i; suena('empieza');
  }
  function une(j) {
    const a = S.ruta[S.ruta.length - 1], li = lineaEntre(a, j); if (li < 0) return false;
    S.usadas.add(li); S.ruta.push(j); S.tSeg.push(ahora()); S.cursor = j; suena('une', { i: S.usadas.size - 1 });
    if (S.usadas.size === S.fig.lineas.length) acaba();
    return true;
  }
  function deshace() {
    S.fantasma = { ruta: S.ruta.slice() }; S.tFantasma = ahora(); S.ruta = []; S.tSeg = []; S.usadas = new Set(); S.tDeshace = null; S.ayuda = true; S.dedo = null;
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
    if (k === 'Escape' || k === 'Backspace') { e.preventDefault(); e.stopPropagation(); mando({ atras: true }); return; }   // (que no llegue al menú: Escape allí abre Ajustes)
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
    // el cielo de esta noche: el fondo quieto (degradado y franja lechosa) va en una capa aparte; las estrellas de fondo, vivas
    ctx.drawImage(capaFondo(L), 0, 0, W, H);
    estrellasFondo(ctx, t, L);
    if (S.fase !== 'cielo') pintaLuna(ctx, L.luna.x, L.luna.y, L.luna.r, S.luna);
    if (S.o.nieve) nieve(ctx, t, L);
    // estrellas fugaces: las que tocas, alguna sola de vez en cuando, y muchas la noche de la lluvia
    const cada = S.fig.lluvia ? .7 : 9;
    if (t > S.tFugaz && !S.quieto) { S.tFugaz = t + cada * (.6 + Math.random() * .8); fugaz(Math.random() * W, Math.random() * H * .35, true); }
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

  // ---------- el fondo: degradado de arriba abajo, la franja lechosa y las estrellas de tres tamaños ----------
  function lienzo() { const c = doc.createElement('canvas'); c.width = Math.round(S.W * S.dpr); c.height = Math.round(S.H * S.dpr); const x = c.getContext('2d'); x.setTransform(S.dpr, 0, 0, S.dpr, 0, 0); return [c, x]; }
  function capaFondo(L) {
    if (S.capas.fondo) return S.capas.fondo;
    const [c, ctx] = lienzo(), W = S.W, H = S.H, u = L.u, rnd = P().azar(+S.n.clave.replace(/-/g, '') % 100000 + 7);
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#040e13'); g.addColorStop(.42, '#0a222c'); g.addColorStop(.78, '#123844'); g.addColorStop(1, '#1a4652');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // un poco de la luz del menú, en el centro, y el resplandor de la luna
    P().halo(ctx, W * .5, H * .4, Math.hypot(W, H) * .45, '46,196,182', .07);
    P().halo(ctx, L.luna.x, L.luna.y, u * .5, '200,225,225', .07);
    // la franja lechosa: nubecillas muy tenues en diagonal y su polvo de estrellas
    ctx.save(); ctx.translate(W * .5, H * .42); ctx.rotate(L.v ? -1.05 : -.36);
    const largo = Math.hypot(W, H) * .62, ancho = u * (L.v ? .16 : .13);
    const gb = ctx.createLinearGradient(0, -ancho * 1.6, 0, ancho * 1.6);
    gb.addColorStop(0, 'rgba(190,225,228,0)'); gb.addColorStop(.5, 'rgba(190,225,228,.07)'); gb.addColorStop(1, 'rgba(190,225,228,0)');
    ctx.fillStyle = gb; ctx.fillRect(-largo, -ancho * 1.6, largo * 2, ancho * 3.2);
    for (let i = 0; i < 34; i++) {
      const x = (rnd() * 2 - 1) * largo, y = Math.sin(x / largo * 2.4) * ancho * .35 + (rnd() - .5) * ancho * .7;
      P().halo(ctx, x, y, ancho * (.35 + rnd() * .55), rnd() < .3 ? '255,226,190' : '200,232,232', .03 + rnd() * .045);
    }
    ctx.fillStyle = '#f4f1e6';
    for (let i = 0; i < 520; i++) {
      const x = (rnd() * 2 - 1) * largo, n = (rnd() + rnd() + rnd() - 1.5) / 1.5, y = Math.sin(x / largo * 2.4) * ancho * .35 + n * ancho;
      ctx.globalAlpha = (.08 + rnd() * .28) * (1 - Math.abs(n) * .6); ctx.beginPath(); ctx.arc(x, y, .35 + rnd() * .55, 0, TAU); ctx.fill();
    }
    ctx.restore();
    return (S.capas.fondo = c);
  }
  // Las estrellas de fondo: muchas pequeñas, algunas medianas y pocas grandes con destello en cruz; cada una a su ritmo, despacio.
  function estrellasFondo(ctx, t, L) {
    if (!S.estrellas) {
      const rnd = P().azar(+S.n.clave.replace(/-/g, '') % 100000); S.estrellas = [];
      for (const [n, r0, r1, a0, tipo] of [[150, .45, .8, .35, 0], [55, .9, 1.35, .55, 1], [11, 1.5, 2, .8, 2]])
        for (let i = 0; i < n; i++) S.estrellas.push({ x: rnd(), y: Math.pow(rnd(), 1.25), r: r0 + rnd() * (r1 - r0), a: a0, tipo, f: rnd() * TAU, v: (TAU / (3 + rnd() * 6)), c: rnd() < .18 ? '#ffe1b8' : rnd() < .25 ? '#cdeff0' : '#fff6e4' });
    }
    const alto = L.alf, esc = Math.max(1, L.u / 700);
    ctx.save();
    for (const e of S.estrellas) {
      const x = e.x * S.W, y = e.y * alto, tw = S.quieto ? .8 : .55 + .45 * Math.sin(t * e.v + e.f), r = e.r * esc;
      ctx.globalAlpha = e.a * tw; ctx.fillStyle = e.c;
      if (e.tipo === 2) {
        P().halo(ctx, x, y, r * 5, '255,244,220', .22 * tw);
        ctx.globalAlpha = e.a * tw * .7; ctx.fillStyle = e.c; ctx.beginPath();
        ctx.moveTo(x - r * 4, y); ctx.quadraticCurveTo(x, y, x, y - r * 4); ctx.quadraticCurveTo(x, y, x + r * 4, y); ctx.quadraticCurveTo(x, y, x, y + r * 4); ctx.quadraticCurveTo(x, y, x - r * 4, y); ctx.fill();
        ctx.globalAlpha = e.a * tw;
      }
      ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  function nieve(ctx, t, L) {
    const rnd = global.Guino.piezas.azar(24); ctx.save(); ctx.fillStyle = '#f3fbff';
    for (let i = 0; i < 40; i++) {
      const x0 = rnd() * S.W, y0 = rnd() * S.H, v = S.H * (.03 + rnd() * .04), f = rnd() * TAU, r = L.u * (.002 + rnd() * .003);
      ctx.globalAlpha = .5 * (.5 + rnd() * .5); ctx.beginPath(); ctx.arc(x0 + Math.sin(t * .8 + f) * L.u * .026, (y0 + v * t) % (S.H + 20) - 10, r, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  // ---------- el cuarto: la ventana en silueta, el alféizar, y en él una vela, una taza, una planta y las mantas dobladas ----------
  // Las mantas siguen contando lo de antes (mantas(): dos en noviembre, una más cada semana de invierno, una en verano).
  // Lo quieto (marco, alféizar y cosas, con su luz) va en una capa aparte; la llama, el vaho y la luz cálida, vivos.
  const TINTA = '#06302c', CREMA = '#f6ecd9', TURQ = '#2ec4b6', CORAL = '#e2725b', ORO = '#ffd166', VERDE = '#7cc47a';
  const COLORES_MANTA = [CORAL, CREMA, TURQ, ORO, '#f2a7c3', '#8be8dc', '#b07a4f', '#7fb2ff'];
  function geoCuarto(L) {
    const W = S.W, H = S.H, u = L.u, v = L.v, fw = u * (v ? .026 : .036), alf = L.alf;
    const a = v ? Math.min(W * .15, (H - alf) * 1.1) : Math.min(u * .125, W * .09), y = alf + a * .07;
    const vela = fw + u * .06 + a * .32, taza = vela + a * .78;
    const mw = a * (v ? 1.2 : 1.4), mx = W - fw - u * .06 - a * .12 - mw;
    // de pie, sin planta: el alféizar es estrecho y el centro queda libre para el botón de «Tu cielo»
    const planta = v ? null : taza + a * .82;
    return { W, H, u, v, fw, alf, a, y, vela, taza, planta, mw, mx, llama: { x: vela, y: y - a * .62 }, T: Math.max(1.4, a * .036) };
  }
  function trazo(ctx, T, fill) { ctx.lineWidth = T; ctx.strokeStyle = TINTA; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke(); }
  function capaCuarto(L) {
    if (S.capas.cuarto) return S.capas.cuarto;
    const [c, ctx] = lienzo(), g = geoCuarto(L), { W, H, u, fw, alf, a, y, T } = g;
    // el marco: todo menos el hueco de la ventana, en silueta oscura
    const rr = u * .06, hueco = () => { ctx.moveTo(fw, -10); ctx.lineTo(fw, alf - rr); ctx.quadraticCurveTo(fw, alf, fw + rr, alf); ctx.lineTo(W - fw - rr, alf); ctx.quadraticCurveTo(W - fw, alf, W - fw, alf - rr); ctx.lineTo(W - fw, -10); };
    ctx.fillStyle = '#041417'; ctx.beginPath(); ctx.rect(-2, -2, W + 4, H + 4); hueco(); ctx.closePath(); ctx.fill('evenodd');
    // la pared de abajo, un poco más clara junto a la vela
    const gp = ctx.createLinearGradient(0, alf, 0, H); gp.addColorStop(0, '#08222a'); gp.addColorStop(1, '#030d10'); ctx.fillStyle = gp; ctx.fillRect(0, alf + a * .16, W, H);
    // el alféizar: una losa redondeada que sobresale
    const d = a * .17; ctx.fillStyle = '#0c2a31'; P().redondo(ctx, -d, alf - d * .15, W + d * 2, d * 1.15, d * .5); ctx.fill();
    const gs = ctx.createLinearGradient(0, alf, 0, alf + d); gs.addColorStop(0, 'rgba(139,232,220,.10)'); gs.addColorStop(1, 'rgba(0,0,0,.25)');
    ctx.fillStyle = gs; P().redondo(ctx, -d, alf - d * .15, W + d * 2, d * 1.15, d * .5); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(0, alf + d, W, d * .45);
    // las cosas, con el trazo de los cromos
    sombraEn(ctx, g.vela, y, a * .34); sombraEn(ctx, g.taza, y, a * .3); if (g.planta != null) sombraEn(ctx, g.planta, y, a * .28); sombraEn(ctx, g.mx + g.mw / 2, y, g.mw * .55);
    dibujaVela(ctx, g); dibujaTaza(ctx, g); if (g.planta != null) dibujaPlanta(ctx, g); dibujaMantas(ctx, g);
    // la luz: cálida junto a la vela, de luna (fría y más oscura) lejos
    ctx.save(); ctx.globalCompositeOperation = 'source-atop';
    const gl = ctx.createRadialGradient(g.llama.x, g.llama.y, 0, g.llama.x, g.llama.y, Math.max(W, H) * .7);
    gl.addColorStop(0, 'rgba(255,200,130,.12)'); gl.addColorStop(.12, 'rgba(255,200,130,0)'); gl.addColorStop(.35, 'rgba(6,26,34,.06)'); gl.addColorStop(1, 'rgba(6,26,34,.16)');
    ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H); ctx.restore();
    // el borde de luz del hueco y del alféizar: cálido cerca de la vela, turquesa de luna lejos
    const gb = ctx.createLinearGradient(0, 0, W, 0); gb.addColorStop(0, 'rgba(255,196,128,.75)'); gb.addColorStop(.28, 'rgba(255,196,128,.3)'); gb.addColorStop(.55, 'rgba(139,232,220,.32)'); gb.addColorStop(1, 'rgba(139,232,220,.6)');
    const gv = ctx.createLinearGradient(0, 0, 0, alf); gv.addColorStop(0, 'rgba(139,232,220,0)'); gv.addColorStop(.55, 'rgba(139,232,220,.14)'); gv.addColorStop(1, 'rgba(139,232,220,.4)');
    ctx.strokeStyle = gv; ctx.lineWidth = Math.max(1.5, u * .0035); ctx.beginPath(); ctx.moveTo(fw, 0); ctx.lineTo(fw, alf - rr); ctx.moveTo(W - fw, 0); ctx.lineTo(W - fw, alf - rr); ctx.stroke();
    ctx.strokeStyle = gb; ctx.beginPath(); ctx.moveTo(fw, alf - rr * 2.5); ctx.lineTo(fw, alf - rr); ctx.quadraticCurveTo(fw, alf, fw + rr, alf); ctx.moveTo(W - fw - rr, alf); ctx.quadraticCurveTo(W - fw, alf, W - fw, alf - rr); ctx.lineTo(W - fw, alf - rr * 2.5); ctx.stroke();
    ctx.lineWidth = Math.max(1.5, u * .004); ctx.beginPath(); const yr = alf - d * .15 + 1, huecos = [[g.vela - a * .32, g.vela + a * .32], [g.taza - a * .3, g.taza + a * .36], ...(g.planta == null ? [] : [[g.planta - a * .27, g.planta + a * .27]]), [g.mx - a * .05, g.mx + g.mw + a * .08]].sort((p, q) => p[0] - q[0]);
    let x0 = 0; for (const [h0, h1] of huecos) { if (h0 > x0) { ctx.moveTo(x0, yr); ctx.lineTo(h0, yr); } x0 = Math.max(x0, h1); } ctx.moveTo(x0, yr); ctx.lineTo(W, yr); ctx.stroke();
    return (S.capas.cuarto = c);
  }
  function sombraEn(ctx, x, y, r) { ctx.save(); ctx.translate(x, y); ctx.scale(1, .18); P().halo(ctx, 0, 0, r * 1.3, '0,8,10', .55); ctx.restore(); }
  function dibujaVela(ctx, g) {
    const { a, y, T, vela: x } = g;
    ctx.beginPath(); ctx.ellipse(x, y - a * .03, a * .3, a * .075, 0, 0, TAU); trazo(ctx, T, ORO);           // el platito
    ctx.beginPath(); ctx.moveTo(x - a * .11, y - a * .04); ctx.lineTo(x - a * .11, y - a * .44); ctx.quadraticCurveTo(x, y - a * .49, x + a * .11, y - a * .44);
    ctx.lineTo(x + a * .11, y - a * .04); ctx.quadraticCurveTo(x, y + a * .0, x - a * .11, y - a * .04); trazo(ctx, T, CREMA);        // la vela
    ctx.beginPath(); ctx.moveTo(x + a * .02, y - a * .465); ctx.quadraticCurveTo(x + a * .07, y - a * .38, x + a * .05, y - a * .32); ctx.lineWidth = T * .8; ctx.strokeStyle = 'rgba(6,48,44,.5)'; ctx.stroke();   // la gota
    ctx.beginPath(); ctx.moveTo(x, y - a * .47); ctx.lineTo(x, y - a * .53); trazo(ctx, T);                                              // la mecha
  }
  function dibujaTaza(ctx, g) {
    const { a, y, T, taza: x } = g, w = a * .44, h = a * .38;
    ctx.beginPath(); ctx.arc(x + w * .5, y - h * .55, h * .26, -Math.PI * .5, Math.PI * .5); ctx.lineWidth = T * 3.4; ctx.strokeStyle = TINTA; ctx.stroke(); ctx.lineWidth = T * 1.4; ctx.strokeStyle = CORAL; ctx.stroke();   // el asa
    ctx.beginPath(); ctx.moveTo(x - w / 2, y - h); ctx.lineTo(x - w / 2, y - h * .25); ctx.quadraticCurveTo(x - w / 2, y, x - w * .2, y); ctx.lineTo(x + w * .2, y); ctx.quadraticCurveTo(x + w / 2, y, x + w / 2, y - h * .25); ctx.lineTo(x + w / 2, y - h); ctx.closePath(); trazo(ctx, T, CORAL);
    ctx.beginPath(); ctx.rect(x - w / 2 + T * .6, y - h * .58, w - T * 1.2, h * .14); ctx.fillStyle = CREMA; ctx.fill();   // la franja
    ctx.beginPath(); ctx.ellipse(x, y - h, w / 2, h * .13, 0, 0, TAU); trazo(ctx, T, '#6b3b26');                         // el cacao
  }
  function dibujaPlanta(ctx, g) {
    const { a, y, T, planta: x } = g, hp = a * .28;
    const hoja = (ang, l, w) => { ctx.save(); ctx.translate(x, y - hp); ctx.rotate(ang); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(w, -l * .5, 0, -l); ctx.quadraticCurveTo(-w, -l * .5, 0, 0); trazo(ctx, T, VERDE);
      ctx.beginPath(); ctx.moveTo(0, -l * .12); ctx.lineTo(0, -l * .7); ctx.lineWidth = T * .7; ctx.stroke(); ctx.restore(); };
    hoja(-.95, a * .42, a * .13); hoja(.9, a * .4, a * .13); hoja(-.42, a * .55, a * .15); hoja(.38, a * .52, a * .15); hoja(0, a * .62, a * .16);
    ctx.beginPath(); ctx.moveTo(x - a * .2, y - hp); ctx.lineTo(x + a * .2, y - hp); ctx.lineTo(x + a * .15, y); ctx.lineTo(x - a * .15, y); ctx.closePath(); trazo(ctx, T, TURQ);   // la maceta
    P().redondo(ctx, x - a * .23, y - hp - a * .02, a * .46, a * .09, a * .03); trazo(ctx, T, TURQ);
  }
  function dibujaMantas(ctx, g) {
    const { a, y, mx, mw } = g, n = S.mantas, th = clamp(a * 1.3 / n, a * .09, a * .22), r = P().azar(11);
    let yb = y;
    for (let i = 0; i < n; i++) {
      const col = COLORES_MANTA[i % COLORES_MANTA.length], dx = (r() - .5) * a * .08, x = mx + dx, T = Math.min(g.T, th * .2), top = yb - th;
      // la manta doblada: el pliegue redondo a la izquierda; a la derecha, los bordes de las capas
      const w = mw * (.94 + r() * .06), rl = th * .5, rd = th * .28;
      ctx.beginPath(); ctx.moveTo(x + rl, top); ctx.quadraticCurveTo(x + w * .5, top - th * .14, x + w - rd, top); ctx.quadraticCurveTo(x + w, top, x + w, top + rd); ctx.lineTo(x + w, yb - rd); ctx.quadraticCurveTo(x + w, yb, x + w - rd, yb);
      ctx.lineTo(x + rl, yb); ctx.arc(x + rl, top + th / 2, th / 2, Math.PI / 2, Math.PI * 1.5); ctx.closePath(); trazo(ctx, T, col);
      ctx.save(); ctx.clip();
      ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(x, top, w, th * .26);                       // la luz de arriba
      ctx.fillStyle = 'rgba(6,48,44,.16)'; ctx.fillRect(x, yb - th * .24, w, th * .24);                  // la sombra de abajo
      if (i % 3 === 1) { ctx.fillStyle = COLORES_MANTA[(i + 3) % COLORES_MANTA.length]; ctx.fillRect(x + w * .7, top, w * .07, th); ctx.fillRect(x + w * .81, top, w * .035, th); }
      ctx.restore();
      const lc = Math.min(w * .13, th * 1.1); ctx.beginPath(); for (const q of [.36, .66]) { ctx.moveTo(x + w - T * .6, top + th * q); ctx.lineTo(x + w - lc * (q < .5 ? 1 : .7), top + th * q); } ctx.lineWidth = T * .55; ctx.strokeStyle = 'rgba(6,48,44,.7)'; ctx.stroke();   // las capas
      yb = top;
    }
  }
  function cuarto(ctx, t, L) {
    const g = geoCuarto(L), { a } = g, Q = S.quieto, fl = Q ? 1 : 1 + .06 * Math.sin(t * 9.1) + .04 * Math.sin(t * 13.7 + 1);
    // la luz cálida de la vela, sobre la ventana y el cielo de abajo
    P().halo(ctx, g.llama.x, g.llama.y, a * 3.2 * fl, '255,190,120', .17);
    ctx.drawImage(capaCuarto(L), 0, 0, S.W, S.H);
    P().halo(ctx, g.llama.x, g.llama.y, a * 1.3 * fl, '255,214,150', .28);
    // la llama
    const x = g.llama.x, y = g.llama.y + a * .1, h = a * .2 * fl, w = a * .075, sw = Q ? 0 : Math.sin(t * 3.3) * a * .012;
    ctx.save(); ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x - w * 1.4, y - h * .35, x + sw, y - h); ctx.quadraticCurveTo(x + w * 1.4, y - h * .35, x, y); ctx.fillStyle = ORO; ctx.fill();
    ctx.beginPath(); ctx.moveTo(x, y - h * .05); ctx.quadraticCurveTo(x - w * .7, y - h * .3, x + sw * .6, y - h * .62); ctx.quadraticCurveTo(x + w * .7, y - h * .3, x, y - h * .05); ctx.fillStyle = '#fff6d8'; ctx.fill();
    // el vaho de la taza
    if (!Q) {
      ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1.5, a * .03);
      for (let k = 0; k < 2; k++) {
        const ph = (t * .45 + k * .5) % 1, x0 = g.taza + (k - .5) * a * .12, y0 = g.y - a * .46 - ph * a * .35;
        ctx.strokeStyle = `rgba(246,236,217,${.32 * Math.sin(Math.PI * ph)})`; ctx.beginPath();
        for (let j = 0; j <= 8; j++) { const q = j / 8, yy = y0 - q * a * .28, xx = x0 + Math.sin(q * 5 + t * 1.6 + k * 2) * a * .035; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
        ctx.stroke();
      }
    }
    ctx.restore();
  }
  const P = () => global.Guino.piezas;

  // Una chispa de cuatro puntas (las estrellas grandes, las del juego y las del nombre)
  function chispa(ctx, x, y, R, color, alfa) {
    if (alfa <= 0) return; ctx.save(); ctx.globalAlpha *= alfa; ctx.fillStyle = color; ctx.beginPath();
    ctx.moveTo(x - R, y); ctx.quadraticCurveTo(x, y, x, y - R); ctx.quadraticCurveTo(x, y, x + R, y); ctx.quadraticCurveTo(x, y, x, y + R); ctx.quadraticCurveTo(x, y, x - R, y); ctx.fill(); ctx.restore();
  }

  function pintaFigura(ctx, t, L) {
    const f = S.fig, pts = f.pts.map(p => aPantalla(L, p)), hecha = S.fase === 'hecha', th = hecha ? t - S.tHecha : -1, Q = S.quieto;
    const lw = Math.max(2.5, L.s * .009), r0 = Math.max(4.5, L.s * .019);
    // el destello al acabar: sube en una décima y se apaga en poco más de un segundo
    const fl = hecha && !Q ? eOut(tramo(th, 0, .14)) * (1 - eIO(tramo(th, .14, 1.5))) : 0;
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (hecha) {
      P().halo(ctx, L.cx, L.cy, L.s * (.78 + .2 * fl), '139,232,220', (.11 + .26 * fl) * (Q ? 1 : tramo(th, 0, .3)) * (1 - .25 * (Q ? 0 : Math.sin(t * .8) ** 2)));
      if (fl > 0) P().halo(ctx, L.cx, L.cy, L.s * .55, '255,244,220', .3 * fl);
    }
    // las líneas por hacer, en punteado suave
    if (!hecha) {
      ctx.setLineDash([lw * .3, lw * 2.6]); ctx.strokeStyle = 'rgba(139,232,220,.34)'; ctx.lineWidth = lw * .7;
      f.lineas.forEach(([a, b], i) => { if (S.usadas.has(i)) return; ctx.beginPath(); ctx.moveTo(pts[a].x, pts[a].y); ctx.lineTo(pts[b].x, pts[b].y); ctx.stroke(); });
      ctx.setLineDash([]);
    }
    // el trazo que se deshace
    if (S.fantasma && t - S.tFantasma < .7) {
      const a = 1 - (t - S.tFantasma) / .7; ctx.strokeStyle = `rgba(246,236,217,${.7 * a})`; ctx.lineWidth = lw;
      ctx.beginPath(); S.fantasma.ruta.forEach((v, i) => { const p = pts[v]; i ? ctx.lineTo(p.x, p.y + (1 - a) * L.s * .02) : ctx.moveTo(p.x, p.y); }); ctx.stroke();
    }
    // lo trazado: cada línea nueva crece de una estrella a la otra; al acabar, todas (y al repetir, se encienden una a una)
    const rep = S.tRepite != null ? t - S.tRepite : 99, segs = [];
    if (hecha) f.lineas.forEach(([a, b], n) => segs.push([pts[a], pts[b], rep < 3 && !Q ? tramo(rep, n * .12, n * .12 + .2) : 1]));
    else for (let k = 1; k < S.ruta.length; k++) segs.push([pts[S.ruta[k - 1]], pts[S.ruta[k]], Q ? 1 : eOut(tramo(t - (S.tSeg[k] ?? 0), 0, .22))]);
    const pasada = (w, color, blur) => {
      ctx.strokeStyle = color; ctx.lineWidth = w; ctx.shadowBlur = blur; ctx.shadowColor = 'rgba(139,232,220,.9)'; ctx.beginPath();
      for (const [p, q, k] of segs) { if (k <= 0) continue; ctx.moveTo(p.x, p.y); ctx.lineTo(lerp(p.x, q.x, k), lerp(p.y, q.y, k)); }
      ctx.stroke();
    };
    const vivo = hecha ? .5 + .5 * Math.sin(t * 1.6) : 0;
    pasada(lw * (4.6 + 3 * fl), `rgba(46,196,182,${.13 + .18 * fl + .04 * vivo})`, 0);
    pasada(lw * (2 + 1.4 * fl), `rgba(139,232,220,${.42 + .35 * fl})`, lw * (3 + 2 * vivo));
    pasada(lw * (.9 + .5 * fl), hecha ? '#fffaf0' : '#e9fffb', 0);
    ctx.shadowBlur = 0;
    for (const [p, q, k] of segs) if (k > 0 && k < 1) { const x = lerp(p.x, q.x, k), y = lerp(p.y, q.y, k); P().halo(ctx, x, y, lw * 5, '230,255,250', .8); }   // la punta que avanza
    // la goma: del último punto al dedo
    if (!hecha && S.dedo && S.ruta.length) {
      const p = pts[S.ruta[S.ruta.length - 1]]; ctx.strokeStyle = 'rgba(246,236,217,.5)'; ctx.lineWidth = lw * .6; ctx.setLineDash([lw, lw * 1.4]);
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(S.dedo.x, S.dedo.y); ctx.stroke(); ctx.setLineDash([]);
    }
    // las estrellas: mucho más grandes que las del fondo, con halo y chispa; late la que toca (la de empezar, o las que puedes unir)
    const sal = new Set(salidas(f)), fin = S.ruta.length ? S.ruta[S.ruta.length - 1] : -1;
    const siguientes = new Set(!hecha && fin >= 0 ? libresDe(fin).map(i => f.lineas[i].find(v => v !== fin) ?? fin) : []);
    pts.forEach((p, i) => {
      const enRuta = S.ruta.includes(i) || hecha, empezar = !hecha && !S.ruta.length && sal.has(i) && (S.ayuda || i === salidas(f)[0]);
      const toca = empezar || siguientes.has(i), lat = toca ? (Q ? .6 : .5 + .5 * Math.sin(t * 4.4 + i)) : 0;
      const tw = Q ? 1 : .92 + .08 * Math.sin(t * 1.9 + i * 1.7), rr = r0 * (enRuta ? 1.06 : .92) * tw * (1 + .25 * lat) * (1 + .45 * fl);
      P().halo(ctx, p.x, p.y, r0 * (hecha ? 6 : 4.8) * (1 + .35 * lat + .5 * fl), enRuta && !hecha ? '139,232,220' : '255,238,200', (enRuta ? .42 : .3) + .22 * lat + .3 * fl);
      chispa(ctx, p.x, p.y, rr * (2.5 + 1.1 * lat + 1.5 * fl), '#fff6e2', .5 + .3 * lat);
      const gc = ctx.createRadialGradient(p.x - rr * .25, p.y - rr * .25, 0, p.x, p.y, rr); gc.addColorStop(0, '#ffffff'); gc.addColorStop(.6, '#fff7e4'); gc.addColorStop(1, enRuta && !hecha ? '#bff3ec' : '#ffe9bf');
      ctx.fillStyle = gc; ctx.beginPath(); ctx.arc(p.x, p.y, rr, 0, TAU); ctx.fill();
      // por dónde empezar: un aro que se abre (suave al principio; más claro si ya te has quedado sin camino)
      if (empezar) {
        const q = Q ? .35 : (t * .9 + i * .13) % 1;
        P().aro(ctx, p.x, p.y, r0 * lerp(1.6, 4.2, q), lw * .5, { color: C.turqClaro, alfa: (S.ayuda ? .9 : .6) * (1 - q) });
      }
      if (!hecha && i === fin) P().aro(ctx, p.x, p.y, r0 * 2.5, lw * .55, { color: C.turqClaro, alfa: .9 });
    });
    // el cursor del mando
    if (!hecha && S.mando && S.cursor != null) {
      const p = pts[S.cursor], sh = S.tNo != null && t - S.tNo < .4 ? Math.sin((t - S.tNo) * 60) * L.s * .01 * (1 - (t - S.tNo) / .4) : 0;
      P().aro(ctx, p.x + sh, p.y, r0 * 3.4, lw * .7, { color: C.crema, alfa: .9 });
    }
    ctx.restore();
    // el nombre, grande y redondo, y la frase
    if (hecha) {
      const an = Q ? tramo(th, .9, 1.2) : tramo(th, .9, 1.6), af = tramo(th, 1.6, 2.4);
      nombre(ctx, f.nombre, L.cx, L.yNombre + (1 - eOut(an)) * L.u * .025, L.v ? Math.max(30, L.W * .085) : Math.max(34, L.u * .072), an, t, L);
      frase(ctx, fraseDe(S.noche), L.cx, L.yFrase + (L.v ? L.u * .02 : L.u * .012), Math.max(16, L.u * .03), af, S.W * (L.v ? .86 : .6));
    }
  }
  function nombre(ctx, txt, x, y, px, alfa, t, L) {
    if (alfa <= 0) return; ctx.save(); ctx.font = `800 ${px}px ${FUENTE}`;
    const max = L.W * (L.v ? .8 : .7), w0 = ctx.measureText(txt).width; if (w0 > max) { px *= max / w0; ctx.font = `800 ${px}px ${FUENTE}`; }
    const w = ctx.measureText(txt).width;
    ctx.globalAlpha = alfa; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(46,196,182,.6)'; ctx.shadowBlur = px * .7; ctx.fillStyle = C.crema; ctx.fillText(txt, x, y);
    ctx.shadowColor = 'rgba(3,12,16,.6)'; ctx.shadowBlur = px * .15; ctx.shadowOffsetY = px * .05; ctx.fillText(txt, x, y);
    ctx.restore();
    const tw = S.quieto ? 1 : .75 + .25 * Math.sin(t * 2.1);
    chispa(ctx, x - w / 2 - px * .62, y - px * .12, px * .26 * tw, ORO, alfa); chispa(ctx, x + w / 2 + px * .62, y - px * .12, px * .26 * (1.75 - tw), ORO, alfa);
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
