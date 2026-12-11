# Homunculus Inc. — Análisis de diseño "del esqueleto a la piel"

> https://homunculus.jp/ · fecha de captura 2026-12-10 · categoría: experiencia-inmersiva (secundaria: agencia-estudio) · páginas analizadas: 1 URL (`/`) con 6 "estados/escenas" internas (gate, top, voz, inside, detalle ×3, contact) + el 404 propio · método: Chrome 157 headless con GPU real (Intel HD 620 vía Mesa, lenta), desktop 1440×900 y móvil Pixel 7 412×915 (viewport medido 412×839), lectura de `all.css`, del bundle `main.js` (formateado con prettier en `extra/main.pretty.js`), de los 39 shaders y de sondeos interactivos previos (`probes/`).

Convención de confianza: **[C]** confirmado en CSS/JS/DOM/captura · **[P]** probable (deducido) · **[NV]** no verificado. Ruta base de evidencia: `captures/homunculus/` (evidencia cruda no distribuida; solo capturas en `referencias/capturas/homunculus/`) (abreviada `cap/`; evidencia cruda no distribuida, solo capturas en `referencias/capturas/homunculus/`).

---

## 0. Ficha rápida

| Campo | Valor |
|---|---|
| **Qué es** | Sitio corporativo-portafolio de *homunculus Inc. (株式会社ホムンクルス)*, estudio de producción digital de Sendagaya/Shibuya, Tokio. No es una página con secciones: es una **app WebGL de pantalla única** (`body{overflow:hidden; height:100svh}`) donde una cabeza humana 3D "habla" ocho frases de manifiesto (JA/EN) y, con el botón `Inside`, se entra a una segunda escena 3D de membranas neuronales con tres "ventanas" de lectura (Who we are / What we made / Company profile) y un cierre `CONTACT US`. El DOM visible son ≈ 8 elementos de UI sobre un único `<canvas>`. [C] |
| **A quién va dirigido** | Clientes B2B (agencias y marcas japonesas: Citizen, Ricoh, Mitsubishi Motors, Liberty London, BRAVIS, Tao Tajima) y talento técnico/creativo. El objetivo es demostrar capacidad técnica (WebGL/GLSL/audio) *siendo* el portafolio; la conversión es un único CTA, `/ Contact`, que abre un overlay con correo y dirección. [C] |
| **Autor/estudio** | El propio estudio (autopromoción). El nombre alude a Paracelso y al homúnculo (ser artificial); lo dice una de las frases habladas (id `s7`, `Origin #1`). Código con nombres de dominio legibles (`_glMain`, `_topDom`, `_sound`…). [C] |
| **Categoría** | **experiencia-inmersiva** (WebGL a pantalla completa, sonido, personaje 3D interactivo). Secundaria: agencia-estudio. |
| **Firma visual** | Un rostro envejecido hiperrealista en blanco y negro que te sigue con la mirada y habla con ondas audio-reactivas, sobre `#111` con grano de película, glitch de barras horizontales y UI de 15 px casi invisible; títulos didone condensados como imágenes. |
| **Stack** | JS vanilla ES-module (un bundle de 784 KB, sin framework) · **three.js r168** (WebGL2, 39 shaders propios, ≈ 7 render targets + compositor) · **GSAP 3.15.0 core** (API legacy `Power2.easeOut`) · **Howler 2.2.3** + `AnalyserNode` · CSS a mano (`gl.css`) sobre `destyle.css 4.0.1` · Google Fonts · GA4. Sin Lenis, ScrollTrigger, SplitText, router ni CMS. [C] |
| **Tipografías** | **Google Sans** (variable 400..700, opsz 17..18; en uso solo 400, `"GRAD" 0`, ls .02em) para UI/EN · **Zen Old Mincho 600** (default de `body`, texto japonés de lectura) · **Noto Sans JP** (fallback JA de `.gsans-j`) · títulos grandes = imágenes `.webp` de una didone ultra-condensada (no es fuente web). [C] |
| **Paleta (HEX)** | `#111111` fondo · `#ffffff` texto/UI · `#e0e0e0` panel de lectura · `#000000` texto de panel y 3D · `#cccccc`/`#dddddd`/`#999999` secundarios · `#333333` pista de preloader · `#666666` hover de pill · `#555555` 404 · `#aaaaaa` placeholder de imagen · bordes `rgba(255,255,255,.15–.45)` · acento rojo solo en 3D (≈ `#e0242d`, [NV]). |
| **Firma de movimiento** | Física "pesada" de cabeza real (doble lerp 0.10 → 0.04 con compensación de framerate `_d`), entrada de 3–4.5 s (dolly de cámara 2190→790 + rotación −80°→0 + fade desde negro y desenfoque), transición de escena por lente polar con blobs rojo/verde (2 s), subrayados 1 px que entran/salen con `scaleX` (0.25–0.3 s `ease-out`) y un único reveal DOM por **máscara bitmap** (`cubic-bezier(.65,.03,.49,.95)`). Sonido central: bgm con crossfade de 2 s, tic de 1 s que sincroniza glifos, voz con FFT. |
| **Páginas analizadas** | `/` (no hay páginas interiores ni enlaces `<a>` internos; `links.json = []`, `summary.inner = []`). Estados: gate, top, voz, inside, detalle 1/2/3, contact; más el 404 propio (`raw` leído). |
| **Complejidad de réplica** | **5/5.** Pipeline de render con ≈ 7 render targets + compositor propio, rig de cabeza glTF con huesos y lip-sync, audio-reactividad, 39 shaders, scroll virtual proyectando items 3D, assets propios (modelo de cabeza, voz, música, títulos como arte). El DOM es trivial; lo difícil es el arte 3D, el audio y el "feeling" (lerps con compensación de framerate). Una réplica fiel sin esos assets es imposible; una réplica "inspirada" (cabeza o malla low-poly + shader display + gate) es un nivel 3. |

---

## 1. Concepto, dirección de arte y voz

**Concepto.** El sitio es un personaje, no un layout. El visitante entra a una "sala" negra donde una cabeza artificial (el *homúnculo*) lo mira, parpadea, gira siguiendo el mouse y —si se le pide— recita la filosofía del estudio mientras ondas de color deforman la imagen. Después se "entra" a su interior (membranas neuronales) donde viven los tres capítulos de contenido. La marca (estudio de WebGL/GLSL) se demuestra *siendo* la pieza. [C]

**Descripción oficial** (`cap/raw.html` → `meta description`, JA): "homunculus Inc. realiza producción y desarrollo de contenido interactivo y digital centrados en sitios web". Las palabras WebGL, GLSL, JavaScript, VR, Flash, 企画, デザイン, システム開発, 写真撮影 están en `meta keywords` (no en la description) [C]. `<title>`: "homunculus Inc. | 株式会社ホムンクルス". Titular de marca (solo imagen): `DIGITAL DESIGN & DEVELOPMENT`.

**Personalidad.** Inquietante, clínica, onírica; silenciosa hasta que habla. Bio-horror elegante: rostro envejecido fotorrealista, grano, membranas celulares, "espermas/cometas" grises con núcleo rojo en el cierre. Casi sin color: monocromo + rojo solo dentro del 3D. [C]

**Referencias estéticas.**
- Interfaz de laboratorio retro: etiquetas numeradas `Policy #2`, `Attitude #1` con `<sup>`, icono de onda sinusoidal animada, retícula-círculo como cursor.
- Editorial de moda: didone condensada ultracontrastada para los títulos (WHO WE ARE, CONTACT US), con baja saturación y grano.
- Minimalismo japonés de texto: párrafos en Zen Old Mincho sobre "hoja" `#e0e0e0` de 680 px.
- Glitch/data-moshing: barras horizontales grises (10–60 px de alto) y kana/kanji difusos que suben como "memoria" de la cabeza. (`sheet-postgate.jpg`)
- Fotogrametría/escaneo: malla wireframe blanca parpadeante en mejillas y "cicatrices" cian en el rostro (`shots/desktop1920-top.jpg`, `shots/mobile-scroll-03/05/08.jpg`).

**Qué lo hace memorable.**
1. La cabeza te mira (rotación de cuello con inercia), parpadea, y **habla con voz y subtítulo** (8 frases JA/EN).
2. Puerta `Enter / with Sound / without Sound`: el consentimiento de audio es parte del ritual de entrada.
3. Contraste brutal: UI de 14–18 px finísima vs. escenario 3D enorme; ≥ 70 % de la pantalla es negro.
4. Los títulos son piezas gráficas (imágenes) con aparición por máscara, no texto web.

**Voz y copy.** Bilingüe JA/EN. El idioma se decide por `navigator.language` (`"ja"` → japonés, cualquier otro → inglés) y se fuerza con `?hlang=ja|en` (`extra/main.pretty.js`, constructor de `_glMain`) [C]. Tono sobrio, humilde, declarativo, frases cortas en primera persona del plural. Líneas cortadas a mano con `<br>`/`.gl-brsp`. Ejemplos reales (cortos):
- Etiquetas de voz (EN/JA): `Policy #1–#3` / 指針, `Attitude #1–#3` / 姿勢, `Feature #1` / 特長, `Origin #1` / 由来 (orden de definición: s0 Policy#1, s1 Policy#2, s2 Policy#3, s3 Attitude#1, s4 Attitude#2, s5 Feature#1, s6 Attitude#3, s7 Origin#1).
- Subtítulo de s0: "We aim to create new experiences through the production of digital content."
- Subtítulo de s7: "…our admiration for Paracelsus's pursuit of creating something that did not yet exist."
- Titulares de ventana: `WHO WE ARE` (私たちについて), `WHAT WE MADE` (私たちがつくったもの), `COMPANY PROFILE`.
- CTAs: `Enter`, `with Sound`, `without Sound`, `Inside`, `Return`, `Contact`, `Close`, `View live`, `Sound`.
- Cierre: `CONTACT US` + 「お気軽にお問い合わせください」.

---

## 2. Arquitectura de información y navegación

**Tipo:** SPA de pantalla única / app WebGL con escenas internas, una sola URL `/`. Cero `<a>` de navegación interna (`cap/links.json = []`, `outline-full.txt` solo contiene `<button>`). La navegación son `onclick` inline hacia métodos de `window._glMain`: `_loading.startClick(true|false)`, `_sound.startVoice('sN')`, `_topDom.nextScene()` / `backScene()`, `_contact.open()`, `_sceneMng.closeDetail()`, `_sound.sSwitch()` [C]. No hay sitemap: `/sitemap.xml` y `/robots.txt` devuelven la página 404 del propio sitio [C] (`extra/sitemap.xml`, `extra/robots.txt`). El 404 es DOM mínimo (logo 80 px + "404 Not Found" 100 px `#555` + enlace "Top Page" con borde inferior 1 px).

**Máquina de estados** (`_glMain._sceneMng._status` ∈ `top`, `head`, `detail`):
```
[loading: barra]  ->  [Gate: Enter / without Sound]  --click-->  ESCENA 1 "top"
ESCENA 1 top  : cabeza 3D + 4 etiquetas de voz (de 8) + Inside + logo h. + /Contact + Sound
   ├─ click etiqueta ─> la cabeza "dice" una frase (voz + subtítulo + ondas)
   ├─ "/ Contact"    ─> overlay Contact (disponible en cualquier escena)
   └─ "Inside"       ─> ESCENA 2 "head" (membranas; scroll virtual)
        ├─ Título imagen "homunculus Inc. DIGITAL DESIGN & DEVELOPMENT"
        ├─ Item #001 WHO WE ARE      ─ flecha/click ─> detalle 1 (status "detail")
        ├─ Item #002 WHAT WE MADE    ─ flecha/click ─> detalle 2 (10 videos)
        ├─ Item #003 COMPANY PROFILE ─ flecha/click ─> detalle 3
        ├─ Logo-ring final "homunculus Inc."
        ├─ Footer "CONTACT US" ─ click ─> overlay Contact
        └─ "Return" o logo h. ─> vuelve a top
```
Verificado: al volver, `_status` = `"top"` y `.wList-page` `display:none` (`probes/p2b.out`, última eval).

**Navegación principal:** no existe navbar. Los "items de menú" son las **4 etiquetas de voz** sobre una línea horizontal a mitad de pantalla (en móvil, una cinta inferior que corre) y el botón circular `Inside`. **Secundaria:** logo `h.` (vuelve a top), `/ Contact`, `Sound` (mute). **Footer:** no existe en top; en Inside es el bloque `CONTACT US`. **Sin** menú hamburguesa, buscador, selector de idioma (automático/`?hlang=`), cookies ni formularios.

**Jerarquía de peso:** 1) rostro 3D, 2) botón `Inside`, 3) frases/subtítulo, 4) etiquetas `Policy/Attitude`, 5) `Contact`, 6) `Sound`.

**Datos externos:** 10 videos de casos en `cdn.homunculus.me/homunculusjp/*.mp4`, pósters `works/*.webp`, lista en `works/works.json` (id, title, vid, poster, url; solo 5 de 10 tienen URL "View live": BRAVIS, Citizen, 雲海出現NAVI, Tao Tajima, Liberty London; ver §3.9). Analítica: GA4 (`gtag/js`, ID visible en `raw.html`).

---

## 3. Recorrido de la home, sección por sección

> La home no tiene scroll de documento (`scrollHeight 900 = viewport`, `hero.json → base.doc`). Las "secciones" son estados de un mismo canvas. Coordenadas a 1440×900 salvo indicación.

### 3.1 Preloader — barra de carga
- **Captura:** `sheet-intro.jpg`, `shots/desktop-intro-00400ms…11500ms.jpg`.
- **Propósito:** descargar ≈ 13.7 MB (47 texturas, 39 shaders GLSL como `.js`, 5 GLB, audio) con feedback mínimo.
- **Contenido:** ningún texto; solo una barra. No hay contador ni scramble.
- **Layout:** `.loading` fixed a pantalla completa; `.loading-bg` `#111`; `.loading-bar` **100×14 px**, centrada (`top:50;left:50;translate(-50%,-50%)`), fondo `#333`, `opacity:0→1` en 0.3 s.
- **Color/tipografía:** `#333` pista, `#fff` relleno; sin radio.
- **Interacción/animación:** `.loading-barIn` (blanco, `transform-origin: top left`) hace `scaleX = pNum/5` en 0.5 s (ease default de GSAP) cada vez que se cumple un hito. Hitos con nombre en código: `parts` (texturas+shaders), `modedl` (cara), `voice` (Howl `load`), `crio` (modelo de partículas). El divisor es 5 pero solo hay 4 llamadas `setP(...)` en el código; el 5º hito se observa en runtime (probe `p1b.out → p:5`) y su origen no se localizó [P: algún call-site se ejecuta dos veces]. En la captura headless el primer bloque blanco aparece a los 8.5 s y ~40 % a los 11.5 s por la GPU lenta (load 5.5 s, 13.7 MB). Al llegar a 100 % se suma un `loadCheck`; con ≥ 2 (barra completa + `contentsStart`) se llama `showStart()`.
- Cuando acaba, la barra hace `opacity→0` (0.3 s, `display:none`) y `.loading-bg` `opacity 1→0` en **1.5 s `Power2.easeInOut`**, dejando ver el canvas.

### 3.2 Gate "Enter / without Sound"
- **Captura:** `probes/p1-face-voz/00-gate.jpg`, `01-gate-hover-enter.jpg`.
- **Propósito:** obtener el gesto de usuario que desbloquea el audio (política de autoplay) y dejar al visitante elegir sonido. Sin click, el sitio se queda parado aquí indefinidamente. [C]
- **Contenido (copy):** `homunculus Inc.` · `Enter` · `with Sound` · `without Sound`.
- **Layout:** `.loading-start` centrado en `top:51%; left:50%`; `display:none; opacity:0` hasta `showStart` (aparece con `opacity 0→1`, **1 s, delay 0.3, `Power2.easeInOut`**, y entonces `pointer-events:auto`).
  - Nombre `.loading-name` 20 px, `position:absolute; top:-26px; left:50%`, `pointer-events:none`.
  - Pill `.loading-start-actWrapp`: **200×50 px**, `border-radius:25px`, `border:2px solid rgba(255,255,255,.4)`, `margin-top:14px`, `overflow:hidden`; texto `Enter` 22 px, ls .02em.
  - `with Sound` `.loading-txt` 16 px, `margin-top:15px` (en el mismo bloque, bajo la pill).
  - `.loading-noSound` ("without Sound"): `bottom:20%` (`15%` ≤600 px), 15 px, color `#999`, subrayado 1 px `::after` (`bottom:-2px`).
