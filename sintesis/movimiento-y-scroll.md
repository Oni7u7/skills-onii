# Síntesis transversal: movimiento y scroll

Catálogo comparativo del sistema de movimiento de 14 sitios de referencia. Cada dato cita su sitio de origen con enlace relativo al análisis. Las recetas de código son originales y mínimas (no copian código de los sitios); los valores recomendados salen de lo medido en los análisis.

**Fuentes (los 14 análisis):**
[locomotive](../analisis/01-estudios-agencias/locomotive.md) · [utsubo](../analisis/01-estudios-agencias/utsubo.md) · [homunculus](../analisis/01-estudios-agencias/homunculus.md) · [shader](../analisis/01-estudios-agencias/shader.md) · [unseen](../analisis/01-estudios-agencias/unseen.md) · [junni](../analisis/01-estudios-agencias/junni.md) · [oryzo](../analisis/02-producto-marca-campana/oryzo.md) · [google-caps](../analisis/02-producto-marca-campana/google-caps.md) · [kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) · [summer-afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) · [p5aholic-experiments](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) · [sbs-storyline](../analisis/03-laboratorios-experiencias/sbs-storyline.md) · [guillaumegouessan](../analisis/04-portafolios-creativos/guillaumegouessan.md) · [taotajima](../analisis/04-portafolios-creativos/taotajima.md)

Notas de lectura: los tiempos de captura de los análisis tienen ±300 ms y varios se midieron en headless lento; las duraciones "nominales" salen del código. Cuando un análisis marca un dato como probable o no verificado, aquí se conserva esa reserva.

---

## 0. Conclusiones rápidas (lo que sí se repite en los 14 sitios)

1. **El movimiento tiene un "motor" por sitio, no una colección de efectos.** Locomotive = tipografía que se baraja; Kokuyo = stop-motion de 120 ms por paso; Oryzo = todo scrubbeado por scroll; Summer Afternoon = cámara perezosa; Unseen = expo.inOut + sonido. Elegir un motor y repetirlo es lo que hace que se vea "de autor".
2. **Un solo bucle de render/ticker.** Locomotive (`gsap.ticker`), Summer Afternoon (`gsap.ticker`), Guillaume Gouessan (`gsap.ticker.fps(60)`), Unseen (ticker de GSAP), Junni (rAF propio con `THREE.Clock` que llama `lenis.raf`), Shader (`autoRaf:false`, el loop de R3F llama `raf`). Lenis, ScrollTrigger, cursor y WebGL comparten el mismo frame.
3. **Los easings "de firma" son pocos: de 2 a 4 curvas por sitio.** La familia dominante es ease-out fuerte (cubic, quart, expo). Los in-out son para transiciones de página y escena.
4. **Los hovers raramente usan `transition` con ease genérico.** Se usan cortes secos (Locomotive, Kokuyo), rodillos de letras (Oryzo, Utsubo, Unseen, Locomotive) o swaps de capa.
5. **Casi nadie respeta `prefers-reduced-motion`** (lo reconocen explícitamente Locomotive, Homunculus, Junni, Unseen, SBS, Summer Afternoon, Oryzo y Guillaume como omisión). Es la mejora que todas las recetas deben añadir. Excepción: Kokuyo trae un switch "Site animations" (`role=switch`) en [kokuyo](../analisis/02-producto-marca-campana/kokuyo.md).
6. **Sonido: solo 5 de 14 lo usan** (Utsubo, Unseen, Homunculus, Summer Afternoon, SBS como contenido; Locomotive solo en L.I.S.A.). Siempre tras un gesto del usuario y con toggle.

---

## 1. Preloaders e intros

### 1.1 Tabla comparativa

| Sitio | Técnica | Duración | Qué lo dispara / qué lo cierra |
|---|---|---|---|
| [locomotive](../analisis/01-estudios-agencias/locomotive.md) | Fondo `#000`; dos pilas de texto que se escriben con `SplitText` (un char cada 10 ms) con 5 glifos aleatorios cada 16 ms; logo SVG se desintegra en 13 piezas (stagger 50 ms); las líneas se borran en cascada; fade final 0.9 s | Timeline ≈2.9 s + 0.9 s de fade (≈3.8 s); mínimo 1.2 s; ≈5.5 s percibidos en primera visita | `window.onload` + promesa de 1.2 s; solo primera visita de la pestaña. Modo rápido (`sessionStorage`): ≈1 s |
| [summer-afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) | Título "Summer Afternoon" + spinner SVG tipo Material (2.5 s) → fade 750 ms `cubicInOut`; luego reveal por máscara en espiral (`uTransition` 0→1, 4 s `none`) + dolly de cámara 12→0 (6 s `inOut3`) | Loader hasta carga completa; reveal 4 s; dolly 6 s (≈12 s observados, ≈21 s con tirones) | Carga completa de la escena (no hay "Enter"); el audio espera al primer gesto |
| [oryzo](../analisis/02-producto-marca-campana/oryzo.md) | Canvas 2D: contorno vectorial del posavasos con handles Bézier, relleno tipo pastel de progreso; al terminar, el círculo interior se expande hasta el borde del objeto 3D (match-cut vector→3D) y barrido diagonal con blur | Pop 0.5 s (`backOut`); % máx. 1/s; barrido 0.5 s; revelado 1 s; ≈3–4 s con red rápida | Carga real (90 %) + compilación de shaders (10 %), un material por frame; sin click |
| [guillaumegouessan](../analisis/04-portafolios-creativos/guillaumegouessan.md) | Una barra con gradiente que se encoge `scaleX` 1→0.5 según los 13 assets; al terminar 0.5→0.06 en 1.8 s `expo.out`; luego entrada en cascada de barras (`x:400→0`, 1 s `expo.out`, stagger 0.1 s) | ≈1.5 s de intro tras el loader | `Promise.all` de los 13 assets |
| [p5aholic-experiments](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) | Palabra "LOADING" con línea de 2 px que barre en loop (1.6 s, `cubic-bezier(.4,.1,.2,1)`); sale con opacity 0.6 s + `x:100%` 1.2 s; luego cortinillas blancas en el H1 | ≥1.0 s + 0.8 s + cover 1.2 s | Temporizador (`sleep(1)`), no depende de la carga real |
| [google-caps](../analisis/02-producto-marca-campana/google-caps.md) | Sin preloader; typewriter que simula un IME japonés (16 pasos) + flicker de pulsación de 100 ms en la foto de la tecla | 4.6 s | `load` de las dos fotos del hero |
| [utsubo](../analisis/01-estudios-agencias/utsubo.md) | Contador real 10→100 %, video loop dentro de un anillo, logo que escala a 4 y se desvanece; botón de vidrio "BEGIN EXPERIENCE" (gate) | ≈11.5 s en GPU lenta; tras el click, 4.8 s de entrada del hero | Gate: click desbloquea audio. En <767 px se omite y arranca directo |
| [sbs-storyline](../analisis/03-laboratorios-experiencias/sbs-storyline.md) | Spinner de arco 1 px (0.25 s linear) sobre auricular; círculo rojo; máscara cuadrada girada 8°→0° que crece 2 s `easeInQuint`; cámara z −24→5.5; texto "se descodifica" (distorsión/pixelado 1→0 en 1.5 s) | Máscara 2 s; glitch 1.5 s con delay 1.2 s | Suspense (texturas + fuente); sin duración mínima |
| [homunculus](../analisis/01-estudios-agencias/homunculus.md) | Barra 100×14 px por hitos (`scaleX = n/5`, 0.5 s) + gate "Enter"; tras click: dolly z 2190→790 en 3 s `Power2.easeOut`, blur y color 1.5→0 en 3.5–4.5 s | Entrada 3.2–4.5 s | Hitos propios + click del usuario (no `window.load`) |
| [kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) | **Ninguno.** El hero aparece con video en marcha, sin animación de entrada | 0 | — |
| [shader](../analisis/01-estudios-agencias/shader.md) | Pantalla BIOS (textura azul CRT) con barra por bloques que mide carga + warm-up de shaders; match-cut con dolly-out desde el monitor; spring `damping 8, stiffness 30` | Boot ≈2–6 s (hasta 25–45 s en máquinas lentas); transición ≈1.2–1.6 s | `progress = 0.8·contenido + 0.2·video`; delay 500 ms al terminar |
| [taotajima](../analisis/04-portafolios-creativos/taotajima.md) | "TAO TAJIMA" + barra de 200×1 px con gradiente corriendo (2 s lineal); al terminar la línea crece `scaleX` 0→1 (1 s `.645,.045,.175,1`) y se abre una banda negra con máscara en shader (1.2 s `Quart.easeInOut` + 1.3 s `Cubic.easeInOut`) | Animación pura ≈4.5 s tras tener todo | Fuentes + JSON + imágenes + 2 primeros videos |
| [unseen](../analisis/01-estudios-agencias/unseen.md) | Cubo 3D de letras girando (4 s, `cubic-bezier(.34,1.56,.64,1)`) + cortina rosa que sube según % real (`transform 1s ease-out`); ojos que siguen el mouse; botones "Enter" / "Enter without audio" | ≈4 s de cortina; revelado del titular 4 s `power4.out` | % de assets; Enter desmutea Howler |
| [junni](../analisis/01-estudios-agencias/junni.md) | Sin preloader: **scroll gate**. Estático hasta el primer `wheel` / swipe; entonces 36 losetas con flip 3D (`rotateX 0→−180`, 1.3 s `elastic.out(.8,.4)`, stagger .006 random) | `firstTl` ≈1.4 s | Primer gesto de scroll (no responde al teclado) |

### 1.2 Familias y cuándo usarlas

| Familia | Sitios | Úsala cuando | Riesgo |
|---|---|---|---|
| **A. Barra / indicador mínimo + cierre por progreso real** | guillaumegouessan, homunculus, shader, oryzo, taotajima | Hay assets pesados (3D, video, shaders) | Si el cierre depende de un temporizador y no de la carga (p5aholic) la UI puede aparecer vacía |
| **B. Intro tipográfica/"gag" de marca** | locomotive (scramble), shader (BIOS), unseen (cubo), google-caps (IME) | La marca tiene un chiste o un oficio claro | Que bloquee: Locomotive ofrece modo rápido por `sessionStorage`; Shader repite el boot en cualquier URL directa |
| **C. Gate de usuario** | utsubo, homunculus, unseen, junni (scroll gate) | Quieres sonido o arrancar video con permiso | Ofrecer "sin sonido"; saltar el gate en móvil (Utsubo <767 px) |
| **D. Intro como reveal de escena** | summer-afternoon, sbs-storyline, oryzo, taotajima | La escena es el contenido | Los tirones de compilación estiran los tweens; precompilar shaders dentro del preloader |
| **E. Sin preloader** | kokuyo, google-caps (typewriter) | Contenido ligero | LCP sin póster (Kokuyo carga video sin póster) |

