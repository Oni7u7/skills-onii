# Catálogo transversal de COMPONENTES (14 sitios de referencia)

Síntesis de las secciones 3, 9, 10 y 11 de los 14 análisis. Todo dato lleva su sitio de origen; si un sitio no aparece en un tipo de componente es porque su análisis declara que no lo tiene (o no lo documenta). Los snippets son originales y están pensados como punto de partida accesible, no copia del código de los sitios.

## Índice de fuentes (claves usadas en las tablas)

| Clave | Sitio | Análisis |
|---|---|---|
| LOCO | Locomotive | [locomotive](../analisis/01-estudios-agencias/locomotive.md) |
| UTSU | Utsubo | [utsubo](../analisis/01-estudios-agencias/utsubo.md) |
| HOMU | homunculus | [homunculus](../analisis/01-estudios-agencias/homunculus.md) |
| SHAD | Shader | [shader](../analisis/01-estudios-agencias/shader.md) |
| UNSE | Unseen | [unseen](../analisis/01-estudios-agencias/unseen.md) |
| JUNN | Junni | [junni](../analisis/01-estudios-agencias/junni.md) |
| ORYZ | Oryzo (Lusion) | [oryzo](../analisis/02-producto-marca-campana/oryzo.md) |
| GCAP | Google Caps | [google-caps](../analisis/02-producto-marca-campana/google-caps.md) |
| KOKU | Kokuyo | [kokuyo](../analisis/02-producto-marca-campana/kokuyo.md) |
| SUMM | Summer Afternoon | [summer-afternoon](../analisis/03-laboratorios-experiencias/summer-afternoon.md) |
| P5AH | p5aholic experiments | [p5aholic-experiments](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) |
| SBS | SBS Storyline | [sbs-storyline](../analisis/03-laboratorios-experiencias/sbs-storyline.md) |
| GGOU | Guillaume Gouessan | [guillaumegouessan](../analisis/04-portafolios-creativos/guillaumegouessan.md) |
| TAOT | Tao Tajima | [taotajima](../analisis/04-portafolios-creativos/taotajima.md) |

## 0. Lectura rápida: quién tiene qué

| Tipo | Sitios con el componente | Sitios que NO lo tienen (según su análisis) |
|---|---|---|
| Header / nav | LOCO, UTSU, HOMU, SHAD, UNSE, JUNN, ORYZ, GCAP, KOKU, GGOU, TAOT, P5AH (solo "← BACK") | SUMM (solo HUD), SBS (solo HUD) |
| Menú móvil / overlay | LOCO, UTSU, UNSE, JUNN, ORYZ, KOKU, SHAD (hamburguesa; contenido NV), TAOT (lista de obras) | HOMU, SUMM, GGOU, P5AH, GCAP, SBS |
| Botones / CTA | casi todos; con caja: LOCO, UTSU, UNSE, JUNN, ORYZ, GCAP, KOKU, SHAD, TAOT (PLAY), SBS (píldoras) | P5AH, GGOU, SUMM |
| Lista / índice de proyectos | LOCO, P5AH, TAOT, JUNN, GGOU, UNSE | HOMU (tarjetas en modal), SUMM, GCAP |
| Case study | LOCO, JUNN, UNSE, SHAD, KOKU (historia) | HOMU, SUMM, ORYZ, GCAP, P5AH (visor), SBS, GGOU, TAOT (slide) |
| Footer | LOCO, JUNN, KOKU, ORYZ, UTSU (páginas internas), GCAP, SHAD, HOMU (CONTACT US) | SUMM, GGOU (rail social), P5AH, SBS, UNSE (CSS3D), TAOT (solo "back to top") |
| Cookies | LOCO, JUNN, KOKU (STRIGHT), GCAP (cargado, NV), SHAD (aside Singapore, no cookies) | HOMU, SUMM, ORYZ, GGOU, P5AH, TAOT, UNSE, SBS, UTSU (no visible) |
| Formularios / newsletter | LOCO (newsletter + L.I.S.A.), JUNN (chat), ORYZ (newsletter + campo "encryption"), SHAD (cupón, no es `<form>`), UTSU (copy-mail) | resto |
| Toggles | HOMU (Sound), SUMM (ficha sonido), UTSU (sonido), UNSE (mute), LOCO (sonido L.I.S.A.), KOKU (motion), JUNN (vista /works) | — |
| Contadores | LOCO, SUMM, TAOT, ORYZ, UTSU (paginación), KOKU (hero 1/3) | — |
| Marquees | LOCO (rail Careers), JUNN (JOIN US), SBS (tickers), HOMU (cinta móvil) | — |
| Scroll / progreso | ORYZ, UTSU, LOCO, SHAD, KOKU, SBS (anillo X) | — |

---

## 1. Headers y navegación principal

### 1.1 Variantes por sitio

| Sitio | Anatomía | Medidas | Tipografía / color | Estados y animación |
|---|---|---|---|---|
| **LOCO** | Grid 12 col fijo: logo (texto vivo "Locomotive" + ®), glifo, nav inline, CTA "Let's talk" a la derecha. Capa `.c-header_bg` aparte | alto 60 px, padding 0 40, z 800 | Helvetica Now Display 26/1.2; sobre el hero `mix-blend-mode:difference` + blanco | hover/actual = subrayado 2 px offset `.1em` sin transition; shuffle de letras; no se oculta al bajar; bg `.3s` + opacity `.2s` |
| **UTSU** | Fijo, `pointer-events:none` con hijos `all`: logomark 45×50 / wordmark 98×50 centrado / sonido + CONTACT + píldora de menú | top 40, lados 40 (20 ≤768), alto 50, z 3 | 12 px/600 `#FAF5F0` | letter roll en hover; wordmark entra `translate3d(-50%,-80px)→0` `1.2s` `--mainEasing`; oculta CONTACT ≤767 y wordmark ≤600 |
| **ORYZ** | Logo SVG 94×21 + 4 links; línea punteada bajo el activo | `left/right:45`, top 24, z 10, alto 0 | 12 px/500 mayúsculas crema | hover: los no señalados a opacity .5 + velo `#201914bf`; tema `.is-light` `#100904` |
| **UNSE** | Logo izquierda; nav + botón circular a la derecha | 1440×82, padding 14.4/28.8, z 80 | 17.28 px; capa hover en Saol Italic 18.72 | activo = cursiva permanente; `color .5s ease-out`; móvil: logo centrado, solo botón |
| **JUNN** | Solo botón MENU flotante (texto + botón 40×40) | top 38, right 40 (20/20 móvil) | "MENU" 10 px tracking .2em | `data-type` white/black cambia por sección vía ScrollTrigger |
| **KOKU** | Home: transparente 97/78 px (logo 135×24 + tagline + botón "///"). Internas: barra blanca 49 px con filete `#DEDEDE`, sub-nav 13/18 px | contenedor 1120 centrado | 15/22 px 500 | actual `#A3A3A3` + barra 2 px; hover `.5` |
| **SHAD** | Logo + 4 links + CTA "☎ Book a call", sin fondo, hairline | alto ≈100 (66 móvil) | STIX medium ≈20 px, subrayado 1.5–2 px | activo sin subrayado; hover bold + brillo; el texto cambia de color por escena (`uiMode`) |
| **GCAP** | Lockup Google (logo + "Wearable…" link) en barra Glue | 64 px, logo 42×38, link 275×48 radio 4 | Google Sans 500 16/24 | se oculta al bajar, reaparece al subir; foco: `#e8eaed` |
| **HOMU** | Logo `h.` (57×51) + "/ Contact" + "Sound"; sin menú | top/left 24 | Google Sans 15 px | subrayado 1 px `scale 0→1` .3 s |
| **GGOU** | **Nav vertical** de 3 items rotada −90° (disco Home, Work, About) | — | 18/400 | inactivo .5 → 1 en .5 s; oculto ≤767 |
| **TAOT** | `#header` wordmark + About (flecha 45×7) a la izquierda; `facebook / vimeo` a la derecha; barra oblicua 1×27 a 22° | top 30, left/right 40 | 14/600 tracking .4em | en Home el wordmark se desliza fuera `translateX(-200)` |
| **P5AH** | No hay header; solo "← BACK" (About) y marco del visor (día) | back a `left 3.33vw` | Aventa 3.14vw | fade GSAP .9/.6 s |
| **SUMM / SBS** | No hay header; HUD (ver §14) | — | — | — |

