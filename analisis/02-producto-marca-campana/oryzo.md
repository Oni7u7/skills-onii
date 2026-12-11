# Oryzo — Análisis de diseño "del esqueleto a la piel"

> **URL** https://oryzo.ai/ · **Fecha de captura** 2026-12-10 · **Categoría** producto-lanzamiento (secundaria: experiencia-inmersiva) · **Páginas analizadas** 1 (la home; el sitio es de una sola URL, sin páginas interiores) · **Método** Chrome 157 headless con GPU real (Intel HD 620, corre a ~12 fps), desktop 1440×900 (+ 1920 sólo el primer viewport) y móvil Pixel 7 412×915 (viewport útil 412×839). Evidencia en `captures/oryzo/` (evidencia cruda no distribuida; solo capturas en `referencias/capturas/oryzo/`) (JSON, CSS, bundles JS, ~64 capturas base + sondeos propios `probes/*`). Confianza: **[C]** confirmado con evidencia directa · **[P]** probable (inferido) · **[NV]** no verificado. Todas las rutas de evidencia son relativas a `captures/oryzo/` (evidencia cruda no distribuida; solo capturas en `referencias/capturas/oryzo/`).

> Nota de método: este documento fusiona dos borradores (A: estructura/piel, B: movimiento/tecnología) y los contrasta con el CSS propio (`assets/css/0__astro_index.TL6TuoJb.css`, 69 KB), el bundle principal (`assets/js/2__astro_hoisted.CRsATKbF.js`, 1.1 MB) y las capturas. Las cifras de `css-analysis.json` están contaminadas por el CSS del player de Vimeo: se usó el CSS propio. La captura corre a ~12 fps y el motor del sitio limita `dt` a 1/20 s, así que los tiempos **observados** en las capturas son ~2× más lentos que los **nominales** (que salen del código y valen para 60 fps).

---

## 0. Ficha rápida

| Campo | Valor |
|---|---|
| **Qué es** | "ORYZO": lanzamiento de producto **ficticio y satírico** de un posavasos de corcho, presentado con toda la gramática de un lanzamiento de IA (modelo "Oryzo-1", tiers Pro / Pro Max, "open weights", paper, BibTeX). El footer lo revela: es un proyecto creativo de Lusion y "Oryzo doesn't exist". One-page de scrollytelling de ~63 viewports con un único canvas WebGL fijo detrás de todo el DOM. |
| **A quién va dirigido** | Marcas y directores de marketing que contratan agencias (CTA a lusion.co); industria creativa y jurados de premios (Awwwards/FWA); devs y comunidad IA (chistes de nicho: RTX 3090, OOM, RoPE, temperatura T, r/LocalLLaMA); público general por viralidad ("Copy URL"). |
| **Autor / estudio** | **Lusion** (estudio de experiencias WebGL). `<meta name="author" content="Lusion">`, `canvas#canvas[data-engine="three.js r178 - modified by Lusion"]`, repo `lusionltd/ORYZO-1`. **[C]** |
| **Categoría** | **producto-lanzamiento** (secundaria: experiencia-inmersiva) |
| **Firma visual** | Un posavasos de corcho 3D fotorrealista, cálido y táctil (corcho, madera, tapete de corte verde) tratado con la solemnidad de un keynote de Apple, con ornamento de **líneas punteadas crema** estilo ficha técnica / Illustrator y un tapete verde `#4b5c3d` que se vuelve escena (match-cut del preloader). |
| **Stack** | Astro (build estático, 1 script módulo) · motor propio de Lusion en JS vanilla (bucle rAF único, sin GSAP core / Lenis / ScrollTrigger) · **three.js r178 modificado** (WebGL2, 99 shaders propios, post propio: TAA/SMAA, bokeh, bloom, "AppleEfx", blurBox, dither) · **Gaussian splats** (`.sog` + worker + wasm) · formato de malla propio `.buf` · **GSAP SplitText 3.14.2** standalone · **Rive** 2.37.0 · Canvas 2D (preloader, marcos, Bézier) · MSDF propio (Inter) · Vimeo Player 2.30.3 (overlay) · Cloudflare Web Analytics. |
| **Tipografías** | **Halyard Display Variable** (Adobe Fonts, 400/500/600; todo el sitio) · **Literata** variable autoalojada (sólo portada de revista) · **DM Mono 400** (sólo BibTeX) · Inter MSDF (texto en 3D) · Arial por accidente en `<button>`/`<input>` (falta `font: inherit`). |
| **Paleta (HEX)** | `#100904` negro cálido (fondo) · `#ffedd7` crema (texto) · `#dc5000` naranja (acento) · `#382416` café (botones) · `#445231` / `#5d6c49` / `#f6e0c6` verdes y durazno (tarjetas) · `#6c5f51` gris-café · `#4b5c3d` verde del preloader/tapete · `#bbac97` · `#FF8539` handles Bézier (WebGL/canvas) · glow "AI" `#ff9cff #ff9638 #ffff22 #54ffff`. |
| **Firma de movimiento** | **Todo está scrubbeado por scroll** (reversible) sobre escenarios `position:fixed`: texto partido por caracteres que entra con **blur→nitidez** (expoOut), cámara 3D con animaciones horneadas, y un **scroll suave propio** (wheel interceptada, `1−e^(−12·dt)`, ±200 px por evento). Intro: preloader vectorial Canvas 2D → barrido diagonal desenfocado hacia la escena 3D. |
| **Páginas analizadas** | Sólo `/` (home, desktop + móvil). `links.json`/`inner-pages.json` vacíos; `sitemap.xml` sólo lista `/`. |
| **Complejidad de réplica** | **5 / 5.** Motor de escenas propio, 99 shaders, splats con worker/wasm, animaciones 3D horneadas en Blender (formato `.buf` propio), post-proceso multi-pase, Rive, ~15 MB de assets, 1.1 MB de JS. Una versión "inspirada" (DOM + un canvas three.js con 3–4 escenas, scroll scrubbeado y SplitText) es complejidad 3–4; la fidelidad completa requiere un pipeline 3D/DCC dedicado. |

---

## 1. Concepto, dirección de arte y voz

### 1.1 Concepto
- **Parodia de lanzamiento de IA aplicada a un objeto trivial**: todo se presenta con la solemnidad de Apple y la jerga de IA 2025–26, pero el objeto es un posavasos. El humor vive en el copy y en gags interactivos; la dirección de arte se mantiene seria, cálida y premium. **[C]**
- **Objetivo real**: lead-gen y branding de agencia vía pieza viral. No hay compra: la fila "Join Waitlist" de la tabla comparativa está **comentada** en el HTML (único comentario de `raw.html`). **[C]**
- **Remate honesto**: el footer ("We caught your attention with a non-existent product." → CTA a lusion.co) convierte toda la pieza en portafolio.
- Fechas internas: Typekit kit publicado 2026-03-02, `sitemap.xml` lastmod 2026-03-18, BibTeX `year = {2026}`. **[C]**

### 1.2 Referencias estéticas (mezcla deliberada)
| Referencia | Dónde aparece | Evidencia |
|---|---|---|
| Página de producto Apple | h1 gigante "Powered by AI*", tiers ORYZO / Pro / Pro Max, tabla comparativa con filas en píldora, etiqueta "New" naranja | `probes/desk-rest/d-y53800.jpg` |
| Borde luminoso de Apple Intelligence | Glow de borde arcoíris en el clímax de la sección AI | `shots/desktop-scroll-07.jpg` |
| Humane AI Pin | Posavasos en la chamarra proyectando UI cian ("3 cups of coffee today…") | `shots/desktop-scroll-15.jpg` |
| Prompt de Grok/X | Barra "Hey @oryzo, can you put on a bikini?" + botón Send | `shots/desktop-scroll-18.jpg` |
| Model card / arXiv / Hugging Face | "Our SOTA Open Weight model", Abstract, Peer Review, BibTeX | `d-y54200.jpg`, `d-y54601.jpg`, `d-y55100.jpg` (probes/desk-rest/; el borrador citaba y54400/y55000, que no existen; son los más cercanos) |
| Interfaz de Adobe Illustrator | Curvas con anclas cuadradas y handles redondos naranjas; el asterisco de "AI*" se resuelve como "* Adobe Illustrator" | `shots/desktop-intro-02800ms.jpg` |
| Bocetos de ingeniería tipo Da Vinci | Posavasos vitruviano, notas manuscritas naranjas sobre negro | `d-y24400.jpg` (probes/desk-rest/; el borrador citaba y24000, que no existe) |
| Portada de revista serif (Literata) | "RISE", "We Are So Cooked!", "№6", código de barras | `shots/desktop-scroll-22.jpg` |
| Fichas de museo en monoespaciada y cámara térmica | "ANCIENT GREECE. C. 500 BCE" en la pieza `legacy_support`; vista térmica de features | `probes/deep-scroll/sheet3.jpg`, `shots/desktop-scroll-28.jpg` |
| Tipografía grotesca contemporánea suiza | Halyard Display, mayúsculas en jerarquía secundaria, minúsculas en cuerpo | `hero.json → typo` |

### 1.3 Qué lo hace memorable
1. **Match-cut del preloader**: el verde `#4b5c3d` del loader *es* el tapete de corte del hero; el anillo vectorial se convierte en el borde del posavasos 3D (`sheet-intro.jpg`).
2. **El posavasos 3D como protagonista persistente** que atraviesa casi todas las escenas (gira, lo sostiene una mano "de IA", se envuelve en un sobre naranja, se voltea, se calienta, se mide).
3. **Cada sección = un chiste con producción de comercial** ("Now 37.9% More Circular", "Smart flip encryption", "Friction coefficient (est): 0.80", "Damage: The Floor ;)").
4. **Gags interactivos**: mano que reacciona al cursor, botón Send del prompt, input que se graba en el posavasos al voltearlo, lupa arrastrable del grip, slider de temperatura, props del escritorio que el cursor empuja, granos de café que se apartan.
5. **Transiciones diegéticas**: el wordmark ORYZO se construye a partir de las dos "O" que son el círculo del posavasos (features), el tapete cambia a crema con sombras de palmera (sustainability).

### 1.4 Voz y copy
- **Idioma**: sólo inglés (`<html lang="en">`), sin selector. **[C]**
- **Tono**: seco, irónico, jerga corporativa/IA llevada al absurdo; frases de 3–12 palabras en titulares, cuerpos de 15–30 palabras; el Abstract (~80 palabras) es lo más largo.
- **Recursos**: juegos de palabras técnicos ("Runs on the edge / Refuses the cloud"), cifras falsamente precisas (37.9 %, 0.80, 4.9/5, 364 reviews), asteriscos con remate, fecha imposible "DATE: 02/29/2026" (2026 no es bisiesto **[P]**: chiste coherente con "producto inexistente").
- **Titulares reales (citas ≤15 palabras)**: "Made for mugs. Built for tables." · "isn't just a coaster." · "Powered by AI*" · "AI fills in the gaps. We said high five. It heard six." · "So portable, it's wearable" · "Thermodynamic stability" · "Smart flip encryption" · "Grip-locked Antislip technology" · "sustainability" · "Always On" · "Choose you own" (sic) · "Our SOTA Open Weight model".
- **CTAs reales**: "PLAY", "Send", "Encode/Decode Message", "ORYZO / Pro / Pro Max", "Paper", "Model (.OBJ)", "Code coming soon", "lusion.co", "Copy URL", "Your Email" + flecha, "Scroll to continue".
- **Erratas literales** (no "corregirlas" si se cita): "Choose you own", "Designed to be stardout", "General Enquires", archivo `astronut.webp`; y en el CSS, `var(--sup2)` (por `--sub2`) y `var(--body-font)` (nunca definida) — ambas declaraciones se invalidan en silencio y heredan. **[C]**

---

## 2. Arquitectura de información y navegación

### 2.1 Tipo de sitio
- **One-page de scrollytelling**: un `<canvas id="canvas">` WebGL `position:fixed` a pantalla completa detrás de `#ui` (todo el DOM). Altura del documento **56 691 px a 1440×900 (~63 vh)** y **51 557 px a 412×839 (~61 vh)**. **[C]** (`hero.json → doc`, `scroll.json`, sondeo móvil).
- **Scroll "virtual sobre documento real"**: el documento tiene altura real y la posición vive en `window.scrollY`, pero el motor propio anula la rueda nativa y escribe `scrollTo` cada frame (ver 8.2). **Corrección a A**: no es "scroll nativo"; tampoco hay Lenis/Locomotive/ScrollTrigger. **[C]** (bundle: `ScrollPane`, `wheelEaseCoeff=12`, `addEventListener("wheel", …preventDefault, {passive:false})`).
- **Escenarios fijos**: cada sección es un "runway" alto (en múltiplos de `--vh`) cuyo `.section__inner` va `position:fixed` y el JS lo muestra/oculta con `visibility`. Sólo `#sustainability-hero-inner` y `#social-content .section__inner` usan `position:sticky` (CSS verificado). **[C]**
- **Sin páginas interiores** ni transición de página (`links.json`, `inner-pages.json` vacíos; `motion.json → transition: null`; `sitemap.xml` sólo `/`). Existe `routeManager` (pushState) pero sólo se usa para el fade de `#home.page`.

### 2.2 Mapa de la home (orden DOM, alturas de `outline-full.txt`)
| # | id | Rol narrativo | y inicio→fin (1440) | Alto desktop | Runway CSS | Alto móvil (412) |
|---|---|---|---|---|---|---|
| 0 | `#preloader` | Loader (overlay fijo, z 100) | — | — | — | — |
| 1 | `#hero` | Gancho: marca + promesa | 0→900 | 900 | 100vh | 0→839 |
| 2 | `#ai` | "isn't just a coaster" → "Powered by AI*" | 900→8 100 | 7 200 | 800vh | 839→7 551 |
| 3 | `#wearable` | "So portable, it's wearable" + galería + revista | 8 100→20 025 | 11 925 | 1325vh | 7 551→18 668 |
| 4 | `#features` | 3 features (lift, temperatura, circularidad) + wordmark | 20 025→29 475 | 9 450 | 1050vh | 18 668→27 477 |
| 5 | `#encryption` | "Smart flip encryption" | 29 475→33 075 | 3 600 | 400vh | 27 477→30 833 |
| 6 | `#grip` | "Grip-locked Antislip technology" | 33 075→36 675 | 3 600 | 400vh | 30 833→34 189 |
| 7 | `#sustainability` | Corteza → "sustainability" → 3 tarjetas | 36 675→41 766 | 5 091 | 500vh sticky + grid | 34 189→40 081 |
| 8 | `#testimonies` | Titular + tabla de 5 reviews | 41 766→44 058 | 2 292 | 100vh + tabla | 40 081→42 404 |
| 9 | `#social-content` | Galería horizontal de 9 "anuncios" | 44 058→51 683 | 7 625 | sticky | 42 404→46 634 |
| 10 | `#product` | "Choose you own ORYZO" + detalle + comparativa | 51 683→54 601 | 2 918 | 100vh + flujo | 46 634→48 676 |
| 11 | `#open-weight` | Parodia de paper / model card | 54 601→55 710 | 1 109 | auto | 48 676→49 899 |
| 12 | `#footer` | Revelación + CTA agencia + contacto | 55 710→56 691 | 981 | auto | 49 899→51 557 |

Fuentes: `outline-full.txt` (líneas 7–1330, verificadas), `mobile.json → outline`, CSS (`#ai{height:calc(var(--vh) * 800)}`…). Los `y` de elementos fixed en `outline-full.txt` aparecen desplazados (~22 400) porque el outline se tomó tras scrollear: no son posiciones de diseño.

### 2.3 Navegación
- **Desktop**: `nav#site-header-nav.desktop-only` con 4 anclas: `Intro → #hero`, `Features → #features`, `Product → #testimonies` (ojo: "Product" apunta a los testimonios, no a `#product`; `data-id="testimonies"`), `Contact → #contact` (`data-id="footer"`). **[C]** (`raw.html`). El item activo se calcula por sección y lleva una línea punteada (`#site-header-line.o-dashline`) que viaja entre items.
- **Móvil**: píldora "MENU" (un `<div>`) → cajón lateral derecho con las mismas 4 anclas + "GENERAL ENQUIRES: hello@lusion.co".
- **Persistente**: pestaña/pulgar de scroll en el borde derecho (`#scroll-indicator__bar`, 60×200) y cue "Scroll to continue" abajo.
- **Footer**: contactos (business@ / hello@), redes (X, Instagram, LinkedIn), legales en PDF (`/terms_and_conditions.pdf`, `/privacy_policy.pdf`), newsletter, "Copy URL", lusion.co.
- **Salidas externas**: 13 `target="_blank"` (lusion.co ×2, GitHub `paper.pdf` / `checkpoints` / repo, redes, mails). **[C]** (`raw.html`).
- **Capa modal única**: `#video-overlay` (Vimeo 16:9) abierta desde la miniatura "PLAY" del hero.
- **No hay**: banner de cookies (0 coincidencias de "cookie" en `raw.html`; sólo Cloudflare Web Analytics sin cookies), toggle de sonido, selector de idioma, cursor custom global, marquee, formulario de contacto (sólo mailto), carrito/waitlist activos.

### 2.4 Arco narrativo
Gancho (hero) → afirmación absurda (AI) → beneficios disfrazados de features (wearable, lift, temperatura, circularidad, encriptación, grip, sustentabilidad) → prueba social (reviews + anuncios) → elección de producto (tiers + tabla) → "credibilidad científica" (open weights) → revelación y CTA real (footer).

---

## 3. Recorrido de la home, sección por sección

> Medidas a 1440×900 salvo indicación; márgenes laterales 45 px, padY 24 px (ver §4). El detalle de cada animación se desarrolla en §8; aquí se resume. Capturas: `shots/` (base), `probes/desk-rest/d-yNNNNN.jpg` (desktop y=NNNNN), `probes/deep-scroll/sheet1–4.jpg`, `probes/mob-rest/m-yNNNNN.jpg` (móvil).

### 3.1 Preloader / intro (0 → ~11.5 s observados; ≈3–4 s nominales con red rápida a 60 fps)
- **Captura**: `sheet-intro.jpg`, `shots/desktop-intro-00400ms … 11500ms.jpg`, `mobile-intro-*`.
- **Propósito**: cubrir la carga (15 MB, `load` 6.6 s) con una pieza de marca que además es transición diegética.
- **Contenido**: fondo verde plano `#4b5c3d` (`#preloader{background-color:#4b5c3d}`, `position:fixed`, `z-index:100` **[C]**) con retícula de construcción punteada tenue; al centro el **contorno del posavasos visto desde arriba** dibujado como trazado de Illustrator: dos circunferencias punteadas crema, anclas cuadradas y **handles Bézier naranja `#FF8539`**, y un relleno crema translúcido que barre como **pastel de progreso** desde las 12 h en sentido horario. **Sin texto ni porcentaje.**
- **Layout**: centrado absoluto; radio exterior `R = 0.21·vh` (=189 px a 900; ×0.72 en móvil), interior ≈ 0.46R que crece a 0.869R. Canvas 2D `#preloader-canvas`.
- **Color**: verde `#4b5c3d`, crema `#ffedd7`, naranja `#FF8539`; relleno con gradiente radial alfa .18→0 (se apaga hacia afuera).
- **Medios**: Canvas 2D; luego el render WebGL aparece desde abajo-izquierda.
- **Interacción y animación**: ver §8.1. Progreso observado (sector): ≈40 % a 1.0 s → ≈80 % a 1.8 s → ≈90 % a 2.8–4.2 s → corona completa a 6.0 s, cuando aparece la escena **muy desenfocada** con barrido diagonal; 8.5 s escena revelada (tilt-shift: nítida arriba-derecha, borrosa abajo-izquierda) con handles superpuestos al borde del posavasos; 11.5 s entra el DOM del hero (wordmark a media opacidad, copy desenfocado, card, nav cayendo, pestaña derecha). **Corrección a B**: B decía "≈50 % a 1.0 s"; en `sheet-intro.jpg` es ≈40 %.

### 3.2 Hero `#hero` (0 → 900)
- **Captura**: `shots/desktop-hero.jpg` (sin banner de cookies; `desktop-hero-clean` no existe), `shots/desktop1920-top.jpg`, `shots/desktop-cursor-probe.jpg`, `sheet-hover.jpg`.
- **Propósito**: presentar marca, promesa y firma de autor en un solo golpe.
- **Fondo/medio**: render WebGL **cenital 2.5D** de un escritorio: madera, **tapete de corte verde con regla numerada (0–250)**, posavasos de corcho al centro (3D real), lápiz, portaminas, cúter naranja, clips (sprites color+alfa con sombras 2D), profundidad de campo suave, viñeta cálida y gobo de luz que se mece.
- **Contenido y layout** (coordenadas a 1440):
  - Punto crema 0.6em (≈11 px) arriba-izquierda (45, 24) (`#hero-top:before`) que parpadea (`hero-card-dot-blink`, opacidad 1→.2→1).
  - Tagline **"MADE FOR MUGS. BUILT FOR TABLES."** sub1 18 px, alineado a la derecha del ancho del logo (x 369–659).
  - **Wordmark ORYZO** 632×136 en (36, 66): es el mismo `a#site-header-logo` escalado (en el header mide 94×21); `#hero-logo-ref` sólo reserva el hueco. **[C]**
  - **Copy** body1 28.5/36 px, 3 líneas, en columna 11–15 (x 927, ancho 461), centrado vertical.
  - **Tarjeta** abajo-izquierda (45, 566, 267×310): h4 24 px mayúsculas "DESIGNED BY LUSION, THE AWARD-WINNING DESIGN STUDIO." + línea punteada + body2 18 px alineado a la derecha ("The world's most unnecessarily sophisticated cork coaster."). Superficie **esmerilada dibujada en WebGL** (no hay `backdrop-filter` en el CSS): `blurBox` con `outline=1` y tinte **`#FFEDD6`** (verificado en el bundle; **corrección a A**, que suponía `#687952` para el hero: ese verde se usa en las tarjetas de features/encryption).
  - **Miniatura de video** abajo-derecha (1247, 790, 153×86, 16:9, radio 12 px) con halo naranja y etiqueta "PLAY" 9.6 px (hereda Halyard porque `--body-font` no existe).
  - **"SCROLL TO CONTINUE"** (sub2 12 px) con icono circular punteado + flecha, alineado a la columna del copy (x≈927, y 869).
  - Nav arriba-derecha y pestaña "• ORYZO-1 MODEL" en el borde derecho.
- **Tipografía**: toda la escala en un viewport (wordmark SVG, sub1, body1, h4, body2, sub2).
- **Color**: crema `#ffedd7` sobre tapete verde/madera; resplandor verde `#546743` difuminado tras el copy para legibilidad; tinte `#ef009d` al 1.5 % en el post.
- **Interacción y animación**: el cursor **empuja los props** (lápices, cúter, borrador, clips: física 2D, sólo desktop); el wordmark gigante se **acopla** al header entre scrollY 225 y 450 px; hover del video: halo al 100 % y miniatura `scale(1.2)` en .3 s; al salir, el plato hace zoom-out 1→0.95 con blur (§8.2, §8.4).