### 1.3 Receta original: preloader mínimo con cierre real + modo rápido

```js
// preloader.js — barra que mide carga real, duración mínima y modo rápido por sesión
import gsap from 'gsap';

export function runPreloader({ assets = [], minMs = 1200 } = {}) {
  const root = document.querySelector('[data-preloader]');
  const bar  = root.querySelector('[data-bar]');
  const quick = sessionStorage.getItem('seen-intro') === '1';
  sessionStorage.setItem('seen-intro', '1');

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const minWait = new Promise(r => setTimeout(r, quick || reduce ? 150 : minMs));

  let done = 0;
  const load = assets.map(src => fetch(src).then(r => r.blob()).finally(() => {
    done++;
    gsap.to(bar, { scaleX: done / assets.length, duration: 0.4, ease: 'power2.out', overwrite: true });
  }));

  return Promise.all([minWait, ...load, document.fonts.ready]).then(() =>
    gsap.to(root, {
      autoAlpha: 0,
      duration: quick || reduce ? 0.2 : 0.9,
      ease: 'power3.out',           // ≈ cubic-bezier(.215,.61,.355,1), la curva de Locomotive
      onComplete: () => root.remove()
    })
  );
}
```

Valores recomendados: duración mínima 1.2 s (Locomotive), fade de salida 0.9 s `easeOutCubic` (Locomotive), progreso con `power2.out` de 0.4–0.5 s por hito (Homunculus 0.5 s, Guillaume 1.8 s en el tramo final). Si hay shaders, compila uno por frame dentro del preloader ([oryzo](../analisis/02-producto-marca-campana/oryzo.md): `renderer.compileAsync()` así evita tirones en el primer scroll).

### 1.4 Receta original: typewriter con pausas por significado (inspirado en google-caps)

```js
// Cada paso: [texto, ms que permanece]. Pausas largas en límites de significado.
const steps = [['に',200],['にゅ',200],['にゅう',200],['入力は',500],['入力は、',1000]];
const h1 = document.querySelector('h1');
(async () => { for (const [t, ms] of steps) { h1.textContent = t; await new Promise(r => setTimeout(r, ms)); } })();
```

Regla medida en [google-caps](../analisis/02-producto-marca-campana/google-caps.md): 200 ms de paso base, 500 ms tras unidades de significado, 1000 ms tras la coma. Caret con `animation: blink 1s steps(1) infinite`.

---

## 2. Sistemas de scroll

### 2.1 Tabla comparativa (librería y configuración real)

| Sitio | Librería / motor | Configuración real | Pin | Horizontal | Parallax | Snap | Scrub |
|---|---|---|---|---|---|---|---|
| [locomotive](../analisis/01-estudios-agencias/locomotive.md) | Locomotive Scroll v5 sobre Lenis 1.1.9, ticker de GSAP | `lerp .1`, `smoothWheel true`, `syncTouch false` (touch nativo); `--progress` por elemento vía `data-scroll-css-progress` | No (sticky CSS en case study) | No | Telón del hero con `--progress` (video sube 25vh, overlay hasta 75 %) | No | `data-scroll-module-progress` + timeline pausada (WorkNext) |
| [utsubo](../analisis/01-estudios-agencias/utsubo.md) | Lenis (virtual sobre `document.body`) | `syncTouch:true, smoothWheel:true, wheelMultiplier:.5, touchMultiplier:.8, syncTouchLerp:.02, lerp:.1`; `#app{height:1250vh}` | No | No | Por escena (mouse/giroscopio) | "Magnet" por JS: autoscroll de 7 s `sine.inOut` | Progreso por sección → clases + uniforms |
| [homunculus](../analisis/01-estudios-agencias/homunculus.md) | Propio (escena Inside) | `_wheelY` directo al `scrollTop`; suavizado solo en WebGL `lerp 0.08`; móvil por transform con inercia `0.975` | No | No | Items en serpiente 3D (`mouseX/Y`) | No | `yp` → posición 3D |
| [shader](../analisis/01-estudios-agencias/shader.md) | Lenis 1.3.3 + Lenis Snap | `autoRaf:false, syncTouch:true, syncTouchLerp:0.05`; wrapper `#scroll-container`; altura 21580 px; unidad = viewports | No (todo en 3D) | Sí, en `/work/*` | Capas 3D | Sí (Lenis Snap con rangos por dirección; teclado 2000/3000 ms) | Cámara y UI leen el store |
| [unseen](../analisis/01-estudios-agencias/unseen.md) | ASScroll + ScrollTrigger (casos); scroll virtual WebGL en `/projects/` | ASScroll `ease .075`, `touchScrollType:"transform"`; projects `smooth += .05·(target−smooth)` | No | `.js-grid-slider` arrastrable | Shader (`u_innerY −.2→.1`, `u_innerScale 1.2→1`) | No | `scrub:true` en peel/parallax; `scrub:.5` en mockups |
| [junni](../analisis/01-estudios-agencias/junni.md) | Lenis 1.1.8 + ScrollTrigger en un ticker | `duration:7, easing: t=>Math.min(1,1.001-Math.pow(20,-10*t)), syncTouch:true, touchInertiaMultiplier:25` | Sí: 4 pins en la home (KV, título, rodillo, tarjeta) | "JOIN US" `x → −width` con scrub | Contra-parallax en fotos (`−0.05×`) | No | Persianas, texto por carácter, rodillo, Lottie |
| [oryzo](../analisis/02-producto-marca-campana/oryzo.md) | Propio ("ScrollPane") con documento real | `Δ = (objetivo − actual)·(1 − e^(−12·dt))`, wheel recortado a ±200 px; ≈ Lenis `lerp .18` | "Escenarios fijos" (`position:fixed` + `visibility`) sin ScrollTrigger | `#social-content` 1:1 | Por cámara 3D y cards (−133→0 px) | Cuasi-snap en galería (`sineInOut`, pausa 10 % en extremos) | Todo es scrub en viewports |
| [google-caps](../analisis/02-producto-marca-campana/google-caps.md) | Nativo | Solo header que se oculta al bajar | No | No | No | No | No |
| [kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) | Nativo + `slideTo.js` propio | `d = 1 − 0.8^(60·dt)` para anclas | Pila de 3 `sticky` en el hero | Carruseles con `scroll-snap-type:x mandatory` | No | `scroll-snap-type:y mandatory` solo dentro de la pila del hero (clase `_snap`) | Solo Lottie |
| [summer-afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) | No hay scroll | `overflow:hidden; touch-action:none`; la rueda no hace nada | — | — | Parallax de cámara por mouse (±6.75°/±4.5°, lerp .035) | — | — |
| [p5aholic-experiments](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) | Scroll virtual propio | `wheel` clamp ±500; `alphaSpeed 10` ⇒ 15.4 % por update; `translate3d` de la lista | No | No | Cámara por resorte | No | `progress = scroll/max` alimenta el 3D |
| [sbs-storyline](../analisis/03-laboratorios-experiencias/sbs-storyline.md) | Arrastre de cámara (react-spring) | `target += −15·dx/clientWidth`; muelles 200/40 | No | Drag 2D | Puntero (`400/50`) | No | — |
| [guillaumegouessan](../analisis/04-portafolios-creativos/guillaumegouessan.md) | "FakeScroll" propio sobre scroll nativo | `ad += 0.1·(scrollY − ad)` por tick; fallback nativo si `innerWidth < 768 || innerHeight < 600` | No | No | Profundidad real: cámara avanza en z | No | Timeline GSAP pausada de duración 4.5 con `progress = ad/ld` |
| [taotajima](../analisis/04-portafolios-creativos/taotajima.md) | SmoothScroll propio + física de slider | impulsos `O += sign(delta)·0.002`; fricciones 0.9/0.8/0.85; imán al entero con `SineOut·0.035` | No | No | No | Sí, "imán" al slide más cercano | `progress` continuo en shader |

### 2.2 Variantes y cuándo usar cada una

| Variante | Referencias | Cuándo | Trade-off |
|---|---|---|---|
| **Lenis sobre scroll nativo** (documento real) | locomotive, junni, utsubo, shader | Sitio de páginas largas con SEO y anclas | Requiere `lenis.stop()` en overlays y menús (Junni, Utsubo, Shader) |
| **Scroll virtual con contenedor fijo** | utsubo (`#app{height:1250vh}`), shader (`#scroll-container`), homunculus, p5aholic | Una escena 3D fija que se narra por progreso | Pierdes `scrollY` nativo; hay que exponer progreso por store |
| **Scroll propio con documento real** | oryzo, guillaumegouessan | Control total del lerp, compatibilidad con barra/teclado | Hay que adoptar scroll externo y manejar táctil |
| **Pila sticky + snap condicional** | kokuyo | Hero de 2–4 slides full-viewport | Snap `mandatory` que atrapa al usuario (Kokuyo se queda atrapado en 1704 px con Space) |
| **Pins con ScrollTrigger + persianas** | junni | Narrativa de secciones con cambio de color | 4 spacers por página; recargar al cruzar breakpoint |
| **Sin scroll (cámara/drag)** | summer-afternoon, sbs-storyline | Experiencia tipo juego/mural | Accesibilidad y SEO exigen alternativa textual |
| **Scroll nativo puro** | google-caps | Producto/landing informativa | Cero riesgo de rendimiento |

### 2.3 Fórmula de suavizado comparada

| Sitio | Fórmula | Constante | Sensación medida |
|---|---|---|---|
| locomotive | Lenis `lerp` por frame | 0.1 | reposo ≈0.75 s tras el último evento |
| junni | `1.001 − 20^(−10t)` con `duration:7` | τ ≈ 0.234 s | 35 % a 0.1 s, 95 % a 0.7 s, 100 % ≈1.6 s: "cola larga" |
| oryzo | `1 − e^(−k·dt)` | k = 12 | 95 % en 0.25 s |
| p5aholic | `exp(−alphaSpeed/60)` | alphaSpeed 10 | 95 % en ≈0.3 s; **depende de la tasa de refresco**: con ticker a 65 fps y `dt` fijo, a 144 Hz se siente ≈20 % más lento |
| guillaumegouessan | lerp por frame | 0.1 | 50 % en ≈110 ms, 99 % en ≈730 ms; **dependiente de fps** |
| unseen | ASScroll `ease` | 0.075 | más pesado |
| utsubo | Lenis con `wheelMultiplier .5` | `lerp .1` | rueda a media velocidad |
| shader | Lenis defaults + `syncTouchLerp .05` | — | inercia táctil más larga que el default (.075) |

