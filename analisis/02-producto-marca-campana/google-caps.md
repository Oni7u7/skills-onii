# Google Japan — Gboard 帽バージョン (archive.google/caps) — Análisis de diseño "del esqueleto a la piel"

> URL: https://archive.google/caps/ (canonical declarado: https://landing.google.co.jp/caps) · fecha de captura 2026-12-10 · categoría: **producto-lanzamiento** (secundaria: archivo-coleccion) · páginas analizadas: home `/caps/` (desktop 1440×900 y 1920×1080, móvil), más 2 campañas hermanas como arqueología (`/ime/-.-.html` Morse, `/ime/patapata/`) · método: Chrome 157 headless con GPU real, desktop 1440×900 y Pixel 7 emulado (en las capturas el viewport móvil reporta 412×839, no 915), scroll con rueda/gesto táctil, lectura de DOM/CSS/JS descargados, hojas de contacto y sondeos de `probes/`.
>
> Convención de confianza: **[C]** confirmado en código/DOM/captura · **[P]** probable (deducido) · **[NV]** no verificado. Las rutas de evidencia son relativas a `captures/google-caps/` (evidencia cruda no distribuida; solo capturas en `referencias/capturas/google-caps/`). Citas de copy ≤15 palabras, traducidas.

**Resumen ejecutivo.** Es una landing de lanzamiento de un producto-broma (un teclado de una sola tecla con forma de gorra que se lleva en la cabeza), publicada por Google Japón el 1 de octubre ("101 キーボード") y hoy archivada. No tiene preloader, scroll suave, WebGL, sonido, cursor custom ni transiciones de página. Todo el movimiento es: (1) un typewriter que simula un IME japonés (hiragana, luego kanji) escribiendo el titular, sincronizado con un swap de dos fotos de la tecla; (2) un dial SVG de 48 kana que gira cada segundo; (3) el header "Glue" que se esconde al bajar; (4) hovers Material de 0.2 s. La personalidad vive en la fotografía de producto de plastilina/fieltro y en el copy. La lección para un skill: **un solo gesto de movimiento, bien escrito y cargado de sentido de producto, vale más que un stack pesado**, y la seriedad corporativa (Google Sans, blanco, Glue) es el vehículo del humor.

---

## 0. Ficha rápida

| Campo | Valor |
|---|---|
| **Qué es** | Landing one-page de la campaña-broma "Gboard 帽バージョン" (Gboard versión gorra/sombrero): un teclado de una tecla que se usa en la cabeza (sensor inercial de 6 ejes para elegir kana girando la cabeza, "pulsar" con la cabeza para confirmar). Es el eslabón más reciente de una serie japonesa de dispositivos de entrada absurdos (Drumset, Morse, Patapata, Mano mágica, Pirori, Flick físico, Puchipuchi, Escritura física, Doblar cucharas, Yunomi, Bō/棒). Hoy vive archivada en `archive.google/caps/` con `canonical` a `landing.google.co.jp/caps` y `html[data-generated-by="stalefish@0.1.0"]` (`raw.html` líneas 2 y 24) **[C]** |
| **A quién va dirigido** | Público general japonés usuario de Android/iOS (CTAs reales a Google Play/App Store de Gboard "de tablero") + público maker (planos en GitHub `google/mozc-devices`, guía PDF de cartón). Objetivo: awareness y simpatía de marca, no venta ("発売予定はありません" en el FAQ). |
| **Autor/estudio** | Google Japan (`twitter:site=@googlejapan`, video del canal "Google Japan" `6vib77CUxNM`). Agencia o estudio externo, fotógrafo y autor del JS: **[NV]**. El JS propio lleva licencia Apache-2.0 de Google LLC en un comentario. |
| **Categoría** | producto-lanzamiento (secundaria: archivo-coleccion, por el footer de "過去のバージョン") |
| **Firma visual** | Lanzamiento de producto corporativo en blanco absoluto con fotografía de tecla-gorra de fieltro/plastilina, titular de 90 px en peso 300 que se "teclea" con conversión hiragana→kanji, y un único diagrama azul `#4285f4` con un kana gigante que cambia cada segundo. |
| **Stack** | HTML estático generado (`stalefish@0.1.0`), CSS propio 17.8 KB + sistema **Glue** de Google, JS vanilla 10.5 KB transferidos (46 KB en disco, compilado con Closure), sin framework ni librerías de animación; YouTube nocookie embed, GTM + gtag, Google Fonts, imágenes en `lh3.googleusercontent.com`. |
| **Tipografías** | `Google Sans` / `Google Sans Text` / `Product Sans` (solo latín y cifras) + **Noto Sans JP 300/400/700** (todo el kana/kanji; Google Sans no trae glifos japoneses). `font-feature-settings:"palt"` solo en el H1. |
| **Paleta (HEX)** | `#ffffff` fondo · `#202124` texto · `#5f6368` secundario · `#1a73e8` acción · `#185abc` hover · `#4285f4` diagrama · `#1967d2` banda de descarga · `#f1f1f1` banda de specs · `#f8f9fa` footer · `#dadce0` hairlines. |
| **Firma de movimiento** | Typewriter de 16 pasos (200/500/1000 ms) que escribe "にゅうりょくは → 入力は → 入力は、ぼうけんだ → 入力は、帽険だ。" con caret `steps(1)` y parpadeo de 100 ms entre dos fotos de la tecla por pulsación. |
| **Páginas analizadas** | `/caps/` (home); `/ime/-.-.html` (Morse) y `/ime/patapata/` (Patapata) solo como contexto histórico. No hay páginas interiores propias. |
| **Complejidad de réplica** | **2/5.** Técnicamente trivial (sin librerías, ~40 líneas de JS propio, CSS plano). Lo difícil no es el código sino los activos: dos fotos de producto alineadas pixel a pixel (levantada/presionada), una sesión de fotografía de "variantes" y el copy/juego de palabras. Réplica del front en medio día; réplica del "efecto" depende de producir las fotos. |

---

## 1. Concepto, dirección de arte y voz

**Concepto.** Vender un producto absurdo con la gramática exacta de un lanzamiento real: H1 corto, subtítulo, video, "cómo funciona", variantes, DIY/compra, tabla de especificaciones, descarga real, FAQ, footer. El chiste vive en los detalles (copy, tipografía, fotografía), nunca en decoración gráfica. El sitio es una landing de 8 833 px de alto (1440×900) y 7 705 px en móvil con una sola URL.

**Personalidad.** "Solemne con material absurdo". Forma corporativa (blanco, Google Sans, componentes Glue sin personalización) contra contenido de fieltro y plastilina. No hay ilustración decorativa, gradientes, sombras de UI (salvo la del header y la elevación de botones), grano, modo oscuro ni texturas. Toda la personalidad está en fotografía y copy.

**Referencias estéticas.** (1) Google "Glue" (material 2018-2022, no Material You): header, footer, grid, botones, spacers. (2) Fotografía de producto de catálogo (Apple/Muji): objeto aislado a ~45°, fondo blanco continuo con la página, sombra de contacto suave a derecha-abajo. (3) Diagrama técnico tipo *blueprint*: línea blanca de 4 px sobre azul Google. (4) Editorial japonés: ruby (furigana) como recurso gráfico en un titular, `palt` en el display, párrafos cortados por frase.

**Qué lo hace memorable.**
1. **El hero se escribe solo como un IME.** Teclea hiragana "にゅうりょくは", lo "convierte" a "入力は", sigue con "ぼうけんだ" y lo convierte a "帽険だ。" (juego de palabras: 冒険 *bōken* "aventura" → 帽険, con 帽 *bō* "gorra"), mientras la tecla-gorra "se pulsa" en cada letra (`assets/js/7_static_index.min.js`, `sheet-intro.jpg`). **[C]**
2. **El dial azul** con un kana blanco gigante que cambia cada segundo mientras la gorra de línea gira de -90° a +90°: explica el producto ("gira la cabeza, elige la letra, pulsa") sin una palabra (`shots/desktop-scroll-04.jpg`, `probes/mechanism/_sheet-mech.jpg`).
3. **La foto de variantes**: ~30 gorras de fieltro/arcilla (chef, bruja, paja, birrete, béisbol, azafata, sombrero de copa) y teclas con letra grabada, en colores saturados sobre blanco (`shots/desktop-scroll-05.jpg`).
4. **Ruby en el H2 del overview**: "Wearable で Portable で Fashionable な Keyboard" con furigana que sustituye la sílaba final por **ボー** (ウェアラ**ボー**, ポータ**ボー**, ファッショナ**ボー**, キー**ボー**ド): el chiste "-ble → bō (帽)" resuelto con `<ruby><rt><b>` (`raw.html`; `outline-full.txt`; `shots/desktop-scroll-02.jpg`).

**Voz y copy.** Japonés (`lang="ja"`, sin versión inglesa ni hreflang). Tono de lanzamiento solemne y poético, frases cortas, sin exclamaciones salvo en el FAQ, jugando siempre con homófonos de "bō" (帽/冒/棒/ぼう). Citas (traducción mía):
- H1: «入力は、帽険だ。» [Escribir es una aventura-gorra.]
- Tagline: «あなたと一体となるキーボード、Gboard 帽バージョン。» [El teclado que se vuelve uno contigo.]
- H2: «ひとつの帽子、無限の可能性» [Un sombrero, infinitas posibilidades]; «いつも使うからこそおしゃれしたい» [Como lo usas siempre, quieres que sea elegante]; «あなただけの帽子型キーボードをつくる» [Fabrica tu propio teclado-gorra]; «帽ではなくボードの Gboard もあります» [También hay Gboard de tablero, no de gorra].
- Specs con humor seco: «キー荷重: 輪ゴムによる» [peso de tecla: por liga de goma]; «付属品: あごひも（CAPS LOCK）» [accesorio: barboquejo (CAPS LOCK)]; «ストローク深さ 2cm».
- FAQ: «前回も「ぼうバージョン」ではありませんでしたか？» → «帽子なだけに被ってしまいましたね！» [被る = "cubrir/ponerse" y "repetirse"]; «はっとするようなデバイスですね。» → «きぼうした通りの設計になりました。» (はっと ≈ "hat", きぼう ≈ "bō").
- CTAs: «この壁紙をダウンロードする» [Descargar este wallpaper], «GitHub で設計書を見る» [Ver el diseño en GitHub], «制作ガイドを見る» [Ver guía de fabricación].
- Longitud: párrafos de 1-3 frases, máx 640 px (≈ 34-36 caracteres CJK por línea a 18 px).

> **Regla para el skill:** haz que el producto falso se explique con la misma UI que usaría uno real; el humor va en el copy y en el detalle tipográfico, no en la decoración.

---

## 2. Arquitectura de información y navegación

**Tipo:** one-page estática de scroll vertical, sin SPA. El click a otra campaña es navegación completa (`motion.json → transition.spa:false`). Una sola URL `/caps/`. `extra/sitemap.xml` y `extra/robots.txt` devuelven la página 404 de Google, es decir **no existen** **[C]**.

**Mapa del sitio** (`outline-full.txt`, `links.json`, `raw.html`):
- `/caps/` (esta landing).
- "過去のバージョン" (footer, 11 enlaces, en orden): `archive.google.com/drumsetkeyboard/` (ドラムセット), `archive.google/ime/-.-.html` (モールス), `/ime/patapata/` (パタパタ), `/ime/m9/` (マジックハンド), `/ime/___o/` (ピロピロ), `/ime/furikku/` (物理フリック), `/ime/ooooo/` (プチプチ), `/tegaki/` (Gboard 物理手書き), `/---o/` (スプーン曲げ), `/yunomi/` (湯呑み), `/________________/` (Gboard 棒バージョン). Las URL son guiones/guiones bajos que imitan la forma del dispositivo (patrón de la serie).
- Descargas: Gboard Android (`play.google.com/store/apps/details?id=com.…`), Gboard iOS (`itunes.apple.com/app/gboard/id1091700242`), Google 日本語入力 (`google.co.jp/ime/`).
- Recursos: `github.com/google/mozc-devices/tree/master/mozc-caps` (botón DIY; el link del FAQ apunta a `/tree/master`), PDF `/caps/static/assets/gboard_caps_cardboard.pdf`, wallpaper en `lh3.googleusercontent.com/<id>=w{ancho}-h{alto}-n-rj`.
- Legales Google: Acerca de, Productos, Privacidad, Términos, Ayuda. Compartir: Twitter (`intent/tweet` con texto + url canonical + hashtag `Gboard帽バージョン`) y Facebook.

