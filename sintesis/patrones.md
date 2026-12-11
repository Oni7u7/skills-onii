# Índice maestro de patrones (catálogo de bloques)

> Síntesis transversal de los 14 análisis de `../analisis/`. Junta los IDs de la sección 16 de cada análisis, unifica sinónimos y deja, por patrón: definición, sitios que lo usan (con enlace a la sección exacta), variantes, parámetros reales, dependencias, dificultad y cuándo **no** usarlo. Este archivo es el catálogo de "bloques" desde el que se arman las skills de diseño.

## Contenido

0. Cómo leer este documento
1. Decisiones de unificación (sinónimos y desdoblamientos)
2. Cobertura: sitio × familia y enlaces a la §16 de cada análisis
3. Preloader e intro · 4. Scroll · 5. Reveal · 6. Hover · 7. Cursor y gesto · 8. Transición de página · 9. Navegación y cromo
10. Layout · 11. Tipografía · 12. Color y tema · 13. WebGL, 3D y shaders · 14. Sonido · 15. Contenido y narrativa
16. Componentes de UI · 17. Rendimiento, accesibilidad y robustez
18. Cómo combinar bloques (recetas por tipo de proyecto)
19. Utilidades transversales (snippets originales)
20. Índice alfabético de IDs (autogenerado)
21. Huecos, advertencias y límites de esta síntesis

## 0. Cómo leer este documento

**Convenciones**

- Cada patrón es una ficha con encabezado `#### `id-kebab-case`` (el ID canónico). Si en los análisis el mismo patrón tiene otro ID, aparece como *Alias* en la ficha y en la tabla de unificación de la sección 1.
- **Sitios** enlaza a la sección del análisis donde se describe la familia del patrón (`§8.2` = Scroll, `§8.4` = Hovers, `§9` = Componentes, etc.). El registro literal del patrón en cada sitio vive en su `§16`; para no repetir 14 enlaces por ficha, la sección 2 da el enlace a la `§16` de cada análisis.
- **Parámetros** son valores medidos o leídos en los análisis (duraciones, easings, tamaños, HEX), con el sitio de origen entre paréntesis cuando el valor viene de uno solo. Nada es "recomendado" por la síntesis salvo que lleve la marca **[S]**.
- **Dificultad** va de 1/5 (CSS puro, una tarde) a 5/5 (motor propio, shaders, pipeline de assets).
- **No usarlo si** mezcla las advertencias que traen los análisis (accesibilidad, rendimiento, riesgos documentados) con criterio de la síntesis, marcado **[S]**.
- Si un análisis registró un patrón como *no aplica* en su sitio, ese sitio no se lista como fuente.
- Los datos de cada ficha salen de la `§16` de los análisis y de las secciones enlazadas; lo que un análisis marca como inferido `[P]` sigue siendo inferido aquí.
- Los snippets (sección 19) son originales, no código de los sitios.

**Siglas de sitios** (los enlaces de las fichas usan estos nombres)

| Sigla | Sitio | Tipo | Análisis | Complejidad |
|---|---|---|---|---|
| Locomotive | Locomotive | estudio | [locomotive.md](../analisis/01-estudios-agencias/locomotive.md) | 4/5 |
| Junni | JUNNI | estudio | [junni.md](../analisis/01-estudios-agencias/junni.md) | 4/5 |
| Shader | SHADER | estudio | [shader.md](../analisis/01-estudios-agencias/shader.md) | 5/5 |
| Unseen | Unseen | estudio | [unseen.md](../analisis/01-estudios-agencias/unseen.md) | 5/5 |
| Utsubo | Utsubo | estudio | [utsubo.md](../analisis/01-estudios-agencias/utsubo.md) | 5/5 |
| Homunculus | Homunculus | experiencia | [homunculus.md](../analisis/01-estudios-agencias/homunculus.md) | 5/5 |
| Oryzo | Oryzo | lanzamiento de producto | [oryzo.md](../analisis/02-producto-marca-campana/oryzo.md) | 5/5 |
| GCaps | Google Caps | campaña | [google-caps.md](../analisis/02-producto-marca-campana/google-caps.md) | 2/5 |
| Kokuyo | KOKUYO | marca corporativa | [kokuyo.md](../analisis/02-producto-marca-campana/kokuyo.md) | 3/5 |
| p5aholic | p5aholic experiments | laboratorio | [p5aholic-experiments.md](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) | 4/5 |
| SBS | SBS Storyline | experiencia | [sbs-storyline.md](../analisis/03-laboratorios-experiencias/sbs-storyline.md) | 5/5 |
| SummerAft | Summer Afternoon | experiencia | [summer-afternoon.md](../analisis/03-laboratorios-experiencias/summer-afternoon.md) | 5/5 |
| GGouessan | Guillaume Gouessan | portafolio | [guillaumegouessan.md](../analisis/04-portafolios-creativos/guillaumegouessan.md) | 4/5 |
| TaoTajima | Tao Tajima | portafolio | [taotajima.md](../analisis/04-portafolios-creativos/taotajima.md) | 4/5 |

**Stack por sitio (para leer la columna "Dependencias")**

| Sitio | Stack declarado en el análisis |
|---|---|
| Locomotive | Twig + Barba 2.9.7, Locomotive Scroll v5 sobre Lenis 1.1.9, GSAP 3.14.2 + SplitText/ScrambleText, three.js r165, Vue 3 (parcial), Swiper |
| Junni | Astro (+1 isla React), Swup 4.7.0, Lenis 1.1.8, GSAP 3.12.5 + ScrollTrigger, three.js r162, lottie-web 5.12.2, Matter.js (404) |
| Shader | Next.js 16.2.1, React 19, three.js r186 WebGPURenderer (fallback WebGL2) + TSL, R3F, @pmndrs/uikit, Lenis 1.3.3 + Lenis Snap, Motion 12, Zustand, hls.js + Mux |
| Unseen | WordPress + tema propio, Highway.js 2.2.0, GSAP 3.6.0 + ScrollTrigger + CustomEase + SplitText, ASScroll, three.js r143, troika-three-text, Howler |
| Utsubo | Astro, three.js r186 (TSL, WebGPURenderer con fallback), Worker + OffscreenCanvas + Comlink, Lenis, GSAP 3.12.5 (mínimo), Taxi.js, Howler 2.2.4, detect-gpu, KTX2/Draco/Meshopt |
| Homunculus | JS vanilla (bundle único), three.js r168 (39 shaders propios, ~7 RT), GSAP 3.15.0 core, Howler 2.2.3 + AnalyserNode |
| Oryzo | Astro SSG, motor propio de Lusion, three.js r178 modificado (99 shaders), Gaussian splats `.sog`, GSAP SplitText 3.14.2 standalone, Rive 2.37.0 |
| GCaps | HTML estático, CSS propio 17.8 KB + Glue, JS vanilla 10.5 KB sin dependencias |
| Kokuyo | Drupal 11, ES modules nativos sin bundler, CSS con rem líquido/OKLCH/`@property`, 5 MP4, lottie-web 5.13.0 (una página) |
| p5aholic | Nuxt 2 / Vue 2 + Vuex, three.js r136, GSAP 3.9.1 core + CustomEase, scroll virtual propio, simplex-noise, ua-parser-js |
| SBS | CRA, React 16, react-three-fiber 4.2.17, three.js r116, postprocessing (efectos propios), troika-three-text, react-spring, MobX, chance.js |
| SummerAft | Vite, Svelte 3, three.js r148 con framework propio, GSAP 3.11.3 + CustomEase, postprocessing pmndrs 6.29.2, 43 ShaderMaterial propios |
| GGouessan | HTML estático, JS vanilla ES5 + webpack 4, GSAP 3.2.6 + ScrollToPlugin + MotionPathPlugin, three.js r118, FakeScroll propio, Blender |
| TaoTajima | TypeScript + webpack 3, three.js r86dev (RawShaderMaterial), GSAP/TweenMax 1.19.1, Vimeo Player 2.2.0, scroll virtual propio |

## 1. Decisiones de unificación (sinónimos y desdoblamientos)

Los 14 análisis registran, entre todos, 407 entradas en su §16 (202 IDs distintos); muchos se repiten con matices y otros son el mismo patrón con otro nombre. Reglas que se aplicaron:

1. **Mismo mecanismo, distinto ID** → se deja un ID canónico y los demás pasan a *Alias*.
2. **Mismo ID, mecanismos distintos** → se desdobla en IDs distintos cuando cambia la técnica de fondo (por ejemplo `intro-boot-retro` significaba "estética de terminal" en unos sitios y "puerta para activar audio" en otros).
3. **Variante** (mismo concepto, distinta implementación) → se mantiene en la misma ficha como variante, con su sitio de origen.
4. **Antipatrón o "no aplica"** → se queda como nota en la sección 21 o en el campo *No usarlo si*; no se promueve a patrón.

| ID canónico | Alias / IDs absorbidos (sitio) | Criterio |
|---|---|---|
| `puerta-entrada-audio` | `intro-boot-retro` en su acepción de gate de audio (Homunculus, Unseen); `puerta-entrada-audio` (Utsubo) | Mismo mecanismo: gesto del usuario que desbloquea audio |
| `intro-boot-retro` | solo la acepción estética de terminal/BIOS (Locomotive, Shader); adaptación IME en GCaps pasa a `hero-tipografia-que-se-escribe-con-caret` | Se desdobla; queda solo "pantalla de arranque retro" |
| `preloader-logo-reveal` | `preloader-match-cut-3d` (Oryzo) como variante; spinner + título (SummerAft); línea que abre banda (TaoTajima); ventana negra que gira (SBS) | Mismo rol: marca/forma que abre la escena |
| `cambio-color-fondo-scroll` | `persianas-cambio-color` (Junni, el propio análisis lo declara equivalente); `selector-tema-color-webgl` (p5aholic), `tema-ola-radial-shader` (GGouessan), `header-estado-claro-oscuro` (TaoTajima) como variantes de *cómo* cambia el color | Un solo patrón "el tema cambia" con 4 disparadores (scroll, ruta, UI, estado) |
| `escena-3d-scroll-driven` | `animacion-baked-por-scroll` (Oryzo), `rodillo-3d-proyectos` (Junni, variante declarada) | Mismo principio: un `progress` gobierna cámara/objetos |
| `smooth-scroll-lenis` / `smooth-scroll-custom` | ASScroll (Unseen), FakeScroll (GGouessan), wheel interceptada (Oryzo, p5aholic, TaoTajima), `slideTo` (Kokuyo) | Dos IDs: librería vs. implementación propia |
| `scroll-virtual-webgl` | scroll como cámara (SBS), carrusel con física de impulsos (TaoTajima) | Mismo principio: el scroll no mueve el DOM, mueve un estado |
| `hover-boton-relleno` | `flip-boton-3d` (Junni, variante declarada) | Variante de entrada del relleno |
| `lista-indice-proyectos` | `hover-fila-clip-path` (Junni, variante declarada) | Variante de hover de fila |
| `hover-imagen-flotante-lista` | `hover-push-roll-lista` (GGouessan) como variante; `hover-distorsion-webgl` (Homunculus, TaoTajima) se mantiene separado por ser shader | Imagen que aparece al pasar sobre una fila |
| `reveal-imagen-clip-path` | `reveal-imagen-mascara` (Junni, variante declarada), `reveal-diagonal-mask-54` (Kokuyo) como variante | Máscara que descubre la imagen |
| `reveal-imagen-escala` | desdoblado en variantes: despixelado (Locomotive), peel WebGL (Unseen), papel apilado (SummerAft) | El ID agrupaba tres técnicas distintas |
| `rail-vertical-rotado` | `texto-vertical-japones` (cuando no hay japonés: Homunculus, Junni, GGouessan) y `texto-vertical-rotado` (p5aholic) | Mismo recurso CSS; `writing-mode` solo si es vertical de verdad (Kokuyo) |
| `footer-tipografia-gigante` | `footer-revelado-sticky` (Junni, variante declarada), `footer-revelacion-cta` (Oryzo) | Footer como cierre dramático |
| `shader-grano` | `grano-papel-overlay` (Junni, equivalente declarado en CSS) | Mismo efecto, dos implementaciones (GL / DOM) |
| `degradacion-por-gpu` | `dpr-adaptativo` (SummerAft) como variante dinámica | Mismo objetivo: adaptar calidad |
| `cambio-de-mundo-3d` | `canvas-render-target-quad` (p5aholic) | Varias escenas a RT + quad compositor |
| `voz-audio-reactiva` | `reproductor-audio-webaudio` (SBS) | AnalyserNode → visual |
| `producto-falso-con-gramatica-real` | `parodia-producto-ia` (Oryzo) | Lanzamiento falso con estructura real |
| `sistema-unidad-pantalla-fluida` | `escala-rem-liquida` (Kokuyo) | Toda medida es múltiplo de una unidad fluida |
| `reveal-letras-stagger` | `reveal-tecleo-opacidad` (Oryzo) como variante (solo opacidad) | Reveal por carácter |
| `hero-secciones-sticky-apiladas` | `scroll-snap-condicional` se mantiene aparte (es el mecanismo de snap) | Se enlazan entre sí |
| `contador-numerico` | `contador-odometro` (Oryzo), `contador-coleccionables` (SummerAft) | Un número que cambia con el progreso |
| `lottie-scrub-scroll` | `mascota-lottie-scrub` (Junni, alias parcial) | Lottie atado al scroll o a un evento |
| `navegacion-por-emocion` | `navegacion-por-emoción` (SBS) | Solo se normaliza la tilde del ID a ASCII |
| `tipografia-display-gigante` | `tipografia-suiza-helvetica`, `tipografia-unica-un-peso`, `tipografia-ficha-sobria` se mantienen aparte (son sistemas opuestos: sobrios) | Familia "sistemas tipográficos" |

> Decisión de dejar aparte, aunque se parezcan: `hover-opacidad-instantanea` (Kokuyo) no es variante de `hover-boton-relleno`; es su opuesto deliberado (sin transición).

## 2. Cobertura: sitio × familia

Número de fichas de cada familia en las que aparece cada sitio como fuente (tras unificar; los "no aplica" no cuentan). El número no mide calidad, mide **dónde se estudió ese patrón**: sirve para saber de qué sitio sacar la mejor referencia.

| Sitio | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Locomotive | 3 | 4 | 3 | 3 | 1 | 2 | 2 | 4 | 2 | 1 | 7 | 1 | · | 1 | · | 34 |
| Junni | 1 | 5 | 5 | 2 | 3 | 2 | 3 | 4 | 2 | 1 | 1 | · | 1 | 2 | · | 32 |
| Shader | 2 | 5 | · | 1 | 2 | 1 | · | 3 | 1 | 1 | 11 | · | 1 | 2 | · | 30 |
| Unseen | 3 | 4 | 3 | 2 | 4 | 3 | 2 | 2 | 1 | · | 8 | 2 | · | 1 | · | 35 |
| Utsubo | 4 | 4 | 1 | 2 | 2 | 1 | 3 | · | 1 | 1 | 6 | 2 | 1 | · | · | 28 |
| Homunculus | 3 | 3 | 1 | 3 | 3 | 2 | 2 | 4 | 1 | · | 9 | 3 | · | 1 | 1 | 36 |
| Oryzo | 2 | 5 | 2 | 2 | 1 | · | 3 | 4 | 2 | 1 | 9 | · | 4 | 2 | · | 37 |
| GCaps | · | · | 1 | · | · | · | 1 | 2 | 4 | 1 | · | · | 1 | 8 | · | 18 |
| Kokuyo | · | 3 | 2 | 3 | · | · | 4 | 6 | 2 | 2 | 1 | · | 5 | 3 | 1 | 32 |
| p5aholic | 1 | 3 | 2 | 1 | 3 | 1 | 2 | 2 | 2 | 1 | 5 | · | · | · | 1 | 24 |
| SBS | 1 | 1 | 2 | 1 | 3 | · | 3 | 1 | 1 | · | 5 | 1 | 1 | · | · | 20 |
| SummerAft | 1 | 1 | 1 | 1 | 2 | 1 | 1 | · | 1 | · | 9 | 2 | 1 | 1 | · | 22 |
| GGouessan | 2 | 3 | 1 | 1 | 1 | · | 1 | 1 | 1 | 2 | 6 | · | · | 1 | · | 20 |
| TaoTajima | 2 | 3 | · | 6 | · | 2 | 3 | 2 | 3 | 1 | 4 | · | · | 1 | · | 27 |

Columnas = número de familia: **3** Preloader e intro · **4** Scroll · **5** Reveal · **6** Hover · **7** Cursor y gesto · **8** Transición de página · **9** Navegación y cromo · **10** Layout · **11** Tipografía · **12** Color y tema · **13** WebGL, 3D y shaders · **14** Sonido · **15** Contenido y narrativa · **16** Componentes de UI · **17** Rendimiento, accesibilidad y robustez.

