# Guillaume Gouessan — Análisis de diseño "del esqueleto a la piel"

> https://guillaumegouessan.com/ · fecha de captura 2026-12-10 · categoría: **portafolio-personal** (secundaria: experiencia-inmersiva) · páginas analizadas: home `/` (una sola página real), `/about` y `/works` (son el mismo `index.html`), plantillas `/sketches/drapeau/` y `/talk/workshop/` solo por HTML/red · método: Chrome 157 headless con GPU real, desktop 1440×900 (más 1920 y 1024/1280 en sondeos) y móvil Pixel 7 emulado 412×915 (viewport efectivo 412×839); evidencia = capturas, DOM, CSS/JS descargados, 5 sondeos interactivos propios y lectura directa de `build.js`. Todas las rutas de evidencia son relativas a `captures/guillaumegouessan/` (evidencia cruda no distribuida; solo capturas en `referencias/capturas/guillaumegouessan/`).

**Convención de confianza:** *confirmado* = visto en captura y/o en el código/CSS; *probable* = deducido con buena evidencia; *no verificado* = no se pudo comprobar. El CSS propio del sitio es **un solo archivo** (`assets/css/1_guillaumegouessan.com_build.css`, 9 144 B; lo llamo `build.css`). `css-analysis.json` y `all.css` están **contaminados** con reveal.js del deck `/talk/workshop/` (se abrió en pestaña nueva durante la captura): `cubic-bezier(.26,.86,.44,.985)`, `perspective:600px`, Lato y League Gothic, `::selection #ff5e99` **no** pertenecen al portafolio.

---

## 0. Ficha rápida

