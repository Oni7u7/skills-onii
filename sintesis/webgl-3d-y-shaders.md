# Síntesis transversal: WebGL, 3D y shaders

Catálogo de técnicas WebGL/3D extraído de 14 sitios de referencia ya disecados. Sirve como guía para que un agente diseñe y construya páginas de nivel Awwwards: qué técnica existe, quién la usa y con qué parámetros, cuánto cuesta, cómo degradarla y un snippet original mínimo para reproducirla.

## 0. Cómo leer este documento

- Cada dato lleva el sitio de origen entre corchetes con enlace relativo al análisis (los enlaces están al final del archivo). Si un dato no está en los análisis, no se afirma.
- Los valores numéricos (uniforms, DPR, ms, tamaños) son los **medidos o leídos del código** en cada análisis. Donde el análisis marca el dato como probable o no verificado, aquí se conserva esa reserva.
- Los snippets son **originales** y mínimos. Reproducen el concepto, no el código de los sitios. No fueron ejecutados durante esta síntesis: antes de usarlos, valida la versión de three.js (los nombres cambian entre r1xx, por ejemplo `uv2` pasó a `uv1` + `texture.channel`, `output_fragment` a `opaque_fragment`, `outputEncoding` a `outputColorSpace`).
- Costo de rendimiento: la columna "Costo" es una **estimación de esta síntesis** apoyada en las cifras reales de cada análisis (MB, fps, RT por frame). No es una medición propia.
- Convención de los snippets: GLSL escrito para `THREE.ShaderMaterial` (WebGL2; three antepone la cabecera y convierte `texture2D`/`gl_FragColor`).

### 0.1 Reglas de oro que salen de los 14 sitios

1. **Un solo canvas persistente y fijo, un solo reloj.** Los sitios que se sienten "caros" lo son por la narrativa, no por tener varios renders: casi todos usan un canvas, un `requestAnimationFrame` (o `gsap.ticker`) y destruyen o apagan lo que no se ve.
2. **El DOM manda, el canvas decora (o lo imita).** Los mejores ([Shader], [Unseen], [Utsubo]) mantienen texto/estructura accesibles o un espejo DOM; los peores esconden todo el mensaje en el canvas ([SBS Storyline], [Homunculus], [Unseen] en el titular).
3. **Hornea lo que puedas.** Iluminación horneada ([Guillaume Gouessan], [Unseen], [Summer Afternoon]), animación horneada en texturas (VAT en [Utsubo], armónicos en [Oryzo]), secuencias prehorneadas ([Shader] AVIF del apretón, [Locomotive] 100 JPG).
4. **Presupuesto de píxeles explícito.** DPR con tope (1.5 es el valor más repetido), `antialias:false` con AA en post, y degradación por tiers.
5. **Compila antes de mostrar.** El preloader mide carga real y precalienta shaders ([Shader], [Utsubo], [Oryzo], [Summer Afternoon]).
6. **Ninguno de los sitios WebGL respeta `prefers-reduced-motion` de forma efectiva** (el único con modo de movimiento reducido real es [Kokuyo], que no usa WebGL). Es una brecha sistemática que esta skill debe cubrir.

---

## 1. Mapa de los 14 sitios

| Sitio | Rol en esta síntesis | WebGL | Versión / motor | Nota clave |
|---|---|---|---|---|
| [Locomotive] | Anillo PBR + escaneos rigged + L.I.S.A. | Sí | three r165 (sin R3F/OGL) | Draco, canvas destruido en cada salida PJAX |
| [Utsubo] | Escena narrativa por scroll, fluido, partículas, audio | Sí | three r186 TSL + WebGPURenderer, worker | KTX2 + Draco + Meshopt, ≈54 MB diferidos |
| [Homunculus] | Cabeza 3D + compositor de RT + escena 2 de nebulosa | Sí | three r168, WebGL2 | ≈7 RT por frame, shaders propios por XHR |
| [Shader] | Boot CRT → hero, postproceso por página, trituradora Verlet | Sí | three r186 WebGPU build, R3F, `forceWebGL` si no hay WebGPU | Capa DOM espejo accesible |
| [Unseen] | dom2webgl, fluido, agua, boids, fx global | Sí | three r143, WebGL2, EffectComposer | Draco + KTX2, iluminación horneada |
| [Junni] | Rodillo de video curvado, expansión a pantalla completa | Sí | three r162 | Sin modelos ni post; video como textura |
| [Oryzo] | Pipeline de post propio, splats, vista térmica, AppleEfx | Sí | three r178 "modified by Lusion" | `.buf` propio, `.sog`, sin glTF |
| [Summer Afternoon] | Mundo low-poly toon, LUT 3D, GPGPU de pájaros | Sí | three r148 + pmndrs `postprocessing` | Adaptive DPR, texturas progresivas |
| [p5aholic] | Título extruido, tira de miniaturas, 34 experimentos | Sí | three r136 | RT con MSAA ×8 + quad, sin post |
| [SBS Storyline] | Mundo 2.5D de planos, glitch de cinta, lente | Sí | three r116 + react-three-fiber 4.2.17 | Degradación por GPU (`we()`) |
| [Guillaume Gouessan] | Cuarto horneado con lightmaps HDR, ola de tema | Sí | three r118 | DPR sin tope (anti-patrón) |
| [Tao Tajima] | Video-slides con transición diagonal, texto en malla densa | Sí | three r86dev | Cámara pixel-perfect |
| [Kokuyo] | "3D" como video isométrico | No | — | Referencia de alternativa sin WebGL |
| [Google Caps] | "3D" como swap de dos fotos | No | — | Referencia de alternativa sin WebGL |

---

## 2. Matriz técnica × sitio

Leyenda: **S** = lo usa de forma central, **s** = uso secundario o parcial, vacío = no documentado.

| Técnica | Loco | Uts | Hom | Sha | Uns | Jun | Ory | Sum | p5 | SBS | Gui | Tao |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| T01 Hero 3D con modelo GLB | S | S | S | S | S |  | S |  | S |  | S |  |
| T02 Escena guiada por scroll | s | S |  | S | S |  | S |  |  |  | S |  |
| T03 Iluminación horneada / toon por rampa |  |  |  |  | S |  |  | S |  |  | S |  |
| T04 Galería/carrusel/lista WebGL |  |  |  | S | S | S |  |  | S | S |  | S |
| T05 Distorsión de imagen/video |  |  | S |  | S | S |  |  | s | S |  | S |
| T06 Postprocesado (CRT, grano, bloom, CA, dither) | s | s | S | S | S |  | S | S |  | S | s |  |
| T07 Fluido interactivo |  | S |  |  | S |  |  |  |  |  |  |  |
| T08 Partículas / boids / instancing |  | S | S |  | S |  | S | S |  |  |  |  |
| T09 Fondos procedurales (nebulosa, cielo, rayos, gradiente) | s | s | S |  | S |  |  | S | s |  |  |  |
| T10 Texto en WebGL |  | S |  | S | S |  | S | s | s | S |  | S |
| T11 Skinned, VAT, fur, armónicos | S | S |  |  |  |  | S | S |  |  |  |  |
| T12 Gaussian splats |  |  |  |  |  |  | S |  |  |  |  |  |
| T13 Simulación en GPU (Verlet, ping-pong) |  | S |  | S | S |  | s | S | s |  |  |  |
| T14 Reveals y transiciones entre escenas | s | S | S | S | S | S | S | S | S |  | s | S |
| T15 Pantalla de píxeles / LED |  | S |  |  |  |  |  |  |  |  |  |  |
| T16 Cambio de tema por ola |  |  |  |  |  |  |  |  |  |  | S |  |
| T17 Vidrio esmerilado en shader |  |  |  |  |  |  | S |  |  |  |  |  |
| T18 "3D falso" (CSS 3D, video, secuencia) | S |  |  |  |  | S |  |  |  |  |  |  |
| T19 WebGPU / TSL |  | S |  | S |  |  |  |  |  |  |  |  |

Abreviaturas: Loco = Locomotive, Uts = Utsubo, Hom = Homunculus, Sha = Shader, Uns = Unseen, Jun = Junni, Ory = Oryzo, Sum = Summer Afternoon, p5 = p5aholic, Gui = Guillaume Gouessan, Tao = Tao Tajima.

---

## 3. Arquitectura

### 3.1 Canvas persistente fijo + DOM encima

Patrón común: el `<canvas>` es `position:fixed; inset:0; pointer-events:none`, **fuera del contenedor que el router reemplaza**, y el DOM (texto, nav, botones) vive encima con `z-index` mayor o menor según el caso.

