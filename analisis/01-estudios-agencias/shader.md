# Shader (Shader Development Studio) — Análisis de diseño "del esqueleto a la piel"

> **URL:** https://www.shader.se · **Fecha de captura:** 2026-12-10 · **Categoría:** `experiencia-inmersiva` (secundaria: agencia-estudio) · **Páginas analizadas:** home `/` (28 pasos de scroll virtual desktop + 14 móvil), `/accessibility-statement` (captura completa), `/work/ehealth-arena` (HTML SSR + sondeo visual de la plantilla), sitemap, robots, JSON-LD.
> **Método:** Chrome 157 headless con GPU real, desktop 1440×900 y móvil Pixel 7 412×915; hojas de contacto, 84 capturas, DOM/CSS/JS de 64 bundles, 155 shaders compilados en runtime, 9 sondeos interactivos. Documento fusionado y verificado a partir de dos borradores (estructura/piel y movimiento/tecnología).
> **Advertencia fundamental de lectura:** todo lo que se ve (titulares, nav, botones, logos, fotos) está **dibujado dentro de un canvas WebGL** (three.js r186 WebGPURenderer con backend WebGL2 + React Three Fiber + @pmndrs/uikit). El DOM solo contiene una capa de accesibilidad invisible de 1×1 px. Por eso `typo`, `fluid-type`, `hovers` y `layout` de los JSON del DOM **no describen lo visible**: los tamaños de este documento se midieron sobre capturas (confianza "probable", ±8 %), y el copy es literal (viene del overlay accesible). Convención de confianza: **[C]** confirmado en código/captura · **[P]** probable · **[NV]** no verificado.

---

## 0. Ficha rápida

| Campo | Valor |
|---|---|
| **Qué es** | Sitio de un estudio sueco de desarrollo creativo (3D interactivo + IA para web; razón social "Shader Sweden AB", Norrköping). No es una página que scrollea: es una "película" WebGL de pantalla única que avanza con **scroll virtual** (`scrollY` de `window` siempre 0; ≈ 22–24 alturas de viewport). Parodia afectuosa del corporativismo tecnológico de los 80 (BIOS azul, computadora PET, folleto de papel crema, cupón recortable, trituradora de papel, corbata dorada, teléfonos ladrillo). |
| **A quién va dirigido** | Marcas, agencias y diseñadores que buscan un partner de WebGL/3D/IA ("working with brands, agencies and designers worldwide"). Objetivo único de conversión: **agendar una llamada** (CTA "Book a call" a cal.com; secundario: mails `hello@` y `ceo@`). El sitio es su propia demostración de servicio. |
| **Autor / estudio** | Shader Development Studio / Shader Sweden AB (Laxholmstorget 3, 602 21 Norrköping, Suecia). |
| **Categoría** | `experiencia-inmersiva` (secundaria `agencia-estudio`). |
| **Firma visual** | Una película de oficina de 1984 en WebGL: serif editorial STIX Two Text con bloom sobre CRT negro/azul, papel crema con grano, y todo pasado por un mismo postproceso (barril CRT, aberración cromática vertical, grano gaussiano, sepia, viñeta). |
| **Stack** | Next.js 16.2.1 (App Router, Turbopack) · React 19.2.3 · three.js r186 (WebGPURenderer, `forceWebGL` si no hay WebGPU) + TSL · React Three Fiber · @pmndrs/uikit (UI dentro del canvas, texto MSDF) · Lenis 1.3.3 (+ Lenis Snap) · Motion 12.x (solo springs sobre motionValues) · Zustand · Tailwind (18 KB CSS) · hls.js + Mux (video como textura) · Prismic (CMS) · Draco (GLB) · Umami autohospedado · probable Vercel. **Sin GSAP, sin audio.** |
| **Tipografías** | **STIX Two Text** (Google Fonts, variable 400–700 vía `next/font`; en canvas se usan 3 atlas MSDF `stix_regular/medium/bold`). BIOS: fuente bitmap pixel **horneada en la textura `boot_screen.png`** (no es fuente web). Wordmark "SHADER": `logo.svg`/`logo_dark.svg` (serif itálica negrita, imagen vectorial). |
| **Paleta (HEX)** | Texto claro `#FCF9F3` · fondo negro `#000000` · papel crema `#EDE6D3` · texto sobre papel `#4D4435` · botón `#403A2F` · azul BIOS `#48439B` (centro; bordes `#2F2B82`) · degradado carrusel `#171522`→`#436592` · degradado "Still Not Convinced" `#0F0F10`→`#1C1A6E` · carbón `#292824`/`#202020` · aside `#FFF0EB` · arcoíris de 8 franjas `#8BAFAF #BB86B0 #C0736D #D8976F #E0C083 #82AF86 #6D7F95`. |
| **Firma de movimiento** | Scroll virtual con Lenis medido en viewports + **postproceso interpolado por sección**; intro BIOS cuya barra mide carga real y termina en un *dolly-out* de cámara desde el monitor con spring subamortiguado (damping 8 / stiffness 30); transiciones de sección `fade/direct/overlay/below`; transición a subpáginas tipo **page-curl** de papel; cursor nativo cambiado por JS. |
| **Páginas analizadas** | `/` completa; `/accessibility-statement`; plantilla `/work/<slug>` (eHealth Arena); sitemap (12 proyectos), robots, JSON-LD. Móvil: solo el hero (escenas inferiores no capturadas). |
| **Complejidad de réplica** | **5/5.** UI completa en WebGL (MSDF + uikit), compositor de páginas con render targets, postproceso propio, shaders de tela Verlet en GPU, sprites de video prehorneados (handshake), video HLS como textura, modelos GLB, UI accesible espejo, tiempos de carga/warm-up de shaders. Una réplica "fiel" cuesta semanas; una réplica "de espíritu" (BIOS + papel crema + postproceso CRT + carrusel) es de complejidad 3. |

---

## 1. Concepto, dirección de arte y voz

**Tesis.** "Somos un estudio serio que juega en serio." El sitio está escrito como un anuncio corporativo de 1984 y construido como demostración de lo que vende (3D/WebGL narrativo). Cada escena es un gag de oficina (BIOS, PET, cubículos, foto de equipo falsa con bigotes, cupón "corte por la línea punteada", trituradora, corbata dorada, apretón de manos, teléfonos ladrillo). La seriedad de la ejecución (grano, bloom, aberración, tone mapping) sostiene el humor.

**Referencias estéticas.**
- Retro-computing de oficina 1980–86: Commodore PET, CRT con curvatura de barril, pantalla azul de BIOS/DOS con barra de bloques, fuente pixel monoespaciada.
- Folleto/brochure corporativo impreso: papel crema `#EDE6D3`, serif de lectura, divisor de **8 franjas arcoíris** tipo logo de computadora de los 80.
- Cine/TV de los 80: grano de película, aberración cromática, bloom lechoso en textos claros sobre negro, tinte sepia.
- Collage de recortes: personas recortadas (cutouts) con sombra de contacto sobre papel; cupón de revista con tijeras.
- NO es suizo ni brutalista: es serif editorial + postproceso analógico.

**Qué lo hace memorable.** (1) El preloader BIOS cuya barra es carga real. (2) La computadora 3D cuya pantalla reproduce los proyectos. (3) El carrusel como tira de película curva. (4) El papel que se tritura y revela un telón de rayas cebra. (5) Un solo postproceso para todo (texto, foto y 3D conviven en la misma "película"). (6) Copy con voz.

**Voz y copy** (inglés únicamente, `lang="en"`). Deadpan, irónica, cálida. Sustantivos corporativos vacíos usados con ironía y chistes de ingeniería. Titulares de 3–7 palabras; párrafos de 40–70 palabras.
- Titulares reales: "A Creative Development Studio, Plugged into the Future" · "Making Digital Storytelling More Playful, Powerful, and Alive" · "A Showcase of Valued Clients" · "For Companies Serious About Technology" · "Had Enough Reading? Let's Shred This Thing" · "Still Not Convinced We're Serious About Business?" · "Check Out This Golden Tie" · "Hello" (entre comillas tipográficas) · "Good buy." (retruécano).
- Subtítulos: "Scroll to Inspect Our Closed Deals" · "You made it this far. You deserve a tie-break." · "We've got one last trick up our sleeve."
- CTAs: "Book a call" (header, glifo ☎), "Book a Call Today" (cupón), "View project", "Visit site", "Continue →", "Close ×".
- Sellos del footer: "A High Tech Business Solutions Company", "Worldwide Business Certified Company", "Read our accessibility statement".
- Typo intencional en el copy: "enquires" (no corregir al replicar el tono; es del original).

---

## 2. Arquitectura de información y navegación

**Tipo:** SPA Next.js (App Router) con **canvas persistente**; la home es una cadena de 7 "páginas" de escena (hero, projects, office, about-us, golden-tie-reveal, golden-tie, contact) y las subrutas (`/work/<slug>`, `/accessibility-statement`, 404) son escenas dentro del mismo canvas. [C] (`motion.json → transition.spa = true`, `pagesConfig`).

**Mapa del sitio** (`extra/sitemap.xml`: 14 URLs; `robots.txt`: `Allow: /` + sitemap):
```
/                              home
/work/design-is-funny  /work/select-concept  /work/ehealth-arena  /work/alamance-foods
/work/ica-nissen  /work/son  /work/gamily  /work/lh-kit  /work/spp-dream-generator
/work/heip  /work/glasbolaget  /work/norrkopings-hamn        (12 proyectos)
/accessibility-statement
(JSON-LD cita https://www.shader.se/work como ItemList de 12 proyectos pero /work NO está en el sitemap: no se sabe si existe [NV])
```
Externos: `singapore.shader.se` (landing de evento, con UTM), cal.com (reserva), LinkedIn `/company/shadersweden/`, Instagram y X `shadersweden`.

**Navegación principal (header):** logo "SHADER" (vuelve a Home) · `Home · Selected Work · About Us · Contact` (botones de salto de sección, `aria-label="Navigate to … section"`, no rutas) · `☎ Book a call` (enlace externo). La **sección activa se muestra sin subrayado**; las demás subrayadas [C] (hero: "Home" sin línea; scroll-05/12 "About Us" sin línea; scroll-24+ "Contact" sin línea; `sheet-transition.jpg`).
**Secundaria:** flechas ← → y 12 puntos del carrusel; en proyectos "Visit site ↗", "Next Project → Continue", "Close ×".
**Footer (dentro de la escena contact):** "General Enquiries", "Visit us", "Social", tarjeta "New business", sello de globo y sello de laureles que enlaza a `/accessibility-statement`.
**Flotante:** aside "Met us in Singapore recently?" (DOM real), colocado en y=968 con viewport de 900 → **fuera de pantalla** mientras `data-shown=false`; no se vio visible en ninguna captura.
**Navegación por hash/teclado:** `#office`, `#about-us`, `#golden-tie`, `#contact` y el nav usan `lenis.scrollTo(start·innerHeight, {immediate:true})`; teclado con snap automático (ver 8.2).

**Jerarquía narrativa:** promesa (hero) → prueba (proyectos) → quiénes somos → clientes → propuesta de valor + CTA → remate cómico (trituradora/corbata/apretón) → contacto → sellos.

**Tabla de "páginas" del timeline** (`pagesConfig`, unidad = 1 alto de viewport; start/end acumulados; verificado contra el bundle `8_chunks_0wb_eqgmow_3x.js`) [C]:

| id | length | rango (vh) | transición de entrada | uiMode | Escenas contenidas (capturas) |
|---|---|---|---|---|---|
| hero | 1 | 0–1 | `direct` | light | PET + titular |
| projects | 1 | 1–2 | `fade` 0.2 (efectos 1) | light | carrusel film-strip (scroll-01) |
| office | 1.8 | 2–3.8 | `fade` 0.4 | light | cubículos "About Us" (02–03) |
| about-us | 7.3367 | 3.8–11.14 | `overlay` 2.0 | **dark** (UI oscura sobre papel) | foto de equipo, texto, clientes, mesa, cupón, "Had Enough" (04–10) |
| golden-tie-reveal | 1.7 | 11.14–12.84 | `below` 4.1 | light | trituradora + zebra + "Still Not Convinced" (10–14) |
| golden-tie | 6 | 12.84–18.84 | `below` 1.75 | light | corbata + aplausos + apretón (15–21) |
| contact | 3.3239 | 18.84–22.16 | `fade` 0.3 | light | teléfonos, "Hello", "Good buy.", contacto, footer (22–28) |

Suma = 22.16 vh; `--page-height` en `:root` vale 23.98 y el contenedor `h-canvas-svh` mide 21580 px = 23.98×900. La diferencia (≈1.8 vh) no se pudo explicar [NV]. El mapeo captura→página es probable (28 pasos de rueda ≈ 0.8 vh por paso).

---

## 3. Recorrido de la home, sección por sección

Convención: 1440×900. Todas las medidas visuales son de captura (±8 %). El header es común a todas las escenas (ver 9.1).

### 3.0 Preloader BIOS (sheet-intro.jpg, shots/desktop-intro-*)
- **Captura:** `desktop-intro-02800ms/04200ms/06000ms.jpg`, `probes/boot-fine/b-01…b-05.jpg`, `mobile-intro-03000ms.jpg`.
- **Propósito:** ocultar la carga real (modelos, video, compilación de shaders) con un gag de arranque DOS; es también el primer contacto con el postproceso CRT.
- **Contenido:** logo (elipse con líneas horizontales crema) + wordmark "SHADER" serif itálica negrita en una fila; dos líneas mono pixel "Shader Development Studio, Website" / "Version 1.02"; barra de progreso; "Copyright (c) Shader Development Studio AB, 2026. All Rights Reserved." (en móvil el nombre pasa a 2 líneas y el copyright a 2 líneas). Todo el texto BIOS y el logo vienen de la textura `boot_screen.png` (4.5 KB) / `boot_screen_mobile.png` (2.8 KB) [C: aparecen en el bundle y en `network`].
- **Layout:** pantalla CRT azul a pantalla completa con marco negro y esquinas redondeadas (SDF radio 0.04), centrada; logo arriba (≈ x135→1235, y150→290), subtítulo ≈ y375–407, barra ≈ 588×58 px (x426→1014, y565→622) con borde crema 3 px y **≈ 20 bloques** verticales con huecos de 3–4 px, copyright ≈ y770.
- **Color:** azul BIOS muestreado `#464299`/`#48439B` en el centro, `#2F2B82` hacia las esquinas por viñeta; texto y bloques crema `#E6DFCF`; aberración cromática visible (rojo/cian) en bordes de texto.
- **Interacción/animación:** ver 8.1. El scroll y los clics están bloqueados durante el boot (`lenis-stopped`). Se repite al abrir **cualquier URL directa** (confirmado en `inner1-top.jpg` y `probes/project/p-top.jpg`).

