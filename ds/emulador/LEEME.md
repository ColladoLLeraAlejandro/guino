# El emulador de la estantería DS

Lo que hay en esta carpeta no es nuestro: es **EmulatorJS 4.2.3** con el núcleo **melonDS** (compilado a WebAssembly por
EmulatorJS), traídos de npm con versión fija por `traer.sh`. No se toca a mano: para cambiar de versión, se cambia
`VERSION` en `traer.sh` y se vuelve a pasar.

| Pieza | De dónde | Licencia | Código fuente |
|---|---|---|---|
| EmulatorJS 4.2.3 (`loader.js`, `emulator.min.js`, `emulator.min.css`, `localization/`, `compression/`) | npm `@emulatorjs/emulatorjs@4.2.3` | GPL-3.0 (`LICENSE`) | https://github.com/EmulatorJS/EmulatorJS (etiqueta v4.2.3) |
| Núcleo melonDS (`cores/melonds-wasm.data`, un 7z con el .js, el .wasm y su `license.txt`) | npm `@emulatorjs/core-melonds@4.2.3` | GPL-3.0 | https://github.com/EmulatorJS/melonDS, compilado con https://github.com/EmulatorJS/build |

- `emulator.min.js` es la unión, sin cambios, de los archivos de `data/src/` en el orden de `loader.js` (sin `socket.io`,
  que es para jugar en red y no se usa). Se puede comprobar con `traer.sh` y `git diff`.
- Huellas de los paquetes (12-12-2026): `emulatorjs-4.2.3.tgz` 8033a18a…b589639, `core-melonds-4.2.3.tgz` 6cbd17e0…ee08d0045.
- **Sin BIOS ni firmware de Nintendo.** melonDS arranca el juego directamente con su BIOS libre (FreeBIOS) y se inventa el
  firmware. No hay ni hace falta ningún archivo de Nintendo.
- **Sin juegos.** Aquí no hay ninguna ROM. Los juegos los elige cada uno en su aparato y se quedan allí (ver `../biblio.js`).
- Solo va la versión para WebGL2 y sin hilos: los hilos piden cabeceras que GitHub Pages no deja poner. Si una tablet no
  tuviera WebGL2, faltaría `melonds-legacy-wasm.data` (no se ha traído).