**Recomendación:** usar siempre la forma independiente de la tasa de refresco `1 − e^(−k·dt)` (Oryzo; p5aholic y Guillaume cometen el error contrario) con k entre 10 y 12 para un scroll "ágil" y k≈7 para uno "pesado".

### 2.4 Receta original: Lenis + ScrollTrigger + GSAP en un solo ticker

```js
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const lenis = new Lenis({
  autoRaf: false,           // lo llama el ticker (patrón de Locomotive/Shader)
  lerp: reduce ? 1 : 0.1,   // 0.1 = default medido en Locomotive/Utsubo
  smoothWheel: !reduce,
  syncTouch: false          // touch nativo, como Locomotive
});

lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(t => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);

// Overlays: detener el scroll (Junni, Utsubo, Shader lo hacen)
export const lock = () => lenis.stop();
export const unlock = () => lenis.start();
```

### 2.5 Receta original: progreso CSS por elemento (telón del hero de Locomotive)

```css
.hero { --p: 0; height: 100svh; clip-path: inset(0); }           /* --p: 0 → 1 mientras la sección sale */
.hero__bg { position: fixed; inset: 0; z-index: -1;
  transform: translate3d(0, calc(-25vh * var(--p)), 0); }          /* sube 25vh mientras la página sube 100vh */
.hero__bg::before { content: ""; position: absolute; inset: 0; background: #000; opacity: calc(var(--p) * .75); }
```

```js
// Escribe --p en cada frame desde Lenis (rango 0 → 1 al recorrer la altura del hero)
const hero = document.querySelector('.hero');
lenis.on('scroll', () => {
  const r = hero.getBoundingClientRect();
  hero.style.setProperty('--p', Math.min(1, Math.max(0, -r.top / r.height)).toFixed(4));
});
```

### 2.6 Receta original: scrub con timeline pausada (patrón Guillaume / Oryzo)

```js
// Timeline de duración fija; el scroll suavizado manda el progress
const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } });
tl.to('.veil',   { autoAlpha: 0, duration: 0.5 }, 0)
  .to(camera.position, { z: 3.3, y: 2.0, duration: 4 }, 0.5);   // Guillaume: 0.5 → 4.5 con ease none

let smooth = 0;
gsap.ticker.add((_, dt) => {
  const target = scrollY / (document.body.scrollHeight - innerHeight);
  smooth += (target - smooth) * (1 - Math.exp(-10 * dt / 1000)); // independiente de fps
  tl.progress(smooth);
});
```

### 2.7 Receta original: pila `sticky` con snap solo dentro de la pila (kokuyo)

```css
.stack { height: calc(var(--n) * 100svh); position: relative; }
.stack > section { position: sticky; top: 0; height: 100svh; }
html.is-snap { scroll-snap-type: y mandatory; scroll-snap-stop: always; }
.snap-target { scroll-snap-align: start; height: 100svh; }
```

```js
// Activa el snap SOLO mientras scrollY esté dentro de la pila; así no atrapa al salir
const stack = document.querySelector('.stack');
addEventListener('scroll', () => {
  const inside = scrollY > 0 && scrollY <= stack.offsetHeight - innerHeight;
  document.documentElement.classList.toggle('is-snap', inside);
}, { passive: true });
```

Aviso: Kokuyo con `mandatory` se queda atrapado en la última sección con Space (análisis: [kokuyo](../analisis/02-producto-marca-campana/kokuyo.md)). Mejor `proximity` o libera el snap en la última sección.

### 2.8 Comportamiento en móvil (scroll)

| Sitio | Qué cambia en móvil |
|---|---|
| [locomotive](../analisis/01-estudios-agencias/locomotive.md) | Touch nativo; `--progress` sigue funcionando (el telón se ve); `--vh` se recalcula solo si cambia el ancho |
| [utsubo](../analisis/01-estudios-agencias/utsubo.md) | `syncTouch:true`, `touchMultiplier .8`; sin gate; giroscopio en vez de mouse |
| [shader](../analisis/01-estudios-agencias/shader.md) | `syncTouch:true`, `syncTouchLerp .05`; bloom desactivado, DPR ≤1.5 |
| [oryzo](../analisis/02-producto-marca-campana/oryzo.md) | `touch-action:none`, arrastre con inercia propia (fricción 2.1→1.9); zoom bloqueado; `filter` por char desactivado; barra se desvanece 0.5 s tras dejar de hacer scroll |
| [homunculus](../analisis/01-estudios-agencias/homunculus.md) | Scroll por `transform` con inercia `0.975`; recarga la página si cambia la clase de dispositivo |
| [junni](../analisis/01-estudios-agencias/junni.md) | `syncTouch:true`, `touchInertiaMultiplier:25`; recarga al cruzar 950 px; sin grano, gooey ni hovers; rodillo con 21° por ítem |
| [guillaumegouessan](../analisis/04-portafolios-creativos/guillaumegouessan.md) | Fallback a scroll nativo si `innerWidth < 768` |
| [taotajima](../analisis/04-portafolios-creativos/taotajima.md) | Smooth scroll solo en `pc && !mac`; swipe vertical con `E −= (dx+dy)·5e-4`; sin video ni canvas de texto |
| [kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) | Hero a 839 px sin "peek"; snap por gesto táctil |
| [p5aholic-experiments](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) | **No hay versión móvil**: aviso bloqueante (anti-patrón) |
| [summer-afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) | Joystick flotante, `touch-action:none`; mismo WebGL completo |

---

## 3. Reveals (entradas de contenido)

### 3.1 Tabla de técnicas

| Técnica | Sitio | from → to | Duración | Stagger | Easing | Disparo |
|---|---|---|---|---|---|---|
| **Baraja de letras (scramble/shuffle)** | [locomotive](../analisis/01-estudios-agencias/locomotive.md) | 1 grafema desplazado por paso → texto original | 4 pasos × 62.5 ms = 250 ms | — | discreto | `enter` de Barba + IntersectionObserver |
| **Depixelado de imagen** | [locomotive](../analisis/01-estudios-agencias/locomotive.md) | mosaico 8→16→32→48→96→128 columnas → nítido | 6 pasos × 100 ms | — | escalonado | tras `lazyLoad`, hover |
| **Chars con blur + máscara, scrubbeado** | [oryzo](../analisis/02-producto-marca-campana/oryzo.md) | `blur .1em→0`, `translateX .25ex→0`, opacity 0→1 | ventana de scroll 1.35–1.5 vh | por char: `.3k` | `expoOut` | Progreso de sección (reversible) |
| **Cover-wipe (cortinilla blanca)** | [p5aholic-experiments](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) | `::after` blanco `translate3d(0,0)→(0,−101%)` bajo wrapper `overflow:hidden` | 0.8 s, delay .4 s | ninguno (todo a la vez) | `cubic-bezier(.6,.1,.1,1)` | Clase `enter-active` |
| **Líneas con máscara por GSAP** | [p5aholic-experiments](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) | `span y:101% → 0` dentro de `p{overflow:hidden}` | 0.9 s | 0.045 s | `easeOut` custom | Entrada de ruta |
| **Stop-motion (`uAutostepin`)** | [kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) | offset aleatorio acumulado (2–4 pasos) → 0, sin opacity | 120 ms por paso (240–480 ms) | 10 ms entre elementos | sin easing (saltos) | IntersectionObserver |
| **Fade/fadeUp declarativo** | [unseen](../analisis/01-estudios-agencias/unseen.md) | `autoAlpha 0, y 30 → 0` | 1.5 s | — | `expo.out` | ScrollTrigger `once`, `top 80%` |
| **Texto largo en WebGL** | [unseen](../analisis/01-estudios-agencias/unseen.md) | `u_progress 0→1` | 3.5 s | — | `power2.out` | ScrollTrigger `once` |
| **Peel / parallax de imagen en shader** | [unseen](../analisis/01-estudios-agencias/unseen.md) | `u_progress 0→1.5`; `u_innerY −.2→.1` | scrub | — | `sine.out` / `none` | Scrub `top bottom → bottom 70%` |
| **Texto por carácter que "se lee"** | [junni](../analisis/01-estudios-agencias/junni.md) | opacity 0→1 y color → final | 0.8 s | 0.08 s por char | scrub | `top bottom-=30%` → `+=1.5·líneas` |
| **Título con eco que colapsa** | [junni](../analisis/01-estudios-agencias/junni.md) | 7 copias con `yPercent ±20/40/60` → 0 | 0.3 s | 0.01 s | scrub | ScrollTrigger |
| **Título de página con squash** | [junni](../analisis/01-estudios-agencias/junni.md) | `opacity 0; translateY(70px) scale(.6,1.4)` → normal | 1 s | — | `cubic-bezier(.72,-.3,.38,1)` | `data-pagehead=true` |
| **Entrada en cascada de barras** | [guillaumegouessan](../analisis/04-portafolios-creativos/guillaumegouessan.md) | `x:400, opacity:0` → `0, 1` | 1 s | 0.1 s (+0.02 por fila) | `expo.out` | `loader:complete` |
| **Descodificación (glitch/pixelado)** | [sbs-storyline](../analisis/03-laboratorios-experiencias/sbs-storyline.md) | distorsión 1→0, pixelado 1→0 | 1.5 s (delay 1.2 s) | — | `easeOutCubic` | `appReady` |
| **Hoja de papel que se infla** | [summer-afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) | `scale 0, rot −40°` → `scale 1, rot .5°` | 2 s | capas .20 → .35 → .95 → 1.5 s | `inOut3` | Clic / proximidad |
| **Máscara bitmap** | [homunculus](../analisis/01-estudios-agencias/homunculus.md) | `mask-size 100% 0% → 100% 100%` | 0.55 s / 0.8 s (+.25 s) | — | `cubic-bezier(.65,.03,.49,.95)` | Clase |
| **Letter roll de columnas** | [utsubo](../analisis/01-estudios-agencias/utsubo.md) | `translate3d(100%,0,0) skew(-10deg)` → 0 | 1.2 s | +15 ms/letra | `--mainEasing` | `.show` por progreso |
| **Wipe diagonal con borde** | [kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) | `mask-image` lineal por clase `_show` | 1.2–1.5 s | — | `cubic-bezier(.3,0,.3,1)` | `uSlashshow` |
| **Sin reveals** | [google-caps](../analisis/02-producto-marca-campana/google-caps.md), [taotajima](../analisis/04-portafolios-creativos/taotajima.md) (DOM) | — | — | — | — | — |

