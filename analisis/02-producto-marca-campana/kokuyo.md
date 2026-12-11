# KOKUYO — Análisis de diseño "del esqueleto a la piel"

> **URL:** https://www.kokuyo.com/en/ · **Captura:** 2026-12-10 · **Categoría:** corporativo-marca (secundaria: editorial-storytelling) · **Páginas analizadas:** home `/en/` (desktop y móvil), `/en/about/values-and-history/`, `/en/about/expanding-domains/#statement`, menú `<dialog>` abierto, footer desktop y móvil, sitemap (436 URLs `/en/`).
> **Método:** Chrome 157 headless con GPU real, desktop 1440×900 y Pixel 7 412×915 (viewport útil 412×839); DOM/CSS computado, `document.getAnimations()`, MutationObserver durante intro y scroll, lectura directa de los módulos JS (ES modules sin minificar en exceso) y 3 sondeos propios del editor. Rutas de evidencia relativas a `captures/kokuyo/` (evidencia cruda no distribuida; solo capturas en `referencias/capturas/kokuyo/`). Valores de confianza: **confirmado** (CSS/JS/medición), **probable** (inferido) o **no verificado**.
> **Aviso de captura que condiciona todo:** el scroll automático desktop **no avanzó** (`scroll.json` → y=0 en 28 pasos; en móvil se quedó en y=1678) porque el hero usa `scroll-snap-type: y mandatory` que JS añade/quita. Todo lo que está debajo del hero en desktop proviene de sondeos con `_snap` desactivado (`probes/desktop-below/*`, `probes/e-accordion2/*`). Las 12 capturas `sheet-scroll-a/b` solo muestran el video del hero repitiendo escenas.

---

## 0. Ficha rápida

| Campo | Valor |
|---|---|
| **Qué es** | Sitio corporativo global (EN) de KOKUYO Co., Ltd., empresa japonesa de papelería, mobiliario de oficina, diseño de espacios y e-commerce B2B (fundada en 1905). En campaña "120 aniversario" con el lema **"Curiosity is Life"**. CMS Drupal 11; home = 3 videos de marca apilados + mosaico de navegación de todo el sitio + 2 noticias + footer. |
| **A quién va dirigido** | Público internacional no japonés: inversionistas (IR), socios B2B, clientes de mobiliario/espacios, prensa y candidatos. Objetivo de negocio: reposicionar KOKUYO de "fabricante de cuadernos" a marca de curiosidad que cruza dominios (Stationery, Furniture, Space Solutions, E-commerce, Interior Design). |
| **Autor / estudio** | No encontrado (sin créditos en HTML, meta ni comentarios). **No verificado.** Los cortos del 3.er video los firman Shunji Iwai, Derek Tsang y Shuchi Talati (contenido, no web). |
| **Categoría** | `corporativo-marca` (secundaria: `editorial-storytelling` por las páginas de historia/valores). |
| **Firma visual** | Papelería convertida en UI: tarjetas de color plano con esquina inferior derecha **chaflanada a 54°**, chips de color que "caminan" por la paleta, rayas diagonales `///` en menú y footer, tipografía suiza (Helvetica Now) sobre ilustración pop-up de libro desplegable. |
| **Stack** | Drupal 11.4.10 (tema propio `kokuyo_theme`), jQuery 4.0.0 solo por el core de Drupal, **JS propio en ES modules nativos sin bundler** (≈60 módulos < 60 KB, patrón `data-action`), CSS propio con `rem` líquido + OKLCH + `@property`, 5 MP4 como "hero 3D", lottie-web 5.13.0 (solo `/about/values-and-history/`), YouTube iframe API en páginas about. **Sin** GSAP, Lenis, three.js/WebGL, Barba, audio ni framework SPA. |
| **Tipografías** | **Helvetica Now Text** 400/500/700 (kit Monotype `cdn.fonts.net`) · `hnr` (fuente propia que solo contiene U+0020) · **Tazugane Gothic Std N** (fallback JA, 120 subsets) · **Noto Serif JP** + YakuHanMP (serif narrativa) |
| **Paleta (HEX)** | Texto `#272727` · gris texto `#666666` · gris línea `#DEDEDE` · gris botón `#CECECE` · gris fondo `#EEEEEE` · blanco `#FFFFFF` · azul marca `#21CEF9` · verde `#00C77F` · rosa `#FDACE7` · coral `#F8767A` · arena `#DFDBCC` · lima (subcolor home) `#EAFECB` |
| **Firma de movimiento** | **Stop-motion de papel recortado**: `uAutostepin` asienta elementos en 2–4 saltos duros de 120 ms con offsets/rotación aleatorios; hovers **instantáneos** (`opacity .5`, sin transición); wipe diagonal a 54° (`uSlashshow`, 1.2 s `cubic-bezier(.3,0,.3,1)`); chips que saltan por la paleta; `steps(2/3)` en burbujas y tags; interruptor global "Site animations ON/OFF". |
| **Páginas analizadas** | `/en/` · `/en/about/values-and-history/` · `/en/about/expanding-domains/#statement` · menú desktop/móvil · footers. |
| **Complejidad de réplica** | **3/5.** Front-end sin WebGL ni librerías de animación (todo CSS + JS vanilla, replicable en días), pero con mucho detalle fino (escala `rem` líquida, `clip-path` con `tan()`, color relativo OKLCH, máscaras a 54°, `@property`, trim de leading con `cap`/`lh`). Lo que realmente cuesta es **producir los 3 videos ilustrados/filmados** (~24 MB únicos) y la ilustración de línea de las internas. |

---

## 1. Concepto, dirección de arte y voz

**Idea central.** KOKUYO traduce su universo de papelería a interfaz: tarjetas de color plano como separadores de archivero o post-its, con esquina cortada ("dog-ear") y pequeños chips de color como pestañas de índice. El hero no es una foto sino **ilustración animada en 3D isométrico tipo libro desplegable** (planos de color saturado sobre un cuarto dibujado en línea fina), hecha como video MP4. Debajo de ese gesto emocional, la interfaz es sobria: Helvetica Now pequeña, alineada a la izquierda, con mucho aire y sin sombras ni radios.

**Constante geométrica: 54° (36° respecto a la vertical).** Se repite en: el chaflán de todas las tarjetas (`--angle: 54deg`, `--bevelH = tan(54°)·bevelW`), el botón de menú "///" (`skewX(-36deg)`), los separadores "/" (`.cSlash`, `.uSlash`), la máscara `linear-gradient(126deg…)` del reveal `uSlashshow`, el panel `skewX(-36deg)` de los footers `_type4/_type5` y las rayas `repeating-linear-gradient(-54deg…)` del footer. Constantes derivadas que aparecen literales en el CSS: `.5877852523` (sin 36°), `.8090169944` (cos 36°), `.726542528` (tan 36°). **Confirmado** (`extra/common.pretty.css` l.165–191, 949–951, 1286–1377).

**Qué lo hace memorable.**
1. **El menú es el contenido:** el mismo mosaico `div.gnavi` vive inline en la home y dentro de `<dialog id="menuArea">` (`probes/desktop-below/d-gnavi-a.jpg` vs `d-menu-open.jpg`).
2. **Hero de 3 secciones `sticky` apiladas** (852 px cada una) con scroll-snap condicional y un solo video reproduciéndose a la vez.
3. **Footer generativo** de rayas/paneles diagonales cuyo par de colores (keycolor/subcolor) cambia por página y cuyo tipo (1 de 7) se elige por hash del `pathname`.
4. **Interruptor "Site animations ON/OFF"** visible, tratado como pieza de marca (menú + popup coral).
5. **Stop-motion sin easing**: lo "imperfecto" es el estilo (papel recortado que se acomoda a saltos).

**Referencias estéticas visibles:** diseño suizo/Helvetica; ilustración pop plana de libro desplegable; line art de 1 px sobre papel arena (internas de historia); collage de fotos recortadas en polígonos con esquirlas de color; globos de diálogo poligonales.

**Voz y copy.** Inglés corto, cálido y aspiracional (frases de 3–12 palabras); "KOKUYO" siempre en mayúsculas; CTAs **en mayúsculas desde el copy** (no `text-transform`: el estilo computado dice `none`). Subtítulos de categoría en pares poéticos de dos líneas. Tono conversacional con globos de diálogo en las internas. Citas reales (≤15 palabras): "Curiosity is Life" · "KOKUYO's Statement" · "Curiosity for the lives of all, today and always." · CTAs "120TH ANNIVERSARY MESSAGE", "VIEW THE SPECIAL WEBSITE", "List" · "Making learning fun and creation joyful" · "From Japan to the World" · "The product is not the goal." · globos "What do you mean?", "Tell us more!", "There is no end.".
**Detalle de QA:** en móvil se lee "cultures andcountries" (`shots/mobile-scroll-08.jpg`; el `<br>` de desktop se oculta sin dejar espacio en el source). Lección: con `<br class="pc">` deja un espacio antes.

---

## 2. Arquitectura de información y navegación

**Tipo:** multipágina (MPA, Drupal SSR; HTML de la home 12 KB). Home de **4677 px** en desktop (`outline-full.txt`) y **5150 px** en móvil (`probes/mobile-below.json`).

**Sitemap** (`extra/sitemap-urls.txt`: 15 695 URLs totales, casi todas JA; **436 en `/en/`**, verificado con `grep -c`):

| Sección `/en/` | URLs | Notas |
|---|---|---|
| `/en/` | 1 | Global Top (home) |
| `/en/about/` | 22 | `expanding-domains/` (+ `stationery`, `furniture`, `space-solutions`, `e-commerce`, `interior`), `our-culture/` (+ `challenges`, `connection`, `excitement`, `growth`), `values-and-history/`, `greeting/`, `company-overview/` (+ `philosophy`, `code-of-conduct`), `group-companies/`, `awards/` (+ `archives`), `business/`, `intellectual-property/` |
| `/en/furniture/` | 122 | catálogo EN |
| `/en/award/` | 87 | KOKUYO Design Award |
| `/en/insights/` | 80 | noticias ("News") |
| `/en/sustainability/` | 68 | |
| `/en/ir/` | 36 | Investor Relations |
| otras (~20) | | `businessoverview/`, `policies/`, `contact/`, `special/curiosity-is-life/`, `shortfilm120/`, `sns/`, `sitemap/`, `search/`, `products/`, `privacy/`, `locations/` |

Destinos externos: "Furniture" y "Space Solutions" → `https://www.kokuyo-furniture.co.jp/en/` (icono de enlace externo); "E-commerce" → `/business-supply/` con la nota "*Japanese only".

**Navegación principal** (`outline-full.txt` l.4–17): header fijo con logo (→ `/`), imagen-tagline "Curiosity is Life" (→ `/en/about/expanding-domains/#statement`) y botón "///" (`aria-label="Open Menu"`, `data-dialog-open=menuArea`). El menú es un `<dialog id="menuArea">` a pantalla completa con cabecera (logo, switch "Site animations", "Search site", ×) y el **gnavi**: About KOKUYO (acordeón con 7 sublinks: Expanding Domains, Our Culture, Values and History, Greeting, Company, Group, Awards), 4 dominios, Interior Design, 3 tarjetas especiales (Curiosity is Life · Future Scenarios; Group; Values and History) y 3 links (News, Sustainability, Investor Relations).

**Navegación secundaria (internas):** el header muestra el nombre de sección y la sub-nav de la categoría (Expanding Domains · Our Culture · Values and History | Greeting · Company · Group · Awards), que se repite al pie como `#footCategory`. **El breadcrumb va abajo** (barra gris `#EEEEEE` antes del footer), no arriba. Anclas internas: timeline por eras (`#s1905…#s2011`) y nav vertical sticky en Expanding Domains.

**Footer:** nav de 3 columnas, fila legal (Social Media, Personal Information Protection Policy, Terms of Use, Privacy Settings, Policies, Site Map, Contact Us), selector de idioma (Japanese | English), "Select Region" (→ `/en/about/group/`), copyright y bloque CI.

**Jerarquía de la home:** (1) 3 mensajes de marca en video, (2) hub de navegación por dominios, (3) 2 noticias, (4) breadcrumb + footer. **No hay** productos, casos, cifras ni testimonios en la home.

**Servicios de terceros** (`network.json → hosts`): GTM `GTM-5CT7SZTH`, GA4 (`G-G2ZH0E48RL`, `G-15WWN19E2P`), Marketo (Munchkin/RTP, `jquery-custom-ui` ~534 KB), Akamai mPulse (`go-mpulse.net`, `akstat.io`, `akamaihd.net`), DoubleClick, `nakanohito.jp` (MA japonés), **WOVN.io** (traducción), **MarsFlag** (buscador), banner de cookies **STRIGHT** (IIJ, `cdn01.stright.bizris.com`), YouTube iframe API, J-Stream (`eqb160qbti.eq.webcdn.stream.ne.jp`, sirve el video del hero 2).

---

## 3. Recorrido de la home, sección por sección

> Coordenadas de documento a 1440×900 (`outline-full.txt`). Orden real: header fijo → hero ×3 (`<main>`, 0–2556) → gnavi (2556–3793, **fuera de `<main>`**) → news (dentro del gnavi) → breadcrumb → footer (3841–4677).

### 3.0 Header fijo + 3 copias "selfheader"
- **Captura:** `shots/desktop-hero-clean.jpg`, `extra/crops/hero-header.png`.
- **Propósito:** marca + acceso al menú. En la home flota transparente sobre el video.
- **DOM:** `header#kkyheadArea[data-action=header]` `position:fixed`, 1440×97, z-index 90. Además **cada slide del hero contiene su propio clon del header** (`<template>` dentro de `.mptFV`, clonado por `top.js`, `div.mptSectionHead`, `pointer-events:none`) para que el header cambie de color con el slide; la sección lleva `clip-path: inset(0)`, que recorta incluso a hijos `fixed` (técnica clave, `assets/css/166_css_top.css`). **Consecuencia a11y:** hay 4 logos y 4 botones de menú en el árbol, sin `aria-hidden`/`inert` visibles (probable ruido para lectores de pantalla).
- **Alto:** `--headAreaHeight: calc(1px + var(--space96))` = **97 px** (home desktop), `calc(1px + 76rem)` = **78 px** (home móvil), **49 px** en internas (`1px + 48rem`), **86 px** en `/en/about/` (índice; regla `data-dir="/en/about/"` = `1px + 85rem`, con `--headAreaYOffset: 17px`; confirmado en CSS).
- **Layout:** contenedor `.headnaviContainer.uCommonspread` de **1120 px centrado (x 160–1280)**: logo `img` 135×24 (x=160, y=36) → tagline `img` 132×22 (x=315, `margin-left:20rem`) → botón "///" (caja 85×43, glifo 65×23 en x 1215–1280).
- **Piel:** transparente y sin borde. `[data-white]` fija `--textcolor:white` (logo y tagline con `filter: brightness(0) invert(1)`). Regla superior de **4 px** del ancho del contenedor (`.headnaviContainer::before`, primary al 50%, o blanco con `data-white`) más un **segmento sólido de 4 px** del ancho del botón (`.headnaviTogglemenu::after`, 65 px).
- **Animación:** `.kkyheadnavi` entra con `transition: transform .4s cubic-bezier(0,.5,0,1)` desde `translate3d(0,-headAreaHeight,0)`; hover del "///" estira las barras (48.58 → 167.47 px, 100 ms lineal); hover sobre el tagline baja a `opacity:.5` (y `top.js` propaga `_hover` a las copias de cada slide). Detalle en §8.4.

### 3.1 Hero, slide 1/3 — "Curiosity is Life" (y 0–852)
- **Capturas:** `shots/desktop-hero-clean.jpg`, `shots/desktop1920-top.jpg`, `sheet-intro.jpg`, `sheet-scroll-a.jpg`.
- **Propósito:** mensaje del 120 aniversario.
- **Contenido:** `h2` "Curiosity is Life" · `p` "Curiosity for the lives of all, / today and always. We are KOKUYO." · link con icono circular "120TH ANNIVERSARY MESSAGE" (→ `/en/special/curiosity-is-life/`) · contador "1 / 3".
- **Layout:** `section.mptSection` = **1440×852** (`height: calc(100lvh − 48rem)`); **asoma una franja de 48 px del slide siguiente** (cara de una persona del video 2) como indicio de scroll, en lugar de flecha. El bloque de texto está abajo a la izquierda: `.mptSectionContentLabel` `position:absolute; bottom:0; max-width:50%; row-gap:48rem; padding-bottom:119rem`. Medido: titular y=600–656, bajada 690–738, link y≈795, contador alineado a la derecha (x 1231–1280). Bajo el contador, barra de 3 px del ancho del texto (`.mptSectionContentCounter::after`, `background: var(--textcolor)`), **estática**.
- **Tipografía:** titular **45/56 px, peso 500, blanco** (`span._44._n._b`); bajada 17/24 px peso 500; link 23/32 px peso 500 (mayúsculas del copy); contador 23/32 px peso 500.
- **Color:** blanco `#FFFFFF` sobre la ilustración; **sin scrim**. Contraste real blanco/escena ≈ 1.41–1.69:1 (muy bajo, ver §6).
- **Medios:** `<video>` a sangre completa `object-fit:cover`, `muted loop playsinline`, **sin `autoplay`** (JS lo arranca, `data-action=autoplayvideo`). Fuente desktop `movie_1_0_0.mp4` (6.48 MB, 12.012 s, sin póster = LCP); en móvil `movie_1sp_0_0.mp4`. Contenido: ilustración pop-up de libro desplegable con cambios de paleta por escena (celeste `#BADFF2`, verde menta, lila, periwinkle, beige): hombre que salta por una puerta, árboles que brotan del libro, casa-estantería, plaza con mercado, ciudad-bosque.
- **Interacción/animación:** el hero **no tiene animación de entrada**: texto y UI estáticos, todo el movimiento es el video. Todo el label es un `<a>` (`.mptSectionContentLink` 359×227, `pointer-events:auto` dentro de `.mptFV` con `pointer-events:none`). Hover: titular y bajada → `opacity:.5` (regla `:has(._hover)`), y la flecha del icono sale y vuelve a entrar (§8.4).

### 3.2 Hero, slide 2/3 — "KOKUYO's Statement" (y 852–1704)
- **Capturas:** móvil `shots/mobile-scroll-02.jpg` (no se capturó en desktop por el snap).
- **Contenido:** `h2` "KOKUYO's Statement" (sin bajada) + link "Curiosity is Life" (→ `/en/about/expanding-domains/#statement`) + "2 / 3".
- **Medio:** video live-action con poca profundidad de campo (bebé con chupón y bloque de madera verde): desktop `274dbe5e…_3.mp4` (4.44 MB, 20.067 s, servido por J-Stream), móvil `7b90e8b9…_3.mp4`. Tiene póster `span.uVideoPoster > cPicture` que recibe `.hide` (`transition: opacity .4s`) al evento `play`.
- **Layout:** mismo módulo; la sección es `position:sticky; top:0`, así que **se desliza encima de la 1** ("tarjetas apiladas"). Texto blanco.

