# Unseen Studio — Análisis de diseño "del esqueleto a la piel"

> **URL:** https://unseen.co/ · **Fecha de captura:** 2026-12-10 · **Categoría:** experiencia-inmersiva (secundaria: agencia-estudio) · **Páginas analizadas:** `/` (home), `/projects/`, `/contact/`, `/world/`, `/projects/blue-yard/` (plantilla de caso de estudio) y el panel de menú · **Método:** Chrome 157 headless con GPU real, desktop 1440×900 (más 1920 y anchos 768/1024 para tipografía fluida) y móvil Pixel 7 412×915; capturas por ráfagas, DOM/CSS computado, análisis de CSS completo, bundles JS descargados (`theme.js` 419 KB, `vendor.js` 1.2 MB), shaders compilados en runtime, y 7 sondeos interactivos (`probes/`). Un editor técnico verificó adversarialmente los borradores de estructura (A) y de movimiento (B) contra la evidencia cruda; ver sección 17.
>
> Convención de confianza: **[C]** confirmado en DOM/CSS/código/captura · **[P]** probable (deducido) · **[NV]** no verificado.
> Todas las rutas de evidencia son relativas a `captures/unseen/` (evidencia cruda no distribuida; solo capturas en `referencias/capturas/unseen/`).

**Hallazgo estructural que condiciona todo el documento:** unseen.co **no es una página con scroll vertical de secciones**. Es una **app WebGL de pantalla fija**: un solo `<canvas id="gl">` (three.js r143) persistente, `body{overflow-y:hidden}`, `scrollY = 0` y `bodyScrollHeight = 43` (`hero.json → doc`). Los 28 pasos de rueda en la home dieron capturas prácticamente idénticas (`sheet-scroll-a.jpg`, `sheet-scroll-b.jpg`; solo cambia el paralaje de cámara). Las "secciones" son **salas 3D** (hero rosa, sala blanca de proyectos, sala del sillón para contacto, mundo negro) a las que se viaja con el menú, los botones y el mouse. El scroll solo existe de forma virtual en `/projects/` (lerp 0.05) y como ASScroll en los casos de estudio. El DOM es apenas una capa de UI.

---

## 0. Ficha rápida

| Campo | Valor |
|---|---|
| **Qué es** | Sitio-portafolio de Unseen Studio®, estudio creativo de Bristol (UK) que ofrece branding, digital y motion. El propio sitio es el caso de estudio: una "galería" 3D navegable con cámara, transiciones en shader, texto SDF en WebGL, audio y cursor custom. Meta description: "Design Studio of the Year – Awwwards" (`hero.json → meta`). |
| **A quién va dirigido** | Marcas y startups que buscan partner creativo (CTA "New Business" → `projects@unseen.co`, "General" → `hello@unseen.co`) y la comunidad de diseño/Awwwards. |
| **Autor / estudio** | Unseen Studio (el mismo estudio; tema WordPress propio `wp-theme-unseen`). |
| **Categoría** | **experiencia-inmersiva** (secundaria: agencia-estudio) |
| **Firma visual** | Arquitectura surrealista rosa-lila con agua y esfera nacarada renderizada en WebGL, con grano de película, aberración cromática y un titular que mezcla Saol Display Light Italic con Neue Montreal. |
| **Stack** | WordPress (SSR + Yoast) + Webpack (`vendor.js`/`theme.js`/`manifest.js`) · **Highway.js 2.2.0** (router SPA con transiciones contextuales) · **GSAP 3.6.0** + ScrollTrigger 3.6.0 + CustomEase 3.2.4 + SplitText 3.0.5 (embebido) · **ASScroll** (lerp 0.075) · **three.js r143** + EffectComposer de `examples/jsm` + **troika-three-text** + GLTFLoader/Draco/KTX2(Basis) · CSS3DRenderer propio · **Howler** (sprite único) + WebAudio BiquadFilter · SVG.js · Tweakpane (solo `?debug`). |
| **Tipografías** | **Neue Montreal Regular** (Pangram Pangram, solo 400) y **Saol Display Light + Light Italic** (Schick Toikka); `html{font-size:clamp(14px,1vw,38px)}` y todo en rem. |
| **Paleta (HEX)** | `#212121` offblack · `#efded9` rosa polvo (fondo Enter/loader) · `#f1edeb` panel de menú · `#ffffff` píldoras/círculos · `#424242` texto del preloader · `#d6d6d6` activo de menú · `#e7e7e7` / `#cacaca` chips · `#353535` titular WebGL · `#050505` fondo `/world` · acentos de ilustración `#ff4e1b`, `#f8d8d8`. Escena 3D: rosa yeso `#dbaacc`→`#e0cfcf`, agua `#e2e5f6`, lila de colinas. |
| **Firma de movimiento** | Cámara única que viaja entre salas con transiciones por shader (zoom-through 3 s `power4.inOut`), paralaje de mouse con lerp 0.075, aberración cromática que se asienta (5 → 0.4 en 1.5 s), reveal del titular por ruido con tinte iridiscente guiado por una simulación de fluido, cursor óvalo con squeeze que se vuelve píldora sobre los links, y letras que ruedan de sans a Saol italic en hover. |
| **Páginas analizadas** | `/`, `/projects/`, `/contact/`, `/world/`, `/projects/blue-yard/`, menú abierto (desktop y móvil), preloader. No abiertas: los otros 25 casos de estudio, `2025.unseen.co`, `/ai-seo-test-page/`. |
| **Complejidad de réplica** | **5/5.** Requiere pipeline 3D completo (modelos GLB Draco con texturas KTX2 horneadas, agua con reflexión planar, simulación de fluido GPGPU, boids, post-proceso propio, render targets para transiciones), texto SDF sincronizado con el DOM (dom2webgl), audio con filtros y un router SPA con ~10 transiciones distintas. La UI DOM (botones, menú, cursor) es de complejidad 3/5; lo 3D y los shaders son lo que lo lleva a 5. |

---

## 1. Concepto, dirección de arte y voz

**Concepto.** Un estudio que vende "lo inesperado" se presenta como un lugar al que se entra, no como una página. La metáfora es una **galería/arquitectura surreal** (arcos, escaleras, agua, una esfera perlada) recorrida por una sola cámara. Entre salas la imagen se "atraviesa" con shaders; el DOM se limita a una piel mínima (logo, nav, botones, textos de contacto). Todo el contenido narrativo (titular, descripciones de proyecto) vive en WebGL.

**Personalidad.** Onírica, táctil, serena, ligeramente lúdica:
- **Contraste tipográfico editorial**: grotesca neo-suiza (Neue Montreal) + serif display itálica de alto contraste (Saol Display Light Italic) como "momento de énfasis" (primera línea del titular, "Say hello", estado hover y activo de la navegación, "PROJECTS/" y "DIGITAL" en los casos de estudio).
- **Cinematografía**: grano animado de ~7 %, aberración cromática espectral en bordes, viñeta casi nula, profundidad por niebla (`shots/desktop-after-overlays.jpg`).
- **Humor**: preloader con cubo de letras, ojos de caricatura que siguen el mouse y se vuelven corazón en hover del botón Enter, y favicon que cambia a ojos con la pestaña oculta [C].
- **Retro-cine solo en `/world`**: fondo `#050505`, grano fuerte, scanlines, glitch RGB y mano pixelada como cursor.

**Qué lo hace memorable.**
1. La sala rosa con agua y el titular `A BRAND, DIGITAL & MOTION STUDIO / Creating the / unexpected`: serif itálica sobre sans, con un tinte iridiscente que reacciona al mouse (`probes/p1-home/exit-03.jpg`).
2. Una sola cámara viaja entre hero → sala blanca de proyectos → sala del sillón → mundo negro, sin cortes.
3. Microinteracciones de UI uniformes: texto que rueda letra por letra a Saol italic, píldora-cursor que abraza el link, botones con borde SVG que se redibuja.
4. Sonido con opt-in explícito ("Enter" vs "Enter without audio") y música que se "sumerge" con un filtro lowpass al entrar a proyectos.

**Voz y copy.** Inglés británico (`lang="en-GB"`), frases cortas, seguras y cálidas, sin jerga corporativa. Titulares en sentence case; microcopy en MAYÚSCULAS pequeñas. Copy real (≤15 palabras por cita):
- Eyebrow + titular (WebGL): "A BRAND, DIGITAL & MOTION STUDIO" / "Creating the" / "unexpected".
- Preloader: "Unseen Studio®" y tagline de 3 líneas: "A brand, digital and motion studio creating / refreshingly unexpected ideas and striking visuals / that help bold brands cut through the noise." (`raw.html`).
- CTAs: "Enter", "Enter without audio", "View our work", "Our 2025 Wrapped", "New Business", "General", "View project".
- Contacto: "Say hello" / "WE LOOK FORWARD TO HEARING FROM YOU".
- Mundo: "Drag to explore our world". Proyectos: "Selected Projects"; cada tarjeta lleva nombre + servicios ("Portfolio Website, Immersive Experience", "Website Design", "Marketing Website", "Digital").
- Caso de estudio: etiquetas PROJECT OVERVIEW / SERVICES / DATE / CLIENT / LOCATION.

---

## 2. Arquitectura de información y navegación

**Tipo de sitio:** SPA híbrida. WordPress entrega HTML completo (SSR, Yoast) y **Highway** hace fetch de la página siguiente e intercambia solo `[data-router-view]`; el canvas, el header, el cursor y el audio persisten (`raw.html` → `data-router-wrapper`/`data-router-view`; `motion.json → transition.spa = true`) [C]. A nivel de URL es multipágina; a nivel de experiencia es una sola pantalla.

**Mapa del sitio** (`links.json`, `extra/p.xml`, `extra/pr.xml`):

| Ruta | `data-router-view` | Contenido |
|---|---|---|
| `/` | `homeContact` | Escena rosa + titular WebGL + "View our work" |
| `/contact/` | `homeContact` (misma vista, cámara en `cameraPathProgress` 0) | "Say hello", New Business/General, mail, direcciones |
| `/projects/` | `projects` | "Selected Projects", filtros con conteos, cuadrícula 2 col de tarjetas WebGL (20 proyectos) |
| `/projects/{slug}/` | `project` | Plantilla de caso (`body.project-template-default`); **26 URLs en `project-sitemap.xml`** (shape-studio, asaro, contra, dreamscapes, blue-yard, allies-of-skin, lewa-house, superlist, letter, dala, seascape-survey, kikk-2024-brand-identity, robco-3d-motion, hiring-calculator, crosswire, quai-network, blueyard-capital, true, blue-marine-foundation, nikolas-type, walk-with-whales, cult-of-the-north, clou, organimo, illoca) |
| `/world/` | `world` (`body.dark`) | Esfera wireframe + polaroids/imágenes arrastrables |
| `https://2025.unseen.co/` | externo | "Our 2025 Wrapped" (retrospectiva anual, no explorado) |
| `/ai-seo-test-page/` | `seo` | En sitemap, fuera de la navegación [NV] |

Renderers de Highway: `default, homeContact, projects, project, world, notFound, ktxPreview, seo` (`theme.js`) [C]. Algunos proyectos son **externos**: `isExternal` → `window.open(url,"_blank")` en lugar de `Highway.redirect(url,"toProject")` (por eso el clic en la tarjeta Hubtown del sondeo no navegó) [C].

**Navegación principal (header desktop):** `Index · Projects · Contact` + botón circular de menú (dos puntos). El estado activo se marca con la versión Saol Display Italic del texto. **Menú desplegable** (panel derecho): `01 Index`, `02 Projects`, `03 Contact`, `04 World`.
**Persistentes (fixed):** botón de sonido (abajo-izq), CTA "Our 2025 Wrapped" (solo home y proyectos), botón globo "World" (abajo-centro, solo ≥768 px), "©2026" (abajo-der).
**Footer:** no hay bloque de página; `div.footer` tiene alto 0 y aloja los elementos fixed. Contacto y redes viven en el panel del menú y en `/contact`.
**Redes** (`outline-hero.txt`): twitter.com/uns__nstudio, instagram.com/uns__nstudio, linkedin.com/company/un-seen-studio, dribbble.com/unseenstudio, Behance. Contacto: `projects@unseen.co`, `hello@unseen.co`, tel. (+44) 0117 922 6892.
**Jerarquía:** (1) experiencia inmersiva → (2) trabajo → (3) contacto → (4) extras lúdicos (World, Wrapped).
**Formularios / newsletter / cookies:** no hay formularios (solo `mailto:`/`tel:`). **No existe banner de cookies** en el DOM, CSS ni JS renderizados (0 coincidencias; las únicas "cookie" son parámetros de trackers) pese a cargar GA4, Demandbase y otros trackers [C en la captura; puede variar por región].

---

## 3. Recorrido de la home, sección por sección

La home es una **secuencia de estados**, no de bloques con scroll. Se documentan en el orden en que los ve el usuario. Referencia temporal: tiempos de intro ±300 ms y dependientes de red (DCL 5.05 s, load 10.0 s en la captura); los tiempos de GSAP salen del código y son exactos.

### 3.1 Preloader "cubo de letras + cortina rosa" (0 – ~4.2 s)
- **Captura de referencia:** `sheet-intro.jpg`, `shots/desktop-intro-00400ms … 04200ms.jpg`, `shots/mobile-intro-01000ms … 09000ms.jpg`.
- **Propósito:** cargar ~7 MB de assets (`network.json → perf.transferKB = 7138`) con identidad de marca. El progreso real controla la cortina.
- **Contenido/copy:** cubo con letras U N S E N E; "UNSEEN STUDIO®"; tagline de 3 líneas (ver sección 1).
- **Layout** (`raw.html`, CSS inline): `.loader` fixed 100%×100%, `z-index:12000`, flex centrado, **fondo `#212121`**, `color:#424242`, `font-family:Neue Montreal`. `.loader__inner` en columna. Cubo `.loader__box` de **8rem×8rem** (115 px a 1440) con `transform-style:preserve-3d`, 6 caras `div` con `font-size:4rem`, `padding:5rem`, fondo `#212121`, transformadas `rotateY(0)/rotateY(-90deg)/rotateX(-90deg) rotate(-90deg)/rotateX(180deg) rotate(-90deg)/rotateX(90deg)/rotateY(90deg) rotate(90deg)` + `translateZ(4rem)`. La **perspectiva (`32rem`) está en el wrapper `.loader__wrap`** (`position:absolute; top:-9rem; z-index:-1`), no en el cubo.
- **Tipografía:** título `1.125rem` (16.2 px) uppercase, `letter-spacing:-.025rem` (−0.36 px), line-height 24.3 px; tagline `1rem` (14.4 px), line-height 1.15 (16.56 px), mismo tracking, `margin-bottom:1.75rem`. Móvil: 15.75 px / 14 px.
- **Color:** todo `#424242` sobre `#212121` (estado "apagado", contraste ≈ 1.6:1; es decorativo y temporal).
- **Interacción y animación:**
  - `.loader--animate .loader__box{animation:loader 4s cubic-bezier(.34,1.56,.64,1) infinite}` con keyframes en 7 pasos (0, 16.6, 33.3, 50, 66.6, 83.3, 100 %) que encadenan `rotateY(90deg)`, `rotate(90deg)`, `rotateY(180deg)`, `rotateX(-90deg)`, `rotateY(270deg)`, `rotateX(90deg)`; el overshoot de la curva da un "rebote" en cada giro [C] (`css-analysis.json → keyframes`).
  - Una **segunda capa rosa** `.loader__progress` (`background:#efded9`, `overflow:hidden`, `transform:translateY(100%)`, `transition:transform 1s ease-out`) contiene un hijo con el cubo clonado en rosa (`.loader__box--pink`, caras `#efded9`) y las ojos; el hijo parte en `translateY(-100%)` (contra-movimiento) para que el contenido no se mueva mientras la cortina sube. JS: `gsap.set(progress,{y:(100-pct)+'%'})` y `progressInner{y:-(100-pct)+'%'}` throttled a 150 ms.
  - Frames medidos: 0.4 s fondo oscuro, letras "N U" tenues; 1.0 s cortina ≈ 5 % inferior; 1.8 s ≈ 85 % (texto pasa a `#212121`); 2.8 s ≈ 97 %; 4.2 s 100 % rosa con cubo en la cara "U".
  - Segundo loader `.naked-loader` (blanco o color del proyecto, `z-index:39`, texto "(Loading)" uppercase 18.72 px `#424242`) para transiciones de ruta lentas (>500 ms).

