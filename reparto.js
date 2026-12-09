// Guiño: el reparto de encendidos. Decide cuál sale, sin pantalla y sin azar de verdad:
// dado un día, una hora y lo que la tablet recuerda, sale siempre el mismo. Se prueba con `node --test pruebas/`.
//
// Por orden, gana lo primero que se cumpla:
//   1. Lo pedido en la dirección (?encendido=despierta|pillina|nana|lazo|navidad). No deja huella en lo recordado.
//   2. LAZO, la primera vez que se abre la consola en esta tablet.
//   3. LAZO, cuando hay un juego con dirección que la consola aún no ha presentado. Una vez por juego:
//      el juego se queda envuelto en la estantería hasta que ella lo abra, pero Lazo no se repite cada día.
//      Un juego que ya era suyo (yaLoTiene en juegos.js) no es un regalo: ni trae Lazo ni está nunca por estrenar.
//   4. DESPIERTA con su disfraz, si hoy es fecha señalada (fechas.js).
//   5. Una SORPRESA, pocas veces: Nana de noche, Pillina de día.
//   6. DESPIERTA, de diario.
(function (global) {
  'use strict';
  const VERSION = 1;
  const REGLAS = {
    nocheDesde: 21, nocheHasta: 6,    // de 21:00 a 6:00 es de noche: la sorpresa es Nana
    sorpresaMinEncendidos: 7,         // encendidos de diario que tienen que pasar entre dos sorpresas
    sorpresaMinDias: 4,               // y días
    sorpresaSuerte: .2,               // cumplido lo anterior, sale una de cada cinco veces
    sorpresaSegura: 16,               // y a los 16 encendidos sin sorpresa, sale seguro
  };
  const CANDIDATAS = ['despierta', 'pillina', 'nana', 'lazo'], DISFRACES = ['navidad'];

  // ---------- lo que la tablet recuerda ----------
  const nuevo = () => ({
    v: VERSION, encendidos: 0, primerDia: null, ultimoDia: null,
    desdeSorpresa: 0, diaSorpresa: null, sorpresas: [],   // encendidos desde la última sorpresa, su día y cuáles fueron las dos últimas
    anunciados: [],                                       // juegos que ya se han presentado con Lazo
    estrenados: [],                                       // juegos que ella ya ha desenvuelto
    ultimo: null,                                         // el último juego al que entró
  });
  // Cada cambio de formato sube VERSION y añade aquí su paso: MIGRACIONES[1] lleva de la 1 a la 2.
  const MIGRACIONES = {};
  function lee(texto) {
    try {
      let r = JSON.parse(texto);
      if (!r || typeof r !== 'object' || !Number.isInteger(r.v) || r.v < 1 || r.v > VERSION) return nuevo();
      while (r.v < VERSION) r = MIGRACIONES[r.v](r);
      return { ...nuevo(), ...r };
    } catch { return nuevo(); }
  }

  // ---------- el día y la hora ----------
  function momento(ahora) {
    if (ahora instanceof Date) return { a: ahora.getFullYear(), m: ahora.getMonth() + 1, d: ahora.getDate(), h: ahora.getHours() + ahora.getMinutes() / 60 };
    return { a: ahora.a, m: ahora.m, d: ahora.d, h: ahora.h ?? 12 };
  }
  const numDia = mo => Math.round(Date.UTC(mo.a, mo.m - 1, mo.d) / 864e5);
  const esNoche = h => h >= REGLAS.nocheDesde || h < REGLAS.nocheHasta;
  function diaMes(txt) {
    const r = /^(\d{1,2})-(\d{1,2})$/.exec(String(txt || '').trim()); if (!r) return null;
    const d = +r[1], m = +r[2]; return d >= 1 && d <= 31 && m >= 1 && m <= 12 ? m * 100 + d : null;
  }
  function cae(f, mo) {
    const hoy = mo.m * 100 + mo.d, dia = diaMes(f.dia), desde = diaMes(f.desde), hasta = diaMes(f.hasta);
    if (dia != null) return hoy === dia;
    if (desde == null || hasta == null) return false;
    return desde <= hasta ? hoy >= desde && hoy <= hasta : hoy >= desde || hoy <= hasta;
  }
  // La fecha señalada de hoy, o null.
  function senalada(fechas, ahora) { const mo = momento(ahora); return (fechas || []).find(f => cae(f, mo)) || null; }

  // Un número entre 0 y 1 que sale del número de encendidos y del día: parece azar y se puede repetir.
  function dado(n, dia) {
    let s = (Math.imul(n + 1, 0x9E3779B1) ^ Math.imul(dia + 7, 0x85EBCA6B)) | 0;
    s = Math.imul(s ^ s >>> 15, 0x2C1B3C6D); s = Math.imul(s ^ s >>> 12, 0x297A2D39);
    return ((s ^ s >>> 15) >>> 0) / 4294967296;
  }

  const deRegalo = juegos => (juegos || []).filter(j => j && j.url && !j.yaLoTiene).map(j => j.id);
  const sinAnunciar = (recuerdo, juegos) => deRegalo(juegos).filter(id => !recuerdo.anunciados.includes(id));
  const porEstrenar = (recuerdo, juegos) => deRegalo(juegos).filter(id => !recuerdo.estrenados.includes(id));

  // ---------- cuál sale ----------
  // Devuelve { cand, disfraz, motivo, fecha }.
  function elige({ ahora, recuerdo, fechas, juegos, forzado }) {
    const mo = momento(ahora), r = recuerdo || nuevo(), fecha = senalada(fechas, mo);
    const sale = (cand, motivo, disfraz = null) => ({ cand, disfraz, motivo, fecha });
    if (CANDIDATAS.includes(forzado)) return sale(forzado, 'pedido en la dirección');
    if (DISFRACES.includes(forzado)) return sale('despierta', 'pedido en la dirección', forzado);
    if (r.encendidos === 0) return sale('lazo', 'primera vez');
    if (sinAnunciar(r, juegos).length) return sale('lazo', 'juego nuevo');
    if (fecha) return DISFRACES.includes(fecha.disfraz) ? sale('despierta', 'fecha señalada', fecha.disfraz) : sale('despierta', 'fecha sin disfraz');
    const dia = numDia(mo), ref = r.diaSorpresa ?? r.primerDia;
    const dias = ref == null ? 0 : dia - ref;
    if (r.desdeSorpresa >= REGLAS.sorpresaMinEncendidos && dias >= REGLAS.sorpresaMinDias
      && (r.desdeSorpresa >= REGLAS.sorpresaSegura || dado(r.encendidos, dia) < REGLAS.sorpresaSuerte)) {
      // De noche, Nana. De día, Pillina; salvo que las dos últimas ya fueran Pillina: entonces Nana, para que no se pierda.
      const dosPillinas = r.sorpresas.length >= 2 && r.sorpresas.every(s => s === 'pillina');
      return sale(esNoche(mo.h) || dosPillinas ? 'nana' : 'pillina', 'sorpresa');
    }
    return sale('despierta', 'de diario');
  }

  // ---------- qué se recuerda después ----------
  // Devuelve un recuerdo nuevo; no cambia el que recibe.
  function apunta(recuerdo, eleccion, ahora, juegos) {
    if (eleccion.motivo === 'pedido en la dirección') return recuerdo;
    const dia = numDia(momento(ahora)), r = { ...recuerdo, encendidos: recuerdo.encendidos + 1, primerDia: recuerdo.primerDia ?? dia, ultimoDia: dia };
    if (eleccion.cand === 'lazo') r.anunciados = [...new Set([...recuerdo.anunciados, ...deRegalo(juegos)])];
    if (eleccion.motivo === 'sorpresa') { r.desdeSorpresa = 0; r.diaSorpresa = dia; r.sorpresas = [...recuerdo.sorpresas, eleccion.cand].slice(-2); }
    else r.desdeSorpresa = recuerdo.desdeSorpresa + 1;
    return r;
  }
  const estrena = (recuerdo, id) => (recuerdo.estrenados.includes(id) ? recuerdo : { ...recuerdo, estrenados: [...recuerdo.estrenados, id] });
  const entra = (recuerdo, id) => ({ ...recuerdo, ultimo: id });

  global.Reparto = { VERSION, REGLAS, CANDIDATAS, DISFRACES, nuevo, lee, momento, numDia, esNoche, senalada, dado, sinAnunciar, porEstrenar, elige, apunta, estrena, entra };
})(typeof window !== 'undefined' ? window : globalThis);
