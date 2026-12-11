# Tao Tajima — Filmmaker — Análisis de diseño "del esqueleto a la piel"

> https://taotajima.jp/ · fecha de captura 2026-12-10 · categoría: portafolio-personal (secundaria: experiencia-inmersiva) · páginas analizadas: `/` (home, intro + 28 pasos de rueda), `/works/asa-dan/` (ficha de obra, carga directa), `/about/` (vista lista + About), `/works/prism/` (sondeo) y móvil Pixel 7 en `/` · método: Chrome 157 headless con GPU real, desktop 1440×900 (y 1920×1080 puntual) y Pixel 7 412×915; CSS completo (`all.css`), bundle propio `main.js` desminificado a `extra/main.fmt.js`, `shaders-runtime.glsl`, `config.json` público y 3 sondeos interactivos de los especialistas.
> Convención: `C/` = carpeta de captura original (no distribuida; solo capturas en `referencias/capturas/taotajima/`). Confianza: **[confirmado]** = leído en código/CSS o medido en captura; **[probable]** = deducido; **[no verificado]**.

---

## 0. Ficha rápida

| Campo | Valor |
|---|---|
| **Qué es** | Portafolio del director/cineasta Tao Tajima: una **app WebGL de pantalla única** (un `<canvas id="three">` fijo, `scrollY` siempre 0) donde cada una de las 19 obras es un "slide" a pantalla completa con su video como textura, más un slide-título (Home) y dos vistas HTML en blanco (índice de obras y About). Sitio de 2017–2018 que sigue en línea sin rehacerse (`C/raw.html`: `main.js?date=20171208`, `main.css?date=20180616`). |
| **A quién va dirigido** | Directores creativos, agencias y marcas (Sony, docomo, Citizen, Ajinomoto, MTV, Stripe International, Space Shower TV) y sellos/artistas de música (tofubeats, Rayons ft. Predawn, TELE-PLAY, Cuushe, Pasocom Music Club). Objetivo único: ver los videos (PLAY → Vimeo) y contactar (`info@tangram.to`). Sin formularios, precios ni newsletter. |
| **Autor / estudio** | Talento: Tao Tajima, "from TANGRAM co.ltd." (estudio de diseño visual de Tokio, tangram.to / tgm.co). Desarrollo: firma en consola `made by http://homunculus.jp/` (`extra/main.fmt.js` L479) [confirmado]; el diseñador del sitio no se declara en el HTML. |
| **Categoría** | `portafolio-personal` (secundaria `experiencia-inmersiva`) |
| **Firma visual** | Garamond blanca con tracking monumental (hasta 1.38em) flotando sobre video a pantalla completa oscurecido al 70 %, que se deforma como una cinta de tela en un shader al cambiar de obra; UI de un solo trazo (barra oblicua a 22° y flecha-pluma) y cero color propio. |
| **Stack** | TypeScript propio compilado con webpack 3 (sin framework) · **three.js r86dev** (`RawShaderMaterial` propios, sin modelos 3D) · **GSAP/TweenMax 1.19.1** (+ScrollToPlugin 1.8.0, `TimelinePlus` propio) · Vimeo Player 2.2.0 · webfontloader 1.6.28 · imagesLoaded 4.1.2 · Modernizr 3.5.0 · scroll virtual y smooth-scroll propios · History API propia · datos en `/json/config.json` · Apache · GA (UA + GA4). |
| **Tipografías** | `garamond-premier-pro` (Adobe Fonts/Typekit, kit `crs6kth`): 400, 400 italic, 600. Fallback `serif`. Alternativas libres: EB Garamond / Cormorant Garamond. |
| **Paleta (HEX)** | `#000000` · `#ffffff` · `rgba(255,255,255,.7)` (disco PLAY) · `rgba(255,255,255,.95)` (panel info móvil) · `#eeeeee` (::selection). Todo el color real lo pone el footage (shader `rgb *= .7`). |
| **Firma de movimiento** | Scroll virtual con física propia (rueda → impulso → posición fraccionaria entre slides → snap con SineOut) que alimenta un shader de transición diagonal + estiramiento + onda + espejo; el texto de cada slide se rasteriza en un canvas 2D y se dispersa en el vertex shader (entra 1.6 s, sale 1.2 s). |
| **Páginas analizadas** | `/`, `/works/asa-dan/`, `/about/` (+ `/works/prism/` por sondeo). `sitemap.xml` y `robots.txt` = 404. |
| **Complejidad de réplica** | **4 / 5.** Sin modelos ni post-proceso y con un solo shader de transición matemático (fácil), pero exige: física de scroll virtual, rasterizado de texto a textura con malla densa y vertex shader, 5 familias de mallas WebGL coordinadas (slide, home, lista, texto, blob), precarga de video por XHR→blob, deep-links por History API y un UI DOM sincronizado por clases de estado en `<html>`. |

---

## 1. Concepto, dirección de arte y voz

**Concepto.** "Galería de cine" silenciosa: el footage ocupa el 100 % del viewport y el UI es solo un velo de texto blanco (sobre imagen) o negro (sobre blanco). No hay secciones de scroll; hay **diapositivas** que se cruzan con una transición de tela. La web se comporta como un reproductor de showreel con navegación por rueda, prev/next e índice. [confirmado: `C/outline-hero.txt`, `C/scroll.json` → `y:0` en los 28 pasos]

**Personalidad.** Contemplativa, literaria, japonesa-minimalista. Referencias: créditos de película y cartelería de festival (Garamond en versalitas visuales con tracking enorme), "WebGL gallery slider" de 2017–2018. Opuesto a lo suizo/brutalista: cálido y editorial.

**Qué lo hace memorable**
1. "T A O   T A J I M A" a 50–60 px con tracking de 1.35–1.38em: la palabra ocupa 900–1100 px con un hueco enorme entre nombre y apellido.
2. El texto no es DOM visible en desktop: es una **textura** que se dobla y dispersa al entrar/salir (cinta ondulante).
3. Cero cromo: sin fondos de color, sin botones rellenos salvo el disco PLAY translúcido.
4. Preloader mínimo: nombre + hilo de 1 px que se abre en una banda negra que revela el video.
5. UI "respira": cada 6 s las micro-animaciones del menú, PLAY y back-to-top se disparan solas.

**Motivos gráficos de firma (solo dos).** (1) **Barra oblicua** de 1 px × 27–30 px rotada **22°** (`.slash::before`) como separador; (2) **flecha-pluma**: polilínea de 7 px de alto con punta triangular (puntos `0,7 45,7 24,0 24,6 0,6` en el header; estirada a 360 px en el navi). [confirmado: CSS + `main.fmt.js` L1818-1823]

**Voz y copy.** Inglés llano, tono de ficha técnica, sin primera persona ni eslóganes; etiquetas de sistema en minúsculas. Ejemplos (≤15 palabras): rol "Filmmaker" · "from TANGRAM co.ltd." · meta description "A director and film maker with the Tokyo visual design studio Tangram." · ficha de obra "Directed and produced the music video for Rayons ft. Predawn's song…" · CTAs: `PLAY`, `Share:`, `About`, `Home`, `information` (solo móvil), `Contact`. `<html lang="ja">` pero todo el contenido está en inglés y en latinas [confirmado: `C/hero.json` → `meta.lang`].

**Copy estructural por obra** (`C/extra/config.json`, 19 obras, todas 1920×1080): número `#001–#019` + categoría (`client work` / `private work`) + título + descripción de 143–433 caracteres. `private work`: #018 prism, #015 Magic, #014 reiji no machi, #009 TECHNE, #004 Waxing Moon, #001 Night Stroll; el resto `client work`.

---

## 2. Arquitectura de información y navegación

**Tipo de sitio.** SPA con History API propia (`routeManagerPlus`: `pushState`/`replaceState`/`popstate`; no Barba ni Taxi). Una sola página HTML; las URLs de obra son **deep-links** que cargan la app directamente en ese slide. [confirmado: `main.fmt.js`; sondeo `slide-burst`: tras una rueda la URL pasó a `/works/prism/` y `document.title` a "TELE-PLAY - prism | TAO TAJIMA | Filmmaker" sin recarga]