- **Fondo:** detrás se ve el canvas con un **arco de anillo gigante** (≈ 750 px de diámetro, textura `s2thumRing.webp`, aditivo, alpha .3) rotando levemente, dentro de `startCov` (plano con ruido oscuro `noise*0.10`).
- **Interacción:**
  - Hover del *bloque* `.loading-start` (no solo de la pill): `.loading-start-actBg` (relleno `#fff`) pasa de `scale(1,0)` a `scale(1,1)` con `transform-origin: top left → bottom left` en **0.2 s ease-out** (el relleno "sube desde abajo" al entrar y "se va hacia abajo" al salir) y `.loading-start-act` pasa a `#000` en 0.2 s.
  - `without Sound`: el subrayado `scale(1,1)→(0,1)` con `origin: right top`, 0.25 s ease-out (se retira hacia la derecha).
  - Click Enter → `startClick(true)`; click without → `startClick(false)` (reproduce a volumen 0, ver §8.9).

### 3.3 Entrada post-gate (el "dolly" de 3–4.5 s)
- **Captura:** `sheet-postgate.jpg`, `shots/desktop-postgate-00250…07000ms.jpg`.
- **Propósito:** pasar de la nada negra a la cabeza con un movimiento cinematográfico que oculta el pop-in.
- **Qué se ve (frames):** 0.25 s arco tenue del anillo del gate desvaneciéndose; 0.7 y 1.3 s casi negro con solo la retícula-cursor de 20 px; **2.1 s** cabeza oscura iluminada desde la izquierda + logo/Inside/Sound; **3.2 s** cabeza ya iluminada, barras de glitch en todo el fondo y aparecen las 4 etiquetas; 4.8 s barras menos densas; 7 s reposo. Las etiquetas empiezan a aparecer hacia los 2.5–2.8 s según el código (el frame 2.1 s aún no las muestra). Los tiempos medidos en captura son ±300 ms; los del código son los reales (tabla en §8.1).
- **Interacción:** nada clickeable hasta que cada elemento termina su fade (`pointer-events:auto` en `onComplete`).

### 3.4 Escena 1 "Top": la cabeza
- **Captura:** `shots/desktop-hero.jpg` (no existe `desktop-hero-clean.jpg`), `probes/structure-desktop/d01-top.jpg`, `shots/desktop1920-top.jpg`, `sheet-mobile.jpg`.
- **Propósito:** presentar la marca como personaje y ofrecer 8 frases de manifiesto.
- **Contenido visible:** solo etiquetas, `Inside`, `h.`, `/ Contact`, `Sound`.
- **Layout (1440×900):**
  - Canvas `#gl-world` fixed 100 % × 100 %, fondo `#111`. Cabeza centrada de ≈ 470 px de ancho, calva, coronilla recortada por el borde superior, hombros hasta el borde inferior; luz dura desde derecha-arriba, mitad izquierda en sombra. Cabeza entre el 33 % y el 66 % horizontal.
  - **Línea `.top-navi`:** 1 px de alto, `top:50%`, ancho completo, gradiente `linear-gradient(to right, rgba(255,255,255,.3), rgba(255,255,255,0) 45%, rgba(255,255,255,0) 55%, rgba(255,255,255,.3) 100%)` (solo visible en extremos).
  - **4 etiquetas** (`button.top-navi-btn`): `left: calc(50vw − 26vw)`, `−38vw`, `+26vw`, `+38vw`, con `margin-left:-40px`; en 1440: x ≈ 306, 133, 1054, 1227 (`outline-hero.txt`), simétricas: dos a cada lado de la cabeza. Cada una = icono de onda 25×14 + texto 15 px + `<sup>#N</sup>` (10.5–11.25 px, `margin-left:3px`), `padding-left:32px`, `filter:drop-shadow(2px 2px 18px rgba(0,0,0,.9))`.
  - **Botón `Inside`:** 124×124 px (`.head-btnWrapp`), `bottom:12.5%`, `right: calc(50% − 380px)` → x 976–1100, y 664–788, sobre el hombro derecho.
  - **Logo + Contact:** `top:24px; left:24px` (`15px` ≤600), logo `h.` (círculo blanco con "h" negra y punto, `head_logo.webp` 57×51 a `scale(.95)`; `.86` en móvil) + `/ Contact` 15 px (`margin-left:14px`; `/` en `#ccc`, `Contact` en `#fff` con `margin-left:8px`).
  - **`Sound`:** `bottom:30px; left:24px` (`15px/15px` ≤800), 16 px (15 px ≤800).
  - **Subtítulo `.top-jimaku`:** centrado, `max-width:500px`, `bottom:30px`, `opacity:0` hasta que hay voz. Base 14 px `#ccc` (JA); variante EN `.top-jimaku-en` 15 px `#ddd`; ≤800 px `bottom:20px` 14 px; ≤600 px `bottom:25px`, 12 px (EN 13 px). `line-height:1.5em`.
  - **Retícula-cursor `.top-traceIn`:** 20×20, `2px solid rgba(255,255,255,.45)`; en reposo visible sobre la nariz (720,450). Oculta ≤1024 px o en no-PC.
- **Tipografía:** Google Sans 400 15 px (etiquetas desktop; 14 px en la cinta móvil), ls .3 px; `sup` 10.5–11.25 px.
- **Color:** blanco sobre `#111`; ver §6.
- **Medios:** `face.glb`, `eye.glb`, `tooth.glb`, `outline8.glb`, `crio.glb`; texturas `diffuse.webp`, `diffuseCol.webp`, `hitomi.png`, `face_mask.png`, `word0.webp`, `word_l0.webp`, `bgTile0..3.webp`… [C] (`network.json → models`).
- **Fondo (3 variantes que rotan cada ≈ 15 s, orden aleatorio):** glifos japoneses que suben (`word_*`), glifos con anillos (`wordL`) y 9 columnas de barras tipo glitch (`bgTile`). Ver §8.7.
- **Animación en reposo:** cuello sigue al mouse (doble lerp); modo idle con "miradas" aleatorias; parpadeo aleatorio cada 1–4 s; onda de las etiquetas `top-navi-waveAnim` 2 s linear infinito (`background-position 0→25px`); aro de `Inside` `head-btn-outerRot` 4 s linear infinito; cicatrices cian y wireframe aparecen al azar; grano animado. Hover: ver §8.4–8.5.

### 3.5 Estado "voz"
- **Captura:** `probes/sheet-p1b-voice.jpg`, `probes/p1b-face-voz/07-voice-*.jpg`, `08-voice-*.jpg`.
- **Propósito:** entregar el manifiesto hablado.
- **Contenido:** click en una etiqueta → `startVoice('sN')`: suena un trozo de `voice16.mp3` (sprite), las 4 etiquetas se desvanecen (opacity →0, 0.4 s, delay .2), aparece el subtítulo 1–3 líneas con temporización fija (p. ej. `t:[0,4.2]`, `[0,3.1,3.5]`), y al terminar las etiquetas regresan (0.4 s, delay .4) con un **nuevo set** de 4 de las 8 frases barajado (por eso en capturas distintas el orden cambia).
- **Visual:** el iris se enciende azul (`hitomi_red.png` aditivo, `opacity = min(1, .017·freq[20])`, rotación continua), ondas radiales con aberración cromática arco-iris a ambos lados de la cabeza (`wave_frg`), una **polilínea wireframe tipo osciloscopio** atravesando la línea media (`voiceLine`), boca animada con lip-sync fingido (4 visemas). Con `without Sound` el subtítulo igual aparece y las ondas se animan con un FFT sintético.

### 3.6 Overlay "Contact"
- **Captura:** `probes/structure-desktop/d06-contact-full.jpg`, `probes/sheet-p1b-contact.jpg`.
- **Propósito:** único CTA, disponible desde cualquier escena (`/ Contact` y el footer).
- **Layout:** `.contact-base` fixed full-screen; `.contact-bg` `#111` + `menu_bg.webp` `cover` (grano oscuro con viñeta); `.contact-set` centrado (`top:50%; left:50%; translate(-50%,-50%)`), alineado a la izquierda, ≈ 660 px de ancho (x 389–1051):
  1. Línea 16 px Zen Old Mincho: 「下記のメールアドレスより お問い合わせください」 (`.contact-notxt`, no seleccionable, line-height 1.4em).
  2. **Correo** `info@homunculus.jp` a **70 px** Google Sans (40 px ≤1200, 30 px ≤600), `margin: 10px 0 34px` (20/30 y 26/28 en los breakpoints), subrayado de **2 px** (`bottom:-3px`) siempre visible que se retira hacia la derecha al hover (`scale(1,1)→(0,1)`, `origin left→right`, 0.25 s ease-out). El `<a>` está vacío en `raw.html`; el JS inyecta `href="mailto:…"` y `innerHTML` (anti-spam) [C] (`sf.init`).
  3. Dirección JA 16 px/1.6em (株式会社ホムンクルス / 〒151-0051 東京都渋谷区千駄ヶ谷5-4-9 第20スカイビル 401).
  4. Enlaces `Map / Facebook / X / note` 17 px Google Sans, separadores `/` `#999` (16 px, margen 10 px), `margin-top:30px`; subrayado 1 px que entra izq→der al hover (0.3 s ease-out).
  - Cerrar `X`: 40×40 (`detail_close.webp`, X de trazo finísimo), `fixed; top:36px; right:36px` (32 px, 20/20 en ≤600), `transition: transform .3s` y `rotate(90deg)` al hover.
- **Animación de apertura:** `.contact-bg` `y:-100% → 0` en **0.5 s `Power2.easeInOut`** (cortina desde arriba); `.contact-base` `opacity 0→1` 0.2 s `Power2.easeOut`; `.contact-set` `top 47%→50%` + `opacity 0→1` en **0.8 s `Power2.easeOut`, delay 0.2**. Cierre: `opacity→0` 0.4 s `Power2.easeOut`.

### 3.7 Escena 2 "Inside": portada
- **Captura:** `probes/sheet-p2b-inside.jpg`, `structure-desktop/d09-s2-0.jpg`.
- **Propósito:** cambio de mundo (de rostro a interior) y título de marca.
- **Transición:** ver §8.6 (lente polar: la cara se "chupa" hacia un punto negro y emerge la nebulosa).
- **Contenido:** título-imagen `title.webp` (`title_sp.webp` en móvil): `homunculus Inc.` en serif minúscula pequeña (≈ 52 px de x-height) sobre `DIGITAL DESIGN &` y `DEVELOPMENT` en mayúsculas didone ultra-condensadas (~125 px de cap-height), en escalera hacia la derecha (línea 2 desplazada respecto a la 1, línea 3 más a la derecha); en 1440 el bloque ocupa x ≈ 172–1125, y ≈ 235–545. Con halo difuso (`title_blur.webp`, shader `s2Title`) y grano.
- **Botón `Return`:** sustituye a `Inside` (misma wrapper 124 px, animada a `bottom:42px; right:50px`, 1.4 s); círculo interior al 86 % (`border:2px rgba(255,255,255,.3)`, relleno `rgba(0,0,0,.25)`, texto 16 px) → ≈ x 1276–1380, y 744–848 (medido en captura, coincide con el cálculo).
- `Sound` queda atenuado (el wrapper baja a `opacity .4` si el sonido está off; en Inside el texto se ve gris).
- Fondo: **nebulosa neuronal** (filamentos blancos con halos cian/ámbar sobre negro) + 340 partículas aditivas + una línea oblicua de 1 px (`s2lineBottom.webp`, `s2lineDot`).

### 3.8 Items #001 / #002 / #003
- **Captura:** `probes/sheet-p2b-items.jpg`, `sheet-p2b-scroll.jpg`, `structure-desktop/d10…d12`.
- **Propósito:** índice de los tres capítulos como "órganos" que flotan en el interior.
- **Scroll:** capa `.wList-page` (ver §8.2): a 1440×900 la altura fantasma real es **6900 px** (probe `p2b.out → trgH`); `yp` 0→1 recorre título → #001 → #002 → #003 → logo → footer. Cada item sigue una trayectoria sinusoidal.
- **Cada item:** etiqueta `#001/#002/#003` en numerales old-style (≈ 20 px); título-imagen de 2 líneas (`WHO / WE ARE`, `WHAT / WE MADE`, `COMPANY / PROFILE`, `data_N_title.webp`, ~46 px de cap-height, solape ligero con el círculo); **miniatura circular** de ≈ 240–280 px [P, medido en captura] con video enmascarado (`data/1_video.mp4`: coral/naranja/azul "microorganismos" generativos; `2`: metal plateado; `3`: nebulosa azul-rosa), **dos anillos concéntricos** (`s2thumRing.webp`, el segundo a 1.22×, rotando +0.004 rad/frame) y un **botón-flecha** circular blanco ≈ 36 px a las 4 en punto (`thumArrow.webp`, shader `s2thumArrow`).
- **Hover:** el video se deforma con ondas y separación RGB solo donde pasó el mouse (estela en un RT de 512²) y `cursor:pointer`.
- **Click:** la cámara viaja al item (1.5 s `Power3.easeInOut`), la miniatura se vuelve un mosaico de puntos que invade toda la pantalla y entra la ventana de detalle (§3.9).

### 3.9 Ventanas de detalle (3 modales DOM)
- **Captura:** `probes/sheet-p2b-detail.jpg`, `structure-desktop/d17…d28`.
- **Propósito:** lectura (manifiesto, trabajos, datos de empresa).
- **Estructura común** (`.detail-outer > .detail-page`, fixed, `overflow-y:scroll` propio; fondo `.detail-bg rgba(0,0,0,.10)` sobre el canvas, que muestra el video ampliado con trama de puntos; botón `X` fijo arriba-derecha):
  - **Cabecera** `.detail-block-head`: `width:90%; max-width:680px; height:420px; max-height:440px` (≤1200: 80 %, `50vh`; ≤600: 90 %, `40vh`). Contiene el título-imagen (`title1-3.webp`) a **122.5 % del ancho** (≈ 833 px), `bottom:-2px`, centrado: sobresale ~76 px a cada lado y su base queda tapada por el panel (efecto de letras "enterradas").
  - **Panel** `.detail-cont`: `#e0e0e0`, texto `#000`, `min-height:100vh`, `padding-top:52px; padding-bottom:40px` (30/40 ≤600), ancho = bloque (680 px, x 380–1060; 80–90 % en pantallas menores).
  - Barra de acento `.detail-title-sBar` 40×5 px negra (`margin-left:40px`; 34×4 y 30 px en ≤600).
  - Subtítulo JA `.detail-title-s`: Zen Old Mincho 24 px/1.4em, ls −.06em, `margin: 15px 0 50px 40px` (22 px ≤600).
  - Texto JA `.detail-txt`: 22 px/1.6em, ls −.06em, `margin-left:40px; padding-right:40px` (18 px, 30 px en ≤600).
  - Texto EN `.detail-txt-en`: Google Sans 18 px/1.5em, `margin:60px 0 0 40px`, `width:60%` (16 px, 76 % en ≤600).
  - **Flecha lateral** `.detail-sideArrow`: texto rotado 90° "DIGITAL DESIGN & DEVELOPMENT", 15 px, `opacity:.75`, ls .004em, `left:calc(100% + 6px)` (oculta ≤600).
  - Pie: `Close` 18 px (16 ≤600) con subrayado negro 1 px (`bottom:-3px`) visible que se retira al hover (0.3 s), `margin-top:160px` (100 ≤600), centrado.
