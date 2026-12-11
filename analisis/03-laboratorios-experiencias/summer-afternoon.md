# Summer Afternoon (Vicente Lucendo) — Análisis de diseño "del esqueleto a la piel"

> **URL:** https://summer-afternoon.vlucendo.com/ · **Fecha de captura:** 2026-12-10 · **Categoría:** experiencia-inmersiva (secundaria: laboratorio-experimental) · **Páginas analizadas:** 1 (la home; es una app de pantalla única sin rutas internas) + estados de UI (Info, toast de secreto) sondeados · **Método:** Chrome 157 headless con GPU real, desktop 1440×900 y móvil Pixel 7 (viewport útil real de las capturas **412×839**; la tarea indicaba 412×915, la diferencia son las barras del navegador), 28 pasos de rueda en desktop y 14 gestos táctiles en móvil, 7 sondeos interactivos (`probes/{intro,walk,ui,mouse,explore,desktop-ui,mobile-ui}`), lectura de los bundles (`assets/js/*`), `all.css`, `shaders-runtime.glsl` y 4 descargas públicas del mismo dominio (`extra/`).
>
> Convención de confianza: **[C]** confirmado (medido o leído en CSS/JS/shader) · **[P]** probable (inferencia fuerte) · **[NV]** no verificado.
> Las rutas de evidencia son relativas a `captures/summer-afternoon/` (evidencia cruda no distribuida; solo capturas en `referencias/capturas/summer-afternoon/`).

**Advertencia de lectura para quien construya skills a partir de esto:** Summer Afternoon **no es un sitio de secciones ni de scroll**. Es un *diorama WebGL explorable en tercera persona* con una capa de UI mínima en Svelte. Lo que en otros sitios es "sección" aquí es un **estado o capa**: preloader → revelado de la intro → exploración con HUD → toast de secreto → panel Info / Congrats. No hay scroll (`html, body { overflow:hidden; touch-action:none }`; `scrollY = 0` en los 28 pasos desktop y 14 móviles, `scroll.json`), no hay cursor custom, no hay páginas interiores y no hay footer. Por eso las secciones 8.2 (scroll), 8.5 (cursor), 8.6 (transiciones de página) y 11 (páginas interiores) documentan lo que *sustituye* a esas piezas.

---

## 0. Ficha rápida

| Campo | Valor |
|---|---|
| **Qué es** | Mini-juego/experimento WebGL de exploración: un niño con sombrero de paja, visto por la espalda, en la carretera de un pueblo costero en una tarde de verano. Hay **5 secretos** escondidos (contador "0/5"), sonido ambiental por zonas y multijugador ambiental (otros niños, por WebSocket). Una sola URL, sin rutas [C] |
| **A quién va dirigido** | Comunidad creative-dev/WebGL, jurados de premios, estudios y clientes que contratan al autor; el tono de juguete lo hace disfrutable para público general. Es pieza de práctica/portafolio: sin venta, sin formulario, el único CTA es el enlace al portafolio del autor en el panel Info [C/P] |
| **Autor / estudio** | **Vicente Lucendo** (`vlucendo.com`). El panel Info agradece a dos personas por sus consejos [C] |
| **Categoría** | `experiencia-inmersiva` (secundaria: `laboratorio-experimental`) |
| **Firma visual** | Ilustración 3D cálida tipo *cozy game*: low-poly facetado con sombreado toon por rampas pintadas + LUT 3D, UI de "papel recortado" (fichas inclinadas 10° con sombra dura beige) sobre un lavado crema `#FFF9EE` |
| **Stack** | Vite (code-splitting) · Svelte 3 (UI) · three.js **r148** (framework propio encima) · GSAP **3.11.3** + CSSPlugin + CustomEase (reloj maestro del render) · postprocessing (pmndrs) v6.29.2 (solo EffectComposer + SMAA) · 43 `ShaderMaterial` propios · Draco + KTX2/Basis en workers · three-mesh-bvh · WebAudio vía three · WebSocket + protobuf (Cloud Run) · Cloudflare (hosting probable Pages + Web Analytics). Sin Lenis/ScrollTrigger/Swup/jQuery (falsos positivos) |
| **Tipografías** | **Stylish Regular 400** (AsiaSoft, SIL OFL 1.1; fuente coreana de Google Fonts; woff2 de 957 KB sin subset). Única familia y único peso |
| **Paleta (HEX)** | Papel `#FFFDF8` · lavado `#FFF9EE` · loader `#BDBCB8` · ficha `#F9EFDC` · tinta ficha `#716C66` · hoja Info `#F9F2E4` / sombra de hoja `#BAB3A5` · hoja toast `#FFF6E3` / sombra `#B5A997` · título `#8D8981` · texto `#989389` · foco `#5D5A57`. Escena (pantalla): cielo `#54A4E1`→`#CAE4EF`, nube `#FFE4B5`, asfalto `#ADB5B6`, verdes `#75A58C`/`#3C876C`, techo coral `#EA927A` |
| **Firma de movimiento** | Intro cinematográfica: preloader crema → **revelado por máscara de luminancia en espiral** (4 s lineal, umbral casi duro) + dolly de cámara de 6 s con `inOut3` = cubic-bezier(.6,0,0,1); UI que "entra como papel" (escala 0→1 con giro −40°→1°, 2 s `inOut3`, escalonado .20/.35/.95/1.50 s); botones que se hunden en su sombra dura (.15 s power2.out) |
| **Páginas analizadas** | Home (único documento). Estados: preloader, intro, exploración, panel Info (sondeo), toast de secreto (emulado), Congrats y fallback (solo código) |
| **Complejidad de réplica** | **5/5.** El DOM es trivial (3 botones + 3 paneles), pero el valor está en el motor 3D: shading toon con 43 shaders, rampas + LUT, controlador de personaje con colisión BVH, cámara perezosa, sombras CSM estáticas+dinámicas, instancing por parches, pájaros GPGPU, audio por zonas, multijugador, y 8 MB de assets Draco/KTX2 hechos a medida (arte 3D propio). Sin el arte, se puede replicar el *lenguaje* (UI de papel + intro por máscara + cámara) en 2–3 días; el mundo completo, semanas |

---

## 1. Concepto, dirección de arte y voz

### 1.1 Concepto
- Un **mundo 3D explorable** que se recorre caminando, no scrolleando. El niño está de espaldas, centrado, en una carretera que sube una colina; casas de dos pisos, postes con cables, palmeras, pasto, banquetas de arena, cielo con cúmulos y pájaros (`shots/desktop-hero.jpg`) [C].
- **Mini-objetivo:** 5 secretos repartidos en direcciones opuestas y lejos del spawn (56–110 u), para forzar a recorrer el mapa. Es el único "progreso" y vive en el contador "0/5" [C].
- **Multijugador ambiental:** `MicroRealmConnection` (WebSocket, servidor en Google Cloud Run, `roomPrefix:"summer"`); otros visitantes aparecen como otros niños con su propio color de ropa y tono de piel (hasta 128 instancias). En ninguna captura apareció otro jugador **[NV visual]**.
- Por los assets, el mundo continúa fuera del spawn: playa con sombrillas y castillos de arena, mar con reflejo, bodegas, máquinas, letrero, OVNI, alien, gatos, perezoso, "gossip". Las capturas solo muestran la calle inicial y sus alrededores (sondeo `probes/explore`) [C en assets / NV visual fuera del spawn].
- **El mundo ES la interfaz:** en exploración la UI DOM ocupa ~0.6 % del área (nav de ~37×212 px en 1440×900).

### 1.2 Dirección de arte
- **Ilustración, no realismo.** Cada material se pinta con un *gradient map* (una fila de `ramps.png` de 256×256 por material, 100 filas) y todo el frame pasa por una **LUT 3D** (`lut.CUBE_1.LUT.ktx2`, 575 KB, interpolación tetraédrica). El resultado: geometría simple que se lee como pintura gouache [C].
- **Sombras de borde limpio** (`smoothstep(.1,.9,s)` sobre el shadow map) en gris frío, nunca negro; sombras de nubes que cruzan el pueblo; perspectiva atmosférica por niebla **en HSV** (baja saturación y valor con la distancia, sin color de niebla) [C].
- **Luz cálida de tarde:** nubes con cara iluminada durazno `#FFE4B5` y sombra azul `#A3CBE7`; acentos coral/durazno/crema <10 % del frame pero son los que dan "la tarde" [C].
- **UI "papel recortado":** fichas y tarjetas con una segunda hoja más oscura desfasada y girada 0.5–1° detrás; sombra dura sin blur en beige (neo-brutalismo suavizado). El icono va contra-rotado para quedar derecho, y la muestra de color queda 6° chueca a propósito [C].
- Referencias (interpretación, **[P]**): *A Short Hike*, *Alba*, *Animal Crossing* (UI crema redondeada), *Boku no Natsuyasumi* (niño + verano + pueblo; el copy de Congrats lo dice: inspirado en días de verano tranquilos). Autoría de las referencias culturales de los secretos (X-Files, Matrix, Zelda) es interpretación.
- Datación **[P]**: three r148 + GSAP 3.11.3 + máscara de intro con EXIF de Substance Designer del 2023-01-07 → principios de 2023.

### 1.3 Personalidad y voz
- **Calma, nostalgia, contemplación;** humor discreto y nerd. Primera persona, humilde, sin CTAs imperativos. Solo inglés (`lang="en"`).
- **Copy real (citas ≤15 palabras):** meta description "A WebGL experiment by Vicente Lucendo." · título "Summer Afternoon" · contador "0/5" · firma "– Vicente" · Congrats "You found all 5 secrets!" · fallback sin WebGL2: aviso informal con emoji 😰 para actualizar el navegador.
- **Panel Info (paráfrasis):** experimento hecho para practicar arte 3D procedural; hay 5 secretos escondidos; ojalá los encuentres; gracias a Ana y Michael por sus consejos; firma enlazada a vlucendo.com.
- **Mensajes de secreto (paráfrasis, 12–18 palabras, una frase observacional con remate irónico):** un objeto metálico enorme que "quieres creer" que es un vehículo (OVNI, activación 10 u) · un hombre muy pálido que seguramente pasa demasiado tiempo en la computadora (3 u) · dos gatos blancos que sin estar juntos parecerían el mismo (2 u) · un perezoso cuya sonrisa permanente da escalofríos, "¿qué hace ahí?" (3 u) · objetos que parecen sacados de un videojuego (2 u). Textos de `new secret({... text})` en `assets/js/3_assets_App3D-baa90e0a.js` [C].
- **Congrats (paráfrasis):** un aparte entre paréntesis ("ojalá no te haya tomado mucho"), cero premio, solo agradecimiento + ☀️.

### 1.4 Qué lo hace memorable (para la skill)
1. El mundo es la interfaz: cero menú, cero scroll.
2. Entrada silenciosa: preloader casi invisible y revelado "de pintura" desde el centro.
3. Cohesión de color total (rampas + LUT).
4. Un objetivo mínimo que convierte contemplación en exploración.
5. Microinteracciones físicas (inclinación, presión, sonido de clic) y audio ambiental por zonas.
6. Personalización de un clic (color de ropa/tono de piel aleatorio).

---

## 2. Arquitectura de información y navegación

### 2.1 Tipo de sitio
- **App WebGL de pantalla única (SPA sin rutas).** `links.json = []`, `inner-pages.json = []`, `motion.json → transition: null`, `sitemap.xml` sin contenido (`extra/sitemap.xml`) [C].
- El HTML del servidor trae `<body></body>` vacío + `<script type="module" src="./assets/index-a62100c2.js">`. `index` (14 KB) crea `#app`, monta el Loader Svelte e importa dinámicamente `App3D-baa90e0a.js` (1,502,870 B; ≈473 KB br/gzip según B) [C].
- El `<canvas>` vive **dentro de un Shadow DOM cerrado** (`div#webgl` → `attachShadow({mode:"closed"})`), por eso `hero.json → canvases: []` y `dom.html` no tiene `<canvas>`. No se le pueden despachar eventos sintéticos desde fuera (limitó los sondeos táctiles) [C].

### 2.2 Árbol de capas (orden DOM = orden de apilado; no hay `z-index` declarado)
```
body (#FFFDF8)
└─ div#app  (absolute 100%×100%, overflow hidden)
   ├─ div#loader ..... solo durante la carga; se destruye después
   ├─ div#webgl ...... canvas WebGL2 en shadow DOM cerrado (escena + joystick táctil dibujado en WebGL)
   ├─ div#modal ...... toast de "secreto encontrado" (display:none → .visible; pointer-events:none)
   ├─ div#info ....... panel About/Congrats (display:none → .visible) + .close-hit a pantalla completa
   └─ nav ............ HUD: 3 fichas + contador "0/5"
```
(`dom.html`, `outline-full.txt`) [C]

### 2.3 Navegación
- **Principal:** no hay menú. El HUD tiene 3 acciones: sonido on/off, color aleatorio del personaje, Info. Debajo, el contador de secretos.
- **Secundaria:** un único enlace externo "Vicente" → `https://vlucendo.com` (`target="_blank" rel="noreferrer"`) en el panel Info.
- **Teclado:** `Escape` cierra Info; en los botones, **Enter / NumpadEnter** equivalen a press (keydown) y click (keyup); **cualquier otra tecla excepto Tab hace `blur()`** del botón para devolverle WASD/Space al juego (componente `Interactive`, `instance$5`) [C].
- **Footer:** no existe; los créditos viven en el panel Info bajo demanda.

### 2.4 Mapa de estados (equivale al sitemap)
```
[Loader] ─fuente + escena listas─▶ [Intro: máscara en espiral + dolly]
   └─(sin WebGL2)─▶ [Unsupported]
[Intro] ─▶ [Exploración + HUD] ◀─ Esc / ✕ / clic fuera ─ [Info "about"]
              │  └── botón "i" ──────────────────────────▶ [Info "about"]
              └─ acercarse a un secreto ─▶ [Toast] (contador +1 al terminar de entrar; cierre solo a los 10 s)
                                           └─ al cerrarse el toast con 5/5 ─▶ [Info "congrats"]
```

### 2.5 Mapa espacial del mundo (coordenadas del código, x/z)
| Punto | Posición | Dist. al spawn | Radio de activación |
|---|---|---|---|
| Spawn del niño | (12.2, −58), radio aleatorio 4 | — | — |
| Gatos (`cats`) | (27.5, −4.1) | ~56 | 2 |
| Gossip (`gossip`) | (−55.9, −47.3) | ~69 | 2 |
| Perezoso (`sloth`) | (−8.4, 46.2) | ~106 | 3 |
| OVNI (`ufo`) | (−56.9, 22.7) | ~106 | 10 |
| Alien (`alien`) | (60.1, 40.6) | ~110 | 3 |

Lección de diseño: secretos en direcciones opuestas y lejos del spawn; el objeto grande se activa de más lejos (10 u), los pequeños de 2–3 u [C en código; distancias calculadas].

### 2.6 Jerarquía de contenidos
1. Mundo 3D → 2. Personaje (centro de composición) → 3. HUD (esquina sup. der.) → 4. Toast (abajo al centro, temporal) → 5. Panel Info (modal centrado, bajo demanda).

---

## 3. Recorrido de la home, sección por sección

> Cada "sección" es un estado en orden de aparición. Los tiempos de intro son aproximados (±300 ms; dependen de red/GPU).

