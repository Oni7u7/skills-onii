# Mapa de skills: propuesta de construcción

> Propuesta (no construida) de las skills que se pueden armar con los 14 análisis de `../analisis/` y las 6 síntesis de este directorio, para que un agente diseñe y construya páginas web de nivel Awwwards.
> Convenciones: los datos con un sitio entre paréntesis (por ejemplo "Utsubo") salen de los análisis o de las síntesis. Todo lo demás (nombres de skills, flujos, tamaños, prioridades, umbrales marcados **[S]**) es criterio de esta propuesta y debe validarse al construir.
> Fuentes de este documento: `patrones.md` (176 fichas de bloques, §18 recetas por tipo de proyecto), `stack-tecnico.md` (§8 tres stacks), `tipografia-color-y-layout.md` (§6 tokens), `movimiento-y-scroll.md` (§8.6 tokens y §10 decisión), `webgl-3d-y-shaders.md` (T01–T19, §5 fallbacks, §6 presupuestos), `componentes.md` (§19 checklist), más `resumenes.json` y los README de categoría.

## Contenido

1. [Arquitectura propuesta](#1-arquitectura-propuesta)
2. [Fichas de skills](#2-fichas-de-skills)
   - [2.0 Orquestador `sitio-awwwards`](#20-orquestador-sitio-awwwards)
   - [2.1 a 2.7 Skills por tipo de sitio](#21-sitio-landing-sobria)
   - [2.8 a 2.19 Skills de bloques transversales](#28-bloque-tokens-diseno)
3. [Prioridad sugerida de construcción](#3-prioridad-sugerida-de-construcción)
4. [Qué falta investigar o capturar](#4-qué-falta-investigar-o-capturar)

---

## 1. Arquitectura propuesta

### 1.1 Principios de diseño de la arquitectura

1. **Dos ejes.** Un *tipo de sitio* decide el concepto, el stack y qué bloques entran (las recetas A–H de `patrones.md` §18, que son combinaciones que ya conviven en un mismo sitio). Los *bloques* son transversales: scroll, texto, hover, preloader, transiciones, WebGL, componentes, calidad. El tipo no repite lo que sabe el bloque; lo invoca con parámetros.
2. **Un orquestador delgado.** Una sola skill de entrada (`sitio-awwwards`) lee el contexto, clasifica y escribe un `DESIGN-BRIEF.md` en el proyecto. Las demás skills leen ese brief en vez de volver a preguntar.
3. **Carga progresiva.** `SKILL.md` corto (flujo, decisiones, checklist). El detalle (tablas de parámetros, snippets, fichas por sitio) vive en `references/` y se lee solo cuando el flujo lo pide. Los archivos de `references/` se derivan de las síntesis; no se escriben a mano de cero.
4. **Un motor de movimiento por sitio.** Locomotive = tipografía que se baraja; Kokuyo = stop-motion de 120 ms; Oryzo = todo scrubbeado por scroll; Summer Afternoon = cámara perezosa; Unseen = `expo.inOut` + sonido (`movimiento-y-scroll.md` §0). El orquestador obliga a elegir uno y los bloques lo respetan.
5. **La complejidad la dicta el concepto, no el prestigio.** No hay "un stack Awwwards": va de 10.5 KB de JS vanilla (Google Caps) a Next 16 + R3F + WebGPU (Shader) (`stack-tecnico.md` §1). El orquestador usa la columna *Complejidad 1–5* de los análisis como escala de **ambición** (2 = Google Caps; 3 = Kokuyo; 4 = Locomotive, Junni, p5aholic, Guillaume, Tao Tajima; 5 = el resto).
6. **Accesibilidad y rendimiento como puerta de salida, no como adorno.** La brecha más repetida en los 14 sitios (12 de 14 no respetan `prefers-reduced-motion`: 11 sin ninguna coincidencia más Shader, que solo lo aplica en componentes DOM; Kokuyo sí y Google Caps queda como parcial/no aplica, según `stack-tecnico.md` §7; 5 bloquean zoom, varios esconden el copy en canvas) se corrige con una skill de calidad que todas las demás invocan al final.
7. **Complementar, no duplicar.** Ver 1.4.

### 1.2 Árbol de carpetas propuesto

```
skills/
├── sitio-awwwards/                      # orquestador (entrada única)
│   ├── SKILL.md
│   └── references/
│       ├── catalogo-14-sitios.md        # ficha de 1 pantalla por sitio
│       ├── direcciones-de-arte.md       # arquetipos visuales + paletas base
│       ├── arbol-de-decision.md         # tipo, stack, motor de movimiento, modos
│       ├── matriz-sitio-x-bloque.md     # quién tiene qué (cobertura)
│       ├── voz-y-copy.md                # tono de titulares (2–7 palabras), microcopy
│       └── design-brief.plantilla.md    # el brief que se escribe en el proyecto
│
├── sitio-landing-sobria/                # tipos (recetas A–H)
├── sitio-estudio-agencia/
├── sitio-experiencia-3d/
├── sitio-portafolio-creativo/
├── sitio-laboratorio-galeria/
├── sitio-mundo-explorable/
├── sitio-lanzamiento-cinematico/
│   └── (cada una: SKILL.md + references/receta.md + references/sitios-fuente.md)
│
├── bloque-tokens-diseno/                # bloques transversales
├── bloque-scroll/
├── bloque-texto-y-reveals/
├── bloque-hover-y-cursor/
├── bloque-preloader-e-intro/
├── bloque-transiciones-pagina/
├── bloque-webgl-base/
├── bloque-webgl-look/
├── bloque-componentes-ui/
├── bloque-sonido/
├── bloque-calidad-a11y-rendimiento/     # puerta de salida de todas
│   └── scripts/                         # (por construir) contraste, peso, reduced-motion
└── bloque-stack-y-arranque/
    └── assets/                          # (por construir) starters ligero/medio/pesado
```

Cada bloque lleva la misma estructura: `SKILL.md` + `references/` con una ficha por patrón (ID kebab-case de `patrones.md`) y `snippets/` con código original probado.

### 1.3 Cómo se combinan

```
Usuario: "hazme un sitio nivel Awwwards para X"
        │
        ▼
 sitio-awwwards  ── lee repo/brief ── Design Read ── clasifica ──► DESIGN-BRIEF.md
        │             (tipo · ambición 2–5 · stack · motor de movimiento · arquetipo de color · modos)
        ▼
 sitio-<tipo>   ── receta de bloques ─┬─► bloque-tokens-diseno          (siempre)
                                      ├─► bloque-scroll                 (siempre; casi siempre "nativo" o Lenis)
                                      ├─► bloque-texto-y-reveals        (casi siempre)
                                      ├─► bloque-hover-y-cursor         (según tipo)
                                      ├─► bloque-preloader-e-intro      (según tipo)
                                      ├─► bloque-transiciones-pagina    (si hay varias páginas)
                                      ├─► bloque-webgl-base + -look     (solo tipos con 3D)
                                      ├─► bloque-componentes-ui         (header, menú, listas, footer…)
                                      └─► bloque-sonido                 (solo si el concepto lo pide)
        │
        ▼
 bloque-calidad-a11y-rendimiento ── capturas 360/768/1024/1440/1920 · reduced-motion · pesos · SEO
```

Matriz tipo × bloque (● = siempre, ○ = opcional según brief, — = no aplica). Sale de `patrones.md` §18 y de las "dejar fuera" de cada receta.

| Bloque | Landing sobria | Estudio / agencia | Experiencia 3D | Portafolio creativo | Laboratorio / galería | Mundo explorable | Lanzamiento cinemático |
|---|---|---|---|---|---|---|---|
| tokens-diseno | ● | ● | ● | ● | ● | ● | ● |
| scroll | ● (nativo) | ● (Lenis) | ● (virtual) | ● | ● (virtual propio) | — (drag/cámara) | ● (scrub) |
| texto-y-reveals | ● | ● | ● | ● | ○ | ○ | ● |
| hover-y-cursor | ○ | ● | ○ | ● | ● | ○ | ● |
| preloader-e-intro | — | ● | ● | ● | ○ | ● | ● |
| transiciones-pagina | — | ● | ● | ● | ● | ○ | ○ |
| webgl-base | — | ○ | ● | ● | ● | ● | ● |
| webgl-look | — | ○ | ● | ○ | ○ | ● | ● |
| componentes-ui | ● | ● | ○ | ● | ○ | ○ | ● |
| sonido | — | — | ○ | — | — | ○ | — |
| calidad | ● | ● | ● | ● | ● | ● | ● |
| stack-y-arranque | ● | ● | ● | ● | ● | ● | ● |

### 1.4 Relación con las skills que el usuario ya tiene

Lo que sigue se basa en las descripciones y el índice de cada `SKILL.md` instalado (no se auditó su contenido línea por línea; hacerlo es el primer paso al construir, ver §4).

| Skill instalada | Qué cubre | Qué aportan las nuevas | Regla de convivencia propuesta |
|---|---|---|---|
| `diseno` / `diseno1.1` | Proceso de rediseño de un frontend existente: contexto del repo, fondo 3D obligatorio (receta al azar), sistema de diseño, móvil primero, estados, capturas antes/después, entrega | Referencia de autor para *piezas de escaparate* (landing, portafolio, estudio, experiencia) con valores medidos | Si el pedido es mejorar una app existente (`/diseno`), manda `diseno`. Si el pedido es una pieza de escaparate "tipo Awwwards", manda `sitio-awwwards`, y esta **anula el "fondo 3D obligatorio"** cuando el tipo es sobrio (el 3D se decide por concepto). En ambos casos se reutilizan de `diseno` las capturas "antes/después" y el rigor de honestidad. |
| `taste-skill` | Lectura del brief ("Design Read"), tres diales (`DESIGN_VARIANCE`, `MOTION_INTENSITY`, `VISUAL_DENSITY`), lista de "AI tells" prohibidos, protocolo de rediseño y un **contrato de Block Library** (`blocks/<categoria>/<nombre>.md` con frontmatter, props, código, fallback móvil, variantes por intensidad, anti-patrones) aún sin implementaciones | Los bloques con valores reales medidos que a `taste-skill` le faltan; ya está su plantilla de ficha | Reusar su "Design Read" de una línea y sus diales como entrada del brief. Escribir las fichas de `references/` con **el mismo esquema** que su §12 para poder portarlas a su `blocks/`. Su "Out of scope" (dashboards, tablas, formularios largos) coincide con el hueco de los análisis (ver §4). |
| `ui-ux-pro-max` | Buscador local de estilos, paletas, tipografías, guías UX y stacks | Dirección de arte curada y medida en 14 sitios concretos | Usarla para lo que el catálogo no cubre (paletas fuera de los 8 arquetipos, tipos de producto, formularios, dashboards). Las nuevas dan el "cómo se mueve y se construye" del escaparate. |
| `motion` (Motion / Framer Motion para React) | API de Motion en React | Los *valores* (curvas, duraciones, staggers) y *qué* animar | En un stack React ya existente, la API de Motion se delega a `motion` y los tokens salen de `bloque-tokens-diseno`. Evidencia de la mezcla: Shader (Next + R3F + Lenis + Motion 12 con springs sobre `motionValues`). GSAP+SplitText se usa donde hay reveals de texto o timelines largos (Locomotive, Junni, Oryzo). |
| `anthropic-skills:skill-creator` | Crear y evaluar skills | — | Es la herramienta para construir y probar las propuestas de este mapa (ver §3 y §4). |

**Conflicto a resolver antes de construir:** `diseno` obliga a un fondo 3D con receta aleatoria. Las recetas A (landing sobria) y E/F (portafolios con video) de `patrones.md` §18 dejan fuera WebGL a propósito. Propuesta: las skills `sitio-*` declaran en su `description` que son la excepción explícita, y el orquestador escribe en el brief `fondo_3d: ninguno | css | webgl` para que cualquier skill posterior lo respete.

### 1.5 Contrato común de todos los `SKILL.md` (propuesta)

- Frontmatter: `name`, `description` en español con disparadores y con "cuándo no", sin pasarse de unas 120 palabras.
- Secciones fijas: **Entradas** → **Flujo** → **Decisiones por defecto** → **Referencias (cuándo leer cada una)** → **Checklist** → **Riesgos**.
- Todo valor numérico lleva su sitio de origen en la referencia; los valores propios de la síntesis se marcan **[S]**.
- Snippets **originales** (nunca código copiado de los sitios), con versión de librería fijada y probados en un proyecto real antes de publicarse (los de las síntesis no se ejecutaron: `webgl-3d-y-shaders.md` §0 y §9).
- Cada skill termina invocando la checklist de `bloque-calidad-a11y-rendimiento`.

---

## 2. Fichas de skills

Formato de cada ficha: **Nombre** · **Descripción propuesta (con disparadores)** · **No usarla cuando** · **Entradas** · **Flujo** · **Referencias** (archivo ← de qué análisis o síntesis sale) · **Decisiones por defecto** · **Checklist** · **Riesgos**.

---

### 2.0 Orquestador `sitio-awwwards`

**Descripción propuesta:** "Punto de entrada para construir una pieza web de escaparate de nivel Awwwards: clasifica el pedido, elige tipo de sitio, stack, motor de movimiento y dirección de arte, y escribe un `DESIGN-BRIEF.md` antes de tocar código. Úsala cuando el usuario diga 'hazme una landing nivel Awwwards', 'quiero un sitio como Locomotive / Utsubo / Oryzo / Junni', 'portafolio con 3D', 'sitio inmersivo', 'experiencia web con scroll cinematográfico', 'sitio de estudio creativo', 'quiero que se vea como un sitio premiado', 'qué stack uso para un sitio con animaciones fuertes'. No la uses para mejorar una app existente (eso es `diseno`), para dashboards, tablas o formularios largos, ni para sitios de e-commerce con checkout."

**No usarla cuando:** el pedido es un retoque puntual de CSS; es producto/SaaS con interfaz densa; el usuario ya trae una dirección de arte cerrada y solo pide un bloque (entonces va directo al bloque).

**Entradas:** qué se comunica y a quién (audiencia y CTA: en los 14 análisis el CTA es contacto, agendar, reproducir, comprar o explorar), assets disponibles (logo, fotos, video, modelos 3D, marca), idioma (los 14 sitios son EN/JA/FR/SV; ver §4), restricciones (dispositivos objetivo, presupuesto de peso, si hay CMS), referencias que el usuario ama (URLs). Si algo se puede sacar del repo, no se pregunta.

**Flujo:**
1. Leer el repo y los assets (stack real, versiones, marca existente).
2. **Design Read de una línea** (formato de `taste-skill`): "Leo esto como: <tipo> para <audiencia>, lenguaje <visual>, apoyado en <stack>".
3. Clasificar el **tipo** con el árbol de `references/arbol-de-decision.md` (una sola pregunta si hay duda real; si no, decidir).
4. Fijar la **ambición 2–5** (escala de complejidad de los análisis) y el **motor de movimiento único** (tabla de `movimiento-y-scroll.md` §10).
5. Elegir **stack** (ligero / medio / pesado, `stack-tecnico.md` §8.0) y **modos** (`full` / `lite` / `static`, `webgl-3d-y-shaders.md` §5.2).
6. Elegir **dirección de arte**: arquetipo de paleta + pareja tipográfica + textura (`direcciones-de-arte.md`).
7. Fijar **presupuesto** de peso y de requests (los de `stack-tecnico.md` §8, marcados **[S]**).
8. Escribir `DESIGN-BRIEF.md` en la raíz del proyecto con: tipo, ambición, motor, stack, paleta, fuentes, bloques elegidos (IDs de `patrones.md`), qué se deja fuera, modos, presupuesto, riesgos conocidos, `fondo_3d`.
9. Invocar la skill de tipo y, al final, la de calidad.

**Referencias:**
- `catalogo-14-sitios.md` ← `resumenes.json` + §0 y §3 de cada análisis (firma visual, stack, tipografías, paleta, motion signature, complejidad).
- `direcciones-de-arte.md` ← `tipografia-color-y-layout.md` §3.4, §4, §6.6 (8 arquetipos de paleta) y `firma_visual` de los 14 sitios.
- `arbol-de-decision.md` ← `patrones.md` §18, `stack-tecnico.md` §8.0, `movimiento-y-scroll.md` §10, `webgl-3d-y-shaders.md` §8.
- `matriz-sitio-x-bloque.md` ← `patrones.md` §2 (cobertura sitio × familia).
- `voz-y-copy.md` ← `tipografia-color-y-layout.md` §5 (voz y copy) y la §1 de cada análisis.
- `design-brief.plantilla.md` → original.

**Decisiones por defecto:** ambición = la más baja que cuente la historia (si dudas entre 3 y 5, es 3); `fondo_3d: ninguno` salvo que el concepto sea 3D; motor de movimiento único; paleta con un acento que ocupa <5 % del área; tokens de `bloque-tokens-diseno`.

**Checklist:** brief completo y sin campos vacíos · un solo motor de movimiento · stack justificado por el concepto, no por moda · presupuesto de peso escrito · modos definidos · lo que se deja fuera está escrito · el usuario vio el brief antes de que se construya algo de nivel 4–5.

**Riesgos:** (1) sobre-ingeniería: elegir WebGL "porque es Awwwards" (Google Caps y Kokuyo son sitios de ambición 2–3 sin WebGL). (2) Copiar la estética de un sitio concreto en vez de extraer el principio; el catálogo documenta firmas visuales reconocibles y el orquestador debe pedir una dirección propia, no un clon. (3) Los 14 sitios son una muestra pequeña y sesgada a escritorio con GPU decente (`patrones.md` §21): no vender el catálogo como "la" verdad de Awwwards.

---

### 2.1 `sitio-landing-sobria`

**Cubre:** receta A de `patrones.md` §18 (Google Caps, Kokuyo). Landing de producto o campaña sin WebGL, con una sola firma de movimiento y mucha disciplina tipográfica. Ambición 2–3.

**Descripción propuesta:** "Construye una landing de producto, campaña o marca corporativa sobria y memorable, con una sola idea de movimiento y sin WebGL. Úsala cuando el usuario diga 'landing limpia pero que impacte', 'página de lanzamiento tipo Google/Apple', 'sitio de campaña', 'minimalista con una animación firma', 'landing ligera y rápida', 'estilo suizo/editorial'. No la uses si pide 3D, shaders o scroll cinematográfico (usa `sitio-lanzamiento-cinematico` o `sitio-experiencia-3d`), ni para una app con login."

**Entradas:** producto o campaña, un único mensaje y CTA, 1–3 imágenes o un video corto, tono (sobrio, lúdico, papelería…), si hay idioma no latino.

**Flujo:**
1. Brief vía `sitio-awwwards`; ambición 2 o 3.
2. Elegir **la firma**: typewriter con pausas por significado (Google Caps), stop-motion de 120 ms con switch ON/OFF (Kokuyo), o tarjetas/colores de papelería (Kokuyo). Solo una.
3. Maquetar con `grid-editorial-columnas` + `tipografia-display-gigante` (variante sobria) + `video-hero-autoplay` (si hay video).
4. Componentes: `header-auto-ocultable`, `specs-dl-sin-tabla`, `footer-acordeon-glue`, `producto-falso-con-gramatica-real` (solo con aviso honesto si el producto no existe).
5. Movimiento mínimo: reveals con `fade-up-intersection` o ninguno; `toggle-movimiento-reducido` visible.
6. Calidad: pesos, contraste sobre video (scrim), capturas.

**Referencias:**
- `receta.md` ← `patrones.md` §18 receta A + §16 de `google-caps.md` y `kokuyo.md`.
- `firmas-de-movimiento.md` ← `movimiento-y-scroll.md` §1.4 (typewriter), §3.6 (stop-motion), §4.8 (botón con relleno).
- `sitios-fuente.md` ← `google-caps.md`, `kokuyo.md` (§3 recorrido, §9 componentes, §10 responsive).

**Decisiones por defecto:** stack **ligero** (HTML + CSS + JS en ES modules; GSAP solo si hay timeline); scroll nativo; paleta "Corporativo" (`#FFFFFF`/`#202124`/`#1A73E8`) o "Editorial claro" (`#FFFFFF`/`#000`/`#DA382E`); `--content-max` 1296 px y `--measure` 640 px (Google Caps); fuente `Inter Tight` (+ serif solo si el concepto es editorial); JS propio ≤ 60 KB gzip **[S]**; video ≤ 8 MB por variante con `preload="none"` y `poster` (Kokuyo recomienda ≤ 8 MB).

**Checklist:** una sola firma de movimiento · cuerpo ≥ 15 px desktop y ≥ 14 px móvil · contraste ≥ 4.5:1, también sobre video · `prefers-reduced-motion` y/o switch visible · sin `user-scalable=no` · `<h1>` real · LCP objetivo ≤ 2.5 s **[S]** · lighthouse sin scripts de terceros innecesarios.

**Riesgos:** Kokuyo documentó blanco sobre hero a 1.4–1.7:1 y cuerpo bajo 14 px a 768 px; es el error por defecto en este tipo. "Sobrio" puede salir "plano": exigir la firma. El `producto-falso-con-gramatica-real` puede inducir a engaño si el producto es real y la ficha es inventada (ver §4, honestidad).

---

### 2.2 `sitio-estudio-agencia`

**Cubre:** receta B (Locomotive, Junni). El sitio es el portafolio del estudio: tipografía de marca, lista de proyectos, case studies, transición entre páginas. Ambición 4.

**Descripción propuesta:** "Construye el sitio de un estudio, agencia o marca creativa con tipografía protagonista, índice de proyectos, case studies y transiciones entre páginas. Úsala cuando el usuario diga 'sitio para mi agencia', 'web de estudio creativo', 'como Locomotive o Junni', 'lista de proyectos con hover de imagen', 'página con preloader y transición de página', 'home con títulos gigantes'. No la uses para un portafolio personal con una sola escena 3D (usa `sitio-portafolio-creativo`) ni si el 3D en tiempo real es el concepto (`sitio-experiencia-3d`)."

**Entradas:** nombre y voz del estudio, 4–8 proyectos con imagen/video, servicios, idiomas, CMS (sí/no), color de tema por página (Locomotive usa uno por página: rojo `#DA382E`, azul `#312DFB`).

**Flujo:**
1. Brief; elegir motor: **texto que se baraja** (Locomotive: shuffle de grafemas 4×62.5 ms) o **losetas / eco tipográfico** (Junni).
2. Tokens y grid 12/8/4; display gigante (`titulo-eco-colapsa` o `pictogramas-en-texto` como firma, solo uno).
3. Preloader: `preloader-scramble-texto` o `preloader-logo-reveal`, con **modo rápido** y progreso real.
4. Scroll: `smooth-scroll-lenis` acoplado al ticker de GSAP; `lenis.stop()` en overlays.
5. Navegación: `menu-overlay-fullscreen`, `transicion-pagina-overlay` (canvas, menú y cursor fuera del contenedor del router).
6. Home: `lista-indice-proyectos` + `hover-imagen-flotante-lista`; `cambio-color-fondo-scroll`; `footer-tipografia-gigante`.
7. Case study: `case-study-plantilla` + `transicion-elemento-compartido`.
8. Capa de grano (`shader-grano` o PNG) como overlay aparte.
9. Calidad (videos con variante móvil, foco visible, zoom).

**Referencias:**
- `receta.md` ← `patrones.md` §18 B; §16 de `locomotive.md` y `junni.md`.
- `motores-de-movimiento.md` ← `movimiento-y-scroll.md` §1.3, §3.3, §4.7, §6.3, §6.4.
- `case-study.md` ← `componentes.md` §8 (plantilla), §5 (listas), §9 (footers).
- `sitios-fuente.md` ← `locomotive.md` y `junni.md` (§3 recorrido, §11 interiores, §12 stack).

**Decisiones por defecto:** stack **medio** (Astro + GSAP + Lenis + Swup 4 o Barba), versiones fijas (la sensación de Lenis depende de la versión: Locomotive 1.1.9, Junni 1.1.8); `lerp 0.1` (Locomotive); paleta "Editorial claro" o "Carbón + lima" (Junni `#1C1D21`/`#D3FF02`); `HelveticaNowDisplay`-like → alternativa libre `Inter Tight`; serif display `Instrument Serif`; tokens de easing de `bloque-tokens-diseno`; transición de página ligera ≈ .5 s (Locomotive usa 250 + 250 ms de glitch).

**Checklist:** un solo ticker · header/menú accesibles (`<button>`, foco, Esc) · videos con variante móvil, `preload="none"` · sin `?t=Date.now()` en medios · transición que no rompe el back/forward · `prefers-reduced-motion` salta el preloader y baja `lerp` a 1 · hash de contenido en nombres de archivo · `<h1>` + landmarks.

**Riesgos:** peso por video (Locomotive 15.2 MB de 19.9 MB; Junni 12.1 MB de 14.3 MB); `app.js` monolítico de 2.55 MB (Locomotive); gate sin teclado [probable en el análisis] y `pointer-events:none` de ≈2.5 s por navegación (Junni); zoom bloqueado (Junni); GSAP duplicado (Junni); contraste del acento lima sobre blanco (links `#9AC000` a 1.98:1 en Junni).

---

### 2.3 `sitio-experiencia-3d`

**Cubre:** receta C (Utsubo, Shader, Homunculus, Unseen) y la parte de arquitectura de Summer Afternoon. El 3D es el concepto y la narrativa va ligada al scroll. Ambición 5.

**Descripción propuesta:** "Construye una experiencia web inmersiva con una escena 3D como protagonista, narrativa por capítulos ligada al scroll, postproceso y degradación por GPU. Úsala cuando el usuario diga 'sitio inmersivo con three.js', 'experiencia 3D con scroll', 'hero con un modelo 3D realista', 'como Utsubo, Shader, Unseen u Homunculus', 'WebGL con post-proceso', 'intro tipo boot retro/CRT'. No la uses para una landing normal con un objeto decorativo (`sitio-portafolio-creativo` o `sitio-landing-sobria`) ni si no hay assets 3D ni quién los haga."

**Entradas:** concepto narrativo en capítulos, **assets 3D reales** (GLB u otro) o la decisión explícita de no tenerlos (entonces escenas procedurales: tipografía extruida, partículas, shader de fondo), audio (sí/no), GPU objetivo, si hay SEO relevante.

**Flujo:**
1. Brief; confirmar que el 3D sí es el concepto (árbol de `webgl-3d-y-shaders.md` §8).
2. Tres modos desde el día 1: `full`, `lite`, `static` (+ `prefers-reduced-motion` ⇒ `static`).
3. Arquitectura: canvas fijo y persistente + DOM encima, un solo reloj, scroll virtual con `progress` 0–1 que alimenta uniforms por capítulo (Utsubo: 12.5 pantallas) (`bloque-webgl-base`).
4. Intro: `puerta-entrada-audio` o `intro-boot-retro` (Shader), preloader con carga real y **precompilación de shaders** antes del botón (Utsubo, Shader, Oryzo).
5. Look: elegir **una** familia de post (`postprocesado-crt`, `postprocesado-bloom-bokeh`, `postprocesado-lente`) más grano; sin sumar por sumar (`bloque-webgl-look`).
6. Capa DOM espejo (`a11y-overlay-espejo`): copy, navegación y landmarks reales (Shader).
7. Transiciones entre escenas (`transicion-pagina-webgl` o cortina DOM con canvas persistente).
8. Sonido opcional con gate y toggle (`bloque-sonido`).
9. Calidad: medir FPS en iGPU, tamaño diferido, capturas en `lite` y `static`.

**Referencias:**
- `receta.md` ← `patrones.md` §18 C; §16 de `utsubo.md`, `shader.md`, `homunculus.md`, `unseen.md`.
- `arquitectura.md` ← `webgl-3d-y-shaders.md` §3.1–§3.9, `stack-tecnico.md` §8.3.
- `modos-y-presupuestos.md` ← `webgl-3d-y-shaders.md` §5, §6.
- `sitios-fuente.md` ← los cuatro análisis (§7 imagen/3D, §8.7 WebGL, §12 stack, §13 rendimiento).

**Decisiones por defecto:** stack **pesado A** (three.js plano + Astro/Vite + router con canvas persistente); `three` ≥ r160 (los snippets de la síntesis avisan que los nombres cambian entre releases; validar) **[S]**; Lenis con versión fija; GSAP solo ticker/timelines; Draco + KTX2; `detect-gpu` (Utsubo) para elegir calidad; DPR tope 1.5 móvil / 2 desktop (Utsubo 1.4/1.2/1.1/1; Shader `[1,1.5]`); presupuesto: shell ≤ 1.2 MB, diferido ≤ 30 MB **[S]**, arranque ≤ 5 s en gama media; paleta "Cinematográfico oscuro" (`#000203`/`#FAF5F0`/`#F9B639`) u "Oscuro neutro"; WebGPU/TSL solo si hay motivo (Utsubo y Shader lo usan con fallback a WebGL2).

**Checklist:** `full/lite/static` probados · `visibilitychange` pausa el loop · preloader con progreso real · copy y nav en DOM · `<canvas aria-hidden>` · botón/gesto para audio (nunca autoplay) · toggle de sonido persistente · zoom permitido · `webglcontextlost` manejado · sin `?v=random` en assets · sin errores en consola.

**Riesgos:** peso (Utsubo ≈54 MB diferidos); arranque de 8–11 s en iGPU HD 620 (Shader, Utsubo); ≈12 fps en iGPU (Oryzo); GPU rápida no medida (los análisis se hicieron en iGPU); `prefers-reduced-motion` ignorado en 11 de 14 referentes y solo parcial en Shader (solo DOM); Kokuyo es la única implementación ejemplar (`MotionManager`, toggle, 21 reglas `_motionreduced`) y Google Caps no aplica (`stack-tecnico.md` §7); copy encerrado en canvas (Unseen, SBS, Homunculus); `webgl-3d-y-shaders.md` §9 lista huecos (DOF de Utsubo sin confirmar, `three-blocks` probable). Es la skill con más probabilidad de fallar sin pruebas en hardware real.

---

### 2.4 `sitio-portafolio-creativo`

**Cubre:** recetas D y F (Guillaume Gouessan, Tao Tajima). Una persona o equipo pequeño; una escena (cuarto horneado) o video a pantalla completa como protagonista. Ambición 4.

**Descripción propuesta:** "Construye el portafolio de un creativo (desarrollador, diseñador, cineasta, fotógrafo) con una sola gran idea visual: un cuarto 3D horneado o videos a pantalla completa con transición por shader. Úsala cuando el usuario diga 'mi portafolio con 3D', 'portafolio de cineasta / fotógrafo', 'web personal que se sienta premiada', 'quiero un cuarto 3D con scroll', 'galería de videos a pantalla completa', 'como Guillaume Gouessan o Tao Tajima'. No la uses para un estudio con varias personas y servicios (`sitio-estudio-agencia`) ni para un CV simple."

**Entradas:** obra (proyectos con imagen o video por pieza), si hay modelo 3D o se hace en Blender, idioma, enlaces sociales, si el scroll es el eje o una galería con slider.

**Flujo:**
1. Brief; elegir variante: **D (escena horneada)** o **F (video fullscreen)**.
2. D: `velo-disuelve-hacia-3d`, `hero-3d-interactivo`, `lightmap-horneado-blender` (comprimir lightmaps), `puente-dom-3d-event-bus`, `scroll-nativo-en-movil`.
3. F: `scroll-virtual-webgl` + `transicion-pagina-webgl` + `galeria-webgl-infinita` + `video-hero-autoplay` con oscurecido ×0.7 (Tao Tajima) + `texto-canvas-webgl-dispersion` (con texto DOM alterno).
4. Lista de proyectos: `lista-indice-proyectos`, `hover-imagen-flotante-lista`.
5. Preloader mínimo (`preloader-logo-reveal`) con progreso real.
6. Calidad: móvil sin escena o con una versión ligera.

**Referencias:**
- `receta.md` ← `patrones.md` §18 D y F; §16 de `guillaumegouessan.md` y `taotajima.md`.
- `escena-horneada.md` ← `webgl-3d-y-shaders.md` T03 y §3.5; `guillaumegouessan.md` §7 y §14.
- `video-fullscreen.md` ← `webgl-3d-y-shaders.md` T04, T05, T10; `taotajima.md` §8.
- `tipografia-de-autor.md` ← `tipografia-color-y-layout.md` (Tao Tajima: tracking monumental, hasta 1.38em, Garamond) y su alternativa libre (`EB Garamond`, `Cormorant Garamond`).

**Decisiones por defecto:** stack **ligero + three** (Vite, `gsap`, `lenis`, `three`) en vez del stack original (three r118 y r86dev); `setPixelRatio(min(dpr, 1.5))`; luz horneada en Blender con lightmaps comprimidos (KTX2) **[S]**; GLB con Draco; paleta "Azul profundo" (`#22333D`/`#FFFFFF`/`#FF6C6A`, Guillaume) o monocromo sobre video (Tao Tajima, sin color propio); `Montserrat` (Guillaume) o `EB Garamond` (Tao Tajima).

**Checklist:** DPR con tope · render pausado con `visibilitychange` · scroll nativo en móvil y con `prefers-reduced-motion` (verificar que de verdad se aplica; Guillaume falla en emulación) · videos con `preload="none"` y variante móvil · texto del hero también en DOM · foco visible · lista de proyectos operable por teclado.

**Riesgos:** DPR sin tope y render continuo (Guillaume); lightmaps HDR sin comprimir ≈66 % del peso (Guillaume); 23 mp4 descargados completos por blob (Tao Tajima, cientos de MB por sesión); en Guillaume el smooth scroll siguió activo en móvil emulado y el footer quedó sobre el hero sin causa explicada (`patrones.md` §21); texto rasterizado en canvas sin alternativa; stacks antiguos (no copiar APIs).

---

### 2.5 `sitio-laboratorio-galeria`

**Cubre:** receta E (p5aholic). Índice-póster de experimentos con un mundo 3D por entrada. Ambición 4.

**Descripción propuesta:** "Construye un laboratorio o galería de experimentos con un índice tipográfico gigante, un mundo 3D por entrada y cortinillas entre vistas. Úsala cuando el usuario diga 'galería de experimentos WebGL', 'índice de proyectos con 3D', 'mi laboratorio de shaders', 'página póster con cursor custom', 'como p5aholic'. No la uses si no hay varias piezas independientes, ni para un sitio que debe verse bien en móvil sin diseñarlo."

**Entradas:** lista de piezas (cada una con su escena, título y número), qué comparten (tipografía, cámara, cortinilla), si cada pieza puede cargarse bajo demanda.

**Flujo:** brief → índice (`lista-indice-proyectos`, títulos a 12.5vw) → cambio entre mundos (`cambio-de-mundo-3d`) → cortina (`cover-wipe-bloque-blanco`, 0.8 s `cubic-bezier(.6,.1,.1,1)` en p5aholic) → cursor (`cursor-custom`, `cursor-blend-difference`, `boton-magnetico`) → UI que se oculta (`ui-autoocultable-por-inactividad`) → **versión móvil real** (no `bloqueo-movil-aviso`) → calidad.

**Referencias:** `receta.md` ← `patrones.md` §18 E + §16 de `p5aholic-experiments.md`; `cursor.md` ← `movimiento-y-scroll.md` §5; `carga-por-pieza.md` ← nuevo (investigar, §4).

**Decisiones por defecto:** stack medio-pesado con **carga dinámica por pieza** (cada experimento en su chunk); scroll virtual propio con suavizado `1 − e^(−k·dt)`; entrada por teclado, rueda y touch (p5aholic solo `wheel`); fuentes libres por definir (los análisis no proponen alternativas para las tres de p5aholic; ver §4); paleta monocroma.

**Checklist:** cada pieza en su bundle · teclado y touch · móvil con versión degradada (no bloqueo) · cursor solo bajo `(hover:hover) and (pointer:fine)` · cortinillas respetan reduced-motion · lista con enlaces reales (`<a>`) para SEO.

**Riesgos:** p5aholic bloquea móvil y Safari por completo (anti-patrón #13); 34 experimentos en el bundle principal; preloader con temporizador de 1 s que no mide carga; scroll solo con `wheel`. Skill de **menor demanda probable** y con más antipatrones que ejemplos a seguir.

---

### 2.6 `sitio-mundo-explorable`

**Cubre:** receta G (Summer Afternoon, SBS Storyline). Mundo que se explora arrastrando, no scrolleando. Ambición 5.

**Descripción propuesta:** "Construye un mundo web explorable (drag, cámara perezosa, secretos por proximidad) con look ilustrado 'cozy' o collage 2.5D. Úsala cuando el usuario diga 'experiencia tipo videojuego en la web', 'mundo para explorar arrastrando', 'escena low-poly cálida', 'historia interactiva con cámara', 'como Summer Afternoon o SBS Storyline'. No la uses si el contenido es largo y textual, ni si el scroll es el eje."

**Entradas:** mundo y reglas (qué se descubre, dónde), look (toon con LUT o planos 2.5D), assets (modelos, texturas, audio), contenido textual por punto de interés.

**Flujo:** brief → cámara (`camara-perezosa-tercera-persona` o `drag-para-explorar` con inercia de muelle 200/40 en SBS) → look (`rampas-toon-lut`, `lut-3d-grading`, `niebla-hsv-atmosferica`, o planos con `shader-displacement-imagen`) → puntos de interés (`secretos-por-proximidad`, `hitbox-raycast-dom-3d`) → intro con reveal de escena (máscara de luminancia, Summer Afternoon) → sonido con gate → **controles como `<button>` reales** y alternativa textual → calidad.

**Referencias:** `receta.md` ← `patrones.md` §18 G; §16 de `summer-afternoon.md` y `sbs-storyline.md`; `look-toon.md` ← `webgl-3d-y-shaders.md` T03; `degradacion.md` ← `webgl-3d-y-shaders.md` §5.

**Decisiones por defecto:** three moderno + framework mínimo propio o R3F reciente (SBS usa r3f 4.2.17/three r116, no copiar); DPR adaptativo ≤ 1.5 (Summer Afternoon); texturas progresivas; KTX2/Basis en workers; paleta "Papel suave" (`#FFFDF8`, subiendo el texto de `#8D8981` a `#4A4640` (fg) y `#6B675F` (muted) por contraste) o monocroma con acento rojo (SBS `#AD0000`).

**Checklist:** controles `<button>` · versión alterna con el contenido en texto · contraste ≥ 4.5:1 en UI de papel · `Unsupported` con mensaje y fallback · audio con gate · no sacar tres versiones de la misma textura.

**Riesgos:** SBS con 0 headings y controles no operables con teclado; Summer Afternoon con contraste 2.7–3.1:1, 6 MB de PNG/JPG y texturas triplicadas, fuente de 957 KB sin subset; stack envejecido en SBS; estados de gestos en móvil sin verificar. Pipeline de assets caro (43 shaders propios en Summer Afternoon).

---

### 2.7 `sitio-lanzamiento-cinematico`

**Cubre:** receta H (Oryzo). Lanzamiento de producto con keynote, todo scrubbeado por scroll. Ambición 5 (con variante 3).

**Descripción propuesta:** "Construye una landing de lanzamiento de producto cinematográfica, con secciones fijas que avanzan con el scroll, texto que entra letra por letra con blur y una escena 3D del producto. Úsala cuando el usuario diga 'landing de producto estilo keynote', 'presentación del producto con scroll', 'texto que entra por letras', 'producto 3D con cámara animada', 'como Oryzo'. No la uses sin producto visualizable ni sin pipeline de assets (usa `sitio-landing-sobria`)."

**Entradas:** producto (modelo 3D, fotos o render), guion en 5–8 beats, paleta de marca, preloader que haga match-cut con el hero.

**Flujo:** brief → guion en beats con `seccion-pinned-scrub` (escenarios `position:fixed`, reversibles) → preloader `preloader-logo-reveal` con match-cut → texto `reveal-letras-stagger` (chars con blur a nitidez, `expoOut`) → escena `escena-3d-scroll-driven` con animación de cámara horneada → hover `hover-texto-rueda` → unidad fluida `sistema-unidad-pantalla-fluida` → look (`postprocesado-bloom-bokeh`) → calidad (variante `lite` obligatoria).

**Referencias:** `receta.md` ← `patrones.md` §18 H + §16 de `oryzo.md`; `scrub.md` ← `movimiento-y-scroll.md` §2.6, §3.4; `texto-3d.md` ← `webgl-3d-y-shaders.md` T10; `pipeline.md` ← `oryzo.md` §7 y §12.

**Decisiones por defecto:** stack medio-pesado (Astro + three.js + GSAP SplitText + Lenis); scroll con `lerp ≈ .18` en Lenis o suavizado `1 − e^(−12·dt)` (Oryzo); paleta "Cálido de producto" (`#100904`/`#FFEDD7`/`#DC5000`); `Halyard Display`-like → `Inter Tight` / `Instrument Serif`; rem líquido con piso (Oryzo baja demasiado a 768 px).

**Checklist:** `lite` sin blur/bloom · `aria-label` en el contenedor y `aria-hidden` en las letras (Oryzo lo hace bien) · menú móvil con `<button>` · zoom permitido · splats solo si hay pipeline (`gaussian-splats-escena`) · `filter:none` en móvil (Oryzo) · medir FPS en iGPU.

**Riesgos:** ≈12 fps en HD 620 (Oryzo); bundle 1.1 MB con 99 shaders propios (no replicar sin necesidad); zoom bloqueado y menú móvil sin `<button>` (Oryzo); `producto-falso-con-gramatica-real`: no inventar claims ni imitar la voz de una marca real; fallback accidental de Arial en `button/input` (Oryzo).

---

### 2.8 `bloque-tokens-diseno`

**Descripción propuesta:** "Genera el sistema de tokens (color por roles, tipografía fluida, grid 12/8/4, espaciado, easings y duraciones) a partir de la dirección de arte del brief. Úsala cuando el usuario diga 'define los tokens', 'sistema de diseño del sitio', 'escala tipográfica fluida', 'paleta con roles', 'grid de 12 columnas', 'tokens de motion'. No la uses para elegir estilo visual desde cero (eso es `sitio-awwwards` o `ui-ux-pro-max`)."

**Entradas:** arquetipo de paleta, acento, 1–2 familias, idiomas, si hay tema oscuro y/o `data-theme` por sección.

**Flujo:** 1) paleta por **roles** (`bg`, `fg`, `muted`, `surface`, `line`, `accent`) validando contraste ≥ 4.5:1; 2) tipografía: elegir par, `clamp()` fluido con piso (cuerpo ≥ 15/14 px), un "micro" en mayúsculas de 11–12 px; 3) grid 12/8/4 con variables; 4) espaciado base 4 px + saltos fluidos; 5) tokens de motion (4 curvas, 5 duraciones) con versión `reduced`; 6) capa de grano separada; 7) emitir `tokens.css` (+ JSON si hay JS).

**Referencias:** `tokens-base.css` ← `tipografia-color-y-layout.md` §6.7; `paletas-arquetipo.md` ← §6.6 (Editorial claro, Cinematográfico oscuro, Oscuro neutro, Cálido de producto, Papel suave, Carbón + lima, Azul profundo, Corporativo); `familias.md` ← §6.5; `escala-tipografica.md` ← §3 y §6.4; `motion-tokens.css` ← `movimiento-y-scroll.md` §8.6 (curvas `.215,.61,.355,1` / `.16,1,.3,1` / `.87,0,.13,1` / `.34,1.56,.64,1`; duraciones .18 / .4 / 1 / .5 / 2 s); `jp-y-cjk.md` ← §3.4, patrones `texto-japones-cortes-por-frase`.

**Decisiones por defecto:** breakpoints 700 / 1024 / 1440 px; margen 40/20/20 px; gutter 20/20/10 px; `--measure` 640 px; display `clamp(2.5rem, 7.6vw, 11rem)`; dos familias y tres pesos como máximo; un acento por pantalla <5 % del área; temas por sección con `data-theme` y transición de fondo de .3 s (Locomotive).

**Checklist:** la de `tipografia-color-y-layout.md` §6.8 (≤2 familias y 3 pesos; display/h1/cuerpo separados ≥×2.5; cuerpo ≥15/14 px; titulares de 2–7 palabras; acento <5 %; grano en capa aparte; ≥40 % de aire en secciones de impacto; fuentes CJK con subset).

**Riesgos:** los `clamp()` son propuestas, deben validarse a 360, 768, 1024, 1440 y 1920 px (`tipografia-color-y-layout.md` §7); las fuentes de pago de los sitios (Helvetica Now, PP Mori, Saol Display, Neue Montreal…) no deben usarse sin licencia, hay que dar la alternativa libre; títulos como imagen (Homunculus) exigen texto alternativo.

---

### 2.9 `bloque-scroll`

**Descripción propuesta:** "Elige e implementa el sistema de scroll: nativo, Lenis, scroll virtual con progreso para WebGL, pin y scrub, snap condicional. Úsala cuando el usuario diga 'scroll suave', 'smooth scroll', 'Lenis', 'sección fija que avanza con el scroll', 'scrub', 'parallax', 'scroll horizontal', 'scroll cinematográfico'. No la uses para animaciones sin relación con scroll."

**Entradas:** tipo de sitio, si hay canvas, si hay overlays o listas con scroll propio, si hay transición de página.

**Flujo:** decidir con la tabla de `movimiento-y-scroll.md` §2.2 (nativo / Lenis / virtual propio) → **un solo dueño del scroll** → un solo ticker (`gsap.ticker` + `lenis.raf`) → suavizado independiente del framerate (`lerp-compensado-framerate`: `1 − e^(−k·dt)`) → `--progress` por elemento en CSS o uniforms por capítulo → overlays con `lenis.stop()/start()` y `data-lenis-prevent` → móvil: `scroll-nativo-en-movil` → reduced-motion: scroll nativo.

**Referencias:** `tabla-sistemas.md` ← `movimiento-y-scroll.md` §2.1–§2.3; `recetas.md` ← §2.4 (Lenis + ScrollTrigger + GSAP), §2.5 (telón con `--progress`), §2.6 (scrub con timeline pausada), §2.7 (pila `sticky` con snap); `webgl-scroll.md` ← `webgl-3d-y-shaders.md` §3.3; `patrones-scroll.md` ← `patrones.md` §4 (`smooth-scroll-lenis`, `smooth-scroll-custom`, `scroll-virtual-webgl`, `escena-3d-scroll-driven`, `seccion-pinned-scrub`, `scroll-horizontal-pinned`, `autoscroll-magnet-cinematico`, `scroll-snap-condicional`…).

**Decisiones por defecto:** Lenis con `lerp: 0.1`, `syncTouch: false` (Locomotive), versión fija; ScrollTrigger **solo** si hay pin o scrub (solo Junni y Unseen lo usan de verdad; el resto fueron falsos positivos del análisis); en móvil táctil, nativo.

**Checklist:** un solo ticker · versión de Lenis fijada · teclado, touch y rueda funcionan · foco con scroll programático · `lenis.stop()` en menús · reduced-motion ⇒ nativo · sin recarga al cambiar de breakpoint.

**Riesgos:** scroll solo con `wheel` (p5aholic); recarga al cambiar de breakpoint (Junni, Homunculus); `lerp` por frame que se siente distinto a 120 Hz (Junni, Guillaume, Unseen); dos suavizadores a la vez; verificar la existencia real de ScrollTrigger antes de afirmarla (`stack-tecnico.md` §5, fila 17).

---

### 2.10 `bloque-texto-y-reveals`

**Descripción propuesta:** "Implementa titulares y reveals de texto e imagen: partir por líneas o letras, barajar, máscaras, blur a nitidez, typewriter, títulos gigantes y texto en WebGL con alternativa DOM. Úsala cuando el usuario diga 'animación de texto', 'texto que entra letra por letra', 'reveal de títulos', 'efecto typewriter', 'títulos gigantes', 'revelar imágenes', 'texto japonés/CJK bien cortado'. No la uses para hover de texto (`bloque-hover-y-cursor`)."

**Entradas:** tono (sobrio, lúdico, glitch), longitud de titulares, idioma, si hay split por letra, si el texto vive en DOM o en canvas.

**Flujo:** elegir la técnica con la tabla de `movimiento-y-scroll.md` §3.1 (según motor) → estado inicial en CSS (sin parpadeo; el contenido es visible sin JS) → split con SplitText (GSAP) o equivalente → `aria-label` en el padre y `aria-hidden` en las letras → disparo por `IntersectionObserver` o scrub → reduced-motion: opacidad simple → si el texto va en WebGL (`texto-msdf-3d`, `texto-webgl-ticker`), espejo DOM.

**Referencias:** `tecnicas.md` ← `movimiento-y-scroll.md` §3.1–§3.2; `recetas.md` ← §3.3 (líneas con máscara), §3.4 (chars con blur), §3.5 (cover-wipe CSS), §3.6 (stop-motion), §1.4 (typewriter con pausas por significado); `patrones.md` §5 y §11 (`reveal-letras-stagger`, `reveal-lineas-splittext`, `tipografia-display-gigante`, `tracking-monumental-termination`, `hero-tipografia-que-se-escribe-con-caret`…); `cjk.md` ← `texto-japones-cortes-por-frase`, `texto-furigana-ruby-juego` (Google Caps, Homunculus, Junni).

**Decisiones por defecto:** reveal de ≈1 s con `.16,1,.3,1`; stagger por carácter 15–30 ms **[S]** (Utsubo usa +15 ms/letra en el rodillo); SplitText standalone (gratuito desde GSAP 3.13 según los análisis de Oryzo y Unseen; verificar licencia vigente al construir).

**Checklist:** contenido visible sin JS · `aria-label`/`aria-hidden` · sin saltos de layout al partir · reduced-motion probado · títulos como imagen con `alt` · CJK con cortes por frase.

**Riesgos:** texto por letra sin `aria-label` (Unseen, Junni); títulos de Homunculus como imágenes; Oryzo escribe en 3D con MSDF, costoso; reveals que ocultan contenido a buscadores si dependen de JS.

---

### 2.11 `bloque-hover-y-cursor`

**Descripción propuesta:** "Define los hovers y el cursor del sitio con un solo lenguaje por nivel: subrayado, rodillo de letras, relleno, opacidad en corte, imagen flotante, distorsión, cursor custom o con etiqueta, botón magnético. Úsala cuando el usuario diga 'hover creativo', 'cursor personalizado', 'botón magnético', 'imagen que sigue al mouse en la lista', 'efecto de rodillo en el menú'. No la uses para estados táctiles (se cubren aquí solo como degradación)."

**Entradas:** motor de movimiento, tipo de sitio, si hay lista de proyectos, soporte táctil.

**Flujo:** elegir **un** lenguaje de hover por nivel (`patrones.md` §18, regla 2) → implementarlo bajo `(hover:hover) and (pointer:fine)` → `:focus-visible` equivalente → cursor: preferir el nativo con extras (squeeze, estela) antes que reemplazarlo → degradar en táctil.

**Referencias:** `hovers.md` ← `movimiento-y-scroll.md` §4.1–§4.5; `recetas.md` ← §4.6 (letter roll), §4.7 (shuffle), §4.8 (botón con relleno), §5.3 (squeeze), §5.4 (estela de fotos); `patrones.md` §6 y §7; `responsive-hover.md` ← §9.

**Decisiones por defecto:** micro .18 s, hover .4 s; hover de rueda de letras: 0.5 s, +15 ms/letra, `cubic-bezier(.25,1,.5,1)` (Utsubo); opacidad instantánea (Kokuyo) para sitios sobrios; cursor punto con `mix-blend-mode: difference` (p5aholic); móvil sin cursor.

**Checklist:** mismo lenguaje por nivel · `:focus-visible` presente · `(hover:hover) and (pointer:fine)` · objetivos táctiles ≥ 44–48 px · cursor nunca oculta el nativo sin alternativa.

**Riesgos:** quitar `outline` (Junni, Guillaume, Tao Tajima, Oryzo, Homunculus, p5aholic); mezclar los tres lenguajes de hover; cursor custom costoso con WebGL encima.

---

### 2.12 `bloque-preloader-e-intro`

**Descripción propuesta:** "Diseña el preloader y la intro: texto que se escribe, logo que se revela, barra de progreso real, contador, boot retro, puerta de entrada con audio, dolly de cámara, gate de primer scroll, con modo rápido. Úsala cuando el usuario diga 'preloader', 'pantalla de carga', 'intro animada', 'animación de entrada', 'gate de entrada con sonido'. No la uses si el sitio carga en <1 s y no necesita intro."

**Entradas:** peso real a cargar, si hay shaders por compilar, si hay audio, si se puede saltar.

**Flujo:** elegir la familia con `movimiento-y-scroll.md` §1.2 → atar el progreso a la carga **real** y a la precompilación de shaders → duración mínima y **modo rápido** (reduced-motion, visitas repetidas) → liberar el scroll → entregar el control con una transición con match-cut al hero (Oryzo).

**Referencias:** `familias.md` ← `movimiento-y-scroll.md` §1.1–§1.2; `recetas.md` ← §1.3 (preloader mínimo con cierre real + modo rápido); `patrones.md` §3 (`preloader-barra-progreso`, `preloader-contador`, `preloader-logo-reveal`, `preloader-scramble-texto`, `intro-boot-retro`, `puerta-entrada-audio`, `intro-gate-primer-scroll`, `dolly-entrada-camara`…); `carga-3d.md` ← `webgl-3d-y-shaders.md` §3.4.

**Decisiones por defecto:** progreso real (no temporizador); intro ≤ 3–4 s en la primera visita **[S]**, y saltable; gate de audio solo si el sitio usa audio.

**Checklist:** teclado puede saltar/entrar · no bloquea `overflow` más de lo necesario · modo rápido · reduced-motion lo omite · estados honestos de carga.

**Riesgos:** preloader sin medición real (p5aholic: 1 s fijo); gate sin teclado (Junni, marcado probable); bloqueo de scroll durante intros (Locomotive); intros de 8–11 s en iGPU (Shader, Utsubo).

---

### 2.13 `bloque-transiciones-pagina`

**Descripción propuesta:** "Implementa transiciones entre páginas: cortina o overlay, glitch + cambio de tema, losetas, elemento compartido, transición en WebGL, View Transitions como base progresiva; con canvas, menú y cursor fuera del contenedor del router. Úsala cuando el usuario diga 'transición entre páginas', 'page transition', 'Barba', 'Swup', 'View Transitions', 'sin recargar'. No la uses en sitios de una sola página."

**Entradas:** número de páginas, router actual, si hay canvas persistente, SEO.

**Flujo:** elegir con `movimiento-y-scroll.md` §6.2 (Barba / Swup / Taxi / Highway / Nuxt / View Transitions) → separar lo persistente del contenedor intercambiable → transición con duración corta (≈.5 s; Locomotive 250+250 ms) → restaurar scroll, foco y `title` → degradar sin JS (MPA normal).

**Referencias:** `tabla.md` ← `movimiento-y-scroll.md` §6.1–§6.2; `recetas.md` ← §6.3 (glitch + tema con Barba), §6.4 (losetas con Swup + GSAP), §6.5 (View Transitions); `patrones.md` §8; `stack-tecnico.md` §3.3.

**Decisiones por defecto:** MPA con enlaces reales + router ligero (Swup 4.7 en Junni, Taxi en Utsubo, Barba 2.9.7 en Locomotive); canvas persistente solo en tipos con WebGL; View Transitions como mejora progresiva.

**Checklist:** URLs y `title` correctos · back/forward · foco movido al contenido nuevo · scripts de página se re-inicializan · sin dobles listeners · sin `pointer-events:none` prolongado (Junni ≈2.5 s).

**Riesgos:** estado huérfano al intercambiar el DOM; transiciones que esconden carga lenta; SEO si se reemplaza todo por JS.

---

### 2.14 `bloque-webgl-base`

**Descripción propuesta:** "Arma la base de un canvas WebGL/three.js: canvas fijo persistente, un solo reloj, puente DOM↔3D, DPR y calidad adaptativa, carga con progreso real, compresión de assets, modos full/lite/static y limpieza de contexto. Úsala cuando el usuario diga 'three.js', 'WebGL', 'escena 3D en la web', 'hero con modelo 3D', 'R3F', 'cargar GLB', 'optimizar 3D web', 'fallback para móvil'. No la uses para efectos (`bloque-webgl-look`) ni para 3D falso (usa video o secuencia de frames, T18)."

**Entradas:** assets, tier de dispositivos, si hay React, si hay worker/OffscreenCanvas.

**Flujo:** árbol de `webgl-3d-y-shaders.md` §8 → canvas fijo + DOM encima → loop único con pausa por `visibilitychange` → DPR por tier (`detect-gpu`) → loaders (Draco/Meshopt, KTX2 en workers) + `compileAsync` antes del botón → puente DOM↔3D (`puente-dom-3d-event-bus`, `hitbox-raycast-dom-3d`) → `dispose` y manejo de `webglcontextlost` → modos `full/lite/static` y espejo DOM.

**Referencias:** `arquitectura.md` ← `webgl-3d-y-shaders.md` §3.1–§3.9; `catalogo-T01-T04-T10-T18.md` ← T01 (hero con modelo), T02 (escenas por scroll), T04 (galerías WebGL), T10 (texto), T18 (3D falso), T19 (WebGPU/TSL); `fallbacks.md` ← §5; `presupuestos.md` ← §6; `anti-patrones.md` ← §7; `stack-pesado.md` ← `stack-tecnico.md` §8.3.

**Decisiones por defecto:** DPR ≤ 1.5 móvil / 2 desktop; `antialias:false` con AA en post; pausa con `visibilitychange`; Draco + KTX2; JS total ≤ 2.5 MB sin comprimir **[S]**; versión de three fijada y snippets con nota de API.

**Checklist:** la de `stack-tecnico.md` §9 puntos 11 y 4 + DPR/pausa/contexto perdido + espejo DOM + `compileAsync` + presupuesto por perfil (§6.2 de la síntesis).

**Riesgos:** snippets no ejecutados (validar contra three actual); TSL/WebGPU con pocos ejemplos (Utsubo, Shader); `OffscreenCanvas` + `Comlink` (Utsubo) añade complejidad; costos "Bajo/Medio/Alto" de la síntesis son estimaciones.

---

### 2.15 `bloque-webgl-look`

**Descripción propuesta:** "Aplica el look visual de una escena: postproceso (CRT, barril, aberración, grano, bloom, viñeta), toon por rampas y LUT, luz horneada, fluido interactivo, partículas, distorsión de imágenes y transiciones por shader. Úsala cuando el usuario diga 'efecto CRT', 'grano de película', 'aberración cromática', 'shader de distorsión', 'look cinematográfico', 'toon shading', 'fluido que sigue el mouse', 'transición con shader'. No la uses sin una escena base."

**Entradas:** dirección de arte, presupuesto de GPU, modo (`full/lite`).

**Flujo:** elegir **una familia de look** (CRT retro / cinematográfico / ilustrado toon / papel-collage) → pase final único → máximo 3–4 familias de WebGL a la vez (regla observada: los sitios 5/5 combinan 3–4; los de 2–3/5 ninguna) → versión `lite` que apaga fluido, bloom y reduce partículas.

**Referencias:** `catalogo.md` ← `webgl-3d-y-shaders.md` T03 (iluminación horneada, toon, LUT), T05 (distorsión), T06 (postproceso), T07 (fluido), T08 (partículas), T09 (fondos procedurales), T11 (skinning/VAT), T12 (splats), T13 (GPGPU), T14 (reveals), T15 (LED), T16 (ola radial de tema), T17 (vidrio); `patrones.md` §13.2–§13.5; `snippets-glsl/` ← los de la síntesis, probados.

**Decisiones por defecto:** un `final pass` con CRT-barril + aberración vertical + grano + viñeta si es retro (Shader); bloom + grano si es cinematográfico; LUT 3D + rampas toon si es cozy (Summer Afternoon); grano separado del resto.

**Checklist:** costo medido en iGPU · `lite` sin efectos pesados (Shader: bloom off y grano ×0.65 en móvil) · contraste del texto con el postproceso encendido · ningún efecto que oculte la UI crítica.

**Riesgos:** nombres de chunks de three cambian por versión (T16 y T17 sin validar); el dithering como estilo no aparece en los 14 sitios (genérico); las cifras de Oryzo (`ScreenPaintDistortion` en 0) y Utsubo (DOF sin confirmar) son probables, no medidas.

---

### 2.16 `bloque-componentes-ui`

**Descripción propuesta:** "Construye los componentes de un sitio de escaparate: header, menú overlay, botones y CTAs, listas de proyectos, tarjetas, galerías, case study, footer, cookies, formularios simples, toggles, contadores, marquees, indicadores de scroll. Úsala cuando el usuario diga 'header', 'menú móvil', 'botón con animación', 'footer gigante', 'banner de cookies', 'plantilla de case study', 'toggle de sonido'. No la uses para dashboards, tablas de datos ni formularios largos."

**Entradas:** tipo de sitio, motor de movimiento, idiomas, requisitos legales (cookies).

**Flujo:** por cada componente, consultar la tabla comparativa y la "recomendación accesible" de `componentes.md` → implementarlo con HTML semántico → estados (hover, foco, activo, deshabilitado) → versión móvil → integrar el motor de movimiento.

**Referencias:** `componentes.md` ← la síntesis completa (§1 headers, §2 menús, §3 botones, §4 enlaces, §5 listas, §6 tarjetas, §7 galerías, §8 case study, §9 footers, §10 cookies, §11 formularios, §12 toggles, §13 contadores, §14 marquees, §15 indicadores, §16 singulares, §17 responsive); `patrones.md` §9 y §16; `a11y-componentes.md` ← §19.

**Decisiones por defecto:** `<button>` para acciones y `<a>` para navegación; `<nav>`, `<header>`, `<main>`, `<footer>`; cierre con `Esc` en overlays; foco gestionado; objetivos ≥ 44–48 px.

**Checklist:** `componentes.md` §19 (10 puntos).

**Riesgos:** menú móvil sin `<button>` (Oryzo, Junni); SBS no operable con teclado; los análisis **no** cubren formularios complejos, e-commerce, búsqueda ni tablas (`patrones.md` §21): dejar fuera o apoyarse en `ui-ux-pro-max`.

---

### 2.17 `bloque-sonido`

**Descripción propuesta:** "Añade sonido a un sitio con gate, toggle persistente y mezcla ambiente/UI, incluida la voz audio-reactiva. Úsala cuando el usuario diga 'sonido ambiente', 'audio en mi sitio', 'botón de mute', 'voz que reacciona al audio', 'efectos de sonido al hover'. No la uses si el sitio no necesita audio: solo 5 de 14 referentes lo usan (Utsubo, Unseen, Homunculus, Summer Afternoon, SBS) y Locomotive solo en L.I.S.A."

**Entradas:** archivos de audio con licencia, si el audio es contenido (voz) o ambiente, política de silencio por defecto.

**Flujo:** el audio arranca **tras un gesto** → muteado por defecto salvo gate → toggle con `aria-label` y persistencia → pausar con `visibilitychange` → carga diferida (no precargar 3.1 MB sin gesto).

**Referencias:** `movimiento-y-scroll.md` §7 + receta "audio con gate y toggle"; `patrones.md` §14 (`sonido-ambiente`, `toggle-sonido`, `voz-audio-reactiva`, `puerta-entrada-audio`); `homunculus.md` y `unseen.md` §8.9.

**Decisiones por defecto:** Howler 2.2.x + Web Audio (Utsubo 2.2.4, Homunculus 2.2.3); gate explícito.

**Checklist:** nunca autoplay · toggle visible y accesible · estado persistente · sin descarga previa al gesto.

**Riesgos:** licencias de audio no documentadas en los análisis; peso (Summer Afternoon 3.1 MB precargados); usuarios en entornos silenciosos.

---

### 2.18 `bloque-calidad-a11y-rendimiento`

**Descripción propuesta:** "Puerta de salida de cualquier sitio de escaparate: revisa accesibilidad, `prefers-reduced-motion`, modos de degradación, pesos, caché, SEO, responsive y capturas en 360/768/1024/1440/1920 px. Úsala cuando el usuario diga 'revisa el sitio antes de entregar', 'auditoría de accesibilidad y rendimiento', 'por qué va lento', 'checklist de calidad', 'prueba en móvil', o como último paso de cualquier skill `sitio-*`. No sustituye una auditoría legal."

**Entradas:** URL local o build, tipo y ambición del brief, presupuesto escrito.

**Flujo:** 1) leer el brief; 2) revisar la lista de "errores comunes" (17 filas de `stack-tecnico.md` §5); 3) forzar `prefers-reduced-motion` y los modos `lite`/`static`; 4) medir peso y requests contra el presupuesto; 5) revisar semántica, foco, zoom, contraste, `aria` en texto partido; 6) SEO (`title`/description por ruta, canonical, OG/Twitter, JSON-LD, sitemap, `lang`); 7) capturas por breakpoint y en `lite`; 8) informe con hallazgos accionables.

