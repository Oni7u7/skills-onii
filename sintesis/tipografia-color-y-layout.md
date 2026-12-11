# Síntesis transversal: tipografía, color y layout

Comparativa de los sistemas visuales de 14 sitios de referencia: grids, escalas tipográficas, paletas, texturas y voz. Cierra con tokens base recomendados para una skill de diseño.

Convenciones: cada dato cita su sitio con enlace relativo. Los valores son los medidos en cada análisis (desktop = 1440 px y móvil = 412 px, salvo que se indique). `[P]` = estimado/visual, `[NV]` = no verificado en el análisis original. Los snippets de la sección final son propios, no copiados de ningún sitio.

## 0. Índice de fuentes

| Sitio | Análisis |
|---|---|
| Locomotive | [locomotive](../analisis/01-estudios-agencias/locomotive.md) |
| Utsubo | [utsubo](../analisis/01-estudios-agencias/utsubo.md) |
| Homunculus | [homunculus](../analisis/01-estudios-agencias/homunculus.md) |
| Shader | [shader](../analisis/01-estudios-agencias/shader.md) |
| Unseen | [unseen](../analisis/01-estudios-agencias/unseen.md) |
| Junni | [junni](../analisis/01-estudios-agencias/junni.md) |
| Oryzo | [oryzo](../analisis/02-producto-marca-campana/oryzo.md) |
| Google Caps | [google-caps](../analisis/02-producto-marca-campana/google-caps.md) |
| Kokuyo | [kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) |
| Summer Afternoon | [summer-afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) |
| p5aholic experiments | [p5aholic-experiments](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) |
| SBS Story Line | [sbs-storyline](../analisis/03-laboratorios-experiencias/sbs-storyline.md) |
| Guillaume Gouessan | [guillaumegouessan](../analisis/04-portafolios-creativos/guillaumegouessan.md) |
| Tao Tajima | [taotajima](../analisis/04-portafolios-creativos/taotajima.md) |

## 1. Hallazgos clave

1. **Casi nadie usa un grid de 12 columnas "de manual".** Solo [Locomotive](../analisis/01-estudios-agencias/locomotive.md) (12/8/4), [Oryzo](../analisis/02-producto-marca-campana/oryzo.md) (16/4) y [Google Caps](../analisis/02-producto-marca-campana/google-caps.md) (12/4, componentes Glue) tienen retícula explícita. El resto compone con posicionamiento absoluto sobre un canvas 3D, una columna central o módulos propios.
2. **El tamaño se escala con el viewport, no se "reacomoda".** Las estrategias dominantes son rem líquido ([Kokuyo](../analisis/02-producto-marca-campana/kokuyo.md), [Oryzo](../analisis/02-producto-marca-campana/oryzo.md), [Junni](../analisis/01-estudios-agencias/junni.md), [Unseen](../analisis/01-estudios-agencias/unseen.md)) y vw/vh puros ([p5aholic](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md), [Tao Tajima](../analisis/04-portafolios-creativos/taotajima.md) en móvil). Solo [Junni](../analisis/01-estudios-agencias/junni.md) usa `clamp()` con interpolación vw + px.
3. **La tipografía es el 80 % de la identidad.** Casi todos limitan la paleta tipográfica a 1–2 familias y 1–3 pesos ([Locomotive](../analisis/01-estudios-agencias/locomotive.md): un peso por familia; [Summer Afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md): una familia, un peso).
4. **Contraste de escala extremo.** Display enorme frente a microtexto de 11–15 px: 110 px vs 15 px en [Locomotive](../analisis/01-estudios-agencias/locomotive.md), 180 px vs 18 px en [p5aholic](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md), 259 px vs 18 px en [Junni](../analisis/01-estudios-agencias/junni.md). La escala no es modular; son pocos tamaños muy separados.
5. **Color: monocromo + un acento mínimo, o color que vive en la escena 3D.** En [Utsubo](../analisis/01-estudios-agencias/utsubo.md) la UI ocupa ≈2 % del área y el color de marca vive en el 3D; en [Unseen](../analisis/01-estudios-agencias/unseen.md) el "look" (grano, aberración, viñeta) está en postproceso WebGL, no en CSS.
6. **Sin sombras ni radios en lo editorial.** [Locomotive](../analisis/01-estudios-agencias/locomotive.md) (filetes 2 px, cero sombras), [Utsubo](../analisis/01-estudios-agencias/utsubo.md) (sin cajas ni sombras de UI) y [Google Caps](../analisis/02-producto-marca-campana/google-caps.md) (sin gradientes ni grano) confían en tipografía y espacio negativo.
7. **El espacio negativo es un elemento de diseño declarado.** >70 % de la pantalla sin texto en [Oryzo](../analisis/02-producto-marca-campana/oryzo.md) y [Utsubo](../analisis/01-estudios-agencias/utsubo.md); ≈55 % en [p5aholic](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md); ≈45 % del ancho vacío a cada lado en [Google Caps](../analisis/02-producto-marca-campana/google-caps.md).

---

## 2. Grids, márgenes, max-width y breakpoints

### 2.1 Tabla por sitio

| Sitio | Retícula | Margen lateral | Gutter | Max-width | Breakpoints reales | Unidad base |
|---|---|---|---|---|---|---|
| [Locomotive](../analisis/01-estudios-agencias/locomotive.md) | 12 col (≥1025) / 8 (700–1024) / 4 (≤699) | 40 / 20 / 20 px | 20 / 20 / 10 px | Ninguno (1360 útiles a 1440; columna = 95 px) | 699/700 y 1024/1025; root 15 px, 17 (≥1600), 19 (≥2000), 21 (≥2400) | rem escalonado + `vw` |
| [Utsubo](../analisis/01-estudios-agencias/utsubo.md) | Sin grid CSS; flex sobre capas `fixed` | Header 40 (20 ≤768); headlines 30 (20 ≤767); menú 60 | Gaps 2–64 px | Menú 1280 px | 360…1480; clave 768, 1024, 1280 | px; `vw` ≤767; sin rem ni clamp |
| [Homunculus](../analisis/01-estudios-agencias/homunculus.md) | Sin grid; absolute/fixed | 24 px (15 móvil) | n/a | Panel de lectura 680 px (90 %) | 600, 800, 1024, 1200 | px; sin rem |
| [Shader](../analisis/01-estudios-agencias/shader.md) | Composición de planos 3D; about en 3 col (paso ≈415, gutter ≈28) | 33–96 px, sin margen único [P] | ≈28 | Texto centrado 400–640 | Tailwind 640/768/1024/1280/1536; móvil por JS (`innerWidth < 700`) | rem + `--vw` ajustada por JS |
| [Unseen](../analisis/01-estudios-agencias/unseen.md) | Sin 12 col; centrada y absoluta; /projects 2 col | 2 rem (1.5 rem móvil); proyectos ≈155 px | ≈38 px en tarjetas | `.container` 80 rem (casi sin uso) | 414, 768, 1024, 1366, 1921 (mobile-first) | `html{font-size:clamp(14px,1vw,38px)}` + rem |
| [Junni](../analisis/01-estudios-agencias/junni.md) | Columna central; retículas solo de motivo (muro 6×6) | % del ancho (3.5–34 %) | 2.76 px en muro | 900–1504 según bloque | 950 (principal), 769, 577 | Diseñado a 1600: `min(Xpx, X/16 vw)` |
| [Oryzo](../analisis/02-producto-marca-campana/oryzo.md) | 16 col desktop (diseño 1920) / 4 col móvil (375) | 60 px = 3.125vw / 16 px | 24 px (col 90 px) | Ninguno | Solo 768 | `--screen-unit` (1 px de diseño = 0.0521vw) |
| [Google Caps](../analisis/02-producto-marca-campana/google-caps.md) | Glue: 4 col (<600) / 12 col (≥600) | 28 / 40 / 72 px | 28 / 40 / 48 / 64 | 1296 px (≥1440); texto 640 | 600, 1024, 1440 | rem y `vh` (padding `10vh`) |
| [Kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) | Contenedores fijos: 1120 con margen 160; mosaico 1296 con 72 | 160 / 72 / 240 px | Mosaico 16 px | Tope `--maxscreenwidth` 1920 | Uno solo: 767/768 | rem líquido: 1 rem = vw/1440 (tope 1.5 px); móvil vw/408 |
| [Summer Afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) | Sin grid; capas absolutas full-bleed | HUD 35 px (20 ≤1200) | n/a | Texto 600 px | Solo 1200 | px y em |
| [p5aholic](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) | Retícula modular 60×60 (u = 100vw/60 = 24 px; r = 100vh/60 = 15 px) | 3.3333vw (2u = 48 px) | 1u | Caja fija 100vw × 100vh | Ninguno por ancho (solo `hover: hover`) | vw / vh |
| [SBS Story Line](../analisis/03-laboratorios-experiencias/sbs-storyline.md) | HUD DOM + mundo WebGL en renglones de 1 u (≈188 px a 1440×900) | 30 px (15 móvil) | n/a | Ninguno | 768, 1000, landscape ≤1024 | px; el "fluid" lo da la cámara 3D |
| [Guillaume Gouessan](../analisis/04-portafolios-creativos/guillaumegouessan.md) | Módulo de 14 px (10.5 ≤1024; 7 ≤767); sin grid | 100 / 50 / 20 px | n/a (una columna) | Ninguno | 1024, 767 (+ `max-height` 600/500) | px |
| [Tao Tajima](../analisis/04-portafolios-creativos/taotajima.md) | Sin grid; slide 900/750/560 px; índice 3×325 + 2×60 | 40 / 30 / 15 px | 60 px (índice) | Slide 900; índice 1095; About 1100 | 1329, 1139, 959, 767 (+812 landscape) | px fijos desktop; `vw` puros en móvil |