### 3.3 AI — "isn't just a coaster." (`#ai`, primeros ~2 viewports)
- **Capturas**: `shots/desktop-scroll-01…04.jpg` (`sheet-scroll-a.jpg`).
- **Fondo**: marrón casi negro (≈ `#1a1512`) con resplandor radial cobre en la esquina inferior izquierda (≈ `#67391f`).
- **Layout** (`#ai-pre`): fila flex `space-between` entre x 130 y 1310, centrada: izquierda h2 51 px mayúsculas "ISN'T JUST / A COASTER."; centro posavasos 3D ≈ 500 px; derecha body1 28.5 px, 4 líneas, ancho 249 ("Oryzo isn't just a coaster. It's the result of unprecedented AI* breakthroughs.").
- **Animación**: el texto se "enciende" de gris a crema con el scroll (opacidad por carácter); el h2 se mueve +N em y el body1 −N em (`capScroll`: `translate3d(0,−0.956em)` vs `+0.956em`); el posavasos rota en 3D y se acerca (`desktop-scroll-02/03`), el último frame es una vista cenital oscura donde entra "Po" desenfocado (`desktop-scroll-04`).

### 3.4 AI — "Powered by AI*" (`#ai`, resto)
- **Capturas**: `shots/desktop-scroll-05…09.jpg`, `probes/ai-section/*` (storyboard `sheet-ai.jpg`).
- **Contenido**:
  - **h1 "Powered by AI*"** 123 px, line-height .9 (110.7), tracking −0.018em (−2.21 px), peso 500, sentence case, centrado arriba (top = padY + 8vh ≈ 96 px); el asterisco es `sup` a .4em (49.2 px) y hace "pop".
  - Tagline naranja **"ORYZO-1"** (h4 24 px, `#dc5000`) alineada al borde derecho del titular.
  - **Mano 3D** de piel oscura a contraluz sosteniendo el posavasos; por los dedos apilados parece tener **6 dedos** (chiste "It heard six") **[P]**.
  - Abajo-izq (x 369, top 80 %): icono de mano 24×30 + línea punteada + "TRY TO HOVER HAND" (sub2, opacidad .5; sólo desktop).
  - Abajo-der (x 815, top 80 %, ancho 257, alineado a la derecha): sub1 18 px "AI FILLS IN THE GAPS. / WE SAID HIGH FIVE. / IT HEARD SIX."
  - Nota al pie abajo-derecha: línea punteada corta + "* ADOBE ILLUSTRATOR" (sub2, opacidad .5).
- **Color**: en el clímax aparece el **glow de borde** tipo Apple Intelligence (muestreado: violeta `#5c509c`, magenta `#a121a2`, rosa `#ff2d78`; constantes del bundle `#ff9cff #ff9638 #ffff22 #54ffff`) que gira a −5 rad/s y emite una onda desde el pulgar de la barra de scroll (§8.7).
- **Animación**: título por caracteres con blur (§8.3); mano scrubbeada (`hand_animation.buf`), dedos que responden a la altura del cursor; glow entre r 5.5 y 8; salida de textos y aparición del marco de wearable (r≈8.4).

### 3.5 Wearable — "So portable," + envoltura (`#wearable`, inicio)
- **Capturas**: `shots/desktop-scroll-10…13.jpg`.
- **Contenido**: a la izquierda (x 45) **"SO PORTABLE,"** h4 24 px color `#bbac97`; al centro el posavasos dentro de un **visor de cámara** (rectángulo punteado con esquinas desfasadas, círculo punteado con 4 marcas, punto crema arriba-derecha; `canvas#wearable-main-canvas` 570×734). Luego el posavasos aparece en un **sobre naranja estilo condón con logo ORYZO** (mallas `condom_front/back.buf`, animado por textura de huesos) y detrás el texto gigante luminoso **"it's wearable"** (MSDF 3D con profundidad, ~190 px de alto, bloom; pasa detrás del marco y de la card).
- **Animación**: el sobre se abre/rasga en 3D; la frase se reduce a la línea 2 del título (36 px) bajo "SO PORTABLE," (r 3.25→4.75).

### 3.6 Wearable — galería de 8 slides
- **Capturas**: `shots/desktop-scroll-14…21.jpg`.
- **Layout**: marco central **556×720** (80vh, relación 85:110) con borde punteado 1 px y punto crema; a cada lado, tiras de miniaturas 195×252 (35 % del marco), gap 16 px, **opacidad .5**, recortadas por `.wearable-gallery-thumbs-wrapper` (carrusel de película). Título fijo a la izquierda ("SO PORTABLE," / "it's wearable").
- **Slides** (`data-id`): `intro` (chamarra con UI cian "You only had 3 cups of coffee today…" + botón "Refill"), `yoga` (video mp4 + banner WARNING), `shoulder` (gorra ORYZO), `bikini` (prompt + botón SEND), `glasses`, `bite` (video), `pocket` (suéter rojo), `outro` (portada de revista).
- **Componentes**: banner WARNING (fondo `#0c0a0aeb`, caja de borde punteado `rgba(255,237,215,.4)`, h5 "WARNING" 18.3 px/600 + mensaje en mayúsculas); barra de prompt (mismo fondo, texto 15.7 px mayúsculas con "@oryzo" naranja) + botón `.btn.is-orange` con halo pulsante.
- **Animación**: track horizontal ligado al scroll con **cuasi-snap** (10 % de pausa en cada extremo, sin scroll-snap CSS); interior de cada slide `rotate(−10°→0)` y `scale(1.2→1)`; al pulsar Send entra la versión "bikini puesto" (§8.4).

### 3.7 Wearable — portada de revista (slide `outro`)
- **Capturas**: `shots/desktop-scroll-21…24.jpg`.
- **Contenido**: sobre la foto 3D de un vaso de café en el escritorio: cabecera serif **"RISE"** (imagen `rise.webp`), "ISSUE NO. 00124", recuadro "25 / AI SLOP IDEAS FOR THIS WINTER", "We Are So / Cooked!" (Literata 27.7 / 48.2 px), bajada "ORYZO IS TAKING EVERYONE'S JOBS…", círculo "№6" (Literata 200, 36.6 px), esquina "ORYZO-1 / An open-weight model…" y código de barras. Dimensionado con `--px = ancho del marco / 850`.
- **Animación**: elementos de portada entran escalonados; el "25" es un **odómetro** (columna de dígitos 2/5/6/7/8; en `desktop-scroll-22→23` pasa de 25 a 27); código de barras `scaleY`; salida con backIn y la revista se "abre" a la escena 3D del escritorio (`desktop-scroll-24`).

### 3.8 Features — panel lateral + 3 features (`#features`)
- **Capturas**: `shots/desktop-scroll-25…28.jpg`, `probes/desk-rest/d-y23200.jpg`, `d-y24400.jpg`, `probes/deep-scroll/sheet1.jpg`.
- **Layout**: **panel izquierdo de 455 px** (5 columnas + margen) esmerilado en WebGL (tinte `#687952`); dentro, columna de 324 px: badge circular 60 px con icono de línea (flecha arriba / termómetro / círculo con mira) a y=105; tagline sub1 18 px mayúsculas a y=201 ("RISE ABOVE MEDIOCRITY", "HANDLES EXTREMES WITH EASE", "PERFECTLY ROUND, SERIOUSLY"); descripción body2 18/24 (3–4 líneas); abajo línea punteada (y≈723) y **h3 33.75 px mayúsculas alineado a la derecha** ("ELEVATE YOUR COFFEE EXPERIENCE", "THERMODYNAMIC STABILITY", "NOW 37.9% MORE CIRCULAR"); punto crema 5 px en la esquina inferior izquierda. Abajo-derecha **nota + ecuación** (body3 13.5 px + SVG serif): "Constant lift via geometry Δh ≈ t", "THERMAL DIFFUSION MODEL (TDM) / A visualization, not a warranty" + softmax p_i(T), "Circularity (circle = 1.0) / RoPE…" + C = 4πA/P².
- **Escena derecha (3D)**: *Elevate*: escritorio con pegboard, teclado verde, vaso de café sobre el posavasos, luz de ventana con sombras de follaje. *Temperature*: la misma escena en **visión térmica** (morado→amarillo; `thermal_gradient.webp`) + **slider vertical** a la derecha (barra 9×450 px con degradado `#fdfeed → #ffbf02 17% → #e9500e 32% → #cd197d → #8c019c → #250187 → #030310`, marcas punteadas 1 px cada 8 px, etiquetas sub2 "CREATIVE T = 10 / BALANCED T = 1 / DETERMINISTIC T = 0.1"). *Curve*: fondo oscuro con **bocetos naranjas** (posavasos vitruviano, notas manuscritas) y un círculo "imperfecto" con handles Bézier que se corrige a círculo.
- **Animación**: crossfade entre features, cámara 3D (`CAMERA_ANIM.buf`), barrido diagonal a vista térmica (borde .2), slider que se llena, Bézier que se corrige (§8.7).

### 3.9 Features — círculo → wordmark ORYZO (`#features`, final)
- **Capturas**: `probes/deep-scroll/sheet1.jpg` (y24800–y28000), `d-y25600.jpg`, `d-y26800.jpg`, `d-y28000.jpg`.
- **Contenido**: el círculo con handles se multiplica en las dos "O" de un **ORYZO fantasma al 94vw** (`#features-circular-logo`, relación 809/174, letras ≈ `#392f26`–`#4d3e36`) con handles Bézier naranjas en ambas O; el logo se reduce a un ORYZO pequeño y se corta a una toma cenital del posavasos con "ORYZO" grabado sobre el tapete verde (`d-y28800`).
- **Animación**: backInOut en la expansión del logo; Canvas 2D `features-curve-canvas` con `lineDashOffset` animado.

### 3.10 Encryption `#encryption` (400vh)
- **Capturas**: `d-y29900.jpg`, `d-y31000.jpg`, `d-y32200.jpg`, `probes/deep-scroll/sheet1.jpg`, `probes/features-interactions/sheet-enc.jpg`.
- **Contenido** (centrado, top 96 px): sub1 "SECURE COMMUNICATIONS SIMPLIFIED" · h2 51 px "SMART FLIP / ENCRYPTION" · body2 "Write a message. Flip. Instantly secure - until someone flips it back. Genius." · **campo de texto** 191×37 con borde punteado de 4 líneas (patrón 3 px/6 px), valor inicial "ORYZO" (`maxlength` 10), centrado, sin mayúsculas forzadas · **botón píldora** "DECODE MESSAGE" (162×41, estado activo inicial oscuro).
- **Escena**: escritorio en plano medio (pegboard, teclado, lápices, clips, posavasos vacío sobre el tapete, luz verde rebotada `#69987c`); el mensaje se graba en el posavasos con MSDF.
- **Interacción**: click en el botón (o focus del input) → **el posavasos da una voltereta 3D** (`COASTER_FLIP_ANIM.buf`) y muestra el texto grabado; la etiqueta rueda Encode↔Decode (`translateY(-2.5em)`, .18 s). Final: macro gris del canto del corcho (`d-y32200`).

### 3.11 Grip `#grip` (400vh)
- **Capturas**: `d-y33500.jpg`, `d-y34700.jpg`, `probes/features-interactions/sheet-grip-social.jpg`.
- **Contenido**: sub1 "PRECISION GRIP, ZERO DRAMA" · h2 "GRIP-LOCKED ANTISLIP / TECHNOLOGY" · body2 3 líneas ("Micro-textured cork so grippy your drink files a restraining order…").
- **Escena**: macro en **blanco y negro** del canto del posavasos sobre la cuadrícula del tapete.
- **Lupa** (`#grip-zoom-box`, 315×158 px = 35vh, 2:1): barra superior crema con texto negro sub2 "FRICTION COEFFICIENT (EST):" … "0.80"; imagen microscópica (`textures/table/microscopic.webp`, con un tardígrado `water_bear.buf`); cursor `grab`. Debajo, arco punteado con máscara de desvanecido + 2 puntos (instrucción de arrastre) y mano 27×34 al 50 %.
- **Animación**: arco con `grip-instruction-wheel-dash` (`stroke-dashoffset` 2→0, 1 s linear infinito); lupa arrastrable ±200 px con resorte de retorno y coeficiente variable (0.80→0.67).

### 3.12 Sustainability — corteza y titular (`#sustainability`, sticky 500vh)
- **Capturas**: `d-y35900.jpg`, `d-y36700.jpg`, `d-y37800.jpg`, `d-y39000.jpg`, `d-y40300.jpg`; móvil `m-y36000…m-y39800`.
- **Contenido**: sub2 "100% PLANT-BASED" centrado arriba · h4 "VEGAN-FRIENDLY" a la izquierda · palabra **"sustainability"** en minúsculas, peso 600, a todo el ancho (≈1350 px) — es **geometría 3D** (`sustainability_text.buf` + `_outline.buf`); el `h2#sustainability-title-main` del DOM (15vw, tracking +.018em) está `visibility:hidden` y por tanto tampoco lo leen los lectores de pantalla · body2 centrado "Pure cork sourced sustainably. Completely vegan - no cows were harmed…".
- **Color**: primero sobre oscuro con la palabra **encendida como letrero** (crema con bloom); luego la página pasa a **crema `#ffedd7`** con **sombras de palmera** (gobos `gobo_b/c.avif`) y la palabra en negro `#100904`; header y footer cambian a `.is-light` (texto `#100904`) al pasar r>3.3 (`className` `link-header` → `link-header is-light`, sondeo `timing-footer`).
- **Animación**: la corteza (`BARK.buf` + `bark.webp`) **se parte en dos** (macro), oscuro → "apagado/encendido" → claro.

### 3.13 Sustainability — tarjetas (`#sustainability-items`)
- **Captura**: `d-y40900.jpg`; móvil `m-y40081…m-y41700`.
- **Layout**: grid CSS de 16 columnas (67.5 px + 18 px de gutter a 1350 px); **3 tarjetas de 495 px de alto** (= 6 columnas): (1) 4 columnas (324 px) verde `#445231`, texto crema, h3 "AVERAGE AGE OF FIRST HARVEST" + body2 + número gigante **"25"** 409.5 px color `#5d6c49` recortado por abajo; (2) y (3) 6 columnas (495 px) fondo `#f6e0c6`, texto verde `#445231`, h4 "HARVESTING INTERVAL" / "POWER DRAW WHILE IN USE", body2 abajo y una **animación Rive** al centro (tronco de alcornoque sobre círculo verde; píldoras marrón "ДЯКУЮ, GRACIAS, THANK YOU, MERCI, GRAZIE, 多謝" en órbitas punteadas). Padding interno 22.5 px; márgenes ±48 px (padY×2).
- **Animación**: Rive en loop (artboards `harvesting` y `text`); textos que se encienden por caracteres con stagger .6 (efecto "tecleo").

### 3.14 Testimonies — titular (`#testimonies-hero`, 100vh)
- **Captura**: `d-y41766.jpg`, `probes/deep-scroll/sheet3.jpg`.
- **Layout**: h2 51 px en 3 líneas "PEOPLE ALL AROUND THE WORLD LOVE ORYZO" arriba-izquierda (y 95, ancho 495 = 6 col); body1 28.5 px "Do not take our word for it…" en columna 12–15 (x 986, ancho 324), centrado vertical; posavasos 3D cenital al centro (≈390 px) en el canvas fijo. Fondo oscuro con resplandor marrón arriba-centro (`#653920`).

### 3.15 Testimonies — tabla de reviews (`#testimonies-table`)
- **Capturas**: `d-y42550.jpg`, `d-y43300.jpg`.
- **Cabecera** (36 px = 3em, sub2 12 px): "RATING & REVIEWS" · centro "CUSTOM REVIEWS [ 364 ]" + 5 estrellas + "[ 4.9/5 ]" · derecha "ORYZO IN USE"; línea punteada a todo el ancho.
- **Filas** (5, ~270 px c/u, separadas por línea punteada): izquierda columna de 324 px con estrellas (96×15) + "[ 5/5 ]", **cita** quote 22.5/27 px peso 500 con palabras resaltadas en naranja `#dc5000` ("best coaster", "one place!", "We are so cooked", "attention", "gravity"), autor abajo (sub2, 2 líneas: nombre + descripción absurda: "NASA astronaut wannabe", "Old-school Pirate", "AI influencer, Ex-Web3 influencer", "Minimalist", "Flat Earth believer"); derecha imagen 4:3 de 324×243 (astronauta en la Luna, pirata estilo manga, miniatura de YouTuber, mujer con posavasos como lentes, conferencia "flat earth"). Placeholder de imagen `#ff00001a`.
- **Animación**: cada fila se ilumina al cruzar el centro del viewport (opacidad .2→1, imagen `scale(.8→1)` con origen `100% 0`) y se atenúa al pasar (efecto teleprompter); el posavasos 3D flota sobre el centro y rota.

### 3.16 Social content — galería horizontal (`#social-content`, sticky, 7 625 px)
- **Capturas**: `d-y44100.jpg … d-y51200.jpg`, `probes/deep-scroll/sheet3.jpg`, `probes/features-interactions/sheet-grip-social.jpg`.
- **Layout**: contenedor sticky 100vh `overflow:hidden`; tira horizontal a `top:10%` y 80 % de alto (720 px), gap 16 px, ancho total ≈8 165 px; arriba y abajo quedan **bandas oscuras de 10 %** (arriba con el glow cobrizo del canvas, abajo el cue "Scroll to continue"). 9 piezas, unidad `--px = 80vh/1080`: `edge` 1500 (1000×720), `sticker_1` 700 (467), `always_on` 1720 (1147), `color` 700, `3090` 2050 (1367), `perfect` 700, `drop_test` 1935 (1290), `sticker_2` 700, `legacy_support` 2050.
- **Anatomía** (estilo anuncio de redes): foto a sangre (sin radio) + **titular gigante crema** peso 600 (64 px "Runs on the edge / Refuses the cloud"; **227 px "Always On"**; 147 px "Runs on RTX 3090", "Drop-Tested", "Legacy Support") + nota en mayúsculas 17 px ("ON-DEVICE.", "24/7 UPTIME. NO POWER REQUIRED.", "NO MORE OOM ON ANY CONSUMER GPUS", "TEST CONDITIONS: HARD SURFACE · DATE: 02/29/2026 · DAMAGE: THE FLOOR ;)") + **recorte PNG en primer plano** (`*_cover.webp`) que tapa parte del titular (la taza azul sobre la "O" de "Always On") para dar profundidad. Las verticales (700/1080) son respiros sin titular: `sticker_1/2` (posavasos con stickers psicodélicos), `color` (pila de posavasos arena/naranja/oliva/azul/gris) y `perfect` (sólo "PERFECT BY DESIGN"). `legacy_support` muestra vasijas antiguas sobre posavasos con fichas de museo ("ANCIENT GREECE. C. 500 BCE", "ROMAN EMPIRE. 1ST CENTURY CE", "ANCIENT EGYPT. C. 1350 BCE", "ANCIENT CHINA. C. 1100 BCE").
- **Animación**: scroll vertical → desplazamiento horizontal 1:1 (`translateX(−clamp((r−1)·vh, 0, ancho móvil))`); cada pieza se revela con clip `width 0→100 %` (expoInOut 0.67 s, `.social-content-item-clipper{will-change:width}`) y su imagen interna hace parallax (−133 px→0 = 200/1080 × alto).

### 3.17 Product — "Choose you own ORYZO" (`#product-hero`, 100vh)
- **Capturas**: `d-y51683.jpg`, `d-y52800.jpg`, `probes/features-interactions/sheet-product.jpg`.
- **Layout**: bloque centrado: h4 24 px "CHOOSE YOU OWN" + **wordmark SVG ORYZO de 50vw** (720×155) + 3 botones segmentados (gap 8 px, margin-top 2em): "ORYZO" (119×53), "ORYZO PRO" (148×53), "ORYZO PRO MAX" (177×53); el activo lleva borde naranja 2 px + halo interior. Detrás, posavasos 3D gigante que luego se vuelve pila (1, 2 o 3 capas) sobre **bocetos naranjas** (`sketches_a/b.png`) en negro `#080705` con bloom 6.
- **Animación**: opciones con `scale(.5→1)` backOut, stagger .3; la pila cambia con quartInOut; los bocetos se alejan del cursor y se agrandan 5 % cerca.

### 3.18 Product — detalle del tier (`#product-details`)
- **Captura**: `d-y52800.jpg`.
- **Layout** (margin-top 50vh, margin-bottom 75vh, flex `space-between`): izquierda 25 % (338 px) h4 "ORYZO" + body2 al 60 % de opacidad ("The original. Refined until it feels inevitable…"); centro posavasos 3D; derecha 25 % lista de 3 atributos con viñeta de **doble círculo punteado** 18 px y body2 line-height 2.5 ("Single layer lift", "Natural cork insulation", "Stable grip on everyday surfaces"; Pro/Pro Max → "Double/Triple stack lift", "Designed to be stardout", "Deployable on RTX 3090, on device").
- **Animación**: títulos, descripción y atributos se re-revelan por caracteres al cambiar de tier (stagger .4 × ratio activo); íconos `scale(.01→1)` backOut.

### 3.19 Product — tabla comparativa (`#product-compare`)
- **Capturas**: `d-y53800.jpg`, `d-y54200.jpg`; oculta en móvil.
- **Layout**: `<table>` de 1179 px (14 columnas) centrada, 3 columnas de 393 px, texto centrado. Encabezado: h5 15 px naranja "New" + h4 24 px en **sentence case** ("ORYZO Pro"). Fila de descripción body3 13.5 px crema al 50 %. Filas de specs de 68 px: etiqueta sub2 crema 50 % ("STACK:", "LIFT:", "MATERIAL:", "CONNECTIVITY:", "PAIRING:", "UPDATES:", "BEST FOR:") + valor sub2 crema ("NONE", "NOT REQUIRED", "NEVER"). **Filas impares con píldora** `#ffedd605` y radio 54 px (las dos primeras sin fondo). Padding inferior 72 px; fondo ≈ `#070604`. La fila "Join Waitlist" está comentada.

### 3.20 Open weight `#open-weight`
- **Capturas**: `d-y54601.jpg`, `d-y55100.jpg` (`probes/deep-scroll/sheet4.jpg`).
- **Layout**: columna centrada de **531 px** (6 col + 2 gutters), padding-top 120 px: h5 "OUR SOTA OPEN WEIGHT MODEL" (crema 50 %) · título SVG **"ORYZO-1"** (100 px de alto, ≈587 px) · 3 botones `.btn.is-dark` con icono (documento / cilindro / Octocat): "PAPER", "MODEL (.OBJ)", "CODE COMING SOON" (gap 6 px) · artículos: h5 15 px peso 600 crema 50 % ("Abstract", "Acknowledgements", "Peer Review", "BibTeX") con 3em arriba + body2 18 px; énfasis en naranja ("Oryzo-1", "Trust me bro"); atribución a .75em · bloque **BibTeX** en DM Mono 13.5 px sobre `#ffedd61c` (crema 11 %), padding 1.5em, `pre-wrap`.
- Sección más "documental": cero 3D, sólo tipografía sobre el canvas negro.