**Referencias:** `errores-comunes.md` ← `stack-tecnico.md` §5; `a11y-seo.md` ← §6; `reduced-motion.md` ← §7 (patrón recomendado); `checklist-global.md` ← §9 + `componentes.md` §19 + `movimiento-y-scroll.md` §11 + `tipografia-color-y-layout.md` §6.8; `presupuestos.md` ← `webgl-3d-y-shaders.md` §6; `scripts/` (por construir): contraste, peso por tipo, detección de `user-scalable=no`, de `outline:0`, de `?v=`/`Date.now()`, de `<h1>`.

**Decisiones por defecto:** lo que pasa en "error común nº1": reduced-motion se implementa desde el día 1; presupuesto de peso por perfil (§6.2 de la síntesis **[S]**).

**Checklist:** (resumen) reduced-motion · zoom · foco visible · `<button>` reales · `<h1>` y landmarks · copy en DOM · videos con `preload="none"` y variante móvil · hashes de contenido · tope de DPR y pausa · contraste ≥ 4.5:1 · SEO completo · sin restos de debug (Tweakpane, `faflse`) · capturas.

**Riesgos:** Core Web Vitals no medidos en ningún análisis (LCP/INP/CLS); presupuestos **[S]** sin validar con proyecto real; no sustituye pruebas con lector de pantalla y dispositivos reales.