### 2.2 Patrones de layout

| Patrón | Qué hace | Sitios |
|---|---|---|
| **Grid explícito con tokens** | Columnas/gutter como variables CSS; spans precalculados | [Locomotive](../analisis/01-estudios-agencias/locomotive.md), [Oryzo](../analisis/02-producto-marca-campana/oryzo.md), [Google Caps](../analisis/02-producto-marca-campana/google-caps.md) |
| **Escala proporcional (póster)** | El layout entero se escala con el viewport; no se reacomoda | [Kokuyo](../analisis/02-producto-marca-campana/kokuyo.md), [Junni](../analisis/01-estudios-agencias/junni.md), [Oryzo](../analisis/02-producto-marca-campana/oryzo.md), [p5aholic](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) |
| **Texto anclado a esquinas sobre canvas** | UI `fixed` en bordes con offset constante; el centro queda para la escena | [Utsubo](../analisis/01-estudios-agencias/utsubo.md), [Unseen](../analisis/01-estudios-agencias/unseen.md), [SBS](../analisis/03-laboratorios-experiencias/sbs-storyline.md), [Summer Afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md), [Oryzo](../analisis/02-producto-marca-campana/oryzo.md) |
| **Columna central simétrica** | Textos centrados con `<br>` manuales, composiciones simétricas | [Junni](../analisis/01-estudios-agencias/junni.md), [Google Caps](../analisis/02-producto-marca-campana/google-caps.md) |
| **Eje de lectura a una columna** | Etiquetas en col 1, contenido desde la mitad (col 7 en 12) | [Locomotive](../analisis/01-estudios-agencias/locomotive.md) |
| **Todo alineado a un solo x** | Contenido a x = 100 px con una línea-guía a x = 50 | [Guillaume Gouessan](../analisis/04-portafolios-creativos/guillaumegouessan.md) |

### 2.3 Escalas de espaciado observadas

| Sitio | Escala |
|---|---|
| [Locomotive](../analisis/01-estudios-agencias/locomotive.md) | micro 8–14 · tiny 20 · small 30 · medium 40 · large 52–80 · big 80–150 · huge 100–200 · enormous 140–250 (fluidas con `clamp`); constantes 7, 10, 20, 160 |
| [Kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) | `--space8`: 16, 24, 32, 48, 64, 80, 96, 112, 144 (rem líquidos); gaps 4, 8, 12, 16 |
| [Google Caps](../analisis/02-producto-marca-campana/google-caps.md) | Spacers Glue: 8, 16, 24, 36, 48 (60), 60 (80), 92 (120), 136 (180) |
| [Guillaume Gouessan](../analisis/04-portafolios-creativos/guillaumegouessan.md) | 5 · 10 · 11 · 14 · 20 · 30 · 40 · 50 · 80 · 100 px |
| [Utsubo](../analisis/01-estudios-agencias/utsubo.md) | gaps 2, 3, 4, 10, 12, 15, 20, 26, 28, 30, 32, 40, 48, 54, 64 px |
| [Unseen](../analisis/01-estudios-agencias/unseen.md) | rem: .35, .55, .8, 1, 1.5, 1.75, 2, 2.5, 3, 5, 6.25, 8.3 |
| [Oryzo](../analisis/02-producto-marca-campana/oryzo.md) | Fila `--site-row-height` = 8 px a 1920 (padY = 4 filas = 32 px); runways en `vh` |

Lectura: los sistemas con escala "real" convergen en pasos de 4/8 px a bajo nivel y saltan a 80–250 px para separar secciones. [Junni](../analisis/01-estudios-agencias/junni.md) rompe la regla a propósito (ritmo proporcional al ancho, saltos de 300–500 px, sin escala de 8).

---

## 3. Escalas tipográficas reales

### 3.1 Tabla por sitio

Formato: desktop / móvil. "—" = no aplica o no medido en el análisis.

| Sitio | Familias | Display | H1 | H2 | Cuerpo | Caption / micro | Line-height | Tracking |
|---|---|---|---|---|---|---|---|---|
| [Locomotive](../analisis/01-estudios-agencias/locomotive.md) | PP Locomotive New Light (display) + Helvetica Now Display 400 | Huge 110 / 40 px (7.6389vw) | 70 / 36 | 26 / — (h2 = medium) | 26 / 18 (medium) | 15 / 15 | Display 1–1.1; cuerpo 1.2–1.4 | `normal` en todo |
| [Utsubo](../analisis/01-estudios-agencias/utsubo.md) | PP Mori (100/400/500/700) | 96 / 48 (peso 100) | 40 / 32.96 | 40 / 28.84 | 16 / 16 | 12 / 12 (8 copyright) | 120 % títulos; 160–180 % cuerpo | .5 px en etiqueta de capítulo |
| [Homunculus](../analisis/01-estudios-agencias/homunculus.md) | Google Sans + Zen Old Mincho 600 + Noto Sans JP; títulos grandes = imágenes webp | Correo 70 / 30 px | — (títulos como imagen) | Subtítulo de panel 24 / 22 | 18 EN · 22 JA / 16 · 18 | 14–15 / 12–14 | 1.3–1.6 em | +.02em UI; −.06em en JA de lectura |
| [Shader](../analisis/01-estudios-agencias/shader.md) | STIX Two Text 400/500/700 (MSDF en canvas) | ≈200–220 ("Hello") [P] | ≈100 / ≈40 [P] | ≈84–98 [P] | ≈18–19 / ≈15–16 [P] | ≈13–20 | 1.1–1.25 títulos; 1.5 cuerpo | ≈ −0.01em en H1 |
| [Unseen](../analisis/01-estudios-agencias/unseen.md) | Neue Montreal + Saol Display Light Italic | Menú 90 / 87.5 | 57.6 (4 rem) / oculto; "Say hello" 86.4 / 70 | Hero WebGL ≈80 / ≈52 [P] | ≈14.4 (1 rem) / 14 | 9–11.5 / 8.75–14 | 0.9 display; 1.5 cuerpo | −.1rem / −.02em / −.04em display; 0 cuerpo |
| [Junni](../analisis/01-estudios-agencias/junni.md) | junni (custom) + Ryo Gothic PlusN + Montserrat + Barlow Condensed | Títulos de sección 259.2 / 74.16 | Titular de página 147.6 / 43.6 | Nombre servicio 63 / 27.2 | Lead 26.5 / 13.15; caso 17.2 / 14 | 18–19 / 10–15 | 0.75–1 display; **2.0–2.27** JP | .05–.1em; JP .1em |
| [Oryzo](../analisis/02-producto-marca-campana/oryzo.md) | Halyard Display Variable (400/500/600) | Anuncio XL 226.7 / 28.6 | 123 / 105.5 (164 @1920) | 51 / 41.75 | body1 28.5 / 19.8; body2 18 | sub2 12 / 13; default 13.5 | h1 .9; body 1.2–1.33 | h1 −0.018em; resto normal |
| [Google Caps](../analisis/02-producto-marca-campana/google-caps.md) | Google Sans / Google Sans Text + Noto Sans JP | — | 90 / 49.44 (`min(12vw,10vh)`, peso 300) | 36 / 24 | 16–18 / 16–18 | 11.2 | 1.444 base; H1 ≈1.44 | −.25 px h2; +.5 px botón |
| [Kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) | Helvetica Now Text (400/500/700) + Noto Serif JP / YakuHanMP | 45 / 35.3 (hero) | 45 / ≈35 (serif) | 35 / — | 15 (lh 28) / 15.1 | 11–13 / 11–13 | 56 hero; 28 internas | 0 en todo |
| [Summer Afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) | Stylish Regular (única, un peso) | Loader 50 | 45 / 32 | — | 30 / 25 | Contador 33 / 27 | 1 em | −.03em; −.05em contador |
| [p5aholic](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) | Aventa + Arges Condensed Black + Oroban Masuria Italic | Títulos índice 180 (12.5vw) | 45.2 (3.14vw) | — | 45.2 (about) | Link/handle 18; números 22 | 1 / 1.15 | 0; +.04em solo números |
| [SBS Story Line](../analisis/03-laboratorios-experiencias/sbs-storyline.md) | Neue Machina (200–900; usa 300/400/700) | Cap ≈11.9vh (imagen) | — | — | Lede ≈25 / 20.5 (2.8vh) | HUD 19.2 / 12.8; captions 25.6 / 12.8 | 1.33 lede | 0 |
| [Guillaume Gouessan](../analisis/04-portafolios-creativos/guillaumegouessan.md) | Montserrat 400/600 | Sección "WORK" 50 / 30 uppercase | 64 / 32 (48 a 768–1024) | Tagline 24 / 16 | 20 / 15 | Social 14 / 16 | 1 (títulos); 25 / 18.75 cuerpo | 4 px en "WORK/LAB"; resto normal |
| [Tao Tajima](../analisis/04-portafolios-creativos/taotajima.md) | Garamond Premier Pro 400/600/400i | Nombre 50 / 32.96 | Título obra 45 / 30.9 | Rol 24 / 15.24 | 15 / 13.2 | 14 / 12 | 1.25 títulos; 1.9 desc | **1.35em** nombre; .6em rol; .1em cuerpo |