### 3.2 Pantalla "Enter" (≈ 6 s en adelante; espera clic)
- **Captura de referencia:** `shots/desktop-intro-06000ms.jpg`, `desktop-intro-08500ms.jpg`, `desktop-intro-11500ms.jpg`; móvil `mobile-intro-09000ms.jpg` (en móvil el botón aún no aparece a los 9 s: red más lenta).
- **Propósito:** pedir un gesto de usuario para desbloquear audio (política autoplay) y ofrecer salida sin sonido. La salida del loader **no la dispara el evento `load`** sino el clic [C].
- **Contenido:** ojos SVG, "UNSEEN STUDIO®", tagline, botón **Enter**, enlace **"ENTER WITHOUT AUDIO"**.
- **Layout (1440×900):** fondo plano `#efded9`. Columna centrada: ojos (contenedor `12.8rem`/`14.4rem` de ancho a ≥768, `top:-10.5rem`; el SVG tiene viewBox 311.3×233.3, los ojos visibles ocupan ≈ 110–120 px de ancho) → título (656,398) → tagline (≈285 px de ancho) → botón Enter (`.btn--fill.btn--light`, pastilla blanca ≈ 169×67 a escala ×1.6, texto `#212121`, icono ↘) → abajo, `bottom:4rem`, el enlace sin audio.
- **Tipografía:** Neue Montreal. "Enter without audio": `.7rem` (10.08 px), peso 500, uppercase, color `#000`, subrayado de 1 px formado por **dos `span` de 50 %** que se separan ±101 % en hover (`transition:transform .2s ease-out`).
- **Color:** fondo `#efded9` (≈ 98 % del área), texto `#212121`. Ojos: blanco `#FFF`, trazo `#000` 3 px, párpados `#F8D8D8`, corazón `#FF4E1B`. Los dos ojos son **asimétricos** (elipses de distinto tamaño, rotadas) para dar carácter.
- **Animación (theme.js, clase `PageLoader`):**
  1. `onAssetsLoaded`: progreso = 100 %; `loaderBox` → `scale:0, autoAlpha:0, .5s power2.out, delay .5`; botón Enter y link sin audio → `autoAlpha:1, .5s power2.inOut, delay .5`.
  2. `showEyes`: párpados `power3.out .5s`; el SVG escala 0→1 en **1 s `Elastic.easeOut.config(.5,.4)`**.
  3. Pupilas siguen el cursor (`translate3d` con `interpolate(current,target,0.1)` por frame); la **apertura del párpado depende de la distancia mouse↔botón** (suavizada con 0.09). En touch hacen un loop de 3 s (abajo, centro, párpados cerrados .8 s, abiertos).
  4. Hover en Enter: pupilas a `scale .2` y aparece un **corazón `#FF4E1B`** (`Elastic.easeOut.config(.5,.3)`, .3 s); al salir hay 200 ms de gracia.
  5. Clic: `Audio.muteAll(false|true)` y `hide()`.
  6. `hide()` — timeline `expo.inOut`: ojos `opacity 0` .5 s; `loader autoAlpha 0` **1 s**; `progressInner autoAlpha 0` .8 s y `scale 1.8` 1.1 s.
  7. `?skiploader` salta el loader (útil para desarrollo).
- Extra: con la pestaña oculta el **favicon cambia a unos ojos** (`visibilitychange`) [C].

### 3.3 Hero: sala rosa con titular en WebGL
- **Captura de referencia:** `shots/desktop-after-overlays.jpg`, `desktop-hero.jpg`, `desktop1920-top.jpg`, `probes/p1-home/exit-03.jpg` (titular a medio revelar), `sheet-scroll-a.jpg`.
- **Propósito:** declarar la propuesta ("lo inesperado") y empujar a "View our work".
- **Contenido/copy:** eyebrow `A BRAND, DIGITAL & MOTION STUDIO`, `Creating the`, `unexpected`; CTA `View our work ↘`.
- **Medios:** `canvas#gl` 1440×900 fixed (`z-index:40`, `pointer-events:none`; `div.fixed.fill.w-1/1`). Escena de Home/Contact (`theme.js` clase `ws`): `room-1.glb`, `room-2.glb`, `rocks.glb`, `land-group.glb`, `grass-simple.glb`, `table-3.glb`, `chair.glb`, `pillows.glb`, `objectsData.glb` (nodos de cámara), texturas KTX2 horneadas con `MeshBasicMaterial` (sin luces dinámicas); esfera nacarada con matcap (`pearl-matcap.ktx2`); **agua** = plano con reflexión planar y distorsión por fluido (`uColor #E2E5F6`, `uDistortionAmount .013`, `uReflectionIntensity .24`); pasto instanciado (5 000 / 15 000 / 25 000 hojas según móvil / ≥768 / ≥1024; base `#DBAACC`, niebla `#E0CFCF`); 300 partículas billboard (polen).
- **Layout del titular** (1440): bloque centrado ≈ 480–965 px de ancho (≈ 34 % del viewport; escala con él: a 1920 ≈ 640 px), alto ≈ 20 %. Eyebrow y≈310; "Creating the" y≈400; "unexpected" y≈470; CTA y 531–565. Separaciones: eyebrow→línea 1 ≈ 25 px, línea 1→2 ≈ 40 px, →CTA ≈ 55 px [P, medido de captura ±5 px].
- **Tipografía:** renderizada con **troika-three-text** (`sdfGlyphSize:128`, fuentes `.woff`): línea 1 **Saol Display Light Italic** ≈ 80 px visuales, `letterSpacing:-.04` (em); línea 2 **Neue Montreal Regular** ≈ 80 px; eyebrow Neue Montreal ≈ 14 px uppercase. Los ≈ 80 px son medida visual, no valor CSS [P]. En el DOM solo hay un `<h1>Home</h1>` de 28.8 px / 700, `color:#000`, colapsado (1440×43) — sin contenido real para lectores de pantalla ni SEO.
- **Color:** color base del texto GL `#353535` (3487029) con **tinte iridiscente** por shader: `uTextColor1..4 = #FFFFFF #EECFFF #B5BBFF #F4E0FF`, que aparece donde pasa el mouse (el fluido empuja y colorea los glifos). Escena: rosa yeso ≈ `#d9a9a0`–`#ecc9c0` (muestreo visual [P]), lila de colinas, cielo azul-lavanda, agua gris-malva.
- **CTA "View our work":** `a.btn--regular.btn--fill.btn--light`, 138×34 px, fondo `#fff`, texto `#212121` 15.12 px, icono ↘ 7×9 px, `padding calc(.8rem - 2px) 1.5rem` (9.5 / 21.6 px), radio 1.5rem. Es un elemento **CSS3D** anclado a la escena (`new CSS3DObject(viewProjectsBtn)`), por eso se mueve con el paralaje de cámara. En móvil: 140×40 (la primera captura móvil lo muestra negro, las siguientes blanco: estado intermedio sin resolver [NV]).
- **Interacción y animación:** tras ocultar el loader (`PageLoader.hiddenPromise`) `onEnterCompleted` ejecuta `Navigation.showNavItems()`, `Cursor.enable()`, `ScrollAnimations.enable()`; `screenFxPass.u_maxDistort` **5 → 0.4 en 1.5 s `power2.out`** (entra con aberración cromática fortísima que se asienta); `cameraTranslateZ` **0.05 → 0 en 2 s `power4.out`** (dolly-in); `homeTextMesh.uProgress` **0 → 1 en 4 s `power4.out`** mientras el fluido del texto barre una diagonal `(0,1)→(1,0)` (reveal por ruido desde la esquina superior izquierda); el botón hace `autoAlpha 0→1 power2.out`. Después: paralaje de cámara por mouse (lerp 0.075 y 0.02), brownian motion, ondas del agua y ripples por el mouse, polen flotante. **El scroll no hace nada** (28/28 capturas idénticas). Hover en "View our work": cámara `cameraTranslateZ → −0.005` (2 s `power2.out`), un empuje sutil.
- **Responsive 1920:** idéntica composición ×1.33 (`html` 19.2 px).

### 3.4 Capa de UI fija: header, sonido, CTA, globo, ©
- **Captura de referencia:** `sheet-hover.jpg`, `shots/desktop-hover-0…3`, `probes/projects/menu-desktop.jpg`.
- **Header** (`header.header.fixed`): 1440×82, `padding 14.4px 28.8px`, `z-index:80`, transparente sin blur. Logo SVG `unseen studio®` 190×24 px a la izquierda (`height:1.7rem; width:13.2rem; fill:#212121`, sin hover animado). Nav `Index · Projects · Contact` (Neue Montreal 17.28 px, `#212121`, padding 2.16×10.8 px, `color .5s ease-out`) + botón de menú (círculo blanco 39 px, hit area 53 px).
- **Mute global** (abajo-izq, `bottom:1.5rem; left:1.5rem` con margen −.5rem → desde 2rem en ≥768): círculo blanco con **5 barras** de ecualizador (icono .98rem, trazo `#212121`, `transform-origin:50% 100%`; escalas base `[.4,.3,1,.8,.6]`). Al estar muteado el círculo se vuelve `#212121` con una línea punteada ("·····"; visible en `probes/projects/proj-0.jpg` porque la captura entró "sin audio").
- **CTA "Our 2025 Wrapped"** (`.footer__cta`, `left:2rem; bottom:1.5rem`): píldora 170×37 `btn--border btn--light`, borde 1 px blanco y texto blanco; en hover pasa a borde y texto `#212121` (`desktop-hover-3-a/b.jpg`). Solo en home y proyectos; en móvil se centra y ensancha (356×36, `left:28; right:28`). Contraste débil: blanco sobre escena clara ≈ 2–3:1.
- **Globo "World"** (abajo-centro, `.world-btn`, `display:none` bajo 768 px): círculo blanco con globo wireframe 21×21; en hover aparecen "UNSEEN" a la izquierda y "WORLD" a la derecha (`probes/p4-case/in-07.jpg`).
- **©2026:** `.footer__cr` 14.4 px `#212121`, abajo-der; pasa a blanco en `/world` y casos oscuros.
- **Z-index:** loader 12000 > cursor 11000 > asscrollbar 900 > header 80 > menu 70 > mute 60 > CTA/world/©/filtros 50 > canvas 40 > naked-loader 39.

### 3.5 Menú overlay (panel derecho)
- **Captura de referencia:** `probes/projects/menu-desktop.jpg`, `probes/p5-menu/open-03.jpg`, `shots/mobile-menu-0250ms/1150ms.jpg`.
- **Propósito:** navegación principal + contacto + redes.
- **Contenido:** `01 Index`, `02 Projects`, `03 Contact`, `04 World 🌐`; abajo-izq `projects@unseen.co` y `(+44) 0117 922 6892`; abajo-der `TWITTER / INSTAGRAM / LINKEDIN / DRIBBBLE / BEHANCE` apiladas.
- **Layout:** `div.menu` fixed, `max-width:41rem` (**590 px a 1440; 787 px a 1920** — es rem, no porcentaje), desde la derecha (`translateX(100%) → 0`); `.menu__inner` `background:#f1edeb`, `padding:8.3rem 0 8.3rem 6.25rem` (≥768); en móvil `width:100%` y `padding:8.3rem 1rem`. Lista vertical de ítems de `6.25rem` (90 px) con line-height 90 px y `margin-bottom:1rem`. Número `01–04` en superíndice (Neue Montreal 1.3rem, `padding-top:1.2rem`). El panel **no empuja** la escena: la cámara home se desplaza y el titular queda recortado por el panel.
- **Tipografía/color:** ítems en **Saol Display** 90 px `#212121 !important`; el ítem **activo** cambia a **Neue Montreal sans** `#d6d6d6` con subrayado de 7 px (`.menu__underline`) y `margin-bottom:.4rem` (contraste ≈ 1.25:1, decorativo). Footer del menú: `bottom:2.5rem; padding:0 3rem`, mail/teléfono 14.4 px, redes 10.08 px uppercase con flecha `⮡` que aparece en hover.
- **Interacción:** el botón pasa a círculo `#212121` con ✕ blanca (`rotate(-50deg) scale(1e-5)` → normal). Cada carácter está en un `div` (`SplitText type:"chars"`, `js-menu-chars`, capa gemela `js-menu-hover-chars` en Saol italic). Apertura: letras con `scaleX 0→1` escalonadas (visible en `mobile-menu-0250ms.jpg`); sonido `menu_swoosh` 100 ms después. Hover de ítem: cada carácter `scaleX 1→0` y su gemelo cursivo `0→1`, `expo.inOut`, `.6 s`, stagger `.03`; el número se desplaza `x:100%`; el icono del globo de "World" (`.menu__world`, CSS inicial `opacity:0; transform:scaleX(0)`, revelado por el timeline de apertura) se mueve `x 40% y −40% scaleX −1`; sonido `navlinks_hover`. Cierre: `menu_close` a los 400 ms.
- **Móvil:** pantalla completa `#f1edeb` (412 px), logo centrado y ✕ visibles, lista centrada con ítems ≈ 87 px; mail+teléfono a la izquierda (x≈42), redes a la derecha (x≈306).

### 3.6 Sala de contacto (destino de "Contact"; misma vista que la home)
- **Captura de referencia:** `probes/inner/contact.jpg`, `contact-nb.jpg`, `tocontact-00…03.jpg`.
- **Propósito:** conversión. Misma vista `homeContact`: la cámara recorre el `CatmullRomCurve3` (`cameraPathProgress` 1 → 0 en 3 s `power4.inOut`) hasta la sala con columnas rosas, plataforma crema con **sillón concha rosa, mesita azul y dos cojines**, arco con escalera y agua.
- **Contenido (DOM real dentro de CSS3D, `js-contact-content`, ≈ 407 px de ancho):** columna izq. alineada a la derecha: **"Say hello"** + "WE LOOK FORWARD / TO HEARING FROM YOU". Columna der.: botones **New Business** (relleno blanco, activo) y **General** (`btn--border btn--dark`), enlace grande `projects@unseen.co` (28.8 px, peso 300, flecha `⮡`). Al conmutar a General el texto se re-escribe carácter a carácter a `hello@unseen.co` y aparecen dos direcciones: **Bristol** (35a Colston Avenue, BS1 4TT, confirmada en `raw.html`) y **London** (90 Paul Street, EC2A 4NE, reconstruida del outline [P]).
- **Tipografía:** "Say hello" Saol Display Italic **86.4 px** (6rem), line-height 77.76 px (0.9), tracking −1.44 px (−0.1rem), `#000`; subtítulo 12.96 px uppercase, line-height 16.85 px; dirección 17.28 px / 22.46 px; etiquetas de ciudad 11.52 px uppercase. Móvil: "Say hello" 70 px (5rem), columnas apiladas (`flex-column flex-row@sm`), texto centrado.
- **Medidas:** separación entre columnas ≈ 28 px, entre botones 10 px. Botón borde oscuro: `--text:#212121; --hoverText:#fff; --hoverFill:#fff; --border:#212121; --hoverBorder:#fff`.
- **Animación:** el titular hace `uOpacity → 0` (1 s `expo.out`); el bloque entra con `.js-reveal-anim` (stagger .04 s, 1 s `power2.out`); audio `contact_swoosh`. Nav "Contact" queda en cursiva.

### 3.7 "Footer" y cierre
No hay footer de página. Los elementos fixed de 3.4 hacen de footer; el cierre real del recorrido es el botón del mundo y el CTA "Our 2025 Wrapped". En casos de estudio el footer es un plano WebGL de "siguiente proyecto" (sección 11.4).

---

## 4. Layout, grid y espaciado

- **Sin grid de 12 columnas en la UI.** El DOM es mínimo; la composición es **centrada y absoluta**, anclada a los bordes con offsets constantes. ≈ 70 % del viewport es escena sin texto.
- **Unidad base:** `html{font-size:clamp(14px,1vw,38px)}` → 14 px bajo 1400 px, 14.4 px a 1440, 19.2 px a 1920 (`fluid-type.json`, `css-analysis.clampExamples`). Todo el CSS está en `rem` (1 874 usos, `css-analysis.units`), por lo que el UI escala linealmente a partir de 1400 px y es **constante** por debajo. `vw` 80 usos, `vh` 20 (var `--vh`).
- **Márgenes de borde:** header `padding:1rem 2rem` (14.4/28.8 px); fixed inferiores `left/right/bottom: 2rem` (28.8 px) en ≥768 y `1.5rem` en móvil; mute `bottom:1.5rem; left:1.5rem; margin:-.5rem` para alinear el círculo con el margen visual.
- **Contenedor genérico:** `.container{max-width:80rem; padding:0 1rem}` (→ `2rem` en ≥768), casi sin uso porque la UI es fixed.
- **Cuadrícula de `/projects/`:** 2 columnas de tarjetas WebGL; cada tarjeta ≈ 560 px de ancho (x 155–720 y 760–1315), **gutter ≈ 38 px**, margen exterior ≈ 155 px (10.7 %), imagen ≈ 290 px de alto (ratio ≈ 1.9:1; miniaturas WP `…-1024x538.jpg`), pie (título + servicios + flecha ↘ + línea de 1 px) ≈ 60 px, paso vertical ≈ 375 px [medido de `probes/projects/proj-0.jpg`, ±5 px]. Altura virtual `projectsHeight`; sin radios (0 px).
- **Filtros:** barra centrada fija, `top:72px` (5rem), ancho 373 px (x 534–907), alto 34 px.
- **Plantilla de caso:** texto en dos columnas asimétricas dentro de un margen ≈ 173 px; imágenes de 1140 px de ancho (x 150–1290) y sliders libres (`probes/p4-case/in-07.jpg`, `mid.jpg`).
- **Breakpoints** (`css-analysis.mediaQueries`; todos mobile-first): `min-width:768px` (121 reglas, "@sm", el principal), `1366px` (55, "lg"), `1024px` (45, "@md"), `414px` (15, "xs"), `1921px` (15, "xlg"). JS equivalente: `matchMedia` xs ≤415, sm ≥768, md ≥1024, lg ≥1366, xlg ≥1921. Utilidades tipo Tailwind con sufijo `@sm`/`@md` (`t-6@sm`, `d-none@md`, `flex-row@sm`).
- **Ritmo vertical:** no aplica a la home (una pantalla). Menú: ítems de 90 px con `margin-bottom:1rem`.
- **Alineaciones:** header logo izq / nav der; fixed inferiores izq (mute + CTA) / centro (globo) / der (©); hero y loader sobre el eje central.
- **Espaciado recurrente (rem):** .35, .55, .8, 1, 1.5, 1.75, 2, 2.5, 3, 5, 6.25, 8.3.

---

## 5. Tipografía

**Familias** (`hero.json → fonts`, `network.json → fonts`, `css-analysis.fontFaces`) [C]:

| Familia | Rol | Archivos | Notas |
|---|---|---|---|
| **Neue Montreal** (Pangram Pangram, comercial) | UI, titulares secundarios, botones, microcopy, titular del hero (línea 2), casos de estudio | `/wp-content/themes/unseen/resources/assets/fonts/NeueMontreal-Regular.woff2` (+ `.woff`) | Solo peso 400 cargado; 300/500/700 son simulados por el navegador (`font-weight:300` en el enlace de contacto, 700 en el `h1` oculto, 500 en "Enter without audio"). |
| **Saol Display** (Schick Toikka, comercial) | Serif de énfasis: "Creating the", "Say hello", hover y activo de nav, ítems de menú, "PROJECTS/" y "DIGITAL" en casos | `SaolDisplay-Light.woff2`, `SaolDisplay-LightItalic.woff2` (+ `.woff`) | Declarada `font-weight:400` (los archivos son Light). La **itálica domina**. |

Fallbacks: `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif` / `Georgia, Cambria, "Times New Roman", serif`. `font-display` no declarado (auto), tapado por el preloader. Los `.woff` los consume troika para generar los SDF del texto WebGL (`sdfGlyphSize:128`).

**Escala completa** (rem = 14.4 px a 1440; 14 px en móvil 412):

| Rol | Familia / estilo | Desktop 1440 | Móvil 412 | line-height | letter-spacing | peso | color |
|---|---|---|---|---|---|---|---|
| Titular hero línea 1 "Creating the" (WebGL) | Saol Display Light Italic | ≈ 80 px visual [P] | ≈ 52 px visual | ≈ 0.9 | −0.04 em (shader) | 300 | `#353535` + tinte |
| Titular hero línea 2 "unexpected" (WebGL) | Neue Montreal | ≈ 80 px | ≈ 52 px | ≈ 0.9 | apretado | 400 | `#353535` |
| Eyebrow (WebGL) | Neue Montreal | ≈ 14 px uppercase | ≈ 8 px | — | normal | 400 | `#353535` |
| "Say hello" | Saol Display It | **86.4 px** (6rem) | **70 px** (5rem) | 77.76 / 63 px (0.9) | −1.44 px (−.1rem) | 400 | `#000` |
| H1 "Selected Projects" | Neue Montreal | **57.6 px** (4rem) | oculto (aparece "Filter") | 69.12 px (1.2) | −1.152 px (−.02em) | 400 | `#212121` |
| Ítem de menú | Saol Display (activo: Neue Montreal) | **90 px** (6.25rem) | 87.5 px | 90 px (1:1) | −.1rem | 400 | `#212121` / activo `#d6d6d6` |
| Número de menú 01–04 | Neue Montreal | 18.72 px (1.3rem) | 18.2 px | 1:1 | normal | 400 | `#212121` / `#d6d6d6` |
| Enlace de contacto grande | Neue Montreal | 28.8 px (t-2) | 28 px | 28.8 / 31.7 px | normal | **300** | `#212121` |
| Dirección contacto | Neue Montreal | 17.28 px (1.2rem) | 16.8 px | 22.46 px | normal | 400 | `#000` |
| Ciudad (Bristol/London) | Neue Montreal | 11.52 px (.8rem) | 14 px | 17.28 px | normal | 400 uppercase | `#000` |
| Subtítulo "we look forward…" | Neue Montreal | 12.96 px (.9rem) | 12.6 px | 16.85 px | normal | 400 uppercase | `#000` |
| Nav header | Neue Montreal; hover Saol It 18.72 px (lh .9) | 17.28 px (1.2rem) | oculto | 19 px (1.1) | normal | 400 | `#212121` |
| `.btn__text` | Neue Montreal | 15.12 px (1.05rem) | 14.7 px | 12.96 px (.9rem) | normal | 400 | `#212121` / `#fff` |
| Filtros de proyecto | Neue Montreal | 11.52 px | 19.25 px ("Filter") | 11.52 px | −.324 px | 400 | `#212121` (activo `#faf6f4`) |
| Contadores de filtro | Neue Montreal | 9 px (.625rem) | 8.75 px | 9 px | −.324 px | 400 | igual |
| Título / servicios de tarjeta (canvas 2D → textura) | Neue Montreal 600/400, 26 px en canvas 820×74 | ≈ 17–19 px | — | — | −.02 em | 600 / 400 | `#212121` |
| Loader título "UNSEEN STUDIO®" | Neue Montreal | 16.2 px (1.125rem) | 15.75 px | 24.3 px | −.36 px | 400 uppercase | `#424242` |
| Loader tagline | Neue Montreal | 14.4 px (1rem) | 14 px | 16.56 px (1.15) | −.36 px | 400 | `#424242` |
| "(Loading)" naked-loader | Neue Montreal | 18.72 px | 18.2 px | 1:1 | normal | 400 uppercase | `#424242` |
| "Enter without audio" | Neue Montreal | 10.08 px (.7rem) | 9.8 px | 15.12 px | normal | **500** uppercase | `#000` |
| Redes (menú) | Neue Montreal | 10.08 px | 9.8 px | 15.12 px | normal | 400 uppercase | `#212121` |
| Cursor "Click & Hold" | Neue Montreal | 7.2 px (.5rem) | — | 10.8 px | normal | 400 uppercase | `#212121` |
| Caso: "PROJECTS/" | Saol Display It uppercase (WebGL) | ≈ 85 px visual | — | — | — | 300 | `#fff` |
| Caso: "BLUEYARD", "IMMERSIVE" | Neue Montreal uppercase (WebGL) | ≈ 85 px visual | — | — | — | 400 | `#fff` |
| Caso: párrafo overview | Neue Montreal (WebGL) | ≈ 28 px visual | — | ≈ 37 px | — | 400 | `#fff` |
| Caso: etiquetas y metadatos | Neue Montreal | ≈ 11 px uppercase / ≈ 17 px | — | — | — | 400 | `#fff` |
| `/world` "UNSEEN" + "WORLD" (WebGL) | Neue Montreal / Saol It | ≈ 100 px | ≈ 56 px | ≈ 1 | −.04 em | 400 | `#fff` |
| "Drag to explore our world" | Neue Montreal | 14.4 px | 14 px | 21.6 px | normal | 400 | `#fff` |

**Tipografía fluida** (`fluid-type.json`): `html` = 14 px a 768 y 1024, 14.4 a 1440, 19.2 a 1920. h2 "Say hello": 84 px a 768/1024, 86.4 a 1440, 115.2 a 1920; h1 oculto 28 → 38.4 px; `p` 14 → 19.2 px. No es fluida por debajo de 1400 px (suelo del `clamp`); por encima crece 1 vw.

**Detalles:**
- Par sans/serif: sans para información; serif itálica solo para "énfasis emocional" (línea 1 del titular, "Say hello", hover/activo de nav, hover de menú).
- **Tracking:** negativo en displays (−.1rem, −.02em, −.04em en WebGL), 0 en cuerpo, −.025rem en loader.
- **Texto dividido en letras** (`js-nav-item-chars`, `js-menu-chars`, `js-content-toggle-chars`): `margin:0 -.2rem; padding:0 .2rem` en cada `div` de carácter para no recortar cursivas/ascendentes.
- Mayúsculas solo en microcopy (eyebrow, ciudades, redes, loader, etiquetas de caso).
- `-webkit-text-stroke:.5px–1px #fff` en textos del mundo/clones [P]. Sin `font-feature-settings`, `font-variation-settings`, `text-wrap` ni `writing-mode`. `user-select:none` global salvo en la plantilla de proyecto. Un solo idioma.
- Glifo **⮡** (U+2BA1) como flecha decorativa de enlaces; en hover se desliza `.75rem` (`.arrow-link:hover > span{transform:translateX(.75rem)}`, `transition:transform 1s cubic-bezier(.16,1,.3,1)`).

**Alternativas gratuitas:**
- Neue Montreal → **Inter Tight** (400, tracking −.01em), **Instrument Sans** o **Hanken Grotesk** (forma más fiel) / **DM Sans**.
- Saol Display Light Italic → **Instrument Serif Italic** (la más cercana), **Cormorant Garamond Light Italic**, **Fraunces 300 italic** (opsz alto) o **Playfair Display Italic** (más pesada).

---

## 6. Color, superficies y texturas

**Paleta medida** (`hero.json → colors`, `all.css`, shaders del bundle):

| HEX | Rol | Uso / evidencia | Contraste |
|---|---|---|---|
| `#212121` | **Texto principal / offblack**, fondo del loader, relleno de botón oscuro, cursor, subrayados | 301 nodos de texto; `.loader{background:#212121}` | sobre `#efded9` 12.36:1 (AAA); sobre `#fff` 16.1:1 |
| `#efded9` | **Rosa polvo**: fondo Enter y cortina de progreso | 14 804 px²·peso, `.loader__progress` | `#212121` sobre él 12.36:1 |
| `#f1edeb` | Panel del menú (blanco cálido) | `.menu__inner` | `#212121` 13.84:1 |
| `#ffffff` | Píldoras, círculos (mute/menú/mundo), texto sobre oscuro, `::selection` fondo, fondo `naked-loader` | 13 842 | `#fff` sobre `#212121` 16.1:1 |
| `#424242` | Texto del preloader y "(Loading)" | 329 nodos | sobre `#212121` 1.6:1 (temporal/decorativo); sobre `#efded9` 7.7:1 |
| `#000000` | Textos de contacto, `h1` oculto, redes | 170 nodos | — |
| `#faf6f4` | Texto del chip de filtro activo | 5 nodos | sobre `#212121` 15:1 |
| `#d6d6d6` | Ítem/numero activo del menú y su subrayado | `.menu__nav-item.active` | sobre `#f1edeb` **1.25:1 (falla)** |
| `#e7e7e7` | Borde de chips de filtro | border | — |
| `#cacaca` | Hover de chip de filtro (fondo y borde) | `.project-filters__filter__button:hover` | `#212121` 9.8:1 |
| `#353535` | Color base del texto WebGL del hero (3487029) | `theme.js` clase `ws` | sobre rosa ≈ 8:1 |
| `#FFFFFF #EECFFF #B5BBFF #F4E0FF` | Gradiente iridiscente del titular (`uTextColor1..4`) | shader #33 | — |
| `#E2E5F6` | Agua (`uColor`) | shader #31 | — |
| `#DBAACC` / `#E0CFCF` | Base del pasto/suelo y niebla de la home | shaders 12–13, 25 | — |
| `#E5E5E5` | Niebla de la sala de proyectos | `fogColor` projects | — |
| `#050505` | Fondo de `/world` (328965) | `body.dark` | `#fff` 20.4:1 |
| `#ff4e1b` | Corazón de los ojos (acento naranja) | SVG `.eyes-st4` | — |
| `#f8d8d8` | Párpados de los ojos | SVG `.eyes-st3` | — |
| `#040404`, `#6d6d6d`, `#eaeaea` | Contornos/trazos de iconos | fills/strokes | — |
| `rgba(0,0,0,.5)` | Overlay de filtros en móvil | `.project-filters__overlay` | — |

**Proporción (hero):** ≈ 85 % escena 3D (rosa/lila), 10 % blanco (píldoras, círculos), 5 % texto. Enter ≈ 98 % `#efded9`.
**Modos:** sin `prefers-color-scheme` (`css-analysis.colorScheme` vacío). Hay **tema por ruta**: `body.dark` en `/world` y en casos de estudio oscuros (`bg_color`/`light_mode` vienen de ACF por proyecto). Con `.dark`: anillo del cursor `#fff`, logo/nav/© blancos con `fill .5s ease-out`.
**Gradientes:** ninguno en CSS (`colors.gradients` vacío); los gradientes viven en shaders (cielo, agua, titular) y en `gradient-noise.jpg`.
**Texturas/imágenes:** `noise-small.png`, `gradient-noise.jpg`, `iri-32.png` (iridiscencia de la esfera), matcaps `matcap-white/black.png`, `project-model-matcap(.dark).png`, `pearl-matcap.ktx2`.
**Mix-blend / backdrop / filter:** ninguno en CSS (`blendModes {}`, `backdrop []`, `filters []`); todo el "look" (grano, aberración, viñeta) está en post-proceso WebGL. El logo no usa blend: en casos de estudio el texto pasa por debajo sin inversión (`probes/p4-case/mid.jpg`).
**`::selection`:** `background:#fff; color:#212121`. **Scrollbar nativa:** oculta (`::-webkit-scrollbar{width:0!important}`) y sustituida por `.asscrollbar` (ver 8.2). **`theme-color`:** `#ffffff`. **Viewport:** `maximum-scale=1,user-scalable=0` (bloquea zoom).

---

## 7. Imagen, iconografía, 3D y medios

- **Render/fotografía:** CGI pastel de alta fidelidad en hero y contacto (texturas KTX2 horneadas, iluminación pre-calculada: **sin luces dinámicas**). Stills/vídeos de proyecto ≈ 1.9:1 (`…-1024x538.jpg`), saturados (azules, cobre, púrpuras) sobre la sala blanca de proyectos para que "exploten".
- **Tratamiento de imagen:** plano 3D **curvado hacia atrás** según posición Y/velocidad de scroll, **aberración cromática roja/azul en los bordes** de las tarjetas (shader `di`: `colorShiftR/G` con `blur9` y `smoothstep(.85,1,|ssCoords|)`), grano global; esquinas rectas (0 px); sin duotono.
- **Formatos y peso** (`network.json`): 296 imágenes (JPG/PNG/KTX2/WebP), 81 scripts, 140 xhr, 12 fuentes (3 familias × formatos), 4 CSS (`style.css` 48 KB); 14 KTX2 ≈ 2.5 MB (`room-1.ktx2` 941 KiB, `room-2.ktx2` 879 KiB), 12 GLB con Draco ≈ 360 KB, `audio.webm` 947 KiB (970 343 B), `basis_transcoder.wasm` 488 KB, `draco_decoder.wasm` 274 KB.
- **Modelos** (`network.json → models`): `models/home/room-1.glb, room-2.glb, rocks.glb, land-group.glb, grass-simple.glb, table-3.glb, chair.glb, pillows.glb, objectsData.glb`; proyectos: `arch-dc.glb`, `floor-dc.glb`, `butterfly.glb`; casos: `PhoneModel`/`ProjectModel` (GLB).
- **Iconografía:** SVG propios (30 `svg` en DOM, sprite `arrow.svg`): flecha ↘ 7×9 px en botones, glifo `⮡` en enlaces, "••" 12×9 px del botón de menú (→ ✕ al abrir), **ecualizador de 5 barras** (mute), globo wireframe 21×21 px (mundo; 49×25 en el menú), chevron 9×5 px (filtro móvil). Trazo 1–1.75 px, relleno `var(--text)`.
- **Logo:** wordmark SVG "unseen studio®" mezclando sans minúscula + serif display (190×24 px desktop, 185×24 móvil), `fill:#212121` (blanco en `.dark`).
- **Ilustración del preloader:** ojos cartoon (SVG 311×233; blanco con trazo negro 3 px, pupila con brillo, párpados rosa `#F8D8D8`, corazón `#FF4E1B`).
- **Vídeo/iframes:** el DOM no tiene `<video>` ni `<iframe>`; los vídeos de proyecto se muestrean como texturas WebGL (`sampleVideos`) y en casos se pausan fuera del viewport. En touch, imágenes/vídeos de caso **no** pasan a WebGL (quedan como DOM).
- **Canvas:** un único `webgl2` (`antialias:false, alpha:true, powerPreference:"high-performance", stencil:false`) + un `CSS3DRenderer` (z-index 60, `pointer-events:none`) que aloja el botón y el bloque de contacto dentro de la escena.
- **`/world/`:** esfera wireframe gris + decenas de planos con fotos/polaroids ("Summer Party '23"), vídeos y stickers que orbitan; cursor de mano pixelada (`grab`/`grabbing`); `body.dark`.

---

## 8. Sistema de movimiento

Un solo reloj: el **ticker de GSAP** emite `GRAF` → `RAFCollection` (callbacks con prioridad) → `composer.render()` (prioridad 99). Todo (cursor, ASScroll, cámara, simulación de fluido) cuelga de ese RAF [C].

### 8.1 Preloader e intro (timeline)

Detalle de estructura y valores en 3.1–3.2. Resumen cronológico (tiempos de red ±300 ms; los de GSAP exactos):

| t | Qué ocurre | Fuente |
|---|---|---|
| 0 s | Loader `#212121`, cubo girando (`loader 4s cubic-bezier(.34,1.56,.64,1) infinite`) | `raw.html` |
| ~0.4–4.2 s | Cortina rosa `#efded9` sube según % de assets (`transition transform 1s ease-out`; throttle 150 ms) | `sheet-intro.jpg` |
| al resolver assets | Cubo `scale 0` y `autoAlpha 0` (.5 s `power2.out`, delay .5); aparecen Enter y "Enter without audio" (.5 s `power2.inOut`, delay .5) | `theme.js` |
| +~1.5 s | Ojos escalan 0→1 en 1 s `Elastic.easeOut.config(.5,.4)`, párpados `power3.out .5 s`; siguen al mouse | `theme.js` |
| clic Enter | `muteAll(false|true)`; `hide()` `expo.inOut`: ojos .5 s, loader 1 s, `progressInner` scale 1.8 en 1.1 s | `theme.js` |
| `hiddenPromise` resuelto | `Navigation.showNavItems`, `Cursor.enable` (fade .5 s), `ScrollAnimations.enable`; `u_maxDistort 5→0.4` (1.5 s `power2.out`); `cameraTranslateZ .05→0` (2 s `power4.out`); `uProgress 0→1` del titular (4 s `power4.out`) con barrido del fluido `(0,1)→(1,0)`; botón `autoAlpha` | `theme.js` |
| tras Enter | Música `backing` con fade 0→1 en 1 s (si no se pulsó "sin audio") | `theme.js` |

Entre páginas (SPA) se reutiliza `PageLoader.show()`/`hide()` (1 s `expo.inOut`) solo en carga inicial; las navegaciones usan las transiciones de 8.6.