**Mapa del sitio** (`C/links.json`, `C/raw.html`, `C/extra/config.json`)
- `/` — slide Home (título).
- `/works/` — vista índice (cuadrícula blanca flotante); es el `href` del botón hamburguesa.
- `/about/` — misma vista índice + ficha About al final; entra scrolleando con `scrollTo` 0.6 s `Quart.easeInOut` hasta centrar About (L1768-1790).
- `/works/<slug>/` — 19 slugs (mezcla kebab-case y mayúsculas, herencia manual): `MN`, `prism`, `ATTESA`, `AJINOMOTO`, `Magic`, `reiji-no-machi`, `Sarazanmai`, `the-9d-project`, `mtv-ultrahits`, `xperia-ear-duo`, `techne`, `stripe-intl`, `itsuka-no-hoshi`, `bravia-2017`, `asa-dan`, `waxing-moon`, `xperia-ear`, `sstv`, `night-stroll` (#019 → #001).
- Externos: `facebook.com/tao.tajima`, `vimeo.com/user5856788`, `tangram.to` (home) / `tgm.co` (/about/), `vimeo.com/<id>` por obra (PLAY).
- `document.title`: `<título> | TAO TAJIMA | Filmmaker`, `About | …`, `Works | …` (L107). El texto de share de Twitter usa `<título> - TAO TAJIMA | Filmmaker`.

**Orden del carrusel (bucle de 20).** Índice continuo `R`: 0 = Home, 1 = #019, 2 = #018 … 19 = #001, 20 ≡ 0. En Home el navi muestra prev = #001 y next = #019. La rueda hacia abajo avanza #019 → #018 … → #001 → Home → #019 (descendente). Cada paso de rueda del capturador avanzó **2 slides** (home → #018 → #016 → … → #002 → home en 10 pasos: `C/sheet-scroll-a.jpg`).

**Navegación (siempre visible, `z-index 110`).** Arriba-izquierda: wordmark `TAO TAJIMA` + `/` + `About ▸` (en Home el wordmark se oculta y "About" ocupa su lugar). Arriba-derecha: `facebook / vimeo`. Centro-izquierda: hamburguesa (abre la vista índice) que pasa a X. Abajo-centro: prev/next con números y títulos y contador `#004 / 019`. No hay `<nav>`.

**Estados globales en `<html>`** (la UI entera se gobierna con clases): `isLoading → isOpening → isStart`; `isSlide` (UI blanca) / `isList` (UI negra); `isSlideHome`/`isSlideWorks`; `isSlideText`, `isSlideNavi`, `isSliding`; `isSlideVimeoStart/End`; `isSlideInfo*` (móvil); `isZoomIn/isZoomOut` (transiciones lista↔slide); `isDrawingL/S` (rasterizado de texto); `isHover` (por elemento) e `isLoop` (global, cada 6 s); `isShow` (back-to-top). [confirmado: `ControllerState`, `hero.json`, `outline`]

**Footer.** Prácticamente inexistente: un `<footer>` con `#backToTop` (chevrón 50×35). Sin copyright, legales ni newsletter.

---

## 3. Recorrido de la home, sección por sección

La home no hace scroll nativo: cada gesto avanza el carrusel virtual. Las "secciones" son estados de pantalla, en el orden en que se ven.

### 3.1 Preloader (`C/sheet-intro.jpg`, `C/shots/desktop-hero.jpg`, `C/sheet-mobile.jpg`)
- **Propósito:** tapar la descarga de fuentes, JSON, rasterizado de texto y los 2 primeros videos.
- **Contenido:** `TAO TAJIMA` (16 px / 600 / ls .4em, negro, `bottom: calc(50% + 25px)`) y debajo una **barra de 200×1 px** centrada (`left: calc(50% - 100px)`, `top:50%`). En el DOM `.loading` es `position:absolute` a 1440×900.
- **Layout:** fondo `#fff`, todo centrado; la barra es un `::before` de **2400 px** con `linear-gradient` de **4 franjas negras suaves** (cada franja ≈5.56 % = 133 px, posiciones 11.1–16.7 %, 33.3–38.9 %, 61.1–66.7 %, 83.3–88.9 %, con rampas de transparente a negro de 5.56 %) que corre `translateX(-1200px → 0)` en `loading_bar 2s linear infinite` dentro de una caja con `overflow:hidden`. (`C/all.css` `.loading_bar::before`)
- **Color/medios:** solo negro sobre blanco; sin imágenes.
- **Interacción/animación:** `.loading.isShow` entra con fade 0.8 s `cubic-bezier(.47,0,.745,.715)` cuando carga Typekit. Al terminar la carga (`.isFinish`): la barra desaparece (0.1 s) y `.loading::after` (línea negra 1 px, 100 % de ancho, `top:50%`) pasa de `scaleX(0)` a `1` en **1 s `cubic-bezier(.645,.045,.175,1)`**. En ese momento el shader abre una banda (ver 8.1). Header, sns y botón menú están fuera de pantalla (`translateY(-150px)` / `translateX(-100px)`, `visibility:hidden`) y entran después con 0.8 s `cubic-bezier(.19,1,.22,1)`.
- **Duración:** en headless el preloader tardó >12 s (`C/sheet-intro.jpg`: frames 6.0/8.5/11.5 s aún en loader) por la descarga de videos por XHR y el rasterizado artificial de texto. En producción serán unos segundos [no verificado]. La parte de animación pura tras tener todo cargado suma ≈ 4.5 s (ver 8.1).

### 3.2 Slide Home — título (`C/shots/desktop-scroll-10.jpg`, `C/shots/desktop1920-top.jpg`, `C/shots/mobile-hero.jpg`)
- **Propósito:** presentarse; único slide sin obra. Es el slide inicial en `/`.
- **Contenido (h1 `.slideHome_container`):** "Filmmaker" · "TAO TAJIMA" (escrito `TA<span>O</span><br> TAJIM<span class="termination">A</span>`) · "from TANGRAM co.ltd.".
- **Layout 1440×900:** `#slideHome` = `absolute; inset:0; flex; column; center`. Contenedor de **900 px** (x 270→1170), alto 154 px (y 373→527). Líneas: Filmmaker 24 px alineado izq.; nombre 50 px con `margin-top:30px`, `white-space:nowrap`; "from…" 15 px alineado a la **derecha** con `margin-top:20px; margin-bottom:15px`. En desktop `br{display:none}`; el hueco entre TAO y TAJIMA es espacio + tracking. En 1920×1080 el contenedor sigue de 900 px: nada escala.
- **Tipografía:** Garamond Premier Pro: 24/600/.6em · 50/400/1.35em (DOM) · 15/400/.25em. **Ojo:** mientras se rasteriza la textura (`isDrawingL`) el CSS usa `line-height:1`, tracking **1.33em** en el nombre y **1.29em** en el span de la "O" (`slideHome_termination`; 1em en `isDrawingS`): lo que se ve en pantalla es esa textura, no el DOM.
- **Color:** blanco `#fff`; el DOM es transparente (`color: rgba(255,255,255,0)` en `.primary.pc .slideHome`); la selección muestra `rgba(255,255,255,.5)`.
- **Medios:** uno de **4 videos de Home al azar** (`videoNum = floor(random*4)+1`, `config.home.vimeo_digest`; `still_num: 4` para stills) a pantalla completa, oscurecido por shader. En Safari/IE/Edge usa mp4 local `/video/home_N.mp4`; en móvil/Safari de escritorio, stills.
- **Interacción/animación:** el texto entra como textura dispersa (8.3); el cursor sobre el h1 solo es interactivo cuando `isSlideNavi`. En la captura se ven las letras torcidas a mitad de animación (`desktop-scroll-10.jpg`).

### 3.3 Slides de obra ×19 (`C/sheet-scroll-a.jpg`, `C/sheet-scroll-b.jpg`, `C/shots/desktop-scroll-01…28.jpg`, `C/shots/inner1-scroll-05.jpg`)
- **Propósito:** presentar cada trabajo con su video a sangre. Mismo template 19 veces; las fichas `/works/<slug>/` son el mismo slide con deep-link (el título pasa a `h1`).
- **Contenido (anatomía):** número `#004` + barra oblicua + categoría (`private work`/`client work`); título (45 px); descripción de 2–3 líneas; `Share:` con iconos facebook/twitter; disco **PLAY**; navi inferior. Obras: #019 MN concept movie · #018 TELE-PLAY - prism · #017 CITIZEN - ATTESA · #016 FUTURE FOOD TALK · #015 Cuushe - Magic · #014 Pasocom Music Club - reiji no machi · #013 Tsunagaru (connecting) promotional video · #012 THE 9D PROJECT -Experience Innovation- · #011 MTV ULTRAHITS · #010 Xperia Ear Open-style Concept · #009 TECHNE · #008 STRIPE INTERNATIONAL INC. · #007 Gurun Gurun - Itsuka no Hoshi · #006 SONY BRAVIA 2017 Design Concept · #005 tofubeats - Asa Ga Kuru Made Owaru Koto No Nai Dance Wo · #004 Rayons ft. Predawn - Waxing Moon · #003 Xperia Ear · #002 SPACE SHOWER TV Plus "IDOL SONG RANKING" · #001 Night Stroll.
- **Layout 1440×900:** `#slideWorks` igual que Home (flex centrado). `.slideWorks_container` de 900 px (x 270→1170), `min-height:160px`, alto real ≈ 245 px. Dentro: header (num + categoría a `left:80px`, barra oblicua 1×30 px rotada 22° a `left:65px; top:-5px`); título `margin-top:20px`, ancho **720 px** (570 px en ≤1139); descripción `margin-top:20px`, 720 px; Share `margin-top:25px` con iconos a `left:58px` y `left:93px`, `top:-8px`; PLAY `absolute; top:-10px; right:0` (x 1010→1170, y 360→520 en el DOM).
- **Tipografía:** num/categoría 22/600/.1em · título 45/400/lh 1.25/.05em · descripción 15/600/lh 1.9/.1em · "Share:" 16/400/.2em · PLAY 20/600/.1em.
- **Color:** blanco sobre video (todo el footage pasa por `rgb *= .7`, ver 8.7). Contraste variable: en slides claros (`bravia-2017`, `techne`: `desktop-scroll-17/27.jpg`) cae por debajo de 3:1 en zonas [estimado visualmente, no medido numéricamente].
- **Medios:** mp4 SD de Vimeo (`player.vimeo.com/external/<id>.sd.mp4`) descargado por XHR como blob y usado como textura; stills `/images/shot/*.jpg` en móvil/Safari.
- **Interacción/animación:** transición entre slides con shader (8.7), texto con dispersión (8.3), PLAY → blob negro → Vimeo (8.6), hovers de 8.4. UI del slide: navi entra 0.4 s después del texto.
- **Disco PLAY (detalle verificado en CSS):** el círculo `rgba(255,255,255,.7)` de 160 px es el **`::before`** del `<a>` (no el `<a>`): arranca `scale(.5) opacity 0` y al activarse `isSlideNavi.isSlideWorks` pasa a `scale(1)` en 0.3 s `cubic-bezier(.175,.885,.32,1.275)` con 0.1 s de delay; el texto "PLAY" (`span`, `margin-top:72px`, 20 px, negro) entra `translateX(-10px)→0` en 0.3 s easeOutBack con 0.25 s de delay y el chevrón `::after` (12×12 px, borde 2 px negro, `top:80px; left:105px`, rotado 45°) en 0.3 s con 0.2 s de delay. Hover: `::before` → `#000`, texto y chevrón → `#fff` (0.2–0.3 s `.39,.575,.565,1`).

### 3.4 Navi inferior prev/next y contador (`C/sheet-hover.jpg` pares 4/5, `desktop-scroll-10.jpg`)
- **Propósito:** moverse a la obra anterior/siguiente y saber en cuál se está.
- **Contenido:** a la izquierda `#005` + título de la obra previa + flecha-línea ←; a la derecha `#003` + título + flecha →; centro: barra oblicua y contador `#004 / 019` (números apilados que ruedan).
- **Layout:** `#slideNavi` `absolute; bottom:50px; left:50%; width:900px; margin-left:-450px; height:25%; overflow:hidden; z-index:100`. Dos `a` de 360×41 px (x 270 y 810, y 809); título de 320 px con `text-overflow:ellipsis`; flecha SVG 360×7 px a `bottom:3px`; prev alinea a la derecha con `margin-left:40px` en el título. `#slideNavi_count` 200×30 px a `bottom:8px`; números de 100 px a `right:115px` / `left:115px`.
- **Tipografía:** 18 px **italic 400**, ls .075em, blanco.
- **Interacción:** hover `text_scaleY` (número y título parpadean `scaleY(0)` al 20 %, 0.5/0.6 s `.165,.84,.44,1`) y flecha `slideNavi_next_arrow` (0.6 s `.19,1,.22,1`). Los dos números del contador se mueven con el progress: `y = -25·L` y `autoAlpha = SineInOut(1-L)` por frame (odómetro vertical) (L2016-2024). Con Vimeo abierto el navi baja `translateY(250px)`.

### 3.5 Chrome persistente: header, sns, botón menú (`C/sheet-hover.jpg` pares 0–3)
- **Header izquierdo** `#header.slash`: `fixed; top:30px; left:40px` (30 px ≤1329). Wordmark `TAO TAJIM<A>` 14/600/.4em (caja 132×14, `margin-top:8px`); barra oblicua `left:150px`; `About` 14/400/.2em + flecha 45×7 que en reposo está a `translateX(-12px)` y en hover a 0 (0.3 s `.165,.84,.44,1`). En Home el wordmark sale `translateX(-200px)` (0.3 s `.895,.03,.685,.22`), "About" se desliza `translateX(-165px)` y la barra colapsa `scaleY(0)`.
- **sns derecho** `#sns.slash`: `fixed; top:30px; right:40px`; `facebook / vimeo` 14/400/.2em, `margin-left:30px`, barra a `right:60px`. Móvil/tablet pequeño: `display:none`.
- **Botón menú** `.menuTrigger`: `fixed; left:40px; top:50%; margin-top:-15px`, 30×30 px; dos `<a>` apilados (`#menuTrigger_open` ≡ blanca solo con `.isSlide`; `#menuTrigger_close` X negra solo con `.isList`). Barras de 30×3 px a tops 3/13/23, que aparecen `scaleX(0→1)` con origen derecho y retardos 0/.1/.2 s (0.3 s `.77,0,.355,1`).
- **Colores:** blanco en `.isSlide`, negro en `.isList`; todos con `color/fill/background-color .5s linear .5s` (el cambio espera 0.5 s a que el canvas se funda a blanco).

### 3.6 Overlay del reproductor Vimeo (`C/probes/play-sheet.jpg`)
- **Propósito:** ver el video completo con sonido. Solo desktop (`ControllerSlideVimeo` solo `pc`).
- **Secuencia (sondeo `play-list`):** click en PLAY → el disco se vuelve negro → un blob negro WebGL (círculo de 158 px) crece desde el disco, su borde ondula, pasa a rectángulo y llena la pantalla → se monta el iframe `player.vimeo.com/video/<id>?autoplay=1&title=0&byline=0&portrait=0` sobre `#000` (`isSlideVimeoStart isSlideVimeoEnd`).
- **UI:** `#slideVimeo` `fixed; z-index:120`, X blanca de 30×30 px a `top:25px; right:25px` (barras de 3 px con scaleX/scaleY 0.3 s `.77,0,.355,1`). Cerrar: el blob se contrae en 1 s `Cubic.easeInOut`. Texto del slide con opacidad 0↔1 en 0.25 s lineal.
- **Móvil/tablet ≤959:** el overlay no se inicializa; PLAY abre Vimeo fuera del sitio [confirmado por código `pc` only; no capturado].

### 3.7 Vista índice de obras (`C/probes/menu-sheet.jpg`, `C/shots/inner2-scroll-04.jpg`, `C/sheet-inner2.jpg`)
- **Propósito:** ver las 19 obras de un vistazo. Se abre con la hamburguesa (`isZoomOut`): el video del slide se encoge a la posición de su miniatura y el fondo pasa a blanco.
- **Contenido:** por obra: número (`019`), miniatura, título. Orden descendente (019 arriba).
- **Layout (algoritmo leído en `main.fmt.js` L3395-3405):** `#list` de **1095 px** centrado (x 173→1268), `margin-top:120px`. 3 columnas de 325 px con gutter 60 px (`listCols = 3` si breakpoint `large`; 2 columnas de 750 px con gutter 100 px en `medium`/`short`; 0 = lista plana en tablet/móvil). Cada `li.list_item` es `position:absolute` con `left = col·(325+gutter)` y `top` acumulado. **Offsets iniciales por columna `[50, 0, 100]`** (la central sube, la derecha baja) y entre items de la misma columna `top += altura + Random.range(80,130,10)` (aleatorio en pasos de 10 px). Altura del item 238 px (262 con título de 2 líneas).
- **Tipografía:** número 22/600/.05em (alto 25 px, `overflow:hidden`, `top:7px`); título 19/600/lh 1.3/.05em (400 en ≤959). Negro.
- **Color:** fondo `#fff`; header/sns/menú pasan a negro (`transition: color .5s linear .5s`).
- **Medios:** miniaturas JPG `/images/list/<slug>.jpg` (DOM, 325×183 para layout) que en la lista se **dibujan como planos WebGL** (`.list_thumb{opacity:0}` en el estado lista); en hover el plano cambia a video (8.4/8.7).
- **Interacción/animación:** parallax "flotante": cada item sigue el scroll con lerp `zeno = Random.range(.1,.15,.01)` y desplazamiento `0.25 × (distancia fuera de la zona muerta max(h/4,100))`, escala aleatoria `1+Random.ranges(0,.2,.1)` y rango de recorte ±500 px desktop (±250 tablet, ±200 móvil); al abrir entran desde `addY=300` a 0 en `0.8 + rand(0,.4)` s `Quart.easeOut` (`addY=400` con `Expo.easeOut` al terminar el scroll inicial). Hover: ver 8.4.

### 3.8 About (`C/shots/inner2-scroll-05…13.jpg`, `C/sheet-inner2.jpg`, `C/sheet-mobile.jpg`)
- **Propósito:** ficha de la persona; está **debajo** de la lista (se llega scrolleando o desde `About ▸`, que hace `scrollTo` 0.6 s `Quart.easeInOut`).
- **Contenido:** "Filmmaker" · "TAO TAJIMA" (h2 `about_name`) · "from TANGRAM co.ltd." + enlace `http://tangram.to` (en `/about/` sirve `https://tgm.co/`) · párrafo "A director and film maker…" (2 líneas, "Characterized by a worldview…") · "Contact" + `info@tangram.to` (`info@tgm.co` en `/about/`).
- **Layout:** `#about` de **1100 px** centrado (x 170→1270), `padding-top:50px`, alto 415 px. Márgenes: nombre 20 / from 35 / url 5 / párrafo 40 / contact 40 / email 5 px.
- **Tipografía:** rol 28/600/.55em · nombre **60/400/1.38em** (50 px/1.02em ≤1329) · from 20/600/.1em · párrafo 15/600/lh 1.9/.1em · contact 15/600 · email 20/600/.075em.
- **Color:** `#000` sobre `#fff`, 21:1. Selección `#000` sobre `#eee` (18.1:1).
- **Animación:** `.underline` en los enlaces (8.4).
- **Inconsistencia de datos:** home sirve `tangram.to`/`info@tangram.to`; `/about/` sirve `tgm.co`/`info@tgm.co` [confirmado: `C/outline-full.txt` vs `C/inner-pages.json`].

### 3.9 Footer / back to top (`C/shots/inner2-scroll-08.jpg`)
- **Propósito:** volver arriba en la vista lista.
- **Layout:** `<footer>` → `#backToTop` 50×35 px, `margin:100px auto`; icono = `::before` de 23×23 px con borde izq+sup de 2 px negro rotado 45° (chevrón ^).
- **Animación:** aparece solo en `.isList .backToTop.isShow` (al pasar un umbral de `scrollY`): sube desde `translateY(100px)` + fade, 0.4 s `.165,.84,.44,1` con delay 0.4 s. Hover/loop: `backToTop_hover/_loop` `translateY(0→15px→0)` (20 %), 0.4 s easeOutBack / 0.6 s. Click: `TweenMax.to(window,.6,{scrollTo:{y:0}, ease:Quart.easeInOut})`. Oculto en móvil.

### 3.10 Panel `information` (solo móvil/tablet) y pantalla "no soportado"
- **`#slideInfo`:** `fixed; z-index:120`; panel con `::before rgba(255,255,255,.95)` que entra `translateX(110%)→0` en 0.5 s `cubic-bezier(.645,.045,.355,1)` (salida 0.6 s con 0.2 s de delay). Contiene número, categoría, título (7.5vw), descripción (3vw/lh 1.8), Share y botón atrás (`top:20px; left:20px`, 12 px, flecha) que entra 0.35 s tarde. Dentro `overflow-y:auto`. Dedujido de CSS/outline; no hay captura abierta [probable].
- **`.notSupported`:** `z-index:200`, `Times New Roman`, centrada, con nombre y enlaces a facebook/vimeo. Mensaje: "This site has some features that are not supported by your current browser." No se vio en captura.

---

## 4. Layout, grid y espaciado

**No hay CSS grid ni `clamp()`**: `css-analysis.json` → `gridTemplates {}`, `gaps {}`, `clampExamples []`. Unidades: px fijos en desktop (por rango de breakpoint), `vw` puros en tablet/móvil, `em` solo para tracking. Se componen tres anchos fijos centrados y `flex` únicamente para centrar los slides.

| Elemento | ≥1330 (`large`) | 1140–1329 (`medium`) | ≤1139 (`short`) | ≤959 tablet | ≤767 portrait / ≤812 landscape (móvil) |
|---|---|---|---|---|---|
| Margen header / sns | 40 px | 30 px | 30 px | 30 px | 15 px (solo "About") |
| Slide (home y obra) | 900 | 900 | 750 | 560 | 100 % con `padding 0 6vw` |
| Título / descripción | 720 | 720 | 570 | 450 | 100 % |
| Navi inferior | 900 (cols 360) | 900 | 750 (320) | 560 (240) | 250 (100), sin títulos |
| Índice `#list` | 1095 (3×325 + 2×60) | 750 (2×325 + 100) | 750 | 100 % `padding 0 100px` filas | `padding 0 7vw` filas |
| About `#about` | 1100 | 750 | 750 | `padding 0 100px` | `padding 0 7vw` |
| Disco PLAY | 160 px | 160 | 160 | 100 px | 26vw (107 px en 412) · 16vw en landscape |
| Texto en canvas (`canvasTextSize`) | L (900) | L (900) | S (750) | DOM | DOM |

**Breakpoints** (`css-analysis.json` → `mediaQueries`): `max-width:1329px`, `1139px`, `959px landscape`, `812px landscape`, `959px portrait`, `767px portrait`, y DPR ≥1.25 / ≥1.5 (que afinan el grosor del subrayado a `scaleY(.8)` / `.5`). Truco: cada media query define `head{font-family: large|medium|short|tablet_l|mobile_l|tablet_p|mobile_p}` y el JS lee `getComputedStyle(head).fontFamily` para saber el breakpoint (`modelMQ.breakpoint`; `device` = computer/tablet/mobile; `listCols` 3/2/0). [confirmado: `main.fmt.js` L1660-1680]

**Ritmo vertical (1440).** Slides centrados verticalmente con flex; header → título 20; título → descripción 20; descripción → share 25; navi `bottom:50px`; header `top:30px`; menú centrado `top:50%`. Lista: `margin-top:120px`, separación entre filas 80–130 px aleatoria. About: 20/35/5/40/40/5 px; back-to-top con 100 px arriba y abajo.

**Espacio negativo.** El bloque de texto central ocupa ≈ 900×250 px en un viewport de 1440×900 (≈ 20 % del área); en blanco (lista/About) menos del 10 %. El espacio negativo es el principal elemento de diseño.

**Alineaciones.** Todo a la izquierda del contenedor salvo "from TANGRAM co.ltd." (derecha) y navi (prev alineado a la derecha de su columna, next a la izquierda: ambos pegados al centro).

**z-index** (`all.css`): canvas 30 · navi 100 · header/sns/menú 110 · slideInfo y slideVimeo 120 · loading y notSupported 200 (existe también 105 y 10000000, sin rol confirmado: probable debug).

---

## 5. Tipografía

**Familia única:** `garamond-premier-pro` (Adobe, Robert Slimbach) servida por Typekit (`use.typekit.net/crs6kth.js`, `webfontloader 1.6.28`; clases `wf-garamondpremierpro-n4/n6/i4-active`). Tres archivos: **400 normal, 400 italic, 600 normal** (`C/network.json` → `fonts`, `C/hero.json` → `fonts`: `display:"auto"`). `html{font-family:garamond-premier-pro,serif}`. Sin pesos 700/800, sin `font-feature-settings`, `font-variation`, `text-wrap` ni `writing-mode`.

**Uso:** 400 en títulos y nombre (grandes); **600 en casi todo el microtexto** (para que Garamond aguante sobre video); 400 italic en navi y contador. Mayúsculas **escritas** (no `text-transform`).

### Escala tipográfica
| Rol | Peso/estilo | Desktop 1440 | Móvil 412 | line-height | letter-spacing |
|---|---|---|---|---|---|
| Nombre home `slideHome_name` | 400 | 50 px | 8vw = 32.96 px | 50 px (móvil 57.68) | 1.35em DOM · 1.33em en canvas (≤1139: 1.02em; móvil 1.1em = 36.26 px) |
| Rol "Filmmaker" | 600 | 24 px | 3.7vw = 15.24 px | 24 px | .6em (móvil .34em = 5.18 px) |
| "from TANGRAM co.ltd." | 400 | 15 px | 3.2vw = 13.18 px | 15 px (móvil 1.7) | .25em (móvil .2em) |
| Número / categoría de obra | 600 | 22 px | 4vw = 16.48 px | 22 px | .1em |
| Título de obra | 400 | 45 px | 7.5vw = 30.9 px | 1.25 | .05em |
| Descripción de obra | 600 | 15 px | 3vw (en panel info) | 1.9 (info: 1.8) | .1em |
| "Share:" | 400 | 16 px | — | 16 px | .2em |
| PLAY | 600 | 20 px | 4vw | 20 px | .1em |
| Navi num/título y contador | 400 italic | 18 px | 14 px (sin título) | 18 px | .075em |
| Wordmark header | 600 | 14 px | oculto | 14 px | .4em (5.6 px) |
| About (header) / sns | 400 | 14 px | 12 px / oculto | 14 px | .2em (móvil .1em) |
| Índice: número | 600 | 22 px | 4vw = 16.48 px | 22 px | .05em |
| Índice: título | 600 (400 ≤959) | 19 px | 4vw = 16.48 px, 400 (lh 1.3 = 21.4 px) | 1.3 | .05em |
| About rol | 600 | 28 px (≤1329: 24) | 3.2vw = 13.18 px | 28 px | .55em (móvil .25em) |
| About nombre | 400 | 60 px (≤1329: 50) | 8vw = 32.96 px | 60 px | 1.38em (1.02em; móvil .55em) |
| About from / email | 600 | 20 px (≤1329: 18) | 3.2vw | 20 px | .1em / .075em |
| About párrafo / Contact | 600 | 15 px (≤1329: 14) | 3.2vw = 13.18 px | 1.9 (móvil 1.6) | .1em (móvil .05em) |
| Loading "TAO TAJIMA" | 600 | 16 px | 16 px | 16 px | .4em |

(Fuentes: `C/hero.json` → `typo`, `C/mobile.json`, `C/inner-pages.json`, `C/all.css`.)

**Tipografía fluida.** No existe: desktop = px fijos por rango; móvil = `N × 1vw` puro con N ∈ {3, 3.2, 3.7, 4, 7.5, 8} sin clamp (a 767 px el título sería 57.5 px). `C/fluid-type.json` no es útil: mide el DOM oculto (h1 16 px, h2 45 px).

**Detalles distintivos**
1. **Tracking monumental** (1.35–1.38em en nombre, .4–.6em en microetiquetas).
2. **`.termination`** — la última letra de cada palabra espaciada va en `<span class="termination">` con `letter-spacing:0 !important` para eliminar el hueco fantasma y alinear al borde exacto (`TAJIM<A>`, `faceboo<k>`, `vime<o>`, `tangram.to<⁄>`). La "O" de TAO en Home va en `slideHome_termination` con tracking propio (1.29em / 1em en canvas).
3. Cursivas de Garamond en el navi (la "J", la "k" con swash).
4. Texto del slide rasterizado: se dibuja con `fillText` en `"garamond-premier-pro"` a 22/45/15 px × DPR (ver 8.3).

**Alternativas gratuitas:**
| Original | Sustituto | Nota |
|---|---|---|
| Garamond Premier Pro 400/600/400i | **EB Garamond** (Google Fonts, OFL; 400, 600, 400 italic) | La más cercana; el 600 en microtexto sobre video también funciona. |
| Display 50–60 px | **Cormorant Garamond** 400/500 | Más contrastada y fina; ideal para el nombre con tracking. |
| Variante literaria | **Cardo**, **Sorts Mill Goudy** | Alternativas de carácter. |

---

## 6. Color, superficies y texturas

**Paleta** (`C/hero.json` → `colors`, `base`; `C/all.css`)
| HEX | Rol | Uso | Contraste |
|---|---|---|---|
| `#000000` | Texto principal en vistas blancas; línea y barra del preloader; X/hamburguesa y header en `.isList`; fondo del overlay Vimeo y del blob | Lista, About, loader | 21:1 sobre `#fff` (AAA) |
| `#ffffff` | Fondo de `html` (`theme-color`); todo el UI sobre video (header, sns, navi, texto, barra oblicua, iconos) | Slides | 21:1 sobre `#000`; sobre footage **variable** |
| `rgba(255,255,255,.7)` | Disco PLAY (`::before`) | PLAY | Texto negro sobre él ≈ depende del video |
| `rgba(255,255,255,.95)` | Panel `slideInfo` (móvil) | Info | — |
| `rgba(255,255,255,.5)` | `::selection` en slides (texto transparente) | Selección | — |
| `#eeeeee` | `::selection` en vistas blancas (texto `#000`) | Selección | 18.1:1 |

Sin acentos, sin grises de texto, sin bordes de color (`border: {}`), sin gradientes (salvo el del loader), sin grano, `mix-blend-mode`, `backdrop-filter`, `clip-path` ni `mask` (`css-analysis.json` vacío) [confirmado].

**Oscurecimiento del footage [confirmado].** Los tres fragment shaders de video terminan con `rgb *= 0.7` (`shaders-runtime.glsl` L216, L313; el de lista usa `vDark = mix(1.0, .7, corners)`): el video siempre se ve **30 % más oscuro**; es lo que da legibilidad al texto blanco (el borrador A lo marcaba como probable).

**Superficies.** Dos estados globales por clase de `<html>`: `.isSlide/.isZoomIn` (UI blanca sobre video) y `.isList/.isZoomOut` (UI negra sobre blanco). Todos los colores del UI cambian con `transition: color .5s linear .5s`: el fondo no cambia por CSS, lo hace el canvas (el slide se funde a blanco con el shader de Home/lista) y el UI espera 0.5 s.

**Colorimetría por obra.** Cada slide impone su gama (azul de puerto en #004/#005, rojo de fuegos en Home, verde de cancha #008, naranja de comida #016, azul cielo plano #018, gris arquitectónico #006). El UI es neutro; el director de arte confía en el footage.

**Scrollbar/overscroll.** `html{overflow-x:hidden; overflow-y:scroll; overscroll-behavior:none}`; `html.isStart{height:auto}`; `html.isStart.isSlide.mac{overflow-y:hidden}`. Sin estilo de scrollbar (`css-analysis.scrollbar = []`).

---

## 7. Imagen, iconografía, 3D y medios

- **Video:** 19 obras + 4 de Home, todos 1920×1080 en Vimeo; el sitio usa el **mp4 SD progresivo** (`player.vimeo.com/external/<id>.sd.mp4?s=…&profile_id=165`), descargado **completo** por XHR `responseType:"blob"` y reproducido `muted loop` desde `URL.createObjectURL`. Solo se mantienen reproduciendo los videos visibles (2). `network.json`: 160 requests "media" (80 `player.vimeo.com` + 80 `vod-progressive-ak.vimeocdn.com` por redirección). Reproductor completo: iframe de Vimeo (`@vimeo/player 2.2.0`).
- **Imágenes estáticas:** `/images/list/<slug>.jpg` (miniaturas del índice, 325×183 mostradas), `/images/shot/<slug>.jpg` (stills por obra, usados en móvil/Safari), `/images/share/share.png` (OG, en `http://`). Solo JPG (`imgFormats {jpg:19}`), `alt=""`, cargadas por JS (`imagesLoaded` + `preloadImageList`), sin `loading=lazy`.
- **Esquinas y radios:** miniaturas rectas; solo círculos (PLAY 160 px, iconos share 30 px).
- **Iconografía (SVG inline):** flecha-pluma (`viewBox 0 0 45 7` header; `0 0 360 7` navi; `0 0 23 5` móvil, puntos `0,5 23,5 8,0 8,4 0,4`); hamburguesa 3 barras 30×3 px (móvil 23×23 con barras de 2 px); X con dos barras a 45° en caja 30×30 (hit-area 42×42); chevrón back-to-top 23×23; iconos share f y pájaro en blanco 30×30; barra oblicua 1×27 (header/navi) o 1×30 (slides) rotada 22°.
- **Logo:** sin logotipo gráfico; el wordmark es tipográfico `TAO TAJIMA` 14/600/.4em. Favicon: `apple-touch-icon.png`, `favicon-32/16`, `safari-pinned-tab.svg`, `manifest`.
- **3D:** no hay modelos (`network.models = []`), ni luces ni post-proceso. three.js se usa como motor 2D de planos con perspectiva real (ver 8.7).
- **Sonido:** ninguno (8.9).

---

## 8. Sistema de movimiento

Arquitectura: **tres capas** coordinadas por clases de estado en `<html>`. (1) Canvas WebGL único (`#three`, fixed, z-index 30, `pointer-events:none`) con videos, texto y lista; (2) DOM de UI con transiciones/keyframes CSS; (3) un `TimelinePlus` (GSAP 1.19) y un `raf` propio a 60 fps que sincronizan ambos. No hay IntersectionObserver, ScrollTrigger ni clases `is-inview` (grep = 0).

### 8.1 Preloader e intro (timeline)
Cadena de arranque (código en `main.fmt.js` ~L440-460) [confirmado]:
1. `html.isLoading isReady`; canvas `display:none`; header/sns/menú fuera de pantalla.
2. WebFontLoader carga Garamond 400/400i/600 → `#loading.isShow` (fade 0.8 s `.47,0,.745,.715`): aparece el nombre y la barra que corre (2 s lineal infinito).
3. Carga `/json/config.json` → `imagesLoaded(document)` → `preloadImageList`.
4. Si `pc && !mac`: arranca el smooth scroll propio. `resize.setMaxRatio(2)`, `raf.setFPS(60)`.
5. **Rasterizado de texto (solo pc):** `CanvasText.draw()` con `html.isDrawingL` (900 px) y luego `isDrawingS` (750 px); dibuja las 20 diapositivas una a una con `TimelinePlus.call(_draw).delay(0.1)` → ≈ 4 s de retardo artificial dentro del preloader.
6. `VideoPlayer.init()` + `routeManager.init()`. Si `videoUsing` (`pc && !safari`): `controllerPreloadVideo` baja los mp4 por XHR blob, **máx. 2 conexiones** (`videoMaxConnection=2`), reintentos hasta 5 con timeout 12 s; "listo" cuando terminan **los 2 primeros**; el resto sigue en segundo plano. El **orden depende de la ruta**: en `/` o `/works/` en orden de lista; en `/about/` invertido; en `/works/<slug>/` por cercanía a la obra pedida (`e, e+1, e-1, e+2, e-2…`) (L1884-1911).
7. `_ready`: inicializa modelos y 5 meshes (`threeList`, `threeHome`, `threeSlide`, `threeBlack`, `threeText`) y `#loading` recibe `.isFinish`.

Timeline visible del cierre (tras `.isFinish`):
| t | Evento |
|---|---|
| 0 ms | barra desaparece (0.1 s); línea `::after` `scaleX 0→1` en **1 s `.645,.045,.175,1`** (frame final: línea de borde a borde) |
| +1.1 s | `_opening()`: `isLoading → isOpening`, `#loading` pierde `.isShow` (0.2 s); en el shader del slide `mask1 0→1` en **1.2 s `Quart.easeInOut`** y `mask2 0→1` en **1.3 s `Cubic.easeInOut` con delay 0.2 s** |
| +1.1…2.4 s | `mask.x` = semialtura visible (la banda negra crece de 1 px a pantalla completa), `mask.y = smoothstep(0,.4,mask1)` mezcla negro→imagen, `mask.z = mask2` desplaza la fase del video para que entre desplazado y se asiente. Frames: `transition-0120ms` (banda negra ~35 px sobre blanco) · `0350ms` (banda panorámica de video) · `0650ms` (video casi a sangre con líneas de flujo) |
| +1 s tras `_opening` (0.3 s si la URL es lista/about) | `_start()`: se borra `#loading`, `isOpening → isStart`; header/sns/menú entran `translate→0` en **0.8 s `.19,1,.22,1`** (salida 0.6 s `.755,.05,.855,.06`); arranca el router |
| +0.5 s | `isSlideText`: el texto entra (8.3); `isSlideNavi` 0.4 s después |

Animación pura tras tener todo descargado ≈ 4.5 s. **Corrección:** los frames `transition-*` de `C/sheet-transition.jpg` NO son una transición entre slides: son esta apertura inicial (carga completa de `/works/asa-dan/`); `motion.json` los marcó `spa:true` por error del capturador.

### 8.2 Scroll
**Veredicto:** en modo slide (home y obras) **no hay scroll nativo** (`html` overflow oculto, `scrollY=0`); todo es scroll virtual con física propia. Las vistas lista/About usan scroll nativo del `window`. [confirmado: `C/scroll.json`, `main.fmt.js`]

**Capa 1 — SmoothScroll propio** (solo `pc && !mac`; `main.fmt.js` L1085-1170): escucha `wheel` y `keydown` en `window` y llama `preventDefault`. Normaliza: `deltaMode 1 → ×50`; si `|delta| > 1.2` → `delta × 250/120`. Cada impulso vive `wheelTime` ms (**1000 ms** en lista; **150 ms** cuando lo usa el slider) y decae con `(1−t)^T`, `T=4` (rueda) / `T=1` (teclado). El módulo emite un evento `scroll` **por frame** mientras haya impulsos vivos. Teclado: ↑/↓ ±100 px, PageUp/PageDown ±1.8×alto, Space ∓1.8×alto (300 ms), Home/End. En Mac (inercia nativa) no se usa y la rueda va directa: `k += deltaY·2e-4` con listener `{passive:true}`.

**Capa 2 — física del slider** (`ControllerSlideSliding`, L1949-2110; constantes literales `_=.002, g=.9, y=.02, S=2e-4, T=5e-4, w=.85, x=.05, C=.8, b=.25·x=.0125, M=.035`) [confirmado]. Estado: `R` posición en slides (continuo, módulo 20), `O` impulso de rueda, `k` velocidad, `E` impulso táctil. Por frame con `n = 60·dt`:
```
cada evento de SmoothScroll:  O += sign(delta) * 0.002          // solo el signo
O = clamp(O, ±0.02);  k += (O + E) * n;  k = clamp(k, ±0.05);  R += k
E *= 0.85;  O *= 0.9;  k *= 0.8                                   // fricciones
si |k| < 0.0125:  R += SineOut(round(R) - R) * 0.035 * n          // imán al entero más cercano
```
Táctil: `E -= (dx + dy) · 5e-4` por `touchmove` (clase `Touch1`). Resultado: la rueda no avanza de uno en uno; un gesto fuerte puede saltar 2 slides (sondeo con 120 px: Home → `/works/prism/` = #018, dos slides; el capturador avanzó 2 por paso) y siempre aterriza en entero. Sensación pesada, inercia ≈ 1 s y snap suave. `isSliding` se enciende mientras `|R − round(R)| ≥ 0.001`.
- Para el shader: `H = R mod 20`, `L = frac(H)` = `progress`, `texture1 = floor(H)`, `texture2 = ceil(H)`; `slideIndex = L<.5 ? floor : ceil`.
- Navegación por URL/prev-next/popstate: no usa la física: `TweenMax.to(this,.5,{positionTarget, ease:Sine.easeOut})` por el camino cíclico más corto + 0.2 s de espera; o lerp `V` (.15 en popstate, .075 viniendo de la lista).
- Secuencia por cambio de slide: `isSlideText/isSlideNavi=false` → +0.7 s `pushState` + título + `isSlideText=true` → +0.4 s `isSlideNavi=true`.
- Sin parallax por capas, sin pin, sin horizontal, sin snap CSS, sin cambio de fondo por scroll (`scrollSnap none`, 0 pin-spacers, 0 `data-scroll`).
- Aviso de consola: 60 errores idénticos `Unable to preventDefault inside passive event listener` (`C/console.json`): `window` `wheel` sin `{passive:false}`. Inocuo aquí.

**Vistas lista/About (DOM):** scroll nativo (smooth propio en desktop no-Mac con `wheelTime 1000`); `scrollerY` alimenta el `position.y` de los planos WebGL cada frame; `ScrollToPlugin` solo para back-to-top y para centrar About. `.isShow` del back-to-top al pasar un umbral.

### 8.3 Reveals y animaciones de entrada
**Texto del slide (WebGL, solo `pc`) [confirmado].** Cada carácter va en un `<span>`; el código mide `offsetLeft/offsetTop/height` y hace `fillText` en blanco a 22/45/15 px × DPR con padding de 20 px en un canvas 2D; esa textura va a un `PlaneBufferGeometry(w,h,w/5,h/5)` (un vértice cada **5 px**) con `RawShaderMaterial`. El vertex shader dispersa: `d = sin(uv·(1,2)·2π)·.25 + .25`; `s = smoothstep(0,1, progress − d.x − d.y)`; posición mezclada hacia `position + offset + onda` (`sin(t·.2 + uv.x·4π + uv.y·8π)·15` en y); `alpha = exponentialOut(1−s)·opacity`. **Entrada:** `progress 2 → 0` en **1.6 s `Cubic.easeOut`**, `offset = (80·dir, −40·dir, 10)`. **Salida:** `0 → 2` en **1.2 s `Cubic.easeOut`**, offset inverso. Dos meshes (current/next) alternan. Opacidad global 0↔1 en 0.25 s lineal al abrir/cerrar Vimeo. Visual: las líneas se doblan como una cinta (`desktop-scroll-06/09.jpg`, `transition-1500ms.jpg`). El DOM queda transparente (selección visible `rgba(255,255,255,.5)`).
- **Móvil/tablet:** sin canvas de texto; el texto DOM real (`#fff`) entra con `opacity/visibility`+`translate` CSS (.2–.8 s).

**UI DOM (CSS)** [confirmado: `all.css`]
| Elemento | from → to | Duración / easing |
|---|---|---|
| Número y título del navi | `scaleY(0)` (origin `0 100%`) → 1 | .2 s `.165,.84,.44,1` |
| Flechas del navi | `translateX(∓100%)` → 0 | .3 s |
| Disco PLAY (`::before`) | `scale(.5)` → 1 + fade | .3 s `.175,.885,.32,1.275` delay .1 s |
| PLAY (texto / chevrón) | `translateX(-10/-20px)` → 0 | .3 s easeOutBack, delay .25 / .2 s |
| Share (fb/tw) | `scale(0)` → 1, escalonado 0 / .1 / .2 s | .3 s easeOutBack |
| Header / sns / menú tras `isStart` | `translateY(-150px)` / `translateX(-100px)` → 0 | .8 s `.19,1,.22,1` |
| Barras del menú | `scaleX(0)` (origin der.) → 1, delays 0/.1/.2 s | .3 s `.77,0,.355,1` |
| Wordmark en Home | `translateX(-200px)` | .3 s `.895,.03,.685,.22` |
| `slideInfo` | `translateX(110%) → 0` | .5 s `.645,.045,.355,1` |
| `backToTop` | `translateY(100px)`+fade → 0 | .4 s `.165,.84,.44,1`, delay .4 s |
| `Home` (lista móvil) | `translateY(-40px)`+fade → 0 | .4 s, delay .3 s |
| Contador de slides | `y=-25·L`, `alpha=SineInOut(1−L)` | por frame, ligado a `progress` |

**Lista:** `#list` y `#about` arrancan `autoAlpha 0` y se muestran con `autoAlpha:1` 0.5 s `Sine.easeOut`; items entran con `addY` (ver 3.7).

### 8.4 Hovers y micro-interacciones
Dos mecanismos: CSS `:hover` solo bajo `.pc`, y un disparador JS `ControllerHover`: los elementos `.hover` (menú, PLAY, share, navi, back-to-top, X de Vimeo) reciben `.isHover` **2/60 s** después de `mouseenter` y se les quita **1 s** después, para que el keyframe corra completo aunque el mouse siga encima; además reinicia el loop ocioso. [confirmado: L1620-1640]

| Elemento | Efecto | Duración / easing |
|---|---|---|
| `.underline` (wordmark, facebook, vimeo, URL, email) | `::after` 1 px `currentColor` `scaleX(0→1)` origin `0 0` (crece de izq. a der.); retrocede con el mismo easing; DPR 1.25/1.5: `scaleY(.8/.5)` | .3 s `.645,.045,.175,1` |
| `About ▸` | flecha `translateX(-12px) → 0` | .3 s `.165,.84,.44,1` |
| Hamburguesa | `menuTrigger_hoverX`: `scaleX 1→0` (origin der., 45 %), cambia a origin izq. (50–55 %), `0→1`; 3 barras escalonadas 0/.1/.2 s | .4 s `.645,.045,.175,1` (loop .5 s) |
| X (lista) | `loopX/loopY` .6 s con delay 0/.15 s; hover `hoverX .5 s` + `hoverY .5 s` | — |
| Disco PLAY | CSS: `::before` → `#000`, texto/chevrón → `#fff` (.2–.3 s `.39,.575,.565,1`). Keyframes: `::before` `scale 1→.75 (20%)→1` .4 s easeOutBack; "PLAY" `translateX(0→-10px)`+opacity 0 al 20 % .4 s `.165,.84,.44,1`; chevrón idem a −20 px | .4 s |
| Navi prev/next | `text_scaleY` (opacity 0 + `scaleY(0)` al 20 %) en num/título; flecha `slideNavi_next_arrow` (opacity 0 + `translateX(-100%)` al 20 %) | .5–.6 s `.165,.84,.44,1` / `.19,1,.22,1` |
| Share | `scale 1→.33 (20%)→1` | .4 s easeOutBack |
| Back-to-top | `translateY(0→15px→0)` | .4 s easeOutBack |
| Item de lista (DOM, pc) | `.list_num>span` → `translateY(25px)` y `.list_title>span` → `translateY(-120%)` (salen por `overflow:hidden`), título con 0.1 s de delay; `.list_thumb` opacity 0 en 0.1 s | .5 s `.215,.61,.355,1` |
| Item de lista (WebGL) | ver abajo | |

**Hover WebGL de la lista [confirmado en código + sondeo `play-list`].** Plano 325×183 con 33×18 segmentos (un vértice cada 10 px): (1) `scale 1→1.25` en **.6 s `Back.easeOut`** (sale en .7 s `Quart.easeOut`, 1 s si se cierra la lista); (2) `hover.z 0→1` en .6 s `Cubic.easeOut` (amplitud del ripple); (3) **ripple local** en el vertex shader: raycast cada frame, `hover.xy` = punto de impacto en UV, desplaza Z con `sin(time.y + dist/32)·24·fuerza`, `fuerza = max(0, 1 − dist/300px)` y atenuación hacia el borde de la lista; (4) **parallax interno** (la imagen está a 1.25×, el mesh se traslada contra el cursor); (5) la textura pasa de la imagen JPG al **video** del trabajo (`texture1=imagen`, `texture2=video`, mezcla con `progress`) y el video solo reproduce con hover; (6) el puntero se suaviza con lerp `.15` por frame a 60 fps.

**Loop ocioso `isLoop` [confirmado: L1646-1660].** Un `TimelinePlus.seri(wait(6), call(loop)).repeat(-1)` se reinicia en cada cambio de ruta o `mouseenter` de un `.hover`; cada 6 s añade `html.isLoop` durante **0.8 s**, que dispara los keyframes `*_loop` de hamburguesa, PLAY (`scale .75` + texto que entra desde −10 px, .6 s) y back-to-top. Refinamiento al borrador B: no es "tras 6 s de inactividad" sino un temporizador repetitivo de 6 s que se **reinicia** con la actividad.

### 8.5 Cursor
No hay cursor custom (`motion.json → cursor.followers = []`, `css-analysis.cursorRules = []`): `cursor:default` en `html`, `cursor:pointer` en enlaces y botones. El único seguimiento del puntero es interno (`pointer` → rAF) y alimenta el raycaster de la lista con lerp .15. No hay parallax de cámara con el mouse. [confirmado]

### 8.6 Transiciones de página
Todas son estados de la misma app (History API; sin recarga; `canvas`, header, menú y sns persisten).
| Transición | Mecanismo | Tiempos |
|---|---|---|
| **Slide ↔ slide** (rueda/teclado/prev-next/popstate) | shader del slide con 2 texturas de video y `progress` continuo | física ≈ 0.8–1.2 s de inercia; 0.5 s `Sine.easeOut` si es por URL/prev-next |
| **Texto** | dispersión independiente (8.3) | sale 1.2 s; entra 1.6 s tras 0.7 s |
| **Slide → Lista** (`isZoomOut`) | el plano del video se encoge a la posición de su miniatura moviendo las **4 esquinas** con inicio `[0,.1,.2,.3]` en orden aleatorio (`createRandomArray(4)`), `smoothStep2(inicio, .7, e)`; sway en Z; el DOM de la lista aparece al final con `autoAlpha = 1 − smoothstep(.1,.6,e)` | `_progress1` y `_progress2` de 1 → 0 en **1.6 s `Cubic.easeInOut`** (0.8 s `Cubic.easeOut` si se interrumpe) (L4082-4104) |
| **Lista → Slide** (`isZoomIn`) | inverso; la miniatura crece a pantalla completa y se oscurece (`vDark 1→.7`) | `progress1 0→.5` en **1.2 s `Cubic.easeInOut`** + `progress2 0→.5` en **1.5 s `Quad.easeInOut`** |
| **Home ↔ Lista** | shader de Home mezcla el video con **blanco** (`exponentialOut`) | 1.5 s `Cubic.easeInOut` (vuelta `Cubic.easeIn`; 0.75 s si se cancela) |
| **PLAY → Vimeo** | blob negro WebGL (8.7) | 1.2 s + 1.2 s con delay .5 s; cierre 1 s `Cubic.easeInOut` |
| **Carga inicial / deep-link** | apertura de banda (8.1) | ≈ 4.5 s |

Deep-links: `/works/<slug>/` y `/about/` arrancan con el mismo preloader.

### 8.7 WebGL, 3D y shaders
**Renderer** [confirmado]: `THREE.WebGLRenderer({antialias:false, alpha:true, canvas:#three})` (el `antialias:true` de `hero.json → webgl` viene del contexto de prueba de Modernizr: contradicción resuelta con el código); `setPixelRatio(min(2, dpr))`; `PerspectiveCamera(60, aspect, 1, 10000)` con `position.z = 0.5/tan(30°)·H ≈ 0.866·H` → **1 unidad de mundo = 1 px CSS en z=0** ("cámara pixel-perfect"). Sin luces, sin modelos, sin post-proceso. Loop propio a 60 fps (`raf.setFPS(60)`). Reloj `uniform vec4 time = (t, t·2π, sin(t·2π), cos(t·2π))` (`time.y` en radianes a 1 Hz).
**Objetos:** `threeSlide` y `threeHome` (planos a pantalla completa), `threeList` (19 `ThreeListItem` 325×183), `threeText` (2 planos con malla cada 5 px), `threeBlack` (blob). Texturas `LinearFilter` sin mipmaps; `needsUpdate` cada frame solo si `video.readyState > HAVE_CURRENT_DATA`; `uvRate` calcula el *cover* 16:9 sobre cualquier aspecto.

**Programas GLSL** (10 en `C/shaders-runtime.glsl`; 6 `RawShaderMaterial` propios, ningún material built-in; sin `SHADER_NAME`):
| # | Programa | Uniforms propios (valores iniciales) | Qué hace |
|---|---|---|---|
| 0+1 | Lista/slide-item | `texture1/2`, `hover(.5,.5,0)`, `corners(0,0,0,0)`, `sway 0`, `translate(-.2,.4)`, `delay(1,1)`, `accel(2,2)`, `waveAmpFreq(0,.5,0,4)`, `waveSpeedPhase(0,.3,0,0)`, `waveBlend(.2,.8)` | VS interpola lista↔pantalla completa por esquina + sway (`sin(t+len/256)·128 + sin(2t+len/32)·64`) + ripple de hover; FS mezcla `texture1→2` con barrido diagonal + onda; `rgb *= mix(1,.7,corners)` |
| 2+3 | Home | `translateDelay(.05,.5,0,.5)`, `accel(.5,4)`, `waveAmpFreq(.1,.4,4,4)`, `waveSpeedBlend(0,.3,.1,1)` | barrido con onda sinusoidal en el frente y mezcla hacia **blanco**; `rgb *= .7` |
| 4+5 | **Slide** (principal) | `uvRate1/2`, `progress`, `mask(1,1,0)`, `translateDelay(-.5,1,1,2)`, `accel(.5,2)`, `waveAmpFreq(0,.5,0,4)` (w=2 en portrait), `waveSpeedBlend(0,.3,.5,.5)` | transición entre dos videos + apertura de banda inicial |
| 6+7 | Blob negro | `size`, `center`, `progress(0,0,0,0)`, `corners(1,1,1,1)`, `opacity` | VS: círculo de radio 158 px (≈ disco PLAY) → rectángulo → pantalla completa, borde ondulante `sin(time.x·20 + ángulo·3)` (amplitud 20 % × `progress.w`); FS `vec4(0,0,0,opacity)` |
| 8+9 | Texto | `texture`, `opacity`, `progress`, `offset(0,0,10)` | dispersión del texto (8.3) |

**Cómo funciona el shader de slide** (no es displacement-map con textura; es matemática pura, una familia que se repite en 3 shaders) [confirmado: `shaders-runtime.glsl` #5]:
1. `delayValue = p·(1 + dx + dy) − uv.y·dy − (1 − uv.x)·dx`, clamp 0–1, con `p = fract(progress + mask.z)` y `delay = (1, 2)`: el frente de la transición recorre la imagen en **diagonal**, más rápido arriba.
2. `translateValue = p + delayValue·accel`; textura 1 sale con `translate (-.5, 1)` y textura 2 entra desde el lado opuesto (`translate·(translateValue − 1 − accel)`); `accel = (.5, 2)` → el eje Y se acelera 4× más en el frente → las imágenes se **estiran en bandas** (líneas de flujo de `transition-0650ms.jpg`).
3. `w = sin(time.y·speed + uv.yx·freq)·amp`, ponderado por `tri(p)·.5 + tri(delayValue)·.5` (onda triangular 0→1→0): la ondulación solo existe **durante** la transición y vale 0 en reposo. Con `freq = (0,4)` solo hay desplazamiento vertical dependiente de x (0.3 Hz).
4. `mirrored(uv)` (UV con espejo `m = mod(v,2); m>1 ? 2−m : m`) evita franjas vacías en los bordes.
5. `rgba = mix(rgba1, rgba2, delayValue)`; apertura: `mix(negro, rgba, mask.y)` y recorte `abs(uv.y·2−1) ≤ mask.x`; al final `rgb *= .7`.

**Blob PLAY.** Geometría: abanico de 128 triángulos con dos atributos (`position` = círculo unitario, `position2` = cuadrado con la misma topología). GSAP: `p1 → .2` en 1.2 s `Cubic.easeOut` y `p2 → .8` en 1.2 s `Cubic.easeInOut` con delay .5; `progress.x = smoothstep(.2,.9,t)`, `.y = smoothstep(.1,.8,t)`, `.z = t`, `.w = tri(smoothstep(0,.9,t))`; al llegar a 1 monta el iframe y apaga el mesh.

### 8.8 Tokens de easing y duración
**Easings CSS** (`css-analysis.json → cubicBeziers`, sumando variantes con/sin espacios; nombres de easings.net):
| cubic-bezier | Nombre | Frec. | Uso |
|---|---|---|---|
| `.39,.575,.565,1` | easeOutSine | 165 | opacity/visibility/color del UI (.1–.2 s), hover del PLAY |
| `.645,.045,.175,1` | variante propia de easeInOutCubic (cola larga; la canónica es `.645,.045,.355,1`) | 110 | subrayados (.3 s), línea del loader (1 s), barras del menú |
| `.165,.84,.44,1` | easeOutQuart | 100 | entradas de navi/texto (.2–.4 s), flecha About |
| `.895,.03,.685,.22` | easeInCirc | 75 | salidas rápidas (wordmark, navi) |
| `.175,.885,.32,1.275` | easeOutBack | 60 | PLAY/Share entrada y hover |
| `.77,0,.355,1` | variante de easeInOutQuart/Cubic | 35 | barras del menú/X al aparecer |
| `.47,0,.745,.715` | easeInSine | 35 | fade del loader |
| `.19,1,.22,1` | easeOutExpo | 30 | UI entra tras el intro (.8 s), flechas navi |
| `.755,.05,.855,.06` | easeInQuint | 20 | UI sale (.6 s) |
| `.645,.045,.355,1` | easeInOutCubic | 20 | panel `slideInfo` |
| `.215,.61,.355,1` | easeOutCubic | 20 | lista: número/título |
| `.55,.085,.68,.53` | **easeInQuad** (el borrador B decía easeOutQuad) | 5 | `::before` del PLAY en estado base |
| `.77,0,.175,1` | easeInOutQuart | 5 | marginal |
`timingKeywords`: `linear` ×365 (casi todos `visibility .Xs linear` y `color .5s linear .5s`).

**Easings JS (GSAP 1.x, `main.fmt.js`):** `Sine.easeOut` ×13, `Cubic.easeOut` ×11, `Quart.easeOut` ×10, `Cubic.easeInOut` ×8, `Quart.easeIn` ×7, `Sine.easeIn` ×7, `Quart.easeInOut` ×4, `Quad.easeInOut` ×3, `Sine.easeInOut` ×2, `Back.easeOut` ×1 (hover de lista; overshoot por defecto 1.70158), `Expo.easeOut` ×1, `Linear` ×1. Alias propios `Ease._1_SineOut`, `_3_CubicOut`, `_4_QuartInOut`…

**Duraciones:** micro .1–.3 s (`.2s` ×155, `.3s` ×120) · keyframes de hover/loop .4–.6 s · cambio de estado UI .5–.6 s · entrada de UI tras intro .8 s · hover WebGL de lista .6–.7 s (1 s al cerrar) · salida de texto 1.2 s · entrada de texto 1.6 s (+0.7 s de espera) · apertura de banda 1.2/1.3 s (+.2) · zoom lista↔slide 1.2/1.5 s · blob 1.2 s (+1.2 s con delay .5) · loop ocioso cada 6 s, 0.8 s activo · loader: línea 1 s, barra 2 s lineal infinita, fade .8 s. **Stagger:** CSS en múltiplos de .1 s (menú 0/.1/.2; share 0/.1/.2; PLAY .25/.3); JS: esquinas `[0,.1,.2,.3]`; el diagonal del shader hace de stagger espacial.

### 8.9 Sonido
**No aplica:** no hay audio. `network.json`: 0 requests de audio (los 160 "media" son mp4); `main.fmt.js`: 0 referencias a Audio/AudioContext/Howler; los `<video>` se crean `muted loop`; no hay toggle de sonido en el DOM. `AudioContext` en `lib-body` pertenece a three.js (falso positivo de `summary.json`). El sonido solo se oye dentro del iframe de Vimeo, controlado por el usuario. [confirmado]

---

## 9. Componentes (inventario y especificaciones)

| # | Componente | Selector / estructura | Especificación clave | Estados |
|---|---|---|---|---|
| 9.1 | Wordmark + About | `#header.slash > a#header_home.underline + a#header_about` | `fixed; top:30; left:40`; 14/600/.4em; barra oblicua 1×27 a 22° en `left:150`; flecha About 45×7 | Home: wordmark `translateX(-200)` y About `translateX(-165)`; hover: subrayado / flecha avanza; `.isList` negro |
| 9.2 | sns | `#sns.slash` | `fixed; top:30; right:40`; `facebook / vimeo` 14/400/.2em, `margin-left:30` | hover `.underline`; oculto en móvil |
| 9.3 | Botón menú | `.menuTrigger > #menuTrigger_open + #menuTrigger_close` | 30×30 (móvil 23×23, `top:13; left:15`, barras de 2 px), barras 30×3 a tops 3/13/23; X con hit-area 42×42; `href=/works/` (open) y `/` (close) | oculto `scaleX(0)` origin der.; `isHover` `hoverX`; `isLoop` `loopX/Y`; `pointer-events:none` fuera de `.isSlide` |
| 9.4 | Slide Home | `#slideHome > h1.slideHome_container > span ×3` | 900 px centrado; 24/50/15 px; tracking .6/1.35/.25em; `termination` | texto = textura; DOM transparente; pointer solo con `isSlideNavi` |
| 9.5 | Slide de obra | `#slideWorks > .slideWorks_container > header + h2/h1 + description + share + a.play` | 900 px; título 720; ver 3.3 | `isDrawingL/S` oculta el PLAY mientras se rasteriza; `isSlideVimeoStart` lo bloquea |
| 9.6 | Disco PLAY | `a.slideWorks_play.hover > span`, `::before`, `::after` | 160×160, `top:-10; right:0`; círculo `rgba(255,255,255,.7)` (::before); "PLAY" 20/600 negro; chevrón 12×12 borde 2 px | hover `#000/#fff`; `isHover` keyframes; `isLoop`; tablet 100 px; móvil 26vw |
| 9.7 | Share | `.slideWorks_share_facebook/_twitter.hover` | círculos 30×30, SVG blanco, `top:-8; left:58/93`; enlaces `facebook.com/share.php?u=` y `twitter.com/share?url=…&text=` | entran `scale(0→1)`; hover `scale .33→1` |
| 9.8 | Navi prev/next | `#slideNavi > a#slideNavi_prev/_next + #slideNavi_count` | ver 3.4 | hover `text_scaleY` + flecha; `ellipsis`; se oculta con Vimeo |
| 9.9 | Contador | `#slideNavi_count` | `#004` / `#003` apilados que ruedan y `019` fijo | ligado a `progress` por frame |
| 9.10 | Vista lista | `#list > ul > li.list_item > a > .list_num + .list_thumb > img + h2.list_title` | ver 3.7; posiciones por JS (`absolute`) | hover DOM + WebGL; en ≤959 fila horizontal (thumb 35vw + título 45vw, `padding-left:6vw`, num `top:-16px`) |
| 9.11 | About | `#about > h2(.about_position + .about_name) + .about_from + p.about_description + .about_contact` | ver 3.8 | `.underline` en URL y email |
| 9.12 | `.underline` | contenedor `position:relative` + `::after` | 1 px, `scaleX(0)` origin `0 0`; `.pc :hover` → `none`; `.3s .645,.045,.175,1`; `background-color .5s linear .5s` | retina `scaleY(.8/.5)` |
| 9.13 | Barra oblicua | `.slash::before` | 1×27 px (slides 1×30) `rotate(22deg)` | `scaleY(0)` al colapsar en Home |
| 9.14 | Overlay Vimeo | `#slideVimeo > iframe + .slideVimeo_close` | `fixed; z120`; X 30×30 en `top/right:25`; iframe con fade .2 s | `isSlideVimeoStart/End/Cancel` |
| 9.15 | Panel `information` | `#slideInfo` | ver 3.10 | solo móvil |
| 9.16 | Back to top | `#backToTop` | 50×35, chevrón 23×23 | `.isList .isShow` |
| 9.17 | Loader | `#loading > .loading_name + .loading_bar` + `::after` | ver 3.1 | `.isShow`, `.isFinish` |
| 9.18 | Enlace `Home` (móvil) | `.list_home` | 16.5 px/600, flecha 25×5; abre `/` | entra `translateY(-40→0)` .4 s |
| 9.19 | Bloque redes About (móvil) | `.about_sns` | `facebook ▸ vimeo ▸` 3.2vw/600, flecha 6.1vw | oculto en desktop |
| 9.20 | Pantalla "no soportado" | `.notSupported` | Times New Roman 24 px, ls 1em | si falla WebGL/Modernizr |

**Elementos que NO existen:** banner de cookies, formularios, newsletter, buscador, paginación, toggle de sonido/idioma, marquee, cursor custom, badges.

---

## 10. Responsive y móvil

Móvil Pixel 7 (412×915; viewport medido 412×839) [`C/mobile.json`, `C/sheet-mobile.jpg`]:
- **Hero móvil:** fondo con still/video vertical (azul degradado con cabras en un acantilado). Texto centrado: "Filmmaker" 15.24 px, "TAO" / "TAJIMA" en **dos líneas** (`br` visible, 32.96 px/lh 57.68/ls 1.1em), "from / TANGRAM co.ltd." 13.18 px en dos líneas; contenedor 74vw con `margin-bottom:8vw`. Arriba: hamburguesa 23×23 (x 15, y 13) y "About ▸" 12 px a la derecha (x 334–397, y 15). Abajo: navi `#001 ◄── ──► #019` a `bottom:25px`, 14 px, sin títulos.
- **Slide de obra:** solo número+categoría (4vw), título 7.5vw (30.9 px), botón `information` (4vw, subrayado) y el disco PLAY (26vw ≈ 107 px) alineados arriba-izquierda (`justify-content:flex-start; padding-top:22vw; padding-left:6vw`); descripción y Share viven en el panel `information` (3.10).
- **Menú = vista lista:** la hamburguesa pasa a X negra; el video se funde a blanco (frame `mobile-menu-1150ms.jpg`: miniaturas bajo un degradado blanco); aparece `Home ▸` y una lista vertical de 19 filas con miniatura 144×81 (35vw) + título 16.48 px/400 (51vw de ancho, `padding-left:4vw`), número 16.48 px/600 que flota arriba de la miniatura (`top:-3.2vw`); paso entre filas ≈ 131 px; `padding` lateral 7vw, `margin-top:20vw`.
- **About móvil:** al final de la lista (≈120 px de aire): Filmmaker 13.2 px/.25em · TAO TAJIMA 33 px/.55em en una línea · from + URL · párrafo 13.2 px/lh 1.6 en 4 líneas · `facebook ▸ vimeo ▸` · Contact + email (`mobile-scroll-05…10.jpg`).
- **Qué cambia en JS** (`config`: `videoUsing = pc && !safari`, `canvasTextUsing = pc`, hover solo `pc`, Vimeo solo `pc`, smooth scroll solo `pc && !mac`) [confirmado]: sin video (stills `/images/shot/*.jpg`), sin canvas de texto (DOM real `#fff` en ≤959), sin hovers ni raycast, sin overlay Vimeo (PLAY abre Vimeo fuera). El WebGL de transición entre slides se conserva [probable: no hay frame móvil de la transición]; `waveAmpFreq.w` pasa de 4 a 2 en portrait.
- **Gestos:** swipe vertical (`Touch1`, un dedo, `E −= (dx+dy)·5e-4`); `touchmove` con `passive:false` solo en modo slide (se quita en lista y con `slideInfo`).
- **iOS:** `disabledZoom` (bloquea doble-tap <500 ms y pinch), `resize` forzado 1 s tras habilitar, reglas `.ios .slideNavi` (navi vertical con flecha de 43 px y solo "next" centrado). El `viewport` ya bloquea zoom (`user-scalable=no`).
- **Tablet (960–768):** lista como filas, PLAY 100 px (texto 15 px, chevrón 8×8 con borde 1 px), contenedores 560 px.
- **Landscape móvil:** `main.style.height = innerHeight` (JS `_onResize`) y PLAY 16vw.

---

## 11. Páginas interiores

Todas son la misma app con distinto estado inicial.
1. **`/works/asa-dan/`** (`C/sheet-inner1.jpg`, `C/shots/inner1-*.jpg`): preloader completo (banda negra → video) y luego slide `#005 / client work`, `h1` con el título, descripción, Share, PLAY y navi con vecinos #006 (prev) y #004 (next). `inner1-scroll-05…14` son las demás obras al seguir con la rueda. Es un deep-link a un slide; su carga explica los frames `transition-*`.
2. **`/about/`** (`C/sheet-inner2.jpg`, `inner2-scroll-04…13.jpg`): arranca con preloader, abre la vista lista (6 miniaturas visibles 019/018/017/016/015/014 en 3 columnas escalonadas) y tras 0.5 s hace `scrollTo` 0.6 s hasta la ficha About, con la miniatura de "Night Stroll" asomando arriba; el chevrón back-to-top aparece abajo. Sin plantilla distinta; `document.title` = "About | TAO TAJIMA | Filmmaker".
3. **`/works/`**: abre la vista lista (hamburguesa), `title` "Works | …".
Diferencia con la home: la home añade el slide "Filmmaker / TAO TAJIMA" y oculta el wordmark del header en él.

---

## 12. Stack técnico y arquitectura front

| Tecnología | Evidencia | Confianza |
|---|---|---|
| **three.js r86dev** | `REVISION="86dev"` en `lib-body.pack.min.js`; en vivo `THREE.REVISION` (sondeo `open-burst`) | confirmado |
| **GSAP 1.19.1** (TweenMax, TweenLite, TimelineMax, CSSPlugin, EasePack) + **ScrollToPlugin 1.8.0** | cabeceras `VERSION: 1.19.1` y `version:"1.8.0"`; `TweenMax.version` en vivo | confirmado |
| **TimelinePlus** propio ("TimelinePlus for TimelineMax, v0.3", © Yuichiroh Arai 2016): helpers `seri`, `para`, `wait`, `call`, `set` | `lib-body…`; usado en todo `main.js` | confirmado |
| **Vimeo Player 2.2.0** | cabecera `@vimeo/player v2.2.0` | confirmado |
| **webfontloader 1.6.28** + Typekit kit `crs6kth` | cabecera; `capIntro.classAdds` | confirmado |
| **imagesLoaded 4.1.2** | cabecera; `new imagesLoaded(document,{background:false})` | confirmado |
| **Modernizr 3.5.0** + UA propio (`Useragnt`, `Allocatr`, clases `pc/mac/ios/chrome…`) | `lib-head.pack.min.js`; `html.className` | confirmado |
| TypeScript → webpack 3, módulos numerados `function(e,t,o)` + `__extends`; patrón Model/Event propio (`modelState`, `modelSlide`, `modelList`, `modelMQ`, `routeManagerPlus`, `ControllerX`); sin framework | `extra/main.fmt.js` (4618 líneas; `main.js` 33 KB transferido); `hero.json → fw` todo `false` | confirmado |
| **SmoothScroll propio** (no Lenis/Locomotive), activo solo `pc && !mac` | `main.fmt.js` L1085-1170; `scrollInfo.lenisClass false` | confirmado |
| **Física de slides** `ControllerSlideSliding` con constantes `.002/.9/.02/2e-4/5e-4/.85/.05/.8/.0125/.035` | L1949 | confirmado |
| **History API propia** (`routeManagerPlus`) | `pushState` en el bundle; sondeo `slide-burst` | confirmado |
| WebGL: `WebGLRenderer({antialias:false, alpha:true})`, `PerspectiveCamera(60,…,1,1e4)`, 6 `RawShaderMaterial` | L231-232 y 6 `new THREE.RawShaderMaterial` | confirmado |
| Datos: JSON estático `/json/config.json` (19 obras + 4 videos de Home; campos `slug,title,category,description,vimeo_id,vimeo_width/height,vimeo_digest`) | `C/extra/config.json` | confirmado |
| Hosting Apache clásico (sin CDN propia); videos en Vimeo CDN; fuentes Typekit | `curl -sI`, `network.json → hosts` | confirmado |
| GA: `UA-110018907-1` + GA4 `G-0J51EB3VDN` | `raw.html`, `network.json` | confirmado |
| Firma `console.log("made by http://homunculus.jp/")` | `main.fmt.js` L479 | confirmado |
| Versionado por query: `main.js?date=20171208`, `main.css?date=20180616` | `raw.html` | confirmado |

**Arquitectura front.** Una sola página HTML casi vacía (`<main>` con `#slideHome`, `#slideWorks`, `#slideNavi`, `#slideInfo`, `#slideVimeo`, `#list`, `#about`, `#backToTop`, `#loading`, canvas `#three`) que el JS plantilla (`Template.initSlide*`) y llena con datos de `config.json`. El estado vive en `modelState` y se refleja en clases de `<html>`; el CSS reacciona. Los meshes WebGL leen los mismos modelos. `main.js` hace `Allocatr.primary` (instancia primaria; `secondary` para otra instancia).

**Falsos positivos descartados** (`summary.json → libs` por regex): **jQuery** (`typeof jQuery` = undefined; la cadena está dentro de GSAP/gtag), **Contentful, WordPress, YouTube** (solo dentro de `gtag/js` de Google), **WebAudio/AudioContext** (código de three.js; 0 llamadas de audio en `main.js`), **Lenis, Locomotive, ScrollTrigger, SplitText de GSAP, Barba, R3F, OGL** (no existen; el "SplitText" del sitio es una función propia que envuelve cada carácter en `<span>`).

---

## 13. Rendimiento, accesibilidad y SEO

**Rendimiento** (`C/network.json → perf`): DOMContentLoaded 5.3 s, load 5.8 s, 53 recursos de primer nivel, **2.7 MB** transferidos (en headless). JS: `lib-body.pack.min.js` 656 KB (three r86 + GSAP + Vimeo + loaders, sin tree-shaking), `main.js` 33 KB (160 KB sin comprimir), `lib-head` 4 KB, 2 gtag (137 + 168 KB). Video: 19+4 mp4 SD de Vimeo bajados **completos** por XHR→blob con 2 conexiones simultáneas (principal coste; potencialmente cientos de MB en una sesión); solo 2 texturas de video se actualizan a la vez. GPU: DPR tope 2, `antialias:false`, mallas densas calculadas en vertex shader (lista 33×18×19; texto cada 5 px). CPU: rasterizado de texto ×2 tamaños ×20 slides al inicio. Sin lazy-loading; carga secuencial por JS. Fragilidad: URLs firmadas de Vimeo en `config.json` (pueden caducar) [no probado]. 0 errores de red (`errors.json = []`); solo los 60 avisos de `preventDefault` pasivo.

**Accesibilidad**
- Sin `prefers-reduced-motion` (`css-analysis.reducedMotion = []`; grep JS = 0); no hay pausa de video/animación. El loop de UI cada 6 s no se puede desactivar.
- `viewport` con `maximum-scale=1,user-scalable=no`: zoom bloqueado.
- Texto de slide en canvas (desktop); el DOM transparente sí existe y es seleccionable, pero la lectura por lector de pantalla no está cuidada.
- Sin `aria-*`; los botones de menú son `<a>` sin texto ni `aria-label`; `alt=""` en las 19 miniaturas (el `h2` compensa).
- Foco visible no definido (`a:active,a:hover{outline-width:0}`). Landmarks: `header`, `main`, `footer`, sin `<nav>`.
- Contraste: 21:1 en vistas blancas; texto blanco sobre footage sin garantía (zonas <3:1 en slides claros).
- Teclado: la rueda y ↑/↓/PageUp/PageDown/Space mueven el carrusel (smooth scroll propio).

**SEO/meta** (`C/hero.json → meta`): `<title>TAO TAJIMA | Filmmaker</title>`, description "A director and film maker with the Tokyo visual design studio Tangram.", OG completo (type website, title, site_name, image `http://taotajima.jp/images/share/share.png`, url), `twitter:card=summary_large_image`, `theme-color:#ffffff`, `lang="ja"` (desajuste), `format-detection telephone=no`, manifest, mask-icon, apple-touch-icon. Sin JSON-LD, sin canonical, og:image en `http`; sin sitemap ni robots (404). Las fichas comparten el shell y actualizan `<title>` por JS. h1 = nombre en Home; en fichas el h1 es el título de obra.

---

## 14. Cómo replicarlo (receta paso a paso)

**Stack recomendado.** Vite + TypeScript + three.js moderno (≥0.160) + GSAP 3 (`gsap.to/fromTo`, `delayedCall`) + CSS puro. Sin framework de UI: el estado vive en un objeto con eventos y clases en `<html>`. Fuente: EB Garamond (400, 600, 400 italic) + Cormorant Garamond para el nombre. Videos: mp4 H.264 de 720p en tu propio CDN (o Vimeo progresivo), 3–6 MB por obra.

**Estructura de proyecto**
```
/index.html            shell: #three, #loading, #slideHome, #slideWorks, #slideNavi, #list, #about
/public/json/config.json   obras: slug,title,category,description,vimeo_id,video_url,still
/public/video/*.mp4  /public/images/{list,shot}/*.jpg
/src/state.ts          modelState + clases en <html> (isLoading, isSlide, isList, isSlideText…)
/src/router.ts         History API: /, /works/, /about/, /works/<slug>/ (deep-links, popstate)
/src/scroll/smooth.ts  impulsos de rueda/teclado    /src/scroll/slider.ts  física R,k,O,E + snap
/src/gl/manager.ts     renderer, cámara pixel-perfect, reloj
/src/gl/slide.ts       plano + shader de transición + máscara de apertura
/src/gl/text.ts        rasterizado a canvas + malla densa + vertex shader
/src/gl/list.ts        meshes de miniaturas, hover ripple, zoom con 4 esquinas
/src/gl/blob.ts        blob negro del PLAY
/src/ui/*.css          loader, header, navi, play, list, about (todo con transiciones de clase)
```

**Orden de construcción**
1. Tokens (sección 15), fuentes y shell HTML con el UI en DOM (header, navi, PLAY, lista, About) sin WebGL: debe verse bien sobre un `<img>` oscuro.
2. Router con deep-links + `modelState` + clases de `<html>`; textos desde `config.json`.
3. Canvas `#three`, cámara pixel-perfect (`z = 0.5·H/tan(30°)`) y un plano a pantalla completa con un video como textura; `rgb *= .7`.
4. Física de scroll virtual (snippet 14.3) y shader de transición (14.4) con dos texturas.
5. Texto como textura + dispersión (14.5); DOM del slide con `color:transparent` y `::selection` visible.
6. Preloader: DOM + mask de apertura en el shader (14.2).
7. Lista: layout con offsets por columna, planos WebGL, hover (ripple + escala 1.25 `back.out` + video), zoom lista↔slide con 4 esquinas desfasadas.
8. PLAY: blob negro WebGL → iframe de Vimeo. Panel `information` y `touch` en móvil; stills sin canvas de texto.
9. Micro-interacciones CSS (`.underline`, hamburguesa, PLAY) + `isHover` + `isLoop` (14.6).
10. Accesibilidad que el original no tiene: `prefers-reduced-motion` (detener el loop y reducir la transición a crossfade), `aria-label` en menú, foco visible, `alt`, quitar `user-scalable=no`.

### 14.1 CSS base: tracking sin hueco fantasma, subrayado, barra oblicua, disco PLAY
```css
:root{--ease-in-out:cubic-bezier(.645,.045,.175,1);--ease-out-quart:cubic-bezier(.165,.84,.44,1);
  --ease-out-back:cubic-bezier(.175,.885,.32,1.275);--ease-out-expo:cubic-bezier(.19,1,.22,1);--ease-sine:cubic-bezier(.39,.575,.565,1)}
html{background:#fff;font-family:'EB Garamond',serif;overflow:hidden;overscroll-behavior:none}
.tracked{letter-spacing:1.35em;white-space:nowrap}
.tracked .end{letter-spacing:0!important}              /* <span class="end">A</span> en la última letra */
.u{position:relative}
.u::after{content:"";position:absolute;left:0;right:0;bottom:-2px;height:1px;background:currentColor;
  transform:scaleX(0);transform-origin:0 0;transition:transform .3s var(--ease-in-out)}
@media (hover:hover){.u:hover::after{transform:none}}
.slash::before{content:"";position:absolute;width:1px;height:27px;background:currentColor;transform:rotate(22deg)}
.play{position:absolute;top:-10px;right:0;width:160px;height:160px;border-radius:50%}
.play::before{content:"";position:absolute;inset:0;border-radius:50%;background:rgba(255,255,255,.7);
  transform:scale(.5);opacity:0;transition:transform .3s var(--ease-out-back) .1s,opacity .2s var(--ease-sine) .1s}
.play span{position:absolute;inset:72px 0 auto;text-align:center;font:600 20px/1 'EB Garamond',serif;letter-spacing:.1em;color:#000;
  opacity:0;transform:translateX(-10px);transition:transform .3s var(--ease-out-back) .25s,opacity .2s var(--ease-sine) .25s,color .3s var(--ease-sine)}
.isSlideNavi .play::before{transform:none;opacity:1}
.isSlideNavi .play span{transform:none;opacity:1}
.play:hover::before{background:#000}.play:hover span{color:#fff}
```

### 14.2 Loader (línea que se abre en banda) y apertura en el shader
```css
.loading{position:fixed;inset:0;z-index:200;background:#fff;font:600 16px/1 'EB Garamond',serif;letter-spacing:.4em;opacity:0;transition:opacity .8s cubic-bezier(.47,0,.745,.715)}
.loading.isShow{opacity:1}
.loading_name{position:absolute;bottom:calc(50% + 25px);width:100%;text-align:center}
.loading_bar{position:absolute;top:50%;left:calc(50% - 100px);width:200px;height:1px;overflow:hidden}
.loading_bar::before{content:"";position:absolute;width:2400px;height:1px;animation:bar 2s linear infinite;
  background:linear-gradient(90deg,transparent 5.5%,#000 11.1% 16.7%,transparent 22.2% 27.8%,#000 33.3% 38.9%,transparent 44.4% 55.6%,#000 61.1% 66.7%,transparent 72.2% 77.8%,#000 83.3% 88.9%,transparent 94.4%)}
@keyframes bar{from{transform:translateX(-1200px)}to{transform:none}}
.loading::after{content:"";position:absolute;top:50%;left:0;width:100%;height:1px;background:#000;transform:scaleX(0);transition:transform 1s var(--ease-in-out)}
.loading.isFinish::after{transform:scaleX(1)}
```
```js
// tras .isFinish: esperar 1.1 s, quitar el loader y abrir la banda en el shader (uMask = vec3 x,y,z)
gsap.delayedCall(1.1, () => {
  loading.remove(); html.classList.replace('isLoading','isStart');
  const m = { a: 0, b: 0 };
  gsap.to(m, { a: 1, duration: 1.2, ease: 'power4.inOut',
    onUpdate: () => { uMask.value.x = m.a; uMask.value.y = smoothstep(0, .4, m.a); } });
  gsap.to(m, { b: 1, duration: 1.3, delay: .2, ease: 'power3.inOut', onUpdate: () => (uMask.value.z = m.b) });
});
// fragment: mask.x = semialtura visible; mix(negro, imagen, mask.y); fase = fract(progress + mask.z)
```

### 14.3 Scroll virtual con snap (valores medidos)
```ts
// impulsos del "smooth scroll": cada rueda vive 150 ms y emite +-0.002 por frame
const impulses: {t0:number; dir:number}[] = [];
addEventListener('wheel', e => { e.preventDefault(); impulses.push({ t0: performance.now(), dir: Math.sign(e.deltaY) || 1 }); }, { passive:false });
let R = 0, k = 0, O = 0, E = 0; const N = slides.length;           // N = 20 (Home + 19)
renderer.setAnimationLoop((_, __) => {
  const n = clock.getDelta() * 60, now = performance.now();
  for (let i = impulses.length - 1; i >= 0; i--) {
    if (now - impulses[i].t0 > 150) impulses.splice(i, 1); else O += impulses[i].dir * 0.002;
  }
  O = Math.max(-.02, Math.min(.02, O));
  k = Math.max(-.05, Math.min(.05, k + (O + E) * n)); R += k;
  E *= .85; O *= .9; k *= .8;
  if (Math.abs(k) < .0125) R += Math.sin((Math.round(R) - R) * Math.PI / 2) * .035 * n;   // SineOut hacia el entero
  const H = ((R % N) + N) % N;
  u.uProgress.value = H % 1; setTextures(Math.floor(H) % N, Math.ceil(H) % N);
  state.slideIndex = (H % 1) < .5 ? Math.floor(H) % N : Math.ceil(H) % N;   // cambia URL y texto al cruzar .5
  renderer.render(scene, camera);
});
// táctil: E -= (dx + dy) * 5e-4 por touchmove
```

### 14.4 Shader de transición (diagonal + estiramiento + onda + espejo + 30 % más oscuro)
```glsl
// fragment (RawShaderMaterial, GLSL1)
precision highp float; varying vec2 vUv;
uniform sampler2D uTex1, uTex2; uniform float uProgress, uTime;     // uTime = segundos * 2π
uniform vec2 uTranslate;   // (-.5, 1)
uniform vec2 uDelay;       // (1, 2)
uniform vec2 uAccel;       // (.5, 2)
uniform vec2 uWaveAmp, uWaveFreq, uWaveSpeed;   // (0,.5) (0,4) (0,.3)
vec2 mirrored(vec2 v){ vec2 m = mod(v, 2.); return mix(m, 2. - m, step(1., m)); }
float tri(float v){ return mix(v, 1. - v, step(.5, v)) * 2.; }
void main(){
  float d = clamp(uProgress * (1. + uDelay.x + uDelay.y) - vUv.y * uDelay.y - (1. - vUv.x) * uDelay.x, 0., 1.);
  vec2 t  = vec2(uProgress) + d * uAccel;
  vec2 w  = sin(uTime * uWaveSpeed + vUv.yx * uWaveFreq) * uWaveAmp;
  vec2 xy = (tri(uProgress) * .5 + tri(d) * .5) * w;                // la onda solo existe durante la transición
  vec4 a = texture2D(uTex1, mirrored(vUv + uTranslate * t + xy));
  vec4 b = texture2D(uTex2, mirrored(vUv + uTranslate * (t - 1. - uAccel) + xy));
  gl_FragColor = vec4(mix(a, b, d).rgb * .7, 1.);
}
```

### 14.5 Texto como textura con dispersión por vértice
```ts
// 1) rasterizar: un canvas por slide con el mismo tipo y espaciado que el CSS (EB Garamond)
function rasterize(el: HTMLElement, w: number, h: number, dpr: number) {
  const c = document.createElement('canvas'); c.width = (w + 40) * dpr; c.height = (h + 40) * dpr;
  const ctx = c.getContext('2d')!; ctx.fillStyle = '#fff'; ctx.textBaseline = 'alphabetic';
  el.querySelectorAll<HTMLElement>('[data-line]').forEach(line => {
    const cs = getComputedStyle(line); ctx.font = `${cs.fontWeight} ${parseFloat(cs.fontSize) * dpr}px 'EB Garamond'`;
    (ctx as any).letterSpacing = parseFloat(cs.letterSpacing) * dpr + 'px';
    const r = line.getBoundingClientRect(), b = el.getBoundingClientRect();
    ctx.fillText(line.textContent!, (r.left - b.left + 20) * dpr, (r.top - b.top + parseFloat(cs.fontSize) * .78 + 20) * dpr);
  });
  const tex = new THREE.CanvasTexture(c); tex.minFilter = THREE.LinearFilter; return tex;
}
// 2) malla densa: un vértice cada 5 px
const geo = new THREE.PlaneGeometry(w + 40, h + 40, (w + 40) / 5, (h + 40) / 5);
// 3) entrada/salida (GSAP 3): progress 2→0 en 1.6 s, 0→2 en 1.2 s, offset según el sentido
gsap.fromTo(uProgress, { value: 2 }, { value: 0, duration: 1.6, ease: 'power3.out' }); uOffset.value.set(80 * dir, -40 * dir, 10);
```
```glsl
// vertex
attribute vec3 position; attribute vec2 uv; uniform mat4 projectionMatrix, modelViewMatrix;
uniform float uProgress, uTime, uOpacity; uniform vec3 uOffset; varying vec2 vUv; varying float vAlpha;
const float TAU = 6.2831853;
void main(){
  vUv = uv; vec3 far = position + uOffset;
  far.y += sin(uTime * .2 + uv.x * 2. * TAU + uv.y * 4. * TAU) * 15.;
  vec2 d = sin(uv * vec2(1., 2.) * TAU) * .25 + .25;
  float s = smoothstep(0., 1., uProgress - d.x - d.y);
  vAlpha = (1. - pow(2., -10. * (1. - s))) * uOpacity;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(mix(position, far, s), 1.);
}
```

### 14.6 Layout flotante de la lista, `isHover` e `isLoop`
```ts
// columnas con offsets iniciales distintos y huecos aleatorios (algoritmo medido)
function layout(items: HTMLElement[], cols: 2 | 3) {
  const gutter = cols === 3 ? 60 : 100, tops = cols === 3 ? [50, 0, 100] : [50, 0];
  items.forEach((el, i) => { const c = i % cols;
    el.style.left = c * (325 + gutter) + 'px'; el.style.top = tops[c] + 'px';
    tops[c] += el.clientHeight + (80 + 10 * Math.floor(Math.random() * 6)); });
  list.style.height = Math.max(...tops) + 'px';
}
// micro-interacciones: el keyframe siempre corre completo y el loop de 6 s se reinicia con la actividad
document.querySelectorAll('.hover').forEach(el => el.addEventListener('mouseenter', () => {
  el.classList.remove('isHover'); clearTimeout((el as any)._t);
  (el as any)._t = setTimeout(() => { el.classList.add('isHover');
    (el as any)._t = setTimeout(() => el.classList.remove('isHover'), 1000); }, 33);
  restartLoop();
}));
let loopTimer: number;
function restartLoop(){ clearInterval(loopTimer); loopTimer = setInterval(() => {
  document.documentElement.classList.add('isLoop'); setTimeout(() => document.documentElement.classList.remove('isLoop'), 800); }, 6000); }
```
```css
@keyframes bar{0%{transform-origin:100% 0;transform:none}45%{transform-origin:100% 0;transform:scaleX(0)}55%{transform-origin:0 0;transform:scaleX(0)}100%{transform-origin:0 0;transform:none}}
.menu.isHover i:nth-child(1),.isLoop .menu i:nth-child(1){animation:bar .4s var(--ease-in-out) 0s}
.menu.isHover i:nth-child(2),.isLoop .menu i:nth-child(2){animation:bar .4s var(--ease-in-out) .1s}
.menu.isHover i:nth-child(3),.isLoop .menu i:nth-child(3){animation:bar .4s var(--ease-in-out) .2s}
@keyframes pulse{0%{transform:none}20%{transform:scale(.75)}100%{transform:none}}
.play.isHover::before{animation:pulse .4s var(--ease-out-back)}
```
Hover WebGL de miniatura: `gsap.to(mesh.scale,{x:1.25,y:1.25,duration:.6,ease:'back.out(1.7)'})`; salida `.7 s power4.out`; ripple en el vertex `pos.z += sin(uTime + len/32.)*24.*max(0.,1.-len/300.)*uHover`.

---

## 15. Design tokens

```css
:root{
  /* color */
  --c-black:#000000; --c-white:#ffffff;
  --c-play-bg:rgba(255,255,255,.7); --c-info-bg:rgba(255,255,255,.95);
  --c-sel-light:#eeeeee; --c-sel-on-video:rgba(255,255,255,.5);
  --video-dim:.7;                      /* rgb *= .7 en el shader */
  /* fuentes (original: garamond-premier-pro; libre: EB Garamond) */
  --font:'garamond-premier-pro','EB Garamond',Garamond,serif;
  --fw-regular:400; --fw-semibold:600;
  /* escala desktop (px fijos por rango, sin fluidez) */
  --fs-name:50px; --fs-about-name:60px; --fs-title:45px; --fs-role:24px; --fs-about-role:28px;
  --fs-num:22px; --fs-list-title:19px; --fs-navi:18px; --fs-play:20px; --fs-desc:15px; --fs-from:15px;
  --fs-share:16px; --fs-head:14px; --fs-email:20px; --fs-loading:16px;
  --fs-name-m:8vw; --fs-title-m:7.5vw; --fs-role-m:3.7vw; --fs-small-m:3.2vw; --fs-num-m:4vw;   /* móvil */
  --lh-title:1.25; --lh-desc:1.9; --lh-list:1.3; --lh-desc-m:1.6;
  --ls-name:1.35em; --ls-about-name:1.38em; --ls-role:.6em; --ls-about-role:.55em; --ls-head:.4em;
  --ls-link:.2em; --ls-body:.1em; --ls-title:.05em; --ls-navi:.075em; --ls-from:.25em;
  /* espaciado y medidas */
  --w-slide:900px; --w-slide-short:750px; --w-title:720px; --w-title-short:570px;
  --w-list:1095px; --w-about:1100px; --w-navi:900px; --col-list:325px; --gutter-list:60px;
  --margin-edge:40px; --margin-edge-m:30px; --margin-edge-mobile:15px; --navi-bottom:50px;
  --play-size:160px; --play-size-tablet:100px; --play-size-mobile:26vw; --share-size:30px;
  --gap-title:20px; --gap-desc:20px; --gap-share:25px; --list-gap-min:80px; --list-gap-max:130px;
  --list-col-offsets:50px,0px,100px;
  /* radios */
  --r-disc:50%; --r-share:15px; --r-media:0;
  /* easings (CSS) */
  --ease-sine-out:cubic-bezier(.39,.575,.565,1);
  --ease-inout:cubic-bezier(.645,.045,.175,1);
  --ease-inout-cubic:cubic-bezier(.645,.045,.355,1);
  --ease-quart-out:cubic-bezier(.165,.84,.44,1);
  --ease-circ-in:cubic-bezier(.895,.03,.685,.22);
  --ease-back-out:cubic-bezier(.175,.885,.32,1.275);
  --ease-menu:cubic-bezier(.77,0,.355,1);
  --ease-sine-in:cubic-bezier(.47,0,.745,.715);
  --ease-expo-out:cubic-bezier(.19,1,.22,1);
  --ease-quint-in:cubic-bezier(.755,.05,.855,.06);
  --ease-cubic-out:cubic-bezier(.215,.61,.355,1);
  /* easings JS (GSAP 3 equivalentes): Sine.easeOut=sine.out, Cubic=power3, Quart=power4, Back.easeOut=back.out(1.7) */
  /* duraciones */
  --d-micro:.2s; --d-ui:.3s; --d-keyframe:.4s; --d-state:.5s; --d-state-delay:.5s; --d-ui-enter:.8s; --d-ui-exit:.6s;
  --d-loader-line:1s; --d-loader-fade:.8s; --d-loader-bar:2s; --d-mask1:1.2s; --d-mask2:1.3s;
  --d-text-in:1.6s; --d-text-out:1.2s; --d-text-wait:.7s; --d-zoom-in:1.2s; --d-zoom-in-b:1.5s; --d-zoom-out:1.6s;
  --d-list-hover:.6s; --d-loop-every:6s; --d-loop-active:.8s; --stagger:.1s;
  /* física del scroll virtual */
  --scroll-impulse:.002; --scroll-O-max:.02; --scroll-k-max:.05; --scroll-friction-O:.9; --scroll-friction-k:.8;
  --scroll-friction-E:.85; --scroll-snap-threshold:.0125; --scroll-snap-gain:.035; --touch-gain:5e-4;
  /* z-index */
  --z-canvas:30; --z-navi:100; --z-chrome:110; --z-overlay:120; --z-loading:200;
}
```

---

## 16. Patrones reutilizables para skills

- `scroll-virtual-webgl` — Carrusel a pantalla completa sin scroll nativo: la rueda/touch se convierte en un impulso, una física con fricciones (`.9/.8/.85`) integra una posición fraccionaria `R` y un imán SineOut la asienta en enteros; `frac(R)` alimenta el uniform `progress` del shader (home de taotajima.jp).
- `smooth-scroll-custom` — Capa propia de wheel/teclado (impulsos de 150–1000 ms con decaimiento `(1−t)^4`, `deltaMode×50`, `×250/120`) que emite un evento por frame; se desactiva en Mac por inercia nativa.
- `transicion-pagina-webgl` — Transición continua entre dos videos en un fragment shader matemático (barrido diagonal por delay `(1,2)`, estiramiento por `accel (.5,2)`, onda solo durante la transición, UV en espejo, `rgb*.7`), sin textura de displacement.
- `shader-displacement-imagen` — Variante sin mapa: desplazamiento de UV por `translate·(p + delay·accel)` más seno ponderado por `tri(p)`; reutilizable para imágenes/videos de galería.
- `galeria-webgl-infinita` — Bucle cíclico de 20 slides con `R mod N`, texturas `floor/ceil` y 2 videos reproduciéndose a la vez; deep-links por History API.
- `video-hero-autoplay` — Video muted/loop como textura WebGL a pantalla completa, descargado por XHR→blob (2 conexiones, listos los 2 primeros) y sustituido por stills en móvil/Safari.
- `preloader-barra-progreso` — Nombre en tracking .4em y barra de 200×1 px hecha con un `::before` de 2400 px de franjas suaves que corre `translateX(-1200→0)` en 2 s lineal infinito.
- `preloader-logo-reveal` — Al terminar la carga una línea de 1 px hace `scaleX(0→1)` en 1 s y se abre en banda negra que revela el video con una máscara en el shader (`mask1` 1.2 s QuartInOut, `mask2` 1.3 s CubicInOut +.2 s).
- `texto-canvas-webgl-dispersion` — El texto del slide se rasteriza en un canvas 2D (un `fillText` por carácter medido en spans), se sube a un plano de malla densa (1 vértice cada 5 px) y se dispersa en el vertex shader (entra 1.6 s, sale 1.2 s `Cubic.easeOut`); el DOM queda transparente.
- `tipografia-display-gigante` — Nombre a 50–60 px con tracking de 1.35–1.38em y microetiquetas .4–.6em, Garamond 400/600, en un contenedor fijo de 900–1100 px.
- `tracking-monumental-termination` — Última letra de cada palabra espaciada en `<span class="termination">` con `letter-spacing:0 !important` para alinear al borde exacto sin hueco fantasma.
- `lista-indice-proyectos` — Índice de 3 columnas de 325 px con gutter 60 px, `absolute` por JS con offsets iniciales `[50,0,100]` y huecos aleatorios 80–130 px, números y títulos escondidos detrás de la miniatura.
- `hover-imagen-flotante-lista` — Miniaturas de lista que flotan con lerp `.1–.15` y entran desde `addY=300` (`Quart.easeOut`); en hover escalan 1.25 con `Back.easeOut`.
- `hover-distorsion-webgl` — Ripple local en el vertex shader (`sin(t+dist/32)·24` con radio 300 px), parallax interno y reemplazo de la miniatura por el video del trabajo.
- `hover-texto-rueda` — Número y título del item de lista salen por `overflow:hidden` (`translateY(25px)` / `-120%`, .5 s `.215,.61,.355,1`) al hacer hover.
- `hover-subrayado-animado` — `::after` de 1 px `scaleX(0→1)` origin izquierdo, .3 s `.645,.045,.175,1`, con `scaleY(.8/.5)` en retina.
- `ui-keyframes-ishover` — Una clase `.isHover` añadida 2/60 s tras `mouseenter` y retirada 1 s después para que el keyframe corra siempre completo.
- `loop-ocioso-ui` — Cada 6 s (reiniciado por actividad) `html.isLoop` 0.8 s dispara los keyframes de loop de hamburguesa, PLAY y back-to-top.
- `blob-negro-webgl-cta` — El CTA PLAY crece como blob negro WebGL (círculo de 158 px → rectángulo → pantalla completa, borde ondulante) antes de montar el iframe de Vimeo.
- `zoom-lista-esquinas-desfasadas` — Transición lista↔slide moviendo las 4 esquinas del plano con inicios `[0,.1,.2,.3]` en orden aleatorio y un sway en Z (1.2 s + 1.5 s, `Cubic/Quad.easeInOut`).
- `barra-oblicua-separador` — Separador de 1×27 px rotado 22° (`.slash::before`) y flecha-pluma SVG de 7 px de alto como únicos ornamentos.
- `cambio-color-fondo-scroll` — No por scroll: dos estados globales (`isSlide` UI blanca / `isList` UI negra) con `color .5s linear .5s` para esperar al fundido del canvas.
- `menu-overlay-fullscreen` — El menú es una vista lista blanca a pantalla completa (el video se encoge a su miniatura) con la hamburguesa transformándose en X por escalado de barras.
- `case-study-plantilla` — Ficha de obra = slide de pantalla completa con número/categoría, título, descripción, Share, PLAY y prev/next (deep-link por slug).
- `escena-3d-scroll-driven` — Cámara perspectiva pixel-perfect (`z=.866·H`, fov 60) con planos deformados en Z por vertex shader dirigidos por el progress del scroll virtual.
- `header-estado-claro-oscuro` — Header/sns/menú blancos sobre video y negros sobre lista, con delay de 0.5 s para esperar al fundido a blanco.

---

## 17. Evidencia, verificación e incertidumbres

> **Evidencia cruda no incluida en el repo.** Los archivos citados en este análisis (`hero.json`, `motion.json`, `fluid-type.json`, `css-analysis.json`, `network.json`, `all.css`, `extra/*`, `shaders-*.glsl`, bundles de JS, etc.) provienen de la captura original y **no se distribuyen**. Solo se incluyen las capturas de pantalla en `referencias/capturas/taotajima/`: `shots/`, las hojas `sheet-*.jpg` y los sondeos/imágenes citados en `probes/` y `extra/` (misma ruta relativa que en el texto; un nombre sin directorio se busca en esas carpetas). Cualquier otra ruta es solo trazabilidad y no se puede abrir.

### 17.1 Qué verifiqué y cómo (≥ 30 afirmaciones contrastadas con evidencia cruda)
| # | Afirmación de los borradores | Contraste | Resultado |
|---|---|---|---|
| 1 | three.js r86dev | `grep REVISION` en `lib-body.pack.min.js` → `"86dev"` | confirmado |
| 2 | GSAP/TweenMax 1.19.1 + ScrollTo 1.8.0 | cabeceras `VERSION: 1.19.1`, `version:"1.8.0"` | confirmado |
| 3 | Vimeo Player 2.2.0, webfontloader 1.6.28, imagesLoaded 4.1.2, Modernizr 3.5.0 | greps de cabeceras | confirmado |
| 4 | Constantes de la física `.002/.9/.02/2e-4/5e-4/.85/.05/.8/.035` y umbral `.0125` | `main.fmt.js` L1949 (`b=.25*x`) | confirmado |
| 5 | Snap `SineOut(round(R)−R)·.035·n` y fricciones | L1994-2008 | confirmado |
| 6 | `wheelTime` 1000 ms / 150 ms, `T=4/1`, `deltaMode×50`, `×250/120`, teclado ±100/1.8×alto | L1085-1170, L2061-2065 | confirmado (con matiz: el evento se emite por frame) |
| 7 | Cámara `PerspectiveCamera(60,1,1,1e4)`, `z=0.5/tan(30°)·H` | L218-232 | confirmado |
| 8 | `antialias:false` (contradice `hero.json antialias:true`) | L231 | confirmado: gana el código |
| 9 | 6 `RawShaderMaterial` y 10 programas | grep ×6; `shaders-runtime.glsl` #0–#9 | confirmado |
| 10 | `rgb *= .7` (oscurece el video) | `shaders-runtime.glsl` L216/313 | confirmado (A lo marcaba probable) |
| 11 | Shader de slide: delay `(1,2)`, translate `(-.5,1)`, accel `(.5,2)`, `mirrored`, `tri` | `shaders-runtime.glsl` #5 | confirmado |
| 12 | Apertura: `mask1` 1.2 s Quart.easeInOut, `mask2` 1.3 s Cubic.easeInOut delay .2 | L4172-4188 | confirmado |
| 13 | Blob: 1.2 s CubicOut + 1.2 s CubicInOut delay .5; cierre 1 s CubicInOut; geometría 128 segmentos, radio 158 | L3700-3730, L1262-1285 | confirmado |
| 14 | Zoom lista→slide 1.2 s CubicInOut + 1.5 s QuadInOut; slide→lista 1.6 s | L4082-4104 | confirmado (A/B: 1.6 s precisado) |
| 15 | Loop `isLoop` 6 s / 0.8 s; `isHover` 2/60 s + 1 s | L1620-1662 | confirmado (matiz sobre "inactividad") |
| 16 | Lista: offsets `[50,0,100]`, gutter 60/100, `Random.range(80,130,10)` | L3395-3405 | **confirmado — resuelve la duda de A y B** |
| 17 | `videoUsing = pc && !safari`, `canvasTextUsing = pc`, `videoMaxConnection = 2`, `videoLocal = safari||ie||edge` | L527 | confirmado (videoLocal es hallazgo nuevo) |
| 18 | Home elige 1 de 4 videos al azar | L2965 | confirmado |
| 19 | Orden de precarga por ruta (`e, e+1, e-1, …`) | L1884-1911 | confirmado (hallazgo nuevo) |
| 20 | Garamond Premier Pro 400/400i/600, Typekit `crs6kth` | `hero.json → fonts`, `network.json → scripts` | confirmado |
| 21 | Cubic-beziers y frecuencias | `css-analysis.json → cubicBeziers` (sumando variantes) | confirmado; **nombres corregidos** (ver 17.2) |
| 22 | Breakpoints 1329/1139/959 L/P/812 L/767 P + DPR 1.25/1.5 | `css-analysis.json → mediaQueries` | confirmado |
| 23 | Preloader: barra 200×1, `::before` 2400 px, `translateX(-1200→0)` 2 s, línea `scaleX` 1 s | `all.css` | confirmado (franjas corregidas) |
| 24 | PLAY 160×160, `top:-10; right:0`, chevrón 12×12 borde 2 px | `all.css` | confirmado; fondo es `::before` (corregido) |
| 25 | Navi: `bottom:50`, 900 px, 18 px italic, .075em | `all.css` | confirmado |
| 26 | Header `top:30 left:40`, transición 0.8 s `.19,1,.22,1`, salida 0.6 s `.755,.05,.855,.06` | `all.css` | confirmado |
| 27 | Back-to-top `margin:100px auto; 50×35`, 0.4 s delay .4 | `all.css` | confirmado |
| 28 | `slideInfo` 0.5 s `.645,.045,.355,1` | `all.css` | confirmado (cierre 0.6 s +0.2 s) |
| 29 | Tracking 1.35em en el nombre | `all.css` | parcial: 1.35em en DOM, **1.33em** en `isDrawingL` (texto visible) |
| 30 | Sin cursor custom, sin `prefers-reduced-motion`, sin grid/clamp | `css-analysis.json` y `motion.json` | confirmado |
| 31 | Network: 53 recursos, 2.7 MB, DCL 5.3 s, `main.js` 33 KB, `lib-body` 656 KB | `network.json` | confirmado |
| 32 | `config.json`: 19 obras, categorías, 4 videos de Home | `C/extra/config.json` | confirmado; lista completa de categorías añadida |
| 33 | Falsos positivos (jQuery, WebAudio, CMS) | grep + sondeo `typeof jQuery` | confirmado |
| 34 | Header "About": `scrollTo` 0.6 s Quart.easeInOut hasta centrar About; título "About \| …" | L107, L1768-1815 | confirmado (hallazgo nuevo) |
| 35 | Hoja de capturas (intro, scroll a/b, mobile, inner2, hover, transition, play, menu) vistas una a una | `Read` sobre `.jpg` | consistentes con el texto |

### 17.2 Correcciones hechas a los borradores
1. **A:** el círculo `rgba(255,255,255,.7)` del PLAY es el `::before`, no el `<a>`; los tiempos de entrada son `::before` .3 s easeOutBack delay .1 s, texto delay .25 s, chevrón delay .2 s.
2. **A:** el degradado del loader no son "6 repeticiones de 16.67 %": son **4 franjas negras suaves** de ≈ 5.56 % (133 px) sobre un `::before` de 2400 px.
3. **A:** el tracking 1.35em es el del DOM; en la textura visible (`isDrawingL`) es **1.33em** con `line-height:1` y la "O" a 1.29em (1em en `isDrawingS`).
4. **B:** `cubic-bezier(.55,.085,.68,.53)` es **easeInQuad**, no easeOutQuad; y `.645,.045,.175,1` (el más usado en subrayados y loader) **no** es el easeInOutCubic canónico (`.645,.045,.355,1`, solo en `slideInfo`): es una variante propia de cola larga.
5. **A vs B (contradicción):** `motion.json` marca `transition.spa = true` y A lo describió como transición SPA home→ficha; B lo rebatió. Resuelto: los frames `transition-*` son la **apertura inicial** del shader (`mask`) tras una carga completa; la transición SPA real solo se observó en el sondeo `slide-burst`.
6. **A:** "la oscuridad del video es probable de shader" → **confirmado** (`rgb *= .7`).
7. **A y B:** el algoritmo del escalonado de la lista estaba sin leer; ahora documentado (offsets `[50,0,100]`, huecos aleatorios 80–130 px en pasos de 10; 2 columnas con gutter 100 en medium/short). Los "−50/+22 px" de A eran este patrón más el parallax flotante.
8. **A:** solo 4 categorías `private/client` estaban "confirmadas": `config.json` da las 19 (6 `private work`).
9. **A:** "WebAudio probable falso positivo" → **confirmado** (código three.js).
10. **B:** el loop `isLoop` no depende de "6 s de inactividad": es un `repeat(-1)` de 6 s reiniciado por cambio de ruta o hover.
11. **B:** el smooth scroll "solo usa el signo de cada evento": el evento se emite **por frame** mientras vive el impulso (150 ms), por lo que `O` acumula ≈ 9 × .002 (tope .02).
12. **B:** la transición slide→lista dura **1.6 s** (`Cubic.easeInOut`), no "≈1.5 s"; lista→slide 1.2 s + 1.5 s.
13. **B (nuevo):** la lista y el `listCols` dependen del breakpoint JS (`large` 3, `medium/short` 2, resto plano); el texto en canvas usa tamaño L en large/medium y S en short.
14. **A/B (nuevo):** el carrusel tiene 20 slides; el capturador avanzó 2 por paso de rueda (10 pasos = vuelta completa).
15. **A:** "fluid-type.json no sirve" → confirmado; se sustituyó por la regla `N·vw` leída del CSS.
16. **B:** receta R1 aplicaba un impulso por evento de rueda (`sign·.002`); se reescribió (14.3) para reproducir los impulsos por frame del original.
17. Se añadieron hallazgos que ninguno cubría: `videoLocal` (Safari/IE/Edge), orden de precarga por ruta, título `About | …`, parallax flotante de la lista (`zeno`, `addY`), z-index completo, estados `isDrawingL/S`, flecha móvil `0,5 23,5 8,0 8,4 0,4`, `slideInfo_back` y cierre del panel.

### 17.3 Lo que queda dudoso
- Duración real del preloader en producción (en headless >12 s por descarga de videos y rasterizado) — [no verificado].
- Transición de slides en móvil (WebGL con stills): inferida del código (`ThreeSlide` no depende de `pc`); sin frame móvil — [probable].
- Panel `information` y overlay "no soportado": solo en CSS/outline, sin captura abierta — [probable].
- Hover real de la lista: validado en el sondeo `play-list` (miniatura → video con la forma deformada), pero la amplitud exacta del ripple se leyó del código — [probable visualmente].
- Los listados DOM de miniaturas (`.list_thumb`) están `opacity:0` en estado lista; se asume que los planos WebGL los sustituyen también en móvil (visible en `mobile-menu-1150ms.jpg`) — [probable].
- Posible caso límite: `_onSmoothScroll` usa `e>0?1:-1`; un evento con delta 0 contaría como −1 (empuje hacia atrás de 0.002). Leído en código, no reproducido — [no verificado].
- Contraste del texto blanco sobre footage claro: apreciado en capturas, no medido numéricamente — [no verificado].
- URLs de Vimeo firmadas (`s=…&profile_id=165`) pueden caducar; no se probó.
- FPS / uso de GPU: no medidos (60 fps es solo el valor declarado).
- Rol de los `z-index` 105 y 10000000 no identificado.

### 17.4 Fallos de captura y notas
- `hero.json` se tomó con el loader aún visible (`isLoading`): sus rects de header/menú están fuera de pantalla (`y:-120`) y el `webgl.antialias` viene del contexto de prueba de Modernizr.
- `sheet-transition.jpg` no muestra una transición SPA (ver 17.2 #5).
- Dos sondeos de A (`listhover`, `listhover2`) no lograron abrir la lista (el botón tiene `pointer-events:none` fuera de `.isSlide` durante la intro); el estado de lista se documentó con `inner2-*`, el CSS y el sondeo `play-list` de B.
- El banner de cookies no existe en este sitio; `errors.json = []`; 60 avisos idénticos de consola por `preventDefault` en listener pasivo.
- `sitemap.xml` y `robots.txt` devuelven 404 (`C/extra/`).
- Tiempos de intro del capturador ±300 ms y con red/CPU de headless.