### 1.2 Patrones observados
1. **Header "invisible"**: sin fondo, el contenido pasa por debajo (SHAD, UTSU, ORYZ, HOMU). Para legibilidad se recurre a `mix-blend-mode:difference` (LOCO, P5AH marco, HOMU cursor) o a cambio de tema por sección (SHAD `uiMode`, JUNN `data-type`).
2. **Letter roll / shuffle en hover**: LOCO (shuffle de letras), UTSU y UNSE (SplitText por carácter), ORYZ (patrón "flipper").
3. **Estado activo por tipografía**, no por color: UNSE (cursiva), UTSU (`.active{opacity:.7}`), LOCO (subrayado).

### 1.3 Recomendación accesible
- Usar `<header>` + `<nav aria-label="Principal">` con `<ul>`; marcar la página actual con `aria-current="page"` (KOKU lo hace en sus botones; GGOU y TAOT no usan ARIA y el análisis lo marca como defecto).
- Nunca `pointer-events:none` en el contenedor sin restaurarlo en hijos y sin que el foco por teclado siga funcionando (UTSU lo resuelve con `:focus-visible` y mismo efecto que hover).
- Todo hover debe tener equivalente `:focus-visible`; GGOU pone `outline:0` sin sustituto (anti-patrón).
- Con `mix-blend-mode:difference` verificar contraste en ambos fondos o ofrecer variante sólida al hacer scroll (LOCO usa `.c-header_bg` con opacidad 0→1).
- Añadir skip link (solo SHAD lo tiene: `a11y-skip-to-content`).

```css
.site-header{position:fixed;inset:24px 40px auto;z-index:50;display:flex;justify-content:space-between;align-items:center}
.site-header a{color:inherit;text-underline-offset:.15em;text-decoration-thickness:2px;text-decoration-line:none}
.site-header a:is(:hover,:focus-visible,[aria-current="page"]){text-decoration-line:underline}
.site-header a:focus-visible{outline:2px solid currentColor;outline-offset:4px}
@media (max-width:1024px){.site-header{inset:16px 20px auto}}
```

---

## 2. Menús (desktop y móvil overlay)

| Sitio | Tipo | Disparador | Panel | Items | Animación | A11y documentada |
|---|---|---|---|---|---|---|
| **LOCO** | Overlay completo ≤1024 | Texto "Menu"↔"Close" | fixed full-screen z 750, `#312DFB`, texto blanco | serif `min(12vw,70px)` lh 1.4, abajo; actual subrayado; pie "Français" 18 px | **sin animación** (display none↔block) | `aria-expanded`, `aria-controls`, focus-trap, `Esc` |
| **UTSU** | Overlay full `nav.fixed-full` | Píldora 43×29 `#04171F`, 3 puntos → barra 15×2 | Centrado; About / logo 3D / Contact (96 px), `日本語 · Blog · Works` 12 px | Letras con dos capas máscara (`#F9B639` → crema) | Wipe por máscara; hover letter roll | `aria-label` Menu/Close Menu, `aria-expanded`, `aria-controls`, `aria-haspopup` |
| **UNSE** | Panel derecho | Círculo 39 px blanco | `max-width:41rem` (590 px a 1440), `#f1edeb`, desde la derecha `translateX(100%)→0` | Saol Display 90 px con número en superíndice; activo en sans `#d6d6d6` con subrayado 7 px | letras `scaleX 0→1` escalonadas; hover por carácter `expo.inOut` .6 s stagger .03 | no documentada |
| **JUNN** | Tarjeta que crece desde el botón | `button.menu_btn` 40×40 con 3 puntos | `#111`, radio 20, 340×657 (móvil `100vw−20 × 100vh−20`) | 6 items 24 px, viñeta lima → tachado | puntos → X `.38s cubic-bezier(.7,0,.4,.8)` | **defecto**: botón vacío sin `aria-label` ni `aria-expanded` |
| **ORYZ** | Cajón derecho móvil | Píldora "MENU" 78×35 borde 1 px dashed, radio 3em | 295 px (margen + 3 col), `#100904`, 100vh | 4 links 40.65 px mayúsculas | activo: botón relleno crema, etiqueta "CLOSE" | el botón es un `<div>` sin rol (defecto) |
| **KOKU** | `<dialog>` nativo full-screen | "///" (tres slashes a 54°) → "×" | Blanco; cabecera con "Site animations" switch, "Search site", ×; cuerpo = hub | Acordeones `openease` 200–300 ms | foco gestionado por `DialogManager` | `<dialog>`, `role="switch"`, `aria-checked` |
| **TAOT** | Vista lista de obras | Hamburguesa 30×30 (23 móvil) → X | Video se funde a blanco; lista de 19 filas | miniatura 144×81 + título 16.48 px | `isHover`/`isLoop` | sin ARIA |
| **SHAD** | Hamburguesa 3 líneas (`menu.svg`) en móvil | — | contenido NV | — | — | — |
| **HOMU, SUMM, GGOU, P5AH, GCAP, SBS** | Sin menú ni hamburguesa | — | — | — | — | — |

**Lecciones**
- Los menús más sólidos en accesibilidad son LOCO y KOKU (focus-trap, `Esc`, `<dialog>`); los más expresivos (JUNN, ORYZ) tienen disparadores sin semántica: no copiar ese defecto.
- Un menú sin animación (LOCO) es una opción válida y barata cuando el resto del sitio ya es muy cinético.
- Mostrar el estado de la página actual dentro del menú (subrayado en LOCO, tachado en JUNN, cursiva en UNSE).

**Receta accesible (original)**

```html
<button id="menu-btn" aria-expanded="false" aria-controls="menu">Menu</button>
<dialog id="menu" aria-label="Navegación principal">
  <nav><ul><li><a href="/work" aria-current="page">Work</a></li><li><a href="/about">About</a></li></ul></nav>
  <button type="button" data-close>Close</button>
</dialog>
<script>
const b=document.getElementById('menu-btn'),d=document.getElementById('menu');
b.addEventListener('click',()=>{d.showModal();b.setAttribute('aria-expanded','true')});
d.addEventListener('close',()=>{b.setAttribute('aria-expanded','false');b.focus()});
d.querySelector('[data-close]').addEventListener('click',()=>d.close());
</script>
```
`<dialog>.showModal()` da focus-trap, `Esc` y `inert` del fondo sin código extra (mismo enfoque que KOKU).

---

## 3. Botones y CTAs

### 3.1 Tabla comparativa

