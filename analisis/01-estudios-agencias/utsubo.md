# Utsubo — Análisis de diseño "del esqueleto a la piel"

> https://www.utsubo.com/ · fecha de captura 2026-12-10 · categoría: **experiencia-inmersiva** (secundaria: agencia-estudio) · páginas analizadas: home `/` (desktop y móvil), `/ja/company` (captura visual), `/about` y `/contact` (solo HTML/CSS, sin captura visual) · método: Chrome 157 headless con GPU real (Intel HD 620 vía Vulkan, lenta: los tiempos de carga son pesimistas), desktop 1440×900 y móvil Pixel 7 412×915; análisis de DOM/CSSOM/bundles JS descargados, 99 capturas, 6 sondeos interactivos (hold, menú, hover, About). Los grados de confianza se marcan **[confirmado]** (medido en CSS/JS/captura), **[probable]** (deducido) o **[no verificado]**.

Aviso legal del propio sitio: `robots.txt` declara que contenido, código y assets 3D/audio/fuentes son propietarios y que no se autoriza clonar assets (contacto de licencias en el propio robots). Este documento extrae **principios, estructuras y valores de diseño**, no assets. Las fuentes comerciales se sustituyen por alternativas libres y los snippets de la sección 14 son originales.

---

## 0. Ficha rápida

| Campo | Valor |
|---|---|
| **Qué es** | Sitio corporativo-portafolio de un estudio creativo "technology-first". La home no es una página con secciones: es una **narrativa 3D en tiempo real de pantalla única** (un guepardo atraviesa 5 escenas) controlada por un **scroll virtual**, con puerta de entrada "BEGIN EXPERIENCE", música por escena y una interacción de mantener presionado (HOLD TO INTERACT). El resto del sitio (about, contact, blog, legales) son páginas Astro oscuras y mínimas; los proyectos viven en el subdominio `works.utsubo.com`. |
| **A quién va dirigido** | Marcas, agencias, museos, hoteles y organizadores de eventos que buscan sitios WebGL/WebGPU, instalaciones interactivas y juegos web ("out-of-this-world experiences"). Objetivo: demostrar capacidad técnica en 10 s y empujar a About / Contact / Book a Call. Idiomas EN (principal), JA y FR. |
| **Autor / estudio** | Utsubo株式会社 (Osaka, fundada 10-may-2021; fundador en JSON-LD: Jocelyn Lecamus). Auto-promoción del propio estudio. |
| **Categoría** | experiencia-inmersiva |
| **Firma visual** | Un marco de UI casi invisible (texto crema `#FAF5F0` en PP Mori de 12/40/96 px, peso 100–700) alrededor de un guepardo 3D fotorrealista sobre azul noche, con letras que "ruedan" a ámbar `#F9B639` al hover. |
| **Stack** | Astro (SSG, bundles `_astro/*`) · three.js r186 con TSL + `WebGPURenderer` (fallback WebGL2) dentro de un **Web Worker con OffscreenCanvas** (Comlink) · Lenis (smooth scroll virtual sobre `document.body`) · GSAP 3.12.5 (solo ScrollToPlugin, un timeline de menú, ticker) · Taxi.js (transiciones) · Howler 2.2.4 + Web Audio · detect-gpu · GTM/GA4. Assets 3D/audio en `cdn.utsubo.io` (S3 + CloudFront). |
| **Tipografías** | PP Mori (Pangram Pangram, comercial; pesos 100/400/500/700 → ExtraLight/Regular/Medium/SemiBold `.woff2`); PP Eiko Medium (solo `h1` de la página legal JA). Texto del canvas: atlas MSDF de PP Mori Medium. Alternativas libres: Hanken Grotesk / Manrope / DM Sans + Noto Sans JP. |
| **Paleta (HEX)** | `#000203` fondo · `#FAF5F0` texto/iconos (`--defaultColor`) · `#FCFCFC` titulares · `#F9B639` acento (`--hlColor`) · `#04171F` píldora de menú · `#111111` fondo de páginas internas · `#B3B3B3` texto secundario interno · escena 3D: azul `#011F39`, ámbar del pelaje, ceniza `#1B1B1B`, oro del portal `#F4D668`. |
| **Firma de movimiento** | (1) Lenis virtual + `progress` 0–1 que alimenta uniforms de la escena (12,5 pantallas, autoscroll "magnet" de 7 s); (2) hover "letter roll" por letra (0,5 s, +15 ms/letra, skew ±10°, `cubic-bezier(.25,1,.5,1)`); (3) HOLD TO INTERACT: mantener 150 ms detona la explosión y revela textos letra a letra; (4) música por escena con crossfade de 1,5 s. |
| **Páginas analizadas** | `/` (desktop 28 pasos de scroll + intro + postgate + menú + hold + hover; móvil 14 pasos + menú), `/ja/company` (visual), `/about` y `/contact` (HTML+CSS), sitemap (266 URLs). |
| **Complejidad de réplica** | **5/5.** El valor está en la escena 3D (modelo skinned con pelo shell, VAT de rocas en EXR, humo, fluido, pantalla LED de video), el audio por escena y el guion de scroll; el UI es simple (3 componentes + letter roll). Sin los assets propietarios hay que sustituir por modelos/escenas propias; el marco de UI y el sistema de scroll sí se replican en 2–3 días. |

---

## 1. Concepto, dirección de arte y voz

**Concepto.** "El sitio es el portafolio": en lugar de listar proyectos, Utsubo demuestra lo que vende (3D en tiempo real, WebGPU, instalaciones, sonido) con una pieza de storytelling de ~1,5 minutos: un guepardo (animal "más rápido", metáfora de agilidad: "fast-paced innovation", `extra/about.html`) cruza cinco escenas; cada capítulo cambia de entorno pero mantiene al protagonista. Los casos de estudio están en otro dominio y el motor de captación es un blog SEO de ~232 artículos.

**Personalidad.** Cinematográfica, silenciosa, de alta gama. Mezcla documental de naturaleza nocturna + videojuego tipo "capítulos" + diseño japonés contemporáneo (peso 100 a 96 px, mucho vacío) + neo-grotesco suizo para el UI. No hay cajas, tarjetas ni sombras de UI; solo texto, una píldora azul-petróleo y un botón circular de vidrio. El 98 % del área es escena 3D.

**Qué lo hace memorable.**
1. La puerta: logo en anillo que carga y luego un botón de vidrio "BEGIN EXPERIENCE" + "BETTER WITH SPEAKERS ON" (`shots/desktop-intro-11500ms.jpg`); el click desbloquea el audio.
2. El revelado del guepardo: primero solo dos ojos ámbar en negro absoluto, luego emerge la cara entre partículas azules (`sheet-postgate.jpg`).
3. Un solo animal en cinco escenas (noche azul → cráter de lava → ladera negra que explota → túnel de bokeh → portal con pantalla de píxeles).
4. HOLD TO INTERACT: un botón circular que sigue al cursor; al mantener, la roca explota, la cámara se acerca y aparecen textos letra a letra (`probes/hold3/sheet.jpg`).
5. El portal final cuya pantalla es una rejilla de LEDs que reproduce un showreel (`shots/desktop-scroll-12.jpg` … `-28.jpg`).
6. El sonido como parte del diseño (música por escena, SFX en cada hover y transición, reverb por convolución).

**Voz y copy.** Inglés aspiracional; verbos imperativos en plural ("Lead", "Unleash", "Expect"); titulares de 4–6 palabras en Title Case; bajadas ≤ 18 palabras; microcopy de UI en MAYÚSCULAS ≤ 3 palabras a 12 px: `SCROLL TO CONTINUE`, `HOLD TO INTERACT` / `TAP TO INTERACT`, `READ MORE ABOUT US`, `BETTER WITH SPEAKERS ON`, `TAP ANYWHERE TO CLOSE`, `BEGIN EXPERIENCE`. Titulares de la home (citas cortas): "Lead the Future of Brand Storytelling", "The Constant Quest for Interactive Stories", "We blend technology, interaction, and design into groundbreaking experiences", "Unleash Explosive Bursts of Innovation", "Expect the Unexpected". Etiquetas de capítulo (paginación): "Lead the Future" · "The Constant Quest" · "Groundbreaking Experiences" · "Explosive Innovation" · "Expect the Unexpected" (`outline-hero.txt`, `span.chapter-pag`). En `/about`: "Limits are meant to be surpassed." JA con registro formal de empresa.

**Referencias estéticas [probable]:** cine de naturaleza nocturna, videojuegos de "viaje" con capítulos, sitios Awwwards con puerta "Begin experience", minimalismo japonés y suizo.

---

## 2. Arquitectura de información y navegación

**Tipo de sitio.** Híbrido [confirmado]: (a) la **home es una app WebGL de pantalla única**: `html{overflow:hidden;height:100vh}`, `body` con `overflow:hidden` y `data-lenis-prevent` (hasta terminar el loader), un `#app` vacío que solo aporta altura (`height:1250vh`, calculado por JS = suma de `screenHeight` de las secciones × 100vh) y **toda la UI en capas `position:fixed`**; documento de 11 250 px (12,5 × 900) en desktop y 10 488 px (12,5 × 839) en móvil. (b) El resto son páginas Astro con navegación por **Taxi.js** (`<div data-taxi><div data-taxi-view="top|about|contact">`); el canvas, header y audio persisten fuera del contenedor Taxi.

**Mapa del sitio** (`extra/s0.xml`, 266 URLs; `links.json`): `/` · `/about` · `/contact` · `/blog` (+ `/blog/2…8`, 232 artículos SEO) · landings de servicio (`/webgl-threejs-development`, `/osaka-web-agency`, `/osaka-interactive-installation-studio`, `/interactive-installations-for-museums`, `/…-for-hotels`, `/experience-economy-interactive-installations`) · `/links` · `/privacy` · espejo `/ja/*` (incl. `/ja/company`, `/ja/tokusho`, `/ja/osaka-web-seisaku`, `/ja/projection-mapping-seisaku`) y `/fr/*`. Externos: `works.utsubo.com` (portafolio), `cal.com/utsubo/30min` (Book a Call), X, Instagram, LinkedIn, GitHub, YouTube, TikTok.

**Navegación.**
- *Header fijo* (`header#head`, top 40 px, laterales 40 px, alto 50): logomark (45×50) a la izquierda · wordmark "UTSUBO" SVG 78×14 centrado absoluto (oculto ≤ 600 px) · derecha: botón de sonido (40×50, onda animada) · `CONTACT` (77×50, **oculto ≤ 767 px**, `#contact-nav{display:none}`) · píldora de menú (63×50).
- *Menú overlay* (botón ⋯): solo **About** y **Contact** en 96 px peso 100, logo 3D girando al centro, abajo `日本語 · Blog · Works` (+ `会社概要` en JA) y © 2026 UTSUBO a 8 px.
- *Paginación de capítulos*: 5 puntos fijos a la derecha con etiqueta al hover; click → autoscroll animado.
- *Teclado*: ↑/↓, PageUp/PageDown y Space/Shift+Space (clase `KeyboardScrollController`; paso de scroll 1 px en secciones 1/2/5 y 60 px en 3/4 según el código; efecto real no verificado).
- *Footer*: **no existe en la home**. El cierre es el CTA `READ MORE ABOUT US` → `/about`. Las páginas internas sí tienen footer de 3 columnas (§11).
- *Idiomas*: toggle `日本語` (`/ja/`), `ENGLISH` en internas; i18n por `window.i18n` y rutas `/ja`, `/fr`.

**Jerarquía.** 5 capítulos con 1 mensaje cada uno → 1 CTA (About). Todo lo demás (servicios, casos, contacto) se oculta tras menú y footers internos. Embudo: impacto → "About" → "Contact" / Book a Call.

---

## 3. Recorrido de la home, sección por sección

Referencia de scroll: Lenis virtual; `progress` 0–1 sobre un recorrido útil de 10 350 px (11 250 − 900). Los `scrollY` de `scroll.json` son los de la captura (rueda con inercia). Tabla de secciones del código (`getSections()` en `19__astro_CommonScripts…js`) [confirmado]:

| Sección | `screenHeight` | Rango de progreso | Rango px (sobre 10 350) | Titular visible (fracción de la sección) | Notas del código |
|---|---|---|---|---|---|
| section1 hero | 1,5 | 0 – 0,12 | 0 – 1 242 | 0 – 0,01 (desaparece al primer tick) | `section1Magnet` autoScroll 0 → 0,24; `section1End` 0,08–0,30 relativo |
| section2 | 3,5 | 0,12 – 0,40 | 1 242 – 4 140 | 0,42 – 0,715 | `interactionArea` (hold), `interactionFromOffset .16`, `interactionTo .32`, `maxScroll .38`; `section2Intro` 0,12–0,24; `section2End` autoScroll 0,32 → section3 |
| section3 | 2 | 0,40 – 0,56 | 4 140 – 5 796 | 0,04 – 0,73 | `autoScroll:true` (cinemática que avanza sola), pata + explosión |
| section4 | 3,5 con `fromOffset −0,44` (solapa) | ≈0,525 – 0,805 | 5 432 – 8 330 | 0,10 – 0,72 | `interactionArea`, `interactionFrom .56`, `interactionToOffset .08`, `maxScroll .56` |
| section5 | 2 | 0,805 – 1,0 | 8 330 – 10 350 | titular fijo `.end` | portal con pantalla de píxeles |
| sectionEndMagnet | — | desde 0,73 hasta 0,95 | — | — | `magnet:true`, `scrollFrom .7`, `scrollTo 1`, `duration 7`, `backDuration 5`, `scrollEase "sine.inOut"`, transición SFX `scene_4_to_5` |

El consumo de `maxScroll` no se localizó en el código del sitio (solo está declarado); el sondeo `hold3` avanzó por rueda hasta section4 sin mantener, así que **no hay bloqueo duro** [confirmado por sondeo].

### 3.0 Preloader y puerta "BEGIN EXPERIENCE" (`sheet-intro.jpg`, `shots/desktop-intro-*ms.jpg`)
- **Captura de referencia:** `desktop-intro-01800ms` … `-11500ms`. Tiempos ±300 ms y alargados por la GPU lenta.
- **Propósito:** precargar ~54 MB de assets 3D/audio (medido sobre URLs únicas de `network.json`; `robots.txt` dice ~124 MB para todo el catálogo de carpetas bloqueadas) y obtener un **gesto del usuario que desbloquee el audio**.
- **Fase 1 (0 – ~8,5 s):** fondo `#000203`. Aparece el wordmark "UTSUBO" arriba (es el del header: `header.show` lo baja de `translateY(−80px)`); al centro un **video loop** `loading.mp4` de 75×75 (`mix-blend-mode:difference`, poster `loading-poster.webp`) dentro de un **anillo de 184×184** (`top/ll-circle-184.webp`, `scale 0→1` en 2 s `--mainEasing`, rotación `rotate 12s infinite cubic-bezier(.8,.31,.235,.78)`); abajo el contador de porcentaje real (`10% → 40% → 76% → 100%`; `.loading-cnt` 12 px/500, `bottom:65px`, sube desde `translateY(80px)` en 1 s; en landscape ≤ 812 px `bottom:28px`). El anillo tiene un fino borde ámbar.
- **Fase 2 (≈ 11,5 s en la captura):** `renderedReady` → `#loader.complete`: el logo escala a 4 y se desvanece (1,2 s), el video se oculta (2 s) y aparece el **botón de vidrio**: círculo 140×140 (SVG con sombra interior, relleno `#0C0E16`), `padding:30px` de área clicable, texto 12 px/500 `BEGIN / EXPERIENCE` en dos líneas (cada letra en `span.ha-itm` con roll), fade de `#start` en 1 s con delay .3 s. Debajo, a ~75 px del borde inferior, `BETTER WITH SPEAKERS ON` en 12 px a ≈ 40 % de opacidad. Esquina superior derecha: luz difusa gris-azulada.
- **Estados del botón (solo `pointer:fine`):** hover → el círculo escala 1 → 1,25 (1 s `--mainEasing`) y las letras hacen el roll; click → `#loader.close`: texto sale a la izquierda por letra, círculo `scale(2)` + opacity 0 (`.6s/.8s`), loader `display:none` a los 700 ms.
- **Móvil / ventanas < 767 px:** el botón **no existe** (`@media (max-width:767px){#start{display:none!important}}`) y el JS ejecuta el arranque directamente: `window.innerWidth<767 ? start() : start.addEventListener("click",…,{once:true})` [confirmado en `19__astro_CommonScripts…js`]. Consecuencia: en móvil el audio no se desbloquea por la puerta (solo después de un tap; ver §8.9).
- **Medios/animación:** ver §8.1. Evento GTM `page_fully_loaded` al terminar; `enter_button_click` al click.