### 3.21 Footer `#footer` (55 710 → 56 691)
- **Captura**: `d-y55791.jpg`, `probes/timing-footer/footer-push-*`.
- **Fondo**: negro `#070604` con **1 024 granos de café 3D** (576 en móvil) en flujo diagonal en espiral (`COFFEE_BEAN.buf`, instanciados con `DataTexture`), bokeh y bloom 0.
- **Fila superior** (desde la columna 6, ancho 941 px, padding-top 204 px = h2×4): logo **"L" de Lusion construido con 2 rectángulos CSS** (bloque = columna/3 = 22.5 px → 67.5×90 px) + h2 de 2 párrafos a 40.8 px mayúsculas ("WE CAUGHT YOUR ATTENTION WITH A NON-EXISTENT PRODUCT." / alineado a la derecha "IF WE CAN SELL A COASTER, IMAGINE WHAT WE CAN DO FOR YOUR BRAND.") · botón `.btn.is-dark` "LUSION.CO" 153×46 en columnas 15–16.
- **Fila inferior (grid 16 col)**: col 1–3 caja con borde punteado `rgba(255,237,215,.2)` y padding 18 px: "BUILT BY LUSION WITH LOVE ♥" (naranja) + "SHARE WITH FRIENDS / IF YOU LIKE IT" + botón píldora punteado "COPY URL" · col 5–9: "SUBSCRIBE TO LUSION'S NEWSLETTER:" + input "YOUR EMAIL" con subrayado punteado y flecha → · col 5–8: "NEW BUSINESS: business@lusion.co", "GENERAL ENQUIRES: hello@lusion.co" (captions al 60 %) · col 9–10: X / INSTAGRAM / LINKEDIN · abajo-izquierda: TERMS & CONDITIONS · PRIVACY POLICY · col 12–16 (derecha, 60 %): descargo "This entire site is a fictional creative project by Lusion…".
- **Animación**: el cursor empuja los granos (colisiones, radio .1, fuerza .25); "Copy URL" → "COPIED!" 2 s con destello naranja que se apaga en 3 s. El nav marca CONTACT como activo.

### 3.22 Capas globales (no son secciones de scroll)
`header#site-header` fijo (z 10, `left/right 45px`, `top 24px`) + `#site-header-blocker` (z 9) · `footer#site-footer` (cue de scroll) · `#scroll-indicator` (z 20) · `#video-overlay` (z 99) · `#preloader` (z 100) · `canvas#canvas` fijo detrás. Detalles en §9.

---

## 4. Layout, grid y espaciado

### 4.1 Retícula (tokens `:root` del CSS propio, **[C]**)
- **Desktop (≥768 px)**: **16 columnas**, diseñado a **1920 px con márgenes de 60 px, columnas de 90 px y gutters de 24 px** (`--grid-gap-scale: calc(24/90)`).
  - Margen lateral `--site-padding-x: 3.125vw`.
  - `--grid-gap-width = (100vw − 2·pad) / ((16 / (24/90)) + 16 − 1)` (= interior/75); `--grid-column-width = gap / (24/90)` (= gap × 3.75); `--grid-span-width = gap + col`.
  - `--grid-span-1…16` precalculados (`span-n = n columnas + (n−1) gutters`). Se usan como **sistema de coordenadas para posicionar elementos absolutos**, no como CSS Grid. Sólo dos contenedores son `display:grid` (`.o-grid`): las tarjetas de sustainability y el footer.
  - `--site-row-height: calc(pad × 8 / 60)` (8 px @1920); `--site-padding-y: row × 4` (32 px @1920, 24 px @1440).

| Viewport | Margen | Interior | Gutter | Columna | span-4 | span-6 | Fila | padY |
|---|---|---|---|---|---|---|---|---|
| 1920 | 60 | 1800 | 24 | 90 | 432 | 660 | 8 | 32 |
| 1440 | 45 | 1350 | 18 | 67.5 | 324 | 495 | 6 | 24 |
| 1024 | 32 | 960 | 12.8 | 48 | 230.4 | 352 | 4.27 | 17.07 |
| 768 | 24 | 720 | 9.6 | 36 | 172.8 | 264 | 3.2 | 12.8 |

- **Móvil (≤767.98 px)**: **4 columnas**, diseñado a **375 px con margen 16 px** (`--site-padding-x: calc(16 * 100vw / 375)`), fila fija 5 px (padY 20 px). A 412 px: margen 17.58, interior 376.84, gutter 20.94, columna 78.51. **[C]** (`mobile.json`, CSS).
- **Sin max-width**: todo fluido a sangre; no hay contenedor centrado con tope.
- `--vh`: px calculado por JS (`--vh: 9px` a 900 de alto; `1vh` como valor inicial) para todas las alturas de runway y posiciones verticales (`calc(var(--vh) * 8)`), recalculado en cada resize.

### 4.2 Regla compositiva
Cada escena es un **lienzo de 100vh fijo** donde los bloques se anclan a esquinas y spans: arriba-izquierda (titulares/taglines), abajo-izquierda (tarjetas, títulos de feature), abajo-derecha (notas, video, ecuaciones), centro (objeto 3D). Composición tipo **HUD / ficha técnica** alrededor de un objeto central. Posiciones clave a 1440: copy del hero col 11–15 (x 927); `#ai-pre` entre col 2 y col 15; "AI fills…" desde col 10 (x 815); testimonios título col 1–6, descripción col 12–15; footer-top desde col 6; tabla comparativa = 14 col centrada; open-weight = 6 col + 2 gutters.

### 4.3 Unidades
- `vw` para márgenes y grid; **todas las fuentes en "unidades de pantalla"** (`--screen-unit`, ver §5); `em` para paddings/gaps internos (179 valores en `em` frente a 16 `vw`, 3 `vh`, 3 `rem` en el CSS propio); px fijos sólo en detalles (logo del header 94×21, barra indicadora 60×200, iconos 60 px, slider 9 px).
- **`clamp()` no se usa** (los 4 `clampExamples` de `css-analysis.json` son de Vimeo). **[C]**

### 4.4 Breakpoints reales
- **Uno solo**: `(max-width: 767.98px)` (95 reglas + 1 anidada) y `(min-width: 768px)` (3). Utilidades `.desktop-only` / `.mobile-only`. Además JS: `properties.useMobileLayout = innerWidth < 768` y `html.is-mobile / is-desktop` por user agent. **[C]**
- **Riesgo**: sin breakpoint de tablet; entre 768 y ~1100 px el layout desktop escala linealmente (nav a 6.4 px, h1 65.6 px a 768 — `fluid-type.json`).

### 4.5 Ritmo vertical
- El ritmo lo marcan los **runways en vh**, no márgenes: 100 (hero) · 800 (ai) · 1325 (wearable) · 1050 (features) · 400 (encryption, grip) · 500 (sustainability) · 100 (testimonios/producto).
- Dentro de las escenas: header a padY del borde; features: icono a padY×3.5 + 21, tagline +padY×1.5, desc +padY×.6; tarjetas de sustainability ±padY×2; compare padding-bottom padY×3; open-weight padding-top padY×5; footer padding-top h2×4 (204 px). Flujo normal: testimonios 270 px por fila; compare 68 px por fila; open-weight artículos separados 3em.

### 4.6 Espacio negativo
Enorme y deliberado: la mayoría de escenas tiene un único objeto al centro y texto pequeño en las esquinas (>70 % del viewport sin texto); el vacío oscuro funciona como "estudio fotográfico". Las secciones tipográficas (tabla, open weight) usan columnas angostas (531–1179 px) con mucho aire lateral.

### 4.7 z-index (CSS propio)
`-1` · `0` · `1` · `9` (blocker del header) · `10` (header) · `11` (botón menú móvil) · `20` (scroll indicator, controles del video) · `99` (video overlay) · `100` (preloader) · `1000`.

---

## 5. Tipografía

### 5.1 Familias **[C]** (`css-analysis.json → fontFaces`, `network.json → fonts`, `hero.json → fonts`)
| Familia | Origen | Archivo | Pesos usados | Uso |
|---|---|---|---|---|
| **Halyard Display Variable** (`halyard-display-variable`, `--display-font`) | Adobe Fonts (kit `pmn6ngx`); familia Halyard de Darden Studio **[P]** (conocimiento general) | woff2 variable de Typekit, **223 KB**, rango 100–900 | 400 (cuerpo), 500 (títulos/UI/default), 600 (h5, titulares de anuncios, "sustainability") | Todo el sitio (`html{font-family:var(--display-font)}`) |
| Halyard Text Variable (`--text-font`) | Adobe Fonts | declarada pero **nunca usada** (`status: unloaded`) | — | — |
| **Literata** variable 200–900 | autoalojada | `/fonts/Literata.woff2` 110 KB | 200, 300, 400, 500 | Sólo portada de revista |
| **DM Mono** 400 | autoalojada | `/fonts/DM-Mono-400-Latin.woff2` 14.8 KB | 400 | Sólo BibTeX (`pre`) |
| Inter (MSDF) | atlas `/fonts/msdf/Inter.webp` + `.json` | textura WebGL | — | Texto dentro de la escena 3D ("it's wearable", mensaje grabado, "sustainability"?) **[P]** |
| Arial (UA) | sistema | — | 400/500 | **Accidental**: `<button>`/`<input>` no heredan fuente (no hay `font: inherit`), así que "Send", los tiers, "Encode/Decode", "Copy URL" y el input del newsletter salen en la fuente por defecto del navegador (`hero.json → typo`: "Arial \| 12px"). En macOS/iOS sería la fuente de sistema **[P]**. |

- **Wordmark ORYZO**: no es tipografía; es un `<symbol>` SVG (`#logo-tmpl`, viewBox 809×174) geométrico de peso muy alto con **O perfectamente circulares** (radio exterior 87, interior 48). Se reutiliza en header (94×21), hero (632×136), fantasma de features (94vw), product hero (50vw) y "ORYZO-1" de open weight. "RISE" de la revista es imagen (`rise.webp`).

### 5.2 Fórmula fluida (todas las fuentes)
- Desktop: `--screen-unit = min( (100vw − 2·3.125vw) / (1920 − 2·60) , (100·--vh) / 1024 × 1.25 )` → **1 px de diseño @1920 = 0.05208vw** (el término de alto sólo actúa en pantallas muy apaisadas; a 1440×900 vale 1.099 y no actúa). Cada rol = `N × --screen-unit`. **[C]**
- Móvil: `--screen-unit = (100vw − 2·16·100vw/375) / (375 − 32)` = **100vw/375** → 1 px de diseño @375.
- Verificación (`fluid-type.json`): h1 = 65.6 px @768, 87.47 @1024, 123 @1440, 164 @1920 = 164 × (vw/1920) exactamente; h2 27.2 / 36.27 / 51 / 68; h3 18 / 24 / 33.75 / 45; `a` 6.4 / 8.53 / 12 / 16.
- Tokens de rol (CSS propio): desktop `--h1:164 --h2:68 --h3:45 --h4:32 --h5:20 --sub1:24 --sub2:16 --body1:38 --body2:24 --body3:18 --link-header:16 --quote:30 --default:18 --btn:16`; móvil `--h1:96 --h2:38 --h3:26 --h4:16 --h5:14 --sub1:16 --sub2:12 --body1:18 --body2:16 --body3:14 --link-header:12 --quote:28 --default:12 --btn:10`.

### 5.3 Escala tipográfica (computados: 1440 de `hero.json/bottom.json → typo`; 412 de `mobile.json` + sondeo)
| Rol (clase) | Familia | Diseño @1920 / @375 | 1440 | 412 | line-height | tracking | peso | transform | Ejemplo |
|---|---|---|---|---|---|---|---|---|---|
| Número gigante (`.sustainability-item-num`) | Halyard D. | = grid-span-5 | **409.5 px** | 476.3 | 1 | normal | 500 | — | "25" (`#5d6c49`) |
| Anuncio XL (`[always_on] .social-content-item-title`) | Halyard D. | 340 u (u = 80vh/1080) | **226.7** | → h3 28.57 | 1.2 (272) | normal | 600 | none (móvil uppercase) | "Always On" |
| Anuncio L (3090 / drop_test / legacy) | Halyard D. | 220 u | 146.7 | 28.57 | 1.2 | normal | 600 | idem | "Drop-Tested" |
| `h2#sustainability-title-main` (oculto) | Halyard D. | 15vw | 216 | 61.8 | 1 | **+.018em** | 600 | uppercase (`visibility:hidden`) | — |
| **h1** (`#ai-title`) | Halyard D. | 164 / 96 | **123** | **105.5** | .9 (110.7) / móvil .802 | **−0.018em** (−2.214 px) | 500 | none | "Powered by AI*" |
| Anuncio M (`[edge]`) | Halyard D. | 96.43 u | 64.3 | 28.57 | 1.2 | normal | 600 | none | "Runs on the edge" |
| **h2** | Halyard D. | 68 / 38 | **51** | 41.75 | .9 (45.9); `#ai-pre h2` 1.0 | normal | 500 | uppercase | "SMART FLIP ENCRYPTION" |
| h2 footer (spans .8em) | Halyard D. | 54.4 | 40.8 | 33.4 | .9 (36.7) | normal | 500 | uppercase | "WE CAUGHT YOUR ATTENTION…" |
| Links del menú móvil | Halyard D. | — / 37 | — | 40.65 | 1.3 | normal | 500 | uppercase | "FEATURES" |
| "it's wearable" (span 1.5em de h4) | Halyard D. | 48 | 36 (39.24 lh) | 35.2 | 1.09 | normal | 500 | none | "it's wearable" |
| **h3** | Halyard D. | 45 / 26 | **33.75** | 28.57 | 1 / móvil 1.07 | normal | 500 | uppercase | "THERMODYNAMIC STABILITY" |
| **body1** | Halyard D. | 38 / 18 | **28.5** | 19.78 | 1.263 (36) / móvil 1.222 | normal | 400 | none | copy del hero |
| **h4** | Halyard D. | 32 / 16 | **24** | 17.58 | 1.09 (26.16) | normal | 500 | uppercase (salvo compare/detalle) | "CHOOSE YOU OWN", "ORYZO-1" |
| **quote** | Halyard D. | 30 / 28 | **22.5** | 30.76 | 1.2 (27) | normal | 500 | none | reviews |
| **sub1** | Halyard D. | 24 / 16 | **18** | 17.58 | 1.09 (19.6) | normal | 500 | uppercase | taglines |
| **body2** | Halyard D. | 24 / 16 | **18** | 17.58 | 1.333 (24) / móvil 1.5 | normal | 400 | none | descripciones |
| **h5** | Halyard D. | 20 / 14 | **15** | 15.38 | 1.2 | normal | **600** | none | "New", "Abstract" |
| **default** (`body`) | Halyard D. | 18 / 12 | **13.5** | 13.18 | 1.2 | normal | 500 | none | base |
| **body3** | Halyard D. | 18 / 14 | **13.5** | 15.38 | 1.777 / móvil 1.142 | normal | 400 | none | notas, compare |
| Links del footer | Halyard D. | 18 / 16 | 13.5 | 17.58 | 1.2 | normal | 500 | uppercase | "HELLO@LUSION.CO" |
| Nota de anuncio (`.social-content-item-note`) | Halyard D. | 25.7 u | 17.1 | hereda (`var(--sup2)` inexistente) | 1.2 | normal | 500 | uppercase | "ON-DEVICE." |
| **sub2** | Halyard D. | 16 / 12 | **12** | 13.18 | 1.09 | normal | 500 | uppercase | captions, cabeceras |
| **link-header** (nav) | Halyard D. | 16 / 12 | **12** | (sin nav) | 1 | normal | 500 | uppercase | "FEATURES" |
| **btn** | Arial (UA) | 16 / 10 | **12** | 10.99 | 1.1 | normal | 500 | uppercase | "ORYZO PRO MAX" |
| Indicador de scroll | Halyard D. | 15 px fijo | 15 | (texto transparente) | 60 px | normal | 500 | uppercase | "ORYZO-1 MODEL" |
| "PLAY" del video | Halyard D. (hereda) | sub2 × .8 | 9.6 | — | 1.2 | normal | 500 | uppercase | "PLAY" |
| Botón "Copy URL" | Arial (UA) | 10 / 10 | **7.5** | ≈11 | normal | normal | 500 | uppercase | "COPY URL" |
| WARNING (galería) | Halyard D. | 28 u (`--px`) | 18.3 | — | 1.2 | normal | 600 | uppercase | "Warning" |
| Prompt bikini | Halyard D. | `--px` | 15.7 | — | 1.2 | normal | 500 | uppercase | "Hey @oryzo…" |
| Revista "Cooked!" | Literata | `--px` | 48.2 | 28.6 | 1.2 (57.9) | normal | 400 | none | "Cooked!" |
| Revista "We Are So" | Literata | | 27.7 | 16.4 | 1.2 | normal | 300 | none | — |
| Revista "25" | Literata | | 43.5 | 25.8 | 1 | normal | 500 | — | "25" |
| Revista "№6" | Literata | | 36.6 | 21.7 | 86.4 px | normal | 200 | — | "6" |
| Revista "ORYZO-1" | Literata | | 24.65 | 14.6 | 1 | normal | 300 | uppercase | — |
| Revista bajada | Literata | | 12.76 | — | 1.5 | normal | 300 | uppercase | "ORYZO IS TAKING…" |
| BibTeX (`pre`) | DM Mono | 18 / 12 | 13.5 | ≈13.2 | ≈1.333 | normal | 400 | none | `@misc{oryzo2026,` |

(u = `80vh/1080` = 0.75 px a 900 de alto. `--px` de la revista = ancho del marco / 850 ≈ 0.654 px @1440×900.)

### 5.4 Detalles tipográficos
- **Mayúsculas** para toda la jerarquía secundaria (h2–h4, sub1, sub2, nav, botones, links de footer); **sentence case** para h1, cuerpos, quotes y h5: "ficha técnica" vs "voz".
- **Tracking**: sólo dos valores en todo el CSS (−0.018em en h1, +0.018em en el h2 oculto). Sin ligaduras discrecionales, `font-feature-settings`, `font-variation-settings` ni `text-wrap: balance`. **[C]**
- **Interlineado apretado en display** (.9 en h1/h2, .802 en h1 móvil) y amplio en cuerpo (1.333–1.777).
- **Todo el texto partido por caracteres/palabras/líneas** (SplitText): cada contenedor lleva `aria-label` con la frase y los `div` de letras van `aria-hidden`. Los links "flipper" duplican cada letra (clon debajo).
- **Superíndice** del asterisco: `sup{font-size:.6em}` global y .4em absoluto en el h1.
- **Resaltado por color, no por peso**: palabras clave en naranja `#dc5000` en citas y abstract.
- **Mezcla de idiomas** sólo dentro de la animación Rive (ucraniano, español, inglés, francés, italiano, chino).
- **Ecuaciones** como SVG en serif.

### 5.5 Alternativas gratuitas
| Original | Alternativa 1 | Alternativa 2 | Nota |
|---|---|---|---|
| Halyard Display (400/500/600) | **Hanken Grotesk** (variable 100–900) | **Inter Tight / Inter Display** (OFL) | Geist si se busca tono más técnico. Mantener tracking normal y mayúsculas en 500. |
| Wordmark ORYZO (geométrica black, O circulares) | Redibujar como SVG con círculos perfectos | **League Spartan 800** / **Outfit 800** | No usar fuente para el logo: dibujarlo. |
| Literata | Literata (ya es libre) | Newsreader / Source Serif 4 | — |
| DM Mono | DM Mono (libre) | JetBrains Mono / IBM Plex Mono | — |
| Inter MSDF | Inter (libre) + `msdf-bmfont-xml` | — | — |

---

## 6. Color, superficies y texturas

### 6.1 Paleta (tokens `:root` verificados en el CSS propio, **[C]**)
| Token / origen | HEX | Rol | Uso |
|---|---|---|---|
| `--color-black` | **#100904** | Fondo base del `html`, texto sobre crema, texto de botones claros | `html{background-color}`; sección clara |
| `--color-white` | **#ffedd7** | Texto principal (crema cálido), botón por defecto, barra indicadora, fondo de la sección clara | Casi todo el texto |
| `--color-orange` | **#dc5000** | Acento: "ORYZO-1", "New", resaltados en citas, botón Send, borde activo de botones, `::selection` | Sparingly |
| `--color-brown` | **#382416** | Fondo de botones `.is-dark` (tiers, Paper, lusion.co), cerrar video móvil | Botones |
| `--color-grey-brown` | **#6c5f51** | Captions del menú móvil, segmentos inactivos del progreso, hover del cerrar | Secundario |
| `--color-green` | **#445231** | Tarjeta 1 de sustainability; texto verde de tarjetas 2–3 | Tarjetas |
| `--color-green-light` | **#5d6c49** | Número "25" | Decorativo |
| `--color-green-lightest` | **#f6e0c6** | (pese al nombre es durazno) fondo de tarjetas 2–3 | Tarjetas |
| `--color-pure-white/black` | #fff / #000 | Casi sin uso | — |
| `--color-white-transparent` / `--color-black-transparent` | #ffedd700 / #10090400 | Huecos de líneas punteadas | Dashline |
| (sin token) | **#bbac97** | "SO PORTABLE," | Wearable |
| (sin token) | **#4b5c3d** | Fondo del preloader (= verde del tapete) | Preloader |
| (sin token) | #201914bf | Velo del header (`#site-header-blocker`) y menú móvil | Overlay |
| (sin token) | #0c0a0aeb | Banners WARNING / prompt | Galería |
| (sin token) | #ffedd605 / #ffedd61c / #ffedd680 | Fila compare (2 %) / bloque BibTeX (11 %) / etiquetas (50 %) | Superficies |
| (sin token) | #000000e6 | Overlay de video | Modal |
| (sin token) | #ff00001a | Placeholder de imágenes de reviews | — |

**Colores de la escena WebGL / canvas (constantes del bundle, piel del sitio aunque no estén en CSS) [C]**: fondo de escena `#4c3e37` / `#0f0804` / `#6d3916` (render medido ≈ `#1a1512` en zonas planas; halos `#653920–#67391f`); fondo casi negro producto/compare/open weight/footer ≈ `#070604–#080705`; handles Bézier **`#FF8539`**; relleno del loader `#FDCA83` **[P]**; paneles esmerilados tinte `#FFEDD6` (card del hero) y `#687952` (features/encryption), α .08–.15; `#546743` (resplandor tras el copy del hero); glow "AI" `#ff9cff #ff9638 #ffff22 #54ffff`; tinte del hero `#ef009d` al 1.5 %; luz verde rebotada en encryption `#69987c`; corcho en shader `#e7691d`; ORYZO fantasma `#4d3e36`; degradado térmico del slider `#fdfeed → #ffbf02 → #e9500e → #cd197d → #8c019c → #250187 → #030310`.

### 6.2 Proporción de uso (estimación visual sobre ~100 capturas)
~65 % fondos oscuros cálidos (`#070604 → #1a1512` con halos cobre) · ~15 % fotografía/3D en naranjas, corcho y maderas (el corcho `#c27a3c–#e7691d` es el color de marca real) · ~8 % texto/UI crema · ~6 % sección clara crema · ~4 % verdes · ~2 % naranja de acento y momentos neón (glow AI, térmica).

### 6.3 Cambios de fondo por sección
Verde (loader) → escritorio madera/verde (hero) → oscuro cálido con halo (ai, wearable, features) → glow arcoíris (pico de "Powered by AI") → escena clara del escritorio con pegboard (features/encryption) → paleta térmica (temperature) → gris B/N (grip) → corteza (macro) → oscuro con letrero encendido → **crema con sombras de palmera** (sustainability, header `.is-light`) → oscuro (testimonios, social) → negro (producto, compare, open weight, footer).

