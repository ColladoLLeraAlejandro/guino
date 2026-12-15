// Guiño: los regalos con llave. Una ficha de juegos.js con `llave: 'palabra'` sale en la estantería como caja cerrada (el
// sitio «por abrir», sin portada, nombre, turno ni luz) y, debajo, «Un regalo» y «se abre más adelante». Tocarla dice «no».
// Se abre entrando una vez en Guiño con ?llave=palabra en la dirección (sin mayúsculas ni tildes: ?llave=Abrígate vale).
// El aparato lo apunta en su memoria (guino.llaves: { v: 1, ids: [...] }) y quita la palabra de la dirección. Desde entonces
// el juego llega como cualquier juego nuevo: Lazo al encender, y a la vista. Una palabra que no es no hace nada ni se guarda.
// «Empezar de cero» y ?olvida no borran las llaves: un regalo abierto no se vuelve a cerrar.
// Si la ficha lleva también `llega`, vale cualquiera de las dos: la llave, o que llegue el día (eso lo hace nucleo/llegadas.js).
// Con ?prueba o ?grabar, la llave abre solo esa vez, sin guardar.
//
// Cómo: este archivo va justo después de juegos.js. Al cargar, cambia GuinoJuegos.juegos por el de este aparato (las cerradas,
// como caja), así nadie la anuncia: ni el menú, ni Lazo, ni las portadas, ni el álbum, ni la copia. GuinoJuegos.todos no cambia.
(function (global) {
  'use strict';
  const CLAVE = 'guino.llaves';
  /** La palabra, sin mayúsculas, tildes ni espacios a los lados. */
  const normaliza = t => String(t == null ? '' : t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  /** Las llaves guardadas (ids), del texto de la memoria. Acepta también una lista suelta. Cualquier cosa rara: ninguna. */
  function lee(texto) {
    let v = null; try { v = JSON.parse(texto || 'null'); } catch (e) { return []; }
    const ids = Array.isArray(v) ? v : v && Array.isArray(v.ids) ? v.ids : [];
    return [...new Set(ids.filter(x => typeof x === 'string' && x))];
  }
  const escribe = ids => JSON.stringify({ v: 1, ids });
  /** Qué fichas abre esta palabra (ids). Una palabra vacía o que no es: ninguna. */
  function abre(juegos, palabra) {
    const p = normaliza(palabra); if (!p) return [];
    return (juegos || []).filter(j => j && j.llave && normaliza(j.llave) === p).map(j => j.id);
  }
  /** Los juegos de este aparato: los de llave que no tiene, como caja cerrada. No cambia los que recibe. */
  function aplica(juegos, tengo = []) {
    return (juegos || []).map(j => {
      if (!j || !j.llave) return j;
      const { llave, ...resto } = j;
      if (tengo.includes(j.id)) { const { llega, ...abierto } = resto; return abierto; }   // con llave: abierto, haya fecha o no
      if (j.llega) return resto;                                                          // sin llave pero con fecha: lo decide llegadas.js
      return { id: j.id, cerrada: true, cartel: 'Un regalo', faltan: 'se abre más adelante' };
    });
  }
  /** Lo que hace la página al cargar: mira ?llave=, la guarda si abre algo, la quita de la dirección y aplica. */
  function arranca() {
    const J = global.GuinoJuegos; if (!J || !Array.isArray(J.juegos)) return;
    let q = null; try { q = new URLSearchParams(global.location.search); } catch (e) { q = new URLSearchParams(''); }
    const guarda = !q.has('prueba') && !q.has('grabar');
    let tengo = []; try { tengo = lee(global.localStorage.getItem(CLAVE)); } catch (e) {}
    if (q.has('llave')) {
      const nuevas = abre(J.todos, q.get('llave')).filter(id => !tengo.includes(id));
      if (nuevas.length) { tengo = [...tengo, ...nuevas]; if (guarda) try { global.localStorage.setItem(CLAVE, escribe(tengo)); } catch (e) {} }
      try { const u = new URL(global.location.href); u.searchParams.delete('llave'); global.history.replaceState(global.history.state, '', u.href); } catch (e) {}
    }
    J.juegos = aplica(J.juegos, tengo);
  }
  global.GuinoLlaves = { CLAVE, normaliza, lee, escribe, abre, aplica };
  if (global.document && global.location) arranca();
})(typeof window !== 'undefined' ? window : globalThis);