| Sitio | Cómo lo monta | Detalle |
|---|---|---|
| [Utsubo] | `<canvas>` hijo directo de `body`, fuera de `[data-taxi]`; `header` y `nav` fuera de `main`; `#app` solo da altura de scroll | Bus propio DOM↔worker; el DOM envía `pointerMove`, `sectionProgress`, `menuOpen`, `pageTransition` y recibe `loadProgress`, `renderedReady` |
| [Junni] | `canvas#canvas` fixed 100 %, z 1 (2 en works/casos), `pointer-events:none`; **canvas y menú fuera de `#swup`** y sobreviven a la navegación | Los placeholders DOM definen dónde se pinta cada plano |
| [Shader] | `<canvas>` fixed `z-index:40`, `pointer-events:none`; `#scroll-container` con spacer de altura; body `overflow:hidden` | Scroll virtual por viewports con Lenis; escena por página a render target propio |
| [Taotajima] | `#three` fixed, z 30, `pointer-events:none` | Texto del slide en DOM con `color:transparent` y `::selection` visible, como capa accesible |
| [Unseen] | un `webgl2` (`#gl`) + `CSS3DRenderer` (z 60) para botón y contacto dentro de la escena | `dom2webgl="..."` marca imágenes/videos/componentes que pasan a planos |
| [Oryzo] | `canvas#canvas` global fijo; escenas (Hero, Hand, Wearable, Table...) se activan por ratio de scroll y comparten cámara y post | Secciones DOM como "escenarios" `position:fixed` con visibilidad por rango |
| [Guillaume Gouessan] | `.gl` fixed bajo un `.Voile` opaco (#19252B) que se levanta con el scroll | El 3D nunca se ve en la intro: el velo lo tapa |
| [Locomotive] | Un canvas por módulo (`Ring`, `ModelViewer`, `TeamCanvas`, `LostScene`, `Lisa`) | Lo opuesto: WebGL **destruido en cada salida** de página (PJAX/Barba) |

Receta mínima:

```css
/* El canvas no participa del layout ni de los eventos */
#gl{position:fixed;inset:0;width:100%;height:100svh;z-index:1;pointer-events:none;display:block}
main{position:relative;z-index:2}              /* DOM encima */
.is-gl-ready .hero-title{color:transparent}    /* solo si el texto se dibuja en WebGL; conserva el DOM para a11y */
```

```js
import * as THREE from 'three';

const canvas = document.querySelector('#gl');
const renderer = new THREE.WebGLRenderer({
  canvas, antialias: false, alpha: true, powerPreference: 'high-performance',
});
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
const DPR_MAX = 1.5;                       // [Oryzo] [Shader] [Summer Afternoon] [p5aholic] usan 1.5

function resize() {
  const dpr = Math.min(window.devicePixelRatio, DPR_MAX);
  renderer.setPixelRatio(dpr);
  renderer.setSize(innerWidth, innerHeight, false);   // false: no toques el style del canvas
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();

let running = true;
document.addEventListener('visibilitychange', () => { running = !document.hidden; });

renderer.setAnimationLoop((t) => {          // UN solo bucle para todo
  if (!running) return;
  // lenis.raf(t); updateUniforms(t); ...
  renderer.render(scene, camera);
});
```

Observación de [Guillaume Gouessan]: renderiza siempre, aunque el velo tape el canvas, y no pausa por `visibilitychange`. Es un anti-patrón: pausa cuando el canvas no se ve.

### 3.2 Sincronización DOM ↔ WebGL

Tres estrategias observadas, de la más barata a la más flexible:

| Estrategia | Sitios | Cómo funciona | Costo |
|---|---|---|---|
| **Cámara pixel-perfect** (1 unidad = 1 px CSS en z=0) | [Taotajima] (`z = 0.5·H/tan30° ≈ 0.866·H`, fov 60), [Unseen] (z=1500, `fov = 2·atan(h/2/1500)`) | Los planos se dimensionan con `getBoundingClientRect()` sin conversiones | Bajo; las lecturas de layout son el único riesgo |
| **Placeholders DOM + lectura por frame** | [Junni] (`getBoundingClientRect()` del placeholder cada frame), [Unseen] (`dom2webgl`, `position.y = fullHeight/2 − bcr.y − bcr.height/2 + glProps.y − smoothScroll`) | El DOM define layout y responsive; el canvas copia posición y tamaño | Medio: cachear rects (como el `ScrollDomRange` de [Oryzo]) |
| **Progreso de scroll → uniforms** (sin planos DOM) | [Utsubo] (`oneProgress`...`fiveProgress`, `oneEnd`, `twoIntro`), [Shader] (`localProgress` por página), [Oryzo] (ratio `r` en viewports), [Guillaume Gouessan] (timeline GSAP pausada con scrub) | El scroll suavizado se convierte en números; el DOM solo conmuta clases | Muy bajo |

Snippet: cámara pixel-perfect + sincronía de un plano con un elemento DOM, usando rects cacheados.

```js
const DIST = 1000;
function fitCamera(camera) {
  camera.fov = 2 * Math.atan(innerHeight / 2 / DIST) * 180 / Math.PI; // 1 u = 1 px en z=0
  camera.aspect = innerWidth / innerHeight;
  camera.position.z = DIST;
  camera.updateProjectionMatrix();
}

const items = [];                                  // { el, mesh, top, left, w, h }
function measure() {                               // llamar en resize y tras cargar fuentes/imágenes
  for (const it of items) {
    const r = it.el.getBoundingClientRect();
    it.top = r.top + scrollY; it.left = r.left; it.w = r.width; it.h = r.height;
    it.mesh.scale.set(it.w, it.h, 1);
  }
}
function syncPlanes(smoothScrollY) {               // por frame: sin leer layout
  for (const it of items) {
    const y = it.top - smoothScrollY;
    it.mesh.position.set(
      it.left + it.w / 2 - innerWidth / 2,
     -(y + it.h / 2 - innerHeight / 2),
      0,
    );
    it.mesh.visible = y < innerHeight && y + it.h > 0;   // culling barato
  }
}
```

Importante: el scroll que se pasa a `syncPlanes` debe ser **el mismo valor suavizado** que mueve el DOM (Lenis, ASScroll...). [Unseen] usa `smoothScroll`; si mezclas scroll nativo con DOM suavizado, el plano "nada".

### 3.3 Scroll → uniforms (suavizado independiente del framerate)

Patrón de [Utsubo], [Oryzo] y [Summer Afternoon]: nunca asignes el progreso crudo; amortigua con `1−e^(−k·dt)`. Valores medidos en [Oryzo]: k = 12 (scroll), 10 (subrayados, zoom box), 5 (mirada de cámara al mouse). [Summer Afternoon] aplica `1−(1−k)^ratio` con `ratio = min(5, delta/16.67)`.

```js
import Lenis from 'lenis';
const lenis = new Lenis({ lerp: 0.1 });            // [Locomotive] 0.1, [Junni] duration 7 (cola larga), [Oryzo] k=12 propio
const target = { progress: 0, velocity: 0 };
lenis.on('scroll', ({ progress, velocity }) => { target.progress = progress; target.velocity = velocity; });

const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
let last = performance.now();

function tick(now) {
  const dt = Math.min((now - last) / 1000, 1 / 20); last = now;   // tope de dt
  lenis.raf(now);
  uniforms.uProgress.value = damp(uniforms.uProgress.value, target.progress, 8, dt);
  uniforms.uVelocity.value = damp(uniforms.uVelocity.value, target.velocity, 6, dt);
}
```

### 3.4 Loaders, gates y precalentamiento de shaders

| Sitio | Estrategia |
|---|---|
| [Utsubo] | Preloader con % real; 100 % se mantiene mientras se compilan pipelines TSL (`compileObjectsAsync`) hasta `renderedReady` (≈11 s en iGPU HD 620); botón `#start` desbloquea audio |
| [Shader] | `progress = 0.8·contentProgress + 0.2·videoProgress`; en caché fría la barra mide también shaders compilados / solicitados (warm-up); transición boot→hero con spring |
| [Oryzo] | El preloader espera todo lo registrado en `preInit` (mallas, texturas, MSDF, Rive) + compilación de shaders (un material por frame); splats con `preload:false` |
| [Unseen] | `renderer.compile` previo, `renderer.initTexture`, cortina que sube con el % de assets; botón Enter/"sin audio" |
| [Summer Afternoon] | Todo el mundo se carga detrás del loader; `scene._upload()` sube materiales (57 fuentes ≈ 28 programas); sin Enter, el audio espera al primer gesto |
| [Homunculus] | Preloader por hitos propios (5 pasos) + click; carga 47 texturas + 39 shaders + 5 modelos + audio antes del gate, 4 en paralelo |
| [Guillaume Gouessan] | Barra de 13 assets (glb + 12 lightmaps); termina con `Promise.all`, no con `load` |
| [Taotajima] | Preloader incluye el rasterizado del texto y la descarga de los 2 primeros videos (máx. 2 conexiones) |
| [Locomotive] | Preloader dirigido por tipografía; el 3D se inicializa por módulo al entrar al container |

Patrón recomendado: **gate explícito** (botón o primer gesto) que además desbloquea audio, tras `await` de assets + `compileAsync`.

```js
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { KTX2Loader } from 'three/addons/loaders/KTX2Loader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

const manager = new THREE.LoadingManager();
manager.onProgress = (_url, loaded, total) => setProgress(loaded / total);   // progreso REAL

const draco = new DRACOLoader(manager).setDecoderPath('/draco/');            // decoder local, no unpkg
const ktx2  = new KTX2Loader(manager).setTranscoderPath('/basis/').detectSupport(renderer);
const gltf  = new GLTFLoader(manager)
  .setDRACOLoader(draco).setKTX2Loader(ktx2).setMeshoptDecoder(MeshoptDecoder);

export async function boot() {
  const [hero, env] = await Promise.all([gltf.loadAsync('/glb/hero.glb'), loadEnv('/hdr/studio.jpg')]);
  scene.add(hero.scene);
  await renderer.compileAsync(scene, camera);       // warm-up: evita jank al primer frame visible
  setProgress(1);
  await waitForGate();                              // click "Enter": también desbloquea audio
}
```

### 3.5 Compresión y formatos de assets

| Sitio | Geometría | Texturas | Otros | Peso reportado |
|---|---|---|---|---|
| [Utsubo] | Draco + Meshopt (GLB 17,6 MB; `cheetah_minimal` 4,78 MB) | KTX2/Basis (18 archivos ≈28,6 MB) | EXR (bakes de animación) 3,9 MB, HDR 1,7 MB, MSDF `.ktx2` | ≈54 MB diferidos tras preloader |
| [Locomotive] | Draco (anillo 711 KB; escaneos ≈650 KB c/u) | JPG envmap 24 KB; **KTX2/Meshopt nunca configurados** | decoder Draco desde unpkg | 3D total modesto frente al video del hero (≈15,2 MB) |
| [Unseen] | 12 GLB Draco ≈360 KB | 14 KTX2 ≈2,5 MB (`room-1.ktx2` 941 KiB) | `basis_transcoder.wasm` 488 KB, `draco_decoder.wasm` 274 KB | ≈7,1 MB total de la página |
| [Summer Afternoon] | 58 `.bin` propios (cabecera ASCII + JSON + Draco) = 696 KB | 8 KTX2 = 2,6 MB + PNG/JPG ≈6 MB en workers | audio 3,1 MB (no diferido) | 8 MB transferidos, ≈15,7 MB decodificados |
| [Oryzo] | `.buf` propio (sin glTF/Draco/KTX2) | webp, avif, png (LUTs) | splats `.sog` 3,0 MB + 475 KB; animación por texturas | ≈15 MB, 142 recursos |
| [Guillaume Gouessan] | `scene.glb` 565 KB **sin Draco** (18 367 triángulos) | 12 lightmaps `.hdr` ≈1,19 MB gzip (≈66 % del peso) | RGBE | ≈1,8 MB |
| [Homunculus] | 5 GLB (face 503 KB sin Draco) | webp (`diffuse.webp` 1,75 MB) | 10 videos de 15–60 MB con `preload="auto"` (anti-patrón) | 13,75 MB inicial |
| [Shader] | GLB Draco (KTX2/Meshopt: solo presentes en three, sin archivos vistos) | atlas MSDF | secuencia AVIF prehorneada del apretón, HLS Mux | 3,66 MB (HLS aparte) |

Flujo recomendado (herramientas citadas por los análisis: `gltf-transform`, `toktx`):

```bash
# Geometría: Draco (GLB pequeño) o Meshopt (mejor para animación/skin)
npx gltf-transform optimize in.glb out.glb --compress draco --texture-compress webp
# Texturas para GPU: KTX2/Basis (UASTC para normales, ETC1S para color)
toktx --t2 --encode uastc --uastc_quality 2 --genmipmap normal.ktx2 normal.png
toktx --t2 --encode etc1s --clevel 2 --genmipmap albedo.ktx2 albedo.png
```

Reglas: normal maps en UASTC, albedo en ETC1S; decoders (`draco/`, `basis/`) autoalojados y con `Cache-Control` largo; nada de `?v=Math.random()` en producción ([Homunculus] lo hace y pierde caché entre visitas).

### 3.6 DPR y calidad adaptativa

| Sitio | Política |
|---|---|
| [Utsubo] | `detect-gpu`: `dpr = tier===3 ? 1.4 : (WebGPU ? 1.2 : 1.1)`; vendor lento → 1; móvil 1; `collectFps` cada 15 frames (ventana 5) |
| [Oryzo] | `min(1.5, dpr)` y tope de **2560×1440** px; `antialias:false` con TAA/FXAA/SMAA |
| [Shader] | `dpr:[1,1.5]`, `reducedMemoryMode` (RT UnsignedByte), bloom solo si `!isMobile && !reducedMemoryMode` |
| [Summer Afternoon] | `min(dpr,1.5)` × multiplicador; `AdaptiveDPR` (espera 2 s, mide cada 4 s, paso .1, mínimo .7, umbrales 30/60 fps, `pingPongLimit 4`); si el multiplicador <.9 el shadow map dinámico baja a la mitad |
| [Unseen] | `min(dpr,2)`; `FPSChecker` (5 muestras de 600 ms); MSAA del composer 2 / 1 / 0 (touch) |
| [Locomotive] | `min(ancho<1024 ? 2 : 1.5, dpr)` |
| [Homunculus] | `min(dpr, 1.75)` |
| [Junni] / [Taotajima] | `min(2, dpr)` |
| [p5aholic] | 1.5 (fondo) / 2 (principal) |
| [Guillaume Gouessan] | **sin tope** (anti-patrón: DPR 3 = 9× píxeles) |

```js
// Adaptive DPR minimalista (parámetros de [Summer Afternoon], código original)
export function adaptiveDPR(renderer, { max = 1.5, min = 0.7, step = 0.1, low = 30, high = 60 } = {}) {
  let mult = 1, frames = 0, acc = 0, since = performance.now();
  return function onFrame(dt) {                      // dt en segundos, llamar cada frame
    acc += dt; frames++;
    if (performance.now() - since < 4000) return;    // mide en ventanas de 4 s
    const fps = frames / acc; frames = 0; acc = 0; since = performance.now();
    if (fps < low && mult > min / max)  mult = Math.max(min / max, mult - step);
    else if (fps > high && mult < 1)    mult = Math.min(1, mult + step);
    renderer.setPixelRatio(Math.min(devicePixelRatio, max) * mult);
  };
}
```

### 3.7 Ciclo de vida: dispose, contexto perdido, pausa

- **dispose por página**: [Unseen] usa un `resourceTracker` que hace `dispose()` al salir de cada página; [Locomotive] destruye el WebGL en cada salida.
- **Contexto perdido**: [Junni] hace `location.reload()` en `webglcontextlost`; [Shader] `renderer.onDeviceLost → location.reload()` tras 1 s (salvo `reason:"destroyed"`). Mejor: intenta `webglcontextrestored` y reconstruye; si falla, recarga.
- **Pausa**: [p5aholic] solo actualiza cada canvas con `needsUpdate` y apaga el de fondo al entrar a un experimento; [Oryzo] oculta secciones inactivas con `visibility:hidden`; [Taotajima] mantiene reproduciendo solo los 2 videos visibles.
- **Video-texturas**: [Junni] decodifica 5 `VideoTexture` simultáneas (anti-patrón); [Taotajima] descarga completo por XHR→blob (máx. 2 conexiones) y solo actualiza 2 texturas a la vez.

### 3.8 Render fuera del hilo principal (OffscreenCanvas)

Solo [Utsubo] lo hace: `canvas.transferControlToOffscreen()` + Comlink; si no hay OffscreenCanvas importa el renderer en el hilo principal. El DOM envía eventos (puntero, progreso) y recibe `loadProgress`/`renderedReady`. Beneficio medido: el hilo principal queda libre para Lenis/UI. Costo: depuración (`?debug` desactiva el worker).

```js
// main.js
const worker = new Worker(new URL('./gl.worker.js', import.meta.url), { type: 'module' });
if ('transferControlToOffscreen' in canvas) {
  const off = canvas.transferControlToOffscreen();
  worker.postMessage({ type: 'init', canvas: off, w: innerWidth, h: innerHeight, dpr: Math.min(devicePixelRatio, 1.5) }, [off]);
  addEventListener('pointermove', (e) => worker.postMessage({ type: 'pointer', x: e.clientX / innerWidth, y: 1 - e.clientY / innerHeight }));
  lenis.on('scroll', ({ progress }) => worker.postMessage({ type: 'scroll', progress }));
} else { import('./gl.main-thread.js').then((m) => m.init(canvas)); }   // fallback

// gl.worker.js
import * as THREE from 'three';
let renderer, scene, camera;
self.onmessage = ({ data }) => {
  if (data.type === 'init') {
    renderer = new THREE.WebGLRenderer({ canvas: data.canvas, antialias: false });
    renderer.setPixelRatio(data.dpr); renderer.setSize(data.w, data.h, false);   // false: el style no existe en worker
    scene = new THREE.Scene(); camera = new THREE.PerspectiveCamera(45, data.w / data.h, 0.1, 100);
    renderer.setAnimationLoop(() => renderer.render(scene, camera));
  }
  // pointer / scroll: actualizar uniforms
};
```

### 3.9 Un compositor de escenas por render target

[Shader] renderiza **cada página a su propio render target** (HalfFloat; UnsignedByte con `reducedMemoryMode`) y un compositor mezcla dos páginas (`fade | direct | overlay | below`) antes del pase final; la UI (uikit/MSDF) va en otra textura. [Homunculus] compone ≈7 RT (escena 1, blur separable a 0.75×, efectos a 0.5×, ruido 512², transición 0.3×, estelas 512², escena 2) en un plano con shader `display`. [Unseen] usa `EffectComposer` con `SavePass`, `TransitionPass` y `screenFxPass` al final. Ventaja: transiciones y postproceso por página sin tocar las escenas. Costo: memoria de RT × DPR.

---

## 4. Catálogo de técnicas

### T01. Escena 3D de hero con modelo

**Quién y cómo**

- [Locomotive]: anillo "Dynasty" en `.c-ring` (440×616), `ring.compressed.glb` 711 000 B (Draco) + `studio_blur_small.jpg` (24 KB) → PMREM como `scene.environment`, `environmentIntensity 1.8`; materiales gold y black `MeshStandardMaterial`; las mallas "diamond" se sustituyen por **dos pasadas de un `RawShaderMaterial` propio** (cara trasera `uOpacity 1, uLuminosity 3`; frontal `uOpacity .92, uLuminosity 1.2`); `OrbitControls` con `autoRotate`; tone mapping AgX; `antialias:false`. Escaneos fotogramétricos rigged (`ModelViewer`, 28 GLB ≈0,65 MB, luz horneada con `AmbientLight` intensidad 6, `touches={}` para dejar scrollear en móvil).
- [Homunculus]: cabeza `face.glb` (503 KB, huesos para cuello, párpados, cejas, boca), piel con `ShaderMaterial` sobre `UniformsLib.standard` y máscara `face_mask.png` distorsionada con onda radial; cuello con **doble lerp** (`mx = lerp(mx, px, .1·_d)` y luego `rot = lerp(rot, target, .04·_d)`) para movimiento pesado; modo idle (mira a un punto cada 2 s), parpadeo aleatorio y lip-sync fingido por visemas.
- [Utsubo]: guepardo skinned `cheetah_minimal.glb` (4,78 MB) con **pelo shell fur** (`shellCount`, `hairBodydensity 506`, `furDistance 13e-5`), PBR, DOF, humo volumétrico en billboards.
- [Guillaume Gouessan]: cuarto nocturno horneado (ver T03), 2 `PointLight` (#FF0000 y #00FF00, intensidad 0.5), tone mapping Reinhard, hitboxes invisibles con raycast (lámpara, libreta, mouse).
- [Shader]: `computer.glb` (PET), teléfonos, trituradora, corbata; video HLS como textura en la pantalla del monitor.
- [Oryzo]: posavasos y mano esqueletal con shader de rim/halo, escritorio con splats (T12).
- [p5aholic]: título SVG extruido (`ExtrudeGeometry` depth 30, sin normales) sombreado 100 % por shader.

**Costo**: medio–alto. Datos: modelo único 0,5–5 MB; el costo real lo ponen sombras, PBR y post. [Shader] y [Utsubo] reportan que en una iGPU Intel HD 620 llegan a ≈12 fps o tardan ≈11 s en estar listos.

**Fallback**: imagen/video del render como póster (patrón de [Kokuyo] y [Google Caps], ver T18); [Utsubo] cambia titulares a DOM en GPUs lentas; [Locomotive] deja scrollear en touch (`touches={}`).

**Snippet** (hero con GLB + entorno PMREM + órbita amortiguada ligada al scroll):

```js
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
const pmrem = new THREE.PMREMGenerator(renderer);

async function loadEnv(url) {                       // .hdr o .jpg equirectangular pequeño (24 KB basta con luz de estudio)
  const loader = url.endsWith('.hdr') ? new RGBELoader() : new THREE.TextureLoader();
  const tex = await loader.loadAsync(url);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  if (!url.endsWith('.hdr')) tex.colorSpace = THREE.SRGBColorSpace;
  const env = pmrem.fromEquirectangular(tex).texture; tex.dispose();
  scene.environment = env; scene.environmentIntensity = 1.8;
  return env;
}

const state = { theta: 0, phi: Math.PI / 2, r: 4, tTheta: 0, tPhi: Math.PI / 2 };
function updateOrbit(dt, scrollProgress, pointer) {
  state.tTheta = scrollProgress * Math.PI * 2 + pointer.x * 0.3;   // el scroll da la vuelta al objeto
  state.tPhi   = Math.PI / 2 - pointer.y * 0.15;
  const k = 1 - Math.exp(-6 * dt);                                 // amortiguación independiente del framerate
  state.theta += (state.tTheta - state.theta) * k;
  state.phi   += (state.tPhi   - state.phi)   * k;
  camera.position.setFromSphericalCoords(state.r, state.phi, state.theta);
  camera.lookAt(0, 0, 0);
}
```

---

### T02. Escenas 3D guiadas por scroll

**Quién y cómo**

- [Utsubo]: un solo `rAF` → `lenis.raf`; Lenis emite `progress` y el sitio lo traduce a uniforms por sección (`oneProgress`...`fiveProgress`, `oneEnd`, `twoIntro`, `oneMagnet`, `endMagnet`). El DOM solo conmuta clases; hay un "magnet" final de 7 s `sine.inOut`. Cámara con keyframes por escena (`position4Interaction [.84,.84,7.14]`, `position5 [0,3,20.5]`). Scroll virtual: `html{overflow:hidden}`.
- [Shader]: Lenis 1.3.3 + Lenis Snap; `localProgress` por página gobierna cámara y objetos (recorrido de la oficina, giro de la corbata, frames del apretón); `scrollVelocity` alimenta el motion blur (.05–.5).
- [Oryzo]: scroll propio (`wheelEaseCoeff=12`, clamp ±200); secciones como escenarios `fixed` con progreso `r` en viewports; hand scrub `r 0→5.5`, wearable `E 0→6`.
- [Guillaume Gouessan]: "FakeScroll" (lerp 0.1) + timeline GSAP pausada que se escrubea (velo, dolly, tilt). `none` como ease.
- [Unseen]: cámara por camino con lerp (.075 / .02) + paralaje de mouse; transiciones `power4.inOut` 1,5–3 s.
- [Locomotive]: órbita del anillo ligada al scroll (progreso con `bezier(.4,0,1,1)`).

**Costo**: bajo si el scroll solo escribe uniforms; alto si cada sección carga assets nuevos (por eso el preloader de [Utsubo] y [Oryzo]).

**Fallback**: sin WebGL, cada "capítulo" como sección con imagen/video sticky (receta "sin WebGL" de [Oryzo] §14.1 y [Kokuyo]).

**Snippet** (tabla de secciones → progreso local 0..1 para uniforms):

```js
// Cada sección ocupa N viewports de scroll virtual; devolvemos progreso local por sección
const sections = [{ id: 'one', len: 2 }, { id: 'two', len: 3 }, { id: 'three', len: 2 }];
let acc = 0; for (const s of sections) { s.start = acc; acc += s.len; }
const total = acc;

export function sectionProgress(globalProgress /* 0..1 de Lenis */) {
  const v = globalProgress * total;
  const out = {};
  for (const s of sections) out[s.id] = THREE.MathUtils.clamp((v - s.start) / s.len, 0, 1);
  return out;                                       // { one:1, two:.37, three:0 }
}
// en el frame: for (const [id, p] of Object.entries(sectionProgress(sp))) uniforms[id + 'Progress'].value = p;
```

---

### T03. Iluminación horneada y sombreado toon por rampas

**Quién y cómo**

- [Guillaume Gouessan]: 12 lightmaps Radiance `.hdr` (Room 512², Mouse 64²) horneadas en Blender, `MeshLambertMaterial({lightMap, lightMapIntensity:1, dithering:true})` con `uv2 = copia de uv`; `FloatType` en desktop si hay `EXT_color_buffer_float`, `UnsignedByteType` (RGBE 8 bits) en móvil. Solo 2 luces dinámicas. Sin post. 18 367 triángulos.
- [Unseen]: "sin luces dinámicas"; texturas KTX2 horneadas (`room-1`, `room-2`), `MeshBasicMaterial`; `MatCap` en arcos y suelo de `/projects/`.
- [Summer Afternoon]: uber-shader toon: color final = **rampa (`tRamp`) por `dot(N,L)·sombra`**, con índice de fila por vértice (rampas 48–57/63 para terreno, 79 para piel); sombra dinámica 2048² ortográfica (±12 u) que sigue al jugador + **sombra estática del nivel** (8192² desktop / 4096² móvil, renderizada una vez); niebla en HSV (40–300 u: V→.6, S→.3 sin tocar el matiz).

**Costo**: bajo (sin luces dinámicas, shaders de 1 textura). Es el camino con mejor relación calidad/peso.

**Fallback**: el mismo; funciona en móvil. Para móvil reduce la lightmap (4096 en [Summer Afternoon]).

**Snippet A** (lightmap en three moderno):

```js
geometry.setAttribute('uv1', geometry.attributes.uv.clone());   // r151+: uv2 → uv1 + texture.channel
lightMap.channel = 1;                                           // RGBELoader devuelve lineal; no marques sRGB
const mat = new THREE.MeshLambertMaterial({
  color: 0x9aa7b0, lightMap, lightMapIntensity: 1, dithering: true,   // dithering evita banding en penumbras
});
```

**Snippet B** (sombreado toon por rampa con fila por vértice):

```glsl
// vertex
attribute float aRampRow;                 // 0..1, fila de la rampa por pieza (piel, ropa, pasto...)
varying vec3 vN; varying float vRow; varying vec3 vWPos;
void main(){
  vN = normalize(mat3(modelMatrix) * normal);
  vRow = aRampRow;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWPos = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
// fragment
vec3 rgb2hsv(vec3 c){
  vec4 K = vec4(0., -1./3., 2./3., -1.); vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
  vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r)); float d = q.x - min(q.w, q.y);
  return vec3(abs(q.z + (q.w - q.y) / (6. * d + 1e-10)), d / (q.x + 1e-10), q.x);
}
vec3 hsv2rgb(vec3 c){
  vec3 p = abs(fract(c.xxx + vec3(0., 2./3., 1./3.)) * 6. - 3.);
  return c.z * mix(vec3(1.), clamp(p - 1., 0., 1.), c.y);
}
uniform sampler2D tRamp; uniform vec3 uLightDir; uniform vec3 uFogColor; uniform vec2 uFog;
varying vec3 vN; varying float vRow; varying vec3 vWPos;
void main(){
  float ndl = max(dot(normalize(vN), normalize(uLightDir)), 0.0);
  vec3 col = texture2D(tRamp, vec2(ndl, vRow)).rgb;            // la rampa pintada a mano define el look
  float d = distance(cameraPosition, vWPos);
  float f = smoothstep(uFog.x, uFog.y, d);
  // niebla "pintada": baja saturación y valor sin cambiar el matiz (HSV)
  vec3 hsv = rgb2hsv(col);
  hsv.y = mix(hsv.y, 0.3, f);
  hsv.z = mix(hsv.z, 0.6 * hsv.z, f);
  col = hsv2rgb(hsv);
  gl_FragColor = vec4(col, 1.0);
}
```

Nota: la niebla sigue la idea de [Summer Afternoon] (entre 40 y 300 u: V→.6, S→.3 sin tocar el matiz); aquí se aplica con `f` como factor de mezcla.

---

### T04. Galerías, carruseles y listas WebGL (imagen/video como plano)

**Quién y cómo**

| Sitio | Qué es | Detalles medidos |
|---|---|---|
| [Junni] | Rodillo ("drum roll") de 5 videos en la home; lista/rodillo en `/works`; miniaturas "siguiente" | `PlaneGeometry(1,1,100,100)` + `ShaderMaterial`; `VideoTexture` desde `works/{slug}.mp4` (`_min.mp4` en móvil); `uProgress` lo calcula el `rotationX` de un `<li>` CSS 3D (**el WebGL es esclavo del CSS**); toggle `uType` list↔drumroll en 0.4 s `sine.out`; expansión a pantalla completa con retraso por `uv.x` |
| [Taotajima] | 19 `ThreeListItem` (325×183) + slides a pantalla completa + blob PLAY | Cámara pixel-perfect; mallas densas; texturas `LinearFilter` sin mipmaps; `needsUpdate` solo si `video.readyState > HAVE_CURRENT_DATA` |
| [Shader] | Carrusel film-strip de proyectos con `VideoTexture` HLS | Drag 10 px · tope 20 % · confirma 10 % · rueda bloqueada 700 ms · reset 150 ms; spring del índice 100/20 (probable) |
| [p5aholic] | Tira de 34 miniaturas | `CanvasTexture` de 1936×288 **redibujada por frame** con Canvas 2D (imágenes de 512×288 con margen 100 px); `PlaneGeometry(450, …, 50, 1)` ondulado en vertex (`z += 10·(1+sin(x·0.04 − t))·0.5`) |
| [SBS Storyline] | Mundo 2.5D de planos (fotos, videos, tickers) arrastrable | Carga lazy por distancia a la cámara (cargar si \|dx\|<9 u y \|dy\|<6 u; animar si <2.5/<2); `ThumbnailMaterial` (negativo→revelado) |
| [Unseen] | Tarjetas `PlaneGeometry(1,1,12,12)` curvadas por scroll; esfera de tarjetas arrastrables en `/world/` | `u_bendPoint`, `u_velocity`, CA en bordes |
| [Locomotive] | (no WebGL) secuencia de 100 JPG (≈32 KB) en `<canvas>` 2D 210×350 | alternativa barata a un modelo 3D |

**Costo**: medio. Cada `VideoTexture` decodifica en GPU; [Junni] descarga 5 videos (≈12,1 MB) en paralelo y [Taotajima] baja videos completos como blob. Texturas de video activas: pocas (2).

**Fallback**: [Taotajima] usa `stills` (`/images/shot/*.jpg`) en móvil y Safari (`videoUsing = pc && !safari`); [Junni] `_min.mp4` por UA; [p5aholic] bloquea móvil y Safari con un aviso (anti-patrón: no lo copies).

**Snippet** (plano con video en rodillo; curva cilíndrica en vertex, unidades en px con cámara pixel-perfect):

```js
const video = Object.assign(document.createElement('video'), { src, muted: true, loop: true, playsInline: true, crossOrigin: 'anonymous' });
video.play();
const tex = new THREE.VideoTexture(video); tex.colorSpace = THREE.SRGBColorSpace;
tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;   // los 3 sitios usan LinearFilter para video

const mat = new THREE.ShaderMaterial({
  transparent: true,
  uniforms: { uMap: { value: tex }, uScroll: { value: 0 }, uRadius: { value: 900 }, uActive: { value: 1 } },
  vertexShader: /* glsl */`
    uniform float uScroll; uniform float uRadius; varying vec2 vUv; varying float vShade;
    void main(){
      vUv = uv;
      vec3 p = position;                       // plano ya escalado a px (mesh.scale)
      float y = p.y + uScroll;                 // desplazamiento del rodillo
      float a = clamp(y / uRadius, -1.45, 1.45);
      p.y = uRadius * sin(a);                  // envuelve el plano en un cilindro horizontal
      p.z = uRadius * (cos(a) - 1.0);
      vShade = cos(a);                         // las filas lejanas se oscurecen
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }`,
  fragmentShader: /* glsl */`
    uniform sampler2D uMap; uniform float uActive; varying vec2 vUv; varying float vShade;
    void main(){
      vec4 c = texture2D(uMap, vUv);
      gl_FragColor = vec4(c.rgb * mix(0.55, 1.0, vShade), c.a * uActive * smoothstep(-0.2, 0.3, vShade));
    }`,
});
// necesita geometría subdividida en Y: new THREE.PlaneGeometry(1, 1, 1, 64)  y mesh.scale.set(w, h, 1)
```

Para "cover" 16:9 sobre cualquier aspecto, calcula `uvRate` como [Taotajima] (`uvRate` por lado mayor) o ajusta UV en el fragment.

---

### T05. Distorsión de imágenes y transiciones entre texturas

**Quién y cómo**

- [Taotajima] (shader de slide, matemática pura, sin displacement map): `delayValue = p·(1+dx+dy) − uv.y·dy − (1−uv.x)·dx` con `delay=(1,2)`: el frente recorre la imagen en **diagonal**; `accel=(.5,2)` estira el eje Y en bandas (líneas de flujo); ondulación `w = sin(time.y·speed + uv.yx·freq)·amp` ponderada por onda triangular (solo durante la transición, 0 en reposo); `mirrored(uv)` evita franjas vacías; `rgb *= .7` al final. Apertura inicial: `mask1` 1,2 s `Quart.easeInOut` y `mask2` 1,3 s `Cubic.easeInOut` con 0,2 s de delay.
- [Unseen] (imagen `dom2webgl`): `u_texture, u_innerScale, u_innerX/Y, u_edgeFade, u_progress, u_enableBend`; parallax interno, **separación RGB con `blur9` en los bordes** (`smoothstep(.85,1,|ssCoords|)`), curvatura de papel (`u_bendPoint (130,530)`), "peel". Los planos se curvan hacia atrás según Y/velocidad de scroll.
- [Homunculus] (miniaturas con video): `strength = wave(tex waveTex, scale 4).r · wavePow(.2) · greenMask.g`, `shiftRGB .14`; la estela del puntero es un RT 512² con hasta 40 quads que crecen (`scale .6→7`) y se desvanecen (`alpha .9→0`, 1,5 s).
- [Junni]: barril asimétrico en vertex (`θ(y) = −cos(4·smoothstep(−uSpAmp, uSpAmp, y))`, −1..+0.65 rad) y expansión por columna (`startAt = uv.x·0.5`; la izquierda crece primero).
- [SBS Storyline] (`AudioStoryMaterial`): desplaza `uv.x` con `sin(vUv.y·5 + uTime·20)` cuantizada en pasos de 0.033 (bandas de cinta VHS) + `if (mod(gl_FragCoord.y, uInterlace) > 2.) discard;` (entrelazado).
- [p5aholic]: Day 34 con aberración por canal (`rScale/gScale/bScale`), glitch por filas con `random(vec2(...))`, blob refractivo.

**Costo**: bajo–medio (1–2 muestras de textura por pixel; [Unseen] usa `blur9` solo en bordes).

**Fallback**: crossfade CSS entre dos `<img>`/`<video>`; mantener el timing (1,2–1,5 s) y la curva.

**Snippet** (transición diagonal entre dos texturas con onda solo durante el movimiento):

```glsl
uniform sampler2D uA, uB; uniform float uProgress, uTime;
varying vec2 vUv;
vec2 mirrored(vec2 v){ vec2 m = mod(v, 2.0); return mix(m, 2.0 - m, step(1.0, m)); }
float tri(float x){ return 1.0 - abs(2.0 * x - 1.0); }          // 0→1→0

void main(){
  float diag  = 0.5 * vUv.x + 0.5 * (1.0 - vUv.y);               // 0..1 a lo largo de la diagonal
  float t     = clamp(uProgress * 1.6 - diag * 0.6, 0.0, 1.0);    // frente de la transición
  float e     = t * t * (3.0 - 2.0 * t);
  float wave  = sin(uTime * 1.9 + vUv.x * 4.0) * 0.02 * tri(e);   // ondulación solo en transición
  vec2 uvA = vUv + vec2(0.0,  e * 1.0 + wave);                    // A sale hacia arriba
  vec2 uvB = vUv + vec2(0.0, -(1.0 - e) * 1.0 + wave);            // B entra desde abajo
  vec4 a = texture2D(uA, mirrored(uvA));
  vec4 b = texture2D(uB, mirrored(uvB));
  gl_FragColor = vec4(mix(a.rgb, b.rgb, e) * 0.7, 1.0);           // 0.7: oscurece como [Taotajima] para legibilidad
}
```

---

### T06. Postprocesado (CRT, barril, aberración, grano, bloom, dithering, viñeta)

#### T06.a Mapa de efectos por sitio

| Efecto | Sitio y valores medidos |
|---|---|
| **Lente / barril / CRT** | [Shader]: `uv' = (uv−.5)·(1 + r²·(k·√r²))·(1−k·c) + .5 + k·c·.5`, `c = mix(0.3655, 0, borders)`, `k = lensDistortion` (0–.25), máscara CRT redondeada (SDF .04); pantalla de boot "BIOS" como textura. [Unseen]: barril + `u_bendAmount −.15`, `u_maxDistort .4` (5 durante la intro). [SBS Storyline]: `BarrelEffect` con `K1 = −0.02·(5.5·strength)` (matemática pincushion pese al nombre), fuerza 1↔0 con muelle 40/30 |
| **Aberración cromática** | [Shader]: **vertical** (en Y), `shift = 0.001·length((uv−.5)·aspect·2)·2·chromAb`, se reduce a la mitad donde hay UI. [Unseen]: espectral de 5 iteraciones con `spectrum_offset(t)`. [Homunculus]: 3 muestras (`w = effectCol.r·0.016`, factores 1/.6/.3). [Oryzo]: halo anamórfico con desplazamiento RGB dentro del bloom |
| **Grano** | [Shader]: `fract(sin(dot(uv,(12.9898,78.233)))·43758.5453 + time·noiseVelocity)` ponderado gaussiano σ=.7; `color += g·(1−color)·noiseIntensity` (solo oscuros); `0.037·noiseIntensity·k`, ×0.65 en móvil. [Unseen]: `hash12(gl_FragCoord.xy + u_time)` ≈7 %. [Homunculus]: `− noise.r·0.16` más `.gl-sand` DOM |
| **Bloom** | [Shader]: umbral .54, intensidad 2, radio .78, smooth .24 (hero); solo si `!isMobile && !reducedMemoryMode`. [Oryzo]: cadena gaussiana de **5 niveles**, máscara interior/exterior, perfiles (bloom 1.4, 2.5, 6 en stack...) |
| **Dithering** | [Oryzo]: `dither 1/255` con hash por frame en el pase `Final`. [Guillaume Gouessan]: `dithering:true` en Lambert. [SBS Storyline]: `useEdgeDither` con define con typo (`e0USE_EDGE_DITHER`), probable que nunca se active |
| **Viñeta** | [Shader]: radio/suavidad/intensidad por página (p. ej. `.5/.3/.1`). [SBS Storyline]: **aurora aditiva** con dos simplex teñidos `#6894AB`/`#FFAE00` en modo *screen*. [Unseen]: `pow(uv.x·uv.y·20,.05)` casi nula |
| **Tilt-shift / DOF** | [Homunculus]: `blurNum = clamp(abs(uv.y − 0.5)·2.5, 0, 1)`. [Oryzo]: Bokeh (focus .75/focal .25 en footer; calidad 0 en móvil). [Utsubo]: DOF configurado (`aperture .025`, `maxblur .0125`) sin confirmar |
| **Motion blur / afterimage** | [Shader]: motion blur por `scrollVelocity` (.05–.5). [Utsubo]: `AfterImage` condicionado (damp .84). [Unseen]: `AfterimagePass` en `/world/` con `damp = clamp((abs(vx)+abs(vy))·.03, 0, .7)` |
| **Sepia, contraste, saturación, brillo** | [Shader] por página (tabla de 7 perfiles: hero sepia .22, brightness 1.2; office sepia .81, sat .56, CA 2.5). [Utsubo]: CDL `contrastAmount 1.15` |
| **Tone mapping** | [Shader]: Neutral (Khronos) `startCompression .76, desaturation .15`. [Locomotive]: AgX. [Guillaume Gouessan]: Reinhard. [Oryzo]: ACES en materiales |
| **LUT 3D** | [Summer Afternoon]: LUT tetraédrica en el triángulo final (`introShader`/`baseShader`) + SMAA |
| **TAA** | [Oryzo]: historia .8, Catmull-Rom, clamp 3×3 (alternativa a FXAA/SMAA) |

**Costo**: la fuente principal de gasto de GPU. [Oryzo] ≈12 fps en HD 620 (splats + TAA + bloom 5 niveles + 16 muestras de blur por panel). [Homunculus] ≥7 RT + 2 blurs por frame. Medidas de contención observadas: bloom y grano reducidos en móvil, calidad de bokeh 0, `reducedMemoryMode`, blur a ½ res ([Locomotive]).

**Fallback**: apagar bloom/DOF/afterimage primero; luego grano (se puede hacer con una textura PNG animada por CSS, como `noise.png` en [Junni]); el último en apagarse debería ser el tone mapping/viñeta (casi gratis).

**Snippet** (pase final único: barril + aberración vertical + grano + viñeta + dither anti-banding). Render de la escena a un RT y este quad al canvas:

```js
const rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });  // MSAA en el RT: ver [p5aholic] (8) / [Unseen] (2)
const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
  depthTest: false, depthWrite: false,
  uniforms: { tScene: { value: rt.texture }, uTime: { value: 0 }, uBarrel: { value: 0.12 },
              uChroma: { value: 1.0 }, uGrain: { value: 0.05 }, uVig: { value: 0.5 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tScene; uniform float uTime, uBarrel, uChroma, uGrain, uVig; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec2 c = vUv - 0.5;
      vec2 uv = 0.5 + c * (1.0 + uBarrel * dot(c, c));                 // barril: k>0 comprime los bordes
      float s = 0.002 * uChroma * length(c * 2.0);                     // CA vertical, crece hacia el borde
      vec3 col = vec3(texture2D(tScene, uv - vec2(0., s)).r,
                      texture2D(tScene, uv).g,
                      texture2D(tScene, uv + vec2(0., s)).b);
      float inside = step(0., uv.x) * step(uv.x, 1.) * step(0., uv.y) * step(uv.y, 1.);
      float g = hash(gl_FragCoord.xy + fract(uTime) * 97.0) - 0.5;
      col += g * uGrain * (1.0 - col);                                 // grano que se nota más en oscuros
      col *= mix(1.0, smoothstep(0.9, 0.3, length(c)), uVig);          // viñeta
      col += (hash(gl_FragCoord.xy + 13.0) - 0.5) / 255.0;             // dither 1/255 anti-banding
      gl_FragColor = vec4(clamp(col, 0., 1.) * inside, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
}));
const post = new THREE.Scene(); const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); post.add(quad);

function renderFrame(t) {
  renderer.setRenderTarget(rt); renderer.render(scene, camera);
  renderer.setRenderTarget(null); quad.material.uniforms.uTime.value = t * 0.001;
  renderer.render(post, postCam);
}
// resize: rt.setSize(innerWidth * dpr, innerHeight * dpr)
```

#### T06.b Dithering estilizado (look "1-bit / retro")

Ninguno de los 14 sitios usa dithering ordenado como **estilo** visual; todos lo usan solo contra el banding (ver tabla). Si el brief pide estética dithered, este snippet es una técnica genérica de referencia, no extraída de las fuentes:

```glsl
// Bayer 4x4 + cuantización de color (post sobre tScene)
uniform sampler2D tScene; uniform float uLevels; uniform float uPixel; varying vec2 vUv;
float bayer4(vec2 p){
  ivec2 i = ivec2(mod(p, 4.0));
  int idx = i.x + i.y * 4;
  float m[16] = float[16](0.,8.,2.,10., 12.,4.,14.,6., 3.,11.,1.,9., 15.,7.,13.,5.);
  return (m[idx] + 0.5) / 16.0;
}
void main(){
  vec2 px = floor(gl_FragCoord.xy / uPixel);                 // tamaño del "pixel" dithered (2–4 px)
  vec3 c = texture2D(tScene, (px + 0.5) * uPixel / vec2(textureSize(tScene, 0))).rgb;
  float t = bayer4(px) - 0.5;
  c = floor(c * uLevels + t + 0.5) / uLevels;                // uLevels: 2 = 1-bit por canal
  gl_FragColor = vec4(c, 1.0);
}
```

---

### T07. Fluido interactivo (campo de velocidad que deforma el render)

**Quién y cómo**

- [Unseen]: simulación 2D tipo Stam (splat → divergencia → presión por Jacobi → resta de gradiente); `resolution 128` global / `256` en home; `force 20/50`, `iterations 1/2`, `mouseRadius .2/.008`, `pressure .999`, `viscosity .999`. El mouse hace raycast sobre el agua en home. El campo alimenta: agua (`uFluidTexture`, `uDistortionAmount .013`), titular del hero (desplazamiento + tinte iridiscente según intensidad del flujo) y tarjetas de proyecto (ripple).
- [Utsubo]: `Lf(undefined, 64, 256, 3, .97, .98, .8, 20, .25, .1)` = `simRes 64, dyeRes 256, iterations 3, densityDissipation .97, velocityDissipation .98, pressureDissipation .8, curlStrength 20, pressureFactor .25, radius .1`, `pointerScale 45`. Su canal rg desplaza UV (×0,001–0,01) y suma brillo en `IntroNode`. **Desactivado en móvil y GPUs lentas** (`!isMobileOrTablet && !lowSpeedVendor`).
- [Oryzo]: *screen paint* (estela de fluido del mouse): SDF de segmento, advección, ruido curl, RT a 1/4 y 1/16, radio 0–100, push 25, disipaciones .8/.985/.985/.75, curl .06×1.75. En producción `amount` = 0 (efectivamente apagado, probable).

**Costo**: medio (4–5 pases por frame a 64–256²). Es barato en resolución y caro en ancho de banda si añades blur.

**Fallback**: sin fluido, usa la **estela simple** de abajo (1 pase) o solo paralaje de mouse; en táctil, nada.

**Snippet** (estela con disipación: el núcleo "splat + decay" de un fluido, sin solver de presión; para el solver completo véase [Unseen] §8.7):

```js
const mk = () => new THREE.WebGLRenderTarget(256, 256, { type: THREE.HalfFloatType, depthBuffer: false });
let A = mk(), B = mk();
const trailMat = new THREE.ShaderMaterial({
  uniforms: { tPrev: { value: null }, uFrom: { value: new THREE.Vector2() }, uTo: { value: new THREE.Vector2() },
              uAspect: { value: 1 }, uRadius: { value: 0.08 }, uDecay: { value: 0.97 }, uForce: { value: 20 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tPrev; uniform vec2 uFrom, uTo; uniform float uAspect, uRadius, uDecay, uForce; varying vec2 vUv;
    void main(){
      vec4 prev = texture2D(tPrev, vUv) * uDecay;                      // disipación
      vec2 pa = (vUv - uFrom) * vec2(uAspect, 1.), ba = (uTo - uFrom) * vec2(uAspect, 1.);
      float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0., 1.);
      float d = length(pa - ba * h);                                   // distancia al segmento del trazo
      float s = smoothstep(uRadius, 0., d);
      vec2 vel = (uTo - uFrom) * uForce;
      gl_FragColor = prev + vec4(vel * s, s, 1.);                      // rg = velocidad, b = intensidad
    }`,
});
const pass = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), trailMat), passScene = new THREE.Scene(); passScene.add(pass);
function stepTrail(from, to) {
  trailMat.uniforms.tPrev.value = A.texture; trailMat.uniforms.uFrom.value.copy(from); trailMat.uniforms.uTo.value.copy(to);
  renderer.setRenderTarget(B); renderer.render(passScene, postCam); renderer.setRenderTarget(null);
  [A, B] = [B, A];                                                     // ping-pong
  return A.texture;                                                    // úsala como uFluid: uv += texture(uFluid, uv).rg * 0.01
}
```

---

### T08. Partículas, enjambres e instancing

**Quién y cómo**

| Sitio | Técnica | Cifras |
|---|---|---|
| [Utsubo] | `Insects`: **GPU compute** con 3 StorageBuffer (pos, pos inicial, vel) vía TSL | 2 400 partículas, volumen `[5,5,10]`, sprites `.06`, mezcla `#FFFFFF`↔`#4EB0DC`, deriva por ruido ×15,5, amortiguación `0.97^(dt·120)`, repulsión/giro del puntero (fuerza 1,2 rotacional + .3 de empuje, vel. máx .02); `Insects_Waves`: 1 000 en 6 vórtices |
| [Homunculus] | `Points` aditivos con `gl_PointSize = 8.5·rnd`; `InstancedMesh` de 1 184 quads para glifos (atlas 2048², celdas 32×32) | 340 partículas en escena 2; footer con partículas instanciadas |
| [Summer Afternoon] | GPGPU de pájaros (`GPUComputationRenderer`, textura 32×32) + VAT para el aleteo | 25 pájaros en 5 grupos; atracción .000275; fricción `.99^dtRatio`; pasto instanciado ≤500 por parche (parches de 25 u, oculto >55 u) |
| [Unseen] | Boids GPGPU (mariposas `butterfly.glb`, atlas) | `uAlignmentDistance 5, uCohesionDistance 5, uSeparationDistance 100`; pasto con `MeshSurfaceSampler` |
| [Oryzo] | **1 024 granos de café** instanciados (576 en móvil), posición/rotación en `DataTexture`, empuje del mouse | footer con bokeh |
| [Locomotive] | (no partículas; texturas "GPGPU de cómputo de mouse" en L.I.S.A.) | — |

