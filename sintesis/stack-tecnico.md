# Síntesis transversal: STACK técnico de 14 sitios de referencia

> Comparativa de frameworks, render, librerías de scroll/animación/transición/WebGL, CMS, hosting, peso y requests, errores comunes, accesibilidad, SEO y `prefers-reduced-motion`, más tres stacks de referencia (ligero, medio, pesado) para las skills de diseño.
> Fuentes: secciones 12, 13 y 14 de cada análisis. Todo dato lleva su sitio de origen. Lo que no está en los análisis se marca como **no medido** o como **recomendación propia** (no como dato observado).
> Las métricas de peso vienen de capturas headless con distintas condiciones (algunas sin throttling, con trackers, en GPU Intel HD 620), así que sirven para **comparar órdenes de magnitud**, no como mediciones de usuario real.

## Índice de sitios

[Locomotive][locomotive] · [Utsubo][utsubo] · [Homunculus][homunculus] · [Shader][shader] · [Unseen][unseen] · [Junni][junni] · [Oryzo][oryzo] · [Google Caps][google-caps] · [Kokuyo][kokuyo] · [Summer Afternoon][summer-afternoon] · [p5aholic experiments][p5aholic-experiments] · [SBS Storyline][sbs-storyline] · [Guillaume Gouessan][guillaumegouessan] · [Tao Tajima][taotajima]

---

## 1. Hallazgos en una pantalla

1. **No hay "un stack Awwwards".** Hay desde 10.5 KB de JS vanilla ([Google Caps][google-caps]) hasta Next 16 + R3F + WebGPU ([Shader][shader]). La complejidad la dicta el concepto, no el prestigio.
2. **GSAP es el denominador común, pero casi nunca se usa completo.** Aparece en 10 de 14 sitios. Muchos solo usan el core, el ticker o un plugin suelto (SplitText en [Oryzo][oryzo], ScrollToPlugin en [Utsubo][utsubo]). **ScrollTrigger solo se usa de verdad en [Junni][junni] y [Unseen][unseen]**; en los demás las herramientas de detección lo marcaron como falso positivo.
3. **El scroll "suave" casi siempre es Lenis o un scroll virtual propio.** Lenis lo usan [Locomotive][locomotive] (1.1.9), [Utsubo][utsubo], [Shader][shader] (1.3.3) y [Junni][junni] (1.1.8). Scroll propio: [Homunculus][homunculus], [Oryzo][oryzo], [p5aholic][p5aholic-experiments], [Guillaume Gouessan][guillaumegouessan] y [Tao Tajima][taotajima]. [Unseen][unseen] usa ASScroll.
4. **Los routers con transición son pocos y variados:** Barba ([Locomotive][locomotive]), Taxi ([Utsubo][utsubo]), Highway ([Unseen][unseen]), Swup ([Junni][junni]), transiciones de Nuxt ([p5aholic][p5aholic-experiments]) y React Router ([SBS][sbs-storyline]). Los demás son MPA sin transición o un solo "slide" controlado por estado.
5. **El peso es muy dispar y casi siempre lo causa el medio, no el JS.** Video en [Locomotive][locomotive] (≈15.2 MB de 19.9 MB), [Junni][junni] (≈12.1 MB de 14.3 MB), [Kokuyo][kokuyo] (≈23.9 MB de video únicos).
6. **`prefers-reduced-motion` casi no se respeta: 12 de 14 sitios fallan.** Excepciones: [Kokuyo][kokuyo] (ejemplar, con toggle propio) y [Google Caps][google-caps] (movimiento mínimo; ver nota en §6). [Shader][shader] solo lo respeta en componentes DOM de Motion.
7. **Accesibilidad y SEO se sacrifican cuando el contenido vive en el canvas.** La excepción de oro es la capa DOM espejo de [Shader][shader].

---

## 2. Tabla maestra del stack por sitio

Complejidad = valor del campo `complejidad` del resumen estructurado (1 a 5).

| Sitio | Cx | Framework / render | Router / transición | Scroll | Animación | WebGL / 3D | CMS | Hosting / CDN |
|---|---|---|---|---|---|---|---|---|
| [Locomotive][locomotive] | 4 | HTML server-side (Twig) + PJAX, micro-framework de módulos (modularJS); Vue 3 solo en Contact/Careers | @barba/core 2.9.7 | Locomotive Scroll v5 + Lenis 1.1.9 (lerp .1) | GSAP 3.14.2 + SplitText + ScrambleText | three.js r165 (GLB Draco, 8 RawShaderMaterial) | Charcoal (propio, PHP) [probable] | Cloudflare |
| [Utsubo][utsubo] | 5 | Astro (SSG/MPA) | Taxi.js | Lenis (`wheelMultiplier .5`, scroll virtual con `#app`) | GSAP 3.12.5 + ScrollToPlugin | three.js r186 (TSL, WebGPURenderer con fallback WebGL) en Web Worker + OffscreenCanvas + Comlink | no evidenciado | Propio + S3/CloudFront para assets 3D |
| [Homunculus][homunculus] | 5 | JS vanilla ES module, bundle único (webpack/terser probable) | Sin router: escenas por estado | Scroll virtual propio | GSAP 3.15.0 (core + CSSPlugin) | three.js r168 (WebGL2, ≥7 render targets + postproceso, 39 shaders) | ninguno (`works.json`) | No determinado |
| [Shader][shader] | 5 | Next.js 16.2.1 (App Router, Turbopack) + React 19.2.3 | Estado Zustand (`activePage`, `subPage`) | Lenis 1.3.3 + Lenis Snap | Motion 12.x (springs imperativos) | R3F + three r186 WebGPU/TSL + @pmndrs/uikit (MSDF) | Prismic | Vercel [probable] |
| [Unseen][unseen] | 5 | WordPress + tema propio, SSR + shell SPA | Highway 2.2.0 (7 transiciones contextuales) | ASScroll | GSAP 3.6.0 + ScrollTrigger 3.6.0 + CustomEase + SplitText 3.0.5 | three.js r143 + EffectComposer + troika-three-text + CSS3DRenderer | WordPress (+ Yoast) | No identificado (471 de ≈560 requests al propio dominio) |
| [Junni][junni] | 4 | Astro (SSG + islas) + Vite; React 18 solo en la isla de contacto | Swup 4.7.0 | Lenis 1.1.8 (`duration:7`) | GSAP 3.12.5 + ScrollTrigger + lottie-web 5.12.2 | three.js r162 (4 pares de shaders) | microCMS (casos) | AWS S3 + CloudFront |
| [Oryzo][oryzo] | 5 | Astro estático, 1 página, sin islas | Sin router (una página) | Scroll propio (`wheelEaseCoeff=12`) | SplitText 3.14.2 standalone + Rive 2.37.0 + Canvas 2D | three.js r178 "modified by Lusion", 99 shaders, Gaussian splats | ninguno | Cloudflare [Pages probable] |
| [Google Caps][google-caps] | 2 | HTML estático generado (`stalefish@0.1.0`), JS vanilla compilado con Closure | Ninguno | Nativo | CSS + `setTimeout`/`requestAnimationFrame` | Ninguno | ninguno | `archive.google` (infra de Google) |
| [Kokuyo][kokuyo] | 3 | Drupal 11 (SSR), JS propio en ES modules sin bundler (patrón `data-action`) | Ninguno (MPA) | Nativo (`scroll-snap`) | CSS + WAAPI + lottie-web 5.13.0 solo en una subpágina | Ninguno (video MP4 como hero) | Drupal 11 | Akamai [probable] |
| [Summer Afternoon][summer-afternoon] | 5 | Vite, CSR puro, Svelte 3 | Sin router | Sin scroll (exploración con teclado/touch) | GSAP 3.11.3 + CustomEase (4 eases) | three.js r148 + framework propio + postprocessing (SMAA) + three-mesh-bvh | ninguno | Cloudflare [Pages probable] |
| [p5aholic][p5aholic-experiments] | 4 | Nuxt 2 (Vue 2) con `nuxt generate` (SSG) | Transiciones de Nuxt (`css:false` + hooks JS) | Scroll virtual propio | GSAP 3.9.1 + CustomEase | three.js r136 (WebGL2) | ninguno (JSON embebido) | Firebase Hosting + Fastly [probable] |
| [SBS Storyline][sbs-storyline] | 5 | Create React App (webpack 4), React 16.13.1, SPA pura | React Router | Sin scroll (drag/gesto) | react-spring + react-use-gesture | R3F 4.2.17 + three r116 + postprocessing + troika | ninguno (`content.json`) | `sbs.com.au` |
| [Guillaume Gouessan][guillaumegouessan] | 4 | HTML estático + JS vanilla ES5 (Babel + webpack 4) | Sin router (secciones, `pushState` manual) | "FakeScroll" propio (lerp .1) | GSAP 3.2.6 + ScrollToPlugin + MotionPathPlugin (cdnjs) | three.js r118 (lightmaps HDR horneados en Blender) | ninguno | S3 + CloudFront |
| [Tao Tajima][taotajima] | 4 | TypeScript + webpack 3, sin framework, shell HTML casi vacío | History API propia | SmoothScroll propio (solo PC no Mac) | GSAP 1.19.1 (TweenMax) + TimelinePlus propio | three.js r86dev (6 RawShaderMaterial) | ninguno (`config.json`) | Apache clásico + Vimeo |

