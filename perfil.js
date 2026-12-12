// Guiño: el perfil de quien juega, guardado en el propio aparato (sin cuentas, sin contraseñas, sin servidor).
//
// Va en la memoria del navegador, clave «guino.perfiles», con este aspecto:
//   { v: 1, activo: 'p1', lista: [ { id: 'p1', nombre: 'Ana', preguntado: true,
//                                    ajustes: { sonido: 'alto' | 'bajo' | 'no', encendido: 'sorpresas' | 'tranquilo' | 'no' } } ] }
// Hoy hay un solo perfil por aparato; la lista está para que mañana puedan ser varios sin cambiar lo guardado.
//   nombre:      cómo saluda el menú. Vacío: saluda sin nombre.
//   preguntado:  si ya se ha preguntado el nombre (o se ha saltado, o se ha dejado puesto con ?para=). Si no, se pregunta.
//   ajustes:     sonido (alto, bajo o sin sonido) y encendido (con sorpresas, siempre Despierta, o sin encendido).
//
// Un juego que quiera el nombre (misma dirección que Guiño, p. ej. dentro de un marco) puede leerlo así, sin cargar nada:
//   const p = JSON.parse(localStorage.getItem('guino.perfiles') || 'null'); const yo = p && p.lista.find(x => x.id === p.activo);
//   yo && yo.nombre   // '' si no hay
// o cargar este archivo y usar GuinoPerfil.nombre().
//
// «Empezar de cero en este dispositivo» borra solo lo de Guiño (OLVIDABLES): perfil, ajustes y recuerdos de la estantería.
// Las partidas de los juegos (terrible.partida, friolera-monte, comisaria-dos.*, …) no se tocan.
(function (global) {
  'use strict';
  const CLAVE = 'guino.perfiles';
  const OLVIDABLES = { local: ['guino.perfiles', 'guino.recuerdo', 'guino.portadas', 'guino.cartas'], sesion: ['guino.salida'] };
  const AJUSTES = {
    sonido: { alto: 1, bajo: .4, no: 0 },
    encendido: ['sorpresas', 'tranquilo', 'no'],
  };
  const POR_DEFECTO = { sonido: 'alto', encendido: 'sorpresas' };
  const MAX = 18;   // letras del nombre

  const limpia = n => String(n == null ? '' : n).replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, MAX);
  const nuevoPerfil = id => ({ id, nombre: '', preguntado: false, ajustes: { ...POR_DEFECTO } });
  function nuevo() { return { v: 1, activo: 'p1', lista: [nuevoPerfil('p1')] }; }

  /** Lee lo guardado (texto o nada) y lo deja siempre bien formado. */
  function lee(texto) {
    let d = null; try { d = typeof texto === 'string' ? JSON.parse(texto) : texto; } catch (e) {}
    if (!d || typeof d !== 'object' || !Array.isArray(d.lista) || !d.lista.length) return nuevo();
    const lista = d.lista.filter(p => p && typeof p.id === 'string').map(p => ({
      id: p.id, nombre: limpia(p.nombre), preguntado: !!p.preguntado,
      ajustes: {
        sonido: p.ajustes && AJUSTES.sonido[p.ajustes.sonido] != null ? p.ajustes.sonido : POR_DEFECTO.sonido,
        encendido: p.ajustes && AJUSTES.encendido.includes(p.ajustes.encendido) ? p.ajustes.encendido : POR_DEFECTO.encendido,
      },
    }));
    if (!lista.length) return nuevo();
    return { v: 1, activo: lista.some(p => p.id === d.activo) ? d.activo : lista[0].id, lista };
  }
  const activo = d => d.lista.find(p => p.id === d.activo) || d.lista[0];
  /** Devuelve uno nuevo con el perfil activo cambiado (cambios: { nombre, preguntado, ajustes: {…} }). */
  function cambia(d, cambios) {
    const yo = activo(d), otro = { ...yo, ajustes: { ...yo.ajustes, ...(cambios.ajustes || {}) } };
    if ('nombre' in cambios) otro.nombre = limpia(cambios.nombre);
    if ('preguntado' in cambios) otro.preguntado = !!cambios.preguntado;
    return lee({ ...d, lista: d.lista.map(p => (p.id === yo.id ? otro : p)) });
  }

  // ---------- en el navegador ----------
  const almacen = () => { try { return global.localStorage || null; } catch (e) { return null; } };
  function carga() { const a = almacen(); try { return lee(a && a.getItem(CLAVE)); } catch (e) { return nuevo(); } }
  function guarda(d) { const a = almacen(); try { a && a.setItem(CLAVE, JSON.stringify(d)); return true; } catch (e) { return false; } }
  const nombre = () => activo(carga()).nombre;
  /** Empezar de cero en este aparato: borra solo lo de Guiño. */
  function olvida() {
    const a = almacen(); for (const k of OLVIDABLES.local) try { a && a.removeItem(k); } catch (e) {}
    for (const k of OLVIDABLES.sesion) try { global.sessionStorage.removeItem(k); } catch (e) {}
  }

  global.GuinoPerfil = { CLAVE, OLVIDABLES, AJUSTES, POR_DEFECTO, MAX, limpia, nuevo, lee, activo, cambia, carga, guarda, nombre, olvida };
})(typeof window !== 'undefined' ? window : globalThis);