**Costo**: bajo con `Points`/instancing; medio con GPGPU (ping-pong de float). En móvil reduce el conteo ([Oryzo]: −44 %).

**Fallback**: menos partículas, sin interacción de puntero (móvil), o un PNG de campo estelar/CSS.

**Snippet** (partículas sin estado: movimiento en el vertex shader con repulsión de puntero; la alternativa barata a un GPGPU):

```js
const N = 2400, pos = new Float32Array(N * 3), seed = new Float32Array(N * 3);
for (let i = 0; i < N; i++) {
  pos.set([(Math.random() - .5) * 5, (Math.random() - .5) * 5, (Math.random() - .5) * 10], i * 3);
  seed.set([Math.random(), Math.random(), Math.random()], i * 3);
}
const g = new THREE.BufferGeometry();
g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 3));
const points = new THREE.Points(g, new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { uTime: { value: 0 }, uPointer: { value: new THREE.Vector3(9, 9, 9) }, uSize: { value: 0.06 },
              uPx: { value: renderer.getPixelRatio() }, uA: { value: new THREE.Color('#ffffff') }, uB: { value: new THREE.Color('#4eb0dc') } },
  vertexShader: /* glsl */`
    attribute vec3 aSeed; uniform float uTime, uSize, uPx; uniform vec3 uPointer; varying float vMix;
    void main(){
      vec3 p = position + 0.35 * vec3(sin(uTime*.30 + aSeed.x*6.283), cos(uTime*.25 + aSeed.y*6.283), sin(uTime*.20 + aSeed.z*6.283));
      vec3 d = p - uPointer; float f = exp(-dot(d, d) * 4.0);          // repulsión suave
      p += normalize(d + 1e-4) * f * 0.6;
      vMix = aSeed.z;
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      gl_PointSize = uSize * (0.5 + aSeed.x) * uPx * (600.0 / -mv.z);
      gl_Position = projectionMatrix * mv;
    }`,
  fragmentShader: /* glsl */`
    uniform vec3 uA, uB; varying float vMix;
    void main(){
      float d = length(gl_PointCoord - 0.5);
      float a = smoothstep(0.5, 0.0, d);
      gl_FragColor = vec4(mix(uA, uB, vMix), a * 0.9);
    }`,
}));
```