### 3.2 Reglas observadas

- **Todo reveal es ease-out** (cubic, quart, expo). La excepción es el "squash & stretch" de Junni (anticipación) y el overshoot (`backOut`) en pops de Oryzo/Taotajima.
- **Scrub vs disparo:** Oryzo, Junni y Unseen (peel) usan reversibles scrubbeados; Unseen, Kokuyo y Locomotive usan disparos de una sola vez (`once`).
- **Stagger corto y por unidad pequeña:** 10 ms/char (Locomotive preloader, Junni service), 15 ms/letra (Utsubo), 45 ms/línea (p5aholic), 80 ms/char en scrub (Junni), 100 ms/barra (Guillaume).
- **Estados iniciales en CSS para evitar parpadeo:** [summer-afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) (`opacity:.0001`, `scale(.001)`), [kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) (offset aplicado de inmediato).
- **Mobile:** reducir o quitar blur por char (Oryzo: `filter:none` en móvil), simplificar reveals (Taotajima: texto DOM con `opacity/translate` .2–.8 s).

### 3.3 Receta original: reveal de líneas con máscara (GSAP + SplitText)

```js
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(SplitText, ScrollTrigger);

document.querySelectorAll('[data-reveal="lines"]').forEach(el => {
  const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'line' });
  gsap.from(split.lines, {
    yPercent: 110,
    duration: 1.0,                 // 0.9–1.2 s, rango visto en p5aholic/Unseen/Oryzo
    ease: 'expo.out',              // ≈ cubic-bezier(.16,1,.3,1)
    stagger: 0.06,                 // 45–100 ms
    scrollTrigger: { trigger: el, start: 'top 80%', once: true }   // 'top 80%' como Unseen
  });
});
```

### 3.4 Receta original: chars con blur scrubbeado (firma de Oryzo)

```js
const split = SplitText.create('.big-title', { type: 'chars' });
gsap.fromTo(split.chars,
  { opacity: 0, filter: 'blur(.1em)', x: '.25ex' },
  { opacity: 1, filter: 'blur(0em)', x: 0, ease: 'expo.out', stagger: 0.03,
    scrollTrigger: { trigger: '.big-title', start: 'top 85%', end: 'top 35%', scrub: true } });
// En móvil: omite 'filter' (Oryzo lo desactiva)
```

### 3.5 Receta original: cover-wipe en CSS puro (p5aholic)

```css
.cover { position: relative; display: inline-block; overflow: hidden; vertical-align: top; }
.cover::after { content: ""; position: absolute; inset: 0; background: #fff; pointer-events: none; opacity: 0; }
.is-in .cover { animation: cover-in .8s cubic-bezier(.6,.1,.1,1) forwards; }
.is-in .cover::after { opacity: 1; animation: cover-out .8s .4s cubic-bezier(.6,.1,.1,1) forwards; }
@keyframes cover-in  { from { opacity: 0; transform: translate3d(0,10%,0); } to { opacity: 1; transform: none; } }
@keyframes cover-out { to { transform: translate3d(0,-101%,0); } }
@media (prefers-reduced-motion: reduce) { .is-in .cover, .is-in .cover::after { animation: none; opacity: 1; } .is-in .cover::after { opacity: 0; } }
```

### 3.6 Receta original: stop-motion de entrada (kokuyo)

```js
// Cada elemento aparece desplazado y "asienta" en 2-4 pasos discretos, sin easing
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target; io.unobserve(el);
  const steps = el.__steps; let i = steps.length;
  const t = setInterval(() => {
    i--; el.style.transform = i > 0 ? steps[i - 1] : '';
    if (i <= 0) clearInterval(t);
  }, 120);                                  // 120 ms por paso, medido en Kokuyo
}));
document.querySelectorAll('[data-stepin]').forEach(el => {
  const n = 2 + Math.floor(Math.random() * 3);              // 2, 3 o 4 pasos
  el.__steps = Array.from({ length: n }, (_, k) => {
    const j = k + 1;
    return `translate3d(${(Math.random()*30 - 15)*j*0.05}px, ${(Math.random()*30 + 20)*j*0.05}px, 0) rotate(${(Math.random()*8 - 4)*j*0.3}deg)`;
  });
  el.style.transform = el.__steps[n - 1];                   // desplazado desde el primer frame
  io.observe(el);
});
```

---

## 4. Hovers y micro-interacciones (por tipo de elemento)

### 4.1 Links de navegación y texto

| Sitio | Efecto | Valores |
|---|---|---|
| [locomotive](../analisis/01-estudios-agencias/locomotive.md) | Shuffle de letras + subrayado 2 px en corte seco | 4 llamadas a 0, 62.5, 125, 187.5 ms (≈190 ms); sin `transition` |
| [oryzo](../analisis/02-producto-marca-campana/oryzo.md) | Letter flip: letras ruedan hacia arriba y aparece el duplicado; los otros items bajan a 50 % | Ratio a velocidad `2 + 4/nChars` por s (≈0.36–0.40 s); `backOut`; el stagger sigue la dirección del mouse |
| [utsubo](../analisis/01-estudios-agencias/utsubo.md) | Letter roll crema → ámbar por letra | .5 s, +15 ms/letra, `--mainEasing` |
| [unseen](../analisis/01-estudios-agencias/unseen.md) | La fuente cambia a Saol Display Italic al rodar | `yPercent 0→−120` / `150→0`, `circ.inOut`, stagger .014 s |
| [guillaumegouessan](../analisis/04-portafolios-creativos/guillaumegouessan.md) | Opacidad .5 → 1 | `opacity .5s` ease |
| [kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) | Opacidad 1 → .5 instantánea (vía clase `_hover`, no `:hover`) | 0 ms |
| [taotajima](../analisis/04-portafolios-creativos/taotajima.md) | Subrayado que crece de izquierda a derecha | `scaleX 0→1`, .3 s `cubic-bezier(.645,.045,.175,1)` |
| [junni](../analisis/01-estudios-agencias/junni.md) | Viñeta cuadrada → tachado; subrayado SNS | `.3s width` + `.1s height`; SNS `.4s cubic-bezier(.86,0,.07,1)` |
| [homunculus](../analisis/01-estudios-agencias/homunculus.md) | Subrayado 1 px que crece o se retira | .25–.3 s ease-out |
| [summer-afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) | Guion `::before scaleX(.65)` | .4 s `cubic-bezier(.5,0,.1,1)` (único hover en CSS puro) |

### 4.2 Botones y CTAs

| Sitio | Efecto | Valores |
|---|---|---|
| [oryzo](../analisis/02-producto-marca-campana/oryzo.md) | Píldora → fondo oscuro; la `.is-dark` con borde naranja y resplandor interior | `transition` solo en estado hover: entra .18 s, sale instantáneo; `.is-dark` `.25s` |
| [unseen](../analisis/01-estudios-agencias/unseen.md) | `fill`: relleno sube desde abajo, texto rueda; `border`: el borde SVG se redibuja | `expo.inOut` .6–.8 s; borde con 3 máscaras |
| [junni](../analisis/01-estudios-agencias/junni.md) | `flipBtn`: rodillo 3D que gira hacia arriba | `perspective:1000px`; `transform .2s`; `rotateX(-90deg) translateY(50%)` |
| [homunculus](../analisis/01-estudios-agencias/homunculus.md) | Relleno blanco sube (`scaleY 0→1`, origin top→bottom) | 0.2 s ease-out |
| [taotajima](../analisis/04-portafolios-creativos/taotajima.md) | Disco PLAY: `scale 1→.75→1` + texto/chevrón se desplazan | .4 s `easeOutBack` |
| [kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) | Botón "///": `width 48.58→167.47 px` | `width .1s linear` solo ≥768 px |
| [google-caps](../analisis/02-producto-marca-campana/google-caps.md) | Material: color y sombra | `.2s ease` (`background-color`, `box-shadow`, `color`) |
| [summer-afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) | "Tecla de papel": `scale 1.1` en hover, se hunde en su sombra al presionar | .15 s `power2.out`; `x:2,y:2` y `boxShadow "0 0 0"` |

### 4.3 Imágenes, tarjetas y listas

| Sitio | Efecto | Valores |
|---|---|---|
| [locomotive](../analisis/01-estudios-agencias/locomotive.md) | Miniatura que se abre de 0 a 1.5em dentro de la fila + shuffle + depixelado | `width .45s` (entra) / `.2s` (sale), `cubic-bezier(0.23,1,0.32,1)` |
| [guillaumegouessan](../analisis/04-portafolios-creativos/guillaumegouessan.md) | "Push + roll" del item de lista | `transform .6s cubic-bezier(.19,1,.22,1)`; el contenido entra sin delay y la barra con delay .04 s (cruzado) |
| [unseen](../analisis/01-estudios-agencias/unseen.md) | Tarjeta WebGL: `u_innerScale 1→1.1` | .3 s `power2.out` |
| [junni](../analisis/01-estudios-agencias/junni.md) | Imagen → video del proyecto (WebGL) | `uHover 0→1` en 0.2 s |
| [taotajima](../analisis/04-portafolios-creativos/taotajima.md) | Miniatura WebGL `scale 1→1.25` + ripple | .6 s `Back.easeOut` (sale .7 s `Quart.easeOut`) |
| [homunculus](../analisis/01-estudios-agencias/homunculus.md) | Tarjeta: `grayscale(90%)→0` | .4 s ease-out |
| [p5aholic-experiments](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) | Título: intercambio de opacidad entre capa `fill` y capa `outline` (stroke 1.5 px) | .3 s `cubic-bezier(.3,.1,.2,1)` |
| [sbs-storyline](../analisis/03-laboratorios-experiencias/sbs-storyline.md) | Emojis: entra al instante (`.005s`), sale en `.4s` | asimetría entrada/salida |

### 4.4 Loops de "vida" y parpadeo