| Sitio / variante | Forma | Medidas | Tipografía y colores | Estados / animación |
|---|---|---|---|---|
| **LOCO `.c-button`** | Sin fondo ni radio; `border-top` 2 px, label izquierda, icono derecha (`::after` 75 %) | alto 48, `min-width:200`, full 325 | Helvetica Now 26 px | hover: shuffle del label; foco: label subrayado 2 px |
| **LOCO pills L.I.S.A.** | pill `border-radius:999px; padding:.5em 1.5em` | `.8rem` | primary relleno / secondary borde 1 px `color-mix(…20%)` | invierte; `[disabled]` opacity .5 |
| **ORYZ `.btn`** | Píldora radio 3em, padding 1.2em 2em, mayúsculas 500 | ≈41 alto | `#ffedd7` / `#100904` | hover invierte `.18s ease-in-out` |
| **ORYZ `.is-dark`** | Fondo `#382416`, borde 2 px transparente | 46–47; large 53 (1.5em 3em) | crema | hover borde `#dc5000` + `inset 0 0 .75em` `.25s` |
| **ORYZ `.is-orange`** | Fondo `#dc5000` | ≈44 | texto `#100904` | halo pulsante `0 0 1em #dc5000`; hover → crema |
| **ORYZ Copy URL** | Borde 1 px dashed | 26 alto | crema | "COPIED!" + destello naranja 3 s |
| **UNSE `.btn--regular`** | Píldora con SVG de fondo, 3 capas de texto (content / cloned `-120%` / select) | 138×34, 170×37, 100×39, Enter 169×67 | 15.12/12.96 px; 4 variantes fill/border × light/dark con variables `--text --hoverText --hoverFill --border` | texto rueda y relleno sube |
| **UNSE `.btn--circle`** | Círculo blanco 39 px (hit 53) | — | hover `#212121`, `scale(1e-5)→1` | menú, mute, mundo |
| **JUNN flipBtn** | Texto + chevron sin caja en reposo; al hover gira en X y asoma pastilla | 484×87, radio 6 | junni 29.04 px tracking .1em | `rotateX(-90deg) translateY(50%)` `.2s`; móvil sin flip |
| **UTSU CTA final** | Solo texto: h3 40/60 px + microcopy 12 px/700 | 481×117 | roll por letra | único "botón primario" |
| **UTSU BEGIN EXPERIENCE** | Disco SVG 140×140 | — | 12 px/500 `#FCFCFC` | hover `scale(1.25)` 1 s |
| **SHAD primario "Book a Call Today"** | Rectángulo radio ≈3 px, inclinado 1–2° | 450×62 | `#403A2F` / `#EDE6D3` 25 px | — |
| **SHAD "Close ×" / "Continue →"** | Rectángulo radio ≈3 | 112×46 / 200×64 | `#0F0E0C` / `#1E1A14` | — |
| **GCAP primario** | Botón Material/Glue | 265×50, `min-height:48` | hover `#185abc` + sombra; doble aro de foco; `forced-colors` cubierto | `disabled`: `#f8f9fa` / `#9aa0a6` |
| **GCAP outlined** | Borde `#5f6368` | 226×50 / 182×50 | — | — |
| **KOKU `cButton`** | Bloque por talla (32→304 rem de alto) | `_btnl` 176, `_btn2l` 240 | base `#EEEEEE`, hover `#DEDEDE` | `aria-current=page` invierte |
| **HOMU Enter / Inside** | Pill 200×50 borde 2 px `rgba(255,255,255,.4)`; círculo 124×124 | — | 22 px | relleno blanco sube desde abajo `0.2s ease-out`; anillo rota 4 s linear |
| **TAOT PLAY** | Disco 160×160 `rgba(255,255,255,.7)` | tablet 100, móvil 26vw | "PLAY" 20/600 | hover `#000/#fff` |
| **SBS "call" píldora** | Negra 33 px con sub-píldora blanca `a[tel]` | punto 13 px `#AD0000` | Neue Machina 1.2em | punto parpadea 4 s; hover flicker `.1s` |
| **P5AH / GGOU / SUMM** | No hay botones con caja | — | — | — |

### 3.2 Patrones
- **Dos familias**: "texto con filete/subrayado" (LOCO, UTSU CTA, JUNN en reposo, HOMU) frente a "píldora" (ORYZ, UNSE, SBS, KOKU chips). Las primeras dependen del contexto y pesan menos visualmente; las segundas necesitan estados de foco explícitos.
- **El hover como transformación 3D o de relleno** es común: JUNN (`rotateX`), UNSE (texto cloned), HOMU (relleno desde abajo), ORYZ (inversión de color).
- **Móvil**: el efecto se elimina (JUNN móvil sin flip, padding 0, alineado a la izquierda); todos los hovers van detrás de `(hover:hover) and (pointer:fine)` (JUNN, UTSU, LOCO).

### 3.3 Recomendación accesible
- Áreas táctiles mínimas de 44–48 px (GCAP `min-height:48px`; UNSE hit area 53 px; KOKU tallas ≥ 32 rem + padding).
- Usar `<a>` para navegar y `<button>` para acciones; evitar `<div>` (defecto de ORYZ y JUNN).
- Estados `:focus-visible` con anillo doble o `outline` de 2–3 px (GCAP doble aro; SUMM `outline:3px solid #5D5A57; outline-offset:4px`).
- Respetar `forced-colors` (GCAP).
- Contraste: texto `#1C1D21` sobre lima `#DCFF46` (JUNN) cumple con holgura; revisar los grises tenues (SUMM loader a 1.87:1 es decorativo, no copiar en CTAs).

```css
.btn{display:inline-flex;align-items:center;gap:.5em;min-height:48px;padding:.9em 1.6em;border-radius:999px;
  border:2px solid transparent;background:var(--ink);color:var(--paper);font:500 1rem/1 var(--font-ui);text-decoration:none;
  transition:background-color .18s ease-in-out,color .18s ease-in-out,box-shadow .25s}
@media (hover:hover) and (pointer:fine){.btn:hover{background:var(--paper);color:var(--ink);border-color:var(--ink)}}
.btn:focus-visible{outline:3px solid var(--ink);outline-offset:4px}
.btn[disabled]{opacity:.5;pointer-events:none}
@media (prefers-reduced-motion:reduce){.btn{transition:none}}
```

---

## 4. Enlaces de texto

| Sitio | Estilo | Valores | Fuente |
|---|---|---|---|
| LOCO | Subrayado con grosor = filete (2 px; 1 px ≤1024), `underline-offset:.1em`; display: subrayado permanente `.05em`, hover `dashed`; listas `.c-list`: "↗" opacity 0→1 | — | [LOCO](../analisis/01-estudios-agencias/locomotive.md) |
| HOMU | `::after` 1 px (2 px el correo), `scale(0,1)→(1,1)`, origen derecha→izquierda, `0.25–0.3s ease-out` | patrón único del sitio | [HOMU](../analisis/01-estudios-agencias/homunculus.md) |
| TAOT | `.underline` 1 px `scaleX(0)` origin `0 0`, `.3s cubic-bezier(.645,.045,.175,1)` | solo en `.pc :hover` | [TAOT](../analisis/04-portafolios-creativos/taotajima.md) |
| JUNN | Redes: `::after` 1 px `#DCFF46`, `.4s cubic-bezier(.86,0,.07,1)`; WEBSITE: resaltador lima `linear-gradient(0deg,#ddff47 0 100%)`; cuerpo `#9AC000` hover `opacity .5` | — | [JUNN](../analisis/01-estudios-agencias/junni.md) |
| SUMM | Enlace de firma: barra 13×3 px a la izquierda que encoge `scaleX(.65)` en `.4s cubic-bezier(.5,0,.1,1)`, sin subrayado | `#989389` | [SUMM](../analisis/03-laboratorios-experiencias/summer-afternoon.md) |
| GGOU | Inline en About: solo `opacity .5 → 1` (se distingue solo por opacidad: defecto de a11y) | — | [GGOU](../analisis/04-portafolios-creativos/guillaumegouessan.md) |
| P5AH | "More info…" con `border-bottom:1px solid #fff`; cursor ×2.5 | Aventa 18 px | [P5AH](../analisis/03-laboratorios-experiencias/p5aholic-experiments.md) |
| GCAP | `#1a73e8` subrayado con `border-radius:4px` | — | [GCAP](../analisis/02-producto-marca-campana/google-caps.md) |
| KOKU | `cIcontext`: icono absoluto a la izquierda, hover texto `.5` + flecha en bucle | padding-left por talla | [KOKU](../analisis/02-producto-marca-campana/kokuyo.md) |
| SHAD | Subrayado 1.5–2 px offset ≈4 px; "Visit site ↗" 24 px | `#1E1B14` | [SHAD](../analisis/01-estudios-agencias/shader.md) |