### Lectura rápida de la tabla

- **Versiones muy dispares.** three va de r86 ([Tao Tajima][taotajima]) a r186 ([Utsubo][utsubo], [Shader][shader]); GSAP, de 1.19.1 a 3.15.0. Los sitios con mejor sensación de scroll no son los más nuevos: [Junni][junni] fija `lenis@1.1.8` y su análisis recomienda fijar versiones porque la sensación depende del `duration`.
- **SSG/HTML estático domina entre los "ligeros" y los de contenido:** [Utsubo][utsubo], [Junni][junni], [Oryzo][oryzo] (Astro), [p5aholic][p5aholic-experiments] (Nuxt generate), [Google Caps][google-caps], [Guillaume Gouessan][guillaumegouessan].
- **CSR puro** (cuerpo vacío en el HTML del servidor): [Summer Afternoon][summer-afternoon], [SBS][sbs-storyline]. Para un experimento está bien; para un sitio de estudio es un lastre de SEO.
- **Solo [Shader][shader] usa un framework de React con SSR** y lo combina con R3F. [Unseen][unseen] y [Kokuyo][kokuyo] resuelven contenido con CMS tradicional (WordPress, Drupal).

---

## 3. Librerías por capa

### 3.1 Scroll

| Estrategia | Sitios | Notas |
|---|---|---|
| Lenis | [Locomotive][locomotive] 1.1.9 (con ticker GSAP) · [Utsubo][utsubo] · [Shader][shader] 1.3.3 (+ Lenis Snap) · [Junni][junni] 1.1.8 | Opciones medidas: `lerp:.1` en Locomotive y Utsubo; `duration:7` con curva exponencial en Junni; `wheelMultiplier:.5` y `syncTouchLerp:.02` en Utsubo |
| Scroll virtual propio | [Homunculus][homunculus] · [Oryzo][oryzo] · [p5aholic][p5aholic-experiments] · [Guillaume Gouessan][guillaumegouessan] ("FakeScroll", lerp 0.1) · [Tao Tajima][taotajima] (solo PC no Mac) | Reimplementan `wheel` + `translate3d`; ninguno respeta bien teclado/táctil |
| ASScroll | [Unseen][unseen] (con `ScrollTrigger.scrollerProxy`) | Mismo patrón con otra librería |
| Nativo | [Google Caps][google-caps] · [Kokuyo][kokuyo] (con `scroll-snap`) | Sin librería; Kokuyo prueba que un sitio de marca grande puede prescindir de smooth scroll |
| Sin scroll | [Summer Afternoon][summer-afternoon] · [SBS][sbs-storyline] | Navegación por mundo 3D o por gesto |

### 3.2 Animación

| Librería | Sitios |
|---|---|
| GSAP core | [Locomotive][locomotive] 3.14.2 · [Utsubo][utsubo] 3.12.5 · [Homunculus][homunculus] 3.15.0 · [Unseen][unseen] 3.6.0 · [Junni][junni] 3.12.5 · [Summer Afternoon][summer-afternoon] 3.11.3 · [p5aholic][p5aholic-experiments] 3.9.1 · [Guillaume Gouessan][guillaumegouessan] 3.2.6 · [Tao Tajima][taotajima] 1.19.1 |
| Solo un plugin de GSAP | [Oryzo][oryzo] (SplitText 3.14.2 sin `gsap.to`) |
| Motion (springs imperativos) | [Shader][shader] 12.x |
| react-spring | [SBS][sbs-storyline] |
| Sin librería (CSS/WAAPI/rAF) | [Google Caps][google-caps] · [Kokuyo][kokuyo] |
| Lottie | [Junni][junni] 5.12.2 (import dinámico) · [Kokuyo][kokuyo] 5.13.0 (solo una subpágina) |
| Rive | [Oryzo][oryzo] 2.37.0 |

**Plugins GSAP realmente usados:** SplitText ([Locomotive][locomotive], [Unseen][unseen] copia 3.0.5, [Oryzo][oryzo]), ScrambleText ([Locomotive][locomotive]), ScrollTo ([Utsubo][utsubo], [Guillaume Gouessan][guillaumegouessan]), MotionPath ([Guillaume Gouessan][guillaumegouessan]), CustomEase ([Unseen][unseen], [Summer Afternoon][summer-afternoon], [p5aholic][p5aholic-experiments]), ScrollTrigger ([Junni][junni], [Unseen][unseen]).

### 3.3 Transición de página