- **#1 WHO WE ARE:** manifiesto JA + EN (EN: "We are homunculus Inc, a digital production studio.").
- **#2 WHAT WE MADE:** intro JA/EN + **10 trabajos** apilados (`.detail-work-set`, `margin-top:80px`; cada `.detail-work` 94 % de ancho, `margin-bottom:40px`): BRAVIS, BiSH iS OVER!, Citizen / Light is Time, Ricoh Data Visualizer, 雲海出現NAVI, Ricoh Digital Contents, Tao Tajima, LIBERTY LONDON, HEARTLAND / Journey Around, 5572320 MASHUP MUSIC PLAYER (`extra/works.json`). Tarjeta 16:9 (`aspect-ratio:16/9`) con póster en `grayscale(90%)` + trama de puntos `work_patt.webp` a `opacity .6` + botón play 60×60 (`vidPlay.webp`); hover → color pleno y trama a 0 en **0.4 s ease-out**. Click en el play → el `<video controls muted preload=auto>` se reproduce. Debajo: título 16 px Zen Old Mincho (`width: calc(100% - 100px)`, 1.3em) y botón `View live` (pill `#000`, `padding 8px 16px`, `border-radius:20px`, 14 px `#fff`; hover `#666`, 0.2 s). 5 de 10 trabajos traen URL (BRAVIS, Citizen, 雲海出現NAVI, Tao Tajima, LIBERTY LONDON); en los otros el botón existe con `opacity:0; pointer-events:none` (`.detail-work-linkNo`).
- **#3 COMPANY PROFILE:** `homunculus Inc.` (24 px), dirección JA/EN, enlaces `Map / Facebook / X / note` (17 px, subrayado negro animado, separadores `/` 16 px), imagen `comp_img.webp` al 94 % (`margin-top:80px`, `background:#aaa`) con la animación `hue-anim` de **6 s** (`filter: hue-rotate(10deg) saturate(80%)` → `hue-rotate(-50deg) saturate(80%)` al 50 % → inicio, infinito).
- **Animación de apertura:** el título entra con `mask-image: detailMask.webp; mask-size 100% 0% → 100% 100%` + `opacity 0→1` en **0.55 s `cubic-bezier(.65,.03,.49,.95)`**; el panel con la misma curva en **0.8 s, delay 0.25 s**; la clase `*-mask-anim` se añade ~1 s después de mostrar la capa. El contenido interno sube (`y −80→0`, 1 s `Power2.easeOut`, delay 1.5). Ver §8.3.

### 3.10 Logo final
- **Captura:** `probes/sheet-p2b-items.jpg` (frame `11-logo`).
- Anillo de partículas con `homunculus Inc.` diminuto al centro (`line_logo.webp`, shaders `s2Logoparticle`, `s2thumLogo`) y varios anillos concéntricos finos. Es el "silencio" entre el último item y el footer.

### 3.11 Footer "CONTACT US"
- **Captura:** `probes/sheet-p2b-footer.jpg`, `structure-desktop/d12…d16`.
- **Propósito:** CTA de cierre.
- **Layout:** `.wFooter` fixed, **460 px** de ancho (70 % en ≤600), centrado (`top:50%; left:50%`), imagen `footer_contact.webp` (≈ 460×85 px, "CONTACT US" en didone); `.wFooterBar` barra blanca de **3 px** (`bottom:-8px`, subrayado/progreso) y `.wFooterSab` 「お気軽にお問い合わせください」 16 px centrado (`bottom:-44px`). `.wFooterRing`: círculo de `80vh` (720 px), `border:2px solid rgba(255,255,255,.3)`, `opacity:0→` visible.
- **Fondo 3D:** nube de **420 instancias** de `crio.glb` ("espermas/cometas" grises con cabeza roja), movidas por curl noise; al hover del footer el flujo se agita (`flowStrength 7×0.385 → 0.385` en 3 s `Power2.easeOut`) y se agrupan alrededor del cursor. La nebulosa baja de `uAlpha` 0.3 a 0.1 (1 s).
- **Click:** abre el overlay Contact (§3.6).

### 3.12 404 propio
- `.nf404-t` centrado: logo 80 px (60 px ≤800), `404 Not Found` 100 px `#555` (40 px ≤800), enlace "Top Page" 20 px con `border-bottom:1px solid #fff`, `padding-bottom:4px`, `margin-top:20px`. Es el contenido de `/robots.txt` y `/sitemap.xml` (todas las rutas desconocidas). [C]

---

## 4. Layout, grid y espaciado

No hay CSS grid ni `gap` (`css-analysis → gridTemplates {}, gaps {}, clampExamples []`); todo es **posicionamiento absoluto/fijo** relativo al viewport y un único contenedor de lectura de 680 px. Reset: `destyle.css v4.0.1` (box-sizing border-box). **No hay `z-index` declarado** (0 en `gl.css`): el apilado es por orden de DOM (canvas → `.gl-sand` → `.top-ui` → … → `.detail-outer` → `.contact-base`).

| Elemento | Regla medida | A 1440×900 |
|---|---|---|
| Márgenes del chrome | `left/top:24px`; cerrar `right/top:36px` | 24 / 36 px |
| Márgenes en móvil | `15px`; cerrar `20px` | 15 / 20 px |
| Etiquetas de voz | `left:calc(50vw ± 26vw / 38vw)` + `margin-left:-40px` | x ≈ 133, 306, 1054, 1227 |
| Botón Inside | 124 px, `bottom:12.5%`, `right:calc(50% − 380px)` | x 976, y 664 |
| Inside ≤800 px | 100 px, `bottom:10%`, `right:24px` | — |
| Subtítulo | `max-width:500px`, `bottom:30px` (20 ≤800, 25 ≤600) | y ≈ 848 |
| Panel de lectura | `width:90%; max-width:680px` | 680 px, x 380–1060 |
| Panel ≤1200 | `width:80%`; cabecera `50vh` | — |
| Cabecera de ventana | `height:420px; max-height:440px` | 420 px |
| Título en cabecera | `width:122.5%` | ≈ 833 px |
| Sangría interna | `margin-left:40px` (30 ≤600) | 40 px |
| Ancho útil del texto JA | 680 − 40 − 40 | 600 px |
| Texto EN | `width:60%` | ≈ 408 px |
| Tarjeta de trabajo | `width:94%`, `margin-bottom:40px` | ≈ 640×360 px |
| Footer | `width:460px` / `70%` | x 490–950 |

**Breakpoints reales** (`css-analysis → mediaQueries`): `1200px` (panel 80 %, correo 40 px), `1024px` (se oculta la retícula-cursor), `800px` (se oculta `.top-navi` y se muestra la cinta móvil; `Inside` 100 px; `Sound` `visibility:hidden`; 404 a 40 px), `600px` (14→13/12 px, `<br>` extra `.gl-brsp`/`.sp-br`, cabecera 40vh, cerrar 32 px, footer 70 %). Alto: `height:100vh; height:100svh`. Además hay un salto por **detección de dispositivo en JS** (§10): PC/TB/SP.

**Unidades** (`css-analysis → units`): `px` dominante; `vw` 13 usos (posición de etiquetas), `vh` 19 (anillo del footer `80vh`, `min-height:100vh`, `top:-22vh`), `svh` 2, `em` 39 (line-height 1.3–1.6, letter-spacing), **`rem` 0, `clamp()` 0**.

**Ritmo vertical dentro del panel:** sBar → 15 px → subtítulo → 50 px → texto JA → 60 px → texto EN → 80 px → lista de trabajos (40 px entre tarjetas) → 160 px → `Close`. En el resto, el espacio negativo (≥ 70 % de la pantalla negra) es protagonista.

---

## 5. Tipografía

**Familias** (CSS2 de Google Fonts, `display=swap`; `raw.html`):
1. **Google Sans** — `family=Google+Sans:ital,opsz,wght@0,17..18,400..700;1,17..18,400..700`; woff2 `…/googlesans/v77/4UaRrENHsxJlGDuGo1OIlJfC6l_24rlCK1Yo_Iq2vgCI.woff2` [C]. Clase `.gsans`: `font-weight:400; font-optical-sizing:auto; font-variation-settings:"GRAD" 0; letter-spacing:.02em`. UI, botones, subtítulos, EN, correo.
2. **Zen Old Mincho** (solo `wght@600`, `…/zenoldmincho/v14/tss3ApVaYytLwxTqcxfMyBveyb4vrWld-9I.woff2`) — `font-family` de `body` con `font-weight:600`. Texto JA de paneles, dirección, párrafo de contact, títulos de trabajo y también "Inside"/"Sound" cuando el elemento no lleva `.gsans`. `.detail-txt` y `.detail-txt-en` declaran `font-weight:normal`: como solo existe el peso 600 cargado, el navegador usa esa misma cara (sin negrita sintética; **corrección** respecto al borrador que hablaba de "400 sintético").
3. **Noto Sans JP** (variable 100..900, subsets `.93` y `.109`) como fallback de `.gsans-j` (`"Google Sans","Noto Sans JP",sans-serif`): etiquetas de voz y subtítulos.

**Títulos grandes: NO son fuente.** Son imágenes `.webp` (`title.webp`, `title1-3.webp`, `footer_contact.webp`, `data_N_title.webp`): didone ultra-condensada de alto contraste (trazos gruesos/finísimos, serifs largos, "A" con barra baja) [C]. `alt` es el único texto accesible (`alt="WHO WE ARE"`, `alt="CONTACT US"`). Identidad de la fuente: lettering a medida o comercial [NV]. (El borrador A afirmaba que "la 'o' de homunculus es un anillo": en `probes/sheet-p2b-inside.jpg` la línea `homunculus Inc.` se ve como serif minúscula normal; el anillo visto en el último frame es la capa animada de anillos del logo, no una letra. No confirmado.)

**Escala tipográfica medida** (`hero.json → typo`, `mobile.json → typo`, `gl.css`):

| Rol | Familia | Desktop 1440 | Móvil 412 | line-height | letter-spacing | peso |
|---|---|---|---|---|---|---|
| Botón `Inside` | Google Sans | 18 px (span 22 px) | 15 px | 25.2 px (1.4em) | .36 px | 400 |
| `Return` | Google Sans | 16 px (span 18 px) | 15 px | 1.3em | .02em | 400 |
| `Sound` | Google Sans | 16 px | 15 px (oculto ≤800) | 18.4 px | .32 px | 400 |
| Subtítulo EN | Google Sans/Noto JP | 15 px `#ddd` | 13 px (≤600) | 22.5 px (1.5em) | .3 px | 400 |
| Subtítulo JA | idem | 14 px `#ccc` | 12 px (≤600), 14 px (≤800) | 1.5em | .02em | 400 |
| Etiqueta de voz (`p`) | Google Sans | 15 px | 14 px (cinta) | 17.25 / 16.1 px | .3 / .28 px | 400 |
| `<sup>#N</sup>` | Google Sans | 11.25 / 10.5 px | 10.5 px | 0 | .3 / .28 px | 400 |
| `/ Contact` | Google Sans | 15 px | 14 px | 17.25 px | .3 px | 400 |
| Gate: nombre | Google Sans | 20 px | 20 px | normal | — | 400 |
| Gate: `Enter` | Google Sans | 22 px | 22 px | — | .02em | 400 |
| Gate: `with Sound` | Google Sans | 16 px | 16 px | — | — | 400 |
| Gate: `without Sound` | Google Sans | 15 px `#999` | 15 px | — | — | 400 |
| Correo (Contact) | Google Sans | 70 px (40 px ≤1200) | 30 px | normal | .02em | 400 |
| Párrafo contact JA | Zen Old Mincho | 16 px | 16 px | 1.4em | normal | 600 |
| Dirección contact | Zen Old Mincho | 16 px | 16 px | 1.6em | normal | 600 |
| Enlaces contact/empresa | Google Sans | 17 px | 17 px | — | .02em | 400 |
| Subtítulo de panel JA | Zen Old Mincho | 24 px | 22 px | 1.4em | −.06em | 600 |
| Texto de panel JA | Zen Old Mincho | 22 px | 18 px | 1.6em | −.06em | 600 |
| Texto de panel EN | Google Sans | 18 px | 16 px | 1.5em | .02em | 400 |
| Flecha lateral | Google Sans | 15 px | oculta | — | .004em | 400 |
| `Close` | Google Sans | 18 px | 16 px | — | .02em | 400 |
| Título de trabajo | Zen Old Mincho | 16 px | 16 px | 1.3em | normal | 600 |
| `View live` | Google Sans | 14 px | 14 px | — | — | 400 |
| Footer subtítulo | Zen Old Mincho | 16 px | 16 px | — | — | 600 |
| 404 | Zen Old Mincho | 100 px | 40 px | — | — | 600 |
| Títulos (imagen) | didone cond. | ≈ 125 px cap-height (hero), ≈ 46 px (items) | `title_sp.webp` | — | — | MAYÚSCULAS |

**Tipografía fluida:** no hay. `fluid-type.json`: `p` = 15 px/17.25 px a 768, 1024 y 1920; `html` 16 px siempre [C]. Todo son tamaños fijos con saltos a 600/800/1024/1200 px.

**Detalles:** mayúsculas solo en títulos-imagen; `letter-spacing` negativo (−.06em) en japonés de lectura para compactar kanas; +.02em en UI latina; `<sup>` numerados a 70 %; mezcla JA/EN siempre apilada (JA arriba en mincho, EN debajo en sans a menor tamaño y `width:60%`); sin `font-feature-settings`, `text-wrap` ni `writing-mode` (la flecha lateral usa `transform: rotate(90deg)` con `transform-origin: bottom left`).

**Alternativas gratuitas:** Google Sans ya es libre en Google Fonts (el sitio la carga de ahí); si no, **DM Sans** (opsz), **Plus Jakarta Sans** u **Outfit**. Zen Old Mincho → **Shippori Mincho** o **Noto Serif JP** (600). Didone condensada de títulos → **Bodoni Moda** o **Playfair Display** en mayúsculas con `transform:scaleX(.75)`, o **Gloock**; lo mejor es exportar el título como SVG/WebP como hace el sitio.

---

## 6. Color, superficies y texturas

**Paleta** (`hero.json → colors`, `gl.css`):

| HEX | Rol | Uso | Contraste |
|---|---|---|---|
| `#111111` | Fondo base (`body`, `#gl-world`, `.loading-bg`, `.contact-bg`, `setClearColor(0x111111)`) | ≈ 95 % del área fuera del 3D | — |
| `#ffffff` | Texto/UI primario, logo, líneas, relleno de la barra | 267 de 270 nodos de texto | 18.9 : 1 sobre `#111` (AAA) |
| `#dddddd` | Subtítulo EN | 1–2 nodos | ≈ 14.6 : 1 |
| `#cccccc` | Subtítulo JA, `/` de Contact | secundario | 11.8 : 1 (AAA) |
| `#999999` | `without Sound`, separadores del contacto | terciario | 6.6 : 1 (AA) |
| `#e0e0e0` | **Panel de lectura** de las ventanas | única superficie clara | `#000` sobre él: 15.9 : 1 (AAA) |
| `#000000` | Texto de panel, botón View live, negros del 3D, relleno `rgba(0,0,0,.2)` de Inside | — | — |
| `#333333` | Pista de la barra de carga | preloader | — |
| `#555555` | "404" | 404 | — |
| `#666666` | Hover de `View live` | botón | `#fff` sobre `#666`: 5.7 : 1 |
| `#aaaaaa` | Fondo de `comp_img` mientras carga | imagen | — |
| `rgba(255,255,255,.15/.25/.3/.4/.45)` | Bordes de anillos y botones circulares | UI | — |
| `rgba(0,0,0,.2/.25)` | Relleno de `Inside`/`Return` | UI | — |
| `rgba(255,255,255,.5)` | `::selection` | global | — |
| ≈ `#e0242d` [NV] | Núcleo rojo de los "cometas" del footer (shader/textura `crioTex`) | solo 3D | — |
| cian / ámbar / rosa (3D) | Halos de membranas, cicatrices, iris azul en voz | solo 3D | — |

**Cambios de superficie:** oscuro permanente; sin modo claro ni `prefers-color-scheme`; `theme-color` no definido. Única superficie clara = panel `#e0e0e0` (modal "hoja").

**Gradientes:** solo la línea `top-navi`. **Texturas:** `.gl-sand` = capa fija a pantalla completa con `sand.webp` en `repeat`, `opacity:.1`, **`mix-blend-mode:multiply`** (hay `overlay` y `color-burn` comentados), `backface-visibility:hidden`, y el JS cambia `background-position` a un offset aleatorio 1–40 px cada 2 frames (grano animado). `menu_bg.webp` (textura oscura con viñeta) para Contact. `backdrop-filter: blur(4px)` existe solo en `.top-btn-v` (no usado). **Filtros:** `drop-shadow(2px 2px 18px rgba(0,0,0,.9))` en etiquetas; `grayscale(90%)→0` en tarjetas; `hue-rotate` animado en `comp_img`.

**Riesgos de contraste:** etiquetas `#fff` 15 px sobre el 3D de luminancia variable (la cara clara puede solaparse), `Sound` atenuado a `opacity .4` en escena 2 (≈ `#777` efectivo, ≈ 4.3 : 1 sobre negro [P]).

---

## 7. Imagen, iconografía, 3D y medios