### 3.2 Observaciones sobre las escalas

- **Pocos pasos, muy separados.** [p5aholic](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) documenta tres protagonistas (180 / 45 / 18–22). [Locomotive](../analisis/01-estudios-agencias/locomotive.md) usa tres (110 / 70 / 26) más un base de 15 px.
- **Escala semi-modular solo en sistemas "producto".** [Kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) define pasos 11 · 13 · 15 · 17 · 19 · 23 · 29 · 35 · 45 · 53 (≈×1.25 arriba). [Oryzo](../analisis/02-producto-marca-campana/oryzo.md) define roles h1…h5, sub1/2, body1/3 sobre un lienzo de 1920.
- **Cuerpo pequeño en desktop** (13.5–18 px) en [Oryzo](../analisis/02-producto-marca-campana/oryzo.md), [Kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) (15 px con lh 28) y [Utsubo](../analisis/01-estudios-agencias/utsubo.md) (16 px). Los portafolios suben a 20–30 px ([Guillaume](../analisis/04-portafolios-creativos/guillaumegouessan.md) 20; [Summer Afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) 30).
- **Line-height:** display 0.75–1.1 ([Junni](../analisis/01-estudios-agencias/junni.md) 0.75; [Unseen](../analisis/01-estudios-agencias/unseen.md) 0.9; [Oryzo](../analisis/02-producto-marca-campana/oryzo.md) h1 .9); cuerpo latino 1.2–1.6; japonés largo hasta 2.0–2.27 ([Junni](../analisis/01-estudios-agencias/junni.md)).
- **Tracking:** negativo en display grande ([Unseen](../analisis/01-estudios-agencias/unseen.md) −.1rem; [Oryzo](../analisis/02-producto-marca-campana/oryzo.md) −.018em; [Summer Afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) −.03em); cero en cuerpo; muy positivo en microetiquetas elegantes ([Tao Tajima](../analisis/04-portafolios-creativos/taotajima.md) .4–1.38em). [Locomotive](../analisis/01-estudios-agencias/locomotive.md) deja tracking `normal` incluso a 110 px.
- **Mayúsculas:** casi siempre solo en microcopy ([Utsubo](../analisis/01-estudios-agencias/utsubo.md), [Unseen](../analisis/01-estudios-agencias/unseen.md), [Oryzo](../analisis/02-producto-marca-campana/oryzo.md) para h2–h4); [p5aholic](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) lo hace por CSS en todo; [Tao Tajima](../analisis/04-portafolios-creativos/taotajima.md) escribe las mayúsculas en el copy.
- **Peso extremo como recurso:** peso 100 a 96 px frente a 400–500 titulares y 600–700 microcopy ([Utsubo](../analisis/01-estudios-agencias/utsubo.md)); en cambio un solo peso en [Locomotive](../analisis/01-estudios-agencias/locomotive.md) y [Summer Afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md).
- **Detalles de oficio dignos de copiar:**
  - Trim de interlineado con `cap`/`lh` para alinear al borde de mayúscula ([Kokuyo](../analisis/02-producto-marca-campana/kokuyo.md)).
  - `palt` solo en el H1 japonés, y U+200B entre bunsetsu con `word-break: keep-all` ([Google Caps](../analisis/02-producto-marca-campana/google-caps.md); `palt` global en [Kokuyo](../analisis/02-producto-marca-campana/kokuyo.md)).
  - Letra final sin tracking (`.termination`) para alinear al borde ([Tao Tajima](../analisis/04-portafolios-creativos/taotajima.md)).
  - Sangría óptica `margin-left: −0.04em` ([p5aholic](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md)).
  - Texto dividido por letras sin recortar cursivas (`margin:0 -.2rem; padding:0 .2rem`) ([Unseen](../analisis/01-estudios-agencias/unseen.md)).
  - Glifos ilustrados dentro de las frases en la fuente display ([Locomotive](../analisis/01-estudios-agencias/locomotive.md)).
  - Títulos grandes como imagen (didone ultra-condensada) en [Homunculus](../analisis/01-estudios-agencias/homunculus.md): se pierde accesibilidad y SEO; úsalo solo con `alt`/texto equivalente.

### 3.3 Estrategias de tipografía fluida

| Estrategia | Cómo funciona | Sitios |
|---|---|---|
| **rem líquido (todo escala)** | La raíz escala con el viewport; todo en rem | [Kokuyo](../analisis/02-producto-marca-campana/kokuyo.md): 1 rem = vw/1440 con tope 1.5 px; móvil vw/408. [Oryzo](../analisis/02-producto-marca-campana/oryzo.md): `--screen-unit`, 1 px de diseño @1920 = 0.05208vw; móvil 100vw/375. [Unseen](../analisis/01-estudios-agencias/unseen.md): `clamp(14px,1vw,38px)` |
| **Canvas congelado con `min()`** | `min(Xpx, X/16 vw)`: escala lineal y se congela en 1600 | [Junni](../analisis/01-estudios-agencias/junni.md) |
| **`clamp` px + vw** | Interpolación entre dos viewports | [Junni](../analisis/01-estudios-agencias/junni.md): `clamp(20px, 12.615px + .962vw, 28px)` = 20 px a 768 → 28 px a 1600 |
| **vw/vh puro** | Sin límites; la composición es un póster | [p5aholic](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md): H1 3.14vw, títulos 12.5vw. [Tao Tajima](../analisis/04-portafolios-creativos/taotajima.md) móvil: N×vw (3, 3.2, 3.7, 4, 7.5, 8). [SBS](../analisis/03-laboratorios-experiencias/sbs-storyline.md): vh y cámara 3D |
| **`min(vw, vh)`** | El alto manda cuando el viewport es muy apaisado | [Google Caps](../analisis/02-producto-marca-campana/google-caps.md) H1 `min(12vw,10vh)` |
| **Root escalonado** | La raíz salta por rangos y todo en rem la sigue | [Locomotive](../analisis/01-estudios-agencias/locomotive.md): 15 → 17 → 19 → 21 px; solo `huge` es continuo (7.6389vw, piso 40 px) |
| **Escalones fijos por breakpoint** | Sin fluidez; saltos a 1200/1024/767 | [Summer Afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) (1200), [Guillaume](../analisis/04-portafolios-creativos/guillaumegouessan.md) (×1 / ×.75 / ×.5), [Homunculus](../analisis/01-estudios-agencias/homunculus.md), [Utsubo](../analisis/01-estudios-agencias/utsubo.md) (solo `vw` ≤767) |

