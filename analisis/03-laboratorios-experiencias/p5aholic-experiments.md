# p5aholic — Experiments (Keita Yamada) — Análisis de diseño "del esqueleto a la piel"

> **URL:** https://experiments.p5aholic.me/ · **Fecha de captura:** 2026-12-10 · **Categoría:** laboratorio-experimental (secundaria: portafolio-personal / archivo-coleccion) · **Páginas analizadas:** `/` (home), `/about/`, `/day/034/` (completa), `/day/033/`, `/day/016/`, `/day/001/` (frames/sondeos de UI) · **Método:** Chrome 157 headless con GPU real, desktop 1440×900 (más 1920×1080) y móvil Pixel 7 412×915; DOM, CSS computado, `all.css`, bundles JS (`assets/js/*`), shaders compilados en runtime, 84 capturas y 6 sondeos interactivos (`probes/*`). Rutas de evidencia relativas a `captures/p5aholic-experiments/` (evidencia cruda no distribuida; solo capturas en `referencias/capturas/p5aholic-experiments/`) (abreviadas `cap/`).
>
> Convención de confianza: **[C]** confirmado en código/CSS/captura · **[P]** probable (deducido) · **[NV]** no verificado.
> Este documento fusiona los borradores A (estructura y piel) y B (movimiento y tecnología) tras una verificación adversarial; las correcciones están listadas en la sección 17.

---

## 0. Ficha rápida

| Campo | Valor |
|---|---|
| **Qué es** | "Web Graphic Experiments": archivo-póster de **34 experimentos de diseño gráfico generativo en WebGL** (DAY001 "Beginning", 19-jul-2018 → DAY034 "Noise Addict", 24-ene-2021). Una home de pantalla única con un índice gigante de títulos sobre una escena three.js, y 34 visores a pantalla completa. SPA Nuxt 2 generada estáticamente, build del 31-ene-2022. |
| **A quién va dirigido** | Comunidad de creative coding y WebGL, estudios/agencias que buscan perfiles creative developer, y el propio autor (laboratorio personal: "mejorar mis habilidades de código y sentido del arte"). Sin CTA comercial, sin contacto, sin formulario; la única salida es Twitter/X. |
| **Autor / estudio** | Keita Yamada (@P5_keita, "p5aholic"), desarrollador front-end japonés; side project personal. |
| **Categoría** | `laboratorio-experimental` |
| **Firma visual** | Índice-póster de 34 títulos ultra condensados a 12.5vw sobre un paisaje 3D monocromo de letras extruidas "WEB / GRAPHIC / EXPERIMENTS", con cortinillas blancas rectangulares y un cursor punto en `mix-blend-mode: difference`. |
| **Stack** | Nuxt 2 (Vue 2 + Vuex, `nuxt generate`), three.js r136 (WebGL2, dos canvas), GSAP 3.9.1 core + CustomEase (sin ScrollTrigger), scroll virtual propio (sin Lenis), ticker rAF propio, `simplex-noise`, `ua-parser-js`, Tweakpane 3.0.7 (inactivo). CSS con vw/vh puro, sin librerías de UI. Hosting estático (Firebase Hosting + Fastly: probable). |
| **Tipografías** | **Aventa** Regular (UI, geométrica), **Arges Condensed Black** (Blaze Type; títulos del índice), **Oroban Masuria Italic** (Adèle Type Foundry; números). Los tres woff2 self-hosted, `font-display: swap`. |
| **Paleta (HEX)** | #0F0F0F fondo · #FFFFFF texto/UI/cortinillas/cursor · #5A5A5A "front" de la escena · #101010→#636363 duotono de tarjetas · 7 temas opcionales (back): #0F0F0F, #646464, #050D19, #A3B1BF, #BFA3AA, #F00A0A, #0A0AF0. |
| **Firma de movimiento** | Cortinilla blanca por bloque de texto (`cover-wrap`, 0.8 s, `cubic-bezier(.6,.1,.1,1)`), scroll virtual con inercia exponencial (alpha 10, wheel ±500), cursor punto que crece ×2.5/×3.5, barrido en Z del título 3D de 3.2 s con CustomEase "easeOut", tira de miniaturas sincronizada al scroll. |
| **Páginas analizadas** | Home, About, Day 034 completo (+ UI de Days 001/016/033). 36 rutas en total (`/`, `/about`, 34 × `/day/NNN`). |
| **Complejidad de réplica** | **4/5.** La home (UI + título 3D + tira + cursor + temas) es un 3/5 reproducible en 1–2 días con three.js + CSS; lo que sube la nota a 4 son los **34 experimentos** (shaders propios, ruido simplex, render-targets MSAA) que son piezas de arte individuales, y el cuidado de calibración vw/vh. Sin librerías de scroll ni de animación pesadas. |

---

## 1. Concepto, dirección de arte y voz

### 1.1 Qué es y cómo se cuenta
- Un **diario visual numerado**: cada experimento es un "día" (DAY001…DAY034) con fecha. El índice se lista en **orden cronológico inverso** (34 arriba → 01 abajo) con números de 2 dígitos **[C]** (`cap/assets/js/45__nuxt_c17cb55.js`: datos embebidos con `title, dayNumber, theme, thumbnailSrc, date`; template `padStart(2,"0")`).
- Autoría explícita en el H1 ("by keita yamada") y el handle vertical "@P5_keita" **[C]** (`outline-full.txt`).
- Objetivo: **demostración de oficio y marca personal**. No hay formularios, ni banner de cookies, ni analítica (único host de red: `experiments.p5aholic.me`, `network.json → hosts`) **[C]**.

### 1.2 Personalidad
- **Nocturna, introspectiva, de galería**: fondo #0F0F0F, todo en blanco, títulos emocionales en inglés ("Madness", "Insomnia", "Losing Control", "Black Out", "Corpses") con guiños de programador ("Keep Coding", "This Data is Corrupted", "Deprecated", "Hello Friend", "Zero To One") **[C]**.
- **Monumental pero silenciosa**: la mitad derecha es un índice a 180 px; la izquierda, un enunciado sobrio. Cero ornamento, cero iconografía, cero color salvo el que el usuario elige **[C]** (`shots/desktop-hero.jpg`).
- **Lúdica para el explorador**: 7 temas que recolorean todo el mundo 3D, cursor que invierte colores, botones de color magnéticos **[C]**.

### 1.3 Referencias estéticas (lectura del diseñador)
1. **Póster tipográfico**: grotesca *black condensed* en mayúsculas a 12.5vw, interlineado 1, filas casi sin aire (≈28 px de luz entre filas de 151 px de alto) **[C]**.
2. **Estilo suizo con retícula modular de 60×60** (overlay `#Grid` oculto en producción): márgenes, bandas y paddings son múltiplos de 1.6667vw/vh **[C]** (`all.css`).
3. **Tres voces tipográficas**: geométrica regular (enunciado) + grotesca negra condensada (índice) + **serif itálica de alto contraste** solo para números, como folios de catálogo **[C]**.
4. **Tipografía como arquitectura**: "WEB / GRAPHIC / EXPERIMENTS" en una sans *hairline* extruida como muros y vista en proyección **ortográfica oblicua** (cámara `OrthographicCamera`; el borrador A decía "perspectiva", incorrecto) **[C]**.
5. **Minimalismo japonés / restricción monocroma**: una tinta, un fondo, miniaturas en grisalla re-teñidas con duotono **[C]**.
6. **Glitch / arte digital** dentro de los experimentos (cortes horizontales en filas de texto, aberración cromática, blobs iridiscentes) **[C]** (`shots/inner2-top.jpg`, `probes/daypages/*.jpg`).

### 1.4 Qué lo hace memorable (firma)
1. **El índice-póster**: 34 títulos ultra condensados con número itálico volado arriba a la derecha; al hover el título pasa a **contorno fantasma** (stroke 1.5 px al 35 %) **[C]** (`probes/m-hover/hover-title-03.jpg`).
2. **Paisaje tipográfico 3D** detrás del índice, con tarjetas de las miniaturas ondulando como papel y teñidas en duotono con los colores del tema **[C]**.
3. **El bloque blanco como motivo de marca**: textos entran/salen tapados por rectángulos blancos (cover-wipe); es el mismo gesto del logo OG (palabras justificadas con barras blancas) y del favicon (3 barras escalonadas) **[C/P]** (`extra/og-image.png`, `extra/favicon.png`).
4. **Temas que repintan el mundo WebGL** sin tocar la UI (que sigue blanca) **[C]**.
5. **Visor de experimento a pantalla completa** con un "chrome" mínimo (fecha + navegación) que se esconde a los 2 s y se mezcla en `difference` con la obra **[C]**.

### 1.5 Voz y copy
- Idioma **solo inglés** (`lang="en-US"`), sencillo, con giros de hablante no nativo. El HTML está en minúsculas/oración y el CSS pasa a MAYÚSCULAS (`text-transform: uppercase`), excepto el link "More info…" y el handle **[C]**.
- Longitudes: titulares de 1–5 palabras; el about son 4 oraciones de 2 líneas cada una.
- Ejemplos reales (citas breves): H1 "A collection of / web graphic experiments / by keita yamada"; link "More info about this project"; about abre con "I'm Japanese Web Front-End Developer…"; navegación "← BACK", "← INDEX", "PREV", "NEXT"; fecha "DAY034 January 24, 2021"; avisos "This site is not viewable on mobile devices."; preloader "LOADING".
- Erratas del dato (no replicar): Day 021 con fecha "Janulary 1, 2019"; Day 022 (8-sep-2019) con fecha posterior a Day 023 (29-may-2019); el título 024 usa **‘** (U+2018) en lugar de ’ **[C]** (datos embebidos).
- No hay CTA comercial: los únicos "verbos" son navegar.

---

## 2. Arquitectura de información y navegación

### 2.1 Tipo de sitio
- **SPA multi-ruta de pantalla única** (Nuxt 2 static generate): cada ruta tiene HTML pre-renderizado (indexable sin JS), la navegación interna es cliente. `.siteWrap` es `position: fixed; 100vw×100vh; overflow: hidden` y **no hay scroll de documento** (`hero.json → base.doc.scrollHeight = 900`, `scrollY = 0`) **[C]**.
- El único "scroll" es **virtual**: la rueda mueve con `translate3d` la lista `.works` (ver 8.2) **[C]**.
- **Capas WebGL persistentes** entre rutas: `#BackCanvas` (home/about) y `#MainCanvas` (days) **[C]**.

### 2.2 Mapa del sitio **[C]** (`links.json`, `assets/js/3_1643609374_manifest.js`)
```
/                       Índice (home): enunciado + lista de 34 experimentos (más reciente arriba)
/about/                 Manifiesto (4 párrafos en escalera) + "← BACK"
/day/001/ … /day/034/   34 visores de experimento a pantalla completa (fecha + ← INDEX / PREV / NEXT)
externo: https://twitter.com/P5_keita  (target=_blank, rel=noopener)
```
- 36 rutas en el manifest. `sitemap.xml` y `robots.txt` **no existen**: el servidor devuelve el HTML de la SPA con 200 (soft-404) **[C]** (`extra/sitemap.xml` y `extra/robots.txt` son `raw.html`).

### 2.3 Navegación (no hay header, menú ni footer)
- Home → About: link de texto "More info about this project". Home → experimento: cada fila del índice es el link.
- Experimento → Home / anterior / siguiente: barra inferior derecha "← INDEX · PREV · NEXT" (PREV solo en días ≥ 2; NEXT solo en días ≤ 33; Day 001 muestra INDEX + NEXT, `probes/daypages/day001-ui.jpg`). Aparece con `mousemove` y se oculta tras 2000 ms quieto **[C]**.
- About → Home: "← BACK" arriba a la izquierda, en la **misma posición que el H1 de la home** (48, 53 px).
- Secundaria: handle vertical "@P5_keita" y selector de temas (solo en home).

### 2.4 Jerarquía (home)
1. Índice de experimentos (mitad derecha, 180 px). 2. H1 enunciado (45 px). 3. Escena 3D de fondo (atmósfera). 4. Utilidades: link About (18 px), handle (18 px), presets (17 px de diámetro visible).

---

## 3. Recorrido de la home, sección por sección (desktop 1440×900)

> La home es **una sola pantalla fija**: las "secciones" son capas y zonas de esa pantalla. Se recorren en orden de aparición/lectura. Anatomía global:
```
.siteWrap (fixed, 100vw×100vh, #0F0F0F, overflow hidden)
├─ #jsCursor            (z 10000, mix-blend difference)
├─ .loading             (z 9999, solo al inicio)
├─ #BackCanvas          (.canvasContainer z 1, a sangre, pointer-events none, contain strict)
├─ #MainCanvas          (.canvasContainer z 1, opacity 0 en home)
├─ .colorPresets        (z 10, abajo-izq, 624×110)
└─ .pageWrap            (z 1, isolation:isolate; blend normal | difference en days)
   └─ .home (flex, align-items:flex-start)
      ├─ .home_column-left  (50vw; H1 + link)
      ├─ .home_column-right (50vw; .works trasladada en Y)
      └─ a.home_twitter     (absolute, rotada −90°)
```
**[C]** (`outline-full.txt`, `all.css`).

### 3.1 Preloader "LOADING"
- **Captura:** `shots/desktop-intro-00400ms.jpg`, `-01000ms.jpg`, `-01800ms.jpg`; `sheet-intro.jpg`.
- **Propósito:** pantalla de espera mínima. Ojo: **no depende de la carga real** de assets; es un temporizador (`Promise.all([sleep(1), $nextTick])` = mínimo 1.0 s) **[C]**.
- **Contenido:** la palabra "LOADING" (literal en mayúsculas), sin porcentaje ni logo.
- **Layout:** `.loading` fixed 100 %×100 %, `z-index: 9999`; `.loading_title` absoluto al 50 %/50 % con `translate(-50%,-50%)` y `overflow: hidden` (máscara) **[C]**.
- **Tipografía:** Aventa Regular 32 px, `padding-bottom: 5px`.
- **Color:** fondo #0F0F0F (el del `.siteWrap`), texto #FFFFFF; subrayado = barra de **2 px** #FFF de 100 % de ancho.
- **Animación:** la barra (`::after`) barre en loop `translate3d(-100%)` → (48–52 % pausa en 0) → `translate3d(100%)`, **1.6 s infinite, `cubic-bezier(0.4,0.1,0.2,1)`** (`css-analysis.json → keyframes`). Al terminar, GSAP anima el texto: `opacity → 0` en 0.6 s y `x: "100%"` en 1.2 s (sale a la derecha dentro de su máscara; en 1.8 s solo queda "LOA" recortado, `desktop-intro-01800ms.jpg`) con CustomEase `easeOut`; a los 0.8 s se quita el nodo. Detalle en 8.1.