| Sitio | Efecto | Valores |
|---|---|---|
| [kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) | Burbujas y tags con `steps()` (borde que tiembla) | `steps(3)` 1 s alternate; `tagrotate 1s steps(1)` |
| [taotajima](../analisis/04-portafolios-creativos/taotajima.md) | `isLoop` cada 6 s durante 0.8 s | recuerda la interactividad cuando el usuario está ocioso |
| [junni](../analisis/01-estudios-agencias/junni.md) | "JOIN US": cada letra de contorno a sólido | `char-blinking 2.1s linear`, 0.35 s por letra |
| [google-caps](../analisis/02-producto-marca-campana/google-caps.md) | Caret | `blink 1s steps(1) infinite` |
| [sbs-storyline](../analisis/03-laboratorios-experiencias/sbs-storyline.md) | Parpadeos "analógicos" | `0.05 s linear infinite` (logo), `0.1 s` (píldora) |

### 4.5 Guía de elección

- **Marca editorial/tipográfica:** letter roll o shuffle (Oryzo, Utsubo, Unseen, Locomotive).
- **Marca corporativa/producto:** cambios de color/opacidad de 150–300 ms (Google Caps, Kokuyo, Guillaume).
- **Experiencia 3D:** el hover es un uniform (Junni `uHover`, Taotajima ripple, Unseen `u_innerScale`).
- **Táctil:** condicionar a `(hover:hover) and (pointer:fine)`. Kokuyo y Summer Afternoon filtran por `pointerType`, Junni por `data-agent`.

### 4.6 Receta original: letter roll con CSS + un poco de JS

```html
<a class="roll" href="#"><span class="roll__t" data-text="Proyectos">Proyectos</span></a>
```

```css
.roll { overflow: hidden; display: inline-block; line-height: 1.1; }
.roll__char { display: inline-block; position: relative; transition: transform .4s cubic-bezier(.16,1,.3,1); }
.roll__char::after { content: attr(data-c); position: absolute; left: 0; top: 100%; }
@media (hover:hover) and (pointer:fine) { .roll:hover .roll__char { transform: translateY(-100%); } }
```

```js
// Divide en chars con delay de 15 ms (Utsubo); el clon va en ::after para no duplicar el DOM de lectura
document.querySelectorAll('.roll__t').forEach(el => {
  const txt = el.textContent; el.setAttribute('aria-label', txt); el.textContent = '';
  [...txt].forEach((c, i) => {
    const s = document.createElement('span'); s.className = 'roll__char';
    s.dataset.c = c; s.textContent = c === ' ' ? ' ' : c; s.setAttribute('aria-hidden', 'true');
    s.style.transitionDelay = `${i * 15}ms`; el.appendChild(s);
  });
});
```

### 4.7 Receta original: shuffle de letras (Locomotive)

```js
// 4 pasos cada 62.5 ms que permutan letras por palabra y al final restauran
export function shuffleOnHover(el) {
  const original = el.textContent;
  el.setAttribute('aria-label', original);
  let timers = [];
  const shuffleWord = w => [...w].map(c => c).sort(() => Math.random() - .5).join('');
  el.addEventListener('mouseenter', () => {
    [0, 62.5, 125].forEach(ms => timers.push(setTimeout(() =>
      el.textContent = original.split(' ').map(shuffleWord).join(' '), ms)));
    timers.push(setTimeout(() => el.textContent = original, 187.5));
  });
  el.addEventListener('mouseleave', () => { timers.forEach(clearTimeout); timers = []; el.textContent = original; });
}
```

### 4.8 Receta original: botón con relleno que sube (CSS)

```css
.btn { position: relative; overflow: hidden; border: 1px solid currentColor; border-radius: 999px; padding: .8em 1.4em; }
.btn::before { content: ""; position: absolute; inset: 0; background: #212121; transform: translateY(101%);
  transition: transform .6s cubic-bezier(.87,0,.13,1); z-index: -1; }
.btn > span { transition: color .4s cubic-bezier(.87,0,.13,1); }
@media (hover:hover) { .btn:hover::before { transform: none; } .btn:hover > span { color: #fff; } }
.btn:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
```

(Curva y duración de Unseen: `expo.inOut` / `cubic-bezier(.87,0,.13,1)`, .4–.6 s.)

---

## 5. Cursores

### 5.1 Tabla comparativa

| Sitio | ¿Custom? | Seguimiento | Estados / detalles |
|---|---|---|---|
| [locomotive](../analisis/01-estudios-agencias/locomotive.md) | No (solo estela de fotos en Careers) | Estela: lerp .1, spawn cada 80 px | Foto: `scale .5→1` + rot ±8° en .25 s, `→1.2` en 1 s, salida .3 s `power2.in` |
| [summer-afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) | No; el mouse es un **controlador** | Parallax ±6.75°/±4.5°, lerp .035; steering al presionar (máx. a 200 px) | Clic derecho corto = salto |
| [oryzo](../analisis/02-producto-marca-campana/oryzo.md) | Solo en el overlay de video | 1:1, sin suavizado; círculo 3.5em (47.25 px) | `pause`/`play`/`close`/`scale(.2)` |
| [guillaumegouessan](../analisis/04-portafolios-creativos/guillaumegouessan.md) | No; el mouse **es la cámara** | `rig.rotation.y += (0.5·mouse.x − rot)·0.1` (±28.6°) | `cursor:pointer` según raycast |
| [p5aholic-experiments](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) | Sí (`cursor:none`) | `alphaSpeed 40` (≈49 % por frame, ≈75 ms de lag) | Punto 15 px → ×3.5 en títulos, ×2.5 en texto; `mix-blend-mode: difference`; imán sobre swatches (área 64 px) |
| [google-caps](../analisis/02-producto-marca-campana/google-caps.md) | No | — | El caret del H1 hace de firma |
| [utsubo](../analisis/01-estudios-agencias/utsubo.md) | No (indicador HOLD TO INTERACT) | `translate3d` por JS, throttle 500→30 ms | Hold: umbral 150 ms, bloqueo extendido 4 s; anillo `stroke-dashoffset` |
| [sbs-storyline](../analisis/03-laboratorios-experiencias/sbs-storyline.md) | Sí (sobre el nativo) | react-spring `mass 1, tension 500, friction 50` (≈150 ms) | Etiqueta, anillo de historia 110 px, Return |
| [homunculus](../analisis/01-estudios-agencias/homunculus.md) | Sí (círculo "trace" sobre el nativo) | lerp .10·`_d` (≈150 ms) | 20 px libre; 80 px sobre etiquetas; 160 px sobre `Inside`; GSAP .4 s `Power2.easeOut` |
| [kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) | No | — | — |
| [shader](../analisis/01-estudios-agencias/shader.md) | No; cursor nativo cambiado por JS | — | `default`/`pointer`/`grab`/`grabbing` |
| [taotajima](../analisis/04-portafolios-creativos/taotajima.md) | No | Interno (raycast) lerp .15 | — |
| [unseen](../analisis/01-estudios-agencias/unseen.md) | Sí (101×101, no oculta el nativo) | `speed .2`; óvalo estirado: `squeeze = min(dist/200, .55)` | `link` salta al centro y se ensancha; `hide`; `drag` (anillo de progreso); `video`; `hold` |
| [junni](../analisis/01-estudios-agencias/junni.md) | Sí (dos capas) | Anillo de texto: lerp .1 por frame; gooey: 360 celdas de 60 px, TTL .2 s | Texto circular "SCROLL DOWN"/"MORE DETAIL"; filtro SVG `feGaussianBlur 7` → `feColorMatrix` |

### 5.2 Cuándo usar cada uno

- **Sin cursor custom** (9 de 14): la norma. Los sitios que no lo necesitan lo reemplazan con una señal propia (caret, mouse-como-cámara).
- **Cursor sobre el nativo (no lo oculta):** Unseen, Junni, SBS, Homunculus. Mejor accesibilidad que `cursor:none`.
- **Mixto con `difference`:** p5aholic. Funciona en fondos claros y oscuros sin tokens extra.
- **Siempre desactivar en táctil:** Unseen y p5aholic lo quitan; Junni lo cambia por un sello fijo en móvil.

### 5.3 Receta original: cursor con squeeze (Unseen) sobre el cursor nativo

```css
.cursor { position: fixed; left: 0; top: 0; z-index: 11000; pointer-events: none;
  width: 32px; height: 32px; border: 1.5px solid currentColor; border-radius: 50%; mix-blend-mode: difference; color: #fff; }
@media (hover: none), (pointer: coarse) { .cursor { display: none; } }
```

```js
const el = document.querySelector('.cursor');
let mx = innerWidth / 2, my = innerHeight / 2, x = mx, y = my;
addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
gsap.ticker.add(() => {
  const k = 0.2;                                           // speed .2 medido en Unseen
  const dx = mx - x, dy = my - y;
  x += dx * k; y += dy * k;
  const squeeze = Math.min(Math.hypot(dx, dy) / 200, 0.55);
  const a = Math.atan2(dy, dx) * 180 / Math.PI;
  el.style.transform = `translate3d(${x - 16}px, ${y - 16}px, 0) rotate(${a}deg) scale(${1 + squeeze}, ${1 - squeeze})`;
});
document.addEventListener('pointerover', e => el.classList.toggle('is-link', !!e.target.closest('a,button')));
```

### 5.4 Receta original: estela de fotos al mover el mouse (Locomotive/Careers)

```js
// Spawn de un clon cada 80 px de recorrido; vida: aparece, crece, se desvanece
let last = { x: 0, y: 0 };
addEventListener('pointermove', e => {
  if (Math.hypot(e.clientX - last.x, e.clientY - last.y) < 80) return;
  last = { x: e.clientX, y: e.clientY };
  const img = pool.next();                                  // pool de ≥60 clones
  gsap.timeline()
    .set(img, { x: e.clientX, y: e.clientY, rotate: gsap.utils.random(-8, 8), scale: .5, autoAlpha: 0 })
    .to(img, { scale: 1, autoAlpha: 1, duration: .25 }, 0)
    .to(img, { scale: 1.2, duration: 1, ease: 'power1.out' })
    .to(img, { scale: .5, autoAlpha: 0, duration: .3, ease: 'power2.in' });
}, { passive: true });
```

---

## 6. Transiciones de página y de estado

### 6.1 Tabla comparativa