### 6.4 Degradados, texturas y transparencias
- **Líneas punteadas como trazo del sistema**: `.o-dashline{height:1px; background:repeating-linear-gradient(90deg, var(--dashline-color) 0 2px, var(--color-white-transparent) 0 4px)}` (verificado). El campo de encryption usa 3 px/6 px; las marcas del slider 1 px cada 8 px.
- **Halos** radiales cobre en esquinas (WebGL) y **viñeta** en el post final.
- **Texturas**: gobos de palmera (`gobo_b/c.avif`), blue noise para dither (`textures/LDR_RGB1_0.png`), `lens_dirt.jpg` para bloom, texturas de corcho DIFF/HEIGHT (~273/276 KB). **No hay grano visible como recurso estético** (desviación < 1/255 en zonas planas): el dither sólo evita banding. La textura la aportan los materiales (corcho, madera, corteza).
- **Glows CSS** sólo en: miniatura de video (`0 0 10px 3px #ff8c0099`, inset `#ffa000` / `#e07010`), borde del overlay de video (4 sombras inset naranjas), botón dark activo (`inset 0 0 .75em` naranja), halo del botón Send (`0 0 1em` naranja).
- **Sin `mix-blend-mode` ni `backdrop-filter`** en el CSS propio (0 coincidencias; verificado). Todo el "glass" es WebGL.

### 6.5 Selección, scrollbar, theme-color
`::selection{background:#dc5000;color:#ffedd7}` · scrollbar nativa oculta (`html::-webkit-scrollbar{display:none}`, `scrollbar-width:none`) y sustituida por la barra crema · `<meta name="theme-color" content="#000000">`; el `site.webmanifest` quedó de plantilla ("MyWebSite", `theme_color/background_color #ffffff`).