| Solución | Sitio | Detalle citado |
|---|---|---|
| Barba | [Locomotive][locomotive] | 2.9.7, 3 transiciones, `schema:{prefix:"data-load"}` |
| Taxi | [Utsubo][utsubo] | renderers `top/about/contact`; canvas fuera de `[data-taxi]` |
| Highway | [Unseen][unseen] | 2.2.0, rutas contextuales (`homeToProject`, `toWorld`, etc.) |
| Swup | [Junni][junni] | 4.7.0 + plugins Head, Scripts, RouteName; canvas y overlays **fuera** del contenedor swup |
| Transiciones de Nuxt | [p5aholic][p5aholic-experiments] | `mode:"out-in"`, `css:false`, hooks con `sleep()` |
| History API propia | [Tao Tajima][taotajima] · [Guillaume Gouessan][guillaumegouessan] | `pushState` manual; en Guillaume falta `popstate` |
| React Router | [SBS][sbs-storyline] | basename `/storyline` |
| Ninguna | [Kokuyo][kokuyo] (frame blanco ≈120 ms) · [Google Caps][google-caps] · [Oryzo][oryzo] · [Homunculus][homunculus] · [Summer Afternoon][summer-afternoon] | |

**Patrón repetido:** el canvas WebGL **persistente vive fuera del contenedor que el router reemplaza** ([Utsubo][utsubo], [Junni][junni], [Unseen][unseen]). [Locomotive][locomotive], en cambio, destruye el WebGL en cada salida para ahorrar memoria.

### 3.4 WebGL / 3D

| Motor | Sitios |
|---|---|
| three.js plano (sin R3F/OGL) | [Locomotive][locomotive] r165 · [Utsubo][utsubo] r186 · [Homunculus][homunculus] r168 · [Unseen][unseen] r143 · [Junni][junni] r162 · [Oryzo][oryzo] r178 (modificado) · [Summer Afternoon][summer-afternoon] r148 · [p5aholic][p5aholic-experiments] r136 · [Guillaume Gouessan][guillaumegouessan] r118 · [Tao Tajima][taotajima] r86dev |
| React Three Fiber | [Shader][shader] (con r186) · [SBS][sbs-storyline] (R3F 4.2.17 con r116) |
| WebGPU / TSL | [Utsubo][utsubo] y [Shader][shader] (ambos con fallback a WebGL) |
| Sin WebGL | [Google Caps][google-caps] · [Kokuyo][kokuyo] |

**Texto en 3D:** troika-three-text ([Unseen][unseen], [SBS][sbs-storyline]), MSDF ([Utsubo][utsubo], [Oryzo][oryzo], [Shader][shader]).
**Post-proceso:** composer de `three/examples` ([Unseen][unseen]), `postprocessing` de pmndrs ([Summer Afternoon][summer-afternoon] solo para SMAA, [SBS][sbs-storyline]), pipeline propio ([Oryzo][oryzo], [Homunculus][homunculus]), `RenderPipeline` nativo ([Utsubo][utsubo]).
**Texturas y modelos:** KTX2/Basis + Draco en [Utsubo][utsubo], [Unseen][unseen], [Summer Afternoon][summer-afternoon]; Draco en [Locomotive][locomotive]; GLB sin comprimir en [Homunculus][homunculus] (Draco/KTX2 son falsos positivos); lightmaps HDR en [Guillaume Gouessan][guillaumegouessan].
**Fuera del hilo principal:** Web Worker + OffscreenCanvas en [Utsubo][utsubo] (único); workers de decodificación en [Summer Afternoon][summer-afternoon] y de BVH.

### 3.5 Audio

Howler: [Utsubo][utsubo] 2.2.4 (con reverb y low-pass propios), [Homunculus][homunculus] 2.2.3 (sprite + analyser), [Unseen][unseen] (sprite + BiquadFilter). Web Audio vía three: [Summer Afternoon][summer-afternoon], [SBS][sbs-storyline] (`AnalyserNode`). El resto no tiene audio.

### 3.6 CMS y datos

| Tipo | Sitios |
|---|---|
| CMS tradicional | [Unseen][unseen] (WordPress + Yoast) · [Kokuyo][kokuyo] (Drupal 11) · [Locomotive][locomotive] (Charcoal, propio) |
| Headless | [Shader][shader] (Prismic) · [Junni][junni] (microCMS, solo casos) |
| JSON estático | [Homunculus][homunculus] (`works.json`, cargado por XHR **síncrono**) · [p5aholic][p5aholic-experiments] (34 obras en el bundle) · [Tao Tajima][taotajima] (`config.json`) · [SBS][sbs-storyline] (`content.json`) |
| Copy en el código | [Oryzo][oryzo] · [Summer Afternoon][summer-afternoon] · [Google Caps][google-caps] · [Guillaume Gouessan][guillaumegouessan] |

### 3.7 Hosting y CDN

Cloudflare: [Locomotive][locomotive], [Oryzo][oryzo], [Summer Afternoon][summer-afternoon]. AWS S3 + CloudFront: [Junni][junni], [Guillaume Gouessan][guillaumegouessan], assets de [Utsubo][utsubo]. Vercel (probable): [Shader][shader]. Akamai (probable): [Kokuyo][kokuyo]. Firebase + Fastly (probable): [p5aholic][p5aholic-experiments]. Apache clásico: [Tao Tajima][taotajima]. Infra de Google: [Google Caps][google-caps]. No identificado: [Homunculus][homunculus], [Unseen][unseen], [SBS][sbs-storyline] (dominio propio).

### 3.8 Analítica

GA4/GTM en la mayoría ([Utsubo][utsubo], [Homunculus][homunculus], [Junni][junni], [Google Caps][google-caps], [Kokuyo][kokuyo], [Guillaume Gouessan][guillaumegouessan], [Tao Tajima][taotajima]). Alternativas más ligeras o privadas: Umami autohospedado ([Shader][shader]), Cloudflare Web Analytics ([Oryzo][oryzo], [Summer Afternoon][summer-afternoon]), Matomo + GA4 tras consentimiento ([Locomotive][locomotive]). Sin analítica: [p5aholic][p5aholic-experiments]. Solo [Locomotive][locomotive] carga GA4 detrás de consentimiento; [Unseen][unseen] carga varios trackers **sin banner**.

---

## 4. Peso y requests por sitio (home, primera carga)

Cifras tal como las reportan los análisis (`network.json → perf`). "n/d" = el análisis no lo midió o no pudo reproducirlo.

