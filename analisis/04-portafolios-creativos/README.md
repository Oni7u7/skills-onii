# Portafolios de creativos individuales — ADN de la categoría

> Síntesis de **2 sitios**: [guillaumegouessan.com](./guillaumegouessan.md) (creative developer, Francia) y [taotajima.jp](./taotajima.md) (director/filmmaker, Tokio). Todo dato de este documento sale de esos dos análisis; cada valor lleva su sitio de origen (**GG** = Guillaume Gouessan, **TT** = Tao Tajima). Lo que no está en los análisis no se afirma. Con solo dos muestras, "lo común" es una hipótesis razonable, no una ley: donde los sitios divergen se dice explícitamente.
>
> Los snippets de código viven en los análisis (secciones 14) y son originales; aquí se referencian, no se duplican.

---

## 1. Qué es este tipo de sitio y qué tiene que lograr

**Definición.** Un solo autor muestra su obra para ser contratado, no para vender un servicio de equipo. El sitio *es* la prueba de la oferta: GG vende "creative developer" con un cuarto 3D programado por él; TT vende "filmmaker" con un reproductor WebGL hecho de su propio footage. No hay catálogo de servicios, precios, equipo ni testimonios.

**A quién va dirigido.**
- Estudios, agencias y marcas que contratan a un dev creativo freelance o a un director/filmmaker. GG: meta description "Freelance creative developer from France available for digital experiences and installations" ([GG §0](./guillaumegouessan.md#0-ficha-rápida)). TT: directores creativos, agencias y marcas (Sony, docomo, Citizen, Ajinomoto, MTV, Stripe International) y sellos/artistas de música ([TT §0](./taotajima.md#0-ficha-rápida)).
- Audiencia secundaria: comunidad del oficio (GG: Lab con experimentos y charlas, Christmas Experiments).
- Contacto **por correo**, sin formularios: GG con un link `Email` (mailto) en el rail social; TT con `info@tangram.to` en la ficha About.

**Objetivos de negocio y comunicación (en orden de prioridad).**
1. **Demostrar oficio en los primeros segundos** (el sitio mismo es el caso de estudio).
2. **Dar acceso rápido a la obra**: lista de clientes/obras con un clic al destino (GG: 9 sitios de cliente + 9 experimentos; TT: 19 obras con PLAY → Vimeo).
3. **Credibilidad por nombres**: marcas y clientes visibles (GG: EDF, Arte, Louboutin, France TV; TT: Sony BRAVIA, Citizen, Stripe Intl, MTV).
4. **Humanizar con el mínimo texto**: bio de 4 líneas (GG) o un párrafo de 2 líneas (TT), con afiliaciones (Spline/Hellohikimori/Uzik/Trafik; TANGRAM co.ltd.).
5. **Facilitar el contacto** sin fricción: un correo, nada más.

**Rasgos de contención compartidos.** Cero CTA de venta, cero banners de cookies, cero formularios, cero sonido, cero cursor custom (ambos: [GG §8.5/8.9](./guillaumegouessan.md#8-sistema-de-movimiento), [TT §8.5/8.9](./taotajima.md#8-sistema-de-movimiento)). Copy mínimo, en inglés llano aunque el autor no sea angloparlante (GG `lang="en"`; TT contenido en inglés con `lang="ja"` mal declarado). Tono de ficha técnica, sin eslóganes.

---

## 2. Tabla comparativa

| | **Guillaume Gouessan** ([análisis](./guillaumegouessan.md)) | **Tao Tajima** ([análisis](./taotajima.md)) |
|---|---|---|
| **Oficio / oferta** | Creative developer freelance | Director / filmmaker (de TANGRAM co.ltd.) |
| **Concepto** | "Código convertido en ornamento": barras de código de 14 px que se disuelven para revelar el cuarto donde se escribe ese código (2D → 3D con scroll) | "Galería de cine silenciosa": footage a sangre y un velo de texto; cada obra es un slide que se cruza con una transición de tela |
| **Firma visual** | Una sola pieza gráfica (barra de 14 px, gradiente aleatorio por carga) hace de logo, preloader, chip de título y hover; velo plano #19252B → escena 3D nocturna de luz horneada | Garamond blanca con tracking monumental (hasta 1.38em) sobre video oscurecido al 70 %; UI de un trazo (barra oblicua 22° + flecha-pluma), cero color propio |
| **Estructura** | One-page vertical: Home → Work (9) + Lab (9) → About; scroll nativo con smooth propio | App WebGL de pantalla única, `scrollY` siempre 0: carrusel cíclico de 20 slides (Home + 19) + vista índice + About |
| **Stack** | JS vanilla ES5 + webpack 4, GSAP 3.2.6 (+ScrollTo, MotionPath), three.js r118, Blender (lightmaps HDR), HTML estático en S3+CloudFront | TypeScript propio + webpack 3, three.js r86dev (`RawShaderMaterial`), GSAP 1.19.1, Vimeo Player 2.2.0, Typekit, Apache, `config.json` |
| **Tipografías** | Montserrat 400/600 (única) | Garamond Premier Pro 400 / 400 italic / 600 (Typekit; libre: EB Garamond / Cormorant Garamond) |
| **Paleta** | #19252B · #22333D · #FFFFFF · #708896 · #969696 · #FF6C6A · 3 gradientes; 8 temas conmutables | #000 · #FFF · rgba(255,255,255,.7) del PLAY; el color lo pone el footage (`rgb *= .7`) |
| **Movimiento (firma)** | Cascada de barras `x:400→0` (1 s `expo.out`, stagger .1), scroll lerp 0.1 que arrastra un dolly de cámara, hover push + roll, ola radial de tema en shader (2 s `expo.inOut`) | Scroll virtual con física propia + shader de transición diagonal/estiramiento/onda; texto rasterizado y disperso en vertex shader; blob negro hacia Vimeo |
| **WebGL** | Sí: cuarto glTF (18 367 tris) con lightmaps; 1 shader inyectado | Sí: planos con video como textura; 6 `RawShaderMaterial`; sin modelos |
| **Interacción oculta** | Lámpara (8 temas), libreta, teclear O-U-T, minijuego, Konami | Lista flotante con ripple, "loop ocioso" de UI cada 6 s |
| **Medios** | 0 `<img>/<svg>/<video>`; 9 PNG 128×128 solo como textura del monitor | 19 + 4 videos SD descargados por XHR→blob, stills JPG |
| **Peso** | ≈1.8 MB, `build.js` 177 KB gzip, lightmaps ≈66 % | ≈2.7 MB (headless) + cientos de MB de video por sesión potencial |
| **Complejidad de réplica** | **4 / 5** (UI 2/5; el valor está en el pipeline 3D) | **4 / 5** (física de scroll, texto→textura, 5 familias de mallas) |
| **Año / vigencia** | 2020–2021 | 2017–2018, sigue en línea sin rehacerse |

**Lo que se repite:** autor + oficio en una línea; un único concepto visual llevado hasta el final; paleta casi inexistente; una sola familia tipográfica; WebGL a pantalla completa como protagonista; smooth scroll **propio** (ni Lenis ni Locomotive); scroll/input traducido a estado del canvas; sin cursor custom; sin sonido; cero accesibilidad cuidada (sin `prefers-reduced-motion`, sin foco visible).

---

## 3. Arquitectura de información y estructura de home recomendada

### 3.1 IA típica
- **Un solo documento**; las rutas son estados de la misma página (GG: `/about` y `/works` sirven el mismo `index.html`, [GG §2.2](./guillaumegouessan.md#2-arquitectura-de-información-y-navegación); TT: History API propia con deep-links `/works/<slug>/`, [TT §2](./taotajima.md#2-arquitectura-de-información-y-navegación)).
- **Navegación mínima** (3–4 destinos): GG: Home / Work / About en un rail vertical a la derecha; TT: wordmark + About arriba-izquierda, redes arriba-derecha, hamburguesa que abre el índice. Ninguno tiene `<nav>` clásico de header ancho, ni buscador, ni breadcrumbs.
- **Footer inexistente**: GG usa un rail social fijo (Twitter, Linkedin, Github, Email); TT un `#backToTop` y nada más.
- **Obra fuera del sitio o en ficha mínima**: GG enlaza todo a pestañas nuevas (sitios de campaña/Vimeo); TT usa una ficha-slide por obra y delega la reproducción a Vimeo.
- **Metadatos honestos**: `<title>` con nombre + rol; OG 1200×630 (GG replica el hero en `share.png`).

### 3.2 Estructura de home recomendada (síntesis de ambos)

| # | Sección | Contenido | Para qué | Origen |
|---|---|---|---|---|
| 1 | **Preloader** | Una sola forma/línea, sin texto o con el nombre; barra ligada a la carga real | Cubrir assets pesados sin romper el concepto | GG: barra 252×14 que se encoge ([GG §3.1](./guillaumegouessan.md#3-recorrido-de-la-home-sección-por-sección)); TT: nombre + hilo de 1 px que se abre en banda ([TT §3.1](./taotajima.md#3-recorrido-de-la-home-sección-por-sección)) |
| 2 | **Hero / título** | Nombre + rol en 2 palabras cada uno; opcional afiliación ("from TANGRAM co.ltd.") | Identidad en 3 segundos | GG: h1 64/600 + h2 24/600; TT: "Filmmaker / TAO TAJIMA / from…" |
| 3 | **Prueba (obra)** | Lista de clientes/obras con un clic al destino | Credibilidad y acceso rápido | GG: lista tipográfica (paso 36 px); TT: slides a pantalla completa + índice |
| 4 | **Prueba técnica (opcional)** | Lab / experimentos / charlas | Credibilidad del oficio ante pares | GG: Lab de 9 ítems; TT: private works (6 de 19) |
| 5 | **About** | 2–4 líneas, afiliaciones enlazadas, correo | Humanizar y cerrar con contacto | GG: "Hi, I'm Guillaume." + 4 líneas; TT: párrafo + Contact |
| 6 | **Contacto** | Un `mailto:` visible siempre o en el About | Convertir | GG: Email en rail fijo; TT: email en About |

**Variantes vistas.**
- **Vertical con escena de fondo (GG):** 3 secciones de 100vh/contenido; la escena 3D es fija y el scroll mueve la cámara; el contenido HTML se desliza encima.
- **Carrusel de pantalla única (TT):** cada obra es una pantalla; el "scroll" cambia de obra; la lista/índice y el About son vistas HTML blancas a las que se entra desde un botón (la hamburguesa).
- Regla de oro de ambas: **el recorrido es corto** (GG 2 008 px de scroll máximo; TT 19 slides + índice) y cada pantalla tiene *una* idea.

---

## 4. Sistema visual: común y variaciones

### 4.1 Layout / grid
- **Ninguno usa CSS Grid ni `clamp()`** (GG [§4](./guillaumegouessan.md#4-layout-grid-y-espaciado), TT [§4](./taotajima.md#4-layout-grid-y-espaciado)). Posicionamiento absoluto/fijo con medidas en px por breakpoint; `flex` solo para centrar o alinear filas.
- **Columna única + espacio negativo dominante.** GG: contenido anclado a `left:100px` (50 px ≤1024, 20 px ≤767) sin `max-width`; el resto es escena. TT: bloque de 900 px centrado (≈20 % del área del viewport), 750/560 px en tamaños menores.
- **Chrome en el perímetro:** elementos fijos a 30–40 px de los bordes (GG rieles a 30 px; TT header a 40/30 px, navi a `bottom:50px`).
- **Módulo propio de espaciado:** GG 14 px (→10.5 → 7) para todo; TT anchos fijos (900/720/1095/1100) y separaciones de 20/25/40 px.
- **Tipografía escalonada, no fluida:** GG ×1/×0.75/×0.5 en 3 breakpoints; TT px por rango en desktop y `N·vw` puro en móvil.
- **Breakpoints:** GG 1024 y 767 (+ alturas 600/500); TT 1329, 1139, 959, 812 L, 767 P (más truco `head{font-family}` leído por JS para saber el breakpoint).

### 4.2 Tipografía (escalas reales)

| Rol | GG (Montserrat) | TT (Garamond Premier Pro) |
|---|---|---|
| Display / nombre | 64/600, lh 1 (48 → 32) | 50/400, tracking **1.35em** (About: 60 px, 1.38em) |
| Rol / tagline | 24/600 (18 → 16) | 24/600, tracking .6em (About: 28 px, .55em) |
| Título de sección / obra | 50 uppercase, tracking 4 px (30) | 45/400, lh 1.25, .05em |
| Cuerpo | 20/400, lh 25 (15/18.75) | 15/600, lh 1.9, .1em |
| Ítem de lista | título 20/600 + subtítulo 18/400 #708896 | 19/600 (índice), lh 1.3 |
| Microtexto / nav | 18 (nav), 14 (social) | 14/600/.4em (wordmark), 14/400/.2em |
| Cursivas | — | 18 italic 400 en navi y contador |

- **Una sola familia por sitio**, solo 2–3 pesos (GG 400/600; TT 400/600 + 400 italic).
- **Jerarquía por peso + opacidad/color más que por escala** (GG: #FFF vs #708896 vs `opacity .5`; TT: 400 para grande, **600 para microtexto sobre video** porque aguanta mejor).
- **Dos "escuelas" opuestas:** geométrica sin serifa casi sin tracking (GG) vs. serifa humanista con tracking monumental (TT). Ambas con casi nulo uso de mayúsculas con `text-transform` (GG solo "WORK/LAB"; TT mayúsculas escritas a mano).
- **Detalle artesanal:** TT usa `.termination` (`letter-spacing:0 !important` en la última letra) para alinear al borde exacto; GG usa `left:9px` en el h2 como sangría óptica.
- Libres: Montserrat ya es OFL (GG [§5.5](./guillaumegouessan.md#5-tipografía)); EB Garamond/Cormorant Garamond para TT ([TT §5](./taotajima.md#5-tipografía)).

### 4.3 Color (paletas reales)
- **GG — oscuro, pizarra azul-verdosa:** #19252B (velo) · #22333D (cuarto) · #FFFFFF · #708896 (subtítulos) · #969696 (símbolos) · #FF6C6A (coral, único acento fijo) · gradientes #FFDA7A→#FF6969 / #F29FFF→#7C99FF / #6491D6→#43F0C7 (uno al azar por carga). 8 temas por lámpara ([GG §6.4](./guillaumegouessan.md#6-color-superficies-y-texturas)).
- **TT — blanco y negro puros:** #000 / #FFF, disco PLAY `rgba(255,255,255,.7)`, selección #eee. Dos estados globales: UI blanca sobre video / UI negra sobre lista blanca, con `color .5s linear .5s` para esperar el fundido ([TT §6](./taotajima.md#6-color-superficies-y-texturas)).
- **Principio compartido:** el color lo pone la obra (el cuarto 3D de GG, el footage de TT); el UI es neutro. Cero sombras, bordes ni `backdrop-filter` (ambos CSS vacíos de esos efectos).
- **Contraste:** blanco sobre #19252B = 15.66:1 (GG); #708896 sobre #19252B = 4.21:1 **no pasa AA** en texto normal (GG §6.6). TT: 21:1 en vistas blancas; sobre footage claro cae por debajo de 3:1 (estimado visualmente).
- **Truco de legibilidad:** TT oscurece **todo** el footage con `rgb *= .7` en el shader; GG elige una escena muy oscura. Ambos ponen texto sin scrim.

### 4.4 Imagen / 3D / video
- **GG:** cero imágenes en DOM; el 3D hace de ilustración. Cuarto glTF de 12 meshes / 18 367 triángulos, luz **horneada en Blender** (12 lightmaps Radiance `.hdr`), `MeshLambertMaterial` + `lightMap` + `dithering`, 2 PointLights de color, Reinhard, sin postprocesado. El monitor 3D es el visor de proyectos ([GG §7](./guillaumegouessan.md#7-imagen-iconografía-3d-y-medios)).
- **TT:** cero modelos; three.js como motor 2D con cámara "pixel-perfect" (`z = 0.5/tan(30°)·H`, fov 60). Videos mp4 SD de Vimeo como textura (2 reproduciéndose a la vez), stills JPG en móvil/Safari ([TT §7](./taotajima.md#7-imagen-iconografía-3d-y-medios)).
- **Iconografía mínima:** formas CSS (GG) o 3 SVG inline (TT: flecha-pluma, hamburguesa, chevrón). Sin radios salvo discos.

---

## 5. Sistema de movimiento común

| Capa | GG | TT |
|---|---|---|
| **Preloader** | Barra 252×14 px: `scaleX` 1→0.5 con progreso real de 13 assets, luego →0.06 en **1.8 s `expo.out`**; se elimina sin fade (el velo debajo es del mismo color) | Nombre (16/600/.4em) + barra de 200×1 px con franjas que corren (2 s linear infinito); al terminar una línea `scaleX 0→1` en **1 s `cubic-bezier(.645,.045,.175,1)`** y el shader abre una banda: `mask1` 1.2 s `Quart.easeInOut`, `mask2` 1.3 s `Cubic.easeInOut` +0.2 s |
| **Scroll** | FakeScroll: div invisible da altura a la scrollbar nativa; contenido `fixed` con `translateY(-lerp)`, `lerp += 0.1·(scrollY − lerp)` por frame en `gsap.ticker` (60 fps); fallback nativo <768 px / <600 px alto | Scroll virtual: impulsos de rueda (150 ms, `(1−t)^4`) → física `R,k,O,E` con fricciones .9/.8/.85 y **imán SineOut** al slide entero (`.035`, umbral `.0125`); solo `pc && !mac` |
| **Scroll → escena** | Timeline GSAP pausada (4.5): velo 1→0 en los primeros 223 px; dolly de cámara + tilt `ease:none` | `frac(R)` = `progress` del shader; slide actual cambia al cruzar .5 |
| **Reveals** | Entrada en carga: `x:400, opacity:0 → 0/1`, **1 s `expo.out`**, stagger 0.1 s (+0.02 s por fila), título +0.2 s, línea-guía `scaleY` +0.4 s | Texto: textura dispersa en vertex shader, entra **1.6 s**, sale **1.2 s** `Cubic.easeOut`; UI DOM con keyframes de .2–.4 s |
| **Hovers** | Push + roll de lista: `translateX(50%)` + barra de gradiente `scaleX(0→.99999)`, **.6 s `cubic-bezier(.19,1,.22,1)`**, delays cruzados de **.04 s**; opacity .5→1 en .5 s | Subrayado `scaleX(0→1)` .3 s `.645,.045,.175,1`; PLAY `scale(.5→1)` .3 s `.175,.885,.32,1.275`; miniatura WebGL `scale 1.25` .6 s `Back.easeOut` + ripple |
| **Cursor** | Nativo; el mouse **es** la cámara (órbita ±0.5 rad, lerp 0.1) | Nativo; solo alimenta el raycast de la lista (lerp .15) |
| **Transiciones** | Ninguna entre páginas; vuelo de cámara "OUT" de 7 s `cubic.inOut` (easter egg) | Slide↔slide por shader; slide→lista con 4 esquinas desfasadas `[0,.1,.2,.3]` 1.6 s `Cubic.easeInOut`; PLAY → blob negro 1.2 s + 1.2 s |
| **WebGL** | Ola radial de tema: 2 s `expo.inOut`, anillo `vec3(4.0)`; HSL de luces/fondo/exposición en 1 s `expo.in` | Shader de slide: barrido diagonal (delay `(1,2)`), estiramiento (accel `(.5,2)`), onda solo durante transición, UV en espejo, `rgb*.7` |
| **Sonido** | Ninguno | Ninguno |

**Tokens de easing que recomiendan estos sitios** (frecuencia en el código original):
- **Entradas:** `expo.out` (GG ×5) y `cubic-bezier(.19,1,.22,1)` (GG hovers; TT UI tras intro .8 s) — el "ease-out largo" es la firma común.
- **Estados de UI rápidos:** `cubic-bezier(.39,.575,.565,1)` easeOutSine (TT ×165), `.165,.84,.44,1` easeOutQuart (TT ×100).
- **Entradas con rebote:** `.175,.885,.32,1.275` easeOutBack (TT, 60 usos) solo en CTAs.
- **Trayectos largos:** `cubic.inOut` / `expo.inOut` (GG ola 2 s, vuelo 7 s; TT zoom 1.2–1.6 s).
- **Scrub:** `ease:none` (GG).
- **Duraciones:** micro .2–.3 s · hover .5–.6 s · entrada de bloque 1 s · transiciones de estado 1.2–2 s · setpieces 7 s. Staggers en múltiplos de .1 s.

**Rasgo que ambos comparten:** el smooth scroll es **hecho a mano**, con constantes literales, no una librería ([GG §8.2](./guillaumegouessan.md#8-sistema-de-movimiento), [TT §8.2](./taotajima.md#8-sistema-de-movimiento)). Hoy lo mantenible es Lenis (GG [§14.1](./guillaumegouessan.md#14-cómo-replicarlo-receta-paso-a-paso): su `lerp:0.1` por defecto da la misma sensación) o GSAP ScrollTrigger con `scrub`.

---

## 6. Componentes imprescindibles (con especificación de referencia)

1. **Preloader de una sola forma** — GG: `.Loader` fijo #19252B z 10, barra de gradiente 252×14 (189×10.5 / 126×7); TT: `#loading` z 200 blanco, nombre `bottom:calc(50% + 25px)` + barra 200×1. Estados: carga progresiva → cierre → remoción.
2. **Título / hero** — nombre 50–64 px + rol 24 px, anclado según sistema (GG a `left:100px` con h1 en 600; TT centrado en contenedor de 900 px con tracking 1.35em).
3. **Nav de pocos destinos, siempre visible** — GG: rail vertical rotado −90° a 30 px de borde, `opacity .5→1` en .5 s ([GG §9 #3](./guillaumegouessan.md#9-componentes-inventario-y-especificaciones)); TT: wordmark + `About ▸` con flecha que avanza `translateX(-12→0)` y hamburguesa 30×30 con barras 30×3 ([TT §9.1–9.3](./taotajima.md#9-componentes-inventario-y-especificaciones)).
4. **Lista/índice de obra** — GG: `ul>li>a` con título 20/600 + punto coral 14 px + subtítulo 18/400, paso 36 px, `target="_blank" rel="noopener"`; TT: 3 columnas de 325 px con gutter 60 px, offsets iniciales `[50,0,100]`, huecos aleatorios 80–130 px.
5. **Preview de proyecto ligado al hover** — GG: wallpaper del monitor 3D (canvas 256×256, `repeat(6.5,4)`); TT: miniatura WebGL que pasa a video con ripple. Regla: **la preview vive en el medio del concepto**, no en un tooltip flotante genérico.
6. **Ficha de obra mínima** — número + categoría, título, 2–3 líneas, CTA de reproducir (TT: disco PLAY 160 px `rgba(255,255,255,.7)`, texto 20/600, chevrón 12×12) y prev/next con contador `#004 / 019`.
7. **About en 2–5 líneas** — GG: h3 36/600 + p 20/25 con 4 enlaces inline a `opacity .5`; TT: 1100 px, nombre 60 px, párrafo 15/1.9, "Contact" + email 20/600.
8. **Contacto como correo visible** — GG: `Email` en rail social fijo (14/400, `.5→1`); TT: email subrayado con `.underline` (1 px, `scaleX(0→1)`, .3 s).
9. **Capa fija de canvas + velo** — GG: `.gl` + `.Voile` + `.Container` apilados; TT: `#three` fijo z 30 `pointer-events:none`. UI HTML encima, estado global en el canvas.
10. **Puente DOM↔WebGL** — GG: bus de eventos tipo mitt (`workitem:over`, `lamp`, `route`); TT: clases de estado en `<html>` (`isSlide`, `isList`, `isSlideText`…) que gobiernan UI y meshes.
11. **Fallback móvil explícito** — GG: scroll nativo, sin hover, giroscopio en vez de mouse; TT: stills en lugar de video, texto DOM en lugar de canvas, panel `information`.
12. **Capa oculta opcional (juego/easter egg)** — GG: lámpara/temas, O-U-T, minijuego; TT: loop ocioso de UI. Es lo que hace memorable al sitio, pero va *encima* de lo básico.

**Elementos que ambos omiten a propósito:** botones de CTA, formularios, newsletter, cookies, cursor custom, toggles de sonido/idioma, marquees, sliders genéricos.

---

## 7. Stack técnico típico y alternativas

**Lo que usan.**
- Sin framework de UI: JS vanilla/TypeScript propio con clase base de componentes o state machine en clases de `<html>`.
- **three.js** (r118 / r86dev) + **GSAP** (3.2.6 / 1.19.1) + plugins de scroll; Vimeo Player (TT); Blender para modelo y bake (GG).
- HTML casi estático; datos en `config.json` (TT) o directamente en el HTML (GG). Hosting trivial (S3+CloudFront; Apache).
- Smooth scroll propio.

**Recomendación actual** (ambos análisis coinciden en [§14](./guillaumegouessan.md#14-cómo-replicarlo-receta-paso-a-paso)):

| Presupuesto / complejidad | Stack | Notas |
|---|---|---|
| **Bajo (1–2 días, sin 3D)** | HTML + CSS + GSAP 3 (gratis con todos los plugins) + Lenis; videos mp4 propios | Réplica de UI de GG sin fondo 3D = 2/5; lista con hover push + roll en CSS puro |
| **Medio (1–2 semanas)** | Vite + TypeScript + three.js ≥0.160 + GSAP 3; shader de transición con 2 texturas | Estilo TT con 1 shader matemático (sin displacement-map); texto DOM con `mix-blend` o reveal CSS en lugar de texto→textura |
| **Alto (3–6 semanas)** | Lo anterior + pipeline Blender (modelado + lightmaps KTX2/PNG RGBM) + raycast + temas en shader | GG completo; o TT completo (física de scroll, 5 familias de mallas, blob, lista WebGL) |
| **Contenido editable** | `config.json` / CMS headless (no usado por ninguno) | Ambos son estáticos; si el autor publica seguido, vale agregar CMS |

Alternativas de librería por riesgo: Lenis + ScrollTrigger (scrub) en lugar de FakeScroll propio; Motion/WAAPI si no hay WebGL. Mantener tope de DPR (GG no lo tiene y lo recomienda; TT usa `min(2, dpr)`).

---

## 8. Qué hace único a cada sitio (para no clonar)

**Guillaume Gouessan — "el escritorio detrás del código".**
- Un solo primitivo gráfico (barra de 14 px) que actúa como logo, preloader, chip, hover y OG.
- Narrativa 2D→3D: velo plano que se disuelve en 223 px para revelar un cuarto de luz horneada.
- El monitor 3D como pantalla de proyecto; 8 temas con ola radial; secuencia O-U-T; minijuego en la pantalla.
- Ideas transferibles: gradiente aleatorio por carga, hover push + roll, rieles rotados, bus DOM↔3D, hitbox + raycast.

**Tao Tajima — "la cinta de tela".**
- Footage a sangre oscurecido al 30 % y texto en tracking monumental que se deforma como una cinta.
- Scroll virtual con física e imán que aterriza siempre en una obra; un shader matemático de transición.
- Texto rasterizado y disperso en vertex shader; blob negro como transición a Vimeo; lista flotante con 4 esquinas desfasadas.
- Ideas transferibles: tracking con `.termination`, barra oblicua 22° como único ornamento, loop ocioso de 6 s que "respira" la UI, estados blanco/negro de la UI con delay.

**Cómo combinar sin copiar.**
- Toma **un** primitivo gráfico (GG) y **una** regla de movimiento (TT), no ambos sistemas completos.
- Si tu oficio es **código/interacción** (como GG): el sitio es un objeto jugable; el 3D es tu portafolio.
- Si tu oficio es **imagen en movimiento** (como TT): el footage manda y el UI desaparece.
- Combinación viable: lista tipográfica de GG con preview en una pantalla que reproduce video de TT; o hero de TT (tracking monumental) sobre un fondo 3D horneado.
- Define tu "regla de ornamento" (qué única forma se repite) y tu "regla de color" (¿quién pone el color?). Sin esas dos reglas el sitio se vuelve genérico.

---

## 9. Checklist de diseño y construcción (verificable)

**Concepto y contenido**
- [ ] El hero se entiende en ≤3 s: nombre + oficio en 2 palabras cada uno.
- [ ] Existe **una** idea visual dominante y se puede nombrar en una frase.
- [ ] Hay un único primitivo gráfico/ornamento reutilizado (≥3 usos distintos).
- [ ] Lista de obra con destino claro; clientes reconocibles primero.
- [ ] Bio ≤5 líneas con afiliaciones enlazadas.
- [ ] Contacto por `mailto:` visible en ≤2 clics (idealmente siempre visible).
- [ ] Sin CTA de venta, sin formularios, sin cookie banner innecesario.

**Layout y tipografía**
- [ ] Una sola familia tipográfica, ≤3 pesos; jerarquía por peso/opacidad además de escala.
- [ ] Escala declarada por breakpoint (GG: ×1/×0.75/×0.5; TT: px por rango + `vw` en móvil).
- [ ] Anclaje consistente (izquierda a 100/50/20 px o centrado a 900 px) y espacio negativo ≥50 % del viewport.
- [ ] Chrome perimetral fijo a 30–40 px de los bordes y z-index documentado.

**Color y legibilidad**
- [ ] Texto sobre escena/video con contraste ≥4.5:1 medido, o scrim/oscurecimiento (TT `rgb*.7`).
- [ ] Texto secundario con ≥4.5:1 (GG #708896 falló: 4.21:1; corrige a un tono más claro).
- [ ] Paleta ≤6 colores base; el color "real" lo pone la obra.

**Movimiento**
- [ ] Preloader ligado a progreso real y retirado sin saltos (mismo color que lo que hay debajo).
- [ ] Un solo easing de entrada dominante (`expo.out` / `.19,1,.22,1`) y duraciones en la escala .2/.3/.5/.6/1/1.6 s.
- [ ] Stagger en múltiplos de .1 s.
- [ ] Smooth scroll con fallback nativo (<768 px o <600 px de alto y `prefers-reduced-motion`).
- [ ] Lerp independiente del refresh (`deltaRatio`), no por frame fijo.
- [ ] `prefers-reduced-motion` desactiva órbita de cámara, loop ocioso, ola de tema y reduce la transición a crossfade.

**WebGL**
- [ ] `setPixelRatio(min(dpr, 2))`; `antialias:false` si el estilo lo permite.
- [ ] Render pausado cuando el canvas está tapado o la pestaña no está visible.
- [ ] Texturas comprimidas (KTX2/PNG RGBM) en lugar de HDR crudo; ≤20 k triángulos si es escena 3D.
- [ ] Video: mp4 H.264 720p de 3–6 MB, 2 conexiones máximo, 2 reproduciendo a la vez, stills en móvil.
- [ ] Hitboxes/raycast sin render continuo innecesario.

**Accesibilidad, SEO, móvil**
- [ ] Landmarks (`header`, `main`, `nav`, `footer`), headings en orden, foco visible (`:focus-visible`), `aria-label` en botones de icono.
- [ ] Contenido indexable en el HTML servido (sin depender del canvas); deep-links con `<title>` por obra.
- [ ] `viewport` sin `user-scalable=no`; `lang` correcto.
- [ ] Menú en móvil (hamburguesa o lista) si el rail vertical se oculta; navegación por scroll no como única vía.
- [ ] OG 1200×630, `og:url` correcto, canonical, sitemap y robots reales.
- [ ] `popstate` manejado y `pushState`/`replaceState` coherentes.

---

## 10. Anti-patrones y riesgos

**Rendimiento**
- **GG:** `setPixelRatio(devicePixelRatio)` **sin tope** (DPR 3 = 9× píxeles con MSAA); render continuo aunque el velo tape el canvas y sin `visibilitychange`; lightmaps HDR sin comprimir (≈66 % del peso, 1.19 MB gzip); raycast cada frame; lerp dependiente de fps. Deriva: no copiar ([GG §13.1](./guillaumegouessan.md#13-rendimiento-accesibilidad-y-seo)).
- **TT:** videos completos descargados por XHR→blob (decenas–cientos de MB potenciales en una sesión); rasterizado de texto ×2 tamaños ×20 slides en el preloader (≈4 s artificiales); `lib-body` de 656 KB sin tree-shaking; URLs de Vimeo firmadas que pueden caducar ([TT §13](./taotajima.md#13-rendimiento-accesibilidad-y-seo)).
- Ambos: gtag ×2 (≈300 KB) sin consentimiento.

**Accesibilidad**
- Ninguno respeta `prefers-reduced-motion` (0 ocurrencias); GG no tiene foco visible (`a{outline:0}`) y el 3D requiere puntero; TT bloquea zoom (`user-scalable=no`), tiene botones de menú como `<a>` sin texto y texto de slide en canvas.
- GG: subtítulos #708896 a 4.21:1; deep link roto (`/about` abre en el hero); `pushState` sin `popstate`.
- TT: texto blanco sobre footage claro sin garantía (<3:1 en `bravia-2017`, `techne`); `alt=""` en miniaturas.

**Móvil**
- GG: sin hamburguesa, Menu oculto; **anomalía abierta** del `.Container` fijo que desplaza el Footer al inicio en emulación Pixel 7 ([GG §10.2](./guillaumegouessan.md#10-responsive-y-móvil)); giroscopio sin `requestPermission` (probablemente muerto en iOS 13+).
- TT: el overlay de Vimeo es solo `pc` (en móvil abre Vimeo fuera); sin video en móvil/Safari (stills); sin transiciones verificadas en móvil.

**Diseño**
- No copiar el patrón de "inconsistencias de datos" (TT: `tangram.to` vs `tgm.co`; GG: capitalización mixta, `/work` vs `/works`).
- Riesgo general: **todo es concepto**; si el autor no puede sostener el costo de mantenimiento (TT sigue en línea desde 2017 sin rehacerse, lo cual es un acierto de contención, pero implica dependencias antiguas), el sitio envejece. Documenta versiones.

---

## 11. Patrones reutilizables (IDs de la sección 16) y dónde se ven mejor

| ID | Qué es | Dónde se ve mejor |
|---|---|---|
| `tokens-codigo-ui-primitivo` | Un solo módulo gráfico (barra/cuadro/disco) como logo, preloader, chip y hover | [GG §16](./guillaumegouessan.md#16-patrones-reutilizables-para-skills) · §3.3, §14 snippet A |
| `gradiente-aleatorio-por-carga` | 3 pares de gradiente asignados al azar antes del bundle | [GG §6.2](./guillaumegouessan.md#6-color-superficies-y-texturas) · §14 A |
| `preloader-barra-progreso` | Barra que se encoge con progreso real y se retira sin fade | [GG §3.1/§14 B](./guillaumegouessan.md#14-cómo-replicarlo-receta-paso-a-paso); TT variante de 200×1 px en [TT §3.1](./taotajima.md#3-recorrido-de-la-home-sección-por-sección) |
| `reveal-entrada-x400-stagger` | `x:400, opacity:0 → 0/1`, 1 s `expo.out`, stagger .1 | [GG §8.3](./guillaumegouessan.md#8-sistema-de-movimiento) · §14 B |
| `smooth-scroll-custom` | FakeScroll con lerp 0.1 (GG) / impulsos con decaimiento (TT) | [GG §8.2](./guillaumegouessan.md#8-sistema-de-movimiento), [TT §8.2](./taotajima.md#8-sistema-de-movimiento) |
| `escena-3d-scroll-driven` | Timeline pausada ligada al scroll: velo + dolly + tilt | [GG §8.2 + §14 C](./guillaumegouessan.md#14-cómo-replicarlo-receta-paso-a-paso) |
| `velo-disuelve-hacia-3d` | Hero plano que se desvanece en 223 px sobre canvas ya renderizado | [GG §3.3/§8.2](./guillaumegouessan.md#3-recorrido-de-la-home-sección-por-sección) |
| `hero-3d-interactivo` | Órbita ±0.5 rad por mouse (lerp 0.1) y giroscopio en móvil | [GG §8.5 + §14 G](./guillaumegouessan.md#8-sistema-de-movimiento) |
| `lightmap-horneado-blender` | Luz horneada + `MeshLambert` + `lightMap` + dithering + 2 PointLights | [GG §7.3 + §14 F](./guillaumegouessan.md#7-imagen-iconografía-3d-y-medios) |
| `lista-indice-proyectos` | Lista tipográfica (GG) / 3 columnas con offsets `[50,0,100]` (TT) | [GG §3.4](./guillaumegouessan.md#3-recorrido-de-la-home-sección-por-sección), [TT §3.7 + §14.6](./taotajima.md#3-recorrido-de-la-home-sección-por-sección) |
| `hover-push-roll-lista` | Desplazar contenido 50 % + barra de gradiente en el hueco | [GG §8.4 + §14 D](./guillaumegouessan.md#8-sistema-de-movimiento) |
| `hover-imagen-flotante-lista` | Preview en el monitor 3D (GG) / miniatura que flota y escala 1.25 (TT) | [GG §7.4/§14 E](./guillaumegouessan.md#7-imagen-iconografía-3d-y-medios), [TT §8.4](./taotajima.md#8-sistema-de-movimiento) |
| `puente-dom-3d-event-bus` | Bus de eventos tipo mitt entre HTML y escena | [GG §2.6](./guillaumegouessan.md#2-arquitectura-de-información-y-navegación) |
| `hitbox-raycast-dom-3d` | Cajas invisibles + Raycaster con DOM fijo encima | [GG §8.7 + §14 F](./guillaumegouessan.md#8-sistema-de-movimiento) |
| `rail-vertical-rotado` | Nav y social fijos, rotados −90° a 30 px de borde | [GG §3.2](./guillaumegouessan.md#3-recorrido-de-la-home-sección-por-sección) |
| `tema-ola-radial-shader` | Cambio de tema por ola esférica con `onBeforeCompile` | [GG §8.7 + §14 H](./guillaumegouessan.md#14-cómo-replicarlo-receta-paso-a-paso) |
| `easter-egg-secuencia-teclas` / `minijuego-canvas-textura` | O-U-T → vuelo de cámara con MotionPath; runner en la pantalla 3D | [GG §3.8/§14 I](./guillaumegouessan.md#3-recorrido-de-la-home-sección-por-sección) |
| `tipografia-ficha-sobria` | Montserrat 400/600 con jerarquía por peso/color/opacidad | [GG §5](./guillaumegouessan.md#5-tipografía) |
| `scroll-nativo-en-movil` | Desactivar FakeScroll <768 px/<600 px/reduced-motion | [GG §14 C + §13.2](./guillaumegouessan.md#14-cómo-replicarlo-receta-paso-a-paso) |
| `scroll-virtual-webgl` | Carrusel con física R,k,O,E e imán SineOut | [TT §8.2 + §14.3](./taotajima.md#8-sistema-de-movimiento) |
| `transicion-pagina-webgl` / `shader-displacement-imagen` | Shader diagonal + estiramiento + onda + espejo + `rgb*.7` | [TT §8.7 + §14.4](./taotajima.md#14-cómo-replicarlo-receta-paso-a-paso) |
| `galeria-webgl-infinita` / `video-hero-autoplay` | Bucle de 20 slides con 2 videos activos; XHR→blob | [TT §2/§7](./taotajima.md#2-arquitectura-de-información-y-navegación) |
| `preloader-logo-reveal` | Línea → banda negra → video vía máscara en el shader | [TT §8.1 + §14.2](./taotajima.md#8-sistema-de-movimiento) |
| `texto-canvas-webgl-dispersion` | Texto rasterizado en canvas + malla de 5 px + vertex shader | [TT §8.3 + §14.5](./taotajima.md#14-cómo-replicarlo-receta-paso-a-paso) |
| `tipografia-display-gigante` / `tracking-monumental-termination` | Tracking 1.35em con la última letra a 0 | [TT §5](./taotajima.md#5-tipografía) |
| `hover-subrayado-animado` / `ui-keyframes-ishover` / `loop-ocioso-ui` | `.underline` 1 px `scaleX`; keyframes que corren completos; "respiración" de 6 s | [TT §8.4](./taotajima.md#8-sistema-de-movimiento) |
| `hover-distorsion-webgl` / `zoom-lista-esquinas-desfasadas` | Ripple en vertex shader; zoom lista↔slide con 4 esquinas | [TT §8.4/§8.6](./taotajima.md#8-sistema-de-movimiento) |
| `blob-negro-webgl-cta` | CTA que crece como blob negro antes del iframe | [TT §3.6/§8.7](./taotajima.md#3-recorrido-de-la-home-sección-por-sección) |
| `barra-oblicua-separador` | Separador 1×27 px a 22° + flecha-pluma | [TT §1/§7](./taotajima.md#1-concepto-dirección-de-arte-y-voz) |
| `header-estado-claro-oscuro` / `cambio-color-fondo-scroll` | UI blanca sobre video, negra sobre lista, con delay de .5 s | [TT §6](./taotajima.md#6-color-superficies-y-texturas) |
| `menu-overlay-fullscreen` / `case-study-plantilla` | Menú = vista índice a pantalla completa; ficha = slide con deep-link | [TT §3.7/§3.3](./taotajima.md#3-recorrido-de-la-home-sección-por-sección) |

**Tokens listos para usar:** GG [§15](./guillaumegouessan.md#15-design-tokens) (módulo 14 px, paleta, easings, duraciones) y TT [§15](./taotajima.md#15-design-tokens) (escala tipográfica, física de scroll, easings CSS, z-index).

---

*Fuentes: [guillaumegouessan.md](./guillaumegouessan.md) · [taotajima.md](./taotajima.md). Para skills de esta categoría, empieza por §3 (estructura), §5 (movimiento) y §9 (checklist), y baja a los análisis para los snippets originales de la sección 14.*