---

### 2.19 `bloque-stack-y-arranque`

**Descripción propuesta:** "Elige y arranca el stack de un sitio de escaparate: ligero (HTML + CSS + GSAP + Lenis), medio (Astro/Nuxt/Next + GSAP + Lenis + router) o pesado (medio + three/R3F + canvas persistente), con estructura de carpetas, `motion-pref.js` y presupuesto. Úsala cuando el usuario diga 'qué stack uso', 'arranca el proyecto', 'scaffold del sitio', 'Astro o Next para esto', 'configura GSAP y Lenis'. No la uses para migrar un proyecto existente."

**Entradas:** brief, framework del equipo, CMS, hosting.

**Flujo:** `stack-tecnico.md` §8.0 (tabla de decisión) → crear estructura → fijar versiones → instalar `motion-pref.js`, `tokens.css`, `scroll.js` → medir línea base.

**Referencias:** `ligero.md`, `medio.md`, `pesado.md` ← `stack-tecnico.md` §8.1–§8.3 (estructuras, presupuestos, snippets de Lenis+ticker y de loop con pausa/DPR); `librerias-por-capa.md` ← §3; `motion-pref.js` ← §7; `assets/` (por construir): starters ejecutables de los tres stacks.

**Decisiones por defecto:** Astro como medio por defecto (Utsubo, Junni, Oryzo); Next + R3F + Zustand si ya hay React (Shader); GSAP core + SplitText, ScrollTrigger solo si hay pin/scrub; Lenis versión fija; CMS: microCMS/Prismic o archivos Markdown/JSON; canvas, menú, cursor y grano **fuera** del contenedor del router.

