#!/bin/zsh
# Guiño DS: trae el emulador (EmulatorJS con el núcleo melonDS) de npm, con versión fija, y lo deja en esta carpeta.
# Solo lo que hace falta para la DS: el cargador, el código de EmulatorJS en un archivo, el español, el descompresor 7z
# y el núcleo melonDS (versión para WebGL2, sin hilos: GitHub Pages no deja poner las cabeceras que piden los hilos).
# Uso: juegos/consola/guino/ds/emulador/traer.sh     (borra y rehace lo de aquí menos este guion y LEEME.md)
set -e
VERSION=4.2.3
AQUI=${0:A:h}
TMP=$(mktemp -d)
trap 'rm -rf $TMP' EXIT
cd $TMP
npm pack @emulatorjs/emulatorjs@$VERSION @emulatorjs/core-melonds@$VERSION --silent >/dev/null
mkdir ejs core
tar xzf emulatorjs-emulatorjs-$VERSION.tgz -C ejs
tar xzf emulatorjs-core-melonds-$VERSION.tgz -C core
D=ejs/package/data
cd $AQUI
rm -rf cores compression localization loader.js emulator.min.js emulator.min.css LICENSE
mkdir -p cores/reports compression localization
cp $TMP/$D/loader.js .
# El código de EmulatorJS, en el orden en que lo carga loader.js (sin socket.io: el juego en red no se usa).
for f in emulator nipplejs shaders storage gamepad GameManager compression; do cat $TMP/$D/src/$f.js; print; done > emulator.min.js
cp $TMP/$D/emulator.css emulator.min.css
cp $TMP/$D/localization/es-ES.json localization/
cp $TMP/$D/compression/extract7z.js compression/
cp $TMP/core/package/melonds-wasm.data cores/
cp $TMP/core/package/reports/melonds.json cores/reports/
cp $TMP/ejs/package/LICENSE LICENSE
print "EmulatorJS $VERSION y núcleo melonDS $VERSION traídos de npm."
shasum -a 256 $TMP/*.tgz
