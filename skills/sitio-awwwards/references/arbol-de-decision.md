# Árbol de decisión (preguntas sí/no)

Responder en orden. Cada paso termina con un campo del `DESIGN-BRIEF.md`. Origen: `patrones.md` §18, `stack-tecnico.md` §8.0, `movimiento-y-scroll.md` §10, `webgl-3d-y-shaders.md` §5.2, §6.2 y §8. Los valores **[S]** son criterio de la síntesis, no validados con proyectos reales.

Fuentes absolutas: `/home/onii-diego/skills-onii/sintesis/patrones.md`, `.../stack-tecnico.md`, `.../movimiento-y-scroll.md`, `.../webgl-3d-y-shaders.md`.

## A. Tipo de sitio → receta (campo `tipo`)

Si el pedido cae fuera de alcance, parar y redirigir (formularios complejos, e-commerce/checkout, dashboards, tablas, búsqueda, autenticación → `ui-ux-pro-max` / `taste-skill`).

1. ¿El usuario quiere mejorar/rediseñar una app o frontend que ya existe? **Sí** → no es esta skill: `diseno`/`diseno1.1`. **No** → sigue.
2. ¿Es un lanzamiento de producto con keynote, todo scrubbeado por scroll y 3D de producto? **Sí** → **H** `sitio-lanzamiento-cinematico` (Oryzo; ambición 5, con versión pragmática de ambición 3: un canvas fijo y 3–4 escenas). Exige pipeline de assets propio; si no lo hay, baja a A.
3. ¿Se explora arrastrando/cámara (mundo, juego, colección de recuerdos), sin scroll como eje? **Sí** → **G** `sitio-mundo-explorable` (Summer Afternoon, SBS). Ambición 5.
4. ¿Es un índice de experimentos, cada uno con su mundo 3D? **Sí** → **E** `sitio-laboratorio-galeria` (p5aholic). Ambición 4. Si no vas a diseñar móvil, decláralo (no bloquear: degradar).
5. ¿Es una persona o equipo pequeño cuyo protagonista es UNA escena 3D (cuarto horneado) o video a pantalla completa? **Sí** → **D** (escena) o **F** (video) `sitio-portafolio-creativo` (Guillaume, Tao Tajima). Ambición 4.
6. ¿El 3D/shader es el concepto y la narrativa va ligada al scroll en un canvas persistente? **Sí** → **C** `sitio-experiencia-3d` (Utsubo, Shader, Homunculus, Unseen). Ambición 5.
7. ¿Es el sitio de un estudio/agencia con lista de proyectos, case studies y transición entre páginas? **Sí** → **B** `sitio-estudio-agencia` (Locomotive, Junni). Ambición 4.
8. ¿Es una landing de producto/campaña/corporativa con una sola firma de movimiento y mucha disciplina tipográfica? **Sí** → **A** `sitio-landing-sobria` (Google Caps, Kokuyo). Ambición 2–3. **Opción por defecto** si hay duda.
9. Ninguna encaja → híbrido: elegir la receta con más bloques en común y anotar qué bloques se toman de otra (ver `matriz-sitio-x-bloque.md`).

Una sola pregunta al usuario si dudas entre dos tipos; si no, decidir y declararlo.

## B. Ambición 2–5 (campo `ambicion`)

Escala = columna "Complejidad de réplica" de los análisis: **2** Google Caps · **3** Kokuyo · **4** Locomotive, Junni, p5aholic, Guillaume, Tao Tajima · **5** Utsubo, Shader, Unseen, Homunculus, Oryzo, Summer Afternoon, SBS.

1. ¿Basta con tipografía, layout y una microinteracción firma, sin 3D? **Sí** → 2.
2. ¿Necesita además video de hero, sistema de componentes cuidado o stop-motion CSS, sin WebGL? **Sí** → 3.
3. ¿Necesita un canvas decorativo, scroll suave, transición entre páginas o una escena horneada? **Sí** → 4.
4. ¿El 3D/shaders/audio son el producto y hay equipo, assets y tiempo para ello? **Sí** → 5. **No** → 3 o 4.
5. Duda entre 3 y 5 → **3** (la complejidad la dicta el concepto, no el prestigio).

Regla: ambición 4–5 → el usuario aprueba el brief antes de construir.

## C. Motor de movimiento único (campo `motor_movimiento`)

Elegir uno (`movimiento-y-scroll.md` §10); los bloques lo respetan. Ejemplos de motor de cada referente: Locomotive = tipografía que se baraja · Kokuyo = stop-motion de 120 ms · Oryzo = todo scrubbeado por scroll · Summer Afternoon = cámara perezosa · Unseen = `expo.inOut` + sonido (§0).

| ¿Tu sitio es...? | Preloader | Scroll | Reveals | Hover | Transición |
|---|---|---|---|---|---|
| Estudio/agencia de marca tipográfica | Texto que se escribe con modo rápido | Lenis `lerp .1` + `--progress` | Shuffle/depixelado o chars por scroll | Shuffle / letter roll | Glitch 250+250 ms (Barba) |
| Landing de producto con 3D | Vectorial + match-cut o barra de progreso real | Lenis `lerp ≈.18` + scrub | Chars con blur scrubbeados | Flip de letras + botones con glow | Interna (cambio de escena) |
| Experiencia inmersiva / juego | Reveal de escena + gate de audio | Sin scroll (cámara/drag) o virtual por store | Cambios de estado | Uniform `uHover` | Cámara/lente |
| Portafolio creativo | Barra mínima + banda de apertura | Slider con imán (Tao Tajima) o scroll+scrub (Guillaume) | Cascada en carga | Subrayado que crece, push+roll | Shader entre slides |
| Producto/corporativo | Ninguno | Nativo (+ sticky/snap si hace falta) | Casi ninguno; stop-motion como firma | Opacidad .5 en corte, 150–200 ms | MPA sin transición |