**Checklist:** `stack-tecnico.md` §9 (13 puntos).

**Riesgos:** los presupuestos son recomendaciones propias a validar con la primera medición real; versiones de los referentes son antiguas (three r86–r186, GSAP 1.19–3.15): no fijar por imitación, fijar por compatibilidad.

---

## 3. Prioridad sugerida de construcción

Criterios: (a) cuánta evidencia ya está en las síntesis (menos trabajo de investigación), (b) cuántas otras skills dependen de ella, (c) frecuencia probable de uso (landing, portafolio y estudio son pedidos más comunes que un mundo explorable; **suposición a confirmar con el usuario**), (d) riesgo de dejar sin cubrir la brecha de accesibilidad.

Tamaño S/M/L es estimación propia **[S]** (S ≈ medio día, M ≈ 1–2 días, L ≈ 3+ días de trabajo con pruebas).

| Fase | Skill | Por qué en este orden | Tamaño |
|---|---|---|---|
| 0 · Cimientos | `bloque-calidad-a11y-rendimiento` | Todas la invocan; la brecha de reduced-motion y accesibilidad es la más repetida; el material ya está listo (§5–§7 de `stack-tecnico.md`) | M |
| 0 | `bloque-tokens-diseno` | Casi todo depende de los tokens; ya hay snippet CSS y 8 paletas | S |
| 0 | `sitio-awwwards` (orquestador) | Sin él las demás no se combinan; es corto (flujo + referencias) | M |
| 0 | `bloque-stack-y-arranque` | Evita arrancar con el stack equivocado; los tres stacks están descritos | M (con starters: L) |
| 1 · Lo más pedido, casi todo DOM + GSAP | `bloque-scroll`, `bloque-texto-y-reveals`, `bloque-hover-y-cursor`, `bloque-preloader-e-intro`, `bloque-componentes-ui` | Cubren el 80 % del movimiento de los tipos 1, 2 y 4 sin necesitar WebGL | M cada una |
| 1 | `sitio-landing-sobria` | Es la más simple (ambición 2–3) y sirve de **piloto de la arquitectura** de tipo → bloque | M |
| 1 | `sitio-estudio-agencia` | Receta B tiene la mayor cobertura de bloques (12) | M |
| 1 | `sitio-portafolio-creativo` | Alta demanda; mezcla DOM y un poco de WebGL, buena transición a la fase 2 | L |
| 2 · WebGL | `bloque-transiciones-pagina` | Necesaria para estudio y para 3D con canvas persistente | M |
| 2 | `bloque-webgl-base` | Base de todos los tipos 3D; presupuestos y fallbacks ya están | L |
| 2 | `bloque-webgl-look` | Depende de la base; muchos snippets sin validar | L |
| 2 | `sitio-experiencia-3d` | Alto impacto pero alto riesgo; construirla cuando la base esté probada | L |
| 2 | `sitio-lanzamiento-cinematico` | Reutiliza scrub + texto + WebGL | L |
| 3 · Nicho | `bloque-sonido` | Pequeña, independiente; solo 5 de 14 sitios la usan | S |
| 3 | `sitio-laboratorio-galeria` | Menor demanda probable; falta resolver móvil y carga por pieza | M |
| 3 | `sitio-mundo-explorable` | Pipeline de assets caro, pocos ejemplos recientes (SBS y Summer Afternoon usan stacks viejos) | L |

