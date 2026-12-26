// Guiño: el álbum de cromos, la fiesta de los cromos nuevos y el aviso pequeño mientras se juega.
//   - El álbum: a pantalla completa, sobre el menú oscurecido. Arriba, cada juego es su portada redonda con un aro que se
//     llena con los cromos (turquesa; completo, oro); el elegido, más grande y con su nombre y «7 de 10». Debajo, su página:
//     los cromos conseguidos pegados un pelín torcidos y los huecos (borde de puntos, silueta y número). Tocar un hueco
//     enseña su pista en un bocadillo que se va solo; tocar un cromo lo coge y lo enseña en grande (se suelta tocando).
//     Se abre con el botón «Álbum» (abajo a la izquierda del menú), con la flecha abajo o la C del teclado, o con la cruceta
//     abajo del mando. Dentro, como los ajustes: cruceta y A, B para volver.
//   - La fiesta: al enseñarse el menú, si hay cromos que aún no se han celebrado, llegan de uno en uno al centro con sus rayos.
//   - El aviso: si un juego va dentro de Guiño y da un cromo, asoma arriba un cromo pequeño unos segundos, sin tocar la partida.
// Va encima del menú con la misma capa que los ajustes (pantallas.js), así que el dedo, el teclado y el mando ya van solos.
// Lo guardado y cómo lo da un juego: cromos.js. Qué cromos hay y su dibujo: cromos-lista.js. Lo engancha index.html con
// GuinoAlbum.monta({ suena, libre, alCerrar }).
// En la dirección, para enseñar o probar (no guarda nada): ?cromos=todos (todos conseguidos), ?cromos=algunos (unos cuantos),
// ?cromos=nuevos (unos cuantos, y tres por celebrar).
(function (global) {
  'use strict';
  const doc = global.document, C = global.GuinoCromos, PA = global.GuinoPantallas;
  const LISTA = global.GuinoCromosLista || {};
  const JUEGOS = ((global.GuinoJuegos && global.GuinoJuegos.juegos) || []).filter(j => j.url && !j.sinCromos && LISTA[j.id] && LISTA[j.id].length);   // (una caja cerrada, de llave o de fecha, no tiene página)
  // Lo que cuenta y se celebra: solo los juegos que se ven (los ocultos de juegos.js, no). Lo guardado no se toca.
  const VISTA = Object.fromEntries(JUEGOS.map(j => [j.id, LISTA[j.id]]));
  const COL = { turq: '#2ec4b6', turqClaro: '#8be8dc', crema: '#f6ecd9', tinta: '#06302c', oro: '#ffd166' };
  const FUENTE = 'ui-rounded, "SF Pro Rounded", "Arial Rounded MT Bold", "Nunito", system-ui, sans-serif';
  const q = new URLSearchParams(global.location ? global.location.search : '');
  const DE_MUESTRA = q.get('cromos'), SIN_GUARDAR = !!DE_MUESTRA || q.has('prueba') || q.has('grabar');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // Escondido (extras.album: false en juegos.js): ni botón, ni teclas, ni fiesta, ni aviso. Los cromos se guardan igual.
  const SE_VE = !global.GuinoJuegos || !global.GuinoJuegos.hay || global.GuinoJuegos.hay('album');
  const QUIETO = () => !!(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);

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
  const PANT = ['album', 'cromo', 'fiesta'].map(p => `#pg[data-pantalla="${p}"]`);
  const css = `
  /* a pantalla completa: sin tarjeta, el menú oscurecido detrás */
  ${PANT.join(', ')} { align-items: stretch; padding: 0; background: radial-gradient(ellipse at 50% 30%, rgba(14,58,64,.40), rgba(4,22,27,.58) 80%); -webkit-backdrop-filter: blur(16px) saturate(1.1); backdrop-filter: blur(16px) saturate(1.1); }
  ${PANT.map(p => p + ' .pg-caja').join(', ')} { width: 100%; max-width: none; min-height: 100%; margin: 0; border: 0; border-radius: 0; background: none; box-shadow: none;
    display: flex; flex-direction: column; align-items: center; text-align: center;
    padding: max(18px, env(safe-area-inset-top)) max(18px, env(safe-area-inset-right)) max(22px, env(safe-area-inset-bottom)) max(18px, env(safe-area-inset-left)); }

  /* ---- la cabecera: los juegos como ojos con su aro ---- */
  .cr-album { --gap: clamp(14px, 2.4vmin, 28px); width: 100%; flex: 1; display: flex; flex-direction: column; align-items: center; }
  .cr-barra { position: relative; width: 100%; display: flex; justify-content: center; align-items: center; min-height: 104px; padding: 4px 64px 0; }
  .cr-atras { position: absolute; left: clamp(0px, 1.2vw, 14px); top: 50%; translate: 0 -50%; width: 52px; height: 52px; border-radius: 50%; cursor: pointer;
    border: 2px solid rgba(46,196,182,.38); background: rgba(3,12,16,.35); display: grid; place-items: center; -webkit-tap-highlight-color: transparent; transition: transform .12s; }
  .cr-atras:active { transform: scale(.92); }
  .cr-atras svg { width: 24px; height: 24px; fill: none; stroke: ${COL.turqClaro}; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
  .cr-juegos { display: flex; align-items: center; justify-content: center; gap: clamp(10px, 2vw, 22px); }
  .cr-juego { display: flex; align-items: center; gap: 14px; padding: 5px; border: 0; border-radius: 999px; background: none; cursor: pointer; color: ${COL.crema};
    font-family: ${FUENTE}; text-align: left; -webkit-tap-highlight-color: transparent; transition: transform .14s, opacity .2s; opacity: .72; }
  .cr-juego:active { transform: scale(.95); }
  .cr-juego.pg-si { opacity: 1; padding-right: 10px; }
  #pg .cr-juego:focus-visible:not(.pg-foco) { box-shadow: none; }
  .cr-ojo { position: relative; flex: none; width: 56px; height: 56px; border-radius: 50%; transition: width .3s cubic-bezier(.2,1.3,.4,1), height .3s cubic-bezier(.2,1.3,.4,1); }
  .cr-juego.pg-si .cr-ojo { width: 84px; height: 84px; }
  .cr-ojo img { position: absolute; inset: 11%; width: 78%; height: 78%; border-radius: 50%; object-fit: cover; display: block; background: #12343a; }
  .cr-ojo svg { position: absolute; inset: 0; width: 100%; height: 100%; rotate: -90deg; overflow: visible; }
  .cr-ojo circle { fill: none; stroke-width: 7; }
  .cr-ojo .cr-aro-fondo { stroke: rgba(246,236,217,.13); }
  .cr-ojo .cr-aro-va { stroke: ${COL.turq}; stroke-linecap: round; filter: drop-shadow(0 0 4px rgba(46,196,182,.55)); }
  .cr-juego.cr-lleno .cr-aro-va { stroke: ${COL.oro}; filter: drop-shadow(0 0 5px rgba(255,209,102,.7)); }
  .cr-juego-et { display: none; flex-direction: column; line-height: 1.05; white-space: nowrap; }
  .cr-juego.pg-si .cr-juego-et { display: flex; }
  .cr-juego-et b { font-weight: 800; font-size: clamp(24px, 4.3vmin, 34px); text-shadow: 0 2px 10px rgba(3,12,16,.5); }
  .cr-juego-et small { margin-top: 5px; font-weight: 800; font-size: clamp(15px, 2.3vmin, 18px); color: ${COL.turqClaro}; }
  .cr-juego.cr-lleno .cr-juego-et small { color: ${COL.oro}; }
  .cr-centro { margin: auto 0; display: flex; flex-direction: column; align-items: center; }
  .cr-hola { margin: 0 auto clamp(4px, 1vh, 10px); font-weight: 800; font-size: clamp(20px, 3.8vmin, 30px); line-height: 1.2; max-width: 28em; text-wrap: balance;
    color: ${COL.crema}; text-shadow: 0 2px 12px rgba(3,12,16,.6); }

  /* ---- la página ---- */
  .cr-rejilla { --ct: 5; --cols: var(--ct);
    --w: min(172px, calc((100vw - 64px - (var(--cols) - 1) * var(--gap)) / var(--cols)), calc((100vh - 190px - var(--extra, 0px)) * .375 - var(--gap) * .4));
    display: grid; grid-template-columns: repeat(var(--cols), var(--w)); gap: var(--gap) calc(var(--gap) * 1.15); justify-content: center; margin: 0; padding: var(--gap) 0 8px; }
  .cr-album.cr-primer-dia .cr-rejilla { --extra: 60px; }
  @media (max-width: 600px) { .cr-rejilla { --cols: 2; --w: min(176px, calc((100vw - 52px) / 2)); } .cr-barra { min-height: 80px; padding: 0 0 0 50px; } .cr-atras { width: 44px; height: 44px; left: 0; } .cr-juegos { gap: 8px; }
    .cr-juego { gap: 10px; } .cr-ojo { width: 46px; height: 46px; } .cr-juego.pg-si .cr-ojo { width: 70px; height: 70px; } .cr-juego-et b { font-size: 22px; } .cr-juego-et small { font-size: 15px; }
    .cr-hola { font-size: 21px; max-width: 14em; } #pg .cr-fiesta .cr-sitio { width: 29.5vw; margin: 0 1px; } .cr-grito { font-size: 36px; } .cr-fiesta-capa { min-height: calc(100vh - 44px); } }
  @media (max-height: 520px) and (min-width: 601px) { .cr-rejilla { --w: min(150px, calc((100vw - 64px - (var(--cols) - 1) * var(--gap)) / var(--cols))); } }
  .cr-sitio { position: relative; rotate: var(--giro, 0deg); animation: cr-pega .55s cubic-bezier(.2,1.25,.4,1) backwards; animation-delay: var(--d, 0s); }
  .cr-sitio.cr-quieto { animation: none; }
  @keyframes cr-pega { from { opacity: 0; translate: 0 22px; scale: .86; rotate: calc(var(--giro, 0deg) * 4); } }
  .cr-sitio.cr-arriba { z-index: 4; }

  /* ---- un cromo (el dibujo de siempre) ---- */
  .cr-carta { position: relative; display: block; width: 100%; aspect-ratio: 3 / 4; padding: 0; border: 0; border-radius: 14px; cursor: pointer;
    font-family: ${FUENTE}; color: ${COL.tinta}; overflow: hidden; transition: transform .14s, box-shadow .14s; -webkit-tap-highlight-color: transparent;
    background: ${COL.crema}; container-type: inline-size;
    box-shadow: 0 1px 0 rgba(255,255,255,.5) inset, 0 2px 1px rgba(0,0,0,.18), 0 10px 22px rgba(0,0,0,.38), 0 22px 40px -16px rgba(0,0,0,.45); }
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
    background: linear-gradient(115deg, transparent 30%, rgba(255,255,255,.95) 45%, transparent 60%); background-size: 260% 100%; background-position: 130% 0;
    animation: cr-brillo 7s ease-in-out infinite; animation-delay: var(--b, 1s); }
  @keyframes cr-brillo { 0% { background-position: 130% 0; } 22%, 100% { background-position: -40% 0; } }
  /* el hueco: un sitio vacío del álbum */
  .cr-carta.cr-falta { background: rgba(246,236,217,.035); box-shadow: none; color: ${COL.crema}; border: 2.5px dotted rgba(246,236,217,.35); border-radius: 16px; }
  .cr-carta.cr-falta .cr-arte { top: 14cqw; left: 20cqw; right: 20cqw; }
  .cr-carta.cr-falta .cr-arte svg { filter: none; }
  /* la estampa: el dibujo es una escena que llena la ventana del cromo (cromos-lista.js, las que traen .cr-esc) */
  .cr-carta.cr-est .cr-arte { left: 5cqw; right: 5cqw; top: 5cqw; border-radius: 9cqw 9cqw 5cqw 5cqw; overflow: hidden; box-shadow: 0 0 0 .7cqw rgba(6,48,44,.16); }
  .cr-carta.cr-est .cr-arte svg { display: block; overflow: hidden; filter: none; }
  .cr-carta.cr-est .cr-num { z-index: 1; top: 8cqw; right: 8.5cqw; padding: .5cqw 2.6cqw .7cqw; border-radius: 99px; background: rgba(6,48,44,.62); color: #fff; font-size: 6.6cqw; opacity: 1; }
  .cr-carta.cr-est .cr-marca { z-index: 1; top: 9.5cqw; left: 10cqw; width: 13cqw; stroke: #fff; opacity: .9; filter: drop-shadow(0 .5cqw .8cqw rgba(6,48,44,.5)); }
  .cr-carta.cr-est .cr-nombre { bottom: 6.5cqw; }
  #cr-aviso .cr-carta.cr-est .cr-arte { top: 5cqw; }
  .cr-sil .cr-esc { display: none; }
  .cr-sil { opacity: .18; } .cr-sil * { fill: ${COL.crema} !important; stroke: ${COL.crema} !important; }
  .cr-carta.cr-falta .cr-num { top: auto; right: 0; left: 0; bottom: 11cqw; text-align: center; font-size: 13cqw; opacity: .3; letter-spacing: .04em; }
  .cr-carta.cr-nuevo { animation: cr-llega .9s cubic-bezier(.2,1.5,.4,1) both; animation-delay: calc(var(--d, 0s) + .15s); }
  .cr-carta.cr-nuevo .cr-fondo::after { content: 'NUEVO'; position: absolute; top: 4cqw; left: 50%; transform: translateX(-50%); font-size: 7cqw; font-weight: 800;
    letter-spacing: .08em; padding: .6cqw 3cqw; border-radius: 99px; background: ${COL.tinta}; color: ${COL.crema}; }
  @keyframes cr-llega { from { transform: rotateY(90deg) scale(.6); opacity: 0; } }
  #pg .cr-carta.pg-foco { box-shadow: 0 0 0 4px ${COL.turqClaro}, 0 0 26px rgba(139,232,220,.6) !important; transform: scale(1.05); }
  #pg .cr-juego.pg-foco { transform: scale(1.04); }

  /* la pista de un hueco: un bocadillo pequeño que se va solo */
  .cr-bocadillo { position: absolute; left: 50%; bottom: 58%; width: max(150px, calc(100% + 24px)); max-width: 230px; translate: calc(-50% + var(--dx, 0px)) 0; z-index: 2; pointer-events: none;
    padding: 10px 14px 12px; border-radius: 18px; background: ${COL.crema}; color: ${COL.tinta}; font-family: ${FUENTE}; text-align: center;
    box-shadow: 0 12px 28px rgba(0,0,0,.45); animation: cr-sale .38s cubic-bezier(.2,1.5,.4,1) both; transform-origin: 50% 100%; }
  .cr-bocadillo::after { content: ''; position: absolute; left: calc(50% - var(--dx, 0px)); bottom: -9px; width: 20px; height: 20px; translate: -50% 0; rotate: 45deg; background: ${COL.crema}; border-radius: 0 0 5px 0; }
  .cr-bocadillo small { display: block; font-weight: 800; font-size: 11px; letter-spacing: .1em; text-transform: uppercase; color: #1d8f84; margin-bottom: 3px; }
  .cr-bocadillo span { display: block; font-weight: 800; font-size: clamp(15px, 2.2vmin, 18px); line-height: 1.2; }
  .cr-bocadillo.cr-se-va { animation: cr-se-va .3s ease-in both; }
  @keyframes cr-sale { from { opacity: 0; scale: .6; translate: calc(-50% + var(--dx, 0px)) 10px; } }
  @keyframes cr-se-va { to { opacity: 0; scale: .85; translate: calc(-50% + var(--dx, 0px)) 6px; } }

  /* ---- el cromo en grande: cogido en la mano ---- */
  .cr-fuera { position: fixed; inset: 0; z-index: 0; border: 0; padding: 0; margin: 0; background: transparent; cursor: pointer; -webkit-tap-highlight-color: transparent; }
  #pg .cr-fuera.pg-foco, #pg .cr-fuera:focus-visible { box-shadow: none !important; transform: none; }
  .cr-coge { position: relative; z-index: 1; margin: auto; display: flex; flex-direction: column; align-items: center; pointer-events: none; }
  .cr-grande { width: min(360px, 70vw, calc((100vh - 230px) * .75)); }
  .cr-grande .cr-carta { cursor: default; border-radius: 22px; box-shadow: 0 2px 1px rgba(0,0,0,.2), 0 30px 70px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.08); }
  .cr-grande .cr-carta.cr-falta { box-shadow: none; }
  .cr-pie-grande { margin-top: clamp(16px, 3vh, 28px); width: min(640px, 88vw); animation: cr-aparece .45s .2s ease-out backwards; }
  .cr-pie-grande .pg-titulo { margin: 0; font-size: clamp(26px, 4.8vmin, 40px); }
  .cr-texto { font-weight: 700; font-size: clamp(18px, 3vmin, 23px); margin: 0 auto 8px; line-height: 1.35; opacity: .9; text-wrap: balance; }
  .cr-fecha { font-weight: 700; font-size: clamp(13px, 2vmin, 15px); color: ${COL.turqClaro}; opacity: .8; }
  @keyframes cr-aparece { from { opacity: 0; translate: 0 10px; } }

  /* ---- la fiesta de los nuevos ---- */
  .cr-fiesta-capa { position: relative; flex: 1; width: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
  .cr-fiesta-capa > :not(.cr-fuera) { position: relative; z-index: 1; }
  .cr-grito { font-weight: 800; font-size: clamp(34px, 7vmin, 60px); margin: 0 0 clamp(14px, 3vh, 30px); color: ${COL.crema};
    text-shadow: 0 3px 0 rgba(6,48,44,.5), 0 0 30px rgba(255,209,102,.35); animation: cr-grita .6s cubic-bezier(.2,1.6,.4,1) backwards; pointer-events: none; }
  @keyframes cr-grita { from { opacity: 0; scale: .5; } }
  .cr-fiesta { position: relative; display: flex; justify-content: center; align-items: center; pointer-events: none; padding: 10px 0; }
  .cr-luz { position: absolute; left: 50%; top: 50%; width: 150vmax; height: 150vmax; translate: -50% -50%; z-index: -1; pointer-events: none; border-radius: 50%;
    background: repeating-conic-gradient(from 0deg, rgba(255,209,102,.16) 0 7deg, rgba(255,209,102,0) 7deg 22.5deg);
    -webkit-mask: radial-gradient(circle, #000 4%, rgba(0,0,0,.6) 16%, transparent 34%); mask: radial-gradient(circle, #000 4%, rgba(0,0,0,.6) 16%, transparent 34%);
    animation: cr-gira 40s linear infinite, cr-aparece .8s ease-out backwards; }
  @keyframes cr-gira { to { rotate: 360deg; } }
  .cr-fiesta .cr-sitio { width: min(230px, 29vw, 34vh); margin: 0 clamp(3px, 1vw, 12px); rotate: var(--giro); translate: 0 var(--baja, 0px);
    animation: cr-vuela .75s cubic-bezier(.18,1.3,.4,1) backwards; animation-delay: var(--d); }
  .cr-fiesta.cr-ya .cr-sitio { animation-delay: 0s; animation-duration: .25s; }
  @keyframes cr-vuela { from { opacity: 0; translate: 0 55vh; rotate: -24deg; scale: .5; } }
  .cr-fiesta .cr-carta { cursor: default; }
  .cr-de { margin-top: clamp(12px, 2.4vh, 22px); font-weight: 800; font-size: clamp(16px, 2.6vmin, 20px); color: ${COL.turqClaro}; pointer-events: none; }
  .cr-fiesta-capa .pg-botones { margin-top: clamp(16px, 3.4vh, 34px); }
  .cr-fiesta-capa .pg-botones .pg-b { font-size: clamp(17px, 2.9vmin, 22px); padding: .65em 1.5em; }

  @media (prefers-reduced-motion: reduce) {
    .cr-sitio, .cr-carta.cr-nuevo, .cr-luz, .cr-grito, .cr-fiesta .cr-sitio, .cr-pie-grande, .cr-bocadillo { animation: none !important; }
    .cr-carta.cr-oro::after { animation: none; } .cr-ojo { transition: none; }
  }

  /* ---- el botón del menú (igual que siempre) ---- */
  #cr-abre { position: fixed; z-index: 3; left: max(14px, env(safe-area-inset-left)); bottom: max(12px, env(safe-area-inset-bottom)); display: none;
    align-items: center; gap: 8px; padding: 9px 14px 9px 11px; border-radius: 999px; border: 2px solid rgba(46,196,182,.32); background: rgba(3,12,16,.28);
    color: rgba(246,236,217,.7); font: 700 14px ${FUENTE}; cursor: pointer; -webkit-tap-highlight-color: transparent; }
  #cr-abre svg { width: 20px; height: 20px; fill: none; stroke: ${COL.turq}; stroke-width: 2.2; stroke-linejoin: round; }
  #cr-abre.cr-ve { display: flex; }
  #cr-abre b { display: none; min-width: 18px; height: 18px; padding: 0 5px; border-radius: 9px; background: ${COL.oro}; color: ${COL.tinta}; font-size: 12px; line-height: 18px; text-align: center; }
  #cr-abre.cr-hay b { display: inline-block; }
  #cr-abre .cr-tecla-mando { display: none; opacity: .7; font-size: 12px; border: 1.5px solid rgba(246,236,217,.4); border-radius: 6px; padding: 0 5px; }
  #cr-abre.cr-mando .cr-tecla-mando { display: inline; }

  /* ---- el aviso al jugar: un cromo pequeño que asoma por arriba ---- */
  #cr-aviso { position: fixed; z-index: 9; top: 0; left: 50%; display: flex; align-items: flex-start; gap: 10px; pointer-events: none; font-family: ${FUENTE};
    transform: translate(-50%, -115%); transition: transform .5s cubic-bezier(.2,1.4,.4,1); }
  #cr-aviso.cr-ve { transform: translate(-50%, 0); }
  #cr-aviso .cr-carta { width: 58px; margin-top: calc(-12px + env(safe-area-inset-top)); border-radius: 8px; flex: none; rotate: -6deg;
    box-shadow: 0 2px 1px rgba(0,0,0,.2), 0 10px 20px rgba(0,0,0,.45); }
  #cr-aviso .cr-carta .cr-nombre, #cr-aviso .cr-carta .cr-num, #cr-aviso .cr-carta .cr-marca { display: none; }
  #cr-aviso .cr-carta .cr-arte { top: 22cqw; }
  #cr-aviso .cr-et { margin-top: calc(10px + env(safe-area-inset-top)); padding: 6px 13px 7px; border-radius: 14px; background: ${COL.crema}; color: ${COL.tinta};
    box-shadow: 0 8px 18px rgba(0,0,0,.35); }
  #cr-aviso small { display: block; font-weight: 800; font-size: 10.5px; letter-spacing: .09em; text-transform: uppercase; color: #1d8f84; }
  #cr-aviso span { display: block; font-weight: 800; font-size: 15px; line-height: 1.15; white-space: nowrap; }
  `;
  let estilo = null;
  function ponEstilo() { if (estilo || !doc) return; estilo = doc.createElement('style'); estilo.textContent = css; doc.head.appendChild(estilo); }

  // ---------- un cromo ----------
  const MARCA = '<svg class="cr-marca" viewBox="0 0 120 56" aria-hidden="true"><circle cx="31" cy="28" r="22"/><circle cx="89" cy="28" r="22"/></svg>';
  const ATRAS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg>';
  // los rayos del fondo, como los del encendido
  const RAYOS = (() => { let s = ''; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, b = a + Math.PI / 30, r = 160;
    s += `<path d="M50 42 L${(50 + Math.cos(a) * r).toFixed(1)} ${(42 + Math.sin(a) * r).toFixed(1)} L${(50 + Math.cos(b) * r).toFixed(1)} ${(42 + Math.sin(b) * r).toFixed(1)}Z"/>`; }
    return `<svg viewBox="0 0 100 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="rgba(255,255,255,.16)">${s}</g></svg>`; })();
  const juego = id => JUEGOS.find(j => j.id === id) || { id, nombre: id, luz: '46,196,182' };
  const numero = (j, c) => String(LISTA[j].indexOf(c) + 1).padStart(2, '0');
  /** Cuánto está torcido un cromo pegado: fijo para cada uno, entre −2° y 2°. */
  function giro(j, id) { let h = 7; for (const ch of `${j}/${id}`) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return ((h % 9) - 4) * .5; }
  /** El HTML de un cromo: conseguido (con su dibujo y su nombre) o hueco (silueta y número). */
  function carta(j, c, tengo, extra = '') {
    const luz = juego(j).luz || '46,196,182', n = numero(j, c), arte = `<svg viewBox="0 0 100 100" aria-hidden="true">${c.dibujo || ''}</svg>`;
    if (!tengo) return `<button class="cr-carta cr-falta${extra}" data-juego="${j}" data-id="${c.id}" aria-label="Cromo ${+n}, por encontrar. Pista: ${esc(c.pista)}" style="--luz:${luz}">
      <span class="cr-arte"><svg viewBox="0 0 100 100" aria-hidden="true"><g class="cr-sil">${c.dibujo || ''}</g></svg></span><span class="cr-num">${n}</span></button>`;
    return `<button class="cr-carta cr-tengo${c.oro ? ' cr-oro' : ''}${/cr-esc/.test(c.dibujo || '') ? ' cr-est' : ''}${extra}" data-juego="${j}" data-id="${c.id}" aria-label="${esc(c.nombre)}" style="--luz:${luz}">
      <span class="cr-fondo">${RAYOS}</span>${MARCA}<span class="cr-num">${n}</span><span class="cr-arte">${arte}</span>
      <span class="cr-nombre">${esc(c.nombre)}</span></button>`;
  }
  /** Un cromo en su sitio del álbum: torcido si está pegado, recto si es hueco; i, su turno en la cascada. */
  const sitio = (j, c, tengo, i, extra = '') =>
    `<div class="cr-sitio" style="--giro:${tengo ? giro(j, c.id) : 0}deg;--d:${(i * .045).toFixed(3)}s;--b:${(1 + (i * 1.37) % 5).toFixed(2)}s">${carta(j, c, tengo, extra)}</div>`;
  const fecha = t => { try { return new Date(t).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return ''; } };
  const enfocaSi = (c, f) => { if (!f) return; if (PA.enMando()) PA.enfoca(f, true); else try { f.focus({ preventScroll: true }); } catch (e) {} };

  // ---------- la cabecera: un ojo por juego, con su aro ----------
  function ojo(x, d, si) {
    const k = C.cuenta(d, LISTA, x.id), p = k.hay ? Math.round(k.si / k.hay * 100) : 0, lleno = k.hay && k.si >= k.hay;
    return `<button class="cr-juego${si ? ' pg-si' : ''}${lleno ? ' cr-lleno' : ''}" data-pagina="${x.id}" role="tab" aria-selected="${si}" aria-pressed="${si}" aria-label="${esc(x.nombre)}: ${k.si} de ${k.hay}">
      <span class="cr-ojo"><img src="${esc(x.portada || '')}" alt="" draggable="false">
        <svg viewBox="0 0 100 100" aria-hidden="true"><circle class="cr-aro-fondo" cx="50" cy="50" r="46"/>${p ? `<circle class="cr-aro-va" cx="50" cy="50" r="46" pathLength="100" stroke-dasharray="${p} 100"/>` : ''}</svg></span>
      <span class="cr-juego-et"><b>${esc(x.nombre)}</b><small>${k.si} de ${k.hay}</small></span></button>`;
  }

  // ---------- el álbum ----------
  let ctx = { suena() {}, libre: () => true, alCerrar() {} }, pagina = JUEGOS[0] ? JUEGOS[0].id : null, recienVistos = [];
  const suena = (n, d) => { try { ctx.suena(n, d); } catch (e) {} };
  /** Abre el álbum en la página de enJuego (o la de antes). o.quieto: sin cascada (de vuelta de un cromo en grande). */
  function abreAlbum(enJuego, foco, o = {}) {
    if (!JUEGOS.length) return;
    if (enJuego) pagina = enJuego;
    const d = lee(), tot = C.cuenta(d, VISTA), j = pagina, n = LISTA[j].length;
    const cartas = LISTA[j].map((c, i) => sitio(j, c, C.tiene(d, j, c.id), i, recienVistos.includes(C.clave(j, c.id)) ? ' cr-nuevo' : '')).join('');
    const c = PA.abre(`<div class="cr-album${tot.si ? '' : ' cr-primer-dia'}">
      <div class="cr-barra"><button class="cr-atras" data-que="volver" aria-label="Volver al menú">${ATRAS}</button>
        <div class="cr-juegos" role="tablist" aria-label="Álbum de cromos">${JUEGOS.map(x => ojo(x, d, x.id === j)).join('')}</div></div>
      <div class="cr-centro">${tot.si ? '' : '<p class="cr-hola">Aquí se pegan los cromos que encontréis jugando</p>'}
      <div class="cr-rejilla" style="--ct:${Math.min(5, n <= 5 ? n : Math.ceil(n / 2))}">${cartas}</div></div></div>`,
      { cual: 'album', suena: ctx.suena, atras: cierraAlbum });
    c.dataset.pagina = j;
    if (o.quieto) c.querySelectorAll('.cr-sitio').forEach(s => s.classList.add('cr-quieto'));
    c.querySelector('[data-que="volver"]').addEventListener('click', cierraAlbum);
    c.querySelectorAll('[data-pagina]').forEach(b => b.addEventListener('click', () => {
      if (b.dataset.pagina === pagina) return; pagina = b.dataset.pagina; recienVistos = []; suena('mueve', { i: 1 }); abreAlbum(null, `[data-pagina="${pagina}"]`);
    }));
    c.querySelectorAll('.cr-rejilla .cr-carta').forEach(b => b.addEventListener('click', () => {
      if (b.classList.contains('cr-falta')) { pista(b); return; }
      suena('abre'); abreCromo(b.dataset.juego, b.dataset.id, b);
    }));
    enfocaSi(c, c.querySelector(foco || `[data-pagina="${j}"]`));
    return c;
  }
  function cierraAlbum() { recienVistos = []; quitaPista(true); PA.cierra(); ctx.alCerrar(); }

  // la pista de un hueco, en un bocadillo que se va solo
  let bocadillo = null, tPista = null;
  function quitaPista(ya) {
    clearTimeout(tPista); tPista = null; const b = bocadillo; bocadillo = null; if (!b) return;
    const s = b.parentElement;
    if (ya || QUIETO()) { b.remove(); if (s) s.classList.remove('cr-arriba'); return; }
    b.classList.add('cr-se-va'); setTimeout(() => { b.remove(); if (s && !s.querySelector('.cr-bocadillo')) s.classList.remove('cr-arriba'); }, 320);
  }
  function pista(hueco) {
    const s = hueco.parentElement, era = bocadillo && bocadillo.parentElement === s; quitaPista(true);
    if (era) return;   // tocar otra vez el mismo hueco la quita
    const c = C.busca(LISTA, hueco.dataset.juego, hueco.dataset.id); if (!c) return;
    bocadillo = doc.createElement('div'); bocadillo.className = 'cr-bocadillo'; bocadillo.setAttribute('role', 'status');
    bocadillo.innerHTML = `<small>Por encontrar</small><span>${esc(c.pista)}</span>`;
    s.appendChild(bocadillo); s.classList.add('cr-arriba');
    // que nunca quede a menos de 12 px del borde: se corre hacia dentro (el pico sigue apuntando al hueco)
    const r = s.getBoundingClientRect(), w = bocadillo.offsetWidth, an = doc.documentElement.clientWidth, iz = r.left + r.width / 2 - w / 2;
    const dx = Math.max(0, 12 - iz) - Math.max(0, iz + w - (an - 12)); if (dx) bocadillo.style.setProperty('--dx', `${Math.round(dx)}px`);
    suena('mueve', { i: 2 });
    tPista = setTimeout(() => quitaPista(), 3400);
  }

  // un cromo en grande: sale de su sitio del álbum y se coge
  function abreCromo(j, id, desde) {
    const d = lee(), c = C.busca(LISTA, j, id), t = d.tengo[C.clave(j, id)];
    const r0 = desde && desde.getBoundingClientRect(), g0 = t ? giro(j, id) : 0;
    quitaPista(true);
    const volver = () => { suena('mueve', { i: 0 }); abreAlbum(j, `.cr-rejilla [data-id="${id}"]`, { quieto: true }); };
    const caja = PA.abre(`<button class="cr-fuera" data-que="volver" aria-label="Volver al álbum"></button>
      <div class="cr-coge"><div class="cr-grande">${carta(j, c, !!t)}</div>
      <div class="cr-pie-grande">${t ? `<p class="cr-texto">${esc(c.texto)}</p>
        <div class="cr-fecha">${esc(juego(j).nombre)}${t.cuando ? ` · ${fecha(t.cuando)}` : ''}</div>`
        : `<div class="pg-titulo">Por encontrar</div><p class="cr-texto">${esc(c.pista)}</p><div class="cr-fecha">${esc(juego(j).nombre)} · cromo ${+numero(j, c)} de ${LISTA[j].length}</div>`}</div></div>`,
      { cual: 'cromo', suena: ctx.suena, atras: volver });
    const g = caja.querySelector('.cr-grande'), b = g.querySelector('.cr-carta'); b.tabIndex = -1;
    caja.querySelector('[data-que="volver"]').addEventListener('click', volver);
    if (r0 && r0.width && !QUIETO() && g.animate) {
      const r1 = g.getBoundingClientRect(), s = r0.width / r1.width;
      const dx = (r0.left + r0.width / 2) - (r1.left + r1.width / 2), dy = (r0.top + r0.height / 2) - (r1.top + r1.height / 2);
      g.animate([{ transform: `translate(${dx}px, ${dy}px) scale(${s}) rotate(${g0}deg)` }, { transform: 'translate(0, -14px) scale(1.03) rotate(-1.5deg)', offset: .7 },
        { transform: 'none' }], { duration: 560, easing: 'cubic-bezier(.25,.9,.3,1)' });
    }
    if (PA.enMando()) PA.enfoca(caja.querySelector('[data-que="volver"]'), true);
  }

  // ---------- la fiesta de los nuevos, al enseñar el menú ----------
  function fiesta() {
    const d = lee(), nv = C.nuevos(d, VISTA); if (!nv.length) return false;
    guarda(C.marcaVistos(d, nv)); recienVistos = nv.map(x => C.clave(x.juego, x.id));
    const vistos = nv.slice(-3), mas = nv.length - vistos.length, jg = [...new Set(nv.map(x => juego(x.juego).nombre))], m = (vistos.length - 1) / 2;
    const T = .45, PASO = .6;   // cuándo llega el primero y cada cuánto el siguiente (s)
    const cartas = vistos.map((x, i) => { const k = i - m;
      return `<div class="cr-sitio" style="--giro:${(k * 8 + giro(x.juego, x.id)).toFixed(1)}deg;--baja:${Math.abs(k) * 16}px;--d:${(T + i * PASO).toFixed(2)}s;--b:${(2 + i).toFixed(1)}s">${carta(x.juego, x.cromo, true)}</div>`; }).join('');
    const caja = PA.abre(`<div class="cr-fiesta-capa"><div class="cr-fuera" data-que="toque" aria-hidden="true"></div>
      <div class="pg-titulo cr-grito">${nv.length === 1 ? '¡Cromo nuevo!' : `¡${nv.length} cromos nuevos!`}</div>
      <div class="cr-fiesta"><div class="cr-luz"></div>${cartas}</div>
      <div class="cr-de">${esc(jg.join(' y '))}${mas > 0 ? ` · y ${mas} más en el álbum` : ''}</div>
      <div class="pg-botones"><button class="pg-b pg-si" data-que="album" data-primero="1">Ver el álbum</button><button class="pg-b" data-que="seguir">Seguir</button></div></div>`,
      { cual: 'fiesta', suena: ctx.suena, atras: cierraAlbum });
    caja.querySelectorAll('.cr-fiesta .cr-carta').forEach(b => { b.tabIndex = -1; });
    const fin = Date.now() + (T + vistos.length * PASO + .3) * 1000;
    // un toque: si aún están llegando, llegan ya; si ya están, sigue
    caja.querySelector('[data-que="toque"]').addEventListener('click', () => {
      if (Date.now() < fin && !QUIETO()) { const f = caja.querySelector('.cr-fiesta'); if (!f.classList.contains('cr-ya')) { f.classList.add('cr-ya'); return; } }
      cierraAlbum();
    });
    caja.querySelector('[data-que="seguir"]').addEventListener('click', cierraAlbum);
    caja.querySelector('[data-que="album"]').addEventListener('click', () => { suena('abre'); abreAlbum(nv[nv.length - 1].juego); });
    enfocaSi(caja, caja.querySelector('[data-que="album"]'));
    suena('abre');
    if (!QUIETO()) vistos.forEach((x, i) => setTimeout(() => { if (caja.isConnected && i) suena('mueve', { i: i + 1 }); }, (T + i * PASO + .3) * 1000));
    return true;
  }

  // ---------- el aviso pequeño, con un juego dentro ----------
  let aviso = null, cola = [], tAviso = null;
  function avisa(j, id) {
    const c = VISTA[j] && C.busca(LISTA, j, id); if (!c || !doc) return;   // (de un juego que no se ve, como una caja cerrada con llave, no hay aviso)
    cola.push({ j, c }); if (!tAviso) siguiente();
  }
  function siguiente() {
    const x = cola.shift(); if (!x) { tAviso = null; return; }
    ponEstilo();
    if (!aviso) { aviso = doc.createElement('div'); aviso.id = 'cr-aviso'; aviso.setAttribute('role', 'status'); doc.body.appendChild(aviso); }
    aviso.innerHTML = `${carta(x.j, x.c, true)}<div class="cr-et"><small>¡Cromo nuevo!</small><span>${esc(x.c.nombre)}</span></div>`;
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
      ponEstilo(); suena('abre'); const c = abreAlbum();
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
