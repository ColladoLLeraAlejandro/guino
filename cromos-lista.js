// Guiño: los cromos de cada juego, en el orden del álbum. Lo que da cada uno y cuándo: el propio juego (darCromo, cromos.js).
//   id:     su nombre corto (el que manda el juego).   nombre: lo que se lee en el cromo.
//   pista:  lo que dice el hueco mientras falta: por dónde buscar, sin destriparlo (6 palabras como mucho).
//   texto:  lo que se lee al verlo en grande, cuando ya se tiene.
//   oro:    true en los de remate (el final, la lista entera): llevan el marco dorado con brillo.
//   dibujo: el dibujo, en SVG de 100 × 100, con tinta oscura y los colores de Guiño. Los huecos lo enseñan en silueta.
// Para añadir un juego: su lista aquí con la misma `id` que en juegos.js, y darCromo('<id>', '<cromo>') en el juego.
(function (global) {
  'use strict';
  const T = 'stroke="#06302c" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'fill="none" ' + T;
  const CR = '#f6ecd9', TQ = '#2ec4b6', RO = '#e2725b', ORO = '#ffd166', TI = '#06302c', BL = '#ffffff', AZ = '#7fb2ff', VE = '#7cc47a', MA = '#b07a4f';
  const nota = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="4" fill="${TI}"/><path d="M${x + 4.5} ${y} V${y - 16} l7 3" ${F}/>`;
  const zeta = (x, y, s) => `<path d="M${x} ${y} h${s} l-${s} ${s} h${s}" ${F}/>`;

  global.GuinoCromosLista = {
    terrible: [
      { id: 'gorro', nombre: 'El gorro de la abuela', pista: 'Que la abuela te vea así', texto: 'La abuela Paca te ha visto con su gorro de lana tapándote la cara. No sabe si reñirte o reírse.',
        dibujo: `<path d="M38 26 q-10 -14 -4 -22 q2 12 10 16z M62 26 q10 -14 4 -22 q-2 12 -10 16z" fill="#d9c7a8" ${T}/><path d="M30 40 l-22 4 l20 8z M70 40 l22 4 l-20 8z" fill="${CR}" ${T}/>
          <path d="M30 34 Q30 22 50 22 Q70 22 70 34 L66 72 Q64 88 50 88 Q36 88 34 72z" fill="${CR}" ${T}/><path d="M40 86 l10 12 l10 -12" fill="${CR}" ${T}/>
          <ellipse cx="50" cy="74" rx="12" ry="9" fill="#e8c9a8" ${T}/><path d="M45 72 v3 M55 72 v3" ${T}/><path d="M44 82 q6 4 12 0" ${F}/>
          <path d="M26 54 Q24 18 50 16 Q76 18 74 54 Q50 62 26 54z" fill="${RO}" ${T}/><path d="M26 54 Q50 64 74 54" ${F}/><path d="M34 48 v-10 M44 50 v-14 M56 50 v-14 M66 48 v-10" stroke="#b5503d" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="50" cy="12" r="8" fill="${BL}" ${T}/>` },
      { id: 'patatas', nombre: 'Catadora de patatas', pista: 'Prueba todas las bolsas', texto: 'Has probado todas las bolsas de patatas del patio. Una a una. Para saber cuál es la buena.',
        dibujo: `<path d="M26 22 h48 l-6 66 h-36z" fill="${RO}" ${T}/><path d="M26 22 l4 -6 h40 l4 6" fill="${RO}" ${T}/><circle cx="50" cy="50" r="13" fill="${ORO}" ${T}/>
          <path d="M44 48 q6 -6 12 0" ${F}/><ellipse cx="22" cy="74" rx="11" ry="7" fill="${ORO}" ${T} transform="rotate(-20 22 74)"/><ellipse cx="80" cy="68" rx="10" ry="6" fill="${ORO}" ${T} transform="rotate(25 80 68)"/>
          <path d="M70 60 a6 6 0 0 1 8 -2" ${F}/>` },
      { id: 'chapuzon', nombre: '¡Chapuzón!', pista: 'El agua del huerto llama', texto: 'Al agua de cabeza. La alberca del huerto no se había movido tanto en años.',
        dibujo: `<path d="M8 70 Q20 62 32 70 T56 70 T80 70 T96 70 V92 H8z" fill="${TQ}" ${T}/><path d="M38 64 l-6 -22 l10 12z M62 64 l6 -22 l-10 12z" fill="${CR}" ${T}/>
          <path d="M30 66 Q50 54 70 66" fill="${CR}" ${T}/><circle cx="22" cy="40" r="5" fill="${AZ}" ${T}/><circle cx="78" cy="34" r="6" fill="${AZ}" ${T}/><circle cx="50" cy="22" r="4.5" fill="${AZ}" ${T}/>
          <circle cx="84" cy="54" r="3.5" fill="${AZ}" ${T}/><circle cx="14" cy="56" r="3" fill="${AZ}" ${T}/>` },
      { id: 'barco', nombre: 'Barco a la reja', pista: 'Algo flota por la acequia', texto: 'Una bota de la abuela, convertida en barco, ha navegado la acequia entera hasta la reja.',
        dibujo: `<path d="M64 12 V70 M76 12 V70 M88 12 V70" stroke="#5b4636" stroke-width="4" stroke-linecap="round"/><path d="M58 18 H94" stroke="#5b4636" stroke-width="4" stroke-linecap="round"/>
          <path d="M18 34 h18 v22 h16 q8 0 8 9 v5 h-42z" fill="${VE}" ${T}/><path d="M18 42 h18" ${F}/><path d="M36 28 v-12 l14 8 l-14 5" fill="${CR}" ${T}/>
          <path d="M4 78 Q16 70 28 78 T52 78 T76 78 T100 78 V96 H4z" fill="${TQ}" ${T}/>` },
      { id: 'cuco', nombre: 'Cuco a bocados', pista: 'Algo canta en el aparador', texto: 'El cuco salió a cantar la hora y se encontró con una cabra. Ahora canta un poco menos.',
        dibujo: `<path d="M18 40 L50 14 L82 40z" fill="${MA}" ${T}/><rect x="24" y="40" width="52" height="46" rx="3" fill="#d9a46e" ${T}/><circle cx="50" cy="70" r="10" fill="${CR}" ${T}/><path d="M50 70 v-6 M50 70 h5" ${F}/>
          <path d="M50 48 h20" ${F}/><ellipse cx="74" cy="50" rx="12" ry="9" fill="${ORO}" ${T}/><path d="M85 49 l8 2 l-8 3" fill="${RO}" ${T}/><circle cx="77" cy="47" r="1.8" fill="${TI}"/>
          <path d="M63 46 q4 -3 3 3 q3 -3 4 2" fill="${BL}" ${T}/>` },
      { id: 'piano', nombre: 'Dúo con el cuco', pista: 'Toca, y alguien contesta', texto: 'Tú tocabas el piano y el cuco te contestaba. Lo más bonito que se ha oído en esa casa.',
        dibujo: `<rect x="10" y="50" width="80" height="34" rx="4" fill="${CR}" ${T}/><path d="M23 50 V84 M36 50 V84 M49 50 V84 M62 50 V84 M75 50 V84" ${F}/>
          <path d="M19 50 h7 v20 h-7z M32 50 h7 v20 h-7z M58 50 h7 v20 h-7z M71 50 h7 v20 h-7z" fill="${TI}"/>${nota(26, 34)}${nota(56, 26)}
          <ellipse cx="80" cy="28" rx="9" ry="7" fill="${ORO}" ${T}/><path d="M88 27 l6 2 l-6 2" fill="${RO}" ${T}/>` },
      { id: 'tarta', nombre: 'Barba de merengue', pista: 'Algo dulce en la fiesta', texto: 'Un trozo de tarta de la fiesta, para ti sola. La barba de merengue te queda muy bien.',
        dibujo: `<path d="M14 60 L80 38 L86 62 L20 84z" fill="#f4c7a1" ${T}/><path d="M14 60 L80 38 L82 46 L16 68z" fill="${CR}" ${T}/><path d="M18 72 L84 50" stroke="${RO}" stroke-width="4"/>
          <path d="M44 40 q-4 -12 6 -14 q-2 -10 8 -8 q6 -6 8 4 q8 2 2 10 z" fill="${BL}" ${T}/><circle cx="60" cy="18" r="6" fill="${RO}" ${T}/><path d="M60 12 q2 -6 7 -7" ${F}/>` },
      { id: 'bailar', nombre: 'Reina de la era', pista: 'La fiesta tiene música', texto: 'Has bailado en la fiesta de la era. Los invitados aún hablan de esos pasos.',
        dibujo: `<path d="M4 20 Q50 40 96 20" ${F}/><path d="M14 25 l5 14 l7 -10z" fill="${RO}" ${T}/><path d="M34 31 l4 14 l8 -12z" fill="${TQ}" ${T}/><path d="M56 32 l4 14 l8 -12z" fill="${ORO}" ${T}/><path d="M78 27 l4 14 l8 -11z" fill="${VE}" ${T}/>
          ${nota(30, 76)}${nota(66, 68)}<path d="M50 58 l2 6 l6 1 l-5 4 l2 6 l-5 -3 l-5 3 l2 -6 l-5 -4 l6 -1z" fill="${ORO}" ${T}/>` },
      { id: 'lista-secreta', nombre: 'La lista secreta', pista: 'Hasta la última tachadura', oro: true, texto: 'Todas las fechorías de la lista secreta, tachadas. Ni una se ha librado.',
        dibujo: `<path d="M22 12 h50 l8 8 v70 h-58z" fill="${CR}" ${T}/><path d="M72 12 v8 h8" ${F}/><path d="M30 30 h40 M30 44 h40 M30 58 h40 M30 72 h28" stroke="#8a7a66" stroke-width="3" stroke-linecap="round"/>
          <path d="M28 31 l44 -3 M28 45 l44 -2 M28 59 l44 -3 M28 73 l32 -2" stroke="${RO}" stroke-width="4" stroke-linecap="round"/><path d="M62 86 l8 8 l18 -22" fill="none" stroke="${TQ}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` },
      { id: 'amanecer', nombre: 'Hasta el amanecer', pista: 'Lo más alto, de noche', oro: true, texto: 'Arriba del todo, junto a la veleta, aguantando la noche entera hasta que salió el sol.',
        dibujo: `<circle cx="50" cy="74" r="24" fill="${ORO}" ${T}/><path d="M50 40 v-8 M26 50 l-6 -6 M74 50 l6 -6 M18 70 h-8 M82 70 h8" ${F}/><path d="M4 74 L50 58 L96 74 V96 H4z" fill="${RO}" ${T}/>
          <path d="M50 58 V14" ${F}/><path d="M42 22 h16" ${F}/><path d="M46 14 q-2 -8 6 -8 q6 0 6 6 l6 2 l-6 2 q-2 6 -10 4 z" fill="${TI}"/>` },
    ],
    friolera: [
      { id: 'gafas', nombre: 'Gafas de siesta', pista: 'Cuidado, que alguien ronca', texto: 'Le has quitado las gafas a Fausto mientras roncaba la siesta. Ni se ha enterado.',
        dibujo: `<circle cx="30" cy="56" r="17" fill="${AZ}" fill-opacity=".45" ${T}/><circle cx="70" cy="56" r="17" fill="${AZ}" fill-opacity=".45" ${T}/><path d="M47 54 q3 -5 6 0 M13 52 l-8 -6 M87 52 l8 -6" ${F}/>
          <path d="M24 52 l8 -4" stroke="${BL}" stroke-width="3" stroke-linecap="round"/><path d="M64 52 l8 -4" stroke="${BL}" stroke-width="3" stroke-linecap="round"/>${zeta(58, 14, 9)}${zeta(74, 24, 7)}` },
      { id: 'candela', nombre: 'Saludo a la ventana', pista: 'Saluda a la de enfrente', texto: 'Candela te saludaba desde su ventana y le has devuelto el saludo. Ya sois amigas.',
        dibujo: `<rect x="14" y="14" width="62" height="58" rx="4" fill="${MA}" ${T}/><rect x="22" y="22" width="46" height="42" rx="2" fill="${AZ}" ${T}/><path d="M45 22 v42 M22 43 h46" ${F}/>
          <path d="M10 76 h70 v8 h-70z" fill="${CR}" ${T}/><path d="M70 92 q-4 -20 6 -30 l2 -14 q4 -2 5 2 l0 10 l3 -16 q4 -2 5 2 l-1 16 l4 -12 q4 -1 4 3 l-3 14 q8 -6 10 -2 q-6 10 -14 22 z" fill="${CR}" ${T}/>
          <path d="M60 46 q-4 -4 -8 0 M64 36 q-8 -8 -16 0" fill="none" stroke="${CR}" stroke-width="3" stroke-linecap="round"/>` },
      { id: 'pillada', nombre: '¡Pillada!', pista: 'Fausto abre un ojo', texto: 'Fausto ha abierto un ojo justo a tiempo. Te ha pillado con las manos en la masa.',
        dibujo: `<path d="M10 56 Q50 18 90 56 Q50 92 10 56z" fill="${BL}" ${T}/><circle cx="50" cy="56" r="17" fill="${TQ}" ${T}/><circle cx="50" cy="56" r="8" fill="${TI}"/><circle cx="55" cy="50" r="3.5" fill="${BL}"/>
          <path d="M24 30 l-6 -10 M40 22 l-2 -11 M60 22 l2 -11 M76 30 l6 -10" ${F}/><rect x="84" y="62" width="8" height="22" rx="4" fill="${RO}" ${T}/><circle cx="88" cy="92" r="4" fill="${RO}" ${T}/>` },
      { id: 'trampa', nombre: '¡Qué trampa!', pista: 'Pedir puede salir mal', texto: 'Ese encargo era una trampa. Y has picado de lleno. Petra todavía se ríe.',
        dibujo: `<rect x="18" y="56" width="64" height="34" rx="4" fill="${RO}" ${T}/><path d="M50 56 v34" stroke="${ORO}" stroke-width="7"/><path d="M14 52 l70 -24 l4 10 l-70 24z" fill="${RO}" ${T}/>
          <path d="M50 56 q-14 -8 0 -14 q14 -6 0 -14" ${F}/><circle cx="50" cy="18" r="11" fill="${ORO}" ${T}/><path d="M45 16 v2 M55 16 v2 M44 22 q6 5 12 0" ${F}/>` },
      { id: 'gata', nombre: 'Amiga de la gata', pista: 'Alguien quiere mimos', texto: 'La gata de la roca se ha dejado mimar. Ronronea tan fuerte que se oye desde la cueva.',
        dibujo: `<path d="M22 40 L24 14 L42 30 M78 40 L76 14 L58 30" fill="#f0a35e" ${T}/><ellipse cx="50" cy="56" rx="32" ry="28" fill="#f0a35e" ${T}/><path d="M22 40 L24 14 L42 30 Q50 27 58 30 L76 14 L78 40" fill="#f0a35e" ${T}/>
          <path d="M34 54 q5 -5 10 0 M56 54 q5 -5 10 0" ${F}/><path d="M47 62 h6 l-3 4z" fill="${RO}" ${T}/><path d="M50 66 q-4 6 -9 3 M50 66 q4 6 9 3 M12 62 h14 M14 70 l12 -3 M88 62 h-14 M86 70 l-12 -3" ${F}/>
          <path d="M78 82 c-6 -8 -16 -2 -8 6 l8 6 l8 -6 c8 -8 -2 -14 -8 -6z" fill="${RO}" ${T}/>` },
      { id: 'charco', nombre: 'Estreno en el charco', pista: 'Mírate bien guapa', texto: 'Disfraz nuevo, estrenado delante del charco. Qué bien te queda.',
        dibujo: `<ellipse cx="50" cy="74" rx="42" ry="16" fill="${AZ}" ${T}/><path d="M34 68 q16 -6 32 0" stroke="${BL}" stroke-width="3" stroke-linecap="round" fill="none"/>
          <path d="M30 40 Q50 4 70 40z" fill="${RO}" ${T}/><rect x="26" y="38" width="48" height="9" rx="4" fill="${BL}" ${T}/><circle cx="50" cy="10" r="6" fill="${BL}" ${T}/>
          <path d="M82 22 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2z M16 20 l1.5 4 l4 1.5 l-4 1.5 l-1.5 4 l-1.5 -4 l-4 -1.5 l4 -1.5z" fill="${ORO}" ${T}/>` },
      { id: 'calada', nombre: 'Te han calado', pista: 'El disfraz no engaña a todos', texto: 'Ibas tan bien disfrazada… y alguien se ha dado cuenta. ¡Era la yeti!',
        dibujo: `<circle cx="32" cy="44" r="14" fill="${BL}" ${T}/><circle cx="68" cy="44" r="14" fill="${BL}" ${T}/><path d="M46 44 h8" ${F}/><circle cx="34" cy="46" r="4" fill="${TI}"/><circle cx="66" cy="46" r="4" fill="${TI}"/>
          <path d="M50 46 q10 14 0 20 q-6 2 -6 -2" fill="#f1b48e" ${T}/><path d="M26 74 q12 -8 24 0 q12 -8 24 0 q-12 10 -24 3 q-12 7 -24 -3z" fill="${MA}" ${T}/><path d="M86 10 v18 M86 36 v1" stroke="${RO}" stroke-width="7" stroke-linecap="round"/>` },
      { id: 'ni-hablar', nombre: 'Ni hablar', pista: 'Pisa el puente y vuelve', texto: 'Has llegado al puente, has mirado al otro lado… y has dicho que ni hablar.',
        dibujo: `<path d="M6 70 Q50 30 94 70" fill="none" stroke="${MA}" stroke-width="12" stroke-linecap="round"/><path d="M6 70 Q50 30 94 70" ${F}/><path d="M22 58 v20 M38 49 v24 M62 49 v24 M78 58 v20" ${F}/>
          <path d="M66 22 a14 14 0 1 0 -26 8" fill="none" stroke="${RO}" stroke-width="6" stroke-linecap="round"/><path d="M32 22 l8 10 l8 -8" fill="none" stroke="${RO}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M4 90 Q20 84 34 90 T66 90 T96 90" fill="none" stroke="${AZ}" stroke-width="4" stroke-linecap="round"/>` },
      { id: 'pared', nombre: 'Pared entera', pista: 'Hasta la última placa', oro: true, texto: 'La pared de la cueva, pintada de arriba abajo. Ya es la cueva más bonita del monte.',
        dibujo: `<rect x="10" y="14" width="80" height="72" rx="6" fill="#8a7a66" ${T}/><rect x="16" y="20" width="20" height="18" rx="3" fill="${RO}" ${T}/><rect x="40" y="20" width="20" height="18" rx="3" fill="${ORO}" ${T}/><rect x="64" y="20" width="20" height="18" rx="3" fill="${TQ}" ${T}/>
          <rect x="16" y="41" width="20" height="18" rx="3" fill="${AZ}" ${T}/><rect x="40" y="41" width="20" height="18" rx="3" fill="${VE}" ${T}/><rect x="64" y="41" width="20" height="18" rx="3" fill="${RO}" ${T}/>
          <rect x="16" y="62" width="20" height="18" rx="3" fill="${ORO}" ${T}/><rect x="40" y="62" width="20" height="18" rx="3" fill="${TQ}" ${T}/><rect x="64" y="62" width="20" height="18" rx="3" fill="${AZ}" ${T}/>` },
    ],
    comisaria: [
      { id: 'primer-expediente', nombre: 'Primer expediente', pista: 'Acertad el primer informe', texto: 'El primer informe, bien hecho y firmado. La jueza empieza a fiarse de vosotros.',
        dibujo: `<path d="M12 30 h28 l6 6 h42 v50 h-76z" fill="${ORO}" ${T}/><path d="M12 40 h76" ${F}/><circle cx="50" cy="62" r="14" fill="${CR}" ${T}/><path d="M46 56 l5 -3 v18" ${F}/>
          <path d="M70 18 l14 -8 l4 6 l-14 8z" fill="${RO}" ${T}/>` },
      { id: 'pillado', nombre: '¡Le pillé!', pista: 'Lo que no puede negar', texto: 'Le habéis enseñado justo lo que no podía negar. Se le ha quedado una cara…',
        dibujo: `<circle cx="42" cy="42" r="26" fill="${AZ}" fill-opacity=".35" ${T}/><path d="M61 61 l22 22" stroke="${TI}" stroke-width="10" stroke-linecap="round"/>
          <path d="M30 34 q12 -10 24 0 M28 42 q14 -10 28 0 M30 50 q12 -8 24 0" ${F}/><path d="M70 14 l4 10 l10 2 l-8 6 l2 10 l-8 -6 l-8 6 l2 -10 l-8 -6 l10 -2z" fill="${ORO}" ${T}/>` },
      { id: 'rellena', nombre: 'Os lo rellena ella', pista: 'Pedid y pedid pistas', texto: 'Tanta pista pedisteis por el mismo hueco que la inspectora acabó rellenándolo ella.',
        dibujo: `<rect x="12" y="20" width="62" height="70" rx="4" fill="${CR}" ${T}/><path d="M22 36 h42 M22 50 h20 M22 64 h42 M22 78 h30" stroke="#8a7a66" stroke-width="3" stroke-linecap="round"/>
          <rect x="46" y="45" width="22" height="10" rx="2" fill="${TQ}" ${T}/><path d="M60 72 L86 14 l8 4 L68 76 l-9 5z" fill="${ORO}" ${T}/><path d="M86 14 l8 4" stroke="${RO}" stroke-width="6"/>` },
      { id: 'sin-abogado', nombre: 'Sin abogado', pista: 'Tres veces de más', texto: 'Tantas veces le preguntasteis que pidió un abogado y se cerró en banda.',
        dibujo: `<rect x="24" y="12" width="52" height="80" rx="3" fill="${MA}" ${T}/><rect x="32" y="20" width="36" height="28" rx="2" fill="#c08a5e" ${T}/><circle cx="64" cy="58" r="4" fill="${ORO}" ${T}/>
          <path d="M14 46 L86 30 L90 46 L18 62z" fill="${RO}" ${T}/><path d="M34 52 l2 -10 M48 49 l2 -10 M62 46 l2 -10" stroke="${BL}" stroke-width="4" stroke-linecap="round"/>` },
      { id: 'borron', nombre: 'Borrón y cuenta nueva', pista: 'Empezar otra vez, de cero', texto: 'Lo habéis tirado todo y empezado de nuevo. A veces es lo más valiente.',
        dibujo: `<path d="M22 62 q-12 -12 4 -20 q4 -18 22 -10 q16 -10 24 6 q16 4 6 20 q6 14 -12 16 q-10 12 -24 2 q-18 4 -20 -14z" fill="#3a3a5a" ${T}/>
          <circle cx="82" cy="30" r="5" fill="#3a3a5a"/><circle cx="16" cy="84" r="4" fill="#3a3a5a"/><path d="M40 80 L76 44 L92 60 L56 96z" fill="${RO}" ${T}/><path d="M64 56 L80 72" stroke="${BL}" stroke-width="4"/>` },
      { id: 'punteria', nombre: 'Puntería al revés', pista: 'La votación también engaña', texto: 'La votación secreta os la ha jugado: nadie señaló a quien era. Para la próxima.',
        dibujo: `<circle cx="42" cy="56" r="34" fill="${BL}" ${T}/><circle cx="42" cy="56" r="23" fill="${RO}" ${T}/><circle cx="42" cy="56" r="12" fill="${BL}" ${T}/><circle cx="42" cy="56" r="4" fill="${RO}"/>
          <path d="M92 10 L80 22" ${F}/><path d="M80 22 L84 84" stroke="${TI}" stroke-width="4" stroke-linecap="round"/><path d="M78 84 l6 8 l6 -8" fill="${ORO}" ${T}/><path d="M74 6 l18 4 l-4 4z" fill="${TQ}" ${T}/>` },
      { id: 'sobresaliente', nombre: 'Sobresaliente', pista: 'Pocas pistas, ningún fallo', oro: true, texto: 'Caso resuelto con nota: pocas pistas y ni un fallo al final. La jueza ha sonreído.',
        dibujo: `<path d="M34 8 l8 30 h16 l8 -30" fill="${RO}" ${T}/><path d="M42 8 l6 28 M58 8 l-6 28" stroke="${TQ}" stroke-width="4"/><circle cx="50" cy="62" r="28" fill="${ORO}" ${T}/>
          <path d="M50 44 l5 11 l12 1 l-9 8 l3 12 l-11 -6 l-11 6 l3 -12 l-9 -8 l12 -1z" fill="${BL}" ${T}/>` },
      { id: 'caso-cerrado', nombre: 'Caso cerrado', pista: 'Llegad al final del caso', oro: true, texto: 'Expediente cerrado. El caso entero, de la primera hoja a la última.',
        dibujo: `<path d="M12 26 h28 l6 6 h42 v56 h-76z" fill="${ORO}" ${T}/><path d="M12 36 h76" ${F}/>
          <g transform="rotate(-14 50 62)"><rect x="18" y="50" width="64" height="24" rx="4" fill="none" stroke="${RO}" stroke-width="4.5"/><text x="50" y="68" text-anchor="middle" font-family="ui-rounded, Arial Rounded MT Bold, sans-serif" font-weight="800" font-size="12" fill="${RO}">CERRADO</text></g>` },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