### 8.2 Scroll

**La home y `/contact/` no hacen scroll** [C]: `scroll.json` → `y:0` en 28 pasos; `html.asscroll-disabled` permanente; sin listeners de `wheel` en la clase de Home/Contact. La cámara va sobre un `CatmullRomCurve3` (`cameraCurvePath`/`cameraTargetPath` generadas desde nodos de `objectsData.glb`); `cameraPathProgress` 1 = home, 0 = contact, controlado por la navegación.

| Página | Mecanismo | Detalle | Conf. |
|---|---|---|---|
| `/` y `/contact/` | Sin scroll; cámara por path + mouse | Paralaje: `smoothMouse.lerp(mouseNDC, .075)` y `smoothMouse2.lerp(…, .02)`; quaternion `euler(smooth.y·.035, −smooth.x·.135, 0)`; roll `−.05·(s1.x − s2.x)`; brownian motion (pos amp .026 / freq .21; rot amp .0132 / freq .59; `update(.5·dt)`). | C |
| `/projects/` | **Scroll virtual WebGL** | `wheel` → `scrollPos += deltaY` (clamp 0..`projectsHeight`); drag ×1.5; `smooth += .05·(target−smooth)` por frame; `velocity` (amortiguada ×.9, `+.075·…`) se envía como `u_velocity` (curvatura de tarjetas). No hay scroll nativo (alto 900). El CTA `.js-project-grid-cta` aparece (.3 s `power2.out`) cuando `smoothScrollPos > projectsHeight−50`. | C |
| `/projects/{slug}/` | **ASScroll** + **ScrollTrigger** + **dom2webgl** | `new ASScroll({disableRaf:true, disableResize:true, touchScrollType:"transform", lockIOSBrowserUI:false, disableNativeScrollbar:false, limitLerpRate:false})`; `ease` por defecto **.075**; se actualiza desde el ticker de GSAP; contenedor con `translate3d(0,-4331px,0)` (alto 10 562 px en Blue Yard). `ScrollTrigger.defaults({scroller})` + `scrollerProxy` con `ASScroll.currentPos` y `getBoundingClientRect` falso del viewport; `ASScroll.on("update", ScrollTrigger.update)`. | C |
| `/world/` | Drag con inercia | `onWheel` → `dragPos.x += 1.2·dx`, `dragPos.y −= 1.2·dy`; `dragFriction .96` (.94 touch), `dragMultiplier 1.25` (3 touch). | C |
| Móvil | ASScroll `touchScrollType:"transform"`, `touchEase:1` | El scroll nativo mueve; ASScroll solo aplica el transform. Sin cursor ni hover. | C |

- **Barra de scroll custom** `.asscrollbar`: contenedor `position:fixed; right:0; width:20px; height:100%; z-index:900`; thumb de **10 px** (`padding:6px 0`), `border-radius:10px`, `background:#000` al 30 % de opacidad (90 % en hover), blanco en `.dark`; visible en casos de estudio (`scr-02.jpg`), oculta en la home (`display:none` con `asscroll-disabled`).
- **Header al hacer scroll** (≥768 px, casos): los ítems Index/Projects/Contact **salen deslizándose a la derecha** (`x: navInnerWidth`, `expo.in`, stagger −.04, .8 s) y los dos puntos del botón de menú se separan (`x ±9`, `expo.inOut .6 s`); logo y botón quedan fijos; al volver a 0 se hace `reverse()` [C] (`p4-case/scr-02.jpg` sin nav vs `in-03.jpg` con nav).
- **Scroll → siguiente proyecto:** al llegar a `maxScroll−10`, el `wheel` acumula `scrollPos`; `transitionProgress = scrollPos/(2·innerHeight)` (o drag/400 px); timeline pausado scrubbeado con `smoothProgress += .2·(target−smoothProgress)`; planos del footer (`transitionPlane`, `footerNext`, `nextTitle`) mueven `u_progress → .5` (`sine.out`, 1 s) y `u_adjust → .9`; sin input en 75 ms vuelve a 0 (1 s `power2.in`); al completar → `Highway.redirect(nextLink,"projectToProject")` [C].
- **Cambio de color de fondo:** por proyecto (ACF `bg_color`, `light_mode`, `data-bgcolor`, `data-next-bgcolor`), con clase `.dark` en `body`; no hay cambios por sección dentro de una página.
- **No hay:** scroll horizontal global (solo `.js-grid-slider` arrastrable en casos: drag ×1.5, smooth .15), `scroll-snap` (`none`), pin-spacers (0), `data-scroll`/`data-speed` (el parallax es por shader).

### 8.3 Reveals y animaciones de entrada

Sistema declarativo con atributos **`animate-from` / `animate-to`** (objeto JS literal evaluado) + ScrollTrigger, clase `Yt` (`ScrollAnimations`). Defaults: `ease:"none"`, `duration:1.5`, `scrollTrigger:{trigger:el, once:true}`. Presets registrados con `gsap.registerEffect` (verificados en `theme.js`) [C]:

| Preset | from → to | Duración / ease | Trigger | Uso |
|---|---|---|---|---|
| `fade` | `autoAlpha 0 → 1`, `clearProps:"all"` | 1.5 s `expo.out` | once, `top 80%` | bloques de texto/UI |
| `fadeUp` | `autoAlpha 0, y 30 → 0`, `force3D` | 1.5 s `expo.out` | once | H2 de sección |
| `webglTextReveal` | uniform `u_progress 0 → 1`; al terminar `_webGLItem.visible=false` | **3.5 s `power2.out`** | once | párrafos grandes y listas (`c:TextReveal`) |
| `webglPeelEffect` | `u_progress 0 → 1.5`, `u_enableBend` (solo ≥768) | `sine.out`, **scrub:true**, `start:"top bottom"`, `end:"bottom 70%"` | scrub | imágenes/vídeos: entran con borde curvado |
| `webglParallaxEffect` | `u_innerY −.2 → .1`, `u_innerScale 1.2 → 1` | `none`, scrub, `top bottom` → `bottom top` | scrub | imagen se desplaza dentro de su marco |
| `mobileWithText` | teléfono 3D viaja entre textos (rotY −390°, rotZ −10°) | `scrub:.5`, `start:"center center-=15%"` | scrub | mockups de teléfono |

Otros ejemplos del DOM real (Blue Yard): `H2/P` con `autoAlpha:0, duration:.1`; stagger `{autoAlpha:0, stagger:.1, delay:.6, ease:'sine.out'}` para metadatos (SERVICES / DATE / CLIENT / LOCATION); modelos de teléfono `rotationY 30→10, rotationZ 3→−3, y 0→30%` con `scrub:.5`.
- **Hero/UI de entrada** en 3.3 y 8.1. En `/projects/` y `/world/` los títulos usan reveal por glifo: `glyphPositions` (`aTroikaGlyphBounds` minY/maxY `+= fontSize`) con `stagger .03`, `.9 s expo.inOut`.
- **Splits:** `SplitText type:"chars"` solo en nav y menú; el texto largo es WebGL (no hay reveal DOM por líneas/palabras). No hay contadores numéricos; la única "línea que se dibuja" son los bordes SVG de los botones (8.4).
- **Filtros de `/projects/`:** las tarjetas salen en `z:900` con stagger `.035 s` (`power2.out .5 s`, opacidad 0 en .3 s), se reordenan (`positionProjects`) y entran desde `z 1100 → 1000` con el mismo stagger [C].

### 8.4 Hovers y micro-interacciones

Fuentes: `motion.json → hovers`, `sheet-hover.jpg`, `probes/p5-menu/*`, `theme.js`. Easings frecuentes de hover: `expo.inOut`, `circ.inOut`, `none`.

| Elemento | Base → Hover → Salida | Valores | Conf. |
|---|---|---|---|
| **Nav top** (Index/Projects/Contact) | Neue Montreal → el mismo texto en **Saol Display Italic** rueda hacia arriba carácter a carácter | `SplitText chars` en 2 capas: `.js-nav-item-chars` `yPercent 0→−120`; `.js-nav-item-hover-chars` `150→0` (en px: −22.8 / +25.27 → 0); `ease:"circ.inOut"`, `stagger.each .014`, offset `<0.014`; salida = inverso. El `color .5s ease-out` de CSS acompaña. Además el **cursor** se convierte en píldora alrededor del link (8.5). | C |
| **Botón circular de menú** | Dos puntos blancos → rota **180°** y el fondo hace `scale 1→1.15→1` | `hoverTL`: `rotate:"180deg", expo.inOut, .5 s`; `buttonBg scale 1.15 (.25 s none)` luego 1 (.25 s, `<0.15`); click `scale .9→1` (.1+.1 s). | C |
| **Botón `fill`** (Enter, View our work) | Píldora blanca → relleno `#212121` sube desde abajo, texto pasa a blanco | texto: `.js-btn-content` `y → 250%` y clon `y:−38px → 0` (`expo.inOut`, .6 s; clon .8 s); icono `x 200% → 0`; `.js-btn-fill yPercent 120 → 0`; máscara SVG invertida; sonido `audio.hover` a 0.1 s. | C |
| **Botón `border`** ("Our 2025 Wrapped", New Business/General) | Borde SVG 1–2 px (rx 1.3em) → **se redibuja recorriéndolo**; texto rueda a la capa clonada | 3 rects de máscara (`btn__clip-right/bottom/left`): `right.height 18%`; `right.width →50%` (`expo.in .25 s`); `right.height →100%` (.12 s none); `bottom.width →100%` (.12 s); `left.height →100%`; `left.width →51%` (`expo.out .25 s`). Salida `reverse()`. | C |
| **Botón mundo** | Círculo blanco 53 px → se expande con "UNSEEN" ← y → "WORLD" | `bg scale 1.15 (.25 s none)`; icono `scaleX .3 scaleY .7 rotate 10°`; capa hover `scale 1.05` (.6 s `expo.inOut`) revela textos (`x ±100% → 0`); salida `expo.out .5–.6 s`, icono `rotate −80°`. | C |
| **Mute** | Barras estáticas → en hover **bailan** | `animateLinesTL` `repeat:-1, yoyo`, `scaleY:"random(.1,.95,.05)"` por barra `.45 s none`; al mutear icono `scaleY .15`, fondo `scale 1.05`, barras a `scaleY 1` con trazo `#fff` (`expo.inOut .3 s`). | C |
| **Ítems del menú** | Saol 90 px → cursiva carácter a carácter | `scaleX 1→0` (original) y `0→1` (gemelo cursivo), `expo.inOut .6 s`, `stagger .03`; número `x:100%`; texto hover `x:−10%→5%`; globo de World `x 40% y −40% scaleX −1`. | C |
| **Tarjeta de `/projects/`** (WebGL) | Imagen escala interna 1 → **1.1** | `u_innerScale` **.3 s `power2.out`** solo si el raycaster golpea la bbox; `body.style.cursor="pointer"`; cursor custom `hideEnter` (`scale 0`, `expo.out .8 s`). En `/world/` el equivalente es 1.05 en .5 s `expo.out`. | C |
| **Chips de filtro** | Fondo blanco, borde `#e7e7e7` → hover fondo/borde `#cacaca`; activo `#212121` con texto `#faf6f4` | `transition .4s ease-in-out`; contador 9 px. | C |
| **"Enter without audio"** | Subrayado de 1 px → dos mitades se separan ±101 % | `.2s ease-out` | C |
| **Enlaces con flecha** (`.arrow-link`) | `⮡` se desliza | `translateX(.75rem)`, `1s cubic-bezier(.16,1,.3,1)` | C |
| **Logo** | Sin hover animado | `transition:all`, diff vacío | C |
| **Redes del menú** | Aparecen con `opacity` stagger .075 al abrir; flecha en hover | — | C |

### 8.5 Cursor

**Custom, pero NO oculta el cursor nativo** (`getComputedStyle(body).cursor = "auto"`; solo `pointer` sobre tarjetas de proyecto). Es un **follower** (`div.cursor.js-cursor`, 101×101 px) con subcapas `circle`, `hold`, `video`, `click-hold-prompt`, `drag`, `progress` [C]:
- `.cursor{position:fixed; z-index:11000; pointer-events:none; display:flex; align-items:center; justify-content:center}`; `.cursor__inner{width:7rem; height:7rem; transform:translate(-50%,-50%)}`.
- **`.cursor__circle`**: anillo `2.2rem` (31.7 px), `border:1.5px solid #212121` (`#fff` en `.dark`), `border-radius:1.2rem`.
- **Seguimiento con squeeze:** `speed = .2` (lerp por frame en el ticker de GSAP); `dx,dy = round(mouse − pos)`; `angle = atan2(dy,dx)`; `squeeze = min(dist/200, .55)`; `transform: rotate(angle) scale(1+squeeze, 1−squeeze)` → óvalo estirado en la dirección del movimiento (máx. `scale(1.55,.45)`) (`probes/p1-home/mouse-left.jpg`).
- **Estado link/`navItem`** (selectores `a, button, [data-cursor]`; el valor por defecto es `"link"`): el cursor **salta al centro del link** (`mouse` tween `expo.out .2 s`) y el círculo se ensancha al ancho del elemento (`width: link.offsetWidth`, `expo.inOut .65 s`), sin squeeze; al salir `width:2.2rem` en .2 s. Resultado: **píldora que contornea el link** mientras el texto pasa a cursiva (`desktop-hover-1-b.jpg`).
- **`hide`** (`data-cursor="hide"`: botones fill/border, logo, enlaces del menú; tarjetas de proyecto): `scale 0, opacity 0, expo.out .8 s`.
- **`drag`** (`.js-grid-slider` en casos): disco blanco 5rem con flechas ← → (`scale 0→1`, .3 s `power1.inOut`) + **anillo de progreso** (`stroke-dashoffset = round(2.44·(100−100p))`) (`p4-case/scr-02.jpg`).
- **`video`**: disco 72 px con play/pause (`scale 0↔1`, .1 s `power1.out`) y anillo = `currentTime/duration`.
- **`hold`** (solo `/projects/`): mantener clic 250 ms → `inner` a 0 y aparece anillo + punto (`hold-outer scale 1`, `hold-inner .65`, `expo.out .2 s`); prompt "Click & Hold" (7.2 px).
- Clic: `inner scale .8` (.2 s) y vuelve. Se **elimina en touch**; en `/world/` se sustituye por mano 3D propia (`grab/grabbing/pointer`). Entre páginas `Cursor.disable()`/`enable()` con fade .5 s.

### 8.6 Transiciones de página

**Motor:** Highway 2.2.0 con tabla contextual (`addContextualRoute(from, to, name)`, regex sobre `pathname`), `Core.redirect/navigate` sobrescritos, enlaces `a[href]:not([target]):not([data-router-disabled])`. Al navegar se intercambia `[data-router-view]` y se reinyectan los `<script>` inline (`window.eval`). `gtag` page_view en `onNavigateEnd`. Tabla de rutas (`theme.js`): `/↔/contact` (toContact/toHome), `/→/projects` (toProjectMenu), `/→/world` y `/contact→/world` (toWorld), `/world→/` (toHome), `/world→/projects/.+` (default), etc.; `homeToProject`, `toProject`, `projectToProject`. [C]

| Ruta | Transición | Qué ocurre y tiempos |
|---|---|---|
| Carga inicial / default (`Ao`) | Loader | `PageLoader.show()` (`expo.inOut` 1 s) → quita vista vieja → `AssetLoader` → `hide()` (1 s) |
| `/` → `/projects/` (`toProjectMenu`) | **Zoom-through entre 2 escenas** | 2 `SavePass` guardan Home y Projects en render targets; `transitionPass` mezcla `u_fromScene/u_toScene` con `u_progress 0→1` en **3 s `power4.inOut`**; "from" se escala hacia dentro y "to" desde fuera por `pow(smoothstep(p·2 − vUv.y + .5), 20)` con ruido (borde ondulado que sube). Paralelo: `cameraYOffset 0→−.045` (home) y `2·h→0` (projects), filtros `y:200vh→0`, audio `new_water_projects` y `lowpass 14 kHz→160 Hz` (1 s) (`probes/projects/toproj-00…04.jpg`). |
| `/projects/` → `/` (`toHome`) | Inverso | `u_progress 1→0` 3 s `expo.inOut`; filtros salen `y:240vh`; backing `160 Hz → 20 kHz` en 1.8 s |
| `/` ↔ `/contact/` | **Sin cambio de escena** | cámara recorre el path `cameraPathProgress 1→0` en **3 s `power4.inOut`**; titular `uOpacity→0` (1 s `expo.out`); bloque contacto (CSS3D) entra con `.js-reveal-anim`, stagger .04, 1 s `power2.out`; audio `contact_swoosh` |
| → `/world/` (`toWorld`) | Zoom-through | 2.5 s `power2.inOut` (`cameraTranslateZ 1000→0`, `u_progress 0→1`); `body.dark` a 1.6 s; `world_static` + loop `world-loop` (fade 3 s) |
| `/projects/` → caso (`toProject`) | **Wipe direccional al color del proyecto** | timeline `power4.inOut 2 s`: `cameraXOffset → 1400`, filtros/CTA `x:−100%`, `transitionPass.u_progress 0→1` (1.7 s; wipe diagonal `smoothness .6` hacia `bg_color`), `u_noiseOnly 0→1`. Si tarda >500 ms aparece `NakedLoader`. Easing custom `projectMenuToProject = "M0,0 C0.532,0 0.5,0.5 1,1"` (CustomEase) |
| entrada al caso | | `camera.x −.25·w → 0` (1 s `power2.out`) + contenedor `x +.25·w → 0` + `autoAlpha 0→1` (.8 s) + niebla (`fog near/far −1000 → orig`) |
| caso → siguiente (`projectToProject`) | Scroll-driven (8.2) | planos del footer mezclan colores, luego `.7 s power3.inOut`; `fogColor` interpola al color del siguiente; título sube `power4.out`; `NakedLoader` tras 500 ms |
| caso → `/` o `/projects/` | | contenedor `y += h` + `autoAlpha 0` + niebla, 1.5 s `power4.inOut`, luego `transitionPass` hacia Home |