**Recomendación**: un enlace debe distinguirse por algo más que el color o la opacidad (WCAG 1.4.1). El subrayado animado de HOMU/TAOT/JUNN es seguro si en reposo ya hay un subrayado, o si el hover es adicional. Usar `text-decoration-thickness` y `text-underline-offset` (LOCO) para un subrayado nativo; reservar el pseudo-elemento para efectos.

```css
a.u{position:relative;text-decoration:none}
a.u::after{content:"";position:absolute;inset:auto 0 -2px 0;height:1px;background:currentColor;
  transform:scaleX(1);transform-origin:left;transition:transform .3s cubic-bezier(.86,0,.07,1)}
@media (hover:hover){a.u:hover::after{transform:scaleX(0);transform-origin:right}}
```

---

## 5. Listas e índices de proyectos

| Sitio | Estructura | Medidas | Hover / estados | Móvil |
|---|---|---|---|---|
| **LOCO Featured** | Filas con título huge centrado, filete 2 px; miniatura inline entre palabras | fila 152 px; título 110 px (`7.6389vw`) | miniatura 0→165×110, `.45s` / `.2s` salida `cubic-bezier(.23,1,.32,1)`; shuffle y depixelado | 40 px, filas 61, sin miniatura |
| **LOCO /work** | Tabla nombre / categoría / ciudad (grid 12: 1–6 / 7–9 / 10–12) | fila 26 px, 47 filas | `border-bottom` negro, "(+)", miniatura flotante col 5–6 (210 px) con `outline:4px`; acordeón abierto "(-)" con galería | "(+)" fijo, sin miniaturas (`hover:none`) |
| **LOCO equipo / awards** | `.c-team-list`: cabecera "01 / Design / 9 people"; Awards con "(287)" | — | "(+)" y botón invisible que cubre la fila | — |
| **P5AH índice** | `works_item` 10.5vw (151 px), `h2` Arges 12.5vw uppercase con capas `outline` + `fill`; índice Oroban 22 px | 34 filas | hover contorno `.35` `0.3s cubic-bezier(.3,.1,.2,1)` + cursor ×3.5; scroll solo con rueda | **sin versión móvil** |
| **TAOT lista** | `ul > li.list_item`: número + miniatura + título, posiciones por JS en 3 columnas de 325 px, gutter 60 | `#list` 1095 px | parallax flotante con lerp aleatorio; hover DOM + WebGL | filas horizontales (thumb 35vw + título 45vw) |
| **JUNN rodillo (home)** | `ul.home_works_list` 3D (`perspective:500px`), título Montserrat 700 + descripción JP por carácter | font `min(150px,9.375vw)` | activo cuando `|rotX|<12.5°` | `min(90px,11.47vw)` |
| **JUNN servicios** | Filas 127 px, `border-top:1px #DADA…`, número Barlow Condensed 90 px en contorno | — | capa `#1C1D21` con `clip-path` desde la línea media `0.24s` | estado por `data-center` |
| **JUNN /works** | Grid 2 col (570×320), toggle lista / "drumroll" | 12 por página, paginación | imagen→video en hover (WebGL) | 1 columna |
| **GGOU `a.WorkItem`** | Título 20/600 + punto coral 14 px + subtítulo 18 `#708896`; paso 36 px | línea 35 | hover: push 50 %, roll de gradiente, preview en monitor 3D | punto 7 px, sin hover |
| **UNSE /projects** | Grid 2 col de tarjetas WebGL (≈560×290) que se doblan con la velocidad | filtros píldora | hover escala interna 1.1 | filtro "Filter ⌄" 106×40 |
| **KOKU hub / news** | Tarjetas `gnaviGroupUnit` + lista `mInfotaggedlist` (fecha + tag + titular con elipsis) | filetes 1 px `#DEDEDE` | — | columna única de 388 px |
| **ORYZ reviews** | Tabla de testimonios: estrellas, quote 22.5 px, autor, imagen 4:3 | fila con dashline | opacidad `.2→1` al cruzar el centro (teleprompter) | avatar 55 px |

**Patrón dominante**: el índice tipo "tabla" con filete, título de gran tamaño y preview al hover (LOCO, P5AH, GGOU, TAOT). **Recomendación**: que la fila completa sea un único `<a>` (LOCO usa un `<a>` absoluto con `font-size:0` y un `h3` sr-only; el título visible va `aria-hidden`, lo que exige cuidar que el nombre accesible no se duplique); la preview es un extra, no la única forma de saber qué es el proyecto (en táctil desaparece en LOCO, GGOU, TAOT). P5AH y TAOT responden solo a la rueda o a gestos, sin teclado: añadir flechas/Tab.

```html
<ul class="index">
  <li><a href="/work/a"><span class="name">Proyecto A</span><span class="meta">Sector</span><span class="loc">Ciudad</span></a></li>
</ul>
<style>
.index a{display:grid;grid-template-columns:6fr 3fr 3fr;padding:3px 0;border-bottom:2px solid transparent;text-decoration:none;font-size:26px}
.index a:is(:hover,:focus-visible){border-bottom-color:currentColor}
</style>
```

---

## 6. Tarjetas

| Sitio | Tarjeta | Spec | Fuente |
|---|---|---|---|
| LOCO | Tarjeta 3D (anillo 5:7 = 440×616; equipo 3:4 = 440×587), fondo negro, caption con 2.ª línea sangrada; ficha de producto `.c-shop-tile` (imagen + `1fr auto` título / "Buy now→") | 26 px | [LOCO](../analisis/01-estudios-agencias/locomotive.md) |
| HOMU | Tarjeta de trabajo 16:9, `grayscale(90%)` + halftone, play 60×60, título + pill "View live"; ítem 3D con miniatura circular 240–280 px y doble anillo | — | [HOMU](../analisis/01-estudios-agencias/homunculus.md) |
| ORYZ | Hero card esmerilada 267×310 (blur WebGL + tinte `#FFEDD6` α .15 + borde 1 px); tarjetas de sustainability en grid 16 col (4+6+6) verde `#445231` / durazno `#f6e0c6` con número gigante; piezas sociales con marco punteado | alto 495 px | [ORYZ](../analisis/02-producto-marca-campana/oryzo.md) |
| KOKU | Hub `li.gnaviGroupUnit` con chaflán `_clipPC32/_clipSP16`, head 144 px (91 móvil), titular 23/29 px, icono 24 px, fondo `--keycolor`; citas en caja blanca borde 1 px rotadas ±3° | padding 32 | [KOKU](../analisis/02-producto-marca-campana/kokuyo.md) |
| GCAP | Tarjeta DIY: foto 3:2 (616×411, radio 16) + h3 28/36 + p + botón outlined | `span-6` | [GCAP](../analisis/02-producto-marca-campana/google-caps.md) |
| SUMM | "Papel apilado" (info y toast): hoja clara + hoja trasera desplazada 8–10 px y rotada .5–1°, radio 5 | Info 720×432, toast 730×126 | [SUMM](../analisis/03-laboratorios-experiencias/summer-afternoon.md) |
| SBS | Tarjeta de papel (partición de 1 u × ≤4 u, líneas 2 px, fillets ≈38 px), cluster de video con passe-partout | — | [SBS](../analisis/03-laboratorios-experiencias/sbs-storyline.md) |
| SHAD | Cupón (borde discontinuo 3 px + tijeras), tarjeta "New business" (borde discontinuo 2 px, retrato 158 px) | 520 px | [SHAD](../analisis/01-estudios-agencias/shader.md) |
| JUNN | Caso `/works`: 570×320 radio 10, título 48 px, subtítulo JP 18 px; tarjeta flip de video 603×369 → 1127×690 | — | [JUNN](../analisis/01-estudios-agencias/junni.md) |
| UNSE | Tarjeta WebGL con título negrita, servicios, flecha ↘ y línea 1 px | — | [UNSE](../analisis/01-estudios-agencias/unseen.md) |