- **Escena 1:** modelo 3D de rostro masculino mayor, monocromo (`diffuse.webp` 1.7 MB + `diffuseCol.webp` como máscara de color), ojos y dientes separados (`eye.glb`, `tooth.glb`), `outline8.glb` (malla wireframe), fondo de glifos japoneses con desenfoque (DOF) y barras glitch. Rig por huesos (cuello, párpados, cejas, mejillas, boca).
- **Escena 2:** membranas/filamentos (shader de ruido fractal), partículas aditivas, miniaturas circulares con video (arte generativo/IA de microorganismos [P]), anillos, logo de partículas y nube `crio`.
- **Iconografía:** casi nula. Elementos 2D (webp/png): `head_logo.webp` (57×51), `top_navi_wave.webp` (25×14, sinusoide tileable), `top_go_ring.png` (anillo segmentado que gira), `detail_close.webp` (X finísima 40×40), `vidPlay.webp` (60×60), `work_patt.webp` (halftone), `thumArrow.webp`, `s2thumRing.webp`, `s2lineBottom*.webp`, `line_logo.webp`, `menu_bg.webp`, `sand.webp`, `detailMask.webp` (máscara de borde irregular). Estilo outline de 1–3 px; solo play y flecha son rellenos.
- **Video:** 3 mp4 locales (`data/1..3_video.mp4`, 2.6–4.0 MB, 480², `loop`, `muted`, `playbackRate 1.2`, `preload auto`) como texturas de las miniaturas, y 10 mp4 de casos en `cdn.homunculus.me` (**15–60 MB cada uno, ≈ 290 MB en total**; `<video preload="auto" controls muted>` creados al iniciar `tf.init()`). Corrección al borrador B: el rango es 15–60 MB (Tao Tajima 15.1 MB, 5572320 60.2 MB), no 14–58.
- **Formatos:** 63 imágenes en red (webp mayoritario, algunos png/jpg para texturas 3D), 5 GLB (face 503 KB sin Draco), 4 woff2.
- **Canvas:** 1 `<canvas>` (`data-engine="three.js r168"`) dentro de `#gl-world`, WebGL2, `antialias:false`, `alpha:false` según el código (el hook de `hero.json` reportó `alpha:true`; discrepancia sin resolver, ver §17).
- **Tratamiento:** todo en escala de grises + grano; color solo en ondas de voz, iris, cicatrices cian y miniaturas.

---

## 8. Sistema de movimiento

### 8.1 Preloader e intro (timeline)

| t (s desde el click) | Qué ocurre | Cómo |
|---|---|---|
| (antes) | Barra 5 pasos 20 %; al completar: bg `opacity→0` 1.5 s `Power2.easeInOut`; gate `opacity 0→1` 1 s, delay 0.3 | `nf.setP/showStart` |
| 0 | Gate desaparece (0.3 s); `body.removeChild(.loading)`; `bgm2` + `bgm_rev` `.play()`; arranca el tic de 1 s | `Zn.to(…,0.3,{opacity:0})`, `_sound.bgmPlay()` |
| 0 → 1.5 | `startCov` `alpha 1→0` y su anillo `scale 1→3` | `Power2.easeInOut` |
| 0 → 3 | **Dolly:** `cam.position.z` 2190 → 790 (`camZ+1400→camZ`) | 3 s `Power2.easeOut` |
| 0 → 3 | `root.rotation.x` −80° → 0 y `root.position.y` 150 → 0 | 3 s `Power2.easeOut` |
| 0 → 3.5 | `fColPow` 1.5 → 0 (sale desde negro) | 3.5 s `Power2.easeInOut` |
| 0 → 4.5 | `fBlurPow` 1.5 → 0 (de borroso a nítido) | 4.5 s `Power2.easeInOut` |
| 0.2 | Arranca el fondo de glifos/barras (`alpha 0→.8` en 3 s, delay 1) | `setTimeout` + GSAP |
| 1.5 → 3.0 | `.top-ui` `opacity 0→1` | delay 1.5, 1.5 s `Power2.easeOut` |
| 1.8 → 3.3 | `Inside`, logo `h.`, `Sound` `opacity 0→1` | delay 1.8, 1.5 s `Power2.easeOut` |
| 2.5 / 2.6 / 2.7 / 2.8 | 4 etiquetas de voz en cascada | `Zn.to(btn,1,{delay:2.4+0.1*(i+1),opacity:1})` (stagger 0.1 s, ease default) |

Duración total del "entrance": 3.2–4.5 s. No hay contador ni scramble. El final del preloader no es `window.load`: es el conteo de hitos propios + click del usuario. [C] (`extra/main.pretty.js`: `nf.startClick`, `Qm.firstShow`, display shader `firstShow`).

### 8.2 Scroll
- **La escena 1 no hace scroll** (`scroll.json`: 28 pasos desktop con `y:0` y `tr:[]`). Lo único que muta en la captura de "scroll" son `.top-traceIn` (cursor), la cinta móvil (1688 mutaciones de `transform`) y `.gl-sand` (843 mutaciones de `background-position`). Sin `is-inview`, sin Lenis (`lenisClass:false`), sin ScrollTrigger, sin snap, sin pin, sin `data-scroll`.
- **Único scroll del sitio: escena Inside, virtual y suavizado a mano** (clase `Km` en PC, `Zm` en móvil):
  1. Contenedor nativo secuestrado: `.wList-page{position:fixed; inset:0; overflow-y:scroll; overflow-x:hidden}` con hijo `.wScroll-trg` (altura fantasma; CSS por defecto 5720 px). La altura real se calcula en JS proyectando a pantalla el primer y último item 3D (`Am.onResize`): **6900 px a 1440×900** (`probes/p2b.out → trgH`). (El borrador A citaba 32 285 px; ese valor aparece en `dom.html` y `p2.out` leído antes de `onResize` y no es el estado estable.)
  2. Rueda: `wheel` con `preventDefault`, `_wheelY += deltaY` con clamp `[0, trg − page]`; cada frame `scrollTop = _wheelY` (salto directo, sin inercia en DOM). Sondeo: `wheel 600` → `wheelY 600`, `scrollTop 600`.
  3. Suavizado solo en WebGL: `_wScrollY = lerp(_wScrollY, scrollTop, 0.08·_d)`; `yp = _wScrollY/(trgH − viewportH)`. Medido: `wheelY 600 → yp 0.1`, `1200 → 0.2`, final `wScrollY 6003 → yp 1`.
  4. `_scrollDis = lerp(_scrollDis, Δ_wScrollY, 0.01·_d)` = velocidad suavizada que acelera nebulosa y partículas.
  5. Arrastre de la barra nativa: `mousedown/mouseup` ponen `isDown`; si está pulsado no se fuerza `scrollTop`. En dispositivos táctiles no se engancha la rueda.
  6. **Items en serpiente:** item `i` (0–5: título, 3 casos, logo, footer) en `y = −1200·i + _wScrollY + mouseY·80`, `x = sin(y·0.0013)·240 − mouseX·120`; visibles solo si `|y|<800` (fuera se pausa su video).
  7. **Móvil (`Zm`):** `overflow-y:hidden` y scroll por transform: `touchstart/move/end` propios; al soltar inercia `throwDis *= 0.975` por frame (velocidad inicial `2.2·Δy` si `4<|Δy|<200`), clamp `[−(trgH − innerHeight), 0]`, `Zn.set(trg,{y})`; sin inercia si `visualViewport.scale>1`.
  8. Las ventanas de detalle tienen su propio `overflow-y:scroll` con `wheel` interceptado (`_wheelY` + lerp 0.20 en JS).
- **Progreso:** no hay barra global; `wFooterBar` (3 px) solo existe en el footer.

### 8.3 Reveals y animaciones de entrada
No hay reveals por scroll; son transiciones de estado con GSAP sobre opacidades/uniforms:

| Elemento | from → to | Duración / ease / delay | Trigger |
|---|---|---|---|
| `.top-ui` | opacity 0→1 | 1.5 s `Power2.easeOut`, delay 1.5 | `startClick` |
| Inside, logo, Sound | opacity 0→1 | 1.5 s `Power2.easeOut`, delay 1.8 | idem |
| 4 etiquetas de voz | opacity 0→1 | 1 s, delay 2.5…2.8 | idem |
| Subtítulo `.top-jimaku` | opacity 0→1 | 0.4 s, delay 0.3; sale 0.3 s | voz |
| Línea n+1 del subtítulo | texto reemplazado (sin animación) tras `t[n]` s | temporizador GSAP vacío | voz |
| Etiquetas al empezar/terminar voz | →0 (0.4 s, delay .2) / →1 (0.4 s, delay .4) | ease default | voz |
| Cámara de cabeza a Inside | z 790→350, y 0→50 | 2 s `Power2.easeInOut` | Inside |
| `.wList-page` | opacity 0→1 | 1 s | Inside |
| Cámara escena 2 | z 3000→1000 | 2 s `Power2.easeOut`, delay 0.5 | Inside |
| `s2Display` | alpha 0→1 | 1.5 s `Power2.easeInOut`, delay 0.8 | Inside |
| Título de detalle | `mask-size 100% 0% → 100% 100%` + opacity | **0.55 s `cubic-bezier(.65,.03,.49,.95)`** | clase tras ~1 s |
| Cuerpo de detalle | idem | **0.8 s misma curva, delay 0.25 s** | idem |
| Contenido interno de detalle | y −80→0, opacity 0→1 | 1 s `Power2.easeOut`, delay 1.5 | showDetail |
| Capa de detalle | opacity 0→1 | 0.3 s `Power2.easeOut`, delay 1 | showDetail |
| Contact | ver §3.6 | 0.5 / 0.2 / 0.8 s | `/ Contact` |
| Fondo de glifos | alpha 0→.8 (words) / 0→.35 (rings, 2 s) / 0→.15 (tiles, 4 s) | 3 s / 2 s / 4 s, delay 1, `Power2.easeInOut` | `show()` |

**Técnica de máscara bitmap (único reveal DOM):** `mask-image:url(detailMask.webp); mask-repeat:no-repeat; mask-size:100% 0%` → al añadir la clase `100% 100%` con `transition`. Al ser la máscara una imagen con borde irregular, el wipe barre de arriba hacia abajo con un borde rasgado (`probes/sheet-p2b-detail.jpg`, frames 05-detail-02…05). Sin SplitText, letras/palabras sueltas, contadores ni líneas que se dibujan.

### 8.4 Hovers y micro-interacciones
Todos CSS salvo el círculo-cursor (JS) y los efectos WebGL:

| Elemento | Base | Hover | Técnica |
|---|---|---|---|
| Bloque Enter (gate) | borde 2 px `.4`, texto blanco | relleno blanco sube, texto `#000` | `.loading-start-actBg scale(1,0)→(1,1)`, origin `top left→bottom left`, 0.2 s ease-out |
| `without Sound` | subrayado 1 px `#999` | se retira a la derecha | `::after scale(1,1)→(0,1)`, 0.25 s ease-out |
| Etiquetas de voz | texto + onda animada | cursor crece a 80 px y se ancla | onda: `top-navi-waveAnim` 2 s linear infinite; círculo GSAP 0.4 s `Power2.easeOut`. El diff de hover solo cambia `backgroundPosition` de la onda (`motion.json → hovers[0]`) |
| `Inside` | borde 3 px `.25`, fondo `rgba(0,0,0,.2)` | borde → `.4`; cursor 160 px | `transition:.3s`; anillo `head-btn-outer` 4 s linear infinite (en el hover solo cambia el ángulo; no se acelera) |
| `Return` | borde 2 px `.3` | borde `.4` + anillo extra `.head-back-btn-hov` (`border 1.5px .4`) `opacity 0→1`, `scale 1→1.4` | `transition:.3s` (ripple estático) |
| Logo `h.` | blanco | sin cambio de estilo (diff vacío); el círculo-cursor se oculta (`top-hover-c`) | click → `backScene()`. El borrador A reportaba una deformación de la "h"; en `sheet-hover.jpg` (hover-2-b) solo se aprecia una línea fina y la desaparición del círculo; no hay CSS/JS que lo explique [P: artefacto del frame] |
| `/ Contact` | `Contact` blanco | subrayado blanco 1 px crece izq→der | `::after scale(0,1)→(1,1)`, origin `right→left`, `transition: transform .3s` (easing `ease` por defecto) |
| `Sound` | 16 px | subrayado izq→der | 0.25 s ease-out; estado OFF = wrapper `opacity .4` |
| `X` cerrar | — | gira 90° | `transition: transform .3s` |
| `Close` | subrayado negro visible | se retira a la derecha | `.3s` |
| Tarjeta de trabajo | `grayscale(90%)`, trama `.6` | `grayscale(0%)`, trama 0 | `.4s ease-out` |
| `View live` | `#000` | `#666` | `.2s` |
| Correo (Contact) | subrayado 2 px visible | se retira a la derecha | `.25s ease-out` (patrón invertido) |
| Enlaces Map/Facebook/X/note | sin subrayado | subrayado 1 px izq→der | `.3s ease-out` |
| Miniatura 3D | video con ondas suaves | distorsión + RGB split local siguiendo el mouse; `cursor:pointer` | WebGL (§8.7) |
| Footer CONTACT US | 420 `crio` fluyendo | el flujo se agita ×7 y vuelve en 3 s | `flowStrength` GSAP |

No hay botón magnético, texto que rueda ni imagen que siga al cursor (más allá de las distorsiones WebGL).

### 8.5 Cursor
El cursor nativo siempre visible (`cursor:pointer` en botones y sobre miniaturas vía `document.body.style.cursor`); se le **suma** un círculo "trace":
- DOM `.top-trace > .top-traceIn`: 20×20 px, `border:2px solid rgba(255,255,255,.45)`, radio 50 %, `translate(-50%,-50%)`, `pointer-events:none`, sin relleno ni blend-mode. `visibility:hidden` en ≤1024 px o `_device != "PC"`.
- Suavizado: `now = now·s090a + target·s090b` → lerp 0.10·`_d` (latencia ≈ 150 ms), posicionado con `Zn.set(trace,{x,y})`.
- Estados (GSAP 0.4 s `Power2.easeOut` sobre ancho y alto): libre 20 px; hover de etiqueta de voz (`.top-hover-a`) **80×80 px** y el target pasa a ser el rect del botón (`left+12`, `top`), medido `translate(317.6px, 449.99px)`; hover de `Inside` (`.head-btn`) **160×160 px** centrado en el botón (`btnCenter [1038,725.5]`); hover de logo / Contact / Sound (`.top-hover-c`) `opacity→0` en 0.2 s.
- En escenas `head`/`detail` el `.top-ui` hace fade out (0.5 s) y el trace desaparece; el "cursor" pasa a ser el efecto WebGL. Sin etiqueta de texto, sin arrastre, sin blend mode.

### 8.6 Transiciones de página
No hay páginas ni router; son transiciones de escena WebGL coordinadas por `_sceneMng` (`isTransition=true` 2 s bloquea `mousemove`).

**top → head (Inside)** (`probes/sheet-p2b-inside.jpg`):
1. `nextScene()`: tween `_transitionTimer 0→1` en 2 s. El botón sube: `bottom 12.5%→42px`, `right calc(50%−380px)→50px` en 1.4 s `Power2.easeInOut`, delay .1; Inside `opacity→0` (0.5 s), `Return` `opacity 0→1` (0.4 s, delay .4).
2. `.top-ui` fade 0.5 s; cámara de la cabeza `z 790→350`, `y 0→50` en 2 s `Power2.easeInOut`.
3. **Máscara de transición** (RT 0.3×): plano negro con 2 blobs aditivos (`transition_red.png`, `transition_green.png`, 200×200) que escalan a **6×** (rojo, 2.1 s `Power2.easeInOut`, `rotation.z += .02/frame`) y **7×** (verde, 1.5 s, delay .5). En el shader `display` (`isTransition=1`) se hace un **warp polar** en torno a `(0.5, 0.7)`: `r' = r·(1 − mask.r·0.6)`; `alpha *= 1 − mask.g`. La cabeza es chupada hacia el blob rojo (frame `00-inside-01`: cara hinchada con agujero negro).
4. Un plano `cov` verde-negro `opacity 0→1` (0.7 s, delay 1.5) llama a `nextSceneComp()`.
5. Escena 2: `s2Display.alpha 0→1` (1.5 s, delay .8), cámara `z 3000→1000` (2 s `Power2.easeOut`, delay .5).
6. Audio: crossfade 2 s `Power2.easeInOut` (bgm2 .3→0, bgm_rev 0→.18, tic .02→.005).