`u_noiseOnly = 1` en proyectos (solo grano, sin aberración) y vuelve a 0 con `delay 2 s`. La captura automática (`sheet-transition.jpg`) solo muestra el loader (fallo de captura); las transiciones se verificaron con sondeos.

### 8.7 WebGL, 3D y shaders

**Renderer** (clase `Lt`) [C]: `WebGLRenderer({alpha:true, antialias:false, canvas:#gl, powerPreference:"high-performance", stencil:false})` WebGL2; `pixelRatio = min(devicePixelRatio, 2)`. Cámara "pixel-perfect" `z=1500`, `fov = 2·atan(h/2/1500)`, near 1, far 2200; la de Home usa near .001, far 2, **focal 36 mm desktop / 42 mm móvil**. Niebla blanca 1500→2200 con uniforms globales `fogNear/fogFar/fogColor`. `EffectComposer` (de `three/examples/jsm`) con render target MSAA `samples:2` (DPR 1) / 1 (DPR>1) / 0 (touch) + FXAA. Orden de passes por prioridad (RenderPass 0/20, SavePass 1, TransitionPass 30, fluidPass 21, screenFx al final). **FPSChecker**: 5 muestras de 600 ms, tiers `[15,30,45,55]`; si `gpuTier<4` baja DPR 2→1.5→1 y quita MSAA; hasta 10 chequeos; `?forcehq` lo desactiva.

**dom2webgl:** atributo `dom2webgl="imageXXXX"` en `<img>/<video>` o `dom2webgl="c:Componente"` (`WebGLText`, `TextReveal`, `ProjectModel`, `PhoneModel`). Un `IntersectionObserver` extendido decide visibilidad; cada frame `position.y = fullHeight/2 − bcr.y − bcr.height/2 + glProps.y − smoothScroll` (sincroniza el plano con el DOM usando el scroll suavizado). Un **plugin GSAP propio `glProps`** permite que `animate-from="x:…"` mueva el plano GL (`position.*`, `rotation.*`, `uniforms.*`).

**Escenas:**
1. **Home/Contact:** ver 3.3. Iluminación horneada; esfera con matcap; agua con reflejo planar (mipmaps empaquetados + muestreo bicúbico, `uBaseLod 1`); pasto instanciado con `MeshSurfaceSampler`; partículas.
2. **`/projects/`:** arcos `arch-dc.glb` (5 instancias separadas 600 u) y suelo `floor-dc.glb` (3 instancias) con **MatCap** a escala `window.w/2150`; **god rays** (3 planos con ruido por ángulo polar, `uStrength/uLength/uFadeSmoothness`); niebla `#E5E5E5` near 500 far 4500; tarjetas `PlaneGeometry(1,1,12,12)` con `ShaderMaterial` propio (texto dibujado en `<canvas>` 820×74: Neue Montreal 600/400 26 px, línea 1.5 px, flecha); **mariposas** `butterfly.glb` con **GPGPU boids** (`uAlignmentDistance 5, uCohesionDistance 5, uSeparationDistance 100`, texturas ping-pong, atlas `butterfly-atlas-diffuse/normal-1.png`) que reaccionan al scroll y al mouse.
3. **Casos:** planos dom2webgl, `PhoneModel`/`ProjectModel`, fondo con fog del color del proyecto, texto GL.
4. **`/world/`:** esfera de tarjetas arrastrables (fondo `#050505`), wireframe, `AfterimagePass` (`damp = clamp((|vx|+|vy|)·.03, 0, .7)`), `edgeWarp` (strength .6 al arrastrar, escala 1.2, cámara +.35), scanlines, detalle en CSS3D; intro con "UNSEEN" parpadeante (`step`+`sin`, 6 divisiones) y esfera `scale → 500` (3 s `expo.out`).

**Post-proceso global (`screenFxPass`)** [C]: **aberración cromática espectral** de 5 iteraciones con `spectrum_offset(t)` y distorsión de barril (`coord + cc·dot(cc,cc)·u_bendAmount·u_maxDistort·t`; `u_bendAmount −.15`, `u_maxDistort .4`, 5 durante la intro) + **viñeta** `pow(uv.x·uv.y·20, .05)` (casi nula; `?novignette` la apaga) + **grano** `hash12(gl_FragCoord.xy + u_time)` ≈ 7 % (`vec4(vec3(f),.05)·.07`). `u_noiseOnly` (0/1) desactiva la aberración en proyectos.

**Shaders propios** (`shaders-runtime.glsl`, 34 programas compilados; 18 `ShaderMaterial` + troika + built-in):

| # | Qué es | Uniforms clave | Efecto |
|---|---|---|---|
| 1–4 | **Simulación de fluido 2D** (Stam): splat, divergencia, presión (Jacobi), resta de gradiente. `resolution 128` global / `256` en home; `force 20/50`, `iterations 1/2`, `mouseRadius .2/.008`, `pressure .999`, `viscosity .999` | `uMouse, uPrevMouse, uMouseVelocity, uForce, uMouseRadius, uPressure, uCellSize` | El mouse agita un campo de velocidad (raycast sobre el agua en home; screen-space en el resto) |
| 9 | `screenFxPass` | `u_maxDistort, u_bendAmount, u_noiseOnly, u_vignetteStrength, u_time` | CA + barril + grano |
| 10–11 | Boids GPGPU | `u_position, u_separationDistance, u_alignmentDistance, u_cohesionDistance, u_freedomFactor, u_mouse` | Bandada que esquiva el mouse |
| 12–15 | Pasto y partículas | `u_noise, u_blade, u_color1/2, u_particleTex` | Hojas ondeando; polen |
| 25 | Suelo/land con niebla | `u_baseColor, fogColor, fogNear, fogFar` | `#DBAACC` → niebla `#E0CFCF` |
| 29 | Mipmaps empaquetados (Pyramid) | `map, parentMapSize, originalMapSize, parentLevel` | Reflejo borroso por LOD manual |
| 31 | **Agua** | `uTexture, uAOTexture, uNoiseTexture, uFluidTexture, uBaseLod, uDistortionAmount .013, uReflectionIntensity .24, uColor #E2E5F6` | Reflejo bicúbico distorsionado por ruido + fluido |
| 33 | **Titular del hero** | `uTexture (RT del texto a media resolución), uFluidTexture, uProgress, uOpacity, uTextColor1..4` | Reveal por ruido desde esquina sup-izq + desplazamiento por fluido + tinte iridiscente según intensidad del flujo (`color = max(.13, col·lum)`) |
| — | **Tarjeta de proyecto** | `u_bendPoint (130,530), u_heightOffset, u_velocity, u_fluidTex, u_innerScale, u_edgeFade, u_random` | Curvatura de papel + ripple + CA en bordes |
| — | **Imagen dom2webgl** | `u_texture, u_innerScale, u_innerX/Y, u_edgeFade, u_progress, u_enableBend` | Parallax interno + separación RGB con `blur9` en bordes + peel |
| — | **TextReveal** | `u_progress, u_bgColor, u_scrollPos, u_ratio` | Plano del color de fondo con alpha por value-noise 2D (`scale .03`, `smoothness .5`) |
| — | Transiciones | `u_fromScene, u_toScene, u_noise, u_progress, u_bgColor` | zoom-through (Home) y wipe direccional (Projects) |

**Interacción:** mouse → cámara (8.2); mouse → agua/titular (ripples y tinte; `probes/p1-home/mouse-right.jpg` vs `mouse-left.jpg`: ≈ ±60 px de paralaje). **Rendimiento:** DPR ≤ 2, MSAA, FPS tiering, `renderer.compile` previo, `renderer.initTexture`, `resourceTracker` que hace `dispose()` al salir de cada página, vídeos en pausa fuera de viewport. Fuera de lo medido: en el hero se ve además una luz suave (bloom aparente) que no se aisló como pass propio [NV].

### 8.8 Tokens de easing y duración

**CSS** (`css-analysis.json → cubicBeziers`; conteos duplicados ×2 por reglas repetidas): `cubic-bezier(.16,1,.3,1)` (≈ easeOutExpo; 8×: `transform 1s`), `cubic-bezier(.87,0,.13,1)` (≈ easeInOutExpo; 8×: `fill .4s`, `scale .4s`), `cubic-bezier(.19,1,.22,1)` (4×: `opacity .7s`), `cubic-bezier(.34,1.56,.64,1)` (overshoot; solo el cubo del loader, 4 s), más `ease-out` (27×) y `ease-in-out` (5×). Duraciones CSS: `.4s` (20), `.5s` (16), `1s` (11), `.7s` (4), `.2s`, `4s`. Transiciones frecuentes: `color .5s ease-out`, `fill .5s ease-out`, `stroke .4s ease-out`, `all .4s ease-in-out`, `opacity .5s/.4s`.
**GSAP** (`js-analysis.json → eases`, conteo ×4 por bundles duplicados: solo proporciones): `expo.out` (≈ 26 %), `power2.out`, `expo.inOut`, `none`, `power2.inOut`, `power4.out`, `power4.inOut`, `power1.inOut`, `sine.out`, `expo.in`, `power3.out`, `circ.inOut`, `elastic.out(1,.3)`. Custom: `projectMenuToProject`; ojos `Elastic.easeOut.config(.5,.4)`.

| Token | Valor | Uso |
|---|---|---|
| `--ease-out-expo` | `cubic-bezier(.16,1,.3,1)` / GSAP `expo.out` | reveals DOM 1.5 s, flechas 1 s |
| `--ease-in-out-expo` | `cubic-bezier(.87,0,.13,1)` / `expo.inOut` | microinteracciones .4–.6 s, loader 1 s, menú |
| `--ease-overshoot` | `cubic-bezier(.34,1.56,.64,1)` | cubo del loader (4 s) |
| `--ease-chars` | `circ.inOut`, stagger **.014 s** | hover de nav (menú: `expo.inOut`, .03 s) |
| `--ease-page` | `power4.inOut`, 1.5–3 s (`power2.inOut` 2.5 s en World; `expo.inOut` 3 s al volver) | transiciones de página, camino de cámara |
| `--ease-intro` | `power4.out`, 2–4 s | dolly-in y reveal del titular |
| `--dur-reveal-gl` | `power2.out`, **3.5 s** | `webglTextReveal` |
| Lerps | cámara .075 / .02; scroll de projects .05; ASScroll .075; drag slider .15; transición scroll→caso .2; cursor .2; ojos .1/.09 | — |
| Duraciones más comunes (JS) | 1 s (la más usada), .5, .8, .2, .3, 1.5, .25, 2.5, .6 | — |

### 8.9 Sonido

Hay audio y es central ("Enter" vs "Enter without audio") [C].
- **Howler** con **un solo sprite** `audio.webm` (970 343 B ≈ 947 KiB; fallback `audio.mp3`) cargado en `AssetLoader`. Howler arranca **muteado** (`Howler.mute(true)`); el clic en Enter hace `muteAll(false)`.
- **Sprite** (`[inicio ms, duración ms]`, verificado en `theme.js`): `backing [0, 30747, loop]`, `click [31200, 500]`, `contact_swoosh [32400, 4500]`, `hover [37600, 500]`, `menu_close [38800, 1000]`, `menu_swoosh [40000, 1071]`, `navlinks_hover [42200, 1567]`, `new_water_projects [44400, 2500]`, `ratchet [47600, 62]`, `world_static [48800, 5295]`, `world-intro [55000, 12800]`, `world-loop [68200, 12800, loop]`.
- **Cuándo suena:** `backing` tras Enter (fade 0→1 en 1 s); `hover` al entrar en cada `.btn`; `ratchet` en nav y enlaces (`data-audio-enter="audio.ratchet"`); `navlinks_hover` en ítems del menú; `menu_swoosh` 100 ms tras abrir y `menu_close` 400 ms tras cerrar; `contact_swoosh` en `/ ↔ /contact`; `new_water_projects` al ir a projects; `world_static` + `world-loop` (fade 3 s) en World con `lerpSpeed` del backing a .5.
- **Filtro "bajo el agua":** al entrar a `/projects/` y casos, el `backing` pasa por un **BiquadFilter lowpass 14 kHz → 160 Hz** (`exponentialRampToValueAtTime`, 1 s); al volver a home 160 Hz → 20 kHz en 1.8 s.
- **Toggle:** botón de ecualizador abajo-izq (`.js-global-mute-btn`, `aria` "Toggle Sound"); al ocultar la pestaña se mutea; `html5:true` solo para Safari 15 en macOS 10.15. Atributos delegados `data-audio-enter/-leave/-click/-mute/-unmute/-stop`. No se escuchó el audio (solo se leyó el sprite) [NV el contenido musical].

---

## 9. Componentes (inventario y especificaciones)

1. **Header** (`header.header.fixed`): 1440×82, `padding 14.4/28.8`, `z-index:80`, transparente; logo SVG a la izq; nav + botón de menú a la der. Móvil: alto 80, logo **centrado** (114–299 de 412), solo botón de menú.
2. **Enlace de nav** (`a.nav-item`): 17.28 px, padding 2.16×10.8 px, `color .5s ease-out`, dos capas de texto (`.nav-item__text` y `--hover` en Saol Italic 18.72 px, line-height .9, `opacity:0` hasta el split). `data-cursor="navItem"`, `data-audio-enter="audio.ratchet"`. Activo = cursiva permanente.
3. **Botón circular** (`.btn--circle`): círculo blanco 39 px (2.7rem; `btn__bg`, radio 100 %), hit area 3.7rem (53 px); hover: disco `#212121` (`btn__inner-bg` `scale(1e-5) → 1`) e icono a blanco. Variantes: menú (••→✕), mute, mundo.
4. **Botón pastilla** (`.btn--regular`): `a.btn > span.btn__inner` (`padding calc(.8rem - 2px) 1.5rem`, `border-radius:1.5rem`, `margin 2px 0 3px`, `overflow-y:hidden`) + `svg` con rects `btn__bg`, `btn__fill`, `btn__border`, `btn__border--hover` y **máscaras SVG** (`SvgjsMask…`). Tres capas de texto: `btn__content`, `--cloned` (`translateY(-120%)`), `--select`. Texto 15.12/12.96 px; icono .57×.67rem, `margin-left:.55rem`. Variables CSS (`--text, --hoverText, --hoverFill, --border, --hoverBorder, --background`):
   - `btn--fill btn--light`: `--text:#212121; --hoverText:#fff; --hoverFill:#212121; --border:#fff; --background:#fff` (Enter, View our work).
   - `btn--fill btn--dark`: `--text:#fff; --hoverText:#212121; --hoverFill:#fff; --border:#212121; --background:#212121` (CTA del pie de `/projects/`).
   - `btn--border btn--light`: `--text:#fff; --hoverText:#212121; --hoverFill:transparent; --border:#fff; --hoverBorder:#212121; --background:transparent` ("Our 2025 Wrapped").
   - `btn--border btn--dark`: `--text:#212121; --hoverText:#fff; --hoverFill:#fff; --border:#212121; --hoverBorder:#fff` (New Business / General).
   Medidas: View our work 138×34; Wrapped 170×37; New Business 100×39; General 80×40; Enter 169×67 en loader (×1.6).
5. **Mute** (`.mute-btn--global`): círculo blanco, icono ecualizador 5 barras, estado muteado = círculo oscuro con línea punteada; `.mute-btn--video` (variante dentro de vídeos).
6. **Menú** (`div.menu`, `.menu__inner`, `.menu__nav-item`, `.menu__nav-number`, `.menu__underline`, `.menu__world`): ver 3.5.
7. **Filtros** (`.project-filters`): fixed, `top:72px`; contenedor píldora blanca (`filter__bg`, radio 1.875rem, 34 px alto, 373 de ancho) con 5 chips (alto 23 px, padding ≈ .625×1.375rem, borde 1 px `#e7e7e7`, radio 200 px, 11.52 px, contador 9 px con `margin-left:.1875rem`). Móvil: botón único **"Filter ⌄"** (106×40, 19.25 px) que despliega la lista vertical + overlay `rgba(0,0,0,.5)`.
8. **Tarjeta de proyecto** (WebGL): imagen/vídeo ≈ 560×290 + pie (título negrita, servicios regular, flecha ↘, línea 1 px `#212121`), texturas desde `<canvas>` 2D. Hover escala interna 1.1; clic abre caso o `window.open` si es externo; mantener clic muestra el anillo "hold".
9. **Cursor** (8.5).
10. **Bloque de contacto** (CSS3D): toggle New Business/General con re-escritura carácter a carácter (`js-content-toggle-chars`), direcciones, enlace grande.
11. **CTA final de `/projects/`** (`.js-project-grid-cta`): "Looking for a creative partner for your…" + `btn--fill btn--dark` con el mail.
12. **World intro**: icono de globo 4×2.6rem + "Drag to explore our world" (14.4 px, blanco, `margin-top:27rem`); desaparece al interactuar.
13. **Plantilla de caso:** hero con título partido en dos tipografías, bloque PROJECT OVERVIEW, columna SERVICES, metadatos DATE/CLIENT/LOCATION, botón `View project ↘` (pastilla; gris en reposo y blanca tras revelarse), sliders `.js-grid-slider` con cursor drag, planos de imagen/vídeo (peel + parallax), footer "siguiente proyecto" (11.4).
14. **Loaders:** `div.loader` (3.1) y `div.naked-loader` (blanco/color, `z-index:39`).
15. **Sin:** formularios, newsletter, marquee, toggle de idioma, badges, contadores numéricos, banner de cookies.