### 3.1 Hero — "Lead the Future of Brand Storytelling" (scroll 0) (`shots/desktop-hero.jpg`, `sheet-postgate.jpg`, `sheet-transition.jpg`)
- **Propósito:** impacto emocional + propuesta de valor.
- **Copy:** h1 "Lead the Future / of Brand Storytelling"; bajada "We are a technology-first creative studio crafting ambitious digital experiences with no technical limits." (`p.section1-desc.s1d-en`); `SCROLL TO CONTINUE`.
- **Layout:** `.headline-section1` flex centrado, `align-items:flex-end`, padding `110 30 148 30` (170 abajo ≤ 429 px). h1 en y 656–750 (de 900). Bajada de 400 px máx. a ~45 px del borde (`section1` flex-column, `justify-content:flex-end`, `padding-bottom:45px`, `gap:28px`). El 70 % superior es la cara del guepardo.
- **Tipografía:** h1 PP Mori 40/48 px (120 %) peso 400 `#FCFCFC`; bajada 16/25,6 px `#FAF5F0` con `text-shadow rgba(0,15,29,.5) 0 0 4px`; `SCROLL TO CONTINUE` 12/16,8 px con `fadeInOut 6s ease-in-out infinite` (opacidad 1 → .25 al 49–51 %).
- **Color/medio:** guepardo 3D frontal (cabeza en x 415–1025, y 80–560), ojos ámbar, nariz azul metálica, pelo con shell fur; fondo degradado azul `#011F39` → `#0D1C31`, bokeh de partículas blancas y cian (3–70 px), viñeta negra inferior, una bola de luz grande (~140 px) cerca de (490,630). Header con logomark, wordmark, onda, CONTACT y píldora.
- **Interacción y animación (post-gate, `sheet-postgate.jpg`):** 0,25 s dos ojos ámbar en negro → 0,7–1,3 s ojos más abiertos → 2,1 s silueta y titular fantasma → 3,2 s cara completa, h1 entra (`.intro-completed` a +2,2 s) → 4,8 s bajada y "SCROLL TO CONTINUE". Micro-parallax de cabeza/cámara con el puntero; `mousedown` provoca "anger" (cambio de expresión, 350 ms) [código]. Estela de fluido bajo el mouse (invisible en la captura por la GPU lenta). Hover sobre el wordmark/logomark casi sin cambio (`shots/desktop-hover-0/1`).
- **Paginación:** los 5 puntos a la derecha (x 1366–1410, y 340–560); el actual con halo ámbar.
- **1920×1080** (`shots/desktop1920-top.jpg`): h1 sigue en 40 px (no escala); el frame muestra solo cielo con partículas y el h1, sin cabeza (cámara/animal aún no encuadrados) **[no verificado el motivo]**.

### 3.2 Capítulo 2 — "The Constant Quest for Interactive Stories" (`shots/desktop-scroll-01.jpg`, `-02.jpg`, `mobile-scroll-02/03`)
- **Propósito:** presentar el origen del estudio y la primera interacción.
- **Copy:** h2 "The Constant Quest / for Interactive Stories". Columnas secundarias (solo visibles mientras se mantiene HOLD): izq. "Utsubo was born out of our relentless pursuit of surpassing technological limits to provide brands with unique ways to make their stories stand out like never before."; der. "In everything from the web to games and interactive installations, we strive to create Moments Out of Time that bring people together." (`raw.html`).
- **Layout:** h2 alineado a la izquierda con `position:absolute; left:85px; top:60%` (≥ 1025 px); ≤ 1024 px centrado arriba (`align-items:flex-start; text-align:center; padding-top 100px`). Columnas en `.top-section-cont` (max 1200 px, padding 0 30 / 60 px, `min-height 300px`, `space-between`): izq. alineada arriba (`.s2lc`), der. al fondo (`.s2rc{align-items:flex-end}`), cada `p.section-txt` max 300 px, 16 px/28,8 px, palabras clave en 700, `text-shadow rgba(12,12,12,.6) 0 0 4px`; en ≥ 1480 px escalan con vw (`font-size 1.08vw`, ancho `81vw`).
- **Medio:** el guepardo corre de perfil (cuerpo completo) sobre suelo-agua oscuro con **reflejo** (normal map `waternormals`), estrellas/bokeh azul-cian, desenfoque de movimiento; guepardo en x 320–960.
- **Interacción:** aparece **HOLD TO INTERACT** al centro (ver §9.6); al mantener ≥ 150 ms: `main.interacting` → h2 desaparece (`opacity:0 !important`, 0,3 s), la cámara se acerca (`zoomInteraction`, `slowMo` en la escena) y a los **500 ms** (section2) las columnas entran letra a letra (§8.3). Etiqueta "The Constant Quest" a la izquierda del punto 2 (`desktop-scroll-01`).
- **Sonido:** crossfade a la pista `section2`; `interaction_scene_2_in/loop/out` mientras se mantiene.

### 3.3 Capítulo 3 — "Groundbreaking Experiences" (`shots/desktop-scroll-03.jpg`, `-04.jpg`, `mobile-scroll-04..06`)
- **Propósito:** pivote: de la quietud al estallido; autoscroll cinemático.
- **Copy:** h2 "We blend technology, interaction, and design into groundbreaking experiences" en 3 líneas (`br.w-679` fuerza el salto ≥ 680 px).
- **Layout:** `.headline-section3` con `justify-items:flex-end; text-align:right`; padding `180 50 82` base, `180 120 82` en el rango ancho (outline a 1440: h2 en x 120, ancho 1200), `120 30 82` ≤ 1024. Mitad izquierda en negro puro como espacio negativo.
- **Medio:** la pata del guepardo (`paw.glb`) golpea el suelo; humo rosado (billboards alfa), piedras negras con vetas naranjas, suelo gris-ceniza (~`#4E4E4E`) con grietas incandescentes (~`#D99B6C`/`#662708`). Único capítulo cálido/saturado; tras la explosión la escena se vacía a un plano gris oscuro inclinado con polvo naranja arriba a la derecha.
- **Animación:** `autoScroll:true` (avanza sola mientras entra la sección; se detiene al salir o al abrir el menú); wipe diagonal en el post-proceso entre escenas (`IntroNode`); SFX `transition_scene_2_to_3` (solo desktop).
- **Nota:** `desktop-scroll-03/04` muestran una franja negra superior y el header desfasado: es un artefacto del screenshot durante el desplazamiento (capas fixed compositadas a destiempo) **[probable]**; no es diseño. En móvil el mismo capítulo sí se ve completo (`mobile-scroll-04`, sin franja).

### 3.4 Capítulo 4 — "Unleash Explosive Bursts of Innovation" (`shots/desktop-scroll-05.jpg` … `-09.jpg`, `probes/hold3/sheet.jpg`)
- **Propósito:** clímax interactivo.
- **Copy:** h2 centrado abajo "Unleash Explosive Bursts / of Innovation"; `SCROLL TO CONTINUE`; columnas (visibles al mantener): izq. "In this digital age, the competition for audience attention has never been fiercer. Users are constantly in search of new forms of engagement."; der. "Amplify your next idea with a spectacular approach that will create a lasting impact on minds and leave your competitors in the dust."
- **Layout:** `align-items:flex-end; text-align:center`; columnas en `top-section-cont` con `padding-top:140px` (izq. en y 140, der. en y 355).
- **Medio:** ladera de roca negra `#111111`–`#1B1B1B` inclinada ≈ 30°, guepardo en carrera que se aleja y se achica; fragmentos marrón-rojizos (~`#7A5A50`) estallan a distintas profundidades (frames 06–08), terminan en colinas negras con el animal diminuto (09). Casi monocromo con acento naranja-cobre.
- **Interacción [confirmado por sondeo `hold3`]:** HOLD TO INTERACT centrado; al mantener la roca explota, la cámara se acerca al guepardo (`holdA-00/01`), el botón se contrae a un anillo ámbar de progreso (`holdA-03`) y los textos aparecen letra a letra a los **1 200 ms**; `TAP ANYWHERE TO CLOSE` aparece abajo (12 px, fade 1,8 s) en táctil; al soltar todo vuelve a la calma (`rel-00…03`). Pista `section4` + `section4_kick` (reacciona al progreso).

### 3.5 Transición oscura (`shots/desktop-scroll-10.jpg`, `mobile-scroll-11`)
- Fondo `#000203` con ~14 discos desenfocados de 60–450 px en azul marino/índigo (~`#070433`, `#220E49`, `#00061E`, degradado vertical interno), el mayor (≈ 450 px) a la derecha; sin texto salvo la etiqueta "Expect the Unexpected" junto al punto 5. Es el "túnel de respiro" entre roca y portal; progresa con `fourthProgress/fiveProgress`. Aquí se dispara el **magnet** (a 0,73) que arrastra el scroll hasta el final en 7 s `sine.inOut`. En móvil llega a casi negro con puntos.

### 3.6 Capítulo 5 / cierre — "Expect the Unexpected" (`shots/desktop-scroll-11.jpg` … `-28.jpg`, `mobile-scroll-12..14`)
- **Propósito:** cierre y único CTA.
- **Copy:** h3 "Expect the Unexpected" + `READ MORE ABOUT US` (→ `/about`).
- **Layout:** `section.end` fija (`bottom:80px`; 40 px ≤ 1024; 0 ≤ 480), `a.end-link` 481×117 con `padding:18px 20px; gap:4px`, centrado; h3 441×60 (y 721–781), microcopy 12 px/700 debajo. En ≤ 480 px ancho completo, `padding:18px 0 60px` y barra `linear-gradient(0deg, rgba(11,11,11,.7), transparent 95%)` para legibilidad.
- **Tipografía/color:** h3 40/60 px peso **500** `#FCFCFC` con `text-shadow rgba(12,12,12,.4) 0 0 4px` (el único titular con 500 y line-height 150 %). Escena: noche azul `#012440` → `#08121B` en el suelo, nieve/partículas; **portal circular** (anillo de piedra clara + doble aro dorado `#98902B`–`#F4D668`) de ≈ 550 px centrado en (737,370), aguja dorada arriba, escalera de franjas doradas y su **reflejo** en el agua, rocas azul-gris, pedestal dorado con una estatua del guepardo (≈ 100 px).
- **Medio animado:** la **pantalla del portal** es una rejilla de ~40 × 40 puntos/LEDs que reproduce `top/showreel_128.mp4` (128 px) cuadro a cuadro; cicla clips cada ~3 s (logo "U" en puntos blancos, figura morada, máscara blanca/roja, mapa B/N, paisaje con agua…); en color y en blanco y negro. Los frames 13–28 comparten `scrollY 10350`: el ciclo es temporal, no ligado a scroll.
- **Legibilidad:** el h3 blanco cae sobre franjas doradas del reflejo y pierde contraste (`desktop-scroll-11/12`); no se compensa en desktop (solo el degradado móvil).
- **Sonido:** pista `section5`; SFX `transition_scene_4_to_5`.

### 3.7 Estado: menú overlay abierto (`probes/menu/sheet.jpg`, `probes/menu-desktop/menu-0N.jpg`, `shots/mobile-menu-*.jpg`)
- Al abrir: cortina negra (la escena se funde a negro, `main.menu-open` apaga paginación/titulares en .3 s), `About` y `Contact` aparecen con **wipe por máscara** (ámbar `#F9B639` → crema) y el **logo 3D** (prismas con la textura de la cara del guepardo, `logo.glb` 15 KB) gira entre ellos; abajo `日本語 · Blog · Works` y © 2026 UTSUBO (8 px, opacity .4). Hover en About/Contact: letras ámbar (capa `mask-l1`). La píldora ⋯ se vuelve una barra "—" de 15×2 px.

### 3.8 Footer
**No aplica en la home:** no hay footer ni contacto en la pantalla final; el usuario debe abrir el menú. Las páginas internas sí lo tienen (§11).

---

## 4. Layout, grid y espaciado

- **Sin grid CSS** (`css-analysis.json → gridTemplates {}`); todo es flexbox sobre capas `position:fixed; inset:0` (`.fixed-full`) apiladas por z-index: canvas/`#app` 3, headlines 10 (`.sp-txt .sections-headlines`), header 3, nav del menú 2, secciones y `.htibtn` 1, paginación 10, loader 10 000, `.gyro-activate.show` 100 000.
- **Márgenes laterales:** header 40 px (20 ≤ 768); menú `padding 0 60px` (20 ≤ 768), lista máx. 1280 px; headlines 30 px (20 ≤ 767); capítulo 3 a la derecha con 50/120 px; paginación a 30 px del borde (10 ≤ 768); `top-section-cont` 1200 px máx. con 30/60 px; footer interno 50 px, máx. 1500; contenido legal 820 px con 24 px laterales; `/about` padding 0 50 y contenedor 1200.
- **Ritmo vertical:** header top 40, alto 50; headlines `padding-top:110px`, `padding-bottom:82px` (hero 148; 170 en ≤ 480); `SCROLL TO CONTINUE` a 45 px del borde (30 móvil); CTA final a 80 px del borde (40/0 en móvil); cada capítulo ≈ 1 viewport de interacción dentro de un documento de 12,5.
- **Gaps frecuentes** (`css-analysis.gaps`): 2, 3, 4, 10, 12, 15, 20, 26, 28, 30, 32, 40, 48, 54, 64 px.
- **Unidades:** px dominan; `vw` para titulares ≤ 767 px (7vw, 8vw, 7.4vw, 7.5vw, 8.54vw, 9vw, 10vw) y copy ≥ 1480 (1,08vw); `svh/vh` para alturas (`.hs-item{height:100svh}`, `.nav-logo-link{height:35vh}`). **Sin `rem`, sin `clamp()`** (`clampExamples: []`).
- **Breakpoints reales** (`mediaQueries`): 360, 374, 429, 479/480, 540, 560, 590, 600, 679/680, 767/768, 800, 812 (landscape), 840, 902 (landscape), 1024, 1069, 1080, 1110, 1169, 1279/1280, 1300, 1480; más `(pointer: fine)` (9 reglas: **todos los hovers viven ahí**).
- **Posición de titulares por capítulo:** 1 centrado inferior; 2 izquierda (85 px, 60 % de altura); 3 derecha; 4 centrado inferior; 5 centrado inferior. El texto siempre ocupa el cuadrante libre; el sujeto 3D nunca queda tapado (≥ 60 % de la pantalla es escena sin texto), excepto el h3 final sobre el agua.
- **Scrollbar** oculta (`::-webkit-scrollbar{width:0}`, `scrollbar-width:none`).

---

## 5. Tipografía

**Familias** (`css-analysis.fontFaces`, `network.json → fonts`) [confirmado]:

| Familia | Archivo | Peso declarado | Uso |
|---|---|---|---|
| **PP Mori** (Pangram Pangram, comercial) | `/fonts/PPMori-ExtraLight.woff2` | 100 | menú 96 px, `.mail` 96 px en contacto |
| | `/fonts/PPMori-Regular.woff2` | 400 | titulares, párrafos |
| | `/fonts/PPMori-Medium.woff2` (+ `.woff`) | 500 | h3 final, botón BEGIN, contador |
| | `/fonts/PPMori-SemiBold.woff2` | **700** (declarado así) | microcopy fuerte, palabras clave; `600` del header se resuelve al mismo archivo |
| **PP Eiko** | `/fonts/PPEiko-Medium.woff2` | 700 solicitado | solo `h1.company__title` en `/ja/company` (36 px); los kanji caen al fallback gothic JP. Uso latino no localizado |
| MSDF PP Mori Medium | `/fonts/ppmori-medium.msdf.ktx2` | 500 | textura para texto dentro del canvas WebGL (titulares en modo canvas) |

`font-display:swap`; 4 `preload` de PP Mori en `<head>`. Stack: `PPMori, Roboto, "Open Sans", Lato, -apple-system, …, "Hiragino Sans", Meiryo, "Hiragino Kaku Gothic ProN", sans-serif`; `-webkit-font-smoothing:antialiased`; `body line-height:1.5`; sin `letter-spacing` en displays (solo 0,5 px en la etiqueta de capítulo), sin `font-feature-settings`, `font-variation-settings` ni `text-wrap`.

**Escala tipográfica (desktop 1440 / móvil 412)** — fuente `hero.json → typo`, `mobile.json → analysis.typo`, `fluid-type.json`:

| Rol | Desktop | Móvil (412) | Line-height | Peso | Notas |
|---|---|---|---|---|---|
| Menú display (About / Contact, `.mail`) | 96 px (7,5 vw ≤ 1279; 48 px ≤ 768) | 48 px | 150 % (144 px) / 72 px | **100** | `.light-txt opacity .5` en reposo |
| h1 hero | 40 px | 32,96 px (8 vw) | 120 % (48 px) / 39,55 | 400 | `#FCFCFC` |
| h2 capítulos 2–4 | 40 px | 28,84 px (7 vw) | 120 % / 34,6 | 400 | idem |
| h3 CTA final | 40 px | 30,49 px (7,4 vw) | 150 % (60 px) / 45,7 | **500** | `text-shadow` |
| Bajada hero | 16 px | 16 px | 160 % (25,6) / 150 % (24) | 400 | max 400 px |
| Columnas secundarias | 16 px (1,08 vw ≥ 1480) | 16 px | 180 % (28,8) | 400 / **700** en `.strong` | `text-shadow` .6 |
| Header links (CONTACT, WORKS) | 12 px | 12 px | 150 % (18) | **600** | MAYÚSC. escritas |
| Lang links | 12 px | 12 px | 18 | 400 | |
| `SCROLL TO CONTINUE` `.small-txt` | 12 px | 12 px | 140 % (16,8) | 400 | `fadeInOut` |
| `HOLD TO INTERACT`, `READ MORE ABOUT US` | 12 px | 12 px | 12–16,8 | **700** | |
| Botón BEGIN EXPERIENCE | 12 px | — | 100 % | 500 | |
| Etiqueta de capítulo | 12 px | oculta ≤ 768 | 110 % (13,2) | 400 | tracking 0,5 px |
| Copyright | 8 px | 8 px | 8 | 400 | opacity .4 |
| Footer títulos (internas) | 10 px | — | 12 | 700 | uppercase, `#B3B3B3` |
| Footer links / sns | 12 px | — | 18 | 400 | uppercase |
| Tabla legal th / td | 16 px | — | 28,8 | 600 / 400 | |
| Título legal JA (PP Eiko) | 36 px | — | 43,2 | 700 | |
| About: `.aw-count` / `.aw-cat` | 32 / 16 px | — | 100 % | 400 / 700 | uppercase [solo CSS] |
| About: `.services-item`, `h6` | 15 px | — | 170 % | — | [solo CSS] |
| Contact: `.contact-or` / `.schedule-call` / `.copy-mail` | 13 / 14 / 11 px | — | — | — | `.copy-mail` tracking .04em [solo CSS] |

**Tipografía fluida:** no existe en desktop. h1/h2 miden 40 px a 768, 1024, 1440 y 1920 px (`fluid-type.json`). Los cambios son por `vw` solo ≤ 767 px (7 vw) y h1 8 vw ≤ 480 (JA/FR 7 vw; 6,5 vw FR ≤ 360). Equivalente reproducible: `font-size: clamp(28px, 7vw, 40px)` (7 vw = 40 px a 572 px de ancho). El menú pasa de 96 px a `7.5vw` (769–1279) y 48 px (≤ 768).

**Recursos tipográficos del sitio:** (1) contraste de peso extremo: 100 a 96 px vs 400–500 en titulares vs 600–700 en microcopy; (2) **todo texto interactivo se parte en letras** (`span.ha-itm` por carácter, clases `ht-N` con N = índice%12+1 generadas por JS; copia en `::after{content:var(--char)}`); (3) `text-shadow` suave (4 px, `rgba(12,12,12,.4–.6)`) en todo texto sobre 3D; (4) JA con la misma familia base + fallback Hiragino/Meiryo, bajada `.s1d-ja` 15 px/170 %.

**Alternativas gratuitas** [propuesta]: PP Mori (neo-grotesco geométrico, `g` de una planta, x-height amplia) → **Hanken Grotesk** (100–900 variable, la más cercana en peso ligero) o **Manrope** (200 para el display de 96 px) o DM Sans / Instrument Sans; PP Eiko → Fraunces 500 / DM Serif Display (o simplemente Hanken 700); fallback JP → **Noto Sans JP** (100–900).

---

## 6. Color, superficies y texturas

**Paleta medida** (`hero.json → vars/colors`, `all.css`, muestreo de píxeles en `shots/`):

| Token | HEX | Rol | Uso | Contraste sobre `#000203` |
|---|---|---|---|---|
| `--defaultColor` | `#FAF5F0` | Texto principal, iconos, logos, menú | 324 nodos de texto en la home; cuerpo del `body` | 19,2:1 |
| texto titulares | `#FCFCFC` | h1/h2/h3, letras `.ha-txtb` | 723 nodos | 20,3:1 |
| fondo base | `#000203` | `body`, `theme-color`, fondo del canvas negro | casi negro con tinte azul | — |
| `--hlColor` | `#F9B639` | Acento: hover de letras/links, `::selection` bg, trazo de onda en hover, capa `mask-l1` del menú, anillo de progreso `.pcf-locked` | muy escaso, solo estados | 11,7:1 |
| `::selection` | bg `#F9B639`, texto `#111111` | Selección | | 10,6:1 |
| píldora de menú / botón copy | `#04171F` (`rgb(4,23,31)`) | fondo de ⋯, de `.copy-mail` y de los puntos al hover | superficie azul-petróleo | `#FAF5F0` sobre ella 16,9:1 |
| disco de BEGIN | `#0C0E16` (fill del SVG; pixel ≈ `#0B0E15`) | puerta de entrada | | |
| trazo de progreso | `#FEEDDB` | `progress-circle-fill` (HOLD) | | |
| bordes glass | `rgba(252,252,252,.15)` / `.1` | anillo del HTI | | |
| halo de paginación | `rgba(215,88,15,.32)` + `rgba(244,214,104,.6)` | punto actual/hover (`.spgn-dot::before`, opacity .3) | | |
| internas bg | `#111111` | `/ja/company`, legales | pixel (17,17,17) | `#FAF5F0` sobre él 17,4:1 |
| internas secundario | `#B3B3B3` | títulos y copyright de footer | | 9,0:1 sobre `#111` |
| fondo de render | `#050D11` | `rendererSettings.background` (clear del 3D) | | |
| escena noche | `#011F39` → `#00152A` → `#0D1C31` (pixel) | cielo hero; portal `#012440` | | [pixel ±10] |
| escena ceniza | `#1B1B1B` / `#111111` / `#4E4E4E` | capítulos 3–4 | | |
| escena cálida | `#D99B6C` · `#662708` · `#7A5A50` | pelaje, brasas, fragmentos | acento de imagen | |
| aro dorado | `#98902B`–`#F4D668` | portal | | |
| bokeh de transición | `#070433`, `#220E49`, `#00061E` | discos 4→5 | | |

**Proporción:** UI ≈ 2 % del área; el color de marca real es el contraste **azul marino + ámbar del guepardo** (complementarios), que vive en la 3D, no en el CSS. `theme-color #000203`.

**Fondos por sección:** ninguna sección DOM tiene fondo propio; el fondo lo decide la escena 3D (noche azul → ceniza/negro con lava → negro con bokeh índigo → noche azul con portal). Internas: `#111111` plano.

**Gradientes y texturas:** (a) `.nav-btn .mask-l2` texto con `linear-gradient(to left top, #FAF5F0 50%, #FFF)` + `background-clip:text`; (b) `.htibtn_cont_bg` `radial-gradient(circle, rgba(10,10,10,.7), rgba(10,10,10,.08) 90%)`; (c) viñeta y halo de borde en el post-proceso (`IntroNode`); (d) grano de película `grain.ktx2` [probable]; (e) `mask-image: linear-gradient(90deg, #000 0%, #000 calc(var(--apg-2)*100%), transparent calc(var(--apg-1)*100%), transparent 100%)` en el menú; (f) degradado móvil bajo el CTA. **Blend:** `mix-blend-mode:difference` (video del loader) y `exclusion` (1 regla); sin `backdrop-filter` en home; las internas usan un **blur progresivo** (`div.progressive-blur` fijo 1440×200 con ≥ 4 capas `.blur-layer`).

**Contraste (calculado WCAG):** texto principal AAA; `.light-txt{opacity:.5}` en menú en reposo ≈ 5,0:1 (AA justo); copyright `8px/opacity .4` ≈ 3,5:1 (no cumple); texto blanco sobre escena 3D variable (mitigado con `text-shadow`); h3 final sobre franjas doradas sin garantía.

---

## 7. Imagen, iconografía, 3D y medios

- **Naturaleza del material visual:** 100 % render 3D en tiempo real; ninguna foto ni ilustración en el DOM (`imgFormats: {webp: 1}`, solo `loading-poster.webp` y `ll-circle-184.webp`).
- **Assets cargados (≈ 54 MB en la captura, URLs únicas de `network.json`):** KTX2 ≈ 28,6 MB (18 archivos: `concrete` 4,8, `paw_smoke` 4,7, `smoke_back_alpha` 4,3, `cheetah_normal` 3,2, `smoke_front_alpha` 3,1, `cheetah_albedo_v2` 2,3, `floor_normal` 1,1…), GLB ≈ 17,6 MB (`cheetah_minimal` **4,78 MB**, `temple_portal_draco` 2,9, `paw` 2,8, `paw_surface` 1,8, `moon_xs/md/xl` 1,4/1,4/0,7, `temple_draco` 1,2, `logo` 15 KB), EXR ≈ 3,9 MB (bakes de animación de roca), HDR 1,7 MB (`royal_esplanade_1k.hdr`, iluminación), audio opus ≈ 2,2 MB (26 archivos), fuentes woff2 ≈ 206 KB, `showreel_128.mp4` 178 KB, `impulse_response.mp3` 98 KB. Compresión: **KTX2/Basis, Draco, Meshopt**.
- **Dirección de arte del render:** PBR realista con pelo (shell fur), contraluz frío + relleno cálido, **profundidad de campo marcada** (bokeh circular, bigotes nítidos), reflejo de suelo mojado, humo volumétrico, post-proceso (viñeta, ajuste CDL de contraste 1,15, estelas). Estilo "campaña de documental / AAA", no low-poly.
- **Canvas:** siempre a pantalla completa, sin bordes ni radios; solo existen radios en UI (círculos 50 %, píldora 60 px).
- **Iconografía (SVG inline):** logomark = 2 prismas hexagonales 25×30 (`.lmr`/`.lml`, `fill #FAF5F0`, entran con `scaleY(0→1)` desde `transform-origin:center bottom`, 1,5 s / 2 s +.1 s `--mainEasing`, grupos `.lmrg/.lmlg` suben desde `translateY(30px)`); wordmark "UTSUBO" 78×14; **icono de sonido** = onda senoidal 73×9 en contenedor de 20 px con `overflow:hidden`, trazo `#FAF5F0` ~1,5 px que se desplaza (`animSound 3.5s linear infinite`, `translate3d(calc(-100% + 20px),0,0)`), en mute `.soundoff` línea quieta; hover `stroke:#F9B639` (`.4s`); puntos del menú: 3 círculos de 3 px (paso 6 px); barra de cierre 15×2 px radio 10; sin rellenos, trazo fino.
- **Logo 3D** (`logo.glb`): prismas con la textura de la cara del guepardo "partida"; gira en el menú.
- **Video:** `top/loading.mp4` (loop, muted, playsinline, 75×75, `mix-blend-mode:difference`) y `top/showreel_128.mp4` (128 px, loop muted playsinline; fuente de la pantalla LED; arranque diferido al primer click/touch si el autoplay falla).
- **Estrategia de carga:** preloader con % real; 4 `preload` de fuentes; SFX no críticos se cargan al `renderedReady`; texturas GPU-comprimidas; LODs de luna (xs/md/xl).

---

## 8. Sistema de movimiento

Arquitectura general [confirmado]: un solo `requestAnimationFrame` propio (`class Y` singleton) llama a `P.updateRoot` (GSAP, con `gsap.ticker.remove(updateRoot)` y `lagSmoothing(0)`) y a `lenis.raf`; Lenis emite `progress`, el sitio lo traduce a **uniforms por sección** (`oneProgress, twoProgress, threeProgress, fourthProgress, fiveProgress`, más `oneEnd`, `twoIntro`, `twoEnd`, `oneMagnet`, `endMagnet`) que consumen los nodos TSL del worker. El DOM solo conmuta clases (`show`, `hide`, `entered`, `current`, `interactive`, `interacting`, `menu-open`, `intro-completed`) y las transiciones son CSS. No hay IntersectionObserver ni ScrollTrigger en el código del sitio.

### 8.1 Preloader e intro (timeline)
Tiempos de captura con GPU lenta (±300 ms); en GPUs modernas todo hasta la puerta es más corto.

| t | Evento | Evidencia |
|---|---|---|
| 0,4–1,0 s | negro `#000203`; logo apenas perceptible (video `loading.mp4` con `opacity:.01`) | `desktop-intro-00400ms/01000ms` |
| ~1,0–1,8 s | `.loading-logo.show`: anillo 184 px `scale 0→1` en 2 s; `.ll-video.show` opacity 1 en 2 s; wordmark UTSUBO baja del header; contador `.loading-cnt.show` sube en 1 s | CSS `.ll-circle img`, `.loading-cnt.show` |
| 1,8 → 6,0 s | contador real `10% → 40% → 76% → 100%` (`loadProgress` → `innerHTML=round(progress)+"%"`); el anillo rota 12 s | `desktop-intro-01800…06000ms` |
| 6,0 → 8,5 s | 100 % sostenido mientras se compilan pipelines TSL (`compileObjectsAsync`) hasta `renderedReady` | `…08500ms` |
| ~11,5 s | `renderedReady` → `#loader.complete` (`#loading` opacity 0 en .6 s, `.loading-complete` opacity .3), logo escala 4 (1,2 s) y desaparece, botón `#start` visible (opacity 1 en 1 s, delay .3 s) y `BETTER WITH SPEAKERS ON` | `…11500ms` |
| click | `enter_button_click`, SFX `open_website`, `websiteStarted=true`, `startWebsite` al canvas, `#loader.close` (texto `.6s`, círculo `scale(2)` `.6/.8s`), header `.active`; `loader.hide` a +700 ms; música `section1` con fade; `showPagination()` | JS + CSS |
| +0,25 s | header visible; solo dos ojos ámbar en el canvas | `desktop-postgate-00250ms` |
| +0,7–1,3 s | los ojos se abren (pase aparte con material plano que sirve de máscara de entrada) | `…00700/01300ms` |
| +2,1 s | silueta del guepardo + partículas + titular fantasma | `…02100ms` |
| +2,2 s | `headline-section1.intro-completed` (el h1 entra: `.hs-item.show` opacity 0→1 en 1,5 s; `span.d1` con delay .1 s) | CSS/JS |
| +3,2 s | cara completa iluminada, bokeh | `…03200ms` |
| +4,8 s | bajada y `SCROLL TO CONTINUE` visibles (`.user-step.show`: 1 s, delay 1,2 s) | `…04800ms` |
| +7 s | estable | `…07000ms` |

Uniformes 3D: `introAnimProgress` 0→1 gobierna la intro; `preAnimShow` multiplica brillo/viñeta del post `IntroNode` (de negro a imagen). `?debug` en la URL desactiva el worker y muestra stats/GUI.

### 8.2 Scroll
- **Lenis** [confirmado, `19__astro_CommonScripts…js`]: `new Lenis({ syncTouch:true, smoothWheel:true, wheelMultiplier:.5, touchMultiplier:.8, syncTouchLerp:.02, lerp:.1, wrapper:document.body, virtualScroll:n=>store.virtualScroll=n.deltaY })`, sin `easing` ni `duration` propios. `html.lenis` presente. La rueda va a media velocidad (recorrido deliberadamente lento); en táctil, `syncTouchLerp .02` da una inercia muy pesada.
- **Scroll virtual:** `body{overflow:hidden}`; `#app{height:1250vh}` (JS: `Σ screenHeight × 100vh`); `.headline-sectionN{height: screenHeight×100vh}` inline; `window.scrollY` no se mueve y `body.scrollTop` queda en 0 (verificado por sondeo): el progreso es de Lenis (`wrapper: document.body`).
- **Autoscroll / magnet [confirmado]:** (1) `section1Magnet` y `section3` hacen autoscroll con GSAP ScrollTo; (2) `sectionEndMagnet`: al pasar de 0,73 hacia adelante, `gsap.to(window,{scrollTo:{y, autoKill:false}, duration:7, ease:"sine.inOut"})` hasta el final (5 s si el usuario regresa), bloqueando la entrada (`body[data-lenis-prevent]`, `overflow:hidden`, clase `autoscroll`, `keyboardScrollController.disable`) y disparando el SFX `transition_scene_4_to_5`; la duración se escala por la fracción de recorrido restante (`getDuration`). Los saltos de `scroll.json` (5320 → 5891 → … → 7523; 8365 → 10300) son avances automáticos.
- **Paginación como ancla:** click en un punto → `lenis.scrollTo(y,{duration, lock:true})` (`duration = min(3, |Δsecciones|)` s; 1→2 con un easing circular in-out propio; SFX `transition_scene_1_to_2`).
- **Teclado:** ↑/↓/PageUp/PageDown/Space.
- **Con el menú abierto:** el `body` lleva `data-lenis-prevent` y se congela.
- **Parallax por elemento DOM:** no (`data-scroll`/`data-speed` ausentes); el parallax lo hace la escena con el mouse (desktop) o giroscopio (móvil). Sin scroll horizontal, snap ni pin (`scrollSnap none`, `pinSpacers 0`).
- **Indicadores:** `SCROLL TO CONTINUE` (`fadeInOut 6s ease-in-out infinite`); paginación; en las secciones 2/4 el indicador cambia a HOLD/TAP TO INTERACT.

### 8.3 Reveals y animaciones de entrada
Todo es **clases conmutadas por el progreso + transiciones CSS** (sin GSAP salvo el menú).

