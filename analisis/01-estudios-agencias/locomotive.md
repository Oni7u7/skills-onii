# Locomotive — Análisis de diseño "del esqueleto a la piel"

> URL: https://locomotive.ca/en · fecha de captura 2026-12-10 · categoría: **agencia-estudio** · páginas analizadas: `/en` (home, a fondo), `/en/work`, `/en/work/lightship-1` (case study), `/en/agency`, `/en/careers`, `/en/contact` (L.I.S.A.), 404 y `/en/blog` (estas dos últimas por sondeo/HTML) · método: Chrome 157 headless con GPU real, desktop 1440×900 y móvil Pixel 7 412×915 (viewport útil 412×839), capturas por scroll, sondeos interactivos propios, análisis de todo el CSS (`all.css`, `extra/main.fmt.css`) y del bundle `app.js` (2.55 MB sin comprimir). Rutas de evidencia relativas a `captures/locomotive/` (evidencia cruda no distribuida; solo capturas en `referencias/capturas/locomotive/`).
> Niveles de confianza: **[C]** confirmado (código y/o captura) · **[P]** probable (deducido) · **[NV]** no verificado.

---

## 0. Ficha rápida

| Campo | Valor |
|---|---|
| **Qué es** | Sitio corporativo + portafolio de **Locomotive®**, agencia digital independiente de Montréal (fundada en 2008; JSON-LD `foundingDate: 2008`, `slogan: "Digital-first Design™"`). Home = hero con video, prueba de liderazgo (7× Awwwards Agency of the Year 2018–2024) con anillo 3D, lista gigante de proyectos, manifiesto + escaneo 3D del equipo, "Extras (13)" y un footer-póster tipográfico. |
| **A quién va dirigido** | Directores de marca/marketing de empresas medianas y grandes (clientes visibles: Lightship, Wolverine Worldwide, The Drake Hotel, Dulcedo, Scout Motors, SiriusXM) → generar leads ("Let's talk"); secundariamente talento creativo/dev (Careers), industria y jurados (premios, librería Locomotive Scroll) y asistentes de IA (`llms.txt`, `/en.md`). |
| **Autor/estudio** | Locomotive (in-house) [P]: plantillas Twig, módulos `data-module-*` (su micro-framework modularJS), Locomotive Scroll v5 (suyo), CMS probable Charcoal (open source de ellos, citado en `extra/llms.txt`). |
| **Categoría** | `agencia-estudio` (secundaria: `experiencia-inmersiva` por L.I.S.A. y el 3D) |
| **Firma visual** | Estilo internacional suizo (retícula de 12 col. visible, filetes de 2 px, cero sombras/radios) con un serif condensado light gigante (PP Locomotive New) cuyos **glifos-pictograma se insertan dentro de las frases**, sobre blanco/negro puro y un solo color de tema por página (rojo `#DA382E`, azul `#312DFB`). |
| **Stack** | HTML server-side (Twig) + PJAX con **@barba/core 2.9.7** · **Locomotive Scroll v5 → Lenis 1.1.9** (lerp 0.1, solo rueda) con ticker de GSAP · **GSAP 3.14.2 + SplitText** (+ScrambleText solo en L.I.S.A./Careers) · **three.js r165** (GLTF+Draco, shaders propios) · Vue 3 solo en Contact/Careers · Swiper (galerías) · hls.js 1.5.20 · vanilla-cookieconsent 3 · Cloudflare. Un único `app.js` de 2.55 MB (≈694 KiB/710 KB transferidos). |
| **Tipografías** | **HelveticaNowDisplay Regular** (texto/UI, 26 px) y **PP Locomotive New Light** (`font-family: LocomotiveNew`, display + glifos ilustrados). 1 peso por familia. |
| **Paleta (HEX)** | `#FFFFFF` fondo · `#000000` texto/filetes/escenas 3D · `#DA382E` rojo (tema Agency/menú dark) · `#312DFB` azul (menú móvil/tema secondary) · (puntuales) `#8C8C8C→#C7C7C7` gris de estudio L.I.S.A., `#DC143C` errores |
| **Firma de movimiento** | **Letras que se barajan** (shuffle de grafemas 4×62.5 ms en hover y como transición de página de 250 ms), preloader que escribe/glitchea/borra texto con logo que se desintegra, imágenes **pixeladas → nítidas**, telón de video en el hero (`--progress` → CSS) y 3D "de colección" (anillo con órbita ligada al scroll, escaneos rigged del equipo). Subrayados de 2 px instantáneos, sin cursor custom, sin reveals fade-up. |
| **Páginas analizadas** | Home (completa), Work (índice + filtros + acordeón), case study Lightship, Agency, Careers, Contact/L.I.S.A., 404 (sondeos), Blog (solo HTML) |
| **Complejidad de réplica** | **4/5**. La maquetación y la tipografía son simples (grid + filetes + 2 fuentes), pero requieren: fuente display con glifos propios (o SVGs), shuffle de texto robusto, PJAX con transiciones, imagen pixelada→nítida en canvas, escena three.js con post-proceso (glow+grano) y escaneos 3D rigged, y un asistente 3D (L.I.S.A.) opcional. Sin lo 3D baja a 2–3/5. |

---

## 1. Concepto, dirección de arte y voz

### 1.1 Qué es y quién lo hizo
- Sitio de agencia (portafolio + captación). Credenciales usadas como argumento visual: "Seven Years Running 2018-2024" (7× Awwwards Agency of the Year), "Awards & Recognitions (287)" en `/en/agency` **[C]** (`inner-pages.json`, `shots/inner2-scroll-06.jpg`).
- Hecho por la propia agencia **[P]**: log `…created in preloader.twig` en el HTML (`raw.html` l. 115), módulos con `data-module-*`, `data-load="wrapper|container"` (Barba), `data-scroll*` (Locomotive Scroll v5). `extra/llms.txt` presenta a Charcoal CMS como su CMS open source; que locomotive.ca corra sobre Charcoal es **[P]** (no hay `generator`; Craft descartado por falta de evidencia).

### 1.2 Público y objetivo
| Público | Qué le da el sitio | Evidencia |
|---|---|---|
| Directores de marketing/marca | Prueba de oficio (Featured work, case studies largos), CTA permanente "Let's talk" → asistente conversacional (L.I.S.A.) para armar el brief | `outline-full.txt`, `probes/pages-b/contact-10s.jpg` |
| Talento creativo/dev | "Always looking / for top shelf talent", escaneos 3D del equipo, Careers en tema negro con rail "Positions(5)" | `shots/desktop-scroll-04.jpg`, `probes/pages-b/careers-top.jpg` |
| Industria/jurados/devs | Conteo de premios, link a **Locomotive Scroll** (su librería), GitHub, artículos en Medium | footer "External", `extra/en.md` |
| Comunidad | Store de merch ("Pros de l'internet"), viajes anuales, microsite "Dynasty" | `shots/desktop-scroll-06.jpg` |
| Asistentes de IA | `llms.txt`, `llms-full.txt`, alternate Markdown `/en.md`, 10 "dossiers" SEO/GEO | `raw.html` head, `extra/sitemap.xml` |

Objetivo principal: **leads premium** (todo converge en "Let's talk"); secundarios: prestigio, reclutamiento, marca-comunidad.

### 1.3 Personalidad
- **Seguridad con humor**: oficio serio, tono nada solemne ("Freshness guaranteed.", "top shelf talent", "punching above our weight", camiseta "Pros de l'internet depuis 2008").
- **Orgullo montrealés y bilingüe**: "Made in Montréal", flor de lis + [Q] + (C) en glifos; sitio completo EN/FR.
- **Nerd/insider**: coordenadas GPS en el footer (45.543660 / 73.6110200), teléfono dibujado como teclado "514 | 524/5678", conteos "(13)", "(287)", "(+)/(-)", duraciones "[01:11]".

### 1.4 Referencias estéticas (mezcla deliberada)
1. **Tipografía suiza / estilo internacional**: 12 columnas, alineación izquierda, filetes de 2 px como único ornamento, listas tabulares, cero sombras y cero radios (excepciones: medios "flotantes" con radio 8 px en case studies y pills de L.I.S.A.). **[C]**
2. **Editorial de revista**: serif condensado light gigante vs neo-grotesca a 26 px. Manifiestos a 70 px. **[C]**
3. **Catálogo/ficha técnica**: "©2008-2026", créditos, tablas de premios, años de ingreso del equipo. **[C]**
4. **Pictogramas retro-computing/señalética**: glifos propios en el texto (caja "OPS | DES/DEV", teclado telefónico, coordenadas con flechas, "UNIT", "loco"). **[C]**
5. **Memorabilia deportiva**: anillo de campeonato 3D "World Champions of the Internets". **[C]** (`probes/home-a/tablet-768-top.jpg`)
6. **Cine/fashion film**: video del hero con retrato en luz roja + luz azul proyectada y tipografía cinética desenfocada sobre negro. **[C]** (`extra/poster_desktop.png`, `probes/home-a/hero-8s.jpg`)

### 1.5 Qué lo hace memorable
1. **Pictogramas dentro de las frases**: la fuente display trae glifos ilustrados mapeados a *code points* de emoji (🔶 OPS|DES/DEV, 🍺🔞 ✳+loco, 🔝 marca, 🔰 UNIT, 🔛🔜 "ᛞOO", 🟤 rombo-L, 🔠 coordenadas, 🔚🔞 ↗loco, 🛑🚹🚺 flor de lis+[Q]+(C), 🦉 ↷, 📞 teclado, 🔂 @-bucle, 🕳/🔺 triángulos), escritos como `<span aria-hidden="true">🔶</span>` dentro de h1/párrafos. **[C]** (`raw.html`, `hero.json → typo`)
2. **El footer como póster tipográfico**: dirección, teléfono, email a 70 px con glifos. **[C]** (`shots/desktop-scroll-10.jpg`)
3. **Lista de proyectos gigante (110 px) con filetes**, donde al hover **se abre una miniatura entre las palabras**. **[C]** (`probes/home-a/featured-hover-3-04.jpg`)
4. **Letter-shuffle** (anagrama) en hovers y como transición de página. **[C]** (`shots/transition-0120ms.jpg`: "Locoetimov", "Wrko, ceAgny")
5. **3D con personalidad**: anillo, escaneos rigged de 28 integrantes y L.I.S.A. (cabeza de monitor CRT). **[C]**
6. **Restricción radical**: 2 familias, 1 peso cada una, blanco/negro y **un color de tema por página**. **[C]**

### 1.6 Voz y copy
- Inglés (versión francesa completa en `/fr`). Titulares de 2–6 palabras; manifiestos de 3–4 frases; párrafos de servicio de 2–3 frases a 26 px. Sentence case, sin exclamaciones salvo microcopy de sistema ("We use cookies!").
- Ejemplos reales (≤15 palabras): H1 "Locomotive® Digital-first Design Agency" · "Seven Years Running 2018-2024" · "Design and code are only tools of expression." · "Always looking / for top shelf talent" · "Freshness guaranteed." · "Give an email, get the newsletter" · "Copied to clipboard!" · L.I.S.A.: "I'm L.I.S.A, Locomotive's Interactive Super Assistant."
- CTAs: "Let's talk", "The dynasty →", "Agency →", "Careers →", "All Work", "Check out our gear", "Buy now→", "Watch film ↓", "View jobs↓", "Visit website ↗", "Scroll Down↓", "Subscribe →". Secciones: "Featured work", "Extras (13)", "Articles", "Culture", "Store", "Awards & Recognitions (287)".
- Patrón de redacción: número/año entre paréntesis o con © (©2026), flechas Unicode en vez de íconos.
- Dirección del footer: 1211 Jean-Talon Est, Montréal, Canada H2R 1W1 (`inner-pages.json` typo).

---

## 2. Arquitectura de información y navegación

### 2.1 Tipo de sitio
**Multipágina con navegación PJAX tipo SPA**: Barba reemplaza `[data-load="container"]`, hace `pushState` (`motion.json → transition.spa: true`, URL → `/en/work`). Cada plantilla declara `<html data-template data-theme>` y el tema cambia el fondo con transición **[C]**.

| Ruta | data-theme | Fondo |
|---|---|---|
| `/en`, `/en/work`, `/en/work/<slug>`, `/en/blog` | default | #FFFFFF |
| `/en/agency` | **primary** | **#DA382E** |
| `/en/careers` | **dark** | **#000000** |
| `/en/contact` | **lisa** | blanco + escena WebGL con degradado gris |
| (tema `secondary`) | secondary | #312DFB (definido, no observado en páginas visitadas) |

### 2.2 Mapa del sitio (`extra/sitemap.xml`: **256 URLs**, EN+FR espejo) **[C]**
```
/en                     Home
/en/work                Índice (47 proyectos en el filtro "All")
  /en/work/<slug>       34 case studies (lightship-1, wolverine-worldwide, the-drake-hotel, dulcedo, scout-motors…)
/en/agency  /en/careers  /en/contact (L.I.S.A.)  /en/privacy-policy
/en/blog                77 artículos
/en/dossiers/<tema>     10 hubs SEO/IA (branding, webgl-and-creative-technology, awards-and-recognition, industries…) — no enlazados en la nav
/fr/…                   espejo (projets, agence, carrieres, blogue…)
```
- `robots.txt`: `Disallow: /glyphs` (probable página-espécimen de la fuente, no visitada [NV]) y `/admin`; enlaza `llms.txt`.
- Satélites: store.locomotive.ca, scroll.locomotive.ca, explore.locomotive.ca (viajes), six.locomotive.ca ("Dynasty"), Medium.

