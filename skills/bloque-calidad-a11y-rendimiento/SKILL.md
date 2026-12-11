---
name: bloque-calidad-a11y-rendimiento
description: Puerta de salida de cualquier sitio de escaparate. Revisa accesibilidad, prefers-reduced-motion, foco, zoom, contraste, pesos y requests, caché, SEO, responsive y capturas en 360/768/1024/1440/1920 px, con scripts ejecutables. Úsala cuando el usuario diga "revisa el sitio antes de entregar", "auditoría de accesibilidad y rendimiento", "por qué va lento", "checklist de calidad", "prueba en móvil", "¿respeta reduced motion?", o como último paso de cualquier skill sitio-* o bloque-*. No la uses para diseñar ni construir, no sustituye una auditoría legal (WCAG/ADA) ni pruebas con lector de pantalla y dispositivos reales, y no mide Core Web Vitals.
---

# bloque-calidad-a11y-rendimiento

Puerta de salida: se ejecuta al final de todo trabajo de escaparate y cuando el usuario pide una revisión. Convierte la brecha más repetida de los 14 sitios analizados (12 de 14 no respetan `prefers-reduced-motion`, 5 bloquean el zoom, varios esconden el copy en canvas) en una revisión con hallazgos accionables.

## Entradas
- Carpeta del proyecto o build (para el script estático) y/o URL local o publicada (para el navegador). En Astro/Next/Vue/Svelte, pasar la carpeta del BUILD (`dist/`, `out/`, `.output/public`): los chequeos de página (lang, title, h1, meta) solo se aplican a `.html` completos; en plantillas solo corren los de `<img>`, `<video>`, botones falsos, foco y caché.
- `DESIGN-BRIEF.md` si existe (de `sitio-awwwards`). Campos que lee, con el nombre del brief: cabecera `tipo`, `ambicion`, `fondo_3d`, `modos`, `stack`; §6 Modos de degradación; §10 Presupuesto; §11 Riesgos conocidos; §8 fila `calidad-a11y-rendimiento`. Sin brief, usar el perfil más cercano de `references/presupuestos.md`.

## Flujo
1. Leer el brief (tipo, stack, presupuesto). Si no hay presupuesto, elegir perfil en `references/presupuestos.md` y decirlo.
2. Revisión estática (sin navegador): `node scripts/revisar-estatico.mjs <carpeta>`.
3. Contraste de los pares texto/fondo del brief (tokens): `node scripts/contraste.mjs "#fg" "#bg" ...`.
4. Servir el sitio (`python3 -m http.server` en la carpeta del build, o el dev server) y correr `node scripts/auditar-navegador.mjs <url> --out <carpeta>`.
5. Abrir las capturas (`capturas/360.png` ... `1920.png`, `reduced-motion-1440.png`, `foco-NN.png`) y mirarlas: el script no juzga lo visual.
6. Comparar peso y requests con el presupuesto; revisar la lista de errores comunes a mano (los que el script no cubre: texto partido sin `aria-label`, loop sin pausa, DPR sin tope, scroll bloqueado en preloader).
7. Modos de degradación: si el proyecto tiene `lite`/`static`, repetir la auditoría en ese modo.
8. Informe: graves primero, luego avisos, con archivo:línea y la corrección propuesta; decir qué no se pudo comprobar.

## Cómo se usan los scripts (Node ESM; solo `auditar-navegador` necesita Playwright)
```bash
S=/home/onii-diego/skills-onii/skills/bloque-calidad-a11y-rendimiento/scripts

# 1) Estático: carpeta o archivos. Salida legible; --json para máquina; --quiet oculta notas.
node $S/revisar-estatico.mjs ./dist            # exit 1 si hay fallas GRAVES, 0 si no
# Graves: zoom bloqueado, outline sin sustituto, sin reduced-motion con animaciones, <img> sin alt,
#   falsos <button>, <video autoplay> sin muted, sin lang/title/h1.
# Avisos: landmarks, meta description, canonical, og:*, JSON-LD, video sin preload/playsinline,
#   caché aleatoria (?v=Date.now()/Math.random()), restos de debug, varios h1.

# 2) Contraste WCAG 2.x (acepta #rgb, #rrggbb y #rrggbbaa); exit 1 si algún par falla AA normal
node $S/contraste.mjs "#767676" "#ffffff" "#9AC000" "#ffffff"

# 3) Navegador (Playwright). Capturas 360/768/1024/1440/1920, pasada con reducedMotion:'reduce',
#    peso y requests por tipo, consola, Tab x10 con capturas, resumen.json
PLAYWRIGHT_MODULE=/home/onii-diego/recordly/node_modules/playwright \
  node $S/auditar-navegador.mjs http://127.0.0.1:8000/ --out ./auditoria --budget-mb 2 --budget-requests 60
#   Exit 1 si no carga, excede presupuesto, o hay hallazgo GRAVE / reduced-motion "NO RESPETA".
#   --full captura la página completa; --wait ms espera tras la carga (def. 1500)
#   Usa Chrome del sistema (channel 'chrome') con --use-angle=vulkan --enable-features=Vulkan
#   --ignore-gpu-blocklist; si falla, cae a Chromium de Playwright.
#   Sin Playwright instalado imprime cómo instalarlo (npm i -D playwright) y sale con 2.
```
Lectura del navegador: el veredicto de reduced-motion usa `document.getAnimations()` (CSS/WAAPI); NO ve `requestAnimationFrame`, canvas ni WebGL, así que "sin animaciones detectadas" no prueba nada para sitios 3D: revisa el código y la captura. El foco es heurístico (mira `outline`/`box-shadow` computados).