### 3.1 Preloader (`#loader`)
- **Captura de referencia:** `shots/desktop-intro-00400ms.jpg` … `-04200ms.jpg`, `sheet-intro.jpg`, `shots/mobile-intro-01000ms.jpg`, `-03000ms.jpg`.
- **Propósito:** esperar fuente + escena (~8 MB, ~3.8 s de `load`, hasta ~9.5 s de parseo/compilación en el hilo principal) sin ruido visual.
- **Contenido:** `h1` "Summer<br/>Afternoon" (2 líneas) + spinner SVG circular. Sin porcentaje ni barra. Es el único `h1` visible del sitio y se destruye al terminar [C].
- **Layout:** `div#loader` absoluto 100%, `display:flex; flex-direction:column; justify-content/align-items:center`. Título con `margin: 0 0 20px`; spinner 54×54 con 20 px de margin-bottom, así que el bloque queda ópticamente un poco arriba del centro. A 1440×900 los glifos van de y≈376 a 448 y el spinner de ≈474 a 526 [C].
- **Tipografía:** Stylish 50 px, `line-height .8em` (40 px, líneas casi tocándose), `font-weight normal`, centrado, `#BDBCB8`. Mientras la fuente no carga se aplica `.fallback`: 42 px / `.95em` (`document.fonts.load("1em Stylish")` lo quita → salto de tamaño visible) [C].
- **Color:** fondo `#FFFDF8`; título y trazo `#BDBCB8` (contraste 1.87:1, intencionalmente apagado).
- **Medios:** ninguno.
- **Animación:** spinner con dos keyframes (nombres originales con typo `loaedrrotator` / `loaderdash`): rotación 0→270° `linear infinite` y `stroke-dashoffset` 187 → 46.75 (50 %, `rotate(135deg)`) → 187 (`rotate(450deg)`) `ease-in-out infinite`, ambas `--spin-duration: 2.5s`; `stroke-width 7`, `linecap round`, `r=29` en `viewBox 66` (patrón Material). Salida: transición `fade` de Svelte sobre `h1` y spinner **a la vez**, 750 ms `cubicInOut`, luego `setTimeout 250 ms` → evento `hidden` → destrucción [C] (`assets/js/0_assets_index-a62100c2.js`, `motion.json → capIntro`).

### 3.2 Intro: revelado de la escena
- **Captura de referencia:** `shots/desktop-intro-06000ms.jpg` (crema vacío), `-08500ms.jpg` (mancha ~70 px con el niño diminuto), `-11500ms.jpg` (mancha ~250 px en remolino), `shots/mobile-intro-06000ms.jpg`, `extra/transition-intro.jpg`, `probes/intro/intro-07…16.jpg`.
- **Propósito:** pasar del papel en blanco al mundo como si la escena se "pintara" desde el centro.
- **Visual:** sobre `#FFFDF8` aparece una **mancha orgánica de bordes duros** que crece desde el centro siguiendo los brazos de una espiral; dentro se ve la escena (niño centrado, asfalto gris). En móvil, al usar el lado mayor, aparecen además arcos sueltos de la espiral a derecha/abajo (`sheet-mobile.jpg`) [C].
- **Layout:** máscara cuadrada centrada, escalada al lado mayor del viewport (`uv = (vUv−.5)·res/max(res)+.5`) y **zoom-in 1×→2×** (`scaleUV(uv, 1+uTransition)`).
- **Medios:** textura `assets/images/transition-intro.jpg` (2048×2048, 1 canal, EXIF Substance Designer): espiral de humo en grises, blanca al centro, negra en las esquinas.
- **Animación (nominal, del código):** `uTransition` 0→1 en **4 s `ease:"none"`**; dolly de cámara `followSphericalZoom` 12→0 en **6 s `inOut3`**; controles y audio permitidos a **+1.5 s**; Adaptive DPR mide desde **+2 s**; nav entra a **+2.5 s** (1.5 s power2.out); parallax+shake (`touchAmount` 0→1) de **+4 a +8 s**. Duración total observada ≈12 s (captura) a ≈21 s (sondeo `probes/intro`, con tirones de compilación; GSAP `lagSmoothing` por defecto estira los tweens). Detalle en 8.1.

### 3.3 Escena principal (el "hero" permanente)
- **Captura de referencia:** `shots/desktop-hero.jpg`, `shots/desktop1920-top.jpg`, `sheet-scroll-a.jpg`/`-b.jpg` (28 pasos casi idénticos: no hay scroll), `probes/desktop-ui/p1-hero.jpg`, `shots/mobile-hero.jpg`.
- **Propósito:** es todo el contenido: mundo + personaje + invitación implícita a moverse.
- **Composición (1440×900):** niño centrado en x≈720, de y≈393 (sombrero) a ≈625 (pies): ~26 % del alto en `desktop-hero.jpg`, ~34 % en otras capturas (spawn y cámara aleatorios + dolly aún asentándose). Horizonte (cresta de la carretera) en y≈258 (~29 %). Encuadre en "V": carretera ~55 % del frame, casas a ambos lados, postes con cables enmarcando los bordes. Cámara a (0,1,−5.75) del niño, mira a (0,1.1,0.5), FOV 45° vertical, near 1, far 175 [C].
- **Color dominante (cuantización a 12 colores):** asfalto 55 %, cielos 15 %, verdes 13 %, malva 5 %, crema 4 %, durazno 4 %, ocre 2 %.
- **Medios:** canvas WebGL2 (contexto real: `alpha:true` premultiplicado, `antialias:false`, `depth:false`, `stencil:false`, `powerPreference:"high-performance"`; el `antialias:true` de `summary.json → webgl` es el contexto de prueba de capacidades) con SMAA; DPR ≤1.5 adaptativo (mín. multiplicador .7).
- **Interacción:** todo el canvas: teclado (WASD/flechas + Space), mouse (parallax sin presionar; *steering* presionando; clic derecho corto = salto), touch (joystick flotante + tap = salto), gamepad. Menú contextual desactivado en el canvas. La rueda **no hace nada** (`enableZoom/enableRotate/enablePan=false`; `probes/mouse/m-wheel.jpg` idéntico a `m-center.jpg`) [C].
- **Animación visible:** parvadas de pájaros (`desktop-scroll-06.jpg`, `mobile-scroll-05.jpg`), nubes con flowmap, viento intermitente en árboles/palmeras/cables, pasto que se aparta, idle/carrera/salto/"aburrido" (tras 60 s quieto), shake de cámara, sombras de nubes sobre el terreno.

### 3.4 HUD (nav + contador)
- **Captura de referencia:** `shots/desktop-hero.jpg` (esquina sup. der.), `probes/desktop-ui/p1-hover-info.jpg`, `shots/mobile-hero.jpg`, `mobile-scroll-01.jpg` (sonido ya activo).
- **Propósito:** controles mínimos y progreso del juego.
- **Contenido:** ficha 1 sonido (bocina tachada → bocina con 1 onda), ficha 2 muestra del color de ropa, ficha 3 "i"; debajo "0/5".
- **Layout:** `nav` absoluto en `top:35px; right:35px` (≤1200 px: 20/20), `display:flex; flex-direction:column; align-items:center`. Fichas de 32×32 con `margin-bottom:16px` (≤1200: 12) → paso vertical 48 px (44 móvil). Contador en `top:100%`, centrado (`left:50%; translate(-50%)`). Rects medidos: nav (1373, 35, 32×144), contador (1369, 179, 39×33) en desktop; nav (360, 20, 32×132) y contador 27 px en móvil [C].
- **Tipografía:** contador Stylish 33 px / 1em / −0.05em (27 px ≤1200), `#F9EFDC` con `text-shadow: 2px 2px 0 #716C66`.
- **Color:** fichas `#F9EFDC`, iconos y sombra `#716C66`.
- **Animación:** entra con `translate(80px)→0`, `display:none→flex`, 1.5 s power2.out, delay 2.5 s tras el loader (muestras reales 77.47→59.23 px en `motion.json → capIntro`); sale a `x:80` en .75 s `inOut1` y vuelve con delay .5 s. Hover y press: ver 8.4.

### 3.5 Toast "secreto encontrado" (`#modal`)
- **Captura de referencia:** `probes/desktop-ui/p1-modal-emulated.jpg`, `probes/mobile-ui/m-modal-emulated.jpg`. **Ojo:** estados finales *emulados* (se aplicaron al DOM los valores finales de CSS y un texto real); llegar a un secreto caminando no era automatizable [C en medidas / P en apariencia dinámica].
- **Propósito:** recompensa breve sin interrumpir el juego (`pointer-events:none` salvo el botón cerrar).
- **Contenido:** un párrafo + botón ✕. Se cierra solo a los 10 s (el temporizador arranca al terminar la entrada, ~2.25 s después de abrir) [C].
- **Layout desktop:** `#modal` en `bottom:15px`, 100 % de ancho, flex centrado; `.cnt` con `margin:30px` y `padding:33px 90px 33px 40px`; `article` `max-width:600px` → tarjeta 730×126 con borde inferior a 45 px del fondo. Cerrar en top 22 / right 22. **≤1200 px:** `bottom:0`, `padding:28px 65px 28px 30px`, texto 23 px, cerrar 15/15; a 412 px la tarjeta mide ~352×125 con 3 líneas de ~257 px [C].
- **Color:** hoja `#FFF6E3`, hoja trasera `#B5A997` (desfase 8 px, giro 0.5°), texto `#989389`; cerrar `#FAF2E2` con sombra `#989389`.
- **Animación:** hoja trasera `scale 0, rot −40°, x/y 8 → scale 1, rot .5°` (2 s `inOut3`, delay .2); hoja clara `scale 0→1` (delay .35); cerrar (delay .95); texto fade .75 s (delay 1.5); contador +1 al terminar el fade; salida `opacity→.001` en .5 s. Nunca hay dos toasts a la vez [C].

### 3.6 Panel Info ("about")
- **Captura de referencia:** `probes/desktop-ui/p1-info-final.jpg` (visto), `p1-info-open-00…09.jpg`, `p1-info-close-00…05.jpg`, `p1-info-linkhover.jpg`, `probes/mobile-ui/m-info-final.jpg` (visto).
- **Propósito:** créditos, contexto y la regla del juego.
- **Contenido:** `h1` "Summer Afternoon", párrafo del experimento (5 secretos), agradecimientos, firma "– Vicente" con enlace.
- **Layout desktop:** capa 100 % (`#info`, flex column centrado); tarjeta `.cnt` de **720×432** (5:3) centrada en (360, 234), `padding:50px 60px`, `margin:30px`, columna de texto `max-width:600px` (~45–50 car./línea a 30 px); cerrar en top/right 30; `.close-hit` a 100 % cierra al clic fuera. **≤1200 px:** `padding:64px 26px 40px`, `margin:20px`; a 412 px la tarjeta mide ~372×418 con columna de ~320 px; cerrar 24/24 [C].
- **Tipografía:** h1 45 px (32 móvil), párrafos 30 px (25), `line-height:1em`, `letter-spacing:-0.03em`, separación `1.3em` (58.5 px tras h1, 39 px entre párrafos en desktop). El último `p` sin margen.
- **Color:** la escena se lava hacia `#FFF9EE` al 90 % en el shader final (`uOverlayTransition*0.9`); fondo medido ≈`#F4F3ED`–`#F6F2E7` con la escena como "fantasma" al 10 %. Hoja `#F9F2E4` ≈ fondo lavado (≈1.0–1.06:1): lo que dibuja la tarjeta es la hoja trasera `#BAB3A5` (desfase 10 px, giro 1°), por eso el borde oscuro se ve más grueso a la derecha/abajo [C].
- **Efectos de estado:** HUD se va a la derecha, controles del niño desactivados, volumen ×.4, overlay 1 s power2.inOut.
- **Animación:** misma cascada que el toast pero con `x/y 10` y rot 1°; cierre `opacity .25 s`. Enlace: ver 8.4.

### 3.7 Panel "Congrats" (5/5)
- **Captura:** ninguna (solo código; `GenericInfo` con objeto `congrats`) **[NV visual]**.
- Misma plantilla que Info; se abre sola cuando se **cierra** el toast que completa los 5. Título "You found all 5 secrets!", aparte entre paréntesis y párrafo de agradecimiento con ☀️; sin enlace ni premio [C en copy].

### 3.8 Fallback sin WebGL2 (`Unsupported`)
- Una sola línea con emoji 😰 pidiendo actualizar el navegador. Sin estilos propios en el CSS: como `body` no declara `font-family`, probablemente se vea en Times New Roman 16 px negro sobre `#FFFDF8` **[P]**. Sin captura.

### 3.9 Footer
- **No existe** [C]. En experiencias de pantalla única, los créditos se mueven a un panel bajo demanda (la firma "– Vicente" del panel Info).

### 3.10 Mundo fuera del spawn (secretos, playa)
- Solo conocido por código y assets (ver 2.5 y 7). No apareció en ninguna captura; el sondeo `probes/explore` llegó a dunas, bloqueadores blancos al final de la calle (límite del mapa), rocas y máquinas, no a la playa/mar **[NV visual]**.

---

## 4. Layout, grid y espaciado

- **No hay grid de columnas** (`css-analysis.json → gridTemplates {}`, `gaps {}`; `hero.json → layout []`). El layout es **full-bleed por capas absolutas**: `#app`, `#webgl`, `#info` a 100×100 %; toast anclado abajo; HUD arriba a la derecha [C].
- **Márgenes de anclaje:** HUD 35 px (>1200) / 20 px (≤1200). Toast a 15+30 = 45 px del fondo (desktop) / 0+30 = 30 px (≤1200). Tarjeta Info margin 30 / 20.
- **Unidades:** solo `px` y `em` (22 usos de `em`: line-height, letter-spacing y márgenes relativos). **0 `rem`, 0 `vw`, 0 `clamp()`, 0 `calc()` relevante;** el único `vh` pertenece al CSS residual de Tweakpane (`.tp-dfwv`) (`css-analysis.json → units`) [C].
- **Breakpoint único:** `@media (max-width: 1200px)` en 8 bloques. No hay container queries ni tipografía fluida: es un **escalón** a 1200 px. `fluid-type.json`: a 768 y 1024 → h1 32 / p 23; a 1920 → h1 45 / p 30 (idénticos a 1440).
- **Ancho de texto:** `max-width:600px` en Info y toast.
- **Ritmo vertical:** `line-height:1em` dentro de cada bloque (interlineado "sólido", que no se siente apretado porque la x-height de Stylish es baja: 410/1000) + `1.3em` entre bloques.
- **Proporciones:** Info 720×432 = 5:3 en desktop; toast 730 px de ancho, alto según texto.
- **Espacio negativo:** el 99 % es escena; en Info el "espacio negativo" es el lavado crema del 90 %.
- **Alineaciones:** texto de tarjetas a la izquierda; loader y contador centrados; HUD al borde derecho.
- **Composición 3D como layout:** niño en el eje central (43–70 % del alto), horizonte en el tercio superior, carretera como guía de lectura hacia el punto de fuga.
- **Receta del esqueleto (original):**
```css
html, body { margin:0; height:100%; overflow:hidden; touch-action:none; background:#fffdf8; }
.stage, .stage > .layer { position:absolute; inset:0; }          /* canvas + overlays apilados */
.hud   { position:absolute; top:35px; right:35px; display:flex; flex-direction:column; align-items:center; }
.toast { position:absolute; inset:auto 0 15px; display:flex; justify-content:center; pointer-events:none; }
.panel { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; }
@media (max-width:1200px){ .hud{ top:20px; right:20px; } .toast{ bottom:0; } }
```

---

## 5. Tipografía

### 5.1 Familia
- **Stylish Regular** (400, normal), de **AsiaSoft Inc. (Seúl)**, v1.64, licencia **SIL OFL 1.1**; fuente coreana del catálogo de Google Fonts (tabla `name` de `extra/Stylish-Regular.woff`, leída por el especialista A) [C].
- Archivos: `assets/fonts/Stylish-Regular.woff2` (**957,736 B**) con fallback `.woff` (2.67 MB); `font-display: swap`; `--default-font: "Stylish", sans-serif` declarada en `html`. `document.fonts` reporta una sola cara cargada [C].
- **Sin subset:** ~11,370 glifos (todo el hangul) para ~200 palabras en inglés. Mejora obvia: subsetear a Latin (`pyftsubset`) → ~20–40 KB **[P en peso]**, o servirla desde Google Fonts (reparte coreano en `unicode-range`).
- Métricas: UPM 1000, cap height 600, **x-height 410** (baja), ascender 820, descender −196, lineGap 250 [C, A].
- Carácter: sans humanista de trazo caligráfico suave, contraste leve, terminales abocinadas, algo condensada y amable ("escrita a mano pero limpia") (`desktop-intro-00400ms.jpg`, `p1-info-final.jpg`).
- **Una sola familia y un solo peso:** la jerarquía se arma con **tamaño + tono de gris** (título `#8D8981` vs texto `#989389`).
- El `body` no declara familia (computa Times New Roman); cada componente aplica `font-family: var(--default-font)`.