| Sitio | Requests | Transferido | DCL / load | JS principal | Lo que más pesa |
|---|---|---|---|---|---|
| [Google Caps][google-caps] | 21 | 1 577 KB (con YouTube y GTM; lo propio es mucho menos) | 5 316 / 7 404 ms (con terceros) | **10.5 KB propio** | Fotos de producto (hasta 378 KB c/u) y YouTube (`base.js` 586 KB) |
| [p5aholic][p5aholic-experiments] | 53 en carga inicial (235 en toda la sesión) | 1 280 KB | 657 / 795 ms | ≈347 KB comprimidos | 34 miniaturas cargadas a la vez; fuentes ≈97 KB |
| [Guillaume Gouessan][guillaumegouessan] | n/d (carga inicial) | ≈1 806 KB | 1 043 / 3 072 ms | `build.js` ≈177 KB gzip (three r118 + app) | 12 lightmaps HDR ≈1.19 MB gzip (≈66 % del peso) |
| [SBS Storyline][sbs-storyline] | 44 (≈120 contando blobs) | 1 895 KB | 1 027 / 2 734 ms | 569 804 B transferidos (1.9 MB sin comprimir) | Bundle de react + r3f + three + postprocessing + mobx; papel 614 KB |
| [Kokuyo][kokuyo] | 250 (sin videos) | 2 525 KB sin los videos 206 | 5 697 / 5 702 ms (con trackers) | **propio < 60 KB** en ≈60 módulos | ≈23.9 MB únicos de video (5 MP4); terceros (Marketo ≈534 KB) |
| [Tao Tajima][taotajima] | 53 de primer nivel | 2.7 MB (headless) | 5.3 s / 5.8 s | `lib-body` 656 KB + `main.js` 33 KB | 19 + 4 MP4 de Vimeo bajados completos por XHR |
| [Shader][shader] | 117 | 3 663 KB (HLS aparte) | 552 / 1 529 ms | ≈3.07 MB sin comprimir | three WebGPU/TSL, app+R3F+uikit+hls 1.28 MB; arranque real ≈8 s por compilación de shaders |
| [Unseen][unseen] | 126 en la métrica (≈560 en total) | 7 138 KB | 5.05 s / 10.0 s | `vendor.js` 1.17 MB + `theme.js` 409 KB | `audio.webm` 947 KiB, `room-1.ktx2` 941 KiB, `basis_transcoder.wasm` 488 KB |
| [Summer Afternoon][summer-afternoon] | 82 | 8 044 KB (≈15.7 MB decodificados) | 721 / 3 792 ms | `App3D` 1 502 870 B | Nubes en 3 versiones (3.0 MB + 1.2 MB), fuente sin subset (957 KB), 3.1 MB de audio precargado |
| [Homunculus][homunculus] | 132 | 13.75 MB | 2.0 s / 5.5 s | `main.js` 784 KB | Imágenes ≈5.5 MB, voz+JSON ≈3.4 MB; `bgm` 3.1 MB c/u; 10 videos de 15–60 MB con `preload="auto"` (riesgo latente) |
| [Junni][junni] | 48 al medir | 14 341 KB | 1 363 ms / 5 322 ms | `entry-hoisted` 785 KB; JS total ≈1.63 MB | Video ≈12.1 MB (5 se decodifican en paralelo fuera de pantalla) |
| [Oryzo][oryzo] | 142 | ≈15 MB | 1.59 s / 6.6 s | 1 097 812 B | `props.sog` 3.0 MB, `yoga.mp4` 3.8 MB, `DESK.webp` 730 KB; ≈12 fps en Intel HD 620 |
| [Utsubo][utsubo] | 53 (shell inicial) | 1 029 KB inicial; ≈54 MB diferidos tras el preloader | 956 / 1 889 ms | JS ≈2.3 MB sin comprimir (three+TSL 1.2 MB) | La carga pesada va detrás de un preloader con % real |
| [Locomotive][locomotive] | 54 hasta el 2.º documento | ≈19.9 MB | 1 363 / 1 715 ms | `app.js` 710 KB (2.55 MB sin comprimir) | Video hero ≈15.2 MB (misma rendición para móvil) |

### Lectura

- **Los dos extremos en JS propio:** [Google Caps][google-caps] (10.5 KB) y [Kokuyo][kokuyo] (<60 KB) frente a [Shader][shader] (≈3 MB sin comprimir). Los dos primeros son sitios de marca grande: la complejidad visual no exige JS.
- **Estrategia de carga más sofisticada:** [Utsubo][utsubo] (shell de ≈1 MB, 54 MB detrás de un preloader honesto) y [Shader][shader] (HLS aparte). Lo contrario: [Homunculus][homunculus] carga 47 texturas + 39 shaders + 5 modelos + audio antes del gate.
- **El tiempo de arranque real puede ser mucho peor que `load`.** [Shader][shader] pinta tras ≈2 s pero el arranque completo tarda ≈8 s (25–45 s en máquinas cargadas); [Utsubo][utsubo] mostró el botón tras ≈11 s en una iGPU HD 620. Las métricas clásicas (DCL/load) no lo reflejan: mide también el tiempo hasta el primer frame interactivo del canvas.
- **Request count:** salvo [Kokuyo][kokuyo] (≈430 por visita, mucho tercero) y [Unseen][unseen] (≈560, con trackers), la mayoría queda entre 40 y 140.

---

## 5. Errores comunes (lo que no se debe copiar)

Ordenados por frecuencia entre los 14 análisis.

