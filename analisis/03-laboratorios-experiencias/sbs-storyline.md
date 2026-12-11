# SBS — The Feed: Story Line — Análisis de diseño "del esqueleto a la piel"

> URL: https://www.sbs.com.au/storyline/ · fecha de captura 2026-12-10 · categoría: **experiencia-inmersiva** (secundaria: editorial-storytelling) · páginas analizadas: `/storyline/` (home, desktop 1440×900 y 1920×1080, móvil Pixel 7 412×915), deep links `/storyline/ash` (audio) y `/storyline/jess` (video), y `/thefeed` (destino del logo, que hoy es un 404 genérico de SBS) · método: Chrome 157 headless con GPU real (Intel Mesa vía ANGLE, **importante**: gating por GPU, ver 8.7), capturas, volcado de DOM/CSS/JS, hooks de WebGL, 5 sondeos interactivos propios (drag, hover, emoji, audio, video, móvil), lectura del bundle de la app (107 KB) y del CSS. Grados de confianza: **confirmado** (visto en captura o leído literal en código/CSS), **probable** (deducido de varias señales), **no verificado**.

---

## 0. Ficha rápida

| Campo | Valor |
|---|---|
| **Qué es** | "Story Line: messages from a pandemic": documental web interactivo de **una sola pantalla sin scroll**. Un mural 2D infinito, dibujado entero en WebGL, que se recorre arrastrando. Contiene 110 testimonios de COVID-19 enviados a la línea telefónica de The Feed (57 en video, 53 en nota de voz). Cada historia tiene URL propia (`/storyline/<id>`). |
| **A quién va dirigido** | Audiencia de The Feed (programa de actualidad de SBS, la televisora pública multicultural de Australia): adulta joven, urbana, multicultural; y cualquiera que reciba un link compartido. Objetivos: archivo emocional colectivo, participación (CTA permanente "Leave your story." con teléfono `1800 843 3333`) y difusión (compartir a Twitter/Facebook). |
| **Autor / estudio** | **No verificado.** No hay créditos en la página ni en el código (0 coincidencias de "credit/studio/agency"). Proyecto CRA llamado `the-feed-covid-19`; analítica SBS (Ensighten + `digitalData`). Época probable: 2020 (React 16.13.1, three r116). |
| **Categoría** | experiencia-inmersiva |
| **Firma visual** | Hoja de papel reciclado con motas (#F9F9F9) cortada en renglones de 2 px blancos, con testimonios como tickers de texto y mosaicos de fotos redondeadas, un único acento rojo teléfono #AD0000 y una píldora negra de cursor que narra todo. |
| **Stack** | Create React App (webpack 4) · React 16.13.1 · react-three-fiber 4.2.17 · three.js r116 · postprocessing (pmndrs) con 2 efectos propios · troika-three-text (SDF en worker) · react-spring (muelles) · react-use-gesture (`useDrag`/`useMove`, probable) · MobX · react-router + history (basename `/storyline`) · styled-components · chance.js (semilla fija) · WebAudio `AnalyserNode` · WebVTT. **Sin** GSAP, Lenis, Locomotive, Barba, Lottie ni howler. |
| **Tipografías** | **Neue Machina** (Pangram Pangram), autoalojada, 7 pesos declarados (200–900); en uso real: Regular 400 y Bold 700 (DOM), Light 300 y Bold 700 `.woff` (texto WebGL con troika), Ultrabold/Black en el PNG del título. Fuente de sistema en `body` sin usarse. |
| **Paleta (HEX)** | Papel `#F9F9F9` · blanco `#FFFFFF` · tinta `#000000` · rojo REC `#AD0000` (único acento) · parpadeo `#EFEFEF` · (shader de viñeta, sólo GPUs buenas) azul `#6894AB` y naranja `#FFAE00` · crema de hover `rgb(250,235,175)` ≈ `#FAEBAF`. |
| **Firma de movimiento** | Cámara arrastrable con inercia de **muelle** (tension 200 / friction 40) y **zoom por velocidad** (z 5.5 → 10), lente de postproceso y roll de cámara; textos que "se descodifican" con un shader de entrelazado/glitch VHS; hovers "de señal inestable" (parpadeos de 50–100 ms, entrada instantánea y salida de 400 ms); ventana negra que gira 8° → 0° y crece (2000 ms easeInQuint, `mix-blend-mode: screen`) para revelar la escena. |
| **Páginas analizadas** | Home `/storyline/` (intro, portada, mural, HUD, estados de historia de audio y video, cierre), deep links `/storyline/ash` y `/storyline/jess`, móvil, `/thefeed` (404 de SBS, externo al microsite). |
| **Complejidad de réplica** | **5/5.** El valor está en WebGL: mural infinito en espiral con semilla, texto troika renderizado a render-target a 30 fps, shaders de glitch/negativo/lente, video como `VideoTexture`, audio con FFT, cámara con 8 muelles, degradación por GPU, deep links, captions propios. Una versión DOM/Canvas 2D ligera (renglones CSS + tickers `@keyframes`) baja a 3/5 pero pierde la firma. |

---

## 1. Concepto, dirección de arte y voz

### 1.1 Qué es y por qué funciona
- Premisa (copy de portada, en WebGL): "When the world went into lockdown, The Feed set up a phone line…" y "This is the story of COVID-19, as told by you." (shots/desktop-hero.jpg). Meta title: "Story Line: messages from a pandemic - The Feed - SBS" (hero.json → meta). Las keywords del HTML lo declaran "interactive documentary / web documentary / webgl / web audio" (raw.html).
- Metáfora única: **"Story Line" = línea telefónica = renglón**. Todo el layout son renglones de 1 unidad; cada nota de voz *es* una línea de texto que corre dentro de su renglón; los videos son mosaicos de fotogramas.
- La UI desaparece para dejar que hablen las personas: HUD en 19.2 px, monocromo, y el texto de los testimonios (transcripción literal con "uh", "um") es el gráfico principal.

### 1.2 Personalidad y referencias
- **Íntima, documental, sobria.** "Papel y teléfono": papel reciclado con motas, renglones de cuaderno, auricular, punto REC rojo, número 1800 destacado en Bold.
- **Analógico vs. digital:** papel táctil y fotos redondeadas como impresas, tensionados con lente de postproceso, glitch de cinta VHS, entrelazado y parpadeos de señal.
- Referencias estéticas: neo-grotesca ancha de la ola 2019–2021 (Neue Machina), zine/editorial minimal sobre papel, tickers/teletipo/subtítulos, tablero de fotos (corcho/mood board), interfaz de teléfono.

### 1.3 Qué lo hace memorable
1. **Sin scroll**: un plano que se arrastra con inercia y zoom por velocidad.
2. **Cursor-narrador**: píldora negra "Drag to explore." → "Nombre — Lugar" → anillo con X y progreso → botón "Return to Story Line.".
3. **Navegación emocional**: "Take me to a story of" + 6 emojis de línea que viajan a una historia aleatoria de esa emoción.
4. **Audio visualizado** como oscilograma de puntos con círculo rojo de teléfono al centro.
5. **Layout determinista** (semilla fija): todos los visitantes ven el mismo mural; los deep links son estables.

### 1.4 Voz y copy (inglés, lang="en")
Registro cercano, declarativo y calmado. Los CTAs llevan **punto final** ("Drag to explore.", "Leave your story.", "Return to Story Line.") y el título "Story Line." también, con el punto en rojo. CTAs de 2–5 palabras; sentence case; mayúsculas sólo en el wordmark "THE FEED"; raya larga con espacios entre nombre y lugar.

| Tipo | Copy (≤15 palabras) | Dónde | Evidencia |
|---|---|---|---|
| Título | "Story Line." | Portada (imagen WebGL) | extra/img/title-2048.181e2999.png |
| Bajada 1 | "When the world went into lockdown, The Feed set up a phone line…" | Portada | shots/desktop-hero.jpg |
| Bajada 2 | "This is the story of COVID-19, as told by you." | Portada | idem |
| Instrucción desktop | "Drag to explore." | Píldora del cursor | shots/desktop-cursor-probe.jpg |
| Instrucción móvil | "Swipe to explore" (sin punto, Bold, dentro del canvas) | Portada móvil | shots/mobile-hero.jpg |
| Emoción | "Take me to a story of" + 6 emojis | HUD inf-izq | probes/drag-explore/drag-05.jpg |
| Participación | "Leave your story." + "1800 843 3333" | HUD inf-der | extra/zoom/bottom-right-zoom.jpg |
| Compartir | "Share this story" | HUD sup-der (sólo con historia activa) | probes/estructura-desktop/g-story-active.jpg |
| Regreso | "Return to Story Line." | Junto al cursor fuera del contenido | extra/zoom/return-zoom.jpg |
| Etiqueta de historia | "Joe — Point Cook, VIC" (nombre Bold, lugar Regular) | Píldora del cursor en hover | probes/drag-explore/drag-04.jpg |
| Gate | "%platform% is not supported." | Navegador no soportado | assets/js/0_js_main… |

Datos de contenido (extra/content.json, **verificado**): 57 video + 53 audio; moods en video: shocked 18, happy 16, hopeful 12, love 12, thankful 12, sad 9, angry 6, sick 1; en audio: happy 14, hopeful 12, sad 11, angry 11, shocked 10, thankful 4, sick 1; 51 audios `quality: low` y 2 `high`; tickers de 3 a 56 palabras (media 21.8); los 57 videos con `subtitles: "always"`; campo `hero` (1–5) elige cuál de las fotos va grande (11 sin valor). Las descripciones de video existen en el JSON pero **la UI no las muestra**.

---

## 2. Arquitectura de información y navegación

### 2.1 Tipo de sitio
App WebGL de pantalla única con enrutamiento real (SPA). `history` con `basename: "/storyline"` y `Route path="/:id?"`. Clic en una historia hace `history.push(id)`; no hay recarga ni transición de página, sólo vuelo de cámara. `#ui` (DOM) sobre `#three-canvas`.

### 2.2 Mapa de rutas
| Ruta | Qué muestra | Evidencia |
|---|---|---|
| `/storyline/` | Preloader → ventana de reveal → portada → mural | shots/desktop-hero.jpg |
| `/storyline/<id>` (110 ids: `jess`, `ash`, `paul-melton`…) | Entra directo a esa historia (salta la portada) | probes/estructura-desktop/i-deeplink-audio.jpg; estructura-video/k-video-*.jpg |
| Fin del medio (`ended`) o cerrar | Vuelve a `/storyline/` por `push` vacío, sin recarga | probes/estructura-video/result.json |
| Logo → `https://www.sbs.com.au/thefeed` (`target=_blank`) | Hoy responde el **404 "Oops" de SBS** (link roto en 2026) | sheet-inner1.jpg; inner-pages.json |
| `tel:18008433333` | Llamada | outline-full.txt |

Compartir **no son `<a>`**: son `<img>` con `onClick` que abren el diálogo de Twitter/Facebook. El `<title>` y OG no cambian por historia (comprobado en `/storyline/ash`).

### 2.3 Cómo se organiza el mural (confirmado por código)
1. **Portada** = primera caja de una **espiral cuadrada**: 8×5 unidades ("u") en desktop, 5×5 en móvil (`new Qa(4,"hi ram!")`, `addBox`, `stepNulls(4)`).
2. Espiral desde el centro con paso 4 u y **semilla fija** `"hi ram!"` (chance.js): layout idéntico para todos. Tras la portada se saltan posiciones; cada video ocupa una caja de **4×4 u** y entre videos se salta 0–1 posición al azar (con la semilla).
3. **Particiones:** por cada renglón de 1 u se calculan los huecos horizontales entre cajas de video; los huecos >4 u se parten al azar → tarjetas de 1 u de alto y ≤4 u de ancho. Se ordenan por y y x y se les asignan los audios; **las sobrantes quedan como papel vacío** (≈ mitad de las tarjetas visibles no tiene texto).
4. Encima: **70 planos blancos de 1000×0.01 u** (renglones) y *fillets* blancos (planos de 0.2×0.2 u con alpha map de esquina cóncava) en los bordes de cada partición.
5. Lo único aleatorio por sesión: el **orden de los 57 videos** (`video.sort(()=>Math.random()>.5?-1:1)`), por lo que *qué* video cae en cada caja cambia entre cargas aunque la geometría no.
6. Tamaño estimado del mundo ≈40×40 u (≈7,600 px a 1440×900). **Probable** (estimación del algoritmo, no recorrido completo).

### 2.4 Navegación
- **Primaria (gesto):** arrastrar (desktop) / swipe (móvil) sobre `document.body`. Ganancia: `target += ∓15 · (delta / tamaño del body)`, es decir recorrer todo el ancho = 15 u (≈2,850 px de mundo a 1440). Límites duros de la cámara: contenido ±9 u a izquierda/derecha/abajo y 0 u arriba (`{top:0,bottom:9,left:9,right:9}`).
- **Clic/tap en historia:** sólo cuenta si el puntero se movió <6 px entre down y up.
- **Secundaria (emocional):** 6 emojis → `["happy"]`, "Sad or sick" → `["sad"]`, `["angry"]`, `["shocked"]`, "Hopeful or thankful" → `["hopeful","thankful"]`, `["love"]`. Elige al azar una historia (video o audio) con esa emoción y la cámara viaja. La emoción `sick` (2 historias) sólo se alcanza explorando.
- **Rescate:** "Return to Story Line." aparece (sólo se evalúa durante el arrastre) cuando la cámara supera `{top:-4,bottom:4,left:3,right:3}` respecto de la caja del contenido; al clic regresa a (x .33, y .5). El signo del umbral superior (`y > max.y + (-4)`) no pudo interpretarse con certeza: **no verificado** qué borde dispara.
- **Marca:** logo → sitio de The Feed (nueva pestaña).
- **No hay:** menú, hamburguesa, índice, buscador, footer, banner de cookies, teclado (0 manejadores `keydown`/`Escape` en el chunk de la app: **confirmado por grep**; la única forma de cerrar es clic en el anillo X).

### 2.5 Estados de la experiencia (store MobX)
| Estado | Disparador | Qué cambia | Evidencia |
|---|---|---|---|
| Cargando | carga | Preloader blanco; `body` con `pointer-events:none` | motion.json → capIntro |
| `appReady` | Suspense resuelve | ventana de reveal 2 s; a +600 ms arranca cámara | código |
| Portada | cámara a <2 u del origen | HUD oculto salvo íconos de compartir; píldora "Drag to explore." | desktop-hero.jpg |
| `showUI` | `√(x²+y²) > 2` y sin historia | Entran logo, barra de emojis, píldora del teléfono | estructura-desktop/b-explore-ui.jpg |
| Hover | puntero sobre historia | Píldora "Nombre — Lugar"; foto 0.93 → 0.85 | drag-04.jpg |
| Historia activa | clic / emoji / deep link | HUD de esquinas se esconde; "Share this story"; anillo con X + progreso | g-story-active.jpg |
| `showHomeCursor` | cámara fuera de la caja | Botón "Return to Story Line." en el cursor | drag-07.jpg |
| `requestHome` | clic en Return | cámara a la portada | código |

### 2.6 Footer
No existe. La franja inferior del HUD (emojis + píldora del teléfono, a 30 px del borde) hace de "footer persistente". Sin legales, créditos ni cookies.

---

## 3. Recorrido de la home, sección por sección

> Al ser una pantalla única, las "secciones" son los estados por los que pasa el visitante. Coordenadas en px de 1440×900 salvo indicación. Capturas bajo `captures/sbs-storyline/` (evidencia cruda no distribuida; solo capturas en `referencias/capturas/sbs-storyline/`). Faltan `sheet-scroll-b`, `sheet-inner2` y `sheet-hover` (no aplicaron: no hay scroll, sólo 1 interior y los hovers se capturaron en `extra/zoom/`). Las capturas `desktop-scroll-01..03` y `mobile-scroll-01..03` son idénticas: es lo esperado.

### 3.1 Preloader (≈0–6 s según red)
- **Captura:** sheet-intro.jpg; shots/desktop-intro-00400ms…06000ms; extra/zoom/loader-pair.jpg.
- **Propósito:** esperar ≈1.9 MB (DOMContentLoaded 1,027 ms, load 2,734 ms, 44 recursos, 1,895 KB) y texturas/fuentes de troika.
- **Contenido/medios:** fondo blanco; a ≈2.8 s aparece al centro un **auricular negro horizontal** (≈38×12 px, "colgado") con un **arco giratorio** de 1 px; a ≈4.2 s crece un **círculo rojo #AD0000** (≈60 px) con el auricular; a ≈6 s se desvanece (rosa pálido en el cuadro).
- **Layout:** capa `.eXzlnr` (fixed, 100 %, flex centrado, z-index 999, `pointer-events:none`).
- **Tipografía:** ninguna visible.
- **Color:** #FFFFFF, #000000, #AD0000.
- **Interacción y animación:** arco SVG con `stroke-width:1px; stroke-dasharray:20px 350px; stroke-linecap:round`, `@keyframes cEDhJM` 0→360° en **0.25 s linear infinite** (css-analysis → durations 0.25s). Aparición con `useTransition({trail:333})` (opacity 0↔1). Termina cuando Suspense resuelve (sin duración mínima); su cleanup llama `setAppReady(true)` y devuelve `pointer-events:auto` al body.

### 3.2 Reveal: ventana negra que gira y crece
- **Captura:** shots/desktop-intro-08500ms.jpg; probes/intro-burst (36 cuadros); extra/mov-sheet-intro-burst.jpg; probes/drag-explore/drag-00-inicio.jpg.
- **Propósito:** transición "cinematográfica" del loader a la escena.
- **Estructura:** `.cVmQYF` (fixed, z 998, `mix-blend-mode: screen`) con SVG: rect blanco a pantalla completa + **rect negro `rx=25`** centrado. Con *screen* el blanco tapa y el negro es una "ventana" que deja ver el canvas.
- **Animación:** el rect crece de 0 a `max(innerWidth, innerHeight)+40` px y gira de **8° a 0°** en **2000 ms con `easeInQuint` (t⁵)**; al terminar (`onRest`, `angle===0`) el SVG recibe `display:none`. Bug real: `viewBox="0 0 100% 100%"` es inválido (2 errores en console.json) y no rompe el efecto.
- **Mientras tanto:** a +600 ms de `appReady` arranca la cámara (ver 8.1). Se ve primero el grano del papel a escala enorme, luego letras gigantes del título; el cuadro de 8.5 s muestra la escena inclinada ≈5–6° asentándose.

### 3.3 Portada / title card
- **Captura:** shots/desktop-hero.jpg, desktop1920-top.jpg, desktop-cursor-probe.jpg, mobile-hero.jpg.
- **Propósito:** portada editorial + instrucción de uso. **Todo es canvas** (nada en el DOM salvo íconos de compartir).
- **Contenido:** wordmark "THE FEED" (textura 1024×256 con logo SBS), título "Story Line." (PNG 2048×256), 2 párrafos Neue Machina Light (troika). En móvil se añade "Swipe to explore" Bold.
- **Layout medido (1440×900):** wordmark 297×83 en (288, 223); título 851×134 en (295, 382); párrafo 1 (2 líneas) 856×57 en (288, 575); párrafo 2 (1 línea) 571×29 en (283, 664). Bloque ≈863×470 px (≈60 % del ancho), alineado a la izquierda en un mismo eje (x≈285–295), centrado en el viewport. En unidades: wordmark plano 3.5×1 escala .45 en (−1.995, 1); título plano **6.22×1** escala .75 en (−2, 0); párrafo 1 en (−2, −0.65), párrafo 2 en (−2, −1.13); troika `fontSize .132`, `lineHeight 1.33`, `maxWidth 5`; grupo desplazado +0.5 u en y; plano invisible 5.4×2.7 que bloquea hover.
- **Detalle verificado:** la textura del título es 8:1 (2048×256) pero se pinta en un plano 6.22:1 → el título se ve **comprimido ≈78 % en horizontal** (851×134 ≈ 6.35:1). Confirmado por medición y por la geometría del código.
- **Escalado:** el mundo escala con la **altura** del viewport (a 1920×1080 el título mide 1014 px, ×1.19 ≈ 1080/900), como unidades `vh`.
- **Tipografía/color:** Neue Machina Light 300 (párrafos), título ≈Ultrabold/Black, punto rojo #AD0000, tinta #000, fondo papel #F9F9F9.
- **Interactivos:** sólo íconos de compartir (sup-der, siempre) y la píldora "Drag to explore." (210×38 px, +30 px a la derecha del puntero).
- **Interacción y animación:** en intro el título y los párrafos entran con el shader de glitch (8.7). Las líneas de texto parecen onduladas e inclinadas por palabra: **no es cursiva** (la fuente no tiene itálicas); es la distorsión de lente + roll de cámara residual + parallax del puntero. **Probable.**

### 3.4 Mural: renglones de audio (tickers)
- **Captura:** probes/drag-explore/drag-02.jpg, drag-03.jpg, drag-vertical.jpg; estructura-desktop/b-explore-ui.jpg.
- **Propósito:** mostrar las 53 notas de voz como texto vivo.
- **Contenido:** una línea de transcripción por tarjeta, Neue Machina Light negra, ≈26–30 px de cuerpo aparente navegando; **una sola línea** que corre y se recorta en los bordes de la tarjeta. El texto se repite 3 veces si tiene >30 caracteres (se trunca a 200) o 6 si es corto.
- **Layout:** tarjetas de 1 u de alto (≈183–200 px a 1440; ≈147 px en móvil) y anchos de ≈470, 570, 740 px; texto centrado en vertical; separación = línea blanca 2 px + esquinas cóncavas blancas ≈38 px ("estrellas" de 4 puntas en los cruces). ≈4–7 fragmentos por pantalla.
- **Medios:** `fontSize 72` (36 en GPUs débiles) dibujado en un render target de **512×256 por unidad** (256×128 en GPUs débiles) a **30 fps**, puesto como textura en un plano con el shader de glitch.
- **Interacción y animación:** desplazamiento continuo a **70 u/s × dt** (dirección ±1 por renglón); entrada por tarjeta con distorsión 1→0 (2000 ms easeOutQuint, retraso 500–1000 ms aleatorio) y opacidad 500 ms; salida: distorsión/pixelado 1, opacidad 0 tras 1 s. Glifos "revueltos" al entrar (drag-vertical.jpg). Los tickers viven a z=−10 respecto del grupo (parallax real al panear).

### 3.5 Mural: clusters de video
- **Captura:** probes/drag-explore/drag-03.jpg, drag-04.jpg, drag-vertical.jpg; estructura-video/o-close-05.jpg; extra/mov-sheet-rollover.jpg.
- **Propósito:** los 57 testimonios en video, representados por fotogramas.
- **Anatomía** (caja 4×4 u ≈ 760×760 px): zona blanca #FFFFFF (passe-partout) con fillets; **1 foto grande** ("hero", JPG 512 px) de ≈340×345 px y **hasta 4 chicas** (JPG 256 px) de ≈150–170 px; separación ≈30–40 px; disposición variable (vi 3 variantes). Esquinas redondeadas por alpha map (`large-alpha-map` 2048², radio ≈4 %; `small-alpha-map` 1024², radio ≈10 %).
- **Tratamiento de imagen:** fotogramas caseros (selfies, cocinas, calle, incendios); mirada fílmica cálida; ligera trapezoide/rotación por la cámara y el lente.
- **Interacción y animación:** en reposo la foto está **inversa/desaturada ("negativo gris": inverse 1, saturation .1, contrast .3, brightness .1)** hasta que su tarjeta entra a pantalla; entonces se "revela" en `1500 + 2000·random` ms con `delay 100 ms · índice`, y un velo blanco se disuelve en 1000 ms (easeOutQuint, `200 ms · índice`). En reposo la imagen está al 93 % de su celda; en hover baja al 85 % con pulso crema. Al salir de pantalla vuelve al negativo tras 2 s (500 ms).

### 3.6 Hover sobre una historia
- **Captura:** drag-04.jpg ("Joe — Point Cook, VIC"), drag-vertical.jpg.
- **Componente:** la misma píldora del cursor cambia de texto: **nombre Bold + " — " + lugar Regular**, 19.2 px, #FFF sobre #000, `padding 10px 25px`, `border-radius 100px`. El cursor del canvas pasa a `pointer`.
- **Reglas (código):** "Drag to explore." sólo aparece tras 300 ms de hover y ≥15 eventos de movimiento sin haber arrastrado; después del primer drag, aparece el nombre al instante. Entra en 200 ms (easeOutQuint), sale en 300 ms (easeInQuint). Si el puntero está a ≤150 px del borde derecho se voltea a la izquierda (`translateX(-100%) translateX(-30px)`, muelle 90/25).
- **Hover WebGL:** foto 0.93 → 0.85 con `ThumbnailMaterial` y pulso crema (ver 8.4).

### 3.7 HUD persistente (4 esquinas)
- **Captura:** extra/zoom/logo-zoom, share-zoom, bottom-left-zoom, bottom-right-zoom, hovers-stack; probes/drag-explore/drag-04.jpg.
- **Sup-izq, logo:** contenedor `top/left 30px`, alto 75 px, `overflow:hidden`; `<img>` SVG 180 px (115 px ≤768). Aparece sólo con `showUI && !activeId`. **Sin fondo**: se encima al ticker (legibilidad).
- **Sup-der, compartir:** `top/right 30px`; 2 íconos circulares 45×45 (29×29 ≤768), gap 15 (6), imagen 37 px desplazada 4 px; contorno negro fino y glifo relleno (pájaro, "f"). Texto "Share this story" (`top 13px; right 125px`, 19.2 px Regular, alineado a la derecha) sólo con historia activa; oculto ≤768.
- **Inf-izq, "Take me to a story of":** `bottom/left 30px`, alto 40 px; CTA 19.2 px + margen 18 px; 6 emojis de línea en círculos de 31×31 (imagen 35 px a −2 px), gap 10; oculto ≤1000 px.
- **Inf-der, "Leave your story.":** píldora negra 33 px de alto, radio 100 px; texto blanco 19.2 px con `padding-left 15px`; dentro, **píldora blanca** (`margin 0 3px 0 5px`, `padding 0 8px 0 2px`) con **punto rojo #AD0000 13 px** y "1800 843 3333" en Bold negro; `<a href="tel:18008433333">`.
- **Animación de entrada:** cada contenedor anima `width` de 0 a su contenido con `overflow:hidden` ("cortina"): barra de emojis 800 ms easeOutQuint; logo y teléfono con su propio muelle. Opacidad: salida 100 ms con 100 ms de retraso. Los textos de CTA se componen de un `<span>` por palabra con spring de opacidad 150/25 y retraso 600 ms. **Corrección:** los springs de las palabras comparten el mismo retraso; no hay escalonado por palabra (lo gris de "Return…" en drag-07 es el fundido del bloque entero).

### 3.8 Borde del mundo y "Return to Story Line."
- **Captura:** drag-05…drag-11.jpg (papel vacío con sólo renglones); drag-07.jpg; extra/zoom/return-zoom.jpg.
- **Propósito:** rescatar al usuario perdido.
- **Layout:** papel + renglones curvados por el lente. Botón en la posición del cursor (`translate(-30px,-50%)`): SVG 60×60 con disco blanco (radio 0→28), anillo negro 1 px, ícono de **casita** 25×20 + texto 19.2 px Regular con `margin-left 10px`.
- **Animación:** aparece con opacidad 200 ms (delay 50) y radio con 500 ms, tras 1500 ms de retraso. Es un `<div>` con onClick (no `button`).

### 3.9 Navegación por emoción → historia de AUDIO activa
- **Captura:** extra/zoom/sheet-emoji-nav.jpg (10 cuadros cada 450 ms), estructura-desktop/g-story-active.jpg, h-story-active-later.jpg.
- **Secuencia:** logo y píldora del teléfono se colapsan (el logo se corta a "TI" en el cuadro 0), la cámara se aleja y viaja; aparece un botón negro de **play** (autoplay bloqueado en headless) que cambia a **X**; entra "Share this story".
- **Layout (1440×900):** tarjeta ampliada ≈1303×432 px (x 90–1393, y 203–635), esquinas ≈45 px; dentro, **dos franjas de puntos** (oscilograma) y al centro un **círculo rojo #AD0000 con auricular blanco** (≈78–172 px, pulsa con el audio); debajo, ticker a ≈60–70 px de cuerpo. A la izquierda se ve una tarjeta vecina en negativo gris.
- **Cursor:** anillo negro 110 px con X blanca ≈48 px y arco de progreso blanco de 7 px (`linecap round`, desde las 12 en punto); sigue al puntero.
- **Medios:** 6 `points` de 128 puntos (el primero `size 6·e`, los otros 5 `size 2·e`, e = 2/devicePixelRatio) a z=−1000; esfera roja `sphere(75,4,20)` color `0xAD0000` a z=−2000; plano de auricular 150×150 a z=−1200 con `alphaTest .5`. Amplitud ≈150 u, ruido `0.12·sin(5t+i)`, lerp de suavizado.

### 3.10 Historia de VIDEO activa
- **Captura:** extra/zoom/sheet-video-deeplink.jpg, sheet-video-close.jpg; estructura-video/l-video-cursor, m-video-later, n-video-later2, o-close-00…05.
- **Layout:** el plano del video se acerca hasta llenar el viewport; encima, "Share this story" + íconos (negros) y el anillo X con progreso. **Falla de contraste:** el HUD negro es casi invisible sobre video oscuro (n-video-later2.jpg, el fotograma estaba negro/en fundido).
- **Medios:** `<video>` creado con `document.createElement` (no está en el DOM), `preload="none"`, `playsInline`, fuente `videos/<id>-1024.mp4` (`-512` en móvil o GPU débil), `THREE.VideoTexture` sobre un plano con `meshStandardMaterial` + alpha map de esquina; `visible` sólo si es la historia activa.
- **Captions:** `<track label="English" kind="captions" src="videos/<id>.vtt" default>` leída por JS y pintada en un `div.text` propio: caja #000, radio 15 px, `padding 18px 15px`, texto #FFF 25.6 px, contenedor 580 px, `top:39vh`; móvil 12.8 px y 65 vw. Medido por eval; **la caja no tuvo bbox en headless**, así que su posición visual no está vista (probable abajo-centro).
- **Cierre:** clic en el anillo (o fin del video) → `history.push("/")`, la cámara se aleja (foto girada ≈3°, o-close-01) y se asienta; reaparece el HUD (logo 180 px, emojis 467 px, teléfono 386 px).

### 3.11 Entrada por deep link
- **Captura:** estructura-desktop/i-deeplink-audio.jpg, j-audio-00…05; extra/mov-sheet-deeplink.jpg.
- **Diferencia con la home:** mismo preloader pero **sin portada**; la cámara arranca pegada al círculo rojo del teléfono y se aleja hasta encuadrar la tarjeta; zoom final z=2.2 (video y audio desktop; móvil 3.5 video / 1.9 audio). "Share this story" visible desde el inicio; el anillo aparece en (0,0) hasta mover el mouse.

### 3.12 Fallback: navegador no soportado / sin JS
Sólo por código (no visto): `check()` exige WebGL + `Proxy` y bloquea Firefox móvil, Safari ≤11 e IE; reemplaza `#root` por `.fail-message`: Neue Machina **Ultralight 200**, 1.2rem / 1.4rem, 50 vw centrado (100 vw con 30 px de padding ≤768), enlace negro (hover #111) a comments@sbs.com.au. `<noscript>`: texto por defecto de CRA, sin estilo.

### 3.13 Footer
No aplica: no existe footer. El cierre es el HUD inferior (3.7).

---

## 4. Layout, grid y espaciado

### 4.1 Dos sistemas superpuestos
1. **HUD DOM** (px): esquinas con **30 px** de margen (15 px abajo en móvil). Sin contenedor, columnas ni max-width. `.hRBsWH` es `fixed 100 %`, `pointer-events:none` con hijos `auto`, z 100, `user-select:none`.
2. **Mundo WebGL** (unidades u): retícula de renglones de **1 u**; anchos múltiplos de 1 u (tarjetas ≤4 u, clusters 4 u, portada 8 u).

### 4.2 Capas (hero.json → special.fixed)
| z | Capa | Posición | pointer-events | Función |
|---|---|---|---|---|
| 999 | `.eXzlnr` | fixed 100 %, flex centrado | none | preloader |
| 998 | `.cVmQYF` | fixed 100 %, `mix-blend-mode: screen` | none | ventana de reveal |
| 997 | `.fxWvvr` | fixed 100 %, `translate(x,y)` al puntero | none (hijos `auto`) | cursor: píldora, anillo, Return |
| 100 | `.hRBsWH` | fixed 100 % | none; hijos auto | HUD |
| auto | `#three-canvas` | 100 % | auto | mundo; recibe el arrastre (gesto en `body`) |

`html, body, #root` = `position:fixed; overflow:hidden; 100 %` (all.css). El documento mide exactamente el viewport (scrollHeight 900).

### 4.3 Módulo del mundo (medido)
| Viewport | Renglón (1 u) | % del alto | Evidencia |
|---|---|---|---|
| 1440×900 navegando | 176–204 px (≈188) | ≈21 % | drag-05.jpg, drag-10.jpg |
| 1440×900 portada | 190–200 px | ≈21–22 % | desktop-hero.jpg |
| 1920×1080 portada | 217–225 px | ≈20–21 % | desktop1920-top.jpg |
| 412×839 portada móvil | 147–148 px | ≈17.5 % | mobile-hero.jpg |

Cámara: `perspectiveCamera` sin `fov` explícito en el código de la app → **three por defecto, fov 50** (probable; con fov 50 y z=5.5 serían ≈175 px/u y se miden 182–188 por la lente, mientras que fov 75 daría ≈107 px/u). Líneas blancas 0.01 u ≈ 2 px; fillets 0.2 u ≈ 38 px.

### 4.4 Medidas del HUD
| Pieza | Posición | Desktop | Móvil |
|---|---|---|---|
| Logo | top 30, left 30 | 180×51 (contenedor 75 alto) | 115×33 |
| Compartir | top 30, right 30 | íconos 45×45, gap 15 | 29×29, gap 6 |
| "Share this story" | top 13, right 125 | ≈154×18 | oculto |
| Emojis | bottom 30, left 30 | 467×40 | oculto (≤1000) |
| Teléfono | bottom 30, right 30 | 386×33 | centrado, bottom 15, ≈278 |
| Píldora cursor | puntero +30 px, −50 % y | 210×38 | no existe |
| Anillo de medio | centrado en puntero | 110×110 | 80×80 |
| Return | puntero −30 px | 60×60 + texto | sin desplazamiento |
| Captions | `top:39vh` | 580 ancho | 65 vw |

### 4.5 Breakpoints reales (css-analysis → mediaQueries)
- `(max-width: 768px)` ×12 (logo 115 px, íconos 29, sin "Share this story", teléfono centrado 0.8em, Return 0.8rem, captions, fail-message).
- `(max-width: 1000px)` ×1: oculta barra de emojis.
- `(orientation: landscape) and (max-width: 1024px)` ×1: **oculta todo el HUD**.
- Además **detección por user-agent** (`MOBILE`) para la escena WebGL (portada 5×5, textos, anillo 80 px, zooms): el canvas no depende del ancho.

### 4.6 Unidades y ritmo
CSS: vw 6, rem 8, em 5, vh 0; sin `clamp()`, grid, custom properties ni `aspect-ratio`. El "fluid" lo da la cámara 3D (escala con la altura). Ritmo vertical = renglones de 1 u; **espacio negativo dominante** (≈50 % de las tarjetas vacías; bordes del mundo de papel limpio por varias pantallas).

---

## 5. Tipografía

### 5.1 Familia
- **Neue Machina** (Pangram Pangram; licencia comercial, uso personal gratuito: verificar términos). 7 `@font-face` (200 Ultralight, 300 Light, 400 Regular, 500 Medium, 700 Bold, 800 Ultrabold, 900 Black), todos `font-display: swap` con `local()` primero.
- **Cargados realmente** (hero.json → fonts, network.json): `NeueMachina-Regular.600d7f1a.woff2` (25.7 KB) y `NeueMachina-Bold.de810eee.woff2` (25.6 KB) para el DOM; `neue-machina-light.405b7e66.woff` (32.4 KB, por XHR) para troika; `neue-machina-bold.30dbbdf8.woff` sólo en móvil ("Swipe to explore"). Estado `loaded` sólo para 400 y 700; el resto `unloaded`.
- **Texto como imagen:** "Story Line." (`title-2048`, 2048×256, probable Ultrabold/Black) y "THE FEED" (`the-feed-1024` + SVG 693×197).
- `body` declara fuente de sistema (`-apple-system, …`) que no se ve en ninguna parte.

### 5.2 Escala tipográfica
| Rol | Familia/peso | 1440×900 | Móvil 412 | line-height | letter-spacing | Evidencia |
|---|---|---|---|---|---|---|
| Display "Story Line." | PNG ≈Ultrabold, comprimido 78 % | caja 851×134; cap ≈107 px (≈11.9 vh) | 410×67 | — | — | desktop-hero.jpg |
| Wordmark "THE FEED" | imagen | 297×83 (portada); 180×51 (HUD) | 180×49; 115×33 | — | — | outline-full.txt |
| Párrafo de portada | Light 300 (troika) | 0.132 u ≈ **25 px** (≈2.8 vh) | 0.14 u ≈ 20.5 px | 1.33 | 0 | código + medición |
| "Swipe to explore" | Bold 700 (troika) | — | ≈20.5 px | — | 0 | mobile-hero.jpg |
| Ticker navegando | Light 300 | ≈26–30 px aparente | ≈20 px | 1 línea | 0 | drag-02/03 |
| Ticker con audio activo | Light 300 | ≈60–70 px | no verificado | 1 línea | 0 | g-story-active.jpg |
| CTA HUD | Regular 400 | **19.2 px (1.2em)** | **12.8 px (0.8em)** | normal | 0 | hero.json/mobile.json |
| Píldora cursor (nombre) | Bold 700 | 19.2 px | — | normal | 0 | CSS `.bcMPWx` |
| Píldora cursor (lugar) | Regular 400 | 19.2 px | — | normal | 0 | CSS `.location` |
| Teléfono | Bold 700 | 19.2 px | 12.8 px | normal | 0 | mobile.json |
| "Return to Story Line." | Regular 400 | 19.2 px (1.2rem) | 12.8 px | normal | 0 | CSS `.cta` |
| Captions | Regular 400 | 25.6 px (1.6rem) | 12.8 px | normal | 0 | result.json |
| Fallback | Ultralight 200 | 19.2 px | 19.2 px | 22.4 px | 0 | all.css |
| 404 SBS (externo) | system-ui 700 | 52/64 px, −0.8 px | — | — | — | inner-pages.json |

### 5.3 Tipografía fluida
No hay: `fluid-type.json` → null para h1/h2/h3/p/a en 768/1024/1920 y `html` 16 px fijo. El HUD es fijo (19.2 → 12.8 px a ≤768). La tipografía WebGL escala con el alto: párrafo ≈2.8 vh, cap del título ≈11.9 vh, renglón ≈21 vh.

### 5.4 Detalles
Sentence case; punto final; raya larga; número 1800 agrupado y en Bold; sin `font-feature-settings`, `font-variation-settings` ni `text-wrap`; `-webkit-font-smoothing: antialiased`. Saltos manuales en el párrafo móvil ("…from all\nover Australia.").

### 5.5 Alternativas gratuitas
| Uso | Original | Alternativa | Nota |
|---|---|---|---|
| Display | Neue Machina Ultrabold/Black | **Unbounded 800–900** | ancha y técnica |
| Display alt. | idem | **Archivo** `wdth 125` 800–900 | más neutra |
| HUD 400/700 | Neue Machina | **Space Grotesk 400/700** | grotesca técnica |
| Light (tickers) | Neue Machina 300 | **Space Grotesk 300** | una sola familia |
| Fallback 200 | Ultralight | **Unbounded 200** | |

---

## 6. Color, superficies y texturas

### 6.1 Paleta
| Token | HEX | Rol | Uso | Evidencia |
|---|---|---|---|---|
| `--paper` | **#F9F9F9** | Fondo del mundo (papel con motas) | 80–90 % | muestreo hero/drag-05; media de map.png |
| `--paper-fleck` | #EBEBEB, #D6D6D6, #B3B3B3 | Motas | <3 % | histograma |
| `--white` | **#FFFFFF** | Renglones, fillets, passe-partout, píldora interna, fondo de íconos, theme-color | 5–10 % | CSS + muestreo |
| `--ink` | **#000000** | Texto, píldoras, logo, rellenos hover, anillo, captions | 5–8 % | hero.json |
| `--rec` | **#AD0000** (173,0,0) | Punto del título, punto REC, círculo del teléfono, círculo del loader, esfera del audio | <1 % | CSS `.red-circle`, `.record-dot`; JS `0xAD0000` |
| `--flicker` | #EFEFEF | Estado medio del parpadeo del teléfono | puntual | keyframes `liehzP` |
| `--hover-cream` | rgb(250,235,175) | Pulso overlay en hover de foto | puntual | shader Thumbnail |
| `--vig-blue` / `--vig-orange` | #6894AB / #FFAE00 | Viñeta de postproceso (aditiva, *screen*), sólo GPUs buenas | bordes | EffectMaterial |
| (externo) | #1B2024 / #FAFAFA | 404 de SBS | — | inner-pages.json |

Las **fotos** aportan el único color real (cálidos, rosados, verdes apagados). Sin modo oscuro, sin gradientes, sin variables CSS.

### 6.2 Superficies y texturas
- **Papel:** `map.a963840f.png` (1024×1024 RGBA, 614 KB) repetida **70×70** en un plano 1000×1000 u (`meshStandardMaterial` + `ambientLight intensity 1`) ⇒ cada repetición ≈14 u (≈2,700 px): el patrón no se nota. Grano de papel reciclado, no ruido animado.
- **Tarjetas:** el papel no tiene bordes; las tarjetas son el papel visto entre líneas blancas y fillets.
- **Clusters:** blanco puro sobre papel.
- **Postproceso:** lente (8.7) y viñeta aditiva de dos ruidos (azul/naranja). **La viñeta no se ve en las capturas porque la GPU de captura es Intel (`we()=1`) y sólo se monta con `we()>=2`**; no es un defecto del sitio. Sin `backdrop-filter`, `clip-path`, `mask`.
- Sin `::selection`, scrollbar ni cursor CSS custom; HUD `user-select:none`; `-webkit-tap-highlight-color: transparent`. `theme-color #ffffff`.

### 6.3 Contraste (calculado)
| Par | Ratio | Resultado |
|---|---|---|
| #000 sobre #F9F9F9 | 19.9:1 | AAA |
| #FFF sobre #000 (píldoras, captions) | 21:1 | AAA |
| #000 sobre #EFEFEF | 18.3:1 | AAA |
| #AD0000 sobre #F9F9F9 / #FFF | 7.2 / 7.6:1 | AAA (gráfico) |
| Párrafo Light renderizado (≈#4E4E4E) sobre #F9F9F9 | ≈7.9:1 | AAA práctico |
| "Share this story" #000 sobre video oscuro | ≈1:1 | **Falla** (n-video-later2.jpg) |

---

## 7. Imagen, iconografía, 3D y medios

- **Fotografía/video:** fotogramas de video casero; JPG `-256` (8–46 KB) y `-512` (23–79 KB), sin WebP/AVIF; `images/<id>-0N-{256|512}.jpg`. Videos MP4 512/1024 y audios MP3 bajo demanda (`preload:none`).
- **Alpha maps:** `small-alpha-map` (1024², radio ≈10 %) y `large-alpha-map` (2048², ≈4 %, 22 KB) para esquinas redondeadas; fillets blancos en los cruces.
- **Texturas:** papel 614 KB; `phone.png` 1024²; `title-2048` 2048×256; `the-feed-1024`; imagen OG `storyline-facebook.jpg` 1200×630 (logo + título inclinados sobre papel con miniaturas en perspectiva).
- **Iconografía:** 6 emojis de línea SVG (0.7–0.9 KB, Illustrator, viewBox 400, trazo ≈10 u → ≈0.9 px a 35 px): feliz, triste, enojo (boca zigzag), shock (ojos redondos), manos en oración, corazón en círculo. Íconos de redes: círculo fino + glifo relleno. Auricular (negro en loader, blanco sobre rojo en audio). Casita (Return), triángulo play, X.
- **Logo:** SBS "Mercury" + "THE FEED" en caps pesadas (the-feed-logo.svg 693×197).
- **3D:** **no hay modelos** (network.models []): mundo 2.5D de planos en cámara perspectiva; texto SDF (troika), `points` para audio, esfera low-poly roja, `VideoTexture`.
- **Carga:** lazy propio por distancia a la cámara (cargar si |dx|<9 u y |dy|<6 u; "en pantalla" si <6/<3; animar si <2.5/<2), `content.json` por fetch al arrancar; sin `loading=lazy` (casi no hay `<img>` en el DOM).

---

## 8. Sistema de movimiento

### 8.1 Preloader e intro (timeline)
Los tiempos absolutos (±300 ms, dependen de la red de la captura); firmes son las duraciones del código.

| t (captura) | Qué se ve | Técnica |
|---|---|---|
| 0 – ~2.5 s | Blanco vacío | HTML vacío; baja el chunk de 570 KB |
| ~2.8 s | Spinner de arco 1 px sobre auricular | Suspense fallback; `cEDhJM` 0.25 s linear |
| ~4.2 s | Círculo rojo #AD0000 crece con auricular | spring en `r`; `useTransition({trail:333})` |
| ~6 s | Círculo se desvanece | `leave opacity 0` |
| ~6.2 s | Mancha de grano y cuadrado girado ≈8° que crece | máscara SVG `rx=25` + `screen` |
| `appReady` + 0…2000 ms | Ventana 0 → max(w,h)+40 px, 8° → 0° | react-spring, **easeInQuint**, 2000 ms |
| `appReady` + 600 ms | Arranca la cámara: z de **−24 → 5.5** (spring 300/120) y roll de **−0.15π → 0** (spring 20/20) | `setTimeout(600)` en `useEffect([appReady])` |
| `appReady` + 1200 ms | Título y párrafos "se descodifican": distorsión 1→0 y pixelado 1→0 en 1500 ms **easeOutCubic**; entrelazado 50→1 | `AudioStoryMaterial` modo `in-intro` |
| 8.5 s | Título aún inclinado ≈6° | roll con spring lento |
| 11.5 s | Nivelado | spring asentado |

- **Cámara de la intro (resuelve duda):** con una cámara que mira hacia −z, empezar en z=−24 deja el plano (en z=0) *detrás* de la cámara; como `meshStandardMaterial` es FrontSide, el papel es invisible hasta que la cámara cruza z≈0 y "emerge" en primerísimo plano, y entonces se aleja hasta 5.5. Eso explica el grano a gran escala y las letras gigantes de los primeros cuadros. **Probable.**
- Fin del loader: lo dispara Suspense (texturas + `preloadFont` de troika), sin duración mínima. Durante él `body` tiene `pointer-events:none`.
- Deep link: la cámara arranca en la tarjeta de la historia (sin portada).

### 8.2 Scroll
**No hay scroll.** `html, body, #root` son `position:fixed; overflow:hidden`; scroll.json: y=0 en todos los pasos, sin lenis/locomotive/data-scroll/pin-spacers/scroll-snap; la rueda no hace nada (probes/drag-explore/wheel.jpg).

**Sustituto: arrastre de cámara** (componente `ce` del chunk 3):
- `useDrag` sobre `document.body` con `filterTaps`. Cada evento: `target.x += −15·dx/clientWidth`, `target.y += +15·dy/clientHeight` (función de normalización resuelta: delta ÷ tamaño del body). Recorte a `bounds ± {top 0, bottom 9, left 9, right 9}`.
- **Inercia por muelles** (react-spring, `mass 1, precision 1e-4`): xy "browsing" `tension 200 / friction 40`; xy "active" (historia abierta) `100 / 40`.
- **Zoom por velocidad:** `z = map(velocity, 0→3, 5.5→10)` desktop (móvil 6.1 → 2.5). Al soltar vuelve a 5.5/6.1 con muelle `300 / 120` (sobreamortiguado, sin rebote).
- **Parallax de puntero** (desktop): `useMove` en `window` → `(x·0.5, −y·0.5)` con muelle `400 / 50`, multiplicado por `strength` (1 navegando; 0.15 con historia; muelle `10 / 10`, ≈2 s). Se suma a la posición de cámara.
- **Roll de cámara** (`rotation-z`): muelle `20 / 20` (precision .001), parte de −0.15π.
- **Zoom a historia:** z a 2.2 (video y audio desktop; móvil 3.5/1.9) con muelle `40 / 30`; la cámara centra la tarjeta con un offset de y−3 (según B; lectura literal `activePosition`). Al cerrar vuelve a `browsing` con `300 / 120`.
- Posición inicial de cámara (x .33, y .5); `showUI` cuando `√(x²+y²) > 2`.
- Sin barra de progreso. Único indicador: anillo de reproducción.

### 8.3 Reveals y animaciones de entrada
Todo es react-spring (DOM y R3F); sin IntersectionObserver, sin clases `is-inview` (capIntro/capScroll → classAdds {}).

**En canvas**
| Elemento | de → a | Duración / config | Delay | Easing | Trigger |
|---|---|---|---|---|---|
| Título/lead (modo `in-intro`) | distorsión 1→0, pixelado 1→0 | 1500 ms | 1200 ms | **easeOutCubic** | `appReady` |
| ídem entrelazado | 50 → 1 (`reset:true`) | clave `ease:{easing:J}` no estándar: posible que use muelle por defecto | 1200 ms | easeInCubic *(probable ignorado)* | ídem |
| Tickers (modo `in`) | distorsión/pixelado 1→0, opacidad 0→1 | 2000 ms (opacidad 500 ms) | `500 + 500·rand` ms | easeOutQuint | tarjeta entra a pantalla |
| Tickers (modo `out`) | distorsión/pixelado 1, opacidad 0 | opacidad 500 ms | 1000 ms | — | sale de pantalla |
| Foto: revelado de negativo | inverse 1→0, sat .1→1, contrast .3→1, bright .1→0 | `1500 + 2000·rand` ms | `100·i` ms | por defecto de duración | carga de textura |
| Foto: velo blanco | whiteOverlay 1→0 | 1000 ms | `200·i` ms | easeOutQuint | `in-initial` |
| Foto "out" | vuelve a negativo | 500 ms | 2000 ms | — | fuera de pantalla |
| Ticker continuo | scroll horizontal | 70 u/s·dt | — | lineal | siempre |

**En DOM**
| Elemento | de → a | Duración | Delay | Easing |
|---|---|---|---|---|
| Etiqueta del cursor | opacity 0→1 (in) / →0 (out) | 200 / 300 ms | `animationDelay` | easeOutQuint / easeInQuint |
| Texto de CTA | opacity por palabra | spring 150/25 | 600 ms | spring |
| Logo y barra de emojis | `width` 0 → contenido; opacidad out 100 ms | 800 ms (barra) | out 100 ms | easeOutQuint |
| "Leave your story." | width 0→auto 800 ms; opacity 500 ms; height 0→27 px 400 ms | — | 500 ms para la altura | easeOutQuint / easeOutCubic |
| Return | radio 0→28; opacidad 200 ms | 500 ms | 1500 ms (opacidad 50) | lineal |
| Anillo de historia | radio 0→r; barrido de trazo 0→1 | muelle | 750 / 1200 ms | spring |
| Loader | opacity 0↔1 | `trail 333` | — | — |

### 8.4 Hovers y micro-interacciones
**DOM (CSS)**
| Elemento | Hover | Técnica |
|---|---|---|
| Emojis (31×31, radio 200 px) y íconos de compartir (45×45) | fondo `#000` + `filter: invert(100%)` en la imagen | `transition: background-color .4s` en reposo y **`.005s` en :hover** ⇒ entra al instante, sale en 400 ms |
| Logo THE FEED | parpadeo `dsveqr`: `invert 0 → 40 % → 0` | **0.05 s linear infinite** |
| Píldora blanca del teléfono | `liehzP`: `#FFF → #EFEFEF → #FFF` | **0.1 s linear infinite** |
| Punto REC | opacidad en `gpPgRc` **4 s infinite**: 0 en 0 %, 8 %, 16 %, 24 % y 1 en 1 %, 9 %, 17 %, 25 % y 100 % ⇒ **4 destellos en el primer segundo** y luego fijo hasta cerrar el ciclo | corrige el "3 + 3" del borrador |
| Links del fallback | `#000 → #111` | trivial |
| Cursor del canvas | `auto → pointer` sobre tarjetas | `onPointerOver/Out` de R3F |

No hay subrayados que crecen, botones magnéticos, texto que rueda ni rellenos con clip-path: los hovers son deliberadamente "ruidosos/analógicos".

**WebGL**
| Elemento | Reposo | Hover | Salida |
|---|---|---|---|
| Foto (`ThumbnailMaterial`) | `uScale .93`, rollover 0 | `uScale → .85`, rollover → 1: overlay **crema rgb(250,235,175)** con pulso `sin(t·7+offset)·.3 + sin(t)` | `.93`, 0; muelle `config.slow` |
| Tarjeta audio/video | overlay 0 | plano blanco 5.4×2.7 a opacidad .66, muelle `150 / 5` (rebota) | → 0 |
| Etiqueta del cursor | oculta | ver 3.6 (300 ms de retraso, ≥15 eventos) | 300 ms |

**Clic vs arrastre:** distancia `√(dx² + dy + dy)` del original (bug: la componente y no se eleva al cuadrado); usar `Math.hypot` y umbral 6 px.

### 8.5 Cursor
**Cursor custom DOM encima del nativo** (no lo reemplaza; el nativo pasa a `pointer` sobre tarjetas). Contenedor `.fxWvvr` (fixed, z 997, `pointer-events:none`) con `transform: translate(x, y)`.
- **Suavizado:** react-spring `xy` con `mass 1, tension 500, friction 50` ⇒ ≈150 ms. En cada `mousemove`: `xy = [clientX, max(clientY, 100)]` (Y se clampa ≥100 px para no invadir el HUD superior); `window.innerWidth − clientX ≤ 150` ⇒ `moveLeft`.
- **Estados:**
  1. *Etiqueta:* píldora negra (`bcMPWx`, `transform-origin: left center`, offset +30 px).
  2. *Anillo de historia* (`fYDjem`, 110 px, móvil 80): disco negro r 51.5, anillo blanco 1 px r 43.5, arco grueso blanco de 7 px (5 en móvil) con `stroke-dashoffset` y `transition: stroke-dashoffset 400ms ease-in-out` (único `ease-in-out` del sitio); ícono X (48 px) / play / unmute si el autoplay falla.
  3. *Return* (`bJCmFu`): disco blanco 60×60 con casita y texto.
- Sin `mix-blend-mode` en el cursor. En móvil no hay follower: el anillo y Return se anclan a posiciones fijas (`top: calc(100% − 60px)`, `left: 70px|50 %`; Return `top: calc(50% − 30px); left: calc(50% − 110px)`).
- Cuando `isDragging` la etiqueta se oculta; el anillo sigue si hay historia.

### 8.6 Transiciones de página
No hay transición de página clásica. SPA con `history.push(id)`; el `<canvas>` y `#ui` nunca se desmontan. La "transición" es:
- Cámara: xy con muelle 100/40, z a 2.2 con 40/30, roll → 0.
- **Lente:** `barrelStrength` 1 → 0 (muelle 40/30) al abrir una historia ("el mundo se aplana") y de 0 → 1 al cerrar (móvil 0.4 sólo tras el primer drag).
- UI: logo/emojis/teléfono salen (`showUI && !activeId`), entra "Share this story".
- Cierre: `push("/")`, `requestHome`, cámara regresa. Logo → nueva pestaña (sin transición: motion.json → transition `spa:false`).

### 8.7 WebGL, 3D y shaders
**Escena:** `<Canvas id="three-canvas" concurrent gl={{powerPreference:"high-performance"}} pixelRatio={min(dpr, we()<2 ? 1.5 : 2)}>`; contexto `antialias:true, alpha:true, preserveDrawingBuffer:false`. Cámara `perspectiveCamera` (fov por defecto de three = 50, **probable**), `position-x/y` = muelle + parallax·strength, `position-z`, `rotation-z`. Sólo `ambientLight intensity 1`; sin sombras, sin HDR, sin modelos. Fondo = plano de papel (ver 6.2).

**Degradación por GPU** (`we()`): 0 = Intel + Direct3D, 1 = otra Intel, 2 = resto. `we()<=0` ⇒ **sin postproceso**; `we()>=2` ⇒ activa `useEdgeDither` y la viñeta; DPR 1.5 si `<2`; `REQUIRES_LOW_RES_TEXTURES` (Intel-DX, `MAX_TEXTURE_SIZE<=4096` o dpr≤1) ⇒ tickers 256×128 y fuente 36, video 512; `WEBAUDIO_AVAILABLE` falso en Intel-DX, móvil y Safari ⇒ onda procedural falsa. **Nuestras capturas usan GPU Intel Mesa (`we()=1`): se ve el lente pero no viñeta ni dither.**

**Postproceso** (`EffectComposer → RenderPass → EffectPass([BarrelEffect NORMAL, ColorVignetteEffect SCREEN])`):
- **BarrelEffect:** Brown–Conrady `uv' = (uv−.5)·2·(1 + K1·r²)/2 + .5` con `K1 = −0.02 · (5.5·strength) = −0.11·strength`. **Corrección:** el signo negativo es, según el propio comentario del código, *pincushion*; el nombre "Barrel" no coincide con la matemática. Fuerza animada 1 ↔ 0 con muelle 40/30. Hay `#ifdef e0USE_EDGE_DITHER` (ruido `cnoise` en los bordes) pero el nombre del define tiene un typo (`e0…`): **probable** que el dither nunca se active.
- **ColorVignetteEffect:** salida `vignette·strength` mezclada en *screen*: `d = dist(uv, centro)³·4.5`; dos ruidos simplex (`uv·1.5` con aspecto, `t·.085` y `t·.09+2.5`) elevados con `quintCurveOut`, teñidos de `#6894AB` y `#FFAE00`; móvil `scale 2, strength .65`. Es una **aurora aditiva** en los bordes, no un oscurecimiento.

**Shaders propios** (shaders-runtime.glsl: 20 programas; propios = 4 `AudioStoryMaterial`, 2 `ShaderMaterial` (Thumbnail), 2 `EffectMaterial`; el resto son Mesh*Material de three):
| Shader | Uniforms | Efecto |
|---|---|---|
| `AudioStoryMaterial` | `uTime, uResolution, uDistortionStrength, uPixelationStrength, uOpacityStrength, uInterlaceStrength, tDiffuse` | desplaza `uv.x` con una onda `sin(vUv.y·5 + uTime·20)` cuantizada en pasos de 0.033 (bandas de cinta VHS); `if (mod(gl_FragCoord.y, uInterlace) > 2.) discard;` (entrelazado: con 50 se descarta casi todo); alpha = tex.a·opacidad |
| `ThumbnailMaterial` | `uInverse, uSaturation, uBrightness, uContrast, uWhiteOverlay, uTime, uTimeOffset, uRolloverStrength, uOffset, uScale, tDiffuse, tAlpha` | escala UV, inversión, desaturación (.3/.59/.11), brillo/contraste, overlay crema, borde redondeado pintado en blanco por alpha map, fade desde blanco |
| `BarrelEffect` / `ColorVignetteEffect` | `strength` | ver arriba |

**Texto SDF (troika):** `TextMesh` en worker (blob `troikaDefine`), fuente Neue Machina Light; los tickers se dibujan a un `WebGLRenderTarget` de 512×256 u (256×128 débil) a **30 fps** y ese target es la textura del plano con el glitch.

**Video/audio:** ver 3.9 y 3.10. `three-meshline` está importado (`MeshLine…` registrados en R3F); su uso visible: **no verificado**.

### 8.8 Tokens de easing y duración
Sin `cubic-bezier` (css-analysis → cubicBeziers {}) ni GSAP (js eases {}). Easings = funciones polinómicas del chunk de la app (mapeo **verificado** leyendo su cuerpo): `J` = easeInCubic (t³), `K` = easeOutCubic, `Z` = easeInQuint (t⁵), `$` = easeOutQuint (1+(t−1)⁵), más linear/quad/quart y `ee` easeInOutQuint.

| Token | Fórmula | Equivalente CSS | Usos |
|---|---|---|---|
| easeOutQuint | `1+(t−1)⁵` | `cubic-bezier(.22,1,.36,1)` | etiqueta in 200 ms, barra de emojis 800 ms, velo de foto 1000 ms, ticker in 2000 ms |
| easeInQuint | `t⁵` | `cubic-bezier(.64,0,.78,0)` | **máscara de la intro 2000 ms**, etiqueta out 300 ms |
| easeOutCubic | `1−(1−t)³` | `cubic-bezier(.215,.61,.355,1)` | intro del título 1500 ms, opacidad del recorder 500 ms |
| easeInCubic | `t³` | `cubic-bezier(.55,.055,.675,.19)` | entrelazado de la intro (probable ignorado) |
| CSS linear | — | — | spinner .25 s, parpadeos .05/.1 s, REC 4 s |
| CSS ease-in-out | — | — | `stroke-dashoffset 400ms` |

**Muelles (react-spring, `mass 1`):** cámara xy browsing 200/40 · xy active 100/40 · parallax 400/50 · strength 10/10 · z 300/120 · z hacia historia 40/30 · roll 20/20 (precision .001) · barrel 40/30 · cursor 500/50 · etiqueta 90/25 · texto por palabra 150/25 · hover de tarjeta 150/5 · rollover de foto `config.slow` · otro `25/15` (sin identificar uso).
**Duraciones:** hover 0.005 s in / 0.4 s out; parpadeos 50–100 ms; etiqueta 200/300 ms; CTA 400–800 ms; foto 1–3.5 s aleatorio; intro: máscara 2000, glitch 1500 (delay 1200), cámara +600 ms, loader trail 333. Escalonados: 100 ms·i (brillo), 200 ms·i (velo), 500–1000 ms aleatorio (tickers).

### 8.9 Sonido
**Sí, pero es el contenido, no ambiente ni SFX de UI.** 53 audios (`audio/<id>.mp3`) y 57 videos con sonido. Reproducción: `play()` con sonido → si el navegador lo bloquea cae a `muted` (`success-muted`) → si falla, `failed` y el anillo muestra **play/unmute**; `AudioContext` se desbloquea en gesto en Safari/iOS. **Visualización:** `AnalyserNode` conectado a `destination` alimenta los 6 trazos de 128 puntos (amplitud ≈150 u, calidad `low` = 860 bins, `high` = 340). Se desactiva en móvil, Safari e Intel-DX (onda procedural falsa). Sin toggle global de sonido, sin SFX de hover, sin música; `howler` no existe.

---

## 9. Componentes (inventario y especificaciones)

| # | Componente | Anatomía | Especificación | Estados | Evidencia |
|---|---|---|---|---|---|
| 1 | Preloader | auricular + arco; círculo rojo | arco 1 px `20px 350px`, 0.25 s linear; círculo #AD0000 ≈60 px | cargando → conectado | desktop-intro-* |
| 2 | Ventana de reveal | SVG blanco + rect negro `rx 25` | fixed z 998 `screen`; 0→max(w,h)+40; 8°→0°; 2000 ms easeInQuint | abierto → oculto | sheet-intro.jpg |
| 3 | Title card (canvas) | wordmark + título PNG + 2 párrafos | ver 3.3 | — | desktop-hero.jpg |
| 4 | Píldora del cursor | `div.message > span (+ .name/.location)` | #000, #FFF, Bold 19.2 px, `10px 25px`, radio 100, ≈210×38, offset +30 | oculta / "Drag to explore." / "Nombre — Lugar" | drag-04.jpg |
| 5 | Anillo de medio | disco negro + anillo + arco + ícono | 110 px (80 móvil); r 51.5 / 43.5; arco 7 px; 400 ms ease-in-out | play / X / progreso | g-story-active.jpg |
| 6 | Botón Return | SVG 60×60 + texto | casita 25×20; texto 19.2 px, margin-left 10; `translate(−30px,−50%)` | oculto / visible | return-zoom.jpg |
| 7 | Logo HUD | `a > img` | 180 px (115), contenedor 75 px, `overflow hidden`, `draggable=false` | oculto / visible / parpadeo | logo-zoom.jpg |
| 8 | Compartir | texto + 2 `div.icon > img` | 45 px (29), gap 15 (6), img 37 (25), radio 200 | reposo / hover negro (in .005 s, out .4 s) | hovers-stack.jpg |
| 9 | Barra emocional | CTA + 6 `div.emoji > img` | CTA 19.2 + 18; círculos 31, img 35 `translate(−2px,−2px)`, gap 10; alto 40 | oculto / visible / hover; oculto ≤1000 | d-hover-emoji |
| 10 | CTA participación | píldora negra > texto + píldora blanca `a[tel]` | 33 px, radio 100; punto 13 px #AD0000; número Bold | oculto / visible / hover parpadeo / REC 4 s | bottom-right-zoom.jpg |
| 11 | Tarjeta de papel | partición 1 u × ≤4 u | líneas 2 px, fillets ≈38 px | vacía / con ticker | drag-02.jpg |
| 12 | Renglón ticker | texto Light repetido 3×/6× | 1 línea centrada, recorte en bordes, 70 u/s | corriendo / hover / activo | drag-03.jpg |
| 13 | Cluster de video | passe-partout blanco + 1 foto 512 + ≤4 de 256 | caja 4×4 u; radios ≈10–12 px | negativo → revelada / hover 93→85 % / activo | drag-04.jpg |
| 14 | Reproductor de audio | oscilograma de puntos + círculo rojo | tarjeta ≈1303×432, radio ≈45; círculo 78–172 px | pulsa con audio | h-story-active-later.jpg |
| 15 | Reproductor de video | plano a pantalla + captions | `VideoTexture` | reproduciendo / cerrando | n-video-later2.jpg |
| 16 | Caja de captions | flex + `div.text` | #000, #FFF 25.6 px (12.8), radio 15, `18px 15px`, 580 px (65 vw), `top:39vh` | oculta / cue activo | result.json |
| 17 | Fallback | `.fail-message` | Ultralight 1.2rem/1.4rem, 50 vw | — | all.css |
| 18 | noscript | texto plano CRA | sin estilo | — | raw.html |

**No existen:** menú, formularios, footer, banner de cookies, tarjetas HTML, sliders, contadores, badges, toggles de sonido/idioma, indicador de scroll.

Recetas CSS de los componentes DOM (valores medidos):
```css
.hud{position:fixed;inset:0;z-index:100;pointer-events:none;user-select:none}
.hud>*{pointer-events:auto}
@media (orientation:landscape) and (max-width:1024px){.hud{display:none}}

.cursor-pill{position:absolute;border-radius:100px;background:#000;color:#fff;
  font:700 1.2em/normal "Neue Machina",sans-serif;padding:10px 25px;overflow:hidden;
  transform:translate(30px,-50%);transform-origin:left center;pointer-events:none}
.cursor-pill .location{font-weight:400}

.icon-btn{width:45px;height:45px;border-radius:200px;overflow:hidden;background:transparent;transition:background-color .4s}
.icon-btn:hover{background:#000;transition-duration:.005s}
.icon-btn:hover img{filter:invert(100%)}

.call{display:flex;align-items:center;height:33px;border-radius:100px;background:#000;color:#fff;font:400 1.2em "Neue Machina",sans-serif}
.call__label{padding-left:15px}
.call__btn{display:flex;align-items:center;align-self:stretch;margin:3px 3px 3px 5px;padding:0 8px 0 2px;border-radius:100px;background:#fff;color:#000;font-weight:700;text-decoration:none}
.call__dot{width:13px;height:13px;margin-left:5px;border-radius:50%;background:#ad0000;opacity:0;animation:rec 4s infinite}
@keyframes rec{0%,8%,16%,24%{opacity:0}1%,9%,17%,25%,100%{opacity:1}}  /* 4 destellos en ~1 s y fijo */
.call__btn:hover{animation:flicker .1s linear infinite}
@keyframes flicker{50%{background:#efefef}}

.caption{display:inline-block;max-width:580px;padding:18px 15px;border-radius:15px;background:#000;color:#fff;font:400 1.6rem/normal "Neue Machina",sans-serif;text-align:center}
@media (max-width:768px){.caption{font-size:.8rem;max-width:65vw}}
```

---

## 10. Responsive y móvil

- **Evidencia:** sheet-mobile.jpg; mobile-hero/intro/scroll; probes/mov-mobile/*; mobile.json. **No hay capturas de una historia activa en móvil** (el tap del sondeo no abrió historia).
- **Dos mecanismos:** CSS ≤768/≤1000/landscape ≤1024 para el HUD y **User-Agent** para la escena.
- **Intro móvil:** misma secuencia; a 6 s la tarjeta entra girada ≈5° y recortada (mobile-intro-06000ms.jpg).
- **Portada móvil (412×839):** wordmark 180×49 en (3, 100); título 410×67 en (2, 246) — **llega al borde y el punto rojo queda cortado** (defecto de encuadre); párrafo 1 en 4 líneas (≈20.5 px, pitch 27); párrafo 2 en 2 líneas; "Swipe to explore" Bold en y≈718; margen lateral ≈2–3 px; renglones cada ≈147 px; sólo íconos de compartir 29 px visibles. En unidades: eje x −1.05, wordmark escala .35 en y 2, título .45 en y .95, párrafos y .04 y −1, "Swipe…" y −2, `maxWidth 2.65`, `fontSize .14`.
- **Mural móvil** (m-d-settled2.jpg): logo 115 px **sin fondo encimado al ticker**; píldora del teléfono **centrada** (≈278×33, `bottom 15px`, 12.8 px); sin barra emocional (sin navegación por emoción en móvil); tickers ≈20 px; fotos ≈100 px de ancho con radios ≈10 px; texto con el mismo glitch de entrada.
- **Gestos:** swipe con la misma ganancia ×15; tap con umbral 6 px; `touch-action: none` por atributos. Sin parallax de puntero. Zoom por velocidad invertido (dragging z 2.5, browsing 6.1); historias z 3.5 (video) y 1.9 (audio). Lente máx 0.4 y sólo tras el primer drag. Video 512 px siempre.
- **Por código (no visto):** anillo 80 px con ícono ×0.6 y arco 5 px; Return 12.8 px sin desplazamiento; captions 12.8 px en 65 vw con `top:0` (probable centrado vertical).
- **Horizontal ≤1024:** desaparece todo el HUD.

---

## 11. Páginas interiores

- **No hay páginas interiores propias.** Los "interiores" son estados de historia con URL (`/storyline/<id>`) sobre el mismo canvas y HUD.
  - **Plantilla audio:** tarjeta ampliada + oscilograma + círculo rojo + ticker grande + "Share this story" + anillo X.
  - **Plantilla video:** video a sangre + captions + "Share this story" + anillo X.
  - Diferencias con la home: sin portada, sin logo/emojis/teléfono; mismo `<title>`.
- **`/thefeed`** (sheet-inner1.jpg, inner-pages.json): **404 genérico de SBS** (header oscuro 70 px, `main` 764 px, "Oops" system-ui 700 52/64 px con −0.8 px, texto 18/28, "Error 404" mayúsculas 16 px 500, botón "Back to SBS" #1B2024/#FAFAFA 125×44). No pertenece al microsite; el link del logo está roto en 2026.
- sheet-transition.jpg: 7 cuadros idénticos (el link abre en pestaña nueva), no hay transición que documentar.

---

## 12. Stack técnico y arquitectura front

| Tecnología | Evidencia | Confianza |
|---|---|---|
| Create React App (webpack 4) | `webpackJsonpthe-feed-covid-19`; `static/js/main.8a95319a.chunk.js`, `static/css/main.472bd194.chunk.css` | confirmado |
| React **16.13.1** (StrictMode, Suspense) | `version:"16.13.1"` en chunk 2 | confirmado |
| react-three-fiber **4.2.17** | `version:"4.2.17",rendererPackageName:"react-three-fiber"` | confirmado |
| three.js **r116** | `var c="116"` | confirmado |
| postprocessing (pmndrs) | `EffectComposer/RenderPass/EffectPass`, 2 `EffectMaterial` | confirmado |
| troika-three-text | blob `troikaDefine`, `TextMesh`, `preloadFont` | confirmado |
| react-spring (hooks `useSpring/useSprings/useTransition`, `react-spring/three`) | configs literales mass/tension/friction | confirmado |
| react-use-gesture (`useDrag`, `useMove`, opción `domTarget`) | firma de API (la opción `domTarget` es de la v6–v8, no de `@use-gesture`) | probable-alto |
| MobX + mobx-react-lite (decoradores) | mensajes de error; `observable/action` en el Store | confirmado |
| react-router + history (basename `/storyline`) | `Route path /:id?`, `history.push` | confirmado |
| chance.js | `new Qa(4,"hi ram!")`; dataset de nombres | confirmado |
| styled-components | clases `sc-*`, keyframes | confirmado |
| lodash `isEqual/clamp` | comparadores de `React.memo` | probable |
| three-meshline | `MeshLine` registrado; uso no verificado | confirmado (importado) |
| Web Audio `AnalyserNode` | `createMediaElementSource`, `createAnalyser` | confirmado |
| WebVTT `<track>` | `track kind="captions" default` | confirmado |
| Analítica | Ensighten `Bootstrap.js` (15 B) + `digitalData` | confirmado |
| Hosting | 90 de 120 requests en `www.sbs.com.au/storyline/…` | confirmado |
| Render | SPA cliente pura: `#root` vacío en raw.html | confirmado |
| CMS | ninguno; `content.json` estático (36 KB) | confirmado |

**Falsos positivos descartados** (summary.json / js-analysis marcaban Barba.js, Highway, Lottie, DRACOLoader, CubeTexture/Env, `@react-three/fiber`): **Barba/Highway/Lottie/Taxi** son nombres propios o sufijos del dataset de chance.js ("Barbara", "Highway", "Lottie"); DRACOLoader/CubeTexture/PMREM vienen empaquetados en three pero `network.models` está vacío; `@react-three/fiber` era una URL de GitHub dentro de un mensaje (la librería es la v4 vieja `react-three-fiber`). **GSAP / Lenis / ScrollTrigger / Locomotive / howler: 0 coincidencias** en 4 MB de JS (re-verificado con grep en los chunks 2, 3 y 4).

**Arquitectura:** `App` carga `content.json` (fetch), baraja videos, instancia `Store` (MobX), monta `<Router>` + `<Canvas>` (escena: `Camera`, `Paper`, `Lines`, `Fillets`, `Stories` por tarjeta) y `#ui` (HUD). Memoización agresiva con comparadores propios. Variables de entorno derivadas en runtime: `MOBILE`, `IS_INTEL_GPU`, `IS_DX_INTEL_GPU`, `REQUIRES_LOW_RES_TEXTURES`, `WEBAUDIO_AVAILABLE`, `AUTOPLAY`. La consola está silenciada (sobrescrita con no-ops).

---

## 13. Rendimiento, accesibilidad y SEO

### 13.1 Rendimiento
| Métrica | Valor |
|---|---|
| Transferido (home) | **1,895 KB**, 44 recursos (`perf`); ~120 contando blobs/imágenes (66 imágenes, 14 scripts, 4 fuentes) |
| DCL / load | 1,027 ms / 2,734 ms |
| JS | chunk 2: **569,804 B** transferidos (1.9 MB sin comprimir: react, r3f, three, postprocessing, mobx, spring, chance); chunk 3 (app): 32,130 B (107 KB); chunks 4/5: 8.4 KB y 1.2 KB |
| Texturas | papel 614 KB; alpha maps 22 KB / 4 KB; miniaturas 256/512 |
| Medios | bajo demanda (`preload:none`) |
| Diferido | `check()` antes de three; texturas por distancia a la cámara; tickers a 30 fps en RT chico |
| Errores | 2× `viewBox: Expected number, "0 0 100% 100%"` |
| Riesgos | framebuffer completo + 2 efectos por frame; raycasting en cientos de grupos; `body` ignora el mouse mientras carga |

### 13.2 Accesibilidad
- **Cero landmarks y cero headings**; título, bajada y 110 historias viven en el canvas ⇒ invisibles a lectores de pantalla y buscadores.
- Emojis, compartir y Return son `div/img` con `onClick`: **no enfocables ni accionables con teclado** (sin `button`, `tabindex`, `role`; 0 manejadores de teclado). Sólo son enfocables el logo y el `tel:`.
- `alt` en emojis ("Sad or sick", "Shocked"…), compartir y logo. `draggable=false` y `user-select:none` (buena práctica).
- **Medios:** captions siempre activos (21:1) y transcripción en ticker (parcial, en movimiento). Autoplay con fallback visible.
- **Sin `prefers-reduced-motion`** (css y 14 bundles: 0): parpadeos de 50–100 ms (10–20 Hz) y glitch/lente sin alternativa.
- Contraste excelente sobre papel; HUD negro sobre video oscuro y logo sin fondo en móvil fallan.

### 13.3 SEO / meta
`lang="en"`; title y description completos; keywords; OG completo (`og:image` 1200×630); Twitter `summary_large_image` (@TheFeedSBS, @sbs); `theme-color #ffffff`. **Faltan** `canonical`, JSON-LD, favicon declarado y manifest; las rutas de historia comparten `<title>`/OG. robots.txt de SBS (descargado) apunta al sitemap general; **no verificado** si lista `/storyline`.

---

## 14. Cómo replicarlo (receta paso a paso)

### 14.1 Stack recomendado
Vite + React 18 + `@react-three/fiber` actual + `@react-three/drei` (`Text` de troika) + `@react-spring/three` + `@use-gesture/react` + `postprocessing` + Zustand (en vez de MobX) + `react-router` + `chance`. Fuente: Neue Machina con licencia o Unbounded/Space Grotesk.

### 14.2 Estructura
```
src/
  main.tsx · App.tsx · store.ts
  world/ layout.ts (espiral+particiones) · Paper.tsx · Lines.tsx · Fillets.tsx
         Cluster.tsx · Ticker.tsx · AudioStory.tsx · VideoStory.tsx
  camera/ DragCamera.tsx
  fx/ GlitchMaterial.ts · ThumbMaterial.ts · LensEffect.ts · AuroraEffect.ts
  ui/ Hud.tsx · CursorLayer.tsx · Loader.tsx · RevealMask.tsx · Captions.tsx
  data/content.json   public/ images/ videos/ audio/ textures/
```

### 14.3 Orden de construcción
1. HTML/CSS base: `html, body, #root {position:fixed; overflow:hidden; inset:0}`; fuente; tokens (sección 15).
2. Canvas con fondo de papel (textura repetida) + 70 renglones blancos (planos 1000×0.01).
3. `layout.ts`: espiral con semilla, cajas 4×4, particiones, asignación de audios. Fillets.
4. Cámara con drag (receta A) y parallax; límites.
5. Cluster de fotos con alpha map y `ThumbMaterial` (negativo → revelado).
6. Tickers: escena aparte a render target + plano con glitch.
7. HUD DOM + cursor follower (receta B) + hovers CSS.
8. Rutas `/:id?`, vuelo de cámara a historia, lente 1→0.
9. Audio (FFT → puntos) y video (`VideoTexture` + captions DOM).
10. Preloader + máscara de reveal; luego postproceso y degradación por GPU.
11. **Mejoras que el original no tiene:** `prefers-reduced-motion`, botones reales con teclado y Escape, lista oculta/semántica de historias, `title`/OG por historia, contraste adaptativo del HUD.

### 14.4 Snippets originales

**A. Cámara drag-to-pan con muelles y zoom por velocidad (R3F + use-gesture)**
```jsx
import { useSpring, animated } from '@react-spring/three'
import { useDrag } from '@use-gesture/react'
import { useRef } from 'react'
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
export function DragCamera({ bounds, mobile = false }) {
  const t = useRef({ x: .33, y: .5 })
  const Z = { browse: mobile ? 6.1 : 5.5, drag: mobile ? 2.5 : 10 }
  const [p, pApi] = useSpring(() => ({ x: t.current.x, y: t.current.y, config: { mass: 1, tension: 200, friction: 40 } }))
  const [z, zApi] = useSpring(() => ({ z: Z.browse, config: { mass: 1, tension: 300, friction: 120 } }))
  useDrag(({ delta: [dx, dy], velocity: [vx, vy], dragging }) => {
    if (!dragging) return zApi.start({ z: Z.browse })
    t.current.x = clamp(t.current.x - 15 * dx / innerWidth,  bounds.minX - 9, bounds.maxX + 9)
    t.current.y = clamp(t.current.y + 15 * dy / innerHeight, bounds.minY - 9, bounds.maxY)
    pApi.start(t.current)
    const k = Math.min(Math.hypot(vx, vy) / 3, 1)
    zApi.start({ z: Z.browse + (Z.drag - Z.browse) * k })
  }, { target: document.body, filterTaps: true })
  return <animated.perspectiveCamera makeDefault fov={50} position-x={p.x} position-y={p.y} position-z={z.z} />
}
```

**B. Cursor follower con etiqueta y anillo de progreso**
```jsx
const [{ xy }, api] = useSpring(() => ({ xy: [0, 0], config: { mass: 1, tension: 500, friction: 50 } }))
useEffect(() => {
  const mm = e => { api.start({ xy: [e.clientX, Math.max(e.clientY, 100)] }); setFlip(innerWidth - e.clientX <= 150) }
  addEventListener('mousemove', mm); return () => removeEventListener('mousemove', mm)
}, [])
// <animated.div style={{position:'fixed',inset:0,zIndex:997,pointerEvents:'none',transform:xy.to((x,y)=>`translate(${x}px,${y}px)`)}}>
```
```css
.pill{position:absolute;background:#000;color:#fff;border-radius:100px;padding:10px 25px;font:700 19.2px "Neue Machina";opacity:0;
  transform:translateX(30px) translateY(-50%)}
.pill.flip{transform:translateX(-100%) translateX(-30px) translateY(-50%)}
.ring .progress{transition:stroke-dashoffset 400ms ease-in-out;transform:rotate(-90deg);transform-origin:center}
```

**C. Ventana de reveal (máscara SVG + screen)**
```html
<div class="curtain"><svg width="100%" height="100%"><rect width="100%" height="100%" fill="#fff"/><rect id="hole" rx="25" fill="#000"/></svg></div>
<style>.curtain{position:fixed;inset:0;z-index:998;mix-blend-mode:screen;pointer-events:none}</style>
<script>
const hole=document.getElementById('hole'),S=Math.max(innerWidth,innerHeight)+40,cx=innerWidth/2,cy=innerHeight/2,t0=performance.now()
;(function f(now){const p=Math.min((now-t0)/2000,1),e=p**5,s=S*e
 hole.setAttribute('width',s);hole.setAttribute('height',s)
 hole.setAttribute('transform',`translate(${cx-s/2} ${cy-s/2}) rotate(${8*(1-e)} ${s/2} ${s/2})`)
 p<1?requestAnimationFrame(f):document.querySelector('.curtain').style.display='none'})(t0)
</script>
```
(Aplica el easing a la geometría; 8°→0° y tamaño comparten la misma curva en esta versión.)

**D. Glitch VHS + entrelazado (fragment shader)**
```glsl
uniform sampler2D tMap; uniform float uTime, uDistort, uInterlace, uOpacity; varying vec2 vUv;
void main(){
  float w = (sin(vUv.y*5.0 + uTime*20.0)*.5+.5)*.15;
  w = floor(w/.033)*.033;
  if (mod(gl_FragCoord.y, uInterlace) > 2.0) discard;      // 50 -> 1
  vec4 c = texture2D(tMap, vec2(vUv.x + w*uDistort, vUv.y));
  gl_FragColor = vec4(c.rgb, c.a*uOpacity);
}
```
Animación: `uDistort 1→0` en 1500 ms easeOutCubic con retraso 1200 ms; `uInterlace 50→1`.

**E. Lente + aurora (postproceso, pmndrs)**
```glsl
// Lente: K1 negativo (pincushion matemático) escalado por strength 0..1 (muelle 40/30)
uniform float strength;
void mainImage(const in vec4 c, const in vec2 uv, out vec4 o){
  vec2 p = (uv-.5)*2.; p *= 1. - .11*strength*dot(p,p);
  o = texture2D(inputBuffer, p*.5+.5);
}
// Aurora aditiva (blendFunction SCREEN, sólo GPUs buenas)
float quintOut(float t){ t-=1.; return 1.+t*t*t*t*t; }
void mainImage(const in vec4 c, const in vec2 uv, out vec4 o){
  float d = pow(distance(uv, vec2(.5)), 3.) * 4.5;
  vec2 q = vec2(uv.x, uv.y/aspect)*1.5;
  vec3 b = vec3(.408,.580,.671) * quintOut(snoise(vec3(q, time*.085)));
  vec3 g = vec3(1.,.682,0.)    * quintOut(snoise(vec3(q, time*.09+2.5)));
  vec3 s = 1.-(1.-g)*(1.-b);
  o = vec4(clamp(s*d,0.,1.)*strength, 1.);
}
```

**F. Ticker a render target (texto barato)**
1. Escena aparte con 3 copias (6 si el texto ≤30 caracteres) de un `Text` (negro, tamaño 72) separadas por `ancho+100`.
2. Cada frame `x += dir*dt*70`; el que sale se recoloca al final.
3. Renderizar esa escena a `WebGLRenderTarget(512,256)` a 30 fps (`if (t - last > 1/30)`), y usar `target.texture` en un plano con el shader D.

**G. Espiral con semilla (layout determinista)**
```js
import Chance from 'chance'
export function layout(videos, mobile) {
  const rng = new Chance('hi ram!'), STEP = 4
  let x = 0, y = 0, dir = [0, STEP], run = 1, done = 0, boxes = []
  const adv = () => { x += dir[0]; y += dir[1]; if (++done === run) { done = 0; dir = [dir[1], -dir[0]]; if (dir[0] === 0) run++ } }
  boxes.push({ id: 'cover', x, y, w: mobile ? 5 : 8, h: 5 })
  for (let i = 0; i < 4; i++) adv()
  videos.forEach(v => { adv(); boxes.push({ id: v.id, x, y, w: 4, h: 4 }); if (rng.bool()) adv() })
  return boxes   // luego: huecos por renglón de 1 u, partir los >4 u, asignar audios
}
```

**H. Hover "señal inestable" + reduced motion**
```css
.logo:hover{animation:flick .05s linear infinite}
@keyframes flick{50%{filter:invert(.4)}}
@media (prefers-reduced-motion:reduce){.logo:hover,.call__btn:hover{animation:none}}
```

**I. Degradación por GPU**
```js
const gl = document.createElement('canvas').getContext('webgl')
const vendor = (gl.getExtension('WEBGL_debug_renderer_info') && gl.getParameter(0x9246) /* UNMASKED_RENDERER */) || ''
const tier = /intel/i.test(vendor) ? (/direct3d|d3d/i.test(vendor) ? 0 : 1) : 2   // 0 sin postproceso, 1 sin aurora, 2 todo
```

---

## 15. Design tokens

```css
:root{
  /* color */
  --paper:#f9f9f9; --paper-fleck:#ebebeb; --white:#ffffff; --ink:#000000;
  --rec:#ad0000; --flicker:#efefef; --hover-cream:rgb(250,235,175);
  --aurora-blue:#6894ab; --aurora-orange:#ffae00;
  /* tipografía */
  --font:"Neue Machina","Space Grotesk",system-ui,sans-serif;
  --w-ultralight:200; --w-light:300; --w-regular:400; --w-bold:700; --w-black:900;
  --fs-hud:19.2px; --fs-hud-sm:12.8px; --fs-caption:25.6px; --fs-caption-sm:12.8px;
  --fs-lede:2.8vh;           /* párrafo de portada (≈25px @900) */
  --fs-ticker:3.1vh;         /* ≈28px @900 */
  --fs-display-cap:11.9vh;   /* cap del título */
  --lh-lede:1.33;
  /* espaciado y forma */
  --hud-edge:30px; --hud-edge-sm:15px;
  --pill-h:33px; --radius-pill:100px; --radius-caption:15px; --radius-icon:200px;
  --icon:45px; --icon-sm:29px; --emoji:31px; --gap-icon:15px; --gap-icon-sm:6px; --gap-emoji:10px;
  --pill-pad:10px 25px; --caption-pad:18px 15px; --caption-w:580px;
  --tile-unit:21vh; --tile-gap:2px; --tile-radius:calc(var(--tile-unit)*.2);
  --ring:110px; --ring-sm:80px; --ring-arc:7px; --ring-arc-sm:5px;
  /* easing (aprox. CSS de las funciones JS del original) */
  --ease-out-quint:cubic-bezier(.22,1,.36,1);
  --ease-in-quint:cubic-bezier(.64,0,.78,0);
  --ease-out-cubic:cubic-bezier(.215,.61,.355,1);
  --ease-in-cubic:cubic-bezier(.55,.055,.675,.19);
  --ease-ring:ease-in-out; --ease-flicker:linear;
  /* duraciones */
  --d-hover-in:.005s; --d-hover-out:.4s;
  --d-flicker-logo:.05s; --d-flicker-call:.1s; --d-rec:4s; --d-spinner:.25s;
  --d-label-in:200ms; --d-label-out:300ms; --d-ring:400ms;
  --d-hud-width:800ms; --d-curtain:2000ms; --d-glitch:1500ms; --d-glitch-delay:1200ms;
  --d-veil:1000ms; --d-camera-delay:600ms;
  /* muelles (react-spring): tension/friction, mass 1 */
  --spring-cam-browse:200/40; --spring-cam-active:100/40; --spring-cam-z:300/120;
  --spring-cam-story-z:40/30; --spring-parallax:400/50; --spring-roll:20/20;
  --spring-cursor:500/50; --spring-lens:40/30;
  /* z-index */
  --z-hud:100; --z-cursor:997; --z-curtain:998; --z-loader:999;
}
@media (max-width:768px){:root{--fs-hud:12.8px;--icon:29px;--ring:80px}}
```

---

## 16. Patrones reutilizables para skills

- `drag-para-explorar` — navegar arrastrando una cámara sobre un plano grande (sin scroll), con muelles y límites; toda la home; `useDrag` en `body` + `useSpring` tension 200 / friction 40.
- `scroll-virtual-webgl` — el "scroll" es movimiento de cámara 3D con inercia de muelle y zoom por velocidad (z 5.5 → 10); equivalente a un scroll virtual, sin Lenis.
- `galeria-webgl-infinita` — mural 2.5D de tarjetas (fotos, video, texto) en espiral con semilla fija y lazy por distancia a la cámara; implementado con planos en R3F.
- `layout-espiral-semilla` — NUEVO: disposición determinista (chance con semilla) de cajas 4×4 en espiral y particiones por renglón; asegura deep links estables.
- `cursor-con-etiqueta` — píldora negra que sigue al puntero (muelle 500/50) y cambia de texto: instrucción → "Nombre — Lugar".
- `cursor-custom` — capa fixed z 997 con anillo de progreso/X y botón de regreso encima del cursor nativo.
- `preloader-logo-reveal` — spinner de arco + círculo rojo con ícono, y ventana negra que gira 8°→0° y crece (2000 ms easeInQuint) con `mix-blend-mode: screen`.
- `reveal-ventana-mask-blend` — NUEVO: SVG blanco + rect negro `rx` con `mix-blend-mode: screen` como máscara animada de página.
- `shader-glitch-entrelazado` — NUEVO: desplazamiento de UV cuantizado + `discard` por `mod(gl_FragCoord.y, N)`; textos y fotos se "descodifican" (distorsión 1→0, entrelazado 50→1).
- `postprocesado-lente` — NUEVO: Brown–Conrady animable (K1 −0.11·strength) que se apaga (1→0) al enfocar una historia; viñeta aditiva de ruido azul/naranja opcional.
- `texto-webgl-ticker` — NUEVO: texto troika duplicado ×3/×6 renderizado a un render target 512×256 a 30 fps y mostrado en un plano; corre a 70 u/s.
- `foto-negativo-revela` — NUEVO: miniaturas que entran como negativo gris y se revelan en 1.5–3.5 s aleatorios, con velo blanco y pulso crema al hover (scale .93 → .85).
- `hover-parpadeo-senal` — NUEVO: hover instantáneo (.005 s) con salida lenta (.4 s) y parpadeos de 50–100 ms (`invert` 0→40 %, `#fff↔#efefef`).
- `hud-esquinas` — NUEVO: HUD fixed `pointer-events:none` con hijos `auto`, piezas a 30 px de las 4 esquinas y entrada por `width` 0 → contenido con `overflow:hidden`.
- `navegacion-por-emoción` — NUEVO: 6 emojis de línea que viajan a una historia aleatoria del mood elegido; ver `lista-indice-proyectos` como alternativa.
- `reproductor-audio-webaudio` — NUEVO: `AnalyserNode` → 6 trazos de 128 puntos + círculo rojo que pulsa; fallback procedural en móvil/Safari.
- `video-textura-captions` — NUEVO: `VideoTexture` en plano + `<track>` leído por JS y pintado en caja negra DOM (radio 15, 25.6 px).
- `deep-link-spa-camara` — NUEVO: `/:id?` con `history.push` y cámara que vuela a la tarjeta, sin transición de página.
- `degradacion-por-gpu` — NUEVO: `we()` 0/1/2 por renderer string: sin postproceso, sin viñeta/dither, DPR y texturas reducidos.
- `cursor-blend-difference` — **no aplica** (no se usa); se documenta para evitar falsos positivos.
- `scrollytelling-editorial` — la historia se cuenta sin scroll: estados de cámara + copy mínimo; útil como alternativa cuando el scroll no es el eje.
- `banner-cookies-custom` — **no aplica** (sin banner).

---

## 17. Evidencia, verificación e incertidumbres

> **Evidencia cruda no incluida en el repo.** Los archivos citados en este análisis (`hero.json`, `motion.json`, `fluid-type.json`, `css-analysis.json`, `network.json`, `all.css`, `extra/*`, `shaders-*.glsl`, bundles de JS, etc.) provienen de la captura original y **no se distribuyen**. Solo se incluyen las capturas de pantalla en `referencias/capturas/sbs-storyline/`: `shots/`, las hojas `sheet-*.jpg` y los sondeos/imágenes citados en `probes/` y `extra/` (misma ruta relativa que en el texto; un nombre sin directorio se busca en esas carpetas). Cualquier otra ruta es solo trazabilidad y no se puede abrir.

### 17.1 Qué verifiqué y cómo (36 comprobaciones contra evidencia cruda)
| # | Afirmación | Fuente de contraste | Resultado |
|---|---|---|---|
| 1 | No hay scroll; `html/body/#root` fixed | all.css, scroll.json | OK |
| 2 | Capas z 999/998/997/100, `screen` | hero.json → special.fixed/blend | OK |
| 3 | Spinner `20px 350px`, 0.25 s linear | all.css `.hvJMgY` | OK |
| 4 | Ventana: 2000 ms, `Z` = easeInQuint, 8°→0° | código `dt` + cuerpo de `Z` | OK |
| 5 | Muelles 200/40, 100/40, 400/50, 10/10, 300/120, 20/20, 40/30, 500/50, 90/25, 150/25 | grep `tension:` + contexto | OK (usos reasignados, ver 17.2) |
| 6 | Zoom por velocidad 5.5→10, móvil 6.1→2.5; z inicial −24 | código `ce` | OK |
| 7 | Ganancia ±15 y límites 9/9/9/0; D = delta ÷ tamaño del body | código | OK (resuelve duda de B) |
| 8 | Umbrales de Return `{−4, 4, 3, 3}` | código | OK (signo superior sin interpretar) |
| 9 | `showUI` a `√(x²+y²)>2` | código | OK |
| 10 | Mapeo de emojis a moods | código (onClick) | OK |
| 11 | Ticker ×3/×6 (>30 car.), 70 u/s, RT 512×256 / 256×128, 30 fps, fuente 72/36 | código líneas 1838–2019 | OK |
| 12 | Semilla `"hi ram!"`, paso 4, portada 8×5 / 5×5, shuffle de videos | código líneas 2478–2587 | OK |
| 13 | Plano del título 6.22×1 vs textura 2048×256 | código + `file` | OK (compresión 78 % confirmada) |
| 14 | Fuentes cargadas: Regular y Bold en `loaded`, resto `unloaded` | hero.json → fonts | OK |
| 15 | 7 `@font-face`, `font-display: swap` | css-analysis.fontFaces | OK |
| 16 | Media queries ×12 / ×1 / ×1 | css-analysis.mediaQueries | OK |
| 17 | Sin cubic-bezier, sólo `linear` ×3 y `ease-in-out` ×1 | css-analysis | OK |
| 18 | Transiciones `.4s`, `.005s`, `400ms ease-in-out` | css-analysis.transitions | OK |
| 19 | Keyframes `dsveqr`, `liehzP`, `gpPgRc` | css-analysis.keyframes | OK / **corregido** el conteo de destellos |
| 20 | Sin reduced-motion | css-analysis + grep 14 bundles | OK |
| 21 | Sin GSAP/Lenis/Locomotive/howler | grep chunks 2, 3 y 4 = 0 | OK |
| 22 | React 16.13.1, r3f 4.2.17, three r116 | grep versiones | OK |
| 23 | 57 video / 53 audio, moods, calidad, subtítulos | extra/content.json (script) | OK |
| 24 | Perf: DCL 1,027, load 2,734, 44 recursos, 1,895 KB | network.json | OK |
| 25 | Chunks: 569,804 B y 32,130 B | network.json → scripts | OK |
| 26 | Fuentes en red (Regular/Bold woff2, Light woff) | network.json → fonts | OK |
| 27 | Errores de consola: 2× viewBox inválido | console.json | OK |
| 28 | Cursor: clamp Y ≥100, flip ≤150 px, 300 ms, ≥15 eventos | código líneas 860–880 | OK |
| 29 | Captions 25.6 px / radio 15 / 580 px | result.json + styled-components | OK |
| 30 | Logo 180/115 px, íconos 45/29, emojis 31, recorder 33 px, REC 13 px | all.css | OK |
| 31 | Aislamiento de falsos positivos (Barba, Highway, Lottie) | dataset chance.js en chunk 2 | OK |
| 32 | `/thefeed` = 404 de SBS | inner-pages.json, sheet-inner1.jpg | OK |
| 33 | Fórmula y signo del lente; shader de viñeta | EffectMaterial en chunk 3 | OK (matiz pincushion) |
| 34 | Gating `we()`, `Ie=2`, `je=0` | código líneas 591–593, 970–1004 | OK |
| 35 | GPU de captura = Intel Mesa | summary.json → webgl.renderer | OK |
| 36 | Intro: qué easing usa cada animación | código líneas 1022, 1448–1500 | **corregido** |

### 17.2 Correcciones hechas a los borradores
1. **Easing del glitch de la intro:** B decía easeOutQuint; el código usa `K` = **easeOutCubic** (1500 ms, delay 1200). El entrelazado declara su easing en una clave no estándar (`ease:{easing:J}`) que probablemente react-spring ignora.
2. **Entrada de tickers:** B la daba como "spring por defecto"; es **2000 ms easeOutQuint** (opacidad 500 ms), retraso 500–1000 ms.
3. **Lente de cámara:** A y B la llamaban "barrel"; el K1 es **negativo**, que por el comentario del propio código es *pincushion*. Se documenta como "lente" y se conserva el nombre original de la clase.
4. **Viñeta "invisible":** A (duda 8) no la veía; la causa es que la GPU de captura es Intel (`we()=1`) y la viñeta y el dither sólo se montan con `we()>=2`. Además es aditiva (*screen*), no oscurece.
5. **Cámara de la intro (duda de B):** z −24 → 5.5 es coherente porque el papel es FrontSide: la cámara cruza el plano desde atrás y emerge en primer plano. Marcado *probable*.
6. **Punto REC:** A decía "3 destellos y fijo los otros 3"; los keyframes dan **4 destellos en ≈1 s** (cero en 0/8/16/24 %) y luego fijo. Se corrigió también la receta.
7. **Texto de CTA "palabra por palabra":** A y B afirmaban escalonado; el código usa un solo `delay:600` para todas las palabras ⇒ aparecen a la vez (lo "gris" en drag-07 es un fundido en curso).
8. **Atribución de muelles:** A mezclaba 40/30 y 300/120 como "vuelo y regreso" de la cámara en xy; son los muelles de **z** (40/30 hacia historia, 300/120 de regreso) y del lente (40/30). El xy usa 200/40 (browsing) y 100/40 (active).
9. **FOV:** B decía "fov 75 por defecto de r3f"; la cámara es la propia `perspectiveCamera` sin `fov` ⇒ **50** (los ≈182–188 px/u medidos encajan con 50 y no con 75). Probable.
10. **Teclado/Escape:** B lo dejó "no verificado"; el chunk de la app no contiene manejadores de teclado: sólo el anillo X cierra.
11. **Normalización del drag (`D`):** resuelta (delta ÷ `body.clientWidth/Height`); el parallax usa la misma función remapeada a [−1, 1] ×0.5.
12. **`@use-gesture`:** B decía "probable por firma"; la opción `domTarget` pertenece a **react-use-gesture** (paquete previo), no a `@use-gesture/react` (usa `target`). Receta modernizada.
13. **Uso de `moveLeft`:** A lo marcaba "probable"; confirmado en código (`innerWidth − clientX ≤ 150`).
14. **Falsos positivos:** se añadió la lista completa (Barba, Highway, Lottie, Taxi, DRACOLoader, CubeTexture, `@react-three/fiber`).
15. **Sobre `we()`:** B solo dijo "0/1/2"; se añadieron sus consecuencias exactas (qué se apaga en cada nivel).

### 17.3 Lo que queda dudoso
1. **Autoría** del microsite.
2. **Peso del título PNG** (Ultrabold vs. Black).
3. **Qué borde dispara "Return"** (signo de `top:−4`).
4. **Posición visual real de los captions** (sin bbox en headless).
5. **Oblicuidad ondulante del texto** atribuida a lente + roll + parallax; no aislada.
6. **Viñeta y dither** nunca vistos en captura (GPU Intel); intensidad real **no verificada**.
7. **Móvil con historia activa** (anillo 80 px, captions) sólo por código.
8. **Tamaño exacto del mundo** (≈40×40 u) y sentido real de la cámara de la intro.
9. **Uso visible de `three-meshline`**, de la clase de ondas falsas y de un muelle 25/15 sin atribuir.
10. **Tiempos absolutos de la intro** (±300 ms, dependen de red).
11. **Licencia vigente de Neue Machina** (Pangram Pangram).
12. **Sitemap:** no se descargó el sitemap general; no se sabe si lista `/storyline`.

### 17.4 Fallos de captura
`errors.json` vacío; `console.json` con 2 errores de `viewBox` inválido del propio sitio. No hubo banner de cookies. Los 3 pasos de scroll son idénticos por diseño. El video de n-video-later2.jpg estaba en fundido a negro; el autoplay con sonido queda bloqueado en headless (se ve el botón play). Los sondeos reutilizados (intro-burst, mov-*) provienen de pasadas previas; en esta pasada no se lanzaron sondeos nuevos.