Riesgos documentados:
- [Oryzo](../analisis/02-producto-marca-campana/oryzo.md): al no tener breakpoint de tablet, el h1 llega a 65.6 px a 768 y el nav a 6.4 px.
- [Kokuyo](../analisis/02-producto-marca-campana/kokuyo.md): a 768 el hero mide 24 px y 1 rem = 0.533 px, por lo que el texto pequeño queda diminuto.
- [p5aholic](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md): lo que va en px (18–22) se ve relativamente más chico en pantallas grandes.
- Lección: la fluidez total necesita un piso legible (`clamp` con mínimo de 12–14 px) para el cuerpo.

### 3.4 Emparejamientos de fuentes y alternativas gratuitas

| Sitio | Par original | Rol del par | Alternativa gratuita propuesta en el análisis |
|---|---|---|---|
| [Locomotive](../analisis/01-estudios-agencias/locomotive.md) | PP Locomotive New Light (serif condensada light) + Helvetica Now Display | Serif display vs neo-grotesca UI | Instrument Serif 400 (o Noto Serif Display `wdth≈70` / Roboto Serif); Inter Tight 400 (Geist, Instrument Sans, Hanken Grotesk) |
| [Unseen](../analisis/01-estudios-agencias/unseen.md) | Neue Montreal + Saol Display Light Italic | Sans informativa + serif itálica de énfasis emocional | Inter Tight / Instrument Sans / Hanken Grotesk; Instrument Serif Italic (Cormorant Garamond Light Italic, Fraunces 300 italic) |
| [Utsubo](../analisis/01-estudios-agencias/utsubo.md) | PP Mori (una familia, pesos 100–700) | Contraste de peso | Hanken Grotesk (100–900), Manrope 200 o DM Sans |
| [Shader](../analisis/01-estudios-agencias/shader.md) | STIX Two Text (única) + pixel/BIOS como textura | Serif "manual/periódico" + mono retro | STIX Two Text ya es libre; Source Serif 4, Newsreader, Libre Caslon Text; VT323, Share Tech Mono, IBM Plex Mono |
| [Homunculus](../analisis/01-estudios-agencias/homunculus.md) | Google Sans + Zen Old Mincho 600 (+ didone en imagen) | Sans latina + mincho japonesa apiladas JA/EN | Google Sans (libre en Google Fonts), DM Sans / Plus Jakarta Sans / Outfit; Shippori Mincho o Noto Serif JP |
| [Junni](../analisis/01-estudios-agencias/junni.md) | junni (custom redonda) + Ryo Gothic PlusN + Montserrat + Barlow Condensed | Display redondo + JP gótica + numerales condensados | Fredoka / M PLUS Rounded 1c / Nunito; Zen Kaku Gothic New / Noto Sans JP / M PLUS 1p; Montserrat y Barlow ya son libres |
| [Oryzo](../analisis/02-producto-marca-campana/oryzo.md) | Halyard Display Variable (+ Literata y DM Mono solo en piezas puntuales) | Una familia en tres pesos | Hanken Grotesk, Inter Tight / Inter Display, Geist; wordmark redibujado como SVG |
| [Google Caps](../analisis/02-producto-marca-campana/google-caps.md) | Google Sans + Noto Sans JP | Sans corporativa + JP | Google Sans Flex (verificar disponibilidad); Noto Sans JP, Zen Kaku Gothic New, BIZ UDPGothic |
| [Kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) | Helvetica Now Text + Noto Serif JP / YakuHanMP | Sans de UI + serif narrativa | Inter / Inter Tight (alternativa completa en el análisis) |
| [Summer Afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) | Stylish (única) | Humanista caligráfica amable | Stylish subseteada a Latin, Gowun Dodum, Alegreya Sans, Overlock |
| [p5aholic](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) | Aventa + Arges Condensed Black + Oroban Masuria Italic | Sans neutra + condensada black + itálica para números | No se propone alternativa libre en la sección 5 revisada |
| [SBS Story Line](../analisis/03-laboratorios-experiencias/sbs-storyline.md) | Neue Machina (una familia) | Display ancho técnico + HUD | Unbounded 800–900 (o Archivo `wdth 125`); Space Grotesk 300/400/700 |
| [Guillaume Gouessan](../analisis/04-portafolios-creativos/guillaumegouessan.md) | Montserrat (única) | Geométrica neutra | Ya libre; Poppins, Outfit, Urbanist, Plus Jakarta Sans |
| [Tao Tajima](../analisis/04-portafolios-creativos/taotajima.md) | Garamond Premier Pro (única) | Serif clásica con tracking monumental | EB Garamond 400/600/400i; Cormorant Garamond para display fino; Cardo, Sorts Mill Goudy |

Patrones de emparejamiento:
- **Serif display + neo-grotesca UI:** [Locomotive](../analisis/01-estudios-agencias/locomotive.md), [Unseen](../analisis/01-estudios-agencias/unseen.md), [Kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) (serif solo para narrativa). Gratuito equivalente: Instrument Serif (+ Italic) con Inter Tight o Hanken Grotesk.
- **Una sola familia con contraste de peso/tamaño:** [Utsubo](../analisis/01-estudios-agencias/utsubo.md), [Oryzo](../analisis/02-producto-marca-campana/oryzo.md), [Guillaume](../analisis/04-portafolios-creativos/guillaumegouessan.md), [Summer Afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md), [SBS](../analisis/03-laboratorios-experiencias/sbs-storyline.md). Es la opción más segura para una skill.
- **Serif humanista única como identidad:** [Shader](../analisis/01-estudios-agencias/shader.md), [Tao Tajima](../analisis/04-portafolios-creativos/taotajima.md).
- **Bilingüe JA/EN:** sans latina + mincho o gothic japonesa apiladas ([Homunculus](../analisis/01-estudios-agencias/homunculus.md), [Google Caps](../analisis/02-producto-marca-campana/google-caps.md), [Junni](../analisis/01-estudios-agencias/junni.md)).

---

## 4. Paletas, estrategias de color y texturas

### 4.1 Tabla HEX y roles por sitio