---

### T09. Fondos procedurales (nebulosa, cielo, rayos de luz, gradiente con noise)

Los análisis **no documentan un fondo de "gradiente mesh con noise" genérico**; lo más cercano son estos fondos procedurales:

| Sitio | Fondo | Detalle |
|---|---|---|
| [Homunculus] | Nebulosa neuronal `s2cylinderP_frg` | `CylinderGeometry r=1075, h=1875` (mitad), bucle de **19 iteraciones** con rotación de UV de 1 rad y `scale *= 1.2`; salida `a = uAlpha(.3)·n`; `uTime += (.02 + k·scrollDis)·_d`; el shader incluye un crédito a otro autor (probable derivado de shadertoy) |
| [Summer Afternoon] | Cielo: degradado + nubes pintadas con **flowmap de 2 fases** | `uColorHorizon #CAF0FE`, `uColorSky #248FD5`, `uColorClouds #FFE5C4`; velocidad .2, desplazamiento (.125,.075); degradado `power1InOut`, nubes `power2Out` |
| [Unseen] | God rays (3 planos con ruido por ángulo polar) en `/projects/`; `TextReveal` con value-noise 2D (`scale .03`, `smoothness .5`) | `uStrength/uLength/uFadeSmoothness`; niebla `#E5E5E5` near 500 far 4500 |
| [Locomotive] | L.I.S.A.: fondo shader radial gris .89→.3 con modo oscuro | — |
| [Homunculus] | Fondo de glifos (InstancedMesh) + barras glitch con DOF | rota cada ≈15 s |