### 5.2 Escala tipográfica

| Rol | Selector | 1440 (>1200) | 412 (≤1200) | line-height | letter-spacing | Peso | Color |
|---|---|---|---|---|---|---|---|
| Título del loader | `#loader h1` | 50 px | 50 px (sin MQ) | .8em (40 px) | normal | 400 | `#BDBCB8` |
| Título loader (fallback) | `#loader h1.fallback` | 42 px | 42 px | .95em | normal | 400 | `#BDBCB8` |
| Título del panel | `#info h1` | **45 px** | **32 px** | 1em | −.03em (−1.35 / −.96 px) | 400 | `#8D8981` |
| Párrafo del panel | `#info p` | **30 px** | **25 px** | 1em | −.03em | 400 | `#989389` |
| Firma/enlace | `#info p a.link2` | 30 px | 25 px | 1em | −.03em | 400, sin subrayado | `#989389` + guion `#A19C92` |
| Texto del toast | `#modal p` | **30 px** | **23 px** | 1em | −.03em | 400 | `#989389` |
| Contador HUD | `nav .cnt` | **33 px** | **27 px** | 1em | **−.05em** | 400 | `#F9EFDC` + sombra dura `#716C66` |
| Énfasis (definido, sin uso visible) | `#info b` | .75em (22.5) | 18.75 | — | — | 400 | hereda |
| Fallback sin WebGL2 | `div` sin clase | 16 px (Times) [P] | 16 px [P] | normal | normal | 400 | `#000` [P] |

Fuentes: `all.css` (leído completo), `assets/js/0_assets_index-a62100c2.js` (loader), `hero.json → typo` (contador 33/400/−1.65 px), eval de los sondeos `desktop-ui` y `mobile-ui`, `fluid-type.json`.

### 5.3 Fluidez
- **No es fluida.** Dos escalas fijas con un escalón en 1200 px (razón móvil/desktop: título .71, párrafo .83, toast .77, contador .82). Sugerencia **no del sitio** para más finura: `font-size: clamp(32px, 2.2vw + 13px, 45px)` en el título y `clamp(25px, .9vw + 17px, 30px)` en el texto.

### 5.4 Detalles
- Sin mayúsculas forzadas; **tracking negativo** en todo (−.03em texto, −.05em contador para que "0/5" se lea como bloque compacto).
- Interlineado sólido (1em) compensado con 1.3em entre bloques.
- Sin `font-feature-settings`, `font-variation`, `text-wrap`, escritura vertical ni `::selection` (`css-analysis.json`).
- `text-rendering: optimizeLegibility` y `-webkit-font-smoothing: antialiased` en `html`.
- Texto con **sombra dura** solo en el contador (`2px 2px 0 #716C66`), igual que las fichas.

### 5.5 Alternativas gratuitas
1. **La misma Stylish (OFL)** subseteada a Latin o desde Google Fonts [P en peso].
2. **Gowun Dodum** (OFL, coreana con latín humanista suave): la más cercana en espíritu [P, subjetivo].
3. **Alegreya Sans** (OFL): humanista caligráfica con más pesos si hace falta jerarquía [P].
4. **Overlock** (OFL): redondeada y juguetona para un tono aún más infantil [P].

---

## 6. Color, superficies y texturas

### 6.1 Tabla de paleta (UI, todo confirmado en CSS/JS) [C]

| Token sugerido | HEX | Rol | Uso |
|---|---|---|---|
| `--paper` | `#FFFDF8` | Fondo | `html/body`, loader, `uInitialColor` de la intro (idéntico al body → transición loader→canvas invisible) |
| `--wash` | `#FFF9EE` | Velo | `uOverlayColor`: mezcla al 90 % sobre la escena al abrir Info |
| `--loader-ink` | `#BDBCB8` | Tinta apagada | título y spinner del preloader |
| `--chip` | `#F9EFDC` | Superficie | fondo de fichas HUD y color del contador |
| `--chip-ink` | `#716C66` | Tinta | iconos del HUD, sombra dura de fichas y del contador |
| `--focus` | `#5D5A57` | Foco | `outline` 3 px, offset 4 px |
| `--card-sheet` | `#F9F2E4` | Superficie | hoja clara del panel Info |
| `--card-shade` | `#BAB3A5` | Sombra de papel | hoja trasera Info |
| `--toast-sheet` / `--toast-shade` | `#FFF6E3` / `#B5A997` | Superficies | toast |
| `--title` | `#8D8981` | Texto | h1 del panel |
| `--text` | `#989389` | Texto | párrafos, enlace, sombra de cerrar |
| `--dash` | `#A19C92` | Detalle | guion del enlace firma |
| `--close-ink` | `#938D82` | Icono | ✕ |
| `--close-bg` | `#F5EEDE` (Info) / `#FAF2E2` (toast) | Superficie | botones cerrar |
| `--swatch-default` | `#F0EADE` | Placeholder | muestra de color antes de asignar |

### 6.2 Color aleatorio del personaje
- `setHSL(h, 0.4, 0.3)` con tono aleatorio separado ≥.2 del anterior (`changeColor()`), más **tono de piel** `floor(random·4)`. En sRGB queda siempre un canal en 173 (`0xAD`) y otro en 117 (`0x75`) ≈ `hsl(h, 25 %, 57 %)`. Observados: `#75AD87`, `#AD757A`, `#7A75AD`, `#ADA175`, `#75A5AD`, `#93AD75` [C].
- Lección: **randomizar solo el matiz y fijar S/L** mantiene cualquier resultado dentro de la paleta.

### 6.3 Paleta de la escena
Importante: los HEX del código son **lineales y antes de la LUT**; en pantalla cambian. Ej.: `uColorSky` en código `#248FD5`, `uColorHorizon #CAF0FE`, `uColorClouds #FFE5C4` vs cielo medido en pantalla `#54A4E1` (cenit) → `#CAE4EF` (bruma). Para replicar el color final, **muestrea la captura**, no el uniform.

| Superficie | HEX en pantalla (±3 JPEG) | Evidencia |
|---|---|---|
| Cielo cenit → medio → bruma | `#54A4E1` → `#69AFE4` / `#7DC1F1` → `#CAE4EF` | `desktop-hero.jpg` |
| Nube cara iluminada / sombra | `#FFE4B5` / `#A3CBE7` | (720,80), (800,170) |
| Asfalto | `#ADB5B6` (cerca), `#A9B4B8` (lejos) | 55 % del frame |
| Líneas viales | `#FCEFDC` / `#D4CDBB`, cebra `#F3EBD4` | |
| Sombras proyectadas | `#5F6364` / `#525453` (gris frío) | |
| Pasto salvia | `#75A58C`, `#7DB087`, `#6B9972`, `#80B486` | |
| Arena/tierra | `#C9B487`, `#D5C998`, `#EFD9B0` | |
| Follaje teal / arbustos profundos | `#3C876C`, `#275962`, `#48615B` / `#144741` | |
| Muros malva / crema | `#887976` / `#EBD4AA` | |
| Techo coral | `#EA927A` | |
| Lámina azul grisácea | `#809BAE` / `#5E6D71` | |
| Niño: sombrero / camiseta | `#BBA772` / `#C6BFB0` | |

### 6.4 Rampas toon (`extra/ramps.png`, 256×256, ~91 bandas): el verdadero sistema de color
Cada material se pinta con una rampa escalonada sombra → medio → luz; el tono medio es la banda más ancha, la sombra **cambia de matiz** (más fría o rojiza, no solo más oscura) y la luz es una franja cálida estrecha **[C en archivo / P en qué rampa es qué material]**:
- Follaje `#145352 → #307E67 → #4B9282` · Arbustos `#153734 → #1A4743 → #2C6660`
- Techo coral `#662F28 → #F57768 → #FC9184` · Terracota `#4F3028 → #BE6951 → #E77A5B → #FD8C6D`
- Azul `#243051 → #49609F → #92A8E4` · Rosa `#5B2E4F → #CA87B8 → #D8B2CE`
- Crema `#797473 → #AFA7A6 → #E9D6AC → #FFF6E1` · Paja `#B59662 → #DAB575 → #F2C579` · Arena `#7D7461 → #DDCCA7`
- Pasto `#4F684E → #82AD8C` y `#597658 → #88B592` · Asfalto `#606364 → #B1B7BB → #C6CDD2`
- Agua/vidrio `#404B52 → #B8E0FF` · Cielo/vidrio `#5A85AF → #D9EAFC`
- 4 filas de piel (`#B49C86→#E1C4A8→#F3D4B5`, `#9C8874…`, `#867563…`, `#695C4F→#978471`) **[P]** para los niños del multijugador.
- Encima: **LUT 3D** (intensidad 1) y luz hemisférica `#33434F`/`#737575` a 0.7 [C].

### 6.5 Superficies, modos y efectos
- **Un solo modo (claro):** sin `prefers-color-scheme`, sin dark mode.
- **"Cambio de fondo" por estado:** lavado a `#FFF9EE` al 90 % (Info) y revelado desde `#FFFDF8` (intro).
- **Sin** gradientes CSS, `mix-blend-mode`, `backdrop-filter`, `clip-path`, `mask` ni `filter` (`css-analysis.json`, `hero.json → special`). El "cristal" del panel lo hace el shader de post.
- **Sombras de UI:** siempre **duras** (2 px, blur 0) y de color (`#716C66`, `#989389`).
- **Texturas del mundo** (no del DOM): `terrain-noises-highq.png`, `terrain-details-highq.png`, `grass-patches-highq.ktx2`, `clouds_top*.ktx2`, `masks.png`. Sin grano global.
- Sin `theme-color`, sin `::selection`, sin scrollbar (las reglas de scrollbar del análisis son de Tweakpane).

### 6.6 Contraste WCAG (calculado, verificado de nuevo)
| Par | Ratio | Veredicto |
|---|---|---|
| Texto `#989389` sobre `#F9F2E4` | **2.74:1** | Falla AA |
| Título `#8D8981` sobre `#F9F2E4` | 3.13:1 | Solo texto grande (45 px) |
| Texto toast `#989389` sobre `#FFF6E3` | 2.84:1 | Falla AA |
| Contador `#F9EFDC` sobre cielo `#69AFE4` | 2.08:1 | Falla; lo mitiga la sombra dura `#716C66` |
| Icono HUD `#716C66` sobre ficha `#F9EFDC` | **4.56:1** | Pasa 3:1 no-texto |
| Icono ✕ `#938D82` sobre `#F5EEDE` | 2.85:1 | Falla 3:1 por poco |
| Loader `#BDBCB8` sobre `#FFFDF8` | 1.87:1 | Decorativo, intencional |
| Focus ring `#5D5A57` sobre ficha | 6.00:1 | OK |
| Hoja `#F9F2E4` sobre lavado `#FFF9EE` | ≈1.06:1 | La tarjeta se define por su hoja trasera, no por contraste |

Conclusión: el sitio **sacrifica contraste por atmósfera**. Para copiar la estética con accesibilidad, oscurecer el texto a ~`#7A766E` (≈4.06:1 sobre `#F9F2E4`) conserva el tono.

---

## 7. Imagen, iconografía, 3D y medios

- **No hay `<img>`, `<video>` ni `<iframe>`** (`hero.json → imgFormats {}`, `videos []`, `iframes []`). Todo está en el canvas o en 4 SVG inline [C].
- **Estilo 3D:** low-poly facetado (árboles como poliedros planos) + toon por rampas + texturas pintadas en terreno y nubes; sombras suaves gris frío (CSM). Lectura: ilustración 3D tipo cozy game.
- **Personaje:** niño de espaldas con sombrero de paja con cinta, camiseta crema holgada, short del color aleatorio (cinta y short comparten color), sandalias. Esqueleto `kid-bones.bin` + 4 clips (`kid-idle`, `kid-run` ×1.1 de velocidad, `kid-air`, `kid-bored`).
- **Mundo visible en el spawn:** carretera con línea central crema "pintada a mano" y paso de cebra; casas de dos pisos (muros malva/crema, techos coral/rosa) y cobertizo de lámina azul; postes con cables en catenaria cuyas sombras cruzan el asfalto; palmeras, arbustos oscuros, pasto con matas, banquetas de arena; colinas y barreras blancas en la cresta (límite del mapa); grietas finas en el asfalto.
- **Cielo:** domo con degradado + cúmulos tipo acuarela animados con flowmap; parvadas de pájaros (25, GPGPU + VAT).
- **Fuera de cámara (por assets):** mar con normal map y reflejo planar, sombrillas, castillos de arena, bodegas, máquinas, letrero, OVNI, alien, gatos, perezoso, gossip.
- **Iconografía (4 SVG inline):** bocina tachada / bocina con 1 onda (`viewBox 17×13`, mostrada a 25×25), "i" (`viewBox 4×17`, 22×22), ✕ (`viewBox 14×13`, 18×18). Estilo: formas rellenas con terminaciones totalmente redondas, un color plano (`#716C66` en HUD, `#938D82` en cerrar). Contra-rotados −10° dentro de la ficha rotada 10°; la muestra de color a −16°.
- **Logo:** ninguno; la identidad es el nombre compuesto en Stylish. Favicons PNG 32 y 16 px (`favicon32-e817b074.png`) **[NV visual]**. Imagen OG `assets/images/social.jpg` **[NV visual]**.
- **Formatos y carga (todo precargado detrás del loader, sin lazy por scroll):**
  - **58 `.bin`** propios (cabecera ASCII de 10 bytes con el largo de un JSON de atributos + payload Draco) = 696 KB (collider 202 KB, `alien-chill` 48 KB, `grass-instances` 41 KB, `kid` 39 KB).
  - **8 texturas KTX2/Basis** = 2.6 MB (LUT 575 KB, nubes 217 KB + 1.2 MB HQ, mar normal 286 KB, máscaras 164 KB, flowmap 84 KB, pasto 56 KB, gossip 63 KB).
  - **PNG/JPG** ~6.0 MB decodificados en workers (`clouds_top-highq.png` 3.0 MB, `masks.png` 1.9 MB, ruidos/detalles/calle/cielo 30–143 KB, `ramps.png` 12 KB, `transition-intro.jpg` 341 KB, `controls/circles.png` 310 KB).
  - **Audio:** `forest.mp3` 747 KB, `beach.mp3` 471 KB, `footsteps.mp3` 54 KB, `click1.mp3` 1.7 KB, `song.mp3` 1.8 MB. Sin video.
- **Texturas de máscara/datos:** `transition-intro.jpg` (espiral de la intro) y `circles.png` (canales RG = base, BA = perilla del joystick táctil).
- **Escena:** instancing por parches (árboles/arbustos/palmeras con LOD a 30 y 50 u; pasto ≤500 por parche, parches de 25 u, oculto >55 u), hasta 128 personajes instanciados con matrices de huesos en `DataTexture` float.

---

## 8. Sistema de movimiento

Todo el movimiento del DOM lo hace **GSAP 3.11.3** (con `gsap.config({force3D:true})` y `gsap.defaults({ease:"power2.inOut", duration:.6, overwrite:"auto"})`); `gsap.ticker` es además el **reloj maestro del render 3D** y de las animaciones esqueléticas (`mixer.setTime(gsap.ticker.time + offset)`), lo que mantiene todo frame-rate independiente (`ratio = min(5, delta/16.67)`). No hay Lenis, ScrollTrigger, SplitText ni librerías de reveals.

### 8.1 Preloader e intro (timeline)