### 3.2 Escena WebGL de fondo (`#BackCanvas`)
- **Captura:** `shots/desktop-hero.jpg`, `desktop-scroll-01…06.jpg`, `desktop1920-top.jpg`, `extra/title-render.png`.
- **Propósito:** identidad y atmósfera; llena el espacio negativo y muestra "lo que hay" (miniaturas de los experimentos).
- **Contenido:**
  - **Título extruido "WEB / GRAPHIC / EXPERIMENTS"** (`/svg/title.svg`, 650×261, 2.7 KB, un único `path` blanco, sans geométrica *hairline*), convertido en muros 3D finos. Está girado (`rotation.z = 0.15π`, `rotation.x = −0.3π`) y tan cerca que las letras se recortan (solo se reconocen fragmentos "WEB", "EXPERI…") **[C]**.
  - **Tarjetas** (plano de 450 u de ancho con textura de 3–4 miniaturas en blanco y negro) re-teñidas en **duotono** y **onduladas** con una senoide en Z. Muestran las obras que están arriba en el índice en ese momento: en el hero = 34 Noise Addict, 33 Euphoria, 32 Exit; en `desktop-scroll-01.jpg` = 29, 28, 27 (Hypothesis, Zero To One, Corpses); al final (`desktop-scroll-06.jpg`) = 03 Fraction a la izquierda **[C]**.
- **Layout:** `.canvasContainer` absolute, `right:0; top:0`, 100 %×100 %, `z-index: 1`, `pointer-events: none`, `contain: strict` **[C]**.
- **Color:** canvas opaco (`alpha:false`); su clear color es el **back** del tema, así que el fondo "de página" lo pinta WebGL y no el CSS (el `.siteWrap` sigue en rgb(15,15,15) aunque cambies de tema) **[C]**.
- **Medios/3D:** paredes con degradado vertical `mix(back, front, pow(uv.y,5))` (solo el canto superior se ilumina; no hay luces reales) y tarjetas duotono `mix(back×1.1, front×1.1, luminancia)`. Detalle en 7 y 8.7.
- **Interacción:** parallax de mouse (la cámara se desplaza con un resorte críticamente amortiguado), la tira avanza con el scroll, cambia de color con los presets. `pointer-events: none`: no es clicable.

### 3.3 Enunciado H1 (columna izquierda, arriba)
- **Captura:** `shots/desktop-hero.jpg`.
- **Propósito:** decir qué es el sitio y de quién en una frase.
- **Copy:** 3 líneas — "A collection of" (izquierda) / "web graphic experiments" (ancho completo) / "by keita yamada" (**alineada a la derecha**, `div.align-right`).
- **Layout (1440×900):** `.home_column-left` 50vw (720 px), `padding: calc(6.6667vh − 0.5vw) 3.3333vw 0` → 52.8 px arriba, 48 px a los lados, ancho útil **624 px**; cada línea en su propia máscara (`overflow:hidden` + `.cover-wrap`), `margin-top: 3px` entre líneas → paso **55 px**; la línea 2 mide 48→668 px: el tamaño 3.14vw está calibrado para que "WEB GRAPHIC EXPERIMENTS" llene la caja (bloque ópticamente justificado) **[C]**. `margin-left: −0.04em` (sangría óptica).
- **Tipografía:** Aventa 400, **3.14vw = 45.216 px**, `line-height: 1.15` (51.998 px), uppercase, tracking normal.
- **Color:** #FFFFFF (19.17:1 sobre #0F0F0F; 6.9:1 en el peor caso sobre canto #5A5A5A).
- **Animación:** cover-wipe blanco por línea (ver 8.3).

### 3.4 Link "More info about this project"
- **Captura:** `shots/desktop-hero.jpg`, `probes/theme/hover-aboutlink.jpg`.
- **Layout:** `div.home_link` `margin-top: 30px` bajo el H1, `text-align: right`; ocupa x 432–671, y 245–268 (240×23) **[C]**.
- **Tipografía:** Aventa 18 px, `line-height: 1.2`, sin transformar.
- **Decoración:** `border-bottom: 1px solid #fff` sobre el `.cover-text` (no `text-decoration`).
- **Interacción:** el link no cambia de estilo; el cursor crece ×2.5 (`on-text`) **[C]**. Entra/sale con el mismo cover-wipe que el H1.

### 3.5 Handle vertical "@P5_keita"
- **Captura:** `shots/desktop-hero.jpg`, `probes/crops/twitter-zoom.png`.
- **Layout:** `a.home_twitter` absolute `left: 3.3333vw` (48 px), `top: calc(50% + 68px)` (518 px), `transform: rotate(-90deg)` con `transform-origin: left top` → se lee de abajo hacia arriba (x 48–72, y 386–518). Área de clic ampliada con `::before` de +10 px por lado **[C]**.
- **Tipografía:** Aventa 18 px; icono SVG de 22 px con `margin-left: 20px` al texto.
- **Bug del original (no replicar):** el icono de Twitter no se ve porque el atributo `d` del `<path>` quedó como texto hijo (`<path>d="M25.312…"</path>`) **[C]** (`raw.html`).
- **Animación:** `fade-in` 0.8 s al entrar; `fade-out` 0.4 s con delay 0.8 s al salir, curva `(0.6,0.1,0.1,1)`.

### 3.6 Índice de experimentos (columna derecha) — contenido principal
- **Captura:** `shots/desktop-hero.jpg` (34–30), `desktop-scroll-01…05.jpg`, `desktop-scroll-06.jpg` (final: 05–01), `desktop-cursor-probe.jpg`, `probes/m-hover/hover-title-03.jpg`.
- **Propósito:** índice navegable de las 34 piezas; es a la vez contenido y "menú".
- **Contenido (34 filas, de arriba abajo):** 34 Noise Addict, 33 Euphoria, 32 EXIT, 31 Madness, 30 Irony, 29 Hypothesis, 28 Zero To One, 27 Corpses, 26 Forget Everything …, 25 Fake, 24 I‘m Not The One You Want, 23 Breaking The Habit, 22 Hello Friend, 21 Harmony, 20 Escape, 19 Division, 18 Deprecated, 17 Lost And Found, 16 Black Out, 15 Insomnia, 14 Think, 13 Day Dream, 12 No Meaning, 11 No More, 10 Simplicity, 09 Predawn, 08 Isolation, 07 Reverberation, 06 Losing Control, 05 Keep Coding, 04 This Data is Corrupted, 03 Fraction, 02 Melt, 01 Beginning.
- **Estructura:** `div.works_item` > `a.works_titleWrap.cover-wrap` (`nuxt-link` a `/day/NNN/`) > `h2.works_title` (dos spans: `.outline` y `.fill` con el mismo texto) + `div.works_index` (número).
- **Layout medido:** columna derecha 50vw (x 720–1440); `.works` `padding: calc(-2px + 6.6667vh) 1.6667vw` (58 px arriba/abajo, 24 px a los lados; filas desde x = 744); fila `height: 10.5vw` (151.2 px) con `overflow:hidden`; `margin-top: 1vw` (14.4 px) → paso **165.6 px**; título `margin-top: −1.3vw` (−18.7 px) para recortar el hombro de la fuente (altura de mayúscula ≈139 px); altura total de la lista **5731 px** (6.4 pantallas), recorrido máximo **4831 px**; títulos de 93 px ("EXIT") a ≈585 px ("I‘M NOT THE ONE YOU WANT", 609 px con número), `white-space: nowrap` **[C]**.
- **Número:** mismo `inline-flex` con `align-items: flex-start`, `margin-left: 1.6667vw` (24 px), `padding-right: 5px` → **volado arriba a la derecha**, alineado con el tope de las mayúsculas **[C]**.
- **Alineación cruzada:** la línea de mayúsculas del H1 (y = 60) y la de la primera fila (y = 59) coinciden: las dos columnas arrancan a 6.6667vh con correcciones ópticas distintas (−0.5vw y −2px) **[C]**.
- **Tipografía:** Arges Condensed Black **12.5vw = 180 px**, `line-height: 1`, uppercase; números Oroban Masuria Italic **22 px**, tracking 0.04em (0.88 px).
- **Color:** #FFFFFF sólido; hover → `.fill` opacity 0 y `.outline` (texto transparente, `-webkit-text-stroke: 1.5px #fff`) opacity **0.35**, solo dentro de `@media (hover: hover)`.
- **Interacción:** hover 0.3 s `cubic-bezier(0.3,0.1,0.2,1)`; cursor ×3.5 (`on-title`); click → ruta `/day/NNN/`; scroll virtual por rueda; entra/sale con cover-wipe del tamaño de cada link (bloques de 329×151, 255×151… visibles en `desktop-intro-02800ms.jpg`).

