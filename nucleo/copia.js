// Guiño: la copia de seguridad de todo lo que guarda la tablet en la dirección de Guiño, desde Ajustes.
//
// Qué guarda: TODO lo que hay en la memoria del navegador para esta dirección (localStorage): el perfil (guino.perfiles), lo que
// recuerda Guiño (guino.recuerdo, guino.portadas, las cartas leídas…) y las partidas de los juegos que van dentro (terrible.*,
// friolera-*, comisaria*…), también las de juegos que se añadan mañana, sin tocar este archivo.
// Marea Mansa: si va dentro (montar.sh), su copia en la tablet (marea-mansa-*) también entra; su partida de verdad vive en su
// nube, y al recuperar una copia vieja la isla ve que la nube es más nueva y se la baja. Si va fuera, no está aquí.
//
// Cómo sale:
//   - un archivo, guino-copia-AAAA-MM-DD.json (JSON legible: { formato: 'guino-copia', v: 1, fecha, datos: { clave: texto } });
//   - un código (G1 + el JSON comprimido, en letras y números) para copiarlo y pegarlo;
//   - si cabe, un QR con la dirección de Guiño y el código detrás de «#copia=»: se escanea con la cámara del otro aparato, se
//     abre Guiño allí y pregunta si recuperarla. Lo de detrás de # no sale del aparato: no pasa por ningún servidor.
// Cómo se recupera: Ajustes → Copia de seguridad → Recuperar (archivo o código), o abriendo el enlace del QR. Siempre pregunta
// antes, con el foco en «No». Se escriben las claves de la copia (las que el aparato tenga y la copia no, se quedan) y Guiño
// se vuelve a encender.
//
// Las funciones de datos (saca, aCodigo, desdeTexto, pon, resumen) no pintan nada: se prueban sin pantalla.
(function (global) {
  'use strict';
  const FORMATO = 'guino-copia', V = 1;
  const FUERA = [/^__/];                       // nunca se copian (ayudas de las pruebas)
  const QR_MAX = 1700;                         // letras del enlace que caben en un QR que una cámara lee bien desde la pantalla

  // ---------- los datos ----------
  /** Saca la copia de un almacén (localStorage o uno de mentira con length, key y getItem). */
  function saca(alm, fecha = new Date()) {
    const datos = {};
    for (let i = 0; i < alm.length; i++) { const k = alm.key(i); if (k == null || FUERA.some(r => r.test(k))) continue; datos[k] = alm.getItem(k); }
    return { formato: FORMATO, v: V, fecha: fecha.toISOString(), datos };
  }
  function valida(c) {
    if (!c || typeof c !== 'object' || c.formato !== FORMATO) throw new Error('Esto no es una copia de Guiño.');
    if (!(c.v >= 1)) throw new Error('Esta copia no se entiende.');
    if (c.v > V) throw new Error('Esta copia es de un Guiño más nuevo. Abre Guiño en ese aparato y vuelve a sacarla.');
    if (!c.datos || typeof c.datos !== 'object') throw new Error('Esta copia está vacía.');
    const datos = {}; for (const [k, v] of Object.entries(c.datos)) if (typeof v === 'string' && !FUERA.some(r => r.test(k))) datos[k] = v;
    return { formato: FORMATO, v: c.v, fecha: String(c.fecha || ''), datos };
  }
  /** Escribe la copia en el almacén. Devuelve cuántas claves ha puesto. */
  function pon(alm, copia) {
    const c = valida(copia); let n = 0;
    for (const [k, v] of Object.entries(c.datos)) { alm.setItem(k, v); n++; }
    return n;
  }

  // ---------- el código: G1 + JSON comprimido (deflate) en base64url; G0 si el navegador no sabe comprimir ----------
  const b64url = bytes => { let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const desdeB64url = t => { const s = atob(t.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((t.length + 3) % 4)); const b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b; };
  async function pasa(bytes, Stream, modo) {
    const r = new Blob([bytes]).stream().pipeThrough(new Stream(modo));
    return new Uint8Array(await new Response(r).arrayBuffer());
  }
  const sabeComprimir = () => typeof global.CompressionStream === 'function' && typeof global.DecompressionStream === 'function';
  async function aCodigo(copia) {
    const bytes = new TextEncoder().encode(JSON.stringify(copia));
    if (!sabeComprimir()) return 'G0' + b64url(bytes);
    return 'G1' + b64url(await pasa(bytes, global.CompressionStream, 'deflate-raw'));
  }
  /** Lee una copia de lo que sea: el texto del archivo, el código, o el enlace entero del QR. Si no vale, lanza un Error con el porqué. */
  async function desdeTexto(texto) {
    let t = String(texto || '').trim();
    if (!t) throw new Error('No hay nada que leer.');
    if (t[0] === '{') { let c; try { c = JSON.parse(t); } catch (e) { throw new Error('El archivo está roto: no se puede leer.'); } return valida(c); }
    const m = /[#&?]copia=([^&\s]+)/.exec(t); if (m) t = decodeURIComponent(m[1]);
    t = t.replace(/\s+/g, '');
    if (!/^G[01][A-Za-z0-9_-]+$/.test(t)) throw new Error('Ese código no es de una copia de Guiño.');
    let bytes;
    try {
      bytes = desdeB64url(t.slice(2));
      if (t[1] === '1') { if (!sabeComprimir()) throw new Error('Este navegador no sabe abrir códigos comprimidos: usa el archivo.'); bytes = await pasa(bytes, global.DecompressionStream, 'deflate-raw'); }
    } catch (e) { throw new Error(/navegador/.test(e.message) ? e.message : 'El código está cortado o tiene algo mal copiado.'); }
    let c; try { c = JSON.parse(new TextDecoder().decode(bytes)); } catch (e) { throw new Error('El código está cortado o tiene algo mal copiado.'); }
    return valida(c);
  }
  /** Qué hay en una copia, para decirlo con palabras: nombre, juegos con partida y cuántas cosas. */
  function resumen(copia, juegos = (global.GuinoJuegos && global.GuinoJuegos.juegos) || []) {
    const claves = Object.keys(copia.datos);
    let nombre = '';
    try { const p = JSON.parse(copia.datos['guino.perfiles']); const yo = p.lista.find(x => x.id === p.activo) || p.lista[0]; nombre = (yo && yo.nombre) || ''; } catch (e) {}
    const conPartida = juegos.filter(j => j.id && j.url && claves.some(k => k.startsWith(j.id))).map(j => j.nombre);
    const bytes = claves.reduce((s, k) => s + k.length + copia.datos[k].length, 0);
    return { nombre, juegos: conPartida, claves: claves.length, guino: claves.some(k => k.startsWith('guino.')), bytes };
  }
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const fechaBonita = iso => { const d = new Date(iso); return isNaN(d) ? '' : `${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`; };
  const lista = xs => xs.length <= 1 ? xs.join('') : xs.slice(0, -1).join(', ') + ' y ' + xs[xs.length - 1];
  function enPalabras(r) {
    const cosas = [r.guino ? 'Guiño' + (r.nombre ? ` (${r.nombre})` : '') : null, ...r.juegos].filter(Boolean);
    return cosas.length ? lista(cosas) : r.claves ? `${r.claves} cosas guardadas` : 'nada guardado todavía';
  }
  const nombreArchivo = (d = new Date()) => `guino-copia-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}.json`;
  const enlace = codigo => (global.location ? global.location.origin + global.location.pathname : '') + '#copia=' + codigo;

  // ---------- en el navegador ----------
  const PA = () => global.GuinoPantallas;
  const almacen = () => { try { return global.localStorage; } catch (e) { return null; } };
  const ESTILO = `
    .cp-qr { display: inline-block; background: #fff; padding: 10px; border-radius: 18px; margin: 4px auto 6px; box-shadow: 0 8px 24px rgba(0,0,0,.3); }
    .cp-qr svg { display: block; width: clamp(150px, 30vmin, 250px); height: auto; }
    .cp-dos { display: flex; gap: 18px; align-items: center; justify-content: center; flex-wrap: wrap; margin-top: 4px; }
    .cp-dos > div { flex: 1 1 220px; min-width: 0; }
    .cp-nota { font-weight: 600; font-size: clamp(13px, 2.2vmin, 16px); opacity: .7; margin: 6px 0 0; }
    .cp-ok { color: #8be8dc; font-weight: 700; min-height: 1.3em; margin-top: 8px; }
    .cp-mal { color: #ffb4a2; font-weight: 700; }
    #pg textarea.pg-nombre { font-size: clamp(14px, 2.4vmin, 17px); text-align: left; border-radius: 20px; height: 5.2em; resize: none; font-family: ui-monospace, monospace; }
    #pg .pg-sub b { opacity: 1; }`;
  let estilo = null;
  function ponEstilo() { if (estilo) return; estilo = document.createElement('style'); estilo.textContent = ESTILO; document.head.appendChild(estilo); }
  const foco = (c, sel) => { const P = PA(), b = c.querySelector(sel); if (!b) return; if (P.enMando()) P.enfoca(b, true); else try { b.focus({ preventScroll: true }); } catch (e) {} };

  let sonar = () => {};   // los sonidos del menú, que llegan al abrir desde Ajustes
  let ultima = null;   // { copia, codigo, enlace } de la última copia sacada (para las pruebas)
  async function prepara() {
    const copia = saca(almacen()), codigo = await aCodigo(copia), url = enlace(codigo);
    ultima = { copia, codigo, enlace: url, qr: url.length <= QR_MAX }; return ultima;
  }
  function qrSvg(texto) {
    const q = global.qrcode(0, 'L'); q.addData(texto); q.make();
    return q.createSvgTag({ cellSize: 4, margin: 2, scalable: true, alt: 'Código QR de la copia' });
  }

  /** La pantalla principal: guardar, código y QR, y recuperar. vuelve(): regresa a Ajustes. */
  async function pantalla(vuelve, suena) {
    const P = PA(); ponEstilo(); if (suena) sonar = (n, d) => { try { suena(n, d); } catch (e) {} };
    let u; try { u = await prepara(); } catch (e) { return error(vuelve, 'No he podido sacar la copia: ' + e.message); }
    const r = resumen(u.copia), esc = P.esc;
    const c = P.abre(`${P.ARO}
      <div class="pg-titulo">Copia de seguridad</div>
      <p class="pg-sub">Todo lo de Guiño en este dispositivo: tu nombre, los ajustes y las partidas. Con la copia, en otro aparato sigue todo igual.</p>
      <p class="cp-nota">Ahora hay: <b>${esc(enPalabras(r))}</b>.</p>
      <div class="cp-dos">
        <div>
          <div class="pg-botones" style="flex-direction:column;align-items:stretch">
            <button class="pg-b pg-si" data-que="guardar" data-primero="1">Guardar la copia en un archivo</button>
            <button class="pg-b" data-que="codigo">Copiar el código</button>
            <button class="pg-b" data-que="recuperar">Recuperar una copia</button>
          </div>
          <div class="cp-ok" aria-live="polite"></div>
        </div>
        ${u.qr ? `<div><div class="cp-qr">${qrSvg(u.enlace)}</div><p class="cp-nota">O escanéalo con la cámara del otro aparato.</p></div>`
          : `<div><p class="cp-nota">La copia es demasiado grande para un código QR (${Math.round(u.enlace.length / 1000)} mil letras): usa el archivo o el código.</p></div>`}
      </div>
      <div class="pg-botones"><button class="pg-b" data-que="volver">Volver a Ajustes</button></div>
      <div class="pg-pie">El archivo y el código no salen de aquí hasta que tú los mandes.${((global.GuinoJuegos && global.GuinoJuegos.juegos) || []).some(j => j.id === 'marea-mansa') ? ' Marea Mansa guarda su partida en su propia dirección.' : ''}</div>`,
      { cual: 'copia', ancha: true, suena: sonar, atras: vuelve });
    const ok = t => { c.querySelector('.cp-ok').textContent = t; };
    c.querySelector('[data-que="volver"]').addEventListener('click', vuelve);
    c.querySelector('[data-que="recuperar"]').addEventListener('click', () => recuperar(() => pantalla(vuelve)));
    c.querySelector('[data-que="guardar"]').addEventListener('click', () => {
      const f = new Blob([JSON.stringify(u.copia, null, 1)], { type: 'application/json' }), a = document.createElement('a');
      a.href = URL.createObjectURL(f); a.download = nombreArchivo(); document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 30_000);
      ok(`Guardada: ${a.download}`); sonar('abre');
    });
    c.querySelector('[data-que="codigo"]').addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(u.codigo); ok(`Código copiado (${u.codigo.length} letras). Pégalo donde quieras guardarlo.`); sonar('vuelta'); }
      catch (e) { muestraCodigo(u.codigo, () => pantalla(vuelve)); }
    });
    foco(c, '[data-primero]');
    return c;
  }
  // Si no deja copiar solo: el código a la vista, seleccionado, para copiarlo a mano.
  function muestraCodigo(codigo, vuelve) {
    const P = PA();
    const c = P.abre(`<div class="pg-titulo">El código de la copia</div><p class="pg-sub">Mantén pulsado para copiarlo.</p>
      <textarea class="pg-nombre" readonly>${P.esc(codigo)}</textarea>
      <div class="pg-botones"><button class="pg-b pg-si" data-que="volver" data-primero="1">Volver</button></div>`, { cual: 'copia-codigo', suena: sonar, atras: vuelve });
    c.querySelector('[data-que="volver"]').addEventListener('click', vuelve);
    const t = c.querySelector('textarea'); try { t.focus(); t.select(); } catch (e) {}
  }

  /** Recuperar: archivo o código. vuelve(): a la pantalla anterior. */
  function recuperar(vuelve) {
    const P = PA(); ponEstilo();
    const c = P.abre(`${P.ARO}
      <div class="pg-titulo">Recuperar una copia</div>
      <p class="pg-sub">Elige el archivo de la copia, o pega su código.</p>
      <div class="pg-botones" style="margin-top:0">
        <button class="pg-b pg-si" data-que="archivo" data-primero="1">Elegir el archivo</button>
        <input type="file" accept=".json,application/json,text/plain" hidden>
      </div>
      <p class="cp-nota" style="margin:16px 0 8px">o pega aquí el código:</p>
      <textarea class="pg-nombre" placeholder="G1…" aria-label="El código de la copia" autocomplete="off" spellcheck="false"></textarea>
      <div class="cp-mal" aria-live="polite"></div>
      <div class="pg-botones">
        <button class="pg-b" data-que="usar">Usar el código</button>
        <button class="pg-b" data-que="volver">Volver</button>
      </div>`, { cual: 'copia-recuperar', ancha: true, suena: sonar, atras: vuelve });
    const mal = t => { c.querySelector('.cp-mal').textContent = t; sonar('no'); };
    const inp = c.querySelector('input[type=file]');
    c.querySelector('[data-que="volver"]').addEventListener('click', vuelve);
    c.querySelector('[data-que="archivo"]').addEventListener('click', () => inp.click());
    inp.addEventListener('change', async () => {
      const f = inp.files && inp.files[0]; if (!f) return;
      try { confirma(await desdeTexto(await f.text()), () => recuperar(vuelve)); } catch (e) { mal(e.message); }
    });
    c.querySelector('[data-que="usar"]').addEventListener('click', async () => {
      try { confirma(await desdeTexto(c.querySelector('textarea').value), () => recuperar(vuelve)); } catch (e) { mal(e.message); }
    });
    foco(c, '[data-primero]');
    return c;
  }

  /** ¿Recuperar esta copia? Con el foco en «No». */
  function confirma(copia, vuelve) {
    const P = PA(); ponEstilo();
    const r = resumen(copia), f = fechaBonita(copia.fecha);
    const c = P.abre(`${P.ARO}
      <div class="pg-titulo">¿Recuperar esta copia?</div>
      <p class="pg-sub" style="opacity:.9">Copia${f ? ` del ${P.esc(f)}` : ''}: <b>${P.esc(enPalabras(r))}</b>.<br>
        Lo que hay ahora en este dispositivo se cambia por lo de la copia, y Guiño se vuelve a encender.</p>
      <div class="pg-botones">
        <button class="pg-b pg-si" data-que="no" data-primero="1">No, volver</button>
        <button class="pg-b pg-ojo" data-que="si">Sí, recuperarla</button>
      </div>`, { cual: 'copia-confirma', suena: sonar, atras: vuelve });
    c.querySelector('[data-que="no"]').addEventListener('click', vuelve);
    c.querySelector('[data-que="si"]').addEventListener('click', () => {
      let n; try { n = pon(almacen(), copia); } catch (e) { error(vuelve, 'No cabe en este dispositivo o no deja guardar: ' + e.message); return; }
      try { sessionStorage.removeItem('guino.salida'); } catch (e) {}
      P.abre(`${P.ARO}<div class="pg-titulo">Copia recuperada</div><p class="pg-sub">${n} cosas en su sitio. Guiño se vuelve a encender…</p>`, { cual: 'copia-hecha' });
      sonar('abre');
      setTimeout(() => global.location.replace(global.location.pathname + global.location.search), 1400);
    });
    // el foco empieza en «No», también con teclado
    const no = c.querySelector('[data-que="no"]'); P.enfoca(no, true); if (!P.enMando()) P.quitaFoco(); try { no.focus({ preventScroll: true }); } catch (e) {}
    return c;
  }
  function error(vuelve, texto) {
    const P = PA();
    const c = P.abre(`<div class="pg-titulo">Vaya</div><p class="pg-sub cp-mal">${P.esc(texto)}</p>
      <div class="pg-botones"><button class="pg-b pg-si" data-que="volver" data-primero="1">Volver</button></div>`, { cual: 'copia-error', suena: sonar, atras: vuelve });
    c.querySelector('[data-que="volver"]').addEventListener('click', vuelve); foco(c, '[data-primero]');
  }

  // Al abrir el enlace del QR (…/#copia=G1…): pregunta si recuperarla. El código se quita de la dirección al momento.
  function alAbrir() {
    const m = /[#&]copia=([^&]+)/.exec(global.location.hash || ''); if (!m) return;
    try { history.replaceState(history.state, '', global.location.pathname + global.location.search); } catch (e) {}
    const cerrar = () => PA().cierra();
    desdeTexto(m[1]).then(c => confirma(c, cerrar)).catch(e => error(cerrar, e.message));
  }

  // Escondida (extras.copia: false en juegos.js): ni fila en Ajustes ni enlaces #copia=.
  const seVe = () => !global.GuinoJuegos || !global.GuinoJuegos.hay || global.GuinoJuegos.hay('copia');
  if (global.document && seVe()) {
    if (PA()) PA().extra({ id: 'copia', et: 'Copia de seguridad', boton: 'Abrir', abre: pantalla });
    global.addEventListener('load', alAbrir);
  }
  global.GuinoCopia = { FORMATO, V, QR_MAX, saca, valida, pon, aCodigo, desdeTexto, resumen, enPalabras, nombreArchivo, pantalla, recuperar, ultima: () => ultima };
})(typeof window !== 'undefined' ? window : globalThis);