**Costo**: bajo si es un quad de una pasada a media resolución; la nebulosa de 19 iteraciones es medio.

**Fallback**: CSS `radial-gradient`/`conic-gradient` animado con `@property`, o un PNG/AVIF de baja resolución con grano.

**Snippet** (fondo de gradiente con ruido fbm deformando el dominio; original, para un quad a pantalla completa):

```glsl
uniform float uTime; uniform vec2 uRes; uniform vec3 uC1, uC2, uC3;
varying vec2 vUv;
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1,0)), f.x), mix(h21(i + vec2(0,1)), h21(i + vec2(1,1)), f.x), f.y);
}
float fbm(vec2 p){ float a = 0.5, s = 0.0; for(int i = 0; i < 5; i++){ s += a * vnoise(p); p *= 2.02; a *= 0.5; } return s; }

void main(){
  vec2 p = (vUv - 0.5) * vec2(uRes.x / uRes.y, 1.0) * 1.6;
  float t = uTime * 0.05;
  vec2 q = vec2(fbm(p + t), fbm(p + vec2(5.2, 1.3) - t));              // domain warping
  float n = fbm(p + 2.0 * q);
  vec3 col = mix(uC1, uC2, smoothstep(0.2, 0.8, n));
  col = mix(col, uC3, smoothstep(0.55, 1.0, q.x * q.y * 2.0));
  col += (h21(gl_FragCoord.xy + uTime) - 0.5) * 0.04;                  // grano fino: evita banding
  gl_FragColor = vec4(col, 1.0);
}
```