| Elemento | Técnica | De → a | Duración / delay / easing | Disparador |
|---|---|---|---|---|
| Titulares `.hs-item` (modo DOM `.sp-txt`) | `opacity` del contenedor + `span` con `translateZ(0)`; `span.d1{transition-delay:.1s}` | 0 → 1 | entrada 1,5 s (`.show`), salida .5 s; con `.sections-headlines` `opacity 1.5s --mainEasing .4s` | `headlineFrom ≤ progress ≤ headlineTo` |
| Titular hero | `.intro-completed` | 0 → 1 | idem | +2,2 s tras el click |
| `.user-step` ("SCROLL TO CONTINUE") | opacity | 0 → 1 | `.4s ease-in-out`; `.show` 1 s, delay 1,2 s | al entrar en cada sección |
| Columnas secundarias `.section-txt` | cada letra `.ha-txtb` entra con `translate3d(100%,0,0) skew(-10deg)` → `0`; los `p` con `translate3d(0,30px,0) skew(4deg)` → 0 | | letra: `transition-duration 1.2s` + delay por `ht-N` (+15 ms/letra); `p`: 2,5 s (der. con delay .2 s); salida: .1 s con delay .5 s | `.top-section-cont.show`, a 500 ms (section2) o 1 200 ms (section4) tras empezar el hold |
| Botón HTI | `.htibtn-main scale .7→1`, `bg opacity 0→1 + scale .6→1`, `pulsar opacity` | | `.5s .2s`; bg `.4s/.6s .1s`; pulsar `.5s`; pulso `animInteraction 4s linear infinite` (scale 0→.7→1, opacity 0→.7→0 a 0/20/30 %) | `show` al entrar en `interactionArea` |
| Texto HTI | letter roll de entrada | | 1,4 s, delays +15 ms/letra (4 ms/letra en la salida/oculto) | `.show:not(.hide)` |
| Anillo de progreso | `stroke-dashoffset` (circunferencia 2π·58 = 364,425) | 364,425 → 0 | `.15s linear` (hold) / `.3s linear` (locked, llena en 4 s) | hold |
| Paginación | `.spgn-li opacity 0→1, scale 0→1`; `transition-duration 3s, 1.3s`; delays .05 s × n | | `section-pag opacity 1.5s .4s --mainEasing` | `section-pag.show` |
| Etiqueta de capítulo `.chapter-pag` | `opacity 0→1`, `translateX(15px→0)` | | entrada 4 s/3 s `--mainEasing`; hover 2,5 s/2 s; se oculta a los 2,3 s (`showLabelChapter`) | `.entered` / hover |
| Logomark | `scaleY(0→1)` | | 1,5–2 s `--mainEasing` | `header.active` |
| Menú (items) | máscara (ver §8.4) | | | click en `.menu-btn` |
| `/about` (CSS) | `.about-txt-line` `translate3d(0,20px,0)`, opacity 0 → 1 | | `opacity .8s, transform 1s`, delays +.1 s por línea; `.services .small-title` `translateY(100%)`; `si-N` +.08 s | `.show` [solo CSS] |
| Contadores / clip-path / imágenes con máscara | **no hay** (`clipPaths []`) | | | |

Clases observadas en el scroll (`motion.json → capScroll`): `+show` ×10, `+entered` ×8, `+current` ×4, `+interactive` ×2, `+vhidden`, `+hide`; estilos inline mutados: solo `div.htibtn transform` (seguimiento del mouse) y las alturas calculadas.

### 8.4 Hovers y micro-interacciones
Todos bajo `@media (pointer:fine)`; en desktop además disparan SFX.

**Técnica estrella: letter roll** [confirmado en `all.css` y `motion.json → hovers`]. El texto se genera por JS: cada carácter → `<span class="ha-itm"><span class="ha-txt ha-txto ht-N">c</span><span class="ha-txtb ha-txto ht-N" aria-hidden style="--char:'c'"></span></span>` con N = `(índice % 12) + 1` en UI (secuencial en párrafos). `.ha-itm{position:relative;overflow:hidden}`; `.ha-txtb{position:absolute;color:#F9B639;z-index:-1;transform:translate3d(100%,0,0)}`, `::after{content:var(--char)}`. En hover (`.simple-hover:hover`): `.ha-txt → translate3d(-100%,0,0)` y `.ha-txtb → translateZ(0)`. `.ha-txto{transition:transform .5s}`; `transition-delay: 15 ms × N` (ht-1 15 ms, ht-2 .03 s, … ht-12 .18 s; continúa hasta ht-25+ en párrafos); `transition-timing-function:--mainEasing` solo en ht-1, 4, 7, 10, 13, 16… (cada 3.ª), `ease` en el resto; la copia ámbar parte de `translate3d(-100%)` con `skew(10deg)` (ht-1,4,7,10,…) o `skew(−10deg)` (ht-5,9,13,17,21…) o de +100 % sin skew según la letra. Medido en CONTACT: cada letra se desplaza su propio ancho (−9,27 / −9,38 / −8,92 / −7,75 px) y la copia ámbar pasa de `matrix(1,0,.176,1,±9.3,0)` (skew = tan 10°) a identidad. Link contenedor: `transition: opacity .5s --mainEasing` (`.header-btn.active{opacity:.7;pointer-events:none}`).

| Elemento | Reposo → hover | Duración / easing | Técnica |
|---|---|---|---|
| `CONTACT`, `WORKS`, `日本語/Blog/Works`, `READ MORE ABOUT US`, `BEGIN EXPERIENCE`, `ENGLISH` | crema `#FAF5F0` → ámbar por letra | .5 s, +15 ms/letra, mixto mainEasing/ease | letter roll |
| Botón de sonido | onda crema → ámbar; el SVG se desplaza (`translateX −39 → −6 px`) | `stroke .4s --mainEasing` | cambio de trazo |
| Píldora ⋯ (`.menu-btn`) | `#04171F` → relleno crema entra con `scale(0) skew(25deg)` → `scale(1) skew(0)`; los puntos pasan a `#04171F` entrando desde `translateX(-50px)` con delays .3 / .2 / .1 s | base `.5s`, hover `.8s` `--mainEasing`; dots `.3s` (1.º `.5s`) | pseudo-elementos (`desktop-hover-4-a/b`) |
| Menú abierto: ⋯ | puntos escalan a 0 y aparece barra 15×2 px (`scaleX 0→1`, .3 s; la `.hover` 0,6 s en `#04171F`) | | |
| About / Contact (96 px) | crema (opacity .5 en reposo) → **ámbar** por la capa `mask-l1` | máscara GSAP | `probes/menu/navhover-03` |
| Paginación | punto → etiqueta (opacity 0→1, `translateX 15px→0`) + halo ámbar | `opacity .4s`; label 2,5 s / 2 s | |
| `.tab-nav-btn` (about/contact) | opacity .5 → 1 | .3 s | fade |
| `.copy-mail` (contact) | pastilla `#04171F` + relleno crema con skew 25° (igual que el menú); texto → `#04171F` con delay .15 s | .5/.8 s | |
| Links del footer interno | color | .3 s | |
| Mails | click copia al portapapeles (`data-copy-email`), texto cambia a `data-copied-label` 2,5 s (`is-copied`) y dispara `email_copy` | 2500 ms | feedback textual |
| Cabeza del guepardo | micro-parallax con el puntero; `mousedown` → "anger" (350 ms, cooldown 150 ms) | | escena |
| Partículas | repulsión/giro al puntero (§8.7) | | compute TSL |

No existen: botón magnético, imagen flotante en listas, subrayados animados.

### 8.5 Cursor
- **No hay cursor custom** (`cursorRules []`, `cursorEls []`); `cursor:auto`, `pointer` sobre links y **`body.interactive{cursor:pointer}`** dentro de las secciones interactivas.
- El único elemento que sigue al mouse es el **indicador HOLD TO INTERACT** (`div.htibtn`, caja 150×150, `position:fixed; left:0; top:0`): se mueve con `translate3d(x,y,0)` actualizado por JS en `mousemove` con throttle de 500 ms que baja a **30 ms** (`updateThrottleLimit(30)`) cuando la interacción está activa; `transition: transform .5s cubic-bezier(.19,1,.22,1)` suaviza el seguimiento; arranca centrado en pantalla (`centerOnScreen`, (720,435)). `pointer-events:none`; el mousedown se escucha en el body (ignorado sobre `.right-header`, logos y `.section-pag`).
- **Anatomía:** `.htibtn-main` (padding 15, `scale .7 → 1`) con `::after` anillo exterior 150 px (`1px rgba(252,252,252,.1)`); `.htibtn_cont` 120×120 (desktop; 140×140 en móvil) con `.htibtn_cont_bg` (radial-gradient + borde `rgba(252,252,252,.15)`) y `.htibtn_cont_pulsar`; texto 12 px/700 "HOLD / TO INTERACT" con letter roll; `svg.progress-circle` (r = 58) con `.progress-circle-fill` (`stroke #FEEDDB`) y `.pcf-locked` (`stroke #F9B639`).
- **Estados:** `vhidden` → `show` (escala .7→1) → `interacting` (el anillo se contrae `scale(.7)` y se muestra el progreso; el texto desaparece) → `hide` (.8) → `disable`. `.mobile`: fijo abajo-centro (`left:50%; bottom:0; transform:translate(-50%,20%)`), 140×140, sin círculo de progreso.
- **Lógica del hold [confirmado en JS]:** mousedown → tras **150 ms** (`holdThreshold`) se dispara `isInteracting` y arranca el **bloqueo extendido de 4 s** (`extendedDuration`): aunque se suelte antes, la interacción sigue hasta cumplir los 4 s (el anillo `locked` se llena en 4 s); `holdProgress 250 ms` llena el anillo corto. Si el hold dura **> 1,1 s** la sección se marca completada (`localStorage["section-interaction-<id>"]=true`, evento `interactionCompleted`) y a partir de ahí cada mousedown dispara la interacción al instante. Efectos: `slowMo` y `zoomInteraction` en la escena; `main.interacting` oculta los titulares. En táctil: el tap abre la interacción y `.htibtn-close` (pantalla completa, aparece a 1,5 s) la cierra.
- **Blend modes:** ninguno aplicado al HTI.

### 8.6 Transiciones de página
- **Taxi.js** [confirmado]: `new Taxi.Core({renderers:{top, about, contact}, transitions:{default: Zt}})`; canvas, header y audio persisten (fuera de `[data-taxi]`).
- `Zt.onLeave`: añade `hide` a `.top-container`, `.contact`, `.about`, `.sections-headlines`; si el menú estaba cerrado y la web ya arrancó añade `main.menu-open` (**la cortina negra del menú actúa de transición**) y manda `pageTransition:true` + `menuOpen:true` a la escena; espera **1 000 ms** (con cortina) o **600 ms** (sin ella) y, si el destino es About/Contact, una promesa extra (`Fe()` = escena lista).
- `onEnter`: quita `menu-open`, `menuOpen:false`, `pageTransition:false`, `done()`, y a los 10 ms retira `hide` y relanza headlines/scroll. Estilos: `main.hide{opacity:0}`, `.contact,.about{transition:opacity 1.2s .3s}`, `.hide` 0,5 s.
- Evidencia visual **parcial**: `sheet-transition.jpg` (click en `会社概要`) no navegó (spa:false, URL sin cambio): solo muestra el hero estático. El sondeo `probes/about/sheet.jpg` muestra, tras clicar About con el menú abierto, un fundido de negro a un degradado azul oscuro con viñeta (escena de la página About sin el guepardo) y sin contenido DOM ni cambio de URL en 6 s: inconcluso [no verificado].
- No usa View Transitions API (`viewTransitions 0`). Las páginas internas planas no heredan el 3D ni el audio por escena (`handleInSubpage` baja la música con low-pass).

### 8.7 WebGL, 3D y shaders
**Arquitectura:** three.js **r186** con **TSL** (nodos) y `WebGPURenderer` (`new Renderer({canvas, antialias:true, alpha:true, powerPreference:"high-performance", forceWebGL:!isWebGPU})`), renderizado en un **Web Worker** vía `canvas.transferControlToOffscreen()` + **Comlink**; si no hay OffscreenCanvas se importa el renderer en el hilo principal. En la captura el backend fue WebGL2 (`hero.json → webgl`: `antialias:false, alpha:false, powerPreference:high-performance`). Por eso `shaders-runtime.glsl` está vacío: el GLSL/WGSL se genera de nodos TSL dentro del worker. **No hay GLSL propio capturable**; lo documentado sale del grafo de nodos del bundle (`27__astro_offscreen-…js`). Librería interna "three-blocks" (cache de shaders) [probable].

**DPR adaptativo** (`detect-gpu` + vendor): `dpr = tier===3 ? 1.4 : (WebGPU ? 1.2 : 1.1)`; `lowSpeedVendor → 1`; móvil DPR 1. `collectFps` cada 15 frames (ventana 5) para degradar. Contexto WebGL de sondeo con `alpha:false, antialias:false, depth:false, stencil:false`.

**Escena (objetos con nombre en el bundle):**

| Objeto | Qué es | Detalle |
|---|---|---|
| `Cheetah` | guepardo skinned `cheetah_minimal.glb` (4,78 MB) | pelo **shell fur** (valores iniciales `shellCount 1`, `hairBodydensity 506`, `factorNormal .0041`, `furDistance 13e-5`) + texturas `cheetah_albedo_v2`, `cheetah_normal`, `cheetah_rough`, `cheetah_fin_alpha`, `fur_length`, `fur_leg_length`, `furnormal`, `fractal`; líneas de pelo `Cheetah_leg_line_fur` |
| `Cheetah_Paw` (pata) | `paw.glb` con 6 conchas (`shellCount 6`, `hairdensity 206`, `factorNormal .05`, `furDistance 23e-5`) | la pata que golpea el suelo |
| `Insects` | **2 400 partículas** GPU-compute (3 StorageBuffer: pos, pos inicial, vel), volumen `[5,5,10]`, sprites `.06`, mezcla `#FFFFFF` ↔ `#4EB0DC`, deriva por ruido ×15,5, amortiguación `0.97^(dt·120)`, reaparece al salir de `z<−5`; **repulsión/giro del puntero** (`pointerSize .1`, fuerza 1,2 rotacional + .3 de empuje, velocidad máx .02) y repulsor fijo en `(0,.26,.45)` | las "estrellas/luciérnagas" del hero y del portal |
| `Insects_Waves` | 1 000 partículas en 6 vórtices | |
| Suelo/luna/roca | `moon_xs/md/xl.glb` (LOD), `moonscape_albedo`, `surface_albedo`, `floor_*`, `waternormals`, `concrete`, env `royal_esplanade_1k.hdr` | |
| **Rocas que explotan** | `paw_surface*.glb`, `paw_rock_opti/small`, `paw_shockwave` + **vertex animation textures** en EXR (`surface_*_bake_120.exr`, `paw_surface_xl_bake_60.exr`, `surface_anim_{big,small}_bake.exr`) leídas en el vertex shader; humo `paw_smoke`, `smoke_front/back_alpha` (billboards alfa) | capítulos 3–4 |
| Portal / templo | `temple_draco.glb`, `temple_portal_draco.glb` + **pantalla de píxeles** | capítulo 5 |
| Luces / sombras | `Utsubo_Lights`, `shadowMap.enabled=true` | |
| Texto | MSDF `ppmori-medium.msdf.ktx2` + `MSDFTextFallbackAtlas`; `feedLocalizationToCanvas` entrega los `.headline` (innerHTML) al worker | titulares en modo canvas |

**Titulares DOM vs canvas:** el código usa los titulares DOM (`.hs-item`, `body.sp-txt`) cuando `isMobile || Firefox || lowSpeedVendor`; en caso contrario los dibuja en el canvas (MSDF). En la captura `body` traía `class="sp-txt"` (`hero.json → base.body.classes`), es decir, **la captura renderizó los titulares en DOM** (la GPU Intel HD 620 se clasifica como lenta). Todo el CSS de titulares está bajo `.sp-txt`; en GPUs rápidas el aspecto debería ser equivalente pero renderizado en WebGL [probable].

**Pantalla de píxeles del portal:** `<video src="/top/showreel_128.mp4">` (loop, muted, playsinline) → `createImageBitmap(video)` → worker `processVideo.worker` (`OffscreenCanvas.drawImage` + `getImageData`) → `postMessage(ImageData,[buffer])` → `DataTexture` en el worker de render → rejilla de puntos instanciados cuya escala/relieve depende de la luminancia, colores cuantizados. Alternativa con `MediaStreamTrackProcessor`.

**Post-proceso (`RenderPipeline` nativo de three, no la lib pmndrs):** escena → `IntroNode` (fluido + viñeta + halo de borde + `preAnimShow` + atenuación entre escenas + **wipe diagonal** `1−(uv.x+uv.y)` por progreso) → `AfterImage` condicionado (`oneEndProgress>.35 && twoProgress<1`, damp **.84**) → mezcla por `slowMoLerp` → `ColorAdjustement` CDL (`contrastAmount 1.15, contrastPivot 0, hue 0, saturation 1, vibrance 0`) → `outputPass`. DOF configurado (`focus 1, aperture .025, maxblur .0125`) sin confirmar que esté activo. Fondo de render `#050D11`.