| # | Error | Dónde se observó | Corrección propuesta por los análisis |
|---|---|---|---|
| 1 | **No respetar `prefers-reduced-motion`** | [Locomotive][locomotive], [Utsubo][utsubo], [Homunculus][homunculus], [Shader][shader] (efectivo), [Unseen][unseen], [Junni][junni], [Oryzo][oryzo], [Summer Afternoon][summer-afternoon], [p5aholic][p5aholic-experiments], [SBS][sbs-storyline], [Guillaume Gouessan][guillaumegouessan], [Tao Tajima][taotajima] | Ver §7 |
| 2 | **Contenido clave solo en canvas o imagen**, sin DOM alterno | [Unseen][unseen] (solo `<h1>Home</h1>`), [SBS][sbs-storyline] (0 headings), [Junni][junni] (mensaje en `kv_front.jpg`), [Tao Tajima][taotajima] | Capa DOM espejo (ver §6.1) |
| 3 | **Zoom bloqueado** (`user-scalable=no`) | [Junni][junni], [Unseen][unseen], [Shader][shader], [Oryzo][oryzo], [Tao Tajima][taotajima] (5 de 14) | Quitar `maximum-scale` y `user-scalable` |
| 4 | **Texto partido por letra sin `aria-label` en el contenedor** | [Unseen][unseen] [P], [Junni][junni], [Utsubo][utsubo] (lo mitiga con copias en CSS) | `aria-label` en el padre + `aria-hidden` en las letras (lo hacen bien [Oryzo][oryzo] y [Locomotive][locomotive]) |
| 5 | **Foco invisible** (`outline:0`) o sin `:focus-visible` | [Junni][junni], [Guillaume Gouessan][guillaumegouessan], [Tao Tajima][taotajima], [Oryzo][oryzo], [Homunculus][homunculus], [p5aholic][p5aholic-experiments] | `:focus-visible` explícito |
| 6 | **Controles que no son `<button>`** (div con `onClick`) | [SBS][sbs-storyline] (no operable con teclado), [Summer Afternoon][summer-afternoon], [Oryzo][oryzo] (menú móvil) | `<button>` real |
| 7 | **Video pesado sin variante móvil / sin lazy** | [Locomotive][locomotive] (misma rendición para móvil), [Junni][junni] (5 `VideoTexture` simultáneas), [Homunculus][homunculus] (`preload="auto"`, ≈290 MB), [Kokuyo][kokuyo], [Tao Tajima][taotajima] | `preload="none"` + `poster`, variante móvil, pausar fuera de vista |
| 8 | **Caché anulada** con query aleatoria | [Homunculus][homunculus] (`?v=Math.random…`), [Junni][junni] (`?t=Date.now()` en videos) | Hash de contenido en el nombre del archivo |
| 9 | **Bundle monolítico sin tree-shaking** | [Homunculus][homunculus], [Tao Tajima][taotajima], [Locomotive][locomotive] (`app.js` único), [p5aholic][p5aholic-experiments] (34 experimentos en el bundle principal), [Junni][junni] | Code-splitting; GSAP duplicado en [Junni][junni] |
| 10 | **Pixel ratio sin tope y render continuo** | [Guillaume Gouessan][guillaumegouessan] (`setPixelRatio(devicePixelRatio)`, sin `visibilitychange`), [Homunculus][homunculus] (sin `visibilitychange`) | Tope de DPR (1.5–2) y pausar al perder visibilidad. Buen ejemplo: [Utsubo][utsubo] (DPR adaptativo por `detect-gpu`) |
| 11 | **Sin `<h1>`, sin landmarks o headings rotos** | [Homunculus][homunculus], [Junni][junni], [SBS][sbs-storyline], [Oryzo][oryzo], [Guillaume Gouessan][guillaumegouessan], [Summer Afternoon][summer-afternoon], [p5aholic][p5aholic-experiments] | `<header>`, `<main>`, `<nav>`, `<footer>` y un `<h1>` real |
| 12 | **Metadatos SEO incompletos** | Sin canonical/JSON-LD: [Junni][junni], [Summer Afternoon][summer-afternoon], [Guillaume Gouessan][guillaumegouessan], [Homunculus][homunculus] | Ver §6.2 |
| 13 | **Bloquear dispositivos** | [p5aholic][p5aholic-experiments] (bloquea móvil y Safari por completo) | Degradación, no bloqueo |
| 14 | **Contraste insuficiente** | [Junni][junni] (links `#9AC000` 1.98:1), [Kokuyo][kokuyo] (blanco sobre hero 1.4–1.7:1), [Summer Afternoon][summer-afternoon] (2.7–3.1:1), [Unseen][unseen] (ítem activo 1.25:1) | Scrim o fondo bajo texto sobre video |
| 15 | **Debug/dev residual en producción** | `faflse` en [Homunculus][homunculus]; CSS de Tweakpane en [Summer Afternoon][summer-afternoon]; avisos de consola en [Utsubo][utsubo] | Limpiar antes de publicar |
| 16 | **Scroll bloqueado durante el preloader o gate sin teclado** | [Junni][junni] (gate no responde al teclado [probable], `pointer-events:none` ≈2.5 s por navegación), [Locomotive][locomotive] (`overflow:hidden` durante el preloader) | Gate accesible por teclado y modo rápido |
| 17 | **Falsos positivos al diagnosticar el stack** | Casi todos los análisis descartan ScrollTrigger, Contentful, jQuery, Barba, WebAudio... que eran restos de bundles de terceros | Verificar con `ScrollTrigger.create`/`registerPlugin`, no con regex |

---

## 6. Accesibilidad y SEO observados

### 6.1 Accesibilidad: patrones buenos que sí se pueden copiar

| Patrón | Sitio | Cómo |
|---|---|---|
| **Capa DOM espejo invisible** con landmarks, `fieldset/legend` y botones con `aria-live` | [Shader][shader] | `#a11y-overlay` con `nav[aria-label]`, `section[aria-label]`, `address`; todo el copy del canvas está duplicado como DOM |
| **Toggle de animaciones visible** + preferencia persistida | [Kokuyo][kokuyo] | `MotionManager` (default desde la media query, override en `localStorage.motionreduced`), switch "Site animations ON/OFF", 21 reglas `_motionreduced` en CSS |
| Texto dividido con `aria-label` en el contenedor y `aria-hidden` en las partes | [Oryzo][oryzo] (SplitText), [Locomotive][locomotive] (shuffle con `aria-label`) | |
| ARIA completo en menú, acordeón, `role="switch"`, `aria-current`, `aria-live` | [Kokuyo][kokuyo] | |
| `<ruby>` semántico, foco visible de 2 px, `forced-colors` cubierto | [Google Caps][google-caps] | |
| Hovers protegidos por `(hover:hover) and (pointer:fine)` | [Junni][junni], [Utsubo][utsubo] | |
| Gate explícito antes del audio, mute persistente, teclado propio | [Utsubo][utsubo] | |
| Subtítulos en toda la voz y opción "without Sound" | [Homunculus][homunculus] | |
| Captions siempre activos y transcripción | [SBS][sbs-storyline] | |
| Focus-trap en menú y modales, `Esc` cierra, `aria-expanded/controls` | [Locomotive][locomotive] | |
| Foco visible y Gamepad/teclado | [Summer Afternoon][summer-afternoon] (3 px `#5D5A57`) | |

### 6.2 SEO: qué cumple cada sitio

| Sitio | `<title>`/description | OG + Twitter | Canonical | JSON-LD | Otros |
|---|---|---|---|---|---|
| [Locomotive][locomotive] | Sí | Completo | Sí | `Organization` + `WebSite` (`@graph`) | hreflang en/fr/x-default, `site.webmanifest`, `llms.txt`/`llms-full.txt`, `/en.md`, blog de 77 artículos |
| [Utsubo][utsubo] | Sí | Completo (1200×630) | Sí | `Organization` + `WebSite` | Manifest PWA, `sitemap-index.xml` (266 URLs), `robots.txt` abierto a rastreadores de IA y `llms.txt`, 232 artículos |
| [Shader][shader] | Sí | OG 2400×1260 | Sí | `Organization`, `WebSite`, `Service`, lista de proyectos | `theme-color`, capa DOM espejo |
| [Unseen][unseen] | Sí | Sí | Sí | Yoast `@graph` | Sitemap Yoast; pero el mensaje está en WebGL |
| [Kokuyo][kokuyo] | Sí | `og:title` "Global Top" (poco descriptivo) | Sí | No | Sin `theme-color` ni manifest |
| [Oryzo][oryzo] | Sí | Completo | Sí | No | Manifest de plantilla sin personalizar; sitemap de 1 URL |
| [Google Caps][google-caps] | Sí | Sí | Sí (`og:url`) | No | Riesgo: H1 vacío en el HTML del servidor (mitigado por `title`) |
| [Junni][junni] | Sí (home poco descriptiva) | Sí | **No** | **No** | Sin sitemap ni manifest |
| [Homunculus][homunculus] | Sí (JA) | Sí | **No** | **No** | HTML crudo con los tres paneles de texto indexable |
| [Summer Afternoon][summer-afternoon] | Description de 7 palabras | Sí | **No** | **No** | Body vacío en el HTML del servidor (CSR) |
| [p5aholic][p5aholic-experiments] | Idénticos en todas las rutas | Sí | **Siempre a la home** | No | Indexable sin JS |
| [SBS][sbs-storyline] | Sí | Sí | **No** | **No** | Rutas de historia comparten `<title>`/OG |
| [Guillaume Gouessan][guillaumegouessan] | Sí | Sí | **No** | **No** | Todo el texto en el HTML servido; `/about` y `/works` sirven el mismo HTML |
| [Tao Tajima][taotajima] | Sí | Sí | n/d | n/d | `lang="ja"` desajustado con el contenido |