### 2.3 Navegación
- **Header (≥1025 px)**: logotipo-texto "Locomotive®" (col 1) · glifo de marca (col 3, x=270) · lista **"Work, Agency, Careers, Store"** (col 7–10, x=730; comas por CSS) · CTA **"Let's talk"** (col 11–12, alineado a la derecha, termina en x=1400). Store abre en pestaña nueva **[C]** (`outline-full.txt`).
- **≤1024 px**: logo + glifo + botón de texto **"Menu"/"Close"** → overlay a pantalla completa `#312DFB` (items en serif).
- **Footer**: Menu (Work, Agency, Careers, Let's talk, Privacy, Français + Cookie preferences, Blog, Newsletter ↓), Social (Instagram, Twitter, LinkedIn, Behance, GitHub), External (Store, Locomotive Scroll, Annual trips, Dynasty) + póster de contacto.
- Contextual: "All Work" al cierre de Featured, botones "Agency →/Careers →", "Next Project" (case studies, autoavance), filtros en /work.

### 2.4 Jerarquía de la home
1. Hero con video (identidad) → 2. Prueba de liderazgo (anillo 3D) → 3. Featured work (5 + All Work) → 4. Manifiesto + escaneo 3D + rutas Agency/Careers → 5. Extras (13) → 6. Footer/contacto. Documento de **6 598 px** en desktop y **5 308 px** en móvil (`hero.json`, `mobile.json`).

---

## 3. Recorrido de la home, sección por sección

Coordenadas en px del documento a 1440×900. Referencia de scroll: `sheet-scroll-a.jpg` (10 pasos de 812 px; `scroll.json` muestra que el scroll máximo útil es 5 698 px).

### 3.0 Preloader (≈0 → 3.8 s tras `load`; solo primera visita de la pestaña)
- **Captura**: `sheet-intro.jpg`, `shots/desktop-intro-00400ms…02800ms.jpg`, móvil `shots/mobile-intro-01000ms.jpg`.
- **Propósito**: presentar posicionamiento mientras cargan video/3D (aunque el cierre **no** depende de los assets: depende de `load` + timeline fija).
- **Contenido**: dos pilas de texto que se escriben línea a línea: A "Digital → Digital-First → Digital-First Design → Digital-First Agency" y B "Based → Based in → Based in Montreal → Based in Montreal, Canada" (6 y 7 líneas, con repeticiones para crear los "borrados"); logo SVG al centro (caja "L" + glifo + "Locomotive" en el serif, `viewBox 0 0 246.5033 33.28`, 13 hijos).
- **Layout**: `position:fixed; inset:0; z-index:9999; background:#000; color:#fff`. Contenido en grid de 12 col × 2 filas (4 col <1200 px); bloque A en col 5/13 anclado al final de la fila 1 (x≈500), bloque B en col 6/13 al inicio de la fila 2 (x≈615, `column-reverse`). Logo `width:min(250px,70vw); height:10vh` centrado.
- **Tipografía**: Helvetica Now Display 26 px/1.2, `font-kerning:none` (para que el scramble no baile).
- **Interacción/animación**: ver §8.1 (timeline completa, valores del código).

### 3.1 Header fijo
- **Captura**: `shots/desktop-hero-clean.jpg`, `sheet-hover.jpg` (hover 0/1/2).
- **Propósito**: navegación persistente + CTA.
- **Layout**: `position:fixed; height:4rem (60 px); z-index:800`; grid 12 col, gap 20 px, padding 0 40 px. Texto 26 px/31.2. Capa de fondo separada `.c-header_bg` (fixed, 60 px, z 740) con opacidad 0 sobre el hero y 1 fuera (`html.is-over-home-hero`) **[C]** (`extra/main.fmt.css`).
- **Color**: sobre el hero `mix-blend-mode: difference` + blanco (se lee blanco sobre video oscuro, negro sobre zonas claras); fuera, texto `var(--color)`.
- **Elementos**: logo = texto vivo "Locomotive" (span de 133 px fijo, para que el shuffle no mueva el layout) + "®"; glifo de marca `🔝` en PP Locomotive New al 150 %; nav con comas por `li:not(:last-child)::after`.
- **Interacción**: hover/página actual = subrayado 2 px (`text-decoration-thickness: var(--border-size)`, `text-underline-offset:.1em`), sin transition; el logo no se subraya; shuffle de letras (8.4). **No se oculta al bajar** (regla `is-scrolling-down` muerta, §8.2).

### 3.2 Hero (0–900)
- **Captura**: `desktop-hero-clean.jpg` (hero blanco = artefacto de captura), `probes/home-a/hero-8s.jpg` (video real a ~8 s: texto cinético blanco desenfocado "Locomotive" sobre negro), `extra/poster_desktop.png` (retrato en rojo), `probes/home-a/tablet-1024-top.jpg`.
- **Propósito**: impacto de marca + posicionamiento en una frase.
- **Contenido**: `h1` de dos líneas: [glifo OPS|DES/DEV] **Locomotive®** / **Digital-first Design Agency**[✳ + "loco" subrayado]. Sin subtítulo ni botón.
- **Layout**: `height: min(100·--vh, 80vw)` (900 px a 1440; 614 px a 768); `display:flex; flex-direction:column; justify-content:flex-end` → texto anclado **abajo a la izquierda** (x=40; h1 top y=716, 154 px de alto). ≈80 % del viewport es video puro.
- **Tipografía**: PP Locomotive New **70 px / 77 px**, tracking normal, blanco con `mix-blend-mode:difference` en `.c-home-hero_content` (`probes/home-a.out.json → styles`). Sobre rojo la diferencia da cian (≈#25C7D1, cálculo propio).
- **Medios**: `<video muted loop playsinline>` (sin `autoplay`; lo arranca JS al entrar en vista con 200 ms de delay), MP4 progresivo 1080p de Vimeo (8.23 MB), póster PNG 1920×1080 (553 895 B). Lista aleatoria `data-video-inview-list` con 1 entrada. Fondo en `.c-home-hero_background{position:fixed; inset:0; z-index:-1}` y el hero con `clip-path: polygon(...)` que recorta el fijo → efecto "ventana/telón".
- **Nota de captura**: en las capturas masivas el fondo sale blanco; el sondeo prueba que el video corre (`paused:false`, `readyState 4`, 1920×1080, `currentTime≈6`) **[C]**. La causa del blanco (decodificador H.264 del headless vs. video aún no pintado) **[NV]**.
- **Animación**: sin animación de entrada propia (el "reveal" es el fade de 0.9 s del preloader). Al scrollear: telón (§8.2): el fondo sube 25vh y se oscurece hasta 75 %.

### 3.3 "Seven Years Running" / The dynasty (900–1857)
- **Captura**: `shots/desktop-scroll-01.jpg`, anillo bien visto en `probes/home-a/tablet-768-top.jpg` y sondeos `probes/p2-ring-team/r0–r2.jpg`.
- **Propósito**: prueba de liderazgo y puerta al microsite Dynasty.
- **Contenido**: "©2008-2026" arriba a la derecha; frase explotada alrededor de la tarjeta: "Seven Years" (arriba), "Running" (izquierda), "2018-2024" (derecha) + botón "The dynasty →".
- **Layout**: `padding-top:150px`. Tarjeta centrada de 4 col (x 500–940), `aspect-ratio:5/7` → **440×616**. "Running": `right: calc(100% + 20px)`, top 50 px; "2018-2024": `left: calc(100% + 20px)`, top 200 px (x=960); botón: x=960, 3 col (325 px), alineado al borde inferior; etiqueta ©: `top:.5em; right:0`, 2 col (x=1190).
- **Tipografía**: Helvetica Now 26/31.2 px. **Color**: página blanca, tarjeta negra `#000`.
- **Medios**: canvas three.js r165 con `ring.compressed.glb` (711 000 B ≈ 694 KiB): anillo de campeonato dorado, diamante central con "W" de Awwwards y "…OF THE INTERNETS" en el bisel, "LOCO" grabado dentro del aro (`p2-ring-team/r0–r2.jpg`).
- **Interacción/animación**: `--progress` (0→1) en la sección y el módulo; órbita de cámara ligada al scroll, auto-rotación acelerada y arrastre con OrbitControls (§8.7).

### 3.4 Featured work (1857–2809)
- **Captura**: `shots/desktop-scroll-02.jpg`, `…-03.jpg`; `probes/home-a/featured-hover-1.jpg`, `featured-hover-3-00…04.jpg`.
- **Propósito**: 5 proyectos estrella + acceso al índice.
- **Contenido**: h2 pequeño "Featured work" (26 px, y=1857) y lista **Lightship · Wolverine Worldwide · The Drake Hotel · Dulcedo · Scout Motors · All Work**.
- **Layout**: lista a ancho de contenido (1360 px). Fila: `border-top:2px` + `padding:20px 0` + título 110 px = **152 px**; cierre con `border-bottom:2px`. Título centrado (`flex; justify-content:center; line-height:1`), cada palabra en `<span>` con `translateY(.1em)` (corrección óptica).
- **Tipografía**: PP Locomotive New **110 px = 7.6389vw**, 400, tracking normal.
- **Medios**: miniatura `-300w.jpg` (300×189) insertada **entre la primera y la segunda palabra** (`width:0` en reposo; en títulos de una palabra queda al final).
- **Interacción**: toda la fila es link (`<a>` absoluto, `font-size:0`; nombre real en `h3` sr-only; título visible `aria-hidden`). Hover: miniatura 0→**1.5em×1em = 165×110 px**, `transition: width .45s` (entra) / `.2s` (sale), `cubic-bezier(0.23,1,0.32,1)`, shuffle de las palabras y depixelado de la imagen (§8.4). Fila "All Work" (`-cta`): `::before/::after` con `featuredProjectsAllFlash 2s linear infinite` (content "" → 🔺 → "" → 🕳 cada 0.5 s, a 50 % del tamaño); en foco muestra "(+)". `@media (hover:none)`: sin miniatura.

### 3.5 Manifiesto + equipo (2839–3893)
- **Captura**: `desktop-scroll-03.jpg`, `desktop-scroll-04.jpg`, `probes/home-a/button-hover.jpg`.
- **Propósito**: decir quiénes son (gente > herramientas) y llevar a Agency/Careers.
- **Contenido**: párrafo-manifiesto de 3 frases a 70 px (abre con glifo "UNIT", cierra con "ᛞOO"), tarjeta 3D, pie "Always looking / for top shelf talent", párrafo de servicios a 26 px que termina en "Freshness guaranteed.", botones "Agency →" y "Careers →".
- **Layout**: `margin-top:30px`. Manifiesto a ancho completo (1360 px, 5 líneas × 77 px = 385 px). Grid 12: tarjeta en **col 3–6** (x 270, 440×587, 3:4) con pie en 2 líneas (la 2.ª sangrada 1 col + gutter = 115 px); texto en **col 7–12** (x 730, 670 px): párrafo (156 px) y sub-grid de 2 col (325 px) con botones apilados (separados por `<br>` de 15 px).
- **Medios**: canvas three.js con un escaneo rigged aleatorio de **28 modelos** (`data-team-canvas-models`, 28 entradas verificadas) sobre negro; cambia en cada carga y con click corto (`desktop-scroll-04.jpg` hombre de sudadera; `button-hover.jpg` mujer).
- **Interacción**: canvas `cursor:pointer`; botones `.c-button` con shuffle del label (§8.4).

### 3.6 Extras (13) (4043–5774)
- **Captura**: `desktop-scroll-04.jpg` (título), `-05.jpg`, `-06.jpg`; `probes/home-a/list-hover.jpg`.
- **Propósito**: contenido "extra" que humaniza.
- **Contenido**: "Extras" … "(13)" a 70 px en los extremos (`justify-content:space-between`); tres bloques `section-overline`: **Articles** (6 links a Medium), **Culture** (6 viajes "(2024) Locomotive in Jamaica"…), **Store** ("Check out our gear"); dos fichas de producto (camiseta blanca 30 USD, gorra arena 25 USD).
- **Layout**: `margin-top:150px`. Cada bloque `border-top:2px`, `padding-top:7px`; título 26 px absoluto a la izquierda (x=40) y la lista en **col 7–12** (x=730, 670 px). Filas: `border-bottom:2px`, `padding:7px 0`; 47 px (1 línea) / 78 px (2 líneas); `padding-right:50px` para la flecha.
- **Fichas**: `margin-top:80px`; producto 1 en col 1–6 (670×763), producto 2 en col 9–12 (440×501) alineado arriba (asimetría intencional); info `1fr auto` (título | "Buy now→") y precio debajo.
- **Color/medios**: foto sobre gris de estudio `#F1F1F1–#F2F0F1` con ilustración roja/negra (monitor con piernas, estilo cartoon años 30).
- **Interacción**: hover de lista = shuffle + "↗" (opacity 0→1, `.8em`) sin subrayado; hover de ficha = subrayado de título y "Buy now".

### 3.7 Footer (5935–6598)
- **Captura**: `desktop-scroll-07…10.jpg`; móvil `mobile-scroll-07…10.jpg`.
- **Propósito**: navegación completa + contacto como póster.
- **Layout**: `margin-top:160px`; grid 12 col, gap 20, `padding-bottom:20px`. Fila de menús (232 px): **Menu col 1–6** (lista col 1–3 + acciones col 4–6), **Social col 7–9**, **External col 10–12**; títulos con `border-bottom:2px; padding-bottom:.3em`; ítems de 31 px. Póster (col 1–10): `<address>` + teléfono + email a **70 px**, 3 líneas × 77 px, con glifos (rombo "L", coordenadas con flechas, "↗loco", flor de lis+[Q]+(C), "↷", teclado 514/524/5678, bucle en lugar de "@"). "©2026" en col 11–12 abajo a la derecha. 160 px entre menús y póster.
- **Interacción**: hover = shuffle + subrayado 2 px; el email copia al portapapeles ("Copied to clipboard!" vía `alert`); "Newsletter ↓" abre el modal; "Cookie preferences" reabre el gestor.

### 3.8 Capas superpuestas
- **Banner de cookies** (abajo-derecha, ≈384×256 px; en móvil, ancho completo abajo con botones apilados): fondo negro, título "We use cookies!" PP Locomotive New 28 px, texto 15 px, "Let me choose", botones "Accept All" (blanco/negro) y "Accept Necessary" (negro, borde `rgba(128,128,128,.3)`), "privacy policy". CookieConsent v3 re-tematizado (colores invertidos, radios 0, sin sombra) **[C]** (`desktop-hero.jpg`, `probes/cookie-crop.png`, `mobile-hero.jpg`). Nunca se aceptó.
- **Modal newsletter** (dentro del footer): degradado `linear-gradient(0deg, transparent, #fff 50%)`, "× Close", "Give an email, get the newsletter", input a 70 px serif con línea inferior 2 px, "Subscribe →". Visible en CSS; el clic del sondeo no lo dejó en pantalla **[NV visual]**.
- **Modal de video** ("Watch film"): fixed z 1000, velo `linear-gradient(180deg, rgba(0,0,0,.95), rgba(0,0,0,.7))`, iframe Vimeo al 75 % del ancho (90 % ≤1199), "Close" arriba a la derecha.

---

## 4. Layout, grid y espaciado

### 4.1 Retícula (`:root` en `extra/main.fmt.css` l. 3–22) **[C]**
| Rango | Columnas | Margen lateral | Gutter | Filete |
|---|---|---|---|---|
| ≥1025 px | **12** | `2.6667rem` = **40 px** | **20 px** | **2 px** (`--border-size`) |
| 700–1024 px | **8** | `1.3333rem` = 20 px | 20 px | 1 px |
| ≤699 px | **4** | 20 px | **10 px** (`calc(20px/2)`) | 1 px |

- A 1440 px: ancho útil 1360, **columna = 95 px**, paso = 115 px. Inicio de la columna n: `x = 40 + (n−1)·115` → c1 40 · c3 270 · c5 500 · c7 **730** · c9 960 · c10 1075 · c11 1190 · c12 1305 (fin 1400). Todo lo medido en `outline-full.txt` cae exactamente en esos valores.
- **Sin max-width**: el contenido llena el viewport menos 40 px por lado (a 1920 px las columnas crecen; `shots/desktop1920-top.jpg`).
- Anchos derivados con `calc()` de la retícula (n columnas = `(100vw − gutter·(cols−1) − 2·margin)·n/cols + gutter·(n−1)`). Utilidades `u-gc-3/7@from-medium` = `grid-column:3/7` desde 1025 px; sub-grids `.o-grid.-col-4/-col-2`. Existe `GridHelper` (retícula de depuración) y `html[data-debug="true"]` → `is-debug`; la tecla que la alterna (se supone Ctrl+G) **[NV]**.

### 4.2 Regla compositiva
- **Eje en la columna 7 (x=730)**: etiquetas pequeñas a la izquierda (col 1) y contenido desde la mitad (col 7–12). Se repite en Extras, About/Mandate/Approach de los case studies, Awards, intro de /work, Careers y en la nav del header **[C]**.
- Elementos gigantes centrados (lista Featured) o alineados a la izquierda a todo el ancho (manifiestos, póster del footer). Sangrías de 1–2 columnas (115/230 px) para segundas líneas de captions.

### 4.3 Espaciado fluido (tokens `--spacing-*`, `css-analysis.json → clampExamples`)
Cada token = `clamp(móvil, desktop/1440·100vw, desktop)` con root de 15 px:

| Token | Móvil | Desktop | ≈1024 px |
|---|---|---|---|
| micro | 8 | 14 | 10 |
| tiny | 20 | 20 | 20 |
| small | 30 | 30 | 30 |
| medium | 40 | 40 | 40 |
| large | 52 | 80 | 57 |
| big | 80 | **150** | 107 |
| huge | 100 | 200 | 142 |
| enormous | 140 | 250 | 178 |

Constantes fuera del sistema: 7 px (offset de etiquetas y padding de filas), 10 px, 20 px (gutter), **160 px** (`10.6667rem`, margen del footer y bajo sus menús), `6em 0 3em` (cabeceras de equipo).

### 4.4 Ritmo vertical medido en la home (1440)
| Tramo | Espacio |
|---|---|
| Fin del hero → contenido de "Seven Years" | 150 px (`-big-top`) |
| Tarjeta del anillo → "Featured work" | 150 px |
| "Featured work" → lista | 7 px |
| Lista → manifiesto | 30 px (`-small-top`) |
| Manifiesto → grid de equipo | 10 px |
| Grid de equipo → "Extras" | 150 px |
| "Extras" → primer bloque | 30 px |
| Listas → fichas de producto | 80 px (`-large-top`) |
| Fichas → footer / menús → póster | 160 px |

### 4.5 Breakpoints reales (`css-analysis.json → mediaQueries`)
- `max-width:699px` (422 usos) / `min-width:700px` (165) · `max-width:1024px` (316) / `min-width:1025px` (341): aquí cambia el header a "Menu".
- Root: 15 px hasta 1599 px; **17 px** (1600–1999); **19 px** (2000–2399); **21 px** (≥2400).
- Otros: `max-width:1199px` (preloader, modal de video), `max-width:1399px` (coords del footer a 5vw), `max-width:379px` (header), `max-height:480px`, `(min-aspect-ratio:4/3)` (pitch sticky de case studies), `(hover:hover)` (70+), `(hover:none)`, `prefers-reduced-motion` (solo cookies y notas de L.I.S.A.).

### 4.5b Espacio negativo
Hero ≈80 % vacío (video); la sección del anillo deja 4 col libres a cada lado; case study con 225 px de aire arriba (`padding-top:25vh`); la densidad sube solo en listas (filas de 47 px) → contraste "póster vs. índice".

---

## 5. Tipografía

### 5.1 Familias **[C]** (`css-analysis.json → fontFaces`, `network.json → fonts`)
| Rol | `font-family` | Archivo | Peso | Nota |
|---|---|---|---|---|
| Texto, UI, nav, listas, botones | **HelveticaNowDisplay** | `assets/fonts/HelveticaNowDisplay-Regular.woff2` (41 644 B) + `.woff` | 400 normal | Helvetica Now Display (Monotype) |
| Display: titulares, manifiestos, nombres de proyecto, footer, menú móvil, inputs grandes | **LocomotiveNew** | `assets/fonts/PPLocomotiveNew-Light.woff2` (67 304 B) + `.woff` | archivo *Light* declarado como 400 | Prefijo "PP": probable Pangram Pangram (o fuente a medida) **[P]** |

- `font-display:swap` en ambas. Fallback único `-apple-system, BlinkMacSystemFont, "avenir next", avenir, "segoe ui", "helvetica neue", helvetica, Cantarell, Ubuntu, roboto, noto, arial, sans-serif` (también para el display → el fallback del serif es sans).
- **Un peso por familia** (`font-weight:initial` en headings); sin itálicas ni bold reales. Hay una fuente `swiper-icons` embebida (no usada, status "unloaded").
- PP Locomotive New: serif **condensado y light**, contraste moderado, "g" de dos pisos, ligadura "fi" visible en "first", raya larga, "®" voladito, y **glifos ilustrados** en code points de emoji (ver 1.5).

### 5.2 Escala (desktop y móvil) — `hero.json/bottom.json/mobile.json → typo`, `fluid-type.json`
| Rol (token) | Familia | 1440 | 1920 | 1024 / 768 | 412 móvil | lh | peso |
|---|---|---|---|---|---|---|---|
| **Huge** (`--font-size-huge: 7.6389vw`; Featured, títulos de case study, "Visit…", pitch, rail Careers) | LocomotiveNew | **110 px** | 146.7 | 78.2 / 58.7 | **40 px** fijo | 1 (Featured), 1.1 (headings; 121 px de altura en h1 del case) | 400 |
| **H1** (`--font-size-h1: 4.6667rem`; hero, manifiesto, "Extras", coords footer, "Awards", input newsletter) | LocomotiveNew | **70 px** | 79.3 | **50 px** | **36 px** (2.4rem) | 1.1 (77 / 87.3 / 55 / 39.6) | 400 |
| About head Agency (`min(h1, 4.5vw)`) | LocomotiveNew | 64.8 | 79.3 | 46.1 / 34.6 | 36 | 1.1 | 400 |
| Filtros de /work | LocomotiveNew | 6.5vw = 93.6 | 124.8 | 66.6 / 49.9 | dropdown nativo | 1.2 | 400 |
| Menú móvil (`min(12vw, 4.6667rem)`) | LocomotiveNew | — | — | 70 (tope) | **49.4** | 1.4 | 400 |
| Footer coords | LocomotiveNew | 70 | 79.3 | 61.4 (6vw) / 46.1 | **37.7** (9.15vw) | 1.1 | 400 |
| Título cookie | LocomotiveNew | 28 | — | — | 28 | — | 400 |
| **Medium** (`--font-size-medium: 1.7333rem`; nav, párrafos, listas, botones) | HelveticaNowDisplay | **26 px** / 31.2 | 29.5 / 35.4 | **24** / 28.8 | **18** / 21.6 | 1.2 | 400 |
| Lista de equipo (Agency) | HelveticaNowDisplay | 26 / **36.4** | — | 24 | 18 | 1.4 | 400 |
| Label de botón | HelveticaNowDisplay | 26 / 26 | — | 24 | 18 / 18 | 1 | 400 |
| Ícono de botón (`::after`, 75 %) | HelveticaNowDisplay | 19.5 | — | 18 | 13.5 | — | 400 |
| **Base/small** (captions de awards, descripciones, categorías, cookie, sr-only) | HelveticaNowDisplay | **15 / 19.5** | 17 | 15 | 15 | 1.3 | 400 |
| h2–h6 (blog/wysiwyg) | HelveticaNowDisplay | 26 / 22 / 20 / 18 / 16 | ×17/15 | h2 24 | — | 1.1–1.4 | 400 |
| Meta del blog | HelveticaNowDisplay | 16 | — | — | — | — | 400, uppercase, `.04em`, opacity .6 |
| "Close" modal de video | HelveticaNowDisplay | 26 | — | — | 18 | 1.2 | capitalize |

Tracking `normal` en **todo** (incluso a 110 px). Sin mayúsculas sostenidas (salvo meta del blog).

### 5.3 Tipografía fluida
- **Escalonada por rem**: h1, medium, base y espaciados dependen del root (15→17→19→21 px) → saltos en 1600/2000/2400 px (h1 = 70 px ≤1599 / 79.33 px a 1920) **[C]**.
- **Por breakpoint**: h1 70 → 50 (≤1024) → 36 px (≤699); medium 26 → 24 → 18.
- **Continua por vw**: solo huge (7.6389vw, piso 40 px en móvil), filtros (6.5vw), menú móvil (12vw), coords del footer (5vw/6vw/9.15vw), about head (4.5vw).
- Equivalente moderno (original): `--fs-huge: clamp(40px, 7.64vw, 160px)`; `--fs-h1: clamp(36px, 2.4rem + 2.2vw, 80px)`.

### 5.4 Detalles
- Links display (`.c-heading.-huge a`): subrayado permanente `.05em`, offset `.1em`, `::first-letter{text-transform:uppercase}` (por eso "Lightshiprv.com") y hover `text-decoration-style:dashed` (`extra/main.fmt.css` l. 736–738; `shots/inner1-scroll-01.jpg`).
- Links de texto: subrayado de grosor = `--border-size` con offset `.1em`.
- `font-kerning:none` en textos que se barajan (header, preloader, toggler de video).
- Comas de nav y filtros por `::after{content:","}`. Convenciones: "©año", "(n)", "(+)/(-)", "[01:11]", flechas Unicode (→ ↗ ↓ ×).
- No se usan `font-feature-settings`, `font-variation-settings`, `text-wrap`, `hyphens`, `writing-mode` (`css-analysis.json`). `-webkit-font-smoothing:antialiased` en `html`.

### 5.5 Alternativas gratuitas
| Original | Alternativa | Otras | Ajuste |
|---|---|---|---|
| Helvetica Now Display Regular | **Inter Tight 400** | Geist, Instrument Sans, Hanken Grotesk | `letter-spacing:-0.005em` a 26 px |
| PP Locomotive New Light | **Instrument Serif 400** | Noto Serif Display variable (`wdth≈70`, `wght 300`), Roboto Serif (`wdth≈75`, `wght 300`, `opsz 144`) | Instrument Serif es algo más oscuro; para el gris ligero usar Noto Serif Display 300 |
| Glifos propios | Fuente de íconos en **PUA (U+E000+)** (FontForge/IcoMoon) o SVG inline `height:.9em` | — | No reusar code points de emoji: con `font-display:swap` aparecería emoji de color durante la carga |

---

## 6. Color, superficies y texturas

### 6.1 Paleta (`:root` + `html[data-theme]`, `extra/main.fmt.css` l. 3, 28–31) **[C]**
| HEX | Token | Rol | Uso |
|---|---|---|---|
| **#FFFFFF** | `--color-bg` (default) | Fondo; texto sobre negro/rojo/azul; botón primario del banner | ≈55–60 % de superficie |
| **#000000** | `--color` | Texto, filetes, canvases 3D, preloader, cookies, tema dark | ≈35–40 % |
| **#DA382E** | tema `primary` → bg | Fondo completo de /en/agency; fondo del menú en tema dark | 100 % de Agency |
| **#312DFB** | `--menu-color-bg` / tema `secondary` | Fondo del menú móvil | solo menú |
| rgba(128,128,128,.3) | cookies | borde secundario del banner | mínimo |
| rgba(0,0,0,.3) | placeholder | input newsletter (≈#B3B3B3 sobre blanco) | mínimo |
| #DC143C (crimson) | errores | borde/burbuja de input inválido | estados |
| #F1F1F1–#F2F0F1 | (foto) | fondo de estudio de la tienda | Store |
| #8C8C8C→#C7C7C7 | (render) | degradado radial de L.I.S.A. (shader 0.89→0.3) | Contact |

Temas (`--color-bg` / `--color` / `--menu-color` / `--menu-color-bg`):
| Tema | Fondo | Texto | Menú texto/fondo |
|---|---|---|---|
| default | #FFF | #000 | #FFF / #312DFB |
| dark | #000 | #FFF | #000 / #DA382E |
| primary | #DA382E | #000 | #FFF / #000 |
| secondary | #312DFB | #FFF | #000 / #FFF |
| lisa | #FFF | #000 | #FFF / #312DFB (header transparente) |

- `html{transition: background-color .3s cubic-bezier(0.215,0.61,0.355,1)}` → el fondo cambia con transición al navegar entre temas; `.c-header_bg` replica con `.3s` + `opacity .2s`.
- El banner de cookies invierte el tema (`--cc-bg: var(--color)`).

### 6.2 Degradados, transparencias, mezclas
- Overlay del hero: negro con opacidad `mapped-progress × .75`.
- Velo del modal de video: `linear-gradient(180deg, rgba(0,0,0,.95), rgba(0,0,0,.7))`. Newsletter: `linear-gradient(0deg, rgba(255,255,255,0), #fff 50%)` (variantes roja `#da382e` y negra). Overlay de filtros de /work: bloque blanco + degradado de 40vh `linear-gradient(0deg, transparent, white 60%)` (`pages-b/work-filters-03.jpg`).
- `mix-blend-mode:difference`: 15 declaraciones (header y texto del hero).
- Sin `backdrop-filter`, sin sombras, sin grano CSS. `filter:blur(4px)` en el paso anterior de L.I.S.A.; un `blur(50px)` sin identificar **[NV]**. Placeholder de imagen pixelado (`image-rendering:pixelated`) como "textura" de carga.
- Grano de película solo en el canvas del anillo (shader, §8.7).

### 6.3 Selección, scrollbar, focus
- `::selection{background: var(--color); color: var(--color-bg)}` (invertido; en Agency rojo/negro). Scrollbar nativa. `theme-color #ffffff`.
- Focus: `outline-color: var(--color); outline-style:auto; outline-width:10px; outline-offset:5px` (polyfill `focus-visible`).
- Clases de Locomotive Scroll v4 (`html.has-scroll-smooth{position:fixed…}`, `.c-scrollbar`) siguen en el CSS pero **no se aplican** (el DOM tiene `lenis`).

### 6.4 Contraste WCAG (cálculo propio)
| Par | Ratio | Veredicto |
|---|---|---|
| #000 / #FFF | **21:1** | AAA |
| #FFF / #000 (Careers, preloader, cookies) | 21:1 | AAA |
| #000 / #DA382E (Agency) | 4.59:1 | AA texto normal, justo |
| #FFF / #DA382E | 4.58:1 | AA justo |
| #FFF / #312DFB (menú) | 7.24:1 | AAA |
| #000 / #312DFB | 2.90:1 | falla (no se usa) |
| Placeholder ≈#B3B3B3 / #FFF | 2.10:1 | falla (a 70 px) |
| Hero en `difference` sobre video | variable (≈2.2:1 en zonas rojas) | riesgo en fotogramas medios |

---

## 7. Imagen, iconografía, 3D y medios

### 7.1 Tipos de imagen
1. **Video de marca del hero**: retrato en luz roja con puntos de luz azul proyectados; secuencias de tipografía cinética "Locomotive" desenfocada sobre negro; primeros planos rojos desenfocados (loop de 12.52 s) **[C]**.
2. **3D**: (a) anillo dorado PBR con envmap `assets/3d/studio_blur_small.jpg` (24 KB); (b) **28 escaneos fotogramétricos rigged** del equipo (Draco, ≈650 KB c/u; `xavier-rigged` = 648 816 B); (c) **L.I.S.A.**: maniquí con suéter de cuello alto y cabeza de monitor CRT, cables, fondo gris radial **[C]**.
3. **Secuencia de imágenes** en Agency: 100 JPG (`sequences/model/0000–0099.jpg`, ≈32 KB) de una modelo con sudadera blanca y luz proyectada, dibujados en `<canvas>` 210×350 (6:10) **[C]**.
4. **Proyectos**: fotografía de producto/lifestyle (Lightship: desierto y camping en golden hour) + UI de los sitios en mockups de navegador/teléfono, a veces en marcos con radio 8 px **[C]** (`sheet-inner1.jpg`).
5. **Merch**: producto sobre gris claro de estudio; ilustración cartoon retro roja.

### 7.2 Tratamiento
- Cero bordes y sombras; radio **solo** en `.u-rounded` (`clip-path: inset(0 round 8px)`, 4 px en móvil) y pills de L.I.S.A. (999 px).
- Proporciones: anillo 5:7 · equipo 3:4 · miniatura inline 3:2 · videos 16:9 · full-bleed 4:3 (1440×1080) · figura Agency 6:10 · producto 1440:1640 · galería 900×507.
- Composiciones en case studies: full-bleed, pares (col 1–5 + col 7–12) y piezas centradas de 10 col (col 2–11).
- **Carga "pixel → nítido"**: placeholder PNG `-10w` (0.4–1.9 KB) con `image-rendering:pixelated`; `<img>` real con `opacity:0` hasta cargar; un `<canvas>` anima la despixelación (§8.3). Variantes `-10w/-200w/-300w/-400w/-1000w/-2000w` elegidas por JS.
- Formatos: solo **JPG/PNG** (no WebP/AVIF) (`bottom.json → imgFormats`). Lazy-load por scroll (`data-scroll-call="lazyLoad, Scroll"`, `data-scroll-offset="15%"`), no `loading="lazy"`.

### 7.3 Iconografía
- Sin set de íconos SVG: flechas y cruces son Unicode (→ ↗ ↓ ×) con `data-icon` + `::after{content:attr(data-icon)}`.
- Pictogramas = glifos de PP Locomotive New (línea ≈2 px a 70 px, geométricos, con letras Helvetica bold dentro de cajas).
- SVG solo en: logo del preloader, íconos de sonido de L.I.S.A., flechas de los superíndices de filtros, botón atrás de L.I.S.A.

### 7.4 Logo
Header = texto vivo "Locomotive®" (Helvetica Now 26 px) + glifo de marca; preloader = versión completa (caja "L" + glifo + "Locomotive" serif, SVG). Favicons: `apple-touch-icon.png`, `android-chrome-256x256.png`, OG `uploads/metadata/Open_Graph_Loco_(1).png`.

### 7.5 Video
Hero: `muted loop playsinline` sin `autoplay` (JS `toggle, VideoInview`: play +200 ms al entrar, pausa al salir). Case studies: videos inline con la misma lógica; Agency: "Manifesto [01:11]" abre modal Vimeo. Streams HLS de Mux (hls.js 1.5.20) solo en L.I.S.A.

---

## 8. Sistema de movimiento

**ADN**: la tipografía es el motor de animación. Casi no hay fade-ups; el movimiento vive en letras que se barajan (hover, transición de página, preloader), imágenes que pasan de pixeladas a nítidas, un telón de video en el hero y 3D "de colección". Los links no tienen `transition` (`interactive.json`: `transition: all` = 0 s por defecto; `css-analysis.json → cursorRules: []`): subrayados y flechas aparecen en corte seco.

### 8.1 Preloader e intro (timeline)
**Markup** (`raw.html`): `#preloader.c-preloader[aria-hidden]` con `#preloaderLogo` (SVG), `#preloaderContent` (dos bloques de líneas, `display:none` inicial) y `#preloaderHead` vacío.
**CSS crítico inline**: `.c-preloader{position:fixed; inset:0; background:#000; color:#fff; z-index:9999; transition:opacity .9s cubic-bezier(0.215,0.61,0.355,1)}`; `html:not(.is-first-loading) .c-preloader{opacity:0; pointer-events:none}` (el fade de salida lo dispara quitar la clase); `.c-preloader_logo{animation: preloaderAppear .9s cubic-bezier(0.215,0.61,0.355,1) .3s backwards}` con `@keyframes preloaderAppear{0%{opacity:0; transform:scale(.9)} 100%{opacity:1; transform:scale(1)}}`; `.is-first-loading body{overflow:hidden}`; `html.is-loading{cursor:wait}`.

**Orquestación** (script inline + `app.js`, verificado):
1. Script inline: `preloaderEnterPromise` = `setTimeout(resolve, 1200)` (duración mínima 1.2 s).
2. `window.onload` + `main.css` cargado (`media="print" onload`) → se inicializan módulos y, resuelta la promesa, arranca la timeline.
3. `sessionStorage["locomotive.quickpreload"]=="true"` → **modo rápido**: las 13 piezas del logo desaparecen en orden aleatorio con stagger 25 ms y se resuelve a 0.1 s (≈1 s con el fade). Si no, se guarda el flag y corre el intro completo. Constantes del código: `r=5` parpadeos, `s=16` ms, `o=.01` s por char, `a=.5` s de retención.

**Timeline del intro completo** (t=0 al arrancar; el código es exacto, los tiempos de las capturas ±300 ms):
| t (s) | Qué pasa | Evidencia |
|---|---|---|
| antes de 0 | negro `#000`; logo SVG aparece (opacity 0→1, scale .9→1, .9 s, delay .3 s, easeOutCubic) | CSS inline |
| 0 | `SplitText` (`type:"chars, lines"`) en cada bloque; todos los chars `opacity:0` | `app.js` |
| 0 → 0.96 | **Bloque A se escribe**: un char cada 10 ms (96 chars). Al aparecer, parpadea **5 glifos aleatorios cada 16 ms** (80 ms) del set `!@#$%&+=` + letras + `\/{}][-_()<>?` y fija la letra | `app.js` |
| 0.25 → 0.85 | **El logo se desintegra**: 13 piezas con `opacity:0` en orden aleatorio, una cada 50 ms (`stagger:.05`, posición .25) | `capIntro`: `g` ×3, `path` ×10 |
| 0.25 → 1.32 | **Bloque B** igual (108 chars), desfasado 250 ms | idem |
| char_in + 0.5 | cada char vuelve a parpadear 80 ms y se oculta → las líneas se **borran en cascada** mientras se escriben las siguientes | frames 1000/1800 ms |
| excepción | la **última línea** de cada bloque se queda 1.5 s (0.5 + 1) | frame 2800 ms ("Based in Montreal, Canada") |
| ≈2.82 | último char oculto → `onComplete` | |
| ≈2.90 | (+80 ms = 5×16) se resuelve `preloaderPromise`: `html` −`is-first-loading` −`is-loading` +`is-loaded` +`is-ready` → fade a 0 en **0.9 s** | `motion.json → capIntro.classAdds` |
| ≈3.8 | `#preloader` se elimina del DOM (setTimeout 1000 ms) | |

Cuadra con `capIntro`: **612** cambios de opacidad en `div` = 204 chars × 3 sets. El set de glifos del código escribe `qertyuiop…` (falta la "w" minúscula, un typo del original). Frames: `desktop-intro-00400ms` (basura tipográfica "Digit$gnj}zjC", logo con huecos), `01000ms` (logo casi desaparecido, "om t ve"), `01800ms` (A conserva líneas 3–6, B 1–5), `02800ms` (solo "Based in Montreal, Canada"), `04200ms` (home visible + banner de cookies). Móvil: mismo intro (`mobile-intro-01000ms` logo completo + bloque A escribiéndose; el texto va en col. 1–2).
**Duración percibida**: max(1.2 s, `load`) + ≈3.8 s → ≈5.5 s en primera visita con `load` 1.7 s **[P]** (estimación; las capturas parecen medir desde el arranque de la timeline). Recarga en la misma pestaña: ≈ max(1.2 s, `load`) + 1 s. Navegación interna (PJAX): **sin preloader**.
**Entrada del hero**: sin animación propia; el "reveal" es el fade del preloader sobre el video ya corriendo.

### 8.2 Scroll
- **Smooth scroll** [C]: **Locomotive Scroll v5** (`lenisOptions:{}`, `initCustomTicker: t => gsap.ticker.add(t)`) sobre **Lenis 1.1.9** (`window.lenisVersion="1.1.9"`). Defaults efectivos verificados en el bundle: `lerp:.1`, `duration` indefinida, `smoothWheel:true`, `syncTouch:false` (**touch nativo**), `syncTouchLerp:.075`, `touchInertiaMultiplier:35`, `wheelMultiplier:1`, orientación vertical, `infinite:false`; wrapper `window`, content `documentElement`. Sensación: inercia corta, reposo a ≈0.75 s del último evento. Clases en `<html>`: `lenis lenis-smooth lenis-scrolling` (`motion.json → capScroll`). El documento scrollea de verdad (`scroll.json`: `tr: []`, `pinSpacers: 0`, `scrollSnap: none`); scrollbar nativa. El "falso negativo" `Locomotive Scroll: false` de `scroll.json` se debe a que busca clases de v4.
- **In-view** (IntersectionObserver del core): `data-scroll`, `data-scroll-repeat`, clase `is-inview` (sin estilos CSS; solo dispara JS). `data-scroll-call="método, Módulo"`: `inview, HomeHero`; `toggle, VideoInview`; `lazyLoad, Scroll` (`data-scroll-offset="15%"`); `onInview, TeamCanvas`; `onToggle, ImagesSequence`; `inview, Gallery`; `inview, Rail`. `data-scroll-css-progress` escribe `--progress` (0→1) inline; `data-scroll-module-progress` llama `onScrollProgress(p)` (Ring, WorkNext, ImagesSequence); `data-scroll-position`, `data-scroll-offset`, `data-scroll-ignore-fold`.
- Rango de `--progress`: 0 cuando el borde superior del elemento toca el inferior del viewport, 1 cuando su borde inferior toca el superior (anillo: 0.336/0.568/0.800 en `scrollY` 700/1052/1404; sondeo p2).
- **Sin parallax `data-scroll-speed`, sin pin-spacers, sin scroll-snap, sin ScrollTrigger** (solo 2 referencias internas del core de GSAP). RAF único = `gsap.ticker`.
- **Telón del hero** (`extra/main.fmt.css`): `.c-home-hero{--mapped-progress: calc((var(--progress) - 0.5) / 0.5); height: calc(var(--vh,1vh)*100); clip-path: polygon(0 0,100% 0,100% 100%,0 100%)}` (≥700 px: `min(100·--vh, 80vw)`). `.c-home-hero_background{position:fixed; inset:0; z-index:-1; transform: translate3d(0, calc(-25vh * var(--mapped-progress)), 0)}` y `::before{background:var(--color); opacity: calc(var(--mapped-progress)*.75)}`. `--progress` = 0.5 con el hero arriba (`data-scroll-ignore-fold`) → al scrollear va 0→1: el video sube 25vh mientras la página sube 100vh y se oscurece hasta 75 %; el `clip-path` del padre recorta el `fixed` y la siguiente sección "tapa" al hero. Medido: `scrollY` 700 → `--progress` 0.889 → overlay 58 %; 812 → 0.951 → 67.7 % (gris `#525252` sobre blanco en `desktop-scroll-01.jpg`).
- **Header**: fijo, `transition: transform .2s cubic-bezier(.215,.61,.355,1)`; `html.is-over-home-hero` (lo alterna `HomeHero`) → difference + barra transparente. **Regla muerta**: el CSS define `html.is-scrolling-down .c-header{transform:translate3d(0,-4rem,0)}` pero `app.js` tiene 0 apariciones de `is-scrolling-down` (3 de `is-scrolling-up`) → el header **siempre está visible** (todas las capturas lo confirman). `is-top` si `scrollY<80`; `--scroll-direction` (1/−1) en `<html>`; global `window.scroll = {scroll, limit, velocity, direction, progress}` (lo usan los marquees).
- **Otros**: anillo 3D (órbita + auto-rotación por scroll); case study "pitch" sticky (`200vh` con `margin-bottom:-100vh`, `clip-path` a la mitad, solo `min-aspect-ratio:4/3`); **"Next Project"** con autoavance (8.6); Agency: figura de secuencia `sticky; top:0; z-index:810`; `scrollTo` programático de Lenis (newsletter `offset:-80`, acordeón de Work `duration:.5`, deep-links del equipo `offset:-innerHeight/2`). `.c-home-summary` recibe `--progress` que ninguna regla CSS consume (cálculo desperdiciado).
- **Móvil**: scroll táctil nativo; Locomotive Scroll sigue calculando `--progress` (el telón funciona: `mobile-scroll-02`). `--vh` = `innerHeight·.01` en JS, recalculado solo si cambia el ancho (la barra de URL no mueve el hero).

### 8.3 Reveals y animaciones de entrada
No hay fade-up/slide-up de texto por scroll, ni contadores, ni líneas SVG que se dibujan, ni reveals por clip-path. Los "reveals" son:
| Elemento | from → to | Duración / stagger | Easing | Trigger | Evidencia |
|---|---|---|---|---|---|
| Todo el texto visible al entrar a una página | 1 grafema desplazado por paso → texto original | 4 pasos cada 62.5 ms (250 ms) | discreto | `enter` de Barba + IO `threshold:0` | `app.js`; `sheet-transition.jpg` |
| Imágenes lazy (`.c-image.-lazy-load`) | placeholder `-10w` pixelado → `<img>` | `opacity 0→1` **sin transición** (corte) | — | `lazyLoad, Scroll` offset 15 %; `Image.decode()` | CSS; `capScroll`: `+-loaded ×14` |
| **Depixelado** (`data-depixelate`, hover de proyectos, galerías) | canvas con mosaico 8→16→32→48→96→128 columnas → se quita | 6 pasos × **100 ms** (≈0.6 s) | escalonado | tras `lazyLoad`, `mouseenter`/`focusin`, `lazyImageReady` | `app.js`; `capScroll`: `±-pixelated ×7`; `p1-hovers/b2-feathover3-00/01.jpg` |
| Imagen del siguiente proyecto | `y:100%` → 0 | 0.75 s desde 0.25 de una timeline de 1, **scrub** | `power1.out` | `onScrollProgress` | sondeo p3 |
| Anillo 3D | cámara orbita arriba → abajo | continuo | `cubic-bezier(.4,0,1,1)` sobre el progreso | `data-scroll-module-progress` | 8.7 |
| Escaneo del equipo | modelo y clip aleatorios | al entrar | — | `onInview, TeamCanvas` | `outline-full.txt` |
| Secuencia de imágenes (Agency) | placeholder → canvas 2D con 99 frames | carga progresiva (0,16,32… luego 8,24… luego 4,12…), play ≤120 fps | — | `onToggle` | `network.json`; `p4-trans/g-burst-*.jpg` |
| Video | pausa → play | play +200 ms al entrar, pausa al salir | — | `toggle, VideoInview` | `app.js` |
| Frases de L.I.S.A. | char oculto → visible con fondo negro (cursor bloque) → scramble de minúsculas → letra | 20 ms por char; scramble .25 s por char; cursor `lisaCursor` 1 s ∞; pausa 1.5 s | — | cambio de frase (Vue) | `app.js`; `p5-pages/c0-lisa.jpg` |
| FancyTexts (Careers) | columnas de líneas que aparecen/desaparecen char a char | stagger .04/.08/.02/.1–.2 s; scramble con `~!@#$%&*{}/?;;<>[]` cada 200 ms | `gsap.set` | loop | `app.js`; `k2-trail.jpg` |

### 8.4 Hovers y micro-interacciones
**Shuffle** (módulo `Hovers`, todo `[data-hover-shuffle]`: 48 nodos + 18 `[data-hover-shuffle-child]` en la home): `mouseenter` → guarda el texto en `aria-label`; timeline GSAP con 4 llamadas a 0, 62.5, 125 y 187.5 ms; cada una **permuta las letras de cada palabra** (Fisher–Yates; pictogramas como un grafema) y al final restaura; `mouseleave` mata la timeline y restaura. `data-hover-shuffle="children"`: baraja solo los hijos marcados. Medido (p2): "gnAcey" a +87 ms → "Agency" a +349 ms (headless lento; ≈190 ms nominal).

| Elemento | Base → hover → salida | Técnica | Evidencia |
|---|---|---|---|
| Nav del header y "Let's talk" | texto → shuffle 190 ms + **subrayado 2 px** → sin subrayado | corte seco; página actual queda subrayada | `sheet-hover.jpg`; `motion.json → hovers` (`textDecorationLine none→underline`) |
| Logo "Locomotive®" | shuffle de "Locomotive" (® fuera del span) | sin subrayado | `sheet-hover.jpg` hover-0 (`diff: {}`) |
| Filas de Featured | miniatura se abre 0 → **1.5em** (165×110) + shuffle + depixelado | `transition: width .45s` (entra) / `.2s` (sale), `cubic-bezier(0.23,1,0.32,1)`; `hover:none` la oculta | `probes/home-a.out.json`; `featured-hover-3-*.jpg` |
| "All Work" | glifos 🔺/🕳 parpadean a los lados (`featuredProjectsAllFlash 2s linear infinite`) | animación de `content` | `css-analysis.json → keyframes` |
| Filas `.-external` | aparece "↗" (corte) | `hover:hover` | CSS |
| Botones `.c-button` | filete superior 2 px fijo; shuffle del label; flecha en `::after` | subrayado solo en `focus-visible` / `.u-button-hover:hover` | CSS l. 749 |
| Listas Articles/Culture/Store | shuffle + "↗" (opacity 0→1 instantáneo) | `hover:hover` | `list-hover.jpg` |
| Footer menú/redes; póster | shuffle + subrayado 2 px; clic en email copia | `CopyToClipboard` | `outline-full.txt` |
| Tiles de tienda | shuffle título + "Buy now→" + subrayado | `.c-shop-tile.-clickable:hover` | CSS |
| "Newsletter ↓" | form `scale(.9) translateY(-10%)→1` + opacity, **0.3 s `cubic-bezier(.23,1,.32,1)`**; salida opacity .15 s | focus-trap; Lenis `scrollTo` offset −80 | CSS, `app.js` |
| "Watch film" | subrayado + flecha `scaleY(-1)` en 0.3 s easeOutCubic | | CSS; `p5-pages/k4.jpg` |
| Filas del equipo (Agency) | `border-bottom` transparente → currentColor, año → "(+)", shuffle y **escaneo 3D caminando** en canvas fijo 50vw×100vh (z 800, `pointer-events:none`) | `TeamList` → `TeamListCanvas.setModel()`; off tras 1er `touchstart` | `p4-trans/g-team1/2.jpg` |
| Filas de /work | `border-bottom` + "(+)" + **miniatura** (col 5–6, 210 px, `outline:4px` del color de fondo que "corta" el filete, depixelado) ; clic → acordeón | `WorkGallery`: en hover las fotos cambian cada **500 ms** | `work-row-hover.jpg`, `work-row-open.jpg` |
| Filtros de /work | "×" rota 90° (.15 s); categorías `scale(.9)→1` + opacity .3 s `cubic-bezier(.23,1,.32,1)` con **stagger CSS de 20 ms** | | CSS, `work-filters-0x.jpg` |
| Botones de L.I.S.A. | invierten colores + velo `rgba(0,0,0,.1)`; paso anterior `blur(3px)` | `hover:hover` | CSS |
| Canvas del anillo | arrastrar orbita (OrbitControls con damping) | sin cursor especial | 8.7 |
| Canvas del equipo (home) | `cursor:pointer`; click corto (<250 ms y <10 px) → otra persona | `pointerdown/up` | `app.js` |
| Cualquier link interno | **prefetch en hover** (Barba) | | `network.json` (xhr) |

### 8.5 Cursor
**No hay cursor custom** (`motion.json → cursor.followers: []`, `cursorEls: []`, sin `cursor:none`/`url()`). Usa: nativo, `pointer` (links y canvas del equipo), `wait` (`html.is-loading`), `grab/grabbing` (Swiper). Único efecto "pegado al cursor": la **estela de fotos de Careers** (`FancyGallery`): posición = `layerX/Y`, suavizada con **lerp .1** por frame; spawn cada vez que se aleja **80 px** (`distanceToSpawn`; desktop con `hover:hover` y ≥700 px; en móvil, cada **500 ms** en el centro; pool ≥60 clones barajados de `20vw` — 40vw tablet, 60vw móvil); cada foto: `scale .5→1` + rotación ±8° (`rotationAmplitude:16`) en .25 s y `opacity 0→1` en .15 s, luego `scale→1.2` en 1 s (`power1.out`), luego `scale→.5`, otra rotación y `opacity→0` en .3 s `power2.in` (`probes/p5-pages/k2-trail.jpg`).

### 8.6 Transiciones de página
**PJAX con Barba 2.9.7** (`init({timeout:1e4, schema:{prefix:"data-load"}, transitions:[default, work-list, work-next]})`); `pushState`; links `data-load="false"` (idioma) recargan; `window.confirmPageChange` protege el flujo de L.I.S.A. El header vive dentro del container (se reemplaza; el link actual sale subrayado); persisten `.c-header_bg` (anima su color) y la UI de cookies. Cada módulo WebGL se destruye en `afterLeave` (dispose + `WEBGL_lose_context`; explica los `CONTEXT_LOST_WEBGL` de `console.json`).
Hooks (`Load`): `leave` → resetea hovers, cierra menú, `html` +`is-loading` −`is-loaded` −`is-ready`; `afterLeave` → destruye módulos; `enter` → parsea el HTML nuevo, **copia los `data-*` del `<html>` nuevo** (tema) → el fondo transiciona .3 s; siguiente rAF −`is-loading` +`is-loaded` e init de módulos; `after` → +`is-ready`.
1. **`default`** ("glitch tipográfico"): `leave` dura **250 ms** fijos mientras los textos-hoja visibles se barajan (mover 1 grafema) cada 62.5 ms; `enter`: `scrollTop=0` y los textos visibles del nuevo container se barajan 4 veces en 250 ms y se restauran. **Sin overlay, sin wipe, sin fade**; el único "fundido" es el color de fondo (0.3 s). Captura home→/work: 120 ms home barajada ("Lo°cmotievo", nav "Wrko, ceAgny, rsCaree, Soter"); 350 ms /work montada y barajada; 650 ms legible (`sheet-transition.jpg`). Medido en headless con frames lentos: clic→`is-loading` +13 ms; swap +368 ms; `data-theme="primary"` +403 ms; `is-loaded` +910 ms; `is-ready` +1512 ms; fondo `rgb(218,56,46)`.
2. **`work-list`** (filtros de /work): `.c-work-list_list` a `opacity:.25` en .25 s (leave) y desde .25 (enter).
3. **`work-next`** (autoavance): `WorkNext.init` precarga el HTML del siguiente proyecto y crea una timeline pausada de duración 1 (imagen `from y:"100%"`, .75 s desde .25); `onScrollProgress(p)` → `timeline.progress(p)`; al llegar a p=1 → `barba.go()` programático. `leave`: el overline "Next Project / Scroll Down↓ / barra" se baraja 16 veces en .25 s (cada 15.6 ms); `enter`: `scrollTop=0` y se baraja la franja superior del hero nuevo ("Case Study", categorías). Continuidad: el bloque "Next Project" replica el layout del hero del siguiente case study. Medido: `--progress` 0 en y=14600 y 0.423 en 15500 (doc 18 180 px); al llegar al fondo la URL cambia a `/en/work/the-drake-hotel` (`is-loading` +78 ms, swap +422 ms, `is-loaded` +1130 ms).

### 8.7 WebGL, 3D y shaders
**A) Anillo "Dynasty"** (home, `.c-ring` 440×616, `canvas[data-engine="three.js r165"]`). `WebGLRenderer({alpha:false})` (antialias false), `toneMapping = AgX` (probablemente sin efecto: todos los pases van a render targets), fondo `#000`, DPR `min(ancho<1024 ? 2 : 1.5, devicePixelRatio)`, FOV 45° compensado `45/min(1,aspect·1.5)`. Assets: `ring.compressed.glb` (711 000 B, Draco desde `unpkg.com/three@0.165.0/examples/jsm/libs/draco/gltf/`) + `studio_blur_small.jpg` → PMREM como `scene.environment`, `environmentIntensity 1.8`. Materiales "gold" y "black" (`MeshStandardMaterial`, envmap + AO + normal, doble cara); las mallas "diamond" se reemplazan por **dos pasadas de un `RawShaderMaterial` propio** (cara trasera `uOpacity 1, uLuminosity 3`; clon frontal `uOpacity .92, uLuminosity 1.2`). Cámara "rig" esférica (r .66, φ π/2) con **OrbitControls** (`autoRotate`, damping, sin zoom/pan, `minDistance .5`) + cámara hija: `radius += .5·p`, `φ += lerp(−π/2, +π/2, p)` (clamp [.1, π−.1]); `p = bezier(.4,0,1,1)(scrollProgress)` → la cámara pasa de ver el anillo desde arriba a verlo desde abajo. `autoRotateSpeed = clamp(map(p, .5→1, 2→20), 2, 20)` (30 s/vuelta → 3 s/vuelta). **Post-proceso**: escena → RT completo y RT a ½ res; blur gaussiano separable de 9 taps (pesos .1946/.1216/.0541/.0162, separación 5 px; el vertical mezcla 30 % con el frame anterior) + composite `escena×2 + glow·(.4,.25,.1)·.5` y **grano** animado (ruido 256², offset `floor(t·10000)·.04`, intensidad .3). Ojo **[P]**: el pase vertical lee la misma textura en la que escribe (feedback loop) → en WebGL2 daría `INVALID_OPERATION` y el glow quedaría negro; en las capturas no se ve halo. `launch()` (cámara de entrada 4 s `power4.out`) existe sin disparador visible **[NV]**. Interacción: arrastrar = orbitar.
**B) Escaneos del equipo** (`ModelViewer`): `WebGLRenderer({alpha:true, antialias:true, preserveDrawingBuffer:true})`, sombras PCFSoft, `AmbientLight #FFF` intensidad 6 (luz horneada), `PerspectiveCamera(30°)` en (1,3,5) → (0,.9,0), OrbitControls con damping (φ .3π–.6π), `touches={}` (en touch deja scrollear). 28 GLB rigged (`uploads/team/3d/*-rigged.compressed.glb`, ≈0.65 MB). Modelo aleatorio al entrar y al click corto; clip aleatorio con pesos (nunca repite; descarta "idle-1" si `rand>.33`, "walking" si `rand>.5`, nunca "idle-2"); rotación **+0.02 rad por frame a 60 fps** (≈5.2 s/vuelta), escala 1.2.
**C) Otras escenas**: Agency `TeamListCanvas` (clip "walking", escala .75); **404/LostScene** (piso en retícula gris, escaneos cruzando de z=±17 a ∓17 a .845 u/s ≈20.1 s, `ease:none`; `p5-pages/l1-404.jpg`); **L.I.S.A.** (three.js a pantalla completa, `antialias`, `powerPreference:"high-performance"`, AgX, fondo shader radial gris .89→.3 con modo oscuro; `lisa.glb` + `envmap.exr`; cabeza CRT que **gira hacia el puntero**; ojos por shader con `smoothstep` y `uTime`; textura de "cómputo de mouse" tipo GPGPU; `devicemotion` en móvil; gestos sayYes/sayNo/hesitate con tweens .2 s `power1.inOut`; videos HLS de Mux en la pantalla). Shaders propios en `shaders-runtime.glsl` (8 `RawShaderMaterial` sin nombre: blur, composite, diamante).
Errores `VALIDATE_STATUS false` y `CONTEXT_LOST_WEBGL` en `console.json`: artefacto del headless / `loseContext` esperado; los sondeos muestran el anillo bien renderizado (`r0/r1/r2.jpg`).