Optimización: renderízalo a RT de ½ o ¼ de resolución y escálalo (el ruido es de baja frecuencia).

---

### T10. Texto en WebGL

| Sitio | Método |
|---|---|
| [Unseen] | `troika-three-text` (SDF, `sdfGlyphSize:128`); titular del hero a **RT de media resolución** con `uTexture` + fluido; tarjetas con texto dibujado en `<canvas>` 820×74 |
| [Utsubo] | **MSDF** (`ppmori-medium.msdf.ktx2` + `MSDFTextFallbackAtlas`); titulares dibujados en canvas solo en GPUs rápidas (DOM si `isMobile \|\| Firefox \|\| lowSpeedVendor`) |
| [Shader] | `@pmndrs/uikit` + atlas MSDF `stix_*.json/.webp` en una textura de UI propia, con la capa DOM espejo para a11y |
| [Oryzo] | MSDF `Inter.webp` + `Inter.json`, texto 3D extruido ("sustainability"), pulso y glow (`u_pulseRatio`, `u_glowRatio`) |
| [Taotajima] | Texto rasterizado a canvas 900/750 px **por diapositiva** (20 × ≈4 s de espera artificial en el preloader) → malla cada 5 px dispersada en vertex |
| [p5aholic] | Título SVG extruido; Day 34 con texto procesado en Canvas 2D (blur 60/80/15/4 px) |
| [SBS Storyline] | `troika-three-text` (Neue Machina Light) con tickers a `WebGLRenderTarget` 512×256 a **30 fps** (256×128 en GPU débil) |
| [Summer Afternoon] | (UI en DOM Svelte, sin texto en canvas) |

**Costo**: troika/MSDF son baratos en GPU; el riesgo es la **accesibilidad** (texto invisible a lectores) y la carga de la fuente.

**Fallback**: texto DOM real encima (`color:transparent` + `::selection`) o debajo, como [Taotajima], [Shader] y [Utsubo].

**Snippet** (texto vía canvas 2D → textura; sin dependencias):

```js
export async function textTexture(str, { font = '600 120px Inter', w = 2048, h = 256, color = '#fff' } = {}) {
  await document.fonts.ready;                           // evita rasterizar con la fuente de respaldo
  const c = Object.assign(document.createElement('canvas'), { width: w, height: h });
  const g = c.getContext('2d');
  g.font = font; g.fillStyle = color; g.textBaseline = 'middle';
  g.fillText(str, 24, h / 2);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;                                             // usar en un plano con ShaderMaterial (reveal, glitch...)
}
```

Para texto nítido a cualquier escala con shader (pulso, glow) usa MSDF (`msdf-atlas-gen`) como [Utsubo] y [Oryzo]; para un solo título, troika basta.

---

### T11. Skinning, Vertex Animation Textures, pelo shell y animación por armónicos

- [Utsubo]: animaciones de rocas como **VAT en EXR** (`surface_*_bake_120.exr`, `paw_surface_xl_bake_60.exr`) leídas en el vertex shader; pelo "shell fur" con 6 conchas en la pata (`hairdensity 206`, `factorNormal .05`, `furDistance 23e-5`).
- [Summer Afternoon]: hasta 128 personajes **instanciados con matrices de huesos en `DataTexture` float**; pájaros con VAT; clips `kid-idle/run/air/bored`; `mixer.setTime(gsap.ticker.time + offset)` (frame-rate independiente).
- [Oryzo]: animación de huesos por textura (`u_animTexture, u_boneCount, u_frameCount`) y **animación por armónicos**: serie de Fourier por píxel `base + Σ amp·cos(f·t+fase)`, f=1…5, loops comprimidos en 2–3 texturas (humo, gobo, arrugas).
- [Locomotive]: 28 escaneos rigged con `AnimationMixer`, clip aleatorio con pesos, `+0.02 rad` por frame.

**Costo**: bajo en GPU (la animación se evalúa en vertex), medio en peso (EXR/texturas float). **Fallback**: GLB con animación estándar y menos instancias; o loop de video.

**Snippet** (reproducir un loop precocinado como VAT: posición por vértice desde una textura, filas = frames):

```glsl
// vertex: cada vértice tiene un aVid (0..1) que indexa la columna de la textura
attribute float aVid; uniform sampler2D uVAT; uniform float uFrames, uTime, uFps, uAmp;
void main(){
  float f  = mod(floor(uTime * uFps), uFrames);
  float f2 = mod(f + 1.0, uFrames);
  float k  = fract(uTime * uFps);
  vec3 p0 = texture2D(uVAT, vec2(aVid, (f  + 0.5) / uFrames)).xyz;
  vec3 p1 = texture2D(uVAT, vec2(aVid, (f2 + 0.5) / uFrames)).xyz;
  vec3 p  = mix(p0, p1, k) * uAmp;               // interpolación entre frames
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
```

Textura `uVAT` en `FloatType`/`HalfFloatType`, `NearestFilter`, sin mipmaps (formato típico de bakes de Blender → EXR).

---

### T12. Gaussian splats

Solo [Oryzo]: clase `Splats` + `SplatsWorker` (3 KB) + `splat_sorter_bg.wasm`; `props.sog` 3,0 MB y `table_reflection.sog` 475 KB (50 %); decodificación SOG en GPU (`u_meansL/UTexture`, `u_quatsTexture`, `u_scalesCodebook`, `u_sh0Codebook`); **ordenamiento en worker + wasm**; carga diferida (`preload:false`). Es de lo más caro de la página (contribuye al ≈12 fps en HD 620).

- **Costo**: alto (orden por frame + overdraw).
- **Fallback**: sustituir por render horneado del objeto (imagen/GLB) o por la versión "pragmática" que propone el propio análisis (R3F con 3–4 escenas, sin splats).
- **Snippet**: no se incluye un splat renderer mínimo (no es reproducible en pocas líneas); usa un visor de splats de terceros con ordenamiento en worker, o reemplaza el objeto por un GLB con luz horneada (T03).

---

### T13. Simulación en GPU (Verlet, ping-pong de texturas)

- [Shader] (trituradora): textura de posiciones **Float en ping-pong (3 RT)**, integración Verlet con `stiffness 1.2`, gravedad `(0,−1,0)`, ruido simplex (`extraOffset ·3·(0.6+1.4·noise)`), `timestep .016`, multiplicador `5·deltaFactor`, **empuje del ratón** si `d ≤ 0.2` con impulso `(p−m)·(0.2−d)·(−100)`, fila superior anclada con `smoothstep`.
- [Summer Afternoon] y [Unseen]: `GPUComputationRenderer` para pájaros/boids.
- [Utsubo]: compute real (WebGPU/TSL) para 2 400 partículas (T08).

**Costo**: bajo–medio (textura pequeña, p. ej. 32×32). Requiere `EXT_color_buffer_float` (o half float).

**Snippet** (paso Verlet con empuje del puntero; se ejecuta como pase a RT con ping-pong de `prev` y `curr`):

```glsl
uniform sampler2D tCurr, tPrev; uniform vec3 uPointer; uniform float uDt, uStiff;
varying vec2 vUv;
void main(){
  vec3 c = texture2D(tCurr, vUv).xyz, p = texture2D(tPrev, vUv).xyz;
  vec3 vel = (c - p) * 0.99;                                    // amortiguación
  vec3 acc = vec3(0.0, -1.0, 0.0);                              // gravedad
  vec3 d = c - uPointer; float dist = length(d);
  if (dist < 0.2) acc += normalize(d) * (0.2 - dist) * 100.0;   // empuje del puntero
  vec3 n = c + vel + acc * uDt * uDt;
  float pin = step(0.97, vUv.y);                                // fila superior anclada
  gl_FragColor = vec4(mix(n, c, pin), 1.0);
}
```

---

### T14. Reveals y transiciones entre escenas