| Sitio | Motor | Transición | Duración | Notas |
|---|---|---|---|---|
| [locomotive](../analisis/01-estudios-agencias/locomotive.md) | Barba 2.9.7 (PJAX) | "Glitch tipográfico": los textos visibles se barajan 1 grafema cada 62.5 ms; sin overlay ni wipe; el color de tema transiciona .3 s | `leave` 250 ms + `enter` 250 ms | `work-next`: autoavance por scroll (la imagen sube `y:100%→0` scrub); precarga el siguiente HTML |
| [unseen](../analisis/01-estudios-agencias/unseen.md) | Highway 2.2.0 + render targets | Zoom-through entre dos escenas (`u_progress 0→1`); wipe diagonal al color del proyecto; scroll-driven al siguiente caso | 3 s `power4.inOut` / 2 s `power4.inOut`; 2.5 s `power2.inOut` a World | Si tarda >500 ms aparece "(Loading)"; el canvas y el audio persisten |
| [junni](../analisis/01-estudios-agencias/junni.md) | Swup 4.7.0 | Cuadrícula de 14×8 losetas (`scale 0→1.01`, `borderRadius 20→0`); "works": el mesh vivo con `VideoTexture` se expande a pantalla completa | Losetas 0.4 s `power3.inOut` (show) / `power2.out` (hide), stagger `0.03·(fila+rand 5)`; expansión 1.2 s (desde home) / 0.8 s (desde lista) | Secuencia con esperas de 300 ms; recarga al cruzar 950 px |
| [utsubo](../analisis/01-estudios-agencias/utsubo.md) | Taxi.js | Cortina negra del menú actúa como transición | 1000 ms (con cortina) / 600 ms (sin) | Canvas, header y audio persisten; música baja con low-pass |
| [shader](../analisis/01-estudios-agencias/shader.md) | Next router + render targets | Page-curl (hoja que se levanta) hacia subpágina; `fade/direct/overlay/below` entre escenas | Spring `damping 20, stiffness 85` (≈0.8 s); tween 1.3 s en accesibilidad | Se renderizan 30 frames de warm-up antes de animar |
| [p5aholic-experiments](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) | vue-router `mode:"out-in"`, `css:false` | Cortinillas blancas (`cover-in`) + fade del contenido; el `BackCanvas` persiste | 1.2 s (1.6 s hacia un "day") | El hook añade clase y espera con `sleep(t)` |
| [taotajima](../analisis/04-portafolios-creativos/taotajima.md) | History API (SPA), un canvas persistente | Shader con 2 texturas y `progress` continuo; lista ↔ slide con 4 esquinas desfasadas | Inercia ≈0.8–1.2 s; `Cubic.easeInOut` 1.2 s + `Quad.easeInOut` 1.5 s | Home ↔ lista: mezcla con blanco 1.5 s |
| [homunculus](../analisis/01-estudios-agencias/homunculus.md) | Escenas WebGL (sin router) | Warp polar con blobs (`scale` 6×/7×); cortina DOM `y −100%→0` en .5 s | 2 s ida; 1.2–1.7 s vuelta | Bloquea `mousemove` mientras dura (`isTransition`) |
| [sbs-storyline](../analisis/03-laboratorios-experiencias/sbs-storyline.md) | SPA `history.push`; canvas persistente | Cámara + lente `barrelStrength 1→0` (el mundo "se aplana") | Muelles 100/40, 40/30 | El UI sale (`showUI && !activeId`) |
| [summer-afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) | Cambio de estado en la misma escena | Overlay de escena `uOverlayTransition 0→1` (mezcla con `#FFF9EE` al 90 %) | 1 s `power2.inOut` | HUD sale `x:80` .75 s; audio ×0.4 en 1.35 s |
| [kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) | MPA; menú con `<dialog>` modal | Ninguna entre páginas (blanco a 120 ms) | — | Footer cambia de animación por ruta |
| [oryzo](../analisis/02-producto-marca-campana/oryzo.md) | Una sola ruta | Equivalentes internos: barrido diagonal, vista térmica, cambio de tema | Page fade .3 s lineal | — |
| [google-caps](../analisis/02-producto-marca-campana/google-caps.md), [guillaumegouessan](../analisis/04-portafolios-creativos/guillaumegouessan.md) | — | No existen | — | Links del menú: `scrollTo` 0.5 s |

### 6.2 Cuándo usar cada una

| Familia | Ejemplos | Úsala cuando |
|---|---|---|
| **Glitch/tipográfica, sin overlay** | Locomotive | La tipografía es la marca; transición muy rápida (500 ms) |
| **Cuadrícula de losetas** | Junni | Marca lúdica; necesitas cubrir un swap de contenido |
| **Zoom-through entre escenas 3D** | Unseen | Canvas persistente con escenas que comparten mundo |
| **Elemento compartido (mesh vivo)** | Junni (works), Taotajima | Lista → detalle con imagen/video protagonista |
| **Cortina de color** | Utsubo (menú), p5aholic (blanca) | Barato y robusto; funciona en MPA con Taxi/Barba/Swup |
| **Page-curl** | Shader | Metáfora de oficina/papel |
| **MPA sin transición** | Kokuyo | Sitio corporativo; prioriza velocidad |

### 6.3 Receta original: transición glitch + tema (Barba)

```js
import barba from '@barba/core';
const leaves = root => { const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const out = []; for (let n; (n = w.nextNode());) if (n.textContent.trim()) out.push(n); return out; };
const scramble = n => { n.__o ??= n.textContent;
  n.textContent = n.__o.split(' ').map(w => [...w].sort(() => Math.random() - .5).join('')).join(' '); };
const restore = n => { if (n.__o != null) n.textContent = n.__o; };

barba.init({
  timeout: 10000,
  transitions: [{
    name: 'glitch',
    leave: ({ current }) => new Promise(res => {
      const ns = leaves(current.container); let k = 0;
      const t = setInterval(() => { ns.forEach(scramble); if (++k >= 4) { clearInterval(t); res(); } }, 62.5);  // 4 × 62.5 ms = 250 ms
    }),
    enter: ({ next }) => { scrollTo(0, 0);
      const ns = leaves(next.container); let k = 0;
      const t = setInterval(() => { ns.forEach(scramble); if (++k >= 4) { clearInterval(t); ns.forEach(restore); } }, 62.5); }
  }]
});
barba.hooks.enter(({ next }) => {
  const d = new DOMParser().parseFromString(next.html, 'text/html');
  document.documentElement.dataset.theme = d.documentElement.dataset.theme || 'default';   // color de fondo transiciona .3 s
});
```

(Duraciones: `leave` 250 ms + `enter` 250 ms; tema .3 s `cubic-bezier(.215,.61,.355,1)`: [locomotive](../analisis/01-estudios-agencias/locomotive.md).)

### 6.4 Receta original: cuadrícula de losetas (Junni) con Swup + GSAP

```js
// overlay: <div class="grid" style="--c:14;--r:8"> con c*r <span> (fondo #111)
const cells = [...document.querySelectorAll('.grid span')];
const delay = i => 0.03 * (Math.floor(i / 14) + Math.random() * 5);   // fila + random(0,5)

export const show = () => gsap.fromTo(cells,
  { scale: 0, opacity: 0, borderRadius: 20, transformOrigin: '50% 0%' },
  { scale: 1.01, opacity: 1, borderRadius: 0, duration: .4, ease: 'power3.inOut', stagger: (i) => delay(i) });
export const hide = () => gsap.to(cells,
  { scale: 0, opacity: 0, borderRadius: 20, transformOrigin: '50% 100%', duration: .4, ease: 'power2.out', stagger: (i) => delay(i) });
// swup.hooks.before('content:replace', show); swup.hooks.on('visit:end', hide); lenis.stop()/start() alrededor
```

### 6.5 Receta original: View Transitions como base progresiva

```css
@view-transition { navigation: auto; }
::view-transition-old(root) { animation: .25s cubic-bezier(.215,.61,.355,1) both vt-out; }
::view-transition-new(root) { animation: .25s cubic-bezier(.215,.61,.355,1) both vt-in; }
@keyframes vt-out { to { opacity: 0; } } @keyframes vt-in { from { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { ::view-transition-group(*) { animation: none; } }
```

(Locomotive recomienda `View Transitions` + fallback en su receta; ninguno de los 14 sitios lo usa realmente: `viewTransitions: 0` en Utsubo y Summer Afternoon.)

---

## 7. Sonido

| Sitio | ¿Hay? | Motor | Diseño |
|---|---|---|---|
| [utsubo](../analisis/01-estudios-agencias/utsubo.md) | Sí, central | Howler 2.2.4 + Web Audio; 26 `.opus` ≈ 2.2 MB | Música por escena con crossfade 1.5 s (default 500 ms), SFX de UI con hover, reverb por convolución (`mix .25, decay 2, predelay 15 ms`), `localStorage.isMuted`, desbloqueo con el gate |
| [unseen](../analisis/01-estudios-agencias/unseen.md) | Sí, central | Howler con **un solo sprite** `audio.webm` (≈947 KiB) | Arranca muteado; `backing` con fade 0→1 en 1 s; filtro lowpass 14 kHz → 160 Hz al entrar a `/projects/` (1 s) y 160 Hz → 20 kHz al volver (1.8 s); botón "Enter without audio" |
| [homunculus](../analisis/01-estudios-agencias/homunculus.md) | Sí | Howler 2.2.3 + `<audio>` | `bgm2` vol .30, `bgm_rev` .18 en el interior, `caution.mp3` cada 1 s (.02), voz en sprite; analizador FFT 1024; crossfade 2 s `Power2.easeInOut`; pausa al perder foco |
| [summer-afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) | Sí | WebAudio vía three | Master .25 con `setTargetAtTime(τ=1 s)`; crossfade espacial bosque/playa por X; pasos ligados a velocidad; ducking ×.4 al abrir Info (1.35 s); arranca muteado hasta el primer gesto |
| [sbs-storyline](../analisis/03-laboratorios-experiencias/sbs-storyline.md) | Sí, es el contenido | 53 audios + 57 videos | `play()` con sonido → si se bloquea cae a `muted` → anillo con play/unmute |
| [locomotive](../analisis/01-estudios-agencias/locomotive.md) | Solo en L.I.S.A. (contact) | `AudioContext` + `AnalyserNode` | Toggle de sonido; home sin audio |
| [oryzo](../analisis/02-producto-marca-campana/oryzo.md), [google-caps](../analisis/02-producto-marca-campana/google-caps.md) (home), [kokuyo](../analisis/02-producto-marca-campana/kokuyo.md), [shader](../analisis/01-estudios-agencias/shader.md), [junni](../analisis/01-estudios-agencias/junni.md), [taotajima](../analisis/04-portafolios-creativos/taotajima.md), [guillaumegouessan](../analisis/04-portafolios-creativos/guillaumegouessan.md), [p5aholic-experiments](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) | No | — | Los `AudioContext` detectados son restos de three.js, YouTube o Rive |