### 8.8 Tokens de easing y duración
| Token | Valor | Frecuencia | Uso |
|---|---|---|---|
| `--ease-out` (easeOutCubic) | `cubic-bezier(0.215, 0.61, 0.355, 1)` | 43 en `main.css` (218 en `all.css`, que repite hojas) | default de la UI: fade del preloader .9 s, logo .9 s, color de tema .3 s, barra del header .3/.2 s, header transform .2 s, modales de video .6/.3 s, flecha "Watch film" .3 s, "×" .15 s, L.I.S.A. .3 s |
| `--ease-out-quint` | `cubic-bezier(0.23, 1, 0.32, 1)` | 9 en `main.css` (45 en `all.css`) | miniatura de Featured (.45/.2 s), form del newsletter (.3/.15 s), filtros de /work (.3 s + stagger 20 ms) |
| `linear` | — | keyframes | `featuredProjectsAllFlash` 2 s ∞, `lisaCursor` 1 s ∞, `lisaDisclaimerFlash` .5 s, `lisaLoader` .3 s, `spin` 1 s |
| GSAP `power1.out` (default) | — | implícito | acordeón de Work, WorkNext (scrub), estela (escala a 1.2) |
| GSAP `power4.out` | — | 4 | FLIP del preview del acordeón (.5/.3 s), `launch` del anillo (4 s) |
| GSAP `power2.in` | — | 1 | salida de cada foto de la estela (.3 s) |
| GSAP `power1.inOut` / `power2.inOut` | — | 12 / 3 | gestos de L.I.S.A. |
| GSAP `none` | — | — | caminantes del 404, timelines scrubbeadas |
| Lenis | `lerp .1` (`1−e^(−60·.1·dt)`) | — | scroll suave |
| Progreso del anillo | `bezier(.4,0,1,1)` | 1 | órbita y auto-rotación |

