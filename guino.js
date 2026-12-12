// Guiño: el encendido de la consola. Cuatro candidatas y una variante de Navidad.
// Todo sale de dos funciones puras:
//   Guino.pinta(ctx, w, h, candidata, t, ocio, navidad)   dibuja el instante t (t < 0: dormida, esperando el toque)
//   Guino.sonido(ac, destino, t0, candidata, navidad)     apunta el sonido en cualquier AudioContext (vivo o sin altavoz)
// Así la página, los clips y la tira enseñan exactamente lo mismo. Sin archivos ajenos: el sonido se sintetiza aquí.
(function (global) {
  'use strict';
  const TAU = Math.PI * 2, PI = Math.PI;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, p) => a + (b - a) * p;
  const tramo = (t, a, b) => clamp((t - a) / (b - a));
  const eOut = p => 1 - Math.pow(1 - p, 3);
  const eIn = p => p * p * p;
  const eIO = p => (p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  const eBack = (p, s = 1.7) => 1 + (s + 1) * Math.pow(p - 1, 3) + s * Math.pow(p - 1, 2);
  function azar(s) {
    return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  function mezcla(a, b, p) { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], p))).join(',')})`; }

  const COL = {
    turq: '#2ec4b6', turqClaro: '#8be8dc', turqOsc: '#1e9f93', crema: '#f6ecd9', papel: '#f4e7cf', tinta: '#5b4636',
    rojo: '#d8452f', nocheC: '#12333f', nocheB: '#0a1e26', nieve: '#f3fbff',
  };
  const FUENTE = 'ui-rounded, "SF Pro Rounded", "Arial Rounded MT Bold", "Nunito", system-ui, sans-serif';

  // ---------- medidas comunes ----------
  function medidas(w, h) {
    const R = Math.min(Math.min(w, h) * .105, w * .14, h * .13);
    return { R, gr: R * .42, d: R * 1.36, cx: w / 2, cy: h * .42, X: R * .6, base: h * .42 + R * 2.85 };
  }
  const escala = ctx => Math.abs(ctx.getTransform().a) || 1;

  // ---------- el aro que es un ojo ----------
  // k: 1 abierto, 0 cerrado. curva: +1 se cierra en arco de sonrisa (el guiño), -1 en arco de sueño.
  function ycurva(x, R, k, curva) { const q = 1 - (x / R) * (x / R); return -curva * (1 - Math.min(k, 1)) * R * .3 * (q - .5); }
  function aro(ctx, x, y, R, gr, o = {}) {
    const k = Math.max(0, o.k ?? 1), curva = o.curva ?? 1, ex = 1 - .1 * (1 - Math.min(k, 1));
    ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); ctx.scale(o.sx ?? 1, o.sy ?? 1);
    ctx.globalAlpha *= o.alfa ?? 1; ctx.strokeStyle = o.color || COL.turq; ctx.lineWidth = gr; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (o.brillo) { ctx.shadowColor = o.colorBrillo || COL.turqClaro; ctx.shadowBlur = o.brillo * escala(ctx); }
    ctx.beginPath();
    for (let i = 0, N = 72; i <= N; i++) {
      const a = i / N * TAU, px = R * Math.cos(a), py = R * Math.sin(a) * k + ycurva(px, R, k, curva);
      if (i) ctx.lineTo(px * ex, py); else ctx.moveTo(px * ex, py);
    }
    ctx.closePath(); ctx.stroke(); ctx.restore();
  }
  // Un guiño: baja, aguanta y sube. Devuelve k.
  function guinar(t, t0, c = .08, p = .11, a = .18, rebote = true) {
    if (t < t0) return 1;
    if (t < t0 + c) { const q = tramo(t, t0, t0 + c); return 1 - q * q; }
    if (t < t0 + c + p) return 0;
    const q = tramo(t, t0 + c + p, t0 + c + p + a); return rebote ? eBack(q, 2.2) : eOut(q);
  }

  // ---------- la palabra «Guiño», de un solo trazo, del mismo grosor que los aros ----------
  // Fuera (Alejandro, 12-12: «no sé ni si hace falta ponerlo»): ni en el encendido ni en la esquina del menú.
  // Los aros, sus animaciones y el sonido no cambian. Para volver a ponerla: PALABRA = true.
  const PALABRA = false;
  const LET = [0, 1.76, 2.9, 3.26, 4.36], ANCHO = 5.36, CENTRO = [[.7, -.7], [.39, -.5], [0, -.6], [.39, -.5], [.5, -.5]];
  function letras(ctx, cx, base, X, color, est) {
    if (!PALABRA) return;
    ctx.save(); ctx.translate(cx - ANCHO * X / 2, base); ctx.scale(X, X);
    ctx.lineWidth = .25; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = color; ctx.fillStyle = color;
    for (let i = 0; i < 5; i++) {
      const e = est(i); if (!e || e.a <= 0) continue;
      ctx.save(); ctx.globalAlpha *= clamp(e.a); ctx.translate(LET[i], e.dy || 0);
      const s = e.s ?? 1, c = CENTRO[i]; if (s !== 1) { ctx.translate(c[0], c[1]); ctx.scale(s, s); ctx.translate(-c[0], -c[1]); }
      ctx.beginPath();
      if (i === 0) { ctx.arc(.7, -.7, .7, -.72, 0, true); ctx.lineTo(.78, -.7); }
      if (i === 1) { ctx.moveTo(0, -1); ctx.lineTo(0, -.39); ctx.arc(.39, -.39, .39, PI, 0, true); ctx.lineTo(.78, -1); ctx.lineTo(.78, 0); }
      if (i === 2) { ctx.moveTo(0, -1); ctx.lineTo(0, 0); }
      if (i === 3) { ctx.moveTo(0, 0); ctx.lineTo(0, -1); ctx.moveTo(0, -.61); ctx.arc(.39, -.61, .39, PI, TAU, false); ctx.lineTo(.78, 0); }
      if (i === 4) ctx.arc(.5, -.5, .5, 0, TAU);
      ctx.stroke();
      if (i === 2) { if (e.punto) ctx.fillStyle = e.punto; ctx.beginPath(); ctx.arc(0, -1.45, .17, 0, TAU); ctx.fill(); }
      if (i === 3) {
        const tl = est(5) || {}; ctx.translate(.39, -1.4 + (tl.dy || 0)); ctx.rotate(tl.rot || 0);
        ctx.beginPath(); ctx.moveTo(-.35, .06); ctx.bezierCurveTo(-.13, -.22, .11, .22, .35, -.06); ctx.stroke();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  // ---------- ayudas de dibujo ----------
  function radial(ctx, w, h, c0, c1, cx, cy) {
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.hypot(w, h) * .62); g.addColorStop(0, c0); g.addColorStop(1, c1);
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  }
  function halo(ctx, x, y, r, rgb, alfa) {
    if (alfa <= 0) return; const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${rgb},${alfa})`); g.addColorStop(1, `rgba(${rgb},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function redondo(ctx, x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  const latido = oc => tramo(oc, .7, 1.5) * (.72 + .28 * Math.sin(oc * TAU / 2.6));
  function pista(ctx, w, h, texto, y, alfa, color, pastilla) {
    if (alfa <= 0) return;
    const px = clamp(Math.min(w, h) * .042, 13, 30);
    ctx.save(); ctx.globalAlpha *= alfa; ctx.font = `600 ${px}px ${FUENTE}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    if (pastilla) {
      const an = ctx.measureText(texto).width + px * 1.8, al = px * 2.1;
      ctx.save(); ctx.globalAlpha = 1; ctx.shadowColor = 'rgba(70,40,20,.25)'; ctx.shadowBlur = px * .5 * escala(ctx); ctx.shadowOffsetY = px * .12 * escala(ctx);
      ctx.fillStyle = '#fbf4e6'; redondo(ctx, w / 2 - an / 2, y - al / 2, an, al, al / 2); ctx.fill(); ctx.restore();
    }
    ctx.fillStyle = color; ctx.fillText(texto, w / 2, y + px * .04); ctx.restore();
  }

  // =====================================================================
  // 1. DESPIERTA: seca y elegante. Dormida en negro; un toque y abre los ojos; guiña.
  // =====================================================================
  function despierta(ctx, w, h, t, oc, m, nav) {
    const { R, gr, d, cx, cy, X } = m, T = Math.max(t, 0), rel = oc + T, luz = t < 0 ? 0 : eOut(tramo(t, 0, .55));
    radial(ctx, w, h, mezcla('#070d10', COL.nocheC, luz), mezcla('#040809', COL.nocheB, luz), cx, cy);
    const vuelve = Math.sin(PI * tramo(t, 1.44, 2.1));
    halo(ctx, cx, cy, R * 4.2, '46,196,182', .13 * luz + .09 * vuelve);
    if (nav) {
      const rnd = azar(24); ctx.save(); ctx.fillStyle = COL.nieve;
      for (let i = 0; i < 34; i++) {
        const x0 = rnd() * w, y0 = rnd() * h, v = h * (.035 + rnd() * .05), f = rnd() * TAU, r = R * (.018 + rnd() * .03);
        ctx.globalAlpha = (.22 + .4 * luz) * (.5 + rnd() * .5);
        ctx.beginPath(); ctx.arc(x0 + Math.sin(rel * .8 + f) * R * .25, (y0 + v * rel) % (h + 20) - 10, r, 0, TAU); ctx.fill();
      }
      ctx.restore();
    }
    const resp = Math.sin(oc * TAU / 3.6), amort = t < 0 ? 1 : 1 - tramo(t, 0, .15);
    for (const lado of [-1, 1]) {
      const ret = lado < 0 ? 0 : .04, x = cx + lado * d;
      let k = 0, curva = -1, y = cy + resp * R * .035 * amort, alfa = .5 + .1 * resp * amort;
      if (t >= 0) {
        y += R * .05 * Math.sin(PI * tramo(t, 0, .16));
        k = eBack(tramo(t, .08 + ret, .46 + ret), 1.9); alfa = lerp(alfa, 1, tramo(t, .04, .3));
        if (lado > 0 && t >= 1.25) { k = guinar(t, 1.25); curva = 1; y -= (1 - Math.min(k, 1)) * R * .07; }
        if (lado < 0 && t >= 1.25) k = 1 + .06 * Math.sin(PI * tramo(t, 1.25, 1.62));
      }
      aro(ctx, x, y, R, gr, { k, curva, alfa });
      if (nav) {
        if (lado < 0 || t < 1.27) gorroNieve(ctx, x, y, R, gr, k, curva, lerp(.75, 1, luz));
        else {
          const q = t - 1.27, rnd = azar(5), a = R * .8; ctx.save(); ctx.fillStyle = COL.nieve; ctx.globalAlpha = 1 - tramo(q, .45, .85);
          for (let i = 0; i < 9; i++) {
            const px = -a + 2 * a * (i + .5) / 9, vx = (rnd() - .5) * R * 1.6 + px * .5, vy = -R * (1.2 + rnd() * 1.6), r = R * (.07 + rnd() * .07);
            const py = -R * Math.sqrt(1 - (px / R) ** 2) - gr * .4;
            ctx.beginPath(); ctx.arc(x + px + vx * q, cy + py + vy * q + R * 9 * q * q, r, 0, TAU); ctx.fill();
          }
          ctx.restore();
        }
      }
    }
    if (t > 1.5) letras(ctx, cx, m.base, X, COL.crema, i => {
      const p = tramo(t, 1.6 + i * .05, 2.0 + i * .05); return { a: p, dy: (1 - eOut(p)) * .3, punto: nav ? COL.rojo : null };
    });
    if (t < 0) pista(ctx, w, h, 'toca para despertarla', h * .86, latido(oc) * .6, COL.crema);
  }
  function gorroNieve(ctx, x, y, R, gr, k, curva, alfa) {
    const a = R * .8, N = 26, kk = Math.min(Math.max(k, 0), 1.05);
    const yb = px => -R * kk * Math.sqrt(Math.max(0, 1 - (px / R) ** 2)) + ycurva(px, R, kk, curva) - gr * .2;
    ctx.save(); ctx.translate(x, y); ctx.fillStyle = COL.nieve; ctx.globalAlpha *= alfa; ctx.beginPath();
    for (let i = 0; i <= N; i++) {
      const px = -a + 2 * a * i / N, q = 1 - (px / a) ** 2, py = yb(px) - gr * .34 - R * .3 * lerp(.12, 1, Math.min(kk, 1)) * Math.pow(q, .55) * (1 + .1 * Math.sin(i * 1.9));
      if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py);
    }
    for (let i = N; i >= 0; i--) { const px = -a + 2 * a * i / N; ctx.lineTo(px, yb(px) + gr * lerp(-.1, .12, Math.min(kk, 1))); }
    ctx.closePath(); ctx.fill(); ctx.restore();
  }

  // =====================================================================
  // 2. PILLINA: juguetona. Asoman por abajo; un toque y saltan, miran a los lados y guiñan con descaro.
  // =====================================================================
  function salto(tt, y0, yf, A, T) {
    const D1 = y0 - yf + A, r = Math.sqrt(D1 / A), t2 = T / (1 + r), t1 = T - t2, gv = 2 * A / (t2 * t2);
    return [yf - A + .5 * gv * (tt - t1) * (tt - t1), (tt - t1) / t1];
  }
  function pillina(ctx, w, h, t, oc, m) {
    const { R, gr, d, cx, cy, X } = m, suelo = cy + R + gr / 2, yEsc = h + R * .45, Tj = .5;
    radial(ctx, w, h, '#fcf5e8', '#f0e2c8', cx, cy);
    const est = [];
    for (const [i, lado] of [[0, -1], [1, 1]]) {
      const t0 = .05 + i * .12, tt = t - t0; let y, sx = 1, sy = 1;
      if (t < 0) {
        const ciclo = Math.floor(oc / 3.6) % 2, ph = oc % 3.6;
        y = yEsc + Math.sin(oc * TAU / 2.2 + i * 1.3) * R * .05 - (ciclo === i ? R * .6 * Math.pow(Math.sin(PI * tramo(ph, 2.2, 3.2)), 2) : 0);
      } else if (tt < 0) { const q = tramo(t, 0, t0); y = yEsc + R * .14 * q; sy = 1 - .1 * q; sx = 1 + .08 * q; }
      else if (tt < Tj) { const [yy, v] = salto(tt, yEsc, cy, R * 1.25, Tj); y = yy; sy = 1 + .2 * Math.abs(v); sx = 1 - .11 * Math.abs(v); }
      else { const q = tt - Tj, s = Math.exp(-8 * q) * Math.cos(TAU * 3 * q) * .26; sy = 1 - s; sx = 1 + s * .8; y = cy + (R + gr / 2) * s; }
      est.push({ x: cx + lado * d, y, sx, sy, lado });
    }
    const mira = t < .95 ? 0 : t < 1.07 ? -eIO(tramo(t, .95, 1.07)) : t < 1.25 ? -1 : t < 1.37 ? lerp(-1, 1, eIO(tramo(t, 1.25, 1.37)))
      : t < 1.5 ? 1 : t < 1.62 ? 1 - eIO(tramo(t, 1.5, 1.62)) : 0;
    const ladeo = t >= 1.65 ? Math.sin(PI * tramo(t, 1.65, 2.15)) * .1 : 0;
    // sombras en el suelo
    for (const e of est) {
      const cerca = clamp(1 - (cy - e.y) / (R * 3)) * (e.y > cy + R * 1.5 ? 0 : 1); if (cerca <= 0) continue;
      ctx.save(); ctx.globalAlpha = .13 * cerca; ctx.fillStyle = COL.tinta; ctx.beginPath();
      ctx.ellipse(e.x + mira * R * .28, suelo + R * .16, R * (1.25 - .3 * cerca) * e.sx, R * .13, 0, 0, TAU); ctx.fill(); ctx.restore();
    }
    ctx.save(); ctx.translate(cx + mira * R * .28, suelo); ctx.rotate(mira * .09 + ladeo); ctx.translate(-cx, -suelo);
    for (const e of est) {
      let k = 1, y = e.y;
      if (e.lado > 0 && t >= 1.65) { k = guinar(t, 1.65, .07, .17, .2); y -= (1 - Math.min(k, 1)) * R * .08; }
      if (e.lado < 0 && t >= 1.65) k = 1 + .08 * Math.sin(PI * tramo(t, 1.65, 2.05));
      aro(ctx, e.x, y, R, gr, { k, sx: e.sx, sy: e.sy });
    }
    const ch = tramo(t, 1.72, 2.12);
    if (ch > 0 && ch < 1) {
      ctx.save(); ctx.strokeStyle = COL.rojo; ctx.lineWidth = gr * .3; ctx.lineCap = 'round'; ctx.globalAlpha = 1 - eIn(ch);
      for (const an of [-.3, -.8, -1.3]) {
        const r1 = R * 1.55 + R * .3 * eOut(ch), r2 = r1 + R * .42 * Math.sin(PI * ch) + .01;
        ctx.beginPath(); ctx.moveTo(cx + d + Math.cos(an) * r1, cy + Math.sin(an) * r1); ctx.lineTo(cx + d + Math.cos(an) * r2, cy + Math.sin(an) * r2); ctx.stroke();
      }
      ctx.restore();
    }
    ctx.restore();
    if (t > 1.95) letras(ctx, cx, m.base, X, COL.tinta, i => {
      if (i === 5) return { dy: -.5 * Math.sin(PI * tramo(t, 2.62, 2.92)) - .14 * Math.sin(PI * tramo(t, 2.92, 3.08)), rot: -.25 * Math.sin(PI * tramo(t, 2.62, 2.92)) };
      const p = tramo(t, 2.0 + i * .08, 2.17 + i * .08); return { a: p > 0 ? 1 : 0, s: Math.max(.02, eBack(p, 2.6)) };
    });
    if (t < 0) pista(ctx, w, h, 'toca para encender', cy, latido(oc) * .55, COL.tinta);
  }

  // =====================================================================
  // 3. NANA: tierna. Dos luces lejos, cada una en un lado; un toque y se buscan, se juntan y una guiña despacio.
  // =====================================================================
  function nana(ctx, w, h, t, oc, m) {
    const { R, gr, d, cx, cy, X } = m, T = Math.max(t, 0), rel = oc + T;
    const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1b1f5c'); g.addColorStop(.55, '#3d3585'); g.addColorStop(1, '#7460a2');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    const rnd = azar(7); ctx.save(); ctx.fillStyle = '#fff3d6';
    for (let i = 0; i < 48; i++) {
      const sx = rnd() * w, sy = rnd() * h * .78, r = R * (.012 + rnd() * .022), f = rnd() * TAU, v = .6 + rnd();
      ctx.globalAlpha = .2 + .6 * (.5 + .5 * Math.sin(rel * v * 1.5 + f)); ctx.beginPath(); ctx.arc(sx, sy, r, 0, TAU); ctx.fill();
    }
    ctx.restore();
    const lejos = Math.min(w * .39, w / 2 - R * .6);
    const pos = (lado, tt) => {
      const p = eIO(tramo(tt, 0, 1.5)), fl = Math.sin((oc + Math.max(tt, 0)) * TAU / 3.1 + (lado > 0 ? 1.7 : 0)) * R * .18 * (1 - p);
      const arrimo = Math.sin(PI * tramo(tt, 1.5, 1.95)) * R * .2;
      return [cx + lado * (lerp(lejos, d, p) - arrimo), cy - lado * Math.sin(PI * p) * R * .85 + fl];
    };
    halo(ctx, cx, cy, R * 2.6, '255,226,190', .42 * Math.sin(PI * tramo(t, 1.45, 2.3)));
    const crece = eIO(tramo(t, .45, 1.5)), afina = eIO(tramo(t, .55, 1.4));
    for (const lado of [-1, 1]) {
      if (t > 0 && t < 1.7) {
        ctx.save(); ctx.fillStyle = COL.turqClaro;
        for (let j = 1; j <= 9; j++) {
          const [px, py] = pos(lado, t - j * .04); ctx.globalAlpha = .16 * (1 - j / 10) * (1 - tramo(t, 1.4, 1.7));
          ctx.beginPath(); ctx.arc(px, py, R * .16 * (1 - j / 14), 0, TAU); ctx.fill();
        }
        ctx.restore();
      }
      const [x, y] = pos(lado, t), pulso = t < 0 ? 1 + .14 * Math.sin(rel * TAU / 2.3 + (lado > 0 ? 2 : 0)) : 1;
      const r = lerp(R * .11 * pulso, R, crece), lw = lerp(r * 2, gr, afina);
      let k = 1, yy = y;
      if (lado > 0 && t >= 2.5) { k = guinar(t, 2.5, .16, .2, .32, false); yy -= (1 - k) * R * .06; }
      aro(ctx, x, yy, r, lw, { k, color: mezcla('#d8fff6', COL.turq, crece), brillo: lerp(R * .5, R * .22, crece), colorBrillo: COL.turqClaro });
    }
    const es = Math.sin(PI * tramo(t, 2.86, 3.55));
    if (es > 0) {
      ctx.save(); ctx.translate(cx + d + R * 1.1, cy - R * 1.3); ctx.rotate(rel * .7); ctx.fillStyle = '#fff3d6'; ctx.globalAlpha = es;
      const e = R * .34 * es; ctx.beginPath();
      for (let i = 0; i < 8; i++) { const a = i * PI / 4, rr = i % 2 ? e * .26 : e; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
      ctx.closePath(); ctx.fill(); ctx.restore();
    }
    if (t > 2.3) letras(ctx, cx, m.base, X, COL.crema, i => { const p = tramo(t, 2.4 + i * .06, 3.05 + i * .06); return { a: eIO(p), dy: (1 - eOut(p)) * .2 }; });
    if (t < 0) pista(ctx, w, h, 'toca para encender', h * .86, latido(oc) * .6, COL.crema);
  }

  // =====================================================================
  // 4. LAZO: de regalo. La pantalla viene envuelta; un toque y se suelta la cinta, se abre el papel
  //    y las dos lazadas del lazo resultan ser los dos aros. (Se aparta: aquí el logotipo nace de un lazo.)
  // =====================================================================
  const cachePapel = new Map();
  function flor(x, cx, cy, f, rnd) {
    x.save(); x.translate(cx, cy); x.rotate(rnd() * TAU);
    const n = rnd() < .35 ? 6 : 5;
    for (let i = 0; i < n; i++) {
      x.save(); x.rotate(i * TAU / n + (rnd() - .5) * .16); const L = f * (.88 + rnd() * .24), a = f * (.3 + rnd() * .07);
      x.beginPath(); x.moveTo(0, -f * .2); x.bezierCurveTo(a, -L * .45, a * .8, -L, 0, -L); x.bezierCurveTo(-a * .8, -L, -a, -L * .45, 0, -f * .2); x.stroke(); x.restore();
    }
    x.beginPath(); x.arc(0, 0, f * .13, 0, TAU); x.stroke(); x.restore();
  }
  function ramita(x, cx, cy, f, rnd) {
    x.save(); x.translate(cx, cy); x.rotate((rnd() - .5) * 2.2);
    x.beginPath(); x.moveTo(0, f); x.quadraticCurveTo(f * .28, 0, 0, -f * .9); x.stroke();
    for (const s of [-1, 1]) {
      x.save(); x.translate(f * .1, s > 0 ? -f * .15 : f * .4); x.rotate(s * .95);
      x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(f * .42, -f * .38, 0, -f * .85); x.quadraticCurveTo(-f * .42, -f * .38, 0, 0); x.stroke(); x.restore();
    }
    x.restore();
  }
  function papel(w, h, esc) {
    const clave = `${Math.round(w)}x${Math.round(h)}@${esc}`; if (cachePapel.has(clave)) return cachePapel.get(clave);
    if (cachePapel.size > 12) cachePapel.clear();
    const W = Math.max(1, Math.round(w * esc)), H = Math.max(1, Math.round(h * esc));
    const c = typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(W, H) : Object.assign(document.createElement('canvas'), { width: W, height: H });
    const x = c.getContext('2d'); x.scale(esc, esc); x.fillStyle = COL.papel; x.fillRect(0, 0, w, h);
    const rnd = azar(16), celda = Math.max(54, Math.min(w, h) * .2), alto = celda * .88;
    x.strokeStyle = COL.rojo; x.lineWidth = Math.max(1.1, celda * .017); x.lineCap = 'round'; x.lineJoin = 'round';
    for (let j = 0; (j - 1) * alto < h; j++) for (let i = -1; (i - 1) * celda < w; i++) {
      const px = (i + (j % 2 ? .5 : 0) + (rnd() - .5) * .14) * celda, py = (j + (rnd() - .5) * .14) * alto;
      flor(x, px, py, celda * .27 * (.85 + rnd() * .3), rnd);
      ramita(x, px + celda * .5, py + alto * .08, celda * .13, rnd);
    }
    cachePapel.set(clave, c); return c;
  }
  function cinta(ctx, x, y, w, h, vertical) {
    ctx.fillStyle = COL.turq; ctx.fillRect(x, y, w, h);
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = 'rgba(255,255,255,.30)'; if (vertical) ctx.fillRect(x + w * .14, y, w * .1, h); else ctx.fillRect(x, y + h * .14, w, h * .1);
    ctx.fillStyle = 'rgba(0,70,70,.20)'; if (vertical) ctx.fillRect(x + w * .8, y, w * .2, h); else ctx.fillRect(x, y + h * .8, w, h * .2);
  }
  function lazo(ctx, w, h, t, oc, m) {
    const { R, gr, d, cx, cy, X } = m, T = Math.max(t, 0), rel = oc + T, esc = escala(ctx);
    radial(ctx, w, h, COL.nocheC, COL.nocheB, cx, cy);
    halo(ctx, cx, cy, R * 4.2, '46,196,182', .13 * tramo(t, .9, 1.5) + .09 * Math.sin(PI * tramo(t, 2.35, 3)));
    if (t > 2.3) letras(ctx, cx, m.base, X, COL.crema, i => { const p = tramo(t, 2.42 + i * .05, 2.8 + i * .05); return { a: p, dy: (1 - eOut(p)) * .3 }; });
    const ab = eIO(tramo(t, .62, 1.45));
    if (ab < 1) {
      const P = papel(w, h, esc), sy = Math.round(cy * esc);
      ctx.save();
      if (ab > 0) { ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = R * .4 * esc; }
      ctx.shadowOffsetY = R * .08 * esc; ctx.drawImage(P, 0, 0, P.width, sy, 0, -ab * (cy + R), w, cy);
      ctx.shadowOffsetY = -R * .08 * esc; ctx.drawImage(P, 0, sy, P.width, P.height - sy, 0, cy + ab * (h - cy + R), w, h - cy);
      ctx.restore();
    }
    const s = eIn(tramo(t, .12, .68)), bw = R * .5;
    if (s < 1) {
      const som = () => { ctx.shadowColor = 'rgba(70,35,10,.30)'; ctx.shadowBlur = R * .14 * esc; ctx.shadowOffsetY = R * .05 * esc; };
      ctx.save();
      som(); cinta(ctx, cx - bw / 2, -s * (cy + bw), bw, cy, true);
      som(); cinta(ctx, cx - bw / 2, cy + s * (h - cy + bw), bw, h - cy, true);
      som(); cinta(ctx, -s * (cx + bw), cy - bw / 2, cx, bw, false);
      som(); cinta(ctx, cx + s * (w - cx + bw), cy - bw / 2, w - cx, bw, false);
      ctx.restore();
    }
    // las dos colas del lazo
    const cae = Math.max(0, t - .1), ac = 1 - tramo(t, .55, .85);
    if (ac > 0) for (const lado of [-1, 1]) {
      const bal = t < 0 ? Math.sin(rel * TAU / 3.2 + lado) * .05 : 0, tw = R * .42, L = R * 1.75;
      ctx.save(); ctx.globalAlpha = ac; ctx.translate(cx + lado * R * .1, cy + R * .15 + cae * cae * h * 1.6); ctx.rotate(-lado * (.52 + bal + cae * 1.1));
      ctx.shadowColor = 'rgba(70,35,10,.30)'; ctx.shadowBlur = R * .12 * esc; ctx.shadowOffsetY = R * .05 * esc;
      ctx.fillStyle = COL.turqOsc; ctx.beginPath(); ctx.moveTo(-tw / 2, 0); ctx.lineTo(tw / 2, 0); ctx.lineTo(tw / 2, L); ctx.lineTo(0, L - tw * .55); ctx.lineTo(-tw / 2, L);
      ctx.closePath(); ctx.fill(); ctx.restore();
    }
    // las lazadas, que son los aros
    const p = eIO(tramo(t, .28, .98)), q = t - .98, bote = q > 0 ? Math.exp(-7 * q) * Math.sin(TAU * 2.4 * q) * .07 : 0;
    for (const lado of [-1, 1]) {
      const bal = t < 0 ? Math.sin(rel * TAU / 3.2 + (lado > 0 ? 1 : 0)) * .04 : 0;
      let k = 1, y = cy + lerp(-R * .34, 0, p);
      if (lado > 0 && t >= 2.15) { k = guinar(t, 2.15, .08, .12, .2); y -= (1 - Math.min(k, 1)) * R * .07; }
      if (lado < 0 && t >= 2.15) k = 1 + .06 * Math.sin(PI * tramo(t, 2.15, 2.55));
      ctx.save();
      if (p < 1) { ctx.shadowColor = `rgba(70,35,10,${.3 * (1 - p)})`; ctx.shadowBlur = R * .14 * esc; ctx.shadowOffsetY = R * .06 * esc; }
      aro(ctx, cx + lado * lerp(R * 1.0, d, p), y, lerp(R * .86, R, p) * (1 + bote), gr, { rot: -lado * (lerp(.34, 0, p) + bal), sy: lerp(.74, 1, p), k });
      ctx.restore();
    }
    const kn = 1 - eOut(tramo(t, .12, .42));
    if (kn > 0) {
      const an = R * .66 * kn, al = R * .74 * kn; ctx.save();
      ctx.shadowColor = 'rgba(70,35,10,.35)'; ctx.shadowBlur = R * .1 * esc; ctx.shadowOffsetY = R * .04 * esc;
      ctx.fillStyle = COL.turqOsc; redondo(ctx, cx - an / 2, cy - al / 2 - R * .04, an, al, an * .32); ctx.fill();
      ctx.shadowColor = 'transparent'; ctx.fillStyle = 'rgba(255,255,255,.22)'; redondo(ctx, cx - an * .3, cy - al * .38 - R * .04, an * .22, al * .76, an * .1); ctx.fill();
      ctx.restore();
    }
    if (t < 0) pista(ctx, w, h, 'toca para abrir', h * .86, tramo(oc, .7, 1.5), COL.tinta, true);
  }

  const CAND = {
    despierta: { nombre: 'Despierta', caracter: 'seca y elegante', dur: 2.8, rev: .16, pinta: despierta },
    pillina: { nombre: 'Pillina', caracter: 'juguetona', dur: 3.4, rev: .10, pinta: pillina },
    nana: { nombre: 'Nana', caracter: 'tierna', dur: 3.9, rev: .34, pinta: nana },
    lazo: { nombre: 'Lazo', caracter: 'de regalo', dur: 3.5, rev: .2, pinta: lazo },
  };
  const ORDEN = ['despierta', 'pillina', 'nana', 'lazo'];

  function pinta(ctx, w, h, cand, t, oc, nav) {
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip();
    CAND[cand].pinta(ctx, w, h, t, oc || 0, medidas(w, h), !!nav && cand === 'despierta');
    ctx.restore();
  }

  // =====================================================================
  // El sonido. Todo sintetizado: senos, triángulos y ruido filtrado.
  // =====================================================================
  const ruidos = new WeakMap();
  function bufferRuido(ac) {
    if (ruidos.has(ac)) return ruidos.get(ac);
    const n = ac.sampleRate * 2, b = ac.createBuffer(1, n, ac.sampleRate), dta = b.getChannelData(0), r = azar(3);
    for (let i = 0; i < n; i++) dta[i] = r() * 2 - 1;
    ruidos.set(ac, b); return b;
  }
  function impulso(ac, dur) {
    const n = Math.floor(ac.sampleRate * dur), b = ac.createBuffer(2, n, ac.sampleRate);
    for (let c = 0; c < 2; c++) { const dta = b.getChannelData(c), r = azar(11 + c); for (let i = 0; i < n; i++) dta[i] = (r() * 2 - 1) * Math.pow(1 - i / n, 2.8); }
    return b;
  }
  function caja(ac, destino, envio, volumen) {
    const comp = ac.createDynamicsCompressor(); comp.threshold.value = -16; comp.knee.value = 12; comp.ratio.value = 3; comp.attack.value = .004; comp.release.value = .2;
    const fuera = ac.createGain(); fuera.gain.value = volumen; comp.connect(fuera); fuera.connect(destino);
    const seco = ac.createGain(); seco.connect(comp);
    const pa = ac.createBiquadFilter(); pa.type = 'highpass'; pa.frequency.value = 320;
    const rev = ac.createConvolver(); rev.buffer = impulso(ac, 1.7); const moj = ac.createGain(); moj.gain.value = envio;
    seco.connect(pa); pa.connect(moj); moj.connect(rev); rev.connect(comp);
    const osc = (tipo, f, t, fin) => { const o = ac.createOscillator(); o.type = tipo; o.frequency.setValueAtTime(f, t); o.start(t); o.stop(fin); return o; };
    const env = (t, g, ataque, tau) => { const n = ac.createGain(); n.gain.setValueAtTime(0, t); n.gain.linearRampToValueAtTime(g, t + ataque); n.gain.setTargetAtTime(0, t + ataque, tau); return n; };
    const k = {
      // campana de cristal: seno, su octava suave y un golpecito agudo al nacer
      campana(t, f, o = {}) {
        const { g = .25, tau = .38, brillo = .2 } = o, fin = t + tau * 7 + .1, s = ac.createGain();
        const e = env(t, g, .006, tau); osc('sine', f, t, fin).connect(e); e.connect(s);
        const e2 = env(t, g * brillo, .004, tau * .45); osc('sine', f * 2, t, fin).connect(e2); e2.connect(s);
        const e3 = env(t, g * .12, .002, .035); osc('sine', f * 4.07, t, t + .4).connect(e3); e3.connect(s);
        s.connect(seco); return s;
      },
      // cajita de música: más corta y con un tintineo metálico al principio
      cajita(t, f, g = .2) {
        const fin = t + 2.2, e = env(t, g, .002, .3); osc('sine', f, t, fin).connect(e); e.connect(seco);
        const e2 = env(t, g * .33, .002, .14); osc('sine', f * 2, t, fin).connect(e2); e2.connect(seco);
        const e3 = env(t, g * .14, .001, .028); osc('sine', f * 5.4, t, t + .3).connect(e3); e3.connect(seco);
      },
      // pellizco: cuerda corta
      pellizco(t, f, o = {}) {
        const { g = .22, tau = .09 } = o, fin = t + tau * 7 + .1, e = env(t, g, .003, tau), lp = ac.createBiquadFilter();
        lp.type = 'lowpass'; lp.Q.value = .7; lp.frequency.setValueAtTime(Math.min(f * 7, 12000), t); lp.frequency.setTargetAtTime(f * 1.6, t, tau * .6);
        osc('triangle', f, t, fin).connect(lp); lp.connect(e); e.connect(seco);
      },
      arpa(t, f, g = .22) { k.pellizco(t, f, { g, tau: .42 }); const e = env(t, g * .25, .003, .2); osc('sine', f * 2, t, t + 1.6).connect(e); e.connect(seco); },
      // barrido: un seno que sube o baja de tono (pop, silbidito)
      barrido(t, f1, f2, dur, g) {
        const o = ac.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur);
        const e = ac.createGain(); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(g, t + .005); e.gain.setValueAtTime(g, t + dur * .6); e.gain.linearRampToValueAtTime(0, t + dur + .04);
        o.connect(e); e.connect(seco); o.start(t); o.stop(t + dur + .06);
      },
      // golpe sordo y grave
      golpe(t, f1, f2, dur, g) {
        const o = ac.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur);
        const e = env(t, g, .004, dur * .45); o.connect(e); e.connect(seco); o.start(t); o.stop(t + dur * 4);
      },
      ruido(t, dur, o = {}) {
        const { tipo = 'bandpass', f1 = 1000, f2 = f1, Q = 1, g = .1, ataque = .02, desfase = 0 } = o;
        const src = ac.createBufferSource(); src.buffer = bufferRuido(ac); src.loop = true;
        const fl = ac.createBiquadFilter(); fl.type = tipo; fl.Q.value = Q; fl.frequency.setValueAtTime(f1, t); fl.frequency.exponentialRampToValueAtTime(f2, t + dur);
        const e = ac.createGain(); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(g, t + ataque); e.gain.linearRampToValueAtTime(0, t + dur);
        src.connect(fl); fl.connect(e); e.connect(seco); src.start(t, desfase % 1.9); src.stop(t + dur + .02);
      },
      // tic: el párpado al cerrarse
      tic(t, g = .8) { k.ruido(t, .024, { f1: 2600, Q: 2.5, g: .34 * g, ataque: .001 }); k.barrido(t, 1900, 1200, .012, .13 * g); },
      // colchón: notas largas y suaves por debajo
      colchon(t, fs, dur, g) {
        for (const f of fs) for (const des of [-4, 4]) {
          const o = osc('triangle', f, t, t + dur + .1); o.detune.value = des; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900;
          const e = ac.createGain(); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(g, t + .6); e.gain.setValueAtTime(g, t + dur * .68); e.gain.linearRampToValueAtTime(0, t + dur);
          o.connect(lp); lp.connect(e); e.connect(seco);
        }
      },
      // cascabeles: tres sacudidas agudas
      cascabel(t, g = .1) {
        for (let j = 0; j < 3; j++) {
          const tt = t + j * .075;
          k.ruido(tt, .09, { f1: 6500, Q: 7, g, ataque: .002, desfase: j * .3 }); k.ruido(tt, .07, { f1: 9000, Q: 9, g: g * .6, ataque: .002, desfase: j * .5 + .1 });
          for (const f of [4186, 6272]) { const e = env(tt, g * .22, .002, .03); osc('sine', f, tt, tt + .3).connect(e); e.connect(seco); }
        }
      },
    };
    return k;
  }

  const SON = {
    // «pum» grave; dos campanas juntas (re y la); la de arriba se apaga con un «tic»; vuelve un tono más alta (si).
    despierta(k, t, nav) {
      k.golpe(t, 140, 58, .22, .5);
      k.campana(t + .10, 587.33, { g: .26, tau: .42 });
      const la = k.campana(t + .14, 880, { g: .22, tau: .36 });
      la.gain.setValueAtTime(1, t + 1.25); la.gain.linearRampToValueAtTime(0, t + 1.31);
      k.tic(t + 1.26);
      k.campana(t + 1.44, 987.77, { g: .27, tau: .42 });
      k.campana(t + 1.44, 293.66, { g: .12, tau: .3, brillo: .05 });
      if (nav) { k.cascabel(t + .12, .18); k.cascabel(t + 1.44, .2); k.ruido(t + 1.3, .18, { tipo: 'lowpass', f1: 700, f2: 300, g: .18, ataque: .01 }); }
    },
    // dos «pop» que suben; dos golpecitos al caer; «tu, tu» al mirar; silbidito y tic en el guiño; cinco notas a la carrera y un «ding».
    pillina(k, t) {
      k.barrido(t + .04, 260, 780, .09, .2); k.barrido(t + .16, 330, 990, .09, .2);
      k.golpe(t + .55, 200, 90, .1, .34); k.golpe(t + .67, 240, 105, .1, .34);
      k.pellizco(t + .97, 659.25, { g: .24 }); k.pellizco(t + 1.27, 783.99, { g: .24 });
      k.tic(t + 1.66); k.barrido(t + 1.67, 900, 1800, .12, .16);
      [523.25, 587.33, 659.25, 783.99, 880].forEach((f, i) => k.pellizco(t + 2.0 + i * .08, f, { g: .2 }));
      k.campana(t + 2.66, 1046.5, { g: .2, tau: .3 }); k.campana(t + 2.66, 1318.51, { g: .15, tau: .28 });
    },
    // colchón grave y cuatro notas de cajita de música (la, do, sol, fa); al guiñar, un la suelto y un do con su fa agudo.
    nana(k, t) {
      k.colchon(t, [174.61, 261.63, 440], 3.9, .07);
      [[.2, 880], [.62, 1046.5], [1.04, 783.99], [1.55, 698.46]].forEach(([d, f]) => k.cajita(t + d, f, .22));
      k.cajita(t + 1.55, 349.23, .14);
      k.cajita(t + 2.52, 880, .15);
      k.cajita(t + 2.86, 1046.5, .18); k.cajita(t + 2.9, 1396.91, .14);
    },
    // tirón de cuerda; la cinta que resbala; el papel que cruje; tres notas de arpa (sol, re, si); tic y una campanita aguda.
    lazo(k, t) {
      k.pellizco(t + .02, 196, { g: .3, tau: .12 });
      k.ruido(t + .12, .6, { f1: 1200, f2: 4800, Q: 1.1, g: .2, ataque: .25 });
      for (let i = 0; i < 7; i++) k.ruido(t + .64 + i * .1 + (i % 3) * .015, .08, { tipo: 'highpass', f1: 3500, f2: 5200, Q: .7, g: .07, ataque: .005, desfase: i * .21 });
      k.ruido(t + .62, .85, { f1: 600, f2: 260, Q: .8, g: .14, ataque: .3 });
      k.arpa(t + 1.2, 392, .24); k.arpa(t + 1.31, 587.33, .22); k.arpa(t + 1.42, 987.77, .2); k.campana(t + 1.2, 196, { g: .1, tau: .35, brillo: .05 });
      k.tic(t + 2.16);
      k.campana(t + 2.35, 1174.66, { g: .2, tau: .34 }); k.campana(t + 2.37, 1567.98, { g: .1, tau: .3 });
    },
  };
  const VOL = { despierta: 1, pillina: 1.2, nana: .85, lazo: 1.1 };
  function sonido(ac, destino, t0, cand, nav) { SON[cand](caja(ac, destino, CAND[cand].rev, VOL[cand]), t0, !!nav && cand === 'despierta'); }

  // =====================================================================
  // Para los clips: cartela con el nombre, la consola dormida, el dedo que toca y el encendido.
  // =====================================================================
  const CLIP = { carta: 1.1, ocio: .9, cola: .9, ocio0: 3 };
  const durClip = cand => CLIP.carta + CLIP.ocio + CAND[cand].dur + CLIP.cola;
  const toqueClip = () => CLIP.carta + CLIP.ocio;
  function carta(ctx, w, h, cand, nav, rotulo) {
    const m = medidas(w, h), c = CAND[cand], u = Math.min(w, h);
    ctx.fillStyle = COL.crema; ctx.fillRect(0, 0, w, h);
    aro(ctx, w / 2 - m.d * .5, h * .3, m.R * .5, m.gr * .5); aro(ctx, w / 2 + m.d * .5, h * .3, m.R * .5, m.gr * .5);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = COL.turqOsc; ctx.font = `600 ${u * .042}px ${FUENTE}`; ctx.fillText(rotulo, w / 2, h * .42);
    ctx.fillStyle = COL.tinta; ctx.font = `700 ${u * .13}px ${FUENTE}`; ctx.fillText(c.nombre, w / 2, h * .5);
    ctx.globalAlpha = .75; ctx.font = `600 ${u * .05}px ${FUENTE}`; ctx.fillText(nav ? 'vestida de Navidad' : c.caracter, w / 2, h * .58); ctx.globalAlpha = 1;
  }
  function pintaClip(ctx, w, h, cand, T, nav, rotulo) {
    const T0 = toqueClip(), t = T - T0;
    if (T < CLIP.carta) { carta(ctx, w, h, cand, nav, rotulo); return; }
    pinta(ctx, w, h, cand, t < 0 ? -1 : t, t < 0 ? CLIP.ocio0 + (T - CLIP.carta) : CLIP.ocio0 + CLIP.ocio, nav);
    const m = medidas(w, h), fx = w / 2, fy = h * .7, sale = tramo(T, T0 - .4, T0 - .12) * (1 - tramo(T, T0 + .12, T0 + .35));
    if (sale > 0) {
      const ap = 1 - .22 * Math.sin(PI * tramo(T, T0 - .1, T0 + .12));
      ctx.save(); ctx.globalAlpha = sale; ctx.beginPath(); ctx.arc(fx, fy, m.R * .34 * ap, 0, TAU);
      ctx.fillStyle = 'rgba(150,150,150,.38)'; ctx.fill(); ctx.lineWidth = m.R * .05; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.stroke(); ctx.restore();
    }
    const on = tramo(T, T0, T0 + .45);
    if (on > 0 && on < 1) {
      ctx.save(); ctx.globalAlpha = (1 - on) * .7; ctx.lineWidth = m.R * .05; ctx.strokeStyle = 'rgba(255,255,255,.9)';
      ctx.beginPath(); ctx.arc(fx, fy, m.R * (.34 + eOut(on) * .9), 0, TAU); ctx.stroke(); ctx.restore();
    }
  }
  function wav64(b) {
    const n = b.length, ch = b.numberOfChannels, sr = b.sampleRate, v = new DataView(new ArrayBuffer(44 + n * ch * 2));
    const txt = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    txt(0, 'RIFF'); v.setUint32(4, 36 + n * ch * 2, true); txt(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, ch, true);
    v.setUint32(24, sr, true); v.setUint32(28, sr * ch * 2, true); v.setUint16(32, ch * 2, true); v.setUint16(34, 16, true); txt(36, 'data'); v.setUint32(40, n * ch * 2, true);
    const cs = []; for (let c = 0; c < ch; c++) cs.push(b.getChannelData(c));
    for (let i = 0, o = 44; i < n; i++) for (let c = 0; c < ch; c++, o += 2) v.setInt16(o, Math.round(clamp(cs[c][i], -1, 1) * 32767), true);
    const u8 = new Uint8Array(v.buffer); let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
    return btoa(s);
  }
  async function wavClip(cand, nav, segundos) {
    const sr = 48000, oac = new OfflineAudioContext(2, Math.ceil(sr * (segundos || durClip(cand))), sr);
    sonido(oac, oac.destination, toqueClip(), cand, nav);
    return wav64(await oac.startRendering());
  }

  // Las piezas sueltas, para que el menú (menu.js) dibuje y suene con lo mismo que el encendido.
  const piezas = { PALABRA, aro, ycurva, guinar, letras, gorroNieve, papel, cinta, redondo, halo, radial, escala, caja, wav64, azar, mezcla, FUENTE };
  global.Guino = { CAND, ORDEN, COL, VOL, medidas, pinta, sonido, pintaClip, durClip, toqueClip, wavClip, carta, piezas };
})(typeof window !== 'undefined' ? window : globalThis);
