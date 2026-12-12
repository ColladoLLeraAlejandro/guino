(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`guino.vuelta`,t=/(?:^#|&)guino=([^&]*)/;function n(e){try{let t=new URL(e);return t.protocol===`https:`||t.protocol===`http:`?t.href:null}catch{return null}}function r(){if(typeof location>`u`)return null;try{let r=t.exec(location.hash);if(r){let i=n(decodeURIComponent(r[1])),a=location.hash.replace(t,``).replace(/^#&?/,``);if(history.replaceState(history.state,``,location.pathname+location.search+(a?`#`+a:``)),i){let t={url:i,largo:history.length};return sessionStorage.setItem(e,JSON.stringify(t)),t}}let i=performance.getEntriesByType?.(`navigation`)[0],a=!1;try{a=!!document.referrer&&new URL(document.referrer).origin===location.origin}catch{}if(!r&&i?.type===`navigate`&&!a)return sessionStorage.removeItem(e),null;let o=JSON.parse(sessionStorage.getItem(e)||`null`);return o&&typeof o.url==`string`&&n(o.url)&&typeof o.largo==`number`?o:null}catch{return null}}var i=r(),a=()=>i!==null;function o(){try{return window.parent!==window&&window.parent.location.origin===location.origin?window.parent:null}catch{return null}}function s(){if(!i)return;let e=o();if(e)e.postMessage({guino:`vuelve`},location.origin);else if(history.length===i.largo){history.back();let e=setTimeout(()=>location.replace(i.url),1500);addEventListener(`pagehide`,()=>clearTimeout(e),{once:!0})}else location.replace(i.url)}var c=`comisaria.ojo`;function l(e){try{e?localStorage.setItem(c,JSON.stringify({texto:e.slice(0,48),t:Date.now()})):localStorage.removeItem(c)}catch{}}var u=(e,t)=>`Expediente abierto · capítulo ${e} de ${t}`;function d(e,t=4){if(!e||!e.mesa)return null;let{fase:n,cap:r}=e.mesa;return n===`espera`?null:n===`final`?`Caso cerrado`:n===`practica`||!(r>=1)?`Práctica a medias`:u(Math.min(r,t),t)}function f(e){let t=new Date,n=e=>String(e).padStart(2,`0`),r=`comisaria-${t.getFullYear()}-${n(t.getMonth()+1)}-${n(t.getDate())}-${n(t.getHours())}${n(t.getMinutes())}.json`,i=document.createElement(`a`),a=URL.createObjectURL(new Blob([e],{type:`application/json`}));return i.href=a,i.download=r,i.style.display=`none`,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e4),r}function p(){return new Promise((e,t)=>{let n=document.createElement(`input`);n.type=`file`,n.accept=`.json,application/json`,n.style.display=`none`,n.addEventListener(`change`,()=>{let r=n.files?.[0];n.remove(),r?r.text().then(e,t):e(null)}),n.addEventListener(`cancel`,()=>{n.remove(),e(null)}),document.body.appendChild(n),n.click()})}var ee=`guino.cromos`,m=/^[a-z0-9-]{1,40}$/;function te(e,t,n){try{let r=n===void 0?typeof localStorage<`u`?localStorage:null:n;if(!r||!m.test(e)||!m.test(t))return!1;let i=null;try{i=JSON.parse(r.getItem(ee)||`null`)}catch{i=null}let a=i&&typeof i.tengo==`object`&&i.tengo?i.tengo:{},o=`${e}/${t}`;if(a[o])return!1;if(r.setItem(ee,JSON.stringify({v:1,tengo:{...a,[o]:{cuando:Date.now(),visto:!1}}})),typeof window<`u`&&window.parent&&window.parent!==window)try{window.parent.postMessage({guino:`cromo`,juego:e,id:t},location.origin)}catch{}return!0}catch{return!1}}function ne(e,t){let n=[],r=e.mesa.fase,i=t.mesa.fase;r!==i&&i===`cierre`&&t.mesa.cap===1&&n.push(`primer-expediente`);let a=e.mesa.sala?.actual,o=t.mesa.sala?.actual;o?.pilla&&o.reciente&&!(a?.pilla&&a.reciente)&&n.push(`pillado`);let s=e=>new Set(e.jugadores.flatMap(e=>(e.pistas??[]).filter(e=>e.rellenado).map(e=>e.hueco))),c=s(e);if([...s(t)].some(e=>!c.has(e))&&n.push(`rellena`),e.mesa.sala&&t.mesa.sala&&!e.mesa.sala.cerrado&&t.mesa.sala.cerrado&&n.push(`sin-abogado`),r!==i&&i===`final`){let e=t.mesa.nota;e&&e.votos>0&&e.votosCulpable===0&&n.push(`punteria`),e&&e.nota===`Sobresaliente`&&n.push(`sobresaliente`),n.push(`caso-cerrado`)}return n}var re=[{hex:`#ff8a70`,suave:`rgba(255,138,112,.22)`,texto:`#3a130b`},{hex:`#2ec4b6`,suave:`rgba(46,196,182,.2)`,texto:`#06302c`}],ie=[`Andrea`,`Alejandro`],ae=`hasta-que-amanezca`,oe=(e=ae)=>`comisaria-dos.partida.${e}`,se=(e=ae)=>`comisaria-dos.partida.${e}.anterior`,ce=`comisaria-dos.partida`,le=`comisaria-dos.partida.anterior`,ue=`comisaria-dos.mandos`,de=()=>({mitad:[null,null],votoBotones:[null,null]}),fe=(e,t)=>!!e&&e.index===t.index&&e.id===t.id;function pe(e,t){return fe(e.mitad[0],t)?0:fe(e.mitad[1],t)?1:null}function me(e,t,n){let r=[...e.mitad],i=1-t;return fe(r[i],n)&&(r[i]=null),r[t]={index:n.index,id:n.id},{...e,mitad:r}}function he(e){try{let t=JSON.parse(e.getItem(`comisaria-dos.mandos`)??`null`);if(t&&Array.isArray(t.mitad)&&t.mitad.length===2)return{mitad:t.mitad,votoBotones:t.votoBotones??[null,null]}}catch{}return de()}function ge(e,t){try{e.setItem(ue,JSON.stringify(t))}catch{}}var _e=globalThis;if(_e.Buffer===void 0){let e=e=>Object.assign(e,{toString(t){if(t===`base64`){let t=``;for(let n of e)t+=String.fromCharCode(n);return btoa(t)}return new TextDecoder().decode(e)}});_e.Buffer={from(t,n){if(typeof t==`string`){if(n!==`base64`)return e(new TextEncoder().encode(t));let r=atob(t),i=new Uint8Array(r.length);for(let e=0;e<r.length;e++)i[e]=r.charCodeAt(e);return e(i)}return e(new Uint8Array(t))}}}function ve(e){let t=[],n=!1,r=!1,i=``,a=()=>{if(!i)return;let e={t:i};n&&(e.b=1),r&&(e.i=1),t.push(e),i=``};for(let t=0;t<e.length;t++)e.startsWith(`**** `,t)?(i+=`**** `,t+=4):e.startsWith(`**`,t)?(a(),n=!n,t++):e[t]===`*`&&(r||/\S/.test(e[t+1]??``))?(a(),r=!r):i+=e[t];return a(),ye(t)}function ye(e){let t=[];for(let n of e){let e=t[t.length-1];e&&!e.r&&!n.r&&e.b===n.b&&e.i===n.i?e.t+=n.t:t.push({...n})}return t}var be=e=>e.map(e=>e.t).join(``);function h(e){return e.split(/\s+/).filter(e=>/[\p{L}\p{N}]/u.test(e)).length}function xe(e){if(e.k===`pre`)return h(e.t);if(e.k===`tabla`){let t=0;for(let n of e.cab??[])t+=h(be(n));for(let n of e.filas)for(let e of n)t+=h(be(e));return t}return h(be(e.tr))}function g(e){return e.normalize(`NFD`).replace(/[̀-ͯ]/g,``).toLowerCase().replace(/[«»"“”]/g,``).replace(/\s+/g,` `).replace(/^[\s.,;:¡!¿?()\[\]]+|[\s.,;:¡!¿?()\[\]]+$/g,``).trim()}function Se(e){let t=e.replace(/«[^»]*»/g,` `).replace(/\b(subinspector|subinspectora|agente|inspectora|jefa|dra\.?)\b/gi,` `).split(/\s+/).filter(e=>/^\p{Lu}/u.test(e));return t.length?t[0].charAt(0).toUpperCase():e.trim().charAt(0).toUpperCase()}function Ce(e,t=80){let n=[[]];for(let t of e){if(t.r){n[n.length-1].push(t);continue}let e=t.t.split(/(?<=[.?!»…]) (?=[\p{Lu}¿¡«(—])/u);e.forEach((r,i)=>{i>0&&n.push([]),n[n.length-1].push({...t,t:i<e.length-1?r+` `:r})})}let r=[],i=[];for(let e of n){let n=h(be([...i,...e]));i.length&&n>(r.length?80:t)&&(r.push(i),i=[]),i.push(...e)}return i.length&&r.push(i),r.map(e=>{let t=e[e.length-1];return t&&!t.r&&(e[e.length-1]={...t,t:t.t.replace(/\s+$/,``)}),e})}function we(e,t=80){if(xe(e)<=t)return[e];if(e.k===`tabla`){let n=e.cab?e.cab.reduce((e,t)=>e+h(be(t)),0):0,r=[],i=[],a=n;for(let o of e.filas){let s=o.reduce((e,t)=>e+h(be(t)),0);i.length&&a+s>(r.length?80:t)&&(r.push({k:`tabla`,cab:e.cab,filas:i}),i=[],a=n),i.push(o),a+=s}return i.length&&r.push({k:`tabla`,cab:e.cab,filas:i}),r}return e.k===`pre`?[e]:Ce(e.tr,t).map(t=>({k:e.k,tr:t}))}function Te(e,t=new Set){let n=[],r=[],i=0,a=()=>{r.length&&n.push({bloques:r}),r=[],i=0};return e.forEach((e,n)=>{t.has(n)&&a();let o=80-i,s=xe(e)>o&&o>=30&&r.length?we(e,o):we(e);for(let e of s){let t=xe(e);if(r.length&&i+t>80){let e=r[r.length-1];e.k===`h`&&r.length>1?(r.pop(),a(),r.push(e),i=xe(e)):a()}r.push(e),i+=t}}),a(),n.length?n:[{bloques:[]}]}function Ee(e){return Te(e.split(/\n\s*\n/).map(e=>e.replace(/\s+/g,` `).trim()).filter(Boolean).map(e=>({k:`p`,tr:[{t:e}]})))}var De={"CASO.md":`# Comisaría · Caso «Hasta que amanezca»

Caso policial para el salón: la tele hace de mesa del grupo de Homicidios y cada móvil es la carpeta de una pareja de
agentes. Pensado para unas 10 personas en 5 parejas (vale con 4 o 6), unas 2 horas, en 4 capítulos que se pueden dejar
y retomar, más un capítulo 0 de práctica de 3 minutos. Diseño en papel: nada está construido
ni jugado.

**Aquí no hay destripes.** La solución está en \`SOLUCION.md\` y los textos de las pruebas en \`pruebas-texto/\`.
Alejandro: no abras ninguno de los dos. Este archivo sí lo puedes leer.

Cómo se juega en grupo (tele, móviles, interrogatorios, pistas, acusación): \`FORMATO.md\`.

## La premisa (la lee la jefa en la tele al empezar)

> Valdeoro, ciudad castellana de 90.000 habitantes, a orillas del río Arlas. Madrugada del viernes 27 al sábado 28 de
> noviembre de 2026.
>
> Ramiro Alcolea lleva treinta años poniendo voz a las noches de la ciudad. Su programa, «Hasta que amanezca», va de
> lunes a viernes de doce a tres en Radio Valdeoro, una emisora pequeña en la segunda planta de un edificio viejo de
> la calle Platerías. Medio Valdeoro se duerme con él: taxistas, panaderos, enfermeras, gente que no duerme.
>
> A las 03:10, su productora lo encuentra muerto en el suelo del locutorio, con un golpe en la cabeza. Según ella,
> Ramiro estuvo en antena hasta el final, con sus oyentes, y a las tres en punto se despidió como cada noche. El edificio estaba cerrado. Cuando llegó la patrulla, había tres personas dentro.
>
> Sois el Grupo de Homicidios de la Comisaría Provincial de Valdeoro. La inspectora jefa Pilar Arnedo os ha sacado de la
> cama. Son las 04:40.

## La víctima

**Ramiro Alcolea Mena, 61 años.** Presentador de «Hasta que amanezca» desde noviembre de 1996. En antena, cálido y
gracioso; fuera, seco, maniático y difícil. Hace tres semanas, la ciudad llenó el Teatro Principal para celebrar los
treinta años del programa. Iba a jubilarse en junio. Divorciado; una hija.

## Los sospechosos

Lo que el grupo sabe al empezar. Cada ficha sale en la tele con su retrato.

| | Quién | Qué es | Lo que se sabe |
|---|---|---|---|
| 1 | **Nuria Sopeña Vidal**, 36 | Productora del programa desde hace nueve años | Coge las llamadas de los oyentes y se las pasa a Ramiro. Encontró el cuerpo. Dice que Ramiro estuvo en antena hasta las tres. |
| 2 | **Eloy Garcés Ruiz**, 48 | Técnico de guardia de noche | Vigila que la emisión no se caiga desde la sala técnica. Dos hijos. Callado, dicen que de fiar. |
| 3 | **Iker Lasa Urrutia**, 31 | Presenta «Buenos días, Valdeoro», el programa de las mañanas | Hace el pódcast «Lo mejor de Hasta que amanezca» con el archivo de Ramiro. Esa noche estuvo en la radio, en la cabina de edición. Se marchó antes de que acabara el programa. |
| 4 | **Adolfo Riaño Castell**, 66 | Dueño y director de Radio Valdeoro | Lleva meses negociando la venta de la emisora a un grupo grande, Cinabrio Media. Dice que esa noche no pisó la radio. |
| 5 | **Clara Alcolea Gil**, 29 | Hija de Ramiro; panadera en un obrador, turno de noche | Única heredera. Dice que llevaba un año sin hablarse con su padre. |
| 6 | **Saturnino «Nino» Baños**, 54 | Taxista, oyente desde la primera noche | Desde octubre tiene prohibido salir en antena. Escribe mensajes muy subidos de tono contra Ramiro en las redes. |

**Testigos** (no son sospechosos): Fermín Ortuño, vigilante nocturno del edificio · Pura Lacasa, 81 años, la oyente
más fiel · Merche Ibarra, su hija · Maribel Ríos, oyente · la doctora Elena Barrachina, forense · Lorena Mainar,
empleada de una gasolinera · Rodrigo Seijas, abogado de Cinabrio Media.

## Los escenarios

- **Radio Valdeoro, calle Platerías 14, segunda planta.** Un pasillo largo. A la calle dan producción, la sala técnica
  y el despacho del director. Atrás, sobre el aparcamiento, la cabina de edición, la cocinita y el aseo. Sin ventanas,
  en el centro, los dos locutorios. Ramiro hace el programa solo, con la persiana del cristal bajada.
- **El portal**, en la planta baja: el mostrador del vigilante. Desde las diez de la noche la puerta de la calle está
  cerrada y abre él.
- **El aparcamiento de atrás**, con cuatro plazas y una puerta de emergencia que sube por la escalera de servicio.
- **La calle Platerías**, con una farmacia enfrente.
- Fuera del edificio: un obrador en el polígono de Cantarranas y una gasolinera en la Ronda Norte.

Todos los sitios y las personas son inventados. Valdeoro y el río Arlas no existen.

## Los capítulos

### Capítulo 0 · «Los churros del lunes» · práctica, 3 minutos

La inspectora enseña cada gesto (leer, clavar, poner en la tele, contar, preguntar, contestar) con un caso de risa que
no cuenta. Ver \`FORMATO.md\`.

Cuatro capítulos de unos 30 minutos. Cada uno trae pruebas nuevas; las de antes siguen en las carpetas. Cada uno acaba
en una frase con huecos que el juego comprueba. Se guarda al acertarla: se puede parar a merendar.

### Capítulo 1 · «La última llamada» · sábado 28, 04:40, en la radio

La jefa quiere la última hora del programa reconstruida minuto a minuto, sin creerse nada que no conste en algún sitio.

| Prueba | Tipo | Dónde |
|---|---|---|
| 1A · Parte de intervención de la patrulla | Documento | Móvil |
| 1B · Escaleta del programa del viernes | Tabla | Móvil |
| 1C · Transcripción de antena, de 02:28 a 03:00 | Documento, 2 páginas | Móvil |
| 1D · Registro de la centralita de teléfonos | Tabla | Móvil |
| 1E · Registro de la mesa de mezclas | Tabla | Móvil |
| 1F · Llamada a Merche Ibarra, hija de Pura | Acta | Móvil |
| 1G · Publicaciones de @NinoTaxi112 en Plaza | Red social | Móvil |
| 1H · «Diario del Arlas», 9 de noviembre | Web de periódico | Móvil |
| 1I · Informe del forense en la escena | Informe | Móvil |
| 1J · Foto: el locutorio 1 | Foto | Tele |
| Interrogatorios: Nuria, Eloy y Fermín (testigo) | | Tele |

**Pregunta que cierra el capítulo:**

> El micrófono de Ramiro se cerró a las [ hora ] y no volvió a abrirse. La llamada de [ persona ] era una grabación, y
> [ persona ] mintió al decir que la había pasado.

### Capítulo 2 · «La puerta de atrás» · sábado 28, 12:00, en comisaría

Si Ramiro no habló después de cierta hora, ya no se sabe cuándo murió. Toca saber quién estaba en el edificio, por
dónde entró cada uno y quién miente sobre dónde estaba.

| Prueba | Tipo | Dónde |
|---|---|---|
| 2A · Chat interno del programa: Nuria y Ramiro | Chat | Móvil |
| 2B · Libro de registro del vigilante | Tabla | Móvil |
| 2C · Central de alarmas: la puerta trasera | Tabla | Móvil |
| 2D · Plazas del aparcamiento trasero | Tabla | Móvil |
| 2E · WhatsApp de Ramiro con su hija | Chat | Móvil |
| 2F · Fichajes del obrador Hojaldres del Arlas | Tabla | Móvil |
| 2G · La libreta de Ramiro, página del viernes | Documento (foto de una página) | Móvil |
| 2H · Cámara del portal: fotogramas | Cámara | Tele |
| 2I · Cámara del aparcamiento trasero: fotogramas | Cámara | Tele |
| 2J · Cámara de la farmacia de enfrente | Cámara | Tele |
| Interrogatorios: Nuria, Eloy, Nino, Clara y Adolfo | | Tele |

**Pregunta que cierra el capítulo:**

> Mientras sonaba la entrevista, a las [ hora ], Ramiro tenía una visita en el locutorio. La puerta de atrás la abrió
> [ persona ], que estaba en [ sitio ].

### Capítulo 3 · «La cabina» · sábado 28, 19:00, en comisaría

Alguien preparó lo que sonó en la radio después de que Ramiro se callara. Llegan los registros de los ordenadores, la
autopsia y lo que ha encontrado la Policía Científica.

| Prueba | Tipo | Dónde |
|---|---|---|
| 3A · Registro de la automatización (el ordenador que pone la música) | Tabla | Móvil |
| 3B · Informe de la empresa de informática | Documento | Móvil |
| 3C · Página del pódcast en Ondulia | Web | Móvil |
| 3D · Declaración de Maribel Ríos, oyente | Documento | Móvil |
| 3E · Informe de autopsia | Informe | Móvil |
| 3F · Informe de la Científica: el trofeo | Informe | Móvil |
| 3G · Plano de la segunda planta | Plano | Tele |
| Interrogatorios: Iker, Nuria y Eloy | | Tele |

**Pregunta que cierra el capítulo:**

> A las [ hora ], desde [ sitio ], alguien metió la llamada falsa con la contraseña de Ramiro. Los audios eran del
> pódcast de [ persona ].

### Capítulo 4 · «Hasta que amanezca» · domingo 29, 10:00, en comisaría

Meter una grabación no es matar a nadie. La jueza quiere tres cosas antes de mediodía: quién golpeó a Ramiro, con qué
y por qué. Llegan los correos, el móvil de Ramiro, el banco y el laboratorio.

| Prueba | Tipo | Dónde |
|---|---|---|
| 4A · Correo de Ramiro a Ondulia | Correo | Móvil |
| 4B · Correo de Ondulia a su usuario | Correo | Móvil |
| 4C · Extracto de una cuenta bancaria | Extracto | Móvil |
| 4D · WhatsApp de Ramiro a Adolfo | Chat | Móvil |
| 4E · Acta de una videollamada de Cinabrio Media | Documento | Móvil |
| 4F · Tique de la gasolinera Ronda Norte | Tique | Móvil |
| 4G · Declaración de Lorena Mainar, empleada | Documento | Móvil |
| 4H · Una publicación en Plaza a las 03:01 | Red social | Móvil |
| 4I · Guardados automáticos de un proyecto de montaje | Tabla | Móvil |
| 4J · Informe del laboratorio | Informe | Móvil |
| 4K · Foto: una mano | Foto | Tele |
| Interrogatorios: Iker, Adolfo y Fermín | | Tele |

**Antes de la frase, la acusación:** cada uno vota en secreto en su móvil quién lo hizo. La tele enseña los votos.
Después, el grupo rellena:

> [ persona ] golpeó a Ramiro con [ objeto ], porque Ramiro lo había denunciado en [ sitio o empresa ].

Si aciertan, la jueza lo da por bueno y la jefa cuenta lo que pasó de verdad, minuto a minuto.

## Duración prevista (sin medir)

| Capítulo | Pruebas | Interrogatorios | Minutos |
|---|---|---|---|
| 0 | 6 de práctica | 1 | 3 |
| 1 | 10 | 3 | 30 |
| 2 | 10 | 5 | 35 |
| 3 | 7 (más las de antes) | 3 | 25 |
| 4 | 11 | 3 | 30 |

Unas 2 horas en total. Es una cuenta sobre el papel: nadie lo ha jugado.
`,"pruebas-texto/cap0.md":`# Capítulo 0 · De práctica: «Los churros del lunes»

Este capítulo no destripa nada del caso: es un caso de risa para aprender los gestos. No cuenta en la nota. Los pasos y
cuándo se pasa al siguiente están en \`FORMATO.md\` («El capítulo 0»).

## Lo que dice la inspectora en cada paso (tele)

1. «Bienvenidos al Grupo de Homicidios de Valdeoro. Soy la inspectora jefa Pilar Arnedo. Antes del caso de verdad,
   un misterio de andar por casa: alguien se comió el lunes los churros de la comisaría. Cada pareja tiene un papel en
   el móvil. Abridlo.»
2. «Lo que os llame la atención, tocadlo con el dedo y «Señalar»: sube al corcho de la tele, con vuestro color.
   Señalad una hora, la que queráis.»
3. «Lo que sube al corcho lo puede leer todo el mundo: en el móvil, en «En el corcho». Abrid un papel que no sea
   vuestro.»
4. «Aquí se habla mucho. Cada pareja, en una frase: ¿qué tenéis? Y fijaos si un papel dice una cosa y otro, otra:
   en los casos, la gracia está en eso.»
5. «El subinspector Valero jura que él no ha sido. Mandadle una pregunta desde el móvil, en la pestaña Sala. Y si
   en el corcho hay algo que le pille, enseñádselo. Ojo: si le enseñáis tres cosas que no le pillan, se cierra en
   banda hasta el capítulo siguiente.»
6. «Cada capítulo acaba con el informe para la jueza: una frase con huecos. Lo rellena la Pareja [nombre] con lo
   señalado en el corcho. Las demás, firmad si estáis de acuerdo.»
7. «Si os atascáis, me pedís una pista. Lo votáis entre todos: basta con la mitad. Hoy no hace falta.»
8. «Al final del caso, cada pareja votará en secreto quién lo hizo. Hasta aquí la práctica. Ahora, en serio: son las
   04:40 del sábado y me acaban de llamar de Radio Valdeoro.»

## Los papeles de práctica (se reparten entre las parejas; si hay menos parejas, alguna recibe dos)

### 0A · Cuadrante de la semana · Tabla

| Día | Turno de mañana | Trae el desayuno |
|---|---|---|
| Lunes | Subinspector Valero y agente Ruiz | Subinspector Valero |
| Martes | Agente Ruiz y agente Pons | Agente Pons |

### 0B · Nota pegada en la nevera · Documento

> Lunes, 08:10. Churros en la nevera. ¡Son para todos! No os los comáis antes de las nueve. Firmado: R.

### 0C · Grupo «Comisaría Valdeoro» · Chat

**Lunes 08:05 · Valero:** Hoy no traigo nada, que me he dormido. Lo siento.
**Lunes 08:12 · Ruiz:** Tranquilo, los he traído yo. En la nevera.
**Lunes 08:40 · Valero:** Qué hambre tengo.

### 0D · Cámara del pasillo · Cámara (sale en la tele)

| Hora | Qué se ve |
|---|---|
| 08:41 | El subinspector Valero entra en la cocina con las manos vacías. |
| 08:44 | Sale con azúcar en el bigote. |

### 0E · Tique de la churrería La Ronda · Tique

| | |
|---|---|
| Lunes, 07:52 | Docena de churros: 4,80 € |
| Pagado por | Agente M. Ruiz |

### 0F · Parte de limpieza · Documento

> Lunes, 09:00. Cocina: caja de churros vacía en la basura. Mesa llena de azúcar. Firmado: la empresa de limpieza.

## Interrogatorio de práctica: subinspector Valero (tele)

**¿Quién trajo los churros?**
> Ni idea. Yo no traje nada, me dormí.

**¿Qué hizo a las ocho y cuarenta?**
> Pasar por la cocina a por agua.

**¿Le gustan los churros?**
> ¿A quién no?

**Careo · si le enseñan la cámara** (0D: «08:44» o «azúcar en el bigote»)
> ...Vale. Me los comí. Todos. Me había dormido sin desayunar, ¿qué queríais?

## La frase de práctica

> Los churros del lunes los trajo [ persona ] y se los comió [ persona ].

Vale: Ruiz (0C, 0E, o la firma «R.» de 0B) y Valero (0D, careo). Si falla tres veces, la inspectora la rellena con
una risa: «Venga, que llegamos tarde al caso de verdad».

**Cierre:** «Valero, a la próxima traes tú dos docenas. Y vosotros: ya sabéis leer, señalar, preguntar y rellenar el
informe. Vamos.»
`,"pruebas-texto/cap1.md":`# Capítulo 1 · «La última llamada»

**Alejandro: no abras esta carpeta.** Son las pruebas tal como salen en el juego.

Notas para quien lo construya:
- Cada prueba lleva su código, su tipo y dónde sale (móvil o tele).
- Todo lo que va en \`[corchetes con barra]\` como \`[02:31|]\` no se marca así en pantalla: en el móvil, **todas** las
  horas, nombres, sitios, objetos y cifras son recortables, importen o no. No hace falta marcar nada a mano.
- Los textos de los interrogatorios son las respuestas que salen en la tele. Los «careos» solo se abren si el agente
  de turno le enseña al sospechoso el recorte que se indica (o uno equivalente; ver \`SOLUCION.md\`).

---

## Apertura (tele, la lee la jefa)

**Inspectora jefa Pilar Arnedo:**

> Son las 04:40 del sábado. Ramiro Alcolea, la voz de «Hasta que amanezca», ha aparecido muerto en su locutorio a las
> 03:10. Lo encontró su productora. Según ella, Ramiro estuvo en antena hasta el final, con sus oyentes, y se
> despidió de todo Valdeoro a las tres en punto. Si eso es verdad, alguien lo mató en diez minutos, en un edificio cerrado.
>
> Antes de buscar a nadie quiero la última hora de ese programa reconstruida minuto a minuto. Lo que diga la gente,
> lo comprobáis con lo que conste en algún sitio. Os he repartido los papeles. Leed, contad en voz alta y no os creáis
> nada a la primera.

---

## 1A · Parte de intervención · Documento · Móvil

**POLICÍA NACIONAL · Comisaría Provincial de Valdeoro**
**Parte de intervención. Indicativo Zeta 23.**

- **Aviso:** 03:11 del 28-11, por el 112. Llama Nuria Sopeña Vidal, productora de Radio Valdeoro. «Mi compañero está
  en el suelo y no respira.»
- **Llegada:** 03:19. Calle Platerías 14. Abre el vigilante del edificio, Fermín Ortuño.
- **En la segunda planta:** Nuria Sopeña y Eloy Garcés, técnico de guardia. Nadie más.
- **Locutorio 1:** puerta cerrada, sin llave. Persiana del cristal bajada. Varón de unos 60 años en el suelo, boca
  abajo, entre la mesa y la estantería. Herida en la nuca. Sin pulso. El SAMU certifica la muerte a las 03:31.
- **Lo que dice la productora:** que el señor Alcolea «habló en antena con una oyente, Pura, a las tres menos cinco, y se
  despidió a las tres». Que ella entró en el locutorio a las 03:10 y lo encontró así.
- Se avisa al Grupo de Homicidios y al juzgado de guardia. Se precinta el locutorio.

Firma: agente 11.408.

---

## 1B · Escaleta del viernes 27 · Tabla · Móvil

**HASTA QUE AMANEZCA · Escaleta del viernes 27-11** (la prepara producción cada tarde)

| Hora | Qué | Quién |
|---|---|---|
| 00:00 | Sintonía y saludo | Ramiro, en directo |
| 00:10 | Cartas de los oyentes | Ramiro, en directo |
| 00:30 | Música y dedicatorias | Ramiro, en directo |
| 01:00 a 02:30 | Teléfono abierto: llamadas de los oyentes | Ramiro, en directo. Producción filtra |
| 02:30 | Entrevista grabada: «El último guarda del embalse» (22 min) | Grabada el martes |
| 02:52 | Música: la elige Ramiro al acabar la entrevista | Ramiro |
| 02:57 | Cierre | Ramiro, en directo |
| 03:00 | Informativos de la cadena | Conexión automática |

*Nota de producción, a boli:* «Ojo, la entrevista entra cuando diga R. Las noticias de las 3 entran solas y cortan lo
que haya.»

---

## 1C · Transcripción de antena · Documento, 2 páginas · Móvil

*Sacada de la grabación legal que guarda toda emisora: lo que salió por la radio, tal cual. Las horas son las del
grabador.*

**Página 1**

**[02:28:40] RAMIRO:** Pues se nos acaba el teléfono abierto por hoy, que son ya las dos y media. Gracias a Concha, a
Julián, a Rosi y a todos los que no habéis podido entrar. Hace una noche de cierzo que corta la cara: si estáis en la
calle, abrigaos, que os quiero vivos el lunes.

**[02:30:05] RAMIRO:** Ahora os dejo con algo que grabé el martes: veintidós minutos con Anselmo Pardo, el último guarda
del embalse del Arlas. Un hombre que ha pasado cuarenta años solo, mirando agua, y que dice que el agua habla de noche. Yo no me lo creía.
Escuchadle y me decís. Nos volvemos a oír al final. Esto es
«Hasta que amanezca».

**[02:31:12]** Entra la entrevista grabada.

**[02:31:12 a 02:53:12]** Entrevista con Anselmo Pardo (22 minutos). Habla de las riadas del 82, de su perra y de lo que
se oye de noche en una presa.

**[02:53:12]** Música: «La casa del viento», de Los Lunes Largos (3:02).

**Página 2**

**[02:56:14] RAMIRO:** Y tenemos a Pura, de Lugarnuevo, como cada semana. ¿Qué tal, Pura?

**PURA:** Ay, Ramiro, hijo, qué noche más buena hace, que parece primavera. He tenido la ventana abierta hasta ahora.

**RAMIRO:** Pues aprovecha, Pura, que eso dura poco.

**PURA:** Te llamo para decirte que el domingo allí estaré, en el Principal, que mi Merche me ha sacado la entrada.
¡Treinta años, Ramiro! Si parece que fue ayer.

**RAMIRO:** Pues te guardo un beso en primera fila. Y otro para Merche.

**PURA:** Y saluda a la chica del teléfono, que es un sol.

**[02:59:54] RAMIRO:** Esto ha sido «Hasta que amanezca». Gracias por estar ahí una noche más. Y ya sabéis: el
domingo, todos al Princ...

**[03:00:00]** Sintonía de los informativos de la cadena. *(Corta lo anterior.)*

---

## 1D · Registro de la centralita · Tabla · Móvil

**Centralita de producción, Radio Valdeoro.** Cuatro líneas para los oyentes. Guarda solas todas las llamadas que
entran. «Agenda» es el nombre que tiene apuntado producción para ese número.

| Línea | Entra | Cuelga | Agenda | Qué pasó |
|---|---|---|---|---|
| 1 | 00:58 | 01:07 | Toño, Villacampa | Pasó a antena |
| 2 | 01:04 | 01:19 | Rosi, panadería | Pasó a antena |
| 1 | 01:12 | 01:31 | Julián, camionero | Pasó a antena |
| 4 | 01:18 | 01:39 | Paqui, Ronda Sur | Esperó 21 minutos. No pasó a antena |
| 3 | 01:22 | 01:24 | NINO · NO PASAR | Rechazada |
| 2 | 01:52 | 02:12 | Concha, Las Eras | Pasó a antena |
| 1 | 02:36:10 | 02:47:02 | Maribel, La Chantría | Atendida. No pasó a antena |
| 3 | 02:57:30 | 02:57:58 | NINO · NO PASAR | No atendida |

Después de las 02:57:58 no entra ninguna llamada más hasta las 03:00.

*Ficha de la agenda:* «Pura, Lugarnuevo. Fijo. Llama casi todos los viernes. Última llamada: 21-11, 01:48, línea 2.
Pasó a antena.»

---

## 1E · Registro de la mesa de mezclas, de 01:52 a 03:00 · Tabla · Móvil

*La mesa de mezclas es el aparato donde se junta todo lo que sale por la radio: cada cosa entra por un canal, y un
canal abierto es un canal que suena. La mesa del locutorio 1 apunta sola cada vez que se abre o se cierra uno. La
policía ha pedido la última hora del programa.*

**Canales:** 1 · Micrófono de Ramiro. 5 · Teléfono (por aquí salen al aire las llamadas, de las cuatro líneas).
9 · Automatización (el ordenador que pone solo las canciones y las grabaciones).

| Hora | Canal | Qué |
|---|---|---|
| 01:52:30 | 5 · Teléfono | Abierto |
| 02:12:40 | 5 · Teléfono | Cerrado |
| 02:12:41 | 9 · Automatización | Abierto |
| 02:15:50 | 9 · Automatización | Cerrado |
| 02:15:50 | 1 · Micro de Ramiro | Abierto |
| 02:18:10 | 1 · Micro de Ramiro | Cerrado |
| 02:18:10 | 9 · Automatización | Abierto |
| 02:28:35 | 9 · Automatización | Cerrado |
| 02:28:35 | 1 · Micro de Ramiro | Abierto |
| 02:31:12 | 1 · Micro de Ramiro | Cerrado |
| 02:31:12 | 9 · Automatización | Abierto |
| 03:00:00 | 9 · Automatización | Cerrado. Entra la conexión con la cadena |

Ningún movimiento más entre las 02:31:12 y las 03:00:00.

---

## 1F · Llamada a Merche Ibarra · Acta · Móvil

**Acta de conversación telefónica.** 28-11, 05:20. Agente 11.408 con Merche Ibarra Lacasa, hija de Pura Lacasa.

> Mi madre está ingresada desde el miércoles en el Hospital del Arlas, en traumatología. Se cayó en la cocina y se
> rompió la cadera. La operaron el jueves. Está en la habitación 412, con el gotero, y no tiene teléfono: el móvil se lo
> tengo yo en casa, porque no sabe cargarlo.
>
> Yo trabajo de noche en la lavandería del hospital y tenemos la radio puesta. Cuando la oí a las tres menos cinco me
> quedé helada. Subí a la habitación a las tres y cuarto: estaba dormida. La enfermera me dijo que llevaba dormida
> desde las once, con lo que le dan.
>
> Pensé que la habían puesto de recuerdo, por lo de la cadera. ¿Por qué me preguntan esto?

---

## 1G · Publicaciones de @NinoTaxi112 · Red social · Móvil

**Plaza** · **Nino Baños** @NinoTaxi112 · «Taxista. Treinta años escuchando la radio de noche.»

**14-10 · 03:02**
Treinta años llamando y me cuelga por corregirle un dato. Algún día alguien te callará, Ramiro. *(12 me gusta)*

**09-11 · 10:15**
Gala de los treinta años en el Principal. A mí ni invitación. Treinta años llamando, desde la primera noche.

**28-11 · 02:58**
Esta llamada de Pura ya la pusisteis hace tres semanas. Refritos a las tres de la mañana. Os pillé, @RadioValdeoro.

**28-11 · 03:02**
Y encima la despedida cortada por las noticias. Treinta años y no sabe ni cerrar. Vergüenza.

---

## 1H · «Diario del Arlas», 9 de noviembre · Web de periódico · Móvil

**DIARIO DEL ARLAS** · Cultura · Lunes, 9 de noviembre de 2026

### Treinta años hasta que amanece

**Valdeoro llenó el domingo el Teatro Principal para celebrar el aniversario del programa nocturno de Ramiro Alcolea.**

Más de 600 personas, muchas en pijama por broma, aplaudieron ayer a Ramiro Alcolea en la gala de los treinta años de
«Hasta que amanezca», que Radio Valdeoro emite de lunes a viernes desde la medianoche. El momento más emocionante llegó
cuando subió al escenario Pura Lacasa, de 81 años, que llama al programa desde la primera semana. «Ramiro me ha
acompañado todas las noches desde que enviudé», dijo.

Presentó la gala Iker Lasa, la voz de las mañanas de la emisora, que monta el pódcast con lo mejor del programa. El
director, Adolfo Riaño, no quiso hablar del futuro de la radio: «Hoy toca celebrar».

---

## 1I · Informe del forense en la escena · Informe · Móvil

**Dra. Elena Barrachina, médica forense del juzgado de guardia.** Locutorio 1, 28-11, 04:25.

- Varón, 61 años, boca abajo entre la mesa y la estantería. Vestido. Auriculares en el suelo, a medio metro.
- Una sola herida, en la nuca, con hundimiento del hueso. Compatible con un golpe con un objeto pesado y de borde recto.
  No hay ningún objeto con sangre a la vista.
- Poca sangre. Sin señales de pelea en la ropa ni en la cara.
- Temperatura y rigidez: **la muerte pudo ser entre las 02:00 y las 03:30.** En la escena no puedo afinar más; la
  autopsia dirá algo más, pero no esperen milagros.

---

## 1J · Foto: el locutorio 1 · Foto · Tele

*Para el dibujante: un solo dibujo, cuidado, en el estilo de foto policial (luz de flash, número de prueba en una
esquina). Visto desde la puerta. Cada cosa numerada con una plaquita amarilla de la Científica; cada plaquita es un dato
recortable con su nombre. Las cosas importantes ocupan sitio de verdad, nada de detalles diminutos.*

| Plaquita | Qué se ve | Rótulo al recortarlo |
|---|---|---|
| 1 | El cuerpo, tapado con una sábana, entre la mesa y la estantería. Solo se ven los zapatos | Cuerpo de Ramiro |
| 2 | Unos auriculares grandes en el suelo, con el cable estirado hasta la mesa | Auriculares en el suelo |
| 3 | La mesa de mezclas: todas las palancas abajo menos una. Encima, un piloto rojo «EN ANTENA» apagado | Mesa de mezclas |
| 4 | El monitor del locutorio, en reposo (negro). Pegado al borde, un pósit amarillo escrito a mano: «ralcolea / Lechuza96» | Pósit: ralcolea / Lechuza96 |
| 5 | Una taza de café a medias, con el asa hacia la puerta | Taza de café |
| 6 | La estantería, a la altura del hombro: cuatro trofeos y dos diplomas enmarcados. El más grande, una antena de metal sobre una base negra cuadrada. Junto a él, en el polvo de la balda, un cuadrado limpio, un palmo a su izquierda | Trofeo con base negra; marca en el polvo |
| 7 | La persiana del cristal que da al pasillo, bajada del todo | Persiana bajada |
| 8 | Un calendario de pared de la emisora abierto en noviembre, con el domingo 8 rodeado: «GALA 30 AÑOS» | Calendario: gala el 8 |

---

## Interrogatorios del capítulo 1 (tele)

### Nuria Sopeña · productora

**¿Qué hacía usted esa noche?**
> Producir. Cojo las llamadas de los oyentes, las filtro y se las paso a Ramiro. Estoy en producción, al otro lado del
> pasillo. Ramiro está en el locutorio 1 con la persiana bajada; manías suyas. Nos hablamos por el chat del ordenador.

**¿Cuándo vio a Ramiro vivo por última vez?**
> En persona, a la una y cuarenta: tuvimos unas palabras, cosas del programa. Después le oí en antena, como todo el mundo. Habló con Pura y se despidió a las tres.

**¿Cómo lo encontró?**
> A las tres y diez fui a recoger su taza, como cada noche. Estaba en el suelo. Le toqué y estaba... Llamé al 112 desde
> mi móvil. Eloy vino corriendo.

**Háblenos de la llamada de Pura.**
> Pura llamó por la línea 2 a las tres menos cinco, como tantas noches, y se la pasé yo. Una mujer encantadora. Ochenta
> y un años y no se pierde un programa.

**¿Tenía Ramiro enemigos?**
> En antena era un encanto; fuera, un ogro. Pregunten a Adolfo, que quiere vender la radio a unos de fuera. Y al taxista
> ese que le escribe barbaridades.

**Careo · si le enseñan el registro de la centralita** (1D: la ficha de Pura, «21-11», o que la línea 2 no suene después
de las 02:12)
> Esa centralita es del año de la pera. Se cuelga, apunta lo que le da la gana. Yo pasé a Pura. Punto.

**Careo · si le enseñan la mesa de mezclas** (1E: «02:31:12», «Canal 5» o «Canal 1»)
> Yo no entiendo de canales. Eso es cosa de Eloy.

**Careo · si le enseñan lo de Merche** (1F: «Hospital del Arlas», «habitación 412» o «desde el miércoles»)
> ...
> No sé qué quieren que les diga. Yo la oí. Necesito un café, por favor.

### Eloy Garcés · técnico de guardia

**¿Cuál es su trabajo?**
> Técnico de guardia, de diez de la noche a seis de la mañana. Vigilo que la emisión no se caiga: el emisor, la
> automatización, la conexión con la cadena. Por la noche Ramiro se lleva la mesa él solo. Yo estoy en la sala técnica.

**¿Dónde estuvo entre las dos y las tres?**
> En la sala técnica. No me moví. Con la radio puesta, como siempre.

**¿Oyó algo raro?**
> A la una y cuarenta fui a la cocinita a por café y, al pasar, oí a Nuria y a Ramiro a gritos en el locutorio,
> mientras sonaba una canción. Ella le gritó algo como «un día te dejo solo con tus...», no sé qué más. Luego, nada.

**¿Qué es la automatización?**
> Un ordenador que pone las canciones y las grabaciones en orden, solo. Se le manda desde cualquier ordenador de la
> radio con usuario y contraseña. Ramiro la usaba para las entrevistas grabadas y para las canciones.

**¿Qué pasó a las tres y diez?**
> Oí gritar a Nuria, que gritó como para oírla en la calle. Fui corriendo al locutorio. Ella estaba de rodillas. Le busqué el pulso a Ramiro. Nada.

**Careo · si le enseñan la mesa de mezclas** (1E: «02:31:12», «Canal 1» o «Canal 5»)
> Si la mesa dice que algo se abrió o se cerró a esa hora, es que se abrió o se cerró. La mesa no miente. Es lo único
> que no miente en esta casa.

**Careo · si le enseñan la llamada de Pura** (1C: «Pura» o «parece primavera»)
> Yo la oí en la sala técnica. Me sonó a Pura, como siempre. No me fijé en más.

### Fermín Ortuño · vigilante del edificio (testigo)

**¿Quién había en el edificio esa noche?**
> A partir de las diez la puerta de la calle se cierra y abro yo con el portero automático. Lo apunto todo en el libro. La primera
> planta, la gestoría, cerrada desde el viernes a las tres. En la segunda, los de la radio y alguno más. Lo tienen en el
> libro, que yo de memoria no me fío.

**¿Oyó algo?**
> Estoy en el portal, abajo del todo, con la radio puesta. Oí a Ramiro despedirse... bueno, a medias, que le cortaron
> las noticias. Me extrañó. En doce años no le había pasado nunca: ese hombre cerraba clavado, al segundo.

**¿Qué hizo usted cuando llegó la patrulla?**
> Abrir y subir con ellos. Nadie bajó por la escalera mientras tanto, eso se lo juro.

**¿Conocía a Ramiro?**
> Doce años saludándonos cada noche. Seco, pero un señor. Me dejaba el periódico del día cuando se iba.
`,"pruebas-texto/cap2.md":`# Capítulo 2 · «La puerta de atrás»

**Alejandro: no abras esta carpeta.**

---

## Apertura (tele, la jefa)

**Inspectora jefa Pilar Arnedo:**

> Mediodía del sábado. Así que Ramiro dejó de hablar en directo bastante antes de las tres, y lo que oyó Valdeoro
> después era enlatado. Eso nos rompe la hora: ya no sabemos cuándo murió, solo que fue después de su última frase en
> directo.
>
> Quiero saber quién estaba en ese edificio, por dónde entró y salió cada uno y quién nos ha mentido sobre dónde
> estaba. Tenéis las tres cámaras de la zona, el libro del vigilante y la alarma. He citado a cinco; Iker Lasa, el de las mañanas, no puede
> venir hasta la tarde. Nuria dice que
> ahora sí quiere hablar.

---

## 2A · Chat interno del programa · Chat · Móvil

*El programa de la radio tiene un chat entre puestos. Este es el de producción (Nuria) con el locutorio 1 (Ramiro),
del viernes 27 al sábado 28. Las horas son las del servidor.*

**01:12 · Nuria:** Tengo a Julián el camionero en la 1. ¿Te lo paso después de la canción?
**01:12 · Ramiro:** Venga.
**01:38 · Nuria:** Ven a producción un momento.
**01:38 · Ramiro:** Ven tú.
**01:45 · Ramiro:** Y no vuelvas a gritarme en mi locutorio.
**01:45 · Nuria:** Pues no me hagas lo de siempre.
**02:20 · Ramiro:** La del guarda la meto a las 02:31. Al final cierro yo.
**02:32 · Nuria:** ¿Quieres que te coja alguna llamada para el final?
**02:33 · Ramiro:** Ahora no. Tengo visita.
**02:44 · Nuria:** Tengo a Maribel, la de La Chantría, desde las 02:36. ¿Te la paso cuando acabe la entrevista?
**02:50 · Nuria:** ¿Ramiro?
**02:50 · Nuria:** Vale. Ya veo. Pues nada.

*No hay más mensajes.*

---

## 2B · Libro de registro del vigilante · Tabla · Móvil

**Edificio Platerías 14 · Libro de entradas y salidas de noche.** Lo rellena a mano el vigilante, Fermín Ortuño.
*«Desde las 22:00 la puerta de la calle está cerrada: abre el vigilante.»*

| Entra | Quién | A dónde | Sale |
|---|---|---|---|
| 21:58 | Eloy Garcés | Radio, técnico de guardia | |
| 22:56 | Ramiro Alcolea | Radio | |
| 23:05 | Nuria Sopeña | Radio | |
| 23:31 | Clara Alcolea | Visita a Ramiro Alcolea | 23:52 |
| 23:58 | Iker Lasa | Radio, cabina de edición | 02:45 |
| 03:19 | Policía Nacional, Zeta 23 | | |

*Al pie, a boli:* «1.ª planta (gestoría) cerrada desde el viernes a las 15:00. Sin incidencias hasta las 03:10.»

---

## 2C · Central de alarmas: la puerta trasera · Tabla · Móvil

**Seguridad Arlas, central receptora.** Edificio Platerías 14. Sensor de la puerta trasera (salida de emergencia).
La puerta sube por la escalera de servicio hasta la segunda planta y da al aparcamiento de atrás.

*Cómo funciona: la puerta se cierra sola al soltarla. **Desde dentro** la abre cualquiera, con la barra. **Desde fuera**,
solo con llave.*

| Fecha | Hora | Qué |
|---|---|---|
| 28-11 | 02:18:22 | Apertura desde dentro |
| 28-11 | 02:51:47 | Apertura desde fuera, con llave |
| 28-11 | 04:02:30 | Apertura desde dentro (Policía Científica) |

**Llaves de la puerta trasera: tres.**
1. Dirección de Radio Valdeoro (Adolfo Riaño).
2. Técnico de guardia: cuelga de un gancho en la sala técnica.
3. Vigilancia del edificio (Fermín Ortuño).

---

## 2D · Plazas del aparcamiento trasero · Tabla · Móvil

**Radio Valdeoro · Permisos del aparcamiento de atrás** (hoja pegada en la puerta trasera)

| Plaza | Para quién | Coche | Matrícula |
|---|---|---|---|
| 1 | Dirección: Adolfo Riaño | Audi A6 negro | 2290 LMV |
| 2 | Técnico de guardia (esta semana, Eloy Garcés) | Seat León gris | 4417 KHD |
| 3 | Ramiro Alcolea | Toyota Corolla blanco | 8821 JZB |
| 4 | Visitas | | |

---

## 2E · WhatsApp de Ramiro con su hija · Chat · Móvil

*Sacado del móvil de Ramiro. Antes del 27 de noviembre, el último mensaje es de febrero.*

**14-02 · Clara:** Para mí como si te hubieras muerto. No me llames más.

**27-11 · 23:29 · Clara:** Estoy abajo. Ábreme, porfa. Es importante y no te voy a pedir nada.
**27-11 · 23:30 · Ramiro:** Sube.
**27-11 · 23:58 · Ramiro:** Gracias por venir, hija. No sabes lo que me has dado hoy. Escucha la radio a las doce y
cuarto.
**28-11 · 00:02 · Clara:** Vale, papá. Paso por casa a por el uniforme y la pongo en el coche.
**28-11 · 00:22 · Clara:** Te he oído en el coche. Gracias.

---

## 2F · Fichajes del obrador · Tabla · Móvil

**Hojaldres del Arlas · Polígono Cantarranas, nave 14.** Turno de noche del 27 al 28-11. *(Del polígono a la calle
Platerías hay 25 minutos en coche.)*

| Trabajador | Entrada | Pausa | Salida |
|---|---|---|---|
| Domingo Peralta (encargado) | 00:40 | 03:30 a 03:50 | 07:05 |
| Clara Alcolea Gil | 00:54 | 03:50 a 04:10 | 07:02 |
| Óscar Villa | 00:57 | 04:10 a 04:30 | 07:01 |

*Nota del encargado, a petición de la policía:* «Clara, toda la noche en la línea de hojaldre conmigo. Esa línea no
puede parar: las pausas son por turnos, y si se va alguien fuera de su pausa, la máquina se para y salta un aviso en
mi tablilla. Esa noche no saltó ninguno.»

---

## 2G · La libreta de Ramiro · Documento (foto de una página) · Móvil

*Libreta de tapas negras encontrada en la mesa del locutorio. Página del viernes, letra de Ramiro.*

> **Viernes 27**
>
> — Guarda del embalse: a las 02:31. Cierro yo.
>
> — CLARA. ¡¡Abuelo!! En mayo. Ponerle a las 00:15 «Pequeña de mar».
>
> — Cinabrio: la marca NO. Que esperen a junio, que yo no me muero.
>
> — Lunes, Adolfo: lo de la plataforma. Grave.
>
> — Comprar pilas para la grabadora.

---

## 2H · Cámara del portal · Cámara · Tele

*Fotogramas de la cámara del portal de Platerías 14. Enfoca la puerta de la calle por dentro y el mostrador del
vigilante. Para el dibujante: cuatro viñetas en blanco y negro con la hora sobreimpresa, como un vídeo de seguridad.*

| Hora | Qué se ve |
|---|---|
| 23:31:05 | Una mujer joven con anorak rojo entra. El vigilante le señala la escalera. |
| 23:52:40 | La misma mujer sale. Se seca los ojos con la manga. |
| 23:58:12 | Un hombre joven con mochila entra. Deja un café en el mostrador del vigilante. |
| 02:45:30 | El mismo hombre sale con su mochila. Se despide del vigilante al pasar. |

*Nota de la Policía Científica:* «Revisada la grabación entera de 22:00 a 03:19. Aparte de los que ya constan en el libro
(Ramiro, 22:56; Nuria, 23:05) y de la patrulla (03:19), no entra nadie más. El vigilante está
en su mostrador en todos los fotogramas, salvo de 01:12 a 01:15 (va al aseo del portal). Nadie baja por la escalera
principal entre las 02:46 y las 03:19.»

---

## 2I · Cámara del aparcamiento trasero · Cámara · Tele

*Fotogramas de la cámara del aparcamiento de atrás. Enfoca las cuatro plazas y la puerta trasera. Al fondo se ve la
fachada de atrás del edificio con las ventanas de la segunda planta. Para el dibujante: viñetas en blanco y negro con la
hora; la fachada, grande, con sus cuatro ventanas de la segunda planta bien visibles.*

| Hora | Qué se ve |
|---|---|
| 22:00 a 03:19 | Plaza 1, vacía toda la noche. Plaza 2, un Seat gris (ya estaba a las 22:00). Plaza 4, vacía toda la noche. |
| 22:52:30 | Un Toyota blanco aparca en la plaza 3. El conductor se va andando hacia la calle, no hacia la puerta trasera. |
| 02:18:25 | Un hombre con chaqueta oscura sale por la puerta trasera. Va al Seat gris de la plaza 2 (se lee la matrícula: 4417 KHD) y se sienta al volante. No se le ve la cara. |
| 02:36:20 | En la fachada, de las cuatro ventanas de la segunda planta solo hay una encendida: la tercera empezando por la izquierda. A esta hora se apaga. |
| 02:39:20 | Esa misma ventana, la tercera, se vuelve a encender. |
| 02:46:00 | La tercera ventana se apaga otra vez. Ya no se enciende ninguna. |
| 02:50:30 | El hombre sale del Seat gris. Se agacha, deja algo debajo del asiento y cierra el coche. |
| 02:51:45 | Abre la puerta trasera con llave y entra. |

*Nota de la Policía Científica:* «Por la puerta trasera no entra ni sale nadie más en toda la noche.»

---

## 2J · Cámara de la farmacia de enfrente · Cámara · Tele

*Farmacia Ustárroz, calle Platerías 15, justo enfrente de la radio. Su cámara enfoca su acera y un trozo de calzada.
No llega a ver el portal de la radio.*

| Hora | Qué se ve |
|---|---|
| 23:55:40 | Un Renault Clio azul aparca delante de la farmacia. Baja un hombre joven con mochila y cruza la calle. |
| 02:16:05 | Un taxi blanco aparca en la esquina, con la luz verde apagada. En la puerta de atrás se lee la licencia: 112. La puerta del conductor queda fuera de la imagen. |
| 02:46:50 | El hombre joven de la mochila cruza la calle hacia el Clio azul. Se monta y se va a las 02:47:20. |
| 03:06:15 | El taxi 112 se va. |

---

## Interrogatorios del capítulo 2 (tele)

### Nuria Sopeña · segunda vez

**¿Por qué nos mintió con la llamada de Pura?**
> Porque pensé que la había metido él. Ramiro, cuando estaba cansado o de morros, ponía una llamada vieja y hacía como
> si fuera en directo. Lo llamábamos «refritos». Yo lo tapaba. Si los de Cinabrio se enteraban de que el programa
> estrella tenía llamadas falsas, nos echaban a los dos. Lo siento.

**¿Quién sabía lo de los refritos?**
> En la radio, casi todos. Eloy lo sabía, Adolfo lo sospechaba. Iker se reía: decía que con el archivo de Ramiro se
> podía hacer el programa sin Ramiro.

**¿Por qué discutieron a la una y cuarenta?**
> Porque me hizo lo de siempre: tuvo a una oyente veinte minutos esperando y luego no la sacó. Le grité que un día le
> dejaba solo con sus refritos. Fue eso. Nueve años con él, ¿saben? Le quería, a pesar de todo.

**¿Quién era la «visita» de las 02:33?**
> No lo sé. Desde producción no se ve la puerta del locutorio: el pasillo hace esquina. Pensé que había vuelto su hija:
> la vi en el pasillo a las doce menos veinte, cuando fui al aseo.

**¿Qué hizo entre las 02:31 y las 03:10?**
> Coger el teléfono. A las 02:36 llamó Maribel, una señora muy maja de La Chantría. Escribí a Ramiro para pasársela y no
> contestó. Como no contestaba, pensé que estaba de morros conmigo por la bronca; por eso le puse «ya veo». Luego sonó lo de Pura
> y pensé: ya está, refrito y enfurruñado. Y a las tres y diez fui a por la taza.

**Careo · si le enseñan la libreta** (2G: «Cinabrio» o «la marca NO»)
> Ramiro no quería ceder la marca del programa. El nombre, «Hasta que amanezca», es suyo, lo registró hace veinte años.
> Sin la marca, Cinabrio no compraba. Adolfo estaba desesperado.

### Eloy Garcés · segunda vez

**Repasemos: ¿dónde estuvo de dos a tres?**
> Ya se lo dije. En la sala técnica.

**¿Salió del edificio en algún momento?**
> No.

**¿Tiene llave de la puerta de atrás?**
> La del técnico de guardia cuelga de un gancho en la sala técnica. La puede coger cualquiera que entre en la sala.

**¿Qué coche tiene?**
> Un León gris. Lo dejo detrás, en la plaza del técnico.

**Careo · si le enseñan la alarma** (2C: «02:18:22» o «02:51:47»)
> Habrá salido alguien a fumar. Yo no fumo.

**Careo · si le enseñan la cámara de atrás o la matrícula** (2I o 2D: «4417 KHD», «Seat gris», «plaza 2»)
> ...
> Vale. Era yo. Bajé al coche. Tengo una botella debajo del asiento, ¿contentos? Si se entera Adolfo, me echa, y tengo
> dos críos. Estuve en el coche de las dos y veinte a las tres menos diez, con la radio puesta. No vi entrar a nadie por
> detrás. Y no subí a nadie.

### Nino Baños · taxista

**¿Dónde estaba el viernes por la noche?**
> En casa, durmiendo. Los viernes no trabajo de noche.

**Sus mensajes: «Algún día alguien te callará».**
> Es una forma de hablar. Treinta años llamando y me cuelga porque le corrijo un dato en antena. Uno se calienta.

**¿Por qué no le dejan salir en antena?**
> Porque en octubre le dije en directo que se inventaba la mitad de las llamadas. Y era verdad: esta misma noche le he
> pillado.

**¿Cómo supo que la llamada de Pura era vieja?**
> Porque me sé el programa de memoria. Pura dijo eso del domingo y de la entrada la noche del 6 de noviembre. Lo grabo
> todo, tengo cientos de cintas en casa.

**Careo · si le enseñan la cámara de la farmacia** (2J: «taxi», «licencia 112» o «02:16:05»)
> Vale, estaba abajo, en el taxi. Me pongo ahí a oír el programa, delante de la radio, desde hace años: me hace
> compañía. No subí. No puedo: Adolfo me denunció en octubre y si me acerco al portal me la cargo. Por eso dije que
> estaba en casa. A las tres menos tres llamé para quejarme del refrito y ni me lo cogieron.

### Clara Alcolea · hija

**¿Cuándo vio a su padre por última vez?**
> Hará un año. No nos hablábamos.

**¿Dónde estuvo el viernes por la noche?**
> Trabajando. Entro a la una en el obrador, en Cantarranas.

**¿Sabe que es la única heredera?**
> Me lo dijo el notario esta mañana. No quiero su dinero. No lo he querido nunca.

**¿Por qué se pelearon en febrero?**
> Por mi madre. Por cómo la dejó. Cosas de familia.

**Careo · si le enseñan la cámara del portal, el libro o el WhatsApp** (2H: «23:31:05», «anorak rojo»; 2B: «Clara
Alcolea»; 2E: «Estoy abajo»)
> ...
> Sí. Fui. Fui a decirle que va a ser abuelo. Les mentí porque no quiero salir en los periódicos ni ser «la hija que
> heredó». Estuvimos veinte minutos. Lloramos los dos. Me fui a las doce menos diez y me puso una canción a las doce y
> cuarto. Es la última vez que le oí hablarme de verdad.

### Adolfo Riaño · director

**¿Dónde estaba el viernes por la noche?**
> En casa, durmiendo. Me acosté a las doce.

**¿Cómo va la venta de la radio?**
> Muy bien. Prácticamente cerrada. Ramiro estaba encantado: se jubila en junio con un buen pellizco.

**¿Tiene llave de la puerta de atrás?**
> Claro, soy el director. Pero no la uso. Entro por delante, como la gente normal.

**¿Qué opina de Nino Baños?**
> Un pesado peligroso. Le denuncié en octubre. Yo de ustedes miraba ahí.

**¿Quién se queda el programa sin Ramiro?**
> El programa es Ramiro. Sin Ramiro no hay programa. Y sin programa, Nuria se queda en la calle, la pobre.

**Careo · si le enseñan la libreta** (2G: «Cinabrio» o «la marca NO»)
> Ramiro tenía sus cosas. Lo de la marca se podía negociar. Nada que no se arregle con dinero.

**Careo · si le enseñan la alarma** (2C: «02:51:47» o «con llave»)
> Mi coche no ha estado en ese aparcamiento. Mírenlo en su cámara, que para eso la tienen.
`,"pruebas-texto/cap3.md":`# Capítulo 3 · «La cabina»

**Alejandro: no abras esta carpeta.**

---

## Apertura (tele, la jefa)

**Inspectora jefa Pilar Arnedo:**

> Las siete de la tarde. Por la puerta de atrás solo salió y entró Eloy, a beber a su coche. Por el portal no entró
> nadie después de medianoche. Así que la visita de Ramiro ya estaba dentro del edificio.
>
> Y hay otra cosa: lo que sonó después de la entrevista no se puso solo. Alguien lo preparó para que Valdeoro oyera a
> Ramiro vivo hasta las tres. Sistemas nos ha mandado lo que guarda el ordenador de la música. Ha llegado la autopsia, y
> la Científica ha mirado con lupa el locutorio. Quiero saber desde dónde se hizo eso y con qué.

---

## 3A · Registro de la automatización · Tabla · Móvil

*La automatización es el ordenador que pone solo las canciones y las grabaciones, en el orden de una lista. Se le
mandan cambios desde cualquier ordenador de la radio con usuario y contraseña. Este es su registro del 27 al 28-11.*

**Antena Pro · Registro de cambios en la lista de emisión**

| Hora | Usuario | Puesto | Qué hizo |
|---|---|---|---|
| 23:10:15 | ralcolea | LOC-1 | Carga la lista «HQA 27-11» |
| 02:10:02 | nsopena | PROD-1 | Añade la cuña «Farmacias de guardia» |
| 02:20:31 | ralcolea | LOC-1 | Pone «ENTREVISTA guarda embalse (22 min)» a las 02:31 |
| 02:41:05 | ralcolea | PC-07 | Entra en el sistema |
| 02:41:30 | ralcolea | PC-07 | Añade detrás de la entrevista: «La casa del viento · Los Lunes Largos (3:02)» |
| 02:41:44 | ralcolea | PC-07 | Añade: «P14_pura_aniv_corte.wav (3:40)» |
| 02:41:58 | ralcolea | PC-07 | Añade: «P15_despedida_R_03.wav (0:52)» |
| 02:42:20 | ralcolea | PC-07 | Sale del sistema |
| 03:00:00 | sistema | | Conexión con los informativos de la cadena: corta lo que esté sonando |

---

## 3B · Informe de la empresa de informática · Documento, 2 páginas · Móvil

**Informática Arlas, S. L.** Mantenimiento de Radio Valdeoro. Respuesta a la petición de la Policía Nacional, 28-11.

**Página 1 · Los puestos**

| Puesto | Dónde está |
|---|---|
| LOC-1 | Locutorio 1 (el presentador de la noche) |
| LOC-2 | Locutorio 2 (el presentador de la mañana) |
| PROD-1 | Producción |
| PC-04 | Sala técnica |
| PC-07 | Cabina de edición: montaje del pódcast y de las cuñas |
| DIR-1 | Despacho de dirección |

Todos los puestos piden usuario y contraseña para tocar la automatización. En septiembre avisamos por escrito de que el
señor Alcolea tenía su contraseña en un pósit pegado al monitor del locutorio. No se hizo nada.

**Página 2 · Lo que nos preguntan**

1. **Los archivos que empiezan por P** (de P01 a P15) son los del pódcast. **No están en el servidor común** de la
   radio. Solo están en el disco del PC-07, en la carpeta «ilasa/podcast». Para meterlos en la automatización hay que
   hacerlo desde ese ordenador.
2. Los programas de Ramiro en el archivo de la radio se llaman «HQA» y la fecha. Ninguno empieza por P.
3. **Las luces de las cabinas, el aseo y la cocinita tienen sensor de movimiento:** se encienden al entrar alguien y se
   apagan solas si no detectan a nadie durante 3 minutos.

---

## 3C · Página del pódcast · Web · Móvil

**Ondulia · Pódcasts**

### Lo mejor de Hasta que amanezca
**por I. Lasa** · 15 episodios · 4.210 suscriptores · *Este pódcast tiene anuncios.*

«Treinta años de noches de Valdeoro en trocitos. Las mejores llamadas de Ramiro Alcolea, una a una.»

**Ep. 15 · Las despedidas de Ramiro** · 20-11 · 18 min
Treinta años diciendo buenas noches. Las mejores despedidas, desde la de 1996 hasta la de la semana de la gala.

**Ep. 14 · Pura y los treinta años** · 12-11 · 14 min
Pura, de Lugarnuevo, llama la noche del 6 de noviembre, a dos días de la gala: «Qué noche más buena hace, que parece
primavera» y «el domingo allí estaré, en el Principal». Ramiro le guarda un beso en primera fila.

**Ep. 13 · El camionero que vio un ovni** · 05-11 · 16 min
Julián lleva once años contando lo mismo. Y cada vez lo cuenta mejor.

---

## 3D · Declaración de Maribel Ríos · Documento · Móvil

**Declaración por teléfono.** 28-11, 16:30. Maribel Ríos, 67 años, vecina de La Chantría.

> Llamé a eso de las tres menos veinticinco, para salir al final, que me hacía ilusión felicitar a mi nieto. Me lo cogió
> la chica, Nuria. Estuvimos hablando un buen rato, de mi nieto, de las rodillas, de todo; es un encanto.
>
> En espera no me puso ni un momento, eso seguro, porque cuando te ponen en espera suena una musiquilla y no sonó. Se la
> oía teclear de vez en cuando, eso sí. Al final me dijo que esa noche ya no podía ser y colgamos, a las tres menos
> cuarto o así.

---

## 3E · Informe de autopsia · Informe · Móvil

**Dra. Elena Barrachina.** Instituto de Medicina Legal de Valdeoro, 28-11.

- **Causa de la muerte:** un solo golpe en la nuca, dado desde atrás y algo desde arriba. Murió en pocos minutos.
- **El arma:** la herida tiene forma de esquina, con dos bordes rectos en ángulo recto. Es de un objeto pesado con base
  cuadrada de unos **8 centímetros** de lado.
- **Hora:** compatible con **entre las 02:30 y las 03:00.** El cuerpo no permite afinar más.
- **No hay heridas de defensa** en brazos ni manos: no vio venir el golpe.
- **Bajo las uñas de la mano derecha** hay restos de piel que no es suya. Pudo agarrarse a alguien al caer. Se envían al
  laboratorio para sacar el ADN.

---

## 3F · Informe de la Científica: el trofeo · Informe · Móvil

**Policía Científica.** Locutorio 1. Objeto 6 de la inspección: trofeo «Antena de Plata 2009».

- Figura de metal con forma de antena, sobre una **base de mármol negro de 8 × 8 centímetros**. Pesa 2,1 kilos.
- **Limpio a conciencia.** Ninguna huella útil, ni siquiera de su dueño: lo frotaron.
- **Luminol positivo** en la ranura entre la base y la figura: hay restos de sangre. Se mandan al laboratorio.
- Estaba **22 centímetros a la derecha** de su marca en el polvo de la estantería. Los otros tres trofeos estaban en su
  marca.
- La papelera del locutorio, vacía. La caja de pañuelos de papel de la mesa, vacía también.

---

## 3G · Plano de la segunda planta · Plano · Tele

*Para el dibujante: un plano limpio, visto desde arriba, con los nombres grandes. La calle Platerías abajo, el
aparcamiento arriba. Debajo del plano, la fachada de atrás tal como se ve desde el aparcamiento, con las cuatro
ventanas numeradas de izquierda a derecha.*

\`\`\`
                    APARCAMIENTO DE ATRÁS (cámara)
   ventana 1     ventana 2      ventana 3          ventana 4
 +----------+-----------+-------------------+---------------+
 |  ASEO    | COCINITA  | CABINA DE EDICIÓN | ESCALERA DE   |
 |          |           | (PC-07)           | SERVICIO ->   |
 |          |           |                   | puerta trasera|
 +----------+-----------+------+------------+---------------+
 | ESCALERA |  PASILLO          |                            |
 | PRINCIPAL|  +------------+   |  +---------------------+   |
 | (portal) |  | LOCUTORIO 2|   |  | LOCUTORIO 1 (LOC-1) |   |
 |          |  | (sin vent.)|   |  | sin ventanas,       |   |
 |          |  +------------+   |  | persiana al pasillo |   |
 |          |                   |  +---------------------+   |
 +----------+---------+---------+---------+---------+--------+
 | RECEPCIÓN | DESPACHO DIRECCIÓN | SALA TÉCNICA | PRODUCCIÓN |
 |           | (DIR-1)            | (PC-04)      | (PROD-1)   |
 +-----------+--------------------+--------------+------------+
                      CALLE PLATERÍAS
\`\`\`

Rótulos al pie del plano:
- **Cabina de edición → locutorio 1:** 4 metros, puerta con puerta.
- **Producción → locutorio 1:** 18 metros. El pasillo hace esquina: desde la puerta de producción no se ve la del
  locutorio 1.
- **Sala técnica → puerta trasera:** 15 metros.
- Las ventanas de producción, sala técnica y dirección dan a la calle Platerías.

---

## Interrogatorios del capítulo 3 (tele)

### Iker Lasa · presentador de las mañanas

**¿Qué hacía en la radio un viernes de madrugada?**
> Montar el pódcast. En casa no tengo los programas buenos. Llegué a las doce menos algo y me fui a las tres menos
> cuarto.

**¿Vio a Ramiro esa noche?**
> No. Estaba en antena con la persiana bajada, y a Ramiro en antena no se le molesta. Ni le saludé.

**¿Salió de la cabina en algún momento?**
> No. Bueno, al aseo, al fondo del pasillo. Un minuto.

**¿Qué es el pódcast?**
> «Lo mejor de Hasta que amanezca»: trocitos del archivo. Promoción para la radio. Lo hago por amor al arte; Ramiro es mi
> maestro. Fui yo quien presentó su gala.

**¿Dónde estaba a las tres?**
> En la gasolinera de la Ronda Norte, echando gasolina. Le oí despedirse en la radio del coche, con Pura. Lo puse en
> Plaza; mírenlo. Quién me iba a decir...

**¿Ha usado alguna vez la automatización?**
> Para las cuñas de la mañana, con mi usuario. De noche, nunca.

**Careo · si le enseñan el registro de la automatización** (3A: «PC-07» o «02:41:05»)
> ¿Desde la cabina? Ramiro usaba cualquier ordenador; su contraseña la sabía hasta el de la limpieza, estaba en un pósit.
> Yo a esa hora estaba con los cascos puestos, montando. No me entero de nada.

**Careo · si le enseñan los archivos P o el pódcast** (3A: «P14_pura_aniv_corte.wav», «P15_despedida_R_03.wav»; 3C:
«Ep. 14»)
> Esos cortes salen del archivo de la radio. Están ahí, al alcance de cualquiera. Cualquiera puede cogerlos.

**Careo · si le enseñan las luces de la cabina** (2I: «02:36:20», «tercera ventana»; o 3B: «sensor de movimiento»)
> ¿Una luz? Me quedaría quieto. Con los cascos puestos no te mueves, y ese sensor es una birria: se apaga cada dos por
> tres.

### Nuria Sopeña · tercera vez

**¿Pudo usted ir al locutorio entre las 02:33 y las 02:47?**
> Estaba con Maribel al teléfono, con los cascos de la centralita puestos, que van con cable a la mesa. Pregúntenle a
> ella.

**¿Quién usa la cabina de edición?**
> Iker, para el pódcast, y yo, de día, para las cuñas. Esa noche estaba Iker. Lo sé porque al pasar vi luz debajo de
> la puerta a las doce y pico.

**¿Iker y Ramiro se llevaban bien?**
> Iker le adoraba en público. Ramiro últimamente no le podía ni ver. Esta semana Ramiro me preguntó si yo sabía cuánto se gana
> con un pódcast. Me extrañó.

**¿Quién sabía la contraseña de Ramiro?**
> Todo el mundo. «Lechuza96». El año que empezó el programa.

**Careo · si le enseñan la cuña de las 02:10** (3A: «nsopena» o «Farmacias de guardia»)
> La de las farmacias de guardia, sí. Esa la meto yo todas las noches, desde mi puesto.

### Eloy Garcés · tercera vez

**¿Qué vio desde el coche?**
> La parte de atrás del edificio. Arriba solo había una ventana encendida. En un momento se apagó un rato y luego se
> encendió otra vez. No le di importancia.

**¿Qué hizo al volver?**
> Fui a la sala técnica. A las 02:53 miré la automatización, por costumbre: había tres cosas nuevas detrás de la
> entrevista. Una canción y dos que empezaban por P. Pensé que las había metido Ramiro.

**¿Qué quiere decir la P?**
> Ni idea. Lo de Ramiro se llama HQA y la fecha. Eso de la P no es suyo.

**¿Oyó algo desde la sala técnica después?**
> Nada. Con la puerta cerrada, en la sala técnica no se oye casi nada. Hasta que gritó Nuria, que se la oyó en toda
> la planta.
`,"pruebas-texto/cap4.md":`# Capítulo 4 · «Hasta que amanezca»

**Alejandro: no abras esta carpeta.**

---

## Apertura (tele, la jefa)

**Inspectora jefa Pilar Arnedo:**

> Domingo, diez de la mañana. Ya sabemos desde dónde y con qué audios se fabricó la llamada falsa. Pero meter una
> grabación en la radio no es matar a nadie, y su abogado ya lo está diciendo en la puerta.
>
> La jueza quiere tres cosas antes de mediodía: quién golpeó a Ramiro, con qué y por qué. Han llegado los correos, el
> móvil de Ramiro, el banco y el laboratorio. Y hay cosas que todavía no cuadran de otros: no descartéis a nadie porque
> sí. Cuando lo tengáis, votáis. Cada uno, en su móvil, sin mirar al de al lado.

---

## 4A · Correo de Ramiro a Ondulia · Correo · Móvil

**De:** Ramiro Alcolea Mena
**Para:** Derechos · Ondulia Pódcasts
**Fecha:** viernes 27-11, 21:31
**Asunto:** Reclamación de derechos: «Lo mejor de Hasta que amanezca»

> Buenas noches. Soy Ramiro Alcolea Mena, presentador de «Hasta que amanezca» y dueño de la marca, registrada a mi
> nombre en 2006.
>
> El pódcast «Lo mejor de Hasta que amanezca», de la cuenta «I. Lasa», usa mi voz, la de mis oyentes y el archivo de
> Radio Valdeoro sin permiso de nadie. Y lleva anuncios: alguien está cobrando por ello.
>
> Pido que lo retiren y que me digan cuánto ha ganado. Adjunto el registro de la marca.

---

## 4B · Correo de Ondulia a su usuario · Correo · Móvil

*Sacado del móvil de Iker Lasa, con orden de la jueza. Marcado como leído a las 21:55.*

**De:** Ondulia Pódcasts · Pagos a creadores
**Para:** ilasa.audio
**Fecha:** viernes 27-11, 21:52
**Asunto:** Reclamación de derechos sobre tu pódcast

> Hola, I. Lasa:
>
> Hemos recibido una reclamación de derechos sobre «Lo mejor de Hasta que amanezca», presentada por **Ramiro Alcolea
> Mena**, que acredita ser el dueño de la marca.
>
> Mientras la revisamos, **los anuncios de tu pódcast quedan suspendidos** y retenemos lo que tienes pendiente de cobro:
> **2.214,60 €**. Si la reclamación sale adelante, podríamos reclamarte también lo cobrado desde marzo de 2025:
> **41.380,15 €**.
>
> El reclamante tiene **7 días** para confirmar la reclamación con su firma. Si no la confirma, se archiva, se
> reactivan los anuncios y te pagamos lo retenido. Tú también puedes contestar en ese plazo.

---

## 4C · Extracto de una cuenta bancaria · Extracto · Móvil

**Caja Rural del Arlas** · Titular: **Iker Lasa Urrutia** · Movimientos de septiembre a noviembre de 2026

**Saldo el 01-09: 1.200,00 €**

| Fecha | Concepto | Importe |
|---|---|---|
| 01-09 | Cuota hipoteca | −1.240,00 |
| 05-09 | ONDULIA PODCASTS SL · Pago a creadores | +2.118,40 |
| 25-09 | Nómina Radio Valdeoro | +1.512,00 |
| 30-09 | Compras con tarjeta, total de septiembre | −2.840,10 |
| 01-10 | Cuota hipoteca | −1.240,00 |
| 05-10 | ONDULIA PODCASTS SL · Pago a creadores | +2.402,75 |
| 25-10 | Nómina Radio Valdeoro | +1.512,00 |
| 31-10 | Compras con tarjeta, total de octubre | −2.910,85 |
| 01-11 | Cuota hipoteca | −1.240,00 |
| 03-11 | Cuota préstamo coche | −386,20 |
| 05-11 | ONDULIA PODCASTS SL · Pago a creadores | +2.687,10 |
| 25-11 | Nómina Radio Valdeoro | +1.512,00 |
| 27-11 | Compras con tarjeta, del 1 al 27 de noviembre | −2.774,66 |

**Saldo el 27-11: 312,44 €**

---

## 4D · WhatsApp de Ramiro a Adolfo · Chat · Móvil

*Sacado del móvil de Ramiro.*

**28-11 · 02:20 · Ramiro:** Adolfo, el lunes a primera hora tenemos que hablar de Iker. Lo del pódcast no es promoción:
se lo cobra él, y desde hace año y medio. Ya lo he reclamado en la plataforma. Esta noche no le digo nada, que está
aquí, en la cabina. Es grave.

*Leído por Adolfo a las 07:12.*

---

## 4E · Acta de una videollamada · Documento · Móvil

**Seijas Abogados, Madrid** · Para la Policía Nacional, a petición de la jueza. 28-11.

**Reunión por videollamada:** Cinabrio Media y Radio Valdeoro.
**Hora:** de **01:55 a 03:20**, hora de la península (de 18:55 a 20:20 en Ciudad de México).
**Conectados, con la cámara encendida todo el tiempo:** Adolfo Riaño (desde su casa en Valdeoro), Rodrigo Seijas
(abogado) y dos consejeros de Cinabrio desde Ciudad de México. Nadie se desconectó.

**Asuntos:**
1. **La marca «Hasta que amanezca».** El señor Alcolea se niega a cederla. Cinabrio no firma la compra sin ella. El
   señor Riaño se compromete a «convencer a Ramiro antes de Navidad».
2. **Las noches a partir de junio.** Cinabrio propone como sustituto de Alcolea a Iker Lasa, «por el éxito de su pódcast
   con el archivo del programa». Se le hará una oferta en enero.

*Se pide confidencialidad a todos los asistentes.*

---

## 4F · Tique de la gasolinera · Tique · Móvil

**Estación de servicio Ronda Norte** · Valdeoro

| | |
|---|---|
| Fecha | 28-11 |
| Hora | 02:58:14 |
| Toallitas húmedas (2 paquetes) | 3,90 € |
| Agua, 1,5 litros | 1,95 € |
| **Total** | **5,85 €** |
| Surtidor | — |
| Pagado con tarjeta | **** 7731 · I. LASA URRUTIA |

---

## 4G · Declaración de Lorena Mainar · Documento · Móvil

**Declaración.** 28-11, 21:00. Lorena Mainar, empleada del turno de noche de la gasolinera Ronda Norte.

> Llegó un chico joven en un Clio azul, a las tres menos cinco o así. No echó gasolina: aparcó lejos de los surtidores.
> Entró, compró toallitas y agua y me preguntó la hora dos veces, que me hizo gracia.
>
> Al salir se fue directo al cubo grande de fuera y tiró una bolsa de plástico atada. Luego se quedó un rato en el coche
> con la radio altísima, mirando el móvil.
>
> Tenía la mano derecha envuelta en un pañuelo. Me fijé al cobrarle, porque pagó con la izquierda.

---

## 4H · Una publicación en Plaza · Red social · Móvil

**Plaza** · **Iker Lasa** @ikerlasa · «La voz de tus mañanas en Radio Valdeoro.»

**28-11 · 03:01**
Treinta años y Ramiro despidiéndose con Pura como el primer día. Escuchándolo en la gasolinera de la Ronda. Qué grande,
maestro. #HastaQueAmanezca *(84 me gusta)*

---

## 4I · Guardados automáticos de un proyecto de montaje · Tabla · Móvil

**Informática Arlas, S. L.** · PC-07 (cabina de edición) · Programa de montaje de audio.
Proyecto «P16_borrador», del usuario ilasa.

*Cómo funciona: mientras alguien trabaja, el programa guarda solo cada 2 minutos. Si en esos 2 minutos no se ha tocado
nada (ni un corte, ni un volumen, ni un clic en el proyecto), no guarda.*

| Hora | Qué |
|---|---|
| 02:20 | Guardado automático |
| 02:22 | Guardado automático |
| 02:24 | Guardado automático |
| 02:26 | Guardado automático |
| 02:28 | Guardado automático |
| 02:30 | Guardado automático |
| 02:32 | Guardado automático |
| 02:40 | Guardado automático |
| 02:42 | Guardado automático |
| 02:42:50 | Programa cerrado |

*Nota del técnico:* «Para escuchar lo montado hay que darle al botón de reproducir dentro del proyecto, y eso también
cuenta como tocarlo. Que no guardara a las 02:34, 02:36 ni 02:38 quiere decir que entre las 02:32 y las 02:38 nadie tocó el proyecto.»

---

## 4J · Informe del laboratorio · Informe · Móvil

**Laboratorio de la Policía Científica, Valdeoro.** 29-11, 08:30.

1. **Bolsa recogida del contenedor de la gasolinera Ronda Norte** (la empleada señaló cuál; el contenedor no se había
   vaciado). Dentro: un puñado de pañuelos de papel y un paño de microfibra de los de limpiar pantallas, con el logo de
   Radio Valdeoro. **Pañuelos y paño tienen sangre de Ramiro Alcolea.** El paño tiene además polvo de mármol negro.
2. **Ranura del trofeo «Antena de Plata»:** la sangre es de Ramiro Alcolea.
3. **Piel bajo las uñas de Ramiro:** ADN de un varón. Pendiente de compararlo con la muestra que dio ayer, voluntariamente,
   Iker Lasa. Resultado: el lunes.
4. **Examen de las manos de los cuatro que estaban en la segunda planta y el portal** (Nuria Sopeña, Eloy Garcés,
   Fermín Ortuño e Iker Lasa; sábado 28, 19:30, médico forense). Solo Iker Lasa tiene lesiones: tres arañazos paralelos
   en el dorso de la mano derecha, de los que deja una uña. **Tienen menos de 24 horas** en el momento del examen.

---

## 4K · Foto: una mano · Foto · Tele

*Para el dibujante: foto de comisaría, con regla milimetrada al lado y número de prueba. El dorso de una mano derecha
sobre una mesa gris. Tres arañazos rojos paralelos, recientes, de unos 4 centímetros, que bajan desde los nudillos.
Grande, que se vea desde el sofá. Al lado, la tirita que llevaba, ya quitada.*

Rótulo recortable: **Arañazos en la mano derecha de Iker Lasa**.

---

## Interrogatorios del capítulo 4 (tele)

### Iker Lasa · segunda vez

**¿Sabía que Ramiro le había denunciado en Ondulia?**
> Me llegó un correo, sí. Pensaba hablarlo con él con calma, el lunes. Era un malentendido.

**¿Cuánto le paga Ondulia?**
> Algo. Lo normal. Para gastos.

**¿Qué compró en la gasolinera?**
> Gasolina. Ya se lo dije.

**¿Qué tiró al contenedor?**
> Basura del coche. Latas, papeles.

*En la tele, junto a su retrato: lleva una tirita grande en el dorso de la mano derecha.*

**¿Qué le pasó en la mano?**
> ¿Esto? Me la pillé con la puerta del coche, el jueves. Una tontería.

**¿Fue a ver a Ramiro esa noche?**
> No. ¿Cuántas veces se lo tengo que decir?

**Careo · si le enseñan el tique** (4F: «Toallitas húmedas», «Surtidor —» o «02:58:14»)
> ...Vale, no eché. Tenía el depósito lleno. Fui a por agua. ¿Ahora es delito comprar agua?

**Careo · si le enseñan el extracto** (4C: «ONDULIA PODCASTS SL», «2.687,10» o «312,44»)
> Cuarenta mil euros en año y medio, sí. ¿Saben lo que se gana en una radio local? Mil quinientos. Y ese hombre quería
> quitármelo todo. Él tenía la marca, el archivo, la gala, el teatro lleno. Y a mí, ni las gracias.

**Careo · si le enseñan el correo de Ondulia o el de Ramiro** (4A o 4B: «reclamación», «2.214,60», «41.380,15»)
> Ramiro no necesitaba ese dinero. Lo hizo para hundirme. Por orgullo.

**Careo · si le enseñan el laboratorio o la mano** (4J: «sangre de Ramiro Alcolea», «paño de microfibra»; 4K o 4J:
«arañazos», «menos de 24 horas»)
> No voy a decir nada más sin mi abogada.


### Adolfo Riaño · segunda vez

**¿Dónde estaba de verdad a las dos de la madrugada?**
> En casa, sí, pero no durmiendo: en una videollamada con Cinabrio y sus socios de México. Les dije «durmiendo» porque
> firmé un papel de confidencialidad, y porque no quería que se supiera que la venta estaba atascada. Pidan el acta a su
> abogado.

**¿Ramiro estaba encantado con la venta?**
> No. Se negaba a ceder la marca, y sin la marca la venta se iba al garete. Pero yo no mato a nadie por una venta: le
> habría convencido. A Ramiro se le convencía con tiempo y con jamón.

**¿Qué pensaba Cinabrio de Iker?**
> Que era el futuro. Lo querían para las noches en junio, cuando Ramiro se jubilara. Por el pódcast: decían que tenía
> «audiencia propia».

**¿Sabía que Iker cobraba el pódcast?**
> No. Me juró que era promoción gratis para la radio. Si llego a saberlo...

**¿Cuándo leyó el mensaje de Ramiro de las 02:20?**
> A las siete y doce de la mañana. Cuando ya me habían llamado ustedes. Ya estaba muerto.

### Fermín Ortuño · segunda vez

**¿Cómo se despidió Iker al salir?**
> Muy raro. Se paró en mi mostrador y me dijo: «Las tres menos cuarto, Fermín. Me voy a dormir, que mañana madrugo». En
> doce años nunca me había dicho la hora. Y los sábados no hay programa de mañana.

**¿Notó algo más?**
> Llevaba la mano derecha metida en el bolsillo de la chaqueta todo el rato. Y la mochila apretada contra el pecho, como
> si llevara algo que no quería que se viera.

**¿Subió usted a la segunda planta esa noche?**
> No. Hace dos años que no hago rondas: el edificio tiene alarmas. Me quedo en el mostrador; lo tienen en la cámara.

**¿Cómo llegó Iker a las doce?**
> Normal. Simpático, como siempre. Me trajo un café.

---

## Votación y frase final

Antes de rellenar la frase, cada agente vota en secreto, en su móvil, a uno de los seis sospechosos. La tele enseña los
votos a la vez. Luego el grupo rellena:

> [ persona ] golpeó a Ramiro con [ objeto ], porque Ramiro lo había denunciado en [ sitio o empresa ].

El cierre del caso (lo que cuenta la jefa al acertar) está en \`SOLUCION.md\`.
`};function Oe(e){let t=Object.keys(De).find(t=>e===t||e.endsWith(`/`+t));if(!t)throw Error(`No está dentro de la página: ${e}`);return De[t]}var ke=(...e)=>e.filter(Boolean).join(`/`).replace(/\/+/g,`/`),Ae=ke,je=e=>e.replace(/\/[^/]*$/,``),Me=e=>String(e);function Ne(e){"@babel/helpers - typeof";return Ne=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},Ne(e)}function Pe(e,t){if(Ne(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(Ne(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function Fe(e){var t=Pe(e,`string`);return Ne(t)==`symbol`?t:t+``}function Ie(e,t,n){return(t=Fe(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var Le=[[[`Ramiro Alcolea Mena`,`Ramiro Alcolea`,`Ramiro`,`señor Alcolea`,`Alcolea`,`RAMIRO`,`R.`],`e:ramiro`],[[`Nuria Sopeña Vidal`,`Nuria Sopeña`,`Nuria`],`e:nuria`],[[`Eloy Garcés Ruiz`,`Eloy Garcés`,`Eloy`,`técnico de guardia`,`Técnico de guardia`],`e:eloy`],[[`Iker Lasa Urrutia`,`Iker Lasa`,`Iker`,`I. Lasa`,`I. LASA URRUTIA`,`ilasa.audio`,`ilasa`,`@ikerlasa`],`e:iker`],[[`ilasa/podcast`],`t:ilasa/podcast`],[[`Adolfo Riaño Castell`,`Adolfo Riaño`,`Adolfo`,`señor Riaño`,`Riaño`],`e:adolfo`],[[`Clara Alcolea Gil`,`Clara Alcolea`,`Clara`,`CLARA`],`e:clara`],[[`Saturnino «Nino» Baños`,`Nino Baños`,`Nino`,`@NinoTaxi112`],`e:nino`],[[`NINO · NO PASAR`],`t:nino · no pasar`],[[`Fermín Ortuño`,`Fermín`],`e:fermin`],[[`Pura Lacasa`,`Pura`,`PURA`],`e:pura`],[[`Merche Ibarra Lacasa`,`Merche Ibarra`,`Merche`],`e:merche`],[[`Maribel Ríos`,`Maribel`],`e:maribel`],[[`Dra. Elena Barrachina`,`Elena Barrachina`],`e:barrachina`],[[`Lorena Mainar`,`Lorena`],`e:lorena`],[[`Rodrigo Seijas`],`e:seijas`],[[`Seijas Abogados`],`t:seijas abogados`],[[`inspectora jefa Pilar Arnedo`,`Pilar Arnedo`],`e:arnedo`],[[`Domingo Peralta`],`e:peralta`],[[`Óscar Villa`],`e:oscar`],[[`Anselmo Pardo`],`e:anselmo`],[[`Toño`],`e:tono`],[[`Rosi`],`e:rosi`],[[`Julián`],`e:julian`],[[`Paqui`],`e:paqui`],[[`Concha`],`e:concha`],[[`agente 11.408`],`t:agente 11.408`],[[`Subinspector Valero`,`subinspector Valero`,`Valero`],`e:valero`],[[`Agente M. Ruiz`,`agente Ruiz`,`Agente Ruiz`,`Ruiz`],`e:ruiz`],[[`agente Pons`,`Agente Pons`,`Pons`],`e:pons`],[[`Firmado: R.`],`e:ruiz`],[[`Radio Valdeoro`,`@RadioValdeoro`],`e:radio-valdeoro`],[[`Comisaría Provincial de Valdeoro`],`t:comisaria provincial`],[[`Valdeoro`],`e:valdeoro`],[[`Calle Platerías 14`,`calle Platerías 14`,`Platerías 14`,`Edificio Platerías 14`],`e:platerias-14`],[[`calle Platerías 15`,`Platerías 15`],`e:platerias-15`],[[`calle Platerías`,`CALLE PLATERÍAS`,`Platerías`],`e:platerias`],[[`Farmacia Ustárroz`,`farmacia de enfrente`,`farmacia`],`e:farmacia`],[[`Lugarnuevo`],`e:lugarnuevo`],[[`La Chantría`],`e:chantria`],[[`Las Eras`],`e:las-eras`],[[`Villacampa`],`e:villacampa`],[[`Ronda Sur`],`e:ronda-sur`],[[`Estación de servicio Ronda Norte`,`gasolinera Ronda Norte`,`gasolinera de la Ronda Norte`,`gasolinera de la Ronda`,`Ronda Norte`,`gasolinera`],`e:gasolinera`],[[`Hospital del Arlas`,`hospital`],`e:hospital`],[[`habitación 412`],`t:habitacion 412`],[[`traumatología`],`t:traumatologia`],[[`lavandería del hospital`,`lavandería`],`t:lavanderia`],[[`Teatro Principal`,`Principal`,`Princ...`],`e:teatro`],[[`Hojaldres del Arlas`,`obrador`],`e:obrador`],[[`polígono Cantarranas`,`Polígono Cantarranas`,`polígono de Cantarranas`,`Cantarranas`],`e:cantarranas`],[[`nave 14`],`t:nave 14`],[[`línea de hojaldre`],`t:linea de hojaldre`],[[`embalse del Arlas`],`t:embalse del arlas`],[[`río Arlas`,`Arlas`],`e:arlas`],[[`LOCUTORIO 1`,`Locutorio 1`,`locutorio 1`,`locutorio`],`e:locutorio-1`],[[`LOCUTORIO 2`,`Locutorio 2`,`locutorio 2`],`e:locutorio-2`],[[`locutorios`],`t:locutorios`],[[`PRODUCCIÓN`,`Producción`,`producción`],`e:produccion`],[[`SALA TÉCNICA`,`Sala técnica`,`sala técnica`],`e:sala-tecnica`],[[`CABINA DE EDICIÓN`,`Cabina de edición`,`cabina de edición`,`cabina`],`e:cabina`],[[`cabinas`],`t:cabinas`],[[`COCINITA`,`cocinita`,`cocina`],`e:cocina`],[[`ASEO`,`aseo del portal`,`aseo`],`e:aseo`],[[`RECEPCIÓN`,`recepción`],`t:recepcion`],[[`DESPACHO DIRECCIÓN`,`despacho de dirección`,`despacho del director`,`despacho`],`t:despacho`],[[`PASILLO`,`pasillo`],`e:pasillo`],[[`portal`],`e:portal`],[[`mostrador del vigilante`,`mostrador`],`e:mostrador`],[[`ESCALERA PRINCIPAL`,`escalera principal`],`t:escalera principal`],[[`ESCALERA DE SERVICIO`,`escalera de servicio`],`t:escalera de servicio`],[[`puerta trasera`,`puerta de atrás`,`salida de emergencia`,`Sensor de la puerta trasera`],`e:puerta-trasera`],[[`puerta de la calle`],`t:puerta de la calle`],[[`APARCAMIENTO DE ATRÁS`,`aparcamiento de atrás`,`aparcamiento trasero`,`aparcamiento`],`e:aparcamiento`],[[`segunda planta`,`2.ª planta`],`t:segunda planta`],[[`primera planta`,`1.ª planta`,`gestoría`],`t:primera planta`],[[`Madrid`],`t:madrid`],[[`Ciudad de México`,`México`],`t:mexico`],[[`Plaza`],`e:plaza-red`],[[`Navidad`],`t:navidad`],[[`Gala de los treinta años`,`gala de los treinta años`,`Gala`,`gala`],`t:gala`],[[`Lo mejor de Hasta que amanezca`],`e:podcast`],[[`Hasta que amanezca`,`HASTA QUE AMANEZCA`,`#HastaQueAmanezca`],`e:programa`],[[`Buenos días, Valdeoro`],`t:buenos dias valdeoro`],[[`Derechos · Ondulia Pódcasts`,`ONDULIA PODCASTS SL`,`Ondulia Pódcasts`,`Ondulia`],`e:ondulia`],[[`Reclamación de derechos`,`reclamación de derechos`,`Reclamación`,`reclamación`],`e:reclamacion`],[[`Cinabrio Media`,`Cinabrio`],`e:cinabrio`],[[`la marca NO`],`t:la marca no`],[[`Antena Pro`],`t:antena pro`],[[`DIARIO DEL ARLAS`,`Diario del Arlas`],`t:diario del arlas`],[[`Caja Rural del Arlas`],`t:caja rural`],[[`Seguridad Arlas`],`t:seguridad arlas`],[[`Informática Arlas, S. L.`,`Informática Arlas`],`t:informatica arlas`],[[`Instituto de Medicina Legal de Valdeoro`],`t:medicina legal`],[[`Los Lunes Largos`],`t:los lunes largos`],[[`La casa del viento`],`t:la casa del viento`],[[`Pequeña de mar`],`t:pequena de mar`],[[`El último guarda del embalse`,`ENTREVISTA guarda embalse (22 min)`],`t:entrevista guarda`],[[`HQA 27-11`,`HQA`],`t:hqa`],[[`Farmacias de guardia`],`t:farmacias de guardia`],[[`GALA 30 AÑOS`],`t:gala 30 anos`],[[`EN ANTENA`],`t:en antena`],[[`ralcolea / Lechuza96`,`Lechuza96`],`e:contrasena`],[[`ralcolea`],`t:ralcolea`],[[`nsopena`],`t:nsopena`],[[`SAMU`],`t:samu`],[[`Zeta 23`],`t:zeta 23`],[[`POLICÍA NACIONAL`,`Policía Nacional`],`t:policia nacional`],[[`Policía Científica`,`Científica`],`t:cientifica`],[[`Grupo de Homicidios`],`t:homicidios`],[[`WhatsApp`],`t:whatsapp`],[[`juzgado de guardia`],`t:juzgado`],[[`Antena de Plata 2009`,`Antena de Plata`,`Trofeo con base negra`,`base de mármol negro`,`mármol negro`,`base negra`,`trofeos`,`trofeo`],`e:trofeo`],[[`8 × 8 centímetros`,`8 × 8`],`e:trofeo`],[[`marca en el polvo`,`cuadrado limpio`],`t:marca en el polvo`],[[`P14_pura_aniv_corte.wav`],`t:p14`],[[`P15_despedida_R_03.wav`],`t:p15`],[[`P16_borrador`],`t:p16`],[[`Ep. 14`],`t:p14`],[[`Ep. 15`],`t:p15`],[[`Ep. 13`],`t:ep. 13`],[[`Seat León gris`,`Seat gris`,`León gris`,`Seat`,`4417 KHD`],`e:coche-eloy`],[[`Toyota Corolla blanco`,`Toyota blanco`,`Toyota`,`8821 JZB`],`e:coche-ramiro`],[[`Audi A6 negro`,`Audi`,`2290 LMV`],`e:coche-adolfo`],[[`Renault Clio azul`,`Clio azul`,`Clio`],`e:clio`],[[`taxi 112`,`taxi blanco`,`taxi`,`taxista`,`licencia: 112`,`licencia 112`],`e:taxi`],[[`coche`,`coches`],`e:coche`],[[`anorak rojo`],`e:anorak-rojo`],[[`mochila`],`e:mochila`],[[`chaqueta oscura`,`chaqueta`],`t:chaqueta`],[[`taza de café`,`taza`,`Taza de café`],`e:taza`],[[`café`],`t:cafe`],[[`auriculares`,`Auriculares en el suelo`],`t:auriculares`],[[`cascos de la centralita`,`cascos`],`t:cascos`],[[`mesa de mezclas`,`Mesa de mezclas`],`e:mesa`],[[`1 · Micro de Ramiro`,`1 · Micrófono de Ramiro`,`Canal 1`,`canal 1`],`e:canal-1`],[[`5 · Teléfono`,`Canal 5`,`canal 5`,`canal del teléfono`],`e:canal-5`],[[`9 · Automatización`,`Canal 9`,`canal 9`],`e:canal-9`],[[`automatización`,`Automatización`],`e:automatizacion`],[[`centralita`],`e:centralita`],[[`micrófono`,`micro`],`t:microfono`],[[`monitor`],`t:monitor`],[[`pósit`],`t:posit`],[[`persiana del cristal`,`Persiana bajada`,`persiana`],`t:persiana`],[[`estantería`],`t:estanteria`],[[`calendario de pared`,`Calendario: gala el 8`,`calendario`],`t:calendario`],[[`Cuerpo de Ramiro`],`e:ramiro`],[[`sábana`],`t:sabana`],[[`diplomas`],`t:diplomas`],[[`libreta`],`e:libreta`],[[`grabadora`],`t:grabadora`],[[`pilas`],`t:pilas`],[[`botella`],`t:botella`],[[`llaves`,`llave`],`e:llave`],[[`con llave`],`t:con llave`],[[`gancho`],`t:gancho`],[[`barra`],`t:barra`],[[`toallitas húmedas`,`Toallitas húmedas`,`toallitas`],`t:toallitas`],[[`Surtidor`,`surtidores`,`gasolina`],`t:gasolina`],[[`Agua`,`agua`],`t:agua`],[[`pañuelos de papel`,`pañuelos`],`t:panuelos`],[[`paño de microfibra`,`paño`],`e:pano`],[[`bolsa de plástico atada`,`bolsa de plástico`,`Bolsa`,`bolsa`],`e:bolsa`],[[`contenedor`,`cubo grande`,`cubo`],`e:contenedor`],[[`papelera`],`t:papelera`],[[`caja de pañuelos de papel`,`caja de pañuelos`],`t:caja de panuelos`],[[`tirita`],`t:tirita`],[[`Arañazos en la mano derecha de Iker Lasa`,`tres arañazos paralelos`,`tres arañazos rojos paralelos`,`arañazos`,`Tres arañazos`],`e:aranazos`],[[`mano derecha`],`t:mano derecha`],[[`sangre de Ramiro Alcolea`,`sangre de Ramiro`],`e:sangre-ramiro`],[[`menos de 24 horas`],`t:menos de 24 horas`],[[`piel bajo las uñas`,`Piel bajo las uñas de Ramiro`,`Bajo las uñas de la mano derecha`],`e:unas`],[[`ADN`],`t:adn`],[[`Luminol positivo`,`luminol`],`t:luminol`],[[`polvo de mármol negro`],`t:polvo de marmol`],[[`regla milimetrada`],`t:regla`],[[`uniforme`],`t:uniforme`],[[`gotero`],`t:gotero`],[[`sensor de movimiento`],`e:sensor`],[[`tercera ventana`,`La tercera ventana`,`la tercera empezando por la izquierda`,`Esa misma ventana, la tercera`,`ventana 3`],`e:ventana-3`],[[`ventana 1`],`t:ventana 1`],[[`ventana 2`],`t:ventana 2`],[[`ventana 4`],`t:ventana 4`],[[`tarjeta`],`t:tarjeta`],[[`correo`],`t:correo`],[[`pódcast`,`pódcasts`],`e:podcast-palabra`],[[`anuncios`],`t:anuncios`],[[`marca`],`t:marca`],[[`plataforma`],`t:plataforma`],[[`videollamada`],`t:videollamada`],[[`nómina`,`Nómina Radio Valdeoro`],`t:nomina`],[[`Cuota hipoteca`,`hipoteca`],`t:hipoteca`],[[`Cuota préstamo coche`],`t:prestamo coche`],[[`churros`,`Docena de churros`,`docena de churros`,`caja de churros vacía`],`e:churros`],[[`azúcar en el bigote`],`e:azucar-bigote`],[[`azúcar`],`t:azucar`],[[`churrería La Ronda`],`t:churreria`],[[`nevera`],`t:nevera`],[[`Estoy abajo`],`t:estoy abajo`],[[`parece primavera`],`t:parece primavera`],[[`noche de cierzo`,`cierzo`],`t:cierzo`],[[`desde el miércoles`],`t:desde el miercoles`],[[`Tengo visita`],`t:tengo visita`],[[`Apertura desde dentro`],`t:apertura desde dentro`],[[`Apertura desde fuera`],`t:apertura desde fuera`]],Re=`(?:uno|una|un|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|trece|catorce|quince|dieciséis|veinte|veintiuno|veintidós|treinta|cuarenta|cincuenta|sesenta|setenta|ochenta|noventa|cien|ciento|doscientos|seiscientos|mil)`,ze=`(?:años|año|minutos|minuto|metros|metro|euros|días|horas|hora|segundos|semanas|noches|veces|meses|personas|kilos|líneas|plazas|ventanas|trofeos|diplomas|llaves|centímetros|críos|hijos|paquetes|cosas|puestos|mil euros)`,Be=`(?:las|la) (?:una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce)(?: y (?:cuarto|media|diez|veinte|cuarenta|pico|cinco))?(?: menos (?:cuarto|cinco|diez|veinte|veinticinco|tres))?(?: en punto)?`,_=`(?<![\\p{L}\\p{N}@#_/.])`,v=`(?![\\p{L}\\p{N}_])`,Ve=e=>e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`),He=e=>{let[t,n]=e.split(`:`);return`h:${t.padStart(2,`0`)}:${n}`},Ue=[...Le.flatMap(([e,t])=>e.map(e=>{let n=/^\p{Ll}/u.test(e)?`(?:${Ve(e)}|${Ve(e[0].toUpperCase()+e.slice(1))})`:Ve(e);return{re:RegExp(`${_}${n}${/[\p{L}\p{N}]$/u.test(e)?v:``}`,`gu`),clave:()=>t}})),{re:RegExp(`${_}\\d{1,2} de (?:enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)(?: de \\d{4})?${v}`,`gu`),clave:e=>`d:${g(e)}`},{re:RegExp(`${_}(?:[Ll]unes|[Mm]artes|[Mm]iércoles|[Jj]ueves|[Vv]iernes|[Ss]ábado|[Dd]omingo)(?: \\d{1,2}(?:-\\d{1,2})?(?![:\\d]))?${v}`,`gu`),clave:e=>`t:${g(e)}`},{re:RegExp(`${_}\\d{1,2}:\\d{2}(?::\\d{2})?${v}`,`gu`),clave:He},{re:RegExp(`${_}\\d{1,2}-\\d{1,2}(?:-\\d{2,4})?${v}`,`gu`),clave:e=>`d:${e}`},{re:RegExp(`${_}(?:PC|LOC|PROD|DIR)-\\d+${v}`,`gu`),clave:e=>`t:${e.toLowerCase()}`},{re:RegExp(`${_}P\\d{2}(?:_\\w+(?:\\.wav)?)?${v}`,`gu`),clave:e=>`t:${e.toLowerCase()}`},{re:/\*{4} \d{4}/gu,clave:e=>`t:${e}`},{re:RegExp(`${_}\\d{4} [A-Z]{3}${v}`,`gu`),clave:e=>`t:${e}`},{re:RegExp(`${_}(?:[Ll]ínea|[Pp]laza|[Cc]anal|[Vv]entana|[Hh]abitación|[Ll]icencia|[Nn]ave|[Ee]pisodio) \\d+${v}`,`gu`),clave:e=>/^plaza 2$/i.test(e)?`e:coche-eloy`:`t:${g(e)}`},{re:RegExp(`${_}[+−-]?\\d+(?:[.,]\\d+)*(?: ?(?:€|%|min|minutos|metros|centímetros|kilos|años|horas|segundos|días|litros|paquetes|suscriptores|episodios|me gusta|personas|semanas|millones))?(?![\\p{L}\\p{N}_])`,`gu`),clave:e=>{let t=e.replace(/^[+−-]/,``).replace(/\s*€$/,``);return/,\d\d$/.test(t)?`m:${t}`:`t:${g(t)}`}},{re:RegExp(`${_}${Be}${v}`,`gu`),clave:e=>`t:${g(e)}`},{re:RegExp(`${_}${Re}(?: y ${Re})?(?: mil)? ${ze}${v}`,`giu`),clave:e=>`t:${g(e)}`}];function We(e){let t=[];for(let n of Ue){n.re.lastIndex=0;for(let r=n.re.exec(e);r;r=n.re.exec(e))r[0].trim()?t.push({ini:r.index,fin:r.index+r[0].length,clave:n.clave(r[0])}):n.re.lastIndex++}t.sort((e,t)=>e.ini-t.ini||t.fin-t.ini-(e.fin-e.ini));let n=[],r=0;for(let e of t)e.ini<r||(n.push(e),r=e.fin);return n}var Ge=class{constructor(){Ie(this,`todos`,new Map),Ie(this,`cuenta`,new Map)}nuevo(e,t,n){let r=(this.cuenta.get(e)??0)+1;this.cuenta.set(e,r);let i=`${e}.${r}`;return this.todos.set(i,{id:i,texto:t.trim(),clave:n,doc:e}),i}marcar(e,t){let n=[];for(let r of e){if(r.r){n.push(r);continue}let e=0;for(let i of We(r.t)){i.ini>e&&n.push({...r,t:r.t.slice(e,i.ini)});let a=r.t.slice(i.ini,i.fin);n.push({...r,t:a,r:this.nuevo(t,a,i.clave)}),e=i.fin}e<r.t.length&&n.push({...r,t:r.t.slice(e)})}return ye(n)}entero(e,t){let n=We(e),r=n.length===1&&n[0].ini===0&&n[0].fin===e.length?n[0].clave:`t:${g(e)}`;return[{t:e,r:this.nuevo(t,e,r)}]}},Ke=Ae(je(Me(import.meta.url)),`..`,`..`),qe={nuria:`Productora`,eloy:`Técnico, noche`,iker:`Las mañanas`,adolfo:`Director`,clara:`Hija`,nino:`Taxista, oyente`,fermin:`Vigilante`,valero:`Subinspector`,ruiz:`Agente`,pons:`Agente`},Je=[[/^Nuria/,`nuria`],[/^Eloy/,`eloy`],[/^Iker/,`iker`],[/^Adolfo/,`adolfo`],[/^Clara/,`clara`],[/^Nino/,`nino`],[/^Fermín/,`fermin`],[/[Vv]alero/,`valero`]],Ye=[[`quién los trajo`,`quién se los comió`],[`la hora`,`la llamada`,`quién mintió`],[`la hora`,`quién abrió`,`dónde estaba`],[`la hora`,`desde dónde`,`de quién era el pódcast`],[`quién`,`con qué`,`dónde lo había denunciado`]];function Xe(e,t){let n=`#`.repeat(t)+` `,r=[];for(let t of e)t.startsWith(n)?r.push({titulo:t.slice(n.length).trim(),cuerpo:[]}):r.length&&r[r.length-1].cuerpo.push(t);return r}var Ze=e=>e.trim().replace(/^\|/,``).replace(/\|$/,``).split(`|`).map(e=>e.trim());function Qe(e){let t=[],n=new Set,r=0,i=[],a=`p`,o=()=>{let e=i.join(` `),n=e.indexOf(`Para el dibujante`);n>0&&(e=e.slice(0,n).trimEnd()+(e.startsWith(`*`)?`*`:``)),i.length&&t.push({k:a,tr:ve(e)}),i=[],a=`p`};for(;r<e.length;){let s=e[r].trim();if(!s||s===`---`)o(),r++;else if(s.startsWith(`*Para el dibujante`))for(o();r<e.length&&e[r].trim();)r++;else if(/^\*\*Página \d+\*\*$/.test(s))o(),t.length&&n.add(t.length),r++;else if(s.startsWith("```")){o();let n=[];for(r++;r<e.length&&!e[r].trim().startsWith("```");)n.push(e[r++]);r++,t.push({k:`pre`,t:n.join(`
`)})}else if(s.startsWith(`|`)){o();let n=[];for(;r<e.length&&e[r].trim().startsWith(`|`);)n.push(Ze(e[r++]));let i=n.findIndex(e=>e.every(e=>/^:?-+:?$/.test(e))),a=i===1?n[0]:null,s=n.filter((e,t)=>t!==i&&(i!==1||t!==0));a&&a.every(e=>!e)&&(a=null),t.push({k:`tabla`,cab:a?a.map(ve):null,filas:s.map(e=>e.map(ve))})}else if(s.startsWith(`### `))o(),t.push({k:`h`,tr:ve(s.slice(4))}),r++;else if(s.startsWith(`>`)){let t=s.replace(/^>\s?/,``);a!==`cita`&&o(),a=`cita`,t?i.push(t):(o(),a=`cita`),r++,(r>=e.length||!e[r].trim().startsWith(`>`))&&o()}else if(/^- /.test(s)||/^\d+\. /.test(s)){for(o(),a=`li`,i.push(s.replace(/^- /,``)),r++;r<e.length&&/^\s{2,}\S/.test(e[r])&&!/^\s*[-|>]/.test(e[r]);)i.push(e[r++].trim());o()}else s.startsWith(`**`)&&i.length&&o(),i.push(s),r++}return o(),{bloques:t,cortes:n}}function $e(e,t,n){return e.map(e=>{if(e.k===`pre`)return e;if(e.k===`tabla`){let r=e.cab?.map(e=>e.map(e=>e.t).join(``))??[];return{k:`tabla`,cab:e.cab?e.cab.map(e=>t.marcar(e,n)):null,filas:e.filas.map(e=>e.map((e,i)=>{let a=e.map(e=>e.t).join(``);return/^\d{1,2}$/.test(a)&&r[i]&&!/hora|entra|sale/i.test(r[i])?t.entero(`${r[i]} ${a}`,n).map(e=>({...e,t:a,rt:e.t})):t.marcar(e,n)}))}}return{k:e.k,tr:t.marcar(e.tr,n)}})}function et(e,t){return/^Foto/.test(t)?`foto`:/^Cámara/.test(t)?`camara`:/^Plano/.test(t)?`plano`:`texto`}function tt(e,t,n,r){let i=t.split(` · `),a=i[0],o=i[2]??``,s=i[3]===`Tele`||/tele/i.test(o)?`tele`:`movil`,c=o.replace(/\s*\(.*\)$/,``).replace(/,.*$/,``).trim(),l=et(a,c),{bloques:u,cortes:d}=Qe(n),f={id:a,cap:e,titulo:i[1],tipo:c,donde:s,forma:l,paginas:[]};if(l===`foto`||l===`camara`){let e=u.find(e=>e.k===`tabla`),t=u.filter(t=>t!==e),n=[];for(let t of e?.filas??[]){let e=t[0].map(e=>e.t).join(``);if(l===`foto`){let i=t[2]?.map(e=>e.t).join(``)??``;n.push({n:e,ve:r.marcar(t[1],a),rot:i.split(`; `).map(e=>r.entero(e,a))})}else n.push({n:e,ve:[...r.entero(e,a),{t:` `},...r.marcar(t[1],a)]})}let i=[];for(let e of t)if(e.k===`p`&&/^Rótulo recortable:/.test(e.tr.map(e=>e.t).join(``))){let t=e.tr.find(e=>e.b)?.t??``;n.push({n:`1`,ve:[],rot:[r.entero(t,a)]})}else i.push(...$e([e],r,a));f.elementos=n;let o=[...i.filter(e=>e.k!==`p`||!e.tr.some(e=>e.i)||!0)],s=n.map(e=>l===`foto`?{k:`li`,tr:[...n.length>1?[{t:`${e.n}. `,b:1}]:[],...(e.rot??[]).flatMap((e,t)=>t?[{t:`; `},...e]:e),...e.ve.length?[{t:`. `},...e.ve]:[]]}:{k:`li`,tr:e.ve});return f.paginas=Te([...o.filter(e=>e.k!==`p`||!/^Nota/.test(e.tr.map(e=>e.t).join(``))),...s,...o.filter(e=>e.k===`p`&&/^Nota/.test(e.tr.map(e=>e.t).join(``)))]),f}if(l===`plano`){let e=u.filter(e=>e.k!==`pre`);return f.elementos=[[`Ventana 1`,`Aseo`],[`Ventana 2`,`Cocinita`],[`Ventana 3`,`Cabina de edición (PC-07)`],[`Ventana 4`,`Escalera de servicio → puerta trasera`],[`Pasillo`,`Locutorio 2 (sin ventanas)`],[`Pasillo`,`Locutorio 1 (LOC-1), sin ventanas, persiana al pasillo`],[`Calle Platerías`,`Recepción`],[`Calle Platerías`,`Despacho dirección (DIR-1)`],[`Calle Platerías`,`Sala técnica (PC-04)`],[`Calle Platerías`,`Producción (PROD-1)`],[`Portal`,`Escalera principal`]].map(([e,t])=>({n:e,ve:r.marcar([{t:`${e}: ${t}`}],a)})),f.paginas=Te([...f.elementos.map(e=>({k:`li`,tr:e.ve})),...$e(e,r,a)]),f}return f.paginas=Te($e(u,r,a),d),f}function nt(e,t,n){let r=[];for(let i of Xe(t,3))r.push(rt(e,i.titulo,i.cuerpo,n));return r}function rt(e,t,n,r){let i=Je.find(([e])=>e.test(t))?.[1]??`x`,[a]=t.replace(/^Interrogatorio de práctica: /,``).replace(/\s*\(tele\)$/,``).split(` · `),o={id:i,nombre:a.replace(/^subinspector/,`Subinspector`),papel:qe[i]??``,cap:e,preguntas:[],careos:[]},s=`I${e}-${i}`,c=0,l=()=>{let e=[];for(;c<n.length&&!n[c].trim().startsWith(`>`);)c++;for(;c<n.length&&n[c].trim().startsWith(`>`);)e.push(n[c++]);let{bloques:t}=Qe(e);return Te($e(t,r,s))};for(;c<n.length;){let t=n[c].trim();if(t.startsWith(`**Careo`)){c++,o.careos.push({id:`${e}.${i}.c${o.careos.length}`,a:l()});continue}let a=t.match(/^\*\*(.+)\*\*$/);if(a){c++,o.preguntas.push({id:`${e}.${i}.p${o.preguntas.length}`,q:a[1],a:l()});continue}let u=t.match(/^\*En la tele, junto a su retrato: (.+)\*$/);u&&(o.nota=r.marcar([{t:u[1].charAt(0).toUpperCase()+u[1].slice(1)}],s)),c++}return o}function it(e){return e.filter(e=>e.trim().startsWith(`>`)).map(e=>e.trim().replace(/^>\s?/,``)).join(`
`).replace(/([^\n])\n(?=[^\n])/g,`$1 `)}function at(e){let t=[],n=0;for(let r of e.replace(/\*\*/g,``).split(/(\[ [^\]]+ \])/))/^\[ .+ \]$/.test(r)?t.push(n++):r&&t.push(r);return{partes:t,huecos:[]}}var ot=e=>{let t=e.match(/^(\p{L}+ \d+), (\d{2}:\d{2})/u);return t?`${t[1].charAt(0).toUpperCase()}${t[1].slice(1)} · ${t[2]}`:e},st=null;function ct(){if(st)return st;let e=new Ge,t=e=>Oe(ke(Ke,e),`utf8`).split(`
`),n=Xe(t(`CASO.md`),2),r=Te(it(n.find(e=>e.titulo.startsWith(`La premisa`)).cuerpo).split(`
`).filter(Boolean).map(e=>({k:`p`,tr:ve(e)}))),i=n.find(e=>e.titulo.startsWith(`Los sospechosos`)).cuerpo.filter(e=>/^\| \d/.test(e)).map(e=>{let t=Ze(e),n=t[1].replace(/\*\*/g,``).replace(/, \d+$/,``),r=Je.find(([e])=>e.test(n.replace(/^Saturnino «Nino»/,`Nino`)))[1];return{id:r,nombre:n.replace(`Saturnino «Nino» Baños`,`Nino Baños`).split(` `).slice(0,2).join(` `),papel:qe[r],info:`${t[2]}. ${t[3]}`}}),a=Xe(n.find(e=>e.titulo===`Los capítulos`).cuerpo,3),o=[];{let n=Xe(t(`pruebas-texto/cap0.md`),2),a=n.find(e=>e.titulo.startsWith(`Lo que dice la inspectora`)).cuerpo,s=[];for(let e of a)/^\d+\. /.test(e)?s.push(e.replace(/^\d+\. /,``).trim()):e.trim()&&s.length&&(s[s.length-1]+=` `+e.trim());let c=Xe(n.find(e=>e.titulo.startsWith(`Los papeles de práctica`)).cuerpo,3).map(t=>tt(0,t.titulo,t.cuerpo,e)),l=n.find(e=>e.titulo.startsWith(`Interrogatorio de práctica`)),u=rt(0,l.titulo,l.cuerpo,e),d=n.find(e=>e.titulo.startsWith(`La frase de práctica`)).cuerpo,f=at(it(d));f.huecos=Ye[0];let p=d.join(`
`),ee=p.match(/con\s+una\s+risa:\s*«([^»]+)»/)[1].replace(/\s+/g,` `),m=p.match(/\*\*Cierre:\*\* «([\s\S]+?)»\s*$/m)[1].replace(/\s+/g,` `);o.push({n:0,titulo:`Los churros del lunes`,momento:`De práctica`,apertura:[],docs:c,personajes:[u],frase:f}),st={caps:o,recortes:e.todos,sospechosos:i,premisa:r,practica:{pasos:s.map(e=>e.replace(/^«|»$/g,``)),caras:[{id:`valero`,nombre:`Subinspector Valero`,papel:`Subinspector`,info:`Jura que él no ha sido.`},{id:`ruiz`,nombre:`Agente Ruiz`,papel:`Agente`,info:`Turno de mañana.`},{id:`pons`,nombre:`Agente Pons`,papel:`Agente`,info:`Turno de mañana.`}],risa:ee,cierre:m},docs:new Map}}for(let n=1;n<=4;n++){let r=Xe(t(`pruebas-texto/cap${n}.md`),2),i=r.find(e=>e.titulo.startsWith(`Apertura`)),s=[],c=[];for(let t of r)/^\d[A-Z] · /.test(t.titulo)?s.push(tt(n,t.titulo,t.cuerpo,e)):t.titulo.startsWith(`Interrogatorios`)&&(c=nt(n,t.cuerpo,e));let l=a.find(e=>e.titulo.startsWith(`Capítulo ${n} `)),[,u,d]=l.titulo.split(` · `),f=[];l.cuerpo.forEach((e,t)=>{e.startsWith(`>`)&&(t>0&&l.cuerpo[t-1].startsWith(`>`)?f[f.length-1].push(e):f.push([e]))});let p=at(it(f[f.length-1]));p.huecos=Ye[n];let ee=it(i.cuerpo);o.push({n,titulo:u.replace(/[«»]/g,``),momento:ot(d),apertura:Te(ee.split(`
`).filter(Boolean).map(e=>({k:`p`,tr:ve(e)}))),docs:s,personajes:c,frase:p})}for(let e of o)for(let t of e.docs)st.docs.set(t.id,t);return st}var lt=`la-comisaria-de-noche-no-mires`,ut=e=>e.map((e,t)=>e^lt.charCodeAt(t%30)^t*7&255);function dt(e){return new TextDecoder().decode(ut(new Uint8Array(Buffer.from(e,`base64`))))}var ft=null;function y(){return ft??(ft=JSON.parse(dt(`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`)))}function pt(e,t,n){let r=0;for(let i of e){let e=i.match(/^(\d[A-Z]):(.+)$/);e?e[1]===t&&(e[2]===`*`||e[2]===n)&&(r=Math.max(r,2)):i===n&&(r=Math.max(r,1))}return r}var mt=[{nombre:`Verde`,hex:`#00936c`},{nombre:`Ámbar`,hex:`#d99400`},{nombre:`Azul`,hex:`#1f6fb8`},{nombre:`Rosa`,hex:`#c2689e`},{nombre:`Morada`,hex:`#6b3fa8`},{nombre:`Roja`,hex:`#cf4f12`}],ht={lectura:3e5,ronda:3e4,rondaPractica:2e4,respuesta:1e4,salaLibre:2e4,votacion:45e3,aviso:9e3,pista:6e4,carrusel:2e4,subido:9e3},gt=`¿Y eso qué tiene que ver conmigo?`,_t=`No voy a decir nada más sin mi abogado.`,vt=`La jueza no lo ve claro.`;function yt(e){let t=e>>>0||1;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function bt(e,t){let n=[...e];for(let e=n.length-1;e>0;e--){let r=Math.floor(t()*(e+1));[n[e],n[r]]=[n[r],n[e]]}return n}var b=()=>ct(),x=e=>b().caps[e.cap],S=e=>e.parejas.filter(e=>!e.ido).sort((e,t)=>e.orden-t.orden),C=e=>S(e).filter(e=>e.conectada),w=(e,t)=>e.parejas.find(e=>e.id===t),T=(e,t)=>{let n=w(e,t);return n?`Pareja ${mt[n.color].nombre}`:``};function xt(e){return e.cap===0&&e.fase!==`final`?b().practica.caras:b().sospechosos}function E(e){return x(e).personajes}function St(e){return b().caps[e].docs.filter(e=>e.donde===`movil`)}function Ct(e){return b().caps[e].docs.filter(e=>e.donde===`tele`)}function wt(e){let t=e.match(/^I(\d)-(\w+)$/);if(t)return`${b().caps[+t[1]].personajes.find(e=>e.id===t[2])?.nombre.split(` `)[0]??t[2]} · interr.`;let n=b().docs.get(e);return n?`${e} · ${n.titulo.replace(/^[«"]/,``).split(/[ :·,»]/)[0].toLowerCase()}`:e}function Tt(e,t,n){let r=b().docs.get(n);return!r||r.cap>e.cap||r.cap===0&&e.cap>0?!1:r.donde===`tele`||e.reparto[n]===t||e.vistos.includes(n)}function Et(e,t){let n=e.paginas.findIndex(e=>JSON.stringify(e).includes(`"r":"${t}"`));return Math.max(0,n)}function Dt(e,t){let n=b().recortes.get(t);if(!n)return!1;let r=n.doc.match(/^I(\d)-(\w+)$/);if(!r)return!1;let i=b().caps[+r[1]].personajes.find(e=>e.id===r[2]);if(!i)return!1;let a=e=>JSON.stringify(e).includes(`"r":"${t}"`);return e.dichas.some(e=>{if(e.persona!==i.id||e.cap!==i.cap)return!1;let t=i.preguntas.find(t=>t.id===e.ref)??i.careos.find(t=>t.id===e.ref);return!!t&&a(t.a)})||!!i.nota&&e.cap===i.cap&&e.sala.persona===i.id&&i.nota.some(e=>e.r===t)}function Ot(e,t,n={}){return{v:1,semilla:e,fase:`espera`,antes:null,cap:0,paso:0,pag:0,parejas:[],jefa:null,sig:1,reparto:{},encargos:{},vistos:[],tablon:[],sigFicha:1,mesa:null,sala:{persona:null,ultima:t,cola:[],actual:null,desde:0},dichas:[],hechos:[],fallosCareo:{},frase:null,fallos:[0,0,0,0,0],rellenados:[[],[],[],[],[]],bien:null,pistas:{},votacion:null,pistaMesa:null,acusacion:null,mintio:[],ronda:null,plazo:null,pausa:null,aviso:null,carrusel:{i:0,desde:t},elegida:null,t:{inicio:t,caps:[],fases:{},desde:t,pillan:0,noPillan:0,pistas:0},tiempos:{...ht,...n}}}function kt(e,t,n,r){if(/https?:|www\.|\.(com|es|net|org)\b/i.test(t))return`Una dirección web no vale como nombre`;if(S(e).length>=6)return`Ya hay 6 móviles: juntaos en parejas o tríos`;let i=new Set(S(e).map(e=>e.color)),a=0;for(;i.has(a);)a++;let o={id:`p${e.sig++}`,nombres:t.trim().slice(0,40),color:a,orden:e.parejas.length?Math.max(...e.parejas.map(e=>e.orden))+1:0,conectada:!0,ido:!1,bot:n,leido:!1,abrio:!1,st:{preguntas:0,careos:0,tele:0,clavados:0}};return e.parejas.push(o),(!e.jefa||!w(e,e.jefa)?.conectada||w(e,e.jefa)?.ido||w(e,e.jefa)?.ayudante)&&(e.jefa=jt(e)),e.fase!==`espera`&&e.fase!==`retomar`&&It(e,o.id),o}function At(e,t,n){let r=w(e,t);r&&(r.conectada=n,!n&&e.jefa===t&&(e.jefa=jt(e)),n&&!w(e,e.jefa)?.conectada&&(e.jefa=jt(e)))}function jt(e){let t=S(e),n=t.find(t=>t.id===e.jefa);return n&&n.conectada&&!n.bot&&!n.ayudante?n.id:(t.find(e=>e.conectada&&!e.bot&&!e.ayudante)??t.find(e=>e.conectada&&!e.bot)??t.find(e=>e.conectada)??n??t[0])?.id??null}function Mt(e,t){let n=w(e,t);if(n&&!n.ido){n.ido=!0,e.fase===`espera`&&(e.parejas=e.parejas.filter(e=>e!==n));for(let[n,r]of Object.entries(e.reparto))r===t&&Nt(e,n);for(let[n,r]of Object.entries(e.encargos))r===t&&Pt(e,n);e.sala.cola=e.sala.cola.filter(e=>e.pareja!==t),e.frase?.portavoz===t&&(e.frase.portavoz=Ht(e)),e.jefa===t&&(e.jefa=jt(e)),e.ronda&&(e.ronda.orden=e.ronda.orden.filter(n=>n!==t||e.ronda.orden[e.ronda.i]===n))}}var D=(e,t,n)=>Object.entries(e.reparto).filter(([e,r])=>r===t&&b().docs.get(e)?.cap===n).length;function Nt(e,t){let n=b().docs.get(t).cap,r=S(e);if(!r.length)return;let i=[...r].sort((t,r)=>D(e,t.id,n)-D(e,r.id,n)||t.orden-r.orden)[0];e.reparto[t]=i.id}function Pt(e,t){let n=S(e);if(!n.length)return;let r=t=>Object.values(e.encargos).filter(e=>e===t).length,i=[...n].sort((t,n)=>D(e,t.id,e.cap)+r(t.id)-(D(e,n.id,e.cap)+r(n.id))||t.orden-n.orden)[0];e.encargos[t]=i.id}function Ft(e){let t=S(e);if(!t.length)return;let n=yt(e.semilla*31+e.cap*7919+t.length),r=bt(St(e.cap),n),i=Math.floor(n()*t.length);r.forEach((n,r)=>e.reparto[n.id]=t[(r+i)%t.length].id);for(let t of Object.keys(e.encargos))b().docs.get(t)?.cap===e.cap&&delete e.encargos[t];for(let t of Ct(e.cap))Pt(e,t.id);for(let[n,r]of Object.entries(e.reparto))t.some(e=>e.id===r)||Nt(e,n)}function It(e,t){if(e.fase===`final`)return;let n=[...S(e).filter(e=>e.id!==t)].sort((t,n)=>D(e,n.id,e.cap)-D(e,t.id,e.cap))[0];if(n&&D(e,n.id,e.cap)>=2){let r=Object.entries(e.reparto).filter(([t,r])=>r===n.id&&b().docs.get(t)?.cap===e.cap).map(([e])=>e).sort().pop();e.reparto[r]=t}else{let n=Ct(e.cap);n.length&&(e.encargos[n[n.length-1].id]=t)}}function O(e,t,n){let r=`${e.cap}.${e.fase}`;e.t.fases[r]=(e.t.fases[r]??0)+(n-e.t.desde),e.t.desde=n,e.fase=t}function Lt(e,t,n){e.cap===0&&t===1&&(e.aviso=null),e.cap=t,e.t.caps[t]={ini:n,fin:null},e.pag=0,e.mesa=null,e.vistos=e.vistos.filter(e=>b().docs.get(e).cap>0),t>=1&&(e.tablon=e.tablon.filter(e=>e.cap>=1)),e.sala={persona:null,ultima:n,cola:[],actual:null,desde:0},e.frase=null,e.votacion=null,e.pistaMesa=null,e.ronda=null,e.bien=null,e.plazo=null,e.carrusel={i:0,desde:n};for(let t of e.parejas)t.leido=!1,t.abrio=!1,t.abrioOtro=!1;Ft(e),O(e,t===0?`practica`:`apertura`,n),t===0&&(e.paso=1,e.elegida=null)}function Rt(e,t){for(let t of e.parejas)t.leido=!1;e.plazo=t+e.tiempos.lectura,e.carrusel={i:0,desde:t},O(e,`lectura`,t)}function zt(e,t){let n=S(e).filter(e=>e.conectada).sort((e,t)=>e.color-t.color).map(e=>e.id);e.ronda={orden:n,i:0},e.plazo=t+(e.fase===`practica`?e.tiempos.rondaPractica:e.tiempos.ronda),e.fase!==`practica`&&O(e,`ronda`,t),n.length||Bt(e,t)}function Bt(e,t){let n=e.ronda;if(n){for(n.i++;n.i<n.orden.length&&!w(e,n.orden[n.i])?.conectada;)n.i++;n.i<n.orden.length?e.plazo=t+(e.fase===`practica`?e.tiempos.rondaPractica:e.tiempos.ronda):(e.ronda=null,e.plazo=null,e.fase===`practica`?k(e,5,t):Vt(e,t))}}function Vt(e,t){O(e,`investigar`,t),e.sala.persona||(e.sala.persona=E(e)[0]?.id??null),e.sala.ultima=t}function k(e,t,n){if(e.paso=t,t>=4&&(e.mesa=null),t===3){let t=S(e).filter(e=>e.conectada);e.elegida=(t.find(t=>t.id!==e.jefa&&!t.ayudante)??t.find(t=>t.id!==e.jefa)??t[0])?.id??null}t===4&&zt(e,n),t===5&&(e.sala.persona=`valero`,e.sala.ultima=n),t===6&&Ut(e),t===7&&(e.frase=null,e.sala.cola=[]),t>8&&(O(e,`practica`,n),e.t.caps[0]={ini:e.t.caps[0]?.ini??e.t.inicio,fin:n},Lt(e,1,n))}function Ht(e){let t=S(e).filter(e=>e.conectada),n=t.filter(e=>!e.ayudante),r=n.length?n:t.length?t:S(e);return r[e.cap%r.length]?.id??``}function Ut(e){let t=x(e).frase.huecos.length,n=Array(t).fill(null);e.frase={portavoz:Ht(e),puesto:n,propuesta:!1,votos:{}}}function A(e,t,n,r=e.tiempos.aviso){e.aviso={texto:t,hasta:n+r}}function Wt(e,t){let n=y();if(e.fase===`practica`)A(e,b().practica.cierre,t,e.tiempos.aviso*2),k(e,7,t);else{for(let t of n.mintio[String(e.cap)]??[])e.mintio.includes(t)||e.mintio.push(t);e.t.caps[e.cap]={ini:e.t.caps[e.cap]?.ini??t,fin:t},e.frase=null,e.votacion=null,e.sala.cola=[],e.mesa=null,e.pag=0,e.plazo=null,O(e,e.cap===4?`final`:`cierre`,t)}}function Gt(e,t){if(!t)return null;if(t.startsWith(`c:`)){let n=xt(e).find(e=>e.id===t.slice(2));return n?{clave:`e:${n.id}`,texto:n.nombre}:null}if(t.startsWith(`f:`)){let n=e.tablon.find(e=>e.id===Number(t.slice(2)));return n?{clave:n.clave,texto:n.texto}:null}return null}function Kt(e,t){if(e.rellenados[e.cap].includes(t))return!0;let n=Gt(e,e.frase?.puesto[t]??null);return!!n&&(y().frases[String(e.cap)][t]??[]).includes(n.clave)}function qt(e,t){let n=e.frase,r=n.puesto.length,i=Array.from({length:r},(t,n)=>Kt(e,n));if(i.every(Boolean))return Wt(e,t);e.fallos[e.cap]++;let a=e.fallos[e.cap];if(e.fase===`practica`){if(a>=3)return A(e,b().practica.risa,t),e.rellenados[0]=Array.from({length:r},(e,t)=>t),Wt(e,t);n.propuesta=!1,n.votos={},A(e,vt,t)}else e.cap===4&&a>=3?(e.bien=i,n.propuesta=!1,n.votos={},A(e,`${vt} Os digo qué está bien: cambiad lo que no, hueco a hueco.`,t)):(e.frase=null,A(e,e.cap===4?a>=2?`La jueza no firma. Os falta algo. ¿Queréis una pista? Pedidla desde el móvil.`:`La jueza no firma. Os falta algo.`:a>=2?`${vt} ¿Queréis una pista? Pedidla desde el móvil.`:vt,t))}function Jt(e,t){let n=e.frase;if(!n||!n.propuesta)return;let r=C(e).length||1,i=C(e).map(e=>n.votos[e.id]),a=i.filter(e=>e===!0).length,o=i.filter(e=>e===!1).length;a*2>r?qt(e,t):o*2>=r&&(n.propuesta=!1,n.votos={},A(e,`Seguís investigando: no lo firma la mayoría.`,t))}function Yt(e,t){let n=e.votacion;if(!n)return;let r=C(e).length||1,i=C(e).map(e=>n.votos[e.id]),a=i.filter(e=>e===!0).length,o=i.filter(e=>e===!1).length,s=x(e).frase.huecos[n.hueco];if(a*2>=r){e.votacion=null;let r=`${e.cap}.${n.hueco}`;if(n.rellenar)e.rellenados[e.cap].includes(n.hueco)||e.rellenados[e.cap].push(n.hueco),A(e,`La inspectora rellena «${s}».`,t);else{let i=e.pistas[r]??0;e.pistas[r]=i+1,e.t.pistas++,e.pistaMesa={hueco:n.hueco,esc:i+1,texto:y().pistas[String(e.cap)][n.hueco][i],pareja:n.pareja,hasta:t+e.tiempos.pista}}}else(o*2>r||t>=n.hasta)&&(e.votacion=null,A(e,`No hay pista para «${s}»: no la quiere la mitad.`,t))}function Xt(e,t,n){let r=null,i=0;for(let a of t.careos){let t=y().careos[a.id]??[],o=pt(t,n.doc,n.clave)*2+ +!e.hechos.includes(a.id);pt(t,n.doc,n.clave)>0&&o>i&&(i=o,r=a)}return r}function Zt(e,t){return!!t&&(e.fallosCareo[`${e.cap}.${t}`]??0)>=3}function Qt(e,t){let n=e.sala;if(!n.cola.length||n.actual!==null&&t-n.desde<e.tiempos.respuesta)return;let r=n.cola.shift(),i=E(e).find(e=>e.id===n.persona);if(!i)return;let a={n:e.dichas.length,persona:i.id,pareja:r.pareja,q:``,tipo:`pregunta`,ref:``,tarjeta:null,cap:e.cap},o=w(e,r.pareja);if(r.tipo===`pregunta`){let e=i.preguntas.find(e=>e.id===r.ref);a.q=e.q,a.ref=e.id,o&&o.st.preguntas++}else{let t=e.tablon.find(e=>e.id===Number(r.ref));if(!t)return;if(a.tarjeta=t.texto,a.ens={doc:t.doc,r:t.r},a.q=`Le enseñan «${t.texto}»`,o&&o.st.careos++,Zt(e,i.id))a.tipo=`cerrado`;else{let n=Xt(e,i,t);if(n)a.tipo=`careo`,a.ref=n.id,e.mintio.includes(i.id)||e.mintio.push(i.id),e.hechos.includes(n.id)||(e.hechos.push(n.id),e.t.pillan++);else{let t=`${e.cap}.${i.id}`;e.fallosCareo[t]=(e.fallosCareo[t]??0)+1,e.t.noPillan++,a.tipo=e.fallosCareo[t]>=3?`cerrado`:`evasiva`}}}e.pistaMesa=null,e.dichas.push(a),n.actual=a.n,n.desde=t,n.ultima=t,e.fase===`practica`&&e.paso===5&&e.dichas.filter(e=>e.cap===0).length>=3&&k(e,6,t)}function $t(e,t){if(t.tipo===`evasiva`)return Ee(gt);if(t.tipo===`cerrado`)return Ee(_t);let n=b().caps[t.cap].personajes.find(e=>e.id===t.persona);return(n?.preguntas.find(e=>e.id===t.ref)??n?.careos.find(e=>e.id===t.ref))?.a??[]}function en(e,t){if(e.pausa===null){if(e.aviso&&t>=e.aviso.hasta&&(e.aviso=null),e.pistaMesa&&t>=e.pistaMesa.hasta&&(e.pistaMesa=null),e.mesa?.hasta&&t>=e.mesa.hasta&&(e.mesa=null),e.votacion&&Yt(e,t),e.frase){if(!w(e,e.frase.portavoz)?.conectada&&!e.frase.propuesta){let t=Ht(e);t&&(e.frase.portavoz=t)}Jt(e,t)}if(Qt(e,t),e.fase===`lectura`){let n=C(e);(e.plazo!==null&&t>=e.plazo||n.length&&n.every(e=>e.leido))&&zt(e,t);let r=Ct(e.cap);r.length&&t-e.carrusel.desde>=e.tiempos.carrusel&&(e.carrusel={i:(e.carrusel.i+1)%r.length,desde:t})}if(e.ronda&&e.plazo!==null&&t>=e.plazo&&Bt(e,t),e.ronda&&!w(e,e.ronda.orden[e.ronda.i])?.conectada&&Bt(e,t),e.fase===`practica`){let n=C(e);e.paso===1&&n.length&&n.every(e=>e.abrio)?k(e,2,t):e.paso===2&&n.length&&n.every(t=>e.tablon.some(e=>e.pareja===t.id&&e.cap===0))?k(e,3,t):e.paso===3&&n.length&&n.every(e=>e.abrioOtro)&&k(e,4,t)}if(e.fase===`acusacion`&&e.acusacion){let n=C(e);n.length&&n.every(t=>e.acusacion.votos[t.id])&&tn(e,t)}}}function tn(e,t){e.acusacion&&(e.acusacion.descubierta=!0,O(e,`votos`,t))}function nn(e,t){if(e.pausa===null){e.pausa=t;return}let n=t-e.pausa;e.pausa=null,e.plazo!==null&&(e.plazo+=n),e.sala.ultima+=n,e.sala.desde+=n,e.votacion&&(e.votacion.hasta+=n),e.aviso&&(e.aviso.hasta+=n),e.pistaMesa&&(e.pistaMesa.hasta+=n),e.mesa?.hasta&&(e.mesa.hasta+=n),e.carrusel.desde+=n}function rn(e){if(e.fase===`apertura`)return e.cap===1?[...b().premisa,...x(e).apertura]:x(e).apertura;if(e.fase===`cierre`||e.fase===`final`)return Ee(y().cierres[String(e.cap)]??``);if(e.fase===`retomar`){let t=e.antes===`cierre`?e.cap:e.cap-1;return Ee(t>=1?y().cierres[String(t)]:`Seguimos donde lo dejamos.`)}return[]}function an(e,t,n,r){let i=w(e,t);if(!i||i.ido)return`No estáis en la partida`;let a=e.jefa===t;if(en(e,r),e.pausa!==null&&n.a!==`pausa`)return`La partida está en pausa`;let o=e.fase===`investigar`||e.fase===`acusacion`||e.fase===`votos`||e.fase===`practica`&&e.paso>=5;switch(n.a){case`empezar`:return!a||e.fase!==`espera`?`Solo la jefa de grupo`:S(e).length<2?`Hacen falta 2 móviles como mínimo`:(e.t={...e.t,inicio:r,desde:r},Lt(e,0,r),e.t.caps[0]={ini:r,fin:null},null);case`saltarPractica`:return!a||e.fase!==`practica`?`Solo la jefa de grupo`:(k(e,9,r),null);case`atras`:return a?![`apertura`,`cierre`,`final`,`retomar`].includes(e.fase)||e.pag===0?`No hay nada antes`:(e.pag--,null):`Solo la jefa de grupo`;case`siguiente`:if(!a)return`Solo la jefa de grupo`;if(e.fase===`practica`)return e.paso===6?(e.rellenados[0]=[0,1],A(e,b().practica.risa,r),k(e,7,r)):e.paso===4?(e.ronda=null,k(e,5,r)):k(e,e.paso+1,r),null;if(e.fase===`apertura`||e.fase===`cierre`||e.fase===`final`||e.fase===`retomar`){let t=rn(e).length;return e.pag<t-1||e.fase===`final`&&e.pag<t?(e.pag++,null):(e.fase===`apertura`?Rt(e,r):e.fase===`cierre`?Lt(e,e.cap+1,r):e.fase===`retomar`&&on(e,r),null)}return e.fase===`lectura`?(zt(e,r),null):e.fase===`ronda`?(Bt(e,r),null):e.fase===`votos`?(O(e,`investigar`,r),Ut(e),null):`Para pasar de capítulo hay que acertar el informe`;case`pausa`:return a?e.fase===`espera`?`Aún no ha empezado`:(nn(e,r),null):`Solo la jefa de grupo`;case`mando`:{let t=w(e,n.pareja);return!a||!t||t.ido?`No se puede`:(e.jefa=t.id,null)}case`echar`:return!a||n.pareja===t?`No se puede`:(Mt(e,n.pareja),null);case`abrir`:return Tt(e,t,n.doc)?(i.abrio=!0,e.reparto[n.doc]!==t&&(i.abrioOtro=!0),null):`Ese papel no es vuestro`;case`leido`:return e.fase===`lectura`&&(i.leido=!0),null;case`yaEsta`:return!e.ronda||e.ronda.orden[e.ronda.i]!==t&&!a?`No os toca`:(Bt(e,r),null);case`clavar`:{if(e.fase===`espera`||e.fase===`final`)return`Ahora no`;let a=b().recortes.get(n.r);if(!a)return`Ese dato no existe`;if(!(a.doc.startsWith(`I`)?Dt(e,n.r):Tt(e,t,a.doc)))return`Ese dato no lo tenéis`;if(e.tablon.some(e=>e.r===n.r))return`Ya está señalado`;let o=a.doc.startsWith(`I`)?Number(a.doc[1]):b().docs.get(a.doc).cap;e.tablon.push({id:e.sigFicha++,r:a.id,texto:a.texto,fuente:wt(a.doc),clave:a.clave,doc:a.doc,pareja:t,cap:o}),i.st.clavados++;let s=b().docs.get(a.doc);return s&&(s.donde===`movil`&&!e.vistos.includes(s.id)&&(e.vistos.push(s.id),i.st.tele++),e.mesa={doc:s.id,pag:Et(s,a.id),pareja:t,hasta:r+e.tiempos.subido,r:a.id}),null}case`desclavar`:{let r=e.tablon.find(e=>e.id===n.ficha);return!r||r.pareja!==t&&!a?`Esa ficha no es vuestra`:(e.tablon=e.tablon.filter(e=>e!==r),e.frase&&(e.frase.puesto=e.frase.puesto.map(e=>e===`f:${r.id}`?null:e)),e.sala.cola=e.sala.cola.filter(e=>e.tipo!==`careo`||e.ref!==String(r.id)),null)}case`tele`:{if([`espera`,`apertura`,`cierre`,`final`,`retomar`].includes(e.fase)||e.fase===`practica`&&e.paso<3)return`Ahora no se puede poner nada en la tele`;if(!Tt(e,t,n.doc))return`Ese papel no es vuestro`;let r=b().docs.get(n.doc);return e.mesa={doc:n.doc,pag:Math.max(0,Math.min(n.pag??0,r.paginas.length-1)),pareja:t},r.donde===`movil`&&!e.vistos.includes(n.doc)&&e.vistos.push(n.doc),i.st.tele++,e.pistaMesa=null,null}case`telePag`:{if(!e.mesa)return`No hay nada en la tele`;let t=b().docs.get(e.mesa.doc);return e.mesa.pag=Math.max(0,Math.min(n.pag,t.paginas.length-1)),null}case`teleQuitar`:return e.mesa&&(e.mesa=null),null;case`llamar`:{if(!o)return`Ahora no se interroga`;if(e.fase===`practica`)return`En la práctica solo está Valero`;if(!E(e).some(e=>e.id===n.persona))return`No está citado en este capítulo`;if(e.sala.persona===n.persona)return null;let t=!e.sala.cola.length&&r-e.sala.ultima>=e.tiempos.salaLibre;return!a&&e.sala.persona&&!t?`La sala está ocupada: esperad a que nadie pregunte en 20 segundos`:(e.sala={persona:n.persona,ultima:r,cola:[],actual:null,desde:0},null)}case`preguntar`:case`carear`:{if(!o)return`Ahora no se interroga`;let i=E(e).find(t=>t.id===e.sala.persona);if(!i)return`No hay nadie en la sala`;if(Zt(e,i.id))return`No va a decir nada más hasta el capítulo siguiente`;if(e.sala.cola.some(e=>e.pareja===t))return`Ya tenéis una pregunta en cola`;if(n.a===`preguntar`){if(!i.preguntas.some(e=>e.id===n.pregunta))return`Esa pregunta no es para quien está en la sala`;if(e.dichas.some(e=>e.ref===n.pregunta)||e.sala.cola.some(e=>e.ref===n.pregunta))return`Ya se lo habéis preguntado: está en su ficha`;e.sala.cola.push({pareja:t,tipo:`pregunta`,ref:n.pregunta})}else{if(!e.tablon.some(e=>e.id===n.ficha))return`Eso no está señalado en el corcho`;e.sala.cola.push({pareja:t,tipo:`careo`,ref:String(n.ficha)})}return e.sala.ultima=r,Qt(e,r),null}case`contestar`:return e.fase===`investigar`?e.frase?null:e.cap===4&&!e.acusacion?.descubierta?`Antes, la acusación: la pide la jefa de grupo`:(Ut(e),null):`Ahora no`;case`hueco`:{let r=e.frase;return r?r.portavoz===t?r.propuesta?`Ya está propuesta: esperad a las demás`:n.i<0||n.i>=r.puesto.length?`Ese hueco no existe`:e.rellenados[e.cap].includes(n.i)||e.bien?.[n.i]?`Ese hueco ya está bien`:n.valor!==null&&!Gt(e,n.valor)?`Eso no está señalado en el corcho`:(r.puesto[n.i]=n.valor,null):`La rellena la pareja portavoz`:`No hay informe abierto`}case`proponer`:{let n=e.frase;return!n||n.portavoz!==t?`La propone la pareja portavoz`:n.puesto.some((t,n)=>!t&&!e.rellenados[e.cap].includes(n))?`Faltan huecos por rellenar`:(n.propuesta=!0,n.votos={[t]:!0},Jt(e,r),null)}case`confirmar`:{let i=e.frase;return!i||!i.propuesta?`No hay nada que confirmar`:(i.votos[t]=n.si,Jt(e,r),null)}case`pista`:{if(e.cap===0)return A(e,`Hoy no hace falta: es de práctica.`,r),null;if(e.fase!==`investigar`)return`Las pistas se piden investigando`;if(e.votacion)return`Ya se está votando una pista`;let i=x(e).frase.huecos.length;if(n.hueco<0||n.hueco>=i)return`Ese hueco no existe`;if(e.rellenados[e.cap].includes(n.hueco))return`Ese hueco ya lo ha rellenado la inspectora`;let a=e.pistas[`${e.cap}.${n.hueco}`]??0;return e.votacion={pareja:t,hueco:n.hueco,rellenar:a>=3,votos:{[t]:!0},hasta:r+e.tiempos.votacion},Yt(e,r),null}case`votarPista`:return e.votacion?(e.votacion.votos[t]=n.si,Yt(e,r),null):`No hay votación`;case`acusar`:return a?e.cap!==4||e.fase!==`investigar`||e.acusacion?.descubierta?`Ahora no`:(e.acusacion={votos:{},descubierta:!1},e.frase=null,O(e,`acusacion`,r),null):`Solo la jefa de grupo`;case`votar`:return e.fase!==`acusacion`||!e.acusacion?`Ahora no se vota`:b().sospechosos.some(e=>e.id===n.persona)?(e.acusacion.votos[t]=n.persona,en(e,r),null):`Ese no es sospechoso`;case`descubrir`:return!a||e.fase!==`acusacion`||!e.acusacion?`Ahora no`:Object.keys(e.acusacion.votos).length?(tn(e,r),null):`Nadie ha votado aún`;case`seguirExpediente`:case`deCero`:return`Eso lo lleva la sala`}return`No entiendo esa jugada`}function on(e,t){for(let t of S(e))t.conectada||Mt(e,t.id);if(e.antes===`cierre`){e.antes=null,Lt(e,e.cap+1,t);return}let n=e.antes;e.antes=null,e.frase=null,Ft(e),e.sala={persona:null,ultima:t,cola:[],actual:null,desde:0},e.acusacion&&(n===`acusacion`||n===`votos`)?O(e,n,t):(e.acusacion&&!e.acusacion.descubierta&&(e.acusacion=null),Rt(e,t))}function sn(e){let t=e.t.pistas,n=e.rellenados.slice(1).some(e=>e.length>0),r=Object.values(e.acusacion?.votos??{}),i=r.filter(e=>e===y().culpable).length;return{nota:n?`Caso cerrado con ayuda`:t<=2&&e.fallos[4]===0?`Sobresaliente`:t<=5?`Notable`:`Aprobado`,pistas:t,fallos:e.fallos.slice(1),votosCulpable:i,votos:r.length}}var cn=e=>({id:e.id,cap:e.cap,titulo:e.titulo,tipo:e.tipo,forma:e.forma,donde:e.donde,paginas:e.paginas,elementos:e.elementos}),ln=(e,t)=>e.plazo===null?null:Math.max(0,Math.ceil((e.plazo-(e.pausa??t))/1e3));function un(e){return S(e).map(e=>({id:e.id,nombres:e.nombres,color:e.color,conectada:e.conectada,bot:e.bot}))}function dn(e){return xt(e).map(t=>({id:t.id,nombre:t.nombre,papel:Dn(t.nombre,t.papel),ini:Se(t.nombre),info:t.info,mintio:e.mintio.includes(t.id)}))}function fn(e){return e.tablon.filter(t=>e.cap===0||t.cap>=1).map(t=>({id:t.id,r:t.r,texto:On(t.texto),fuente:t.fuente,color:w(e,t.pareja)?.color??0,pareja:t.pareja,cap:t.cap}))}function pn(e,t){let n=b().caps[t.cap].personajes.find(e=>e.id===t.persona);return{persona:t.persona,nombre:n?.nombre??t.persona,color:w(e,t.pareja)?.color??0,pareja:t.pareja,q:t.q,tipo:t.tipo,paginas:$t(e,t),cap:t.cap}}function mn(e,t){let n=e.frase;if(!n)return null;let r=x(e).frase,i=y(),a=e.rellenados[e.cap],o=C(e).length,s=C(e).map(e=>n.votos[e.id]);return{partes:r.partes,huecos:r.huecos,puesto:n.puesto.map((t,n)=>a.includes(n)?i.rellena[String(e.cap)][n]:Gt(e,t)?.texto??null),rellenados:n.puesto.map((e,t)=>a.includes(t)),bien:n.puesto.map((t,n)=>!!e.bien?.[n]),portavoz:T(e,n.portavoz),portavozColor:w(e,n.portavoz)?.color??0,propuesta:n.propuesta,si:s.filter(e=>e===!0).length,no:s.filter(e=>e===!1).length,hacen:Math.floor(o/2)+1,mio:t?n.votos[t]??null:void 0,...t?{}:{fuentes:n.puesto.map(t=>{if(!t?.startsWith(`f:`))return null;let n=e.tablon.find(e=>e.id===Number(t.slice(2))),r=n?b().docs.get(n.doc):null;return n&&r?{titulo:r.titulo,color:w(e,n.pareja)?.color??0}:null}),firmas:C(e).map(t=>({nombre:T(e,t.id).replace(/^Pareja /,``),color:t.color,voto:n.votos[t.id]??null}))}}}function hn(e,t,n){let r=e.votacion;if(!r)return null;let i=C(e).length;return{pareja:T(e,r.pareja),color:w(e,r.pareja)?.color??0,hueco:x(e).frase.huecos[r.hueco],rellenar:r.rellenar,si:C(e).filter(e=>r.votos[e.id]===!0).length,hacen:Math.ceil(i/2),resta:Math.max(0,Math.ceil((r.hasta-t)/1e3)),mio:n?r.votos[n]??null:void 0}}var gn=e=>e.length<=1?e.join(``):`${e.slice(0,-1).join(`, `)} y ${e[e.length-1]}`;function _n(e,t){let n=ln(e,t);if(e.pausa!==null)return{titulo:`Pausa`,detalle:`La jefa de grupo la quita desde su móvil`,resta:null};if(e.votacion){let n=hn(e,t);return{titulo:n.rellenar?`¿Que la inspectora rellene «${n.hueco}»?`:`Pista para «${n.hueco}»`,detalle:`La pide la ${n.pareja}. ¿De acuerdo? Votad en el móvil: basta la mitad`,resta:n.resta}}switch(e.fase){case`espera`:return{titulo:`Escanead el código`,detalle:`Un móvil por pareja · poned los dos nombres`,resta:null};case`retomar`:return{titulo:`Seguimos el expediente`,detalle:`Volved a entrar con los mismos nombres · luego, «Siguiente» la jefa de grupo`,resta:null};case`practica`:{let[t,r]={1:[`Abrid vuestro papel`,`Cada pareja, en su móvil: pestaña Papeles`],2:[`Señalad una hora`,`Tocadla en el papel y «Señalar»: sube aquí, al corcho`],3:[`Abrid un papel de otra pareja`,`En el móvil, «En el corcho»`],4:[`Contad lo que tenéis`,e.ronda?`Habla la ${T(e,e.ronda.orden[e.ronda.i])}`:``],5:[`Preguntad a Valero`,`Pestaña Sala: una pregunta, o enseñadle algo del corcho`],6:[`El informe para la jueza`,e.frase?`Lo rellena la ${T(e,e.frase.portavoz)} · las demás, firmad en el móvil`:``],7:[`La ayuda de la inspectora`,`En el caso se pide en el móvil y se vota · Siguiente: la jefa de grupo`],8:[`Ahora, en serio`,`Siguiente: la jefa de grupo`]}[e.paso]??[`Práctica`,``];return{titulo:t,detalle:`Práctica, paso ${e.paso} de 8 · ${r}`,resta:e.paso===4?n:null}}case`apertura`:return{titulo:`Escuchad a la inspectora`,detalle:`Siguiente: pulsa la jefa de grupo`,resta:null};case`lectura`:return{titulo:`Leed vuestros papeles`,detalle:`Lo que os chirríe, señaladlo: sube al corcho · después, cada pareja cuenta lo suyo`,resta:n};case`ronda`:{let t=e.ronda,r=t?t.orden[t.i]:null,i=t?.orden[t.i+1];return{titulo:`Contad lo que tenéis`,detalle:`Habla la ${T(e,r)}${i?` · después, la ${mt[w(e,i).color].nombre}`:``}`,resta:n}}case`investigar`:{if(e.frase)return{titulo:`El informe para la jueza`,detalle:e.frase.propuesta?`Firmad en el móvil si estáis de acuerdo`:`Lo rellena la ${T(e,e.frase.portavoz)} con lo señalado en el corcho`,resta:null};let t=E(e).find(t=>t.id===e.sala.persona),n=e.sala.cola.map(t=>mt[w(e,t.pareja)?.color??0].nombre),r=t?`Sala de interrogatorios: ${t.nombre}`:`Sala de interrogatorios libre`,i=e.cap===4?e.acusacion?.descubierta?`cuando lo tengáis, «Rellenar el informe»`:`cuando lo tengáis, la jefa pide la acusación`:`cuando lo tengáis, «Rellenar el informe»`;return{titulo:`Investigad: leed, señalad, preguntad`,detalle:`${r}${n.length?` · en cola: ${gn(n)}`:``} · ${i}`,resta:null}}case`acusacion`:{let t=C(e).length;return{titulo:`Votad en secreto quién lo hizo`,detalle:`Cada pareja, en su móvil, sin enseñarlo · han votado ${C(e).filter(t=>e.acusacion?.votos[t.id]).length} de ${t}`,resta:null}}case`votos`:return{titulo:`Los votos`,detalle:`Siguiente: la jefa de grupo · luego, el informe final`,resta:null};case`cierre`:return{titulo:`Capítulo cerrado`,detalle:`Se ha guardado · Siguiente: pulsa la jefa de grupo`,resta:null};case`final`:return{titulo:`Caso cerrado`,detalle:`Siguiente: pulsa la jefa de grupo`,resta:null}}}function vn(e){let t=[];for(let n of Ct(e.cap))t.push({id:n.id,color:w(e,e.tablon.find(e=>e.doc===n.id)?.pareja)?.color??null});for(let n of e.vistos){let r=b().docs.get(n);if(!r||r.cap!==e.cap||t.some(e=>e.id===n))continue;let i=e.tablon.find(e=>e.doc===n)?.pareja??e.reparto[n];t.push({id:n,color:w(e,i)?.color??null})}return t}var yn=e=>[...e.tablon].reverse().find(t=>t.cap===e.cap)?.doc??null,bn=(e,t)=>e.tablon.filter(e=>e.doc===t).map(t=>({r:t.r,color:w(e,t.pareja)?.color??0}));function xn(e){if([`apertura`,`cierre`,`final`,`retomar`].includes(e.fase)){let t=rn(e);return e.fase===`final`&&e.pag>=t.length?null:{k:`inspectora`,titulo:e.fase===`retomar`?`Lo que ya sabéis`:e.fase===`apertura`&&e.cap===1&&e.pag<b().premisa.length?`El caso`:e.fase===`apertura`?`Apertura`:`Cierre`,paginas:t,pag:Math.min(e.pag,t.length-1),sello:e.fase===`cierre`||e.fase===`final`?`CONFIRMADO`:e.fase===`apertura`&&e.cap===1?`URGENTE`:void 0}}if(e.fase===`practica`&&!e.mesa&&(e.paso!==5||e.sala.actual===null))return{k:`inspectora`,titulo:`La inspectora`,paginas:[{bloques:[{k:`p`,tr:[{t:b().practica.pasos[e.paso-1]?.replace(`[nombre]`,T(e,e.paso===3?e.elegida:e.frase?.portavoz).replace(/^Pareja /,``))??``}]}]}],pag:0};if(e.pistaMesa)return{k:`pista`,hueco:x(e).frase.huecos[e.pistaMesa.hueco],esc:e.pistaMesa.esc,texto:e.pistaMesa.texto,color:w(e,e.pistaMesa.pareja)?.color??0};if(e.mesa){let t=b().docs.get(e.mesa.doc),n=w(e,e.mesa.pareja);return{k:`doc`,doc:cn(t),pag:e.mesa.pag,color:n?.color??null,quien:n?T(e,n.id):null,marcas:bn(e,t.id),nuevo:e.mesa.r??null}}return null}function Sn(e,t){if(!(e.fase===`investigar`||e.fase===`acusacion`||e.fase===`practica`&&e.paso>=5&&e.paso<=6)||!e.sala.persona)return null;let n=E(e).find(t=>t.id===e.sala.persona);if(!n)return null;let r=e.sala.actual===null?null:e.dichas[e.sala.actual];return{persona:n.id,nombre:n.nombre,nota:n.nota?n.nota.map(e=>e.t).join(``):null,cerrado:Zt(e,n.id),actual:r&&r.persona===n.id&&r.cap===e.cap?{...pn(e,r),pilla:r.tipo===`careo`,tarjeta:r.tarjeta,reciente:t-e.sala.desde<e.tiempos.respuesta,ensenado:r.ens?{doc:b().docs.get(r.ens.doc)?cn(b().docs.get(r.ens.doc)):null,r:r.ens.r,color:w(e,r.pareja)?.color??0}:null}:null,cola:e.sala.cola.map(t=>w(e,t.pareja)?.color??0),colaTxt:e.sala.cola.map(t=>({color:w(e,t.pareja)?.color??0,texto:t.tipo===`pregunta`?n.preguntas.find(e=>e.id===t.ref)?.q??``:`Le enseñan «${e.tablon.find(e=>e.id===Number(t.ref))?.texto??``}»`})),fallos:e.fallosCareo[`${e.cap}.${n.id}`]??0}}function Cn(e,t,n){let r=x(e),i=fn(e).filter(t=>t.cap===e.cap||e.cap>0),a=i.slice(-16),o=Ct(e.cap);return{t:`tele`,fase:e.fase,cap:e.cap,titulo:r.titulo,momento:r.momento,paso:e.paso,pausa:e.pausa!==null,url:n.url,hayGuardada:n.hayGuardada,parejas:un(e),jefa:T(e,e.jefa)||null,caras:dn(e),tablon:a,plegadas:i.length-a.length,ahora:_n(e,t),encargos:Object.entries(e.encargos).filter(([t])=>b().docs.get(t)?.cap===e.cap).map(([t,n])=>({doc:t,titulo:b().docs.get(t).titulo,color:w(e,n)?.color??0})),mesa:xn(e),corcho:vn(e).map(t=>({doc:cn(b().docs.get(t.id)),color:t.color,marcas:bn(e,t.id),nuevo:yn(e)===t.id})),dichos:e.tablon.filter(t=>t.doc.startsWith(`I`)&&t.cap===e.cap).map(t=>{let n=t.doc.match(/^I(\d)-(\w+)$/),r=b().caps[+n[1]].personajes.find(e=>e.id===n[2]);return{persona:n[2],nombre:r?.nombre??n[2],texto:On(t.texto),color:w(e,t.pareja)?.color??0}}),carrusel:e.fase===`lectura`&&o.length?{doc:cn(o[e.carrusel.i%o.length]),color:w(e,e.encargos[o[e.carrusel.i%o.length].id])?.color??null}:null,sala:Sn(e,t),frase:mn(e),votacion:hn(e,t),acusacion:e.acusacion?{votados:Object.keys(e.acusacion.votos).length,hacen:C(e).length,votos:e.acusacion.descubierta?Object.entries(e.acusacion.votos).map(([t,n])=>({color:w(e,t)?.color??0,persona:n})):null}:null,aviso:e.aviso?.texto??null,pistasUsadas:Object.entries(e.pistas).filter(([e])=>!e.startsWith(`0.`)).reduce((e,[,t])=>e+t,0),nota:e.fase===`final`&&e.pag>=rn(e).length?{...sn(e),minutos:e.t.caps.slice(1).map(e=>e?.fin?Math.round((e.fin-e.ini)/6e4):0)}:null,lleno:S(e).length>=6}}function wn(e,t){let n=[];for(let[r]of b().docs)Tt(e,t,r)&&n.push(r);return n}function Tn(e,t){let n=w(e,t),r=Object.entries(e.reparto).filter(([n,r])=>r===t&&b().docs.get(n)?.cap===e.cap).length;if(e.pausa!==null)return{titulo:`Pausa`,detalle:`Nadie lee: a merendar`,urgente:!1};if(e.votacion&&e.votacion.votos[t]===void 0)return{titulo:`Votad la pista`,detalle:`La ${T(e,e.votacion.pareja)} pide pista para «${x(e).frase.huecos[e.votacion.hueco]}»`,urgente:!0};if(e.frase?.propuesta&&e.frase.votos[t]===void 0)return{titulo:`Firmad el informe`,detalle:`Miradlo en la tele: ¿se lo mandamos a la jueza?`,urgente:!0};if(e.frase&&!e.frase.propuesta&&e.frase.portavoz===t)return{titulo:`Rellenad el informe`,detalle:`Sois la pareja portavoz: con lo señalado en el corcho`,urgente:!0};if(e.sala.cola.some(e=>e.pareja===t))return{titulo:`Vuestra pregunta está en cola`,detalle:e.sala.cola[0]?.pareja===t?`Es la siguiente`:`Van ${e.sala.cola.findIndex(e=>e.pareja===t)} delante`,urgente:!1};switch(e.fase){case`espera`:return e.jefa===t?{titulo:`Sois la jefa de grupo`,detalle:`Cuando estén todas las parejas: el botón azul de abajo`,urgente:!1}:{titulo:`Estáis dentro`,detalle:`Esperad a que la jefa de grupo empiece`,urgente:!1};case`retomar`:return{titulo:`Seguimos el expediente`,detalle:e.jefa===t?`Cuando estén todas, «Siguiente»`:`Esperad a la jefa de grupo`,urgente:!1};case`practica`:return e.paso===1?{titulo:n.abrio?`Bien: ya lo habéis abierto`:`Abrid vuestro papel`,detalle:`Pestaña Papeles`,urgente:!n.abrio}:e.paso===2?{titulo:`Señalad una hora`,detalle:`Tocadla en vuestro papel y «Señalar»`,urgente:!e.tablon.some(e=>e.pareja===t)}:e.paso===3?n.abrioOtro?{titulo:`Bien: esperad a las demás`,detalle:`Mirad el corcho en la tele`,urgente:!1}:{titulo:`Abrid un papel de otra pareja`,detalle:`Pestaña Papeles, «En el corcho»`,urgente:!0}:e.paso===4?e.ronda?.orden[e.ronda.i]===t?{titulo:`Os toca contar`,detalle:`En una frase: ¿qué tenéis? Luego, «Ya está»`,urgente:!0}:{titulo:`Escuchad`,detalle:`Habla la ${T(e,e.ronda?.orden[e.ronda.i])}`,urgente:!1}:e.paso===5?{titulo:`Preguntad a Valero`,detalle:`Pestaña Sala`,urgente:!1}:e.paso===6?{titulo:`El informe para la jueza`,detalle:`Lo rellena la ${T(e,e.frase?.portavoz)}`,urgente:!1}:{titulo:`Mirad la tele`,detalle:`La inspectora explica`,urgente:!1};case`apertura`:return{titulo:`Escuchad a la inspectora`,detalle:`Está en la tele`,urgente:!1};case`lectura`:{let n=Object.entries(e.encargos).filter(([n,r])=>r===t&&b().docs.get(n)?.cap===e.cap).map(([e])=>b().docs.get(e).titulo);return{titulo:`Leed: tenéis ${r} ${r===1?`papel`:`papeles`}`,detalle:n.length?`Y os toca mirar en la tele: ${gn(n)}`:`Lo que os chirríe, señaladlo · luego contáis lo que tenéis`,urgente:!1}}case`ronda`:return e.ronda?.orden[e.ronda.i]===t?{titulo:`Os toca contar`,detalle:`¿Qué tenéis? ¿Os huele a algo? Luego, «Ya está»`,urgente:!0}:{titulo:`Escuchad`,detalle:`Habla la ${T(e,e.ronda?.orden[e.ronda.i])}`,urgente:!1};case`investigar`:return e.frase?{titulo:`El informe para la jueza`,detalle:`Lo rellena la ${T(e,e.frase.portavoz)}`,urgente:!1}:{titulo:`Investigad`,detalle:`Leed, señalad, preguntad · cuando lo tengáis, «Rellenar el informe»`,urgente:!1};case`acusacion`:return e.acusacion?.votos[t]?{titulo:`Voto echado`,detalle:`Esperad a las demás`,urgente:!1}:{titulo:`Votad en secreto`,detalle:`¿Quién lo hizo?`,urgente:!0};case`votos`:return{titulo:`Mirad la tele`,detalle:`Los votos, todos a la vez`,urgente:!1};case`cierre`:return{titulo:`Capítulo cerrado`,detalle:`Se ha guardado. Escuchad a la inspectora`,urgente:!1};case`final`:return{titulo:`Caso cerrado`,detalle:`Buen trabajo, agentes`,urgente:!1}}}function En(e,t,n,r){let i=t?w(e,t):void 0,a=x(e),o={t:`movil`,fase:e.fase,cap:e.cap,titulo:a.titulo,paso:e.paso,pagInspectora:e.pag,pausa:e.pausa!==null,hayGuardada:r.hayGuardada,parejas:un(e),error:r.error,lleno:r.lleno};if(!i||i.ido)return{...o,yo:null,esJefa:!1,toca:{titulo:`Comisaría`,detalle:``,urgente:!1},resta:null,carpeta:{mios:[],corcho:[],otros:[],tele:[],vistos:[],antes:[]},tablon:[],caras:[],dicho:[],sala:null,mesa:{doc:null,pag:0,mia:!1,paginas:0},frase:null,soyPortavoz:!1,votacion:null,pistas:[],puedoPedirPista:!1,acusacion:null,leido:!1,aviso:null,nota:null};let s=i.id,c=e=>b().docs.get(e)?.cap??-1,l=Object.entries(e.reparto).filter(([t,n])=>n===s&&c(t)===e.cap).map(([e])=>e).sort(),u=Object.entries(e.reparto).filter(([t,n])=>n===s&&c(t)<e.cap&&c(t)>0).map(([e])=>e).sort(),d=Object.entries(e.reparto).filter(([t,n])=>n!==s&&c(t)<=e.cap&&(c(t)>0||e.cap===0)&&!e.vistos.includes(t)).map(([t,n])=>({id:t,titulo:b().docs.get(t).titulo,tipo:b().docs.get(t).tipo,color:w(e,n)?.color??0})).sort((e,t)=>e.id.localeCompare(t.id)),f=[...b().docs.values()].filter(t=>t.donde===`tele`&&t.cap<=e.cap&&(t.cap>0||e.cap===0)).map(e=>e.id),p=e.vistos.filter(t=>e.reparto[t]!==s&&c(t)<=e.cap),ee=e.fase===`investigar`||e.fase===`practica`&&e.paso>=5&&e.paso<=6||e.fase===`acusacion`,m=E(e).find(t=>t.id===e.sala.persona),te=!e.sala.cola.length&&n-e.sala.ultima>=e.tiempos.salaLibre,ne=[];for(let t of e.dichas){if(t.cap===0&&e.cap>0)continue;let n=`${t.persona}`,r=ne.find(e=>e.persona===n);r||(r={persona:n,nombre:b().caps[t.cap].personajes.find(e=>e.id===t.persona)?.nombre??n,respuestas:[]},ne.push(r)),r.respuestas.push(pn(e,t))}let re=a.frase.huecos.length;return{...o,yo:{id:s,nombres:i.nombres,color:i.color,conectada:i.conectada,bot:i.bot},esJefa:e.jefa===s,toca:Tn(e,s),resta:ln(e,n),carpeta:{mios:l,corcho:vn(e).map(e=>({id:e.id,color:e.color})),otros:d,tele:f,vistos:p,antes:u},tablon:fn(e),caras:dn(e),dicho:ne,sala:ee?{persona:m?.id??null,nombre:m?.nombre??``,cerrado:Zt(e,m?.id??null),personas:e.fase===`practica`?[]:E(e).map(e=>({id:e.id,nombre:e.nombre})),preguntas:m?m.preguntas.filter(t=>!e.dichas.some(e=>e.ref===t.id)&&!e.sala.cola.some(e=>e.ref===t.id)).map(e=>({id:e.id,q:e.q})):[],puedoLlamar:e.fase!==`practica`&&(e.jefa===s||!m||te),miTurno:e.sala.cola.findIndex(e=>e.pareja===s)>=0?e.sala.cola.findIndex(e=>e.pareja===s)+1:null,fallos:e.fallosCareo[`${e.cap}.${m?.id}`]??0}:null,mesa:{doc:e.mesa?.doc??null,pag:e.mesa?.pag??0,mia:e.mesa?.pareja===s,paginas:e.mesa?b().docs.get(e.mesa.doc).paginas.length:0},frase:mn(e,s),soyPortavoz:e.frase?.portavoz===s,votacion:hn(e,n,s),pistas:e.cap===0?[]:Array.from({length:re},(t,n)=>{let r=e.pistas[`${e.cap}.${n}`]??0;return{hueco:a.frase.huecos[n],usadas:r,textos:y().pistas[String(e.cap)][n].slice(0,r),rellenado:e.rellenados[e.cap].includes(n)}}),puedoPedirPista:e.fase===`investigar`&&!e.votacion||e.fase===`practica`&&e.paso===7,acusacion:e.cap===4&&e.acusacion?{votado:e.acusacion.votos[s]??null,votados:Object.keys(e.acusacion.votos).length,hacen:C(e).length,abierta:e.fase===`acusacion`,votos:e.acusacion.descubierta?Object.entries(e.acusacion.votos).map(([t,n])=>({color:w(e,t)?.color??0,persona:n})):null}:null,leido:i.leido,aviso:e.aviso?.texto??null,nota:e.fase===`final`&&e.pag>=rn(e).length?{...sn(e),minutos:[]}:null}}var Dn=(e,t)=>t&&e.toLowerCase().startsWith(t.toLowerCase())?``:t,On=e=>e.replace(/^(«?)(\p{Ll})/u,(e,t,n)=>t+n.toUpperCase()),kn=[`Bienvenidos al Grupo de Homicidios de Valdeoro. Soy la inspectora jefa Pilar Arnedo. Antes del caso de verdad, un misterio de andar por casa: alguien se comió el lunes los churros de la comisaría. Cada uno tiene su carpeta en su mitad de la pantalla. Abrid vuestro papel.`,`Lo que os llame la atención, señaladlo: sube al centro, con vuestro color. Señalad una hora, la que queráis.`,`Lo del centro es de los dos. Abrid el papel que ha señalado el otro.`,`Aquí se habla mucho. Cada uno, en una frase: ¿qué tienes? Y fijaos si un papel dice una cosa y otro, otra: en los casos, la gracia está en eso.`,`El subinspector Valero jura que él no ha sido. Preguntadle algo. Y si en el centro hay algo que le pille, enseñádselo. Ojo: si le enseñáis tres cosas que no le pillan, se cierra en banda hasta el capítulo siguiente.`,`Cada capítulo acaba con el informe para la jueza: una frase con huecos. Uno lo rellena con lo del centro y el otro lo firma.`,`Si os atascáis, me pedís una pista. Hoy no hace falta.`,`Al final del caso, cada uno votará en secreto quién lo hizo. Hasta aquí la práctica. Ahora, en serio: tenemos un caso.`],j=(e,t)=>{let n=Gn(e,t);return n===null?``:e.nombres[n]};function An(e,t,n){let r=e.e,i=t.resta;if(r.pausa!==null)return{titulo:`Pausa`,detalle:`Nadie lee · Start para seguir`,resta:null};if(r.votacion)return{titulo:t.titulo,detalle:`La pide ${j(e,r.votacion.pareja)}`,resta:t.resta};switch(r.fase){case`espera`:return{titulo:`Comisaría`,detalle:`Empezad cuando queráis`,resta:null};case`retomar`:return{titulo:`Seguimos el expediente`,detalle:`Siguiente cuando queráis`,resta:null};case`practica`:{let[t,n]={1:[`Abrid vuestro papel`,`Cada uno, en su mitad`],2:[`Señalad una hora`,`Sube al centro con vuestro color`],3:[`Abrid el papel del otro`,`Está en el centro`],4:[`Contad lo que tenéis`,r.ronda?`Habla ${j(e,r.ronda.orden[r.ronda.i])}`:``],5:[`Preguntad a Valero`,`Una pregunta, o enseñadle algo del centro`],6:[`El informe para la jueza`,r.frase?.propuesta?`Firma ${j(e,jn(e,r.frase.portavoz))}`:`Uno lo rellena, el otro firma`],7:[`La ayuda de la inspectora`,`Siguiente cuando queráis`],8:[`Ahora, en serio`,`Siguiente cuando queráis`]}[r.paso]??[`Práctica`,``];return{titulo:t,detalle:`Práctica, paso ${r.paso} de 8 · ${n}`,resta:r.paso===4?i:null}}case`apertura`:return{titulo:`Escuchad a la inspectora`,detalle:`Siguiente cuando queráis`,resta:null};case`lectura`:return{titulo:`Leed y señalad`,detalle:`Cada uno, su carpeta · cuando acabéis, «Leído»`,resta:null};case`ronda`:return{titulo:`Contad lo que tenéis`,detalle:`Habla ${j(e,r.ronda?r.ronda.orden[r.ronda.i]:null)} · luego, «Ya está»`,resta:i};case`investigar`:{if(r.frase)return{titulo:`El informe para la jueza`,detalle:r.frase.propuesta?`Firma ${j(e,jn(e,r.frase.portavoz))}`:`Rellenadlo con lo del centro`,resta:null};let t=E(r).find(e=>e.id===r.sala.persona),n=r.cap===4&&!r.acusacion?.descubierta?`cuando lo tengáis, «Acusar»`:`cuando lo tengáis, «Rellenar el informe»`;return{titulo:`Investigad`,detalle:`${t?`En la sala: ${t.nombre}`:`Sala libre`} · ${n}`,resta:null}}case`acusacion`:return{titulo:`¿Quién fue?`,detalle:`Cada uno vota en secreto`,resta:null};case`votos`:return{titulo:`Los votos`,detalle:`Siguiente: el informe final`,resta:null};case`cierre`:return{titulo:`Capítulo cerrado`,detalle:`Queda guardado · siguiente cuando queráis`,resta:null};case`final`:return{titulo:`Caso cerrado`,detalle:`Buen trabajo, agentes`,resta:null}}return t}var jn=(e,t)=>Gn(e,t)===0?M(e,1):M(e,0);function Mn(e,t,n){let r=e.e,i=M(e,t),a=(e,t,n=!1)=>({titulo:e,detalle:t,urgente:n});if(r.pausa!==null)return a(`Pausa`,`Nadie lee`);if(r.votacion&&r.votacion.votos[i]===void 0)return a(`¿Pista?`,`La pide ${j(e,r.votacion.pareja)}`,!0);if(r.frase?.propuesta&&r.frase.votos[i]===void 0)return a(`Firma el informe`,`¿Se lo mandamos a la jueza?`,!0);if(r.sala.cola.some(e=>e.pareja===i))return a(`Tu pregunta va ahora`,`Mira la sala`);switch(r.fase){case`espera`:return a(`Comisaría`,`Empezad cuando queráis`);case`practica`:{let t=w(r,i);return r.paso===1?a(t.abrio?`Bien`:`Abre tu papel`,t.abrio?`Espera al otro`:`Está abajo, en tu carpeta`,!t.abrio):r.paso===2?r.tablon.some(e=>e.pareja===i)?a(`Bien`,`Espera al otro`):a(`Señala una hora`,`Elígela y pulsa A (o tócala)`,!0):r.paso===3?t.abrioOtro?a(`Bien`,`Espera al otro`):a(`Abre el papel del otro`,`Está en el centro`,!0):r.paso===4?r.ronda?.orden[r.ronda.i]===i?a(`Te toca contar`,`¿Qué tienes? Luego, «Ya está»`,!0):a(`Escucha`,`Habla ${j(e,r.ronda?.orden[r.ronda.i])}`):r.paso===5?a(`Pregunta a Valero`,`O enséñale algo del centro`):r.paso===6?a(`El informe`,`Uno rellena, el otro firma`):a(`Escucha a la inspectora`,`Siguiente cuando queráis`)}case`lectura`:{let e=S(r).length?Object.entries(r.reparto).filter(([e,t])=>t===i&&b().docs.get(e)?.cap===r.cap).length:0;return w(r,i)?.leido?a(`Leído`,`Espera al otro`):a(`Lee: tienes ${e} ${e===1?`papel`:`papeles`}`,`Lo que te chirríe, señálalo · al acabar, «Leído»`)}case`ronda`:return r.ronda?.orden[r.ronda.i]===i?a(`Te toca contar`,`¿Qué tienes? ¿Te huele a algo? Luego, «Ya está»`,!0):a(`Escucha`,`Habla ${j(e,r.ronda?.orden[r.ronda.i])}`);case`investigar`:return r.frase&&!r.frase.propuesta?a(`El informe`,`Rellénalo con lo del centro, o deja que lo haga el otro`):a(`Investiga`,`Lee, señala, pregunta`);case`acusacion`:return r.acusacion?.votos[i]?a(`Voto echado`,`Espera al otro`):a(`Vota en secreto`,`¿Quién lo hizo?`,!0);case`votos`:return a(`Los votos`,`Míralos en el centro`);case`cierre`:return a(`Capítulo cerrado`,`Queda guardado`);case`final`:return a(`Caso cerrado`,`Buen trabajo`);case`apertura`:case`retomar`:return a(`Escucha a la inspectora`,`Siguiente cuando queráis`)}return n}function Nn(e,t){return{formato:1,caso:e.caso,nombres:e.nombres,estado:e.e,guardada:t,creada:e.creada}}function Pn(e,t,n=Date.now()){try{let r=JSON.stringify(Nn(e,n)),i=t.getItem(oe(e.caso));return i&&i!==r&&t.setItem(se(e.caso),i),t.setItem(oe(e.caso),r),!0}catch{return!1}}function Fn(e){let t=e;if(!t||typeof t!=`object`)throw Error(`No es una partida`);if(t.formato===1){let e=t.estado;if(!e||e.v!==1||!Array.isArray(e.parejas)||e.parejas.length<2)throw Error(`Partida incompleta`);if(!Array.isArray(t.nombres)||t.nombres.length!==2)throw Error(`Faltan los nombres`);return{formato:1,caso:typeof t.caso==`string`&&t.caso?t.caso:ae,nombres:[String(t.nombres[0]),String(t.nombres[1])],estado:e,guardada:Number(t.guardada)||0,creada:Number(t.creada)||0}}throw Error(`Formato de partida desconocido: ${String(t.formato)}`)}function In(e,t=Date.now(),n=ae){let r=[oe(n),se(n)];n===`hasta-que-amanezca`&&r.push(ce,le);for(let i of r){let r=e.getItem(i);if(r)try{let e=Fn(JSON.parse(r));if(e.caso!==n)continue;return Ln(e,t)}catch{}}return null}function Ln(e,t){let n=e.estado;n.pausa===null&&e.guardada&&t>e.guardada&&(n.pausa=e.guardada,nn(n,t));for(let e of n.parejas)e.ido||(e.conectada=!0);return{caso:e.caso??`hasta-que-amanezca`,nombres:e.nombres,e:n,creada:e.creada||e.guardada||t}}function Rn(e,t=ae){let n=e.getItem(oe(t))??(t===`hasta-que-amanezca`?e.getItem(`comisaria-dos.partida`):null);n&&e.setItem(se(t),n),e.removeItem(oe(t)),t===`hasta-que-amanezca`&&e.removeItem(ce)}function zn(e,t=Date.now()){return JSON.stringify({comisariaDos:!0,...Nn(e,t)})}function Bn(e,t=Date.now()){let n=JSON.parse(e);if(!n?.comisariaDos)throw Error(`Ese archivo no es una copia de Comisaría`);return Ln(Fn(n),t)}var Vn={lectura:18e5,ronda:9e4,rondaPractica:6e4,votacion:6e4,subido:6e3},Hn=new Set([`empezar`,`siguiente`,`atras`,`saltarPractica`,`pausa`,`acusar`,`descubrir`,`llamar`,`desclavar`,`yaEsta`]),Un=new Set([`mando`,`echar`,`tele`,`telePag`,`teleQuitar`,`seguirExpediente`,`deCero`]);function Wn(e=[...ie],t=Date.now(),n=t%1e6,r={}){let i=Ot(n,t,{...Vn,...r});for(let n of e){let e=kt(i,n,!1,t);if(typeof e==`string`)throw Error(e)}return{caso:ae,nombres:[e[0],e[1]],e:i,creada:t}}var M=(e,t)=>S(e.e)[t]?.id??e.e.parejas[t].id,Gn=(e,t)=>t===M(e,0)?0:t===M(e,1)?1:null;function Kn(e,t,n,r=Date.now()){if(Un.has(n.a))return`Eso no va en la partida de dos`;let i=e.e;for(let e of i.parejas)!e.ido&&!e.conectada&&At(i,e.id,!0);i.jefa||(i.jefa=M(e,0));let a=M(e,t);return Hn.has(n.a)&&(a=i.jefa),(n.a===`hueco`||n.a===`proponer`)&&i.frase&&!i.frase.propuesta&&(i.frase.portavoz=M(e,t)),an(i,a,n,r)}function qn(e,t=Date.now()){en(e.e,t)}function Jn(e,t=Date.now()){let n=e.e,r=Cn(n,t,{url:``,hayGuardada:null});if(r.ahora=An(e,r.ahora,t),n.fase===`practica`&&r.mesa?.k===`inspectora`){let e=kn[n.paso-1];e&&(r.mesa={...r.mesa,paginas:Ee(e)})}let i=[0,1].map(r=>{let i=En(n,M(e,r),t,{hayGuardada:null,error:null,lleno:!1}),a=Mn(e,r,i.toca);return{...i,toca:a}}),a={};for(let t of[0,1])for(let r of wn(n,M(e,t)))a[r]||(a[r]=cn(b().docs.get(r)));let o=n.acusacion?.votos??{};return{mesa:r,jugadores:i,docs:a,nombres:e.nombres,votado:[!!o[M(e,0)],!!o[M(e,1)]]}}var Yn={0:`a`,1:`b`,2:`x`,3:`y`,4:`l`,5:`r`,8:`select`,9:`start`,12:`arriba`,13:`abajo`,14:`izq`,15:`der`},Xn=new Set([`arriba`,`abajo`,`izq`,`der`]),Zn={KeyW:[0,`arriba`],KeyS:[0,`abajo`],KeyA:[0,`izq`],KeyD:[0,`der`],KeyF:[0,`a`],KeyG:[0,`b`],KeyQ:[0,`l`],KeyE:[0,`r`],KeyR:[0,`x`],KeyT:[0,`y`],Digit1:[0,`start`],ArrowUp:[1,`arriba`],ArrowDown:[1,`abajo`],ArrowLeft:[1,`izq`],ArrowRight:[1,`der`],Enter:[1,`a`],Backspace:[1,`b`],Comma:[1,`l`],Period:[1,`r`],KeyK:[1,`x`],KeyL:[1,`y`],Escape:[1,`start`]};function Qn(e,t){let n=new Map,r=``,i=!1,a=()=>{try{return[...navigator.getGamepads?.()??[]].filter(e=>!!e&&e.connected!==!1)}catch{return[]}},o=s=>{if(i)return;let c=a(),l=c.map(e=>`${e.index}:${e.id}`).join(`|`);l!==r&&(r=l,t?.(c.map(e=>({index:e.index,id:e.id}))));for(let t of c){let r=`${t.index}:${t.id}`,i=n.get(r),a=!i;i||n.set(r,i={pulsados:new Set,ejes:new Set,repite:new Map});let o={index:t.index,id:t.id},c=new Set;t.buttons.forEach((e,t)=>{e&&(e.pressed||e.value>.5)&&c.add(t)});let l=new Set,[u=0,d=0]=t.axes??[];if(u<-.6&&l.add(`izq`),u>.6&&l.add(`der`),d<-.6&&l.add(`arriba`),d>.6&&l.add(`abajo`),a)i.pulsados=c,i.ejes=l;else{for(let t of c){let n=Yn[t];i.pulsados.has(t)?n&&Xn.has(n)&&(i.repite.get(n)??1/0)<s&&(e({pad:o,crudo:t},n),i.repite.set(n,s+110)):(e({pad:o,crudo:t},n??null),n&&Xn.has(n)&&i.repite.set(n,s+380))}for(let t of l)i.ejes.has(t)?(i.repite.get(t)??1/0)<s&&(e({pad:o,crudo:-1},t),i.repite.set(t,s+110)):(e({pad:o,crudo:-1},t),i.repite.set(t,s+380));i.pulsados=c,i.ejes=l}}requestAnimationFrame(o)};requestAnimationFrame(o);let s=t=>{let n=Zn[t.code];if(!n)return;let r=t.target;(!r||r.tagName!==`INPUT`&&r.tagName!==`TEXTAREA`)&&(t.preventDefault(),e({teclado:n[0]},n[1]))};return addEventListener(`keydown`,s),{conectados:()=>a().map(e=>({index:e.index,id:e.id})),parar:()=>{i=!0,removeEventListener(`keydown`,s)}}}var $n=e=>({x:e.x+e.w/2,y:e.y+e.h/2});function er(e,t,n){if(!e.length)return null;let r=e.find(e=>e.k===t);if(!r)return e[0].k;let i=$n(r),a=null;for(let t of e){if(t.k===r.k)continue;let e=$n(t),o=e.x-i.x,s=e.y-i.y,c,l;if(n===`abajo`||n===`arriba`){if(c=n===`abajo`?s:-s,n===`abajo`?t.y<r.y+r.h-4:t.y+t.h>r.y+4)continue;l=Math.min(r.x+r.w,t.x+t.w)-Math.max(r.x,t.x)>0?0:Math.abs(o)}else{if(c=n===`der`?o:-o,n===`der`?t.x<r.x+r.w-4&&e.x<=i.x+4:t.x+t.w>r.x+4&&e.x>=i.x-4)continue;l=Math.min(r.y+r.h,t.y+t.h)-Math.max(r.y,t.y)>0?0:Math.abs(s)}if(c<=0)continue;let u=l<=c?c+l*2:1e5+c+l*3;(!a||u<a.p)&&(a={k:t.k,p:u})}return a?.k??null}function tr(e,t,n){let r=null;for(let i of e){let e=$n(i),a=Math.hypot(e.x-t,e.y-n);(!r||a<r.d)&&(r={k:i.k,d:a})}return r?.k??null}function nr(e,t){rr(e,t)}function rr(e,t){let n=Array.from(e.childNodes),r=Array.from(t.childNodes);for(let t=0;t<r.length;t++){let i=r[t],a=n[t];a?ir(a,i)?ar(a,i):e.replaceChild(i,a):e.appendChild(i)}for(let t=r.length;t<n.length;t++)e.removeChild(n[t])}function ir(e,t){if(e.nodeType!==t.nodeType)return!1;if(e.nodeType!==Node.ELEMENT_NODE)return!0;let n=e,r=t;return n.getAttribute(`data-hoja`)===r.getAttribute(`data-hoja`)&&n.tagName===r.tagName&&n.namespaceURI===r.namespaceURI}function ar(e,t){if(e.nodeType!==Node.ELEMENT_NODE){e.nodeValue!==t.nodeValue&&(e.nodeValue=t.nodeValue);return}let n=e,r=t;for(let e of Array.from(n.attributes))r.hasAttribute(e.name)||n.removeAttribute(e.name);for(let e of Array.from(r.attributes))n.getAttribute(e.name)!==e.value&&n.setAttribute(e.name,e.value);`disabled`in n&&(n.disabled=r.disabled),rr(n,r)}function N(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}var or={nuria:{piel:`#e2bb98`,pelo:`#4a2f22`,ropa:`#7a5a8c`,fondo:`#c9bfae`,peinado:`melena`},eloy:{piel:`#d9b08c`,pelo:`#3a3430`,ropa:`#4f6170`,fondo:`#b7c4c9`,peinado:`corto`,bigote:!0},iker:{piel:`#e6c09e`,pelo:`#2b211b`,ropa:`#3f6b8a`,fondo:`#c3cdb9`,peinado:`corto`,barba:!0},adolfo:{piel:`#dcb393`,pelo:`#bdbdbd`,ropa:`#2f3a4a`,fondo:`#c9c0b4`,peinado:`canoso`,gafas:!0},clara:{piel:`#d9a985`,pelo:`#6b3a22`,ropa:`#e8e2d6`,fondo:`#bfc8cc`,peinado:`coleta`},nino:{piel:`#c99671`,pelo:`#3a3430`,ropa:`#5d5a3c`,fondo:`#c9bfae`,peinado:`corto`,gorra:`#2f3a4a`,bigote:!0},fermin:{piel:`#d9b08c`,pelo:`#8a8a8a`,ropa:`#28344a`,fondo:`#b7c4c9`,peinado:`canoso`,gorra:`#28344a`},valero:{piel:`#d9b08c`,pelo:`#3a2c22`,ropa:`#3c5a7a`,fondo:`#b7c4c9`,peinado:`calvo`,bigote:!0},ruiz:{piel:`#c99671`,pelo:`#1f1a17`,ropa:`#6a4a3a`,fondo:`#c9bfae`,peinado:`coleta`},pons:{piel:`#e2bb98`,pelo:`#a0612f`,ropa:`#4b6b4f`,fondo:`#bcc8b3`,peinado:`corto`},arnedo:{piel:`#e0b996`,pelo:`#9a9a9a`,ropa:`#2b3446`,fondo:`#9fb0b8`,peinado:`canoso`,gafas:!0}};function sr(e,t=!1){let n=or[e]??{piel:`#d9b08c`,pelo:`#555`,ropa:`#555`,fondo:`#bbb`,peinado:`corto`},r=t?``:`<rect width="200" height="200" fill="${n.fondo}"/>`;return r+=`<path d="M20 200 C25 150 60 135 100 135 C140 135 175 150 180 200 Z" fill="${n.ropa}"/>`,r+=`<path d="M85 120 L115 120 L118 145 L82 145 Z" fill="${n.piel}"/>`,r+=`<path d="M86 138 L100 160 L114 138" fill="none" stroke="#e9e3d6" stroke-width="5"/>`,n.peinado===`coleta`&&(r+=`<ellipse cx="140" cy="88" rx="16" ry="26" fill="${n.pelo}"/>`),n.peinado===`melena`&&(r+=`<path d="M60 90 C52 40 148 40 140 90 L146 140 L120 130 L80 130 L54 140 Z" fill="${n.pelo}"/>`),r+=`<ellipse cx="100" cy="86" rx="35" ry="42" fill="${n.piel}"/>`,n.peinado===`calvo`?r+=`<path d="M66 82 C64 60 72 48 80 46 L78 80 Z M134 82 C136 60 128 48 120 46 L122 80 Z" fill="${n.pelo}"/>`:n.peinado===`canoso`?r+=`<path d="M63 86 C58 44 90 34 104 36 C128 38 144 54 137 86 C132 66 118 58 100 58 C84 58 70 66 63 86 Z" fill="${n.pelo}"/>`:r+=`<path d="M64 90 C56 40 100 30 112 38 C140 44 146 70 136 92 C132 70 118 60 100 60 C84 60 72 70 64 90 Z" fill="${n.pelo}"/>`,n.gorra&&(r+=`<path d="M62 64 C64 34 136 34 138 64 Z" fill="${n.gorra}"/><rect x="58" y="60" width="96" height="9" rx="4" fill="${n.gorra}"/>`),r+=`<circle cx="87" cy="86" r="3.5" fill="#2a2420"/><circle cx="113" cy="86" r="3.5" fill="#2a2420"/>`,r+=`<path d="M80 76 L94 74 M106 74 L120 76" stroke="#3a2c22" stroke-width="3" stroke-linecap="round"/>`,n.gafas&&(r+=`<circle cx="87" cy="86" r="10" fill="none" stroke="#333" stroke-width="2.5"/><circle cx="113" cy="86" r="10" fill="none" stroke="#333" stroke-width="2.5"/><path d="M97 86 L103 86" stroke="#333" stroke-width="2.5"/>`),n.barba&&(r+=`<path d="M66 92 C68 130 132 130 134 92 C128 118 72 118 66 92 Z" fill="${n.pelo}" opacity=".85"/>`),n.bigote&&(r+=`<path d="M86 106 C94 100 106 100 114 106 C106 108 94 108 86 106 Z" fill="${n.pelo}"/>`),r+=`<path d="M92 112 C97 115 103 115 108 112" stroke="#8a5a44" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,`<svg class="retrato-svg" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${r}</svg>`}function cr(e,t,n){return e.map(e=>{let r=N(e.t).replace(/(\d) (€|%)/g,`$1&nbsp;$2`);return e.b&&(r=`<b>${r}</b>`),e.i&&(r=`<i>${r}</i>`),e.r&&t&&(r=`<span class="rec${n?.has(e.r)?` clavado`:``}${e.t.length<=14?` junto`:``}" data-r="${e.r}" data-rt="${N(e.rt??e.t)}">${r}</span>`),r}).join(``)}function lr(e,t,n){if(e.k===`pre`)return`<pre>${N(e.t)}</pre>`;if(e.k===`tabla`)return`<table>${e.cab?`<thead><tr>${e.cab.map(e=>`<th>${cr(e,t,n)}</th>`).join(``)}</tr></thead>`:``}<tbody>${e.filas.map(e=>`<tr>${e.map(e=>`<td>${cr(e,t,n)}</td>`).join(``)}</tr>`).join(``)}</tbody></table>`;let r=e.k===`h`?`h3`:e.k===`cita`?`blockquote`:e.k===`li`?`p class="li"`:`p`,i=r.split(` `)[0];return`<${r}>${cr(e.tr,t,n)}</${i}>`}function ur(e,t=!1,n){return(e?.bloques??[]).map(e=>lr(e,t,n)).join(``)}var P=(e,t,n,r=26)=>`<g class="plaquita"><rect x="${e-r}" y="${t-r}" width="${2*r}" height="${2*r}" rx="5" fill="#f2c230" stroke="#3a2e10" stroke-width="3"/><text x="${e}" y="${t+r*.38}" text-anchor="middle" font-size="${r*1.15}" font-weight="800" fill="#1d1608" font-family="Helvetica, Arial, sans-serif">${n}</text></g>`;function dr(){return`<svg viewBox="0 0 960 560" class="dibujo" xmlns="http://www.w3.org/2000/svg">
  <defs><radialGradient id="flash" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#efe7d6"/><stop offset="1" stop-color="#8f8676"/></radialGradient></defs>
  <rect width="960" height="560" fill="url(#flash)"/>
  <rect x="0" y="420" width="960" height="140" fill="#6d6457"/>
  <!-- persiana (7) -->
  <rect x="40" y="60" width="230" height="250" fill="#b9b1a1" stroke="#4b443a" stroke-width="4"/>
  ${Array.from({length:14},(e,t)=>`<line x1="44" x2="266" y1="${74+t*17}" y2="${74+t*17}" stroke="#7d7566" stroke-width="3"/>`).join(``)}
  ${P(155,40,`7`)}
  <!-- calendario (8) -->
  <rect x="300" y="70" width="130" height="160" fill="#f7f3ea" stroke="#4b443a" stroke-width="3"/>
  <rect x="300" y="70" width="130" height="34" fill="#8a2f24"/>
  <text x="365" y="94" text-anchor="middle" font-size="20" fill="#fff" font-family="Helvetica, Arial" font-weight="700">NOVIEMBRE</text>
  ${Array.from({length:20},(e,t)=>`<rect x="${310+t%5*23}" y="${114+Math.floor(t/5)*24}" width="18" height="18" fill="#ddd5c4"/>`).join(``)}
  <circle cx="365" cy="147" r="15" fill="none" stroke="#c0281c" stroke-width="4"/>
  <text x="365" y="222" text-anchor="middle" font-size="15" fill="#c0281c" font-family="Helvetica, Arial" font-weight="800">GALA 30 AÑOS</text>
  ${P(455,90,`8`)}
  <!-- estantería (6) -->
  <rect x="610" y="40" width="330" height="380" fill="#5b4a37" stroke="#3a2e22" stroke-width="4"/>
  <rect x="610" y="160" width="330" height="14" fill="#3a2e22"/>
  <rect x="610" y="300" width="330" height="14" fill="#3a2e22"/>
  <rect x="630" y="70" width="60" height="80" fill="#e7dfcf" stroke="#3a2e22" stroke-width="3"/>
  <rect x="705" y="70" width="60" height="80" fill="#e7dfcf" stroke="#3a2e22" stroke-width="3"/>
  <rect x="700" y="140" width="40" height="20" fill="#d6cdbb" stroke="#9a8f7a" stroke-width="2" stroke-dasharray="4 3"/>
  <g><rect x="770" y="128" width="48" height="32" fill="#1b1b1b"/><line x1="794" y1="128" x2="794" y2="56" stroke="#c9c9c9" stroke-width="7"/><circle cx="794" cy="56" r="9" fill="#c9c9c9"/><line x1="794" y1="80" x2="776" y2="72" stroke="#c9c9c9" stroke-width="4"/><line x1="794" y1="80" x2="812" y2="72" stroke="#c9c9c9" stroke-width="4"/></g>
  <g><rect x="840" y="138" width="26" height="22" fill="#6b5a2e"/><path d="M846 138 L860 138 L864 104 L842 104 Z" fill="#b8963c"/></g>
  <g><rect x="880" y="140" width="24" height="20" fill="#6b5a2e"/><circle cx="892" cy="122" r="14" fill="#a8a8a8"/></g>
  <g><rect x="640" y="280" width="26" height="20" fill="#6b5a2e"/><path d="M644 280 L662 280 L668 250 L638 250 Z" fill="#9c8a55"/></g>
  ${P(794,205,`6`)}
  <!-- monitor con pósit (4) -->
  <rect x="300" y="250" width="250" height="150" rx="8" fill="#151515" stroke="#3b3b3b" stroke-width="6"/>
  <rect x="408" y="400" width="34" height="22" fill="#3b3b3b"/>
  <g transform="rotate(-4 470 300)"><rect x="440" y="250" width="150" height="72" fill="#f4dc5c" stroke="#a88f1c" stroke-width="2"/><text x="515" y="280" text-anchor="middle" font-size="22" font-family="'Marker Felt','Comic Sans MS',cursive" fill="#1d2a6b">ralcolea</text><text x="515" y="308" text-anchor="middle" font-size="22" font-family="'Marker Felt','Comic Sans MS',cursive" fill="#1d2a6b">Lechuza96</text></g>
  ${P(300,250,`4`)}
  <!-- mesa de mezclas (3) -->
  <rect x="150" y="410" width="460" height="70" fill="#2b2b2b" stroke="#111" stroke-width="4"/>
  ${Array.from({length:12},(e,t)=>`<rect x="${170+t*36}" y="${t===8?418:448}" width="12" height="${t===8?52:22}" fill="#bdbdbd"/>`).join(``)}
  <rect x="330" y="372" width="90" height="28" rx="4" fill="#4a1714" stroke="#111" stroke-width="2"/><text x="375" y="392" text-anchor="middle" font-size="15" fill="#8a5b57" font-family="Helvetica, Arial" font-weight="800">EN ANTENA</text>
  ${P(130,440,`3`)}
  <!-- taza (5) -->
  <g><path d="M560 386 L596 386 L592 412 L564 412 Z" fill="#f1ede4" stroke="#6b6458" stroke-width="2"/><path d="M596 392 q14 4 0 14" fill="none" stroke="#6b6458" stroke-width="3"/></g>
  ${P(578,350,`5`,22)}
  <!-- cuerpo tapado (1) y auriculares (2) -->
  <path d="M560 500 Q700 460 880 488 L900 540 L560 548 Z" fill="#eeeae2" stroke="#9c958a" stroke-width="3"/>
  <rect x="890" y="500" width="34" height="22" rx="6" fill="#1d1d1d"/><rect x="892" y="524" width="34" height="20" rx="6" fill="#1d1d1d"/>
  ${P(720,455,`1`)}
  <g><path d="M300 520 a40 40 0 0 1 80 0" fill="none" stroke="#1b1b1b" stroke-width="9"/><rect x="288" y="512" width="24" height="30" rx="8" fill="#1b1b1b"/><rect x="368" y="512" width="24" height="30" rx="8" fill="#1b1b1b"/><path d="M392 530 C 450 520 420 470 400 480" fill="none" stroke="#1b1b1b" stroke-width="4"/></g>
  ${P(250,505,`2`)}
  <text x="20" y="545" font-size="22" font-family="'Courier New', monospace" fill="#1d1608" font-weight="700">PRUEBA 1J · LOCUTORIO 1</text>
</svg>`}function fr(){return`<svg viewBox="0 0 960 560" class="dibujo" xmlns="http://www.w3.org/2000/svg">
  <rect width="960" height="560" fill="#9a9a96"/>
  <rect x="60" y="470" width="840" height="46" fill="#f3efe3" stroke="#555" stroke-width="2"/>
  ${Array.from({length:85},(e,t)=>`<line x1="${70+t*10}" x2="${70+t*10}" y1="470" y2="${t%10==0?496:t%5==0?488:482}" stroke="#333" stroke-width="2"/>`).join(``)}
  ${Array.from({length:9},(e,t)=>`<text x="${70+t*100}" y="512" font-size="14" text-anchor="middle" font-family="Helvetica, Arial" fill="#222">${t}</text>`).join(``)}
  <path d="M190 400 C 190 300 260 230 360 220 L 610 200 C 660 196 700 214 740 236 L 860 300 C 880 312 870 340 846 336 L 740 312 C 760 340 760 390 720 420 L 300 440 C 230 444 190 430 190 400 Z" fill="#d9b49a" stroke="#8a6a55" stroke-width="4"/>
  ${[0,1,2].map(e=>`<path d="M${470+e*34} ${236+e*2} C ${480+e*34} 280 ${490+e*34} 320 ${500+e*34} ${352-e*4}" fill="none" stroke="#b3202a" stroke-width="7" stroke-linecap="round"/>`).join(``)}
  <g transform="rotate(12 220 140)"><rect x="140" y="110" width="160" height="56" rx="16" fill="#e3c39a" stroke="#9e8461" stroke-width="3"/><rect x="190" y="118" width="60" height="40" rx="6" fill="#efdcc0"/></g>
  <text x="20" y="40" font-size="22" font-family="'Courier New', monospace" fill="#1d1608" font-weight="700">PRUEBA 4K</text>
</svg>`}var pr=e=>`<rect x="0" y="0" width="480" height="36" fill="rgba(0,0,0,.55)"/><text x="12" y="26" font-size="24" fill="#fff" font-family="'Courier New', monospace" font-weight="700">${N(e)}</text>`,F=(e,t,n=1,r=``)=>`<g transform="translate(${e} ${t}) scale(${n})"><circle cx="0" cy="-70" r="16" fill="#cfcfcf"/><rect x="-18" y="-52" width="36" height="58" rx="10" fill="#9a9a9a"/><rect x="-16" y="6" width="12" height="46" fill="#777"/><rect x="4" y="6" width="12" height="46" fill="#777"/>${r}</g>`;function mr(e,t,n){let r=n.n,i=n.ve.map(e=>e.t).join(``),a=``;if(e===`0D`)a=`<rect x="0" y="0" width="480" height="270" fill="#3d3d3d"/><rect x="300" y="60" width="110" height="200" fill="#222" stroke="#888" stroke-width="3"/><text x="355" y="52" text-anchor="middle" font-size="20" fill="#ccc" font-family="Helvetica">COCINA</text>${F(t===0?270:230,230,1.4,t===1?`<g fill="#fff"><circle cx="-6" cy="-60" r="2"/><circle cx="0" cy="-59" r="2"/><circle cx="6" cy="-60" r="2"/><circle cx="3" cy="-62" r="2"/></g>`:``)}`;else if(e===`2H`){let e=t>=2?`<rect x="14" y="-50" width="18" height="34" rx="5" fill="#555"/>`:``;a=`<rect width="480" height="270" fill="#4a4a4a"/><rect x="40" y="40" width="120" height="220" fill="#2a2a2a" stroke="#999" stroke-width="3"/><text x="100" y="30" text-anchor="middle" font-size="18" fill="#ccc" font-family="Helvetica">CALLE</text><rect x="300" y="170" width="170" height="70" fill="#6a6a6a" stroke="#999" stroke-width="3"/>${F(400,160,.9)}${t===2?`<rect x="330" y="150" width="14" height="20" fill="#eee"/>`:``}${F(t%2==0?190:140,250,1.3,t<2?`<rect x="-20" y="-54" width="40" height="62" rx="12" fill="#3c3c3c"/>`:e)}`}else if(e===`2I`){let e=e=>t===3||t===4?e===2?`#f2e6a0`:`#1a1a1a`:t>=5?`#1a1a1a`:`#555`,n=[0,1,2,3].map(t=>`<rect x="${40+t*110}" y="14" width="70" height="50" fill="${e(t)}" stroke="#aaa" stroke-width="2"/><text x="${75+t*110}" y="80" text-anchor="middle" font-size="16" fill="#ddd" font-family="Helvetica" font-weight="700">${t+1}</text>`).join(``),r=(e,t)=>`<g><rect x="${e}" y="190" width="90" height="44" rx="10" fill="#8c8c8c"/><rect x="${e+14}" y="172" width="60" height="26" rx="8" fill="#6d6d6d"/>${t?`<rect x="${e+18}" y="222" width="54" height="12" fill="#eee"/><text x="${e+45}" y="232" text-anchor="middle" font-size="10" fill="#000" font-family="Helvetica" font-weight="700">${t}</text>`:``}</g>`,i=t>=1;a=`<rect width="480" height="270" fill="#3a3a3a"/>${n}<rect x="400" y="96" width="50" height="80" fill="#222" stroke="#aaa" stroke-width="3"/><text x="425" y="92" text-anchor="middle" font-size="12" fill="#ddd" font-family="Helvetica">PUERTA</text>${[1,2,3,4].map(e=>`<rect x="${10+(e-1)*98}" y="160" width="94" height="104" fill="none" stroke="#bbb" stroke-width="2" stroke-dasharray="6 4"/><text x="${57+(e-1)*98}" y="258" text-anchor="middle" font-size="16" fill="#ddd" font-family="Helvetica" font-weight="700">${e}</text>`).join(``)}${r(110,t===2?`4417 KHD`:void 0)}${i?r(208):``}${t===2?F(180,250,.8):t===6?F(220,250,.8):t===7?F(425,250,.8):``}`}else a=e===`2J`?`<rect width="480" height="270" fill="#444"/><rect x="0" y="150" width="480" height="120" fill="#555"/><rect x="380" y="20" width="70" height="70" fill="#2a2a2a"/><path d="M405 35 h20 v15 h15 v20 h-15 v15 h-20 v-15 h-15 v-20 h15 z" fill="#ddd"/>${t<=2?`<g><rect x="60" y="180" width="110" height="46" rx="12" fill="#7a7a7a"/><rect x="80" y="162" width="70" height="26" rx="8" fill="#5f5f5f"/></g>`:``}${t>=1?`<g><rect x="300" y="176" width="150" height="54" rx="12" fill="#e6e6e6"/><rect x="330" y="154" width="90" height="28" rx="8" fill="#cfcfcf"/><text x="360" y="216" text-anchor="middle" font-size="22" fill="#000" font-family="Helvetica" font-weight="800">112</text></g>`:``}${t===0||t===2?F(t===0?220:180,240,.8,`<rect x="14" y="-50" width="18" height="34" rx="5" fill="#333"/>`):``}`:`<rect width="480" height="270" fill="#444"/>`;return`<figure class="fotograma"><svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg" style="filter:grayscale(1)">${a}${pr(r)}</svg><figcaption>${N(i)}</figcaption></figure>`}function hr(){let e=(e,t,n,r,i,a=``,o=`#efe8d8`)=>`<rect x="${e}" y="${t}" width="${n}" height="${r}" fill="${o}" stroke="#2a2a2a" stroke-width="4"/><text x="${e+n/2}" y="${t+r/2+(a?-4:10)}" text-anchor="middle" font-size="26" font-weight="800" fill="#1b2a44" font-family="Helvetica, Arial">${i}</text>${a?`<text x="${e+n/2}" y="${t+r/2+26}" text-anchor="middle" font-size="20" fill="#333" font-family="Helvetica, Arial">${a}</text>`:``}`;return`<svg viewBox="0 0 960 560" class="dibujo" xmlns="http://www.w3.org/2000/svg">
  <rect width="960" height="560" fill="#d8cfbb"/>
  <text x="480" y="30" text-anchor="middle" font-size="22" font-family="'Courier New', monospace" font-weight="700" fill="#1b2a44">APARCAMIENTO DE ATRÁS (cámara)</text>
  ${[1,2,3,4].map((e,t)=>`<text x="${[95,255,480,790][t]}" y="58" text-anchor="middle" font-size="20" font-weight="800" fill="#7a1f16" font-family="Helvetica">ventana ${e}</text>`).join(``)}
  ${e(20,70,150,130,`ASEO`)}
  ${e(170,70,170,130,`COCINITA`)}
  ${e(340,70,280,130,`CABINA DE`,`EDICIÓN (PC-07)`,`#f6e7b8`)}
  ${e(620,70,320,130,`ESCALERA DE`,`SERVICIO → puerta trasera`)}
  ${e(20,200,150,190,`ESCALERA`,`PRINCIPAL`)}<text x="95" y="345" text-anchor="middle" font-size="20" fill="#333" font-family="Helvetica, Arial">(portal)</text>
  <rect x="170" y="200" width="770" height="190" fill="#e4dccb" stroke="#2a2a2a" stroke-width="4"/>
  <text x="300" y="226" text-anchor="middle" font-size="20" font-weight="800" fill="#555" font-family="Helvetica">PASILLO</text>
  ${e(200,240,200,120,`LOCUTORIO 2`,`sin ventanas`)}
  ${e(500,236,380,128,`LOCUTORIO 1 (LOC-1)`,`sin ventanas · persiana`,`#f2d9cf`)}
  ${e(20,390,190,130,`RECEPCIÓN`)}
  ${e(210,390,270,130,`DESPACHO`,`DIRECCIÓN (DIR-1)`)}
  ${e(480,390,230,130,`SALA TÉCNICA`,`(PC-04)`)}
  ${e(710,390,230,130,`PRODUCCIÓN`,`(PROD-1)`)}
  <text x="480" y="550" text-anchor="middle" font-size="22" font-family="'Courier New', monospace" font-weight="700" fill="#1b2a44">CALLE PLATERÍAS</text>
</svg>`}var gr={"0A":`registro`,"0B":`posit`,"0F":`oficial`,"1A":`oficial`,"1B":`registro`,"1C":`transcripcion`,"1D":`listado`,"1E":`listado`,"2B":`manuscrito`,"2C":`listado`,"2D":`registro`,"2F":`listado`,"2G":`libreta`,"3A":`listado`,"3B":`oficial`,"3D":`oficial`,"4E":`oficial`,"4G":`oficial`,"4I":`listado`},_r=[[/^Tique/i,`tique`],[/^Chat|WhatsApp/i,`chat`],[/^Cámara/i,`camara`],[/^Foto/i,`foto`],[/^Plano/i,`plano`],[/^Correo/i,`correo`],[/^Extracto/i,`extracto`],[/^Red social/i,`red`],[/periódico|^Recorte/i,`periodico`],[/^Web/i,`web`],[/^Pósit|^Nota/i,`posit`],[/^Libreta/i,`libreta`],[/^Libro|a mano/i,`manuscrito`],[/^Tabla|^Registro|^Listado/i,`registro`],[/^Transcripción/i,`transcripcion`]];function vr(e){if(e.forma===`camara`)return`camara`;if(e.forma===`foto`)return`foto`;if(e.forma===`plano`)return`plano`;if(gr[e.id])return gr[e.id];for(let[t,n]of _r)if(t.test(e.tipo))return n;return`oficial`}var yr={tique:`Tique`,chat:`Chat de móvil`,camara:`Fotograma de cámara`,foto:`Foto de la escena`,plano:`Plano`,oficial:`Parte con sello`,transcripcion:`Transcripción`,listado:`Listado de ordenador`,registro:`Hoja de registro`,manuscrito:`Libro escrito a mano`,libreta:`Página de libreta`,posit:`Pósit`,extracto:`Extracto del banco`,periodico:`Periódico`,web:`Página web`,red:`Red social`,correo:`Correo`};function I(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}var br=e=>mt[e]?.hex??`#888`;function xr(e){let t=br(e).replace(`#`,``),[n,r,i]=[0,2,4].map(e=>parseInt(t.slice(e,e+2),16));return`rgba(${n},${r},${i},0.42)`}function Sr(e,t){let n=I(e.t).replace(/(\d) (€|%)/g,`$1&nbsp;$2`);if(e.b&&(n=`<b>${n}</b>`),e.i&&(n=`<i>${n}</i>`),!e.r)return n;let r=t.marcas.get(e.r),i=[`rec`];r!==void 0&&i.push(`clavado`),e.t.length<=14&&i.push(`junto`),t.tocable||i.push(`quieto`);let a=r===void 0?``:` style="--m:${xr(r)};--mc:${br(r)}"`;return`<span class="${i.join(` `)}" data-r="${I(e.r)}" data-rt="${I(e.rt??e.t)}"${a}>${n}</span>`}var L=(e,t)=>e.map(e=>Sr(e,t)).join(``);function R(e,t){if(e.k===`pre`)return`<pre>${I(e.t)}</pre>`;if(e.k===`tabla`){let n=(e.cab??e.filas[0]??[]).length;if(t.estrecho&&n>=4){let n=t=>e.cab?.[t]?` data-et="${I(z(e.cab[t]))}"`:``;return`<table class="apilada">${e.cab?`<thead><tr>${e.cab.map(e=>`<th>${L(e,t)}</th>`).join(``)}</tr></thead>`:``}<tbody>${e.filas.map(e=>`<tr>${e.map((e,r)=>`<td${n(r)}${z(e).trim()?``:` class="vacia"`}><span class="v">${L(e,t)}</span></td>`).join(``)}</tr>`).join(``)}</tbody></table>`}return`<table>${e.cab?`<thead><tr>${e.cab.map(e=>`<th>${L(e,t)}</th>`).join(``)}</tr></thead>`:``}<tbody>${e.filas.map(e=>`<tr>${e.map(e=>`<td>${L(e,t)}</td>`).join(``)}</tr>`).join(``)}</tbody></table>`}return e.k===`h`?`<h3>${L(e.tr,t)}</h3>`:e.k===`cita`?`<blockquote>${L(e.tr,t)}</blockquote>`:e.k===`li`?`<p class="li">${L(e.tr,t)}</p>`:`<p>${L(e.tr,t)}</p>`}var z=e=>e.map(e=>e.t).join(``),Cr=e=>e.k===`p`&&e.tr.length>0&&e.tr.every(e=>e.i||!e.t.trim());function B(e){let t=0;for(;t<e.length&&e[t].b;)t++;return{cabeza:e.slice(0,t),resto:e.slice(t)}}var wr=(e,t)=>`<div class="pp-aclara">${e.k===`p`?L(e.tr,t):R(e,t)}</div>`,Tr=(e,t)=>e.map(e=>Cr(e)?wr(e,t):R(e,t)).join(``);function Er(e,t,n=`campo`){if(e.k!==`p`&&e.k!==`li`)return R(e,t);let{cabeza:r,resto:i}=B(e.tr);return!r.length||!i.length||!/[:\]]\s*$/.test(z(r))?R(e,t):`<div class="${n}${e.k===`li`?` li`:``}"><span class="et">${L(r,t)}</span><span class="tx">${L(i,t)}</span></div>`}var Dr=e=>e.match(/<svg[\s\S]*<\/svg>/)?.[0]??``,Or=(e,t,n,r)=>`${r.inicio&&t[0]?.k!==`p`?`<div class="cab">${I(e.titulo)}</div>`:``}${t.map(e=>e.k===`p`?`<div class="cab">${L(e.tr,n)}</div>`:e.k===`tabla`?e.filas.map(e=>{let t=e[0]?.some(e=>e.b)?` tot`:``,[r,...i]=e;return`<div class="fila${t}"><span>${L(r??[],n)}</span><span class="der">${i.map(e=>L(e,n)).join(` `)}</span></div>`}).join(``):R(e,n)).join(``)}`;function kr(e){let{cabeza:t,resto:n}=B(e),r=z(t).trim();return!t.length||!n.length||!r.endsWith(`:`)?null:r.slice(0,-1).split(`·`).pop().trim()}function Ar(e){let t=[];for(let n of e.paginas)for(let e of n.bloques)if(e.k===`p`){let n=kr(e.tr);n&&!t.includes(n)&&t.push(n)}return t.find(t=>e.titulo.includes(t))??t[1]??null}var jr=(e,t,n)=>{let r=Ar(e),i=t.map(e=>{if(e.k!==`p`)return`<div class="aviso">${R(e,n)}</div>`;let t=kr(e.tr);if(!t)return`<div class="aviso">${L(e.tr,n)}</div>`;let{cabeza:i,resto:a}=B(e.tr);return`<div class="burb${t===r?` yo`:``}"><div class="quien">${L(i,n)}</div><div class="dice">${L(a,n)}</div></div>`}).join(``);return`<div class="barra"><i></i><span>${I(e.titulo)}</span></div><div class="cuerpo">${i}</div>`};function Mr(e){let t=new Map,n=0;for(let r of e.paginas)for(let i of r.bloques)if(i.k===`li`){let r=e.elementos?.[n];r&&t.set(i,{e:r,i:n}),n++}return t}var Nr=(e,t,n)=>{let r=Mr(e),i=t.map(t=>{let i=r.get(t);return!i||t.k!==`li`?Cr(t)?wr(t,n):`<div class="nota">${R(t,n)}</div>`:`<figure class="fotog"><div class="img">${Dr(mr(e.id,i.i,i.e))}<span class="rec-luz">REC</span></div><figcaption>${L(t.tr,n)}</figcaption></figure>`}).join(``);return`<div class="barra"><span>CAM</span><span>${I(e.titulo)}</span></div>${i}`},Pr={"1J":dr,"4K":fr},Fr=(e,t,n)=>{let r=Pr[e.id]?.()??``,i=t.map(e=>{if(e.k!==`li`)return Tr([e],n);let{cabeza:t,resto:r}=B(e.tr);return t.length?`<div class="plaq"><span class="n">${L(t,n)}</span><span class="tx">${L(r,n)}</span></div>`:`<div class="plaq sin-n"><span class="tx">${L(e.tr,n)}</span></div>`}).join(``);return`<div class="marco">${r?`<div class="img">${r}</div>`:``}<div class="pie">${I(e.titulo)}</div></div><div class="plaquitas">${i}</div>`},Ir=(e,t,n)=>`<div class="img">${hr()}</div><div class="rotulos">${t.map(e=>Er(e,n,`sala`)).join(``)}</div>`,Lr=(e,t,n,r)=>{let i=0,a=``;for(;r.inicio&&i<t.length&&t[i].k===`p`&&t[i].tr[0]?.b&&i<2;)a+=`<div class="membrete">${L(t[i].tr,n)}</div>`,i++;let o=t.slice(i).map(e=>Cr(e)?wr(e,n):e.k===`li`||e.k===`p`?Er(e,n):R(e,n)).join(``);return`${r.inicio?`<div class="pp-sellito" aria-hidden="true"><span>COMISARÍA</span><b>ENTRADA</b><span>VALDEORO</span></div>`:``}<div class="tit">${I(e.titulo)}</div>${a}<div class="cuerpo">${o}</div>`},Rr=(e,t,n)=>`<div class="tit">${I(e.titulo)}</div>${t.map(e=>Cr(e)?wr(e,n):Er(e,n,`linea`)).join(``)}`,zr=(e,t,n,r)=>`${r.inicio||t[0]?.k===`tabla`?`<div class="tit">${I(e.titulo)}</div>`:``}<div class="cuerpo">${Tr(t,n)}</div>`,Br=(e,t,n)=>t.map(e=>Cr(e)?wr(e,n):R(e,n)).join(``),Vr={tique:Or,chat:jr,camara:Nr,foto:Fr,plano:Ir,oficial:Lr,transcripcion:Rr,listado:zr,registro:zr,manuscrito:zr,libreta:Br,posit:Br,extracto:(e,t,n,r)=>{let i=t.map((e,t)=>e.k===`p`&&t===0&&r.inicio?`<div class="banco"><i></i><div>${L(e.tr,n)}</div></div>`:e.k===`p`?`<div class="saldo">${L(e.tr,n)}</div>`:e.k===`tabla`?`<table>${e.cab?`<thead><tr>${e.cab.map(e=>`<th>${L(e,n)}</th>`).join(``)}</tr></thead>`:``}<tbody>${e.filas.map(e=>`<tr>${e.map((t,r)=>{let i=z(t).trim();return`<td class="c${r}${r===e.length-1?/^[−-]/.test(i)?` neg`:/^\+/.test(i)?` pos`:``:``}">${L(t,n)}</td>`}).join(``)}</tr>`).join(``)}</tbody></table>`:R(e,n)).join(``);return r.inicio?i:`<div class="banco peq"><i></i><div>${I(e.titulo)}</div></div>${i}`},periodico:(e,t,n,r)=>{let i=``,a=[],o=()=>{a.length&&(i+=`<div class="cols">${a.join(``)}</div>`),a=[]};return t.forEach((e,t)=>{if(e.k===`p`&&t===0&&r.inicio&&e.tr[0]?.b){let[t,...r]=e.tr;i+=`<div class="cabecera">${L([t],n)}</div><div class="fecha">${L(r,n)}</div>`}else e.k===`h`?(o(),i+=`<h3>${L(e.tr,n)}</h3>`):e.k===`p`&&e.tr.every(e=>e.b||!e.t.trim())?(o(),i+=`<p class="entradilla">${L(e.tr,n)}</p>`):a.push(R(e,n))}),o(),r.inicio?i:`<div class="fecha">${I(e.titulo)}</div>${i}`},web:(e,t,n,r)=>{let i=I(e.titulo),a=0;r.inicio&&t[0]?.k===`p`&&t[0].tr.every(e=>e.b||!e.t.trim()||/^[\s·]+$/.test(e.t))&&(i=L(t[0].tr,n),a=1);let o=t.slice(a).map(e=>{if(e.k===`p`&&e.tr[0]?.b&&/^Ep\.|^Episodio/i.test(z(e.tr))){let{cabeza:t,resto:r}=B(e.tr);return`<div class="ficha"><div class="et">${L(t,n)}</div><div>${L(r,n)}</div></div>`}return Tr([e],n)}).join(``);return`<div class="nav"><i></i><i></i><i></i><span class="dir">${i}</span></div><div class="cuerpo">${o}</div>`},red:(e,t,n,r)=>t.map((e,t)=>{if(e.k!==`p`)return R(e,n);if(t===0&&r.inicio&&e.tr[0]?.b){let t=e.tr.filter(e=>e.b&&/\p{L}/u.test(e.t));return`<div class="perfil"><i>${I((t[1]??t[0]??e.tr[0]).t.trim().charAt(0))}</i><div>${L(e.tr,n)}</div></div>`}let{cabeza:i,resto:a}=B(e.tr);if(!i.length)return`<div class="post">${L(e.tr,n)}</div>`;let o=a.length;for(;o>0&&a[o-1].i;)o--;let s=a.slice(o);return`<div class="post"><div class="cuando">${L(i,n)}</div><div class="dice">${L(a.slice(0,o),n)}</div>${s.length?`<div class="gusta">${L(s,n)}</div>`:``}</div>`}).join(``),correo:(e,t,n)=>{let r=[],i=[];for(let e of t){if(e.k===`p`&&!i.length){if(Cr(e)){r.push(`<div class="nota-c">${L(e.tr,n)}</div>`);continue}let{cabeza:t,resto:i}=B(e.tr);if(t.length&&/:\s*$/.test(z(t))){r.push(`<div class="campo"><span class="et">${L(t,n)}</span><span class="tx">${L(i,n)}</span></div>`);continue}}i.push(e.k===`cita`?`<p>${L(e.tr,n)}</p>`:Tr([e],n))}return`${r.length?`<div class="cab">${r.join(``)}</div>`:`<div class="cab sigue"><span>${I(e.titulo)}</span></div>`}<div class="cuerpo">${i.join(``)}</div>`}};function Hr(e,t){let n=vr(e),r=e.paginas.length,i=Math.max(0,Math.min(t.pag,r-1)),a={tocable:t.tocable,marcas:t.marcas,estrecho:t.tamano===`movil`},o=Vr[n](e,e.paginas[i]?.bloques??[],a,{pag:i,inicio:i===0,tamano:t.tamano}),s=r>1?`<div class="pp-pag">${i+1} / ${r}</div>`:``;return`<div lang="es" class="pp pp-${t.tamano} pp-${n}${t.tocable?` pp-tocable`:``}" data-doc="${I(e.id)}" data-molde="${n}" data-pag="${i}">${o}${s}</div>`}function Ur(e){let t=e=>`<svg viewBox="0 0 74 74" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${e}</svg>`,n=(e,t,n,r,i=8,a=`#9aa0a8`)=>Array.from({length:r},(r,o)=>`<rect x="${e}" y="${t+o*i}" width="${n-o%2*8}" height="3" rx="1.5" fill="${a}"/>`).join(``);switch(e){case`tique`:return t(`<rect width="74" height="74" fill="#e9e4d8"/><path d="M18 6h38v56l-4.75 5-4.75-5-4.75 5-4.75-5-4.75 5-4.75-5-4.75 5L18 62z" fill="#fff" stroke="#b9b3a5"/>${n(23,14,28,4)}<rect x="23" y="50" width="28" height="4" fill="#555"/>`);case`chat`:return t(`<rect width="74" height="74" fill="#ece5dd"/><rect width="74" height="16" fill="#2c3e50"/><rect x="6" y="22" width="40" height="14" rx="6" fill="#fff"/><rect x="28" y="40" width="40" height="14" rx="6" fill="#d4f5c4"/><rect x="6" y="58" width="30" height="11" rx="5" fill="#fff"/>`);case`camara`:return t(`<rect width="74" height="74" fill="#2a2a2a"/><rect x="6" y="16" width="62" height="44" fill="#6a6a6a"/><rect x="40" y="26" width="14" height="34" fill="#3c3c3c"/><circle cx="62" cy="9" r="4" fill="#ff4a4a"/><rect x="6" y="5" width="30" height="5" fill="#ddd"/>`);case`foto`:return t(`<rect width="74" height="74" fill="#ddd"/><rect x="8" y="6" width="58" height="62" fill="#fff"/><rect x="13" y="11" width="48" height="38" fill="#a59c8c"/><rect x="18" y="38" width="9" height="9" fill="#f2c230" stroke="#3a2e10"/><rect x="44" y="30" width="9" height="9" fill="#f2c230" stroke="#3a2e10"/>`);case`plano`:return t(`<rect width="74" height="74" fill="#d8cfbb"/><g fill="none" stroke="#2a2a2a" stroke-width="3"><rect x="8" y="8" width="58" height="58"/><path d="M8 30h58M30 8v22M50 30v36M8 48h42"/></g><rect x="31" y="31" width="18" height="16" fill="#f2d9cf"/>`);case`oficial`:return t(`<rect width="74" height="74" fill="#fbf9f3"/><rect x="8" y="9" width="44" height="4" fill="#1d2433"/><rect x="8" y="16" width="58" height="2" fill="#1d2433"/>${n(8,26,40,5)}<circle cx="56" cy="52" r="12" fill="none" stroke="#24479a" stroke-width="3"/>`);case`transcripcion`:return t(`<rect width="74" height="74" fill="#fbf9f3"/>${Array.from({length:6},(e,t)=>`<rect x="7" y="${10+t*10}" width="14" height="4" fill="#24479a"/><rect x="25" y="${10+t*10}" width="${40-t%3*8}" height="4" fill="#9aa0a8"/>`).join(``)}`);case`listado`:return t(`<rect width="74" height="74" fill="#fff"/>${Array.from({length:5},(e,t)=>`<rect x="10" y="${4+t*15}" width="54" height="7" fill="#dcefdc"/>`).join(``)}${Array.from({length:8},(e,t)=>`<circle cx="4.5" cy="${6+t*9}" r="2" fill="#bbb"/><circle cx="69.5" cy="${6+t*9}" r="2" fill="#bbb"/>`).join(``)}${n(13,7,44,8,7.5,`#555`)}`);case`registro`:return t(`<rect width="74" height="74" fill="#fff"/><rect x="6" y="6" width="62" height="10" fill="#333"/><g stroke="#999" stroke-width="1.5" fill="none"><rect x="6" y="20" width="62" height="46"/><path d="M6 31h62M6 42h62M6 53h62M26 20v46M48 20v46"/></g>`);case`manuscrito`:return t(`<rect width="74" height="74" fill="#f4efe0"/>${Array.from({length:7},(e,t)=>`<path d="M6 ${14+t*9}h62" stroke="#a9c1d9" stroke-width="1.5"/>`).join(``)}<path d="M28 6v64" stroke="#c9584c" stroke-width="1.5"/>${Array.from({length:5},(e,t)=>`<path d="M33 ${21+t*9}q6 -6 10 0t10 0t10 -2" stroke="#1c2a6b" stroke-width="2" fill="none"/>`).join(``)}`);case`libreta`:return t(`<rect width="74" height="74" fill="#222"/><rect x="10" y="4" width="60" height="66" fill="#fdfbf4"/>${Array.from({length:6},(e,t)=>`<path d="M10 ${16+t*9}h60" stroke="#a9c1d9" stroke-width="1.5"/>`).join(``)}<path d="M20 4v66" stroke="#c9584c" stroke-width="1.5"/>${Array.from({length:4},(e,t)=>`<path d="M24 ${13+t*9}q6 -6 10 0t10 0t10 -2" stroke="#1c2a6b" stroke-width="2" fill="none"/>`).join(``)}`);case`posit`:return t(`<rect width="74" height="74" fill="#3d4a44"/><rect x="10" y="10" width="54" height="54" fill="#f8dc55" transform="rotate(-4 37 37)"/>${Array.from({length:3},(e,t)=>`<path d="M18 ${26+t*11}q6 -6 10 0t10 0t10 -2t8 0" stroke="#1c2a6b" stroke-width="2.5" fill="none"/>`).join(``)}`);case`extracto`:return t(`<rect width="74" height="74" fill="#fff"/><rect x="7" y="7" width="12" height="12" rx="3" fill="#0b5a3c"/><rect x="23" y="10" width="34" height="5" fill="#0b5a3c"/>${Array.from({length:5},(e,t)=>`<rect x="7" y="${28+t*9}" width="34" height="3" fill="#9aa0a8"/><rect x="50" y="${28+t*9}" width="16" height="3" fill="${t%2?`#0b5a3c`:`#b8322a`}"/>`).join(``)}`);case`periodico`:return t(`<rect width="74" height="74" fill="#efe8d6"/><rect x="8" y="6" width="58" height="8" fill="#222"/><rect x="8" y="17" width="58" height="1.5" fill="#222"/><rect x="8" y="23" width="46" height="6" fill="#444"/>${n(8,35,26,5,7,`#777`)}${n(40,35,26,5,7,`#777`)}`);case`web`:return t(`<rect width="74" height="74" fill="#fff"/><rect width="74" height="14" fill="#e3e6eb"/><circle cx="7" cy="7" r="2.5" fill="#e06b5f"/><circle cx="14" cy="7" r="2.5" fill="#e3b341"/><circle cx="21" cy="7" r="2.5" fill="#5fb85f"/><rect x="8" y="20" width="48" height="6" fill="#5b3fa8"/><rect x="8" y="32" width="58" height="14" rx="3" fill="#f1eef8"/><rect x="8" y="50" width="58" height="14" rx="3" fill="#f1eef8"/>`);case`red`:return t(`<rect width="74" height="74" fill="#f3f4f6"/><rect x="6" y="6" width="62" height="62" rx="9" fill="#fff" stroke="#ddd"/><circle cx="19" cy="20" r="8" fill="#c79a6b"/><rect x="31" y="15" width="28" height="4" fill="#333"/><rect x="31" y="22" width="20" height="3" fill="#999"/>${n(12,36,50,3,8)}`);case`correo`:return t(`<rect width="74" height="74" fill="#eef1f6"/><rect x="8" y="14" width="58" height="44" rx="3" fill="#fff" stroke="#99a"/><path d="M8 16l29 22 29-22" fill="none" stroke="#99a" stroke-width="2.5"/>`)}}function Wr(e){let t=vr(e);return`<span class="pp-mini pp-mini-${t}" data-molde="${t}" title="${I(yr[t])}">${Ur(t)}</span>`}var Gr=()=>({pantalla:`mesas`,abierto:[null,null],hueco:null,sinInforme:!1,votando:null,mandos:[!1,!1],mandosSueltos:0,aviso:null,deCero:!1,guino:!1}),Kr=e=>`data-a='${JSON.stringify(e).replace(/'/g,`&#39;`)}'`;function V(e,t,n){let r=[`data-f="${N(t.f)}"`,`data-z="${t.z}"`];return t.a&&r.push(Kr(t.a)),t.l&&r.push(`data-l="${t.l}"`),t.v!==void 0&&r.push(`data-v="${N(String(t.v))}"`),t.off&&r.push(`disabled`),`<button class="${t.clase??`bt`}" ${r.join(` `)}>${n??N(e)}</button>`}function H(e,t){return t==null?null:e.jugadores[0].yo?.color===t?0:e.jugadores[1].yo?.color===t?1:null}var U=e=>e===null?`jn`:`j${e}`,qr=e=>yr[vr(e)];function Jr(e){let t=new Set;return e.filter(e=>{let n=e.texto.toLowerCase();return!t.has(n)&&(t.add(n),!0)})}function Yr(e,t){for(let n of Object.values(e.docs))for(let e of n.paginas)if(JSON.stringify(e).includes(`"r":"${t.r}"`))return n;return null}function Xr(e,t){let n=e.paginas.findIndex(e=>JSON.stringify(e).includes(`"r":"${t}"`));return Math.max(0,n)}function Zr(e,t){for(let n of e.paginas)for(let e of n.bloques)if(e.k===`tabla`){for(let n of e.filas)if(n.some(e=>e.some(e=>e.r===t)))return n.flatMap((e,t)=>t?[{t:` · `},...e]:e)}else if(e.k!==`pre`&&e.tr.some(e=>e.r===t))return e.tr;return null}var Qr=110;function $r(e,t){let n=e?Zr(e,t.r):null,r=e=>`<mark>${N(e)}</mark>`;if(!n)return r(t.texto);let i=``,a=-1,o=-1;for(let e of n)e.r===t.r&&a<0&&(a=i.length,o=a+e.t.length),i+=e.t;if(a<0)return r(t.texto);i=i.replace(/\s+/g,` `);let s=[0];for(let e of i.matchAll(/[.!?…]+\s+/g)){let t=e.index+e[0].length;t>a&&t<o||s.push(t)}s.push(i.length);let c=0;for(;s[c+1]<=a;)c++;let l=s[c],u=s[c+1];u-l<45&&c+2<s.length&&s[c+2]-l<=Qr&&(u=s[c+2]),u-l<45&&c>0&&u-s[c-1]<=Qr&&(l=s[c-1]);let d=i.slice(l,a),f=i.slice(o,u),p=d.length+(o-a)+f.length-Qr;if(p>0){let e=Math.min(Math.max(0,d.length-30),p);e>0&&(d=`…`+d.slice(e).replace(/^\S*\s/,``));let t=d.length+(o-a)+f.length-Qr;t>0&&(f=f.slice(0,Math.max(0,f.length-t)).replace(/\s\S*$/,``)+`…`)}return`${N(d.trimStart())}${r(i.slice(a,o))}${N(f.trimEnd())}`}function ei(e,t,n,r=!1){let i=H(e,t.color),a=Yr(e,t),o=a?qr(a):t.fuente.replace(/^[0-9][0-9A-Z]*\s*·\s*/,``),s=i===null?``:` · ${N(e.nombres[i])}`;return V(``,{...n,clase:`tira ${U(i)}${r?` nueva`:``}`},`<span class="clip"></span><span class="tx">${$r(a,t)}</span><small>${N(o)}${s}</small>`)}var ti=(e,t=``)=>`<span class="aro ${t}">${sr(e)}</span>`;function ni(e){return(e.paginas[0]?.bloques??[]).map(e=>e.k===`p`?e.tr.map(e=>e.t).join(``):``).join(` `)}var ri=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`;function ii(e){let t=e.mesa,n=t.fase===`espera`?`Comisaría`:t.cap===0?`Los churros del lunes`:`Capítulo ${t.cap} · ${t.titulo}`,r=t.fase===`espera`?`Para dos`:t.cap===0?`Práctica · no cuenta`:t.momento,i=t.cap>0&&t.fase!==`espera`?`<span class="pistas">Pistas pedidas <b>${t.pistasUsadas}</b></span>`:``,a=t.ahora.resta===null?``:`<span class="hora">Quedan ${ri(t.ahora.resta)}</span>`;return`<header class="barra"><span class="ojos"><i></i><i></i></span><span class="t">${N(n)}<small>${N(r)}</small></span>${i}${a}<span class="ayuda-start"><kbd>Start</kbd> pausa</span></header>`}function ai(e,t){let n=e.mesa,r=n.fase===`practica`&&n.mesa?.k===`inspectora`?ni(n.mesa):``,i=t.aviso??n.aviso??(r||n.ahora.detalle),a=i.length>140?` largo`:``;return`<footer class="insp${t.aviso||n.aviso?` aviso`:``}">${ti(`arnedo`,`insp-cara`)}<div class="dice${a}"><small>Inspectora jefa Pilar Arnedo</small><span>${N(i)}</span></div><span class="ahora">Ahora · ${N(n.ahora.titulo)}</span></footer>`}function oi(e,t){let n=e.jugadores[t],r=[...n.carpeta.mios];for(let e of n.carpeta.corcho)e.color===null&&!r.includes(e.id)&&r.push(e.id);for(let t of[...n.carpeta.antes,...n.carpeta.vistos])!r.includes(t)&&e.docs[t]&&e.docs[t].cap<e.mesa.cap&&r.push(t);return r.map(t=>e.docs[t]).filter(e=>!!e)}function si(e){let t=new Map;for(let n of e.mesa.tablon)t.has(n.r)||t.set(n.r,n.color);for(let n of e.mesa.corcho)for(let e of n.marcas)t.has(e.r)||t.set(e.r,e.color);return t}function ci(e,t,n){let r=e.jugadores[n],i=t.abierto[n],a=i?e.docs[i.doc]:void 0,o=n===0?`izq`:`der`,s;if(a&&i){let t=a.paginas.length,r=Math.min(i.pag,t-1),o=t>1?`<div class="pags">${V(`‹`,{f:`pag-${n}`,z:n,l:`pag`,v:-1,clase:`bt redondo`,off:r===0})}<span>${r+1} de ${t}</span>${V(`›`,{f:`pag+${n}`,z:n,l:`pag`,v:1,clase:`bt redondo`,off:r>=t-1})}</div>`:``;s=`<div class="hoja" data-hoja="${N(a.id)}:${r}"><div class="papel-f">${Hr(a,{pag:r,tocable:!0,marcas:si(e),tamano:`tele`})}</div></div>${o}`}else s=`<div class="hoja vacia" data-hoja="nada"><p>${oi(e,n).length?`Elige un papel de tu carpeta, abajo.`:`Aún no tienes papeles. Llegan al empezar cada capítulo.`}</p></div>`;let c=``;r.fase===`lectura`&&!r.pausa&&(c+=r.leido?`<span class="hecho">Leído · esperando al otro</span>`:V(`Leído`,{f:`leido-${n}`,z:n,a:{a:`leido`},clase:`bt color`})),r.toca.titulo===`Te toca contar`&&(c+=V(`Ya está`,{f:`yaesta-${n}`,z:n,a:{a:`yaEsta`},clase:`bt color`}));let l=oi(e,n).map(t=>{let a=i?.doc===t.id,o=!r.carpeta.mios.includes(t.id),s=t.cap<e.mesa.cap?`cap. ${t.cap}`:o?`de los dos`:qr(t);return V(``,{f:`b${n}:${t.id}`,z:n,l:`abrir`,v:t.id,clase:`mini${a?` abierto`:``}${o?` ajeno`:``}`},`<span class="mini-dib">${Wr(t)}</span><small>${N(s)}</small>`)}).join(``);return`<section class="mitad ${o} ${U(n)}" data-j="${n}"><div class="charco"></div>
    <div class="quien"><span class="punto"></span><b>${N(e.nombres[n])}</b><small>· ${t.mandos[n]?`su mando`:`su carpeta`}</small><span class="toca${r.toca.urgente?` urgente`:``}"><b>${N(r.toca.titulo)}</b> · ${N(r.toca.detalle)}</span></div>
    ${s}
    <div class="pie">${c?`<div class="acciones">${c}</div>`:``}<div class="bandeja">${l}</div></div></section>`}function li(e){let t=e.mesa,n=e=>V(e,{f:`siguiente`,z:`c`,a:{a:`siguiente`},clase:`bt grande`});switch(t.fase){case`practica`:return[1,2,3,4,6].includes(t.paso)?``:n(`Siguiente ›`);case`lectura`:return n(`Pasar a contarlo ›`);case`ronda`:return n(`Siguiente ›`);case`votos`:return n(`Siguiente ›`)}return``}function ui(e,t){let n=e.mesa,r=Jr(n.tablon),i=n.tablon[n.tablon.length-1]?.id,a=r.map(t=>ei(e,t,{f:`t:${t.id}`,z:`c`,l:`ficha`,v:t.id},t.id===i)).join(``);a+=n.dichos.map((t,n)=>V(``,{f:`d:${n}`,z:`c`,clase:`tira dicho ${U(H(e,t.color))}`},`<span class="clip"></span><span class="tx">«${N(t.texto)}»</span><small>Lo dijo ${N(t.nombre)}</small>`)).join(``),a||(a=`<p class="vacio">Aquí sube lo que señaléis, con el color de quien lo encuentra.</p>`);let o=``;n.sala&&(o+=V(``,{f:`ir-sala`,z:`c`,l:`sala`,clase:`bt sala-b`},`${n.sala.persona?ti(n.sala.persona,`mini-aro`):``}<span>Sala de interrogatorios<small>${n.sala.persona?`Dentro: ${N(n.sala.nombre)}`:`No hay nadie dentro`}</small></span>`)),n.fase===`investigar`&&!n.frase&&(n.cap===4&&!n.acusacion?o+=V(`¿Quién fue? Votar`,{f:`acusar`,z:`c`,a:{a:`acusar`},clase:`bt rojo`}):o+=V(`Rellenar el informe`,{f:`contestar`,z:`c`,a:{a:`contestar`},clase:`bt color-c`}),e.jugadores[0].pistas.length&&(o+=V(`Pistas de la inspectora`,{f:`ir-pistas`,z:`c`,l:`pistas`,clase:`bt claro`}))),n.frase&&t.sinInforme&&(o+=V(`Volver al informe`,{f:`ir-informe`,z:`c`,l:`informe`,clase:`bt color-c`})),o+=li(e);let s=n.caras.length?`<div class="caras">${n.caras.map(e=>`<span class="cara-p">${ti(e.id)}<small>${N(e.nombre.replace(/^(Subinspector|Agente|Inspectora|Dra\.) /,``))}</small>${e.mintio?`<b class="mintio">MINTIÓ</b>`:``}</span>`).join(``)}</div>`:``;return`<section class="centro"><h3>Lo que tenemos</h3><div class="tiras">${a}</div>${s}<div class="botones">${o}</div></section>`}function di(e,t){return`<main class="mesas">${ci(e,t,0)}${ui(e,t)}${ci(e,t,1)}</main>`}function W(e,t){return`<div class="capa ${e}"><div class="velo"></div>${t}</div>`}function fi(e){let t=e.mesa.mesa,n=t.paginas.length,r=`${t.pag>0?V(`‹ Atrás`,{f:`atras`,z:`c`,a:{a:`atras`},clase:`bt claro`}):``}${e.mesa.nota?``:V(`Siguiente ›`,{f:`siguiente`,z:`c`,a:{a:`siguiente`},clase:`bt grande`})}`;return W(`c-oficio`,`<article class="folio oficio" data-hoja="of:${t.pag}"><div class="membrete"><span>Policía · Grupo de Homicidios · Valdeoro</span><span>${N(t.titulo)}</span></div><div class="cuerpo">${ur(t.paginas[t.pag])}</div>${t.sello?`<span class="sello">${N(t.sello)}</span>`:``}<div class="pie-f">${n>1?`${t.pag+1} de ${n}`:``}</div></article><div class="botones-capa">${r}</div>`)}function pi(e){let t=e.mesa.mesa,n=H(e,t.color);return W(`c-oficio`,`<article class="folio oficio pista"><div class="membrete"><span>Ayuda de la inspectora · «${N(t.hueco)}»</span><span>${t.esc} de 3</span></div><div class="cuerpo"><p>${N(t.texto)}</p></div><div class="pie-f ${U(n)}">La pidió ${n===null?``:N(e.nombres[n])}</div></article>`)}function mi(e){let t=e.mesa,n=t.sala,r=e.jugadores[0].sala,i=n.actual,a=Math.min(3,n.fallos??0),o=`<div class="aguante">Le enseñáis algo que no le pilla ${[0,1,2].map(e=>`<b class="${e<a?`gas`:``}"></b>`).join(``)}</div>`,s=``;if(n.persona&&!n.cerrado&&r){let t=e.jugadores[0].dicho.find(e=>e.persona===n.persona)?.respuestas.filter(e=>e.tipo===`pregunta`)??[];s+=`<h4>Preguntarle</h4>`,s+=t.map(e=>`<div class="preg hecha">${N(e.q)}</div>`).join(``),s+=r.preguntas.map(e=>V(e.q,{f:`q:${e.id}`,z:`c`,a:{a:`preguntar`,pregunta:e.id},clase:`preg`})).join(``),r.preguntas.length||(s+=`<p class="nota">Ya se le ha preguntado todo.</p>`)}else n.cerrado&&(s+=`<p class="nota">${N(n.nombre)} no va a decir nada más hasta el capítulo siguiente.</p>`);r?.personas.length&&(s+=`<h4>${r.puedoLlamar?`Llamar a la sala`:`Sala ocupada`}</h4><div class="llamar">`,s+=r.personas.map(e=>V(``,{f:`ll:${e.id}`,z:`c`,a:{a:`llamar`,persona:e.id},clase:`llamar-p${n.persona===e.id?` dentro`:``}`,off:n.persona===e.id||!r.puedoLlamar},`${ti(e.id,`mini-aro`)}<span>${N(e.nombre)}</span>`)).join(``),s+=`</div>`);let c=``;if(n.persona&&!n.cerrado){let n=Jr(t.tablon);c+=`<h4>Enseñarle algo</h4>`,c+=n.length?n.map(t=>ei(e,t,{f:`e:${t.id}`,z:`c`,a:{a:`carear`,ficha:t.id}})).join(``):`<p class="nota">Lo que señaléis en los papeles sale aquí.</p>`}let l=``;n.persona?l+=`<div class="sospechoso"><div class="busto">${sr(n.persona,!0)}</div><div class="mesa-s"></div></div><h2 class="nombre-s">${N(n.nombre)}</h2>${o}`:l+=`<div class="nadie">No hay nadie en la sala.<br>Llamad a alguien.</div>`;let u=``;if(i){let t=H(e,i.color),n=i.tipo===`careo`||i.ensenado?`le enseña algo`:`le pregunta`,r=i.pilla?`<span class="sello-s pilla">LE PILLA</span>`:i.tipo===`evasiva`||i.tipo===`cerrado`?`<span class="sello-s">NO LE PILLA</span>`:``;u=`<div class="bocadillo"><small>${N(i.nombre.toUpperCase())} · ${n} ${t===null?``:N(e.nombres[t])}${i.tipo===`pregunta`?` · «${N(i.q)}»`:``}</small><div class="globo">${i.paginas.map(e=>ur(e,!0)).join(``)}</div>${r}</div>`}let d=(n.colaTxt??[]).length?`<div class="cola">En cola: ${(n.colaTxt??[]).map(t=>`<span class="${U(H(e,t.color))}">${N(t.texto)}</span>`).join(` · `)}</div>`:``;return W(`c-sala`,`<div class="foco-luz"></div><div class="lampara"></div><div class="sala-izq">${s}</div><div class="sala-medio">${l}</div><div class="sala-der">${c}</div>${u}${d}<div class="botones-capa abajo-izq">${V(`‹ Volver a la mesa`,{f:`salir-sala`,z:`c`,l:`mesas`,clase:`bt claro`})}</div>`)}function hi(e,t){let n=e.mesa,r=n.frase,i=r.partes.map(n=>{if(typeof n==`string`)return`<span>${N(n)}</span>`;let i=r.puesto[n],a=r.rellenados[n]||r.bien[n],o=r.fuentes?.[n],s=o?H(e,o.color):null,c=o?`<small class="de">de «${N(o.titulo)}»${s===null?``:` · lo señaló ${N(e.nombres[s])}`}</small>`:``,l=`hueco ${i?`lleno`:`vacio`} ${U(s)}${a?` fija`:``}${t.hueco?.i===n?` activo`:``}`;return r.propuesta||a?`<span class="${l}"><span class="hx">${N(i??r.huecos[n])}</span>${c}</span>`:V(``,{f:`h:${n}`,z:`c`,l:`hueco`,v:n,clase:l},`<span class="hx">${N(i??r.huecos[n])}</span>${c}`)}).join(` `),a=r.puesto.every((e,t)=>e||r.rellenados[t]||r.bien[t]),o=``;o=r.propuesta?`<div class="firmas">${[0,1].map(t=>{let n=e.jugadores[t].frase?.mio,r=n===!0?`<span class="garabato">${N(e.nombres[t])}</span>`:n===!1?`<span class="no-firma">No firma</span>`:`${V(`Firmar`,{f:`firma-${t}`,z:t,a:{a:`confirmar`,si:!0},clase:`bt color`})}${V(`No firmar`,{f:`nofirma-${t}`,z:t,a:{a:`confirmar`,si:!1},clase:`bt claro`})}`;return`<div class="firma ${U(t)}"><span class="punto"></span><span>Firma ${N(e.nombres[t])}</span><span class="estado">${r}</span></div>`}).join(``)}</div>`:`<div class="firmas">${V(`Mandarlo a firmar`,{f:`proponer`,z:`c`,a:{a:`proponer`},clase:`bt grande`,off:!a})}${a?``:`<span class="nota">Cuando estén todos los huecos, se manda a firmar.</span>`}</div>`;let s=``;if(t.hueco&&!r.propuesta){let i=t.hueco.i,a=n.caras.map(e=>V(``,{f:`hc:${e.id}`,z:`c`,a:{a:`hueco`,i,valor:`c:${e.id}`},clase:`persona`},`${ti(e.id,`mini-aro`)}<span><b>${N(e.nombre)}</b><small>${N(e.papel)}</small></span>`)).join(``),o=Jr(n.tablon).map(t=>ei(e,t,{f:`hf:${t.id}`,z:`c`,a:{a:`hueco`,i,valor:`f:${t.id}`}})).join(``);s=`<aside class="elegir"><h4>¿Qué va en «${N(r.huecos[i])}»?</h4>${a?`<div class="sec">Una persona</div>${a}`:``}<div class="sec">Algo del centro</div>${o||`<p class="nota">Aún no hay nada señalado.</p>`}<div class="fila">${r.puesto[i]?V(`Vaciar`,{f:`h-vaciar`,z:`c`,a:{a:`hueco`,i,valor:null},clase:`bt claro`}):``}${V(`Cerrar`,{f:`h-cerrar`,z:`c`,l:`sin-hueco`,clase:`bt claro`})}</div></aside>`}let c=`<div class="botones-capa abajo-izq">${V(`Mirar los papeles`,{f:`ver-papeles`,z:`c`,l:`papeles`,clase:`bt claro`})}${e.jugadores[0].pistas.length&&!r.propuesta?V(`Pistas`,{f:`ir-pistas`,z:`c`,l:`pistas`,clase:`bt claro`}):``}</div>`;return W(`c-informe${s?` con-elegir`:``}`,`<article class="folio informe"><div class="membrete"><span>Grupo de Homicidios · Valdeoro</span><span>Expediente · ${n.cap===0?`práctica`:`capítulo ${n.cap}`}</span></div><h2>Informe para la jueza</h2><div class="frase">${i}</div>${o}</article>${s}${c}`)}function gi(e){let t=e.jugadores[0];return W(`c-oficio`,`<article class="folio oficio pistas"><div class="membrete"><span>Ayuda de la inspectora</span><span>Tres por hueco</span></div><div class="cuerpo"><p class="nota-f">Se piden por hueco del informe. Las pide cualquiera y se vota: «¿Los dos de acuerdo?».</p>${t.pistas.map((e,n)=>`<div class="pista-h"><p><b>«${N(e.hueco)}»</b> · ${e.rellenado?`la ha rellenado la inspectora`:`${e.usadas} de 3`}</p>${e.textos.map((e,t)=>`<p class="pista-tx">${t+1}. ${N(e)}</p>`).join(``)}${!e.rellenado&&t.puedoPedirPista?V(e.usadas>=3?`Que la inspectora lo rellene`:`Pedir pista`,{f:`pista:${n}`,z:`c`,a:{a:`pista`,hueco:n},clase:`bt claro`}):``}</div>`).join(``)}</div></article><div class="botones-capa">${V(`‹ Volver`,{f:`salir-pistas`,z:`c`,l:`mesas`,clase:`bt claro`})}</div>`)}function _i(e){let t=e.mesa.votacion,n=H(e,t.color),r=t.rellenar?`¿Que la inspectora rellene «${t.hueco}»?`:`¿Pedimos una pista para «${t.hueco}»?`,i=[0,1].map(t=>{let n=e.jugadores[t].votacion?.mio,r=n===!0||n===!1?`<span class="hecho">${n?`Sí`:`No`}</span>`:`${V(`Sí`,{f:`vp-si-${t}`,z:t,a:{a:`votarPista`,si:!0},clase:`bt color`})}${V(`No`,{f:`vp-no-${t}`,z:t,a:{a:`votarPista`,si:!1},clase:`bt claro`})}`;return`<div class="lado ${U(t)}"><span class="punto"></span><b>${N(e.nombres[t])}</b>${r}</div>`}).join(``);return W(`c-banda`,`<div class="banda ${U(n)}"><p><small>La pide ${n===null?``:N(e.nombres[n])} · ${t.resta} s</small>${N(r)} ¿Los dos de acuerdo?</p><div class="lados">${i}</div></div>`)}var vi=[{crudo:0,sitio:`abajo`,dice:`el de abajo`},{crudo:1,sitio:`der`,dice:`el de la derecha`},{crudo:2,sitio:`izq`,dice:`el de la izquierda`},{crudo:3,sitio:`arriba`,dice:`el de arriba`},{crudo:4,sitio:`l`,dice:`el gatillo izquierdo`},{crudo:5,sitio:`r`,dice:`el gatillo derecho`}];function yi(e){let t=vi[e]?.sitio,n=(e,n,r)=>`<circle cx="${n}" cy="${r}" r="9" class="${t===e?`on`:``}"/>`,r=(e,n)=>`<rect x="${n}" y="2" width="30" height="10" rx="5" class="${t===e?`on`:``}"/>`;return`<svg class="mando-dib" viewBox="0 0 90 80" aria-hidden="true">${r(`l`,4)}${r(`r`,56)}${n(`arriba`,45,28)}${n(`izq`,25,48)}${n(`der`,65,48)}${n(`abajo`,45,68)}</svg>`}function bi(e,t){let n=e.mesa,r=n.acusacion?.votos??null,i=n.caras.map((t,n)=>{let i=(r??[]).filter(e=>e.persona===t.id).map(t=>`<i class="${U(H(e,t.color))}"></i>`).join(``);return`<div class="voto-cara">${ti(t.id,`grande`)}<b>${N(t.nombre)}</b>${r?`<div class="chinchetas">${i}</div>`:n<vi.length?yi(n):``}</div>`}).join(``),a=``;a=r?li(e)||``:`<div class="votantes">${[0,1].map(n=>{let r=e.votado[n],i=t.mandos[n]?`pulsa en su mando el botón de la cara`:`vota a escondidas`;return`<div class="votante ${U(n)}${r?` ya`:``}"><span class="punto"></span><b>${N(e.nombres[n])} · ${r?`ha votado`:`esperando`}</b><small>${r?`Puede cambiarlo hasta descubrir`:i}</small>${V(r?`Cambiar`:`Votar a escondidas`,{f:`votar-${n}`,z:n,l:`votar`,v:n,clase:`bt claro`})}</div>`}).join(``)}</div>${V(`Descubrir los votos`,{f:`descubrir`,z:`c`,a:{a:`descubrir`},clase:`bt rojo`,off:!(e.votado[0]&&e.votado[1])})}`;let o=r?`Los votos`:`Cada cara tiene su botón. Contad hasta tres y pulsad a la vez.`,s=r?``:`<p class="sub">El mando, bajo la manta o a la espalda: en la pantalla no se mueve nada. Sin mando, «Votar a escondidas» y el otro cierra los ojos.</p>`;return W(`c-voto`,`<h2 class="voto-t">${N(o)}</h2>${s}<div class="voto-caras n${n.caras.length}">${i}</div><div class="voto-pie">${a}</div>`)}function xi(e,t){let n=1-t,r=e.mesa.caras.map(e=>V(``,{f:`vs:${e.id}`,z:t,a:{a:`votar`,persona:e.id},clase:`persona`},`${ti(e.id,`mini-aro`)}<span><b>${N(e.nombre)}</b><small>${N(e.papel)}</small></span>`)).join(``);return W(`c-secreto lado-${t===0?`izq`:`der`}`,`<div class="biombo vota ${U(t)}"><h3>${N(e.nombres[t])}, ¿quién lo hizo?</h3>${r}${V(`Cerrar sin votar`,{f:`vs-cerrar`,z:t,l:`sin-votar`,clase:`bt claro`})}</div><div class="biombo ojos ${U(n)}"><span class="ojos-c"><i></i><i></i></span><h3>${N(e.nombres[n])}, ojos cerrados</h3><p>Vota ${N(e.nombres[t])}. Luego te toca a ti.</p></div>`)}function Si(e){let t=e.mesa.nota;return W(`c-oficio`,`<article class="folio oficio nota"><div class="membrete"><span>Expediente 0412</span><span>Cerrado</span></div><div class="sello grande">${N(t.nota.toUpperCase())}</div><table>
    <tr><td>Pistas pedidas</td><td><b>${t.pistas}</b></td></tr>
    <tr><td>Informes devueltos (capítulos 1 a 4)</td><td><b>${t.fallos.join(` · `)}</b></td></tr>
    <tr><td>Minutos por capítulo</td><td><b>${t.minutos.join(` · `)}</b></td></tr>
    <tr><td>Acertasteis al votar</td><td><b>${t.votosCulpable} de ${t.votos}</b></td></tr></table></article>`)}function Ci(e,t){let n=e.mesa,r=V(`Seguir jugando`,{f:`p-seguir`,z:`c`,a:{a:`pausa`},clase:`bt grande`});return n.fase===`practica`&&([1,2,3,4,6].includes(n.paso)&&(r+=V(`Saltar este paso`,{f:`p-paso`,z:`c`,a:{a:`siguiente`},clase:`bt claro`})),r+=V(`Saltar la práctica`,{f:`p-practica`,z:`c`,a:{a:`saltarPractica`},clase:`bt claro`})),r+=V(`Guardar copia`,{f:`p-copia`,z:`c`,l:`copia`,clase:`bt claro`}),r+=V(`Abrir copia`,{f:`p-abrir`,z:`c`,l:`abrir-copia`,clase:`bt claro`}),r+=V(t.deCero?`Pulsa otra vez: se borra la partida`:`Empezar de cero`,{f:`p-cero`,z:`c`,l:`de-cero`,clase:`bt ${t.deCero?`rojo`:`claro`}`}),t.guino&&(r+=V(`Volver a Guiño`,{f:`p-guino`,z:`c`,l:`guino`,clase:`bt claro`})),W(`c-pausa`,`<div class="carpeta-p"><b>Expediente 0412</b><span class="sello">PAUSA</span><p>Se guarda solo. Podéis dejarlo aquí y seguir otro día.</p><div class="botones-p">${r}</div></div>`)}function wi(e,t){return`<div class="portada"><div class="charco grande"></div><span class="ojos grandes"><i></i><i></i></span><h1>Comisaría</h1><p class="lema">Grupo de Homicidios de Valdeoro · para dos</p><div class="jugs">${[0,1].map(n=>{let r=t.mandos[n]?`Con su mando`:t.mandosSueltos>0?`Pulsa un botón de tu mando`:`Con el dedo o el teclado`,i=n===0?`W A S D y F`:`flechas e Intro`;return`<div class="jug ${U(n)}"><span class="punto"></span><b>${N(e.nombres[n])}</b><span>${r}</span><small>Teclado: ${i}</small></div>`}).join(``)}</div>
  <div class="botones-p">${V(`Empezar`,{f:`empezar`,z:`c`,a:{a:`empezar`},clase:`bt grande`})}${V(`Abrir copia`,{f:`abrir-copia`,z:`c`,l:`abrir-copia`,clase:`bt claro`})}${t.guino?V(`Volver a Guiño`,{f:`guino`,z:`c`,l:`guino`,clase:`bt claro`}):``}</div>
  <p class="nota">Cada mando mueve su mitad; los dos, el centro. A elige, B vuelve, Start pausa.</p></div>`}function Ti(e,t){let n=e.mesa;if(n.fase===`espera`)return wi(e,t)+(t.aviso?`<div class="toast">${N(t.aviso)}</div>`:``);let r=ii(e)+di(e,t),i=n.mesa?.k===`inspectora`&&n.fase!==`practica`;return n.nota?r+=Si(e):n.fase===`acusacion`||n.fase===`votos`?r+=bi(e,t):n.frase&&!t.sinInforme?t.pantalla===`pistas`?r+=gi(e):r+=hi(e,t):i?r+=fi(e):n.mesa?.k===`pista`?r+=pi(e):t.pantalla===`sala`&&n.sala?r+=mi(e):t.pantalla===`pistas`&&e.jugadores[0].pistas.length&&(r+=gi(e)),n.votacion&&(r+=_i(e)),n.fase===`acusacion`&&t.votando!==null&&!n.pausa&&(r+=xi(e,t.votando)),n.pausa&&(r+=Ci(e,t)),r+=ai(e,t),r}var Ei=null;function Di(){try{return Ei??(Ei=new AudioContext),Ei.state===`suspended`&&Ei.resume(),Ei.state===`running`?Ei:null}catch{return null}}function Oi(e,t,n,r,i,a=`square`){let o=e.createOscillator(),s=e.createGain();o.type=a,o.frequency.setValueAtTime(n,t),o.frequency.exponentialRampToValueAtTime(Math.max(40,n*.4),t+r),s.gain.setValueAtTime(i,t),s.gain.exponentialRampToValueAtTime(1e-4,t+r),o.connect(s).connect(e.destination),o.start(t),o.stop(t+r+.02)}function ki(e){let t=Di();if(!t)return;let n=t.currentTime+.01;if(e===`maquina`)for(let e=0;e<6;e++)Oi(t,n+e*.09+Math.random()*.03,1800+Math.random()*600,.03,.08);if(e===`chincheta`&&Oi(t,n,900,.06,.12,`triangle`),e===`sello`&&(Oi(t,n,140,.18,.4,`sine`),Oi(t,n,700,.05,.1)),e===`telefono`)for(let e=0;e<2;e++)for(let r=0;r<8;r++)Oi(t,n+e*.5+r*.035,r%2?1100:1300,.03,.05,`sine`)}var Ai=document.getElementById(`app`);Ai.innerHTML=`<div id="escena" class="flexo"></div>`;var G=document.getElementById(`escena`),ji=new URLSearchParams(location.search).has(`pruebas`),Mi=null;try{Mi=localStorage}catch{Mi=null}var Ni=new Map,Pi=Mi??{getItem:e=>Ni.get(e)??null,setItem:(e,t)=>void Ni.set(e,t),removeItem:e=>void Ni.delete(e)},K=In(Pi)??Wn(),q=Gr();q.guino=a();var J=he(Pi),Fi=[],Ii=[!1,!1],Y=[null,null],Li=[!1,!1],X=Jn(K),Ri=``,zi=0,Bi=X.mesa.cap;function Vi(){let e=1920,t=Math.max(1e3,Math.round(e*innerHeight/Math.max(1,innerWidth))),n=innerWidth/e;G.style.width=`${e}px`,G.style.height=`${t}px`,G.style.transform=`scale(${n})`,G.dataset.alto=String(t)}addEventListener(`resize`,()=>{Vi(),$(!0)}),Vi();function Z(e,t=4e3){q.aviso=e,zi=Date.now()+t}function Hi(){l(d(X))}function Ui(){try{Pn(K,Pi)}catch(e){console.warn(`guardar`,e)}}function Wi(e,t,n=!1){let r=Kn(K,e,t);return r?(n||Z(r),Q(),!1):(Ui(),t.a===`clavar`&&ki(`chincheta`),t.a===`confirmar`&&t.si&&ki(`sello`),Q(),Hi(),!0)}function Gi(){let e=X.mesa;e.cap!==Bi&&(q.abierto=[null,null],Bi=e.cap);for(let e of[0,1]){let t=q.abierto[e];t&&!X.docs[t.doc]&&(q.abierto[e]=null)}(!e.frase||e.frase.propuesta)&&(q.hueco=null),e.frase||(q.sinInforme=!1),q.pantalla===`sala`&&!e.sala&&(q.pantalla=`mesas`),q.pantalla===`pistas`&&!X.jugadores[0].pistas.length&&(q.pantalla=`mesas`),e.fase!==`acusacion`&&(q.votando=null,Li[0]=Li[1]=!1),e.pausa||(q.deCero=!1),q.aviso&&Date.now()>zi&&(q.aviso=null),q.mandos=[0,1].map(e=>{let t=J.mitad[e];return!!t&&Fi.some(e=>e.index===t.index&&e.id===t.id)}),q.mandosSueltos=Fi.filter(e=>pe(J,e)===null).length}function Q(){qn(K);let e=X;X=Jn(K),Ki(e,X);for(let t of ne(e,X))te(`comisaria`,t);Gi(),$()}function Ki(e,t){e.mesa.fase!==t.mesa.fase&&t.mesa.fase===`lectura`&&ki(`maquina`),e.mesa.fase!==t.mesa.fase&&(t.mesa.fase===`cierre`||t.mesa.fase===`final`)&&ki(`sello`);let n=e.mesa.sala?.actual,r=t.mesa.sala?.actual;r?.pilla&&r.reciente&&!(n?.pilla&&n.reciente)&&ki(`sello`)}function qi(e){let t=new Map,n=e=>X.jugadores[0].yo?.color===e?0:X.jugadores[1].yo?.color===e?1:null;for(let e of X.mesa.tablon){let r=n(e.color);r!==null&&!t.has(e.r)&&t.set(e.r,r)}for(let e of X.mesa.corcho)for(let r of e.marcas){let e=n(r.color);e!==null&&!t.has(r.r)&&t.set(r.r,e)}e.querySelectorAll(`.rec[data-r]`).forEach(e=>{let n=e.dataset.r,r=e.closest(`.mitad[data-j]`),i=e.closest(`.globo`);if(r||i){let t=r?r.dataset.j:`c`;e.dataset.f=`r${t}:${n}`,e.dataset.z=t,e.dataset.l=`senalar`,e.dataset.v=n}let a=t.get(n);a!==void 0&&(e.classList.add(`clavado`,`j${a}`),e.style.setProperty(`--m`,re[a].suave.replace(/,\.2\d?\)$/,`,.45)`)),e.style.setProperty(`--mc`,re[a].hex))})}function $(e=!1){let t=Ti(X,q);if(t!==Ri||e){Ri=t;let e=document.createElement(`template`);e.innerHTML=t,qi(e.content),nr(G,e.content)}Qi()}var Ji=e=>q.mandos[e]||Ii[e];function Yi(){let e=G.querySelectorAll(`.capa`);return e.length?e[e.length-1]:G}function Xi(e){return[...Yi().querySelectorAll(`[data-f]`)].filter(t=>{let n=t.dataset.z;return(n===`c`||n===String(e))&&!t.disabled&&t.getClientRects().length>0})}function Zi(e){return e.map(e=>{let t=e.getBoundingClientRect();return{k:e.dataset.f,x:t.left,y:t.top,w:t.width,h:t.height}})}function Qi(){G.querySelectorAll(`.f0, .f1`).forEach(e=>e.classList.remove(`f0`,`f1`));for(let e of[0,1]){let t=Xi(e);if(!t.length)Y[e]=null;else{if(!Y[e]||!t.some(t=>t.dataset.f===Y[e])){let n=t.filter(t=>t.dataset.z===String(e)),r=n.length?n:t,i=G.getBoundingClientRect();Y[e]=tr(Zi(r),i.left+i.width*(e===0?.25:.75),i.top+i.height*.45)}Ji(e)&&t.find(t=>t.dataset.f===Y[e])?.classList.add(`f${e}`)}}}function $i(e){return Xi(e).find(t=>t.dataset.f===Y[e])??null}function ea(e,t){let n=Xi(e),r=er(Zi(n),Y[e],t);r&&(Y[e]=r,n.find(e=>e.dataset.f===r)?.scrollIntoView({block:`nearest`,inline:`nearest`})),Qi()}function ta(e,t,n=0){q.abierto[e]={doc:t,pag:n},q.pantalla!==`mesas`&&(q.pantalla=`mesas`),X.mesa.frase&&(q.sinInforme=!0),Wi(e,{a:`abrir`,doc:t},!0),$();let r=G.querySelector(`.mitad[data-j="${e}"] .rec[data-f]`);r&&(Y[e]=r.dataset.f),Qi()}function na(e,t){if(t.disabled)return;if(t.dataset.a){let n=JSON.parse(t.dataset.a);if(X.mesa.pausa&&n.a!==`pausa`&&Kn(K,e,{a:`pausa`}),n.a===`votar`){Wi(e,n)&&(q.votando=null,Li[e]=!1,Z(`${X.nombres[e]} ha votado`,2500)),$();return}let r=Wi(e,n);r&&n.a===`hueco`&&(q.hueco=null),r&&(n.a===`contestar`||n.a===`acusar`)&&(q.pantalla=`mesas`),r&&n.a===`clavar`&&Z(`${X.nombres[e]} lo señala: sube al centro`,2500),$();return}let n=t.dataset.l,r=t.dataset.v??``;switch(n){case`senalar`:X.mesa.tablon.some(e=>e.r===r)?Z(`Eso ya está en el centro`,2500):Wi(e,{a:`clavar`,r})&&Z(`${X.nombres[e]} lo señala: sube al centro`,2500);break;case`abrir`:ta(e,r);return;case`pag`:{let t=q.abierto[e],n=t?X.docs[t.doc]:null;t&&n&&(t.pag=Math.max(0,Math.min(n.paginas.length-1,t.pag+Number(r))));break}case`ficha`:{let t=X.mesa.tablon.find(e=>String(e.id)===r),n=t?Yr(X,t):null;if(t&&n){ta(e,n.id,Xr(n,t.r));return}break}case`sala`:case`pistas`:case`mesas`:q.pantalla=n,n!==`mesas`&&(q.sinInforme=n===`sala`||q.sinInforme),n===`pistas`&&X.mesa.frase&&(q.sinInforme=!1),n===`mesas`&&X.mesa.frase&&(q.sinInforme=!1);break;case`hueco`:q.hueco={i:Number(r),j:e};break;case`sin-hueco`:q.hueco=null;break;case`papeles`:q.sinInforme=!0,q.pantalla=`mesas`;break;case`informe`:q.sinInforme=!1,q.pantalla=`mesas`;break;case`votar`:{let e=Number(r);q.mandos[e]&&X.votado[e]?(Li[e]=!0,Z(`${X.nombres[e]}: pulsa en tu mando el botón de la cara`,3e3)):q.votando=e;break}case`sin-votar`:q.votando=null;break;case`copia`:try{f(zn(K)),Z(`Copia guardada en Descargas`)}catch(e){Z(`No se ha podido guardar la copia: ${e.message}`)}break;case`abrir-copia`:p().then(e=>{e&&(K=Bn(typeof e==`string`?e:JSON.stringify(e)),Ui(),q={...Gr(),guino:q.guino},Bi=-1,Z(`Copia abierta: seguimos ahí`),Q(),Hi())}).catch(e=>{Z(e.message),$()});break;case`de-cero`:if(!q.deCero){q.deCero=!0;break}X.mesa.fase!==`espera`&&te(`comisaria`,`borron`),Rn(Pi),K=Wn(),q={...Gr(),guino:q.guino},Bi=-1,Ui(),Q(),Hi();return;case`guino`:Ui(),s()}Q()}function ra(e){if(q.votando!==null)q.votando=null;else if(q.hueco)q.hueco=null;else if(X.mesa.pausa){Wi(e,{a:`pausa`});return}else q.pantalla===`mesas`?q.sinInforme&&(q.sinInforme=!1):q.pantalla=`mesas`;Q()}function ia(e,t){let n=oi(X,e);if(!n.length)return;let r=n.findIndex(t=>t.id===q.abierto[e]?.doc);ta(e,n[r<0?t>0?0:n.length-1:(r+t+n.length)%n.length].id)}function aa(e,t){let n=X.mesa;if(n.fase!==`acusacion`||n.acusacion?.votos||n.pausa||q.votando!==null||X.votado[e]&&!Li[e])return!1;let r=vi.findIndex(e=>e.crudo===t),i=n.caras[r];return r<0||!i?!1:(Wi(e,{a:`votar`,persona:i.id})&&(Li[e]=!1,Z(`${X.nombres[e]} ha votado`,2500),$()),!0)}function oa(e,t){let n,r;if(`teclado`in e)n=e.teclado,Ii[n]=!0,r=t===`a`?0:t===`b`?1:t===`x`?2:t===`y`?3:t===`l`?4:t===`r`?5:-1;else{r=e.crudo;let t=pe(J,e.pad);if(t===null){let t=[0,1].find(e=>!J.mitad[e]||!Fi.some(t=>t.index===J.mitad[e].index&&t.id===J.mitad[e].id));if(t===void 0)return;J=me(J,t,e.pad),ge(Pi,J),Z(`Este mando es de ${X.nombres[t]}`,3e3),Q();return}n=t}if(!(t&&aa(n,r)))switch(t){case`arriba`:case`abajo`:case`izq`:case`der`:ea(n,t);return;case`a`:{let e=$i(n);e&&na(n,e);return}case`b`:ra(n);return;case`start`:if(X.mesa.fase===`espera`)return;Wi(n,{a:`pausa`});return;case`l`:case`r`:Yi()===G&&X.mesa.fase!==`espera`&&ia(n,t===`r`?1:-1);return;case`x`:case`y`:{let e=q.abierto[n],r=e?X.docs[e.doc]:null;e&&r&&(e.pag=Math.max(0,Math.min(r.paginas.length-1,e.pag+(t===`y`?1:-1)))),$();return}}}var sa=Qn(oa,e=>{Fi=e,Q()});G.addEventListener(`click`,e=>{let t=e.target.closest(`[data-f]`);if(!t||!Yi().contains(t))return;let n=t.dataset.z,r=n===`0`?0:n===`1`?1:e.clientX<innerWidth/2?0:1;Y[r]=t.dataset.f,na(r,t)}),setInterval(Q,250),addEventListener(`pagehide`,Ui),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`&&Ui()}),Q(),Hi(),window.__lista=!0,ji&&(window.__dos={vista:()=>X,local:()=>q,foco:()=>[...Y],asignacion:()=>J,mandos:()=>sa.conectados(),tic:e=>{qn(K,Date.now()+e),Q()}});