**Arquitectura de carga [C]:**
1. `index-a62100c2.js` (14 KB) inyecta el CSS base y monta el Loader Svelte; lanza `import()` de `App3D` (1.5 MB; con `modulepreload`).
2. `App3D` monta la UI, crea el renderer, carga **todo** el mundo (58 `.bin`, 8 KTX2, ~10 PNG/JPG por workers, LUT, textura de intro), pre-sube materiales (`scene._upload()`; se compilan 57 shaders ≈ 28 programas) y resuelve `ready`.
3. Con `ready` sale el loader; al terminar (`outroend` + 250 ms) se resuelve `loaderHidden` → `UI.show(2.5)` e `initialSceneLoaded` → `introAnimation()`.
Lo que dispara el final es la carga completa (no hay clic de "Enter"); el audio espera al primer gesto.

**Timeline nominal tras la carga (t0 = fin del loader) [C, del código]:**
| t | Evento |
|---|---|
| −1.0 s | fade 750 ms del título y spinner (cubicInOut Svelte) + espera 250 ms |
| 0 | `uTransition` 0→1, 4 s `none`; dolly `followSphericalZoom` 12→0, 6 s `inOut3`; `touchAmount = 0` |
| +1.5 s | controles habilitados y audio permitido (`delayedCall(1.5)`) |
| +2 s | `AdaptiveDPR` empieza a medir (`initialWaitTime:2`) |
| +2.5 s | HUD entra: `x 80→0`, 1.5 s `power2.out` (termina ≈ +4 s) |
| +4 s | `touchAmount` 0→1 (4 s `power2.inOut`): parallax y shake entran suave |
| +4 s | termina el reveal (la parte visible dura ≈2.5 s porque lo más oscuro de la máscara queda fuera con el zoom 2×) |
| +6 s | termina el dolly (radio 5.84 + 12 u → 5.84 u) |

**Frames observados (captura original, ±300 ms; `sheet-intro.jpg`):** 0.4 s título + spinner · 1.0 s spinner rotado · 1.8 s arco mínimo (casi un punto) · 2.8 s arco creciendo · 4.2 s "C" · 6.0 s crema vacío (loader salió, canvas pinta `#FFFDF8`) · 8.5 s mancha ~70 px con el niño diminuto · 11.5 s mancha ~250 px en remolino. **Sondeo `probes/intro` (40 capturas):** loader hasta ~14.2 s, crema a 15.2 s, mancha 65 px a 15.8 s, 150 px a 16.4 s, ~60 % a 17.0 s, ~85 % a 17.4 s, escena completa + nav entrando a 18.0 s, dolly hasta ~21 s. Los tirones de main thread (~9.5 s sin poder capturar) estiran los tweens. No hay forma de saltar la intro y no respeta `prefers-reduced-motion`.

**Shader del reveal (`shaders-runtime.glsl #3`, `introShader`)** [C]: triángulo a pantalla completa que muestrea `tScene`, aplica **LUT 3D tetraédrica**, y mezcla con `uInitialColor (#FFFDF8)` usando `falloffsmooth(1 − mask.r, 0, 1, margin 0.001, uTransition)`: borde **casi duro** (parece mancha de pintura recortada, no degradado). Lo más claro de la máscara aparece primero → nace en el centro (donde está el niño) y crece por los brazos de la espiral.

**Móvil:** misma máscara; con "contain" sobre el lado mayor (alto), en vertical sobran arcos sueltos de espiral a derecha/abajo (`shots/mobile-intro-06000ms.jpg`).

### 8.2 Scroll
**No aplica: no hay scroll.** `html, body {height:100%; overflow:hidden; touch-action:none}`, `scrollHeight = 900 = winH`, `scroll.json`: `y = 0` en 28 pasos desktop y 14 móviles, sin transforms, sin Lenis/Locomotive, sin `data-scroll`, sin pin-spacers, sin snap [C]. Hay un listener de `wheel` (módulo `initWheel`) pero la cámara de seguimiento tiene `enableZoom/enableRotate/enablePan = false`, así que la rueda no hace nada (`probes/mouse/m-wheel.jpg`). Las 28 capturas "de scroll" solo muestran micro-movimiento de cámara por parallax/shake y pájaros (`sheet-scroll-a/b.jpg`). En móvil el gesto de "scroll" de la captura **movió al personaje** (joystick táctil; `mobile-scroll-08…14`, `sheet-mobile.jpg`).

**Lo que sustituye al scroll — locomoción + cámara perezosa:**
- **Cápsula vs BVH** (three-mesh-bvh `shapecast`), radio 20 % del alto del mesh, substeps `max(round(ratio·4),3)`, piso si normal `y>.8`. Fuerzas por frame a 60 fps: `positionForce .005`, `jumpForce .2`, `gravity −.009832`, damping `.92` (`vel *= .92^ratio`) → velocidad terminal ≈ 3.45 u/s **[cálculo]**. Respawn si cae 10 u bajo el mapa.
- **Animación del niño:** idle = `fit(velH,.001,.045,1,0)`, run = 1−idle (×1.1), air tras 45 ms en el aire, **bored tras 60 s** sin moverse; pesos con lerp .1.
- **Cámara (FOV 45°, near 1, far 175):** offset (0,1,−5.75), look-at (0,1.1,0.5) con lerp .0125; azimut sigue el rumbo con `cameraRotationLerp .03` en movimiento y `.025` en reposo (la cámara "se acomoda" detrás del niño con retraso; con A sostenida el niño corre en círculos); suavizados rotación .075, zoom .05, pan .15 (móvil .175); polar limitado a [.25, π−.25]; raycast de colisión de cámara (radio = `max(radioCápsula·1.25, dist·.9)`).
- **Parallax por mouse sin presionar:** `displacement.position = (−.075, −.05)·π/2·puntero[−1,1]` → **±6.75° horizontal, ±4.5° vertical**, lerp .035; el niño es el pivote. En móvil el eje vertical se anula.
- **Shake "cámara en mano":** `shake (.08, .08, .02)` rad, `shakeSpeed .2`, ruido de senos; multiplicado por `touchAmount`.
- **Disolución en franjas** de lo que queda a <1.5–2 u de la cámara (evita atravesar casas) [B, shader].

### 8.3 Reveals y animaciones de entrada
No hay reveals por scroll, SplitText ni contadores animados. Inventario completo (todo GSAP salvo el loader):

| Elemento | De → a | Duración / delay | Easing | Disparador |
|---|---|---|---|---|
| Loader (h1 + spinner) | opacity 1→0 | 750 ms + 250 ms espera | cubicInOut (Svelte) | escena lista |
| Escena (máscara) | umbral 0→1, zoom máscara 1→2× | 4 s | `none` | intro |
| Cámara | radio +12 u → 0 | 6 s | `inOut3` | intro |
| Parallax/shake | `touchAmount` 0→1 | 4 s, delay 4 s | `power2.inOut` (default) | intro |
| Nav (HUD) | `x 80→0`, `display:none→flex` | 1.5 s, delay 2.5 s | `power2.out` | loader oculto |
| Nav (reaparición) | `x 80→0` | 1.5 s, delay .5 s | `power2.out` | cerrar Info |
| Nav (salida) | `x 0→80` luego `display:none` | .75 s | `inOut1` | abrir Info |
| **Info** `.bg-dark` `#BAB3A5` | `scale 0, rot −40°, x/y 10` → `scale 1, rot 1°` | 2 s, delay .20 | `inOut3` | clic en "i" |
| Info `.bg-light` | `scale 0→1` | 2 s, delay .35 | `inOut3` | |
| Info botón cerrar | `scale 0→1` (CSS rot 10°) | 2 s, delay .95 | `inOut3` | |
| Info `article` | `opacity .001→1` | .75 s, delay 1.5 | `power2.inOut` | |
| **Toast** `.bg-dark` `#B5A997` | `scale 0, rot −40°, x/y 8` → `scale 1, rot .5°` | 2 s, delay .20 | `inOut3` | proximidad |
| Toast `.bg-light` / cerrar / texto | igual que Info (delays .35 / .95 / 1.5) | | | |
| Otros jugadores | `scale 0→1` / salida `→0` | .35 s / .25 s | `power2.out` | `addClient`/`removeClient` |
| Círculo de salto (táctil, 2º dedo) | 1→0 | .5 s | `power2.out` | tap con segundo dedo |

- **Estados iniciales en CSS (anti-parpadeo):** `.cnt{opacity:.0001}`, `.bg-dark{transform:translate(10px,10px) rotate(1deg) scale(.001)}`, `.bg-light{transform:scale(.001)}`, `article{opacity:.001}`, `will-change` en opacity/transform/box-shadow. El componente vive en el DOM y solo se "infla".
- **Cierre:** Info `opacity→.001` en .25 s; toast .5 s. `setTimeout` de 10 s para autocierre del toast, armado al terminar la entrada. Al cerrar el toast se evalúa `checkEastersDiscovered`.
- **Escalonado no uniforme, por capas:** .20 → .35 → .95 → 1.50 s (sombra de papel → hoja → botón → texto).
- Estado final medido (Info): `.bg-dark matrix(0.99985, 0.01745, −0.01745, 0.99985, 10, 10)`, `.bg-light matrix(1,0,0,1,0,0)`.

### 8.4 Hovers y micro-interacciones
Todos los controles DOM usan el componente `Interactive` (div `tabindex=0`, `cursor:pointer`, hijos con `pointer-events:none`) con `pointerenter/out/down/up` y `keydown/keyup`; **solo emite hover si `pointerType==="mouse"`** (sin hover pegado en touch). Un click = `pointerup` con **<.75 s** (reloj del ticker de GSAP) y **<15 px** de arrastre.

| Elemento | Base | Hover (mouse) | Press | Release | Técnica |
|---|---|---|---|---|---|
| Fichas HUD (sonido, color, info) | 32×32, `rotate(10deg)`, `#F9EFDC`, `box-shadow 2px 2px #716C66`, radio 5; icono −10° | `scale 1.1`, .15 s power2.out (medido `matrix(1.0833, .191…)`) | `x:2, y:2, boxShadow "0 0 0 #716C66"`, .15 s + sonido `click1` (vol .25) | `x:0,y:0, boxShadow 2px 2px`, .15 s; hover-out `scale 1` | "tecla de papel" que se hunde en su sombra (GSAP sobre transform + box-shadow) |
| Botón cerrar (Info/toast) | 32×32, rot 10°, `#F5EEDE`/`#FAF2E2`, sombra `2px 2px #989389`, icono 18×18 a −10° | `scale 1.1` .15 s | igual con `#989389` | igual | idem |
| Enlace "Vicente" (`a.link2`) | `padding-left:18px`, `::before` guion 13×3 px (2 px ≤1200), `#A19C92`, radio 3, `transform-origin:0 50%` | `::before scaleX(.65)` | — | regresa | **CSS** `transition: transform .4s cubic-bezier(.5,0,.1,1)` (único hover en CSS puro) |
| Foco teclado | `outline:none` | `:focus-visible{outline:3px solid #5D5A57; outline-offset:4px}` | Enter/NumpadEnter = press→click | cualquier tecla ≠ Tab/Enter hace `blur()` | |
| Toggle sonido | bocina tachada (`left:4px`) | (hover de ficha) | cambio **instantáneo** a `sound sound2` (bocina+onda, `left:8px`) | — | `master gain setTargetAtTime` 0 (τ .25 s) / .25 (τ .5 s) |
| Muestra de color | 18×18, `rotate(-16deg)`, radio 2, margin 7 | (hover de ficha) | nuevo matiz + piel; short, cinta y muestra cambian **en el mismo frame**, sin tween | — | `webgl_character_randomize_color` |
| Contador "0/5" | 33 px | — | — | cambia sin animación de número | |

**Micro-interacciones dentro del mundo (WebGL):** pasto que se aparta (radio `fit(velocidad,0,.01,0,1.25)` u, empuje ×15×velocidad solo en las puntas); viento **intermitente** (amplitud ∝ `(sin(t·(.4+.2·seed)+seed·120.2)+1)/2`, base fija con `smoothstep(0,2,y)`) en árboles/arbustos/palmeras; cables ondeando (`sin(t·.5+z·.05)`, amp .75 modulada por `sin(t·.2)`); joystick táctil y círculo de salto; animación "aburrido" a los 60 s (se comparte en multijugador); jugadores remotos con pop de escala e interpolación damping .625 (snap si saltan >10 u); volumen de pasos ligado a la velocidad.

### 8.5 Cursor
**No hay cursor custom:** `motion.json → cursor.followers: []`, `hero.json → cursorEls: []`, `css-analysis.json → cursorRules: []`, `body{cursor:auto}`; `cursor:pointer` solo en `.interactive`, `.button`, `.button-close`. Sin blend modes ni etiquetas [C].
El mouse es en cambio un **controlador**:
1. **Sin presionar:** parallax de cámara (±6.75°/±4.5°, lerp .035).
2. **Presionado (botón izquierdo) sobre el canvas = steering:** vector desde el "centro de control" `(0, −0.45)` (≈50 % x, 72.5 % y, los pies del niño) hacia el puntero; velocidad máxima a **200 px** (`controlMouseAmount`), `clampLength(1)`. Sondeo `probes/mouse/m-drag-after*.jpg`: el niño giró ~90° y caminó.
3. **Clic derecho corto (<.5 s) = salto;** menú contextual suprimido.
El cursor no cambia de forma al arrastrar; no hay *hover picking* (raycast de puntero) en 3D.

### 8.6 Transiciones de página
**No aplica: no hay navegación interna** (`links.json`/`inner-pages.json` vacíos; Swup es falso positivo; `viewTransitions: 0`). Las "transiciones" son **cambios de estado sobre la misma escena** y los elementos persistentes son canvas (siempre renderizando), nav y audio:
- **Abrir Info:** toast se oculta → HUD sale (`x:80`, .75 s `inOut1`) → `uOverlayTransition 0→1` en **1 s `power2.inOut`** (shader: `mix(color, #FFF9EE, t·0.9)`, la escena sigue animándose debajo) → controles deshabilitados → tarjeta en cascada → audio ×.4 en 1.35 s (`probes/desktop-ui/p1-info-open-00…09.jpg`).
- **Cerrar (✕, clic fuera o Escape):** `opacity→.001` en .25 s; overlay → 0 (1 s); controles on; HUD regresa con delay .5 s; audio ×1. A 0.25 s ya no hay tarjeta pero la escena sigue lavada; ~0.7 s después vuelve el color (`p1-info-close-00…05.jpg`).
- **Toast:** tarjeta abajo al centro, sin overlay, sin bloquear controles.

### 8.7 WebGL, 3D y shaders