**head → top (Return o logo):** inverso y más rápido: blobs `scale→0` en 1.2 s (verde) / 1.4 s (rojo), cabeza `z→790` en 1.7 s, `s2Display.alpha→0` en 0.9 s, cámara 2 `z→2000` en 0.9 s `Power2.easeInOut`.

**head → detail / vuelta** (`sheet-p2b-detail.jpg`): cámara de escena 2 al item (`item.pos + (0,0,−260)`) en 1.5 s `Power3.easeInOut` (único `Power3`); shader de miniatura `waveScale 4→15.5`, `wavePow 0.2→0.8`, `shiftRGB 0.14→0.02` en 1.8 s `Power2.easeOut` (delay .2) → el video se vuelve mosaico de puntos que cubre la pantalla; capa DOM entra por máscara (§8.3). `closeDetail`: cámara vuelve en 1.2 s `Power2.easeInOut`, `shiftRGB→0.14` en 1.4 s.

**Contact:** cortina DOM `y −100%→0` en 0.5 s (§3.6).

### 8.7 WebGL, 3D y shaders
**Arquitectura de render.** Un único `WebGLRenderer` (`antialias:false`, `alpha:false`, `setClearColor(0x111111,1)`; DPR = `min(devicePixelRatio, 1.75)` si > 1). ≈ 7 render targets por frame + compositor:

| RT | Tamaño | Contenido |
|---|---|---|
| `dummy._render` | pantalla × DPR | Escena 1: cabeza (huesos), fondo de glifos, sombra, luces. FOV 36° (39° si ancho ≤600), near .1, far 30000, cam z 790 |
| `blurSet` (2 pasadas) | 0.75× | blur separable, `uBlurN = 0.0015·1920/ancho` |
| `effect._render` | 0.5× | ondas de voz (`wave.webp`), panel `top_block` (rejilla 28×68 px bajo la estela del mouse [P]), sombra de cara |
| `noise._render` | 512² | ruido simplex 3D animado en GPU (`cb += .006·_d`), compartido por casi todos los shaders |
| `transition._render` | 0.3× | máscara de blobs rojo/verde |
| `thumMaskScene._render` | 512² | estelas de mouse (`s2burash*.webp`) para `topPanel` y `s2thum` |
| `s2Scene._render` | pantalla × DPR | Escena 2: nebulosa, partículas, miniaturas, `crio`, título |
| pantalla | — | plano 100×100 con shader `display` (y `s2display`) con cámara ortográfica |

**Shader `display_frg` (firma del sitio):**
- Separación cromática en 3 muestras: `col_r = tex(euv + w)`, `col_g = tex(euv + w·.6)`, `col_b = tex(euv + w·.3)`, con `w = effectCol.r·0.016` y `euv = uv + sin(effect.r·.004 + effect.b·.004)`.
- **Tilt-shift:** `blurNum = clamp(|uv.y − 0.5|·2.5, 0, 1)`; `mix(col, blur, mix(blurNum, 1, fBlurPow))` (arriba/abajo borroso, centro nítido).
- Grano animado: `− noise.r·0.16` (muestreo `noise` a `uv·0.4`) y `+ effectCol.rgb·0.45`.
- Fade desde negro `− fColPow` (1.5→0). Uniforms: `tex, blurTex, effectTex, maskTex, noise, alpha, time, strength, resolution, isTransition, fColPow, fBlurPow`. Modo transición: warp polar (§8.6).

**La cabeza (`face.glb`, 503 KB).** Escala del grupo 22, `position.y −425`. Material de piel = `ShaderMaterial` sobre `UniformsLib.standard` con `lights:true`, fragment propio (`roughness .56`, `metalness .22`, `envMapIntensity 0`); una máscara `face_mask.png` distorsionada con onda radial (`sin(−uTime + length(p·20))·0.04`) mezcla `outgoingLight·.8 + diffuseCol` con `mask.r·.88` → las **manchas azul-cian** (visibles en `mobile-scroll-05/08`); `uTime += .03·_d`. Luces: `DirectionalLight 0xffffff` i=4 en (1400,1000,2000); `0x555555` i=2.5 en (−1000,−1000,1000); `0xcccccc` i=.8 en (−900,500,−2000); fondo = esfera de 8000 con `MeshBasicMaterial 0x333333`. Ojos: textura renderizada en un RT 400² (`eye_diffuse.jpg` + `hitomi.png`), con `hitomi_red.png` aditivo durante la voz. `outline8.glb`: wireframe con `outline.png` desplazándose (`shiftX += 4e-4`, `shiftY += .0022`).

**Cuello (`nm`).** `rotYMax 16°`, `rotXMax 12°`, `rotZMax 4°`; doble lerp: `mx = lerp(mx, px, .1·_d)` y luego `rot = lerp(rot, target, .04·_d)` → movimiento pesado. La mitad inferior de la pantalla se atenúa ×0.6. **Idle:** si el mouse casi no se mueve (`|Δ|<0.1`), cada 2 s mira a un punto (60 %, a veces ×.6) o al centro (40 %), con balanceo en Z ±4° cada 1–4 s (2–3 s `Power2.easeInOut`; 30 % de las veces 0). Sondeo: mouse izquierda → `neckY −13.2°`, derecha → `+13.2°`, arriba → `neckX −73.3°` (base −63.3°) (`p1b.out`). **Parpadeo:** temporizador aleatorio `ceil(3·rand)+1 s`. **Lip-sync fingido (`am`):** cada `0.1+0.2·rand` s elige una de 4 visemas (A, I, U, O) o neutro 50/50, lerp 13 %/frame; amplitud 1.3 si `freq[20]>30`.

**Fondo de glifos (escena 1; rota cada ≈ 15 s):** `Words` (`InstancedMesh` 1184 quads, atlas `word0.webp` 2048², celdas 32×32, suben a 0.5–1.6 u/frame en columnas de velocidades distintas; en cada tic de 1 s cada 2º/3er glifo rota −90° en 0.4 s), `WordsL` (atlas `word_l0` + `word_l0Blur` mezclados por ruido + anillos `word_l_ring1/2`), `Tile` (9 columnas de 256×1024 con `bgTile0..3.webp`, x `[−896,−640,−448,−192,153.6,409.6,576,672,864]`, `shiftY −= 6e-4…1.8e-3`, máscara que barre de `maskShiftY 1 → −.25` en 1.5 s cada 2 tics).

**Voz → visuales:** `ring` (`wave_frg`, plano 600², onda radial `sin(−t + length(p·15))·.04`, `time += (waveSpeed+.035)·_d`, `waveSpeed = lerp(·, .0012·freq[20] si >20, .1·_d)`), `voiceLine` (`wireframe:true`, plano 2600×20 con 26 segmentos, atributo `trgPos` por vértice = `±freq[i]·(.25….65)·.8 ± 10`, textura `wave.webp` con `shiftX += .004`, alpha .45; .6 si ancho ≤1024; en móvil `isXAlpha=0`). Sin sonido: `getFreqs()` devuelve ruido aleatorio sintético.

**Escena 2.** Cámara `PerspectiveCamera` FOV 40, z 1000. Nebulosa neuronal `s2cylinderP_frg` (`CylinderGeometry r=1075, h=1875`, 10 segmentos, mitad, `scale z 1.5`, `renderOrder −20`; bucle de 19 repeticiones con rotación de UV de 1 rad por iteración y `scale *= 1.2`; salida `a = uAlpha(0.3)·n`; `uTime += (.02 + k·scrollDis)·_d`; el shader incluye un crédito a otro autor [P: derivado de un shadertoy]). **340 partículas** (`Points`, `gl_PointSize = 8.5·rnd`, aditivo). Miniaturas: `VideoTexture` 480² con máscara circular `thumMask.webp`; distorsión por onda + RGB split donde pasa el mouse: `strength = wave(tex waveTex, scale 4).r · wavePow(.2) · greenMask.g`, `shiftRGB .14`; la estela es un RT 512² con **hasta 40 quads** `s2burash_green.webp`, cada uno `alpha .9→0`, `scale .6→7` en 1.5 s `Power2.easeOut`, 1 cada ~2 frames si el mouse se movió > 1 px. Click = raycast contra el quad. Anillos detrás de cada miniatura (`s2thumBg`, `s2thumRing.webp`, `rotation.z += .004·_d`, 2º mesh a 1.22×). Footer: **420 instancias** de `crio.glb` (`InstancedMesh`, `crioTex_a/b.webp`, `metalness .4`, `roughness .3`) movidas por curl noise CPU (`noiseScale .00165`, `flowStrength .385`); entran con `scale .8→1` (1.2 s) y `opacity 0→1` (2 s). `s2display` mezcla `tex` con su versión blur13 mediante `s2blurMask.webp` y resta `mask·.13`.

**Grano global DOM:** `.gl-sand` (ver §6). Compensación de framerate en §8.8.

### 8.8 Tokens de easing y duración
**Eases GSAP** (conteo propio en `main.js`; `js-analysis.json → eases` confirma el orden): `Power2.easeInOut` 58 (transiciones de escena, cámara, uniforms), `Power2.easeOut` 45 (UI que aparece, cursor, dolly), `Power3.easeInOut` 1 (viaje a detalle), `Power1.…` 1, `none` 1; sin ease explícito (≈ `power1.out`) ≈ 20 (barra de carga, nav, timers). Los 57/41 del borrador B se corrigen a 58/45. Equivalentes CSS: `power2.inOut ≈ cubic-bezier(.645,.045,.355,1)`, `power2.out ≈ cubic-bezier(.215,.61,.355,1)`, `power3.inOut ≈ cubic-bezier(.77,0,.175,1)`.

**CSS** (`css-analysis.json`): `cubic-bezier(.65,.03,.49,.95)` (máscara de detalle; 0.55 s y 0.8 s +.25 s), `ease-out` ×18 (0.2/0.25/0.3/0.4 s), `linear` ×6 (onda 2 s, anillo 4 s), `ease` ×1. Hay otras 3 curvas **comentadas** (`.575,.18,.89,.465`; `.195,.55,.565,1`; `.085,.765,.565,1`), descartadas por el autor. Duraciones declaradas: 0.3 s ×16, 0.2 s ×8, 0.25 s ×6, 0.4 s ×6, 2 s ×4, 4 s ×2, 0.55/0.8 s ×2, 6 s ×2.

| Tipo | Duración |
|---|---|
| Micro-interacción CSS (subrayado, borde, ✕) | 0.2–0.3 s (0.25 predomina) |
| Hover de imagen/grayscale | 0.4 s |
| Círculo-cursor | 0.4 s |
| Fade UI | 0.3–0.5 s (salir), 0.7–1.5 s (entrar) |
| Máscara DOM | 0.55 s / 0.8 s + 0.25 s |
| Transición de escena | 2 s (ida), 1.2–1.7 s (vuelta) |
| Entrada inicial | 3–4.5 s |
| Crossfade de audio | 2 s |
| Bucles | 2 s onda, 4 s anillo, 6 s `hue-anim` |

**Staggers:** solo uno (voz 0.1 s).

**Compensación de framerate propia** (la clave del "peso"): cada frame `_d = 0.95·_d + 0.05·(dt/0.016)` (dt acotado a 20 frames); se precalculan `s099a = 1 − 0.01·_d`, `s098a` (.02), `s096a` (.04), `s095a` (.05), `s092a` (.08), `s090a` (.1)… y los lerps son `now = now·sXXa + target·(1 − sXXa)`. Constantes usadas (~50 lerps): 0.01 (parallax lento), 0.02, 0.04 (cuello), 0.05 (mouse base), 0.08 (scroll 3D, párpados), 0.10 (cursor, tracking), 0.13 (boca), 0.20 (iris, scroll del detalle), 0.30 (cinta móvil), 0.40 (títulos de miniatura).

### 8.9 Sonido
Sí; es parte central. Howler 2.2.3 + `<audio>`:

| Archivo | Tamaño | Motor | Volumen | Cuándo |
|---|---|---|---|---|
| `assets/sound/bgm2.mp3` | 3.1 MB | `<audio loop preload=metadata>` | **0.30** (`_vMax`) en top, 0 en head | tras Enter; crossfade 2 s `Power2.easeInOut` |
| `assets/sound/bgm_rev.mp3` | 3.1 MB | `<audio loop>`, **solo PC** | 0 en top, **0.18** (`vMax·0.6`) en head | versión "invertida" para el interior |
| `assets/sound/caution.mp3` | 16 KB | Howler | **0.02** (`_vSEMax`; 0.005 `_vSEMin` en head) | **cada 1 s**; cada tic ejecuta `bgPatt.seRot()` (rotación de glifos, barrido de tiles) |
| `assets/voice/voice16.mp3` | 1.7 MB | Howler **sprite** (8 frases, `rate 1.01`) | 0.35 | click en etiqueta; `s0:[0,7900]` … `s7:[56000,10000]` ms |

- **Analizador:** `Howler.masterGain → AnalyserNode (fft 1024, smoothing 0.1) → destination`; `getByteFrequencyData` por frame; el bin 20 es la "energía" y los bins 0…n alimentan la polilínea.
- **Toggle `Sound`:** `sSwitch()` conmuta `isSound`, pausa/reanuda ambos `<audio>` y pone el wrapper a `opacity .4` si está apagado (`p1b.out → muteOp 0.4`). "without Sound" llama `setMute`: el audio corre a volumen 0. `window.blur/focus` silencian y pausan al perder foco (no hay `visibilitychange`). Existen variables `_vMin 0.06` y `_vSEMin` para atenuar durante la voz [P].
- **Subtítulos** (`.top-jimaku`) JP/EN: alternativa accesible.
- Móvil: sin `bgm_rev`, botón Sound `visibility:hidden` (≤800 px).

---

## 9. Componentes (inventario y especificaciones)

1. **Barra de carga** — 100×14 px, `#333` + relleno `#fff` con `scaleX`, 5 pasos de 0.5 s (§3.1).
2. **Gate / botón Enter** — pill 200×50, `border:2px solid rgba(255,255,255,.4)`, `radius:25px`, 22 px; hover: relleno `#fff` desde abajo 0.2 s ease-out (§3.2). Incluye nombre 20 px y `with Sound` 16 px.
3. **`without Sound`** — texto 15 px `#999`, `bottom:20%`, subrayado 1 px que se retira (0.25 s).
4. **Logo `h.` (botón)** — `.head-logoIn` 57×51 (`scale .95`, `.86` móvil), `background-image:head_logo.webp`, cursor pointer; hover sin cambios de estilo.
5. **`/ Contact`** — 15 px `#ccc`/`#fff`, subrayado 1 px `#fff` (`bottom:-2px`) con `scale 0→1`, 0.3 s.
6. **`Sound` (toggle)** — 16 px, subrayado 0.25 s ease-out; OFF = `opacity .4`; oculto ≤800 px.
7. **Etiqueta de voz** — `button` 15 px + onda 25×14 (`opacity .7`, `top:calc(3px − 9px); left:2px`, `top-navi-waveAnim` 2 s linear) + `<sup>#N</sup>`; `drop-shadow(2px 2px 18px rgba(0,0,0,.9))`; `onclick` inyectado por JS (`startVoice('sN')`) y texto `innerHTML` por idioma.
8. **Cinta móvil de etiquetas** — `.top-navi-sp` (visible ≤800): 3 sets clonados (`#top-naviSet-sp0/1/2`, 1051 px c/u, 8 botones de 14 px, `padding-left:30px; margin 0 20px`, onda a la izquierda), `bottom:24px`; línea 1 px `rgba(255,255,255,.2)` a `bottom:32px`; deriva a −0.3 px·`_d`/frame, se arrastra con el dedo (velocidad lerp .3, fricción ×.85, mínimo ±.3) y hace wrap; se atenúa (0.4 s) mientras suena una voz.
9. **Retícula-cursor** — 20×20, 2 px `.45`, estados 80/160 px (§8.5).
10. **Botón `Inside` / `Return`** — círculo 124×124 (100 en ≤800), `border:3px rgba(255,255,255,.25)`, fondo `rgba(0,0,0,.2)`; `.head-btn-inner` (90 %, `border 2px rgba(255,255,255,.15)`) y `.head-btn-outer` (98 %, `top_go_ring.png` opacity .5, rotación 4 s linear infinita, `pointer-events:none`); hover `.4`; `Return` al 86 % con anillo "ripple" (§8.4).
11. **Subtítulo** — `.top-jimaku`, 14/15 px, `#ccc`/`#ddd`, `max-width:500px`, `pointer-events:none; user-select:none`.
12. **Cerrar `X`** — 40×40, `detail_close.webp`, fixed, gira 90° 0.3 s.
13. **Item 3D** (miniatura circular + doble anillo + flecha + etiqueta + título-imagen) — 240–280 px [P], video enmascarado, distorsión + RGB split por mouse.
14. **Ventana de detalle** — cabecera 420 px + panel `#e0e0e0` 680 px, sBar 40×5, textos JA/EN, flecha lateral, `Close` (§3.9).
15. **Tarjeta de trabajo** — 16:9, `grayscale(90%)` + halftone, play 60×60, título + `View live` pill.
16. **Enlace con subrayado animado** — patrón único del sitio: `::after` 1 px (2 px el correo), `transform: scale(0,1)→(1,1)`, `origin right→left` (o invertido), 0.25–0.3 s ease-out (Contact, Sound, `without Sound`, Close, enlaces de contacto y empresa).
17. **Footer CONTACT US** — imagen 460 px + barra 3 px + frase JA + anillo `80vh` (§3.11).
18. **Overlay Contact** — cortina + correo 70 px + dirección + 4 enlaces (§3.6).
19. **Imagen con hue-rotate animado** (`comp_img`) — `hue-anim` 6 s.
20. **404** — §3.12.
- **Restos de desarrollo en el CSS:** `.dummy-btn-1..4` (cuadros 30×30 de debug con `plus.png/minas.png`), no instanciados.
- **No existen:** banner de cookies (no aparece en ninguna captura), formularios, newsletter, marquee de texto salvo la cinta móvil, contadores, paginación, selector de idioma, menú hamburguesa.