**Método para construir cada skill** (propuesta): 1) escribir `SKILL.md` + referencias derivadas de las síntesis; 2) escribir 3 prompts de prueba por skill (con y sin contexto de repo); 3) correrlos con y sin la skill y comparar con `anthropic-skills:skill-creator`; 4) validar los snippets en un proyecto real con versiones fijadas; 5) ajustar la `description` hasta que se dispare en los casos correctos y no en los de `diseno` o `taste-skill`.

**Hito de validación:** tras la fase 1, construir **una landing real** (ambición 3) y **un sitio de estudio** (ambición 4) con las skills, medirlos (peso, LCP, reduced-motion, capturas) y volver a ajustar los presupuestos **[S]** antes de invertir en la fase 2.

---

## 4. Qué falta investigar o capturar

Prioridad: **A** bloquea la construcción de una skill; **B** mejora mucho la calidad; **C** deseable.

### 4.1 Huecos declarados en los propios análisis

| # | Hueco | Qué hacer | Bloquea | Prio |
|---|---|---|---|---|
| 1 | **Core Web Vitals reales (LCP/INP/CLS)** no medidos en ningún sitio; los pesos vienen de capturas headless en condiciones distintas (algunas en GPU Intel HD 620) | Medir los 14 con Lighthouse/WebPageTest y en dispositivo real (gama media y alta, 4G) | calidad, stack, webgl-base (presupuestos) | A |
| 2 | **Móvil sub-representado**: gestos táctiles sin verificar (Shader, Homunculus, Oryzo, Junni); inspección móvil de Homunculus falló; GGouessan con comportamiento anómalo (scroll suave activo y footer sobre hero en emulación móvil, sin causa explicada) | Capturar los 14 en móvil real (iOS Safari y Android Chrome), con touch, y documentar qué se degrada | scroll, hover, todos los tipos | A |
| 3 | **Snippets no ejecutados** en las síntesis (T16, T17 y otros dependen del nombre de chunks de three por versión) | Crear un repo de pruebas por receta con versiones fijadas (three, GSAP, Lenis) y validarlos; sustituir los que fallen | webgl-look, webgl-base, scroll | A |
| 4 | **Datos `[P]` / `[NV]` sin confirmar**: DOF de Utsubo, `three-blocks`, `ScreenPaintDistortion` de Oryzo, contenido del menú móvil de Shader, `/works` móvil y `/recruit` de Junni, `/about` y `/contact` de Utsubo, banner de cookies de Google Caps, hosting probable de varios | Re-capturar o marcar como no verificables en las referencias; no convertirlos en reglas | catálogo, tipos 3D | B |
| 5 | **Cabeceras HTTP, `hreflang`, consola** de Homunculus, Unseen, SBS, Kokuyo y Tao Tajima no medidos | Capturar y completar `a11y-seo.md` | calidad | B |
| 6 | **Falsos positivos de detección de stack** (ScrollTrigger, Barba, jQuery, WebAudio, Contentful) | Verificar con `registerPlugin` / `ScrollTrigger.create` antes de afirmar; ya hay regla en `stack-tecnico.md` §5 fila 17 | catálogo | B |

