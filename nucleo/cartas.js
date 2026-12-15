// Guiño: las cartas. De vez en cuando aparece un sobre en el menú (abajo a la izquierda, encima del botón del álbum); al tocarlo se abre y se lee una nota,
// un dibujo o una foto. Queda leída y guardada en el cajón (Ajustes → Cartas), para releerla cuando se quiera.
//
// De dónde salen: de cartas/cartas.json, en la misma dirección que Guiño (sin servidor ni cuentas). Cómo se añade una, en
// cartas/LEEME.md. Cada carta:
//   id:       nombre corto y único (la tablet recuerda con él si ya la ha leído). No se cambia después de publicarla.
//   desde:    'AAAA-MM-DD': no aparece antes de ese día.
//   titulo:   lo que pone en el sobre y arriba de la carta.
//   texto:    la nota (puede ir vacía si es solo un dibujo o una foto). Los saltos de línea se respetan.
//   imagen:   (si lleva) la ruta del dibujo o la foto, p. ej. 'cartas/ejemplo.svg'.
//   firma:    (si lleva) quién la manda, abajo a la derecha.
//   borrador: true: solo se ve abriendo Guiño con ?borradores en la dirección (para ver cómo queda antes de que llegue).
//
// La regla de «de vez en cuando»: sale la carta sin leer más antigua de las que ya pueden salir, y como mucho una nueva al día
// (si hoy ya se ha abierto una, la siguiente espera a mañana). Con el mando: Select (Ajustes) → Cartas.
// Lo leído va en la memoria del aparato, clave «guino.cartas»: { v: 1, leidas: { id: 'AAAA-MM-DD' } }. Entra en la copia de
// seguridad y se olvida con «Empezar de cero».
(function (global) {
  'use strict';
  const CLAVE = 'guino.cartas', ARCHIVO = 'cartas/cartas.json';

  // ---------- la regla (sin pantalla) ----------
  const fecha = t => { const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(t || '')); return m ? `${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}` : null; };
  const diaTexto = d => `${d.a}-${String(d.m).padStart(2, '0')}-${String(d.d).padStart(2, '0')}`;
  /** Las cartas bien formadas, ordenadas por fecha. */
  function limpia(json) {
    const xs = json && Array.isArray(json.cartas) ? json.cartas : Array.isArray(json) ? json : [];
    const vistas = new Set();
    return xs.filter(c => c && typeof c.id === 'string' && c.id && fecha(c.desde) && !vistas.has(c.id) && vistas.add(c.id))
      .map(c => ({ id: c.id, desde: fecha(c.desde), titulo: String(c.titulo || 'Una carta'), texto: String(c.texto || ''),
        imagen: typeof c.imagen === 'string' && c.imagen ? c.imagen : null, firma: String(c.firma || ''), borrador: !!c.borrador }))
      .sort((a, b) => (a.desde < b.desde ? -1 : a.desde > b.desde ? 1 : 0));
  }
  const nuevoEstado = () => ({ v: 1, leidas: {} });
  function leeEstado(t) { let d = null; try { d = JSON.parse(t); } catch (e) {} return d && d.leidas && typeof d.leidas === 'object' ? { v: 1, leidas: { ...d.leidas } } : nuevoEstado(); }
  /** Las que ya pueden salir hoy. */
  const llegadas = (cartas, hoy, borradores = false) => cartas.filter(c => c.desde <= hoy && (!c.borrador || borradores));
  /** El sobre de hoy: la carta sin leer más antigua, si hoy no se ha abierto ya otra. Si no, null. */
  function sobre(cartas, estado, hoy, borradores = false) {
    if (Object.values(estado.leidas).includes(hoy)) return null;
    return llegadas(cartas, hoy, borradores).find(c => !estado.leidas[c.id]) || null;
  }
  /** El cajón: las leídas, la última arriba. */
  const cajon = (cartas, estado) => cartas.filter(c => estado.leidas[c.id]).sort((a, b) => (estado.leidas[a.id] < estado.leidas[b.id] ? 1 : -1) || (a.desde < b.desde ? 1 : -1));
  const leida = (estado, id, hoy) => (estado.leidas[id] ? estado : { v: 1, leidas: { ...estado.leidas, [id]: hoy } });

  // ---------- en el navegador ----------
  const doc = global.document;
  const PA = () => global.GuinoPantallas;
  const hoyDe = () => diaTexto(global.GuinoLlegadas ? global.GuinoLlegadas.hoy() : (d => ({ a: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate() }))(new Date()));
  const BORRADORES = !!global.location && new URLSearchParams(global.location.search).has('borradores');
  let cartas = [], estado = nuevoEstado(), cargadas = false, sonar = () => {};
  const guarda = () => { try { global.localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch (e) {} };
  const relee = () => { try { estado = leeEstado(global.localStorage.getItem(CLAVE)); } catch (e) { estado = nuevoEstado(); } };

  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const bonita = f => { const [a, m, d] = f.split('-').map(Number); return `${d} de ${MESES[m - 1]}`; };
  const ESTILO = `
    #ct-sobre { position: fixed; z-index: 3; left: max(10px, env(safe-area-inset-left)); bottom: calc(max(12px, env(safe-area-inset-bottom)) + 50px); display: none;   /* encima del botón del álbum (album.js) */
      border: 0; background: none; padding: 6px; cursor: pointer; -webkit-tap-highlight-color: transparent; }
    #ct-sobre.ct-ve { display: block; animation: ct-llega .7s cubic-bezier(.3,1.6,.5,1) both, ct-mece 3.2s ease-in-out .7s infinite; }
    #ct-sobre svg { width: clamp(66px, 10vmin, 96px); height: auto; display: block; filter: drop-shadow(0 6px 12px rgba(0,0,0,.4)); }
    #ct-sobre .ct-punto { position: absolute; top: 2px; right: 0; width: 14px; height: 14px; border-radius: 50%; background: #e2725b; box-shadow: 0 0 0 3px #0b2a33; }
    @keyframes ct-llega { from { transform: translateY(120%) rotate(-12deg); opacity: 0; } }
    @keyframes ct-mece { 0%, 78%, 100% { transform: rotate(0); } 84% { transform: rotate(-7deg); } 90% { transform: rotate(6deg); } 95% { transform: rotate(-3deg); } }
    #pg .ct-carta { background: #fbf4e6; color: #4a3a2c; border-radius: 18px; padding: clamp(16px, 3.5vmin, 30px); text-align: left; margin: 4px 0 6px;
      box-shadow: 0 14px 34px rgba(0,0,0,.35); animation: ct-sale .7s cubic-bezier(.2,1.2,.4,1) both; max-height: 72vh; overflow-y: auto; -webkit-user-select: text; user-select: text; }
    @keyframes ct-sale { from { transform: translateY(40px) scale(.92); opacity: 0; } }
    #pg .ct-carta h2 { margin: 0 0 10px; font-size: clamp(22px, 4.4vmin, 32px); color: #1e7f76; }
    #pg .ct-carta img { display: block; max-width: 100%; max-height: 30vh; margin: 6px auto 12px; border-radius: 12px; }
    #pg .ct-carta p { margin: 0; font-weight: 600; font-size: clamp(16px, 3vmin, 21px); line-height: 1.45; white-space: pre-line; }
    #pg .ct-firma { text-align: right; font-weight: 800; margin-top: 12px; color: #1e7f76; font-size: clamp(16px, 3vmin, 21px); }
    #pg .ct-fecha { font-weight: 700; font-size: 13px; opacity: .55; margin-bottom: 4px; }
    #pg .ct-lista { display: flex; flex-direction: column; gap: 10px; margin: 6px 0; text-align: left; }
    #pg .ct-lista .pg-b { display: flex; justify-content: space-between; gap: 12px; text-align: left; border-radius: 18px; }
    #pg .ct-lista .pg-b small { opacity: .6; font-weight: 600; white-space: nowrap; }`;
  const SOBRE = `<svg viewBox="0 0 80 56" aria-hidden="true"><rect x="2" y="4" width="76" height="50" rx="7" fill="#fbf4e6"/>
    <path d="M4 9 L40 34 L76 9" fill="none" stroke="#e2b9a6" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="40" cy="33" r="8" fill="#2ec4b6"/><circle cx="37" cy="33" r="2.4" fill="none" stroke="#fbf4e6" stroke-width="1.6"/><circle cx="43" cy="33" r="2.4" fill="none" stroke="#fbf4e6" stroke-width="1.6"/></svg>`;
  let estilo = null, boton = null;
  function ponEstilo() { if (estilo) return; estilo = doc.createElement('style'); estilo.textContent = ESTILO; doc.head.appendChild(estilo); }

  function abreCarta(c, vuelve) {
    const P = PA(); ponEstilo();
    if (!estado.leidas[c.id]) { estado = leida(estado, c.id, hoyDe()); guarda(); }
    const pant = P.abre(`
      <div class="ct-carta" role="document">
        <div class="ct-fecha">${P.esc(bonita(c.desde))}</div>
        <h2>${P.esc(c.titulo)}</h2>
        ${c.imagen ? `<img src="${P.esc(c.imagen)}" alt="">` : ''}
        ${c.texto ? `<p>${P.esc(c.texto)}</p>` : ''}
        ${c.firma ? `<div class="ct-firma">${P.esc(c.firma)}</div>` : ''}
      </div>
      <div class="pg-botones"><button class="pg-b pg-si" data-que="guardar" data-primero="1">Guardar en el cajón</button></div>`,
      { cual: 'carta', ancha: true, suena: sonar, atras: vuelve });
    pant.querySelector('[data-que="guardar"]').addEventListener('click', () => { sonar('vuelta'); vuelve(); });
    if (P.enMando()) P.enfoca(pant.querySelector('[data-primero]'), true);
    sonar('abre'); ve();
    return pant;
  }
  /** El cajón: la carta nueva (si hay) arriba, y las leídas. */
  function abreCajon(vuelve, suena) {
    const P = PA(); ponEstilo(); if (suena) sonar = (n, d) => { try { suena(n, d); } catch (e) {} };
    relee();
    const hoy = hoyDe(), nueva = sobre(cartas, estado, hoy, BORRADORES), viejas = cajon(cartas, estado);
    const fila = (c, nv) => `<button class="pg-b" data-carta="${P.esc(c.id)}"><span>${nv ? '✉ ' : ''}${P.esc(c.titulo)}</span><small>${nv ? 'nueva' : P.esc(bonita(c.desde))}</small></button>`;
    const pant = P.abre(`${P.ARO}
      <div class="pg-titulo">Cartas</div>
      <p class="pg-sub">${nueva || viejas.length ? 'Las que te han llegado, para releerlas cuando quieras.' : 'Aún no ha llegado ninguna. Cuando llegue, verás un sobre en el menú.'}</p>
      <div class="ct-lista">${nueva ? fila(nueva, true) : ''}${viejas.map(c => fila(c, false)).join('')}</div>
      <div class="pg-botones"><button class="pg-b pg-si" data-que="volver" data-primero="1">Volver</button></div>`,
      { cual: 'cajon', suena: sonar, atras: vuelve });
    pant.querySelector('[data-que="volver"]').addEventListener('click', vuelve);
    pant.querySelectorAll('[data-carta]').forEach(b => b.addEventListener('click', () => {
      const c = cartas.find(x => x.id === b.dataset.carta); if (c) abreCarta(c, () => abreCajon(vuelve));
    }));
    if (P.enMando()) P.enfoca(pant.querySelector(nueva ? '[data-carta]' : '[data-primero]'), true);
    return pant;
  }

  // El sobre se ve cuando se ve el botón de Ajustes (menú, sin pantallas encima ni juego abierto) y hay carta nueva.
  function ve() {
    if (!boton) return;
    const ajustes = doc.getElementById('pg-abre'), hay = cargadas && !!sobre(cartas, estado, hoyDe(), BORRADORES);
    const si = hay && !!ajustes && ajustes.classList.contains('pg-ve');
    if (si !== boton.classList.contains('ct-ve')) boton.classList.toggle('ct-ve', si);
  }
  function arranca() {
    ponEstilo(); relee();
    boton = doc.createElement('button'); boton.id = 'ct-sobre'; boton.type = 'button'; boton.setAttribute('aria-label', 'Ha llegado una carta. Ábrela.');
    boton.innerHTML = SOBRE + '<span class="ct-punto"></span>';
    boton.addEventListener('pointerdown', e => e.stopPropagation());
    boton.addEventListener('click', e => {
      e.stopPropagation(); const c = sobre(cartas, estado, hoyDe(), BORRADORES); if (!c) return;
      boton.classList.remove('ct-ve'); abreCarta(c, () => PA().cierra());
    });
    doc.body.appendChild(boton);
    setInterval(ve, 250);
    fetch(ARCHIVO, { cache: 'no-cache' }).then(r => (r.ok ? r.json() : null)).then(j => { cartas = limpia(j); cargadas = true; ve(); }).catch(() => { cargadas = true; });
  }
  // Escondidas (extras.cartas: false en juegos.js): ni sobre ni fila en Ajustes.
  const seVe = () => !global.GuinoJuegos || !global.GuinoJuegos.hay || global.GuinoJuegos.hay('cartas');
  if (doc && seVe()) {
    if (PA()) PA().extra({ id: 'cartas', et: 'Cartas', boton: 'Abrir el cajón', abre: abreCajon });
    if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', arranca); else arranca();
  }
  global.GuinoCartas = { CLAVE, ARCHIVO, limpia, leeEstado, llegadas, sobre, cajon, leida, abreCajon, estado: () => estado, cartas: () => cartas };
})(typeof window !== 'undefined' ? window : globalThis);