**Fluido interactivo (`tFluid`)** [confirmado]: `Lf(undefined, 64, 256, 3, .97, .98, .8, 20, .25, .1)` = `simRes 64, dyeRes 256, iterations 3, densityDissipation .97, velocityDissipation .98, pressureDissipation .8, curlStrength 20, pressureFactor .25, radius .1`, `pointerScale 45`; cada `pointerMove` empuja un splat `{x,y,dx,dy}`; su canal rg desplaza UV (×0,001–0,01), suma brillo y distorsión en `IntroNode`. **Desactivado en móvil y GPUs lentas** (`!isMobileOrTablet && !lowSpeedVendor`; por eso no se ve en la captura).

**Interacción mouse/scroll → escena:** uniforms `normalizedPointer`, `pointerDelta`, `aspectRatio`, `sections.*Progress`; giroscopio: `deviceOrientationUpdate` con `normalizedRotation.x = clamp(−(beta−90)/30,−1,1)`, `.y = clamp(−gamma/30,−1,1)`; cámara con keyframes por escena (`position4Interaction [.84,.84,7.14]`, `position5 [0,3,20.5]`, etc.).

### 8.8 Tokens de easing y duración
| Token | Valor | Dónde |
|---|---|---|
| `--mainEasing` | `cubic-bezier(.25, 1, .5, 1)` (ease-out-quart) | token global; letter roll (cada 3.ª letra), menú, paginación, loader, header, opacidades de overlay |
| ease-out-expo | `cubic-bezier(.19, 1, .22, 1)` | seguimiento del `.htibtn` (`transform .5s`) |
| rotación del anillo | `cubic-bezier(.8, .31, .235, .78)` | `rotate 12s infinite` del loader |
| `ease-in-out` (6) | | `fadeInOut 6s`, `.user-step .4s`, `.end .6s`, `main` |
| `linear` (5) | | `animSound 3.5s`, `animInteraction 4s`, anillos de progreso (.15/.3 s) |
| `ease` (2) | | `.htibtn-close`, letter roll por defecto |
| GSAP `power2.out` | | wipe del menú (único `ease:` de GSAP en el código del sitio) |
| GSAP `sine.inOut` | | magnet final (7 s) |
| circular in-out propio | `g<.5 ? (1−√(1−(2g)²))/2 : (√(1−(−2g+2)²)+1)/2` | paginación 1→2 |
| `js-analysis.eases` (`power3.out`, `power2.inOut`, `none`) | ruido del bundle de GSAP/three | **descartado** |

| Duración | Uso |
|---|---|
| 15 ms/letra | stagger del letter roll (4 ms/letra en HTI oculto; 50 ms por punto de paginación; .15 s por ítem del menú) |
| .3 – .5 s | hovers, color, opacidad, `.tab-nav-btn`, `stroke` |
| .6 – 1 s | overlays, `#start`, píldora (.8 s hover), `.about-txt-line` |
| 1,2 – 1,5 s | reveal de titulares (1,5 s), logotext (1,2 s), columnas (1,2 s), logomark |
| 2 – 4 s | paginación y ornamentos (3–4 s la primera vez), `.hide/.show` de HTI texto 1,4 s, `p` de columnas 2,5 s |
| 7 s / 5 s | magnet adelante / atrás |
| 1 000 / 600 ms | cortina Taxi con/sin menú |
| 150 ms / 250 ms / 4 s / 1,1 s | umbral de hold / anillo / bloqueo extendido / hold "completado" |
| 1 500 ms | crossfade de música |
Frecuencias CSS (`durations`): `.6s` ×16, `.5s` ×12, `.4s` ×10, `1s` ×9, `.3s` ×9, `1.2s` ×6, `2s` ×5, `1.5s` ×5, `1.8s` ×4, `.8s` ×4.

### 8.9 Sonido
Sí; es parte central ("BETTER WITH SPEAKERS ON"). [confirmado en `19__astro_CommonScripts…js`]
- **Motor:** Howler 2.2.4 + Web Audio directa (`Howler.ctx`); formatos opus con mp3 de respaldo; base `https://cdn.utsubo.io/v2/audio/{sfx,music,transitions}/`; 26 `.opus` ≈ 2,2 MB. Volumen máximo de música `0.8` (`Te`).
- **Música por escena:** `section1` (autoplay, preload), `section2`, `section3`, `section4`, `section4_kick` (reacciona a `SCENE_4_PROGRESS`), `section5`. Al cambiar de sección: `musicManager.switchTrack(section, 1500)` (crossfade 1,5 s; por defecto 500 ms). Solo se enciende tras `websiteStarted`.
- **Transiciones:** `transition_scene_1_to_2`, `2_to_3`, `3_to_4`, `4_to_5` (las tres últimas solo desktop). **Interacción:** `interaction_scene_2_in/out/loop`, `interaction_scene_4_in/out/loop`.
- **UI SFX:** `open_website`, `menuIn/menuOut` (`ui_menu_click_in/out`, con reverb), `aboutHover`, `contactHover`, `simpleHover/simpleOut` (`ui_language_in/out`), `menuBtnHover/Out` (`ui_option_hover_in/out`, reverb), `logoLoop` (`sfx_logo_loop`, bucle con **low-pass inicial 100 Hz** que se abre al abrir el menú). Los marcados `desktop:true` no suenan en móvil.
- **Reverb:** convolución con `impulse_response.mp3` (98 KB): `mix .25` (wet .25 / dry .75), `decay 2`, `predelay 15` ms, aplicada al grupo SFX con `reverb:true`.
- **Control:** botón `.sound-button` (onda animada), `aria-label "Mute Sound"/"Unmute Sound"`, estado en `localStorage.isMuted`, evento a `dataLayer`; el audio se desbloquea con el click de `#start` (`Howler.ctx.state==="suspended"` → `once("unlock")`). En móvil sin puerta, el desbloqueo ocurre al primer gesto del usuario (tap) [probable].

---

## 9. Componentes (inventario y especificaciones)

Todos medidos en `hero.json`, `interactive.json`, `css-analysis.json`, `all.css` y `outline-hero.txt`.

1. **Header fijo (`header#head`)** — `position:fixed; top:40px; left/right:40px` (20 px ≤ 768), alto 50, `z-index:3`, `pointer-events:none` (los hijos `pointer-events:all` con `.active`). Izq. `a.logomark-header` 45×50 (padding 10, svg 25×30, opacity 0 → 1 en .3 s al activarse). Centro: `a.logotext-header` 98×50, `left:50%`, entra desde `translate3d(-50%,-80px,0)` a `(-50%,0)` con `transform 1.2s --mainEasing`; con `header.active` se oculta ≤ 600 px (`opacity 0 .6s`). Der.: `.right-header` (180×50): sonido + CONTACT + menú. Estados: `.show`, `.active`, `.hide` (opacity 0 .6 s), `.page-transition` (desactiva clicks).
2. **Link de header (`.header-btn.simple-hover`)** — 12 px/600 `#FAF5F0`, alto 50, `padding:8px`, `overflow:hidden`; hover letter roll (§8.4); `.active{opacity:.7;pointer-events:none}`; foco con `:focus-visible` mismo efecto.
3. **Botón de sonido (`.sound-button`)** — 40×50 (padding 10), `.sb-cnt` 20 px `overflow:hidden` con onda 73×9; `animSound 3.5s linear infinite`; `.off` muestra línea fija (`.soundoff`) y detiene la animación; hover `stroke:#F9B639` `.4s`.
4. **Botón de menú (`.menu-btn` > `.menu-btn-cnt`)** — píldora 43×29 (`padding:13px 14px`, `border-radius:60px`, `#04171F`, `overflow:hidden`), 3 puntos de 3 px `#FAF5F0`. Hover: relleno crema `scale(0) skew(25deg)` → `scale(1) skew(0)` (.8 s), puntos `#04171F` desde `translateX(-50px)` (delays .3/.2/.1 s). Activo: puntos `scale(0)`, barra 15×2 px `scaleX(0→1)` `.3s`; `aria-label "Menu"/"Close Menu"`, `aria-expanded`, `aria-controls`, `aria-haspopup`.
5. **Menú overlay (`nav.fixed-full`)** — `display:flex` centrado, `padding:0 60px`, `z-index:2`, `pointer-events:none` hasta mostrarse; `ul.nav-cnt` (máx. 1280, `space-between`): `a#nav-about.nav-btn` (96 px/100, `padding:22px 12px`, `.light-txt{opacity:.5}`), `a.nav-logo-link` (altura `35vh`, `aspect-ratio 1/1.1`; 280 px ≤ 1279; 180 px ≤ 768) y `a#nav-contact`. Texto con **dos capas máscara** `.mask-l1` (`#F9B639`) y `.mask-l2` (gradiente crema recortado al texto) con contenido por `::after{content:var(--txt)}`. Debajo `.lang-links` (bottom 17 px; 27 ≤ 768; 0 en landscape) con `日本語 · Blog · Works` (12 px, `padding 30px 18px`, letter roll) y `.copyrights` 8 px `opacity .4` (bottom 23/28 px). Móvil: lista en columna (`gap:10px`, 48 px). Mientras abre: `main.menu-open` desvanece `.section1`, `.end`, paginación y headlines (`opacity 0`, .3 s). `data-lenis-prevent` en el body.
6. **Botón BEGIN EXPERIENCE (`#start`)** — 140×140, `padding:30px`, SVG con sombra interior (`#0C0E16`), texto 12 px/500 `#FCFCFC` centrado en 2 líneas, `opacity:0; visibility:hidden` hasta `#loader.complete`. Hover (`pointer:fine`): svg `scale(1.25)` en 1 s `--mainEasing`.
7. **HTI "HOLD / TAP TO INTERACT" (`.htibtn`)** — ver §8.5. Contenedor 150×150, disco 120×120 (140 móvil), texto 12 px/700, anillo de progreso r=58, pulso 4 s. Estados `vhidden/show/hide/interacting/disable/mobile`.
8. **Indicador de scroll (`.small-txt.fadeinout`, `.user-step`)** — 12 px centrado a 45 px del borde (30 móvil), parpadeo 6 s `ease-in-out`.
9. **Paginación de capítulos (`ul.section-pag`)** — fija `right:30px; top:50%; translateY(-50%)`, `z-index:10`, 5 `li` de 44×44 (`a.spgn-link{padding:20px}`), punto 4×4 `#FCFCFC` radio 50 %; opacidad `.15` inactivo / `.6` alcanzado (clicable) / `1` actual (`pointer-events:none`); halo `box-shadow: 0 0 4px 4px rgba(215,88,15,.32), 0 0 6px 6px rgba(244,214,104,.6)` en `::before` (opacity .3, `scale 0→1`, .4 s) para actual/hover; etiqueta `.chapter-pag` a `right:40px` (12 px, tracking .5 px, alineada a la derecha, `translateX(15px→0)`). `aria-label="SCROLL TO sectionN"` (poco descriptivo). Oculta etiquetas ≤ 768 y `right:10px`.
10. **CTA final (`a.end-link.simple-hover`)** — h3 40/60 px peso 500 + `READ MORE ABOUT US` 12 px/700; sin borde ni fondo; roll por letra; `text-shadow .4`; único "botón primario" y es solo texto.
11. **Cierre de interacción (`button.htibtn-close`)** — pantalla completa, `align-items:flex-end`, texto `TAP ANYWHERE TO CLOSE` 12 px a 30 px del borde, `opacity 0→1` en 1,8 s; solo táctil.
12. **Loader** — §3.0/§8.1.
13. **Titulares (`.hs-item` > `h1/h2.headline`)** — contenedor absoluto de `100svh` con padding `110 30 82`; `h1/h2{font-size:40px; line-height:120%; color:#FCFCFC; width:100%}`; salto manual con `br.w-679` / `br.minw-680` / `br.sp` / `br.pc` por breakpoint.
14. **Columnas secundarias (`.top-section-cont`)** — §3.2; letras con `.ha-word`/`.ha-txtb`.
15. **Selección:** `::selection{background:var(--hlColor); color:#111}`; `user-select:none` en body, canvas y `.htibtn`.
16. **Gyro overlay (`.gyro-activate.show`)** — capa invisible de pantalla completa (`z-index:100000`, `opacity:0`) para capturar el gesto que pide permiso de `DeviceOrientation` en iOS (`localStorage.gyroscopePermissionDenied` recuerda el rechazo).
17. **Páginas internas** — footer, tabla, blur progresivo, tabs, `.copy-mail`, `.aw-*`, `.services-card` (§11).
18. **No hay:** tarjetas, listas de proyectos, sliders, marquees, contadores animados, formularios, banner de cookies visible (no apareció en ninguna captura; el HTML solo contiene scripts de GTM/consent).

---

## 10. Responsive y móvil

- **Detección:** por UA + touch (`z()`: iOS, Android, "Mobi", Safari táctil), **no solo por ancho**; la puerta se omite con `innerWidth < 767`. Viewport medido 412×839.
- **Header:** `top/left/right:20px`; el wordmark central se oculta ≤ 600 px; **CONTACT desaparece** ≤ 767 (`#contact-nav{display:none}`); queda logomark + onda + píldora ⋯ (áreas táctiles de 50 px).
- **Titulares:** h1 `8vw` = 32,96 px, h2 `7vw` = 28,84 px, h3 `7.4vw` = 30,49 px; bajada 16/24 px en 3 líneas con saltos `.tsdbr`, `padding-bottom:170px`. Capítulos 2 y 4: pasan **arriba, centrados** (`align-items:flex-start; padding-top:100px`); capítulo 3 sigue a la derecha con padding `120 30 82` y se rompe en 4 líneas (`br.minw-680`); hero y CTA abajo.
- **Interacción:** HOLD → **TAP TO INTERACT** (`.tap-tr` vs `.hold-tr`): disco de 140 px fijo abajo-centro (`mobile-scroll-02/03/08/10`); `TAP ANYWHERE TO CLOSE`; `SCROLL TO CONTINUE` a 30 px; paginación a 10 px del borde sin etiquetas; `.user-step.mobile{display:none}`.
- **CTA final:** ancho completo, `padding:18px 0 60px`, degradado `rgba(11,11,11,.7)` inferior; `.end{bottom:0}` ≤ 480 (`mobile-scroll-13`).
- **Menú móvil:** negro completo; columna centrada `About` (48 px/100, y≈258) · logo 3D (180 px) · `Contact` (y≈575) · `日本語 · Blog · Works` (y≈771) · © 8 px (y≈806) (`shots/mobile-menu-1150ms.jpg`).
- **Landscape corto** (`orientation:landscape; max-width:812px`): menú en fila, header `top:10px`, `lang-links bottom:0`, `top-section-cont` en fila ≤ 902 px.
- **Motor en móvil:** DPR 1, **sin fluido**, titulares DOM, sin SFX de hover ni transiciones 2→3/3→4/4→5 (`desktop:true`), `touch-action:manipulation` en body; gestos verticales = rueda (Lenis `syncTouch`); **giroscopio** como parallax (`DeviceOrientationEvent`, `requestPermission` en iOS).
- **Hovers:** todos tras `(pointer:fine)`; en táctil no existen.
- **Intro móvil:** loader con % (`mobile-intro-03000ms` 39 %, `06000ms` 100 %) y a los 9 s ya se ven los ojos (`mobile-intro-09000ms`): arranque automático sin puerta. La captura móvil no pudo clicar `#start` (error `gate-mobile` en `errors.json`) precisamente porque no existe.
- **Capturas móviles:** `mobile-scroll-04..06` muestran el h2 del capítulo 3 sobre la pata y la roca; `mobile-scroll-11` es la transición negra; `mobile-scroll-12` el portal con pantalla aún vacía; `13/14` la pantalla LED con CTA.

---

## 11. Páginas interiores

**Plantilla `/ja/company` (captura visual: `sheet-inner1.jpg`, `shots/inner1-*`).**
- Fondo plano `#111111`, texto `#FAF5F0`. Header reducido (logomark, wordmark, `WORKS` → `works.utsubo.com/ja`, `CONTACT` → `#contact-form`; **sin sonido ni menú**). **Blur progresivo** (`div.progressive-blur` fijo 1440×200, ≥ 4 `.blur-layer` apiladas): el texto que sube bajo el header se difumina gradualmente (`inner1-scroll-03.jpg`).
- `main.company` padding `160px 24px 120px`; `.company__inner` 820 px centrado; `h1.company__title` 36/43,2 px PP Eiko 700 (fallback gothic JP). `table` 820×647: columnas 279 px (th, 600) / 541 px (td, 400), 16/28,8 px, filas ≈ 62 px con borde inferior 1 px `#FAF5F0` ≈ 15 % α. Contenido: razón social, representante, fundación (2021-05-10), capital 600万円, dirección de Osaka, teléfono "a solicitud", `contact@utsubo.co`, horarios, giro, nº de factura.
- **Footer** (`footer.sec-layout`, 1440×425, padding lateral 50, máx. 1500): tres columnas (`.footer-col-links` gap 48, máx. 900): *Follow us* (X, Instagram, LinkedIn, GitHub, YouTube, TikTok), *EXPLORE* (Book a Call, 会社概要, 特定商取引法に基づく表記, プライバシーポリシー, Portfolio, WebGPU Experts, Kokopon, Blog, Experience Economy), *SERVICES* (Website production, Osaka interactive installation studio, … museums, … hotels). Títulos 10 px/700 uppercase `#B3B3B3`; links 12 px uppercase `#FAF5F0`, `padding 3px 10px`, paso 26 px, hover de color .3 s. Fila inferior: `© 2026 UTSUBO` izq., `TECHNOLOGY-FIRST CREATIVE STUDIO` centro, `ENGLISH` der. (roll por letra), todo `#B3B3B3` 12 px.
- Diferencias con la home: sin 3D, scroll nativo (documento de 1 483 px), fondo `#111` en vez de `#000203`, sin paginación.

