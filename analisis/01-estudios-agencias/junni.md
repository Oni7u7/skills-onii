# Junni — Análisis de diseño "del esqueleto a la piel"

> https://junni.co.jp/ · fecha de captura 2026-12-10 · categoría: **agencia-estudio** (secundaria: corporativo-marca) · páginas analizadas: `/` (home completa desktop + móvil), `/about`, `/works/alche-studio` (caso de estudio) + sondeos sobre `/works` (índice y modo rodillo), `/service`, menú, 404 y transición de página; HTML público de `/recruit` y `/service` leído con curl · método: Chrome 157 headless con GPU real, desktop 1440×900 y móvil Pixel 7 412×915, hojas de contacto + capturas individuales, DOM/CSS computado, `all.css`, grep sobre los bundles JS descargados y sondeos interactivos (5 de movimiento, 2 de estructura y 1 de verificación del panel de contacto). Convención de confianza: **[confirmado]** (medido en DOM/CSS/bundle y/o visto en captura), **[probable]** (deducido con buena evidencia indirecta), **[no verificado]**.

---

## 0. Ficha rápida

| Campo | Valor |
|---|---|
| **Qué es** | Sitio corporativo + portafolio de 株式会社ジュニ (JUNNI Co., Ltd.), estudio digital de Tokio (Shinjuku, fundado el 22-mar-2014 según la tabla OUTLINE de `/about`). Home de 11.7 pantallas con muro de losetas que se voltean, rodillo 3D de casos, lista de servicios, premios, reclutamiento y footer lima revelado por debajo. MPA estática (Astro) con transiciones tipo SPA (Swup) y un `canvas` three.js persistente. |
| **A quién va dirigido** | (1) Clientes japoneses de entretenimiento/IP y marcas (anime, idols, juegos, personajes, NFT) que buscan "体験" digitales: Virtual Gallery, NFT, AR, GPS check-in, control de accesos, streaming. (2) Talento (diseñadores/ingenieros/planners): RECRUIT es la sección más larga de la home (≈29 % del scroll). |
| **Autor/estudio** | JUNNI Co., Ltd. (in-house, probable: la fuente display `junni.ttf` trae "© 2024 JUNNI Co.,Ltd." en su tabla *name*). Sin créditos externos en el DOM. |
| **Categoría** | agencia-estudio |
| **Firma visual** | Dúo carbón `#1C1D21` + lima ácida `#D3FF02`/`#DCFF46` con grano de papel, tablero *split-flap* 6×6 que corta el logo, títulos de sección a 18vw en contorno con "eco" apilado y mascota baku (tapir) en Lottie. |
| **Stack** | Astro (SSG + 1 isla React) · Vite · Swup 4.7.0 · Lenis 1.1.8 · GSAP 3.12.5 + ScrollTrigger · three.js r162 (WebGL2) · lottie-web 5.12.2 · Matter.js (solo 404) · microCMS · AWS S3 + CloudFront · Adobe Fonts + Google Fonts + fuente propia · GA4. |
| **Tipografías** | `junni` (propia, TTF 16 KB, display y señalética en mayúsculas) · Ryo Gothic PlusN (Adobe Fonts, todo el japonés) · Montserrat 400/500/700 · Barlow Condensed 400–700 · Lato 900 (marquee) · Oswald 300 (PAGE TOP). Roboto se pide pero no se usa. |
| **Paleta (HEX)** | `#1C1D21` carbón (base) · `#111111` negro tinta · `#D3FF02` lima (fondos) · `#DCFF46` lima acento (contornos, footer, hover) · `#F7F7F7` blanco roto · `#B8DE16` lima oscura (contorno sobre claro) · `#262626` gris apagado · `#777777` gris texto · `#CCEA4E` / `#2F3032` (estados iniciales de "lectura"). |
| **Firma de movimiento** | Un *gate* de primer gesto: 36 losetas con `elastic.out(0.8,0.4)` que se voltean al primer scroll; luego Lenis con cola larga (`duration:7`, curva exponencial), persianas `scaleY` entre secciones, títulos-eco que colapsan, rodillo CSS 3D + video curvado en WebGL esclavo de la rotación, cursor de texto circular + estela gooey de píxeles, y transiciones por cuadrícula 14×8 o por elemento compartido WebGL. |
| **Páginas analizadas** | `/`, `/about`, `/works/alche-studio` (capturas completas); `/works` (+ modo rodillo), `/service`, menú, panel de contacto, 404, transición home→caso (sondeos); `/recruit` y `/service` (texto vía curl). |
| **Complejidad de réplica** | **4/5**. El layout y el color son simples (columna central, 2 colores); lo costoso es la coreografía: CSS 3D de 36 losetas con rebanado de imagen, ~25 ScrollTriggers scrubbeados con pins, rodillo CSS 3D acoplado a un shader de video, transición de elemento compartido WebGL y Swup con overlay de 112 celdas. Sin modelos 3D ni audio. Un clon fiel del "gate + rodillo + transiciones" son 3–5 días de un creative dev; el resto es CSS. |

---

## 1. Concepto, dirección de arte y voz

### 1.1 Concepto
Lema de marca **"ASOBIGOKORO × TECHNOLOGY"** (アソビゴコロ = espíritu lúdico): "somos juguetones **y** técnicos". El sitio es una **caja de juguetes mecánicos**: un tablero de aeropuerto (*split-flap/Solari*) que no deja pasar hasta que haces scroll, persianas que cierran cada sección, rodillo de proyectos, botones que se voltean. Todo se construye con **losetas y persianas** (rectángulos que giran, se encogen o aparecen): muro KV 6×6, cursor de celdas 60 px, overlay de transición 14×8, bandas "shift" de 100 px.

### 1.2 Personalidad (tres capas)
1. **Rigor gráfico**: carbón + lima ácida, tipografía display gigante en contorno, retículas de tiles.
2. **Juego/interacción**: muro de paneles que se voltean, cursor gooey, anillo de texto giratorio, tambor 3D de proyectos, CTA que rotan en 3D.
3. **Calidez humana**: lettering a mano "自由に、ユニークに。" (imagen, no fuente), mascota **ジュニくん** (baku/tapir "que se come las pesadillas", se explica en `/about`), fotos reales de oficina.

### 1.3 Referencias estéticas
- Tablero split-flap/Solari (hero). Pop-tech japonés / Y2K ácido (lima neón sobre carbón con grano).
- Display "arcade": títulos en contorno 1 px con copias apiladas (eco retro de motion-graphics).
- Corporativo editorial japonés: párrafos centrados con `<br>` manuales, tracking 0.1em, interlineado 2.14.
- Neo-brutalismo ligero: campos planos, tipos al 80–95 % del ancho de pantalla, sin cajas ni sombras (la única sombra es la burbuja del chat de contacto).

### 1.4 Los 8 "ganchos" memorables
1. Logo cortado por las juntas de un muro 6×6 que, al primer scroll, se voltea y revela el manifiesto lima (`sheet-intro.jpg`, `shots/desktop-scroll-01.jpg`).
2. Dúo cromático carbón/lima con grano analógico multiplicado.
3. Títulos de sección a 18vw en contorno con ecos apilados que colapsan (`shots/desktop-scroll-03.jpg`, `-06`).
4. Rodillo 3D de nombres de proyecto + preview de video curvada como barril (`shots/desktop-scroll-04.jpg`).
5. Dos cursores custom: anillo de texto "SCROLL DOWN・" / "MORE DETAIL・" y estela gooey de celdas.
6. Mascota baku + lettering a mano → marca con cara.
7. **Página actual = tachado** (barra lima en el menú, carbón en el footer) en lugar de subrayado/color.
8. Footer lima que se descubre por debajo del contenido con esquina superior izquierda de 100 px (`shots/desktop-scroll-12.jpg` a `-15`).

### 1.5 Voz y copy
- **Idioma**: solo japonés, sin selector. El inglés es **señalética en mayúsculas**: WORKS, SERVICE, AWARDS, RECRUIT, ABOUT JUNNI, OUR SERVICE, JUNNI IS..., VISIT SITE, BACK TO INDEX, PAGE TOP, MORE DETAIL, SCROLL DOWN, JOIN US, CONTACT US.
- **Tono**: cortés (です/ます), aspiracional, frases cortas centradas y partidas a mano; "体験" entre comillas como palabra clave.
- Ejemplos (citas cortas): tagline "自由に、ユニークに。"; manifiesto (en imagen) "アソビゴコロとテクノロジーで、…"; About "わたしたちジュニは…"; Vision `/about` "驚きや感動をともなう体験を…"; Recruit page "楽しむ心で生みだす最高のクリエイティブ"; 404 "Page Not Found…".
- Erratas del copy real (no replicar): "NFT (Non **Fangible** Token)", "**Aceess** Control System" (`shots/desktop-scroll-07.jpg`).
- Meta description (JP): presenta a Junni como compañía de "monozukuri/kotozukuri" que hace feliz a la gente con ideas libres y únicas. `<title>` de la home: solo "株式会社ジュニ"; internas: `ABOUT | 株式会社ジュニ`, `WORKS | …`, `Alche, Inc | WORKS | …`, `SERVICE | …`, `RECRUIT | …` (verificado con curl).

---

## 2. Arquitectura de información y navegación

### 2.1 Tipo de sitio
MPA estática (Astro) con navegación estilo SPA (Swup, contenedor `#swup`, `<html class="swup-enabled">`) y una capa persistente que sobrevive a las navegaciones: `canvas#canvas` (three.js), botón/panel de MENU, los dos cursores, el `.overlay` de transición, el grano y el footer. `motion.json → transition.spa: true` (click a un caso no recargó).