### 3.1 Hero (`desktop-hero.jpg`, `desktop-intro-11500ms.jpg`)
- **Propósito:** promesa + gancho 3D.
- **Contenido:** H1 "A Creative Development Studio, Plugged into the Future"; hint "Scroll to Inspect Our Closed Deals".
- **Layout:** H1 alineado a la izquierda (x ≈ 96, y ≈ 110→300) en 4 líneas: "A Creative / Development / Studio, Plugged / into the Future". Computadora PET (`models/computer.glb`, ≈ 430–760 px de ancho, a x ≈ 1010→1440, girada en tres cuartos) a la derecha; hint ≈ y570.
- **Tipografía:** STIX medium (500) ≈ **100 px / line-height ≈ 118 px** (pitch de línea medido 118 px en `sheet-intro`), crema `#FCF9F3` con **bloom** cálido.
- **Color:** fondo negro `#0A0A0C` con humo violeta (`textures/smoke.webp`) y grano.
- **Medios:** la pantalla del PET cicla clips de proyecto (Mux HLS como `VideoTexture`; dos fuentes alternando) cada ~1–2 s: isla verde (Norrköpings Hamn), módulo rojo, "Match with other gamers" (Gamily), "Design is Funny", huellas (HEIP), globo… (`probes/boot-fine`). En modo `offlineMode` cae a `/showreel.mp4` [C código].
- **Interacción:** parallax de cámara por ratón (springs 60/30), nav/CTA con hover bold. El titular entra **tumbado en perspectiva y translúcido** (~15 %) y se endereza durante el dolly-out (`b-05.jpg`).
- **Móvil:** ver 10.

### 3.2 Selected Work — carrusel film-strip (`desktop-scroll-01.jpg`)
- **Propósito:** portafolio compacto; un solo proyecto activo.
- **Contenido:** título del proyecto activo centrado ("eHealth Arena") y meta "3D Showroom • View project ›".
- **Layout:** título centrado (x 485→952, y ≈ 190), meta ≈ y250; tira de película curva y en perspectiva (arco que sube a la derecha, rodillo negro con perforaciones, borde ≈ 25 px) con 5–7 cuadros: activo al centro (≈ 560×390), vecinos "Design is Funny" (izq.) y LH Cosmetics (der.). Flechas **cuadradas negras de 52×52 px** (medido sobre recorte: x 90→143, y 778→830 e igual en x 1298→1351) con flecha blanca; **12 puntos** (⌀ ≈ 10 px, paso ≈ 24 px, y ≈ 812, x 590→850), el activo es un anillo ≈ 22 px.
- **Tipografía:** título STIX medium/bold ≈ 66 px; meta ≈ 20 px.
- **Color:** degradado vertical `#171522` (arriba) → `#436592` (abajo; muestreado en y=870), marco CRT con esquinas redondeadas (`lensDistortionBorders: 1`).
- **Medios:** cada cuadro es un `VideoTexture` HLS de Mux (`stream.mux.com/*.m3u8?max_resolution=720p`); miniaturas `/api/mux-image/<id>/…`.
- **Interacción:** drag horizontal, rueda horizontal, flechas, teclas, puntos, clic por zonas UV (centro abre proyecto). Detalle en 8.4 y receta R5. Los sondeos del carrusel fallaron (el boot tardó >40 s) por lo que el movimiento real del carrusel **se documenta desde el código [C código / NV visual]**.

### 3.3 Transición "About Us" — oficina de cubículos (`desktop-scroll-02/03.jpg`)
- **Propósito:** portada de capítulo.
- **Contenido:** "About Us" enorme (≈ 56 px en 02 → ≈ 120 px en 03 al avanzar la cámara).
- **Layout:** render cenital oblicuo de cubículos con monitores CRT, beige/gris casi sin color; título centrado arriba con halo/bloom; el nav claro encima.
- **Postproceso (config `office`):** sepia 0.81, saturación 0.56, aberración cromática 2.5, viñeta intensidad 0.45, lensDistortion 0.16 con bordes redondeados.
- **Interacción:** dolly de cámara con el scroll + crecimiento del título; transición `fade` 0.4 desde el carrusel.

### 3.4 Foto de equipo (`desktop-scroll-04.jpg`)
- **Propósito:** humanizar con humor.
- **Contenido:** tres hombres con bigote y trajes de los 80 detrás de dos computadoras beige y una planta; fondo azul-verdoso `#729394`; sello "SHADER" (marca de agua) en la esquina inferior derecha. Textura `group_3x2.webp`.
- **Layout:** foto a ancho completo (1440×~570 visibles); a y ≈ 607 empieza el papel crema. Esquina con **curvatura de hoja** (se ve borde negro detrás).
- **Interacción:** la hoja crema sube sobre la foto (transición `overlay` 2.0); el nav pasa a color oscuro (`uiMode: dark`).

### 3.5 About Us — texto (`desktop-scroll-05.jpg`)
- **Propósito:** explicar el servicio.
- **Contenido:** H2 "Making Digital Storytelling More Playful, Powerful, and Alive"; 5 párrafos (qué hacemos 3D+IA, colaboradores, enfoque modular, WebGL/AR/apps, proceso hands-on con el chiste de las impresoras).
- **Layout:** H2 centrado en 3 líneas ≈ **98 px / lh ≈ 113 px**, ancho útil ≈ 1290 px (x 78→1365). Debajo **3 columnas** de texto (paso ≈ 415 px; inicios x 35/445/867; ancho ≈ 385; gutter ≈ 28; margen ≈ 35 px). La tercera columna rodea una **foto recortada** (oficinista rubio apoyado en un monitor, 230×390 px, `jake_computer.webp`): el texto se acorta alrededor (wrap contra una forma).
- **Tipografía:** cuerpo ≈ 18 px / lh ≈ 27 px, STIX regular, color `#4A4234`–`#6C6557`; H2 `#4D4435` (contraste 7.69:1 sobre `#EDE6D3`).
- **Color / superficie:** papel `#EDE6D3` con grano fino y leve alabeo (líneas desplazadas 2–3 px hacia la derecha).
- **Interacción:** los textos "pegados" a la hoja se desplazan con el scroll; no hay reveals propios.

### 3.6 Clientes (`desktop-scroll-06/07.jpg`)
- **Propósito:** prueba social.
- **Contenido:** banda arcoíris de 8 franjas (alto ≈ 70 px, y 150→220); H2 "A Showcase of Valued Clients"; párrafo corto; rejilla de **12 logos** (3×4): ICA, Region Östergötland, Pepsi, RISE, SPP, Suicide Zero, Scandic, Cloetta, SON, Universeum, Stadium, Garageport Experten.
- **Layout:** H2 centrado en 2 líneas ≈ **88 px / lh ≈ 105 px** (ancho ≈ 680); párrafo ≈ 19 px / lh 30 centrado (≈ 640 px); logos con paso ≈ 195 × 125 px, centros x ≈ 525/720/913, monocromo marrón tipo multiply. Los 12 logos son **una sola textura** `customers_logo_cloud.webp` [C]. Cutouts laterales: ejecutivo beige sentado señalando (izq., x 60→335) y otro marrón en espejo (der., x 1130→1340) (`simon_presenting.webp`, `jacob_presenting.webp`, probable).
- **Interacción:** sin hover ni enlaces; los cutouts suben con el scroll.

### 3.7 Mesa de computadoras (`desktop-scroll-07/08.jpg`)
- **Propósito:** respiro visual y gag (gráfico de barras "NET SALES BY DIVISION" en la pantalla).
- **Layout:** corte del papel a foto de mesa con Commodores sobre marrón `#3B3328` con luz cenital y viñeta; borde superior de papel con fina línea naranja en y ≈ 440. Sin texto. El nav claro pierde legibilidad sobre los teclados beige (scroll-08).

### 3.8 "For Companies Serious About Technology" + cupón (`desktop-scroll-08/09.jpg`)
- **Propósito:** propuesta de valor + CTA principal.
- **Contenido:** H2 + dos párrafos; **cupón recortable** con título "Act now! Book a Consultation.", instrucción de cortar y enviar por correo, línea "Email: ________", dirección y "Or click below.", botón "☎ Book a Call Today".
- **Layout:** H2 alineado a la izquierda (x ≈ 75) en 2 líneas ≈ **84 px / lh ≈ 105 px**; columna izquierda x 75→695 (cuerpo ≈ 19 px / lh 27); cupón x 798→1318 (≈ 520 px) con borde discontinuo oscuro **3 px, dash ≈ 14/10** (`dashed_frame.svg`, `dashed_border_*_dark.png`), tijeras ✂ (`scissors.png`, ≈ 46 px) sobre la línea izquierda. Botón ≈ 450×62, `#403A2F`, radio ≈ 3 px, texto crema `#EDE6D3` ≈ 25 px peso medium, glifo ☎ (`old_phone.svg`), inclinado 1–2° por el alabeo. Debajo, logo SHADER con rayas (≈ 310×55) y "A High Tech Business Solutions Company" 17 px.
- **Nota:** el cupón **no es un formulario**; el CTA real es el botón (cal.com).

### 3.9 "Had Enough Reading?" + trituradora (`desktop-scroll-09/10.jpg`)
- **Propósito:** remate cómico y pivote hacia lo oscuro.
- **Contenido:** tras otra banda arcoíris (y ≈ 375→440), H2 "Had Enough Reading? Let's Shred This Thing" (izq., x ≈ 110, ≈ 84 px / lh ≈ 95, 3 líneas) y a la derecha un cutout de un joven encogiéndose de hombros (≈ 520×380).
- **Escena:** aparece una **trituradora 3D** (`shredder.glb`) y "tritura" el papel: bajo la boca cuelgan tiras blanco/negro onduladas (telón de cebra, ≈ 25 px por tira) con el texto del papel distorsionado dentro. Fondo inferior azul `#1C1A6E`.
- **Técnica:** tela con Verlet en GPU con empuje del ratón (8.7 y R7).

### 3.10 "Still Not Convinced…" (`desktop-scroll-11…14.jpg`)
- **Contenido:** H2 en 4 líneas "Still Not / Convinced We're / Serious About / Business?" y subtítulo "We've got one last trick up our sleeve."
- **Tipografía/color:** ≈ **96 px / lh ≈ 115 px** crema `#F4EFE0` con bloom intenso; subtítulo ≈ 22 px medium, y ≈ 680. Fondo `#0F0F10` → `#1C1A6E` (último tercio).
- **Medios:** estrellas 3D doradas (ocre `#7A7230`) y un cohete de papel pasan delante y detrás del texto (profundidad real).

### 3.11 Golden Tie (`desktop-scroll-15…19.jpg`)
- **Contenido:** H2 "Check Out This Golden Tie" en una línea ≈ 80 px (ancho ≈ 1190, y ≈ 185) y subtítulo "You made it this far. You deserve a tie-break." ≈ 30 px (y ≈ 285).
- **Escena:** fondo carbón `#292824` con viñeta y polvo; corbata dorada 3D (`tie.glb`, metal pulido, cuelga y gira) flanqueada por **billboards 2D de oficinistas aplaudiendo** en dos pasillos (cutouts 1:1 en primer plano → 1:6 al fondo, con bloom). La cámara se desplaza lateralmente y hace zoom hasta que el título sale del cuadro por arriba (scroll-19). Config: bloom intensidad 2 (la más alta), sepia 0.45, saturación 0.7.

### 3.12 Apretón de manos (`desktop-scroll-20/21.jpg`, `desktop1920-top.jpg`)
- **Contenido:** dos manos (anillo con brillo ✦; mangas azul claro y gris) a pantalla completa sobre carbón; en 21 hay una explosión de luz blanca. Sin texto. Cubre en 1920×1080 con comportamiento *cover*.
- **Técnica (hallazgo nuevo, [C] en bundle):** no es video HLS: es una **secuencia de frames prehorneada** (`/videos/prebaked/handshake_avif[_mobile]/handshake.manifest.json` + hojas AVIF cargadas con `ImageBitmapLoader`), reproducida/escrubeada como sprite sheet con el scroll de `golden-tie` (probable). Hay variante móvil (`<700 px`).

### 3.13 "Hello" / teléfonos (`desktop-scroll-22/23.jpg`)
- **Escena:** carbón `#292824` → `#1E1E1E` con foco cenital sobre un set de teléfonos retro (`phones.glb`: teléfono ladrillo + dos bases/auriculares, logo SHADER impreso).
- **Texto:** “Hello” con comillas tipográficas ≈ 200 px, crema con glow, y ≈ 460; el teléfono se levanta y sobresale delante de la palabra; luego la cámara baja.

### 3.14 "Good buy." + contacto (`desktop-scroll-24/25.jpg`)
- **Contenido:** "Good buy." ≈ **220 px** con bloom; párrafo ≈ 24 px/30 centrado (≈ 400 px): "Contact us about your digital project idea…". Tres columnas centradas (centros x ≈ 412/720/1027; paso ≈ 308): "General Enquiries" (mail + Book a call), "Visit us" (dirección en 3 líneas), "Social" (LinkedIn, Instagram, X (Twitter)); títulos bold ≈ 26 px, enlaces subrayados ≈ 21 px con separación vertical ≈ 40 px. Fondo `#202020`, hairline en y ≈ 548.

### 3.15 Tarjeta "New business" (`desktop-scroll-25/28.jpg`)
- Tarjeta centrada con **borde discontinuo crema 2 px** (≈ 680×190, x 382→1058): retrato sepia del CEO con teléfono ladrillo (≈ 158×160, `filip_footer_5.webp`/`simon_calling.webp`, probable) y texto: "New business" bold ≈ 31 px; "Reach out today to our CEO… ceo@shader.se" ≈ 22 px/30.