**`/about` [solo HTML + CSS, no hay captura visual]:** `<title>Utsubo - Who We Are</title>`; `h1.about-ttl.anim-mask-grp` ("We are a technology-first creative studio", mismo wipe por máscara del menú); `.about` con `padding:0 50px`, `height:calc(100svh − 1px)`, `overflow:auto`, `scroll-behavior:smooth`, scrollbar oculta; `.about-container` máx. 1200, `gap:30`, `padding:160px 0 30px` (columna ≤ 1080 px con `gap:54`, `padding:117px 0`); `.about-cnt` máx. 450 (JA 520), `gap:26`, `tab-cnt` `min-height:420`; pestañas `WHO WE ARE / WHAT WE DO` (`.tab-nav-btn` 12/600, `padding:16px 10px`, opacity .5 → 1); párrafos "Limits are meant to be surpassed…" con líneas `.about-txt-line` que suben 20 px (opacity .8 s/transform 1 s, +.1 s por línea); premios `.awards-list` (`gap:64`, `.aw-cat` 16/700 uppercase + `.aw-count` 32/400): `fwa 012 · awwwards 009 · webby award NMN`; "Our Specialties" (Technical Direction, Technical Consulting, Realtime 3D / WebGL / WebGPU, Interactive Motion Design, Interactive Installations, Websites & Web Games, AR / VR / XR) y "Our Strengths" (Art Direction, UI/UX Design, Motion Design, Sound Design, 3D Modeling, Animation) como `.services-card` con `.small-title` que sube desde `translateY(100%)`, ítems 15/170 % con delays +.08 s. Conserva la escena 3D de fondo y el HTI (el HTML contiene `htibtn`). **[no verificado visualmente]**

**`/contact` [solo HTML + CSS]:** `<title>Utsubo - Contact Us</title>`; pestañas `NEW BUSINESS / JOIN US`; correos `contact@utsubo.co` y `jobs@utsubo.co` como `.mail` de **96 px peso 100** (8,54–10 vw en móvil) con botón `.copy-mail` (pastilla 60 px `#04171F`, 11 px, tracking .04 em, relleno crema con skew 25° al hover) y feedback "copied" 2,5 s; `or Schedule a Call` (`.contact-or` 13 px, `.schedule-call` 14 px → cal.com); dirección "1-13-18 Nishishinsaibashi, Chuo Ward, Osaka, Japan 542-0086" (`.contact-bottom` a 35 px del fondo) y redes `X · GitHub · LinkedIn · Instagram` (`.sns-item` `padding:15px 16px`). **[no verificado visualmente]**

**Transición entre páginas:** ver §8.6.

---

## 12. Stack técnico y arquitectura front

| Tecnología | Evidencia | Confianza |
|---|---|---|
| **Astro** (SSG/MPA, islas `_astro/*.js`) | `hero.json → fw.astro`; `data-astro-cid-*`; `/_astro/vendor.1TlxCflJ.js`, `CommonScripts…Dg04XMAK.js` | confirmado |
| **Lenis** | opciones literales en `19__astro_CommonScripts…js` (`wheelMultiplier:.5, syncTouchLerp:.02, lerp:.1, wrapper:document.body`); `html.lenis` | confirmado (versión no determinada) |
| **GSAP 3.12.5** + ScrollToPlugin | cabecera "GSAP 3.12.5" en `22__astro_vendor-gsap…js`; en el sitio solo `P.registerPlugin`, `P.to(window,{scrollTo})`, `P.timeline`, `P.ticker` | confirmado |
| **Taxi.js** | mensajes propios en `0__astro_vendor…js`; `new Taxi.Core({renderers:{top,about,contact}, transitions:{default:Zt}})`; `data-taxi`, `data-taxi-view` | confirmado |
| **three.js r186** (TSL, `WebGPURenderer`, `RenderPipeline`) | `"186"` en `28__astro_vendor-Bi60bGlk.js`; `forceWebGL:!isWebGPU` | confirmado |
| **Web Worker + OffscreenCanvas + Comlink** | `transferControlToOffscreen`, `new Worker(offscreen-*.js)`, Comlink en vendor; fallback main-thread | confirmado |
| **Howler 2.2.4** + Web Audio | cabecera "howler.js v2.2.4"; `Howler.ctx`, convolver y low-pass propios | confirmado |
| **detect-gpu** | `benchmarksURL:"/benchmarks/detect-gpu"` → tier para DPR | confirmado |
| KTX2/Basis, Draco, Meshopt | `basis_transcoder.js`, `draco_wasm_wrapper.js`, `*.ktx2`, `temple_draco.glb` | confirmado |
| MSDF text | `ppmori-medium.msdf.ktx2`, `MSDFTextFallbackAtlas` | confirmado |
| Workers de video / texturas | `processVideo.worker-*.js` (OffscreenCanvas + `getImageData`), `dataTexture.worker-*.js` (fflate) | confirmado |
| lil-gui/Stats (debug) | `?debug` / `?perf=` | confirmado (solo debug) |
| "three-blocks" (cache de shaders) | strings `three-blocks.shader-input-registry.v1`, aviso de consola | probable |
| Hosting | HTML/JS/fuentes en `www.utsubo.com`; assets 3D/audio en `cdn.utsubo.io/v2/…` (S3 + CloudFront) | confirmado |
| Analítica | GTM `GTM-NMJN82HR` + gtag `G-3G7EVZ0N6X`; eventos `page_fully_loaded`, `enter_button_click`, `email_copy`, `set_user_properties`, secciones | confirmado |
| Persistencia local | `localStorage`: `isMuted`, `gyroscopePermissionDenied`, `section-interaction-<id>` | confirmado |
| CMS | no evidenciado (copy en HTML, i18n con `window.i18n`) | no verificado |

**Falsos positivos descartados** (`summary.json → libs`): ScrollTrigger (solo empaquetado en el bundle de GSAP; 0 usos), "virtual-scroll" (es el hook `virtualScroll` de Lenis), IntersectionObserver (0 usos en el código del sitio), jQuery / Contentful / WordPress / YouTube (vienen del contenedor GTM), "postprocessing (pmndrs)" (el post es el `RenderPipeline` nativo de three), RGBELoader/CubeTexture (solo en el bundle de three; sí se carga un `.hdr`), Tweakpane (solo debug), Locomotive/`data-scroll` (no).

**Arquitectura front:** un `<canvas>` hijo directo de `body` (fuera de `[data-taxi]`), `header#head` y `nav` fuera de `main`, `main > [data-taxi] > [data-taxi-view]`, `#app` (altura de scroll). Eventos: bus propio (`api.trigger/on`, `fireAtStart`) entre DOM y worker; el DOM solo envía eventos (`pointerMove`, `sectionProgress`, `isInteracting`, `menuOpen`, `pageTransition`, `startWebsite`, `feedLocalizationToCanvas`) y recibe (`loadProgress`, `renderedReady`, `collectFps`, `introCheetahSeen`, `isLowSpeedVendor`).

---

## 13. Rendimiento, accesibilidad y SEO

**Rendimiento.**
- Shell inicial ligero: 53 recursos, 1 029 KB transferidos, DCL 956 ms, load 1 889 ms (`network.json → perf`). JS ≈ 2,3 MB sin comprimir: `vendor-Bi60bGlk` (three + TSL) 1,2 MB, `offscreen` (escena) 515 KB, `vendor-CqjS2cIu` 221 KB, `CommonScripts` 103 KB, GSAP 74 KB, Howler 37 KB, vendor (Lenis + Taxi + Comlink) 39 KB.
- Carga pesada (~54 MB) diferida detrás del preloader con % real. Los 102 MB de "fetch" de `network.json` son blobs duplicados de lo mismo decodificado en el worker; no suman.
- Optimizaciones: texturas KTX2/Basis, Draco, render en worker (hilo principal libre para Lenis/UI), `compileObjectsAsync`/pipelines asíncronos antes del botón, DPR adaptativo (1,4/1,2/1,1/1), fluido desactivado en GPUs lentas/móvil, titulares en DOM en GPUs lentas, SFX no críticos precargados al `renderedReady`, LODs de luna.
- Coste: el botón aparece tras ≈ 11 s en una iGPU HD 620; en GPUs modernas menos (no medido). Consola: aviso de "three-blocks" y repetidos `THREE.AttributeNode: Vertex attribute "tangent" not found` (cosmético).

**Accesibilidad.**
- Landmarks: `header#head`, `nav`, `main`; sin `footer` en home. `lang="en"` (JA/FR en sus rutas).
- Headings: un solo h1 ("Lead the Future…", dentro de `.sections-headlines`), h2 ×3, h3 en el CTA.
- Etiquetas: `aria-label` en logos, sonido (`Mute/Unmute Sound`) y menú (`Menu/Close Menu`, `aria-expanded`); copias `.ha-txtb` y `.mask-l1/2` con `aria-hidden`. Paginación con `aria-label="SCROLL TO sectionN"` poco descriptivo.
- Problemas: texto partido en letras (los lectores pueden deletrear; el texto de las copias va en CSS `content`, lo que ayuda); **no respeta `prefers-reduced-motion`** (0 reglas CSS, 0 en JS); la narrativa 3D no tiene alternativa textual; contraste dependiente del frame 3D; `html{overflow:hidden}` + scroll virtual impide el scroll nativo (hay teclado propio y paginación); sin `focus-visible` visible en la paginación más allá de la opacidad; `opacity .4` en copyright (≈ 3,5:1).
- Buenas prácticas: mute persistente, puerta explícita antes del audio, teclado propio, foco visible en botones con letter roll, `pointer:fine` para hovers.

**SEO.** `<title>` "Utsubo - Embark on New Frontiers of Digital Experiences"; `meta description` "Technology-First Creative Studio specializing in real-time 3D experiences, interactive installations, and WebGPU."; canonical; OG completo (imagen 1200×630 `share/ogp.png`), `twitter:card=summary_large_image`, `og:locale en_US` + alterno `ja_JP`; JSON-LD `Organization` (logo 512×512, `sameAs` X/Instagram/LinkedIn, fundador) y `WebSite`; manifest PWA; favicon svg; `sitemap-index.xml` → 266 URLs; `robots.txt` abre explícitamente a rastreadores de IA, publica `llms.txt`/`llms-full.txt` y bloquea carpetas binarias (`/glb/ /ktx2/ /basis/ /draco/ /hdr/ /exr/ /top/`); estrategia de 232 artículos de blog + landings de servicio locales ("Osaka web agency"). `hreflang` no localizado en el HTML estático [no verificado].

---

## 14. Cómo replicarlo (receta paso a paso)

**Stack recomendado.** Astro (o Vite + MPA) · three.js (WebGL2; WebGPU/TSL opcional) · Lenis · GSAP (solo `ScrollToPlugin` y un timeline) · Howler · Taxi.js (solo si habrá subpáginas con canvas persistente) · Comlink + OffscreenCanvas (opcional, fase 2) · `detect-gpu`. Tipografía: Hanken Grotesk 100/400/500/700 (+ Noto Sans JP).

**Estructura de proyecto.**
```
src/
  pages/index.astro  about.astro  contact.astro
  layouts/Base.astro            # header, nav, <canvas>, loader, <main data-taxi>
  scripts/
    scroll.ts      # Lenis + tabla de secciones + magnet
    ui.ts          # splitLetters(), menú, paginación, HTI
    audio.ts       # Howler + reverb + crossfade
    taxi.ts        # transición cortina
    gl/            # renderer.ts (worker opcional), scene.ts, post.ts, led-screen.ts
  styles/tokens.css base.css ui.css
public/ fonts/ glb/ ktx2/ audio/{sfx,music,transitions}/
```

**Orden de construcción.**
1. Tokens (§15) + `body` oscuro + tipografía (sustituir PP Mori).
2. Shell DOM: `<canvas>` fijo, `header`, `nav` oculto, `main` con capas `section.fixed-full` por capítulo, `#app` vacío.
3. `splitLetters()` + letter roll (header, CTA, lang links).
4. Menú overlay con máscara GSAP + logo (3D o SVG) + botón píldora.
5. Scroll virtual: Lenis + `#app{height:Σvh}` + tabla de secciones + `progress` por sección → clases `show/hide` y uniforms.
6. Escena mínima en three.js: fondo `#050D11`, un modelo (cualquier GLB), partículas, un uniform por sección para cámara/color; después post-proceso (viñeta, CDL).
7. Paginación y HTI; hold con bloqueo de 4 s; titulares con transiciones (§8.3).
8. Preloader con progreso real (`LoadingManager`) + puerta que desbloquea audio; arranque automático < 767 px.
9. Audio por escena con crossfade 1,5 s, SFX de hover y reverb.
10. Magnet final (7 s `sine.inOut`), transiciones Taxi, páginas internas.
11. Accesibilidad: `prefers-reduced-motion` (sin autoscroll, sin roll, escena estática), `aria-label` descriptivos, contenido textual alterno.

**Snippets originales (valores medidos).**

*14.1 Tokens base + letter roll (CSS)*
```css
:root{--ink:#faf5f0;--hl:#f9b639;--bg:#000203;--pill:#04171f;--ease:cubic-bezier(.25,1,.5,1)}
body{margin:0;background:var(--bg);color:var(--ink);font:400 16px/1.5 "Hanken Grotesk",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.ch{position:relative;display:inline-flex;overflow:hidden}
.ch .a,.ch .b{display:flex;transition:transform .5s;transition-delay:calc(var(--n) * 15ms)}
.ch:nth-child(3n+1) .a,.ch:nth-child(3n+1) .b{transition-timing-function:var(--ease)}
.ch .b{position:absolute;inset:0;color:var(--hl);transform:translate3d(calc(var(--d) * 100%),0,0) skewX(calc(var(--d) * 10deg))}
@media (pointer:fine){
  .roll:hover .a,.roll:focus-visible .a{transform:translate3d(-100%,0,0)}
  .roll:hover .b,.roll:focus-visible .b{transform:none}
}
```
```js
// Parte un texto en letras con copia ámbar. aria-label en el contenedor, copias aria-hidden.
export function splitLetters(el){
  const txt = el.textContent; el.setAttribute('aria-label', txt); el.textContent = '';
  [...txt].forEach((c,i)=>{
    const s = document.createElement('span'); s.className='ch';
    s.style.setProperty('--n', (i % 12) + 1);                // ciclo de 12 como el original
    s.style.setProperty('--d', i % 2 ? 1 : -1);              // alterna lado y skew
    s.innerHTML = c === ' ' ? '&nbsp;' : `<span class="a" aria-hidden="true">${c}</span><span class="b" aria-hidden="true">${c}</span>`;
    el.append(s);
  });
}
```

*14.2 Píldora de menú con relleno (CSS)*
```css
.menu-pill{position:relative;overflow:hidden;height:29px;padding:13px 14px;border-radius:60px;background:var(--pill)}
.menu-pill::after{content:"";position:absolute;inset:0;border-radius:inherit;background:var(--ink);
  transform:scale(0) skewX(25deg);transition:transform .5s var(--ease)}
@media (pointer:fine){.menu-pill:hover::after{transform:none;transition-duration:.8s}}
.dot{position:relative;z-index:1;width:3px;height:3px;border-radius:50%;background:var(--ink)}
```

*14.3 Scroll virtual con tabla de secciones + magnet*
```js
import Lenis from 'lenis'; import gsap from 'gsap'; import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
gsap.registerPlugin(ScrollToPlugin);
const S=[{id:'s1',h:1.5},{id:'s2',h:3.5},{id:'s3',h:2},{id:'s4',h:3.5,off:-.44},{id:'s5',h:2}];
const total=S.reduce((a,s)=>a+s.h,0);                       // 12,5 pantallas
document.getElementById('app').style.height = total*100+'vh';
let t=0; S.forEach(s=>{ s.from = t + (s.off||0)/total; s.to = s.from + s.h/total; t = s.to; });
const lenis=new Lenis({wrapper:document.body,smoothWheel:true,lerp:.1,wheelMultiplier:.5,
  syncTouch:true,syncTouchLerp:.02,touchMultiplier:.8});
gsap.ticker.lagSmoothing(0); gsap.ticker.remove(gsap.updateRoot);
(function raf(ms){ gsap.updateRoot(ms/1000); lenis.raf(ms); requestAnimationFrame(raf); })(0);
export const uniforms = Object.fromEntries(S.map(s=>[s.id,{value:0}]));
let magnet=false;
lenis.on('scroll',({progress})=>{
  S.forEach(s=>uniforms[s.id].value = Math.min(1,Math.max(0,(progress-s.from)/(s.to-s.from))));
  if(!magnet && progress>.73){ magnet=true;                  // cinemática final
    document.body.setAttribute('data-lenis-prevent','');
    const max=document.body.scrollHeight-innerHeight, o={y:lenis.scroll};
    gsap.to(o,{y:max,duration:7,ease:'sine.inOut',onUpdate:()=>lenis.scrollTo(o.y,{immediate:true,force:true}),
      onComplete:()=>document.body.removeAttribute('data-lenis-prevent')});
  }
  if(progress<.7) magnet=false;
});
```