**Observación.** Los sitios de estudios que venden servicios ([Locomotive][locomotive], [Utsubo][utsubo], [Shader][shader]) son los únicos con SEO serio (JSON-LD, hreflang/sitemap, capa para LLMs). Los de experiencia y portafolio lo descuidan.

---

## 7. `prefers-reduced-motion`: resumen

| Sitio | ¿Lo respeta? | Detalle |
|---|---|---|
| [Kokuyo][kokuyo] | **Sí, ejemplar** | `MotionManager` + toggle visible + 21 reglas `_motionreduced`; pausa videos, `uAutostepin` no desplaza, Lottie salta al final |
| [Google Caps][google-caps] | Parcial / no aplica | `index.min.js` solo usa `matchMedia` para otra cosa; el movimiento es pequeño (typewriter y dial). El análisis no reporta una regla específica |
| [Shader][shader] | Solo en componentes DOM de Motion | CSS `motion-reduce:transition-none`; WebGL, springs imperativos y Lenis no lo leen |
| Los otros 11 | **No** | 0 coincidencias en CSS/JS: [Locomotive][locomotive], [Utsubo][utsubo], [Homunculus][homunculus], [Unseen][unseen], [Junni][junni], [Oryzo][oryzo], [Summer Afternoon][summer-afternoon], [p5aholic][p5aholic-experiments], [SBS][sbs-storyline], [Guillaume Gouessan][guillaumegouessan], [Tao Tajima][taotajima] |

**Qué proponen los análisis como "modo reducido" para cada tipo de sitio:**
- Scroll con lerp: `lerp=1` / scroll nativo y órbita desactivada ([Guillaume Gouessan][guillaumegouessan]).
- Scroll-scrub y blur por letra: estados finales en lugar de scrub, scroll nativo ([Oryzo][oryzo]).
- Dolly/glitch: cross-fade ([Homunculus][homunculus]).
- Sin autoscroll, sin letter roll, escena estática ([Utsubo][utsubo]).
- Preloader, shuffle, depixelado y marquees apagados ([Locomotive][locomotive]).

### Patrón recomendado (código original)

```js
// motion-pref.js: una sola fuente de verdad para toda la animación
const mq = matchMedia('(prefers-reduced-motion: reduce)');
const KEY = 'motion-reduced';
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
export const state = { reduced: read() ? read() === '1' : mq.matches };
const listeners = new Set();
export const onMotionChange = fn => (listeners.add(fn), () => listeners.delete(fn));
export function setReduced(v) {
  state.reduced = v;
  try { localStorage.setItem(KEY, v ? '1' : '0'); } catch {}
  document.documentElement.toggleAttribute('data-reduced-motion', v);
  listeners.forEach(fn => fn(v));
}
mq.addEventListener('change', e => { if (read() === null) setReduced(e.matches); });
setReduced(state.reduced);
```
```css
/* Todo el CSS de movimiento cuelga de este atributo, no solo de la media query */
[data-reduced-motion] *, [data-reduced-motion] *::before, [data-reduced-motion] *::after {
  animation-duration: .01ms !important; animation-iteration-count: 1 !important;
  transition-duration: .01ms !important; scroll-behavior: auto !important;
}
```
Cada librería consulta `state.reduced`: Lenis no se instancia (o `lerp:1`), GSAP usa `duration:0` o `gsap.globalTimeline.timeScale(100)`, el canvas deja una imagen estática y el video hace `pause()`.

---

## 8. Tres stacks de referencia para las skills

Los presupuestos son **recomendaciones propias** construidas a partir de los valores medidos en los sitios (se citan como ancla). No son mediciones de ningún sitio.

### 8.0 Cómo elegir

| Pregunta | Ligero | Medio | Pesado |
|---|---|---|---|
| ¿Hay 3D o shaders como protagonista? | No | Opcional (un canvas decorativo) | Sí |
| ¿Hay navegación entre páginas con transición? | No necesariamente | Sí, con router o View Transitions | Sí, con canvas persistente |
| ¿Hay CMS? | Rara vez | Sí (headless o archivos) | Depende |
| Referentes | [Google Caps][google-caps], [Kokuyo][kokuyo], [Guillaume Gouessan][guillaumegouessan] (parcial) | [Locomotive][locomotive], [Junni][junni], [Utsubo][utsubo] (parcial) | [Utsubo][utsubo], [Shader][shader], [Unseen][unseen], [Oryzo][oryzo] |

### 8.1 Stack LIGERO: HTML + CSS + GSAP + Lenis

**Cuándo:** landing de producto o marca, portafolio sencillo, campaña con foco en tipografía, layout y microinteracciones. Nace de [Google Caps][google-caps] (10.5 KB de JS propio) y [Kokuyo][kokuyo] (<60 KB, módulos por `data-action`), sumando solo GSAP y Lenis para el scroll, como en [Junni][junni] y [Locomotive][locomotive].

**Stack:** HTML semántico estático · CSS con tokens y grid (ver [Locomotive][locomotive] §14 para el grid 12/8/4) · JS en ES modules · `gsap` (con SplitText, ya gratuito desde 3.13 según [Oryzo][oryzo] y [Unseen][unseen]) · `lenis` · build opcional con Vite · sin framework.

**Estructura:**
```
/
  index.html  about.html  work/…
  css/ tokens.css  base.css  components.css  motion.css
  js/
    main.js                # carga módulos por [data-module] (patrón de Kokuyo y Locomotive)
    lib/motion-pref.js     # ver §7
    lib/scroll.js          # Lenis + GSAP ticker
    modules/ reveal.js  split-text.js  hover-shuffle.js  header.js
  assets/ fonts/ (woff2 subset)  img/ (webp/avif)  video/ (mp4 + poster)
```

**Presupuesto (recomendación):**

| Concepto | Presupuesto | Ancla |
|---|---|---|
| JS propio | ≤ 60 KB gzip | [Kokuyo][kokuyo] <60 KB; [Google Caps][google-caps] 10.5 KB |
| GSAP + Lenis | ≈ 30 KB gzip (core 21 KB según [Guillaume Gouessan][guillaumegouessan]) | |
| CSS | ≤ 35 KB | [Locomotive][locomotive] `main.css` 32.6 KB transferidos |
| Fuentes | ≤ 2 familias, ≤ 120 KB totales, `font-display: swap` | [Locomotive][locomotive] 2 woff2 (41.6 + 67.3 KB) |
| Peso total de la home | ≤ 1.5 MB sin video, ≤ 4 MB con un video hero | [Guillaume Gouessan][guillaumegouessan] ≈1.8 MB con 3D; [Google Caps][google-caps] |
| Requests | ≤ 40 | |
| Video | ≤ 8 MB por variante, variante móvil, `preload="none"` + `poster` | [Kokuyo][kokuyo] recomienda ≤ 8 MB; [Locomotive][locomotive] falla (15 MB) |
| LCP (recomendación) | ≤ 2.5 s en 4G simulado | |

