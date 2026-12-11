# Producto, marca y campaña corporativa: ADN de la categoría

> Síntesis de **3 sitios**: [KOKUYO](./kokuyo.md) (sitio corporativo global con campaña "120 aniversario"), [Google Japan, Gboard 帽バージョン](./google-caps.md) (lanzamiento-broma de producto, hoy archivado) y [Oryzo](./oryzo.md) (lanzamiento satírico de un producto inexistente, hecho por Lusion).
> Base directa para una skill de diseño. Cada dato cita su sitio de origen. Lo que los análisis marcan como no verificado se señala como tal. Los snippets de este documento son originales: ilustran la técnica, no copian código de los sitios.
> Convención de confianza heredada de los análisis: **[C]** confirmado, **[P]** probable, **[NV]** no verificado.

---

## 1. Qué es este tipo de sitio, a quién va y qué debe lograr

**Definición.** Sitio de lanzamiento de producto o de identidad de marca (incluye lanzamientos-broma) donde el sitio *es* la campaña. Se publica en una sola URL o en una home con pocas interiores. Se mira para entender y recordar, no para comprar.

**Público (según los análisis).**
- **KOKUYO:** público internacional no japonés. Inversionistas (IR), socios B2B, clientes de mobiliario y espacios, prensa y candidatos. [C] ([kokuyo.md §0](./kokuyo.md#0-ficha-rápida))
- **Google Caps:** público general japonés usuario de Android/iOS, más un público maker (planos en GitHub, guía en cartón). Objetivo declarado: awareness y simpatía, "no hay venta". [C] ([google-caps.md §0](./google-caps.md#0-ficha-rápida))
- **Oryzo:** marcas y directores de marketing que contratan agencias, jurados de premios, comunidad de devs/IA y público general por viralidad. [C] ([oryzo.md §0](./oryzo.md#0-ficha-rápida))

**Objetivos de negocio y comunicación (lo que los tres comparten).**

| Objetivo | KOKUYO | Google Caps | Oryzo |
|---|---|---|---|
| Reposicionar o declarar una idea de marca | "Curiosity is Life": de fabricante de cuadernos a marca que cruza dominios | "Escribir es una aventura-gorra": Gboard como marca juguetona | Parodia de lanzamiento de IA: la agencia demuestra oficio |
| Simpatía y recuerdo por encima de conversión | CTAs a mensaje de aniversario y películas | CTA real escondido al final ("también hay Gboard de tablero") | CTA real al final: contratar a Lusion (lusion.co) |
| Un gesto memorable que la gente comparta | Stop-motion de papel recortado y chaflán a 54° | Hero que se teclea como un IME y cambia a kanji | Match-cut del preloader al 3D, un chiste por sección |
| Credibilidad de oficio | Sistema de diseño riguroso (rem líquido, OKLCH) | Estructura de lanzamiento real con producto falso | 99 shaders y escenas scrubbeadas |

**Lo que NO tiene que lograr:** venta directa. Oryzo tiene la fila "Join Waitlist" **comentada** en el HTML; Caps dice "no hay venta"; KOKUYO no muestra productos ni precios en la home.

**Regla madre de la categoría.** Serio en la forma, personal en el contenido. Los tres usan una gramática corporativa creíble (Helvetica y blanco; Glue de Google; estética de keynote Apple) y ponen la personalidad en un solo recurso fuerte: ilustración en video (KOKUYO), fotografía de producto y copy (Caps), objeto 3D protagonista (Oryzo). Ver [google-caps.md §1](./google-caps.md#1-concepto-dirección-de-arte-y-voz): "haz que el producto falso se explique con la misma UI que usaría uno real".

---

## 2. Tabla comparativa

| | **KOKUYO** | **Google Caps** | **Oryzo** |
|---|---|---|---|
| **Concepto** | Papelería convertida en UI; 120 años, "Curiosity is Life" | Teclado-gorra de una tecla; la serie japonesa de teclados absurdos | Posavasos de corcho presentado como lanzamiento de IA; remate: portafolio de Lusion |
| **Tipo** | Multipágina (MPA, Drupal); home de 4 677 px | One-page estática, 8 833 px | One-page scrollytelling de ~63 viewports (56 691 px) con canvas WebGL fijo |
| **Firma visual** | Tarjetas planas con chaflán a 54°, chips de color que "caminan", rayas `///`, ilustración pop-up isométrica en video | Blanco total, foto de tecla de fieltro, H1 de 90 px en peso 300 que se teclea, dial azul `#4285f4` con kana gigante | Posavasos 3D fotorrealista sobre oscuro cálido, líneas punteadas crema, tapete verde que es preloader y escena |
| **Stack** | Drupal 11 + JS propio en ES modules sin bundler + CSS `rem`/OKLCH + 5 MP4; lottie-web solo en una interna | HTML estático (`stalefish`), CSS 17.8 KB + sistema Glue, JS vanilla 10.5 KB, YouTube embed | Astro + motor propio + three.js r178 modificado (99 shaders) + SplitText + Rive + splats + Vimeo |
| **Tipografías** | Helvetica Now Text 400/500/700; Noto Serif JP + YakuHanMP; Tazugane Gothic (JA) | Google Sans / Product Sans (latín) + Noto Sans JP 300/400/700 | Halyard Display Variable 400/500/600; Literata (revista); DM Mono (BibTeX) |
| **Paleta** | `#272727` texto, `#EEEEEE` fondo gris, azul `#21CEF9`, verde `#00C77F`, rosa `#FDACE7`, coral `#F8767A`, arena `#DFDBCC` | `#ffffff`, `#202124`, azul acción `#1a73e8`, `#4285f4` diagrama, `#1967d2` banda, `#f1f1f1` | `#100904` negro cálido, `#ffedd7` crema, naranja `#dc5000`, café `#382416`, verdes `#445231`/`#5d6c49`, durazno `#f6e0c6` |
| **Motion** | Stop-motion sin easing (`uAutostepin` 120 ms/paso), hovers instantáneos `opacity .5`, wipe diagonal 1.2 s, footer generativo; sin libs | Typewriter de 16 pasos (4.6 s), swap de 2 fotos de 100 ms, dial que gira cada 1 s, header que se esconde | Todo scrubbeado por scroll y reversible: títulos por carácter con blur, escenas 3D horneadas, smooth scroll propio, flipper de letras |
| **Smooth scroll** | Ninguno (nativo) + `scroll-snap` condicional | Ninguno | Propio (rueda interceptada, `1−e^(−12·dt)`, ±200 px por evento) |
| **Preloader** | No hay (frames blancos de latencia) | No hay | Sí: Canvas 2D vectorial con match-cut al 3D |
| **WebGL** | No (video MP4 como "3D") | No (foto + SVG) | Sí (un canvas fijo con 7 escenas) |
| **Sonido** | No | No (la campaña Morse hermana sí) | No |
| **Peso** | ≈24 MB de video, JS propio < 60 KB, ≈430 requests | 1.6 MB de transferencia, 21 recursos | ≈15 MB, 142 requests, JS 1.1 MB |
| **Complejidad de réplica** | 3/5 (el costo está en producir los videos) | 2/5 (el costo está en las fotos y el copy) | 5/5 (pipeline 3D/DCC; versión "inspirada" 3–4) |

**Lectura de la tabla.** La complejidad técnica *no* determina la calidad percibida. Caps (2/5) y Oryzo (5/5) cumplen el mismo objetivo con presupuestos opuestos. Lo que sí comparten es un **gesto único cuidadosamente escrito** y una **fotografía/objeto protagonista**.

---

## 3. Arquitectura de información y estructura de home

### 3.1 Tres arquetipos vistos

| Arquetipo | Sitio | Navegación | Idea |
|---|---|---|---|
| **A. Hub corporativo** | KOKUYO | Header fijo + menú `<dialog>` a pantalla completa con el mismo mosaico que la home; breadcrumb al pie; 436 URLs en `/en/` | La home es el índice del sitio. Ver [kokuyo.md §2](./kokuyo.md#2-arquitectura-de-información-y-navegación) |
| **B. Landing narrativa sin menú** | Google Caps | Ninguno; el header es solo lockup. Anclas existen pero no hay índice. El scroll es la navegación | Una promesa, una demo, una prueba, una salida. Ver [google-caps.md §2](./google-caps.md#2-arquitectura-de-información-y-navegación) |
| **C. Scrollytelling inmersivo** | Oryzo | Header fijo con 4 anclas (Intro, Features, Product, Contact); en móvil píldora "MENU" + cajón de 295 px | 13 escenas fijas en runways de vh; nav como apoyo. Ver [oryzo.md §2](./oryzo.md#2-arquitectura-de-información-y-navegación) |

### 3.2 Estructura de home recomendada (secciones en orden)

Sintetizada del arco narrativo común. Cada bloque indica qué contiene, para qué sirve y qué sitio lo ejemplifica mejor.

| # | Sección | Contenido | Propósito | Ejemplo |
|---|---|---|---|---|
| 0 | **Intro / preloader** (opcional) | Pieza de marca breve o nada | Cubrir la carga con identidad; solo si hay assets pesados | Oryzo §8.1; Caps y KOKUYO no lo usan |
| 1 | **Hero** | Promesa corta (H1 de 3 a 6 palabras) + objeto/ilustración protagonista + una frase de apoyo | Declarar la idea y mostrar el objeto en un golpe | Caps §3.1, KOKUYO §3.1, Oryzo §3.2 |
| 2 | **Demo o video** | Video de 16:9 o loop corto que muestra la marca/producto en acción | Dar emoción y contexto; la pieza central de la serie en Caps | Caps §3.2, KOKUYO hero 3 (tráiler de 3 cortos) |
| 3 | **Qué es / posicionamiento** | H2 + párrafo de 1 a 3 frases (máx. 640 px) + imagen lifestyle | Enmarcar el producto o la marca | Caps §3.3 (overview), KOKUYO slide "Statement" |
| 4 | **Cómo funciona / beneficios** | Diagrama vivo o features como escenas | Explicar sin palabras; el gesto de movimiento firma va aquí | Caps §3.4 (dial SVG), Oryzo §3.8 (features) |
| 5 | **Variantes o dominios** | Foto de variedad, mosaico de tarjetas de color, tiers | Mostrar alcance o personalización | Caps §3.5, KOKUYO hub `gnavi` §3.4, Oryzo §3.17 (tiers) |
| 6 | **Prueba social / datos** | Reviews, anuncios, cifras, noticias | Credibilidad (real o satírica) | Oryzo §3.15–3.16, KOKUYO News §3.5 |
| 7 | **Hazlo tú / profundidad** | DIY, paper, ficha técnica, historia | Convertir interés en compromiso | Caps §3.6–3.7, Oryzo §3.20 (open weight) |
| 8 | **Specs** | `dl/dt/dd` o tabla comparativa | Rigor técnico con humor seco | Caps §3.7, Oryzo §3.19 |
| 9 | **CTA real** | Una sola salida clara (descarga, agencia, mensaje) | El objetivo verdadero de la campaña | Caps §3.8 (banda `#1967d2`), Oryzo §3.21 (lusion.co) |
| 10 | **FAQ** (opcional) | 3 a 5 preguntas con chistes o aclaraciones | Cerrar con voz de marca | Caps §3.9 |
| 11 | **Footer** | Legales, redes, compartir, archivo de campañas previas | Salida y continuidad | Caps §3.10 (11 enlaces a versiones pasadas), KOKUYO §3.7 (footer generativo) |

### 3.3 Variantes y decisiones de estructura

- **Home como hub (KOKUYO):** 3 videos apilados + mosaico de navegación + 2 noticias + footer. No hay productos, cifras ni testimonios en la home. El mosaico es el mismo componente que el menú, así que el sitio se explica con un solo objeto. [C]
- **Landing con estructura de lanzamiento real (Caps):** 11 bloques. Orden: promesa, video, qué es, cómo funciona, variantes, hazlo tú, specs, descarga real, FAQ, footer. Humor en copy y detalle; nada decorativo.
- **Parodia completa (Oryzo):** promesa absurda, features como chistes, prueba social, tiers, tabla comparativa, paper/BibTeX y *revelación final* con CTA de agencia. Patrón `parodia-producto-ia`.
- **Revelación honesta al final.** Caps ("también hay Gboard de tablero") y Oryzo ("We caught your attention with a non-existent product") convierten el final en el CTA real. Funciona porque el usuario ya está encariñado.
- **Peek del siguiente slide** (KOKUYO desktop): el hero mide `100lvh − 48px` para que asome una franja de 48 px del siguiente slide como indicio de scroll, en lugar de flecha. En móvil desaparece.
- **Breadcrumb abajo** (KOKUYO): barra gris `#EEEEEE` de 48 px antes del footer, con botón "page top".

---

## 4. Sistema visual común y variaciones

### 4.1 Layout y grid

| | KOKUYO | Google Caps | Oryzo |
|---|---|---|---|
| **Unidad** | `rem` líquido: 1 rem = vw/1440 en desktop (tope 1.5 px), vw/408 en móvil. Todo el CSS en `rem` (~25 000 usos) | `vh` y `vw` mandan: padding `10vh`, H1 `min(12vw,10vh)`, imagen `min(90vw,70vh)` | `--screen-unit` = 1 px de diseño @1920 = 0.05208vw; fuentes = `N × --screen-unit` |
| **Contenedor** | 1120 px centrado (margen 160 px a 1440); hub de 1296 (margen 72) | `.glue-page` máx. 1296 px; márgenes 28/40/72 | Sin max-width; todo fluido a sangre, márgenes 45 px a 1440 |
| **Grid** | Mosaico bento 832 + 408 px, gap 16 px, alturas múltiplos de 16 (144/176/192/288); grids reales `1fr 1fr`, `294 984` | 12 columnas (gap 28/40/48/64), spans 6+6 y 8; texto máx. 640 px | 16 columnas diseñadas a 1920 (col 90, gutter 24, margen 60); 4 columnas en móvil. Se usa como **sistema de coordenadas** para absolutos, no CSS Grid |
| **Breakpoints** | Uno: 767/768 | 600, 1024, 1440 (Glue) | Uno: 767.98 |
| **Alineación** | Izquierda; centrada solo en statements | Centrada en narrativa; izquierda en datos (DIY, specs, FAQ) | Composición HUD: bloques anclados a esquinas y spans alrededor del objeto central |
| **Espacio negativo** | Alto en tarjetas (padding 32 px) | Protagonista: 640 px de texto en canvas de 1296 | >70 % del viewport sin texto en escenas 3D |

**Reglas comunes.**
1. Un solo breakpoint (KOKUYO, Oryzo) o tres de sistema (Caps). Nunca una cascada de breakpoints.
2. Escala proporcional del layout entero (KOKUYO, Oryzo) frente a reacomodo (Caps). Riesgo compartido: entre 768 y ~1100 px el layout desktop queda al 53–71 % (KOKUYO) y el nav a 6.4 px (Oryzo). **Ponle piso** a la escala.
3. Ritmo vertical: padding de sección `10vh` (Caps), runways de `N·100vh` (Oryzo), hero 852 px + sticky (KOKUYO).
4. Radios: KOKUYO sin radios salvo pills y círculos (la forma firma es el chaflán); Caps `1rem` en imágenes y pill de 48 px en botones; Oryzo sin radios en fotos, píldoras 3em en botones.

### 4.2 Tipografía (escalas reales)

**Principio común:** una sola familia sans protagonista, pesos 400/500 (a veces 300 o 600), sin tracking decorativo, jerarquía por tamaño y por mayúsculas, no por pesos extremos.

| Rol | KOKUYO (1440) | Caps (1440×900) | Oryzo (1440) |
|---|---|---|---|
| Display / H1 | 45/56 px, peso 500 (hero) | **90 px** `min(12vw,10vh)`, peso **300**, lh 1.444, `palt` | **123 px**, peso 500, lh .9, tracking −0.018em |
| H2 | 35/48 (sección) | 36/44, ls −.25 px, peso 400 | 51 px, mayúsculas, lh .9 |
| H3 | 29/38 | 28/36 | 33.75 px, mayúsculas |
| Cuerpo grande | 17/24 (bajada) | 18/28 | 28.5/36 (body1) |
| Cuerpo | 15/28 `#666` | 16/24, ls .1 px | 18/24 (body2) |
| Caption / UI | 13/18, 11/16 (tags) | 16/24 (footer, `dt`) | 12 px mayúsculas (sub2), 13.5 (body3) |
| Número gigante | — | — | 409.5 px ("25") |
| Serif | Noto Serif JP 23–45 px (narrativa) | — | Literata (solo portada de revista) |

**Escalas de referencia para copiar.**
- KOKUYO (nominal, el CSS rinde +1 px): **11 · 13 · 15 · 17 · 19 · 23 · 29 · 35 · 45 · 53**, con line-height "narrow" (16/18/22/24/28/32/38/48/56/64).
- Oryzo (tokens @1920, desktop): `h1 164 · h2 68 · h3 45 · h4 32 · h5 20 · sub1 24 · sub2 16 · body1 38 · body2 24 · body3 18 · quote 30 · default 18`. Móvil @375: `96 · 38 · 26 · 16 · 14 · 16 · 12 · 18 · 16 · 14 · 28 · 12`.
- Caps: H1 fluido `min(12vw,10vh)` (49.44 px en móvil); H2 36→32→24; H3 28→24→20; cuerpo fijo 18/16.

**Técnicas tipográficas con nombre.**
- **Trim de leading con `cap`/`lh`** (KOKUYO, `trim-leading-cap-lh`): recorta el medio leading para que la caja mida las mayúsculas.
- **Fuente = N × unidad fluida** (Oryzo, `sistema-unidad-pantalla-fluida`): sin `clamp()`; verificado h1 = 164 × vw/1920.
- **Peso 300 en display** (Caps): hereda de `body{font-weight:300}`; da elegancia con poca tinta.
- **Mayúsculas para jerarquía secundaria, sentence case para voz** (Oryzo): "ficha técnica" frente a "voz".
- **Resaltado por color, no por peso** (KOKUYO two-tone `#272727`/`#666`; Oryzo palabras en `#dc5000`).
- **Japonés:** `palt` solo en el H1, U+200B entre bunsetsu + `word-break:keep-all; overflow-wrap:anywhere`, ruby como recurso gráfico (Caps); fallback JA y espacio `hnr` (KOKUYO).

**Alternativas libres.** Helvetica Now → Inter / Inter Tight / TeX Gyre Heros; Google Sans → DM Sans / Figtree / Albert Sans; Halyard Display → Hanken Grotesk / Inter Tight; JA → Noto Sans JP / Zen Kaku Gothic New; serif JA → Noto Serif JP (ya libre). Fuente: [kokuyo.md §5](./kokuyo.md#5-tipografía), [google-caps.md §5](./google-caps.md#5-tipografía), [oryzo.md §5.5](./oryzo.md#5-tipografía).

### 4.3 Color (paletas reales)

**Tres estrategias distintas, todas válidas:**

| Estrategia | Sitio | Cómo |
|---|---|---|
| **Neutro frío + colores de marca planos como sistema** | KOKUYO | Texto `#272727`, grises `#666/#CECECE/#DEDEDE/#EEEEEE`, y 4 colores de marca en tarjetas: `#21CEF9`, `#00C77F`, `#FDACE7`, `#F8767A`. Sistema **keycolor → subcolor** por página (azul→lima `#EAFECB`, gris→coral). Tokens en OKLCH |
| **Blanco absoluto + un solo azul de acción** | Caps | `#ffffff` ~71 %, `#202124`, acción `#1a73e8`, hover `#185abc`, diagrama `#4285f4`, banda `#1967d2`, gris `#f1f1f1`. Cortes duros entre bandas, sin gradientes |
| **Oscuro cálido + crema + un acento naranja** | Oryzo | Fondo `#100904`, texto `#ffedd7`, acento `#dc5000`, botones `#382416`, tarjetas `#445231`/`#f6e0c6`. Cambio de fondo por escena (oscuro → crema `#ffedd7` en sustainability) |

**Reglas comunes de color.**
- Máximo **un acento** de acción más la paleta de marca; los tres evitan gradientes decorativos (solo gradientes "duros" para dibujar: rayas, marcador, escala térmica).
- Sin modo oscuro conmutable en ninguno (KOKUYO y Caps solo claro; Oryzo solo oscuro con una sección clara).
- Estado hover coherente: opacidad (KOKUYO `.5`), fondo (Caps `#185abc`), inversión (Oryzo `.btn` crema→negro).
- Cambio de fondo por sección: horneado en el video (KOKUYO), bandas duras (Caps), animado por scroll con interpolación de texto y header `.is-light` (Oryzo).

**Contraste (calculado en los análisis).** Buenos: `#272727` sobre blanco 14.99:1; `#202124` sobre blanco 16.1:1; `#ffedd7` sobre `#100904` 17.26:1. Fallos documentados que hay que evitar: blanco sobre la ilustración del hero **1.41–1.69:1** (KOKUYO, sin scrim); `#666` sobre arena 4.14:1 y sobre `#CECECE` 3.65:1 (KOKUYO); `#6c5f51` sobre `#100904` 3.19:1 (Oryzo móvil); `#fff` sobre `#4285f4` 3.56:1 (Caps, válido solo por ser texto gigante).

### 4.4 Imagen, 3D y medios

| Recurso | Cómo lo usa cada sitio |
|---|---|
| **Ilustración/3D pre-renderizado en video** | KOKUYO: 5 MP4 (≈23.9 MB únicos), `muted loop playsinline`, sin `autoplay`, variantes móviles por `<source media>`. Ilustración isométrica de libro desplegable |
| **Fotografía de producto aislado** | Caps: fondo blanco continuo con la página, objeto a ~45°, sombra de contacto horneada. Estados "levantada/presionada" con dos fotos apiladas |
| **3D en tiempo real** | Oryzo: three.js r178 modificado, un canvas fijo, escenas por ratio de scroll, animaciones horneadas en Blender (`.buf`), Gaussian splats |
| **Vector y diagramas** | Caps: SVG de 120 ticks + 13 paths; Oryzo: Canvas 2D (preloader, marcos, Bézier); KOKUYO: line art de 1 px sobre arena |
| **Collage / recortes** | KOKUYO: fotos recortadas en polígonos de 6–7 lados con esquirlas de color; Oryzo: recortes `*_cover.webp` que tapan el titular para dar profundidad |
| **Iconografía** | SVG propio de línea fina en los tres. KOKUYO: flecha en círculo blanco con borde 1 px; Oryzo: `<symbol>` inline monocromo crema |

**Tratamiento común:** sin sombras de UI (salvo las horneadas en la foto o la elevación de botones de Caps), sin grano estético, sin `backdrop-filter` (Oryzo lo simula en WebGL con `blurBox`). Marcos como ornamento: línea punteada 1 px (Oryzo), chaflán a 54° (KOKUYO), radio 16 px (Caps).

---

## 5. Sistema de movimiento común

**Hallazgo central.** Los tres sitios eligen **una firma de movimiento** y la ejecutan con disciplina. Ninguno mezcla efectos "por si acaso". Ninguno usa GSAP core, Lenis, ScrollTrigger ni Barba. Dos de los tres no usan ninguna librería de animación.

| Firma | Sitio | Esencia |
|---|---|---|
| Stop-motion de papel recortado | KOKUYO | Saltos duros sin easing, hovers instantáneos |
| Typewriter que simula un IME + swap de foto | Caps | Un gesto de ~4.6 s con significado de producto |
| Todo scrubbeado por scroll y reversible | Oryzo | Estilos inline por carácter cada frame, escenas 3D |

### 5.1 Preloader e intro

| Sitio | Qué hace | Valores |
|---|---|---|
| **KOKUYO** | **No hay preloader.** Los 5 frames blancos (0.4–4.2 s) son latencia, no diseño. El hero aparece sin animación de entrada. Header activa su `transition` solo tras el primer frame (`animation: waiting 1ms` → `_anim`) para evitar un deslizamiento falso | Header `transform .4s cubic-bezier(0,.5,0,1)` |
| **Caps** | **No hay preloader.** La "intro" es el typewriter del H1, que arranca en el `load` de las fotos del hero | 16 pasos: 200 ms base, 500 ms tras "は" y "だ", 1000 ms tras "、"; total 4 600 ms; swap de foto 100 ms por paso; caret `blink 1s steps(1)` |
| **Oryzo** | Canvas 2D vectorial: contorno del posavasos como trazo de Illustrator, anillo que se llena como pastel, luego el círculo interior se expande al borde del posavasos 3D (match-cut) y un barrido diagonal desenfocado revela la escena | Radio `R = .21·vh`; pop `backOut` .2→.7 s; mínimo 1 s; revelado 1 s (barrido .5 s); entrada del DOM del hero .5→1.8 s con `cubicOut`; total ≈3–4 s a 60 fps |

**Regla derivada:** preloader solo si hay assets pesados *y* se convierte en una escena (match-cut). Si no, mejor un hero que ya está en pantalla y un gesto de intro corto con significado.

### 5.2 Scroll

| Técnica | Sitio | Detalle |
|---|---|---|
| **Scroll nativo** | KOKUYO, Caps | `scroll-behavior:auto`; sin Lenis ni Locomotive. KOKUYO añade `slideTo` propio solo para anclas (lerp 0.2/frame con rampa de arranque, cancelable) |
| **Pila de secciones `sticky`** | KOKUYO | 3 secciones `position:sticky; top:0; height:calc(100lvh − 48px)` con `clip-path:inset(0)`; cada una cubre a la anterior. Solo corre el video de la sección activa |
| **Scroll-snap condicional** | KOKUYO | `:root._snap{scroll-snap-type:y mandatory}` que JS añade solo mientras `0 < scrollY ≤ 1704` y quita con el menú abierto. Riesgo: puede atrapar a rueda y teclado (no verificado en navegador real que la rueda supere el último snap) |
| **Header que se oculta al bajar** | Caps (Glue), KOKUYO (headroom propio) | Caps: `translate3d(0,-140px,0)` `.4s ease` + sombra Material al subir. KOKUYO: sale con la página al bajar; al subir reaparece con `.4s cubic-bezier(0,.5,0,1)` |
| **Smooth scroll propio sobre documento real** | Oryzo | Rueda anulada, ±200 px por evento, `Δ = (objetivo − actual)·(1 − e^(−12·dt))` (≈ Lenis `lerp .18`); inercia táctil propia; `body{touch-action:none}` |
| **Runways con escenario fijo** | Oryzo | Sección alta como espaciador, `.section__inner{position:fixed}` apagado con `visibility`; progreso `r = (scrollY + vh − top)/vh` en viewports; todo reversible |
| **Scroll horizontal anclado** | Oryzo | `translateX(−clamp((r−1)·vh, 0, ancho))`, 1:1, clip por pieza `width 0→100 %` expoInOut .67 s |
| **Scrub Lottie** | KOKUYO (interna) | `goToAndStop` guiado por scroll, monótono, intro lineal 1 s (1.8 s móvil); reduced motion salta al final |
| **Sin parallax general** | KOKUYO, Caps | Oryzo: la profundidad viene de la cámara 3D y de parallax interno de cards (−133 px→0) |

### 5.3 Reveals

| Familia | Sitio | Valores |
|---|---|---|
| **Stop-motion `uAutostepin`** | KOKUYO | Elemento llega desplazado y rotado y se asienta en 2–4 pasos de **120 ms**, sin opacity ni easing; cola de **10 ms** entre elementos; total 240–480 ms |
| **Wipe diagonal `uSlashshow`** | KOKUYO | `mask-image: linear-gradient(126deg…)`, **1.2 s `cubic-bezier(.3,0,.3,1)`** (1.5 s en contenedores anchos), banda de keycolor que viaja con el borde |
| **Typewriter con caret** | Caps | Ver 5.1. `textContent` por paso (reemplaza, no concatena) |
| **Título por carácter con blur** | Oryzo | Por char: `translateX(.25ex→0)` expoOut + opacidad + `blur(.1em→0)` (≈12 px); ventana `[.3k, .3k+.4]`; último char con pop `backOut`. Ligado al scroll y reversible |
| **Chars/palabras/líneas con máscara** | Oryzo | `translateY(1em→0)`, `expoOut`/`cubicOut`, stagger .15–.4 de la ventana |
| **"Tecleo" solo opacidad** | Oryzo | Stagger lento .5–.6 en tarjetas y reviews |
| **Filas con foco al centro** | Oryzo | Opacidad .2→1 al cruzar el centro; imagen `scale(.8→1)` |
| **Líneas que se dibujan** | Oryzo, KOKUYO | `.o-dashline width 0→100 %`; `stroke-dashoffset` en SVG |
| **Footer generativo one-shot** | KOKUYO | 7 tipos (rayas −54° que crecen, paneles `skewX(-36deg)` que se deslizan), elegido por `hash(pathname) % 7`; 2–4 s con `@property` |
| **Sin reveals** | Caps | Nada entra con animación salvo el H1 |

### 5.4 Hovers y micro-interacciones

| Patrón | Sitio | Valores |
|---|---|---|
| **Opacidad instantánea** | KOKUYO | Clase `_hover` por pointer events (no `:hover`, para evitar hovers pegados en táctil); `opacity:.5`, `transition:none` |
| **Relleno con color relativo** | KOKUYO | `oklch(from var(--keycolor) calc(l − .02) calc(c*1.02) h)`, instantáneo |
| **Flecha CTA que sale y re-entra** | KOKUYO | Sale `translate3d(70%,0,0)` 225 ms `cubic-bezier(.1,0,1,.5)`; re-entra 1.1025 s `cubic-bezier(0,.5,.5,1)` |
| **Botón `///` que se estira** | KOKUYO | `width` 48.58→167.47 px, 100 ms lineal |
| **Hover Material** | Caps | `.2s ease` en `background-color/box-shadow/color`; primario `#1a73e8`→`#185abc`+elevación; outlined `#fff`→`#f6f9fe` con borde `#1a73e8`; foco con doble aro de 2 px |
| **Letras que ruedan (flipper)** | Oryzo | Cada letra con clon debajo en máscara, sube −100 % con `backOut`; stagger según dirección del mouse; `nav:hover li{opacity:.5}` + velo `#201914bf` en .18 s |
| **Botón crema que invierte** | Oryzo | `.18s ease-in-out`, **solo en entrada** (salida instantánea) |
| **Botón dark con glow** | Oryzo | Borde `#dc5000` 2 px + `inset 0 0 .75em`, .25 s |
| **Hover con física** | Oryzo | Props del hero empujados por el cursor (SecondOrderDynamics f=1.35, ζ=.5), mano cuyos dedos responden a la altura del cursor |
| **Pestañeo a 1 fps** | KOKUYO | `steps(1)` en tags y chips de color; `steps(3)` en burbujas |

### 5.5 Cursor

Los tres usan **cursor nativo**. Única excepción: Oryzo, solo dentro del overlay de video (círculo de 3.5em que sigue 1:1 sin suavizado, con estados play/pause/close). **Regla:** en esta categoría el cursor custom es opcional y local; el peso lo lleva el contenido.

### 5.6 Transiciones de página

- **KOKUYO:** MPA pura, documento nuevo, frame blanco de ~120 ms; sin overlay ni persistencia. `viewTransitions: 0`. El `motion.json → transition.spa:true` es un falso positivo.
- **Caps:** navegación completa del navegador; sin transición entre campañas.
- **Oryzo:** una sola URL. Las "transiciones" son diegéticas dentro de la página: barrido diagonal del preloader, barrido a vista térmica (borde .2), cambio oscuro→crema, mezcla de `PostProfile`, overlay de video (.5 s `quadInOut`).
- **Menú como overlay:** KOKUYO `<dialog>` nativo sin animación del contenedor (las tarjetas entran con stop-motion); Oryzo móvil: cajón `translate(101%)→0` en .5 s.

### 5.7 WebGL

Solo Oryzo. Arquitectura: un `canvas#canvas` fijo, escenas por ratio de scroll, `DPR = min(1.5, devicePixelRatio)`, tope 2560×1440, `antialias:false` (AA en post: TAA/SMAA), 99 shaders precompilados en el preloader (`compileAsync`, un material por frame). Post en orden: TAA/SMAA → bokeh → AppleEfx → bloom de 5 niveles → `blurBox` → final (viñeta, saturación, tinte, dither 1/255). Móvil: 576 granos en vez de 1 024, bokeh calidad 0, sin blur por char, giroscopio en lugar de mouse. KOKUYO y Caps demuestran que el efecto "3D" se logra sin WebGL (video isométrico; dos fotos).

### 5.8 Tokens de easing y duración (con origen)

| Token | Valor | Sitio / uso |
|---|---|---|
| `--ease-snap` | `cubic-bezier(.3,0,.3,1)` | KOKUYO: wipe diagonal 1.2–1.5 s, acordeón 200/300 ms |
| `--ease-expo-out` | `cubic-bezier(0,.5,0,1)` | KOKUYO: header .4 s; popup de animaciones `(0,.5,.3,1)` .4 s |
| `--ease-soft` | `cubic-bezier(.2,0,.2,1)` | KOKUYO: footer 2 s |
| `--ease-inout` | `cubic-bezier(.5,0,.5,1)` | KOKUYO: `linescale` 2 s, `showbumpydown` 4 s |
| `--ease-return` | `cubic-bezier(0,.5,.5,1)` | KOKUYO: flecha re-entra 1.1 s |
| `--ease-in-mid` | `cubic-bezier(.1,0,1,.5)` | KOKUYO: flecha sale 225 ms |
| `steps(1)` / `steps(2)` / `steps(3)` | — | KOKUYO: tags, chips, burbujas; Caps: caret `blink 1s steps(1)` |
| `ease` (por defecto) | — | Caps: micro `.2s`, header `.4s`, dial `.3s` |
| `cubicOut` ≈ `(.33,1,.68,1)` | — | Oryzo: defecto (~51 usos) |
| `expoOut` ≈ `(.16,1,.3,1)` | — | Oryzo: "Powered by AI", taglines |
| `backOut` ≈ `(.34,1.56,.64,1)` | — | Oryzo: pops, flipper, asterisco |
| `cubicInOut` ≈ `(.65,0,.35,1)` | — | Oryzo: docking del logo |
| `expoInOut` ≈ `(.87,0,.13,1)` | — | Oryzo: clip social .67 s |
| `cubic-bezier(.3,0,.66,−.3)` | — | Oryzo: única curva custom del CSS (anticipación del chat .5 s) |
| Amortiguador `1−e^(−k·dt)` | k = 12 (scroll), 10 (nav, resorte), 5 (mirada de cámara) | Oryzo |

**Duraciones por tipo (rangos de la categoría).** Micro 0–300 ms (KOKUYO 0/100/225 ms; Caps 200 ms; Oryzo 180–300 ms). Reveal/wipe 0.4–1.5 s. Ambiente one-shot 2–4 s (footer KOKUYO). Intro 1–5 s (Oryzo ≈3–4 s; Caps 4.6 s). Loops: caret 1 s, dial 1 s, paleta 10 s, glow AI 1.26 s/vuelta.

**Sonido.** Ninguno de los tres lo usa en la home. Caps documenta que la campaña hermana Morse sí carga 8 `.ogg`, porque ahí el sonido *es* el input del producto. Regla: sonido solo donde el producto es el input.

### 5.9 Accesibilidad del movimiento

Dos extremos documentados, para decidir en la skill:
- **KOKUYO (ejemplar):** `MotionManager` (default desde `prefers-reduced-motion`, override en `localStorage.motionreduced`), **switch visible "Site animations ON/OFF"** en menú y popup coral la primera vez, 21 reglas `_motionreduced`; videos se pausan, `uAutostepin` no desplaza, Lottie salta al final.
- **Caps y Oryzo (carencia):** sin `prefers-reduced-motion` en el código propio. Caps: typewriter, caret y dial perpetuo no se detienen. Oryzo: 0 coincidencias; además bloquea el zoom.

---

## 6. Componentes imprescindibles con especificaciones de referencia

> Las medidas son de los análisis (desktop 1440 salvo indicación). Al replicar, adapta la unidad a tu sistema.

### 6.1 Hero

| Variante | Spec | Sitio |
|---|---|---|
| **Texto sobre video** | Sección `100lvh − 48px`, video `object-fit:cover`, label abajo-izquierda `max-width:50%`, titular 45/56 px peso 500 blanco, bajada 17/24, link con icono 23/32, contador "1 / 3" con barra de 3 px; padding-bottom 119 px. **Añade scrim**: sin él el contraste es 1.4–1.7:1 | KOKUYO §3.1 |
| **Titular que se teclea + objeto centrado** | H1 `min(12vw,10vh)` peso 300, imagen cuadrada `min(90vw,70vh)` (630 px), copy máx. 640 px, H1 con `::after inline-block` de 1em que reserva la altura | Caps §3.1 |
| **Escena 2.5D HUD** | Wordmark gigante (632×136) que se acopla al header entre scrollY 225 y 450; copy en columna 11–15; tarjeta esmerilada 267×310 abajo-izquierda; miniatura de video 153×86 radio 12 px; cue "Scroll to continue" | Oryzo §3.2 |

### 6.2 Header

- **KOKUYO home:** fijo, 97 px (78 móvil, 49 internas), transparente sobre el video; logo 135×24, tagline 132×22, botón `///`. Regla superior de 4 px.
- **Caps:** 64 px, blanco, lockup con radio 4 px; se oculta al bajar (`translate3d(0,-140px,0)` `.4s ease`), sombra `0 1px 2px 0 rgba(60,64,67,.3), 0 1px 3px 1px rgba(60,64,67,.15)` al subir. Sin menú.
- **Oryzo:** `left/right:45px; top:24px`, logo 94×21, 4 links de 12 px mayúsculas con flipper, subrayado punteado que viaja al ítem activo; nunca se oculta.

### 6.3 Menú de pantalla completa

KOKUYO: `<dialog id="menuArea">` nativo con `showModal()`, mismo mosaico `gnavi` de la home, cabecera de 48 px con switch "Site animations", sin animación del contenedor, apertura ≤150 ms. Oryzo móvil: píldora "• MENU" (78×35, borde `1px dashed`) y cajón de 295 px.

### 6.4 Tarjeta de hub con chaflán (KOKUYO)

Padding 32 px (16 móvil), titular 23/29 px 500, subtítulo 13 px, icono 24 px a `bottom:24 left:32`, fondo `--keycolor`, `clip-path: polygon(0 0,100% 0,100% calc(100% − 44.04px),calc(100% − 32px) 100%,0 100%)` (corte a 54°, `tan(54°)·32`). Alturas 144 (dominio), 176, 192, 288; gap 16 px. Pie con **color tips** de 12×4 px.

### 6.5 Botones

| Botón | Spec | Sitio |
|---|---|---|
| Primario pill | 48 px alto mín., `border-radius:48px`, `12px 24px`, Google Sans 500 16/24, ls .5 px; bg `#1a73e8`, hover `#185abc` + elevación; foco doble aro de 2 px | Caps |
| Secundario outlined | bg `#fff`, borde 1 px `#5f6368`, texto `#1a73e8`; hover bg `#f6f9fe` borde `#1a73e8` texto `#174ea6` (sin sombra) | Caps |
| Bloque `cButtonContent` | Alturas 32/48/80/112/144/176/208/240…; fondo `#EEEEEE`/`#CECECE`/keycolor; hover instantáneo | KOKUYO |
| Píldora crema | `#ffedd7`/`#100904`, radio 3em, `1.2em 2em`; `.is-dark` `#382416` con glow naranja; `.is-orange` `#dc5000` con halo pulsante | Oryzo |

### 6.6 Video

- Embed 16:9 con `border-radius:1rem`, `youtube-nocookie` (Caps). Mejora recomendada por el propio análisis: facade, porque es el mayor costo (~1 MB).
- Overlay modal con miniatura 16:9 con halo naranja y etiqueta "PLAY"; player `min(80%,133.33vh)`, radio 2.5rem, fondo `#000000e6`, fade .5 s `quadInOut` (Oryzo).
- Video de fondo: `muted loop playsinline` **sin `autoplay`**, arrancado por JS, pausa en `blur/visibilitychange/reduced motion` (KOKUYO).

### 6.7 Diagrama explicativo vivo (Caps)

Tarjeta 1296×640, radio 16, `#4285f4`; SVG `viewBox 0 0 1500 1500`, trazos blancos de 4 px al 80 %, 120 `<line>` como escala, 2 círculos, 13 paths; kana de 750 u anclado en la esquina; `setInterval` 1000 ms, rotación `transition .3s`, barrido de caracteres 300 ms lineal, squash `scale .9→.8→.9` en 200 ms. Patrón `dial-svg-rotatorio-vivo`.

### 6.8 Ficha técnica

`dl/dt/dd` sin tabla, 2 columnas de 6 pares, banda full-bleed `#f1f1f1`, `dt` 700 16/24, `dd` 400, sin bordes (Caps). Versión tabla: 14 columnas, filas impares con píldora `#ffedd605` de radio 54 px, ocultar en móvil (Oryzo).

### 6.9 Footer

- **Funcional en tres niveles** (Caps): compartir, columnas de links con acordeón en móvil (.2 s), global. Incluye **catálogo de campañas pasadas** (11 enlaces).
- **Generativo** (KOKUYO): bloque `keycolor` + rayas −54° en `subcolor`, 7 variantes por hash.
- **Revelación + CTA** (Oryzo): h2 de dos párrafos, botón a la agencia, newsletter, "Copy URL" con destello naranja de 3 s.

### 6.10 Switch de movimiento (KOKUYO)

`role="switch"` + `aria-checked`; pista `76×24` con radio 12, thumb primary de 38×20; etiqueta "Site animations" 15/22 px; controla `body._motionreduced`; guarda en `localStorage`. Popup coral la primera vez (`mPopupalert`: `bottom:0; right:0; z-index:200`, entra `.4s cubic-bezier(0,.5,.3,1)`).

### 6.11 Otros componentes de la categoría

Noticias en una línea (fecha 13 px, tag pill 24 px, titular con elipsis; KOKUYO §3.5) · breadcrumb gris con page-top (KOKUYO §3.6) · tabla de reviews con foco al centro (Oryzo §3.15) · pieza de anuncio social (Oryzo §3.16) · selector de tiers con pila 3D (Oryzo §3.17) · badges de tienda 240×93 con radio 16 (Caps §3.8) · descarga de wallpaper a medida de pantalla (Caps §3.5).

---

## 7. Stack técnico típico y alternativas

| Nivel | Presupuesto | Stack observado | Cuándo |
|---|---|---|---|
| **1. Estático mínimo** | Días | HTML + CSS + JS vanilla (~40 líneas propias), sistema de diseño existente (Glue), YouTube embed. **Caps** | El gesto es un typewriter, un dial o un swap de fotos; el esfuerzo va a fotografía y copy |
| **2. CMS/MPA con JS modular** | Semanas | Drupal + JS propio ES modules con patrón `data-action`, CSS `rem` líquido/OKLCH, video MP4 como hero. Sin librerías de animación. **KOKUYO** | Sitio corporativo con muchas páginas; producción de video es el costo |
| **3. Inmersivo WebGL** | Meses, equipo 3D | Astro estático + motor propio + three.js + shaders + SplitText + Rive + splats. **Oryzo** | Pieza de portafolio o campaña de premio; pipeline DCC (Blender) |

**Alternativas por nivel (inferidas de lo observado, no afirmadas por los sitios):**
- Nivel 2 con otras herramientas: el patrón `data-action` + módulos `import()` se replica en cualquier framework o SSG; el scroll-snap condicional y la pila `sticky` son CSS + ~30 líneas de JS.
- Nivel 3 "inspirado" (Oryzo lo califica de complejidad 3–4): DOM + un canvas three.js con 3–4 escenas, scroll scrubbeado y SplitText. Para el scroll suave, el propio análisis lo equipara a Lenis `lerp≈.18`.
- Smooth scroll: Lenis con `lerp≈.18` equivale al de Oryzo; Caps y KOKUYO demuestran que se puede prescindir.
- Lottie (KOKUYO usa lottie-web 5.13.0 SVG solo en una interna) para ilustración animada scrubbeada.

**Antipatrones de stack observados.** Banner de cookies de tercero que no sigue el sistema (KOKUYO, `banner-cookies-custom`: "referencia de qué evitar"). ≈430 requests por visita por trackers (KOKUYO). Bundle de 1.1 MB y 15 MB de assets con preloader largo (Oryzo). `srcset` sin `sizes` que baja 2492w para 630 px (Caps).

---

## 8. Lo que hace único a cada sitio (cómo combinar sin clonar)

### KOKUYO
- **Constante geométrica de 54°** en chaflán, `skewX(-36deg)`, rayas y máscara. Una sola ley geométrica gobierna todo.
- **Stop-motion de papel recortado** sin easing + hovers instantáneos: lo "imperfecto" es el estilo.
- **El menú es el contenido:** el mismo mosaico en la home y en el `<dialog>`.
- **Footer generativo** (7 tipos por hash de la ruta) y **keycolor→subcolor por página**.
- **Interruptor "Site animations" tratado como pieza de marca.**
- **Escala `rem` líquida** con `round()` para filetes nítidos y trim de leading con `cap`/`lh`.

### Google Caps
- **El hero se escribe solo como un IME** (hiragana → kanji) mientras la tecla se "pulsa" con un swap de fotos de 100 ms.
- **Dial SVG azul** que explica el producto sin una palabra.
- **Producto falso con gramática de lanzamiento real** y humor en el detalle (specs "peso de tecla: por liga de goma", accesorio "barboquejo (CAPS LOCK)", FAQ con homófonos).
- **Ruby como recurso gráfico de titular** para un chiste fonético.
- **Archivo de campañas** como footer: la serie es parte de la marca.
- Lección: **un solo gesto, bien escrito y cargado de sentido de producto, vale más que un stack pesado.**

### Oryzo
- **Match-cut del preloader:** el verde `#4b5c3d` y el anillo vectorial *son* el tapete y el borde del posavasos 3D.
- **Objeto protagonista persistente** que atraviesa las escenas (mano, sobre, voltereta, térmica, grano de café).
- **Cada sección = un chiste con producción de comercial** y **gags interactivos** (mano que reacciona, Send, input que se graba al voltear, lupa arrastrable).
- **Todo scrubbeado y reversible** con estilos inline por carácter.
- **Línea punteada** como ornamento de firma (marco, separador, subrayado, regla).
- **Revelación final** que convierte la pieza en portafolio.

### Cómo combinar ideas sin clonar

| Si quieres… | Toma de… | Cambia… |
|---|---|---|
| Un hero con significado y presupuesto bajo | Caps (typewriter + swap) | El mecanismo debe ser el de *tu* producto, no un IME |
| Identidad corporativa con carácter y sin 3D | KOKUYO (ley geométrica única + keycolor) | Elige tu propio ángulo y tu propia mecánica de movimiento; no copies 54° |
| Narrativa inmersiva | Oryzo (runways + escenas) | Reduce a 3–4 escenas y añade modo reducido |
| Humor creíble | Caps + Oryzo (estructura real, contenido absurdo) | Humor en copy y datos, nunca en decoración |
| CTA que no se siente a venta | Revelación final (Caps/Oryzo) | La revelación debe pagar el afecto acumulado |
| Cuidar accesibilidad de movimiento | KOKUYO (switch visible) | Añade además `prefers-reduced-motion` por defecto |

**Principios de no-clonación.**
1. Elige **una** firma de movimiento y una **ley geométrica o tipográfica**; no las tres.
2. El objeto protagonista debe salir de tu producto (la forma, el material, el uso), no de una referencia.
3. Mezcla **sistema** (de uno) con **gesto** (de otro): p. ej. sistema de color tipo KOKUYO + gesto de escritura tipo Caps.
4. Si usas parodia, copia la **estructura** (promesa, features, prueba, tiers, specs, revelación), no los chistes.

---

## 9. Checklist de diseño y construcción (verificable)

Marca cada punto con evidencia (captura, medición, auditoría).

### Concepto y contenido
- [ ] Hay **una promesa** de menos de 7 palabras en el H1 y una frase de apoyo.
- [ ] Existe **un objeto o recurso protagonista** (ilustración, foto o 3D) visible en el primer viewport.
- [ ] El sitio tiene **un solo CTA real** y está al final (o en un lugar único), no repartido.
- [ ] El humor o la personalidad vive en copy y detalle, no en decoración; la forma es seria y consistente.
- [ ] Hay una **voz documentada** (longitud de frases, mayúsculas, recursos de juego de palabras).
- [ ] Si hay producto/marca ficticia, hay una **revelación explícita** (footer o FAQ).

### Estructura
- [ ] El orden de secciones sigue el arco: promesa → demo → qué es → cómo funciona → variantes → prueba → profundidad → specs → CTA → footer.
- [ ] Si no hay menú, las secciones tienen `id` y el footer ofrece salida; si hay hub, es el mismo componente que el menú.
- [ ] Alturas de sección declaradas (runways o `10vh`) y sin layout shift (imágenes con `width/height`).

### Sistema visual
- [ ] Una sola unidad de escala definida (rem líquido, `--screen-unit` o vh/vw) y un piso para anchos 768–1100 px.
- [ ] Un breakpoint principal (o los de un sistema reconocido) documentado.
- [ ] Escala tipográfica definida con tokens (≥8 roles) y line-height por rol.
- [ ] Paleta con tokens y **un solo acento** de acción; contrastes calculados (≥4.5:1 texto normal; ≥3:1 texto grande).
- [ ] Texto sobre imagen/video lleva **scrim** o se ha medido ≥4.5:1 en todos los frames (la falla de KOKUYO).
- [ ] Ornamento de firma definido (chaflán, línea punteada, rayas) y usado de forma consistente.

### Movimiento
- [ ] Hay **una firma de movimiento** y una tabla de tokens de easing y duración.
- [ ] Hover coherente (opacidad, relleno o inversión) y activado por pointer events o `:hover` con `@media (hover:hover)`.
- [ ] Intro ≤5 s si es un gesto; preloader solo si convierte en escena.
- [ ] Reveals ligados a IntersectionObserver o a progreso de scroll, no a timers arbitrarios.
- [ ] **Modo reducido:** `prefers-reduced-motion` respetado por defecto, y/o switch visible con persistencia; en reducido los reveals muestran el estado final, los videos se pausan, el scroll es nativo.
- [ ] Ningún parpadeo mayor a 3 veces por segundo.

### Medios y rendimiento
- [ ] Videos hero con `muted loop playsinline`, sin `autoplay` por atributo, pausados al perder foco o salir de viewport; variante móvil por `<source media>`.
- [ ] Un solo video corriendo a la vez.
- [ ] `<picture>` con webp/jpeg, `srcset` **con `sizes`**, `width/height`, `fetchpriority="high"` solo en el LCP, lazy en el resto.
- [ ] Iframe de video con facade o carga diferida.
- [ ] Fuentes con `font-display:swap` y subsets por `unicode-range` si es CJK.
- [ ] Presupuesto de peso definido (p. ej. JS propio < 60 KB sin WebGL; con WebGL, preloader con progreso real).
- [ ] Si hay WebGL: DPR ≤1.5, tope de píxeles, shaders precompilados en el preloader, versión móvil más ligera.

### Accesibilidad y SEO
- [ ] Un `<h1>` real con texto en el HTML del servidor (no vacío; la falla de Caps) y jerarquía de headings lógica.
- [ ] Landmarks: `header`, `main`, `nav` etiquetados, `footer`; skip link.
- [ ] Texto animado por carácter: contenedor con `aria-label` y letras `aria-hidden`; el texto final debe estar en el DOM.
- [ ] `alt` en todas las imágenes de contenido (la falla de Oryzo: 17 de 18 sin `alt`).
- [ ] `:focus-visible` visible (aro de 2 px, como Caps) y objetivos táctiles ≥44–48 px.
- [ ] Zoom permitido (no `user-scalable=no`) y texto mínimo ≥12 px.
- [ ] Botón de menú es `<button>` con `aria-expanded`; menú modal con `<dialog>` o `inert`.
- [ ] `<title>`, description, canonical, Open Graph (imagen 1200×630+), `theme-color`, sin dejar el manifest de plantilla.
- [ ] Aria-label en el idioma de la página (la falla de KOKUYO: japonés en sitio EN).

### Móvil
- [ ] Hero a pantalla completa con `svh/lvh` según corresponda; frame previo al video no es negro (póster o color de fondo).
- [ ] Layout móvil verificado a 375–412 px: sin recortes de ruby/saltos de línea raros (la falla de Caps y el "cultures andcountries" de KOKUYO).
- [ ] Hovers sin equivalente táctil tienen alternativa o se omiten; gestos nativos no se rompen.
- [ ] Prueba real en dispositivo (la captura del emulador no basta: Oryzo marca el gesto táctil como [P]).

---

## 10. Anti-patrones y riesgos

### Rendimiento
- **Videos pesados sin presupuesto:** KOKUYO ≈23.9 MB únicos en 3 secciones. Mitiga con un solo video a la vez, variantes móviles verticales, póster y Range 206.
- **Terceros que dominan:** KOKUYO ≈430 requests, Marketo ≈534 KB, trackers que retrasan DCL a ≈5.7 s. Carga diferida y `preconnect` selectivo.
- **Iframe de video sin facade** (Caps): ~1 MB de player por una sección.
- **`srcset` sin `sizes`** (Caps): se baja la 2492w para un elemento de 630 px (378 KB por foto).
- **Bundle monolítico + preloader largo** (Oryzo: 1.1 MB de JS, 15 MB, `load` 6.6 s). Solo se justifica si hay match-cut; en Intel HD 620 corre a ≈12 fps.
- **Miles de escrituras de estilo inline por carácter** (Oryzo: ~10 000 mutaciones, 1 482 `filter:blur`). Mitigado con `visibility:hidden` fuera de rango y caché de rects; sin eso, jank.
- **Videos de galería pedidos temprano** aunque la sección esté a 12 000 px (Oryzo, [P]).

### Accesibilidad
- **Texto blanco sobre ilustración sin scrim** (KOKUYO, 1.41–1.69:1) y end card blanco que borra el copy.
- **Scroll-snap obligatorio** que atrapa teclado o rueda (KOKUYO); en Oryzo el scroll propio exige `touch-action:none`.
- **H1 vacío en el HTML** que se llena por JS (Caps): crawlers y lectores ven un H1 vacío, y el lector anuncia el texto paso a paso.
- **Sin `prefers-reduced-motion`** (Caps, Oryzo). KOKUYO lo resuelve con switch + `_motionreduced`.
- **Zoom bloqueado** (`user-scalable=no`, Oryzo, falla WCAG 1.4.4) y texto de 6.4–9.6 px.
- **Botón de menú como `div`** sin rol ni foco (Oryzo); 17 de 18 imágenes sin `alt`; sin `:focus`.
- **Ornamento tipográfico dentro del H1** que se desalinea: ruby partido en 2 renglones en móvil (Caps).
- **`aria-label` en otro idioma** (KOKUYO: japonés en sitio EN).
- **Header clonado por slide** (KOKUYO: 4 logos y 4 botones de menú en el árbol sin `inert`).
- **Texto 3D en WebGL que el DOM no expone** (Oryzo: la palabra "sustainability" es geometría y el `h2` está `visibility:hidden`).
- **Animación de fondo infinita sin pausa** (dial de Caps, chips de color de KOKUYO, caret).

### Móvil
- **Frame negro antes del primer frame de video** (KOKUYO móvil) aunque el CSS dice `#EEEEEE`.
- **Escala proporcional sin piso** (KOKUYO: a 768 px el layout queda al 53 %; Oryzo: nav a 6.4 px).
- **Salto de titular en el breakpoint** (KOKUYO: ≈66 px a 767 y 24 px a 768).
- **Recarga de página (`location.reload()`) al cruzar 768 px** (KOKUYO, página interna).
- **Saltos `<br class="pc">`** que dejan palabras pegadas ("cultures andcountries").
- **Gestos que dependen de hover** (mano, props, `TRY TO HOVER HAND` en Oryzo): se eliminan en móvil; asegúrate de que el mensaje sobrevive.
- **Giroscopio que pide permiso en iOS** (Oryzo): define un fallback.

### Producto y contenido
- **Humor en la decoración:** rompe la credibilidad de la gramática corporativa.
- **Banner de cookies de tercero fuera del sistema** (KOKUYO).
- **Erratas literales** ("Choose you own", "stardout"): si son chiste, que sea deliberado; si no, es descuido de QA.
- **Metadatos de plantilla:** manifest de Oryzo con "MyWebSite" y `#ffffff`; `og:title` "Global Top" (KOKUYO).
- **Sin sitemap/robots** (Caps devuelve 404) o con un solo URL (Oryzo): riesgo SEO si la pieza debe ser indexable.
- **Mucho contenido solo en WebGL** (Oryzo): invisible para SEO y lectores.

---

## 11. Patrones reutilizables (IDs de la sección 16) más relevantes

> Los IDs son los de las secciones 16 de cada análisis. Se indica dónde se ve mejor.

### Estructura y layout
| ID | Dónde verlo mejor |
|---|---|
| `hero-secciones-sticky-apiladas` | [KOKUYO §3.1–3.3 y §8.2](./kokuyo.md#82-scroll) |
| `grid-editorial-columnas` (mosaico bento / 12 col / 16 col) | [KOKUYO §3.4](./kokuyo.md#3-recorrido-de-la-home-sección-por-sección), [Caps §4](./google-caps.md#4-layout-grid-y-espaciado), [Oryzo §4](./oryzo.md#4-layout-grid-y-espaciado) |
| `tarjeta-chaflan-54` | [KOKUYO §3.4 y §9.7](./kokuyo.md#9-componentes-inventario-y-especificaciones) |
| `escala-rem-liquida` | [KOKUYO §4](./kokuyo.md#4-layout-grid-y-espaciado) |
| `sistema-unidad-pantalla-fluida` | [Oryzo §5.2](./oryzo.md#5-tipografía) |
| `cambio-color-fondo-scroll` | [Caps §3.7–3.8](./google-caps.md#3-recorrido-de-la-home-sección-por-sección) (cortes duros), [Oryzo §3.12](./oryzo.md#3-recorrido-de-la-home-sección-por-sección) (animado) |
| `specs-dl-sin-tabla` | [Caps §3.7](./google-caps.md#3-recorrido-de-la-home-sección-por-sección) |
| `breadcrumb-footer`, `lista-indice-proyectos` | [KOKUYO §3.5–3.6](./kokuyo.md#3-recorrido-de-la-home-sección-por-sección) |
| `lista-versiones-archivo` | [Caps §3.10](./google-caps.md#3-recorrido-de-la-home-sección-por-sección) |

### Hero e intro
| ID | Dónde verlo mejor |
|---|---|
| `hero-tipografia-que-se-escribe-con-caret` | [Caps §3.1 y §8.1](./google-caps.md#81-preloader-e-intro-timeline) |
| `intro-boot-retro` (typewriter de IME) | [Caps §8.1](./google-caps.md#81-preloader-e-intro-timeline) |
| `estados-por-foto-swap` | [Caps §3.1](./google-caps.md#3-recorrido-de-la-home-sección-por-sección) |
| `preloader-logo-reveal` / `preloader-match-cut-3d` / `preloader-barra-progreso` | [Oryzo §8.1](./oryzo.md#81-preloader-e-intro-timeline) |
| `video-hero-autoplay` | [KOKUYO §3.1 y §7](./kokuyo.md#7-imagen-iconografía-3d-y-medios) |
| `ilustracion-popup-video` | [KOKUYO §7](./kokuyo.md#7-imagen-iconografía-3d-y-medios) |
| `hero-3d-interactivo` | [Oryzo §3.2](./oryzo.md#3-recorrido-de-la-home-sección-por-sección) |
| `header-logo-acoplable` | [Oryzo §8.2](./oryzo.md#82-scroll) |

### Scroll y escenas
| ID | Dónde verlo mejor |
|---|---|
| `scroll-snap-condicional` | [KOKUYO §8.2](./kokuyo.md#82-scroll) |
| `header-auto-ocultable` | [Caps §8.2](./google-caps.md#82-scroll), [KOKUYO §8.2](./kokuyo.md#82-scroll) |
| `smooth-scroll-custom` | [Oryzo §8.2](./oryzo.md#82-scroll), [KOKUYO §8.2](./kokuyo.md#82-scroll) (`slideTo`) |
| `seccion-pinned-scrub`, `escena-3d-scroll-driven`, `animacion-baked-por-scroll` | [Oryzo §8.2 y §8.7](./oryzo.md#82-scroll) |
| `scroll-horizontal-pinned`, `galeria-pasos-casi-snap` | [Oryzo §3.6 y §3.16](./oryzo.md#3-recorrido-de-la-home-sección-por-sección) |
| `lottie-scrub-scroll`, `scrollytelling-editorial` | [KOKUYO §11.1](./kokuyo.md#11-páginas-interiores) |

### Reveals y texto
| ID | Dónde verlo mejor |
|---|---|
| `reveal-stop-motion-autostepin` | [KOKUYO §8.3](./kokuyo.md#83-reveals-y-animaciones-de-entrada) |
| `reveal-diagonal-mask-54` | [KOKUYO §8.3](./kokuyo.md#83-reveals-y-animaciones-de-entrada) |
| `reveal-letras-stagger` | [Oryzo §8.3](./oryzo.md#83-reveals-y-animaciones-de-entrada) (blur por carácter), [Caps §8.1](./google-caps.md#81-preloader-e-intro-timeline) (variante por pasos) |
| `reveal-lineas-splittext`, `reveal-tecleo-opacidad` | [Oryzo §8.3](./oryzo.md#83-reveals-y-animaciones-de-entrada) |
| `footer-generativo-rayas` | [KOKUYO §8.3d](./kokuyo.md#83-reveals-y-animaciones-de-entrada) |
| `linea-punteada-dashline` | [Oryzo §6.4 y §9](./oryzo.md#6-color-superficies-y-texturas) |
| `tabla-reviews-foco-centro`, `contador-odometro` | [Oryzo §3.15 y §3.7](./oryzo.md#3-recorrido-de-la-home-sección-por-sección) |
| `dial-svg-rotatorio-vivo` | [Caps §3.4 y §8.3](./google-caps.md#83-reveals-y-animaciones-de-entrada) |
| `contador-numerico` | [KOKUYO §8.2](./kokuyo.md#82-scroll) |

### Hovers y micro
| ID | Dónde verlo mejor |
|---|---|
| `hover-opacidad-instantanea`, `hover-boton-relleno` | [KOKUYO §8.4](./kokuyo.md#84-hovers-y-micro-interacciones) |
| `flecha-cta-reentrante`, `boton-slash-estirable`, `color-tips-paleta` | [KOKUYO §8.3c y §8.4](./kokuyo.md#84-hovers-y-micro-interacciones) |
| `hover-texto-rueda` (flipper) | [Oryzo §8.4](./oryzo.md#84-hovers-y-micro-interacciones) |
| `boton-pill-material` | [Caps §8.4](./google-caps.md#84-hovers-y-micro-interacciones) |
| `acordeon-waapi-altura` | [KOKUYO §8.4](./kokuyo.md#84-hovers-y-micro-interacciones) |
| `cursor-con-etiqueta` | [Oryzo §8.5](./oryzo.md#85-cursor) |

### Navegación, accesibilidad y sistema
| ID | Dónde verlo mejor |
|---|---|
| `menu-overlay-fullscreen` | [KOKUYO §9.4](./kokuyo.md#9-componentes-inventario-y-especificaciones), [Oryzo §9.3](./oryzo.md#9-componentes-inventario-y-especificaciones) |
| `toggle-movimiento-reducido` | [KOKUYO §9.5 y §13](./kokuyo.md#13-rendimiento-accesibilidad-y-seo) |
| `keycolor-por-pagina` | [KOKUYO §6](./kokuyo.md#6-color-superficies-y-texturas) |
| `trim-leading-cap-lh`, `tipografia-suiza-helvetica` | [KOKUYO §5](./kokuyo.md#5-tipografía) |
| `tipografia-display-gigante` | [Caps §5](./google-caps.md#5-tipografía), [Oryzo §5.3](./oryzo.md#5-tipografía) |
| `texto-japones-cortes-por-frase`, `texto-furigana-ruby-juego` | [Caps §5](./google-caps.md#5-tipografía) |
| `descarga-a-medida-de-pantalla` | [Caps §3.5](./google-caps.md#3-recorrido-de-la-home-sección-por-sección) |

### Narrativa de campaña
| ID | Dónde verlo mejor |
|---|---|
| `producto-falso-con-gramatica-real` | [Caps §1 y §3](./google-caps.md#1-concepto-dirección-de-arte-y-voz) |
| `parodia-producto-ia`, `footer-revelacion-cta` | [Oryzo §1 y §3.21](./oryzo.md#1-concepto-dirección-de-arte-y-voz) |
| `case-study-plantilla` (anuncio social) | [Oryzo §3.16](./oryzo.md#3-recorrido-de-la-home-sección-por-sección) |

### WebGL (solo nivel 3)
`gaussian-splats-escena`, `texto-msdf-3d`, `vidrio-esmerilado-webgl`, `glow-borde-apple-intelligence`, `vista-termica-barrido`, `postprocesado-bloom-bokeh`, `efecto-dithering`, `particulas`, `rive-ilustracion-loop`, todos en [Oryzo §8.7 y §16](./oryzo.md#16-patrones-reutilizables-para-skills).

### A evitar (como referencia negativa)
`banner-cookies-custom` ([KOKUYO §3.8](./kokuyo.md#3-recorrido-de-la-home-sección-por-sección)): banner de tercero fuera del sistema.

---

## Apéndice A. Snippets originales de técnicas

> Ilustran las técnicas, con valores tomados de los análisis. No son código de los sitios. Ajusta nombres y unidades a tu proyecto.

### A.1 Typewriter con pasos de significado y caret (patrón Caps)

```html
<h1 class="type" aria-label="Escribir es una aventura"></h1>
```

```css
.type { font-size: min(12vw, 10vh); font-weight: 300; line-height: 1.444; }
/* El pseudo-elemento reserva la altura aunque el H1 esté vacío */
.type::after {
  content: ""; display: inline-block; width: 2px; height: 1em;
  background: currentColor; animation: blink 1s steps(1) infinite;
}
@keyframes blink { 0%, 100% { opacity: 0 } 50% { opacity: 1 } }
@media (prefers-reduced-motion: reduce) { .type::after { animation: none } }
```

```js
// [texto mostrado, ms que permanece]; pausas largas en los límites de significado
const pasos = [["Es", 200], ["Escri", 200], ["Escribir", 500], ["Escribir es una aventura.", 200]];
const el = document.querySelector(".type");
const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
function correr(i = 0) {
  if (i >= pasos.length) return;
  el.textContent = pasos[i][0];           // reemplaza, no concatena
  setTimeout(() => correr(i + 1), pasos[i][1]);
}
reducido ? (el.textContent = pasos.at(-1)[0]) : correr();
```

### A.2 Asentarse en stop-motion (patrón KOKUYO `reveal-stop-motion-autostepin`)

```js
// Cada elemento llega desplazado/rotado y se asienta en 2-4 saltos duros de 120 ms
function stopMotion(el) {
  const n = 2 + Math.floor(Math.random() * 3);
  const pasos = Array.from({ length: n }, (_, k) => ({
    x: (Math.random() - .5) * 30 * (k + 1) * .35,
    y: (Math.random() * 20 + 10) * (k + 1) * .35,   // sesgo hacia abajo
    r: (Math.random() - .5) * 8 * (k + 1) * .4,
  }));
  const poner = (p) => el.style.transform = p ? `translate3d(${p.x}px,${p.y}px,0) rotate(${p.r}deg)` : "";
  poner(pasos[n - 1]);                            // visible de inmediato, solo desplazado
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    let k = n - 2;
    const t = setInterval(() => {
      if (k < 0) { clearInterval(t); poner(null); return; }
      poner(pasos[k--]);
    }, 120);                                      // sin easing
  });
  io.observe(el);
}
```

### A.3 Tarjeta con chaflán a 54° y escala líquida (patrón KOKUYO)

```css
html { font-size: min(1.5px, calc(100vw / 1440 * 1px / 1px)); } /* 1rem = 1px de diseño a 1440 */
@media (max-width: 767px) { html { font-size: calc(100vw / 408); } }

.tarjeta {
  --bevelW: 32rem;
  --bevelH: calc(tan(54deg) * var(--bevelW));      /* ≈ 44 px */
  background: var(--keycolor);
  clip-path: polygon(0 0, 100% 0,
                     100% calc(100% - var(--bevelH)),
                     calc(100% - var(--bevelW)) 100%, 0 100%);
}
.tarjeta:hover { /* instantáneo: sin transition */
  background: oklch(from var(--keycolor) calc(l - .02) calc(c * 1.02) h);
}
```

### A.4 Título por carácter, blur y scroll reversible (patrón Oryzo, sin dependencias)

```js
// Progreso r de 0 a 1 de una ventana de scroll; cada char k de N entra en [k/N*.7, k/N*.7 + .3]
const expoOut = t => t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
const chars = [...document.querySelectorAll(".titulo .c")];   // texto ya partido (aria-hidden)
function pintar(r) {
  chars.forEach((c, k) => {
    const ini = (k / chars.length) * .7;
    const t = Math.min(1, Math.max(0, (r - ini) / .3));
    const e = expoOut(t);
    c.style.opacity = e;
    c.style.transform = `translateX(${(1 - e) * .25}ex)`;
    c.style.filter = `blur(${(1 - e) * .1}em)`;
  });
}
// Llamar pintar(r) desde un único rAF que calcula r = (scrollY + vh - top) / vh
```

### A.5 Pila de secciones sticky con snap condicional (patrón KOKUYO)

```css
.pila > section {
  position: sticky; top: 0;
  height: calc(100lvh - 48px);          /* asoma una franja del siguiente slide */
  clip-path: inset(0);                  /* recorta también hijos fixed */
}
:root.snap { scroll-snap-type: y mandatory; scroll-snap-stop: always; }
:root.snap:has(dialog[open]) { scroll-snap-type: none; }
```

```js
const alto = document.querySelector(".pila > section").offsetHeight, n = 3;
addEventListener("scroll", () => {
  const dentro = scrollY > 0 && scrollY <= alto * (n - 1);
  document.documentElement.classList.toggle("snap", dentro);   // solo existe dentro de la pila
}, { passive: true });
```

### A.6 Switch de animaciones con persistencia (patrón KOKUYO `toggle-movimiento-reducido`)

```js
const clave = "motionreduced";
const sistema = matchMedia("(prefers-reduced-motion: reduce)").matches;
let guardado = null; try { guardado = localStorage.getItem(clave); } catch {}
const reducido = guardado === null ? sistema : guardado === "1";
document.body.classList.toggle("motionreduced", reducido);
// El switch: <button role="switch" aria-checked="…">Site animations</button>
// Con reducido: sin transform en reveals, video.pause(), scroll nativo, Lottie al último frame
```

---

## Apéndice B. Mapa de fuentes

- KOKUYO: [./kokuyo.md](./kokuyo.md) (14 recetas en §14, tokens en §15, patrones en §16).
- Google Caps: [./google-caps.md](./google-caps.md) (recetas en §14, tokens en §15, patrones en §16).
- Oryzo: [./oryzo.md](./oryzo.md) (recetas en §14, tokens en §15, patrones en §16).

**Limitaciones heredadas de los análisis (para no sobreafirmar).**
- KOKUYO: el scroll automático desktop no avanzó por el `scroll-snap`; lo de debajo del hero viene de sondeos. El autor/estudio y el comportamiento de la rueda en navegador real están **no verificados**.
- Caps: agencia y fotógrafo **[NV]**; HEX de la tecla y de las gorras solo por estimación visual; la navegación real a otra campaña no se capturó.
- Oryzo: capturado a ~12 fps, así que los tiempos observados son ≈2× más lentos que los nominales del código; comportamiento táctil real del 3D sin comprobar en dispositivo **[P]**.