| Categoría | Duraciones |
|---|---|
| Micro | shuffle 4×62.5 ms ≈190 ms; subrayados 0 ms; "×" 150 ms; flecha que se voltea 300 ms |
| Hover con imagen | miniatura 450/200 ms; depixelado 6×100 ms |
| Reveal | `<img>` cargada: corte; preview del acordeón 500/300 ms; contenido del acordeón opacity 333 ms con delay 167 ms |
| Página | leave 250 + enter 250 ms; tema 300 ms; `work-list` 250+250 ms |
| Intro | ver 8.1 (≈2.9 s timeline + .9 s fade) |
| Modales | video: backdrop 600 ms, contenido 300 ms (delay 600); newsletter 300/150 ms |
| Loops 3D | anillo 30→3 s/vuelta; equipo ≈5.2 s; 404 20.1 s/cruce |
Staggers: preloader 10 ms/char y 250 ms entre bloques; logo 50 ms/pieza (25 modo rápido); L.I.S.A. 20 ms/char; filtros 20 ms. Nota: los conteos de `js-analysis.json → eases/durations` están ×4 porque `app.js` se descargó 4 veces (md5 idéntico, verificado).

### 8.9 Sonido
- **Home: sin audio** (`capHook.audioContexts: 0`; video `muted`; sin archivos de audio en `network.json`).
- **Contact (L.I.S.A.)**: voz grabada por frase (`/assets/lisa/{locale}/{slug}.mp3`) con `AudioContext({latencyHint:"interactive", sampleRate:44100})` + `AnalyserNode` (`fftSize 256`) → visualizador (≤30 fps). **Toggle de sonido**: pill vertical negra fija abajo a la derecha (40×80 px; perilla blanca; íconos speaker on/off) (`pages-b/contact-10s.jpg`). Registra en GA si se usó muted/unmuted. El audio no se escuchó en la captura (`--mute-audio`) **[NV]**.
- Films (Manifesto, viajes): audio solo dentro del modal de video tras un clic.