**Navegación.** **No hay menú.** El header es solo un lockup (logo Gboard + "Gboard 帽バージョン") con `href="#"`; `glue-header-no-drawer`, contenedor `--linkbar` vacío. Los `id` `#variation`, `#diy`, `#specs`, `#download`, `#faq` existen pero no hay ancla-índice que los use; overview, how-it-works y video no tienen id. La navegación es el propio scroll narrativo: Promesa → Video → Qué es → Cómo funciona → Variantes (+ wallpaper) → Hazlo tú → Specs → Descarga real → FAQ → Footer **[C]**.

**Jerarquía semántica.** 1 `h1` (vacío en el HTML del servidor, lo llena el JS), 7 `h2` (overview, how-it-works, variation, diy, specs, download, faq), 2 `h3` (tarjetas DIY), `dl` para specs y FAQ, `h3.glue-visually-hidden "リンク"` y `h4` en el footer. Landmarks: `header`, `main`, `footer`, `nav.glue-footer__site-links`.

**Footer en tres niveles:** (1) *upper*: "共有する" + iconos Twitter/Facebook; (2) *site-links* en 2 columnas ("ダウンロード", "過去のバージョン"), acordeones en móvil; (3) *global*: logo Google + 4 links + "ヘルプ" con icono.

---

## 3. Recorrido de la home, sección por sección

> Coordenadas = documento a 1440×900 (`outline-full.txt`). Padding vertical de sección `10vh` = 90 px. Alto total 8 833 px. Orden real: header → hero → video → overview → cómo funciona → variaciones → DIY → specs → descarga → FAQ → footer. (11 bloques.)

### 3.0 Header global (`header.glue-header`, y 0→64)
- **Captura:** `shots/desktop-hero.jpg`, `shots/desktop-hover-0-a/b.jpg`, `sheet-hover.jpg`, `probes/header-hover/_sheet-header.jpg`, `probes/desktop-states/*`.
- **Propósito:** identidad mínima (no navegación).
- **Contenido:** logo Gboard SVG 42×38 (`gstatic.com/images/branding/productlogos/gboard/v7/192px.svg`, pesa 57 785 B) + texto "Gboard 帽バージョン".
- **Layout:** barra blanca 1440×64, lockup alineado a la izquierda con 8 px de margen (el contenedor de logo llega a x=17), **no** limitado a los 1296 px del contenido (a 1920 el logo sigue en x≈20, `shots/desktop1920-top.jpg`). `a.glue-header__logo-link` 275×48, `padding:0 9px`, `border-radius:4px`.
- **Tipografía:** texto en `Product Sans` 22 px / 400 / line-height 21 px, color `#5f6368`; el `<a>` define Google Sans 500 16/24 con `letter-spacing:.25px` (`interactive.json`).
- **Color:** blanco; hover del lockup: color `#202124` y fondo `#f8f9fa` (confirmado en CSS y en `sheet-hover.jpg`: aparece una pastilla gris muy tenue de 4 px de radio).
- **Interacción:** transición `background-color .2s, box-shadow .2s, color .2s`. Foco: `outline 2px transparent` + fondo `#e8eaed`.
- **Animación:** al bajar más de 64 px se oculta; al subir reaparece fija en `top:0` con sombra Material (ver 8.2). En móvil hay dos barras (`--mobile` en flujo de 64 px y `--desktop.glue-header__drawer` fija con `max-width:400px`) (`mobile.json`).

### 3.1 Hero (`section.hero`, y 154→1030, alto 876)
- **Captura:** `shots/desktop-hero.jpg`, `shots/desktop1920-top.jpg`, `shots/mobile-hero.jpg`, `sheet-intro.jpg`, `probes/intro-timeline/_sheet-openclosed.jpg`.
- **Propósito:** declarar la promesa y mostrar el objeto; la propia animación es la demo del IME.
- **Contenido:** `h1.hero__heading` "入力は、帽険だ。" (vacío en el HTML, se rellena por JS), imagen de la tecla-gorra y 2 párrafos (lead: «誰かに思いを伝えるために筆を走らせ…文字入力は新しい世界と自分を知る冒険だ。»; tagline: «あなたと一体となるキーボード、Gboard 帽バージョン。»).
- **Layout:** columna centrada (`.hero{text-align:center}`). `h1` 130 px de alto (y 154→284, `margin-top:10vh`) → `div.hero__image-container` cuadrado `min(90vw,70vh)` = **630×630** a 1440×900 (x 405→1035, y 284→914; a 1920×1080 = 756 px; en móvil 371 px) → `div.hero__content` con dos `p.glue-body--large`, `max-width:640px`, `padding:0 1rem 1rem`. La imagen termina 14 px por debajo del pliegue a 900 px: el copy queda bajo el fold.
- **Tipografía:** H1 `font-size:min(12vw,10vh)` = **90 px** a 1440×900 (108 px a 1920×1080, estimación consistente con `shots/desktop1920-top.jpg`; 49.44 px = 12vw en móvil), **peso 300** (heredado de `body{font-weight:300}`, no lo fija el H1), `line-height:1.444` (129.96 px), `font-feature-settings:"palt"`, color `#202124`. Cuerpo 18/28 px (peso 400). Renderiza con Noto Sans JP 300 (hay 33 subsets 300 cargados en `hero.json → fonts`).
- **Color:** blanco, texto `#202124`. Tecla beige ~`#EFE4D2` con visera gris-taupe ~`#B0A79A` (estimación visual **[NV]**), kana y símbolo grabados en negro.
- **Medios:** dos `<picture>` apiladas con `position:absolute` (`img.hero__image--closed` primero, `--open` después, encima). Fuente 2492×2492 con `srcset` 1248w/2492w en webp y jpeg, `fetchpriority="high"`, `alt=""` (decorativas), atributos `width/height` presentes. No hay `sizes`: el navegador baja la de 2492w (≈378 KB cada una) para un elemento de 630 px (`network.json`). Las dos fotos difieren solo en borde y sombra: `--open` = tecla levantada (sombra más amplia), `--closed` = tecla presionada, un par de píxeles más abajo (`probes/intro-timeline/_crop-diff.png`).
- **Interacción:** nada clicable salvo el logo del header.
- **Animación:** typewriter del H1 (16 pasos, 4.6 s), parpadeo `visibility` de 100 ms de la foto `--open` por paso y caret `::after` parpadeante para siempre (ver 8.1).

### 3.2 Video (`div.content-section--video`, y 1030→1946, alto 916)
- **Captura:** `shots/desktop-scroll-01.jpg`, `-02.jpg`.
- **Propósito:** demostración del producto en video (pieza central, como en toda la serie).
- **Contenido:** iframe `youtube-nocookie.com/embed/6vib77CUxNM`, 1296×729, sin copy propio.
- **Layout:** `aspect-ratio:16/9; border-radius:1rem; width:100%` dentro de `.glue-page` (margen 72 px a ≥1024, contenedor máx. 1296 px).
- **Tipografía/color:** del player YouTube (Roboto, controles blancos sobre miniatura). El poster (`i.ytimg.com/.../maxresdefault.jpg`, 89 KB) es: fondo blanco, logo Gboard grande + "Gboard 帽バージョン" a la izquierda y la tecla-gorra gigante a la derecha (igual al `og:image`, `extra/og-image.jpg`).
- **Medios:** player estándar con título "Gboard 帽バージョン · Google Japan", botón rojo central, pill "Watch on YouTube", botón de enlace. Sin facade ni lazy: es el costo principal de la página (~1 MB entre `base.js` 586 KB, 231 KB y 162 KB).
- **Interacción/animación:** solo las del player.

### 3.3 Overview "Wearable で Portable で…" (`section.content-section--overview`, y 1946→3171, alto 1225)
- **Captura:** `shots/desktop-scroll-02.jpg`, `-03.jpg`, `sheet-scroll-a.jpg`.
- **Propósito:** presentar el producto como accesorio de moda.
- **Contenido:** `h2` con 4 `<ruby>` + «で で な», párrafo «いつも使うキーボードだからこそ、常におしゃれに持ち歩きたい…» + foto lifestyle de una mujer con una gorra blanca-tecla sobre la cabeza sosteniendo un Pixel (luz natural, fondo azul pálido desenfocado).
- **Layout:** centrado. H2 → 16 px → párrafo (640 px, 3 líneas, `margin-bottom` 24 px) → imagen 1296×864 (3:2, `border-radius:1rem`, y 2217→3081) → 90 px de padding.
- **Tipografía:** H2 `headline-3` Google Sans 400 **36/44 px**, `letter-spacing:-.25px`; `rt` 18 px (0.5em del H2) con `<b>` 700 en "ボー"; el ruby mide 45 px y la `rt` sobresale 22 px (H2 total 57 px). Móvil: 24/32 y `rt` 12 px.
- **Color:** `#202124` sobre blanco.
- **Medios:** `<picture>` webp + jpeg, fuente 2492×1661, `fetchpriority=auto`, alt descriptivo en japonés.
- **Interacción/animación:** ninguna.

### 3.4 Cómo funciona (`section.content-section--how-it-works`, y 3171→4159, alto 988)
- **Captura:** `shots/desktop-scroll-04.jpg`, `probes/mechanism/_sheet-mech.jpg`, `mobile-scroll-04/05.jpg`.
- **Propósito:** explicar el mecanismo en un diagrama vivo.
- **Contenido:** H2 «ひとつの帽子、無限の可能性»; párrafo con micro-tipografía "**A**<small>tama</small> **I**<small>nput</small>" (`span.smaller` = 0.7rem = 11.2 px: falsa versalita de "Atama Input"; atama = cabeza); y el diagrama.
- **Layout:** `div.mechanism` tarjeta **1296×640** (`display:grid; align-items:center`, `border-radius:1rem`, fondo `#4285f4`) con un `svg viewBox="0 0 1500 1500"`, `max-width:640px`, centrado (640×640 a desktop, 356×356 en móvil).
- **SVG (verificado en `raw.html`):** 2 círculos concéntricos r=600 y r=620 con **120 `<line>`** de ~20-40 px como escala graduada (transportador/brújula; no ~96), 13 `<path>` que dibujan la gorra-tecla vista desde arriba (cuadrado redondeado doble + visera con malla de tela) en 2 `<g>` anidados (`g.mechanism__keycap-container` > `g.mechanism__keycap`, ambos con `transform-origin="center"`), y un `<text class="mechanism__char" x="0" y="1500" font-size="750">`. Trazos `stroke:#fff; stroke-width:4; opacity:.8`; texto `fill:#fff; dominant-baseline:ideographic`. El kana ancla en la esquina inferior izquierda del viewBox, por eso se ve grande y desplazado a la izquierda-abajo; a 640 px de render equivale a ~320 px de alto (750 unidades × 640/1500).
- **Color:** blanco sobre `#4285f4` (3.56:1, aceptable solo por ser gráfico/texto enorme).
- **Animación:** cada 1000 ms elige un kana al azar (48) y gira la gorra; ver 8.3 y receta 14.3.

### 3.5 Variaciones + wallpaper (`#variation`, y 4159→5378, alto 1219)
- **Captura:** `shots/desktop-scroll-05.jpg`, `-06.jpg`.
- **Propósito:** mostrar variedad (moda) y ofrecer un regalo (wallpaper).
- **Contenido:** H2 «いつも使うからこそおしゃれしたい»; párrafo; imagen 1296×729 (alt «さまざまな形と色の帽子型キーボード»); segundo párrafo (wallpaper); botón primario «この壁紙をダウンロードする».
- **Layout:** centrado. La imagen es **una sola foto compuesta** (no una grid HTML): ~30 gorras y teclas dispersas con rotaciones libres, recortadas por el borde del contenedor (radio 16 px), sombra suave de contacto: sombrero de copa gris con pluma, gorro de chef, bruja morada, sombrero rosa, azafata turquesa, paja con cinta roja/azul, birrete negro, gorra de béisbol verde/amarilla, y teclas de color con letras A/B/G/H/M en blanco. HEX exactos: **[NV]**.
- **Botón:** `button.glue-button--high-emphasis.wallpaper-downloader`, 265×50, fondo `#1a73e8`, texto blanco, `border-radius:48px`, `padding:12px 24px`. Al click el JS lee `data-baseurl`, calcula `screen.width*devicePixelRatio` × `screen.height*devicePixelRatio`, arma `…=w{W}-h{H}-n-rj` y dispara un `<a download="gboard_caps_wallpaper_{W}x{H}.jpg">`.
- **Interacción:** hover → `#185abc` + sombra Material.