### 3.16 Footer (`desktop-scroll-26…28.jpg`)
- Tres zonas en fila (y ≈ 660→800, fondo `#202020`, márgenes ≈ 60 px): izquierda sello globo "Worldwide Business Certified Company" (`footer_certificate.png`, ≈ 175×85); centro logo SHADER (≈ 215 px) + "A High Tech Business Solutions Company" itálica ≈ 24 px + "© Shader Sweden AB. All Rights Reserved." itálica ≈ 19 px (`copyright_footer.png`); derecha sello de laureles "READ OUR ACCESSIBILITY STATEMENT" (≈ 13 px, versalitas subrayadas, enlace a `/accessibility-statement`). Sin newsletter ni formulario.
- **Observación [C visual]:** en scroll-26/27/28 (fin del recorrido) los textos de contacto **se quedan clavados sobre el header** (columnas "General Enquiries/Visit us/Social" encimadas al nav) y el scroll deja de avanzar: es el estado final real del recorrido, probablemente por el desajuste entre `--page-height` (23.98) y la suma de páginas (22.16); se considera un defecto de acabado, no un efecto de diseño.

---

## 4. Layout, grid y espaciado

No hay grid CSS de página: el layout es una **composición en espacio de pantalla de planos 3D** y UI uikit (flex dentro del canvas). El único CSS de layout real es el del aside: `grid-cols-[minmax(0,1fr)_auto]`, gap `.5rem` (también `.375rem` y `1.5rem` en utilidades).

| Aspecto | Valor | Confianza |
|---|---|---|
| Margen lateral del header | logo x ≈ 33; "Book a call" termina x ≈ 1395 (≈ 33–45 px) | P |
| Alto de header | hairline a y ≈ 100 (blanco 10–14 %); contenido centrado y ≈ 48–56 | P |
| Márgenes de contenido | 35 px (3 col about), 75 px (H2 izquierdos), 96 px (hero), 60 px (footer) → no hay margen único | P |
| Columnas about | 3 col, paso ≈ 415, col ≈ 385, gutter ≈ 28 | P |
| Ancho de texto centrado | ≈ 640 (clientes), ≈ 400 (contacto), ≈ 520 (cupón) | P |
| Rejilla de logos | 3×4, paso 195×125 | P |
| Ritmo vertical | ≈ 1 viewport por escena; total 22.16 (suma) / 23.98 (`--page-height`) | C |
| Unidades | DOM: `rem`, `env(safe-area-inset-bottom)`; `:root`: `--vw: 1svw`, `--vh: 9px`, `--page-width: 1`, `--page-height: 23.9778` (ajustadas por JS) | C |
| Breakpoints CSS | Tailwind estándar 640/768/1024/1280/1536 (sin reglas propias de página); el cambio móvil se decide por JS (`innerWidth < 700`, `isMobileDevice`) | C |
| Radios | botones ≈ 3 px; marco CRT: SDF 0.04 del lado corto; aside: sin radio medido | P |
| Espacio negativo | muy alto: 60 % del hero es niebla; contacto deja ≈ 60 px entre bloques | P |

**Alineaciones:** alternan centro (about, clientes, still-not-convinced, golden tie, contacto) e izquierda (hero desktop, "For Companies", "Had Enough"), dando ritmo de revista.
**Viewport meta:** `width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover` en el DOM renderizado (hay además un segundo `<meta viewport>` sin bloqueo en el HTML del servidor, el de Next por defecto; el que queda activo en `hero.json` es el que bloquea zoom). Anti-patrón de accesibilidad (WCAG 1.4.4).

---

## 5. Tipografía

**Familia de texto: STIX Two Text** (STI Pub, SIL OFL; "Times rediseñada para ciencia"; da el aire de manual/periódico). 
- **DOM:** `next/font/google`, variable CSS `--font-stix: "STIX Two Text", "STIX Two Text Fallback"`, clase `font-stix` en `<body>`, `font-display: swap`, peso variable 400–700, `font-style: normal` únicamente, 5 subsets woff2 (latin `62c2ceb5e93c1826-s…woff2` ≈ 28 KB; cirílico, cirílico-ext, griego, vietnamita). Solo se descarga el latin.
- **Canvas (lo visible):** texto **MSDF** con tres atlas `/fonts/stix_regular.json|webp`, `stix_medium`, `stix_bold` (≈ 70 KB cada .webp) → **solo 3 pesos reales: 400, 500, 700** [C]. Los "600" estimados en los borradores corresponden a medium/bold. El hover del nav ("más grueso y más brillante") es consistente con un cambio medium → bold [P].
- **Itálica:** el CSS no carga italic; las itálicas del footer ("A High Tech Business Solutions Company", "© Shader Sweden AB…") son texturas (`copyright_footer.png`) o glifos del logo [P]. El wordmark SHADER es `logo.svg` (claro) / `logo_dark.svg` (oscuro) [C: nombres en el bundle].
- **BIOS:** fuente bitmap tipo VGA 8×16 **horneada en `boot_screen.png`** (no hay fuente web) [C].
- **Capa a11y DOM (no visible):** 16 px/24 px, 400, `#FCF9F3`; aside: 15 px/18.75 px, `#FFF0EB`, enlace peso 500, `underline decoration-1 underline-offset-4`.

**Escala visible medida (1440 / 412)** — [P] ±8 %

| Rol | Familia / peso | Desktop 1440 | Móvil 412 | line-height | tracking | Notas |
|---|---|---|---|---|---|---|
| Logo wordmark | serif itálica bold (SVG) | ≈ 36 px de ancho de palabra (x 85→215) | ≈ 24 px | — | abierto | |
| Nav links | STIX 500 (hover 700) | ≈ 20 px (no escala 1440→1920: 128 px de ancho en "Selected Work") | hamburguesa | 1.2 | normal | Title Case, subrayado 1.5–2 px, offset ≈ 4 px |
| "Book a call" | STIX 500 + ☎ 28 px | ≈ 22 px | oculto | — | normal | subrayado |
| H1 hero | STIX 500 | ≈ 100 px | ≈ 40 px (4 líneas, pitch ≈ 50 px) | ≈ 1.18 | ≈ -0.01em | bloom |
| H2 portada ("Making Digital…") | STIX 500 | ≈ 98 px | NV | ≈ 1.15 | normal | |
| H2 sección ("A Showcase…") | STIX 500 | ≈ 88 px | NV | ≈ 1.2 | normal | |
| H2 izquierdo ("For Companies…") | STIX 500 | ≈ 84 px | NV | ≈ 1.25 | normal | |
| H2 oscuro ("Still Not Convinced…") | STIX 500 + bloom | ≈ 96 px | NV | ≈ 1.2 | normal | |
| H2 dorado | STIX 500 + bloom | ≈ 80 px (1 línea) | NV | 1.1 | normal | |
| Display "Hello" / "Good buy." | STIX 500 + bloom | ≈ 200 / ≈ 220 px | NV | 1 | normal | comillas curvas |
| Título proyecto (carrusel) | STIX 500/700 | ≈ 66 px | ≈ 36 px (NV) | 1.1 | normal | |
| Meta carrusel | STIX 500 | ≈ 20 px | ≈ 16 px | 1.3 | normal | |
| Subtítulo de sección | STIX 500 | ≈ 22–30 px | ≈ 18 px | 1.3 | normal | |
| Cuerpo (about, cupón) | STIX 400 | ≈ 18–19 px | ≈ 15–16 px | ≈ 1.5 (27–30 px) | normal | |
| Títulos cupón/contacto | STIX 700 | ≈ 26 px | — | 1.2 | normal | |
| Footer tagline / legal | itálica | ≈ 24 / 19 px | — | 1.3 | normal | |
| Sello laurel | sans condensada (textura) | ≈ 13 px | — | 1 | +0.04em | versalitas |
| Botones "Close ×" / "Continue" | STIX 500–700 | ≈ 20–25 px | — | 1 | normal | |
| BIOS | pixel mono (textura) | ≈ 24–26 px | ≈ 16 px | 1.25 | +0.02em | |
| Subpágina H1 (accesibilidad) | STIX 500 | ≈ 80 px (2–3 líneas) | NV | ≈ 1.15 | normal | |
| Subpágina cuerpo | STIX 400 | ≈ 17 px / lh 22 | NV | ≈ 1.3 | normal | |
| Proyecto H1 / subtítulo / cuerpo | STIX 500 / 400 | ≈ 78 / 30 / 19 px (lh 30) | NV | — | normal | |

**Tipografía fluida.** No hay `clamp()` ni `vw` en CSS (`clampExamples: []`, `vwFont: []`), y `fluid-type.json` solo mide el overlay (16/24 px). Los textos del canvas escalan por viewport/cámara: H1 ≈ 100 px (1440) → ≈ 40 px (412); la reducción (2.5×) es menor que la del ancho (3.5×), así que no es lineal. Aproximación HTML: `font-size: clamp(36px, 6.9vw, 130px)` [P].
**Detalles:** mayúsculas solo en sellos y logo; Title Case; sin `text-wrap`, sin `writing-mode`, sin `font-variation-settings`, sin `::selection` custom (el body es `select-none`). El subrayado de los enlaces recibe la aberración cromática del postproceso.
**Alternativas gratuitas:** STIX Two Text ya es gratuita (Google Fonts). Similares: Source Serif 4, Newsreader, Libre Caslon Text. Pixel/BIOS: VT323, Share Tech Mono, IBM Plex Mono (más limpia), Press Start 2P (más infantil). Wordmark itálico: Playfair Display Black Italic o Abril Fatface (aproximación).

---

## 6. Color, superficies y texturas

| Rol | HEX | Uso | Fuente / confianza |
|---|---|---|---|
| Foreground / texto claro | `#FCF9F3` | `--foreground`, texto sobre oscuro | C (`hero.json → vars`) |
| Fondo body / theme-color | `#000000` | `bg-black`, boot negro, `theme-color` | C |
| Acento cálido aside | `#FFF0EB` | texto/ícono del aside Singapore | C |
| Papel crema | `#EDE6D3` (muestra `#E8E1CE`/`#EBE4D1`) | About, clientes, cupón, subpáginas | P (muestreo) |
| Papel de proyecto | `#DEDCC8`–`#E0DEC9` | `/work/*` | P |
| Texto sobre papel | `#4D4435` (titulares), `#6C6557` (cuerpo, antialias) | — | P |
| Botón / oscuro cálido | `#403A2F` (también `#433A2F`, `#1E1A14`, `#0F0E0C` en Close) | "Book a Call Today", "Continue", "Close" | P |
| Azul BIOS | `#48439B` centro (`#464299` muestreado) · `#2F2B82` bordes | preloader | P |
| Degradado carrusel | `#171522` → `#436592` | Selected Work | P (muestreado) |
| Degradado final | `#0F0F10` → `#1C1A6E` | trituradora/Still Not Convinced | P |
| Carbón | `#292824` (golden tie), `#202020` (footer), `#1E1E1E`–`#2D2A34` | fondos oscuros | P |
| Teal foto equipo | `#729394` | `group_3x2` | P |
| Marrón mesa | `#3B3328` | foto de computadoras | P |
| Oro estrellas | `#7A7230` | estrellas 3D | P |
| Lima (UI de proyecto) | `#C8E32A` | flechas dentro del video de eHealth (del proyecto, no del sitio) | P |
| Bordes | `rgba(255,255,255,.14)` aside/header · crema 2 px discontinuo (tarjeta) · oscuro 3 px discontinuo (cupón) | — | C/P |
| Fondo aside | `rgba(0,0,0,.5)` | — | C |
| Arcoíris 8 franjas | `#8BAFAF #BB86B0 #C0736D #D8976F #E0C083 #82AF86 #6D7F95` (+ versión nítida rojo/naranja/amarillo/verde/azul/violeta en el logo) | divisores, logo | P (desaturados por grano) |

**Proporción:** ≈ 45 % oscuros (carbón/negro/azul), ≈ 35 % papel, ≈ 20 % fotos/renders. Dos modos que alternan **por escena** (`uiMode light/dark`), no por `prefers-color-scheme` (la media query solo cambia variables Tailwind). El header invierte color según la superficie (claro sobre oscuro; oscuro `#3A3226`-ish sobre crema) mediante el uniform `uiModeTransition` y el intercambio de `logo.svg`↔`logo_dark.svg`, `menu.svg`↔`menu_dark.svg`, `old_phone.svg`↔`old_phone_dark.svg` [C].

**Contraste WCAG (calculado):** `#FCF9F3`/`#000` 19.98:1 · `/#202020` 15.5:1 · `/#292824` 14.0:1 · `#4D4435`/`#EDE6D3` 7.69:1 (AAA) · `#6C6557`/`#EBE5D2` 4.58:1 (AA justo) · `#EDE6D3`/`#403A2F` 9.04:1 · `#F4EFE0`/`#48439B` 7.16:1. Riesgo: textos con bloom sobre imagen dependen del fondo; nav claro sobre fotos claras (scroll-07/08) se pierde.

**Superficies y texturas:** grano de película a pantalla completa (postproceso), aberración cromática vertical en bordes, bloom con tinte ámbar, viñeta CRT, barril con esquinas redondeadas, alabeo/curl de papel con sombra, sepia por sección, suciedad de lente (`dirt.jpg`) y grunge (`grunge.webp`). **Sin** `mix-blend-mode`, `backdrop-filter`, `clip-path`, `mask` CSS (`blendModes: {}`): todo ocurre en shaders. Sin `::selection` ni scrollbar custom.

---

## 7. Imagen, iconografía, 3D y medios

**Estilo:** *retro-corporate sepia*. Fotografías generadas/compuestas de oficinistas con bigote recortadas (cutouts con contorno limpio y sombra de contacto), objetos 3D beige/gris con materiales PBR mate y luz de estudio, niebla (`smoke.webp`). El color solo entra por pantallas (verde/azul), la corbata dorada y el arcoíris del logo. Bordes duros, sin radios (salvo ≈ 3 px en botones y el marco CRT).