### 6.6 Contraste WCAG (calculado)
| Par | Ratio | Resultado |
|---|---|---|
| #ffedd7 sobre #100904 | **17.26:1** | AAA |
| #ffedd7 sobre #1a1512 (render) | ≈16:1 | AAA |
| #100904 sobre #ffedd7 (sustainability) | 17.26:1 | AAA |
| Crema 60 % (#9f9283) sobre #100904 (captions footer) | 6.50:1 | AA |
| Crema 50 % (#887b6e) sobre #100904 (etiquetas compare/open weight) | 4.79:1 | AA (justo) |
| #dc5000 sobre #100904 | 4.88:1 | AA texto normal |
| #dc5000 sobre #ffedd7 | 3.53:1 | sólo AA grande |
| #100904 sobre #dc5000 (botón Send) | 4.88:1 | AA |
| #ffedd7 sobre #382416 (botones dark) | 12.81:1 | AAA |
| #ffedd7 sobre #445231 (tarjeta verde) | 7.35:1 | AAA |
| #445231 sobre #f6e0c6 (tarjetas claras) | 6.57:1 | AA |
| #6c5f51 sobre #100904 (caption menú móvil) | **3.19:1** | Falla AA en 12 px |
| #5d6c49 sobre #445231 ("25") | 1.48:1 | decorativo |
| Texto sobre escenas 3D / fotos | variable | sin velo; depende del render |

---

## 7. Imagen, iconografía, 3D y medios

### 7.1 Tipos de imagen
- **3D fotorrealista en tiempo real** (three.js r178 modificado): posavasos de corcho (`models/coaster.buf` + DIFF/HEIGHT), mano (`hand.buf` + `AI_HAND.webp`), escritorio (desk, pared, pinboard, taza con etiqueta de Lusion, "water bear", sobre/condón con mapas de armónicos), granos de café, corteza, texto 3D "sustainability", props del escritorio como **Gaussian splats** (`splats/props.sog` 3.0 MB, `splats/table_reflection.sog` 475 KB al 50 %). Iluminación cálida de ventana con gobos, DoF, bloom con lens dirt. **[C]**
- **Vector "Illustrator"** en Canvas 2D (loader, marco del wearable, Bézier de features).
- **Bocetos a mano** naranjas sobre negro (`textures/sketches/sketches_a.png`, `_b.png`).
- **Fotografía/render de producto y lifestyle** (wearable, social, testimonios): fondos saturados planos (rojo, naranja quemado, oliva, gris cálido), luz suave; aspecto de imagen generada/compuesta digitalmente **[NV]**.
- **Ilustración Rive** plana (tronco, píldoras) en verde/marrón sobre crema.

### 7.2 Tratamiento
- **Sin radios en fotos** (esquinas rectas). Únicos radios: miniatura de video 12 px, overlay de video 40 px (2.5rem; 24 px móvil), botones píldora (3em), avatares móviles 50 %, filas de compare 54 px.
- **Marcos punteados** de 1 px como "visor" (galería wearable, campo de encryption, caja del footer, marco interior móvil de social).
- Miniaturas de galería al **50 % de opacidad**.
- Ratios: galería 85:110, testimonios 4:3, video 16:9 (móvil 9:16), anuncios 1500–2250/1080 (desktop) y 600×800 (móvil), lupa 2:1, tarjetas 1:1.
- **Recortes en capas** (`*_cover.webp`) sobre titulares; en móvil sustituidos por un gif 1×1.
- B/N sólo en grip; térmico sólo en temperature.

### 7.3 Iconografía
SVG de **línea fina monocromo crema**: badges de features (60 px, círculo traslúcido + flecha/termómetro/mira), mano de instrucción (`#hand-tmpl` 32×40), estrellas (`#star`, `#star-half`), viñeta de doble círculo punteado (`#product-double-circles`), triángulo de advertencia, documento / cilindro / Octocat en botones, flecha del newsletter, corazón naranja del footer, flecha en círculo punteado del cue de scroll, play/pausa/cerrar/mute del video. Sin librería externa (todo inline en `<symbol>`).

### 7.4 Logo
Wordmark ORYZO SVG en crema `currentColor` (negro en header claro). Logo de **Lusion** en el footer con 2 pseudo-elementos. Favicons `favicon.svg`, 96×96 png, `.ico`, apple-touch 180.

### 7.5 Video
**Vimeo** (`player.vimeo.com/video/1174820580`, `controls=0`, `dnt=1`) en overlay propio; miniatura `images/video_thumb.webp` (9 KB, `fetchpriority="high"`). 2 loops mp4 en la galería (`yoga.mp4` 3.9 MB, `bite.mp4` 2.6 MB: `loop muted playsInline`, sin autoplay; los arranca JS vía `RafVideo`).

### 7.6 Canvas
`canvas#canvas` global WebGL2 (antialias false, alpha false, xrCompatible; AA vía SMAA/TAA) · `canvas#wearable-main-canvas` · `canvas#features-curve-canvas` · 2 canvas Rive (495×495 y 322×322) · `canvas#preloader-canvas`.

### 7.7 Formatos y carga
Imágenes DOM **webp** (39) con `<picture>` y `<source media="(min-width:768px)">` (dirección de arte: desktop 640×480 / 900–2250×1080; móvil `_MOBILE.webp`, 600×800); texturas WebGL en webp, **avif** (gobos, sobre), png (LUTs, SMAA, bocetos); geometría `.buf`; splats `.sog`; Rive `.riv`. `loading="lazy"` en 17 de 18 `<img>`, que JS cambia a `eager` una por frame desde 1 s tras el arranque. **15 MB, 142 recursos, DOMContentLoaded 1.6 s, load 6.6 s** (`network.json → perf`).

---

## 8. Sistema de movimiento

**Principio**: un **bucle rAF único** (`loop()` → `input.update → scrollManager.update → pagesManager.update → ui.update → app.update (WebGL) → input.postUpdate`, con `dt = min(dt, 1/20)`) mapea scroll y tiempo a estilos inline y uniforms. El "timeline" es `math.fit(valor, inMin, inMax, outMin, outMax, ease)` (458 llamadas en el bundle), ecuaciones de Penner, amortiguadores `1−e^(−k·dt)` y `SecondOrderDynamics`. No hay GSAP core, Lenis, ScrollTrigger, Barba, React ni IntersectionObserver propio. **[C]** (0 coincidencias de `gsap.to`, `ScrollTrigger`, `lenis` en el bundle). Nota de tiempos: ver nota de método (captura ≈12 fps → observado ≈2× más lento que nominal).

### 8.1 Preloader e intro (timeline)

**Qué es**: "dibujo técnico vectorial" en Canvas 2D (`#preloader`, z 100) que construye el contorno del posavasos como si fuera Illustrator; el anillo se rellena como barra de progreso y al terminar el círculo interior **se expande hasta coincidir con el borde del posavasos 3D**, que aparece en la misma posición (match-cut vector→3D). **No requiere click.**

**Fase A — carga** (`preloaderTime` desde el montaje):
- Radio exterior `R = 0.21·vh` (×0.72 en móvil) × `fit(t, .2, .7, .2→1, backOut)` → "pop" de 0.5 s con sobreimpulso.
- Radio interior `r = R × 239/520 (≈0.46)` × `fit(t, .2, .9, .2→1, backOut)`.
- Guías punteadas: alfa `fit(t, .5, 1, 0→1)`. Círculos punteados: guion = circunferencia/300 (150 guiones), girando de forma continua (hormigas marchantes).
- Progreso = `0.9 × % de carga` + `0.1 × % de shaders compilados`. El % avanza como máximo 1/s (`MIN_PRELOAD_DURATION = 1`, `PERCENT_BETWEEN_INIT_AND_START = .1`, verificados en el bundle). La compilación usa `renderer.compileAsync()` **un material por frame** dentro del preloader (el primer scroll no tiene tirones).
- Relleno: sector anular desde −90° en sentido horario, crema `#ffedd7`, con `globalCompositeOperation="source-in"` y gradiente radial (alfa .18→0) que apaga guías y relleno hacia afuera. Handles `#FF8539`: líneas tangentes con punto en cada extremo y cuadrado en el ancla (offset `CIRCLE_BEZIER_OFFSET = (√2−1)·4/3 ≈ .5523`).

**Fase B — arranque** (`startTime` 0→1 s, cuando carga y compilación llegan al 100 %):
- Canvas: guías y relleno `1−t`; handles `fit(t,0,1,1→0)`; anillo interior de 0.46R a **0.869R** en 0–0.3 s (`sineOut`, = radio interno del posavasos).
- WebGL (pase final, shader #31): **barrido diagonal** `u_maskRatio = fit(t,0,.5)` (0.5 s de abajo-izquierda a arriba-derecha, borde suave .6) + desenfoque en espiral áurea con radio `(1 − x/l)² · 50 px · vh/1080 · (1−t)` que se apaga en 1 s; color de tapa verde (`#4b5c3d`). En CSS, `.is-ready #preloader{background-color:transparent}`: el verde que se ve después lo pinta WebGL. El preloader se oculta (`display:none`) cuando `startTime = 1`.
- `#home.page`: opacidad 0→1 en 0.3 s lineal.

**Fase C — entrada del hero** (sobre `startTime`):
| Elemento | Propiedades | Ventana (s) | Ease | Stagger |
|---|---|---|---|---|
| Logo gigante `#site-header-logo` | opacidad 0→1, translateX −45 px→0 | .5→1.0 | cubicOut | — |
| Nav (4 items) | `translate3d(0,−45px,0) translate3d(0,−100%,0)` → 0 | item *i*: .5+.1i → 1.1+.1i | cubicOut | 0.1 s |
| Subrayado del nav | opacidad 0→1 | .7→1.0 | lineal | — |
| Tagline (palabras con máscara) | opacidad 0→1 | .5+.2E → 1.5+.2E | lineal | 0.2 repartido |
| Copy (chars) | opacidad 0→1, translateX 1em→0 (≈28.5 px) | .5+.2E → 1.5+.2E | cubicOut | 0.2 repartido |
| Card (líneas) | translateX −1em→0 + opacidad | .5+.2I → 1.5+.2I | cubicOut | 0.2 |
| Vidrio esmerilado de la card | x −45→0; tinte/blur A .5→1.5 s, B 1→2 s | | cubicOut | — |
| Línea punteada de la card | width 0→100 % | .5→1.0 | cubicOut | — |
| Tarjeta de video PLAY | opacidad 0→1, translateX 22.5→0 | .5→1.0 | cubicOut | — |
| Pestaña "ORYZO-1 MODEL" | translateX 61 px→0 | .5→1.0 | cubicInOut | — |
| "SCROLL TO CONTINUE" | chars opacidad (stagger .3), rueda `scale(.5→1)` | .5→1.5 | backOut | — |
| Props 2D (lápices, cúter, borrador, clips) | posición/rotación de inicio → 0 | .5+h → 1.5+h, h = hash(i)·0.3 | cubicOut | aleatorio |

**Duración total**: ≥1 s de preloader + red (en la captura `load` 4.9–6.6 s) + 1 s de revelado + ≈0.8 s de asentamiento; con red rápida a 60 fps ≈3–4 s. Evidencia: `sheet-intro.jpg`, `shots/desktop-intro-*`, `motion.json → capIntro` (opacidad 0, .167, .333, .5…), sondeo `probes/timing-footer`.

### 8.2 Scroll

**Smooth scroll propio con documento real** (`class ScrollPane`, bundle):
- Rueda nativa anulada (`wheel` no pasivo con `preventDefault`), normalizada (normalize-wheel) y **recortada a ±200 px por evento** (`clamp(t,−200,200)`); amortiguación `Δ = (objetivo − actual)·(1 − e^(−12·dt))` (`wheelEaseCoeff = 12`) → τ ≈ 83 ms, 95 % en ≈0.25 s; equivale a **Lenis `lerp ≈ 0.18`** a 60 fps. Curva medida (sondeo `ai-section`): 2000 → 2045 → 2136 → 2254 → 2358 → 2396 → 2400 px con 4 eventos de 100 px. **[C]**
- Escribe `window.scrollTo({top, behavior:"instant"})` cada frame y fija la altura de `body`. `history.scrollRestoration = "manual"`.
- **Táctil**: `body{touch-action:none; overscroll-behavior:none}`; arrastre con inercia propia (velocidad de los últimos 0.1 s, fricción `v' = −mix(2.1, 1.9, |v|/vh/5)·v`: `frictionCoeffFrom=2.1`, `frictionCoeffTo=1.9`, `frictionCoeffWeightDivisor=5`). En la captura el gesto táctil no movió la página y hubo que usar `scrollBy` (`scroll.json → fallback`) **[P]**: puede ser artefacto del emulador.
- **Teclado**: ↑/↓ ±100 px, RePág/AvPág ±1 viewport; Espacio/Inicio/Fin funcionan porque el motor adopta cualquier scroll externo.
- **Anclas del nav** → `scrollManager.scrollTo(id)` con el mismo amortiguador; saltar a PRODUCT reproduce en fast-forward las secciones intermedias.
- El scroll se bloquea con el menú móvil abierto, el overlay de video abierto o durante una transición.

**Escenarios fijos (pinning sin ScrollTrigger)** **[C]**: la sección alta es sólo un espaciador; su `.section__inner` es `position:fixed` a pantalla completa y el JS lo apaga con `visibility:hidden` fuera de rango (cientos de mutaciones de `visibility` en `capIntro`). El progreso de cada sección es **`showScreenOffset = (scrollY + vh − top)/vh`**, en viewports. Todas las ventanas de animación se escriben en esas unidades (p. ej. el título AI entra entre r = 3.5 y 5.0). Excepciones: `#sustainability-hero-inner` y `#social-content .section__inner` son `sticky`; testimonies, product, open-weight y footer son flujo normal (product con transforms por JS que simulan pin).

**Otros comportamientos**:
- **Scroll horizontal** (`#social-content`): `translateX(−clamp((r−1)·vh, 0, anchoMóvil))`, 1:1; altura de sección = ancho móvil + vh; parallax interno por card −133 px→0; barra de progreso segmentada.
- **Galería con cuasi-snap** (`#wearable`): 8 slides en 5.25 viewports (r 5.5→10.75); `index = floor(raw) + fit(frac, .1, .9, 0, 1, sineInOut)` → pausa del 10 % en cada extremo.
- **Scrub 3D**: animaciones horneadas en Blender (`hand_animation.buf`, `featuresAnimations/*.buf`, `COASTER_FLIP_ANIM.buf`) aplicadas con `FrameAnimation.applyTransformByRatio(ratio)`; `tableScene.animation` encadena keyframes 0→10 a lo largo de wearable, features, encryption y grip.
- **Parallax**: sin `data-speed`; la profundidad viene de la cámara 3D, del parallax de cards sociales y de desplazamientos opuestos en texto.
- **Cambio de fondo**: base `#100904`; en sustainability pasa a **crema `#ffedd7`** (texto interpola blanco→negro) y header/footer a `.is-light` en r>3.3.
- **Header**: nunca se oculta, sin fondo. El logo gigante del hero se acopla al header entre scrollY 225–450 px. El subrayado punteado viaja al item activo con `1−e^(−10·dt)`.
- **Indicadores**: (1) barra derecha `#scroll-indicator__bar` (crema 60×200; 100 px móvil): en el hero es pestaña-botón "• ORYZO-1 MODEL" (texto rotado 90°) que lleva a `#open-weight`; fuera del hero se esconde 46 px y queda un **pulgar de 14 px** que baja con el progreso (franja crema en x 1426–1440, `desktop-scroll-07`), arrastrable (`dragScroll`, resorte f=2 ζ=1) **[P]** (arrastre no probado); transición ±3/s cubicInOut (0.33 s); en móvil se desvanece 0.5 s tras dejar de hacer scroll. (2) "SCROLL TO CONTINUE" (`#site-footer-scroll`): cada sección lo recoloca izquierda/centro/derecha; rueda que gira continuamente y flecha que rebota con expoInOut (ciclo 1.75 s). (3) Segmentos de progreso en social.

### 8.3 Reveals y animaciones de entrada

**Regla**: sin IntersectionObserver ni clases `is-inview`. Cada frame, cada sección calcula su progreso (`ScrollDomRange`, rects cacheados) y escribe `transform`, `opacity` y `filter` inline por carácter/palabra/línea (SplitText). **Todo es reversible y scrubbeado**. Sólo se alternan clases `is-active` (nav, opciones de producto, progreso social). En `capScroll` hay ~9 900 mutaciones de estilo (8 218 opacidad, 2 973 transform, **1 482 `filter: blur()`**).

1. **Títulos por carácter con desenfoque (firma)**:
   - **"Powered by AI*"** (`#ai-title`, SplitText `lines,chars`): ventana r 3.5→5.0 (1 350 px). Por char *k* (de 0 a 1): `translateX(.25ex→0)` expoOut en [.3k, .3k+.6]; opacidad 0→1 y **blur .1em→0** (≈12 px) expoOut en [.3k, .3k+.4]. **El último carácter ("*") hace pop con `scale(0→1)` backOut en c .6→1.** Salida: opacidad con stagger .2 entre r 7.5 y 8. Storyboard: `probes/ai-section/sheet-ai.jpg` (r3.6 "Po" borroso → r4.0 palabra completa → r4.6 asterisco).
   - **Encryption y Grip**: chars con `blur(.3em→0)` en [.15+.3M, .7+.3M], opacidad cubicOut en [.3M, .3M+.6]; salida con stagger .2. En móvil `filter:none`.
   - **Copy del hero (salida)**: opacidad ×(1−k) + `blur(fit(k,.25,.75,0,.3)em)` por char; líneas `translateX(2em)` (móvil `translateY(−2em)`).
2. **Chars con máscara que suben** (SplitText `mask:"chars"`): tagline "ORYZO-1" `translateY(1em→0)` expoOut; "SO PORTABLE," `translateY(1.5em→0)` expoOut (stagger .1); títulos de features `translateY(1em→0)`+opacidad cubicOut stagger .4; "TRY TO HOVER HAND" `translateY(1em→0)` expoOut.
3. **Palabras con máscara**: tagline del hero (salida) `translateY(−1em)` cubicOut stagger .3; taglines de encryption/grip `translateY(1em→0)` cubicOut stagger .15.
4. **Líneas con máscara**: card del hero (entrada en X, salida `translateY(1em)` stagger .2); desc AI `translateY(1em→0)` expoOut en r 4.5→5.5 (salida `translateX(0→80 %)` sineOut, −100 % en móvil); desc de encryption/grip `translateY(1.2em→0)` cubicOut.
5. **"Tecleo"** (sólo opacidad por char): cards de sustainability (título stagger .6, desc stagger .6), título de testimonies (.5), detalle de producto (.4 × ratio activo), "SCROLL TO CONTINUE" (.3).
6. **Filas con foco al centro** (testimonies): opacidad .2→1 al cruzar el centro (chars stagger .5), imagen `scale(.8→1)`, y baja a .2 al pasar (offset .55→.85).
7. **Líneas que se dibujan**: `.o-dashline` `width 0→100 %` cubicOut; campo de encryption 4 líneas `.encryption-field-line` en width/height; marco técnico de wearable (Canvas 2D) `[3,3]` en los 4 lados + semicírculos 0→π + punto con backOut, luego se reduce al tamaño de la card (`scaleRatio` r 2.2→3.4, cubicInOut); Bézier de features con `lineDashOffset = −T/4 + time`.
8. **Imágenes y marcos**: galería wearable `rotate(−10°→0)` + `scale(1.2→1)` al entrar (inverso al salir; `capScroll`: `rotate(0.170494rad) scale(1.19537)`); cards sociales clip `width 0→100 %` expoInOut 0.67 s (por tiempo, arranca cuando r>.4, se reinicia si r<0); portada "RISE" al salir: barras `scaleY(1→0)` backIn, "№6" `scale(1→.1)` backIn; WARNING `translateY(125 %→0)`.
9. **Pops**: opciones de producto `scale(.5→1)` backOut stagger .3; íconos de detalle `scale(.01→1)` backOut stagger .2; asterisco AI.

### 8.4 Hovers y micro-interacciones
| Elemento | Base → hover → salida | Técnica / valores | Evidencia |
|---|---|---|---|
| **Links del nav** (`li.is-flipper`) | Letras **ruedan hacia arriba** y aparece el duplicado desde abajo; los otros items bajan a 50 % y la página se oscurece | SplitText `chars`+`mask`, `div` duplicado `position:absolute; top:100%` por char. Ratio 0→1 a velocidad `2 + 4/nChars`/s (≈0.36–0.40 s). Char *k*: `translate3d(0,−100%·backOut(fit(p,.4k,.4k+.6)),0)`; **el stagger sigue la dirección del mouse** (`dir = movementX>0?1:−1`). CSS: `#site-header-nav li{transition:opacity .18s}`, `nav:hover li{opacity:.5}`; `#site-header-blocker{background:#201914bf; z-index:9; transition:opacity .18s}` 0→1 | `motion.json → hovers` (`translate −12px` = −100 % de 12 px); `sheet-hover.jpg`; `probes/hero-interactions/sheet-nav.jpg` |
| **`.btn`** (píldora crema) | → fondo `#100904`, texto crema | `transition: background-color .18s ease-in-out, color .18s` **declarada sólo en el estado `:hover:not(.is-active)` / `.is-active:not(:hover)`**: entra suave y sale instantáneo (**corrección a A**, que la daba como bidireccional). Casi todos los botones llevan `.is-flipper` | CSS verificado; `enc-btn-hover-01.jpg` |
| **`.btn.is-dark`** | → borde 2 px `rgb(220,80,0)` + **resplandor interior** | `--glow-color` rgba(220,80,0,0→1); `border:2px solid var(--glow-color); transition:border-color .25s`; `::before{box-shadow:inset 0 0 .75em var(--glow-color); transition:box-shadow .25s; border-radius:2em}` | CSS; `product-hover-01`, `footer-btn-hover-01` |
| **Miniatura de video "PLAY"** | `scale(1→1.2)` .3 s ease; brillo naranja más intenso | `.hero-video__glow{box-shadow:0 0 10px 3px #ff8c0099; opacity .4→1; transition:opacity .3s, filter .3s}`, `.hero-video__border{box-shadow:inset 0 0 3px 2px #ffa000, inset 0 0 8px 4px #e07010; opacity .65→1}`; `pointerover` precarga Vimeo | `probes/hero-interactions/video-card-hover.jpg` |
| **Pestaña "ORYZO-1 MODEL"** | sin animación de hover | `cursor:pointer`; click → scroll a `#open-weight` | sondeo |
| **Links del footer** (`.footer-item-link.is-flipper`) | letras rodantes | igual que el nav | `interactive.json` |
| **"COPY URL"** (borde 1 px dashed) | click → "COPIED!" 2 s y destello naranja que se apaga en **3 s** | `#footer-love button:before{background:orange; transition:opacity 3s ease}` + `.copied` 500 ms | CSS + `FooterSection` |
| **Email del newsletter** (flecha) | hover → opacidad .7 | `transition: opacity .2s ease, transform .2s ease`; `aria-busy=true` → `newsletter-btn-loading` (rebote .25em, 1 s ease-in-out infinito) | CSS |
| **Botón Send del chat** | pulso perpetuo | `bikini-btn-pulse-animation` `scale(.8→1→.8)` **1 s ease-in-out infinite** sobre `box-shadow:0 0 1em #dc5000`; al enviar: `transform .5s cubic-bezier(.3,0,.66,−.3)` (anticipación) en la barra, imagen `filter blur(.75em→0)` en .5 s, velo blanco .3→0 en 1 s (`opacity 1s, background-color 1s`) | CSS |
| **Logo** | sin hover | `motion.json → hovers[0].diff = {}` | — |
| **Props del hero (WebGL)** | el cursor empuja lápices, cúter, borrador y clips | física 2D por prop (`getInteraction → applyForces → integrate`), mouse suavizado (SecondOrderDynamics f=1.35, ζ=.5, r=1.25), sombras 2D recalculadas; sólo desktop | `probes/hero-interactions/sheet-props-crop.jpg` (lápiz ≈20 px + giro) |
| **Mano "TRY TO HOVER HAND"** | dedos se flexionan según la **altura** del cursor; más rim light | 4 dedos con peso = campana sobre `mouseY` en bandas desplazadas −.1 por dedo, atenuado si `|mouseX|>.2–.3`; en móvil, giroscopio | `probes/ai-section/sheet-hand-crop.jpg` (rim light visible; flexión sutil **[P]**) |
| **Zoom box "FRICTION COEFFICIENT"** | se arrastra en horizontal (±200 px) y vuelve como resorte | `x` suavizado `1−e^(−10·dt)` al soltar; `y = |x|⁴·…` (arco); textura micro con lag `1−e^(−40·dt)`; coeficiente 0.80→0.67; instrucción desaparece tras 1 s de arrastre | `probes/features-interactions/grip-release-00…05` |
| **Encryption** | "DECODE/ENCODE MESSAGE" → voltereta 3D del posavasos | `tableScene.flipCoaster()` (`COASTER_FLIP_ANIM.buf`); focus del input también voltea; el texto se graba con MSDF | `sheet-enc.jpg` |
| **Sketches naranjas** | se alejan del cursor, se enfocan y crecen 5 % cerca | distancia 1.3→.3 → `ke`; posición −10 % hacia afuera; opacidad →.6 | código `ProductSection` |
| **Granos de café** (footer) | el cursor empuja el flujo de 1 024 granos | partículas en CPU: radio .1, fuerza .25, colisiones, deriva espiral diagonal | `probes/timing-footer/footer-push-*` |
| **Cámara 3D** (todas las escenas) | parallax de mirada ±0.05 rad hacia el mouse | `1−e^(−5·dt)`; durante el scroll el seguimiento se acelera; temblor "a mano" con ruido browniano (pos .3/.25 Hz, rot .003/.25 Hz) | `cameraControls` |
| **Tarjeta de tier** (ORYZO/Pro/Pro Max) | hover y click → borde naranja con glow; la pila crece a 2/3 capas y el texto reaparece por chars | `.btn.is-dark.is-active` + opción activa +2/s (0.5 s) | `probes/features-interactions/sheet-product.jpg` |

**Patrón "flipper" (anatomía)**: cada letra = `div` relativo con clon absoluto 1 línea abajo dentro de un contenedor recortado (máscara); en hover la columna sube −100 %. Usado en nav, footer links, botones `is-flipper`, Copy URL.

### 8.5 Cursor
- **No hay cursor custom global**: `body{cursor:auto}`, `motion.json → cursor.followers = []`. **[C]**
- **Sólo en el overlay de video (desktop)**: `#video-overlay-cursor`, círculo **3.5em (47.25 px)** crema `#ffedd7` que sigue al mouse **1:1, sin suavizado** (`translate3d(x,y) translate(−50%,−50%) scale(openedRatio)`); el overlay oculta el cursor del sistema (`cursor:none`). `data-state`: sobre el video `pause`/`play` (icono oscuro al 40 % del círculo, cruce `opacity .15s ease`); fuera del video `close` (fondo `#100904` + "×" crema; click cierra); sobre los controles `scale(.2)`. En móvil no hay cursor: botón cerrar circular café 3em. `Escape` **no** cierra el overlay (el bundle no tiene handler de Escape; `after-escape.jpg`). **[C]**
- Otros cursores: `pointer` (botones, pestaña), `grab` (lupa del grip), `not-allowed` (1 caso).

### 8.6 Transiciones de página
**No aplica como tal**: una sola ruta; `routeManager` (pushState/popstate) y `Page.show(.3 s)/hide(.2 s)` sólo sirven al fade inicial de `#home.page` (opacidad 0→1, 0.3 s lineal). Equivalentes dentro de la página: (1) revelado diagonal con blur del preloader; (2) barrido diagonal a vista térmica (features, borde .2); (3) cambio de tema oscuro→crema en sustainability; (4) cambio de escena WebGL mezclando `PostProfile` (bloom, viñeta, tinte, bokeh) por ratio de scroll (`postprocessing.blendProfile`); (5) **overlay de video**: fade 0→1 en **0.5 s quadInOut** (±2/s), video `min(80%, 133.3vh)` 16:9 con `border-radius:2.5rem`, fondo `#000000e6`, marco naranja que late con `--pulse = playing·(.5 + .25(sin(2π·t/4)+1))` (periodo 4 s); intenta reproducir con volumen 1 y, si el navegador bloquea, cae a mute; (6) menú móvil `translate(101%)→0` en .5 s + blocker `#201914bf` en .18 s.

### 8.7 WebGL, 3D y shaders
- **Arquitectura**: un solo `canvas#canvas` fijo; escenas (`HeroScene`, `HandScene`, `WearableScene`, `TableScene`, `SustainabilityScene`, `StackScene`, `FooterScene`) se activan por ratio de scroll y comparten cámara, posavasos y post. `DPR = min(1.5, devicePixelRatio)`, tope de **2560×1440 px** (`USE_PIXEL_LIMIT`), `antialias:false` (AA en post), shaders precompilados en el preloader. 99 shaders compilados, todos propios (`RawShaderMaterial`/`ShaderMaterial`). **[C]**
- **Escenas**:
| Escena | Contenido | Interacción / scroll | Post (PostProfile) |
|---|---|---|---|
| **Hero** (2.5D) | Plato `hero/BASE.webp` (2240×1260; expandido 3296×1460) en cámara ortográfica; props como sprites color+alfa con sombras 2D; retícula/regla del tapete en Canvas 2D (`CanvasTexture`); posavasos 3D real; gobo `gobo_c`; resplandor verde `#546743` tras el copy | Física de props con mouse; al salir, zoom-out a 0.95 (cubicIn) con blur `|zoom−1|·100` | bloom 2, luma .2, saturación 1.5, viñeta .5→1.3, tinte `#ef009d` 1.5 % |
| **Hand** (AI) | Mano esqueletal (`hand.buf` + `hand_animation.buf`), shader con rim y halo (`u_rimColor`, `u_haloLightStrength`, `u_fingerWeights`); `coaster_hero_animation.buf`; cámara `hero_camera.buf` | Scrub r 0→5.5; dedos por mouse; **AppleEfx** r 5.5→8 | bloom 1.4 + APPLE_PROFILE (bloom 3, selectivo 1) |
| **Wearable** | Envoltorio (`condom_front/back.buf`) con animación por textura de huesos (`u_animTexture`, `u_boneCount`, `u_frameCount`) + arrugas con armónicos; "it's wearable" en MSDF 3D; marco de galería y revista en `magazineLayer` | E 0→6; texto entra desde la derecha (r 1→2, lineal) y se encoge al título (r 3.25→4.75) | bloom 1→2→1, halo .05→0 |
| **Table** (features, encryption, grip) | Escritorio, pared, pinboard + **Gaussian splats**; taza con tapa/etiqueta/humo animados con armónicos; **vista térmica**; posavasos con texto MSDF grabado; micro-vista del grip con tardígrado | `tableScene.animation` 4→10; flip; arrastre de zoom box | perfil por defecto + gobo `gobo_b` |
| **Sustainability** | Corteza `BARK.buf` que se parte; "sustainability" extruida con contorno (`sustainability_text*.buf`) que brilla; fondo que vira a crema con sombras de hojas | animación 0→3 por scroll | bloom 2.5, selectivo 1.5 |
| **Stack** (testimonies, product) | Posavasos flotante girando; pila ORYZO/PRO/PRO MAX (1–3 capas, `quartInOut`); sketches naranjas | opción activa, mouse | **bloom 6, selectivo 4, saturación 2** |
| **Footer** | **1 024 granos de café** instanciados (576 móvil), posición/rotación en `DataTexture`, "light field" | empuje del mouse | bloom 0, **bokeh** (focus .75, focal .25) |
- **Pipeline de post (orden real)** **[C]**: `TAA` (historia .8, Catmull-Rom, clamp 3×3) **o** `FXAA`/`SMAA` (`smaa-area.png`/`smaa-search.png`) → `Bokeh` (sólo con depth; calidad 0 en móvil) → **`AppleEfx`** → `magazineLayer` → `Bloom` (cadena gaussiana de 5 niveles, halo anamórfico con desplazamiento RGB, máscara interior/exterior) → **`blurBox`** → `ScreenPaintDistortion` (amount 0 en todos los perfiles → efectivamente apagado **[P]**) → `Final` (viñeta, saturación, contraste, brillo, tinte colorDodge+screen, **dither 1/255** con hash por frame). Texturas utilitarias: `brdf.png`, `LDR_RGB1_0.png` (blue noise), env maps RGBM (`env_hero/hand/table.webp`).
- **Shaders propios clave** (de `shaders-runtime.glsl`):
| # | Efecto | Uniforms | Técnica |
|---|---|---|---|
| 31 | Revelado del preloader | `u_hideRatio`, `u_maskRatio`, blue noise | máscara diagonal + blur espiral áurea (6 muestras) decreciente + tapa verde |
| 15 | **AppleEfx** (glow de borde + onda) | `u_time`, `u_amount`, `u_pulse`, `u_pulseCenter`, `u_padding` | SDF de caja de pantalla → 2 halos (`pow 3`, `pow 5`); paleta de 4 colores rotando a **−5 rad/s** (vuelta cada 1.26 s); onda desde el pulgar de la barra de scroll que refracta (offset .005 UV), 2 s (pulse +.5/s) |
| 56 | **blurBox** (vidrio esmerilado) | `u_blurRadii`, `u_colorAlphaA/B`, `u_color`, `u_boxSize`, `u_radius`, `u_outline` | SDF de rect redondeado; blur espiral áurea de 16 muestras con rotación por blue noise; tinte gradiente A→B; filo de 1.5 px iluminado arriba-izquierda |
| 5 | Screen paint (estela de fluido del mouse) | `u_drawFrom/To`, `u_pushStrength`, `u_curlScale` | SDF de segmento; advección; ruido curl; RT a 1/4 y 1/16; radio 0–100, push 25, disipaciones .8/.985/.985/.75, curl .06×1.75 |
| 8 | Gobo que se mece | `u_time`, `u_strength` | suma de senos a 1×, 2×, 3× la frecuencia por texel |
| 73/85/87/66 | **Animación por armónicos** (humo, gobo, arrugas) | `u_baseTexture`, `u_harmonics0/1Texture`, `u_harmonicsFreq` | serie de Fourier por píxel: base + Σ amp·cos(f·t+fase), f=1…5, loops comprimidos en 2–3 texturas |
| 98/83/85/89 | **Vista térmica** | `u_thermalTexture`, `u_thermalRatio` | luminancia → LUT `thermal_gradient.webp` con barrido diagonal (borde .2) |
| 43 | TAA | `u_historyTexture`, `u_historyWeight` | reproyección + Catmull-Rom + clamp |
| 62/95/70 | MSDF con pulso | `u_pixelRange`, `u_pulseRatio`, `u_glowRatio` | texto nítido a cualquier escala; brillo pulsante |
| 54/71 | Gaussian splats | `u_meansL/UTexture`, `u_quatsTexture`, `u_scalesCodebook`, `u_sh0Codebook` | decodificación SOG en GPU; ordenamiento en worker + wasm |
| 40/97 | Material del posavasos | `u_envTexture`, `u_brdfLut`, `u_goboTexture`, `u_imgBasedTexture`, `u_textMap` | PBR con env RGBM, gobo, imagen proyectada (match con el hero), texto grabado, ACES |
- **Gaussian splats**: clase `Splats` + `SplatsWorker-DSMxtdkh.js` (3 KB) + `splat_sorter_bg-BfJrILzx.wasm`; se cargan después (`preload:false`).
- **Formato `.buf`** propio (cabecera JSON + atributos empaquetados); sin glTF/Draco/KTX2.
- Receta de cada técnica en §14.

### 8.8 Tokens de easing y duración
**Easings** (funciones de Penner en el bundle; frecuencia = ocurrencias de `ease.X` en `hoisted.CRsATKbF.js`; recuento verificado ±1):
| Token | ≈ cubic-bezier | GSAP | Usos | Dónde |
|---|---|---|---|---|
| **cubicOut** | (0.33, 1, 0.68, 1) | `power2.out` | ~51 | defecto: chars, líneas, palabras; dashlines; logo, nav y props en la intro |
| **backOut** (s=1.70158) | (0.34, 1.56, 0.64, 1) | `back.out(1.7)` | ~13 | letter flip, asterisco, círculo del preloader, botones de producto, íconos, rueda "scroll", punto del marco |
| **cubicInOut** | (0.65, 0, 0.35, 1) | `power2.inOut` | ~11 | docking del logo, pestaña de scroll, escala del marco wearable |
| **expoOut** | (0.16, 1, 0.3, 1) | `expo.out` | ~9 | "Powered by AI" (pos, opacidad, blur), tagline, desc AI, "SO PORTABLE," |
| cubicIn | (0.32, 0, 0.67, 0) | `power2.in` | ~6 | salidas; zoom-out del hero |
| quartInOut | (0.76, 0, 0.24, 1) | `power3.inOut` | ~4 | pila ORYZO/PRO/PRO MAX |
| expoInOut | (0.87, 0, 0.13, 1) | `expo.inOut` | ~3 | clip de cards sociales (0.67 s), rebote de la flecha (1.75 s) |
| sineInOut | (0.37, 0, 0.63, 1) | `sine.inOut` | ~2 | pasos de la galería |
| sineOut / sineIn | (0.61,1,0.88,1) / (0.12,0,0.39,0) | `sine.out/in` | ~2 / ~2 | anillo del preloader; glow AI |
| backIn / backInOut | (0.36,0,0.66,−0.56) / (0.68,−0.6,0.32,1.6) | `back.in/inOut` | ~2 / ~2 | salida de la revista / expansión del logo |
| quadInOut | (0.45, 0, 0.55, 1) | `power1.inOut` | ~1 | fade del overlay de video |
| CSS propio | `ease-in-out` .18 s; `.25s`; `.3s ease`; `.5s`; **`cubic-bezier(.3,0,.66,−.3)` .5 s** (única curva custom del CSS del sitio) | — | — | botones, nav, glows, miniatura, menú móvil, chat |

`css-analysis.json → cubicBeziers` mezcla las curvas del CSS de Vimeo (`(.34,1.2,.64,1)`, `(.18,.89,.32,1.2)`…): ignorarlas.

**Amortiguadores exponenciales (`1−e^(−k·dt)`)**:
| k (1/s) | lerp @60 fps | 95 % en | Uso |
|---|---|---|---|
| **12** | 0.181 | 0.25 s | scroll (rueda, teclas, anclas) |
| **10** | 0.154 | 0.30 s | subrayado del nav, resorte de la zoom box, offset social, giroscopio |
| 6 | 0.095 | 0.50 s | recentrado del giroscopio |
| 5 | 0.080 | 0.60 s | mirada de cámara al mouse |
| 40 | 0.487 | 0.075 s | lag de la micro-vista de grip |

**Rampas lineales**: pestaña/barra de scroll ±3/s (0.33 s); overlay de video ±2/s (0.5 s); barra móvil ±2/s; opción de producto +2/s (0.5 s); clip social +1.5/s (0.67 s); sketches +0.75/s (1.33 s); letter flip `2+4/n` por s (≈0.36–0.41 s).

**Resortes (SecondOrderDynamics f, ζ, r)**: `default` 1.35 / .5 / 1.25 (≈16 % overshoot; mouse suavizado, props, sketches); `dragScroll` 2 / 1 / 1 (crítico); `gobo` 1 / .3 / 2 (≈37 % overshoot, mece la luz).

**Duraciones típicas**: micro-interacción CSS **.15–.3 s** (botón .18, glow .25, miniatura .3, íconos del cursor .15) · letter flip ≈.4 s · modal .5 s · fade de página .3 s · intro: preloader ≥1 s + red, revelado 1 s (barrido .5 s), entrada del DOM del hero .5→1.8 s · loops: glow AI 1.26 s/vuelta, onda 2 s, cue de scroll 1.75 s, pulso del video 4 s, dash del instructivo 1 s lineal, pulso del botón de chat 1 s · reveals por scroll en **viewports de scroll**, no segundos: títulos 1.5 vh (1 350 px), stagger entre chars .2–.4 de la ventana (.6 en sustainability), palabras .15, líneas .2.

**`@keyframes` propios (4, verificados)**: `hero-card-dot-blink` (opacidad 1→.2→1), `bikini-btn-pulse-animation` (scale .8→1→.8), `grip-instruction-wheel-dash` (`stroke-dashoffset 2→0`), `newsletter-btn-loading` (`translate(0→.25em→0)`).

### 8.9 Sonido
**No aplica**: no hay diseño sonoro. Ningún mp3/ogg/wav en `network.json → media` (sólo 2 mp4 mudos), `hero.json → capHook.audioContexts = 0`, sin botón de sonido. `AUDIO_PATH="/audios/"` y la clase `AudioItem` del loader son base de framework sin uso; el `AudioContext` del bundle pertenece al runtime wasm de Rive. Único audio: el video de Vimeo del overlay (intenta volumen 1 y, si el autoplay se bloquea, cae a mute con botón `#video-overlay__mute-btn` 2.5em `#00000080`, hover `#000000b3`). **[C]**

---

## 9. Componentes (inventario y especificaciones)

> Medidas a 1440×900 (u = 0.75 por unidad de diseño @1920).

1. **Preloader**: overlay fijo z 100, `#4b5c3d`; canvas 2D con dona vectorial; ver §8.1.
2. **Header desktop** (`header#site-header.link-header`): fijo, `left/right:45px`, `top:24px`, z 10, alto 0 (contenido absoluto). Logo SVG 94×21; `nav ul{display:flex;gap:2em}` (24 px), 4 links 12 px/1 peso 500 mayúsculas crema con patrón flipper; `#site-header-line` = `.o-dashline` 1 px bajo el activo (`margin-top:.2em`); hover: items no señalados a .5 y velo `#201914bf` (z 9); tema `.is-light` pinta logo/nav/línea `#100904`.
3. **Header móvil + menú**: logo 94×21; botón "MENU" (un `<div>`, sin rol): `position:absolute; right:0; top:-.5em; z-index:11; padding:1em 1.75em 1em 2.5em; border:1px dashed #ffedd7; border-radius:3em`, punto `.5em` a la izquierda (`:before` left 1.5em), texto 11 px, 78×35 px; activo: fondo crema, texto/punto negros, etiqueta "CLOSE". Cajón anclado a la derecha, ancho = margen + 3 columnas (**295 px** a 412), alto 100vh, fondo `#100904`, padding 20/26 px, flex columna `space-between`; 4 links a 40.65 px/1.3 mayúsculas, activo con subrayado punteado; abajo "GENERAL ENQUIRES:" (sub2 `#6c5f51`) + "HELLO@LUSION.CO" (sub1). `translate(101%)→0` en .5 s.
4. **Indicador de scroll** (`#scroll-indicator__bar`): `position:absolute; top:0; right:0; width:60px; height:200px; background:#ffedd7` (móvil 100 px de alto, sin texto), z 20, texto rotado 90° "• ORYZO-1 MODEL" (15 px/500, `#100904`, punto 7 px). Hace de thumb de scroll; `cursor:pointer`; entra con `translate3d(61px→0)`.
5. **Cue "Scroll to continue"** (`footer#site-footer`): fijo abajo a 24 px; icono 2em×1em (círculo punteado + flecha) + texto sub2 12 px, gap .7em; en el hero alineado a la columna del copy (x 927), en el resto al centro/izquierda/derecha; oculto en secciones de flujo.
6. **Tagline con punto (hero)**: punto crema .6em (`hero-card-dot-blink`) + sub1 alineado a la derecha.
7. **Tarjeta esmerilada (hero card)**: 267×310 (3 spans + 0.6 gutter), padding 18 px; header h4 mayúsculas con `flex-grow`; línea punteada margen 9.6 px; descripción body2 a la derecha; superficie blur WebGL + tinte `#FFEDD6` α≈.15 + borde 1 px. Móvil: 28 % del alto, 2 spans.
8. **Miniatura de video + overlay**: miniatura 153 px 16:9 (móvil 9:16 ≈99 px), radio 12 px, halo naranja de 2 capas, imagen `object-fit:cover` que escala 1.2, etiqueta "PLAY". Overlay: `position:fixed; z-index:99; background:#000000e6; cursor:none`, player `min(80%,133.33vh)` 16:9 radio 2.5rem (móvil `min(90%,142.2vh)`, 1.5rem, fondo `#100904`), controles `bottom:2em; right:2em`, mute 2.5em redondo, cursor propio (§8.5).
9. **Línea punteada** (`.o-dashline`): 1 px, patrón 2/2 px, `--dashline-color` invertible; `will-change:width`. Variantes: campo de encryption (3/6 px en 4 lados), marcas del slider (1 px/8 px), bordes `1px dashed` (menú, Copy URL, caja del footer, warning, marco móvil). **Ornamento de firma.**
10. **Botones** (`.btn` y variantes, CSS verificado):
| Variante | Fondo | Texto | Borde | Radio | Padding | Alto | Hover / activo |
|---|---|---|---|---|---|---|---|
| `.btn` | #ffedd7 | #100904 | 0 | 3em | 1.2em 2em | ≈41 | fondo #100904, texto crema; `transition: background-color .18s ease-in-out, color .18s` (sólo entrada) |
| `.btn.is-dark` | #382416 | #ffedd7 | 2 px `rgba(220,80,0,0)` | 3em | 1.2em 2em | 46–47 | borde **#dc5000** + `inset 0 0 .75em` (`.25s`); `.is-active` queda iluminado |
| `.btn.is-dark.is-large` (tiers) | #382416 | #ffedd7 | idem | 3em | **1.5em 3em** | 53 | idem; móvil ancho 120 px |
| `.btn.is-orange` (Send) | #dc5000 | #100904 | 0 | 3em | 1.2em 2em | ≈44 (slide escalado) | hover → crema; halo pulsante `0 0 1em #dc5000` |
| Copy URL | transparente | crema | 1 px dashed crema | 3em | 1em 0 | 26 | `.copied` → relleno naranja que se desvanece en 3 s |
| Newsletter (flecha) | transparente | crema | 0 | 0 | 0 | 33 | opacidad .7; `aria-busy` → flecha rebota |
| Mute video | `#00000080` | crema | 0 | 50 % | — | 2.5em | `#000000b3` |
| Cerrar video (móvil) | #382416 | crema | 0 | 50 % | — | 3em | #6c5f51 |
   Base común: `line-height 1.1; position:relative; text-transform:uppercase; overflow:hidden; white-space:nowrap; font-weight:500; font-size:var(--btn)`. Iconos SVG 1em (`left:-.75em; top:.2em`). Los `<button>` muestran Arial; los `<a class="btn">` sí Halyard.
11. **Enlaces de texto**: sin subrayado, mayúsculas, flipper. Enlace inline "Lusion" naranja. Sin estilos `:focus` propios; `#ui input{outline:none}`.
12. **Patrón flipper**: ver §8.4.
13. **Bloque de instrucción** ("Try to hover hand" / grip): icono de mano 2em + `.o-dashline` + etiqueta sub2, derecha, opacidad .5; variante grip: arco SVG punteado con máscara lineal + 2 puntos + mano al 50 %.
14. **Nota al pie / disclaimer**: esquina inferior derecha, línea punteada corta (.5) + sub2 2 líneas, opacidad .5 (móvil 1).
15. **Galería wearable**: marco 556×720 con borde punteado y punto; track de 8 items (`width:800%`); tiras laterales 195×252 al 50 %; banner WARNING y barra de prompt (fondo 92 % negro, unidad `--px`).
16. **Portada de revista**: componente Literata con `--px`; recuadro borde 2u, círculo 138u borde 2u, código de barras SVG.
17. **Panel de feature**: lateral 455 px (móvil: tarjeta inferior centrada + píldora superior con icono); badge 60 px (37 móvil) → tagline sub1 → body2 → dashline → h3 derecha; nota + ecuación body3 + SVG 2.5–3.8em, gap 3em (`desktop-only`).
18. **Slider de temperatura**: barra 9 px × 50vh (móvil 30vh, top 42 %) con degradado térmico; regla de marcas 4 px a la izquierda; 3 etiquetas sub2 a la derecha.
19. **Campo de encryption**: input sin borde nativo con 4 líneas punteadas absolutas (3/6 px), padding 1em 1.5em, centrado, `maxlength 10`, sin label (inaccesible); botón `.btn` con dos etiquetas apiladas Encode/Decode.
20. **Lupa (grip zoom box)**: 35vh × 17.5vh, barra superior crema 25 px con texto negro, imagen microscópica, `cursor:grab`, `user-select:none`.
21. **Tarjetas de sustainability**: grid 16 col 4+6+6; alto 6 columnas (móvil 6.5); padding .5 margen; verde `#445231`/crema o durazno `#f6e0c6`/verde; número gigante; canvas Rive.
22. **Tabla de reviews**: cabecera 3 zonas (36 px); filas flex `space-between` padding 1em 0 + dashline; rating = SVG 5 estrellas 96×15 (`gap:.5ex`) + "[ 5/5 ]"; quote 22.5 px; autor absoluto abajo; imagen 4:3 de 4 columnas. Móvil: avatar circular 55 px, quote con sangría de 1 columna, autor en fila `space-between`, cabecera central oculta.
23. **Pieza de anuncio social**: foto + titular gigante 600 crema + nota mayúsculas + recorte frontal; ancho por `aspect-ratio`; clip que se abre. Móvil: tarjetas apiladas a 100vw − 2 márgenes, título h3 mayúsculas, **marco punteado interior** (`1px dashed rgba(255,237,215,.5)`) y **barra de progreso** de segmentos (2 px, gap 4 px, inactivo `#6c5f51`, activo `#dc5000` con `flex-grow:3`, `transition: flex-grow .3s, background-color .3s`).
24. **Selector de tier + detalle**: 3 botones dark large (gap 8 px); detalle 25 %/3D/25 %; lista con viñeta doble-círculo punteado 18 px, line-height 2.5.
25. **Tabla comparativa**: `<table>` 14 col, `border-spacing:0`, celdas centradas `padding:18px 0`; filas impares con píldora `#ffedd605` radio 54 px. Oculta en móvil.
26. **Artículo tipo paper + bloque de código**: h5 categoría (crema 50 %, 600) + body2; spans naranjas; `pre` DM Mono sobre crema 11 %, padding 1.5em, `pre-wrap`.
27. **Footer**: logo L de bloques, h2 de 2 párrafos (2.º a la derecha), botón lusion.co, caja "Built by Lusion" (borde punteado 20 %, padding = gutter, gap .5em), newsletter (label sub2 .6, input 3em con dashline inferior, botón flecha 2.5em, mensaje `aria-live` sub2 que pasa a `#ff6b6b` en error; `transition:color .2s`), contacto (gap 3em), redes (gap 1em), legales (gap 3em), descargo a la derecha al 60 %.
28. **Etiquetas, ratings, contadores**: "New" (h5 15 px/600 `#dc5000`, `margin:1em 0`); ratings entre corchetes "[ 5/5 ]", "[ 4.9/5 ]", "Custom reviews [ 364 ]"; badge WARNING (borde punteado 40 %, triángulo 48u + h5 28u); odómetro del "25"; "FRICTION COEFFICIENT (EST): 0.80" y leyenda "T = 10 / 1 / 0.1".
29. **Lo que NO tiene**: banner de cookies, toggle de sonido, selector de idioma, cursor global, marquee, formulario de contacto, carrito/waitlist activos.

---

## 10. Responsive y móvil

### 10.1 Sistema
Corte único **767.98 px**; grid de **4 columnas**; unidad tipográfica `100vw/375`; margen 16 px @375 (17.58 @412), filas 5 px, padY 20 px. Viewport `width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no` (zoom bloqueado; además `gesturestart/change/end` con `preventDefault`). `body{touch-action:none; overscroll-behavior:none}`. `html.is-mobile` / `is-desktop` por detección JS. **[C]**

### 10.2 Qué cambia por sección (`sheet-mobile.jpg`, `probes/mob-rest/m-y*.jpg`, `probes/edit/mobA.jpg`, `mobB.jpg`)
| Sección | Desktop | Móvil |
|---|---|---|
| Header | logo + nav de 4 | logo + píldora MENU → cajón derecho 295 px (`mobile-menu-*`) |
| Hero | logo izquierda, copy col 11–15, tarjeta abajo-izq, video 16:9 | apilado: tagline a la derecha, ORYZO a todo el ancho (≈385 px), copy sangrado 1.5 col, posavasos al centro, tarjeta 2 col × 28 % alto, **video vertical 9:16**, cue con icono a la derecha |
| AI pre | fila h2 / 3D / body1 | h2 arriba-izq (top 20 %), body1 abajo-der (top 85 %) |
| AI title | 1 línea centrada | **2 líneas a la izquierda** "Powered / by AI*" a 105 px, "ORYZO-1" a la derecha; "hover hand" eliminado; "AI fills…" abajo-izq; sin blur por char |
| Wearable | título izq, marco central, tiras de miniaturas | columna centrada: título arriba, marco de 330×427 (80vw o 48vh), **sin miniaturas** |
| Features | panel lateral 455 px | **píldora** con icono + tagline arriba al centro, tarjeta inferior centrada (h3 + body2 centrado), sin notas/ecuaciones, slider 30vh |
| Encryption / Grip | centrados | centrados, `justify-content:flex-start`, campo con margin-top 2em |
| Sustainability | 3 tarjetas en fila | apiladas a 100 % (gap 1em, alto 6.5 col), "sustainability" ≈ ancho completo |
| Testimonios | tabla 2 zonas | lista: estrellas y rating en extremos, **avatar 55 px**, quote 30.8 px con sangría, cabecera central oculta |
| Social | tira horizontal sticky | tarjetas apiladas con **barrido vertical**, marco punteado interior, **barra de progreso** segmentada abajo-der, títulos h3 mayúsculas arriba-izq; sin recortes `_cover` |
| Producto | botones centrados, detalle 3 zonas, compare | 3 botones en fila (120×49), detalle centrado (h3 + body2), **atributos y tabla ocultos** |
| Open weight | 531 px | 4 columnas, título SVG 40 px, botones en 2 filas |
| Footer | grid 16 col | una columna: L centrada, h2 33 px (2.º párrafo a la derecha), lusion.co centrado, caja Built by Lusion a ancho completo, newsletter, contactos sub1, redes y legales en lista, descargo al final |

### 10.3 Tipografía a 412
h1 105.5 · h2 41.7 · menú 40.7 · "it's wearable" 35.2 · footer h2 33.4 · quote 30.8 · h3 28.6 · body1 19.8 · h4 / sub1 / body2 17.6 · hero card header 16.5 · h5 / body3 15.4 · sub2 13.2 · btn 11 px.

### 10.4 Movimiento y WebGL en móvil
- Scroll virtual con inercia propia (§8.2); sin hovers (la mano y los props se desactivan: `useProps = !isMobile`); cámara por **giroscopio** (`DeviceOrientationControls`, slerp 10/s, recentrado 6/s; en iOS pide permiso al primer toque — se usa `deviceorientation`, no `devicemotion`); los dedos de la mano también responden al giroscopio.
- Más ligero: texturas `_MOBILE` (`BASE_HARMONICS_0_MOBILE.png`…), **576 granos** (vs 1 024), bokeh calidad 0, sin blur del copy (`u_blurRatio=0`), DPR ≤1.5, tope de píxeles; filtro blur por char desactivado.
- Barra de scroll 100 px y sólo visible mientras hay scroll (se apaga 0.5 s después, ±2/s). Preloader con radio ×0.72.
- **Verificado en capturas**: `mobile-intro-*` (mismo preloader), `mobile-menu-0250ms/1150ms` (cajón a la derecha, resto velado), `m-y36000…` (sustainability), `m-y47400…49300` (cards sociales con marco punteado y progreso).

### 10.5 Gestos
Los hovers no tienen equivalente táctil; el grip conserva el arrastre. **[P]** comportamiento táctil real del 3D sin comprobar en dispositivo.

---

## 11. Páginas interiores

**No aplica**: el sitio es una sola URL (`/`). `sitemap.xml` sólo contiene la home (lastmod 2026-03-18); `links.json` e `inner-pages.json` vacíos; no existen `sheet-transition`, `sheet-inner1/2`. Las salidas son externas (GitHub `paper.pdf`/`checkpoints`/repo, PDFs legales en el mismo dominio, lusion.co, redes) y el **overlay de video** (modal Vimeo) hace de única "pantalla" secundaria. Plantillas implícitas dentro de la home que funcionan como subpáginas: la tabla de specs (página de producto Apple), el bloque open weight (model card / paper) y el footer (contacto).

---

## 12. Stack técnico y arquitectura front

| Tecnología | Evidencia (archivo → hallazgo) | Confianza |
|---|---|---|
| **Astro** (build estático, 1 página) | `raw.html`: `/_astro/index.TL6TuoJb.css` + `<script type="module" src="/_astro/hoisted.CRsATKbF.js">`; `hero.json → fw` no lo detecta (falso negativo: sin islands). Versión de Astro NV | C (versión NV) |
| **Render** | HTML completo servido (71 KB, con todo el copy); un solo script módulo; sin hidratación | C |
| **Motor propio de Lusion** | clases `ScrollManager extends ScrollPane`, `Preloader`, `LetterFlippers`, `SiteHeader`, `HomePage extends Page`, 12 `…Section extends Section` (Hero, Ai, Wearable, Features, Encryption, Grip, Sustainability, Testimonies, Social, Product, OpenWeight, Footer), `SecondOrderDynamics`, `Tween`; bucle rAF único | C |
| **Scroll propio** | `wheelEaseCoeff=12`, `clamp(−200,200)`, `frictionCoeffFrom=2.1/To=1.9`, `wheel` no pasivo; `scroll.json → lenisClass:false` | C |
| **three.js r178 "modified by Lusion"** | `REVISION="178 - modified by Lusion"`; `canvas#canvas[data-engine=…]`; WebGL2 `{antialias:false, alpha:false, xrCompatible:true}` | C |
| **Post y shaders propios** | 99 shaders runtime (`shaders-runtime.glsl`), sin `EffectComposer` de pmndrs; TAA/FXAA/SMAA, bokeh, bloom, AppleEfx, blurBox, final | C |
| **Gaussian splats** | `props.sog` 3.0 MB, `table_reflection.sog` 475 KB, `SplatsWorker-DSMxtdkh.js`, `splat_sorter_bg-BfJrILzx.wasm` | C |
| **Formato `.buf`** | `BufItem`; `network.json → models: []` (sin glTF/Draco/KTX2) | C |
| **MSDF** | `/fonts/msdf/Inter.webp` + `Inter.json` | C |
| **GSAP SplitText 3.14.2 (standalone)** | comentario de licencia `SplitText 3.14.2` en el bundle; 0 coincidencias de `gsap.to`/`timeline`/`ScrollTrigger`; `SplitText.create(el,{type:"lines,chars",autoSplit:false,mask:"chars"})` | C |
| **Rive** `@rive-app/canvas@2.37.0` | `network.json`: `unpkg.com/@rive-app/canvas@2.37.0/rive.wasm`; `/rive/oryzo.riv` 59 KB; artboards `harvesting` y `text` | C |
| **Vimeo Player SDK v2.30.3** + iframe | `v2.30.3` en el bundle; `player.vimeo.com/video/1174820580` (player 4.46.165) | C |
| **Canvas 2D** | preloader, marco wearable, Bézier features, retícula del tapete (CanvasTexture) | C |
| **Fuentes** | Typekit `pmn6ngx` (Halyard Display/Text Variable), self-hosted Literata y DM Mono | C |
| **Hosting** | Cloudflare (hosts: `static.cloudflareinsights.com`, `cloudflareinsights.com`); B reportó `server: cloudflare` y `cf-cache-status: HIT` vía `curl -I`, que **no pude reproducir** (el `curl` se colgó en esta sesión) y no está en `extra/`. Cloudflare Pages es **[P]** | P |
| **Analítica** | Cloudflare Web Analytics (`beacon.min.js`, `cdn-cgi/rum`); sin GA/GTM | C |
| **CMS** | ninguno detectado (contenido fijo en HTML) | P |
| **Loader** | `quickLoader` propio con porcentaje; `compileAsync` de shaders (2 ocurrencias) | C |

**Falsos positivos descartados** (de `summary.json → libs` / `js-analysis.json`): **Contentful** (cadena dentro del beacon de Cloudflare) · **postprocessing (pmndrs)** (objeto propio `postprocessing`; no hay `EffectComposer`) · **GSAP core** (sólo SplitText; sin `gsap.to`) · **jQuery** (sólo el chequeo `window.jQuery` del SDK de Vimeo) · **React / Preact / hls.js / IntersectionObserver** (viven en `f.vimeocdn.com/.../vendor.module.js` y `player.module.js`, dentro del iframe de Vimeo; las 2 coincidencias de IntersectionObserver en el bundle principal pertenecen al SDK de Vimeo empaquetado **[P]**) · **WebAudio** (`AudioContext` en el glue wasm de Rive y en Vimeo; `audioContexts: 0`) · **devicemotion** (no se usa; sí `deviceorientation`) · **Lenis / Locomotive / ScrollTrigger / Barba** (ausentes).

---

## 13. Rendimiento, accesibilidad y SEO

### 13.1 Rendimiento (`network.json`, 1440×900)
- **142 requests, ≈15 MB** (`transferKB 15052`), DOMContentLoaded **1.59 s**, load **6.6 s** (sondeo `timing-footer`: 4.9 s). Por tipo: 128 imágenes, 33 xhr, 11 scripts, 7 fetch, 4 css, 3 fuentes, 4 media.
- **JS**: bundle principal **1 097 812 B** (three.js, motor, SplitText, Vimeo SDK, glue de Rive); player de Vimeo 235 KB + vendor 94 KB + challenge 70 KB; Google Cast ≈28 KB; beacon de Cloudflare 31 KB; `rive.wasm` por unpkg; `SplatsWorker` 3 KB + wasm.
- **Pesos grandes**: `props.sog` 3.0 MB; `yoga.mp4` 3.8 MB y `bite.mp4` 2.5 MB (se piden temprano aunque la galería está a ~12 000 px **[P]**); `DESK.webp` 730 KB + `DESK_HD.webp` 654 KB; `PINBOARD.buf` 523 KB; `bark.webp` 507 KB; `table_reflection.sog` 475 KB; `COFFEE/COVER.buf` 441 KB; `condom_anim.webp` 413 KB; `condom_front.buf` 411 KB; `hero/BASE.webp` 411 KB; `water_bear.buf` 410 KB; `LABEL.buf` 405 KB; `hand.buf` 372 KB. Fuentes 340 KB.
- **Estrategia de carga**: el preloader espera todo lo registrado en `preInit` (mallas, texturas, MSDF, Rive) + compilación de shaders → arranque largo, sin tirones después; splats `preload:false`; imágenes lazy → eager una por frame.
- **Coste en main thread**: escritura masiva de estilos inline por carácter (~10 000 mutaciones en `capScroll`, 1 482 `filter:blur`), mitigada con `visibility:hidden` en secciones inactivas, caché de rects (`ScrollDomRange`) y redibujo de canvas 2D sólo si cambia el ratio.
- **GPU**: splats, TAA, bloom de 5 niveles, 16 muestras de blur por panel; en el Intel HD 620 de la captura ≈12 fps. Consola: 3 avisos (1 `web-share`, 2 "GPU stall due to ReadPixels"), **0 errores** (`console.json`, `errors.json`).

### 13.2 SEO
`lang="en"`, `<title>ORYZO AI</title>`, description "A physical product, reimagined for the AI era…", `robots: index, follow`, canonical, OG completo (`og_image.png`, `site_name`, `type website`) + Twitter `summary_large_image`, manifest de plantilla sin personalizar. **Sin JSON-LD**; `robots.txt` sin contenido útil (el archivo capturado en `extra/robots.txt` mide 0 bytes: 404 o vacío **[P]**); sitemap con 1 URL. Mucho contenido vive sólo en WebGL (palabra "sustainability", wordmark del hero, bocetos).

### 13.3 Semántica y accesibilidad
- **Landmarks**: `<header>`, `<nav>` (sólo desktop), `<footer id="site-footer">` (sólo contiene el cue de scroll; el footer real es un `div#footer`), **sin `<main>`**, sin `<section>` (son `div.section`), una `<table>` sin `<caption>`/`scope`.
- **Headings**: primer heading es un h4; único h1 "Powered by AI*" tercero en DOM; saltos de nivel; headings usados por tamaño visual; el h2 de sustainability está `visibility:hidden`.
- **Bien**: SplitText añade `aria-label` al contenedor y `aria-hidden` a las letras; newsletter con `<label>`, `aria-required`, `aria-describedby` y mensaje `aria-live`; `role="region"` + `aria-labelledby` en el bloque de email; teclado puede hacer scroll.
- **Mal**: botón de menú móvil es un `div` (sin rol, sin `aria-expanded`, no enfocable); el logo-enlace sin nombre accesible; input de encryption sin label; botones mute/cerrar del video sin `aria-label`; **17 de 18 `<img>` del HTML del servidor sin `alt`** (38 de 39 en el DOM renderizado); `#ui input{outline:none}` y ningún `:focus`/`:focus-visible` propio; **sin `prefers-reduced-motion`** (0 en CSS y bundle propio; las 5 reglas de `css-analysis.json` son de Vimeo); **zoom bloqueado** (`user-scalable=no`, falla WCAG 1.4.4); texto mínimo 7.5 px ("Copy URL") y 9.6 px ("PLAY"), nav a 6.4 px a 768 px; contraste del caption del menú móvil 3.19:1.
- **Para una skill derivada**: añadir modo reducido (estados finales en lugar de scrub, sin blur por char ni glow AI, scroll nativo), `font: inherit` en controles, `alt`, `:focus-visible`, `<main>`, pinch-zoom.

---

## 14. Cómo replicarlo (receta paso a paso)

### 14.1 Stack recomendado
- **Fiel**: Astro (o Vite) estático + three.js (WebGL2) con escenas propias + post-proceso propio (o `postprocessing` de pmndrs como sustituto: bloom, bokeh, SMAA) + **GSAP SplitText** (gratuito desde GSAP 3.13) sólo para partir texto + Rive para ilustraciones animadas + Canvas 2D para preloader/Bézier. Animaciones de cámara/objetos horneadas en Blender y exportadas a un formato binario simple (glTF con animación es el sustituto razonable; el original usa `.buf` propio).
- **Versión pragmática (complejidad 3)**: Vite/Next + R3F o three.js plano con **un solo canvas fijo**, 3–4 escenas (hero, hand/wearable, table, stack), Lenis (`lerp:0.18`) en lugar del scroll propio, SplitText para reveals y CSS puro para botones/dashlines.
- **Sin WebGL (complejidad 2)**: fotos/renders pre-hechos con `position:sticky`, SplitText, el sistema tipográfico/grid de este documento y vídeos cortos de la escena 3D.

### 14.2 Estructura de proyecto
```
src/
  pages/index.astro            # HTML completo con todo el copy (SSG)
  styles/tokens.css            # §15 (grid, unidad de pantalla, colores)
  styles/base.css              # html, botones, dashline, flipper
  engine/loop.js               # rAF único, dt = min(dt, 1/20)
  engine/scroll.js             # scroll suave propio (o Lenis)
  engine/math.js               # fit, clamp, easings, damp, spring
  engine/sections/*.js         # una clase por sección (progreso r en viewports)
  gl/app.js, post/*.js, scenes/*.js, shaders/*.glsl
  ui/split.js, ui/flipper.js, ui/header.js, ui/preloader.js
public/{models,textures,splats,fonts,rive,images}
```

### 14.3 Orden de construcción
1. **Tokens y grid** (§15): `--vh` por JS, `--screen-unit`, `--grid-span-N`, escala tipográfica, paleta. Verificar h1 = 123 px a 1440.
2. **HTML semántico completo** con el copy y `aria-label`; arreglar lo que el original no hace (`<main>`, `alt`, `:focus-visible`, `font: inherit`).
3. **Secciones como escenarios**: `.stage{height:calc(var(--len)*100lvh)}` + `.stage__inner{position:fixed;inset:0;visibility:hidden}` y el cálculo de progreso `r` (viewports).
4. **Motor**: bucle, scroll suave, `fit`, easings. Probar el reveal del h1 con blur por char.
5. **Componentes CSS**: dashline, botones (`.btn`, `.is-dark`, `.is-orange`), flipper, header con blocker, cajón móvil, tabla de reviews, tabla comparativa, footer.
6. **Canvas fijo y escena hero**; luego post (bloom + viñeta + dither); luego escenas por scroll (mano, wearable, table, stack, footer).
7. **Efectos de firma**: preloader vectorial + barrido diagonal, glow de borde "AI", vidrio esmerilado, vista térmica, galería horizontal con clip.
8. **Móvil**: grid de 4 col, giroscopio, versiones `_MOBILE` de texturas, menos partículas.
9. **Pulido**: compilar shaders en el preloader (un material por frame), lazy→eager escalonado, modo `prefers-reduced-motion`.

### 14.4 Snippets originales

**a) Tokens de retícula y unidad fluida (CSS)**
```css
:root{
  --vh:1vh;                                   /* JS: documentElement.style.setProperty('--vh', innerHeight/100+'px') */
  --pad-x:3.125vw; --inner:calc(100vw - var(--pad-x)*2);
  --gut:calc(var(--inner)/75); --col:calc(var(--gut)*3.75); --span:calc(var(--col) + var(--gut));
  --row:calc(var(--pad-x)*8/60); --pad-y:calc(var(--row)*4);
  --u:min(calc(var(--inner)/1800), calc(var(--vh)*100/1024*1.25));      /* 1 px de diseño @1920 */
}
@media (max-width:767.98px){
  :root{--pad-x:calc(16*100vw/375); --inner:calc(100vw - var(--pad-x)*2);
        --gut:calc(var(--inner)/18); --row:5px; --u:calc(var(--inner)/343);}
}
.t-h1{font:500 calc(164*var(--u))/.9 var(--sans);letter-spacing:-.018em}
.t-h2{font:500 calc(68*var(--u))/.9 var(--sans);text-transform:uppercase}
.t-body1{font:400 calc(38*var(--u))/1.263 var(--sans)}
.t-sub2{font:500 calc(16*var(--u))/1.09 var(--sans);text-transform:uppercase}
button,input{font:inherit}                    /* el original no lo hace → Arial */
.place{position:absolute;left:calc(var(--pad-x) + var(--span)*10 + var(--col)*.4);width:calc(var(--span)*5 + var(--col)*.5)}
```

**b) Dashline, botón, flipper (CSS)**
```css
.dash{height:1px;background:repeating-linear-gradient(90deg,var(--dash,#ffedd7) 0 2px,#ffedd700 0 4px)}
.pill{font:500 calc(16*var(--u))/1.1 var(--sans);text-transform:uppercase;padding:1.2em 2em;border:0;border-radius:3em;
  background:#ffedd7;color:#100904}
.pill:hover{background:#100904;color:#ffedd7;transition:background-color .18s ease-in-out,color .18s}  /* sale instantáneo, como el original */
.pill--dark{background:#382416;color:#ffedd7;border:2px solid rgb(220 80 0/0);position:relative;transition:border-color .25s}
.pill--dark::before{content:"";position:absolute;inset:0;border-radius:2em;box-shadow:inset 0 0 .75em rgb(220 80 0/0);transition:box-shadow .25s}
.pill--dark:hover,.pill--dark.is-active{border-color:#dc5000}
.pill--dark:hover::before,.pill--dark.is-active::before{box-shadow:inset 0 0 .75em #dc5000}
nav:hover li{opacity:.5} nav li{transition:opacity .18s} nav li:hover,nav li.is-active{opacity:1}
```

**c) Motor: scroll suave propio + `fit` + reveal por carácter con blur (JS)**
```js
const clamp01=v=>v<0?0:v>1?1:v;
const fit=(v,a,b,c,d,e)=>{let t=clamp01((v-a)/(b-a)); if(e)t=e(t); return c+(d-c)*t;};
export const E={
  cubicOut:t=>1-(1-t)**3, expoOut:t=>t===1?1:1-2**(-10*t),
  cubicInOut:t=>t<.5?4*t**3:1-(-2*t+2)**3/2,
  backOut:t=>{const s=1.70158,u=t-1;return u*u*((s+1)*u+s)+1},
  sineInOut:t=>.5-.5*Math.cos(Math.PI*t),
  expoInOut:t=>t<=0?0:t>=1?1:t<.5?2**(20*t-10)/2:(2-2**(-20*t+10))/2,
};
const sc={target:0,y:0,written:-1,k:12,
  max:()=>document.documentElement.scrollHeight-innerHeight,
  init(){history.scrollRestoration='manual';this.target=this.y=scrollY;
    addEventListener('wheel',e=>{e.preventDefault();
      const m=e.deltaMode===1?40:e.deltaMode===2?innerHeight:1;
      this.target=Math.max(0,Math.min(this.max(),this.target+Math.max(-200,Math.min(200,e.deltaY*m))));},{passive:false});
    addEventListener('scroll',()=>{if(Math.abs(scrollY-this.written)>1)this.target=this.y=scrollY},{passive:true});},
  update(dt){const d=this.target-this.y;
    this.y=Math.abs(d)<.1?this.target:this.y+d*(1-Math.exp(-this.k*dt));
    if(Math.abs(this.y-this.written)>.1){this.written=this.y;scrollTo({top:this.y,behavior:'instant'});}}};
const progress=(el,y,vh)=>(y+vh-el.offsetTop)/vh;           // en viewports

// "Powered by AI*": chars con blur→nitidez, el último (asterisco) hace pop
import {SplitText} from 'gsap/SplitText';
const split=SplitText.create('#ai-title',{type:'chars',autoSplit:false});
function updateTitle(r,mobile){
  const show=fit(r,3.5,5,0,1),hide=fit(r,7.5,8,0,1),n=split.chars.length;
  split.chars.forEach((c,i)=>{const k=i/(n-1);
    c.style.transform=i===n-1?`scale(${fit(show,.6,1,0,1,E.backOut)})`
      :`translate3d(${fit(show,.3*k,.3*k+.6,.25,0,E.expoOut)}ex,0,0)`;
    c.style.opacity=fit(show,.3*k,.3*k+.4,0,1,E.expoOut)*fit(hide,.2*k,.2*k+.8,1,0);
    c.style.filter=mobile?'none':`blur(${fit(show,.3*k,.3*k+.4,.1,0,E.expoOut)}em)`;});
}
let last=performance.now(); sc.init();
(function loop(now){requestAnimationFrame(loop);
  const dt=Math.min((now-last)/1000,1/20);last=now; sc.update(dt);
  document.querySelectorAll('.stage').forEach(s=>{const r=progress(s,sc.y,innerHeight),len=+getComputedStyle(s).getPropertyValue('--len');
    s.firstElementChild.style.visibility=r>0&&r<len+1?'visible':'hidden';});
  updateTitle(progress(document.getElementById('ai'),sc.y,innerHeight),innerWidth<768);})(last);
```
Alternativa con librería: `new Lenis({lerp:0.18, smoothWheel:true})` y leer `lenis.scroll`.