### 2.2 Mapa del sitio
| Ruta | Contenido | Evidencia |
|---|---|---|
| `/` | KV → About → Works (6) → Service (6) → Awards (7) → Recruit → footer | `outline-full.txt` |
| `/about` | pageHead, MISSION, VISION, VALUE (4), OUTLINE (datos de empresa), CHARACTER (mascota), footer | `inner-pages.json`, `sheet-inner2.jpg` |
| `/works` (+ `/works/page/N`) | OUR WORKS: grilla 2 col. de casos (12 por página) con toggle lista ↔ **rodillo** WebGL | `probes/desk-menu-works`, `probes/works-*` |
| `/works/[slug]` | Caso: KV de video (WebGL), ficha CLIENT/SCOPE/RELEASE/WEBSITE/CREDIT, cuerpo, VISIT SITE, PREV/NEXT, BACK TO INDEX. 12 slugs vistos: basica, alche-studio, 2nd-star-production, opb_app, master-expo, pokeca-event, hugs_breed, tensura-nazuke, playyte, honey, reml, nko-jishaku2023 | `links.json`, sondeos |
| `/service` | SERVICE: BUSINESS FIELD (4 áreas) + PERFORMANCE (6 servicios con descripción larga) + FAQ (**6** preguntas; el borrador decía 5, corregido contra `extra/service.html`) + CTA contacto | `probes/desk-menu-works/service-*.jpg`, curl `extra/service.html` |
| `/recruit` | RECRUIT + SPECIAL (video colaboración) + POSITIONS (Planner, Web Director, Designer, Engineer, Back Office) + JOIN US (pitch deck) + OFFICE TOUR 360° + TV CM + INTERVIEW (4 entrevistas #3, #7, #11, #13) | curl `extra/recruit.html` (no capturado visualmente; CSS `recruit_*` en `all.css`) |
| CONTACT | **No es ruta**: `<div class="nav_item_link">` (no `<a>`, sin `href`) que abre un panel lateral (isla React `#contact`, "CONTACT US"); al abrirlo `body[data-namespace=contact]` y la URL no cambia (verificado con sondeo `probes/contact-panel`). `GET /contact` → 301 a `/contact/` → **HTTP 404** (curl -L) | `dom.html`, curl, `probes/contact-panel/*.jpg` |
| 404 | Fondo lima, "404" que caen con física (Matter.js) + baku | `probes/mobile-menu-contact/m-contact-0*.jpg` |
| Externos | `next.junni.co.jp` (JUNNI IS…), X `@junni_jp`, facebook `junni.jp`, Instagram `junni_jp`, note `junni_jp`, Wantedly, Google Maps | `interactive.json` |

`sitemap.xml` y `robots.txt` **no existen** (responden con el HTML de la 404, 16 390 B; `extra/sitemap.xml`).

### 2.3 Navegación
- **Primaria**: sin header ni logo arriba. Solo el botón fijo **MENU ⋯** (arriba-derecha, 93×40 px, `top:38px`, borde derecho a 40 px) que despliega una **tarjeta flotante** `#111` (radio 20 px, ≈340×657 px medidos en `probes/desk-menu-works/menu-open.jpg`) con TOP / ABOUT / WORKS / SERVICE / RECRUIT / CONTACT + 4 redes en grid de 2 columnas. En móvil casi pantalla completa (inset 10 px).
- **Secundaria**: el footer lima repite el menú en 2 columnas (TOP·ABOUT / WORKS·SERVICE / RECRUIT·CONTACT) + logo + PAGE TOP; barra inferior con X · facebook · Instagram · note.
- **Contextual**: CTA al final de cada bloque de la home (ABOUT JUNNI, OUR SERVICE, JUNNI IS…, RECRUIT), "and more…" → `/works`; en casos: BACK TO INDEX arriba y abajo, PREV/NEXT entre casos.
- **Estado actual**: ítem de la página activa **tachado** (barra lima `#DCFF46` en el menú, carbón en el footer).
- Jerarquía de la home: Marca (logo + tagline) → Manifiesto + quiénes somos → Prueba (6 casos) → Oferta (6 servicios) → Credenciales (7 premios) → Talento → Navegación de cierre → Redes.

---

## 3. Recorrido de la home, sección por sección

> Altura total: **10 548 px** a 1440×900 con la intro ya abierta (10 582 antes del primer gesto; `bottom.json`/`hero.json → doc`, ≈11.7 viewports); móvil 5 439 px. Coordenadas en px de documento según `outline-full.txt` (ancho de layout 1425 px por `scrollbar-gutter: stable`).

### 3.1 Capas fijas persistentes (sobre toda la página)
- **Captura**: `shots/desktop-hero-clean.jpg`, `shots/desktop-scroll-01.jpg` vs `-04.jpg` (cambio de piel).
- **MENU** (`div.menu`, fixed, z 10, `opacity:0 → 1` con `transition .15s` cuando JS asigna `data-type`): label "MENU" (junni 10 px, tracking 0.2em) + botón circular 40×40 con 3 puntos de 3 px. `data-type="white"` en fondos oscuros (aro 2 px `#FFF`, relleno `#111`); `data-type="black"` en fondos lima/claros (círculo `#111` sólido). Móvil: `top/left` a 20 px, aro 1 px. **Nunca se oculta.**
- **Copyright vertical**: "Copyright © JUNNI Co., Ltd. All Rights Reserved." en `writing-mode: vertical-rl`, Montserrat 500 10.43 px (`clamp(8px, 5.231px + .361vw, 11px)`), tracking 0.1em, `position: sticky` en una columna pegada a x≈1413; cambia de color por sección (`#FBF9F5`, `#000`, `#1C1D21`, `#FFF`) con `transition .15s color`.
- **Anillo de texto `.circleCursor`** (z 99): 104 px a 1440 (`clamp(87px, 67.615px + 2.524vw, 108px)`), SVG con `textPath` "SCROLL DOWN・" (blanco + punto lima) o "MORE DETAIL・" (lima); ver 8.5. Antes del primer movimiento queda medio oculto en la esquina superior izquierda (visible en `sheet-intro.jpg`).
- **Cursor gooey**: 360 celdas de 60 px (24×15) con filtro SVG `#gooey`; ver 8.5.
- **Grano `.noise`**: `position:fixed; inset:0; z-index: calc(infinity); opacity:.2; mix-blend-mode:multiply; background: url(noise.png)` (200×200, 4.9 KB) → acabado de papel/serigrafía. **`display:none` en móvil.** [confirmado, `all.css`]
- **Banner de cookies** (abajo-derecha, 460 px, `bottom:30px; right:40px`, fondo `#070707`, radio 4 px; `shots/desktop-hero.jpg`): se analizó oculto, nunca se aceptó. Detalle en 9.14.

### 3.2 Intro y hero / KV — muro de losetas 6×6 (con *scroll gate*)
- **Captura**: `sheet-intro.jpg`, `shots/desktop-intro-00400ms.jpg`, `-01000ms.jpg`, `shots/desktop-hero-clean.jpg`, `desktop1920-top.jpg`, `probes/desk-menu-works/menu-open.jpg` (el muro completo visible al abrir el menú), `probes/kv-intro-flip/tilehover-00.jpg`.
- **Propósito**: presentación de marca pura, sin CTA ni texto de venta; invita a hacer scroll. **No hay preloader**: la intro es un *gate* que bloquea el scroll (`html.lenis-stopped`) hasta el primer gesto (detalle y timeline en 8.1).
- **Contenido**: logotipo **JUNNI** (blanco roto `#F8F5F2` medido en el JPG) + lettering a mano "自由に、ユニークに。". **Ambos son una sola imagen raster** `kv_front.jpg` (3126×1950, 93 KB) repartida como `background-image` entre las losetas; no hay `<h1>` ni texto real. A 0.4 s las losetas están vacías; a ≈1.0 s aparece el logo (`desktop-intro-00400ms` vs `-01000ms`); de 1.0 a 11.5 s el frame es estático.
- **Layout**: `.home_kv_inner` pinneado a 100svh; `.home_kv_image` = grid **6×6** (`repeat(6,1fr)`), gap `min(min(3px, .1919vw), .3077svh)` ≈ **2.76 px**; cada loseta **240×150 px** a 1440×900 (313×176 a 1920). El grid va `translateZ(-20px)` dentro de `perspective:1000px` → se ve escalado ≈0.98, dejando **≈14 px de margen oscuro** (fondo `#111`). Radio de loseta `min(min(10px,.625vw), min(10px,1.002vh))` ≈ 9 px; cara frontal `#1C1D21`, junta `#111`. El logo ocupa ≈56 % del ancho y queda **cortado por las juntas** (rasgo intencional).
- **Tipografía**: ninguna viva (todo imagen).
- **Color**: `#111` (fondo/juntas), `#1C1D21` (losetas), `#F8F5F2` (logo).
- **Medios**: `kv_front.jpg` (desktop) / `sp_kv_front.jpg` 1528×3064 (móvil).
- **Interacción y animación**: *hover* de loseta = vuelta completa con rebote en 1 s (keyframes `rotate-front/back`, 8.4); anillo "SCROLL DOWN" sigue al mouse; primer `wheel` hacia abajo o swipe hacia arriba dispara el flip (3.3).
- **Móvil**: 3 columnas × 6 filas (18 losetas 136×134 px), el logo JUNNI se dibuja **más ancho que el viewport** (la J y la I finales quedan recortadas en los bordes, `mobile-intro-03000ms.jpg`); gap 1.6 px (`min(3px,.3927vw,.1958svh)`), radio 4.8 px, `translateZ(-30px)`, imagen vertical; anillo SCROLL DOWN fijo y centrado al 78.5 % de altura (74 px; `mobile-hero.jpg`).

### 3.3 Transición KV → About: las losetas se voltean (reverso lima)
- **Captura**: `shots/desktop-scroll-01.jpg`, `mobile-scroll-01.jpg`, `probes/kv-intro-flip/kvflip-01.jpg`.
- Con el primer gesto las 36 losetas hacen `rotateX 0 → −180°` y muestran su **cara trasera `#D3FF02`** con un slice de `kv_back.jpg` (2880×1797, 187 KB; el JPG mide ≈`#D4FF00`): una sola imagen lima sin juntas con "ASOBIGOKORO ╳ TECHNOLOGY" (condensada en contorno), el manifiesto en 3 líneas negras bold y la baku "Welcome♡". Gap y radio llegan a 0 para que la imagen sea continua. **El manifiesto no existe como texto en el DOM** (grep negativo en `dom.html`), solo en `kv_back.jpg`.
- Sobre la imagen se monta el Lottie `baku-welcome` (`.home_kv_baku`, 199×136 px a 1440) con un parche `#D3FF04` 15 px más grande que tapa al baku estático de la imagen.
- Pin posterior del KV: `+=0.3·innerHeight` (270 px; `pin-spacer` de 1170 px = 900 + 270).
- Móvil: composición trasera vertical: ASOBIGOKORO / ╳ / TECHNOLOGY apilados y el manifiesto en 5 líneas (`mobile-scroll-01.jpg`).
- Detalle de timeline en 8.1.

### 3.4 About (fondo lima `#D3FF02`)
- **Captura**: `shots/desktop-scroll-02.jpg`, `-03.jpg`; `mobile-scroll-02.jpg`.
- **Propósito**: quiénes somos en 3 párrafos + CTA a `/about`.
- **Contenido**: p1 (3 líneas "わたしたちジュニは…"), p2 (5 líneas: trayectoria, WEB/apps/streaming/signage), p3 (2 líneas "つねに、“体験”の設計から…"); CTA **"ABOUT JUNNI ›"**.
- **Layout**: columna única centrada, `text-align:center` con `<br>` manuales, ancho de línea ≈757 px; párrafos separados `1em`; CTA 484×87 px a 80 px del último párrafo. `padding-bottom: min(120px,7.5%)` (107 px) y **margin-top negativo calculado** con la proporción 1/1.603 de `kv_back.jpg` para que el texto DOM arranque donde termina la imagen volteada (solapa ≈104 px sobre el KV).
- **Tipografía**: Ryo Gothic PlusN 400, **26.47 px** a 1440 (`clamp(20px, 12.615px + .962vw, 28px)`), interlineado **2.14** (56.64 px), tracking **0.1em**; móvil `clamp(13px, 7.909px + 1.273vw, 20px)`, lh 2, tracking 0.075em. Cada carácter es un `<span data-char>`.
- **Color**: cada carácter nace `#CCEA4E` (casi invisible sobre lima, 1.17:1) y pasa a `#111111` con el scroll (efecto "lectura").
- **Medios**: Lottie baku Welcome (arriba).
- **Interacción y animación**: lectura por carácter scrubbeada (8.3.1); CTA flipBtn (9.3); anillo pasa a "MORE DETAIL" con `mix-blend-mode: difference` sobre el botón.
- **Cierre**: 4 **persianas "shift"** `#D3FF02` de 100 px que cuelgan bajo la sección y se encogen en `scaleY` (≈52/38/28 px medidos en `desktop-scroll-03.jpg`) → transición lima → carbón (8.2.3).

### 3.5 Works (fondo carbón) — rodillo 3D de casos
- **Captura**: `shots/desktop-scroll-03.jpg` (título), `-04.jpg` (caso activo con video curvado), `-05.jpg` ("and more…"); `mobile-scroll-03.jpg`; `probes/drum-transition/drum-2250…3050.jpg`.
- **Propósito**: 6 casos destacados uno a uno en una sección pinneada (≈2 273 px de scroll).
- **Contenido**: título **WORKS**; ítems BaSICA · Alche, Inc · 2nd STAR PRODUCTION · ONE PIECE BASE · M@STER EXPO · and more… (cada uno con descripción JP tipo "株式会社BaSICA コーポレートサイトリニューアル"); el último enlaza a `/works` con "WORKS - 制作実績一覧ページ".
- **Layout**: sección con `margin: min(200px,12.5%) 0 max(-180px,-11.25vw)` (se solapa con Service). Título (1135 px, 80 % del viewport) pinneado arriba; `.home_works_slider` de `min(50vw,100vh)` = 720 px; `.home_works_image` 16:9, `width:90vw; max-width:900px` → **900×506 px** centrado, es solo el *placeholder* donde el canvas WebGL dibuja el video. `.home_works_list` con `perspective:500px` y `transform-style:preserve-3d`; cada ítem rota alrededor de un eje a `−R` en Z.
- **Tipografía**: nombres Montserrat 700, `font-size: min(150px, 9.375vw)` × `data-size`: normal 1em = **135 px**, middle 0.8667em = **117 px**, small 0.8em = **108 px**; lh 1; móvil `min(90px,11.47vw)` (47 / 40 / 31 px). Descripción Ryo Gothic 500 **21.6 px**, tracking 0.05em, un `<span>` por carácter. Título WORKS: junni **259.2 px**, lh 0.75, contorno 1 px `#DCFF46`.
- **Color**: nombres inactivos `#262626` (1.11:1, "apagados" a propósito); activo/hover `#FFFFFF` (`.15s color`) + descripción blanca que aparece por carácter.
- **Medios**: 5 MP4 (`/assets/images/works/{slug}.mp4`, `{slug}_min.mp4` en móvil) como `VideoTexture` sobre planos `PlaneGeometry(1,1,100,100)` con shader de barril (8.7). Los 5 videos (≈11 MB) se descargan y decodifican en paralelo.
- **Interacción y animación**: rodillo CSS 3D scrubbeado, ítem activo cuando `|rotX|<12.5°`, anillo "MORE DETAIL" al hover; clic → transición de elemento compartido (8.6.B). Detalle en 8.3.7 y 8.7.
- **Móvil**: no se vieron los videos en la captura (`mobile-scroll-03/04.jpg`, solo títulos tenues) [no verificado: ¿video no arrancó en headless o `scrollBy` no disparó los callbacks?].
- **Cierre**: 4 persianas `#1C1D21` a `top: calc(100% − min(180px,11.25vw))`.

### 3.6 Service (fondo `#F7F7F7`)
- **Captura**: `shots/desktop-scroll-06.jpg`, `-07.jpg`; `mobile-scroll-04.jpg`, `-05.jpg`.
- **Propósito**: menú de capacidades como lista numerada.
- **Contenido**: título **SERVICE**; 6 filas 01 Virtual Gallery · 02 NFT (Non Fangible Token) · 03 AR Experience · 04 GPS Check in · 05 Aceess Control System · 06 Live Streaming Platform, cada una con 1 línea JP ("…の企画・デザイン・開発"); CTA **"OUR SERVICE ›"**.
- **Layout**: `padding: min(550px, 34.375%) 0 min(120px, 7.5%)` = **490 px** arriba (reserva para el título gigante) y 107 px abajo; título `position:absolute; top:min(180px,11.25vw)` = 162 px. Filas a todo el ancho con `border-top:1px solid #DADADA`; contenido `width:min(1450px,90.625%)` = 1291 px (margen 67 px); **fila de 127 px**; número (88 px) + bloque a 44 px. CTA a 90 px de la lista.
- **Tipografía**: número Barlow Condensed 700 **90 px** (`min(100px,6.25vw)`), lh 0.8, tracking 0.05em (0.12em el "01"), **solo contorno 1 px `#1C1D21`**; nombre Barlow Condensed 600 **63 px** (`min(70px,4.375vw)`), tracking 0.025em; detalle Ryo Gothic **300** 18 px `#777`. Título outline `#B8DE16` (lima oscura para que se lea sobre claro).
- **Interacción (solo `(hover:hover) and (pointer:fine)`)**: la fila se cubre de `#1C1D21` abriéndose desde la línea media (`clip-path` 0.24 s), número relleno `#DCFF46`, nombre blanco con letras `scaleY` (0.3 s), destello lima `scaleY` 0.1 s (`desktop-scroll-07.jpg`, fila 05). En móvil el mismo estado se activa por posición (`data-center`).
- **Cierre**: persianas `#F7F7F7` hacia Awards.

### 3.7 Awards (fondo carbón)
- **Captura**: `shots/desktop-scroll-08.jpg`; `mobile-scroll-05.jpg`/`-06.jpg`.
- **Contenido**: título **AWARDS** + 7 logos blancos PNG 491×164 (mostrados a 218×73): Awwwards, The FWA, CSS Design Awards, The Webby Awards, CSS Winner, CSSREEL, Design Awards Asia (con `alt`).
- **Layout**: `padding: min(550px,34.375%) 0 min(100px,6.25%)`; contenedor `72.5%` (max 1160) = 1033 px (margen 196 px) a 62 px del título; grid **4 columnas de 21.12 %** (218 px) `justify-content:space-between` (gutter ≈53 px), filas de 76.5 px; la 2.ª fila (3 logos) queda alineada a la izquierda. Móvil: 2 columnas de 43.75 %, gap 20 px.
- **Color**: título outline `#B8DE16` que en la captura aparece ya relleno gris (estado intermedio del colapso, 8.3.2) y termina `#FFF`.
- **Animación**: logos con fade-up 20 px, 0.5 s, escalonados 0.06 s (`.is-scroll-anime`).

### 3.8 Recruit (fondo carbón) — la sección más larga (3 087 px)
- **Captura**: `shots/desktop-scroll-09.jpg` (título), `-10.jpg` (texto + collage), `-11.jpg` (tarjeta video), `-12.jpg` (CTA + entrada del footer); `mobile-scroll-06/07.jpg`.
- **Propósito**: atraer talento.
- **Contenido**: título **RECRUIT** (termina relleno blanco); 2 párrafos centrados ("ジュニでは、常に新しい人材を求めています。…", "Wantedlyまたはエントリーフォームから…"); collage de 4 fotos de oficina; tarjeta con video **JUNNI IS** (`junni_is.mp4`, 1.26 MB, autoplay/loop/muted/playsinline, enlaza a `next.junni.co.jp`); marquee **"JOIN US"**; CTA **"JUNNI IS... ↗"** (externo) y **"RECRUIT ›"**.
- **Layout**: `padding: min(550px,34.375%) 0 min(210px,13.125%)` (490/187 px), `.home_recruit_inner{max-width:1600px}`. Texto Ryo Gothic 400 **19.8 px** (`min(22px,1.375vw)`), lh **2.27**, tracking 0.1em. **Collage** de posiciones absolutas (canvas "/1600"): foto 0 vertical 2:3 de 356 px que **sangra 85 px fuera del borde izquierdo**; foto 1 apaisada 392×312 a 8.5 %; foto 2 cuadrada 267×267 a 12.94 % del borde derecho; foto 3 vertical 4:5 que **sangra 177 px fuera del borde derecho**; radio **10 px** (5 px móvil); imagen interior `scale(1.3)` para parallax (`data-y` −120 a −260). **Tarjeta principal** `min(670px,41.875vw) × min(410px,25.625vw)` = 603×369 px, radio 10 px, dentro de un área pinneada de 5× su alto (1 845 px); al final crece a **≈1127×690 px** (78 % del ancho) y voltea de foto a video. **JOIN US**: Lato 900 **140.4 px** (`min(156px,9.75vw)`), tracking 0.1em, contorno 2 px `#DCFF46`; una letra a la vez se ilumina en blanco; asoma a los lados del video ("OI" izquierda, "O" derecha, `-11.jpg`). **CTA**: 2 flipBtn de 462×84 px separados 4.25 % (≈60 px).
- **Color**: texto inicial `#2F3032` (1.27:1) → `#F7F7F7` por carácter; CTA `#F7F7F7` con reverso `#F7F7F7`/`#1C1D21`.
- **Medios**: 4 WebP (800×1500, 880×1000, 600×900, 800×1300, 22–63 KB) + `4.webp` + MP4.
- **Interacción y animación**: parallax del collage, flip 3D scrubbeado de la tarjeta, marquee horizontal scrub, parpadeo de letras (8.3.8–8.3.9). Anillo "MORE DETAIL" sobre la tarjeta.
- **Móvil**: collage re-posicionado (fotos 200–293 px, sangrando 10 %), tarjeta `min(402px,47.06vw) × min(246px,28.82vw)` radio 5 px, JOIN US a 75.6 px con contorno 1 px, **CTA apilados** (JUNNI IS… arriba, RECRUIT abajo) alineados a la izquierda (`mobile-scroll-07.jpg`).

### 3.9 Footer lima (revelado por debajo del contenido)
- **Captura**: `shots/desktop-scroll-12.jpg` (entrando), `-13/-14/-15.jpg` (completo); `mobile-scroll-08.jpg` a `-14`.
- **Propósito**: cierre de marca + navegación completa.
- **Contenido**: menú 2 columnas (TOP, ABOUT, WORKS, SERVICE, RECRUIT, CONTACT), logo `footer_logo.svg` (JUNNI + "自由に、ユニークに。", `alt="JUNNI 自由に、ユニークに。"`), PAGE TOP.
- **Layout**: `footer{position:sticky; bottom:min(0px, 100vh − 48.4375vw); z-index:0; border-radius:100px 0 0}`; alto 699 px, `#DCFF46`. El contenido (z 2) pasa por encima y el footer se **descubre**; una pieza de esquina (`.layout::after` 100×100 lima + `::before` 99×99 `#1B1C20`) completa la ilusión de pestaña. Menú `width:min(437px,27.3125%)` = 389 px a 50 px del borde, gap 1.2em, `padding-top` 36 px. Logo `width:min(890px,55.625%)` = **793×295 px** centrado a 80–90 px del menú. PAGE TOP abajo-derecha (flecha doble 45×51 + texto) a 98 px del borde. En <950: radio `clamp(25px, −90.508px + 20.053vw, 100px)`.
- **Tipografía**: menú junni **21.6 px** (lh 0.8, tracking 0.08em) `#1C1D21`; PAGE TOP Oswald 300 17.1 px.
- **Interacción**: viñeta cuadrada 0.333em → barra de tachado (8.4); PAGE TOP gira y muestra tarjeta `#1C1D21` con Lottie `baku-hello` (solo desktop).
- **Móvil**: menú 2 columnas centrado (16.5 px), logo menor, PAGE TOP a la derecha.

### 3.10 Barra inferior (redes)
- **Captura**: `shots/desktop-scroll-15.jpg`. Fondo `#1C1D21`, 116 px (`padding: min(75px,4.6875%) 0 min(32px,2%)`), lista a la izquierda (x = 71 px, `width:90%; max-width:1504px`): **X · facebook · Instagram · note**, Montserrat 400 **19.04 px** (`clamp(15px,10.385px+.601vw,20px)`), tracking 0.01em, `#F7F7F7`, separación 2.727em; hover = subrayado lima que crece de izquierda a derecha (0.4 s `cubic-bezier(.86,0,.07,1)`).

---

## 4. Layout, grid y espaciado

### 4.1 Principio rector
**No hay grid de 12 columnas**: es una **columna central** con composiciones simétricas. Las únicas retículas explícitas son "de motivo" (tiles):

| Retícula | Desktop | Móvil | Evidencia |
|---|---|---|---|
| Muro KV | 6×6 losetas 240×150 px, gap 2.76 px, radio 9 px | 3×6 (136×134), gap 1.6 px, radio 4.8 px | `hero.json layout`, `mobile.json`, `all.css` |
| Cursor gooey | 24 col. × 15 filas de 60 px (360 celdas) | desactivado (nodo eliminado) | `hero.json dataAttrs` |
| Overlay de transición | 14 col. × 8 filas (celdas cuadradas 102.86 px, 112 `<span>` `#111`) | 7 columnas | `dom.html .overlay`, bundle |
| Persianas "shift" | 4 × 100 px (home); 12vh en internas; 10vh en móvil | `clamp(50px,13.636px+9.091vw,100px)` <950 | `all.css .shift_layer` |

### 4.2 Canvas de diseño y unidades
- **Desktop diseñado a 1600 px**: casi toda medida es `min(Xpx, X/16 vw)` → escala linealmente y se congela a 1600 (`min(288px,18vw)`, `min(150px,9.375vw)`, `min(100px,6.25vw)`, `min(70px,4.375vw)`, `min(24px,1.5vw)`, `min(22px,1.375vw)`). Prueba: a 1920 el título mide 288 px (`fluid-type.json`).
- **Paddings/márgenes en % del ancho** (`34.375%`, `5.625%`, `3.5%`…) → las proporciones verticales también escalan con el ancho.
- Interpolaciones `clamp()`: texto desktop entre 768 → 1600 px (`clamp(20px, 12.615px + .962vw, 28px)` = 20 px@768, 28 px@1600); móvil entre 400 → 950 px (`clamp(13px, 7.909px + 1.273vw, 20px)`). Móvil/tablet usa también un canvas de 850 px (`min(15px,1.76471vw)`, `min(153px,18vw)`).
- Uso de unidades en todo el CSS: vw 458, em 1 387, vh 91, svh 61, dvh 19, rem 0 (`css-analysis.units`). `html{font-size:16px}`; el `body` no fija familia (cae a Times New Roman si falla algo) y cada componente declara su fuente.

### 4.3 Contenedores y márgenes (a 1440, layout 1425)
| Bloque | Regla | Ancho | Margen lateral |
|---|---|---|---|
| Texto centrado (about/recruit) | 100 % + `text-align:center` + `<br>` | líneas ≤ ~760–870 px | variable |
| Filas de Service | `min(1450px,90.625%)` | 1291 px | 67 px |
| Awards | `72.5%`, max 1160 | 1033 px | 196 px |
| Barra inferior / caso | `90%`, max 1504 / 1300 | 1283 px | 71 px |
| Cuerpo de caso | `90%`, max 900 | 900 px | 263 px |
| About outline / values | `90%`/`85%`, max 1250 | 1250 px | 88 px |
| Works index (2 col.) | ≈86 % | 1229 px (2×570 + 89) | 98 px |
| Logo footer | `min(890px,55.625%)` | 793 px | 316 px |
| UI fija | MENU top 38 / right 40; copyright pegado a la derecha | — | — |

### 4.4 Breakpoints reales (`css-analysis.mediaQueries`)
| Nombre (`data-media`) | Regla | Uso |
|---|---|---|
| xl | `min-width:950px` (y `not … 950px`) | **corte principal desktop/tablet**; JS (`matchMedia`) recarga la página al cruzarlo |
| md | `min-width:769px` (≤768) | móvil: KV 3 columnas, tipografía móvil, flipBtn solo ≥769 |
| sm | `min-width:577px` (≤576) | ajustes finos |
| — | 430 px, 800 px, `(max-aspect-ratio:1/1)` | casos puntuales (cookie, recruit, works slider) |
| — | `(hover:hover) and (pointer:fine)` | **todos los hovers** (≈52 usos) |
Utilidades: `[data-media="max-xl"]` (≥950), `"min-xl"` (<950), `"max-md"` (≥769), `"min-md"` (<769), `"min-sm"` (<577) y variantes `-inline`.

### 4.5 Ritmo vertical medido (desktop)
| Tramo | Valor |
|---|---|
| KV | 900 px + 270 px de pin |
| About | solapa ≈104 px sobre el KV; interlineado 56.6 px; CTA a 80 px |
| Persianas | 4 × 100 px |
| Works | 178 px arriba / −162 px abajo (solape); pin ≈2 273 px |
| Service / Awards / Recruit: padding top | **490 px** (34.375 %) — reserva para el título absoluto a 162 px + eco |
| Padding bottom | 107 px (Service/About), 89 px (Awards), 187 px (Recruit) |
| Título → contenido | ≈330 px (Service: título 4410 → lista 4738) |
| Lista → CTA | 90 px (Service), 70 px (Recruit), 80 px (About) |
| Footer / barra | 699 px / 116 px |
No hay escala de 8 px: el ritmo es **proporcional al ancho** con saltos de 300–500 px → mucho espacio negativo.

### 4.6 Alineación, z-index
- Eje central dominante (títulos, párrafos, CTA, logos). Solo las listas de datos (filas de Service, metadatos de casos, tabla OUTLINE, VALUES) y la barra de redes se alinean a la izquierda.
- Displays casi a sangre: WORKS 1135 px, SERVICE 1313, AWARDS 1358, RECRUIT 1323 de 1425.
- Capas z: canvas 1 (2 en works/casos) · layout 2 (4 en home) · KV 3 · cookie 9 · MENU 10 · cursores 99 · overlay de transición 1001 (activo) · ruido `calc(infinity)`.

```css
/* receta original: tokens fluidos con el sistema de 1600 px */
.t-display{ font-size:min(288px, 18vw); }                       /* congela a 1600 */
.t-lead   { font-size:clamp(20px, 12.615px + .962vw, 28px); }   /* 20→28 entre 768–1600 */
.section  { padding:min(550px, 34.375%) 0 min(120px, 7.5%); }   /* % del ancho */
```

---

## 5. Tipografía

### 5.1 Familias
| Familia | Fuente / archivo | Pesos | Rol |
|---|---|---|---|
| **junni** (custom) | `/assets/font/junni.ttf` (16 KB, TrueType, FontForge, © 2024 JUNNI; sin `font-display`, no woff2) | 400 | Display y señalética: títulos de sección (18vw), titulares de página, CTA, menú, footer, MENU, botón OK, BACK TO INDEX |
| **Ryo Gothic PlusN** | Adobe Fonts kit `inh7kkz` (subsets JP por XHR de 457 KB y 612 KB) | 400, 500 activos; 300 y 700 declarados (¿síntesis? [no verificado]) | Todo el japonés |
| **Montserrat** | Google Fonts (woff2 38 KB) | 400, 500, 700 | Nombres de proyecto (700), redes, copyright, texto del anillo, metadatos |
| **Barlow Condensed** | Google Fonts | 400–700 (500/600/700 vistos) | Números y nombres de servicio, títulos de sección de `/about`, headings de VALUES |
| **Lato** | Google Fonts | 900 | Marquee "JOIN US" |
| **Oswald** | Google Fonts | 300 | "PAGE TOP" |
| Roboto | pedido en el `<link>` de Google Fonts | 400 | **No se usa** (peso muerto) |
| Lettering "自由に、ユニークに。" | imagen (`kv_front.jpg`, `footer_logo.svg`, `vision.svg`) | — | Firma a mano |

La fuente **junni** deriva del logotipo: sans geométrica redonda, monolínea gruesa, terminales redondeados, "C"/"O" casi circulares, ancha. En la 404 "Page Not Found…" se ve con minúsculas redondeadas, lo que indica que cubre minúsculas [probable; no se pudo leer su cmap]; en el resto del sitio se usa siempre en mayúsculas. Sin `text-transform`: las mayúsculas vienen del copy.

### 5.2 Escala tipográfica (1440 = `hero/bottom/inner-pages.json`; 412 = `mobile.json`; "calc." = por la fórmula)
| Rol | Familia / peso | 1440 px | 412 px | Line-height | Tracking | Fórmula |
|---|---|---|---|---|---|---|
| Título de sección home (WORKS/SERVICE/AWARDS/RECRUIT) | junni 400, contorno 1 px | **259.2** | **74.16** | 0.75 (194.4) | normal | `min(288px,18vw)` / `min(153px,18vw)` |
| Titular de página (ABOUT JUNNI, OUR WORKS, SERVICE) | junni 400 `#F7F7F7` | **147.6** | 43.6 (calc.) | 1 | normal | `min(164px,10.25vw)` / `min(97px,10.588vw)` |
| Marquee JOIN US | Lato 900, contorno 2 px (1 px móvil) | 140.4 | 75.6 | 1 | 0.1em | `min(156px,9.75vw)` / `min(93.6px,18.35vw)` |
| Nombre de proyecto (rodillo) normal/middle/small | Montserrat 700 | 135 / 117 / 108 | 47.3 / 40.2 / 30.7 | 1 | normal | `min(150px,9.375vw)`·(1/.8667/.8); móvil `min(90px,11.47vw)`·(1/.85/.65) |
| Número VALUES (`/about`) | Barlow Cond. 700 contorno `#DDFE47` | 114.2 | 58.2 (calc.) | 0.8 | 0.075em | `clamp(90px,62.308px+3.606vw,120px)` |
| PREV / NEXT (caso) | Montserrat 700 | 96.2 | — | normal | 0.06em | `clamp(80px,61.538px+2.404vw,100px)` |
| Número de servicio | Barlow Cond. 700 contorno | **90** | 56 | 0.8 | 0.05em (0.12em el 01) | `min(100px,6.25vw)` / `clamp(56px,14px+7.292vw,70px)` |
| Título de sección `/about` | Barlow Cond. 700 contorno 1 px | 76.9 | 40.5 | 0.8 | 0.1em | `clamp(64px,49.231px+1.923vw,80px)` |
| Título de caso | Montserrat 700 `#121212` | 76.9 | 48.3 | 1 / 0.9 | normal | `clamp(64px,…,80px)` |
| Heading EN de VALUES | Barlow Cond. 500 `#F7F7F7` | 76.2 | 38.8 | 0.8 | 0.025em | `clamp(60px,41.538px+2.404vw,80px)` |
| Nombre de servicio | Barlow Cond. 600 | **63** | 27.2 | 1 | 0.025em | `min(70px,4.375vw)` |
| Misión (JP grande, `/about`) | Ryo Gothic 700 `#DCFF46` | 46.8 | 17.2 | 1.54 | 0.1em | `min(52px,3.25vw)` |
| CTA flipBtn | junni 400 | **29.04** (28.08 en Recruit) | **20** | 1 | 0.1em | `clamp(25px,20.385px+.601vw,30px)` |
| BACK TO INDEX (pie) | junni 400 | 28.8 | 19.4 | 1 | 0.05em | `clamp(24px,18.462px+.721vw,30px)` |
| Lead About (home) | Ryo Gothic 400 | **26.47** | **13.15** | **2.14** / 2 | **0.1em** / 0.075em | `clamp(20px,12.615px+.962vw,28px)` |
| Texto Misión (`/about`) | Ryo Gothic 400 | 25.2 | ~14 | 2.14 | 0.1em | `min(28px,1.75vw)` |
| Ítems de menú | junni 400 `#F7F7F7` | **24** | 23.27 | 0.8 | 0.05em | `24px` / `min(24px,5.647vw)` |
| Subtítulo de caso | Ryo Gothic 500 `#6C6C6C` | 23.1 | ~14.4 | 1.2 | 1.2 px | `clamp(19.2px,…,24px)` |
| Descripción de proyecto (rodillo) | Ryo Gothic 500 `#FFF` | 21.6 | **7.27** (!) | 1.25 | 0.05em | `min(24px,1.5vw)` / `min(15px,1.765vw)` |
| Menú del footer | junni 400 `#1C1D21` | 21.6 | 16.48 | 0.8 | 0.08em | `min(24px,1.5vw)` / `min(24px,4vw)` |
| Texto Recruit | Ryo Gothic 400 | **19.8** | 12.18 | **2.27** / 2 | 0.1em / 0.075em | `min(22px,1.375vw)` |
| Redes (barra inferior) | Montserrat 400 | 19.04 | 15 | 1 | 0.01em | `clamp(15px,10.385px+.601vw,20px)` |
| Detalle de servicio | Ryo Gothic **300** `#777` | 18 | 10.4 | 1 / 1.2 | 0.025em | `min(20px,1.25vw)` |
| Cuerpo de caso | Ryo Gothic 400 `#1C1D21` | 17.23 | 14 | **2** / 1.8 | 0.05em | `clamp(14px,10.308px+.481vw,18px)` |
| PAGE TOP | Oswald 300 | 17.1 | 9.2 | normal | 0.01em | `min(19px,1.1875vw)` |
| Texto del anillo | Montserrat 400 | 15–16 (unid. SVG) | 15 | — | 0.08em | `textLength=310` |
| Metadatos de caso (CLIENT…) | Montserrat 400 `#6C6C6C` | 15.43 | 13 | 1.2 | 0.05em | `clamp(13px,10.231px+.361vw,16px)` |
| Cookie | Ryo Gothic 500 `#F7F7F7` | 14 | 12.6 | 1.71 / 1.5 | 0.02em | `14px` / `min(14px,3.06vw)` |
| Copyright vertical | Montserrat 500 | 10.43 | 7.21 | 1 | 0.1em | `clamp(8px,5.231px+.361vw,11px)` |
| Label MENU | junni 400 | 10 | 10 | normal | 0.2em | `10px` |

### 5.3 Tipografía fluida
- Display = `min(Xpx, X/16 vw)` (lineal hasta 1600). h2 = 18vw: 184.32 px a 1024, 259.2 a 1440, tope 288 px a ≥1600 (`fluid-type.json`). Texto = `clamp(min, a + b·vw, max)` (768→1600), con canvas móvil propio (400→950 o 850 px). La medición a 768 falló porque el propio sitio recarga al cruzar 950 px (`errors.json`).
- El texto de descripción del rodillo en móvil baja a **7.27 px**: prácticamente decorativo (anti-patrón de legibilidad).

### 5.4 Detalles finos
- Tracking **positivo** en japonés (0.1em) e interlineado muy alto (2–2.27); displays con tracking normal y lh 0.75–0.8 (apretados para apilar ecos).
- **Contorno** (`-webkit-text-stroke` 1 px / 2 px + `-webkit-text-fill-color: transparent`) como recurso principal en títulos, números y marquee.
- **Texto partido por carácter** (`<span data-char>`, 390 en la home) ya renderizado por Astro.
- `<br>` manuales; en cuerpos de caso hay espacios de ancho cero (U+200B) entre frases para cortes naturales del japonés.
- `font-feature-settings:"palt"` solo en el detalle de cookies; sin `text-wrap:balance` ni `font-variation-settings`. `writing-mode: vertical-rl` en el copyright.

### 5.5 Alternativas gratuitas
| Original | Alternativa | Nota |
|---|---|---|
| junni (custom) | **Fredoka** 600/700, **M PLUS Rounded 1c** 800 (incluye JP), **Nunito** 900 | Geométrica redonda monolínea, ancha; mayúsculas con tracking 0.05–0.1em |
| Ryo Gothic PlusN (Adobe, comercial) | **Zen Kaku Gothic New** 400/500/700, **Noto Sans JP**, **M PLUS 1p** | Mantener tracking 0.1em y lh 2.1 |
| Lettering a mano | **Yomogi**, **Klee One**, **Zen Kurenaido**; mejor trazar un SVG propio | |
| Montserrat, Barlow Condensed, Lato, Oswald | ya son libres | quitar Roboto |

---

## 6. Color, superficies y texturas

### 6.1 Paleta
| Muestra | HEX | Rol / uso | Evidencia |
|---|---|---|---|
| Carbón | **#1C1D21** | Fondo base (body, Works, Awards, Recruit, barra inferior), cara frontal de losetas, texto oscuro sobre claro/lima | `hero.json base`, `colors.bg` (155 114) |
| Negro tinta | **#111111** | Fondo del KV/juntas, botón MENU, tarjeta del menú, celdas de transición, texto final del About | `all.css` |
| Casi negro | #1A1B1E / #1B1C20 / #070707 | Banda BACK TO INDEX, pieza de esquina del footer, banner de cookies | CSS internas |
| **Lima ácida** | **#D3FF02** | Fondo About/KV reverso, persianas por defecto (`rgb(211,255,2)`) | `all.css` |
| **Lima acento** | **#DCFF46** | Footer, contornos (WORKS, JOIN US), números activos, viñetas/tachado, "MORE DETAIL", hover de filas, borde OK, texto del reverso de flipBtn | `all.css` |
| Variantes lima | #DDFF47 / #DDFE47 / #D0FE02 / #D3FF04 | Marcador de links en casos, números VALUES, highlight de VISION/MISSION, parche del baku | CSS internas |
| Lima oscura | **#B8DE16** | Contorno de SERVICE/AWARDS/RECRUIT (legible sobre claro) | `all.css` |
| Lima pálida | #CCEA4E | Estado inicial del texto About | `hero.json typo` |
| Blanco roto | **#F7F7F7** | Fondos claros (Service, casos, VISION, OUTLINE), texto claro sobre oscuro | `colors.bg` (51 111) |
| Blanco cálido | #FBF9F5 | Copyright sobre el KV | `hero.json` |
| Blanco | #FFFFFF | Títulos activos, hover | |
| Gris oscuro | #262626 | Nombres de proyecto inactivos | `hero.json typo` |
| Grises texto | **#777777** / #6C6C6C / #555 / #999 | Detalle de servicio, VALUES, metadatos, hora del chat | |
| Gris inicial | #2F3032 | Estado inicial del texto Recruit | `hero.json` vs `bottom.json` |
| Líneas | #DADADA (filas Service), #333 (VALUES), #CCC (cabecera de caso) | Bordes 1 px | |
| Verde link | #9AC000 | Links dentro del cuerpo de casos | `20_styles__worksId_` |
| Logo en KV | #F8F5F2 (medido con ImageMagick en `kv_front.jpg`) | Blanco roto del wordmark | `extra/home_kv_kv_front.jpg` |
| Lima del reverso | ≈#D4FF00 (JPG de `kv_back.jpg`) vs #D3FF02 (CSS) | La imagen del reverso coincide con el color de fondo a ±2 | `extra/home_kv_kv_back.jpg` |

**Proporción** (área ponderada, `hero.json colors.bg`): carbón ≈58 %, `#F7F7F7` ≈19 %, `#D3FF02` ≈12 %, `#111` ≈7 %, `#DCFF46` ≈4 %. Al final de la página (`bottom.json`): carbón 48 %, lima 38 %, claro 13 %. **Regla práctica: ~60 % carbón / ~20–25 % lima / ~15–20 % blanco roto**, sin otro color de marca (el color extra lo ponen los videos de clientes).

### 6.2 Cambios de fondo por sección
`#111/#1C1D21` (KV) → **`#D3FF02`** (About) → `#1C1D21` (Works) → **`#F7F7F7`** (Service) → `#1C1D21` (Awards, Recruit) → **`#DCFF46`** (footer) → `#1C1D21` (barra). Las transiciones entre fondos se hacen con **persianas del color de la sección saliente** y con la esquina redonda de 100 px del footer; no hay gradientes. Sin modo claro/oscuro del sistema (`color-scheme` vacío).

### 6.3 Texturas, transparencias y mezclas
- **Grano global** `noise.png` 200×200 al 20 % en `multiply` (incluido el footer y los títulos); desactivado en móvil; segundo noise dentro del panel de contacto.
- `mix-blend-mode: difference` solo en el texto del anillo sobre el botón ABOUT JUNNI.
- Sin gradientes decorativos (único: `linear-gradient(0deg,#ddff47 0 100%)` como **resaltador** de links en casos), sin `backdrop-filter`, sin sombras (excepto burbujas del chat: `0 0 7px rgba(0,0,0,.1)`).
- `clip-path` como máscara de revelado (filas de servicio, textos de `/about`), `mask-image` (degradado en el chat, `mask.webp` en la foto de OUTLINE).
- `::selection`: no personalizado. Scrollbar: `::-webkit-scrollbar{width:0}` global (oculta); barras de 5 px transparentes solo en menú, contacto y cookies. **`theme-color`: no definido.**

### 6.4 Contraste WCAG (calculado con la fórmula 2.x; verificado en esta edición)
| Par | Ratio | Veredicto |
|---|---|---|
| `#F7F7F7` sobre `#1C1D21` | **15.72:1** | AAA |
| `#FFFFFF` sobre `#1C1D21` | 16.84:1 | AAA |
| `#111111` sobre `#D3FF02` | **16.25:1** | AAA |
| `#1C1D21` sobre `#D3FF02` | 14.49:1 | AAA |
| `#1C1D21` sobre `#DCFF46` (footer) | **14.78:1** | AAA |
| `#DCFF46` sobre `#1C1D21` (acento) | 14.78:1 | AAA |
| `#6C6C6C` sobre `#F7F7F7` (metadatos) | 4.90:1 | AA |
| `#777777` sobre `#F7F7F7` (detalle servicio, 18 px peso 300) | **4.18:1** | falla AA normal |
| `#777777` sobre `#1C1D21` (VALUES) | **3.76:1** | falla AA normal |
| `#9AC000` sobre `#F7F7F7` (links de casos) | **1.98:1** | falla |
| `#B8DE16` contorno sobre `#F7F7F7` | 1.45:1 | decorativo |
| `#DCFF46` sobre `#F7F7F7` | 1.06:1 | nunca usar como texto sobre claro |
| `#262626` sobre `#1C1D21` (proyectos inactivos) | 1.11:1 | intencional |
| `#CCEA4E` sobre `#D3FF02` / `#2F3032` sobre `#1C1D21` (estado inicial) | 1.17 / 1.27:1 | invisible hasta revelarse |

---

## 7. Imagen, iconografía, 3D y medios

- **Logotipo**: wordmark **JUNNI** geométrico redondo (palo ≈17 % de la altura, "N" con uniones curvas, "J" con remate horizontal) + lettering japonés a mano = lockup. Raster gigante en el KV (`kv_front.jpg` 3126×1950), vector en el footer (`footer_logo.svg`, viewBox 890.45×331.24), negro sobre lima.
- **Mascota ジュニくん (baku/tapir)**: silueta negra compacta con mancha blanca en forma de corazón y patas "goteando". Lotties: `baku-welcome` (About/KV), `baku-hello` (PAGE TOP, escribe "Hello ♡"), `baku-line-anime` (dibujo de línea sobre espiral áurea en `/about`, `inner2-scroll-08/09.jpg`), `baku-404`, `value-illust-anime-01…04` (personajes en línea blanca 2 px).
- **Fotografía**: interiores de oficina con luz natural, gran angular, sin duotono; esquinas **10 px** (5 px móvil), recortes 2:3, 5:4, 1:1, 4:5 que sangran fuera del viewport; WebP 22–63 KB (`home/recruit/0–4.webp`). Foto de OUTLINE (`outline.png` 316 KB) revelada con `mask.webp`.
- **Videos/capturas de clientes**: miniaturas 16:9 con radio 10 px; MP4 `muted autoplay loop playsinline` (alche-studio 3.32 MB, master-expo 2.80, basica 1.81, opb_app 1.77, 2nd-star-production 1.44, junni_is 1.26) ≈12.1 MB.
- **Canvas 3D (three.js r162)**: `canvas#canvas` fixed 100 %, z 1 (2 en works/casos), `pointer-events:none`, WebGL2, alpha, antialias, `setPixelRatio(min(2,dpr))`. Contenido: planos con video doblados en barril (rodillo home/works), KV de los casos (el `div.works_detail_kv_image` está vacío en el DOM), miniaturas PREV/NEXT y la 404. **No hay modelos 3D, luces ni postprocesado** (`network.json → models: []`).
- **Iconos**: SVG de trazo (chevron `›` 0.4667em, flecha externa `↗` 0.9667em, doble chevron de PAGE TOP 45×51, pin `map.svg`, X de cierre con dos barras de 2 px, rejilla 3×3 y lista en el toggle). Trazo 2 px (5 px en hover de PREV/NEXT; 8 px en BACK TO INDEX).
- **Logos de premios**: PNG monocromo blanco 491×164 mostrados a 218×73.
- **Formatos** (`hero.json imgFormats`): png 8, webp 4, svg 1 + JPG (KV) + MP4. En casos: PNG de microCMS **sin optimizar (1.2–7.8 MB c/u)**. Ninguna imagen del home usa `loading="lazy"`.
- **Textura**: ver 6.3.

---

## 8. Sistema de movimiento

> Identidad: caja de juguetes mecánicos. Casi todo está **scrubbeado** (ligado a la posición de scroll, no al tiempo) con GSAP ScrollTrigger sobre Lenis; los disparos por tiempo usan clases (`is-scroll-anime`) o atributos de estado de página (`data-transitioned`, `data-pagehead`). Un solo bucle rAF compartido (Lenis + cursor + three.js).

### 8.1 Preloader e intro (timeline)
**No hay preloader clásico** (ni contador, ni barra, ni velo): la intro es un **scroll gate**. `html.lenis-stopped` (`overflow:hidden`) hasta el primer gesto.

| t | Qué se ve | Evidencia |
|---|---|---|
| 0–0.4 s | Fondo `#111`, 6×6 losetas `#1C1D21` vacías (la imagen de 93 KB aún no llega), anillo "SCROLL DOWN" en la esquina sup. izq. (cursor arranca en 0,0), banner de cookies | `desktop-intro-00400ms.jpg` |
| ≈1.0 s | Aparece JUNNI + tagline rebanados por las juntas; MENU entra con `opacity .15s` (`data-type` asignado por JS) | `desktop-intro-01000ms.jpg` |
| 1–11.5 s | Estático; solo gira el anillo (15 s) y sigue al mouse con lerp 0.1 | `sheet-intro.jpg` |
| primer `wheel` con `deltaY>0` (o swipe hacia arriba, `touchstart`/`touchend`) | Arranca `firstTl`; sin gesto se queda así indefinidamente. **No responde al teclado** (los únicos `keydown` del bundle son de OrbitControls sin usar) [probable] | bundle (`onWheel`, `onTouchStart/End`) |

Móvil: logo entre 1 y 3 s (`mobile-intro-01000ms` sin logo, `-03000ms` con logo).

**Timeline `firstTl` (código verificado; posiciones absolutas):**
| Pos. | Acción | Valores |
|---|---|---|
| 0 | `.menu` → `data-type="white"` | — |
| 0 (`onStart`) | tween **independiente** sobre las 36 `.home_kv_panel` | `rotateX 0 → −180`, **1.3 s**, `ease "elastic.out(0.8,0.4)"`, `stagger {each:.006, from:"random"}` (+ `startAt` con `each:.002`) |
| 0.4–0.6 | `.home_kv_image`: gap `min(min(3px,.1919vw),.3077svh) → 0`, `z −20 → 0` | 0.2 s `power3.inOut` |
| 0.6–0.7 | caras front/back: `borderRadius → 0` | 0.1 s |
| 0.6 | cursor a `scroll_down_back` (texto negro), copyright `#000`, menú `black` | `set` |
| 0.8 | `.home_kv` → `backgroundColor #d3ff02` | `set` |
| 1.2 | `.home_kv_baku opacity 1`, `data-gooey-color="black"` | `set` |
| 1.2–1.4 | `.home_about opacity → 1` | 0.2 s |
| 1.4 (`onComplete`) | `lenis.start()`; `baku-welcome` hace `goToAndPlay(0)` | total ≈1.4 s (losetas terminan ≈1.51 s) |

- **Easing elástico calculado**: la loseta cruza 180° a ≈0.16 s, sobrepasa a ≈216° cerca de 0.26 s, vuelve a 180° ≈0.49 s, baja a ≈174° hacia 0.65 s y se asienta ≈0.8 s (aleteo de split-flap). **Confirmado por código**; la ráfaga (≈300 ms por screenshot) no alcanzó a verlo: `kvflip-01.jpg` ya es el estado final (eval: `kvBg rgb(211,255,2)`, panel `matrix3d` de `rotateX(180°)`, gap 0, menú `black`, cursor `scroll_down_back`).
- **Pin posterior**: `ScrollTrigger.create({trigger:".home_kv_inner", pin:true, anticipatePin:1, scrub:true, toggleClass:"is-fixed", start:"top top", end:"+="+0.3*innerHeight})`.
- **Reversa**: si `lenis.scroll < 200` y `direction === -1` → `lenis.stop()` + `firstTl.reverse()`: las losetas regresan con el mismo elástico (1.3 s) y el tablero vuelve a cerrarse; hace falta otro gesto para abrirlo. PAGE TOP (`lenis.scrollTo("#top")`) termina cerrando el tablero.
- **Técnica**: CSS 3D puro. `.home_kv_wrap{perspective:1000px;transform-style:preserve-3d}`; cada `.home_kv_panel` tiene dos caras absolutas `backface-visibility:hidden` (front `#1C1D21` con `rotateX(360deg)`, back `#D3FF02` con `rotateX(180deg)`); JS calcula `background-size/position` de cada cara para rebanar una imagen de diseño de **1536×975** (SP **764×1532**, 3×6) con ajuste *contain* centrado.

### 8.2 Scroll
#### 8.2.1 Lenis (confirmado)
- `new Lenis({duration:7, easing:t=>Math.min(1,1.001-Math.pow(20,-10*t)), orientation:"vertical", gestureOrientation:"vertical", wheelMultiplier:1, touchMultiplier:1, syncTouch:true, touchInertiaMultiplier:25, autoResize:true, wrapper:document.body})` (versión `window.lenisVersion="1.1.8"`). Verificado en `entry-hoisted`: en `Animate.advance` la rama `duration && easing` tiene prioridad sobre `lerp`, así que el `lerp` por defecto (0.1) **no se usa**.
- **Sensación medida**: cada evento de rueda reinicia la animación desde la posición actual: 35 % a 0.1 s, 78 % a 0.35 s, 95 % a 0.7 s, 98.7 % a 1.0 s, 100 % ≈1.61 s (`1.001 − 20^(−10t)` llega a 1 en t = 0.23 de 7 s). Equivale a una exponencial τ ≈ 0.234 s (≈ lerp 0.069 por frame a 60 fps): más pesado y con más cola que el default. Efecto: `lenis-scrolling` sigue activo hasta 7 s tras el último gesto.
- Bucle: rAF propio con `THREE.Clock` → `lenis.raf(ms)`, actualiza el cursor y renderiza three.js en el **mismo** frame. `lenis.on("scroll", ScrollTrigger.update)`. `history.scrollRestoration="manual"`. `gsap.config({force3D:true})`, `ScrollTrigger.config({ignoreMobileResize:true})`.
- Scroll **nativo de `window`** (sin scroll virtual); los planos WebGL se sincronizan cada frame leyendo `getBoundingClientRect()` de *placeholders* DOM.
- Lenis se detiene (`lenis.stop()`) en: intro, menú abierto, panel de contacto, detalle de cookies, transiciones de página y expansión al caso. `data-lenis-prevent` en `.nav_scroll`.
- Sin `scroll-snap`, sin barra de progreso, scrollbar oculta.
- **Cruce de 950 px**: `matchMedia` → `overlay.show()` + `location.reload()` (por eso falló `fluid-768`).

#### 8.2.2 Secciones pinned (home, desktop)
| Pin | Config | Medida |
|---|---|---|
| `.home_kv_inner` | `start "top top"`, `end "+=" 0.3·vh` | spacer 1170 px (+270) |
| `h2.home_works_title` | `start "top top-=" (titleH + 180·vh/1600)` | spacer 2555–2750 px |
| `.home_works_wrap` (rodillo) | `start "center center-=" 0.5·itemH`, `end "+=" wrapHeight` | spacer 2273 px |
| `.home_recruit_scrollArea_inner` (tarjeta JUNNI IS…) | `start "center center"`, `end "+=" (5·h − w)` | spacer 1611 px |
| `/about`: `.goldenRatio` (`pinSpacing:false`, `scrub:1`) y `.about_character` (Lottie scrub) | — | página interna |
`scroll.json`: 4 `pin-spacer` en la home.

#### 8.2.3 Persianas "shift" (cambio de color entre secciones)
- Al final de cada sección hay 4 `.shift_layer` del color de la sección saliente: `height:100px` (<950: `clamp(50px,13.636px+9.091vw,100px)`; internas 12vh; móvil 10vh), `transform-origin: center top`, `will-change: transform` y un `::after` de 3 px (`bottom:99%`) que tapa la costura.
- Timeline scrubbeado: `to(layers,{scaleY:0, duration:.2, stagger:{each:.02, from:"end"}})` (la franja de abajo se adelgaza primero), `start "top bottom-=" H`, `end "+=" min(1.5·H, .5·vh)`. Muestras `capScroll`: `scale(1,.9543)`, `.6882`, … `.3062`; visto en `desktop-scroll-03.jpg` (≈52/38/27 px).
- Conteo medido en el HTML: **home 3 grupos × 4 capas** (about, works, service); **/about 4 grupos × 7 capas**; **caso 1 grupo × 5 capas** (`works_detail_kv_shift`, 12vh, `#1C1D21`); /service 2 grupos × 7; /recruit 3 grupos × 7 (`extra/*.html`).
- Los mismos timelines cambian por `set` el color del copyright y el `data-type` del menú; cada sección tiene además un ScrollTrigger con `onEnter/onLeave/onEnterBack/onLeaveBack` para el menú.

#### 8.2.4 Parallax y horizontales
- **Fotos de recruit**: contenedor a `y: min(r, data-y)%` y `img` interior a `−0.05×` (contra-parallax), `ease:"none"`, `scrub` de `"top bottom+=25%"` a `"bottom bottom"`. Muestras: contenedor `translate3d(0,-1.5955%,0)`, img `0.0798%`.
- **"JOIN US"** (`.home_recruit_textSlider`): `x → −width`, scrub de `"top bottom+=20%"` a `"bottom top-=20%"`.
- **Rodillo**: ver 8.3.7. Curvatura por velocidad en `/works`: ver 8.7.
- **Footer revelado**: `position:sticky; bottom:min(0px,100vh − 48.4375vw)` (CSS puro, sin JS).

### 8.3 Reveals y animaciones de entrada
#### 8.3.1 Texto que "se lee" por carácter (scrub)
Spans `[data-char]` ya en el HTML. Patrón: `item opacity 0→1 (.5 s)` → `[data-char] opacity → 1 (.8 s, stagger .08)` en `"<0.2"` → `[data-char] color → final (.8 s, stagger .08)`; `scrub:true`, `start "top bottom-=30%"`, `end "+=" 1.5·Σ(alturas de línea)`, `invalidateOnRefresh`. **Home About**: de `#CCEA4E` a `#111111` (0.6 s, stagger 0.08), `start "top bottom-=10%"`, `end "bottom center+=10%"`; muestras `rgb(152,174,61)`, `rgb(198,227,76)`. Recruit: `#2F3032 → #F7F7F7`. Works page: `#1B1C20 → #F7F7F7` (0.06 s, stagger .05).

#### 8.3.2 Títulos con eco que colapsan (`[data-rep-txt]`: WORKS, SERVICE, AWARDS, RECRUIT)
- JS clona el título en **7 copias** en un grid: 3 "lower" `yPercent +60/+40/+20`, 3 "upper" `−60/−40/−20` y la principal; `data-ty`, `data-delay` (0/.08/.16), `marginTop/paddingBottom` reservan el abanico (`capIntro`: padding-bottom 151 px, margin-top 75 px).
- Timeline scrubbeado: upper → `yPercent 0` (0.3 s, stagger .01 `from "end"`), lower igual (`from "start"`), el wrap a margin/padding 0; en `"<0.18"` las copias pasan a `opacity 0` y `-webkit-text-fill-color` + `-webkit-text-stroke-color` de todas van a `data-rep-txt-color` (`#fff` works/awards/recruit, `#1C1D21` service), fondo transparente. `start "top bottom" − 0.5·H` (recruit `+=15%`), `end "+=" (vh − 0.1·H)`. Estados visibles: outline lima apilado (`desktop-scroll-03/06`, `mobile-scroll-04`), sólido gris (`-08`), blanco (`-09`).
- Las copias van con fondo del color de sección (`background-color: rgb(28,29,33)` en WORKS) para que la superior tape a las inferiores.

#### 8.3.3 Títulos de sección en páginas internas (`.sectionTitle_en_char`)
`scaleY(0)→1` + `opacity 0→1`, `transform-origin:50% 100%`, 0.5 s `cubic-bezier(0,0,.2,1)`; con `[data-first]` delay 0.3 s; el subtítulo JP `opacity .4s` con delay 0.4 s (0.7 s si es el primero). Condición: `body[data-transitioned=true][data-pagehead=true]` + `.is-scroll-anime`/`[data-anime=true]`.

#### 8.3.4 Título de página (`.pageHead_title_char`, ej. "ABOUT JUNNI")
`@keyframes page-title-anime`: de `opacity:0; translateY(70px) scale(.6,1.4)` a `opacity:1; translateY(0) scale(1)`, 1 s `forwards`, `cubic-bezier(.72,-.3,.38,1)` (anticipación + squash & stretch). Delay por carácter no está en el CSS [no verificado].

#### 8.3.5 Resaltado lima de la misión (`/about`)
`.about_mission_theme_item::after` (`#D0FE02`): `@keyframes theme-anime` `scaleX 0→1` (0–48 %), pausa (48–53 %), se retrae a la derecha (53–100 %); 1 s `cubic-bezier(.85,0,.15,1)`, stagger 0.1 s por línea (+0.6 s si ya era visible). El texto (`#DCFF46`) se revela con `clip-path` en **salto instantáneo** (`transition:0s clip-path`) con delay `0.65 s + 0.13 s·n`, justo cuando la barra lo cubre (`inner2-scroll-02.jpg`).

#### 8.3.6 Listas y entradas por IntersectionObserver
- Observer propio: `[data-scroll-anime]`, `rootMargin:"-30% 0px"`, `threshold:0`, añade `is-scroll-anime` (se quita al salir por abajo si `data-is-once="false"`); 7 elementos en la home.
- **Awards**: `opacity 0; translateY(20px) → 0`, `.5s`, `transition-delay .06 s × n` (0.06…0.48 s). **Service**: `.home_service_item` `opacity 0, translateY(20px)→0` (0.5 s) y caracteres del nombre `scaleY(0)→1` desde abajo (`.3s cubic-bezier(0,0,.2,1)`, **10 ms por carácter**).
- **Rodillo**: ítem activo `#262626 → #fff` (`.15s color`); descripción carácter por carácter (`opacity .15s`, 30 ms/carácter, `--transition-delay`); ítems fuera de `−70° < rotX < 60°` quedan `visibility:hidden; opacity:0` (`.15s`).

#### 8.3.7 Rodillo de works (home): geometría medida
- Cada `li.home_works_item` arranca en `rotationX = −i·25° − 80°` con `transformOrigin "50% 50% −R"`, `R = altura_ítem × 3` (≈169×3 = **507 px**). Móvil: 21°, `R = altura×4`, offset 70°.
- Timeline: `rotationX "+=" (180 + 25·(n−1) − 12.5)`. Muestras `capScroll`: `translate3d(-50%, 482.863px, -352.427px) rotateX(-72.2492deg)`, `-97.25°`, `-122.25°` → cilindro R = 507 px con pasos de 25°. Activo si `|rotX| < 12.5°` (`data-item-active`). Alto del scrub `2π·R·(180+25(n−1))/360`.
- Sondeo `probes/drum-transition/drum-2250…3050.jpg`: BaSICA → Alche → ONE PIECE BASE → M@STER EXPO pasan por el centro (cambio de activo cada ≈200 px de scroll).

#### 8.3.8 Tarjeta "JUNNI IS…" (recruit): flip 3D scrubbeado y pinneado
1. `inner: rotationX −20, rotationY 90, scale .8` (`ease "sine"`, 0.1) con `item[0]: rotationX −20, skewY 10, scale 1.5`. 2. Cambio de caras (`data-visible`); la trasera recibe `data-circle-cursor="more_detail"`. 3. `inner: rotationX 0, rotationY 180` (0.15) + `item[1]` desde `skewX −30, skewY 10, scale 1.4` a 0. 4. `inner scale → 1252/670 ≈ 1.869` y pausa 0.3. Muestra: `rotateY(13.3958deg) rotateX(-2.9768deg) scale(0.9702)`. Resultado `desktop-scroll-10.jpg` (foto) → `-11.jpg` (video de 1127 px + círculo MORE DETAIL).

#### 8.3.9 Loops CSS
- **JOIN US**: `char-blinking 2.1s linear infinite`, delays `0.35 s × n` (7 caracteres); cada letra pasa de contorno `#DCFF46` (stroke `.0128em`, relleno transparente) a **blanco sólido** entre 1 % y 15 % del ciclo (≈0.29 s) y regresa (keyframes verificados en `all.css`).
- **Anillo**: `rotate-circle 15s linear infinite`.
- Contacto (React): `scale-up 2s infinite` (opacity .3→0, scale 1→1.75, 2.º anillo delay .8 s) y `messageSending 1.5s linear infinite` (translateY −0.3em, delays 0/.3/.6 s).

#### 8.3.10 `/about`: línea, máscara, Lottie scrub
- Espiral áurea SVG: `rect,path{stroke:#777;opacity:.1;transition:2s stroke-dashoffset}`; bloque pinneado con `scrub:1`.
- Foto OUTLINE con máscara de pincel: `mask-image:url(mask.webp)`, `mask-position center 100% → center 0`, `mask-size auto 200% → auto 500%`, `opacity 0→1`, 1 s `cubic-bezier(.115,.405,.24,1)`.
- **Lottie scrubbeada**: `baku-line-anime` recibe `goToAndStop(progress × totalFrames − 1, true)` en un ScrollTrigger `pin:true, scrub:true`.
- VALUES: cada ítem entra con `rotateX(90°→0)` (`.45s linear`); encabezados `scaleY` `.3s .2s cubic-bezier(0,0,.2,1)`.
- No hay contadores numéricos ni reveals de imagen por `clip-path` en la home.

### 8.4 Hovers y micro-interacciones
Todos detrás de `(hover:hover) and (pointer:fine)`; en táctil se sustituyen por posición (`data-center`).

| Elemento | Comportamiento | Propiedades / tiempos / easing | Evidencia |
|---|---|---|---|
| **Losetas KV** (estado cerrado, desktop) | `mouseover` en la cara front → `data-hover="true"` 1100 ms, luego `false`; la loseta da vuelta completa | `rotate-front`: `rotateX 360°→180°(22%)→−40°(47%)→10°(80%)→0°`; `rotate-back`: `180°→0°→−220°→−170°→−180°`; **1 s linear forwards** (el rebote va en los keyframes). Si es la loseta superior derecha (`data-panel 6`, o `3` en SP) el menú pasa a `black` a los 160 ms y a `white` a los 310 ms | `probes/kv-intro-flip/tilehover-00.jpg` |
| **Botón MENU** | 3 puntos ↔ X; el aro se redibuja al cerrar | `.menu_dot{transition:.38s transform}`; `::before/::after{transition:.38s cubic-bezier(.7,0,.4,.8)}` (width,height,left,right,transform); cierre: `menu-btn-circle 1s forwards` (borde por cuartos 20/40/60/80 % girando **−680°**) | `menu-00.jpg`, `menu-01.jpg` |
| **Panel del menú** | El círculo de 40 px crece a tarjeta `#111` de **340 px** (alto auto, radio 20 px); SP `calc(100vw−20px)×calc(100vh−20px)` | GSAP: `width/height` (0.3 s), luego `top −18 / right −24` (SP −10/−10) y `borderColor transparent` (0.35 s, `"<0.15"`), luego `.nav_item {opacity 0, y 15 → 1, 0}` stagger 0.05 en `"<0.3"`. Cierre: ítems a `opacity 0, y 15` (0.2 s), tarjeta vuelve al círculo (0.3 s), `top/right 0` (0.5 s), `opacity 0` en `"<0.45"`. Ease por defecto `power1.out` (el ease del constructor del timeline no se hereda) [probable]. Lenis stop; cursor `scale 0` | `menu-0*.jpg`, `m-menu-0*.jpg` |
| **Links de nav** (menú y footer) | Viñeta cuadrada (`.333em`, radio 2 px; lima en menú, `#1C1D21` en footer) → tachado; la actual se queda tachada | Entrada `.3s width .1s, .1s height`; salida `.3s width, .1s height .2s`; ancho final `calc(100% + .833em)` (footer) / `+1.1667em` (menú); en el menú existe también una regla simple `transition: width .25s` | `menu-hover-works.jpg`, `footer-link-hover-0*.jpg` |
| **Links SNS** | Subrayado lima 1 px | `::after{transform:scaleX(0); transform-origin:bottom right; transition:transform .4s cubic-bezier(.86,0,.07,1)}`; hover `scaleX(1)` con origen `bottom left` | `sns-hover-01.jpg` |
| **CTAs flipBtn** | Rodillo 3D: la etiqueta gira hacia arriba y aparece la cara inversa (pastilla rellena) | `.flipBtn{perspective:1000px}`; `.flipBtn_inner{transform-style:preserve-3d; transition:transform .2s; transform-origin:center bottom}`; hover `rotateX(-90deg) translateY(50%)`; cara back `rotateX(90deg) translateY(-100%)`, radio 6 px. Solo ≥769 px | `about-btn-*.jpg` (≤80 ms) |
| **Ítems del rodillo** | `#262626 → #fff`, descripción en cascada, cursor "MORE DETAIL" | `.15s color`, 30 ms por carácter | `drum-hover.jpg` |
| **Filas de Service** | Número outline → lima sólido; fila se oscurece desde una línea central | `::after` lima `scaleY 0→1` (0.1 s); capa `#1C1D21` con `clip-path: polygon(0 50%,100% 50%,100% 50%,0 50%) → polygon(0 0,100% 0,100% 100%,0 100%)` en **0.24 s**; nombre `#1C1D21 → #fff` | `desktop-scroll-07.jpg` (el hover forzado del sondeo no se pintó) |
| **Cards de la lista `/works`** (WebGL) | Imagen → **video** del proyecto | `uHover 0→1` (0.2 s); `video.currentTime = 0.1` al entrar | `probes/works-page/list-hover-0*.jpg` |
| **PREV/NEXT** (caso) | Igual (imagen → video); flecha `stroke-width:5px`; palabra muestra capa sólida `#F7F7F7` (0.3 s) | `uHover 0→1` 0.2 s | código |
| **PAGE TOP** | Chevrón gira y entra tarjeta oscura con baku "Hello ♡" | `.footer_pageTop_item{transition:transform .24s linear; backface-visibility:hidden}`; chevrón `rotateX(180deg)`; tarjeta (`min(258px,16.125vw)`, aspect 258/160, `#1C1D21`, radio 10 px) `rotateX(-180deg)→0`; contenido `opacity` con delay .12 s; Lottie `goToAndPlay(0)`; clic → `lenis.scrollTo("#top")` | `pagetop-hover-0*.jpg` |
| **Cookies** | OK → fondo lima; ✕ rota | `.cookie_ok:hover{background:#DCFF46;color:#070707}`; `.cookie_close:hover{transform:rotate(135deg)}`; detalle plegable con GSAP `height:auto` 0.3 s | CSS + código |
| **Links del cuerpo de caso** | Atenuado | `opacity .7` (desc) / `.5` (cuerpo) | CSS |

### 8.5 Cursor
El cursor nativo **se mantiene** (`cursorRules: []`, sin `cursor:none`). Encima: dos capas fijas `pointer-events:none`, z 99.

**Capa 1 — `.circleCursor`** (texto circular que gira)
- Tamaño `clamp(87px,67.615px+2.524vw,108px)` (104 px a 1440), `top/left:max(-54px,-4.59375vw)`. SVG `viewBox 0 0 100 100` con trazo circular y `<textPath textLength="310">` repitiendo "SCROLL DOWN・SCROLL DOWN・" o "MORE DETAIL・MORE DETAIL・"; Montserrat 400, 15 px (16 px en more_detail), tracking .08em; `rotate-circle 15s linear infinite`.
- **Seguimiento**: `translate(x,y)` con **lerp 0.1 por frame** (sin delta-time), verificado con las muestras `5.4 → 15.66 → 30.294` px para el puntero a 54 → 108 → 162 px.
- **Estados** (atributos): `data-active` true/false → `.circleCursor_inner` `scale(1|0)` con `transition .4s transform`; `data-type="scroll_down_front"` (texto blanco, punto lima, sobre tablero oscuro), `"scroll_down_back"` (negro, sobre lima), `"more_detail"` (`#DCFF46`; se activa en `[data-circle-cursor="more_detail"]`: 6 ítems del rodillo, CTA About, CTA Service, 2 links de recruit, tarjeta JUNNI IS, caras de la tarjeta). Con `data-flip-type="home_about"` usa `mix-blend-mode:difference`. Se oculta con el menú abierto (`[data-menu-open=true] ~ .circleCursor …{transform:scale(0)!important}`) y deja de mostrar "SCROLL DOWN" al empezar el texto del About.
- **Móvil**: solo en la home (`body[data-namespace=top]`), `z-index:5` (no 99), fijo `top:78.5%; left:50%`, `width:min(min(108px,17.875vw),min(108px,9.3342vh))` (≈74 px a 412), girando como sello.

**Capa 2 — `.gooeyCursor`** (estela de píxeles con contorno líquido)
- Rejilla de celdas de 60 px: `columns=floor(innerWidth/60)` (24), `rows=ceil(innerHeight/cell)` (15) → 360 `div[data-gooey-cursor-box]`.
- En `mousemove` la celda bajo el puntero hace `set({opacity:1,visibility:"visible"})` y otro `set` la apaga **0.2 s** después (TTL; sin interpolación; 118 cambios de opacidad en `capIntro`).
- Color del ancestro `[data-gooey-color]`: `yellow` → `#DCFF46`, `black` → `#000`, `transparent` (menú).
- **Filtro SVG `#gooey`** (verificado en `dom.html`): `feGaussianBlur stdDeviation=7` → `feColorMatrix` (alfa `20·a − 7`) → `feMorphology dilate radius=2` → `feComposite operator="out"`: da un **contorno ~2 px** del blob, no un relleno. Visualmente **sutil**; en `probes/desk-menu-works/menu-00.jpg` se ve punteado claro sobre la "N".
- Se oculta en móvil (`[data-agent=mobile]`, nodo eliminado ≤768) y durante transiciones (`[data-transitioned=false]`).

### 8.6 Transiciones de página
Swup **4.7.0** (`containers:["#swup"]`, `animationSelector:false`, `animateHistoryBrowsing:true`, `linkSelector:"a[href]"`, plugins Head, Scripts y RouteName con rutas `top /`, `about`, `works{/page/:page}*`, `works-detail /works/:worksId`, `recruit`, `service`, `any`). `body[data-transitioned=false]{pointer-events:none}` bloquea la interacción durante la transición.

**A) Por defecto: cuadrícula de losetas (`.overlay`)**
- 14 columnas (7 en ≤950); filas = `floor(innerHeight / (innerWidth/cols))` → **14×8** a 1440×900 (112 `<span>` `#111`, `--columns:14; --rows:8`).
- **show**: `fromTo(cells,{scale:0,opacity:0,borderRadius:20,transformOrigin:"50% 0%"},{scale:1.01,opacity:1,borderRadius:0})`, **0.4 s `power3.inOut`**, `stagger(i)=0.03·(fila + random(0,5))` (máx ≈0.42 s).
- **hide**: `{scale:0,opacity:0,borderRadius:20}`, `transformOrigin "50% 100%"`, **0.4 s `power2`** (= `power2.out`), mismo stagger.
- Secuencia: `visit:start` → `await overlay.show()` → liberar WebGL → `scrollTo(0)` → `lenis.stop()` → `content:replace` → `visit:end`: espera 300 ms → `init()` → 300 ms → `data-transitioned=true` → 300 ms → `data-pagehead=true` (arrancan los títulos) → `await overlay.hide()` → `lenis.start()` + `ScrollTrigger.refresh()`. ≈2.5 s más fetch. GA4 `page_view` manual en el hook `page:view`.
- Visto en `probes/hovers-grid-transition/grid-transition-00…03.jpg` (cubre de `#111` y se disuelve en cuadritos redondeados mientras "MISSION" crece por letras).

