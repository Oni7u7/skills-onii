# Errores comunes en sitios de escaparate (17 filas)

Fuente: `/home/onii-diego/skills-onii/sintesis/stack-tecnico.md` §5 (ordenados por frecuencia entre los 14 análisis). Los nombres entre paréntesis son los sitios donde se observó; son datos, no recomendaciones de copiar.
Columna "Script": qué detecta `scripts/revisar-estatico.mjs` (E) o `scripts/auditar-navegador.mjs` (N). "Manual" = requiere ojo o lector de pantalla.

| # | Error | Dónde se observó | Corrección | Script |
|---|---|---|---|---|
| 1 | No respetar `prefers-reduced-motion` | 11 de 14 sin ninguna coincidencia (Locomotive, Utsubo, Homunculus, Unseen, Junni, Oryzo, Summer Afternoon, p5aholic, SBS, Guillaume Gouessan, Tao Tajima); Shader solo en componentes DOM | `reduced-motion.md` | E (presencia), N (animaciones activas) |
| 2 | Contenido clave solo en canvas o imagen, sin DOM alterno | Unseen (solo `<h1>Home</h1>`), SBS (0 headings), Junni (mensaje en `kv_front.jpg`), Tao Tajima | Capa DOM espejo (`a11y-seo.md` §1) | E (h1/landmarks), manual |
| 3 | Zoom bloqueado (`user-scalable=no`) | Junni, Unseen, Shader, Oryzo, Tao Tajima (5 de 14) | Quitar `maximum-scale` y `user-scalable` | E |
| 4 | Texto partido por letra sin `aria-label` en el contenedor | Unseen, Junni, Utsubo (lo mitiga con copias CSS) | `aria-label` en el padre + `aria-hidden` en las letras (bien: Oryzo, Locomotive) | Manual |
| 5 | Foco invisible (`outline:0`) o sin `:focus-visible` | Junni, Guillaume Gouessan, Tao Tajima, Oryzo, Homunculus, p5aholic | `:focus-visible` explícito | E, N (capturas de foco) |
| 6 | Controles que no son `<button>` (div con onClick) | SBS (no operable con teclado), Summer Afternoon, Oryzo (menú móvil) | `<button>` real | E |
| 7 | Video pesado sin variante móvil / sin lazy | Locomotive, Junni (5 `VideoTexture`), Homunculus (`preload="auto"`, ≈290 MB), Kokuyo, Tao Tajima | `preload="none"` + `poster`, variante móvil, pausar fuera de vista | E (atributos), N (peso) |
| 8 | Caché anulada con query aleatoria | Homunculus (`?v=Math.random…`), Junni (`?t=Date.now()`) | Hash de contenido en el nombre del archivo | E |
| 9 | Bundle monolítico sin tree-shaking | Homunculus, Tao Tajima, Locomotive, p5aholic, Junni (GSAP duplicado) | Code-splitting | N (peso JS) |
| 10 | Pixel ratio sin tope y render continuo | Guillaume Gouessan, Homunculus (sin `visibilitychange`) | Tope de DPR 1.5-2 y pausa (bien: Utsubo con `detect-gpu`) | Manual (revisar código del loop) |
| 11 | Sin `<h1>`, sin landmarks o headings rotos | Homunculus, Junni, SBS, Oryzo, Guillaume Gouessan, Summer Afternoon, p5aholic | `<header>`, `<main>`, `<nav>`, `<footer>` y un `<h1>` | E |
| 12 | Metadatos SEO incompletos | Sin canonical/JSON-LD: Junni, Summer Afternoon, Guillaume Gouessan, Homunculus | `a11y-seo.md` §3 | E |
| 13 | Bloquear dispositivos | p5aholic (bloquea móvil y Safari) | Degradación, no bloqueo | Manual |
| 14 | Contraste insuficiente | Junni (`#9AC000` sobre `#F7F7F7` = 1.98:1; sobre blanco puro `contraste.mjs` da 2.11:1), Kokuyo (blanco sobre hero 1.4-1.7:1), Summer Afternoon (2.7-3.1:1), Unseen (ítem activo 1.25:1) | Scrim o fondo bajo texto sobre video | `contraste.mjs` |
| 15 | Debug/dev residual en producción | `faflse` en Homunculus; CSS de Tweakpane en Summer Afternoon; avisos de consola en Utsubo | Limpiar antes de publicar | N (consola), E (busca `tweakpane`, `debugger`) |
| 16 | Scroll bloqueado durante el preloader o gate sin teclado | Junni (`pointer-events:none` ≈2.5 s por navegación), Locomotive (`overflow:hidden` en preloader) | Gate accesible por teclado y modo rápido | Manual |
| 17 | Falsos positivos al diagnosticar el stack | Casi todos los análisis descartan ScrollTrigger, Contentful, jQuery, Barba, WebAudio (restos de terceros) | Verificar con `ScrollTrigger.create`/`registerPlugin`, no con regex | Aviso: los scripts de esta skill son heurísticos |

## Prioridad de corrección [S]
Graves (bloquean la entrega): 1, 2, 3, 5, 6, 11, 14. Importantes: 4, 7, 8, 10, 12, 16. Higiene: 9, 13, 15, 17.

Profundizar: `/home/onii-diego/skills-onii/sintesis/stack-tecnico.md` §5.