**d) Letter flipper sensible a la dirección del mouse (JS)**
```js
const clamp=v=>Math.max(0,Math.min(1,v));
const flippers=[...document.querySelectorAll('.flip')].map(el=>{
  const {chars}=SplitText.create(el,{type:'chars',mask:'chars',autoSplit:false});
  chars.forEach(c=>{const g=document.createElement('span');g.textContent=c.textContent;
    g.style.cssText='position:absolute;left:0;top:100%';c.style.position='relative';c.appendChild(g);});
  const f={chars,p:0,on:false,dir:1,speed:2+4/chars.length};
  el.addEventListener('pointerenter',e=>{f.on=true;f.dir=e.movementX<0?-1:1});
  el.addEventListener('pointerleave',()=>f.on=false);return f;});
export const tickFlip=dt=>flippers.forEach(f=>{
  const p=clamp(f.p+(f.on?1:-1)*f.speed*dt); if(p===f.p)return; f.p=p; const n=f.chars.length;
  f.chars.forEach((c,i)=>{let k=n>1?i/(n-1):0; if(f.dir<0)k=1-k;
    c.style.transform=`translate3d(0,${-100*E.backOut(clamp((p-k*.4)/.6))}%,0)`;});});
```

**e) Preloader vectorial (Canvas 2D)** — pastel de progreso + círculos punteados + handles Bézier; `R = .21·vh`; al terminar el anillo interior crece a `.869R` mientras el WebGL se revela.
```js
const ctx=cv.getContext('2d'),K=.5523;
function drawPre(tPre,shown,startT){            // shown 0→1 (progreso), startT 0→1 (arranque)
  const W=innerWidth,H=innerHeight; cv.width=W; cv.height=H; ctx.translate(W/2,H/2);
  const R=H*.21*fit(tPre,.2,.7,.2,1,E.backOut);
  const r=R*fit(startT,0,.3,.46,.869,t=>Math.sin(t*Math.PI/2))*fit(tPre,.2,.9,.2,1,E.backOut), fade=1-startT;
  ctx.globalAlpha=fade*fit(tPre,.5,1,0,1); ctx.fillStyle='rgba(255,237,215,.5)';
  ctx.beginPath(); ctx.arc(0,0,R,-Math.PI/2,-Math.PI/2+6.2832*shown);
  ctx.arc(0,0,r,-Math.PI/2+6.2832*shown,-Math.PI/2,true); ctx.fill();
  ctx.globalAlpha=fade; ctx.strokeStyle='#ffedd7'; ctx.lineWidth=1.5;
  for(const rad of [R,r]){const d=rad*6.2832/300; ctx.setLineDash([d,d]); ctx.lineDashOffset=-performance.now()*.02;
    ctx.beginPath(); ctx.arc(0,0,rad,0,6.2832); ctx.stroke();}
  ctx.setLineDash([]); ctx.strokeStyle=ctx.fillStyle='#FF8539';
  for(let q=0;q<4;q++){ctx.save();ctx.rotate(q*Math.PI/2);
    for(const [rad,dot] of [[R,5*H/1080],[r,3*H/1080]]){const h=rad*K;
      ctx.beginPath();ctx.moveTo(rad,-h);ctx.lineTo(rad,h);ctx.stroke();
      ctx.beginPath();ctx.arc(rad,-h,dot,0,7);ctx.arc(rad,h,dot,0,7);ctx.fill();ctx.fillRect(rad-dot,-dot,dot*2,dot*2);}
    ctx.restore();}
}
```
CSS: `#preloader{position:fixed;inset:0;z-index:100;background:#4b5c3d}` y `.is-ready #preloader{background:transparent}`. Truco narrativo: `R = .21·vh` debe coincidir con el radio proyectado del objeto 3D.

