# pesado.md - stack PESADO: medio + three.js / R3F + canvas persistente

Fuente: `/home/onii-diego/skills-onii/sintesis/stack-tecnico.md` §8.3. Referentes: Utsubo, Shader, Unseen, Oryzo, Homunculus, Summer Afternoon. Presupuestos **[S]**: no validados en un proyecto real; el loop de §5 se probo solo con renderer/rAF simulados (Node); el resto de snippets no se ejecuto en navegador.

**Cuando:** el 3D o los shaders son el concepto. Para el detalle de escena (renderer, post, shaders) leer despues `bloque-webgl-base` (fase 1+; si aun no existe: `/home/onii-diego/skills-onii/sintesis/webgl-3d-y-shaders.md`).

## 1. Dos variantes

- **A. three plano + Astro/Vite + router** (el 70 % de los sitios 3D: Utsubo, Unseen, Junni, Locomotive). Mas control y menos bundle. **Por defecto.**
- **B. Next + R3F + drei + Zustand** (Shader). Si ya hay React y escenas con mucho estado. SBS muestra el costo de un stack envejecido (CRA, r3f 4.x, three r116).

## 2. Scaffold (comandos exactos)

Variante A (sobre el stack medio de `medio.md`):
```bash
npm create astro@latest -- mi-sitio-3d --template minimal --install --no-git --no-ai --yes --skip-houston
cd mi-sitio-3d
npm i gsap@3.15.1 lenis@1.3.30 swup@4.10.0 @swup/head-plugin@2.3.1 @swup/scripts-plugin@2.1.0 three@0.187.0 detect-gpu@5.0.70
npm i -D @types/three@0.187.0 @gltf-transform/cli@4.5.1
# audio (solo si hay): npm i howler@2.2.4
```
Variante B (comando verificado hasta el scaffold con `--skip-install`; el resto no se corrio):
```bash
npx create-next-app@latest mi-sitio-3d --ts --app --src-dir --eslint --no-tailwind --import-alias "@/*" --use-npm --disable-git --yes
cd mi-sitio-3d
npm i gsap@3.15.1 lenis@1.3.30 three@0.187.0 @react-three/fiber@9.8.2 @react-three/drei@10.7.9 zustand@5.1.0
npm i -D @types/three@0.187.0
```
`@react-three/fiber@9.8.2` pide `react >=19 <19.4` y `three >=0.156`: comprobar que el `react` que instala `create-next-app` encaja (`npm ls react`). Next 16.5.1, three 0.187.0 (r187) y las demas versiones salen de `npm view` (2026-12). Fijar versiones exactas y comprimir assets con `gltf-transform` (Draco + KTX2).

## 3. Estructura (§8.3, variante A)

```
src/
  pages/  layouts/Base.astro         # canvas#gl FUERA del contenedor del router
  scripts/
    boot.ts            # motion-pref -> gpu tier -> loader -> gl -> router
    scroll.ts          # Lenis + tabla de secciones -> uniforms (patron Utsubo)
    router.ts          # Swup/Taxi/Highway/Barba con transicion compartida con el canvas
    audio.ts
    gl/
      renderer.ts      # DPR por tier, pausa por visibilidad (ver §5)
      scenes/ home.ts  work.ts  about.ts
      post.ts  materials/*.glsl  loaders.ts (Draco + KTX2, pool de workers)
  styles/
public/ glb/ ktx2/ draco/ basis/ audio/ fonts/ (woff2 y, si hay texto en 3D, MSDF)
a11y/ overlay.html     # copia DOM del contenido del canvas (patron Shader)
```
Variante B: `src/app/` con `layout.tsx` que contiene `<Canvas>` persistente y `children` en un contenedor aparte; estado compartido en Zustand.

## 4. Canvas persistente fuera del contenedor del router (original)

```astro
<body>
  <!-- Persistent layer: created once, never replaced by the router -->
  <canvas id="gl" aria-hidden="true"></canvas>
  <div class="grain" aria-hidden="true"></div>
  <header><!-- nav + [data-motion-toggle] --></header>

  <!-- Only this node is swapped on navigation -->
  <main id="swup"><slot /></main>

  <!-- DOM mirror of whatever the canvas shows (SEO + screen readers) -->
  <div class="gl-mirror"><!-- real h1, landmarks, links --></div>
</body>
```
```css
#gl { position: fixed; inset: 0; width: 100%; height: 100%; z-index: 0; }
main, header { position: relative; z-index: 1; }   /* DOM above the canvas */
```
Patron repetido en Utsubo (Taxi), Junni (Swup) y Unseen (Highway): el canvas y los overlays viven fuera del contenedor que el router reemplaza. Locomotive hace lo contrario (destruye el WebGL en cada salida para ahorrar memoria): valido si el 3D no persiste entre rutas.

