// Guiño: las fechas señaladas.
//
// En estos días la consola enciende con Despierta disfrazada. Se escribe «día-mes», con dos cifras: '24-12'.
//   dia:            un solo día.
//   desde y hasta:  varios días seguidos (pueden cruzar el Año Nuevo).
//   disfraz:        el que se pone. Hoy solo existe 'navidad'. Sin disfraz, ese día enciende como cualquier otro.
//   saludo:         lo que dice el menú ese día delante del nombre («Feliz Navidad, Andrea»).
//
// Una fecha con el día vacío ('') no cuenta: es un hueco con nombre, a la espera de que Alejandro diga el día.
(function (global) {
  global.GuinoFechas = [
    { nombre: 'Navidad', desde: '24-12', hasta: '06-01', disfraz: 'navidad', saludo: 'Feliz Navidad' },

    // Huecos. Alejandro: pon el día y, cuando exista, el disfraz.
    { nombre: 'Cumpleaños de Andrea', dia: '', disfraz: '', saludo: 'Feliz cumpleaños' },
    { nombre: 'Aniversario', dia: '', disfraz: '', saludo: 'Feliz aniversario' },
  ];
})(typeof window !== 'undefined' ? window : globalThis);