**f) Revelado diagonal con desenfoque decreciente (GLSL, post)**
```glsl
precision highp float;
uniform sampler2D uScene; uniform vec2 uRes; uniform float uWipe, uFocus; uniform vec3 uCover; // uCover en lineal (#4b5c3d)
varying vec2 vUv;
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
vec3 blur(vec2 uv,float px){vec3 s=vec3(0.);float a=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)*6.2832;
  for(int i=0;i<8;i++){float r=sqrt((float(i)+.5)/8.)*px;s+=lin(texture2D(uScene,uv+vec2(cos(a),sin(a))*r/uRes).rgb);a+=2.39996;}return s/8.;}
void main(){
  float tilt=uRes.x/uRes.y*.2,len=1.+tilt,soft=.6,d=vUv.y+vUv.x*tilt;
  float m=smoothstep(0.,soft,uWipe*(len+soft)-d);
  float px=pow(1.-d/len,2.)*50.*(uRes.y/1080.)*(1.-uFocus);
  gl_FragColor=vec4(pow(mix(uCover,blur(vUv,px),m),vec3(1./2.2)),1.);
}
```
Con `uWipe = fit(t,0,.5)` y `uFocus = fit(t,0,1)` (t = segundos tras acabar la carga). Sin WebGL: `clip-path: polygon()` diagonal + `filter: blur()` decreciente.

**g) Glow de borde "AI" con onda (GLSL + fallback CSS)**
```glsl
uniform sampler2D uScene; uniform vec2 uRes,uOrigin; uniform float uTime,uAmount,uPulse,uEdge; varying vec2 vUv; // uEdge≈40 px
float sdBox(vec2 p,vec2 b){vec2 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,q.y),0.);}
vec3 ramp(float t){return mix(mix(vec3(1.,.1,.8),vec3(.4,.3,1.),smoothstep(0.,.33,t)),mix(vec3(.2,.95,1.),vec3(1.,.25,.45),smoothstep(.66,1.,t)),smoothstep(.33,.66,t));}
void main(){
  vec2 asp=vec2(uRes.x/uRes.y,1.),w=(vUv-uOrigin)*asp;
  float front=uPulse*2.5-length(w), ring=smoothstep(0.,.2,front)*smoothstep(.45,.2,front)*uAmount;
  vec3 col=pow(texture2D(uScene,vUv-normalize(w+1e-4)*ring*.005).rgb,vec3(2.2));
  float inside=-sdBox((vUv-.5)*uRes,uRes*.5), glow=exp(-inside/uEdge)+.35*exp(-inside/(uEdge*3.));
  float ang=atan(vUv.y-.5,vUv.x-.5)/6.2832+.5-uTime*5./6.2832;       // gira a −5 rad/s
  vec3 g=ramp(fract(ang)); g=g*g*g*2.; col+=uAmount*g*glow+ring*.06*g;
  gl_FragColor=vec4(pow(min(col,1.),vec3(1./2.2)),1.);}
```
```css
@property --a{syntax:'<angle>';inherits:false;initial-value:0deg}
.ai-glow{position:fixed;inset:0;pointer-events:none;opacity:var(--amt,0);transition:opacity .4s}
.ai-glow::before{content:"";position:absolute;inset:-24px;border-radius:48px;padding:36px;
  background:conic-gradient(from var(--a),#ff1fd0,#5a4bff,#22f0ff,#ff3f73,#ff1fd0);
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;
  mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);filter:blur(28px);animation:spin 1.26s linear infinite}
@keyframes spin{to{--a:-360deg}}
```

**h) Panel de vidrio esmerilado (GLSL) + fallback CSS**
```glsl
uniform sampler2D uScene; uniform vec2 uRes; uniform vec4 uRect; // px, origen abajo-izq
uniform float uRadius,uBlurA,uBlurB,uTintA,uTintB; uniform vec3 uTint;
float sdRound(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return min(max(q.x,q.y),0.)+length(max(q,0.))-r;}
vec3 goldenBlur(vec2 uv,float px); // espiral áurea, 16 muestras (ver f)
void main(){
  vec2 l=gl_FragCoord.xy-uRect.xy; float sd=sdRound(l-uRect.zw*.5,uRect.zw*.5,uRadius), ins=smoothstep(1.5,0.,sd);
  float k=clamp(l.x/uRect.z,0.,1.);
  vec3 c=goldenBlur(gl_FragCoord.xy/uRes,mix(uBlurA,uBlurB,k)*uRes.y*ins);
  c=mix(c,uTint,mix(uTintA,uTintB,k)*ins);
  vec2 n=l/uRect.zw; c+=smoothstep(-1.5,0.,sd)*ins*clamp(1.-(n.x+1.-n.y)*.5,0.,1.)*max(uTintA,uTintB); // filo arriba-izq
  gl_FragColor=vec4(c,1.);}
```
Valores del sitio: tinte `#FFEDD6` (hero) o `#687952` (features/encryption), alfa .15, blur .08 del alto (.02 en encryption), el lado A entra antes que el B. Fallback: `backdrop-filter:blur(12px); background:linear-gradient(90deg,rgb(255 237 214/.15),rgb(255 237 214/.05)); box-shadow:inset 1px 1px 0 rgb(255 237 214/.25)`.

**i) Galería horizontal sticky con clip expoInOut + parallax interno (HTML/CSS/JS)**
```css
.hs{position:relative}.hs__pin{position:sticky;top:0;height:100vh;overflow:hidden}
.hs__track{display:flex;gap:16px;height:80%;margin-top:10vh;will-change:transform}
.card__clip{width:0;height:100%;overflow:hidden}.card__bg{will-change:transform}
```
```js
function measure(){move=track.scrollWidth-innerWidth; sec.style.height=`${move+innerHeight}px`;
  cards.forEach(c=>{c._from=c.offsetLeft-innerWidth;c._to=c.offsetLeft+c.offsetWidth;c._par=200/1080*c.offsetHeight;});}
function update(y,dt){const r=(y+innerHeight-sec.offsetTop)/innerHeight;
  clip=r<0?0:(r>.4?Math.min(1,clip+dt*1.5):clip);                           // 0.67 s
  const x=Math.max(0,Math.min(move,(r-1)*innerHeight));
  track.style.transform=`translate3d(${-x}px,0,0)`;
  cards.forEach(c=>{c.firstElementChild.style.width=E.expoInOut(clip)*100+'%';
    c.querySelector('.card__bg').style.transform=`translate3d(${fit(x,c._from,c._to,-c._par,0)}px,0,0)`;});}
```

**j) Galería con cuasi-snap y slide rotado**
```js
const raw=fit(r,5.5,10.75,0,7);
const idx=Math.floor(raw)+fit(raw%1,.1,.9,0,1,E.sineInOut);          // 10 % de pausa en cada extremo
frame.style.transform=`translate3d(${-idx*slideW}px,0,0)`;
slides.forEach((s,i)=>{const show=clamp01(idx-i+1),hide=clamp01(idx-i);
  s.firstElementChild.style.transform=`rotate(${-10*(1-show)-10*hide}deg) scale(${1.2-.2*show+.2*hide})`;});
```

**k) Logo gigante que se acopla al header (JS)** — un solo SVG: `#hero-logo-ref` reserva el hueco (632×136) y el logo del header (`position:absolute; transform-origin:0 .03em`) se dimensiona a ese tamaño y, con `k = fit(fit(scrollY,0,vh*.5,1,0),0,.5,0,1,E.cubicInOut)`, interpola escala `94/big.width → 1` y traslación hacia su posición de header (sin crossfade entre dos logos).

**l) Animación en loop comprimida en armónicos (GLSL)** — humo, gobo y arrugas: por píxel, `v = base + Σ amp_f·cos(f·t + (fase−.5)·2π)` con f = 1…3 leídos de 2–3 texturas; se genera offline con FFT del loop.
```glsl
float harm(float a,float ph,float f){return a*cos(uTime*f+(ph-.5)*6.2832);}
vec3 b=texture2D(uBase,vUv).rgb; vec4 h=texture2D(uH,vUv);
float v=b.r+uGain*(harm(b.g,b.b,1.)+harm(h.r,h.g,2.)+harm(h.b,h.a,3.));
```

**m) Vista térmica con barrido diagonal** — `heat = smoothstep(0.,1.5,luma(escena))*.8; térmico = .1 + texture2D(uLut, vec2(heat,.5)).rgb; out = mix(escena, térmico, diagonal(progreso, borde .2))`; LUT = degradado `#fdfeed → #ffbf02 → #e9500e → #cd197d → #8c019c → #250187 → #030310`.

### 14.5 Errores a evitar al replicar
No bloquear zoom ni omitir `prefers-reduced-motion`; no dejar botones en Arial; añadir `alt`, `<main>`, foco visible; no depender sólo de WebGL para el texto ("sustainability"); no encadenar 1 482 `filter:blur` por frame en móviles de gama baja (desactivar en móvil, como el original); manifiesto y `robots.txt` reales.

---

## 15. Design tokens

```css
:root{
  /* — Color (verificados en el CSS propio) — */
  --color-black:#100904;            /* fondo base, texto sobre crema */
  --color-white:#ffedd7;            /* texto principal, botón, barra indicadora */
  --color-orange:#dc5000;           /* acento, resaltados, Send, ::selection */
  --color-brown:#382416;            /* botones .is-dark */
  --color-grey-brown:#6c5f51;       /* captions menú móvil, progreso inactivo */
  --color-green:#445231;            /* tarjeta 1 sustainability / texto sobre durazno */
  --color-green-light:#5d6c49;      /* número "25" */
  --color-green-lightest:#f6e0c6;   /* (durazno) fondo tarjetas 2–3 */
  --color-white-transparent:#ffedd700; --color-black-transparent:#10090400;
  --color-pure-white:#fff; --color-pure-black:#000;
  /* sin token en el original */
  --preloader-green:#4b5c3d; --muted-cream:#bbac97; --handle-orange:#ff8539; --video-glow:#ff8c0099;
  --veil:#201914bf; --banner-bg:#0c0a0aeb; --compare-row:#ffedd605; --code-bg:#ffedd61c; --label-50:#ffedd680;
  --overlay-video:#000000e6; --bg-product:#070604; --bg-scene:#1a1512; --glow-cobre:#67391f;
  --ai-glow-1:#ff9cff; --ai-glow-2:#ff9638; --ai-glow-3:#ffff22; --ai-glow-4:#54ffff;
  --thermal: linear-gradient(#fdfeed 0, #ffbf02 17%, #e9500e 32%, #cd197d 50%, #8c019c 68%, #250187 84%, #030310 100%);

  /* — Fuentes — */
  --display-font:"halyard-display-variable","Hanken Grotesk","Inter Tight",system-ui,sans-serif;  /* 400 / 500 / 600 */
  --serif-font:"Literata",Georgia,serif;                                                          /* sólo portada de revista */
  --mono-font:"DM Mono",ui-monospace,monospace;                                                   /* sólo BibTeX */

  /* — Retícula y unidad fluida (desktop) — */
  --vh:1vh;                                   /* JS: px de 1vh real */
  --site-padding-x:3.125vw;                   /* 60px @1920, 45px @1440 */
  --site-row-height:calc(var(--site-padding-x)*8/60);
  --site-padding-y:calc(var(--site-row-height)*4);
  --grid-columns:16; --grid-gap-scale:calc(24/90);
  --inner-width:calc(100vw - var(--site-padding-x)*2);
  --grid-gap-width:calc(var(--inner-width)/((var(--grid-columns)/var(--grid-gap-scale)) + var(--grid-columns) - 1));
  --grid-column-width:calc(var(--grid-gap-width)/var(--grid-gap-scale));
  --grid-span-width:calc(var(--grid-gap-width) + var(--grid-column-width));
  /* --grid-span-N = calc(var(--grid-span-width)*(N-1) + var(--grid-column-width)) */
  --screen-unit:min(calc(var(--inner-width)/(1920 - 60*2)), calc(var(--vh)*100/1024*1.25));

  /* — Escala tipográfica (px de diseño @1920 × --screen-unit; computado @1440 entre paréntesis) — */
  --h1:calc(164*var(--screen-unit));      /* 123 px, lh .9, ls -.018em, w500 */
  --h2:calc(68*var(--screen-unit));       /* 51 px, lh .9, UPPERCASE, w500 */
  --h3:calc(45*var(--screen-unit));       /* 33.75 px, lh 1, UPPERCASE */
  --h4:calc(32*var(--screen-unit));       /* 24 px, lh 1.09, UPPERCASE */
  --h5:calc(20*var(--screen-unit));       /* 15 px, lh 1.2, w600 */
  --sub1:calc(24*var(--screen-unit));     /* 18 px, lh 1.09, UPPERCASE */
  --sub2:calc(16*var(--screen-unit));     /* 12 px, lh 1.09, UPPERCASE */
  --body1:calc(38*var(--screen-unit));    /* 28.5 px, lh 1.263, w400 */
  --body2:calc(24*var(--screen-unit));    /* 18 px, lh 1.333, w400 */
  --body3:calc(18*var(--screen-unit));    /* 13.5 px, lh 1.777, w400 */
  --link-header:calc(16*var(--screen-unit)); --quote:calc(30*var(--screen-unit)); /* 22.5 px, lh 1.2, w500 */
  --default:calc(18*var(--screen-unit));  /* 13.5 px, body */  --btn:calc(16*var(--screen-unit)); /* 12 px */
  --display-xl:calc(340*var(--u-ad)); --display-l:calc(220*var(--u-ad)); --display-m:calc(96.43*var(--u-ad)); /* anuncios; --u-ad = 80vh/1080 */
  --tracking-h1:-.018em; --lh-display:.9; --lh-body:1.333;

  /* — Espaciado / forma — */
  --space-pad:var(--site-padding-y);       /* 24 px @1440 */
  --space-gutter:var(--grid-gap-width);    /* 18 px @1440 */
  --space-em-btn:1.2em 2em; --space-em-btn-large:1.5em 3em;
  --radius-pill:3em; --radius-glow:2em; --radius-video-thumb:.75rem; --radius-video-modal:2.5rem; --radius-compare-row:54px;
  --border-dash:1px dashed rgb(255 237 215 / .5);   /* variantes .2 / .4 */
  --dash:repeating-linear-gradient(90deg,var(--color-white) 0 2px,var(--color-white-transparent) 0 4px);

  /* — Easings (Penner ≈ cubic-bezier) y duraciones — */
  --ease-cubic-out:cubic-bezier(.33,1,.68,1);   --ease-back-out:cubic-bezier(.34,1.56,.64,1);
  --ease-cubic-in-out:cubic-bezier(.65,0,.35,1); --ease-expo-out:cubic-bezier(.16,1,.3,1);
  --ease-cubic-in:cubic-bezier(.32,0,.67,0);    --ease-quart-in-out:cubic-bezier(.76,0,.24,1);
  --ease-expo-in-out:cubic-bezier(.87,0,.13,1); --ease-sine-in-out:cubic-bezier(.37,0,.63,1);
  --ease-quad-in-out:cubic-bezier(.45,0,.55,1); --ease-anticipate:cubic-bezier(.3,0,.66,-.3);   /* ← única curva custom del CSS del sitio */
  --dur-hover:.18s; --dur-glow:.25s; --dur-thumb:.3s; --dur-menu:.5s; --dur-modal:.5s; --dur-page-fade:.3s;
  --dur-clip-card:.67s; --dur-copy-flash:3s; --dur-glow-ai-loop:1.26s; --dur-pulse-btn:1s; --dur-video-pulse:4s;
  --k-scroll:12;   /* 1-exp(-k·dt) */ --k-nav-line:10; --k-camera-look:5; --wheel-clamp:200px; --dt-max:.05s;

  /* — z-index — */
  --z-below:-1; --z-base:1; --z-header-blocker:9; --z-header:10; --z-menu-btn:11; --z-scroll-ui:20; --z-video:99; --z-preloader:100;
}
@media (max-width:767.98px){
  :root{
    --grid-columns:4; --site-padding-x:calc(16*100vw/375); --site-row-height:5px;
    --screen-unit:calc(var(--inner-width)/(375 - 16*2));
    --h1:calc(96*var(--screen-unit)); --h2:calc(38*var(--screen-unit)); --h3:calc(26*var(--screen-unit));
    --h4:calc(16*var(--screen-unit)); --h5:calc(14*var(--screen-unit));
    --body1:calc(18*var(--screen-unit)); --body2:calc(16*var(--screen-unit)); --body3:calc(14*var(--screen-unit));
    --sub1:calc(16*var(--screen-unit)); --sub2:calc(12*var(--screen-unit)); --link-header:calc(12*var(--screen-unit));
    --quote:calc(28*var(--screen-unit)); --default:calc(12*var(--screen-unit)); --btn:calc(10*var(--screen-unit));
  }
}
```
(El degradado `--thermal` usa posiciones aproximadas salvo 17 % y 32 %, medidas; las demás paradas son interpolación mía **[P]**.)