**Renderer y pipeline [C]:** `WebGLRenderer({powerPreference:"high-performance", alpha:false, antialias:false, stencil:false, depth:false})` (three r148 crea el contexto con `alpha:true` premultiplicado; capturado en `hero.json → capHook.contexts[1]`), `outputEncoding = sRGBEncoding`, `ColorManagement.legacyMode=false`, shadow map PCFSoft. Cadena: (1) escena de entorno a render target → (2) **triángulo a pantalla completa** con `introShader` (#3, durante la intro) o `baseShader` (#4): LUT 3D tetraédrica + máscara o overlay crema → (3) **SMAA** (pmndrs, preset HIGH, detección por color, `EDGE_THRESHOLD .1`) + codificación sRGB. Uniforms globales en un **UBO** `Global{resolution, time, dtRatio}`.

**DPR / Adaptive DPR:** `min(devicePixelRatio, 1.5)` (1 en Safari desktop **[P]**, no se reverificó) × `adaptiveMultiplier`. Llamada real: `AdaptiveDPR.start({initialWaitTime:2, measureInterval:4, dprStep:.1, dprMinLimit:.7, minThresholdFPS:30, maxThresholdFPS:60, pingPongLimit:4})` (el *default* de la clase es .6, pero se sobrescribe con .7). Si el multiplicador <.9 el shadow map dinámico baja a la mitad.

**Luces y sombras:** `HemisphereLight("#33434f","#737575",.7)` + `followCSMLight`: direccional que sigue al jugador (offset esférico `(100, .2π, −1.75π)`), **sombra dinámica 2048² en ortográfico de ±12 u** + **mapa de sombra estático del nivel entero** (8192² desktop / 4096² móvil, `nearest`, renderizado una vez), mezclados por distancia y endurecidos (`smoothstep(.1,.9)` dinámica, `smoothstep(.1,1.0)` estática) → borde limpio de ilustración.

**Shaders propios (`shaders-runtime.glsl`: 57 fuentes = 43 `ShaderMaterial` + 14 `MeshDepthMaterial`; ningún `Mesh*Material` de color)** [C]:

| # | Material | Efecto |
|---|---|---|
| 3 | `introShader` | LUT + reveal por máscara de luminancia con zoom (ver 8.1) |
| 4 | `baseShader` | LUT + lavado `#FFF9EE` ×0.9 |
| 5–8 | GPGPU pájaros | 25 pájaros (textura 32×32) en 5 grupos que persiguen un punto sobre una curva (`birds-curve.bin`); ruido senoidal .005·dtRatio, atracción .000275, fricción `.99^dtRatio` |
| 24 | Cielo | `uColorHorizon #CAF0FE`, `uColorHorizonOverlay #D8EEFF`, `uColorSky #248FD5`, `uColorClouds #FFE5C4`; nubes pintadas con **flowmap de 2 fases** (velocidad .2, desplazamiento (.125,.075)); degradado `power1InOut`, nubes `power2Out` |
| 25–26 | Mar | `uColor #5A7AA2`, `uColorFoam #FFF`; 2 normal maps deslizantes; **reflejo planar** (256 px); fresnel; **espuma** = producto de 3 ruidos senoidales umbralizados en .1 que viajan en X (vel .6/1.1/1.05) |
| 27–44 | Uber-shader "phong" (variantes por `#define`) | color final = **rampa** (`tRamp`) por `dot(N,L)·sombra`; `IS_TERRAIN` (máscaras RGBA, rampas 48–57/63, `grassColor1 #558F6E`, `grassColor2 #9BC2A4`); `IS_CHARACTER` (piel = rampa 79 + índice 0–3; ropa = `hsv2rgb(fract(seed), .4, .2/.5/.8)` posterizada en 3 bandas); `SHAKE`/`LIGHTWIRES`/`GRASS`/`REACT_CHARACTER`/`PLANE_FACE_CHARACTER`/`FADE_AWAY 60.0`; `RECEIVE_SHADOW_CLOUDS` (2 lecturas de `clouds_top` en coordenadas de mundo, escala .003, `smoothstep(.2,.9)`, oscurece hasta 70 %) |
| 45–46 | Pájaros render | VAT (vertex animation texture) para el aleteo, cel de 2 tonos (`step(.5, N·L)`), `uColor #DFDFDF` |
| 47–50 | Joystick / círculo de salto | quads en espacio pantalla con `circles.png`, *screen blend*; disco blanco 15 % alpha con borde AA por `fwidth` |

- **Niebla en HSV (`addFog`):** entre 40 y 300 u, V→.6 y S→.3 sin tocar el hue (perspectiva atmosférica "pintada").
- **Pasto:** instancias billboard (atlas de 8 mechones, `alpha = a^5`, `discard <.01`), puntas con viento, empuje por personaje, fade 55→60 u.
- **PMREM** instanciado pero sin environment map en uso **[P]**; `CSS3DRenderer` presente sin instanciar.
- Snippets GLSL originales en la sección 14.

### 8.8 Tokens de easing y duración

**Easings (`js-analysis.json → eases`: `power2.out` ×16, `inOut3` ×7, `none` ×3, `power2.inOut` ×2, `inOut1` ×1):**

| Token | Definición | Equivalente CSS | Usos |
|---|---|---|---|
| `inOut1` | CustomEase `M0,0 C0.5,0 0.1,1 1,1` | `cubic-bezier(.5,0,.1,1)` | `a.link2::before` .4 s (CSS ×2, CSSOM + archivo); HUD hide .75 s |
| `inOut2` | `C0.56,0 0,1` | `cubic-bezier(.56,0,0,1)` | declarado, 0 usos |
| `inOut3` | `C0.6,0 0,1` | `cubic-bezier(.6,0,0,1)` | ×7: 6 entradas de tarjetas (2 s) + dolly (6 s). **Ease firma** |
| `inOut4` | `C0.4,0 -0.06,1` | `cubic-bezier(.4,0,-.06,1)` | declarado, 0 usos |
| `power2.out` | GSAP | ≈ `cubic-bezier(.33,1,.68,1)` | micro-interacciones .15 s, HUD show 1.5 s, jugadores remotos |
| `power2.inOut` | default del proyecto | ≈ `cubic-bezier(.65,0,.35,1)` | overlay 1 s, texto de tarjetas .75 s, `touchAmount`, duck de audio 1.35 s, cierres |
| `none` | lineal | `linear` | máscara de intro 4 s |
| Svelte `cubicInOut` | `t<.5?4t³:…` | ≈ `cubic-bezier(.65,0,.35,1)` | fade del loader |
| `power2.in`, `power3.out` | en JS | — | volumen de pasos; alpha del joystick/salto |
| GLSL | `power1InOut`, `power2Out`, `cubicInOut` | — | cielo, nubes, flowmap |

**Duraciones (`durations`: .15 ×12, 2 ×6, .5 ×3, .75 ×3, .25 ×2, 4 ×2, 750 ×2):**

| Categoría | Valor |
|---|---|
| Micro-interacción hover/press | **150 ms** power2.out |
| Salida rápida (panel/jugador remoto) | 250 ms |
| Pop de jugador remoto | 350 ms |
| Salida de toast / círculo de salto | 500 ms |
| Default GSAP | 600 ms |
| Fade de texto, HUD hide, fade del loader | 750 ms |
| Overlay de escena | 1 s |
| Duck de audio | 1.35 s |
| HUD show | 1.5 s |
| Entrada de tarjetas | **2 s** `inOut3` |
| Reveal de intro / `touchAmount` | 4 s |
| Dolly de cámara | **6 s** `inOut3` |
| Autocierre de toast | 10 s |
| Paso a "aburrido" | 60 s |

**Tokens de "física" (lerp por frame a 60 fps, aplicados como `1−(1−k)^ratio`):** parallax .035 · rotación cámara .075 · zoom .05 · pan .15 (móvil .175) · cámara sigue rumbo .03 / .025 · look-at .0125 · personaje pos/rot .4 · mezcla de animación .1 · giro .075 · damping velocidad .92 · remotos .625 · joystick aparición .25 / perilla .2 · inercia touch/rueda .95/.97.

### 8.9 Sonido
**Sí hay audio** (WebAudio vía `THREE.AudioListener` + `THREE.Audio`; `hero.json → capHook.audioContexts: 0` porque el contexto se crea con el primer gesto) [C]:
- **Archivos precargados** (`assets/audio/`): `song.mp3` (loop, vol .5), `forest.mp3` y `beach.mp3` (ambientes en loop), `footsteps.mp3` (loop de pasos), `click1.mp3` (one-shot, vol .25).
- **Arranque:** listeners en `body click`, `touch_end` y `keydown`; el primer gesto crea el listener con master 0, hace `resume()`, **quita el mute automáticamente** (estado inicial: muted), arranca todos los loops a la vez a volumen 0 (sincronía) y sube el master a **.25** con `setTargetAtTime(τ=1 s)` cuando la intro permite sonar (t0+1.5 s). La **rueda no desbloquea** el audio (el icono sigue muteado en los 28 pasos desktop); en móvil el primer toque sí (`mobile-scroll-01.jpg`).
- **Mezcla por frame (`updatePlayerPosition`):** `a = fit(x, 35, 65, 0, 1)` → bosque = `1−a`, playa = `a` (crossfade espacial de 30 u; la pista en 0 se pausa); canción `.5 × multiplicador`; pasos = `power2.in(fit(velH, .001, .05, 0, 1))` solo en piso, re-sincronizados con el reloj de GSAP.
- **Ducking:** abrir Info → multiplicador **.4** (1.35 s power2.inOut); cerrar → 1.
- **Toggle:** master 0 (τ .25 s) / .25 (τ .5 s); icono cambia al instante. **Pestaña oculta:** master→0 (τ .5 s); al volver → .25 (τ 2 s).
- Sin audio posicional 3D: la espacialidad es solo el crossfade por X. El sondeo corre con `--mute-audio` **[NV auditivo]**.

---

## 9. Componentes (inventario y especificaciones)

### 9.1 Ficha del HUD (`.button.svelte-j3ei05` + `.interactive.svelte-q6veeq`)
- **Anatomía:** 32×32, `border-radius:5px`, `#F9EFDC`, `transform:rotate(10deg)`, `box-shadow:2px 2px 0 #716C66`, `margin-bottom:16px` (12 en ≤1200). Dentro, un `div.interactive` absoluto 100 % con `tabindex="0"` recibe los eventos; el icono va contra-rotado −10°. La caja rotada mide ~37.1×37.1 [C].
- **Estados:** hover (solo mouse) `scale 1.1`; press `x:2,y:2` + sombra a 0; release regresa (todo .15 s power2.out); foco con teclado `outline:3px solid #5D5A57; outline-offset:4px` (sin foco por mouse); `cursor:pointer`, `user-select:none`, `-webkit-tap-highlight-color:transparent`. `will-change: transform, boxShadow`.
- **Variantes:** *sonido* (dos iconos: muteado `left:4px` / activo `.sound2` `left:8px`), *color* (muestra 18×18, `margin:7px`, radio 2, −16°), *info* ("i", 22×22 en top 6 / left 5).
- **Receta (original):**
```css
.chip { --chip:#f9efdc; --ink:#716c66;
  inline-size:32px; aspect-ratio:1; border-radius:5px; background:var(--chip);
  box-shadow:2px 2px 0 var(--ink); rotate:10deg; cursor:pointer;
  transition:scale .15s cubic-bezier(.33,1,.68,1), translate .15s cubic-bezier(.33,1,.68,1), box-shadow .15s; }
.chip > svg { rotate:-10deg; }                    /* el icono queda derecho */
.chip:hover  { scale:1.1; }
.chip:active { translate:2px 2px; box-shadow:0 0 0 var(--ink); }
.chip:focus-visible { outline:3px solid #5d5a57; outline-offset:4px; }
```

### 9.2 Contador de secretos (`nav .cnt`)
"N/5" en Stylish 33/27 px, `#F9EFDC` + `text-shadow 2px 2px 0 #716C66`, `letter-spacing −.05em`, `pointer-events:none`. Sube +1 al terminar la entrada del toast (evento `increaseEastersDiscovered`); se abre Congrats al **cerrarse** el toast que completa 5/5. Sin tween del número.

### 9.3 HUD / nav (contenedor)
`nav` absoluto top/right 35 (20), flex column, `align-items:center`, `touch-action:none`, inicia `display:none` + `translate(80px)` y entra con GSAP. `.inactive` quita pointer-events.

### 9.4 Tarjeta "papel apilado" (base de Info y toast)
- **Anatomía:** `.cnt` relativa con padding, que contiene `.bg-dark` y `.bg-light` absolutos 100 %, ambos `border-radius:5px`; luego `article` relativo (`max-width:600px`) y `.button-close`. Oculta: `.cnt` opacity .0001, hojas `scale(.001)`.
- **Info:** oscura `#BAB3A5` con `translate(10px,10px) rotate(1deg)`, clara `#F9F2E4`, padding 50/60 (≤1200: 64/26/40), margin 30 (20).
- **Toast:** oscura `#B5A997` con `translate(8px,8px) rotate(.5deg)`, clara `#FFF6E3`, padding 33/90/33/40 (≤1200: 28/65/28/30), margin 30.
- **Receta (original, versión CSS):**
```css
.paper { position:relative; padding:50px 60px; isolation:isolate; }
.paper::before, .paper::after { content:""; position:absolute; inset:0; border-radius:5px; }
.paper::before { background:#bab3a5; transform:translate(10px,10px) rotate(1deg); z-index:-2; }
.paper::after  { background:#f9f2e4; z-index:-1; }
```

### 9.5 Botón cerrar (`.button-close`)
32×32, radio 5, `rotate(10deg)`, fondo `#F5EEDE` (Info) / `#FAF2E2` (toast), `box-shadow 2px 2px #989389`; icono ✕ 18×18 en `top:9px; left:8px`, −10°, `#938D82`. Posición top/right 30 (24) en Info y 22 (15) en toast. Nace `.inactive` (sin pointer-events) hasta terminar la entrada.

### 9.6 Panel Info / Congrats (`GenericInfo`)
Capa 100 % con `.close-hit` (clic fuera = cerrar), tarjeta 9.4 y contenido `h1` + `p` desde un arreglo `{id, cnt}` (HTML, por eso el enlace va dentro de un `p`). Cierra con ✕, clic fuera o `Escape`. Efectos colaterales: lava la escena, oculta el HUD, congela controles, audio ×.4.

### 9.7 Toast de secreto (`Modal`)
Tarjeta 9.4 con un `p` y cerrar; autocierre 10 s; si ya hay uno visible, lo cierra primero (nunca dos a la vez).

### 9.8 Enlace de firma (`a.link2`)
`display:inline-block; padding-left:18px`, sin subrayado, `#989389`. `::before` barra 13×3 px (2 px ≤1200), radio 3, `#A19C92`, `top:50%`, `transform-origin:0 50%`; hover `scaleX(.65)` .4 s `cubic-bezier(.5,0,.1,1)`.
```css
.sign { position:relative; padding-left:18px; color:#989389; text-decoration:none; }
.sign::before { content:""; position:absolute; left:0; top:50%; inline-size:13px; block-size:3px;
  border-radius:3px; background:#a19c92; transform-origin:0 50%;
  transition:transform .4s cubic-bezier(.5,0,.1,1); }
.sign:hover::before { transform:scaleX(.65); }
```

### 9.9 Preloader
Ver 3.1: título de 2 líneas + spinner SVG (`circle r=29`, `viewBox 66`, `stroke-width 7`, `dasharray 187`, todo `#BDBCB8`).

### 9.10 Controles del jugador (dibujados en WebGL)
- **Táctil:** círculo de movimiento que aparece **donde pones el dedo** (joystick flotante, 75 px de arrastre = velocidad máxima; entra con escala .75→1 y alpha `power3.out`, lerp .25; perilla lerp .2, desplazamiento UV ×.35) y círculo de salto con tap de segundo dedo (disco blanco 15 % que se encoge en .5 s). `ShaderMaterial` + `controls/circles.png`, `renderOrder 99999`, sin depth [C en código / **NV visual**: no apareció en ninguna captura].
- **Mouse:** steering desde (0,−.45), 200 px = máx; clic derecho corto = salto.
- **Teclado:** WASD/flechas + Space. **Gamepad:** stick izquierdo (deadzone `smoothstep(.15,.25)`) + botón 0.

### 9.11 Selector de color
Es la ficha 2: personalización como microinteracción (un clic cambia matiz + piel; en multijugador los demás ven tu `seed`).

### 9.12 Lo que NO existe (útil para la skill)
Menú hamburguesa, menú desktop, CTAs, formularios/newsletter, banner de cookies (no hay `desktop-hero-clean.jpg`), toggle de idioma, marquees, sliders, tarjetas de proyecto, indicador de scroll, cursor custom y footer [C].

---

## 10. Responsive y móvil

- **Misma estructura y misma experiencia WebGL completa** (no hay versión simplificada): mismos shaders y misma intro. No se oculta ni reordena nada; **no hay menú hamburguesa** (`mobile.json → menu.found:false`).
- **Cambios por `@media (max-width:1200px)`** (único breakpoint) [C]: HUD 35→20 px, paso entre fichas 48→44 px (margin 16→12), contador 33→27; Info padding 50/60→64/26/40, margin 30→20, h1 45→32, p 30→25, guion 3→2 px, cerrar 30→24; toast `bottom` 15→0, padding 33/90/33/40→28/65/28/30, texto 30→23, cerrar 22→15.
- **Encuadre 3D:** FOV vertical fijo 45° → en retrato el FOV horizontal ronda ~23°: el niño se ve más grande (~34 % del alto, y≈372–655 de 839) y la calle más cerrada (`shots/mobile-hero.jpg` vs `desktop-hero.jpg`). En horizontal (915×412) el encuadre se abre y el HUD queda en 20/20 (`probes/mobile-ui/m-landscape.jpg`, visto).
- **Cámara:** sin parallax vertical (`displacement.position.y = 0`), pan lerp .175; con el dedo puesto, el parallax horizontal sigue al dedo y al soltar vuelve al centro a media velocidad.
- **Gestos:** `touch-action:none` en html/body/nav; un dedo = joystick flotante, tap (<.75 s, <15 px) = salto; segundo dedo = salto + disco. Hasta que arranca el audio se deja pasar el `touchstart` por defecto (para que el gesto cuente como desbloqueo) y luego se hace `preventDefault`.
- **Hover:** desactivado en touch (filtro por `pointerType`).
- **Audio móvil:** el primer toque desbloquea y el icono pasa a "bocina activa" desde `mobile-scroll-01.jpg`.
- **Rendimiento móvil:** CSM estático 4096² (vs 8192²), `csmLODLevel 1` en iPhones viejos, DPR ≤1.5 adaptativo (mín. multiplicador .7). Clases en `<html>`: `en mobile android chrome`.
- **Viewport:** `width=device-width, initial-scale=1.0, shrink-to-fit=no, minimal-ui, viewport-fit=cover` (lo reescribe JS). No usa `env(safe-area-inset-*)` → en notch horizontal el HUD de 20 px podría quedar bajo el recorte **[P/NV]**.
- Las capturas táctiles de Playwright mandan `pointerType:"mouse"` en parte; por eso el joystick no se vio.

---

## 11. Páginas interiores

**No aplica: no hay páginas interiores** (`inner-pages.json = []`, `links.json = []`, no existen `sheet-inner*.jpg` ni `sheet-transition.jpg`, `sitemap.xml` vacío). Las "plantillas" son capas sobre la misma escena:

| Plantilla | Contenido | Diferencia con la escena base |
|---|---|---|
| Panel genérico (About y Congrats) | h1 + 1–3 párrafos HTML + firma opcional | Lava la escena al 90 %, oculta HUD, congela controles, audio ×.4 |
| Toast | 1 párrafo + ✕ | No bloquea; autocierre 10 s; sube el contador |
| Loader | título + spinner | Pantalla crema antes de la escena |
| Unsupported | 1 línea | Sustituye toda la app si no hay WebGL2 |

La "transición" entre ellas es la coreografía de apertura/cierre de 8.6 y el revelado de 8.1.

---

## 12. Stack técnico y arquitectura front

| Tecnología | Evidencia | Confianza |
|---|---|---|
| **Vite** (code-splitting, `[name]-[hash8]`) | `index-a62100c2.js`: polyfill `modulepreload` + `import("./App3D-baa90e0a.js")` con deps | Confirmado |
| **CSR puro** | `raw.html`: `<body></body>` vacío + 1 script module | Confirmado |
| **Svelte 3** | clases `svelte-e6rgqj / j3ei05 / q6veeq / 1ska45j / 183noqb`, `SvelteComponent`, `binding_callbacks`, keyframes `__svelte_<hash>_0` en `capIntro`; sin `window.__svelte` (v4+) | Confirmado (3.x probable) |
| **three.js r148** | `REVISION="148"` en App3D y en el worker BVH | Confirmado |
| **WebGL2 obligatorio** | componente `Unsupported`; UBO `Global` en todos los shaders | Confirmado |
| **Framework propio sobre three** | `global$2`, `threeutils`, `events` (bus), `client` (UAParser), `math`, `scene`, `followCamera`, `followCSMLight`, `LODExtended`, `characterSkinnedMesh`, `collisionPhysics`, `controls`, `circles`, `audioController`, `MicroRealmConnection` | Confirmado |
| **postprocessing (pmndrs) v6.29.2** | string de versión; solo `EffectComposer` + `SMAAEffect` (HIGH, `EdgeDetectionMode.COLOR`) | Confirmado |
| **GSAP 3.11.3 + CSSPlugin + CustomEase** | `CustomEase.version`, `registerPlugin`, `gsap.config({force3D:true})`, `gsap.defaults({ease:"power2.inOut", duration:.6, overwrite:"auto"})`; `gsap.ticker` = reloj del render | Confirmado |
| **4 CustomEase** | `create("inOut1", "M0,0 C0.5,0 0.1,1 1,1")`, `inOut2 C0.56,0 0,1`, `inOut3 C0.6,0 0,1`, `inOut4 C0.4,0 -0.06,1` (grep literal en App3D) | Confirmado |
| **GPUComputationRenderer** | clase homónima + shaders #5–8 (`tVelocities`, `tPositions`) | Confirmado |
| **three-mesh-bvh** | `MeshBVH`, `shapecast`; worker de ~105 KB que serializa el BVH del `collider.bin` | Confirmado |
| **DRACOLoader + `.bin` propio** | cabecera ASCII 10 B + JSON + Draco; `draco_wasm_wrapper.js` + `.wasm`; pool de 4 workers | Confirmado |
| **KTX2Loader / Basis** | `basis_transcoder.js/.wasm`, pool de 4 workers; texturas `.ktx2` | Confirmado |
| **ImageBitmap en worker** | 4 blobs `fetch → createImageBitmap(flipY)` | Confirmado |
| **WebAudio vía three** | `AudioListener`/`Audio`; 5 mp3; sin Howler | Confirmado |
| **Multijugador propio** | `new WebSocket(url,"permessage-deflate")`, protobufjs, `updateRate 35` ms, `pingRate 30`, `inactiveDisconnect`, servidor `wss://…run.app` (Cloud Run), `roomPrefix:"summer"`; no hay WS en `network.json` | Confirmado en código; en vivo **NV** |
| **ua-parser-js** | `UAParser`; clases `en desktop linux chrome` / `en mobile android chrome` | Confirmado |
| **Input propio** | módulo `touches` (Pointer Events, 2 dedos, `setPointerCapture`), `wheel`, `keys`, Gamepad API | Confirmado |
| **Cloudflare** (hosting/CDN) | `network.json → hosts` (`static.cloudflareinsights.com`), `robots.txt` con content-signals de Cloudflare; B reportó `server: cloudflare`, `cf-cache-status: HIT` (mi `curl -I` no devolvió salida; no reverificado) | Cloudflare confirmado; **Pages probable** |
| **Cloudflare Web Analytics** | `beacon.min.js` + XHR `/cdn-cgi/rum` | Confirmado |
| **CMS** | ninguno: el copy está hardcodeado en componentes Svelte | Confirmado |
| **Debug residual** | CSS de **Tweakpane** (`.tp-dfwv`) inline, stubs `addToGui()`/`addToSpector()` vacíos; sin JS de Tweakpane | Confirmado |

**Falsos positivos de `summary.json → libs` descartados:**
- **ScrollTrigger:** solo el hook interno del core de GSAP (`_scrollTrigger`); nunca se registra. Sin scroll.
- **Swup:** coincidencia "SWUp" dentro de un blob base64 (worker incrustado). Sin router.
- **jQuery:** es el chequeo `i.jQuery||i.Zepto` de ua-parser-js.
- **Contentful:** string dentro del beacon de Cloudflare.
- **three.js version / GSAP version:** reales (r148 / 3.11.3).
- **CubeTexture/Env (PMREM):** instanciado, sin environment map en uso **[P]**.
- **Lenis, Locomotive, Barba, Taxi, SplitText, Motion, R3F:** 0 coincidencias. **CSS3DRenderer:** existe sin instanciar.

**Arquitectura:** `index.js` (loader) → `App3D.js` (UI Svelte + mundo) → workers (Draco/KTX2/ImageBitmap/BVH). Bus de eventos (`events.emit("webgl_audio_play_sound", …)`) desacopla UI Svelte del motor 3D. Bucle único en `gsap.ticker` que emite `webgl_prerender/render/postrender`. Estado del juego mínimo: contador y panel abierto en Svelte.

---

## 13. Rendimiento, accesibilidad y SEO

### 13.1 Rendimiento (`network.json → perf`, `console.json`)
| Métrica | Valor |
|---|---|
| DOMContentLoaded / load | **721 ms / 3,792 ms** |
| Recursos / transferido | **82 / 8,044 KB** (≈15.7 MB decodificados) |
| Requests por tipo | fetch 84, script 16 (13 blobs de workers), css 1, font 1, xhr 1, document 1 |
| JS principal | `App3D` 1,502,870 B (≈473 KB comprimido, según B), `index` 14 KB, beacon CF 32 KB |
| Fuente | `Stylish-Regular.woff2` 957 KB (sin subset) |
| Texturas pesadas | `clouds_top-highq.png` 3.0 MB + `.ktx2` 1.2 MB + versión base 217 KB (misma nube en 3 versiones); `masks.png` 1.9 MB |
| Audio | 3.1 MB precargados aunque nunca se active el sonido |
| Shaders | 57 fuentes (≈28 programas) compiladas al inicio |
| Consola | 1 warning (`GPU stall due to ReadPixels`, probable test `checkFloatRenderTarget`); 0 errores |

**Optimizaciones presentes [C en código]:** code-splitting; decodificación fuera del hilo principal (Draco, Basis, ImageBitmap, BVH); **texturas progresivas** (KTX2 liviana → HQ al terminar la intro); instancing por parches con frustum culling por parche, LOD 30/50 u, pasto oculto >55 u, `far 175` y niebla que oculta el corte; sombra estática horneada + dinámica pequeña; **Adaptive DPR**; animaciones de secretos/remotos solo cerca; UBO global; bucle único frame-rate independiente. **Mejoras evidentes:** subsetear la fuente, no precargar audio hasta el primer gesto, no duplicar la textura de nubes.

### 13.2 Accesibilidad
- **Landmarks:** solo `<nav>`; sin `<main>/<header>/<footer>`. En exploración no hay ningún heading visible (el `h1` del loader se destruye; el del panel está `display:none`).
- **Botones = `div` con `tabindex="0"`**, sin `role="button"`, sin `aria-label`, SVG sin `<title>`: 3 elementos enfocables sin nombre. Cero `aria-*`/`role` en el bundle [C].
- **Teclado:** Tab llega a las fichas con foco visible (3 px `#5D5A57`, offset 4), Enter activa, Escape cierra Info, WASD/Space juegan. Gamepad soportado.
- **Movimiento:** **no respeta `prefers-reduced-motion`** (0 coincidencias en CSS/JS; `reducedMotion: []`); intro de ~10 s sin salto, shake y parallax constantes, viento y pájaros siempre.
- **Audio:** arranca muteado pero **se auto-activa con el primer clic/tecla/toque** aunque ese gesto no fuera para el sonido; hay toggle visible y se silencia al cambiar de pestaña.
- **Contraste:** texto de paneles 2.7–3.1:1 (falla AA); ver 6.6.
- **Canvas:** sin alternativa textual; Shadow DOM cerrado.
- Si la ventana pierde foco/visibilidad se sueltan todas las teclas (`_endInteraction`).

### 13.3 SEO y metadatos (`raw.html`, `hero.json → meta`)
`<html lang="en">`, `<title>Summer Afternoon</title>`, description "A WebGL experiment by Vicente Lucendo." (7 palabras), Open Graph completo (`og:title/description/type website/locale en_US/image …/assets/images/social.jpg/url`), Twitter `summary_large_image`. **Sin** canonical, JSON-LD, theme-color ni manifest. Favicons PNG 32/16. Body vacío en el HTML del servidor: todo el texto lo inyecta JS. `robots.txt` administrado por Cloudflare con content-signals (`search=yes`, `ai-train=no`) y bloqueo de varios crawlers de IA → **usar el sitio solo como referencia**, sin copiar assets.

---

## 14. Cómo replicarlo (receta paso a paso)

### 14.1 Stack recomendado
- **Vite + TypeScript**, **three.js ≥ r150** (ESM), **GSAP 3 + CustomEase** (reloj único), UI en **Svelte/Vue/Vanilla** (la UI es trivial; Vanilla basta), **postprocessing** solo para SMAA (o `FXAA` si no quieres la dependencia), **three-mesh-bvh** para colisión, **KTX2Loader + DRACOLoader** con workers, **WebAudio** directo. Fuente: Stylish subseteada (o Gowun Dodum).
- Arte: modelos low-poly con **vertex attribute de fila de rampa** (0–99) y una `ramps.png` pintada a mano; LUT 3D `.cube` → KTX2/PNG 3D.

### 14.2 Estructura de proyecto
```
src/
  main.ts            // loader DOM → import() dinámico de app
  app/
    renderer.ts      // WebGLRenderer, DPR adaptativo, bucle en gsap.ticker
    post.ts          // RT de escena + triángulo final (LUT, reveal, lavado) + SMAA
    world/           // terreno, props instanciados por parches, cielo, mar, pájaros
    materials/       // uber-shader toon por rampas, pasto, cielo, mar
    player/          // controles, cápsula+BVH, animaciones, cámara de seguimiento
    audio.ts         // WebAudio por zonas + ducking
    net.ts           // WebSocket opcional
  ui/                // HUD, Panel, Toast, Interactive (pointer/keyboard)
  styles/tokens.css
public/assets/{geometries,textures,audio,fonts}
```

### 14.3 Orden de construcción
1. Tokens CSS + `html,body{overflow:hidden;touch-action:none}` + capas absolutas (sección 4).
2. Loader Svelte/DOM (título 50 px + spinner 2.5 s) y `import()` de la app 3D.
3. Renderer + bucle en `gsap.ticker` con `ratio` limitado a 5.
4. Escena mínima: terreno + calle + 3 casas con **material toon por rampa** y sombra direccional que sigue al jugador.
5. Personaje: cápsula vs BVH, controles (teclado → mouse → touch), cámara perezosa con parallax y shake.
6. Pase final: render target + triángulo con LUT + reveal por máscara + lavado (R1).
7. UI de papel (HUD + tarjetas) con la coreografía `inOut3` y ducking (R5).
8. Audio por zonas (R6). Luego sombras de nubes, niebla HSV, pasto, viento, pájaros GPGPU.
9. Secretos por proximidad + toast + Congrats.
10. Adaptive DPR, LOD/instancing, texturas progresivas; opcional multijugador.
11. Accesibilidad que el original no tiene: `role="button"`+`aria-label`, `prefers-reduced-motion` (saltar intro, apagar shake/parallax), subtítulo textual del canvas.

### 14.4 Snippets originales (valores medidos)

**R1 — Intro: reveal "luma matte" en espiral + dolly + HUD**
```js
import * as THREE from 'three';
import { gsap } from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
gsap.registerPlugin(CustomEase);
CustomEase.create('inOut1', 'M0,0 C0.5,0 0.1,1 1,1');
CustomEase.create('inOut3', 'M0,0 C0.6,0 0,1 1,1');

const finalMat = new THREE.ShaderMaterial({
  uniforms: {
    tScene: { value: rt.texture },                       // render target de la escena
    tMask: { value: maskTexture },                       // espiral en grises, blanca al centro
    uPaper: { value: new THREE.Color('#fffdf8') },
    uOverlay: { value: new THREE.Color('#fff9ee') },
    uProgress: { value: 0 }, uWash: { value: 0 },
    uRes: { value: new THREE.Vector2(innerWidth, innerHeight) },
  },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,
  fragmentShader: `
    uniform sampler2D tScene, tMask; uniform vec3 uPaper, uOverlay; uniform float uProgress, uWash; uniform vec2 uRes;
    varying vec2 vUv;
    void main(){
      vec3 scene = texture2D(tScene, vUv).rgb;                       // (aquí iría tu LUT 3D)
      vec2 m = (vUv - .5) * (uRes / max(uRes.x, uRes.y));            // "contain" sobre el lado mayor
      m = m / (1. + uProgress) + .5;                                 // zoom-in 1x → 2x
      float th = mix(1.002, -.002, uProgress);                       // umbral barre de 1 a 0
      float reveal = smoothstep(th, th + .002, texture2D(tMask, m).r); // borde casi duro
      vec3 col = mix(uPaper, scene, reveal);
      col = mix(col, uOverlay, uWash * .9);                          // paneles: lavado crema 90 %
      gl_FragColor = vec4(col, 1.);
    }`,
  depthTest: false, depthWrite: false,
});
// triángulo a pantalla completa: posiciones (-1,-1) (3,-1) (-1,3), uv (0,0) (2,0) (0,2)

export function playIntro(cam, controls) {
  gsap.timeline()
    .to('#loader > *', { opacity: 0, duration: .75, ease: 'power2.inOut' })
    .add(() => document.getElementById('loader').remove(), '+=.25')
    .add('reveal')
    .to(finalMat.uniforms.uProgress, { value: 1, duration: 4, ease: 'none' }, 'reveal')
    .fromTo(cam, { zoomExtra: 12 }, { zoomExtra: 0, duration: 6, ease: 'inOut3' }, 'reveal')
    .fromTo(cam, { parallax: 0 }, { parallax: 1, duration: 4 }, 'reveal+=4')
    .add(() => controls.enable(), 'reveal+=1.5')
    .fromTo('#hud', { x: 80, display: 'flex' }, { x: 0, duration: 1.5, ease: 'power2.out' }, 'reveal+=2.5');
}
```
Máscara procedural si no tienes la textura (renderízala una vez a un RT de 1024² y úsala como `tMask`):
```glsl
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<5;i++){ v+=a*vnoise(p); p*=2.03; a*=.5; } return v; }
float swirlMask(vec2 uv){ vec2 p=uv-.5; float r=length(p);
  float ang=atan(p.y,p.x)+r*9.;                         // torsión en espiral
  float arms=.5+.5*sin(ang*3.);                         // 3 brazos
  float n=fbm(p*5.+vec2(cos(ang),sin(ang))*.8);
  return clamp(1.-r*1.55+(arms-.5)*.22+(n-.5)*.25, 0., 1.); }
```

**R2 — Cámara de tercera persona: seguimiento perezoso + parallax + shake**
```js
const k60 = (k, ratio) => 1 - Math.pow(1 - k, ratio);            // lerp calibrado a 60 fps
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export class FollowCam {
  constructor(cam, player) { this.cam = cam; this.p = player; this.dist = Math.hypot(1, 5.75);
    this.phi = Math.acos(1 / this.dist); this.theta = 0; this.goal = 0; this.zoomExtra = 0; this.parallax = 0;
    this.ptr = new THREE.Vector2(); this.par = new THREE.Vector2();
    addEventListener('pointermove', e => this.ptr.set(e.clientX/innerWidth*2-1, 1-e.clientY/innerHeight*2)); }
  update(ratio, t) {
    this.goal += wrap(this.p.yaw + Math.PI - this.goal) * k60(this.p.moving ? .03 : .025, ratio);  // se acomoda detrás
    this.theta += wrap(this.goal - this.theta) * k60(.075, ratio);
    const tx = -.075 * Math.PI/2 * this.ptr.x * this.parallax;                // ±6.75°
    const ty = (matchMedia('(pointer:coarse)').matches ? 0 : -.05) * Math.PI/2 * this.ptr.y * this.parallax; // ±4.5°
    this.par.x += (tx - this.par.x) * k60(.035, ratio); this.par.y += (ty - this.par.y) * k60(.035, ratio);
    const r = this.dist + this.zoomExtra, th = this.theta + this.par.x;
    const ph = THREE.MathUtils.clamp(this.phi + this.par.y, .25, Math.PI - .25);
    const tgt = this.p.position.clone().add(new THREE.Vector3(0, 1.1, 0));
    this.cam.position.set(tgt.x + r*Math.sin(ph)*Math.sin(th), tgt.y + r*Math.cos(ph), tgt.z + r*Math.sin(ph)*Math.cos(th));
    const sway = Math.sin(t*.26)*.08*this.parallax*r;                          // shake lento (promedia varios senos en el real)
    this.cam.lookAt(tgt.x + sway, tgt.y + Math.sin(t*.31+1.7)*.08*this.parallax*r, tgt.z);
  }
}
```
Añade colisión de cámara (raycast objetivo→cámara; si pega, `r = max(radioCápsula·1.25, hit·.9)`).

**R3 — Shading "cozy toon": rampa por material + sombras de nubes + niebla HSV**
```glsl
uniform sampler2D tRamp, tClouds; uniform vec3 uLightDir; uniform float uTime;
varying vec3 vNormal, vWorld; varying float vViewDist, vRampRow;     // vRampRow: atributo por vértice 0..99
float shadowFactor();                                                // tu lectura del shadow map (0..1)
void main(){
  float sh  = smoothstep(.1, .9, shadowFactor());                    // sombra de borde limpio
  float lit = (dot(normalize(vNormal), uLightDir) * .5 + .5) * sh;
  vec3 col  = texture2D(tRamp, vec2(lit, 1. - (vRampRow + .5) / 100.)).rgb;   // gradient map por material
  vec2 a = vWorld.xz*.003 + uTime*vec2(.0035,.0070), b = vWorld.xz*.003 + uTime*vec2(-.0031,.0038) + 17.3;
  col *= mix(.7, 1., smoothstep(.2, .9, texture2D(tClouds,a).r * texture2D(tClouds,b).r)); // sombras de nubes
  vec3 hsv = rgb2hsv(col); float f = clamp((vViewDist - 40.) / 260., 0., 1.);               // niebla HSV 40→300 u
  hsv.y = mix(hsv.y, .3, f); hsv.z = mix(hsv.z, .6, f);
  gl_FragColor = vec4(hsv2rgb(hsv), 1.);
}
```
Ropa del jugador posterizada: `hsv2rgb(vec3(hue, .4, .2 + floor(lit*2.99)*.3))`.

**R4 — Pasto instanciado (billboard + viento + se aparta)**
```glsl
// vertex: InstancedMesh de planos; aRand por instancia; solo se mueven las puntas (step(.1, position.y))
float tip = step(.1, position.y);
w.xz += windNoise(root, uTime) * (.1 + .2*aRand.x) * tip;
vec3 d = w - uCharPos; float radius = clamp(uCharSpeed/.01, 0., 1.) * 1.25;
w.xz += normalize(d.xz + 1e-5) * (1. - clamp(length(d)/max(radius,1e-3), 0., 1.)) * 15. * uCharSpeed * tip;
vFade = smoothstep(60., 55., -mv.z);                                  // fade 55 → 60 u
// fragment: atlas de 8 mechones; a = pow(t.a, 5.) * vFade; if (a < .01) discard;
```
Divide las instancias en parches de ~25 u (≤500) para frustum culling.

**R5 — UI de papel: fichas con sombra dura + tarjetas en cascada**
```js
function paperPress(el, ink = '#716c66') {
  const to = v => gsap.to(el, { ...v, duration: .15, ease: 'power2.out' });
  el.addEventListener('pointerenter', e => e.pointerType === 'mouse' && to({ scale: 1.1 }));
  el.addEventListener('pointerleave', e => e.pointerType === 'mouse' && to({ scale: 1 }));
  el.addEventListener('pointerdown',  () => { to({ x: 2, y: 2, boxShadow: `0 0 0 ${ink}` }); sfx('click', .25); });
  const up = () => to({ x: 0, y: 0, boxShadow: `2px 2px 0 ${ink}` });
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
}
function openCard(card) {
  controls.disable();
  gsap.to('#hud', { x: 80, duration: .75, ease: 'inOut1', onComplete: () => gsap.set('#hud', { display: 'none' }) });
  gsap.to(finalMat.uniforms.uWash, { value: 1, duration: 1, ease: 'power2.inOut' });
  gsap.to(mix, { duck: .4, duration: 1.35 });
  const q = s => card.querySelector(s);
  gsap.timeline().set(card, { opacity: 1 })
    .fromTo(q('.shade'), { scale: 0, rotation: -40, x: 10, y: 10 }, { scale: 1, rotation: 1, duration: 2, ease: 'inOut3' }, .2)
    .fromTo(q('.sheet'), { scale: 0 }, { scale: 1, duration: 2, ease: 'inOut3' }, .35)
    .fromTo(q('.close'), { scale: 0 }, { scale: 1, duration: 2, ease: 'inOut3' }, .95)
    .fromTo(q('article'), { opacity: .001 }, { opacity: 1, duration: .75 }, 1.5);
}
```
Toast: misma cascada con `rotation −40 → .5`, `x/y 8`, `#b5a997`/`#fff6e3`, sin lavado, autocierre a 10 s y `opacity→.001` en .5 s.

**R6 — Audio por estado (WebAudio)**
```js
const ctx = new AudioContext(), master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
const mix = { duck: 1 }, VOL = .25;
function updateMix(playerX, speed, onFloor) {                       // cada frame
  const beach = THREE.MathUtils.clamp((playerX - 35) / 30, 0, 1);   // crossfade de 30 u
  tr.song.g.gain.value = .5 * mix.duck;
  tr.forest.g.gain.value = (1 - beach) * mix.duck; tr.beach.g.gain.value = beach * mix.duck;
  const s = THREE.MathUtils.clamp((speed - .001) / .049, 0, 1);
  tr.steps.g.gain.value = onFloor ? s*s*s : 0;                       // power2.in
}
// primer gesto: ctx.resume(); arrancar TODOS los loops a la vez a 0; master.gain.setTargetAtTime(VOL, now, 1)
// mute: setTargetAtTime(0, now, .25) / (VOL, now, .5); pestaña oculta → 0 (τ .5) y regreso → VOL (τ 2)
```

**R7 — Controles relativos a cámara** (teclado + steering de mouse + joystick flotante)
```js
const ACC = .005, DAMP = .92, JUMP = .2, G = -.009832;               // por frame a 60 fps → ~3.45 u/s
function stepPlayer(ratio, camYaw, input) {                           // input: Vector2 normalizado (x der., y adelante)
  const fwd = new THREE.Vector3(Math.sin(camYaw), 0, Math.cos(camYaw)), right = new THREE.Vector3(-fwd.z, 0, fwd.x);
  vel.addScaledVector(fwd, input.y*ACC*ratio).addScaledVector(right, input.x*ACC*ratio);
  if (!onFloor) vel.y += G * ratio;
  vel.multiplyScalar(Math.pow(DAMP, ratio));
  // aquí: cápsula vs BVH, 3–4 substeps; luego girar hacia la velocidad con lerp .075
}
// mouse presionado: steer = ((x - W*.5)/200, (H*.725 - y)/200) ; táctil: (dx/75, -dy/75) ; clamp longitud 1
// tap = pointerup < 750 ms y < 15 px → salto ; clic derecho < .5 s → salto
```

**R8 — Adaptive DPR**
```js
// cada 0.5 s promedia FPS; tras 2 s de espera decide cada 4 s: <30 fps → mult -.1 (mín .7); ≥60 fps → +.1 (máx 1);
// 4 cambios de sentido ("ping-pong") apagan el sistema. Si mult < .9 → shadow map dinámico a la mitad.
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5) * mult);
```

**Flowmap de 2 fases (cielo que "respira")** y **espuma por umbral de ruido (mar)**: ver patrón `shader-gradiente-noise` en la sección 16; idea: dos muestras con fases desfasadas medio ciclo y mezcla `cubicInOut(|2·fract−1|)`; espuma = producto de tres `step(.1, sineNoise(p·escala + t·vel))` con velocidades .6/1.1/1.05.

---

## 15. Design tokens

```css
:root {
  /* — Color (UI) — */
  --paper:#FFFDF8;        --wash:#FFF9EE;       --loader-ink:#BDBCB8;
  --chip:#F9EFDC;         --chip-ink:#716C66;   --focus:#5D5A57;
  --card-sheet:#F9F2E4;   --card-shade:#BAB3A5;
  --toast-sheet:#FFF6E3;  --toast-shade:#B5A997;
  --title:#8D8981;        --text:#989389;       --dash:#A19C92;
  --close-ink:#938D82;    --close-bg-info:#F5EEDE; --close-bg-toast:#FAF2E2; --swatch-default:#F0EADE;
  /* texto accesible sugerido (no del sitio): ≈4.06:1 sobre --card-sheet */
  --text-a11y:#7A766E;

  /* — Color (escena, en pantalla, referencia) — */
  --sky-zenith:#54A4E1; --sky-haze:#CAE4EF; --cloud-lit:#FFE4B5; --cloud-shade:#A3CBE7;
  --asphalt:#ADB5B6;    --shadow-cool:#5F6364; --grass:#75A58C; --foliage:#3C876C; --roof-coral:#EA927A;
  --hemi-sky:#33434F;   --hemi-ground:#737575;
  /* personaje: matiz aleatorio, S=.4 L=.3 en lineal ≈ hsl(h 25% 57%) */

  /* — Tipografía — */
  --font: "Stylish", sans-serif;           /* única familia, peso 400 */
  --fs-loader:50px;  --lh-loader:.8em;     /* fallback: 42px / .95em */
  --fs-h1:45px;      --fs-p:30px;  --fs-toast:30px;  --fs-count:33px;
  --lh:1em;          --ls:-.03em;  --ls-count:-.05em;
  --block-gap:1.3em;
}
@media (max-width:1200px){ :root{ --fs-h1:32px; --fs-p:25px; --fs-toast:23px; --fs-count:27px; } }

:root {
  /* — Espaciado / geometría — */
  --hud-offset:35px;      --hud-gap:16px;       /* ≤1200: 20px / 12px */
  --chip-size:32px;       --chip-rot:10deg;     --chip-shadow:2px 2px 0;
  --radius:5px;           --radius-swatch:2px;  --paper-shift:10px; --paper-rot:1deg; /* toast: 8px / .5deg */
  --card-pad:50px 60px;   --card-margin:30px;   /* ≤1200: 64px 26px 40px / 20px */
  --toast-pad:33px 90px 33px 40px;              /* ≤1200: 28px 65px 28px 30px */
  --measure:600px;        --bp:1200px;
  --focus-ring:3px solid var(--focus); --focus-offset:4px;

  /* — Easings — */
  --ease-inout1:cubic-bezier(.5,0,.1,1);        /* CustomEase inOut1 */
  --ease-inout2:cubic-bezier(.56,0,0,1);
  --ease-inout3:cubic-bezier(.6,0,0,1);         /* ease firma */
  --ease-inout4:cubic-bezier(.4,0,-.06,1);
  --ease-out:cubic-bezier(.33,1,.68,1);         /* ≈ power2.out */
  --ease-inout:cubic-bezier(.65,0,.35,1);       /* ≈ power2.inOut / cubicInOut */

  /* — Duraciones — */
  --dur-press:.15s; --dur-fast:.25s; --dur-pop:.35s; --dur-link:.4s; --dur-toast-out:.5s;
  --dur-text:.75s;  --dur-overlay:1s; --dur-duck:1.35s; --dur-hud-in:1.5s;
  --dur-card:2s;    --dur-reveal:4s;  --dur-dolly:6s;   --toast-ttl:10s; --idle-bored:60s;
  --stagger-card:.2s .35s .95s 1.5s;            /* sombra → hoja → cerrar → texto */

  /* — Z-index: el sitio NO declara z-index; el apilado es el orden del DOM — */
  --z-webgl:auto; --z-toast:auto; --z-info:auto; --z-hud:auto;  /* sugerido si hiciera falta: 0 / 10 / 20 / 30 */
}
```

---

## 16. Patrones reutilizables para skills

- `preloader-logo-reveal` — título de 2 líneas en gris apagado + spinner Material (rotación 2.5 s linear + dash ease-in-out) sobre el color papel; sale con fade de 750 ms y +250 ms de espera (3.1).
- `shader-displacement-imagen` — revelado de escena con máscara de luminancia en espiral (`tIntro`), umbral casi duro (margen .001), zoom 1→2×, 4 s lineal; un triángulo a pantalla completa mezcla `#FFFDF8` con la escena (3.2, 8.1).
- `hero-3d-interactivo` — mundo 3D de tercera persona como hero permanente: cámara perezosa que se acomoda detrás del personaje, parallax de mouse ±6.75°/±4.5° y shake de mano (8.2).
- `drag-para-explorar` — mantener presionado y arrastrar dirige al personaje; en touch, joystick flotante que aparece bajo el dedo (75 px = máx) (9.10).
- `lut-3d-grading` (nuevo) — gradación global con LUT 3D tetraédrica (`lut.CUBE_1.LUT.ktx2`, 575 KB, intensidad 1) aplicada en el triángulo final antes del reveal/lavado; unifica la paleta de toda la escena (8.7).
- `contador-coleccionables` (nuevo) — contador "N/5" en el HUD con sombra dura, que sube al terminar la entrada del toast y dispara Congrats al cerrar el último (9.2).
- `tipografia-unica-un-peso` (nuevo) — una sola familia/peso (Stylish 400) con jerarquía por tamaño + tono de gris, tracking −.03em e interlineado 1em (5).
- `hover-subrayado-animado` — enlace con guion `::before` de 13×3 px que se encoge a `scaleX(.65)` en .4 s `cubic-bezier(.5,0,.1,1)` con `transform-origin:0 50%` (9.8).
- `menu-overlay-fullscreen` — análogo: panel Info a pantalla completa que lava la escena al 90 % con `#FFF9EE` (shader, 1 s power2.inOut), oculta el HUD y baja el audio a ×.4 (8.6).
- `transicion-pagina-overlay` — la apertura/cierre de paneles hace de transición: overlay de color en el shader + tarjeta que entra escalando desde 0 con giro −40°→1° en cascada 2 s `inOut3` (8.3, 8.6).
- `reveal-imagen-escala` — tarjeta "papel apilado": hoja oscura y hoja clara escalan 0→1 con delays .20/.35, botón .95 y texto fade .75 s a 1.5 s (8.3).
- `shader-gradiente-noise` — cielo con nubes pintadas animadas por flowmap de 2 fases (velocidad .2, mezcla cubicInOut) y degradado horizonte→cenit; mar con espuma por umbral de ruido senoidal (8.7).
- `particulas` — pájaros GPGPU (25, textura 32×32, atracción a un punto sobre una curva) renderizados con VAT y cel de 2 tonos (8.7).
- `sonido-ambiente` — mezcla WebAudio por zona: crossfade bosque↔playa según X (35→65 u), canción en loop vol .5, pasos ligados a la velocidad, ducking ×.4 al abrir paneles, auto-unmute en el primer gesto (8.9).
- `toggle-sonido` — ficha HUD con dos iconos (tachado / onda) que alterna instantáneo; master 0 (τ .25 s) / .25 (τ .5 s) (8.4, 8.9).
- `parallax-capas` — parallax de cámara por posición del puntero (no por capas DOM): el personaje es el pivote y el fondo se desplaza en sentido contrario (8.2).
- `rampas-toon-lut` (nuevo) — shading por *gradient map*: atributo por vértice (fila 0–99) indexa un atlas `ramps.png` con la transición sombra→luz pintada a mano + LUT 3D final; sombra con `smoothstep(.1,.9)` para borde limpio (8.7).
- `tecla-de-papel-ui` (nuevo) — fichas/tarjetas con segunda hoja desfasada y girada, sombra dura sin blur de color beige, icono contra-rotado, presión de 2 px; paleta `#F9EFDC/#716C66/#F9F2E4/#BAB3A5` (9.1, 9.4).
- `camara-perezosa-tercera-persona` (nuevo) — cámara esférica alrededor del personaje con lerps frame-rate independientes (`1−(1−k)^ratio`), colisión por raycast y disolución en franjas cerca de la cámara (8.2).
- `dpr-adaptativo` (nuevo) — mide FPS cada .5 s, decide cada 4 s (<30 → −.1, ≥60 → +.1, rango .7–1, corte tras 4 ping-pongs) y baja el shadow map si <.9 (8.7).
- `secretos-por-proximidad` (nuevo) — objetos con radio de activación (2–10 u) que disparan un toast y un contador; cierre con panel de agradecimiento (2.5, 3.5).
- `niebla-hsv-atmosferica` (nuevo) — perspectiva atmosférica que solo baja S (→.3) y V (→.6) entre 40 y 300 u sin color de niebla (8.7).

---

## 17. Evidencia, verificación e incertidumbres

> **Evidencia cruda no incluida en el repo.** Los archivos citados en este análisis (`hero.json`, `motion.json`, `fluid-type.json`, `css-analysis.json`, `network.json`, `all.css`, `extra/*`, `shaders-*.glsl`, bundles de JS, etc.) provienen de la captura original y **no se distribuyen**. Solo se incluyen las capturas de pantalla en `referencias/capturas/summer-afternoon/`: `shots/`, las hojas `sheet-*.jpg` y los sondeos/imágenes citados en `probes/` y `extra/` (misma ruta relativa que en el texto; un nombre sin directorio se busca en esas carpetas). Cualquier otra ruta es solo trazabilidad y no se puede abrir.

### 17.1 Qué verifiqué y cómo (adversarial, contra evidencia cruda)
Releí ambos borradores completos y contrasté **más de 40 afirmaciones**:
1. Paleta de UI (`#FFFDF8`, `#F9EFDC`, `#716C66`, `#BAB3A5`, `#F9F2E4`, `#B5A997`, `#FFF6E3`, `#8D8981`, `#989389`, `#A19C92`, `#5D5A57`) → `all.css` y `assets/css/1_assets_App3D-69d7dffb.css` (leí todo el CSS sin Tweakpane): confirmados.
2. Tipografía (45/30/33/32/25/27/23 px, `-.03em`/`-.05em`, `1.3em`, `line-height 1em`) → `all.css` y `hero.json → typo`: confirmados.
3. Loader (50 px, `.8em`, `#BDBCB8`, fallback 42 px/.95em, spinner 54×54, keyframes `loaedrrotator`/`loaderdash`, 2.5 s, `dasharray 187`) → `0_assets_index-a62100c2.js`: confirmados; `setTimeout 250` y fade `750`: confirmados.
4. Paddings y márgenes de Info (50/60, 30; ≤1200 64/26/40, 20), toast (33/90/33/40; 28/65/28/30), HUD 35/20, fichas 16/12, rotaciones 10°/−16°, sombra 2 px: confirmados en CSS.
5. Breakpoint único 1200 px (8 reglas), `units` (0 rem/vw, 22 em, 1 vh Tweakpane), `reducedMotion []`, `cursorRules []`, `keyframes []` (los del spinner los inyecta Svelte en runtime), `gridTemplates {}` → `css-analysis.json`: confirmados.
6. three **r148** (`REVISION="148"`), GSAP/CustomEase **3.11.3**, postprocessing **v6.29.2** → grep literal en App3D: confirmados.
7. Cuatro CustomEase con sus curvas exactas y `gsap.defaults`/`config` → grep literal: confirmados.
8. `js-analysis.json → eases` (`power2.out`×16, `inOut3`×7, `none`×3, `power2.inOut`×2, `inOut1`×1) y `durations` coinciden con los tokens de 8.8.
9. Intro: `uTransition` 4 s `none`; `followSphericalZoom 12→0` 6 s `inOut3`; `touchAmount 0→1` delay 4 duración 4; `delayedCall(1.5)` para controles/audio → `mainController.introAnimation` y `playIntroAnimation`: confirmados. Shader #3: `scaleUV(uv, 1+uTransition)`, `falloffsmooth(t,0,1,0.001,…)`: confirmado.
10. `uOverlayColor #FFF9EE`, `uOverlayTransition·0.9` (shader #4), `overlayAnimation` 1 s `power2.inOut`, `uInitialColor #FFFDF8`: confirmados.
11. UI: HUD `show` `x:0` `power2.out` 1.5 s con delay 2.5; `hide` `x:80` `inOut1` .75 s; fichas hover `scale:1.1`, press `x:2,y:2,boxShadow 0px 0px 0px`, .15 s `power2.out`; `click1`; tarjetas `rotation:-40,x:10,y:10 → 1` (Info) y `x:8,y:8 → .5` (toast), delays .2/.35/.95/1.5; cierre .25/.5 s; autocierre 10 s → `GenericInfo`/`Modal`: confirmados.
12. `Interactive`: `CLICK_DISTANCE=15`, `CLICK_TIME=.75`, hover solo `pointerType==="mouse"`, Enter = press, cualquier otra tecla ≠ Tab hace `blur()`: confirmado.
13. Contexto WebGL real: `capHook.contexts[1]` = `alpha:true, depth:false, stencil:false, antialias:false, powerPreference:"high-performance"`; el primer contexto (attrs null) es una prueba de capacidades y es lo que `summary.json → webgl` reporta.
14. `AdaptiveDPR.start({... dprMinLimit:.7 ...})` (default de clase .6 sobrescrito), `_measureInterval 4`, `_pingPongLimit 4`, y shadow map a la mitad si `<.9`: confirmados.
15. Shaders: 57 fuentes = 43 `ShaderMaterial` + 14 `MeshDepthMaterial` (`grep SHADER_NAME`); colores `uColorSky #248fd5`, `uColorHorizon #caf0fe`, `uColorClouds #ffe5c4`: confirmados.
16. Cámara: `shake.set(.08,.08,.02)`, `displacement.position.set(-.075,-.05)`, `lerpPosition .035`, `cameraRotationLerp .03` / inactivo `.025`, `enableZoom/Rotate/Pan = false`, `lerpPan` .175 móvil / .15: confirmados.
17. Controles: `mouseCenter (0,-.45)`, `controlTouchAmount 75`, `controlMouseAmount 200`, `inactiveTime 60`, `MAX_CHARS 128`: confirmados.
18. Audio: `forest/beach/steps/song/click1`, `fit(x,35,65,0,1)`, `song .5×mult`, pasos `power2.in(fit(vel,.001,.05))`, `setTargetAtTime` con τ .25/.5/1/2, ducking `.4`/`1`: confirmados.
19. Multijugador: `updateRate 35`, `pingRate 30`, `roomPrefix:"summer"`, `inactiveDisconnect`: confirmados en código.
20. Copy de Info, Congrats, 5 secretos con sus `distance` (10/3/2/3/2) y fallback WebGL2: confirmados en el bundle.
21. `network.json`: DCL 721 ms, load 3,792 ms, 82 recursos, 8,044 KB, fetch 84/script 16/css 1/font 1/xhr 1; única fuente woff2: confirmados. `console.json`: 1 warning `ReadPixels`; `errors.json` vacío: confirmados.
22. `scroll.json` (`y=0` ×42, `tr []`), `hero.json → scrollInfo` (sin Lenis/Locomotive/pin/snap), `special` (sin fixed/sticky/blend/backdrop/clip/mask): confirmados.
23. Contrastes WCAG recalculados con script propio: coinciden (2.74, 3.13, 2.84, 2.08, 4.56, 1.87, 6.00) salvo el de la hoja Info vs lavado (A decía 1.01; con `#FFF9EE` da 1.06; con el fondo medido ≈1.0).
24. Capturas vistas: `sheet-intro`, `desktop-hero`, `sheet-scroll-a`, `sheet-mobile`, `p1-info-final`, `m-info-final`, `p1-modal-emulated`, `m-landscape`. No existen `sheet-transition/inner/hover` (no aplica).

### 17.2 Correcciones hechas a los borradores
- **A (A3.3, ficha) decía que el canvas era `antialias:true, alpha:true`** (tomado de `summary.json → webgl`). Corregido: ese es el contexto de prueba de capacidades; el renderer real es `antialias:false, depth:false, stencil:false, alpha:true` (premultiplicado) y el anti-aliasing lo hace SMAA.
- **A decía "DPR adaptativo de 0.6 a 1.5"**. Corregido: el multiplicador mínimo es **.7** (la llamada `AdaptiveDPR.start` sobrescribe el default .6 de la clase), el techo del DPR base es 1.5 y el multiplicador va de .7 a 1 (B tenía razón).
- **A decía que el zoom de cámara de la intro "12→0"** sin más; B lo precisó: es un **radio extra** de +12 u sobre el radio base de 5.84 u (offset (0,1,−5.75)). Unificado.
- **A resumía el teclado como "cualquier otra tecla (excepto Tab) quita el foco"**; B era más exacto: Enter/NumpadEnter activa (press en keydown, click en keyup) y *el resto* (≠ Tab, ≠ Enter) hace `blur()`. Unificado.
- **A decía que el toast se cierra "a los 10 s"** y que el contador sube "al terminar de entrar"; precisado: el temporizador de 10 s se arma **después** de la entrada (cascada 2 s + fade .75 s ≈ 2.25 s) y el `increaseEastersDiscovered` se emite justo antes de armarlo.
- **B afirmaba Safari desktop DPR=1** sin evidencia citada en el bundle (solo aparece el parser de UA): lo bajé a **[P]**. Su regla "shadow map a la mitad si multiplicador <.9" sí se verificó.
- **B afirmaba "Cloudflare Pages probable"** con `curl -I`; en mi verificación el `curl -I` no devolvió salida (timeout), así que dejé *Cloudflare confirmado* por hosts + `robots.txt` y *Pages probable* sin reverificar.
- **B y A divergían en el viewport móvil** (915 vs 839): las capturas miden **412×839** (`identify`), no 412×915.
- **B nombraba las funciones GLSL del cielo como `quadInOut`/`cubicOut`**; el shader real usa `power1InOut` y `power2Out` (equivalentes). Corregido a los nombres reales.
- **Color de la escena:** añadí la advertencia (ni A ni B la daban explícita) de que los HEX en uniforms (`#248FD5` cielo) **no son los de pantalla** (`#54A4E1`) por conversión a lineal + LUT.
- **La receta CSS de la tarjeta (A)** repetía `z-index` en la regla común; la reescribí con `z-index:-2` solo en la hoja oscura y `-1` en la clara, con `isolation:isolate`.
- **Conteo de imágenes:** B decía 10 PNG/JPG (6.0 MB) y A 8 PNG de datos; conservo "~10" y lo marco como aproximado (`network.json → all` no se desglosó imagen por imagen).

### 17.3 Lo que queda dudoso o no verificado
- **Toast animado real y panel Congrats:** el toast se ve solo en estado final emulado; Congrats solo por código **[NV visual]**.
- **Joystick táctil:** no se pudo emular un arrastre táctil (Playwright manda `pointerType:"mouse"`, canvas en Shadow DOM cerrado). Look y tamaño por shader/`circles.png` **[NV visual]**.
- **Multijugador en vivo:** código y URL confirmados; no se vio ningún otro jugador ni hay WS en `network.json` **[NV]**.
- **Mundo fuera del spawn** (playa, mar, bodegas, secretos): solo por assets/coordenadas **[NV visual]**.
- **Qué rampa corresponde a qué material:** inferido por color **[P]**.
- **Velocidad terminal (3.45 u/s) y duración del salto (~.6 s):** cálculo, no medición.
- **Referencias culturales** (X-Files, Matrix, Zelda, Boku no Natsuyasumi, Short Hike): interpretación.
- **Favicon y `social.jpg`:** no inspeccionados.
- **Tiempos de intro:** 12 s (captura) a 21 s (sondeo) por red/GPU/`lagSmoothing`; los valores nominales salen del código.
- **Audio audible:** sondeos con `--mute-audio`; el comportamiento sale de código + cambios de icono.
- **Safari DPR 1** y **Cloudflare Pages:** probables.
- **Spawn y cámara aleatorios:** cada visita encuadra distinto (el niño ocupa 26–34 % del alto) y cambia el color de ropa.

### 17.4 Fallos de captura
`errors.json = []`; sin modales de error. No hubo banner de cookies (no existe `desktop-hero-clean.jpg`). No se generaron `sheet-transition/inner1/inner2/hover` por no aplicar (no hay páginas ni transición ni hovers de elementos animados por diff). El diff de hovers (`motion.json → hovers`) salió vacío porque los hovers los hace GSAP sobre `transform/box-shadow` inline (documentados desde el código y medidos en los sondeos). `canvases: []` en `hero.json` es por el Shadow DOM cerrado, no por ausencia de WebGL. Las capturas de scroll son prácticamente idénticas porque la rueda no hace nada.