| Sitio | Fondo | Texto | Superficies / secundarios | Acento(s) | Notas |
|---|---|---|---|---|---|
| [Locomotive](../analisis/01-estudios-agencias/locomotive.md) | `#FFFFFF` (≈55–60 %) | `#000000` | `#F1F1F1` (estudio tienda) | `#DA382E` rojo (fondo de /agency), `#312DFB` azul (menú móvil) | Un color de tema por página; error `#DC143C` |
| [Utsubo](../analisis/01-estudios-agencias/utsubo.md) | `#000203` | `#FAF5F0` (titulares `#FCFCFC`) | `#04171F` píldora, `#111111` internas, `#B3B3B3` secundario | `#F9B639` ámbar (hover, `::selection`) | UI ≈2 % del área; el color real es azul marino + ámbar en el 3D |
| [Homunculus](../analisis/01-estudios-agencias/homunculus.md) | `#111111` (≈95 %) | `#FFFFFF` | `#E0E0E0` panel de lectura; grises `#DDD` `#CCC` `#999` | ≈`#E0242D` [NV] solo dentro del 3D | Sin modo claro |
| [Shader](../analisis/01-estudios-agencias/shader.md) | `#000000` y papel `#EDE6D3` | `#FCF9F3` sobre oscuro; `#4D4435` / `#6C6557` sobre papel | `#403A2F` botones, `#292824` y `#202020` carbones | Azul BIOS `#48439B`; arcoíris desaturado de 7–8 franjas en divisores y logo | Alterna oscuro/claro por escena |
| [Unseen](../analisis/01-estudios-agencias/unseen.md) | `#EFDED9` rosa polvo (Enter), `#F1EDEB` menú; `#050505` en /world | `#212121` | `#FFFFFF` píldoras, `#E7E7E7` bordes | `#FF4E1B` ojos; iridiscente `#EECFFF` `#B5BBFF` `#F4E0FF` | Tema por ruta (`body.dark`); el look vive en shaders |
| [Junni](../analisis/01-estudios-agencias/junni.md) | `#1C1D21` carbón (≈58 %) | `#F7F7F7` | `#111111` tinta, `#F7F7F7` fondos claros (≈19 %) | `#D3FF02` lima ácida (≈12 %), `#DCFF46`, `#B8DE16` | Lima como segundo "fondo"; ruido `noise.png` |
| [Oryzo](../analisis/02-producto-marca-campana/oryzo.md) | `#100904` | `#FFEDD7` | `#382416`, `#6C5F51`, verdes `#445231` / `#5D6C49`, durazno `#F6E0C6` | `#DC5000` naranja | Todo cálido; tono "estudio fotográfico" oscuro |
| [Google Caps](../analisis/02-producto-marca-campana/google-caps.md) | `#FFFFFF` (≈71 %) | `#202124`, secundario `#5F6368` | `#F1F1F1` specs, `#F8F9FA` footer, `#DADCE0` hairlines | `#1A73E8` acción, `#4285F4` diagrama, `#1967D2` banda de descarga | Tres superficies y un único acento |
| [Kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) | `#FFFFFF`, gris `#EEEEEE` | `#272727`; `#666666`; `#A3A3A3` | Grises `#BEBEBE` `#CECECE` `#DEDEDE`; sand `#DFDBCC` | Marca: `#21CEF9`, `#00C77F`, `#FDACE7`, `#F8767A` (+ paleta de dominios pastel) | Definido en OKLCH; neutros con croma 0 |
| [Summer Afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) | `#FFFDF8` papel | `#8D8981` título, `#989389` texto | `#F9EFDC` chips, `#F9F2E4` hojas, sombras duras `#716C66` | Sin acento de UI; escena: cielo `#54A4E1`, pasto `#75A58C`, coral `#EA927A` | Contraste de texto bajo a propósito (sugerido `#7A766E`) |
| [p5aholic](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) | `#0F0F0F` (tema Ash) | `#FFFFFF` | Escena `#5A5A5A`; duotono tarjetas `#101010` → `#636363` | 7 temas (ver 4.2) | El color es un selector de tema, no un acento |
| [SBS Story Line](../analisis/03-laboratorios-experiencias/sbs-storyline.md) | `#F9F9F9` papel con motas | `#000000` | `#FFFFFF` renglones y passe-partout; motas `#EBEBEB` `#D6D6D6` `#B3B3B3` | `#AD0000` rojo REC (<1 %) | Color real = fotos de los usuarios |
| [Guillaume Gouessan](../analisis/04-portafolios-creativos/guillaumegouessan.md) | `#19252B` velo, `#22333D` body | `#FFFFFF`; secundario `#708896` | `#969696` "puntuación" de código, `#384750` guía | `#FF6C6A` coral; 3 gradientes de IDE | Gradientes: `#FFDA7A→#FF6969`, `#F29FFF→#7C99FF`, `#6491D6→#43F0C7` |
| [Tao Tajima](../analisis/04-portafolios-creativos/taotajima.md) | `#FFFFFF` (lista/About) / video | `#000000` o `#FFFFFF` sobre video | `rgba(255,255,255,.7)` disco PLAY | Ninguno | Video siempre atenuado ×0.7 en shader |

### 4.2 Estrategias de color

| Estrategia | Descripción | Sitios |
|---|---|---|
| **Monocromo + un acento mínimo** | Blanco/negro (o carbón) con un color en <5 % del área | [Locomotive](../analisis/01-estudios-agencias/locomotive.md), [SBS](../analisis/03-laboratorios-experiencias/sbs-storyline.md) (`#AD0000`), [Guillaume](../analisis/04-portafolios-creativos/guillaumegouessan.md) (coral `#FF6C6A`), [Utsubo](../analisis/01-estudios-agencias/utsubo.md) (ámbar `#F9B639`), [Oryzo](../analisis/02-producto-marca-campana/oryzo.md) (naranja `#DC5000`) |
| **Oscuro permanente** | Un solo modo; texto claro; sin `prefers-color-scheme` | [Utsubo](../analisis/01-estudios-agencias/utsubo.md), [Homunculus](../analisis/01-estudios-agencias/homunculus.md), [Oryzo](../analisis/02-producto-marca-campana/oryzo.md), [Junni](../analisis/01-estudios-agencias/junni.md), [p5aholic](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) (tema Ash) |
| **Claro cálido / papel** | Blanco roto con tintes crema o rosados | [Summer Afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md), [Unseen](../analisis/01-estudios-agencias/unseen.md), [Shader](../analisis/01-estudios-agencias/shader.md) (papel), [SBS](../analisis/03-laboratorios-experiencias/sbs-storyline.md) |
| **Un color dominante por sección/página** | Cambia el tema entero con `data-theme` o por escena | [Locomotive](../analisis/01-estudios-agencias/locomotive.md): `html[data-theme]` default/dark/primary/secondary con `transition: background-color .3s`. [Shader](../analisis/01-estudios-agencias/shader.md): `uiMode light/dark` por escena. [Unseen](../analisis/01-estudios-agencias/unseen.md): `body.dark` por ruta/caso. [Tao Tajima](../analisis/04-portafolios-creativos/taotajima.md): clases `.isSlide` / `.isList` invierten blanco/negro |
| **Temas seleccionables** | 7 pares back/front: Ash `#0F0F0F/#5A5A5A`, Light Ash `#646464/#787878`, Dark Navy `#050D19/#ADBACC`, Pale Blue `#A3B1BF/#869CB3`, Pale Pink `#BFA3AA/#B38691`, Vivid Red `#F00A0A/#8C0000`, Vivid Blue `#0A0AF0/#00008C` | [p5aholic](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) |
| **Color lo pone la escena/contenido** | La UI es neutra; el color viene del 3D o de las fotos | [Utsubo](../analisis/01-estudios-agencias/utsubo.md), [Unseen](../analisis/01-estudios-agencias/unseen.md), [SBS](../analisis/03-laboratorios-experiencias/sbs-storyline.md), [Tao Tajima](../analisis/04-portafolios-creativos/taotajima.md) (gama por obra), [Homunculus](../analisis/01-estudios-agencias/homunculus.md) |
| **Paleta de marca multicolor sobre neutros** | Neutros OKLCH + paleta de dominios pastel | [Kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) |
| **Corporativo de componentes** | Tres superficies + un azul | [Google Caps](../analisis/02-producto-marca-campana/google-caps.md) |

Contraste (calculado en los análisis):
- Mínimos que pasan: [Locomotive](../analisis/01-estudios-agencias/locomotive.md) `#000/#DA382E` 4.59:1 y `#FFF/#DA382E` 4.58:1 (AA justo); [Google Caps](../analisis/02-producto-marca-campana/google-caps.md) `#FFF/#1A73E8` 4.51:1.
- Fallas conocidas:
  - [Unseen](../analisis/01-estudios-agencias/unseen.md): `#D6D6D6` activo del menú 1.25:1.
  - [Utsubo](../analisis/01-estudios-agencias/utsubo.md): copyright a `opacity .4` ≈3.5:1.
  - [Locomotive](../analisis/01-estudios-agencias/locomotive.md): placeholder ≈2.1:1.
  - [Summer Afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md): textos grises sobre crema ≈4:1.
- Regla: el display grande tolera ≥3:1; el cuerpo necesita ≥4.5:1.

### 4.3 Texturas, grano y superficies