---

## 10. Responsive y móvil

Evidencia: `sheet-mobile.jpg`, `mobile.json`, `shots/mobile-*.jpg`, `fluid-type.json`.
- **Viewport** Pixel 7 412×915 (visible 839). `html` = 14 px (suelo del clamp). Detección `isTouch = "ontouchstart" in document` (se revierte si detecta `mousemove` real) → `body.is-touch` activa scroll nativo y quita `overflow-y:hidden`.
- **Preloader/Enter:** misma composición vertical (cubo 56 px de letra, tagline 278 px de ancho, Enter 165×65, "Enter without audio" a y≈767). Sin ojos reactivos: `animateEyes()` en loop de 3 s. Es más lento (el botón tarda > 9 s en la captura).
- **Hero:** encuadre 3D más vertical (muro rosa, ventana azul, escalera/agua); titular ≈ 54 % del ancho (≈ 52 px visual), eyebrow ≈ 8 px, CTA 140×40. La cámara varía levemente entre capturas (brownian/idle), pero sin scroll.
- **Header:** logo centrado (185×24), menú circular a la derecha; nav de texto oculto (`d-none d-flex@sm`).
- **Fixed inferiores:** mute circular (14,773 de 52 px), CTA "Our 2025 Wrapped" centrado y ancho (356×36, `left:28; right:28`), globo y © ocultos.
- **Menú:** pantalla completa `#f1edeb`, letras con `scaleX` creciente al abrir; ítems serif 87 px; mail+teléfono izq, 5 redes der.
- **Contacto:** "Say hello" 70 px, columnas apiladas centradas, ciudades en dos bloques apilados (Bristol 255×101, London 254×117).
- **Proyectos:** H1 oculto, botón "Filter" 106×40 en y=70; tarjetas a 1 columna [P, no capturado]. Scroll táctil nativo; arrastre ×3 con fricción .94 en World/Projects.
- **Simplificaciones en touch** [C]: sin cursor custom, sin hovers, **fluid sim desactivada**, sin paralaje de mouse ni brownian, **MSAA `samples:0`**, pasto 5 000 hojas, focal 42 mm, imágenes/vídeos de caso como DOM normal (texto GL sí), `--vh` y filtro de resize por barra de URL.
- **Zoom bloqueado** por `user-scalable=0`.

---

## 11. Páginas interiores

> Advertencia: `sheet-inner1.jpg`, `sheet-inner2.jpg`, `sheet-transition.jpg` e `inner-pages.json` de la captura automática solo muestran la pantalla Enter (un `goto` directo reinicia el preloader y la captura no lo cruzó): son fallo de captura, no diseño. Los datos salen de los sondeos con clics (`probes/*`).

### 11.1 `/projects/` — "Selected Projects"
(`probes/projects/proj-0…3.jpg`, `toproj-02.jpg`, `p2-projects/*`)
- **Sala blanca-gris perlada** (≈ `#e3e3e3`–`#e8e8e8`) con arcos translúcidos laterales, god rays, niebla `#E5E5E5`, **mariposas boids** y grano fuerte. Mute y © visibles; "Our 2025 Wrapped" también.
- **Estructura fija:** H1 "Selected Projects" (57.6 px, centrado, tracking −.02 em) y filtros (All 20 / Branding 5 / Digital 20 / Motion 5 / Experiment 6) en la parte alta; debajo, **cuadrícula 2 col** de tarjetas que se **doblan** con la velocidad y la posición Y (`u_bendPoint (130,530)`, z −1200).
- Nav: "Projects" en cursiva (patrón de estado activo). Al final aparece el CTA con el mail.
- Imágenes de ejemplo: `uploads/2026/06/hubtown_unseen`, `poly`, `2025/08/sov_1`, `klook2`, `cosmos_case_cover`, `organimo`; tarjetas vistas: Hubtown, Poly, BlueYard, Cosmos, Twenty Five Residences, Organimo.

### 11.2 `/contact/`
Ver 3.6 (misma vista que la home).

### 11.3 `/world/`
(`probes/inner/world-0.jpg`, `world-1.jpg`) — **tema oscuro** (`body.dark`, fondo `#050505`, grano fuerte, `page-template-world`). Intro: wordmark enorme **"UNSEEN"** (sans) + **"WORLD"** (serif itálica) con **glitch RGB/scanline** (barras parpadeantes, ≈ 100 px) sobre esfera wireframe; tras interactuar, decenas de tarjetas/polaroids ("Summer Party '23"), fotos de proyecto y stickers orbitan la esfera; cursor de mano pixelada; `AfterimagePass` deja estela al arrastrar. Logo/nav/© blancos. No se probó abrir un ítem (detalle CSS3D) [NV].

### 11.4 `/projects/{slug}/` — plantilla de caso de estudio (Blue Yard, `probes/p4-case/*`)
- **Fondo y tema:** casi negro con grano (el color real viene de ACF `bg_color` por proyecto; no se midió el HEX), `body.dark`; texto blanco; `user-select` permitido (única excepción).
- **Hero:** título de 4 bloques en WebGL: "PROJECTS/" (Saol Italic uppercase) sobre "BLUEYARD" (Neue Montreal uppercase) a la izquierda y "IMMERSIVE" (sans) sobre "DIGITAL" (Saol Italic) a la derecha, ≈ 85 px; un modelo 3D (hélice de ADN con esferas) cruza en diagonal entre ambos. Etiqueta centrada superior "BLUEYARD & US" (≈ 14 px) [rol exacto NV].
- **Bloque de metadatos** (y≈600–800): izquierda `PROJECT OVERVIEW` (11 px uppercase) + párrafo ≈ 28 px en `webglTextReveal`; derecha `SERVICES` (lista), `DATE`, `CLIENT`, `LOCATION` (stagger .1) y botón `View project ↘`.
- **Secciones intermedias:** textos de 2 columnas con párrafos largos, imágenes a ancho 1140 px (peel + parallax interno), mockups con teléfono 3D, y sliders horizontales arrastrables ("INITIAL EXPLORATION") con cursor drag (disco blanco con flechas y anillo de progreso).
- **Footer:** plano WebGL del siguiente proyecto que aparece desde abajo (colores del próximo proyecto, `fogColor`); acumular rueda ≈ 2·innerHeight dispara la transición `projectToProject`.
- **UI persistente:** logo, botón de menú, mute (abajo-izq), globo (abajo-centro), © (abajo-der) y barra `.asscrollbar` a la derecha; el nav de texto se esconde al hacer scroll.

---

## 12. Stack técnico y arquitectura front

| Tecnología | Evidencia | Confianza |
|---|---|---|
| **WordPress + tema propio `unseen`** (Yoast SEO, campos tipo ACF) | `/wp-content/themes/unseen/…`, `body.wp-singular.wp-theme-unseen`, `robots.txt` con `# START YOAST BLOCK`, `sitemap_index.xml`; `window.projects[].project.bg_color/light_mode/"0internal_or_external"/project_grid_category` | C |
| **SSR + shell SPA con Highway** | `raw.html` con `data-router-wrapper/-view`; `vendor.js` imprime `Highway v2.2.0` (grep confirmado), cabecera `X-Requested-With: Highway`; `motion.json → transition.spa=true` | C |
| **Highway.js 2.2.0** (Dogstudio) | clase `Core` con `renderers` (default, homeContact, projects, project, world, notFound, ktxPreview, seo) y `transitions.contextual` (`homeToProject, toWorld, toHome, toContact, toProjectMenu, toProject, projectToProject`); `addContextualRoute(...)` en `theme.js` | C |
| **GSAP 3.6.0** (core + CSSPlugin) | `vendor.js`: `version="3.6.0"` (×2: GSAP y ScrollTrigger); su ticker es el RAF de todo el sitio | C |
| **ScrollTrigger 3.6.0** (solo casos) | `version="3.6.0"`; `scrollerProxy` sobre ASScroll | C |
| **CustomEase 3.2.4** | `theme.js` `version="3.2.4"`; `create("projectMenuToProject","M0,0 C0.532,0 0.5,0.5 1,1")` | C |
| **SplitText 3.0.5** (copia embebida, clase `zi`) | `theme.js` `version="3.0.5"`; usos `type:"chars", charsClass:"js-nav-item-chars"` | C |
| **ASScroll** (ashthornton) | `vendor.js` defaults `ease:.075, touchEase:1, touchScrollType:"none"`; `theme.js` `new ASScroll({disableRaf:!0, disableResize:!0, touchScrollType:"transform", lockIOSBrowserUI:!1, disableNativeScrollbar:!1, limitLerpRate:!1})` | C |
| **three.js r143** | `vendor.js` `"143"` (REVISION); un solo canvas `webgl2` | C |
| **EffectComposer de `three/examples/jsm`** (RenderPass, ShaderPass, SavePass, AfterimagePass, FXAA) | `theme.js` (`new …(renderer, rt)`, `tDiffuse`, `SavePass`) | C |
| **troika-three-text** | `aTroikaGlyphBounds`, `uTroikaSDFTextureSize` en `shaders-runtime.glsl`; `sdfGlyphSize:128` (grep) | C |
| **GLTFLoader + DRACOLoader + KTX2/Basis** | `network.json → models` (`*.glb`), `draco_decoder.wasm` 274 KB, `basis_transcoder.wasm` 488 KB, 14 `.ktx2` | C |
| **CSS3DRenderer propio + CSS3DObject** | botón del hero y bloque de contacto dentro de la escena; `cssRenderer.domElement` z-index 60 | C |
| **Howler 2.x + WebAudio BiquadFilter** | globals `Howler`, `Howl`; sprite (`uo.audio`) y `filterTo()` con `Howler.ctx.createBiquadFilter()` | C |
| **SVG.js** | `(0,x.Wj)().addTo(el).size(w,h)`, máscaras `#SvgjsMask…` (`hero.json → special.mask`) | C |
| **Tweakpane** (solo `?debug`) | clase que extiende `Pane`, `urlParams.has("debug")` (grep) | C (no visible al usuario) |
| **Webpack** | `self.webpackChunkunseen`; `manifest.js` + `vendor.js` 1.17 MB + `theme.js` 409 KB | C |
| **Analítica/terceros** | GA4 `G-SHZRDC7G64` y `UA-138901605-1` (`theme.js`), Demandbase, `secure.insightful-cloud-365.com` (16 req), `idx.liadm.com`, `a.usbrowserspeed.com`, `api.company-target.com` | C |
| **Hosting/CDN** | 471 de ≈ 560 requests a `unseen.co`, assets versionados `?v=1793965788706`; proveedor no identificado | C (proveedor NV) |

**Falsos positivos descartados** (`summary.json`/`js-analysis.json`):
- **Taxi.js (@unseenco/taxi):** 0 coincidencias reales. El único "taxi" case-insensitive en `vendor.js` es `\taxis` dentro de un string GLSL (tabulación + `axis`). El router es **Highway**. (La sospecha del orquestador de que usarían su propia librería Taxi no se sostiene.)
- **Lenis / Locomotive / ScrollSmoother:** 0 en `theme.js`, `vendor.js` y CSS. El smooth scroll es ASScroll.
- **jQuery, Contentful, YouTube:** sin coincidencias reales en los bundles propios (regex sobre strings de terceros/gtag).
- **postprocessing (pmndrs):** falso; son los passes de `three/examples/jsm`.
- **Observer (GSAP):** lo que existe es un `IntersectionObserver` extendido propio para dom2webgl.
- **`antialias:false`:** cierto en el contexto, pero el AA se hace con MSAA en el render target del composer + FXAA.
- Los contadores de eases/duraciones de `js-analysis.json` están ×4 (el mismo bundle aparece 4 veces en `assets/js`): solo valen las proporciones.

**Arquitectura de ejecución:** `Highway` (router) → `Renderer` por vista (`onFirstLoad/onEnter/onLeave`) → un `Gl` global con `composerPasses` ordenadas, `AssetLoader`, `TextLoader`, `PageLoader`, `Cursor`, `Navigation`, `Menu`, `Audio`, `ASScroll`, `Dom2Webgl`, `ScrollAnimations`. Estado global en un objeto compartido (`o`) con `mq` (matchMedia), `isTouch`, `urlParams`, `mouse.glNormalized`.

---

## 13. Rendimiento, accesibilidad y SEO

**Rendimiento** (`network.json → perf`; headless sin throttling): DOMContentLoaded 5.05 s, load 10.0 s, 126 recursos en la métrica, **7.1 MB** (7 138 KB). Mayores: `vendor.js` 1.17 MB, `audio.webm` 947 KiB, `room-1.ktx2` 941 KiB, `room-2.ktx2` 879 KiB, `basis_transcoder.wasm` 488 KB, `theme.js` 409 KB, `draco_decoder.wasm` 274 KB. Técnicas buenas: KTX2/Basis, GLB Draco, iluminación horneada, sprite de audio único, cache versionado, `Highway.cache`, loader que cubre la carga, `FPSChecker` adaptativo, `dispose()` por página. Riesgos: ≈ 1.2 MB de JS + ≈ 3 MB de assets GPU antes del primer clic en Enter; scroll con lerp dependiente del framerate (`limitLerpRate:false`). Consola: 2 avisos "GPU stall due to ReadPixels" (raycast/troika); 0 errores.

**Accesibilidad** (mayormente deficiente):
- **Contenido en canvas:** el titular y los textos de caso son WebGL; en el DOM solo hay `<h1>Home</h1>` colapsado. Lectores de pantalla y buscadores no ven el mensaje.
- **Semántica parcial:** `header`, `nav.js-nav-inner`, `main role="main"`; `aria-label` en enlaces de nav ("Index", "Projects", "Contact", "World"); botones circulares con `span.sr` ("Toggle Menu", "Toggle Sound"). El texto dividido en `div` por carácter no tiene `aria-label` en el contenedor [P: se leería letra a letra]. Sin skip link. En `/projects/`: `h1 "Selected Projects"`; en contacto `h2 "Say hello"`.
- **Zoom bloqueado** (`user-scalable=0`, `maximum-scale=1`: incumple WCAG 1.4.4). **Sin `prefers-reduced-motion`** (0 coincidencias en CSS/`theme.js`/`vendor.js`) ni alternativa sin WebGL. Cursor nativo se conserva (bien). Sin banner de consentimiento pese a los trackers.
- **Contraste:** buenos en pares principales (12–16:1); débiles: ítem activo de menú `#d6d6d6` sobre `#f1edeb` (1.25:1) y "Our 2025 Wrapped" blanco sobre escena clara (≈ 2–3:1, hover a `#212121`).
- **Audio** opt-in y muteable (positivo); música no empieza sin gesto.

**SEO** (`hero.json → meta`): `<title>` "Unseen Studio® – Brand, Digital & Motion"; description "We're Unseen Studio, a world-class creative production agency… Design Studio of the Year – Awwwards."; `og:title/description` iguales; `og:image` `/wp-content/uploads/2022/11/social-meta.jpg`; `canonical https://unseen.co/`; `lang="en-GB"`; JSON-LD Yoast `@graph` (WebPage/WebSite/Organization, `dateModified 2026-02-09`); favicon `apple-touch-icon.png` (cambia a ojos con pestaña oculta); sin `manifest`. `robots.txt` abierto con `Sitemap: /sitemap_index.xml` (`page-sitemap.xml` 4 URLs, `project-sitemap.xml` 26 URLs). El contenido indexable depende de metas y de las páginas de caso.

---

## 14. Cómo replicarlo (receta paso a paso)

**Stack recomendado (2026):** Vite + TypeScript; **three.js** actual + `postprocessing` o composer propio; **troika-three-text** para texto SDF; **GSAP 3.13+** (ya incluye SplitText y CustomEase gratis); **Lenis** (`lerp:.075`) o ASScroll para casos; **Highway** o **Taxi.js** para el router (Unseen usa Highway; si quieres la librería de su propio equipo, Taxi sirve igual); **Howler**; GLB Draco + KTX2 (`gltf-transform`, `toktx`); WordPress headless o un CMS cualquiera para los casos. Si no hay presupuesto 3D: sustituir la escena por vídeo/PNG por sala y conservar UI, tipografía, cursor y transiciones por `clip-path`.

**Estructura de proyecto:**
```
src/
  app.ts            // bootstrap: loader → AssetLoader → Gl → router
  gl/               // renderer, composer, passes (screenFx, transition), scenes (home, projects, world), fluid, text
  ui/               // cursor, nav, menu, buttons, mute, filters
  pages/            // renderers Highway por vista (homeContact, projects, project, world)
  shaders/          // *.glsl (fluid, water, headline, card, screenfx, transition)
  audio/            // sprite + filtro
  styles/           // tokens.css (sección 15), base.css, loader.css
public/{models,textures(ktx2),fonts,audio}
```

**Orden de construcción:**
1. Tokens y tipografía (sección 15): `html` con `clamp`, todo en rem, Neue Montreal → Inter Tight, Saol → Instrument Serif Italic.
2. Loader CSS (cubo + cortina) y botón Enter; luego el sistema de **botones** con variables y máscara SVG.
3. Header, menú overlay con `SplitText` por carácter, cursor custom y mute.
4. Canvas fijo + render loop único sobre `gsap.ticker`; cámara con path + mouse.
5. Escena home: GLB horneados con `MeshBasicMaterial`, agua con reflexión, esfera matcap; post-proceso (aberración + grano).
6. Titular en troika + shader de reveal + fluido.
7. Router (Highway) y transiciones: primero fades, luego zoom-through con 2 render targets, luego wipe de proyecto.
8. `/projects/`: scroll virtual + tarjetas curvadas + filtros; luego casos con `animate-from` y dom2webgl.
9. Audio (sprite + lowpass), fallback `prefers-reduced-motion`, `h1` real y `aria-label` (corrigiendo lo que el original omite).