**B) "works": elemento compartido WebGL** (home/lista/caso → caso)
- El clic entrega el **mesh vivo** (plano con `VideoTexture`), su rect y su cargador (`passDataToWorksDetail`); el resto de meshes se destruye. `body[data-transition="works"]` oculta `main .container` y el footer hasta `data-transitioned=true`.
- `displayInFull()`: `lenis.scrollTo(0,{duration:.1})`, 200 ms después un timeline `defaults {ease:"power2.out"}`: `uProgress 0→1` en **1.2 s** (desde home) o **0.8 s** (desde lista); `position/uPosition` igual; `scale/uScale` 1.1 s (0.7 s); si no viene de home `uBorderRadius 10→0` en 0.7 s. A +900 ms (+700 ms) las 5 franjas `.works_detail_kv_shift_layer` (12vh = 108 px, `#1C1D21`; el borrador A decía `#F7F7F7`, incorrecto: el CSS y el DOM dan 5 capas carbón) hacen `scaleY→0` en 0.6 s `power2.out`, stagger .02 `from "end"`; luego aparece la barra superior (BACK TO INDEX + MENU, ≈118 px) y el contenido.
- Evidencia: `probes/drum-transition/worktrans-00…02.jpg` + `sheet-transition.jpg` (0.12 s: pantalla `#1C1D21`; 0.35 s: video de Alche ya cubre; 0.65 s: cabecera de 118 px). **Fase intermedia no capturada**; curvas y duraciones salen del código.
- **Regreso** (caso → lista): `uProgress 1→0` en 1.1 s `sine.out`, radio 0→10, demás planos `uAlpha→1` (0.5 s); se restaura `prevScrollTop`.