---

## 9. Componentes (inventario y especificaciones)

> Medidas a 1440 px. `--border` = `solid 2px` (1 px ≤1024).

### 9.1 Header / navegación
- **`.c-header`**: grid 12, alto 60 px, padding 0 40 px, gap 20, 26/1.2, z 800. Logo col 1/3 · glifo col 3 (`font-size:150%`, alto `.9em`) · nav col 7/11 inline sin wrap · CTA col 11/13 a la derecha.
- **Link de nav**: sin decoración; hover/actual `underline 2px`, offset `.1em`.
- **`.c-header_bg`**: barra independiente `opacity:0` sobre el hero; `transition: background-color .3s, opacity .2s` (easeOutCubic).
- **Menu toggler** (≤1024): botón de texto "Menu"↔"Close" (`data-header-open-label/close-label`), col 7/9 (tablet) o 3/5 (móvil), `aria-expanded`, `aria-controls="mobile-menu"`.
- **Menú móvil `.c-menu`**: fixed full-screen, z 750, fondo `#312DFB`, texto `#FFF`; items alineados abajo (`justify-content:flex-end`, padding 20, `padding-top:60`, `padding-bottom:40`), serif `min(12vw,70px)` lh 1.4; actual subrayada; pie "Français" (18 px) + glifo Quebec a 8vw. Abre/cierra **sin animación** (`display:none`↔`block`; `mobile-menu-0250ms` = `…1150ms`), focus-trap, `Esc` cierra; el header cambia a texto blanco (`has-menu-opened`).

### 9.2 Botones y CTAs
| Variante | Especificación | Estados | Evidencia |
|---|---|---|---|
| **`.c-button`** (The dynasty, Agency, Careers, Visit website) | `position:relative; display:inline-flex; justify-content:space-between; align-items:center; white-space:nowrap`; `border-top: var(--border)`; `padding:10px 0`; `min-width:200px`; `line-height:1`; `-full` = `width:100%` (325 px); label 26 px; ícono `::after{content:attr(data-icon); margin-left:.5em; font-size:75%}`; alto 48; sin fondo/radio | hover: shuffle del label; `focus-visible`: label subrayado 2 px | `main.fmt.css` l. 749; `outline-full.txt` |
| CTA de header "Let's talk" | texto 26 px sin caja | subrayado 2 px | `sheet-hover.jpg` |
| Fila Featured | link absoluto `font-size:0` | miniatura 0→165 px; `-cta` con glifos | 3.4 |
| "Buy now→" | grid `1fr auto`, link absoluto (z 3) | subrayado título + CTA; oculto ≤699 | `desktop-scroll-06.jpg` |
| "Watch film ↓" | barra bajo el video, label izq. / ↓ der., `margin-top:.2em` | subrayado + flecha `scaleY(-1)` .3 s | `inner2-scroll-01.jpg` |
| "View jobs↓" | texto 26 px con ↓ | subrayado | `careers-top.jpg` |
| Botones de texto del footer | `<button>` sin estilo, 26 px | subrayado 2 px | `outline-full.txt` |
| Pills L.I.S.A. | `border-radius:999px; padding:.5em 1.5em; font-size:.8rem; gap:1em`; `-primary` fondo `--color`, `-secondary` transparente con borde 1 px `color-mix(…20%)` | invierte; `[disabled]` opacity .5 | CSS |
| Toggle de sonido L.I.S.A. | pill vertical negra 40×80 (32 px móvil), perilla blanca, `translateY(100%)` al silenciar | `-muted` | `contact-10s.jpg` |
| Botón atrás L.I.S.A. | círculo 40 px negro con flecha SVG, fijo abajo-izquierda | `opacity + scale(.8)` .3 s | CSS |

### 9.3 Enlaces de texto
Cuerpo/footer: subrayado al hover con grosor = filete (2 px), offset `.1em`. Display: subrayado permanente `.05em`, `::first-letter` en mayúscula, hover dashed. Listas `.c-list`: sin subrayado, "↗" al final (opacity 0→1).

### 9.4 Listas e índices
- **`.c-featured-links`**: filas 152 px, título huge centrado, filete superior 2 px, miniatura inline expandible; variantes `-cta`, `-external` (↗ en la esquina), `-inactive` (opacity .3).
- **`.c-section-overline`**: `border-top` + `padding-top:7px`; título 26 px absoluto a la izquierda (≥1025) o en bloque con `margin-bottom: 2×gutter`; contenido col 7–12; variante `-no-border`.
- **`.c-list`**: filas `grid-auto-flow:column`, `border-bottom:2px`, `padding:7px 0`; `-alternative` (70 %/30 %: "Site of the Day | Awwwards" a 15 px); `ol.c-list` con `counter()`.
- **Índice `/work` (`.c-work-list-item`)**: fila 26 px, `padding:3px 0`; nombre col 1–6, categoría col 7–9, ubicación col 10–12; bordes transparentes 2 px. Hover: `border-bottom` negro, ubicación → "(+)" y miniatura flotante (col 5–6, 210 px) centrada sobre la línea (`translateY(-50%)`, `outline:4px solid var(--color-bg)`). **Abierto** (acordeón): filete superior, "(-)", imagen pequeña col 1–2 + categoría (15 px), galería col 3–8, descripción 15 px y "Visit website ↗" en col 10–12 (`work-row-open.jpg`: SiriusXM "The Culture Index"). Contenido real visible: FinalFinal, Air Inuit Careers, SiriusXM, Zap Energy, Truck'n Roll, Wolverine Worldwide, Zero.fun, Dulcedo | sector | ciudad (`sheet-transition.jpg`).
- **Filtros de /work**: toggler "All projects⁴⁷" con ícono ↕ (`--thickness:.2em`), overlay blanco con categorías en serif 6.5vw separadas por comas y superíndice "←47→" (20 %), "× Close". Categorías: All 47 · Branding 15 · Digital 46 · Experience 34 · E-commerce 7 · Content 10 (`work-filters-03.jpg`, `extra/en_work`).
- **Lista de equipo `.c-team-list`** (Agency): cabecera "01 | Design | 9 people" (col 1–3 | 4–9 | 10–12, `margin:6em 0 3em`), filas grid 12 (nombre col 1–6, rol col 7–11, año col 12; lh 1.4); hover: `border-bottom` + "(+)"; botón invisible cubre la fila (modal de perfil). Departamentos: Design 9, Development 11, Operations 8.
- **Awards `.c-awards`**: h1 con "(287)" a la derecha; entidades (The Webby Award, Awwwards: 7 Agency of the Year / 79 Site of the Day…, Idéa, Boomerang, Grafika, CSSDA, Communication Arts, FWA) con `border-top`, organización a la izquierda y sub-lista a la derecha (conteo 2/6 col + premio 4/6).
- **Capabilities** (Agency): mitad izquierda título + imagen 325×578; derecha categorías (Digital, Branding) en 2 col con su lista de servicios. **Créditos** (case study): `.c-list` rol | nombres.

### 9.5 Tarjetas, media y galerías
- **Tarjeta 3D** (anillo 5:7, equipo 3:4), fondo negro, caption opcional con 2.ª línea sangrada.
- **Ficha de producto `.c-shop-tile`**: imagen + grid de info 26 px.
- **Galería `.c-gallery`** (Swiper, `loop`, `grabCursor`): contenedor de 10 col, slides 900×507 con padding derecho de 2 col (asoma el siguiente), pie en grid 12: "Image" (col 1–4), paginación "01 / 03" (col 5–8), "→" (col 11–12).
- **Film `.c-film`**: título col 1–3, video col 4–9, "[01:11]" a `left:100%+gutter`, "©2026" col 10–12.
- **Rail de Careers `.c-rail`**: línea de texto huge sin salto con glifos "[L]✱⌒✱Positions(5)" que corre horizontalmente (marquee acoplado a la velocidad del scroll: 1 px/frame + 0.2×`lenis.velocity`, solo mientras está en vista) (`careers-top.jpg`).
- **Fancy gallery** (Careers): estela de fotos (8.5).
- **Next project**: sección de 200vh; overline sticky (`top: var(--header-height)`) "Next Project" + "Scroll Down↓" + barra (caja con borde 2 px, alto `.8em`, relleno `scaleX(var(--progress))`, `transform-origin: top left`); contenedor sticky abajo con título huge del siguiente proyecto, año, categoría e imagen pixelada.

### 9.6 Formularios
- **Newsletter**: input 70 px serif sin caja con `border-bottom:2px solid #000`, placeholder 30 % negro, "Subscribe" + "→" (`::after`), feedback con error rojo.
- **`.c-form_*`**: input con `border-bottom:1px`, `padding:.3333rem 0`, placeholder transparente + **label flotante**, select con flecha de dos triángulos CSS que se separan al hover/foco, error = burbuja `crimson` con texto blanco al 90 % y `clip-path` animado. FilePond (CSS presente) en Careers [P].
- **L.I.S.A.** (contacto): diálogo tipo chat 26 px (22 px móvil) con cursor de bloque parpadeante, paso anterior `blur(4px)`/`scale(.8)`, checkboxes como pills, select, barra inferior de 4 px (`scaleX(var(--progress))`), bottom-sheet en ≤1024 (radio superior 8 px), lista "good brief" de 12 ítems "01." (`contact-top.jpg`, `contact-10s.jpg`: escena con cabeza CRT, texto a la izquierda x=40/y≈455, ~430 px de ancho, barra de progreso abajo a la izquierda, toggle de sonido abajo a la derecha; "Let's talk" subrayado).

### 9.7 Banner de cookies, badges, indicadores
- CookieConsent v3 re-tematizado: caja `cm--box`, sin sombra, radios 0, título serif 1.75em, botones mínimo 42 px (`.82em`), links con subrayado de 1 px por `background-size` que se reduce a 95 % al hover.
- Contadores entre paréntesis ("(13)", "(287)", "Positions(5)"); etiquetas "©2008-2026/©2025/©2026" en esquinas; "(+)/(-)"; duración "[01:11]"; barras de progreso (next project y L.I.S.A.). Marquee solo en Careers.

---

## 10. Responsive y móvil

