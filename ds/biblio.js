// Guiño DS: los juegos de DS que se cargan desde la tablet. Se guardan solo en el aparato (IndexedDB «guino-ds»), nunca
// se suben a ningún sitio. Las partidas guardadas las lleva el emulador, también en el aparato (IndexedDB «/data/saves»).
//   Biblio.lista()            los juegos, del último jugado al primero: { id, nombre, linea, archivo, tam, icono, anadido, jugado }
//   Biblio.anade(archivo)     lee un .nds elegido con el selector de archivos y lo guarda; devuelve la ficha (o lanza un Error con
//                             un texto para enseñar)
//   Biblio.datos(id)          el archivo entero (Blob), para el emulador
//   Biblio.quita(id)          lo borra de la estantería (las partidas guardadas se quedan)
//   Biblio.jugado(id)         apunta que se acaba de jugar (para ponerlo el primero)
//   Biblio.cabecera(bytes)    lee nombre, código e icono de la cabecera de un .nds (sin pantalla: lo usan las pruebas)
(function (global) {
  'use strict';
  const BASE = 'guino-ds', ALMACEN = 'juegos';
  let abierta = null;
  function base() {
    if (abierta) return abierta;
    abierta = new Promise((si, no) => {
      const r = indexedDB.open(BASE, 1);
      r.onupgradeneeded = () => { r.result.createObjectStore(ALMACEN, { keyPath: 'id' }); };
      r.onsuccess = () => si(r.result); r.onerror = () => no(r.error);
    });
    return abierta;
  }
  async function hace(modo, fn) {
    const db = await base();
    return new Promise((si, no) => {
      const tx = db.transaction(ALMACEN, modo), al = tx.objectStore(ALMACEN); let res;
      Promise.resolve(fn(al)).then(r => { res = r; });
      tx.oncomplete = () => si(res && res.result !== undefined && res instanceof IDBRequest ? res.result : res);
      tx.onerror = () => no(tx.error); tx.onabort = () => no(tx.error || new Error('no se ha podido guardar'));
    });
  }
  const pide = r => new Promise((si, no) => { r.onsuccess = () => si(r.result); r.onerror = () => no(r.error); });

  // ---------- la cabecera de un .nds ----------
  // 0x000 título (12), 0x00C código (4), 0x020 ARM9 (desplazamiento, entrada, carga, tamaño), 0x068 dónde está el estandarte
  // (icono 32×32 a 16 colores y los títulos en seis idiomas; el 5 es el español), 0x15E comprobación de la cabecera.
  function crc16(b, desde, hasta) {
    let c = 0xFFFF;
    for (let i = desde; i < hasta; i++) { c ^= b[i]; for (let k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xA001 : c >>> 1; }
    return c;
  }
  function cabecera(bytes, estandarte) {
    const b = bytes, dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
    if (b.length < 0x200) return null;
    const ascii = (a, n) => String.fromCharCode(...b.subarray(a, a + n)).replace(/\0.*$/s, '').trim();
    const arm9 = dv.getUint32(0x24, true), crcBien = dv.getUint16(0x15E, true) === crc16(b, 0, 0x15E);
    const pareceDS = crcBien || (arm9 >= 0x02000000 && arm9 < 0x02400000);
    if (!pareceDS) return null;
    const ficha = { titulo: ascii(0, 12), codigo: ascii(12, 4), crc: dv.getUint16(0x15E, true), nombre: '', linea: '', icono: null };
    const e = estandarte;                                            // los 0x840 bytes del estandarte, si los hay
    if (e && e.length >= 0x840) {
      const ev = new DataView(e.buffer, e.byteOffset, e.byteLength), t = i => {
        let s = ''; for (let k = 0; k < 0x80; k++) { const c = ev.getUint16(0x240 + i * 0x100 + k * 2, true); if (!c) break; s += String.fromCharCode(c); }
        return s.split('\n').map(x => x.trim()).filter(Boolean);
      };
      let lineas = t(5); if (!lineas.length) lineas = t(1);            // español; si no, inglés
      ficha.nombre = lineas[0] || ''; ficha.linea = lineas.length > 2 ? lineas[1] : '';
      const pal = [], px = new Uint8Array(32 * 32);
      for (let i = 0; i < 16; i++) { const c = ev.getUint16(0x220 + i * 2, true); pal.push([(c & 31) << 3, ((c >> 5) & 31) << 3, ((c >> 10) & 31) << 3]); }
      for (let ty = 0; ty < 4; ty++) for (let tx = 0; tx < 4; tx++) for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x += 2) {
        const v = e[0x20 + ((ty * 4 + tx) * 32) + y * 4 + x / 2], o = (ty * 8 + y) * 32 + tx * 8 + x;
        px[o] = v & 15; px[o + 1] = v >> 4;
      }
      ficha.icono = { pal, px };
    }
    if (!ficha.nombre) ficha.nombre = ficha.titulo ? ficha.titulo.charAt(0) + ficha.titulo.slice(1).toLowerCase() : 'Juego';
    return ficha;
  }

  // La portada para la estantería: el icono del juego, grande y sin suavizar, sobre el azul de noche de Guiño.
  function portada(icono) {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const x = c.getContext('2d'), g = x.createRadialGradient(128, 118, 10, 128, 128, 190);
    g.addColorStop(0, '#1d4a54'); g.addColorStop(1, '#0a1e26'); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    if (icono) {
      const im = x.createImageData(32, 32);
      icono.px.forEach((v, i) => { if (!v) return; const [r, gg, bb] = icono.pal[v]; im.data.set([r, gg, bb, 255], i * 4); });
      const t = document.createElement('canvas'); t.width = t.height = 32; t.getContext('2d').putImageData(im, 0, 0);
      x.imageSmoothingEnabled = false; x.drawImage(t, 48, 48, 160, 160);
    }
    return c.toDataURL('image/png');
  }

  async function anade(archivo) {
    if (!archivo) throw new Error('No se ha elegido nada.');
    if (archivo.size < 0x200) throw new Error('Ese archivo no es un juego de DS.');
    const cab = new Uint8Array(await archivo.slice(0, 0x200).arrayBuffer());
    const off = new DataView(cab.buffer).getUint32(0x68, true);
    const est = off && off + 0x840 <= archivo.size ? new Uint8Array(await archivo.slice(off, off + 0x840).arrayBuffer()) : null;
    const f = cabecera(cab, est);
    if (!f) throw new Error('Ese archivo no parece un juego de DS (.nds).');
    const id = `ds-${(f.codigo || 'XXXX').replace(/[^A-Za-z0-9]/g, '_')}-${f.crc.toString(16)}-${archivo.size.toString(36)}`;
    const ficha = { id, nombre: f.nombre, linea: f.linea, archivo: archivo.name || '', tam: archivo.size, icono: portada(f.icono), anadido: Date.now(), jugado: 0 };
    try { if (navigator.storage && navigator.storage.persist) await navigator.storage.persist(); } catch (e) {}   // que el aparato no lo borre por falta de sitio
    const datos = archivo instanceof Blob ? archivo : new Blob([archivo]);
    await hace('readwrite', al => al.put({ ...ficha, datos }));
    return ficha;
  }
  async function lista() {
    const todos = await hace('readonly', al => pide(al.getAll()));
    return (todos || []).map(({ datos, ...f }) => f).sort((a, b) => (b.jugado || b.anadido) - (a.jugado || a.anadido));
  }
  async function datos(id) { const r = await hace('readonly', al => pide(al.get(id))); return r ? r : null; }
  async function quita(id) { await hace('readwrite', al => al.delete(id)); }
  async function jugado(id) {
    await hace('readwrite', async al => { const r = await pide(al.get(id)); if (r) { r.jugado = Date.now(); al.put(r); } });
  }
  global.Biblio = { lista, anade, datos, quita, jugado, cabecera };
})(typeof window !== 'undefined' ? window : globalThis);