**Enlace al registro §16 de cada análisis (fuente de los IDs):** [Locomotive](../analisis/01-estudios-agencias/locomotive.md#16-patrones-reutilizables-para-skills) · [Junni](../analisis/01-estudios-agencias/junni.md#16-patrones-reutilizables-para-skills) · [Shader](../analisis/01-estudios-agencias/shader.md#16-patrones-reutilizables-para-skills) · [Unseen](../analisis/01-estudios-agencias/unseen.md#16-patrones-reutilizables-para-skills) · [Utsubo](../analisis/01-estudios-agencias/utsubo.md#16-patrones-reutilizables-para-skills) · [Homunculus](../analisis/01-estudios-agencias/homunculus.md#16-patrones-reutilizables-para-skills) · [Oryzo](../analisis/02-producto-marca-campana/oryzo.md#16-patrones-reutilizables-para-skills) · [GCaps](../analisis/02-producto-marca-campana/google-caps.md#16-patrones-reutilizables-para-skills) · [Kokuyo](../analisis/02-producto-marca-campana/kokuyo.md#16-patrones-reutilizables-para-skills) · [p5aholic](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md#16-patrones-reutilizables-para-skills) · [SBS](../analisis/03-laboratorios-experiencias/sbs-storyline.md#16-patrones-reutilizables-para-skills) · [SummerAft](../analisis/03-laboratorios-experiencias/summer-afternoon.md#16-patrones-reutilizables-para-skills) · [GGouessan](../analisis/04-portafolios-creativos/guillaumegouessan.md#16-patrones-reutilizables-para-skills) · [TaoTajima](../analisis/04-portafolios-creativos/taotajima.md#16-patrones-reutilizables-para-skills)


## 3. Preloader e intro

La entrada es donde cada sitio declara su voz. Hay tres escuelas: **carga honesta** (barra o contador atados a progreso real: Shader, Unseen, Utsubo, Oryzo), **carga teatral** (animación fija que dura lo que dura: Locomotive, SummerAft, p5aholic) y **puerta de gesto** (el usuario entra pulsando, lo que además desbloquea el audio: Homunculus, Unseen, Utsubo).

| Patrón | Atada a progreso real | Duración típica | Desbloquea audio | Sitios |
|---|---|---|---|---|
| `preloader-barra-progreso` | sí (excepto p5aholic) | mín. 1 s en Oryzo y p5aholic | no | [Homunculus §8.1](../analisis/01-estudios-agencias/homunculus.md#81-preloader-e-intro-timeline) [Shader §8.1](../analisis/01-estudios-agencias/shader.md#81-preloader-e-intro-timeline) [Unseen §8.1](../analisis/01-estudios-agencias/unseen.md#81-preloader-e-intro-timeline) [GGouessan §8.1](../analisis/04-portafolios-creativos/guillaumegouessan.md#81-preloader-e-intro-timeline) [p5aholic §8.1](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md#81-preloader-e-intro-timeline) [TaoTajima §8.1](../analisis/04-portafolios-creativos/taotajima.md#81-preloader-e-intro-timeline) [Oryzo §8.1](../analisis/02-producto-marca-campana/oryzo.md#81-preloader-e-intro-timeline) |
| `preloader-contador` | sí | hasta que `renderedReady` | no | [Utsubo §8.1](../analisis/01-estudios-agencias/utsubo.md#81-preloader-e-intro-timeline) |
| `preloader-logo-reveal` | casi siempre no | 1–4 s | no | [Locomotive §8.1](../analisis/01-estudios-agencias/locomotive.md#81-preloader-e-intro-timeline) [Unseen §8.1](../analisis/01-estudios-agencias/unseen.md#81-preloader-e-intro-timeline) [Utsubo §8.1](../analisis/01-estudios-agencias/utsubo.md#81-preloader-e-intro-timeline) [Oryzo §8.1](../analisis/02-producto-marca-campana/oryzo.md#81-preloader-e-intro-timeline) [SBS §8.1](../analisis/03-laboratorios-experiencias/sbs-storyline.md#81-preloader-e-intro-timeline) [SummerAft §8.1](../analisis/03-laboratorios-experiencias/summer-afternoon.md#81-preloader-e-intro-timeline) [TaoTajima §8.1](../analisis/04-portafolios-creativos/taotajima.md#81-preloader-e-intro-timeline) |
| `preloader-scramble-texto` | no | ≈2.9 s + .9 s fade | no | [Locomotive §8.1](../analisis/01-estudios-agencias/locomotive.md#81-preloader-e-intro-timeline) |
| `intro-boot-retro` | sí (Shader) / no | ≈1 s en modo rápido (Locomotive) | no | [Locomotive §8.1](../analisis/01-estudios-agencias/locomotive.md#81-preloader-e-intro-timeline) [Shader §8.1](../analisis/01-estudios-agencias/shader.md#81-preloader-e-intro-timeline) |
| `puerta-entrada-audio` | no (espera gesto) | indefinida | sí | [Homunculus §8.1](../analisis/01-estudios-agencias/homunculus.md#81-preloader-e-intro-timeline) [Unseen §8.1](../analisis/01-estudios-agencias/unseen.md#81-preloader-e-intro-timeline) [Utsubo §8.1](../analisis/01-estudios-agencias/utsubo.md#81-preloader-e-intro-timeline) |

#### `preloader-barra-progreso`
- **Qué es.** Indicador de carga hecho con una barra (rectángulo, bloques, anillo o línea) cuyo relleno se actualiza con el progreso real de los recursos críticos, y que se retira sin romper el color de fondo de la escena.
- **Sitios.** [Homunculus §8.1](../analisis/01-estudios-agencias/homunculus.md#81-preloader-e-intro-timeline) · [Shader §8.1](../analisis/01-estudios-agencias/shader.md#81-preloader-e-intro-timeline) · [Unseen §8.1](../analisis/01-estudios-agencias/unseen.md#81-preloader-e-intro-timeline) · [GGouessan §8.1](../analisis/04-portafolios-creativos/guillaumegouessan.md#81-preloader-e-intro-timeline) · [p5aholic §8.1](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md#81-preloader-e-intro-timeline) · [TaoTajima §8.1](../analisis/04-portafolios-creativos/taotajima.md#81-preloader-e-intro-timeline) · [Oryzo §8.1](../analisis/02-producto-marca-campana/oryzo.md#81-preloader-e-intro-timeline)
- **Variantes.** (a) Barra de 100×14 px con `scaleX` en 5 hitos discretos de 0.5 s y `setP()` por recurso crítico (Homunculus). (b) ≈20 bloques que saltan por entero, para el look retro; `progress = 0.8·contenido + 0.2·video`, y en caché fría `0.8·shaders compilados + 0.2·contenido` (Shader). (c) Cortina de pantalla completa con contra-movimiento del contenido, `translateY(100−pct%)` / `−(100−pct)%`, `transition 1s ease-out` (Unseen). (d) Barra de 252×14 px que **se encoge** de `scaleX 1→0.5` con el progreso y luego a `0.06` en 1.8 s `expo.out` (GGouessan). (e) Sector anular crema que se llena en sentido horario, `0.9·carga + 0.1·compilación de shaders`, mínimo 1 s (Oryzo). (f) Línea de 200×1 px hecha con un `::before` de 2400 px de franjas que corre `translateX(-1200→0)` en 2 s lineal infinito (TaoTajima). (g) Indeterminada: texto "LOADING" con subrayado de 2 px que barre en bucle 1.6 s `(.4,.1,.2,1)` y mínimo 1 s por temporizador (p5aholic).
- **Parámetros.** Mínimo visible 1 s (Oryzo, p5aholic). Salida sin fade cuando debajo hay un velo del mismo color (GGouessan). Actualizar con enteros de bloque para el salto retro (Shader).
- **Dependencias.** `THREE.LoadingManager` o un contador propio; GSAP solo para la salida. La variante (c) y (f) son CSS.
- **Dificultad.** 2/5
- **No usarlo si.** El sitio carga en menos de ~1 s reales: una barra que aparece y se va es ruido **[S]**. p5aholic documenta que su espera es un temporizador que **no** mide carga real; no uses (g) para ocultar una carga larga.

#### `preloader-contador`
- **Qué es.** Un porcentaje numérico pequeño ligado al progreso real de carga de los assets pesados.
- **Sitios.** [Utsubo §8.1](../analisis/01-estudios-agencias/utsubo.md#81-preloader-e-intro-timeline)
- **Variantes.** Sin variantes documentadas.
- **Parámetros.** Texto de 12 px abajo al centro; `LoadingManager.onProgress` → `innerHTML`; carga de ~54 MB; se oculta en `renderedReady` (Utsubo).
- **Dependencias.** three.js `LoadingManager`; un flag de "primer frame renderizado".
- **Dificultad.** 1/5
- **No usarlo si.** El progreso real no es monótono (varios `LoadingManager` en paralelo): el número "salta hacia atrás" y rompe la confianza **[S]**.

#### `preloader-logo-reveal`
*Alias absorbido: `preloader-match-cut-3d` (Oryzo).*
- **Qué es.** La marca (logo, título, forma del producto) hace de preloader y su animación de salida es la transición hacia la escena.
- **Sitios.** [Locomotive §8.1](../analisis/01-estudios-agencias/locomotive.md#81-preloader-e-intro-timeline) · [Unseen §8.1](../analisis/01-estudios-agencias/unseen.md#81-preloader-e-intro-timeline) · [Utsubo §8.1](../analisis/01-estudios-agencias/utsubo.md#81-preloader-e-intro-timeline) · [Oryzo §8.1](../analisis/02-producto-marca-campana/oryzo.md#81-preloader-e-intro-timeline) · [SBS §8.1](../analisis/03-laboratorios-experiencias/sbs-storyline.md#81-preloader-e-intro-timeline) · [SummerAft §8.1](../analisis/03-laboratorios-experiencias/summer-afternoon.md#81-preloader-e-intro-timeline) · [TaoTajima §8.1](../analisis/04-portafolios-creativos/taotajima.md#81-preloader-e-intro-timeline)
- **Variantes.** (a) Logo SVG `scale .9→1` en .9 s y luego se desintegra en 13 piezas con 50 ms de stagger y orden aleatorio (Locomotive). (b) Cubo CSS 3D con las letras U-N-S-E-N-E, 4 s con overshoot `cubic-bezier(.34,1.56,.64,1)` sobre `#212121`, con cortina rosa que sube con el % real (Unseen). (c) Logo en video loop de 75 px dentro de un anillo de 184 px que escala `0→1` en 2 s y rota 12 s; sale con `scale(4)` + fade en 1.2 s (Utsubo). (d) **Match-cut**: el loader dibuja en Canvas 2D el objeto del producto con radio proyectado `R = .21·vh` igual al del objeto 3D, y el verde del loader pasa a ser el fondo de la escena (Oryzo). (e) Spinner de arco + círculo rojo y ventana negra que gira `8°→0°` y crece 2000 ms `easeInQuint` con `mix-blend-mode: screen` (SBS). (f) Título de 2 líneas en gris apagado + spinner Material (rotación 2.5 s linear) sobre el color papel; sale con fade de 750 ms tras 250 ms de espera (SummerAft). (g) Línea de 1 px `scaleX 0→1` en 1 s que se abre en banda negra y revela el video con máscara en shader (`mask1` 1.2 s QuartInOut, `mask2` 1.3 s CubicInOut con +.2 s) (TaoTajima).
- **Parámetros.** Rango de duración 1–4 s; las curvas dominantes son `expo`/`quart` (inOut) y overshoot `back` solo cuando el logo "cae" (Unseen, Oryzo).
- **Dependencias.** GSAP (a, b, e, f); Canvas 2D (d); un fragment shader con uniforms de máscara (g); CSS 3D (b).
- **Dificultad.** 3/5 (a, f), 4/5 (d, g).
- **No usarlo si.** La marca no se reconoce al instante (el reveal se vuelve un acertijo) **[S]**; o si el reveal bloquea la interacción más de ~4 s: Unseen y Utsubo ya están en el límite.

#### `preloader-scramble-texto`
- **Qué es.** Preloader negro donde dos pilas de texto se escriben carácter a carácter con parpadeo de glifos aleatorios y se borran en cascada.
- **Sitios.** [Locomotive §8.1](../analisis/01-estudios-agencias/locomotive.md#81-preloader-e-intro-timeline)
- **Variantes.** Modo rápido de ≈1 s en recargas (se guarda en `sessionStorage`).
- **Parámetros.** Parpadeo de glifos 5×16 ms; 10 ms por carácter y 250 ms entre bloques; fade final .9 s con `cubic-bezier(.215,.61,.355,1)`.
- **Dependencias.** GSAP SplitText (`chars,lines`), `gsap.set` y `setTimeout`.
- **Dificultad.** 3/5
- **No usarlo si.** El texto es contenido real que el usuario necesita leer: es teatro, no información. Locomotive deja `body{overflow:hidden}` mientras corre el preloader (riesgo anotado en su §13); conviene no bloquear más de ~3 s **[S]**.

#### `intro-boot-retro`
- **Qué es.** Pantalla de arranque con estética de terminal/BIOS antes del contenido.
- **Sitios.** [Locomotive §8.1](../analisis/01-estudios-agencias/locomotive.md#81-preloader-e-intro-timeline) · [Shader §8.1](../analisis/01-estudios-agencias/shader.md#81-preloader-e-intro-timeline)
- **Variantes.** (a) Texto blanco de 26 px sobre negro con basura ASCII que se resuelve (Locomotive). (b) BIOS/DOS azul con logo, versión y copyright, como textura PNG sobre un quad con barril CRT y barra de ≈20 bloques (Shader).
- **Parámetros.** Locomotive: modo rápido ≈1 s tras la primera visita. Shader: barra por bloques enteros; barril CRT coeficiente 0.3655 en el pase final (ver `postprocesado-crt`).
- **Dependencias.** CSS + JS para (a); three.js con un quad con shader de barril para (b).
- **Dificultad.** 2/5 (a), 4/5 (b).
- **No usarlo si.** La marca no tiene relación con computación retro; es un chiste interno que sin contexto parece un error **[S]**.

#### `puerta-entrada-audio`
*Alias absorbido: `intro-boot-retro` en su acepción de gate (Homunculus, Unseen).*
- **Qué es.** Pantalla previa que exige un gesto (click/tap) para entrar y, de paso, desbloquear el contexto de audio del navegador.
- **Sitios.** [Homunculus §8.1](../analisis/01-estudios-agencias/homunculus.md#81-preloader-e-intro-timeline) · [Unseen §8.1](../analisis/01-estudios-agencias/unseen.md#81-preloader-e-intro-timeline) · [Utsubo §8.1](../analisis/01-estudios-agencias/utsubo.md#81-preloader-e-intro-timeline)
- **Variantes.** (a) Tres opciones `Enter / with Sound / without Sound` sobre el canvas ya corriendo, con pill de relleno que sube; dispara un dolly de cámara de 3 s (Homunculus). (b) "Enter / Enter without audio" con ojos SVG que siguen al mouse y se vuelven corazón al hover (Unseen). (c) Botón circular de vidrio "BEGIN EXPERIENCE" + "BETTER WITH SPEAKERS ON", omitido por debajo de 767 px (Utsubo).
- **Parámetros.** Listener `{once:true}` + `Howler.ctx.resume()` (Utsubo). Siempre ofrecer una salida **sin** audio (Homunculus y Unseen).
- **Dependencias.** Howler.js o Web Audio; un gesto real del usuario.
- **Dificultad.** 2/5
- **No usarlo si.** El audio no es parte de la experiencia: un gate añade un click que cuesta visitas **[S]**. Utsubo ya lo salta en móvil por esa razón (omitido < 767 px).

#### `intro-ojos-revelado`
- **Qué es.** La escena arranca en negro con un solo detalle visible (dos ojos ámbar) y se ilumina gradualmente antes de mostrar el titular.
- **Sitios.** [Utsubo §8.1](../analisis/01-estudios-agencias/utsubo.md#81-preloader-e-intro-timeline)
- **Variantes.** Ninguna.
- **Parámetros.** `introAnimProgress`/`preAnimShow` durante ~3 s; titular a +2.2 s.
- **Dependencias.** Escena three.js con uniforms de progreso de intro.
- **Dificultad.** 3/5
- **No usarlo si.** La escena no tiene un punto focal natural que pueda "mirar" al usuario **[S]**.

#### `dolly-entrada-camara`
- **Qué es.** Tras el gate, la cámara entra en la escena con un movimiento largo combinado con rotación y desenfoque.
- **Sitios.** [Homunculus §8.1](../analisis/01-estudios-agencias/homunculus.md#81-preloader-e-intro-timeline)
- **Variantes.** Ninguna.
- **Parámetros.** `z 2190→790`, rotación `−80°→0`, fade/blur `1.5→0`, 3–4.5 s tras el click del gate (Homunculus). Easing dominante del sitio `Power2.easeOut`.
- **Dependencias.** three.js + GSAP.
- **Dificultad.** 2/5
- **No usarlo si.** El usuario regresa seguido: 3–4.5 s de entrada cansan en la segunda visita; ofrece saltarla **[S]**.

#### `intro-gate-primer-scroll`
- **Qué es.** La intro no es un preloader: el scroll queda bloqueado hasta el primer `wheel`/swipe, y entonces corre un timeline que abre el home.
- **Sitios.** [Junni §8.1](../analisis/01-estudios-agencias/junni.md#81-preloader-e-intro-timeline)
- **Variantes.** Ninguna.
- **Parámetros.** Timeline de 1.4 s; `lenis.stop()` hasta el primer gesto (Junni).
- **Dependencias.** Lenis, GSAP.
- **Dificultad.** 2/5
- **No usarlo si.** Hay usuarios con teclado o lector de pantalla: el primer evento debe poder dispararse también con teclas o foco **[S]**.

#### `velo-disuelve-hacia-3d`
- **Qué es.** Hero plano de color sólido sobre un canvas 3D ya renderizado; el velo se desvanece durante los primeros píxeles de scroll y revela la escena.
- **Sitios.** [GGouessan §8.2](../analisis/04-portafolios-creativos/guillaumegouessan.md#82-scroll)
- **Variantes.** Ninguna.
- **Parámetros.** Velo `#19252B` que se desvanece en los primeros 223 px (GGouessan); en su timeline pausada de 4.5 s: velo `1→0` en 0.5 s y dolly en 4 s con `ease:none`.
- **Dependencias.** three.js, GSAP.
- **Dificultad.** 2/5
- **No usarlo si.** El canvas sigue renderizando bajo el velo sin pausarse: GGouessan lo hace y el análisis lo lista como punto débil **[S]**; pausa el render mientras el velo tapa todo.

## 4. Scroll

El scroll es la decisión que más condiciona el resto. Los 14 sitios caen en cuatro modelos:

| Modelo | Quién mueve la página | Sitios |
|---|---|---|
| Nativo + Lenis | scroll real suavizado | Locomotive, Junni, Shader, Utsubo |
| Nativo + librería/implementación propia | scroll real, valores propios | Unseen (ASScroll), GGouessan (FakeScroll), Oryzo (wheel interceptada sobre documento real), Kokuyo (solo anclas) |
| Scroll virtual (el DOM no se mueve) | estado en JS | Homunculus, p5aholic, TaoTajima, SBS (cámara), Shader/Utsubo (spacer fantasma) |
| Sin scroll como eje | drag / cámara | SBS, SummerAft |

| Comparativa de suavizado | Valor | Equivale a |
|---|---|---|
| Locomotive | Lenis `lerp .1` | referencia |
| Shader | Lenis `lerp .1`, `syncTouchLerp .05` | referencia |
| Utsubo | Lenis `lerp .1`, `wheelMultiplier .5`, `syncTouchLerp .02` | más lento (por `wheelMultiplier`) |
| Junni | Lenis `duration 7` + `1.001−20^(−10t)` (95 % a 0.7 s) | ≈ τ 0.234 s |
| Oryzo | `1−e^(−12·dt)`, ±200 px por evento | ≈ Lenis `lerp .18` |
| p5aholic | `exp(−10·dt)`, clamp ±500 | ≈ `lerp .15` |
| GGouessan | `lerp += .1·(scrollY−lerp)` | Lenis `lerp .1` a 60 fps |
| Unseen | ASScroll `lerp .075` | algo más lento |

#### `smooth-scroll-lenis`
- **Qué es.** Scroll inercial con la librería Lenis sobre el scroll nativo, acoplado al ticker de la animación.
- **Sitios.** [Locomotive §8.2](../analisis/01-estudios-agencias/locomotive.md#82-scroll) · [Junni §8.2](../analisis/01-estudios-agencias/junni.md#82-scroll) · [Shader §8.2](../analisis/01-estudios-agencias/shader.md#82-scroll) · [Utsubo §8.2](../analisis/01-estudios-agencias/utsubo.md#82-scroll)
- **Variantes.** (a) Locomotive Scroll v5 sobre Lenis 1.1.9: `lerp .1`, solo rueda, touch nativo, ticker de GSAP (Locomotive). (b) Lenis 1.1.8 con `duration:7` y easing `1.001−20^(−10t)`, `syncTouch`, sincronizado con ScrollTrigger y el rAF de three; `lenis.stop()` durante intro, menú y transiciones (Junni). (c) Lenis 1.3.3 con `wrapper`, `autoRaf:false` (el rAF lo da el loop de R3F), `syncTouch:true`, `syncTouchLerp:.05` y snap por puntos (Shader). (d) `lerp .1`, `wheelMultiplier .5`, `syncTouchLerp .02`, `wrapper: document.body` (Utsubo).
- **Parámetros.** `lerp` 0.1 es el valor de partida de tres de los cuatro sitios. `syncTouch` va de .02 a .05.
- **Dependencias.** Lenis (1.1.x–1.3.x); GSAP ticker o rAF propio; opcionalmente Lenis Snap (Shader).
- **Dificultad.** 2/5
- **No usarlo si.** El sitio tiene scroll virtual propio (se pelean). Recuerda llamar `lenis.stop()` cuando abras menús o modales, como hace Junni, o el scroll del fondo se sigue moviendo **[S]**.

#### `smooth-scroll-custom`
- **Qué es.** Suavizado de scroll implementado a mano: se interceptan eventos de rueda/teclado y se interpola hacia un objetivo con un amortiguador.
- **Sitios.** [Unseen §8.2](../analisis/01-estudios-agencias/unseen.md#82-scroll) · [GGouessan §8.2](../analisis/04-portafolios-creativos/guillaumegouessan.md#82-scroll) · [Oryzo §8.2](../analisis/02-producto-marca-campana/oryzo.md#82-scroll) · [p5aholic §8.2](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md#82-scroll) · [TaoTajima §8.2](../analisis/04-portafolios-creativos/taotajima.md#82-scroll) · [Kokuyo §8.2](../analisis/02-producto-marca-campana/kokuyo.md#82-scroll)
- **Variantes.** (a) ASScroll `lerp .075` con `ScrollTrigger.scrollerProxy` y barra `.asscrollbar` propia (Unseen). (b) **FakeScroll**: un `div` invisible da altura a la scrollbar nativa, el contenido va `fixed` y se mueve con `translateY(-lerp)` en `gsap.ticker` (GGouessan). (c) Wheel con `preventDefault`, ±200 px por evento, `scrollTo` instantáneo por frame con `1−e^(−12·dt)` sobre el documento real, más inercia táctil propia (Oryzo). (d) `wheel` con clamp ±500, `exp(−10·dt)` y `translate3d` sobre la lista (p5aholic). (e) Impulsos de 150–1000 ms con decaimiento `(1−t)^4`, `deltaMode×50`; desactivada en Mac por la inercia nativa (TaoTajima). (f) Solo para anclas y "volver arriba": `slideTo` por rAF con lerp 0.2/frame y rampa cuadrática de arranque, cancelable por wheel/teclado/pointer (Kokuyo).
- **Parámetros.** Constantes de amortiguador `k` entre 10 y 12 s⁻¹ (Oryzo, p5aholic) equivalen a lerp ≈.15–.18 a 60 fps.
- **Dependencias.** GSAP ticker (b), ASScroll (a) o rAF propio. Sin librerías en (c)–(f).
- **Dificultad.** 3/5
- **No usarlo si.** Necesitas `position: sticky`, anclas nativas o foco por teclado: (b) y (d) los rompen (GGouessan lo documenta). Desactiva en móvil (`<768 px`), en alturas `<600 px` y con `prefers-reduced-motion` (ver `scroll-nativo-en-movil`).

#### `scroll-nativo-en-movil`
- **Qué es.** Regla de degradación: apagar el scroll suavizado o virtual cuando el contexto no lo soporta bien.
- **Sitios.** [GGouessan §10](../analisis/04-portafolios-creativos/guillaumegouessan.md#10-responsive-y-móvil)
- **Variantes.** Ninguna.
- **Parámetros.** Desactivar FakeScroll con `<768 px` de ancho, `<600 px` de alto o `prefers-reduced-motion`. El análisis anota que el original lo intenta pero falla en emulación; es una buena práctica derivada.
- **Dependencias.** `matchMedia`.
- **Dificultad.** 1/5
- **No usarlo si.** — (es la regla de seguridad; omítela solo con scroll nativo suavizado por Lenis y `syncTouch` probado).

#### `scroll-virtual-webgl`
- **Qué es.** El scroll no desplaza el DOM: acumula una posición/progreso en JS (o en un store) y todo —cámara, planos, UI— se calcula a partir de ella.
- **Sitios.** [Homunculus §8.2](../analisis/01-estudios-agencias/homunculus.md#82-scroll) · [Shader §8.2](../analisis/01-estudios-agencias/shader.md#82-scroll) · [Utsubo §8.2](../analisis/01-estudios-agencias/utsubo.md#82-scroll) · [Unseen §8.2](../analisis/01-estudios-agencias/unseen.md#82-scroll) · [p5aholic §8.2](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md#82-scroll) · [SBS §8.2](../analisis/03-laboratorios-experiencias/sbs-storyline.md#82-scroll) · [TaoTajima §8.2](../analisis/04-portafolios-creativos/taotajima.md#82-scroll)
- **Variantes.** (a) Contenedor nativo `overflow-y:scroll` con altura fantasma calculada proyectando los items 3D; `wheel` acumula `wheelY`, WebGL con `lerp 0.08`; en móvil `transform` con inercia 0.975 (Homunculus). (b) Contenedor fijo `overflow-y:auto` con spacer de N×100svh, `window.scrollY` siempre 0 y estado en store (`scrollProgress` en viewports) (Shader). (c) `body{overflow:hidden}` + `#app` de 1250vh solo para altura, todo `position:fixed`, `progress` 0–1 repartido por tabla de secciones (Utsubo). (d) `scrollPos` con lerp .05 cuya **velocidad** alimenta un uniform que deforma el contenido (Unseen). (e) `progress = scroll/max` de un scroll virtual que alimenta una tira de miniaturas, `t = progress·(N−3)` (p5aholic). (f) El "scroll" es movimiento de cámara con inercia de muelle y zoom por velocidad, z 5.5→10 (SBS). (g) Impulso + fricciones `.9/.8/.85` que integran una posición fraccionaria `R`, imán SineOut a enteros, y `frac(R)` como uniform `progress` (TaoTajima).
- **Parámetros.** Lerp de 0.05 a 0.08 para la cámara; inercia táctil 0.975 (Homunculus).
- **Dependencias.** three.js/R3F; en (b) un store (Zustand); sin librería de scroll.
- **Dificultad.** 4/5
- **No usarlo si.** El contenido es texto largo que se busca con Ctrl+F, se comparte por ancla o tiene que indexarse: SHADER lo resuelve con un DOM espejo invisible (ver `a11y-overlay-espejo`) **[S]**. Tampoco si el sitio no tiene canvas persistente.

#### `escena-3d-scroll-driven`
*Alias absorbidos: `animacion-baked-por-scroll` (Oryzo), `rodillo-3d-proyectos` (Junni, variante).*
- **Qué es.** Un canvas fijo y persistente cuyo estado (cámara, objetos, post-proceso) es función de un `progress` derivado del scroll.
- **Sitios.** [Locomotive §8.7](../analisis/01-estudios-agencias/locomotive.md#87-webgl-3d-y-shaders) · [Junni §8.7](../analisis/01-estudios-agencias/junni.md#87-webgl-3d-y-shaders) · [Shader §8.2](../analisis/01-estudios-agencias/shader.md#82-scroll) · [Unseen §8.7](../analisis/01-estudios-agencias/unseen.md#87-webgl-3d-y-shaders) · [Utsubo §8.2](../analisis/01-estudios-agencias/utsubo.md#82-scroll) · [Oryzo §8.2](../analisis/02-producto-marca-campana/oryzo.md#82-scroll) · [p5aholic §8.2](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md#82-scroll) · [GGouessan §8.2](../analisis/04-portafolios-creativos/guillaumegouessan.md#82-scroll) · [Homunculus §8.2](../analisis/01-estudios-agencias/homunculus.md#82-scroll) · [TaoTajima §8.7](../analisis/04-portafolios-creativos/taotajima.md#87-webgl-3d-y-shaders)
- **Variantes.** (a) Cámara en coordenadas esféricas con `--progress` y curva `bezier(.4,0,1,1)`; `autoRotateSpeed 2→20` (Locomotive). (b) Planos WebGL que siguen placeholders DOM por `getBoundingClientRect` cada frame; versión "rodillo" con lista CSS 3D de R=507 px, 25° por ítem y `uProgress` leído de la rotación CSS (Junni). (c) Cada página con `length` en viewports y `localProgress` (Shader). (d) Viaje de cámara por `cameraPathProgress` 1→0 en 3 s `power4.inOut`, ligado a la navegación (Unseen). (e) Un `progress` por capítulo (`oneProgress…fiveProgress`) con animaciones horneadas VAT en EXR (Utsubo). (f) Escenas activadas por ratio de scroll con `FrameAnimation.applyTransformByRatio` y `PostProfile` por escena; animación horneada en Blender y exportada a binario propio (Oryzo). (g) Items 3D en serpiente `x = sin(y·0.0013)·240`, `y = −1200·i + scroll` (Homunculus). (h) Timeline GSAP pausada de 4.5 s cuyo `progress` es el scroll suavizado: velo `1→0` en 0.5, dolly+tilt en 4, `ease:none` (GGouessan). (i) Cámara perspectiva pixel-perfect `z=.866·H`, fov 60, planos deformados en Z por vertex shader (TaoTajima).
- **Parámetros.** `ease:none` cuando el progreso ya viene suavizado (GGouessan). Un solo canvas persistente entre páginas.
- **Dependencias.** three.js; GSAP (a, h); Blender + exportador propio (f).
- **Dificultad.** 4/5
- **No usarlo si.** El sitio es mayormente texto, o el público usa equipos sin GPU decente; combina con `degradacion-por-gpu` **[S]**.

#### `seccion-pinned-scrub`
- **Qué es.** Una sección se "clava" en pantalla mientras el scroll avanza un timeline.
- **Sitios.** [Junni §8.2](../analisis/01-estudios-agencias/junni.md#82-scroll) · [Oryzo §8.2](../analisis/02-producto-marca-campana/oryzo.md#82-scroll)
- **Variantes.** (a) `pin:true`, `anticipatePin:1`, `scrub:true` con ScrollTrigger: KV (+0.3·vh), título de works, rodillo y tarjeta de recruit (Junni). (b) Sin librería: runway de `N·100vh` con `.section__inner{position:fixed}` + `visibility` por JS; progreso `r=(scrollY+vh−top)/vh` y ventanas `fit()`; todo reversible (Oryzo).
- **Parámetros.** `anticipatePin:1` evita el salto de pin en Junni.
- **Dependencias.** GSAP ScrollTrigger (a); ninguna (b).
- **Dificultad.** 3/5
- **No usarlo si.** Hay más de ~4 pines anidados o el contenido necesita lectura lenta: el pin con scrub controla el ritmo del usuario **[S]**.

#### `scroll-horizontal-pinned`
*Alias parcial: `scroll-horizontal-scrub` (Junni; no pinneado, solo atado al scroll).*
- **Qué es.** Sección fija en la que una pista horizontal se desplaza 1:1 con el scroll vertical.
- **Sitios.** [Oryzo §8.2](../analisis/02-producto-marca-campana/oryzo.md#82-scroll) · [Junni §8.2](../analisis/01-estudios-agencias/junni.md#82-scroll)
- **Variantes.** (a) `sticky` de 100vh con pista horizontal 1:1, clip `width 0→100 %` `expoInOut` por pieza y parallax interno de la imagen (Oryzo). (b) Variante "scrub": el letrero "JOIN US" se desplaza en `x:−width` ligado al scroll con letras que parpadean a blanco (`char-blinking`) (Junni; el análisis aclara que no es marquee infinito).
- **Parámetros.** Mapeo 1:1 entre píxeles de scroll vertical y desplazamiento horizontal.
- **Dependencias.** `position: sticky` o ScrollTrigger.
- **Dificultad.** 3/5
- **No usarlo si.** El usuario necesita comparar elementos lado a lado o el contenido es largo: el scroll horizontal por rueda desorienta **[S]**.

#### `galeria-pasos-casi-snap`
- **Qué es.** Galería por scroll con pausa en cada paso, sin snap real.
- **Sitios.** [Oryzo §8.2](../analisis/02-producto-marca-campana/oryzo.md#82-scroll)
- **Variantes.** Ninguna.
- **Parámetros.** Pausa del 10 % por extremo (`floor + fit(frac,.1,.9,sineInOut)`), slide interior rotado −10° y escala `1.2→1`.
- **Dependencias.** Ninguna (matemática de progreso).
- **Dificultad.** 2/5
- **No usarlo si.** Las imágenes necesitan ser comparadas o leídas con calma **[S]**.

#### `hero-secciones-sticky-apiladas`
- **Qué es.** Secciones `position: sticky` que se cubren una a otra, con una franja del siguiente slide asomando como invitación.
- **Sitios.** [Kokuyo §3](../analisis/02-producto-marca-campana/kokuyo.md#3-recorrido-de-la-home-sección-por-sección)
- **Variantes.** Ninguna.
- **Parámetros.** 3 secciones `position:sticky; top:0; height:calc(100lvh − 48px)` con `clip-path:inset(0)`; 48 px del siguiente slide asoman; capa invisible de targets de snap aparte.
- **Dependencias.** CSS (`sticky`, `clip-path`); `lvh`.
- **Dificultad.** 2/5
- **No usarlo si.** Hay más de ~4 secciones o el contenido de cada una supera la altura del viewport **[S]**.

#### `scroll-snap-condicional`
- **Qué es.** `scroll-snap-type` que JS activa o desactiva según la posición, para no secuestrar el scroll fuera del hero.
- **Sitios.** [Kokuyo §8.2](../analisis/02-producto-marca-campana/kokuyo.md#82-scroll) · [Shader §8.2](../analisis/01-estudios-agencias/shader.md#82-scroll)
- **Variantes.** (a) `:root._snap{scroll-snap-type:y mandatory}` que JS añade/quita según `scrollY` (0 < y ≤ (n−1)·alto) y desactiva con el menú abierto (Kokuyo). (b) Lenis Snap con snap por puntos (Shader).
- **Parámetros.** Snap activo solo dentro del tramo de hero.
- **Dependencias.** CSS scroll-snap; Lenis Snap en (b).
- **Dificultad.** 2/5
- **No usarlo si.** El contenido de una sección es más alto que el viewport (el `mandatory` atrapa al usuario) **[S]**.

#### `autoscroll-magnet-cinematico`
- **Qué es.** Al cruzar un umbral, el scroll se bloquea y avanza solo hasta el final de la secuencia.
- **Sitios.** [Utsubo §8.2](../analisis/01-estudios-agencias/utsubo.md#82-scroll)
- **Variantes.** Ninguna.
- **Parámetros.** Umbral 0.73; avance de 7 s `sine.inOut` hacia delante y 5 s hacia atrás; `gsap.to(window,{scrollTo:{autoKill:false}})`.
- **Dependencias.** GSAP + ScrollToPlugin.
- **Dificultad.** 3/5
- **No usarlo si.** Hay usuarios con vestibular sensible o `prefers-reduced-motion`; ofrece salto directo **[S]**.

#### `parallax-capas`
- **Qué es.** Capas que se desplazan a distinta velocidad (por scroll o por puntero) para dar profundidad.
- **Sitios.** [Locomotive §8.2](../analisis/01-estudios-agencias/locomotive.md#82-scroll) · [Junni §8.2](../analisis/01-estudios-agencias/junni.md#82-scroll) · [Unseen §8.2](../analisis/01-estudios-agencias/unseen.md#82-scroll) · [SummerAft §8.2](../analisis/03-laboratorios-experiencias/summer-afternoon.md#82-scroll) · [Shader §8.2](../analisis/01-estudios-agencias/shader.md#82-scroll)
- **Variantes.** (a) Parallax mínimo: el video fijo del hero sube 25vh mientras la página sube 100vh (`--mapped-progress` + `translate3d`), solo en el hero (Locomotive). (b) Fotos con `y` por `data-y` y contra-parallax `−0.05×` en la `img` interna, `scrub` y `ease:none` (Junni). (c) Parallax interno por UV en imágenes GL, `u_innerY −.2→.1` y `u_innerScale 1.2→1`, más paralaje de cámara por mouse (Unseen). (d) Parallax de **cámara** por puntero: el personaje es pivote y el fondo se desplaza en sentido contrario (SummerAft). (e) Cutouts y estrellas a distintas profundidades con la cámara 3D (Shader).
- **Parámetros.** Escala interna `1.2→1` y desplazamiento de −.2 a .1 en Unseen; contra-parallax −0.05× en Junni.
- **Dependencias.** GSAP ScrollTrigger (b); uniforms (c); three.js (d, e).
- **Dificultad.** 2/5 (a, b), 3/5 (c–e).
- **No usarlo si.** El usuario tiene `prefers-reduced-motion`; el parallax es de los efectos que más molestan **[S]**.

#### `marquee-infinito`
- **Qué es.** Cinta de texto o etiquetas que se mueve continuamente.
- **Sitios.** [Homunculus §9](../analisis/01-estudios-agencias/homunculus.md#9-componentes-inventario-y-especificaciones) · [Locomotive §8.2](../analisis/01-estudios-agencias/locomotive.md#82-scroll)
- **Variantes.** (a) Cinta de etiquetas con 3 sets clonados, −0.3 px/frame y arrastrable con fricción 0.85 (Homunculus). (b) Rail de texto enorme ("Positions(5)") con velocidad acoplada al scroll: 1 px/frame + 0.2×velocity (Locomotive).
- **Parámetros.** Clonar el set 3 veces para que el bucle no muestre hueco.
- **Dependencias.** rAF; CSS `transform`.
- **Dificultad.** 2/5
- **No usarlo si.** El texto es información clave: un marquee no se puede leer con calma **[S]**; no sin pausa al hover/foco.

## 5. Reveal

Un reveal es la entrada de un elemento. Los 14 sitios coinciden en: **mover una máscara o un eje, no hacer solo fade**; y **stagger corto** (10–60 ms por carácter, 150–400 ms por línea).

| Patrón | Qué se anima | Tiempos medidos | Easing medido | Sitios |
|---|---|---|---|---|
| `reveal-letras-stagger` | caracteres (Y/X, skew, blur) | .5 s títulos, 1.2 s (Utsubo), stagger .014–.03 | decel `(0,0,.2,1)`, `expo.inOut`, `expoOut` | Junni, Unseen, Utsubo, Oryzo, GCaps |
| `reveal-lineas-splittext` | líneas con máscara | .9 s, stagger .045 (p5aholic); .15–.4 (Oryzo) | `expoOut`/`cubicOut`, CustomEase | Oryzo, p5aholic |
| `fade-up-intersection` | bloque (fade + 20–30 px) | 1.5 s (Unseen); delays .06 (Junni) | `expo.out` | Junni, Unseen, Locomotive |
| `reveal-imagen-clip-path` | máscara o clip | .55–.8 s; 1 s; 4 s (inflado) | `(.65,.03,.49,.95)`, `(.3,0,.3,1)` | Homunculus, Junni, Kokuyo |
| `reveal-imagen-escala` | placeholder → imagen | 6×100 ms; scrub | pasos / lineal | Locomotive, Unseen, SummerAft |

#### `reveal-letras-stagger`
*Alias absorbido (variante): `reveal-tecleo-opacidad` (Oryzo).*
- **Qué es.** Un texto entra carácter a carácter, con un pequeño desplazamiento, opacidad y a veces blur.
- **Sitios.** [Junni §8.3](../analisis/01-estudios-agencias/junni.md#83-reveals-y-animaciones-de-entrada) · [Unseen §8.3](../analisis/01-estudios-agencias/unseen.md#83-reveals-y-animaciones-de-entrada) · [Utsubo §8.3](../analisis/01-estudios-agencias/utsubo.md#83-reveals-y-animaciones-de-entrada) · [Oryzo §8.3](../analisis/02-producto-marca-campana/oryzo.md#83-reveals-y-animaciones-de-entrada) · [GCaps §8.3](../analisis/02-producto-marca-campana/google-caps.md#83-reveals-y-animaciones-de-entrada)
- **Variantes.** (a) Caracteres `scaleY 0→1` desde abajo: títulos internos .5 s, nombres de servicio 10 ms/carácter, descripción del rodillo 30 ms (Junni). (b) `SplitText chars` con `yPercent` y stagger .014 (nav) / .03 (menú); reveal por glifo en troika (stagger .03, .9 s `expo.inOut`) (Unseen). (c) Letras desde `translate3d(100%)` con `skew(−10°)` a 0 en 1.2 s con delay por `ht-N` (Utsubo). (d) `translateX .25ex` + opacidad + blur `.1em→0` con `expoOut` en ventana `[.3k, .3k+.4]` y pop `backOut` en el último carácter (`Powered by AI*`) (Oryzo). (e) Solo opacidad por carácter con stagger lento .5–.6, efecto máquina de escribir (Oryzo `reveal-tecleo-opacidad`). (f) Texto que aparece por pasos reemplazando el `textContent` (GCaps).
- **Parámetros.** Stagger típico 14–30 ms por carácter para texto corto; 10 ms para listas largas.
- **Dependencias.** GSAP SplitText (b, d: standalone en Oryzo) o `<span>` manual (a, c); troika-three-text para texto en WebGL.
- **Dificultad.** 2/5 (a, e, f), 3/5 (b, c, d).
- **No usarlo si.** El párrafo es largo (más de 2 líneas): se vuelve ilegible y lento. Cuida el `aria-label` si divides en spans **[S]**.

#### `reveal-lineas-splittext`
- **Qué es.** Texto que entra línea a línea, cada una dentro de una máscara (`overflow:hidden`) y subiendo desde abajo.
- **Sitios.** [Oryzo §8.3](../analisis/02-producto-marca-campana/oryzo.md#83-reveals-y-animaciones-de-entrada) · [p5aholic §8.3](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md#83-reveals-y-animaciones-de-entrada)
- **Variantes.** (a) Líneas/palabras/chars con máscara `translateY(1em→0)` (expoOut/cubicOut), stagger .15–.4, ligado al scroll y reversible (Oryzo). (b) `p{overflow:hidden} > span` de `y:101%→0`, 0.9 s, stagger 0.045 s con CustomEase; las líneas se escriben a mano sin SplitText (p5aholic).
- **Parámetros.** `yPercent 101` para ocultar del todo (p5aholic).
- **Dependencias.** SplitText o marcado manual; GSAP.
- **Dificultad.** 2/5
- **No usarlo si.** El ancho del texto cambia con el viewport y las líneas se recalculan: con líneas manuales (b) se rompe en móvil; usa SplitText con `autoSplit` **[S]**.

#### `fade-up-intersection`
- **Qué es.** Bloque que entra con un fade + desplazamiento corto al cruzar un umbral con `IntersectionObserver` o ScrollTrigger.
- **Sitios.** [Junni §8.3](../analisis/01-estudios-agencias/junni.md#83-reveals-y-animaciones-de-entrada) · [Unseen §8.3](../analisis/01-estudios-agencias/unseen.md#83-reveals-y-animaciones-de-entrada) · [Locomotive §8.3](../analisis/01-estudios-agencias/locomotive.md#83-reveals-y-animaciones-de-entrada)
- **Variantes.** (a) IO propio con `rootMargin:-30% 0px`, clase `is-scroll-anime`, fade-up de 20 px y delays de 0.06 s (Junni). (b) Atributos `animate-from/animate-to` + ScrollTrigger `once`; presets `fade`/`fadeUp` de 1.5 s `expo.out` con `y 30` (Unseen). (c) Solo el mecanismo: IO con `data-scroll-call` y offset del 15 % que dispara lazyLoad/play/inview, sin animaciones (Locomotive).
- **Parámetros.** `once:true`; offset 15 %–30 % del viewport.
- **Dependencias.** IO nativo o GSAP ScrollTrigger.
- **Dificultad.** 1/5
- **No usarlo si.** Todo el sitio entra así: se vuelve monótono (Locomotive lo evita deliberadamente) **[S]**.

#### `reveal-imagen-clip-path`
*Alias: `reveal-imagen-mascara` (Junni); variante `reveal-diagonal-mask-54` (Kokuyo).*
- **Qué es.** Una imagen se descubre moviendo una máscara o un `clip-path`.
- **Sitios.** [Homunculus §8.3](../analisis/01-estudios-agencias/homunculus.md#83-reveals-y-animaciones-de-entrada) · [Junni §8.3](../analisis/01-estudios-agencias/junni.md#83-reveals-y-animaciones-de-entrada) · [Kokuyo §8.3](../analisis/02-producto-marca-campana/kokuyo.md#83-reveals-y-animaciones-de-entrada)
- **Variantes.** (a) `mask-image` bitmap con `mask-size 100% 0%→100% 100%`, 0.55 s / 0.8 s `cubic-bezier(.65,.03,.49,.95)` y borde rasgado en lugar de recto (Homunculus). (b) `mask-image` de pincel animando `mask-position/size` en 1 s `(.115,.405,.24,1)` (Junni). (c) `clip-path` poligonal que se "infla" paso a paso con `setTimeout` (`showbumpydown`) mientras `scale 1.02→1` en 4 s (Kokuyo). (d) Diagonal: `mask-image: linear-gradient(126deg…)` con `mask-position` animado 1.2 s `cubic-bezier(.3,0,.3,1)` y una banda de keycolor que viaja con el borde (Kokuyo).
- **Parámetros.** Máscara de bordes irregulares en lugar de rectos da el "carácter" (Homunculus, Junni).
- **Dependencias.** CSS `mask-image` (con prefijo `-webkit-`), CSS `@property` en (d).
- **Dificultad.** 2/5 (c), 3/5 (a, b, d).
- **No usarlo si.** El navegador del público no soporta `mask-image` bien (versiones viejas de Safari) y el contenido es crítico; hay que dejar la imagen visible por defecto **[S]**.

#### `reveal-imagen-escala`
- **Qué es.** Familia de entradas de imagen que no son máscara: pasan de un estado "borroso/plegado/escalado" al final. El ID original agrupaba tres técnicas distintas.
- **Sitios.** [Locomotive §7](../analisis/01-estudios-agencias/locomotive.md#7-imagen-iconografía-3d-y-medios) · [Unseen §8.3](../analisis/01-estudios-agencias/unseen.md#83-reveals-y-animaciones-de-entrada) · [SummerAft §8.3](../analisis/03-laboratorios-experiencias/summer-afternoon.md#83-reveals-y-animaciones-de-entrada)
- **Variantes.** (a) **Despixelado**: canvas de 6 pasos (8→128 columnas, 100 ms c/u) sobre placeholders `-10w` con `image-rendering:pixelated`; `.c-image.-lazy-load` (Locomotive; ver `imagen-pixelada-placeholder`). (b) **Peel WebGL**: `webglPeelEffect`, el plano entra con borde curvado, `u_progress 0→1.5`, scrub de `top bottom` a `bottom 70%` (Unseen). (c) **Papel apilado**: dos hojas escalan `0→1` con delays .20/.35, botón .95 y texto fade .75 s a 1.5 s (SummerAft).
- **Parámetros.** Ver cada variante.
- **Dependencias.** Canvas 2D (a); shader + GSAP ScrollTrigger (b); GSAP/CSS (c).
- **Dificultad.** 2/5 (c), 3/5 (a), 4/5 (b).
- **No usarlo si.** En (a), si el sitio ya usa imágenes con `blur-up` y LQIP; los dos juntos son redundantes **[S]**.

#### `imagen-pixelada-placeholder`
- **Qué es.** Placeholder diminuto ampliado con `image-rendering:pixelated` y despixelado por canvas en pasos; sustituye al blur-up.
- **Sitios.** [Locomotive §7](../analisis/01-estudios-agencias/locomotive.md#7-imagen-iconografía-3d-y-medios)
- **Variantes.** Ninguna.
- **Parámetros.** Placeholders `-10w`; 6 pasos de 100 ms de 8 a 128 columnas.
- **Dependencias.** Canvas 2D.
- **Dificultad.** 2/5
- **No usarlo si.** La estética del sitio es suave/orgánica; el pixelado pega con marcas técnicas o retro **[S]**.

#### `reveal-stop-motion-autostepin`
- **Qué es.** Elementos que llegan desplazados y se asientan en 2–4 saltos discretos, sin opacidad ni easing.
- **Sitios.** [Kokuyo §8.3](../analisis/02-producto-marca-campana/kokuyo.md#83-reveals-y-animaciones-de-entrada)
- **Variantes.** Ninguna.
- **Parámetros.** Pasos de 120 ms (`uAutostepin`), cola de 10 ms entre elementos; tarjetas del hub y links del footer.
- **Dependencias.** CSS + JS pequeño (un temporizador por paso).
- **Dificultad.** 2/5
- **No usarlo si.** La identidad no es "papelería / stop-motion"; es muy reconocible y se siente raro en sitios fluidos **[S]**. Respeta el toggle de movimiento reducido (ver `toggle-movimiento-reducido`).

#### `reveal-entrada-x400-stagger`
- **Qué es.** Tras el loader, elementos entran desde `x:400` con opacidad 0.
- **Sitios.** [GGouessan §8.3](../analisis/04-portafolios-creativos/guillaumegouessan.md#83-reveals-y-animaciones-de-entrada)
- **Variantes.** Ninguna.
- **Parámetros.** `x:400, opacity:0 → 0/1`, 1 s `expo.out`, stagger 0.1 s (+0.02 s por fila) y una línea-guía que crece en `scaleY`.
- **Dependencias.** GSAP.
- **Dificultad.** 1/5
- **No usarlo si.** El layout cambia de orden por breakpoint y el desplazamiento de 400 px sale fuera del viewport **[S]**.

#### `reveal-ventana-mask-blend`
- **Qué es.** Máscara de página animada con un SVG blanco con un rectángulo negro de esquinas redondeadas y `mix-blend-mode: screen`.
- **Sitios.** [SBS §8.3](../analisis/03-laboratorios-experiencias/sbs-storyline.md#83-reveals-y-animaciones-de-entrada)
- **Variantes.** Ninguna.
- **Parámetros.** SVG blanco + `rect` negro `rx`; `mix-blend-mode: screen`; la animación de la ventana (ver `preloader-logo-reveal` e), 2000 ms `easeInQuint`.
- **Dependencias.** CSS blend modes, SVG, animación (GSAP o react-spring).
- **Dificultad.** 2/5
- **No usarlo si.** Necesitas fondo transparente real debajo (el blend `screen` solo funciona sobre fondos oscuros) **[S]**.

#### `cover-wipe-bloque-blanco`
- **Qué es.** Un rectángulo blanco por bloque de texto que barre encima y revela el contenido.
- **Sitios.** [p5aholic §8.3](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md#83-reveals-y-animaciones-de-entrada)
- **Variantes.** Ninguna.
- **Parámetros.** `.cover-wrap::after` con `cover-out`/`cover-in`, 0.8 s, delay 0.4 s; marca de la UI en entrada y salida.
- **Dependencias.** CSS keyframes.
- **Dificultad.** 1/5
- **No usarlo si.** El fondo no es blanco plano (se nota el rectángulo) **[S]**.

#### `foto-negativo-revela`
- **Qué es.** Las fotos entran como negativos grises y se revelan en tiempos aleatorios.
- **Sitios.** [SBS §8.3](../analisis/03-laboratorios-experiencias/sbs-storyline.md#83-reveals-y-animaciones-de-entrada)
- **Variantes.** Ninguna.
- **Parámetros.** Revelado de 1.5–3.5 s aleatorios con velo blanco; pulso crema al hover (`scale .93→.85`).
- **Dependencias.** Shader/filtro de imagen en R3F.
- **Dificultad.** 3/5
- **No usarlo si.** Son imágenes de producto donde el color fiel importa desde el primer frame **[S]**.

#### `texto-lectura-por-caracter`
- **Qué es.** Párrafo cuyos caracteres pasan de un color casi invisible a su color final con el scroll.
- **Sitios.** [Junni §8.3](../analisis/01-estudios-agencias/junni.md#83-reveals-y-animaciones-de-entrada)
- **Variantes.** Ninguna.
- **Parámetros.** Cada carácter en `<span data-char>`, `scrub` con `stagger:.08`; About `#CCEA4E→#111`, Recruit `#2F3032→#F7F7F7`.
- **Dependencias.** GSAP ScrollTrigger, split manual.
- **Dificultad.** 2/5
- **No usarlo si.** El texto original (estado inicial) no tiene contraste mínimo y el lector con scroll rápido no lo ve **[S]**. Párrafos largos con cientos de spans penalizan el DOM.

#### `tablero-split-flap-losetas`
- **Qué es.** Muro de losetas de dos caras que voltean como un tablero de aeropuerto; una imagen se rebana entre las losetas.
- **Sitios.** [Junni §8.3](../analisis/01-estudios-agencias/junni.md#83-reveals-y-animaciones-de-entrada)
- **Variantes.** 6×6 losetas en desktop y 3×6 en móvil; el hover usa keyframes de rebote.
- **Parámetros.** Imagen rebanada con `background-position`; `rotateX 0→−180`, `elastic.out(0.8,0.4)`, 1.3 s, stagger `0.006` aleatorio (+`.002` startAt); abre el home tras el primer gesto (ver `intro-gate-primer-scroll`).
- **Dependencias.** GSAP; CSS 3D (`backface-visibility`).
- **Dificultad.** 3/5
- **No usarlo si.** El muro es la única forma de ver la imagen principal y hay usuarios con `prefers-reduced-motion`; 36 elementos 3D animados a la vez también cuestan en equipos modestos **[S]**.


## 6. Hover

Ningún sitio de la muestra anima todo. Los patrones de hover que mejor funcionan **eligen uno** y lo repiten (subrayado en Homunculus/Junni/TaoTajima; rueda de letras en Unseen/Utsubo/Oryzo; relleno en Homunculus/Utsubo). Kokuyo hace lo contrario deliberadamente: cero transición.

| Patrón | Efecto | Duración típica | Easing medido | Sitios |
|---|---|---|---|---|
| `hover-subrayado-animado` | línea que entra/sale | .25–.4 s | ease-out; `(.86,0,.07,1)`; `(.645,.045,.175,1)` | Homunculus, Junni, TaoTajima, SummerAft, Locomotive |
| `hover-texto-rueda` | letra sale, clon entra | .5 s + 14–15 ms/letra | `circ.inOut`; mixto | Unseen, Utsubo, Oryzo, TaoTajima, Locomotive |
| `hover-boton-relleno` | relleno que sube/entra | .18–.8 s | linear/ease/`expo` | Homunculus, Unseen, Utsubo, Oryzo, Kokuyo, Junni |
| `hover-imagen-flotante-lista` | miniatura que aparece | .2–.45 s | `(.23,1,.32,1)`; `Quart.easeOut` | Locomotive, GGouessan, TaoTajima |
| `hover-distorsion-webgl` | ripple en shader | continuo | — | Homunculus, TaoTajima |
| `hover-opacidad-instantanea` | `opacity:.5` | 0 ms | ninguno | Kokuyo |

#### `hover-subrayado-animado`
- **Qué es.** Una línea de 1–3 px que aparece, se encoge o cambia de lado al pasar sobre un enlace.
- **Sitios.** [Homunculus §8.4](../analisis/01-estudios-agencias/homunculus.md#84-hovers-y-micro-interacciones) · [Junni §8.4](../analisis/01-estudios-agencias/junni.md#84-hovers-y-micro-interacciones) · [Locomotive §8.4](../analisis/01-estudios-agencias/locomotive.md#84-hovers-y-micro-interacciones) · [TaoTajima §8.4](../analisis/04-portafolios-creativos/taotajima.md#84-hovers-y-micro-interacciones) · [SummerAft §9](../analisis/03-laboratorios-experiencias/summer-afternoon.md#9-componentes-inventario-y-especificaciones) · [Shader §8.4](../analisis/01-estudios-agencias/shader.md#84-hovers-y-micro-interacciones)
- **Variantes.** (a) `::after` de 1 px con `scale(0,1)→(1,1)` y `transform-origin right→left`, .25–.3 s ease-out; variante invertida para el correo grande (Homunculus). (b) Subrayado de 1 px `scaleX` con `cubic-bezier(.86,0,.07,1)` en .4 s que **entra por un lado y sale por el otro** (Junni). (c) 2 px (= el grosor del filete) con `text-underline-offset:.1em` y aparición **instantánea** (Locomotive). (d) `::after` de 1 px `scaleX(0→1)`, origin izquierdo, .3 s `(.645,.045,.175,1)`, con `scaleY(.8/.5)` en pantallas retina (TaoTajima). (e) Guion `::before` de 13×3 px que se **encoge** a `scaleX(.65)` en .4 s `(.5,0,.1,1)` con `transform-origin:0 50%` (SummerAft). (f) Sin animación: subrayado fijo y hover = peso medium→bold + brillo (Shader).
- **Parámetros.** Duración .25–.4 s en las variantes con transición (a, b, d, e); (c) es instantánea y (f) no anima la línea.
- **Dependencias.** CSS puro.
- **Dificultad.** 1/5
- **No usarlo si.** El sitio ya tiene otro hover dominante (rueda, relleno): mezclar dos lenguajes en el mismo nivel de jerarquía resta **[S]**. Utsubo no lo usa (su hover es la rueda de letras).

#### `hover-texto-rueda`
- **Qué es.** Cada letra del enlace sale por arriba mientras una copia entra desde abajo (o cambia de estilo), con stagger por carácter.
- **Sitios.** [Unseen §8.4](../analisis/01-estudios-agencias/unseen.md#84-hovers-y-micro-interacciones) · [Utsubo §8.4](../analisis/01-estudios-agencias/utsubo.md#84-hovers-y-micro-interacciones) · [Oryzo §8.4](../analisis/02-producto-marca-campana/oryzo.md#84-hovers-y-micro-interacciones) · [TaoTajima §8.4](../analisis/04-portafolios-creativos/taotajima.md#84-hovers-y-micro-interacciones) · [Locomotive §8.4](../analisis/01-estudios-agencias/locomotive.md#84-hovers-y-micro-interacciones)
- **Variantes.** (a) Texto duplicado en dos capas que ruedan carácter a carácter y cambian a Saol italic, `circ.inOut`, stagger .014 (Unseen). (b) Cada letra en `span.ha-itm` con copia ámbar `::after{content:var(--char)}`; hover desplaza −100 % y la copia entra con `skew ±10°`, .5 s, +15 ms por letra, todo bajo `pointer:fine` (Utsubo). (c) *Flipper*: clon bajo máscara que sube −100 % con `backOut`, stagger que sigue la dirección del mouse, más `nav:hover li{opacity:.5}` y velo oscuro de la página (Oryzo). (d) Número y título de la fila salen por `overflow:hidden` (`translateY(25px)` / `−120%`), .5 s `(.215,.61,.355,1)` (TaoTajima). (e) **Shuffle de grafemas**: 4×62.5 ms en links, botones, filas y títulos, con `[data-hover-shuffle]`, Fisher–Yates por palabra y `aria-label` con el texto original (Locomotive).
- **Parámetros.** Stagger 14–15 ms por letra; .5 s totales; limitar con `@media (pointer:fine)`.
- **Dependencias.** GSAP + SplitText (a, c), CSS + JS pequeño (b, d), JS propio (e).
- **Dificultad.** 2/5 (d), 3/5 (a–c, e).
- **No usarlo si.** Hay lectores de pantalla (Locomotive mitiga con `aria-label` pero documenta el riesgo de que su función reescriba `innerText`) o en dispositivos táctiles (no hay hover) **[S]**.

#### `hover-boton-relleno`
*Variante absorbida: `flip-boton-3d` (Junni).*
- **Qué es.** Botón píldora cuyo relleno de color entra al hover (desde abajo, desde un lado o por escala) y el texto invierte.
- **Sitios.** [Homunculus §8.4](../analisis/01-estudios-agencias/homunculus.md#84-hovers-y-micro-interacciones) · [Unseen §8.4](../analisis/01-estudios-agencias/unseen.md#84-hovers-y-micro-interacciones) · [Utsubo §8.4](../analisis/01-estudios-agencias/utsubo.md#84-hovers-y-micro-interacciones) · [Oryzo §8.4](../analisis/02-producto-marca-campana/oryzo.md#84-hovers-y-micro-interacciones) · [Kokuyo §8.4](../analisis/02-producto-marca-campana/kokuyo.md#84-hovers-y-micro-interacciones) · [Junni §9](../analisis/01-estudios-agencias/junni.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** (a) Relleno `scaleY` que sube desde abajo (origin `top left → bottom left`, 0.2 s) y texto que invierte a `#000` (Homunculus). (b) Píldora cuyo relleno sube, texto que rueda a la capa clonada y borde SVG que se redibuja con 3 máscaras (`expo.in/out`) (Unseen). (c) Píldora `#04171F` de 43×29 cuyo `::after` crema entra con `scale(0) skew(25deg)→1` en .8 s (Utsubo). (d) Píldora crema que invierte a negro en .18 s (solo entrada); variante `.is-dark` con borde naranja y glow interior en .25 s (Oryzo). (e) Fondo que oscurece con `oklch(from var(--keycolor) calc(l − .02) calc(c*1.02) h)` **sin transición** (Kokuyo). (f) CTA sin caja que rueda `rotateX(-90deg)` en 0.2 s y revela una pastilla rellena (Junni `flip-boton-3d`).
- **Parámetros.** Entre .18 y .8 s; las animaciones rápidas (.18–.25 s) son de producto, las lentas (.8 s) de experiencia.
- **Dependencias.** CSS (a, d, e, f), GSAP (b), pseudo-elementos (c).
- **Dificultad.** 1/5 (a, d, e), 3/5 (b).
- **No usarlo si.** El botón es una acción destructiva o de formulario donde el movimiento distrae; tampoco si el relleno cambia el contraste a menos de 4.5:1 en el estado hover **[S]**.

#### `hover-opacidad-instantanea`
- **Qué es.** Hover = `opacity:.5` sin transición; se implementa con una clase `_hover` puesta por pointer events (no `:hover`).
- **Sitios.** [Kokuyo §8.4](../analisis/02-producto-marca-campana/kokuyo.md#84-hovers-y-micro-interacciones)
- **Variantes.** Ninguna.
- **Parámetros.** `opacity:.5`, `transition:none`, en todos los links, cards y botones.
- **Dependencias.** JS pequeño para pointer events (evita el hover fantasma en touch).
- **Dificultad.** 1/5
- **No usarlo si.** Buscas "premium suave": es una decisión sobria y funcional, no cinematográfica **[S]**.

#### `hover-imagen-flotante-lista`
*Variante absorbida: `hover-push-roll-lista` (GGouessan).*
- **Qué es.** Al pasar sobre una fila de un índice, aparece una imagen de preview asociada.
- **Sitios.** [Locomotive §8.4](../analisis/01-estudios-agencias/locomotive.md#84-hovers-y-micro-interacciones) · [GGouessan §8.4](../analisis/04-portafolios-creativos/guillaumegouessan.md#84-hovers-y-micro-interacciones) · [TaoTajima §8.4](../analisis/04-portafolios-creativos/taotajima.md#84-hovers-y-micro-interacciones)
- **Variantes.** (a) La miniatura se abre **entre las palabras** de la fila (`width 0→1.5em`, .45 s / .2 s `cubic-bezier(.23,1,.32,1)`); en el índice de Work es una miniatura flotante (Locomotive). (b) La preview no sigue al cursor: se pinta en la **pantalla del monitor 3D** (canvas 2D 256×256, mosaico `repeat(6.5,4)`), con corte seco (GGouessan). (c) Miniaturas flotantes con lerp .1–.15 que entran desde `addY=300` (`Quart.easeOut`) y en hover escalan 1.25 con `Back.easeOut` (TaoTajima). (d) *Push-roll*: el contenido se desplaza 50 % de su ancho y en el hueco se dibuja una barra de gradiente (`scaleX 0→.99999`) en .6 s `(.19,1,.22,1)` con delays cruzados de .04 s (GGouessan).
- **Parámetros.** Lerp .1–.15 para seguir; `Quart.easeOut` en entradas.
- **Dependencias.** CSS/GSAP (a, c, d); three.js (b).
- **Dificultad.** 2/5 (a, d), 4/5 (b).
- **No usarlo si.** Sin hover (touch) el patrón desaparece: hay que ofrecer la misma información fija en móvil **[S]**.

#### `hover-distorsion-webgl`
- **Qué es.** La miniatura (imagen o video) se deforma con un ripple localizado cuando el mouse se acerca.
- **Sitios.** [Homunculus §8.7](../analisis/01-estudios-agencias/homunculus.md#87-webgl-3d-y-shaders) · [TaoTajima §8.7](../analisis/04-portafolios-creativos/taotajima.md#87-webgl-3d-y-shaders)
- **Variantes.** (a) La distorsión se activa por proximidad del mouse (estela verde) y `waveScale` sube `4→15.5` al abrir el detalle (Homunculus). (b) Ripple local en vertex shader `sin(t+dist/32)·24` con radio de 300 px, parallax interno y reemplazo de la miniatura por el video del trabajo (TaoTajima).
- **Parámetros.** Radio 300 px (TaoTajima); `waveScale 4→15.5` (Homunculus).
- **Dependencias.** three.js con ShaderMaterial; texturas de video.
- **Dificultad.** 4/5
- **No usarlo si.** La imagen es contenido informativo (un gráfico, un texto) que debe leerse sin deformación **[S]**.

#### `titulo-contorno-fantasma-hover`
- **Qué es.** El título alterna entre relleno sólido y contorno con dos spans superpuestos.
- **Sitios.** [p5aholic §8.4](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md#84-hovers-y-micro-interacciones)
- **Variantes.** Ninguna.
- **Parámetros.** `-webkit-text-stroke: 1.5px`, opacidad 0.35, 0.3 s `(.3,.1,.2,1)`; solo dentro de `@media (hover:hover)`.
- **Dependencias.** CSS.
- **Dificultad.** 1/5
- **No usarlo si.** El título es largo o de peso fino: el contorno de 1.5 px sobre trazos delgados se pierde **[S]**.

#### `hover-parpadeo-senal`
- **Qué es.** Hover instantáneo con salida lenta y parpadeos breves, como una señal analógica.
- **Sitios.** [SBS §8.4](../analisis/03-laboratorios-experiencias/sbs-storyline.md#84-hovers-y-micro-interacciones)
- **Variantes.** Ninguna.
- **Parámetros.** Entrada .005 s, salida .4 s; parpadeos de 50–100 ms (`invert` 0→40 %, `#fff↔#efefef`).
- **Dependencias.** CSS.
- **Dificultad.** 1/5
- **No usarlo si.** Hay usuarios con fotosensibilidad: el parpadeo debe respetar `prefers-reduced-motion` **[S]**.

#### `ui-keyframes-ishover`
- **Qué es.** Una clase `.isHover` añadida 2/60 s tras `mouseenter` y retirada 1 s después, para que el keyframe siempre corra completo.
- **Sitios.** [TaoTajima §8.4](../analisis/04-portafolios-creativos/taotajima.md#84-hovers-y-micro-interacciones)
- **Variantes.** Ninguna.
- **Parámetros.** Delay 2/60 s al entrar, retiro a 1 s.
- **Dependencias.** JS + CSS keyframes.
- **Dificultad.** 1/5
- **No usarlo si.** El elemento es táctil (el `mouseenter` no es fiable) **[S]**.

#### `loop-ocioso-ui`
- **Qué es.** Tras un tiempo sin actividad, la UI dispara keyframes de "respiración" en sus botones.
- **Sitios.** [TaoTajima §8.4](../analisis/04-portafolios-creativos/taotajima.md#84-hovers-y-micro-interacciones)
- **Variantes.** Ninguna.
- **Parámetros.** Cada 6 s (reiniciado por actividad), `html.isLoop` 0.8 s; dispara los loops de hamburguesa, PLAY y back-to-top.
- **Dependencias.** JS + CSS.
- **Dificultad.** 1/5
- **No usarlo si.** Hay lectores de pantalla o `prefers-reduced-motion` **[S]**.

#### `flecha-cta-reentrante`
- **Qué es.** Flecha dentro de un círculo que sale y re-entra al hover, con máquina de estados.
- **Sitios.** [Kokuyo §8.4](../analisis/02-producto-marca-campana/kokuyo.md#84-hovers-y-micro-interacciones)
- **Variantes.** Ninguna.
- **Parámetros.** Sale a +70 % en 225 ms `cubic-bezier(.1,0,1,.5)` y re-entra desde −60 % en 1.1 s `cubic-bezier(0,.5,.5,1)`; clases `_move/_loop/_loopend`.
- **Dependencias.** CSS + JS pequeño.
- **Dificultad.** 2/5
- **No usarlo si.** Hay muchos CTA en la misma vista: el re-entrar de 1.1 s los hace competir **[S]**.

## 7. Cursor y gesto

Ocho de los 14 sitios reemplazan o decoran el cursor (Shader solo cambia el estilo del cursor nativo); Unseen y Utsubo mantienen el cursor nativo visible. Los casos de arrastre/gesto (drag, hold, joystick) se agrupan aquí porque comparten reglas: cursor `grab`/`grabbing`, umbrales de gesto y equivalente táctil.

| Patrón | Tamaño / forma | Seguimiento | Sitios |
|---|---|---|---|
| `cursor-custom` | 15–80 px, anillo o punto | lerp .1–.2; alpha 40 (p5aholic) | Homunculus, Unseen, p5aholic, Junni, SBS |
| `cursor-con-etiqueta` | 120–150 px o píldora | lerp .1; muelle 500/50 | Homunculus, Junni, Unseen, Utsubo, Oryzo, SBS, Locomotive |
| `cursor-blend-difference` | texto/cursor con `difference` | igual que el cursor base | Junni, p5aholic |
| `boton-magnetico` | atracción 20 % del offset | resorte alpha 10 | Unseen, p5aholic |
| `drag-para-explorar` | `grab/grabbing` | inercia .96–.975 | Homunculus, Unseen, Shader, SBS, SummerAft |

#### `cursor-custom`
- **Qué es.** Un elemento que sigue al mouse, con estados por tamaño y forma según lo que se señale.
- **Sitios.** [Homunculus §8.5](../analisis/01-estudios-agencias/homunculus.md#85-cursor) · [Unseen §8.5](../analisis/01-estudios-agencias/unseen.md#85-cursor) · [p5aholic §8.5](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md#85-cursor) · [Junni §8.5](../analisis/01-estudios-agencias/junni.md#85-cursor) · [SBS §8.5](../analisis/03-laboratorios-experiencias/sbs-storyline.md#85-cursor)
- **Variantes.** (a) Retícula circular de 20 px (borde 2 px `.45`) con lerp 0.10 que crece a 80/160 px y se ancla al botón; oculta ≤1024 px (Homunculus). (b) Anillo de 2.2rem (borde 1.5 px) con lerp .2 y *squeeze* por velocidad, **sin ocultar el cursor nativo**; se elimina en touch (Unseen). (c) Punto de 15 px con lag exponencial (alpha 40) y estados por clase: `on-title` ×3.5, `on-text` ×2.5, `on-color` ×3.5 + 15 % (p5aholic). (d) Estela *gooey* de celdas de 60 px (TTL 0.2 s) con filtro SVG que deja solo un contorno de 2 px (Junni). (e) Capa fixed con `z-index` 997 con anillo de progreso/× y botón de regreso (SBS).
- **Parámetros.** Lerp .1–.2; ocultar bajo 1024 px o en touch.
- **Dependencias.** rAF o GSAP ticker; `getBoundingClientRect` para anclar.
- **Dificultad.** 2/5
- **No usarlo si.** El público es principalmente móvil o la tarea es de formulario: un cursor retrasado es peor que el nativo **[S]**. Mantén el nativo visible, como Unseen y Utsubo.

#### `cursor-con-etiqueta`
- **Qué es.** El cursor muestra un texto o ícono contextual (arrastrar, ver, mantener) que cambia según el elemento.
- **Sitios.** [Homunculus §8.5](../analisis/01-estudios-agencias/homunculus.md#85-cursor) · [Junni §8.5](../analisis/01-estudios-agencias/junni.md#85-cursor) · [Unseen §8.5](../analisis/01-estudios-agencias/unseen.md#85-cursor) · [Utsubo §8.5](../analisis/01-estudios-agencias/utsubo.md#85-cursor) · [Oryzo §8.5](../analisis/02-producto-marca-campana/oryzo.md#85-cursor) · [SBS §8.5](../analisis/03-laboratorios-experiencias/sbs-storyline.md#85-cursor) · [Locomotive §8.5](../analisis/01-estudios-agencias/locomotive.md#85-cursor) · [Shader §8.5](../analisis/01-estudios-agencias/shader.md#85-cursor)
- **Variantes.** (a) Sin texto: estados por tamaño y anclaje al `getBoundingClientRect` del elemento (Homunculus). (b) Anillo SVG de texto (`textPath`) "SCROLL DOWN・"/"MORE DETAIL・" que gira 15 s y sigue con lerp 0.1; el texto cambia por `data-circle-cursor` (Junni). (c) Estados `drag` (flechas + anillo de progreso), `video` (play/pause + progreso), `hold` ("Click & Hold") y `hide` (Unseen). (d) Botón circular de 120 px (anillo 150) "HOLD TO INTERACT" que sigue al mouse con `transition: transform .5s cubic-bezier(.19,1,.22,1)` y throttle 500→30 ms (Utsubo). (e) Cursor solo dentro de un overlay de video: círculo de 3.5em con ícono play/pausa y estado "close" (×), 1:1 sin suavizado (Oryzo). (f) Píldora negra que sigue con muelle 500/50 y cambia de instrucción a "Nombre — Lugar" (SBS). (g) Estela de fotos que sigue al mouse (lerp .1, spawn cada 80 px, rotación ±8°) en Careers; en móvil spawn autónomo cada 500 ms (Locomotive). (h) Variante pobre: solo cambia `body.style.cursor` entre `default/pointer/grab/grabbing` (Shader).
- **Parámetros.** Throttle 500→30 ms (Utsubo); lerp .1; spawn por distancia (80 px) en (g).
- **Dependencias.** JS propio; GSAP o react-spring (f).
- **Dificultad.** 2/5 (a, e, h), 3/5 (b–d, f, g).
- **No usarlo si.** El texto del cursor transmite información esencial que el usuario no tiene en otro sitio: no existe en táctil **[S]**.

#### `cursor-blend-difference`
- **Qué es.** El cursor o un anillo de texto usa `mix-blend-mode: difference` para invertirse sobre cualquier fondo.
- **Sitios.** [Junni §8.5](../analisis/01-estudios-agencias/junni.md#85-cursor) · [p5aholic §8.5](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md#85-cursor)
- **Variantes.** (a) Texto del anillo con `difference` sobre el CTA "ABOUT JUNNI" (Junni). (b) Cursor y UI del visor con `difference` (p5aholic).
- **Parámetros.** Sin parámetros numéricos propios.
- **Dependencias.** CSS blend modes.
- **Dificultad.** 1/5
- **No usarlo si.** El contraste sobre fondos medios cae mucho: Locomotive mide ≈2.2:1 en zonas rojas con su header en `difference` **[S]**.

#### `boton-magnetico`
- **Qué es.** Un elemento se desplaza hacia el cursor y/o el cursor "salta" al centro del elemento.
- **Sitios.** [Unseen §8.5](../analisis/01-estudios-agencias/unseen.md#85-cursor) · [p5aholic §8.5](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md#85-cursor)
- **Variantes.** (a) El cursor salta al centro del link y su anillo se ensancha al ancho del elemento (`expo.out .2 s` + `expo.inOut .65 s`) (Unseen). (b) Swatches que se desplazan hacia el mouse (20 % del offset) y atraen al cursor (k=0.8, k2=1.2, área 64 px, resorte alpha 10) (p5aholic).
- **Parámetros.** Área 64 px; 20 % del offset.
- **Dependencias.** JS + cursor propio.
- **Dificultad.** 3/5
- **No usarlo si.** El elemento es un enlace de texto corrido; el cursor "saltando" desorienta **[S]**.

#### `drag-para-explorar`
- **Qué es.** El usuario navega arrastrando (con el cursor `grab`/`grabbing` o con el dedo), con inercia y límites.
- **Sitios.** [Homunculus §8.2](../analisis/01-estudios-agencias/homunculus.md#82-scroll) · [Unseen §8.5](../analisis/01-estudios-agencias/unseen.md#85-cursor) · [Shader §8.5](../analisis/01-estudios-agencias/shader.md#85-cursor) · [SBS §8.2](../analisis/03-laboratorios-experiencias/sbs-storyline.md#82-scroll) · [SummerAft §9](../analisis/03-laboratorios-experiencias/summer-afternoon.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** (a) Cinta móvil y scroll táctil de "Inside" con inercia 0.975 (Homunculus). (b) `/world`: esfera de tarjetas con inercia `.96` y sliders de casos con cursor drag (Unseen). (c) Carrusel con `grab/grabbing` y offset acotado al 20 % del ancho; confirma cambio al 10 % (Shader). (d) Cámara sobre un plano grande: `useDrag` en `body` + `useSpring` tensión 200 / fricción 40 (SBS). (e) Mantener y arrastrar dirige al personaje; en touch, joystick flotante bajo el dedo (75 px = máximo) (SummerAft).
- **Parámetros.** Inercia .96–.975; umbral de confirmación 10 % (Shader); joystick 75 px.
- **Dependencias.** pointer events; react-use-gesture/react-spring (d).
- **Dificultad.** 3/5
- **No usarlo si.** El contenido exige scroll normal para accesibilidad: si usas drag, ofrece flechas o teclado (Shader da flechas y clic por zonas) **[S]**.

#### `interaccion-hold-para-revelar`
- **Qué es.** Mantener presionado detona una interacción (explosión, cámara cercana, ralentí).
- **Sitios.** [Utsubo §8.5](../analisis/01-estudios-agencias/utsubo.md#85-cursor)
- **Variantes.** En táctil es TAP + "TAP ANYWHERE TO CLOSE".
- **Parámetros.** Umbral de hold ≥150 ms; bloqueo mínimo de 4 s; marca de completado a 1.1 s en `localStorage`.
- **Dependencias.** pointer events, `localStorage` (con try/catch), three.js.
- **Dificultad.** 3/5
- **No usarlo si.** El hold es la única forma de acceder al contenido: añade alternativa de teclado **[S]**.

#### `easter-egg-secuencia-teclas`
- **Qué es.** Una secuencia de teclas oculta dispara un evento especial; una pista en el DOM guía al curioso.
- **Sitios.** [GGouessan §8.5](../analisis/04-portafolios-creativos/guillaumegouessan.md#85-cursor)
- **Variantes.** Ninguna.
- **Parámetros.** Secuencia O-U-T por `keyup`, pista con letras del párrafo que se encienden; vuelo de cámara con MotionPathPlugin, 7 s `cubic.inOut`.
- **Dependencias.** GSAP MotionPathPlugin.
- **Dificultad.** 3/5
- **No usarlo si.** El easter egg tapa contenido clave; debe ser reversible **[S]**.

#### `secretos-por-proximidad`
- **Qué es.** Objetos escondidos que se activan cuando el avatar se acerca, con toast y contador.
- **Sitios.** [SummerAft §9](../analisis/03-laboratorios-experiencias/summer-afternoon.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** Ver `contador-numerico` (variante c, el contador "N/5").
- **Parámetros.** Radio de activación 2–10 u; cierre con panel de agradecimiento.
- **Dependencias.** Lógica de proximidad por frame; UI en Svelte.
- **Dificultad.** 2/5
- **No usarlo si.** No hay mundo explorable **[S]**.

## 8. Transición de página

Cuatro escuelas: **cortina DOM** (la mayoría), **warp/zoom en WebGL** (canvas persistente), **elemento compartido** (el elemento "viaja") y **transición continua en shader** (TaoTajima).

| Patrón | Mecanismo | Duración medida | Librería de routing | Sitios |
|---|---|---|---|---|
| `transicion-pagina-overlay` | cortina / celdas / loader | .25 s – 1.6 s | Swup, Taxi.js, Barba, Highway, Vue transitions | Homunculus, Junni, Locomotive, p5aholic, Utsubo, Unseen, SummerAft |
| `transicion-pagina-webgl` | dos render targets / shader | 1.3–3 s | propio, Highway | Homunculus, Shader, Unseen, TaoTajima |
| `transicion-elemento-compartido` | el mesh/bloque se expande o se scrubbea | 1.2 s + .8 s; scrub | Swup, Barba, Highway | Junni, Locomotive, Unseen |
| `zoom-lista-esquinas-desfasadas` | esquinas del plano animadas | 1.2 s + 1.5 s | propio | TaoTajima |

#### `transicion-pagina-overlay`
- **Qué es.** El cambio de ruta se tapa con una cortina, un grid de celdas, un loader o el propio menú, mientras se cambia el contenido.
- **Sitios.** [Homunculus §8.6](../analisis/01-estudios-agencias/homunculus.md#86-transiciones-de-página) · [Junni §8.6](../analisis/01-estudios-agencias/junni.md#86-transiciones-de-página) · [Locomotive §8.6](../analisis/01-estudios-agencias/locomotive.md#86-transiciones-de-página) · [p5aholic §8.6](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md#86-transiciones-de-página) · [Utsubo §8.6](../analisis/01-estudios-agencias/utsubo.md#86-transiciones-de-página) · [Unseen §8.6](../analisis/01-estudios-agencias/unseen.md#86-transiciones-de-página) · [SummerAft §8.6](../analisis/03-laboratorios-experiencias/summer-afternoon.md#86-transiciones-de-página)
- **Variantes.** (a) Overlay Contact con cortina `y −100%→0` en 0.5 s `power2.inOut` y contenido `top 47→50 %` (Homunculus). (b) Swup 4 + **cuadrícula de 14×8** (7 columnas en móvil) de celdas `#111` con delay `0.03·(fila+rand 5)`, 0.4 s `power3.inOut` en entrada y `power2` en salida (Junni). (c) PJAX de 250 ms donde **todo el texto visible se baraja** (1 grafema cada 62.5 ms) y cambia el color de tema; Barba `default` (Locomotive). (d) Cortinillas blancas con `mode:"out-in"`, hooks JS (`sleep`) y clases `enter-active/leave-active`; 1.2 s (1.6 s hacia un `day`) (p5aholic). (e) Taxi.js con la cortina negra del menú (600–1000 ms) y canvas/audio persistentes (Utsubo). (f) `NakedLoader` blanco/color si el destino tarda >500 ms; loader de entrada de 1 s `expo.inOut` (Unseen). (g) Overlay de color en el shader + tarjeta que entra escalando desde 0 con giro −40°→1° en cascada de 2 s `inOut3` (SummerAft).
- **Parámetros.** Rango .25 s (Locomotive) a 1.6 s (p5aholic); lo habitual en sitios de agencia es .4–1 s.
- **Dependencias.** Swup 4.7 / Taxi.js / Barba 2.9.7 / Highway 2.2.0 / Vue transitions (p5aholic).
- **Dificultad.** 3/5
- **No usarlo si.** El sitio es de contenido y las páginas cargan rápido: una cortina de 1 s en cada click penaliza **[S]**. Muestra el loader solo si el destino tarda (Unseen: >500 ms).

#### `transicion-pagina-webgl`
- **Qué es.** El cambio de página/escena ocurre dentro del canvas, mezclando dos escenas con un shader.
- **Sitios.** [Homunculus §8.6](../analisis/01-estudios-agencias/homunculus.md#86-transiciones-de-página) · [Shader §8.6](../analisis/01-estudios-agencias/shader.md#86-transiciones-de-página) · [Unseen §8.6](../analisis/01-estudios-agencias/unseen.md#86-transiciones-de-página) · [TaoTajima §8.6](../analisis/04-portafolios-creativos/taotajima.md#86-transiciones-de-página)
- **Variantes.** (a) Warp polar con máscara de blobs rojo/verde en un RT a 0.3× de resolución, 2 s `power2.inOut` (Homunculus). (b) Compositor de dos render targets con modos `fade/direct/overlay/below` (secciones) y *page-curl* de papel con spring/tween de 1.3 s (subpáginas) (Shader). (c) Zoom-through entre dos render targets (3 s `power4.inOut`) y wipe direccional al color del proyecto (2 s) (Unseen). (d) Transición continua entre dos videos en un fragment shader matemático (barrido diagonal por delay `(1,2)`, estiramiento por `accel (.5,2)`, onda solo durante la transición, UV en espejo, `rgb*.7`), sin textura de displacement (TaoTajima).
- **Parámetros.** 1.3–3 s; RT reducido a 0.3× en Homunculus para bajar costo.
- **Dependencias.** three.js con dos `WebGLRenderTarget` y un quad de composición.
- **Dificultad.** 5/5
- **No usarlo si.** No hay canvas persistente entre rutas (si recargas el canvas en cada página, no hay "dos escenas" que mezclar) **[S]**.

#### `transicion-elemento-compartido`
- **Qué es.** Un elemento de la página de origen se transforma en el hero de la de destino.
- **Sitios.** [Locomotive §8.6](../analisis/01-estudios-agencias/locomotive.md#86-transiciones-de-página) · [Junni §8.6](../analisis/01-estudios-agencias/junni.md#86-transiciones-de-página) · [Unseen §8.6](../analisis/01-estudios-agencias/unseen.md#86-transiciones-de-página)
- **Variantes.** (a) "Next Project": el bloque inferior replica el hero del siguiente case study; el scroll scrubbea una timeline y al completarse navega con `barba.go()` (Locomotive). (b) El mesh WebGL del proyecto se expande al KV del caso (1.2 s / 0.8 s `power2.out`, columnas con retraso por `uv.x`) y después caen las persianas (Junni). (c) Los planos del footer mezclan color y título con scrub por rueda acumulada (2·`innerHeight`) y redirección con Highway (Unseen).
- **Parámetros.** Umbral de scrub = 2·`innerHeight` (Unseen).
- **Dependencias.** Barba/Swup/Highway + GSAP; three.js en (b, c).
- **Dificultad.** 4/5
- **No usarlo si.** La navegación puede ser directa (deep link): el estado de origen no existe y hay que preparar un fallback **[S]**.

#### `zoom-lista-esquinas-desfasadas`
- **Qué es.** Transición lista↔slide moviendo las 4 esquinas del plano con inicios desfasados.
- **Sitios.** [TaoTajima §8.6](../analisis/04-portafolios-creativos/taotajima.md#86-transiciones-de-página)
- **Variantes.** Ninguna.
- **Parámetros.** Inicios `[0,.1,.2,.3]` en orden aleatorio; sway en Z; 1.2 s + 1.5 s con `Cubic/Quad.easeInOut`.
- **Dependencias.** three.js con vértices por esquina.
- **Dificultad.** 4/5
- **No usarlo si.** El plano no es una malla deformable **[S]**.

## 9. Navegación y cromo

Tres arquetipos: **cajón/overlay** (menú que ocupa pantalla), **navegación como escena** (SBS, p5aholic: sin header clásico) y **cromo mínimo** (GCaps, Kokuyo).

#### `menu-overlay-fullscreen`
- **Qué es.** Menú que se abre como panel o pantalla completa sobre el contenido.
- **Sitios.** [Homunculus §9](../analisis/01-estudios-agencias/homunculus.md#9-componentes-inventario-y-especificaciones) · [Junni §9](../analisis/01-estudios-agencias/junni.md#9-componentes-inventario-y-especificaciones) · [Locomotive §9](../analisis/01-estudios-agencias/locomotive.md#9-componentes-inventario-y-especificaciones) · [Unseen §9](../analisis/01-estudios-agencias/unseen.md#9-componentes-inventario-y-especificaciones) · [Utsubo §9](../analisis/01-estudios-agencias/utsubo.md#9-componentes-inventario-y-especificaciones) · [Kokuyo §9](../analisis/02-producto-marca-campana/kokuyo.md#9-componentes-inventario-y-especificaciones) · [Oryzo §9](../analisis/02-producto-marca-campana/oryzo.md#9-componentes-inventario-y-especificaciones) · [SummerAft §8.6](../analisis/03-laboratorios-experiencias/summer-afternoon.md#86-transiciones-de-página) · [TaoTajima §8.6](../analisis/04-portafolios-creativos/taotajima.md#86-transiciones-de-página)
- **Variantes.** (a) Contact como overlay full-screen con correo a 70 px (Homunculus). (b) Tarjeta `#111` radio 20 px que **crece desde el botón circular** (340 px desktop, casi pantalla completa en móvil), ítems en cascada (Junni). (c) Menú móvil `#312DFB` a pantalla completa, items en serif 49 px alineados abajo, sin animación, con focus-trap y Esc (Locomotive). (d) Panel derecho `#f1edeb` de 41rem (pantalla completa en móvil) con ítems serif de 90 px y cambio carácter a carácter a cursiva (Unseen). (e) Overlay negro con About/Contact a 96 px peso 100, logo 3D central y wipe por `mask-image` con `--apg-1/--apg-2` animadas por GSAP (`power2.out .3 s`, stagger .15 s) (Utsubo). (f) `<dialog>` modal nativo con el mosaico `gnavi` de la home, sin animación de contenedor y con las cards entrando por stop-motion; botón "///" (Kokuyo). (g) En móvil: píldora "• MENU" con borde dashed → cajón lateral de 295 px `translate(101%)→0` en .5 s con velo `#201914bf` (Oryzo). (h) Panel Info a pantalla completa que lava la escena al 90 % con `#FFF9EE` en 1 s `power2.inOut` y baja el audio a ×.4 (SummerAft). (i) El menú es una vista de lista blanca a pantalla completa y la hamburguesa se transforma en X por escalado de barras (TaoTajima).
- **Parámetros.** Item principal entre 49 y 96 px; fondos casi opacos; el cajón lateral de Oryzo usa 295 px.
- **Dependencias.** GSAP (b, e), `<dialog>` nativo (f), CSS (c, g).
- **Dificultad.** 2/5 (c, f, g), 3/5 (b, d, e).
- **No usarlo si.** El sitio tiene 3–4 secciones y cabe en una barra: el overlay añade un click **[S]**. Junni documenta un antipatrón: botón vacío sin `aria-label` ni `aria-expanded`; no copiar.

#### `header-auto-ocultable`
- **Qué es.** El header se esconde al bajar y reaparece al subir.
- **Sitios.** [GCaps §8.2](../analisis/02-producto-marca-campana/google-caps.md#82-scroll) · [Kokuyo §8.2](../analisis/02-producto-marca-campana/kokuyo.md#82-scroll) · [Unseen §8.2](../analisis/01-estudios-agencias/unseen.md#82-scroll) · [Locomotive §9](../analisis/01-estudios-agencias/locomotive.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** (a) `translate3d(0,-140px,0)` en .4 s al bajar; reaparece con sombra Material al subir (GCaps). (b) *Headroom* propio (`_standby/_hidden/_forcestay/_prepared`) con `transform .4s cubic-bezier(0,.5,0,1)`, transición activada tras el primer frame; clones por slide recortados con `clip-path` (Kokuyo). (c) En casos, el nav sale hacia la derecha al hacer scroll (`expo.in`, stagger −.04) y los puntos del menú se separan (Unseen). (d) Locomotive: la regla CSS existe pero **no está activa** (regla muerta).
- **Parámetros.** .4 s en las dos variantes con transición CSS.
- **Dependencias.** scroll + rAF + clase.
- **Dificultad.** 1/5
- **No usarlo si.** La navegación es la acción principal de la página (apps, listados): esconder el header cuesta orientación **[S]**.

#### `header-logo-acoplable`
- **Qué es.** Un solo SVG de logo gigante en el hero que se encoge y viaja al header sin crossfade.
- **Sitios.** [Oryzo §9](../analisis/02-producto-marca-campana/oryzo.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** Ninguna.
- **Parámetros.** Entre 225 y 450 px de scroll, `cubicInOut`.
- **Dependencias.** SVG + scroll mapping (sin librería).
- **Dificultad.** 3/5
- **No usarlo si.** El logo no tiene una forma que soporte escalar a 40 px sin perder lectura **[S]**.

#### `header-estado-claro-oscuro`
- **Qué es.** Header, sns y menú cambian de color según la vista (blanco sobre video, negro sobre lista).
- **Sitios.** [TaoTajima §8.2](../analisis/04-portafolios-creativos/taotajima.md#82-scroll)
- **Variantes.** Dos estados globales `isSlide`/`isList`.
- **Parámetros.** `color .5s linear .5s` (el delay espera al fundido del canvas).
- **Dependencias.** CSS + clases globales.
- **Dificultad.** 1/5
- **No usarlo si.** Hay más de dos fondos posibles: pasa a `mix-blend-mode: difference` **[S]**.

#### `blur-progresivo-header`
- **Qué es.** Capa fija que difumina con intensidad creciente el contenido que pasa bajo el header.
- **Sitios.** [Utsubo §9](../analisis/01-estudios-agencias/utsubo.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** Ninguna.
- **Parámetros.** `div.progressive-blur` fijo de 200 px con capas de `backdrop-filter` crecientes (páginas internas).
- **Dependencias.** `backdrop-filter`.
- **Dificultad.** 2/5
- **No usarlo si.** La página tiene muchos elementos animados bajo el header (el `backdrop-filter` es caro) **[S]**.

#### `nav-vineta-tachado`
- **Qué es.** Viñeta cuadrada que se estira hasta tachar el ítem; la página actual queda tachada.
- **Sitios.** [Junni §9](../analisis/01-estudios-agencias/junni.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** Ninguna.
- **Parámetros.** Transición viñeta→tachado .1 s + .3 s.
- **Dependencias.** CSS.
- **Dificultad.** 1/5
- **No usarlo si.** El tachado puede leerse como "deshabilitado" en un público general **[S]**.

#### `paginacion-capitulos-puntos`
- **Qué es.** Puntos verticales de navegación por capítulos de una experiencia scrolleada.
- **Sitios.** [Utsubo §9](../analisis/01-estudios-agencias/utsubo.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** Ninguna.
- **Parámetros.** 5 puntos de 4 px en celdas de 44 px a la derecha, etiqueta al hover y halo ámbar en el actual; click → autoscroll.
- **Dependencias.** `progress` global; GSAP ScrollTo.
- **Dificultad.** 2/5
- **No usarlo si.** Hay más de ~7 capítulos **[S]**.

#### `scroll-indicator-pulgar`
- **Qué es.** Pestaña lateral que se transforma en un pulgar que baja con el progreso de scroll.
- **Sitios.** [Oryzo §9](../analisis/02-producto-marca-campana/oryzo.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** Ninguna.
- **Parámetros.** Pestaña crema en el borde derecho (texto vertical "ORYZO-1 MODEL"); pulgar de 14 px; emite la onda del glow AI.
- **Dependencias.** CSS + `progress`.
- **Dificultad.** 2/5
- **No usarlo si.** El sitio no tiene progreso lineal **[S]**.

#### `hud-esquinas`
- **Qué es.** HUD fijo con piezas en las 4 esquinas que no bloquean el canvas.
- **Sitios.** [SBS §9](../analisis/03-laboratorios-experiencias/sbs-storyline.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** Ninguna.
- **Parámetros.** `pointer-events:none` en el contenedor y `auto` en los hijos; piezas a 30 px de las esquinas; entrada por `width 0→contenido` con `overflow:hidden`.
- **Dependencias.** CSS.
- **Dificultad.** 1/5
- **No usarlo si.** En móvil las cuatro esquinas se pisan **[S]**.

#### `ui-autoocultable-por-inactividad`
- **Qué es.** Marco o navegación que aparece con `mousemove` y se esconde tras inactividad.
- **Sitios.** [p5aholic §8.4](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md#84-hovers-y-micro-interacciones)
- **Variantes.** Ninguna.
- **Parámetros.** Se esconde a los 2 s (opacity + 10 px), 0.6 s.
- **Dependencias.** JS.
- **Dificultad.** 1/5
- **No usarlo si.** Hay navegación esencial en ese marco y no hay alternativa por teclado **[S]**.

#### `navegacion-por-emocion`
*(En el análisis de SBS el ID es `navegacion-por-emoción`, con tilde solo en la última palabra.)*
- **Qué es.** Navegación por emociones: 6 emojis de línea que llevan a una historia aleatoria del mood elegido.
- **Sitios.** [SBS §2](../analisis/03-laboratorios-experiencias/sbs-storyline.md#2-arquitectura-de-información-y-navegación)
- **Variantes.** Alternativa: `lista-indice-proyectos`.
- **Parámetros.** 6 emojis; destino aleatorio dentro del mood.
- **Dependencias.** Router + datos con etiqueta de mood.
- **Dificultad.** 2/5
- **No usarlo si.** El usuario busca un contenido concreto; el azar frustra **[S]**.

#### `deep-link-spa-camara`
- **Qué es.** Rutas con `/:id?` que, con `history.push`, mueven la cámara a la tarjeta sin transición de página.
- **Sitios.** [SBS §2](../analisis/03-laboratorios-experiencias/sbs-storyline.md#2-arquitectura-de-información-y-navegación) · [TaoTajima §9](../analisis/04-portafolios-creativos/taotajima.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** TaoTajima usa History API para deep-links por slug entre slides.
- **Parámetros.** Sin recarga; cámara que "vuela" a la tarjeta.
- **Dependencias.** react-router + history (SBS); History API (TaoTajima).
- **Dificultad.** 2/5
- **No usarlo si.** El contenido necesita SEO por página: un SPA de canvas no se indexa sin un espejo en DOM **[S]**.

#### `breadcrumb-footer`
- **Qué es.** Breadcrumb en una barra gris antes del footer, con botón "page top".
- **Sitios.** [Kokuyo §9](../analisis/02-producto-marca-campana/kokuyo.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** Ninguna.
- **Parámetros.** Barra `#EEEEEE`.
- **Dependencias.** HTML.
- **Dificultad.** 1/5
- **No usarlo si.** El sitio tiene solo 1–2 niveles **[S]**.

#### `rail-vertical-rotado`
*Alias absorbidos: `texto-vertical-japones` cuando no es japonés (Homunculus, Junni), `texto-vertical-rotado` (p5aholic).*
- **Qué es.** Texto en un riel lateral girado 90°, usado para nav, redes o crédito.
- **Sitios.** [GGouessan §9](../analisis/04-portafolios-creativos/guillaumegouessan.md#9-componentes-inventario-y-especificaciones) · [Homunculus §9](../analisis/01-estudios-agencias/homunculus.md#9-componentes-inventario-y-especificaciones) · [Junni §9](../analisis/01-estudios-agencias/junni.md#9-componentes-inventario-y-especificaciones) · [p5aholic §5](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md#5-tipografía) · [Kokuyo §5](../analisis/02-producto-marca-campana/kokuyo.md#5-tipografía)
- **Variantes.** (a) Nav y social como rieles fijos a 30 px de los bordes, rotados −90° con `transform-origin:bottom right`, opacidad .5→1 (GGouessan). (b) Rotación 90° de la flecha lateral con `transform` (Homunculus; no es `writing-mode`). (c) Copyright en `writing-mode:vertical-rl` pegado al borde derecho (`position:sticky`) que cambia de color por sección (Junni; el texto es latino). (d) Handle social con `rotate(-90deg)` y `transform-origin: left top` (p5aholic). (e) **`writing-mode:vertical-rl` real** para el año lateral y la nav sticky de Expanding Domains (Kokuyo, texto japonés).
- **Parámetros.** −90° con origin en la esquina que alinea con el borde.
- **Dependencias.** CSS.
- **Dificultad.** 1/5
- **No usarlo si.** Es información que debe leerse rápido: el texto girado se lee peor **[S]**. Para japonés real usa `writing-mode`, no `rotate`.


## 10. Layout

Ninguno de los 14 sitios usa un grid de 12 columnas "de manual" de punta a punta. Se ven cuatro filosofías: **retícula declarada** (Locomotive 12/8/4, GCaps Glue 12, Oryzo 16/4), **póster bloqueado al viewport** (p5aholic 60×60), **columna central única** (Junni, Homunculus) y **mosaico bento** (Kokuyo).

| Sitio | Sistema | Valores medidos |
|---|---|---|
| Locomotive | 12 / 8 / 4 col visible | margen 40, gutter 20, eje en columna 7 |
| GCaps | Glue 12 col | gap 28/40/48/64; spans 6+6 y 8; `minmax(5px,1fr)` |
| Oryzo | 16 col con `--grid-span-N` | 4 col a 375 px; un único breakpoint 767.98 px |
| Kokuyo | bento 832 + 408 px | gap 16, alturas múltiplos de 16 (144/176/192/288) |
| p5aholic | retícula 60×60 en vw/vh | 1.6667; overlay de dev con tecla D |
| Junni | columna central simétrica | paddings en % de un lienzo de 1600 px |
| Homunculus | panel de lectura único | 680 px, sangría 40 px |

#### `grid-editorial-columnas`
- **Qué es.** La retícula de maquetación del sitio, declarada con tokens y usada para posicionar contenido.
- **Sitios.** [Locomotive §4](../analisis/01-estudios-agencias/locomotive.md#4-layout-grid-y-espaciado) · [GCaps §4](../analisis/02-producto-marca-campana/google-caps.md#4-layout-grid-y-espaciado) · [Oryzo §4](../analisis/02-producto-marca-campana/oryzo.md#4-layout-grid-y-espaciado) · [Kokuyo §4](../analisis/02-producto-marca-campana/kokuyo.md#4-layout-grid-y-espaciado) · [p5aholic §4](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md#4-layout-grid-y-espaciado) · [Junni §4](../analisis/01-estudios-agencias/junni.md#4-layout-grid-y-espaciado) · [Homunculus §4](../analisis/01-estudios-agencias/homunculus.md#4-layout-grid-y-espaciado)
- **Variantes.** (a) 12/8/4 columnas visibles, margen 40, gutter 20, con el eje del contenido en la columna 7: etiqueta a la izquierda, contenido desde la mitad (Locomotive). (b) Glue de 12 columnas con `display:grid` y `minmax(5px,1fr)` (GCaps). (c) 16 columnas con `--grid-span-N` como coordenadas para posicionar elementos absolutos; 4 columnas a 375 px; composición HUD en esquinas (Oryzo). (d) Mosaico bento 832 + 408 px de tarjetas de color plano con gap 16, posicionadas por `:nth-child` (Kokuyo). (e) Retícula 60×60 en vw/vh con overlay de desarrollo activable con la tecla D (p5aholic). (f) Sin grid: columna central simétrica (Junni) o panel único de 680 px (Homunculus).
- **Parámetros.** Gutters de 16 a 64 px; márgenes de 40 px (Locomotive, Homunculus).
- **Dependencias.** CSS Grid.
- **Dificultad.** 2/5
- **No usarlo si.** El layout es de una sola columna con 3 elementos: un grid declarado es sobreingeniería **[S]**. Junni y Homunculus demuestran que se puede diseñar sin retícula de columnas.

#### `sistema-unidad-pantalla-fluida`
*Alias: `escala-rem-liquida` (Kokuyo).*
- **Qué es.** Toda medida del sitio se expresa como múltiplo de una unidad que escala con el viewport; el diseño se "dibuja" en un lienzo fijo y se reescala.
- **Sitios.** [Oryzo §5](../analisis/02-producto-marca-campana/oryzo.md#5-tipografía) · [Kokuyo §4](../analisis/02-producto-marca-campana/kokuyo.md#4-layout-grid-y-espaciado)
- **Variantes.** (a) `--screen-unit = min(inner/1800, 100vh/1024·1.25)`; todas las fuentes son `N × --screen-unit`; un único breakpoint en 767.98 px (Oryzo). (b) `html{font-size:min(1.5px, vw/1440)}` en desktop (móvil `vw/408`) y todo el CSS en `rem` = px de Figma, con `round()` para filetes nítidos (Kokuyo).
- **Parámetros.** Lienzo de diseño de 1800 (Oryzo) o 1440 px (Kokuyo); 408 px en móvil (Kokuyo).
- **Dependencias.** CSS (`min()`, `round()` en Kokuyo).
- **Dificultad.** 2/5
- **No usarlo si.** Entre breakpoints no hay tablet: Oryzo anota que a 768 px el nav queda en 6.4 px y el h1 en 65.6 px (riesgo documentado) **[S]**: define un mínimo con `max()`.

#### `trim-leading-cap-lh`
- **Qué es.** `margin-block` calculado con `(1cap − 1lh)·.52 + .075em` para que la caja del texto mida lo de las mayúsculas.
- **Sitios.** [Kokuyo §5](../analisis/02-producto-marca-campana/kokuyo.md#5-tipografía)
- **Variantes.** Ninguna.
- **Parámetros.** `margin-block: calc((1cap - 1lh) * .52 + .075em)`.
- **Dependencias.** CSS unidades `cap` y `lh` (navegadores modernos).
- **Dificultad.** 2/5
- **No usarlo si.** Debes soportar navegadores sin `cap`/`lh` **[S]**.

#### `tarjeta-chaflan-54`
- **Qué es.** Tarjeta o botón con una esquina cortada por `clip-path: polygon()`.
- **Sitios.** [Kokuyo §9](../analisis/02-producto-marca-campana/kokuyo.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** Ninguna.
- **Parámetros.** Corte inferior derecho `tan(54°)·32px` (≈32×44 px); fondo `--keycolor`; hover con color relativo OKLCH −2 % L.
- **Dependencias.** CSS `clip-path`, OKLCH relative color.
- **Dificultad.** 2/5
- **No usarlo si.** La tarjeta lleva sombra (el `clip-path` la corta) **[S]**.

#### `layout-espiral-semilla`
- **Qué es.** Disposición determinista de cajas en espiral a partir de una semilla fija, para que los deep links sean estables.
- **Sitios.** [SBS §2](../analisis/03-laboratorios-experiencias/sbs-storyline.md#2-arquitectura-de-información-y-navegación)
- **Variantes.** Ninguna.
- **Parámetros.** Cajas 4×4 en espiral con particiones por renglón; `chance.js` con semilla.
- **Dependencias.** chance.js (o cualquier PRNG con semilla).
- **Dificultad.** 3/5
- **No usarlo si.** El orden tiene significado (cronología); la semilla lo desordena **[S]**.

#### `lista-indice-proyectos`
*Variante absorbida: `hover-fila-clip-path` (Junni).*
- **Qué es.** El índice de proyectos como lista, tabla o rejilla, la pieza más repetida de los portafolios.
- **Sitios.** [Locomotive §9](../analisis/01-estudios-agencias/locomotive.md#9-componentes-inventario-y-especificaciones) · [Homunculus §3](../analisis/01-estudios-agencias/homunculus.md#3-recorrido-de-la-home-sección-por-sección) · [Junni §9](../analisis/01-estudios-agencias/junni.md#9-componentes-inventario-y-especificaciones) · [p5aholic §3](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md#3-recorrido-de-la-home-sección-por-sección-desktop-1440900) · [GGouessan §3](../analisis/04-portafolios-creativos/guillaumegouessan.md#3-recorrido-de-la-home-sección-por-sección) · [Shader §3](../analisis/01-estudios-agencias/shader.md#3-recorrido-de-la-home-sección-por-sección) · [TaoTajima §3](../analisis/04-portafolios-creativos/taotajima.md#3-recorrido-de-la-home-sección-por-sección) · [Unseen §2](../analisis/01-estudios-agencias/unseen.md#2-arquitectura-de-información-y-navegación) · [Kokuyo §9](../analisis/02-producto-marca-campana/kokuyo.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** (a) Tabular (nombre | sector | ciudad) a 26 px con "(+)/(−)" y acordeón con galería; filtros por categoría (Locomotive). (b) "What we made": 10 tarjetas 16:9 con póster en `grayscale(90%)` y trama halftone que se quita al hover, con botón `View live` (Homunculus). (c) `/works` en 2 columnas con tarjetas WebGL (imagen→video en hover) y toggle lista ↔ rodillo (`uType`); en servicios, fila que se oscurece desde la línea media con `clip-path` en 0.24 s y número que pasa de contorno a relleno (Junni). (d) Pantalla partida 50/50: enunciado a la izquierda y 34 títulos a la derecha con número itálico volado; filas `inline-flex` de 10.5vw (p5aholic). (e) Título 20/600 + punto coral + subtítulo gris, paso de 36 px, todos a pestaña nueva (GGouessan). (f) 12 puntos de paginación con anillo activo (≈22 px) y título/meta del proyecto activo (Shader). (g) 3 columnas de 325 px con gutter 60 y huecos aleatorios de 80–130 px (TaoTajima). (h) Ítems del menú 01–04 con número en superíndice (Unseen). (i) Lista de noticias en una línea: fecha 13 px, tag pill 24 px y titular con elipsis, con filetes de 1 px (Kokuyo).
- **Parámetros.** Paso de 36 px (GGouessan); filetes de 1–2 px como separador.
- **Dependencias.** CSS; GSAP o three.js según el hover.
- **Dificultad.** 1/5 (a, e, i), 3/5 (c, d, g), 4/5 (b con WebGL).
- **No usarlo si.** Hay menos de ~6 proyectos: una lista se ve vacía; usa tarjetas grandes **[S]**.

#### `case-study-plantilla`
- **Qué es.** La estructura repetible de una página de caso/obra.
- **Sitios.** [Locomotive §11](../analisis/01-estudios-agencias/locomotive.md#11-páginas-interiores) · [Junni §11](../analisis/01-estudios-agencias/junni.md#11-páginas-interiores) · [Shader §11](../analisis/01-estudios-agencias/shader.md#11-páginas-interiores) · [Unseen §11](../analisis/01-estudios-agencias/unseen.md#11-páginas-interiores) · [Homunculus §11](../analisis/01-estudios-agencias/homunculus.md#11-páginas-interiores) · [Oryzo §11](../analisis/02-producto-marca-campana/oryzo.md#11-páginas-interiores) · [TaoTajima §9](../analisis/04-portafolios-creativos/taotajima.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** (a) Hero con título huge + metadatos, pitch sticky, bloques full-bleed/pares/marcos redondeados 8 px, galería Swiper, credits y "Next Project" (Locomotive). (b) KV a sangre en WebGL + ficha `dl` (CLIENT/SCOPE/RELEASE/WEBSITE/CREDIT) + cuerpo de 900 px + VISIT SITE + PREV/NEXT + BACK TO INDEX (Junni). (c) `/work/<slug>` con columna de texto + panel de video inclinado + "Next Project → Continue", scroll horizontal, botón Close y JSON-LD `CreativeWork`/`Article`/`Breadcrumb` (Shader). (d) Hero en dos tipografías con modelo 3D, overview + SERVICES/DATE/CLIENT/LOCATION, planos peel/parallax, sliders y footer "siguiente proyecto" (Unseen). (e) Ventana de detalle con cabecera-imagen + panel `#e0e0e0`, entra por máscara; misma plantilla para manifiesto, casos y empresa (Homunculus). (f) Pieza de anuncio social: foto a sangre + titular gigante + nota en mayúsculas + recorte frontal que tapa el titular (Oryzo). (g) Slide de pantalla completa con número/categoría, título, descripción, Share, PLAY y prev/next con deep-link por slug (TaoTajima).
- **Parámetros.** Cuerpo de 900 px (Junni); `border-radius` 8 px en marcos (Locomotive).
- **Dependencias.** Depende del sitio (Swiper en Locomotive; JSON-LD en Shader).
- **Dificultad.** 2/5
- **No usarlo si.** Tienes 3–5 casos y cada uno es único: una plantilla fuerza igualdad **[S]**.

#### `footer-tipografia-gigante`
*Variantes absorbidas: `footer-revelado-sticky` (Junni), `footer-revelacion-cta` (Oryzo).*
- **Qué es.** Footer tratado como cierre dramático: tipografía enorme, ilustración o escena, y el CTA final.
- **Sitios.** [Locomotive §9](../analisis/01-estudios-agencias/locomotive.md#9-componentes-inventario-y-especificaciones) · [Homunculus §3](../analisis/01-estudios-agencias/homunculus.md#3-recorrido-de-la-home-sección-por-sección) · [Junni §9](../analisis/01-estudios-agencias/junni.md#9-componentes-inventario-y-especificaciones) · [Shader §3](../analisis/01-estudios-agencias/shader.md#3-recorrido-de-la-home-sección-por-sección) · [Oryzo §3](../analisis/02-producto-marca-campana/oryzo.md#3-recorrido-de-la-home-sección-por-sección)
- **Variantes.** (a) Footer-póster con dirección/teléfono/email a 70 px y glifos ilustrados; se copia el email al portapapeles (Locomotive). (b) Footer a pantalla completa con título-imagen centrado, barra de 3 px, anillo `80vh` y partículas 3D (Homunculus; no es tipografía gigante real pero cumple el rol). (c) `position:sticky; bottom:…; z-index:0` que se **revela** al terminar la página, con esquina superior izquierda de 100 px, logo gigante y PAGE TOP con tarjeta Lottie (Junni). (d) Footer de 3 zonas con sellos paródicos (globo, laureles) como texturas (Shader). (e) Footer que revela la ficción: h2 de dos párrafos, botón a la agencia, newsletter y "Copy URL" con destello naranja de 3 s (Oryzo).
- **Parámetros.** Texto de contacto a 70 px (Locomotive); esquina de 100 px (Junni).
- **Dependencias.** CSS (`sticky`); lottie-web (Junni).
- **Dificultad.** 2/5
- **No usarlo si.** El footer lleva obligaciones legales/enlaces largos que deben leerse: no los metas en un efecto **[S]**.

#### `footer-generativo-rayas`
- **Qué es.** Footer cuya ilustración se elige entre variantes con un hash de la ruta y se anima una sola vez.
- **Sitios.** [Kokuyo §8.3](../analisis/02-producto-marca-campana/kokuyo.md#83-reveals-y-animaciones-de-entrada)
- **Variantes.** 7 variantes (rayas −54° que crecen, paneles `skewX(-36deg)` que se deslizan).
- **Parámetros.** `hash(pathname) % 7`; animación única con `@property`.
- **Dependencias.** CSS `@property`.
- **Dificultad.** 2/5
- **No usarlo si.** Necesitas el mismo footer idéntico en todas las páginas por marca **[S]**.

#### `footer-acordeon-glue`
- **Qué es.** Footer de 3 niveles cuyas columnas pasan a acordeón de altura animada en móvil.
- **Sitios.** [GCaps §9](../analisis/02-producto-marca-campana/google-caps.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** Ninguna.
- **Parámetros.** Altura animada .2 s; `glue-expansion-panel`.
- **Dependencias.** Sistema Glue de Google.
- **Dificultad.** 2/5
- **No usarlo si.** El footer tiene pocos enlaces **[S]**.

## 11. Tipografía

La muestra se divide en dos lenguajes opuestos: **tipografía gigante como protagonista** (Junni, p5aholic, Locomotive, Oryzo) y **sistemas sobrios de una sola familia** (Kokuyo, SummerAft, GGouessan). Ambos son válidos; lo que no funciona es mezclar sin jerarquía.

| Sitio | Familia / estilo | Medida del display |
|---|---|---|
| Locomotive | serif condensado light | 110 px (7.64vw), filetes de 2 px |
| Junni | display con contorno | `min(288px,18vw)`, `line-height:.75`, `-webkit-text-stroke` |
| p5aholic | ultra condensada uppercase | 12.5vw (180 px), `line-height:1`, `margin-top:−1.3vw` |
| Oryzo | geométrica con `--screen-unit` | h1 164 px @1920, `lh .9`, −.018em; anuncios 227 px; número 409 px |
| Shader | STIX medium | 80–220 px con bloom |
| Utsubo | peso 100 | 96 px, `opacity .5` en reposo |
| GCaps | peso 300 con `palt` | `min(12vw,10vh)` |
| TaoTajima | Garamond 400/600 | 50–60 px con tracking 1.35–1.38em |
| Kokuyo | Helvetica Now 400/500 | 11–53 px, sin tracking ni mayúsculas por CSS |
| SummerAft | Stylish 400 (un solo peso) | jerarquía por tamaño y tono de gris |
| GGouessan | Montserrat 400/600 | jerarquía por peso, color y opacidad |

#### `tipografia-display-gigante`
- **Qué es.** Titulares tan grandes que se convierten en imagen: ocupan un porcentaje relevante del ancho del viewport.
- **Sitios.** [Locomotive §5](../analisis/01-estudios-agencias/locomotive.md#5-tipografía) · [Junni §5](../analisis/01-estudios-agencias/junni.md#5-tipografía) · [Homunculus §5](../analisis/01-estudios-agencias/homunculus.md#5-tipografía) · [Shader §5](../analisis/01-estudios-agencias/shader.md#5-tipografía) · [Oryzo §5](../analisis/02-producto-marca-campana/oryzo.md#5-tipografía) · [p5aholic §5](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md#5-tipografía) · [TaoTajima §5](../analisis/04-portafolios-creativos/taotajima.md#5-tipografía) · [Utsubo §5](../analisis/01-estudios-agencias/utsubo.md#5-tipografía) · [GCaps §5](../analisis/02-producto-marca-campana/google-caps.md#5-tipografía) · [Unseen §5](../analisis/01-estudios-agencias/unseen.md#5-tipografía)
- **Variantes.** (a) Serif condensado light centrado con filetes de 2 px (Locomotive). (b) `min(288px,18vw)`, `line-height:.75`, contorno `-webkit-text-stroke` en WORKS/SERVICE/AWARDS/RECRUIT (Junni). (c) Didone condensado entregado como `webp` con `alt`, a 122.5 % del ancho del panel y recortado por él ("letras enterradas") (Homunculus). (d) STIX medium de 80–220 px con bloom sobre negro y tinta marrón sobre papel (Shader). (e) Unidad fluida `--screen-unit` (Oryzo). (f) Ultra condensados a 12.5vw, `uppercase`, con recorte de fila (`overflow:hidden` + `margin-top:−1.3vw`) (p5aholic). (g) Nombre a 50–60 px con tracking 1.35–1.38em y microetiquetas .4–.6em (TaoTajima). (h) Peso 100 a 96 px con `opacity .5` que se tiñe de ámbar por máscara (Utsubo). (i) Sobria: H1 `min(12vw,10vh)` peso 300 con `palt`; la altura del viewport limita (GCaps). (j) Mezcla de sans y serif itálica ("Creating the / unexpected") (Unseen).
- **Parámetros.** `line-height` entre .75 y 1 para display; tracking negativo (−.018em en Oryzo) o monumental (1.35em en TaoTajima).
- **Dependencias.** CSS (`clamp`/`min`/`vw`); fuentes variables o licenciadas (ver análisis §5 de cada sitio).
- **Dificultad.** 2/5
- **No usarlo si.** El título es largo (más de 3–4 palabras) o se traduce a idiomas con palabras largas; el display gigante se rompe. Cuida el contraste y la a11y de los títulos entregados como imagen (`alt`) **[S]**.

#### `tipografia-unica-un-peso`
- **Qué es.** Una sola familia y un solo peso; la jerarquía sale de tamaño y tono.
- **Sitios.** [SummerAft §5](../analisis/03-laboratorios-experiencias/summer-afternoon.md#5-tipografía)
- **Variantes.** Ninguna.
- **Parámetros.** Stylish 400, tracking −.03em, interlineado 1em.
- **Dependencias.** Una fuente web.
- **Dificultad.** 1/5
- **No usarlo si.** Hay mucho contenido con jerarquía profunda (tablas, formularios) **[S]**.

#### `tipografia-suiza-helvetica`
- **Qué es.** Helvetica Now 400/500, sin tracking ni mayúsculas por CSS, alineada a la izquierda; el 500 hace de bold.
- **Sitios.** [Kokuyo §5](../analisis/02-producto-marca-campana/kokuyo.md#5-tipografía)
- **Variantes.** Ninguna.
- **Parámetros.** Tamaños 11–53 px.
- **Dependencias.** Helvetica Now (licenciada).
- **Dificultad.** 1/5
- **No usarlo si.** No puedes licenciar Helvetica Now; Kokuyo no da una alternativa libre aquí: consulta su §5 **[S]**.

#### `tipografia-ficha-sobria`
- **Qué es.** Montserrat 400/600 con jerarquía por peso, color (`#FFF`/`#708896`) y opacidad.
- **Sitios.** [GGouessan §5](../analisis/04-portafolios-creativos/guillaumegouessan.md#5-tipografía)
- **Variantes.** Mayúsculas solo en "WORK/LAB", con tracking de 4 px.
- **Parámetros.** Montserrat 400/600.
- **Dependencias.** Google Fonts.
- **Dificultad.** 1/5
- **No usarlo si.** Buscas voz editorial con personalidad **[S]**.

#### `titulo-eco-colapsa`
- **Qué es.** Título con contorno 1 px y 6 copias apiladas que colapsan con el scroll hasta quedar sólido.
- **Sitios.** [Junni §9](../analisis/01-estudios-agencias/junni.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** Ninguna.
- **Parámetros.** 18vw, copias a ±20/40/60 %, `scrub`; stagger `.01`.
- **Dependencias.** GSAP ScrollTrigger.
- **Dificultad.** 3/5
- **No usarlo si.** El título es largo: 7 capas × caracteres crecen el DOM **[S]**.

#### `tracking-monumental-termination`
- **Qué es.** Tracking enorme donde la última letra de cada palabra lleva `letter-spacing:0` para alinear al borde sin hueco.
- **Sitios.** [TaoTajima §5](../analisis/04-portafolios-creativos/taotajima.md#5-tipografía)
- **Variantes.** Ninguna.
- **Parámetros.** `<span class="termination">` con `letter-spacing:0 !important`.
- **Dependencias.** CSS.
- **Dificultad.** 1/5
- **No usarlo si.** El texto es dinámico (CMS): necesitas automatizar el span **[S]**.

#### `pictogramas-en-texto`
- **Qué es.** Glifos ilustrados dentro de la fuente display (code points de emoji) intercalados entre palabras.
- **Sitios.** [Locomotive §7](../analisis/01-estudios-agencias/locomotive.md#7-imagen-iconografía-3d-y-medios)
- **Variantes.** Ninguna.
- **Parámetros.** `aria-hidden` en los glifos + texto sr-only.
- **Dependencias.** Fuente propia con glifos.
- **Dificultad.** 3/5
- **No usarlo si.** No tienes una fuente a la medida **[S]**.

#### `hero-tipografia-que-se-escribe-con-caret`
- **Qué es.** H1 gigante con un caret parpadeante que reserva la altura del titular.
- **Sitios.** [GCaps §8.1](../analisis/02-producto-marca-campana/google-caps.md#81-preloader-e-intro-timeline)
- **Variantes.** El texto escribe, convierte (IME) y se detiene, con pausas largas en los límites de significado, usando un array `[texto, ms]` y `setTimeout` encadenado.
- **Parámetros.** Caret `::after` de 2 px × 1em, `blink 1s steps(1)`; `textContent` por paso.
- **Dependencias.** CSS + JS (≈25 líneas).
- **Dificultad.** 1/5
- **No usarlo si.** El mensaje clave debe leerse al instante **[S]**.

#### `texto-japones-cortes-por-frase`
- **Qué es.** Cortes de línea por frase en japonés con U+200B entre bunsetsu.
- **Sitios.** [GCaps §5](../analisis/02-producto-marca-campana/google-caps.md#5-tipografía)
- **Variantes.** Relleno manual o BudouX.
- **Parámetros.** `word-break:keep-all; overflow-wrap:anywhere`.
- **Dependencias.** CSS (BudouX opcional).
- **Dificultad.** 2/5
- **No usarlo si.** El sitio no tiene japonés (CJK) **[S]**.

#### `texto-furigana-ruby-juego`
- **Qué es.** `<ruby><rt><b>` usado como recurso gráfico del titular para un chiste fonético.
- **Sitios.** [GCaps §5](../analisis/02-producto-marca-campana/google-caps.md#5-tipografía)
- **Variantes.** Ninguna.
- **Parámetros.** `rt` a 0.5em.
- **Dependencias.** HTML `ruby`.
- **Dificultad.** 1/5
- **No usarlo si.** El juego depende de la lengua japonesa **[S]**.

#### `serif-narrativa-japonesa`
- **Qué es.** Noto Serif JP + YakuHanMP con `font-size-adjust:.48` para statements, con marcador blanco `linear-gradient` tras palabras clave.
- **Sitios.** [Kokuyo §5](../analisis/02-producto-marca-campana/kokuyo.md#5-tipografía)
- **Variantes.** Ninguna.
- **Parámetros.** `font-size-adjust:.48`.
- **Dependencias.** Noto Serif JP, YakuHanMP.
- **Dificultad.** 2/5
- **No usarlo si.** No es contenido japonés **[S]**.

#### `texto-webgl-ticker`
- **Qué es.** Texto troika duplicado ×3/×6 renderizado a un render target de 512×256 a 30 fps y mostrado en un plano; corre como ticker.
- **Sitios.** [SBS §8.7](../analisis/03-laboratorios-experiencias/sbs-storyline.md#87-webgl-3d-y-shaders)
- **Variantes.** Ninguna.
- **Parámetros.** RT 512×256, 30 fps; 70 u/s.
- **Dependencias.** troika-three-text, three.js.
- **Dificultad.** 4/5
- **No usarlo si.** El texto debe poder seleccionarse **[S]**.

#### `texto-msdf-3d`
- **Qué es.** Texto en 3D con atlas MSDF (Inter) para titulares gigantes y texto grabado en el objeto.
- **Sitios.** [Oryzo §8.7](../analisis/02-producto-marca-campana/oryzo.md#87-webgl-3d-y-shaders)
- **Variantes.** Ninguna.
- **Parámetros.** Atlas MSDF de Inter.
- **Dependencias.** Generador MSDF + shader.
- **Dificultad.** 4/5
- **No usarlo si.** Necesitas texto accesible o traducible sin pipeline **[S]**.

#### `texto-canvas-webgl-dispersion`
- **Qué es.** El texto se rasteriza en un canvas 2D, se sube a un plano de malla densa y se dispersa en el vertex shader.
- **Sitios.** [TaoTajima §8.7](../analisis/04-portafolios-creativos/taotajima.md#87-webgl-3d-y-shaders)
- **Variantes.** Ninguna.
- **Parámetros.** Un `fillText` por carácter, 1 vértice cada 5 px; entra 1.6 s y sale 1.2 s con `Cubic.easeOut`; el DOM queda transparente.
- **Dependencias.** Canvas 2D, three.js.
- **Dificultad.** 4/5
- **No usarlo si.** El texto es largo o necesita ser seleccionable **[S]**.

#### `titulo-3d-extruido-svg`
- **Qué es.** Título SVG extruido con `ExtrudeGeometry`, degradado por profundidad y wipe por hundimiento en Z.
- **Sitios.** [p5aholic §7](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md#7-imagen-iconografía-3d-y-medios)
- **Variantes.** Ninguna.
- **Parámetros.** Profundidad 30, sin luces, degradado `pow(uv.y,5)`.
- **Dependencias.** three.js (`SVGLoader`, `ExtrudeGeometry`).
- **Dificultad.** 3/5
- **No usarlo si.** El SVG tiene curvas muy finas que se rompen al extruir **[S]**.

## 12. Color y tema

Dos escuelas: **color como estado de página** (Kokuyo `keycolor`, Locomotive `data-theme`, GCaps bandas) y **color como estado de escena** (Utsubo, Shader, Oryzo, p5aholic), donde el fondo lo decide el shader y no el CSS.

#### `cambio-color-fondo-scroll`
*Alias absorbidos: `persianas-cambio-color` (Junni); variantes de disparador: `selector-tema-color-webgl` (p5aholic), `tema-ola-radial-shader` (GGouessan), `header-estado-claro-oscuro` (TaoTajima, ver familia 9).*
- **Qué es.** El color de fondo/tema cambia durante la experiencia; se distingue por **qué lo dispara** (scroll, ruta, escena, UI) y **cómo se pinta** (CSS, shader).
- **Sitios.** [Junni §6](../analisis/01-estudios-agencias/junni.md#6-color-superficies-y-texturas) · [Locomotive §6](../analisis/01-estudios-agencias/locomotive.md#6-color-superficies-y-texturas) · [Oryzo §6](../analisis/02-producto-marca-campana/oryzo.md#6-color-superficies-y-texturas) · [Utsubo §6](../analisis/01-estudios-agencias/utsubo.md#6-color-superficies-y-texturas) · [Shader §6](../analisis/01-estudios-agencias/shader.md#6-color-superficies-y-texturas) · [GCaps §6](../analisis/02-producto-marca-campana/google-caps.md#6-color-superficies-y-texturas) · [TaoTajima §8.2](../analisis/04-portafolios-creativos/taotajima.md#82-scroll) · [p5aholic §8.7](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md#87-webgl-3d-y-shaders) · [GGouessan §8.7](../analisis/04-portafolios-creativos/guillaumegouessan.md#87-webgl-3d-y-shaders)
- **Variantes.** (a) **Persianas**: 4 franjas del color saliente que se encogen en `scaleY` con scrub y stagger 0.02 `from:end`; también cambian el tema del menú y el copyright (Junni; fondos carbón → lima → carbón → blanco roto → carbón → lima). (b) Por ruta, no por scroll: `html[data-theme]` cambia `--color-bg`/`--color` con transición .3 s (blanco/rojo `#DA382E`/negro) (Locomotive). (c) La escena pasa de oscuro a crema `#ffedd7` con sombras de palmera; texto y header interpolan a `.is-light` (`#100904`) (Oryzo). (d) Por escena 3D: noche azul → ceniza → bokeh índigo → noche con portal, con `smoothstep` sobre uniforms, sin fondos DOM (Utsubo). (e) Por grading de post-proceso y `uiMode light/dark` interpolado (Shader). (f) Corte duro sin animar: bandas full-bleed `#f1f1f1` y `#1967d2` entre el blanco (GCaps). (g) 7 presets front/back que cambian uniforms de color y clear color con GSAP 1.2 s `sine.inOut`, persistidos en `localStorage`; la UI HTML no cambia (p5aholic). (h) Ola esférica inyectada con `onBeforeCompile` (radio = progreso·5.674, anillo `vec3(4.0)`) más tween HSL de luces/fondo/exposición en 1 s `expo.in` (GGouessan).
- **Parámetros.** Duraciones de .3 s (CSS) a 1.2 s (GSAP); en shaders 1 s `expo.in` o 1.2 s `sine.inOut`.
- **Dependencias.** CSS custom properties (b, f); GSAP ScrollTrigger (a); uniforms (c–e, g, h).
- **Dificultad.** 1/5 (f), 2/5 (a, b), 4/5 (e, h).
- **No usarlo si.** El contenido necesita fondo estable para leerse mucho tiempo; revisa el contraste en el estado de transición (a medio camino) **[S]**.

#### `keycolor-por-pagina`
- **Qué es.** Cada página define un color clave (`--keycolor`) y un secundario; el resto de la UI se deriva con OKLCH.
- **Sitios.** [Kokuyo §6](../analisis/02-producto-marca-campana/kokuyo.md#6-color-superficies-y-texturas)
- **Variantes.** El keycolor se puede extraer de una imagen.
- **Parámetros.** `--keycolor/--subcolor` por página con complemento fijo (azul→lima, gris→coral…); aplica al fondo del footer y a tarjetas.
- **Dependencias.** CSS OKLCH, `@property`, relative color syntax.
- **Dificultad.** 2/5
- **No usarlo si.** La marca exige un solo color institucional **[S]**.

#### `color-tips-paleta`
- **Qué es.** Chips diminutos que saltan por la paleta, como identidad de marca.
- **Sitios.** [Kokuyo §6](../analisis/02-producto-marca-campana/kokuyo.md#6-color-superficies-y-texturas)
- **Variantes.** Ninguna.
- **Parámetros.** Chips 12×4 px que recorren 11 colores OKLCH con `steps(1)` y 10 s; `animation-delay` negativos por hash.
- **Dependencias.** CSS.
- **Dificultad.** 1/5
- **No usarlo si.** No hay paleta amplia **[S]**.

#### `gradiente-aleatorio-por-carga`
- **Qué es.** Cada elemento con gradiente toma 1 de 3 pares de colores al azar en cada visita.
- **Sitios.** [GGouessan §6](../analisis/04-portafolios-creativos/guillaumegouessan.md#6-color-superficies-y-texturas)
- **Variantes.** Ninguna.
- **Parámetros.** `linear-gradient(90deg, A 0%, B 100%)`; un `critical.js` lo asigna antes del bundle para evitar flash.
- **Dependencias.** JS inline en `<head>`.
- **Dificultad.** 1/5
- **No usarlo si.** La marca exige consistencia visual entre capturas y redes **[S]**.


## 13. WebGL, 3D y shaders

Doce de los 14 sitios usan three.js (solo GCaps y Kokuyo no). Las versiones van de r86dev (TaoTajima) a r186 con WebGPU/TSL (Shader, Utsubo): **no hay un "three.js moderno" único**; los patrones se pueden portar. Subfamilias: (13.1) héroes y escenas, (13.2) shaders de efecto, (13.3) post-proceso, (13.4) partículas y simulación, (13.5) materiales y luz, (13.6) galerías y carruseles, (13.7) puentes DOM↔3D y medios.

### 13.1 Héroes y escenas

#### `hero-3d-interactivo`
- **Qué es.** La primera pantalla es una escena 3D que reacciona al puntero (parallax de cámara, mirada, expresión).
- **Sitios.** [Homunculus §8.7](../analisis/01-estudios-agencias/homunculus.md#87-webgl-3d-y-shaders) · [Locomotive §8.7](../analisis/01-estudios-agencias/locomotive.md#87-webgl-3d-y-shaders) · [Shader §8.7](../analisis/01-estudios-agencias/shader.md#87-webgl-3d-y-shaders) · [Unseen §8.7](../analisis/01-estudios-agencias/unseen.md#87-webgl-3d-y-shaders) · [Utsubo §8.7](../analisis/01-estudios-agencias/utsubo.md#87-webgl-3d-y-shaders) · [Oryzo §8.7](../analisis/02-producto-marca-campana/oryzo.md#87-webgl-3d-y-shaders) · [GGouessan §8.7](../analisis/04-portafolios-creativos/guillaumegouessan.md#87-webgl-3d-y-shaders) · [p5aholic §8.7](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md#87-webgl-3d-y-shaders) · [SummerAft §8.7](../analisis/03-laboratorios-experiencias/summer-afternoon.md#87-webgl-3d-y-shaders)
- **Variantes.** (a) Cabeza glTF con huesos que sigue al mouse con doble lerp (0.10→0.04), modo idle, parpadeo y lip-sync fingido (Homunculus). (b) Anillo de campeonato (GLB Draco + PMREM + shader de diamante en 2 pasadas) que se orbita arrastrando y reacciona al scroll (Locomotive). (c) Computadora PET con video HLS en la pantalla y parallax por ratón con springs 60/30 (Shader). (d) Cámara sobre `CatmullRomCurve3`, paralaje de mouse (lerp .075/.02), brownian motion y titular troika (Unseen). (e) Guepardo *skinned* con pelo *shell*, expresión de "enojo" al `mousedown`, partículas que repelen el puntero (Utsubo). (f) Hero 2.5D (plato fotográfico + sprites con sombras) donde el cursor empuja props con física 2D (Oryzo). (g) Cuarto 3D fijo con órbita ±0.5 rad por la X del mouse (lerp 0.1) y giroscopio en móvil (GGouessan). (h) Fondo three.js con parallax de cámara por resorte críticamente amortiguado (±0.2 del offset) (p5aholic). (i) Mundo 3D de tercera persona con parallax ±6.75°/±4.5° y shake de mano (SummerAft).
- **Parámetros.** Lerp de seguimiento .04–.1; amplitud de órbita ±0.5 rad (GGouessan).
- **Dependencias.** three.js (r118–r186), GLTFLoader + Draco; GSAP; hls.js (c).
- **Dificultad.** 4/5
- **No usarlo si.** El primer render depende de descargar >10 MB de assets: Unseen pesa 7.1 MB, Utsubo ≈54 MB; necesitas preloader real y degradación **[S]**.

#### `escena-papel-cutouts`
- **Qué es.** Collage de personas recortadas con sombra de contacto sobre papel crema alabeado, con columnas de texto que rodean la forma.
- **Sitios.** [Shader §7](../analisis/01-estudios-agencias/shader.md#7-imagen-iconografía-3d-y-medios)
- **Variantes.** Ninguna.
- **Parámetros.** Papel crema alabeado; sombra de contacto; texto en `uikit` alrededor de la silueta.
- **Dependencias.** R3F, @pmndrs/uikit.
- **Dificultad.** 4/5
- **No usarlo si.** No tienes recortes limpios de las figuras **[S]**.

#### `cambio-de-mundo-3d`
*Alias absorbido: `canvas-render-target-quad` (p5aholic).*
- **Qué es.** Dos o más escenas three.js renderizadas a render targets separados y compuestas por un shader de pantalla que decide cuál se ve y cómo.
- **Sitios.** [Homunculus §8.7](../analisis/01-estudios-agencias/homunculus.md#87-webgl-3d-y-shaders) · [p5aholic §8.7](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md#87-webgl-3d-y-shaders)
- **Variantes.** (a) Dos escenas en RTs separados con un shader `display` (Homunculus; ≈7 RT en total). (b) N escenas independientes a un `WebGLRenderTarget` MSAA ×8 mostradas con un quad a pantalla completa que corrige el aspecto; **un solo** `WebGLRenderer` (p5aholic).
- **Parámetros.** MSAA ×8; RT reducido a .3× para efectos de transición (Homunculus).
- **Dependencias.** three.js `WebGLRenderTarget`.
- **Dificultad.** 4/5
- **No usarlo si.** Una sola escena basta **[S]**.

#### `camara-perezosa-tercera-persona`
- **Qué es.** Cámara esférica que sigue a un personaje con lerps independientes del framerate, colisión y disolución cerca de la cámara.
- **Sitios.** [SummerAft §8.2](../analisis/03-laboratorios-experiencias/summer-afternoon.md#82-scroll)
- **Variantes.** Ninguna.
- **Parámetros.** `1−(1−k)^ratio`; colisión por raycast; disolución en franjas cerca de la cámara.
- **Dependencias.** three.js propio.
- **Dificultad.** 3/5
- **No usarlo si.** No hay personaje controlable **[S]**.

#### `escaneo-3d-rigged-equipo`
- **Qué es.** Escaneos fotogramétricos rigged con `AnimationMixer`, modelo aleatorio por carga y click corto para cambiar.
- **Sitios.** [Locomotive §7](../analisis/01-estudios-agencias/locomotive.md#7-imagen-iconografía-3d-y-medios)
- **Variantes.** También en el hover de la lista del equipo.
- **Parámetros.** 28 GLB Draco de ≈0.65 MB c/u.
- **Dependencias.** GLTFLoader + Draco, `AnimationMixer`.
- **Dificultad.** 4/5
- **No usarlo si.** No tienes un pipeline de escaneo y rigging **[S]**.

#### `asistente-conversacional-3d`
- **Qué es.** Personaje 3D que gira hacia el puntero y chatea con tecleo, cursor de bloque, scramble y voz con visualizador.
- **Sitios.** [Locomotive §7](../analisis/01-estudios-agencias/locomotive.md#7-imagen-iconografía-3d-y-medios)
- **Variantes.** L.I.S.A.: cabeza de monitor CRT con ojos por shader; `toggle-sonido` pill vertical 40×80.
- **Parámetros.** Stagger 20 ms por carácter (Locomotive).
- **Dependencias.** three.js, GSAP ScrambleText, mp3 de voz.
- **Dificultad.** 4/5
- **No usarlo si.** No hay un contenido conversacional real; un "asistente" decorativo molesta **[S]**.

#### `gaussian-splats-escena`
- **Qué es.** Props fotorreales como Gaussian splats ordenados en un worker, combinados con mallas.
- **Sitios.** [Oryzo §8.7](../analisis/02-producto-marca-campana/oryzo.md#87-webgl-3d-y-shaders)
- **Variantes.** Ninguna.
- **Parámetros.** Formato `.sog`, ordenamiento en worker con wasm.
- **Dependencias.** Worker + wasm; pipeline de captura.
- **Dificultad.** 5/5
- **No usarlo si.** No hay presupuesto de GPU para el sort de splats en móvil **[S]**.

### 13.2 Shaders de efecto

| Patrón | Qué hace | Valor medido | Sitios |
|---|---|---|---|
| `shader-grano` | ruido animado por frame | `noise·0.16`; σ 0.7; ≈7 %; `opacity .2` DOM | Homunculus, Locomotive, Shader, Unseen, Junni |
| `shader-rgb-shift` | aberración cromática | `effect.r·0.016`; 3 o 5 muestras; `0.001·r·chroma` | Homunculus, Locomotive, Shader, Unseen, p5aholic |
| `shader-gradiente-noise` | ruido/flujo como color | RT 512² simplex 3D; flowmap 2 fases | Homunculus, Unseen, SummerAft |
| `shader-displacement-imagen` | desplaza UV de una imagen | `waveScale`, ripple, luminancia | Homunculus, Unseen, SummerAft, Oryzo, TaoTajima, p5aholic |

#### `shader-grano`
*Alias absorbido: `grano-papel-overlay` (Junni, la versión CSS).*
- **Qué es.** Grano de película/papel animado por encima de la imagen.
- **Sitios.** [Homunculus §8.7](../analisis/01-estudios-agencias/homunculus.md#87-webgl-3d-y-shaders) · [Locomotive §8.7](../analisis/01-estudios-agencias/locomotive.md#87-webgl-3d-y-shaders) · [Shader §8.7](../analisis/01-estudios-agencias/shader.md#87-webgl-3d-y-shaders) · [Unseen §8.7](../analisis/01-estudios-agencias/unseen.md#87-webgl-3d-y-shaders) · [Junni §6](../analisis/01-estudios-agencias/junni.md#6-color-superficies-y-texturas)
- **Variantes.** (a) Doble: `noise·0.16` en el shader y capa DOM `.gl-sand` (`multiply`, `opacity .1`) cuyo `background-position` salta aleatoriamente cada 2 frames (Homunculus). (b) Grano de película por frame, 50 % luminancia/50 % color, intensidad .3, en el composite del anillo (Locomotive). (c) Gaussiano σ 0.7 animado por `time·noiseVelocity`, pesa más en oscuros (`color += g·(1−color)·k`), ×0.65 en móvil (Shader). (d) ≈7 % con `hash12(gl_FragCoord.xy+u_time)` en un `screenFxPass` global (Unseen). (e) CSS: `noise.png` 200×200, `opacity:.2`, `mix-blend-mode:multiply`, `position:fixed`, `z-index:calc(infinity)`; oculto en móvil (Junni).
- **Parámetros.** Intensidad entre .07 y .3; reducir ×0.65 en móvil (Shader).
- **Dependencias.** Un pase de post en three.js (a–d) o CSS (e).
- **Dificultad.** 1/5 (e), 2/5 (a–d).
- **No usarlo si.** El sitio es de producto técnico con fotografía limpia (GCaps, Kokuyo no lo usan) **[S]**.

#### `shader-rgb-shift`
- **Qué es.** Aberración cromática: se separan los canales R/G/B con un pequeño desfase.
- **Sitios.** [Homunculus §8.7](../analisis/01-estudios-agencias/homunculus.md#87-webgl-3d-y-shaders) · [Locomotive §8.7](../analisis/01-estudios-agencias/locomotive.md#87-webgl-3d-y-shaders) · [Shader §8.7](../analisis/01-estudios-agencias/shader.md#87-webgl-3d-y-shaders) · [Unseen §8.7](../analisis/01-estudios-agencias/unseen.md#87-webgl-3d-y-shaders) · [p5aholic §8.7](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md#87-webgl-3d-y-shaders)
- **Variantes.** (a) 3 muestras en el compositor final `effect.r·0.016` con factores 1/.6/.3, manejada por una textura de efectos (Homunculus). (b) Dispersión cromática del diamante, 3 lecturas desfasadas 120° (Locomotive). (c) En Y, crece con la distancia al centro (`0.001·r·chroma`) y se reduce a la mitad sobre la capa de UI (Shader). (d) Espectral de 5 muestras con barril, `u_maxDistort 5→.4` en la intro (Unseen). (e) `rScale/gScale/bScale` por canal (p5aholic, marcado [P]).
- **Parámetros.** Desfase pequeño (.001–.016).
- **Dependencias.** Fragment shader.
- **Dificultad.** 2/5
- **No usarlo si.** Hay texto crítico en el canvas: el desfase lo vuelve borroso. Shader lo reduce a la mitad sobre la UI **[S]**.

#### `shader-gradiente-noise`
- **Qué es.** Ruido simplex/fbm o flowmap que genera color, nube o reveal.
- **Sitios.** [Homunculus §8.7](../analisis/01-estudios-agencias/homunculus.md#87-webgl-3d-y-shaders) · [Unseen §8.7](../analisis/01-estudios-agencias/unseen.md#87-webgl-3d-y-shaders) · [SummerAft §8.7](../analisis/03-laboratorios-experiencias/summer-afternoon.md#87-webgl-3d-y-shaders)
- **Variantes.** (a) Ruido simplex 3D animado en un RT 512² compartido por todos los shaders; nebulosa fractal de 19 iteraciones en la escena 2 (Homunculus). (b) Reveal por ruido radial desde la esquina sup-izq con tinte iridiscente de 4 colores guiado por simulación de fluido (Unseen). (c) Cielo con nubes pintadas animadas por flowmap de 2 fases (velocidad .2, mezcla `cubicInOut`) y degradado horizonte→cenit; espuma por umbral de ruido senoidal (SummerAft).
- **Parámetros.** RT 512² (Homunculus); velocidad de flowmap .2.
- **Dependencias.** GLSL con ruido simplex, RT compartido.
- **Dificultad.** 3/5
- **No usarlo si.** El ruido es fbm de muchas octavas en móvil **[S]**.

#### `shader-displacement-imagen`
- **Qué es.** Un shader desplaza las UV de imágenes/videos con ondas, ruido o fluido para dar vida a miniaturas, tarjetas o revelados.
- **Sitios.** [Homunculus §8.7](../analisis/01-estudios-agencias/homunculus.md#87-webgl-3d-y-shaders) · [Unseen §8.7](../analisis/01-estudios-agencias/unseen.md#87-webgl-3d-y-shaders) · [SummerAft §8.7](../analisis/03-laboratorios-experiencias/summer-afternoon.md#87-webgl-3d-y-shaders) · [Oryzo §8.7](../analisis/02-producto-marca-campana/oryzo.md#87-webgl-3d-y-shaders) · [TaoTajima §8.7](../analisis/04-portafolios-creativos/taotajima.md#87-webgl-3d-y-shaders) · [p5aholic §8.7](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md#87-webgl-3d-y-shaders)
- **Variantes.** (a) Miniaturas de video con ondas + RGB split solo donde pasó el mouse, con una estela de quads en un RT 512² (Homunculus). (b) Tarjetas con curvatura por posición Y/velocidad, ripple y desplazamiento por fluido; escala interna 1.1 en hover (Unseen). (c) Revelado de escena con máscara de luminancia en espiral (`tIntro`), umbral casi duro (margen .001), zoom 1→2×, 4 s lineal; un triángulo a pantalla completa mezcla `#FFFDF8` con la escena (SummerAft). (d) Refracción leve (offset .005 UV) por la onda del glow; ScreenPaint disponible pero con amount 0 (Oryzo). (e) Sin mapa: `translate·(p + delay·accel)` más seno ponderado por `tri(p)` (TaoTajima). (f) Ruido simplex en CPU para el blob y bandas por semilla en el fondo (p5aholic, Day 034).
- **Parámetros.** Offset de refracción .005 UV; zoom 1→2× en 4 s (SummerAft).
- **Dependencias.** three.js ShaderMaterial; RT para estela.
- **Dificultad.** 4/5
- **No usarlo si.** Las imágenes son de producto donde la deformación podría leerse como defecto **[S]**.

#### `shader-glitch-entrelazado`
- **Qué es.** Desplazamiento de UV cuantizado con `discard` por `mod(gl_FragCoord.y, N)`, para textos y fotos que se "descodifican".
- **Sitios.** [SBS §8.7](../analisis/03-laboratorios-experiencias/sbs-storyline.md#87-webgl-3d-y-shaders)
- **Variantes.** Ninguna.
- **Parámetros.** Distorsión `1→0`, entrelazado `50→1`.
- **Dependencias.** GLSL.
- **Dificultad.** 3/5
- **No usarlo si.** El texto debe leerse al primer frame **[S]**.

### 13.3 Post-proceso

#### `postprocesado-crt`
- **Qué es.** Pase final que añade barril, aberración cromática, viñeta y grano para un look de monitor/película.
- **Sitios.** [Homunculus §8.7](../analisis/01-estudios-agencias/homunculus.md#87-webgl-3d-y-shaders) · [Shader §8.7](../analisis/01-estudios-agencias/shader.md#87-webgl-3d-y-shaders) · [Locomotive §8.7](../analisis/01-estudios-agencias/locomotive.md#87-webgl-3d-y-shaders) · [Unseen §8.7](../analisis/01-estudios-agencias/unseen.md#87-webgl-3d-y-shaders)
- **Variantes.** (a) Tilt-shift por `|y−0.5|·2.5`, aberración cromática, grano y fade desde negro en un único shader `display` con ≈7 RT (Homunculus). (b) Barril (coef 0.3655), aberración vertical (`0.001·r·chroma`), viñeta, sepia y tone mapping Neutral, interpolado por sección (Shader). (c) Cabeza de monitor CRT de L.I.S.A. con ojos por shader (Locomotive). (d) En `/world`: scanlines, afterimage y glitch RGB sobre `#050505` (Unseen).
- **Parámetros.** Coeficiente de barril .3655 (Shader).
- **Dependencias.** three.js + `EffectComposer`/`postprocessing`.
- **Dificultad.** 3/5
- **No usarlo si.** El sitio no es retro; combínalo con `intro-boot-retro` o no lo uses **[S]**.

#### `postprocesado-bloom-bokeh`
- **Qué es.** Pipeline completo TAA/SMAA → bokeh → bloom → blur → final, con perfiles por escena.
- **Sitios.** [Oryzo §8.7](../analisis/02-producto-marca-campana/oryzo.md#87-webgl-3d-y-shaders)
- **Variantes.** Ninguna.
- **Parámetros.** Bloom de 5 niveles con halo RGB; bloom por escena de 0 a 6; viñeta, saturación, tinte.
- **Dependencias.** Pipeline propio de Lusion; three.js r178 modificado.
- **Dificultad.** 5/5
- **No usarlo si.** No controlas el presupuesto de GPU en móvil **[S]**.

#### `postprocesado-viñeta-cdl`
- **Qué es.** Viñeta, halo, wipe diagonal entre escenas, AfterImage y ajuste CDL.
- **Sitios.** [Utsubo §8.7](../analisis/01-estudios-agencias/utsubo.md#87-webgl-3d-y-shaders)
- **Variantes.** Ninguna.
- **Parámetros.** Viñeta `exp(−dot(p,p)·.1)`; AfterImage .84; contraste 1.15.
- **Dependencias.** TSL / three.js.
- **Dificultad.** 3/5
- **No usarlo si.** Usas el pase solo para "dar un look": el costo es continuo **[S]**.

#### `postprocesado-lente`
- **Qué es.** Distorsión Brown–Conrady animable que se apaga al enfocar una historia, con viñeta aditiva de ruido.
- **Sitios.** [SBS §8.7](../analisis/03-laboratorios-experiencias/sbs-storyline.md#87-webgl-3d-y-shaders)
- **Variantes.** Ninguna.
- **Parámetros.** K1 −0.11·strength, `1→0` al enfocar.
- **Dependencias.** postprocessing (efectos propios).
- **Dificultad.** 3/5
- **No usarlo si.** Tienes el canvas en GPUs débiles (SBS lo apaga con `degradacion-por-gpu`) **[S]**.

#### `efecto-dithering`
- **Qué es.** Dither de 1/255 con blue noise para evitar banding en degradados oscuros (no es grano estético).
- **Sitios.** [Oryzo §8.7](../analisis/02-producto-marca-campana/oryzo.md#87-webgl-3d-y-shaders) · [GGouessan §7](../analisis/04-portafolios-creativos/guillaumegouessan.md#7-imagen-iconografía-3d-y-medios)
- **Variantes.** (a) Hash por frame en el pase final (Oryzo). (b) `dithering` en el material y `lightMap` (GGouessan).
- **Parámetros.** 1/255.
- **Dependencias.** Pase final con textura de blue noise.
- **Dificultad.** 2/5
- **No usarlo si.** El fondo es plano claro (no hay banding) **[S]**.

#### `vidrio-esmerilado-webgl`
- **Qué es.** Paneles de vidrio compuestos en post: SDF de rect, blur espiral con blue noise, tinte con gradiente y filo de 1.5 px.
- **Sitios.** [Oryzo §8.7](../analisis/02-producto-marca-campana/oryzo.md#87-webgl-3d-y-shaders)
- **Variantes.** Sustituye a `backdrop-filter`.
- **Parámetros.** Filo de 1.5 px; blur espiral áureo.
- **Dependencias.** Pase propio.
- **Dificultad.** 5/5
- **No usarlo si.** Un `backdrop-filter` CSS alcanza **[S]**.

#### `glow-borde-apple-intelligence`
- **Qué es.** Glow de borde de pantalla con paleta rotatoria y onda expansiva desde un punto de UI.
- **Sitios.** [Oryzo §8.7](../analisis/02-producto-marca-campana/oryzo.md#87-webgl-3d-y-shaders)
- **Variantes.** Fallback `conic-gradient` + máscara.
- **Parámetros.** Rotación −5 rad/s.
- **Dependencias.** Shader de post o CSS.
- **Dificultad.** 3/5
- **No usarlo si.** La referencia a Apple Intelligence puede confundirse como parodia no buscada **[S]**.

#### `vista-termica-barrido`
- **Qué es.** Luminancia → LUT térmica aplicada con barrido diagonal de borde suave, acompañada de un slider vertical.
- **Sitios.** [Oryzo §8.7](../analisis/02-producto-marca-campana/oryzo.md#87-webgl-3d-y-shaders)
- **Variantes.** Ninguna.
- **Parámetros.** LUT térmica; barrido diagonal.
- **Dependencias.** Pase de post.
- **Dificultad.** 3/5
- **No usarlo si.** El producto no tiene una "vista alterna" que justifique el efecto **[S]**.

### 13.4 Partículas y simulación

#### `particulas`
- **Qué es.** Sistemas de partículas decorativos o reactivos.
- **Sitios.** [Homunculus §8.7](../analisis/01-estudios-agencias/homunculus.md#87-webgl-3d-y-shaders) · [Utsubo §8.7](../analisis/01-estudios-agencias/utsubo.md#87-webgl-3d-y-shaders) · [Oryzo §8.7](../analisis/02-producto-marca-campana/oryzo.md#87-webgl-3d-y-shaders) · [Unseen §8.7](../analisis/01-estudios-agencias/unseen.md#87-webgl-3d-y-shaders) · [SummerAft §8.7](../analisis/03-laboratorios-experiencias/summer-afternoon.md#87-webgl-3d-y-shaders) · [Shader §8.7](../analisis/01-estudios-agencias/shader.md#87-webgl-3d-y-shaders)
- **Variantes.** (a) 340 puntos aditivos orbitando (escena 2) y 420 instancias `crio` con curl noise que reaccionan al hover del footer (Homunculus). (b) 2 400 partículas GPU (compute TSL / `InstancedMesh`) con deriva por ruido y repulsión del puntero (Utsubo). (c) 1 024 granos de café instanciados (576 en móvil) con posición/rotación en `DataTexture`, flujo en espiral y empuje del cursor en CPU (Oryzo). (d) Polen billboard (300) y mariposas boids GPGPU que esquivan el mouse (Unseen). (e) Pájaros GPGPU (25, textura 32×32) con VAT y cel de 2 tonos (SummerAft). (f) Polvo y humo (`smoke.webp`) como capas con parallax y estrellas 3D doradas (Shader).
- **Parámetros.** 300–2 400 partículas; reducir ~44 % en móvil (576 vs 1 024, Oryzo).
- **Dependencias.** three.js `InstancedMesh` / `Points`; TSL compute (Utsubo); GPGPU (d, e).
- **Dificultad.** 3/5
- **No usarlo si.** Ya hay grano y viñeta: el ruido visual se acumula **[S]**.

#### `fluido-interactivo-puntero`
- **Qué es.** Simulación de fluido 2D cuyo campo desplaza las UV en el post-proceso.
- **Sitios.** [Utsubo §8.7](../analisis/01-estudios-agencias/utsubo.md#87-webgl-3d-y-shaders)
- **Variantes.** Ninguna.
- **Parámetros.** Grid 64×64, dye 256; solo desktop con GPU buena.
- **Dependencias.** `detect-gpu`, shader.
- **Dificultad.** 5/5
- **No usarlo si.** Targets móviles o GPU integrada **[S]**.

#### `simulacion-tela-gpu`
- **Qué es.** Verlet en GPU (ping-pong Float) con empuje del ratón para tiras de papel/cebra bajo una trituradora.
- **Sitios.** [Shader §8.7](../analisis/01-estudios-agencias/shader.md#87-webgl-3d-y-shaders)
- **Variantes.** Ninguna.
- **Parámetros.** Texturas float ping-pong.
- **Dependencias.** three.js GPGPU.
- **Dificultad.** 5/5
- **No usarlo si.** No necesitas física visible **[S]**.

#### `pantalla-led-video-3d`
- **Qué es.** Video de 128 px leído por un worker y mostrado como una rejilla de puntos instanciados (tamaño y relieve por luminancia) en un portal 3D.
- **Sitios.** [Utsubo §8.7](../analisis/01-estudios-agencias/utsubo.md#87-webgl-3d-y-shaders)
- **Variantes.** Ninguna.
- **Parámetros.** Video 128 px.
- **Dependencias.** Worker + `InstancedMesh`.
- **Dificultad.** 4/5
- **No usarlo si.** Necesitas fidelidad del video **[S]**.

### 13.5 Materiales, luz y color en escena

#### `lightmap-horneado-blender`
- **Qué es.** Iluminación horneada en Blender con un `.hdr` por objeto y materiales Lambert con `lightMap`.
- **Sitios.** [GGouessan §7](../analisis/04-portafolios-creativos/guillaumegouessan.md#7-imagen-iconografía-3d-y-medios)
- **Variantes.** Ninguna.
- **Parámetros.** `MeshLambertMaterial` + `lightMap` + `dithering` y solo 2 PointLights de color; 3 programas de shader.
- **Dependencias.** Blender (bake), three.js r118.
- **Dificultad.** 3/5
- **No usarlo si.** El HDR por objeto pesa demasiado; GGouessan lo lista como punto débil **[S]**.

#### `lut-3d-grading`
- **Qué es.** Gradación global con LUT 3D tetraédrica aplicada en el triángulo final.
- **Sitios.** [SummerAft §8.7](../analisis/03-laboratorios-experiencias/summer-afternoon.md#87-webgl-3d-y-shaders)
- **Variantes.** Ninguna.
- **Parámetros.** `lut.CUBE_1.LUT.ktx2` de 575 KB, intensidad 1.
- **Dependencias.** KTX2, shader propio.
- **Dificultad.** 3/5
- **No usarlo si.** No necesitas unificar paletas de escena **[S]**.

#### `rampas-toon-lut`
- **Qué es.** Shading por *gradient map*: un atributo por vértice indexa un atlas de rampas sombra→luz pintadas a mano.
- **Sitios.** [SummerAft §8.7](../analisis/03-laboratorios-experiencias/summer-afternoon.md#87-webgl-3d-y-shaders)
- **Variantes.** Ninguna.
- **Parámetros.** Atlas `ramps.png`, fila 0–99; sombra con `smoothstep(.1,.9)`.
- **Dependencias.** Shader propio.
- **Dificultad.** 4/5
- **No usarlo si.** Buscas fotorrealismo **[S]**.

#### `matcap-rampa-1d`
- **Qué es.** Material barato: color = lookup en rampa 1D por `dot(normal, vista)` + fresnel.
- **Sitios.** [p5aholic §8.7](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md#87-webgl-3d-y-shaders)
- **Variantes.** Usado en el blob de Day 034.
- **Parámetros.** Rampa 1D.
- **Dependencias.** Shader.
- **Dificultad.** 2/5
- **No usarlo si.** Necesitas iluminación dinámica **[S]**.

#### `niebla-hsv-atmosferica`
- **Qué es.** Perspectiva atmosférica que solo baja saturación y valor con la distancia, sin color de niebla.
- **Sitios.** [SummerAft §8.7](../analisis/03-laboratorios-experiencias/summer-afternoon.md#87-webgl-3d-y-shaders)
- **Variantes.** Ninguna.
- **Parámetros.** S→.3, V→.6 entre 40 y 300 u.
- **Dependencias.** Shader.
- **Dificultad.** 2/5
- **No usarlo si.** Quieres niebla de color con identidad **[S]**.

### 13.6 Galerías, carruseles y secuencias

#### `galeria-webgl-infinita`
- **Qué es.** Galería de planos WebGL con scroll/drag que reordena y recicla.
- **Sitios.** [Unseen §8.7](../analisis/01-estudios-agencias/unseen.md#87-webgl-3d-y-shaders) · [SBS §8.7](../analisis/03-laboratorios-experiencias/sbs-storyline.md#87-webgl-3d-y-shaders) · [TaoTajima §8.7](../analisis/04-portafolios-creativos/taotajima.md#87-webgl-3d-y-shaders)
- **Variantes.** (a) `/projects/` con 2 col de planos WebGL, scroll virtual (lerp .05), mariposas boids y filtros que reordenan con stagger .035 (Unseen). (b) Mural 2.5D de tarjetas en espiral con semilla fija y lazy por distancia a la cámara (SBS). (c) Bucle de 20 slides con `R mod N`, texturas `floor/ceil` y 2 videos simultáneos; deep-links por History API (TaoTajima).
- **Parámetros.** Stagger .035 en filtros (Unseen).
- **Dependencias.** three.js/R3F.
- **Dificultad.** 4/5
- **No usarlo si.** Hay pocos ítems **[S]**.

#### `carrusel-3d`
- **Qué es.** Tira de película curva en perspectiva con VideoTexture.
- **Sitios.** [Shader §8.7](../analisis/01-estudios-agencias/shader.md#87-webgl-3d-y-shaders)
- **Variantes.** Ninguna.
- **Parámetros.** Umbrales 10 px / 10 % / 20 % / 700 ms; drag, rueda, flechas y clic por zonas UV.
- **Dependencias.** R3F, VideoTexture.
- **Dificultad.** 4/5
- **No usarlo si.** El carrusel necesita foco por teclado nativo **[S]**.

#### `secuencia-frames-prehorneada`
- **Qué es.** Video convertido a sprite sheets AVIF, escrubeado por scroll.
- **Sitios.** [Shader §7](../analisis/01-estudios-agencias/shader.md#7-imagen-iconografía-3d-y-medios)
- **Variantes.** Variante móvil.
- **Parámetros.** `manifest.json` + `ImageBitmapLoader`.
- **Dependencias.** AVIF, ImageBitmapLoader.
- **Dificultad.** 3/5
- **No usarlo si.** El peso de los sprites supera al de un video comprimido **[S]**.

#### `video-hero-autoplay`
- **Qué es.** Video muted/loop como fondo o textura, controlado para ahorrar recursos.
- **Sitios.** [Locomotive §7](../analisis/01-estudios-agencias/locomotive.md#7-imagen-iconografía-3d-y-medios) · [Kokuyo §8.1](../analisis/02-producto-marca-campana/kokuyo.md#81-preloader-e-intro-timeline) · [Shader §7](../analisis/01-estudios-agencias/shader.md#7-imagen-iconografía-3d-y-medios) · [TaoTajima §7](../analisis/04-portafolios-creativos/taotajima.md#7-imagen-iconografía-3d-y-medios) · [Homunculus §7](../analisis/01-estudios-agencias/homunculus.md#7-imagen-iconografía-3d-y-medios)
- **Variantes.** (a) Video 1080p muteado en loop con póster, fondo `fixed` recortado por `clip-path`, play/pause por `IntersectionObserver` (+200 ms) (Locomotive). (b) `<video muted loop playsinline>` sin `autoplay`: solo corre el de la sección activa; se pausa en `blur`/`visibilitychange`/reduced motion; variantes móviles por `<source media>` (Kokuyo). (c) Clips Mux HLS 720p como `VideoTexture`, con `/showreel.mp4` de fallback offline (Shader). (d) Video como textura a pantalla completa, descargado por XHR→blob (2 conexiones) y sustituido por stills en móvil/Safari (TaoTajima). (e) Solo en miniaturas: `VideoTexture`, `loop`, `muted`, `playbackRate 1.2` (Homunculus).
- **Parámetros.** `playbackRate 1.2` (Homunculus); IO +200 ms (Locomotive).
- **Dependencias.** HTML video; hls.js en (c).
- **Dificultad.** 2/5
- **No usarlo si.** Homunculus crea 10 videos de 15–60 MB con `preload="auto"` (≈290 MB): usa `preload="none"` + `poster` **[S]**.

### 13.7 Puentes DOM↔3D, UI en canvas y robustez de escena

#### `puente-dom-3d-event-bus`
- **Qué es.** Un bus de eventos tipo mitt comunica el DOM y la escena.
- **Sitios.** [GGouessan §8.4](../analisis/04-portafolios-creativos/guillaumegouessan.md#84-hovers-y-micro-interacciones)
- **Variantes.** Ninguna.
- **Parámetros.** Eventos `workitem:over`, `lamp`, `out`, `route`.
- **Dependencias.** Mitt o equivalente.
- **Dificultad.** 2/5
- **No usarlo si.** El estado ya vive en un store global (Zustand en Shader) **[S]**.

#### `hitbox-raycast-dom-3d`
- **Qué es.** Cajas invisibles en coordenadas de mundo + `Raycaster` para hover/click en objetos del modelo mientras el DOM fijo cubre el canvas.
- **Sitios.** [GGouessan §8.4](../analisis/04-portafolios-creativos/guillaumegouessan.md#84-hovers-y-micro-interacciones)
- **Variantes.** Ninguna.
- **Parámetros.** Raycast por evento, no por frame (el original lo hace por frame y lo anota como débil).
- **Dependencias.** three.js `Raycaster`.
- **Dificultad.** 3/5
- **No usarlo si.** Pueden bastar elementos DOM posicionados **[S]**.

#### `minijuego-canvas-textura`
- **Qué es.** Un runner 2D en un canvas usado como textura de la pantalla 3D.
- **Sitios.** [GGouessan §8.7](../analisis/04-portafolios-creativos/guillaumegouessan.md#87-webgl-3d-y-shaders)
- **Variantes.** Ninguna.
- **Parámetros.** Canvas 400×270; opacidad ligada al scroll.
- **Dependencias.** Canvas 2D, `CanvasTexture`.
- **Dificultad.** 3/5
- **No usarlo si.** Quita foco del objetivo del sitio **[S]**.

#### `video-textura-captions`
- **Qué es.** `VideoTexture` en un plano con `<track>` leído por JS y pintado en una caja DOM negra.
- **Sitios.** [SBS §8.7](../analisis/03-laboratorios-experiencias/sbs-storyline.md#87-webgl-3d-y-shaders)
- **Variantes.** Ninguna.
- **Parámetros.** Caja radio 15, texto 25.6 px.
- **Dependencias.** `VideoTexture`, WebVTT.
- **Dificultad.** 2/5
- **No usarlo si.** El video no tiene subtítulos **[S]**.

#### `blob-negro-webgl-cta`
- **Qué es.** El CTA crece como blob negro WebGL antes de montar un iframe de video.
- **Sitios.** [TaoTajima §8.7](../analisis/04-portafolios-creativos/taotajima.md#87-webgl-3d-y-shaders)
- **Variantes.** Ninguna.
- **Parámetros.** Círculo de 158 px → rectángulo → pantalla completa con borde ondulante.
- **Dependencias.** Shader.
- **Dificultad.** 4/5
- **No usarlo si.** El video es lo único del sitio y la espera molesta **[S]**.

#### `a11y-overlay-espejo`
- **Qué es.** DOM invisible que replica nav, headings, carrusel y contacto de una app 100 % WebGL, con skip link y `aria-live`.
- **Sitios.** [Shader §13](../analisis/01-estudios-agencias/shader.md#13-rendimiento-accesibilidad-y-seo)
- **Variantes.** Ninguna.
- **Parámetros.** Elementos de 1×1 px, `position:fixed`.
- **Dependencias.** HTML semántico + store.
- **Dificultad.** 3/5
- **No usarlo si.** — (es la regla mínima de accesibilidad para canvas total).

#### `degradacion-por-gpu`
*Variante absorbida: `dpr-adaptativo` (SummerAft).*
- **Qué es.** Adaptar la calidad del render a la capacidad de la GPU.
- **Sitios.** [SBS §8.7](../analisis/03-laboratorios-experiencias/sbs-storyline.md#87-webgl-3d-y-shaders) · [SummerAft §8.7](../analisis/03-laboratorios-experiencias/summer-afternoon.md#87-webgl-3d-y-shaders) · [Utsubo §12](../analisis/01-estudios-agencias/utsubo.md#12-stack-técnico-y-arquitectura-front)
- **Variantes.** (a) `we()` 0/1/2 por *renderer string*: sin postproceso, sin viñeta/dither, DPR y texturas reducidos (SBS). (b) DPR adaptativo: mide FPS cada .5 s, decide cada 4 s (<30 → −.1, ≥60 → +.1, rango .7–1, corte tras 4 ping-pongs) y baja el shadow map si <.9 (SummerAft). (c) `detect-gpu` para activar el fluido solo en GPU buena (Utsubo).
- **Parámetros.** FPS objetivo 30–60; rango DPR .7–1.
- **Dependencias.** `detect-gpu` (c); contador de FPS propio (b).
- **Dificultad.** 3/5
- **No usarlo si.** — (es obligatorio con canvas pesado). Evita `setPixelRatio(devicePixelRatio)` sin tope, que GGouessan lista como punto débil (DPR 3 = 9× píxeles con MSAA) **[S]**.


## 14. Sonido

Solo cuatro sitios usan sonido real (Homunculus, Utsubo, Unseen, SummerAft) y dos parciales (Locomotive en L.I.S.A.; SBS con su reproductor y visualizador). En todos el sonido es **opt-in** y se activa tras un gesto. Ver también `puerta-entrada-audio` (familia 3).

| Patrón | Qué suena | Valores medidos | Sitios |
|---|---|---|---|
| `sonido-ambiente` | música/ambiente con crossfade por escena | .3 / .18 de volumen; crossfade 1.5–2 s; low-pass 14 kHz→160 Hz | Homunculus, Utsubo, Unseen, SummerAft |
| `toggle-sonido` | botón de silencio | persistencia en `localStorage`; opacidad .4 en OFF | Homunculus, Utsubo, Unseen, SummerAft, Locomotive |
| `voz-audio-reactiva` | voz o música con visual por FFT | AnalyserNode, FFT falso sin sonido | Homunculus, SBS |

#### `sonido-ambiente`
- **Qué es.** Pistas en loop y efectos que cambian con la escena o la zona, con crossfade y filtros.
- **Sitios.** [Homunculus §8.9](../analisis/01-estudios-agencias/homunculus.md#89-sonido) · [Utsubo §8.9](../analisis/01-estudios-agencias/utsubo.md#89-sonido) · [Unseen §8.9](../analisis/01-estudios-agencias/unseen.md#89-sonido) · [SummerAft §8.9](../analisis/03-laboratorios-experiencias/summer-afternoon.md#89-sonido)
- **Variantes.** (a) Dos pistas `<audio>` en loop (bgm 0.3, bgm_rev 0.18) con crossfade de 2 s entre escenas y un "tic" de 1 s que sincroniza el motion; sin foco = pausa (Homunculus). (b) Música por escena con crossfade de 1.5 s, SFX de hover/transición, reverb por convolución (mix .25, predelay 15 ms) y low-pass de 100 Hz en el loop del logo (Utsubo). (c) Música `backing` en loop con fade 1 s y filtro lowpass 14 kHz→160 Hz al "sumergirse" en proyectos (Unseen). (d) Mezcla WebAudio por zona: crossfade bosque↔playa según X (35→65 u), canción en loop vol .5, pasos ligados a la velocidad, ducking ×.4 al abrir paneles y auto-unmute en el primer gesto (SummerAft).
- **Parámetros.** Crossfade 1–2 s; ducking ×.4 al abrir paneles (SummerAft); low-pass para "sumergir" (Unseen, Utsubo).
- **Dependencias.** Howler 2.2.x o Web Audio (`BiquadFilter`, `ConvolverNode`).
- **Dificultad.** 3/5
- **No usarlo si.** El público consulta el sitio en oficinas o en transporte; si lo usas, nunca autoplay sin gesto **[S]**.

#### `toggle-sonido`
- **Qué es.** Control de silencio visible y persistente.
- **Sitios.** [Homunculus §9](../analisis/01-estudios-agencias/homunculus.md#9-componentes-inventario-y-especificaciones) · [Utsubo §8.9](../analisis/01-estudios-agencias/utsubo.md#89-sonido) · [Unseen §8.9](../analisis/01-estudios-agencias/unseen.md#89-sonido) · [SummerAft §8.9](../analisis/03-laboratorios-experiencias/summer-afternoon.md#89-sonido) · [Locomotive §9](../analisis/01-estudios-agencias/locomotive.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** (a) Texto "Sound" con subrayado animado; OFF = `opacity .4`; "without Sound" en el gate (Homunculus). (b) Botón con onda senoidal animada (`animSound 3.5s`), línea quieta en mute, `localStorage.isMuted`, `aria-label` dinámico (Utsubo). (c) Ecualizador de 5 barras que baila en hover y se oscurece al mutear; opt-in en el loader (Unseen). (d) Ficha HUD con dos iconos (tachado / onda) que alterna instantáneo; master 0 (τ .25 s) / .25 (τ .5 s) (SummerAft). (e) Pill vertical de 40×80 con perilla, solo en L.I.S.A. (Locomotive).
- **Parámetros.** Persistir estado (Utsubo); `aria-label` dinámico.
- **Dependencias.** `localStorage` con try/catch; Howler o Web Audio.
- **Dificultad.** 1/5
- **No usarlo si.** — (si hay audio, el toggle es obligatorio).

#### `voz-audio-reactiva`
*Alias absorbido: `reproductor-audio-webaudio` (SBS).*
- **Qué es.** Voz o música cuyo análisis (FFT) alimenta un visual.
- **Sitios.** [Homunculus §8.9](../analisis/01-estudios-agencias/homunculus.md#89-sonido) · [SBS §9](../analisis/03-laboratorios-experiencias/sbs-storyline.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** (a) Frases habladas (Howler sprite) con subtítulos temporizados, ondas radiales, polilínea FFT e iris reactivos; FFT falso si no hay sonido (Homunculus). (b) `AnalyserNode` → 6 trazos de 128 puntos + círculo rojo que pulsa; fallback procedural en móvil/Safari (SBS).
- **Parámetros.** 128 puntos de FFT (SBS).
- **Dependencias.** Web Audio `AnalyserNode`.
- **Dificultad.** 3/5
- **No usarlo si.** El visual compite con lectura de subtítulos **[S]**.

## 15. Contenido y narrativa

Los patrones de esta familia no son técnicos sino de **escritura y estructura**: cómo contar la historia del sitio. Son los más fáciles de copiar mal (el humor de GCaps/Oryzo depende del copy, no de la decoración).

#### `scrollytelling-editorial`
- **Qué es.** La historia se cuenta por capítulos, con un mensaje y una etiqueta cada uno.
- **Sitios.** [Utsubo §3](../analisis/01-estudios-agencias/utsubo.md#3-recorrido-de-la-home-sección-por-sección) · [Kokuyo §11](../analisis/02-producto-marca-campana/kokuyo.md#11-páginas-interiores) · [SBS §3](../analisis/03-laboratorios-experiencias/sbs-storyline.md#3-recorrido-de-la-home-sección-por-sección)
- **Variantes.** (a) 5 capítulos, titular alternando cuadrantes libres (centro-inferior, izquierda, derecha) (Utsubo). (b) Línea de tiempo por eras con ilustración de línea, citas rotadas, nav sticky de píldoras y reloj lateral (Kokuyo, "Values and History"). (c) Sin scroll: estados de cámara + copy mínimo, útil cuando el scroll no es el eje (SBS).
- **Parámetros.** 5 capítulos (Utsubo).
- **Dependencias.** Depende del modelo de scroll elegido.
- **Dificultad.** 3/5
- **No usarlo si.** El contenido es referencia (documentación, precios): el usuario salta, no lee en orden **[S]**.

#### `producto-falso-con-gramatica-real`
*Alias absorbido: `parodia-producto-ia` (Oryzo).*
- **Qué es.** Landing de un producto absurdo que respeta la estructura de un lanzamiento real.
- **Sitios.** [GCaps §3](../analisis/02-producto-marca-campana/google-caps.md#3-recorrido-de-la-home-sección-por-sección) · [Oryzo §3](../analisis/02-producto-marca-campana/oryzo.md#3-recorrido-de-la-home-sección-por-sección) · [Shader §3](../analisis/01-estudios-agencias/shader.md#3-recorrido-de-la-home-sección-por-sección)
- **Variantes.** (a) H1, video, mecanismo, variantes, DIY, specs, descarga real, FAQ con chistes; el humor vive en copy y detalle, no en decoración (GCaps). (b) Promesa absurda, features como chistes, prueba social, tiers, tabla comparativa, paper/BibTeX y revelación final con CTA de agencia (Oryzo). (c) Sellos paródicos (globo, laureles) como texturas de footer (Shader).
- **Parámetros.** La revelación final (footer) es la pieza que convierte (Oryzo).
- **Dependencias.** Copywriting.
- **Dificultad.** 3/5
- **No usarlo si.** El producto es real y debe vender en serio **[S]**.

#### `contador-numerico`
*Alias absorbidos (variantes): `contador-odometro` (Oryzo), `contador-coleccionables` (SummerAft).*
- **Qué es.** Un número que cambia con el progreso: cuenta, odómetro o contador de HUD.
- **Sitios.** [Kokuyo §8.3](../analisis/02-producto-marca-campana/kokuyo.md#83-reveals-y-animaciones-de-entrada) · [Oryzo §8.3](../analisis/02-producto-marca-campana/oryzo.md#83-reveals-y-animaciones-de-entrada) · [SummerAft §9](../analisis/03-laboratorios-experiencias/summer-afternoon.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** (a) `NumberReveal` que cuenta el año de ±5 cada 100 ms según la sección activa (`SectionManager`) (Kokuyo). (b) Odómetro: columna de dígitos recortada en la portada de revista, que cambia 25→27 con el scroll (Oryzo). (c) Contador "N/5" en el HUD con sombra dura, que sube al terminar la entrada del toast y dispara Congrats al cerrar el último (SummerAft).
- **Parámetros.** Paso de 100 ms (Kokuyo).
- **Dependencias.** CSS/JS.
- **Dificultad.** 2/5
- **No usarlo si.** El número no cambia con ninguna interacción real **[S]**.

#### `tabla-reviews-foco-centro`
- **Qué es.** Filas de reseñas que se iluminan al cruzar el centro del viewport.
- **Sitios.** [Oryzo §3](../analisis/02-producto-marca-campana/oryzo.md#3-recorrido-de-la-home-sección-por-sección)
- **Variantes.** Ninguna.
- **Parámetros.** Opacidad .2→1; imagen escala .8→1.
- **Dependencias.** Cálculo por scroll.
- **Dificultad.** 2/5
- **No usarlo si.** Hay menos de ~5 reseñas **[S]**.

#### `lottie-scrub-scroll`
*Alias parcial: `mascota-lottie-scrub` (Junni).*
- **Qué es.** Una animación Lottie cuyo frame se ata al scroll (o a un evento).
- **Sitios.** [Kokuyo §8.2](../analisis/02-producto-marca-campana/kokuyo.md#82-scroll) · [Junni §9](../analisis/01-estudios-agencias/junni.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** (a) `goToAndStop` guiado por scroll, monótono, tras intro lineal de 1 s (1.8 s en móvil), con salto al final en reduced motion (lottie-web 5.13.0 SVG) (Kokuyo). (b) Mascota *baku*: `goToAndPlay` en la intro y en el hover de PAGE TOP; `goToAndStop` por scroll en `/about` (Junni).
- **Parámetros.** Intro lineal de 1 s PC / 1.8 s móvil (Kokuyo).
- **Dependencias.** lottie-web 5.12–5.13.
- **Dificultad.** 2/5
- **No usarlo si.** El Lottie es pesado (>300 KB) y solo decora **[S]**.

#### `rive-ilustracion-loop`
- **Qué es.** Ilustraciones vectoriales planas animadas con Rive en tarjetas.
- **Sitios.** [Oryzo §7](../analisis/02-producto-marca-campana/oryzo.md#7-imagen-iconografía-3d-y-medios)
- **Variantes.** Ninguna.
- **Parámetros.** Rive 2.37.0.
- **Dependencias.** Rive.
- **Dificultad.** 2/5
- **No usarlo si.** Basta una SVG con CSS **[S]**.

#### `ilustracion-popup-video`
- **Qué es.** Hero hecho con ilustración isométrica de libro desplegable pre-renderizada en MP4, en lugar de WebGL.
- **Sitios.** [Kokuyo §7](../analisis/02-producto-marca-campana/kokuyo.md#7-imagen-iconografía-3d-y-medios)
- **Variantes.** Ninguna.
- **Parámetros.** MP4 pre-renderizado; 5 MP4 como hero en el sitio.
- **Dependencias.** Pipeline de render externo.
- **Dificultad.** 2/5
- **No usarlo si.** El hero debe reaccionar al usuario **[S]**.

#### `collage-poligonal`
- **Qué es.** Fotos recortadas en polígonos de 6–7 lados con esquirlas de color plano y globos poligonales con borde que tiembla.
- **Sitios.** [Kokuyo §7](../analisis/02-producto-marca-campana/kokuyo.md#7-imagen-iconografía-3d-y-medios)
- **Variantes.** Ninguna.
- **Parámetros.** `steps(3)` para el temblor.
- **Dependencias.** CSS `clip-path`.
- **Dificultad.** 2/5
- **No usarlo si.** La marca no tiene lenguaje de "papel recortado" **[S]**.

## 16. Componentes de UI

#### `tokens-codigo-ui-primitivo`
- **Qué es.** Un único módulo gráfico (barra + cuadro + disco) que hace de logo, preloader, chip de sección, relleno de hover y OG.
- **Sitios.** [GGouessan §9](../analisis/04-portafolios-creativos/guillaumegouessan.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** Ninguna.
- **Parámetros.** Barra de 14 px; módulo `--m` y clases `--n` de ancho.
- **Dependencias.** CSS.
- **Dificultad.** 2/5
- **No usarlo si.** La marca ya tiene logo complejo que no se reduce a primitivas **[S]**.

#### `boton-circular-anillo-giratorio`
- **Qué es.** Botón circular con anillo segmentado que gira.
- **Sitios.** [Homunculus §9](../analisis/01-estudios-agencias/homunculus.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** Ninguna.
- **Parámetros.** `Inside/Return` de 124 px; anillo gira 4 s linear; ripple 1.4× al hover.
- **Dependencias.** CSS + SVG.
- **Dificultad.** 2/5
- **No usarlo si.** Hay muchos CTA **[S]**.

#### `boton-pill-material`
- **Qué es.** Botón de 48 px con 3 niveles de énfasis, elevación en hover y doble aro de foco.
- **Sitios.** [GCaps §9](../analisis/02-producto-marca-campana/google-caps.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** Ninguna.
- **Parámetros.** Transición .2 s de color/sombra.
- **Dependencias.** CSS (Glue).
- **Dificultad.** 1/5
- **No usarlo si.** No usas Material **[S]**.

#### `boton-slash-estirable`
- **Qué es.** Botón de menú "///" con `skewX(-36deg)` y `repeating-linear-gradient` cuyo ancho crece hacia el borde del viewport.
- **Sitios.** [Kokuyo §9](../analisis/02-producto-marca-campana/kokuyo.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** Ninguna.
- **Parámetros.** Ancho 48→167 px en 100 ms lineal.
- **Dependencias.** CSS.
- **Dificultad.** 2/5
- **No usarlo si.** El símbolo "///" no está en tu identidad **[S]**.

#### `tecla-de-papel-ui`
- **Qué es.** Fichas con una segunda hoja desfasada y girada, sombra dura sin blur, icono contra-rotado y presión de 2 px.
- **Sitios.** [SummerAft §9](../analisis/03-laboratorios-experiencias/summer-afternoon.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** Ninguna.
- **Parámetros.** Paleta `#F9EFDC/#716C66/#F9F2E4/#BAB3A5`.
- **Dependencias.** CSS.
- **Dificultad.** 2/5
- **No usarlo si.** El fondo es oscuro (la sombra beige se pierde) **[S]**.

#### `linea-punteada-dashline`
- **Qué es.** Ornamento de firma: línea punteada de 1 px como subrayado, separador, marco de campo y marcas de regla.
- **Sitios.** [Oryzo §9](../analisis/02-producto-marca-campana/oryzo.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** Se "dibuja" con `width 0→100 %`.
- **Parámetros.** `repeating-linear-gradient(90deg, color 0 2px, transparent 0 4px)` de 1 px.
- **Dependencias.** CSS.
- **Dificultad.** 1/5
- **No usarlo si.** Ya tienes otro ornamento dominante **[S]**.

#### `barra-oblicua-separador`
- **Qué es.** Separador de 1×27 px rotado 22° y flecha-pluma SVG de 7 px de alto como únicos ornamentos.
- **Sitios.** [TaoTajima §9](../analisis/04-portafolios-creativos/taotajima.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** Ninguna.
- **Parámetros.** `.slash::before` rotado 22°.
- **Dependencias.** CSS.
- **Dificultad.** 1/5
- **No usarlo si.** Necesitas varios separadores distintos **[S]**.

#### `divisor-arcoiris`
- **Qué es.** Banda de 8 franjas finas de color (≈70 px) como separador y firma de logo.
- **Sitios.** [Shader §6](../analisis/01-estudios-agencias/shader.md#6-color-superficies-y-texturas)
- **Variantes.** Ninguna.
- **Parámetros.** ≈70 px, 8 franjas.
- **Dependencias.** CSS.
- **Dificultad.** 1/5
- **No usarlo si.** La paleta es monocroma **[S]**.

#### `cupon-recortable`
- **Qué es.** Bloque con borde discontinuo de 3 px, tijeras y botón CTA dentro de la hoja; falso formulario cuyo CTA real es un enlace.
- **Sitios.** [Shader §9](../analisis/01-estudios-agencias/shader.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** Ninguna.
- **Parámetros.** Borde discontinuo 3 px.
- **Dependencias.** CSS.
- **Dificultad.** 1/5
- **No usarlo si.** Es un formulario real **[S]**.

#### `specs-dl-sin-tabla`
- **Qué es.** Ficha técnica con `dl/dt/dd` en 2 columnas sin bordes.
- **Sitios.** [GCaps §9](../analisis/02-producto-marca-campana/google-caps.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** Ninguna.
- **Parámetros.** Grid span-6 ×2.
- **Dependencias.** HTML + CSS grid.
- **Dificultad.** 1/5
- **No usarlo si.** Los datos son comparables entre varios productos (usa tabla) **[S]**.

#### `acordeon-waapi-altura`
- **Qué es.** Acordeón con la altura animada con Web Animations API y estados sincronizados.
- **Sitios.** [Kokuyo §9](../analisis/02-producto-marca-campana/kokuyo.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** Ninguna.
- **Parámetros.** `cubic-bezier(.3,0,.3,1)` 200/300 ms; `aria-expanded` e `inert` sincronizados; reaplica stop-motion a la lista.
- **Dependencias.** WAAPI.
- **Dificultad.** 2/5
- **No usarlo si.** Puedes usar `<details>` nativo **[S]**.

#### `panel-chat-contacto`
- **Qué es.** Panel lateral de contacto con UI de chat, indicador de escritura y respuestas en píldoras.
- **Sitios.** [Junni §9](../analisis/01-estudios-agencias/junni.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** Ninguna.
- **Parámetros.** Panel de 500 px con barrido lima (morph de `d` en SVG).
- **Dependencias.** Isla React (Astro).
- **Dificultad.** 3/5
- **No usarlo si.** El contacto es una dirección de correo **[S]**.

#### `banner-cookies-custom`
- **Qué es.** Banner de cookies re-temado a la marca.
- **Sitios.** [Locomotive §9](../analisis/01-estudios-agencias/locomotive.md#9-componentes-inventario-y-especificaciones) · [Junni §9](../analisis/01-estudios-agencias/junni.md#9-componentes-inventario-y-especificaciones) · [GCaps §13](../analisis/02-producto-marca-campana/google-caps.md#13-rendimiento-accesibilidad-y-seo) · [Kokuyo §9](../analisis/02-producto-marca-campana/kokuyo.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** (a) CookieConsent v3 re-tematizado: negro, radios 0, título serif 28 px, botones cuadrados, invierte el tema de la página (Locomotive). (b) Tarjeta `#070707` abajo-derecha de 460 px con botón OK de borde lima y × que gira 135° (Junni). (c) GCaps: barra Glue cargada por script de gstatic (no visible). (d) Kokuyo: banner de terceros, "referencia de qué evitar visualmente". Shader lo sustituye por analítica sin cookies (Umami).
- **Parámetros.** 460 px de ancho (Junni).
- **Dependencias.** CookieConsent v3 o propio.
- **Dificultad.** 1/5
- **No usarlo si.** Usas analítica sin cookies, como Shader **[S]**.

#### `video-overlay-modal`
- **Qué es.** Miniatura 16:9 con halo que abre un modal de video.
- **Sitios.** [Oryzo §9](../analisis/02-producto-marca-campana/oryzo.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** Ninguna.
- **Parámetros.** Modal Vimeo `min(80%,133vh)`, radio 2.5rem, marco pulsante de 4 s, fade .5 s `quadInOut`.
- **Dependencias.** Vimeo embed.
- **Dificultad.** 2/5
- **No usarlo si.** El video es el hero **[S]**.

#### `video-embed-sin-facade`
- **Qué es.** Iframe de YouTube nocookie 16:9 con radio 16 px.
- **Sitios.** [GCaps §9](../analisis/02-producto-marca-campana/google-caps.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** Mejora posible señalada en el análisis: facade.
- **Parámetros.** Radio 16 px.
- **Dependencias.** YouTube nocookie.
- **Dificultad.** 1/5
- **No usarlo si.** Importa el LCP: usa un facade **[S]**.

#### `descarga-a-medida-de-pantalla`
- **Qué es.** Wallpaper cuya URL se arma con `screen.width*devicePixelRatio`.
- **Sitios.** [GCaps §9](../analisis/02-producto-marca-campana/google-caps.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** `<a download>` creado por JS.
- **Parámetros.** `screen.width * devicePixelRatio`.
- **Dependencias.** JS pequeño.
- **Dificultad.** 1/5
- **No usarlo si.** El archivo no existe en esa resolución **[S]**.

#### `estados-por-foto-swap`
- **Qué es.** Simular un estado alternando dos fotos reales apiladas, en vez de 3D.
- **Sitios.** [GCaps §8.1](../analisis/02-producto-marca-campana/google-caps.md#81-preloader-e-intro-timeline)
- **Variantes.** Ninguna.
- **Parámetros.** `visibility` por 100 ms; dos `<img>` absolutas.
- **Dependencias.** CSS/JS.
- **Dificultad.** 1/5
- **No usarlo si.** Hay más de dos estados **[S]**.

#### `dial-svg-rotatorio-vivo`
- **Qué es.** Diagrama SVG con rotación y carácter gigante que cambia por `setInterval`, con "clic" de escala.
- **Sitios.** [GCaps §9](../analisis/02-producto-marca-campana/google-caps.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** Ninguna.
- **Parámetros.** `transform` + `transition .3s`; `scale .9→.8→.9`.
- **Dependencias.** JS (~25 líneas).
- **Dificultad.** 1/5
- **No usarlo si.** Hay `prefers-reduced-motion` **[S]**.

#### `filtros-archivo`
- **Qué es.** Chips con contador ("All 20", "Branding 5"…) que reordenan las tarjetas de un archivo.
- **Sitios.** [Unseen §11](../analisis/01-estudios-agencias/unseen.md#11-páginas-interiores)
- **Variantes.** En móvil los chips se colapsan a un botón "Filter".
- **Parámetros.** Reordenado con stagger .035 y z-stagger sobre tarjetas WebGL (ver `galeria-webgl-infinita`).
- **Dependencias.** GSAP; tarjetas WebGL.
- **Dificultad.** 3/5
- **No usarlo si.** Hay menos de ~10 ítems o una sola categoría **[S]**.

#### `lista-versiones-archivo`
- **Qué es.** Footer con la serie de campañas pasadas como catálogo de enlaces.
- **Sitios.** [GCaps §9](../analisis/02-producto-marca-campana/google-caps.md#9-componentes-inventario-y-especificaciones)
- **Variantes.** Ninguna.
- **Parámetros.** 11 links con URLs que imitan el dispositivo.
- **Dependencias.** HTML.
- **Dificultad.** 1/5
- **No usarlo si.** Es una sola campaña **[S]**.

## 17. Rendimiento, accesibilidad y robustez

Los patrones de esta familia casi nunca son "visibles"; son lo que separa un sitio Awwwards que funciona de uno que solo se ve bien en la máquina del autor. Ya están catalogados como fichas, en otras familias: `degradacion-por-gpu` y `a11y-overlay-espejo` (13.7), `scroll-nativo-en-movil` (familia 4), `puerta-entrada-audio` con salida sin audio (familia 3), `toggle-sonido` (familia 14). Aquí van los restantes.

| Riesgo documentado | Sitio donde se midió | Mitigación observada o propuesta |
|---|---|---|
| Contraste del header con `difference` | Locomotive (≈2.2:1 en zonas rojas) | usar `difference` solo sobre fondos de contraste controlado |
| Texto que se reescribe (shuffle) | Locomotive | `aria-label` con el texto original |
| Botón de menú vacío | Junni | `aria-label` + `aria-expanded` |
| 10 videos con `preload="auto"` (~290 MB) | Homunculus | `preload="none"` + `poster` |
| Render continuo bajo un velo | GGouessan | pausar render y `visibilitychange` |
| DPR sin tope (DPR 3 = 9× píxeles con MSAA) | GGouessan | topar DPR (ver `degradacion-por-gpu`) |
| Peso de la home 7.1 MB | Unseen | KTX2, audio opcional |
| Sin tablet entre 768 y ~1100 px | Oryzo | `max()` sobre la unidad fluida |
| Raycast en cada frame | GGouessan | raycast por evento |

#### `lerp-compensado-framerate`
- **Qué es.** Interpolaciones cuyo factor se compensa con el tiempo real de cada frame, para que el "peso" del movimiento sea idéntico a 30, 60 o 144 fps.
- **Sitios.** [Homunculus §8.8](../analisis/01-estudios-agencias/homunculus.md#88-tokens-de-easing-y-duración)
- **Variantes.** Versión estándar en SummerAft: `1−(1−k)^ratio` (ver `camara-perezosa-tercera-persona`) y `1−e^(−k·dt)` en Oryzo (ver snippets, sección 19).
- **Parámetros.** `_d = .95·_d + .05·dt/16 ms` (dt acotado a 20 frames) y lerps `1 − k·_d` con k de .01 a .1 precalculados (Homunculus).
- **Dependencias.** Un reloj de frame propio.
- **Dificultad.** 2/5
- **No usarlo si.** — (es la base de cualquier interpolación por frame; omítelo solo con librerías que ya lo hacen, como Lenis).

#### `toggle-movimiento-reducido`
- **Qué es.** Switch visible "Site animations ON/OFF" que pausa videos, chips, rayas y entradas, con valor por defecto tomado de `prefers-reduced-motion`.
- **Sitios.** [Kokuyo §13](../analisis/02-producto-marca-campana/kokuyo.md#13-rendimiento-accesibilidad-y-seo)
- **Variantes.** Ninguna.
- **Parámetros.** `role=switch`, `localStorage.motionreduced`; popup coral la primera vez; vive en el menú y en páginas about.
- **Dependencias.** `matchMedia('(prefers-reduced-motion)')`, `localStorage`.
- **Dificultad.** 2/5
- **No usarlo si.** — (aplica a cualquier sitio con movimiento no esencial).

#### `bloqueo-movil-aviso`
- **Qué es.** Detección por user agent y aviso a pantalla completa en vez de un layout móvil.
- **Sitios.** [p5aholic §10](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md#10-responsive-y-móvil)
- **Variantes.** Ninguna.
- **Parámetros.** `ua-parser-js`.
- **Dependencias.** ua-parser-js.
- **Dificultad.** 1/5
- **No usarlo si.** El análisis lo marca como antipatrón: no lo copies como estrategia; sí el aviso estilizado cuando de verdad la experiencia no puede funcionar en móvil **[S]**.


## 18. Cómo combinar bloques (recetas por tipo de proyecto)

Las recetas son **combinaciones observadas** en los sitios (no inventadas): cada una toma bloques del catálogo que ya conviven en un mismo análisis, y marca lo que conviene dejar fuera. Las skills pueden usarlas como punto de partida.

| Receta | Referencia principal | Bloques base | Dejar fuera |
|---|---|---|---|
| A. Landing de producto o campaña sobria | [GCaps §16](../analisis/02-producto-marca-campana/google-caps.md#16-patrones-reutilizables-para-skills) · [Kokuyo §16](../analisis/02-producto-marca-campana/kokuyo.md#16-patrones-reutilizables-para-skills) | `grid-editorial-columnas`, `tipografia-display-gigante` (variante sobria), `video-hero-autoplay`, `header-auto-ocultable`, `specs-dl-sin-tabla`, `producto-falso-con-gramatica-real`, `footer-acordeon-glue`, `toggle-movimiento-reducido` | WebGL, scroll suave, cursor custom |
| B. Sitio de estudio / agencia | [Locomotive §16](../analisis/01-estudios-agencias/locomotive.md#16-patrones-reutilizables-para-skills) · [Junni §16](../analisis/01-estudios-agencias/junni.md#16-patrones-reutilizables-para-skills) | `preloader-scramble-texto` o `preloader-logo-reveal`, `smooth-scroll-lenis`, `menu-overlay-fullscreen`, `transicion-pagina-overlay`, `lista-indice-proyectos`, `hover-imagen-flotante-lista`, `case-study-plantilla`, `transicion-elemento-compartido`, `tipografia-display-gigante`, `cambio-color-fondo-scroll`, `footer-tipografia-gigante`, `shader-grano` | Gate de audio, post-proceso pesado |
| C. Experiencia 3D inmersiva | [Utsubo §16](../analisis/01-estudios-agencias/utsubo.md#16-patrones-reutilizables-para-skills) · [Shader §16](../analisis/01-estudios-agencias/shader.md#16-patrones-reutilizables-para-skills) · [Homunculus §16](../analisis/01-estudios-agencias/homunculus.md#16-patrones-reutilizables-para-skills) | `puerta-entrada-audio`, `preloader-barra-progreso`, `scroll-virtual-webgl`, `escena-3d-scroll-driven`, `hero-3d-interactivo`, `postprocesado-crt` o `postprocesado-viñeta-cdl`, `sonido-ambiente`, `toggle-sonido`, `degradacion-por-gpu`, `a11y-overlay-espejo` | Scroll nativo de contenido largo, listas de texto |
| D. Portafolio personal con escena | [GGouessan §16](../analisis/04-portafolios-creativos/guillaumegouessan.md#16-patrones-reutilizables-para-skills) | `velo-disuelve-hacia-3d`, `hero-3d-interactivo`, `lightmap-horneado-blender`, `smooth-scroll-custom`, `scroll-nativo-en-movil`, `lista-indice-proyectos`, `hover-imagen-flotante-lista`, `puente-dom-3d-event-bus`, `easter-egg-secuencia-teclas` | Más de una escena, DPR sin tope |
| E. Laboratorio / galería de experimentos | [p5aholic §16](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md#16-patrones-reutilizables-para-skills) | `lista-indice-proyectos`, `cambio-de-mundo-3d`, `titulo-3d-extruido-svg`, `cursor-custom`, `boton-magnetico`, `ui-autoocultable-por-inactividad`, `smooth-scroll-custom`, `cover-wipe-bloque-blanco`, `transicion-pagina-overlay` | Layout móvil si no vas a diseñarlo (ver `bloqueo-movil-aviso`) |
| F. Portafolio a pantalla completa con video | [TaoTajima §16](../analisis/04-portafolios-creativos/taotajima.md#16-patrones-reutilizables-para-skills) | `scroll-virtual-webgl`, `transicion-pagina-webgl`, `galeria-webgl-infinita`, `texto-canvas-webgl-dispersion`, `video-hero-autoplay`, `hover-distorsion-webgl`, `preloader-logo-reveal` | Contenido textual largo |
| G. Mundo explorable / juego-experiencia | [SummerAft §16](../analisis/03-laboratorios-experiencias/summer-afternoon.md#16-patrones-reutilizables-para-skills) · [SBS §16](../analisis/03-laboratorios-experiencias/sbs-storyline.md#16-patrones-reutilizables-para-skills) | `drag-para-explorar`, `camara-perezosa-tercera-persona`, `shader-displacement-imagen`, `lut-3d-grading`, `sonido-ambiente`, `degradacion-por-gpu`, `secretos-por-proximidad`, `contador-numerico` | Scroll como eje, navegación clásica |
| H. Lanzamiento de producto cinematográfico | [Oryzo §16](../analisis/02-producto-marca-campana/oryzo.md#16-patrones-reutilizables-para-skills) | `preloader-logo-reveal` (match-cut), `seccion-pinned-scrub`, `escena-3d-scroll-driven`, `reveal-letras-stagger`, `hover-texto-rueda`, `sistema-unidad-pantalla-fluida`, `postprocesado-bloom-bokeh`, `producto-falso-con-gramatica-real` | Uso sin pipeline de assets propio |

**Reglas de compatibilidad observadas**

1. **Un solo dueño del scroll.** Lenis (o scroll virtual propio) no conviven con otro suavizador: Locomotive, Junni, Shader y Utsubo eligen Lenis; Homunculus, p5aholic, TaoTajima y Oryzo implementan el suyo. Parar el scroll (`lenis.stop()`) al abrir menús es parte del patrón (Junni).
2. **Un solo lenguaje de hover por nivel.** Subrayado (Homunculus, Junni) o rueda de letras (Unseen, Utsubo, Oryzo) o relleno; no los tres.
3. **Canvas persistente ⇒ transición en WebGL o cortina DOM, no recarga.** Homunculus, Shader, Unseen, Utsubo y TaoTajima mantienen el canvas vivo entre páginas.
4. **Audio ⇒ gate + toggle + persistencia.** Los cuatro sitios con audio abren con gesto y guardan el estado de silencio.
5. **Movimiento denso ⇒ salida de emergencia.** Kokuyo (switch visible de animaciones), GGouessan (intenta scroll nativo en móvil y con `prefers-reduced-motion`, aunque el análisis anota que falla en emulación) y Shader (DOM espejo) muestran el patrón.
6. **Presupuesto.** Los sitios de complejidad 5/5 combinan 3–4 familias de WebGL a la vez (Oryzo, Shader, Utsubo); los de 2–3/5 (GCaps, Kokuyo) ninguna. No sumes por sumar.

## 19. Utilidades transversales (snippets originales)

Fragmentos mínimos para las piezas que más se repiten. Son originales, escritos para este catálogo; los valores numéricos citados vienen de los análisis, el código no.

**1. Lerp independiente del framerate** (para cursor, cámara, scroll suave; vale para `cursor-custom`, `smooth-scroll-custom`, `hero-3d-interactivo`).

```js
// k = "cuánto avanza por frame a 60 fps" (0.1 ≈ lerp de Locomotive/GGouessan)
const damp = (current, target, k, dt) =>
  current + (target - current) * (1 - Math.pow(1 - k, dt * 60));
// uso: x = damp(x, mouseX, 0.1, dtEnSegundos)
```

**2. Amortiguador exponencial** (la forma `1−e^(−k·dt)` que usan Oryzo y p5aholic con k≈10–12).

```js
const approach = (current, target, k, dt) =>
  current + (target - current) * (1 - Math.exp(-k * dt));
```

**3. Progreso de carga honesto con mínimo visible** (`preloader-barra-progreso`; pesos 0.8/0.2 y mínimo de 1 s son los de Shader/Oryzo).

```js
function createLoader({ minMs = 1000, wContent = 0.8, wShaders = 0.2 }) {
  const t0 = performance.now();
  let content = 0, shaders = 0;
  return {
    setContent: v => (content = v),
    setShaders: v => (shaders = v),
    // progreso mostrado: honesto, pero nunca "termina" antes de minMs
    get value() {
      const real = wContent * content + wShaders * shaders;
      const time = Math.min((performance.now() - t0) / minMs, 1);
      return Math.min(real, time);
    },
  };
}
```

**4. Entrada con IntersectionObserver** (`fade-up-intersection`; 20 px y 30 % de margen son los de Junni).

```css
.reveal { opacity: 0; transform: translateY(20px); transition: opacity .6s, transform .6s cubic-bezier(.16,1,.3,1); }
.reveal.is-in { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .reveal { opacity: 1; transform: none; transition: none; } }
```

```js
const io = new IntersectionObserver((es) => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
}), { rootMargin: '0px 0px -30% 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
```

**5. Puerta de movimiento** (`toggle-movimiento-reducido`; el default sale de `prefers-reduced-motion`, como en Kokuyo).

```js
const KEY = 'motion-reduced';
const prefers = matchMedia('(prefers-reduced-motion: reduce)').matches;
let saved = null;
try { saved = localStorage.getItem(KEY); } catch {}
const reduced = saved === null ? prefers : saved === '1';
document.documentElement.toggleAttribute('data-reduced-motion', reduced);
```

**6. Línea punteada de 1 px** (`linea-punteada-dashline`; la proporción 2 px / 4 px es la de Oryzo).

```css
.dash { height: 1px; background: repeating-linear-gradient(90deg, currentColor 0 2px, transparent 0 4px); }
```

## 20. Índice alfabético de IDs

176 fichas. Enlace del ID = salto a su ficha.

| ID | Familia | Sitios | Dif. |
|---|---|---|---|
| [`a11y-overlay-espejo`](#a11y-overlay-espejo) | 13. WebGL, 3D y shaders | 1 | 3/5 |
| [`acordeon-waapi-altura`](#acordeon-waapi-altura) | 16. Componentes de UI | 1 | 2/5 |
| [`asistente-conversacional-3d`](#asistente-conversacional-3d) | 13. WebGL, 3D y shaders | 1 | 4/5 |
| [`autoscroll-magnet-cinematico`](#autoscroll-magnet-cinematico) | 4. Scroll | 1 | 3/5 |
| [`banner-cookies-custom`](#banner-cookies-custom) | 16. Componentes de UI | 4 | 1/5 |
| [`barra-oblicua-separador`](#barra-oblicua-separador) | 16. Componentes de UI | 1 | 1/5 |
| [`blob-negro-webgl-cta`](#blob-negro-webgl-cta) | 13. WebGL, 3D y shaders | 1 | 4/5 |
| [`bloqueo-movil-aviso`](#bloqueo-movil-aviso) | 17. Rendimiento, accesibilidad y robustez | 1 | 1/5 |
| [`blur-progresivo-header`](#blur-progresivo-header) | 9. Navegación y cromo | 1 | 2/5 |
| [`boton-circular-anillo-giratorio`](#boton-circular-anillo-giratorio) | 16. Componentes de UI | 1 | 2/5 |
| [`boton-magnetico`](#boton-magnetico) | 7. Cursor y gesto | 2 | 3/5 |
| [`boton-pill-material`](#boton-pill-material) | 16. Componentes de UI | 1 | 1/5 |
| [`boton-slash-estirable`](#boton-slash-estirable) | 16. Componentes de UI | 1 | 2/5 |
| [`breadcrumb-footer`](#breadcrumb-footer) | 9. Navegación y cromo | 1 | 1/5 |
| [`camara-perezosa-tercera-persona`](#camara-perezosa-tercera-persona) | 13. WebGL, 3D y shaders | 1 | 3/5 |
| [`cambio-color-fondo-scroll`](#cambio-color-fondo-scroll) | 12. Color y tema | 9 | 1/5 |
| [`cambio-de-mundo-3d`](#cambio-de-mundo-3d) | 13. WebGL, 3D y shaders | 2 | 4/5 |
| [`carrusel-3d`](#carrusel-3d) | 13. WebGL, 3D y shaders | 1 | 4/5 |
| [`case-study-plantilla`](#case-study-plantilla) | 10. Layout | 7 | 2/5 |
| [`collage-poligonal`](#collage-poligonal) | 15. Contenido y narrativa | 1 | 2/5 |
| [`color-tips-paleta`](#color-tips-paleta) | 12. Color y tema | 1 | 1/5 |
| [`contador-numerico`](#contador-numerico) | 15. Contenido y narrativa | 3 | 2/5 |
| [`cover-wipe-bloque-blanco`](#cover-wipe-bloque-blanco) | 5. Reveal | 1 | 1/5 |
| [`cupon-recortable`](#cupon-recortable) | 16. Componentes de UI | 1 | 1/5 |
| [`cursor-blend-difference`](#cursor-blend-difference) | 7. Cursor y gesto | 2 | 1/5 |
| [`cursor-con-etiqueta`](#cursor-con-etiqueta) | 7. Cursor y gesto | 8 | 2/5 |
| [`cursor-custom`](#cursor-custom) | 7. Cursor y gesto | 5 | 2/5 |
| [`deep-link-spa-camara`](#deep-link-spa-camara) | 9. Navegación y cromo | 2 | 2/5 |
| [`degradacion-por-gpu`](#degradacion-por-gpu) | 13. WebGL, 3D y shaders | 3 | 3/5 |
| [`descarga-a-medida-de-pantalla`](#descarga-a-medida-de-pantalla) | 16. Componentes de UI | 1 | 1/5 |
| [`dial-svg-rotatorio-vivo`](#dial-svg-rotatorio-vivo) | 16. Componentes de UI | 1 | 1/5 |
| [`divisor-arcoiris`](#divisor-arcoiris) | 16. Componentes de UI | 1 | 1/5 |
| [`dolly-entrada-camara`](#dolly-entrada-camara) | 3. Preloader e intro | 1 | 2/5 |
| [`drag-para-explorar`](#drag-para-explorar) | 7. Cursor y gesto | 5 | 3/5 |
| [`easter-egg-secuencia-teclas`](#easter-egg-secuencia-teclas) | 7. Cursor y gesto | 1 | 3/5 |
| [`efecto-dithering`](#efecto-dithering) | 13. WebGL, 3D y shaders | 2 | 2/5 |
| [`escaneo-3d-rigged-equipo`](#escaneo-3d-rigged-equipo) | 13. WebGL, 3D y shaders | 1 | 4/5 |
| [`escena-3d-scroll-driven`](#escena-3d-scroll-driven) | 4. Scroll | 10 | 4/5 |
| [`escena-papel-cutouts`](#escena-papel-cutouts) | 13. WebGL, 3D y shaders | 1 | 4/5 |
| [`estados-por-foto-swap`](#estados-por-foto-swap) | 16. Componentes de UI | 1 | 1/5 |
| [`fade-up-intersection`](#fade-up-intersection) | 5. Reveal | 3 | 1/5 |
| [`filtros-archivo`](#filtros-archivo) | 16. Componentes de UI | 1 | 3/5 |
| [`flecha-cta-reentrante`](#flecha-cta-reentrante) | 6. Hover | 1 | 2/5 |
| [`fluido-interactivo-puntero`](#fluido-interactivo-puntero) | 13. WebGL, 3D y shaders | 1 | 5/5 |
| [`footer-acordeon-glue`](#footer-acordeon-glue) | 10. Layout | 1 | 2/5 |
| [`footer-generativo-rayas`](#footer-generativo-rayas) | 10. Layout | 1 | 2/5 |
| [`footer-tipografia-gigante`](#footer-tipografia-gigante) | 10. Layout | 5 | 2/5 |
| [`foto-negativo-revela`](#foto-negativo-revela) | 5. Reveal | 1 | 3/5 |
| [`galeria-pasos-casi-snap`](#galeria-pasos-casi-snap) | 4. Scroll | 1 | 2/5 |
| [`galeria-webgl-infinita`](#galeria-webgl-infinita) | 13. WebGL, 3D y shaders | 3 | 4/5 |
| [`gaussian-splats-escena`](#gaussian-splats-escena) | 13. WebGL, 3D y shaders | 1 | 5/5 |
| [`glow-borde-apple-intelligence`](#glow-borde-apple-intelligence) | 13. WebGL, 3D y shaders | 1 | 3/5 |
| [`gradiente-aleatorio-por-carga`](#gradiente-aleatorio-por-carga) | 12. Color y tema | 1 | 1/5 |
| [`grid-editorial-columnas`](#grid-editorial-columnas) | 10. Layout | 7 | 2/5 |
| [`header-auto-ocultable`](#header-auto-ocultable) | 9. Navegación y cromo | 4 | 1/5 |
| [`header-estado-claro-oscuro`](#header-estado-claro-oscuro) | 9. Navegación y cromo | 1 | 1/5 |
| [`header-logo-acoplable`](#header-logo-acoplable) | 9. Navegación y cromo | 1 | 3/5 |
| [`hero-3d-interactivo`](#hero-3d-interactivo) | 13. WebGL, 3D y shaders | 9 | 4/5 |
| [`hero-secciones-sticky-apiladas`](#hero-secciones-sticky-apiladas) | 4. Scroll | 1 | 2/5 |
| [`hero-tipografia-que-se-escribe-con-caret`](#hero-tipografia-que-se-escribe-con-caret) | 11. Tipografía | 1 | 1/5 |
| [`hitbox-raycast-dom-3d`](#hitbox-raycast-dom-3d) | 13. WebGL, 3D y shaders | 1 | 3/5 |
| [`hover-boton-relleno`](#hover-boton-relleno) | 6. Hover | 6 | 1/5 |
| [`hover-distorsion-webgl`](#hover-distorsion-webgl) | 6. Hover | 2 | 4/5 |
| [`hover-imagen-flotante-lista`](#hover-imagen-flotante-lista) | 6. Hover | 3 | 2/5 |
| [`hover-opacidad-instantanea`](#hover-opacidad-instantanea) | 6. Hover | 1 | 1/5 |
| [`hover-parpadeo-senal`](#hover-parpadeo-senal) | 6. Hover | 1 | 1/5 |
| [`hover-subrayado-animado`](#hover-subrayado-animado) | 6. Hover | 6 | 1/5 |
| [`hover-texto-rueda`](#hover-texto-rueda) | 6. Hover | 5 | 2/5 |
| [`hud-esquinas`](#hud-esquinas) | 9. Navegación y cromo | 1 | 1/5 |
| [`ilustracion-popup-video`](#ilustracion-popup-video) | 15. Contenido y narrativa | 1 | 2/5 |
| [`imagen-pixelada-placeholder`](#imagen-pixelada-placeholder) | 5. Reveal | 1 | 2/5 |
| [`interaccion-hold-para-revelar`](#interaccion-hold-para-revelar) | 7. Cursor y gesto | 1 | 3/5 |
| [`intro-boot-retro`](#intro-boot-retro) | 3. Preloader e intro | 2 | 2/5 |
| [`intro-gate-primer-scroll`](#intro-gate-primer-scroll) | 3. Preloader e intro | 1 | 2/5 |
| [`intro-ojos-revelado`](#intro-ojos-revelado) | 3. Preloader e intro | 1 | 3/5 |
| [`keycolor-por-pagina`](#keycolor-por-pagina) | 12. Color y tema | 1 | 2/5 |
| [`layout-espiral-semilla`](#layout-espiral-semilla) | 10. Layout | 1 | 3/5 |
| [`lerp-compensado-framerate`](#lerp-compensado-framerate) | 17. Rendimiento, accesibilidad y robustez | 1 | 2/5 |
| [`lightmap-horneado-blender`](#lightmap-horneado-blender) | 13. WebGL, 3D y shaders | 1 | 3/5 |
| [`linea-punteada-dashline`](#linea-punteada-dashline) | 16. Componentes de UI | 1 | 1/5 |
| [`lista-indice-proyectos`](#lista-indice-proyectos) | 10. Layout | 9 | 1/5 |
| [`lista-versiones-archivo`](#lista-versiones-archivo) | 16. Componentes de UI | 1 | 1/5 |
| [`loop-ocioso-ui`](#loop-ocioso-ui) | 6. Hover | 1 | 1/5 |
| [`lottie-scrub-scroll`](#lottie-scrub-scroll) | 15. Contenido y narrativa | 2 | 2/5 |
| [`lut-3d-grading`](#lut-3d-grading) | 13. WebGL, 3D y shaders | 1 | 3/5 |
| [`marquee-infinito`](#marquee-infinito) | 4. Scroll | 2 | 2/5 |
| [`matcap-rampa-1d`](#matcap-rampa-1d) | 13. WebGL, 3D y shaders | 1 | 2/5 |
| [`menu-overlay-fullscreen`](#menu-overlay-fullscreen) | 9. Navegación y cromo | 9 | 2/5 |
| [`minijuego-canvas-textura`](#minijuego-canvas-textura) | 13. WebGL, 3D y shaders | 1 | 3/5 |
| [`nav-vineta-tachado`](#nav-vineta-tachado) | 9. Navegación y cromo | 1 | 1/5 |
| [`navegacion-por-emocion`](#navegacion-por-emocion) | 9. Navegación y cromo | 1 | 2/5 |
| [`niebla-hsv-atmosferica`](#niebla-hsv-atmosferica) | 13. WebGL, 3D y shaders | 1 | 2/5 |
| [`paginacion-capitulos-puntos`](#paginacion-capitulos-puntos) | 9. Navegación y cromo | 1 | 2/5 |
| [`panel-chat-contacto`](#panel-chat-contacto) | 16. Componentes de UI | 1 | 3/5 |
| [`pantalla-led-video-3d`](#pantalla-led-video-3d) | 13. WebGL, 3D y shaders | 1 | 4/5 |
| [`parallax-capas`](#parallax-capas) | 4. Scroll | 5 | 2/5 |
| [`particulas`](#particulas) | 13. WebGL, 3D y shaders | 6 | 3/5 |
| [`pictogramas-en-texto`](#pictogramas-en-texto) | 11. Tipografía | 1 | 3/5 |
| [`postprocesado-bloom-bokeh`](#postprocesado-bloom-bokeh) | 13. WebGL, 3D y shaders | 1 | 5/5 |
| [`postprocesado-crt`](#postprocesado-crt) | 13. WebGL, 3D y shaders | 4 | 3/5 |
| [`postprocesado-lente`](#postprocesado-lente) | 13. WebGL, 3D y shaders | 1 | 3/5 |
| [`postprocesado-viñeta-cdl`](#postprocesado-viñeta-cdl) | 13. WebGL, 3D y shaders | 1 | 3/5 |
| [`preloader-barra-progreso`](#preloader-barra-progreso) | 3. Preloader e intro | 7 | 2/5 |
| [`preloader-contador`](#preloader-contador) | 3. Preloader e intro | 1 | 1/5 |
| [`preloader-logo-reveal`](#preloader-logo-reveal) | 3. Preloader e intro | 7 | 3/5 |
| [`preloader-scramble-texto`](#preloader-scramble-texto) | 3. Preloader e intro | 1 | 3/5 |
| [`producto-falso-con-gramatica-real`](#producto-falso-con-gramatica-real) | 15. Contenido y narrativa | 3 | 3/5 |
| [`puente-dom-3d-event-bus`](#puente-dom-3d-event-bus) | 13. WebGL, 3D y shaders | 1 | 2/5 |
| [`puerta-entrada-audio`](#puerta-entrada-audio) | 3. Preloader e intro | 3 | 2/5 |
| [`rail-vertical-rotado`](#rail-vertical-rotado) | 9. Navegación y cromo | 5 | 1/5 |
| [`rampas-toon-lut`](#rampas-toon-lut) | 13. WebGL, 3D y shaders | 1 | 4/5 |
| [`reveal-entrada-x400-stagger`](#reveal-entrada-x400-stagger) | 5. Reveal | 1 | 1/5 |
| [`reveal-imagen-clip-path`](#reveal-imagen-clip-path) | 5. Reveal | 3 | 2/5 |
| [`reveal-imagen-escala`](#reveal-imagen-escala) | 5. Reveal | 3 | 2/5 |
| [`reveal-letras-stagger`](#reveal-letras-stagger) | 5. Reveal | 5 | 2/5 |
| [`reveal-lineas-splittext`](#reveal-lineas-splittext) | 5. Reveal | 2 | 2/5 |
| [`reveal-stop-motion-autostepin`](#reveal-stop-motion-autostepin) | 5. Reveal | 1 | 2/5 |
| [`reveal-ventana-mask-blend`](#reveal-ventana-mask-blend) | 5. Reveal | 1 | 2/5 |
| [`rive-ilustracion-loop`](#rive-ilustracion-loop) | 15. Contenido y narrativa | 1 | 2/5 |
| [`scroll-horizontal-pinned`](#scroll-horizontal-pinned) | 4. Scroll | 2 | 3/5 |
| [`scroll-indicator-pulgar`](#scroll-indicator-pulgar) | 9. Navegación y cromo | 1 | 2/5 |
| [`scroll-nativo-en-movil`](#scroll-nativo-en-movil) | 4. Scroll | 1 | 1/5 |
| [`scroll-snap-condicional`](#scroll-snap-condicional) | 4. Scroll | 2 | 2/5 |
| [`scroll-virtual-webgl`](#scroll-virtual-webgl) | 4. Scroll | 7 | 4/5 |
| [`scrollytelling-editorial`](#scrollytelling-editorial) | 15. Contenido y narrativa | 3 | 3/5 |
| [`seccion-pinned-scrub`](#seccion-pinned-scrub) | 4. Scroll | 2 | 3/5 |
| [`secretos-por-proximidad`](#secretos-por-proximidad) | 7. Cursor y gesto | 1 | 2/5 |
| [`secuencia-frames-prehorneada`](#secuencia-frames-prehorneada) | 13. WebGL, 3D y shaders | 1 | 3/5 |
| [`serif-narrativa-japonesa`](#serif-narrativa-japonesa) | 11. Tipografía | 1 | 2/5 |
| [`shader-displacement-imagen`](#shader-displacement-imagen) | 13. WebGL, 3D y shaders | 6 | 4/5 |
| [`shader-glitch-entrelazado`](#shader-glitch-entrelazado) | 13. WebGL, 3D y shaders | 1 | 3/5 |
| [`shader-gradiente-noise`](#shader-gradiente-noise) | 13. WebGL, 3D y shaders | 3 | 3/5 |
| [`shader-grano`](#shader-grano) | 13. WebGL, 3D y shaders | 5 | 1/5 |
| [`shader-rgb-shift`](#shader-rgb-shift) | 13. WebGL, 3D y shaders | 5 | 2/5 |
| [`simulacion-tela-gpu`](#simulacion-tela-gpu) | 13. WebGL, 3D y shaders | 1 | 5/5 |
| [`sistema-unidad-pantalla-fluida`](#sistema-unidad-pantalla-fluida) | 10. Layout | 2 | 2/5 |
| [`smooth-scroll-custom`](#smooth-scroll-custom) | 4. Scroll | 6 | 3/5 |
| [`smooth-scroll-lenis`](#smooth-scroll-lenis) | 4. Scroll | 4 | 2/5 |
| [`sonido-ambiente`](#sonido-ambiente) | 14. Sonido | 4 | 3/5 |
| [`specs-dl-sin-tabla`](#specs-dl-sin-tabla) | 16. Componentes de UI | 1 | 1/5 |
| [`tabla-reviews-foco-centro`](#tabla-reviews-foco-centro) | 15. Contenido y narrativa | 1 | 2/5 |
| [`tablero-split-flap-losetas`](#tablero-split-flap-losetas) | 5. Reveal | 1 | 3/5 |
| [`tarjeta-chaflan-54`](#tarjeta-chaflan-54) | 10. Layout | 1 | 2/5 |
| [`tecla-de-papel-ui`](#tecla-de-papel-ui) | 16. Componentes de UI | 1 | 2/5 |
| [`texto-canvas-webgl-dispersion`](#texto-canvas-webgl-dispersion) | 11. Tipografía | 1 | 4/5 |
| [`texto-furigana-ruby-juego`](#texto-furigana-ruby-juego) | 11. Tipografía | 1 | 1/5 |
| [`texto-japones-cortes-por-frase`](#texto-japones-cortes-por-frase) | 11. Tipografía | 1 | 2/5 |
| [`texto-lectura-por-caracter`](#texto-lectura-por-caracter) | 5. Reveal | 1 | 2/5 |
| [`texto-msdf-3d`](#texto-msdf-3d) | 11. Tipografía | 1 | 4/5 |
| [`texto-webgl-ticker`](#texto-webgl-ticker) | 11. Tipografía | 1 | 4/5 |
| [`tipografia-display-gigante`](#tipografia-display-gigante) | 11. Tipografía | 10 | 2/5 |
| [`tipografia-ficha-sobria`](#tipografia-ficha-sobria) | 11. Tipografía | 1 | 1/5 |
| [`tipografia-suiza-helvetica`](#tipografia-suiza-helvetica) | 11. Tipografía | 1 | 1/5 |
| [`tipografia-unica-un-peso`](#tipografia-unica-un-peso) | 11. Tipografía | 1 | 1/5 |
| [`titulo-3d-extruido-svg`](#titulo-3d-extruido-svg) | 11. Tipografía | 1 | 3/5 |
| [`titulo-contorno-fantasma-hover`](#titulo-contorno-fantasma-hover) | 6. Hover | 1 | 1/5 |
| [`titulo-eco-colapsa`](#titulo-eco-colapsa) | 11. Tipografía | 1 | 3/5 |
| [`toggle-movimiento-reducido`](#toggle-movimiento-reducido) | 17. Rendimiento, accesibilidad y robustez | 1 | 2/5 |
| [`toggle-sonido`](#toggle-sonido) | 14. Sonido | 5 | 1/5 |
| [`tokens-codigo-ui-primitivo`](#tokens-codigo-ui-primitivo) | 16. Componentes de UI | 1 | 2/5 |
| [`tracking-monumental-termination`](#tracking-monumental-termination) | 11. Tipografía | 1 | 1/5 |
| [`transicion-elemento-compartido`](#transicion-elemento-compartido) | 8. Transición de página | 3 | 4/5 |
| [`transicion-pagina-overlay`](#transicion-pagina-overlay) | 8. Transición de página | 7 | 3/5 |
| [`transicion-pagina-webgl`](#transicion-pagina-webgl) | 8. Transición de página | 4 | 5/5 |
| [`trim-leading-cap-lh`](#trim-leading-cap-lh) | 10. Layout | 1 | 2/5 |
| [`ui-autoocultable-por-inactividad`](#ui-autoocultable-por-inactividad) | 9. Navegación y cromo | 1 | 1/5 |
| [`ui-keyframes-ishover`](#ui-keyframes-ishover) | 6. Hover | 1 | 1/5 |
| [`velo-disuelve-hacia-3d`](#velo-disuelve-hacia-3d) | 3. Preloader e intro | 1 | 2/5 |
| [`video-embed-sin-facade`](#video-embed-sin-facade) | 16. Componentes de UI | 1 | 1/5 |
| [`video-hero-autoplay`](#video-hero-autoplay) | 13. WebGL, 3D y shaders | 5 | 2/5 |
| [`video-overlay-modal`](#video-overlay-modal) | 16. Componentes de UI | 1 | 2/5 |
| [`video-textura-captions`](#video-textura-captions) | 13. WebGL, 3D y shaders | 1 | 2/5 |
| [`vidrio-esmerilado-webgl`](#vidrio-esmerilado-webgl) | 13. WebGL, 3D y shaders | 1 | 5/5 |
| [`vista-termica-barrido`](#vista-termica-barrido) | 13. WebGL, 3D y shaders | 1 | 3/5 |
| [`voz-audio-reactiva`](#voz-audio-reactiva) | 14. Sonido | 2 | 3/5 |
| [`zoom-lista-esquinas-desfasadas`](#zoom-lista-esquinas-desfasadas) | 8. Transición de página | 1 | 4/5 |

## 21. Huecos, advertencias y límites de esta síntesis

**Lo que el catálogo no cubre**

- Los 14 análisis registran patrones de **presentación y movimiento**. No hay fichas de formularios complejos, e-commerce/checkout, búsqueda, autenticación, tablas de datos, dashboards ni gráficas. Una skill de diseño tendría que cubrirlos con otra fuente.
- La muestra es de 14 sitios; los sitios con 4–5/5 de complejidad (la mayoría) comparten un público de escritorio con GPU decente. Los patrones de móvil están sub-representados (ver las §10 de cada análisis).
- Las duraciones y easings salen de lo **medido o leído en código** de cada sitio; no se validaron contra la experiencia percibida en dispositivo real. Donde el análisis marcó un dato como inferido `[P]` (por ejemplo `shader-rgb-shift` en p5aholic o el `.99999` del *roll* en GGouessan, que el análisis presenta como hipótesis), aquí también es inferido.

**Dudas y anomalías que los análisis dejaron abiertas (no tomar como regla)**

- GGouessan: en emulación móvil el smooth scroll siguió activo y el footer quedó sobre el hero; el análisis no pudo explicar la causa. Úsalo como motivo para `scroll-nativo-en-movil`, no como ejemplo de comportamiento.
- Locomotive: la regla de header auto-ocultable existe en CSS pero no se activa (regla muerta); aparece en el catálogo como variante, no como patrón confirmado.
- p5aholic: el preloader no mide carga real (temporizador mínimo de 1 s); el patrón catalogado es la barra indeterminada, no una carga honesta.
- Oryzo: el nav "Product" apunta a la sección de testimonios; es un detalle del sitio, no un patrón.
- Homunculus: el patrón `footer-tipografia-gigante` y `grid-editorial-columnas` se registraron aunque en rigor "no aplican"; se conservan como variantes con esa salvedad.

**Notas de método**

- El enlace de cada sitio apunta a la sección del análisis que trata la familia del patrón; el texto literal del patrón en cada sitio está en su §16 (enlaces en la sección 2).
- Las columnas *No usarlo si* con marca **[S]** son criterio de síntesis (basado en los riesgos de rendimiento y accesibilidad que traen los análisis), no una observación de los sitios. Revísalas antes de convertirlas en reglas.
- Los IDs en minúsculas con guiones son los de los análisis; los que se consolidaron o renombraron están en la tabla de la sección 1. Si una skill busca por ID original de un análisis (por ejemplo `intro-boot-retro` con la acepción de gate de audio), debe consultar esa tabla.

