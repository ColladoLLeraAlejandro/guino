// Guiño: las fechas señaladas.
//
// En estos días la consola enciende con Despierta disfrazada. Se escribe «día-mes», con dos cifras: '24-12'.
//   dia:            un solo día.
//   desde y hasta:  varios días seguidos (pueden cruzar el Año Nuevo).
//   disfraz:        el que se pone. Hoy solo existe 'navidad'. Sin disfraz, ese día enciende como cualquier otro.
//   saludo:         lo que dice el menú ese día delante del nombre («Feliz Navidad, Ana»).
//
// Si dos encajan el mismo día, vale la que va antes.
// Una fecha con el día vacío ('') no cuenta: es un hueco con nombre, a la espera de que se ponga el día.
(function (global) {
  global.GuinoFechas = [
    // Va la primera que encaje: los días sueltos, antes que el tramo de Navidad que los contiene.
    { nombre: 'Año Nuevo', desde: '31-12', hasta: '01-01', disfraz: 'navidad', saludo: 'Feliz Año' },
    { nombre: 'Reyes', dia: '06-01', disfraz: 'navidad', saludo: 'Feliz día de Reyes' },
    { nombre: 'Navidad', desde: '24-12', hasta: '06-01', disfraz: 'navidad', saludo: 'Feliz Navidad' },

    // Huecos: falta el día y, cuando exista, el disfraz.
    { nombre: 'Cumpleaños', dia: '', disfraz: '', saludo: 'Feliz cumpleaños' },
    { nombre: 'Aniversario', dia: '', disfraz: '', saludo: 'Feliz aniversario' },
  ];
})(typeof window !== 'undefined' ? window : globalThis);
