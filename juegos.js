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
//   yaLoTiene: true si es un juego que ella ya tenía antes de la consola. No llega envuelto ni trae Lazo: está abierto desde el primer día.
//
// Un juego con url que la tablet no ha visto nunca llega envuelto: la consola enciende con Lazo y se desenvuelve al tocarlo.
// Si se prefiere que lleguen ya abiertos, con la portada a la vista: llegaEnvuelto: false.
// Las portadas se rehacen con portadas/hacer/todas.sh (2560 px de lado; lo importante, en el centro).
// Para añadir una al turno: sacarla con su guion de portadas/hacer y añadirla a `turno` aquí. Nada más.
(function (global) {
  global.GuinoJuegos = {
    para: 'Andrea',            // a quién saluda el menú; vacío, saluda sin nombre
    llegaEnvuelto: true,
    juegos: [
      // Marea Mansa va la primera: es su isla y ya juega en ella. Su dirección, tal cual, para que la partida siga donde está.
      { id: 'marea-mansa', nombre: 'Marea Mansa', url: 'https://isla-umber.vercel.app', portada: 'portadas/marea-mansa.jpg', luz: '120,214,232', yaLoTiene: true,
        deCasa: 'isla', turno: [
          { id: 'vecinos', portada: 'portadas/marea-mansa-vecinos.jpg' },
          { id: 'noche', portada: 'portadas/marea-mansa-noche.jpg', cuando: 'noche' },
        ] },
      { id: 'terrible', nombre: 'Terrible', url: 'https://terrible-consola.vercel.app', portada: 'portadas/terrible.jpg', luz: '255,212,120', deCasa: 'terrible', turno: [], vuelta: true,
        dentro: 'terrible/index.html' },
      { id: 'friolera', nombre: 'Friolera', url: 'https://friolera.vercel.app/monte.html', portada: 'portadas/friolera.jpg', luz: '150,176,255', vuelta: true,
        dentro: 'friolera/monte.html',
        deCasa: 'puntillas', turno: [
          { id: 'pillada', portada: 'portadas/friolera-pillada.jpg', cuando: 'noche' },
          { id: 'nieve', portada: 'portadas/friolera-nieve.jpg' },
          { id: 'tiritando', portada: 'portadas/friolera-tiritando.jpg', cuando: 'frio' },
        ] },
      // Comisaría: el caso para dos (Andrea y Alejandro), con su portada «Flexo». Va siempre dentro de Guiño: montar.sh lo
      // compila (npm run construir:dos) en comisaria/; en Guiño sola, ahí hay una página de relleno que solo sabe volver.
      { id: 'comisaria', nombre: 'Comisaría', url: 'comisaria/dos.html', portada: 'portadas/comisaria.jpg', luz: '255,207,138', vuelta: true,
        dentro: 'comisaria/dos.html', ojo: 'comisaria.ojo', deCasa: 'flexo', turno: [] },
      { id: 'por-abrir-1' },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
