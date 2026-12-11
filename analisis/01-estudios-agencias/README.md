# Estudios y agencias que venden servicios creativos — ADN de categoría

> Síntesis de 6 análisis "del esqueleto a la piel": [Locomotive](./locomotive.md) · [Unseen](./unseen.md) · [Utsubo](./utsubo.md) · [Shader](./shader.md) · [Junni](./junni.md) · [Homunculus](./homunculus.md).
> Base directa para una skill de diseño y construcción de sitios de estudio/agencia nivel Awwwards. Cada dato lleva el sitio de origen entre paréntesis o en la columna correspondiente; lo que no está en los análisis no se afirma.
>
> Los seis análisis están completos (secciones 0–17). Los patrones de la sección 11 usan los IDs oficiales de la sección 16 de cada análisis.
> Convención de confianza heredada: **[C]** confirmado, **[P]** probable, **[NV]** no verificado.

---

## 0. ADN en 12 líneas (lo que hay que recordar)

1. El sitio **es** el portafolio: se demuestra la capacidad técnica *siendo* la pieza (los 6 sitios). El 80–98 % de la pantalla es imagen/escena y el texto de UI es mínimo.
2. Un solo CTA de conversión: contacto o agendar llamada (Locomotive "Let's talk" → L.I.S.A.; Shader "Book a call" a cal.com; Utsubo "Book a Call" + mail; Unseen "New Business"; Junni panel CONTACT; Homunculus "/ Contact").
3. Restricción cromática radical: 2–3 colores de UI y el color real lo ponen el 3D, el video o los casos (Junni carbón + lima; Locomotive blanco/negro + un color de tema por página; Utsubo `#000203` + ámbar `#F9B639`; Homunculus `#111` + blanco).
4. Tipografía con voz: display gigante o contraste de pesos/estilos (Locomotive serif condensado 110 px; Unseen sans + serif itálica; Utsubo peso 100 a 96 px; Junni display propia en contorno a 18vw; Shader serif a 100–220 px; Homunculus títulos como imagen).
5. Una intro con ritual propio (typewriter + glitch, cubo + cortina, puerta "Begin experience", BIOS azul, tablero split-flap, "Enter / with Sound"), nunca una barra genérica pasiva.
6. Smooth scroll casi universal (Lenis en 4 de 6; ASScroll en Unseen; scroll propio en Homunculus) **ligado a un único reloj** (ticker de GSAP o rAF propio) que también mueve el WebGL.
7. El texto interactivo "se transforma": shuffle de letras (Locomotive), roll por letra a serif itálica (Unseen) o a ámbar (Utsubo), flip 3D (Junni), subrayado `scaleX` (Homunculus, Junni).
8. El 3D se usa como protagonista (Utsubo guepardo, Homunculus cabeza, Shader PET) o como acento (Locomotive anillo/escaneos, Junni video curvado), pero siempre con **post-proceso unificador**: grano, aberración cromática, viñeta.
9. El copy tiene personalidad y humor seco (Locomotive "Freshness guaranteed.", Shader parodia corporativa de 1984, Junni "ASOBIGOKORO × TECHNOLOGY").
10. El sonido es opt-in con gesto explícito cuando existe (Unseen, Utsubo, Homunculus) y ausente en los otros tres.
11. La accesibilidad es el punto débil común: `prefers-reduced-motion` **no se respeta en ninguno de los 6** (Junni confirmado con `reducedMotion: []`; Shader solo lo consulta dentro de Motion), zoom bloqueado en 3 (Unseen, Shader, Junni), `<h1>` ausente en 3 (Junni home, Unseen colapsado, Homunculus) y contenido en canvas o en imagen de fondo sin equivalente DOM (Unseen, Utsubo, Homunculus, Shader, el mensaje del KV de Junni).
12. Lo que **sí** conviene copiar de forma explícita: la capa DOM espejo invisible de Shader, el modo rápido por `sessionStorage` de Locomotive, los hovers bajo `(hover:hover)/(pointer:fine)` de Locomotive, Utsubo y Junni, el canvas persistente fuera del contenedor de rutas (Junni, Utsubo, Shader), las variantes `_min.mp4` para móvil de Junni y el HTML ya renderizado por Astro/SSR (Junni, Locomotive, Utsubo).

---

## 1. Qué es este tipo de sitio y qué tiene que lograr

**Definición.** Sitio corporativo-portafolio de un estudio o agencia creativa que vende sitios WebGL/3D, branding, motion y experiencias digitales. La propia web es la prueba de oficio y el "caso de estudio cero". CTA principal = contacto o llamada.