**C) Panel de contacto (isla React; no navega)**: layout y `.is-fixed` se desplazan `left −500px` (≤950: `−100vw`) en 0.5 s; el panel entra con `x: offsetWidth → 0` (0.5 s). Barrido líquido lima (`fill #DCFF46`) con el atributo `d` de un `<path>`: `M100 0 H100 Q100 50 100 100 H100z` → curva (0.5 s `power4.in`) → lleno (0.1 s `power1`) → curva paso 2 (0.1 s `sine.in`) → vacío (0.7 s `power4.out`); inverso al cerrar. **Confirmado por código y ahora también visto** (`probes/contact-panel/contact-02.jpg` a `-settled.jpg`): sobre la página (aquí `/about`) con el menú aún abierto, una **cuña lima `#DCFF46` en curva convexa** barre de derecha a izquierda y deja un panel claro (≈500 px, `#F7F7F7` con grano) con el título "CONTACT US" (junni, ≈48 px, flecha `»` arriba a la derecha); aparece el avatar de baku en círculo, un indicador de "escribiendo…" (3 puntos) y, unos segundos después, la burbuja del bot con 3 píldoras (フォーム / メール / 電話での問い合わせ). El ítem CONTACT del menú queda tachado (estado activo).

**D) Otros**: menú (tarjeta que crece desde el botón), 404 con física, cruce de 950 px (overlay + recarga).

### 8.7 WebGL, 3D y shaders
- **Escena**: un solo `canvas#canvas` (fixed, 1440×900, z 1, `pointer-events:none`, dentro de `div#top.container`). `WebGLRenderer({alpha:true, antialias:true})`, `setPixelRatio(min(2,dpr))`. `PerspectiveCamera(fov 60, aspect, 0.1, 1000)` en **z = 5** (verificado en el bundle `Y_={fov:60,…,position:{x:0,y:0,z:5}}`): a z=0 el viewport mide `2·5·tan30° = 5.7735` unidades de alto (1 px ≈ 0.00641 u a 900 px). Sin luces, sin postprocesado, sin modelos. `webglcontextlost` → `location.reload()`.
- **Objetos**: `Mesh(PlaneGeometry(1,1,100,100), ShaderMaterial{transparent:true})` por trabajo (5 en la home); miniaturas de navegación `PlaneGeometry(1,1,256)`. Texturas: `VideoTexture` de `/assets/images/works/{slug}.mp4` (`_min.mp4` en móvil por UA) e imágenes `/works/list/{slug}.jpg`; `LinearFilter`, `RGBAFormat`, `ClampToEdge`. Los videos se piden con `?t=Date.now()` (cache-busting; ver 13).
- **Sincronía DOM→GL**: cada frame se lee `getBoundingClientRect()` del placeholder (`.home_works_image` 900×506, `.works_list_item_image`, `.works_detail_kv`, `.works_detail_navi_item_image`) y se convierte a unidades de mundo.
- **Interacción**: el mouse **no** controla ningún uniform (0 apariciones de `uMouse`); todo depende de scroll (rotación DOM, velocidad) y hover (`uHover`).
- **Shaders propios** (4 pares vertex/fragment, 1 programa compilado en la captura: el rodillo, `shaders-runtime.glsl`):

| Shader | Uniforms | Qué hace |
|---|---|---|
| **Rodillo home** | `uTexture`, `uProgress` (init −1), `uActive`, `uSpAmp` | Vertex: `pos.y += uProgress·3`, luego rota cada vértice alrededor del eje X con ángulo función de su altura, `θ(y) = −cos(4·smoothstep(−uSpAmp, uSpAmp, y))`, rango −1 a +0.65 rad → barril asimétrico; las filas lejanas se comprimen y alejan. Fragment: `alpha = smoothstep(−0.7,0,z)·uActive`. `uProgress` se recalcula cada frame como `map(rotationX del <li> DOM, −25…25 → 0…1) − 0.5` (vía `gsap.getProperty`): **el WebGL es esclavo de la rotación CSS 3D**. `uSpAmp=2` (desktop) / `3` (≤768); `uActive` 0↔1 en 0.3 s |
| **Lista/rodillo de `/works`** (híbrido) | + `uImageTexture`, `uHover`, `uFreq`, `uType`, `uTarget`, `uScale`, `uViewSize`, `uPosition`, `uScrollProgress`, `uResolution`, `uVideo`, `uImage`, `uBorderRadius`, `uAlpha` | `uType` mezcla layouts **lista** (curvatura por velocidad: `uFreq=|scrollY − lerp(prev,scrollY,.2)|`, `z = mix(z, 1−cos((y+uPosition.y)·.48), smoothstep(−10,5,uPosition.y)·.005·uFreq)`) y **rodillo**; el toggle tweenea `uType` en 0.4 s `sine.out`. Fragment: `mix(imagen, video, uHover)`, esquinas por SDF en px, UV tipo `object-fit:cover` |
| **Expansión a pantalla completa** | `uProgress`, `uScale`, `uViewSize` | `startAt = uv.x·0.5; vp = smoothstep(startAt,1,uProgress); pos.xy *= 1 + (uViewSize/uScale − 1)·vp`: cada columna de vértices arranca con retraso según `uv.x` → **la izquierda crece primero** |
| **KV del caso** | `uProgress`, `uScrollProgress`, `uSpAmp`, `uBorderRadius`, `uAlpha` | Suma expansión + rodillo multiplicado por `(1−uProgress)·(1−step(uScrollProgress,0))`: llega curvo y se aplana. Fragment `alpha = mix(z+1, tex.a, uProgress)·uAlpha·máscaraRadio` |
| **Miniaturas "siguiente trabajo"** | `uHover`, `uTexture`, `uImageTexture` | Fundido imagen→video y la misma expansión |