| Sitio | Mecanismo | Valores |
|---|---|---|
| [Summer Afternoon] | **Luma matte**: triángulo a pantalla completa muestrea `tScene`, LUT 3D y mezcla con `uInitialColor #FFFDF8` usando `falloffsmooth(1−mask.r, 0, 1, margin 0.001, uTransition)`; nace del centro, borde casi duro; máscara = espiral `transition-intro.jpg` | `uTransition` 0→1 en 4 s `none`; dolly 12→0 en 6 s `inOut3` (`cubic-bezier(.6,0,0,1)`) |
| [Shader] | Match-cut boot → hero: `mix(boot, escena, escena.a)` con lente; `initialTransition` por **spring** damping 8 / stiffness 30 (ζ≈.73), delay 500 ms; 404: damping 10 | Efectos de arranque interpolan hacia la config `hero` |
| [Oryzo] | Preloader con máscara diagonal + blur espiral áurea de 6 muestras decreciente + tapa verde, barrido de .5 s dentro de un reveal de 1 s | blue noise |
| [Utsubo] | Wipe diagonal `1−(uv.x+uv.y)` en `IntroNode`; fluido + viñeta + halo | `introAnimProgress`, `preAnimShow` |
| [Unseen] | `TransitionPass`: zoom-through (home) y wipe direccional (projects) con `u_fromScene, u_toScene, u_noise, u_progress`; `TextReveal` con value-noise | Intro: `u_maxDistort 5→0.4` (1,5 s `power2.out`), `uProgress` del titular 4 s `power4.out` |
| [Homunculus] | Transición de lente polar entre escenas (`transition._render` 0.3×, máscara de blobs rojo/verde) | 2 s (ida), 1,2–1,7 s (vuelta) |
| [Taotajima] | `mask1/mask2` en el shader (apertura de banda) | ver T05 |
| [Guillaume Gouessan] | Velo CSS opaco que sube con el scroll (el 3D no se ve en la intro) | — |

**Costo**: bajo (un pase). **Fallback**: fade CSS con `clip-path`/`opacity` conservando la duración.

**Snippet** (reveal por máscara de luminancia: lo más claro de la máscara aparece primero):

```glsl
uniform sampler2D tScene, tMask; uniform float uProgress; uniform vec3 uBase; varying vec2 vUv;
void main(){
  float m    = texture2D(tMask, vUv).r;
  float edge = 0.02;                                  // 0.001 en [Summer Afternoon] = borde casi duro
  float thr  = mix(1.0 + edge, -edge, uProgress);     // el umbral barre de "nada" a "todo"
  float a    = smoothstep(thr, thr + edge, m);
  gl_FragColor = vec4(mix(uBase, texture2D(tScene, vUv).rgb, a), 1.0);
}
```

---

### T15. Pantalla de píxeles / LED

[Utsubo]: `<video src="/top/showreel_128.mp4">` (128 px, loop muted playsinline) → `createImageBitmap(video)` → worker `processVideo.worker` (`OffscreenCanvas.drawImage` + `getImageData`) → `postMessage(ImageData, [buffer])` → `DataTexture` → rejilla de **puntos instanciados** cuya escala/relieve depende de la luminancia, colores cuantizados. Alternativa con `MediaStreamTrackProcessor`.

**Costo**: bajo (128×128 = 16 384 instancias máx.). **Fallback**: video 128 px en una `<canvas>` 2D con puntos dibujados, o imagen estática.

**Snippet** (rejilla instanciada leyendo luminancia de una textura de video pequeña, sin worker):

```js
const W = 64, H = 64;
const inst = new THREE.InstancedMesh(new THREE.CircleGeometry(0.4, 12), new THREE.ShaderMaterial({
  uniforms: { uVideo: { value: videoTex }, uGrid: { value: new THREE.Vector2(W, H) } },
  vertexShader: /* glsl */`
    uniform sampler2D uVideo; uniform vec2 uGrid; varying vec3 vCol;
    void main(){
      vec2 cell = vec2(mod(float(gl_InstanceID), uGrid.x), floor(float(gl_InstanceID) / uGrid.x));
      vec2 uv = (cell + 0.5) / uGrid;
      vec3 c = texture2D(uVideo, uv).rgb;
      float l = dot(c, vec3(0.299, 0.587, 0.114));
      vCol = floor(c * 4.0) / 4.0;                              // cuantiza color
      vec3 p = position * (0.2 + 0.9 * l);                       // escala según luminancia
      p.xy += (cell - uGrid * 0.5);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }`,
  fragmentShader: `varying vec3 vCol; void main(){ gl_FragColor = vec4(vCol, 1.0); }`,
}), W * H);
// en el video: video.width = 64; renderiza sin mipmaps (videoTex.generateMipmaps = false)
```

---

### T16. Cambio de tema con ola radial

[Guillaume Gouessan]: inyección `onBeforeCompile` en el fragment del `MeshLambertMaterial`: uniforms `progress` (−1 en reposo), `colorDest`, `center` (la lámpara), `vMvPosition`; `progress` 0→1 en **2 s `expo.inOut`**; `t = progress·5.674`; dentro de la esfera (`d<t`) se usa `colorDest`; en la frontera (±0.01 u, `smoothstep`) un **anillo sobre-expuesto `vec3(4.0)`** que Reinhard deja casi blanco. En paralelo: `toneMappingExposure` y colores de luces y fondo con tween en HSL, 1 s `expo.in`.

**Costo**: casi nulo. **Fallback**: crossfade de variables CSS (`--bg`, `--fg`) 0,5–1 s.

**Snippet**:

```js
function addThemeWave(mat) {
  mat.userData.wave = { uCenter: { value: new THREE.Vector3() }, uRadius: { value: -1 },
                        uFrom: { value: new THREE.Color() }, uTo: { value: new THREE.Color() } };
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, mat.userData.wave);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWPos; uniform vec3 uCenter, uFrom, uTo; uniform float uRadius;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        float d = distance(vWPos, uCenter);
        float inside = 1.0 - smoothstep(uRadius - 0.01, uRadius + 0.01, d);
        diffuseColor.rgb = mix(uFrom, uTo, inside) * step(0.0, uRadius) + diffuseColor.rgb * (1.0 - step(0.0, uRadius));`)
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>
        gl_FragColor.rgb += vec3(3.0) * (1.0 - smoothstep(0.0, 0.04, abs(d - uRadius))) * step(0.0, uRadius);`);
  };
}
// gsap.to(mat.userData.wave.uRadius, { value: 6, duration: 2, ease: 'expo.inOut' }); (reinicia a -1 al terminar)
```

---

### T17. Vidrio esmerilado en shader

[Oryzo] `blurBox`: SDF de rectángulo redondeado (`u_boxSize`, `u_radius`), **blur espiral áurea de 16 muestras** con rotación por blue noise, tinte gradiente A→B (`u_colorAlphaA/B`), filo de 1.5 px iluminado arriba-izquierda. Uniforms: `u_blurRadii`, `u_color`, `u_outline`.

**Costo**: medio (16 muestras por pixel del panel; limita el área). **Fallback**: `backdrop-filter: blur(16px)` en DOM (mismo look; [Oryzo] usa blur DOM en otras partes).

**Snippet** (blur espiral dentro de un rect redondeado, sobre la escena ya renderizada):

```glsl
uniform sampler2D tScene; uniform vec2 uRes, uBoxCenter, uBoxHalf; uniform float uRadius, uBlur; uniform vec4 uTint;
float sdRoundBox(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }   // ruido de rotación barato
void main(){
  vec2 px = gl_FragCoord.xy;
  float d = sdRoundBox(px - uBoxCenter, uBoxHalf, uRadius);
  float inside = 1.0 - smoothstep(-1.0, 1.0, d);
  vec3 acc = vec3(0.0); float rot = ign(px) * 6.2831;
  for (int i = 0; i < 16; i++) {
    float fi = float(i), r = sqrt((fi + 0.5) / 16.0) * uBlur, a = fi * 2.39996 + rot;   // ángulo áureo
    acc += texture2D(tScene, (px + r * vec2(cos(a), sin(a))) / uRes).rgb;
  }
  vec3 blur = acc / 16.0;
  vec3 base = texture2D(tScene, px / uRes).rgb;
  gl_FragColor = vec4(mix(base, mix(blur, uTint.rgb, uTint.a), inside), 1.0);
}
```

---

### T18. "3D falso": alternativas sin WebGL que se ven en 3D

| Sitio | Truco | Detalle |
|---|---|---|
| [Junni] | **CSS 3D puro**: tablero KV de 36 losetas split-flap | `.home_kv_wrap{perspective:1000px;transform-style:preserve-3d}`, dos caras con `backface-visibility:hidden`, `rotateX 0→−180`, 1,3 s `elastic.out(0.8,0.4)`, stagger `.006 random`; el rodillo de `/works` combina CSS 3D (`<li>` rotados) con planos WebGL esclavos |
| [Kokuyo] | Ilustración isométrica **pre-renderizada en MP4** (5 videos, ≈23,9 MB, `muted loop playsinline`, variantes móviles distintas) | Control por JS (`uVideo`): solo reproduce el de la sección activa |
| [Google Caps] | **Swap de 2 fotos** (`hero-closed`/`hero-open`) para simular la pulsación de una tecla | 100 ms con `visibility:hidden`; peso 378 KB por foto |
| [Locomotive] | **Secuencia de 100 JPG** (≈32 KB) en `<canvas>` 2D 210×350 | Carga progresiva |
| [Shader] | **Secuencia AVIF prehorneada** (`handshake_avif[_mobile]`) cargada con `ImageBitmapLoader` | En vez de simular el apretón en 3D |

**Costo**: muy bajo en GPU, medio en peso de video/imagen. Es el **fallback natural** de T01/T02. **Snippet**: ver `§5.3` (selector de modo) para decidir cuándo caer a estas alternativas.

---

### T19. WebGPU / TSL

Solo [Utsubo] y [Shader] (ambos three r186): `new WebGPURenderer({ forceWebGL: !isWebGPU })`; los shaders se generan de nodos TSL, por eso `shaders-runtime.glsl` está vacío o con cabecera "Node System": **no hay GLSL propio capturable**. [Utsubo] añade `RenderPipeline` nativo, `compileObjectsAsync` y compute para partículas. En la captura de ambos el backend resultante fue WebGL2.

**Costo/riesgo**: el bundle crece (three WebGPU/TSL 731 KB en [Shader]; three 1,2 MB en [Utsubo]); [Shader] reporta advertencias `Vertex attribute "tangent" not found` (cosméticas). **Recomendación**: empieza en WebGL2 (todos los demás sitios lo hacen) y trata WebGPU/TSL como mejora opcional con `forceWebGL` como red de seguridad.

---

## 5. Fallbacks y degradación

### 5.1 Qué hace cada sitio

| Sitio | Móvil | Sin WebGPU/WebGL2 o GPU débil | Observaciones |
|---|---|---|---|
| [Utsubo] | DPR 1; sin fluido; titulares DOM; sin transiciones de audio 3→4 y 4→5; arranque automático <767 px; giroscopio | `forceWebGL`; sin OffscreenCanvas → renderer en hilo principal; `detect-gpu` + `lowSpeedVendor` | Falta fallback sin WebGL |
| [Shader] | Bloom off; grano ×0.65; DPR ≤1.5; `reducedMemoryMode`; offset de ratón 0 en táctil | `forceWebGL`; `offlineMode` con `/showreel.mp4`; `onDeviceLost → reload` | Capa DOM espejo `#a11y-overlay` |
| [Unseen] | MSAA 0 en touch; imágenes/video de caso quedan en DOM; `focal 42 mm`; `world` con DOM | `FPSChecker` por tiers | Sin fallback sin WebGL |
| [Oryzo] | Bloom off; grano ×0.65; bokeh calidad 0; 576 granos; texturas `_MOBILE`; giroscopio | `reducedMemoryMode` | Sin fallback sin WebGL |
| [Summer Afternoon] | Sombra estática 4096² (8192² en desktop); RGBE UnsignedByte | Componente `Unsupported` si no hay WebGL2; Adaptive DPR | Único con pantalla explícita de "no soportado" |
| [Guillaume Gouessan] | Cámara más lejos; hitboxes ×2; raycast en `touchstart/end`; lightmaps RGBE 8 bits; scroll nativo recomendado | WebGL2 con fallback a WebGL1 | DPR sin tope |
| [Taotajima] | Stills (`shot/*.jpg`); sin smooth scroll propio | `videoUsing = pc && !safari` | |
| [Junni] | `_min.mp4` por UA; recarga al cruzar 950 px | `webglcontextlost → reload` | |
| [SBS Storyline] | tickers 256×128 y fuente 36 si `REQUIRES_LOW_RES_TEXTURES`; onda procedural falsa | `we()`: 0 = Intel+D3D (sin postproceso), 1 = otra Intel, 2 = resto (activa dither y viñeta); DPR 1.5 si `<2` | Degradación por GPU más explícita |
| [Homunculus] | `voiceLine` alpha 0; sin `bgm_rev`; scroll por transform; reload al cambiar de clase de dispositivo | — | |
| [Locomotive] | `touches={}` en `ModelViewer`; `devicemotion` en L.I.S.A. | — | WebGL destruido en cada salida |
| [p5aholic] | **Bloquea** móvil y Safari con `MobileWarning` | — | Anti-patrón |
| [Kokuyo], [Google Caps] | No hay WebGL: video/foto | — | Referencia de alternativa |

