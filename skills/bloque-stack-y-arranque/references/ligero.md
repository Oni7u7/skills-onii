# ligero.md - stack LIGERO: HTML + CSS + GSAP + Lenis

Fuente: `/home/onii-diego/skills-onii/sintesis/stack-tecnico.md` §8.1 (nace de Google Caps: 10.5 KB de JS propio; Kokuyo: <60 KB con modulos por `data-action`; mas GSAP y Lenis como Junni y Locomotive). Presupuestos **[S]**, sin validar en proyectos reales.

**Cuando:** landing de producto o marca, portafolio sencillo, campana centrada en tipografia, layout y microinteracciones.

## 1. Starter ejecutable

`/home/onii-diego/skills-onii/skills/bloque-stack-y-arranque/assets/starter-ligero/` (copiar a la carpeta del proyecto). Sin build: import map con `gsap@3.15.1` y `lenis@1.3.30` desde jsDelivr. Probado con Playwright (ver SKILL.md, Riesgos). Para build: `npm i gsap@3.15.1 lenis@1.3.30 && npm i -D vite@8.4.2` y quitar el import map.

## 2. Estructura (§8.1)

```
/
  index.html  about.html  work/...
  css/ tokens.css  base.css  components.css  motion.css
  js/
    main.js                # arranque; carga modulos por [data-module] (patron Kokuyo/Locomotive)
    motion-pref.js         # ver assets/motion-pref.js
    scroll.js              # Lenis + ticker de GSAP
    reveal.js              # y mas modulos: split-text.js, hover-shuffle.js, header.js
  assets/ fonts/ (woff2 subset)  img/ (webp/avif)  video/ (mp4 + poster)
```
El starter usa `js/` plano (sin `lib/` ni `modules/`); mover cuando crezca. `tokens.css` es el de `bloque-tokens-diseno` (reemplazar por el generado para el brief).

## 3. Versiones (npm view, 2026-12)

| Paquete | Version | Nota |
|---|---|---|
| gsap | 3.15.1 | SplitText ya incluido y gratuito desde 3.13 (segun Oryzo y Unseen) |
| lenis | 1.3.30 | fijar exacta, sin `^` |
| vite (opcional) | 8.4.2 | solo si hay build |

## 4. Presupuesto [S]

| Concepto | Presupuesto | Ancla |
|---|---|---|
| JS propio | <= 60 KB gzip | Kokuyo <60 KB; Google Caps 10.5 KB |
| GSAP + Lenis | ~ 30 KB gzip (core 21 KB) | Guillaume Gouessan |
| CSS | <= 35 KB | Locomotive `main.css` 32.6 KB transferidos |
| Fuentes | <= 2 familias, <= 120 KB, `font-display: swap` | Locomotive 2 woff2 (41.6 + 67.3 KB) |
| Peso total de la home | <= 1.5 MB sin video; <= 4 MB con un video hero | Guillaume Gouessan ~1.8 MB con 3D; Google Caps |
| Requests | <= 40 | [S] |
| Video | <= 8 MB por variante (<= 2.5 MB si es el hero de un home <= 4 MB, para que la suma cuadre), variante movil, `preload="none"` + `poster` | Kokuyo recomienda <= 8 MB; Locomotive falla (15 MB) |
| LCP | <= 2.5 s en 4G simulado | [S] recomendacion |

## 5. Snippet: Lenis en el ticker de GSAP, con modo reducido (original)

```js
import Lenis from 'lenis';
import gsap from 'gsap';
import { state, onMotionChange } from './motion-pref.js';

let lenis = null, tick = null;

function start() {
  if (state.reduced || lenis) return;               // native scroll when reduced
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true, syncTouch: false });
  tick = (t) => lenis.raf(t * 1000);                // one clock: gsap.ticker
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
}
function stop() {
  if (!lenis) return;
  gsap.ticker.remove(tick); lenis.destroy(); lenis = null; tick = null;
}
start();
onMotionChange((reduced) => (reduced ? stop() : start()));
```
(`lerp: .1`, ticker GSAP y `syncTouch: false` salen de la configuracion medida en Locomotive; el resto es original.) Opciones medidas en otros sitios: `wheelMultiplier: .5` y `syncTouchLerp: .02` (Utsubo); `duration: 7` con curva exponencial (Junni, es un caso extremo).

CSS necesario para Lenis (ya en el starter, `css/base.css`): `html.lenis, html.lenis body { height: auto }` y `.lenis.lenis-stopped { overflow: clip }`.

## 6. Reglas del stack

- Un solo reloj (`gsap.ticker`); nunca un rAF propio paralelo para scroll.
- Estado inicial oculto solo con `html.js:not(.reduced-motion) [data-reveal]`: sin JS o con movimiento reducido el contenido se ve.
- HTML semantico con el copy real, skip-link, landmarks, un `h1`.
- ScrollTrigger solo si hay pin o scrub; un reveal puntual se resuelve con IntersectionObserver (como en el starter).
- Si hace falta navegar entre paginas con transicion, pasar a `medio.md`.

## 7. Medir la linea base

Servir estatico y medir con Lighthouse en movil simulado; anotar JS/CSS/fuentes/requests contra la tabla de §4. Si algo la rebasa sin justificacion de concepto, recortar antes de seguir.