- **Observado**: el video activo se ve como barril (bordes abombados, parte alta comprimida); el anterior se dobla hacia arriba como hoja de rolodex y el siguiente asoma abajo desvanecido (`drum-*.jpg`, `desktop-scroll-04.jpg`). Doblez por velocidad en `/works`: **sutil** (`velocity-00.jpg`).
- **Toggle `/works`**: pastilla flotante (≈160×80 px, `#111`, círculo lima con icono 3×3 = activo y icono de lista gris; el input real es `#toggle.toggle_checkbox`) que cambia `data-type` **list ↔ drumroll**: la cuadrícula se vuelve un barril central con el video y 12 trabajos (`probes/works-drumroll/to-drumroll-*.jpg`). Corrección: el borrador A lo llamaba "grid/list".
- **404 (Matter.js)**: `setClearColor("#dcff46")`, cámara en z=100, `gravity.y=−0.098`, `setInterval(createBody, 800)`, cada "404" es `Bodies.rectangle` (`frictionAir .025`, `restitution .2`, ángulo ±0.005π) con un plano texturizado `404.png`, color `#1C1D21`, `depthTest:false`, `DoubleSide`; suelo y paredes estáticos (`m-contact-0*.jpg`).
- **No es WebGL** aunque lo parezca: tablero KV, títulos del rodillo y tarjeta de recruit (CSS 3D), grano (PNG), gooey (SVG filter).
- Dead code: OrbitControls va en el bundle pero nunca se instancia.

### 8.8 Tokens de easing y duración
**Easings CSS (`css-analysis.cubicBeziers`, tolerando formato con/sin espacios)**
| Curva | Frec. | Uso |
|---|---|---|
| `cubic-bezier(.86,0,.07,1)` (easeInOutQuint) | 8 | Subrayados SNS/footer `transform .4s` |
| `cubic-bezier(0,0,.2,1)` (decelerate) | 4 | Reveals `scaleY` de caracteres (.5 s títulos, .3 s servicios/values) |
| `cubic-bezier(.7,0,.4,.8)` | 4 | Puntos del MENU → X (.38 s) |
| `cubic-bezier(.85,0,.15,1)` | 1 | Barra `theme-anime` (1 s) |
| `cubic-bezier(.72,-.3,.38,1)` | 1 | `page-title-anime` (1 s) con anticipación |
| `cubic-bezier(.115,.405,.24,1)` | 1 | Máscara de pincel de la foto About (1 s) |
| `linear` | 42 | Loops (`rotate-circle`, `char-blinking`, `messageSending`), flip PAGE TOP (.24 s), `rotate-front/back` (1 s), `value_item` (.45 s) |
| `ease` (default) | 3 + implícitos | cursor `.4s`, awards/service `.5s`, flipBtn `.2s`, color `.15s` |

**Easings GSAP**: `elastic.out(0.8,0.4)` (flip KV, 1.3 s) · `power3.inOut` (gap KV 0.2 s; overlay show 0.4 s) · `power2`/`power2.out` (overlay hide 0.4 s; expansión al caso 1.2/0.8 s; persianas del caso 0.6 s) · `sine.out` (caso→lista 1.1 s; `uType` 0.4 s) · `sine` (tarjeta recruit, scrub) · `power4.in → power1 → sine.in → power4` (morph SVG contacto 0.5/0.1/0.1/0.7 s) · `none` (parallax, scrubs) · default `power1.out` 0.5 s (menú, contacto, ítems de nav).
**Lenis**: `duration 7`, `1.001 − 20^(−10t)` (τ ≈ 0.234 s, 95 % a 0.7 s). **Cursor**: lerp 0.1 por frame.

**Duraciones**: micro 0.1–0.25 s (color .15, flipBtn .2, clip service .24, PAGE TOP .24, viñeta→tachado .1+.3, `uHover` .2) · estándar 0.3–0.5 s (menú .3, puntos .38, subrayado .4, celdas .4, cursor .4, awards/service .5) · larga 0.6–1.4 s (persianas caso .6, morph SVG .7, keyframes de 1 s, expansión WebGL 1.1–1.2, flip KV 1.3) · loops: escritura 1.5 s, pulso 2 s, parpadeo 2.1 s, anillo 15 s.
**Staggers**: losetas KV `.006 random` (+`.002` startAt) · persianas `.02 from end` · celdas de transición `0.03·(fila+rand 5)` · copias del eco `.01` · caracteres scrub `.08` (works `.05`) · nav `.05` · descripción rodillo 30 ms/car. · nombres service 10 ms/car. · awards 60 ms/ítem · resaltados 100/130 ms · JOIN US 350 ms/car.
**Keyframes**: `rotate-front/back`, `char-blinking`, `rotate-circle`, `menu-btn-circle`, `dot-left/right`, `page-title-anime`, `theme-anime`, `_scale-up_*`, `_messageSending_*`.

### 8.9 Sonido
**No aplica**: no hay audio. `hero.json → capHook.audioContexts: 0`, 0 coincidencias de `AudioContext`/`Howl`/`new Audio` en los bundles, `network.json → media` solo MP4 (todos `muted`), sin botón de sonido en el DOM. [confirmado]

---

## 9. Componentes (inventario y especificaciones)

> Todos los hovers van detrás de `(hover:hover) and (pointer:fine)`; en táctil se sustituyen por posición (`data-center`) o desaparecen. Medidas a 1440 salvo que se diga lo contrario.

### 9.1 Botón MENU (disparador fijo)
- **Anatomía**: `div.menu` (fixed, `top:38px; right:40px`, z 10) → `span.menu_text` "MENU" (junni 10 px, tracking 0.2em) + `button.menu_btn` 40×40 (`4em` con `font-size:10px`) con 3 puntos de 3 px (el central + `::before/::after` a 0.4em).
- **Variantes** por `data-type`: `white` (fondos oscuros: label `#FFF`, relleno `#111`, aro 2 px `#FFF`) y `black` (fondos lima/claros: label `#111`, círculo `#111` sólido, puntos blancos). Móvil: `top/left:20px`, aro 1 px. JS lo cambia en cada ScrollTrigger de sección (`opacity 0→1 .15s` al asignarse).
- **Abierto**: puntos → X (barras 0.4em × 3em a ±45°, `.38s cubic-bezier(.7,0,.4,.8)`); al cerrar el aro se redibuja por cuartos girando −680° (`menu-btn-circle` 1 s).
- **A11y**: el `button` está vacío, sin `aria-label` ni `aria-expanded`; el texto "MENU" queda fuera del botón. No copiar.

### 9.2 Menú desplegable (tarjeta que crece desde el botón)
- Desktop: tarjeta `#111`, radio 20 px, **340×657 px** (medido en `probes/contact-panel/contact-00.jpg` y `probes/desk-menu-works/menu-open.jpg`), anclada arriba-derecha; `max-width:90vw; max-height:90svh`; padding `90px 12.35% 60px`. Móvil: `calc(100vw−20px) × calc(100vh−20px)` (392×819 a 412×839), mismo radio.
- Lista: 6 ítems junni 24 px `#F7F7F7`, `gap:1em`; viñeta cuadrada lima 0.333em (8 px, radio 2 px) → tachado (9.5). Ítem actual = tachado permanente lima `calc(100% + 1.167em) × 0.167em`. CONTACT es un `<div>` (abre el panel 9.17), el resto `<a>`.
- Redes: grid 2 columnas (`repeat(2,auto)`, gap 1.889em × 2 px), Montserrat 18 px `#F7F7F7`, subrayado lima al hover (9.5), a 100 px de la lista.
- Scroll interno con `data-lenis-prevent` (`.nav_scroll`). Animación de apertura/cierre: 8.4.

### 9.3 CTA "flipBtn" (botón que rueda en 3D)
- Anatomía: `a.flipBtn` (perspective 1000 px) → `.flipBtn_inner` (preserve-3d, origen abajo-centro) → cara **front** (texto + icono) y cara **back** (rotada 90° en X, mismo texto). Hover: `rotateX(-90deg) translateY(50%)` en 0.2 s → asoma la pastilla rellena.
- Medidas: ancho `clamp(416px,338.462px+10.096vw,500px)` = **484 px** (about/service/caso), **462 px** (recruit); alto **87 px** (padding 1.1em arriba / 0.9em abajo); radio **6 px**; texto junni 29.04 px (28.08 en recruit) tracking 0.1em; icono en `left:100% + 1.5em` (chevron 0.467em o flecha externa 0.967em).
- Variantes (`data-flip-type`):

| Variante | Reposo | Hover (cara back) |
|---|---|---|
| `home_about` | texto y chevron `#1C1D21` sobre lima | fondo `#1C1D21`, texto `#DCFF46` |
| `home_service`, `works_detail`, `recruit_interview`, `recruit_apply` | texto `#1C1D21` sobre claro | fondo `#1C1D21`, texto `#F7F7F7` |
| `home_recruit`, `recruit_positions`, `recruit_joinus`, `service_faq` | texto `#F7F7F7` sobre oscuro | fondo `#F7F7F7`, texto `#1C1D21` |
| `wantedly` | padding 0.8667em, texto desplazado −5 % | fondo oscuro |
- En reposo **no hay caja ni borde**: se lee como texto + flecha; la forma solo existe en hover. El contenedor lleva `data-circle-cursor="more_detail"`. Móvil: sin flip, padding 0, 20 px, alineado a la izquierda.

### 9.4 Enlaces de texto
- Redes (menú/barra): subrayado `::after` 1 px `#DCFF46`, `scaleX 0→1`, origen derecha→izquierda al salir, `.4s cubic-bezier(.86,0,.07,1)`.
- "Cookie ポリシー": subrayado nativo, `text-underline-offset:.2em`, hover `#DCFF46`.
- Link de sitio en casos (WEBSITE): **resaltador lima** (`linear-gradient(0deg,#ddff47 0 100%)`), texto `#191A1D`, hover `opacity .7`. Links en el cuerpo del caso: `#9AC000`, hover `opacity .5`.
- "Googlemap" (`/about`): icono pin + subrayado `text-underline-offset:.25em`, `text-decoration-skip-ink:none`.

### 9.5 Navegación con viñeta → tachado (menú y footer)
`::before` cuadrado de 0.333em (lima en menú, `#1C1D21` en footer) que se estira en ancho hasta tachar la palabra (`.3s width .1s, .1s height`; salida `.3s width, .1s height .2s`). La página actual conserva el tachado (barra `#DCFF46` en menú, carbón en footer). Receta en 14.9.

### 9.6 Muro KV de losetas (36 / 18)
Grid 6×6 (3×6 móvil); cada `.home_kv_panel` tiene dos caras (`[data-panel-item=front|back]`, `backface-visibility:hidden`) con un *slice* de `kv_front.jpg` (`#1C1D21`) y `kv_back.jpg` (`#D3FF02`). Radio 9 px (→ 0 al abrir). Hover = `rotate-front/back` 1 s. Detalle en 3.2, 3.3, 8.1 y 8.4.

### 9.7 Título de sección con eco (`h2.repeatText`)
`position:absolute; left:50%; translate(-50%); top:min(180px,11.25vw)`; interior = `grid` de 7 `span` superpuestos (3 *lower* `data-ty` +20/+40/+60, 3 *upper* −20/−40/−60, 1 principal), contorno 1 px y relleno del color del fondo para que la copia superior tape a las inferiores. Colores de contorno: `#DCFF46` (WORKS), `#B8DE16` (SERVICE/AWARDS/RECRUIT); color final por `data-rep-txt-color` (`#FFF` / `#1C1D21`). `user-select:none; pointer-events:none`. En WORKS `top:0` (va dentro del pin). Colapso: 8.3.2.

### 9.8 Rodillo de proyectos (home)
`ul.home_works_list`: `position:absolute; top:50%; left:50%; perspective:500px; transform-style:preserve-3d; font-size:min(150px,9.375vw)`; cada `li.home_works_item` = `height:1.25em; line-height:1.25; display:flex; column; white-space:nowrap; transition:.15s visibility,opacity`; título Montserrat 700 con `data-size` normal/middle (0.8667em; 0.85em móvil)/small (0.8em); descripción JP debajo, un `<span>` por carácter. Inactivo `#262626`, activo/hover `#FFF`. Detrás, el placeholder 900×506 donde el canvas dibuja el video curvado. Geometría: 8.3.7; shader: 8.7.

### 9.9 Lista de servicios (filas)
Fila 127 px, `border-top:1px solid #DADADA`; número Barlow Condensed 700 90 px en contorno `#1C1D21` (relleno `#DCFF46` activo); nombre Barlow 600 63 px (un `span` por carácter); detalle Ryo Gothic 300 18 px `#777`. Hover: capa `#1C1D21` con `clip-path` desde la línea media (0.24 s), nombre blanco con letras `scaleY`, destello lima `scaleY` 0.1 s. Móvil: por `data-center`.

### 9.10 Grilla de premios
4 columnas × 21.12 % (`justify-content:space-between`), filas de 76.5 px, 7 logos PNG blancos 491×164 mostrados a 218×73, `user-select:none`, entrada fade-up 20 px escalonada 0.06 s. Móvil: 2 columnas de 43.75 %, gap 20 px.

### 9.11 Collage de fotos + tarjeta de video (Recruit)
4 fotos absolutas (radio 10 px; `img` interno `scale(1.3)` para el contra-parallax), 2 sangran fuera del viewport; tarjeta 603×369 → 1127×690 con dos caras (foto / video `junni_is.mp4`) que enlaza a `next.junni.co.jp`; anillo MORE DETAIL. Animación: 8.3.8.

### 9.12 Marquee "JOIN US"
Fila horizontal de bloques de 675 px, Lato 900 140.4 px, contorno 2 px `#DCFF46` (`-webkit-text-stroke`, relleno transparente), `padding:0 .192em`, espacio extra de 0.25em tras la palabra (`data-space`). Se desplaza con scrub (no es un loop infinito) y cada letra parpadea a blanco (`char-blinking`, 2.1 s, delays 0.35 s).

### 9.13 Anillo de texto (`.circleCursor`) y 9.14 estela gooey (`.gooeyCursor`)
Especificación completa en 8.5. Resumen: SVG `viewBox 0 0 100 100`, `textPath textLength=310` "SCROLL DOWN・" / "MORE DETAIL・", Montserrat 400 15–16 px, tracking .08em, giro 15 s, 87–108 px; la estela es una rejilla de 360 celdas de 60 px con filtro SVG `#gooey` (contorno de 2 px) y TTL 0.2 s.

### 9.15 Footer lima revelado
`footer{position:sticky; bottom:min(0px,100vh − 48.4375vw); z-index:0; border-radius:100px 0 0; background:#DCFF46; height:699px}`; contenido (z 2) pasa por encima; esquina de continuidad `.layout::after` (100×100 lima) + `::before` (99×99 `#1B1C20`). Menú 2 columnas (389 px a 50 px del borde), logo SVG 793×295, PAGE TOP (doble chevron 45×51 + Oswald 300) con tarjeta Lottie `baku-hello` al hover. Antes de revelarse el `footer` tiene `opacity:0` hasta que la página queda transicionada.

### 9.16 Banner de cookies
Fijo `bottom:30px; right:40px`, `width:460px`, `#070707`, radio 4 px, z 9 (móvil: 95 % de ancho, `bottom:20px`, áreas "texto ×" / "texto OK"). Grid de áreas texto | OK | ×; padding 1.5em 2em; texto Ryo Gothic 500 14 px lh 1.71 `#F7F7F7` con link subrayado. **OK**: junni, `border:1px solid #DCFF46`, radio 6 px, padding `.9286em .8571em .7143em`, `transition .25s` de fondo/color; hover relleno lima + texto `#070707`. **×**: dos barras de 2 px a 45°, hover gira a 135°. Detalle plegable (`.cookie_detail`) con GSAP `height:auto` 0.3 s y scroll interno de 4 px sobre `#333` [CSS; no visto abierto]. Entrada fade + `translateY(20px)` .25 s. Se analizó siempre oculto: no se aceptó.

### 9.17 Panel de contacto tipo chat (isla React `#contact`)
- **Visto** en `probes/contact-panel/contact-0*.jpg`: panel derecho de ≈500 px (100vw en <950) sobre fondo claro con grano; título "CONTACT US" (junni ≈48 px, flecha `»` para cerrar arriba a la derecha); avatar redondo de baku con halo gris; indicador de escritura (3 puntos `#CCC`, `messageSending 1.5s`); burbuja blanca del bot (radio 4/20/20 px, sombra `0 0 7px rgba(0,0,0,.1)`, Ryo Gothic 18 px lh 1.56, hora Montserrat 12 px `#999`); 3 opciones como **píldoras** (radio 20 px, borde 2 px `#CCC`; hover/checked `#1A1B1F` con texto `#F7F7F7`): フォーム / メール / 電話での問い合わせ.
- Pasos siguientes (CSS/DOM, no abiertos): respuesta del usuario en burbuja negra (radio 20/4/26/20 px), input negro con placeholder `#747474`, botón enviar de 40 px (icono lima si es válido), ilustración "thank you". **No se envió nada.**
- Apertura: layout y `.is-fixed` se desplazan `left:−500px` (0.5 s) y el panel entra con `x: offsetWidth→0`; barrido lima con morph SVG (8.6.C).

### 9.18 Encabezado de sección interno (`sectionTitle`)
Título EN Barlow Condensed 700 en contorno 1 px (`#F7F7F7` sobre oscuro / `#1C1D21` sobre claro), 76.9 px, lh 0.8, tracking 0.1em, caracteres `scaleY` (8.3.3) + subtítulo JP (15.4 px, tracking 0.2em) dentro de un `<p2>` inválido; margen 1.25em.

### 9.19 Titular de página (`pageHead`)
junni `min(164px,10.25vw)` `#F7F7F7`, centrado (max 90 %), padding 180 px arriba / 197 px abajo; letras con squash (8.3.4). Presente en ABOUT JUNNI, OUR WORKS, SERVICE.

### 9.20 Navegación de casos (PREV/NEXT, BACK TO INDEX)
- Barra superior: `#1C1D21`, 118 px, padding 50px 35px, "‹ BACK TO INDEX" Montserrat 15.4 px (`inner1-top.jpg`).
- PREV/NEXT: dos mitades 50/50 (`padding-top:50%`, imagen 2:1 vía WebGL), palabra Montserrat 700 96 px transparente + capa sólida `#F7F7F7` al hover (0.3 s), flecha 0.32em con trazo 2→5 px.
- Banda final: `#1A1B1E`, padding 158 px, "‹ BACK TO INDEX" junni 28.8 px (`inner1-scroll-08.jpg`).

### 9.21 Toggle de vista de `/works`
Píldora flotante abajo-centro (≈160×80 px, `#111`) con `button#toggle.toggle_checkbox[data-type=list|drumroll]`, perilla lima circular que se desplaza sobre dos iconos PNG (`/assets/images/works/toggle/list.png`, rejilla 3×3 y lista). Cambia `.works_list[data-type]` y el uniform `uType` (0.4 s `sine.out`).

### 9.22 Tarjeta de caso (`/works`)
Miniatura 16:9 (570×320) radio 10 px (WebGL: imagen → video en hover) → título Montserrat 700 ≈48 px `#FFF` → subtítulo JP ≈18 px gris. 2 columnas gap 89 px (1 columna en móvil). 12 por página, paginación `/works/page/N`.

### 9.23 Lettering, mascota y logos
Lockup JUNNI + "自由に、ユニークに。" (imagen/SVG); mascota baku en Lottie (`baku-welcome`, `baku-hello`, `baku-line-anime`, `baku-404`, `value-illust-anime-01…04`); `vision.svg` (lettering de VISION con blur 12 px → 0). Detalle en 7.

### 9.24 Capas globales
Grano `.noise` (3.1), `canvas#canvas` persistente, overlay de transición (`.overlay`, 14×8 `<span>` `#111`), copyright vertical, `svg#gooey`/`#navi` (filtros SVG). **Ausentes**: newsletter, selector de idioma, toggle de sonido, badges, contadores, breadcrumbs, buscador.

---

## 10. Responsive y móvil

Evidencia: `sheet-mobile.jpg`, `mobile.json`, `probes/mobile-menu-contact/*`. Pixel 7, 412 px (839 px útiles). Documento de 5 439 px (≈6.5 pantallas vs 11.7 en desktop).

- **Detección doble**: media queries (`not screen and (min-width:769px)` = móvil; 950 = corte principal) **y** `data-agent="mobile|pc"` por user agent (cursor gooey eliminado, videos `_min.mp4`, grano oculto). El script recarga la página al cruzar 950 px.
- **KV**: 3×6 losetas (136×134), imágenes verticales `sp_kv_front.jpg`/`sp_kv_back.jpg` (el logo desborda el viewport), reverso con ASOBIGOKORO / ╳ / TECHNOLOGY apilados y manifiesto en 5 líneas (`mobile-scroll-01.jpg`). Anillo SCROLL DOWN fijo a 78.5 % de altura (74 px, z 5), no es cursor. Se abre con swipe hacia arriba (`touchstart`/`touchend`).
- **MENU**: píldora a 20 px del borde; tarjeta casi a pantalla completa (inset 10 px, radio 20 px), ítems 23 px, redes 17.5 px.
- **Tipografía móvil** (5.2): títulos de sección 18vw = 74 px, lead 13.15 px (lh 2, tracking 0.075em), servicios 56/27.2/10.4 px, CTA 20 px, menú del footer 16.5 px, copyright 7.2 px; descripción del rodillo **7.27 px** (decorativa, anti-patrón).
- **Paddings** en % de un canvas de 850 px: `min(350px,41.18%)` arriba ≈170 px, `min(150px,17.65%)` abajo; persianas 10vh o `clamp(50px,13.636px+9.091vw,100px)`.
- **Works**: rodillo con 21° por ítem, R = altura × 4, offset 70°, `uSpAmp 3`, `font-size:min(90px,11.47vw)` (47 px), videos `_min.mp4`. **Los videos no aparecieron** en `mobile-scroll-03/04.jpg` (solo títulos tenues) [no verificado: ¿no arrancó el video en headless o el fallback `scrollBy` no disparó los callbacks?].
- **Service**: misma fila (número 56 px + bloque), detalle a 2 líneas; estado "hover" cuando la fila cruza el centro (`data-center`).
- **Awards** 2 columnas; **Recruit**: collage reposicionado (fotos 200–293 px, sangrado 10 %), tarjeta `min(402px,47.06vw) × min(246px,28.82vw)` radio 5 px, JOIN US 75.6 px con contorno 1 px, **CTA apilados** (JUNNI IS… arriba, RECRUIT abajo, separación `min(55px,24.34%)`, alineados a la izquierda).
- **Footer**: menú 2 columnas centrado (16.5 px), logo menor, PAGE TOP a la derecha, radio superior `clamp(25px,−90.508px+20.053vw,100px)`.
- **Se desactiva en móvil**: grano, gooey, flips de CTA y todos los hovers, tarjeta Lottie de PAGE TOP, hovers WebGL.
- **Scroll táctil**: Lenis `syncTouch:true`, `touchInertiaMultiplier:25` (reemplaza el momentum nativo); `ScrollTrigger.config({ignoreMobileResize:true})`. El gesto táctil del harness no movió la página y se usó `scrollBy` (`scroll.json → fallback`).
- **Transición por cuadrícula**: 7 columnas. **Contacto**: panel a 100vw.
- **Zoom bloqueado**: `maximum-scale=1, user-scalable=no`. Banner de cookies visible sobre el KV en móvil (`mobile-hero.jpg`).

