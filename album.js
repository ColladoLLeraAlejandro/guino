// Guiño: el álbum de cromos, la fiesta de los cromos nuevos y el aviso pequeño mientras se juega.
//   - El álbum: una página por juego, con los cromos conseguidos y los huecos de los que faltan (silueta y pista corta).
//     Tocar un cromo lo enseña en grande. Se abre con el botón «Álbum» (abajo a la izquierda del menú), con la flecha abajo
//     o la C del teclado, o con la cruceta abajo del mando. Dentro, como los ajustes: cruceta y A, B para volver.
//   - La fiesta: al enseñarse el menú, si hay cromos que aún no se han celebrado, salen en grande («¡Cromo nuevo!»).
//   - El aviso: si un juego va dentro de Guiño y da un cromo, sale arriba un aviso pequeño unos segundos, sin tocar la partida.
// Va encima del menú con la misma capa que los ajustes (pantallas.js), así que el dedo, el teclado y el mando ya van solos.
// Lo guardado y cómo lo da un juego: cromos.js. Qué cromos hay y su dibujo: cromos-lista.js. Lo engancha index.html con
// GuinoAlbum.monta({ suena, libre, alCerrar }).
// En la dirección, para enseñar o probar (no guarda nada): ?cromos=todos (todos conseguidos), ?cromos=algunos (unos cuantos),
// ?cromos=nuevos (unos cuantos, y tres por celebrar).
(function (global) {
  'use strict';
  const doc = global.document, C = global.GuinoCromos, PA = global.GuinoPantallas;
  const LISTA = global.GuinoCromosLista || {};
  const JUEGOS = ((global.GuinoJuegos && global.GuinoJuegos.juegos) || []).filter(j => j.url && LISTA[j.id] && LISTA[j.id].length);   // (una caja cerrada, de llave o de fecha, no tiene página)
  // Lo que cuenta y se celebra: solo los juegos que se ven (los ocultos de juegos.js, no). Lo guardado no se toca.
  const VISTA = Object.fromEntries(JUEGOS.map(j => [j.id, LISTA[j.id]]));
  const COL = { turq: '#2ec4b6', turqClaro: '#8be8dc', crema: '#f6ecd9', tinta: '#06302c', oro: '#ffd166' };
  const FUENTE = 'ui-rounded, "SF Pro Rounded", "Arial Rounded MT Bold", "Nunito", system-ui, sans-serif';
  const q = new URLSearchParams(global.location ? global.location.search : '');
  const DE_MUESTRA = q.get('cromos'), SIN_GUARDAR = !!DE_MUESTRA || q.has('prueba') || q.has('grabar');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // Escondido (extras.album: false en juegos.js): ni botón, ni teclas, ni fiesta, ni aviso. Los cromos se guardan igual.
  const SE_VE = !global.GuinoJuegos || !global.GuinoJuegos.hay || global.GuinoJuegos.hay('album');

  // ---------- lo guardado (o el de muestra, que no se guarda) ----------
  let memoria = null;
  if (DE_MUESTRA) {
    let d = C.nuevo(), n = 0; const t0 = Date.UTC(2026, 11, 20, 18);
    for (const j of JUEGOS) LISTA[j.id].forEach((c, i) => { if (DE_MUESTRA === 'todos' || (i * 7 + j.id.length) % 3 !== 0) d = C.da(d, j.id, c.id, t0 + (n++) * 36e5); });
    d = C.marcaVistos(d, C.nuevos(d, VISTA));
    if (DE_MUESTRA === 'nuevos') { const k = Object.keys(d.tengo).slice(-3); for (const x of k) d.tengo[x] = { ...d.tengo[x], visto: false }; }
    memoria = d;
  }
  const lee = () => (memoria ? C.lee(memoria) : C.carga());
  const guarda = d => { if (memoria) memoria = d; else if (!SIN_GUARDAR) C.guarda(d); };

  // ---------- el aspecto ----------
  const css = `
  #pg[data-pantalla="album"] .pg-caja, #pg[data-pantalla="cromo"] .pg-caja, #pg[data-pantalla="fiesta"] .pg-caja { width: min(980px, 100%); }
  #pg[data-pantalla="cromo"] .pg-caja { width: min(640px, 100%); }
  .cr-cabeza { display: flex; align-items: center; justify-content: center; gap: 12px; flex-wrap: wrap; }
  .cr-cabeza .pg-aros { width: clamp(44px, 7vmin, 64px); margin: 0; }
  .cr-cabeza .pg-titulo { margin: 0; }
  .cr-total { font-weight: 800; font-size: clamp(14px, 2.4vmin, 18px); padding: .3em .8em; border-radius: 999px; background: rgba(46,196,182,.16); color: ${COL.turqClaro}; }
  .cr-pestanas { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; margin: 14px 0 16px; }
  .cr-pestanas .pg-b { display: inline-flex; align-items: center; gap: .5em; padding: .5em 1.1em; }
  .cr-pestanas .pg-b i { width: .7em; height: .7em; border-radius: 50%; background: rgb(var(--luz)); box-shadow: 0 0 8px rgba(var(--luz), .7); }
  .cr-pestanas .pg-b small { font-size: .78em; opacity: .7; font-weight: 700; }
  .cr-pestanas .pg-b.pg-si small { opacity: .8; }
  .cr-rejilla { display: grid; grid-template-columns: repeat(auto-fill, minmax(clamp(98px, 17vmin, 156px), 1fr)); gap: clamp(10px, 1.8vmin, 16px); padding: 4px; }
  .cr-carta { position: relative; display: block; width: 100%; aspect-ratio: 3 / 4; padding: 0; border: 0; border-radius: 14px; cursor: pointer;
    font-family: ${FUENTE}; color: ${COL.tinta}; overflow: hidden; transition: transform .14s, box-shadow .14s; -webkit-tap-highlight-color: transparent;
    background: ${COL.crema}; box-shadow: 0 8px 20px rgba(0,0,0,.35); container-type: inline-size; }
  .cr-carta:active { transform: scale(.96); }
  .cr-carta .cr-fondo { position: absolute; inset: 5cqw; border-radius: 9cqw 9cqw 7cqw 7cqw; overflow: hidden;
    background: radial-gradient(circle at 50% 42%, rgba(255,255,255,.55), rgba(255,255,255,0) 58%), linear-gradient(170deg, rgb(var(--luz)), rgba(var(--luz), .62) 60%, rgba(var(--luz), .38)); }
  .cr-carta .cr-fondo svg { position: absolute; inset: 0; width: 100%; height: 100%; }
  .cr-carta .cr-arte { position: absolute; left: 10cqw; right: 10cqw; top: 13cqw; aspect-ratio: 1; }
  .cr-carta .cr-arte svg { width: 100%; height: 100%; overflow: visible; filter: drop-shadow(0 1.2cqw 0 rgba(6,48,44,.22)); }
  .cr-carta .cr-nombre { position: absolute; left: 8cqw; right: 8cqw; bottom: 8cqw; padding: 2.4cqw 3cqw; border-radius: 99px; background: ${COL.crema};
    font-weight: 800; font-size: 9.6cqw; line-height: 1.05; text-align: center; box-shadow: 0 .8cqw 0 rgba(6,48,44,.18); }
  .cr-carta .cr-num { position: absolute; top: 8cqw; right: 9cqw; font-weight: 800; font-size: 8cqw; opacity: .7; }
  .cr-carta .cr-marca { position: absolute; top: 8.5cqw; left: 9cqw; width: 16cqw; fill: none; stroke: ${COL.tinta}; stroke-width: 11; opacity: .55; }
  .cr-carta.cr-oro { background: linear-gradient(135deg, #fff2c2, ${COL.oro} 35%, #d9a43a 60%, #ffe8a3); }
  .cr-carta.cr-oro::after { content: ''; position: absolute; inset: 0; pointer-events: none; mix-blend-mode: soft-light;
    background: linear-gradient(115deg, transparent 30%, rgba(255,255,255,.9) 45%, transparent 60%); background-size: 260% 100%; animation: cr-brillo 3.4s ease-in-out infinite; }
  @keyframes cr-brillo { 0% { background-position: 130% 0; } 55%, 100% { background-position: -40% 0; } }
  .cr-carta.cr-falta { background: rgba(246,236,217,.07); box-shadow: inset 0 0 0 2px rgba(246,236,217,.2); color: ${COL.crema}; }
  .cr-carta.cr-falta .cr-fondo { background: rgba(3,12,16,.35); }
  .cr-carta.cr-falta .cr-arte { top: 10cqw; left: 16cqw; right: 16cqw; }
  .cr-carta.cr-falta .cr-arte svg { filter: none; }
  .cr-sil { opacity: .17; } .cr-sil * { fill: ${COL.crema} !important; stroke: ${COL.crema} !important; }
  .cr-carta.cr-falta .cr-pista { position: absolute; left: 9cqw; right: 9cqw; bottom: 9cqw; font-weight: 700; font-size: 9cqw; line-height: 1.12; opacity: .78; text-align: center; }
  .cr-carta.cr-falta .cr-num { opacity: .4; color: ${COL.crema}; }
  .cr-carta.cr-nuevo { animation: cr-llega .9s cubic-bezier(.2,1.5,.4,1) both; }
  .cr-carta.cr-nuevo .cr-fondo::after { content: 'NUEVO'; position: absolute; top: 4cqw; left: 50%; transform: translateX(-50%); font-size: 7cqw; font-weight: 800;
    letter-spacing: .08em; padding: .6cqw 3cqw; border-radius: 99px; background: ${COL.tinta}; color: ${COL.crema}; }
  @keyframes cr-llega { from { transform: rotateY(90deg) scale(.6); opacity: 0; } }
  #pg .cr-carta.pg-foco { box-shadow: 0 0 0 4px ${COL.turqClaro}, 0 0 26px rgba(139,232,220,.6) !important; transform: scale(1.05); }
  .cr-grande { width: min(300px, 62vw, 46vh); margin: 4px auto 0; }
  .cr-grande .cr-carta { cursor: default; box-shadow: 0 18px 44px rgba(0,0,0,.5); }
  .cr-texto { font-weight: 700; font-size: clamp(16px, 2.8vmin, 21px); margin: 16px auto 4px; max-width: 30em; line-height: 1.35; }
  .cr-fecha { font-weight: 600; font-size: clamp(13px, 2.2vmin, 16px); opacity: .6; }
  .cr-fiesta { display: flex; gap: clamp(12px, 3vmin, 28px); justify-content: center; flex-wrap: wrap; margin: 16px 0 6px; perspective: 900px; }
  .cr-fiesta .cr-carta { width: clamp(120px, 24vmin, 210px); cursor: default; }
  .cr-fiesta .cr-carta:nth-child(2) { animation-delay: .25s; } .cr-fiesta .cr-carta:nth-child(3) { animation-delay: .5s; }
  @media (max-height: 460px) { .cr-pestanas { margin: 8px 0 10px; } .cr-grande { width: min(200px, 40vh); } .cr-fiesta .cr-carta { width: clamp(96px, 30vh, 150px); } }
  #cr-abre { position: fixed; z-index: 3; left: max(14px, env(safe-area-inset-left)); bottom: max(12px, env(safe-area-inset-bottom)); display: none;
    align-items: center; gap: 8px; padding: 9px 14px 9px 11px; border-radius: 999px; border: 2px solid rgba(46,196,182,.32); background: rgba(3,12,16,.28);
    color: rgba(246,236,217,.7); font: 700 14px ${FUENTE}; cursor: pointer; -webkit-tap-highlight-color: transparent; }
  #cr-abre svg { width: 20px; height: 20px; fill: none; stroke: ${COL.turq}; stroke-width: 2.2; stroke-linejoin: round; }
  #cr-abre.cr-ve { display: flex; }
  #cr-abre b { display: none; min-width: 18px; height: 18px; padding: 0 5px; border-radius: 9px; background: ${COL.oro}; color: ${COL.tinta}; font-size: 12px; line-height: 18px; text-align: center; }
  #cr-abre.cr-hay b { display: inline-block; }
  #cr-abre .cr-tecla-mando { display: none; opacity: .7; font-size: 12px; border: 1.5px solid rgba(246,236,217,.4); border-radius: 6px; padding: 0 5px; }
  #cr-abre.cr-mando .cr-tecla-mando { display: inline; }
  #cr-aviso { position: fixed; z-index: 9; top: max(12px, env(safe-area-inset-top)); left: 50%; display: flex; align-items: center; gap: 12px;
    padding: 8px 18px 8px 8px; border-radius: 20px; pointer-events: none; font-family: ${FUENTE}; color: ${COL.crema};
    background: linear-gradient(180deg, rgba(20,62,72,.95), rgba(9,32,40,.96)); border: 2px solid rgba(46,196,182,.5); box-shadow: 0 12px 30px rgba(0,0,0,.45);
    transform: translate(-50%, -140%); transition: transform .45s cubic-bezier(.2,1.4,.4,1); }
  #cr-aviso.cr-ve { transform: translate(-50%, 0); }
  #cr-aviso .cr-carta { width: 46px; border-radius: 7px; box-shadow: none; flex: none; }
  #cr-aviso .cr-carta .cr-nombre, #cr-aviso .cr-carta .cr-num, #cr-aviso .cr-carta .cr-marca { display: none; }
  #cr-aviso .cr-carta .cr-arte { top: 18cqw; }
  #cr-aviso small { display: block; font-weight: 700; font-size: 12px; letter-spacing: .06em; text-transform: uppercase; color: ${COL.turqClaro}; }
  #cr-aviso span { display: block; font-weight: 800; font-size: 17px; }
  `;
  let estilo = null;
  function ponEstilo() { if (estilo || !doc) return; estilo = doc.createElement('style'); estilo.textContent = css; doc.head.appendChild(estilo); }

  // ---------- un cromo ----------
  const ARO = '<svg class="pg-aros" viewBox="0 0 120 56" aria-hidden="true"><circle cx="31" cy="28" r="22"/><circle cx="89" cy="28" r="22"/></svg>';
  const MARCA = '<svg class="cr-marca" viewBox="0 0 120 56" aria-hidden="true"><circle cx="31" cy="28" r="22"/><circle cx="89" cy="28" r="22"/></svg>';
  // los rayos del fondo, como los del encendido
  const RAYOS = (() => { let s = ''; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, b = a + Math.PI / 30, r = 160;
    s += `<path d="M50 42 L${(50 + Math.cos(a) * r).toFixed(1)} ${(42 + Math.sin(a) * r).toFixed(1)} L${(50 + Math.cos(b) * r).toFixed(1)} ${(42 + Math.sin(b) * r).toFixed(1)}Z"/>`; }
    return `<svg viewBox="0 0 100 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="rgba(255,255,255,.16)">${s}</g></svg>`; })();
  const juego = id => JUEGOS.find(j => j.id === id) || { id, nombre: id, luz: '46,196,182' };
  const numero = (j, c) => String(LISTA[j].indexOf(c) + 1).padStart(2, '0');
  /** El HTML de un cromo: conseguido (con su dibujo y su nombre) o hueco (silueta y pista). */
  function carta(j, c, tengo, extra = '') {
    const luz = juego(j).luz || '46,196,182', n = numero(j, c), arte = `<svg viewBox="0 0 100 100" aria-hidden="true">${c.dibujo || ''}</svg>`;
    if (!tengo) return `<button class="cr-carta cr-falta${extra}" data-juego="${j}" data-id="${c.id}" aria-label="Cromo ${+n}, sin conseguir. Pista: ${esc(c.pista)}" style="--luz:${luz}">
      <span class="cr-fondo"></span><span class="cr-num">${n}</span><span class="cr-arte"><svg viewBox="0 0 100 100" aria-hidden="true"><g class="cr-sil">${c.dibujo || ''}</g></svg></span>
      <span class="cr-pista">${esc(c.pista)}</span></button>`;
    return `<button class="cr-carta cr-tengo${c.oro ? ' cr-oro' : ''}${extra}" data-juego="${j}" data-id="${c.id}" aria-label="${esc(c.nombre)}" style="--luz:${luz}">
      <span class="cr-fondo">${RAYOS}</span>${MARCA}<span class="cr-num">${n}</span><span class="cr-arte">${arte}</span>
      <span class="cr-nombre">${esc(c.nombre)}</span></button>`;
  }
  const fecha = t => { try { return new Date(t).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return ''; } };

  // ---------- el álbum ----------
  let ctx = { suena() {}, libre: () => true, alCerrar() {} }, pagina = JUEGOS[0] ? JUEGOS[0].id : null, recienVistos = [];
  const suena = (n, d) => { try { ctx.suena(n, d); } catch (e) {} };
  function abreAlbum(enJuego, foco) {
    if (!JUEGOS.length) return;
    if (enJuego) pagina = enJuego;
    const d = lee(), tot = C.cuenta(d, VISTA), j = pagina;
    const pest = JUEGOS.map(x => { const k = C.cuenta(d, LISTA, x.id);
      return `<button class="pg-b${x.id === j ? ' pg-si' : ''}" data-pagina="${x.id}" style="--luz:${x.luz}" aria-pressed="${x.id === j}"><i></i>${esc(x.nombre)} <small>${k.si}/${k.hay}</small></button>`; }).join('');
    const cartas = LISTA[j].map(c => carta(j, c, C.tiene(d, j, c.id), recienVistos.includes(C.clave(j, c.id)) ? ' cr-nuevo' : '')).join('');
    const c = PA.abre(`<div class="cr-cabeza">${ARO}<div class="pg-titulo">Álbum de cromos</div><span class="cr-total">${tot.si} de ${tot.hay}</span></div>
      <div class="cr-pestanas" role="tablist">${pest}</div>
      <div class="cr-rejilla">${cartas}</div>
      <div class="pg-botones"><button class="pg-b pg-si" data-que="volver">Volver al menú</button></div>
      <div class="pg-pie">Cada juego guarda sus cromos en este dispositivo. Los huecos dicen por dónde buscar.</div>`,
      { cual: 'album', suena: ctx.suena, atras: cierraAlbum });
    c.dataset.pagina = j;
    c.querySelector('[data-que="volver"]').addEventListener('click', cierraAlbum);
    c.querySelectorAll('[data-pagina]').forEach(b => b.addEventListener('click', () => {
      if (b.dataset.pagina === pagina) return; pagina = b.dataset.pagina; recienVistos = []; suena('mueve', { i: 1 }); abreAlbum(null, `[data-pagina="${pagina}"]`);
    }));
    c.querySelectorAll('.cr-rejilla .cr-carta').forEach(b => b.addEventListener('click', () => { suena('abre'); abreCromo(b.dataset.juego, b.dataset.id); }));
    const f = c.querySelector(foco || `[data-pagina="${j}"]`);
    if (PA.enMando()) PA.enfoca(f, true); else try { f.focus({ preventScroll: true }); } catch (e) {}
    return c;
  }
  function cierraAlbum() { recienVistos = []; PA.cierra(); ctx.alCerrar(); }
  function abreCromo(j, id) {
    const d = lee(), c = C.busca(LISTA, j, id), t = d.tengo[C.clave(j, id)];
    const volver = () => { suena('mueve', { i: 0 }); abreAlbum(j, `.cr-rejilla [data-id="${id}"]`); };
    const caja = PA.abre(`<div class="cr-grande">${carta(j, c, !!t)}</div>
      ${t ? `<div class="pg-titulo">${esc(c.nombre)}</div><p class="cr-texto">${esc(c.texto)}</p><div class="cr-fecha">${esc(juego(j).nombre)} · ${fecha(t.cuando)}</div>`
        : `<div class="pg-titulo">Aún no</div><p class="cr-texto">Pista: ${esc(c.pista)}</p><div class="cr-fecha">${esc(juego(j).nombre)} · cromo ${+numero(j, c)} de ${LISTA[j].length}</div>`}
      <div class="pg-botones"><button class="pg-b pg-si" data-que="volver">Volver al álbum</button></div>`,
      { cual: 'cromo', suena: ctx.suena, atras: volver });
    caja.querySelector('.cr-grande .cr-carta').tabIndex = -1;
    caja.querySelector('[data-que="volver"]').addEventListener('click', volver);
    const f = caja.querySelector('[data-que="volver"]');
    if (PA.enMando()) PA.enfoca(f, true); else try { f.focus({ preventScroll: true }); } catch (e) {}
  }

  // ---------- la fiesta de los nuevos, al enseñar el menú ----------
  let fiestaEn = null;
  function fiesta() {
    const d = lee(), nv = C.nuevos(d, VISTA); if (!nv.length) return false;
    guarda(C.marcaVistos(d, nv)); recienVistos = nv.map(x => C.clave(x.juego, x.id));
    const vistos = nv.slice(-3), mas = nv.length - vistos.length, jg = [...new Set(nv.map(x => juego(x.juego).nombre))];
    const caja = PA.abre(`<div class="pg-titulo">${nv.length === 1 ? '¡Cromo nuevo!' : `¡${nv.length} cromos nuevos!`}</div>
      <p class="pg-sub">${esc(jg.join(' y '))}${mas > 0 ? ` · y ${mas} más en el álbum` : ''}</p>
      <div class="cr-fiesta">${vistos.map(x => carta(x.juego, x.cromo, true, ' cr-nuevo')).join('')}</div>
      <div class="pg-botones"><button class="pg-b pg-si" data-que="album" data-primero="1">Ver el álbum</button><button class="pg-b" data-que="seguir">Seguir</button></div>`,
      { cual: 'fiesta', suena: ctx.suena, atras: cierraAlbum });
    caja.querySelectorAll('.cr-fiesta .cr-carta').forEach(b => { b.tabIndex = -1; });
    caja.querySelector('[data-que="seguir"]').addEventListener('click', cierraAlbum);
    caja.querySelector('[data-que="album"]').addEventListener('click', () => { suena('abre'); abreAlbum(nv[nv.length - 1].juego); });
    const f = caja.querySelector('[data-que="album"]');
    if (PA.enMando()) PA.enfoca(f, true); else try { f.focus({ preventScroll: true }); } catch (e) {}
    suena('abre');
    return true;
  }

  // ---------- el aviso pequeño, con un juego dentro ----------
  let aviso = null, cola = [], tAviso = null;
  function avisa(j, id) {
    const c = C.busca(LISTA, j, id); if (!c || !doc) return;
    cola.push({ j, c }); if (!tAviso) siguiente();
  }
  function siguiente() {
    const x = cola.shift(); if (!x) { tAviso = null; return; }
    ponEstilo();
    if (!aviso) { aviso = doc.createElement('div'); aviso.id = 'cr-aviso'; aviso.setAttribute('role', 'status'); doc.body.appendChild(aviso); }
    aviso.innerHTML = `${carta(x.j, x.c, true)}<div><small>¡Cromo nuevo!</small><span>${esc(x.c.nombre)}</span></div>`;
    aviso.querySelector('.cr-carta').tabIndex = -1;
    aviso.dataset.cromo = C.clave(x.j, x.c.id);
    void aviso.offsetWidth; aviso.classList.add('cr-ve');
    tAviso = setTimeout(() => { aviso.classList.remove('cr-ve'); tAviso = setTimeout(siguiente, 600); }, 3600);
  }
  // Los juegos de dentro avisan con un mensaje (cromos.js). Solo de la misma dirección y de un marco de esta página.
  if (global.addEventListener) global.addEventListener('message', e => {
    try {
      const m = e.data; if (!SE_VE || !m || m.guino !== 'cromo' || e.origin !== global.location.origin || e.source === global) return;
      avisa(String(m.juego), String(m.id));
    } catch (er) {}
  });

  // ---------- el botón del menú ----------
  let boton = null, pendiente = null;
  function ponBoton(alPulsar) {
    ponEstilo();
    boton = doc.createElement('button'); boton.id = 'cr-abre'; boton.type = 'button'; boton.setAttribute('aria-label', 'Álbum de cromos');
    boton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="9" height="13" rx="2" transform="rotate(-8 8 11.5)"/><rect x="11" y="5.5" width="9" height="13" rx="2" transform="rotate(7 15.5 12)"/></svg><span>Álbum</span><b></b><span class="cr-tecla-mando">▼</span>';
    boton.addEventListener('click', e => { e.stopPropagation(); alPulsar(); });
    boton.addEventListener('pointerdown', e => e.stopPropagation());
    doc.body.appendChild(boton);
  }

  /** Lo engancha index.html. libre(): ¿se puede abrir algo encima ahora? (en el menú, sin otra pantalla ni juego). */
  function monta(o) {
    ctx = { ...ctx, ...o };
    const abre = conMando => {
      if (!SE_VE || !JUEGOS.length || !ctx.libre()) return false;
      suena('abre'); const c = abreAlbum();
      if (conMando) { PA.mando({}); PA.enfoca(c.querySelector('[data-pagina].pg-si'), true); }   // abierto con el mando: el foco, a la vista
      return true;
    };
    if (SE_VE && JUEGOS.length) ponBoton(abre);
    return {
      abre,
      /** Cada cuadro: enseña o esconde el botón y, si toca, celebra los nuevos. */
      ve(si, mando) {
        if (!boton) return;
        boton.classList.toggle('cr-ve', !!si); boton.classList.toggle('cr-mando', !!mando);
        if (si && pendiente != null && Date.now() >= pendiente) { pendiente = null; fiesta(); }
      },
      /** Se ha enseñado el menú: si hay cromos por celebrar, se celebran en cuanto el menú esté quieto. */
      alMenu(deVuelta) {
        if (!SE_VE) return;
        const n = C.nuevos(lee(), VISTA).length;
        if (boton) { boton.classList.toggle('cr-hay', n > 0); boton.querySelector('b').textContent = n || ''; }
        pendiente = n ? Date.now() + (deVuelta ? 700 : 1800) : null;
      },
      fiesta, avisa,
    };
  }

  global.GuinoAlbum = { monta, carta, abreAlbum, JUEGOS };
})(typeof window !== 'undefined' ? window : globalThis);