### 4.2 Tipos de sitio que el catálogo no cubre

| # | Hueco | Qué hacer | Prio |
|---|---|---|---|
| 7 | **Formularios complejos, e-commerce/checkout, búsqueda, autenticación, tablas, dashboards, gráficas** (`patrones.md` §21 y `taste-skill` §13 los declaran fuera) | Decidir si se cubren con otra fuente (`ui-ux-pro-max`, sistemas de diseño de `taste-skill`) o si se amplía la muestra | A para el alcance; B para el contenido |
| 8 | **Muestra de 14, sesgada a escritorio con GPU decente y a EN/JA** | Analizar 6–10 sitios más: SaaS/producto con interfaz, e-commerce premiado, editorial/blog largo, sitio con CMS visible, sitios en español y sitios móvil-primero | B |
| 9 | **Voz y copy en español** (LATAM): los 14 son EN/JA/FR/SV; `voz-y-copy.md` no tendría ejemplos en español | Capturar 4–6 sitios hispanos o redactar guía propia a partir de los principios (titulares 2–7 palabras, tono único) | B |
| 10 | **Internacionalización**: `hreflang`, CJK (ya hay base japonesa), RTL | Medir y documentar; decidir si se incluye RTL | C |
| 11 | **Rúbrica de evaluación** del "nivel Awwwards": los análisis describen sitios, no los criterios de los jurados | Investigar la rúbrica pública de los premios y mapearla a una checklist de evaluación propia (diseño, usabilidad, creatividad, contenido) | B |