---

## 10. Responsive y móvil

Capturas: `sheet-mobile.jpg` (intro + hero + 14 pasos) y `mobile.json`. **La inspección móvil de Inside, detalles y contacto falló** (`probes/p3-mobile`: timeout global de 240 s y no se pudo simular el gesto táctil) → todo lo de esas pantallas en móvil sale del CSS y del código (clases `Zm`, `Jm`) [P/NV].

- **Detección propia por UA** (`checkDevice`): iPhone/iPod/Android Mobile → `SP`; iPad/Android → `TB`; relación `min(screen)/max(screen)` entre 0.68 y 0.76 → `TB`; si no `PC`. Si al redimensionar cambia la clase de dispositivo → `location.reload()`. `mousemove` solo en `PC`; en táctil se usa `touchstart/move` para mover la cabeza.
- **Escena 1 (confirmada, `sheet-mobile.jpg`):** el rostro llena todo el ancho (recortado; coronilla y hombros cortados); logo `top/left:15px` (`scale .86`), `/ Contact` 14 px; `Inside` 100×100 en `bottom:10%; right:24px`; la línea `top-navi` se oculta (`visibility:hidden`) y se muestra la **cinta inferior** de etiquetas; el **fondo de glifos no se ve** en móvil; `Sound` oculto; subtítulo `bottom:25px`, 12/13 px. FOV 39°, DPR ≤ 1.75, mismo pipeline (sin simplificar; riesgo de rendimiento). `voiceLine` con `isXAlpha=0`.
- **Gate móvil:** idéntico (pill 200×50, `without Sound` a `bottom:15%`).
- **Contacto:** correo 30 px; `.sp-br` y `.gl-brsp` insertan saltos para romper el japonés y la dirección; cerrar 32 px a 20/20.
- **Ventanas:** bloque 90 %, cabecera `40vh`, sBar 34×4, subtítulo 22 px, texto 18 px, EN 16 px al 76 %, flecha lateral oculta, `Close` 16 px / `margin-top:100px`.
- **Footer:** `.wFooter` 70 % de ancho. **Título de escena 2:** `title_sp.webp` y máscara `s2blurMask_sp.webp`.
- **Scroll Inside:** por transform con inercia 0.975 (§8.2). **Sin hamburguesa ni menú.**
- Tablet (800–1200 px): ver breakpoints §4; `TB` comparte el pipeline táctil.

---

## 11. Páginas interiores

No aplica: no existen páginas interiores (`summary.inner: []`, `links.json: []`, `inner-pages.json` vacío; `sheet-transition.jpg`/`sheet-inner*.jpg` no se generaron). Los equivalentes son **estados sin cambio de URL**:
1. **Escena Inside** (portada + 3 items + logo + footer): plantilla "mundo 3D con scroll en capa propia".
2. **Ventanas de detalle #1/#2/#3:** plantilla única "cabecera-imagen + panel `#e0e0e0`", varía solo el contenido (manifiesto / 10 trabajos con video / datos de empresa con imagen que cambia de matiz).
3. **Overlay Contact.**
4. **404** (DOM aparte).
Las "transiciones" son entre estados del canvas (§8.6).

---

## 12. Stack técnico y arquitectura front

| Tecnología | Evidencia | Confianza |
|---|---|---|
| JS vanilla, ES module, sin framework | `raw.html`: `<script type="module" src="assets/js/main.js?v=260706">`; `hero.json → fw` todos `false`; un único `window._glMain = new (class…)` | C |
| Bundle único (webpack/terser probable) | `main.js` empieza con `/*! For license information please see main.js.LICENSE.txt */(()=>{"use strict";`; 803 286 B (784 KB) | C (bundler: P) |
| **three.js r168** | `const $n="168"`; `canvas[data-engine=three.js r168]` | C |
| WebGL2, `antialias:false`, `alpha:false`, clear `0x111111` | `new WebGLRenderer({antialias:!1, alpha:!1})` + `setClearColor(1118481,1)`; `hero.json → webgl.type webgl2` (alpha:true en el hook = discrepancia) | C (alpha: P) |
| **GSAP 3.15.0 core + CSSPlugin** | `Ei.version="3.15.0"`; API legacy `Zn.to(obj, 2, {…, ease:"Power2.easeInOut"})` | C |
| **Howler 2.2.3** | cabecera de `assets/lib/howler.min.js` ("howler.js v2.2.3 … MIT"); `new Howl({sprite})` | C |
| Web Audio `AnalyserNode` | `Howler.ctx.createAnalyser()`, `fftSize=1024`, `smoothingTimeConstant=.1` | C |
| Loop `requestAnimationFrame` propio | `_glMain.addEnterFrame(obj,"enterFrame")` | C |
| Compensación de framerate `_d` | `this._d = 0.95·_d + 0.05·e` (líneas ≈ 33158 de `main.pretty.js`) | C |
| Scroll virtual propio | clases `Km` (PC), `Zm` (móvil); `scrollInfo`: `lenisClass:false`, 0 `data-scroll`, 0 pin-spacers | C |
| `works/works.json` por XHR **síncrono** | `i.open("GET",t,!1)` en la primera clase del bundle | C |
| `destyle.css v4.0.1` (reset) | `assets/css/1_css_destyle.css` | C |
| Fuentes: Google Fonts (CSS2) | `raw.html` `<link>`; `network.json → fonts` | C |
| Analítica | `<script async src="…googletagmanager.com/gtag/js?id=G-…">` | C |
| Hosting | hosts `homunculus.jp` (124 req), `cdn.homunculus.me` (10), Google Fonts; cabeceras HTTP no capturadas → proveedor | NV |
| CMS | no hay; `works.json` y textos a mano en el HTML y en `_idList_JA/EN` | C |
| HTML estático | `raw.html` ya trae todo el DOM de UI (gate, nav, detalles, contacto) y el JS lo rellena | C |

**Falsos positivos descartados** (`summary.json → libs`): **ScrollTrigger** (solo la cadena de lookup interna del core de GSAP; 0 `ScrollTrigger.create`), **DRACOLoader / KTX2 / Meshopt** (el `GLTFLoader` de three los incluye, pero nunca se llama `setDRACOLoader/KTX2Loader/MeshoptDecoder`; los GLB cargan crudos), **Lenis, Locomotive, Barba, SplitText, CustomEase, IntersectionObserver** (0 coincidencias), **"pointer/mouse tracking"** (un `mousemove` propio), **WebAudio** como lib (es el `AudioContext` de Howler; 0 coincidencias de `AudioContext` en el código propio).

**Estructura de código** (nombres reales, en `main.js`): `_glMain` (raíz) → `_loading`, `_world` (`_dummy` escena 1, `_display`, `_noise`, `_blurSet`, `_effect`, `_transition`, `_thumMaskScene`, `_s2Scene`, `_s2Display`, `_voiceLine`), `_topDom`, `_scroll`, `_detail`, `_contact`, `_sound`, `_sand`, `_sceneMng`. Shaders cargados por XHR como `assets/shader/*.js?v=rand` (39: `planeBase`, `display`, `s2display`, `noise`, `blur`, `blur2`, `face`, `faceBase`, `outline`, `word`, `wordL`, `bgTile`, `wave`, `voiceLine`, `topPanel`, `crio`, `s2cylinder*`, `s2Title`, `s2particle`, `s2Logoparticle`, `s2lineDot`, `s2thumBg/Arrow/Logo`, `s2thum`, `mEffect`, `startCov`).

---

## 13. Rendimiento, accesibilidad y SEO

**Rendimiento.**
- 13.75 MB transferidos, 132 recursos, DCL 2.0 s, load 5.5 s en la captura (GPU Intel HD 620 vía Mesa) (`network.json → perf`). Imágenes ≈ 5.5 MB, XHR (voz + JSON) ≈ 3.4 MB, JS 0.8 MB, fuentes 105 KB, modelos 0.7 MB.
- Pesos: `main.js` 784 KB (three completo + GLTFLoader + GSAP, sin tree-shaking evidente), `diffuse.webp` 1.75 MB, `word0.webp` 713 KB, `voice16.mp3` 1.7 MB, `bgm2.mp3`/`bgm_rev.mp3` 3.1 MB c/u (cada una aparece dos veces en red por `preload:"metadata"`).
- **Riesgo grande:** 10 videos de casos de 15–60 MB (≈ 290 MB) creados con `preload="auto" controls` al iniciar. El navegador suele pedir solo metadata/rangos, pero es coste latente: mitigar con `preload="none"` + `poster`.
- **Caché:** `?v=Math.ceil(Math.random()*…)` en texturas `diffuse*`, shaders y modelos → no cachean entre visitas (anti-patrón de desarrollo que llegó a producción).
- GPU: ≥ 7 RT + 2 blurs + postproceso por frame; DPR ≤ 1.75; texturas con `LinearFilter` sin mipmaps; `effect` solo se re-renderiza si `isShow`. Sin `visibilitychange`.
- Carga sin lazy: 47 texturas + 39 shaders + 5 modelos + audio antes del gate (4 en paralelo). XHR síncrono para `works.json`.
- Consola vacía; un typo latente `faflse` en el handler `onplaying` de la miniatura (solo se dispara con `isDetail`).

**Accesibilidad.**
- `lang="ja"` fijo en `<html>` aunque el contenido pueda estar en EN; **sin landmarks** (`main/nav/header/footer`), **sin `<h1>–<h6>`** (títulos = `<img alt>` o `<p>`).
- Todo es `<button>` con `onclick` (operable por teclado) pero sin `aria-label` ni estados (`aria-pressed` de Sound); logo y cerrar no tienen nombre accesible (solo `background-image`); canvas sin alternativa; sin `:focus-visible` propio.
- **`prefers-reduced-motion` no respetado** (0 coincidencias en CSS y JS).
- Mitigaciones: subtítulos para toda voz, opción "without Sound", gate con click.
- Contraste de la UI alto (§6). Viewport `width=device-width` sin `initial-scale`.

**SEO.** `meta description` JA, `keywords`, `og:locale ja_JP` + `en_US`, `og:image /common/og.png`, `twitter:card summary_large_image`; **sin JSON-LD, canonical, `theme-color` ni manifest**. El HTML crudo ya incluye los tres paneles de texto (indexable); el resto es JS. Favicon/PNG 32, 192 y apple-touch 180.

---

## 14. Cómo replicarlo (receta paso a paso)

**Stack recomendado:** Vite + JS/TS vanilla, `three@0.168`, `gsap@3.12+` (usar `power2.out` en vez de `Power2.easeOut`), `howler@2.2.3`, Google Fonts (Google Sans/DM Sans, Zen Old Mincho, Noto Sans JP). Sin framework de UI: el DOM es mínimo.

**Estructura de proyecto:**
```
index.html            // gate, UI fija, 3 detalles, contact (todo en el HTML, textos reales)
src/main.js           // _glMain: loop, device, estado de escena
src/loop.js           // d (compensación) + lerpK
src/world/            // renderer, targets, display.frag, noise.frag, head.js, bg-glyphs.js, scene2.js
src/ui/               // gate.js, cursor.js, voice.js, scroll.js, detail.js, contact.js
src/audio.js          // Howler + analyser + crossfade
public/assets/        // models/*.glb, image/*.webp, sound, voice, shaders/*.glsl
styles/gl.css
```

**Orden de construcción:**
1. HTML+CSS estáticos: tokens (§15), `body` 100svh/overflow hidden, gate, botones, panel `#e0e0e0`, overlay Contact; subrayados animados.
2. Canvas full-screen con renderer `antialias:false`, `setClearColor(0x111111)`, compositor `display` (RT de escena + blur + ruido) y grano DOM `.gl-sand`.
3. Cabeza (glb con huesos o una malla low-poly) + doble lerp de cuello + modo idle + parpadeo.
4. Preloader por hitos + gate + timeline de entrada (§8.1).
5. Cursor-retícula con estados 20/80/160 px.
6. Audio: Howler sprite + analizador; voz → ondas, iris y polilínea; subtítulos temporizados.
7. Escena 2: nebulosa (shader de ruido fractal), partículas, miniaturas con video y distorsión por mouse; scroll virtual.
8. Transición de lente polar entre escenas; ventanas de detalle con máscara bitmap; footer con partículas instanciadas.
9. Móvil: cinta de etiquetas, scroll por transform, reload al cambiar de clase de dispositivo.
10. Accesibilidad que el original no tiene: `aria-label`, `prefers-reduced-motion` (omitir dolly/glitch y usar cross-fade), landmarks, `preload="none"`, caché estable.

**Snippets ORIGINALES (valores medidos):**

*R1 — loop con compensación de framerate y lerp por frame*
```js
let d = 1, last = performance.now();
export const lerpK = k => Math.min(1, k * d);          // k = 0.10 → "s090"
export function tick(now){
  const e = Math.min((now - last) / 16, 20); last = now;
  d = d * 0.95 + e * 0.05;                              // ≈1 a 60 fps, 2 a 30 fps
}
// uso: cur += (target - cur) * lerpK(0.10);
```
Valores del sitio: parallax 0.01, cuello 0.04, scroll 3D 0.08, cursor 0.10, boca 0.13, iris/scroll del detalle 0.20.

*R2 — gate Enter + preloader + entrada de 3 s*
```css
.loading-bar{position:fixed;left:50%;top:50%;width:100px;height:14px;background:#333;translate:-50% -50%}
.loading-barIn{position:absolute;inset:0;background:#fff;transform-origin:0 0;transform:scaleX(0)}
.enter .pill{position:relative;width:200px;height:50px;border:2px solid rgba(255,255,255,.4);border-radius:25px;overflow:hidden}
.enter .pill i{position:absolute;inset:0;background:#fff;transform:scale(1,0);transform-origin:top left;transition:transform .2s ease-out}
.enter .pill b{position:absolute;inset:0;display:grid;place-items:center;font:22px "Google Sans",sans-serif;transition:color .2s ease-out}
.enter:hover .pill i{transform:scale(1,1);transform-origin:bottom left}
.enter:hover .pill b{color:#000}
```
```js
const STEPS = 5; let done = 0;
export const step = () => { done++; gsap.to('.loading-barIn', {scaleX: done/STEPS, duration:.5,
  onComplete(){ if(done >= STEPS) showGate(); }}); };
const showGate = () => {
  gsap.to('.loading-bar', {opacity:0, duration:.3});
  gsap.to('.loading-bg',  {opacity:0, duration:1.5, ease:'power2.inOut'});
  gsap.fromTo(['.enter','.nosound'], {opacity:0, display:'block'}, {opacity:1, duration:1, delay:.3, ease:'power2.inOut'});
};
export function enter(withSound){
  gsap.to(['.enter','.nosound'], {opacity:0, duration:.3, onComplete:()=>document.querySelector('.loading').remove()});
  audio.start(withSound);                               // dentro del gesto del click
  gsap.to(camera.position, {z:790, duration:3, ease:'power2.out'});        // parte de 2190
  gsap.to(root.rotation,   {x:0,   duration:3, ease:'power2.out'});        // parte de -80°
  gsap.to(root.position,   {y:0,   duration:3, ease:'power2.out'});        // parte de 150
  gsap.to(post.uniforms.uFade,   {value:0, duration:3.5, ease:'power2.inOut'}); // parte de 1.5
  gsap.to(post.uniforms.uBlurIn, {value:0, duration:4.5, ease:'power2.inOut'});
  gsap.to('.ui',      {opacity:1, duration:1.5, delay:1.5, ease:'power2.out'});
  gsap.to('.nav-btn', {opacity:1, duration:1, delay:i=>2.5+i*.1});
}
```

