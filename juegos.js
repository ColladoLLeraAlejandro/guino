// Guiño: los juegos de la estantería, de izquierda a derecha.
//
// Añadir un juego es añadir una ficha aquí y su portada en portadas/ (cuadrada, lo importante en el centro).
//   id:       su nombre corto, sin espacios. La tablet recuerda con él si ya lo ha desenvuelto.
//   nombre:   lo que se lee debajo.
//   url:      adónde lleva. Sin url, el sitio sale envuelto y dormido: un juego «por abrir», sin nombre.
//   portada:  la imagen de casa: la que sale casi siempre, para reconocer el juego de un vistazo.
//   deCasa:   cómo se llama la de casa en la dirección (?portada=puntillas). Sin él, 'casa'.
//   turno:    las otras portadas, que se turnan con la de casa (la regla está en turno.js). Cada una: id (su nombre en la
//             dirección, sin repetir entre juegos), portada (la imagen) y, si lo tiene, cuando: 'noche' o 'frio'.
//             Un juego sin turno lleva siempre la de casa.
//   luz:      el color (rojo, verde, azul) con que se tiñe el fondo cuando está elegido.
//   dentro:   dónde está dentro de la dirección de Guiño, cuando montar.sh lo ha montado ahí (dentro.js dice cuáles). Entonces
//             se abre en la misma página de Guiño, sin cambiar de dirección: sin barra del navegador y en pantalla completa.
//             Si no está montado (Guiño sola), se abre `url` como siempre.
//   vuelta:   true si el juego sabe volver: se abre con «#guino=<la dirección de Guiño>» al final y entonces enseña
//             «Volver a Guiño» en su pausa (lo hacen Terrible y Friolera). Sin él, se abre la dirección tal cual.
//
//   ojo:      la clave (en la memoria de la tablet, la misma dirección que Guiño) donde el juego deja una línea corta de
//             dónde os quedasteis, p. ej. «Expediente abierto · capítulo 2 de 4». Guiño la lee al enseñar el menú y la pone
//             debajo del nombre. El juego la escribe (texto, o { texto }); si no hay nada, no sale nada.
//
//   llega:    'AAAA-MM-DD': hasta ese día sale como caja cerrada (sin portada ni nombre) con la fecha y lo que falta debajo
//             («Llega el 6 de enero · faltan 25 días»). Ese día, si tiene url, aparece envuelto y con Lazo, como cualquier juego
//             nuevo. Sin url, la caja se queda cerrada. La regla, en nucleo/llegadas.js.
//
//   llave:    'palabra': un regalo cerrado con llave. Sin ella sale como la caja cerrada de `llega` (sin url, portada, nombre, turno
//             ni luz), con «Un regalo» y «se abre más adelante» debajo, y nadie la anuncia. Se abre entrando una vez en Guiño con
//             ?llave=palabra (sin mayúsculas ni tildes); el aparato la guarda (guino.llaves) y desde entonces el juego llega como
//             cualquier juego nuevo, con Lazo. «Empezar de cero» no la borra. Con `llega` también, vale cualquiera de las dos.
//             La regla, en nucleo/llaves.js.
//
//   envuelto: true: sale envuelto en su papel, con moño y sin nombre, hasta que se toca (aunque llegaEnvuelto sea false para los demás).
//             Desenvuelto, se queda abierto. Si lleva llave, o la llevó, quien lo abrió con ella no lo ve envuelto otra vez.
//
//   yaLoTiene: true si es un juego que ella ya tenía antes de la consola. No llega envuelto ni trae Lazo: está abierto desde el primer día.
//
//   oculto:   true para guardar una ficha sin que se vea: no sale en el menú, ni en el álbum, ni la anuncia nadie. Para sacarla,
//             se borra `oculto: true` de su ficha y se vuelve a montar y publicar. Para mirar las ocultas sin tocar nada, abrir
//             Guiño con ?ocultos en la dirección (no deja huella). Todas las fichas, ocultas o no, están en GuinoJuegos.todos.
//
// Un juego con url que la tablet no ha visto nunca llega envuelto: la consola enciende con Lazo y se desenvuelve al tocarlo.
// Si se prefiere que lleguen ya abiertos, con la portada a la vista: llegaEnvuelto: false. (Así está desde el estreno: Lazo
// sale igual la primera vez, a pantalla completa, y luego el juego ya está a la vista; un solo envoltorio, no dos.)
// Para envolver solo uno: `envuelto: true` en su ficha.
//
// extras:   lo que Guiño tiene además de los juegos. Desde el estreno 3 se ven el álbum y Buenas noches; lo demás, escondido.
//           false lo esconde del todo (ni botón, ni tecla, ni mando, ni aviso, ni fila,
//           ni dirección que lo abra); lo guardado sigue ahí y se sigue guardando. Para volver a enseñar uno: ponerlo a true,
//           montar y publicar. Para mirarlos todos sin tocar nada, abrir Guiño con ?extras en la dirección (no deja huella).
//   album:      el álbum de cromos (botón «Álbum», flecha abajo o C, cruceta abajo), la fiesta de cromos nuevos y el aviso al jugar.
//               Los cromos se guardan igual aunque esté escondido.
//   noches:     Buenas noches: la luna del menú (de 20 a 6 h), flecha arriba o N, cruceta arriba y ?noches.
//   cartas:     el sobre del menú y la fila «Cartas» de Ajustes.
//   copia:      la fila «Copia de seguridad» de Ajustes y los enlaces #copia=.
//   filaSinRed: la fila «Sin conexión» de Ajustes. Guiño funciona sin wifi igual: solo se esconde la fila.
//   alEncender: la fila «Al encender» de Ajustes. Lo que ya estuviera elegido se sigue respetando.
// GuinoJuegos.hay('album') dice si se ve.
// Las portadas se rehacen con portadas/hacer/todas.sh (2560 px de lado; lo importante, en el centro).
// Para añadir una al turno: sacarla con su guion de portadas/hacer y añadirla a `turno` aquí. Nada más.
(function (global) {
  global.GuinoJuegos = {
    llegaEnvuelto: false,
    extras: { album: true, noches: true, cartas: false, copia: false, filaSinRed: false, alEncender: false },
    todos: [
      // Marea Mansa va la primera: es su isla y ya juega en ella. Su partida vive en su nube (isla-umber.vercel.app): dentro
      // o fuera, es la misma. Montada (montar.sh, MAREA_MANSA=dentro) va en marea-mansa/ y se abre dentro; si no, su dirección.
      { id: 'marea-mansa', nombre: 'Marea Mansa', url: 'https://isla-umber.vercel.app', portada: 'portadas/marea-mansa.jpg', luz: '120,214,232', yaLoTiene: true,
        vuelta: true, dentro: 'marea-mansa/index.html', oculto: true,
        deCasa: 'isla', turno: [
          { id: 'vecinos', portada: 'portadas/marea-mansa-vecinos.jpg' },
          { id: 'noche', portada: 'portadas/marea-mansa-noche.jpg', cuando: 'noche' },
        ] },
      { id: 'terrible', nombre: 'Terrible', url: 'https://terrible-consola.vercel.app', portada: 'portadas/terrible.jpg', luz: '255,212,120', deCasa: 'terrible', turno: [], vuelta: true,
        dentro: 'terrible/index.html' },
      // Comisaría: el caso para dos, con su portada «Flexo». Va siempre dentro de Guiño: montar.sh lo
      // compila (npm run construir:dos) en comisaria/; en Guiño sola, ahí hay una página de relleno que solo sabe volver.
      { id: 'comisaria', nombre: 'Comisaría', url: 'comisaria/dos.html', portada: 'portadas/comisaria.jpg', luz: '255,207,138', vuelta: true,
        dentro: 'comisaria/dos.html', ojo: 'comisaria.ojo', deCasa: 'flexo', turno: [] },
      // El golpe: ocho golpes para dos, juntos o cada uno en su aparato (sala con enlace). Hace falta mando o teclado: el juego lo dice si no los hay.
      // montar.sh lo compila en golpe/ del mismo commit; con la web de siempre se juega junto si las dos salen del mismo código.
      { id: 'golpe', nombre: 'El golpe', url: 'https://colladolleraalejandro.github.io/golpe/', portada: 'portadas/golpe.jpg', luz: '255,206,96', vuelta: true,
        dentro: 'golpe/index.html', deCasa: 'huevo', turno: [] },
      // Friolera: el regalo (la última). Desde el 26-12-2026, sin llave: sale envuelta con su moño, sin nombre, y se desenvuelve al tocarla.
      // (Hasta entonces iba cerrada con `llave: 'abrigate'`. Quien ya la abrió con ella la tiene abierta.)
      // Es la nueva (consola/friolera-entera), hasta el final de su segundo capítulo; va siempre dentro. La antigua sigue en friolera.vercel.app/monte.html.
      // sinCromos: sin página en el álbum, porque los de cromos-lista.js son de la antigua y la nueva aún no da ninguno (propuesta: friolera-entera/informes/guino-1.md).
      { id: 'friolera', nombre: 'Friolera', url: 'friolera/index.html', portada: 'portadas/friolera.jpg', luz: '150,176,255', vuelta: true,
        dentro: 'friolera/index.html', envuelto: true, sinCromos: true,
        deCasa: 'puntillas', turno: [
          { id: 'pillada', portada: 'portadas/friolera-pillada.jpg', cuando: 'noche' },
          { id: 'nieve', portada: 'portadas/friolera-nieve.jpg' },
          { id: 'tiritando', portada: 'portadas/friolera-tiritando.jpg', cuando: 'frio' },
        ] },
      // Ejemplo de lo próximo que llega, oculto. Para usarlo: pon aquí el juego (nombre, url, portada…), la fecha en `llega` y
      // quita `oculto: true`. Hasta ese día sale como caja cerrada con la fecha; ese día llega envuelto, con Lazo.
      { id: 'por-abrir-1', llega: '2027-01-06', oculto: true },
      // La estantería DS: otra estantería (ds/index.html) con los juegos de DS cargados en la tablet. Oculta hasta que haya juegos
      // sacados de cartuchos vuestros: para sacarla, quita `oculto: true`, monta y publica (cómo cargar juegos: informes/ds.md).
      { id: 'ds', nombre: 'DS', url: 'ds/index.html', portada: 'portadas/ds.jpg', luz: '46,196,182', yaLoTiene: true, vuelta: true,
        dentro: 'ds/index.html', deCasa: 'ds', turno: [], oculto: true },
    ],
  };
  // Lo que se ve: todas menos las ocultas (con ?ocultos en la dirección, todas).
  let verOcultas = false; try { verOcultas = new URLSearchParams(global.location.search).has('ocultos'); } catch (e) {}
  global.GuinoJuegos.juegos = global.GuinoJuegos.todos.filter(j => verOcultas || !j.oculto);
  // Los extras que se ven (con ?extras en la dirección, todos).
  let verExtras = false; try { verExtras = new URLSearchParams(global.location.search).has('extras'); } catch (e) {}
  global.GuinoJuegos.hay = id => verExtras || !!global.GuinoJuegos.extras[id];
})(typeof window !== 'undefined' ? window : globalThis);