## Decisiones por defecto
- Reduced-motion se implementa desde el día 1 con el patrón `motion-pref` (`references/reduced-motion.md`); su ausencia es falla grave si hay movimiento.
- Presupuesto de peso por perfil (`references/presupuestos.md`) **[S]**: son recomendaciones propias, no validadas con proyectos reales.
- Umbrales de contraste: 4.5:1 texto normal, 3:1 texto grande y componentes UI.
- Capturas siempre en los cinco anchos; sin desbordamiento horizontal en ninguno.
- Degradar, no bloquear: nunca impedir el acceso por móvil o navegador.

## Referencias (qué leer y cuándo)
- `references/checklist-global.md`: al final de cualquier trabajo y al redactar el informe (unión de 4 checklists de las síntesis).
- `references/errores-comunes.md`: al revisar hallazgos o cuando el usuario pregunta "qué falla"; 17 filas con corrección y qué script las detecta.
- `references/a11y-seo.md`: al corregir semántica, foco, ARIA, capa DOM espejo o metadatos SEO.
- `references/reduced-motion.md`: al implementar o corregir reduced-motion (patrón `motion-pref.js` + CSS).
- `references/presupuestos.md`: al medir peso, requests, DPR y arranque; por stack y por perfil 3D.
- Más profundidad (rutas absolutas): `/home/onii-diego/skills-onii/sintesis/stack-tecnico.md` §4-§9, `/home/onii-diego/skills-onii/sintesis/componentes.md` §19, `/home/onii-diego/skills-onii/sintesis/movimiento-y-scroll.md` §9 y §11, `/home/onii-diego/skills-onii/sintesis/tipografia-color-y-layout.md` §6.8, `/home/onii-diego/skills-onii/sintesis/webgl-3d-y-shaders.md` §5-§7.
- Mientras no existan otras skills de bloque: para corregir movimiento ver `movimiento-y-scroll.md` §8.6, §9 y §11; para WebGL ver `webgl-3d-y-shaders.md` §5 (fallbacks) y §6.

## Checklist (resumen; la completa está en `references/checklist-global.md`)
- [ ] reduced-motion (CSS + JS + canvas + video) y toggle visible si el movimiento es fuerte
- [ ] zoom permitido; foco visible (`:focus-visible`); `<button>` reales
- [ ] un `<h1>`, landmarks, `lang`, copy real en el DOM (capa espejo si hay canvas)
- [ ] texto partido con `aria-label` en el padre y `aria-hidden` en las letras
- [ ] videos con `preload="none"`, `poster`, variante móvil, `muted playsinline`
- [ ] hashes de contenido, sin `?v=random`; tope de DPR y pausa por `visibilitychange`
- [ ] contraste >= 4.5:1; scrim sobre video/imagen
- [ ] SEO: title/description únicos, canonical, OG/Twitter, JSON-LD, sitemap
- [ ] sin restos de debug (Tweakpane, `faflse`, `debugger`)
- [ ] capturas 360/768/1024/1440/1920 revisadas, y en `lite`/reducido

## Riesgos
- Core Web Vitals (LCP/INP/CLS) no se midieron en ninguno de los 14 análisis y estos scripts tampoco los miden: usar Lighthouse/PageSpeed en dispositivo real si se necesitan.
- Los presupuestos y umbrales **[S]** no están validados con proyectos reales.
- `revisar-estatico.mjs` es heurístico (regex): puede fallar con plantillas dinámicas, CSS en JS o HTML generado en el cliente; un sitio CSR sin `<h1>` en el HTML servido se reporta como grave a propósito.
- Una auditoría automática no sustituye lector de pantalla, teclado real, touch real ni una auditoría legal.
- Esta skill es la puerta de salida: no debe invocar otra al terminar.