---

## 16. Patrones reutilizables para skills

- `preloader-logo-reveal` — Dibujo vectorial (Canvas 2D) del objeto del producto con anillos punteados y handles Bézier naranjas; el anillo interior se expande al borde del objeto 3D y el verde del loader pasa a ser el fondo de la escena (match-cut). Se implementa con Canvas 2D + barrido diagonal WebGL (§14.4 e, f).
- `preloader-barra-progreso` — Barra de progreso como sector anular (pastel) crema que se llena en sentido horario entre dos circunferencias; progreso = 0.9 carga + 0.1 compilación de shaders, mínimo 1 s.
- `preloader-match-cut-3d` — El loader dibuja exactamente el radio proyectado del objeto 3D (`R = .21·vh`) para que el vector "se convierta" en el render.
- `smooth-scroll-custom` — Wheel interceptada (`preventDefault`, ±200 px por evento) + `scrollTo` instantáneo cada frame con amortiguador `1−e^(−12·dt)` sobre documento real; inercia táctil propia; equivale a Lenis `lerp≈.18`.
- `seccion-pinned-scrub` — Cada sección = runway alto (`N·100vh`) con `.section__inner{position:fixed}` + `visibility` por JS; progreso `r=(scrollY+vh−top)/vh` y ventanas `fit()` en viewports; todo reversible.
- `scroll-horizontal-pinned` — Sección `sticky` 100vh con pista horizontal desplazada 1:1 con el scroll vertical, clip `width 0→100 %` expoInOut por pieza y parallax interno de la imagen (§14.4 i).
- `galeria-pasos-casi-snap` — Galería por scroll con pausa del 10 % por extremo (`floor + fit(frac,.1,.9,sineInOut)`), slide interior rotado −10° y escala 1.2→1.
- `reveal-letras-stagger` — Título SplitText por carácter: translateX .25ex + opacidad + blur .1em→0 (expoOut) con ventana `[.3k,.3k+.4]`; último char con pop backOut (`Powered by AI*`).
- `reveal-lineas-splittext` — Líneas/palabras/chars con `mask` que suben `translateY(1em→0)` (expoOut/cubicOut) con stagger .15–.4, ligado al scroll y reversible.
- `reveal-tecleo-opacidad` — Reveal sólo de opacidad por carácter con stagger lento (.5–.6) para tarjetas y reviews (efecto máquina de escribir).
- `linea-punteada-dashline` — Ornamento de firma: `repeating-linear-gradient(90deg, color 0 2px, transparent 0 4px)` de 1 px; se "dibuja" con `width 0→100 %` y se reutiliza como subrayado activo, separador, marco de campo y marcas de regla.
- `hover-texto-rueda` — Flipper: cada letra con clon debajo en máscara, sube −100 % con backOut y stagger que sigue la dirección del mouse; `nav:hover li{opacity:.5}` + velo oscuro de página.
- `hover-boton-relleno` — Botón píldora crema que invierte a negro en .18 s (sólo entrada) y variante `.is-dark` con borde naranja + glow interior en .25 s.
- `cursor-con-etiqueta` — Cursor custom sólo dentro de un overlay de video: círculo de 3.5em con icono play/pausa y estado "close" (×), 1:1 sin suavizado.
- `menu-overlay-fullscreen` — En móvil: píldora "• MENU" con borde dashed → cajón lateral (295 px) `translate(101%)→0` en .5 s con velo `#201914bf`; items 40 px, activo con subrayado punteado.
- `header-logo-acoplable` — Un solo SVG de logo gigante en el hero que se encoge y viaja al header entre 225 y 450 px de scroll (cubicInOut), sin crossfade.
- `scroll-indicator-pulgar` — Pestaña crema en el borde derecho (texto vertical "ORYZO-1 MODEL") que pasa a pulgar de 14 px que baja con el progreso y emite la onda del glow AI.
- `hero-3d-interactivo` — Hero 2.5D (plato fotográfico + sprites con sombras) donde el cursor empuja props con física 2D y el posavasos 3D real queda encima.
- `escena-3d-scroll-driven` — Un canvas fijo con escenas activadas por ratio de scroll, animaciones horneadas (`FrameAnimation.applyTransformByRatio`) y mezcla de `PostProfile` por escena.
- `animacion-baked-por-scroll` — Cámara y objetos animados en Blender, exportados a binario propio y reproducidos por ratio de scroll.
- `gaussian-splats-escena` — Props fotorreales como Gaussian splats (`.sog`) ordenados en un worker con wasm, combinados con mallas.
- `texto-msdf-3d` — Texto en 3D con atlas MSDF (Inter) para titulares gigantes ("it's wearable") y texto grabado en el objeto.
- `vidrio-esmerilado-webgl` — Paneles de vidrio (`blurBox`) compuestos en post: SDF de rect, blur espiral áurea con blue noise, tinte con gradiente A→B y filo de 1.5 px; sustituye a `backdrop-filter`.
- `glow-borde-apple-intelligence` — Glow de borde de pantalla con paleta rotatoria (−5 rad/s) y onda expansiva desde un punto de UI, en un shader de post (fallback `conic-gradient` + máscara).
- `vista-termica-barrido` — Luminancia → LUT térmica aplicada con barrido diagonal de borde suave; acompañada por un slider vertical con el mismo degradado.
- `shader-displacement-imagen` — Refracción leve (offset .005 UV) de la imagen por la onda del glow; ScreenPaint (estela de fluido del mouse) disponible pero con amount 0.
- `efecto-dithering` — Dither de 1/255 con blue noise y hash por frame en el pase final para evitar banding en degradados oscuros (no es grano estético).
- `postprocesado-bloom-bokeh` — Pipeline TAA/SMAA → bokeh → bloom de 5 niveles con halo RGB → blurBox → final (viñeta, saturación, tinte), con perfiles por escena (bloom 0 a 6).
- `particulas` — 1 024 granos de café instanciados (576 móvil) con posición/rotación en `DataTexture`, flujo en espiral y empuje del cursor en CPU.
- `cambio-color-fondo-scroll` — La escena pasa de oscuro a crema `#ffedd7` con sombras de palmera; texto y header interpolan a `.is-light` (`#100904`).
- `tabla-reviews-foco-centro` — Filas de reseñas que se iluminan (.2→1) al cruzar el centro del viewport y se atenúan al pasar; imagen escala .8→1.
- `contador-odometro` — Número tipo odómetro (columna de dígitos recortada) en la portada de revista, que cambia 25→27 con el scroll.
- `rive-ilustracion-loop` — Ilustraciones vectoriales planas (tronco, píldoras multi-idioma) con Rive en tarjetas de sustainability.
- `tipografia-display-gigante` — Titulares con unidad fluida `--screen-unit` (h1 164 px @1920, lh .9, −.018em), anuncios de 227 px y número gigante 409 px recortado.
- `grid-editorial-columnas` — Retícula de 16 col con `--grid-span-N` como coordenadas para posicionar absolutos; 4 col a 375 px; composición HUD en esquinas.
- `sistema-unidad-pantalla-fluida` — Todas las fuentes = `N × --screen-unit` (`min(inner/1800, 100vh/1024·1.25)`); un único breakpoint 767.98 px.
- `parodia-producto-ia` — Estructura narrativa de lanzamiento falso: promesa absurda, features como chistes, prueba social, tiers, tabla comparativa, paper/BibTeX y revelación final con CTA de agencia.
- `video-overlay-modal` — Miniatura 16:9 con halo naranja que abre un modal Vimeo (`min(80%,133vh)`, radio 2.5rem, marco pulsante de 4 s, fade .5 s quadInOut).
- `footer-revelacion-cta` — Footer que revela la ficción con h2 de dos párrafos, botón a la agencia, newsletter y "Copy URL" con destello naranja de 3 s.
- `case-study-plantilla` — Pieza de anuncio social: foto a sangre + titular gigante + nota en mayúsculas + recorte frontal que tapa el titular para dar profundidad.

---

## 17. Evidencia, verificación e incertidumbres

> **Evidencia cruda no incluida en el repo.** Los archivos citados en este análisis (`hero.json`, `motion.json`, `fluid-type.json`, `css-analysis.json`, `network.json`, `all.css`, `extra/*`, `shaders-*.glsl`, bundles de JS, etc.) provienen de la captura original y **no se distribuyen**. Solo se incluyen las capturas de pantalla en `referencias/capturas/oryzo/`: `shots/`, las hojas `sheet-*.jpg` y los sondeos/imágenes citados en `probes/` y `extra/` (misma ruta relativa que en el texto; un nombre sin directorio se busca en esas carpetas). Cualquier otra ruta es solo trazabilidad y no se puede abrir.

### 17.1 Qué verifiqué y cómo (≥30 afirmaciones contrastadas con evidencia cruda)
| # | Afirmación (borrador) | Verificación | Resultado |
|---|---|---|---|
| 1 | Paleta `:root` (#100904, #ffedd7, #dc5000, #382416, #6c5f51, #445231, #5d6c49, #f6e0c6) | `grep ':root{' assets/css/0__astro_index…css` | ✔ idénticos |
| 2 | Preloader `background-color:#4b5c3d`, z 100, `.is-ready` → transparente | grep CSS | ✔ |
| 3 | Retícula 16/4 col, `--grid-gap-scale: 24/90`, `--site-padding-x 3.125vw`, fila 8/60 | CSS `:root` | ✔ |
| 4 | `--screen-unit = min(inner/(1920−120), 100·vh/1024·1.25)`; móvil `inner/(375−32)` | CSS `:root` + `fluid-type.json` (65.6/87.47/123/164 px) | ✔ |
| 5 | Tokens h1…btn (164, 68, 45, 32, 20, 24, 16, 38, 24, 18, 30, 18, 16; móvil 96…10) | CSS | ✔ |
| 6 | Breakpoint único 767.98 px (95 + 3 reglas) | `grep -o '@media…' \| uniq -c` | ✔ (+1 anidada) |
| 7 | Halyard 223 KB, Literata 110 KB, DM Mono 14.8 KB; halyard-text "unloaded" | `hero.json → fonts`, `network.json → fonts` | ✔ |
| 8 | h1 123 px, lh 110.7, ls −2.214 px; asterisco 49.2 px | `hero.json → typo` | ✔ |
| 9 | Anuncios 226.7/146.7/64.3 px (600), "25" 409.5 px, h2 oculto 216 px +3.888 px | `hero.json → typo` + CSS `#sustainability-title-main{…visibility:hidden}` | ✔ |
| 10 | h2 51 px, h3 33.75, body1 28.5, quote 22.5 (276 crema/49 naranja), h5 15/600 | `hero.json → typo` | ✔ |
| 11 | Revista Literata 48.24/27.67/43.5/36.58 px | `hero.json → typo` | ✔ |
| 12 | `.btn` padding 1.2em 2em, radio 3em, transición `.18s` | CSS `.btn…` | ✔; **añadido**: la transición está sólo en el estado hover |
| 13 | `.btn.is-dark` borde 2 px + `inset 0 0 .75em`, `.25s` | CSS | ✔ |
| 14 | `::selection` naranja | CSS | ✔ |
| 15 | `.o-dashline` 2px/2px | CSS | ✔ |
| 16 | 4 `@keyframes` y sus duraciones/ease (`bikini` 1 s ease-in-out; `grip` 1 s linear; `newsletter` 1 s ease-in-out) | CSS `animation:` + `motion.json → heroAnims` (que reporta "linear" por animación; el ease real está por keyframe) | ✔ |
| 17 | Única `cubic-bezier` propia `(.3,0,.66,−.3)` | `grep -o 'cubic-bezier' CSS` | ✔ |
| 18 | `sticky` sólo en sustainability y social | grep CSS | ✔ |
| 19 | 0 `backdrop-filter`, 0 `mix-blend-mode` en el CSS propio | grep | ✔ |
| 20 | 0 `prefers-reduced-motion` en CSS y JS propios | grep (11 archivos) | ✔ |
| 21 | Nav: Intro/Features/Product→`#testimonies`/Contact→`#contact`; `gap:2em` | `raw.html` + CSS `#site-header-nav ul` | ✔ |
| 22 | Meta (viewport `user-scalable=no`, author Lusion, theme-color `#000000`, OG) | `raw.html` | ✔ |
| 23 | 18 `<img>`, 1 con `alt`; 13 `target="_blank"` | `raw.html` | ✔ |
| 24 | Sin banner de cookies | `grep -ic cookie raw.html` = 0 | ✔ |
| 25 | `wheelEaseCoeff=12`, clamp ±200, fricción 2.1/1.9/÷5 | bundle | ✔ |
| 26 | SplitText 3.14.2; 0 `gsap.to`/ScrollTrigger/lenis | bundle | ✔ |
| 27 | three.js `REVISION="178 - modified by Lusion"` | bundle | ✔ |
| 28 | Rive 2.37.0 vía unpkg; artboards "harvesting"/"text" | `network.json`, bundle | ✔ |
| 29 | Vimeo Player SDK v2.30.3 | bundle | ✔ |
| 30 | `MIN_PRELOAD_DURATION=1`, `PERCENT_BETWEEN_INIT_AND_START=.1`, `CIRCLE_BEZIER_OFFSET`, `compileAsync` | bundle | ✔ |
| 31 | `dt = min(dt, 1/20)` | bundle | ✔ |
| 32 | 12 clases `…Section`; ids de slides (yoga, bikini, outro…) | bundle | ✔ |
| 33 | `DPR=min(1.5,devicePixelRatio)`, `2560*1440`, `AUDIO_PATH="/audios/"`, sin `Escape` | bundle | ✔ |
| 34 | Alturas y orden de las 12 secciones | `outline-full.txt` líneas 7–1330 | ✔ exactas |
| 35 | Sitemap 1 URL, manifest "MyWebSite", perf (142 req, 15 052 KB, DCL 1 594 ms, load 6 603 ms) | `extra/`, `network.json` | ✔ |
| 36 | Conteos de easings (cubicOut 51, backOut 13…) | grep por nombre | ✔ ±1 (las definiciones suman 1) |
| 37 | Hover del nav `translate −12 px`; logo sin hover | `motion.json → hovers` | ✔ |
| 38 | Capturas: intro, scroll a/b, móvil, hover, deep-scroll sheet1/3/4, mob-rest (montajes propios en `probes/edit/`) | Read de imágenes | ✔ salvo lo indicado en 17.2 |

### 17.2 Correcciones hechas a los borradores
1. **A decía "scroll nativo (no Lenis/Locomotive)"** y B decía "smooth scroll propio": se resolvió a favor de B. La rueda se intercepta (`preventDefault`, passive:false), se amortigua con `1−e^(−12·dt)` y se escribe `scrollTo` cada frame; el documento sí es real. Se eliminó "scroll nativo" del texto de A.
2. **Tinte de la tarjeta esmerilada del hero**: A suponía `#687952` (marcado [P]); el bundle usa `blurBox.color.setStyle("#FFEDD6")` junto a `outline=1` en la rama del hero y `#687952` en las ramas de features/encryption. Se corrigió a `#FFEDD6`.
3. **Transición de `.btn`**: A la presentaba como `background-color .18s` general; el CSS la declara sólo en `.btn:hover:not(.is-active)` y `.btn.is-active:not(:hover)`, así que la salida es instantánea (B lo había notado). Se unificó y se corrigió el snippet.
4. **Progreso del preloader a 1.0 s**: B decía ≈50 %; en `sheet-intro.jpg` el sector cubre ≈40 %. Corregido y puesto como serie 40/80/90 %.
5. **`--body-font` inexistente**: A atribuía "PLAY" a Halyard sin explicar por qué; el CSS usa `font-family:var(--body-font)` (nunca definida), así que la regla se invalida y hereda Halyard. Se añadió a las erratas junto con `var(--sup2)`.
6. **`robots.txt`**: A decía "404"; el archivo en `extra/robots.txt` mide 0 bytes (no hay forma de distinguir 404 de vacío con lo capturado). Marcado [P].
7. **Hosting Cloudflare**: B citaba un `curl -I` (`server: cloudflare`, `cf-cache-status: HIT`) que no está en `extra/` y que no pude reproducir (el `curl` agotó el tiempo). Se degradó a [P], apoyado sólo en los hosts de analítica de Cloudflare.
8. **IntersectionObserver**: la tabla de libs de B lo descartaba por completo; el bundle principal tiene 2 ocurrencias, atribuibles al SDK de Vimeo empaquetado **[P]**; se mantiene "el motor no usa IntersectionObserver propio" como probable, no confirmado.
9. **Uso de MSDF Inter**: A afirmaba que el texto "sustainability" y el grabado usan MSDF Inter sin matices; sólo está confirmado que el MSDF existe y se usa en shaders (`median(msdf)`); la asignación a cada texto es **[P]** (ver tabla de §5.1).
10. **Cifras de easing** de B ("51 usos de cubicOut", etc.) se mantienen con "~" porque el recuento por grep da +1 (incluye la definición).
11. **Rango de `--grid-span-N`**: A resumía "span-n = n col + (n−1) gutters"; el CSS lo define como `span-width·(n−1) + column-width` (equivalente). Se dejó la fórmula literal en §15.

### 17.3 Huecos completados respecto a los borradores
- Sección social: añadidas las **bandas oscuras superiores/inferiores de 10 %** y las fichas de museo de `legacy_support` (cuatro épocas), vistas en `probes/deep-scroll/sheet3.jpg`.
- Móvil: transición de sustainability (gris-beige antes de crema), cards sociales con marco punteado y barra de progreso, footer en una columna (`probes/edit/mobB.jpg`).
- Intro: serie de progreso del pastel y estado del hero a 11.5 s (wordmark a media opacidad).
- Tokens y snippets reorganizados (§14–15) con el árbol de proyecto y el orden de construcción.
- `z-index` completos del CSS propio; lista de cursores; transiciones CSS del sitio (tabla de frecuencias).

### 17.4 Lo que queda dudoso
- **Versión de Astro** y si el hosting es Cloudflare Pages o Workers **[NV]/[P]**.
- **Fundición de Halyard** (Darden Studio) por conocimiento general **[P]**.
- **MSDF**: qué textos 3D exactamente lo usan ("it's wearable" casi seguro; "sustainability" y texto grabado **[P]**).
- **Flexión de dedos** con el mouse: confirmada en código, apenas visible en capturas **[P]**.
- **ScreenPaint** (estela de fluido): corre cada frame pero `amount 0` en todos los perfiles → impacto visual no confirmado **[P]**.
- **Videos de galería** (`RafVideo`): no se verificó si se scrubbean con el scroll o van en loop **[NV]**.
- **Arrastre de la barra de scroll** (`dragScroll`): existe en código, no se probó **[P]**.
- **Comportamiento táctil real** (`touch-action:none` + scroll propio): la captura necesitó `scrollBy` **[P]**.
- **Fotos del producto**: aspecto de imagen generada; no verificable **[NV]**.
- **Tablet (768–1024)**: sólo inferido del escalado lineal **[P]**.
- **Un punto blanco fijo** (arriba-izquierda del hero, abajo-izquierda de features) es el punto `hero-card-dot` / punto de la card (parpadea con `hero-card-dot-blink`); su identificación en cada escena es **[P]**.
- **Tiempos de intro**: observados ~2× más lentos que los nominales por los ~12 fps de la captura; los nominales vienen del código.
- **Paradas intermedias del degradado térmico** (sólo 17 % y 32 % medidas).
- **Contraste de textos sobre escenas 3D/fotos**: depende del render.

### 17.5 Fallos de captura
`errors.json` vacío; 0 errores de consola (3 avisos: `web-share` y 2 × "GPU stall due to ReadPixels"). La captura base sólo cubrió el scroll desktop hasta y=22 400 (de 56 691) y el móvil hasta y=9 269 (de 51 557): el resto proviene de los sondeos `probes/desk-rest` (34 capturas), `probes/mob-rest` (31), `probes/deep-scroll` (41) y de los sondeos de interacción (`hero-interactions`, `ai-section`, `features-interactions`, `timing-footer`). `desktop-hero-clean.jpg` no existe (no había banner). Las hojas `sheet-transition`, `sheet-inner1/2` no existen porque no hay páginas interiores. En móvil el gesto táctil no movió la página (se usó `scrollBy`). Las capturas intermedias por `scrollTo` saltan entre posiciones y algunos estados (p. ej. `d-y31000`) son fotogramas a medio fundido; el orden exacto de las features en móvil no está verificado (se ven elevate y curve; temperature **[NV]**).