Reglas de compatibilidad (patrones §18): un solo dueño del scroll; un lenguaje de hover por nivel (subrayado **o** rueda de letras **o** relleno); canvas persistente ⇒ transición en WebGL o cortina DOM, no recarga; audio ⇒ gate + toggle + persistencia; movimiento denso ⇒ salida de emergencia (toggle o `prefers-reduced-motion`); no sumes familias WebGL por sumar (los de ambición 5 combinan 3–4, los de 2–3 ninguna).

## D. Stack (campo `stack`)

| Pregunta | Ligero | Medio | Pesado |
|---|---|---|---|
| ¿3D o shaders como protagonista? | No | Opcional (un canvas decorativo) | Sí |
| ¿Navegación entre páginas con transición? | No necesariamente | Sí (router o View Transitions) | Sí, con canvas persistente |
| ¿CMS? | Rara vez | Sí (headless o archivos) | Depende |
| Referentes | Google Caps, Kokuyo, Guillaume (parcial) | Locomotive, Junni, Utsubo (parcial) | Utsubo, Shader, Unseen, Oryzo |

Preguntas:
1. ¿El proyecto ya es React/Next? **Sí** → mantenerlo (Next + R3F + Zustand si hay 3D, como Shader); Motion para la API de animación en React (delegar a la skill `motion`). **No** → vanilla o Astro.
2. ¿Una sola página o pocas, sin CMS, sin 3D? → **Ligero** (HTML + CSS + GSAP + Lenis).
3. ¿Varias páginas, case studies, SEO fuerte? → **Medio** (Astro por defecto; Nuxt si ya hay Vue).
4. ¿El 3D es el concepto? → **Pesado** (Astro/Vite + three plano, el 70 % de los sitios 3D; o Next + R3F si ya hay React).
5. Versiones de GSAP, Lenis y three: **fijarlas** al arrancar (`npm view <pkg> version`), por compatibilidad y no por imitación. Los referentes usan versiones antiguas (three r86–r186, GSAP 1.19–3.15).

## E. Modos de degradación (campo `modos`)

Solo si hay WebGL (`webgl-3d-y-shaders.md` §5.2):
1. `static` (imágenes/video + CSS, sin canvas) si: no hay WebGL2, `prefers-reduced-motion: reduce`, `failIfMajorPerformanceCaveat` o `navigator.connection.saveData`.
2. `lite` (DPR 1–1.25, sin post pesado, menos partículas, sin fluido) si: `pointer: coarse`, GPU de gama baja (`detect-gpu`) o FPS medido bajo.
3. `full` en el resto.
4. Copy y navegación en DOM siempre (patrón `a11y-overlay-espejo`). Degradar, nunca bloquear dispositivos (anti-patrón p5aholic).
5. Sin WebGL: `fondo_3d: ninguno` y los modos no aplican (escribir "no aplica").

## F. Presupuesto (sección 10 del brief, todo **[S]**: recomendación, no medición)

| Concepto | Ligero | Medio | Pesado |
|---|---|---|---|
| JS propio / inicial (gzip) | ≤60 KB propio + ≈30 KB GSAP+Lenis | ≤150 KB sin three; ≤300 KB con canvas three básico | JS total ≤2.5 MB sin comprimir |
| CSS | ≤35 KB | — | — |
| Peso home | ≤1.5 MB sin video; ≤4 MB con un video hero | ≤3 MB sin video; ≤8 MB con video | Shell ≤1.2 MB / ≤60 requests; diferido ≤30 MB con progreso real |
| Requests | ≤40 | ≤60 | ≤60 en shell |
| Fuentes | ≤2 familias, ≤120 KB | igual | igual |
| Video | ≤8 MB por variante (≤2.5 MB si es el hero de un home ligero de ≤4 MB), variante móvil, `preload="none"` + `poster`; máx. 2 simultáneos | igual | igual |
| LCP | ≤2.5 s en 4G simulado | igual | arranque a interactivo ≤5 s gama media; ≤12 s iGPU con indicador honesto |
| 3D | — | — | DPR tope 1.5 móvil / 2 escritorio; 45–60 fps con degradación |

Perfiles WebGL (`webgl-3d-y-shaders.md` §6.2): landing con 1 objeto ≤2 MB inicial / ≤4 MB diferido, DPR ≤1.5, 60 fps · narrativa por scroll ≤1.5 MB / ≤30 MB con KTX2, DPR 1.1–1.5 por tier, 45–60 fps · galería de video ≤2 MB, ≤2 videos activos.

## G. ¿Necesito WebGL? (campo `fondo_3d`, `webgl-3d-y-shaders.md` §8)

1. ¿El mensaje depende de 3D en tiempo real? **No** → `fondo_3d: ninguno` (o `css` si se quiere profundidad: video, secuencia de frames, CSS 3D; técnica T18). **Sí** → sigue.
2. ¿Un solo objeto, estático o con órbita? → escena de hero + iluminación horneada; perfil "landing con 1 objeto".
3. ¿Narrativa por scroll? → un canvas fijo, uniforms por sección, preloader con compilación de shaders.
4. ¿Galería/portafolio? → planos con imagen/video + distorsión; cámara pixel-perfect.
5. ¿Look cinematográfico? → un único pase final + partículas; añadir modo `lite`.
6. ¿Look ilustrado "cozy"? → toon por rampas + LUT + niebla pintada.
7. ¿Look retro/CRT? → post con barril, aberración cromática vertical y grano.
8. ¿Mucho texto? → DOM real, nunca solo canvas.