### 3.6 DIY (`#diy`, y 5378→6343, alto 965)
- **Captura:** `shots/desktop-scroll-06/07.jpg`.
- **Propósito:** convertir el chiste en proyecto maker (credibilidad + engagement).
- **Contenido:** H2 «あなただけの帽子型キーボードをつくる» + línea; dos tarjetas: «電子工作でつくる» (3D print + electrónica, botón «GitHub で設計書を見る») y «ダンボールでつくる» (cartón y tijeras, botón «制作ガイドを見る»).
- **Layout:** `glue-grid` de 12 col (49.33 px, gap 64 a ≥1440) con dos `glue-grid__col--span-6` (616 px, x=72 y x=752), `glue-text-left`. Cada tarjeta: foto 616×411 (3:2, radio 16, alt descriptivo, `w1232` = 2×) → `h3` headline-4 **28/36** (margen 16 arriba, 8 abajo) → párrafo 16/24 (`letter-spacing:.1px`) → botón *medium emphasis* (226×50 y 182×50).
- **Medios:** fotos "making-of" flat-lay a 45°, saturación alta, luz fría de estudio: mesa verde con caja azul de piezas y casco con electrónica; tapete de corte turquesa con pistola de silicona, tijeras rojas y regla.
- **Color/hover:** botón outlined: fondo `#fff`, borde 1 px `#5f6368`, texto `#1a73e8`; hover → fondo `#f6f9fe`, borde `#1a73e8`, texto `#174ea6` (sin sombra).

### 3.7 Especificaciones (`#specs`, y 6343→6963, alto 620)
- **Captura:** `shots/desktop-scroll-07/08.jpg`.
- **Propósito:** la ficha técnica seria con humor seco.
- **Contenido (12 pares):** センサー 6 軸慣性センサー; スイッチ 1 軸プッシュスイッチ; バッテリー 3.7V 120mAh; 充電 USB-C; サイズ フリーサイズ（ユニセックス）; キー数 1 | キー荷重 輪ゴムによる; ストローク深さ 2cm; インターフェイス Bluetooth; オプション UV カット; 付属品 あごひも（CAPS LOCK）; 色 ベージュ、ネイビー、その他いろいろ.
- **Layout:** banda **full-bleed** `#f1f1f1` (`.content-section--specs`, `padding:10vh 0`) con contenido dentro de `.glue-page.glue-text-start`: `h2` «仕様» + `glue-grid` de 2 `dl` de 6 columnas (616 px) y 6 pares cada uno. "Tabla sin tabla": sin bordes, zebra ni iconos; `dt` 700 16/24, `dd` 400 16/24; pares cada 60 px (24+24+12). Móvil: una sola columna de 12 pares.
- **Color:** `#202124` sobre `#f1f1f1` (14.25:1).

### 3.8 Descarga real (`#download`, y 6963→7459, alto 496)
- **Captura:** `shots/desktop-scroll-08.jpg`, `mobile-scroll-08/09.jpg`.
- **Propósito:** el único CTA comercial real; revela que hay un Gboard normal.
- **Contenido:** H2 blanco «帽ではなくボードの Gboard もあります», párrafo (Emoji Kitchen solo Android, voz y traducción) y dos badges: Google Play (`ja_badge_web_generic.png`, 40 KB) y App Store (`/caps/static/assets/appstore_ja.png`, 21 KB), 646×250 mostrados a 240×93 con radio 16 px (`ul.cta` > `li.cta__button{display:inline-block;width:240px}`).
- **Layout/color:** banda full-bleed **`#1967d2`**, texto blanco centrado (5.37:1). Es el único bloque de color sólido de la página (junto al diagrama `#4285f4`). Foco del badge: `a:focus{background:rgba(255,255,255,.2)}`. Analítica por `data-event-category="Download"`/`data-event-action`.

### 3.9 FAQ (`#faq`, y 7459→8067, alto 608)
- **Captura:** `shots/desktop-scroll-09.jpg`.
- **Contenido:** H2 «よくある質問» y 5 pares `dt/dd`: ¿hoy es 1 de octubre? / ¿qué día es? (101 teclas → 10/1) / ¿dónde se compra? (no hay venta; planos open source + guía de cartón) / ¿no hubo antes una versión "bō"? (broma con 被る) / "dispositivo que sorprende" (broma con はっと/きぼう).
- **Layout:** alineado a la izquierda, `dl` en `glue-grid__col--span-8` (843 px). `dt` 700, `dd` 400; los links (`公開`, `製作ガイド`, `ぼうバージョン` → `g.co/____`) en `#1a73e8` subrayados con `border-radius:4px`.

### 3.10 Footer Glue (`footer.glue-footer`, y 8067→8833, alto 766)
- **Captura:** `shots/desktop-scroll-10/11/12.jpg`, `probes/mobile/_sheet-mobile-0.jpg` (acordeones).
- **Layout:** fondo `#f8f9fa`, `border-top:1px solid #dadce0`, `padding-bottom:64px`. *Upper*: «共有する» (500 16/24) + 2 círculos sociales de **48×48** (`border-radius:50%`, fondo `#f8f9fa`, svg 24×24 `#202124`; los links llevan `title="Twitterで共有する"`; `transition:none`). *Site-links*: grid de 2 columnas de 628 px (gap 40): encabezado 500 `#202124` + lista de links Google Sans 500 16/24 `#5f6368` (hover `#202124`, foco fondo `#e8eaed`), pitch vertical 39 px; la columna de versiones pasadas tiene 11 enlaces. *Global*: logo Google 75×24, 4 links y «ヘルプ» con icono a la derecha, línea superior `#dadce0`.
- **Móvil:** las dos columnas pasan a acordeón (encabezado con `border-top:1px solid #dadce0; padding:24px 0`, chevron ⌄/⌃, línea base oscura de 2 px al abrir).

---

## 4. Layout, grid y espaciado

| Concepto | Valor | Evidencia |
|---|---|---|
| Contenedor `.glue-page` | `margin:0 28px` (<600) · `0 40px` (≥600) · `0 72px` (≥1024) · `0 auto; max-width:1296px` (≥1440) | `all.css` |
| Ancho útil | 1296 px a 1440 · 356 px a 412 (móvil) | `outline-full.txt`, `mobile.json` |
| Grid `.glue-grid` | 4 col (<600, gap 28) · **12 col** (≥600, gap 40) · gap 48 (≥1024) · **gap 64** (≥1440); columnas `minmax(5px,1fr)`; col = 49.33 px a 1440 | `all.css`, `hero.json → layout` |
| Spans usados | `span-6`+`span-6` (DIY, specs), `span-8` (FAQ) | `outline-full.txt` |
| Ancho de texto | `.content-section p{max-width:640px;margin:0 auto}` | `all.css` |
| Breakpoints propios | **600, 1024, 1440** (Glue) · (2200 y otros son del player YouTube) | `css-analysis.json → mediaQueries` |
| Padding de sección | `.content-section{padding:10vh 0}` = 90 px a 900 de alto (≈84 px en móvil, viewport 839) | `all.css` |
| Spacers Glue | 1=8, 2=16, 3=24, 4=36, 5=48 (60 ≥1024), 6=60 (80), 7=92 (120), 8=136 (180) | `all.css .glue-spacer-*` |
| Radios | `1rem` (16 px) en imágenes/video/diagrama/badges; 48 px botones (pill); 4 px links y lockup; 50 % iconos sociales | `all.css` |
| Header | 64 px alto | `outline-full.txt` |
| Ritmo vertical (1440×900) | header 64 → 90 aire → H1 130 → imagen 630 → texto 116 → 90+90 entre secciones; H2→párrafo 16 px; párrafo→media 24 px | `outline-full.txt` |

**Observaciones.**
- El espacio negativo es el protagonista: 640 px de texto en un canvas de 1296 deja ~45 % del ancho vacío a cada lado.
- Casi todo está centrado (hero, overview, how-it-works, variation, download); alineado a la izquierda solo en **DIY (tarjetas), Specs y FAQ** (secciones de datos).
- Las dos bandas full-bleed (specs gris `#f1f1f1`, descarga azul `#1967d2`) rompen el blanco; todo lo demás va en el contenedor de 1296 px.
- Unidades: `vh` gobierna el ritmo (padding 10vh, H1 `min(12vw,10vh)`, imagen `min(90vw,70vh)`): **la altura del viewport manda**, no el ancho. `rem` para radio y `.smaller`.
- Alturas reservadas: el H1 vacío no colapsa porque su `::after` es un `inline-block` de 1em de alto que crea la línea (130 px con `line-height:1.444`); la imagen tiene `width/height`: no hay layout shift.

---

## 5. Tipografía

**Familias** (`hero.json → fonts/base`, `css-analysis.json → fontFaces`, `raw.html`):
- Stack de texto: `"Google Sans Text", "Google Sans Japanese", "Noto Sans JP", Arial, Helvetica, sans-serif`.
- Stack de display (H2/H3/botones/footer links): `"Google Sans", "Google Sans Japanese", "Noto Sans JP", Arial…`.
- Lockup del header: `"Product Sans"` 22 px.
- Carga: Google Fonts CSS `Google+Sans+Text_old:400,500,700,400i,500i,700i | Google+Sans:400,500,700 | Google+Sans+Display:400 | Product+Sans:400` (`lang=en`) y `Noto+Sans+JP:wght@300;400;700` (`display=swap&lang=ja`). Roboto solo para YouTube. Noto Sans JP llega en **decenas de subsets `unicode-range`** (`fonts.gstatic.com/s/notosansjp/v57/…`; 33 cargados por peso en la sesión).
- **Google Sans no tiene glifos japoneses y "Google Sans Japanese" no aparece cargada**, así que **todo el kana/kanji se pinta con Noto Sans JP** (H1 en 300, H2 y cuerpo en 400, `dt` en 700). Google Sans/Text solo pinta latín, cifras y símbolos ("Wearable", "3.7V 120mAh", "GitHub"). **[C]** (CSS + 33 subsets 300 cargados, coherente con el H1 en Light).
- Base heredada: `body{font-size:1em; font-weight:300; line-height:1.444; overflow-wrap:break-word; color:#202124}` (reset Glue), de ahí el peso 300 del H1 y de textos sin clase.

**Escala tipográfica** (`hero.json`, `mobile.json`, `fluid-type.json`, `all.css`):

| Rol | Familia efectiva | Desktop 1440 | Móvil 412 | Line-height (d / m) | Letter-spacing | Peso | Color |
|---|---|---|---|---|---|---|---|
| H1 hero (`.hero__heading`) | Noto Sans JP | **90 px** = `min(12vw,10vh)` (108 px a 1920×1080) | **49.44 px** (12vw) | 129.96 / 71.39 | normal | **300** | `#202124` |
| Kana del dial (SVG) | Noto Sans JP | 750 u. (≈320 px render) | ≈178 px render | — | — | 400 | `#fff` |
| H2 `headline-3` | Google Sans + Noto | **36 px** (32 a 768; 24 a <600) | 24 px | 44 / 32 | -0.25 px (≥600) | 400 | `#202124` |
| H3 `headline-4` | idem | **28 px** (24 a 768) | 20 px | 36 / 28 | normal | 400 | `#202124` |
| Ruby `rt` | Google Sans | 18 px (0.5em) | 12 px | normal | -0.25 / normal | 400 (`b` 700) | `#202124` |
| Body large `p.glue-body--large` | Google Sans Text + Noto | 18 px | 18 px | 28 | normal | 400 | `#202124` (`#fff` en banda azul) |
| Body `p.glue-body` | idem | 16 px | 16 px | 24 | 0.1 px | 400 | `#202124` |
| `dt` | idem | 16 px | 16 px | 24 | normal | **700** | `#202124` |
| `dd` | idem | 16 px | 16 px | 24 | normal | 400 | `#202124` |
| Botón | Google Sans | 16 px | 16 px | 24 | **0.5 px** | **500** | `#fff` / `#1a73e8` |
| Lockup header | Product Sans | 22 px | 22 px (+0.25 px) | 21 | normal | 400 | `#5f6368` |
| Footer link | Google Sans | 16 px | 16 px | 24 | 0 | 500 | `#5f6368` |
| Footer heading | Google Sans Text | 16 px | 16 px | 24 | normal | 500 | `#202124` |
| `.smaller` | Google Sans Text | 11.2 px (0.7rem) | 11.2 px | 17.4 | normal | 400 | `#202124` |