## 5. Loop rAF con pausa por visibilidad y tope de DPR (original)

```js
import { state } from './motion-pref.js';

export function createLoop(renderer, tick, { dprCap = 2 } = {}) {
  let raf = 0, last = performance.now(), slow = 0;
  const frame = (now) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.05); last = now;
    slow = dt > 1 / 45 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 90 && renderer.getPixelRatio() > 1) {          // degrade quality
      renderer.setPixelRatio(Math.max(1, renderer.getPixelRatio() - 0.25)); slow = 0;
    }
    tick(dt, state.reduced);                                   // scene decides what to freeze
  };
  const run = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const halt = () => { cancelAnimationFrame(raf); raf = 0; };
  renderer.setPixelRatio(Math.min(devicePixelRatio, dprCap));
  document.addEventListener('visibilitychange', () => (document.hidden ? halt() : run()));
  run();
  return { run, halt };
}
```
Si Lenis y GSAP conviven con este loop: **un solo reloj**. Opcion: dejar que `gsap.ticker` llame a `renderer.render` y a `lenis.raf` (patron del `scroll.js` del starter) y usar este loop solo cuando no se use GSAP. Nunca dos rAF de render. Falta: pausar tambien cuando el canvas sale de vista (IntersectionObserver) y respetar `state.reduced` dibujando un solo frame estatico [S].

## 6. Presupuesto [S]

| Concepto | Presupuesto | Ancla |
|---|---|---|
| Shell inicial (antes del preloader) | <= 1.2 MB, <= 60 requests | Utsubo: 1 029 KB, 53 recursos |
| JS total sin comprimir | <= 2.5 MB; three con tree-shaking, GSAP solo lo usado | Utsubo ~2.3 MB; Shader ~3 MB; Homunculus 784 KB **sin tree-shaking** |
| Carga diferida tras el preloader | <= 30 MB con progreso real y estados honestos | Utsubo 54 MB (limite superior; bajar en movil) |
| Texturas | KTX2/Basis; GLB con Draco; lightmaps horneados | Unseen, Summer Afternoon, Guillaume Gouessan (66 % del peso en lightmaps HDR sin comprimir: comprimir) |
| DPR | tope 1.5 en movil, 2 en desktop; adaptativo por tier | Utsubo (1.4/1.2/1.1/1), Shader `dpr:[1,1.5]`, Homunculus <= 1.75 |
| Frame budget | 16.6 ms en GPU de gama media; degradar (apagar fluido, post, DPR) si la media baja de 50 fps | Utsubo: fluido desactivado en GPU lenta/movil |
| Arranque hasta interactivo | <= 5 s en gama media; <= 12 s en iGPU, con indicador honesto | Shader ~8 s, Utsubo ~11 s en iGPU (limite a mejorar) |
| Compilacion de shaders | `compileAsync` / `compileObjectsAsync` **antes** del boton de entrada | Oryzo, Utsubo |
| Pausa | `visibilitychange` + canvas fuera de vista | Ausente en Guillaume Gouessan y Homunculus |
| Fallback | Si falla WebGL: version DOM estatica con el mismo copy | Solo Shader (DOM espejo); Summer Afternoon muestra un componente `Unsupported` |

Opcionales (con fallback WebGL): WebGPU/TSL (Utsubo, Shader); Web Worker + OffscreenCanvas + Comlink (solo Utsubo); `three-mesh-bvh` (Summer Afternoon).

## 7. Obligatorio en este stack (por los errores de §5 de la sintesis)

Capa DOM espejo con landmarks y `h1` (Shader); `prefers-reduced-motion` con escena estatica (propuesta de Utsubo §14); puerta explicita (click) antes del audio (Utsubo, Homunculus); zoom permitido; JSON-LD y canonical; `detect-gpu` para elegir calidad (Utsubo).

Profundizar: `/home/onii-diego/skills-onii/sintesis/stack-tecnico.md` §8.3, §5; `/home/onii-diego/skills-onii/sintesis/webgl-3d-y-shaders.md`.
