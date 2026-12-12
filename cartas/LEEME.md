# Cartas de Guiño

De vez en cuando aparece un sobre en el menú de Guiño. Al tocarlo se abre una carta (una nota, un dibujo o una foto) y
queda guardada en el cajón (Ajustes → Cartas) para releerla. Salen de `cartas.json`, en esta carpeta. Sin servidor ni cuentas.

## Añadir una carta, en tres pasos

1. **Si lleva dibujo o foto,** déjalo en esta carpeta (`cartas/`), en JPG, PNG o SVG, de menos de 1 MB (una foto del móvil
   reducida a 1600 px de lado vale).
2. **Copia en `cartas.json` la carta de ejemplo** y cambia: `id` (un nombre corto que no se repita, sin espacios),
   `desde` (el primer día que puede salir, `AAAA-MM-DD`), `titulo`, `texto` (con `\n` para saltar de línea), `imagen`
   (`cartas/tu-archivo.jpg`, o quita la línea) y `firma`. Déjale `"borrador": true` y abre Guiño con `?borradores` en la
   dirección para ver cómo queda; cuando te guste, quita esa línea.
3. **Pídele a la mesa que monte y publique Guiño.** Desde ese día, en cuanto se encienda, saldrá el sobre.

Reglas: sale como mucho una carta nueva al día (la más antigua sin leer), y nunca antes de su `desde`. Si una carta ya se ha
publicado, no le cambies el `id` (la tablet lo usa para saber que ya la ha leído). La carta de ejemplo es un borrador: no la
ve nadie sin `?borradores`.