**Tipografía fluida.** Casi no hay: son saltos por media query (H2 24→32→36, H3 20→24→28, body fijo 18/16). La única fluida es el H1 `min(12vw,10vh)`. `fluid-type.json` mide 90 px a 768/1024/1920 de ancho porque la captura mantuvo 900 de alto (10vh = 90); a 1920×1080 serían 108 px y a 412×839 = 49.44 px.

**Detalles japoneses.**
- `palt` (proporcional alterno) **solo en el H1**: aprieta kana y puntuación ("は、", "だ。") para que no parezca monoespaciado. El cuerpo no lo usa.
- **Cortes por frase:** los párrafos llevan **U+200B (zero-width space) insertado entre bunsetsu** ("誰かに​思いを​伝える​ために…") y estilos `word-break:keep-all; overflow-wrap:anywhere`. El navegador solo parte en esos puntos y nunca a mitad de palabra; es la técnica sin dependencias (alternativa moderna: BudouX o `word-break:auto-phrase`).
- Latín incrustado en prosa japonesa con espacio manual ("3D プリンター", "10 月 1 日", "A I 機構").
- **Ruby** (`<ruby><rt><b>`) como recurso gráfico de titular. Defecto real en móvil: el H2 se parte en 2 renglones y el ruby se desalinea ("Fashion/able", `shots/mobile-scroll-02.jpg`).
- Sin `text-wrap`, sin `font-variation-settings`, sin `writing-mode` vertical (los de css-analysis son de YouTube), sin `::selection` custom.
- Caret del titular: pseudo-elemento 2 px × 1em `#000`.

**Alternativas libres.**
- Google Sans/Text/Product Sans son propietarias (aquí con sufijo `_old`, no públicas). Equivalentes: **Google Sans Flex** (publicada por Google; verificar disponibilidad en fonts.google.com antes de recomendarla, **[P]**), o **DM Sans**, **Figtree**, **Albert Sans** para texto y **Outfit/Poppins 400** para el lockup.
- Japonés: **Noto Sans JP** (OFL, es la misma del original, pesos 300/400/700). Más editorial: **Zen Kaku Gothic New** o **BIZ UDPGothic**.
- Fallback: `system-ui, "Hiragino Sans", "Yu Gothic", sans-serif`.

---

## 6. Color, superficies y texturas

| HEX | Rol | Uso en el sitio | Evidencia |
|---|---|---|---|
| `#ffffff` | Fondo principal | body, header, hero, overview, variation, DIY, FAQ (~71 % de la altura) | `hero.json → base` |
| `#202124` | Texto primario | H1, H2, cuerpo, iconos sociales (1320 usos) | `hero.json → colors` |
| `#5f6368` | Texto secundario | lockup, links de footer, borde del botón outlined | `all.css` |
| `#1a73e8` | Azul de acción | botón primario, texto del botón outlined, links | `all.css` |
| `#185abc` | Hover/focus/active del primario | fondo de botón, anillo de foco | `all.css` |
| `#174ea6` | Texto en hover/active del outlined | | `all.css` |
| `#f6f9fe` / `#e4eefc` / `#e8f1fd` | Fondos hover / focus / active del outlined | | `all.css` |
| `rgba(26,115,232,.04/.12)` | Hover/focus de links de texto | | `all.css` |
| `#4285f4` | Azul de marca Google, fondo del diagrama | `.mechanism` | `all.css` |
| `#1967d2` | Azul profundo, banda de descarga | `.content-section--download` | `all.css` |
| `#f1f1f1` | Gris frío de la banda de specs | `.content-section--specs` | `all.css` |
| `#f8f9fa` | Fondo de footer, hover del lockup, fondo de iconos sociales, deshabilitado | | `all.css` |
| `#dadce0` | Hairlines del footer | | `all.css` |
| `#e8eaed` | Hover/focus de links e iconos de footer | | `all.css` |
| `#9aa0a6` | Texto deshabilitado (no visible en la página) | | `all.css` |
| `~#EFE4D2` / `~#B0A79A` | Tecla beige y visera taupe del hero (estimación visual) | **[NV]** | `shots/desktop-hero.jpg` |

**Proporciones.** Blanco ~71 %, azules (`#4285f4` diagrama + `#1967d2` descarga) ~12 %, gris `#f1f1f1` 7 %, footer `#f8f9fa` 9 %. Tres superficies (blanco / gris frío / azul profundo) y un único acento (azul Google). Sin modo oscuro (`colorScheme` vacío), sin gradientes, sin grano, sin `mix-blend-mode`, sin `backdrop-filter` propio (los `blur(16px)` son de YouTube), sin `::selection`, sin `theme-color`, scrollbar sin personalizar (las reglas son de YouTube). Sombras: solo la del header (`0 1px 2px 0 rgba(60,64,67,.3), 0 1px 3px 1px rgba(60,64,67,.15)`, Material elevación 1) y la elevación de botones; el resto son sombras horneadas en las fotos. Superficies de las fotos: fondo blanco puro continuo con la página (no hay caja visible).

**Contraste WCAG (calculado y verificado):**
- `#202124` sobre `#fff` = 16.1:1 (AAA); sobre `#f1f1f1` = 14.25:1; sobre `#f8f9fa` = 15.27:1.
- `#5f6368` sobre `#fff` = 6.05:1 (AA); sobre `#f8f9fa` = 5.74:1.
- `#fff` sobre `#1a73e8` (botón) = **4.51:1** (AA justo); sobre `#185abc` (hover) = 6.51:1; sobre `#1967d2` (banda) = 5.37:1.
- `#1a73e8` sobre `#fff` = 4.51:1; sobre `#f8f9fa` = 4.27:1 (falla AA para texto pequeño, no hay tal uso); sobre `#f6f9fe` = 4.27:1 (el texto del outlined en hover pasa a `#174ea6`, 7.43:1).
- `#fff` sobre `#4285f4` (kana gigante) = 3.56:1 (válido por tamaño).
- `#9aa0a6` sobre `#f8f9fa` = 2.5:1 (deshabilitado, no visible).

---

## 7. Imagen, iconografía, 3D y medios

- **Sin WebGL, canvas ni video propio** (`canvases:[]`, `videos:[]`, `webgl:null`, `models:[]`). Medio dinámico: iframe de YouTube y el SVG del dial.
- **Fotografía de producto** servida por Google Photos CDN (`lh3.googleusercontent.com/<id>=c-w2492-rw` webp / `-rj` jpeg; `=w2492-rw` sin recorte; `=w1232-rw` en DIY). `<picture>` con `source` webp primero y jpeg de respaldo; `srcset` 1248w/2492w sin `sizes`. Hero: PNG/JPEG 2492×2492 con tecla recortada y sombra horneada. Pesos medidos: hero 378 KB + 378 KB, overview 251 KB, variaciones 242 KB, DIY 86 y 128 KB.
- **Estrategia de carga:** `fetchpriority="high"` solo en las dos fotos del hero; el resto `auto`; **ningún `loading="lazy"`** (0 coincidencias en `raw.html`); todas con `width/height`.
- **Tratamiento:** fondo blanco puro, objeto a ~45°, sombra de contacto suave a derecha-abajo, sin grano ni filtro; contenido con `border-radius:1rem`; fotos lifestyle y maker con color saturado y poca profundidad de campo. `alt` descriptivo en japonés (hero `alt=""`).
- **Estados por foto, no por 3D:** `hero-closed`/`hero-open` (`extra/hero-closed.jpg`, `hero-open.jpg`, 1248×1248) son la misma tecla levantada vs presionada; el swap de 100 ms simula la pulsación.
- **Iconografía:** solo SVG del sistema: logo Gboard (multicolor, 57 KB, `192px.svg`), wordmark Google 75×24, iconos Twitter/Facebook 24×24 `fill:#202124`, icono de ayuda, `glue-icons.svg` (5.6 KB, sprite para chevrons del acordeón). Los botones no llevan iconos (`.glue-button svg{display:none}`).
- **SVG del dial:** ver 3.4 (120 ticks, 2 círculos, 13 paths, 1 `<text>`), todo en trazo blanco 4 px a 0.8 de opacidad.
- **Badges:** PNG 646×250 mostrados a 240×93 con radio 16 px.
- **Video:** YouTube nocookie sin facade.

---

## 8. Sistema de movimiento

Todo el movimiento propio cabe en: 1 array de 16 pasos, 1 `setInterval`, 1 `requestAnimationFrame`, 2 `@keyframes` (`blink`, `click`), una `transition` de `transform` y el comportamiento de header de Glue. No hay GSAP, Lenis, three.js, Motion, ScrollTrigger, IntersectionObserver ni `prefers-reduced-motion` en el código propio (`index.min.js`: 0 coincidencias de `IntersectionObserver` y de `reduced-motion`; las 10 apariciones de `prefers-reduced-motion` de `all.css` son todas `no-preference` del player de YouTube).

### 8.1 Preloader e intro (timeline)

**No hay preloader.** La página es visible de inmediato (header, H1 vacío con caret parpadeando, fotos). La "intro" es el typewriter del H1, que simula un IME japonés **[C]** (código decodificado de `assets/js/7_static_index.min.js`, `sheet-intro.jpg`, `probes/intro-timeline/_sheet-reload.jpg`).

**Disparo.** Un listener `load` en las dos fotos del hero (o arranque inmediato si ya están `complete` y con `naturalWidth>0`), con guardia `h>0` para no solapar secuencias. Hasta entonces el H1 está vacío y solo parpadea el caret (el pseudo-elemento reserva los 130 px de alto).

**Pasos (texto mostrado → ms que permanece):**

| # | Texto en el H1 | ms | t acumulado al mostrarse |
|---|---|---|---|
| 1-6 | に / にゅ / にゅう / にゅうり / にゅうりょ / にゅうりょく | 200 c/u | 0 → 1000 |
| 7 | にゅうりょくは | **500** | 1200 |
| 8 | 入力は (conversión a kanji) | 200 | 1700 |
| 9 | 入力は、 | **1000** | 1900 |
| 10-13 | 入力は、ぼ / ぼう / ぼうけ / ぼうけん | 200 c/u | 2900 → 3500 |
| 14 | 入力は、ぼうけんだ | **500** | 3700 |
| 15 | 入力は、帽険だ (conversión del chiste) | 200 | 4200 |
| 16 | 入力は、帽険だ。 (final) | 200 | 4400 |

Fin del array a los 4 600 ms (`h=0`); no se repite. Cada paso hace `textContent = paso` (reemplaza, no concatena). Frames de contraste: 0.4 s "にゅうりょくは", 1.0 s "入力は、ぼう", 1.8 s "入力は、ぼうけん", 2.8 s "入力は、ぼうけんだ|" y 4.2 s "入力は、帽険だ。" (la captura va ±300 ms; con carga real el primer paso entra cuando cargan las fotos).

**Sincronía con la tecla.** En cada paso: `open.style.visibility="hidden"` y a los **100 ms** `"visible"`. La foto `--open` (encima) se oculta 100 ms y se ve la `--closed` (presionada): "flicker de pulsación". `capIntro` registró 27 mutaciones de `visibility`. Caret: `h1::after`, `animation: blink 1s steps(1) 0s infinite` con `0%,100%{opacity:0} 50%{opacity:1}`: parpadea para siempre (visible en el frame de 11.5 s).

**Entrada del contenido.** Nada se anima al entrar: hero, imagen y párrafos están desde el primer frame. Móvil: misma secuencia (`mobile-intro-*`).

### 8.2 Scroll