**Recomendación**: la tarjeta es un `<article>` con un único enlace principal (patrón "stretched link": `a::after{position:absolute;inset:0}`), imagen con `alt` informativo o vacío si el título ya lo describe. Las tarjetas dibujadas en WebGL (UNSE, JUNN, SBS) necesitan un espejo DOM; SHAD lo documenta como "capa a11y espejo" (`fieldset` + `legend "Project carousel"` + `aria-live`).

```css
.card{position:relative;border-radius:16px;overflow:hidden}
.card a::after{content:"";position:absolute;inset:0}
.card:focus-within{outline:3px solid currentColor;outline-offset:4px}
```

---

## 7. Galerías, carruseles y sliders

| Sitio | Mecánica | Spec | Controles | Fuente |
|---|---|---|---|---|
| LOCO `.c-gallery` | Swiper `loop`, `grabCursor` | contenedor 10 col, slides 900×507 con peek de 2 col | pie en grid 12: "Image" / "01 / 03" / "→" | [LOCO](../analisis/01-estudios-agencias/locomotive.md) |
| SHAD carrusel film-strip | Tira curva en perspectiva con perforaciones | flechas 52×52 negras, 12 puntos (22 px el activo) | drag, rueda horizontal, flechas, teclas, puntos, clic por zonas UV; overlay a11y con `aria-live` | [SHAD](../analisis/01-estudios-agencias/shader.md) |
| ORYZ galería wearable | Marco 556×720 borde punteado, track de 8 slides, miniaturas laterales 195×252 al 50 % | cuasi-snap por scroll (10 % de pausa), sin `scroll-snap` CSS | scroll | [ORYZ](../analisis/02-producto-marca-campana/oryzo.md) |
| ORYZ social | Tira horizontal sticky: scroll vertical → `translateX` 1:1; revelado `clip width 0→100%` `expoInOut .67s` | móvil: tarjetas apiladas + barra de segmentos (2 px, activo `#dc5000` con `flex-grow:3`) | — | idem |
| KOKU carrusel de fotos | Foto 408×288 + tarjetas de 228 px; flechas ‹ › en caja 48×24 con muesca; `._draggable` | Milestones | flechas + arrastre | [KOKU](../analisis/02-producto-marca-campana/kokuyo.md) |
| UNSE sliders de caso | `.js-grid-slider` con cursor drag (disco blanco con flechas y anillo de progreso) | — | arrastre | [UNSE](../analisis/01-estudios-agencias/unseen.md) |
| TAOT | Slides de obra con prev/next y contador (§12) | navi 900 px, 2 enlaces 360×41 | rueda, swipe vertical, enlaces | [TAOT](../analisis/04-portafolios-creativos/taotajima.md) |
| SBS | Mural 2D arrastrable con lente | drag ganancia ×15 | HUD | [SBS](../analisis/03-laboratorios-experiencias/sbs-storyline.md) |

**Recomendación accesible**: contenedor `role="group" aria-roledescription="carousel"` con etiqueta; cada slide `role="group" aria-label="2 de 8"`; botones previo/siguiente reales; si hay autoplay, botón de pausa (SBS y ORYZ no lo ofrecen). Respetar `prefers-reduced-motion`. Los carruseles solo con arrastre (UNSE, SBS) necesitan alternativa de teclado.

---

## 8. Plantilla de case study