*14.4 Puerta de entrada que desbloquea audio (omitida en móvil)*
```js
function start(){ Howler.ctx.resume?.(); music.s1.play(); music.s1.fade(0,.8,1500);
  loader.classList.add('close'); setTimeout(()=>loader.classList.add('hide'),700);
  setTimeout(()=>headline1.classList.add('intro-completed'),2200); }
sceneReady.then(()=>{ loader.classList.add('complete');
  innerWidth < 767 ? start() : startBtn.addEventListener('click',start,{once:true}); });
```
```css
#loader{position:fixed;inset:0;z-index:10000;background:var(--bg)}
#start{opacity:0;visibility:hidden;padding:30px;width:140px;height:140px;border-radius:50%;background:#0c0e16;
  box-shadow:inset 0 0 14px rgba(252,252,252,.18);color:#fcfcfc;font:500 12px/1 system-ui;text-align:center}
#loader.complete #start{opacity:1;visibility:visible;transition:opacity 1s var(--ease) .3s}
#loader.close #start{pointer-events:none;opacity:0;transform:scale(2);transition:opacity .8s var(--ease),transform .6s var(--ease)}
@media (max-width:767px){#start{display:none!important}}
```

*14.5 HOLD TO INTERACT (150 ms + bloqueo de 4 s + completado a 1,1 s)*
```js
const hti=document.querySelector('.htibtn'); let x=innerWidth/2,y=innerHeight/2;
addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;hti.style.transform=`translate3d(${x}px,${y}px,0)`;}); // CSS: transition transform .5s cubic-bezier(.19,1,.22,1)
let t0=0,holdT=0,lockT=0,active=false,done=localStorage.getItem('hold-s2')==='true';
const begin=()=>{active=true;t0=performance.now();document.body.classList.add('interacting');uniforms.hold.target=1;
  lockT=setTimeout(()=>{lockT=0;if(!held)end();},4000);};
const end=()=>{active=false;document.body.classList.remove('interacting');uniforms.hold.target=0;
  if(performance.now()-t0>1100){done=true;localStorage.setItem('hold-s2','true');}};
let held=false;
addEventListener('pointerdown',e=>{held=true; done ? begin() : holdT=setTimeout(begin,150);});
addEventListener('pointerup',()=>{held=false;clearTimeout(holdT); if(active && !lockT) end();});
// en el loop de render: uniforms.hold.value += (uniforms.hold.target-uniforms.hold.value)*.08
```

*14.6 Wipe de texto por máscara (menú)*
```css
@property --a1{syntax:'<number>';inherits:false;initial-value:0}
@property --a2{syntax:'<number>';inherits:false;initial-value:0}
.nav-item{position:relative;font:100 96px/1.5 "Hanken Grotesk";padding:22px 12px}
.nav-item .l1,.nav-item .l2{position:absolute;inset:0;padding:0 10px;pointer-events:none;
  -webkit-mask-image:linear-gradient(90deg,#000 0,#000 calc(var(--a2)*100%),transparent calc(var(--a1)*100%),transparent);
          mask-image:linear-gradient(90deg,#000 0,#000 calc(var(--a2)*100%),transparent calc(var(--a1)*100%),transparent)}
.nav-item .l1{color:var(--hl)}
.nav-item .l2{background:linear-gradient(to left top,#faf5f0 50%,#fff) text;-webkit-text-fill-color:transparent}
```
```js
const tl=gsap.timeline({delay:.3});
document.querySelectorAll('.nav-item').forEach((it,i)=>{
  [['.l1',0],['.l2',0]].forEach(([q])=>{
    tl.to(it.querySelector(q),{'--a1':1,duration:.3,ease:'power2.out'},i*.15)
      .to(it.querySelector(q),{'--a2':1,duration:.3,ease:'power2.out'},i*.15+.1);});});
```

*14.7 Audio por escena + reverb por convolución*
```js
const music={}; ['s1','s2','s3','s4','s5'].forEach(k=>music[k]=new Howl({src:[`${k}.opus`,`${k}.mp3`],loop:true,volume:0}));
let cur='s1';
export function switchTrack(next,ms=1500){ if(next===cur)return; music[next].play();
  music[next].fade(0,.8,ms); music[cur].fade(music[cur].volume(),0,ms); const old=cur; setTimeout(()=>music[old].pause(),ms); cur=next; }
// SFX con reverb: dry .75 / wet .25 con predelay 15 ms
const ctx=Howler.ctx, conv=ctx.createConvolver(), pre=ctx.createDelay(.1), wet=ctx.createGain(), dry=ctx.createGain();
pre.delayTime.value=.015; wet.gain.value=.25; dry.gain.value=.75;
fetch('ir.mp3').then(r=>r.arrayBuffer()).then(b=>ctx.decodeAudioData(b)).then(buf=>conv.buffer=buf);
export function sfxBus(node){ node.connect(dry); node.connect(pre); pre.connect(conv); conv.connect(wet); dry.connect(Howler.masterGain); wet.connect(Howler.masterGain); }
```

*14.8 Transición Taxi con cortina (canvas persistente)*
```js
import {Core,Transition} from '@unseenco/taxi';
class Curtain extends Transition{
  onLeave({done}){ document.querySelector('main').classList.add('menu-open');   // cortina negra .3s
    gl.api.pageTransition(true); setTimeout(done,1000); }
  onEnter({done}){ document.querySelector('main').classList.remove('menu-open'); gl.api.pageTransition(false); done(); }
}
new Core({transitions:{default:Curtain}});
```

*14.9 Pantalla de LEDs desde un video de 128 px (three.js + GLSL)*
```glsl
// vertex (InstancedMesh de discos); aCell = (i/(W-1), j/(H-1))
attribute vec2 aCell; uniform sampler2D tVideo; varying vec3 vCol;
void main(){
  vec3 c = floor(texture2D(tVideo, aCell).rgb * 5.0) / 5.0;           // 5 niveles
  float l = dot(c, vec3(.299,.587,.114));
  vec3 p = position * (.35 + .65*l); p.z += .15*l;                     // tamaño y relieve por luminancia
  vCol = c; gl_Position = projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);
}
// fragment: void main(){ gl_FragColor = vec4(vCol,1.); }
```
```js
const video=Object.assign(document.createElement('video'),{src:'showreel_128.mp4',loop:true,muted:true,playsInline:true});
const tex=new THREE.VideoTexture(video); tex.minFilter=tex.magFilter=THREE.NearestFilter;
// arrancar en el primer gesto si el autoplay falla: addEventListener('pointerdown',()=>video.play(),{once:true})
```

*14.10 Post: viñeta + refracción por fluido + fundido de entrada*
```glsl
uniform sampler2D tScene, tFluid; uniform float uShow; varying vec2 vUv;
void main(){
  vec2 v = texture2D(tFluid, vUv).rg;                    // velocidad del fluido
  vec3 col = texture2D(tScene, vUv + v*.0012).rgb;       // desplazamiento mínimo
  col += length(v)*.02*uShow;                            // brillo en estelas
  vec2 p = (vUv-.5)*3.; float vig = exp(-dot(p,p)*.1);   // viñeta
  gl_FragColor = vec4(col*vig*uShow,1.);
}
```
*AfterImage (estela por feedback, damp .84)*
```glsl
uniform sampler2D tNew,tOld; uniform float uDamp; varying vec2 vUv;   // uDamp = pow(.84, dt*60.)
void main(){ vec3 o=texture2D(tOld,vUv).rgb, n=texture2D(tNew,vUv).rgb;
  o *= uDamp*step(.1,max(o.r,max(o.g,o.b))); gl_FragColor=vec4(max(n,o),1.); }
```
*Shell fur (n conchas por instancing)*
```glsl
attribute float aShell; uniform float uShells,uDist; uniform sampler2D tLen; varying float vA;
void main(){ float t=aShell/uShells; vec3 p=position+normal*uDist*aShell;
  vA=texture2D(tLen,uv*5.).r-t; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }
// fragment: if(vA<0.) discard; gl_FragColor=vec4(albedo*mix(.4,1.,vA),1.);
```

*14.11 Partículas con repulsión del puntero (CPU, para empezar)*
```js
const N=2400,V=[5,5,10],pos=new Float32Array(N*3),vel=new Float32Array(N*3);
for(let i=0;i<N*3;i+=3){pos[i]=(Math.random()-.5)*V[0];pos[i+1]=(Math.random()-.5)*V[1];pos[i+2]=(Math.random()-.5)*V[2];}
function step(dt,ptr,aspect,ptrSpeed){ const damp=Math.pow(.97,dt*120);
  for(let i=0;i<N;i++){const j=i*3;
    vel[j]+=(Math.random()-.5)*.0004; vel[j+2]-=.3*dt;                        // deriva
    const s=project(pos[j],pos[j+1],pos[j+2]), dx=(s.x-ptr.x)*aspect, dy=s.y-ptr.y, d=Math.hypot(dx,dy);
    if(d<.1){const k=(1-d/.1)*1.2*(ptrSpeed+.01); vel[j]+=-dy/d*k+dx/d*.3*ptrSpeed; vel[j+1]+=dx/d*k+dy/d*.3*ptrSpeed;}
    const sp=Math.hypot(vel[j],vel[j+1]); if(sp>.02){vel[j]*=.02/sp;vel[j+1]*=.02/sp;}   // límite .02
    for(let k=0;k<3;k++){vel[j+k]*=damp;pos[j+k]+=vel[j+k];}
    if(pos[j+2]<-5){pos[j+2]+=V[2];vel[j]=vel[j+1]=vel[j+2]=0;}}}
```

**Qué se puede reutilizar sin assets propios:** todo lo anterior. Sustituir guepardo/rocas/portal por modelos propios (o formas procedurales) manteniendo la mecánica: un uniform por sección, un evento de interacción, un post de viñeta + CDL, y la pantalla LED con un video propio.

---

## 15. Design tokens

```css
:root{
  /* Colores (medidos) */
  --defaultColor:#FAF5F0;      /* texto/iconos */
  --text-head:#FCFCFC;         /* titulares */
  --bg:#000203;                /* body, theme-color */
  --hlColor:#F9B639;           /* acento, ::selection */
  --pill:#04171F;              /* píldora menú, copy-mail */
  --begin-disc:#0C0E16;        /* botón BEGIN */
  --progress-stroke:#FEEDDB;   /* anillo HOLD */
  --inner-bg:#111111;          /* páginas internas */
  --inner-muted:#B3B3B3;       /* footer interno */
  --render-bg:#050D11;         /* clear del 3D */
  --scene-night:#011F39; --scene-night-2:#00152A; --scene-portal:#012440;
  --scene-ash:#1B1B1B; --scene-warm:#D99B6C; --scene-gold:#F4D668; --scene-gold-dark:#98902B;
  --glass-border:rgba(252,252,252,.15); --glass-ring:rgba(252,252,252,.1);
  --htibtn-bg:radial-gradient(circle,rgba(10,10,10,.7),rgba(10,10,10,.08) 90%);
  --halo:0 0 4px 4px rgba(215,88,15,.32),0 0 6px 6px rgba(244,214,104,.6);
  --text-shadow-soft:0 0 4px rgba(12,12,12,.4);

  /* Tipografía */
  --font:"PPMori",Roboto,"Open Sans",Lato,-apple-system,"Hiragino Sans",Meiryo,"Hiragino Kaku Gothic ProN",sans-serif; /* libre: "Hanken Grotesk" */
  --fw-thin:100; --fw-regular:400; --fw-medium:500; --fw-bold:700;
  --fs-display:96px;  --lh-display:150%;   /* menú, mails (7.5vw ≤1279, 48px ≤768) */
  --fs-title:40px;    --lh-title:120%;     /* h1/h2 (7vw ≤767, h1 8vw ≤480) */
  --fs-cta:40px;      --lh-cta:150%;       /* h3 peso 500 */
  --fs-body:16px;     --lh-body:160%;      /* bajada; columnas 180% */
  --fs-ui:12px;       --lh-ui:150%;        /* header, microcopy (140% / 110% / 100%) */
  --fs-fine:8px;      --fs-footer-title:10px; --ls-chapter:.5px;
  --fs-title-m:7vw;   --fs-h1-m:8vw;

  /* Espaciado y layout */
  --header-top:40px; --header-side:40px; --header-h:50px;
  --menu-side:60px;  --headline-side:30px; --headline-top:110px; --headline-bottom:82px; --hero-bottom:148px;
  --pag-right:30px;  --pag-cell:44px; --pag-dot:4px;
  --hint-bottom:45px; --cta-bottom:80px;
  --max-menu:1280px; --max-cols:1200px; --col-w:300px; --max-footer:1500px; --max-legal:820px; --max-lead:400px;
  --gap-xs:4px; --gap-s:10px; --gap-m:20px; --gap-l:30px; --gap-xl:48px;

  /* Radios y tamaños de componente */
  --radius-pill:60px; --radius-round:50%; --radius-bar:10px;
  --begin-size:140px; --hti-box:150px; --hti-disc:120px; --hti-disc-m:140px; --loader-ring:184px; --loader-video:75px;
  --pill-w:43px; --pill-h:29px;

  /* Easings */
  --mainEasing:cubic-bezier(.25,1,.5,1);
  --ease-expo:cubic-bezier(.19,1,.22,1);
  --ease-ring:cubic-bezier(.8,.31,.235,.78);
  --ease-circ-inout:cubic-bezier(.85,0,.15,1); /* aprox. del easing circular propio */
  /* GSAP: menú power2.out · magnet sine.inOut */

  /* Duraciones */
  --d-letter-step:15ms; --d-fast:.3s; --d-hover:.5s; --d-hover-fill:.8s; --d-overlay:.6s;
  --d-reveal:1.5s; --d-reveal-long:2.5s; --d-pagination:3s; --d-loader-fade:1s;
  --d-magnet:7s; --d-magnet-back:5s; --d-curtain:1s; --d-curtain-short:.6s;
  --d-hold-threshold:150ms; --d-hold-lock:4s; --d-hold-complete:1.1s; --d-crossfade:1.5s;
  --d-pulse:4s; --d-fade-hint:6s; --d-sound-wave:3.5s; --d-ring-rotate:12s;

  /* z-index */
  --z-scene:3; --z-ui:1; --z-nav:2; --z-header:3; --z-headlines:10; --z-pagination:10; --z-loader:10000; --z-gyro:100000;

  /* Breakpoints (referencia): 360 374 429 480 540 560 590 600 680 768 800 812 840 902 1024 1069 1080 1110 1169 1280 1300 1480 */
}
```

---

## 16. Patrones reutilizables para skills