- **Scroll nativo.** Sin Lenis/Locomotive (`lenisClass:false`, `locomotive:false`), sin `data-scroll`, pin-spacers, `scroll-snap`, `sticky` (0), parallax ni scrub. `scroll.json`: `tr: []` en los 12 pasos desktop y 13 móvil → nada se mueve con el scroll salvo el header. `html{scroll-behavior:auto}`.
- **Sin reveals** ni clases `is-inview`; el dial gira siempre, esté o no en pantalla.
- **Cambios de fondo por sección:** cortes duros entre bandas (blanco → `#f1f1f1` specs → `#1967d2` descarga → blanco FAQ → `#f8f9fa` footer), no animados.
- **Header que se esconde al bajar y reaparece al subir** (componente Glue, `hideOnScroll:true`; única lógica de scroll):
  - Listener `scroll` + `requestAnimationFrame` con flag anti-reentrada; dirección comparando `scrollY` con el valor anterior.
  - **Baja** y `scrollY > header.clientHeight (64)` → añade `.glue-header-is-wholly-scrolled` + `.glue-is-animating` y fija la barra (`position:fixed`, `top:0` tras 300 ms).
  - Efecto CSS: **`transform: translate3d(0,-140px,0)` solo a ≥1024 px para la barra desktop**; la barra `--mobile` lo aplica siempre y sube a `z-index:800` (`all.css`). Transición `transform .4s ease, background .3s ease, box-shadow .3s ease`.
  - **Sube** (cualquier delta distinto de 0) y no está a ≤50 px del fondo → quita la clase y añade `.glue-header--rewind-box-shadow` → sombra `0 1px 2px 0 rgba(60,64,67,.3), 0 1px 3px 1px rgba(60,64,67,.15)`. En `scrollY<=0` se retira la sombra.
  - Evidencia: `motion.json → capScroll` (clases añadidas 1 vez, `position:fixed`), `probes/header-hover/_sheet-header.jpg`, `probes/mobile/_sheet-mobile-0.jpg`.
- **Indicadores de progreso:** ninguno.

### 8.3 Reveals y animaciones de entrada

No existen reveals (sin split por línea/palabra/letra, clip-path, fades, contadores, stagger). Inventario completo de lo que se mueve:

| Elemento | Qué cambia | Duración / easing | Disparador |
|---|---|---|---|
| `h1.hero__heading` | `textContent` por pasos | 200/500/1000 ms | `load` de imágenes |
| `h1::after` (caret) | `opacity 0↔1` | `1s steps(1) infinite` | siempre |
| `img.hero__image--open` | `visibility` hidden→visible | 100 ms por paso | cada paso del typewriter |
| `g.mechanism__keycap-container` | `transform: rotate(-90…90deg)` | CSS `transition: transform .3s` (ease) | `setInterval` 1000 ms (22 mutaciones en la intro, 32 en scroll) |
| `text.mechanism__char` | cambia el kana, barrido | 300 ms lineal por `requestAnimationFrame` | cada 1000 ms |
| `g.mechanism__keycap` | `scale .9→.8→.9` (`@keyframes click`) | `.2s ease .2s 1` | clase `.waiting` al terminar el barrido |
| Header | `translate3d(0,-140px,0)` | .4 s ease | scroll hacia abajo |
| Acordeón del footer (móvil) | `height 0↔auto` | .2 s `ease-out` (cierra) / `ease-in` (abre); flecha .1 s | click |

**Línea de tiempo del dial (por cada tick de 1 s).** t=0: `rotate()` se escribe y arranca la transición CSS de 300 ms + el barrido del kana (300 ms lineal) y se quita `.waiting`. t=300: termina el barrido, se añade `.waiting`. t=500-700: squash de la keycap (0.9→0.8→0.9, 200 ms con 200 de delay). t=1000: siguiente tick. El kana de cada tick es `(índice + ceil(random*47)) % 48` (nunca repite el mismo); arranca en un índice aleatorio por carga (`floor(random*48)`). El barrido recorre los kana intermedios (`floor(a + (b-a)*e)`, con `max(0)` y `%48`) como un rodillo de slot; la rotación mapea el índice a ángulo `idx/47*180-90`, así que あ = -90° y ん = +90°. (El original no acota `e` a 1: en el último frame puede rebasar ligeramente el índice destino; mi receta lo acota.)

### 8.4 Hovers y micro-interacciones

Todo es el sistema Glue (Material), sin técnicas "creativas" (sin subrayados que crecen, texto que rueda ni botones magnéticos). Transiciones `background-color .2s, box-shadow .2s, color .2s` (easing por defecto `ease`) salvo indicación.

| Elemento | Reposo | Hover | Foco / active |
|---|---|---|---|
| Lockup del header (`a.glue-header__logo-link`) | color `#5f6368`, fondo transparente, radio 4 | color `#202124` + fondo `#f8f9fa` | foco: fondo `#e8eaed`, outline 2 px transparente |
| Botón primario (`--high-emphasis`) | bg `#1a73e8`, texto `#fff`, pill 48 px, `12px 24px`, Google Sans 500 16/24, ls .5 px | bg `#185abc` + `0 1px 2px 0 rgba(60,64,67,.3), 0 1px 3px 1px rgba(60,64,67,.15)` | `:active` sombra `0 1px 2px 0 …, 0 2px 6px 2px rgba(60,64,67,.15)`; `:focus` bg `#185abc`, borde `#fff` y aro `0 0 0 2px #185abc`, `transition:none` |
| Botón secundario (`--medium-emphasis`) | bg `#fff`, borde 1 px `#5f6368`, texto `#1a73e8` | bg `#f6f9fe`, borde `#1a73e8`, texto `#174ea6` (sin sombra) | `:focus` bg `#e4eefc` + aro 2 px `#1a73e8`; `:active` bg `#e8f1fd` |
| Link de texto (`a` global) | `#1a73e8`, subrayado, radio 4 | bg `rgba(26,115,232,.04)` | `:focus` bg `rgba(26,115,232,.12)` + aro 2 px |
| Badges Google Play / App Store | radio 16 | sin cambio visible (`probes/header-hover/hover-badge.jpg`) | `a:focus` bg `rgba(255,255,255,.2)` |
| Links del footer (`.glue-footer__link`) | `#5f6368`, 500 16/24 | texto `#202124` | foco bg `#e8eaed` |
| Iconos sociales | círculo 48 px, bg `#f8f9fa`, icono `#202124` | sin cambio visible; `transition:none` | foco: bg transparente |
| Acordeón de footer (móvil) | cerrado, chevron ⌄ | — (click) | abierto: línea base 2 px oscura, chevron ⌃, `height` animada .2 s |

El foco es siempre visible (aro de 2 px del color de acción), parte del carácter "serio de producto". Micro-interacción característica no-hover: el dial de kana (8.3).

### 8.5 Cursor

**Cursor nativo.** `motion.json → cursor.followers: []`; `cursor:pointer` en botones/links y `auto` en el resto. Las 10 reglas `cursor:none` de css-analysis son del player de YouTube (`ytp-*`). El sitio sustituye al cursor custom por el caret parpadeante del H1 como "firma" interactiva.

### 8.6 Transiciones de página

**No hay.** Los links a campañas hermanas son navegación completa del navegador (`spa:false`, sin History API, sin overlay ni persistencia de elementos). En la captura el click sobre "モールスバージョン" no llegó a navegar (`urlBefore == urlAfter`, los 7 frames `transition-0120ms…3500ms` muestran el footer inmóvil), por lo que el instante de la navegación real queda **no verificado**; los destinos sí se capturaron como páginas internas (ver 11) y son de otra época y plantilla, sin código de transición compartido. Confianza: confirmado para `/caps/`, probable para el comportamiento exacto del salto.

### 8.7 WebGL, 3D y shaders

**No aplica.** `canvases:[]`, `webgl:null`, `runtimeShaders:0` (`shaders-runtime.glsl` vacío), `models:[]`. El "3D" es fotografía de producto con swap de dos estados, más un SVG 2D. Si se quisiera con 3D real, el equivalente sería un modelo three.js con `scale.y` 0.92→1 en 100 ms, pero aquí es innecesario.

### 8.8 Tokens de easing y duración

Medidos en CSS/JS **propio**. Los `cubic-bezier` abundantes de `css-analysis.json` (`(0,0,.2,1)`, `(.4,0,1,1)`, `(.05,0,0,1)`, `(.4,0,.2,1)`) son del player de YouTube y **no son del sitio**.

| Token | Valor | Dónde |
|---|---|---|
| `--dur-micro` | 200 ms `ease` | botones, links, lockup (`background-color/box-shadow/color`) |
| `--dur-icon` | 100 ms | flecha del acordeón (`transition-duration:.1s`) |
| `--dur-accordion` | 200 ms (`ease-out` cierra, `ease-in` abre) | `height` del panel de footer |
| `--dur-header` | 400 ms `ease` (transform) · 300 ms `ease` (background, box-shadow) | `.glue-header-is-wholly-scrolled` |
| `--dur-drawer` | 350 ms abrir / 200 ms cerrar, `cubic-bezier(.24,1,.32,1)` | drawer Glue (no usado en esta página, pero presente en el CSS; único bezier de Glue) |
| `--dur-dial-rotate` | 300 ms `ease` | `.mechanism__keycap-container{transition:transform .3s}` |
| `--dur-kana-sweep` | 300 ms lineal | `requestAnimationFrame` |
| `--dur-keycap-click` | 200 ms, delay 200 ms, `scale .9→.8→.9` | `@keyframes click` |
| `--tick-dial` | 1000 ms | `setInterval` |
| `--tick-caret` | 1 s `steps(1)` | `@keyframes blink` |
| Typewriter | 200 ms paso base · 500 ms tras "は" y tras "だ" · 1000 ms tras "、" | array `h` |
| Pulsación | 100 ms `visibility:hidden` | `setTimeout` |

No hay stagger. Regla derivada: el ritmo lo da el "tempo de tecleo" (200 ms) con pausas largas colocadas en los límites de significado.

### 8.9 Sonido

**No aplica en `/caps/`:** sin `<audio>`, `AudioContext` ni medios en el flujo de la home (`network.media` solo contiene los `.ogg` de la campaña Morse). Dato de la serie: Morse (`/ime/-.-.html`, `33_morse_morse.js`) carga 8 `.ogg` (`keytone`, `letterend`, `erasing`, `errorinput`, `chime`, `harunoumi`, `cheer`, `applause`) vía `new Audio()` (HTMLAudio, no WebAudio) para el juego de práctica; el sonido solo aparece donde el producto ES el input.

---

## 9. Componentes (inventario y especificaciones)

1. **Header / lockup (`glue-header`)** — 64 px, logo 42×38, link 275×48 con `padding:0 9px`, `border-radius:4px`; Google Sans 500 16/24 `ls .25px` con span Product Sans 22 px `#5f6368`. Estados en 8.4. Comportamiento de esconder en 8.2. Sin menú ni drawer (`glue-header-no-drawer`).
2. **Hero tecla de dos fotos** — `.hero__image-container` `min(90vw,70vh)`, dos `<img>` `position:absolute;inset:0`, la `--open` encima; `visibility` conmutada por JS.
3. **Typewriter H1 con caret** — `h1.hero__heading` + `::after` (2×1em `#000`, `translateY(.1em)`, `blink 1s steps(1)`).
4. **Video embed** — `iframe` 16:9, radio 16, nocookie, sin facade.
5. **Titular ruby** — `h2.glue-headline--headline-3` con `<ruby>Wearable<rt>ウェアラ<b>ボー</b></rt></ruby>`; `rt` 0.5em.
6. **Imagen de contenido** — `.content-section img{border-radius:1rem}`; sin borde ni sombra; `<picture>` webp/jpeg.
7. **Diagrama `.mechanism`** — tarjeta 640 px de alto, radio 16, `#4285f4`, SVG centrado `max-width:640px` con dial animado.
8. **Botón primario** — ver 8.4; 265×50 (`min-height:48px; min-width:96px; max-width:380px; margin:8px 0`); doble aro de foco; modo `forced-colors` cubierto; `disabled`: fondo `#f8f9fa`, texto `#9aa0a6`, sin sombra.
9. **Botón secundario (outlined)** — 226×50 / 182×50, mismo molde, borde `#5f6368`.
10. **Wallpaper downloader** — botón primario con `data-baseurl`; genera la descarga según resolución real de pantalla.
11. **Definition lists** — `dl.glue-body.glue-grid__col--span-6|8`; `dt` 700, `dd` 400; sin bordes.
12. **Tarjeta DIY** — foto 3:2 + h3 + p + botón outlined, `span-6`.
13. **Badges de tienda** — `ul.cta > li.cta__button > a > img.cta__badge` (240×93, radio 16).
14. **Footer Glue** — social bar, grid de links, links globales; acordeones en móvil (`glue-expansion-panel`).
15. **Social links** — `.glue-social__link` 48×48, radio 50 %, `title` en japonés, `transition:none`.
16. **Banner de cookies Glue** — `cookienotificationbar.min.{css,js}` cargados (`data-glue-cookie-notification-bar-category="2B"`, `language="ja"`) pero no apareció en ninguna captura (probable segmentación por región) **[NV]**.