Evidencia: `sheet-mobile.jpg`, `shots/mobile-*.jpg`, `mobile.json`, `probes/home-a/tablet-*.jpg`.
| Elemento | Desktop ≥1025 | Tablet 700–1024 | Móvil ≤699 (412 px) |
|---|---|---|---|
| Grid | 12 col, margen 40, gutter 20 | 8 col, margen 20, gutter 20 | 4 col (85.5 px), margen 20, gutter 10 |
| Filetes | 2 px | 1 px | 1 px |
| Header | logo + glifo + nav + "Let's talk" | logo + glifo + "Menu" | logo 18 px (x=20,y=19) + glifo + "Menu" (col 3/5) |
| Hero | `min(100vh,80vw)`; h1 70 px | h1 50; a 768 px el hero mide 614 (80vw) y asoma la siguiente sección | `100·--vh` (839); h1 36/39.6 en 3 líneas (en `mobile-scroll-01` el h1 queda sobre fondo blanco por la captura sin video) |
| Seven Years | tarjeta 4 col con palabras orbitando | grid 4 col: texto col 1–2 / tarjeta col 3–4 / botón abajo | texto apilado "Seven Years / Running / 2018-2024", tarjeta 181×253, botón col 1–2 |
| Featured | 110 px, filas 152 | 78/59 px | **40 px**, filas 61 (padding 10), sin miniatura (`hover:none`) |
| Manifiesto | 70 px | 50 px | 36 px (≈15 líneas); tarjeta 3D a ancho completo; caption oculto |
| Extras | etiqueta absoluta + lista col 7–12 | etiqueta arriba | etiqueta arriba (margin 20), lista a ancho completo |
| Shop tiles | col 1–6 y 9–12 | — | apiladas, sin "Buy now" (`display:none`) |
| Footer | 3 grupos en fila | Menu col 1–4, Social 5–6, External 7–8 | lista principal oculta (`u-none@to-small`) salvo "Français"; Social y External lado a lado; acciones con filete inferior; póster 37.7 px en 5 líneas; ©2026 debajo |
| Altura de página | 6 598 | — | 5 308 |

**Menú móvil abierto**: pantalla completa `#312DFB`, header blanco con "Close", items Work/Agency/Careers/Let's talk/Store en serif 49.4 px lh 1.4 (69 px/fila, y≈340–686), pie "Français" (18 px) + glifo flor de lis+[Q]+(C) (8vw ≈33 px). Sin animación de apertura.
**Otros**: hovers condicionados a `(hover:hover)`; en `hover:none` los índices muestran "(+)" fijo, sin miniaturas; `FeaturedLinks`, `WorkListItem`, `TeamList` se desactivan tras el 1.er `touchstart`; el shuffle en touch **[NV]**. Case study: hero con áreas `title title title .` / `year year category category`, imagen en 3 de 4 col con `margin-top:-20vw`, `padding-bottom:20vw`; pitch sticky solo con `min-aspect-ratio:4/3`. Agency: la figura deja de ser sticky en ≤1024 (imagen recortada `object-position:center 15%`, col 5/8 o 3/5). L.I.S.A.: bottom-sheet con radio 8 px, `devicemotion`. 3D: anillo DPR 2 (<1024 px); canvas del equipo `data-team-canvas-no-touch`, tap corto cambia de persona. Estela de Careers: spawn automático cada 500 ms. Scroll táctil nativo (`syncTouch:false`). Cookies a ancho completo abajo con botones apilados. Intro móvil: mismo preloader.

---

## 11. Páginas interiores

### 11.1 `/en/work` — Índice (`sheet-transition.jpg`, `probes/pages-b/work-*.jpg`)
Cabecera con `padding-top≈25vh` (225 px): toggler "All projects⁴⁷" (col 1) + párrafo de intro a 26 px en col 7–10 (describe diseño, desarrollo y entrega de productos digitales). Lista con `margin-top:200px`: 47 filas de ≈39 px (nombre | sector | ciudad), sin filetes en reposo; hover/acordeón/filtros en 9.4. Modo "índice/tabla" (26 px) frente al modo "póster" (110 px) de la home.

### 11.2 `/en/work/lightship-1` — Case study (`sheet-inner1.jpg`, `inner-pages.json[0]`, 17 477 px)
1. **Hero** (min 100vh, `padding-top:25vh`): fila superior 4 col: "Case Study" (col 3) y categorías "Digital / Experience / Content" (col 4); abajo título huge "Lightship" (col 1–4, 110/121 px), "©2025" (col 1), "Automotive / San Francisco, USA" (col 2); imagen destacada 670×422 en col 3–4 que sube `-9.72vw`; caption de 2 líneas (2.ª sangrada 2 col) y "↓".
2. **Pitch** sticky (wrapper 200vh, `clip-path` a la mitad): cabecera "Website(s) | lightshiprv.com" y frase huge con link subrayado "Lightshiprv.com" + glifo ↷.
3. **Bloques de medios** alternados: full-bleed 1440×1080; `section-overline -no-border` ("About", "Mandate", "Approach") con texto 26 px en col 7–12; "Awards (2)" (Site of the Day, Developer award; lista 70/30); pares de imágenes (555×416 + 670×838); medios redondeados 8 px de 10 col (1130×636) sobre imagen de fondo con `padding-top:200px`; mockups de navegador/teléfono; videos inline.
4. **Galería** Swiper "01 / 03". 5. **Website CTA**: filete 2 px, "©2025", "Visit ↷ lightshiprv.com" huge. 6. **Credits**. 7. **Next project** sticky de 200vh → "The Drake Hotel" (`data-load-transition="work-next"`).
Espaciado entre bloques 150 px (big) o `-visual` (encadenado sin margen).

### 11.3 `/en/agency` — tema `primary` #DA382E, 7 613 px (`sheet-inner2.jpg`)
1. Figura sticky: canvas de secuencia 210×350 en col 4–5 (y=20, z 810). 2. Fold 100vh: h1 "Agency" a **26 px**, párrafo col 7–10, al pie "Digital-first Design™" (col 1) y "Made in Montréal" + glifos a 64.8 px (col 7–12). 3. Manifiesto a 64.8 px con glifos UNIT … ᛞOO. 4. Film "Manifesto" (video col 4–9, "[01:11]", "Watch film ↓", "©2026"). 5. Dos párrafos 26 px (misión y "Triforce": ops + diseño + desarrollo). 6. Capabilities. 7. Equipo por departamentos con años de ingreso (2008–2026). 8. Awards & Recognitions (287). 9. Footer sobre rojo (texto y filetes negros).

### 11.4 `/en/careers` — tema `dark`
Cabecera 100vh (`min(100vh,100vw)` ≥700): "Careers" (col 1), párrafo col 7–10 (potencial de cada persona, buscan profesionales con ganas de crecer), "View jobs↓" (col 7), rail huge blanco a sangre "[L]✱⌒✱Positions(5)" (`careers-top.jpg`; "Careers" subrayado en la nav). Galería "fancy" (150vh, estela de fotos) y bloque **"Culture"** con párrafo indentado a 70 px lleno de glifos. Ofertas y formulario (FilePond/Vue) **[NV visual]**.

### 11.5 `/en/contact` — L.I.S.A. (tema `lisa`)
Escena 3D a pantalla completa (8.7C), diálogo con tecleo + cursor de bloque, toggle de sonido, barra de progreso. Para SEO/no-JS hay una sección `u-screen-reader-text` con h1 "Let's talk", email, teléfono y dirección.

### 11.6 `/en/blog`, 404, privacy, dossiers
Blog: título "Blog" huge, artículos apilados (fecha 26 px, h2 26 px, extracto, "Read the article →", imagen lazy), índice sticky `top:8rem` **[P: solo HTML]**. 404: escena 3D con el equipo caminando sobre retícula gris (`l1-404.jpg`). Privacy y dossiers: no capturados.

---

## 12. Stack técnico y arquitectura front

| Tecnología | Evidencia | Confianza |
|---|---|---|
| HTML server-side (Twig) + PJAX; no es SPA de framework | `raw.html` trae todo el contenido; log `preloader.twig`; `hero.json → fw` todo false | **confirmado** |
| CMS: Charcoal (propio, PHP) | `llms.txt` lo cita como su CMS open source; Twig + `/uploads` + `?v=` | probable |
| Micro-framework de módulos (modularJS/modujs) | `data-module-*`; registro: CookieConsent, CopyToClipboard, FancyGallery, FancyTexts, FeaturedLinks, Gallery, GridHelper, Header, HomeHero, Hovers, ImagesSequence, Lisa, LisaVisualizer, Load, LostScene, ModelViewer, NewsletterModal/Toggler, Rail, Ring, Scroll, TeamCanvas, TeamList(+Canvas/Modal), VideoInview, VideoModal(+Toggler), WorkFilters, WorkGallery, WorkListItem, WorkNext, WorkSingleHero | confirmado |
| **Locomotive Scroll v5 + Lenis 1.1.9** (`lenisOptions:{}`, ticker GSAP) | `window.lenisVersion="1.1.9"`, `lerp:h=.1`, `smoothWheel:s=!0`, `syncTouch:o=!1`, `initCustomTicker:t=>{Nt.ticker.add(t)}` | **confirmado** |
| **GSAP 3.14.2** + CSSPlugin + **SplitText 3.14.2** + **ScrambleText 3.14.2** | `version="3.14.2"` (×2), banner `GSAP 3.14.2`, `registerPlugin(SplitText/ScrambleText)` | confirmado |
| **@barba/core 2.9.7** | `"2.9.7"`, `schema:{prefix:"data-load"}`, 3 transiciones | confirmado |
| **three.js r165** (sin R3F/OGL) | `data-engine="three.js r165"`, Draco desde `unpkg.com/three@0.165.0`, GLTFLoader, DRACOLoader, OrbitControls, PMREMGenerator, AnimationMixer, EXRLoader | confirmado |
| Shaders propios | `shaders-runtime.glsl`: 8 `RawShaderMaterial` sin nombre + built-ins | confirmado |
| Vue 3 (solo Contact/Careers) + vue-filepond 7.0.3 + focus-trap-vue 4.0.3 | `createApp`, delimitadores `{( )}` | confirmado (código) |
| Swiper (galerías) | clases `swiper-*`, `swiper-icons` | confirmado |
| hls.js 1.5.20 + Mux (L.I.S.A.) | cadena `hls.js version` | confirmado (código) |
| Video Vimeo progresivo + modales Vimeo/YouTube-nocookie | `network.json → media` | confirmado |
| vanilla-cookieconsent 3.0.0-rc.17, focus-trap 7, tabbable 6, polyfill focus-visible, svg4everybody, Mustache, FilePond 4.30.4, Tweakpane 4.0.5 (solo debug) | banners en `app.js`/`vendors.js` | confirmado |
| Cloudflare (CDN, RUM `/cdn-cgi/rum`, beacon) | `network.json` | confirmado |
| Matomo self-hosted (`matomo.locomotive.ca`, ping 403), GA4 `G-WYYJ9ZP43V` (`type="text/plain" data-category="analytics"`, tras consentimiento), reCAPTCHA | `network.json`, `raw.html` | confirmado |

**Falsos positivos descartados** (`summary.json → libs`, `js-analysis.json`):
- **Contentful**: la cadena aparece en el beacon de Cloudflare (largest-contentful-paint).
- **ScrollTrigger**: solo la referencia opcional dentro de `gsap-core` (2 apariciones); no hay `ScrollTrigger.create`. **CustomEase**: 0.
- **KTX2/Basis, Meshopt**: métodos `setKTX2Loader`/`setMeshoptDecoder` del GLTFLoader, nunca configurados; sin `.ktx2` en red.
- **virtual-scroll**: clase interna `VirtualScroll` de Lenis. **"Locomotive Scroll: false"** (`scroll.json`) = falso negativo por buscar clases de v4.
- **Barba.js**: NO es falso positivo (confirmado). **Tweakpane/lil-gui**: solo panel debug. **YouTube**: solo soporte del modal.
- **View Transitions** (`viewTransitions:12`): resets `all:unset/initial/revert` de cookieconsent; no hay `startViewTransition`. **perspective:1200px**: CSS de Swiper 3D, sin uso.
- **WebAudio/devicemotion/Mux**: solo en Contact (home `audioContexts:0`).

Arquitectura de carga: `main.css` asíncrono (`media="print" onload`) con CSS crítico inline (normalize + preloader); fuentes `swap`; `app.js` único (2.55 MB sin comprimir) que registra todos los módulos y los instancia según `data-module-*` en cada container.

---

## 13. Rendimiento, accesibilidad y SEO

### 13.1 Rendimiento (home, primera carga, desktop; `network.json`)
| Métrica | Valor |
|---|---|
| Requests | **54** (12 img, 12 script, 10 xhr de prefetch, 9 fetch, 3 media, 2 fuentes, 1 css) hasta el 2.º documento. Nota: los conteos globales de `network.json → counts` están ×4 (la página se cargó 4 veces en la captura) |
| Transferido | **≈19.9 MB** (suma de `len`), de los cuales **≈15.2 MB** son el video del hero (dos peticiones: 8.23 MB y 6.99 MB) |
| `perf` | DOMContentLoaded **1 363 ms**, load **1 715 ms**, 2 461 KB al evento load |
| JS | `app.js` 710 187 B transferidos (2.55 MB sin comprimir); `vendors.js` 1.9 KB; reCAPTCHA 366 KB; Matomo 21 KB; beacon CF 32 KB |
| 3D | `ring.compressed.glb` 711 000 B + decoder Draco (wrapper 58 KB) + 4 texturas extraídas del GLB (≈55–257 KB como blobs) + `studio_blur_small.jpg` 24 KB; 1 escaneo 648 816 B |
| Imágenes | póster PNG 553 895 B; placeholders `-10w` 0.4–1.9 KB; miniaturas `-300w` |
| Fuentes | 2 woff2: 41 644 B + 67 304 B |
| CSS | `main.css` 32 616 B transferidos (211 785 B) |
Estrategias: lazy con IO (15 %) + `Image.decode()` + caché; placeholders de 10 px; play/pause de video por visibilidad; WebGL destruido en cada salida; secuencias con carga progresiva; marquees solo en vista; prefetch en hover; DPR acotado; blur a ½ res. Puntos pesados: video 1080p del hero (misma rendición para móvil), bundle monolítico, póster PNG, Agency (≈3 MB de secuencia + 2 videos de 6–7 MB) y L.I.S.A.

### 13.2 Accesibilidad
- Landmarks: `<header data-module-header>`, `<nav>` (sin `aria-label` salvo `#mobile-menu`), `<main>`, `<footer>`, `<address>` real. **Sin skip link**.
- Headings de la home: `h1` → `h2` "Featured work" → 6 `h3` sr-only → `h2` "Extras (13)" → `h2` Articles/Culture/Store → 2 `h3` de producto → 3 `h2` del footer. El manifiesto es `div`.
- Glifos decorativos `aria-hidden="true"` + equivalentes `u-screen-reader-text` ("(QC)", "+1 514 524 5678", "@"). Filas Featured: `h3` sr-only con el nombre, título visible `aria-hidden`, link "Read more about this project". Miniaturas `alt=""`; productos con alt.
- Botones reales (`<button>`) con `aria-expanded/controls`; focus visible `outline auto 10px`, offset 5; focus-trap en menú/modales; `Esc` cierra.
- **`prefers-reduced-motion`**: 0 coincidencias en `app.js`; en CSS solo cookies y notas de L.I.S.A. → preloader, shuffles, depixelado, 3D y marquees **no se desactivan**.
- Mitigaciones: durante el shuffle el texto original va en `aria-label`. Riesgo **[P]**: la función de shuffle elimina `.u-screen-reader-text` y reescribe `innerText` en nodos con `data-allow-shuffle` (h1 del hero, dirección), aplanando el markup si están en pantalla durante una transición.
- Riesgos: contraste del hero en `difference`, placeholder 2.1:1, `.is-first-loading body{overflow:hidden}` durante el preloader, video de fondo sin control de pausa.

### 13.3 SEO
- `<html lang="en">`, `<title>` "Locomotive | Montreal web agency", description de 279 caracteres, OG/Twitter completos (`summary_large_image`, `@LocomotiveMTL`), canonical, hreflang en/fr/x-default, `site.webmanifest`, `<meta name="is-agentic-site-type" content="business">`.
- JSON-LD `@graph`: `Organization` (alternateName "Locomotive®", logo, slogan, `foundingDate 2008`, contacto, dirección, `areaServed`, `contactPoint` sales EN/FR, `knowsAbout`, `award` ×8, `hasOfferCatalog` ×5, `sameAs` ×8) + `WebSite` (`inLanguage` en/fr).
- Capa GEO/IA: `/llms.txt`, `/llms-full.txt`, `/en.md` (alternate), 10 dossiers, blog de 77 artículos. Contenido server-rendered (todo el copy está en el HTML inicial).

---

## 14. Cómo replicarlo (receta paso a paso)

### 14.1 Stack recomendado
Next.js/Astro (o HTML+Vite) · `lenis` (o `locomotive-scroll@5`) · `gsap` 3.13+ (SplitText gratuito) · `@barba/core` 2.9 (o `View Transitions` + fallback) · `three` r16x (GLTF + Draco) · fuentes: Inter Tight + Instrument Serif (o licenciar Helvetica Now Display + PP Locomotive New) · fuente de íconos propia en PUA para los pictogramas.

### 14.2 Estructura de proyecto
```
/src
  styles/ tokens.css  grid.css  type.css  components.css  themes.css
  js/ app.js  modules/{hovers,header,home-hero,featured-links,ring,team-canvas,rail,fancy-gallery,work-next,video-inview}.js
      lib/{shuffle,depixelate,preloader,scroll,pjax}.js
  templates/ (home, work-list, work-single, agency, careers, contact)
/public  fonts/ 3d/*.glb  img/*-10w.png *-300w.jpg  draco/
```