**Reglas comunes:** estado inicial muteado, desbloqueo con un gesto, toggle visible con `aria-label`, memoria en `localStorage` (Utsubo), pausar al ocultar pestaña (Unseen, Homunculus, Summer Afternoon), volúmenes bajos (master .25–.30).

### Receta original: audio con gate y toggle

```js
import { Howl, Howler } from 'howler';
Howler.mute(true);                                   // inicia muteado (patrón de Unseen / Summer Afternoon)
const bgm = new Howl({ src: ['bgm.webm', 'bgm.mp3'], loop: true, volume: 0 });
let muted = localStorage.getItem('muted') === '1';

export function enter({ withSound }) {
  muted = !withSound; localStorage.setItem('muted', muted ? '1' : '0');
  Howler.mute(muted);
  if (!muted) { bgm.play(); bgm.fade(0, 0.3, 1000); }   // vol máx .25–.30, fade 1 s
}
document.addEventListener('visibilitychange', () => Howler.mute(document.hidden || muted));
```

---

## 8. Tokens de easing y duración comparados

### 8.1 Curvas `cubic-bezier` observadas y su uso

| Curva (equivalente) | Nombre habitual | Sitios y uso |
|---|---|---|
| `cubic-bezier(.215,.61,.355,1)` | easeOutCubic | [locomotive](../analisis/01-estudios-agencias/locomotive.md) (default UI: preloader .9 s, header, modales); [sbs-storyline](../analisis/03-laboratorios-experiencias/sbs-storyline.md) (intro del título 1.5 s); [taotajima](../analisis/04-portafolios-creativos/taotajima.md) (lista, .5 s) |
| `cubic-bezier(.23,1,.32,1)` | easeOutQuint | [locomotive](../analisis/01-estudios-agencias/locomotive.md) (miniatura .45/.2 s, newsletter .3 s, filtros .3 s + stagger 20 ms) |
| `cubic-bezier(.25,1,.5,1)` | easeOutQuart (`--mainEasing`) | [utsubo](../analisis/01-estudios-agencias/utsubo.md) (letter roll, menú, paginación, loader) |
| `cubic-bezier(.16,1,.3,1)` | easeOutExpo | [unseen](../analisis/01-estudios-agencias/unseen.md) (`transform 1s`, flechas); [utsubo](../analisis/01-estudios-agencias/utsubo.md) (`.htibtn` .5 s: variante `.19,1,.22,1`) |
| `cubic-bezier(.19,1,.22,1)` | easeOutExpo | [guillaumegouessan](../analisis/04-portafolios-creativos/guillaumegouessan.md) (push+roll .6 s); [taotajima](../analisis/04-portafolios-creativos/taotajima.md) (UI tras intro .8 s); [unseen](../analisis/01-estudios-agencias/unseen.md) (opacity .7 s) |
| `cubic-bezier(.22,1,.36,1)` | easeOutQuint | [sbs-storyline](../analisis/03-laboratorios-experiencias/sbs-storyline.md) (JS: etiqueta, barra, velo, tickers) |
| `cubic-bezier(.165,.84,.44,1)` | easeOutQuart | [taotajima](../analisis/04-portafolios-creativos/taotajima.md) (entradas del navi/texto .2–.4 s) |
| `cubic-bezier(.39,.575,.565,1)` | easeOutSine | [taotajima](../analisis/04-portafolios-creativos/taotajima.md) (opacity/color del UI .1–.2 s, la más frecuente: 165 usos) |
| `cubic-bezier(.3,.1,.2,1)` | UI general (propia) | [p5aholic-experiments](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) (cursor, hover de títulos, presets, `cover-in`) |
| `cubic-bezier(.6,.1,.1,1)` | Entrada de cortinillas | [p5aholic-experiments](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) (`cover-wrap-in`, `cover-out`) |
| `cubic-bezier(.4,.1,.2,1)` | Barra de loading | [p5aholic-experiments](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) |
| `cubic-bezier(.3,0,.3,1)` | Snap | [kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) (`--ease-snap`; slashshow 1.2/1.5 s; acordeón 200/300 ms) |
| `cubic-bezier(0,.5,0,1)` | Expo-out suave | [kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) (header .4 s) |
| `cubic-bezier(.2,0,.2,1)` / `(0,0,.5,1)` / `(0,0,.2,1)` | Ease-out suaves | [kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) (footer 2–3 s); [junni](../analisis/01-estudios-agencias/junni.md) (`(0,0,.2,1)`: `scaleY` de chars .5/.3 s) |
| `cubic-bezier(.87,0,.13,1)` | easeInOutExpo | [unseen](../analisis/01-estudios-agencias/unseen.md) (microinteracciones .4 s) |
| `cubic-bezier(.86,0,.07,1)` | easeInOutQuint | [junni](../analisis/01-estudios-agencias/junni.md) (subrayados SNS .4 s) |
| `cubic-bezier(.85,0,.15,1)` | In-out fuerte | [junni](../analisis/01-estudios-agencias/junni.md) (`theme-anime` 1 s) |
| `cubic-bezier(.65,.03,.49,.95)` | Máscara de detalle | [homunculus](../analisis/01-estudios-agencias/homunculus.md) (.55/.8 s) |
| `cubic-bezier(.645,.045,.175,1)` | InOutCubic de cola larga | [taotajima](../analisis/04-portafolios-creativos/taotajima.md) (subrayados .3 s, línea del loader 1 s) |
| `cubic-bezier(.5,0,.1,1)` (`inOut1`), `(.6,0,0,1)` (`inOut3`) | CustomEase | [summer-afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) (`inOut3` = ease firma: tarjetas 2 s y dolly 6 s) |
| `cubic-bezier(.7,0,.4,.8)` | In-out raro | [junni](../analisis/01-estudios-agencias/junni.md) (puntos del menú .38 s) |
| `cubic-bezier(.72,-.3,.38,1)` | Con anticipación | [junni](../analisis/01-estudios-agencias/junni.md) (título de página 1 s) |
| `cubic-bezier(.34,1.56,.64,1)` | Overshoot | [unseen](../analisis/01-estudios-agencias/unseen.md) (cubo del loader 4 s) |
| `cubic-bezier(.175,.885,.32,1.275)` | easeOutBack | [taotajima](../analisis/04-portafolios-creativos/taotajima.md) (PLAY/Share) |
| `cubic-bezier(.3,0,.66,-.3)` | Anticipación | [oryzo](../analisis/02-producto-marca-campana/oryzo.md) (única curva custom del CSS del sitio, .5 s) |
| `cubic-bezier(.24,1,.32,1)` | Drawer | [google-caps](../analisis/02-producto-marca-campana/google-caps.md) (Glue, 350/200 ms; presente pero no usado en esta página) |
| `ease`, `ease-in-out`, `ease-out`, `linear` | Keywords CSS | [google-caps](../analisis/02-producto-marca-campana/google-caps.md) (`ease` .2 s en todo); [homunculus](../analisis/01-estudios-agencias/homunculus.md) (`ease-out` ×18); [guillaumegouessan](../analisis/04-portafolios-creativos/guillaumegouessan.md) (`ease` .5 s) |

### 8.2 Eases de GSAP y equivalentes

| Ease | ≈ cubic-bezier | Sitios y uso |
|---|---|---|
| `power2.out` (= cubicOut) | `(.33,1,.68,1)` | [summer-afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) (×16: HUD 1.5 s, hover .15 s); [homunculus](../analisis/01-estudios-agencias/homunculus.md) (`Power2.easeOut` ×45); [oryzo](../analisis/02-producto-marca-campana/oryzo.md) (`cubicOut` ×51: default de chars/líneas); [unseen](../analisis/01-estudios-agencias/unseen.md); [junni](../analisis/01-estudios-agencias/junni.md) (hide de losetas, expansión al caso) |
| `power2.inOut` | `(.65,0,.35,1)` | [homunculus](../analisis/01-estudios-agencias/homunculus.md) (`Power2.easeInOut` ×58: transiciones de escena); [oryzo](../analisis/02-producto-marca-campana/oryzo.md) (`cubicInOut`); [summer-afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) (overlay 1 s) |
| `power3.out` | `(.215,.61,.355,1)` | [locomotive](../analisis/01-estudios-agencias/locomotive.md) (equivale a `--ease-out`) |
| `power3.inOut` | `(.65,0,.35,1)` más fuerte | [junni](../analisis/01-estudios-agencias/junni.md) (losetas show .4 s, gap KV .2 s) |
| `power4.out` / `power4.inOut` | `(.165,.84,.44,1)` / in-out agresivo | [unseen](../analisis/01-estudios-agencias/unseen.md) (dolly 2 s, reveal 4 s; página 1.5–3 s); [locomotive](../analisis/01-estudios-agencias/locomotive.md) (FLIP .5/.3 s) |
| `expo.out` | `(.16,1,.3,1)` | [guillaumegouessan](../analisis/04-portafolios-creativos/guillaumegouessan.md) (loader, barras, título: todo 1–1.8 s); [unseen](../analisis/01-estudios-agencias/unseen.md) (fade/fadeUp 1.5 s); [oryzo](../analisis/02-producto-marca-campana/oryzo.md) (`expoOut`: "Powered by AI") |
| `expo.inOut` | `(.87,0,.13,1)` | [unseen](../analisis/01-estudios-agencias/unseen.md) (loader 1 s, hover .5–.6 s, menú); [guillaumegouessan](../analisis/04-portafolios-creativos/guillaumegouessan.md) (ola radial 2 s) |
| `sine.inOut` / `sine.out` | `(.37,0,.63,1)` / `(.61,1,.88,1)` | [utsubo](../analisis/01-estudios-agencias/utsubo.md) (magnet 7 s); [p5aholic-experiments](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) (cambio de tema 1.2 s); [junni](../analisis/01-estudios-agencias/junni.md) (caso→lista 1.1 s); [taotajima](../analisis/04-portafolios-creativos/taotajima.md) (`Sine.easeOut` ×13) |
| `back.out(1.7)` | `(.34,1.56,.64,1)` | [oryzo](../analisis/02-producto-marca-campana/oryzo.md) (`backOut` ×13: letter flip, asterisco, círculo del preloader); [taotajima](../analisis/04-portafolios-creativos/taotajima.md) (hover de lista .6 s) |
| `elastic.out(.8,.4)` | — | [junni](../analisis/01-estudios-agencias/junni.md) (flip KV 1.3 s); [unseen](../analisis/01-estudios-agencias/unseen.md) (`elastic.out(1,.3)`, ojos) |
| `circ.inOut` | — | [unseen](../analisis/01-estudios-agencias/unseen.md) (hover de nav, stagger .014 s) |
| `none` | `linear` | Scrubs: [guillaumegouessan](../analisis/04-portafolios-creativos/guillaumegouessan.md), [summer-afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) (máscara de intro 4 s), [locomotive](../analisis/01-estudios-agencias/locomotive.md) (caminantes del 404) |
| CustomEase propios | — | [p5aholic-experiments](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) (`easeOut = M0,0 C0.2,0.1 0.282,0.674 0.44,0.822 0.632,1.002 0.818,1.001 1,1`); [summer-afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) (`inOut1..4`) |
| Funciones de Penner | — | [sbs-storyline](../analisis/03-laboratorios-experiencias/sbs-storyline.md) (easeOutQuint/InQuint/OutCubic en react-spring) |