**No existen:** menú de navegación, tabs, sliders, marquee, contadores, toggles de sonido/idioma, newsletter o formularios, listados de proyectos, índice de secciones, indicador de scroll, cursor custom, preloader.

---

## 10. Responsive y móvil

Capturas: `sheet-mobile.jpg`, `shots/mobile-*`, `mobile.json` (viewport 412×839 en la emulación).

- **Márgenes** 28 px (contenido 356 px); grid de 4 columnas; `span-6` apilan (DIY: una tarjeta sobre otra con foto 356×237). Specs: los dos `dl` se apilan en una columna de 12 pares. FAQ: ancho completo.
- **Hero:** H1 49.44 px (12vw, una línea de ~348 px), imagen 371×371, párrafos con `padding:0 16px 16px`. Header móvil: barra `--mobile` de 64 px en flujo con hairline inferior; por debajo queda un hueco de 64 px (placeholder de la barra fija `--desktop`), visible como segunda línea a y≈128 en `mobile-hero.jpg` **[P]**.
- **Tipografía:** H2 24/32, H3 20/28, `rt` 12 px, body 18/28 y 16/24 sin cambio.
- **Defecto real:** el H2 ruby se parte en 2 renglones y el ruby se desalinea ("Fashion/able", `shots/mobile-scroll-02.jpg`); no es una decisión de diseño.
- **Video** 356×200; **diagrama** tarjeta cuadrada 356×356 con kana ≈178 px; **variaciones** 356 de ancho (misma composición, imagen más pequeña); **botones** conservan ≥48 px de alto y `max-width:380px`; **badges** se apilan (240×93 c/u).
- **Download:** H2 en 2 líneas; **footer:** acordeones "ダウンロード" y "過去のバージョン" (altura .2 s, chevron .1 s), links globales en 2 filas.
- **Header:** se oculta al bajar y reaparece al subir igual que en desktop (`probes/mobile/m-header-*.jpg`), pero con `translate3d(0,-140px,0)` incondicional.
- **Gestos:** ninguno propio. Mismo typewriter y mismo dial que en desktop (`mobile-intro-*`).
- **Breakpoints reales:** 600 y 1024 (tipografía, márgenes, gap), 1440 (contenedor fijo de 1296). Entre 1024 y 1440 el contenedor es fluido con 72 px de margen.
- **Alto de documento:** 7 705 px en móvil.

---

## 11. Páginas interiores

No hay páginas interiores propias. Las dos capturadas son **otras campañas de la serie**, de épocas anteriores, con CSS propio (`morse.css` 1.9 KB, `default.css`, `maia.css`); sirven como arqueología:

1. **Morse** (`/ime/-.-.html`, `shots/inner1-top.jpg`, `sheet-inner1.jpg`): estética Google ~2009, tabla centrada de ~770 px, Arial 13 px, links `#0000cc`, tabs con borde, tabla de código Morse con celdas `#cadef4`/`#e9f4fc` y encabezado verde `#448844`, botón azul "もっと便利な Google 日本語入力もあります" (`#5679a5`), video YouTube embebido, `morse.js` (19 KB) y 8 audios `.ogg`.
2. **Patapata** (`/ime/patapata/`, `shots/inner2-*`, `sheet-inner2.jpg`): plantilla "Maia" (~2012-2014): header blanco con logo + barra azul `#4173c9` con gradiente, hero con el aparato (blanco, flap-display con "あ", botón redondo) a la derecha, bloques alternos texto/imagen, tabla de specs con filas `#eee`, botón `maia-button` azul "今すぐ試してみる", tira tricolor Google en el pie, demo online "お試し版".

**Constantes de la serie (lo reutilizable):** (a) un producto absurdo fotografiado como objeto real; (b) video de YouTube como pieza central; (c) tabla de specs; (d) CTA a descargar el IME/Gboard real; (e) enlace cruzado al producto normal; (f) copy serio con chistes de detalle; (g) URL con forma del dispositivo (`___o`, `-.-.`, `---o`). La diferencia de `/caps/`: no hay demo online (el hero es la demo conceptual) y comparte el sistema Glue del resto de landings recientes de Google. No hay transición entre campañas.

---

## 12. Stack técnico y arquitectura front

| Tecnología | Evidencia | Confianza |
|---|---|---|
| Sitio estático generado (`stalefish@0.1.0`), HTML servido tal cual, sin framework | `raw.html` (`data-generated-by`), `hero.json → fw` todo `false`; `raw.html` ya trae el copy (salvo el H1) | confirmado |
| JS propio vanilla, compilado con Closure (clases `ea`, `fa`, `ja`, `X`…), sin dependencias; 10 477 B transferidos (46 132 B en disco; `7_static_index.min.js` y `22_static_index.min.js` son idénticos) | `network.json → scripts`, lectura del bundle | confirmado |
| **Glue** (design system web de Google): header, footer con acordeones, botones, social, spacers, grid | clases `glue-*`, JS (`glueHeaderDrawerOpen`, `glueExpansionPanelsToggleContent`, `hideOnScroll`) | confirmado |
| Typewriter a mano con `setTimeout` y array de 16 pasos | bundle propio (`const h=[["に",200],…]`) | confirmado |
| Dial de kana con `requestAnimationFrame` + `setInterval(1000)` | bundle propio (`class fa`, `function r`) | confirmado |
| CSS propio 17 818 B: `blink`, `click`, `transition: transform .3s`, layout (`.hero`, `.content-section`, `.mechanism`) | `network.json → all` (len), `all.css` | confirmado |
| Sin smooth scroll, GSAP, ScrollTrigger, SplitText, Motion, three.js, WebGL, shaders, router, IntersectionObserver | `scroll.json → info`, `hero.json`, `summary.json → runtimeShaders:0`, grep de `index.min.js` | confirmado |
| Video YouTube nocookie embebido | `iframe src=…youtube-nocookie.com/embed/6vib77CUxNM` | confirmado |
| Hosting: `archive.google` (`server: sffe`, `cache-control: no-cache, must-revalidate`, `last-modified: Wed, 29 Jan 2025`); CSP report-only con Trusted Types; COOP `same-origin` | `extra/headers-caps.txt` | confirmado |
| Imágenes en Google Photos CDN (`lh3.googleusercontent.com`, parámetros `=c-w2492-rw`, `=w1232-rw`) y assets en `gstatic.com` | `raw.html`, `network.json` | confirmado |
| Analítica: GTM `GTM-5S7Z96TR`, gtag `G-ZMNJJGGZND`, eventos `data-event-*` en los 2 badges | `raw.html`, `hero.json → special.dataAttrs` | confirmado |
| Banner de cookies Glue cargado pero no visible | `raw.html` (script con `data-glue-cookie-notification-bar-*`), ausencia en capturas | probable (región) |
| CMS | ninguno visible; copy horneado | probable |

**Falsos positivos descartados** (de `summary.json → libs`): **Barba.js** y **Lottie** (clases `ytLottieComponentHost` del player de YouTube); **WebAudio** (YouTube/GTM; la home no tiene audio); **jQuery, Contentful, WordPress** (regex en bundles de terceros; `fw.wordpress:false`); **pointer/mouse tracking, IntersectionObserver, matchMedia reduced-motion** (player de YouTube; `index.min.js` solo usa `matchMedia` para el breakpoint del header y no usa `IntersectionObserver`); `cursor:none`, `backdrop-filter:blur(16px)`, `mix-blend-mode` y `writing-mode:vertical-rl` de css-analysis (todo `ytp-*`); los `cubic-bezier` Material de css-analysis (YouTube; el único de Glue es `.24,1,.32,1`).

**Arquitectura front.** Un HTML de 48 KB con todo el copy; `index.min.css` + `index.min.js` con `cachebust`; el JS instancia por selector (`new ea` para el hero, `new fa` para el dial, `new X` para el header Glue, `new ja` para el wallpaper, paneles Glue para el footer). Cero estado global salvo timers.

---

## 13. Rendimiento, accesibilidad y SEO

**Rendimiento** (`network.json → perf`, entorno de captura con tracking y YouTube): DOMContentLoaded 5 316 ms, load 7 404 ms, 21 recursos y 1 577 KB transferidos (no representa la experiencia real). Propio: HTML 48 KB, CSS 17.8 KB, JS 10.5 KB, `glue-icons.svg` 5.6 KB, `appstore_ja.png` 21 KB. Peso dominante: fotos de producto (378 + 378 + 251 + 242 + 128 + 86 KB), YouTube (`base.js` 586 KB + 231 KB + 162 KB), GTM 138 KB + gtag 167 KB, cookie bar 28.5 KB, logo Gboard SVG de 57 KB para una imagen de 42×38. Fuentes: Noto Sans JP en subsets `unicode-range` (buena práctica para CJK). Oportunidades: `sizes` en el `srcset` (se baja 2492w para 630 px), `loading="lazy"` y facade para el iframe, optimizar el SVG del logo, sin `preload` de fuentes. Consola: solo `Unrecognized feature: 'web-share'` y `compute-pressure` del iframe de YouTube; `errors.json` vacío.

**Accesibilidad.** `lang="ja"`; landmarks `header/main/footer/nav`; foco visible de 2 px; `ruby` semántico; `alt` descriptivos (hero decorativo `alt=""`); targets ≥48 px (links del footer 24 px con margen); `forced-colors` cubierto en botones; `h3.glue-visually-hidden`; iconos sociales `aria-hidden` pero con `title` en el enlace. **Huecos:** sin skip-link; el H1 llega vacío y sin `aria-label`, así que un lector de pantalla y los crawlers sin JS ven un H1 vacío y la animación escribe texto que se anuncia paso a paso; sin `prefers-reduced-motion` (typewriter, caret, flicker de 100 ms y dial perpetuo no se detienen; los flashes son <3/s, bajo el umbral WCAG, pero es movimiento continuo). Contraste: ver sección 6 (primario 4.51:1, justo).

**SEO.** `title` «Gboard 帽バージョン»; `description` = tagline; Open Graph (`og:image` 2560 px, `og:type website`, `og:url` canonical `landing.google.co.jp/caps`); Twitter `summary_large_image` `@googlejapan`; `viewport-fit=cover`; favicon Google G (`.ico`, SVG y apple-touch-icon). Sin JSON-LD, sin `theme-color`, sin manifest, sin hreflang, sin sitemap ni robots. Riesgo: H1 vacío en el HTML del servidor (mitigado por `title` y `description` con el mismo texto).

---

## 14. Cómo replicarlo (receta paso a paso)

**Stack recomendado.** HTML + CSS + JS vanilla (o Astro/Eleventy si se quiere plantilla). Sin librerías de animación. Fuentes: Noto Sans JP (japonés) + una geométrica libre (DM Sans/Figtree). Si el sitio es en español, el efecto "IME" se puede replicar con cualquier autocorrección (typo → palabra correcta).

**Estructura de proyecto.**
```
/index.html
/static/index.css      (tokens + layout + componentes + @keyframes)
/static/index.js       (typewriter, dial, header, wallpaper)
/static/assets/        (hero-open.webp, hero-closed.webp, variantes.webp, diy-*.webp, badges)
```

**Orden de construcción.**
1. Tokens (sección 15), reset y tipografía (`body` 300, `line-height:1.444`, fuentes).
2. Header de 64 px (lockup) con estados hover/foco.
3. Hero: H1 con caret `::after`, contenedor `min(90vw,70vh)` con las dos fotos apiladas, 2 párrafos de 640 px.
4. Secciones centradas con `padding:10vh 0`, grid de 12 col, imágenes con radio 1rem, video 16:9.
5. Bandas full-bleed (specs gris, descarga azul) y `dl` para specs/FAQ.
6. Botones pill (alto y medio énfasis) con elevación.
7. Footer (3 niveles) con acordeones en móvil.
8. JS: typewriter + swap de tecla, dial, header hide/show, wallpaper downloader.
9. Añadir lo que el original omitió: `prefers-reduced-motion`, pausa del dial con `IntersectionObserver`, `aria-label` en el H1, `sizes`/`loading=lazy`, facade de YouTube.

