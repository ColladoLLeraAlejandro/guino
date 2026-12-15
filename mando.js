// Guiño: la colocación de los botones de cada mando, guardada en el propio aparato. Reglas sin pantalla.
//
// Muchos mandos (sobre todo en tablet) llegan sin la colocación «standard»: el navegador da los botones en otro orden y la
// cruceta a veces como un eje. Aquí se guarda, por mando (su id), qué botón o eje físico hace cada cosa, y arregla(pad)
// devuelve un mando con forma «standard» y los botones recolocados. Sin nada guardado, devuelve el MISMO objeto.
//
// Clave «guino.mando» (nueva; «Empezar de cero» no la borra: es del aparato, no de la partida):
//   { v: 1, mandos: { '<id del mando>': { a: { b: 1 }, arriba: { e: 9, v: -1 }, … } } }
//   { b: i }       el botón físico i
//   { e: i, v: x } el eje físico i en el valor x (±1: basta con pasar de ,5 hacia ese lado; otro valor: ±0,1, como los
//                  ejes «sombrero» que dan la cruceta en un solo eje)
// Lo que no está (se ha saltado) sigue como venía: el botón de su mismo número.
(function (global) {
  'use strict';
  const CLAVE = 'guino.mando';
  // las catorce cosas, en el orden en que se piden, con su botón en la colocación «standard»
  const PIEZAS = [['a', 'A', 0], ['b', 'B', 1], ['x', 'X', 2], ['y', 'Y', 3], ['start', 'Start', 9], ['select', 'Select', 8],
    ['arriba', 'Arriba', 12], ['abajo', 'Abajo', 13], ['izq', 'Izquierda', 14], ['der', 'Derecha', 15],
    // los de arriba, al final (se añadieron el 15-12-2026: lo guardado antes no los trae, ver deArriba)
    ['l', 'L', 4], ['r', 'R', 5], ['l2', 'L2', 6], ['r2', 'R2', 7]];
  const ARRIBA = ['l', 'r', 'l2', 'r2'];
  const ESTANDAR = Object.fromEntries(PIEZAS.map(([k, , i]) => [k, i]));
  const NUM = x => typeof x === 'number' && isFinite(x);

  function entradaBuena(x) {
    if (!x || typeof x !== 'object') return null;
    if (Number.isInteger(x.b) && x.b >= 0 && x.b < 64) return { b: x.b };
    if (Number.isInteger(x.e) && x.e >= 0 && x.e < 64 && NUM(x.v) && Math.abs(x.v) <= 1.01) return { e: x.e, v: x.v };
    return null;
  }
  function nuevo() { return { v: 1, mandos: {} }; }
  /** Lee lo guardado (texto u objeto). Lo roto o de otra forma se ignora: queda vacío o sin esa parte. */
  function lee(texto) {
    let d = null; try { d = typeof texto === 'string' ? JSON.parse(texto) : texto; } catch (e) {}
    if (!d || typeof d !== 'object' || d.v !== 1 || !d.mandos || typeof d.mandos !== 'object' || Array.isArray(d.mandos)) return nuevo();
    const out = nuevo();
    for (const [id, col] of Object.entries(d.mandos)) {
      if (!id || !col || typeof col !== 'object') continue;
      const c = {}; for (const [k] of PIEZAS) { const x = entradaBuena(col[k]); if (x) c[k] = x; }
      if (Object.keys(c).length) out.mandos[id] = c;
    }
    return out;
  }
  /** Uno nuevo con la colocación de ese mando puesta (col: { a: {b:1}, … }). Vacía: lo deja como venía. */
  function pon(d, id, col) {
    const m = { ...lee(d).mandos }; delete m[id];
    const c = lee({ v: 1, mandos: { [id]: col } }).mandos[id]; if (c) m[id] = c;
    return { v: 1, mandos: m };
  }
  /** Uno nuevo sin la colocación de ese mando («Como venía»). */
  const quita = (d, id) => pon(d, id, {});

  /** ¿Está activa esa entrada (botón o eje) en el mando? */
  function activa(pad, x) {
    if (!pad || !x) return false;
    if (x.b != null) { const b = pad.buttons && pad.buttons[x.b]; return !!b && (b.pressed === true || (b.value || 0) > .5); }
    const v = pad.axes && pad.axes[x.e]; if (!NUM(v)) return false;
    if (Math.abs(x.v) >= .9) return Math.sign(v) === Math.sign(x.v) && Math.abs(v) > .5 && Math.abs(v) <= 1.01;
    return Math.abs(v - x.v) < .1;
  }
  const boton = on => ({ pressed: on, touched: on, value: on ? 1 : 0 });
  const copia = b => b ? { pressed: !!b.pressed, touched: !!(b.touched || b.pressed), value: NUM(b.value) ? b.value : (b.pressed ? 1 : 0) } : boton(false);

  /**
   * Lo guardado antes de que se pidieran L, R, L2 y R2 no los trae, y sin ellos se quedaban en el botón de su mismo número,
   * que en los mandos que llegan desordenados es otro (8BitDo Lite 2 en Chrome de Mac: R es el 7, y el 5 no existe).
   * Si la colocación tiene la forma de esos mandos (A 0, B 1, X 3, Y 4), los de arriba son 6, 7, 8 y 9. Si no, como venían.
   * Devuelve la colocación completa, sin cambiar la que recibe ni lo guardado.
   */
  function deArriba(col) {
    if (!col || ARRIBA.some(k => col[k])) return col;
    const es = (k, i) => col[k] && col[k].b === i;
    if (!(es('x', 3) && es('y', 4) && (!col.a || es('a', 0)) && (!col.b || es('b', 1)))) return col;
    const usados = new Set(Object.values(col).filter(x => x.b != null).map(x => x.b)), mas = {};
    ARRIBA.forEach((k, n) => { if (!usados.has(6 + n)) mas[k] = { b: 6 + n }; });
    return { ...col, ...mas };
  }

  /**
   * El mando arreglado. Sin colocación guardada para su id, el mismo objeto. Con ella, uno con forma «standard»: 17 botones
   * (las catorce piezas de su sitio guardado; el resto, el botón de su mismo número si no se usa para otra cosa) y 4 ejes (los sticks, tal cual).
   */
  function arregla(pad, datos) {
    if (!pad || typeof pad.id !== 'string') return pad;
    const d = datos === undefined ? cargada() : lee(datos), col = deArriba(d.mandos[pad.id]);
    if (!col) return pad;
    const usados = new Set(Object.values(col).filter(x => x.b != null).map(x => x.b)), src = pad.buttons || [];
    const buttons = Array.from({ length: 17 }, (_, i) => (usados.has(i) ? boton(false) : copia(src[i])));
    for (const [k, , i] of PIEZAS) if (col[k]) buttons[i] = col[k].b != null ? copia(src[col[k].b]) : boton(activa(pad, col[k]));
    const ax = pad.axes || [];
    return { id: pad.id, index: pad.index, connected: pad.connected !== false, mapping: 'standard', timestamp: pad.timestamp || 0,
      buttons, axes: [0, 1, 2, 3].map(i => (NUM(ax[i]) ? ax[i] : 0)), vibrationActuator: pad.vibrationActuator || null };
  }
  /** ¿Hay colocación guardada para este mando? */
  function tiene(pad, datos) { return !!pad && typeof pad.id === 'string' && !!(datos === undefined ? cargada() : lee(datos)).mandos[pad.id]; }

  /** Qué piezas están pulsadas en un mando (ya arreglado): { a, b, x, y, start, select, arriba, abajo, izq, der, l, r, l2, r2 }. */
  function pulsadas(pad) {
    const o = {}; for (const [k, , i] of PIEZAS) o[k] = activa(pad, { b: i });
    const ax = (pad && pad.axes) || [];
    if (pad && pad.mapping !== 'standard' && ax.length > 9 && NUM(ax[9])) {   // la cruceta como eje «sombrero», sin arreglar
      const h = ax[9];
      if (Math.abs(h + 1) < .08 || Math.abs(h - 1) < .08 || Math.abs(h + .714) < .08) o.arriba = true;
      if (Math.abs(h - .143) < .08 || Math.abs(h - .428) < .08 || Math.abs(h + .143) < .08) o.abajo = true;
      if (Math.abs(h - .714) < .08 || Math.abs(h - .428) < .08 || Math.abs(h - 1) < .08) o.izq = true;
      if (Math.abs(h + .428) < .08 || Math.abs(h + .714) < .08 || Math.abs(h + .143) < .08) o.der = true;
    }
    return o;
  }

  /**
   * Para «Cambiar botones»: lo que se acaba de pulsar entre dos lecturas (antes y ahora, del mismo mando, sin arreglar),
   * respecto a cómo estaba en reposo (base). Devuelve una entrada ({ b } o { e, v }) o null.
   */
  function nuevaPulsacion(antes, ahora, base) {
    if (!ahora) return null;
    const bs = ahora.buttons || [], ba = (antes && antes.buttons) || [];
    for (let i = 0; i < bs.length; i++) if (activa(ahora, { b: i }) && !(ba[i] && activa(antes, { b: i }))) return { b: i };
    const ax = ahora.axes || [], aa = (antes && antes.axes) || [], ab = (base && base.axes) || [];
    const fuera = (v, r) => NUM(v) && Math.abs(v - (NUM(r) ? r : 0)) > .5 && Math.abs(v) <= 1.01;
    for (let i = 0; i < ax.length; i++) if (fuera(ax[i], ab[i]) && !fuera(aa[i], ab[i])) return { e: i, v: Math.round(ax[i] * 1000) / 1000 };
    return null;
  }
  /** Una foto de un mando (sus botones y ejes), para comparar lecturas. */
  const foto = pad => pad ? { id: pad.id, buttons: [...(pad.buttons || [])].map(copia), axes: [...(pad.axes || [])] } : null;
  /** El nombre corto: sin lo de entre paréntesis ni los números del fabricante. */
  function nombreCorto(id) {
    let n = String(id || '').replace(/\(.*?\)/g, '').replace(/^[0-9a-f]{3,4}-[0-9a-f]{3,4}-/i, '').replace(/\s+/g, ' ').trim();
    if (!n) n = 'Mando'; return n.length > 30 ? n.slice(0, 29) + '…' : n;
  }

  // ---------- en el navegador ----------
  let memo = null;
  const almacen = () => { try { return global.localStorage || null; } catch (e) { return null; } };
  function cargada() { if (!memo) { const a = almacen(); try { memo = lee(a && a.getItem(CLAVE)); } catch (e) { memo = nuevo(); } } return memo; }
  function guarda(d) { memo = lee(d); const a = almacen(); try { a && a.setItem(CLAVE, JSON.stringify(memo)); return true; } catch (e) { return false; } }
  try { global.addEventListener && global.addEventListener('storage', e => { if (!e || e.key === CLAVE || e.key === null) memo = null; }); } catch (e) {}
  /** Los mandos conectados, sin arreglar. */
  function mandos() {
    try { const n = global.navigator; return n && n.getGamepads ? [...n.getGamepads()].filter(p => p && p.connected !== false) : []; } catch (e) { return []; }
  }

  global.GuinoMando = { CLAVE, PIEZAS, ESTANDAR, ARRIBA, deArriba, nuevo, lee, pon, quita, activa, arregla, tiene, pulsadas, nuevaPulsacion, foto, nombreCorto,
    carga: cargada, guarda, mandos, olvidaMemo() { memo = null; } };
})(typeof window !== 'undefined' ? window : globalThis);