**Snippet original: Lenis acoplado al ticker de GSAP, con modo reducido**
```js
import Lenis from 'lenis';
import gsap from 'gsap';
import { state, onMotionChange } from './motion-pref.js';

let lenis;
function start() {
  if (state.reduced) return;                      // scroll nativo
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true, syncTouch: false });
  gsap.ticker.add(t => lenis.raf(t * 1000));      // un solo reloj
  gsap.ticker.lagSmoothing(0);
}
function stop() { lenis?.destroy(); lenis = undefined; }
start();
onMotionChange(r => (r ? stop() : start()));
```
(`lerp:.1`, ticker GSAP y `syncTouch:false` salen de la configuración medida en [Locomotive][locomotive]; el resto es original.)

### 8.2 Stack MEDIO: Astro (o Nuxt/Next) + GSAP + Lenis

**Cuándo:** estudio o agencia con varias páginas, casos de estudio, CMS, SEO fuerte, transiciones entre páginas y quizá un canvas decorativo ligero. Referentes: [Junni][junni] (Astro + Swup + GSAP/ScrollTrigger + Lenis + three), [Utsubo][utsubo] (Astro + Taxi + Lenis), [Locomotive][locomotive] (SSR + Barba + GSAP + Lenis).

**Stack:**
- **Astro** (SSG + islas) como opción por defecto: es el framework que más se repite en los sitios con buen SEO y poco JS ([Utsubo][utsubo], [Junni][junni], [Oryzo][oryzo]). **Nuxt** o **Next** si el equipo ya trabaja con Vue/React ([p5aholic][p5aholic-experiments] usa Nuxt; [Shader][shader] usa Next).
- `gsap` (+ `ScrollTrigger` solo si hay pin o scrub, como [Junni][junni] y [Unseen][unseen]) · `lenis` con versión fija (lección de [Junni][junni]).
- **Transiciones:** Swup 4 ([Junni][junni]) o Taxi ([Utsubo][utsubo]); alternativa nativa: View Transitions con fallback (propuesta de [Locomotive][locomotive] §14). **Regla:** canvas, menú, cursor y grano **fuera** del contenedor que se intercambia.
- CMS headless: Prismic ([Shader][shader]) o microCMS ([Junni][junni]); o archivos Markdown/JSON si el contenido es pequeño.
- Lottie por import dinámico ([Junni][junni], [Kokuyo][kokuyo]).

**Estructura:**
```
src/
  pages/ index.astro  about.astro  work/[slug].astro  404.astro
  layouts/Base.astro            # <header>, <main id="swup">, canvas/cursor/grano FUERA del contenedor
  components/ Hero.astro  CaseCard.astro  Footer.astro  Menu.astro
  scripts/
    boot.ts            # motion-pref → lenis → gsap → router
    scroll.ts  router.ts  reveals.ts
    gl/ (opcional, ver stack pesado)
  styles/ tokens.css  base.css  motion.css
  content/ work/*.md   # o CMS headless
public/ fonts/ img/ video/
```

**Presupuesto (recomendación):**

| Concepto | Presupuesto | Ancla |
|---|---|---|
| JS inicial (gzip) | ≤ 150 KB sin three; ≤ 300 KB con un canvas three básico | [Junni][junni] `entry-hoisted` 785 KB con todo (a evitar); [SBS][sbs-storyline] 570 KB transferidos |
| Chunks por ruta | Lottie, Matter, formularios y React islas **solo bajo demanda** | [Junni][junni] (Lottie diferido, GSAP duplicado = anti-ejemplo) |
| Peso total de la home | ≤ 3 MB sin video; ≤ 8 MB con video | [Locomotive][locomotive] 19.9 MB y [Junni][junni] 14.3 MB son anti-ejemplos |
| Requests | ≤ 60 al evento load | [Locomotive][locomotive] 54 |
| Imágenes | AVIF/WebP + placeholder tiny (10 px) + `IntersectionObserver` | [Locomotive][locomotive] (`-10w`, `-300w`) |
| Video | máx. 2 simultáneos; pausar fuera de vista | [Junni][junni] falla con 5 en paralelo |
| Transición | ≤ 600 ms hasta que el contenido nuevo sea interactivo | [Junni][junni] bloquea ≈2.5 s (anti-ejemplo) |
| Hosting | CDN estático (Cloudflare o S3 + CloudFront) con hash en el nombre de archivo | [Junni][junni], [Oryzo][oryzo] |

**Snippet original: hooks de transición que reinician scroll y animaciones**
```js
// Con Swup (patrón de Junni): re-inicializar módulos tras cada visita
swup.hooks.on('visit:start', () => lenis?.stop());
swup.hooks.on('content:replace', () => { ScrollTrigger.getAll().forEach(t => t.kill()); });
swup.hooks.on('page:view', () => {
  lenis?.scrollTo(0, { immediate: true });
  lenis?.start();
  initModules(document);              // vuelve a leer [data-module]
  ScrollTrigger.refresh();
});
```

### 8.3 Stack PESADO: medio + three.js / R3F + router con transiciones

**Cuándo:** el 3D o los shaders son el concepto (experiencia inmersiva, sitio de estudio de WebGL, lanzamiento de producto). Referentes: [Utsubo][utsubo], [Shader][shader], [Unseen][unseen], [Oryzo][oryzo], [Homunculus][homunculus], [Summer Afternoon][summer-afternoon].

**Dos variantes** (el sitio decide con el equipo):
- **A. three.js plano + Astro/Vite + router** (el 70 % de los sitios 3D: [Utsubo][utsubo], [Unseen][unseen], [Junni][junni], [Locomotive][locomotive]). Más control y menos bundle.
- **B. Next + R3F + drei + Zustand** ([Shader][shader]). Mejor si ya hay React y escenas con mucho estado. Ojo: [SBS][sbs-storyline] muestra el costo de un stack envejecido (CRA, r3f 4.x, three r116).

**Stack:** Astro/Vite o Next · `three` (≥ r160) · `lenis` · `gsap` (timeline, ticker, SplitText) · router con transición (Taxi, Highway, Swup o Barba) con **canvas persistente** · `gltf-transform` + Draco + KTX2 · `detect-gpu` ([Utsubo][utsubo]) para elegir calidad · Howler si hay audio · opcional: WebGPU/TSL con fallback WebGL ([Utsubo][utsubo], [Shader][shader]), Web Worker + OffscreenCanvas + Comlink ([Utsubo][utsubo]), `three-mesh-bvh` ([Summer Afternoon][summer-afternoon]).

**Estructura:**
```
src/
  pages/  layouts/Base.astro         # canvas#gl FUERA del contenedor del router
  scripts/
    boot.ts            # motion-pref → gpu tier → loader → gl → router
    scroll.ts          # Lenis + tabla de secciones → uniforms (patrón de Utsubo)
    router.ts          # Taxi/Highway/Swup con transición compartida con el canvas
    audio.ts
    gl/
      renderer.ts      # DPR por tier, pausa por visibilidad
      scenes/ home.ts  work.ts  about.ts
      post.ts  materials/*.glsl  loaders.ts (Draco + KTX2, pool de workers)
  styles/
public/ glb/ ktx2/ draco/ basis/ audio/ fonts/ (woff2 y, si hay texto en 3D, MSDF)
a11y/ overlay.html     # copia DOM del contenido del canvas (patrón Shader)
```