**Snippets originales.**

**1. Typewriter "IME" (hiragana → kanji) con swap de tecla**
```html
<h1 class="ime" aria-label="入力は、帽険だ。"><span class="ime__text" aria-hidden="true"></span></h1>
<div class="key">
  <img class="key__img key__img--closed" src="closed.webp" alt="" width="1248" height="1248">
  <img class="key__img key__img--open"   src="open.webp"   alt="" width="1248" height="1248">
</div>
```
```css
.ime{font:300 min(12vw,10vh)/1.444 "Noto Sans JP",sans-serif;font-feature-settings:"palt";
     text-align:center;margin-top:10vh;color:#202124}
.ime::after{content:"";display:inline-block;width:2px;height:1em;background:#000;
     transform:translateY(.1em);animation:blink 1s steps(1) infinite}   /* también reserva la altura */
@keyframes blink{0%,100%{opacity:0}50%{opacity:1}}
.key{position:relative;width:min(90vw,70vh);height:min(90vw,70vh);margin:0 auto}
.key__img{position:absolute;inset:0;width:100%;height:100%}              /* --open va después: queda encima */
@media (prefers-reduced-motion:reduce){.ime::after{animation:none;opacity:1}}
```
```js
const steps=[["に",200],["にゅ",200],["にゅう",200],["にゅうり",200],["にゅうりょ",200],["にゅうりょく",200],
 ["にゅうりょくは",500],["入力は",200],["入力は、",1000],["入力は、ぼ",200],["入力は、ぼう",200],
 ["入力は、ぼうけ",200],["入力は、ぼうけん",200],["入力は、ぼうけんだ",500],["入力は、帽険だ",200],["入力は、帽険だ。",200]];
const out=document.querySelector(".ime__text"), open=document.querySelector(".key__img--open");
const press=()=>{open.style.visibility="hidden";setTimeout(()=>open.style.visibility="visible",100)};
if(matchMedia("(prefers-reduced-motion:reduce)").matches){out.textContent=steps.at(-1)[0]}
else{let i=0;(function tick(){if(i>=steps.length)return;out.textContent=steps[i][0];press();setTimeout(tick,steps[i++][1])})()}
```
Valores medidos: 200 ms por pulsación, 500 tras confirmar, 1000 tras la coma. Arranca cuando ambas fotos hayan cargado (`img.complete`).

**2. Dial de kana (SVG) con rotación y "clic"**
```css
.dial{background:#4285f4;border-radius:1rem;display:grid;align-items:center}
.dial svg{max-width:640px;margin:0 auto}
.dial :is(circle,line,path){stroke:#fff;stroke-width:4;opacity:.8;fill:none}
.dial__rot{transition:transform .3s}                       /* ease por defecto */
.dial__cap{transform:scale(.9)}
.dial__cap.waiting{animation:click .2s ease .2s 1}
.dial__char{fill:#fff;dominant-baseline:ideographic}
@keyframes click{0%,100%{transform:scale(.9)}50%{transform:scale(.8)}}
```
```js
const KANA="あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわゐゑをん";
const rot=document.querySelector(".dial__rot"), cap=document.querySelector(".dial__cap"), ch=document.querySelector(".dial__char");
let cur=Math.floor(Math.random()*48), timer;
function go(next){
  rot.style.transform=`rotate(${next/47*180-90}deg)`;               // あ=-90°, ん=+90°
  cap.classList.remove("waiting"); const t0=performance.now();
  (function f(t){const e=Math.min(1,(t-t0)/300);                    // barrido lineal 300 ms
    ch.textContent=KANA[Math.floor(cur+(next-cur)*e)%48]||"";
    e<1?requestAnimationFrame(f):(cur=next,cap.classList.add("waiting"))})(t0);
}
const start=()=>{go(cur);timer=setInterval(()=>go((cur+Math.ceil(Math.random()*47))%48),1000)};
new IntersectionObserver(([e])=>e.isIntersecting?(!timer&&start()):(clearInterval(timer),timer=null)).observe(document.querySelector(".dial"));
```
En el SVG: `<g class="dial__rot" transform-origin="center"><g class="dial__cap" transform-origin="center">…</g></g>` y `<text class="dial__char" x="0" y="1500" font-size="750">`. 120 ticks: genéralos con JS (`for i<120` en el círculo r=600→620) en lugar de pegarlos a mano.

**3. Header que se esconde al bajar y reaparece al subir**
```css
.bar{position:fixed;inset:0 0 auto;height:64px;background:#fff;
     transition:transform .4s ease,background .3s ease,box-shadow .3s ease}
.bar.is-hidden{transform:translate3d(0,-140px,0)}
.bar.has-shadow{box-shadow:0 1px 2px 0 rgba(60,64,67,.3),0 1px 3px 1px rgba(60,64,67,.15)}
```
```js
let last=0,busy=false;
addEventListener("scroll",()=>{if(busy)return;busy=true;requestAnimationFrame(()=>{
  const y=scrollY,down=y>last,nearEnd=document.documentElement.scrollHeight-y-innerHeight<=50;
  if(down&&y>bar.clientHeight)bar.classList.add("is-hidden");
  else if(!down&&!nearEnd&&y!==last)bar.classList.remove("is-hidden");
  bar.classList.toggle("has-shadow",y>0&&!bar.classList.contains("is-hidden")&&!down);
  last=y;busy=false})},{passive:true});
```

**4. Botón Google (pill con elevación)**
```css
.btn{font:500 16px/24px "Google Sans","DM Sans",sans-serif;letter-spacing:.5px;padding:12px 24px;min-height:48px;
  border:1px solid transparent;border-radius:48px;background:#1a73e8;color:#fff;
  transition:background-color .2s,box-shadow .2s,color .2s}
.btn:hover{background:#185abc;box-shadow:0 1px 2px 0 rgba(60,64,67,.3),0 1px 3px 1px rgba(60,64,67,.15)}
.btn:active{box-shadow:0 1px 2px 0 rgba(60,64,67,.3),0 2px 6px 2px rgba(60,64,67,.15)}
.btn:focus-visible{outline:2px solid transparent;background:#185abc;border-color:#fff;box-shadow:0 0 0 2px #185abc;transition:none}
.btn--outline{background:#fff;border-color:#5f6368;color:#1a73e8}
.btn--outline:hover{background:#f6f9fe;border-color:#1a73e8;color:#174ea6;box-shadow:none}
.btn--outline:active{background:#e8f1fd}
```

**5. Acordeón de footer con altura animada** (móvil)
```css
.panel{height:0;overflow:hidden;transition:height .2s ease-out}
.is-open>.panel{transition-timing-function:ease-in}
```
JS: medir `scrollHeight`, fijar `height:${h}px`, y en `transitionend` limpiar a `""` (o usar `interpolate-size:allow-keywords` en navegadores modernos).

**6. Ruby como recurso de titular y cortes por frase**
```html
<h2><ruby>Wearable<rt>ウェアラ<b>ボー</b></rt></ruby> で …</h2>
<p style="word-break:keep-all;overflow-wrap:anywhere">誰かに&#8203;思いを&#8203;伝える&#8203;ために…</p>
```
```css
rt{font-size:.5em}        /* 18 px sobre 36; 12 px sobre 24 */
rt b{font-weight:700}
```

**7. Wallpaper a la medida de la pantalla**
```js
btn.addEventListener("click",()=>{
  const w=Math.round(screen.width*devicePixelRatio),h=Math.round(screen.height*devicePixelRatio);
  const a=Object.assign(document.createElement("a"),{href:`${btn.dataset.baseurl}=w${w}-h${h}-n-rj`,
    target:"_blank",download:`wallpaper_${w}x${h}.jpg`});a.click();});
```

---

## 15. Design tokens

```css
:root{
  /* Colores medidos */
  --c-bg:#ffffff; --c-text:#202124; --c-text-2:#5f6368; --c-text-disabled:#9aa0a6;
  --c-action:#1a73e8; --c-action-hover:#185abc; --c-action-text-hover:#174ea6;
  --c-action-bg-hover:#f6f9fe; --c-action-bg-focus:#e4eefc; --c-action-bg-active:#e8f1fd;
  --c-link-hover-bg:rgba(26,115,232,.04); --c-link-focus-bg:rgba(26,115,232,.12);
  --c-diagram:#4285f4; --c-download:#1967d2; --c-specs:#f1f1f1;
  --c-surface:#f8f9fa; --c-hairline:#dadce0; --c-hover:#e8eaed; --c-on-dark:#ffffff;
  --c-key-body:#EFE4D2; --c-key-brim:#B0A79A;           /* estimación visual [NV] */

  /* Fuentes */
  --f-display:"Google Sans","Google Sans Japanese","Noto Sans JP",Arial,Helvetica,sans-serif;
  --f-text:"Google Sans Text","Google Sans Japanese","Noto Sans JP",Arial,Helvetica,sans-serif;
  --f-brand:"Product Sans","Google Sans",sans-serif;
  --f-jp:"Noto Sans JP","Hiragino Sans","Yu Gothic",sans-serif;
  --fw-light:300; --fw-regular:400; --fw-medium:500; --fw-bold:700;

  /* Escala tipográfica (desktop / móvil) */
  --fs-h1:min(12vw,10vh);            /* 90px a 1440x900; 49.44px a 412 */
  --lh-base:1.444;                   /* body */
  --fs-h2:2.25rem; --lh-h2:1.2222;   /* 36/44; 2rem/1.25 a ≥600; 1.5rem/1.3333 <600 */
  --fs-h3:1.75rem; --lh-h3:1.2857;   /* 28/36; 24/32 a ≥600; 20/28 <600 */
  --fs-body-lg:1.125rem; --lh-body-lg:1.5556;  /* 18/28 */
  --fs-body:1rem; --lh-body:1.5;               /* 16/24 */
  --fs-small:.7rem;                            /* "tama"/"nput" */
  --ls-h2:-.25px; --ls-btn:.5px; --ls-body:.1px;

  /* Espaciado (Glue) */
  --sp-1:8px; --sp-2:16px; --sp-3:24px; --sp-4:36px; --sp-5:48px; --sp-6:60px; --sp-7:92px; --sp-8:136px;
  --section-pad:10vh;
  --page-margin:28px;                /* 40 ≥600; 72 ≥1024; auto con max 1296 ≥1440 */
  --page-max:1296px; --text-max:640px;
  --grid-cols:12; --grid-gap:64px;   /* 28 móvil; 40 ≥600; 48 ≥1024 */
  --header-h:64px;

  /* Radios */
  --r-media:1rem; --r-btn:48px; --r-link:4px; --r-round:50%;

  /* Sombras */
  --sh-1:0 1px 2px 0 rgba(60,64,67,.3),0 1px 3px 1px rgba(60,64,67,.15);
  --sh-2:0 1px 2px 0 rgba(60,64,67,.3),0 2px 6px 2px rgba(60,64,67,.15);

  /* Easings y duraciones medidos */
  --ease-default:ease; --ease-steps:steps(1); --ease-drawer:cubic-bezier(.24,1,.32,1);
  --dur-micro:.2s; --dur-icon:.1s; --dur-accordion:.2s;
  --dur-header:.4s; --dur-header-bg:.3s;
  --dur-dial:.3s; --dur-kana-sweep:300ms; --dur-click:.2s; --dur-click-delay:.2s; --tick-dial:1000ms;
  --dur-caret:1s; --dur-key-press:100ms;
  --type-step:200ms; --type-confirm:500ms; --type-breath:1000ms;

  /* z-index (Glue) */
  --z-header-mobile:800;
}
```

---

## 16. Patrones reutilizables para skills