**Modelos 3D (GLB con Draco):** `computer.glb` (PET), `phones.glb`, `shredder.glb`, `tie.glb`, `deskbox.glb` (cargados en la captura). Aparecen además en el bundle `bank.glb` + `bank_wall/metal/scratches.webp` (no se cargaron: escena no vista o legado [NV]). Tamaños GLB [NV]. Draco: `draco/draco_wasm_wrapper.js` + wasm [C]; KTX2/Meshopt presentes en three pero sin archivos `.ktx2` vistos [P].
**Texturas:** `smoke.webp` (22 KB), `rgba_noise.png`, `grunge.webp` (55 KB), `dirt.jpg`, `boot_screen(.mobile).png`, `computer.webp`/`computer_narrow.webp`, `accessibility_statement.webp`, `thumb_fallback.png`, `scissors.png`, `dashed_frame.svg`, `dashed_border_{horizontal,vertical}_dark.png`, `footer_certificate.png`, `copyright_footer.png`, `customers_logo_cloud.webp`, fotos `group_3x2/1x1`, `jake_computer`, `simon_presenting`, `jacob_presenting`, `simon_calling`, `filip_footer_5` (44–112 KB). **Fotos y logos son planos texturizados dentro de la escena.**
**Iconos (SVG como textura):** `arrow_right_white`, `close_icon`, `external_link`, `menu`/`menu_dark`, `old_phone`/`old_phone_dark` (☎), `pointing_hand_light` (manita pixel), `spinner.png`. DOM: lucide (`arrow-right`, `x`, 16 px) solo en el aside.
**Video:** Mux HLS (`stream.mux.com/<id>.m3u8?max_resolution=720p`, chunks en `*.fastly.mux.com`/`cfcdn.mux.com`) con hls.js → `VideoTexture` en la pantalla del PET (2 fuentes alternando) y en cada cuadro del carrusel; `/showreel.mp4` como fallback `offlineMode`; **secuencia prehorneada AVIF** del apretón (3.12). Miniaturas por `/api/mux-image/<id>/w800-h600-fpreserve` y `h640-fpreserve-t0-webp`.
**Imágenes de red:** 112 recursos de imagen, 3 663 KB totales transferidos (excluye HLS), OG desde `images.prismic.io/shader/…_og.jpg` (2400×1260).
**WebGL:** contexto `webgl2` en la captura (el sitio pide WebGPU y cae a WebGL2: `forceWebGL: !await supportsWebGPU()`), `antialias:false`, `alpha:true`, `depth:false` en el renderer final, `dpr:[1,1.5]`.

---

## 8. Sistema de movimiento

Todo el movimiento ocurre en JS/WebGL: el CSS solo tiene transiciones de utilidades Tailwind (`.15s` ×16, `.2s`, `.45s`, `.9s`). No hay GSAP/ScrollTrigger/SplitText/Barba/Howler (0 ocurrencias en los 64 bundles, `grep -ci gsap` = 0).

### 8.1 Preloader e intro (timeline)

**Idea:** la pantalla BIOS es una **textura**; el hero es una escena; la transición es un lerp de composición + dolly de cámara con spring subamortiguado; la barra mide carga real y warm-up de shaders. [C]

Timeline observado (desktop, caché fría; tiempos ±300 ms; en máquinas lentas el boot tardó 25–45 s en los sondeos):

| t | Qué se ve | Evidencia |
|---|---|---|
| 0 – ~1.8 s | Negro total (HTML `bg-black`); se inicia el renderer (`await renderer.init()`), se bajan chunks (~3 MB de JS) y atlas MSDF | `desktop-intro-00400/01000/01800ms` |
| ~2.0–2.8 s | Aparece la pantalla azul CRT con logo, textos, barra y copyright (≈ 30 % de barra a 2.8 s) | `desktop-intro-02800ms` |
| 2.8–6.0 s | La barra se llena **a saltos de bloque**: ≈ 30 % → 55 % → 80 %; jitter/grano animado, aberración (franjas rojas/cian), viñeta | `04200/06000ms`, `boot-fine/b-01…04` |
| ~6.0–8.5 s | Al 100 % + `isReadyToRender`: transición boot → hero | `boot-fine/b-05`, `carousel2/next-00` |
| ~8.5 s | Hero estable con header, titular y monitor ciclando clips | `desktop-intro-08500ms` |
| 11.5 s | Titular ya erguido, hint "Scroll to Inspect…" con 1–3 manitas fantasma | `desktop-intro-11500ms` |

**Progreso:** `progress = 0.8·contentProgress + 0.2·videoProgress`; en caché fría el render loop usa `100·(0.8·shadersCompilados/solicitados + 0.2·contentProgress/100)`: la barra mide también la **precompilación de shaders** (warm-up) para evitar jank en el hero [C código].
**Transición boot → hero** (match-cut):
1. Dos texturas se mezclan en una pasada: `loadingScreenTexture` (azul) y `transitionSceneTexture` (escena real): `mix(boot, escena, escena.a)` con `lensDistortion` aplicado a la escena.
2. En `carousel2/next-00.jpg` el logo SHADER queda **fantasma semitransparente** mientras la cámara hace **dolly-out desde la pantalla del monitor**, que en ese instante muestra la misma pantalla de arranque. El header ya está visible.
3. En `boot-fine/b-05.jpg` el titular aparece **tumbado en perspectiva, bajo y translúcido** (opacidad ≈ 15 %) y asciende/rota a posición erguida sobre humo.
4. Motor: `usePagesStore.initialTransition` (motionValue 0→1) animado **500 ms después** de fijar `initialPage` con `animate(T, 1, {type:"spring", damping:8, stiffness:30, restDelta})` (verificado literal en el bundle): ζ = 8/(2√30) ≈ 0.73, ω₀ ≈ 5.5 rad/s → sobreimpulso ≈ 4 %, asienta en ≈ 1.2–1.6 s. 404: damping 10 / stiffness 30 (ζ ≈ 0.91). Otras rutas: tween 1.5 s. Al terminar `initialTransitionDone = true`.
5. Efectos durante el arranque (`loadingPageEffectsConfig`): noise 1.4, sepia .55, brightness .65, saturation .6, lensDistortion .25, aberración 1.5, viñeta radio .52/suavidad .27/intensidad .3, bloom .24/umbral 0, motionBlur .3, pow 1.05; se interpolan hacia la config `hero` al avanzar `initialTransition`.
6. Lenis arranca con `lenis-stopped` y se libera al terminar; los clics del nav no responden durante el boot (confirmado en `probes/carousel2/3`).
7. Móvil: misma secuencia con `boot_screen_mobile.png` (negro a 1 s, barra a 3 s, hero a 9 s: `mobile-intro-*`).
8. `renderer.onDeviceLost` → `location.reload()` tras 1 s (salvo `reason:"destroyed"`).

### 8.2 Scroll

**Scroll virtual** sobre contenedor fijo: `body` = `overflow-hidden overscroll-none select-none bg-black`; `div#scroll-container.fixed.inset-0.w-screen.overflow-y-auto` es el **wrapper de Lenis**; dentro un `div.h-canvas-svh.w-screen.pointer-events-none` de altura `--page-height × 100svh` (21580 px). El canvas va en `div.fixed.inset-0.w-screen.z-40`. `window.scrollY` = 0 en los 28 pasos (`scroll.json`); `pinSpacers: 0`, sin sticky, sin scroll-snap CSS, sin `data-scroll`. [C]

**Lenis 1.3.3** (`window.lenisVersion`), configuración literal del bundle:
```
new Lenis({ autoRaf:false, orientation, wrapper:#scroll-container, syncTouch:true, syncTouchLerp:0.05, touchMultiplier:1 })
```
- Resto = defaults de Lenis: `lerp 0.1`, `smoothWheel true`, `wheelMultiplier 1`, `touchInertiaMultiplier 35`. (Nota: el default de `syncTouchLerp` en Lenis es .075; el sitio lo baja a **.05** → inercia táctil más larga.)
- `autoRaf:false`: el `raf` lo llama el loop de R3F. `lenis.on("scroll")` actualiza `useScrollStore.mainPage.scrollProgress/scrollVelocity`. Lenis se destruye y recrea si cambia la orientación. `lenis.stop()/start()` bloquea durante boot, gestos horizontales del carrusel y overlay a11y.
- Clases `lenis lenis-smooth lenis-scrolling lenis-stopped` en `<html>`.

**Unidad = alturas de viewport** (`scrollProgress = scroll/innerHeight`). Nada se mueve por CSS: la cámara 3D, la UI y los textos leen el store.
**Snap (Lenis Snap):** `snapPoints` en `useScrollStore.mainPage`: `start` (pos 0; rango forward [-1e4,.1], backward [-1e4,.8]; teclado `autoSnapToNext` 2000 ms), `projects` (pos 1; forward [-.9,.3], backward [-.22,.6], multiplicador [3,.3]; teclado prev 2000 / next 3000 ms), `about` (pos 3.4), `footer` (pos 5). Efecto: el scroll se "pega" a `projects` y cuesta salir hacia atrás. El mapeo de 3.4 y 5 a las páginas **no coincide** con las sumas de `pagesConfig` [NV] (posible unidad relativa).
**Navegación:** nav/hash → `scrollTo(start·innerHeight, {immediate:true})` tras 2 `requestAnimationFrame` + `lenis.resize()`; la transición de escena hace de "viaje" (`probes/parallax-scrollto`: "Contact" salta a "Hello" en <0.2 s; "Selected Work" muestra la tira entrando en perspectiva ≈ 0.15→0.6 s con el hero fantasma).
**Color/ambiente por sección:** no cambia `background`; cambia el **grading de postproceso** (tabla 8.7) y `uiMode`.
**Ajuste por teclado y táctil:** flechas/espacio avanzan al siguiente snap; táctil con `syncTouch` (se comporta como rueda suavizada).

### 8.3 Reveals y animaciones de entrada

No existe sistema de reveals DOM (sin `is-inview`, `capScroll.mut = {}`, sin SplitText: el texto es MSDF en bloque; el brillo es bloom + aberración, no animación por carácter). Los reveals son:
1. **Ventanas por página** `uiPageOffset`/`renderOffset` (cuándo entra/sale el texto UI respecto a la escena; ej. `about-us.uiPageOffset = {start:-.35, end:-2.55}`; `golden-tie-reveal.uiPageOffset.start = -3`; `renderOffset` hero 2, projects .9, office .7, contact 1.25).
2. **Springs de Motion** sobre motionValues (tabla 8.8).
3. **Transiciones de escena** `fade/direct/overlay/below` que mezclan dos render targets.

| Elemento | De → a | Evidencia |
|---|---|---|
| Titular del hero | tumbado/translúcido → erguido con bloom (bloom 2, umbral .54) | `boot-fine/b-05` |
| Título + meta del proyecto | aparece sobre la tira; crossfade al cambiar de proyecto | `to-work-end` |
| Tira de película | entra inclinada/en perspectiva ≈ 0.15→0.6 s con el hero fantasma (`fade` .2 s, efectos 1 vh) | `parallax-scrollto/to-work-00` |
| "About Us" | halo + crece ≈ 56→120 px con el dolly de cámara | `scroll-02/03` |
| Párrafos About | pegados a la hoja, sin reveal propio | `scroll-05` |
| Hint móvil | 3 manitas apuntando (`pointing_hand_light.svg`) que parpadean en secuencia (1, 2 o 3 visibles) | `sheet-mobile` |
| Cutouts clientes | suben con el scroll (parallax por capa) | `scroll-06/07` |

### 8.4 Hovers y micro-interacciones

Los hovers reales son eventos de puntero de R3F sobre meshes uikit; el `hovers` de `motion.json` salió vacío porque mide el overlay oculto.

| Elemento | Base → hover | Evidencia |
|---|---|---|
| Links del nav | texto medium con subrayado 1 px y aberración → **más grueso y más brillante** (con glow); el subrayado permanece; cursor `pointer` | `probes/mouse-nav/navh.jpg` (visto), `eval(body.style.cursor)` [C] |
| "☎ Book a call" | cursor `pointer`; sin cambio de forma apreciable a 100 ms | `bookh.jpg` [P] |
| Logo SHADER | sin cambio (`desktop-hover-0-a/b` idénticas) | C |
| Flechas ‹ › del carrusel | hover [NV]; cursor pointer esperado | |
| Tira del carrusel | entrar: cursor `grab`; `pointerdown`: `grabbing`; salir: `""` | código [C] |
| Aside Singapore | flecha lucide con `transition-transform` (`group-hover` la desplaza), subrayado `offset-4` | `outline-hero` [C estructura / NV desplazamiento] |

Duración/easing del hover del nav: no extraíbles (viven en uikit/Motion; probable spring ≈ 0.15 s, la duración más frecuente en el bundle) [NV].

**Interacciones del carrusel** (valores de código, [C]): arrastre decide eje cuando |dx|+|dy| > 10 px; offset acotado a ±20 % del ancho; confirma cambio a ≥ 10 %; rueda horizontal con bloqueo de 700 ms entre pasos y reset a 150 ms sin eventos (acumula 10 % del ancho); clic sin arrastre según zona UV: centro 0.418–0.591 abre el proyecto, < 0.409 anterior, > 0.6 siguiente. Hit-area invisible (≈ 50×8.25 unidades, `renderOrder 999`).
**Trituradora:** el ratón empuja las tiras (8.7).

### 8.5 Cursor

**No hay cursor custom** (`cursor.followers = []`, `cursorEls = []`, sin `cursor:none`). El cursor nativo se cambia por JS en `document.body.style.cursor`: `default` · `pointer` (links/botones) · `grab` (área del carrusel) · `grabbing` (arrastre). En táctil `isTouchDevice` anula el offset de ratón. El ratón alimenta el parallax de cámara (8.7). [C]

### 8.6 Transiciones de página

**Entre escenas de la home:** `fade | direct | overlay | below` con `transitionLength` 0–4.1 vh y cross-fade de postproceso `effectTransitionLength` 0.2–2 vh; nada se recarga.
**Home → subpágina** (`sheet-transition.jpg`, `transition-*ms`):

| t | Evento |
|---|---|
| 0.12–1.5 s | El hero sigue visible; el header se desvanece (0.35→1.0 s); se cargan assets y se renderizan **30 frames de warm-up** antes de animar (`navigateToSubPage`) |
| ~2.3 s | **Page-curl**: una hoja de papel se levanta desde abajo-derecha y descubre la escena nueva (escritorio con taza, grapadora, rolodex y hoja "Accessibility Statement"); el hero queda de fantasma bajo la hoja |
| ~3.5 s | Escena estable; aparece "Close ×" negro arriba-derecha; logo en variante oscura |

Motor: `subPageTransition` (motionValue 0→1) con delay 0.1 s; `project`: spring damping 20 / stiffness 85 (ζ ≈ 1.08, sin rebote, ≈ 0.8 s); `not-found`: 20/80; `accessibility-statement`: **tween 1.3 s** (verificado literal); luego `setTimeout 1000` para liberar bloqueo. URL cambia por router de Next sin recarga (`/` → `/accessibility-statement`); el canvas es persistente. Efectos por subpágina: `projectPageEffectsConfig` (≈ default: noise .9, sepia .1, bloom .92/0, aberración .5), `notFoundPageEffectsConfig` (brightness 1.56, noiseVelocity 3.5, sepia .38, aberración 1.18), `accessibilityStatementPageEffectsConfig` (= `about-us`: sepia .4, viñeta .79/.13).
Dentro de la plantilla de proyecto el scroll es **horizontal** (ver 11).