### 4.3 Material que hay que crear (no existe todavía)

| # | Qué | Para qué skill | Prio |
|---|---|---|---|
| 12 | **Starters ejecutables** de los tres stacks (ligero, medio, pesado) con `motion-pref.js`, `tokens.css`, Lenis + ticker | `bloque-stack-y-arranque` | A |
| 13 | **Scripts de verificación** (contraste, peso por tipo de recurso, `user-scalable`, `outline:0`, caché rota, `<h1>`/landmarks, capturas por breakpoint) | `bloque-calidad…` | A |
| 14 | **Mini-biblioteca de assets originales con licencia**: `noise.png`, un GLB de prueba con Draco/KTX2, una LUT, un video de ejemplo, fuentes libres con subset | webgl, texto, tokens | B |
| 15 | **Alternativas libres a las fuentes de pago** de cada sitio (Helvetica Now, PP Mori, PP Locomotive New, Saol Display, Neue Montreal, Neue Machina, Aventa/Arges/Oroban de p5aholic: esta última sin alternativa propuesta en los análisis) y **revisión de licencias** (Adobe Fonts, GSAP SplitText, Rive, Lottie) | tokens | B |
| 16 | **Casos de prueba (prompts) por skill** y una rúbrica de comparación con/sin skill | todas | A |
| 17 | **Dirección de arte propia**: guía de cómo derivar una identidad original a partir de un principio (por ejemplo "papelería hecha UI" de Kokuyo, "película de oficina 1984" de Shader) sin clonar la firma de un sitio | `sitio-awwwards` | B |
| 18 | **Política de honestidad** para `producto-falso-con-gramatica-real` (Oryzo, Google Caps): cuándo es parodia/ficción clara y cuándo puede inducir a engaño | landing, lanzamiento | B |