- `intro-boot-retro` — (adaptación) la "intro" es un typewriter de IME en el H1 que escribe, convierte y se detiene; en el sitio, hero de `/caps/`; se implementa con un array `[texto, ms]` y `setTimeout` encadenado, con pausas largas en los límites de significado.
- `reveal-letras-stagger` — (variante) texto que aparece por pasos reemplazando el contenido completo, no por letra animada; hero del sitio; `textContent` por paso + caret CSS `steps(1)`.
- `hero-tipografia-que-se-escribe-con-caret` — H1 gigante con caret parpadeante `::after` (2 px × 1em, `blink 1s steps(1)`) que además reserva la altura del titular vacío; hero; pseudo-elemento `inline-block`.
- `estados-por-foto-swap` — simular pulsación/estado alternando dos fotos reales apiladas (`visibility` 100 ms) en vez de 3D; hero (tecla levantada/presionada); dos `<img>` absolutas con la superior oculta por `setTimeout`.
- `dial-svg-rotatorio-vivo` — diagrama SVG con rotación (`transform` + `transition .3s`) y carácter gigante que cambia por `setInterval` y `requestAnimationFrame`, con "clic" `scale .9→.8→.9`; sección "cómo funciona"; JS de ~25 líneas.
- `header-auto-ocultable` — header que se esconde al bajar (`translate3d(0,-140px,0)` .4 s) y reaparece con sombra Material al subir; todo el sitio; `scroll`+`rAF`+clase.
- `texto-furigana-ruby-juego` — `<ruby><rt><b>` como recurso gráfico de titular para un chiste fonético; H2 del overview; `rt` 0.5em.
- `texto-japones-cortes-por-frase` — U+200B entre bunsetsu + `word-break:keep-all; overflow-wrap:anywhere`; todos los párrafos; relleno manual o BudouX.
- `tipografia-display-gigante` — (variante sobria) H1 `min(12vw,10vh)` en peso 300 con `palt`; hero; la altura del viewport limita el tamaño.
- `grid-editorial-columnas` — grid Glue de 12 col (gap 28/40/48/64) con spans 6+6 y 8; DIY, specs, FAQ; `display:grid` con `minmax(5px,1fr)`.
- `cambio-color-fondo-scroll` — (corte duro, sin animar) bandas full-bleed `#f1f1f1` y `#1967d2` entre el blanco; specs y descarga; `background` por sección.
- `specs-dl-sin-tabla` — ficha técnica con `dl/dt/dd` en 2 columnas sin bordes; sección specs; grid span-6 ×2.
- `boton-pill-material` — botón de 48 px con 3 niveles de énfasis, elevación en hover y doble aro de foco; CTAs; transición `.2s` de color/sombra.
- `descarga-a-medida-de-pantalla` — wallpaper cuya URL se arma con `screen.width*devicePixelRatio`; sección variaciones; `<a download>` creado por JS.
- `footer-acordeon-glue` — footer de 3 niveles con columnas que pasan a acordeón de altura animada (.2 s) en móvil; footer; `glue-expansion-panel`.
- `producto-falso-con-gramatica-real` — landing de producto absurdo con estructura de lanzamiento real (H1, video, mecanismo, variantes, DIY, specs, descarga real, FAQ con chistes); toda la página; el humor en copy y detalle, no en decoración.
- `video-embed-sin-facade` — iframe de YouTube nocookie 16:9 con radio 16 px; sección de video; mejora posible: facade.
- `lista-versiones-archivo` — footer con la serie de campañas pasadas como catálogo de enlaces; footer; lista de 11 links con URLs que imitan el dispositivo.
- `banner-cookies-custom` — (no visible) barra de cookies Glue cargada por script de gstatic; footer/body; probable segmentación por región.

---

## 17. Evidencia, verificación e incertidumbres

> **Evidencia cruda no incluida en el repo.** Los archivos citados en este análisis (`hero.json`, `motion.json`, `fluid-type.json`, `css-analysis.json`, `network.json`, `all.css`, `extra/*`, `shaders-*.glsl`, bundles de JS, etc.) provienen de la captura original y **no se distribuyen**. Solo se incluyen las capturas de pantalla en `referencias/capturas/google-caps/`: `shots/`, las hojas `sheet-*.jpg` y los sondeos/imágenes citados en `probes/` y `extra/` (misma ruta relativa que en el texto; un nombre sin directorio se busca en esas carpetas). Cualquier otra ruta es solo trazabilidad y no se puede abrir.

**Qué verifiqué y cómo (adversarial, más de 35 afirmaciones contrastadas contra evidencia cruda).**
1. Array del typewriter y tiempos: decodifiqué los escapes `\uXXXX` de `assets/js/7_static_index.min.js`; 16 pasos, suma 4 600 ms, último paso 200 ms. Confirmado.
2. Swap `--open`/`--closed`: `visibility:hidden` + `setTimeout(…,100)` sobre `a.g` (= `--open`). Confirmado (más `capIntro`: 27 mutaciones).
3. 48 kana (incluye ゐ ゑ), fórmula `rotate(b/47*180-90)`, barrido 300 ms, `setInterval` 1000, índice aleatorio `ceil(random*47)`. Confirmado.
4. `@keyframes click` (`scale .9→.8→.9`, `.2s ease .2s 1`), `blink` (`1s steps(1) infinite`, `0%,100%{0} 50%{1}`), `transition: transform .3s`: grep en `all.css`. Confirmado.
5. H1 `min(12vw,10vh)`, `margin-top:10vh`, `palt`, caret 2 px × 1em: `all.css`. Confirmado; peso 300 y `line-height:1.444` provienen de `body` (nuevo).
6. Tipografía medida: `hero.json → typo`/`mobile.json` (90/49.44 px; 36/44 vs 24/32; 28/36 vs 20/28; `rt` 18 vs 12; botones 16/24 ls .5 w500; `dt` 700). Confirmado.
7. Fuentes: `document.fonts` (Noto Sans JP 300/400/700 con 33 subsets cargados por peso; Google Sans Japanese ausente). Confirmado/probable para "todo el kana es Noto".
8. Paleta: `all.css` (`#4285f4`, `#1967d2`, `#f1f1f1`, `#f8f9fa`, `#dadce0`, `#e8eaed`, hover/active del outlined `#f6f9fe/#e4eefc/#e8f1fd`). Confirmado. Contrastes recalculados con fórmula WCAG: coinciden con A.
9. Librerías: 0 `IntersectionObserver` y 0 `reduced-motion` en `index.min.js`; las 10 `prefers-reduced-motion` de `all.css` son `no-preference` de YouTube. Falsos positivos de `summary.json` descartados. Confirmado.
10. Header: CSS `translate3d(0,-140px,0)` dentro de `@media (min-width:1024px)` para la barra desktop y sin media query para `--mobile`; transiciones `.4s/.3s`. Confirmado.
11. Easings: `cubic-bezier(.24,1,.32,1)` pertenece al drawer Glue (.35 s/.2 s); el resto de beziers son de YouTube. Confirmado.
12. SVG del dial: contado en `raw.html`: 120 `<line>`, 2 `<circle>`, 13 `<path>`, 2 `<g>`, `<text x=0 y=1500 font-size=750>`. Confirmado.
13. Estructura y coordenadas de las 11 secciones: `outline-full.txt`. Confirmado.
14. Anclas: solo `#variation/#diy/#specs/#download/#faq` existen. Confirmado.
15. Footer: 11 enlaces de versiones pasadas, el último es 棒 (no 帽). Confirmado en `raw.html`.
16. Imágenes: sin `loading="lazy"`, `fetchpriority="high"` solo en las dos del hero, `width/height` presentes, `srcset` sin `sizes`, pesos reales. Confirmado.
17. `sitemap.xml`/`robots.txt` = 404; cabeceras y CSP: `extra/`. Confirmado.
18. `canonical`, `stalefish@0.1.0`, `viewport-fit=cover`, OG/Twitter: `raw.html`. Confirmado.
19. Wallpaper: código de descarga y nombre de archivo; `data-baseurl`. Confirmado.
20. Social links: `transition:none` y `title` en japonés. Confirmado.
21. Hover del lockup: el diff de `motion.json` solo registra el color, pero CSS y `sheet-hover.jpg` confirman el fondo `#f8f9fa`. Confirmado.
22. Tamaños transferidos propios: `network.json → all` (CSS 17 818, JS 10 477, glue-icons 5 579, appstore 21 374, logo SVG 57 785). Confirmado.
23. Hero 1920×1080 ≈108 px: visto en `shots/desktop1920-top.jpg` (consistente con `min(230px,108px)`). Probable-alto.
24. Viewport móvil: `mobile.json` reporta 412×839. Confirmado.
25. Resolución de dudas de A: social `transition:none`; botón medio sin sombra en hover; `perf` y `transferKB` provienen del documento principal.

**Correcciones hechas a los borradores.**
- A decía que el hover del botón outlined añade "sombra de elevación": falso. El CSS da `background #f6f9fe`, borde `#1a73e8`, texto `#174ea6` y `box-shadow:none` (B tenía razón; unificado).
- A y B decían que el header se oculta con `-140px` en general: la regla desktop está dentro de `@media (min-width:1024px)`; la barra móvil la aplica siempre.
- A decía "~96 `<line>`" en el SVG: son **120** `<line>` (más 2 círculos y 13 paths).
- B atribuía la reserva de altura del H1 vacío al `line-height`: la causa es el `::after inline-block` de 1em (un bloque vacío colapsaría a 0).
- A y B no registraban que el peso 300 del H1 viene de `body{font-weight:300; line-height:1.444}`.
- B daba el último paso del snippet con 0 ms; el original es `["入力は、帽険だ。",200]` (corregido en la receta).
- B acotaba el barrido con `Math.min(1,e)`; el original no lo acota (puede rebasar un índice en el último frame); lo documento y lo dejo acotado en la receta.
- A decía que los links sociales no llevaban etiqueta ([NV]): llevan `title="Twitterで共有する"` (aria-hidden solo en el svg).
- A truncó el link de GitHub; el botón DIY apunta a `…/mozc-devices/tree/master/mozc-caps` (el del FAQ a `/tree/master`).
- A estimaba el kana del dial como "750 px"; es 750 unidades de viewBox (≈320 px renderizados en desktop, ≈178 px en móvil) y está anclado en `x=0,y=1500`.
- A no notaba que `srcset` sin `sizes` hace bajar la foto de 2492w para un elemento de 630 px (378 KB c/u) ni que el logo Gboard pesa 57 KB.
- B citaba "46 KB" y "10.5 KB" del JS como cifras distintas: ambos son correctos (disco vs transferido); unificado y confirmado que `7_` y `22_static_index.min.js` son idénticos.
- Ambos hablaban de "~40 líneas de JS": el bundle es el de Glue (46 KB) más ~40 líneas propias; la lógica propia es el hero (`ea`), el dial (`fa`), el wallpaper (`ja`) y la instanciación.
- Se añadió lo que faltaba: sección 11 más precisa, `viewport-fit=cover`, headers y CSP, cookie bar con `category="2B"`, línea de tiempo del dial (0/300/500-700/1000 ms), sombra de header con `:not(.glue-header-is-wholly-scrolled)`, `h3 visually-hidden` en footer, 12 pares de specs completos y los 11 enlaces de versiones pasadas.

**Lo que queda dudoso.**
- Agencia/estudio y fotógrafo (si los hubo): **[NV]**.
- HEX exactos de la tecla beige, visera y de las gorras de la foto de variantes (solo estimación visual): **[NV]**.
- Banner de cookies: cargado pero no renderizado en la captura; asumo segmentación regional: **[NV]**.
- Alto/hueco de la barra móvil y segunda hairline a y≈128: **[P]**.
- Disponibilidad pública de Google Sans Flex como alternativa libre: **[P]**, verificar antes de recomendarla.
- Comportamiento exacto del click de navegación a otra campaña (la captura no navegó): **[NV]** (sin impacto: no hay transiciones propias).
- `perf` (DCL 5.3 s, load 7.4 s) depende de la red de captura y del tracking de terceros; no es la experiencia real.
- Contenido exacto del poster/miniatura y estados internos del player de YouTube: de terceros, fuera de alcance.

**Fallos de captura.** `errors.json` vacío y 0 errores propios en consola (solo avisos de permisos del iframe de YouTube). El click de `transition` no produjo navegación (frames idénticos). El banner de cookies no apareció (no hubo que ocultarlo). `sheet-scroll-b.jpg` no existe porque el scroll cupo en una hoja (`sheet-scroll-a.jpg`, 12 pasos). Los pasos 10-12 del scroll desktop terminan todos en `y=7933` (final de página).