| Técnica | Detalle | Sitio |
|---|---|---|
| **Grano CSS superpuesto** | `sand.webp` en `repeat`, `opacity .10`, `mix-blend-mode: multiply`, capa fija a pantalla completa | [Homunculus](../analisis/01-estudios-agencias/homunculus.md) |
| **Ruido por imagen** | `--noise: url(noise.png)` con opacidad .2 | [Junni](../analisis/01-estudios-agencias/junni.md) |
| **Grano de película en postproceso** | Grano + aberración cromática + bloom ámbar + viñeta CRT, en el shader | [Shader](../analisis/01-estudios-agencias/shader.md), [Unseen](../analisis/01-estudios-agencias/unseen.md) (sin blend/backdrop/filter en CSS) |
| **Grano solo en un canvas** | Película solo en el anillo 3D; la UI queda limpia | [Locomotive](../analisis/01-estudios-agencias/locomotive.md) |
| **Papel con motas** | Fondo `#F9F9F9` con motas grises (`map.png`) | [SBS](../analisis/03-laboratorios-experiencias/sbs-storyline.md) |
| **Sombra dura / hojas de papel** | `text-shadow: 2px 2px 0 #716C66`; hoja trasera `#BAB3A5` | [Summer Afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) |
| **Vidrio** | Anillo `rgba(252,252,252,.15)`; píldora `rgba(255,255,255,.01)` + blur 5 px | [Utsubo](../analisis/01-estudios-agencias/utsubo.md), [p5aholic](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) |
| **Marcador de texto** | `linear-gradient(to top, transparent 2px, white 2px, white 20px, transparent 20px)` detrás de palabras clave | [Kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) |
| **Atenuación de footage** | `rgb *= 0.7` en el shader de video para que el texto blanco lea | [Tao Tajima](../analisis/04-portafolios-creativos/taotajima.md) |
| **Sin textura (limpio)** | Sin gradientes, grano ni sombras de UI | [Google Caps](../analisis/02-producto-marca-campana/google-caps.md), [Locomotive](../analisis/01-estudios-agencias/locomotive.md) (UI) |
| **`mix-blend-mode: difference`** | Header y texto del hero sobre video (15 declaraciones; riesgo de contraste ≈2.2:1 en zonas rojas) | [Locomotive](../analisis/01-estudios-agencias/locomotive.md) |

---

## 5. Voz y copy

| Sitio | Idioma | Tono | Longitud de titulares | Rasgos y ejemplos |
|---|---|---|---|---|
| [Locomotive](../analisis/01-estudios-agencias/locomotive.md) | EN (+ FR completo) | Seguridad con humor, insider | 2–6 palabras; manifiestos 3–4 frases | Sentence case; números entre paréntesis y ©; flechas Unicode en lugar de iconos; CTA "Let's talk" |
| [Utsubo](../analisis/01-estudios-agencias/utsubo.md) | EN (+ JA, FR) | Aspiracional, cinematográfico | 4–6 palabras, Title Case; bajadas ≤18 palabras | Imperativos plurales; microcopy en MAYÚSCULAS ≤3 palabras a 12 px ("SCROLL TO CONTINUE") |
| [Homunculus](../analisis/01-estudios-agencias/homunculus.md) | JA/EN según `navigator.language` | Sobrio, humilde, declarativo; primera persona del plural | Etiquetas de 1–3 palabras ("WHO WE ARE") | Líneas cortadas a mano con `<br>`; JA arriba, EN debajo |
| [Shader](../analisis/01-estudios-agencias/shader.md) | EN | Deadpan, irónico, cálido | 3–7 palabras; párrafos 40–70 | Jerga corporativa usada con ironía; "Had Enough Reading? Let's Shred This Thing" |
| [Unseen](../analisis/01-estudios-agencias/unseen.md) | EN-GB | Frases cortas, seguras, cálidas, sin jerga | Sentence case; eyebrow en mayúsculas | "Creating the *unexpected*" (serif itálica solo en el énfasis) |
| [Junni](../analisis/01-estudios-agencias/junni.md) | Solo JA | Cortés (です/ます), aspiracional | Frases cortas centradas, partidas a mano | El inglés es señalética en MAYÚSCULAS (WORKS, SERVICE, JOIN US); erratas en el original: no replicarlas |
| [Oryzo](../analisis/02-producto-marca-campana/oryzo.md) | EN | Seco e irónico; jerga de IA llevada al absurdo | 3–12 palabras; cuerpos 15–30; Abstract ≈80 | Parodia de lanzamiento de Apple sobre un posavasos: "Made for mugs. Built for tables." |
| [Google Caps](../analisis/02-producto-marca-campana/google-caps.md) | JA | Solemne y poético; humor por homófonos de "bō" | Frases cortas | "Solemne con material absurdo": el producto falso se explica con UI real |
| [Kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) | EN (JA en `aria-label`) | Cálido, aspiracional, conversacional | 3–12 palabras; categorías en pares de dos líneas | "KOKUYO" siempre en mayúsculas; CTAs en mayúsculas escritas, no por CSS |
| [Summer Afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) | EN | Íntimo, infantil, de firma ("– Vicente") | Casi sin copy: título + contador "0/5" | Congrats: "You found all 5 secrets!" |
| [p5aholic](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) | EN (hablante no nativo) | Minimalista, sencillo | 1–5 palabras; about de 4 oraciones | HTML en minúsculas; el CSS lo pasa a MAYÚSCULAS |
| [SBS Story Line](../analisis/03-laboratorios-experiencias/sbs-storyline.md) | EN | Cercano, declarativo, calmado | CTAs de 2–5 palabras | Punto final en CTAs y título: "Drag to explore.", "Leave your story." |
| [Guillaume Gouessan](../analisis/04-portafolios-creativos/guillaumegouessan.md) | EN con nombres franceses | Primera persona, directo, casual, sin adjetivos de venta | 1–3 palabras ("WORK", "Creative Developer") | "Hi, I'm Guillaume."; un párrafo con una idea por línea, como código |
| [Tao Tajima](../analisis/04-portafolios-creativos/taotajima.md) | EN | Ficha técnica, sin primera persona ni eslóganes | Etiquetas mínimas; descripciones de obra 143–433 caracteres | Etiquetas de sistema en minúsculas; "Filmmaker", "from TANGRAM co.ltd." |

Conclusiones sobre voz:
- **Titulares cortos:** 2–7 palabras es la norma. Las excepciones (párrafos de 40–80 palabras) son bloques de lectura, no titulares.
- **Tono único y sostenido.** Cada sitio elige uno (humor seco, solemnidad, ficha técnica, calma) y lo aplica hasta el microcopy.
- **El humor vive en el copy, no en la decoración** ([Google Caps](../analisis/02-producto-marca-campana/google-caps.md), [Oryzo](../analisis/02-producto-marca-campana/oryzo.md)): la dirección de arte se mantiene seria y la UI es la de un producto real.
- **Microcopy en mayúsculas pequeñas** como capa de "sistema" ([Utsubo](../analisis/01-estudios-agencias/utsubo.md), [Unseen](../analisis/01-estudios-agencias/unseen.md), [Oryzo](../analisis/02-producto-marca-campana/oryzo.md), [Junni](../analisis/01-estudios-agencias/junni.md)).
- **Convenciones tipográficas del copy como identidad:** paréntesis y © ([Locomotive](../analisis/01-estudios-agencias/locomotive.md)), flechas Unicode (←, →, ↗), punto final en CTAs ([SBS](../analisis/03-laboratorios-experiencias/sbs-storyline.md)).
- **Verificar ortografía:** los análisis registran erratas reales en el original ([Shader](../analisis/01-estudios-agencias/shader.md) "enquires", [Junni](../analisis/01-estudios-agencias/junni.md) "Fangible"/"Aceess", [Guillaume](../analisis/04-portafolios-creativos/guillaumegouessan.md) capitalización inconsistente). No se replican.

---

## 6. Recomendaciones de tokens base para una skill

Los valores son una propuesta propia derivada de las convergencias anteriores (no copian el CSS de ningún sitio). Cada decisión indica de dónde sale la evidencia.

### 6.1 Principios