### 3.3 Hero, slide 3/3 — "3 films from KOKUYO" (y 1704–2556)
- **Capturas:** `shots/mobile-scroll-03…14.jpg`, `sheet-mobile.jpg`.
- **Contenido:** `h2` "3 films from KOKUYO, / all inspired by curiosity." + bajada "Three directors from three different cultures and countries…" + "VIEW THE SPECIAL WEBSITE" (→ `/en/shortfilm120/`) + "3 / 3".
- **Medio:** tráiler de 3 cortos (`omnibus_pc.mp4` 7.53 MB, 15.015 s; móvil `omnibus_sp.mp4`). Tarjetas de título con serif de display quemadas en el video: "World Map / A film by Shunji Iwai", "As Written / Directed by Derek Tsang", "Hidden Sun / Written and directed by Shuchi Talati", "Global Premiere on Oct. 2 / Now on YouTube". Cierra con un **end card blanco** "Curiosity is Life + KOKUYO" (`shots/mobile-scroll-07.jpg`): ahí el copy blanco del label **desaparece** (blanco sobre blanco; solo queda el icono circular).

### 3.4 Hub de navegación "gnavi" (y 2556–3793)
- **Capturas:** `probes/desktop-below/d-gnavi-a.jpg`, `d-gnavi-b.jpg`, `probes/e-accordion2/acc-open.jpg` (estado abierto), `extra/crops/gnavi-about-corner.png`.
- **Propósito:** índice completo del sitio como mosaico; es literalmente el contenido del menú.
- **Fondo:** blanco (`oklch(1 0 0)`). Arriba, **banda gris `#EEEEEE` de 48 px** (`.gnavi::before{height:var(--space48);background:var(--gray_bg)}`) que remata el hero. `padding-top:112rem` (64 + 48), lateral 72rem, `padding-bottom:112rem`.
- **Layout (2 columnas, 1296 px de x=72 a 1368, separadas 56 px):**
  - **Columna principal 832 px** (`width: calc(100% − 408rem − 56rem)`, `row-gap:16rem`):
    - **About KOKUYO:** tarjeta 832×288 con video de fondo `menu_mv.mp4` (3.56 MB; 832×448 con `object-position:top`; móvil `menu_mv_0.mp4`): mujer escribiendo en un escritorio claro sobre fondo gris azulado. Titular 29/38 px 500; subtítulo 13/18 px `#666` "Business Domains, Employees, History, Company Info". Abajo a la izquierda: icono flecha-en-círculo 24 px, divisor vertical de 1 px (primary 20%) y "+" de acordeón (`button.gcategoryButton`, `aria-expanded`, `aria-controls="gabout"`).
    - **Rejilla 2×2 de dominios**, tarjetas 408×144 con gap 16: Stationery `#21CEF9`, Furniture `#00C77F`, Space Solutions `#FDACE7`, E-commerce `#F8767A`. Titular 23/32 px 500 arriba-izquierda (padding 32); subtítulo 13/18 px alineado a la derecha en 2 líneas; icono abajo-izquierda (flecha en círculo = interno; cuadro con flecha = externo); "*Japanese only" 11/20 px.
    - **Interior Design:** botón ancho 832×176 (`cButtonContent._btnl`), fondo `#CECECE`, título 19/28 px 500, texto 15/22 px `#666` a la derecha ("From what we wear and eat to how we live"), flecha de 18 px abajo.
  - **Columna secundaria 408 px** (grupo `._special` con `order:-1`, luego `._other`):
    - "Curiosity is Life / Future Scenarios", 408×192, video ilustrado `menu_special.mp4` (1.84 MB).
    - "Group / From Japan to the World", 408×192, imagen webp de globo celeste con etiquetas de colores (China, Japan, India, ASEAN, Oceania).
    - "Values and History / Step by step, we have built a 120-year history.", 408×192, fondo arena `#DFDCCB`≈`#DFDBCC` con line art `history.svg`.
    - **Links "other":** News, Sustainability, Investor Relations en 2 columnas de 192 px (gap 24): flecha en círculo de 20 px, texto 17/24 px 500, subrayado de 1 px `#DEDEDE` y chips de 10×4.
- **Chaflán:** `clip-path: polygon(0 0,100% 0,100% calc(100% − 44.04px),calc(100% − 32px) 100%,0 100%)` = corte de 32×44 px a 54° (`hero.json → special.clip`).
- **Color tips:** al pie de cada tarjeta (a 32 px del borde izquierdo) un par de chips de **12×4 px**: el 1.º en `--subcolor`, el 2.º `._change` que salta por la paleta (§8.4).
- **Estado abierto del acordeón (visto en `probes/e-accordion2/acc-open.jpg`, hallazgo nuevo):** click en "+" → `aria-expanded="true"`, el "+" pasa a "—", el subtítulo desaparece, la tarjeta About **crece de 288 a ≈448 px** (revela más del video: la mujer sentada en un banco sobre piso de madera), aparece la lista de 7 links (17/24 px, flecha de 8 px a la izquierda, `padding-left:26px`) y la fila Stationery/Furniture **queda tapada** (el crecimiento de 160 px = una fila de dominio + gap; las tarjetas son `position:absolute` por `:nth-child`; causa exacta **probable**). Un link bajo el cursor se atenúa a `opacity:.5` (hover universal).
- **Hover de tarjeta** (CSS confirmado; el sondeo no mostró diferencia visible porque el cambio es de ≈2 % de L): fondo `oklch(from var(--keycolor) calc(l − 0.02) calc(c * 1.02) h)` → `#21CEF9→#00C8F4`, `#00C77F→#00C178`, `#FDACE7→#F7A5E1`, `#F8767A→#F36E73`; titular `opacity:.5`; `transition:all` computado = 0 s (instantáneo).
- **Animación de entrada:** `data-action=autostepin` (stop-motion, §8.3): las tarjetas llegan desplazadas `translate3d(≈3–39px) rotate(±0.3–6.6°)` y se asientan en 240–480 ms (`motion.json → capIntro`).

### 3.5 News Releases (y 3548–3681, dentro de `.gnavi`)
- **Captura:** `probes/desktop-below/d-news.jpg`, `extra/crops/news.png`.
- **Layout:** `div.mInfotaggedlist.gnaviInfo` de 1296 px (x 72–1368), `margin-top:80rem`, regla superior de 1 px `#DEDEDE`, `padding-top:33rem`. Cabecera flex `space-between`: paralelogramo gris (slash `.cSlash`) + "News Releases" 19/28 px 500; a la derecha link "List" (flecha en círculo 16 px, 15/22 px).
- **Filas** (gap 14 px, una línea): `time` 13/18 px primary "2026.11.04" · tag pill 11/16 px (`padding:7px 9px`, `min-width:64rem`, `height:24rem`, `border-radius:30rem`, borde 1 px `#DEDEDE`, blanco) · titular 15/22 px `#666` con `text-overflow:ellipsis`.
- **Hover:** texto al 50 % y tag con primary al 50 % (color relativo). Instantáneo.

### 3.6 Breadcrumb + "page top" (y 3793–3841)
- **Captura:** `probes/desktop-below/d-footer.jpg` (arriba).
- `#footBreadcrumb` de 48 px, fondo `#EEEEEE`, contenedor 1120 px: "KOKUYO" 13/18 px **700** → ">" SVG (`footbreadcrumbArrow.svg` 40×9, gap 40) → "Global Top" 13/18 px `#666`. A la derecha, botón "page top" 62×48 (flecha ↑ SVG 12×16 con barra superior de 2 px y línea punteada de 1×16 a su izquierda). Hover: la flecha sube 2 px sin transición. `aria-label="ページの先頭"` (japonés en sitio EN).

### 3.7 Footer (y 3841–4677, 836 px)
- **Capturas:** `probes/desktop-below/d-footer.jpg` (home), `shots/inner1-scroll-11.jpg`, `shots/inner2-scroll-05.jpg` (internas).
- **Fondo generativo** `div.footvisual._type6[data-action=visualizefoot][data-types=7]`: bloque sólido en keycolor a la izquierda (**832 px** = `--visualbasewidth` 760 + 72) y desde x=832 **rayas a −54°** en subcolor. Home: keycolor `#21CEF9` + subcolor `#EAFECB`; en `_type6` el ancho de raya (`--slashwidth = 9.7rem × --linescale2`) **crece de 77.6 a 155.2 px** (`linescale2` 8→16, 2 s `cubic-bezier(0,0,.5,1)`), periodo = 2×raya (310 px perpendicular). Los 7 tipos están descritos en §8.3.
- **Nav:** grid de 3 columnas × 144 px, `column-gap:32px`, `row-gap:40px`, `grid-template-areas:"about business business"`, desde x=160. Cada grupo con regla superior de 1 px `#DEDEDE` (`mix-blend-mode:multiply`) y 2 color tips de 8×4. Títulos 17/24 px 500 (About KOKUYO, Stationery, Furniture, Space Solutions, E-commerce, News); sublinks 13/18 px; "Sustainability"/"Investor Relations" 15/22 px con filetes.
- **Fila legal** (y≈4506): 15/22 px primary; "English" (idioma actual) con `opacity:.2`; separador vertical 1×8 px; "Select Region" con flecha en círculo de 16 px. Copyright 13/24 px `#666`, `margin-top:16rem`.
- **CI** abajo a la derecha sobre las rayas: tagline SVG "Curiosity is Life" 282×47 + logo KOKUYO **289×52**, x 991–1280, negro.
- **Animación:** `_visualize` (IntersectionObserver) dispara la animación del tipo elegido una sola vez; los links del footer entran con `autostepin` y se re-disparan al abrir/cerrar acordeones.

### 3.8 Overlays de la home
- **Banner de cookies (tercero, STRIGHT):** tarjeta blanca ≈316×220 abajo-izquierda en desktop (modal centrado con 3 botones píldora coral ≈`#FF7A7A` "Privacy Settings / Reject All / OK" en móvil), entra con `slide-fade` Vue (`transition: opacity .25s ease`). Al cerrarse queda un **botón flotante** circular blanco ≈46 px con icono de 4 pétalos (`shots/desktop-hero.jpg`, `shots/mobile-hero.jpg`). No sigue el sistema de la marca. **No se aceptó.**
- **Menú `<dialog>`:** ver §9.4.
- **Aviso "This site has animations."** (`mPopupalert`): **no aparece en la home**, solo en plantillas about (ver §9.18 y §17).
- **Sin preloader:** los frames blancos de 0.4 a 4.2 s son latencia de carga (DOMContentLoaded 5697 ms en headless con trackers); no existe markup de loader (`grep -ci "preloader|loader"` = 0).

---

## 4. Layout, grid y espaciado

**Unidad maestra: `rem` líquido, 1 rem = 1 px de diseño.** Todo el CSS está en `rem` (≈25 000 usos contra 160 de `vw`, `css-analysis.json → units`), y la raíz escala con el viewport (`extra/common.pretty.css` l.1740–1746, **confirmado**):
- Desktop (≥768): `html{font-size: min(1.5px, 0.0006944444 × var(--vw))}` → 1 rem = vw/1440, con tope en 1.5 px (se alcanza a 2160 px).
- Móvil (≤767): `html{font-size: calc(0.0024509804 × var(--vw))}` → **1 rem = vw/408** (lienzo móvil diseñado a 408 px).
- `--vw: calc(100vw − env(safe-area-inset-left)*2 − var(--scrollbar)*1px)` descuenta notch y barra de scroll. `--vwnounit: tan(atan2(var(--vw),1px))` obtiene el número sin unidad. `--scale: min(1.5, 1/1440 × vwnounit)`.
- Valores medidos (`fluid-type.json`, `mobile.json`): 768 → **0.533 px** · 1024 → 0.711 · 1440 → 1 · 1920 → 1.333 · móvil 412 → 1.0098.
- Consecuencia: **el layout entero se escala proporcionalmente**, no se reacomoda (a 1920 todo es 1.333× más grande: contenedor 1493 px, hero 1016 px). **Efecto colateral calculado (no capturado):** de 768 a 1023 px el layout desktop queda al 53–71 %, así que 13rem = 6.9 px a 768 px. Si reutilizas la técnica, ponle piso (receta §14).
- Redondeo a píxel entero con `round()`: `round(48rem,1px)`, `round(nearest,24rem,1px)` en iconos y altos de línea, para que filetes y glifos queden nítidos.

**Contenedores (desktop a 1440):**

| Contenedor | Ancho | Margen lateral | Dónde |
|---|---|---|---|
| `.uCommonspread` | `min(1120rem,100%)` = **1120** | **160 px** | header, labels del hero, breadcrumb, footer, internas |
| `.gnavi` (hub/menú) | **1296** (padding 72rem) | **72 px** | mosaico y news |
| Columna de Values and History | 960 (x 240–1200) | 240 | `mpahFV`, `mpahSection` |
| Hero | 1440 a sangre | 0 | videos |
| `--maxscreenwidth` | 1920px | — | tope de recursos |

**Módulo del mosaico.** Gap 16 px; alturas múltiplos de 16 (144 dominio, 176 Interior Design, 192 especiales, 288 About = 2×144); anchos 408 y 832; separación entre columnas 56 px.

**Tokens de espacio** (`:root`, l.1734): `--space8 16 24 32 48 64 80 96 112 144` (rem) + utilidades `._mt8…._mt144`, `._pt…`, `._pb…`. Gaps más usados: 8, 12, 4, 16 rem.

**Grids reales** (`css-analysis.json → gridTemplates`): `var(--space144) ×3` (footer), `1fr 1fr`, `294rem 984rem` (Expanding Domains, texto | contenido), `149rem auto`, `repeat(auto-fill,minmax(310px,1fr))` (listados). El resto es flex con posicionamiento absoluto en el mosaico.

**Breakpoints:** el CSS propio tiene **uno solo, 767/768** (`@media(max-width:767px)` ×253 y `(min-width:768px)` ×209 en `common.css`). Los demás de `css-analysis.json → mediaQueries` (600, 656, 1294, 1600, 1720, 2200…) son del player de YouTube y otros terceros. Una regla DPR `(min-resolution:1.01dppx) and (max-resolution:1.99dppx)` ajusta filetes a 1.2 px.

**Ritmo vertical de la home (desktop):** hero 3×852 sin separación → banda gris 48 → 64 de aire → mosaico (288+16+144+16+144+16+176 = 800) → 80 → news (133) → 112 → breadcrumb 48 → footer (padding-top 72; nav 305; bloque legal en y+665). En internas, `.uCommonspread` lleva `padding-bottom:112rem` (80 móvil) con `row-gap` 80rem (48 móvil).

**Alineación y espacio negativo.** Texto casi siempre alineado a la izquierda; excepciones: subtítulos de tarjeta de dominio, contador del hero y CI del footer (derecha), statement serif de Expanding Domains (centrado). Mucho aire interior en tarjetas (titular arriba, icono abajo, a 32 px de los bordes). En el hero el texto ocupa ~25 % del ancho en el cuarto inferior, para dejar libre la ilustración.

**Z-index observados:** header/FV 90 · `menuhead` 100 · aviso de animaciones 200 · `.mptFV` 90 con `pointer-events:none`.

---

## 5. Tipografía

**Familias** (`network.json → fonts`, `css-analysis.json → fontFaces`, `common.pretty.css` l.1385 y 1636–1641):

| Rol | Stack | Archivos | Pesos | Fundición |
|---|---|---|---|---|
| UI y texto latino | `hnr, HelveticaNowText, TazuganeGothicStdN, sans-serif` | `HelveticaNowText_normal_normal_{400,500,700}.woff2` (kit Monotype `cdn.fonts.net/kit/dad39be7…`) | 400; **500 es el "bold" del sistema (`._b`)**; 700 solo en `._bb` (breadcrumb "KOKUYO") | Monotype |
| Glifo de espacio | `hnr` | `/themes/custom/kokuyo_theme/assets/fonts/hnr.woff2` con **`unicode-range: U+0020`** | 400 | propia: solo trae el espacio, para controlar el ancho entre palabras en texto mixto latín/japonés |
| Japonés (fallback) | `TazuganeGothicStdN` | ≈120 subsets woff2 por `unicode-range` (`…_subset1…120.woff2`) | 400 | Monotype |
| Serif narrativa (`._serif`) | `hnr, YakuHanMP, "Noto Serif JP", serif` | Google Fonts Noto Serif JP (`fonts.gstatic.com/s/notoserifjp/v34/…`) + YakuHanMP 4.1.1 (jsDelivr) | 400 (500 con `._b`) | Google / yakuhanjp (OSS) |

`font-display: swap`; `preconnect` a `fonts.gstatic.com` y `cdn.fonts.net`.

**Ajustes globales** (`._wf` en `<body>`): `font-feature-settings:"palt" 1`, `font-kerning:normal`, `text-rendering:optimizeLegibility`, `-webkit-font-smoothing:antialiased`, `font-optical-sizing:auto`, **`font-size-adjust: from-font`** (serif: `.48`), `letter-spacing:0em` (la serif en JA usa −0.04em; en EN 0).

**Trim de interlineado con `cap`/`lh`.** Cada clase de tamaño aplica `margin-block: var(--mt) var(--mb)` con `--mt: calc((1cap − 1lh) × 0.52 + 0.075em)` y `--mb: calc((1cap − 1lh) × 0.48 + 0.05em)`: recorta el medio leading arriba y abajo para que la caja del texto mida lo de las mayúsculas (un `text-box-trim` hecho a mano). `._n` usa 0.51/0.06em–0.48/0.06em y `._serif` 0.49/0.1em–0.49/0.06em.

**Escala del sistema** (utilidades; el nombre es nominal y el CSS rinde **+1 px**: `._44` → 45rem). Cada tamaño tiene line-height "amplio" por defecto y "narrow" con `._n` (el que usan titulares y UI). `._-1…._-9` bajan pasos y `._--1…._--9` los suben, **solo en móvil** (`common.pretty.css` l.1386–1634):

| Clase | Tamaño (rem = px a 1440) | line-height normal | line-height `._n` |
|---|---|---|---|
| `._10` | 11 | 20 | 16 |
| `._12` | 13 | 24 | 18 |
| `._14` | 15 | 28 | 22 |
| `._16` | 17 | 32 | 24 |
| `._18` | 19 | 36 | 28 |
| `._22` | 23 | 40 | 32 |
| `._28` | 29 | 40 | 38 |
| `._34` | 35 | 40 | 48 |
| `._44` | 45 | 40 | 56 |
| `._52` | 53 | 40 | 64 |

Pasos: **11 · 13 · 15 · 17 · 19 · 23 · 29 · 35 · 45 · 53** (+2 abajo, luego ≈ ×1.25).

**Uso real medido** (`hero.json/bottom.json/mobile.json/inner-pages.json → typo`, todo lo verificado contra los JSON):

