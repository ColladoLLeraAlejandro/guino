// Guiño sin conexión: guarda en la tablet todo lo de la versión montada (Guiño y los juegos de dentro) y lo sirve de ahí.
//
// - La lista de archivos sale de sin-red.json, que escribe montar.sh junto con la VERSION de aquí (el commit). Sin montar,
//   VERSION es 'sin-montar' y no se guarda nada: todo va por la red, como siempre.
// - Actualizar es seguro: la versión nueva se baja entera en otra caja (cache) mientras se juega con la vieja. Si falla un solo
//   archivo, no se instala y la vieja sigue. Ya bajada, espera: solo se pone cuando Guiño se enciende (nucleo/sinred.js le
//   avisa al arrancar, antes del encendido), nunca a mitad de una partida. Los archivos que no han cambiado se copian de la
//   caja vieja (por su huella), así que publicar Guiño no vuelve a bajar Friolera entera.
// - Las partidas no se tocan nunca: viven en la memoria de la página (localStorage, IndexedDB), no en estas cajas.
// - cartas/cartas.json va primero por la red (3 s como mucho) y, sin red, de la caja: así una carta nueva sale en cuanto se publica.
'use strict';
const VERSION = '8cea4e45';   // montar.sh pone aquí el commit
const CAJA = 'guino-' + VERSION, PREFIJO = 'guino-', INDICE = '__indice__';
const BASE = new URL('./', self.location).href;
const PRIMERO_RED = ['cartas/cartas.json'];
const SOLO_RED = ['sw.js', 'sin-red.json'];

// Avisa a las páginas de cómo va (Ajustes → Sin conexión lo enseña).
async function cuenta(m) {
  const cs = await self.clients.matchAll({ includeUncontrolled: true, type: 'window' });
  for (const c of cs) c.postMessage({ sinred: true, version: VERSION, ...m });
}
let estado = { fase: 'arrancando' };
const pon = m => { estado = m; cuenta(m); };

async function instala() {
  if (VERSION === 'sin-montar') return;
  const r = await fetch(new Request('sin-red.json', { cache: 'reload' }));
  if (!r.ok) throw new Error('sin-red.json: ' + r.status);
  const lista = await r.json();
  if (lista.version !== VERSION) throw new Error(`sin-red.json es de ${lista.version} y yo de ${VERSION}`);
  // lo que ya hay en cajas viejas, por su huella
  const viejas = [];
  for (const k of await caches.keys()) if (k.startsWith(PREFIJO) && k !== CAJA) {
    const c = await caches.open(k), i = await c.match(INDICE);
    if (i) viejas.push({ c, ind: await i.json() });
  }
  const caja = await caches.open(CAJA), total = lista.archivos.length;
  let hechos = 0, copiados = 0, bytes = 0;
  const cola = lista.archivos.slice();
  pon({ fase: 'guardando', hechos, total, mb: lista.mb });
  async function uno() {
    for (let a = cola.shift(); a; a = cola.shift()) {
      const [ruta, huella] = a;
      let res = null;
      for (const v of viejas) if (v.ind[ruta] === huella) { res = await v.c.match(ruta); if (res) { copiados++; break; } }
      if (!res) {
        for (let intento = 0; intento < 3 && !res; intento++) {
          try { const x = await fetch(new Request(ruta, { cache: 'reload' })); if (x.ok) res = x; else if (intento === 2) throw new Error(ruta + ': ' + x.status); }
          catch (e) { if (intento === 2) throw e; }
        }
      }
      await caja.put(ruta, res);
      hechos++; if (hechos % 25 === 0 || hechos === total) pon({ fase: 'guardando', hechos, total, mb: lista.mb });
    }
  }
  try {
    await Promise.all(Array.from({ length: 6 }, uno));
  } catch (e) { await caches.delete(CAJA); pon({ fase: 'fallo', error: String(e.message || e) }); throw e; }
  await caja.put(INDICE, new Response(JSON.stringify(Object.fromEntries(lista.archivos)), { headers: { 'content-type': 'application/json' } }));
  pon({ fase: 'guardada', total, copiados, mb: lista.mb });
}

self.addEventListener('install', e => { e.waitUntil(instala()); });
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith(PREFIJO) && k !== CAJA) await caches.delete(k);
    await self.clients.claim();
    estado = { fase: VERSION === 'sin-montar' ? 'sin-montar' : 'lista' };
  })());
});
self.addEventListener('message', e => {
  const d = e.data || {};
  if (d.sinred === 'ponte') self.skipWaiting();                                   // al encender: pasa a esta versión
  else if (d.sinred === 'como') e.source && e.source.postMessage({ sinred: true, version: VERSION, ...(self.registration.active === self.serviceWorker ? { fase: VERSION === 'sin-montar' ? 'sin-montar' : 'lista' } : estado) });
});

// La ruta dentro de Guiño: '' y las carpetas, a su index.html; sin la parte de ?…
function rutaDe(url) {
  if (!url.href.startsWith(BASE)) return null;
  let r = decodeURIComponent(url.pathname.slice(new URL(BASE).pathname.length));
  if (r === '' || r.endsWith('/')) r += 'index.html';
  return r;
}
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET' || VERSION === 'sin-montar') return;
  const url = new URL(q.url), ruta = rutaDe(url); if (ruta == null || SOLO_RED.includes(ruta)) return;
  const clave = new URL(encodeURI(ruta), BASE).href;
  if (PRIMERO_RED.includes(ruta)) {
    e.respondWith((async () => {
      const red = fetch(q).then(r => r.ok ? r : Promise.reject(new Error(r.status)));
      const plazo = new Promise((_, no) => setTimeout(() => no(new Error('tarda')), 3000));
      try { return await Promise.race([red, plazo]); }
      catch (er) { return (await caches.match(clave, { cacheName: CAJA })) || red; }
    })());
    return;
  }
  e.respondWith((async () => {
    const c = await caches.open(CAJA);
    const r = await c.match(clave) || await c.match(q, { ignoreSearch: true });
    if (r) return q.headers.get('range') ? trozo(r, q.headers.get('range')) : r;
    return fetch(q);
  })());
});
// Sonido y vídeo piden a trozos (Range): Safari no reproduce si le llega el archivo entero con un 200.
async function trozo(r, rango) {
  const m = /bytes=(\d*)-(\d*)/.exec(rango); if (!m) return r;
  const b = await r.arrayBuffer(), n = b.byteLength;
  let de = m[1] === '' ? Math.max(0, n - +m[2]) : +m[1], a = m[1] === '' ? n - 1 : (m[2] === '' ? n - 1 : Math.min(+m[2], n - 1));
  if (de > a || de >= n) return new Response(null, { status: 416, headers: { 'content-range': `bytes */${n}` } });
  return new Response(b.slice(de, a + 1), { status: 206, headers: { 'content-type': r.headers.get('content-type') || 'application/octet-stream',
    'content-range': `bytes ${de}-${a}/${n}`, 'content-length': String(a - de + 1), 'accept-ranges': 'bytes' } });
}