| Campo | Valor |
|---|---|
| **Qué es** | Portafolio personal de una sola página de un creative developer francés, cuya pieza central es un **cuarto de trabajo 3D con luz horneada** que se revela al hacer scroll bajo una capa de UI hecha con "barras de código". Una lista de 9 trabajos de cliente, 9 experimentos (Lab) y una bio de 4 líneas. Mucha interacción escondida (temas por lámpara, juego, vuelo de cámara). |
| **A quién va dirigido** | (1) Estudios, agencias y marcas que contratan a un dev creativo freelance (la meta description dice "Freelance creative developer from France available for digital experiences and installations"). (2) Comunidad de creative coding (Lab, charlas, Christmas Experiments). No hay CTA: el único contacto es `Email` en el rail social. |
| **Autor / estudio** | Guillaume Gouessan (alias *superguigui*). Hoy senior software engineer en Spline; antes technical lead en Hellohikimori (HKI), front-end en Uzik y Trafik (copy del About). Sitio hecho por él mismo (probable). Época 2020–2021 (GSAP 3.2.6, three r118, `last-modified: 19 May 2021`). |
| **Categoría** | `portafolio-personal` (secundaria `experiencia-inmersiva`) |
| **Firma visual** | Un único primitivo gráfico, la **barra de código de 14 px** (gradiente aleatorio + grises #969696), construye logo, preloader, títulos y hover, y un velo plano #19252B se disuelve con el scroll para revelar un cuarto 3D nocturno de luz horneada. |
| **Stack** | HTML estático servido desde S3+CloudFront · JS vanilla ES5 (Babel) + webpack 4 + micro-framework de componentes propio con event bus · **GSAP 3.2.6** (cdnjs) + ScrollToPlugin + MotionPathPlugin · **three.js r118** empaquetado en `build.js` (WebGL2, MeshLambert + lightMap, 1 shader inyectado vía `onBeforeCompile`) · smooth scroll propio "FakeScroll" con lerp 0.1 · CSS plano de 9 KB sin `@keyframes` · GA (UA + GA4). Sin framework, sin Lenis/ScrollTrigger/SplitText. |
| **Tipografías** | **Montserrat** 400 y 600 (Google Fonts, un woff2 latino variable de ~38 KB que sirve ambos pesos), `font-display:swap`, fallback `sans-serif`. Única familia. |
| **Paleta (HEX)** | #19252B (velo/preloader) · #22333D (body, cuarto 3D, selection) · #FFFFFF (texto) · #708896 (subtítulos) · #969696 (símbolos "puntuación") · #FF6C6A (punto coral) · #384750 (línea Arrow) · #151F25 (pantalla del monitor) · gradientes #FFDA7A→#FF6969, #F29FFF→#7C99FF, #6491D6→#43F0C7 (al azar por carga) · escena #33444E con luces #FF0000 / #00FF00. |
| **Firma de movimiento** | Entrada en cascada de las barras (x 400→0, 1 s `expo.out`, stagger 0.1), smooth scroll por lerp 0.1 que arrastra un **dolly de cámara 3D** (el velo se va en 223 px), hover "push + roll" de la lista (0.6 s `cubic-bezier(.19,1,.22,1)`) y un cambio de tema con **ola radial en shader** (2 s `expo.inOut`). Sin cursor custom, sin sonido, sin transiciones de página. |
| **Páginas analizadas** | `/` (home completa, 3 secciones), `/about` y `/works` (idénticas a la home), HTML y red de `/sketches/drapeau/` y `/talk/workshop/` (no se capturó su render). |
| **Complejidad de réplica** | **4 / 5.** La UI es trivial (CSS de 9 KB, cero imágenes en el DOM), pero el valor está en el pipeline 3D: modelar y hornear el cuarto en Blender (12 lightmaps HDR), scrub de cámara ligado a un smooth scroll propio, un shader inyectado en materiales built-in y varios easter eggs con raycast. Réplica "solo UI + fondo 3D genérico" sería 2/5. |

---

## 1. Concepto, dirección de arte y voz

### 1.1 Idea central
El portafolio se presenta como **código convertido en ornamento**: el "bloque de código" abstracto (barras redondeadas de 14 px de alto, cuadros y discos grises como puntuación, barras con gradiente tipo tema de IDE) sustituye al logo, a las ilustraciones y a las imágenes. Al hacer scroll, el fondo plano se disuelve y aparece **el lugar donde se escribe ese código**: un cuarto/escritorio nocturno low-poly con luz horneada. El recorrido es "de la abstracción al escritorio". El propio portafolio es la prueba de la oferta: se vende demostrando, no con copy.

### 1.2 Referencias estéticas
1. **Minimap de editor de código / syntax highlighting** (clase `.gg`, probablemente de las iniciales G.G.): líneas con indentación (`gg--indent` = 56 px), líneas en blanco y barras con gradientes (dorado→coral, lila→periwinkle, azul→menta). Ver `shots/desktop-hero.jpg`.
2. **Dark themes de IDE** (familia One Dark / Material Ocean): pizarra azul-verdosa #19252B / #22333D, texto blanco y gris azulado #708896.
3. **"Cozy room" 3D de 2020**: escritorio, silla, lámpara de brazo, monitor, libreta; iluminación horneada con una luz roja frontal y un contraluz verde muy tenues (`shots/desktop-scroll-03.jpg`).
4. **Tipografía geométrica de ficha técnica**: Montserrat sin efectos.
5. **Rieles verticales** de navegación tipo lomo de libro (texto rotado −90°), habituales en portafolios de autor 2017–2020.

### 1.3 Qué lo hace memorable
1. **Un solo primitivo** (barra de 14 px) hace de logotipo (hero), preloader (252×14 px que se encoge), chip de título de sección (50×14 px), relleno de hover (`WorkItem-roll`), imagen OG (`extra/share.png`) y firma de consola (`critical.js` la imprime con `%c`).
2. **Narrativa 2D → 3D con scroll**: el velo `.Voile` tapa el canvas en el hero y se desvanece en los primeros 223 px; la cámara retrocede con el scroll (`sheet-scroll-a.jpg`).
3. **El monitor 3D es el visor del portafolio**: en hover sobre un proyecto, la pantalla muestra un mosaico del logo/pictograma del cliente (`probes/hover-lamp/p03-hover-work-end.jpg`: tacones de Louboutin; `probes/p1-scroll-hover/edf-hold.jpg`).
4. **Easter eggs verificados en sondeos**: clic en la lámpara cambia entre 8 temas con una ola radial (`probes/_crops/p2-themes.jpg`); clic en la libreta resalta O-U-T en el párrafo; teclear O-U-T saca la cámara volando del cuarto hasta un letrero "PLEASE STAY INSIDE" (`probes/_crops/p3-out.jpg`); clic en el mouse 3D arranca un runner en el monitor (`probes/_crops/p4-crops.jpg`); código Konami.
5. **Contención**: tres secciones, cero botones y cero `<img>`/`<svg>`/`<video>` en el DOM.

### 1.4 Voz y copy
- **Idioma:** inglés (`<html lang="en">`) con nombres propios franceses (L'Exhibitionniste, Libérez Émilie, 3 Mots pour Paris, Ecailles, Drapeau).
- **Tono:** primera persona, directo, casual, sin adjetivos de venta. Saludo: "Hi, I'm Guillaume." (h3 de About).
- **Longitud mínima:** titular de 2 palabras ("Guillaume Gouessan"), tagline de 2 ("Creative Developer"), secciones de 1 palabra ("WORK", "LAB"), subtítulos de 1–3 palabras ("Electric Days", "Portfolio", "WebGL Experiment", "Talk slides").
- **About:** un solo `<p>` de 4 líneas separadas con `<br>` que se leen como líneas de código: oficio y país, stack (Javascript, Typescript, Unity), puesto actual (Spline) y puestos previos (Hellohikimori, Uzik, Trafik) con enlaces inline.
- **Microdetalles de copy** (confirmado en `raw.html`): capitalización inconsistente ("Talk slides" vs "Talk Slides"), apóstrofo recto en el h3 contra tipográfico en el `<p>`, "Javascript"/"Typescript" con minúscula intermedia. No son intención de diseño.
- **CTA:** ninguno. El contacto es el link `Email` (mailto) del rail social.

---

## 2. Arquitectura de información y navegación

### 2.1 Tipo de sitio
**One-page con rutas virtuales y un canvas WebGL fijo de fondo**, más mini-apps independientes para el Lab. No es una SPA con vistas: todo el contenido vive en un único HTML estático (19 376 B) servido por **S3 + CloudFront** (`extra/headers-home.txt`: `server: AmazonS3`, `via: …cloudfront.net`, `last-modified: Wed, 19 May 2021`). Cualquier ruta (`/about`, `/works`, incluso `/sitemap.xml`) devuelve el mismo `index.html` por fallback [confirmado].

### 2.2 Mapa del sitio

| Ruta | Qué es | Cómo se llega | Evidencia |
|---|---|---|---|
| `/` | Home: Home → Work + Lab → About | Entrada | `outline-full.txt` |
| `/works` | Mismo documento. El link del nav hace `preventDefault` y `gsap.to(window,{duration:.5, scrollTo:".Work"})` | Nav "Work" | `build.js` (`bu.on("nav")`) |
| `/about` | Mismo documento, scroll a `.About` | Nav "About" | ídem |
| `/work` (sin "s") | URL que **escribe el scroll** con `history.pushState(null,"","/"+t)`, t ∈ {"", "work", "about"}. Inconsistente con el href `/works` | Scroll | `build.js` función de ruta |
| `/sketches/{bonfire, dancing-instances, drapeau, fur, ecailles, subsurface-scattering, tentacles}/` | Experimentos WebGL a pantalla completa (HTML vacío + `index.js`, mismas meta/OG con `og:url` propio) | Lista Lab, `target="_blank"` | `links.json`, `extra/sketch-drapeau.html` |
| `/talk/move/`, `/talk/workshop/` | Slides de charlas (reveal.js, three.js antiguo, dat.gui, highlight.js, Suzanne) | Lista Lab, `target="_blank"` | `network.json`, `extra/talk-workshop.html` |
| 9 externos | Sitios de campaña y Vimeo de clientes | Lista Work, `target="_blank" rel="noopener"` | `interactive.json`, `raw.html` |

- `robots.txt`: `User-agent: * / Allow: /`. **No hay sitemap real** (devuelve el HTML de la home).
- **Deep link roto** [confirmado]: al cargar, el JS ejecuta `gsap.set(window,{scrollTo:0})`, así que `/about` y `/works` siempre abren en el hero con "Home" seleccionado (`sheet-inner1.jpg`, `sheet-inner2.jpg`; `inner-pages.json` → `a.selected` = Home).
- **Historial:** el scroll usa `pushState`, nunca `replaceState`, y no hay listener de `popstate` (0 ocurrencias en `build.js`). Cada cambio de sección agrega una entrada y el botón Atrás cambia la URL pero no mueve la página [confirmado en código].

### 2.3 Navegación
- **Principal:** rail vertical fijo arriba a la derecha (`div.Menu > nav`). Visualmente, de arriba a abajo: disco blanco (Home), "Work", "About". En el DOM el orden es About, Work, Home: la rotación −90° lo invierte. Estado activo = `opacity:1` (clase `selected`) contra `.5`.
- **Umbrales de sección activa** (sobre el `scrollY` nativo, no el suavizado, así que el menú "se adelanta" al contenido) [confirmado en código]: Home si `scrollY < 0.5·alto(Home)` = 450 px; Work si `scrollY < Work.offsetTop + Work.offsetHeight − 0.5·innerHeight` = 900+1108−450 = **1 558 px**; About después. Se emite el evento `route`; el Menu pone `class="selected"` al activo y deja `class="null"` literal en los demás (bug menor visible en `outline-full.txt`: `a.null`).
- **Secundaria:** rail social vertical fijo abajo a la derecha (`div.Footer`): de arriba a abajo Twitter, Linkedin, Github, Email.
- **Móvil:** el Menu desaparece (`display:none` con ≤767 px o ≤600 px de alto) y no existe hamburguesa (`mobile.json → menu.found:false`). Se navega solo con scroll.
- **No hay:** header, breadcrumbs, buscador, skip link, "back to top", indicador de progreso (la `.Arrow` es decorativa).

### 2.4 Jerarquía de contenidos
1. Identidad: nombre + rol dentro del bloque de código.
2. Prueba: Work (9 clientes) y Lab (9 experimentos/charlas).
3. Persona: About (bio de 4 líneas + empleadores enlazados).
4. Contacto: rail social siempre visible en desktop.

### 2.5 Footer
No hay footer clásico ni copyright, legal o banner de cookies, aunque carga Google Analytics (UA-35394000-1 + GA4 G-LVZH5GPVBY) sin consentimiento. `div.Footer` es el rail social fijo (desktop) que en móvil pasa a lista en flujo (sección 10).

### 2.6 Arquitectura de eventos (DOM ↔ WebGL)
Un event bus tipo mitt (`bu.emit/on/once`) conecta la capa HTML con la escena: `loader:complete` → intro DOM · `workitem:over(img,color)` / `workitem:out` → pantalla 3D · `lamp` → cambio de tema · `mouse` (once) → arranca el minijuego · `mouse:down` / `mouse:up` → saltar · `book` → resaltado "OUT" en el About · `out` / `backin` → vuelo de cámara · `nav` → scrollTo · `route` → estado del Menu.

---

## 3. Recorrido de la home, sección por sección

> Altura total del documento a 1440×900: **2 908 px** = Home 900 + Work(+Lab) 1 108 + About 900 (`outline-full.txt`, `scroll.json → info.bodyHeight`). Recorrido máximo de scroll: 2 008 px. Las secciones del DOM son tres (`.Home`, `.Work` que contiene Work y Lab, `.About`).

### 3.1 Preloader (`div.Loader`)
- **Captura de referencia:** `shots/desktop-intro-00400ms.jpg`, `-01000ms`, `-01800ms`; recorte `probes/_crops/zoom-loader.png`; móvil `shots/mobile-intro-01000ms.jpg`, `-03000ms`.
- **Propósito:** cubrir la carga de `scene.glb` (289 KB gzip) y 12 lightmaps `.hdr` (≈1.19 MB gzip).
- **Contenido/copy:** ninguno (sin texto, sin porcentaje, sin logo).
- **Layout:** `div` con estilo **inline** `position:fixed; top:0; left:0; width:100%; height:100%; background:#19252B; z-index:10`. Centrada con `.Loader .gg{position:absolute; top:50%; left:50%; transform:translate(-50%,-50%)}` va **una barra** `gg-symbol--rect gg-symbol--9 gg-symbol--gradient` (252×14 px en desktop, 189×10.5 en tablet, 126×7 en móvil) dentro de `.Loader-scaler`.
- **Tipografía:** no aplica. **Color:** fondo #19252B (idéntico al velo) y barra con uno de los 3 gradientes aleatorios.
- **Medios:** ninguno.
- **Interacción y animación:** el `scaleX` de `.Loader-scaler` (origen centro) vale `0.5 + 0.5·(1 − n/13)` según los 13 assets resueltos (de 1 a 0.5 en pasos de 0.0385); al completar `Promise.all` hace tween a **0.06 en 1.8 s `expo.out`**, emite `loader:complete` y se **elimina del DOM sin fade** (no se nota porque `.Voile` tiene el mismo color y opacidad 1). Resultado visual: un cuadrito de gradiente de ~25 px a 0.4 s y ~16 px de 1.0 a 1.8 s (`sheet-intro.jpg`). Evidencia numérica: `motion.json → capIntro → div.Loader-scaler` con `scaleX(0.846154)`, `0.807692`… (= 1 − k/26). La barra encogiéndose "se comprime" hasta un píxel de color. En móvil se ve un cuadrito cian de ~8 px. Menu y Footer **no se ven** durante el loader porque el Loader va después en el DOM con z-index 10.

### 3.2 Marco fijo: capas de fondo y rieles
- **Captura:** cualquier vista desktop (`shots/desktop-hero.jpg`, `desktop-scroll-01.jpg`).
- **Pila de capas** (todas `position:fixed` salvo FakeScroll; de abajo hacia arriba por orden del DOM; `hero.json → special.fixed`):
  1. `div.FakeScroll`: `position:absolute; opacity:0; z-index:0; width:100%`. Su altura la fija el JS (= `Content.offsetHeight` = 2 908 px) para dar recorrido a la scrollbar nativa.
  2. `div.gl > canvas`: WebGL2 a viewport completo (`antialias:true`, `alpha:true`; `user-select:none`).
  3. `div.Voile`: 100×100 %, `background:#19252b`. Su opacidad (scrub de scroll) decide cuánto 3D se ve.
  4. `div.Menu`: rail de navegación, `z-index:10`.
  5. `div.Container` (`position:fixed`, 100×100 %) > `div.Content` (`position:absolute`): el contenido HTML; el JS le aplica `translateY(-ad px)`.
  6. `div.Footer`: rail social.
  7. `div.Loader` (inline z-index 10) al final del body mientras dura la carga.
- **Rail de navegación:** `position:fixed; right:30px; top:30px; z-index:10; text-align:right; transform-origin:bottom right; transform:rotate(-90deg) translateX(28px)`. Caja resultante 28×167 px en x=1382–1410, y=30–197 (`outline-hero.txt`). Links Montserrat 18 px/400, blancos, `opacity:.5`, `margin-left:20px` entre sí (el primero del DOM, About, en 0), `transition:opacity .5s`; seleccionado o hover → `opacity:1`. El link Home es un **disco blanco de 14 px** (`span.gg-symbol--disc`, `background:#fff`, `top:1px`); su texto "Home" está en `span.Menu-invisible{display:none}` y el `<a>` lleva `title="home"` y un `alt="home"` inválido.
- **Rail social:** ver 3.7.
- **Interacción:** hover del nav = opacity 0.5→1 en 0.5 s (`motion.json → hovers[0]`, `sheet-hover.jpg`); el cambio de `selected` por scroll es el mismo fade (`motion.json → capScroll.classAdds`: +selected 4, −selected 2, +null 3, −null 3).

### 3.3 Hero / Home (`div.Section.Home`)
- **Captura:** `shots/desktop-hero.jpg` (1440), `shots/desktop1920-top.jpg`, `extra/share.png` (OG replica el hero sobre #22333D).
- **Propósito:** presentar al autor como una línea de código: el nombre "indentado" dentro de un bloque.
- **Contenido/copy:** `h1` "Guillaume Gouessan", `h2` "Creative Developer". Nada más.
- **Layout medido** (`outline-hero.txt` + build.css) [confirmado]:
  - `.Home{position:relative; width:100%; height:100vh; overflow:hidden}`.
  - `.Home-content{position:absolute; top:50%; left:100px; transform:translateY(-50%)}`: caja 721×431 px de x=100 a 821, y=235 a 666.
  - **Bloque de código: 12 `div.gg`** con el `.Title` intercalado tras la fila 6 (`display:flex; height:14px; margin-bottom:11px`, paso 25 px; la última lleva `gg-last` sin margen). Composición exacta de `raw.html` (R = rect con gradiente, g = rect gris, ▪ = cuadro 14 px, ● = disco 14 px; el número es el ancho `--n`):
    1. R5 · g3 · ●
    2. R8
    3. R3 · ▪ · g2 · R5
    4. R5 · g3 · ● · R8 (la más larga, llega a x=604)
    5. *(fila vacía: línea en blanco, ocupa 25 px)*
    6. `gg--indent` (+56 px): R3 · ▪ · g2 · R5
    - **Título** (`.Title`, `margin:30px 0 0 42px`)
    7. R5 · ●
    8. R4 · R2 · R9
    9. *(fila vacía)*
    10. R5 · R2
    11. R8
    12. `gg-last`: R2 · ▪ · g2 · R3

    (12 `div.gg`, 2 de ellos vacíos, con el `.Title` entre la 6 y la 7. Verificado con `raw.html` y `shots/desktop-hero.jpg`.)
  - Anchos: `gg-symbol--n` = n × 28 px (1=28 … 9=252, 11=308); `margin-right:14px`.
  - **Título:** `h1` en x=142 (100+42), y≈404, 64 px/line-height 64, 600, blanco, `margin-bottom:5px`; `h2` 24 px/600, `position:relative; left:9px` (sangría óptica respecto a la "G"), `margin-bottom:30px`. El h1 mide ~679 px de ancho.
  - **Arrow (línea-guía):** `div.Arrow{position:absolute; left:-50px; width:1px; background:#384750; top:0; height:calc(100% − 8px); transform-origin:0 0}` + punta triangular con `:after` (bordes de 9 px, `border-top:9px solid #384750`, `bottom:-9px; left:-8px`): línea de 423 px en x=50 con punta de 18×9 px.
- **Tipografía:** Montserrat 600 blanco (64/24 px). **Color:** velo #19252B **100 % opaco**, hero totalmente plano (sin 3D, sin grano, sin viñeta).
- **Espacio negativo:** el contenido ocupa x=100–821 (57 % del ancho); a 1920 queda anclado a 100 px (43 % del ancho) sin `max-width`.
- **Medios:** ninguno visible (el canvas existe debajo del velo y ya renderiza el monitor en primer plano).
- **Interacción y animación:** entrada en carga tras `loader:complete` (ver 8.1): cada símbolo desde `x:400, opacity:0` con stagger 0.1 s y +0.02 s por fila; `.Title` a +0.2 s; Arrow `scaleY 0→1` a +0.4 s. Los **colores de los gradientes se sortean en cada carga** (comparar barras de `sheet-intro.jpg` con `sheet-transition.jpg`).

### 3.4 Work — clientes (`div.Section.Work`, primera mitad)
- **Captura:** `shots/desktop-scroll-01.jpg`; hover en `probes/hover-lamp/p03-hover-work-end.jpg`; tablet en `probes/lamp-tablet/t02-tablet-work.jpg`.
- **Propósito:** prueba social, índice tipográfico de clientes.
- **Contenido** (título · subtítulo → destino, todos `target="_blank" rel="noopener"`; `data-src` = icono del monitor):

| # | Título | Subtítulo | Destino | `data-src` |
|---|---|---|---|---|
| 1 | EDF | Electric Days | innovations.electricdays.fr | edf.png |
| 2 | Arte | Ordesa | ordesa.arte.tv/prequel | arte.png |
| 3 | Louboutin | L'Exhibitionniste | lexposition.christianlouboutin.com | louboutin.png |
| 4 | L'Atelier des Lumières | Immersive Art Festival | vimeo.com/383094187 | adl.png |
| 5 | HKI.Paris | Portfolio | hki.paris | hki.png |
| 6 | Knife Game | HKI internal project | knifegame.hellohikimori.com | knife.png |
| 7 | 3 Mots pour Paris | With Les Cokau | 3mpp.hki.paris | 3mpp.png |
| 8 | France TV | Libérez Émilie | liberez-emilie…francetv.fr | france2.png |
| 9 | HKI Best Wishes | New Year 2018 | 2018.hki.paris | hki.png |

- **Layout** (`outline-full.txt`) [confirmado]: `.Work{position:relative; padding:100px 0}`; `.Work-content{position:relative; margin:0 0 0 100px}`; `ul{padding:40px 0 80px}`; `li{display:block}`. `h3` "Work" en y=1000 (50 px de alto); primer `li` en y=1090, **paso 36 px**; el último termina en y=1414; el h3 "Lab" cae en y=1494.
- **Encabezado de sección:** `h3` Montserrat 50 px/line-height 50, `letter-spacing:4px`, `text-transform:uppercase`; lo antecede un **chip de gradiente 50×14 px** (`span.gg-symbol--gradient`, inline-block, `margin-right:10px`). El peso: el CSS no declara `font-weight` para el h3, así que hereda el bold por defecto de h3 (700); solo hay caras 400/600, por lo que se pinta con la cara 600 sin negrita sintética (probable por reglas de font-matching; visualmente semibold en `p03`).
- **Ítem `a.WorkItem`:** `position:relative; display:inline-block; line-height:35px; cursor:pointer; text-decoration:none`. Anatomía: `.WorkItem-content` (envuelve todo y se traslada) con `.WorkItem-title` (20 px/600, #fff), `.WorkItem-dot` (disco 14 px #FF6C6A, `margin:0 10px`), `.WorkItem-subtitle` (18 px/400, #708896, `transition:color .6s`) y `.WorkItem-roll` (barra de gradiente absoluta, 14 px de alto, `width:calc(50% − 10px)`, `top:50%`, `scaleX(0)`, `transform-origin:0 0`, `will-change:transform`, `z-index:2`). El área clicable es solo el ancho del texto (EDF: 201×36 px).
- **Fondo:** el velo ya es transparente; detrás se ve el **monitor 3D en primerísimo plano** (marco claro con glow cian tenue sobre fondo casi negro azulado) y la lista queda encima a la izquierda, sin panel ni scrim.
- **Interacción (desktop ≥768 px)** [confirmado en CSS y en sondeo `p1`/`hover-lamp`]:
  - `.WorkItem-content` → `translateX(50%)` de su propio ancho (EDF ≈ +100.4 px: `matrix(1,0,0,1,100.367,0)`; Louboutin ≈ +149 px).
  - `.WorkItem-roll` → `translateY(-50%) scaleX(.99999)` y rellena el hueco con un gradiente (~139 px en Louboutin) dejando 10 px antes del título.
  - Subtítulo #708896 → #FFFFFF (0.6 s).
  - El **monitor 3D muestra al instante** un mosaico del icono del proyecto (sección 7.4).
  - Tiempos: ver 8.4. En móvil no hay hover.

### 3.5 Lab — experimentos y charlas (`div.Section.Work`, segunda mitad)
- **Captura:** `shots/desktop-scroll-01.jpg` (inicio), `desktop-scroll-02.jpg` (final), `probes/hover-lamp/p05-hover-lab.jpg`.
- **Propósito:** credibilidad técnica; contenido propio en el mismo dominio.
- **Contenido** (todos `target="_blank"` sin `rel`, `data-src="lab.png"` y un `data-color` que tiñe el pictograma de matraz del monitor):

| Título | Subtítulo | Ruta | `data-color` |
|---|---|---|---|
| Bonfire | Christmas Experiment | /sketches/bonfire/ | #924601 |
| Making things move | Talk slides | /talk/move/ | #FFFFFF |
| Dancing Instances | WebGL Experiment | /sketches/dancing-instances/ | #D73535 |
| Drapeau | WebGL Experiment | /sketches/drapeau/ | #35D7CD |
| Fur | WebGL Experiment | /sketches/fur/ | #D7A935 |
| Ecailles | WebGL Experiment | /sketches/ecailles/ | #524FFF |
| Subsurface scattering | WebGL Experiment | /sketches/subsurface-scattering/ | #53DD50 |
| Tentacles | WebGL Experiment | /sketches/tentacles/ | #FFA800 |
| Three.js Workshop | Talk Slides | /talk/workshop/ | #F083D2 |

- **Layout:** idéntico a Work. `h3` "Lab" en y=1494; `ul.Lab-list{padding-bottom:0}` → padding `40px 0 0`; primer `li` en y=1584; último en y=1872–1908; 100 px de padding de sección y fin en y=2008. La `.Arrow` de esta sección mide 900 px (x=50, de y=1000 a 1900) y su punta queda tras "Three.js Workshop" (`desktop-scroll-02.jpg`).
- **Fondo:** la cámara ya retrocedió: se ven el monitor completo, el escritorio, teclado, libreta y la base de la lámpara.
- **Interacción:** el mismo componente; el monitor muestra **matraces** (`extra/proj-lab.png`, pictograma blanco) teñidos con `data-color` (`p05-hover-lab.jpg`: matraces turquesa #35D7CD para Drapeau; `probes/p1-scroll-hover`: rojo #D73535 para Dancing Instances).

### 3.6 About (`div.Section.About`)
- **Captura:** `shots/desktop-scroll-03.jpg` (= `-04` = `-05`, `scrollY=2008` máximo); `probes/lamp-tablet/t04-short-bottom.jpg` para viewport bajo.
- **Propósito:** humanizar y dar el CV mínimo con enlaces a empleadores.
- **Contenido:** `h3` "Hi, I'm Guillaume."; dos filas de código (R4·● y R3·g2·R6); `p` de 4 líneas con 4 enlaces inline (Spline, Hellohikimori, Uzik, Trafik); tres filas de código (R3·g2 / R6 / ▪·g2·R3).
- **Layout:** `.About{position:relative; height:100vh}`; `.About-content{position:absolute; left:100px; top:50%; transform:translateY(-50%)}` → caja 938×370 px en y=2273–2643. `h3` 36 px/600, `margin:0 0 40px`; `p` 20 px/line-height 25 px/400, `margin:40px 0`, líneas hasta x≈1038. **`.Arrow--reversed`**: misma línea de 362 px pero sin punta (`:after{display:none}`), cierre del recorrido.
- **Links inline:** sin subrayado, `opacity:.5` → 1 en hover (`.5s`); solo se distinguen del texto por la opacidad (≈#8C9295).
- **Fondo:** plano general del escritorio: monitor arriba, lámpara de brazo a la derecha, silla abajo; el cajón izquierdo con tinte rojizo (luz #FF0000) y el panel derecho verde (contraluz #00FF00). Con viewport bajo se ve además la ventana de la pared derecha.
- **Interacción:** parallax de cámara con el mouse (órbita ±28.6°, sección 8.5); lámpara, libreta, teclado y mouse 3D son interactivos (3.8). El About **no tiene reveal propio**.

### 3.7 Footer — rail social (`div.Footer`)
- **Captura:** esquina inferior derecha de cualquier vista desktop (`shots/desktop-hero.jpg`, y=601–870); móvil en `shots/mobile-hero.jpg`.
- **Contenido:** `ul` con Email (mailto), Github, Linkedin, Twitter (los 3 últimos en pestaña nueva con `rel="noopener"`). Orden visual de arriba hacia abajo: Twitter, Linkedin, Github, Email.
- **Layout desktop:** `position:fixed; right:30px; bottom:30px; transform:rotate(-90deg) translateX(100%); transform-origin:bottom right; font-size:14px`; `li{display:inline-block; margin-right:20px}` (el último en 0). Caja 14×289 px en x=1396, y=581–870.
- **Tipografía/color:** Montserrat 14/400, blanco `opacity:.5` → 1 en hover (`transition:opacity .5s`).
- **Móvil (≤767 px o ≤500 px de alto):** lista en flujo (ver sección 10).
- **No hay** copyright, legal, newsletter ni "back to top"; el documento termina con About.

### 3.8 Capa oculta: temas por lámpara y easter eggs (parte del diseño)
Todo lo siguiente está **confirmado en código y reproducido en sondeos propios** (`probes/p2-lamp-themes`, `p3-book-out-konami`, `p4-minigame`; recortes en `probes/_crops/`). Los dos sondeos del borrador A (`probes/hover-lamp`, `probes/lamp-tablet`) no encontraron el hitbox; los sondeos de B sí.
- **Lámpara = selector de tema.** Hitbox invisible de 0.2×0.1×0.2 en (1.04, 0.968, 0.35) (en pantalla ≈ (1260, 350) con la cámara final). En hover: `cursor:pointer` en `body` y `lightMapIntensity` 1→2 (0.5 s). Clic: siguiente de 8 temas, con **ola radial** desde la base de la lámpara y cambio de exposición, luces, fondo, texto y velo (sección 6.4 y 8.7). También cambia el **hero**: con el tema 1 el hero pasa a velo #D3C9C9 y texto #4A4A4A, un "light mode" (`probes/p2-lamp-themes/hero-theme1.jpg`, `probes/_crops/p2-themes.jpg`).
- **Libreta 3D (Moleskine).** Hitbox 0.2×0.1×0.2 en (−0.68, 0.968, 0.33). Clic: el párrafo del About baja a `rgba(255,255,255,.2)` (1 s) y las letras **o**, **u**, **t** (envueltas en `<span>`) se iluminan una por segundo; es la pista de la secuencia.
- **Teclear O-U-T** (listener global `keyup`, compara `keyCode`): cada tecla correcta hace destellar el teclado 3D (`lightMapIntensity` 1→2→1, 0.5 s + 0.5 s). Al completar: la cámara sale del cuarto por un motion path (7 s `cubic.inOut`, hasta x=13), la UI (`.Container, .Menu, .Footer`) baja a alpha 0 en 1 s y aparece un letrero 3D con la textura `inside.png` (512×256, "PLEASE STAY INSIDE", broma de confinamiento 2020) sobre fondo #33444E; luego regresa por otro path de 7 s, hace `scrollTo:"max"` (2 s) y la UI vuelve (1 s). Duración total ≈14 s (`probes/_crops/p3-out.jpg`).
- **Mouse 3D (clic):** arranca un **runner** en el monitor (sección 8.7); se juega manteniendo/soltando el botón (agacharse/saltar). Su opacidad en pantalla va ligada al scroll (30 %→50 %).
- **Código Konami** (↑↑↓↓←→←→BA; en táctil UP UP DOWN DOWN LEFT RIGHT LEFT RIGHT TAP TAP): sustituye el `map` de los materiales por una imagen meme de 64×64 en mosaico (`probes/p3-book-out-konami/konami.jpg`, `extra/king.png`).
- **Firma de consola:** `critical.js` imprime el motivo de barras de colores con `%c` y el nombre en gris.
- **Parámetros de debug por query string:** cualquier `?x=y` activa `debug`; `?gl1` fuerza WebGL1, `?png` usa lightmaps PNG, `?basic` usa MeshBasicMaterial, `?type=0|1|2` fuerza UnsignedByte/HalfFloat/Float para el HDR.

---

## 4. Layout, grid y espaciado

### 4.1 Sistema: módulo de 14 px (no hay CSS Grid)
No hay `display:grid`, `max-width` ni contenedor centrado (`css-analysis.json → gridTemplates:{}`; `hero.json → layout:[]`). El layout es **posicionamiento absoluto/relativo con márgenes en px** y `flex` solo para las filas de código. El orden viene de un **módulo de 14 px**:

| Elemento | Desktop | Módulos (m=14 px) |
|---|---|---|
| Alto de barra / cuadro / disco | 14 px | 1 m |
| Separación horizontal entre símbolos (`margin-right`) | 14 px | 1 m |
| Ancho de rect `--n` | n × 28 px | 2n m |
| Indentación de fila (`gg--indent`) | 56 px | 4 m |
| Sangría del título (`.Home .Title` margin-left) | 42 px | 3 m |
| Separación vertical entre filas | 11 px (paso 25 px) | ≈0.79 m |
| Disco del nav / punto del WorkItem | 14 px | 1 m |
| Chip de h3 | 50×14 px | — |

**Escalado del módulo por breakpoint** (build.css): 14 px → **10.5 px** (≤1024, ×0.75) → **7 px** (≤767, ×0.5); escalan alto, separación, anchos (`--n` = n×21 o n×14), indentación (42/28 px), separación vertical (7/5 px), punto del WorkItem (10.5/7 px) y la sangría del h2 (9 → 6.75 → 4.5 px).

### 4.2 Márgenes y rieles

| | ≥1025 px | 768–1024 px | ≤767 px |
|---|---|---|---|
| Margen izquierdo del contenido | 100 px | 50 px | 20 px (`width:calc(100% − 40px); margin:auto`) |
| Línea Arrow | x=50 (`left:-50px`) | x=25 (`left:-25px`) | oculta |
| Rail derecho | 30 px del borde; Menu a 30 px arriba; Footer a 30 px abajo | igual | Menu oculto; Footer en flujo |
| Padding derecho de About | — | `padding-right:50px` | 50 px heredado (texto de 322 de 372 px) |

- **Gutter:** no aplica (una columna); la "segunda columna" es la escena 3D.
- **Max-width:** ninguno; a 1920 el contenido queda igual que a 1440, anclado a 100 px (`desktop1920-top.jpg`).
- **Unidades (solo build.css):** px en todo; `100vh` en `.Home` y `.About`; `%` para centrar y tamaños de capa; `calc()` (`100% − 40px`, `100% − 8px`, `50% − 10px`, `100% + 10px`). **No hay** `vw`, `rem`, `em` ni `clamp()`.

### 4.3 Breakpoints reales (build.css)

| Media query | Qué cambia |
|---|---|
| `screen and (max-width:1024px)` (7 usos) | Módulo ×0.75, margen 50 px, h1 48, h2 18, h3 Work 30, About h3 27 / p 15/18.75, ítems 18/15, Arrow en x=25 |
| `screen and (max-width:767px)` (7 usos) | Módulo ×0.5, contenido a 20 px, h1 32, h2 16, ítem 16 / subtítulo 14 en bloque, sin hover, Arrow oculta, secciones en flujo (`height:auto` + padding de 100 px) |
| `(max-height:600px), screen and (max-width:767px)` | `.Container{height:auto}`, `.Container,.Content{position:relative}`; Menu oculto |
| `(max-height:500px), screen and (max-width:767px)` | Footer pasa a flujo (lista vertical con puntos coral) |

**Umbrales en JS** [confirmado]: `lu = innerWidth < 768` activa el modo móvil (giroscopio en lugar de mouse, sin hover de proyectos, hitbox de mouse ×2); `ud = innerWidth < 768 || innerHeight < 600` activa el scroll nativo (Container `relative`, sin lerp). Sondeo a 1280×560 (`probes/lamp-tablet/t03-short-hero.jpg`): sin Menu y con el Footer todavía fijo vertical (560 > 500).

### 4.4 Ritmo vertical (desktop 1440×900)

| Tramo | Medida |
|---|---|
| Home | 900 px (100vh), contenido centrado (y=235–666) |
| Inicio de Work → h3 | 100 px |
| h3 → primer ítem | 40 px |
| Paso entre ítems | 36 px |
| Último ítem de Work → h3 Lab | 80 px |
| Último ítem de Lab → fin de sección | 100 px |
| About | 900 px, contenido centrado (y=2273–2643); h3→filas 40, filas→p 40, p→filas 40 |
| Dentro del hero | filas cada 25 px; fila→h1 30 px; h1→h2 5 px; h2→fila 30 px |

Escala de espaciado en uso: **5 · 10 · 11 · 14 · 20 · 30 · 40 · 50 · 80 · 100 px**.

### 4.5 Alineaciones y espacio negativo
Todo se alinea a la izquierda en x=100 (la única excepción es el título, sangrado 42 px); el eje se refuerza con la `.Arrow` en x=50. La mitad derecha es espacio negativo (vacío en el hero, escenario 3D después). El rail de 28 px a la derecha enmarca la composición.

---

## 5. Tipografía

### 5.1 Familia y carga
- **Montserrat** (Julieta Ulanovsky, Google Fonts, licencia OFL), única familia [confirmado: `hero.json → base.body.font`, `fonts`].
- Carga: `<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600&display=swap">` en `raw.html`. Cada peso declara sus subsets con `unicode-range`; solo se descarga **un woff2 latino de 37 956 B** (`fonts.gstatic.com/s/montserrat/v31/JTUSjIg1_i6t8kCHKm459Wlhyw.woff2`) que sirve **tanto el 400 como el 600** (`assets/css/3_fonts.googleapis.com_css2` muestra la misma URL para las caras 400 y 600; `hero.json → fonts`: solo las caras latin 400 y 600 `loaded`).
- `font-display:swap`, fallback `sans-serif`. `body{text-rendering:optimizeLegibility; -webkit-font-smoothing:antialiased; -moz-osx-font-smoothing:grayscale}`. `html{line-height:1}`: todos los textos heredan interlineado = tamaño salvo los que lo redefinen.
- Pesos efectivos: 400 (párrafo, subtítulos, nav, social desktop) y 600 (h1, h2, títulos, About h3, social móvil). Los h3 Work/Lab llegan como 700 por el default del UA y se renderizan con la cara 600.
- Lato y League Gothic de `network.json` son **solo** del deck `/talk/workshop/`.

### 5.2 Escala tipográfica (desktop y móvil)

| Rol | Selector | ≥1025 (1440) | 768–1024 | 412 móvil | Line-height | Letter-spacing | Peso | Transform | Color |
|---|---|---|---|---|---|---|---|---|---|
| Display / nombre | `.Title h1` | **64 px** | 48 | 32 (2 líneas) | 1 (64/48/32) | normal | 600 | none | #FFF |
| Tagline | `.Title h2` | 24 | 18 | 16 | 1 | normal | 600 | none | #FFF; `left` 9/6.75/4.5 px |
| Título de sección | `.Work h3` ("WORK", "LAB") | **50** | 30 | 30 | 1 | **4 px** | 700→600 | **uppercase** | #FFF |
| Saludo About | `.About h3` | 36 | 27 | 27 | 1 | normal | 600 | none | #FFF |
| Ítem: título | `.WorkItem-title` | 20 | 18 | 16 | 35 / 26.25 / 26.25 px | normal | 600 | none | #FFF |
| Ítem: subtítulo | `.WorkItem-subtitle` | 18 | 15 (lh 21) | 14 (lh 17, `display:block`, `top:-4px`) | 35 px | normal | 400 | none | **#708896** (hover #FFF) |
| Párrafo bio | `.About p` | 20 | 15 | 15 | 25 / 18.75 / 18.75 px | normal | 400 | none | #FFF |
| Link inline | `.About a` | 20 | 15 | 15 | heredado | normal | 400 | none | #FFF a `opacity:.5` |
| Nav vertical | `.Menu nav a` | 18 | 18 | oculto | 18 | normal | 400 | none | #FFF a .5/1 |
| Social (rail) | `.Footer a` | 14 | 14 | **16, 600, lh 35** | 14 | normal | 400 | none | #FFF a .5 (móvil: 1) |
| Texto del minijuego | canvas 2D | `20px "Lucida Console", Monaco, monospace` (score "0000") | | | | | | | #FFF |

Fuentes: `hero.json → typo`, `bottom.json → typo`, `mobile.json`, `fluid-type.json`, build.css.

### 5.3 ¿Fluida? No: es escalonada
`fluid-type.json`: a 1920 los valores son idénticos a 1440 (h1 64, h2 24, h3 50, p 20/25); a 1024 y 768 son h1 48, h2 18, h3 30, p 15/18.75. Lógica de tres escalones (×1, ×0.75, ×0.5 en el módulo y el h1), sin `clamp()` ni `vw`. Proporciones desktop (no modular): 64 → 50 → 36 → 24 → 20 → 18 → 14. La jerarquía sale del **peso (600 vs 400), color (#FFF vs #708896) y opacidad (1 vs .5)** más que de la escala.

### 5.4 Detalles
- Mayúsculas con tracking positivo **solo** en "WORK" y "LAB"; todo lo demás en caja mixta y sin tracking negativo.
- **Texto vertical** con `transform:rotate(-90deg)` sobre el contenedor (no `writing-mode`; `css-analysis.json → writingMode:[]`), se lee de abajo hacia arriba.
- Sin `font-feature-settings`, `text-wrap`, ligaduras ni numerales especiales.
- Saltos de línea del párrafo manuales (`<br>`), una idea por línea, como código.
- `::selection{background:#22333d}`: resaltado casi invisible sobre #19252B (intencional).

### 5.5 Alternativas gratuitas
Montserrat ya es libre (variable 100–900). Voces parecidas: **Poppins** (más redonda), **Outfit** o **Urbanist** (geométricas modernas), **Plus Jakarta Sans** (más estrecha). Montserrat es la alternativa libre habitual a Gotham (comercial); con licencia de Gotham la equivalencia es directa.

---

## 6. Color, superficies y texturas

### 6.1 Paleta base (esquema por defecto, tema 0)

| HEX | Rol | Uso | Proporción aprox. |
|---|---|---|---|
| **#19252B** | Velo / preloader / fondo visible del hero | `.Voile{background}`, `.Loader` inline | ~90 % del hero; luego el 3D |
| **#22333D** | `body{background}`, color del cuarto 3D (tema 0), `::selection`, fondo de `share.png` | casi nunca se ve directo | — |
| **#FFFFFF** | Texto principal, disco Home | `body{color}` | ~5 % |
| **#708896** | Texto secundario (subtítulos) | `.WorkItem-subtitle` | 18 usos (266 contra 594 blancos en `hero.json → colors.text`) |
| **#969696** | "Puntuación" del código: cuadros, discos, rects grises | `.gg-symbol` | ~1 % |
| **#FF6C6A** | Acento coral: punto separador y puntos del social en móvil | `.WorkItem-dot`, `.Footer a:after` | <1 % |
| **#384750** | Línea-guía Arrow y su punta | `.Arrow` | líneas de 1 px |
| **#151F25** | Fondo de la pantalla del monitor durante el hover | canvas 2D de 256×256 | — |
| **#33444E** | `scene.background` (tema 0), visible tras salir de la ventana | `Th[0].background` (0x33444E) | — |
| **#FF0000 / #00FF00** | PointLights frontal y contraluz | intensidad 0.5 | tinte sutil rojo/verde |

### 6.2 Gradientes (firma)
Tres pares, siempre `linear-gradient(90deg, A 0%, B 100%)` [confirmado en `critical.js`]:
1. Sunset: #FFDA7A → #FF6969
2. Lila → periwinkle: #F29FFF → #7C99FF
3. Azul → menta: #6491D6 → #43F0C7

`critical.js` (1 660 B, corre antes de `build.js`) asigna **un par al azar a cada `.gg-symbol--gradient`** (`Math.floor(Math.random()*3)`) en cada carga, de modo que los colores del hero cambian cada visita. Los gradientes no cambian con los temas. 43 elementos con gradiente (`hero.json → colors.gradients`): barras de hero y About, chips de h3, rolls de hover, barra del preloader.

### 6.3 Superficies por sección
- **Hero:** liso #19252B (velo opaco). Sin textura, grano ni viñeta.
- **Work → About:** el velo pasa a opacidad 0 y el fondo es el **render 3D**: cuarto pizarra (≈#0B1316 en sombras, ≈#243137 en zonas iluminadas), luz frontal roja y contraluz verde que tiñen muy sutilmente el cajón izquierdo y el panel derecho. Tone mapping **Reinhard**, exposición 1.
- **Monitor en hover:** #151F25 con iconos a color (Work) o matraces teñidos (Lab).
- El CSS propio no usa `mix-blend-mode`, `backdrop-filter`, `clip-path`, `mask`, `filter`, sombras, bordes ni radios (salvo discos de 14 px).
- `opacity:.5` es el estado "inactivo" de nav, social y links del About (blanco al 50 % ≈ #8C9295 sobre #19252B).

### 6.4 Los 8 temas de la lámpara (array `Th` de `build.js`; verificados en `probes/_crops/p2-themes.jpg`)

| # | Velo (UI) | Texto | Cuarto 3D (color Lambert) | Fondo escena | Luz frontal | Contraluz | Exposición |
|---|---|---|---|---|---|---|---|
| 0 (inicial) | #19252B | #FFFFFF | #22333D | #33444E | #FF0000 | #00FF00 | 1 |
| 1 | #D3C9C9 | #4A4A4A | #A37E7C | #FFFFFF | #FABD6C | #FF4800 | 10 |
| 2 | #3C2F19 | #FFFFFF | #FAB355 | #F8D472 | #FC9E79 | #B9A0CA | 0.5 |
| 3 | #2E2F2F | #FFFFFF | #4D4D4D | #FFFFFF | #FFFFFF | #FFFFFF | 1 |
| 4 | #490707 | #FFFFFF | #940A0A | #FA003D | #FF0000 | #000000 | 1 |
| 5 | #D0D1D1 | #555555 | #4D4D4D | #FFFFFF | #FFFFFF | #FFFFFF | 20 |
| 6 | #5F5B58 | #FFFFFF | #FFE8DD | #FADC30 | #FFBC53 | #FF3400 | 1 |
| 7 | #7DEC8F | #454545 | #10C715 | #FFFFFF | #F52E2E | #026FFF | 20 |

Solo cambian el texto heredado del body y el velo; los subtítulos #708896, grises #969696, coral y gradientes quedan fijos. En los temas claros (1, 5, 7) el rail social y los subtítulos casi desaparecen (visible en `theme1.jpg`/`theme5.jpg`).

### 6.5 Scrollbar y theme-color
Scrollbar nativa y **siempre visible** en desktop (`body{overflow-x:hidden; overflow-y:scroll}`), sin estilos `::-webkit-scrollbar`; en las capturas no aparece por `--hide-scrollbars`. No hay `theme-color` ni `color-scheme`.

### 6.6 Contraste WCAG (calculado, verificado)

| Par | Ratio | Veredicto |
|---|---|---|
| #FFFFFF sobre #19252B | **15.66:1** | AAA |
| #FFFFFF sobre #22333D | 13.05:1 | AAA |
| #708896 sobre #19252B (subtítulos 18 px/400) | **4.21:1** | **No pasa AA** en texto normal (pasa como texto grande ≥3) |
| #708896 sobre #243137 (zonas claras del 3D) | ≈3.6:1 | No pasa AA |
| Blanco al 50 % (#8C9295) sobre #19252B (nav, social, links) | 4.97:1 | AA justo |
| #FF6C6A sobre #19252B (gráfico) | 5.67:1 | OK ≥3 |
| #969696 sobre #19252B (símbolos) | 5.29:1 | OK ≥3 |
| #384750 sobre #19252B (Arrow) | 1.63:1 | decorativo a propósito |
| Tema 1: #4A4A4A sobre #D3C9C9 | 5.47:1 | AA |
| Tema 5: #555555 sobre #D0D1D1 | 4.87:1 | AA |
| Tema 7: #454545 sobre #7DEC8F | 6.51:1 | AA |

El texto va directo sobre el render, sin scrim; funciona porque la escena es muy oscura (en los temas claros el texto cambia a gris oscuro).

---

## 7. Imagen, iconografía, 3D y medios

### 7.1 Fotografía e ilustración
**No hay.** El DOM no tiene `<img>`, `<svg>` ni `<video>` (`hero.json → imgFormats:{}`, `videos:[]`). Todos los glifos son **formas CSS**: discos y cuadros de 14 px, barras, el triángulo de la Arrow (hecho con bordes) y los chips de gradiente.

### 7.2 Iconos de proyecto (solo como textura del monitor)
9 PNG de **128×128** con transparencia (0.5–2.4 KB) en `/assets/images/projects/` (`extra/proj-*.png`, `extra/gg-icons-montage.png`): logotipos de EDF (naranja #F1471C + blanco), arte (naranja), HKI (blanco, geométrico) y France 2 (punto rojo + "2"); pictogramas planos de stiletto rojo (Louboutin), techo de fábrica en diente de sierra (Atelier des Lumières), daga (Knife Game), un "3" menta (3 Mots pour Paris) y un matraz lineal blanco (`lab.png`, se tiñe con `data-color`). Planos, sin sombra. Se precargan con `new Image()` solo en desktop.

### 7.3 Escena 3D
- **Contenido:** cuarto de trabajo nocturno con escritorio (tablero, cajoneras, jaladeras), monitor (pantalla + marco con borde claro), teclado, mouse, libreta Moleskine, lámpara de brazo, silla (asiento + patas) y cuarto (paredes, piso y una ventana en la pared derecha).
- **Modelo:** `assets/models/scene.glb`, 565 KB decodificado / 289 KB gzip, exportado con *Khronos glTF Blender I/O v1.1.46*, **12 meshes / 18 367 triángulos**, nodos `Keyboard, Desk.Table, Screen, Desk.Drawers, Desk.Handles, Mouse, Moleskine, Chair, Chair.Pied, Screen.Frame, Room, Lamp`, sin texturas embebidas, sin extensiones (sin Draco), con traslación 0 (geometría en coordenadas de mundo).
- **Iluminación horneada:** 12 lightmaps Radiance `.hdr` ("Created with Blender", `FORMAT=32-bit_rle_rgbe`; Room 512², Mouse 64²) en `/assets/models/rgbe/<Nombre>_baked.hdr?v=0`; cada mesh recibe su lightmap con `uv2 = copia de uv`.
- **Materiales:** `MeshLambertMaterial({lightMap, lightMapIntensity:1, dithering:true, color: tema.room})` para el cuarto; `MeshBasicMaterial` para el wallpaper de la pantalla, el minijuego, los hitboxes (invisibles) y el letrero. Sin `ShaderMaterial` propio.
- **Encuadre por sección:** hero sin 3D visible (velo); Work: primerísimo plano del monitor, ligero contrapicado; Lab: monitor + escritorio; About: plano general del escritorio, silla y lámpara. En móvil la cámara final se aleja más ((0.35, 2.9, 5.313) contra (−0.15, 2, 3.313)).
- **Estética:** modelado simple, materiales mate de un solo color por pieza, penumbra con filos rojo/verde, grano de dithering para evitar banding.

### 7.4 Monitor como pantalla de contenido
En hover de un `WorkItem` se pinta un canvas 2D de **256×256** (`#151F25`, el icono 128×128 dibujado en (128,0) y (0,128), dos veces cada uno) → `CanvasTexture` con `RepeatWrapping`, `repeat.set(6.5, 4)`, filtros Linear; se aplica sobre un clon del mesh `Screen` con UV de quad (0..1) y `MeshBasicMaterial({map, transparent, opacity:0, lightMap: la de la pantalla})`. Resultado: **damero diagonal de logos** sombreado por la lightmap. `color.setStyle(data-color)` tiñe los pictogramas blancos del Lab. Opacidad 0↔1 **instantánea** (sin tween).

### 7.5 Logo, favicon, OG
No hay logo gráfico: la marca es el bloque de código + el nombre en Montserrat 600. `share.png` (1200×630 sobre #22333D) replica el hero. Favicon `/favicon.ico` (no inspeccionado).

### 7.6 Video y audio
Ninguno (ver 8.9).

---

## 8. Sistema de movimiento

Resumen: GSAP 3.2.6 para intro, scrub, temas y vuelos; CSS transitions para hovers; smooth scroll propio por lerp; three.js r118 renderizando en `gsap.ticker`. No hay `@keyframes` (`css-analysis.json → keyframes:[]`), ni IntersectionObserver, ni ScrollTrigger.

### 8.1 Preloader e intro (timeline)

**Fase A — carga (preloader, `Loader` + preloader `Ql`).** 13 assets (`scene.glb` + 12 `_baked.hdr`); cada uno resuelto emite `progress = n/13`; `scaleX = 0.5 + 0.5·(1 − n/13)` (1 → 0.5). `critical.js` ya asignó los gradientes.
**Fase B — shrink:** al resolver `Promise.all` (no el evento `load`): `scaleX 0.5 → 0.06`, **1.8 s `expo.out`**; `onComplete` → `loader:complete` y el nodo se elimina sin fade.
**Fase C — entrada del hero** (`Home.transitionIn`, desde `loader:complete`; lectura directa de `build.js`):

| t (s) | Elemento | from → to | Duración / ease | Notas |
|---|---|---|---|---|
| 0.00 + 0.02·fila | cada `.gg-symbol` de cada fila `.gg` | `x:400, opacity:0` → `x:0, opacity:1` | 1 s `expo.out`, **stagger 0.1** dentro de la fila | `e += .02` por fila `.gg` |
| 0.20 | `.Title` (h1+h2) | `x:400, opacity:0` → `x:0, opacity:1` | 1 s `expo.out` | |
| 0.40 | `.Arrow` del hero | `scaleY:0, opacity:0` → `1,1` | 1 s `expo.out` | `transform-origin:0 0`: se dibuja de arriba hacia abajo |
| 0.20 (paralelo) | `.Section.Work` completa | `x:400, opacity:0` → `0, 1` | 1 s `expo.out` | Fuera del viewport en desktop; visible en móvil |
| 0.80 | Arrow de Work | igual | 1 s `expo.out` | |
| ≈1.5 | fin de la intro | | | |

**Frame a frame** (`sheet-intro.jpg`; los tiempos de captura tienen ±300–900 ms de latencia):
- 0.4 / 1.0 / 1.8 s: fondo #19252B con el cuadrito de gradiente (~25 px → ~16 px). Sin Menu ni Footer.
- 2.8 s (`desktop-intro-02800ms.jpg`): el loader ya no está; Menu y Footer aparecen de golpe (sin animación); barras viniendo desde la derecha con opacidad parcial; título ~360 px a la derecha con opacidad ~10–15 %; la flecha aún no aparece.
- 4.2 s: estado final con la flecha dibujada. 6.0–11.5 s: estático, sin animación idle.
- **El 3D nunca se ve durante la intro**: el velo opaco lo tapa hasta que hay scroll.

**Receta equivalente:** ver sección 14.

### 8.2 Scroll

**Smooth scroll propio ("FakeScroll"), no Lenis ni Locomotive** [confirmado: `scroll.json → lenisClass:false, locomotive:false`; 0 ocurrencias de "lenis" en `build.js`].
- `.FakeScroll` (absoluto, `opacity:0`) recibe por JS `height = .Content.offsetHeight` (2 908 px) → scroll y scrollbar **nativos** (rueda, teclado, barra). `.Container` es `fixed` y `.Content` `absolute`.
- En cada tick de `gsap.ticker` (`gsap.ticker.fps(60)`): `ad += 0.1·(scrollY − ad)` y `Content.style.transform = translateY(−ad px)`. Lerp **0.1 por frame** (dependiente de fps, no de tiempo). Sensación: 50 % del camino en ~6.6 frames (110 ms), 90 % en ~22 (365 ms), 99 % en ~44 (730 ms); sin rebote.
- **Evidencia numérica:** `motion.json → capScroll → div.Content`: `translateY(-20.3)`, `-38.57`, `-55.013`, `-69.81` (diferencias 20.3, 18.27, 16.44, 14.80, razón 0.9).
- **Fallback a scroll nativo** si `innerWidth < 768 || innerHeight < 600` (Container `relative`, sin transform). En la emulación Pixel 7 **no** se aplicó (ver sección 10 y 17).
- Quirk: `fd()` calcula `ld = FakeScroll.offsetHeight − innerHeight` antes de asignar la altura, y el ticker compensa llamando `fd()` mientras `ld <= 0`.

**Scroll → escena 3D (scrub).** Una timeline GSAP **pausada** de duración 4.5 cuyo `progress = ad/ld` (ld = 2008 en desktop, 1179 en móvil):

| Tramo | Propiedad | from → to | Ease | Scroll equivalente (1440×900) |
|---|---|---|---|---|
| 0 → 0.5 | `.Voile` alpha | 1 → 0 | `none` | **0 → 223 px** |
| 0.5 → 4.5 | `camera.position` | (−0.09715, 1.38336, 0.562871) → (−0.15, 2, 3.3131). Móvil: → (0.35, 2.9, 5.3131) | `none` | 223 → 2008 px: dolly hacia atrás ≈2.75 unidades y subida 0.62 |
| 0.5 → 4.5 | `camera.quaternion.x` | 0 → −0.2 | `none` | de mirar horizontal a ≈23° hacia abajo |

- Evidencia: `capScroll → div.Voile` opacidades 0.909, 0.8271, 0.7534, 0.6871 = 1 − y/223.1 (= 2008·0.5/4.5); `shots/desktop-scroll-01…05`.
- **No hay** secciones pinned, scroll horizontal, snap ni `data-speed` (`scroll.json → pinSpacers:0`, `scrollSnap none`). El "parallax" es de profundidad real: texto 1:1 (con lerp) sobre una cámara que avanza en z.
- En móvil el velo se va en ≈131 px (1179 · 0.111).
- **Navegación del menú:** clic → `preventDefault` → `gsap.to(window,{duration:.5, scrollTo:".About|.Work|.Home"})` con ease por defecto (`power1.out`) más el lerp (el contenido llega ~0.4 s después).
- **Ruta/pushState** y umbrales de sección: ver 2.3.
- Sin header ocultable, sin progreso de scroll, sin cambio de fondo por sección (solo el fundido del velo).

### 8.3 Reveals y animaciones de entrada
**Todo reveal ocurre en la carga**; no hay IntersectionObserver, ScrollTrigger ni `is-inview`.

| Elemento | Técnica | from → to | Dur. | Ease | Stagger | Trigger |
|---|---|---|---|---|---|---|
| Barra del loader | `scaleX` | 1 → 0.5 (progreso) → 0.06 | 1.8 s (tramo final) | `expo.out` | — | carga de 13 assets |
| Barras del hero | translate X + opacity | x 400 → 0 | 1 s | `expo.out` | 0.1 s por barra, +0.02 s por fila | `loader:complete` |
| Título | idem | idem | 1 s | `expo.out` | — | +0.2 s |
| `.Arrow` | `scaleY` + opacity | 0 → 1 | 1 s | `expo.out` | — | +0.4 s (Home), +0.8 s (Work) |
| Sección Work | translate X + opacity del bloque | 400 → 0 | 1 s | `expo.out` | — | +0.2 s |
| About | **sin reveal** | — | — | — | — | — |
| 3D | alpha del velo + dolly | ver 8.2 | scrub | `none` | — | scroll |
| Párrafo About (pista de la libreta) | color de `p` a `rgba(255,255,255,.2)` (1 s); letras "o","u","t" → blanco (1 s c/u, stagger 1 s); +1 s; `p` → blanco (1 s) | ≈6 s | `power1.out` | 1 s | clic en la libreta 3D |

No hay contadores, split de texto (salvo las 3 letras del easter egg), máscaras, clip-path ni reveals de imagen.

### 8.4 Hovers y micro-interacciones

| Elemento | Base | Hover | Propiedades / duración / ease | Evidencia |
|---|---|---|---|---|
| Links del Menu (18 px) | `opacity:.5` | `1` (el seleccionado ya está en 1) | `transition: opacity .5s` (ease) | `motion.json → hovers[0]`; `sheet-hover.jpg` |
| Disco "Home" | .5, o 1 si es sección actual | 1 | igual | `hovers[1]` sin diff (estaba seleccionado) |
| Links del Footer | .5 | 1 | `opacity .5s` | build.css |
| Links del About | .5 | 1 | `opacity .5s` | build.css |
| **WorkItem (18 ítems)** | título blanco, punto coral, subtítulo #708896 | **push + roll** (abajo) | `transform .6s cubic-bezier(.19,1,.22,1)`; color `.6s` ease | build.css; sondeo `p1`; `probes/_crops/c-edf-seq.png` |
| WorkItem → pantalla 3D | monitor apagado | wallpaper de logos al instante (opacity 0→1 sin tween) | `mouseover` → bus → `CanvasTexture` | `probes/p1-scroll-hover/edf-hold.jpg` |
| Lámpara 3D | `lightMapIntensity:1` | `cursor:pointer` + `lightMapIntensity→2` | GSAP 0.5 s `power1.out`; raycast por frame | sondeo `p2` |
| Mouse y libreta 3D | 1 | pointer + 2 | 0.5 s | sondeos `p3`, `p4` |
| Teclado 3D | — | (sin hover) destello por tecla correcta | 1→2→1, 0.5 s + 0.5 s | sondeo `p3` |

**Detalle del push + roll** (build.css, [confirmado]):
- Entrada: `.WorkItem-content` → `translateX(50%)` con `transition: transform .6s cubic-bezier(.19,1,.22,1)` **sin delay**; `.WorkItem-roll` → `translateY(-50%) scaleX(.99999)` con **delay .04 s**.
- Salida (regla base): el contenido regresa con **delay .04 s** y la barra se retrae sin delay. Resultado: la barra se va primero y el texto vuelve después (`c-edf-seq.png`).
- `will-change:transform` y `backface-visibility` en la barra; `.99999` en vez de `1` probablemente evita un salto de 1 px al terminar (no verificado).
- En ≤767 px: `.WorkItem-roll{display:none}`, transform `none` y el hover del subtítulo anulado.
- **Sin estados `:focus`/`:focus-visible`**: `a{outline:0}`.
- No hay botones magnéticos, texto que rueda, imágenes que siguen al cursor ni rellenos fuera del roll.

### 8.5 Cursor
- **Cursor nativo, no custom** (`motion.json → cursor.followers:[]`, `hero.json → cursorEls:[]`, `css-analysis → cursorRules:[]`).
- `cursor:pointer` en `.WorkItem` y links; sobre objetos 3D interactivos el JS pone `document.body.style.cursor = "pointer"/"default"` según el raycast (confirmado con `eval` en los sondeos).
- **El mouse "es" la cámara**: `rig.rotation.y += (0.5·mouse.x − rig.rotation.y)·0.1` por frame → órbita de **±0.5 rad (±28.6°)** alrededor del origen (`probes/_crops/p2-orbit.jpg`); `mouse.x = clientX/innerWidth·2 − 1`. Mouse.y solo se usa para el raycast. Se congela durante el vuelo "OUT".
- En móvil: `deviceorientation.gamma` → `orientation = −gamma/90·1.5` (órbita objetivo `0.5·orientation`, hasta ±0.75 rad); no se llama a `DeviceOrientationEvent.requestPermission`, así que en iOS 13+ probablemente no funciona (probable, sin probar).
- Sin blend modes, sin estados de arrastre, sin etiqueta "view".

### 8.6 Transiciones de página
**No aplica / no existen.** Es una sola página; los links del menú hacen `scrollTo` (0.5 s) y **todos** los proyectos abren en pestaña nueva (`target="_blank"`). La captura de "transición" (`sheet-transition.jpg`, `motion.json → transition`: `spa:false`, `urlBefore = urlAfter`) hizo clic en "Three.js Workshop", se abrió otra pestaña y la home quedó igual en los 7 frames (120–3 500 ms). Sin View Transitions ni Barba. Elementos persistentes: canvas, velo, Menu y Footer viven toda la sesión. Lo más parecido a una transición es el **vuelo "OUT"** (14 s, 3.8).

### 8.7 WebGL, 3D y shaders

**Renderer y escena** (lectura de `build.js`):
- Canvas creado a mano: `getContext(webgl2 si hay y no `?gl1`, {alpha:true})`; `new WebGLRenderer({canvas, context, transparent:true})`; `setPixelRatio(devicePixelRatio)` **sin tope**; `toneMapping = ReinhardToneMapping` (2), `toneMappingExposure = 1`. Canvas de `innerWidth × innerHeight` (móvil `innerHeight + 100`, re-ajustado cuando cambia). Render dentro de `gsap.ticker`, a 60 fps máx., **siempre** (aunque el velo lo tape) y sin pausa por `visibilitychange`.
- `scene.background = 0x33444E`; **PerspectiveCamera(35°, aspect, 0.1, 100)** hija de un `Object3D` "rig" en el origen (la órbita gira el rig). Posición inicial `(0, 2, 3.3131)` con `lookAt(0, 0.6, 0)`; el scrub la mueve como en 8.2.
- **Luces:** solo **2 PointLight de intensidad 0.5**: frontal **#FF0000** en (4, 2, 0) y contraluz **#00FF00** en (−6, 2, 0). Sin direccionales ni ambient.
- **Hitboxes** invisibles (Mesh Box con MeshBasicMaterial): lámpara (0.2×0.1×0.2 en (1.04, 0.968, 0.35)), libreta (0.2×0.1×0.2 en (−0.68, 0.968, 0.33)), mouse (su bounding box en (0.385, 0.965, 0.38), rotada 0.5 rad, ×2 en móvil). Raycast cada frame (desktop) o en `touchstart`/`touchend` (móvil). Proyectados con la cámara final caen en ≈(1263, 354), (480, 351) y (966, 359), coincidiendo con `desktop-scroll-03.jpg`.
- **Letrero "stayInside":** Box 3×1×0.1 blanco en (20, 1.72, 2.15), rotado −π/2 en Y, fuera del cuarto, con la textura `inside.png` al activarse.
- **Lightmaps:** `RGBELoader` con `FloatType` en desktop si existe `EXT_color_buffer_float`, `UnsignedByteType` (RGBE de 8 bits) en móvil o sin la extensión; filtro Linear, sin mipmaps.
- **Postprocesado:** ninguno (sin EffectComposer).

**Shaders propios** (`shaders-runtime.glsl`: 6 etapas = 3 programas): (1) `MeshLambertMaterial` con `USE_LIGHTMAP`, `DITHERING`, `TONE_MAPPING` e **inyección `onBeforeCompile`** (el único efecto propio); (2) `MeshBasicMaterial` con `USE_MAP`+`USE_LIGHTMAP` (wallpaper y minijuego); (3) `MeshBasicMaterial` plano (hitboxes, letrero). **No hay** `ShaderMaterial`/`RawShaderMaterial`, ruido, displacement, RGB shift ni grano: la estética sale del horneado.

**Ola radial de cambio de tema** (inyección en el fragment del Lambert): uniforms `float progress` (−1 en reposo), `vec3 colorDest`, `vec3 center`, varying `vMvPosition`. El `progress` va de 0 a 1 en **2 s `expo.inOut`** con origen en la lámpara; `t = progress·5.674`; `d = distance(vMvPosition, center)`; dentro de la esfera (d<t) se usa `colorDest`, afuera el color anterior, y en la frontera (±0.01 unidades, `smoothstep`) un **anillo blanco sobre-expuesto `vec3(4.0)`** que Reinhard deja casi blanco. Detalle fino: el original calcula la posición como `vec4(transformed,1.)*modelMatrix` (multiplicación por la izquierda = transpuesta), que solo funciona porque casi todos los nodos tienen matriz identidad; en una réplica usa `modelMatrix * vec4(...)`. Receta en 14.

**Coreografía del cambio de tema** (todo desde t=0): ola 2 s `expo.inOut`; `toneMappingExposure` → nuevo valor en 1 s `expo.in`; colores de frontLight, backLight y background con **tween en HSL** (h, s, l por separado) en 1 s `expo.in`; `body.color` y `.Voile.background` en 1 s `expo.in`. Al terminar: `color` de todos los materiales = nuevo tono y `progress = −1`. Si se vuelve a hacer clic con una ola a más del 50 %, se completa la anterior. En el sondeo, el anillo se ve ≈0.57 s tras el clic y hacia 1.15 s la esfera ya cubrió el cuarto (`probes/_crops/c-lamp-wave.png`).

**Vuelo "OUT"** (código): `getOut` → `camera.position` por MotionPath `[{x:.5,y:2.5},{x:13,y:2.15}]` (x,z de la cámara; 7 s `cubic.inOut`), `camera.position.y → 1.8` (7 s), `camera.quaternion → {x:0, y:−0.7}` (4 s, ≈71° de yaw hacia la ventana), `rig.rotation.y → 0` (4 s), UI alpha 0 (1 s). `getBackIn`: path `[{x:.5,y:2.5},{x:−.15,y:3.3131}]` (7 s), y → 2, quaternion → {x:−0.2, y:0} (4 s, `-=4`), `scrollTo:"max"` (2 s, `-=2`), UI alpha 1 (1 s, `-=1`).

**Minijuego (runner)** en un canvas de **400×270** → textura sobre otro clon de la pantalla (+0.001 en z). Opacidad = (progreso de scroll − 0.3)/0.2; oculto mientras hay hover de proyecto. Lógica a 30 fps. Fondo #22333D, suelo #232323 (30 px), edificios #334955/#294251 (50–150×50–250 px, velocidad 1–3), obstáculos #121212 (20×20–40 px, velocidad 4+8·rand·dificultad, dificultad +0.1 por punto). Héroe: cuadro blanco 20×20 con franja negra de 3 px; `mousedown` → agacharse (h15, w25; 0.2 s); `mouseup` → salto cargado con `e = min(t,800)/800`, subida −50−150·e en 0.6+0.5·e s `cubic.out` con stretch (h25, w15), bajada 0.5+0.5·e s `cubic.in`, squash y regreso; `timeScale(1.5)`. Al perder: velo negro al 50 % y score de 4 dígitos.

### 8.8 Tokens de easing y duración

| Curva | Dónde | Duración |
|---|---|---|
| `cubic-bezier(.19,1,.22,1)` (≈ easeOutExpo) | `.WorkItem-content` y `.WorkItem-roll` (4 reglas) | .6 s (+ .04 s cruzado) |
| `ease` (CSS por defecto) | `opacity` de Menu/Footer/About links; `color` del subtítulo | .5 s / .6 s |
| GSAP `expo.out` (5 usos) | shrink del loader, barras, título, Work, Arrow | 1 s (1.8 s el loader) |
| `expo.in` (5 apariciones, incluido el default del tween HSL) | cambio de tema | 1 s |
| `expo.inOut` (1) | ola radial | 2 s |
| `cubic.inOut` (7) | vuelo OUT/BACK | 7 s (path/y), 4 s (rotaciones) |
| `cubic.out` / `cubic.in` | salto del minijuego | 0.6–1.1 s / 0.5–1 s |
| `none` (3) | timeline scrub (velo, cámara) | ligado a scroll |
| default `power1.out` (≈15 llamadas) | scrollTo del menú (0.5 s), `lightMapIntensity` (0.5 s), texto OUT (1 s), fades de UI (1 s), `scrollTo:"max"` (2 s) | — |

- **Staggers y offsets:** 0.1 s entre barras · 0.02 s entre filas · +0.2 título · +0.4 flecha · +0.8 flecha de Work · 1 s entre letras OUT · +0.04 s delay cruzado en hover.
- **Lerps:** scroll 0.1/frame · órbita 0.1/frame · ticker fijado a 60 fps.
- Los `cubic-bezier(.26,.86,.44,.985)` ×35, `all .3s ease` y `background .8s ease` de `css-analysis.json` son de reveal.js (falso positivo; grep en build.css = 0).

### 8.9 Sonido
**No aplica: no hay audio.** `network.json → media:[]`, `hero.json → capHook.audioContexts:0`, sin toggle. El `AudioContext` que detectó el regex es código muerto de three.js (AudioListener/Audio). Ni el minijuego ni la ola de tema hacen ruido.

---

## 9. Componentes (inventario y especificaciones)

> En todos los links: sin borde, `border-radius:0`, `padding:0`, fondo transparente, `cursor:pointer`, `outline:0` (`interactive.json`, build.css). Arquitectura: clase base propia con `$one`, `$all`, `refs`, instanciada por `data-component` (Loader, Menu, Home, Work, About, WorkItem, Arrow, Title, Footer, Socials).

1. **Preloader `.Loader`** — overlay fijo #19252B (z 10) + una barra de gradiente centrada (252×14 / 189×10.5 / 126×7). Estados: carga (scaleX 1→0.5), cierre (→0.06, 1.8 s `expo.out`), removido.
2. **Capas fijas `.gl` + `.Voile`** — canvas WebGL a viewport completo (en móvil alto = innerHeight+100) + velo sólido cuya opacidad controla el scroll. Patrón "UI plana que se disuelve en escena 3D".
3. **Nav vertical `.Menu`** — 3 items (disco Home 14 px, "Work", "About"), 18/400, rotado −90° con origen abajo-derecha. Estados: inactivo .5 · hover y `selected` 1 (0.5 s). Oculto en ≤767 px o ≤600 px de alto. Bug menor: `class="null"` en los inactivos.
4. **Token de código `.gg-symbol`** — variantes `--rect` + `--1…--11` (28–308 px), `--square` (14×14), `--disc` (radio 14 px), `--gradient` (gradiente aleatorio vía JS). Gris base #969696. Filas `.gg` (flex, 14 de alto, 11 abajo), `.gg--indent` (+56), `.gg-last`.
5. **Bloque título `.Title`** — h1 64/600 + h2 24/600 con sangría óptica de 9 px; margen 30 px arriba, 42 px izquierda, 30 px abajo del h2.
6. **Línea-guía `.Arrow`** — línea 1 px #384750 de alto de sección − 8 px con punta triangular 18×9; variante `--reversed` sin punta (About); x=50/25 px; oculta en móvil.
7. **Encabezado de sección `.Work h3`** — chip 50×14 (10.5 en tablet, 7 en móvil) + texto 50 px uppercase con tracking 4 px.
8. **Ítem de proyecto `a.WorkItem`** — título 20/600 + punto coral 14 px + subtítulo 18/400 #708896; línea 35 px, paso 36 px. Estados: reposo · hover (push 50 %, roll de gradiente, subtítulo blanco, preview en monitor) · foco sin estilo · móvil (subtítulo en bloque, punto 7 px, sin hover). Siempre abre en pestaña nueva.
9. **Link inline `.About a`** — hereda tamaño, sin subrayado, `opacity .5 → 1`; se distingue solo por opacidad.
10. **Rail social `.Footer`** — desktop: 4 links 14/400 rotados, .5→1; móvil: lista de bloque, 16/600, `line-height:35px`, opacidad 1 y punto coral de 7 px (`:after`, `left:calc(100% + 10px)`).
11. **Monitor-preview 3D** — clon de `Screen` con `CanvasTexture` 256×256, `repeat(6.5,4)`, fondo #151F25; color blanco (Work) o `data-color` (Lab).
12. **Objetos 3D interactivos** — lámpara (8 temas + brillo ×2 en hover), libreta (pista OUT), teclado (secuencia O-U-T), mouse (runner); hitbox por raycast con listeners en `window` (necesario porque el `.Container` fijo queda encima del canvas).
13. **Minijuego** — canvas 2D 400×270 sobre la pantalla (8.7).
14. **Letrero "PLEASE STAY INSIDE"** — Box 3D con `inside.png` (512×256, texto negro en mayúsculas, sans pequeña centrada, sobre blanco).
15. **Firma de consola** — motivo de barras con `%c`.

**No existen:** botones, CTA, formularios, newsletter, banner de cookies, badges, contadores, marquees, sliders/galerías, cursor custom, toggles de sonido/idioma, audio, modo claro/oscuro del sistema.

---

## 10. Responsive y móvil

**Captura:** `sheet-mobile.jpg`; `shots/mobile-hero.jpg`, `mobile-scroll-01…06.jpg`; `mobile.json`; sondeo `p5-mobile` (`probes/_crops/p5-mobile.jpg`).

### 10.1 Qué cambia (≤767 px)
- **Estructura:** las secciones dejan de ser pantallas de 100vh (Home `padding-top:100px`, Work `padding:100px 0 0`, About `padding:100px 0`, todas `height:auto`); documento de 2 018 px contra 2 908; contenido a `width:calc(100% − 40px)`, 20 px por lado.
- **Hero:** módulo de 7 px (filas de 7 px con 5 px de separación, indentación 28 px); título con su sangría de 42 px (x=62); h1 32 px en 2 líneas ("Guillaume / Gouessan"), h2 16 px.
- **Listas:** h3 30 px con tracking 4 px; ítems en dos niveles (título 16/600 + punto coral 7 px arriba, subtítulo 14/17 #708896 abajo); paso de 43 px; sin hover ni preview (el JS no registra `mouseover` con `lu`).
- **About:** h3 27 px, p 15/18.75, ancho útil 322 px por el `padding-right:50px` heredado de tablet.
- **Navegación:** Menu oculto, **sin hamburguesa**; Arrow oculta.
- **Footer:** lista vertical 16/600, `line-height:35px`, puntos coral de 7 px, `padding-bottom:50px`.
- **3D:** canvas `innerHeight+100` (412×939) para absorber la barra de URL, re-layout por `orientationchange` + `resize`; cámara con giroscopio (`deviceorientation`) y raycast en `touchstart` (con `preventDefault` y luego `mouseDown`); `touchend` dispara el `click` del objeto, así que la lámpara cambia de tema al tocarla; hitbox del mouse ×2; lightmaps `UnsignedByteType`; encuadre final más lejano ((0.35, 2.9, 5.313)); el velo se disuelve igual con el scroll (`mobile-scroll-02.jpg`); el dolly funciona (`p5-mobile`: m-400, m-800, m-bottom).

### 10.2 Anomalía observada (no copiar como intención)
En `shots/mobile-hero.jpg` el bloque social aparece **arriba del hero, encimado a las barras** ("Twitter" cruza las primeras filas, y≈100–140) y no reaparece al final. `mobile.json` y el sondeo `p5` muestran que `.Container` conservó `position:fixed` inline con `translateY(-398.647px)` a `scrollY=400` (el smooth scroll siguió activo), por lo que el Footer (en flujo) queda al inicio del body. El código intenta lo contrario (`ud = innerWidth<768 || innerHeight<600` → `relative`, `transform:0`), y el `+100` del canvas indica que `lu` sí fue true. **No verificado** si es un bug real en dispositivos o un artefacto de la emulación (¿viewport inicial ≥768 al parsear el bundle y `resize` que no re-ejecuta?). La intención clara es "lista de contacto al final".

### 10.3 Tablet (768–1024) y viewports bajos
- **1024×768** (`probes/lamp-tablet/t01-tablet-hero.jpg`, `t02-tablet-work.jpg`): layout desktop escalado ×0.75 (margen 50 px, Arrow en x=25, h1 48, h3 30, ítems 18/15 con line-height 26.25); el rail derecho no cambia.
- **Altura ≤600** (1280×560, `t03`, `t04`): Menu oculto y scroll nativo; el social sigue fijo vertical hasta bajar de 500 px de alto.

### 10.4 Gestos
Solo scroll vertical nativo y giroscopio. No hay swipe, drag ni pinch custom; el viewport permite zoom (`user-scalable=1`).

---

## 11. Páginas interiores

1. **`/about` y `/works` no son plantillas propias**: mismo `index.html`, mismo DOM, tipografía y colores (`inner-pages.json`). Al cargar abren en el hero con "Home" seleccionado (`inner1-top.jpg`, `inner2-top.jpg`); el recorrido de scroll es idéntico a la home (`inner1-scroll-01…06` ≈ `desktop-scroll-01…05`); el nav dentro de la página sí hace scroll animado de 0.5 s.
2. **Transición entre páginas: no existe** (8.6).
3. **Plantilla "sketch" `/sketches/<nombre>/`** [confirmado en `extra/sketch-drapeau.html`]: `<title>Guillaume Gouessan - Drapeau</title>`, las mismas meta/OG con `og:url` propio y un `<body>` vacío con `<script src="index.js">`: experimento WebGL a pantalla completa sin chrome de navegación. Diseño interno [no verificado]: no se capturó el render.
4. **Plantilla "talk" `/talk/<nombre>/`** [confirmado en `network.json` + `extra/talk-workshop.html`]: deck **reveal.js** tema `default` con Lato + League Gothic, highlight.js (zenburn), dat.gui, three.min.js (415 KB), skybox de 6 JPG y modelo Suzanne; títulos "EXPERIMENT WORKSHOP", "Randomness and accidents", "Three.js", "3D Engine", "Math", "Mesh", "Materials", "Lights", "Post Processing". **No comparte el sistema visual** del portafolio.
5. **Proyectos de cliente:** todos externos (sitios de campaña y Vimeo); no hay case studies internos.

---

## 12. Stack técnico y arquitectura front

| Tecnología | Evidencia | Confianza |
|---|---|---|
| **HTML estático** en S3 + CloudFront | `raw.html` con todo el contenido; `extra/headers-home.txt`; fallback de rutas al mismo `index.html` | confirmado |
| **JS vanilla ES5 (Babel) + webpack 4** | `critical.js` y `build.js` abren con el runtime de webpack y helpers `_classCallCheck`; `hero.json → fw` todo `false` | confirmado |
| **Micro-framework de componentes propio** + event bus tipo mitt | `build.js`: clase base `$one/$all/refs`, `data-component`, `bu.emit/on/once` | confirmado |
| **GSAP 3.2.6** + ScrollToPlugin + MotionPathPlugin (cdnjs, `<script>` clásicos) | `raw.html` l.349–351; `hero.json → globals.gsap:"3.2.6"`; `gsap.registerPlugin(...)` en `build.js` | confirmado |
| **Sin ScrollTrigger, SplitText, Lenis, Locomotive, IntersectionObserver** | 0 ocurrencias en `build.js`; `scroll.json` | confirmado |
| **Smooth scroll propio "FakeScroll"** (lerp 0.1) | CSS `.FakeScroll/.Container/.Content`; `capScroll` (razón 0.9) | confirmado |
| **three.js r118** (en `build.js`, 729 KB / 177 KB gzip) | `__THREE_DEVTOOLS__ … revision:"118"`; clases WebGLRenderer, PerspectiveCamera, PointLight, MeshLambert/Basic, CanvasTexture, Raycaster, GLTFLoader, RGBELoader | confirmado |
| **WebGL2 con fallback a WebGL1** | `getContext(lh&&!gl1?"webgl2":"webgl",{alpha:true})`; `summary.json → webgl` | confirmado |
| **Blender** (modelo + bake de lightmaps HDR) | `scene.glb` (`Khronos glTF Blender I/O v1.1.46`); cabecera `# Created with Blender` en los `.hdr` | confirmado |
| **Konami** (módulo embebido) | `build.js` patrón `38384040373937396665` | confirmado |
| **Google Analytics** (UA-35394000-1 + GA4 G-LVZH5GPVBY) | `raw.html`; `network.json → hosts` | confirmado |
| **Google Fonts** Montserrat 400/600 | `raw.html`, `network.json → fonts` | confirmado |
| **CMS** | No hay | confirmado |
| **Giroscopio/pointer** | `deviceorientation` (gamma) y `mousemove` en `build.js` | confirmado |

**Falsos positivos descartados** (`summary.json → libs`, `js-analysis.json`):
- **WebAudio**: el `AudioContext` está dentro de three.js (AudioListener/Audio), sin uso (`capHook.audioContexts:0`, sin archivos de audio).
- **DRACOLoader / "GLTFLoader+Draco"**: solo aparece `setDRACOLoader` y la cadena `KHR_draco_mesh_compression` dentro del código de GLTFLoader; `scene.glb` no declara extensiones. *(El borrador A lo daba como real.)*
- **jQuery, Contentful, WordPress, YouTube**: cadenas dentro de `gtag.js`.
- **postprocessing (pmndrs), dat.gui/"Tweakpane/lil-gui", TweenMax, reveal.js, three.min.js, highlight.js, Suzanne**: pertenecen a `/talk/workshop/` (se abrió por el clic de la captura); 0 `EffectComposer` en `build.js`.
- **Spline**: es un enlace de texto a spline.design en el About, no una escena Spline.
- **`cubic-bezier(.26,.86,.44,.985)`, `perspective:600px`, `all .3s ease`, `background .8s ease`**: de `21_css_reveal.min.css` y `18_theme_default.css` (deck), 0 en build.css.
- **"devicemotion/orientation" y "pointer/mouse tracking"**: sí son reales.

---

## 13. Rendimiento, accesibilidad y SEO

### 13.1 Rendimiento (primera carga desktop)

| Métrica | Valor | Fuente |
|---|---|---|
| DOMContentLoaded / load | 1 043 ms / 3 072 ms | `network.json → perf` |
| Transferido | ≈1 806 KB | `perf.transferKB` |
| `build.js` (three r118 + app) | 729 KB decodificado / ≈177 KB gzip | `network.json → scripts` |
| GSAP + plugins | 21 + 1.4 + 8 KB | idem |
| `critical.js` | 1 660 B | idem |
| gtag ×2 | ≈138 KB + 168 KB | idem |
| `scene.glb` | 565 KB / 289 KB gzip | curl |
| 12 lightmaps HDR | ≈1.19 MB gzip (Room 423 KB, Lamp 157, Drawers 148, Screen.Frame 127, Chair 124, Table 120…) = ≈66 % del peso | `network.json` |
| Iconos | 9 PNG 128×128 (0.5–2.4 KB) | `network.json` |
| Geometría | 18 367 triángulos, 12 meshes + 2 clones de pantalla + 3 hitboxes + letrero; 3 programas de shader; 2 point lights | glb + shaders |
| Consola / errores | 0 / 0 | `console.json`, `errors.json` |

**Débiles (no copiar):** `setPixelRatio(devicePixelRatio)` sin tope (DPR 3 = 9× píxeles con MSAA); render continuo aunque el velo tape el canvas y sin `visibilitychange`; raycast en cada frame; lightmaps HDR sin comprimir (hoy KTX2/UASTC, PNG RGBM o atlas); `pushState` en cada cambio de sección sin `popstate`; lerp dependiente de fps; 25 enlaces `_blank` sin aviso.
**Fuertes:** muy poca geometría y cero luces dinámicas costosas (todo horneado); dithering activado; CSS de 9 KB; `critical.js` evita el flash de barras grises; `gsap.ticker.fps(60)` acota pantallas de 120 Hz.

### 13.2 Accesibilidad
- **Semántica:** solo `<nav>`; todo lo demás son `div` (sin `header/main/section/footer`). Headings: h1 nombre → h2 tagline (no titula sección) → h3 "Work", "Lab", "Hi, I'm Guillaume." (se salta de h2 a h3). Listas bien hechas (`ul>li>a`).
- **Link Home:** texto "Home" en `display:none`; el nombre accesible sale de `title="home"` (el `alt` en `<a>` es inválido).
- **ARIA:** ninguna (0 `aria-*`, 0 `role`, 0 `tabindex`); el canvas sin `aria-hidden`.
- **Teclado:** `a{outline:0}` sin indicador de foco; los hovers no tienen equivalente `:focus`; sin skip link; las interacciones 3D requieren puntero; el `keyup` global de O-U-T se dispara escribiendo en cualquier parte.
- **Movimiento:** **no respeta `prefers-reduced-motion`** (0 ocurrencias en CSS y JS); la órbita de ±28.6° y el lerp de scroll no se pueden desactivar. Recomendación: con `reduce`, lerp=1 (scroll nativo), órbita desactivada o ≤0.1 rad, intro con fade de 0.3 s y tema por crossfade en vez de ola.
- **Contraste:** ver 6.6 (subtítulos #708896 fallan AA).
- **Enlaces:** 25 enlaces `_blank` (9 Work, 9 Lab, 4 About, 3 social); 16 externos llevan `rel="noopener"`.

### 13.3 SEO
`lang="en"`; `<title>` "Guillaume Gouessan - Creative Developer"; meta description; OG (`og:title`, `og:description`, `og:image` = `/assets/images/share.png` 1200×630, `og:url`); Twitter card `summary_large_image`. **Sin** canonical, JSON-LD, theme-color, manifest ni sitemap real. Todo el texto está en el HTML servido (indexable sin JS). `/about` y `/works` sirven HTML idéntico (contenido duplicado sin canonical). Analytics sin consentimiento.

---

## 14. Cómo replicarlo (receta paso a paso)

### 14.1 Stack recomendado hoy
- **Vite + TypeScript (o JS vanilla)**, sin framework de UI: la capa HTML es estática y todo el estado vive en el canvas y en un bus de eventos.
- **GSAP ≥ 3.12** (todos los plugins son gratuitos: ScrollToPlugin, MotionPathPlugin) y **three.js reciente** (`three/addons/...`). Alternativa de scroll: Lenis (su `lerp:0.1` por defecto da la misma sensación) + ScrollTrigger con `scrub:true` sobre la timeline de cámara.
- **Blender** (Cycles) para modelar y hornear; exportar glTF **sin** texturas y los lightmaps a `.hdr` (Radiance) o, mejor hoy, KTX2/PNG RGBM.
- Fuente Montserrat 400/600 (Fontsource o Google Fonts).

### 14.2 Estructura de proyecto
```
/index.html            # TODO el contenido (SEO), data-component en cada bloque
/src/critical.js       # asigna gradientes al azar ANTES del bundle (evita flash gris)
/src/main.js           # bootstrap + bus de eventos
/src/ui/{loader,home,work-item,menu}.js
/src/gl/{stage,room,screen,themes,easter-eggs}.js
/src/scroll.js         # FakeScroll + timeline scrub
/public/models/scene.glb, /public/models/lm/*.hdr, /public/img/projects/*.png (128×128)
```

### 14.3 Orden de construcción
1. **Tokens y primitivo** (sección 15): módulo `--m`, filas `.gg`, símbolos `--n`, 3 gradientes aleatorios en `critical.js`.
2. **HTML estático** de las 3 secciones (Home, Work con Work-list y Lab-list, About) + rieles `Menu` y `Footer` fijos rotados.
3. **Capas fijas**: `.gl`, `.Voile` (#19252B), `.Container/.Content`, `.FakeScroll`.
4. **Hover push + roll** de la lista (CSS puro).
5. **Escena 3D**: cargar glb + lightmaps, materiales Lambert con `lightMap`, 2 PointLights, cámara con rig.
6. **Smooth scroll + timeline pausada** (velo + dolly + tilt) ligada a `scrollY` suavizado.
7. **Preloader** (barra que se encoge con el progreso real de carga) + intro en cascada.
8. **Puente DOM→3D**: hover de `WorkItem` pinta el wallpaper del monitor.
9. **Interacciones 3D**: hotspots con raycast (lámpara, libreta, mouse), órbita por mouse/giroscopio.
10. **Extras**: temas con ola en shader, secuencia O-U-T con vuelo de cámara, minijuego.
11. **Accesibilidad que el original omitió**: `prefers-reduced-motion`, `:focus-visible`, `aria`, `main/section`, scroll nativo en móvil, tope de `devicePixelRatio`, pausa del render cuando el velo lo tapa.

### 14.4 Snippets originales (valores medidos)

**A. Sistema de filas de código (CSS + JS de gradientes)**
```css
:root { --m: 14px; --row-gap: 11px; --bar: #969696; }
@media (max-width: 1024px) { :root { --m: 10.5px; --row-gap: 7px; } }
@media (max-width: 767px)  { :root { --m: 7px;    --row-gap: 5px; } }
.code-row { display: flex; height: var(--m); margin-bottom: var(--row-gap); }
.code-row--indent { margin-left: calc(var(--m) * 4); }
.tok { height: var(--m); width: var(--m); margin-right: var(--m); background: var(--bar); }
.tok--rect { width: calc(var(--m) * 2 * var(--n)); }   /* style="--n:5" → 140px */
.tok--disc { border-radius: 50%; }
```
```js
const PAIRS = [['#FFDA7A','#FF6969'], ['#F29FFF','#7C99FF'], ['#6491D6','#43F0C7']];
document.querySelectorAll('.tok--grad').forEach(el => {          // ejecutar en un <script> bloqueante, antes del bundle
  const [a, b] = PAIRS[(Math.random() * PAIRS.length) | 0];
  el.style.background = `linear-gradient(90deg, ${a} 0%, ${b} 100%)`;
});
```

**B. Preloader que se encoge + intro en cascada (GSAP)**
```js
const scaler = document.querySelector('.loader__scale'); const bar = { s: 1 };
const paint = () => (scaler.style.transform = `scaleX(${bar.s})`);

export async function preload(jobs) {                              // jobs: () => Promise
  let done = 0;
  const out = await Promise.all(jobs.map(j => j().then(r => {
    bar.s = 0.5 + 0.5 * (1 - ++done / jobs.length); paint(); return r;   // 1 → 0.5 por progreso real
  })));
  await gsap.to(bar, { s: 0.06, duration: 1.8, ease: 'expo.out', onUpdate: paint });
  document.querySelector('.loader').remove();                      // sin fade: el velo tiene el mismo color
  intro();
  return out;
}
function intro() {
  const tl = gsap.timeline();
  document.querySelectorAll('.hero .code-row').forEach((row, i) => {
    const toks = row.querySelectorAll('.tok');
    if (toks.length) tl.fromTo(toks, { x: 400, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: 0.1 }, i * 0.02);
  });
  tl.fromTo('.hero__title', { x: 400, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: 'expo.out' }, 0.2)
    .fromTo('.guide', { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1, duration: 1, ease: 'expo.out' }, 0.4);
}
```
(`.guide` con `transform-origin:0 0`; las filas vacías también suman 0.02 s al offset.)

**C. FakeScroll con lerp 0.1 + timeline pausada (velo + dolly)**
```css
body { overflow-x: hidden; overflow-y: scroll; }
.fake-scroll { position: absolute; top: 0; left: 0; width: 100%; opacity: 0; pointer-events: none; }
.gl, .veil, .viewport { position: fixed; inset: 0; }
.veil { background: #19252b; }
.content { position: absolute; top: 0; left: 0; width: 100%; }
@media (max-width: 767px), (max-height: 600px) { .viewport, .content { position: relative; } }
```
```js
const fake = document.querySelector('.fake-scroll'), view = document.querySelector('.viewport'),
      content = document.querySelector('.content');
let target = scrollY, current = target, max = 1, native = false;
function layout() {
  native = innerWidth < 768 || innerHeight < 600 || matchMedia('(prefers-reduced-motion: reduce)').matches;
  view.style.position = native ? 'relative' : 'fixed';
  if (native) content.style.transform = '';
  fake.style.height = native ? '0px' : content.offsetHeight + 'px';
  max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
}
addEventListener('resize', layout); layout();
addEventListener('scroll', () => { target = scrollY; }, { passive: true });

const story = gsap.timeline({ paused: true })                       // duración total 4.5
  .fromTo('.veil', { opacity: 1 }, { opacity: 0, duration: 0.5, ease: 'none' }, 0)
  .fromTo(camera.position, { x: -0.097, y: 1.383, z: 0.563 },
          { x: isMobile ? 0.35 : -0.15, y: isMobile ? 2.9 : 2, z: isMobile ? 5.313 : 3.313, duration: 4, ease: 'none' }, 0.5)
  .fromTo(camera.rotation, { x: 0 }, { x: -0.4027, duration: 4, ease: 'none' }, 0.5);   // ≈ −23° (el original tweenea quaternion.x 0→−0.2)

gsap.ticker.fps(60);
gsap.ticker.add(() => {
  const k = 1 - Math.pow(0.9, gsap.ticker.deltaRatio(60));          // lerp 0.1 independiente del refresh
  current += (target - current) * k;
  if (!native) content.style.transform = `translate3d(0, ${-current}px, 0)`;
  if (!flying) story.progress(gsap.utils.clamp(0, 1, current / max)); // se congela durante el vuelo OUT
});
```
Ojo: este patrón rompe `position: sticky`, anchors nativos y scroll al foco; por eso conviene el fallback nativo.

**D. Hover "push + roll" (CSS puro)**
```css
:root { --out-expo: cubic-bezier(.19,1,.22,1); }
.work { position: relative; display: inline-block; line-height: 35px; color: #fff; text-decoration: none; }
.work__in { display: block; transition: transform .6s var(--out-expo) .04s; }        /* al salir: el texto espera 40 ms */
.work b { font-size: 20px; font-weight: 600; }
.work__dot { display: inline-block; width: 14px; height: 14px; border-radius: 50%; background: #ff6c6a; margin: 0 10px; vertical-align: -1px; }
.work__sub { font-size: 18px; color: #708896; transition: color .6s; }
.work__roll { position: absolute; left: 0; top: 50%; height: 14px; width: calc(50% - 10px);
  transform: translateY(-50%) scaleX(0); transform-origin: 0 0; will-change: transform;
  transition: transform .6s var(--out-expo); }                                         /* al salir: la barra se va primero */
.work:is(:hover, :focus-visible) .work__in   { transform: translateX(50%); transition-delay: 0s; }
.work:is(:hover, :focus-visible) .work__roll { transform: translateY(-50%) scaleX(.99999); transition-delay: .04s; }
.work:is(:hover, :focus-visible) .work__sub  { color: #fff; }
@media (max-width: 767px) { .work__roll { display: none; } .work__in { transform: none !important; } .work__sub { display: block; } }
```

**E. Wallpaper del monitor pintado desde el hover del DOM**
```js
const cv = Object.assign(document.createElement('canvas'), { width: 256, height: 256 });
const ctx = cv.getContext('2d'), wall = new THREE.CanvasTexture(cv);
wall.wrapS = wall.wrapT = THREE.RepeatWrapping; wall.repeat.set(6.5, 4); wall.colorSpace = THREE.SRGBColorSpace;
const overlay = screenMesh.clone();                               // la malla debe tener UV 0..1 de quad
overlay.material = new THREE.MeshBasicMaterial({ map: wall, transparent: true, opacity: 0, lightMap: screenMesh.material.lightMap });
screenMesh.parent.add(overlay);
function paintWall(img, tint = '#fff') {
  ctx.fillStyle = '#151F25'; ctx.fillRect(0, 0, 256, 256);
  ctx.drawImage(img, 128, 0, 128, 128); ctx.drawImage(img, 0, 128, 128, 128);   // damero diagonal
  wall.needsUpdate = true; overlay.material.color.set(tint); overlay.material.opacity = 1;   // corte seco
}
document.querySelectorAll('.work').forEach(a => {
  const img = new Image(); img.src = `/img/projects/${a.dataset.src}`;
  a.addEventListener('pointerenter', () => paintWall(img, a.dataset.color));
  a.addEventListener('pointerleave', () => (overlay.material.opacity = 0));
});
```

**F. Cuarto con luz horneada + hotspots que "se encienden"**
```js
renderer.toneMapping = THREE.ReinhardToneMapping;
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));            // mejora sobre el original (sin tope)
const hdr = new RGBELoader().setDataType(THREE.HalfFloatType);
gltf.scene.traverse(o => {
  if (!o.isMesh) return;
  const lm = lightmaps[o.name]; lm.flipY = false; lm.channel = 0;   // r151+: lightMap sobre UV0 (en r118: uv2 = uv)
  o.material = new THREE.MeshLambertMaterial({ color: 0x22333D, lightMap: lm, lightMapIntensity: 1, dithering: true });
});
const front = new THREE.PointLight(0xff0000, 0.5); front.position.set(4, 2, 0);
const back  = new THREE.PointLight(0x00ff00, 0.5); back.position.set(-6, 2, 0);
scene.add(front, back);          // r155+: luces físicas por defecto; recalibra intensidad/decay a ojo

const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(9, 9); let hot = null;
addEventListener('pointermove', e => ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1));
gsap.ticker.add(() => {
  ray.setFromCamera(ndc, camera);
  const hit = ray.intersectObjects(hotspots, false)[0]?.object ?? null;
  if (hit === hot) return;
  if (hot) gsap.to(hot.userData.mat, { lightMapIntensity: 1, duration: 0.5, overwrite: true });
  if (hit) gsap.to(hit.userData.mat, { lightMapIntensity: 2, duration: 0.5, overwrite: true });
  document.body.style.cursor = hit ? 'pointer' : ''; hot = hit;
});
addEventListener('click', () => hot?.userData.onClick?.());
```
Pipeline de horneado: en Blender (Cycles) hornea Diffuse/Combined por objeto a una imagen dedicada (Room 512², props de 64–256²), guárdala como Radiance `.hdr` y exporta el glTF **sin** texturas y con transforms aplicados.

**G. Órbita de cámara por mouse (y giroscopio)**
```js
const rig = new THREE.Object3D(); scene.add(rig); rig.add(camera);
let aim = 0;
if (!isMobile) addEventListener('pointermove', e => { aim = 0.5 * (e.clientX / innerWidth * 2 - 1); });          // ±0.5 rad
else addEventListener('deviceorientation', e => { aim = 0.5 * (-(e.gamma ?? 0) / 90 * 1.5); }, true);          // iOS: pedir permiso
gsap.ticker.add(() => { if (!flying) rig.rotation.y += (aim - rig.rotation.y) * 0.1; renderer.render(scene, camera); });
```

**H. Ola radial de cambio de tema (GLSL inyectado, original)**
```js
const wave = { uWave: { value: -1 }, uOrigin: { value: new THREE.Vector3(1.04, 0.968, 0.35) }, uNew: { value: new THREE.Color() } };
material.onBeforeCompile = sh => {
  Object.assign(sh.uniforms, wave);
  sh.vertexShader = 'varying vec3 vW;\n' + sh.vertexShader.replace('#include <project_vertex>',
    '#include <project_vertex>\nvW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
  sh.fragmentShader = 'uniform float uWave; uniform vec3 uOrigin; uniform vec3 uNew; varying vec3 vW;\n' +
    sh.fragmentShader.replace('vec4 diffuseColor = vec4( diffuse, opacity );', `
      float radius = uWave * 5.674;                       // alcance máximo de la ola en unidades de escena
      float d      = distance(vW, uOrigin);
      float inside = 1.0 - step(radius, d);
      float ring   = smoothstep(radius - 0.01, radius, d) - smoothstep(radius, radius + 0.01, d);
      vec4 diffuseColor = vec4(mix(mix(diffuse, uNew, inside), vec3(4.0), ring), opacity);  // anillo HDR`);
};
export function nextTheme(th) {                           // th = {exposure, bg, front, back, room, text, veil}
  wave.uNew.value.set(th.room);
  gsap.fromTo(wave.uWave, { value: 0 }, { value: 1, duration: 2, ease: 'expo.inOut',
    onComplete: () => { roomMaterials.forEach(m => m.color.set(th.room)); wave.uWave.value = -1; } });
  gsap.timeline()
    .to(renderer, { toneMappingExposure: th.exposure, duration: 1, ease: 'expo.in' }, 0)
    .add(hsl(front.color, th.front), 0).add(hsl(back.color, th.back), 0).add(hsl(scene.background, th.bg), 0)
    .to(document.body, { color: th.text, duration: 1, ease: 'expo.in' }, 0)
    .to('.veil', { backgroundColor: th.veil, duration: 1, ease: 'expo.in' }, 0);
}
const hsl = (c, hex) => { const a = c.getHSL({}), b = new THREE.Color(hex).getHSL({});
  return gsap.to(a, { ...b, duration: 1, ease: 'expo.in', onUpdate: () => c.setHSL(a.h, a.s, a.l) }); };
```

**I. Secuencia de teclas → vuelo de cámara con MotionPath**
```js
gsap.registerPlugin(MotionPathPlugin, ScrollToPlugin);
const WORD = ['O', 'U', 'T']; let step = 0;
addEventListener('keyup', e => {
  if (flying) return;
  if (e.key.toUpperCase() !== WORD[step]) { step = 0; return; }
  gsap.timeline().to(keyMat, { lightMapIntensity: 2, duration: .5 }).to(keyMat, { lightMapIntensity: 1, duration: .5 });
  if (++step === WORD.length) { step = 0; flyOut(); }
});
function flyOut() {
  flying = true; const p = { x: camera.position.x, y: camera.position.z };   // el eje y del path = z de la cámara
  gsap.timeline({ onUpdate: () => { camera.position.x = p.x; camera.position.z = p.y; }, onComplete: flyBack })
    .to(p, { motionPath: [{ x: .5, y: 2.5 }, { x: 13, y: 2.15 }], duration: 7, ease: 'cubic.inOut' }, 0)
    .to(camera.position, { y: 1.8, duration: 7, ease: 'cubic.inOut' }, 0)
    .to(camera.rotation, { y: -1.24, x: 0, duration: 4, ease: 'cubic.inOut' }, 0)   // ≈ quaternion.y −0.7 del original
    .to(rig.rotation, { y: 0, duration: 4, ease: 'cubic.inOut' }, 0)
    .to('.viewport, .menu, .footer', { autoAlpha: 0, duration: 1 }, 0);
}
```
(`flyBack` es el camino inverso: path `[{.5,2.5},{-0.15,3.313}]` en 7 s, `scrollTo:'max'` 2 s con `-=2` y UI de vuelta en 1 s.)

### 14.5 Notas de compatibilidad
`RGBELoader` puede llamarse `HDRLoader` en versiones muy recientes (verificar changelog); el canal de UV del `lightMap` cambió (`texture.channel`); desde r155 las luces son físicas y hay que recalibrar. Con las lightmaps en `HalfFloatType` hace falta `OES_texture_half_float_linear` o `EXT_color_buffer_float` según el dispositivo.

---

## 15. Design tokens

Valores medidos; lo marcado *(derivado)* es una conversión mía para facilitar el uso.

```css
:root {
  /* Color */
  --veil: #19252B;          /* velo, preloader, fondo visible del hero */
  --bg: #22333D;            /* body, cuarto 3D (tema 0), ::selection, OG */
  --scene-bg: #33444E;      /* scene.background (tema 0) */
  --text: #FFFFFF;
  --text-muted: #708896;    /* subtítulos (4.21:1 sobre --veil: solo texto grande) */
  --text-dim: rgba(255,255,255,.5);  /* nav, social, links del About ≈ #8C9295 */
  --tok-grey: #969696;      /* "puntuación" del código */
  --accent-coral: #FF6C6A;  /* punto separador, puntos del social móvil */
  --guide: #384750;         /* línea Arrow */
  --screen: #151F25;        /* pantalla del monitor en hover */
  --light-front: #FF0000;   /* PointLight 0.5 en (4,2,0) */
  --light-back:  #00FF00;   /* PointLight 0.5 en (-6,2,0) */
  --grad-1: linear-gradient(90deg, #FFDA7A 0%, #FF6969 100%);
  --grad-2: linear-gradient(90deg, #F29FFF 0%, #7C99FF 100%);
  --grad-3: linear-gradient(90deg, #6491D6 0%, #43F0C7 100%);

  /* Tipografía */
  --font: 'Montserrat', sans-serif;     /* 400 y 600, display=swap */
  --fs-display: 64px;   /* h1; 48 ≤1024; 32 ≤767 */
  --fs-title: 50px;     /* h3 Work/Lab; 30 ≤1024; uppercase, tracking 4px */
  --fs-about-h: 36px;   /* 27 ≤1024 */
  --fs-tagline: 24px;   /* 18 ≤1024; 16 ≤767 */
  --fs-body: 20px;      /* p; 15 ≤1024 (lh 25 / 18.75) */
  --fs-item: 20px;      /* título de ítem; 18 ≤1024; 16 ≤767 */
  --fs-item-sub: 18px;  /* 15 ≤1024; 14 ≤767 */
  --fs-nav: 18px;
  --fs-social: 14px;    /* 16px/600 en móvil */
  --lh-tight: 1;        /* html{line-height:1} */
  --lh-list: 35px;      /* 26.25 ≤1024 */
  --tracking-title: 4px;

  /* Espaciado (módulo) */
  --m: 14px;            /* 10.5 ≤1024; 7 ≤767 */
  --row-gap: 11px;      /* 7 ≤1024; 5 ≤767 */
  --indent: 56px;       /* 4m */
  --title-indent: 42px; /* 3m */
  --gutter-left: 100px; /* 50 ≤1024; 20 ≤767 */
  --rail-offset: 30px;  /* Menu y Footer a 30px de los bordes */
  --list-step: 36px;
  --section-pad: 100px; /* Work: 100px 0; ul: 40px 0 80px */
  --space-scale: 5px, 10px, 11px, 14px, 20px, 30px, 40px, 50px, 80px, 100px;

  /* Radios */
  --radius-disc: 14px;  /* único radio: discos de 14px (50% en la práctica) */

  /* Easings */
  --ease-out-expo: cubic-bezier(.19,1,.22,1);   /* hover push + roll */
  --ease-ui: ease;                              /* opacity .5s, color .6s */
  /* GSAP: expo.out (entradas) · expo.in (tema) · expo.inOut (ola) · cubic.inOut (vuelo) · none (scrub) · power1.out (default) */

  /* Duraciones */
  --dur-fade: .5s;      /* opacity de nav/social/links */
  --dur-hover: .6s;     /* push, roll, color del subtítulo */
  --dur-hover-delay: .04s;
  --dur-intro: 1s;      /* x:400→0 */
  --dur-loader: 1.8s;   /* shrink a scaleX .06 */
  --stagger-bar: .1s;   --stagger-row: .02s;
  --dur-wave: 2s;       --dur-theme: 1s;
  --dur-fly: 7s;        /* vuelo OUT / regreso */
  --scroll-lerp: .1;    /* por frame a 60 fps */
  --orbit-lerp: .1;     --orbit-max: .5; /* rad */

  /* Capas (z-index) */
  --z-fakescroll: 0;
  --z-menu: 10;
  --z-loader: 10;       /* inline; va después en el DOM y cubre Menu/Footer */
  /* .gl, .Voile, .Container, .Footer: z-index auto, apilados por orden de DOM */
}
@media (max-width: 1024px) {
  :root { --m: 10.5px; --row-gap: 7px; --indent: 42px; --gutter-left: 50px;
          --fs-display: 48px; --fs-title: 30px; --fs-about-h: 27px; --fs-tagline: 18px;
          --fs-body: 15px; --fs-item: 18px; --fs-item-sub: 15px; --lh-list: 26.25px; }
}
@media (max-width: 767px) {
  :root { --m: 7px; --row-gap: 5px; --indent: 28px; --gutter-left: 20px;
          --fs-display: 32px; --fs-tagline: 16px; --fs-item: 16px; --fs-item-sub: 14px; --fs-social: 16px; }
}
```

---

## 16. Patrones reutilizables para skills

- `tokens-codigo-ui-primitivo` — un único módulo gráfico (barra de 14 px + cuadro + disco) que hace de logo, preloader, chip de sección, relleno de hover y OG; aparece en todo el sitio; se implementa con un módulo `--m` y clases `--n` de ancho.
- `gradiente-aleatorio-por-carga` — cada elemento con gradiente toma 1 de 3 pares al azar en cada visita; `critical.js` asigna `linear-gradient(90deg, A 0%, B 100%)` antes del bundle para evitar flash.
- `preloader-barra-progreso` — barra de 252×14 px que se **encoge** de scaleX 1→0.5 con el progreso real y luego →0.06 en 1.8 s `expo.out`, y se elimina sin fade porque debajo hay un velo del mismo color.
- `reveal-entrada-x400-stagger` — tras el loader, cada barra y el título entran de `x:400, opacity:0` a 0/1 en 1 s `expo.out` con stagger 0.1 s (+0.02 s por fila) y una línea-guía que crece en `scaleY`.
- `smooth-scroll-custom` — FakeScroll: un `div` invisible da altura a la scrollbar nativa, el contenido va `fixed` y se traslada con `translateY(-lerp)` donde `lerp += .1·(scrollY − lerp)` en `gsap.ticker`.
- `escena-3d-scroll-driven` — una timeline GSAP pausada (4.5) cuyo `progress` = scroll suavizado/recorrido: velo 1→0 en 0.5 y dolly de cámara + tilt en 4, `ease:none`.
- `velo-disuelve-hacia-3d` — hero plano a color sólido (#19252B) sobre un canvas ya renderizado; el velo se desvanece en los primeros 223 px revelando la escena.
- `hero-3d-interactivo` — cuarto 3D fijo de fondo con órbita ±0.5 rad por la posición X del mouse (lerp 0.1) y giroscopio en móvil.
- `lightmap-horneado-blender` — iluminación horneada en Blender, un `.hdr` por objeto, `MeshLambertMaterial` + `lightMap` + `dithering` y solo 2 PointLights de color: look rico con 3 programas de shader.
- `lista-indice-proyectos` — lista tipográfica de proyectos (título 20/600 + punto coral + subtítulo gris), paso de 36 px, todos los links a pestaña nueva.
- `hover-push-roll-lista` (nuevo) — hover que desplaza el contenido 50 % de su ancho y dibuja una barra de gradiente en el hueco (scaleX 0→.99999) con `.6s cubic-bezier(.19,1,.22,1)` y delays cruzados de .04 s.
- `hover-imagen-flotante-lista` — la preview del proyecto no sigue al cursor: se pinta en la **pantalla del monitor 3D** (canvas 2D 256×256 en mosaico `repeat(6.5,4)`), con corte seco.
- `puente-dom-3d-event-bus` (nuevo) — un bus tipo mitt comunica el DOM y la escena (`workitem:over`, `lamp`, `out`, `route`) para desacoplar HTML y WebGL.
- `rail-vertical-rotado` (nuevo, equivale a `texto-vertical-japones` sin japonés) — nav y social como rieles fijos a 30 px de los bordes, rotados −90° con `transform-origin:bottom right`, opacidad .5→1.
- `tema-ola-radial-shader` (nuevo) — cambio de tema por ola esférica inyectada con `onBeforeCompile` (radio = progreso·5.674, anillo `vec3(4.0)`), más tween HSL de luces/fondo/exposición en 1 s `expo.in`.
- `easter-egg-secuencia-teclas` (nuevo) — secuencia O-U-T por `keyup` + pista en el DOM (letras del párrafo que se encienden) que dispara un vuelo de cámara con MotionPathPlugin (7 s `cubic.inOut`).
- `minijuego-canvas-textura` (nuevo) — runner 2D de 400×270 dibujado en un canvas y usado como textura de la pantalla 3D, con opacidad ligada al scroll.
- `hitbox-raycast-dom-3d` (nuevo) — cajas invisibles en coordenadas de mundo + `Raycaster` para hover/click en objetos del modelo mientras el DOM fijo cubre el canvas.
- `tipografia-ficha-sobria` (nuevo) — Montserrat 400/600 con jerarquía por peso, color (#FFF/#708896) y opacidad; solo "WORK/LAB" en mayúsculas con tracking de 4 px.
- `scroll-nativo-en-movil` (nuevo, buena práctica derivada) — desactivar FakeScroll con `<768 px` o `<600 px` de alto o `prefers-reduced-motion`; el original lo intenta y falla en emulación.

---

## 17. Evidencia, verificación e incertidumbres

> **Evidencia cruda no incluida en el repo.** Los archivos citados en este análisis (`hero.json`, `motion.json`, `fluid-type.json`, `css-analysis.json`, `network.json`, `all.css`, `extra/*`, `shaders-*.glsl`, bundles de JS, etc.) provienen de la captura original y **no se distribuyen**. Solo se incluyen las capturas de pantalla en `referencias/capturas/guillaumegouessan/`: `shots/`, las hojas `sheet-*.jpg` y los sondeos/imágenes citados en `probes/` y `extra/` (misma ruta relativa que en el texto; un nombre sin directorio se busca en esas carpetas). Cualquier otra ruta es solo trazabilidad y no se puede abrir.

### 17.1 Qué verifiqué y cómo (36 afirmaciones contrastadas contra evidencia cruda)
Leí ambos borradores completos y contrasté con `build.css`, `raw.html`, `critical.js`, `build.js` (grep y lectura de fragmentos), JSON de captura, glb/hdr descargados y capturas. Resultados:

| # | Afirmación | Fuente de contraste | Resultado |
|---|---|---|---|
| 1 | Montserrat 400/600, un solo woff2 variable de 37 956 B | `3_fonts.googleapis.com_css2` (ambas caras apuntan a la misma URL), `network.json → fonts`, `hero.json → fonts` | Correcto |
| 2 | GSAP 3.2.6 + ScrollTo + MotionPath desde cdnjs | `raw.html`, `hero.json → globals`, `network.json` | Correcto |
| 3 | three.js r118 | `revision:"118"` en `build.js` | Correcto |
| 4 | Sin Lenis, ScrollTrigger, SplitText, IntersectionObserver | grep en `build.js` = 0 | Correcto |
| 5 | Lerp de scroll 0.1 (`ad+=.1*(sd-ad)`) y `ticker.fps(60)` | código de `build.js` y `capScroll` (razón 0.9) | Correcto |
| 6 | Timeline: velo 0→0.5 (alpha 1→0), cámara 0.5→4.5, quaternion.x 0→−0.2, posiciones | código `Ph.onLoadComplete` | Correcto (valores exactos) |
| 7 | Velo se va en 223 px | `capScroll → Voile` 1 − y/223.1 | Correcto |
| 8 | Loader: `.5+.5(1−t)`, →0.06 en 1.8 s `expo.out`, 13 assets | `Loader` y manifiesto `xu` | Correcto (1 `glb` + 12 `hdr`) |
| 9 | Intro: x 400→0, 1 s `expo.out`, stagger .1, +.02/fila, título .2, flecha .4 | `Home.transitionIn` | Correcto |
| 10 | Arrow `scaleY 0→1`, 1 s `expo.out`, origen 0 0 | clase Arrow + CSS | Correcto |
| 11 | Cámara FOV 35, near .1, far 100, pos (0,2,3.3131), lookAt (0,.6,0) | `Ph` constructor | Correcto |
| 12 | Reinhard, exposición 1, fondo #33444E (3359822) | constructor | Correcto |
| 13 | 2 PointLight 0.5: #FF0000 (4,2,0) y #00FF00 (−6,2,0) | constructor | Correcto |
| 14 | Ola: `progress·5.674`, gradiente 0.01, `vec3(4.0)`, 2 s `expo.inOut` | shader inyectado y `transitionScheme` | Correcto |
| 15 | 8 temas (HEX, exposiciones) | array `Th` | Correcto; coinciden A y B |
| 16 | Teclear O-U-T con `keyup`/`keyCode`, destello 0.5+0.5 s | clase de la secuencia | Correcto |
| 17 | Vuelo: path 7 s `cubic.inOut` hasta x=13, UI alpha 0 en 1 s, `scrollTo:max` 2 s | `getOut/getBackIn` | Correcto; la rotación es `quaternion.y −0.7` (B la convirtió a rotation.y −1.24) |
| 18 | Minijuego canvas 400×270, +0.001 z, fuente Lucida Console | `startMiniGame`, `lose()` | Correcto |
| 19 | Konami con patrón `38384040373937396665` | `build.js` | Correcto |
| 20 | pushState sin popstate | `build.js` (1 / 0) | Correcto |
| 21 | Umbrales de ruta 450 y 1 558 px | función `fd()` | Correcto |
| 22 | Scroll nativo si `innerWidth<768 \|\| innerHeight<600` | `fd()` | Correcto en código; no se cumple en la emulación (ver 17.3) |
| 23 | CSS: Menu (`rotate(-90deg) translateX(28px)`), Footer, Arrow, WorkItem, breakpoints | `build.css` completo | Correcto |
| 24 | Hover: .6s `cubic-bezier(.19,1,.22,1)`, delay .04 s cruzado | `build.css` | Correcto |
| 25 | h3 Work/Lab "peso 700 declarado" | `build.css` | **Corregido**: no se declara; es el default del UA (bold) renderizado con la cara 600 |
| 26 | Tipografía (64/50/36/24/20/18/14, pesos, colores) | `hero.json → typo` | Correcto |
| 27 | 25 links `_blank`, 16 con `noopener` | `raw.html` | Correcto (el `grep -c` da 22 líneas porque los 4 enlaces del About están en una) |
| 28 | Contraste (15.66, 4.21, 5.29, 5.67, 1.63, 13.05, 4.97) | cálculo propio | Correcto |
| 29 | `scene.glb`: Blender I/O 1.1.46, 12 nodos, sin imágenes ni extensiones | parseo del glb | Correcto |
| 30 | Lightmaps `#?RADIANCE / Created with Blender`, Room 512 | cabecera del `Room_baked.hdr` | Correcto |
| 31 | Hosting S3+CloudFront, `last-modified` 19 May 2021 | `extra/headers-home.txt` | Correcto |
| 32 | `critical.js` con 3 pares de gradiente al azar, 1 660 B | lectura directa | Correcto |
| 33 | Altura 2 908 px, scroll máximo 2 008 | `hero.json`, `scroll.json` | Correcto |
| 34 | Menu/Footer no visibles durante el loader | `sheet-intro.jpg` | Correcto |
| 35 | No hay audio, cursor custom, reduced-motion, foco visible | greps y JSON | Correcto |
| 36 | Temas visibles en render | `probes/_crops/p2-themes.jpg` | Correcto |

### 17.2 Correcciones hechas a los borradores
1. **A decía que los temas de la lámpara, O-U-T y el minijuego "no se reprodujeron"** (sus dos sondeos no dieron con el hitbox). Los sondeos de B (`p2`, `p3`, `p4`) sí los reprodujeron; integré los hallazgos y las capturas como evidencia visual confirmada.
2. **A omitió** la libreta 3D (pista "OUT" en el párrafo), el código Konami, los parámetros de debug por query string y los hitboxes exactos; los añadí desde B.
3. **A listaba DRACOLoader como real**; es solo código opcional de GLTFLoader y el `scene.glb` no usa Draco. Lo moví a falsos positivos.
4. **A afirmaba "h3 declara 700"**: el CSS no declara `font-weight` en `.Work h3`; es el bold por defecto del UA, que cae en la cara 600.
5. **A resumía "easter egg OUT" sin las animaciones del texto ni la coreografía**; B las traía. Unificadas (8.3, 8.7).
6. **B contaba `expo.in` como "3 + 3"**; el grep en `build.js` da 5 apariciones (incluido el parámetro por defecto de la función HSL). Dejé "5 apariciones".
7. **B decía que Menu y Footer comparten z-index 10 con el Loader**; solo `.Menu` y el Loader (inline) tienen 10; el Footer es `z-index:auto` pero queda cubierto por el Loader. Corregido.
8. **B convertía la rotación del vuelo a `rotation.y −1.24` en la receta**; el original tweenea `camera.quaternion.y → −0.7` (sin normalizar) y `quaternion.x → 0`. La receta usa la conversión aproximada y está marcada así.
9. **Ninguno de los borradores mencionaba un quirk del scroll**: `ld` se calcula antes de asignar la altura del FakeScroll y se corrige por `ld<=0 && fd()` en el ticker; lo añadí en 8.2.
10. **Estructura del hero**: A listaba "13 ítems" mezclando el título con las filas y B hablaba de "12 filas, 28 barras"; contado en `raw.html` son 12 `div.gg` (2 vacíos) más el `.Title`.
11. **Hover del WorkItem**: A decía ~149 px (Louboutin) y B ~100 px (EDF); ambos son 50 % del ancho propio del ítem, no hay contradicción. Documenté ambos.
12. **Conteo de links `_blank`**: el `grep -c` de líneas da 22, pero los enlaces son 25 (9+9+4+3); se mantuvo 25.

### 17.3 Lo que queda dudoso
- **Mobile `.Container` fijo**: en la emulación Pixel 7 el smooth scroll siguió activo y el Footer quedó sobre el hero. El código pretende scroll nativo; no se pudo explicar la causa ni confirmar en dispositivo real. **No copiar** el comportamiento.
- **iOS + deviceorientation**: sin `requestPermission`, probablemente no funciona (no probado).
- **Peso renderizado de WORK/LAB**: 600 por font-matching (probable); no medido a nivel de glifo.
- **Tiempos de la intro**: las etiquetas de `sheet-intro.jpg` (0.4–11.5 s) tienen ±300–900 ms de latencia de captura; las duraciones y easings del código son exactos.
- **Ease por defecto de GSAP 3.2.6 = `power1.out`**: sale de la documentación de GSAP 3, no se midió.
- **Diseño interno de `/sketches/*` y del `favicon.ico`**: no capturados.
- **`.99999` del roll**: la razón (evitar salto de 1 px) es una hipótesis.
- **Equivalencias de rotación** (≈23° de pitch, ≈71° de yaw): conversiones mías para las recetas.
- **Compatibilidad de three moderno** (canal de UV del `lightMap`, luces físicas desde r155, renombre de RGBELoader): notas de migración por verificar contra la versión usada.

### 17.4 Fallos de captura
- `summary.json` menciona la posibilidad de `sheet-scroll-b.jpg`, que no existe: el scroll desktop terminó en el paso 3 (scrollY=2008 = máximo) y los pasos 3–5 son idénticos. Las secciones quedan cubiertas por `sheet-scroll-a.jpg`.
- La captura de "transición" abrió `/talk/workshop/` en pestaña nueva; `css-analysis.json`, `all.css`, `network.json` y `js-analysis.json` quedaron contaminados con reveal.js, jQuery, dat.gui, TweenMax y three.min.js del deck; descartados en 12.
- `desktop-hero.jpg` no mostró banner de cookies (el sitio no tiene). Errores de captura: 0; consola: 0.
- Los sondeos `hover-lamp` y `lamp-tablet` (A) fallaron en alcanzar el hitbox de la lámpara; los `p1–p5` (B) sí; `p5-mobile` documenta el hallazgo abierto del Container.
- `/about` y `/works` abren siempre en el hero, así que sus capturas son idénticas a la home.
