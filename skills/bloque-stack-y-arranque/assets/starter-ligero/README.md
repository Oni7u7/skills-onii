# Starter ligero

HTML semantico + `css/tokens.css` (formato de `bloque-tokens-diseno`) + GSAP 3.15.1 + Lenis 1.3.30.
Sin build: las librerias se resuelven con un import map a jsDelivr con version fija.

## Correrlo

```bash
cd starter-ligero
python3 -m http.server 8080      # cualquier servidor estatico sirve
# abrir http://localhost:8080
```

Los modulos ES no funcionan con `file://`; hace falta un servidor.

## Que trae

| Archivo | Funcion |
|---|---|
| `index.html` | skip-link, landmarks, `h1`, toggle de movimiento, import map con versiones fijas |
| `css/tokens.css` | copia de `bloque-tokens-diseno/assets/tokens.css`: reemplazala por la generada para tu brief |
| `css/base.css` | reset, grid, hooks de Lenis, estado inicial de `[data-reveal]` (visible si no hay JS, si hay movimiento reducido o si el script no arranca en 4 s: clase `.js-failed`), regla de movimiento reducido |
| `js/motion-pref.js` | clase `reduced-motion` en `<html>`, evento `motionchange`, toggle persistente |
| `js/scroll.js` | Lenis colgado del ticker de GSAP (un solo reloj); no se crea si el movimiento esta reducido |
| `js/reveal.js` | reveals con IntersectionObserver + `gsap.to` |
| `js/main.js` | orden de arranque y `window.__starter` (hook de depuracion) |

## Pasar a npm + Vite

```bash
npm init -y && npm i gsap@3.15.1 lenis@1.3.30 && npm i -D vite@8.4.2
```
Quita el `<script type="importmap">`; los `import 'gsap'` / `'lenis'` los resuelve Vite.

## Presupuesto [S]

JS propio <= 60 KB gzip, CSS <= 35 KB, fuentes <= 120 KB, home <= 1.5 MB sin video. No validado en proyectos reales:
mide la linea base (Lighthouse/WebPageTest) y ajusta.