| Rol | Familia | 1440 | 412 móvil | line-height (1440 / 412) | Peso | Tracking | Notas |
|---|---|---|---|---|---|---|---|
| Titular del hero (h2) | Helvetica Now | **45 px** | 35.3 px | 56 / 48.5 | 500 | 0 | sentence case |
| Titular de tarjeta About | Helvetica Now | 29 | 23.2 | 38 / 32.3 | 500 | 0 | |
| Link del hero, contador "1 / 3", títulos de tarjeta de dominio | Helvetica Now | 23 | 17.2 (link) / 23.2 (contador) | 32 / 24.2–32.3 | 500 | 0 | mayúsculas en el copy |
| Botón Interior Design, "News Releases" | Helvetica Now | 19 | 19.2 / 17.2 | 28 | 500 | 0 | |
| Bajada hero, links News/Sustainability/IR, categorías footer | Helvetica Now | 17 | 17.2 / 15.1 | 24 | 500 | 0 | |
| Subtítulos grandes ("From Japan to the World") | Helvetica Now | 17 | 17.2 | 24 | 400 | 0 | |
| Texto de botón, titular de noticia, links legales, "List" | Helvetica Now | 15 | 15.1 / 11.1 | 22 | 400 | 0 | |
| Subtítulos de dominio, fecha, sublinks footer | Helvetica Now | 13 | 13.1 | 18 | 400 | 0 | |
| Breadcrumb "KOKUYO" | Helvetica Now | 13 | 13.1 | 18 | 700 | 0 | |
| Copyright | Helvetica Now | 13 | 13.1 | 24 | 400 | 0 | |
| "*Japanese only", tags | Helvetica Now | 11 | 11.1 | 20 / 16 | 400 | 0 | |
| h1 serif de Values and History | Noto Serif JP (latín) | 45 | ≈35 | 56 | 500 | 0 (EN) | marcador blanco detrás de líneas oscuras |
| Frases de era ("The product is not the goal.") | Helvetica Now | 29 | — | 38 | 500 | 0 | two-tone |
| Statement serif centrado (Expanding Domains) | Noto Serif JP | 23 | — | 40 | 500 | 0 | 5 bloques |
| Frases serif de dominios ("The fun of stationery,") | Noto Serif JP | 29 | — | 40 | 400 | 0 | `_28._serif` |
| h2 de sección en Expanding Domains / botón `_btn2l` | Helvetica Now | 35 | — | 48 | 500 | 0 | |
| Frases gigantes de Expanding Domains | Helvetica Now | 45 | — | 72 (con `._-2`) / 56 | 500 | 0 | |
| Cuerpo de internas | Helvetica Now | 15 | — | **28** | 400 | 0 | color `#666` |
| h2 de era (17 px) | Helvetica Now | 17 | — | 32 | 500 | 0 | |

**Tipografía fluida.** Sin `clamp()` en tamaños: es lineal con el viewport vía `rem`. Titular del hero: 24 px a 768 · 32 a 1024 · **45 a 1440** · 60 a 1920 · 67.5 a ≥2160 (tope). En móvil: 32.2 a 375 · 35.3 a 412 · 65.8 a 767. **Hay un salto en el breakpoint:** a 767 px el titular mide ≈66 px y a 768 cae a 24 px (calculado).

**Detalles de piel.**
- *Two-tone* en titulares de interna: frases clave en primary `#272727` y el resto en `#666` dentro del mismo párrafo (`b,strong{font-weight:inherit}`: resalta por color, no por peso).
- **Marcador blanco** detrás de palabras clave: `linear-gradient(to top, transparent 2px, white 2px, white 20px, transparent 20px)` (`inner-pages.json → colors.gradients`).
- Numerales lining por defecto, sin `tnum`; fechas `2026.11.04`.
- `writing-mode: vertical-rl` en el marcador de año lateral ("1905") y en la nav sticky de Expanding Domains (`a.mpabAnchor` 28×101).
- `white-space:nowrap` en links del hero; `text-overflow:ellipsis` en noticias.
- `aria-label` en japonés dentro del sitio EN.

**Alternativas gratuitas:**

| Comercial | Alternativa libre | Nota |
|---|---|---|
| Helvetica Now Text 400/500/700 | **Inter** / **Inter Tight** (Google Fonts) | UI pulida con 500 real |
| | **TeX Gyre Heros** / **Nimbus Sans** | clones más fieles de Helvetica |
| | **Arimo** | métrica compatible |
| Tazugane Gothic StdN | **Noto Sans JP**, **Zen Kaku Gothic New**, **BIZ UDPGothic** | |
| Noto Serif JP + YakuHanMP | ya son libres | |
| `hnr` (solo espacio) | recrear con un subset de solo U+0020 | opcional |

---

## 6. Color, superficies y texturas

Tokens en **OKLCH** (`common.pretty.css` l.1759–1760; `hero.json → vars`). **Verificado:** convertí los 28 tokens a sRGB con la matriz OKLab estándar y coinciden con los HEX del borrador A; los marcados "fuera de gamut" se recortan a sRGB.

**Neutros y texto:**

| Token | OKLCH | HEX | Rol / uso |
|---|---|---|---|
| `--primary` / `--textcolor` | .2718 .001 0 | **#272727** | texto principal, iconos (SVG fill `#222222`) |
| `--primary10/20/40/60` | mismo con alfa .1/.2/.4/.6 | — | divisores (20 % en el de la tarjeta About) |
| `--gray_text` | .51 0 0 | **#666666** | texto secundario (subtítulos, cuerpo internas, noticias, copyright) |
| `--gray_text_light` | .715 0 0 | #A3A3A3 | texto terciario, ítem actual en sub-nav |
| `--gray_point` | .8 0 0 | #BEBEBE | separadores slash, borde del switch |
| `--gray_btn` | .85 0 0 | **#CECECE** | botón Interior Design, CTA `._darken` |
| `--gray_line` | .9 0 200 | **#DEDEDE** | filetes, hover de botones, keycolor por defecto |
| `--gray_bg` | .95 0 0 | **#EEEEEE** | banda del hub, breadcrumb, fondo de `.mptSection` antes del video |
| `--white100` / `--black100` | 1 0 0 / 0 0 0 | #FFFFFF / #000000 | fondo de página, texto sobre video / logo del footer |

**Marca y extendida:**

| Token | HEX | Uso |
|---|---|---|
| `--brand_blue` (= keycolor home) | **#21CEF9** | tarjeta Stationery, footer home |
| `--brand_green` | **#00C77F** (fuera de gamut) | Furniture |
| `--brand_pink` | **#FDACE7** | Space Solutions |
| `--brand_red` | **#F8767A** | E-commerce, aviso de animaciones, rayas del footer de internas |
| `--sand` | **#DFDBCC** | fondo de Values and History y su tarjeta (medido ≈#DFDCCB/#DFDBCF) |
| `--subcolor` (home) | **#EAFECB** | rayas del footer home |
| `--cyan` #8DE8C5 · `--purple` #ACC2FF · `--green` #C9EF8A · `--salmon` #FEAAAC · `--tan` #CAB6A9 · `--sun` #F9D68C · `--violet` #7CB3EB · `--cloud` #C9EBE8 · `--bean` #F3AFB3 · `--lavender` #DABCFF · `--mint` #A7F695 · `--apricot` #FFAE4E · `--sea` #00BEFA · `--cream` #FBFFE4 · `--lemon` #F9ECAB | | chips animados, collage de Expanding Domains |

**Sistema keycolor → subcolor.** Cada página define `--keycolor` y un `--subcolor` complementario fijo (`assets/js/106_assets_setKeycolor.js`; `uPickcolor`, `uSubcolor`, `uPickimagecolor`): brand_blue #21CEF9 → #EAFECB · brand_red #F8767A → #8AE4F7 · cyan #8DE8C5 → #00B4FD · purple #ACC2FF → #C7FB6B · brand_pink #FDACE7 → #CEF7E6 · green #C9EF8A → #FF9FA3 · brand_green #00C77F → #D1DDFF · salmon #FEAAAC → #8AE4F7 · tan #CAB6A9 → #8CFFCC · sand #DFDBCC → #8CFFCC · **gray_line #DEDEDE → #F8767A** (por eso las internas tienen footer gris con rayas coral). En la home: `--keycolor: oklch(.79 .14 221)`, `--subcolor: oklch(.9696 .0696 125.09)`. En Values and History el bloque del footer midió **#A5A4A0** (no es un token; **no verificado** cómo se obtiene).

**Proporciones (estimadas):** home primer viewport ≈100 % video; hub blanco ≈45 %, grises ≈20 %, 4 colores de marca ≈25 %, fotos/video ≈10 %; footer azul ≈65 % / lima ≈35 %; texto primary ≈80 % / `#666` ≈20 %. **Cambio de fondo por sección:** ninguno por JS; el cambio de color del hero está **horneado en el video**. Internas: arena `#DFDBCC` (historia) o blanco con collage (dominios). **Sin modo oscuro** (`colorScheme: []`).

**Gradientes y texturas.** Sin degradados suaves, grano ni noise; solo gradientes duros para dibujar: rayas −54° del footer; rayas rosa al 20 % a 126° (15 px raya / 15 px hueco, `repeating-linear-gradient(126deg, … .2) 0 15px, transparent 15px 30px`) en los blobs de Expanding Domains; las barras del "///" (`repeating-linear-gradient`); el marcador blanco.

**Transparencias/blends:** `opacity:.5` = **estado hover universal**; "English" con `opacity:.2`; `mix-blend-mode:multiply` en filetes del footer; color relativo OKLCH en hover de tarjetas/tags/botones; sin `backdrop-filter` propio (los `blur(16px)` son de YouTube); `dialog::backdrop` `rgba(0,0,0,.2)` (invisible: el diálogo cubre 1440×900).

**Otros:** `::selection` sin definir; **scrollbar de la página visible** (`html{overflow-y:scroll}`, descontada con `--scrollbar`); solo los carruseles, breadcrumbs y `[data-action=scroller]` ocultan su barra; `theme-color` inexistente; favicon SVG.

**Contraste WCAG** (calculado):

