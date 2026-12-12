// Guiño: lo próximo que llega. Una ficha de juegos.js con `llega: 'AAAA-MM-DD'` sale en la estantería como caja cerrada (el
// sitio «por abrir», sin portada ni nombre) y, debajo, la fecha: «Llega el 6 de enero · faltan 25 días».
// Ese día (y desde entonces), si la ficha tiene `url`, el juego aparece como siempre: envuelto, con Lazo al encender, y se
// desenvuelve al tocarlo. Sin `url`, la caja se queda cerrada y la fecha se quita.
//
// Cómo: index.html, al arrancar, pasa el catálogo por GuinoLlegadas.aplica(). A los juegos que aún no han llegado les quita
// url, portada, nombre y turno (así nadie los anuncia antes de tiempo: ni el menú, ni Lazo, ni las portadas) y les pone
// `cartel` y `faltan`, que el menú pinta debajo de la caja. El día de hoy es el del aparato, o el de ?dia=AAAA-MM-DD.
(function (global) {
  'use strict';
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const lee = t => { const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(t || '').trim()); return m ? { a: +m[1], m: +m[2], d: +m[3] } : null; };
  const num = f => Math.round(Date.UTC(f.a, f.m - 1, f.d) / 864e5);
  /** Hoy: el del aparato, o el de ?dia= en la dirección (para enseñar y probar). */
  function hoy(busca = global.location ? global.location.search : '', ahora = new Date()) {
    let d = null; try { d = lee(new URLSearchParams(busca).get('dia')); } catch (e) {}
    return d || { a: ahora.getFullYear(), m: ahora.getMonth() + 1, d: ahora.getDate() };
  }
  /** Lo que se lee debajo de la caja: { cartel: 'Llega el 6 de enero', faltan: 'faltan 25 días' }, o null si ya ha llegado. */
  function textos(llega, dia) {
    const f = lee(llega); if (!f) return null;
    const n = num(f) - num(dia); if (n <= 0) return null;
    const otroAnio = f.a !== dia.a && n > 200;
    return { cartel: n === 1 ? 'Llega mañana' : `Llega el ${f.d} de ${MESES[f.m - 1]}${otroAnio ? ` de ${f.a}` : ''}`, faltan: n === 1 ? '¡ya casi!' : `faltan ${n} días`, dias: n };
  }
  /** El catálogo de hoy: los juegos que aún no han llegado, como caja cerrada con su fecha. No cambia el que recibe. */
  function aplica(cat, dia = hoy()) {
    if (!cat || !Array.isArray(cat.juegos)) return cat;
    return { ...cat, juegos: cat.juegos.map(j => {
      if (!j || !j.llega) return j;
      const t = textos(j.llega, dia);
      if (!t) { const { llega, ...resto } = j; return resto; }                                           // ya ha llegado: como siempre
      return { id: j.id, llega: j.llega, cartel: t.cartel, faltan: t.faltan, dias: t.dias, luz: j.luz };   // aún no: caja cerrada
    }) };
  }
  global.GuinoLlegadas = { lee, hoy, textos, aplica };
})(typeof window !== 'undefined' ? window : globalThis);
