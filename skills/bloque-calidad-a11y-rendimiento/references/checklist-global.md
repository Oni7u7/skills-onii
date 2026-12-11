# Checklist global de salida

Unión de: `stack-tecnico.md` §9 (13 puntos), `componentes.md` §19 (10), `movimiento-y-scroll.md` §11 (10), `tipografia-color-y-layout.md` §6.8 (10). Rutas en `/home/onii-diego/skills-onii/sintesis/`. Marca (E)/(N)/(C) = detectable con `revisar-estatico`, `auditar-navegador`, `contraste`; sin marca = manual.

## A. Stack y arquitectura (stack-tecnico §9)
- [ ] Stack elegido por el concepto, no por moda.
- [ ] Versiones fijadas de Lenis, GSAP y three.
- [ ] Un solo reloj (`gsap.ticker` o rAF propio), nunca dos.
- [ ] Canvas, menú y cursor fuera del contenedor del router.
- [ ] `motion-pref.js` desde el día 1; toggle visible si hay movimiento fuerte. (E)
- [ ] HTML semántico con el copy real en el DOM; capa espejo si el texto vive en WebGL. (E)
- [ ] Texto partido por letra: `aria-label` en el contenedor, `aria-hidden` en las letras.
- [ ] Foco visible, zoom permitido, `<button>` reales. (E, N)
- [ ] Video: variante móvil, `preload="none"`, `poster`, pausa fuera de vista. (E)
- [ ] Nombres con hash de contenido; nada de `?v=random`. (E)
- [ ] 3D: Draco + KTX2, tope de DPR, `visibilitychange`, preloader con progreso real.
- [ ] SEO: title/description únicos por ruta, canonical, OG/Twitter, JSON-LD, sitemap, `lang`. (E)
- [ ] Diagnóstico del stack validado con el código, no con regex.

## B. Componentes accesibles (componentes §19)
- [ ] `header`, `nav`, `main`, `footer`; botones `<button>`, enlaces `<a>`. (E)
- [ ] `:focus-visible` en todo lo que tenga hover. (E)
- [ ] Estados activos no solo por color/opacidad.
- [ ] Movimiento: respetar `prefers-reduced-motion` y switch visible. (E, N)
- [ ] Hover solo con `(hover:hover) and (pointer:fine)`.
- [ ] WebGL con espejo DOM y `aria-hidden` en el canvas.
- [ ] Objetivos táctiles >= 44-48 px.
- [ ] No bloquear zoom. (E)
- [ ] `aria-live` para cambios dinámicos.
- [ ] Foco gestionado en overlays; `Esc` cierra.

## C. Movimiento y scroll (movimiento-y-scroll §11)
- [ ] Un único ticker para Lenis, ScrollTrigger, cursor y WebGL.
- [ ] Suavizados con `1 - e^(-k*dt)`, no `lerp` fijo por frame.
- [ ] Reduced motion: saltar intro, `lerp:1`, reveals a opacidad, sin parallax/shake.
- [ ] Estados iniciales en CSS (sin parpadeo); `will-change` solo donde haga falta.
- [ ] Hover protegido y `:focus-visible` presente.
- [ ] Overlays: `lenis.stop()/start()` y `data-lenis-prevent` en listas con scroll propio.
- [ ] Preloader con progreso real, duración mínima y modo rápido; shaders precompilados dentro.
- [ ] Audio: muteado por defecto, gate o toggle, `aria-label`, `visibilitychange`.
- [ ] Tabla de tokens propia (<= 4 curvas).
- [ ] Móvil: definir qué se degrada y probar con touch real (varios análisis no pudieron verificar gestos táctiles).

## D. Tipografía, color y layout (tipografia §6.8)
- [ ] <= 2 familias y 3 pesos.
- [ ] Display, h1 y cuerpo separados al menos x2.5.
- [ ] Cuerpo desktop >= 15 px, móvil >= 14 px.
- [ ] Titulares de 2-7 palabras con tono único.
- [ ] Acento <5 % del área y con contraste. (C)
- [ ] Textura/grano en capa aparte con `pointer-events:none`.
- [ ] Espacio negativo deliberado (>=40 % del viewport sin texto en secciones de impacto).
- [ ] Grid con variables, cambia de columnas en 1024 y 700.
- [ ] Títulos hechos con imagen con texto alternativo. (E)
- [ ] Fuentes pesadas (CJK) subseteadas.

## E. Cierre [S]
- [ ] Sin restos de debug (Tweakpane, `faflse`, `debugger`; `console.log` se revisa a mano, el script solo ve errores de consola). (E, N)
- [ ] Capturas a 360/768/1024/1440/1920 revisadas a ojo. (N)
- [ ] Capturas con `reducedMotion` y en modo `lite`/`static` si existe. (N)
- [ ] Peso y requests contra `presupuestos.md`. (N)
- [ ] Prueba manual con teclado y, si es posible, lector de pantalla y móvil real.

Profundizar: `/home/onii-diego/skills-onii/sintesis/stack-tecnico.md` §9, `/home/onii-diego/skills-onii/sintesis/componentes.md` §19, `/home/onii-diego/skills-onii/sintesis/movimiento-y-scroll.md` §11, `/home/onii-diego/skills-onii/sintesis/tipografia-color-y-layout.md` §6.8.