| Par | Ratio | Veredicto |
|---|---|---|
| #272727 / blanco | **14.99:1** | AAA |
| #272727 / #EEEEEE, #DEDEDE, arena #DFDBCC | 12.95 / 11.1 / 10.8 | AAA |
| #272727 / #21CEF9, #00C77F, #FDACE7, #F8767A | 8.04 / 6.75 / 8.73 / 5.62 | AA |
| #666 / blanco, #EEEEEE | 5.74 / 4.95 | AA |
| #666 / arena | 4.14 | falla AA texto normal |
| #666 / #CECECE (Interior Design) | 3.65 | falla |
| #666 (copyright) / azul #21CEF9 | 3.08 | falla |
| **blanco sobre la ilustración del hero** (#BADFF2 / #ABCCDF / beige #E7D5C5) | **1.41 / 1.69 / 1.43** | falla incluso en texto grande |
| "English" `opacity:.2` / azul | 1.43 | intencional (estado actual) |

---

## 7. Imagen, iconografía, 3D y medios

- **3D/WebGL: no hay.** `hero.json → canvases: []`, `webgl: null`, `shaders-runtime.glsl` vacío, `capHook.shaderCount:0`. El "3D" es **ilustración isométrica pre-renderizada en video**.
- **Videos** (todos `muted loop playsinline`, sin `autoplay`; `uVideo` los controla). Servidos por `<source media="(min-width: 768px)">` con **variantes móviles distintas** (`raw.html`, **corrección:** no son los mismos archivos):

| Uso | Desktop | Móvil | Tamaño / duración |
|---|---|---|---|
| Hero 1 (ilustración) | `…/pc/top/movie_1_0_0.mp4` | `movie_1sp_0_0.mp4` | 6.48 MB · 12.012 s |
| Hero 2 (live-action) | `…/274dbe5e…_3.mp4` (J-Stream) | `7b90e8b9…_3.mp4` | 4.44 MB · 20.067 s |
| Hero 3 (omnibus) | `omnibus_pc.mp4` | `omnibus_sp.mp4` | 7.53 MB · 15.015 s |
| Hub About | `menu_mv.mp4` | `menu_mv_0.mp4` | 3.56 MB |
| Hub especial | `menu_special.mp4` | (el mismo) | 1.84 MB |

  Total ≈ **23.9 MB únicos**, peticiones Range (206); en móvil el frame previo al video es **negro** (`shots/mobile-hero.jpg`) aunque el CSS dice `#EEEEEE`.
- **Estilos de imagen:** (1) ilustración pop plana saturada sobre habitación en line art gris (hero, tarjeta "Curiosity is Life"); (2) fotografía lifestyle de oficina en luz natural y tonos fríos (About, collage); (3) **line art negro de 1 px sobre arena** (Values and History; `history.svg` en el hub); (4) archivo histórico B/N y producto recortado sobre blanco (carrusel); (5) **collage de fotos recortadas en polígonos irregulares** (6–7 lados) con esquirlas de color plano detrás y globos de diálogo poligonales; (6) pictogramas de línea ≈1.5 px en las tarjetas de dominio (lápiz y libreta, silla, lámpara y mesa, mano con caja).
- **Tratamiento:** sin radios (excepto pills de tag y el círculo del icono), esquinas chaflanadas a 54°, sin sombras, bordes ni grano.
- **Iconografía SVG propia** (`/themes/custom/kokuyo_theme/assets/images/common/icon/cIcon{arrow,info,open_plus,open_minus,other,download,search}_{12…54}.svg`): flecha dentro de **círculo blanco con borde de 1 px primary** (`.cIcon._arrow .cIconFrame{border:1rem solid var(--primary);border-radius:50%;background:#fff}`; tamaños 8/14/16/18/20/24/30/36/46/54); "other" (externo) sin marco; "+"/"−" de acordeón; lupa; `pagetop.svg`; `footbreadcrumbArrow.svg`; `popupalertclose.svg`. Rotaciones por modificador: `_left` 180°, `_up` −90°, `_down` 90°, `_righttop` −45°.
- **Logo:** `logo.svg`, wordmark "KOKUYO" sans geométrica pesada, nativo **289×52** (`aspect-ratio:5.5577`); en header se escala con `transform: scale(.4671)` (135 px home desktop), `scale(.2768)` (80 px internas), 101 px home móvil. Negro, o blanco con `filter: brightness(0) invert(1)` sobre video. Tagline SVG `/en/tagline.svg` 282×47.
- **Formatos y carga:** SVG para UI (12 en el primer viewport); `<picture>` con `<source type="image/webp">` en `data-srcset` (estilos Drupal `width_500`/`width_900`); lazy por JS (`cPicture`, `data-action=datasrcpicture lazypicture`; clases `_loading → _loaded → _show`).

---

## 8. Sistema de movimiento

**Resumen.** Sin GSAP/Lenis/WebGL: animación = CSS keyframes + transiciones + Web Animations API (`el.animate`) + `setInterval`/`setTimeout`/`requestAnimationFrame` a mano. `js-analysis.json → eases: {}`. Personalidad: **stop-motion de papel recortado** (saltos duros, sin easing), hovers instantáneos, y pocas animaciones largas "de ambiente" (footer, wipes).

### 8.1 Preloader e intro (timeline)

**No hay preloader** (0 coincidencias de "preloader|loader" en `raw.html`/`dom.html`; sin contador). Timeline de la captura (`sheet-intro.jpg`, `shots/desktop-intro-*`; tiempos ±300 ms):

| t | Qué se ve | Lectura |
|---|---|---|
| 0.4–4.2 s | Pantalla **totalmente blanca** (5 frames) | Latencia de carga (DOMContentLoaded 5697 ms, load 5702 ms, headless con ~430 requests de trackers). **No es un preloader diseñado.** |
| ≈5.7–6.0 s | Aparece el hero directamente con el video 1 en marcha (ciudad-bosque), logo blanco, tagline, "///", titular, link, contador "1 / 3" | El hero **no tiene animación de entrada** |
| 8.5 s | Escena "árbol y libro" (celeste); entra el banner de cookies abajo-izquierda | Banner de tercero |
| 11.5 s | Escena "casa-estantería" (verde pálido) | Cada escena del video cambia de paleta |

Cómo arranca (`top.js`, 1.3 KB): el evento `ready` (lo lanza `initialize.js`) aplica `uAutostepin` a `[data-id=main] [data-action~=autostepin]` (ninguno en el primer viewport); cada `.mptSection` recibe un clon del header (clase `_forcestay`); `AnimationTrigger.set(header)` añade un `<span>` con `animation: waiting 1ms` y, al `animationend`, pone `_anim` y el header recibe `_prepared` → **la `transition: transform .4s` del header solo se activa tras el primer frame** (evita un deslizamiento falso al cargar). El video 1 (sin póster; LCP) arranca por `togglePlay(true)` cuando el IntersectionObserver de `.mptFV` marca intersección y la ventana tiene foco; los videos 2 y 3 tienen `span.uVideoPoster` que recibe `.hide` (`opacity .4s`) al evento `play`. `history.scrollRestoration = "manual"`. En móvil: frame `mobile-intro-01000ms` blanco, `mobile-hero` y `mobile-intro-06000ms` con fondo **negro** (video aún sin primer frame), `mobile-intro-09000ms` con banner de cookies modal.

### 8.2 Scroll

**Scroll 100 % nativo** (sin Lenis/Locomotive; `scroll-behavior:auto`; `scroll.json → info`: `lenisClass:false, locomotive:false, dataScroll:0, pinSpacers:0`). `slideTo.js` propio solo para anclas y "volver arriba".

**Hero: pila de 3 `sticky` + snap condicional** (confirmado en `183_js_top.js`, `extra/top.pretty.css` l.1–33):
- `div.mptFV` (z 90, `pointer-events:none`, alto 2556 = 3×852) → `div.mptFVSectionContainer` (absolute) con 3 `section.mptSection` `position:sticky; top:0; height:calc(100lvh − 48rem)` (móvil `max(100vh − 48rem, 100svh)`), `clip-path:inset(0)`, `background:var(--gray_bg)`. Al ser sticky en el mismo contenedor, **la siguiente cubre a la anterior**; como 852 < 900 siempre asoma una franja de 48 px de la siguiente.
- Capa paralela de snap: `div.mptFVSectionArea` (relative) contiene 3 `section.mptSection[data-action=snappee]` invisibles (`scroll-snap-align:start; pointer-events:none`) = **targets del snap** (los sticky no sirven) y alojan los clones del header.
- CSS: `:root._snap{scroll-snap-type:y mandatory;scroll-snap-stop:always}` y `:root._snap:has(#menuArea[open]){scroll-snap-type:none}`.
- JS (`scroll` con `{passive:false}` + `touchstart/touchmove`), con `s = alto(.mptFV)/3 = 852`: al **bajar**, `_snap` se añade mientras `0 < scrollY ≤ 1704` y se quita si `scrollY ≤ 0` o `> 1704`, de modo que **el snap solo existe dentro de la pila** y desaparece al salir al contenido. Al **subir** (touch): re-añade `_snap` y, si el retroceso es suave (`a > −50`), `scrollTo(0,(r−1)·s)` para re-enganchar la última sección; (no-touch) lo añade si `0<t && delta ≥ −1 && t ≤ 1704+100`. `html.modal` → el handler retorna. Accesibilidad: `focusin` en una sección hace `scrollTo(0, índice·alto/3)`; `focusin/focusout` en `.mptFV` activa/desactiva `_snap`.
- **Sección activa:** `o = trunc((scrollY + 0.5·outerHeight)/outerHeight)`; al cambiar, `pause()` del video previo y `resume()` del nuevo (clase `mptSection` → `cVideo.togglePlay`). También pausa en `blur`/`visibilitychange`/`pagehide`/`reducemotion` y reanuda en `focus`/`pageshow`/`resumemotion`. Al salir del FV (IO sobre `.mptFV`) se quita `_forcestay` de los headers y se les fija `style.top = scrollY px` → el header deja de ser fixed y **se va con la página**.
- **Sondeos:** con rueda en Chrome headless `scrollY` queda en 0 (el snap lo devuelve; `_snap` se añade/quita en el primer evento); con teclado **Space** lleva a 787 → 1704 y **se queda atrapado en 1704** (en móvil, gesto táctil: 839 → 1678 y se queda). `window.scrollTo` sin `_snap` llega a 3778 (4678 − 900). **No verificado en navegador real** que la rueda supere 1704; el código sugiere que al cruzar 1704 el handler quita `_snap` y el scroll continúa.
- **Hueco entre secciones:** en medio del movimiento se ve el fondo `--gray_bg` (`oklch(.95 0 0)` = **#EEEEEE**; el borrador B midió "#f2f2f2" en JPEG, descartado).

**Header "headroom" propio** (`61_assets_Header.js`, `common.pretty.css` l.879–881, 1067–1074): estados `_standby` (`position:fixed`, panel interno `translate3d(0,−H,0)`), `_hidden` (`height:0; transition:none`), `_forcestay` (fixed, `top:0!important`, usado en el hero), `_prepared` (activa transición). Transición `transform .4s cubic-bezier(0,.5,0,1)` (y `height` igual). **Al bajar**, el header (absolute) se queda en su posición del documento y sale con la página (`style.top = scrollYAnterior`); al salir del viewport un IntersectionObserver añade `_standby _hidden`. **Al subir**, si está `_hidden` se le quita (reaparece deslizándose desde −H a 0 en 400 ms); si no, y el scroll llega a su `top`, vuelve a `_standby`. Con el menú abierto no hace nada. `pageshow` lo resetea (bfcache). **No verificado visualmente** el reveal al subir (en la home el texto del header es blanco; probable blanco sobre fondo claro).

**`slideTo`** (`lib/slideTo.js`): bucle rAF con `dt` (máx 1/15 s), `d = 1 − 0.8^(60·dt)` (≈ lerp 0.2/frame a 60 fps) y rampa de arranque cuadrática `2e-4·t²` (t en ms); paso = `min(rampa, d·(destino − actual))`; termina a < 0.5 px; se cancela con `wheel`, `keypress`, `pointerdown`, `resize`; emite `slided`/`slideCanceled`. Con `MotionManager.isReduced()` usa `scrollTo` directo. Hash `#statement` → `top − 2·headAreaHeight`.

**Otras mecánicas:** scroll horizontal (`uHorizontalDrag`, `uHorizontalScroll`: `scroll-snap-type:x mandatory`, auto-desplazamiento por rAF a `0.03 px/ms · autoSpeed` ≈ 30 px/s, `Tween` `easeInOutSine` 1000 ms para arrancar/frenar); **scrub por scroll solo en Lottie** de `/about/values-and-history/` y en la barra SVG del menú lateral (`mpahAnchorsLine`: `stroke-dasharray = getTotalLength()`, `stroke-dashoffset` según `SectionManager.progress`; trazo gris punteado `#999` detrás, `#222` delante); `SectionManager` calcula `progress`/`indexInt` con el punto medio del viewport y dispara `NumberReveal` (año 1905 → 1960 → 1969 → 2000 → 2011, **±5 cada 100 ms**; verificado: a y=4800 el contador marca 2000 y el 4.º ítem del nav está `_active`); `mpahFv` (FV de historia): en PC los 3 "comentarios" aparecen con `setTimeout(900 + 200·i)` (`_show/_hide`), en móvil se conmutan por scroll con micro-parallax `translate(0, 15 − 30·frac px)`. **No hay parallax general** (`data-speed` inexistente). Indicador de progreso: contador textual "1 / 3 · 2 / 3 · 3 / 3" con barra fija de 3 px (no se anima).

### 8.3 Reveals y animaciones de entrada

El sitio **casi no usa fades ni slide-ups**. Cinco familias:

**(a) `uAutostepin` — asentarse en stop-motion (la firma).** `utilities/uAutostepin.js` (1.4 KB). Atributos: `data-stepinduration` (def. 2), `data-stepinscale` (def. 0.4; mega-menú 0.8; 0.3 en footer), `data-stepindir="left"`, `data-stepinselector`, `skipautostepin`. Algoritmo (leído en el código; usa un pool de 17 aleatorios reutilizado por lote, no un `random` independiente por paso):
1. Al `ready` (y al abrir menús/acordeones) cada elemento recibe `n = floor(3·rand) + duration` → **2, 3 o 4 pasos**.
2. Offsets **acumulativos** para `i = 1…n`. Dir normal: `t = ancho·scale·0.001`; `dx += (30·rand·i − 15·i)·t`; `dy += (30·rand·i + 20·i)·t` (**sesgo hacia abajo**); `rot += (8·rand·i − 4·i)·scale` (grados). Dir `left`: `t = .075`; `dx += (30·rand·i + 20·i)·t·scale`; `dy += (20·rand·i − 10·i)·t`; `rot += (10·rand·2·i − 10·i)·t`.
3. El elemento recibe **de inmediato** el offset máximo: `transform: translate3d(min(Xrem,1.5Xpx), min(Yrem,1.5Ypx), 0) rotate(Zdeg)` (muestras reales: `translate3d(min(7.39rem,11.09px), min(1.45rem,2.18px),0) rotate(.49deg)`; una card `li.gnaviGroupUnit`: `min(38.94rem,58.4px)… rotate(1.6deg)`). **Sin opacity ni CSS asociado** (`grep autostepin all.css` = 0): el elemento es visible, solo desplazado.
4. Al intersectar (IntersectionObserver sin threshold) entra en cola `readyToPlay` (**uno a uno, 10 ms entre elementos**) y un `setInterval` de **120 ms** recorre los pasos hacia atrás (`steps[n−2] … steps[0]`) y al final **quita el `transform`**. Total ≈ `n·120 ms` = **240–480 ms**, **sin easing** (saltos duros).
5. Clases: `_autostepinprepared` (ya desplazado), `_autostepin` (ya animado). Con reduced motion no se aplica transform.
Dónde: tarjetas del mega-menú y del gnavi (home), títulos y subtítulos de tarjetas (`gcategoryHeadName` con `dir=left`), links de listas, filas del footer (se re-disparan al abrir/cerrar acordeones), botón grande `a.cButtonContent._btnl`.

**(b) `uSlashshow` — wipe diagonal con borde de color** (`common.pretty.css` l.165–191; se activa con la clase `._show`, **no visto en vivo en la home**, confirmado por CSS/JS y usado en carruseles y páginas about): `data-action=showslash`; `--swipew/--swipeh` (ResizeObserver `borderBoxSize`); `mask-image: linear-gradient(126deg,#000,#000 50%,transparent 50%)`, `mask-size: calc(W·2px + H·tan36°·px + slashwidth·2.4026) Hpx`, `mask-position` inicial `−(W + H·0.7265 + slashwidth/0.5878)px`; `--slashwidth:150rem` (600rem si el contenedor ≥ 50vw en PC). Animación `showslash` **1.2 s `cubic-bezier(.3,0,.3,1)`** (`showslash2` **1.5 s** en contenedores anchos) → `mask-position:0 0`; `::after` = banda `--keycolor` de ancho `slashwidth` que viaja con el borde (`showslashline`). Al `animationend` → `_finished` (se quitan máscara y `::after`). Sin máscara con `_motionreduced` o `._weak`.

**(c) Color "caminando por la paleta" (`cColortip`).** Chip `.cColortip._change` (12×4 px bajo las cards): `animation: walkThroughColorPalette 10s steps(1) infinite` con `animation-delay` negativo (`._offset1…11` = 0, −0.909 s, −1.818 s … múltiplos de 10 s/11) y 11 keyframes cada 10 % (0 %…100 %) → **salta de color cada 1 s** (corrección: el borrador B decía `linear`; el `getAnimations()` reporta "linear" porque `steps(1)` aplica por keyframe, pero el CSS es `steps(1)`). Hay una variante `walkThroughColorPalette_<color>` por card que **omite su propio color** (la de `brand_blue` arranca en rojo `oklch(.72 .16 20)`). Orden de la paleta: azul `oklch(.79 .14 221)` → rojo → cyan `oklch(.8641 .1011 167.47)` → lila `oklch(.82 .09 269)` → rosa `oklch(.84 .12 337)` → lima `oklch(.9026 .1342 125.82)` → verde `oklch(.73 .17 159)` → salmón `oklch(.82 .1 18)` → tan `oklch(.79 .03 56)` → arena `oklch(.89 .02 93)` → gris `oklch(.9 0 200)`. `motion.json → heroAnims` lista ~20 instancias simultáneas. Pausa con `body._motionreduced`.

**(d) Fondos de footer `footvisual _type1…_type7`** (`Footer.js`: tipo = `textToUniqueNumber(pathname) % data-types`; `_visualize` por IntersectionObserver; todas `forwards`, una vez; variables animables con `@property`). Corrección al borrador A: **no todos son rayas**:
- `_type1` `bgslashx 3s cubic-bezier(0,0,.2,1)`: rayas −54° entran desde la izquierda (`--bgslashxoffset: 402.4rem → 0`).
- `_type2` `linescale 2s cubic-bezier(.5,0,.5,1) .1s` (`--linescale 7→1`).
- `_type3` `maskh 2s cubic-bezier(.2,0,.2,1)` + `bp 4s linear` (`--maskh 80rem→0`; overflow clip).
- `_type4` panel **`skewX(-36deg)`** en keycolor sobre subcolor, `translatex 3s cubic-bezier(.2,.2,.2,1)` (`translate 53% → −47%`).
- `_type5` ídem con `translatex2 2s cubic-bezier(0,.6,.2,1)` (`−142% → −47%`).
- `_type6` (el de la home) `linescale2 2s cubic-bezier(0,0,.5,1)` (`--linescale2 8→16`).
- `_type7` `slashshowpc 2s cubic-bezier(.2,0,.2,1) .2s` (móvil `.3s`; `--slashwidth2 0→9.7rem`).
Anchos de raya base: `--slashwidth: 9.7rem` (8.12rem móvil); `--slashloop = slashwidth·4 + 1.4rem`. Con reduced motion: `animation-duration:0s`.

**(e) Otros:** imágenes lazy (`datasrcPicture.js`): 3 IntersectionObservers (rootMargin `40px` para mostrar, `1000px 500px` para precargar), se muestran de una en una cada **30–60 ms**, clases `_loading/_loaded/_show` y el evento `show` dispara slashshow/fades; `uCommonspread._edgecolor::before` crece `edgeFrameIn .5s forwards` (width 0 → `--edgeframe` 16rem); **`showbumpydown`** (`mBumpyshow` + `mBumpyrotator`): `clip-path` poligonal que "se infla" (radio R de 1 a 60 en pasos de 3 con `timeout` que crece de 10 a 1500 ms) mientras `scale 1.02→1` en 4 s `cubic-bezier(.5,0,.5,1)` (carrusel "bumpy" de Expanding Domains); `uDynamicsplittext` solo reparte líneas por breakpoint (**sin split por letras/palabras**); `cRibbontext` construye "cintas"; `NumberReveal` ±5 cada 100 ms sin easing; líneas que se dibujan (`stroke-dashoffset`) en `mpahAnchorsLine` y Lottie.

### 8.4 Hovers y micro-interacciones

**Principio (confirmado):** el hover es la clase **`_hover`** que añade `uHover.js` (`data-action~=hov`: `pointerenter` → `_hover`; `pointerleave/pointercancel/gotpointercapture` y cualquier `pointermove` no-mouse la quitan), **no `:hover`** → sin hovers pegados en táctil. `motion.json → hovers` reporta `transition:"all"` (= `all 0s`): **los cambios son instantáneos**.

| Elemento | Base → Hover | Técnica / valores | Evidencia |
|---|---|---|---|
| Links de texto (nav, cards, footer, `.cIcontextText`, `.gcategoryHead`, `.footnaviUnit a`) | `opacity:1` → **`.5` instantáneo** | `:where(._hover *){opacity:.5}` repetida ≈25 veces, sin `transition` | `common.pretty.css`; `motion.json → hovers[1]` |
| Logo KOKUYO | sin cambio | `diff:{}` | `sheet-hover.jpg` 0-a/0-b iguales |
| Menú de categorías (header interna) | ítem `.5` + línea `2rem` `--gray_point` (`:after`) | `.categorymenuUnit:has(a._hover:not(._current))` | `common.pretty.css` l.542–545 |
| **Botón "///"** | `width` del span **48.58 → 167.47 px** (hasta el margen derecho del viewport) | `skewX(-36deg)` origen `left bottom` + `repeating-linear-gradient`; `@media(min-width:768px){transition:width .1s linear}`; en hover `width: round(nearest,(100vw − scrollbar − 1120rem)·.5, …) − 3px`; en home `--togglew:65.3rem; --toggleh:23rem; --toggleline:4.83rem` (móvil 44/16/3.58; internas 35/14/2.6) | l.946–957; `sheet-hover.jpg` 3 → 5 slashes |
| **CTA del hero** | label y textos `.5`; **flecha** se desplaza `translate3d(70%,0,0)` en **225 ms `cubic-bezier(.1,0,1,.5)`** dentro del círculo (recorta la punta) | máquina de estados `_move → _loop → _loopend` (abajo) | `top.pretty.css` l.17–18; `common.pretty.css` l.3536 |
| Flecha "re-entra" (`cIcon`) | `_move` (sale +70 %) → `transitionend` → `_loop` (**sin transición**, `translate3d(−60%,0,0)`) → 1 frame → `_loopend` (**1.1025 s `cubic-bezier(0,.5,.5,1)`** hasta −1 %) → limpia clases | enlaces externos (`target=_blank`): `linear .15 s` a `translate3d(−10%,10%,0)`, `_loop` `7%,−7%`, vuelta `linear 1.2 s` | `cIcon.js`; `capIntro.classAdds` `+_move,+_loop,+_loopend` ×7 |
| Tarjeta de categoría (`li.gnaviGroupUnit`) | fondo gris `oklch(.9 0 200)`→ en hover `oklch(from var(--keycolor) calc(l − .02) calc(c*1.02) h)`; título/sub `.5` | bisel 54° (`--bevelW:32rem`, `--bevelH = tan54°·32 = 44.04 px`); `transition:all` = 0 | l.310–352, 655, 735 |
| Botones `.cButtonContent` | fondo → `--gray_line` o keycolor −2 % L; texto `.5` | instantáneo | l.3726–3730, 3996–3999 |
| Acordeón del menú (`openease`) | click en `[data-action~=easetrigger]` → `el.animate([{height:h0},{height:h1}], {duration: --openduration (200/300 ms), easing:"cubic-bezier(0.3,0,0.3,1.0)", fill:"forwards"})` | WAAPI; `aria-expanded`/`inert` sincronizados; en PC al abrir uno se cierran los otros; reaplica `uAutostepin` a su lista | `uOpenease.js`, `gnavi.js` |
| Switch "Site animations" | `aria-checked` ON/OFF; hover etiqueta `.5` | `role=switch`, Enter/Space | `cTogglemotion.js` |
| "Volver arriba" | flecha sube 2 px | `transition:none` | l.1241–1242 |
| Tags (`uTagpoolLink`) | `animation: tagrotate 1s steps(1,end) infinite` (`rotate 5° ↔ −5°`), texto `color-mix(--primary 50%, transparent)` | pestañeo a 1 fps | l.96 |
| Burbujas `cBubble` | `bubbleAnim-v1…v6 1s steps(3) infinite alternate` con `clip-path: polygon(12 puntos)` entre dos polígonos casi iguales (±2–5 %) | "borde que tiembla" | l.4075, 4092 |
| Items flotantes `mpabFvTopMainFloatItem*` | `steps(2)` 1 s infinite, delays .1/.2/.4/.5 s | | `css-analysis.json → keyframes` |
| Carruseles | pausan al `blur`, fuera de viewport, diálogo abierto o reduced-motion; rAF + `--ambientspeedmax`; teclado ←↑→↓ | `mAmbientslider.js`, `mCarousel.js` | código |
| Hover del tagline/"///" | `top.js` propaga `_hover` a las copias "selfheader" de cada slide | listeners `hover`/`hoverend` | `183_js_top.js` |

Los hovers sobre hijos animados por JS no salen en el diff automático; los listados se confirmaron por código/CSS.

### 8.5 Cursor

**No hay cursor custom** (`motion.json → cursor.followers: []`, `hero.json → cursorEls: []`). `interactive.json` reporta `cursor:pointer` en links/botones. De las 6 reglas `cursor:none` de `all.css` (8 en `css-analysis.json`), **una es propia**: `.uCarouselThumbnailNav._disabled{opacity:.5;cursor:none;pointer-events:none}` (flecha de carrusel deshabilitada); el resto probablemente del player de YouTube. Carruseles arrastrables con cursor nativo (`._draggable`, `cursor:grab` en desktop). Sin blend-mode ni estados de cursor.

### 8.6 Transiciones de página

**Navegación = documento nuevo (MPA).** `sheet-transition.jpg`: frame 0 120 ms **blanco total**, 350 ms página destino pintada (`/en/about/values-and-history/`), 650–1000 ms las cintas/citas se asientan con resorte, 1500–3500 ms estable. `motion.json → transition.spa:true` es **falso positivo** (la URL cambió; sin router/Barba/Swup; `css-analysis.viewTransitions: 0`). Sin overlay, wipe ni elementos persistentes: header y menú se reinicializan en cada página. Continuidad: `bfcache` (`pagehide`/`pageshow` limpian `_hover`, `_move/_loop…` y resetean el header), `scrollRestoration="manual"`.
**Menú:** `<dialog id="menuArea">` modal nativo (`showModal()` vía `mDialog`/`DialogManager`): al abrir hace `scrollTo(0,0)` (guarda `scrollTop` y lo restaura al cerrar), `::backdrop rgba(0,0,0,.2)`, `html:has(#menuArea[open]){overflow-y:scroll!important}`, `#kkycontainer>.kkycontainer{height:100vh;overflow:clip}`. **Sin animación del contenedor** (el primer frame tras el click, ≈90 ms, ya muestra el menú completo); lo que se anima son las cards con `uAutostepin`.

### 8.7 WebGL, 3D y shaders

**No aplica.** Sin canvas, three.js ni shaders (`runtimeShaders:0`, `shaders-runtime.glsl` vacío, `network.models: []`). Todo lo que parece 3D es **video MP4 de ilustración isométrica** renderizado fuera del navegador. Para reproducir el look: video loop `muted playsinline` + `sticky` (receta §14.2); para algo interactivo habría que re-renderizar como Lottie/SVG o WebGL, y eso **no** es lo que hace el sitio.

### 8.8 Tokens de easing y duración

**Easings propios** (en CSS/JS del sitio). Columna "CSS propio" = ocurrencias contadas en `common.pretty.css`+`top.pretty.css`; "css-analysis" = frecuencia sobre todo el CSS (incluye duplicados por componente):

| Token | Valor | CSS propio | css-analysis | Dónde / duración |
|---|---|---|---|---|
| `--ease-snap` | `cubic-bezier(.3,0,.3,1)` | 8 | 48 | `uSlashshow` 1.2 s/1.5 s; acordeón WAAPI 200/300 ms |
| `--ease-expo-out` | `cubic-bezier(0,.5,0,1)` | 3 | 18 | header 0.4 s |
| `--ease-popup` | `cubic-bezier(0,.5,.3,1)` | (en `mPopupalert.css`) | — | aviso de animaciones 0.4 s (**faltaba en B**) |
| `--ease-in-mid` | `cubic-bezier(.1,0,1,.5)` | 2 | 12 | flecha sale 0.225 s |
| `--ease-return` | `cubic-bezier(0,.5,.5,1)` | 1 | 6 | flecha re-entra 1.1025 s |
| `--ease-soft` | `cubic-bezier(.2,0,.2,1)` | 6 | 36 | footer `maskh`, `slashshowpc` 2 s |
| `--ease-flat` | `cubic-bezier(.2,.2,.2,1)` | 4 | 24 | footer `translatex` 3 s |
| `--ease-out-soft` | `cubic-bezier(0,.6,.2,1)` | 4 | 24 | footer `translatex2` 2 s |
| `--ease-inout` | `cubic-bezier(.5,0,.5,1)` | 3 | 18 | `linescale` 2 s, `showbumpydown` 4 s |
| `--ease-out-a` | `cubic-bezier(0,0,.2,1)` | 4 | 24 (propio) | `bgslashx` 3 s |
| `--ease-out-b` | `cubic-bezier(0,0,.5,1)` | 2 | 12 | `linescale2` 2 s |
| `linear` | — | | 97 | toggle `///` `width .1s`; flecha externa .15 s/1.2 s; paleta 10 s (solo `getAnimations`; el CSS usa `steps(1)`) |
| `steps(3)` | — | | 78 | `bubbleAnim-*` 1 s alternate infinite |
| `steps(2)` | — | | 21 | `mpabFvTopMainFloatItem*` |
| `steps(1,end)` / `steps(1)` | — | | 12 | `tagrotate` 1 s, `walkThroughColorPalette` 10 s |

**De terceros (descartados):** `cubic-bezier(0,0,.2,1)` ×315, `(.4,0,1,1)` ×298, `(.05,0,0,1)` ×177, `(.4,0,.2,1)` ×82 y duraciones `.1s ×257`, `.25s ×157`, `.2s ×127` vienen de YouTube y del banner de cookies (`(.05,0,0,1)` aparece 0 veces en `common.pretty.css`).

**JS sin easing CSS:** `uAutostepin` 120 ms/paso; `slideTo` lerp 0.2/frame; `Tween` `easeInOutSine` 1000 ms; `NumberReveal` 100 ms; Lottie intro lineal 1000 ms PC / 1800 ms móvil; resorte `popupRibbon`; `mBumpyshow` `setTimeout` 10→1500 ms.

**Duraciones por tipo:** micro 0 ms (opacity .5), 100 ms (`///`), 150 ms (flecha externa), 225 ms (flecha) · pasos stop-motion 120 ms/paso (240–480 ms), 10 ms entre elementos · reveal/wipe 1.2–1.5 s, 0.5 s `edgeFrameIn`, 0.4 s (póster, header, popup) · acordeón 200–300 ms · footer/ambiente 2–4 s one-shot, paleta 10 s loop · intro Lottie 1 s PC / 1.8 s móvil, cintas resorte ≈1.6 s · staggers 10 ms (cola autostepin), 30–60 ms (imágenes lazy), 200 ms (carrusel ambient), `900 + 200·i` ms (FV historia).

### 8.9 Sonido

**No aplica: no hay audio.** `capHook.audioContexts: 0`; `network.media` solo MP4 `muted`; sin botón de sonido. El `AudioContext` detectado por regex pertenece a `base.js` de YouTube.

---

## 9. Componentes (inventario y especificaciones)

> Convención: bloque en camelCase (`gcategoryHeadName`), modificadores/estados con guion bajo (`._opened`, `._hover`, `._current`, `._44`, `._b`). El hover lo pone JS (`._hover`), no `:hover`. Módulos cargados bajo demanda por `ModuleLoader` (`data-module`, `data-css`, `data-js`).

**9.1 Header home** → §3.0 (fijo, 97/78 px, transparente, logo 135×24, tagline 132×22, "///" 65.3×23rem).

**9.2 Header internas** (`shots/inner1-top.jpg`): 49 px, fondo **blanco**, filete inferior 1 px `#DEDEDE`. Izquierda: logo de 80 px, slash separador (barra 2.6×14rem `#BEBEBE`, `skewX(-36deg)`) y nombre de sección "About KOKUYO" 15/22 px 500. Derecha: sub-nav 13/18 px 500; ítems en primary, **el actual en `#A3A3A3` con barra inferior de 2 px**; hover `.5` + barra gris. Botón "///" 35×14rem en celda con filete izquierdo 1 px, más **barra de 4 px primary bajo el botón hasta el borde derecho** (`.headnaviTogglemenu::after`, ancho `100% + (100vw − 1120rem)/2`).

**9.3 Botón de menú "///"**: tres slashes a 54° (`repeating-linear-gradient` en un span con `skewX(-36deg)`), `padding:10rem; margin-right:-10rem`; hover desktop 48.6 → 167.5 px; con el menú abierto se cambia por "×" (`mDialogClose`).

**9.4 Menú (`dialog#menuArea.mDialog`)** (`probes/desktop-below/d-menu-open.jpg`, `shots/mobile-menu-1150ms.jpg`): `<dialog>` nativo a pantalla completa, fondo blanco, scroller interno `data-dialog-scroller`. `menuhead` desktop (48 px, filete #DEDEDE, z 100): logo 80 px en x=72; celdas separadas por filetes: "Site animations" + switch | "Search site" + lupa 16 px | "×", con barra gris ≈#939393 de 4 px. `menuhead` móvil: 2 filas de 49 px (logo 91 px + ×; switch + "Search site"). Cuerpo = gnavi (desktop 1296, móvil 388 con márgenes 12). Apertura completa a ≤150 ms.

**9.5 Switch "Site animations" (`cTogglemotion`)**: `role="switch"` + `aria-checked`; etiqueta 15/22 px 500; pista `round(72rem)+4px × round(20rem)+4px`, `border-radius:12rem`, borde 1 px `#BEBEBE`, blanco, padding 4 px; thumb 38×20rem radio 10rem **primary** que se desliza a la derecha en OFF; texto "ON | OFF" 11 px 500 (blanco sobre el thumb, `#BEBEBE` fuera). Controla `body._motionreduced`.

**9.6 Label de slide del hero** (`mptSectionContentLabel`): columna flex, `row-gap:48rem` (32rem móvil), `padding-bottom:119rem` (103rem), `max-width:50%`; h2 45 px + p 17 px + link `cIcontext` (icono 24 px + texto 23 px desktop / 17 px móvil); contador `p.mptSectionContentCounter` 23 px con barra de 3 px; todo en `--textcolor` blanco.

**9.7 Tarjeta de hub (`li.gnaviGroupUnit.uClipping` + `a.gcategory`)**: padding 32 px (16 móvil); `gcategoryHead` alto fijo 144 px (91 móvil); titular 23/29 px 500; subtítulo 13 px (derecha en dominios; izquierda bajo el titular en About/especiales); icono `cIcon._l` 24 px (`bottom:24rem; left:32rem`); fondo `--keycolor`; chaflán `_clipPC32 / _clipSP16|24`. **Móvil:** el chaflán se dibuja como triángulo blanco por `border` en `a::after` y cada tarjeta lleva `border-bottom:.1px solid #fff`.

**9.8 Botón de acordeón (`button.gcategoryButton`)**: "+" de 17rem con dos `border-top` de 1 px (uno girado 90°); divisor vertical 1×16 px primary 20 %; `aria-label="Toggle Category"`; abre `ul#gabout.gnaviList` (7 links, 17/24 px, flecha 8 px) y oculta el subtítulo; estado abierto visto (§3.4).

**9.9 Color tips (`cColortipset` > 2× `span.cColortip`)**: chips planos **8×4rem por defecto, 12×4 en hub, 10×4 en "other", 6×2/9×2 en móvil**; 1.º en `--subcolor`, 2.º `._change` salta por la paleta (§8.3c).

**9.10 Botón bloque (`cButton > a.cButtonContent`)**: alturas por talla `_btnxxs` 32 · `_btnxs` 48 · `_btns` 80 · `_btnr` 112 · `_btnm` 144 · `_btnl` **176** · `_btnxl` 208 · `_btn2l` **240** · `_btn3l` 272 · `_btn4l` 304 (rem); padding-left 10/16/32/48, padding-top 32/48; `._-1…` reduce tallas en móvil. Fondos: base `#EEEEEE` (hover `#DEDEDE`); `._darken` `#CECECE` (hover `#DEDEDE`); `._bgcolor` keycolor con hover oscurecido por color relativo. `aria-current=page`: interior blanco con filete 1 px y barra de 8rem en keycolor. **`_btn2l`** (CTA "Curiosity is Life / KOKUYO's 120th Anniversary Message", 1120×240, `shots/inner2-scroll-03.jpg`): flecha en círculo 46 px a la izquierda, título 35/48 px 500 y texto 19/28 px `#666` a la derecha, chaflán 32 px, `cUnderlineblock` al pie.

**9.11 Subrayado de bloque (`cUnderlineblock`)**: línea de 4 px `#DEDEDE` (1 px `._thin`) con 2 chips a la izquierda (`_ulbr` 9×6rem; escala xxs…4l: 7×4 → 27×18); el derecho cicla colores.

**9.12 Link con icono (`cIcontext`/`cIconlink`)**: flex con icono `position:absolute` a la izquierda; `padding-left` según talla (12/22/24/26/28/32/42/48/58/66rem); `white-space:nowrap`; hover texto `.5` + flecha en bucle.

**9.13 Lista de noticias (`mInfotaggedlist`)** → §3.5. **9.14 Breadcrumb + page top** → §3.6. **9.15 Footer** → §3.7 (acordeón con "+" en móvil).

**9.16 Selector de idioma**: "Japanese | English", actual en `opacity:.2`, separador 1×8 px, gap 8 px; + "Select Region".

**9.17 Banner de cookies (STRIGHT)** → §3.8 (tercero; Vue; no sigue el sistema).

**9.18 Aviso de animaciones (`mPopupalert` > `mAlertmotion`)** (`shots/transition-3500ms.jpg`; CSS `336_modules_mPopupalert.css`, `335_modules_mAlertmotion.css`): contenedor `position:fixed; bottom:0; right:0; z-index:200; background:var(--sand); padding:8rem; row-gap:8rem; width:368rem` (304rem móvil); entra `mPopupalertShow .4s cubic-bezier(0,.5,.3,1) forwards` desde `translate3d(100%,0,0)`; botón de cierre 30×28rem arriba-derecha (fondo sand, ×, hover `.5`); panel interno `background:var(--brand_red)` #F8767A con padding 40rem (24 móvil); cabecera "This site has animations." 15 px con filete inferior 1 px sand al 50 %; luego "Site animations" + switch y "You can change the settings anytime using the switch in the menu." 13 px. **Lógica (resuelta):** `data-action="alertable" data-key="motionchecked" data-value="1" data-span="1"` → al mostrarse guarda `motionchecked=1` en `localStorage` (por `span>0`) y las siguientes veces se elimina: **aparece una sola vez por navegador, en plantillas about**, nunca en la home.

**9.19 Separador slash (`cSlash`/`uSlash`)**: barra 3.71×16rem (o 2.47rem de ancho en `uSlash::before`) `#BEBEBE`, `skewX(-36deg)`; en header de internas, centrada en Expanding Domains y antes de "News Releases".

**9.20 Componentes de páginas internas:** etiqueta-cinta `cRibbontext._boxed` (caja gris con borde 1 px y leve rotación; tamaños s/r/m/l/xl/2l/3l, `--row-height` 25–64); titular serif con marcador; citas en caja blanca con borde de 1 px, girada ±3° y con cola; timeline de eras; nav sticky con píldoras punteadas; marcador de año vertical; carrusel de fotos con flechas en caja con muesca; barra "Milestones"; diagrama de ciclo de valores; tarjetas de dominio con pictograma; collage poligonal; botón PLAY 140 px; globos de diálogo poligonales; nav vertical sticky `mpabAnchors` con chaflán superior `_clipTop._clip8`; `cNextback` (prev/next con fondo `#CECECE` en hover); `mSectionlist`; `mImportantnotice` (franja de aviso que desplaza el header `--headAreaYOffset: 50rem/91rem` cuando `_show`).

---

## 10. Responsive y móvil

**Referencia:** `sheet-mobile.jpg`, `shots/mobile-*.jpg`, `probes/mobile-below/*.jpg`, `mobile.json`.

- **Motor:** `mq.js` = `matchMedia("(min-width:768px)")`; `User.setup` añade clases `sp/tablet/pc/ios/android/touch` al `<html>` (`js android sp touch` en móvil; `js pc` en desktop). Escala **1 rem = vw/408** (1.0098 px a 412). Documento 5150 px; hero 3×839 = 2517 px.
- **Header móvil (78 px):** logo 102×18 en x=28, tagline 101×17 en x=145, "///" 44×16rem pegado a x=383; regla superior de 2rem desde x=28 a 384 con segmento sólido sobre el botón.
- **Hero:** cada slide mide `max(100vh − 48rem, 100svh)` = **839 px**, pantalla completa **sin "peek"** (desktop sí). Label a 28rem de los lados: h2 35/48, bajada 17/24, link 17/24 (`._-2`), contador 23 px a `right:28rem`, `row-gap:32rem`, `padding-bottom:103rem`. Snap por gesto táctil (839 → 2/3, 1678 → 3/3). **Videos distintos por `<source media>`** (variantes `sp`, verticales; `shots/mobile-scroll-03…14.jpg` muestran retratos recortados). Fondo **negro** antes del primer frame.
- **Hub móvil** (`probes/mobile-below/m-gnavi-a…c.jpg`): columna única de 388 px con márgenes de 12 y gaps de 8; banda gris de 48 px arriba. About 176 px (titular 23 px en una línea, subtítulo 13 px en 2 líneas); dominios **91 px** de alto (titular a la izquierda, subtítulo a la derecha, icono 18 px); Interior Design 91 px con texto 11/16 px; especiales 176 px; links "other" como filas a ancho completo con filete de 1 px y chips 9×2. Chaflán 16 px (24 en About/especiales) como triángulo blanco. **La columna "misc" (especiales + links) se apila debajo** de la principal (en desktop va al lado).
- **Noticias móvil:** cada ítem en 2 líneas (fecha + tag `padding:8rem`, `min-width:56rem`; debajo el titular con elipsis), filetes 1 px, padding 20/19rem; cabecera con slash gris, "News Releases" 17 px y "List".
- **Breadcrumb móvil:** 48 px, `overflow-x:auto` sin scrollbar, padding inicial 28rem, flechas más cortas (40 − 16rem).
- **Footer móvil** (`probes/mobile-below/m-footer.jpg`): bloque keycolor arriba con nav en 2 columnas (izq.: About KOKUYO con "+" de acordeón, Stationery, Furniture, Space Solutions, E-commerce, News; der.: Sustainability, IR); debajo, rayas lima a ancho completo con CI a la derecha (logo 237rem) y fila legal **alineada a la derecha** en 3 líneas; copyright a la derecha; `margin-bottom:115rem` en `.footnavi`. Variables móviles de footvisual: `--slashwidth: 8.12rem`, `--slashloop = 4·slashwidth + .4rem`.
- **Menú móvil:** `<dialog>` a pantalla completa blanco, cabecera de 2 filas (ver §9.4), cuerpo = hub móvil (`shots/mobile-menu-0250ms.jpg`, `mobile-menu-1150ms.jpg`), acordeones `openease` 200–300 ms; el acordeón de la página activa se abre solo y hace `slideTo(offsetTop − 3·altoHeader)`.
- **Qué se simplifica:** desaparece el "peek", el hover del "///" no aplica (`uHover` ignora punteros no-mouse), subtítulos compactos, las sub-navs de categoría pasan a scroll horizontal (`#footCategory` `overflow-x:auto`), Values and History cambia de layout (ilustración a pantalla completa y titular debajo; `m-inner1-top.jpg`), `uHorizontalDrag` solo actúa ≤768 px (centra la imagen `−overflow/2`), la historia usa Lottie SP (`SP_01…SP_08`, cada uno se reproduce al entrar al viewport con IO `rootMargin 0 −50px 0 0`, 1.8 s) y **recarga la página (`location.reload()`) al cruzar 768 px**.
- **Gestos:** scroll vertical con snap en el hero, horizontal en breadcrumbs/categorías/carruseles (`._draggable`), acordeones con "+". Sin gestos custom.
- **Motion en móvil:** mismo motor; videos controlados igual; `touchstart/touchmove` gestionan `_snap`.

---

## 11. Páginas interiores

**Plantillas:** (A) "historia narrativa" (Values and History), (B) "manifiesto + dominios" (Expanding Domains). Ambas **sin hero de video**, header blanco de 49 px con sub-nav, y siempre cierran con: sub-nav de categoría (`#footCategory`, 19 px) → CTA `_btn2l` del aniversario → breadcrumb → footer con keycolor de la página.

### 11.1 `/en/about/values-and-history/` (arena `#DFDBCC`, ≈9750 px)
- **Capturas:** `shots/inner1-top.jpg`, `inner1-scroll-01…14.jpg`, `sheet-inner1.jpg`, `sheet-transition.jpg`; móvil `probes/mobile-below/m-inner1-*.jpg`. `data-dir="/en/about/values-and-history/"`.
- **FV `section.mpahFV`** (960×853, x=240): h1 serif 45/56 px "120 years of forging our path / and the driving / force behind / KOKUYO" alternando líneas oscuras (`#272727` con marcador blanco) y grises (`#666`); etiqueta-cinta gris rotada "Values and History" (23 px 500); bloque "Our Founder / Zentaro Kuroda" (15/17 px) y bio 13/18 px en 216 px; a la derecha "Our Founding Spirit" (serif 17 px) y **3 citas** en cajas blancas con borde de 1 px, serif 17/26 px, rotadas ±3° con colas; detrás una gran ilustración de línea (hombre con libro de cuentas y estrella, curva de horizonte); al pie la **nav de eras** "The KOKUYO Journey" (5 columnas: año 11 px, era 13 px, icono ↓).
- **Entrada (verificada en frames):** 120 ms blanco → 350 ms header + titular + texto → 650–1000 ms las **citas giran con resorte y overshoot** (de ≈−100° a +36° y asentamiento en ≈96 frames ≈1.6 s) y la ilustración de línea se dibuja → 1500 ms todo estable + aparece el popup coral (≈650 ms).
- **Secciones por era** (`section#s1905/#s1960/#s1969/#s2000/#s2011.mpahSection`, 960 px de ancho, 1045–1254 px de alto, alineación alternada): h2 17 px 500; frase 29/38 px 500 two-tone; párrafo 15/28 `#666` con marcador blanco; ilustración de línea grande del lado opuesto; separador 24×1 px; **carrusel "…seen through photos"** (foto de archivo B/N 408×288 + tarjetas de 228 px con año 17 px y descripción 11/16 px; flechas ‹ › en caja 48×24 con muesca); **barra "Milestones"** (caja con borde 1 px primary, alto 48, celda de etiqueta 148 px, texto corrido 15 px con elipsis, botón "+" circular 48 px; la última era usa "Events").
- **Laterales:** a la izquierda marcador de año `writing-mode:vertical-rl` con reloj en línea en círculo de 34 px y línea punteada; a la derecha **nav sticky** "The KOKUYO Journey" con 5 píldoras (Birth, Growth, Expansion, Transformation, Current Era), borde punteado 1 px, radio ≈8 px, flecha en círculo; la activa con borde sólido. Barra de progreso SVG (`mpahAnchorsLine`).
- **Scrub Lottie** (lottie-web **5.13.0**, renderer SVG, `loop:false autoplay:false`, JSON en `/themes/custom/kokuyo_theme/assets/json/about/history/NN/data.json`, 8 SVG contados): intro lineal de 1 s (1.8 s móvil) hasta 9.8 % (10.55 % móvil) de los frames y luego `goToAndStop` con progreso de scroll `0.7·total·1.05`, **monótono** (nunca retrocede). Con reduced motion salta a `goToAndStop(total)`.
- **Cierre:** diagrama de **ciclo de valores** (4 círculos de línea ≈212 px: "Value 1 Co-creation with Empathy", "Value 2 Designing Experiences", "Value 3 Culture of Experimentation" y el globo "I wish things were like this…", alrededor de "Wow-Factor Creation Cycle") + párrafo 17/28 px. Pie: `#footCategory` → CTA → breadcrumb → footer gris `#A5A4A0` con rayas coral `#F8767A` (`shots/inner1-scroll-10/11.jpg`).

### 11.2 `/en/about/expanding-domains/#statement` (blanco + collage; ≈18 300 px)
- **Capturas:** `shots/inner2-top.jpg`, `inner2-scroll-01…05.jpg`, `sheet-inner2.jpg`. La captura entró por el ancla en y≈14 910 (documento ≈18 300); la parte superior se conoce solo por `inner-pages.json → outline`.
- **Estructura:** FV `section.mpabFv` (1440×2163): h1 "Expanding Domains" 19/28 px y frases gigantes 45 px ("Caring for people beyond tools to shape their experiences.") con globos "What do you mean?" / "Tell us more!"; **lista `mSectionlist`** (1120 px): `#stationary`, `#furniture`, `#space-solution`, `#business-supply` con h2 35/48, frase serif 29/40 `Because we've always…` two-tone, grid 294 | 984 px y descripción 17/32; **nav vertical sticky** a la derecha (`nav.mpabAnchors`, 88 px, texto vertical, chaflán superior de 8 px).
- **Lo visto:** tagline "Curiosity is Life" + logo KOKUYO grandes centrados con slash gris; **statement serif centrado** 23/40 px en 5 bloques ("Curiosity is where everything begins." … "We are KOKUYO."); fotos lifestyle recortadas en polígonos de 6–7 lados con esquirlas de color plano (rosa `#FDACE7`, verde `#00C77F`, coral, amarillo ≈`#F9D68C`, azul `#21CEF9`, lila); **blob con rayas rosa al 20 %** que contiene el botón PLAY (círculo blanco ≈140 px con triángulo negro, "Curiosity is Life" y "PLAY" 29 px; probablemente abre YouTube, **no verificado**); globo verde poligonal "There is no end." 15 px; **4 tarjetas de dominio** ≈274×272 (`_btn3l`, probable) con gap 8 px: titular 23 px "Expanding in …", texto 15 px `#666`, filete corto, flecha 18 px, pictograma de línea ≈52 px; tarjeta ancha Interior Design (`#CECECE`, 112 px); sub-nav, CTA, breadcrumb "KOKUYO > Global Top > About KOKUYO > Expanding Domains" y footer `#DEDEDE` con **franjas coral finas (≈10 px) muy espaciadas** (`sheet-inner2.jpg`).
- **Motion propio:** `showbumpydown` (clip-path que se infla), burbujas `steps(3)`, items flotantes `steps(2)`, `YT.Player` con barra de tiempo propia (`484_js_about_business_top.js`), `uSlashshow` en imágenes.

**Diferencias con la home:** header blanco con sub-nav (home: transparente sobre video); fondo arena o blanco; aparece la serif; narrativa larga con anclas, laterales sticky y carruseles; sin video de hero; popup de animaciones la primera vez.

---

## 12. Stack técnico y arquitectura front

| Tecnología | Evidencia | Confianza |
|---|---|---|
| **Drupal 11** (core 11.4.10) | `raw.html`: `<meta name="Generator" content="Drupal 11 (https://www.drupal.org)">`; `core/misc/drupal.js?v=11.4.10`; tema `themes/custom/kokuyo_theme` sobre `stable9`; `body.path-node.page-node-type-en-general-top`; `<html data-dir="/en/">` | confirmado |
| **jQuery 4.0.0** (solo core de Drupal) | `core/assets/vendor/jquery/jquery.min.js?v=4.0.0` (27 567 B); el JS del tema no lo usa | confirmado |
| **JS propio ES modules sin bundler** | `<script src=".../assets/js/top.js?v=2026070301" type="module">`; ≈60 módulos propios < 60 KB (`Header.js` 1424 B, `uAutostepin.js` 1420 B, `mCarousel.js` 2535 B, `MotionManager.js` 377 B); `ModuleLoader.js` hace `import()` dinámico de `[data-module]` y carga el CSS por módulo | confirmado |
| **Patrón `data-action`** | `data-action="autostepin"`, `hov` (58×), `movearrow` (98×), `changecolortip`, `openease`, `autoplayvideo`, `snappee`, `toggleMotion`…; cada util es una clase `AbstractModule` con `init()` que hace `querySelectorAll("[data-action~=xxx]")` | confirmado |
| **Smooth scroll** | ninguno (`lenisClass:false, locomotive:false`, `scroll-behavior:auto`) | confirmado |
| **GSAP / ScrollTrigger / SplitText / Motion / Anime.js** | no presentes (`eases:{}`; greps vacíos); animación = CSS + WAAPI + timers/rAF | confirmado |
| **lottie-web 5.13.0** | `331_player_lottie.js` (305 KB) `version="5.13.0"`; `315_about_history_mpahAnime.js` `lottie.loadAnimation({renderer:"svg",loop:false,autoplay:false})`; solo en `/about/values-and-history/` | confirmado |
| **WebGL / three.js / shaders** | `canvases:[]`, `webgl:null`, `runtimeShaders:0`, `models:[]` | confirmado (ausencia) |
| **Hero = video** | 5 MP4 (`hero.json → videos`), `loop muted playsinline`, sin `autoplay`; controlados por `uVideo`/`cVideo`/`mptSection` | confirmado |
| **Transiciones de página** | ninguna (MPA, frame blanco 120 ms; `viewTransitions:0`) | confirmado |
| **Framework front** | vanilla; `customElements.define("br-sp"/"br-pc")` para saltos por breakpoint; `fw` todo false (Vue solo en banner de cookies y `mf-search.js`) | confirmado |
| **Render** | SSR Drupal (HTML completo en `raw.html`); hidratación progresiva por `data-action` | confirmado |
| **IndexedDB** | `DBManager.js`: base "kokuyo" v1, store `tags` (colores de tags) | confirmado |
| **MotionManager** | `localStorage.motionreduced`; evento `reducemotion/resumemotion` | confirmado |
| **Hosting/CDN** | beacons `akstat.io`, `go-mpulse.net`, `akamaihd.net` → Akamai; video hero 2 en J-Stream (`stream.ne.jp`) | probable (sin cabecera `Server`) |
| **Fuentes** | `cdn.fonts.net` (Monotype), `hnr.woff2` autoalojada, Google Fonts Noto Serif JP | confirmado |
| **Analítica/terceros** | GTM, GA4, Marketo, mPulse, DoubleClick, nakanohito, WOVN.io, MarsFlag, STRIGHT | confirmado (hosts) |
| **YouTube iframe API** | `557_www.youtube.com_iframe_api`, `484_js_about_business_top.js` (`YT.Player`) | confirmado (páginas about) |

**Falsos positivos descartados** (`summary.json`/`js-analysis.json`):

| "Lib" | Por qué es falso |
|---|---|
| Barba.js | Solo casa `ytFocusedChapterProgress**BarBa**ckground` en el CSS/JS del player de YouTube (`562_rs_AGKMy…`); el sitio no tiene Barba |
| WebAudio | `AudioContext` solo en `base.js` de YouTube; `capHook.audioContexts:0` |
| RGBELoader / HDR | match de `.hdr"` en `boomerang` (Akamai mPulse) |
| Contentful, WordPress, Vimeo | cadenas dentro de GTM/boomerang; sin requests a esos hosts; `fw.wordpress:false` |
| Vue | solo en el banner de cookies (`*_1.1_cookie_consent_banner.js`, `slide-fade-enter-active`) y en `mf-search.js` |
| "pointer/mouse tracking" | es `uHover.js` (pointerenter/leave) y boomerang; no hay cursor custom |
| IntersectionObserver / ResizeObserver / matchMedia reduced-motion | reales pero son APIs nativas |
| jQuery | real pero solo Drupal core |
| `motion.json → transition.spa:true` | la URL cambió; es documento nuevo |

**Arquitectura de módulos:** prefijos `c*` (componentes: `cIcon`, `cColortip`, `cPicture`, `cTogglemotion`, `cRibbontext`…), `m*` (módulos: `mDialog`, `mCarousel`, `mPopupalert`, `mSectionlist`…), `u*` (utilidades: `uAutostepin`, `uHover`, `uOpenease`, `uSlashshow`, `uPickcolor`…) y `lib/*` (`MotionManager`, `DialogManager`, `Tween`, `slideTo`, `storage`, `textToUniqueNumber`, `AnimationTrigger`). Estados `_hover`, `_show`, `_finished`, `_current`, `_motionreduced`, `_snap`, `_standby/_hidden/_forcestay/_prepared`.

---

## 13. Rendimiento, accesibilidad y SEO

**Rendimiento** (`network.json → perf`):
- 250 recursos / **2525 KB** transferidos (sin los videos 206); DOMContentLoaded 5697 ms / load 5702 ms en headless con trackers; HTML 12 KB. El conteo total de la captura (todas las páginas visitadas) es 432 scripts, 138 hojas, 113 imágenes, 390 xhr; el desglose "175 script / 75 CSS / 24 imágenes" que citaba el borrador B para la home **no se pudo reproducir** a partir de `network.json` (queda como orientativo).
- JS: **propio < 60 KB** (≈60 módulos); terceros dominan (≈534 KB `jquery-custom-ui.min.js` de Marketo, 58 KB boomerang). CSS 795 KB en 75 hojas (por componente; 5.7 MB concatenado con terceros).
- Video ≈ **23.9 MB únicos** (5 MP4) con Range 206 y control por JS (sin `autoplay`; solo reproduce el de la sección activa y pausa al perder foco).
- Buenas prácticas: ES modules con carga por demanda; `<picture>` WebP con 3 niveles de carga; `preconnect`; `font-display:swap`; IO propio en lugar de `loading=lazy`. Problemas: ≈430 requests por visita, 24 MB de video para 3 secciones, muchos archivos pequeños.
- Consola del sitio sin errores (`console.json: []`; un error de captura `m-intro screenshot` no es del sitio).

**Accesibilidad:**
- `lang="en" dir="ltr"`; `aria-label` del breadcrumb (`パンくずリスト`) y de page-top (`ページの先頭`) **en japonés** → mal leídos en EN.
- Landmarks: `header#kkyheadArea`, `main[data-id=main]` (**solo contiene el hero**; hub, news y breadcrumb quedan fuera), `footer#kkyfootArea`, `nav.footbreadcrumb`, `<dialog>` nativo; 12 `<nav>` sin etiqueta; sin skip link.
- Headings en home: un `<h1>` que envuelve solo el logo (`alt="KOKUYO"`) y 3 `<h2>` (slides); tarjetas, "News Releases" y grupos del footer son `span`/`p`. En internas el `<h1>` es el titular real y hay `<h2>` por era/dominio.
- ARIA bien resuelto: botón de menú con `aria-label` + `aria-expanded`; acordeón `aria-expanded`/`aria-controls`/`inert`; switch `role="switch"` + `aria-checked`; `aria-current`; `#drupal-live-announce` `aria-live`; iconos `aria-hidden`.
- Foco: outline del navegador con `outline-offset:-6rem` en tarjetas recortadas para que el `clip-path` no lo corte.
- **Movimiento ejemplar:** `MotionManager` (default desde `prefers-reduced-motion`, override en `localStorage.motionreduced`), toggle visible "Site animations ON/OFF" y popup; 21 reglas `_motionreduced` en CSS (la media query casi no se usa); videos se pausan, `uAutostepin` no desplaza, `NumberReveal` salta, Lottie salta al final, `slideTo` → `scrollTo`.
- Fallas: texto blanco sin scrim sobre el hero (1.4–1.7:1) y end card blanco que borra el copy; `#666` sobre azul/arena; 4 copias de header; videos sin controles ni subtítulos (el 3.º tiene texto quemado); **scroll-snap obligatorio** puede atrapar a teclado/rueda (el sitio lo quita con el menú abierto).

**SEO/meta** (`hero.json → meta`): `<title>` "KOKUYO｜Curiosity is Life" (barra de ancho completo); `description` corporativa ≈240 caracteres; `og:title` **"Global Top"** (poco descriptivo), `og:type` "en_general_top" (no estándar), `og:image` `/sites/default/files/assets/en/images/og/ogp.png`; canonical `https://www.kokuyo.com/en/`; favicon SVG; **sin JSON-LD, sin `theme-color`, sin manifest**; `hreflang` no visto en el head capturado; `robots.txt` estándar de Drupal; sitemap índice de 8 archivos (simple_sitemap).

---

## 14. Cómo replicarlo (receta paso a paso)

**Stack recomendado:** HTML + CSS + JS vanilla (ES modules) o Astro/Next solo como armazón; sin librerías de animación. Opcional: `lottie-web` si necesitas scrub de ilustración vectorial. Fuentes: Inter (o Helvetica Now licenciada) + Noto Serif JP. Video MP4 H.264 en 2 variantes (desktop 16:9 y móvil vertical) ≤ 8 MB cada uno.

**Estructura de proyecto:**
```
/index.html            (header, main>hero, hub, news, breadcrumb, footer, dialog#menu)
/css/tokens.css        (§15)  /css/base.css  /css/components.css  /css/footer-visual.css
/js/main.js            (carga módulos por [data-action])
/js/motion-manager.js  /js/stepin.js  /js/hover.js  /js/hero-stack.js  /js/header.js  /js/footer-visual.js
/media/hero-1.mp4 hero-1-sp.mp4 …   /icons/*.svg
```

**Orden de construcción:**
1. **Tokens** (colores OKLCH, `rem` líquido con piso, espacios, easings) → §15.
2. **Base tipográfica** con trim de leading (`cap`/`lh`) y escala 11–53.
3. **Primitivas:** `.card` con chaflán a 54°, `cIcon` (flecha en círculo), `color tips`, botón bloque, link con icono.
4. **Header** (fijo, transparente sobre video, headroom 0.4 s) + botón "///".
5. **Hero:** 3 `section` sticky 100lvh−48px + capa de snaps + video activo (receta 14.2).
6. **Hub/gnavi** (mosaico absoluto + acordeón WAAPI) y `dialog` de menú que reutiliza el mismo markup.
7. **News + breadcrumb + footer** con `footvisual` (elige tipo por hash del path).
8. **Motion:** `MotionManager` + switch → `stepin` → `uHover` → slashshow → footer-visual.
9. **Internas:** plantilla serif + ilustración de línea; Lottie opcional.
10. **QA:** reduced motion, teclado (snap sin trampas), contraste del label del hero (añade scrim), 768–1023 px (piso del `rem`).

### 14.1 Escala `rem` líquida con piso + trim de leading
```css
:root{ --vw: calc(100vw - var(--sbw, 0px));
  font-size: clamp(.8px, calc(var(--vw) / 1440), 1.5px); }        /* piso .8px (el original no lo tiene) y tope 1.5px */
@media (max-width:767px){ :root{ font-size: calc(var(--vw) / 408); } }
/* diseña en rem = px del Figma */
.card{ width:408rem; height:144rem; padding:32rem; }
.t-45{ font:500 45rem/56rem var(--sans);
  margin-block: calc((1cap - 1lh)*.52 + .075em) calc((1cap - 1lh)*.48 + .05em); }
```
(El original usa `min(1.5px, vw/1440)` sin piso; a 768 px 1rem = 0.533 px. El `clamp()` de arriba añade un piso de .8 px; equivale a `max(.8px, min(1.5px, var(--vw)/1440))`.)

### 14.2 Hero de 3 `sticky` + snap condicional + video activo
```html
<div class="fv" id="fv">
  <section class="pane" data-white><video muted loop playsinline preload="metadata" src="a.mp4"></video>
    <div class="label"><h2>Uno</h2><a href="#">CTA</a><p class="count">1 / 3</p></div></section>
  <section class="pane" data-white><video muted loop playsinline preload="none" src="b.mp4"></video>…</section>
  <section class="pane" data-white><video muted loop playsinline preload="none" src="c.mp4"></video>…</section>
  <div class="snaps" aria-hidden="true"><i></i><i></i><i></i></div>
</div>
```
```css
:root{ --peek:48px }
.fv{ position:relative; height:calc((100lvh - var(--peek))*3); background:#eee }
.pane{ position:sticky; top:0; height:calc(100lvh - var(--peek)); clip-path:inset(0); background:#eee; color:#fff }
.pane video{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; z-index:-1 }
.label{ position:absolute; left:0; bottom:0; max-width:50%; padding-bottom:119px; display:flex; flex-direction:column; row-gap:48px }
.snaps{ position:absolute; inset:0; pointer-events:none }
.snaps i{ display:block; height:calc(100lvh - var(--peek)); scroll-snap-align:start }
:root._snap{ scroll-snap-type:y mandatory; scroll-snap-stop:always }
:root._snap:has(dialog[open]){ scroll-snap-type:none }
@media (max-width:767px){ .pane,.snaps i{ height:max(100vh - var(--peek), 100svh) } }
```
```js
const fv = document.getElementById('fv'), panes = [...fv.querySelectorAll('.pane')];
const vids = panes.map(p => p.querySelector('video')), html = document.documentElement;
const H = () => fv.getBoundingClientRect().height / panes.length;
let last = scrollY, active = -1, inView = false;
const sync = () => vids.forEach((v,i) => (inView && i === active && document.hasFocus() && !reduced())
  ? v.play().catch(()=>{}) : v.pause());
new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync(); }).observe(fv);
addEventListener('scroll', () => {
  const y = scrollY, lim = (panes.length - 1) * H();
  if (y <= 0 || y > lim) html.classList.remove('_snap'); else html.classList.add('_snap');
  const i = Math.min(panes.length - 1, Math.trunc((y + innerHeight/2) / innerHeight));
  if (i !== active) { active = i; sync(); }
  last = y;
}, { passive:true });
['blur','focus'].forEach(t => addEventListener(t, sync));
// Añade scrim (gradient negro 0→.35) al label: el original NO lo tiene y falla contraste.
```
Prueba en navegador real que la rueda puede salir de la última sección (en headless se queda en 1704).

### 14.3 `stepIn` — asentarse en stop-motion
```js
const reduced = () => document.body.classList.contains('_motionreduced') || matchMedia('(prefers-reduced-motion: reduce)').matches;
export function stepIn(els, { steps = 2, scale = .4, tick = 120 } = {}) {
  const jobs = new Map();
  const io = new IntersectionObserver(es => es.filter(e => e.isIntersecting && jobs.has(e.target)).forEach((e,k) => {
    const j = jobs.get(e.target); jobs.delete(e.target); io.unobserve(e.target); setTimeout(() => play(j), k*10); }));
  els.forEach(el => {
    if (reduced()) return;
    const n = steps + Math.floor(Math.random()*3), k = el.getBoundingClientRect().width*scale*.001;
    let x=0,y=0,r=0; const f=[];
    for (let i=1;i<=n;i++){ x+=(30*Math.random()*i-15*i)*k; y+=(30*Math.random()*i+20*i)*k; r+=(8*Math.random()*i-4*i)*scale;
      f.push(`translate3d(${x}px,${y}px,0) rotate(${r}deg)`); }
    el.style.transform = f[n-1]; jobs.set(el,{el,f}); io.observe(el);
  });
  function play({el,f}){ let i=f.length-2; const t=setInterval(()=>{ if(i<0){el.style.removeProperty('transform');clearInterval(t);return;} el.style.transform=f[i--]; }, tick); }
}
stepIn([...document.querySelectorAll('[data-step]')]);       // cards grandes: { scale: .8 }
```
Sin `opacity` ni `transition`: el salto duro ES el efecto.

### 14.4 Tarjeta con chaflán a 54° + color tips que saltan
```css
.card{ --a:54deg; --bw:32px; --bh:calc(tan(var(--a)) * var(--bw)); position:relative; background:var(--key);
  clip-path:polygon(0 0,100% 0,100% calc(100% - var(--bh)),calc(100% - var(--bw)) 100%,0 100%); outline-offset:-6px; }
.card:where(._hover){ background:oklch(from var(--key) calc(l - .02) calc(c * 1.02) h); }
.card :where(.hd,.sub){ transition:none } .card:where(._hover) :where(.hd,.sub){ opacity:.5 }
.tip{ width:12px; height:4px; background:currentColor; animation:walk 10s steps(1) infinite }
@keyframes walk{ 0%{color:oklch(.79 .14 221)} 10%{color:oklch(.72 .16 20)} 20%{color:oklch(.8641 .1011 167.47)}
  30%{color:oklch(.82 .09 269)} 40%{color:oklch(.84 .12 337)} 50%{color:oklch(.9026 .1342 125.82)}
  60%{color:oklch(.73 .17 159)} 70%{color:oklch(.82 .1 18)} 80%{color:oklch(.79 .03 56)} 90%{color:oklch(.9 0 200)} 100%{color:oklch(.79 .14 221)} }
.tip:nth-child(2){ animation-delay:-.909s } body._motionreduced .tip{ animation-play-state:paused }
```
```js
// hover por clase (sin :hover) para que no se pegue en táctil
document.querySelectorAll('[data-hov]').forEach(el => {
  el.addEventListener('pointerenter', e => e.pointerType === 'mouse' && el.classList.add('_hover'));
  ['pointerleave','pointercancel'].forEach(t => el.addEventListener(t, () => el.classList.remove('_hover')));
});
```

### 14.5 Wipe diagonal (slash reveal)
```css
.slashshow{ --w:10; --h:10; --sw:150px; --key:#21cef9; position:relative;
  -webkit-mask:linear-gradient(126deg,#000 50%,transparent 50%) no-repeat; mask:linear-gradient(126deg,#000 50%,transparent 50%) no-repeat;
  mask-size:calc(var(--w)*2px + var(--h)*.7265px + var(--sw)*2.4026) calc(var(--h)*1px);
  mask-position:calc(var(--w)*-1px - var(--h)*.7265px - var(--sw)/.5878) 0 }
.slashshow::after{ content:""; position:absolute; inset:0; pointer-events:none; background-repeat:no-repeat;
  background-image:linear-gradient(126deg,transparent,transparent calc(50% - var(--sw)),var(--key) calc(50% - var(--sw)));
  background-size:calc(var(--w)*2px + var(--h)*.7265px + var(--sw)*2.4026) calc(var(--h)*1px);
  background-position:calc(var(--w)*-1px - var(--h)*.7265px - var(--sw)/.5878) 0 }
.slashshow._show{ animation:ss 1.2s cubic-bezier(.3,0,.3,1) forwards }
.slashshow._show::after{ animation:ssl 1.2s cubic-bezier(.3,0,.3,1) forwards }
.slashshow._finished{ mask:none; -webkit-mask:none } .slashshow._finished::after{ content:none }
@keyframes ss{ to{ mask-position:0 0; -webkit-mask-position:0 0 } } @keyframes ssl{ to{ background-position:0 0 } }
body._motionreduced .slashshow{ mask:none; -webkit-mask:none; animation:none } body._motionreduced .slashshow::after{ content:none }
```
```js
const ro = new ResizeObserver(es => es.forEach(e => { const b = e.borderBoxSize[0]; e.target.style.setProperty('--w', b.inlineSize); e.target.style.setProperty('--h', b.blockSize); }));
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add('_show'), io.unobserve(e.target))));
document.querySelectorAll('.slashshow').forEach(el => { ro.observe(el); io.observe(el);
  el.addEventListener('animationend', ev => ev.animationName === 'ss' && el.classList.add('_finished')); });
```
En contenedores ≥ 50 vw: `--sw:600px` y 1.5 s.

### 14.6 Botón "///" que se estira + header headroom
```css
.slashbtn{ --W:65px; --H:23px; --L:4.83px; position:relative; padding:10px; margin-right:-10px; background:none; border:0; color:#fff }
.slashbtn span{ display:block; width:calc(var(--W) - var(--H)*.7265); height:var(--H); transform:skewX(-36deg); transform-origin:left bottom;
  background:repeating-linear-gradient(to right,currentColor 0,currentColor calc(var(--L)/.809),transparent calc(var(--L)/.809),transparent calc((var(--W) - var(--L)/.5878)*.5)) }
@media (hover:hover) and (min-width:768px){ .slashbtn span{ transition:width .1s linear }
  .slashbtn._hover span{ width:calc((100vw - 1120px)/2 + var(--W) - 3px) } }
.hdr{ position:absolute; top:0; left:0; width:100%; z-index:90 }
.hdr._standby{ position:fixed } .hdr._standby .bar{ transform:translate3d(0,-100%,0) }
.hdr._standby:not(._hidden) .bar{ transform:none; transition:transform .4s cubic-bezier(0,.5,0,1) }
.hdr._hidden{ height:0; transition:none }
```
```js
const h = document.querySelector('.hdr'); let prev = 0;
new IntersectionObserver(([e]) => { if (!e.isIntersecting) { h.classList.add('_standby','_hidden'); h.style.removeProperty('top'); } }).observe(h);
addEventListener('scroll', () => { const y = Math.max(scrollY,0);
  if (y > prev) { if (!h.classList.contains('_hidden') && h.classList.contains('_standby')) { h.classList.remove('_standby'); h.style.top = prev + 'px'; } }
  else if (y < prev) { if (h.classList.contains('_hidden')) h.classList.remove('_hidden');
    else if (y <= parseInt(h.style.top || '0')) { h.classList.add('_standby'); h.style.removeProperty('top'); } }
  prev = y; }, { passive:true });
```

### 14.7 Flecha que sale y re-entra (CTA)
```css
.arr{ transform-box:fill-box }
.cta._hover .arr, .ico._move .arr{ transition:transform .225s cubic-bezier(.1,0,1,.5); transform:translate3d(70%,0,0) }
.ico._loop .arr{ transition:none; transform:translate3d(-60%,0,0) }
.ico._loopend .arr{ transition:transform 1.1025s cubic-bezier(0,.5,.5,1); transform:translate3d(-1%,0,0) }
.cta._hover .t{ opacity:.5 }
```
```js
document.querySelectorAll('.ico').forEach(ico => { const a = ico.querySelector('.arr');
  a.addEventListener('transitionstart', () => ico.classList.add('_move'));
  a.addEventListener('transitionend', () => {
    if (ico.classList.contains('_loopend')) return ico.classList.remove('_loop','_loopend','_move');
    ico.classList.add('_loop'); requestAnimationFrame(() => requestAnimationFrame(() => ico.classList.add('_loopend'))); }); });
```

### 14.8 Interruptor global de movimiento
```js
const KEY='motionreduced', bus=new EventTarget();
const get = () => { try{ const v=localStorage.getItem(KEY); if(v!=null) return v!=='0'; }catch{} return matchMedia('(prefers-reduced-motion: reduce)').matches; };
let reduced = get();
const apply = v => { reduced=v; try{localStorage.setItem(KEY, v?'1':'0')}catch{}
  document.body.classList.toggle('_motionreduced', v); bus.dispatchEvent(new Event(v?'reducemotion':'resumemotion')); };
document.body.classList.toggle('_motionreduced', reduced);
document.querySelectorAll('[role=switch][data-motion]').forEach(b => { b.setAttribute('aria-checked', String(!reduced));
  b.addEventListener('click', () => { const on = b.getAttribute('aria-checked')==='true'; b.setAttribute('aria-checked', String(!on)); apply(on); }); });
bus.addEventListener('reducemotion', () => document.querySelectorAll('video').forEach(v => v.pause()));
```

### 14.9 Footer generativo (rayas −54° que crecen, tipo 6)
```css
@property --ls2{ syntax:"<number>"; inherits:false; initial-value:8 }
.footvisual{ position:absolute; inset:0; background:var(--key) }
.footvisual::before{ content:""; position:absolute; inset:0; --sw:calc(9.7px * var(--ls2)); --x:15px;
  background-image:repeating-linear-gradient(-54deg,var(--sub) var(--x),var(--sub) calc(var(--x) + var(--sw)),transparent calc(var(--x) + var(--sw)),transparent calc(var(--x) + var(--sw)*2)) }
.footvisual::after{ content:""; position:absolute; left:0; top:0; height:100%; width:832px; background:var(--key) }  /* bloque sólido izquierdo */
.footvisual._visualize::before{ animation:ls2 2s cubic-bezier(0,0,.5,1) forwards }
@keyframes ls2{ from{ --ls2:8 } to{ --ls2:16 } }
body._motionreduced .footvisual._visualize::before{ animation-duration:0s }
```
```js
const hash = s => [...s].reduce((a,c) => (a*31 + c.charCodeAt(0)) >>> 0, 7);
const fv = document.querySelector('.footvisual'); fv.dataset.type = hash(location.pathname) % 7 + 1;
new IntersectionObserver(([e]) => e.isIntersecting && fv.classList.add('_visualize')).observe(fv);
```

### 14.10 Acordeón WAAPI del hub
```js
btn.addEventListener('click', () => { const open = btn.getAttribute('aria-expanded') === 'true';
  const h0 = list.offsetHeight; list.hidden = false; const h1 = open ? 0 : list.scrollHeight;
  list.animate([{ height:h0+'px' },{ height:h1+'px' }], { duration:300, easing:'cubic-bezier(.3,0,.3,1)', fill:'forwards' })
      .finished.then(() => { list.inert = open; btn.setAttribute('aria-expanded', String(!open)); });
});
```

### 14.11 Lottie scrub monótono (solo si usas ilustración vectorial)
```js
import lottie from 'lottie-web';                       // 5.13.0 como el original
const box = document.querySelector('.anim');
const anim = lottie.loadAnimation({ container:box, renderer:'svg', loop:false, autoplay:false, path:'/data.json' });
let maxF = 0, start = 0;
anim.addEventListener('DOMLoaded', () => { const t0 = performance.now(), init = .098*anim.totalFrames;
  (function step(now){ const r = Math.min((now - t0)/1000, 1); start = init*r; anim.goToAndStop(start,true);
    r < 1 ? requestAnimationFrame(step) : addEventListener('scroll', onScroll, { passive:true }); })(t0); });
function onScroll(){ const top = box.offsetTop + .25*innerHeight, range = box.offsetTop + box.offsetHeight - .25*innerHeight - top;
  const p = Math.min(Math.max((scrollY - top)/range, 0), 1) * 1.05;
  maxF = Math.max(maxF, start + (.7*anim.totalFrames - start)*p); anim.goToAndStop(maxF,true); }
```

### 14.12 Borde "tembloroso" de recorte (burbuja)
```css
.bubble{ background:#f9d68c; animation:wob 1s steps(3) infinite alternate;
  clip-path:polygon(39% 77%,56% 89%,52% 80%,92% 73%,100% 54%,85% 32%,50% 27%,19% 31%,5% 43%,2% 59%,11% 73%,39% 77%) }
@keyframes wob{ to{ clip-path:polygon(39% 77%,56% 89%,52% 80%,89% 74%,99% 56%,89% 35%,57% 26%,22% 29%,9% 43%,3% 58%,13% 69%,39% 77%) } }
body._motionreduced .bubble{ animation:none }
```

---

## 15. Design tokens

```css
:root{
  /* ───── Color (OKLCH original → HEX medido) ───── */
  --primary:        oklch(.2718 .001 0);   /* #272727 texto/iconos */
  --primary20:      oklch(.2718 .001 0 / .2);
  --gray-text:      oklch(.51 0 0);        /* #666666 */
  --gray-text-light:oklch(.715 0 0);       /* #A3A3A3 */
  --gray-point:     oklch(.8 0 0);         /* #BEBEBE */
  --gray-btn:       oklch(.85 0 0);        /* #CECECE */
  --gray-line:      oklch(.9 0 200);       /* #DEDEDE */
  --gray-bg:        oklch(.95 0 0);        /* #EEEEEE */
  --white:          oklch(1 0 0);          /* #FFFFFF */
  --black:          oklch(0 0 0);          /* #000000 */
  --brand-blue:     oklch(.79 .14 221);    /* #21CEF9 */
  --brand-green:    oklch(.73 .17 159);    /* #00C77F (fuera de gamut) */
  --brand-pink:     oklch(.84 .12 337);    /* #FDACE7 */
  --brand-red:      oklch(.72 .16 20);     /* #F8767A */
  --sand:           oklch(.89 .02 93);     /* #DFDBCC */
  --subcolor-home:  oklch(.9696 .0696 125.09); /* #EAFECB */
  --cyan:#8DE8C5; --purple:#ACC2FF; --green:#C9EF8A; --salmon:#FEAAAC; --tan:#CAB6A9;
  --sun:#F9D68C; --violet:#7CB3EB; --cloud:#C9EBE8; --bean:#F3AFB3; --lavender:#DABCFF;
  --mint:#A7F695; --apricot:#FFAE4E; --sea:#00BEFA; --cream:#FBFFE4; --lemon:#F9ECAB;
  --keycolor: var(--brand-blue);           /* por página; subcolor complementario fijo */
  --subcolor: var(--subcolor-home);
  --textcolor: var(--primary);             /* [data-white] → #fff */

  /* ───── Tipografía ───── */
  --sans:  hnr, "Helvetica Now Text", "Tazugane Gothic Std N", Inter, "Noto Sans JP", sans-serif;
  --serif: hnr, YakuHanMP, "Noto Serif JP", serif;
  --fw-regular:400; --fw-bold:500; --fw-bb:700;      /* 500 es el "bold" del sistema */
  /* escala (rem = px a 1440) con line-height normal / narrow (._n) */
  --t10:11rem/20rem; --t10n:11rem/16rem;  --t12:13rem/24rem; --t12n:13rem/18rem;
  --t14:15rem/28rem; --t14n:15rem/22rem;  --t16:17rem/32rem; --t16n:17rem/24rem;
  --t18:19rem/36rem; --t18n:19rem/28rem;  --t22:23rem/40rem; --t22n:23rem/32rem;
  --t28:29rem/40rem; --t28n:29rem/38rem;  --t34:35rem/40rem; --t34n:35rem/48rem;
  --t44:45rem/40rem; --t44n:45rem/56rem;  --t52:53rem/40rem; --t52n:53rem/64rem;
  --body-internas: 15rem/28rem;           /* texto largo de internas */
  --trim-mt: calc((1cap - 1lh) * .52 + .075em);
  --trim-mb: calc((1cap - 1lh) * .48 + .05em);
  --ls: 0;                                 /* serif JA: -0.04em */

  /* ───── Escala líquida ───── */
  --vw: calc(100vw - var(--scrollbar, 0) * 1px);
  font-size: min(1.5px, calc(var(--vw) / 1440));     /* 1rem = 1px a 1440 */
  /* @media (max-width:767px){ font-size: calc(var(--vw) / 408) } */

  /* ───── Espaciado (rem) ───── */
  --space8:8rem; --space16:16rem; --space24:24rem; --space32:32rem; --space48:48rem;
  --space64:64rem; --space80:80rem; --space96:96rem; --space112:112rem; --space144:144rem;
  --container: min(1120rem, 100%);   /* header, internas, footer: margen 160 a 1440 */
  --container-hub: 1296rem;          /* mosaico: margen 72 a 1440 */
  --gap-grid: 16rem;                 /* mosaico (8rem en móvil) */

  /* ───── Geometría ───── */
  --angle: 54deg;                    /* constante de marca (36° vertical) */
  --bevelW: 32rem;                   /* 16rem móvil; 24rem About/especiales móvil */
  --bevelH: calc(tan(var(--angle)) * var(--bevelW));   /* 44.04px */
  --radius-pill: 30rem;              /* tags */
  --radius-switch: 12rem;
  --head-h: calc(1px + 96rem);       /* home desktop; móvil 1px+76rem; internas 1px+48rem */
  --peek: 48rem;                     /* franja del slide siguiente en el hero */
  --hero-h: calc(100lvh - var(--peek));
  --line: 1px; --line-thick: 4px;

  /* ───── Easings propios ───── */
  --ease-snap:      cubic-bezier(.3, 0, .3, 1);      /* wipe, acordeón */
  --ease-expo-out:  cubic-bezier(0, .5, 0, 1);       /* header */
  --ease-popup:     cubic-bezier(0, .5, .3, 1);      /* aviso de animaciones */
  --ease-in-mid:    cubic-bezier(.1, 0, 1, .5);      /* flecha sale */
  --ease-return:    cubic-bezier(0, .5, .5, 1);      /* flecha re-entra */
  --ease-soft:      cubic-bezier(.2, 0, .2, 1);
  --ease-flat:      cubic-bezier(.2, .2, .2, 1);
  --ease-out-soft:  cubic-bezier(0, .6, .2, 1);
  --ease-inout:     cubic-bezier(.5, 0, .5, 1);
  --ease-out-a:     cubic-bezier(0, 0, .2, 1);
  --ease-out-b:     cubic-bezier(0, 0, .5, 1);
  /* steps: steps(1) paleta 10s · steps(2)/steps(3) burbujas y flotantes */

  /* ───── Duraciones ───── */
  --d-hover: 0s;                     /* hovers instantáneos */
  --d-slash-btn: .1s;                /* linear */
  --d-arrow-out: .225s;  --d-arrow-in: 1.1025s;  --d-arrow-ext: .15s;
  --d-header: .4s;       --d-popup: .4s;         --d-poster: .4s;
  --d-accordion: .2s;    /* .3s según ítem */
  --d-slashshow: 1.2s;   --d-slashshow-wide: 1.5s;
  --d-step: 120ms;       --d-step-queue: 10ms;   /* autostepin: 2–4 pasos */
  --d-footer: 2s;        /* 2–4 s one-shot */
  --d-palette: 10s;      /* loop con steps(1) */
  --d-lazy-stagger: 30ms; /* 30–60 ms */

  /* ───── Z-index ───── */
  --z-fv: 90; --z-header: 90; --z-menuhead: 100; --z-popup: 200;
}
```

---

## 16. Patrones reutilizables para skills

- `hero-secciones-sticky-apiladas` — 3 secciones `position:sticky; top:0; height:calc(100lvh − 48px)` con `clip-path:inset(0)` que se cubren una a otra, con 48 px del siguiente slide asomando; home de KOKUYO; capa invisible de targets de snap aparte.
- `scroll-snap-condicional` — `:root._snap{scroll-snap-type:y mandatory}` que JS añade/quita según `scrollY` (0 < y ≤ (n−1)·alto) y desactiva con el menú abierto; hero de la home.
- `video-hero-autoplay` — `<video muted loop playsinline>` sin `autoplay`, controlado por JS: solo corre el de la sección activa y se pausa en `blur`/`visibilitychange`/reduced motion; variantes móviles por `<source media>`; hero y tarjetas del hub.
- `header-auto-ocultable` — headroom propio (`_standby/_hidden/_forcestay/_prepared`), `transform .4s cubic-bezier(0,.5,0,1)`, transición activada solo tras el primer frame; header global y clones por slide recortados con `clip-path`.
- `menu-overlay-fullscreen` — `<dialog>` modal nativo con el mismo mosaico `gnavi` de la home dentro, sin animación de contenedor y con las cards entrando por stop-motion; botón "///".
- `grid-editorial-columnas` — mosaico bento 832 + 408 px de tarjetas de color plano con gap 16 px y alturas múltiplos de 16 (144/176/192/288) posicionadas por `:nth-child`; hub `gnavi`.
- `tarjeta-chaflan-54` — `clip-path: polygon(…)` con corte inferior derecho `tan(54°)·32px` (≈32×44 px) y fondo `--keycolor` (hover con color relativo OKLCH −2 % L); todas las tarjetas y botones.
- `color-tips-paleta` — chips 12×4 px que saltan por 11 colores OKLCH con `steps(1)` y 10 s, `animation-delay` negativos por hash; pie de cada tarjeta y grupo de footer.
- `keycolor-por-pagina` — `--keycolor/--subcolor` por página con complemento fijo (azul→lima, gris→coral…), también extraíbles de la imagen; fondo del footer y tarjetas.
- `reveal-stop-motion-autostepin` — elementos que llegan desplazados/rotados y se asientan en 2–4 saltos de 120 ms sin opacity ni easing (cola de 10 ms); tarjetas del hub, links del footer.
- `reveal-diagonal-mask-54` — `mask-image: linear-gradient(126deg…)` con `mask-position` animado 1.2 s `cubic-bezier(.3,0,.3,1)` y banda de keycolor que viaja con el borde (`uSlashshow`); imágenes de carruseles y about.
- `reveal-imagen-clip-path` — `clip-path` poligonal que "se infla" paso a paso con `setTimeout` (`showbumpydown`) mientras `scale 1.02→1` 4 s; carrusel de Expanding Domains.
- `footer-generativo-rayas` — `footvisual` con 7 variantes (rayas −54° que crecen, paneles `skewX(-36deg)` que se deslizan), elegida por `hash(pathname) % 7` y animada una vez con `@property`; footer de todas las páginas.
- `hover-opacidad-instantanea` — hover = clase `_hover` por pointer events (no `:hover`) y `opacity:.5` con `transition:none`; en todos los links, cards y botones.
- `hover-boton-relleno` — botón/tarjeta que oscurece su fondo con `oklch(from var(--keycolor) calc(l − .02) calc(c*1.02) h)` sin transición; hub, `cButton`, tags.
- `boton-slash-estirable` — botón de menú "///" con `skewX(-36deg)` y `repeating-linear-gradient` cuyo ancho crece 48→167 px (100 ms lineal) hacia el borde del viewport; header.
- `flecha-cta-reentrante` — flecha dentro de círculo que sale a +70 % (225 ms `cubic-bezier(.1,0,1,.5)`) y re-entra desde −60 % en 1.1 s (`cubic-bezier(0,.5,.5,1)`) con máquina de estados `_move/_loop/_loopend`; CTAs y links con icono.
- `acordeon-waapi-altura` — `el.animate` de `height` con `cubic-bezier(.3,0,.3,1)` 200/300 ms, `aria-expanded`/`inert` sincronizados y reaplicación del stop-motion a la lista; "+ → —" en About.
- `toggle-movimiento-reducido` — switch visible "Site animations ON/OFF" (`role=switch`, `localStorage.motionreduced` con default de `prefers-reduced-motion`) que pausa videos, chips, rayas y entradas, con popup coral la primera vez; menú y páginas about.
- `escala-rem-liquida` — `html{font-size:min(1.5px, vw/1440)}` (móvil vw/408) y todo el CSS en `rem` = px de Figma, con `round()` para filetes nítidos; todo el sitio.
- `trim-leading-cap-lh` — `margin-block` con `(1cap − 1lh)·.52 + .075em` para que la caja del texto mida lo de las mayúsculas; todas las clases de tamaño.
- `tipografia-suiza-helvetica` — Helvetica Now 400/500 en tamaños 11–53 px, sin tracking ni mayúsculas por CSS, alineada a la izquierda y con peso 500 como "bold"; todo el sitio.
- `serif-narrativa-japonesa` — Noto Serif JP + YakuHanMP con `font-size-adjust:.48` para statements y titulares de historia, con marcador blanco `linear-gradient` detrás de palabras clave; internas.
- `texto-vertical-japones` — `writing-mode:vertical-rl` en año lateral y en la nav sticky de Expanding Domains.
- `scrollytelling-editorial` — línea de tiempo por eras con ilustración de línea, citas rotadas, nav sticky de píldoras y reloj lateral; Values and History.
- `lottie-scrub-scroll` — `goToAndStop` guiado por scroll, monótono, tras intro lineal de 1 s, con salto al final en reduced motion (lottie-web 5.13.0 SVG); Values and History.
- `contador-numerico` — `NumberReveal` que cuenta el año de ±5 cada 100 ms según la sección activa (`SectionManager`); reloj de la historia.
- `smooth-scroll-custom` — `slideTo` por rAF con lerp 0.2/frame y rampa cuadrática de arranque, cancelable por wheel/teclado/pointer, para anclas y "volver arriba".
- `ilustracion-popup-video` — hero hecho con ilustración isométrica de libro desplegable pre-renderizada en MP4 en lugar de WebGL; home.
- `collage-poligonal` — fotos recortadas en polígonos de 6–7 lados con esquirlas de color plano, blobs rayados rosa y globos poligonales con borde que tiembla (`steps(3)`); Expanding Domains.
- `breadcrumb-footer` — breadcrumb en barra gris `#EEEEEE` antes del footer con botón "page top"; todas las páginas.
- `banner-cookies-custom` — NO es del sistema: banner STRIGHT de terceros (tarjeta blanca con botones píldora coral y botón flotante de 4 pétalos); referencia de qué evitar visualmente.
- `lista-indice-proyectos` — lista de noticias en una línea (fecha 13 px, tag pill 24 px, titular con elipsis) con filetes de 1 px; News Releases.

---

## 17. Evidencia, verificación e incertidumbres

> **Evidencia cruda no incluida en el repo.** Los archivos citados en este análisis (`hero.json`, `motion.json`, `fluid-type.json`, `css-analysis.json`, `network.json`, `all.css`, `extra/*`, `shaders-*.glsl`, bundles de JS, etc.) provienen de la captura original y **no se distribuyen**. Solo se incluyen las capturas de pantalla en `referencias/capturas/kokuyo/`: `shots/`, las hojas `sheet-*.jpg` y los sondeos/imágenes citados en `probes/` y `extra/` (misma ruta relativa que en el texto; un nombre sin directorio se busca en esas carpetas). Cualquier otra ruta es solo trazabilidad y no se puede abrir.

### 17.1 Verificaciones adversariales realizadas (36)

| # | Afirmación | Fuente contrastada | Resultado |
|---|---|---|---|
| 1 | Drupal 11 / core 11.4.10 | `raw.html` `Generator`, `drupal.js?v=11.4.10` | ✔ |
| 2 | jQuery 4.0.0 (solo core) | `raw.html` `jquery.min.js?v=4.0.0` | ✔ |
| 3 | lottie-web 5.13.0 | `331_player_lottie.js`, `417_player_lottie.js` `version="5.13.0"` | ✔ |
| 4 | Sin GSAP/Lenis/three/Barba/audio | `js-analysis.eases {}`, `scroll.json info`, `capHook`, `canvases []` | ✔ |
| 5 | HEX de 28 tokens OKLCH (A) | conversión OKLab→sRGB propia | ✔ todos; `purple`, `brand_green`, `lavender`, `apricot`, `sea` fuera de gamut |
| 6 | `--gray_bg` = #EEEEEE (A) vs hueco "#f2f2f2" (B) | `common.pretty.css` l.1760 `oklch(.95 0 0)` → #EEEEEE | A ✔; B ✗ (medición JPEG) |
| 7 | Easing de `walkThroughColorPalette` | `common.pretty.css` l.3669 `10s steps(1) infinite` | A ✔; B ✗ (`linear` es lo que reporta `getAnimations`) |
| 8 | Paleta: 11 stops cada 10 % y variante sin el color propio | l.1761–1790 | ✔ (aclaración) |
| 9 | Fuentes y archivos woff2, `hnr` U+0020 | `network.json fonts`, l.1385 | ✔ |
| 10 | `rem` = vw/1440 con tope 1.5 px; móvil vw/408 | l.1744 y media móvil | ✔ |
| 11 | Escala 11–53 y line-heights | l.1386–1634 + `hero.json typo` | ✔ |
| 12 | Titular hero 45/56, móvil 35.3/48.5 | `hero.json`, `mobile.json` | ✔ |
| 13 | Hero `height: calc(100lvh − 48rem)`; móvil `max(100vh − 48rem,100svh)` | `top.pretty.css` l.1–5 | ✔ |
| 14 | Lógica `_snap` (≤1704, touchstart/touchmove) | `183_js_top.js` | ✔ |
| 15 | Header `.4s cubic-bezier(0,.5,0,1)`, estados `_standby/_hidden/_forcestay/_prepared` | `common.pretty.css` l.879–881, 1067–1074; `61_assets_Header.js` | ✔ |
| 16 | Alturas de header 97/78/49/86 | CSS `--headAreaHeight` por `data-dir` | ✔ (86 px = regla `/en/about/`, antes "probable") |
| 17 | `uAutostepin`: 2–4 pasos, 120 ms, cola 10 ms, offsets | `63_utilities_uAutostepin.js` | ✔ (matiz: pool de 17 aleatorios por lote) |
| 18 | `autostepin` sin CSS asociado | `grep autostepin all.css` = 0 | ✔ |
| 19 | `uSlashshow` 1.2 s/1.5 s `cubic-bezier(.3,0,.3,1)`, `126deg`, constantes 36° | l.165–191 | ✔ (se activa con `._show`) |
| 20 | Botón "///" `skewX(-36deg)`, `width .1s linear`, 65.3/23/4.83rem | l.949–957 | ✔ |
| 21 | Footer `_type6`: `linescale2 2s`, ancho 9.7rem×8→16 | l.1356–1363 | ✔ |
| 22 | Los 7 `footvisual` son rayas (A) | l.1286–1377 | ✗: `_type4/_type5` son panel `skewX(-36deg)` |
| 23 | Popup `.4s cubic-bezier(0,.5,.3,1)`, 368/304rem, panel `--brand_red` | `336_modules_mPopupalert.css`, `335_…mAlertmotion.css` | ✔ |
| 24 | Cuándo aparece el popup (A: desconocido) | `data-key=motionchecked data-value=1 data-span=1` + `mPopupalert.js` | resuelto: una vez por navegador (localStorage) |
| 25 | Videos móviles = mismos archivos (A) | `raw.html <source media>` | ✗: `movie_1sp_0_0`, `7b90e8b9…_3`, `omnibus_sp`, `menu_mv_0` |
| 26 | Scrollbar de página oculta (B) | `common.pretty.css` l.852 `html{overflow-y:scroll}`; `::-webkit-scrollbar{display:none}` solo en scrollers internos (l.228, 280, 289) | B ✗, A ✔ |
| 27 | `cursor:none` "probablemente YouTube" (A/B) | `common.pretty.css` l.363 | ✗ parcial: una regla es propia (`.uCarouselThumbnailNav._disabled`) |
| 28 | Frecuencias de bezier de B | recuento en `common`+`top` (8/3/2/1/6/4/4/3/4/2) vs `css-analysis` (48/18/12/…) | aclarado: B citaba todo el CSS con duplicados; se añade `(0,.5,.3,1)` |
| 29 | Sitemap: 436 URLs `/en/`, 122 furniture | `extra/sitemap-urls.txt` | ✔ |
| 30 | Meta: og:title "Global Top", sin JSON-LD, sin theme-color | `hero.json → meta` | ✔ |
| 31 | `<main>` solo contiene el hero; gnavi fuera | `outline-full.txt` l.20–131 | ✔ |
| 32 | Alto del documento 4677/4678; y del gnavi 2556 y cards 2668 | `outline-full.txt`, `hero.json base.doc` | ✔ |
| 33 | `spa:true` falso positivo | frames `sheet-transition.jpg`, sin router | ✔ |
| 34 | Hosts de terceros (WOVN, MarsFlag, STRIGHT, Marketo, Akamai) | `network.json → hosts` | ✔ |
| 35 | Mobile se queda en y=1678 con gesto táctil | `scroll.json → mobile` | ✔ (confirma la "trampa" también en móvil bajo automatización) |
| 36 | Estado abierto del acordeón About (A: no visto) | sondeo `probes/e-accordion2/acc-open.jpg` | nuevo: crece 288→≈448 px |

### 17.2 Correcciones hechas a los borradores
1. **Color tips:** B dijo `linear`; el CSS es `steps(1)` (salto cada 1 s). A tenía razón.
2. **`--gray_bg`:** el hueco del hero es `#EEEEEE` (token), no `#f2f2f2` (B).
3. **Videos en móvil:** A decía "mismos archivos"; son variantes `sp`/`_0` distintas (retratos recortados).
4. **Scrollbar de la página:** B decía oculta; solo se ocultan las de scrollers/carruseles internos.
5. **`cursor:none`:** hay una regla propia (flecha de carrusel deshabilitada); el resto probablemente YouTube.
6. **Footvisual:** A describía 7 tipos de rayas; `_type4/_type5` son un panel `skewX(-36deg)`, y `_type7` anima `--slashwidth2`.
7. **Popup de animaciones:** A no sabía cuándo aparece; se resolvió con `mPopupalert.js` (una vez, `localStorage`, solo en plantillas about).
8. **Acordeón About:** A lo marcó "no verificado"; se observó abierto (288 → ≈448 px, "+" → "—").
9. **Header de `/en/about/`:** 86 px pasó de "probable" a confirmado (regla `data-dir="/en/about/"`, `85rem + 1px`).
10. **Tabla de bezier:** se separó el conteo del CSS propio del conteo global duplicado y se añadió `cubic-bezier(0,.5,.3,1)` (popup), ausente en B.
11. **Conteos de red de la home (B)** "175 script / 75 CSS / 24 imágenes": no reproducibles desde `network.json` (agregado multipágina 432/138/113); se marcan como orientativos.
12. **`.kkyheadnavi`:** A decía `translate3d(0,-100%,0)`; el CSS usa `translate3d(0, −headAreaHeight, 0)`.
13. **`uAutostepin`:** matiz de B (random por paso) → pool de 17 aleatorios reutilizado por lote.
14. **Receta R2 de B:** rama `else if (down || y <= lim)` redundante; reescrita sin la rama muerta y con scrim recomendado.
15. **Receta de `rem`:** el `clamp(0.8px, …, 1.5px)` de A fue replanteado y se aclaró que el original no tiene piso.
16. **Mobile snap:** la "trampa" del scroll en headless también ocurre en móvil (y=1678); se documentó como limitación de captura, no de diseño.
17. **Color de tarjeta "Values and History":** token `--sand` `#DFDBCC` (medido `#DFDCCB`).
18. **Hover del tagline:** se añadió que `top.js` propaga `_hover` a las copias de cada slide (no estaba en A ni en B).

### 17.3 Lo que queda dudoso
- **Rueda en navegador real:** si el usuario puede salir del hero con rueda/teclado (en headless se queda en 1704/1678). Lógica de código dice que sí. **No verificado.**
- **Reveal del header al subir** debajo del hero: lógica por código, resultado visual no observado.
- **`uSlashshow` y `mBumpyshow`** confirmados por CSS/JS, no vistos ejecutándose en la home (se usan en carruseles/about).
- **Pasos de 120 ms** de `uAutostepin`: ráfagas de ≈90 ms no los resuelven; el algoritmo es por lectura de código.
- **Hover de tarjetas del hub:** valores por CSS; el diff visual es ≈2 % de L, no apreciable en captura.
- **Fila Stationery/Furniture oculta al abrir About:** causa (cobertura por el crecimiento, posicionamiento absoluto) **probable**.
- **Tipo de footvisual por interna** (home = `_type6`; Values and History = gris `#A5A4A0` con coral, Expanding Domains = `#DEDEDE` con franjas finas) y el origen del `#A5A4A0` no son tokens: **no verificado**.
- **Botón PLAY** de Expanding Domains: probable YouTube.
- **Agencia/autor**, **hosting Akamai** (inferido de beacons), función de **WOVN.io** en `/en/`.
- **Tablet 768–1023 px:** el texto diminuto es cálculo, no captura.
- **Color exacto del popup coral** confirmado por CSS (`--brand_red`); `data-rotate` final de las cintas = 0° observado.
- **Fondo negro del hero móvil** antes del video: probablemente el frame inicial; el CSS dice `#EEEEEE`.
- **Variantes `/sp/` de los video**: ahora sí detectadas en `<source media>`; peso y duración de las variantes móviles **no medidos**.

### 17.4 Fallos de captura
- Scroll desktop sin avance (snap) → hero capturado solo en su escena 1; los slides 2 y 3 en desktop no se vieron (se infieren de móvil + outline).
- `motion.json → transition.spa:true` falso positivo.
- Hover del hub por selector inexistente en sondeos previos (`b-below`).
- Un error de captura `m-intro screenshot` (no del sitio). Consola del sitio sin errores.
- `capture.log`/`errors.json`: el banner de cookies se ocultó, nunca se aceptó; no se enviaron formularios ni se inició sesión.
- Sondeos propios del editor: `probes/e-accordion/*` (el click cayó en el botón oculto del `<dialog>`, sin efecto) y `probes/e-accordion2/*` (estado abierto del acordeón inline, válido).