**Presupuesto (recomendación):**

| Concepto | Presupuesto | Ancla |
|---|---|---|
| Shell inicial (antes del preloader) | ≤ 1.2 MB, ≤ 60 requests | [Utsubo][utsubo]: 1 029 KB, 53 recursos |
| JS total sin comprimir | ≤ 2.5 MB; three con tree-shaking, GSAP solo lo usado | [Utsubo][utsubo] ≈2.3 MB; [Shader][shader] ≈3 MB; [Homunculus][homunculus] 784 KB **sin tree-shaking** |
| Carga diferida tras el preloader | ≤ 30 MB con progreso real y estados honestos | [Utsubo][utsubo] 54 MB (límite superior; considerar bajar para móvil) |
| Texturas | KTX2/Basis; GLB con Draco; lightmaps horneados | [Unseen][unseen], [Summer Afternoon][summer-afternoon], [Guillaume Gouessan][guillaumegouessan] (66 % del peso en lightmaps HDR sin comprimir: comprimir) |
| DPR | tope 1.5 en móvil, 2 en desktop; adaptativo por tier | [Utsubo][utsubo] (1.4/1.2/1.1/1), [Shader][shader] `dpr:[1,1.5]`, [Homunculus][homunculus] ≤ 1.75 |
| Frame budget | 16.6 ms en GPU de gama media; degradar (apagar fluido, post, DPR) si la media baja de 50 fps | [Utsubo][utsubo] fluido desactivado en GPU lenta/móvil |
| Arranque hasta interactivo | ≤ 5 s en gama media; ≤ 12 s en iGPU, con indicador honesto | [Shader][shader] ≈8 s, [Utsubo][utsubo] ≈11 s en iGPU (límite a mejorar) |
| Compilación de shaders | `compileAsync` / `compileObjectsAsync` **antes** del botón de entrada | [Oryzo][oryzo], [Utsubo][utsubo] |
| Pausa | `visibilitychange` + canvas fuera de vista | Ausente en [Guillaume Gouessan][guillaumegouessan] y [Homunculus][homunculus] |
| Fallback | Si falla WebGL: versión DOM estática con el mismo copy | Solo [Shader][shader] lo resuelve con DOM espejo; [Summer Afternoon][summer-afternoon] muestra un componente `Unsupported` |

**Snippet original: pausa y DPR adaptativo de un renderer persistente**
```js
import { state, onMotionChange } from './motion-pref.js';

export function createLoop(renderer, tick, { dprCap = 2 } = {}) {
  let raf = 0, last = performance.now(), slow = 0;
  const frame = now => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.05); last = now;
    slow = dt > 1 / 45 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 90 && renderer.getPixelRatio() > 1) {          // degradar
      renderer.setPixelRatio(Math.max(1, renderer.getPixelRatio() - 0.25)); slow = 0;
    }
    tick(dt, state.reduced);                                   // la escena decide qué congelar
  };
  const run = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const halt = () => { cancelAnimationFrame(raf); raf = 0; };
  renderer.setPixelRatio(Math.min(devicePixelRatio, dprCap));
  document.addEventListener('visibilitychange', () => (document.hidden ? halt() : run()));
  run();
  return { run, halt };
}
```

**Obligatorio en este stack (por los errores de §5):** capa DOM espejo con landmarks y `h1` ([Shader][shader]), `prefers-reduced-motion` con escena estática ([Utsubo][utsubo] §14 lo propone), puerta explícita antes del audio ([Utsubo][utsubo], [Homunculus][homunculus]), zoom permitido, JSON-LD y canonical.

---

## 9. Checklist transversal para las skills

1. Elegir el stack por el concepto (§8.0), no por moda.
2. Fijar versiones de Lenis, GSAP y three (la sensación depende de ellas).
3. Un solo reloj: `gsap.ticker` o un rAF propio, nunca dos.
4. Canvas, menú y cursor fuera del contenedor del router.
5. `motion-pref.js` desde el día 1 y toggle visible si hay movimiento fuerte ([Kokuyo][kokuyo]).
6. HTML semántico con el copy real en el DOM; si el texto vive en WebGL, capa espejo ([Shader][shader]).
7. Texto partido por letra: `aria-label` en el contenedor y `aria-hidden` en las letras ([Oryzo][oryzo]).
8. Foco visible, zoom permitido, `<button>` reales.
9. Video: variante móvil, `preload="none"`, `poster`, pausa fuera de vista.
10. Nombres de archivo con hash de contenido; nada de `?v=random`.
11. 3D: Draco + KTX2, tope de DPR, `visibilitychange`, preloader con progreso real.
12. SEO: `title`/description únicos por ruta, canonical, OG/Twitter, JSON-LD (`Organization`/`WebSite`), sitemap, `lang` correcto.
13. Validar el diagnóstico del stack con el código, no con regex (§5, fila 17).

---

## 10. Cobertura y huecos

- Se leyeron las secciones 12, 13 y 14 de los 14 análisis; los snippets de §14 de cada sitio no se reprodujeron (los de este documento son originales).
- **No medido en los análisis:** Core Web Vitals reales (LCP/INP/CLS) de cualquier sitio; cabeceras HTTP de [Homunculus][homunculus], [Unseen][unseen], [SBS][sbs-storyline]; `hreflang` en [Kokuyo][kokuyo]; consola de [Tao Tajima][taotajima].
- **Hosting marcado como probable o no reproducido:** Cloudflare Pages ([Oryzo][oryzo], [Summer Afternoon][summer-afternoon]), Vercel ([Shader][shader]), Akamai ([Kokuyo][kokuyo]), Firebase+Fastly ([p5aholic][p5aholic-experiments]).
- Los presupuestos de §8 son recomendaciones propias; deben validarse con una medición real en el primer proyecto que use cada stack.

[locomotive]: ../analisis/01-estudios-agencias/locomotive.md
[utsubo]: ../analisis/01-estudios-agencias/utsubo.md
[homunculus]: ../analisis/01-estudios-agencias/homunculus.md
[shader]: ../analisis/01-estudios-agencias/shader.md
[unseen]: ../analisis/01-estudios-agencias/unseen.md
[junni]: ../analisis/01-estudios-agencias/junni.md
[oryzo]: ../analisis/02-producto-marca-campana/oryzo.md
[google-caps]: ../analisis/02-producto-marca-campana/google-caps.md
[kokuyo]: ../analisis/02-producto-marca-campana/kokuyo.md
[summer-afternoon]: ../analisis/03-laboratorios-experiencias/summer-afternoon.md
[p5aholic-experiments]: ../analisis/03-laboratorios-experiencias/p5aholic-experiments.md
[sbs-storyline]: ../analisis/03-laboratorios-experiencias/sbs-storyline.md
[guillaumegouessan]: ../analisis/04-portafolios-creativos/guillaumegouessan.md
[taotajima]: ../analisis/04-portafolios-creativos/taotajima.md