### 5.2 Política recomendada (síntesis)

1. **Tres modos**: `full` (WebGL completo), `lite` (WebGL con DPR 1–1.25, sin post pesado, menos partículas, sin fluido), `static` (imágenes/video + CSS, sin canvas).
2. `static` si: no hay WebGL2, `prefers-reduced-motion: reduce`, `failIfMajorPerformanceCaveat`, o `navigator.connection.saveData`.
3. `lite` si: puntero grueso (`pointer: coarse`), GPU de baja gama (heurística tipo [SBS Storyline] o `detect-gpu` como [Utsubo]) o FPS medido bajo.
4. Mantén **el copy y la navegación en DOM** siempre (patrón [Shader] `#a11y-overlay`: elementos de 1×1 px fuera de pantalla con `position:fixed`, no `display:none`).

### 5.3 Snippet: selector de modo + reduced motion + contexto perdido

```js
export function pickMode() {
  const reduce  = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse  = matchMedia('(pointer: coarse)').matches;
  const saveData = navigator.connection?.saveData;
  const probe = document.createElement('canvas');
  const gl = probe.getContext('webgl2', { failIfMajorPerformanceCaveat: true });
  if (!gl || reduce || saveData) return 'static';
  const ext = gl.getExtension('WEBGL_lose_context'); ext?.loseContext();          // libera el contexto de prueba
  return coarse || navigator.hardwareConcurrency <= 4 ? 'lite' : 'full';
}

const mode = pickMode();
document.documentElement.dataset.gl = mode;          // CSS: [data-gl="static"] .hero-canvas{display:none} + mostrar <video poster>/<img>

if (mode !== 'static') {
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); pauseLoop(); });
  canvas.addEventListener('webglcontextrestored', () => { rebuildResources(); resumeLoop(); });  // si falla, location.reload() como [Junni]/[Shader]
}

// reduced motion: no solo apagar WebGL; también quitar parallax, shakes, grano animado y autoscroll
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => location.reload());
```

---

## 6. Presupuestos de rendimiento

### 6.1 Cifras reales (referencias)

| Sitio | Transferido / carga | JS | Assets 3D | GPU/CPU (nota) |
|---|---|---|---|---|
| [Utsubo] | 1 029 KB shell, 53 recursos, DCL 956 ms, load 1,9 s; **≈54 MB** diferidos | ≈2,3 MB sin comprimir (three+TSL 1,2 MB; escena 515 KB) | KTX2 28,6 MB, GLB 17,6 MB, EXR 3,9 MB, HDR 1,7 MB, audio 2,2 MB | Botón tras ≈11 s en HD 620 |
| [Locomotive] | Home ≈19,9 MB, 15,2 MB de video | `app.js` 710 KB transferido (2,55 MB) | ring 711 KB + 4 texturas + escaneo 649 KB | WebGL destruido en cada salida; blur a ½ res |
| [Homunculus] | 13,75 MB, 132 recursos, DCL 2 s, load 5,5 s | `main.js` 784 KB | modelos 0,7 MB, imágenes 5,5 MB, XHR (voz+JSON) 3,4 MB | ≥7 RT + 2 blurs |
| [Shader] | 3 663 KB / 117 recursos, DCL 552 ms, load 1,5 s (HLS aparte) | ≈3,07 MB (app 1,28 MB; three WebGPU/TSL 731 KB) | — | Boot ≈8 s (25–45 s en máquinas cargadas) |
| [Unseen] | 7,1 MB, DCL 5,05 s, load 10 s (headless) | `vendor.js` 1,17 MB, `theme.js` 409 KB | KTX2 ≈2,5 MB, GLB Draco ≈360 KB, wasm 488+274 KB | ≈1,2 MB JS + ≈3 MB GPU antes del Enter |
| [Junni] | 14 341 KB, DCL 1,36 s, load 5,3 s | ≈1,63 MB | — (videos ≈12,1 MB) | 5 `VideoTexture` simultáneas |
| [Oryzo] | ≈15 MB, 142 recursos, DCL 1,6 s, load 6,6 s | bundle 1,1 MB | `.buf` (hasta 523 KB c/u), splats 3,0 MB | ≈12 fps en HD 620 |
| [Summer Afternoon] | 8 044 KB, 82 recursos, DCL 721 ms, load 3,8 s | `App3D` 1,5 MB (≈473 KB comprimido) | 696 KB geometría + 2,6 MB KTX2 + 6 MB PNG/JPG | 57 shaders precompilados |
| [p5aholic] | 1 280 KB, 53 recursos, DCL 657 ms, load 795 ms | ≈347 KB comprimidos | miniaturas 12–87 KB c/u | Blob de 128×64 vértices recalculado en CPU por frame |
| [SBS Storyline] | 1 895 KB, 44 recursos, DCL 1 s, load 2,7 s | chunk 2: 569,8 KB (1,9 MB sin comprimir) | papel 614 KB, alpha maps 22 KB | framebuffer + 2 efectos por frame |
| [Guillaume Gouessan] | ≈1 806 KB, DCL 1,0 s, load 3,1 s | `build.js` 177 KB gzip | glb 289 KB gzip + lightmaps ≈1,19 MB | Render siempre activo |
| [Tao Tajima] | 2,7 MB (headless), DCL 5,3 s | `lib-body` 656 KB | — (23 mp4 SD completos por blob) | 2 texturas de video activas |

### 6.2 Presupuesto sugerido (síntesis, no medido en los sitios)

| Perfil | Peso inicial | Peso diferido (tras gate) | DPR | Post | Texturas de video | Objetivo FPS |
|---|---|---|---|---|---|---|
| Landing con 1 objeto (estilo [Guillaume Gouessan], [Locomotive]) | ≤2 MB | ≤4 MB | ≤1.5 | ninguno o final pass | 0–1 | 60 |
| Narrativa por scroll (estilo [Utsubo], [Oryzo]) | ≤1,5 MB | ≤30 MB con KTX2 | 1.1–1.5 por tier | bloom + final | 0–2 | 45–60 con degradación |
| Galería de video (estilo [Junni], [Taotajima]) | ≤2 MB | 2–4 videos activos | ≤1.5 | ninguno | ≤2 activas | 60 |

---

## 7. Anti-patrones documentados (no copiar)

| Anti-patrón | Dónde | Consecuencia |
|---|---|---|
| `setPixelRatio(devicePixelRatio)` sin tope | [Guillaume Gouessan] | DPR 3 = 9× píxeles |
| Render continuo con el canvas tapado, sin `visibilitychange` | [Guillaume Gouessan], [Homunculus] | GPU/batería |
| 10 videos de 15–60 MB con `preload="auto"` | [Homunculus] (≈290 MB) | Coste latente enorme |
| Cache-busting con `?v=Math.random()` en texturas/shaders/modelos | [Homunculus] | No cachea entre visitas |
| `?t=Date.now()` en videos | [Junni] | Anula la CDN; re-descarga en cada navegación |
| XHR síncrono para JSON | [Homunculus] | Bloquea el hilo principal |
| 5 `VideoTexture` simultáneas | [Junni] | Decodificación en paralelo |
| Descargar videos completos por XHR→blob | [Taotajima] | Cientos de MB por sesión |
| Audio 3,1 MB precargado sin gesto | [Summer Afternoon] | Peso inútil si no se activa sonido |
| Misma textura en 3 versiones (nubes PNG 3 MB + KTX2 1,2 MB + base 217 KB) | [Summer Afternoon] | Peso duplicado |
| Lightmaps HDR sin comprimir | [Guillaume Gouessan] (≈66 % del peso) | Hoy usar KTX2/PNG RGBM |
| Todo el copy dentro del canvas, sin DOM | [SBS Storyline], [Unseen] (titular), [Homunculus] | Invisible a lectores y buscadores |
| Bloquear móvil/Safari | [p5aholic] | Barrera de acceso |
| `user-scalable=no` | [Unseen], [Shader], [Oryzo], [Junni], [Taotajima] | Falla WCAG 1.4.4 |
| Sin `prefers-reduced-motion` | Los 12 sitios WebGL | Brecha sistemática |
| Tasa de refresco ligada a `dt` implícito (lerp por frame) | [Junni], [Guillaume Gouessan], [Unseen] (`limitLerpRate:false`) | Se siente distinto a 120 Hz; usa `1−e^(−k·dt)` |

---

## 8. Árbol de decisión rápido

1. **¿El mensaje depende de 3D en tiempo real?** No → T18 (video/secuencia/CSS 3D). Sí → continúa.
2. **¿Es un solo objeto estático o con órbita?** → T01 + T03 (horneado). Presupuesto de landing (6.2).
3. **¿Hay narrativa por scroll?** → T02, un canvas fijo, uniforms por sección, preloader con compilación (3.4).
4. **¿Hay galería/portafolio?** → T04 + T05 con cámara pixel-perfect (3.2); T14 para transiciones.
5. **¿Look "premium cinematográfico"?** → T06 (pase final único) + T08 + T07 opcional; añade `lite`.
6. **¿Look ilustrado "cozy"?** → T03 toon por rampas + LUT + niebla pintada + T14 luma matte.
7. **¿Look retro/CRT?** → T06 (barril + CA vertical + grano) con pantalla de boot como textura ([Shader]).
8. **¿Mucho texto?** → DOM real (T10), nunca solo canvas.

---

## 9. Huecos y datos no verificados

- Ningún análisis documenta un fondo "gradient mesh con noise" genérico; el snippet de T09 es una técnica general, no una réplica.
- Dithering como estilo visual: no aparece en los 14 sitios (solo anti-banding). T06.b es referencia genérica.
- [Utsubo]: DOF configurado sin confirmar que esté activo; `three-blocks` es probable; la captura usó WebGL2 y titulares DOM (la GPU Intel HD 620 se clasificó lenta), por lo que el aspecto en GPU rápida es probable, no medido.
- [Shader]: KTX2/Meshopt presentes en three pero sin archivos vistos; tamaño de los GLB no verificado; número de tiras de la trituradora no verificado.
- [Oryzo]: `ScreenPaintDistortion amount 0` en todos los perfiles (apagado, probable); lectura de Cloudflare Pages es probable; los sondeos de FPS vienen de una iGPU vieja.
- [Homunculus]: discrepancia `alpha:false` (código) vs `alpha:true` (hook) sin resolver.
- [SBS Storyline]: stack antiguo (three r116, r3f 4.2.17); nombre "Barrel" no coincide con la matemática (pincushion); dither con typo, probablemente nunca activo; `three-meshline` importado pero uso no verificado.
- [Guillaume Gouessan]: three r118 (`uv2`, `outputEncoding` ya no existen igual en three moderno).
- Los valores de costo de esta síntesis (Bajo/Medio/Alto) son estimaciones sobre datos reales de cada análisis; ninguno se midió con perfilador propio.
- Los snippets no se ejecutaron; en particular T16 (nombres de chunks de three varían por versión) y T17 requieren validación.

---

## Enlaces a los análisis

[Locomotive]: ../analisis/01-estudios-agencias/locomotive.md
[Utsubo]: ../analisis/01-estudios-agencias/utsubo.md
[Homunculus]: ../analisis/01-estudios-agencias/homunculus.md
[Shader]: ../analisis/01-estudios-agencias/shader.md
[Unseen]: ../analisis/01-estudios-agencias/unseen.md
[Junni]: ../analisis/01-estudios-agencias/junni.md
[Oryzo]: ../analisis/02-producto-marca-campana/oryzo.md
[Google Caps]: ../analisis/02-producto-marca-campana/google-caps.md
[Kokuyo]: ../analisis/02-producto-marca-campana/kokuyo.md
[Summer Afternoon]: ../analisis/03-laboratorios-experiencias/summer-afternoon.md
[p5aholic]: ../analisis/03-laboratorios-experiencias/p5aholic-experiments.md
[SBS Storyline]: ../analisis/03-laboratorios-experiencias/sbs-storyline.md
[Guillaume Gouessan]: ../analisis/04-portafolios-creativos/guillaumegouessan.md
[Tao Tajima]: ../analisis/04-portafolios-creativos/taotajima.md
[Taotajima]: ../analisis/04-portafolios-creativos/taotajima.md
