// Guiño: el menú, la estantería de los juegos.
// La idea: cada juego es un ojo. El elegido está despierto, redondo y en turquesa; los de los lados, medio dormidos.
// Moverse despierta al siguiente; entrar es un guiño y el ojo se abre hasta llenar la pantalla.
// Los juegos por abrir van envueltos en el papel de flores: con moño, el que ya se puede desenvolver; dormido, el que aún no ha llegado.
//
// Como el encendido, todo sale de funciones que no guardan nada:
//   Menu.pinta(ctx, w, h, E, t)        dibuja el instante t a partir del estado E (lo lleva index.html)
//   Menu.suena(kit, t0, nombre, datos) apunta un sonido en cualquier AudioContext (vivo o sin altavoz)
// Así la página, los clips y la tira enseñan y suenan exactamente igual.
(function (global) {
  'use strict';
  const G = global.Guino, P = G.piezas, COL = G.COL;
  const TAU = Math.PI * 2, PI = Math.PI;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, p) => a + (b - a) * p;
  const tramo = (t, a, b) => clamp((t - a) / (b - a));
  const eOut = p => 1 - Math.pow(1 - p, 3);
  const eIn = p => p * p * p;
  const eIO = p => (p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  const eBack = (p, s = 1.7) => 1 + (s + 1) * Math.pow(p - 1, 3) + s * Math.pow(p - 1, 2);

  const DUR = { llegada: 1.4, mueve: .34, abre: 1.25, entra: 1.45 };
  const APAGADO = '#2a6f73';   // el aro de un ojo que no es el elegido

  // ---------- dónde va cada cosa ----------
  function disp(w, h, mg = {}) {
    const v = h > w * 1.05, u = Math.min(w, h), b = Math.max(14, u * .035);
    const sup = b + (mg.sup || 0), izq = b + (mg.izq || 0), der = b + (mg.der || 0), inf = b + (mg.inf || 0);
    const R = v ? Math.min(w * .34, h * .21) : Math.min(h * .27, w * .19);
    const cx = w / 2, cy = v ? h * .45 : h * .45;
    const rl = clamp(u * .026, 9.5, 19);                              // radio de los aros del logotipo en su esquina
    const logo = v ? { x: cx, y: sup + rl * 1.3 } : { x: izq + rl * 2.6, y: sup + rl * 1.3 };
    const sal = clamp(u * .034, 13, 24);
    const saludo = v ? { x: cx, y: logo.y + rl * 1.3 + sal * 1.5, al: 'center' }   // (sin la palabra bajo los aros: el saludo sube a su sitio)
      : { x: w - der, y: logo.y + rl * .3, al: 'right' };
    return { v, u, R, cx, cy, D1: v ? R * 1.5 : R * 1.78, D2: R * .95, rl, logo, sal, saludo, letra: R * .3, yNombre: cy + R * 1.4, yPuntos: h - inf - u * .03 };
  }

  // Dónde van el nombre y la línea de «dónde os quedasteis», cuando el juego ha dejado una (y dónde acaba la línea por abajo).
  const lineaEn = L => { const nombre = L.yNombre - L.letra * .3, linea = nombre + L.letra * .9; return { nombre, linea, fin: linea + L.letra * .25 }; };

  // ---------- la posición en la estantería ----------
  function posEn(E, t) {
    if (E.arrastre != null) return E.arrastre;
    return lerp(E.pos.de, E.pos.a, eBack(tramo(t, E.pos.t0, E.pos.t0 + DUR.mueve), 1.25));
  }
  function ir(E, t, i) { E.pos = { de: posEn(E, t), a: i, t0: t }; E.sel = i; }
  const acepta = (E, t) => E.tEntra == null && (!E.llegada || t - E.tLlegada > .8);

  // ---------- el fondo, según la hora ----------
  function ambiente(hora) {
    if (hora >= 21 || hora < 6.5) return { c0: '#12333f', c1: '#0a1e26', estrellas: 1, luz: .85 };     // noche: el mismo fondo del encendido
    if (hora < 12) return { c0: '#236069', c1: '#103844', estrellas: 0, luz: 1.2 };                      // mañana: más claro
    if (hora < 19) return { c0: '#1a4d58', c1: '#0c2c37', estrellas: 0, luz: 1 };                        // tarde
    return { c0: '#3b3663', c1: '#161b38', estrellas: .5, luz: .95 };                                    // anochecer: malva
  }
  function fondo(ctx, w, h, E, t, L, pos) {
    const am = ambiente(E.hora), base = ctx.globalAlpha, u = L.u;
    P.radial(ctx, w, h, am.c0, am.c1, L.cx, L.cy);
    // dos aros enormes, casi invisibles, que se mecen
    ctx.save(); ctx.globalAlpha = base * .05;
    P.aro(ctx, w * .08 + Math.sin(t * .05) * u * .02, h * 1.02, u * .6, u * .1, { color: COL.turqClaro });
    P.aro(ctx, w * .96, h * .02 + Math.cos(t * .04) * u * .02, u * .4, u * .07, { color: COL.turqClaro });
    ctx.restore();
    if (am.estrellas > 0) {
      const rnd = P.azar(7); ctx.save(); ctx.fillStyle = '#fff3d6';
      for (let i = 0; i < 46; i++) {
        const sx = rnd() * w, sy = rnd() * h * .92, r = u * (.0014 + rnd() * .0026), f = rnd() * TAU, v = .6 + rnd();
        ctx.globalAlpha = base * am.estrellas * (.12 + .42 * (.5 + .5 * Math.sin(t * v * 1.3 + f))); ctx.beginPath(); ctx.arc(sx, sy, r, 0, TAU); ctx.fill();
      }
      ctx.restore();
    }
    // la luz del juego elegido tiñe la habitación
    E.items.forEach((it, i) => {
      const a = clamp(1 - Math.abs(i - pos)); if (a <= 0) return;
      const juego = it.tipo === 'juego';
      ctx.save(); ctx.globalAlpha = base; P.halo(ctx, L.cx, L.cy, L.R * 2.9, juego ? it.luz : '244,231,207', (juego ? .17 : .08) * a * am.luz); ctx.restore();
    });
    if (E.navidad) {
      const rnd = P.azar(24); ctx.save(); ctx.fillStyle = COL.nieve;
      for (let i = 0; i < 34; i++) {
        const x0 = rnd() * w, y0 = rnd() * h, v = h * (.035 + rnd() * .05), f = rnd() * TAU, r = u * (.0019 + rnd() * .0032);
        ctx.globalAlpha = base * .55 * (.5 + rnd() * .5);
        ctx.beginPath(); ctx.arc(x0 + Math.sin(t * .8 + f) * u * .026, (y0 + v * t) % (h + 20) - 10, r, 0, TAU); ctx.fill();
      }
      ctx.restore();
    }
  }

  // ---------- el logotipo: los dos aros y la palabra, a cualquier tamaño ----------
  function logo(ctx, x, y, R, o = {}) {
    const gr = R * .42, d = R * 1.36, kI = o.kIzq ?? 1, kD = o.kDer ?? 1;
    P.aro(ctx, x - d, y, R, gr, { k: kI, curva: -1 });
    P.aro(ctx, x + d, y - (o.guino ? (1 - Math.min(kD, 1)) * R * .07 : 0), R, gr, { k: kD, curva: o.guino ? 1 : -1 });
    if (o.nieve > 0) P.gorroNieve(ctx, x - d, y, R, gr, kI, -1, o.nieve);
    P.letras(ctx, x, y + R * 2.85, R * .6, COL.crema, () => ({ a: 1, punto: o.nieve > 0 ? P.mezcla(COL.crema, COL.rojo, o.nieve) : null }));
  }

  // ---------- un ojo de la estantería ----------
  function trazoOjo(ctx, R, k, curva) {
    const kk = Math.max(0, k), ex = 1 - .1 * (1 - Math.min(kk, 1)); ctx.beginPath();
    for (let i = 0, N = 64; i <= N; i++) {
      const a = i / N * TAU, px = R * Math.cos(a), py = R * Math.sin(a) * kk + P.ycurva(px, R, kk, curva);
      if (i) ctx.lineTo(px * ex, py); else ctx.moveTo(px * ex, py);
    }
    ctx.closePath();
  }
  function portada(ctx, it, r, t, sel, ta) {
    if (!it.img) { ctx.fillStyle = '#1d4a54'; ctx.fillRect(-r * 1.2, -r * 1.2, r * 2.4, r * 2.4); return; }
    const z = 1.1 + (ta != null ? .16 * (1 - eOut(tramo(ta, .42, 1.2))) : 0), s = 2 * r * z;
    ctx.drawImage(it.img, -s / 2 + Math.sin(t * .23) * r * .035 * sel, -s / 2 + Math.cos(t * .19) * r * .03 * sel, s, s);
  }
  function envoltorio(ctx, r, ta) {
    const pap = P.papel(340, 340, 2), esc = P.escala(ctx), ab = ta == null ? 0 : eIO(tramo(ta, .42, 1.0)), s = ta == null ? 0 : eIn(tramo(ta, .06, .5));
    if (ab < 1) {
      const m = pap.height / 2;
      ctx.save(); if (ab > 0) { ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = r * .16 * esc; }
      ctx.drawImage(pap, 0, 0, pap.width, m, -r * 1.02, -r * 1.02 - ab * r * 1.2, r * 2.04, r * 1.02);
      ctx.drawImage(pap, 0, m, pap.width, m, -r * 1.02, ab * r * 1.2, r * 2.04, r * 1.02);
      ctx.restore();
    }
    if (s < 1) {
      const bw = r * .3, v = s * r * 1.4, L = r * 1.15;
      P.cinta(ctx, -bw / 2, -L - v, bw, L, true); P.cinta(ctx, -bw / 2, v, bw, L, true);
      P.cinta(ctx, -L - v, -bw / 2, L, bw, false); P.cinta(ctx, v, -bw / 2, L, bw, false);
    }
  }
  // El moño: dos lazadas, que son dos aros, como en Lazo. Da un botecito para que apetezca tirar de él.
  function mono(ctx, x, y, r, t, sel, ta) {
    const R = r * .27, gr = R * .36, esc = P.escala(ctx), s = ta == null ? 0 : eIn(tramo(ta, .02, .46));
    const f = (t % 2.6) / .6, bote = ta == null && f < 1 ? Math.sin(PI * f) * Math.abs(Math.cos(PI * f * 2)) * sel : 0;
    ctx.save(); ctx.globalAlpha *= 1 - s; ctx.translate(x, y - bote * R * .55 - s * r * 1.1); ctx.rotate(s * .5);
    for (const lado of [-1, 1]) {
      ctx.save(); ctx.translate(lado * R * .1, R * .15); ctx.rotate(-lado * (.52 + bote * .12));
      ctx.shadowColor = 'rgba(70,35,10,.3)'; ctx.shadowBlur = R * .12 * esc; ctx.shadowOffsetY = R * .05 * esc;
      const tw = R * .42, L = R * 1.6; ctx.fillStyle = COL.turqOsc;
      ctx.beginPath(); ctx.moveTo(-tw / 2, 0); ctx.lineTo(tw / 2, 0); ctx.lineTo(tw / 2, L); ctx.lineTo(0, L - tw * .55); ctx.lineTo(-tw / 2, L); ctx.closePath(); ctx.fill(); ctx.restore();
    }
    for (const lado of [-1, 1]) {
      ctx.save(); ctx.shadowColor = 'rgba(70,35,10,.3)'; ctx.shadowBlur = R * .14 * esc; ctx.shadowOffsetY = R * .06 * esc;
      P.aro(ctx, lado * R, -R * .34, R * .86, gr, { rot: -lado * (.34 - bote * .1), sy: .74 }); ctx.restore();
    }
    const an = R * .66, al = R * .74; ctx.shadowColor = 'rgba(70,35,10,.35)'; ctx.shadowBlur = R * .1 * esc; ctx.shadowOffsetY = R * .04 * esc;
    ctx.fillStyle = COL.turqOsc; P.redondo(ctx, -an / 2, -al / 2 - R * .04, an, al, an * .32); ctx.fill();
    ctx.shadowColor = 'transparent'; ctx.fillStyle = 'rgba(255,255,255,.22)'; P.redondo(ctx, -an * .3, -al * .38 - R * .04, an * .22, al * .76, an * .1); ctx.fill();
    ctx.restore();
  }
  // o: sel (0 a 1, cuánto es el elegido), t, curva, abre (segundos desde que se empezó a desenvolver, o null), alfa, suelo
  function lente(ctx, it, x, y, r, k, o) {
    const gr = r * .15, ta = o.abre, envuelto = it.tipo !== 'juego' || ta != null, kk = Math.min(Math.max(k, 0), 1);
    ctx.save(); ctx.globalAlpha *= o.alfa ?? 1;
    if (o.suelo > 0) { ctx.save(); ctx.translate(x, y + r * kk + r * .2); ctx.scale(1, .075); ctx.globalAlpha *= o.suelo; P.halo(ctx, 0, 0, r * .95, '2,10,14', .45); ctx.restore(); }
    ctx.save(); ctx.translate(x, y); trazoOjo(ctx, r, k, o.curva); ctx.clip();
    if (!envuelto || ta != null) portada(ctx, it, r, o.t, o.sel, ta);
    if (envuelto) envoltorio(ctx, r, ta);
    const g = ctx.createLinearGradient(0, -r * kk, 0, -r * kk + r * .7); g.addColorStop(0, 'rgba(4,16,22,.26)'); g.addColorStop(1, 'rgba(4,16,22,0)');   // la sombra del párpado
    ctx.fillStyle = g; ctx.fillRect(-r * 1.1, -r * 1.3, r * 2.2, r * 2.6);
    const penumbra = .5 * (1 - o.sel) + (it.tipo === 'dormido' ? .2 : 0);
    if (penumbra > 0) { ctx.fillStyle = `rgba(6,22,28,${penumbra})`; ctx.fillRect(-r * 1.1, -r * 1.3, r * 2.2, r * 2.6); }
    ctx.restore();
    P.aro(ctx, x, y, r, gr, { k, curva: o.curva, color: P.mezcla(APAGADO, COL.turq, o.sel), brillo: o.sel * r * .14 });
    if (it.url && envuelto && (ta == null || ta < .5)) mono(ctx, x, y, r, o.t, o.sel, ta);
    ctx.restore();
  }
  // La chapa de «entrar»: un triángulo si se juega con el dedo; los cuatro botones del mando si hay mando.
  function chapa(ctx, x, y, r, t, mando, alfa) {
    if (alfa <= 0) return;
    const an = PI * .25, bx = x + Math.cos(an) * r, by = y + Math.sin(an) * r, br = r * .2 * (1 + .05 * Math.sin(t * TAU / 1.7)), esc = P.escala(ctx);
    ctx.save(); ctx.globalAlpha *= alfa; ctx.translate(bx, by);
    ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = br * .5 * esc; ctx.shadowOffsetY = br * .12 * esc;
    ctx.fillStyle = COL.crema; ctx.beginPath(); ctx.arc(0, 0, br, 0, TAU); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.fillStyle = '#0f3540';
    if (!mando) { const s = br * .46; ctx.beginPath(); ctx.moveTo(-s * .62, -s); ctx.lineTo(s * 1.05, 0); ctx.lineTo(-s * .62, s); ctx.closePath(); ctx.lineJoin = 'round'; ctx.lineWidth = br * .14; ctx.strokeStyle = '#0f3540'; ctx.stroke(); ctx.fill(); }
    else [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([px, py], i) => {
      const late = 1 + .22 * Math.pow(Math.max(0, Math.sin(t * TAU / 1.7 - i * PI / 2)), 6);
      ctx.beginPath(); ctx.arc(px * br * .44, py * br * .44, br * .2 * late, 0, TAU); ctx.fill();
    });
    ctx.restore();
  }
  function texto(ctx, txt, x, y, px, alfa, o = {}) {
    if (alfa <= 0 || !txt) return; const esc = P.escala(ctx);
    ctx.save(); ctx.globalAlpha *= alfa; ctx.font = `${o.peso || 700} ${px}px ${P.FUENTE}`; ctx.textAlign = o.al || 'center'; ctx.textBaseline = 'middle';
    ctx.shadowColor = `rgba(3,12,16,${o.sombra ?? .6})`; ctx.shadowBlur = px * .28 * esc; ctx.shadowOffsetY = px * .05 * esc; ctx.fillStyle = COL.crema; ctx.fillText(txt, x, y); ctx.restore();
  }

  // =====================================================================
  // El cuadro entero
  // =====================================================================
  function pinta(ctx, w, h, E, t) {
    const L = disp(w, h, E.margen), n = E.items.length, pos = posEn(E, t);
    const ll = E.llegada ? t - E.tLlegada : 99, te = E.tEntra == null ? -1 : t - E.tEntra, tv = E.tVuelta == null ? 99 : t - E.tVuelta;
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip();

    // Por debajo, el último cuadro del encendido, mientras el fondo del menú lo tapa.
    const fa = tramo(ll, 0, .32);
    if (fa < 1) G.pinta(ctx, w, h, E.llegada.cand, E.llegada.t + ll, E.llegada.oc, E.llegada.nav);
    ctx.save(); ctx.globalAlpha = fa; fondo(ctx, w, h, E, t, L, pos); ctx.restore();

    const sale = te < 0 ? 1 : 1 - tramo(te, .3, .62);                 // al entrar, todo lo demás se aparta
    const crece = te < 0 ? 0 : eIn(tramo(te, .4, 1.15));              // y el ojo elegido se abre hasta llenar la pantalla
    const topeX = E.tTope == null ? 0 : -E.dirTope * L.R * .13 * Math.sin(PI * tramo(t - E.tTope, 0, .3));

    // Los ojos, del más lejano al elegido.
    const orden = E.items.map((_, i) => i).sort((a, b) => Math.abs(b - pos) - Math.abs(a - pos));
    for (const i of orden) {
      const it = E.items[i], dist = i - pos, a = Math.abs(dist); if (a > 2.7) continue;
      const sel = eIO(clamp(1 - a)), dormido = it.tipo === 'dormido', elegido = i === E.sel;
      let x = L.cx + Math.sign(dist) * (a <= 1 ? L.D1 * a : L.D1 + (a - 1) * L.D2) + topeX, y = L.cy + (1 - sel) * L.R * .05;
      let r = a <= 1 ? lerp(L.R * .52, L.R, sel) : lerp(L.R * .52, L.R * .4, clamp(a - 1));
      let k = lerp(dormido ? .36 : .48, dormido ? .62 : 1, sel), curva = -1, alfa = a > 1 ? lerp(1, .5, clamp(a - 1)) : 1;
      if (ll < DUR.llegada + .3) {                                    // la llegada: asoman de uno en uno, y el elegido abre el ojo
        const ap = tramo(ll, .55 + a * .09, .95 + a * .09);
        alfa *= clamp(ap * 2.4); r *= lerp(.6, 1, eBack(ap, 1.6)); k *= lerp(.1, 1, eBack(tramo(ll, .62 + a * .09, 1.08 + a * .09), 1.9));
      }
      if (elegido && E.tNo != null && t - E.tNo < .8) {               // «aún no»: intenta abrirse y dice que no
        const tn = t - E.tNo; x += L.R * .055 * Math.sin(TAU * 3.2 * tn) * Math.exp(-4.5 * tn); k += .17 * Math.sin(PI * tramo(tn, 0, .42));
      }
      if (elegido && tv < .5) r *= 1 + .05 * Math.sin(PI * tramo(tv, 0, .45));
      if (elegido && te < 0) r *= 1 + .008 * Math.sin(t * TAU / 4.2);
      if (te >= 0) {
        if (elegido) {
          if (te < .36) { k = Math.min(k, 1) * P.guinar(te, 0, .07, .1, .17); curva = 1; }
          r = lerp(r, Math.hypot(w, h) * .58, crece); x = lerp(x, w / 2, crece); y = lerp(y, h / 2, crece);
        } else alfa *= sale;
      }
      const ta = E.tAbre[it.id] != null && t - E.tAbre[it.id] < DUR.abre ? t - E.tAbre[it.id] : null;
      lente(ctx, it, x, y, r, k, { sel, t, curva, abre: ta, alfa, suelo: (1 - crece) * (.45 + .55 * sel) });
      if (it.tipo === 'juego' && ta == null && te < 0) chapa(ctx, x, y, r, t, E.mando, tramo(sel, .75, 1) * tramo(ll, 1.0, 1.3));
    }

    // Al entrar: la portada llena la pantalla y se oscurece por abajo para que se lea el nombre.
    if (crece > 0) {
      const g = ctx.createLinearGradient(0, L.yNombre - L.letra * 2.4, 0, h); g.addColorStop(0, 'rgba(4,14,18,0)'); g.addColorStop(1, `rgba(4,14,18,${.72 * crece})`);
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    }

    // El nombre del elegido.
    E.items.forEach((it, i) => {
      if (it.tipo !== 'juego') return;
      let al = clamp(1 - Math.abs(i - pos) * 2.4) * tramo(ll, .95, 1.3);
      if (E.tAbre[it.id] != null) al *= tramo(t - E.tAbre[it.id], .85, 1.2);
      if (te >= 0 && i !== E.sel) al *= sale;
      // debajo, si el juego la ha dejado, la línea de dónde os quedasteis (p. ej. «Expediente abierto · capítulo 2 de 4»);
      // entonces el nombre sube un poco, para que la línea no pise los puntos
      const yN = it.linea ? lineaEn(L).nombre : L.yNombre;
      texto(ctx, it.nombre, L.cx + (i - pos) * L.R * .6 + topeX, yN, L.letra, al);
      if (it.linea) texto(ctx, it.linea, L.cx + (i - pos) * L.R * .6 + topeX, lineaEn(L).linea, L.letra * .4, al * .78, { peso: 600, sombra: .45 });
    });

    // Lo próximo que llega (llega: en juegos.js): debajo de la caja cerrada, la fecha y cuánto falta.
    E.items.forEach((it, i) => {
      if (it.tipo !== 'dormido' || !it.cartel) return;
      let al = clamp(1 - Math.abs(i - pos) * 2.4) * tramo(ll, .95, 1.3); if (te >= 0) al *= sale;
      if (al <= 0) return;
      const x = L.cx + (i - pos) * L.R * .6 + topeX;
      texto(ctx, it.cartel, x, lineaEn(L).nombre, L.letra * .62, al * .92);
      if (it.faltan) texto(ctx, it.faltan, x, lineaEn(L).linea, L.letra * .4, al * .7, { peso: 600, sombra: .45 });
    });

    // Los puntos: cuántos hay y por cuál vas. Hueco, el que aún no ha llegado.
    const pa = tramo(ll, 1.0, 1.35) * sale, pr = L.u * .0085, paso = pr * 4.4;
    if (pa > 0 && n > 1) {                                                   // con un juego solo, ninguno
      ctx.save(); ctx.globalAlpha *= pa;
      E.items.forEach((it, i) => {
        const s = clamp(1 - Math.abs(i - pos)), px = L.cx + (i - (n - 1) / 2) * paso;
        ctx.globalAlpha = pa * lerp(.4, 1, s); ctx.fillStyle = ctx.strokeStyle = P.mezcla(COL.crema, COL.turq, s); ctx.lineWidth = pr * .5;
        P.redondo(ctx, px - pr * (1 + s * .9), L.yPuntos - pr, pr * 2 * (1 + s * .9), pr * 2, pr);
        if (it.tipo === 'dormido' && s < .5) ctx.stroke(); else ctx.fill();
      });
      ctx.restore();
    }
    // Mientras carga el juego: dos aros pequeños que parpadean por turnos.
    if (te > 1.0) {
      ctx.save(); ctx.globalAlpha *= tramo(te, 1.0, 1.3);
      for (const lado of [-1, 1]) P.aro(ctx, L.cx + lado * pr * 2.6, L.yPuntos, pr * 1.7, pr * .75, { k: .25 + .75 * Math.abs(Math.sin(te * 2.6 + (lado > 0 ? 1.1 : 0))), color: COL.crema });
      ctx.restore();
    }

    // El saludo.
    if (E.saludo) texto(ctx, E.saludo, L.saludo.x, L.saludo.y, L.sal, .66 * tramo(ll, 1.05, 1.45) * sale, { peso: 600, al: L.saludo.al, sombra: .25 });

    // El logotipo: viaja del centro a su esquina, parpadea de vez en cuando y guiña al entrar.
    const m0 = G.medidas(w, h), q = eIO(tramo(ll, .24, .98));
    let kI = 1, kD = 1, guino = false;
    const ph = (t - E.tLlegada + 2.4) % 5.8; if (ll > DUR.llegada && ph < .2) kI = kD = 1 - Math.sin(PI * ph / .2) * .96;
    if (tv < .3) kI = kD = 1 - Math.sin(PI * tramo(tv, .04, .26)) * .96;
    const tg = te >= 0 ? te : E.tGuino != null ? t - E.tGuino : -1;
    if (tg >= 0 && tg < .5) { kD = P.guinar(tg, 0, .07, .11, .18); kI = 1 + .06 * Math.sin(PI * tramo(tg, 0, .36)); guino = true; }
    const nieve = !E.navidad ? 0 : E.llegada && !E.llegada.nav ? tramo(ll, .95, 1.7) : 1;   // si el encendido no venía nevado, la nieve le cae después
    ctx.save(); ctx.globalAlpha *= sale;
    logo(ctx, lerp(m0.cx, L.logo.x, q), lerp(m0.cy, L.logo.y, q), lerp(m0.R, L.rl, q), { kIzq: kI, kDer: kD, guino, nieve });
    ctx.restore();
    ctx.restore();
  }
  // ¿Dónde ha caído el dedo? 'elegido', 'izquierda', 'derecha', 'logo' o nada.
  function donde(w, h, E, x, y) {
    const L = disp(w, h, E.margen), dx = x - L.cx, dy = y - L.cy;
    if (Math.hypot(dx, dy) < L.R * 1.14) return 'elegido';
    if (Math.abs(dy) < L.R * 1.5 && Math.abs(dx) > L.R * .9) return dx < 0 ? 'izquierda' : 'derecha';
    if (Math.abs(x - L.logo.x) < L.rl * 3.6 && y > L.logo.y - L.rl * 2.2 && y < L.logo.y + L.rl * 3.8) return 'logo';
    return null;
  }

  // =====================================================================
  // El sonido. Sale de las notas del encendido de Despierta: re, la y si (más el fa sostenido, que cae entre medias).
  // Con la misma caja de campanas, cuerdas y soplos que guino.js.
  // =====================================================================
  const RE = 587.33, FA = 739.99, LA = 880, SI = 987.77;
  const ESCALA = [RE, FA, LA, SI, RE * 2, FA * 2, LA * 2];             // cada sitio de la estantería tiene su nota: a la derecha, más aguda
  const kit = (ac, destino) => P.caja(ac, destino, .14, .9);
  const SON = {
    // moverse: una cuerda pellizcada, corta, con la nota del sitio al que llegas
    mueve(k, t, d) { k.pellizco(t, ESCALA[clamp(d.i || 0, 0, ESCALA.length - 1)], { g: .22, tau: .1 }); k.ruido(t, .02, { f1: 3200, Q: 2, g: .045, ataque: .001 }); },
    // tope: un golpecito sordo y grave; no hay más
    tope(k, t) { k.golpe(t, 170, 105, .09, .32); },
    // aún no: dos cuerdas bajitas, la segunda más grave (la, fa sostenido), como quien dice «to-davía»
    no(k, t) { k.pellizco(t, LA / 2, { g: .22, tau: .09 }); k.pellizco(t + .13, FA / 2, { g: .22, tau: .13 }); },
    // entrar: el «tic» del párpado, las dos campanas del encendido juntas (re y la), el si con su re grave, y un soplo que sube mientras el ojo se abre
    entra(k, t) {
      k.tic(t + .01); k.campana(t + .07, RE, { g: .2, tau: .22 }); k.campana(t + .07, LA, { g: .17, tau: .2 });
      k.campana(t + .36, SI, { g: .25, tau: .42 }); k.campana(t + .36, RE / 2, { g: .12, tau: .3, brillo: .05 });
      k.ruido(t + .4, .75, { f1: 320, f2: 2600, Q: 1.2, g: .1, ataque: .5 }); k.golpe(t + 1.12, 120, 55, .2, .36);
    },
    // desenvolver: Lazo en pequeño. Tirón de cuerda, la cinta que resbala, el papel que cruje, tres notas de arpa (sol, re, si) y una campanita
    abre(k, t) {
      k.pellizco(t + .02, 196, { g: .28, tau: .12 }); k.ruido(t + .08, .42, { f1: 1200, f2: 4800, Q: 1.1, g: .16, ataque: .18 });
      for (let i = 0; i < 4; i++) k.ruido(t + .44 + i * .1 + (i % 3) * .015, .08, { tipo: 'highpass', f1: 3500, f2: 5200, Q: .7, g: .06, ataque: .005, desfase: i * .21 });
      k.arpa(t + .74, 392, .22); k.arpa(t + .84, RE, .2); k.arpa(t + .94, SI, .18); k.campana(t + 1.08, RE * 2, { g: .13, tau: .3 });
    },
    // llegar al menú: una cuerda muy suave por cada sitio, de izquierda a derecha, mientras asoman
    llegada(k, t, d) { for (let i = 0; i < Math.min(d.n || 0, ESCALA.length); i++) k.pellizco(t + .56 + Math.abs(i - (d.sel || 0)) * .09, ESCALA[i], { g: .12, tau: .09 }); },
    // volver de un juego: dos campanas que bajan (la, re): «ya estás en casa»
    vuelta(k, t) { k.campana(t, LA, { g: .15, tau: .24 }); k.campana(t + .16, RE, { g: .2, tau: .4 }); },
    // tocar el logotipo: guiña. El «tic» y un si agudo y corto
    guino(k, t) { k.tic(t + .01, .7); k.campana(t + .2, SI, { g: .16, tau: .22 }); },
  };
  function suena(k, t0, nombre, datos) { SON[nombre](k, t0, datos || {}); }

  global.Menu = { DUR, ESCALA, disp, lineaEn, posEn, ir, acepta, ambiente, pinta, donde, kit, suena, sonidos: Object.keys(SON) };
})(typeof window !== 'undefined' ? window : globalThis);