### 14.3 Orden de construcción
1. **Tokens y grid** (15): 12/8/4 col, margen 40/20/20, gutter 20/20/10, filete 2/1/1, root 15→17→19→21.
2. **Tipografía y componentes estáticos**: header (grid + comas + subrayado 2 px), `.c-button` de filete superior, `section-overline` (eje en col 7), listas con filetes, footer-póster con glifos.
3. **Home estática**: hero (video + `clip-path`), anillo (placeholder negro 5:7), lista Featured, manifiesto + tarjeta 3:4, Extras, footer.
4. **Scroll**: Lenis + `--progress` por elemento; telón del hero; `is-over-hero`.
5. **Microinteracciones**: shuffle de hover, miniatura entre palabras, depixelado, subrayados.
6. **PJAX + temas**: Barba, transición de glitch 250 ms, `data-theme` por página, prefetch.
7. **Preloader** (con modo rápido por `sessionStorage`).
8. **3D**: anillo con órbita ligada al scroll + post-proceso; escaneos rigged; (opcional) L.I.S.A.
9. **Accesibilidad**: `prefers-reduced-motion` (que el original no respeta), skip link, `aria-label` en shuffle.

### 14.4 Snippets originales

**Grid + eje en la columna 7 + filetes**
```css
:root{--cols:12;--gutter:20px;--margin:2.6667rem;--rule:2px}
@media(max-width:1024px){:root{--cols:8;--margin:1.3333rem;--rule:1px}}
@media(max-width:699px){:root{--cols:4;--gutter:10px}}
.grid{display:grid;grid-template-columns:repeat(var(--cols),1fr);column-gap:var(--gutter);padding-inline:var(--margin)}
.overline{border-top:var(--rule) solid;padding-top:7px;position:relative}
.overline__label{position:absolute;top:7px;left:0}
.overline__body{grid-column:7/13}
@media(max-width:1024px){.overline__label{position:static;margin-bottom:calc(var(--gutter)*2)}.overline__body{grid-column:1/-1}}
```

**Botón de filete con ícono de texto + lista con ↗**
```css
.btn{display:inline-flex;justify-content:space-between;align-items:center;min-width:200px;border-top:var(--rule) solid;padding:10px 0;line-height:1}
.btn[data-icon]::after{content:attr(data-icon);margin-left:.5em;font-size:75%}
.list a{display:block;position:relative;padding-right:50px}
.list a::after{content:"↗";position:absolute;right:0;font-size:.8em;opacity:0}
@media(hover:hover){.list a:hover::after{opacity:1}}
```

**Shuffle de letras (hover) — sin dependencias**
```js
const seg = 'Segmenter' in Intl ? new Intl.Segmenter(undefined,{granularity:'grapheme'}) : null;
const graphemes = w => seg ? [...seg.segment(w)].map(s=>s.segment) : [...w];
const permute = a => { a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]} return a };
const nudge = a => { if(a.length<2) return a.slice(); a=a.slice(); const [g]=a.splice(Math.random()*a.length|0,1); a.splice(Math.random()*(a.length+1)|0,0,g); return a };
const scramble = (t,fn) => t.split(' ').map(w=>fn(graphemes(w)).join('')).join(' ');
document.querySelectorAll('[data-shuffle]').forEach(el=>{
  const original = el.textContent; let timers=[];
  el.addEventListener('mouseenter',()=>{
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.setAttribute('aria-label',original); el.style.fontKerning='none';
    for(let i=0;i<4;i++) timers.push(setTimeout(()=>{el.textContent=scramble(original,permute)}, i*62.5));
    timers.push(setTimeout(()=>{el.textContent=original;el.style.fontKerning=''}, 220));
  });
  el.addEventListener('mouseleave',()=>{timers.forEach(clearTimeout);timers=[];el.textContent=original;el.style.fontKerning=''});
});
```
```css
a:hover,a[aria-current]{text-decoration:underline;text-decoration-thickness:var(--rule);text-underline-offset:.1em} /* sin transition */
```

**Transición de página "glitch" + tema (Barba)**
```js
import barba from '@barba/core';
const wait = ms => new Promise(r=>setTimeout(r,ms));
const leaves = c => [...c.querySelectorAll('*')].filter(n=>!n.children.length && n.textContent.trim());
barba.init({ schema:{prefix:'data-load'}, timeout:1e4, transitions:[{
  async leave({current}){ const els=leaves(current.container); const id=setInterval(()=>els.forEach(n=>n.textContent=scramble(n.textContent,nudge)),62.5); await wait(250); clearInterval(id) },
  async enter({next}){ scrollTo(0,0); const els=leaves(next.container), orig=els.map(n=>n.textContent);
    for(let i=0;i<4;i++){els.forEach(n=>n.textContent=scramble(n.textContent,nudge)); await wait(62.5)}
    els.forEach((n,i)=>n.textContent=orig[i]) } }]});
barba.hooks.enter(({next})=>{ const d=new DOMParser().parseFromString(next.html,'text/html'); document.documentElement.dataset.theme=d.documentElement.dataset.theme||'default' });
```
```css
:root{--bg:#fff;--fg:#000} html[data-theme=primary]{--bg:#DA382E} html[data-theme=dark]{--bg:#000;--fg:#fff}
html{background:var(--bg);color:var(--fg);transition:background-color .3s cubic-bezier(.215,.61,.355,1)}
```

**Preloader que escribe, glitchea y se borra** (SplitText `chars,lines`)
```js
const GL='!@#$%&+=abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ\\/{}[]-_()<>?';
const flick=(ch,done)=>{const k=ch.textContent;for(let i=0;i<5;i++)setTimeout(()=>ch.textContent=GL[Math.random()*GL.length|0],i*16);setTimeout(()=>{ch.textContent=k;done?.(ch)},80)};
// por cada bloque b: tl.set(char,{opacity:1}, b*.25 + i*.01) + flick;  tl.call(flick(char, c=>gsap.set(c,{opacity:0})), null, tIn + .5 (+1 si es la última línea))
// logo: tl.set(shuffle(piezas),{opacity:0,stagger:.05},.25);  al terminar: +80 ms quitar html.is-first-loading (fade .9s) y +1 s remover el nodo
// modo rápido: if(sessionStorage.getItem('intro-seen')) → piezas stagger .025 y resolver a 0.1 s
```
```css
.preloader{position:fixed;inset:0;z-index:9999;background:#000;color:#fff;transition:opacity .9s cubic-bezier(.215,.61,.355,1)}
html:not(.is-first-loading) .preloader{opacity:0;pointer-events:none}
.preloader__logo{animation:in .9s cubic-bezier(.215,.61,.355,1) .3s backwards} @keyframes in{from{opacity:0;transform:scale(.9)}}
```

**Hero con video "telón" (fixed + clip-path + `--progress`)**
```css
.hero{--p:.5;--m:calc((var(--p) - .5)/.5);position:relative;height:100svh;display:flex;flex-direction:column;justify-content:flex-end;clip-path:inset(0)}
@media(min-width:700px){.hero{height:min(100svh,80vw)}}
.hero__content{position:relative;z-index:10;mix-blend-mode:difference;color:#fff}
.hero__bg{position:fixed;inset:0;z-index:-1;transform:translate3d(0,calc(-25vh*var(--m)),0)}
.hero__bg::before{content:"";position:absolute;inset:0;z-index:1;background:#000;opacity:calc(var(--m)*.75)}
```
```js
const lenis=new Lenis({lerp:.1,smoothWheel:true,syncTouch:false}); gsap.ticker.add(t=>lenis.raf(t*1000)); gsap.ticker.lagSmoothing(0);
lenis.on('scroll',()=>{const r=hero.getBoundingClientRect();hero.style.setProperty('--p',Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight+r.height))).toFixed(4))});
```

**Imagen pixelada → nítida (canvas, 6 pasos × 100 ms)**
```js
async function depixelate(img,cols=[8,16,32,48,96,128],ms=100){
  const w=Math.min(128,img.naturalWidth), h=Math.round(w*img.naturalHeight/img.naturalWidth);
  const cv=Object.assign(document.createElement('canvas'),{width:w,height:h}); img.parentElement.append(cv);
  const ctx=cv.getContext('2d',{willReadFrequently:true});
  for(const c of cols){ ctx.drawImage(img,0,0,w,h); const d=ctx.getImageData(0,0,w,h).data, b=Math.max(1,Math.round(w/c));
    for(let y=0;y<h;y+=b)for(let x=0;x<w;x+=b){const k=(y*w+x)*4;ctx.fillStyle=`rgb(${d[k]} ${d[k+1]} ${d[k+2]})`;ctx.fillRect(x,y,b,b)}
    await new Promise(r=>setTimeout(r,ms)) }
  cv.remove();
}
```
```css
.pix{background-size:cover;image-rendering:pixelated} .pix img{opacity:0} .pix.is-loaded img{opacity:1} .pix canvas{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated}
.feat{display:flex;justify-content:center;font:7.64vw/1 "Display Serif",serif;border-top:var(--rule) solid;padding:20px 0}
.feat__thumb{display:inline-block;width:0;overflow:hidden;vertical-align:bottom;transition:width .2s cubic-bezier(.23,1,.32,1)}
.feat__thumb::before{content:"";display:block;padding-bottom:1em}
.feat:hover .feat__thumb{width:1.5em;transition-duration:.45s}
@media(hover:none){.feat__thumb{display:none}}
```

**Anillo 3D: órbita ligada al scroll + auto-rotación acelerada + glow/grano** (esqueleto three.js)
```js
const rig=new THREE.PerspectiveCamera(45,1,.1,10); rig.position.setFromSphericalCoords(.66,Math.PI/2,0);
const eye=new THREE.PerspectiveCamera(45,1,.1,10); rig.add(eye); scene.add(rig);
const ctl=new OrbitControls(rig,canvas); Object.assign(ctl,{autoRotate:true,enableDamping:true,enableZoom:false,enablePan:false,minDistance:.5});
const ease=t=>t*t*(1.6-.6*t);                       // ≈ cubic-bezier(.4,0,1,1)
function frame(progress){ const p=ease(progress);
  ctl.autoRotateSpeed=THREE.MathUtils.clamp(THREE.MathUtils.mapLinear(p,.5,1,2,20),2,20); ctl.update();
  sph.setFromVector3(rig.position); sph.radius+=.5*p; sph.phi=THREE.MathUtils.clamp(sph.phi+THREE.MathUtils.lerp(-Math.PI/2,Math.PI/2,p),.1,Math.PI-.1);
  eye.position.copy(rig.worldToLocal(v.setFromSpherical(sph))); eye.lookAt(0,0,0);
  /* render escena→RT; RT½ → blur V (mezcla .3 con OTRO RT) → blur H → composite */ }
```
```glsl
// composite: glow cálido + grano que cambia cada frame (50 % luminancia / 50 % color)
vec3 col = texture2D(tScene,vUv).rgb*2.0 + texture2D(tGlow,vUv).rgb*vec3(.4,.25,.1)*.5;
vec2 cell = floor(vUv*uRes) + floor(uTime*60.0)*17.0;
vec3 n = vec3(h(cell),h(cell+3.1),h(cell+7.7)) - .5;  n = mix(vec3((n.r+n.g+n.b)/3.0), n, .5);
gl_FragColor = vec4(col*(1.0+n*.3),1.0);
```
(Para evitar el feedback loop del original, usa *ping-pong* de dos render targets en el blur vertical.)

**"Next Project" con barra y autoavance**
```js
const tl=gsap.timeline({paused:true}).from('.next__img',{yPercent:100,duration:.75},.25).set({},{},1);
barba.prefetch(href);
lenis.on('scroll',()=>{const r=next.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight-r.top)/r.height));
  next.style.setProperty('--p',p.toFixed(4)); tl.progress(p); if(p>=.999&&!fired){fired=true;barba.go(href)}});
```
```css
.next{min-height:200svh}.next__bar{position:sticky;top:4rem;border-top:2px solid;padding-top:7px}
.next__progress{position:relative;height:.8em;border:2px solid}.next__progress::before{content:"";position:absolute;inset:0;background:currentColor;transform:scaleX(var(--p));transform-origin:left}
```

**Marquee con velocidad del scroll y estela de fotos (cursor)**
```js
// rail: x += (Math.sign(v)*base + v*0.2) por frame (base=1 px), clonando el item hasta cubrir innerWidth+2·ancho; solo en el ticker mientras está en vista
// trail: pos += (target-pos)*.1 por frame; si dist(pos,último spawn)>80 px → spawn: scale .5→1 + rot ±8° (.25 s), opacity 0→1 (.15 s), scale→1.2 (1 s), scale→.5 + opacity→0 (.3 s, power2.in)
```

**Glifos en línea (versión accesible)**
```html
<h1 class="display"><span class="glyph" aria-hidden="true">&#xE001;</span> Studio®<br>Digital-first Design Agency<span class="glyph" aria-hidden="true">&#xE002;</span></h1>
```

**Reduced motion (lo que el original no hace)**: `matchMedia('(prefers-reduced-motion: reduce)')` → sin shuffle, sin depixelado, sin preloader largo (modo rápido), `autoRotate=false`, marquee detenido, Lenis desactivado.

---

## 15. Design tokens

```css
:root{
  /* color */
  --color:#000000; --color-bg:#FFFFFF;
  --accent-red:#DA382E; --accent-blue:#312DFB;
  --menu-color:#FFFFFF; --menu-color-bg:#312DFB;
  --error:#DC143C; --studio-gray:#F1F1F1; --placeholder:rgba(0,0,0,.3); --cc-border:rgba(128,128,128,.3);
  /* tipografía */
  --font-ui:"HelveticaNowDisplay",-apple-system,BlinkMacSystemFont,"avenir next",avenir,"segoe ui","helvetica neue",helvetica,Cantarell,Ubuntu,roboto,noto,arial,sans-serif;
  --font-display:"LocomotiveNew",-apple-system,BlinkMacSystemFont,"avenir next",avenir,"segoe ui","helvetica neue",helvetica,sans-serif;
  --font-size:15px;                         /* 17px ≥1600, 19px ≥2000, 21px ≥2400 */
  --font-size-medium:1.7333rem;             /* 26px  (1.6rem=24px ≤1024; 18px ≤699) */
  --font-size-h1:4.6667rem;                 /* 70px  (3.3333rem=50px ≤1024; 2.4rem=36px ≤699) */
  --font-size-huge:7.6389vw;                /* 110px @1440; 40px ≤699 */
  --font-size-h2:1.7333rem; --font-size-h3:1.4667rem; --font-size-h4:1.3333rem; --font-size-h5:1.2rem; --font-size-h6:1.0667rem;
  --fs-small:15px; --lh-body:1.3; --lh-medium:1.2; --lh-display:1.1; --lh-huge:1; --lh-list:1.4;
  /* grid y espaciado */
  --grid-columns:12; --grid-gutter:20px; --grid-margin:2.6667rem; --header-height:4rem;
  --border-size:2px; --border:solid var(--border-size);
  --spacing-micro:14; --spacing-tiny:20; --spacing-small:30; --spacing-medium:40; --spacing-large:80;
  --spacing-big:150; --spacing-huge:200; --spacing-enormous:250;              /* px sin unidad (desktop) */
  --spacing-micro-mobile:8; --spacing-large-mobile:52; --spacing-big-mobile:80; --spacing-huge-mobile:100; --spacing-enormous-mobile:140;
  --footer-gap:160px; --label-offset:7px;
  /* radios y capas */
  --radius-media:8px; --radius-media-mobile:4px; --radius-pill:999px; --radius-sheet:8px; --radius-none:0;
  --z-menu:750; --z-header-bg:740; --z-header:800; --z-sticky-figure:810; --z-modal:1000; --z-preloader:9999;
  /* easings */
  --ease-out:cubic-bezier(0.215,0.61,0.355,1);          /* easeOutCubic: default de la UI */
  --ease-out-quint:cubic-bezier(0.23,1,0.32,1);         /* miniaturas, modales, filtros */
  --ease-ring-progress:cubic-bezier(0.4,0,1,1);         /* progreso del anillo 3D */
  /* duraciones */
  --d-underline:0s; --d-hover-shuffle:.25s; --d-shuffle-step:.0625s; --d-theme:.3s;
  --d-thumb-in:.45s; --d-thumb-out:.2s; --d-depixel-step:.1s; --d-page-leave:.25s; --d-page-enter:.25s;
  --d-preloader-fade:.9s; --d-preloader-logo:.9s; --d-preloader-min:1.2s; --d-modal:.3s; --d-header:.2s;
}
@media(max-width:1024px){:root{--grid-columns:8;--grid-margin:1.3333rem;--border-size:1px;--font-size-medium:1.6rem;--font-size-h1:3.3333rem}}
@media(max-width:699px){:root{--grid-columns:4;--grid-gutter:10px;--font-size-medium:18px;--font-size-h1:2.4rem;--font-size-huge:40px}}
@media(min-width:1600px){:root{--font-size:17px}} @media(min-width:2000px){:root{--font-size:19px}} @media(min-width:2400px){:root{--font-size:21px}}
html[data-theme=dark]{--color-bg:#000;--color:#fff;--menu-color:#000;--menu-color-bg:#DA382E}
html[data-theme=primary]{--color-bg:#DA382E;--menu-color:#fff;--menu-color-bg:#000}
html[data-theme=secondary]{--color-bg:#312DFB;--color:#fff;--menu-color:#000;--menu-color-bg:#fff}
```

