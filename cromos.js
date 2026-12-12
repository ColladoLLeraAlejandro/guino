// Guiño: los cromos que dan los juegos. Se guardan en el propio aparato (misma dirección que Guiño, como el perfil).
//
// Un juego da un cromo así (una sola línea; si ya lo tenía, no pasa nada; si no hay memoria, tampoco):
//   darCromo('terrible', 'campana')
// En los juegos de TypeScript va en su `cromo.ts` (igual en los tres, sin cargar nada de Guiño). Un juego hecho a mano
// puede cargar este archivo y llamar a GuinoCromos.darCromo(juego, id).
//
// Va en la memoria del navegador, clave «guino.cromos», con este aspecto:
//   { v: 1, tengo: { 'terrible/campana': { cuando: 1765560000000, visto: false } } }
//   cuando: cuándo se consiguió (milisegundos).   visto: si Guiño ya lo ha celebrado al enseñar el menú.
// Si el juego va dentro de Guiño (en su marco), además le avisa al momento con un mensaje
//   { guino: 'cromo', juego, id }   y Guiño enseña un aviso pequeño encima, sin cortar la partida.
// Con el juego abierto suelto no hay nadie a quien avisar: se guarda y Guiño lo celebra la próxima vez que enseñe el menú.
// Ojo: solo se ve en Guiño si el juego va en la misma dirección (montado dentro, o en GitHub Pages). Abierto desde su
// dirección de siempre (otra web), la memoria es otra.
//
// Qué cromos hay, su nombre, su pista y su dibujo: cromos-lista.js. Un cromo que llegue y no esté en la lista se guarda
// igual, pero no sale en el álbum hasta que se apunte allí.
// «Empezar de cero en este dispositivo» no borra los cromos: son como las partidas.
(function (global) {
  'use strict';
  const CLAVE = 'guino.cromos';
  const ID = /^[a-z0-9-]{1,40}$/;
  const clave = (juego, id) => `${juego}/${id}`;
  function nuevo() { return { v: 1, tengo: {} }; }

  /** Lee lo guardado (texto, objeto o nada) y lo deja siempre bien formado. */
  function lee(texto) {
    let d = null; try { d = typeof texto === 'string' ? JSON.parse(texto) : texto; } catch (e) {}
    const r = nuevo();
    if (!d || typeof d !== 'object' || !d.tengo || typeof d.tengo !== 'object') return r;
    for (const [k, v] of Object.entries(d.tengo)) {
      const [j, i] = k.split('/'); if (!ID.test(j || '') || !ID.test(i || '')) continue;
      r.tengo[k] = { cuando: v && Number.isFinite(+v.cuando) ? +v.cuando : 0, visto: !!(v && v.visto) };
    }
    return r;
  }
  const tiene = (d, juego, id) => !!d.tengo[clave(juego, id)];
  /** Devuelve uno nuevo con el cromo dado (o el mismo, si ya lo tenía o el nombre no vale). */
  function da(d, juego, id, cuando) {
    if (!ID.test(juego) || !ID.test(id) || tiene(d, juego, id)) return d;
    return { v: 1, tengo: { ...d.tengo, [clave(juego, id)]: { cuando: cuando || Date.now(), visto: false } } };
  }
  /** Los que aún no se han celebrado y están en la lista, por orden de llegada: [{ juego, id, cromo }]. */
  function nuevos(d, lista) {
    return Object.entries(d.tengo).filter(([, v]) => !v.visto).sort((a, b) => a[1].cuando - b[1].cuando)
      .map(([k]) => { const [juego, id] = k.split('/'); return { juego, id, cromo: busca(lista, juego, id) }; }).filter(x => x.cromo);
  }
  function marcaVistos(d, cuales) {
    const t = { ...d.tengo }; for (const { juego, id } of cuales) { const k = clave(juego, id); if (t[k]) t[k] = { ...t[k], visto: true }; }
    return { v: 1, tengo: t };
  }
  const busca = (lista, juego, id) => ((lista && lista[juego]) || []).find(c => c.id === id) || null;
  /** Cuántos tiene de un juego (o de todos, sin juego) y cuántos hay. */
  function cuenta(d, lista, juego) {
    const js = juego ? [juego] : Object.keys(lista || {}); let si = 0, hay = 0;
    for (const j of js) for (const c of lista[j] || []) { hay++; if (tiene(d, j, c.id)) si++; }
    return { si, hay };
  }

  // ---------- en el navegador ----------
  const almacen = () => { try { return global.localStorage || null; } catch (e) { return null; } };
  function carga() { const a = almacen(); try { return lee(a && a.getItem(CLAVE)); } catch (e) { return nuevo(); } }
  function guarda(d) { const a = almacen(); try { a && a.setItem(CLAVE, JSON.stringify(d)); return true; } catch (e) { return false; } }
  /** Lo que llama un juego. true si es nuevo. Nunca falla: sin memoria, no hace nada. */
  function darCromo(juego, id) {
    try {
      const d = carga(); if (tiene(d, juego, id)) return false;
      const e = da(d, juego, id); if (e === d || !guarda(e)) return false;
      if (global.parent && global.parent !== global) global.parent.postMessage({ guino: 'cromo', juego, id }, global.location.origin);
      return true;
    } catch (e) { return false; }
  }

  global.GuinoCromos = { CLAVE, ID, clave, nuevo, lee, tiene, da, nuevos, marcaVistos, busca, cuenta, carga, guarda, darCromo };
})(typeof window !== 'undefined' ? window : globalThis);
