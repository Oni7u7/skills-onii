# `prefers-reduced-motion`: guía y patrón `motion-pref`

Fuente: `/home/onii-diego/skills-onii/sintesis/stack-tecnico.md` §7. Patrón original de la síntesis (no copiado de ningún sitio).

## Estado de los 14 referentes
- Ejemplar: Kokuyo (`MotionManager` + toggle visible + 21 reglas CSS; pausa videos, Lottie salta al final).
- Parcial / no aplica: Google Caps (movimiento pequeño).
- Solo DOM: Shader (`motion-reduce:transition-none`; WebGL, springs y Lenis no lo leen).
- No lo respetan (0 coincidencias en CSS/JS): los otros 11.

## Modo reducido sugerido por tipo
| Elemento | Modo reducido | Origen |
|---|---|---|
| Scroll con lerp | `lerp:1` o scroll nativo; órbita desactivada | Guillaume Gouessan |
| Scrub y blur por letra | Estados finales en vez de scrub; scroll nativo | Oryzo |
| Dolly/glitch | Cross-fade | Homunculus |
| Autoscroll, letter roll, escena | Sin autoscroll, escena estática | Utsubo |
| Preloader, shuffle, depixelado, marquees | Apagados | Locomotive |
| Video | `pause()` + poster | Kokuyo |
| Lottie | Saltar al último frame | Kokuyo |

Regla [S]: reducir no es quitar el contenido; es quitar el desplazamiento, el parpadeo y el movimiento continuo. Fades cortos de opacidad suelen ser aceptables.

## Patrón `motion-pref.js` (una sola fuente de verdad)
El archivo canónico es `/home/onii-diego/skills-onii/skills/bloque-stack-y-arranque/assets/motion-pref.js` (copiado igual en `assets/starter-ligero/js/`). Este es su resumen; si difieren, manda el archivo. Contrato que el resto del proyecto y los scripts de esta skill asumen:
- Estado: `export const state = { reduced }`; `onMotionChange(fn)`; `setReduced(bool)` (persiste en `localStorage['motion-reduced']`: `'1'` reducido, `'0'` movimiento completo, ausente = seguir al SO; la elección del usuario gana al SO).
- Espejo en `<html>`: clase `reduced-motion` **y** `data-reduced-motion="true|false"` (siempre presente; leer el valor, nunca la sola presencia del atributo). Evento `motionchange` en `window` (`detail.reduced`). Todo `<button data-motion-toggle>` lleva `aria-pressed`.
```js
// motion-pref.js (summary of the canonical file)
const mq = matchMedia('(prefers-reduced-motion: reduce)');
const KEY = 'motion-reduced';
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
export const state = { reduced: read() === null ? mq.matches : read() === '1' };
function apply(v) {
  state.reduced = v;
  const root = document.documentElement;
  root.classList.toggle('reduced-motion', v);
  root.dataset.reducedMotion = String(v);               // "true" | "false"
  document.querySelectorAll('[data-motion-toggle]').forEach(b => b.setAttribute('aria-pressed', String(v)));
  window.dispatchEvent(new CustomEvent('motionchange', { detail: { reduced: v } }));
}
export function setReduced(v) { try { localStorage.setItem(KEY, v ? '1' : '0'); } catch {} apply(v); }
mq.addEventListener('change', e => { if (read() === null) apply(e.matches); });
apply(state.reduced);
```
```css
/* All motion CSS hangs from the html class, not only from the media query */
.reduced-motion *, .reduced-motion *::before, .reduced-motion *::after {
  animation-duration: .01ms !important; animation-iteration-count: 1 !important;
  transition-duration: .01ms !important; scroll-behavior: auto !important;
}
/* Safety net if JS fails to load */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; scroll-behavior: auto !important; }
}
```
Trampa evitada: no usar `[data-reduced-motion] *` como selector (ni `toggleAttribute`): con el valor `"false"` el atributo existe y el CSS apagaría el movimiento siempre. Si se prefiere el atributo, el selector es `[data-reduced-motion="true"]`.
Cada librería consulta `state.reduced`:
- Lenis: no se instancia (o `lerp:1`).
- GSAP: `duration:0` o `gsap.globalTimeline.timeScale(100)`.
- Canvas: imagen estática (parar el loop y dibujar un frame).
- Video: `pause()`.
- Toggle visible "Animaciones: sí/no" que llame a `setReduced(!state.reduced)` (con `aria-pressed` o `role="switch"`).

## Cómo comprobarlo
1. Estático: `node scripts/revisar-estatico.mjs <carpeta>` avisa si no hay ninguna mención de `prefers-reduced-motion` ni `data-reduced-motion`.
2. Navegador: `node scripts/auditar-navegador.mjs <url>` hace una segunda pasada con `reducedMotion:'reduce'` y cuenta `document.getAnimations()` en estado `running`. Interpretación [S]: si en reducido quedan animaciones infinitas corriendo, no se respeta. Límite: no ve animaciones de canvas/WebGL ni rAF; esas se revisan en el código y con la captura.
3. Manual: activar la preferencia del sistema operativo y recorrer la página entera.

Profundizar: `/home/onii-diego/skills-onii/sintesis/stack-tecnico.md` §7; `/home/onii-diego/skills-onii/sintesis/movimiento-y-scroll.md` §9 (qué se degrada).