*R3 — círculo-cursor con estados 20/80/160*
```css
.trace{position:fixed;left:0;top:0;pointer-events:none}
.trace-in{position:absolute;width:20px;height:20px;border:2px solid rgba(255,255,255,.45);border-radius:50%;transform:translate(-50%,-50%)}
@media (max-width:1024px){.trace{visibility:hidden}}
```
```js
let hover=null,type='',x=0,y=0,mx=0,my=0;
addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY});
const size=px=>gsap.to('.trace-in',{width:px,height:px,duration:.4,ease:'power2.out',overwrite:true});
for(const [sel,t,px] of [['[data-h=voice]','voice',80],['[data-h=go]','go',160]])
  document.querySelectorAll(sel).forEach(el=>{
    el.onmouseenter=()=>{hover=el;type=t;size(px)}; el.onmouseleave=()=>{hover=null;size(20)} });
document.querySelectorAll('[data-h=text]').forEach(el=>{
  el.onmouseenter=()=>gsap.to('.trace-in',{opacity:0,duration:.2});
  el.onmouseleave=()=>gsap.to('.trace-in',{opacity:1,duration:.2}); });
gsap.ticker.add(()=>{
  let tx=mx,ty=my;
  if(hover){const r=hover.getBoundingClientRect();
    tx=r.left+(type==='go'?r.width/2:12); ty=r.top+(type==='go'?r.height/2:0);}
  x+=(tx-x)*lerpK(.10); y+=(ty-y)*lerpK(.10); gsap.set('.trace',{x,y});
});
```

*R4 — subrayado que entra/sale (todos los links)*
```css
.u{position:relative}
.u::after{content:"";position:absolute;left:0;bottom:-2px;width:100%;height:1px;background:currentColor;
  transform:scale(0,1);transform-origin:right top;transition:transform .25s ease-out}
.u:hover::after{transform:scale(1,1);transform-origin:left top}
.u--on::after{transform:scale(1,1);transform-origin:left top;height:2px}      /* correo grande */
.u--on:hover::after{transform:scale(0,1);transform-origin:right top}
```

*R5 — reveal por máscara bitmap*
```css
.mask{mask-image:url(mask.webp);-webkit-mask-image:url(mask.webp);mask-repeat:no-repeat;-webkit-mask-repeat:no-repeat;
  mask-size:100% 0%;-webkit-mask-size:100% 0%;opacity:0;transition:.55s cubic-bezier(.65,.03,.49,.95)}
.mask.in{mask-size:100% 100%;-webkit-mask-size:100% 100%;opacity:1}
.mask--body{transition-duration:.8s;transition-delay:.25s}
```
`mask.webp` = degradado alfa con borde rasgado (transparente arriba, opaco abajo); añadir `.in` por JS ~1 s tras mostrar la capa.

*R6 — cuello con doble lerp e idle*
```js
const MAX={x:12*Math.PI/180,y:16*Math.PI/180,z:4*Math.PI/180};
const st={mx:0,my:0,rx:base.x,ry:base.y,idleX:0,idleY:0,roll:0,still:false}; let px=0,py=0,ox=0,oy=0;
addEventListener('pointermove',e=>{px=e.clientX/innerWidth*2-1;py=e.clientY/innerHeight*2-1});
(function look(){ const t=Math.random()<.6?{x:(Math.random()-.5)*(Math.random()<.5?.6:1),y:(Math.random()-.5)*(Math.random()<.5?.6:1)}:{x:0,y:0};
  gsap.to(st,{idleX:t.x,idleY:t.y,duration:2,ease:'power2.inOut',onComplete:look}); })();
gsap.ticker.add(()=>{
  ox+=(px-ox)*lerpK(.05); oy+=(py-oy)*lerpK(.05);
  st.still=Math.abs(px-ox)<.1&&Math.abs(py-oy)<.1;
  const tx=st.still?st.idleX:px, ty0=st.still?st.idleY:py, ty=ty0>0?ty0*.6:ty0;
  st.mx+=(tx-st.mx)*lerpK(.10); st.my+=(ty-st.my)*lerpK(.10);
  st.ry+=(st.mx*MAX.y+base.y-st.ry)*lerpK(.04); st.rx+=(st.my*MAX.x+base.x-st.rx)*lerpK(.04);
  neck.rotation.set(st.rx,st.ry,st.roll);
});
```

*R7 — voz audio-reactiva (analizador + polilínea)*
```js
const an=Howler.ctx.createAnalyser(); an.fftSize=1024; an.smoothingTimeConstant=.1;
Howler.masterGain.connect(an); an.connect(Howler.ctx.destination);
const freqs=new Uint8Array(an.frequencyBinCount);
const geo=new THREE.PlaneGeometry(2600,20,26,1);
geo.setAttribute('trgPos',new THREE.BufferAttribute(new Float32Array(geo.attributes.position.count*3),3));
function frame(){ an.getByteFrequencyData(freqs); const a=geo.attributes.trgPos.array;
  for(let i=0;i<a.length;i+=3){ const f=freqs[i/3]*(.25+.4*Math.random())+(20*Math.random()-10);
    a[i+1]=(Math.random()<.5?-1:1)*f*.8; }
  geo.attributes.trgPos.needsUpdate=true; }
// material: wireframe:true, transparent, alpha .45, textura de arco-iris con shiftX += .004 por frame
// sin sonido: freqs[i] = ceil(50*rand) / ceil(100*rand)+50 alternando por paridad (FFT falso)
```

*R8 — scroll virtual: contenedor nativo + valor suavizado*
```js
const list=document.querySelector('.list'), trg=list.firstElementChild;
let wheelY=0, sy=0, prev=0, vel=0, down=false;
list.addEventListener('wheel',e=>{e.preventDefault();
  wheelY=Math.max(0,Math.min(wheelY+e.deltaY,trg.clientHeight-list.clientHeight));},{passive:false});
addEventListener('mousedown',()=>down=true); addEventListener('mouseup',()=>{wheelY=list.scrollTop;down=false});
gsap.ticker.add(()=>{
  if(!down) list.scrollTop=wheelY;                         // DOM sin inercia
  sy+=(list.scrollTop-sy)*lerpK(.08);                      // WebGL con inercia
  vel+=((sy-prev)-vel)*lerpK(.01); prev=sy;                // velocidad suavizada p/ partículas
  const yp=sy/(trg.clientHeight-list.clientHeight);        // 0..1
  items.forEach((it,i)=>{const y=-1200*i+sy+mouse.y*80;
    it.position.set(Math.sin(y*.0013)*240-mouse.x*120,y,0); it.visible=Math.abs(y)<800;});
});
// alto fantasma: proyectar primer y último item a pantalla y fijar trg.style.height
```

*R9 — grano de película*
```css
.grain{position:fixed;inset:0;pointer-events:none;background:url(sand.webp) repeat;opacity:.1;mix-blend-mode:multiply}
```
```js
let f=0; gsap.ticker.add(()=>{ if(++f>1){ f=0;
  grain.style.backgroundPosition=`${1+Math.random()*40|0}px ${1+Math.random()*40|0}px`; }});
```

*GLSL — compositor tipo `display` (RGB split + tilt-shift + grano + fade)*
```glsl
uniform sampler2D uScene,uBlur,uEffect,uNoise;
uniform float uFade, uBlurIn;          // ambos 1.5 -> 0 al entrar
varying vec2 vUv;
void main(){
  vec4 fx = texture2D(uEffect, vUv);
  vec2 uv = vUv + sin((fx.r + fx.b) * 0.004);
  float w = fx.r * 0.016;
  vec3 col = vec3(texture2D(uScene, uv + w).r, texture2D(uScene, uv + w*0.6).g, texture2D(uScene, uv + w*0.3).b);
  vec3 blur = texture2D(uBlur, uv + w).rgb;
  float t = clamp(abs(vUv.y - 0.5) * 2.5, 0.0, 1.0);
  col = mix(col, blur, mix(t, 1.0, uBlurIn));
  col += fx.rgb * 0.45 - texture2D(uNoise, vUv * 0.4).r * 0.16;
  gl_FragColor = vec4(col - uFade, 1.0);
}
```

*GLSL — ruido animado a RT 512² (value noise 3D; cualquier simplex sirve)*
```glsl
float h(vec3 p){p=fract(p*0.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vnoise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
  return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){ gl_FragColor = vec4(vec3(vnoise(vec3(4.0*vUv, uTime))),1.0); }   // uTime += 0.006*d por frame
```

*GLSL — transición de lente polar (con máscara de blobs en RT 0.3×)*
```glsl
vec4 m = texture2D(uMask, vUv);           // r = blob rojo (crece a 6x en 2.1 s), g = blob verde (7x en 1.5 s, delay .5)
vec2 c = vec2(.5,.7);
vec2 uv = c + (vUv - c) * (1.0 - m.r * 0.6);   // la imagen se "traga" hacia el blob rojo
float a = 1.0 - m.g;                           // el verde borra la escena anterior
gl_FragColor = vec4(texture2D(uScene, uv).rgb, a);
```
```js
gsap.to(redBlob.scale,   {x:6,y:6,duration:2.1,ease:'power2.inOut'});
gsap.to(greenBlob.scale, {x:7,y:7,duration:1.5,delay:.5,ease:'power2.inOut'});
gsap.ticker.add(()=>{redBlob.rotation.z+=.02});
gsap.to(cover.material,{opacity:1,duration:.7,delay:1.5,onComplete:swapScene});
```

*GLSL — ondulación radial de máscara (manchas de piel / ondas)*
```glsl
vec2 p = vUv*2.0-1.0;
float d = sin(-uTime + length(p*20.0));
float m = texture2D(uMask, vUv + uStrength * vec2(d, d*0.2)).r;   // uStrength ≈ 0.04
col = mix(col, col*0.8 + tint, m*0.88);
```

*GLSL — miniatura: distorsión + RGB split local con estela*
```glsl
uniform sampler2D uVideo,uWave,uMask,uTrail; uniform float uScale,uPow,uShift,uTime;
void main(){
  float trail = texture2D(uTrail, vUv).g;
  float s = texture2D(uWave, vUv*uScale + vec2(uTime*.5, uTime)).r * uPow * trail;   // uPow .2, uScale 4
  vec2 p = vUv*2.-1.; float d = sin(-uTime + length(p*2.));
  vec2 uv = vUv + vec2(.7,.1)*s*d;
  vec3 c = vec3(texture2D(uVideo,uv).r, texture2D(uVideo,uv+uShift*s).g, texture2D(uVideo,uv+2.*uShift*s).b); // uShift .14
  float a = texture2D(uMask,vUv).a; if(a<.0001) discard;
  gl_FragColor = vec4(c,a);
}
```

---

## 15. Design tokens

```css
:root{
  /* color */
  --bg:#111111; --ink:#ffffff; --ink-2:#dddddd; --ink-3:#cccccc; --ink-4:#999999;
  --paper:#e0e0e0; --paper-ink:#000000;
  --track:#333333; --hover-pill:#666666; --err:#555555; --ph:#aaaaaa;
  --line-1:rgba(255,255,255,.15); --line-2:rgba(255,255,255,.25); --line-3:rgba(255,255,255,.30);
  --line-4:rgba(255,255,255,.40); --line-cursor:rgba(255,255,255,.45);
  --fill-btn:rgba(0,0,0,.20); --fill-btn-back:rgba(0,0,0,.25); --selection:rgba(255,255,255,.5);
  --accent-3d:#e0242d;                 /* [NV] solo dentro del 3D (núcleo de los "crio") */
  --grain-opacity:.10;                 /* .gl-sand, mix-blend-mode:multiply */

  /* tipografía */
  --font-ui:"Google Sans","Noto Sans JP",sans-serif;
  --font-jp:"Zen Old Mincho",serif;     /* body, peso 600 */
  --ls-ui:.02em; --ls-jp-read:-.06em;
  --fs-label:15px; --fs-label-sp:14px; --fs-sup:10.5px; --fs-sub:14px; --fs-sub-en:15px;
  --fs-btn-go:18px; --fs-btn-back:16px; --fs-sound:16px;
  --fs-gate-name:20px; --fs-gate-enter:22px; --fs-gate-sub:16px; --fs-gate-no:15px;
  --fs-contact-mail:70px; --fs-contact-mail-1200:40px; --fs-contact-mail-600:30px;
  --fs-contact-jp:16px; --fs-link:17px;
  --fs-panel-sub:24px; --fs-panel-jp:22px; --fs-panel-en:18px; --fs-close:18px; --fs-work:16px; --fs-pill:14px;
  --fs-404:100px;
  --lh-ui:1.4em; --lh-jp:1.6em; --lh-en:1.5em; --lh-sub:1.5em;

  /* espaciado / layout (px fijos; no hay rem ni clamp) */
  --edge:24px; --edge-sp:15px; --edge-close:36px; --edge-close-sp:20px;
  --panel-w:680px; --panel-w-pct:90%; --panel-pad-t:52px; --panel-pad-b:40px; --panel-indent:40px; --panel-indent-sp:30px;
  --head-h:420px; --head-title-w:122.5%;
  --gap-work:40px; --gap-work-set:80px; --gap-close:160px;
  --btn-go:124px; --btn-go-sp:100px; --cursor:20px; --cursor-voice:80px; --cursor-go:160px;
  --pill-w:200px; --pill-h:50px; --bar-w:100px; --bar-h:14px; --footer-w:460px; --footer-ring:80vh;
  --bp-1:1200px; --bp-2:1024px; --bp-3:800px; --bp-4:600px;

  /* radios y bordes */
  --r-pill:25px; --r-link-pill:20px; --r-round:50%;
  --bw-btn:3px; --bw-ring:2px; --bw-cursor:2px; --bw-underline:1px; --bw-underline-mail:2px;

  /* easings */
  --ease-mask:cubic-bezier(.65,.03,.49,.95);      /* reveal por máscara */
  --ease-out:ease-out;                             /* hovers CSS */
  --ease-p2-inout:cubic-bezier(.645,.045,.355,1);  /* ≈ power2.inOut (GSAP) */
  --ease-p2-out:cubic-bezier(.215,.61,.355,1);     /* ≈ power2.out (GSAP) */
  --ease-p3-inout:cubic-bezier(.77,0,.175,1);      /* ≈ power3.inOut */

  /* duraciones */
  --t-hover:.2s; --t-underline:.25s; --t-underline-link:.3s; --t-card:.4s; --t-cursor:.4s;
  --t-mask-title:.55s; --t-mask-body:.8s; --t-mask-delay:.25s;
  --t-contact-curtain:.5s; --t-scene:2s; --t-scene-back:1.7s; --t-enter-dolly:3s; --t-enter-fade:3.5s; --t-enter-blur:4.5s;
  --t-audio-xfade:2s; --t-wave-loop:2s; --t-ring-loop:4s; --t-hue-loop:6s; --t-stagger-voice:.1s;

  /* lerps por frame (con compensación _d) */
  --k-parallax:.01; --k-neck:.04; --k-scroll3d:.08; --k-cursor:.10; --k-mouth:.13; --k-detail-scroll:.20;

  /* z-index: el sitio no declara ninguno; apilado por orden de DOM */
  --z-canvas:auto; --z-grain:auto; --z-ui:auto; --z-detail:auto; --z-contact:auto;
}
```

---

## 16. Patrones reutilizables para skills