### 4.4 Decisiones del usuario antes de construir

1. **Stack por defecto**: ¿GSAP + Lenis + three vanilla (lo que usan los referentes) o stack React con Motion (lo que ya tiene instalado en `motion` y `diseno1.1`)? La propuesta es "vanilla/Astro por defecto, React + Motion cuando el proyecto ya sea React".
2. **Qué hacer con el "fondo 3D obligatorio" de `diseno`** cuando se combine con `sitio-*` (ver §1.4).
3. **Dónde viven las skills** (`~/.claude/skills/`, un plugin o un repo con `skills/`) y si se quiere portar las fichas al `blocks/` de `taste-skill`.
4. **Alcance**: ¿se incluyen formularios, e-commerce y dashboards o se declaran fuera del alcance de esta familia?
5. **Idioma de las skills y de los comentarios del código** (propuesta: skills en español, código en inglés, términos técnicos estándar sin traducir).
6. **Revisar el contenido real de `diseno`, `diseno1.1`, `taste-skill` y `ui-ux-pro-max`** para evitar solapes finos: este mapa se apoyó en descripciones e índices, no en una auditoría completa.

### 4.5 Ideas de skills futuras (no propuestas aún por falta de evidencia)

- `bloque-shaders-recetario`: biblioteca de GLSL/TSL validada (hoy son snippets sin ejecutar).
- `bloque-contenido-cms`: modelado de contenido para estudio/portafolio (Prismic, microCMS, Markdown); los análisis solo registran qué CMS usa cada sitio.
- `bloque-case-study-redaccion`: cómo escribir el contenido de un case study; los análisis cubren la plantilla visual, no la redacción.