### 8.3 Resortes y amortiguadores

| Sitio | Parámetros | Uso |
|---|---|---|
| [oryzo](../analisis/02-producto-marca-campana/oryzo.md) | `1−e^(−k·dt)`: k=12 (scroll), 10 (subrayado/resorte), 5 (mirada de cámara), 40 (lag de micro-vista). SecondOrderDynamics `f 1.35, ζ .5, r 1.25` (≈16 % overshoot); `dragScroll 2/1/1`; `gobo 1/.3/2` | Scroll, props 2D, cámara |
| [shader](../analisis/01-estudios-agencias/shader.md) | Motion springs: `damping 8, stiffness 30` (intro); `20/85` (proyecto); `60/30` (mouse); `100/20` (store) | Intro, transición a subpágina, parallax |
| [sbs-storyline](../analisis/03-laboratorios-experiencias/sbs-storyline.md) | react-spring: `200/40`, `100/40`, `400/50`, `300/120`, `40/30`, `20/20`, `500/50` | Cámara, parallax, cursor |
| [p5aholic-experiments](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) | `exp(−alpha/60)`: scroll 10, cursor 40 | Scroll, cursor |
| [homunculus](../analisis/01-estudios-agencias/homunculus.md) | `s090a=1−0.01·_d` etc.: parallax .01, cuello .04, scroll 3D .08, cursor .10, boca .13, iris .20 | Compensación de frame propia (`_d = 0.95·_d + 0.05·dt/0.016`) |
| [summer-afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) | Lerps por frame a 60 fps: parallax .035, rotación .075, zoom .05, pan .15, look-at .0125 | Cámara |

### 8.4 Duraciones por categoría (síntesis)

| Categoría | Rango observado | Ejemplos |
|---|---|---|
| **Micro (hover, color, opacidad)** | 0–300 ms; el valor más frecuente 150–200 ms | Locomotive 0/150/300 ms; Google Caps 200 ms; Summer Afternoon 150 ms; Oryzo .18 s; Kokuyo 0–225 ms |
| **Hover con movimiento** | 300–600 ms | Taotajima .3–.6 s; Unseen .4–.8 s; Junni .2–.4 s; Guillaume .6 s |
| **Reveal de texto/UI** | 0.8–1.5 s | Unseen 1.5 s; Guillaume 1 s; p5aholic 0.9 s; Utsubo 1.2–1.5 s |
| **Reveal "grande" (3D/shader)** | 2–4 s | Summer Afternoon 4 s; Unseen texto GL 3.5 s; Homunculus 3–4.5 s |
| **Transición de página** | 0.5–3 s | Locomotive 250+250 ms; Junni .4 s por loseta; Utsubo 0.6–1 s; Unseen 3 s; p5aholic 1.2–1.6 s |
| **Preloader** | 1–4 s nominales | Locomotive 2.9 s; Oryzo 3–4 s; Guillaume ≈1.5 s tras carga |
| **Loops** | 1–15 s | Locomotive 1–2 s; Junni anillo 15 s; Utsubo anillo 12 s; Homunculus onda 2 s |

### 8.5 Staggers

| Contexto | Valor | Sitio |
|---|---|---|
| Caracteres, preloader | 10 ms | [locomotive](../analisis/01-estudios-agencias/locomotive.md) |
| Nombres de servicios | 10 ms/char | [junni](../analisis/01-estudios-agencias/junni.md) |
| Letter roll | 15 ms/letra; 14 ms (nav) / 30 ms (menú) | [utsubo](../analisis/01-estudios-agencias/utsubo.md), [unseen](../analisis/01-estudios-agencias/unseen.md) |
| Filtros | 20 ms (CSS) | [locomotive](../analisis/01-estudios-agencias/locomotive.md) |
| Líneas de texto | 45 ms (in) / 25 ms (out) | [p5aholic-experiments](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) |
| Barras | 100 ms (+20 ms por fila) | [guillaumegouessan](../analisis/04-portafolios-creativos/guillaumegouessan.md) |
| Persianas de sección | 20 ms `from:"end"` | [junni](../analisis/01-estudios-agencias/junni.md) |
| Chars en scrub | 80 ms (Junni), 30 ms (Oryzo, por char `.3k`) | [junni](../analisis/01-estudios-agencias/junni.md), [oryzo](../analisis/02-producto-marca-campana/oryzo.md) |
| Items del menú | 150 ms por ítem | [utsubo](../analisis/01-estudios-agencias/utsubo.md) |

### 8.6 Set de tokens recomendado (derivado de lo medido)

```css
:root {
  /* Curvas (las 4 que cubren ≥90 % de los usos observados) */
  --ease-out:        cubic-bezier(.215, .61, .355, 1);   /* Locomotive: default UI */
  --ease-out-strong: cubic-bezier(.16, 1, .3, 1);        /* Unseen/Guillaume: reveals y rodillos */
  --ease-in-out:     cubic-bezier(.87, 0, .13, 1);       /* Unseen: microinteracciones y transiciones */
  --ease-overshoot:  cubic-bezier(.34, 1.56, .64, 1);    /* Oryzo/Unseen: pops */

  /* Duraciones */
  --dur-micro:   .18s;   /* 150–200 ms */
  --dur-hover:   .4s;    /* 300–600 ms */
  --dur-reveal:  1s;     /* 0.8–1.5 s */
  --dur-page:    .5s;    /* transición de página ligera */
  --dur-scene:   2s;     /* escenas/3D: 2–4 s */
}
@media (prefers-reduced-motion: reduce) {
  :root { --dur-micro: .01s; --dur-hover: .01s; --dur-reveal: .01s; --dur-page: .01s; --dur-scene: .01s; }
}
```

---

## 9. Responsive del movimiento: qué se degrada en móvil

| Efecto | Sitios que lo degradan | Cómo |
|---|---|---|
| Hover | locomotive, kokuyo, summer-afternoon, junni, taotajima, utsubo | `(hover:hover)`, filtro `pointerType`, o clase `_hover` por JS (Kokuyo) en lugar de `:hover` |
| Cursor custom | unseen, junni, p5aholic, utsubo | Se elimina; Junni lo reemplaza por un sello fijo al 78.5 % de altura |
| Blur / bloom / grano | oryzo (`filter:none`), shader (bloom off, grano ×0.65), junni (grano oculto) | Quitar efectos costosos |
| Video / canvas de texto | taotajima (stills y texto DOM) | `videoUsing = pc && !safari` |
| Scroll suave | guillaumegouessan (nativo <768), taotajima (`pc && !mac`), locomotive (touch nativo) | Dejar el scroll táctil nativo cuando se pueda |
| Intro/gate | utsubo (omite el gate <767 px), junni (swipe en vez de wheel) | Gesto equivalente |
| DPR/MSAA | summer-afternoon (DPR ≤1.5 adaptativo, CSM 4096²), unseen (MSAA 0, fluido off) | Calidad adaptativa |
| Bloqueo total | p5aholic (aviso, sin versión móvil) | **Evitar** |

Anti-patrones documentados: scroll solo con `wheel` sin teclado ni touch (p5aholic), recarga de la página al cambiar de breakpoint (Junni, Homunculus), zoom bloqueado (Oryzo, Shader, Junni, Taotajima), descripción de 7.27 px "decorativa" (Junni móvil), CTA de gate sin teclado (Junni).

---

## 10. Plantilla de decisión (qué motor de movimiento elegir)

| Si tu sitio es... | Preloader | Scroll | Reveals | Hover | Transición |
|---|---|---|---|---|---|
| Estudio/agencia de marca tipográfica | Texto que se escribe (Locomotive) con modo rápido | Lenis `lerp .1` + `--progress` | Shuffle/depixelado o chars por scroll | Shuffle / letter roll | Glitch 250+250 ms (Barba) |
| Landing de producto con 3D | Vectorial + match-cut (Oryzo) o barra de progreso real | Lenis `lerp ≈.18` + scrub en viewports | Chars con blur scrubbeados | Flip de letras + botones con glow | Interna (cambio de escena) |
| Experiencia inmersiva / juego | Reveal de escena + gate de audio | Sin scroll (cámara/drag) o virtual por store | Cambios de estado | Uniform `uHover` | Cámara/lente |
| Portafolio creativo | Barra mínima + banda de apertura | Slider con imán (Taotajima) o scroll+scrub (Guillaume) | Cascada en carga | Subrayado que crece, push+roll | Shader entre slides |
| Producto/corporativo | Ninguno | Nativo (+ sticky/snap solo si hace falta) | Casi ninguno; stop-motion como firma | Opacidad .5 en corte, 150–200 ms | MPA sin transición |

---

## 11. Checklist de implementación

1. Un único ticker (`gsap.ticker`) para Lenis, ScrollTrigger, cursor y WebGL.
2. Suavizados con `1 − e^(−k·dt)`, no `lerp` fijo por frame.
3. `prefers-reduced-motion`: saltar intro, `lerp:1`, reveals a opacidad, sin parallax/shake.
4. Estados iniciales en CSS para evitar parpadeos; `will-change` solo donde haga falta.
5. Hover solo bajo `(hover:hover) and (pointer:fine)`; mantener `:focus-visible` (Guillaume y SBS no lo traen; Google Caps sí).
6. Overlays: `lenis.stop()`/`start()` y `data-lenis-prevent` en listas con scroll propio.
7. Preloader con progreso real, duración mínima y modo rápido; precompilar shaders dentro de él.
8. Audio: muteado por defecto, gate o toggle, `aria-label`, `visibilitychange`.
9. Tabla de tokens propia (curvas + duraciones) y no más de 4 curvas.
10. Móvil: definir qué se degrada (blur, bloom, cursor, hover) y probar con touch real (varios análisis no pudieron verificar gestos táctiles: Shader, Homunculus, Oryzo, Junni).