1. **Un solo sistema fluido, con piso legible.** Combinar el "rem líquido" ([Kokuyo](../analisis/02-producto-marca-campana/kokuyo.md), [Oryzo](../analisis/02-producto-marca-campana/oryzo.md)) con `clamp()` para display ([Junni](../analisis/01-estudios-agencias/junni.md)). El cuerpo nunca baja de 14–15 px (riesgo documentado en [Kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) y [Oryzo](../analisis/02-producto-marca-campana/oryzo.md) a 768 px).
2. **Pocos pasos tipográficos, muy separados** ([p5aholic](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md), [Locomotive](../analisis/01-estudios-agencias/locomotive.md)): display, h1, h2, cuerpo, caption, más un "micro" de 11–12 px en mayúsculas.
3. **Una familia o un par.** Por defecto una grotesca libre en 3 pesos; el par serif + sans (Instrument Serif + Inter Tight) solo si el concepto es editorial.
4. **Color con roles, no con valores:** `bg`, `fg`, `muted`, `surface`, `line`, `accent`. El acento ocupa <5 % del área ([Locomotive](../analisis/01-estudios-agencias/locomotive.md), [SBS](../analisis/03-laboratorios-experiencias/sbs-storyline.md), [Guillaume](../analisis/04-portafolios-creativos/guillaumegouessan.md)).
5. **Temas por sección con `data-theme`** y transición de fondo de .3 s ([Locomotive](../analisis/01-estudios-agencias/locomotive.md)).
6. **Grid declarado con variables** (columnas, gutter, margen) y 3 rangos: 12 / 8 / 4 ([Locomotive](../analisis/01-estudios-agencias/locomotive.md)). Sin `max-width` para experiencias inmersivas; con tope de 1296–1440 para sitios de contenido ([Google Caps](../analisis/02-producto-marca-campana/google-caps.md)).
7. **Textura como capa aparte** (overlay fijo con `pointer-events: none`), nunca pegada a componentes ([Homunculus](../analisis/01-estudios-agencias/homunculus.md), [Junni](../analisis/01-estudios-agencias/junni.md)).

### 6.2 Breakpoints y grid

| Token | Valor | Evidencia |
|---|---|---|
| `--bp-sm` | 700 px (4 col) | [Locomotive](../analisis/01-estudios-agencias/locomotive.md) 699/700; [Google Caps](../analisis/02-producto-marca-campana/google-caps.md) 600 |
| `--bp-md` | 1024 px (8 col) | [Locomotive](../analisis/01-estudios-agencias/locomotive.md), [Unseen](../analisis/01-estudios-agencias/unseen.md), [Google Caps](../analisis/02-producto-marca-campana/google-caps.md) |
| `--bp-lg` | 1440 px (12 col, tope opcional) | [Google Caps](../analisis/02-producto-marca-campana/google-caps.md); diseño a 1440 en [Locomotive](../analisis/01-estudios-agencias/locomotive.md) y [Kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) |
| `--grid-cols` | 12 / 8 / 4 | [Locomotive](../analisis/01-estudios-agencias/locomotive.md) |
| `--grid-margin` | 40 / 20 / 20 px | [Locomotive](../analisis/01-estudios-agencias/locomotive.md); margen móvil 16–28 en [Oryzo](../analisis/02-producto-marca-campana/oryzo.md) y [Google Caps](../analisis/02-producto-marca-campana/google-caps.md) |
| `--grid-gutter` | 20 / 20 / 10 px | [Locomotive](../analisis/01-estudios-agencias/locomotive.md) |
| `--content-max` | 1296 px (opcional) | [Google Caps](../analisis/02-producto-marca-campana/google-caps.md) |
| `--measure` (ancho de lectura) | 640 px | [Google Caps](../analisis/02-producto-marca-campana/google-caps.md); panel de 680 en [Homunculus](../analisis/01-estudios-agencias/homunculus.md) |

### 6.3 Escala de espaciado

Base de 4 px a bajo nivel y saltos fluidos arriba (convergencia de [Locomotive](../analisis/01-estudios-agencias/locomotive.md), [Kokuyo](../analisis/02-producto-marca-campana/kokuyo.md), [Google Caps](../analisis/02-producto-marca-campana/google-caps.md) y [Guillaume](../analisis/04-portafolios-creativos/guillaumegouessan.md)).

| Token | Valor | Uso |
|---|---|---|
| `--space-1` | 4 px | micro-gaps |
| `--space-2` | 8 px | iconos, etiquetas |
| `--space-3` | 12 px | filas compactas |
| `--space-4` | 16 px | gap de tarjetas |
| `--space-5` | 24 px | párrafo → media |
| `--space-6` | 32 px | bloques |
| `--space-7` | 48 px | subsecciones |
| `--space-8` | 64 px | secciones pequeñas |
| `--space-9` | `clamp(80px, 10vw, 150px)` | secciones |
| `--space-10` | `clamp(100px, 14vw, 200px)` | separación grande |
| `--space-11` | `clamp(140px, 17vw, 250px)` | aire de cierre |

### 6.4 Escala tipográfica

Fluida con `clamp(mín, preferido, máx)`. Los máximos coinciden con lo medido a 1440 en los sitios de referencia más cercanos.

| Rol | Desktop (≈1440) | Móvil (≈412) | `clamp()` propuesto | line-height | tracking | Referencia |
|---|---|---|---|---|---|---|
| `display` | 110–180 | 40–74 | `clamp(2.5rem, 7.6vw, 11rem)` | 0.9–1 | −0.02em | [Locomotive](../analisis/01-estudios-agencias/locomotive.md) 110 px; [p5aholic](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) 180 px |
| `h1` | 64–70 | 32–36 | `clamp(2rem, 4.6vw, 4.5rem)` | 1.05–1.1 | −0.015em | [Locomotive](../analisis/01-estudios-agencias/locomotive.md) 70; [Guillaume](../analisis/04-portafolios-creativos/guillaumegouessan.md) 64 |
| `h2` | 40–45 | 28–30 | `clamp(1.75rem, 3vw, 2.8rem)` | 1.1–1.2 | −0.01em | [Utsubo](../analisis/01-estudios-agencias/utsubo.md) 40; [Kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) 45 |
| `h3` | 28–36 | 20–24 | `clamp(1.25rem, 2vw, 2.25rem)` | 1.2 | 0 | [Google Caps](../analisis/02-producto-marca-campana/google-caps.md) 36/28; [Kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) 29–35 |
| `lead` | 20–26 | 16–18 | `clamp(1.125rem, 1.4vw, 1.625rem)` | 1.35 | 0 | [Locomotive](../analisis/01-estudios-agencias/locomotive.md) 26; [Guillaume](../analisis/04-portafolios-creativos/guillaumegouessan.md) 20 |
| `body` | 16–18 | 15–16 | `clamp(0.9375rem, 0.4vw + 0.85rem, 1.125rem)` | 1.5–1.6 (JP: 1.9–2.0) | 0 | [Utsubo](../analisis/01-estudios-agencias/utsubo.md) 16; [Google Caps](../analisis/02-producto-marca-campana/google-caps.md) 16–18 |
| `caption` | 13–15 | 12–13 | `clamp(0.8125rem, 0.2vw + 0.75rem, 0.9375rem)` | 1.3–1.4 | 0 a +0.02em | [Locomotive](../analisis/01-estudios-agencias/locomotive.md) 15; [Kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) 13 |
| `micro` (mayúsculas) | 11–12 | 11–12 | `0.75rem` fijo | 1.2–1.5 | +0.04–0.1em | [Utsubo](../analisis/01-estudios-agencias/utsubo.md) 12; [Kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) 11 |

Pesos: 400 (texto), 500 (UI y titulares), 600–700 (microcopy). Un peso 100–300 en display solo si la fuente lo soporta ([Utsubo](../analisis/01-estudios-agencias/utsubo.md) usa 100 a 96 px).

### 6.5 Familias por defecto (gratuitas)