**A quién va dirigido** (según los análisis):
| Público | Qué busca | Dónde se atiende |
|---|---|---|
| Marcas, agencias y directores de marketing que contratan | Prueba de capacidad técnica, casos, tono de partner, forma de contactar | Todos; explícito en [Locomotive](./locomotive.md#1-concepto-dirección-de-arte-y-voz) (empresas medianas/grandes), [Utsubo](./utsubo.md#0-ficha-rápida) (marcas, museos, hoteles, eventos), [Shader](./shader.md#0-ficha-rápida) (marcas, agencias, diseñadores), [Junni](./junni.md#0-ficha-rápida) (entretenimiento/IP japonés) |
| Talento (diseño, dev, planners) | Cultura y vacantes | Careers en Locomotive (tema negro, rail "Positions(5)"); RECRUIT en Junni (≈29 % del scroll de la home, 3 087 px); no hay sección de talento visible en Unseen, Utsubo (hay `jobs@` en Contact), Shader ni Homunculus |
| Jurado/industria | Premios, librerías propias | Locomotive: "Seven Years Running 2018–2024" y "Awards & Recognitions (287)"; Utsubo: FWA 012 / Awwwards 009; Junni: 7 logos de premios; Unseen: meta "Design Studio of the Year – Awwwards" |
| Buscadores y asistentes IA | Indexar y citar | Locomotive `llms.txt` + dossiers + `/en.md`; Utsubo `llms.txt`, 232 artículos SEO y landings locales; Shader JSON-LD `Service`/`ItemList` |

**Objetivos de negocio/comunicación (en orden de prioridad):**
1. **Generar leads premium**: todo converge en un CTA único (ver §0.2). Los sitios no tienen formularios largos: usan mail copiable, chat guiado o cal.com.
2. **Demostrar capacidad en ≤10 s**: el primer encuadre ya es la prueba (video del hero de Locomotive, guepardo de Utsubo, PET con video de Shader, cabeza de Homunculus, muro de losetas de Junni, sala 3D de Unseen).
3. **Diferenciarse sin parecerse a otro estudio**: cada sitio toma un concepto-metáfora (galería surreal, BIOS 1984, caja de juguetes mecánicos, homúnculo, cine nocturno, estilo suizo con glifos).
4. **Prestigio verificable**: premios, clientes, casos con ficha (CLIENT/SCOPE/DATE).
5. **Reclutar** (Locomotive, Junni) y **construir comunidad** (store, viajes y Dynasty en Locomotive; 2025 Wrapped y World en Unseen).

**Criterio de éxito de la categoría:** quien llega sabe en 10 s qué hace el estudio, siente que es bueno técnicamente y encuentra el contacto sin buscar.

---

## 2. Tabla comparativa de los 6 sitios

| Sitio | Concepto | Firma visual | Stack | Tipografías | Paleta | Firma de motion | Complejidad |
|---|---|---|---|---|---|---|---|
| **[Locomotive](./locomotive.md#0-ficha-rápida)** (Montréal) | Agencia "Digital-first Design™"; estilo suizo con glifos-pictograma dentro de las frases | Retícula de 12 col., filetes de 2 px, cero sombras, serif condensado light gigante | Twig + PJAX (@barba/core 2.9.7), Locomotive Scroll v5 sobre Lenis 1.1.9, GSAP 3.14.2 (+SplitText, ScrambleText), three.js r165, Vue 3 solo en Contact/Careers; un `app.js` de 2.55 MB | HelveticaNowDisplay Regular (26 px) + PP Locomotive New Light (110/70 px) | `#FFFFFF` `#000000` `#DA382E` `#312DFB` (un color de tema por página) | Shuffle de letras 4×62.5 ms; preloader que escribe/glitchea/borra; imagen pixelada→nítida; hero tipo telón; anillo 3D ligado a scroll | 4/5 (2–3/5 sin 3D) |
| **[Unseen](./unseen.md#0-ficha-rápida)** (Bristol) | Estudio como galería/arquitectura surreal recorrida por una cámara | Sala rosa con agua, esfera nacarada, grano + aberración, titular sans + serif itálica | WordPress + Highway 2.2.0, GSAP 3.6.0, ASScroll, three.js r143 + troika, CSS3DRenderer, Howler; canvas persistente | Neue Montreal 400 + Saol Display Light/Light Italic; `html{font-size:clamp(14px,1vw,38px)}` | `#212121` `#efded9` `#f1edeb` `#ffffff` `#050505`; escena `#dbaacc` `#e2e5f6` | Zoom-through entre salas 3 s `power4.inOut`; cursor óvalo con squeeze; letras que ruedan a Saol itálica | 5/5 (UI DOM 3/5) |
| **[Utsubo](./utsubo.md#0-ficha-rápida)** (Osaka) | "Technology-first creative studio": narrativa 3D de pantalla única (guepardo en 5 escenas) | Marco de UI casi invisible crema sobre 3D fotorreal azul noche; ámbar al hover | Astro + three.js r186 (TSL/WebGPU, fallback WebGL2) en Web Worker/OffscreenCanvas, Lenis virtual, GSAP 3.12.5, Taxi.js, Howler 2.2.4 | PP Mori 100/400/500/700 (12/16/40/96 px) | `#000203` `#FAF5F0` `#FCFCFC` `#F9B639` `#04171F` `#111111` | Letter roll 0.5 s +15 ms/letra; HOLD TO INTERACT (150 ms); autoscroll magnet 7 s; música por escena | 5/5 |
| **[Shader](./shader.md#0-ficha-rápida)** (Norrköping) | Parodia afectuosa de una empresa tecnológica de 1984 | CRT azul BIOS, papel crema, serif con bloom, un solo postproceso (barril, aberración, grano, sepia) | Next.js 16.2.1 + R3F + three.js r186 (WebGPURenderer/forceWebGL) + TSL + @pmndrs/uikit, Lenis 1.3.3, Motion 12 (springs), Zustand, hls.js + Mux, Prismic; sin GSAP ni audio | STIX Two Text (atlas MSDF 400/500/700) | `#FCF9F3` `#000000` `#EDE6D3` `#4D4435` `#48439B` `#403A2F` | Boot BIOS con progreso real + dolly-out con spring 8/30; transiciones de sección `fade/direct/overlay/below`; page-curl | 5/5 (3/5 versión "de espíritu") |
| **[Junni](./junni.md#0-ficha-rápida)** (Tokio) | "ASOBIGOKORO × TECHNOLOGY": caja de juguetes mecánicos hecha de losetas y persianas | Carbón + lima ácida con grano, muro split-flap 6×6, títulos a 18vw en contorno con eco | Astro + Swup 4.7.0 + Lenis 1.1.8 + GSAP 3.12.5/ScrollTrigger + three.js r162 + lottie-web + Matter.js (404) + microCMS | `junni` (propia) + Ryo Gothic PlusN + Montserrat + Barlow Condensed (+ Lato, Oswald) | `#1C1D21` `#111111` `#D3FF02` `#DCFF46` `#F7F7F7` `#B8DE16` | Gate de primer scroll: 36 losetas `elastic.out(0.8,0.4)` 1.3 s; persianas `scaleY`; rodillo 3D CSS + video curvado WebGL; transición por cuadrícula 14×8 | 4/5 |
| **[Homunculus](./homunculus.md#0-ficha-rápida)** (Tokio) | El sitio es un personaje: cabeza humana 3D que habla el manifiesto | Rostro envejecido B/N sobre `#111`, grano, glitch, UI de 15 px, títulos como imagen | JS vanilla ES-module, three.js r168 (≈7 RT + 39 shaders), GSAP 3.15.0 core, Howler 2.2.3 + AnalyserNode | Google Sans, Zen Old Mincho 600, Noto Sans JP; títulos = `.webp` | `#111111` `#ffffff` `#e0e0e0` `#cccccc` `#999999` | Lerp "pesado" compensado por framerate; dolly de entrada 3–4.5 s; transición de lente polar 2 s; voz audio-reactiva | 5/5 (3/5 versión inspirada) |

**Lectura rápida de la tabla:** tres arquetipos aparecen:
- **A. Editorial DOM + acentos 3D**: Locomotive, Junni (scroll nativo/Lenis, home larga por secciones, three.js solo en piezas puntuales).
- **B. Canvas-first con scroll virtual y capítulos**: Utsubo, Shader (home = película de pantalla única; DOM mínimo o inexistente).
- **C. Salas/escenas navegadas con un personaje o cámara**: Unseen, Homunculus (sin scroll de documento; estados de una misma escena).

---

## 3. Arquitectura de información y estructura de home

### 3.1 Mapa de sitio típico
- **Home** (la pieza de impacto), **Work/Projects** (índice con filtros), **Case study** (plantilla `/work/<slug>`), **About/Agency**, **Contact** (a veces no es ruta: panel/overlay/escena), a menudo **Careers/Recruit**, **Blog** como motor SEO (Locomotive 77 artículos + 10 dossiers; Utsubo 232 artículos), legales y espejo de idioma (`/fr`, `/ja`).
- **Medidas de referencia:** Locomotive 256 URLs (34 case studies, 47 proyectos en el índice); Unseen 26 casos y 4 páginas; Utsubo 266 URLs; Shader 14 URLs (12 proyectos); Junni 12 casos por página de `/works` con paginación `/works/page/N` (12 slugs vistos); Homunculus 1 sola URL (10 trabajos dentro de un detalle).
- **Contacto sin ruta**: Junni (panel React lateral de ≈500 px con chat guiado; `GET /contact` → 404 [C]), Homunculus (overlay), Unseen (sala 3D que comparte vista con la home), Locomotive (`/en/contact` = L.I.S.A.). La ruta propia es opcional; el CTA no.

### 3.2 Navegación
| Patrón | Sitios | Especificación |
|---|---|---|
| Header fijo con logo + 3–4 links + CTA | Locomotive (60 px, `mix-blend-mode:difference` sobre hero; "Work, Agency, Careers, Store" + "Let's talk"), Unseen (82 px, Index·Projects·Contact + botón circular), Shader (≈100 px con hairline, `uiMode` claro/oscuro) | Link activo marcado de forma no estándar: tachado (Junni), cursiva Saol (Unseen), sin subrayado (Shader), subrayado (Locomotive) |
| Solo botón MENU + panel/overlay | Junni (`top:38px; right:40px`, aro de 40 px con 3 puntos que pasan a X; tarjeta `#111` de 340 px con 6 ítems y 2 columnas de redes), Utsubo (píldora + overlay con About/Contact a 96 px) | El menú congela el scroll (Lenis `stop`/`data-lenis-prevent`); el botón cambia de tema `white/black` según la sección vía ScrollTrigger (Junni) |
| Sin navbar; UI-escena | Homunculus (etiquetas de voz + `Inside` + `/ Contact`) | Navegación = estados del canvas |
| Menú móvil | Locomotive pantalla completa `#312DFB` sin animación; Unseen `#f1edeb` pantalla completa; Utsubo overlay negro | Ver §6 |

### 3.3 Estructura de home recomendada (para una agencia con casos reales)
Se deriva de lo que repiten Locomotive y Junni (home larga) y de la secuencia narrativa de Utsubo y Shader (home-película). Una sección = una intención.

| # | Sección | Contenido | Para qué | Referencias |
|---|---|---|---|---|
| 0 | Intro/gate (opcional, 1–5 s) | Ritual de marca + carga real; gesto de usuario si hay audio | Ocultar la carga y fijar tono; desbloquear audio | Locomotive (≈3.8 s tras `load`, modo rápido ≈1 s), Unseen (Enter), Utsubo (BEGIN EXPERIENCE), Homunculus (Enter/with Sound), Shader (BIOS), Junni (scroll gate) |
| 1 | Hero | Promesa en ≤6 palabras + prueba visual (video, 3D o escena) + header con CTA | Impacto + posicionamiento en una frase | Locomotive: "Digital-first Design Agency" 70 px sobre video; Utsubo h1 40 px sobre 3D; Shader H1 ≈100 px |
| 2 | Prueba de liderazgo (opcional) | Premios/años con objeto memorable (anillo 3D) | Credibilidad inmediata | Locomotive "Seven Years Running 2018–2024" |
| 3 | Trabajo destacado | 3–6 casos con vista gigante (lista 110 px, rodillo, carrusel) + "ver todo" | Demostrar oficio; empuja a `/work` | Locomotive Featured (5 + All Work), Junni rodillo (5 + and more…), Shader carrusel film-strip (12) |
| 4 | Quiénes somos / manifiesto | 1 párrafo a escala display + equipo humano (3D o foto) + rutas a Agency/Careers | Humanizar; marca antes que herramientas | Locomotive manifiesto 70 px + 28 escaneos; Junni About lima; Shader foto de equipo con humor |
| 5 | Servicios | Lista numerada de 4–6 con 1 línea cada una; CTA "Our service" | Aclarar qué se vende | Junni (01–06, filas de 127 px, hover con `clip-path` desde la línea media en 0.24 s, [§9.9](./junni.md#9-componentes-inventario-y-especificaciones)), Shader (texto + clientes), Utsubo en /about |
| 6 | Credenciales | Logos de clientes (rejilla 3×4) y premios (7 logos) | Prueba social | Shader (12 logos en una textura), Junni Awards, Locomotive Awards (287) |
| 7 | Talento (si se recluta) | Texto corto + collage + video "cultura" + CTA vacantes | Captar equipo | Junni RECRUIT (sección más larga), Locomotive Careers |
| 8 | Extras humanizantes (opcional) | Artículos, cultura, tienda | Comunidad y SEO | Locomotive "Extras (13)" |
| 9 | CTA de cierre + footer | Contacto como póster (mail/teléfono gigantes copiables), nav completa, redes, legales | Convertir | Locomotive footer-póster 70 px; Junni footer lima revelado por debajo; Shader cupón + "Good buy." a 220 px; Homunculus "CONTACT US" |

### 3.4 Variantes vistas
- **Home larga de secciones con pins** (A): Locomotive (documento 6 598 px) y Junni (10 548 px, ≈11.7 pantallas, 4 pin-spacers).
- **Película de capítulos con scroll virtual** (B): Utsubo (`#app` de 1250vh; 5 capítulos con 1 mensaje cada uno; tabla `screenHeight` 1.5/3.5/2/3.5/2) y Shader (`pagesConfig` 22.16 viewports: hero, projects, office, about-us, golden-tie-reveal, golden-tie, contact).
- **Salas navegadas por cámara** (C): Unseen (cámara sobre `CatmullRomCurve3`, `cameraPathProgress` 1→0 en 3 s) y Homunculus (estados `top` → `head` → `detail`).
- **Gate-como-hero**: Junni usa el hero como puerta (no hay preloader clásico; el scroll queda bloqueado hasta el primer gesto) y Homunculus usa la puerta como ritual de audio.

### 3.5 Plantilla de case study (repetida en 5 de 6)
Locomotive: hero (min 100vh) con título 110 px + metadatos + imagen, "pitch" sticky, bloques full-bleed/pares/marcos de 8 px, galería Swiper "01 / 03", "Visit ↷", Credits, **Next Project con autoavance** ([Locomotive §11.2](./locomotive.md#11-páginas-interiores)). Unseen: hero en dos tipografías con modelo 3D, PROJECT OVERVIEW + SERVICES/DATE/CLIENT/LOCATION, footer WebGL "siguiente proyecto" ([Unseen §11.4](./unseen.md#11-páginas-interiores)). Shader: columna de texto + panel de video inclinado + scroll horizontal + "Next Project → Continue" + JSON-LD `CreativeWork`/`Article`/`BreadcrumbList` ([Shader §11.2](./shader.md#11-páginas-interiores)). Junni: barra superior de 118 px con BACK TO INDEX, KV a sangre de 1425×802 pintado por WebGL con el video del caso (llega curvado del rodillo y se aplana, cierre con 5 persianas de 108 px), título 76.9 px, ficha `dl` CLIENT/SCOPE/RELEASE/WEBSITE | CREDIT, cuerpo centrado de 900 px (Ryo Gothic 17.2 px, lh 2), VISIT SITE (flipBtn 484×84), PREV/NEXT 50/50 con planos WebGL y banda BACK TO INDEX ([Junni §11.1](./junni.md#11-páginas-interiores)).

**Páginas interiores no-caso (Junni, referencia de agencia completa):** `/about` con pageHead + MISSION/VISION/VALUE/OUTLINE/CHARACTER alternando oscuro/claro con persianas; `/service` con BUSINESS FIELD (4 áreas) + PERFORMANCE (6 servicios) + FAQ de 6 preguntas + CTA; `/recruit` con POSITIONS, JOIN US, OFFICE TOUR 360° e INTERVIEW; `/works` con toggle lista ↔ rodillo; 404 con física Matter.js ([Junni §11](./junni.md#11-páginas-interiores)).

---

## 4. Sistema visual común y variaciones

### 4.1 Layout y grid
| Estrategia | Sitios | Valores reales |
|---|---|---|
| **Retícula editorial visible** | Locomotive | 12/8/4 col.; margen 40/20/20 px; gutter 20/20/10; filete 2/1/1 px; sin max-width; **eje en la columna 7 (x=730 a 1440)**: etiquetas a la izquierda, contenido desde la mitad; espaciado fluido `clamp()` (micro 8–14, big 80–150, huge 100–200); root 15→17→19→21 px a 1600/2000/2400 |
| **Canvas de diseño proporcional** | Junni | Diseño a 1600 px: `min(Xpx, X/16 vw)`; padding/margen en % del ancho (34.375 % = 490 px de reserva bajo títulos de sección); corte principal 950 px (recarga al cruzarlo); sin retícula de columnas, columna central simétrica; contenedores `--w-case:min(1300px,90%)`, `--w-body:min(900px,90%)`; radios 9 px (losetas), 10 px (fotos), 6 px (CTA), 20 px (menú, píldoras), 100 px (esquina del footer) |
| **Todo en `rem` con root fluido** | Unseen | `html{font-size:clamp(14px,1vw,38px)}` → 14 px bajo 1400, 14.4 px a 1440, 19.2 px a 1920; 1 874 usos de rem; márgenes de borde 2rem (1.5rem móvil) |
| **Capas `fixed` + flex, sin grid** | Utsubo | Header top/lados 40 px, alto 50; titulares `padding 110 30 82`; el texto ocupa el cuadrante libre y deja ≥60 % de escena sin texto |
| **Layout dentro del canvas** | Shader | Sin grid de página; márgenes de contenido heterogéneos (35/75/96/60 px); cuerpo de texto en 3 columnas de 385 px con foto recortada que corta el párrafo |
| **Posición absoluta + 1 panel de lectura** | Homunculus | Márgenes de chrome 24/15 px; panel `#e0e0e0` de 680 px (90 % ≤1200), ≥70 % de pantalla negra |

**Reglas compartidas:** mucho espacio negativo; composiciones centradas o ancladas a bordes con offsets constantes; displays casi a sangre (Junni 1135–1358 px de 1425; Locomotive 1360); filas de lista con filete (Locomotive 2 px, Junni 1 px `#DADADA`); medios que sangran fuera del viewport (collage de Junni 85/177 px).

**Breakpoints reales:** Locomotive 699/700/1024/1025; Unseen 414/768/1024/1366/1921 (mobile-first, utilidades `@sm/@md`); Utsubo 360…1480 (22 puntos, hovers en `(pointer:fine)`); Junni 769/950/577; Homunculus 600/800/1024/1200 + detección de dispositivo por UA (PC/TB/SP) que recarga al cambiar; Shader decide por JS (`innerWidth<700`) y no tiene CSS propio.

### 4.2 Tipografía (escalas reales)
| Rol | Locomotive | Unseen | Utsubo | Shader (medido en captura, ±8 %) | Junni | Homunculus |
|---|---|---|---|---|---|---|
| Display gigante | **110 px** (7.6389vw, piso 40 px móvil), lh 1, tracking normal | Menú Saol **90 px**; "Say hello" **86.4 px** lh 0.9 ls −1.44 px | Menú/mails **96 px peso 100**, lh 150 % | "Hello" ≈200 px, "Good buy." ≈220 px | **259.2 px** títulos de sección (`min(288px,18vw)`, lh 0.75, contorno 1 px); 147.6 px título de página | Títulos en imagen (≈125 px cap-height) |
| H1/H2 | H1 **70 px** (50 ≤1024; 36 ≤699), lh 1.1 | H1 57.6 px (−.02em) | h1/h2/h3 **40 px** lh 120–150 % (7–8vw ≤767) | H1 ≈100 px lh 118 px; H2 84–98 px | Nombres de proyecto 135/117/108 px Montserrat 700 | Correo 70 px (40 ≤1200, 30 ≤600) |
| Cuerpo/UI | **26 px**/31.2 (24 ≤1024; 18 ≤699); base 15 px | 17.28 px nav; 15.12 px botones | Bajada 16 px lh 160 %; UI 12 px | Cuerpo ≈18 px lh 27 | Lead JP **26.47 px**, lh **2.14**, tracking **0.1em**; Recruit 19.8 px lh 2.27 | 15–16 px UI; JP 22 px lh 1.6, ls −.06em |
| Microcopy | 15 px | 10–11.5 px mayúsculas | 12 px mayúsculas 600–700 | 20 px nav | 10–15 px | 11–15 px |
| Estilo | Serif condensado light + neo-grotesca; **un peso por familia** | **Sans + serif itálica de énfasis** | **Contraste extremo de pesos 100↔700** | Serif de lectura con bloom | Display geométrica redonda propia + gótica JP; **contorno `-webkit-text-stroke`** | Mincho + sans; títulos como imagen |

**Familias y alternativas libres (las propuestas por cada análisis):** Helvetica Now Display → Inter Tight/Geist/Instrument Sans; PP Locomotive New → Instrument Serif/Noto Serif Display; Neue Montreal → Inter Tight/Instrument Sans/Hanken Grotesk; Saol Display Italic → Instrument Serif Italic/Cormorant Garamond/Fraunces; PP Mori → Hanken Grotesk/Manrope (+ Noto Sans JP); STIX Two Text ya es libre (Google Fonts); `junni` → Fredoka/M PLUS Rounded 1c/Nunito; Ryo Gothic → Zen Kaku Gothic New/Noto Sans JP; Zen Old Mincho → Shippori Mincho/Noto Serif JP.

**Técnicas tipográficas que se repiten:**
- Texto partido en letras para animar (`SplitText chars`): Locomotive, Unseen (con `margin:0 -.2rem; padding:0 .2rem` para no cortar cursivas), Utsubo (`span.ha-itm`), Junni (`[data-char]`).
- `font-kerning:none` en textos que se barajan (Locomotive).
- Un solo peso real por familia (Locomotive, Unseen) o pesos extremos (Utsubo 100/400/500/700).
- Tipografía fluida: `vw` con piso (Locomotive `7.6389vw`/40 px), rem raíz fluido (Unseen), `min(Xpx, X/16 vw)` (Junni), o saltos fijos (Utsubo, Homunculus).
- Glifos propios o títulos-imagen: Locomotive (pictogramas en code points de emoji; la alternativa recomendada es PUA U+E000+ o SVG inline), Homunculus (títulos `.webp` con `alt`).
- Idioma: sitios japoneses usan inglés como señalética en mayúsculas y JP para lectura con interlineado de 2+ (Junni).

### 4.3 Color (paletas reales)
| Sitio | Base/superficies | Texto | Acento | Estados/otros |
|---|---|---|---|---|
| Locomotive | `#FFFFFF` (≈55–60 %), `#000000` (≈35–40 %) | `#000`/`#FFF` | Temas por página: `#DA382E` (Agency), `#312DFB` (menú móvil/secondary), dark `#000` | error `#DC143C`; placeholder `rgba(0,0,0,.3)` (2.1:1, falla) |
| Unseen | `#efded9` rosa polvo, `#f1edeb` menú, `#050505` /world | `#212121` | Corazón `#ff4e1b`, párpados `#f8d8d8`; escena `#dbaacc`, agua `#e2e5f6`, niebla `#e0cfcf` | Activo de menú `#d6d6d6` (1.25:1, falla) |
| Utsubo | `#000203`, internas `#111111` | `#FAF5F0`, titulares `#FCFCFC` | `#F9B639` (solo estados) | píldora `#04171F`; escena azul `#011F39`, oro `#F4D668` |
| Shader | `#000000`, papel `#EDE6D3`, carbón `#292824`/`#202020` | `#FCF9F3`; sobre papel `#4D4435` (7.69:1) | Azul BIOS `#48439B`/`#2F2B82`; arcoíris de 8 franjas | botón `#403A2F` |
| Junni | `#1C1D21` (≈58 %), `#F7F7F7` (≈19 %), `#D3FF02` (≈12 %), `#111111` | `#F7F7F7` / `#111111` | Lima `#D3FF02` fondos, `#DCFF46` contornos/hover, `#B8DE16` contorno sobre claro | `#262626` proyectos inactivos (1.11:1, intencional) |
| Homunculus | `#111111` (≈95 %), panel `#e0e0e0` | `#ffffff` (18.9:1) | Rojo solo en 3D (≈`#e0242d` [NV]) | grises `#ccc/#ddd/#999`; bordes `rgba(255,255,255,.15–.45)` |

**Reglas que se repiten:**
- **Dos o tres colores de UI**; el color de marca se vive en el 3D/imagen (Utsubo: azul marino + ámbar complementarios; Homunculus: monocromo + rojo en 3D).
- Proporción práctica de Junni: ~60 % carbón / 20–25 % lima / 15–20 % blanco roto.
- **Cambio de fondo por contexto, no por degradado:** persianas del color saliente (Junni), tema `data-theme` por ruta con transición 0.3 s (Locomotive), color por proyecto (Unseen, ACF `bg_color`), grading por sección en el post-proceso (Shader: `uiMode` claro/oscuro).
- Grano global casi universal (Junni PNG 200×200 al 20 % `multiply`, Homunculus `.gl-sand` opacidad .1 `multiply` con salto aleatorio cada 2 frames, Unseen ≈7 % en shader, Shader gaussiano, Locomotive en el canvas del anillo).
- Selección invertida (`::selection`: Locomotive invierte fondo/texto; Unseen blanco/`#212121`; Utsubo ámbar/`#111`; Homunculus `rgba(255,255,255,.5)`).
- El texto sobre 3D recibe `text-shadow` suave (Utsubo `rgba(12,12,12,.4–.6) 0 0 4px`) o `drop-shadow` (Homunculus `2px 2px 18px rgba(0,0,0,.9)`).

### 4.4 Imagen, 3D y medios
| Recurso | Sitios | Notas |
|---|---|---|
| Video de marca en hero | Locomotive (MP4 1080p de 8.23 MB sin `autoplay`; JS reproduce a +200 ms al entrar; póster PNG 553 895 B) | `muted loop playsinline`; fondo `fixed` recortado por `clip-path` |
| 3D PBR protagonista | Utsubo (`cheetah_minimal.glb` 4.78 MB; KTX2 ≈28.6 MB; ≈54 MB en total), Homunculus (`face.glb` 503 KB sin Draco) | Draco/KTX2/Meshopt; iluminación horneada |
| 3D de acento | Locomotive (anillo `ring.compressed.glb` 711 000 B + 28 escaneos ≈0.65 MB c/u), Shader (`computer/phones/shredder/tie/deskbox.glb`) | Un solo canvas; DPR ≤1.5–2 |
| Video como textura WebGL | Junni (5 MP4 ≈11 MB en planos `PlaneGeometry(1,1,100,100)`), Shader (HLS Mux 720p en `VideoTexture`), Utsubo (pantalla LED 40×40 desde `showreel_128.mp4`) | Pausar fuera de viewport |
| Fotografía/collage con humor | Shader (cutouts con sombra de contacto sobre papel), Junni (fotos de oficina con radio 10 px) | Radios casi siempre 0 salvo en medios |
| Iconografía | Mínima: flechas Unicode (Locomotive), SVG de trazo 1–2 px (Unseen, Utsubo), glifos | Sin librerías de iconos |

---

## 5. Sistema de movimiento común

> Referencias de detalle por sitio: [Locomotive §8](./locomotive.md#8-sistema-de-movimiento) · [Unseen §8](./unseen.md#8-sistema-de-movimiento) · [Utsubo §8](./utsubo.md#8-sistema-de-movimiento) · [Shader §8](./shader.md#8-sistema-de-movimiento) · [Junni §8](./junni.md#8-sistema-de-movimiento) · [Homunculus §8](./homunculus.md#8-sistema-de-movimiento).

### 5.1 Preloader / intro
| Sitio | Mecánica | Valores |
|---|---|---|
| Locomotive | Negro; dos pilas de texto se escriben char a char con parpadeo de glifos aleatorios y se borran en cascada; el logo SVG (13 piezas) se desintegra | Mínimo 1.2 s; 10 ms/char; parpadeo 5×16 ms; retención 0.5 s (+1 s la última línea); logo 50 ms/pieza; fade final 0.9 s; ≈2.9 s de timeline + 0.9 s; **modo rápido ≈1 s** si `sessionStorage["locomotive.quickpreload"]` ([§8.1](./locomotive.md#81-preloader-e-intro-timeline)) |
| Unseen | Cubo CSS 3D de letras + cortina rosa que sube con el % real de carga; luego pantalla Enter con ojos que siguen al mouse | Cubo `4s cubic-bezier(.34,1.56,.64,1)` infinito; cortina `transition transform 1s ease-out` (throttle 150 ms); salida `expo.inOut` 1 s ([§3.1–3.2](./unseen.md#3-recorrido-de-la-home-sección-por-sección)) |
| Utsubo | Anillo de 184 px con video loop + contador `%` real; botón de vidrio "BEGIN EXPERIENCE" (140×140) | Anillo `scale 0→1` 2 s; salida `scale(4)` 1.2 s; en `<767 px` no hay puerta y arranca solo ([§3.0](./utsubo.md#3-recorrido-de-la-home-sección-por-sección)) |
| Shader | BIOS azul (textura `boot_screen.png`) con barra de ≈20 bloques que mide carga + warm-up de shaders; match-cut con dolly-out | `progress = 0.8·contenido + 0.2·video`; spring `damping 8 / stiffness 30` con delay 500 ms (ζ≈0.73); asienta en ≈1.2–1.6 s ([§8.1](./shader.md#81-preloader-e-intro-timeline)) |
| Junni | No hay preloader: scroll gate. 6×6 losetas; al primer `wheel` (o swipe) se voltean | `rotateX 0→−180`, **1.3 s `elastic.out(0.8,0.4)`**, stagger `.006` random; gap 3 px→0 en 0.2 s `power3.inOut`; total ≈1.4 s ([§8.1](./junni.md#81-preloader-e-intro-timeline)) |
| Homunculus | Barra 100×14 px en 5 hitos de 0.5 s + gate Enter/with Sound/without Sound; dolly de 3–4.5 s | Cámara z 2190→790 en 3 s `power2.out`; rotación −80°→0; fade 3.5 s y blur 4.5 s `power2.inOut` ([§8.1](./homunculus.md#81-preloader-e-intro-timeline)) |

**Patrón común:** carga real + gesto del usuario (audio) o gesto de scroll + entrada de cámara/typo de 1–4.5 s. Ninguno usa un spinner genérico.

### 5.2 Scroll
| Sitio | Motor | Config real |
|---|---|---|
| Locomotive | Locomotive Scroll v5 → Lenis 1.1.9 + ticker GSAP | `lerp .1`, `smoothWheel:true`, `syncTouch:false` (táctil nativo); sin ScrollTrigger; `--progress` por elemento vía CSS |
| Unseen | ASScroll (`ease .075`, `touchScrollType:"transform"`) en casos; scroll virtual WebGL en `/projects/` (`smooth += .05·(target−smooth)`); home sin scroll | Cámara por mouse lerp .075 / .02 |
| Utsubo | Lenis sobre `document.body` con scroll virtual | `lerp .1`, `wheelMultiplier .5`, `syncTouch:true`, `syncTouchLerp .02`; `#app` 1250vh; autoscroll magnet 7 s `sine.inOut` desde 0.73 |
| Shader | Lenis 1.3.3 + Lenis Snap sobre contenedor fijo | `syncTouch:true`, `syncTouchLerp .05`, `autoRaf:false` (rAF en el loop de R3F); unidad = viewports; snap por teclado 2000/3000 ms |
| Junni | Lenis 1.1.8 | `duration:7`, `easing t=>Math.min(1,1.001-Math.pow(20,-10*t))`, `syncTouch:true`, `touchInertiaMultiplier:25`; τ≈0.234 s (95 % a 0.7 s) |
| Homunculus | Scroll propio en la escena Inside | `wheel` con `preventDefault`; `_wScrollY = lerp(_, scrollTop, 0.08·_d)`; móvil inercia `0.975` |

**Reglas comunes:** un solo reloj (ticker de GSAP: Locomotive, Unseen, Utsubo; rAF con `THREE.Clock`: Junni; loop R3F: Shader); **scroll scrubbeado** en vez de disparado por tiempo (Junni, ~25 ScrollTriggers con 4 pins); pins cortos (KV +0.3·vh en Junni); nada de scroll horizontal global (solo casos de Shader y carrusel).

### 5.3 Reveals de entrada
| Técnica | Sitios y valores |
|---|---|
| Reveal por carácter scrub ("se lee") | Junni About: `#CCEA4E → #111111`, stagger .08; Recruit `#2F3032 → #F7F7F7` |
| Títulos con eco que colapsan | Junni: 7 copias (`yPercent ±20/40/60`), `scrub`, opacidad de copias → 0 |
| Texto que "se lee" por carácter con scrub | Junni `texto-lectura-por-caracter`: `[data-char]` ya en el HTML, `opacity .8 s` + `color` con `stagger .08`; About `#CCEA4E → #111111`, Recruit `#2F3032 → #F7F7F7` |
| Squash & stretch del titular de página | Junni `page-title-anime`: `translateY(70px) scale(.6,1.4)` → `0 / 1`, 1 s `cubic-bezier(.72,-.3,.38,1)` |
| Barra-resaltador que cubre y revela | Junni `theme-anime` (`#D0FE02`): `scaleX 0→1`, pausa, se retrae; 1 s `cubic-bezier(.85,0,.15,1)`; el texto aparece con `clip-path` instantáneo cuando la barra lo cubre |
| `scaleY` por carácter desde abajo | Junni: títulos internos 0.5 s, servicios y values 0.3 s, `cubic-bezier(0,0,.2,1)`, 10 ms/carácter en servicios |
| Fade/fadeUp declarativo | Unseen: `animate-from/animate-to` + ScrollTrigger `once`; `fadeUp` `autoAlpha 0, y 30`, 1.5 s `expo.out`. Junni: IntersectionObserver propio (`rootMargin:-30% 0px`, clase `is-scroll-anime`), `translateY(20px)`, 0.5 s, delays 0.06 s |
| Reveal por ruido en shader | Unseen titular 4 s `power4.out`; `webglTextReveal` 3.5 s `power2.out` |
| Letras que entran | Utsubo: `translate3d(100%,0,0) skew(-10deg)`, 1.2 s +15 ms/letra |
| Imagen pixelada → nítida | Locomotive: 6 pasos × 100 ms (8→128 columnas) con canvas + placeholder `-10w` |
| Máscara bitmap | Homunculus: `mask-size 100% 0% → 100% 100%`, 0.55 s título / 0.8 s +0.25 s cuerpo, `cubic-bezier(.65,.03,.49,.95)` |
| Springs (sin DOM) | Shader: Motion sobre motionValues (intro 8/30, proyecto 20/85, mouse 60/30) |
| Sin reveals de texto | Locomotive (sin fade-up), Shader (texto MSDF en bloque), Homunculus (solo opacidades de estado) |

### 5.4 Hovers y micro-interacciones
- **Universal:** todos los hovers bajo `(hover:hover)` o `(pointer:fine)` (Locomotive 70+ reglas, Utsubo 9, Junni ≈52); en táctil se sustituyen por posición (`data-center` en Junni) o se eliminan.
- **Texto que cambia:** shuffle de grafemas 4×62.5 ms ≈190 ms (Locomotive); roll por letra con copia ámbar `.5 s`, `+15 ms/letra`, skew ±10° (Utsubo); roll a Saol itálica con `circ.inOut`, stagger `.014` (Unseen).
- **Botón/CTA:** flip 3D `rotateX(-90deg)` en `.2 s` (Junni); relleno que sube `scale(1,0)→(1,1)` en `.2 s ease-out` (Homunculus); relleno `#212121` que sube + borde SVG que se redibuja con 3 máscaras (Unseen); píldora con relleno `scale(0) skew(25deg)→1` en `.8 s` (Utsubo).
- **Subrayado:** 2 px instantáneo sin transition (Locomotive); `scaleX` 0.25–0.3 s `ease-out` con `transform-origin` right→left (Homunculus); 0.4 s `cubic-bezier(.86,0,.07,1)` (Junni redes).
- **Imágenes en listas:** miniatura que se abre entre las palabras `width 0→1.5em`, `.45 s` in / `.2 s` out, `cubic-bezier(0.23,1,0.32,1)` (Locomotive); imagen→video con `uHover 0→1` `.2 s` (Junni lista de works); escala interna 1.1 en `.3 s power2.out` (Unseen).
- **Filas de lista:** capa oscura que entra por `clip-path` desde la línea media (`polygon(0 50%,100% 50%…)` → rectángulo completo, 0.24 s) y número que pasa de contorno a relleno lima (Junni servicios).
- **Viñeta → tachado:** cuadrado de 0.333em que se estira en ancho hasta tachar la palabra (`.3s width .1s`, salida `.3s width, .1s height .2s`); la página actual conserva el tachado (Junni menú/footer).
- **Imagen → video en cards WebGL:** `uHover 0→1` en 0.2 s y `video.currentTime = 0.1` al entrar (Junni `/works`, PREV/NEXT).
- **Estado "activo" notable:** tachado (Junni), cursiva (Unseen), tema de color (Locomotive).

### 5.5 Cursor
| Sitio | Tipo | Valores |
|---|---|---|
| Locomotive | Ninguno custom; estela de fotos solo en Careers | lerp .1, spawn cada 80 px, rotación ±8° |
| Unseen | Follower sin ocultar el nativo | Anillo 2.2rem, borde 1.5 px, lerp **.2**, squeeze `min(dist/200, .55)`; sobre links salta al centro y se ensancha al ancho del elemento (`expo.inOut .65 s`) |
| Utsubo | Solo el indicador HOLD (150×150) con seguimiento `transform .5s cubic-bezier(.19,1,.22,1)` | No oculta el nativo |
| Junni | Dos capas, nativo visible | Anillo de texto "SCROLL DOWN・"/"MORE DETAIL・" 104 px, lerp .1, `rotate 15s linear`; estela gooey de celdas de 60 px (TTL 0.2 s, filtro `feGaussianBlur 7` + `feMorphology`) |
| Homunculus | Retícula 20 px que crece a 80/160 px y se ancla al botón | `2px solid rgba(255,255,255,.45)`; lerp .10; oculto ≤1024 px |
| Shader | Solo cambia `body.style.cursor` (`pointer/grab/grabbing`) | — |

**Conclusión práctica:** el cursor custom es un *complemento* del nativo (nunca lo oculta en 5 de 6) y se desactiva en touch.

### 5.6 Transiciones de página
| Sitio | Tecnología | Efecto y tiempos |
|---|---|---|
| Locomotive | Barba 2.9.7 (PJAX) | Glitch tipográfico: `leave` 250 ms + `enter` 250 ms; tema de color 0.3 s; "Next Project" con autoavance `barba.go()` |
| Unseen | Highway 2.2.0 con tabla contextual | Zoom-through con 2 render targets 3 s `power4.inOut`; wipe diagonal al color del proyecto 2 s |
| Utsubo | Taxi.js | Cortina negra del menú 1000 ms (600 ms sin cortina); canvas y audio persistentes |
| Shader | Router de Next con canvas persistente | Fades `fade/direct/overlay/below`; page-curl de papel (tween 1.3 s en accesibilidad; spring 20/85 en proyectos) |
| Junni | Swup 4.7.0 | Overlay de 14×8 celdas: show 0.4 s `power3.inOut`, hide 0.4 s `power2`, stagger `0.03·(fila+rand 5)`; elemento compartido WebGL 1.2 s/0.8 s `power2.out` |
| Homunculus | Escenas WebGL | Lente polar con blobs rojo (6×, 2.1 s) y verde (7×, 1.5 s, delay .5) |

### 5.7 WebGL, post-proceso y shaders
- **Un solo canvas persistente** (Unseen `#gl`, Utsubo, Shader, Junni `canvas#canvas` z=1, Homunculus `#gl-world`); Locomotive crea escenas por módulo y las destruye en cada salida (`WEBGL_lose_context`).
- **Post-proceso unificador:** Unseen `screenFxPass` (aberración espectral de 5 muestras, `u_maxDistort 5→0.4` en 1.5 s, grano ≈7 %); Shader pase final (barril 0.3655, aberración vertical `0.001·r·chroma`, grano gaussiano σ 0.7, tone mapping Neutral); Homunculus `display` (RGB split `effect.r·0.016`, tilt-shift `|y−0.5|·2.5`, grano `noise·0.16`); Utsubo viñeta + AfterImage (.84) + CDL contraste 1.15; Locomotive glow + grano solo en el anillo.
- **DPR y rendimiento:** Locomotive `min(<1024?2:1.5, dpr)`; Unseen `min(dpr,2)` + FPSChecker con tiers `[15,30,45,55]`; Utsubo 1.4/1.2/1.1 y 1 en móvil; Shader `dpr:[1,1.5]`; Homunculus `min(dpr,1.75)`; Junni `min(2,dpr)`.
- **Texto en WebGL:** troika SDF (Unseen), MSDF (Utsubo, Shader con uikit). Implica capa DOM espejo (§9).
- **Video como textura** y **sincronía DOM→GL**: Junni lee `getBoundingClientRect()` de placeholders cada frame; Unseen `dom2webgl` con atributo `dom2webgl="..."`.

### 5.8 Tokens de easing y duración (consolidado)
| Familia | Valor | Sitio y uso |
|---|---|---|
| ease-out cúbico | `cubic-bezier(0.215,0.61,0.355,1)` | Locomotive: default de UI (43 usos en `main.css`) |
| ease-out quint | `cubic-bezier(0.23,1,0.32,1)` | Locomotive: miniaturas, modales |
| ease-out expo | `cubic-bezier(.16,1,.3,1)` / `(.19,1,.22,1)` | Unseen reveals 1.5 s y flechas 1 s; Utsubo follower del HTI |
| ease-in-out expo | `cubic-bezier(.87,0,.13,1)` | Unseen microinteracciones |
| main easing | `cubic-bezier(.25,1,.5,1)` | Utsubo (`--mainEasing`) |
| in-out quint | `cubic-bezier(.86,0,.07,1)` | Junni subrayados `.4 s` |
| decelerate | `cubic-bezier(0,0,.2,1)` | Junni reveals `scaleY` |
| máscara | `cubic-bezier(.65,.03,.49,.95)` | Homunculus reveal DOM |
| overshoot | `cubic-bezier(.34,1.56,.64,1)` / `elastic.out(0.8,0.4)` | Unseen cubo loader; Junni flip de losetas |
| menú | `cubic-bezier(.7,0,.4,.8)` | Junni puntos del MENU → X (.38 s) |
| barra | `cubic-bezier(.85,0,.15,1)` | Junni `theme-anime` (1 s) |
| anticipación | `cubic-bezier(.72,-.3,.38,1)` | Junni `page-title-anime` (1 s) |
| pincel | `cubic-bezier(.115,.405,.24,1)` | Junni máscara de la foto About (1 s) |
| GSAP Junni | `power3.inOut` (overlay show .4 s, gap KV .2 s) · `power2.out` (overlay hide .4 s; expansión al caso 1.2/0.8 s) · `sine.out` (regreso 1.1 s; `uType` .4 s) · `power1.out` (menú, por defecto) | Junni |
| GSAP dominante | `expo.out`/`expo.inOut` (Unseen), `power2.inOut` 58 / `power2.out` 45 (Homunculus), `power4.inOut` (Unseen, páginas) | — |
| Springs | `damping 8, stiffness 30` (intro Shader), `20/85` (proyecto), `60/30` (parallax) | Shader |
| Lerps | .1 (cursor, Lenis wheel; Junni cursor circular), .075 (cámara/ASScroll), .05 (projects), .04 (cuello), .08 (scroll GL) | Varios |
| Cola larga de Lenis | `duration:7`, `t=>Math.min(1,1.001-Math.pow(20,-10*t))` (τ≈0.234 s ≈ lerp .069/frame; 95 % a 0.7 s, 100 % ≈1.6 s) | Junni (más pesado que `lerp .1`) |

| Escala de duración | Valores observados |
|---|---|
| Micro | 0.15–0.3 s (hover color/subrayado); shuffle 0.19 s; flip CTA 0.2 s |
| UI | 0.3–0.6 s (menú, paneles, cursor 0.4 s, mask 0.55 s) |
| Entradas/salidas | 0.8–1.5 s (reveals de texto 1.2–1.5 s, preloader fade 0.9 s) |
| Escena/página | 1.3–4 s (flip KV 1.3 s, cortina 1 s, transición de escena 2–3 s, dolly de entrada 3–4.5 s, magnet 7 s) |
| Loops | 2 s onda, 4 s anillo, 6 s `hue-anim`, 12–15 s rotación |
| Staggers | 6 ms (losetas split-flap random, Junni), 10–15 ms por letra (Locomotive 10 ms/char, Utsubo 15, Unseen 14, Junni servicios 10), 20 ms (filtros, persianas Junni), 30–60 ms (celdas de transición 0.03·(fila+rand 5), awards 60 ms), 80–100 ms (caracteres scrub Junni .08, nav) |

### 5.9 Sonido
- **Con audio:** Unseen (Howler, sprite único `audio.webm` 947 KiB, 12 cues, lowpass 14 kHz→160 Hz al "sumergirse"), Utsubo (música por escena con crossfade 1.5 s, volumen máx .8, reverb por convolución mix .25 / predelay 15 ms, 26 `.opus` ≈2.2 MB), Homunculus (bgm 0.30 / bgm_rev 0.18, tic de 1 s que sincroniza el motion, voz con FFT 1024).
- **Sin audio:** Locomotive (solo L.I.S.A. en Contact con visualizador), Shader, Junni.
- **Regla:** audio siempre detrás de un gesto explícito y con mute persistente (Unseen "Enter without audio"; Utsubo `localStorage.isMuted`; Homunculus "without Sound").

---

## 6. Componentes imprescindibles y especificaciones de referencia

| Componente | Especificación de referencia (con origen) |
|---|---|
| **Header** | Locomotive: fijo 60 px, grid 12 col, 26 px, `mix-blend-mode:difference` sobre hero, capa `.c-header_bg` z 740 con `transition .3s/.2s`, **siempre visible** (la regla de ocultar es código muerto). Utsubo: top 40 px, laterales 40, alto 50, z 3, nav `CONTACT` oculto ≤767 px. Shader: ≈100 px con hairline blanca 12–14 %, inversión de color por escena |
| **Botón/CTA principal** | Locomotive `.c-button`: filete superior 2 px, `padding 10px 0`, `min-width 200px`, label 26 px, ícono Unicode al 75 %. Unseen píldora `padding calc(.8rem − 2px) 1.5rem`, radio 1.5rem, 138×34 px. Shader "Book a Call Today" 450×62, `#403A2F`, radio ≈3 px. Homunculus pill 200×50, borde 2 px `rgba(255,255,255,.4)`, radio 25 px. **Junni `flipBtn`**: sin caja en reposo (texto + chevrón), ancho `clamp(416px,…,500px)` = 484 px, alto 87 px, radio 6 px, texto 29 px tracking .1em; en hover `rotateX(-90deg) translateY(50%)` en 0.2 s asoma la pastilla rellena; 4 variantes de color por `data-flip-type`; sin flip en móvil |
| **Menú overlay** | Utsubo: ítems 96 px peso 100 con `opacity .5` y capa ámbar por máscara (`--a1/--a2` animadas por GSAP, `power2.out .3 s`, stagger .15 s). Unseen: panel derecho `max-width:41rem` (590 px) `#f1edeb`, ítems Saol 90 px. Junni: tarjeta `#111` de 340 px radio 20 px que crece desde el círculo de 40 px. Locomotive móvil: `#312DFB`, serif 49.4 px, sin animación, focus-trap, `Esc` |
| **Lista/índice de proyectos** | Locomotive Featured: filas 152 px (110 px + filete 2 px), toda la fila es un `<a>` con `h3` sr-only y título `aria-hidden`; índice `/work` 26 px (nombre col 1–6 | sector col 7–9 | ciudad col 10–12) con acordeón y filtros. Junni: rodillo (R=3× alto de ítem, pasos de 25°, activo si \|rotX\|<12.5°) |
| **Carrusel de casos** | Shader: film-strip con 12 puntos, flechas 52×52, drag umbral 10 px, tope 20 %, confirma 10 %, rueda con bloqueo 700 ms, clic por zonas UV (centro .418–.591 abre) |
| **Plantilla de caso** | §3.5; fichas CLIENT/SCOPE/DATE/WEBSITE/CREDIT; "Next project" con autoavance por scroll |
| **Cursor** | §5.5 |
| **Gate/puerta** | Utsubo `#start` 140×140 SVG con sombra interior `#0C0E16`, `{once:true}`, omitida <767 px; Homunculus Enter + "without Sound" |
| **Contacto** | Mail grande copiable (Locomotive 70 px con "Copied to clipboard!"; Utsubo 96 px peso 100 + `.copy-mail` pastilla `#04171F` + feedback 2.5 s; Homunculus 70 px con subrayado de 2 px; Unseen 28.8 px con toggle New Business/General y re-escritura carácter a carácter); chat guiado (Locomotive L.I.S.A.); cal.com (Shader, Utsubo) |
| **Footer** | Locomotive: menús en 3 grupos + póster 70 px con glifos + © 2026; Junni: `position:sticky; bottom:min(0px,100vh − 48.4375vw)` revelado por debajo con esquina 100 px, `#DCFF46`; Shader: 3 zonas con sellos y "Good buy." |
| **Premios/clientes** | Junni Awards: 7 logos blancos 218×73 en grid de 4 col., fade-up 20 px 0.5 s stagger .06 s; Shader: 12 logos en una sola textura `customers_logo_cloud.webp`; Locomotive Awards con conteos (287) |
| **Equipo** | Locomotive `.c-team-list`: filas grid 12 (nombre col 1–6, rol col 7–11, año col 12), hover con "(+)" y escaneo 3D caminando |
| **Botón de menú circular (disparador)** | Junni: `top:38px; right:40px`, label "MENU" junni 10 px tracking .2em + aro 40×40 con 3 puntos de 3 px; variantes `white/black` por sección; abierto → X (`.38s cubic-bezier(.7,0,.4,.8)`), al cerrar el aro se redibuja por cuartos (−680°, 1 s). Anti-patrón: `button` vacío sin `aria-label`/`aria-expanded` |
| **Muro de losetas (gate)** | Junni: 6×6 (3×6 móvil), 2 caras por loseta con `backface-visibility:hidden`, imagen de diseño 1536×975 rebanada por `background-position`; `rotateX 0→−180` 1.3 s `elastic.out(0.8,0.4)`, `stagger {each:.006, from:"random"}`; hover = rebote de 1 s por keyframes; reversa si `lenis.scroll<200` y sube |
| **Título de sección con eco** | Junni `h2.repeatText`: `min(288px,18vw)`, lh .75, contorno 1 px, 7 `span` apilados (±20/40/60 %) que colapsan con scrub; las copias llevan fondo del color de sección; añadir `aria-hidden` a las copias |
| **Rodillo de proyectos** | Junni: `perspective:500px`, ítem `1.25em` a `min(150px,9.375vw)`, R = 3× alto de ítem (≈507 px), 25° por ítem (21° móvil), activo si `|rotX|<12.5°`; plano WebGL 900×506 con video curvado cuyo `uProgress` lee la rotación CSS |
| **Panel de contacto tipo chat** | Junni: panel derecho ≈500 px (100vw <950), barrido lima por morph de `d` en SVG (0.5/0.1/0.1/0.7 s), avatar de mascota, indicador de escritura, burbujas y 3 opciones en píldoras (フォーム / メール / 電話); sin ruta propia |
| **Navegación de casos** | Junni: barra `#1C1D21` de 118 px con "‹ BACK TO INDEX"; PREV/NEXT 50/50 (palabra 96 px que se rellena en hover 0.3 s); banda final `#1A1B1E` de 345 px |
| **Toggle de vista** | Junni `/works`: píldora flotante ≈160×80 `#111` con perilla lima que alterna lista ↔ rodillo (`uType` .4 s `sine.out`) |
| **Cookies** | Locomotive vanilla-cookieconsent v3 re-tematizado (negro, radios 0, 384×256 px); Junni banner 460 px `#070707` en `bottom:30px; right:40px`, radio 4 px, OK con borde lima 1 px y × que gira a 135°; Unseen, Utsubo, Shader y Homunculus: sin banner visible |
| **Toggle de sonido** | Unseen/Utsubo ecualizador 5 barras / onda senoidal; Locomotive pill vertical 40×80 en L.I.S.A.; Homunculus texto "Sound" con `opacity .4` en OFF |
| **Skip link + capa a11y** | Shader: skip link fixed 1×1 y `#a11y-overlay` con nav, headings, `fieldset`, `aria-live`, `<address>`; Locomotive: glifos `aria-hidden` + equivalente `u-screen-reader-text` |

---

## 7. Stack técnico típico y alternativas por presupuesto

### 7.1 Matriz de librerías (confirmadas)
| Capa | Locomotive | Unseen | Utsubo | Shader | Junni | Homunculus |
|---|---|---|---|---|---|---|
| Base | Twig + PJAX | WordPress + SSR | Astro | Next.js 16.2.1 + React 19 | Astro (+1 isla React) | JS vanilla |
| Router | Barba 2.9.7 | Highway 2.2.0 | Taxi.js | Next | Swup 4.7.0 | ninguno |
| Scroll | Lenis 1.1.9 | ASScroll | Lenis | Lenis 1.3.3 + Snap | Lenis 1.1.8 | propio |
| Animación | GSAP 3.14.2 + SplitText/ScrambleText | GSAP 3.6.0 + ScrollTrigger + CustomEase + SplitText 3.0.5 | GSAP 3.12.5 (ScrollTo) | Motion 12 | GSAP 3.12.5 + ScrollTrigger | GSAP 3.15.0 core |
| 3D | three r165 | three r143 + troika | three r186 TSL/WebGPU en Worker | three r186 + R3F + uikit | three r162 | three r168 |
| Audio | — | Howler | Howler 2.2.4 | — | — | Howler 2.2.3 |
| CMS | Charcoal [P] | WP | no evidenciado | Prismic | microCMS | ninguno |
| Otros | Swiper, hls.js 1.5.20, vanilla-cookieconsent 3, Vue 3 (Contact/Careers), Cloudflare | Howler, CSS3DRenderer | detect-gpu, Comlink, GTM | hls.js + Mux, Zustand, Tailwind, Umami | lottie-web 5.12.2 (dinámico), Matter.js (404), isla React 18, AWS S3 + CloudFront, GA4 | destyle.css, GA4 |
| Peso de la home | 19.9 MB (15.2 MB el video del hero), JS 2.55 MB sin comprimir | no medido | ≈54 MB tras la puerta; JS en bundles | JS ≈3.07 MB | **14.3 MB** (≈12.1 MB video, ≈1.63 MB JS, ≈579 KB imágenes); DCL 1.36 s, load 5.3 s | 784 KB de JS; ≈290 MB de videos con `preload:"auto"` |

### 7.2 Niveles de ambición (derivados de los propios análisis)
1. **Editorial DOM sin 3D (≈2–3/5):** HTML/Astro/Next + Lenis + GSAP (SplitText gratuito con GSAP 3.13+ según Locomotive y Unseen) + CSS. Cubre Locomotive sin 3D ([§14](./locomotive.md#14-cómo-replicarlo-receta-paso-a-paso)) y buena parte de Junni: el tablero split-flap, las persianas, los títulos-eco, el flipBtn, el menú tarjeta y el footer revelado son **CSS 3D, CSS puro y GSAP, sin WebGL** ([Junni §8.7](./junni.md#87-webgl-3d-y-shaders): "no es WebGL aunque lo parezca"). Lo costoso es la coreografía, no el layout.
2. **Editorial + acentos 3D (≈4/5):** añadir three.js para 1–3 piezas (anillo, rodillo de video, escaneos). Reglas: un canvas, `dispose()` en cada salida, DPR acotado, post-proceso solo donde se vea. Junni es el ejemplo de este nivel: un solo `canvas#canvas` (z 1, `pointer-events:none`) con planos `PlaneGeometry(1,1,100,100)` + `VideoTexture` que siguen placeholders DOM, sin luces, sin post-proceso y sin modelos; el gate + rodillo + transiciones se estiman en 3–5 días de un creative dev ([Junni §14](./junni.md#14-cómo-replicarlo-receta-paso-a-paso)).
3. **Canvas-first (5/5):** WebGL persistente + router + scroll virtual + (opcional) WebGPU/TSL, Web Worker (Utsubo), UI dentro del canvas (Shader). Utsubo estima el marco de UI + sistema de scroll en 2–3 días sin assets propietarios; Shader dice que una réplica "de espíritu" (BIOS + papel + CRT + carrusel) es 3/5 y la fiel cuesta semanas.
4. **Versión ligera sin WebGL de UI** (Shader §14.10): texto HTML sobre papel con ruido SVG, viñeta con `box-shadow: inset`, BIOS con `<pre>` y barra de `█`, carrusel con `perspective(1200px) rotateY()`. Utsubo sugiere sustituir escenas por video/PNG y conservar UI, tipografía, cursor y transiciones por `clip-path`.

### 7.3 Criterios de elección
- ¿Hay presupuesto de arte 3D propio? Sin él, no copiar Utsubo/Homunculus; usar nivel 1–2 (Locomotive, Junni). Junni demuestra que se puede ganar identidad con video de los propios casos como textura, color y tipografía, sin modelos 3D.
- ¿Contenido en japonés u otro CJK? Subsets pesados de Adobe Fonts (Junni: 457 + 612 KB por XHR); usar `font-display:swap`, subsets y `lang` correcto; interlineado ≥2 y tracking .1em para lectura JP.
- ¿El SEO importa? DOM real (Locomotive, Junni, Utsubo internas, Homunculus en HTML crudo). Con canvas total hace falta capa espejo (Shader) y metadatos ricos (JSON-LD de Shader).
- ¿Hay audio? Solo con gate y mute persistente.
- ¿Móvil es prioridad? Nivel 1–2; en niveles 3 deshabilitar fluido, MSAA, hovers y DPR>1 (Unseen y Utsubo lo documentan).

---

## 8. Lo que hace único a cada sitio (cómo combinar sin clonar)

| Sitio | Rasgo irrepetible | Combínalo con | No lo copies tal cual |
|---|---|---|---|
| Locomotive | Glifos-pictograma dentro de la frase (fuente con ilustraciones); shuffle de grafemas como hover **y** transición de página; lista Featured con miniatura entre palabras; footer-póster | Un estilo de grid suizo propio; un hover de texto distinto del shuffle si tu marca no es nerd | El set de glifos en code points de emoji (usar PUA o SVG); la pérdida de `prefers-reduced-motion` |
| Unseen | Una cámara única entre salas; cursor óvalo → píldora sobre links; letras que ruedan a serif itálica; audio con lowpass "bajo el agua" | Un esquema de sonido con opt-in y un hero de pantalla fija | `user-scalable=0`; titular solo en WebGL sin DOM |
| Utsubo | HOLD TO INTERACT; autoscroll "magnet" que se bloquea; pantalla LED 40×40; letter roll con skew ±10° | Un solo CTA al final y un solo sujeto 3D | Assets del guepardo/portal (el `robots.txt` declara que son propietarios y no autoriza clonar assets) |
| Shader | Toda la web como película de oficina de 1984; BIOS con barra de carga real; capa a11y espejo; secuencia AVIF prehorneada; trituradora Verlet | Una capa a11y espejo en cualquier sitio canvas-first | El defecto de footer clavado sobre el header; el viewport sin zoom |
| Junni | Gate de losetas split-flap (primer scroll abre el muro); títulos a 18vw con eco apilado que colapsa; persianas `scaleY` del color saliente entre secciones; rodillo CSS 3D + video curvado en WebGL esclavo de la rotación; cursor de texto circular + estela gooey; transición por cuadrícula 14×8; footer lima revelado por debajo; mascota Lottie; "página actual = tachado" | Tu propia paleta de 2 colores + grano; la mascota como personaje de marca propio | Typos "Fangible"/"Aceess", el descriptor de 7.27 px en móvil, `?t=Date.now()` en videos, la ausencia de `<h1>` y de `prefers-reduced-motion` |
| Homunculus | El sitio como personaje que habla; lerp compensado por framerate; voz audio-reactiva; ventana de detalle con título "enterrado" | Un personaje o mascota en lugar de hero genérico | PNG/mp4 sin lazy (≈290 MB de videos con `preload:"auto"`), cache-busting aleatorio |

**Cómo combinar (regla de la skill):** elegir **un** concepto-metáfora, **un** arquetipo (A/B/C), **un** par tipográfico con contraste real, **un** acento de color, **una** firma de movimiento (p. ej. hover de texto) y **una** transición de página; el resto se hereda de los patrones del §11. Mezclar tres firmas de movimiento fuertes en el mismo sitio es lo que los seis evitan (cada uno tiene una principal y 2–3 secundarias).

---

## 9. Checklist de diseño y construcción (verificable)

**Concepto y copy**
- [ ] El sitio tiene una metáfora en una frase y el hero declara qué vende en ≤6 palabras.
- [ ] Hay un único CTA de conversión visible en header, en el cierre de la home y en el footer.
- [ ] El copy es humano y con una gracia dosificada (Locomotive "Freshness guaranteed."); microcopy en mayúsculas ≤3 palabras (Utsubo).
- [ ] La promesa del hero existe como **texto DOM** y no solo como imagen de fondo (Junni la tiene en `kv_front.jpg`/`kv_back.jpg` y no tiene `<h1>` en la home; la receta del análisis propone `h1.sr-only`).
- [ ] Revisión ortográfica del copy (Junni "Fangible"/"Aceess", Shader "enquires" son erratas).

**Estructura**
- [ ] Home según §3.3 (hero → casos → manifiesto → servicios → credenciales → [talento] → contacto).
- [ ] Hay índice de trabajos filtrable y plantilla de caso con ficha y "Next project".
- [ ] Contacto resuelto sin formulario largo (mail copiable, chat guiado o cal.com).
- [ ] Si hay premios/clientes: logos con `alt` (Junni) o conteos (Locomotive 287).

**Sistema visual**
- [ ] Máximo 2 familias tipográficas de UI (Locomotive 2 con 1 peso c/u) o 1 familia con pesos extremos (Utsubo).
- [ ] Escala con display ≥ 70 px en desktop y valores móviles definidos (Locomotive 110→40 px, 70→36 px).
- [ ] 2–3 colores de UI y 1 acento; ratios de contraste calculados (§10); estados de hover sin depender solo del color.
- [ ] Grano/aberración/viñeta aplicados de forma **global** (post-proceso o capa fija), no por componente.
- [ ] Tokens de easing y duración definidos en `:root` (ver §12).

**Movimiento**
- [ ] Un solo reloj (ticker/rAF) para scroll, cursor y 3D.
- [ ] Preloader con carga real o gate de gesto, duración total ≤5 s en red normal y modo rápido para visitas repetidas (patrón `sessionStorage` de Locomotive).
- [ ] Todos los hovers bajo `(hover:hover)` o `(pointer:fine)`.
- [ ] Una firma de hover de texto y una transición de página coherentes entre sí.
- [ ] Si hay gate de primer gesto (Junni): responde también a teclado (Space/PageDown/flechas/Enter) y a swipe, tiene botón visible equivalente y no bloquea más de ≈2.5 s cada navegación (`pointer-events:none` en `data-transitioned=false`).
- [ ] Reveals scrubbeados (ligados al scroll) en lugar de disparados por tiempo cuando el texto es largo; las copias decorativas (eco, letras sueltas) con `aria-hidden` y el contenedor con `aria-label` o texto `sr-only`.
- [ ] Scroll de touch: decidir entre nativo (`syncTouch:false`, Locomotive) y suavizado (Utsubo/Junni/Shader) y probarlo en un dispositivo real.
- [ ] **`prefers-reduced-motion`**: sin shuffle, sin intro larga, sin autoscroll/magnet, sin auto-rotación 3D, marquee detenido, Lenis desactivado (lo que ninguno de los análisis respeta).

**3D/WebGL**
- [ ] Un canvas persistente o escenas con `dispose()` + `WEBGL_lose_context` en cada salida (Locomotive).
- [ ] DPR acotado (≤1.5–2) y degradación por FPS (Unseen FPSChecker; Utsubo `detect-gpu`).
- [ ] Assets 3D comprimidos: Draco/Meshopt para geometría, KTX2/Basis para texturas, EXR/HDR solo si hace falta.
- [ ] Fallback para contexto perdido (`webglcontextlost`; Shader/Junni recargan) y para GPUs lentas (Utsubo: titulares en DOM, sin fluido).
- [ ] Video-textura pausada fuera de viewport y con versión móvil (`{slug}_min.mp4` en Junni).

**Accesibilidad y SEO**
- [ ] Todo el contenido textual existe también en el DOM (capa espejo de Shader; `<h1>` real; `aria-label` en textos partidos en letras).
- [ ] Zoom permitido (sin `user-scalable=no`/`maximum-scale=1`: lo bloquean Unseen, Shader y Junni).
- [ ] El disparador del menú es un `button` con nombre accesible, `aria-expanded` y `aria-controls` (el de Junni está vacío); `outline:0` nunca sin sustituto de foco.
- [ ] Texto decorativo o ilegible (descriptores de 7.27 px de Junni en móvil) fuera del flujo de lectura o ≥12 px.
- [ ] Foco visible (Locomotive `outline-width:10px; outline-offset:5px`), focus-trap en menús/modales, `Esc` cierra.
- [ ] Skip link; landmarks (`header/nav/main/footer`); idioma correcto en `<html lang>`.
- [ ] `sitemap.xml` y `robots.txt` reales (Junni y Homunculus devuelven el HTML del 404 con estado 404) y `theme-color`/manifest si procede.
- [ ] `<title>`, `description`, OG, canonical, hreflang (Locomotive), JSON-LD `Organization/WebSite/Service/ItemList` (Shader) y `llms.txt` si se busca visibilidad en IA (Locomotive, Utsubo).
- [ ] Banner de consentimiento si se cargan trackers (Unseen carga GA4/Demandbase y no muestra banner en la captura).

**Rendimiento**
- [ ] Presupuesto explícito: Locomotive 19.9 MB en home (15.2 MB solo del video del hero) y Utsubo ≈54 MB tras la puerta son los techos observados; definir uno menor y medirlo.
- [ ] `preload="none"` + `poster` en videos de casos (Homunculus tiene ≈290 MB de videos creados con `preload:"auto"`).
- [ ] Caché estable (no `?v=random` ni `?t=Date.now()`: Junni lo usa en sus videos y anula la CDN).
- [ ] Solo el video activo se reproduce y se decodifica; con 5 `VideoTexture` simultáneas (rodillo de Junni) se descargan ≈12 MB aunque la sección esté fuera de pantalla.
- [ ] Imágenes del CMS con transformación (WebP/AVIF, tamaños): los PNG de microCMS de Junni pesan 1.2–7.8 MB.
- [ ] Cientos de `will-change` (Junni: opacity 113, transform 61, "transform, opacity" 216) solo durante la animación.
- [ ] Imágenes en WebP/AVIF con `loading="lazy"`/IntersectionObserver (Junni home sin lazy; Locomotive solo JPG/PNG).
- [ ] Fuentes con `font-display:swap` y 1–4 preloads (Utsubo precarga 4 de PP Mori).

---

## 10. Anti-patrones y riesgos

### 10.1 Accesibilidad (los más repetidos)
| Riesgo | Dónde ocurre |
|---|---|
| `prefers-reduced-motion` ausente o inefectivo | **Los 6**: Locomotive (0 en JS), Unseen (0), Utsubo (0), Shader (solo en Motion DOM), Homunculus (0), Junni (`reducedMotion: []`; el elástico, la cola de 7 s de Lenis, los loops y el grano corren siempre) |
| Zoom bloqueado | Unseen (`maximum-scale=1,user-scalable=0`), Shader (`user-scalable=no`), Junni (`maximum-scale=1, user-scalable=no`) |
| Sin `<h1>` o mensaje solo en imagen | Junni (0 `<h1>` en home y casos; el mensaje vive en `kv_front.jpg`/`kv_back.jpg`), Unseen (`<h1>Home</h1>` colapsado), Homunculus |
| Gate/intro que no responde a teclado o bloquea | Junni (`html.lenis-stopped{overflow:hidden}` sin `keydown` propio [P]; `pointer-events:none` ≈2.5 s por navegación), Utsubo (puerta con clic), Shader (BIOS en cualquier URL) |
| Controles sin nombre accesible | Junni (botón MENU vacío, sin `aria-expanded`; 0 `role`; `outline:0` en `button`/`input`; HTML inválido `<p2>` ×5 en `/about`) |
| Contenido solo en canvas | Unseen (`<h1>Home</h1>` colapsado), Homunculus (sin landmarks ni `<h1>`, `lang="ja"` fijo), Shader (varios H2 visibles no están en el overlay), Utsubo (titulares en canvas en GPUs rápidas) |
| Texto partido en letras sin `aria-label` / copias sin `aria-hidden` | Junni (390 `[data-char]`; título del eco duplicado 7 veces; 8 `aria-label` sueltos de letras); Unseen (se leería letra a letra [P]); Locomotive sí usa `aria-label` durante el shuffle (con riesgo de aplanar markup [P]) |
| Contrastes que fallan | Unseen ítem activo `#d6d6d6` sobre `#f1edeb` 1.25:1; Locomotive placeholder 2.1:1 y hero en `difference` ≈2.2:1 en zonas rojas; Utsubo copyright 8 px/opacity .4 ≈3.5:1; Junni `#777` sobre `#F7F7F7` 4.18:1, `#777` sobre carbón 3.76:1, `#9AC000` sobre `#F7F7F7` 1.98:1 (lo bueno: texto principal `#F7F7F7`/`#1C1D21` 15.72:1 y `#111`/`#D3FF02` 16.25:1); Shader `#6C6557` 4.58:1 |
| Sin skip link ni landmarks completos | Locomotive (sin skip link), Unseen, Homunculus |

### 10.2 Rendimiento
- Video hero único para todos los dispositivos (Locomotive 8.23 MB + 6.99 MB).
- Bundle monolítico (Locomotive `app.js` 2.55 MB sin comprimir; Homunculus `main.js` 784 KB con three completo; Shader ≈3.07 MB de JS).
- Preload de 54 MB antes del primer clic (Utsubo; el botón aparece a ≈11.5 s en iGPU HD 620).
- Boot largo en máquinas cargadas (Shader 25–45 s en sondeos; 8 s en captura normal).
- Cache-busting aleatorio (Homunculus `?v=Math.ceil(Math.random()*…)`; Junni `?t=Date.now()` en videos).
- Imágenes de CMS sin optimizar (Junni PNG de 1.2–7.8 MB); ninguna imagen con `loading="lazy"` (Junni).
- Cinco `VideoTexture` simultáneas y videos decodificados fuera de pantalla (Junni rodillo ≈12.1 MB); GSAP duplicado en dos chunks y Matter.js (solo para la 404) dentro del bundle principal de 785 KB (Junni).
- TTF sin `font-display` para la fuente propia (Junni `junni.ttf`, 16 KB) y subsets JP de Typekit por XHR (457 + 612 KB).
- `XHR` síncrono (Homunculus `works.json`).
- Cálculos de scroll desperdiciados (Locomotive `.c-home-summary` `--progress` sin consumidor).

### 10.3 Móvil
- Misma complejidad en móvil sin simplificar (Homunculus ≥7 RT; sondeo móvil de Inside no capturado).
- Puerta omitida en móvil → el audio no se desbloquea hasta el primer tap (Utsubo `<767 px`).
- Texto ilegible: descripción del rodillo de Junni a 7.27 px; `Sound` oculto ≤800 px (Homunculus).
- Videos del rodillo de Junni que no aparecieron en la captura móvil (¿no arrancó el video o falló el fallback?; no verificado); descripción del rodillo a 7.27 px y copyright a 7.2 px.
- Pantallas no verificadas en móvil: Shader escenas inferiores y menú, Unseen `/projects/`, `/world/`, `/contact/`.
- Recarga al cruzar breakpoint (Junni 950 px con `location.reload()` y overlay, Homunculus al cambiar de clase de dispositivo): rompe estado y rotación de pantalla.
- Banner de cookies que tapa el KV en móvil (Junni, 95 % de ancho sobre el hero).
- Hero que depende de hover (cursor, miniaturas entre palabras): en `hover:none` Locomotive los oculta; hay que diseñar el equivalente táctil.

### 10.4 Robustez y producto
- Estados finales rotos (Shader: footer/contacto clavado sobre el header al final del recorrido [C]).
- Reglas CSS muertas (Locomotive `is-scrolling-down` nunca se añade).
- Sin banner de consentimiento con trackers (Unseen).
- Sin `sitemap.xml`/`robots.txt` reales (Junni y Homunculus devuelven la 404); Junni además sin `canonical`, JSON-LD ni `theme-color`.
- `/contact` como 404 aunque el CTA exista: sin ruta de contacto, quien comparte el enlace o llega desde buscadores no encuentra el panel (Junni).
- Copyright de assets: Utsubo declara que 3D/audio/fuentes son propietarios; las fuentes de los seis son comerciales salvo STIX Two Text, Google Sans y las de Google Fonts.
- Intros que bloquean: Shader repite el BIOS en cualquier URL directa; Unseen exige clic para entrar.

---

## 11. Patrones reutilizables (IDs de §16) y dónde verlos mejor

> Los IDs vienen de la sección 16 de cada análisis. Los IDs marcados *(nuevo)* en Junni no existen en los otros cinco análisis y son aportes de [Junni §16](./junni.md#16-patrones-reutilizables-para-skills).

### Intro, carga y entrada
| ID | Mejor referencia |
|---|---|
| `preloader-scramble-texto`, `preloader-logo-reveal`, `intro-boot-retro` | [Locomotive §16](./locomotive.md#16-patrones-reutilizables-para-skills) · [§8.1](./locomotive.md#81-preloader-e-intro-timeline) |
| `preloader-barra-progreso` | [Unseen](./unseen.md#16-patrones-reutilizables-para-skills) (cortina con contra-movimiento) · [Shader](./shader.md#16-patrones-reutilizables-para-skills) (barra de bloques) · [Homunculus](./homunculus.md#16-patrones-reutilizables-para-skills) |
| `preloader-contador`, `puerta-entrada-audio`, `intro-ojos-revelado` | [Utsubo §16](./utsubo.md#16-patrones-reutilizables-para-skills) |
| `dolly-entrada-camara`, `lerp-compensado-framerate` | [Homunculus §16](./homunculus.md#16-patrones-reutilizables-para-skills) |
| `intro-gate-primer-scroll` (nuevo), `tablero-split-flap-losetas` (nuevo) | [Junni §8.1](./junni.md#81-preloader-e-intro-timeline) · [§14.5](./junni.md#14-cómo-replicarlo-receta-paso-a-paso) |

### Scroll y escena
| ID | Mejor referencia |
|---|---|
| `smooth-scroll-lenis` | [Locomotive](./locomotive.md#16-patrones-reutilizables-para-skills) (táctil nativo) · [Utsubo](./utsubo.md#16-patrones-reutilizables-para-skills) · [Shader](./shader.md#16-patrones-reutilizables-para-skills) · [Junni §8.2.1 y §14.4](./junni.md#16-patrones-reutilizables-para-skills) (cola larga `duration:7` + ScrollTrigger en el mismo ticker) |
| `smooth-scroll-custom` | [Unseen](./unseen.md#16-patrones-reutilizables-para-skills) (ASScroll + ScrollTrigger) |
| `scroll-virtual-webgl` | [Utsubo](./utsubo.md#16-patrones-reutilizables-para-skills) · [Shader](./shader.md#16-patrones-reutilizables-para-skills) · [Homunculus](./homunculus.md#16-patrones-reutilizables-para-skills) |
| `escena-3d-scroll-driven` | [Locomotive](./locomotive.md#16-patrones-reutilizables-para-skills) (anillo) · [Utsubo](./utsubo.md#16-patrones-reutilizables-para-skills) · [Shader](./shader.md#16-patrones-reutilizables-para-skills) · [Junni](./junni.md#16-patrones-reutilizables-para-skills) (planos que siguen placeholders DOM) |
| `rodillo-3d-proyectos` (nuevo), `seccion-pinned-scrub`, `scroll-horizontal-scrub` (nuevo) | [Junni §8.3.7 y §14.8](./junni.md#837-rodillo-de-works-home-geometría-medida) · [§8.2.2](./junni.md#82-scroll) |
| `autoscroll-magnet-cinematico` | [Utsubo §14.3](./utsubo.md#14-cómo-replicarlo-receta-paso-a-paso) |
| `parallax-capas` | [Locomotive](./locomotive.md#16-patrones-reutilizables-para-skills) (telón de hero) · [Unseen](./unseen.md#16-patrones-reutilizables-para-skills) · [Shader](./shader.md#16-patrones-reutilizables-para-skills) · [Junni](./junni.md#16-patrones-reutilizables-para-skills) (contra-parallax `−0.05×`) |
| `cambio-color-fondo-scroll` | [Locomotive](./locomotive.md#16-patrones-reutilizables-para-skills) (`data-theme`) · [Utsubo](./utsubo.md#16-patrones-reutilizables-para-skills) · [Shader](./shader.md#16-patrones-reutilizables-para-skills) · [Junni](./junni.md#16-patrones-reutilizables-para-skills) (fondo por sección + menú `white/black`) |
| `persianas-cambio-color` (nuevo), `titulo-eco-colapsa` (nuevo), `texto-lectura-por-caracter` (nuevo) | [Junni §8.2.3 y §14.6](./junni.md#82-scroll) · [§8.3.2 y §14.7](./junni.md#83-reveals-y-animaciones-de-entrada) · [§8.3.1](./junni.md#83-reveals-y-animaciones-de-entrada) |
| `footer-revelado-sticky` (nuevo), `grano-papel-overlay` (nuevo), `mascota-lottie-scrub` (nuevo) | [Junni §9.15](./junni.md#9-componentes-inventario-y-especificaciones) · [§6.3](./junni.md#6-color-superficies-y-texturas) · [§11.2](./junni.md#11-páginas-interiores) |

### Reveals, hovers y cursor
| ID | Mejor referencia |
|---|---|
| `reveal-imagen-escala` | [Locomotive §8.3](./locomotive.md#83-reveals-y-animaciones-de-entrada) (depixelado) · [Unseen](./unseen.md#16-patrones-reutilizables-para-skills) (peel) |
| `reveal-imagen-clip-path`, `reveal-imagen-mascara` (nuevo) | [Homunculus](./homunculus.md#16-patrones-reutilizables-para-skills) (máscara bitmap) · [Junni §8.3.10](./junni.md#16-patrones-reutilizables-para-skills) (máscara de pincel 1 s) |
| `reveal-letras-stagger`, `fade-up-intersection` | [Unseen](./unseen.md#16-patrones-reutilizables-para-skills) · [Utsubo](./utsubo.md#16-patrones-reutilizables-para-skills) · [Junni §8.3.3 y §8.3.6](./junni.md#16-patrones-reutilizables-para-skills) (`scaleY` por carácter; IntersectionObserver propio) |
| `hover-texto-rueda` | [Locomotive](./locomotive.md#84-hovers-y-micro-interacciones) (shuffle) · [Unseen](./unseen.md#84-hovers-y-micro-interacciones) · [Utsubo](./utsubo.md#84-hovers-y-micro-interacciones) |
| `hover-subrayado-animado` | [Locomotive](./locomotive.md#16-patrones-reutilizables-para-skills) · [Homunculus](./homunculus.md#16-patrones-reutilizables-para-skills) · [Junni](./junni.md#16-patrones-reutilizables-para-skills) (`scaleX` .4 s `cubic-bezier(.86,0,.07,1)`) |
| `nav-vineta-tachado` (nuevo), `hover-fila-clip-path` (nuevo), `flip-boton-3d` (nuevo) | [Junni §9.5, §9.9 y §9.3](./junni.md#9-componentes-inventario-y-especificaciones) · [§14.9](./junni.md#14-cómo-replicarlo-receta-paso-a-paso) |
| `hover-boton-relleno` | [Unseen](./unseen.md#16-patrones-reutilizables-para-skills) · [Utsubo](./utsubo.md#16-patrones-reutilizables-para-skills) · [Homunculus](./homunculus.md#16-patrones-reutilizables-para-skills) |
| `hover-imagen-flotante-lista`, `lista-indice-proyectos` | [Locomotive §3.4](./locomotive.md#3-recorrido-de-la-home-sección-por-sección) · [Unseen](./unseen.md#16-patrones-reutilizables-para-skills) |
| `hover-distorsion-webgl`, `shader-displacement-imagen` | [Homunculus](./homunculus.md#16-patrones-reutilizables-para-skills) · [Unseen](./unseen.md#16-patrones-reutilizables-para-skills) |
| `cursor-custom`, `cursor-con-etiqueta`, `boton-magnetico` | [Unseen §8.5](./unseen.md#85-cursor) · [Utsubo](./utsubo.md#16-patrones-reutilizables-para-skills) · [Homunculus](./homunculus.md#16-patrones-reutilizables-para-skills) · [Junni §8.5 y §14.10](./junni.md#85-cursor) (anillo de texto con `textPath` + estela gooey; `cursor-blend-difference`) |
| `interaccion-hold-para-revelar` | [Utsubo §8.5 y §14.5](./utsubo.md#85-cursor) |
| `marquee-infinito`, `drag-para-explorar` | [Locomotive](./locomotive.md#16-patrones-reutilizables-para-skills) · [Homunculus](./homunculus.md#16-patrones-reutilizables-para-skills) · [Shader (carrusel)](./shader.md#16-patrones-reutilizables-para-skills) |

### Transiciones, 3D y shaders
| ID | Mejor referencia |
|---|---|
| `transicion-pagina-overlay` | [Locomotive §8.6](./locomotive.md#86-transiciones-de-página) · [Utsubo](./utsubo.md#16-patrones-reutilizables-para-skills) · [Junni §8.6.A y §14.12](./junni.md#86-transiciones-de-página) (cuadrícula 14×8 con Swup 4) |
| `transicion-pagina-webgl` | [Unseen §8.6](./unseen.md#86-transiciones-de-página) · [Shader](./shader.md#16-patrones-reutilizables-para-skills) · [Homunculus](./homunculus.md#16-patrones-reutilizables-para-skills) |
| `transicion-elemento-compartido` | [Locomotive](./locomotive.md#16-patrones-reutilizables-para-skills) · [Unseen](./unseen.md#16-patrones-reutilizables-para-skills) · [Junni §8.6.B](./junni.md#86-transiciones-de-página) (el mesh WebGL del video se expande al KV del caso, 1.2 s/0.8 s `power2.out`) |
| `hero-3d-interactivo` | Los seis; mejor [Homunculus](./homunculus.md#16-patrones-reutilizables-para-skills) (cabeza) y [Utsubo](./utsubo.md#16-patrones-reutilizables-para-skills) (guepardo) |
| `shader-grano`, `shader-rgb-shift`, `postprocesado-crt` | [Shader §14.3](./shader.md#14-cómo-replicarlo-receta-paso-a-paso) (pase final CRT) · [Unseen §14](./unseen.md#14-cómo-replicarlo-receta-paso-a-paso) (aberración espectral) · [Homunculus](./homunculus.md#14-cómo-replicarlo-receta-paso-a-paso) (display) |
| `shader-gradiente-noise`, `fluido-interactivo-puntero`, `particulas` | [Unseen](./unseen.md#87-webgl-3d-y-shaders) · [Utsubo](./utsubo.md#87-webgl-3d-y-shaders) |
| `pantalla-led-video-3d`, `postprocesado-viñeta-cdl` | [Utsubo §14.9–14.10](./utsubo.md#14-cómo-replicarlo-receta-paso-a-paso) |
| `simulacion-tela-gpu`, `secuencia-frames-prehorneada`, `carrusel-3d` | [Shader](./shader.md#16-patrones-reutilizables-para-skills) |
| `escaneo-3d-rigged-equipo`, `asistente-conversacional-3d`, `pictogramas-en-texto`, `imagen-pixelada-placeholder` | [Locomotive](./locomotive.md#16-patrones-reutilizables-para-skills) |
| `voz-audio-reactiva`, `cambio-de-mundo-3d` | [Homunculus](./homunculus.md#16-patrones-reutilizables-para-skills) |

### Contenido y componentes
| ID | Mejor referencia |
|---|---|
| `case-study-plantilla` | [Locomotive §11.2](./locomotive.md#11-páginas-interiores) · [Unseen §11.4](./unseen.md#11-páginas-interiores) · [Shader §11.2](./shader.md#11-páginas-interiores) · [Junni §11.1](./junni.md#11-páginas-interiores) · [Homunculus §3.9](./homunculus.md#3-recorrido-de-la-home-sección-por-sección) |
| `panel-chat-contacto` (nuevo) | [Junni §9.17 y §14.13](./junni.md#9-componentes-inventario-y-especificaciones) |
| `menu-overlay-fullscreen`, `header-auto-ocultable` | [Utsubo](./utsubo.md#16-patrones-reutilizables-para-skills) · [Unseen](./unseen.md#16-patrones-reutilizables-para-skills) · [Locomotive](./locomotive.md#16-patrones-reutilizables-para-skills) (el header no se oculta) · [Junni §9.1–9.2](./junni.md#16-patrones-reutilizables-para-skills) (tarjeta que crece desde el botón circular) |
| `tipografia-display-gigante`, `footer-tipografia-gigante`, `grid-editorial-columnas` | [Locomotive §16](./locomotive.md#16-patrones-reutilizables-para-skills) · [Junni](./junni.md#16-patrones-reutilizables-para-skills) (18vw con contorno; columna central en % de un lienzo de 1600 px) |
| `sonido-ambiente`, `toggle-sonido` | [Utsubo](./utsubo.md#16-patrones-reutilizables-para-skills) · [Unseen](./unseen.md#16-patrones-reutilizables-para-skills) |
| `a11y-overlay-espejo`, `cupon-recortable`, `escena-papel-cutouts`, `divisor-arcoiris` | [Shader](./shader.md#16-patrones-reutilizables-para-skills) |
| `filtros-archivo`, `galeria-webgl-infinita` | [Unseen](./unseen.md#16-patrones-reutilizables-para-skills) |
| `paginacion-capitulos-puntos`, `scrollytelling-editorial`, `blur-progresivo-header` | [Utsubo](./utsubo.md#16-patrones-reutilizables-para-skills) |
| `banner-cookies-custom` | [Locomotive](./locomotive.md#16-patrones-reutilizables-para-skills) · [Junni §9.16](./junni.md#16-patrones-reutilizables-para-skills) |
| `lista-indice-proyectos` (variante WebGL con toggle lista ↔ rodillo) | [Junni §9.21–9.22](./junni.md#9-componentes-inventario-y-especificaciones) |
| `texto-vertical-japones` | [Locomotive](./locomotive.md#16-patrones-reutilizables-para-skills) · [Homunculus](./homunculus.md#16-patrones-reutilizables-para-skills) · [Junni](./junni.md#16-patrones-reutilizables-para-skills) (copyright `writing-mode:vertical-rl`) |

---

## 12. Starter de tokens (síntesis original, con origen de cada valor)

```css
:root{
  /* easing (valores medidos) */
  --ease-out-cubic:cubic-bezier(.215,.61,.355,1);   /* Locomotive: UI por defecto */
  --ease-out-quint:cubic-bezier(.23,1,.32,1);       /* Locomotive: miniaturas/modales */
  --ease-out-expo:cubic-bezier(.16,1,.3,1);         /* Unseen: reveals, flechas */
  --ease-main:cubic-bezier(.25,1,.5,1);             /* Utsubo: --mainEasing */
  --ease-in-out-quint:cubic-bezier(.86,0,.07,1);    /* Junni: subrayados */
  --ease-mask:cubic-bezier(.65,.03,.49,.95);        /* Homunculus: reveal por máscara */
  /* duraciones */
  --d-micro:.2s; --d-ui:.4s; --d-reveal:1.2s; --d-scene:2s; --d-intro:3s;
  --d-char-step:15ms;            /* Utsubo roll por letra; Locomotive 10 ms/char en el preloader */
  /* scroll (Lenis): elegir uno */
  --lerp-wheel:.1;               /* Locomotive, Utsubo; Shader */
  --lerp-camera:.075;            /* Unseen */
  /* UI base */
  --ease-menu:cubic-bezier(.7,0,.4,.8);             /* Junni: puntos del MENU */
  --ease-decel:cubic-bezier(0,0,.2,1);              /* Junni: reveals scaleY de caracteres */
  --d-lenis-tail:7s;             /* Junni: Lenis duration con easing 1.001−20^(−10t) */
  --d-overlay:.4s;               /* Junni: celdas de la transición de página */
  --rule:2px;                    /* Locomotive filete (1px ≤1024) */
  --edge:24px;                   /* Homunculus; Utsubo 40px; Locomotive 40px */
}
@media (prefers-reduced-motion:reduce){
  /* ninguno de los 6 sitios lo hace: aquí va la parte que sí hay que construir */
  :root{--d-micro:0s;--d-ui:0s;--d-reveal:0s;--d-scene:0s;--d-intro:0s}
}
@media (hover:hover) and (pointer:fine){ /* todos los hovers de texto/botón/cursor */ }
```

Los valores de tipografía, paleta y grid propios del proyecto se toman de §4 según el arquetipo elegido; este bloque solo fija lo que es comparable entre los seis. Los tokens completos de un sitio de arquetipo A (colores, escala `min(Xpx, X/16 vw)`, radios, duraciones, staggers, z-index) están en [Junni §15](./junni.md#15-design-tokens); los de Locomotive en [Locomotive §15](./locomotive.md#15-design-tokens).

---

## 13. Huecos y limitaciones de esta síntesis

- **Junni — puntos dudosos** ([§17.3](./junni.md#173-lo-que-queda-dudoso)): los videos del rodillo no aparecieron en la captura móvil [no verificado]; el gate no responde al teclado según el código [probable, sin sondeo]; `/recruit` solo se leyó vía curl (sin captura visual) y los pasos 2+ del chat de contacto solo por CSS; la fase intermedia de la transición de elemento compartido y la estela gooey (muy sutil) no se capturaron bien; los pesos 300/700 de Ryo Gothic podrían ser sintéticos.
- **Móvil sin verificar** en partes: Shader (escenas inferiores y menú abierto), Unseen (`/projects/`, `/world/`, `/contact/`, casos), Homunculus (Inside, detalles, contacto), Utsubo (`/about`, `/contact` sin captura visual), Junni (videos del rodillo no se vieron en móvil).
- **Transiciones no capturadas**: Utsubo (Taxi, inconcluso), Junni (fase intermedia de elemento compartido, panel de contacto), Unseen (captura automática solo mostró el loader).
- **Medidas visuales de Shader y Unseen** (tamaños de titulares dentro de canvas) son de captura y tienen margen de ±5–8 %.
- Las cifras de peso/tiempos de carga se midieron en Chrome 157 headless con GPU Intel HD 620 (Utsubo, Homunculus) u otras condiciones de laboratorio; son pesimistas en tiempo, no en bytes.
- Los análisis son de **2026-12-10**; las versiones de librería citadas corresponden a esa captura.