- `preloader-contador` — contador `%` real del progreso de carga de ~54 MB de assets (`loadProgress` → `innerHTML`), 12 px abajo-centro; en `sheet-intro.jpg`; se implementa con `LoadingManager.onProgress` y se oculta en `renderedReady`.
- `preloader-logo-reveal` — logo en video loop (75 px, `mix-blend-mode:difference`) dentro de un anillo de 184 px que escala 0→1 en 2 s y rota 12 s; sale con `scale(4)`+fade (1,2 s); `#loader.complete/.close/.hide`.
- `puerta-entrada-audio` — botón circular de vidrio "BEGIN EXPERIENCE" + "BETTER WITH SPEAKERS ON" que exige un gesto para desbloquear audio y se omite < 767 px; se implementa con `{once:true}` y `Howler.ctx.resume()`.
- `intro-ojos-revelado` — la escena arranca en negro con solo dos ojos ámbar y se ilumina por `introAnimProgress`/`preAnimShow` en ~3 s antes de mostrar el titular (+2,2 s).
- `smooth-scroll-lenis` — Lenis con `lerp .1`, `wheelMultiplier .5`, `syncTouch` (`syncTouchLerp .02`), `wrapper: document.body`, sin easing propio.
- `scroll-virtual-webgl` — `body{overflow:hidden}` + `#app` de 1250vh solo para altura, todo `position:fixed`, `progress` 0–1 dividido en secciones (tabla `screenHeight`) y entregado como uniforms.
- `escena-3d-scroll-driven` — un `progress` por capítulo (`oneProgress…fiveProgress`) gobierna cámara, luces, post y animaciones horneadas (VAT en EXR) de la escena 3D.
- `autoscroll-magnet-cinematico` — al cruzar 0,73 el scroll se bloquea y avanza solo 7 s `sine.inOut` hasta el final (5 s al regresar); `gsap.to(window,{scrollTo:{autoKill:false}})`.
- `hero-3d-interactivo` — guepardo skinned con pelo shell, parallax con el puntero, expresión de "enojo" al mousedown, partículas que repelen el puntero.
- `interaccion-hold-para-revelar` — mantener ≥ 150 ms detona la interacción (explosión, cámara cercana, ralentí) con bloqueo mínimo de 4 s y marca de completado a 1,1 s en `localStorage`; en táctil es TAP + "TAP ANYWHERE TO CLOSE".
- `cursor-con-etiqueta` — botón circular de 120 px (anillo 150) "HOLD TO INTERACT" que sigue al mouse con `transition: transform .5s cubic-bezier(.19,1,.22,1)` y throttle 500→30 ms; el cursor nativo se mantiene.
- `hover-texto-rueda` — cada letra en `span.ha-itm` con copia ámbar `::after{content:var(--char)}`; hover desplaza −100 % / entra con skew ±10°, `.5s`, +15 ms por letra, easing mixto; todo bajo `pointer:fine`.
- `reveal-letras-stagger` — párrafos con letras que entran desde `translate3d(100%)` skew(−10°) a 0 en 1,2 s con delay por `ht-N`; se activa con `.top-section-cont.show`.
- `hover-boton-relleno` — píldora `#04171F` de 43×29 cuyo `::after` crema entra con `scale(0) skew(25deg)` → 1 en .8 s; también en `.copy-mail`.
- `menu-overlay-fullscreen` — overlay negro con About/Contact a 96 px peso 100, logo 3D central y wipe por `mask-image` con `--apg-1/--apg-2` animadas por GSAP (`power2.out .3s`, stagger .15 s).
- `tipografia-display-gigante` — títulos a 96 px peso 100 (menú y mails de contacto) con `opacity .5` en reposo que se tiñe de ámbar por máscara.
- `paginacion-capitulos-puntos` — 5 puntos de 4 px en celdas de 44 px a la derecha, etiqueta de capítulo al hover, halo ámbar en el actual; click → autoscroll.
- `particulas` — 2 400 partículas GPU (compute TSL / InstancedMesh) con deriva por ruido y repulsión del puntero; estrellas/bokeh del hero.
- `fluido-interactivo-puntero` — simulación de fluido 64×64 (dye 256) cuyo campo desplaza UV en el post-proceso; solo desktop con GPU buena.
- `pantalla-led-video-3d` — video de 128 px leído por un worker y mostrado como rejilla de puntos instanciados (tamaño/relieve por luminancia) en un portal 3D.
- `postprocesado-viñeta-cdl` — viñeta `exp(−dot(p,p)·.1)`, halo de borde, wipe diagonal entre escenas, AfterImage (.84) y ajuste CDL (contraste 1,15).
- `sonido-ambiente` — música por escena con crossfade de 1,5 s, SFX de hover/transición, reverb por convolución (mix .25, predelay 15 ms) y low-pass de 100 Hz en el loop del logo.
- `toggle-sonido` — botón con onda senoidal animada (`animSound 3.5s`), línea quieta en mute, `localStorage.isMuted`, `aria-label` dinámico.
- `transicion-pagina-overlay` — Taxi.js con cortina negra del menú (600–1000 ms), canvas y audio persistentes.
- `blur-progresivo-header` — `div.progressive-blur` fijo de 200 px con capas de `backdrop-filter` crecientes para difuminar el contenido bajo el header (páginas internas).
- `cambio-color-fondo-scroll` — el "fondo" cambia por escena 3D (noche azul → ceniza → bokeh índigo → noche con portal) con `smoothstep` sobre los uniforms, sin fondos DOM.
- `scrollytelling-editorial` — 5 capítulos con un mensaje y una etiqueta cada uno; titular alternando cuadrantes libres (centro-inferior, izquierda, derecha).
- `hover-subrayado-animado` — **no aplica** (el sitio no usa subrayados).

---

## 17. Evidencia, verificación e incertidumbres

> **Evidencia cruda no incluida en el repo.** Los archivos citados en este análisis (`hero.json`, `motion.json`, `fluid-type.json`, `css-analysis.json`, `network.json`, `all.css`, `extra/*`, `shaders-*.glsl`, bundles de JS, etc.) provienen de la captura original y **no se distribuyen**. Solo se incluyen las capturas de pantalla en `referencias/capturas/utsubo/`: `shots/`, las hojas `sheet-*.jpg` y los sondeos/imágenes citados en `probes/` y `extra/` (misma ruta relativa que en el texto; un nombre sin directorio se busca en esas carpetas). Cualquier otra ruta es solo trazabilidad y no se puede abrir.

### 17.1 Qué verifiqué y cómo (≥ 30 afirmaciones contrastadas con evidencia cruda)
| # | Afirmación de los borradores | Método | Resultado |
|---|---|---|---|
| 1 | Config de Lenis (`wheelMultiplier .5`, `syncTouchLerp .02`, `lerp .1`, `wrapper body`) | grep en `19__astro_CommonScripts…js` | ✔ literal |
| 2 | GSAP 3.12.5 | cabecera de `22__astro_vendor-gsap…js` | ✔ |
| 3 | three.js r186 | `"186"` en `28__astro_vendor-Bi60bGlk.js` | ✔ |
| 4 | Taxi con renderers `top/about/contact` y transición `Zt` (1000/600 ms) | grep clase `Zt` | ✔ |
| 5 | Tabla de secciones y `fromOffset −.44` | `getSections()` + cálculo de `updateDomHeight` | ✔ (rangos recalculados: 0–.12, .12–.40, .40–.56, .5248–.8048, .8048–1) |
| 6 | Magnet 7 s `sine.inOut`, 5 s atrás, desde .73 | `sectionEndMagnet` + `getDuration` | ✔ |
| 7 | `--mainEasing`, `--hlColor`, `--defaultColor` | `hero.json → vars` | ✔ |
| 8 | PP Mori 100/400/500/700 y PP Eiko | `fontFaces`, `network.fonts` | ✔ |
| 9 | h1/h2 40 px fijos en 768–1920 | `fluid-type.json` | ✔ |
| 10 | h1 8vw / h2 7vw en móvil | `all.css` y `mobile.json` (32,96 / 28,84 px) | ✔ |
| 11 | h3 40/60 px peso 500 | `hero.json → typo` | ✔ |
| 12 | Menú 96 px peso 100, 7,5 vw ≤ 1279, 48 px ≤ 768 | `all.css` | ✔ |
| 13 | Letter roll 15 ms, skew ±10°, `.5s`, mainEasing cada 3.ª letra | `all.css` `.ha-txto.ht-N` + `motion.json → hovers` | ✔ (ciclo `ht-1..12` generado por JS) |
| 14 | Píldora 43×29, radio 60, `#04171F`, hover `.8s` | `all.css` | ✔ (B decía .3 s: corregido) |
| 15 | Header top/left 40 px, alto 50, z 3 | `special.fixed` | ✔ |
| 16 | Paginación 44×44, dot 4 px, `right:30px`, z 10 | `outline` + CSS | ✔ |
| 17 | Halo `rgba(215,88,15,.32)`/`rgba(244,214,104,.6)` | CSS `.spgn-dot::before` | ✔ (con opacity .3) |
| 18 | `fadeInOut` 6 s | `raw.html` | A ✔ `ease-in-out`; B ✘ decía linear |
| 19 | `animInteraction` 4 s linear, keyframes 0/20/30/100 % | `css-analysis.keyframes` | ✔ |
| 20 | `#app` 1250vh, documento 11 250 px | `hero.json → doc`, JS | ✔ |
| 21 | Loader: anillo 184, video 75, `rotate 12s` | `raw.html` CSS | ✔ A / ✘ B ("~48 px") |
| 22 | `#start{display:none!important}` sin contexto | `raw.html` | ✔ resuelto: está en `@media (max-width:767px)` |
| 23 | Móvil sin puerta (inferido) | código `innerWidth<767 ? m() : click` | ✔ confirmado en JS |
| 24 | Tamaño de `cheetah_minimal.glb` (A 3,8 MB / B 4,7 MB) | `network.all[].len` = 4 776 632 B | B ✔, A ✘ (3 827 752 es cache-bust `?v=`) |
| 25 | Peso total precargado (A ~125 MB / B ~52 MB) | suma de URLs únicas | ≈ 54 MB; los ~124 MB vienen de `robots.txt` (catálogo completo) |
| 26 | Disco HTI (A 105 px / B 140 px) | CSS `.htibtn_cont{120px}`, `.htibtn-main{padding:15}`, `.mobile{140px}`, outline (150/105/84 por escala .7) | ambos parcialmente ✘ (ver correcciones) |
| 27 | Hold: umbral 150 ms, 250 ms, 4 s | `holdThreshold`, `holdProgress`, `extendedDuration` | ✔ + semántica del bloqueo y completado 1,1 s |
| 28 | Fluido `64/256/3/.97/.98/.8/20/.25/.1` | llamada `Lf(...)` en offscreen | ✔ (valores por defecto de la clase son 128/512; la instancia usa 64/256) |
| 29 | Shell fur 6/206/.05/23e-5 | grep offscreen | ✘ atribuido al guepardo: pertenece a `Cheetah_Paw` |
| 30 | AfterImage damp .84, DOF, CDL 1,15 | grep offscreen | ✔ |
| 31 | Música: `switchTrack(…,1500)`, volumen .8, reverb mix .25/decay 2/predelay 15, low-pass 100 Hz | grep `CommonScripts` | ✔ |
| 32 | DPR `tier3 → 1.4; 1.2 (WebGPU) / 1.1; lowSpeed → 1` | grep `Ee.tier===3?1.4:1.2-(C?0:.1)` | ✔ |
| 33 | ScrollTrigger no usado | 0 ocurrencias fuera del bundle de GSAP | ✔ |
| 34 | `prefers-reduced-motion` ausente | CSS + 5 bundles | ✔ |
| 35 | Titulares DOM vs canvas | `Kt` + `body.sp-txt` en `hero.json` + reglas `.sp-txt` | resuelto: captura en modo DOM |
| 36 | Colores `#FAF5F0`, `#FCFCFC`, `#000203`, `#04171F`, `#111111` | `colors`, `all.css`, píxel (17,17,17) | ✔ |
| 37 | Contrastes WCAG | cálculo propio | ✔ (`.light-txt` 5,0:1; `#B3B3B3` sobre `#111` 9,0:1) |
| 38 | CONTACT oculto en móvil | `#contact-nav{display:none}` en media ≤ 767 | ✔ |
| 39 | Banner de cookies presente (A) | grep `cookie/consent` + todas las capturas | ✘ no hay banner visible |
| 40 | Etiqueta de capítulo con opacity .75 (B) | CSS `.entered .chapter-pag{opacity:1}`; el .754 de `hovers` es una muestra en plena transición | ✘ valor final 1 |

### 17.2 Correcciones hechas a los borradores
1. **Peso de assets:** A decía "~125 MB" precargados y el tamaño del guepardo 3,8 MB; real: ≈ 54 MB cargados (el ~124 MB es el catálogo de carpetas de `robots.txt`) y `cheetah_minimal.glb` 4,78 MB.
2. **Anillo del loader:** B decía ≈ 48 px; es 184×184 (el valor de B era la escala de la hoja de contacto).
3. **Puerta en móvil:** A y B la daban como "no verificada/inferida"; el código la omite con `innerWidth<767` y el CSS oculta `#start` ≤ 767 px; eso explica también `errors.json → gate-mobile`.
4. **Botón HTI:** el disco visible es 120×120 (no 105 ni 140) dentro de una caja de 150; 140×140 solo en móvil; `.htibtn-main` parte en `scale(.7)` (de ahí 105/84 px en reposo).
5. **"Scramble" de textos al mantener (B):** no hay glifos aleatorios; es el letter roll por letra (`.ha-word .ha-txtb`, skew −10°, 1,2 s, +15 ms/letra) visto a medio camino (`holdA-03.jpg`).
6. **Columnas secundarias (A: "no vistas, no verificado"):** solo aparecen mientras se mantiene el hold (500 ms en section2, 1 200 ms en section4) y se ven en `probes/hold3/`.
7. **`fadeInOut`:** `6s ease-in-out infinite` (B decía `linear`).
8. **Etiqueta de capítulo:** opacity final 1 (B: .75 era una muestra en transición); lista real de las 5 etiquetas añadida.
9. **Hover del botón de menú:** transición base .5 s y hover .8 s (B: .3 s); los puntos .3–.5 s.
10. **Shell fur:** los valores `shellCount 6 / hairdensity 206 / factorNormal .05 / furDistance 23e-5` son de `Cheetah_Paw`; el cuerpo usa `hairBodydensity 506 / factorNormal .0041 / furDistance 13e-5`.
11. **Lógica del hold (B/R5):** el anillo largo de 4 s es un **bloqueo mínimo** de la interacción (no el progreso del hold); completado a > 1,1 s guardado en `localStorage`; receta reescrita.
12. **Titulares DOM vs canvas (B: duda):** `body.sp-txt` confirma que la captura usó DOM; todo el CSS de titulares cuelga de `.sp-txt`.
13. **Banner de cookies (A):** retirado; no aparece en ninguna captura.
14. **Wordmark "16 px" (A):** es un SVG de 78×14 (el del header, que baja en el loader).
15. **Contador del loader en móvil:** `bottom:28px` solo aplica a landscape ≤ 812 px (no a portrait).
16. **Capítulo 3 padding:** base `180 50 82`, `180 120 82` en pantallas anchas, `120 30 82` ≤ 1024 (A solo daba dos de los tres).
17. **Halo de paginación:** `opacity .3` en el pseudo-elemento (A lo describía como pleno).
18. **Receta R1 de B:** corregida para usar el ticker propio (`gsap.updateRoot` + `lenis.raf`) y `data-lenis-prevent` durante el autoscroll.
19. **Letter roll:** añadido el ciclo `ht-N` (N = índice%12+1 generado por JS) y que las copias van en `::after{content:var(--char)}`.
20. **Tamaños de MSDF/GLB** y sumas por tipo recalculadas con URLs únicas.
21. **Alturas de las secciones:** B daba rangos px aproximados; recalculados con `fromOffset` (section4 ≈ 5 432 – 8 330).
22. **`body.interactive{cursor:pointer}`:** añadido (A/B solo decían "sin cursor custom").
23. **Páginas `/about` y `/contact`:** completadas desde el CSS de `all.css` (el CSS de la home ya incluye sus reglas).

### 17.3 Huecos completados
Etiquetas de capítulo, tablas de tiempos del hold, copy de las 4 columnas secundarias, CSS de `/about` y `/contact`, flujo del gate (JS), detección móvil, `gyro-activate`, logomark animado, persistencia en `localStorage`, eventos de analítica, sonido (lista completa), tabla de secciones con rangos px, atribución real del fur, DPR.

### 17.4 Lo que queda dudoso (no verificado)
1. **Transición Taxi real:** no se pudo capturar un cambio de ruta (el click no navegó y el sondeo `about` no mostró contenido en 6 s); la mecánica sale del código. Confianza media.
2. **Aspecto visual de `/about` y `/contact`:** solo HTML/CSS; layout, fondo y escena 3D de fondo sin verificar.
3. **Titulares en canvas MSDF en GPUs rápidas:** no se vieron; solo el modo DOM.
4. **Frame de 1920×1080** sin cabeza de guepardo (¿cámara aún no encuadrada?) sin explicar.
5. **Fluido, DOF y AfterImage:** presentes en código; no visibles en capturas (GPU lenta / condicionados).
6. **`maxScroll` y su consumidor:** declarado en la tabla de secciones; no localizado su uso; el sondeo demuestra que no es un bloqueo duro.
7. **Paso de teclado** (`scrollStep` 1 / 60): efecto real no probado.
8. **Franja negra superior** en `desktop-scroll-03/04`: artefacto del screenshot [probable].
9. **Colores 3D** muestreados en un píxel (±10 por JPEG); los del CSS son exactos.
10. **Uso latino de PP Eiko** no localizado.
11. **Hover de `.copy-mail` y estados de About/Contact** solo desde CSS.
12. **Sonido real** no escuchado: se documenta por código (rutas, volúmenes, efectos).
13. **Versión exacta de Lenis/Taxi:** no determinada.

### 17.5 Fallos de captura
- `errors.json`: `gate-inner0` y `gate-mobile` ("la puerta nunca quedó visible") — esperado: las páginas internas no tienen puerta y en móvil se omite.
- `sheet-transition.jpg`: el click a `会社概要` no navegó (`spa:false`), así que no hay frames de la transición.
- Sondeo `about`: sin cambio de URL ni contenido en 6 s (inconcluso).
- Sondeos `hold` y `hold2` sin efecto por escena aún no lista; `hold3` (12 s de espera) sí funcionó.
- Tiempos de intro ±300 ms y alargados por la GPU (Intel HD 620); el banner de cookies descrito en A no existe en ninguna captura.
- Capturas de scroll 12–28: todas con `scrollY 10350` (el portal cicla por tiempo, no por scroll).