| Token | Valor | Cuándo | Referencia |
|---|---|---|---|
| `--font-sans` | `"Inter Tight", "Hanken Grotesk", system-ui, sans-serif` | Por defecto | [Locomotive](../analisis/01-estudios-agencias/locomotive.md), [Oryzo](../analisis/02-producto-marca-campana/oryzo.md), [Unseen](../analisis/01-estudios-agencias/unseen.md) |
| `--font-serif-display` | `"Instrument Serif", "Cormorant Garamond", Georgia, serif` | Concepto editorial | [Locomotive](../analisis/01-estudios-agencias/locomotive.md), [Unseen](../analisis/01-estudios-agencias/unseen.md) |
| `--font-serif-text` | `"EB Garamond", "Source Serif 4", serif` | Lujo / cine / ficha | [Tao Tajima](../analisis/04-portafolios-creativos/taotajima.md), [Shader](../analisis/01-estudios-agencias/shader.md) |
| `--font-tech` | `"Space Grotesk", "Unbounded", sans-serif` | Tono técnico / HUD | [SBS](../analisis/03-laboratorios-experiencias/sbs-storyline.md) |
| `--font-mono` | `"IBM Plex Mono", "VT323", monospace` | Capa de sistema retro | [Shader](../analisis/01-estudios-agencias/shader.md) |
| `--font-jp` | `"Noto Sans JP", "Zen Kaku Gothic New", sans-serif` / mincho: `"Shippori Mincho"` | Contenido japonés | [Google Caps](../analisis/02-producto-marca-campana/google-caps.md), [Homunculus](../analisis/01-estudios-agencias/homunculus.md), [Junni](../analisis/01-estudios-agencias/junni.md) |

Notas de carga: precargar solo los 1–2 pesos del hero y usar `font-display: swap` (patrón de [Utsubo](../analisis/01-estudios-agencias/utsubo.md), [p5aholic](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) y [Locomotive](../analisis/01-estudios-agencias/locomotive.md)). Subsetear fuentes CJK pesadas: [Summer Afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) sirve 957 KB de Stylish para unas 200 palabras en inglés.

### 6.6 Paletas base por arquetipo

| Arquetipo | `bg` | `fg` | `muted` | `surface` | `accent` | Referencia |
|---|---|---|---|---|---|---|
| Editorial claro | `#FFFFFF` | `#000000` | `#666666` | `#F1F1F1` | `#DA382E` | [Locomotive](../analisis/01-estudios-agencias/locomotive.md), [Kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) |
| Cinematográfico oscuro | `#000203` | `#FAF5F0` | `#B3B3B3` | `#04171F` | `#F9B639` | [Utsubo](../analisis/01-estudios-agencias/utsubo.md) |
| Oscuro neutro | `#111111` | `#FFFFFF` | `#999999` | `#E0E0E0` (panel) | — | [Homunculus](../analisis/01-estudios-agencias/homunculus.md) |
| Cálido de producto | `#100904` | `#FFEDD7` | `#6C5F51` | `#382416` | `#DC5000` | [Oryzo](../analisis/02-producto-marca-campana/oryzo.md) |
| Papel suave | `#FFFDF8` | `#8D8981` (subir a `#7A766E`) | `#989389` | `#F9EFDC` | — | [Summer Afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) |
| Carbón + lima | `#1C1D21` | `#F7F7F7` | `#777777` | `#111111` | `#D3FF02` | [Junni](../analisis/01-estudios-agencias/junni.md) |
| Azul profundo (portafolio dev) | `#22333D` | `#FFFFFF` | `#708896` | `#19252B` | `#FF6C6A` | [Guillaume](../analisis/04-portafolios-creativos/guillaumegouessan.md) |
| Corporativo | `#FFFFFF` | `#202124` | `#5F6368` | `#F8F9FA` | `#1A73E8` | [Google Caps](../analisis/02-producto-marca-campana/google-caps.md) |

Reglas de uso:
- Validar contraste antes de fijar el par `fg/bg` (≥4.5:1 en cuerpo).
- Un acento por pantalla.
- Si el fondo es 3D o video, atenuar la base (ver el ×0.7 de [Tao Tajima](../analisis/04-portafolios-creativos/taotajima.md)) o añadir `text-shadow` suave ([Utsubo](../analisis/01-estudios-agencias/utsubo.md)).

### 6.7 Snippet propio de tokens (CSS)

```css
:root {
  /* color: roles */
  --bg: #ffffff;  --fg: #0a0a0a;  --muted: #666666;
  --surface: #f1f1f1;  --line: rgba(0, 0, 0, .12);  --accent: #da382e;

  /* grid */
  --cols: 12;  --gutter: 20px;  --margin: 40px;  --measure: 40rem;

  /* tipografía fluida con piso legible */
  --fs-display: clamp(2.5rem, 7.6vw, 11rem);
  --fs-h1:      clamp(2rem, 4.6vw, 4.5rem);
  --fs-h2:      clamp(1.75rem, 3vw, 2.8rem);
  --fs-h3:      clamp(1.25rem, 2vw, 2.25rem);
  --fs-lead:    clamp(1.125rem, 1.4vw, 1.625rem);
  --fs-body:    clamp(.9375rem, .4vw + .85rem, 1.125rem);
  --fs-caption: clamp(.8125rem, .2vw + .75rem, .9375rem);
  --fs-micro:   .75rem;

  /* espaciado */
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px;  --space-4: 16px;
  --space-5: 24px; --space-6: 32px; --space-7: 48px;  --space-8: 64px;
  --space-9: clamp(80px, 10vw, 150px);
  --space-10: clamp(100px, 14vw, 200px);
}

@media (max-width: 1024px) { :root { --cols: 8; --margin: 20px; } }
@media (max-width: 699px)  { :root { --cols: 4; --margin: 20px; --gutter: 10px; } }

[data-theme="dark"] {
  --bg: #0a0a0a;  --fg: #f4f1ec;  --muted: #b3b3b3;
  --surface: #151515;  --line: rgba(255, 255, 255, .15);
}

html { background: var(--bg); color: var(--fg); transition: background-color .3s ease; }
body { font-size: var(--fs-body); line-height: 1.55; -webkit-font-smoothing: antialiased; }
.display { font-size: var(--fs-display); line-height: .95; letter-spacing: -.02em; }
.micro   { font-size: var(--fs-micro); text-transform: uppercase; letter-spacing: .08em; }

/* capa de grano reutilizable, aparte de los componentes */
.grain {
  position: fixed; inset: 0; pointer-events: none; z-index: 50;
  background: url("/img/noise.png") repeat; opacity: .08; mix-blend-mode: multiply;
}

.grid {
  display: grid;
  grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
  column-gap: var(--gutter);
  padding-inline: var(--margin);
}
```

### 6.8 Checklist para el agente

- [ ] ¿Hay como máximo 2 familias y 3 pesos?
- [ ] ¿Display, h1 y cuerpo están separados al menos ×2.5 entre sí?
- [ ] ¿El cuerpo desktop ≥ 15 px y el móvil ≥ 14 px?
- [ ] ¿Los titulares tienen 2–7 palabras y un tono único?
- [ ] ¿El acento ocupa <5 % del área y pasa contraste?
- [ ] ¿La textura/grano es una capa aparte con `pointer-events: none`?
- [ ] ¿Hay espacio negativo deliberado (≥40 % del viewport sin texto en secciones de impacto)?
- [ ] ¿El grid está declarado con variables y cambia de columnas en 1024 y 700?
- [ ] ¿Los títulos hechos con imagen tienen texto alternativo? (riesgo visto en [Homunculus](../analisis/01-estudios-agencias/homunculus.md))
- [ ] ¿Se subsetearon las fuentes pesadas (CJK)? (riesgo visto en [Summer Afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md))

---

## 7. Huecos y limitaciones

- Esta síntesis se basa en las secciones 1 (voz), 4, 5, 6 y 15 de cada análisis. Los datos de movimiento, componentes, stack y rendimiento no se revisaron aquí.
- Las medidas de [Shader](../analisis/01-estudios-agencias/shader.md) y [Unseen](../analisis/01-estudios-agencias/unseen.md) sobre texto en WebGL son visuales (`[P]`), no CSS.
- [Homunculus](../analisis/01-estudios-agencias/homunculus.md) no tiene escala para sus titulares grandes: están hechos como imagen.
- No se propone alternativa libre para las tres fuentes de [p5aholic](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) en la sección revisada.
- Los `clamp()` de 6.4 son propuestas propias derivadas de los valores medidos; se deben validar visualmente en 360, 768, 1024, 1440 y 1920 px antes de fijarlos.