---

## 11. Páginas interiores

### 11.1 Caso de estudio `/works/[slug]` (`sheet-inner1.jpg`, `inner-pages.json[0]`, `/works/alche-studio`)
1. **Barra superior** `#1C1D21`, 118 px: "‹ BACK TO INDEX" + MENU (`shots/inner1-top.jpg`).
2. **KV a sangre** 1425×802 px: el `div.works_detail_kv_image` está vacío en el DOM; lo pinta el canvas three.js con el video del proyecto (plano que llega curvado del rodillo y se aplana). Se cierra con **5 persianas de 108 px (12vh) `#1C1D21`**.
3. **Contenido** sobre `#F7F7F7`, contenedor 90 % (max 1300), `padding-top:min(200px,12.5%)` (178 px), 180 px abajo:
   - Título "Alche, Inc" Montserrat 700 76.9 px `#121212` + subtítulo JP 23 px `#6C6C6C`; línea de 1 px `#CCC`, 75 px de padding.
   - Metadatos en `dl` grid **38.46 % | 1fr** (gap 3.85 %): izquierda CLIENT / SCOPE / RELEASE / WEBSITE (grid 25 % | 1fr), derecha CREDIT (rol → nombre) (`inner1-scroll-01.jpg`).
   - Cuerpo centrado **900 px** (x 263): Ryo Gothic 17.2 px lh 2, figuras 900×506 radio 10 px separadas `clamp(45px,…,90px)`; soporta h2 (2.22em), h3, figcaption 0.8em `#777`, hr 0.5 px `#CCC`, iframes.
   - CTA **VISIT SITE ↗** (flipBtn, 484×84).
4. **PREV / NEXT** a sangre (2 × 713×356) con las capturas de los casos vecinos como planos WebGL (`inner1-scroll-07/08.jpg`).
5. **Banda BACK TO INDEX** `#1A1B1E`, 345 px; footer lima + barra.
- Diferencias con la home: fondo claro dominante, sin títulos de 18vw, datos alineados a la izquierda, lectura larga. Los PNG de microCMS pesan 1.2–7.8 MB.

### 11.2 `/about` (`sheet-inner2.jpg`, `inner-pages.json[1]`, `<title>ABOUT | 株式会社ジュニ</title>`)
Fondos alternados oscuro/claro con persianas (7 capas de 12vh) entre bloques:
1. **pageHead "ABOUT JUNNI"** (junni 147.6 px, único `<h1>` del sitio, partido en letras) (`inner2-top.jpg`).
2. **MISSION** (oscuro): sectionTitle + "ジュニが社会に対して果たすべき使命・役割"; 3 líneas JP bold 46.8 px `#DCFF46` reveladas con barra lima (`theme-anime`) y 2 párrafos 25.2 px lh 2.14 (`inner2-scroll-01.jpg`).
3. **VISION** (claro `#F7F7F7`): lettering `vision.svg` (`min(650px,40.6%)`, blur 12 px → 0), 2 líneas bold 28.8 px sobre resaltador lima `#D0FE02`, párrafo (`inner2-scroll-02.jpg`).
4. **VALUE** (oscuro): `ol` de 4 ítems en grid **12.48 % | 1fr | 16 %** (número / heading / ilustración): 01 CROSS & GROWTH, 02 FALL FORWARD, 03 PLAY & STUDY, 04 ASSERT & RESPECT; número Barlow 114 px contorno `#DDFE47`, kicker JP 15.4 px `#777`, heading Barlow 500 76 px, detalle 18.6 px `#777` lh 1.8, ilustración Lottie de línea blanca 2 px a la derecha; separadores 1 px `#333`; entrada `rotateX(90°→0)` (`inner2-scroll-03/04.jpg`).
5. **OUTLINE / 会社概要** (claro): `dl` grid **16.8 % | 1fr**, 21.2 px lh 1.25 tracking 0.1em; filas 会社名 / 英表記 / 代表者 / 設立 (2014年3月22日) / 資本金 (1,000万円) / 所在地 (Shinjuku 1-16-10, con "Googlemap") / 事業内容; foto de oficina de ≈475×475 px con `mask.webp`; fondo con **espiral áurea** `#777` al 10 % (`inner2-scroll-05/06.jpg`).
6. **CHARACTER** (oscuro): dibujo de línea del baku que se traza sobre la espiral (`baku-line-anime`, scrub), "名前：ジュニくん" 30 px bold (nombre `#DDFF47`) y párrafo (`inner2-scroll-07…10.jpg`).
7. Footer con ABOUT tachado (`inner2-scroll-11/12.jpg`).

### 11.3 `/works` (índice) (`probes/works-page/*`, `probes/works-drumroll/*`)
pageHead **"OUR WORKS"**; franja `#111` con **collage de miniaturas inclinadas** en los lados y texto intro gris centrado; toggle flotante; grilla de **2 columnas** (12 casos/página) con tarjetas WebGL (hover imagen→video); paginación PREV/NEXT + números. Modo **drumroll**: la grilla se vuelve un barril central con el video y 12 trabajos (POKÉMON CARD GAME, M@STER EXPO, HUGs BREED…). `<title>WORKS | 株式会社ジュニ</title>`.

### 11.4 `/service` (`probes/desk-menu-works/service-*.jpg`, curl)
pageHead "SERVICE" → **BUSINESS FIELD** "ジュニの事業領域" (lema + 4 áreas: WEB / DIGITAL CREATIVE, SERVICE / PRODUCT DEVELOPMENT, DIGITAL / REAL EXHIBITION PRODUCTION, BRAND / CONTENT STRATEGY DESIGN + párrafo centrado) sobre carbón → corte recto a claro → **PERFORMANCE** (6 servicios con descripción larga de 4–5 líneas, incluido el ejemplo propio "Fluffy HUGS" en NFT) → **FAQ** de **6** preguntas (cómo pedir, géneros, plazo 2–6 meses y presupuesto, alcance integral, mantenimiento con CMS, concursos) → CTA contacto. Solo capturado visualmente el arranque; el resto viene del HTML de `extra/service.html`.

