// Guiño: el turno de las portadas. Decide qué portada lleva cada juego, sin pantalla y sin azar de verdad:
// dado un día, una hora y lo que la tablet recuerda, sale siempre la misma. Se prueba con `node --test pruebas/`.
// Las portadas de cada juego se apuntan en juegos.js (`portada`, la de casa; `turno`, las otras). Aquí solo está la regla.
//
// La regla:
//   1. Cada juego tiene su portada DE CASA, la que sale casi siempre: Andrea reconoce el juego de un vistazo.
//      Los primeros días (REGLAS.primerosDias) solo sale la de casa.
//   2. De vez en cuando un juego recibe una VISITA: otra de sus portadas, sin avisar, que se queda unos días
//      (REGLAS.visitaDias). Entre dos visitas del mismo juego pasan por lo menos REGLAS.casaMin días con la de casa;
//      cumplido eso, cada día hay una posibilidad entre cinco (REGLAS.suerte) y a los REGLAS.casaMax días llega segura.
//   3. Nunca hay dos juegos de visita a la vez: la estantería cambia de una en una.
//   4. Cada portada sale cuando tiene sentido (`cuando` en juegos.js):
//        'noche' → solo de noche (REGLAS.noche). La visita se decide por el día; de día deja ver la de casa y sale esa noche.
//        'frio'  → solo en los días fríos del año (REGLAS.frio, por fecha: no hay parte del tiempo ni red).
//        sin `cuando` → cualquier día.
//   5. Toca la que lleva más tiempo sin salir (así salen todas con las semanas); si empatan, la que pega con el momento
//      (de noche, la de noche; con frío, la de frío) y después la que diga el dado del día.
//   6. Se decide al abrir la consola y ya no cambia mientras está abierta. Al volver de un juego se ve lo mismo que al irse
//      (`puesta`); solo cambia en el siguiente encendido.
//   7. Lo pedido en la dirección (?portada=pillada, ?portada=noche,vecinos, ?portada=casa) sale y no deja huella.
(function (global) {
  'use strict';
  const VERSION = 1;
  const REGLAS = {
    primerosDias: 7,                      // la primera semana, todas de casa
    casaMin: 7,                           // días con la de casa, como poco, entre dos visitas del mismo juego
    casaMax: 14,                          // a los 14 días con la de casa, la visita llega segura
    suerte: .2,                           // cumplido casaMin, cada día hay una posibilidad entre cinco
    visitaDias: 3,                        // lo que se queda una visita: tres días seguidos
    noche: { desde: 21, hasta: 6.5 },     // de 21:00 a 6:30, la misma noche que pinta el menú (con estrellas)
    frio: { desde: '20-11', hasta: '10-03' },   // del 20 de noviembre al 10 de marzo: el invierno y sus bordes
  };

  // ---------- lo que la tablet recuerda (va en su propio cajón, junto al del encendido) ----------
  // juegos[id] = { visita, desde, hasta, casaDesde, ultima: {portada: día}, salidas: {portada: veces} }; puesta[id] = la que se ve ahora.
  const nuevo = () => ({ v: VERSION, juegos: {}, puesta: {} });
  // Cada cambio de formato sube VERSION y añade aquí su paso: MIGRACIONES[1] lleva de la 1 a la 2.
  const MIGRACIONES = {};
  function lee(texto) {
    try {
      let r = JSON.parse(texto);
      if (!r || typeof r !== 'object' || Array.isArray(r) || !Number.isInteger(r.v) || r.v < 1 || r.v > VERSION) return nuevo();
      while (r.v < VERSION) r = MIGRACIONES[r.v](r);
      return { ...nuevo(), ...r };
    } catch { return nuevo(); }
  }

  // ---------- el día y la hora (como en reparto.js) ----------
  function momento(ahora) {
    if (ahora instanceof Date) return { a: ahora.getFullYear(), m: ahora.getMonth() + 1, d: ahora.getDate(), h: ahora.getHours() + ahora.getMinutes() / 60 };
    return { a: ahora.a, m: ahora.m, d: ahora.d, h: ahora.h ?? 12 };
  }
  const numDia = mo => Math.round(Date.UTC(mo.a, mo.m - 1, mo.d) / 864e5);
  const esNoche = h => h >= REGLAS.noche.desde || h < REGLAS.noche.hasta;
  const diaMes = txt => { const r = /^(\d{1,2})-(\d{1,2})$/.exec(txt); return r ? +r[2] * 100 + +r[1] : null; };
  function esFrio(mo) {
    const hoy = mo.m * 100 + mo.d, a = diaMes(REGLAS.frio.desde), b = diaMes(REGLAS.frio.hasta);
    return a <= b ? hoy >= a && hoy <= b : hoy >= a || hoy <= b;
  }
  // ¿Pega esta portada ahora? Un `cuando` que no existe no pega nunca (y la prueba del año lo canta).
  const pega = (op, mo) => !op.cuando ? true : op.cuando === 'noche' ? esNoche(mo.h) : op.cuando === 'frio' ? esFrio(mo) : false;

  // Un número entre 0 y 1 que sale del juego y del día: parece azar y se puede repetir.
  function dado(texto, dia) {
    let s = 0x811C9DC5; for (const c of String(texto)) s = Math.imul(s ^ c.charCodeAt(0), 0x01000193);
    s = (Math.imul(s, 0x9E3779B1) ^ Math.imul(dia + 7, 0x85EBCA6B)) | 0;
    s = Math.imul(s ^ s >>> 15, 0x2C1B3C6D); s = Math.imul(s ^ s >>> 12, 0x297A2D39);
    return ((s ^ s >>> 15) >>> 0) / 4294967296;
  }

  // ---------- las portadas de un juego ----------
  // La de casa se llama como diga `deCasa` (o 'casa'); las del turno, por su id. Un juego sin portada no entra.
  function portadas(j) {
    if (!j || !j.portada) return [];
    return [{ id: j.deCasa || 'casa', portada: j.portada, casa: true }, ...(j.turno || []).filter(o => o && o.id && o.portada)];
  }
  const conTurno = juegos => (juegos || []).filter(j => portadas(j).length > 1);
  const deVisita = (s, dia) => !!s && !!s.visita && dia >= s.desde && dia <= s.hasta;
  function pedidas(pedido) { return String(pedido || '').split(',').map(t => t.trim()).filter(Boolean); }

  // ---------- cuál sale ----------
  // Devuelve { ver: {idJuego: {id, portada, motivo}}, recuerdo }. No cambia el recuerdo que recibe.
  //   pedido: lo de ?portada=   vuelve: true si se vuelve de un juego (se ve lo mismo que al irse)
  function elige({ ahora, recuerdo, juegos, pedido, vuelve }) {
    const mo = momento(ahora), dia = numDia(mo), r0 = recuerdo || nuevo(), pide = pedidas(pedido), lista = (juegos || []).filter(j => portadas(j).length);
    const ver = {};
    // Al volver de un juego, lo mismo que se veía.
    if (vuelve && !pide.length) {
      let todas = true;
      for (const j of lista) { const op = portadas(j).find(o => o.id === r0.puesta[j.id]); if (op) ver[j.id] = { id: op.id, portada: op.portada, motivo: 'la de antes de irse' }; else todas = false; }
      if (todas) return { ver, recuerdo: r0 };
    }
    // El turno, día a día.
    const r = { ...r0, juegos: { ...r0.juegos }, puesta: { ...r0.puesta } };
    for (const j of conTurno(lista)) {
      const s = r.juegos[j.id] = { visita: null, desde: null, hasta: null, casaDesde: dia, ultima: {}, salidas: {}, ...r.juegos[j.id] };
      if (s.visita && dia > s.hasta) { r.juegos[j.id] = { ...s, visita: null, desde: null, hasta: null, casaDesde: s.hasta + 1 }; }   // la visita se ha ido
    }
    let ocupada = conTurno(lista).some(j => deVisita(r.juegos[j.id], dia));
    for (const j of conTurno(lista)) {
      const s = r.juegos[j.id]; if (ocupada || s.visita) continue;
      const dias = dia - s.casaDesde, min = Object.keys(s.ultima).length ? REGLAS.casaMin : REGLAS.primerosDias;
      if (dias < min || !(dias >= REGLAS.casaMax || dado(j.id, dia) < REGLAS.suerte)) continue;
      // La visita se decide por el día, no por la hora: una de noche puede empezar a mediodía y se verá esa noche.
      const cands = portadas(j).filter(o => !o.casa && (o.cuando === 'noche' || pega(o, mo)));
      if (!cands.length) continue;
      const nota = o => [s.ultima[o.id] ?? -Infinity, o.cuando && pega(o, mo) ? 0 : 1, dado(j.id + o.id, dia)];   // la que lleva más sin salir; luego, la que pega ya; luego, el dado
      const menor = (a, b) => { const x = nota(a), y = nota(b); return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; };
      const toca = [...cands].sort(menor)[0];
      r.juegos[j.id] = { ...s, visita: toca.id, desde: dia, hasta: dia + REGLAS.visitaDias - 1,
        ultima: { ...s.ultima, [toca.id]: dia }, salidas: { ...s.salidas, [toca.id]: (s.salidas[toca.id] || 0) + 1 } };
      ocupada = true;
    }
    // Qué se ve.
    for (const j of lista) {
      const ops = portadas(j), casa = ops[0], s = r.juegos[j.id], pedida = ops.find(o => pide.includes(o.id) || (o.casa && pide.includes('casa')));
      let op = casa, motivo = 'de casa';
      if (pedida) { op = pedida; motivo = 'pedida en la dirección'; }
      else if (deVisita(s, dia)) { const v = ops.find(o => o.id === s.visita); if (v && pega(v, mo)) { op = v; motivo = 'de visita'; } else motivo = 'de casa (la visita no pega a esta hora)'; }
      ver[j.id] = { id: op.id, portada: op.portada, motivo };
      r.puesta[j.id] = op.id;
    }
    return { ver, recuerdo: pide.length ? r0 : r };
  }

  global.Turno = { VERSION, REGLAS, nuevo, lee, momento, numDia, esNoche, esFrio, pega, dado, portadas, elige };
})(typeof window !== 'undefined' ? window : globalThis);