### Receta R1 — Loader con cubo CSS 3D + cortina de progreso (valores medidos)
```css
.loader{position:fixed;inset:0;background:#212121;color:#424242;z-index:12000;display:flex;align-items:center;justify-content:center;text-align:center}
.loader__wrap{perspective:32rem;position:absolute;top:-9rem;z-index:-1}          /* la perspectiva va aquí */
.loader__box{width:8rem;height:8rem;margin:0 auto 1rem;position:relative;transform-style:preserve-3d}
.loader__box>div{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:4rem;background:#212121}
.loader__box>div:nth-child(1){transform:rotateY(0) translateZ(4rem)}
.loader__box>div:nth-child(2){transform:rotateY(-90deg) translateZ(4rem)}
.loader__box>div:nth-child(3){transform:rotateX(-90deg) rotate(-90deg) translateZ(4rem)}
.loader__box>div:nth-child(4){transform:rotateX(180deg) rotate(-90deg) translateZ(4rem)}
.loader__box>div:nth-child(5){transform:rotateX(90deg) translateZ(4rem)}
.loader__box>div:nth-child(6){transform:rotateY(90deg) rotate(90deg) translateZ(4rem)}
.loader--animate .loader__box{animation:spin 4s cubic-bezier(.34,1.56,.64,1) infinite}
@keyframes spin{0%{transform:rotateY(0) rotateX(0)}16.6%{transform:rotateY(90deg)}33.3%{transform:rotateY(90deg) rotate(90deg)}
 50%{transform:rotateY(180deg) rotate(90deg)}66.6%{transform:rotateY(180deg) rotateX(-90deg) rotate(90deg)}
 83.3%{transform:rotateY(270deg) rotateX(-90deg) rotate(90deg)}100%{transform:rotateY(270deg) rotateX(-90deg) rotate(90deg) rotateX(90deg)}}
/* cortina rosa: clon del contenido con colores invertidos, contra-movimiento */
.loader__progress{position:absolute;inset:0;background:#efded9;color:#212121;overflow:hidden;transform:translateY(100%);transition:transform 1s ease-out}
.loader__progress>div{height:100%;transform:translateY(-100%);transition:transform 1s ease-out;display:flex;align-items:center;justify-content:center}
```
```js
const set = pct => { progress.style.transform=`translateY(${100-pct}%)`; inner.style.transform=`translateY(${-(100-pct)}%)` }
let done=0; assets.forEach(p=>p.then(()=>{ done++; set(done/assets.length*100) }))
Promise.all(assets).then(()=>{
  gsap.to(cube,{scale:0,autoAlpha:0,duration:.5,ease:'power2.out',delay:.5})
  gsap.to([enterBtn,noAudio],{autoAlpha:1,duration:.5,ease:'power2.inOut',delay:.5})
})
enterBtn.onclick = () => { Howler.mute(false); gsap.timeline({defaults:{ease:'expo.inOut'}})
  .to(loader,{autoAlpha:0,duration:1},0).to(inner,{autoAlpha:0,scale:1.8,duration:1.1},0) }
```
Ojos: SVG con dos `clipPath`, pupilas con `x += (target-x)*.1` por frame y párpados con un timeline cuyo `progress` = `1 - easeOut(clamp(dist/ancho))`.

### Receta R2 — Cursor óvalo con squeeze y píldora sobre links
```js
const root=document.querySelector('.cursor'), ring=root.querySelector('.cursor__circle')
const m={x:-100,y:-100}, p={x:0,y:0}; let locked=false
addEventListener('mousemove',e=>{ if(!locked){m.x=e.clientX;m.y=e.clientY} })
gsap.ticker.add(()=>{
  const dx=Math.round(m.x-p.x), dy=Math.round(m.y-p.y); p.x+=dx*.2; p.y+=dy*.2
  root.style.transform=`translate3d(${p.x}px,${p.y}px,0)`
  if(locked) return
  const sq=Math.min(Math.hypot(dx,dy)/200,.55), a=Math.atan2(dy,dx)*180/Math.PI
  ring.style.transform=`rotate(${a}deg) scale(${1+sq},${1-sq})`
})
document.querySelectorAll('a,button').forEach(el=>{
  el.addEventListener('mouseenter',()=>{ locked=true; const r=el.getBoundingClientRect()
    gsap.set(ring,{rotate:0,scale:1})
    gsap.to(m,{x:r.left+r.width/2,y:r.top+r.height/2,duration:.2,ease:'expo.out'})
    gsap.to(ring,{width:r.width,duration:.65,ease:'expo.inOut'}) })
  el.addEventListener('mouseleave',()=>gsap.to(ring,{width:'2.2rem',duration:.2,ease:'expo.out',onComplete:()=>{locked=false}}))
})
```
```css
.cursor{position:fixed;z-index:11000;pointer-events:none;display:flex;align-items:center;justify-content:center}
.cursor__inner{width:7rem;height:7rem;transform:translate(-50%,-50%);display:flex}
.cursor__circle{width:2.2rem;height:2.2rem;border:1.5px solid #212121;border-radius:1.2rem;margin:auto}
```

### Receta R3 — Texto que rueda carácter a carácter a la versión serif itálica
```html
<a class="nav-item"><span class="t">Projects</span><span class="t t--hover">Projects</span></a>
```
```css
.nav-item{position:relative;overflow:hidden;font:400 1.2rem/1.1 'Neue Montreal';padding:.15rem .75rem}
.t--hover{position:absolute;left:0;top:0;opacity:0;font:italic 300 1.3rem/.9 'Saol Display'}
.t div{margin:0 -.2rem;padding:0 .2rem}  /* chars de SplitText: no recortar cursivas */
```
```js
const a=SplitText.create('.t',{type:'chars'}).chars, b=SplitText.create('.t--hover',{type:'chars'}).chars
gsap.set(b,{yPercent:150}); gsap.set('.t--hover',{opacity:1})
const play=(down)=>gsap.timeline({defaults:{ease:'circ.inOut'}})
  .to(a,{yPercent:down?-120:0,stagger:{each:.014}}).to(b,{yPercent:down?0:150,stagger:{each:.014}},'<0.014')
item.onmouseenter=()=>play(true); item.onmouseleave=()=>play(false)
```

### Receta R4 — Botón pastilla con texto que rueda y borde que se redibuja
```js
// svg con rect (rx 1.3em, stroke 2px) enmascarado por 3 rects: R, B, L
const border=gsap.timeline({paused:true})
  .set(R,{height:'18%'}).to(R,{width:'50%',ease:'expo.in',duration:.25})
  .to(R,{height:'100%',ease:'none',duration:.12}).to(B,{width:'100%',ease:'none',duration:.12},'-=0.01')
  .to(L,{height:'100%',ease:'none',duration:.12}).to(L,{width:'51%',ease:'expo.out',duration:.25})
const label=gsap.timeline({paused:true,defaults:{ease:'expo.inOut',duration:.6}})
  .to(txt,{y:'250%'}).to(txtClone,{y:0,duration:.8},'<').to(icon,{x:0},'<')   // clon parte en y:-38px/-120%, icono en x:200%
btn.onmouseenter=()=>{border.play();label.play()}; btn.onmouseleave=()=>{border.reverse();label.reverse()}
```

### Receta R5 — Smooth scroll con ASScroll + ScrollTrigger (sin Lenis)
```js
import ASScroll from '@ashthornton/asscroll'
const as=new ASScroll({disableRaf:true,touchScrollType:'transform',limitLerpRate:false}) // ease .075 por defecto
gsap.ticker.add(()=>as.update()); as.enable()
ScrollTrigger.defaults({scroller:as.containerElement})
ScrollTrigger.scrollerProxy(as.containerElement,{
  scrollTop(v){ return arguments.length ? as.scrollTo(v) : as.currentPos },
  getBoundingClientRect:()=>({top:0,left:0,width:innerWidth,height:innerHeight})})
as.on('update',ScrollTrigger.update)
gsap.utils.toArray('[data-fade-up]').forEach(el=>gsap.from(el,{autoAlpha:0,y:30,duration:1.5,ease:'expo.out',
  clearProps:'all',scrollTrigger:{trigger:el,once:true}}))
```
Equivalente moderno: Lenis con `lerp:.075` + `lenis.on('scroll',ScrollTrigger.update)`.

### Receta R6 — Escena persistente: cámara por path + mouse + respiración
```js
const s1=new THREE.Vector2(), s2=new THREE.Vector2(), q=new THREE.Quaternion(), e=new THREE.Euler(), state={progress:1}
gsap.ticker.add((t)=>{
  s1.lerp(mouse,.075); s2.lerp(mouse,.02)
  cam.position.copy(path.getPointAt(state.progress)); cam.lookAt(target.getPointAt(state.progress))
  cam.position.x+=Math.sin(t*.21)*.0026; cam.position.y+=Math.cos(t*.17)*.0026        // brownian suave
  e.set(s1.y*.035,-s1.x*.135,-.05*(s1.x-s2.x)); cam.quaternion.multiply(q.setFromEuler(e))
  composer.render()
})
// ir a /contact: gsap.to(state,{progress:0,duration:3,ease:'power4.inOut'})
```

### Receta R7 — Router con transiciones contextuales y dos escenas en render targets
```js
class Core extends Highway.Core{ constructor(){ super({renderers:{default:Page,projects:Projects},
  transitions:{default:Fade,contextual:{toProjects:ZoomThrough}}})
  this.addContextualRoute?.('/','/projects/','toProjects') } }   // en Highway 2 se sobrescribe beforeFetch para mapear from→to
class ZoomThrough extends Highway.Transition{
  out({from,done}){ passes.save.forEach(p=>p.enabled=true); transition.enabled=true
    gsap.fromTo(transition.uniforms.uProgress,{value:0},{value:1,duration:3,ease:'power4.inOut',
      onComplete:()=>{ from.remove(); done() }}) }
  in({done}){ done() } }
```

### Receta R8 — Sprite de audio con filtro lowpass al "sumergirse"
```js
Howler.mute(true)
const sfx=new Howl({src:['a.webm','a.mp3'],sprite:{backing:[0,30747,true],hover:[37600,500],menu_swoosh:[40000,1071]}})
enter.onclick=()=>{ Howler.mute(false); const id=sfx.play('backing'); sfx.fade(0,1,1000,id)
  const f=Howler.ctx.createBiquadFilter(); f.type='lowpass'; f.frequency.value=20000
  Howler.masterGain.disconnect(); Howler.masterGain.connect(f); f.connect(Howler.ctx.destination); window.lp=f }
const sink=(to,sec)=>window.lp.frequency.exponentialRampToValueAtTime(to,Howler.ctx.currentTime+sec)
// entrar a projects: lp.frequency.value=14000; sink(160,1)  ·  volver: sink(20000,1.8)
```

### GLSL originales (técnica con valores medidos)

**(a) Post-proceso: aberración espectral de 5 muestras + barril + grano**
```glsl
uniform sampler2D tDiffuse; uniform float uTime, uAmount; varying vec2 vUv; // uAmount = bend*maxDistort ≈ -0.06
float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec3 spectrum(float t){ float w=1.-abs(2.*t-1.); return vec3(step(t,.5),1.,1.-step(t,.5))*vec3(1.-w,w,1.-w); }
void main(){
  vec3 sum=vec3(0.), wsum=vec3(0.);
  for(int i=0;i<5;i++){ float t=float(i)/5.; vec2 c=vUv-.5; vec2 uv=vUv+c*dot(c,c)*uAmount*t;
    vec3 w=spectrum(t); sum+=w*texture2D(tDiffuse,uv).rgb; wsum+=w; }
  vec3 col=sum/wsum + hash(gl_FragCoord.xy+uTime)*.07;     // grano ≈ 7 %
  gl_FragColor=vec4(col,1.);
}
```
**(b) Fluido: splat + advección** (dos targets half-float ping-pong 128–256 px; luego divergencia → Jacobi 1–2 it. → resta de gradiente)
```glsl
uniform sampler2D uVel; uniform vec2 uCell,uMouse,uPrev,uForce; uniform float uRadius,uDamp; varying vec2 vUv;
float seg(vec2 p,vec2 a,vec2 b){ vec2 pa=p-a,ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.)); }
void main(){ vec2 v=texture2D(uVel,vUv-texture2D(uVel,vUv).xy*uCell).xy;      // semi-lagrangiana
  float d=smoothstep(uRadius,0.,seg(vUv,uPrev,uMouse)); v=clamp((v+uForce*d)*uDamp,-1.,1.);  // uDamp .999
  gl_FragColor=vec4(v,0.,1.); }
```
**(c) Reveal por ruido desde una esquina (titular / TextReveal)**
```glsl
uniform float uProgress; varying vec2 vUv;
float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y); }
void main(){ float dist=length((vUv-vec2(0.,1.))*vec2(1.,1./1.6)*.75); float n=vn(vUv*15.);
  float sm=.1, p=mix(-sm,1.+sm,uProgress), edge=smoothstep(p-sm,p+sm,n);
  float a=1.-smoothstep(uProgress-edge,uProgress,dist);
  gl_FragColor=vec4(vec3(.208),a); }                         // #353535
```
**(d) Curvatura de tarjeta (vertex)** — `p.z -= 1200.*smoothstep(130.,530.,worldY)` más ripple `sin((x-y)*.02 - uTime*2.)*12.` y `u_velocity` para la flexión extra.
**(e) Zoom-through entre escenas**
```glsl
uniform sampler2D uFrom,uTo,uNoise; uniform float uProgress,uTime; varying vec2 vUv;
void main(){ float n=texture2D(uNoise,vec2(vUv.x*.1,vUv.y)+uTime*.04).g, p=uProgress-.05+n*.06;
  float k=pow(abs(smoothstep(0.,1.,p*2.-vUv.y+.5)),20.);
  gl_FragColor=mix(texture2D(uFrom,(vUv-.5)*(1.-k)+.5),texture2D(uTo,(vUv-.5)*k+.5),k); }
```

---

## 15. Design tokens

```css
:root{
  /* color */
  --c-offblack:#212121; --c-black:#000; --c-white:#fff;
  --c-pink:#efded9;          /* fondo Enter / cortina del loader */
  --c-menu:#f1edeb;          /* panel de menú */
  --c-loader-text:#424242; --c-muted:#d6d6d6; --c-chip-border:#e7e7e7; --c-chip-hover:#cacaca; --c-chip-active-text:#faf6f4;
  --c-gl-text:#353535;       /* base del titular WebGL */
  --c-iri-1:#ffffff; --c-iri-2:#eecfff; --c-iri-3:#b5bbff; --c-iri-4:#f4e0ff; /* tinte iridiscente */
  --c-water:#e2e5f6; --c-land:#dbaacc; --c-fog-home:#e0cfcf; --c-fog-projects:#e5e5e5; --c-world:#050505;
  --c-accent-heart:#ff4e1b; --c-eyelid:#f8d8d8; --c-overlay:rgba(0,0,0,.5);
  /* tipografía */
  --f-sans:"Neue Montreal","Inter Tight",system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;
  --f-serif:"Saol Display","Instrument Serif",Georgia,Cambria,"Times New Roman",serif;
  --fs-root:clamp(14px,1vw,38px);          /* 14 / 14.4 @1440 / 19.2 @1920 */
  --fs-hero-gl:5.55rem;                    /* ≈ 80 px @1440, visual (WebGL) */
  --fs-hello:6rem;  --fs-menu:6.25rem;  --fs-h1:4rem;  --fs-contact-link:2rem;
  --fs-addr:1.2rem; --fs-nav:1.2rem; --fs-btn:1.05rem; --fs-city:.8rem; --fs-sub:.9rem;
  --fs-filter:.8rem; --fs-count:.625rem; --fs-micro:.7rem; --fs-hold:.5rem;
  --lh-display:.9; --lh-menu:1; --lh-body:1.5; --ls-display:-.1rem; --ls-h1:-.02em; --ls-loader:-.025rem; --ls-gl:-.04em;
  --fw-light:300; --fw-regular:400; --fw-medium:500;
  /* espaciado y layout (rem) */
  --sp-1:.35rem; --sp-2:.55rem; --sp-3:.8rem; --sp-4:1rem; --sp-5:1.5rem; --sp-6:2rem; --sp-7:2.5rem; --sp-8:3rem; --sp-9:5rem;
  --edge:2rem; --header-h:5.7rem; --menu-w:41rem; --container:80rem;
  --bp-xs:414px; --bp-sm:768px; --bp-md:1024px; --bp-lg:1366px; --bp-xlg:1921px;
  /* radios y bordes */
  --r-pill:1.5rem; --r-chip:200px; --r-filters:1.875rem; --r-circle:100%; --r-cursor:1.2rem; --r-card:0;
  --bw-btn:1px; --bw-cursor:1.5px;
  --size-circle:2.7rem; --size-hit:3.7rem; --size-cursor:2.2rem; --size-cursor-box:7rem; --size-loader-box:8rem;
  /* easing */
  --ease-out-expo:cubic-bezier(.16,1,.3,1); --ease-in-out-expo:cubic-bezier(.87,0,.13,1);
  --ease-soft-out:cubic-bezier(.19,1,.22,1); --ease-overshoot:cubic-bezier(.34,1.56,.64,1);
  /* duraciones */
  --d-hover:.4s; --d-color:.5s; --d-arrow:1s; --d-fade:.7s; --d-loader-progress:1s; --d-cube:4s;
  --d-reveal:1.5s; --d-reveal-gl:3.5s; --d-page:3s; --d-page-short:1.5s; --d-char-stagger:.014s;
  /* lerps (JS) */
  --lerp-cursor:.2; --lerp-camera:.075; --lerp-camera-slow:.02; --lerp-scroll-projects:.05; --lerp-asscroll:.075; --lerp-slider:.15;
  /* z-index */
  --z-naked-loader:39; --z-canvas:40; --z-ui:50; --z-mute:60; --z-css3d:60; --z-menu:70; --z-header:80; --z-asscrollbar:900; --z-cursor:11000; --z-loader:12000;
}
html{font-size:var(--fs-root)}
body{font:400 1rem/1.5 var(--f-sans);color:#000;background:var(--c-pink);overflow-y:hidden}
::selection{background:#fff;color:var(--c-offblack)}
```