### 11.5 `/recruit` (solo HTML con curl; `extra/recruit.html`; sin captura visual)
RECRUIT + lema "楽しむ心で生みだす最高のクリエイティブ" → SPECIAL (video colaboración VTuber/JUNNI) → POSITIONS (Planner, Web Director, Designer, Engineer, Back Office) → JOIN US (pitch deck) → OFFICE TOUR 360° → TV CM → INTERVIEW (4 entrevistas #3, #7, #11, #13 con READ MORE) → CONTACT. Reutiliza las variantes `recruit_*` de flipBtn.

### 11.6 404
Fondo lima `#DCFF46`, "404" gigante junni negro, "Page Not Found…" junni, baku pequeño; copias de "404" que caen con física Matter.js y se apilan abajo (`probes/mobile-menu-contact/m-contact-01.jpg`). Se sirve para cualquier ruta inexistente, incluidos `/contact`, `/robots.txt` y `/sitemap.xml` (todas con 16 390 B de HTML y estado 404).

### 11.7 Transición home → caso (`sheet-transition.jpg`)
0.12 s: pantalla `#1C1D21` uniforme; 0.35 s: el video del caso ya cubre el viewport; 0.65 s: aparece la barra superior de 118 px; 1.0–3.5 s: el KV sigue en loop (los últimos frames son contenido del video del cliente, no parte de la transición). Mecánica en 8.6.B.

---

## 12. Stack técnico y arquitectura front

| Tecnología | Evidencia | Confianza |
|---|---|---|
| **Astro** (SSG + islas) | `fw.astro:true`, `globals.Astro`, bundles `entry-hoisted/entry-client/entry-index`; `raw.html` (97 KB) ya trae todo el contenido y una sola `<astro-island client=load>` (ContactComponents) | confirmado |
| **Vite** | `__vite__mapDeps` en `chunk-index.CUQ0l2sh.js` | confirmado |
| **React 18** (solo isla de contacto) | `entry-client` (scheduler), `Symbol.for("react.element")`, CSS Modules con hash (`_container_8xdqt_53`) | confirmado |
| **Swup 4.7.0** + plugins Head, Scripts, RouteName | `"4.7.0"` en el bundle; `<html class="swup-enabled">`; `motion.json → transition.spa:true` | confirmado |
| **Lenis 1.1.8** | `window.lenisVersion="1.1.8"`; constructor leído literal (`duration:7`, `1.001−20^(−10t)`, `syncTouch:true`, `touchInertiaMultiplier:25`, `wrapper:document.body`) | confirmado |
| **GSAP 3.12.5 + ScrollTrigger 3.12.5** | `3.12.5` ×2 en `entry-hoisted`; `anticipatePin`, `toggleClass`, `scrub` en el código de la app; 4 `pin-spacer` en la home | confirmado |
| **three.js r162** (WebGL2) | `Hl="162"`, `canvas#canvas[data-engine="three.js r162"]`, `fov:60 … z:5`, 4 pares de shaders propios | confirmado |
| **lottie-web 5.12.2** (carga diferida) | `chunk-lottie.BeSRx13A.js` `"5.12.2"`, `import()` dinámico, JSON en `/assets/json/` | confirmado |
| **Matter.js** (solo 404) | gravedad −0.098, un cuerpo cada 800 ms; visto en `m-contact-01.jpg` | confirmado |
| IntersectionObserver propio | `{selector:"[data-scroll-anime]",rootMargin:"-30% 0px",threshold:0,addClass:"is-scroll-anime"}` | confirmado |
| microCMS (casos) | host `images.microcms-assets.io` (12 peticiones) | confirmado |
| AWS S3 + CloudFront | `server: AmazonS3`, `x-cache: Hit from cloudfront`, `s-maxage=31536000` | confirmado |
| Adobe Fonts kit `inh7kkz` + Google Fonts + `junni.ttf` | `network.json`, clases `wf-ryo-gothic-plusn-n4/n5-active`, `css-analysis.fontFaces` | confirmado |
| GA4 (`page_view` manual en `page:view`) | `network.json → hosts` (googletagmanager, google-analytics) | confirmado |
| Audio | ninguno (8.9) | confirmado |

**Falsos positivos descartados** (de `summary.json → libs`): **ScrollSmoother** (solo aparece como filtro dentro de ScrollTrigger), **SplitText** (no existe: los 390 `[data-char]` ya vienen en el HTML de Astro y la lógica es propia), **virtual-scroll** (clase interna de Lenis), **jQuery, Contentful, WordPress, YouTube, CustomEase** (0 coincidencias), **OrbitControls** (incluido pero nunca instanciado), **ScrollSmoother/Locomotive** (no hay scroll virtual: es scroll nativo suavizado por Lenis).

**Arquitectura front**: una clase por capa (menú, cursores, overlay, WebGL, scroll, lazy Lottie) instanciadas en `entry-hoisted`, un solo `requestAnimationFrame` (Lenis + cursor + three.js), estado de página por atributos (`data-namespace`, `data-transitioned`, `data-pagehead`, `data-agent`, `data-menu-open`, `data-type`, `data-active`), CSS global con nombres BEM-like (`home_works_item_title`) y CSS Modules solo en la isla React. El canvas y el menú viven **fuera** de `#swup` y sobreviven a las navegaciones.

---

## 13. Rendimiento, accesibilidad y SEO

### 13.1 Rendimiento (`network.json → perf`)
- Home desktop: `domContentLoaded 1 363 ms`, `load 5 322 ms`, 48 recursos al medir, **14 341 KB transferidos**.
- **Video ≈ 12.1 MB**: alche-studio 3.32, master-expo 2.80, basica 1.81, opb_app 1.77, 2nd-star-production 1.44, junni_is 1.26. Los 5 del rodillo se descargan y decodifican en paralelo aunque la sección esté fuera de pantalla.
- **JS ≈ 1.63 MB** de archivo: `entry-hoisted` 785 KB (three, GSAP, ScrollTrigger, Lenis, Swup, Matter, app), `chunk-lottie` 305 KB, gtag 187 KB, `entry-index` 141 KB y `entry-client` 134 KB (React), `chunk-index` 71 KB (GSAP duplicado), Typekit 32 KB.
- **Fuentes**: subsets JP de Typekit por XHR (457 + 612 KB), woff2 de Google ≈118 KB, `junni.ttf` 16 KB en TTF sin `font-display`.
- **Imágenes ≈ 579 KB** en la home (`kv_back.jpg` 187 KB, `kv_front.jpg` 93 KB, WebP de recruit 22–63 KB, `noise.png` 4.9 KB).
- **Antipatrones**: videos con `?t=Date.now()` (anula la CDN y re-descarga en cada navegación); PNG de microCMS sin optimizar (1.2–7.8 MB); toda la lógica y Matter.js en un solo bundle; `will-change` en cientos de elementos (opacity 113, transform 61, "transform, opacity" 216); ninguna imagen con `loading="lazy"`; 5 `VideoTexture` simultáneas.
- **Buenas prácticas**: un solo renderer/canvas persistente (`setPixelRatio ≤ 2`), Lottie con import dinámico, variantes `_min.mp4` en móvil, HTML estático en CloudFront, `invalidateOnRefresh`, `touchstart` pasivo, un solo bucle rAF. Consola sin errores (`console.json: []`; el único error de captura lo provoca la recarga al cruzar 950 px).

### 13.2 Accesibilidad (lo que NO se debe copiar)
- Sin `<h1>` en home ni en casos (solo 4 `h2` de sección; en `/about` sí hay `h1` partido en letras).
- Mensaje clave solo en imágenes de fondo (`kv_front.jpg`/`kv_back.jpg`): invisible a lectores y buscadores.
- Títulos duplicados 7 veces sin `aria-hidden`; texto partido por carácter (`<span data-char>`) sin `aria-label` en el contenedor (0 `role`, 0 `aria-expanded`, 8 `aria-label` sueltos de letras).
- Botón MENU sin nombre accesible; `outline:0` en `button`/`input` (foco invisible); zoom deshabilitado (`user-scalable=no`).
- **Sin `prefers-reduced-motion`** (`css-analysis.reducedMotion: []`): el elástico, la cola de 7 s de Lenis, los loops y el grano corren siempre.
- El gate del KV **no responde al teclado** (`html.lenis-stopped{overflow:hidden}`, sin `keydown` propio) [probable]; `body[data-transitioned=false]{pointer-events:none}` bloquea ≈2.5 s en cada navegación.
- HTML inválido `<p2>` (5 en `/about`); `user-select:none` en títulos, CTA y listas.
- Contraste: `#777` sobre `#F7F7F7` 4.18:1 (peso 300), `#777` sobre carbón 3.76:1, links `#9AC000` 1.98:1; texto de 7.27 px en móvil.
- **Lo bueno**: `lang="ja"`, landmarks `main/nav/footer`, listas semánticas (`ul/ol/dl`), `alt` en logos de premios y footer, hovers protegidos por `(hover:hover) and (pointer:fine)`, contraste alto en el texto principal (15.7:1).

### 13.3 SEO
`<html lang="ja">`; `<title>` home solo "株式会社ジュニ" y de internas `ABOUT | …`, `WORKS | …`, `Alche, Inc | WORKS | …`, `SERVICE | …`, `RECRUIT | …`; `meta description` JP; Open Graph completo (`og:title/site_name/description/locale ja_JP/type website/url/image ogp.jpg`) y Twitter Card `summary_large_image` con `@junni_jp`; `favicon.ico` + `favicon.png` (apple-touch). **Faltan**: `rel=canonical`, JSON-LD, `theme-color`, manifest, `sitemap.xml` y `robots.txt` (ambos devuelven la 404 con estado 404). HTML ya renderizado por Astro (bueno para SEO salvo el contenido-imagen del KV).

---

## 14. Cómo replicarlo (receta paso a paso)

### 14.1 Stack recomendado
Astro (o Next con export estático) + TypeScript; `gsap@3.12.5` (+ ScrollTrigger), `lenis@1.1.8`, `three@0.162.0`, `swup@4.7.0` (+ `@swup/head-plugin`, `@swup/scripts-plugin`), `lottie-web@5.12.2` (import dinámico), `matter-js` solo si haces una 404 con física. Todo con versiones fijas (son las medidas). Si subes de versión, revalida la sensación del `duration` de Lenis.

### 14.2 Estructura de proyecto
```
src/
  pages/ index.astro · about.astro · works/index.astro · works/[slug].astro · service.astro · recruit.astro · 404.astro
  layouts/Base.astro          # #swup + canvas#canvas + menú + cursores + overlay + .noise FUERA del contenedor swup
  components/ Kv.astro  Drum.astro  RepeatTitle.astro  FlipBtn.astro  Footer.astro  Cookie.astro  Contact.(tsx|astro)
  scripts/ scroll.ts (Lenis+ScrollTrigger) kv.ts shift.ts read-text.ts echo-title.ts drum.ts cursor.ts gooey.ts
           overlay.ts swup.ts gl/{renderer.ts,works.ts,shaders.ts}
  styles/ tokens.css (15) base.css layout.css
public/ fonts/junni.woff2 · images/kv_front.jpg kv_back.jpg noise.png · videos/{slug}.mp4 {slug}_min.mp4 · json/baku-*.json
```

### 14.3 Orden de construcción
1. Tokens y base (15): fuentes, `.noise`, escala fluida en `min(Xpx, X/16 vw)`.
2. Layout vacío con las 6 secciones y colores de fondo; footer sticky revelado (14.7).
3. Lenis + ScrollTrigger en un solo ticker (14.4).
4. KV de losetas con gate de primer gesto (14.5) y persianas (14.6).
5. Textos que se "leen" por carácter y títulos con eco (14.6, 14.7).
6. Menú tarjeta, flipBtn, viñeta→tachado, cursor circular + gooey (14.9, 14.10).
7. Canvas three.js persistente + rodillo CSS 3D con video curvado (14.8, 14.11).
8. Swup + overlay de cuadrícula; después el elemento compartido WebGL (14.12).
9. Páginas internas, panel de contacto, 404.
10. Accesibilidad: `prefers-reduced-motion`, teclado en el gate, `aria-label`, `aria-hidden` en copias, foco visible, zoom permitido. Rendimiento: reproducir solo el video activo, quitar `?t=Date.now()`, imágenes optimizadas.

### 14.4 Lenis con "cola larga" + ScrollTrigger en el mismo ticker
```js
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
gsap.config({ force3D: true });
ScrollTrigger.config({ ignoreMobileResize: true });
history.scrollRestoration = 'manual';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const lenis = new Lenis(reduce ? { lerp: 1 } : {
  duration: 7,                                               // en Lenis 1.1.x manda sobre lerp
  easing: t => Math.min(1, 1.001 - Math.pow(20, -10 * t)),   // 95 % a 0.7 s, 100 % a ~1.6 s
  syncTouch: true, touchInertiaMultiplier: 25, wheelMultiplier: 1, touchMultiplier: 1,
});
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(t => lenis.raf(t * 1000));                   // un solo bucle (aquí también cursor + render GL)
gsap.ticker.lagSmoothing(0);
```

### 14.5 Tablero split-flap con gate de primer scroll
```html
<section class="kv" data-gooey-color="yellow">
  <div class="kv__stage"><div class="kv__grid"></div></div>
  <div class="kv__mascot" aria-hidden="true"></div>
  <h1 class="sr-only">JUNNI — 自由に、ユニークに。</h1>   <!-- el sitio original NO lo tiene -->
</section>
```
```css
.kv{position:relative;height:100svh;background:#111;overflow:hidden}
.kv__stage{position:absolute;inset:0;perspective:1000px;transform-style:preserve-3d}
.kv__grid{display:grid;grid-template:repeat(6,1fr)/repeat(6,1fr);height:100%;
  gap:min(3px,.19vw,.31svh);transform:translateZ(-20px);transform-style:preserve-3d}
.tile{position:relative;transform-style:preserve-3d;will-change:transform}
.face{position:absolute;inset:0;backface-visibility:hidden;background-repeat:no-repeat;
  border-radius:min(10px,.625vw,1vh);overflow:hidden}
.face--front{background-color:#1c1d21;background-image:url(/images/kv_front.jpg);transform:rotateX(360deg)}
.face--back {background-color:#d3ff02;background-image:url(/images/kv_back.jpg); transform:rotateX(180deg)}
.tile.is-flip .face--front{animation:flipFront 1s linear forwards}   /* hover: vuelta con rebote en los keyframes */
.tile.is-flip .face--back {animation:flipBack  1s linear forwards}
@keyframes flipFront{0%{transform:rotateX(360deg)}22%{transform:rotateX(180deg)}47%{transform:rotateX(-40deg)}80%{transform:rotateX(10deg)}100%{transform:rotateX(0)}}
@keyframes flipBack {0%{transform:rotateX(180deg)}22%{transform:rotateX(0)}47%{transform:rotateX(-220deg)}80%{transform:rotateX(-170deg)}100%{transform:rotateX(-180deg)}}
@media (max-width:768px){.kv__grid{grid-template-columns:repeat(3,1fr);transform:translateZ(-30px)}}
```
```js
import { lenis } from './scroll.js';
const grid = document.querySelector('.kv__grid');
const SP = matchMedia('(max-width:768px)').matches;
const COLS = SP ? 3 : 6, ROWS = 6, DESIGN = SP ? [764, 1532] : [1536, 975];   // lienzo de diseño de la imagen
for (let i = 0; i < COLS * ROWS; i++)
  grid.insertAdjacentHTML('beforeend', '<div class="tile"><i class="face face--front"></i><i class="face face--back"></i></div>');
const tiles = [...grid.children];

function slice() {   // rebana una imagen "contain" centrada entre las losetas
  const W = innerWidth, H = innerHeight;
  const w = Math.min(W, H * DESIGN[0] / DESIGN[1]), h = w * DESIGN[1] / DESIGN[0];
  tiles.forEach((t, i) => {
    const x = -(W / COLS) * (i % COLS) + (W - w) / 2, y = -(H / ROWS) * Math.floor(i / COLS) + (H - h) / 2;
    for (const f of t.children) { f.style.backgroundSize = `${w}px ${h}px`; f.style.backgroundPosition = `${x}px ${y}px`; }
  });
}
slice(); addEventListener('resize', slice);

// El flip es un tween APARTE (1.3 s) para no alargar el timeline de 1.4 s
const flip = to => gsap.to(tiles, { rotateX: to, duration: 1.3, ease: 'elastic.out(0.8,0.4)',
  stagger: { each: 0.006, from: 'random' }, overwrite: true });
let opened = false;
const intro = gsap.timeline({ paused: true, onComplete: () => lenis.start(), onReverseComplete: () => (opened = false) })
  .to({}, { duration: 0.01, onStart: () => flip(-180) }, 0)
  .fromTo(grid, { gap: 'min(3px,.19vw,.31svh)', z: -20 }, { gap: 0, z: 0, duration: 0.2, ease: 'power3.inOut' }, 0.4)
  .to('.face', { borderRadius: 0, duration: 0.1 }, 0.6)
  .set('.kv', { backgroundColor: '#d3ff02', onReverseComplete: () => flip(0) }, 0.8)
  .set('.kv', { attr: { 'data-gooey-color': 'black' } }, 1.2)
  .to('.kv__mascot', { autoAlpha: 1, duration: 0.2 }, 1.2);

lenis.stop();
const open = () => { if (!opened) { opened = true; intro.play(); } };
addEventListener('wheel', e => e.deltaY > 0 && open(), { passive: true });
let y0 = 0;
addEventListener('touchstart', e => (y0 = e.touches[0].clientY), { passive: true });
addEventListener('touchend', e => y0 - e.changedTouches[0].clientY > 30 && open());
addEventListener('keydown', e => ['ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key) && open());  // mejora a11y
lenis.on('scroll', ({ scroll, direction }) => {            // reabrir el tablero al volver al tope
  if (opened && scroll < 200 && direction === -1) { lenis.stop(); intro.reverse(); }
});
ScrollTrigger.create({ trigger: '.kv', pin: true, anticipatePin: 1, start: 'top top', end: () => '+=' + innerHeight * 0.3 });
tiles.forEach(t => t.firstElementChild.addEventListener('mouseenter', () => {   // hover de loseta (solo cerrado)
  if (opened || t.classList.contains('is-flip')) return;
  t.classList.add('is-flip'); setTimeout(() => t.classList.remove('is-flip'), 1100);
}));
```

### 14.6 Persianas entre secciones + texto que se "lee" por carácter
```css
.blinds i{display:block;position:relative;height:clamp(50px,13.636px + 9.091vw,100px);
  background:var(--bg);transform-origin:top;will-change:transform}
.blinds i::after{content:"";position:absolute;left:0;right:0;bottom:99%;height:3px;background:inherit}   /* tapa la costura */
.read .ch{color:#ccea4e}                                            /* casi invisible sobre lima */
```
```js
document.querySelectorAll('.blinds').forEach(b => gsap.timeline({ scrollTrigger: {
    trigger: b, scrub: true, invalidateOnRefresh: true,
    start: () => `top bottom-=${b.offsetHeight}`, end: () => '+=' + Math.min(b.offsetHeight * 1.5, innerHeight * 0.5) } })
  .to(b.children, { scaleY: 0, duration: 0.2, stagger: { each: 0.02, from: 'end' } }));

document.querySelectorAll('.read').forEach(p => {
  p.setAttribute('aria-label', p.textContent.trim());
  p.innerHTML = [...p.textContent].map(c => `<span class="ch" aria-hidden="true">${c}</span>`).join('');
  gsap.to(p.querySelectorAll('.ch'), { color: '#111', duration: 0.6, stagger: 0.08, ease: 'none',
    scrollTrigger: { trigger: p, scrub: true, start: 'top bottom-=10%', end: 'bottom center+=10%' } });
});
```

### 14.7 Título con eco que colapsa + footer revelado
```css
.echo{display:grid;font:400 min(288px,18vw)/.75 'Fredoka',sans-serif;color:transparent;-webkit-text-stroke:1px #dcff46}
.echo > span{grid-area:1/1;will-change:transform;background:var(--bg)}      /* el fondo hace que la copia superior tape a las inferiores */

.page{position:relative;z-index:2;background:#1C1D21}                       /* contenido encima */
.site-footer{position:sticky;bottom:min(0px,100vh - 48.4375vw);z-index:0;border-radius:100px 0 0 0;background:#DCFF46;height:699px}
.page::after{content:"";position:absolute;top:100%;left:0;width:100px;height:100px;background:#DCFF46;border-radius:100px 0 0 0}
```
```js
function echoTitle(el, { half = 3, step = 20, color = '#fff' } = {}) {
  const word = el.textContent, offs = [];
  for (let i = 1; i <= half; i++) offs.push({ y: step * i, s: 'lower' }, { y: -step * i, s: 'upper' });
  el.setAttribute('aria-label', word);
  el.innerHTML = offs.map(o => `<span aria-hidden="true" data-s="${o.s}">${word}</span>`).join('') + `<span aria-hidden="true">${word}</span>`;
  offs.forEach((o, i) => gsap.set(el.children[i], { yPercent: o.y }));              // ±20/40/60 %
  const h = el.offsetHeight * half * step / 100;
  gsap.set(el, { marginTop: h * 0.5, paddingBottom: h });
  const up = el.querySelectorAll('[data-s=upper]'), low = el.querySelectorAll('[data-s=lower]');
  gsap.timeline({ scrollTrigger: { trigger: el, scrub: true,
      start: () => `top bottom-=${el.offsetHeight * 0.5}`, end: () => '+=' + (innerHeight - el.offsetHeight * 0.1) } })
    .to(up,  { yPercent: 0, duration: 0.3, stagger: { each: 0.01, from: 'end' } }, 0.1)
    .to(low, { yPercent: 0, duration: 0.3, stagger: { each: 0.01, from: 'start' } }, '<')
    .to(el,  { marginTop: 0, paddingBottom: 0, duration: 0.3 }, '<')
    .set([...up, ...low], { opacity: 0 }, '<0.18')
    .to(el.children, { webkitTextFillColor: color, webkitTextStrokeColor: color, duration: 0.03 }, '<');
}
document.querySelectorAll('[data-echo]').forEach(el => echoTitle(el, { color: el.dataset.echo || '#fff' }));
```

### 14.8 Rodillo: títulos en CSS 3D + video curvado en WebGL esclavo de la rotación
```html
<div class="drum" data-gooey-color="yellow">
  <div class="drum__stage"></div>              <!-- placeholder 900×506 centrado: el plano GL se coloca encima -->
  <ul class="drum__list"><li class="drum__item" data-slug="basica"><a href="/works/basica" data-cursor="more">BaSICA</a></li><!-- … --></ul>
</div>
```
```css
.drum__list{position:absolute;top:50%;left:50%;translate:-50% -50%;perspective:500px;transform-style:preserve-3d;font-size:min(150px,9.375vw)}
.drum__item{position:absolute;height:1.25em;line-height:1.25;display:flex;flex-direction:column;align-items:center;white-space:nowrap;
  transform-style:preserve-3d;transition:visibility .15s,opacity .15s}
.drum__item a{font:700 1em/1 Montserrat,sans-serif;color:#262626;transition:color .15s}
.drum__item[data-active] a{color:#fff}
.drum__item[data-hidden]{visibility:hidden;opacity:0;pointer-events:none}
```
```js
const SP = matchMedia('(max-width:768px)').matches, ANGLE = SP ? 21 : 25, OFFSET = SP ? 70 : 80;
const items = gsap.utils.toArray('.drum__item');
const R = () => items[0].offsetHeight * (SP ? 4 : 3);                      // ≈ 507 px a 1440 (169 × 3)

const planes = items.map(li => {                                            // un plano 1×1 (100×100 segmentos) por trabajo
  const video = Object.assign(document.createElement('video'), { src: `/videos/${li.dataset.slug}${SP ? '_min' : ''}.mp4`,
    muted: true, loop: true, playsInline: true, preload: 'metadata' });
  const mat = new THREE.ShaderMaterial({ transparent: true, vertexShader: DRUM_VERT, fragmentShader: DRUM_FRAG,
    uniforms: { uMap: { value: new THREE.VideoTexture(video) }, uRoll: { value: 0 }, uRadius: { value: 0.45 }, uActive: { value: 0 } } });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, 100, 100), mat);
  mesh.userData = { li, video }; scene.add(mesh); return mesh;
});

const tl = gsap.timeline({ paused: true });
items.forEach((li, i) => tl.fromTo(li,
  { rotationX: -i * ANGLE - OFFSET, xPercent: -50, transformOrigin: () => `50% 50% -${R()}px` },
  { rotationX: `+=${180 + ANGLE * (items.length - 1) - ANGLE / 2}`, ease: 'none',
    onUpdate() { const r = gsap.getProperty(li, 'rotationX');
      li.toggleAttribute('data-active', Math.abs(r) < ANGLE / 2);              // activo a ±12.5°
      li.toggleAttribute('data-hidden', !(r < 60 && r > -70)); } }, 0));
ScrollTrigger.create({ trigger: '.drum', animation: tl, scrub: true, pin: true, anticipatePin: 1, invalidateOnRefresh: true,
  end: () => '+=' + 2 * Math.PI * R() * (180 + ANGLE * (items.length - 1)) / 360,
  onToggle: s => planes.forEach(p => gsap.to(p.material.uniforms.uActive, { value: s.isActive ? 1 : 0, duration: 0.3 })) });

function syncDrum() {                          // cada frame: rotación CSS → uRoll y plano sobre el placeholder
  const r = document.querySelector('.drum__stage').getBoundingClientRect();
  const u = 2 * 5 * Math.tan(THREE.MathUtils.degToRad(30)) / innerHeight;       // px → mundo (fov 60, z 5)
  planes.forEach(m => {
    const rot = gsap.getProperty(m.userData.li, 'rotationX');
    m.material.uniforms.uRoll.value = gsap.utils.mapRange(-ANGLE, ANGLE, 0, 1, rot) - 0.5;
    m.scale.set(r.width * u, r.height * u, 1);
    m.position.set((r.left + r.width / 2 - innerWidth / 2) * u, -(r.top + r.height / 2 - innerHeight / 2) * u, 0);
  });
}
// Mejora: reproducir solo el video activo (el sitio reproduce los 5 a la vez)
```
```glsl
// vertex: cilindro estándar (el sitio usa una función de ángulo no lineal θ(y)=-cos(4·smoothstep(...)), esta es una versión simplificada)
uniform float uRoll; uniform float uRadius; varying vec2 vUv; varying float vDepth;
void main(){
  vUv = uv; vec3 p = position;
  float theta = clamp((p.y + uRoll * 3.0) / uRadius, -1.5708, 1.5708);
  p.y = uRadius * sin(theta); p.z = uRadius * (cos(theta) - 1.0); vDepth = p.z;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
// fragment
uniform sampler2D uMap; uniform float uActive; varying vec2 vUv; varying float vDepth;
void main(){ gl_FragColor = vec4(texture2D(uMap, vUv).rgb, smoothstep(-0.7, 0.0, vDepth) * uActive); }
```

### 14.9 Micro-interacciones CSS: botón rodillo, viñeta→tachado, subrayado
```css
.flip{display:inline-block;perspective:1000px;font:400 clamp(25px,20.385px + .601vw,30px)/1 'Fredoka',sans-serif;letter-spacing:.1em}
.flip__in{position:relative;display:inline-block;transform-style:preserve-3d;transition:transform .2s;transform-origin:bottom center}
.flip__face{display:flex;justify-content:center;padding:1.1em 1.5em .9em;border-radius:6px;backface-visibility:hidden}
.flip__face--front{color:#1c1d21}
.flip__face--back{position:absolute;inset:0;color:#dcff46;background:#1c1d21;transform:rotateX(90deg) translateY(-100%);transform-origin:top center}
@media (hover:hover) and (pointer:fine) and (min-width:769px){.flip:hover .flip__in{transform:rotateX(-90deg) translateY(50%)}}

.navlink{position:relative;padding-left:1.333em}
.navlink::before{content:"";position:absolute;left:0;top:50%;translate:0 -50%;width:.333em;height:.333em;background:#dcff46;border-radius:2px;
  transition:width .3s,height .1s .2s}
.navlink:hover::before,.navlink[aria-current=page]::before{width:calc(100% + 1.1667em);height:.1667em;transition:width .3s .1s,height .1s}

.uline{position:relative}
.uline::after{content:"";position:absolute;left:0;bottom:-1px;width:100%;height:1px;background:#dcff46;transform:scaleX(0);
  transform-origin:bottom right;transition:transform .4s cubic-bezier(.86,0,.07,1)}
.uline:hover::after{transform:scaleX(1);transform-origin:bottom left}
@media (prefers-reduced-motion:reduce){.flip__in,.navlink::before,.uline::after{transition:none}}
```

### 14.10 Cursor de texto circular + estela gooey en contorno
```html
<div class="ccursor" data-active="true" data-type="scroll-light" aria-hidden="true"><div class="ccursor__in"><svg viewBox="0 0 100 100">
  <path id="ring" d="M 0,50 a 50,50 0 1,1 0,1 z" fill="none"/><text><textPath href="#ring" textLength="310">SCROLL DOWN・SCROLL DOWN・</textPath></text></svg></div></div>
<div class="gooey" aria-hidden="true"><div class="gooey__grid"></div></div>
<svg width="0" height="0" style="position:absolute"><filter id="goo-outline">
  <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="b"/>
  <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -7" result="g"/>
  <feMorphology in="g" operator="dilate" radius="2" result="o"/><feComposite in="o" in2="g" operator="out"/></filter></svg>
```
```css
.ccursor{position:fixed;top:-54px;left:-54px;z-index:99;width:clamp(87px,67.615px + 2.524vw,108px);aspect-ratio:1;pointer-events:none;will-change:transform}
.ccursor__in{transition:transform .4s}.ccursor[data-active=false] .ccursor__in{transform:scale(0)}
.ccursor svg{width:100%;height:100%;overflow:visible;animation:spin 15s linear infinite}
.ccursor text{font:400 15px Montserrat,sans-serif;letter-spacing:.08em;fill:#fff}
.ccursor[data-type=more] text{fill:#dcff46;font-size:16px}
@keyframes spin{to{transform:rotate(360deg)}}
.gooey{position:fixed;inset:0;z-index:99;pointer-events:none}
.gooey__grid{display:grid;grid-template-columns:repeat(var(--cols),1fr);height:100%;filter:url(#goo-outline)}
.gooey__grid i{opacity:0;background:var(--goo,#dcff46)}
@media (hover:none),(max-width:768px),(prefers-reduced-motion:reduce){.gooey{display:none}}
```
```js
const cur = document.querySelector('.ccursor'), pos = { x: 0, y: 0 }, tgt = { x: 0, y: 0 };
addEventListener('mousemove', e => { tgt.x = e.clientX; tgt.y = e.clientY; onGoo(e); });
gsap.ticker.add(() => { pos.x += (tgt.x - pos.x) * 0.1; pos.y += (tgt.y - pos.y) * 0.1;   // lerp 0.1 por frame
  cur.style.transform = `translate(${pos.x}px,${pos.y}px)`; });
document.querySelectorAll('[data-cursor]').forEach(el => {
  el.addEventListener('mouseenter', () => (cur.dataset.type = el.dataset.cursor));
  el.addEventListener('mouseleave', () => (cur.dataset.type = 'scroll-light'));
});
const grid = document.querySelector('.gooey__grid');
const cols = Math.floor(innerWidth / 60), cell = innerWidth / cols, rows = Math.ceil(innerHeight / cell);
grid.style.setProperty('--cols', cols); grid.innerHTML = '<i></i>'.repeat(cols * rows);
let last = -1;
function onGoo(e) {                                                  // celda bajo el puntero: opacity 1 → 0 a los 0.2 s
  const i = Math.floor(e.clientY / cell) * cols + Math.floor(e.clientX / cell);
  if (i === last || !grid.children[i]) return; last = i;
  const c = e.target.closest('[data-gooey-color]')?.dataset.gooeyColor;
  grid.style.setProperty('--goo', c === 'black' ? '#000' : '#dcff46');
  gsap.timeline().set(grid.children[i], { opacity: 1 }).set(grid.children[i], { opacity: 0 }, 0.2);
}
```

### 14.11 Curvatura por velocidad, expansión por columnas y esquinas (GLSL original)
```glsl
// a) lista /works: el plano se curva según la velocidad de scroll
uniform float uVelocity, uWorldY;
vec3 velocityBend(vec3 p){ p.z += (1.0 - cos((p.y + uWorldY) * 0.48)) * 0.005 * uVelocity; return p; }

// b) expansión hacia el KV: cada columna arranca con retraso según uv.x (la izquierda crece primero)
uniform float uProgress; uniform vec2 uFrom, uTo;
vec3 expandFromLeft(vec3 p, vec2 uv){ float t = smoothstep(uv.x * 0.5, 1.0, uProgress); p.xy *= mix(vec2(1.0), uTo / uFrom, t); return p; }

// c) esquinas redondeadas (SDF en px) + object-fit: cover en el fragment
uniform vec2 uSize, uTexSize; uniform float uRadiusPx;     // uRadiusPx: 10 → 0 durante la expansión
float roundedMask(vec2 uv){ vec2 q = abs((uv - .5) * uSize) - (uSize * .5 - uRadiusPx);
  return 1.0 - smoothstep(-1.0, 1.0, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRadiusPx); }
vec2 coverUv(vec2 uv){ float rs = uSize.x / uSize.y, rt = uTexSize.x / uTexSize.y;
  vec2 s = rs > rt ? vec2(1.0, rt / rs) : vec2(rs / rt, 1.0); return (uv - .5) * s + .5; }
```

### 14.12 Transición por cuadrícula (Swup 4) y elemento compartido
```css
.overlay{position:fixed;inset:0;z-index:1001;display:none;pointer-events:none;grid-template-columns:repeat(var(--cols),1fr)}
.overlay.is-on{display:grid}.overlay span{background:#111;will-change:transform,opacity}
```
```js
import Swup from 'swup'; import SwupHeadPlugin from '@swup/head-plugin'; import SwupScriptsPlugin from '@swup/scripts-plugin';
const ov = document.querySelector('.overlay'); let cells = [];
function buildGrid() {
  const cols = matchMedia('(max-width:950px)').matches ? 7 : 14, rows = Math.floor(innerHeight / (innerWidth / cols)); // 14×8 a 1440×900
  ov.style.setProperty('--cols', cols); ov.innerHTML = '<span></span>'.repeat(cols * rows);
  cells = [...ov.children].map((el, i) => ({ el, row: Math.floor(i / cols) }));
}
const delay = i => 0.03 * (cells[i].row + gsap.utils.random(0, 5));
const show = () => new Promise(res => { ov.classList.add('is-on');
  gsap.fromTo(cells.map(c => c.el), { scale: 0, opacity: 0, borderRadius: 20, transformOrigin: '50% 0%' },
    { scale: 1.01, opacity: 1, borderRadius: 0, duration: 0.4, ease: 'power3.inOut', stagger: delay, onComplete: res }); });
const hide = () => new Promise(res => gsap.fromTo(cells.map(c => c.el), { transformOrigin: '50% 100%', borderRadius: 0 },
  { scale: 0, opacity: 0, borderRadius: 20, duration: 0.4, ease: 'power2.out', stagger: delay, onComplete: () => { ov.classList.remove('is-on'); res(); } }));
buildGrid();
const swup = new Swup({ containers: ['#swup'], animationSelector: false, animateHistoryBrowsing: true, plugins: [new SwupHeadPlugin(), new SwupScriptsPlugin()] });
swup.hooks.replace('animation:out:await', async () => { lenis.stop(); await show(); });
swup.hooks.replace('animation:in:await', async () => { await new Promise(r => setTimeout(r, 600)); await hide(); lenis.start(); ScrollTrigger.refresh(); });
```
```js
// Elemento compartido: el plano del trabajo (mesh vivo del renderer persistente) se expande al KV del caso
async function expandToKV(mesh, kvEl, fromHome) {
  lenis.scrollTo(0, { duration: 0.1 }); await new Promise(r => setTimeout(r, 200));
  const u = 2 * 5 * Math.tan(Math.PI / 6) / innerHeight, r = kvEl.getBoundingClientRect(), U = mesh.material.uniforms;
  U.uFrom.value.set(mesh.scale.x, mesh.scale.y); U.uTo.value.set(r.width * u, r.height * u);
  const d = fromHome ? 1.2 : 0.8; lenis.stop();
  gsap.timeline({ defaults: { ease: 'power2.out' }, onComplete: () => { lenis.start(); ScrollTrigger.refresh(); } })
    .to(U.uProgress, { value: 1, duration: d }, 0)
    .to(mesh.position, { x: (r.left + r.width / 2 - innerWidth / 2) * u, y: -(r.top + r.height / 2 - innerHeight / 2) * u, duration: d }, 0)
    .to(U.uRadiusPx, { value: 0, duration: 0.7 }, 0)
    .add(() => gsap.to('.kv-blinds i', { scaleY: 0, duration: 0.6, ease: 'power2.out', stagger: { each: 0.02, from: 'end' } }), fromHome ? 0.9 : 0.7);
}
```

### 14.13 Barrido lima del panel de contacto (morph de `d` en SVG)
```js
const path = document.querySelector('.sweep path');          // <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path fill="#DCFF46"/>
gsap.timeline()
  .set(path, { attr: { d: 'M100 0 H100 Q100 50 100 100 H100z' } })
  .to(path, { attr: { d: 'M100 0 H40 Q-20 50 40 100 H100z' }, duration: 0.5, ease: 'power4.in' })
  .to(path, { attr: { d: 'M100 0 H0 Q0 50 0 100 H100z' }, duration: 0.1, ease: 'power1' })
  .to(path, { attr: { d: 'M100 0 H100 Q100 50 100 100 H100z' }, duration: 0.7, ease: 'power4.out' });  // vaciar y revelar el panel
```
(Los puntos de control de `d` son aproximados: el sitio usa 4 pasos con las duraciones 0.5/0.1/0.1/0.7 s de 8.6.C; la forma exacta no se midió.)

---

## 15. Design tokens

```css
:root{
  /* colores */
  --c-ink:#111111;          /* negro tinta: KV, juntas, tarjeta de menú, celdas de transición */
  --c-carbon:#1C1D21;       /* fondo base, cara frontal de losetas, texto sobre lima/claro */
  --c-carbon-2:#1A1B1E;     /* banda BACK TO INDEX */  --c-carbon-3:#1B1C20; /* pieza de esquina del footer */
  --c-cookie:#070707;
  --c-lime:#D3FF02;         /* fondos About/KV reverso, persianas por defecto */
  --c-lime-accent:#DCFF46;  /* footer, contornos, hover, viñetas, 404 */
  --c-lime-dark:#B8DE16;    /* contorno de títulos sobre claro */
  --c-lime-pale:#CCEA4E;    /* estado inicial del texto About */
  --c-lime-mark:#DDFF47;    /* resaltadores / números VALUES (#DDFE47) / VISION (#D0FE02) */
  --c-paper:#F7F7F7;        /* fondos claros y texto sobre oscuro */
  --c-white:#FFFFFF;
  --c-dim:#262626;          /* nombres inactivos del rodillo */
  --c-gray-initial:#2F3032; /* estado inicial del texto Recruit */
  --c-gray-text:#777777;  --c-gray-meta:#6C6C6C;  --c-line:#DADADA;  --c-link:#9AC000;
  --noise:url(/assets/images/noise.png); --noise-opacity:.2;

  /* fuentes */
  --f-display:'junni',sans-serif;                       /* propia, TTF 400 */
  --f-jp:'ryo-gothic-plusn','Zen Kaku Gothic New',sans-serif; /* Adobe Fonts 400/500 (300/700 declarados) */
  --f-sans:'Montserrat',sans-serif;                     /* 400/500/700 */
  --f-cond:'Barlow Condensed',sans-serif;               /* 500/600/700 */
  --f-black:'Lato',sans-serif;                          /* 900 marquee */
  --f-pagetop:'Oswald',sans-serif;                      /* 300 */

  /* escala tipográfica (1440 → fórmula) */
  --fs-title-section:min(288px,18vw);   /* 259.2 */   --fs-title-page:min(164px,10.25vw);  /* 147.6 */
  --fs-marquee:min(156px,9.75vw);       /* 140.4 */   --fs-drum:min(150px,9.375vw);        /* 135 · ×.8667 · ×.8 */
  --fs-num:min(100px,6.25vw);           /* 90 */      --fs-service:min(70px,4.375vw);      /* 63 */
  --fs-case-title:clamp(64px,49.231px + 1.923vw,80px);  /* 76.9 */
  --fs-cta:clamp(25px,20.385px + .601vw,30px);          /* 29.04 */
  --fs-lead:clamp(20px,12.615px + .962vw,28px);         /* 26.47 */
  --fs-recruit:min(22px,1.375vw);                       /* 19.8 */
  --fs-nav:24px; --fs-footer-nav:min(24px,1.5vw); --fs-sns:clamp(15px,10.385px + .601vw,20px);
  --fs-body-case:clamp(14px,10.308px + .481vw,18px);    /* 17.23 */  --fs-copy:clamp(8px,5.231px + .361vw,11px);
  --lh-jp:2.14; --lh-jp-recruit:2.27; --lh-display:.75; --lh-num:.8;
  --ls-jp:.1em; --ls-cta:.1em; --ls-nav:.05em; --ls-ring:.08em; --ls-menu:.2em;

  /* espaciado y layout (lienzo de diseño 1600 px; todo escala con el ancho) */
  --canvas:1600px;
  --sec-pad-top:min(550px,34.375%);  --sec-pad-bottom:min(120px,7.5%);  --sec-pad-bottom-recruit:min(210px,13.125%);
  --title-top:min(180px,11.25vw);    --shift-h:100px;  /* <950: clamp(50px,13.636px + 9.091vw,100px); internas 12vh; móvil 10vh */
  --w-service:min(1450px,90.625%);   --w-awards:72.5%; --w-case:min(1300px,90%); --w-body:min(900px,90%);
  --gap-kv:min(3px,.1919vw,.3077svh); --tile:240px; --cell-gooey:60px; --overlay-cols:14; /* 7 en ≤950 */

  /* radios */
  --r-tile:9px; --r-photo:10px; --r-cta:6px; --r-cookie:4px; --r-menu:20px; --r-pill:20px; --r-footer:100px; /* <950: clamp(25px,-90.508px + 20.053vw,100px) */

  /* easings */
  --e-quint:cubic-bezier(.86,0,.07,1);   --e-decel:cubic-bezier(0,0,.2,1);   --e-menu:cubic-bezier(.7,0,.4,.8);
  --e-bar:cubic-bezier(.85,0,.15,1);     --e-title:cubic-bezier(.72,-.3,.38,1);  --e-brush:cubic-bezier(.115,.405,.24,1);
  /* JS: Lenis easing t => min(1, 1.001 - 20^(-10t)) ; GSAP: 'elastic.out(0.8,0.4)', 'power3.inOut', 'power2.out', 'sine.out' */

  /* duraciones */
  --d-color:.15s; --d-flip-btn:.2s; --d-row:.24s; --d-menu-card:.3s; --d-dots:.38s; --d-underline:.4s; --d-cursor:.4s;
  --d-reveal:.5s; --d-blind-case:.6s; --d-keyframe:1s; --d-expand-home:1.2s; --d-expand-list:.8s; --d-tiles:1.3s;
  --d-overlay:.4s; --d-lenis:7s; --d-ring:15s; --d-blink:2.1s;
  --s-tiles:.006s; --s-blinds:.02s; --s-echo:.01s; --s-chars:.08s; --s-nav:.05s; --s-overlay:.03s;

  /* z-index */
  --z-canvas:1; --z-layout:2; --z-kv:3; --z-cursor-mobile:5; --z-cookie:9; --z-menu:10; --z-cursor:99; --z-overlay:1001; --z-noise:calc(infinity);
}
```

---

## 16. Patrones reutilizables para skills

- `smooth-scroll-lenis` — Lenis 1.1.8 con `duration:7` + curva `1.001−20^(−10t)` (95 % a 0.7 s), `syncTouch`, sincronizado con ScrollTrigger y el rAF de three; `lenis.stop()` durante intro, menú y transiciones.
- `intro-gate-primer-scroll` — (nuevo) la intro no es un preloader: Lenis detenido hasta el primer `wheel`/swipe; luego un timeline de 1.4 s abre el tablero (home).
- `tablero-split-flap-losetas` — (nuevo) 6×6 (3×6 móvil) losetas de dos caras con una imagen rebanada por `background-position`, volteo `rotateX 0→−180` `elastic.out(0.8,0.4)` stagger random 0.006; hover con keyframes de rebote.
- `persianas-cambio-color` — (nuevo, equivale a `cambio-color-fondo-scroll`) 4 franjas del color saliente que se encogen en `scaleY` scrubbeado con stagger 0.02 `from:end` entre secciones; cambian también el tema del menú/copyright.
- `cambio-color-fondo-scroll` — fondo por sección (carbón → lima → carbón → blanco roto → carbón → lima) con ScrollTriggers que alternan `data-type` del menú y color del copyright.
- `texto-lectura-por-caracter` — (nuevo) cada carácter en `<span data-char>` pasa de un color casi invisible a su color final con scrub y `stagger:.08` (About `#CCEA4E→#111`, Recruit `#2F3032→#F7F7F7`).
- `titulo-eco-colapsa` — (nuevo) título a 18vw en contorno 1 px con 6 copias apiladas (±20/40/60 %) que colapsan con scrub y terminan en relleno sólido.
- `tipografia-display-gigante` — títulos `min(288px,18vw)` con `line-height:.75` y contorno `-webkit-text-stroke`, en WORKS/SERVICE/AWARDS/RECRUIT.
- `seccion-pinned-scrub` — KV (+0.3·vh), título de works, rodillo y tarjeta de recruit con `pin:true`, `anticipatePin:1`, `scrub:true`.
- `rodillo-3d-proyectos` — (nuevo, variante de `escena-3d-scroll-driven`) lista CSS 3D a R=507 px, 25° por ítem, y plano WebGL con video curvado cuya `uProgress` lee la rotación CSS.
- `escena-3d-scroll-driven` — canvas three.js fijo y persistente cuyos planos siguen placeholders DOM por `getBoundingClientRect` cada frame.
- `parallax-capas` — fotos del collage con `y` por `data-y` y contra-parallax `−0.05×` en la `img` interna (`scrub`, `ease:none`).
- `scroll-horizontal-scrub` — (nuevo, no es marquee infinito) "JOIN US" se desplaza en `x:−width` ligado al scroll, con letras que parpadean a blanco (`char-blinking`).
- `flip-boton-3d` — (nuevo, variante de `hover-boton-relleno`) CTA sin caja que rueda `rotateX(-90deg)` en 0.2 s y revela una pastilla rellena.
- `hover-subrayado-animado` — subrayado de 1 px `scaleX` con `cubic-bezier(.86,0,.07,1)` .4 s, entra por un lado y sale por el otro (redes).
- `nav-vineta-tachado` — (nuevo) viñeta cuadrada que se estira hasta tachar el ítem; la página actual queda tachada.
- `hover-fila-clip-path` — (nuevo, variante de `lista-indice-proyectos`) fila de servicios que se oscurece desde la línea media con `clip-path` 0.24 s y número que pasa de contorno a relleno.
- `reveal-letras-stagger` — caracteres `scaleY 0→1` desde abajo (títulos internos .5 s, nombres de servicio 10 ms/carácter, descripción del rodillo 30 ms).
- `fade-up-intersection` — IntersectionObserver propio (`rootMargin:-30% 0px`, clase `is-scroll-anime`) con fade-up 20 px y delays de 0.06 s (premios, servicios).
- `reveal-imagen-mascara` — (nuevo, variante de `reveal-imagen-clip-path`) foto de OUTLINE revelada con `mask-image` de pincel animando `mask-position/size` 1 s.
- `cursor-con-etiqueta` — anillo SVG de texto (`textPath`) "SCROLL DOWN・" / "MORE DETAIL・" que gira 15 s y sigue el mouse con lerp 0.1; cambia por `data-circle-cursor`.
- `cursor-blend-difference` — el texto del anillo usa `mix-blend-mode:difference` sobre el CTA ABOUT JUNNI.
- `cursor-custom` — variante de rejilla: estela gooey de celdas de 60 px (TTL 0.2 s) con filtro SVG que deja solo un contorno de 2 px.
- `menu-overlay-fullscreen` — tarjeta `#111` radio 20 px que crece desde el botón circular (340 px desktop, casi pantalla completa en móvil) con ítems en cascada.
- `transicion-pagina-overlay` — Swup 4 + cuadrícula 14×8 (7 columnas móvil) de celdas `#111` con `0.03·(fila+rand 5)`, 0.4 s `power3.inOut` entrada / `power2` salida.
- `transicion-elemento-compartido` — el mesh WebGL del proyecto se expande al KV del caso (1.2 s / 0.8 s `power2.out`, columnas con retraso por `uv.x`) y luego caen las persianas.
- `panel-chat-contacto` — (nuevo) panel lateral de 500 px con barrido lima (morph de `d` en SVG) y UI de chat con baku, indicador de escritura y respuestas en píldoras.
- `footer-revelado-sticky` — (nuevo, variante de `footer-tipografia-gigante`) footer `position:sticky; bottom:…; z-index:0` con esquina superior izquierda de 100 px, logo gigante y PAGE TOP con tarjeta Lottie.
- `grano-papel-overlay` — (nuevo, equivale a `shader-grano` en CSS) `noise.png` 200×200, `opacity:.2`, `mix-blend-mode:multiply`, `position:fixed; z-index:calc(infinity)`; oculto en móvil.
- `mascota-lottie-scrub` — (nuevo) baku en Lottie (`goToAndPlay` en la intro, hover de PAGE TOP, `goToAndStop` por scroll en `/about`).
- `texto-vertical-japones` — copyright en `writing-mode:vertical-rl` pegado al borde derecho (`position:sticky`) que cambia de color por sección (aquí el texto es latino).
- `banner-cookies-custom` — tarjeta `#070707` abajo-derecha 460 px con botón OK de borde lima y × que gira 135°.
- `case-study-plantilla` — KV a sangre en WebGL + ficha `dl` (CLIENT/SCOPE/RELEASE/WEBSITE/CREDIT) + cuerpo de 900 px + VISIT SITE + PREV/NEXT + BACK TO INDEX.
- `lista-indice-proyectos` — `/works` en 2 columnas con tarjetas WebGL (imagen→video en hover) y toggle lista ↔ rodillo (`uType`).
- `grid-editorial-columnas` — no hay grid de 12 columnas: columna central simétrica con paddings en % del ancho de un lienzo de 1600 px.

---

## 17. Evidencia, verificación e incertidumbres

> **Evidencia cruda no incluida en el repo.** Los archivos citados en este análisis (`hero.json`, `motion.json`, `fluid-type.json`, `css-analysis.json`, `network.json`, `all.css`, `extra/*`, `shaders-*.glsl`, bundles de JS, etc.) provienen de la captura original y **no se distribuyen**. Solo se incluyen las capturas de pantalla en `referencias/capturas/junni/`: `shots/`, las hojas `sheet-*.jpg` y los sondeos/imágenes citados en `probes/` y `extra/` (misma ruta relativa que en el texto; un nombre sin directorio se busca en esas carpetas). Cualquier otra ruta es solo trazabilidad y no se puede abrir.

### 17.1 Qué verifiqué y cómo (contra evidencia cruda, esta edición)
Contrasté las 40 afirmaciones de la tabla (más una veintena de comprobaciones menores de valores sueltos) de los borradores A/B y del documento parcial con `grep` en `assets/js/*`, `all.css`, `css-analysis.json`, `hero.json`, `fluid-type.json`, `network.json`, `raw.html`, `extra/*.html`, curl de rutas públicas y mirando las hojas de contacto y capturas:

| # | Afirmación | Cómo | Resultado |
|---|---|---|---|
| 1 | Lenis 1.1.8 y opciones (`duration:7`, `1.001−20^(−10t)`, `syncTouch`, `touchInertiaMultiplier:25`, `wrapper:document.body`) | grep literal en `entry-hoisted` | confirmado |
| 2 | `elastic.out(0.8,0.4)` flip 1.3 s stagger `.006 random` + `startAt .002`, gap `min(min(3px,.1919vw),.3077svh)` → 0, `z −20→0` | grep en el timeline del KV | confirmado |
| 3 | Swup 4.7.0, three r162 (`Hl="162"`), GSAP/ScrollTrigger 3.12.5 (×2), lottie 5.12.2 | grep de versiones | confirmado |
| 4 | Overlay: 14/7 columnas, filas `floor(innerHeight/(innerWidth/cols))` (`--rows:8`), show 0.4 s `power3.inOut` origen `50% 0%`, hide 0.4 s `power2` origen `50% 100%`, stagger `.03·(fila+rand 0–5)` | clase `xc`/`jd` en el bundle | confirmado (los defaults 0.7 s/`none` de la clase base se sobreescriben) |
| 5 | Reverso del tablero con `scroll<200 && dir −1`, `scrollRestoration="manual"`, swipe por `touchPos.y` | grep | confirmado |
| 6 | Cursor gooey: 360 celdas, `data-gooey-cursor-box`, `stdDeviation=7` | grep en bundle y `dom.html` | confirmado |
| 7 | IntersectionObserver propio (`-30% 0px`, `is-scroll-anime`) | grep | confirmado |
| 8 | Cámara `fov:60` z=5; `uSpAmp` 3 (≤768) / 2 | grep | confirmado |
| 9 | Perspectiva 500 px, `font-size:min(150px,9.375vw)`, item `1.25em` del rodillo | `all.css` | confirmado (B usaba 8.4vw/1000 px: corregido) |
| 10 | Grano: `opacity:.2`, `multiply`, `z-index:calc(infinity)`, `display:none` móvil | `all.css` | confirmado |
| 11 | Persianas 100 px, `transform-origin`, `::after` 3 px, `clamp(50px,13.636px+9.091vw,100px)` <950 | `all.css` | confirmado |
| 12 | Capas de persiana por grupo (home 4, about 7, caso 5, service/recruit 7) | conteo en `raw.html`/`extra/*.html` | corregido |
| 13 | Color/alto de persianas del caso (12vh, `#1c1d21`) | `all.css` | confirmado (A decía `#F7F7F7`) |
| 14 | `repeatText`: `top:min(180px,11.25vw)`, `min(288px,18vw)`, WORKS `top:0` | `all.css` | confirmado |
| 15 | Tipografías medidas (259.2/140.4/135/117/108/90/63/29.04/28.08/26.47/24/21.6 px, lh y tracking) | `hero.json → typo` | confirmado |
| 16 | Fluidez: h2 184.32 px @1024, 288 @1920 | `fluid-type.json` | confirmado |
| 17 | Pesos de color: carbón 155 114, `#F7F7F7` 51 111, lima 30 773, `#111` 18 114, `#DCFF46` 10 139 | `hero.json → colors.bg` | confirmado |
| 18 | `cubicBeziers` y frecuencias (8/4/4/1/1/1; `linear` 42) | `css-analysis.json` | confirmado |
| 19 | Sin `prefers-reduced-motion`, sin `::selection` propio, scrollbar `width:0` | `css-analysis.json` | confirmado |
| 20 | `junni.ttf` TrueType sin `font-display`, 16 376 B | `css-analysis.fontFaces`, `extra/` | confirmado |
| 21 | `@media` 950/769/577/430/800 y hover gate (≈52 usos) | `css-analysis.mediaQueries` | confirmado |
| 22 | Footer sticky, `border-radius:100px 0 0`, `clamp(25px,…,100px)`, `opacity:0` previo | `all.css` | confirmado |
| 23 | Círculo del cursor: `clamp(87px,67.615px+2.524vw,108px)` desktop; móvil `top:78.5%`, 74 px medidos, z 5 | `all.css`, `mobile.json` | confirmado (z 5 corregido) |
| 24 | Cookie: 460 px, `bottom:30px; right:40px`, OK lima, `transition .25s` | `all.css` | confirmado |
| 25 | Rodillo y paneles KV (`rotate-front/back` 1 s linear forwards) | `all.css` | confirmado |
| 26 | `<title>` de la home e internas | grep en HTML | confirmado (A no los registró) |
| 27 | Sin canonical, JSON-LD ni `theme-color`; 0 `<h1>` en home; 4 `h2` de sección + 1 de contacto | grep en `raw.html` | confirmado |
| 28 | OG/Twitter completos (`ogp.jpg`, `@junni_jp`) | grep | confirmado |
| 29 | `sitemap.xml` y `robots.txt` = HTML 404 de 16 390 B | curl/`extra/` | confirmado |
| 30 | `/contact` es 404 | `curl -L` (301 → `/contact/` → 404) | confirmado, matizado |
| 31 | CONTACT del menú es `div`, no `a` | `raw.html`/`mobile.json` | confirmado; panel visto con sondeo nuevo |
| 32 | `AudioContext/Howl/new Audio` = 0 | grep | confirmado |
| 33 | Perf: DCL 1 363 ms, load 5 322 ms, 14 341 KB, 48 recursos | `network.json` | confirmado |
| 34 | Videos con `?t=Date.now()` | `network.json → media` | confirmado |
| 35 | `viewport` con `maximum-scale=1, user-scalable=no` | `hero.json → meta` | confirmado |
| 36 | FAQ de `/service`: 6 preguntas | `extra/service.html` | corregido (se decía 5) |
| 37 | Eco de títulos: `data-ty`, `data-delay`, estructura 7 `span` | `capIntro` + código | confirmado |
| 38 | Contraste: `#F7F7F7`/`#1C1D21` 15.72:1, `#111`/`#D3FF02` 16.25:1, `#777`/`#F7F7F7` 4.18:1 | recálculo WCAG 2.x | confirmado |
| 39 | Los 4 pins de la home (`pin-spacer`: 1170, 2555–2750, 2273, 1611 px) | `scroll.json`/`capIntro` | confirmado |
| 40 | Hojas de contacto: orden y contenido de las 10 secciones, 7 logos de premios, footer tachado, menú 340 px | lectura visual de `sheet-*.jpg` y shots | confirmado |

### 17.2 Correcciones hechas a los borradores y al parcial
1. **FAQ de `/service`**: 5 → **6** preguntas.
2. **Persianas del KV del caso**: el parcial decía 4 capas y el borrador A 5 capas `#F7F7F7`; el HTML da **5 capas** y el CSS `#1C1D21` (12vh = 108 px). Añadidos los conteos por página (home 4×3, about 7×4, service 7×2, recruit 7×3).
3. **Panel de contacto**: A lo marcaba "no verificado visualmente" y B "no visto". Lo abrí con un sondeo nuevo (`probes/contact-panel/`) y está descrito (barrido lima, panel claro de ≈500 px, chat de baku, 3 píldoras, `data-namespace=contact`, URL sin cambio).
4. **Contradicción 404**: B decía que clicar CONTACT terminó en la 404; el DOM muestra que CONTACT es un `div` sin `href` y el sondeo nuevo abrió el panel sin navegar. La 404 que se ve en `m-contact-01.jpg` corresponde a la ruta `/contact` (301→`/contact/`→404) y no al clic [probable; el script de ese sondeo no se conserva].
5. **Anillo móvil**: `z-index:5` y 74 px (no 99/108), y existe una regla genérica `min(108px,22.5vw)` que la regla de `body[data-namespace=top]` anula.
6. **Receta del rodillo (B13-5)**: `font-size` del ítem era `min(135px,8.4vw)` y `perspective:1000px`; el CSS real es `min(150px,9.375vw)` y `500px`; también se corrigió el uso de propiedades `-webkit-text-fill-color` en GSAP (se usan en camelCase) y se pasó la fuente del eco a `line-height:.75`.
7. **Overlay**: aclarado que los defaults de la clase base (0.7 s, `ease:none`, `each:.05`) se sobreescriben con 0.4 s / `power3.inOut` / `power2` y stagger por fila (el borrador B mezclaba ambas lecturas).
8. **Logo móvil**: añadido que el logo desborda el viewport (J e I recortadas), visible en `mobile-intro-03000ms.jpg` y no mencionado en A.
9. **A11y**: confirmados `<p2>` (5 en `/about`), solo 8 `aria-label` (letras sueltas) y `h1` solo en `/about`.
10. A dejó sin registrar el `<title>` de las páginas internas; ya consta en 13.3 (verificado con curl).

### 17.3 Lo que queda dudoso
- **Videos del rodillo en móvil**: no aparecen en `mobile-scroll-03/04.jpg` [no verificado: timing de headless vs `scrollBy`].
- **Retraso por carácter** de `page-title-anime` (no está en el CSS) [no verificado].
- **Estela gooey**: confirmada por código; muy sutil en capturas (contorno 2 px, TTL 0.2 s).
- **Rebote intermedio del flip KV**: confirmado por código; la ráfaga (≈300 ms por frame) solo captó estado final.
- **Fase intermedia** de la transición de elemento compartido y la forma exacta de los 4 pasos del morph SVG del contacto (se vio inicio/fin, no la curva intermedia).
- **Pesos 300/700 de Ryo Gothic**: solo 400/500 aparecen activos en el kit; 300/700 podrían ser sintéticos.
- **Cobertura de minúsculas de `junni.ttf`**: la 404 sugiere que existen [probable].
- **Gate no accesible por teclado**: por lectura de código; no probado con sondeo.
- **`/recruit`**: solo texto (curl); sin captura visual. **Pasos 2+ del chat de contacto**: solo CSS.
- **Hover de filas de Service**: el estado forzado por el sondeo no se pintó; se toma de `desktop-scroll-07.jpg` (fila 05 oscura) y del CSS.
- Easing por defecto de los tweens del menú (`power1.out`): el timeline declara `ease:"power3.out"` que no hereda a los hijos [probable].
- Autoría: la mención "in-house" se deduce del copyright de la fuente; no hay créditos en el DOM.

### 17.4 Fallos y límites de la captura
- `errors.json → fluid-768` lo provoca el propio sitio: recarga con `location.reload()` al cruzar 950 px, por eso no hay medición a 768.
- `motion.json → hovers.diff` vacío: los hovers viven en pseudo-elementos, hijos o JS; se cubrieron con CSS y sondeos.
- El banner de cookies se capturó y luego se ocultó; nunca se aceptó. Ningún formulario (contacto, newsletter) se envió.
- Tiempos de intro/ráfagas con ±300 ms (los screenshots con WebGL tardan ≈300 ms). Gesto táctil móvil sustituido por `scrollBy`.
- Sondeos usados: 5 de movimiento (`kv-intro-flip`, `drum-transition`, `hovers-grid-transition`, `works-page`, `works-drumroll`), 2 de estructura (`desk-menu-works`, `mobile-menu-contact`) y 1 nuevo (`contact-panel`) sobre `/about` con el menú y el panel de contacto abiertos.
