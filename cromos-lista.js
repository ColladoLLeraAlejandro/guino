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

  // ---------- las estampas (15-12): los cromos de Terrible y de Comisaría, redibujados ----------
  // Cada una es una escena plana, sin línea, con la luz de su juego (el pueblo al sol; el despacho de noche). Lo que va en
  // esc(...) es el escenario: el hueco del álbum lo quita y enseña solo la figura, en silueta (.cr-esc, album.js).
  const L = (c, w) => `fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  const esc = s => `<g class="cr-esc">${s}</g>`;
  const CI = '#a9dcee', PA = '#fbf1e0', SO = '#8f86c9', TE = '#e07a4d', TE2 = '#b5503d', PU = '#3f6fb5', MR = '#8a3f22', MR2 = '#6a2d17', PE = '#fbf3e6',
    CU = '#5a4630', CO = '#e0452f', CO2 = '#b8321f', CE = '#f0b429', PJ = '#f2cd62', PJ2 = '#dcae45', VD = '#6fae5a', VD2 = '#4d8a4a', AG = '#4fc3c9', AG2 = '#2f9fb0', PZ = '#3a2a22';
  const tejado = y => { let d = `M0 0H100V${y}`; for (let x = 100; x > 0; x -= 12.5) d += `Q${x - 6.25} ${y + 8} ${x - 12.5} ${y}`;
    return `<path d="${d}z" fill="${TE2}" transform="translate(0 3)"/><path d="${d}z" fill="${TE}"/>`; };
  const pared = `<rect width="100" height="100" fill="${PA}"/><path d="M0 0H100V30L0 50z" fill="${SO}"/>`;
  const casa = `<rect width="100" height="100" fill="#ecc88f"/><path d="M12 0V100M37 0V100M62 0V100M87 0V100" ${L('#e3b877', 5)}/>`;
  const band = (y, cs) => `<path d="M-2 ${y}Q50 ${y + 14} 102 ${y}" ${L(PZ, .9)}/>` + cs.map((c, i) => { const x = 9 + i * (82 / (cs.length - 1)), t = (x + 2) / 104, yy = (y + 28 * t * (1 - t)).toFixed(1);
    return `<path d="M${x - 4.5} ${yy}h9l-4.5 10z" fill="${c}"/>`; }).join('');
  // la cabra, de perfil mirando a la derecha: cuello, cuerno, oreja, cabeza, morro blanco, ojo de sueño, collar y cencerro
  const cabra = (t, mas = '') => `<g transform="${t}"><path d="M-22 40Q-24 8 -8 -4L8 6Q6 24 12 40z" fill="${MR}"/>
    <path d="M-4 -20Q-22 -34 -36 -14Q-22 -22 -12 -12z" fill="${CU}"/><path d="M-12 -8Q-26 -6 -28 12Q-16 8 -8 0z" fill="${MR2}"/>
    <path d="M-14 -8Q-12 -24 4 -22L22 -10Q30 -6 28 2Q26 9 16 9L0 10Q-12 8 -14 -8z" fill="${MR}"/>
    <path d="M2 -22L22 -10Q30 -6 28 2Q26 9 16 9L9 9Q14 -6 2 -22z" fill="${PE}"/>
    <circle cx="1" cy="-6" r="4.8" fill="#f6e7a8"/><path d="M-3.7 -7.4A4.9 4.9 0 0 1 5.7 -7.4z" fill="${MR2}"/><circle cx="1.8" cy="-4.4" r="1.7" fill="${PZ}"/>
    <circle cx="25" cy="-2" r="1.1" fill="${MR2}"/><path d="M17 4.5Q22 5.5 26.5 3" ${L(MR2, 1.2)}/>
    <path d="M-21 26Q-6 33 10 26L11 33Q-6 40 -22 33z" fill="${CO}"/><path d="M-8 35h8l3 9h-14z" fill="${CE}"/>${mas}</g>`;
  const patata = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="9" ry="6" fill="${CE}"/><path d="M-5 -1Q0 -4 5 -1" ${L('#fff1bd', 1.6)}/><path d="M-6 2.5Q0 5.5 6 2.5" ${L('#d9952a', 1.2)}/></g>`;
  const cuco = (x, y, susto) => `<g transform="translate(${x} ${y})"><ellipse rx="9.5" ry="7.5" fill="${CE}"/><path d="M-8 -1Q-16 -5 -17 3Q-12 5 -7 4z" fill="#d9952a"/><path d="M-4 1Q1 6 6 1Q1 3.5 -4 1z" fill="#d9952a"/>
    <path d="M8 -3L17 ${susto ? -6 : -3}L9 0z" fill="${CO}"/><path d="M8.5 0L16 ${susto ? 4 : 1.5}L8 3z" fill="${CO2}"/>
    <circle cx="3" cy="-3" r="${susto ? 3 : 1.5}" fill="${susto ? '#fff' : PZ}"/>${susto ? `<circle cx="3.4" cy="-3" r="1.3" fill="${PZ}"/>` : ''}</g>`;
  const pluma = (x, y, r) => `<path d="M0 0Q4 -5 9 -3Q5 2 0 0z" fill="${CE}" transform="translate(${x} ${y}) rotate(${r})"/>`;
  const solfa = (x, y, c) => `<ellipse cx="${x}" cy="${y}" rx="3.6" ry="2.8" fill="${c}" transform="rotate(-20 ${x} ${y})"/><path d="M${x + 3} ${y - .5}V${y - 13}l6 2.5" ${L(c, 1.8)}/>`;
  // Comisaría: el despacho de noche, a la luz del flexo
  const NO = '#0f2a2c', NO2 = '#173a3b', ME = '#4a3a2c', CA = '#d9b56d', CA2 = '#bf9850', LA = '#2ec4b6', LU = '#ffe6a6', SE = '#a33b34', TN = '#1c2238', GR = '#b9a98f';
  const despacho = flexo => `<rect width="100" height="100" fill="${NO}"/><rect x="8" y="8" width="34" height="34" rx="2" fill="${NO2}"/><path d="M25 8V42M8 25H42" ${L(NO, 1.5)}/>
    <path d="M14 14l-3 8M22 12l-3 8M34 16l-3 8M30 28l-3 8M16 30l-3 8M38 30l-2 6" ${L('#3d6b6a', 1)}/><rect y="58" width="100" height="42" fill="${ME}"/>
    ${[50, 42, 34, 26, 18].map(r => `<ellipse cx="52" cy="78" rx="${r}" ry="${(r * .46).toFixed(1)}" fill="${LU}" opacity=".07"/>`).join('')}
    ${flexo ? `<path d="M74 6L98 0L102 20L79 26z" fill="${LA}"/><path d="M79 26L102 20L102.5 23L79.8 29z" fill="${PA}"/>` : ''}`;
  const festones = (() => { let s = ''; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; s += `<circle cx="${(50 + Math.cos(a) * 24).toFixed(1)}" cy="${(42 + Math.sin(a) * 24).toFixed(1)}" r="6.6" fill="${CE}"/>`; } return s; })();

  const EST = {
    terrible: {
      gorro: esc(pared + tejado(9)) + `<path d="M32 50Q12 44 6 56Q18 64 34 60z" fill="${MR2}"/><path d="M68 50Q88 44 94 56Q82 64 66 60z" fill="${MR2}"/>
        <path d="M36 30Q22 16 28 3Q34 14 46 22z" fill="${CU}"/><path d="M64 30Q78 16 72 3Q66 14 54 22z" fill="${CU}"/>
        <path d="M30 44Q30 28 50 28Q70 28 70 44L64 80Q62 95 50 95Q38 95 36 80z" fill="${MR}"/><path d="M43 40Q50 36 57 40L61 78Q61 93 50 93Q39 93 39 78z" fill="${PE}"/>
        <path d="M44 80Q50 76 56 80Q55 86 50 86Q45 86 44 80z" fill="#e59a8c"/><path d="M44 89Q50 93 56 89" ${L(MR2, 1.5)}/>
        <path d="M25 56Q21 20 50 18Q79 20 75 56Q50 65 25 56z" fill="${CO}"/><path d="M36 48V30M45 50V26M55 50V26M64 48V30" ${L('#f06a52', 2.2)}/>
        <path d="M24 49Q50 59 76 49L75.5 58Q50 68 24.5 58z" fill="${CO2}"/><circle cx="50" cy="14" r="8.5" fill="${PE}"/><path d="M42.2 17A8.5 8.5 0 0 0 57.8 17A11 11 0 0 1 42.2 17z" fill="#e2d6c2"/>`,
      patatas: esc(pared + `<rect y="76" width="100" height="24" fill="${PJ}"/><ellipse cx="52" cy="88" rx="30" ry="5" fill="${PJ2}"/>`) +
        `<g transform="rotate(-9 50 52)"><path d="M29 22l4.2-6l5.2 5l5.2-6l5.2 6l5.2-6l5.2 6l5.2-5l5.6 6L75 88H25z" fill="${CO}"/><path d="M29 22H70L70.7 31H28.4z" fill="${CO2}"/>
        <path d="M34 36L31.5 82" ${L('#f06a52', 2.5)}/><ellipse cx="51" cy="59" rx="15" ry="13" fill="${CE}"/><ellipse cx="51" cy="59" rx="9" ry="5.5" fill="#fff1bd" transform="rotate(-20 51 59)"/></g>` +
        patata(13, 42, -25) + patata(87, 34, 30) + patata(86, 68, -15) + patata(12, 72, 20) + patata(64, 9, 10) +
        `<circle cx="24" cy="24" r="1.6" fill="${CE}"/><circle cx="80" cy="50" r="1.4" fill="${CE}"/><circle cx="20" cy="56" r="1.3" fill="${CE}"/>`,
      chapuzon: esc(`<rect width="100" height="100" fill="${CI}"/><circle cx="84" cy="15" r="9" fill="#fff6cf"/><path d="M0 50Q28 36 56 46T100 40V100H0z" fill="${VD}"/><path d="M0 60Q40 50 100 58V100H0z" fill="${VD2}"/>
        <rect y="64" width="100" height="36" fill="#d9ccb4"/><rect y="70" width="100" height="30" fill="${AG}"/>`) +
        `<path d="M20 80Q10 56 24 40Q27 56 35 62Q32 40 44 26Q46 46 50 56Q55 42 64 28Q70 46 65 62Q73 54 79 42Q88 58 80 80z" fill="#eafcfb"/>
        <ellipse cx="51" cy="79" rx="15" ry="9" fill="${PE}"/><path d="M39 80L32 38L40.5 36L50 80z" fill="${PE}"/><path d="M32 38L30 28.500Q34.5 25 39 27.500L40.5 36z" fill="${PZ}"/><path d="M38 76L36.5 66Q42 61 46.5 67L49 78z" fill="${MR}"/>
        <path d="M52 80L63.5 40L71 43L63 80z" fill="${PE}"/><path d="M63.5 40L67.5 31Q72.5 31 75 35.500L71 43z" fill="${PZ}"/><circle cx="62" cy="62" r="2.8" fill="${MR}"/><path d="M46 70Q49 55 55.5 60Q55 67 52 73z" fill="${PE}"/>
        <circle cx="14" cy="34" r="3.2" fill="#eafcfb"/><circle cx="88" cy="34" r="2.6" fill="#eafcfb"/><circle cx="53" cy="13" r="2.8" fill="#eafcfb"/><circle cx="28" cy="22" r="2" fill="#eafcfb"/><circle cx="75" cy="24" r="2.2" fill="#eafcfb"/>` +
        esc(`<path d="M0 80Q12 74 24 80T48 80T72 80T100 80V100H0z" fill="${AG2}"/><path d="M10 90h14M60 92h18" ${L('#8fe0e0', 1.6)}/>`),
      barco: esc(`<rect width="100" height="100" fill="${CI}"/><path d="M0 44Q30 34 70 42V70H0z" fill="${VD}"/><rect x="62" y="14" width="38" height="66" fill="#d9ccb4"/><path d="M62 14h38v6H62z" fill="#c4b59a"/>
        <path d="M70 80V48Q82 32 94 48V80z" fill="#33414f"/><rect y="68" width="100" height="32" fill="${AG}"/>`) +
        `<path d="M76 43V80M82 38.5V80M88 43V80M70 56H94" ${L('#1f262e', 2.4)}/>
        <path d="M31 46V14" ${L(CU, 2.2)}/><path d="M32.5 15L52 27L32.5 37z" fill="${PE}"/><path d="M32.5 22L42 27L32.5 31z" fill="${CO}"/>
        <path d="M20 44H38V62H52Q63 62 63 73V82H20z" fill="#5fa055"/><rect x="20" y="44" width="18" height="5.5" fill="#8fce80"/><path d="M20 76H63V82H20z" fill="#3f7a3e"/><path d="M24 54V70" ${L('#8fce80', 2)}/>` +
        esc(`<path d="M0 82Q12 76 24 82T48 82T72 82T100 82V100H0z" fill="${AG2}"/><path d="M4 76h10M0 72h7" ${L('#dff7f6', 1.6)}/><path d="M12 92h16M58 94h20" ${L('#8fe0e0', 1.6)}/>`),
      cuco: esc(casa + `<rect y="88" width="100" height="12" fill="#7a4a2e"/><rect y="88" width="100" height="3" fill="#935c3a"/>`) +
        `<g transform="translate(-8 0)"><path d="M42 78V91M60 78V87" ${L(PZ, 1.6)}/><ellipse cx="42" cy="92" rx="3" ry="5" fill="#7a4a2e"/><ellipse cx="60" cy="88" rx="3" ry="5" fill="#7a4a2e"/>
        <rect x="28" y="38" width="46" height="42" rx="2" fill="#b9794a"/><path d="M28 38h46v6H28z" fill="#9c6038"/>
        <path d="M20 40L51 12L63 23Q59 28 64 30Q63 35 69 34Q69 39 76 38L82 40z" fill="#7a4a2e"/>
        <circle cx="51" cy="64" r="10.5" fill="${PA}"/><path d="M51 64V57M51 64h5" ${L(PZ, 1.8)}/><rect x="45" y="44" width="12" height="9" rx="1" fill="${PZ}"/><path d="M57 48.5H72" ${L(PZ, 2)}/>` +
        cuco(80, 48, true) + pluma(70, 30, -30) + pluma(90, 28, 40) + '</g>' + pluma(52, 66, 160) +
        cabra('translate(88 92) scale(-.8 .8) rotate(-24)', pluma(22, 4, 200)),
      piano: esc(casa + `<rect y="86" width="100" height="14" fill="#7a4a2e"/>`) +
        `<path d="M13 71V93M63 71V93" ${L('#4f2c1c', 4)}/><rect x="8" y="28" width="60" height="6" rx="2" fill="#4f2c1c"/><rect x="10" y="33" width="56" height="53" fill="#6b3f2a"/>
        <rect x="27" y="38" width="22" height="15" rx="1" fill="${PA}"/><path d="M31 43h14M31 47h14" ${L(GR, 1.2)}/><rect x="6" y="58" width="64" height="5" fill="#4f2c1c"/><rect x="8" y="62" width="60" height="9" fill="${PA}"/>
        <path d="M12 62h3.2v5.5H12zM18 62h3.2v5.5H18zM28 62h3.2v5.5H28zM34 62h3.2v5.5H34zM40 62h3.2v5.5H40zM50 62h3.2v5.5H50zM56 62h3.2v5.5H56z" fill="${PZ}"/>` +
        cuco(40, 20.5, false) + solfa(58, 16, PZ) + solfa(72, 26, CO) + solfa(20, 16, PZ) + cabra('translate(93 62) scale(-.8 .8)'),
      tarta: esc(`<rect width="100" height="100" fill="${CI}"/>` + band(4, [CO, AG, CE, VD, CO, AG, CE]) + `<rect y="82" width="100" height="18" fill="${CO}"/><path d="M0 82h100v3.5H0z" fill="${CO2}"/>
        <path d="M6 90h8v8H6zM26 90h8v8h-8zM46 90h8v8h-8z" fill="#f06a52"/>`) +
        cabra('translate(38 46) scale(1.22)', `<circle cx="21" cy="11" r="5.6" fill="#fff"/><circle cx="14" cy="13.5" r="5.6" fill="#fff"/><circle cx="20" cy="18.5" r="5" fill="#fff"/><circle cx="13" cy="21" r="4.4" fill="#fff"/>
          <circle cx="17" cy="26" r="3.4" fill="#fff"/><path d="M9.5 17Q14 21 12 25.5" ${L('#e6dccb', 1.2)}/><circle cx="26" cy="-5" r="2.6" fill="#fff"/>`) +
        `<ellipse cx="80" cy="90" rx="18" ry="4.2" fill="${PA}"/><path d="M64 78L94 72V84L64 90z" fill="#f2c79d"/><path d="M64 84L94 78" ${L(CO, 2)}/><path d="M64 78L94 72L88 66L61 73.500z" fill="#fff"/>
        <circle cx="78" cy="67" r="4.2" fill="${CO}"/><path d="M78 63Q79 58 83 57" ${L(VD2, 1.2)}/>`,
      bailar: esc(`<rect width="100" height="100" fill="#2f3b73"/><circle cx="12" cy="40" r=".9" fill="#fff"/><circle cx="88" cy="46" r=".9" fill="#fff"/><circle cx="76" cy="32" r=".7" fill="#fff"/><circle cx="24" cy="54" r=".7" fill="#fff"/>
        <path d="M0 80Q50 72 100 80V100H0z" fill="#e0b15a"/><ellipse cx="48" cy="93" rx="22" ry="3.6" fill="#c8963f"/>` + band(5, [CO, AG, CE, VD, CO, AG, CE]) +
        `<circle cx="14" cy="26" r="5" fill="${LU}" opacity=".25"/><circle cx="14" cy="26" r="2" fill="${LU}"/><circle cx="86" cy="27" r="5" fill="${LU}" opacity=".25"/><circle cx="86" cy="27" r="2" fill="${LU}"/>`) +
        `<path d="M36 68Q26 64 27 54Q33 58 39 62z" fill="${PE}"/><path d="M40 70L36 89h5.5L47 72z" fill="${PE}"/><path d="M35.6 89h6v4h-6.6z" fill="${PZ}"/><path d="M52 72L57 88l5.4-1.4L58 70z" fill="${PE}"/><path d="M57 88l5.4-1.4 1 4-5.6 1.400z" fill="${PZ}"/>
        <ellipse cx="48" cy="58" rx="13" ry="19" transform="rotate(14 48 58)" fill="${PE}"/><circle cx="43" cy="63" r="3.2" fill="${MR}"/><circle cx="50" cy="71" r="2.4" fill="${MR}"/><circle cx="41" cy="53" r="2.2" fill="${MR}"/>
        <path d="M55 52L73 45l1.6 4.600L58 58z" fill="${PE}"/><path d="M73 45l4-1.4 1.6 4.6-4 1.400z" fill="${PZ}"/>` + cabra('translate(53 30) rotate(-16) scale(.6)') +
        `<path d="M49 47L33 34l-3 3.600L45 52z" fill="${PE}"/><path d="M33 34l-3.4-2.8-3 3.6 3.4 2.800z" fill="${PZ}"/>` + solfa(80, 68, CE) + solfa(16, 72, CE),
      'lista-secreta': esc(`<rect width="100" height="100" fill="${PU}"/><path d="M0 0H100V20L0 44z" fill="#2f5596"/><path d="M50 0V100" ${L('#2f5596', 1.5)}/><circle cx="91" cy="60" r="3.5" fill="${CE}"/>`) +
        `<g transform="rotate(5 50 50)"><path d="M24 12H76V84L69 90L62 83L55 90L47 82L40 89L33 83L24 88z" fill="${PA}"/>
        <path d="M32 30H68M32 40H68M32 50H68M32 60H68M32 70H52" ${L('#8d8a92', 2.6)}/><path d="M30 31L70 28M30 41L70 38.500M30 50L70 48.500M30 61.500L70 58M30 71L54 68.5" ${L(CO, 2.2)}/>
        <path d="M60 68Q57 76 62 79Q65 73 64 67z" fill="${MR}"/><path d="M67 67Q66 73 68 79Q73 76 71 68z" fill="${MR}"/>
        <circle cx="50" cy="18" r="3.4" fill="${CO}"/><circle cx="49" cy="17" r="1.1" fill="#ff9a86"/></g>`,
      amanecer: esc(`<rect width="100" height="100" fill="#6f66b8"/><rect y="24" width="100" height="76" fill="#c77aa6"/><rect y="42" width="100" height="58" fill="#f39a6b"/><rect y="58" width="100" height="42" fill="#fbc56d"/>
        <circle cx="60" cy="74" r="31" fill="#ffe08a" opacity=".5"/><circle cx="60" cy="74" r="20" fill="#fff3c4"/><circle cx="14" cy="9" r=".9" fill="#fff"/><circle cx="36" cy="15" r=".7" fill="#fff"/><circle cx="84" cy="8" r=".8" fill="#fff"/>`) +
        `<path d="M0 100V88L50 68L100 88V100z" fill="#6a2418"/><path d="M0 88L50 68L100 88" ${L('#e07a4d', 1.6)}/>
        <path d="M66 73V28M54 38H78" ${L('#2a1712', 1.8)}/><path d="M78 38l-6-3.500v7z" fill="#2a1712"/><path d="M60 28Q60 20 66 20Q65 15 69.5 14Q70 18 74 19Q71 22 72 28z" fill="#2a1712"/>
        <g transform="translate(-12 -34.5) scale(1.45)"><ellipse cx="30" cy="62" rx="11" ry="6.5" fill="#4a1c12"/><path d="M22 64V79M26 66V77.500M34 66V74.500M38 64V73" ${L('#4a1c12', 2.2)}/><path d="M37 60L43 48L50 50.500L47 55L41 65z" fill="#4a1c12"/>
        <path d="M43.5 49Q41 41 34 43" ${L('#4a1c12', 2)}/><path d="M19.5 60l-4-4" ${L('#4a1c12', 2)}/><path d="M21 57Q30 53.5 39 57" ${L('#ffb37a', 1)}/><path d="M46 55.500l-.500 4" ${L('#4a1c12', 1.4)}/><circle cx="41.5" cy="64.5" r="1.5" fill="${CE}"/></g>`,
    },
    comisaria: {
      'primer-expediente': esc(despacho(true)) + `<g transform="rotate(-6 50 64)"><path d="M20 38H42L46 44H20z" fill="${CA2}"/><rect x="18" y="43" width="64" height="46" rx="2" fill="${CA}"/><rect x="18" y="43" width="64" height="4" fill="#e6c684"/>
        <rect x="36" y="53" width="28" height="24" rx="2" fill="${PA}"/><path d="M46 62l5-3.500v13M46 72h10" ${L(SE, 2.6)}/><path d="M71 38v12a3 3 0 0 1-6 0V40" ${L('#cfd6d6', 1.6)}/></g>`,
      pillado: esc(despacho(false) + `<rect x="14" y="48" width="58" height="44" rx="2" fill="${PA}" transform="rotate(-5 44 70)"/>`) +
        `<path d="M60 64L84 88" ${L(SE, 8)}/><path d="M57 61L63 67" ${L('#cfd6d6', 6)}/><circle cx="42" cy="46" r="25" fill="#d6f3ee"/><circle cx="42" cy="46" r="25" ${L(PA, 5)}/>
        <path d="M32 57Q27 44 35 36Q44 29 51 37Q57 45 52 57M37 59Q33 47 39 41Q44 38 47 43Q50 49 47 59M42 59Q39 50 42 47Q45 49 43 59" ${L('#17605c', 2)}/><path d="M26 36Q30 28 37 25" ${L('#fff', 2)}/>
        <path d="M82 8l2.6 7.4 7.4 2.6-7.4 2.6-2.6 7.4-2.6-7.4-7.4-2.6 7.4-2.600z" fill="#ffd166"/>`,
      rellena: esc(despacho(false)) + `<g transform="rotate(-5 44 56)"><rect x="16" y="20" width="54" height="72" rx="2" fill="${PA}"/><path d="M24 32H50M24 44H36M24 56H62M24 68H40M24 80H56" ${L(GR, 2.4)}/>
        <rect x="40" y="39.5" width="22" height="9" rx="1.5" fill="#bfeee6"/><path d="M43 46q2-5 4 0t4 0t4 0" ${L('#17605c', 1.6)}/><path d="M45 70H62" ${L(GR, 1)} stroke-dasharray="2 2"/></g>
        <g transform="translate(-6 -12) rotate(35 70 50)"><rect x="66" y="6" width="8" height="40" rx="3" fill="${TN}"/><rect x="66" y="12" width="8" height="3" fill="#ffd166"/><path d="M66 46h8l-4 12z" fill="#ffd166"/><path d="M70 50v6" ${L(TN, .8)}/></g>`,
      'sin-abogado': esc(`<rect width="100" height="100" fill="${NO}"/><rect y="88" width="100" height="12" fill="${ME}"/><path d="M30 88H70L84 100H16z" fill="${LU}" opacity=".18"/>`) +
        `<rect x="24" y="8" width="52" height="82" rx="2" fill="#5a4332"/><rect x="31" y="15" width="38" height="38" rx="1.5" fill="${LU}"/>
        <path d="M38 53Q38 40 50 40Q62 40 62 53z" fill="#8a7350"/><circle cx="50" cy="32" r="7" fill="#8a7350"/><path d="M42 27Q50 17 58 27L62 28.500H38z" fill="#8a7350"/><rect x="57" y="44" width="11" height="9" rx="1" fill="#6f5b3e"/>
        <rect x="31" y="60" width="38" height="24" rx="1.5" fill="#4c382a"/><circle cx="70" cy="57" r="2.6" fill="#ffd166"/><rect x="37" y="65" width="26" height="13" rx="2" fill="${SE}"/><path d="M44 71.500h12" ${L(PA, 2.6)}/>`,
      borron: esc(despacho(true)) + `<g transform="rotate(4 46 62)"><rect x="14" y="30" width="58" height="62" rx="2" fill="${PA}"/><path d="M22 40H62M22 86H54" ${L(GR, 2.4)}/></g>
        <path d="M30 66Q20 56 32 50Q34 38 46 44Q58 36 62 50Q74 54 66 66Q72 78 58 78Q50 88 40 78Q26 80 30 66z" fill="${TN}"/><circle cx="23" cy="81" r="3" fill="${TN}"/><circle cx="74" cy="60" r="2.4" fill="${TN}"/><circle cx="17" cy="62" r="1.8" fill="${TN}"/>
        <path d="M38 58Q42 51 49 52" ${L('#4a5480', 2)}/><path d="M65 36Q60 40 60 50" ${L(TN, 4)}/>
        <g transform="rotate(-70 80 40)"><rect x="72" y="30" width="16" height="20" rx="3" fill="#33415f"/><rect x="76" y="24" width="8" height="7" fill="#33415f"/><rect x="74" y="36" width="12" height="8" fill="${PA}"/></g>`,
      punteria: esc(`<rect width="100" height="100" fill="${NO}"/>${[56, 50, 44, 38].map(r => `<circle cx="40" cy="54" r="${r}" fill="${LU}" opacity=".045"/>`).join('')}<rect y="92" width="100" height="8" fill="${ME}"/>
        <path d="M79 43l4 5M74 41l-5 3M80 39l6-1" ${L('#3d6b6a', 1.2)}/>`) +
        `<circle cx="40" cy="54" r="32" fill="${TN}"/><circle cx="40" cy="54" r="28" fill="${PA}"/><circle cx="40" cy="54" r="20" fill="${SE}"/><circle cx="40" cy="54" r="12" fill="${PA}"/><circle cx="40" cy="54" r="5" fill="${LA}"/>
        <g transform="translate(-6 12)"><path d="M82 29L91 16" ${L('#cfd6d6', 2.4)}/><path d="M90 18L96 2L101 13z" fill="${LA}"/><path d="M90 18L85 8L96 2z" fill="#1f9d92"/></g>`,
      sobresaliente: esc(despacho(false)) + `<path d="M36 58L26 96L38 88L46 98L52 62z" fill="${SE}"/><path d="M64 58L74 96L62 88L54 98L48 62z" fill="#c24a40"/>` + festones +
        `<circle cx="50" cy="42" r="25" fill="${CE}"/><circle cx="50" cy="42" r="19.5" fill="#ffd166"/><path d="M50 28l4.3 8.8 9.7 1.4-7 6.8 1.650 9.700L50 50.100l-8.650 4.6 1.650-9.7-7-6.8 9.7-1.400z" fill="${PA}"/>`,
      'caso-cerrado': esc(despacho(true)) + `<g transform="rotate(5 50 64)"><path d="M18 36H42L46 42H18z" fill="${CA2}"/><rect x="16" y="41" width="68" height="50" rx="2" fill="${CA}"/><rect x="16" y="41" width="68" height="4" fill="#e6c684"/>
        <path d="M16 76H84" ${L(SE, 2.4)}/><path d="M50 76Q42 84 38 82M50 76Q58 86 62 83" ${L(SE, 2)}/><circle cx="50" cy="76" r="5" fill="${SE}"/><circle cx="48.5" cy="74.5" r="1.4" fill="#c8635a"/>
        <g transform="rotate(-10 50 58)"><rect x="26" y="50" width="48" height="16" rx="2.5" ${L(SE, 2.2)}/><text x="50" y="62" text-anchor="middle" font-family="ui-rounded, Arial Rounded MT Bold, sans-serif" font-weight="800" font-size="9.5" fill="${SE}">CERRADO</text></g></g>`,
    },
  };

  global.GuinoCromosLista = {
    terrible: [
      { id: 'gorro', nombre: 'El gorro de la abuela', pista: 'Que la abuela te vea así', texto: 'La abuela Paca te ha visto con su gorro de lana tapándote la cara. No sabe si reñirte o reírse.' },
      { id: 'patatas', nombre: 'Catadora de patatas', pista: 'Prueba todas las bolsas', texto: 'Has probado todas las bolsas de patatas del patio. Una a una. Para saber cuál es la buena.' },
      { id: 'chapuzon', nombre: '¡Chapuzón!', pista: 'El agua del huerto llama', texto: 'Al agua de cabeza. La alberca del huerto no se había movido tanto en años.' },
      { id: 'barco', nombre: 'Barco a la reja', pista: 'Algo flota por la acequia', texto: 'Una bota de la abuela, convertida en barco, ha navegado la acequia entera hasta la reja.' },
      { id: 'cuco', nombre: 'Cuco a bocados', pista: 'Algo canta en el aparador', texto: 'El cuco salió a cantar la hora y se encontró con una cabra. Ahora canta un poco menos.' },
      { id: 'piano', nombre: 'Dúo con el cuco', pista: 'Toca, y alguien contesta', texto: 'Tú tocabas el piano y el cuco te contestaba. Lo más bonito que se ha oído en esa casa.' },
      { id: 'tarta', nombre: 'Barba de merengue', pista: 'Algo dulce en la fiesta', texto: 'Un trozo de tarta de la fiesta, para ti sola. La barba de merengue te queda muy bien.' },
      { id: 'bailar', nombre: 'Reina de la era', pista: 'La fiesta tiene música', texto: 'Has bailado en la fiesta de la era. Los invitados aún hablan de esos pasos.' },
      { id: 'lista-secreta', nombre: 'La lista secreta', pista: 'Hasta la última tachadura', oro: true, texto: 'Todas las fechorías de la lista secreta, tachadas. Ni una se ha librado.' },
      { id: 'amanecer', nombre: 'Hasta el amanecer', pista: 'Lo más alto, de noche', oro: true, texto: 'Arriba del todo, junto a la veleta, aguantando la noche entera hasta que salió el sol.' },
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
      { id: 'primer-expediente', nombre: 'Primer expediente', pista: 'Acertad el primer informe', texto: 'El primer informe, bien hecho y firmado. La jueza empieza a fiarse de vosotros.' },
      { id: 'pillado', nombre: '¡Le pillé!', pista: 'Lo que no puede negar', texto: 'Le habéis enseñado justo lo que no podía negar. Se le ha quedado una cara…' },
      { id: 'rellena', nombre: 'Os lo rellena ella', pista: 'Pedid y pedid pistas', texto: 'Tanta pista pedisteis por el mismo hueco que la inspectora acabó rellenándolo ella.' },
      { id: 'sin-abogado', nombre: 'Sin abogado', pista: 'Tres veces de más', texto: 'Tantas veces le preguntasteis que pidió un abogado y se cerró en banda.' },
      { id: 'borron', nombre: 'Borrón y cuenta nueva', pista: 'Empezar otra vez, de cero', texto: 'Lo habéis tirado todo y empezado de nuevo. A veces es lo más valiente.' },
      { id: 'punteria', nombre: 'Puntería al revés', pista: 'La votación también engaña', texto: 'La votación secreta os la ha jugado: nadie señaló a quien era. Para la próxima.' },
      { id: 'sobresaliente', nombre: 'Sobresaliente', pista: 'Pocas pistas, ningún fallo', oro: true, texto: 'Caso resuelto con nota: pocas pistas y ni un fallo al final. La jueza ha sonreído.' },
      { id: 'caso-cerrado', nombre: 'Caso cerrado', pista: 'Llegad al final del caso', oro: true, texto: 'Expediente cerrado. El caso entero, de la primera hoja a la última.' },
    ],
  };
  for (const j in EST) for (const c of global.GuinoCromosLista[j]) c.dibujo = EST[j][c.id] || '';
})(typeof window !== 'undefined' ? window : globalThis);