| Sitio | Hero | Meta | Cuerpo | Cierre |
|---|---|---|---|---|
| **LOCO** `/work/lightship-1` | `padding-top:25vh`; fila superior "Case Study" (col 3) y categorías (col 4); título huge 110/121 px, año, sector/ciudad; imagen 670×422 en col 3–4 con `margin-top:-9.72vw` | "Website(s) \| lightshiprv.com" en pitch sticky (wrapper 200vh, `clip-path`) | bloques alternados: full-bleed 1440×1080, `section-overline -no-border` ("About", "Mandate", "Approach") col 7–12 a 26 px, Awards (70/30), pares de imágenes, medios radio 8 px, mockups | galería "01 / 03", CTA "Visit ↷ …" huge, Credits `.c-list`, Next project sticky 200vh con barra de progreso |
| **JUNN** `/works/[slug]` | barra `#1C1D21` 118 px "‹ BACK TO INDEX" + MENU; KV 1425×802 en canvas (video) + 5 persianas de 108 px | `dl` 38.46 % \| 1fr: CLIENT / SCOPE / RELEASE / WEBSITE + CREDIT | contenedor 90 % (máx 1300), cuerpo 900 px centrado, figuras 900×506 radio 10, texto 17.2 px lh 2 | CTA VISIT SITE ↗ (flipBtn 484×84), PREV/NEXT 2×713×356 con WebGL, banda BACK TO INDEX `#1A1B1E` |
| **UNSE** `/projects/{slug}/` | título de 4 bloques en WebGL en dos tipografías (Saol Italic / Neue Montreal) ≈85 px + modelo 3D | PROJECT OVERVIEW 11 px + párrafo 28 px; SERVICES, DATE, CLIENT, LOCATION (stagger .1) | texto 2 col, imágenes 1140 px (peel + parallax), mockups con teléfono 3D | botón `View project ↘`; plano WebGL "siguiente proyecto" (transición `projectToProject` tras ≈2·innerHeight de rueda) |
| **SHAD** `/work/<slug>` | layout **horizontal**: columna izquierda H1 ≈78 px/500, subtítulo ≈30 px, cuerpo ≈19 px lh 30; panel oscuro 500×730 inclinado con video | "Visit site ↗" | scroll horizontal | "Next Project": etiqueta 26 px + nombre 78 px + "Continue →"; header solo logo + "Close ×" |
| **KOKU** historia (plantilla A) | h1 serif 45/56 px alternando oscuro `#272727` / gris `#666`; cinta "Values and History" | fundador, citas rotadas ±3° | secciones por era con ilustración Lottie (scrub), carrusel, nav sticky "The KOKUYO Journey" (5 píldoras punteadas) | `#footCategory` → CTA `_btn2l` → breadcrumb → footer |
| Resto | HOMU (ventanas modales #1/#2/#3), TAOT (deep-link a un slide `/works/asa-dan/`), P5AH (`/day/NNN/` visor), SBS (`/storyline/<id>`), GGOU (proyectos externos) no tienen case study interno | — | — | — |

**Esqueleto recomendado (derivado de LOCO + JUNN)**
1. Hero: título (`h1`) + año + sector/ubicación + categoría + imagen principal.
2. Bloque de datos como `<dl>`: cliente, alcance, año, sitio, créditos.
3. Narrativa en 2–3 secciones cortas (contexto, enfoque, resultado) con `h2` reales.
4. Medios alternando full-bleed y contenidos (radio 8–10 px en LOCO/JUNN).
5. Premios / reconocimientos como lista (LOCO "Awards (2)").
6. CTA al sitio (`target="_blank" rel="noopener"` con aviso "se abre en pestaña nueva", como SHAD).
7. Siguiente proyecto con enlace textual real (los planos WebGL de UNSE/JUNN no bastan).

---

## 9. Footers

| Sitio | Estructura | Medidas | Estilo | Comportamiento |
|---|---|---|---|---|
| **LOCO** | 3 grupos (Menu col 1–6, Social 7–9, External 10–12) con título + `border-bottom:2px`; póster de dirección/teléfono/email a 70 px con glifos | `margin-top:160`, ítems 31 px | email copia al portapapeles ("Copied to clipboard!" por `alert`); "Newsletter ↓" abre modal; "Cookie preferences" reabre el gestor | móvil: lista principal oculta salvo "Français" |
| **JUNN** | Footer lima `#DCFF46` revelado (`position:sticky; bottom:…; border-radius:100px 0 0`), menú 2 col, logo SVG 793×295, PAGE TOP con doble chevron y Lottie | alto 699 | viñeta → tachado en links | móvil: radio superior `clamp(25px,…,100px)` |
| **KOKU** | Fondo generativo `footvisual` (bloque keycolor 832 px + rayas a −54° en subcolor); nav grid 3×144 px; fila legal; CI 289×52 | 836 px | links entran con `autostepin`; acordeones "+" en móvil | selector de idioma "Japanese \| English" |
| **ORYZ** | Logo L, h2 de 2 párrafos, botón lusion.co, caja "Built by Lusion", newsletter, contacto, redes, legales | grid 16 col | mensaje `aria-live` que pasa a `#ff6b6b` en error | una columna en móvil |
| **GCAP** | Footer Glue `#f8f9fa`, `border-top:1px #dadce0`; social 48×48 radio 50 %, links; acordeones en móvil | 766 px | Glue estándar | `glue-expansion-panel` |
| **UTSU** (internas) | 3 columnas: Follow us / EXPLORE / SERVICES; títulos 10 px/700 `#B3B3B3`, links 12 px uppercase | 1440×425 | — | home sin footer |
| **HOMU** | "CONTACT US" imagen 460 px + barra 3 px + frase JA + anillo 80vh | — | CTA que abre overlay Contact | `.wFooter` 70 % en móvil |
| **SHAD** | 3 columnas de contacto con bold 26 px, sellos globo y laureles | — | — | — |
| **GGOU** | Rail social vertical 14/400 rotado, `.5→1` | — | móvil: lista 16/600, `line-height:35px`, punto coral 7 px | — |
| **TAOT** | Solo `#backToTop` 50×35 con chevrón | — | — | — |
| **SUMM, P5AH, SBS, UNSE** | Sin footer; en UNSE el cierre es el botón del mundo y el CTA "Our 2025 Wrapped" | — | — | — |

**Recomendación**: `<footer>` con `<nav aria-label="Pie">` y listas; email como `mailto:` real (HOMU inyecta el `href` por JS como anti-spam: asegurar fallback visible); si se copia al portapapeles usar región `aria-live="polite"` en lugar de `alert` (LOCO). El "footer revelado" (JUNN) o fondo generativo (KOKU) son decorativos: no bloquear el contenido ni las rutas.

---

## 10. Banners de cookies y capas legales

| Sitio | Implementación | Spec | Notas |
|---|---|---|---|
| **LOCO** | CookieConsent v3 re-tematizado | caja `cm--box` ≈384×256 abajo-derecha, radios 0, sin sombra, título 28 px, texto 15 px, botones ≥42 px: "Accept All" (blanco/negro), "Accept Necessary", "Let me choose"; móvil ancho completo con botones apilados | reabre desde el footer ("Cookie preferences"); usa `prefers-reduced-motion` |
| **JUNN** | Propio | `bottom:30; right:40; width:460; #070707; radio 4`; grid texto \| OK \| ×; OK borde lima, hover relleno lima | móvil 95 % de ancho `bottom:20` |
| **KOKU** | Tercero STRIGHT (Vue) | tarjeta blanca ≈316×220 abajo-izquierda; móvil modal con 3 botones píldora coral `#FF7A7A` "Privacy Settings / Reject All / OK"; botón flotante circular ≈46 px al cerrarse | no sigue el sistema de diseño |
| **KOKU aviso de motion** | `mPopupalert` | `bottom:0; right:0`, ancho 368 rem, entra `.4s cubic-bezier(0,.5,.3,1)` desde `translate3d(100%,0,0)` | solo en plantillas "about" |
| **GCAP** | Glue cookie bar cargado, no visible (NV) | — | probable segmentación por región |
| **SHAD** | No hay banner (Umami sin cookies, do-not-track); **aside Singapore** `fixed` 502×54 (396×64 móvil), fondo `rgba(0,0,0,.5)`, borde `rgba(255,255,255,.14)`, botón "Dismiss" 32×32 | — | `env(safe-area-inset-bottom)` |
| **UTSU** | No visible en capturas (solo scripts GTM/consent) | — | — |
| Resto (HOMU, SUMM, ORYZ, GGOU, P5AH, TAOT, UNSE, SBS) | No tienen | — | GGOU: analítica sin consentimiento (defecto citado) |

**Recomendación**: botones "Aceptar" y "Rechazar" con el mismo peso visual (LOCO ofrece "Accept Necessary" como opción simétrica); `role="dialog"` no modal con `aria-labelledby`; no atrapar el foco ni bloquear el scroll; permitir reabrir (LOCO). Respetar `env(safe-area-inset-bottom)` (SHAD).

---

## 11. Formularios, newsletter y entrada de texto

| Sitio | Componente | Spec |
|---|---|---|
| **LOCO newsletter** | Input 70 px serif sin caja, `border-bottom:2px solid #000`, placeholder 30 % negro; "Subscribe →"; error rojo; modal con degradado `linear-gradient(0deg,transparent,#fff 50%)` |
| **LOCO `.c-form_*`** | Input `border-bottom:1px`, `padding:.3333rem 0`, label flotante, select con flecha de dos triángulos CSS, error = burbuja `crimson` con `clip-path` animado; FilePond [P] |
| **LOCO L.I.S.A.** | Formulario conversacional 26 px (22 móvil), cursor de bloque parpadeante, paso anterior `blur(4px)`/`scale(.8)`, checkboxes como pills, barra de progreso 4 px (`scaleX(var(--progress))`), bottom-sheet ≤1024 radio 8 px; hay sección `u-screen-reader-text` con h1, email, teléfono y dirección para SEO / no-JS |
| **JUNN chat** | Panel derecho ≈500 px (100vw <950): burbujas bot radio 4/20/20, opciones, burbuja usuario negra, input negro, botón enviar 40 px; indicador de escritura `messageSending 1.5s` (isla React) |
| **ORYZ newsletter** | Label sub2 .6, input 3em con dashline inferior, botón flecha 2.5em, mensaje `aria-live` |
| **ORYZ "encryption"** | Campo 191×37 con 4 líneas punteadas (3/6 px), `maxlength 10`, **sin label** (inaccesible) |
| **UTSU `.copy-mail`** | Correo 96 px peso 100 + pastilla 60 px `#04171F` 11 px; relleno crema con skew 25° al hover; "copied" 2.5 s |
| **SHAD cupón** | Borde discontinuo 3 px, línea de email "impresa", botón; **no es `<form>`** |
| **UNSE contacto** | Toggle New Business / General con reescritura carácter a carácter (CSS3D) |
| Resto | HOMU (anti-spam por JS en `mailto`), SUMM, GGOU, P5AH, GCAP, KOKU (búsqueda `mf-search`), TAOT, SBS: sin formularios |

**Recomendación**: `<label>` siempre visible o flotante verdadero (no solo placeholder; LOCO usa label flotante con placeholder transparente), errores con `aria-describedby` + `role="alert"`, `autocomplete` correcto, estados `aria-busy` (ORYZ newsletter lo usa en el botón). Para formularios conversacionales mantener un `<form>` real debajo, con ruta no-JS (LOCO).

---

## 12. Toggles (sonido, idioma, movimiento, vista)

| Sitio | Toggle | Spec | Semántica |
|---|---|---|---|
| **HOMU** | `Sound` texto 16 px, subrayado .25 s; OFF `opacity .4`; gate "with Sound / without Sound" que desbloquea audio | oculto ≤800 | — |
| **SUMM** | Ficha 32×32 `#F9EFDC`, radio 5, rotada 10°, sombra `2px 2px 0 #716C66`; dos iconos (mute / activo) | hover `scale 1.1`; press `x:2,y:2` y sombra a 0, `.15s power2.out`; foco `outline:3px solid #5D5A57; outline-offset:4px` | `div.interactive` con `tabindex="0"` |
| **UTSU** | `.sound-button` 40×50; onda 73×9 `animSound 3.5s linear infinite`; OFF línea fija; hover `stroke:#F9B639` | `localStorage.isMuted` | — |
| **UNSE** | `.mute-btn--global` círculo blanco, ecualizador de 5 barras; muteado: círculo oscuro con línea punteada | fijo abajo-izquierda | — |
| **LOCO** | Toggle de sonido L.I.S.A.: pill vertical negra 40×80, perilla blanca `translateY(100%)` | `-muted` | — |
| **ORYZ** | Botón mute del video 2.5em `#00000080` | — | — |
| **KOKU** | Switch "Site animations" (`cTogglemotion`): pista `round(72rem)+4 × round(20rem)+4`, radio 12rem, thumb primary, "ON \| OFF" 11 px | `role="switch"` + `aria-checked`; controla `body._motionreduced`; por defecto lee `prefers-reduced-motion` y se guarda en `localStorage.motionreduced` | **ejemplar** |
| **JUNN** | Toggle de vista /works: píldora ≈160×80 `#111` con perilla lima y dos iconos PNG | cambia `data-type` list/drumroll, `uType` 0.4 s `sine.out` | `button#toggle.toggle_checkbox` |
| **KOKU** | Selector de idioma "Japanese \| English": actual `opacity:.2`, separador 1×8 px | — | — |
| **UTSU** | Idioma por enlaces `日本語` en el menú | — | — |
| GGOU, P5AH, GCAP, SBS, TAOT, SHAD | Sin toggle de sonido ni idioma (SBS usa captions `<track>` WebVTT) | — | — |

**Recomendación**: el patrón de KOKU es el modelo a copiar para movimiento (switch + preferencia del sistema + persistencia con try/catch). Para sonido: `<button aria-pressed>`; nunca autoplay (HOMU y UTSU usan una puerta de entrada para obtener el gesto de usuario).

```html
<button type="button" id="snd" aria-pressed="false" aria-label="Sonido">🔇</button>
<script>
const s=document.getElementById('snd');
s.addEventListener('click',()=>{const on=s.getAttribute('aria-pressed')!=='true';
  s.setAttribute('aria-pressed',on);try{localStorage.setItem('sound',on?'1':'0')}catch{}});
</script>
```

---

## 13. Contadores, etiquetas numéricas y badges

| Sitio | Contador | Spec |
|---|---|---|
| LOCO | Entre paréntesis: "(13)", "(287)", "Positions(5)", filtros "All projects⁴⁷"; "(+)/(-)", "[01:11]", "©2026" | tipografía del cuerpo/h1; convención tipográfica del sitio |
| SUMM | HUD "N/5": Stylish 33/27 px, `#F9EFDC` con `text-shadow 2px 2px 0 #716C66`, `letter-spacing −.05em` | +1 al terminar la entrada del toast (sin tween del número) |
| TAOT | `#004 / #003` apilados que ruedan + `019` fijo | ligado a `progress` por frame |
| ORYZ | Odómetro "25" (columna de dígitos 2/5/6/7/8), ratings "[ 5/5 ]", "Custom reviews [ 364 ]" | animado en scroll |
| UTSU | Paginación de capítulos: 5 `li` 44×44, punto 4×4 (opacidad .15 / .6 / 1) con halo | `aria-label="SCROLL TO sectionN"` (poco descriptivo) |
| KOKU | Contador del hero `p.mptSectionContentCounter` 23 px con barra 3 px; chips de color 8×4 rem | — |
| JUNN | Números Barlow Condensed 90 px en contorno (servicios, value 01–04) | relleno lima en activo |
| UNSE | Contadores en filtros: chips 11.52 px con contador 9 px ("All 20 / Branding 5…") | — |
| P5AH | Fecha "DAYNNN Month D, YYYY" 6vh; **sin** contador n/34 | — |
| HOMU, GGOU, GCAP, SHAD, SBS | Sin contadores | — |

**Recomendación**: si el contador cambia dinámicamente, `aria-live="polite"` y texto equivalente completo ("3 de 5 secretos"); los números decorativos en contorno (JUNN) deben ser `aria-hidden` si repiten información.

---

## 14. Marquees y rails de texto

| Sitio | Marquee | Spec |
|---|---|---|
| **LOCO** `.c-rail` (Careers) | Línea huge sin salto "[L]✱⌒✱Positions(5)" | acoplado a velocidad de scroll: 1 px/frame + `0.2×lenis.velocity`, solo en vista |
| **JUNN** JOIN US | Bloques de 675 px, Lato 900 140.4 px, contorno 2 px `#DCFF46` (`-webkit-text-stroke`), relleno transparente | **scrub** (no loop infinito); `char-blinking` 2.1 s, delays .35 s; móvil 75.6 px con contorno 1 px |
| **SBS** tickers | Renglón de texto Light repetido 3×/6×, 1 línea centrada | 70 u/s × dt, dirección ±1 por renglón |
| **HOMU** cinta móvil | 3 sets clonados (1051 px c/u, 8 botones de 14 px) a `bottom:24px`; deriva −0.3 px/frame, arrastrable con fricción ×.85 | se atenúa 0.4 s mientras suena una voz |
| Resto (SUMM, ORYZ, GGOU, P5AH, GCAP, UTSU, UNSE, SHAD, KOKU, TAOT) | No tienen | — |

**Recomendación**: un marquee de texto decorativo debe ir `aria-hidden="true"` (con el texto real una sola vez en DOM), pausarse con `prefers-reduced-motion` y no contener enlaces. En la cinta de HOMU los elementos son botones: ahí sí deben ser accesibles por teclado y no pausarse solo por mouse.

```css
.marquee{overflow:hidden;white-space:nowrap}
.marquee__track{display:inline-block;animation:slide 30s linear infinite}
@keyframes slide{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.marquee__track{animation:none}}
```

---

## 15. Indicadores de scroll, progreso y paginación

| Sitio | Indicador | Spec |
|---|---|---|
| **ORYZ** barra | `#scroll-indicator__bar`: `top:0; right:0; width:60; height:200` (100 px móvil), `#ffedd7`, texto rotado 90° "• ORYZO-1 MODEL" 15/500; entra `translate3d(61px→0)`; móvil solo visible durante el scroll (se apaga 0.5 s después) |
| **ORYZ** cue | "Scroll to continue": icono 2em×1em + texto 12 px, fijo a 24 px del borde; oculto en secciones de flujo |
| **UTSU** | `.small-txt.fadeinout` 12 px, parpadeo 6 s `ease-in-out`; paginación vertical derecha (ver §13); HOLD/TAP TO INTERACT `.htibtn`: disco 120×120 (140 móvil), anillo de progreso r=58, pulso 4 s; `TAP ANYWHERE TO CLOSE` |
| **LOCO** next project | Overline sticky "Next Project / Scroll Down↓" + barra (caja borde 2 px, alto `.8em`, relleno `scaleX(var(--progress))`, origin top left); L.I.S.A. barra inferior 4 px |
| **SHAD** | Hint "Scroll to Inspect Our Closed Deals" ≈19 px + manitas pixel |
| **KOKU** | Barra de progreso SVG `mpahAnchorsLine`; nav sticky de 5 píldoras (borde punteado 1 px, radio ≈8, activa con borde sólido); anclas; marcador de año vertical `writing-mode:vertical-rl` |
| **JUNN** | Anillo `.circleCursor` "SCROLL DOWN・" (textPath, giro 15 s, 87–108 px); en móvil fijo a 78.5 % de altura (74 px) |
| **HOMU** | Sin indicador en la home (no hay scroll de documento); `sBar` 40×5 de acento en ventanas |
| **SBS** | Anillo X con progreso del audio/video |
| **GGOU** | `Arrow`: línea 1 px `#384750` con punta triangular 18×9, oculta en móvil |
| **GCAP, SUMM, P5AH, UNSE** | UNSE usa `.asscrollbar`; GCAP, SUMM, P5AH no tienen indicador |

**Recomendación**: los indicadores son decorativos salvo la paginación de capítulos; esa debe ser `<nav aria-label="Capítulos">` con `aria-current="step"` o `"true"`, nombres reales ("Capítulo 2: …", no "SCROLL TO section2" como UTSU) y no depender solo del color/opacidad (UTSU usa opacidad .15 / .6 / 1). Barras de progreso de lectura: `role="progressbar"` solo si aportan información; si no, `aria-hidden`.

---

## 16. Componentes singulares dignos de reutilizar

| Componente | Sitio | Idea |
|---|---|---|
| Ficha-botón rotada con sombra dura | SUMM | 32×32, rotación 10°, sombra `2px 2px 0`, press que "hunde" la ficha |
| Tarjeta de papel apilado | SUMM | dos hojas con offset y rotación mínima |
| Cierre de panel con "clic fuera / Esc / ✕" | SUMM | `.close-hit` + `Escape` |
| Modal con panel sobre imagen-título "enterrada" | HOMU | cabecera 420 px + panel `#e0e0e0` 680 px, título al 122.5 % del ancho tapado por el panel |
| Barra de acento 40×5 y subtítulo serif | HOMU | jerarquía mínima en ventanas de lectura |
| Píldora-cursor con nombre y lugar | SBS | `#000`, `#FFF`, 700 19.2 px, `10px 25px`, radio 100 |
| Barra emocional (6 emojis como navegación) | SBS | 31 px círculos; oculta ≤1000 |
| "Blur progresivo" bajo el header | UTSU | `div.progressive-blur` 1440×200 con ≥4 capas `.blur-layer` |
| Línea punteada como ornamento | ORYZ | `.o-dashline` 1 px, patrón 2/2 px, invertible |
| Chips de color como marca | KOKU | `cColortip` 8×4 rem, el segundo salta por la paleta |
| Chaflán por `clip-path` en tarjetas | KOKU | `_clipPC32`, `_clipSP16` |
| Aside de aviso temporal | SHAD | fijo abajo con `env(safe-area-inset-bottom)` y "Dismiss" |

---

## 17. Responsive de componentes (resumen por patrón)

| Componente | Desktop → móvil (con fuente) |
|---|---|
| Header | LOCO: nav + CTA → logo + "Menu"; UTSU: CONTACT y wordmark se ocultan; UNSE: logo centrado + solo botón; GGOU: nav vertical oculta, sin hamburguesa; HOMU: "Sound" oculto ≤800 |
| Menú | LOCO menú full-screen azul sin animación; UTSU full-screen negro con About / logo / Contact; ORYZ cajón 295 px; JUNN tarjeta casi a pantalla completa (inset 10 px, radio 20) |
| Hover → táctil | Todos los hovers detrás de `(hover:hover)` (LOCO, JUNN, UTSU); LOCO muestra "(+)" fijo y quita miniaturas; JUNN usa `data-center` (la fila al cruzar el centro se activa) |
| Listas | LOCO: 110 → 40 px; TAOT: 3 col escalonadas → filas con miniatura 35vw; JUNN: 2 col → 1 col |
| Cookies | LOCO: caja → ancho completo con botones apilados; JUNN: 95 % de ancho; KOKU: modal centrado |
| Footer | LOCO: 3 grupos → lista oculta + póster 37.7 px; KOKU: 2 col + acordeón "+"; GCAP: acordeones |
| HUD de juego | SUMM: 35 → 20 px, un único breakpoint 1200 px; SBS: HUD desaparece en landscape ≤1024; P5AH: **sin versión móvil** (aviso a pantalla completa) |
| Zoom | 5 de 14 bloquean zoom: JUNN, UNSE, SHAD, ORYZ, TAOT (`user-scalable=no`): anti-patrón de accesibilidad, no copiar |

---

## 18. Páginas interiores: mapa por sitio

| Sitio | Interiores |
|---|---|
| LOCO | `/work` (índice 47 filas + filtros: All 47 · Branding 15 · Digital 46 · Experience 34 · E-commerce 7 · Content 10), case study, `/agency` (tema `primary` #DA382E), `/careers` (tema dark), `/contact` (L.I.S.A.), blog, 404 |
| UTSU | `/ja/company` (tabla 820 px, blur progresivo, footer), `/about` (pestañas), `/contact` (pestañas NEW BUSINESS / JOIN US) |
| JUNN | caso, `/about`, `/works`, `/service`, `/recruit`, 404 con física Matter.js |
| UNSE | `/projects/`, `/contact/`, `/world/`, caso |
| SHAD | `/accessibility-statement`, `/work/<slug>`, 404 |
| KOKU | plantilla A "historia narrativa" y B "manifiesto + dominios"; ambas cierran con sub-nav → CTA → breadcrumb → footer |
| TAOT | Misma app con estado distinto (`/works/asa-dan/`, `/about/`, `/works/`) |
| GGOU | `/about` y `/works` = mismo `index.html`; `/sketches/<n>` y `/talk/<n>` (reveal.js) con otro sistema visual |
| P5AH | `/about/` (statement en escalera, sangrías 15 / 20 / 10 / 20 vw) y `/day/NNN/` (×34, marco con PREV/NEXT/INDEX en `difference`) |
| HOMU, SUMM, ORYZ, GCAP, SBS | Sin interiores propios (estados sobre la misma escena, modales o enlaces externos) |

---

## 19. Checklist de implementación accesible (transversal)

1. Semántica real: `header`, `nav`, `main`, `footer`; botones con `<button>`, enlaces con `<a>` (ORYZ y JUNN fallan en el disparador del menú; GGOU solo tiene `<nav>`).
2. `:focus-visible` en todo lo que tenga hover (GGOU y ORYZ lo omiten; SUMM, GCAP y UTSU sí).
3. Estados activos no solo por color/opacidad.
4. Movimiento: respetar `prefers-reduced-motion` y ofrecer switch visible (KOKU); LOCO solo lo hace en cookies y L.I.S.A.; GGOU no lo respeta.
5. Hover solo con `(hover:hover) and (pointer:fine)`; en táctil, equivalentes por posición o ninguno.
6. WebGL con espejo DOM (SHAD "capa a11y espejo") y `aria-hidden` en el canvas.
7. Objetivos táctiles ≥ 44–48 px.
8. No bloquear zoom del usuario.
9. Anunciar cambios dinámicos con `aria-live` (contadores, "copied", errores de formulario).
10. Foco gestionado al abrir/cerrar overlays; `Esc` cierra (LOCO, KOKU, SUMM).

## 20. Lagunas conocidas (no afirmar más de lo documentado)
- SHAD: contenido del menú móvil abierto y resto de proyectos `/work` no verificados [NV].
- JUNN: videos de `/works` en móvil no aparecieron en capturas; `/recruit` sin captura visual.
- UTSU: `/about` y `/contact` solo por HTML+CSS, sin captura.
- SBS: no hay capturas de una historia activa en móvil; tarjetas de proyecto en 1 columna de UNSE en móvil son [P].
- ORYZ: comportamiento táctil real del 3D sin comprobar [P].
- GCAP: banner de cookies cargado pero no visto [NV].
- HOMU: la inspección móvil de Inside/detalles/contacto falló; se infiere del CSS.