- `preloader-barra-progreso` — barra de 100×14 px con relleno `scaleX` en 5 hitos discretos (0.5 s) antes de la puerta; `setP()` en cada recurso crítico.
- `intro-boot-retro` — puerta `Enter / with Sound / without Sound` sobre el canvas ya corriendo, que desbloquea audio y dispara un dolly de cámara de 3 s; pill con relleno que sube.
- `hero-3d-interactivo` — cabeza glTF con huesos que sigue al mouse con doble lerp (0.10→0.04), modo idle, parpadeo y lip-sync fingido; todo el hero es un canvas.
- `cursor-custom` — retícula circular de 20 px (borde 2 px `.45`) con lerp 0.10 que crece a 80/160 px y se ancla al botón; oculta ≤1024 px.
- `cursor-con-etiqueta` — variante sin texto: estados por tamaño y anclaje al rect del elemento (`getBoundingClientRect`).
- `hover-subrayado-animado` — `::after` 1 px con `scale(0,1)→(1,1)` y `transform-origin` `right→left`, 0.25–0.3 s ease-out; variante invertida para el correo grande.
- `hover-boton-relleno` — pill con relleno `scaleY` que sube desde abajo (origin `top left → bottom left`, 0.2 s) y texto que invierte a `#000`.
- `shader-rgb-shift` — compositor final con separación RGB en 3 muestras (`effect.r·0.016`, factores 1/.6/.3) manejada por una textura de efectos.
- `shader-grano` — grano doble: `noise·0.16` en el shader y capa DOM `.gl-sand` (`multiply`, `opacity .1`) cuyo `background-position` salta aleatoriamente cada 2 frames.
- `shader-gradiente-noise` — ruido simplex 3D animado en un RT 512² compartido por todos los shaders; nebulosa fractal de 19 iteraciones en la escena 2.
- `shader-displacement-imagen` — miniaturas de video con ondas + RGB split solo donde pasó el mouse, usando una estela de quads en un RT 512².
- `hover-distorsion-webgl` — la distorsión de la miniatura se activa por proximidad del mouse (estela verde) y sube `waveScale 4→15.5` al abrir el detalle.
- `escena-3d-scroll-driven` — items 3D en serpiente `x = sin(y·0.0013)·240`, `y = −1200·i + scroll`, cámara fija y parallax de mouse.
- `scroll-virtual-webgl` — contenedor nativo `overflow-y:scroll` con altura fantasma calculada proyectando items 3D; `wheel` acumula `wheelY`, WebGL usa `lerp 0.08`; en móvil, transform con inercia 0.975.
- `transicion-pagina-webgl` — cambio de escena por warp polar con máscara de blobs rojo/verde en un RT 0.3× (2 s `power2.inOut`).
- `transicion-pagina-overlay` — overlay Contact con cortina `y −100%→0` (0.5 s `power2.inOut`) y contenido `top 47→50%`.
- `reveal-imagen-clip-path` — reveal DOM por `mask-image` bitmap con `mask-size 100% 0%→100% 100%` (0.55 s / 0.8 s `cubic-bezier(.65,.03,.49,.95)`); borde rasgado en vez de recto.
- `sonido-ambiente` — dos pistas `<audio>` en loop (bgm 0.3, bgm_rev 0.18) con crossfade de 2 s entre escenas y un tic de 1 s que sincroniza el motion.
- `toggle-sonido` — `Sound` con subrayado animado; OFF = `opacity .4`; "without Sound" en el gate; sin foco = pausa.
- `postprocesado-crt` — tilt-shift por `|y−0.5|·2.5`, aberración cromática, grano y fade desde negro en un único shader `display` con ≈ 7 RT.
- `particulas` — 340 puntos aditivos orbitando (escena 2) y 420 instancias `crio` con curl noise que reaccionan al hover del footer.
- `footer-tipografia-gigante` — footer a pantalla completa con título-imagen centrado, barra de 3 px, anillo `80vh` y partículas 3D (no tipografía gigante real, pero cumple el rol de cierre).
- `tipografia-display-gigante` — títulos didone condensados entregados como `webp` con `alt`, a 122.5 % del ancho del panel y recortados por él ("letras enterradas").
- `grid-editorial-columnas` — no aplica como grid; se usa un único panel de lectura de 680 px con sangría 40 px y texto JA/EN apilado.
- `texto-vertical-japones` — NO aplica de verdad (rotación 90° de la flecha lateral con `transform`, no `writing-mode`); se registra como variante de texto girado.
- `lista-indice-proyectos` — "What we made": 10 tarjetas 16:9 con póster en `grayscale(90%)` + trama halftone que se quita al hover y botón `View live`.
- `case-study-plantilla` — ventana de detalle con cabecera-imagen + panel `#e0e0e0`, entra por máscara; misma plantilla para manifiesto, casos y empresa.
- `menu-overlay-fullscreen` — Contact como overlay full-screen con correo a 70 px (variante de menú).
- `video-hero-autoplay` — NO aplica en hero; los videos solo viven en miniaturas (`VideoTexture`, `loop`, `muted`, `playbackRate 1.2`).
- `marquee-infinito` — cinta móvil de etiquetas (3 sets clonados, −0.3 px/frame, arrastrable con fricción 0.85).
- `drag-para-explorar` — la cinta móvil y el scroll táctil de Inside se mueven con el dedo (inercia 0.975).
- `boton-circular-anillo-giratorio` (nuevo) — botón `Inside/Return` de 124 px con anillo segmentado que gira 4 s linear y ripple de 1.4× al hover.
- `dolly-entrada-camara` (nuevo) — entrada con `z 2190→790`, rotación −80°→0 y fade/blur desde 1.5→0 en 3–4.5 s tras el click del gate.
- `lerp-compensado-framerate` (nuevo) — `_d = .95·_d + .05·dt/16ms` y lerps `1 − k·_d` para un feeling idéntico a 30/60/144 fps.
- `voz-audio-reactiva` (nuevo) — frases habladas (Howler sprite) con subtítulos temporizados, ondas radiales, polilínea FFT e iris reactivos; FFT falso si no hay sonido.
- `cambio-de-mundo-3d` (nuevo) — dos escenas three.js en RTs separados compuestas por un shader de pantalla que decide cuál se ve y cómo.

---

## 17. Evidencia, verificación e incertidumbres

> **Evidencia cruda no incluida en el repo.** Los archivos citados en este análisis (`hero.json`, `motion.json`, `fluid-type.json`, `css-analysis.json`, `network.json`, `all.css`, `extra/*`, `shaders-*.glsl`, bundles de JS, etc.) provienen de la captura original y **no se distribuyen**. Solo se incluyen las capturas de pantalla en `referencias/capturas/homunculus/`: `shots/`, las hojas `sheet-*.jpg` y los sondeos/imágenes citados en `probes/` y `extra/` (misma ruta relativa que en el texto; un nombre sin directorio se busca en esas carpetas). Cualquier otra ruta es solo trazabilidad y no se puede abrir.

### Cómo verifiqué
Leí ambos borradores completos, `hero.json`, `mobile.json`, `fluid-type.json`, `css-analysis.json`, `network.json`, `motion.json`, `outline-full.txt`, **todo `gl.css`** (1304 líneas), `raw.html`, `works.json`, y las partes relevantes de `extra/main.pretty.js` (clases del loading, firstShow, contact, sonido, cuello, scroll, checkDevice). Revisé con Read las hojas `sheet-intro`, `sheet-postgate`, `sheet-mobile`, `sheet-hover` y los sondeos `sheet-p2b-inside/items/detail/footer` y `sheet-p1b-voice`. No lancé sondeos nuevos.

### Afirmaciones contrastadas (≥ 30)
| # | Afirmación (origen) | Resultado |
|---|---|---|
| 1 | three.js r168 (B) | OK: `const $n="168"` |
| 2 | GSAP 3.15.0 core (B) | OK: `version="3.15.0"` |
| 3 | Howler 2.2.3 (B) | OK: cabecera del archivo |
| 4 | Sin Lenis/SplitText/Barba/IntersectionObserver/prefers-reduced-motion (B) | OK: 0 coincidencias en `main.js` |
| 5 | ScrollTrigger y Draco/KTX2/Meshopt falsos positivos (B) | OK: solo cadena de lookup / método de definición de `GLTFLoader`; nunca se instancian |
| 6 | `antialias:false`, `alpha:false`, clear `0x111111` (B) | OK en código (`antialias:!1,alpha:!1`, `setClearColor(1118481,1)`); `hero.json` dice `alpha:true` → sin resolver |
| 7 | DPR máx 1.75 (B) | OK: `Math.min(window.devicePixelRatio, 1.75)` |
| 8 | `_d = .95·_d + .05·e` con e acotado a 20 (B) | OK (`33158`) |
| 9 | Tablas `s090a = 1 − 0.1·_d` (B) | OK (`33166+`) |
| 10 | Cuello 16°/12°/4° (B) | OK (`28387–28389`) |
| 11 | Barra 100×14 `#333`, relleno blanco `top left` (A+B) | OK (CSS) |
| 12 | `setP`: `scaleX = pNum/5`, 0.5 s (B) | OK; pero solo 4 call-sites (`parts`, `modedl`, `crio`, `voice`) |
| 13 | `showStart`: bg 1.5 s Power2.easeInOut, gate 1 s delay .3 (B) | OK |
| 14 | `firstShow` UI: delay 1.5/1.8, etiquetas `2.4+0.1(i+1)` (B) | OK |
| 15 | Dolly 3 s z 2190→790, rot −80°, fade 3.5 s, blur 4.5 s (B) | OK (`camZ+1400`, `fColPow`, `fBlurPow`) |
| 16 | Pill Enter: 200×50, radius 25, borde 2 px .4, 22 px (A+B) | OK |
| 17 | Hover Enter 0.2 s ease-out, origins top/bottom left (A+B) | OK; el selector es `.loading-start:hover` (todo el bloque) |
| 18 | `without Sound` `bottom:20%`/15 %, 15 px `#999`, 0.25 s (A+B) | OK |
| 19 | Posiciones de etiquetas `calc(50vw ± 26vw/38vw)` x≈306/133/1054/1227 (A) | OK vs `outline-hero.txt` |
| 20 | Tamaño de etiqueta 15 px (A) | OK computado (CSS declara 16 px en el botón; el `p` mide 15 px desktop, 14 px cinta móvil) |
| 21 | Inside 124 px, `bottom:12.5%`, `right:calc(50% − 380px)` (A) | OK; (976,664) |
| 22 | Anillo 4 s linear, onda 2 s linear (A+B) | OK (`keyframes`) |
| 23 | `.gl-sand` multiply, opacity .1, salto cada 2 frames (A+B) | OK (`Xm`) |
| 24 | Subtítulo 15 px `#ddd` (A) | Parcial: base 14 px `#ccc`; `.top-jimaku-en` 15 px `#ddd` |
| 25 | Panel `#e0e0e0`, 680 px, padding 52/40, sBar 40×5 (A) | OK (CSS) |
| 26 | Máscara 0.55 s / 0.8 s + .25 s, `cubic-bezier(.65,.03,.49,.95)` (A+B) | OK (CSS + `css-analysis`) |
| 27 | Título al 122.5 %, `bottom:-2px` (A) | OK |
| 28 | `hue-anim` 6 s `10deg → −50deg` (A+B) | OK (`keyframes`) |
| 29 | Contact: cortina 0.5 s, set 0.8 s delay .2, top 47→50 % (B) | OK (`sf.open`) |
| 30 | Correo 70/40/30 px, subrayado 2 px, 0.25 s (A) | OK |
| 31 | Volúmenes bgm .30, rev .18 (`·0.6`), tic .02/.005 (B) | OK (`_vMax`, `_revScale`, `_vSEMax/Min`) |
| 32 | Wheel + `_wheelY` clamp (B) | OK (`33819`, `34619`) |
| 33 | Items `y=−1200·i`, `sin 0.0013` (B) | OK (`_sin = .0013`, `−1200*id`) |
| 34 | Inercia móvil `throwDis *= .975`, `2.2·Δy` (B) | OK |
| 35 | `checkDevice` con relación 0.68–0.76 (B) | OK |
| 36 | Contador `Power2.easeInOut` 57 / `easeOut` 41 (B) | **Corregido:** 58 / 45 |
| 37 | Videos de casos 14–58 MB (B) | **Corregido:** 15–60 MB (≈ 290 MB) |
| 38 | `.wScroll-trg` 32 285 px (A) | **Corregido:** estable = 6900 px (`p2b.out`); 32 285 es lectura previa a `onResize` |
| 39 | Meta description menciona WebGL/GLSL/VR; keywords en sitemap (A) | **Corregido:** description solo habla de web/interactivo/digital; las palabras clave están en `meta keywords` de `raw.html`; `sitemap.xml` es el 404 |
| 40 | `.detail-txt` "400 sintético" (A) | **Corregido:** solo hay Zen Old Mincho 600; sin síntesis |
| 41 | Hover de logo deforma la "h" (A) | **Rebajado a no confirmado:** no hay CSS/JS; diff de hover vacío |
| 42 | "o de homunculus convertida en anillo" (A) | **No confirmado:** en capturas se ve serif minúscula normal |
| 43 | Página 404 propia (A) | OK (CSS `.nf404-*`; contenido de robots/sitemap) |

### Correcciones hechas a los borradores
1. A: `.wScroll-trg` 32 285 px → 6900 px estable (B tenía razón); 32 285 viene de una lectura anterior al cálculo de `onResize`.
2. A: keywords/descripción atribuidos a `sitemap.xml` y a WebGL/GLSL en la description → están en `meta keywords` de `raw.html`.
3. A: "400 sintético" en `.detail-txt` → no hay síntesis; solo existe Zen Old Mincho 600.
4. A: deformación de la "h" en hover del logo → no confirmada (diff vacío).
5. A: "o convertida en anillo" en `homunculus` → no confirmado (serif minúscula normal).
6. A: etiqueta de voz 15 px vs CSS 16 px → aclarado: CSS declara 16 px en el botón, el `p` computa 15 px (desktop) y 14 px (cinta móvil).
7. A: subtítulo 15 px `#ddd` → base 14 px `#ccc`, la variante EN es 15 px `#ddd`; ≤800 px 14 px; ≤600 px 12/13 px.
8. A/B: hover de Enter ocurre sobre `.loading-start` (todo el bloque), no solo la pill.
9. B: conteo de eases 57/41 → 58/45; B: videos 14–58 MB → 15–60 MB.
10. B: "5 hitos del preloader" → 4 call-sites de `setP` en código (`parts`, `modedl`, `crio`, `voice`); el 5º se observa en runtime y no está localizado.
11. B/A: dos scrolls distintos (capa de Inside vs ventana de detalle con su propio wheel) separados explícitamente en §8.2.
12. A: "no hay `z-index`" no estaba dicho; añadido (0 declaraciones en `gl.css`), y `destyle.css 4.0.1` omitido por ambos, añadido a §12.
13. A: ubicación de `Return` (x 1276–1380) reconciliada con B (`bottom:42px; right:50px`, círculo al 86 %).

### Lo que queda dudoso
- Proveedor de hosting/cabeceras de caché: no capturado [NV].
- `hero.json → webgl.alpha:true` vs código `alpha:false` [P: false].
- Quinto hito del preloader no localizado [P].
- Móvil de Inside, detalles y contacto: no visto en captura (timeout de `p3-mobile`) [P/NV].
- Rojo exacto del 3D (≈ `#e0242d`) y tamaños 240–280 px de miniaturas: medidos a ojo/captura [NV/P].
- Fuente de los títulos-imagen: no identificable (lettering a medida o comercial) [NV].
- Scrollbar nativo en `.wList-page`/`.detail-page` (no estilizado, `overflow-y:scroll`; las capturas headless usan overlay) [NV].
- Opacidad exacta de `Sound` atenuado en escena 2 (la fija JS; `0.4` vía `muteOp`, el gris visible puede incluir otro estado) [P].
- Función visual exacta del panel `topPanel/top_block` (rejilla 28×68 px bajo la estela del mouse) [P].
- Interpretación de las mallas `crio` como espermas/células: visual; el archivo se llama `crio.glb` [P].
- `vMin 0.06` de audio: existe en el código; su uso exacto (atenuación durante voz) no verificado [P].

### Fallos de captura
`probes/p1` y `p2` fallaron parcialmente (`clickText` con timeout); `probes/p3-mobile` expiró a los 240 s (sin datos fiables de móvil en Inside; `trgH 46167` leído antes de `onResize`). `sheet-transition.jpg`, `sheet-inner1/2.jpg` y `sheet-scroll-a/b` no aportan información de interiores porque no hay páginas internas; las hojas de scroll del home solo muestran la cabeza reaccionando al mouse. Los tiempos de la intro en las capturas son aproximados (±300 ms) y lentos por la GPU; los tiempos reales salen del código. No hubo banner de cookies que ocultar.