---

## 16. Patrones reutilizables para skills

- `preloader-scramble-texto` — Preloader negro donde dos pilas de texto se escriben char a char con parpadeo de glifos aleatorios (5×16 ms) y se borran en cascada; home de Locomotive; SplitText `chars,lines` + `gsap.set` posicionados + `setTimeout`.
- `preloader-logo-reveal` — El logo SVG aparece (scale .9→1, .9 s) y luego se desintegra pieza a pieza (13 piezas, 50 ms, orden aleatorio); intro de Locomotive; `gsap.set` con `stagger` sobre `svg > *`.
- `intro-boot-retro` — Estética "terminal" del intro (texto blanco 26 px sobre negro, basura ASCII que se resuelve); `sessionStorage` activa un modo rápido de ≈1 s en recargas.
- `smooth-scroll-lenis` — Scroll inercial vía Locomotive Scroll v5/Lenis 1.1.9 (`lerp .1`, solo rueda, touch nativo) con ticker de GSAP; todo el sitio.
- `parallax-capas` — Parallax mínimo: el video fijo del hero sube 25vh mientras la página sube 100vh (`--mapped-progress` + `translate3d`); solo en el hero.
- `reveal-imagen-escala` — (adaptado) Imagen que pasa de placeholder pixelado a nítida con canvas de 6 pasos (8→128 columnas, 100 ms); `.c-image.-lazy-load`, galerías y hover de proyectos; canvas 2D + `image-rendering:pixelated`.
- `fade-up-intersection` — (solo mecanismo) `IntersectionObserver` con `data-scroll-call` y offset 15 % dispara lazyLoad/play/inview; Locomotive usa IO sin animaciones fade.
- `hover-texto-rueda` — (variante propia) **shuffle de grafemas** 4×62.5 ms en links, botones, filas y títulos; todo `[data-hover-shuffle]`; Fisher–Yates por palabra + `aria-label`.
- `hover-subrayado-animado` — Subrayado de 2 px (= grosor del filete) con `text-underline-offset:.1em`, aparición instantánea; nav, footer, links.
- `hover-imagen-flotante-lista` — Fila gigante de proyecto donde la miniatura se abre **entre las palabras** (`width 0→1.5em`, .45 s/.2 s `cubic-bezier(.23,1,.32,1)`); Featured; también miniatura flotante en el índice de Work.
- `lista-indice-proyectos` — Índice tabular (nombre | sector | ciudad) a 26 px con "(+)/(-)" y acordeón con galería; /en/work con filtros por categoría.
- `tipografia-display-gigante` — Serif condensado light de 110 px (7.64vw) centrado con filetes de 2 px; Featured, títulos de case study, rail de Careers.
- `footer-tipografia-gigante` — Footer-póster con dirección/teléfono/email a 70 px y glifos ilustrados; se copia el email al portapapeles.
- `grid-editorial-columnas` — Retícula 12/8/4 col visible, margen 40, gutter 20, eje en la columna 7 (etiqueta izquierda, contenido desde la mitad).
- `cambio-color-fondo-scroll` — (por página, no por scroll) `html[data-theme]` cambia `--color-bg`/`--color` con transición .3 s al navegar (blanco/rojo #DA382E/negro).
- `cursor-con-etiqueta` — (adaptado) Estela de fotos que sigue al mouse (lerp .1, spawn cada 80 px, rotación ±8°) en Careers; en móvil spawn autónomo cada 500 ms.
- `marquee-infinito` — Rail de texto huge ("Positions(5)") cuya velocidad se acopla a la velocidad del scroll (1 px/frame + 0.2×velocity).
- `transicion-pagina-overlay` — (variante sin overlay) Transición PJAX de 250 ms donde todo el texto visible se baraja (mover 1 grafema/62.5 ms) + cambio de color de tema; Barba `default`.
- `transicion-elemento-compartido` — "Next Project": el bloque inferior replica el hero del siguiente case study; scroll scrubbea una timeline y al completarse navega con `barba.go()`.
- `menu-overlay-fullscreen` — Menú móvil `#312DFB` a pantalla completa, items en serif 49 px alineados abajo, sin animación; focus-trap y Esc.
- `header-auto-ocultable` — (regla muerta en este sitio) CSS prevé ocultar el header al bajar; no se activa: header siempre visible con `mix-blend-mode:difference` sobre el hero.
- `video-hero-autoplay` — Video 1080p muteado en loop con póster, fondo `fixed` recortado por `clip-path` del hero; play/pause por `IntersectionObserver` (+200 ms).
- `texto-vertical-japones` — **No aplica** (sin escritura vertical).
- `hero-3d-interactivo` — Anillo de campeonato three.js r165 (GLB Draco + PMREM + shader de diamante en 2 pasadas) que se orbita arrastrando y reacciona al scroll.
- `escena-3d-scroll-driven` — Cámara del anillo en coordenadas esféricas controlada por `--progress` (curva `bezier(.4,0,1,1)`) y `autoRotateSpeed` 2→20 con el scroll.
- `shader-grano` — Grano de película animado por frame (50 % luminancia/50 % color, intensidad .3) en el composite del anillo.
- `postprocesado-crt` — (relacionado) cabeza de monitor CRT de L.I.S.A. con ojos por shader; fondo radial gris con modo oscuro.
- `shader-rgb-shift` — Dispersión cromática del diamante (3 lecturas de textura desfasadas 120°).
- `escaneo-3d-rigged-equipo` — (nuevo) Escaneos fotogramétricos rigged con `AnimationMixer`, modelo aleatorio por carga y click corto para cambiar; 28 GLB Draco de ≈0.65 MB; también en hover de la lista del equipo.
- `asistente-conversacional-3d` — (nuevo) L.I.S.A.: personaje 3D que gira hacia el puntero y chatea con tecleo + cursor de bloque, scramble, voz mp3 con visualizador y toggle de sonido.
- `toggle-sonido` — Pill vertical 40×80 con perilla; solo en L.I.S.A.
- `pictogramas-en-texto` — (nuevo) Glifos ilustrados dentro de la fuente display (code points de emoji) intercalados con palabras en h1 y footer, `aria-hidden` + texto sr-only.
- `imagen-pixelada-placeholder` — (nuevo) Placeholders `-10w` con `image-rendering:pixelated` + canvas que despixela en pasos; reemplaza blur-up.
- `banner-cookies-custom` — CookieConsent v3 re-tematizado: negro, radios 0, título serif 28 px, botones cuadrados; invierte el tema de la página.
- `case-study-plantilla` — Hero con título huge + metadatos, pitch sticky, bloques full-bleed/pares/marcos redondeados 8 px, galería Swiper, credits, "Next Project".
- `scroll-horizontal-pinned`, `seccion-pinned-scrub`, `contador-numerico`, `cursor-custom`, `cursor-blend-difference`, `boton-magnetico`, `scroll-virtual-webgl` — **No aplican** (el sitio no los usa; solo `mix-blend-mode:difference` en el header/hero, que se cubre con el patrón de `video-hero-autoplay`).

---

## 17. Evidencia, verificación e incertidumbres

> **Evidencia cruda no incluida en el repo.** Los archivos citados en este análisis (`hero.json`, `motion.json`, `fluid-type.json`, `css-analysis.json`, `network.json`, `all.css`, `extra/*`, `shaders-*.glsl`, bundles de JS, etc.) provienen de la captura original y **no se distribuyen**. Solo se incluyen las capturas de pantalla en `referencias/capturas/locomotive/`: `shots/`, las hojas `sheet-*.jpg` y los sondeos/imágenes citados en `probes/` y `extra/` (misma ruta relativa que en el texto; un nombre sin directorio se busca en esas carpetas). Cualquier otra ruta es solo trazabilidad y no se puede abrir.

### 17.1 Qué verifiqué y cómo (≥30 afirmaciones contrastadas con evidencia cruda)
| # | Afirmación | Fuente de contraste | Resultado |
|---|---|---|---|
| 1 | Familias/archivos de fuentes (Helvetica Now Display Regular, PP Locomotive New Light, swap) | `extra/main.fmt.css` l. 1–2, `css-analysis.json → fontFaces`, `network.json → fonts` | ✓ (tamaños 41 644 / 67 304 B) |
| 2 | Tokens de color y temas (#DA382E, #312DFB, dark/primary/secondary/lisa) | `main.fmt.css` l. 3, 28–31 | ✓ (A completa; menú dark = #DA382E) |
| 3 | Tokens de espaciado y root 15/17/19/21 | `main.fmt.css` | ✓ |
| 4 | Breakpoints 699/700/1024/1025 y conteos | `css-analysis.json → mediaQueries` | ✓ |
| 5 | Escala tipográfica 110/70/26/15 y 64.8/36.4 | `hero/bottom/inner-pages.json → typo` | ✓ |
| 6 | Tipografía a 768/1024/1920 | `fluid-type.json` | ✓ (50/24; 79.33/29.47) |
| 7 | Lenis 1.1.9 y defaults (lerp .1, smoothWheel, syncTouch false) | grep en `app.js` | ✓ |
| 8 | `initCustomTicker` con gsap.ticker | grep `app.js` | ✓ |
| 9 | GSAP 3.14.2, SplitText, ScrambleText | grep banners | ✓ |
| 10 | Barba 2.9.7 + schema `data-load` | grep | ✓ |
| 11 | three.js r165 | `dom.html` `data-engine` + grep "165" | ✓ |
| 12 | ScrollTrigger no se usa | grep (2 refs internas) | ✓ |
| 13 | `prefers-reduced-motion` ausente en JS | grep = 0 | ✓ |
| 14 | Preloader: 1200 ms mín., 10 ms/char, 5×16 ms, 0.5 s hold, 50 ms logo, sessionStorage | `raw.html` l. 112–115, `app.js` | ✓ (corregí el set de glifos: sin "w") |
| 15 | Fade del preloader .9 s y `preloaderAppear` | CSS inline | ✓ |
| 16 | 612 cambios de opacidad en intro | `motion.json → capIntro` | ✓ (coherente con 204×3) |
| 17 | Telón del hero (−25vh, ×.75, clip-path) | `main.fmt.css` | ✓ |
| 18 | `.c-header_bg` z 740, transición .3 s/.2 s | `main.fmt.css` | ✓ |
| 19 | Header nunca se oculta (`is-scrolling-down` = 0 en JS) | grep CSS vs JS | ✓ resuelve la duda [NV] de A |
| 20 | Hover de Featured 165×110, .45 s, `cubic-bezier(.23,1,.32,1)` | `probes/home-a.out.json` | ✓ |
| 21 | Hover de nav = solo `textDecorationLine` none→underline | `motion.json → hovers` | ✓ |
| 22 | Cubic-bezier más usados (43/9 en main.css; 218/45 en all.css) | `grep -o` sobre `main.fmt.css` y `css-analysis.json` | ✓ (B tenía razón; A citaba el total de `all.css`) |
| 23 | `app.js` duplicado ×4 (md5) | `md5sum` | ✓ → conteos de eases ×4 |
| 24 | 28 modelos del equipo | `raw.html` → `data-team-canvas-models` | ✓ |
| 25 | Sitemap 256 URLs, 34 case studies, 77 posts, 10 dossiers; robots `/glyphs`, `/admin` | `extra/sitemap.xml`, `robots.txt` | ✓ |
| 26 | JSON-LD `foundingDate 2008`, `slogan` | `raw.html` | ✓ |
| 27 | Posiciones de columnas (730, 960…) y alturas (110/152/…) | `outline-full.txt` | ✓ |
| 28 | Orden de secciones de la home y alto 6 598 px | `outline-full.txt`, `scroll.json` | ✓ |
| 29 | Requests 54 y desglose | `network.json → all` (primeros 54) | ✓ |
| 30 | Poster 553 895 B, GLB 711 000 B, video 8 230 862 B, equipo 648 816 B | `network.json → all` | ✓ |
| 31 | Video del hero reproduce (`paused:false`, 1920×1080) | `probes/home-a.out.json` | ✓ |
| 32 | Menú móvil #312DFB y sin animación; footer póster y glifos | `shots/mobile-menu-*`, `sheet-mobile.jpg` | ✓ |
| 33 | Charcoal CMS propio de Locomotive | `extra/llms.txt` | ✓ que existe/es suyo; ✗ que locomotive.ca lo use no está probado → [P] |
| 34 | Careers (rail, tema negro) y L.I.S.A. (CRT, sonido, tecleo) | `pages-b/careers-top.jpg`, `contact-10s.jpg` | ✓ |

### 17.2 Correcciones a los borradores
1. **Tamaño del GLB del anillo**: A decía 711 KB y B 694 KB; ambos correctos en unidades distintas: 711 000 B ≈ 694 KiB. Unificado.
2. **Póster**: A 554 KB / B 541 KB → 553 895 B (541 KiB). Unificado.
3. **Peso total de la home**: B decía ≈19.4 MB con 14.9 MB de video; la suma de `len` de los primeros 54 requests da **≈19.9 MB** y **15.2 MB** de video (8.23 + 6.99 MB). Corregido.
4. **Conteos de `network.json → counts`** (197 imágenes, 36 scripts…) están ×4 (la página se cargó 4 veces); A los usó solo en fase 1 y B los acotó al 2.º documento. Documentado.
5. **Header que se oculta**: A lo dejaba [NV]; B demostró que `is-scrolling-down` nunca se añade (0 en JS; verificado) → regla muerta; el header siempre está visible.
6. **Anillo "probablemente rota con el scroll" [P]** (A) → confirmado por B/código: órbita de cámara + `autoRotateSpeed` 2→20 ligados a `--progress`.
7. **Fancy gallery de Careers "probable"** (A) → confirmada (`FancyGallery`, spawn 80 px, lerp .1; captura `k2-trail.jpg`).
8. **Menú móvil "instantáneo [P]"** (A) → coherente con B (`display:none↔block`) y con la igualdad de frames 250/1150 ms; se mantiene como confirmado por captura.
9. **Scroll en móvil**: A lo marcaba [P]; confirmado `syncTouch:false`.
10. **CMS**: B dudaba "Craft o Charcoal"; solo hay evidencia de Charcoal como CMS propio (`llms.txt`) y Twig → **probable** Charcoal; Craft sin evidencia.
11. **Atribución del hero blanco en capturas**: A decía "falta de decodificador H.264", B "video no pintado". No hay evidencia para decidir; queda [NV]. Lo cierto: el video corre en los sondeos.
12. **Duración total del intro "≈5.5 s desde la navegación"** (B): es una estimación (max(1.2 s, load)+3.8 s); las capturas parecen medirse desde el arranque de la timeline → marcado [P].
13. **Set de glifos del preloader**: el original omite la "w" minúscula (`qertyuiop…`); B lo transcribía como alfabeto completo. Anotado.
14. **Clases de Locomotive Scroll v4** (`has-scroll-smooth`, `.c-scrollbar`) siguen en el CSS pero no se aplican; A decía "[P]", ahora confirmado (el `html` capturado solo tiene `lenis`).
15. **Dirección postal** del footer (1211 Jean-Talon Est, Montréal H2R 1W1) no figuraba en A/B; añadida (`inner-pages.json`, `sheet-scroll-a.jpg`).
16. **Contenido del índice `/work`** y de la intro de Careers: añadidos (nombres de proyectos/sector/ciudad y descripción) desde `sheet-transition.jpg` y `careers-top.jpg`.
17. **Bloque B6 "Cursor"**: la estela de Careers no es el cursor del sistema; se ha clasificado en 8.5 como "no hay cursor custom".
18. **Ctrl+G del GridHelper** (B lo afirmaba): solo se verificó que `GridHelper` existe y `data-debug`; la tecla queda [NV].

### 17.3 Lo que queda dudoso
- Causa del hero blanco en capturas masivas; video con luz roja vs. fotogramas negros según el instante del loop (12.52 s).
- Glow del anillo: feedback loop deducido por lectura de código (sin log GL que lo confirme); `launch()` sin disparador; AgX posiblemente sin efecto.
- Shuffle en touch; modal de newsletter (visible solo por CSS); formulario de Careers; modal de perfil del equipo; blog, privacy y dossiers sin captura; `/glyphs`.
- Audio de L.I.S.A. no escuchado; flujo completo de L.I.S.A. no recorrido; FancyTexts/404 por código y 1–2 capturas.
- Fundición de PP Locomotive New (Pangram Pangram vs. a medida).
- `blur(50px)` en CSS sin identificar; tema `secondary` sin página que lo use.

### 17.4 Fallos de captura
`errors.json` vacío (0 errores). `console.json`: 403 del ping de Matomo (tracking bloqueado), avisos `CONTEXT_LOST_WEBGL` (esperados por `loseContext` en cada salida de página) y `VALIDATE_STATUS false` de shaders built-in (contexto reseteado del headless; los sondeos muestran el anillo correcto). Hero blanco en `desktop-hero*.jpg`, `desktop1920-top.jpg` y `mobile-hero.jpg`/`mobile-scroll-01.jpg` por video no pintado en la captura masiva. El banner de cookies se capturó y se ocultó, nunca se aceptó. No existe `sheet-scroll-b.jpg` (solo 10 pasos de scroll). Los tiempos del intro y de los shuffles se midieron en headless con WebGL pesado (frames lentos): los valores nominales del código son la referencia.