### 8.7 WebGL, 3D y shaders

**Arquitectura de render** (inferida del código):
```
<Canvas dpr=[1,1.5] fov=65 z=5 WebGPURenderer(forceWebGL si no hay WebGPU, antialias:false, depth:false)>
  ├─ escena por página → render target propio (HalfFloat; UnsignedByte con reducedMemoryMode)
  ├─ compositor de 2 páginas (fade|direct|overlay|below)
  ├─ capa UI (uikit, MSDF) en su textura
  └─ post (QuadMesh + MeshBasicNodeMaterial):
       bloom → motion blur → lens distortion + máscara CRT redondeada → aberración vertical
       → grano gaussiano → sepia/contraste/saturación → viñeta → tone mapping Neutral → sRGB
```
Los 155 programas de `shaders-runtime.glsl` empiezan con `// Three.js r186 - Node System`: salida del node builder (TSL), no GLSL a mano; sin `SHADER_NAME`. Clasificación por contenido: PBR (GGX/ACES) para GLB; PMREM (filtrado IBL) en carga; compositor de pantalla (barril + máscara SDF 0.04 + saturación); compositor de bloom (`blendScreen` + tinte `vec3(1,.8,0)*.1` ámbar [P]); pase final (#39); paneles uikit con SDF; vértices de tela/tiras.

**Postproceso por página** (`pagesConfig[].effects`, valores reales) [C]:

| página | noise | noiseVel | sepia | bloom thr/int/rad/smooth | contrast | brightness | sat | motionBlur | lens | lensBorders | pow | chromAb | viñeta r/s/i |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| hero | 1.12 | 1 | .22 | .54/2/.78/.24 | .97 | **1.2** | 1 | .3 | **0** | 0 | 1.92 | 1.04 | .5/.3/.1 |
| projects | .87 | 1 | .28 | .62/.77/.8/.2 | .98 | 1.08 | .92 | .4 | .16 | **1** | 1.36 | 1 | 0/.32/0 |
| office | 1.48 | 1 | **.81** | .55/1.36/.75/.2 | 1 | 1 | **.56** | .5 | .16 | 1 | 1.34 | **2.5** | .5/.83/**.45** |
| about-us | 1 | **.05** | .4 | .3/**.1**/.74/.65 | 1 | 1 | 1 | 0 | .16 | 0 | 1.25 | .8 | .79/.13/0 |
| golden-tie-reveal | .75 | 1 | .17 | .67/1.3/.78/.2 | .95 | 1 | .75 | .3 | .16 | 0 | 1.4 | 1 | 0 |
| golden-tie | 1 | 1 | .45 | .67/**2**/.86/.29 | .95 | 1 | .7 | .3 | .16 | 0 | 1.4 | 1 | 0 |
| contact | .7 | **3.5** | .5 | .56/.8/.72/.3 | .92 | 1 | .85 | .05 | .16 | 0 | 1.14 | 1.15 | 0 |

Defaults de proyecto: noise .9, sepia .1, bloom .92/0, aberración .5. Los valores se interpolan entre páginas durante `effectTransitionLength`. `uniform grano = 0.037·noiseIntensity·k` (×0.65 en móvil, verificado). Bloom solo si `!isMobile && !reducedMemoryMode`.

**Pase final (#39), valores medidos del GLSL:**
1. *Distorsión de barril:* `uv' = (uv−.5)·(1 + r²·(k·√r²))·(1−k·c) + .5 + k·c·.5`, `c = mix(0.3655, 0, borders)`, `k = lensDistortion`.
2. *Aberración cromática vertical* (en Y, no X): `shift = 0.001·length((uv−.5)·aspect·2)·2·chromAb`; R muestrea `uv−(0,shift)`, G `uv`, B `uv+(0,shift)`; donde la UI tiene alpha > 0 el desplazamiento se **reduce a la mitad** (el texto sufre menos). Cerca del borde (<0.005) se mezcla sin aberración.
3. *Grano:* ruido `fract(sin(dot(uv,(12.9898,78.233)))·43758.5453 + time·noiseVelocity)` con peso gaussiano σ = 0.7; `color += g·(1−color)·noiseIntensity` → más visible en oscuros, nulo en blancos.
4. *Tone mapping Neutral (Khronos):* `startCompression = 0.8−0.04 = 0.76`, `desaturation = 0.15`; se deshace el alpha premultiplicado antes y se aplica OETF sRGB después.
5. `mix(sceneA, sceneB, uniform)` selecciona entre dos texturas de página antes de la aberración.

**Parallax por ratón:** `SpringMouseProvider` (stiffness 60 / damping 30) con `mouseX = clientX/innerWidth`, `mouseY = 1−clientY/innerHeight`; offset de cámara `1−m−.5` (amplitud ≈ ±0.5 unidades); `useMouseStore` además anima con 100/20. En táctil el offset es 0. Efecto sutil; no comparable visualmente (boot activo en el sondeo) [C código / NV visual].
**Trituradora (Verlet en GPU):** textura de posiciones Float en ping-pong (3 render targets), integración Verlet con `stiffness 1.2`, gravedad `(0,−1,0)`, ruido simplex que desplaza ("extraOffset" `·3·(0.6+1.4·noise)`), `timestep .016`, multiplicador `5·deltaFactor`, **empuje del ratón** si `d ≤ 0.2` con impulso `(p−m)·(0.2−d)·(−100)`, y fila superior anclada con `smoothstep`. Número de tiras [NV].
**Scroll → cámara:** `localProgress` por página gobierna cámara y objetos (recorrido de la oficina, giro de la corbata, frames del apretón); `scrollVelocity` alimenta motion blur (.05–.5).
**Rendimiento:** dpr ≤ 1.5, `antialias:false`, bloom y grano reducidos en móvil, `reducedMemoryMode`, `powerPreference` dinámico, consola sin errores de la app (solo warnings ANGLE/Vulkan de headless).

### 8.8 Tokens de easing y duración

| Token | Valor | Uso |
|---|---|---|
| spring-intro | damping 8, stiffness 30 (ζ .73), delay 500 ms | boot → hero (ruta principal) |
| spring-intro-404 | damping 10, stiffness 30 | 404 |
| tween-intro-other | 1.5 s (easeInOut por defecto de Motion) | otras rutas |
| spring-project | damping 20, stiffness 85, delay .1 s | entrada a `/work/*` |
| spring-notfound | damping 20, stiffness 80 | 404 |
| tween-a11y | 1.3 s | `/accessibility-statement` |
| spring-mouse | stiffness 60, damping 30 | parallax de cámara |
| spring-mouse-store | stiffness 100, damping 20 | `useMouseStore`; probable también el índice del carrusel (~100/20) [P] |
| lenis-wheel | lerp 0.1 | scroll con rueda |
| lenis-touch | syncTouchLerp 0.05 | scroll táctil |
| snap-keyboard | 2000 ms (start→projects y proyectos←), 3000 ms (projects→siguiente) | teclado |
| carrusel | drag 10 px · tope 20 % · confirma 10 % · rueda bloqueo 700 ms · reset 150 ms | carrusel |
| duraciones JS (frecuencia) | .15 (21) · .5 (15) · .3 (12) · .1 (12) · .8 (9) · 1.25/1.3/1.5 (3 c/u) · 2 | `js-analysis.json` |
| duraciones CSS | .15 s (16) · .2 s (4) · .45 s (4) · .9 s (4) | Tailwind y aside |
| easing CSS | `cubic-bezier(.4,0,.2,1)` ×12 (Tailwind default) · `cubic-bezier(.7,0,.84,0)` ×4 · `cubic-bezier(.16,1,.3,1)` ×4 (probable entrada/salida del aside [P]) | `css-analysis.json` |
| easing JS | `easeInOut` ×30 (default de Motion), `ease`/`linear`/`easeOut` ×3 | `js-analysis.json` |
| escalas | micro 0.15 s · UI 0.3–0.5 s · subpágina 0.8–1.3 s · intro ≈ 1.3–1.6 s · transiciones de sección 0.2–4.1 vh con efectos 0.2–2 vh | |

Sin staggers por elemento.

### 8.9 Sonido

**No aplica: el sitio no tiene sonido.** [C] Sin archivos `audio/*`, `.mp3/.ogg/.wav` (los `.mp3` ×5 son tablas de códecs del demuxer de hls.js); `AudioContext`/`AudioListener` vienen de three.js sin instanciarse; no hay toggle de sonido; los videos Mux son mudos.

---

## 9. Componentes (inventario y especificaciones)

Todas las medidas visuales son de captura; los atributos de accesibilidad son reales.

1. **Header fijo.** Alto ≈ 100 px; hairline inferior blanca ~12 % (marrón claro sobre papel); sin fondo ni blur; logo (x 33), nav (x ≈ 487/585/758/886, separación ≈ 45 px), CTA a la derecha. Texto invierte color por escena (`uiMode`). El contenido que sube pasa **por debajo/encima del header sin fondo** (se ve texto superpuesto: scroll-02, scroll-26…28, inner1-scroll-03+).
2. **Nav links.** STIX medium ≈ 20 px, subrayado 1.5–2 px (offset ≈ 4 px), sección activa sin subrayado, hover = bold + brillo. `aria-label="Navigate to … section"`.
3. **CTA "☎ Book a call".** Glifo `old_phone.svg` ≈ 28 px + texto ≈ 22 px subrayado; sin caja; `<a target=_blank>` con `aria-label` "Book a call on Cal.com, opens in new tab".
4. **Botón primario "Book a Call Today".** ≈ 450×62, `#403A2F`, texto `#EDE6D3` ≈ 25 px medium, radio ≈ 3 px, glifo ☎ izq., inclinado 1–2° con el papel.
5. **Botón "Close ×".** ≈ 112×46 (x 1298→1410, y 35→81), `#0F0E0C`, radio ≈ 3 px, texto crema ≈ 20 px + `close_icon.svg` 18 px; en todas las subpáginas, vuelve al origen.
6. **Botón "Continue →".** ≈ 200×64, `#1E1A14`, texto ≈ 25 px, `arrow_right_white.svg`, radio ≈ 3 px.
7. **Enlace "Visit site ↗".** ≈ 24 px subrayado, `external_link.svg`, color `#1E1B14`.
8. **Carrusel de proyectos.** Flechas 52×52 negras, 12 puntos (anillo ≈ 22 px el activo), título + meta, tira con perforaciones; en el overlay a11y es `fieldset` + `legend "Project carousel"` + botones + `aria-live`.
9. **Pantalla-teaser del PET.** Segundo "carrusel" automático de clips, sin controles.
10. **Cupón.** Borde discontinuo 3 px, tijeras, línea de email "impresa", botón; no es `<form>`.
11. **Rejilla de logos.** 12 logos monocromos en una textura; sin hover ni enlaces.
12. **Tarjeta "New business".** Borde discontinuo crema 2 px, retrato 158 px, titular ≈ 31 px; mailto `ceo@`.
13. **Bloques de contacto (3 col).** Títulos bold ≈ 26 px + enlaces subrayados (mailto, cal.com, LinkedIn, Instagram, X) + `<address aria-label="Office address">`.
14. **Sellos de footer.** Globo (decorativo) y laureles (enlace a accesibilidad).
15. **Aside Singapore** (único componente HTML real): `aside.fixed.inset-x-2.bottom-[calc(.5rem+env(safe-area-inset-bottom))].z-50`; en 1440 mide 502×54 (x 469→971), en móvil 396×64 (x 8→404); `grid-cols-[minmax(0,1fr)_auto]` gap-x .5rem; fondo `rgba(0,0,0,.5)`, borde 1 px `rgba(255,255,255,.14)`, texto 15 px/18.75 px `#FFF0EB`; enlace con `underline decoration-1 underline-offset-4` + `lucide-arrow-right` 16 px (group-hover traslada); botón "Dismiss" `size-8` (32×32) con `lucide-x`; `aria-label="Shader in Singapore"`, `data-shown=false` → posición y=968 (fuera del viewport de 900) hasta mostrarse [C]. Enlace con UTM `icc-singapore-2026`.
16. **Hint de scroll.** "Scroll to Inspect Our Closed Deals" ≈ 19 px + manitas pixel (móvil y desktop: 1–3 fantasmas junto al texto).
17. **Skip link** "Skip to content" (`a11y-skip-to-content`, fixed 1×1 hasta recibir foco).
18. **Capa a11y espejo** (ver 13 y R8).
19. **Banner de cookies:** no existe (analítica Umami sin cookies, `do-not-track`).
20. No hay: newsletter, toggle de sonido, buscador, selector de idioma, marquee ni contadores.

---

## 10. Responsive y móvil (`sheet-mobile.jpg`, `mobile.json`, `shots/mobile-*`)

- **Mismo motor** (un canvas), layout en retrato; la decisión de layout es por JS (`innerWidth < 700` / `isMobileDevice`), sin CSS propio.
- **Header** móvil 66 px: logo "SHADER" ≈ 24 px a la izquierda (x ≈ 15) y **hamburguesa de 3 líneas** (`menu.svg`) a la derecha (x ≈ 372), hairline inferior. El CTA "Book a call" desaparece del header.
- **Hero móvil:** H1 centrado en 4 líneas ≈ 40 px/50 px (x 48→362), subtítulo ≈ 18 px (y ≈ 340), **tres manitas pixel** que parpadean (y ≈ 385), computadora PET grande vertical (≈ 355 px de ancho, pantalla ≈ 175×140) en el tercio inferior; fondo humo violeta + grano. La pantalla cicla los clips cada ~1–2 s.
- **Preloader móvil:** misma pantalla azul con textura `boot_screen_mobile.png`; nombre en 2 líneas; barra ≈ 340 px; hero a ≈ 9 s.
- **Aside Singapore móvil:** 396×64, `bottom: 8px`.
- **Rendimiento móvil:** grano ×0.65, **bloom desactivado**, dpr ≤ 1.5, apretón en AVIF móvil.
- **Scroll móvil:** `syncTouch:true`, `syncTouchLerp:.05`. Los 14 pasos capturados no salieron del hero (`scrollBy` fallback; el gesto no movió el scroll virtual): **las escenas inferiores en móvil no se capturaron** [NV].
- **Menú móvil abierto:** [NV] — tres sondeos (`probes/mmenu`, `mmenu2`) solo mostraron el boot o el hero; el contenido del menú (¿overlay con los 4 enlaces + CTA?) se desconoce.
- **Zoom bloqueado** (`user-scalable=no`).

---

## 11. Páginas interiores

### 11.1 `/accessibility-statement` (`sheet-inner1.jpg`, `inner-pages.json`)
- **Entrada:** page-curl (8.6). Al cargar directo se ve el preloader BIOS.
- **Estructura:** foto de escritorio de oficina (taza, grapadoras, rolodex, calculadora, hoja con "Accessibility Statement" a máquina, `accessibility_statement.webp`), 1440×≈ 625, marca de agua SHADER; debajo papel crema con **H1 centrado** "Statement On Accessibility: Pushing Pixels into the Future" (≈ 80 px, 2–3 líneas); cuerpo en una columna ≈ 880 px (x 55→930), ≈ 17 px / lh 22; lista de 3 guiones (Shadow Boardroom / Executive Keystrokes / High-Contrast Mindset), descargo, firma "The Management / Shader Development Studio" a la izquierda, logo + tagline a la derecha, banda arcoíris al final.
- **Scroll:** corto (≈ 3 pasos hasta el final; desde inner1-scroll-03 el contenido ya no avanza). El texto que sube se superpone al header sin fondo.
- **Nav:** header con solo logo + "Close ×" (arriba derecha).
- **Copy:** humor corporativo + información real (WCAG, teclado, contacto `secretary@shader.se`).

### 11.2 `/work/<slug>` (plantilla, `extra/work-ehealth.html`, `probes/project`)
- HTML SSR con `<title>` "Work: eHealth Arena | Shader Development Studio", meta description, canonical, JSON-LD `CreativeWork` + `BreadcrumbList` (Home → Work → proyecto) + `Article` (publicado 2025-05-21, modificado 2026-03-05), `VideoObject`, `ImageObject`.
- **Layout horizontal** sobre papel verdoso-crema: columna izquierda (x 95→700): H1 ≈ 78 px peso 500 `#1E1B14` ("eHealth Arena"), subtítulo ≈ 30 px ("3D Showroom with …"), cuerpo ≈ 19 px/lh 30 (≈ 620 px), enlace "Visit site ↗"; a la derecha un **panel oscuro** (x 940→, ≈ 500×730, inclinado en perspectiva) con video del proyecto (con su propia UI: START, flechas lima `#C8E32A`, píldora "HEMMILJÖ / VÅRDMILJÖ").
- El scroll es **horizontal**: el panel se desliza a la izquierda y entra el bloque **Next Project** (etiqueta subrayada ≈ 26 px, nombre ≈ 78 px "LH Cosmetics", subtítulo ≈ 30 px, botón "Continue →") (`p-s1…s3`).
- Header: logo + "Close ×"; sin footer. Solo se revisó la plantilla de eHealth Arena; el resto de proyectos no [NV].

### 11.3 404 y `/work`
- 404: existe configuración de efectos y transición (`notFoundPageEffectsConfig`, spring 20/80) pero no se capturó [NV]. `/work` (índice): [NV].

---

## 12. Stack técnico y arquitectura front

| Tecnología | Evidencia | Confianza |
|---|---|---|
| Next.js 16.2.1 (App Router, Turbopack) | `hero.json → globals.next`; `"16.2.1"` en chunks; `next-route-announcer`; `/_next/static/chunks/turbopack-*` | C |
| React 19.2.3 | cadena `react-dom@19.2.3` en 6 bundles; `useEffectEvent` | C |
| three.js r186 (WebGPURenderer, WebGLBackend, build WebGPU-only) | `data-engine="three.js r186 webgpu"`; `new WebGPURenderer({…forceWebGL: !await supportsWebGPU(), antialias:false, depth:false})`; stub "WebGLRenderer isn't bundled" | C |
| TSL (Three Shading Language), `QuadMesh`, `MeshBasicNodeMaterial` | bundle app; shaders con cabecera "Node System" | C |
| React Three Fiber | `r3f-canvas-container`, `eventPrefix:"client"`, `dpr:[1,1.5]`, cámara `fov:65, z:5` | C |
| @pmndrs/uikit + MSDF | strings `Only pmndrs/uikit components…`; atlas `stix_*.json/.webp`; shaders SDF | C |
| Lenis 1.3.3 + Lenis Snap | `lenisVersion="1.3.3"`; config literal; `snapPoints`, `autoSnapToNext` | C |
| Motion 12.x (springs imperativos, sin DOM) | `animate(mv, to, {type:"spring",…})`; `matchMedia("(prefers-reduced-motion)")` interno | C |
| Zustand (scroll, pages, loading, settings, performance, mouse, projects) | stores nombrados | C |
| hls.js + Mux | `stream.mux.com` ×10, `*.fastly.mux.com` ×39, manifests `.m3u8`; `/api/mux-image/*` | C |
| Prismic (CMS de proyectos y OG) | `images.prismic.io`, `useProjectsStore.prismicProjects` | C |
| Draco GLB | `draco/draco_wasm_wrapper.js`, wasm | C |
| KTX2 / Meshopt | presentes en el bundle de three; no se vieron archivos | P |
| Tailwind | `--tw-*`, utilidades; 1 CSS de 18 KB | C |
| Umami autohospedado | `analytics.shader.build/script.js` (87 peticiones), `data-website-id`, `do-not-track` | C |
| lucide | `svg.lucide-arrow-right/-x` solo en el aside | C |
| Hosting Vercel | `?dpl=dpl_…` en assets (patrón de Next en Vercel) | P |
| Secuencia AVIF prehorneada (handshake) | `/videos/prebaked/handshake_avif[_mobile]/handshake.manifest.json` + `ImageBitmapLoader` | C |

**Falsos positivos descartados** (de `summary.json → libs`): GSAP/ScrollTrigger/SplitText/Barba/Locomotive/Howler (0 ocurrencias); WebAudio/`AudioContext` (clases de three sin uso); `.mp3` (tablas de códecs de hls.js); Contentful, Preact, Sentry, gtag (restos del cliente Prismic/hls.js; la analítica es Umami); `IntersectionObserver` (solo el de `next/link` con `rootMargin:200px`); CubeTexture/RGBELoader/KTX2/Meshopt (loaders incluidos por three/drei sin evidencia de uso); pistas Nuxt/Astro/Webflow/Framer (`fw.*` = false salvo `nextApp`). **Lenis, hls.js, Mux, Motion y Prismic de esa lista sí son reales.** `matchMedia reduced-motion` es de Motion, no de la app.
**Arquitectura de estado:** `useScrollStore` (scrollProgress, velocity, snapPoints por página), `usePagesStore` (activePage, subPage, initialTransition, subPageTransition), `useLoadingProgressStore`, `useSettingsStore` (isMobileDevice, reducedMemoryMode, noise, bloom), `usePerformanceStore` (offlineMode, bloomEnabled, isTouchDevice), `useMouseStore`, `useProjectsStore`.

---

## 13. Rendimiento, accesibilidad y SEO

**Rendimiento** (`network.json → perf`): DOMContentLoaded 552 ms, load 1 529 ms, 117 recursos / 3 663 KB (HLS aparte); JS ≈ 3.07 MB sin comprimir (app+R3F+Lenis+uikit+hls 1.28 MB; three WebGPU/TSL 731 KB; three core 383 KB; Next/React 141 KB), CSS 18 KB, fuente 28 KB + MSDF 3×70 KB. No hay LCP real: el canvas pinta tras ≈ 2 s y el boot espera carga + compilación de shaders (≈ 8 s en la captura, 25–45 s en máquinas cargadas). Riesgos: dependencia de GPU, sin fallback sin JS, bundle grande.
**Accesibilidad.**
- *Patrón excelente:* **capa DOM espejo invisible** `#a11y-overlay` (dentro de `#scroll-container`) con `nav[aria-label="Main navigation"]` (botones "Navigate to … section"), `section[aria-label=Hero|Selected Work|About Us|Contact]` con h1/h2 y todo el copy, `fieldset` + `legend` ("Project carousel", "General Enquiries", "Visit us", "Social", "New business"), botones "Previous/Next project", botón con `aria-live` "View project: …", `<address aria-label="Office address">`, enlaces con "opens in new tab", **skip link** y `next-route-announcer`. Elementos de 1×1 px fuera de pantalla (`.a11y-hidden`, `position:fixed`, no `display:none`).
- *Brechas:* viewport bloquea zoom (`user-scalable=no`); varios H2 visibles (clientes, cupón, "Had Enough", "Still Not Convinced", golden tie, hello, good buy) **no existen** en el overlay; indicador de foco visible sin verificar; `select-none`; el contraste del cuerpo `#6C6557` roto en el límite AA; texto con bloom depende del fondo.
- **`prefers-reduced-motion`:** CSS solo `motion-reduce:transition-none`; en JS solo la consulta interna de Motion (para componentes DOM de Motion). Ni el WebGL, ni los springs imperativos, ni Lenis ni el grano animado lo leen → el sitio **no respeta reduced-motion de forma efectiva** [P por código; no se emuló el medio].
**SEO:** `title` "Shader Development Studio"; description "Empowering Your Business with Next-Generation Interactive 3D and AI Solutions…"; `canonical https://www.shader.se`; `theme-color #000000`; OG `og.jpg` 2400×1260 desde Prismic; sin manifest; favicon `.ico`; `lang="en"`. **JSON-LD** de la home: `Organization` (legalName, email, logo), `WebSite` (alternateName "Shader", "Shader Sweden"), `Service` ("Interactive 3D & AI Development"), `ItemList` "Portfolio" (12 proyectos). Sitemap con 14 URLs (lastmod 2026-11-20) e imágenes Mux; `robots: Allow: /`. Privacidad: Umami propio, sin banner de cookies.

---

## 14. Cómo replicarlo (receta paso a paso)

**Stack recomendado.** Next.js (App Router) + React Three Fiber + three.js (`WebGLRenderer` + render targets; WebGPU/TSL es opcional) + `lenis` + `motion` (o GSAP si prefieres) + `@react-three/drei` (`useGLTF` con Draco, `Text` MSDF o `troika`) + Zustand + hls.js. Para UI dentro de WebGL: `@pmndrs/uikit` o texto troika sobre planos. Versión "ligera": renderiza el texto en HTML sobre un canvas y aplica solo el postproceso CRT (ver 14.4).

**Estructura de proyecto.**
```
app/
  layout.tsx          # <body class="font-stix bg-black overflow-hidden overscroll-none select-none">
  page.tsx            # monta <A11yOverlay/> + <ScrollContainer/> + <Stage/>
  work/[slug]/page.tsx, accessibility-statement/page.tsx
components/
  Stage.tsx           # <Canvas dpr=[1,1.5] camera={{fov:65,position:[0,0,5]}}> + Composer
  scenes/{Hero,Projects,Office,AboutPaper,Shredder,GoldenTie,Contact}.tsx
  ui/{Header,Carousel,Coupon,Footer}.tsx      # uikit o troika
  post/FinalPass.tsx  # barril + aberración vertical + grano + tonemap
  A11yOverlay.tsx     # DOM espejo invisible
stores/{scroll,pages,loading,settings,mouse}.ts
public/{models/*.glb,textures/*,fonts/stix_*.json+webp}
```
**Orden de construcción.**
1. Contenedor de scroll virtual y mapa de páginas en viewports (R1).
2. Canvas persistente + render targets por página + compositor `fade/direct/overlay/below`.
3. Pase final CRT (R3) y tabla de efectos por página interpolada (R2).
4. Escenas: hero (PET + video), carrusel film-strip (R5), oficina, hoja de papel (plano con curva), trituradora (R7), corbata, teléfonos.
5. UI: header con `uiMode`, texto MSDF, botones; capa a11y espejo (R8).
6. Boot BIOS con progreso real y dolly-out (R4).
7. Subpáginas con page-curl y scroll horizontal.
8. Ajustes móviles (apagar bloom, grano ×0.65, dpr 1.5) y fallback de contexto perdido.

### 14.1 R1 — Scroll virtual por viewports (Lenis)
```html
<body style="overflow:hidden;overscroll-behavior:none;user-select:none;background:#000">
  <div id="scroll-container" style="position:fixed;inset:0;width:100vw;overflow-y:auto">
    <div id="spacer" style="width:100vw;pointer-events:none"></div>
  </div>
  <canvas id="gl" style="position:fixed;inset:0;width:100vw;height:100svh;z-index:40;pointer-events:none"></canvas>
</body>
```
```js
import Lenis from "lenis";
const pages = [{id:"hero",length:1},{id:"projects",length:1},{id:"office",length:1.8},
  {id:"about",length:7.34},{id:"reveal",length:1.7},{id:"tie",length:6},{id:"contact",length:3.32}];
let t = 0; for (const p of pages) { p.start = t; t += p.length; p.end = t; }
spacer.style.height = `${t * 100}svh`;
const lenis = new Lenis({ wrapper: scrollContainer, content: spacer, autoRaf: false,
                          syncTouch: true, syncTouchLerp: 0.05 });   // lerp .1 por defecto en rueda
const state = { progress: 0, velocity: 0 };
lenis.on("scroll", ({ scroll, velocity }) => { state.progress = scroll / innerHeight; state.velocity = velocity; });
const loop = (ms) => { lenis.raf(ms); render(state); requestAnimationFrame(loop); };
requestAnimationFrame(loop);
export const goTo = (id) => lenis.scrollTo(pages.find(p => p.id === id).start * innerHeight, { immediate: true });
```

### 14.2 R2 — Postproceso por sección con interpolación
```js
const fx = { hero:{noise:1.12,sepia:.22,bloom:2,bright:1.2,sat:1,lens:0,chroma:1.04},
             projects:{noise:.87,sepia:.28,bloom:.77,bright:1.08,sat:.92,lens:.16,chroma:1},
             office:{noise:1.48,sepia:.81,bloom:1.36,bright:1,sat:.56,lens:.16,chroma:2.5},
             about:{noise:1,sepia:.4,bloom:.1,bright:1,sat:1,lens:.16,chroma:.8} };
const cur = { ...fx.hero };
function applyFx(activeId, dt, speed = 1.2) {
  const k = 1 - Math.exp(-speed * 3 * dt);
  for (const key in fx[activeId]) cur[key] += (fx[activeId][key] - cur[key]) * k;
  post.uniforms.uNoise.value = 0.037 * cur.noise * (isMobile ? 0.65 : 1);
  post.uniforms.uSepia.value = cur.sepia; /* … resto de uniforms */
}
```

### 14.3 R3 — Pase final CRT (GLSL original con los valores medidos)
```glsl
uniform sampler2D tScene, tUI;
uniform float uTime, uLens, uBorder, uChroma, uNoise, uNoiseSpeed, uAspect;
varying vec2 vUv;
vec2 barrel(vec2 uv, float k, float borders){
  float c = mix(0.3655, 0.0, borders);
  vec2 d = uv - 0.5; float r2 = dot(d, d);
  return (d * (1.0 + r2 * k * sqrt(r2))) * (1.0 - k * c) + 0.5 + 0.5 * k * c;
}
vec3 neutralTone(vec3 c){                      // tone mapping tipo Khronos Neutral
  float start = 0.76, desat = 0.15;
  float x = min(c.r, min(c.g, c.b));
  c -= x < 0.08 ? x - 6.25 * x * x : 0.04;
  float peak = max(c.r, max(c.g, c.b));
  if (peak < start) return c;
  float d = 1.0 - start, np = 1.0 - d * d / (peak + d - start);
  c *= np / peak;
  return mix(c, vec3(np), 1.0 - 1.0 / (desat * (peak - np) + 1.0));
}
void main(){
  vec2 uv = barrel(vUv, uLens, uBorder);
  float s = 0.001 * length((vUv - 0.5) * vec2(uAspect, 1.0) * 2.0) * 2.0 * uChroma;
  s *= texture2D(tUI, uv).a > 0.0 ? 0.5 : 1.0;                 // el texto sufre la mitad
  vec3 col = vec3(texture2D(tScene, uv + vec2(0.0,-s)).r, texture2D(tScene, uv).g,
                  texture2D(tScene, uv + vec2(0.0, s)).b);
  float n = fract(sin(dot(vUv, vec2(12.9898, 78.233))) * 43758.5453 + uTime * uNoiseSpeed);
  float sg = 0.49;                                              // σ² con σ = 0.7
  col += exp(-n * n / (2.0 * sg * sg)) / (0.7 * 2.5066) * (1.0 - col) * uNoise;   // grano: más visible en oscuros
  gl_FragColor = vec4(pow(neutralTone(col), vec3(1.0 / 2.2)), 1.0);
}
```
Renderiza escena y UI a `WebGLRenderTarget` HalfFloat y desactiva el tone mapping del renderer.

### 14.4 R4 — Boot con progreso real y dolly-out con spring
```js
import { animate, motionValue } from "motion";
const t = motionValue(0);                                  // 0 = boot, 1 = hero
bar.update = p => { const n = Math.floor(p / 100 * 20); el.textContent = "█".repeat(n).padEnd(20, "░"); };
await Promise.all([loadGLBs(), loadVideos(), warmShaders(renderer, scenes)]);   // progreso real
setTimeout(() => animate(t, 1, { type: "spring", damping: 8, stiffness: 30, restDelta: .001 }), 500);
t.on("change", v => {
  composite.uniforms.uMix.value = v;                       // textura boot → escena
  camera.position.z = THREE.MathUtils.lerp(2.2, 5, v);     // dolly-out desde la pantalla del monitor
  fx.lens = lerp(.25, 0, v); fx.bright = lerp(.65, 1.2, v); fx.sat = lerp(.6, 1, v); fx.chroma = lerp(1.5, 1.04, v);
});
```
La pantalla física del monitor debe mostrar la misma textura de boot para que el cambio sea un match-cut.

### 14.5 R5 — Carrusel film-strip (drag, rueda y clic por zonas)
```js
let drag=null, axis=null, offset=0, last=0, acc=0, wAxis=null, timer;
const W = innerWidth;
area.on("pointerenter", () => body.style.cursor = "grab");
area.on("pointerleave", () => { body.style.cursor = ""; commit(); });
area.on("pointerdown", e => { body.style.cursor = "grabbing"; drag = {x:e.clientX,y:e.clientY}; axis = null; });
area.on("pointermove", e => {
  if (!drag) return; const dx = e.clientX-drag.x, dy = e.clientY-drag.y;
  if (!axis && Math.abs(dx)+Math.abs(dy) > 10) { axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y"; if (axis==="x") lenis.stop(); }
  if (axis === "x") offset = Math.max(-.2*W, Math.min(.2*W, dx));
});
area.on("pointerup", e => {
  if (!axis && drag) { const u = e.uv.x; if (u>.418 && u<.591) open(index); else if (u<.409) index--; else if (u>.6) index++; }
  commit();
});
function commit(){ if (axis==="x" && Math.abs(offset) > .1*W) index -= Math.sign(offset); offset=0; axis=null; drag=null; lenis.start(); }
area.on("wheel", e => {
  if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) && !wAxis) return;
  if (!wAxis) { wAxis = "x"; lenis.stop(); }
  clearTimeout(timer); timer = setTimeout(() => { wAxis=null; acc=0; lenis.start(); }, 150);
  const now = performance.now(); if (now - last < 700) return;
  acc -= e.deltaX; if (Math.abs(acc) > .1*W) { index -= Math.sign(acc); last = now; acc = 0; }
});
```
Visual: planos con `VideoTexture` sobre un arco, roll de ≈ −8°, perforaciones a lo largo de bordes superior e inferior, índice animado con spring ≈ 100/20, cámara de perspectiva fuerte (fov 65).

### 14.6 R6 — Parallax de cámara por ratón
```js
const mx = motionValue(.5), my = motionValue(.5);
addEventListener("mousemove", e => { mx.set(e.clientX / innerWidth); my.set(1 - e.clientY / innerHeight); });
const sx = useSpring(mx, { stiffness: 60, damping: 30 }), sy = useSpring(my, { stiffness: 60, damping: 30 });
function updateCamera(){ const ox = isTouch ? 0 : 1 - sx.get() - .5, oy = isTouch ? 0 : 1 - sy.get() - .5;
  camera.position.set(base.x + ox * .5, base.y + oy * .5, base.z); camera.lookAt(target); }
```

### 14.7 R7 — Tiras de papel (trituradora) con Verlet en GPU
```glsl
uniform sampler2D uCur, uPrev; uniform float uDt, uTime, uTop; uniform vec2 uMouse, uTexel; varying vec2 vUv;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
void main(){
  vec3 cur = texture2D(uCur,vUv).xyz, prev = texture2D(uPrev,vUv).xyz;
  vec3 acc = vec3(0.,-1.,0.);
  acc.y += 3.0 * (0.6 + 1.4 * vn(vUv*3.0 + uTime*0.1));          // ruido de viento
  vec2 d = vUv - uMouse; float m = length(d);
  if (m < 0.2) acc.xy += d * (0.2 - m) * -100.0;                  // el ratón empuja
  vec3 next = cur + (cur - prev) + acc * uDt * uDt * 5.0;
  /* añadir restricciones de distancia con vecinos (stiffness ≈ 1.2) */
  float pin = smoothstep(uTop - 5.0*uTexel.y, uTop, vUv.y);       // fila superior anclada
  gl_FragColor = vec4(mix(next, vec3(vUv, 0.), pin), 1.);
}
```
Render: mesh de tiras que lee posiciones por vertex texture fetch; color `mod(floor(x*N),2.)` blanco/negro.

### 14.8 R8 — Capa accesible espejo para apps 100 % WebGL
```html
<div id="a11y-overlay">
  <button class="skip">Skip to content</button>
  <nav aria-label="Main navigation" class="a11y-hidden">…botones que llaman a goTo(id)…</nav>
  <section aria-label="Hero" class="a11y-hidden"><h1>…</h1><p>…</p></section>
  <section aria-label="Selected Work" class="a11y-hidden">
    <fieldset><legend>Project carousel</legend>
      <button>Previous project</button><button aria-live="polite">View project: …</button><button>Next project</button>
    </fieldset></section>
</div>
<style>.a11y-hidden{position:fixed;left:-1px;top:-1px;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}</style>
```
Cada botón dispara las mismas acciones que los meshes; el foco mueve el scroll virtual a su sección. Mejora sobre el original: incluir **todos** los H2 visibles.

### 14.9 R9 — Cursor por estados sin elemento propio
```js
const set = c => document.body.style.cursor = c;
mesh.on("pointerover", () => set("pointer")); mesh.on("pointerout", () => set("default"));
carouselArea.on("pointerenter", () => set("grab")); carouselArea.on("pointerdown", () => set("grabbing"));
```

### 14.10 Versión ligera sin WebGL de UI (HTML + postproceso)
Texto en HTML sobre papel `#EDE6D3` con `background-image` de ruido SVG, y un `<canvas>` o CSS (`filter`, `mix-blend-mode: multiply`, `box-shadow: inset 0 0 120px rgba(0,0,0,.5)`) para viñeta/grano; arranque BIOS con `<pre>` y barra de `█`; carrusel con `transform: perspective(1200px) rotateY()`. Pierde bloom y aberración reales pero conserva la voz.

---

## 15. Design tokens

```css
:root {
  /* color — medidos / muestreados */
  --foreground: #FCF9F3;          /* texto claro (confirmado) */
  --black: #000000;               /* body, theme-color */
  --paper: #EDE6D3;               /* papel crema */
  --paper-project: #E0DEC9;
  --ink: #4D4435;                 /* texto sobre papel (7.69:1) */
  --ink-body: #6C6557;
  --btn: #403A2F;
  --btn-dark: #1E1A14;
  --close: #0F0E0C;
  --bios-blue: #48439B;           /* centro; bordes #2F2B82 */
  --grad-carousel-top: #171522;
  --grad-carousel-bottom: #436592;
  --grad-end-top: #0F0F10;
  --grad-end-bottom: #1C1A6E;
  --charcoal: #292824;
  --charcoal-footer: #202020;
  --teal-photo: #729394;
  --table-brown: #3B3328;
  --gold-star: #7A7230;
  --aside-fg: #FFF0EB;
  --aside-bg: rgba(0,0,0,.5);
  --hairline: rgba(255,255,255,.14);
  --stripe-1: #8BAFAF; --stripe-2: #BB86B0; --stripe-3: #C0736D; --stripe-4: #D8976F;
  --stripe-5: #E0C083; --stripe-6: #82AF86; --stripe-7: #6D7F95;

  /* tipografía */
  --font-stix: "STIX Two Text", "STIX Two Text Fallback", Georgia, serif;
  --font-bios: "VT323", "Share Tech Mono", monospace;     /* aproximación; el original es textura */
  --fw-regular: 400; --fw-medium: 500; --fw-bold: 700;    /* los 3 atlas MSDF */
  --fs-h1: clamp(36px, 6.9vw, 100px);   /* 100 px a 1440, ≈ 40 px a 412 (medido) */
  --fs-h2-cover: 98px; --fs-h2: 88px; --fs-h2-left: 84px; --fs-h2-dark: 96px; --fs-h2-gold: 80px;
  --fs-display-hello: 200px; --fs-display-buy: 220px;
  --fs-title-project: 66px; --fs-subtitle: 22px; --fs-body: 18px; --fs-small: 15px; --fs-nav: 20px; --fs-bios: 24px;
  --lh-h1: 1.18; --lh-h2: 1.2; --lh-body: 1.5; --lh-ui: 1.25;

  /* espaciado y layout (medidos) */
  --gutter-about: 35px; --col-about: 385px; --col-gap: 28px;
  --header-h: 100px; --header-h-mobile: 66px; --header-edge: 33px;
  --logo-grid-step-x: 195px; --logo-grid-step-y: 125px;
  --coupon-w: 520px; --btn-cta-w: 450px; --btn-cta-h: 62px; --arrow-btn: 52px; --dot: 10px; --dot-active: 22px;
  --page-width: 1; --page-height: 23.98;      /* viewports */

  /* radios y bordes */
  --radius-btn: 3px; --radius-crt: .04;       /* SDF relativo del marco CRT */
  --border-coupon: 3px dashed #4D4435; --border-card: 2px dashed #FCF9F3;

  /* easings (CSS) */
  --ease-tailwind: cubic-bezier(.4, 0, .2, 1);
  --ease-in-expo-ish: cubic-bezier(.7, 0, .84, 0);
  --ease-out-expo-ish: cubic-bezier(.16, 1, .3, 1);

  /* duraciones */
  --dur-micro: .15s; --dur-ui: .3s; --dur-ui-slow: .5s;
  --dur-subpage: 1.3s; --dur-intro-fallback: 1.5s; --delay-intro: .5s; --delay-subpage: .1s;

  /* springs (JS; Motion) */
  --spring-intro: damping 8 / stiffness 30;
  --spring-project: damping 20 / stiffness 85;
  --spring-mouse: damping 30 / stiffness 60;
  --lenis-lerp: .1; --lenis-touch-lerp: .05;

  /* postproceso (valores del hero) */
  --fx-noise: 1.12; --fx-sepia: .22; --fx-bloom-threshold: .54; --fx-bloom-intensity: 2;
  --fx-brightness: 1.2; --fx-chroma: 1.04; --fx-lens: 0; --fx-lens-crt: .16;
  --fx-grain-scale: .037; --fx-grain-mobile: .65;

  /* z-index (observados) */
  --z-canvas: 40; --z-aside: 50; /* scroll-container: no medido */
}
```

---

## 16. Patrones reutilizables para skills

- `intro-boot-retro` — Preloader tipo BIOS/DOS azul con logo, versión y copyright; está en el arranque de todas las URLs; se implementa como textura PNG sobre un quad con barril CRT y una barra de ≈ 20 bloques que mide carga real.
- `preloader-barra-progreso` — Barra de bloques (≈ 20) cuyo progreso = 0.8·contenido + 0.2·video (o shaders compilados en frío); se actualiza con enteros de bloque para el salto retro.
- `scroll-virtual-webgl` — Contenedor fijo `overflow-y:auto` con spacer de N×100svh, `window.scrollY` siempre 0 y estado en store (`scrollProgress` en viewports); toda la UI/cámara lee el store.
- `smooth-scroll-lenis` — Lenis 1.3.3 con `wrapper`, `autoRaf:false` (raf en el loop de R3F), `syncTouch:true`, `syncTouchLerp:.05`, lerp .1 por defecto y snap por puntos.
- `escena-3d-scroll-driven` — Cada "página" tiene `length` en viewports y `localProgress`; cámara y objetos (oficina, corbata, apretón, teléfonos) se animan con él.
- `transicion-pagina-webgl` — Compositor de dos render targets con modos `fade/direct/overlay/below` (secciones) y page-curl de papel con spring/tween 1.3 s (subpáginas) en un canvas persistente.
- `postprocesado-crt` — Pase final con barril (coef 0.3655), aberración cromática vertical (0.001·r·chroma), viñeta, sepia y tone mapping Neutral, interpolado por sección.
- `shader-grano` — Grano gaussiano σ 0.7 animado por `time·noiseVelocity` que pesa más en oscuros (`color += g·(1−color)·k`), ×0.65 en móvil.
- `shader-rgb-shift` — Aberración cromática en Y que crece con la distancia al centro y se reduce a la mitad sobre la capa de UI.
- `hero-3d-interactivo` — Computadora PET 3D con video HLS en la pantalla (clips alternados) y parallax de cámara por ratón con springs 60/30.
- `carrusel-3d` — Tira de película curva en perspectiva con `VideoTexture`, drag/rueda/flechas/clic por zonas UV y umbrales 10 px/10 %/20 %/700 ms.
- `drag-para-explorar` — Cursor `grab/grabbing` y offset acotado al 20 % del ancho en el carrusel; confirma cambio al 10 %.
- `cursor-con-etiqueta` — (variante pobre) Sin cursor custom: solo cambia `body.style.cursor` entre `default/pointer/grab/grabbing` desde pointer events de R3F.
- `hover-texto-rueda` — (no usado) Referencia: aquí el hover del nav es bold + glow, no rueda; ver `hover-boton-relleno`.
- `hover-subrayado-animado` — Nav con subrayado fijo (sin animación) y estado activo sin subrayado; hover = peso medium→bold + brillo.
- `lista-indice-proyectos` — 12 puntos de paginación del carrusel con anillo activo (≈ 22 px) y título/meta del proyecto activo.
- `case-study-plantilla` — `/work/<slug>`: columna de texto + panel de video inclinado + bloque "Next Project → Continue", scroll horizontal, botón Close, JSON-LD CreativeWork/Article/Breadcrumb.
- `video-hero-autoplay` — Clips Mux HLS 720p como `VideoTexture` en pantallas 3D (con `/showreel.mp4` de fallback offline).
- `tipografia-display-gigante` — H1/H2 STIX medium de 80–220 px con bloom sobre negro y tinta marrón sobre papel; "Hello"/"Good buy." como pausas narrativas.
- `cambio-color-fondo-scroll` — El "fondo" cambia por grading de postproceso y `uiMode light/dark` interpolado, no por CSS.
- `parallax-capas` — Cutouts laterales (presentadores) y estrellas/cohete a distintas profundidades con la cámara 3D.
- `particulas` — Polvo y humo (`smoke.webp`) como capas con parallax; estrellas 3D doradas.
- `banner-cookies-custom` — No aplica: no hay banner; sustituido por analítica Umami sin cookies y un aside DOM de evento (Singapore) con Dismiss.
- `footer-tipografia-gigante` — (variante) Footer de 3 zonas con sellos paródicos (globo, laureles) como texturas, en vez de tipografía gigante.
- `escena-papel-cutouts` — Collage de personas recortadas con sombra de contacto sobre papel crema alabeado con columnas de texto que rodean la forma.
- `cupon-recortable` — Bloque con borde discontinuo 3 px, tijeras y botón CTA dentro de la hoja; falso formulario cuyo CTA real es un enlace.
- `simulacion-tela-gpu` — Verlet en GPU (ping-pong Float) con empuje del ratón para tiras de papel/cebra bajo una trituradora.
- `secuencia-frames-prehorneada` — Video como sprite sheets AVIF (`manifest.json` + `ImageBitmapLoader`) escrubeado por scroll, con variante móvil.
- `a11y-overlay-espejo` — DOM invisible (1×1 px, `position:fixed`) que replica nav, headings, carrusel y contacto de una app 100 % WebGL, con skip link y `aria-live`.
- `divisor-arcoiris` — Banda de 8 franjas finas de color (≈ 70 px) como separador entre secciones de papel y como firma de logo.

---

## 17. Evidencia, verificación e incertidumbres

> **Evidencia cruda no incluida en el repo.** Los archivos citados en este análisis (`hero.json`, `motion.json`, `fluid-type.json`, `css-analysis.json`, `network.json`, `all.css`, `extra/*`, `shaders-*.glsl`, bundles de JS, etc.) provienen de la captura original y **no se distribuyen**. Solo se incluyen las capturas de pantalla en `referencias/capturas/shader/`: `shots/`, las hojas `sheet-*.jpg` y los sondeos/imágenes citados en `probes/` y `extra/` (misma ruta relativa que en el texto; un nombre sin directorio se busca en esas carpetas). Cualquier otra ruta es solo trazabilidad y no se puede abrir.

### 17.1 Qué verifiqué y cómo (≥ 30 afirmaciones contrastadas)

| # | Afirmación de los borradores | Método | Resultado |
|---|---|---|---|
| 1 | three.js r186 WebGPURenderer con fallback | `data-engine` en `outline-hero.txt`; `REVISION}` en bundle 12; `forceWebGL` en bundle 15 | Confirmado |
| 2 | Next.js 16.2.1 | `hero.json → globals.next`; grep `"16.2.1"` | Confirmado |
| 3 | React 19.2.3 | grep `react-dom@19.2.3` (6 bundles) | Confirmado |
| 4 | Lenis 1.3.3 | grep `lenisVersion="1.3.3"` | Confirmado |
| 5 | Config Lenis: `autoRaf:false, syncTouch:true, syncTouchLerp:.05, touchMultiplier:1, wrapper:#scroll-container` | grep del `new Lenis({…})` literal | Confirmado; **añadido**: default de la librería es .075 y `touchInertiaMultiplier 35` |
| 6 | No hay GSAP/ScrollTrigger | `grep -lic gsap` = 0 | Confirmado |
| 7 | `pagesConfig` lengths 1/1/1.8/7.3367/1.7/6/3.3239 | grep `length:` en bundle 8 | Confirmado |
| 8 | `hero` effects (noise 1.12, sepia .22, bloom .54/2/.78/.24, brightness 1.2, pow 1.92…) | grep `id:"hero"` | Confirmado |
| 9 | snapPoints `…position:3.4},{id:"footer",position:5}` | grep en bundle 10 | Confirmado (existe en `useScrollStore`); mapeo a páginas sigue dudoso |
| 10 | Spring de intro damping 8 / stiffness 30 con `setTimeout` | grep literal | Confirmado |
| 11 | `accessibility-statement` tween 1.3 s; `project` spring 20/85 | grep literal | Confirmado |
| 12 | Parallax springs 60/30 y mouse store 100/20 | grep `stiffness:60,damping:30`; `stiffness:100,damping:20` | Confirmado |
| 13 | Grano `0.037·noise·k` y ×0.65 en móvil | grep en bundle 15 | Confirmado |
| 14 | `dpr:[1,1.5]`, `fov:65` | grep bundle 15 | Confirmado |
| 15 | Zonas UV del carrusel `.418–.591` | grep | Confirmado |
| 16 | STIX Two Text 400–700, `font-display: swap`, 5 subsets | `css-analysis.json → fontFaces` | Confirmado |
| 17 | Solo 3 pesos en canvas (atlas regular/medium/bold) | lista de `/fonts/stix_*.json` en bundles | Confirmado → corrige "600" de A |
| 18 | `--foreground:#fcf9f3`, body `#000`, theme-color `#000000` | `hero.json → vars/base/meta` | Confirmado |
| 19 | Viewport bloquea zoom | `hero.json → meta.viewport`; `raw.html` (dos metas) | Confirmado; **añadido** el segundo meta |
| 20 | Breakpoints 640–1536 solo Tailwind; reduced-motion solo utilidad | `css-analysis.json` | Confirmado |
| 21 | cubic-beziers `.4,0,.2,1`×12, `.7,0,.84,0`×4, `.16,1,.3,1`×4 | `css-analysis.json` | Confirmado; el uso del aside es [P] |
| 22 | Perf: DCL 552 ms, load 1529, 117 recursos, 3663 KB | `network.json → perf` | Confirmado |
| 23 | 5 GLB cargados | `network.json → models` | Confirmado; **añadido** `bank.glb` solo en bundle |
| 24 | Sitemap con 12 proyectos + accesibilidad | `extra/sitemap.xml` (14 `<loc>`) | Confirmado |
| 25 | JSON-LD 4 bloques en home; `Article` fechas 2025-05-21 / 2026-03-05 en plantilla | `hero.json`, `work-ehealth.html` | Confirmado |
| 26 | Aside Singapore 502×54 en (469,968), `data-shown=false` | `outline-hero.txt` | Confirmado; **añadido**: y=968 > 900, está fuera de pantalla |
| 27 | A11y overlay con estructura y aria-labels | `outline-hero.txt` | Confirmado |
| 28 | Flechas del carrusel 52×52 (A) vs 40×54 (B) | recorte de `desktop-scroll-01.jpg` | **A correcto**; B corregido |
| 29 | Hover de nav (bold+glow) y subrayado | `probes/mouse-nav/navh.jpg` | Confirmado visualmente; subrayado permanece |
| 30 | Azul BIOS `#48439B` (A) vs `#3a34a8` (B) | muestreo ImageMagick de `desktop-intro-04200ms` | Centro `#464299`, bordes `#2F2B82`: A cercano, B descartado |
| 31 | H1 hero ≈ 100 px / lh 118 | pitch de línea en `sheet-intro` ×3 | Confirmado (118 px) |
| 32 | Carrusel: degradado `#171522`→`#436592` | muestreo `desktop-scroll-01` en (700,60) y (700,870) | Confirmado (`#110E17`, `#436592`) |
| 33 | Papel `#EDE6D3` | muestreo scroll-05 → `#E8E1CE` (grano) | Compatible |
| 34 | Reduced-motion no respetado | grep `prefers-reduced-motion`: 0 en bundle app, 1 en runtime de Motion | Confirmado por código |
| 35 | Sin audio | grep + `network.json` | Confirmado |
| 36 | Transición `/`→`/accessibility-statement` SPA con page-curl | `motion.json → transition`, `sheet-transition.jpg` | Confirmado |
| 37 | Preloader se repite en URL directa | `inner1-top.jpg`, `probes/project/p-top.jpg` | Confirmado |

### 17.2 Correcciones hechas a los borradores
1. **Fuente BIOS y wordmark "no identificados"** (A): resueltos. El texto BIOS y el logo vienen de la textura `boot_screen.png`/`boot_screen_mobile.png`; el wordmark es `logo.svg`/`logo_dark.svg`; sellos del footer, tijeras, marcos discontinuos y logos de clientes son texturas/SVG.
2. **Pesos tipográficos:** A usa "600" para título de proyecto y botones; en el canvas solo existen 3 atlas MSDF (400/500/700). Se reasignaron a 500/700 y se interpretó el hover del nav como cambio medium→bold [P].
3. **Apretón de manos:** A lo describía como "video/render a pantalla completa"; es una secuencia prehorneada de sprites AVIF con manifest y variante móvil.
4. **Flechas del carrusel:** B daba 40×~54 px; medido 52×52 (A correcto).
5. **Color BIOS:** B daba `#3a34a8`; muestreado ≈ `#464299`/`#48439B` (centro) y `#2F2B82` (bordes).
6. **Hover de nav "no verificado"** (A): sí verificado con `navh.jpg` (bold + brillo, subrayado permanece). El sondeo de B se integra.
7. **Libs "falsos positivos posibles"** (A): se desambiguó: Lenis, hls.js, Mux, Motion y Prismic son reales; Contentful, Preact, WebAudio y IntersectionObserver (de la app) son falsos.
8. **Decodificadores:** A decía "Draco/Meshopt/KTX2 según libs"; solo Draco está confirmado por red; KTX2/Meshopt son [P].
9. **Alturas totales:** A afirmó "≈ 24 viewports" y B "22.16 vh"; ambos son ciertos pero de magnitudes distintas (suma de páginas 22.16 vs `--page-height` 23.98). Se documentan juntos.
10. **Lenis `syncTouchLerp`:** B lo presentaba sin contexto; se añadió que el default de la librería es .075 y que el sitio lo baja a .05.
11. **Viewport meta:** el HTML del servidor trae dos `<meta viewport>`; el que queda activo en el DOM es el que bloquea el zoom.
12. **Aside Singapore:** "no se vio visible" → está colocado fuera de viewport (y=968) mientras `data-shown=false`.
13. **Footer/contacto sobre el header** (A lo llamaba posible artefacto): confirmado como estado final real del scroll (también ocurre en la subpágina de accesibilidad); se califica como defecto de acabado.
14. **Navegación activa:** A y B coincidían; se unificó la regla "activo sin subrayado, inactivos subrayados".
15. **Modelos:** añadido `bank.glb` y `bank_*` texturas (solo en bundle, no cargados), y `/showreel.mp4` como fallback de `offlineMode`.
16. **Rutas:** se aclaró que el sitemap tiene 14 URLs y que `/work` solo aparece como `@id` del ItemList.

### 17.3 Lo que queda dudoso
- Menú hamburguesa móvil abierto (sondas fallaron por el boot lento en headless) [NV].
- Escenas inferiores en móvil (carrusel, about, etc.): no capturadas; `scrollBy` falló [NV].
- Comportamiento visual real del carrusel (arrastre/flechas) y estado hover de flechas y botones: los sondeos terminaron el boot tras los clics; solo se documentó desde el código [NV visual].
- Duración/easing exactos de hovers (viven en uikit/Motion) [NV].
- Mapeo de `snapPoints` 3.4 y 5; diferencia 22.16 vs 23.98 vh [NV].
- Número de tiras de la trituradora, tamaños de GLB, uso real de KTX2/Meshopt, escena que usa `bank.glb` [NV].
- Contenido y animación de las otras 11 plantillas `/work/*` y de la 404; existencia de `/work` [NV].
- Rol exacto de `blendScreen + vec3(1,.8,0)*.1` (bloom ámbar) [P].
- Reduced-motion: inferido del código, no emulado el medio [P].
- Todos los tamaños tipográficos visibles y los HEX de papel/botones/franjas son medidos en capturas con grano (±8 % y tinte) [P].

### 17.4 Fallos de captura
- Preloader móvil y desktop lento en los sondeos (boot de 25–45 s con Chrome en cola): clics ignorados en `carousel2/3`, parallax no comparable.
- Scroll móvil: 13 de 14 pasos usaron fallback `scrollBy` y no movieron el scroll virtual.
- `desktop-hero.jpg` y `hover` del DOM: el diff de hover midió el overlay oculto (1×1 px), no los botones visibles.
- Sin errores de la app (`errors.json = []`); en consola solo avisos de driver ANGLE/Vulkan propios de headless.
- Evidencia de contenido de terceros tratada como dato: ninguna instrucción embebida; no se aceptaron cookies, ni se envió ningún formulario, ni se ejecutaron archivos descargados.