---

## 16. Patrones reutilizables para skills

- `preloader-logo-reveal` — cubo CSS 3D de letras U-N-S-E-N-E (4 s con overshoot) sobre `#212121` con cortina rosa que sube con el % real de carga (`.loader`, `.loader__progress`).
- `preloader-barra-progreso` — progreso como cortina a pantalla completa con contra-movimiento del contenido (`translateY(100−pct%)` / `−(100−pct)%`, `transition 1s ease-out`).
- `intro-boot-retro` — pantalla "Enter / Enter without audio" que exige gesto para activar el audio, con ojos SVG que siguen el mouse y se vuelven corazón al hover.
- `hero-3d-interactivo` — escena three.js de pantalla fija con cámara sobre `CatmullRomCurve3`, paralaje de mouse (lerp .075/.02), brownian motion y titular troika en la home.
- `escena-3d-scroll-driven` — (variante) viaje de cámara controlado por navegación en vez de scroll (`cameraPathProgress` 1→0 en 3 s `power4.inOut`).
- `tipografia-display-gigante` — titular que mezcla sans y serif itálica ("Creating the / unexpected") y casos con "PROJECTS/ BLUEYARD" en dos tipografías.
- `shader-gradiente-noise` — reveal por ruido radial desde la esquina sup-izq con tinte iridiscente de 4 colores guiado por simulación de fluido.
- `shader-grano` — grano animado ≈ 7 % (`hash12(gl_FragCoord.xy+u_time)`) en un `screenFxPass` global.
- `shader-rgb-shift` — aberración cromática espectral de 5 muestras con distorsión de barril (`u_maxDistort 5→.4` en la intro).
- `shader-displacement-imagen` — tarjetas de proyecto con curvatura por posición Y/velocidad, ripple y desplazamiento por fluido; escala interna 1.1 en hover.
- `galeria-webgl-infinita` — `/projects/`: cuadrícula 2 col de planos WebGL con scroll virtual (lerp .05), mariposas boids y filtros que reordenan con stagger .035.
- `scroll-virtual-webgl` — la rueda/drag mueve `scrollPos` y la velocidad alimenta un uniform que deforma el contenido.
- `smooth-scroll-custom` — ASScroll (lerp .075) con `ScrollTrigger.scrollerProxy` en los casos de estudio; barra `.asscrollbar` custom.
- `parallax-capas` — parallax interno por UV en imágenes GL (`u_innerY −.2→.1`, `u_innerScale 1.2→1`, scrub) y paralaje de cámara por mouse.
- `reveal-imagen-escala` — `webglPeelEffect`: el plano entra con borde curvado (`u_progress 0→1.5`, scrub `top bottom`→`bottom 70%`).
- `reveal-letras-stagger` — `SplitText chars` con `yPercent` y stagger .014 (nav) / .03 (menú); reveal por glifo en troika (stagger .03, .9 s `expo.inOut`).
- `fade-up-intersection` — atributos `animate-from/animate-to` + ScrollTrigger `once`; presets `fade`/`fadeUp` (1.5 s `expo.out`, y 30).
- `hover-texto-rueda` — texto duplicado en dos capas que ruedan carácter a carácter y cambian a Saol italic (`circ.inOut`, .014).
- `hover-boton-relleno` — píldora con relleno que sube, texto que rueda a la capa clonada y borde SVG que se redibuja con 3 máscaras (`expo.in/out`).
- `boton-magnetico` — variante: el cursor "salta" al centro del link y su anillo se ensancha al ancho del elemento (`expo.out .2 s` + `expo.inOut .65 s`).
- `cursor-custom` — anillo 2.2rem (borde 1.5px) con lerp .2 y squeeze por velocidad, sin ocultar el cursor nativo; se elimina en touch.
- `cursor-con-etiqueta` — estados `drag` (flechas + anillo de progreso), `video` (play/pause + progreso), `hold` ("Click & Hold") y `hide`.
- `drag-para-explorar` — `/world/` (esfera de tarjetas con inercia `.96`) y sliders de casos con cursor drag.
- `menu-overlay-fullscreen` — panel derecho `#f1edeb` de 41rem (pantalla completa en móvil) con ítems serif de 90 px y cambio carácter a carácter a cursiva.
- `header-auto-ocultable` — en casos, el nav sale hacia la derecha al hacer scroll (`expo.in`, stagger −.04) y los puntos del menú se separan.
- `transicion-pagina-webgl` — zoom-through entre dos render targets (3 s `power4.inOut`) y wipe direccional al color del proyecto (2 s).
- `transicion-pagina-overlay` — `NakedLoader` blanco/color si el destino tarda >500 ms; loader de entrada de 1 s `expo.inOut`.
- `transicion-elemento-compartido` — scroll→siguiente caso: planos del footer mezclan color y título con scrub por rueda acumulada (2·innerHeight) y redirección Highway.
- `sonido-ambiente` — música `backing` en loop con fade 1 s y filtro lowpass 14 kHz→160 Hz al "sumergirse" en proyectos.
- `toggle-sonido` — botón de ecualizador de 5 barras que baila en hover y se oscurece al mutear; opt-in en el loader.
- `case-study-plantilla` — hero en dos tipografías con modelo 3D, overview + SERVICES/DATE/CLIENT/LOCATION, planos peel/parallax, sliders y footer "siguiente proyecto".
- `filtros-archivo` — chips con contador (All 20 / Branding 5…) que reordenan tarjetas WebGL con z-stagger; en móvil se colapsan a un botón "Filter".
- `particulas` — polen billboard (300) y mariposas boids GPGPU que esquivan el mouse.
- `postprocesado-crt` — variante en `/world`: scanlines, afterimage y glitch RGB sobre fondo `#050505`.
- `lista-indice-proyectos` — los ítems del menú (01–04) con número en superíndice y activo en sans gris `#d6d6d6`.

---

## 17. Evidencia, verificación e incertidumbres

> **Evidencia cruda no incluida en el repo.** Los archivos citados en este análisis (`hero.json`, `motion.json`, `fluid-type.json`, `css-analysis.json`, `network.json`, `all.css`, `extra/*`, `shaders-*.glsl`, bundles de JS, etc.) provienen de la captura original y **no se distribuyen**. Solo se incluyen las capturas de pantalla en `referencias/capturas/unseen/`: `shots/`, las hojas `sheet-*.jpg` y los sondeos/imágenes citados en `probes/` y `extra/` (misma ruta relativa que en el texto; un nombre sin directorio se busca en esas carpetas). Cualquier otra ruta es solo trazabilidad y no se puede abrir.

### Qué se verificó y cómo (≥ 30 afirmaciones contrastadas con evidencia cruda)
| # | Afirmación de los borradores | Cómo | Resultado |
|---|---|---|---|
| 1 | Highway v2.2.0 | `grep -o 'Highway v[0-9.]*'` en `vendor.js` | Confirmado |
| 2 | three.js r143 | `"143"` en `vendor.js` | Confirmado |
| 3 | GSAP 3.6.0 y ScrollTrigger 3.6.0 | `version="3.6.0"` ×2 en vendor | Confirmado |
| 4 | CustomEase 3.2.4 y SplitText 3.0.5 | `version=` en `theme.js` | Confirmado |
| 5 | ASScroll lerp .075 y opciones de instanciación | defaults en vendor + `new ASScroll({...})` en theme | Confirmado |
| 6 | No usan Lenis/Locomotive | `grep -ci lenis` = 0 | Confirmado |
| 7 | No usan Taxi.js | `grep -ci taxi`: 1 hit en vendor = `\taxis` en un shader | Confirmado (falso positivo explicado) |
| 8 | Sin `prefers-reduced-motion` | `grep -c` en all.css/theme/vendor = 0; `reducedMotion []` | Confirmado |
| 9 | `html{font-size:clamp(14px,1vw,38px)}` | `all.css`, `fluid-type.json` (14/14/14.4/19.2) | Confirmado |
| 10 | Loader `#212121`, z 12000, cortina `#efded9` | CSS inline en `raw.html` | Confirmado |
| 11 | Cubo `4s cubic-bezier(.34,1.56,.64,1)` y keyframes | `raw.html` + `css-analysis.keyframes` | Confirmado (con matiz de `perspective`) |
| 12 | Paleta de botones por variables | `all.css` (`.btn--fill/.btn--border`) | Confirmado |
| 13 | `::selection #fff/#212121` | `all.css` | Confirmado |
| 14 | Cursor: anillo 2.2rem, borde 1.5px, z 11000, speed .2, squeeze máx .55 | `all.css` + `theme.js` (`getSqueeze`, `speed=.2`) | Confirmado |
| 15 | Nav hover: `circ.inOut`, stagger .014, yPercent −120/150 | `theme.js` (`mouseEvents`) + `motion.json` (−22.8/25.27 px) | Confirmado |
| 16 | Botón de menú: rotate 180° `expo.inOut` .5 s, bg scale 1.15 | `theme.js` (`menuToggleHoverTL`) | Confirmado |
| 17 | Hover de tarjeta de projects: `u_innerScale 1.1`, .3 s `power2.out` | `theme.js` | Confirmado (y distinguido del 1.05/.5 s `expo.out` de World) |
| 18 | `u_maxDistort 5 → .4`, 1.5 s `power2.out` | `theme.js` | Confirmado |
| 19 | `cameraTranslateZ .05→0` 2 s `power4.out`; `uProgress` 4 s `power4.out` | `theme.js` | Confirmado |
| 20 | Cámara path 3 s `power4.inOut` Home↔Contact | `theme.js` | Confirmado |
| 21 | Mouse lerp .075 / .02 y focal 36/42 mm | `theme.js` (`setFocalLength`) | Confirmado |
| 22 | Scroll de projects `+= .05·(target−smooth)` | `theme.js` (`updateScrollPos`) | Confirmado |
| 23 | Presets `fade`/`fadeUp` 1.5 s `expo.out`, `webglTextReveal` 3.5 s `power2.out` | `theme.js` (`registerEffect`) | Confirmado |
| 24 | FPS tiers `[15,30,45,55]`, `?forcehq`, `?skiploader` | `theme.js` | Confirmado |
| 25 | Pasto 5k/15k/25k según breakpoint | `theme.js` (`25e3`/`15e3`/`5e3`) | Confirmado |
| 26 | Rutas contextuales de Highway | `theme.js` (`addContextualRoute`) | Confirmado |
| 27 | Sprite de audio | `theme.js` (`uo.audio` JSON) | **Corregido** (ver abajo) |
| 28 | Perf: DCL 5.05 s, load 10 s, 7 138 KB, 126 recursos | `network.json → perf` | Confirmado |
| 29 | Pesos de assets (audio, ktx2, wasm, vendor/theme) | `network.json → all[].len` | Confirmado (audio 970 343 B) |
| 30 | 26 URLs de proyecto, 4 páginas | `extra/pr.xml`, `extra/p.xml` | Confirmado |
| 31 | GA4 `G-SHZRDC7G64` y UA-138901605-1 | `raw.html` y `theme.js` | Confirmado |
| 32 | Filtros All 20/Branding 5/Digital 20/Motion 5/Experiment 6 | captura `proj-0.jpg` | Confirmado |
| 33 | Hubtown externo → `window.open` | `theme.js` (`isExternal`) | Confirmado |
| 34 | Texto base GL `#353535` | 3487029 decimal = `0x353535` | Confirmado |
| 35 | Tamaños de tipografía (86.4/57.6/90/28.8/17.28/15.12 px) | `hero.json → typo`, `mobile.json` | Confirmado |
| 36 | Consola sin errores; 2 avisos `ReadPixels` | `console.json`, `errors.json` | Confirmado |

### Correcciones hechas a los borradores
1. **Ancho del menú:** A decía "41 %"; el CSS es `max-width:41rem` (590 px a 1440, 787 px a 1920).
2. **Barras del mute:** A decía 4; son **5** (`[.4,.3,1,.8,.6]`, 5 `mute-btn__icon-line` en `raw.html`).
3. **Sprite de audio:** B mezcló inicios y duraciones (p. ej. "world-intro 12 800", "backing 0–30 747", "contact_swoosh 4 500" como inicio). Los inicios reales son 0, 31200, 32400, 37600, 38800, 40000, 42200, 44400, 47600, 48800, 55000, 68200; las duraciones son las de la tabla de 8.9.
4. **Receta del cubo (B-R1):** la `perspective:32rem` va en `.loader__wrap`, no en el cubo; los keyframes llevan `rotateX(0)` explícito; las caras tienen `padding:5rem`; el wrapper está en `top:-9rem`.
5. **Ojos del loader:** B decía "311×233 px"; es el viewBox: se renderizan en un contenedor de 12.8rem / 14.4rem (≥768), dentro de la capa rosa, asimétricos y ocultos (`display:none; scale 0`) hasta tras la carga. A medía ≈ 110×85 px: es solo la zona visible de los ojos.
6. **Barra de scroll:** A (10 px) y B (20 px) tenían razón en parte: contenedor `.asscrollbar` 20 px, thumb de 10 px.
7. **Banner de cookies:** A lo marcó "no analizado"; se comprobó que **no existe** en DOM/CSS/JS (0 coincidencias) aunque se cargan trackers.
8. **Plantilla de caso de estudio:** A la dejó [NV] y decía que el clic en tarjeta "no navegó"; B abrió `/projects/blue-yard/` y explicó el fallo: Hubtown es proyecto externo (`window.open` en pestaña nueva). Se documentó la plantilla (11.4) con las capturas de `probes/p4-case`.
9. **Píldora del hover de nav:** A hablaba de "contorno píldora de 1 px" como estilo del enlace; es el **cursor-anillo** ensanchado al ancho del link (no hay borde CSS en `.nav-item`).
10. **Color del titular WebGL:** A decía `#212121`; el color base del shader es `#353535` con tinte iridiscente (`#FFFFFF #EECFFF #B5BBFF #F4E0FF`).
11. **Tiempos del preloader:** A situaba la pantalla Enter "≈ 4.2 s"; en `sheet-intro.jpg` el botón Enter aparece a ≈ 6 s y los ojos a ≈ 8.5 s (la cortina llega al 100 % a ≈ 4.2 s). En móvil aún no está a los 9 s.
12. **Icono del globo del menú:** A decía que solo aparece en hover; el CSS lo inicia en `opacity:0; scaleX(0)` pero la captura `menu-desktop.jpg` lo muestra visible tras abrir: lo revela el timeline de apertura y se anima en hover.
13. **Hover de tarjetas:** se separó el de `/projects/` (1.1, .3 s `power2.out`) del de `/world/` (1.05, .5 s `expo.out`).
14. **Snippet R5 de B:** usaba `arguments` dentro de una arrow function (no existe); se reescribió con `scrollTop(v){…}`.
15. **Router:** se resolvió la expectativa del orquestador (Taxi.js) con la prueba del falso positivo (`\taxis`); el router es Highway.
16. **Z-index:** quedó fijado loader 12000 > cursor 11000 (A lo listaba de forma ambigua).
17. **Contradicción A/B sobre scroll de la home:** ambos coinciden en que no hay scroll; se unificó el mecanismo (cámara por path, no `wheel`).
18. **Botón "View our work" en móvil:** B decía negro y A blanco; la primera captura móvil lo muestra negro y las siguientes blancas. Se dejó como no resuelto.

### Lo que queda dudoso o no verificado
- Los otros 25 casos de estudio, `2025.unseen.co` y `/ai-seo-test-page/` no se abrieron; solo Blue Yard sirve de plantilla.
- Layout móvil de `/projects/`, `/world/`, `/contact/` y casos: no capturado (tarjetas a 1 col y "Filter" son [P]).
- Tamaño exacto del titular WebGL (≈ 80 px es medida visual) y posiciones del hero (±5 px).
- Colores de la escena 3D: muestreados visualmente, no valores de shader (salvo agua, pasto, niebla, texto).
- Direcciones de London: reconstruida del outline [P]; Bristol confirmada.
- `/world/`: arrastre y apertura de un ítem con detalle CSS3D no probados; parámetros de `AfterimagePass/edgeWarp` salen del código.
- Boids, pasto y partículas identificados por uniforms/glb, sin análisis línea a línea.
- Proveedor de hosting/CDN no identificado; audio no escuchado; el rol de la etiqueta "BLUEYARD & US" en el header del caso no está claro.
- Tiempos de intro dependen de red (±300 ms); los de GSAP son exactos.
- `SplitText 3.0.5` es copia del plugin que fue de pago; al replicar usar GSAP ≥ 3.13 o spans manuales.

### Fallos de captura
- `sheet-inner1.jpg`, `sheet-inner2.jpg`, `sheet-transition.jpg`, `inner-pages.json`: solo muestran el loader/Enter (`goto` directo reinicia el preloader).
- Las transiciones se documentaron con los sondeos `probes/projects/toproj-*`, `probes/inner/tocontact-*`, `probes/p3-case/toproject-*`.
- Las ráfagas de Playwright tienen latencia (~150 ms), por eso los tiempos finos se tomaron del código.
- El clic en el filtro "Motion" por texto dio timeout (texto dentro de un botón con superíndice): sin impacto.
- Sondeos usados: `probes/projects`, `probes/inner` (previos) y `probes/p1-home … p5-menu`; en esta fase de edición no fue necesario lanzar sondeos nuevos.