### 3.7 Selector de temas de color (`.colorPresets`, abajo a la izquierda)
- **Captura:** `shots/desktop-hero.jpg`, `probes/crops/presets-zoom.png`, `probes/theme/presets-hover.jpg`, `theme-navy.jpg`, `theme-paleblue.jpg`, `theme-red.jpg`.
- **Propósito:** personalización lúdica: cambia el par front/back de toda la escena WebGL; se guarda en `localStorage` (`frontColor`, `backColor`) y sobrevive a recargas **[C]**.
- **Contenido:** 7 puntos de color = el back de cada preset (#0F0F0F, #646464, #050D19, #A3B1BF, #BFA3AA, #F00A0A, #0A0AF0; tabla en 6.2).
- **Layout:** zona sensible `.colorPresets` absolute `left: 3.3333vw`, `bottom: 0`, `width: 43.3333vw` (624 px), `height: 110px`, `z-index: 10`. Píldora `.colorPresets_list`: `bottom: calc(-14px + 5vh)`, `padding: 14px 20px`, `border-radius: 23px`, `background: rgba(255,255,255,.01)` + `backdrop-filter: blur(5px)` (vidrio casi invisible).
- **Reposo:** píldora `scale(0.9)` desde la esquina inferior izquierda, ítems de 24 px a `scale(0.8)` con 35 px entre sí → puntos de **17 px** cada **53 px**, y ≈ 845; `pointer-events:none` en la lista.
- **Activo (hover en la zona):** `.active` → píldora y puntos a escala 1, 40 px entre ítems → píldora ≈448×52 (x 48–496) **[C]** (`presets-hover.jpg`).
- **Estados del punto:** hover = el punto es **magnético** (se desplaza hacia el cursor; área de 64×64 px) y el cursor se pega, crece ×3.5 y baja a 15 % de opacidad (halo translúcido); click → cambia el tema con tween GSAP de 1.2 s `sine.inOut`.
- **Estado activo implícito:** no hay anillo ni check; el punto del tema activo "desaparece" porque tiene el mismo color que el nuevo fondo (4.º punto casi invisible en `theme-paleblue.jpg`; 6.º en `theme-red.jpg`).
- Visibilidad: solo en la home (`.hide` en otras rutas: opacidad 0 + `pointer-events:none`, transición 1.2 s).

### 3.8 Cursor custom (`#jsCursor`)
- **Captura:** `desktop-scroll-01…28.jpg` (punto blanco de 15 px en 720,450), `desktop-cursor-probe.jpg`, `presets-hover.jpg`, `hover-aboutlink.jpg`. En `desktop-hero.jpg` no aparece (aún no hubo `mousemove`; la clase `.show` lo activa).
- **Anatomía:** `.cursor` (absolute, `z-index: 10000`, `left/top: −7.5px`, `pointer-events: none`, `mix-blend-mode: difference`) + `.cursor_dot` 15×15 px, `border-radius: 50%`, `background: #fff`, `opacity: 0` hasta `.show` **[C]**.
- Detalle completo en 8.5.

### 3.9 Final del índice / "footer"
- **Captura:** `desktop-scroll-06.jpg` … `desktop-scroll-28.jpg` (idénticas desde el paso 6).
- **No hay footer.** El recorrido termina cuando "BEGINNING 01" llega a y ≈ 691–842 con el padding inferior de 58 px; no hay créditos, copyright, legal ni cookies. Las funciones típicas de footer las cubren elementos fijos: el handle de Twitter y los presets **[C]**.

### 3.10 Capas condicionales (no visibles en la home normal)
- **Aviso móvil** (`mobile-warning`) y **aviso de navegador pobre** (IE y Safari), ver sección 10 **[C]**.
- **Retícula de desarrollo `#Grid`:** 60 líneas verticales cada 1.6667vw + 60 horizontales cada 1.6667vh, cian #00FFFF al 35 %, `z-index: 10000`, se alterna con la tecla **D** (keyCode 68); solo se monta si `isDevelopment` (en el bundle `isDevelopment:!1`) **[C]**.
- **Panel Tweakpane** (`createTweak`, Tweakpane 3.0.7) para ajustar front/back: presente en código, no se invoca en producción **[C]**.

---

## 4. Layout, grid y espaciado

### 4.1 Principio: póster bloqueado al viewport
- Todo vive en una caja fija de 100vw × 100vh sin scroll nativo; horizontales en **vw** y verticales en **vh**, de modo que la composición escala como un póster (`css-analysis.json → units`: vw 83, vh 67, rem 2, em 3; **sin `clamp()`**) **[C]**.
- Excepciones en px (no escalan): link y handle 18 px, números 22 px, cursor 15 px, ítems de presets 24 px / 35–40 px, zona de presets 110 px alto, `margin-top` 3 px y 30 px del bloque izquierdo, filete 1 px, stroke 1.5 px **[C]**.

### 4.2 Retícula modular 60 × 60
| Unidad | Definición | @1440×900 | @1920×1080 |
|---|---|---|---|
| Columna `u` | 100vw / 60 = 1.6667vw | **24 px** | 32 px |
| Fila `r` | 100vh / 60 = 1.6667vh | **15 px** | 18 px |

| Elemento | Valor CSS | Módulos | px @1440×900 |
|---|---|---|---|
| Margen lateral izq. (H1, handle, presets, back) | 3.3333vw | 2u | 48 |
| Padding lateral de la lista / bandas del visor | 1.6667vw | 1u | 24 |
| Separación título ↔ número | 1.6667vw | 1u | 24 |
| División de columnas | 50vw | 30u | 720 |
| Ancho del bloque H1 / zona de presets | 43.3333vw | 26u | 624 |
| Línea superior (H1 y lista) | 6.6667vh (−0.5vw / −2px) | 4r | 60 (52.8 / 58) |
| Banda superior/inferior del visor | 8.3333vh | 5r | 75 |
| Separación entre botones del visor | 5vw | 3u | 72 |
| Sangrías del about | 15vw · 20vw · 10vw · 20vw | 9u · 12u · 6u · 12u | 216 · 288 · 144 · 288 |
| Presets: base de la píldora | 5vh − 14px | 3r − 14 | 31 |

Fuera de retícula (proporcionales al ancho): fila del índice 10.5vw, separación 1vw, título 12.5vw, `margin-top` −1.3vw, H1 3.14vw, espacio entre párrafos del about 2.5vw.

### 4.3 Ritmo vertical (1440×900)
- H1: líneas a 55 px de paso; link a 30 px del H1 (y 245). Índice: paso 165.6 px, ≈5.4 filas visibles por pantalla. Bordes: arriba 52.8–60 px; presets a 31 px del borde inferior; handle centrado verticalmente +68 px.
- La columna izquierda usa texto solo en el 30 % superior (y 53–268); del 30 % al 85 % queda **vacía a propósito** (solo el handle) para que respire la escena 3D **[C]**.

### 4.4 Breakpoints
- **Ninguno por ancho.** Solo `@media (hover: hover)` (hover de títulos) y `@supports (-webkit-touch-callout: none)` (iOS: `height: -webkit-fill-available` en `.siteWrap`) **[C]** (`css-analysis.json → mediaQueries/supports`). La "versión móvil" es un bloqueo por user agent.

### 4.5 Espacio negativo
- ≈55 % de la pantalla sin UI; lo "habita" la escena 3D como imagen de fondo viva. La asimetría de anchos de título (93–585 px) crea un borde derecho dentado contra un borde izquierdo recto en x = 744 **[C]**.

### 4.6 Receta de layout (snippet original)
```css
:root { --u: calc(100vw / 60); --r: calc(100vh / 60); }        /* 24px · 15px @1440×900 */
.stage { position: fixed; inset: 0; overflow: hidden; background: #0f0f0f; }
.split { display: flex; align-items: flex-start; }
.split > * { width: 50vw; }
.statement { padding: calc(var(--r) * 4 - .5vw) calc(var(--u) * 2) 0; font-size: 3.14vw; line-height: 1.15; }
.index { padding: calc(var(--r) * 4 - 2px) var(--u); will-change: transform; }
```

---

## 5. Tipografía

### 5.1 Familias (archivos y créditos)
| Familia CSS | Archivo | Diseño / fundición | Uso | Peso/estilo |
|---|---|---|---|---|
| **Aventa** | `/fonts/Aventa-Regular.woff2` (34.7 KB) | Tom Anders Watkins & Ellen Luff (foundry Ellen Luff; licencia web) **[P]**: el borrador A lo leyó de la tabla `name`; `fc-scan` solo devuelve `aventa-regular-webfont` con vendor UKWN | Todo el texto de interfaz: H1, about, links, fechas, botones, avisos, loading | 400 normal |
| **Arges Condensed Black** | `/fonts/Arges-BlackCondensed.woff2` (27.3 KB) | Matthieu Salvaggio, Blaze Type (vendor BLZT) **[C]** (`fc-scan`) | Títulos del índice | Black Condensed (declarado sin `font-weight`) |
| **Oroban Masuria** | `/fonts/Oroban-MasuriaItalic.woff2` (35 KB) | Adèle Type Foundry (vendor AdeT), "AT Oroban Masuria Italic" **[C]** (`fc-scan`) | Solo los números del índice | Italic |

- Las 3 con `font-display: swap` y `<link rel="preload" as="font" crossorigin>` en el `<head>` **[C]** (`raw.html`).
- La sans *hairline* del título 3D y del OG es un path SVG: **no se puede identificar** su familia (parece un peso Thin de una geométrica) **[NV]**.
- `body { font-family: Aventa, sans-serif; text-size-adjust: none; -webkit-font-smoothing: antialiased; overscroll-behavior: none }`; `html { line-height: 1 }`.

### 5.2 Escala tipográfica (desktop y móvil)
| Rol | Familia | Desktop @1440 | Móvil @412 | Line-height | Letter-spacing | Peso | Transform | Evidencia |
|---|---|---|---|---|---|---|---|---|
| Títulos del índice (h2) | Arges Black Condensed | **12.5vw = 180 px** | n/a (bloqueado) | 1 (180 px) | normal | Black | uppercase | `hero.json → typo` |
| Fecha del visor ("DAY034 …") | Aventa | **6vh = 54 px** (@900 de alto) | n/a | 1 | normal | 400 | uppercase | `inner-pages.json`, `all.css` |
| H1 enunciado | Aventa | **3.14vw = 45.216 px** | n/a | 1.15 (52 px) | normal (−0.04em sangría óptica) | 400 | uppercase | `hero.json` |
| Párrafos about + "← BACK" | Aventa | 3.14vw = 45.216 px | n/a | 1.15 (52 px) | normal | 400 | uppercase | `all.css` |
| Preloader "LOADING" | Aventa | 32 px | n/a | 1 | normal | 400 | (ya en mayúsculas) | `all.css` |
| Botones del visor (← INDEX / PREV / NEXT) | Aventa | **3vh = 27 px** | n/a | 1 | normal | 400 | uppercase | `all.css` |
| Números del índice | Oroban Masuria Italic | **22 px** fijo | n/a | 1 (22 px) | **0.04em (0.88 px)** | — | none | `hero.json` |
| Link "More info…" | Aventa | 18 px fijo | n/a | 1.2 (21.6 px) | normal | 400 | none | `interactive.json` |
| Handle "@P5_keita" | Aventa | 18 px fijo | n/a | 1 | normal | 400 | none | `hero.json` |
| Aviso móvil / navegador | Aventa | 18 px | **18 px** | 1.4 (25.2 px) | normal | 400 | uppercase | `mobile.json`, `all.css` |
| Base `body` | Aventa | 16 px | 16 px | 1 | normal | 400 | — | `hero.json → base` |

Relaciones: índice/H1 = 3.98×; H1/link = 2.5×; índice/número ≈ 8.2×. La escala no es modular: son **tres tamaños protagonistas** (180 / 45 / 18–22) muy separados **[C]**.

### 5.3 Tipografía fluida (cómo escala)
| Rol | @768 | @1024 | @1440 | @1920 | Fórmula |
|---|---|---|---|---|---|
| H1 | 24.12 px | 32.15 px | 45.22 px | 60.29 px | `3.14vw` (lineal puro, sin clamp) |
| Títulos índice | 96 px | 128 px | 180 px | 240 px | `12.5vw` |
| Números / link / handle | 22 / 18 / 18 | igual | igual | igual | px fijos |
| Fecha / botones del visor | dependen del **alto**: 6vh / 3vh | | 54 / 27 px @900 | 64.8 / 32.4 px @1080 | vh |

**[C]** (`fluid-type.json`, `shots/desktop1920-top.jpg`). Consecuencia: en pantallas grandes lo que va en px queda relativamente más chico; en ventanas estrechas (768) el link de 18 px queda casi del tamaño del H1 (24 px). El aspecto visual a 768 no se capturó **[NV]**.

### 5.4 Detalles tipográficos
- **Mayúsculas por CSS** en todo excepto link y handle (el HTML conserva minúsculas).
- **Tracking:** normal en todo; el único tracking positivo es +0.04em en los números.
- **Sangría óptica** `margin-left: −0.04em` en H1 y about.
- **Título doble:** cada h2 lleva dos spans (`.outline` en absolute encima, `.fill` sólido) para alternar sólido/contorno.
- **Recorte vertical intencional:** fila de 10.5vw con `overflow:hidden` < cuerpo de 12.5vw; con `margin-top: −1.3vw` la fila queda pegada a la altura de mayúscula (139 de 151 px).
- Números **volados** como superíndice (alineados al tope de las mayúsculas).
- Sin `font-feature-settings`, `font-variation-settings`, `text-wrap` ni `writing-mode` (el handle vertical es `rotate(-90deg)`).
- Flecha "←" (U+2190) tecleada como texto en "← BACK" y "← INDEX".
- Formato de fecha: "DAY" + 3 dígitos pegados + fecha en inglés.
- `html { user-select: none }`: no se puede seleccionar ni copiar texto; sin `::selection`.

### 5.5 Alternativas gratuitas (recomendación propia)
| Original | Alternativa 1 | Alternativa 2 | Notas |
|---|---|---|---|
| Aventa (geométrica, O/C/G circulares) | **Urbanist** 400 | **Outfit** 300–400 | Para el título 3D hairline: Urbanist 100 u Outfit 100 |
| Arges Black Condensed | **Big Shoulders Display** 900 | **League Gothic** (o **Six Caps** si se quiere más estrecha) | Mantener 12.5vw, `line-height: 1` y el recorte de fila; Anton/Antonio son más anchas |
| AT Oroban Masuria Italic (serif itálica de alto contraste) | **Instrument Serif** Italic | **Cormorant Garamond** Italic 400–500 | Solo para números/folios; +0.04em |

---

## 6. Color, superficies y texturas

### 6.1 Paleta base (tema Ash, por defecto) **[C]**
| Rol | HEX | Dónde |
|---|---|---|
| Fondo de página / clear color WebGL | **#0F0F0F** (15,15,15) | `.siteWrap`, back del tema Ash |
| Texto y UI | **#FFFFFF** | todo el texto, cursor, filete del link, bloques del cover-wipe, barra del loading |
| Color "front" de la escena | **#5A5A5A** (90,90,90) | canto superior de las letras 3D |
| Duotono de tarjetas | **#101010 → #636363** | back×1.1 → front×1.1 |
| Píldora de presets | rgba(255,255,255,0.01) + blur 5 px | `.colorPresets_list` |
| Contorno al hover | #FFFFFF al 35 % (stroke 1.5 px) | `.works_title .outline` |
| Cursor sobre presets | #FFFFFF al 15 % (difference) | `.cursor.on-color` |
| Retícula de desarrollo | #00FFFF al 35 % | `#Grid` (solo dev) |
| OG / favicon | #000000 + #FFFFFF | `extra/og-image.png`, `extra/favicon.png` |

### 6.2 Los 7 temas (presets) — par front/back **[C]** (`assets/js/2_1643609374_state.js`)
| # | Nombre | Back (fondo) | Front (cantos 3D) | Contraste del texto blanco sobre back | Captura |
|---|---|---|---|---|---|
| 1 | Ash (default) | **#0F0F0F** | rgb(90,90,90) #5A5A5A | **19.17:1** | `desktop-hero.jpg` |
| 2 | Light Ash | #646464 | rgb(120,120,120) #787878 | 5.92:1 | — |
| 3 | Dark Navy | #050D19 | #ADBACC | 19.48:1 | `theme-navy.jpg` |
| 4 | Pale Blue | #A3B1BF | rgb(134,156,179) #869CB3 | **2.19:1 (falla AA)** | `theme-paleblue.jpg` |
| 5 | Pale Pink | #BFA3AA | rgb(179,134,145) #B38691 | **2.32:1 (falla AA)** | — |
| 6 | Vivid Red | #F00A0A | rgb(140,0,0) #8C0000 | 4.42:1 (solo AA grande) | `theme-red.jpg` |
| 7 | Vivid Blue | #0A0AF0 | rgb(0,0,140) #00008C | 9.07:1 | — |

(Contrastes recalculados por el editor con la fórmula WCAG: coinciden.)
- Lógica: en temas oscuros el **front es más claro** que el back (cantos que brillan); en claros/saturados el **front es más oscuro** (bajorrelieve/sombra).
- El cambio afecta **solo a WebGL**; la UI HTML sigue blanca y `.siteWrap` sigue #0F0F0F.
- Persistencia: `localStorage` `frontColor` / `backColor` (se leen al construir `BackCanvas`, antes de pintar).

### 6.3 Proporción de uso (histograma de capturas) **[C]**
- 70–77 % casi negro (≤ #1E1E1E); 12–15 % gris oscuro (paredes 3D); 5–8 % gris medio (cantos, tarjetas); 4–8 % blanco (tipografía); color saturado < 0.1 % (los 7 puntos) salvo tema elegido.

### 6.4 Superficies, mezclas y transparencias
- **`mix-blend-mode: difference`** en dos lugares: el cursor (siempre) y `.pageWrap` cuando el canvas de experimento está visible (inline style) → en experimentos claros la UI blanca se ve **negra** y sobre zonas oscuras, blanca **[C]** (`probes/daypages/day016-ui.jpg`, `day034-ui.jpg`).
- Efecto cromático del cursor: sobre #0F0F0F blanco; sobre Pale Blue café; sobre Vivid Red cian (`theme-red.jpg`, punto cian); sobre el azul de Day 001 amarillo (`day001-ui.jpg`).
- `isolation: isolate` en `.pageWrap`.
- **Vidrio casi invisible** en la píldora de presets (blanco 1 % + `blur(5px)`).
- **Degradados:** ninguno en CSS; el único es el vertical de las paredes 3D (back → front con `pow(uv.y, 5)`).
- **Grano:** no hay en la home; aparece dentro de algunos experimentos (blob de Day 034).
- Los bloques blancos del cover-wipe se ven translúcidos (#E3E3E3 aprox.) a mitad de animación porque el contenedor anima opacidad (`desktop-intro-02800ms.jpg`, `transition-0650ms.jpg`).

### 6.5 Selección, scrollbar, theme-color
- `::selection` no definida; scrollbar inexistente; `<meta theme-color>` ausente; `-webkit-tap-highlight-color: transparent`.

### 6.6 Contraste WCAG (calculado)
- Texto principal #FFF/#0F0F0F = **19.17:1** (AAA). Peor caso real en default: texto sobre canto #5A5A5A = 6.9:1; sobre tarjeta #636363 = 6.01:1 (AA).
- Contorno fantasma (35 %, 1.5 px) ≈ #5F5F5F → ~3.3:1: aceptable solo como estado transitorio de hover **[P]**.
- Temas Pale Blue y Pale Pink **rompen** el contraste del texto blanco; Vivid Red solo pasa para texto grande.

---

## 7. Imagen, iconografía, 3D y medios

### 7.1 Tipos de imagen
- **No hay fotografía, ilustración, video ni `<img>`** en el DOM (`imgFormats: {}`, `videos: []`) **[C]**. Toda la imagen es WebGL: título 3D, tarjetas con miniaturas y los 34 experimentos.

### 7.2 Miniaturas
- `thumbnails/day1.webp … day34.webp`: **archivos de 1024×576 (16:9)**, en blanco y negro, ~12–87 KB c/u (**no 512×288**: ese tamaño es el de dibujo en el canvas 2D, ver 8.7; el borrador B mezclaba ambos) **[C]** (`file extra/thumbs/*.webp`).
- Tratamiento en shader: duotono con colores del tema (luminancia = `length(rgb)`), alfa respetada, plano ondulado (parecen hojas de papel impresas en grisalla). Siempre recortadas por los bordes del viewport, nunca completas ni centradas **[C]**.
- Se cargan **todas a la vez** (sin lazy-load) detrás del preloader.

### 7.3 Título 3D
- `/svg/title.svg` (650×261, 1 path blanco). Extrusión de `depth: 30` → muros delgados; sin texturas, sin luces, sin normales (`deleteAttribute("normal")`); sombreado 100 % por shader. Cambia de encuadre entre home y about (cámara más cerca/rotada en about) **[C]** (`shots/inner1-top.jpg`).

### 7.4 Experimentos (`/day/NNN`)
- Muestras vistas: **Day 034 "Noise Addict"** (fondo #F0F0F0 aprox., filas "ADDICT NOISE" alternando palabra a palabra una grotesca negra muy pesada y una didona *hairline*, fila siguiente invertida y con cortes horizontales tipo glitch; encima un blob rosa/lavanda/azul con grano y borde oscuro que refracta el texto), **Day 001 "Beginning"** (azul noche, círculos #0040FF aprox. y letras blancas con glitch), **Day 016 "Black Out"** (blob negro con aberración cromática cian/magenta/rojo sobre blanco y texto hairline itálico), **Day 033 "Euphoria"** (blob cromado/iridiscente sobre negro con el texto "euphoria") **[C]**.
- Campo `theme` ("white"/"black") en los datos: **17 white / 17 black** (el borrador A decía 19/15; recontado por script sobre los 34 registros). Su uso visual no se encontró: no es el fondo del experimento (Day 034 es "black" y tiene fondo claro) **[NV]**.
- Textura extra de Day 034: `/images/day34/title.png` (2048×494, 44 KB).

### 7.5 Iconografía y logo
- Prácticamente cero iconos: solo la flecha tipográfica y los puntos de color. El único SVG (pájaro, viewBox 26×28) **no se renderiza** por el bug del atributo `d`.
- **No hay logo en la UI**; el H1 hace de identidad. Fuera de la UI: OG 1200×630 (fondo #000, "WEB / GRAPHIC / EXPERIMENTS" hairline justificado con **barras blancas sólidas**) y favicon 256×256 (3 barras blancas escalonadas) = el logotipo reducido a sus barras, mismo gesto que el cover-wipe **[C/P]**.

### 7.6 Formatos y carga
- WebP (miniaturas), PNG (textura Day 34), SVG (título), WOFF2. Sin lazy-loading. Nuxt hace *prefetch* de los `payload.js` (≈60 B) de cada ruta visible vía IntersectionObserver de `<nuxt-link>` **[C]**.

---

## 8. Sistema de movimiento

Resumen: movimiento **sobrio y de pocos tokens**: dos curvas CSS dominantes, un CustomEase de GSAP, un solo stagger, suavizado exponencial propio para scroll/cursor/botones y un resorte para la cámara. Todo se dispara por eventos de ruta/carga o por input; **no hay triggers por viewport** (ni `is-inview`, ni ScrollTrigger).

### 8.1 Preloader e intro (timeline)
Evidencia: `sheet-intro.jpg`, `shots/desktop-intro-*`, CSS `.loading*`, app chunk (componentes `Loading` y `layouts/default`).

**Lógica (código):**
1. `init()` espera `Promise.all([sleep(1), $nextTick])`. **Mínimo 1.0 s**, independiente del peso de assets.
2. `endLoading()`: `ui/completeLoading` → el texto sale con GSAP (`opacity → 0` en 0.6 s; `x:"100%"` en 1.2 s; CustomEase `easeOut`); a 0.8 s se quita el nodo.
3. `sleep(0.8)` → `ui/startPage` → a la vez: clase `enter-active` en `.home` (1.2 s), `BackCanvas.enter()` (título 3.2 s y tira 1.6 s con `easeOut`) y fade de `.colorPresets` (1.2 s).
4. `.home.hide { visibility: hidden }` hasta `canStartPage`.

**Timeline medido (±300 ms; captura headless a ~37 fps):**
| t aprox. | Qué se ve | Mecanismo |
|---|---|---|
| 0.4 s | #0F0F0F, "LOADING" subrayado | `.loading` fixed z 9999 |
| 1.0 s | igual | fin de `sleep(1)` |
| 1.0–2.2 s | texto se desvanece y desliza a la derecha ("LOA" a 1.8 s) | GSAP opacity .6 s + x 100 % 1.2 s |
| ~1.8 s | `startPage` | tras `sleep(0.8)` |
| 2.8 s | **bloques blancos rectangulares** sobre cada línea (H1 y títulos), subiendo para revelar; la escena 3D ya es visible | cover-wrap (8.3) |
| 4.2 s | texto revelado, escena en reposo | fin de `enter-active` |
| 5–11.5 s | estado final estable (misma imagen: solo ondulación de tarjetas y parallax) | — |

- Técnica: **sin contador ni scramble**; el verdadero "intro" es la entrada escalonada de la home (cortinilla blanca) coordinada con el barrido 3D. Riesgo del original: el final lo dispara un temporizador, no la carga; si las miniaturas tardan, la tira aparece vacía hasta `isReady` **[C]**.

### 8.2 Scroll
**No hay scroll nativo en la home** (`scroll.json`: todos los pasos `y:0`; `lenisClass:false`, `locomotive:false`, `pinSpacers:0`).

**Algoritmo (app chunk, verificado):**
- `window.addEventListener("wheel", fn, {capture:true, passive:false})` → `preventDefault()`; `delta = constrain(deltaY, −500, 500)`; `targetScroll = constrain(targetScroll + delta, 0, max)` (store `scroll`).
- `max = floor(alturaDeHome − innerHeight)`; el redimensionado se detecta con un `resizeChecker` propio (no listener de `resize`; B afirmaba cada 500 ms, no verificado el intervalo exacto).
- Cada frame: `position = target + (position − target) · exp(−alphaSpeed·(1/60))` con **alphaSpeed = 10** → factor **0.846** por frame: recorre el **15.4 %** de la distancia restante por update (≈0.3 s para el 95 % a 60 updates/s). Luego `works.style.transform = translate3d(0, −scroll px, 0)`.
- `progress = scroll/max (0..1)` alimenta la tira 3D (tarjetas) → la lista y las imágenes 3D van sincronizadas.
- Sondeo `probes/m-wheel`: rueda de 400 px → `translateY` 0 → −389 px en ~1.15 s con desaceleración exponencial (181 ms −48, 498 ms −174, 917 ms −345) en headless a ~37 fps **[C forma / P duración]**.
- `body { overscroll-behavior: none }`.
- **Dependencia de la tasa de refresco [P, deducido del código]:** el ticker (`fps = 65`) ejecuta `update` solo si `t − last ≥ 1000/65 = 15.38 ms` y usa `dt` fijo 1/60. A 60 Hz corre a 60 updates/s (el tope no actúa); a 144 Hz solo corre 1 de cada 3 frames (~48/s) → todo (scroll, cursor, botones) se siente ~20 % más lento; en la captura a ~37 fps se siente ~1.6× más lento.
- **No hay:** pinned, scroll horizontal, snap, parallax por `data-speed`, cambios de fondo por sección, indicador de progreso. Solo escucha `wheel` (no teclado, no touch, no barra): **no accesible**; no replicar.
- Header: no existe; el bloque izquierdo es fijo, solo la columna derecha se mueve. Los days no tienen scroll.
- El scroll se conserva en el store (`scroll/scroll`) al volver del visor.

### 8.3 Reveals y animaciones de entrada
Todo con **CSS keyframes + máscara blanca**, conmutado por las clases `enter-active` / `leave-active` que ponen los hooks JS de la transición de Nuxt (`css:false`).

**Cover reveal (efecto firma).** Estructura `.cover-wrap` (`relative; inline-block; vertical-align:top; overflow:hidden`) > `.cover-text` (inline-block). `::after`: `absolute; 100%×100%; background:#fff; opacity:0; pointer-events:none`. Se aplica a las 3 líneas del H1, al link "More info…" y a cada link del índice.
- **Entrada** (`.enter-active`): el wrap hace `cover-wrap-in` (opacity 0→1 + `translate3d(0,10%,0)`→0) **0.8 s `cubic-bezier(.6,.1,.1,1)` forwards**; a la vez el `::after` queda en `opacity:1` y corre `cover-out` (`translateZ(0)` → `translate3d(0,−101%,0)`) **0.8 s, delay 0.4 s**, misma curva. Total 1.2 s.
- **Salida** (`.leave-active`): `::after` con `cover-in` (`translate3d(0,101%,0)` → 0) **0.8 s `cubic-bezier(.3,.1,.2,1)`**; luego el wrap hace `cover-wrap-out` (opacity 1→0 + `translate3d(0,−10%,0)`) **0.4 s, delay 0.8 s**, `(.6,.1,.1,1)`.
- **Sin stagger por elemento:** todos los bloques animan a la vez; la sensación de escalón viene de las alturas/anchos distintos. Keyframes: `cover-in`, `cover-out`, `cover-wrap-in`, `cover-wrap-out`, `fade-in`, `fade-out` (`all.css`).

**About — texto línea por línea (GSAP).** Cada línea es `p {overflow:hidden}` > `span {inline-block; transform: translate3d(0,101%,0)}`. Entrada `gsap.fromTo(".about_text span", {y:"101%"}, {y:"0%", duration:.9, ease:"easeOut", stagger:.045, force3D:true})` y "← BACK" `opacity 0→1` 0.9 s. Salida (`mode:"out-in"`): `y:"−101%"`, **0.6 s, stagger 0.025**; BACK `opacity→0` 0.6 s; contenedor `pointer-events:none`. Si se entra por URL directa, la misma animación corre al `canStartPage`.

**Otros:** `.colorPresets` fade 1.2 s `(.3,.1,.2,1)`; handle Twitter fade-in 0.8 s / fade-out 0.4 s (delay 0.8 s); UI de days (8.4).

### 8.4 Hovers y micro-interacciones
Medido con `probes/m-hover`, `probes/theme/*`, `probes/daypages/*` y CSS (`motion.json → hovers` salió vacío porque el hover es de pares de spans).

| Elemento | Base → Hover | Duración / easing | Técnica |
|---|---|---|---|
| **Título de obra** (`a.works_titleWrap`) | `.fill` opacity 1→0; `.outline` (stroke 1.5 px #FFF, `color: transparent`) opacity 0→**0.35** | **0.3 s `cubic-bezier(.3,.1,.2,1)`**; solo `@media (hover:hover)` | Dos capas con intercambio de opacidad |
| **Cursor sobre título** | punto 15 px → `scale3d(3.5,3.5,1)`; con `difference` actúa de "lente" que invierte el texto (disco con las barras de la tipografía invertidas, `hover-title-03.jpg`) | 0.3 s | clase `on-title` |
| **Enlaces de texto** ("More info…", "← BACK", "← INDEX/PREV/NEXT") | sin cambio de color/subrayado; cursor `scale3d(2.5,2.5,1)` | 0.3 s | clase `on-text` |
| **Lista de presets** | píldora `scale(.9)` → 1 y márgenes 35 → 40 px al hacer hover en la **zona** (624×110), no en cada punto | 0.3 s `transform, margin` | `.active` |
| **Swatch individual (magnético)** | el círculo se desplaza hacia el mouse y el cursor se pega: `scale 3.5` + `opacity .15` | resorte alpha 10 (botón); cursor alpha 40 | `data-stick-area/-element`, `k=0.8`, `k2=1.2`, área 64 px |
| **Click en swatch** | tween GSAP de `frontColor`/`backColor` (RGB) y `setClearColor` | **1.2 s `sine.inOut`** | uniforms compartidos; `localStorage` |
| **Botones del visor** | como enlaces de texto (cursor ×2.5; sobre texto negro se ve invertido, `day016-hover-index.jpg`) | 0.3 s | `on-text` |
| **UI del visor** | se muestra con cualquier `mousemove`, se oculta a los 2000 ms | 0.6 s `(.3,.1,.2,1)`; `opacity 0` + `translateY(∓10px)` | `autoHideUIInterval: 2e3`, clase `.hide` |

No hay hover en imágenes (no hay imágenes DOM), ni subrayados que crecen, ni texto que rueda. Sin estados `:focus`/`:active` definidos.

### 8.5 Cursor
- **Custom, sí.** `body.no-cursor, body.no-cursor a { cursor: none }` (la clase se añade al montar; se quita si aparece el aviso de móvil).
- Seguimiento: ticker → `style.transform = translate3d(x,y,0)` de la posición suavizada (store `cursor`, objeto con **alphaSpeed 40**: `exp(−40/60) = 0.513` → cubre ≈49 % de la distancia por frame; lag ≈ 4–5 frames ≈ 75 ms). Mientras `isSticked` (swatch), la posición se fuerza a `center + 0.24·(mouse − center)` (k=0.8 → botón sigue 20 %, cursor ×k2 1.2) **[C]**.
- Estados (clases en `#jsCursor`, controladas por el store; `isOnArrow` existe en el store pero **no tiene CSS**):

| Clase | Cuándo | `.cursor_dot` |
|---|---|---|
| `show` | tras el primer `mousemove` | opacity 1 |
| `on-title` | hover en título de obra | `scale3d(3.5,3.5,1)` (52.5 px) |
| `on-text` | hover en enlaces de texto | `scale3d(2.5,2.5,1)` (37.5 px) |
| `on-color` | hover en swatch | `scale3d(3.5,3.5,1)` + `opacity .15` |

- Transición común `transform, opacity 0.3s cubic-bezier(.3,.1,.2,1)`; los tres estados se resetean al cambiar de ruta (`ui/page`).
- Sin etiqueta de texto, sin "drag", sin variante por media. Sobre fondo claro (days blancos) el `difference` lo vuelve negro/oscuro automáticamente. Sin versión táctil (móvil bloqueado).

### 8.6 Transiciones de página
SPA `vue-router` con `mode:"out-in"`, `css:false`: el hook añade clase y espera con `sleep(t)`. Evidencia: `sheet-transition.jpg`, `motion.json → transition` (`spa:true`), `probes/m-daytrans/go-00…13.jpg`.

- **Home → About** (frames 120 / 350 / 650 / 1000 / 1500 ms): salen las cortinillas blancas (cover-in 0.8 s) sobre cada bloque → el contenido se desvanece con delay 0.8 s → a ≈1.0 s entra el about línea por línea (clip de 101 %) → completo ≈1.5 s. El `BackCanvas` **permanece** (título y tira persisten; cambia el encuadre de cámara). Duración leave 1.2 s (en `works`).
- **Home → Day NN:**
  1. `leave-active` de la home dura **1.6 s** si el destino incluye "day" (1.2 s en otro caso) **[C]**.
  2. Entra `page-canvas` (out-in): `MainCanvas` visible, `enter()` (fade GSAP del contenedor **de MainCanvas** 0.9 s `easeOut`), `canvasFrame.enter-active` 0.9 s; `pageWrap` pasa a `mix-blend-mode: difference`.
  3. El título 3D de fondo "barre" hacia fuera: `canvas.leave({duration: 3.6})` → título 3.6 s y tira 1.8 s; tras 3.6 s `BackCanvas` se oculta (`visibility:hidden`, `needsUpdate=false`).
  4. Entre días (PREV/NEXT): `leave` (CSS opacity 1→0 en 0.45 s; el hook espera 0.9 s) y entra el nuevo (0.9 s).
- **Day → Index:** `BackCanvas` espera **0.6 s**, se hace visible y ejecuta `enter()` (título 3.2 s, tira 1.6 s); la home entra con cover 1.2 s.
- Elementos persistentes: `siteWrap`, cursor, `BackCanvas`, `MainCanvas`, presets (se ocultan con `hide`). Todo lo demás se monta/desmonta en `<nuxt>`.
- Corrección sobre B: el fade GSAP de 0.9 s del contenedor pertenece al `MainCanvas`, no al `BackCanvas` (el `BackCanvas` solo alterna `visibility`).

### 8.7 WebGL, 3D y shaders
**Arquitectura (verificada en el app chunk):**
1. **`#BackCanvas`** (home/about): `WebGLRenderer({alpha:false, antialias:true, stencil:false})`, **DPR = min(devicePixelRatio, 1.5)**, **`OrthographicCamera`** (`sceneWidth = 350` unidades, alto = 350/aspect, near .1, far 1e4, posición (0,0,1000)). Clear color = `backColor` del tema.
2. **`#MainCanvas`** (days): `alpha:false, antialias:false`, **DPR = min(dpr, 2)**, cámara ortográfica (−1,1,1,−1,.01,1e4) en z = 10. Cada experimento renderiza su `scene` a un **`WebGLRenderTarget` con `samples = 8` (MSAA)** y luego un **quad a pantalla completa** (`PlaneGeometry(2,2)`) con shader propio lo muestra ajustando aspecto (cover/contain según `resolution` vs `ar`). El mouse se normaliza a −0.5…0.5 y se suaviza con `exp(−0.1) = 0.905` por frame antes de pasarlo a la obra.
3. Cada canvas solo actualiza si `needsUpdate` (el de fondo se apaga al entrar a un day; el principal al salir).
4. Sin postprocesado (no hay `EffectComposer`), sin modelos/HDR/KTX2 (`network.models = []`).

**Escena de la home:**
- **Título extruido:** `SVGLoader` → `ExtrudeGeometry(shape, {depth:30, steps:1, curveSegments:10, bevelEnabled:false})`, `geometry.scale(1,−1,1)`, sin normales. `rotation (x: −0.3π, z: 0.15π)`, `position (−250, 10, −50)`. UV reescritas: `uv.x = map(y,0,100,0,1)`, `uv.y = map(z,0,30,0,1)` (profundidad normalizada).
- **Material del título** (`ShaderMaterial`, `side: DoubleSide`, uniforms `time, frontColor, backColor, pivot, leaveTween`):
  - Vertex (`shaders-runtime.glsl` #0): `xmap = pos.x/650` (invertido si `pivot ≠ 0`); `leave = leaveTween*1.4`; `xmap = smoothstep(leave − 0.4, leave, xmap)`; `pos.z −= 10*(1 − xmap)`. Es un **wipe extruido**: los vértices se hunden 10 u en Z donde el barrido aún no llegó.
  - Fragment (#1): `uv.y = pow(uv.y, 5.0)`; `mix(backColor, frontColor, clamp(uv.y*vLeave, 0, 1))`; alfa 1.
  - Dirección: entrada con `pivot = 1` y `leaveTween` 1→0 en 3.2 s `easeOut`; salida con `pivot = 0` y 0→1 en `duration`. Por lectura del shader, ambos barridos avanzan de **izquierda a derecha** en x de geometría **[P]**.
- **Tira de miniaturas:** `PlaneGeometry(450, 450·288/1936, 50, 1)`, misma rotación, `position (0,10,10)`, `transparent`. Textura = **`CanvasTexture` 1936×288 dibujada cada frame con Canvas 2D** (`3·512 + 4·100`): imágenes de 512×288 con margen de 100 px; `t = progress·(34 − 3)`, `e = floor(t)`; se dibujan `images[e … e+3]` trasladadas `−(t−e)·(512+100)`. Tras dibujar se fija `ctx.filter = "brightness(50%) contrast(200%)"` (se aplica a los dibujos siguientes). La lista `works` se invierte (`reverse`) para que el índice 0 sea Day 34.
  - Vertex (#2): `pos.z += 10 * (1 + sin(pos.x*0.04 − time)) * 0.5` (período espacial ≈157 u, 1 rad/s).
  - Fragment (#3): `mix(backColor*1.1, frontColor*1.1, clamp(length(rgb),0,1))`, `alpha = original.a * (1 − leaveTween)`.
- **Parallax de cámara:** objetivo `(−0.2·(mx − halfW), +0.2·(my − halfH))` en unidades de escena, suavizado con un **resorte críticamente amortiguado** (`new M({x:0,y:0}, alphaSpeed 12, omega 0.4)`: `dt = 12/60`, `vel = (vel − (pos − target)·ω²·dt)/(1+ω·dt)²`). `camera.lookAt(scene.position)` cada frame.
- **Cambio de tema:** GSAP sobre los `THREE.Color` globales 1.2 s `sine.inOut` + `setClearColor(back)`.

**Los 34 days (MainCanvas):** cada uno es una clase con escena propia y shaders ensamblados por concatenación (`head + chunks ["utils","noise2d","noise3d"] + body`): chunks `random`, `map`, `hsv2rgb`, `rotate2D`, `scale2D`, `fresnel`, simplex 2D/3D (Ashima). Técnicas por strings/uniforms: displacement por ruido en bloques, aberración cromática por canal (`rScale/gScale/bScale`), mezcla con textura desenfocada, glitch por filas con `random(vec2(...))`, scroll horizontal de texturas con semilla por fila. Confianza **media** (solo se estudió Day 34 a fondo; 33, 16, 1 vistos en frames).

**Day 034 "Noise Addict" (inspeccionado):**
- Fondo = plano con `/images/day34/title.png` procesada en Canvas 2D (`blur(60px)`/`blur(80px)`, `blur(15px)`, `blur(4px)` a α .65 + original; tamaño 1024·dpr) y mostrada con un shader de **bandas horizontales que se desplazan en X a velocidad distinta por semilla** (`scroll = seed + time·(0.05 + seed·0.2)`, `divide = 5`).
- **Blob:** `IcosahedronGeometry(0.3, 128, 64)` con **desplazamiento por simplex 3D en CPU cada frame** (`n = noise3D(0.5nx − 0.15t, 0.5ny, 0.5nz + 0.15t)`; `pos = pos0 − 0.25·r·normal·n`) y `computeVertexNormals()` cada frame. Material: `diffuse = clamp(dot(normal,(0,0,1)),0,1)`, color = lookup en una **rampa 1D 512×32** (paradas `rgb(0,64,128)` 0 → `rgb(0,0,0)` .25 → `rgb(229,146,196)` .5 → `rgb(194,216,248)` .75 → `#fff` 1) en `uv = (diffuse·grain, .5)` con `grain = 0.9 + 0.1·random(uv·5)`, más `fresnel·0.5` (matcap casero por rampa).

### 8.8 Tokens de easing y duración
**Curvas CSS** (`css-analysis.json → cubicBeziers`; recontado con `grep` en `all.css`):
| Curva | Usos | Dónde |
|---|---|---|
| `cubic-bezier(0.3, 0.1, 0.2, 1)` | 9 | **Easing UI general**: cursor, hover de títulos, presets, canvas enter/leave, bandas del visor, `cover-in` (salida), fade de la barra de color |
| `cubic-bezier(0.6, 0.1, 0.1, 1)` | 5 | **Cortinillas de entrada** (`cover-wrap-in`, `cover-out`, `cover-wrap-out`, fade del handle) |
| `cubic-bezier(0.4, 0.1, 0.2, 1)` | 1 | barra de "LOADING" |

**Easings GSAP** (app chunk): `easeOut` (14 usos en el app chunk) y `sine.inOut` (2). `js-analysis.json` reporta 56 y 8 porque los bundles están descargados en 4 copias (14×4 y 2×4): **no son usos reales** (corrección al borrador B). CustomEase registrados:
- `easeOut = M0,0 C0.2,0.1 0.282,0.674 0.44,0.822 0.632,1.002 0.818,1.001 1,1` (sale rápido, frenado largo, overshoot imperceptible ≈1.002).
- `easeOut2 = M0,0 C0.4,0.1 0.255,0.65 0.5,0.9 0.6,1 0.8,1 1,1` (**definido y no usado**).
- No hay `power*`/`expo` explícitos.

**Duraciones:**
| Tipo | Valor |
|---|---|
| Micro-interacción (hover, cursor, swatch) | **0.3 s** |
| UI day (frames) | 0.6 s |
| Cortinilla entrada | 0.8 s + delay 0.4 s (1.2 s total) |
| Cortinilla salida | 0.8 s + fade 0.4 s con delay 0.8 s (1.2 s; 1.6 s hacia un day) |
| Fade canvas day | 0.9 s (enter) / 0.45 s CSS (leave; el hook espera 0.9 s) |
| Texto About | 0.9 s (in) / 0.6 s (out); stagger 0.045 / 0.025 |
| Fade barra de color | 1.2 s |
| Cambio de tema (GSAP) | 1.2 s `sine.inOut` |
| Intro 3D (título / tira) | 3.2 s / 1.6 s |
| Salida 3D (título / tira) | 3.6 s / 1.8 s (hacia un day) |
| Preloader | ≥1.0 s + 0.8 s + cover 1.2 s |
| Línea de loading | 1.6 s infinite |

**Suavizados por update (dt fijo 1/60):** cursor alpha 40 → factor `exp(−40/60)` = 0.513 (cubre ≈49 % de la distancia por update), scroll alpha 10 → factor 0.846 (cubre 15.4 %), botón magnético alpha 10, parallax de cámara resorte (ω 0.4, alpha 12), mouse→day exp(−0.1) → 9.5 %.

### 8.9 Sonido
**No aplica.** No hay audio: `capHook.audioContexts = 0`, `network.media = []`, sin toggle ni archivos mp3/ogg/wav; Howler no existe. Las cadenas `AudioContext/AudioListener` del bundle son restos de three.js sin tree-shaking **[C]**.

---

## 9. Componentes (inventario y especificaciones)

| Componente | Anatomía y spec | Estados |
|---|---|---|
| **Preloader** | `.loading` (fixed, z 9999) > `.loading_title` (máscara, centrado) > `div` "LOADING" (Aventa 32 px, `padding-bottom 5px`, `::after` barra 2 px #FFF 100 % con keyframes `loading` 1.6 s) | loop → salida (opacity .6 s + x 100 % 1.2 s) → remove |
| **Máscara `cover-wrap`** (utilitario) | `.cover-wrap` (relative, inline-block, overflow hidden, `vertical-align: top`) + `.cover-text` (inline-block) + `::after` #FFF 100 % opacity 0, `pointer-events: none` | `.enter-active`, `.leave-active` (ver 8.3) |
| **Enunciado H1** | 3 líneas (izq / ancho completo / der), Aventa 3.14vw / 1.15, `margin-top: 3px` entre líneas, cada una en máscara | entra/sale con cover |
| **Enlace de texto** | "More info…": Aventa 18 px / 1.2, #FFF, `border-bottom: 1px solid #fff` en el `.cover-text`, `transition: all`, cursor nativo oculto | hover = cursor ×2.5 |
| **Fila del índice** (componente estrella) | `div.works_item` (10.5vw, overflow hidden, +1vw entre filas) > `a.works_titleWrap.cover-wrap` (inline-flex, `align-items:flex-start`, 100 % alto) > `h2.works_title` (Arges 12.5vw, uppercase, nowrap, `margin-top −1.3vw`) con `span.outline` + `span.fill`; `div.works_index` (Oroban 22 px, +0.04em, `margin-left 1.6667vw`, `padding-right 5px`) | reposo sólido → hover contorno .35 (0.3 s) + cursor ×3.5; sin focus/active |
| **Enlace social vertical** | `a.home_twitter` (flex, rotado −90°, origen arriba-izq) > `svg.icon` 22 px (roto) + `div.text` Aventa 18 px `margin-left: 20px`; hit-area `::before` ±10 px; `target="_blank" rel="noopener"` | fade 0.8 / 0.4 s |
| **Selector de temas** (`colorPresets`) | zona 624×110 > `ul.colorPresets_list` (píldora radius 23 px, padding 14/20, blur 5 px, bg 1 %) > `li.colorPresets_item` (24×24) > `div.colorBtn` > `.colorBtn_area` (64×64, círculo, captura) + `.colorBtn_inner` (se traslada) > círculo del color back | reposo (.9/.8, 35 px) / `.active` (1, 40 px) / punto magnético / `hide` |
| **Cursor custom** | `#jsCursor` (`.cursor`, difference, z 10000) > `.cursor_dot` 15 px #FFF | `show`, `on-title`, `on-text`, `on-color` |
| **Enlace "← BACK"** | `a.about_back` absolute `left: 3.3333vw; top: calc(6.6667vh − 0.5vw)`, Aventa 3.14vw / 1.15, uppercase, nowrap, 161×52 px, `opacity: 0` base | GSAP fade 0.9 / 0.6 s |
| **Bloque de texto About** | `div.about_text-N` (N=1…4) con `padding-left` 15 / 20 / 10 / 20 vw, `margin-top: 2.5vw`, `margin-left: −0.04em`; cada línea `p{overflow:hidden}` > `span{inline-block; translate3d(0,101%,0)}` | línea a línea (8.3) |
| **Marco del visor** (`.canvasFrame`) | banda superior (top 0, 100 % × 8.3333vh = 75 px, padding 0 1.6667vw, flex-start): fecha "DAYNNN Month D, YYYY" Aventa **6vh** uppercase nowrap; banda inferior (bottom 0, flex-end): `div.canvasFrame_btns` con "← INDEX" (→ `/`), "PREV", "NEXT" Aventa **3vh** uppercase, `margin-right: 5vw` en INDEX y PREV | `.hide` (opacity 0 + `translateY(∓10px)`, 0.6 s), auto-ocultar 2 s; color #FFF en `difference` |
| **Avisos de bloqueo** | `.warning` (absolute 100 %, flex centrado, `visibility:hidden` por defecto) > `p.warning_text` Aventa 18 px / 1.4, uppercase, `padding: 0 20px` | móvil / navegador pobre |
| **Retícula dev `#Grid`** | 59 líneas verticales + 59 horizontales `#00FFFF` al 35 %, `z-index 10000` | tecla D, solo dev |

**Detalle:** en Day 034 (sin NEXT) el grupo de botones queda 72 px separado del margen derecho (PREV conserva su `margin-right`; termina en x = 1344 en vez de 1416) **[C]** (`inner-pages.json → outline`).

**Lo que NO existe (para no inventarlo en la skill):** botones con fondo/borde/radio, CTAs, formularios, newsletter, banner de cookies, footer, breadcrumbs, filtros, tarjetas HTML, sliders HTML, marquees, badges, contadores, indicador de scroll, barra de progreso, toggle de sonido o idioma, menú hamburguesa **[C]** (`interactive.json`: solo 36 links y ningún `button`).

---

## 10. Responsive y móvil

- **No hay versión móvil.** En cualquier dispositivo que `ua-parser-js` clasifique como `mobile` o `tablet` (o Safari con `"ontouchstart" in document`, p. ej. iPad; el borrador A decía `ontouchend`, el código dice `ontouchstart`) se muestra **solo** el aviso "THIS SITE IS NOT VIEWABLE ON MOBILE DEVICES. PLEASE USE YOUR DESKTOP BROWSER." en Aventa 18 px / 25.2 px, uppercase, blanco sobre #0F0F0F, texto a la izquierda con 20 px de padding, centrado vertical (y 382–458 de 839) **[C]** (`shots/mobile-hero.jpg`, `sheet-mobile.jpg`, `mobile.json`).
- No se monta nada más (ni cursor, ni loading, ni canvas, ni presets): `isViewable: false`. Las 8 capturas móviles (intro 1–9 s, hero, 3 pasos de scroll) son idénticas; no hay menú ni scroll **[C]**.
- **Safari (de escritorio) e IE** reciben el aviso "not viewable on your browser… I recommend you to use Google Chrome" (texto del bundle, no capturado visualmente **[C código / NV visual]**). Chrome/Edge/Firefox pasan (Firefox no probado **[P]**).
- Escritorio estrecho: como la detección es por UA y no por ancho, una ventana de 768 px muestra el layout escalado (H1 24 px, títulos 96 px, números/link sin escalar) **[C valores / NV visual]**.
- El índice solo responde a `wheel`: ni teclado ni arrastre ni táctil **[C]**.
- **Recomendación propia** si se adapta a móvil: no bloquear; columna única, índice a ~18vw del ancho de pantalla con scroll nativo, presets en una fila fija abajo, 3D con menos geometría y DPR ≤ 1.5, cursor custom solo con `(hover: hover)`.

---

## 11. Páginas interiores

### 11.1 `/about/` — manifiesto (plantilla "statement")
- **Captura:** `shots/inner1-top.jpg`, `sheet-inner1.jpg`, `sheet-transition.jpg` (frames 1000–3500 ms).
- **Estructura:** `div.about` (flex, `align-items: center`, 100 % alto) > `a.about_back` "← BACK" (absolute 48, 53) + `div.about_textWrap` (y 170–730) con 4 bloques `div.about_text-1…4`, cada uno de **2 líneas**.
- **Copy (4 frases, citas parciales):** "I'm Japanese Web Front-End Developer and this is my side project." / "In this project, I make graphic design generated by web technology." / "My goal is to improve my coding skills and sense of art." / "Also, I want to explore the possibilities of expression on the modern web."
- **Composición en escalera/zig-zag:** sangrías 15vw · 20vw · 10vw · 20vw (216 · 288 · 144 · 288 px), `margin-top: 2.5vw` entre bloques → paso 140 px (y 206, 346, 486, 626).
- **Tipografía:** igual que el H1 (Aventa 3.14vw / 1.15 / uppercase / −0.04em); **no hay ningún heading HTML**.
- **Fondo:** la misma escena 3D con otro encuadre, sin presets ni handle. Sin scroll (14 pasos idénticos).
- **Animación:** línea a línea con GSAP (8.3).

### 11.2 `/day/NNN/` — visor de experimento (×34)
- **Captura:** `shots/inner2-top.jpg`, `sheet-inner2.jpg`, `probes/daypages/*.jpg`, `probes/m-daytrans/*`.
- **Estructura:** `div.canvasFrame` (100 %×100 %) con las dos bandas sobre `#MainCanvas` (three.js, a sangre, opaco); `#BackCanvas` queda tapado.
- La obra ocupa el 100 % del viewport; la UI es mínima, efímera (2 s) y en `difference`. Sin título del experimento en HTML (solo la fecha), sin descripción, sin créditos, sin contador n/34.
- Sin scroll; algunas obras reaccionan al mouse (el blob de Day 034 cambia de forma entre capturas, `inner2-scroll-01…14.jpg`) **[P]**.
- Entrada del canvas: fade 0.9 s; salida 0.45 s (CSS).

### 11.3 Diferencias entre plantillas
| Aspecto | Home | About | Day |
|---|---|---|---|
| Capa WebGL | BackCanvas (título 3D + tarjetas) | BackCanvas con otro encuadre | MainCanvas (la obra) |
| Blend de la UI | normal | normal | **difference** |
| Presets / handle | visibles | ocultos / no existe | ocultos / no existe |
| Headings | 1 h1 + 34 h2 | ninguno | ninguno |
| Interacción | rueda, hover, presets | solo BACK | mouse muestra UI; PREV/NEXT/INDEX |

---

## 12. Stack técnico y arquitectura front

| Tecnología | Evidencia | Confianza |
|---|---|---|
| **Nuxt 2 (Vue 2)**, `nuxt generate` (SSG) + SPA | `hero.json → fw.nuxt`, `__NUXT__`; `_nuxt/static/1643609374/…/payload.js` (1643609374 = 2022-01-31 06:09 UTC = `last-modified`); `transition.spa=true` | C |
| **Vuex** (stores `cursor`, `scroll`, `ui`, `theme`, `userenv`) y `<nuxt-link>` | `assets/js/45__nuxt_c17cb55.js`: `targetScroll`, `isOnTitle`, `hasLoadCompleted`, `presets` | C |
| Transiciones Nuxt `css:false` + hooks JS con `sleep(s)` y clases `enter-active/leave-active` | app chunk: `transition:{name:"works"/"about"/"page-canvas", mode:"out-in", css:!1}` | C |
| **three.js r136** (WebGL2) | `canvas[data-engine="three.js r136"]`; vendor `="136"`; `webgl.type=webgl2` | C |
| **GSAP 3.9.1 (core) + CustomEase** | vendor `"3.9.1"`; app `registerPlugin(CustomEase)`, `CustomEase.create("easeOut", …)` | C |
| Scroll suave **propio** (sin Lenis/Locomotive) | `scroll.json → lenisClass:false`; `wheel` capture + `preventDefault` + `translate3d` | C |
| Ticker rAF propio (`fps = 65`) con registro de funciones | app chunk clase Ticker | C |
| Suavizado exponencial (`Math.exp(−alpha·(1/60))`) y resorte críticamente amortiguado | app chunk | C |
| `simplex-noise` (CPU) + simplex 2D/3D GLSL | `new SimplexNoise().noise3D`, chunks `noise2d/noise3d` | C |
| `ua-parser-js` (móvil / IE / Safari) | `_uaParser`, `isMobile`, `isSafari`, `isIE` | C |
| Tweakpane 3.0.7 (debug) | vendor + `createTweak()` sin invocar; `isDevelopment:!1` | C (presente, inactivo) |
| Hosting estático Firebase Hosting + Fastly | `curl -I`: `vary: x-fh-requested-host`, `x-served-by: cache-mfe…`, `max-age=3600`, HTTP/3 | P |
| Único host de red, sin analítica ni CDN externo | `network.json → hosts` (235 requests, todos al mismo host) | C |
| Sin CMS: lista de 34 obras como JSON embebido | `{title, dayNumber, theme, thumbnailSrc, date}` en el bundle | C |

**Falsos positivos descartados** (de `summary.json → libs`): **ScrollTrigger** (solo una referencia interna del core de GSAP; nunca `registerPlugin(ScrollTrigger)`; sin pin-spacers), **WebAudio** (restos de `AudioListener` de three.js; `audioContexts: 0`), **Alpine** y **jQuery** (cadena `jQuery||Zepto` del adaptador de ua-parser-js), **postprocessing (pmndrs)** (no hay `EffectComposer`; el "post" es un quad propio), **CubeTexture/Env** (sin HDR/KTX2/GLB), **IntersectionObserver** (prefetch de `nuxt-link`, no reveals), **Lenis/Locomotive/Barba/Howler**: no existen.

**Arquitectura de código:** componentes Vue por zona (`Loading`, `Cursor`, `BackCanvas`, `MainCanvas`, `ColorPresets` + `ColorBtn`, `Home`/`Works`, `About`, `CanvasFrame`, `MobileWarning`, `Grid`), layout `default` que orquesta el ciclo preloader → `startPage`. Las 34 days están **todas en el bundle principal** (sin code-splitting por experimento). Bundles: `18dcaaf.js` 1.4 MB / 233 KB transferidos (three + GSAP + vendor), `b6157a5.js` 254 KB / 73 KB (Vue/Nuxt), `c17cb55.js` 391 KB / 40 KB (app), `edb5521.js` 0.7 KB.

---

## 13. Rendimiento, accesibilidad y SEO

### 13.1 Rendimiento
- `network.json → perf`: DOMContentLoaded **657 ms**, load **795 ms**, **53 recursos**, **1,280 KB** transferidos en la carga inicial (235 requests en toda la sesión de captura, incluidos prefetch de payloads). JS ≈347 KB comprimidos. Fuentes ~97 KB (3 woff2). Imágenes: las **34 miniaturas** se cargan todas a la vez (`Promise.all`) + `title.png` 44 KB. Sin modelos, video ni audio.
- GPU/CPU: DPR limitado (1.5 fondo / 2 principal); MSAA ×8 en el render-target; el blob de Day 34 recalcula 128×64 vértices + normales por frame en CPU; el `CanvasTexture` de la tira se re-sube cada frame; el ticker corre a dt fijo; cada canvas se apaga cuando no se ve.
- Consola sin errores (`console.json = []`, `errors.json = []`). `cache-control: max-age=3600`; bundles con hash.

### 13.2 Accesibilidad
- **Sin landmarks** (`header/nav/main/footer`) ni ARIA (`dom.html`: 0 `aria-*`). Home: 1 `h1` + 34 `h2` en orden correcto, pero cada h2 contiene el texto **duplicado** (outline + fill) → nombre accesible "Noise Addict Noise Addict 34". About y Day: sin headings. Canvas sin texto alternativo.
- Sin estilos `:focus`/`:focus-visible` y cursor nativo oculto; el índice solo se desplaza con rueda; `user-select: none` global; la UI de los days se esconde a los 2 s; animación continua sin pausa.
- **No respeta `prefers-reduced-motion`** (`css-analysis.json → reducedMotion: []`) ni `prefers-color-scheme`.
- Contraste excelente en default (19.17:1), deficiente en 2 de 7 temas. Bloqueo total de móvil y Safari = barrera de acceso.
- Para la skill: **replicar la estética, no estas carencias** (añadir `aria-hidden` al duplicado, foco visible, teclado/táctil para el índice, `prefers-reduced-motion`, cursor nativo en táctil).

### 13.3 SEO y meta
- `<title>` "Web Graphic Experiments" y `description` "A series of graphic design experiments" **idénticos en todas las rutas**; `canonical` y `og:url` apuntan **siempre a la home**. OG completo (locale, type, title, site_name, description, url, image 1200×630 PNG) + `twitter:card summary_large_image`. Sin JSON-LD, sin manifest, sin `theme-color`; favicon PNG 256×256 también `apple-touch-icon`; `lang="en-US"`.
- HTML inicial trae H1, los 34 títulos con `href`, el about y la fecha de cada día → indexable sin JS. Sin sitemap ni robots.

---

## 14. Cómo replicarlo (receta paso a paso)

### 14.1 Stack recomendado
- **Next.js/React o Nuxt/Vue** (o Vite + vanilla) + **three.js** + **GSAP** (opcional: el 80 % del movimiento es CSS puro). Sin Lenis: scroll virtual propio. Tipografías gratuitas (5.5).
- Mejoras recomendadas sobre el original: `dt` real en los suavizados, teclado/táctil en el índice, `prefers-reduced-motion`, `aria-hidden` en el título duplicado, no bloquear móviles, cargar miniaturas con `loading` progresivo.

### 14.2 Estructura de proyecto
```
src/
  styles/tokens.css          (sección 15)
  components/Preloader, Cursor, BackCanvas(three), Works, WorkRow, ColorPresets, ColorBtn,
             CoverWrap, About, CanvasFrame
  lib/ticker.js  smooth.js (exp/spring)  store (cursor, scroll, ui, theme)
  webgl/title.js  thumbs.js  day-base.js  shaders/*.glsl
public/ fonts/, svg/title.svg, thumbnails/dayN.webp (1024×576)
```

### 14.3 Orden de construcción
1. Tokens + `.stage` fijo 100vw×100vh con unidades `--u/--r` (4.6).
2. Tipografía (3 familias) y layout 50/50 (H1 + índice) con medidas vw.
3. Fila del índice con título doble outline/fill y números volados.
4. Scroll virtual (R2) y `translate3d` de la lista.
5. Cursor `difference` con 3 estados (R3) y botón magnético (R5).
6. Cover-wipe con clases `enter-active/leave-active` (R1) y transición de rutas con `sleep`.
7. Escena three: título extruido + tira de miniaturas (R6, R7) sincronizada con `progress`.
8. Presets de tema (GSAP 1.2 s + `localStorage`).
9. Visor de days: `MainCanvas` + render-target MSAA + quad (R8) y marco que se auto-oculta.
10. Pulido: bloqueo/aviso opcional, a11y, reduced-motion.

### 14.4 Snippets ORIGINALES (valores medidos)

**R1. Cover reveal (CSS puro)**
```html
<h1 class="title">
  <div class="cover-wrap"><span class="cover-text">A collection of</span></div>
  <div class="cover-wrap"><span class="cover-text">web graphic experiments</span></div>
</h1>
```
```css
.cover-wrap{position:relative;display:inline-block;vertical-align:top;overflow:hidden}
.cover-text{display:inline-block;vertical-align:top}
.cover-wrap::after{content:"";position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
@keyframes cover-out {to{transform:translate3d(0,-101%,0)}}
@keyframes cover-in  {from{transform:translate3d(0,101%,0)}}
@keyframes wrap-in   {from{opacity:0;transform:translate3d(0,10%,0)}}
@keyframes wrap-out  {to{opacity:0;transform:translate3d(0,-10%,0)}}
.enter-active .cover-wrap{animation:wrap-in .8s cubic-bezier(.6,.1,.1,1) forwards}
.enter-active .cover-wrap::after{opacity:1;animation:cover-out .8s .4s cubic-bezier(.6,.1,.1,1) forwards}
.leave-active .cover-wrap::after{opacity:1;animation:cover-in .8s cubic-bezier(.3,.1,.2,1) forwards}
.leave-active .cover-wrap{animation:wrap-out .4s .8s cubic-bezier(.6,.1,.1,1) forwards}
```
```js
const sleep = s => new Promise(r => setTimeout(r, s * 1000));
async function run(el, cls, s){ el.classList.add(cls); await sleep(s); el.classList.remove(cls); }
// entrada: run(home,'enter-active',1.2) · salida: run(home,'leave-active', toDay ? 1.6 : 1.2)
```

**R2. Scroll virtual con inercia exponencial**
```js
const works = document.querySelector('.works');
let target = 0, pos = 0, max = 0, progress = 0;
const measure = () => { max = Math.max(0, Math.floor(works.offsetHeight - innerHeight)); };
addEventListener('wheel', e => {
  e.preventDefault();
  target = Math.min(Math.max(target + Math.max(-500, Math.min(500, e.deltaY)), 0), max);
}, { passive: false, capture: true });
let last = performance.now();
(function tick(now){
  const dt = Math.min((now - last) / 1000, 0.05); last = now;
  const k = Math.exp(-10 * dt);                 // alphaSpeed 10 (original: dt fijo 1/60 → 0.846)
  pos = target + (pos - target) * k;
  works.style.transform = `translate3d(0,${-pos}px,0)`;
  progress = max ? pos / max : 0;               // úsalo para sincronizar WebGL
  requestAnimationFrame(tick);
})(last);
measure(); addEventListener('resize', measure);
```

**R3. Cursor punto `difference`**
```css
body.no-cursor, body.no-cursor a{cursor:none}
.cursor{position:absolute;left:-7.5px;top:-7.5px;z-index:10000;pointer-events:none;mix-blend-mode:difference}
.cursor_dot{width:15px;height:15px;border-radius:50%;background:#fff;opacity:0;
  transition:transform .3s cubic-bezier(.3,.1,.2,1),opacity .3s cubic-bezier(.3,.1,.2,1)}
.cursor.show .cursor_dot{opacity:1}
.cursor.on-title .cursor_dot{transform:scale3d(3.5,3.5,1)}
.cursor.on-text  .cursor_dot{transform:scale3d(2.5,2.5,1)}
.cursor.on-color .cursor_dot{transform:scale3d(3.5,3.5,1);opacity:.15}
```
```js
const c = document.getElementById('jsCursor'); let mx=0,my=0,x=0,y=0;
addEventListener('mousemove', e => { mx=e.clientX; my=e.clientY; c.classList.add('show'); });
(function loop(){ const k=Math.exp(-40/60); x=mx+(x-mx)*k; y=my+(y-my)*k;
  c.style.transform=`translate3d(${x}px,${y}px,0)`; requestAnimationFrame(loop); })();
document.querySelectorAll('[data-cursor]').forEach(el=>{
  const s = el.dataset.cursor;                  // title | text | color
  el.addEventListener('mouseenter',()=>c.classList.add('on-'+s));
  el.addEventListener('mouseleave',()=>c.classList.remove('on-'+s));
});
```

**R4. Título sólido ↔ contorno fantasma**
```html
<a class="idx-row" href="/day/034/">
  <h2 class="idx-title"><span class="ghost" aria-hidden="true">Noise Addict</span><span class="solid">Noise Addict</span></h2>
  <span class="idx-num">34</span>
</a>
```
```css
.idx-row{display:inline-flex;align-items:flex-start;height:10.5vw;overflow:hidden}
.idx-title{position:relative;margin-top:-1.3vw;font:900 12.5vw/1 "Big Shoulders Display",sans-serif;text-transform:uppercase;white-space:nowrap}
.ghost{position:absolute;left:0;top:0;color:transparent;-webkit-text-stroke:1.5px #fff;opacity:0}
.ghost,.solid{transition:opacity .3s cubic-bezier(.3,.1,.2,1)}
@media (hover:hover){.idx-row:hover .ghost{opacity:.35}.idx-row:hover .solid{opacity:0}}
.idx-num{margin-left:calc(100vw/60);padding-right:5px;font:italic 22px/1 "Instrument Serif",serif;letter-spacing:.04em}
```

**R5. Botón magnético que atrapa al cursor** (el centro se calcula sobre el elemento de 24 px; el área de 64 px solo decide entrada/salida)
```js
function magnet(root, area, inner, setCursorTarget){
  let inside=false, bx=0, by=0; const k=0.8, k2=1.2, f=Math.exp(-10/60);
  area.addEventListener('mouseenter',()=>inside=true);
  area.addEventListener('mouseleave',()=>inside=false);
  (function loop(){
    let tx=0, ty=0;
    if(inside){
      const r=root.getBoundingClientRect(), cx=r.left+r.width/2, cy=r.top+r.height/2;
      tx=(mouse.x-cx)*(1-k); ty=(mouse.y-cy)*(1-k);           // el botón sigue el 20 % del offset
      setCursorTarget(cx+tx*k2, cy+ty*k2);                     // el cursor se ancla cerca del centro
    }
    bx=tx+(bx-tx)*f; by=ty+(by-ty)*f;
    inner.style.transform=`translate3d(${bx}px,${by}px,0)`;
    requestAnimationFrame(loop);
  })();
}
```

**R6. Título 3D extruido con degradado de profundidad (three.js)**
```js
import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
const renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:false});
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
const W = 350, aspect = innerWidth / innerHeight;
const cam = new THREE.OrthographicCamera(-W/2, W/2, W/aspect/2, -W/aspect/2, .1, 1e4); cam.position.set(0,0,1000);
const svg = await new SVGLoader().loadAsync('/svg/title.svg');
const geo = new THREE.ExtrudeGeometry(svg.paths[0].toShapes(false), {depth:30, steps:1, curveSegments:10, bevelEnabled:false});
geo.scale(1,-1,1); geo.deleteAttribute('normal');
const p = geo.attributes.position, uv = geo.attributes.uv;
for (let i=0;i<p.count;i++) uv.setXY(i, p.getY(i)/100, p.getZ(i)/30);   // uv.y = profundidad 0..1
const mat = new THREE.ShaderMaterial({
  side: THREE.DoubleSide,
  uniforms:{ uFront:{value:new THREE.Color('rgb(90,90,90)')}, uBack:{value:new THREE.Color('rgb(15,15,15)')},
             uLeave:{value:1}, uPivot:{value:1} },
  vertexShader:`varying vec2 vUv; varying float vM; uniform float uLeave, uPivot;
    void main(){ vUv=uv; float x=position.x/650.; x = uPivot==0. ? x : 1.-x;
      float l=uLeave*1.4; float m=smoothstep(l-.4,l,x); vM=clamp(m,0.,1.);
      vec3 q=position; q.z-=10.*(1.-m); gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.); }`,
  fragmentShader:`precision mediump float; varying vec2 vUv; varying float vM; uniform vec3 uFront,uBack;
    void main(){ float t=pow(vUv.y,5.); gl_FragColor=vec4(mix(uBack,uFront,clamp(t*vM,0.,1.)),1.); }`
});
const title = new THREE.Mesh(geo, mat);
title.rotation.set(-0.3*Math.PI, 0, 0.15*Math.PI); title.position.set(-250,10,-50); scene.add(title);
// entrada: gsap.to(mat.uniforms.uLeave,{value:0,duration:3.2,ease:'easeOut'})  (CustomEase de 8.8)
// cámara con resorte crítico (alpha 12, omega .4):
const v={x:0,y:0}, pos={x:0,y:0}, w=.4, dt=12/60;
function springCam(tx,ty){ for(const a of ['x','y']){ const t=a==='x'?tx:ty;
  v[a]=(v[a]-(pos[a]-t)*w*w*dt)/((1+w*dt)**2); pos[a]+=v[a]; }
  cam.position.set(pos.x,pos.y,1000); cam.lookAt(scene.position); }
// en el tick: springCam(-0.2*(mouse.x-innerWidth/2), 0.2*(mouse.y-innerHeight/2));
```

**R7. Tira de miniaturas en Canvas 2D sincronizada con el scroll + duotono**
```js
const cvs = document.createElement('canvas'); cvs.width = 1936; cvs.height = 288;   // 3*512 + 4*100
const ctx = cvs.getContext('2d'), tex = new THREE.CanvasTexture(cvs);
tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = false;
function draw(progress){
  const t = progress * (imgs.length - 3), i = Math.floor(t), f = t - i;
  ctx.clearRect(0,0,1936,288); ctx.save(); ctx.translate(-f*(512+100), 0);
  for (let k=0;k<4 && i+k<imgs.length;k++) ctx.drawImage(imgs[i+k], 100+k*(512+100), 0, 512, 288);
  ctx.restore(); tex.needsUpdate = true;      // imgs = miniaturas 1024×576 en orden Day 34 → 01
}
// plano: new PlaneGeometry(450, 450*288/1936, 50, 1), mismas rotación; position (0,10,10); transparent
```
```glsl
// vertex: onda en Z
pos.z += 10.0 * (1.0 + sin(pos.x * 0.04 - uTime)) * 0.5;
// fragment: duotono por luminancia (la tira se pre-oscurece con ctx.filter brightness(50%) contrast(200%))
vec4 tex = texture2D(uMap, vUv);
float l = clamp(length(tex.rgb), 0.0, 1.0);
gl_FragColor = vec4(mix(uBack * 1.1, uFront * 1.1, l), tex.a * (1.0 - uLeave));
```

**R8. N escenas → 1 canvas con MSAA y quad de ajuste de aspecto**
```js
const rt = new THREE.WebGLRenderTarget(w*dpr, h*dpr, {format:THREE.RGBAFormat}); rt.samples = 8;
const quad = new THREE.Mesh(new THREE.PlaneGeometry(2,2), new THREE.ShaderMaterial({
  uniforms:{map:{value:rt.texture}, res:{value:new THREE.Vector2(w,h)}, ar:{value:1}},
  vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position,1.);}',
  fragmentShader:`uniform sampler2D map;uniform vec2 res;uniform float ar;varying vec2 vUv;
    void main(){vec2 uv=vUv-.5;float sy=res.x>=res.y?(res.x/res.y)/ar:1.;float sx=res.x<res.y?(res.y/res.x)/ar:1.;
      uv/=vec2(sx,sy);gl_FragColor=texture2D(map,uv+.5);}`}));
// frame: renderer.setRenderTarget(rt); renderer.render(dayScene,dayCam);
//        renderer.setRenderTarget(null); renderer.render(quadScene,quadCam);
```

**R9. Matcap por rampa 1D + fresnel (blob tipo Day 034)**
```glsl
float d = clamp(dot(normalize(vNormal), vec3(0.,0.,1.)), 0.0, 1.0);
float grain = 0.9 + 0.1 * fract(sin(dot(vUv*5.0, vec2(12.9898,78.233))) * 43758.5453);
vec3 c = texture2D(uRamp, vec2(d * grain, 0.5)).rgb + 0.5 * pow(1.0 - d, 5.0);
gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
```

**R10. UI que se auto-oculta por inactividad**
```js
let shown = performance.now(), visible = true;
addEventListener('mousemove', () => { shown = performance.now(); if(!visible){ frame.classList.remove('hide'); visible = true; } });
setInterval(() => { if (visible && performance.now() - shown > 2000) { frame.classList.add('hide'); visible = false; } }, 100);
// .frame{transition:opacity .6s cubic-bezier(.3,.1,.2,1),transform .6s cubic-bezier(.3,.1,.2,1)}
// .frame-top.hide{opacity:0;transform:translate3d(0,-10px,0)} .frame-bottom.hide{opacity:0;transform:translate3d(0,10px,0)}
```

---

## 15. Design tokens

```css
:root {
  /* color */
  --bg: #0F0F0F;            /* fondo y clear color WebGL (tema Ash) */
  --fg: #FFFFFF;            /* texto, UI, cursor, cortinillas, barra de loading */
  --scene-front: #5A5A5A;   /* canto iluminado de las letras 3D (tema Ash) */
  --card-dark: #101010;     /* duotono tarjetas: back×1.1 */
  --card-light: #636363;    /* duotono tarjetas: front×1.1 */
  --ghost-stroke: rgba(255,255,255,.35);   /* contorno fantasma de título en hover */
  --glass: rgba(255,255,255,.01);          /* píldora de presets (+ blur 5px) */
  --cursor-dim: .15;                       /* opacidad del cursor sobre swatches */
  --dev-grid: rgba(0,255,255,.35);
  /* temas (back / front) */
  --t1-back:#0F0F0F; --t1-front:#5A5A5A;   /* Ash */
  --t2-back:#646464; --t2-front:#787878;   /* Light Ash */
  --t3-back:#050D19; --t3-front:#ADBACC;   /* Dark Navy */
  --t4-back:#A3B1BF; --t4-front:#869CB3;   /* Pale Blue */
  --t5-back:#BFA3AA; --t5-front:#B38691;   /* Pale Pink */
  --t6-back:#F00A0A; --t6-front:#8C0000;   /* Vivid Red */
  --t7-back:#0A0AF0; --t7-front:#00008C;   /* Vivid Blue */

  /* tipografía */
  --font-ui: "Aventa", "Urbanist", sans-serif;
  --font-display: "Arges Condensed Black", "Big Shoulders Display", "League Gothic", sans-serif;
  --font-num: "Oroban Masuria", "Instrument Serif", serif;
  --fs-display: 12.5vw;     /* 180px @1440, lh 1, uppercase */
  --fs-statement: 3.14vw;   /* 45.2px @1440, lh 1.15, uppercase */
  --fs-visor-date: 6vh;     /* 54px @900 */
  --fs-visor-btn: 3vh;      /* 27px @900 */
  --fs-loading: 32px;
  --fs-small: 18px;         /* link, handle, avisos (lh 1.2 / 1 / 1.4) */
  --fs-num: 22px;  --ls-num: .04em;
  --stroke-ghost: 1.5px;
  --optical-indent: -0.04em;

  /* retícula y espaciado */
  --u: calc(100vw / 60);    /* 24px @1440 */
  --r: calc(100vh / 60);    /* 15px @900 */
  --margin-x: 3.3333vw;     /* 2u */
  --gutter-x: 1.6667vw;     /* 1u */
  --col-half: 50vw;
  --top-line: calc(6.6667vh - 0.5vw);   /* H1 y about_back */
  --list-pad-y: calc(-2px + 6.6667vh);
  --row-h: 10.5vw;  --row-gap: 1vw;  --title-shift: -1.3vw;
  --link-gap: 30px; --line-gap: 3px;
  --frame-h: 8.3333vh;  --btn-gap: 5vw;
  --about-indent-1: 15vw; --about-indent-2: 20vw; --about-indent-3: 10vw; --about-indent-4: 20vw; --about-gap: 2.5vw;

  /* radios y tamaños fijos */
  --radius-pill: 23px;      /* píldora de presets */
  --radius-round: 50%;      /* cursor y swatches */
  --cursor-size: 15px;
  --swatch: 24px; --swatch-visible: 17px; --swatch-gap: 35px; --swatch-gap-open: 40px; --magnet-area: 64px;
  --rule: 1px;              /* filete del link; barra del loading 2px */

  /* easings */
  --ease-ui: cubic-bezier(.3,.1,.2,1);      /* hover, cursor, cover-in, canvas, bandas */
  --ease-enter: cubic-bezier(.6,.1,.1,1);   /* cover-wrap-in / cover-out / fades de entrada */
  --ease-loading: cubic-bezier(.4,.1,.2,1);
  /* GSAP CustomEase "easeOut": M0,0 C0.2,0.1 0.282,0.674 0.44,0.822 0.632,1.002 0.818,1.001 1,1 */

  /* duraciones */
  --d-micro: .3s;  --d-frame: .6s;  --d-cover: .8s;  --d-cover-delay: .4s;  --d-cover-out-delay: .8s;
  --d-wrap-out: .4s;  --d-canvas-in: .9s;  --d-canvas-out: .45s;  --d-fade: 1.2s;
  --d-about-in: .9s;  --d-about-out: .6s;  --stagger-in: .045s;  --stagger-out: .025s;
  --d-loading-loop: 1.6s;  --d-theme: 1.2s;
  --d-title-in: 3.2s;  --d-thumbs-in: 1.6s;  --d-title-out: 3.6s;  --d-thumbs-out: 1.8s;
  --d-home-enter: 1.2s;  --d-home-leave: 1.2s;  --d-home-leave-to-day: 1.6s;
  --ui-autohide: 2s;  --preloader-min: 1s;  --start-delay: .8s;

  /* suavizados por update (dt 1/60) y límites */
  --alpha-scroll: 10;  --alpha-cursor: 40;  --alpha-magnet: 10;  --wheel-clamp: 500px;
  --spring-omega: .4;  --spring-alpha: 12;

  /* z-index */
  --z-canvas: 1;  --z-pagewrap: 1;  --z-presets: 10;  --z-loading: 9999;  --z-cursor: 10000;  --z-dev-grid: 10000;
}
```

---

## 16. Patrones reutilizables para skills

- `tipografia-display-gigante` — títulos ultra condensados a 12.5vw (180 px) con `line-height: 1`, uppercase y recorte de fila (`overflow:hidden` + `margin-top: −1.3vw`); índice de la home.
- `lista-indice-proyectos` — índice vertical a pantalla partida 50/50 (enunciado a la izquierda, 34 títulos a la derecha) con número itálico volado; se implementa con filas `inline-flex` de 10.5vw y números `align-items: flex-start`.
- `titulo-contorno-fantasma-hover` — (nuevo) el título alterna sólido ↔ contorno con dos spans superpuestos (`-webkit-text-stroke: 1.5px`, opacity 0.35, 0.3 s `(.3,.1,.2,1)`), bajo `@media (hover:hover)`.
- `cover-wipe-bloque-blanco` — (nuevo) cortinilla de rectángulo blanco por bloque de texto con `.cover-wrap::after` (`cover-out`/`cover-in`, 0.8 s, delay 0.4 s); marca de la UI en entrada y salida.
- `reveal-lineas-splittext` — about línea a línea: `p{overflow:hidden}` > `span` de `y:101%` → 0, 0.9 s, stagger 0.045 s con CustomEase (sin SplitText: líneas escritas a mano).
- `transicion-pagina-overlay` — cortinillas blancas + `mode:"out-in"` con hooks JS (`sleep`) y clases `enter-active/leave-active`; 1.2 s (1.6 s hacia un day).
- `preloader-barra-progreso` — texto "LOADING" con subrayado de 2 px que barre en bucle (indeterminado, 1.6 s `(.4,.1,.2,1)`); sale con x 100 % y fade; mínimo 1 s por temporizador.
- `smooth-scroll-custom` — scroll virtual propio: `wheel` con `preventDefault`, clamp ±500, `exp(−10·dt)` hacia el objetivo y `translate3d` en la lista.
- `scroll-virtual-webgl` — el `progress = scroll/max` del scroll virtual alimenta la tira de miniaturas 3D (`t = progress·(N−3)`).
- `escena-3d-scroll-driven` — tira de tarjetas 3D que avanza con el scroll (Canvas 2D como `CanvasTexture`), con onda senoidal en Z y duotono por shader.
- `hero-3d-interactivo` — escena three.js de fondo con parallax de cámara por resorte críticamente amortiguado (±0.2 del offset del mouse).
- `titulo-3d-extruido-svg` — (nuevo) título SVG extruido (`ExtrudeGeometry` depth 30, sin luces) con degradado de profundidad `pow(uv.y,5)` y wipe de entrada/salida por hundimiento en Z (`smoothstep` + `leaveTween`).
- `cursor-custom` — punto de 15 px que sigue al mouse con lag exponencial (alpha 40) y estados por clase (`on-title` ×3.5, `on-text` ×2.5, `on-color` ×3.5 + 15 %).
- `cursor-blend-difference` — el cursor (y la UI del visor) con `mix-blend-mode: difference` se invierte sobre cualquier fondo, claro u oscuro.
- `boton-magnetico` — swatches que se desplazan hacia el mouse (20 % del offset) y atraen al cursor (k=0.8, k2=1.2, área 64 px, resorte alpha 10).
- `selector-tema-color-webgl` — (nuevo) 7 presets front/back que cambian uniforms de color y clear color con GSAP 1.2 s `sine.inOut` y persisten en `localStorage`; la UI HTML no cambia.
- `ui-autoocultable-por-inactividad` — (nuevo) marco de fecha + navegación que aparece con `mousemove` y se esconde a los 2 s (opacity + 10 px), 0.6 s.
- `canvas-render-target-quad` — (nuevo) N escenas independientes renderizadas a un `WebGLRenderTarget` MSAA ×8 y mostradas con un quad a pantalla completa que corrige aspecto; un solo `WebGLRenderer`.
- `matcap-rampa-1d` — (nuevo) material barato: color = lookup en rampa 1D por `dot(normal, vista)` + fresnel; usado en el blob de Day 034.
- `shader-displacement-imagen` — desplazamiento por ruido simplex (CPU en el blob, bandas por semilla en el fondo) en Day 034.
- `shader-rgb-shift` — aberración cromática por canal (`rScale/gScale/bScale`) en experimentos (p. ej. Day 016) **[P]**.
- `texto-vertical-rotado` — (nuevo; no es japonés) handle social con `rotate(-90deg)` y `transform-origin: left top`, que se lee de abajo a arriba.
- `grid-editorial-columnas` — retícula 60×60 en vw/vh (1.6667) con overlay de desarrollo activable con la tecla D.
- `bloqueo-movil-aviso` — (nuevo) detección por user agent (`ua-parser-js`) y aviso a pantalla completa en vez de layout móvil (antipatrón a no copiar; sí el aviso estilizado).
- `galeria-webgl-infinita` — no aplica estrictamente: la tira de 34 miniaturas es finita y ligada al scroll; se anota para no confundirla con una galería infinita.

---

## 17. Evidencia, verificación e incertidumbres

> **Evidencia cruda no incluida en el repo.** Los archivos citados en este análisis (`hero.json`, `motion.json`, `fluid-type.json`, `css-analysis.json`, `network.json`, `all.css`, `extra/*`, `shaders-*.glsl`, bundles de JS, etc.) provienen de la captura original y **no se distribuyen**. Solo se incluyen las capturas de pantalla en `referencias/capturas/p5aholic-experiments/`: `shots/`, las hojas `sheet-*.jpg` y los sondeos/imágenes citados en `probes/` y `extra/` (misma ruta relativa que en el texto; un nombre sin directorio se busca en esas carpetas). Cualquier otra ruta es solo trazabilidad y no se puede abrir.

### 17.1 Qué se verificó y cómo (≥ 30 afirmaciones contrastadas)
| # | Afirmación | Método | Resultado |
|---|---|---|---|
| 1 | Fuentes: 3 `@font-face`, `font-display: swap` | `all.css` líneas 11–13 | OK |
| 2 | `body` Aventa, `overscroll-behavior: none`, `no-cursor` | `all.css` líneas 14–15 | OK |
| 3 | 3 curvas CSS (9 / 5 / 1 usos) | `grep -o cubic-bezier all.css \| uniq -c` | OK |
| 4 | Cover-wrap: valores 0.8 s, delay 0.4 s, `cover-wrap-out` 0.4 s delay 0.8 s | `all.css` | OK |
| 5 | Cursor: 15 px, z 10000, estados 3.5 / 2.5 / 3.5 + .15, 0.3 s | `all.css` líneas 53–58 | OK |
| 6 | Loading: 32 px, `padding-bottom 5px`, barra 2 px, 1.6 s infinite | `all.css` líneas 59–62 | OK |
| 7 | Presets: píldora radius 23, blur 5, escala .9/.8, 35/40 px, zona 43.3333vw × 110 | `all.css` líneas 73–80 | OK |
| 8 | H1 3.14vw, lh 1.15, margen −0.04em, línea 3 px, link 30 px | `all.css` líneas 88–95 | OK |
| 9 | Fila 10.5vw + 1vw, título 12.5vw, `margin-top −1.3vw`, número 22 px/.04em | `all.css` líneas 102–114 | OK |
| 10 | About: sangrías 15/20/10/20vw, `margin-top 2.5vw`, spans a 101 % | `all.css` líneas 118–126 | OK |
| 11 | Visor: 8.3333vh, padding 1.6667vw, fecha 6vh, botones 3vh, `margin-right 5vw` | `all.css` líneas 137–150 | OK |
| 12 | Sin `clamp()`; sin breakpoints de ancho | `css-analysis.json` | OK |
| 13 | Wheel: capture + `passive:false`, `preventDefault`, clamp ±500 | app chunk `onWheel` | OK |
| 14 | Scroll: store `new Alpha(0,10)`; `constrain(target,0,max)`; `progress=scroll/max` | app chunk | OK |
| 15 | Cursor: store con `{x:0,y:0}, 40` | app chunk | OK |
| 16 | `Math.exp(-alphaSpeed*(1/60))` (dt fijo) | app chunk | OK |
| 17 | Ticker `fps = 65` | app chunk | OK; añadida consecuencia a 144 Hz |
| 18 | `autoHideUIInterval: 2e3` y `addOnMove` | app chunk | OK |
| 19 | `CustomEase.create("easeOut", …)` y `"easeOut2"` | app chunk | OK; `easeOut2` sin usar |
| 20 | `stagger .045` (×2: enter y `canStartPage`) y `.025` | app chunk | OK |
| 21 | GSAP 3.9.1; three REVISION 136 | grep en `18dcaaf.js` | OK |
| 22 | BackCanvas: `alpha:false, antialias:true, stencil:false`, DPR 1.5, ortográfica, `sceneWidth 350`, z 1000 | app chunk | OK (A: "perspectiva" era incorrecto) |
| 23 | MainCanvas: `antialias:false`, `samples = 8`, DPR 2 | app chunk | OK |
| 24 | Título: depth 30, curveSegments 10, rotación −0.3π / 0.15π, posición (−250,10,−50) | app chunk | OK |
| 25 | Tira: plano `450 × 450·288/1936`, 50 seg., canvas 3·512+4·100, `ctx.filter brightness(50%) contrast(200%)` | app chunk | OK |
| 26 | Parallax: `tween({x:0,y:0}, 12, .4)`, objetivo `.2·−e`, `.2·n`; `lookAt(scene.position)` | app chunk | OK |
| 27 | Shaders #0–#3 (smoothstep 1.4/0.4, `pow(uv.y,5)`, onda 10·0.04, duotono ×1.1) | `shaders-runtime.glsl` | OK |
| 28 | Timer del preloader: `sleep(1)` + `sleep(.8)`; `ui/startPage` | app chunk | OK |
| 29 | Transición `works`: enter 1.2 s; leave 1.6 s si el destino incluye "day" | app chunk | OK |
| 30 | `canvas.leave({duration:3.6})`, espera 3.6 s; vuelta con 0.6 s + `enter()`; tira = 0.5×duración | app chunk | OK |
| 31 | `page-canvas`: enter `sleep(.9)`; leave `sleep(.9)` | app chunk | OK |
| 32 | Presets y `localStorage` `frontColor/backColor` | `2_…_state.js` + app chunk | OK |
| 33 | Datos de las 34 obras, temas, fechas | regex sobre el bundle (34 registros) | OK; recuento de tema 17/17 |
| 34 | Magnet: `k:.8, k2:1.2`, área 64 px, `getBoundingClientRect` del `$el` | app chunk | OK (con matiz) |
| 35 | Safari/móvil: `ontouchstart` | app chunk `userenv` | A corregido |
| 36 | Contrastes WCAG de los 7 temas | cálculo Python con la fórmula WCAG | OK (todos coinciden) |
| 37 | Miniaturas webp 1024×576 | `file extra/thumbs/*.webp` | OK; B corregido |
| 38 | Fuentes: vendor Blaze Type / Adèle Type | `fc-scan` | OK (Aventa: solo parcial) |
| 39 | `sitemap.xml` / `robots.txt` = HTML de la SPA | `extra/*` | OK |
| 40 | Sin errores de consola | `console.json`, `errors.json` | OK |

Capturas revisadas: `sheet-intro`, `sheet-scroll-a`, `sheet-transition`, `sheet-inner2`, `sheet-mobile` (no existen `sheet-scroll-b` ni `sheet-hover` en esta captura; se usaron `shots/` individuales), `desktop1920-top`, `probes/theme/theme-red`, `presets-hover`, `probes/daypages/day001/day016/day034-ui`, `probes/m-hover/hover-title-03`, `probes/m-daytrans/go-04`.

### 17.2 Correcciones hechas a los borradores
1. **A, cámara:** decía "vistas desde arriba en perspectiva"; el `BackCanvas` usa `OrthographicCamera` (sceneWidth 350). El aspecto oblicuo viene de rotar la geometría, no de perspectiva.
2. **A, conteo de temas de obra:** "19 white / 15 black" → **17 / 17** (conteo por script sobre los 34 registros). Además, `theme` no es el color del fondo del experimento.
3. **B, tamaño de miniaturas:** "512×288" → los archivos son **1024×576**; 512×288 es el tamaño con el que se dibujan en el canvas 2D (1936×288).
4. **A, Safari táctil:** `ontouchend` → el código usa **`"ontouchstart" in document`**.
5. **A, propósito del preloader:** decía que tapa la carga real de assets; en realidad es un **temporizador (1 s + 0.8 s)**, no espera a los assets.
6. **B, conteos de easing:** "easeOut 56 usos, sine.inOut 8" estaban inflados ×4 por bundles duplicados; **reales: 14 y 2** en el app chunk.
7. **B, fade del canvas:** atribuía el `gsap.fromTo(opacity, 0.9 s)` al `BackCanvas`; pertenece al contenedor de **`MainCanvas`** (el BackCanvas solo alterna `visibility`).
8. **B, receta del botón magnético:** el centro se calcula sobre el elemento de **24 px** (`$el`), no sobre la zona de 64 px (que solo gestiona enter/leave); corregida la receta R5.
9. **B, tope de 65 fps:** a 60 Hz no actúa; a monitores de alta frecuencia (144 Hz) reduce los updates a ~48/s y, con `dt` fijo, ralentiza todo; añadido como advertencia de réplica.
10. **A, parámetros de suavizado:** A mencionaba "tween (12, 0.4)" y "(0, 10)" sin atribuirlos: el primero es el **resorte de la cámara** (alpha 12, omega 0.4), el segundo el scroll (alpha 10); el cursor usa suavizado exponencial alpha 40.
11. **A, estados del cursor:** el store tiene además un estado `isOnArrow` sin CSS asociado; documentado para no inventarle estilo.
12. **A/B, dirección del barrido 3D:** quedaba "no verificada"; por lectura del shader #0 con `pivot` 1 (entrada) y 0 (salida), ambos avanzan de izquierda a derecha en x de geometría **[P]**.
13. **A/B, recorte de tiempos:** consolidada una única línea de tiempo del intro (8.1) y un único catálogo de duraciones (8.8); el borrador A mezclaba "0.9 s" de fade de canvas sin distinguir MainCanvas/CanvasFrame.

### 17.3 Lo que queda dudoso o no verificado
- **Identidad de la sans hairline** del título 3D/OG **[NV]**; crédito de diseñadores de **Aventa** (Watkins/Luff) proviene del borrador A, no re-verificado **[P]**.
- Uso visual del campo `theme` de cada obra **[NV]**.
- Aspecto en ventanas de escritorio de 768–1024 px (solo hay valores numéricos) **[NV]**; Firefox no probado **[P]**.
- Foco con Tab dentro de la lista traducida **[NV]**.
- Temas Light Ash, Pale Pink y Vivid Blue: valores confirmados, **sin captura propia**.
- Los **34 experimentos** se documentaron por sistema, no uno a uno (solo Day 034 a fondo; 033, 016, 001 por frames). Los shaders de las otras 33 existen en el bundle sin analizar.
- Hosting Firebase/Fastly **probable**, no confirmado.
- Duración real del scroll a 60 fps (la captura fue a ~37 fps con `dt` fijo): la forma de la curva es segura, el tiempo absoluto no.
- Intervalo exacto del `resizeChecker` (B afirmaba 500 ms) no re-verificado.
- Si el hover sobre un título afecta a la escena 3D: no se observó nada más allá de los cambios ligados al scroll **[NV]**.

### 17.4 Fallos de captura
- Sin errores de captura: `errors.json = []`, `console.json = []`, 84 capturas. No hubo banner de cookies que ocultar (el sitio no tiene).
- Las capturas móviles son idénticas por diseño (el sitio bloquea móviles), no por fallo.
- En `desktop-hero.jpg` no aparece el cursor (aún sin `mousemove`); en capturas posteriores el punto está en 720,450 (donde quedó el mouse).
- Las hojas de contacto `sheet-scroll-b` y `sheet-hover` no existen en esta captura; se sustituyeron por capturas individuales de `shots/` y `probes/`.
- Tiempos de intro ±300 ms por captura headless a ~37 fps.
