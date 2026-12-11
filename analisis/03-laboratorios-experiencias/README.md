# Laboratorios, experimentos y experiencias inmersivas — ADN de categoría

> Síntesis de tres análisis "del esqueleto a la piel": [p5aholic — Experiments](./p5aholic-experiments.md) (`experiments.p5aholic.me`), [Summer Afternoon](./summer-afternoon.md) (`summer-afternoon.vlucendo.com`) y [SBS — The Feed: Story Line](./sbs-storyline.md) (`sbs.com.au/storyline`).
> Pensado como base directa de una skill de diseño y construcción. Cada dato lleva el sitio de origen entre corchetes: **[P5]** p5aholic, **[SA]** Summer Afternoon, **[SBS]** Story Line. Los valores salen de los análisis; lo que es recomendación propia de esta síntesis está marcado como *(recomendación)*. Los snippets de esta guía son originales; los de los análisis también lo son y se enlazan.
> Convención heredada de los análisis: **[C]** confirmado en código/CSS/captura, **[P]** probable, **[NV]** no verificado.

---

## 1. Qué es este tipo de sitio, a quién va y qué tiene que lograr

### 1.1 Definición
Un sitio de esta categoría es una **pieza donde la experiencia es el fin**, no el vehículo de una conversión. No hay catálogo, no hay formulario de venta, no hay pricing. El visitante entra, juega, arrastra, explora o escucha, y se va con una sensación o con una historia. Los tres casos analizados comparten un rasgo estructural decisivo:

| Rasgo común | P5 | SA | SBS |
|---|---|---|---|
| **Pantalla única sin scroll de documento** | `.siteWrap` fixed 100vw×100vh; solo scroll virtual de una lista | `html, body {overflow:hidden; touch-action:none}`; la rueda no hace nada | `html, body, #root {position:fixed; overflow:hidden}`; la rueda no hace nada |
| **El canvas WebGL es el contenido** | Título 3D + tira de miniaturas + 34 piezas | Diorama 3D en tercera persona | Mural 2D/2.5D infinito, todo en WebGL |
| **UI DOM mínima** | H1 + índice + presets | 3 fichas + contador | Logo, emojis, teléfono (esquinas) |
| **Sin footer, sin menú, sin cookies** | Sí | Sí | Sí |
| **Sin CTA comercial** | Solo link a X/Twitter | Solo link al portafolio del autor | CTA de participación ("Leave your story.") y compartir |
| **Navegación = gesto** | Rueda → scroll virtual | Teclado/mouse/touch → mover al personaje | Arrastre → mover la cámara |

El corolario para la skill: **en esta categoría el "layout de página" se sustituye por un "estado de experiencia"**. Lo que en un sitio corporativo es una sección (hero, servicios, contacto), aquí es un estado: preloader → revelado → exploración → panel/toast → cierre. Los análisis lo dicen explícitamente [SA: ver [advertencia de lectura](./summer-afternoon.md); SBS: ver [3. Recorrido](./sbs-storyline.md#3-recorrido-de-la-home-sección-por-sección)].

### 1.2 A quién va dirigido
- **Comunidad creative-dev / WebGL**: ven el código, miden los shaders, comparten el link. P5 lo declara de forma literal ("mejorar mis habilidades de código y sentido del arte") [P5 §0].
- **Jurados de premios y curadores**: la pieza debe leerse como "oficio" en 10 segundos (intro cinematográfica, transición, cohesión de color) [SA §1.4].
- **Estudios, agencias y clientes que buscan perfil**: la autoría se firma discretamente (H1 "by keita yamada" [P5]; "– Vicente" con enlace a `vlucendo.com` [SA]). Es CTA indirecto de empleabilidad.
- **Público que juega o participa**: Summer Afternoon es disfrutable sin saber de WebGL (5 secretos, contador "0/5"); Story Line pide participación real (teléfono 1800 843 3333, 110 testimonios) [SA §1.1; SBS §1.1].

### 1.3 Qué tiene que lograr (objetivos de comunicación)
Sin objetivos de negocio comerciales, los objetivos son de **reputación, afecto y difusión**:

1. **Demostrar oficio** en el primer minuto: P5 con el título 3D extruido y 34 piezas propias; SA con 43 shaders y LUT 3D; SBS con glitch VHS, lente de postproceso y muelles en toda la UI.
2. **Provocar una emoción coherente** con una metáfora única: P5 = diario visual numerado de noche; SA = tarde de verano cálida y contemplativa; SBS = "Story Line = línea telefónica = renglón".
3. **Convertir el descubrimiento en juego o en archivo**: un objetivo mínimo (5 secretos [SA]), un índice cronológico de 34 piezas [P5] o navegación por emoción ("Take me to a story of" + 6 emojis [SBS]).
4. **Ser compartible**: deep link estable por pieza (`/day/034/` [P5]; `/storyline/<id>` con layout determinista por semilla [SBS]); OG completo en los tres; SBS añade botones de compartir.
5. **Dejar firma**: el autor o la marca queda identificado sin vender nada.

*(recomendación)* Antes de diseñar, escribir en una línea: **"el visitante hace X, siente Y y comparte Z"**. Si X no es un gesto concreto (arrastrar, caminar, escuchar), la pieza es un portafolio, no un laboratorio.

---

## 2. Tabla comparativa

| Campo | [p5aholic — Experiments](./p5aholic-experiments.md) | [Summer Afternoon](./summer-afternoon.md) | [SBS Story Line](./sbs-storyline.md) |
|---|---|---|---|
| **Subtipo** | Laboratorio-archivo (34 piezas numeradas) | Juego/diorama explorable | Documental interactivo participativo (editorial/archivo) |
| **Concepto** | Diario visual numerado: DAY001 → DAY034 (2018–2021), índice-póster sobre paisaje tipográfico 3D | Niño con sombrero de paja en un pueblo costero, 5 secretos, audio por zonas, multijugador ambiental | 110 testimonios COVID-19 (57 video + 53 audio) en un mural arrastrable; "Story Line" = línea telefónica |
| **Firma visual** | Índice a 12.5vw ultra condensado + título 3D extruido monocromo + cortinillas blancas + cursor `difference` | Ilustración 3D low-poly con rampas toon + LUT 3D; UI de "papel recortado" a 10° con sombra dura beige | Papel reciclado `#F9F9F9` con renglones blancos de 2 px, tickers de texto, mosaicos de fotos, único acento rojo `#AD0000`, cursor-píldora negra |
| **Stack** | Nuxt 2 / Vue 2 / Vuex, three r136 (2 canvas), GSAP 3.9.1 + CustomEase, scroll virtual propio, ticker propio | Vite, Svelte 3 (UI), three r148 + framework propio, GSAP 3.11.3 (reloj maestro), postprocessing (SMAA), three-mesh-bvh, Draco + KTX2, WebAudio, WebSocket | CRA (webpack 4), React 16.13, react-three-fiber 4.2.17, three r116, postprocessing, troika-three-text, react-spring, react-use-gesture, MobX, WebAudio `AnalyserNode` |
| **Tipografías** | Aventa 400 (UI), Arges Condensed Black (índice), Oroban Masuria Italic (números); woff2 self-hosted | Stylish 400 (única familia y peso, sin subset: 957 KB) | Neue Machina (Pangram Pangram): Regular/Bold DOM, Light/Bold en WebGL (troika); título como PNG |
| **Paleta** | `#0F0F0F` fondo · `#FFFFFF` UI · `#5A5A5A` front 3D · 7 temas (`#0F0F0F`, `#646464`, `#050D19`, `#A3B1BF`, `#BFA3AA`, `#F00A0A`, `#0A0AF0`) | Papel `#FFFDF8` · lavado `#FFF9EE` · ficha `#F9EFDC` · tinta `#716C66` · hojas `#F9F2E4`/`#BAB3A5` · texto `#989389`; escena: cielo `#54A4E1`→`#CAE4EF`, coral `#EA927A` | Papel `#F9F9F9` · blanco `#FFFFFF` · tinta `#000000` · rojo REC `#AD0000` · aurora `#6894AB`/`#FFAE00` (solo GPUs buenas) |
| **Motion** | Cortinilla blanca por bloque (0.8 s, `cubic-bezier(.6,.1,.1,1)`), scroll exponencial (alpha 10), cursor punto ×2.5/×3.5, título 3D 3.2 s | Revelado por máscara de luminancia en espiral (4 s lineal) + dolly 6 s `inOut3` (`cubic-bezier(.6,0,0,1)`); UI que "entra como papel" (2 s); botones que se hunden 2 px (.15 s) | Cámara con muelles (200/40), zoom por velocidad (z 5.5→10), glitch VHS/entrelazado, lente, ventana negra 8°→0° (2000 ms easeInQuint), hovers de "señal inestable" 50–100 ms |
| **Interacción primaria** | Rueda (virtual), hover, presets de tema | Teclado WASD, mouse (steering/parallax), touch (joystick flotante), gamepad | Arrastre/swipe; clic en historia; emoji → historia aleatoria |
| **Sonido** | No | Sí (5 mp3, crossfade bosque↔playa por X, ducking ×.4) | Sí, es el contenido (53 notas de voz + 57 videos con sonido, FFT visual) |
| **Móvil** | **Bloqueado por user agent** (aviso a pantalla completa) | Misma experiencia completa, 1 breakpoint (1200 px) | Misma experiencia; HUD reducido (≤768, ≤1000, landscape ≤1024 oculta todo) |
| **Peso inicial** | 1,280 KB / 53 recursos | 8,044 KB / 82 recursos (≈15.7 MB decodificados) | 1,895 KB / 44 recursos (medios bajo demanda) |
| **Complejidad** | 4/5 (home 3/5; las 34 piezas elevan) | 5/5 (motor 3D + arte propio) | 5/5 (WebGL, layout determinista, audio/video) |
| **Accesibilidad** | Sin landmarks/foco/teclado/reduced-motion; contraste 19.17:1 por defecto | `div tabindex=0` con foco visible 3 px; sin ARIA; sin reduced-motion; texto 2.7–3.1:1 | Sin landmarks/headings; emojis y Return no operables con teclado; captions siempre activos |

---

## 3. Arquitectura de información y estructura de home recomendada

### 3.1 Arquitectura típica
- **App de pantalla única** (SPA) con capas apiladas: `canvas` abajo, UI DOM encima, `pointer-events: none` en contenedores y `auto` en hijos [SBS `.hRBsWH`; SA; P5 `.canvasContainer`].
- **Pocas rutas, todas del mismo canvas.** P5: 36 rutas (`/`, `/about/`, 34 × `/day/NNN`) con canvas persistentes [P5 §2.2]. SA: ninguna ruta, solo estados [SA §2.4]. SBS: `/:id?` con `history.push` y cámara que vuela, sin transición de página [SBS §2.2].
- **Navegación sin menú.** Los tres eliminan header/hamburguesa/footer; la navegación es el gesto más 1–3 controles flotantes.
- **Los créditos y la firma viven bajo demanda o en una esquina** (panel Info de SA, handle vertical de P5, logo de SBS).
- **Estados explícitos** (conviene dibujarlos como máquina de estados antes de diseñar):

```
[Preloader] → [Revelado / intro] → [Exploración + HUD] ⇄ [Panel / Toast / Historia activa]
     └─ (sin WebGL2/navegador no soportado) → [Fallback]
```

### 3.2 Estructura de home recomendada (secciones = estados, en orden)

| # | Estado / "sección" | Contenido | Para qué sirve | Referencia |
|---|---|---|---|---|
| 1 | **Preloader** | Marca mínima (palabra, título o auricular) + indicador infinito; sin porcentaje | Esconder la carga sin romper el tono | P5 "LOADING" + barra 2 px; SA título 2 líneas + spinner; SBS auricular + círculo rojo |
| 2 | **Revelado / intro** | Transición cinematográfica del fondo vacío a la escena | Primera impresión de oficio y de tono | SA máscara en espiral; SBS ventana negra que gira; P5 cortinillas + barrido 3D |
| 3 | **Portada / enunciado** | Una frase que dice qué es y de quién (H1 o title card) | Contexto en 3 segundos | P5 H1 de 3 líneas; SBS wordmark + título + 2 párrafos en canvas; SA ninguno (el mundo es la portada) |
| 4 | **Exploración** | El contenido interactivo: índice, mundo o mural | Es la razón de ser | P5 índice de 34 filas; SA calle del pueblo; SBS mural de tickers y clusters |
| 5 | **HUD mínimo** | 1–3 controles + contador o CTA | Control, progreso, participación | SA nav 3 fichas + "0/5"; SBS 4 esquinas; P5 presets + handle |
| 6 | **Detalle de pieza** | Visor a pantalla completa con chrome efímero | Ver una pieza sin ruido | P5 `/day/NNN`; SBS historia de video/audio; SA toast de secreto |
| 7 | **Panel de créditos / about** | Firma, agradecimientos, enlace de salida | Autoría sin footer | SA panel Info; P5 `/about/` (4 frases en escalera) |
| 8 | **Cierre / recompensa** | Agradecimiento, no premio | Dar remate emocional | SA "Congrats" al 5/5; SBS "Leave your story." permanente |
| 9 | **Fallback** | Aviso estilizado en una línea | Honestidad cuando no hay WebGL2 o móvil | SA `Unsupported`; SBS `.fail-message`; P5 aviso móvil |

### 3.3 Variantes vistas
- **A. Índice-archivo (P5).** Pantalla partida 50/50: enunciado a la izquierda, lista gigante a la derecha, escena 3D de fondo; cada entrada abre un visor a pantalla completa con URL propia. Ideal para **colecciones numeradas** de piezas independientes.
- **B. Mundo explorable (SA).** El canvas *es* la home; la UI son 3 fichas. Estados como capas (loader, panel, toast). Ideal para **juego, diorama o narrativa espacial**.
- **C. Mural arrastrable (SBS).** Un plano infinito con cámara; el contenido se descubre arrastrando; navegación secundaria "emocional"; cada pieza tiene deep link. Ideal para **archivos de contenido de usuario** (testimonios, fotos, audio).
- **Cuál elegir:** si hay N piezas separadas → A; si el recorrido en sí es el contenido → B; si hay mucho contenido homogéneo y participativo → C.

---

## 4. Sistema visual común y variaciones

### 4.1 Layout y grid
- **Principio común: composición bloqueada al viewport, sin grid de columnas CSS.** SA: `gridTemplates {}` y capas absolutas; SBS: sin `grid`, sin `clamp()`; P5: sin breakpoints de ancho [P5 §4; SA §4; SBS §4].
- **Tres maneras de escalar:**
  - **vw/vh puros (P5):** retícula modular de 60×60 (`--u: calc(100vw/60)` = 24 px; `--r: calc(100vh/60)` = 15 px @1440×900); H1 `3.14vw`, títulos `12.5vw`, fila `10.5vw`. Todo escala como póster [P5 §4.2].
  - **px fijos con un solo escalón (SA):** breakpoint único `@media (max-width:1200px)` (8 reglas); márgenes HUD 35→20 px; paneles 720×432 [SA §4].
  - **Unidades de mundo 3D (SBS):** renglón de 1 u ≈ 21 % del alto; HUD DOM con 30 px de margen (15 px abajo en móvil) [SBS §4].
- **Márgenes de anclaje recurrentes:** 48 px (3.3333vw) P5; 35/20 px SA; 30/15 px SBS. *(recomendación)* HUD a 30–35 px del borde en desktop y 15–20 px en móvil.
- **Espacio negativo dominante:** ≈55 % de la pantalla sin UI en P5 [P5 §4.5]; 99 % escena en SA [SA §4]; ≈50 % de las tarjetas vacías en SBS [SBS §4.6].
- **Contenedores de texto cortos:** `max-width: 600px` en panel y toast de SA; H1 en 3 líneas en P5.

### 4.2 Tipografía (escalas reales)

| Rol | P5 (@1440) | SA (@1440 / ≤1200) | SBS (@1440 / móvil) |
|---|---|---|---|
| Display / índice | Arges Black Condensed **12.5vw = 180 px**, lh 1, uppercase | — (sin display; loader 50 px) | "Story Line." como PNG, cap ≈11.9vh |
| Enunciado / título | Aventa **3.14vw = 45.2 px**, lh 1.15, uppercase | h1 **45 / 32 px**, lh 1em, −.03em | párrafo portada ≈**25 px** (0.132 u) / 20.5 px |
| Cuerpo | about = 3.14vw | p **30 / 25 px**, −.03em | ticker ≈26–30 px, 60–70 px activo |
| UI / etiquetas | link/handle **18 px**; botones del visor 3vh; números Oroban Italic **22 px**, +.04em | contador **33 / 27 px**, −.05em | CTA/píldora **19.2 / 12.8 px** |
| Preloader | "LOADING" 32 px | 50 px, lh .8em | sin texto |
| Escala | 3 tamaños protagonistas muy separados (180/45/18–22), no modular | 2 escalas fijas con razón móvil/desktop .71–.83 | HUD fijo; texto WebGL escala con el alto del viewport |

Reglas comunes extraídas:
- **Pocas familias, mucha diferencia entre tamaños.** P5 usa tres voces (geométrica + condensada negra + serif itálica solo para números/folios); SA una sola familia y un solo peso con jerarquía por tamaño y tono de gris; SBS una sola familia con pesos 200/300/400/700.
- **Mayúsculas por CSS** (P5) o sentence case con punto final (SBS: "Drag to explore.").
- **Tracking:** normal en P5 (solo +.04em en números); negativo en SA (−.03em texto, −.05em contador); 0 en SBS.
- **Sangría óptica** `margin-left: -0.04em` en textos grandes [P5].
- **Texto como imagen o como WebGL** cuando es pieza de identidad: título 3D desde SVG [P5], título PNG [SBS], texto SDF con troika [SBS].
- **Fluidez:** ninguno usa `clamp()`; la fluidez viene de vw/vh [P5], de un escalón [SA] o de la cámara 3D [SBS].
- **Alternativas gratuitas** (de los análisis): P5 → Urbanist/Outfit (UI), Big Shoulders Display/League Gothic (display), Instrument Serif/Cormorant Garamond italic (números). SA → Stylish subseteada a Latin, Gowun Dodum, Alegreya Sans, Overlock. SBS → Unbounded 800–900, Archivo `wdth 125`, Space Grotesk.

### 4.3 Color (paletas reales y su lógica)

| Sitio | Estrategia | Valores |
|---|---|---|
| **P5** | Monocromo nocturno + 7 temas que recolorean solo WebGL; la UI sigue blanca | Fondo `#0F0F0F`, UI `#FFFFFF`; temas back/front: Ash `#0F0F0F/#5A5A5A`, Dark Navy `#050D19/#ADBACC`, Vivid Red `#F00A0A/#8C0000`, Vivid Blue `#0A0AF0/#00008C`… (tabla completa en [§6.2](./p5aholic-experiments.md#6-color-superficies-y-texturas)) |
| **SA** | Papel cálido + UI crema + escena pintada con rampas y LUT; acentos coral/durazno | UI `#FFFDF8`, `#F9EFDC`, `#716C66`; escena (pantalla): `#54A4E1`, `#ADB5B6`, `#75A58C`, `#EA927A` |
| **SBS** | Papel gris claro + negro + blanco + un solo acento rojo; el color real lo ponen las fotos | `#F9F9F9`, `#FFFFFF`, `#000000`, `#AD0000` |

Lecciones de color:
1. **Un acento o ninguno.** SBS usa `#AD0000` en <1 % del frame y lo repite en punto del título, REC, círculo del teléfono y esfera del audio. P5 no usa color salvo el que el usuario elige.
2. **Fondo del lienzo = fondo del documento** para que la transición loader→escena sea invisible: SA `uInitialColor #FFFDF8` = `body`; P5 clear color de WebGL = back del tema.
3. **Randomizar solo el matiz y fijar S/L** mantiene cualquier resultado dentro de la paleta: SA `setHSL(h, .4, .3)`, siempre `hsl(h, 25 %, 57 %)` en sRGB [SA §6.2].
4. **Los HEX de uniforms no son los de pantalla.** En SA `uColorSky #248FD5` se ve como `#54A4E1` (lineal + LUT). Para replicar, muestrear la captura, no el uniform [SA §6.3].
5. **Temas contra contraste:** los temas Pale Blue y Pale Pink de P5 dejan el texto blanco en 2.19:1 y 2.32:1 (fallan AA). Si se ofrecen temas, calcular el color del texto por tema o aplicar `mix-blend-mode: difference` *(recomendación)*.
6. **Sacrificar contraste por atmósfera tiene costo:** SA tiene texto en 2.74:1 (falla AA); SBS tiene HUD negro invisible sobre video oscuro. Sugerencia verificada en SA: oscurecer a `#7A766E` (≈4.06:1 sobre `#F9F2E4`) conserva el tono.

### 4.4 Imagen, 3D y medios
- **Cero `<img>` o casi cero en el DOM**: toda la imagen vive en WebGL [P5 §7.1; SA §7; SBS §7].
- **Sin fotografía propia en P5 y SA**; SBS usa fotogramas de video casero (JPG 256/512 px).
- **Tratamientos de imagen WebGL:**
  - P5: duotono por luminancia con los colores del tema (`mix(back×1.1, front×1.1, luminancia)`) sobre miniaturas webp 1024×576 en grisalla, plano ondulado con senoide en Z.
  - SA: rampas toon (`ramps.png` 256×256, 100 filas, una por material) + **LUT 3D** (575 KB) + niebla en HSV (40→300 u).
  - SBS: fotos que entran como "negativo gris" (inverse 1, saturation .1, contrast .3, brightness .1) y se revelan en 1.5–3.5 s aleatorios; esquinas redondeadas por alpha map.
- **Iconografía mínima y propia:** SA 4 SVG redondeados contra-rotados a −10° dentro de fichas rotadas 10°; SBS 6 emojis de línea de 0.7–0.9 KB; P5 solo flecha tipográfica y puntos de color.
- **Sin modelos GLB en P5 ni SBS**; SA tiene 58 `.bin` propios con Draco (696 KB) y 8 texturas KTX2 (2.6 MB).

---

## 5. Sistema de movimiento común

Los tres evitan los patrones de "scroll animado". El movimiento sigue el **input directo** (arrastrar, caminar, mover el mouse) y la **entrada coreografiada** de la UI.

### 5.1 Preloader

| Sitio | Qué es | Valores | Notas |
|---|---|---|---|
| **P5** | Palabra "LOADING" 32 px con barra de 2 px en bucle | Barra `translate3d(-100%)`→`100%`, **1.6 s infinite, `cubic-bezier(0.4,0.1,0.2,1)`**; salida: opacity 0 en 0.6 s + `x:"100%"` en 1.2 s (CustomEase `easeOut`); **mínimo 1.0 s por temporizador** (`sleep(1)` + `sleep(.8)`), no espera assets | Riesgo documentado: si las miniaturas tardan, la tira aparece vacía |
| **SA** | Título 2 líneas 50 px `#BDBCB8` + spinner circular Material 54×54 | Rotación 0→270° linear + `stroke-dashoffset` 187→46.75→187, `--spin-duration: 2.5s`; salida: fade 750 ms `cubicInOut` + 250 ms de espera | Lo dispara la carga completa (~8 MB), no un temporizador; sin "Enter" |
| **SBS** | Auricular negro + arco de 1 px; luego círculo rojo `#AD0000` ≈60 px | Arco `stroke-dasharray: 20px 350px`, **0.25 s linear infinite**; `useTransition({trail:333})`; lo termina Suspense | `body` con `pointer-events:none` mientras carga |

Patrón: **indeterminado, sin porcentaje, marca muy discreta**, con el color del lienzo como fondo.

### 5.2 Revelado de la escena (el "momento de oficio")
- **SA:** triángulo a pantalla completa con máscara de luminancia en espiral (`transition-intro.jpg` 2048², umbral casi duro `margin .001`), `uTransition` 0→1 en **4 s `none`** con zoom de máscara 1→2×; en paralelo dolly de cámara +12 u→0 en **6 s `inOut3`**; controles y audio a +1.5 s; HUD a +2.5 s; parallax+shake a +4 s [SA §8.1].
- **SBS:** SVG blanco + rect negro `rx=25` con `mix-blend-mode: screen`; crece de 0 a `max(w,h)+40` y gira **8°→0° en 2000 ms `easeInQuint`**; cámara arranca a +600 ms (z −24→5.5, spring 300/120; roll −0.15π→0, spring 20/20) [SBS §3.2, §8.1].
- **P5:** cortinillas blancas rectangulares por bloque de texto + barrido en Z del título 3D de **3.2 s** (tira de miniaturas 1.6 s) con CustomEase `easeOut` [P5 §8.1].
- Patrón: **la escena aparece "pintada"** desde un punto (SA, centro), una ventana (SBS) o bloques (P5), nunca con un simple fade.

### 5.3 Scroll (o su sustituto)

| Sitio | Mecanismo | Valores |
|---|---|---|
| **P5** | Scroll virtual propio: `wheel` capture + `preventDefault`, clamp ±500, `translate3d` | `pos = target + (pos − target)·exp(−10·dt)`; alpha 10 → 0.846 por frame a dt 1/60 (15.4 % de la distancia restante por update); `progress = scroll/max` alimenta la tira 3D |
| **SA** | No hay scroll; **cámara perezosa** de tercera persona | lerps `1−(1−k)^ratio`: rotación .075, zoom .05, pan .15, sigue rumbo .03/.025; parallax ±6.75°/±4.5° (lerp .035); shake `(.08,.08,.02)` rad |
| **SBS** | **Arrastre de cámara** `useDrag` sobre `body`; ganancia ±15 u por ancho de pantalla | muelles xy 200/40 (browsing), 100/40 (active); **zoom por velocidad** z 5.5→10 (móvil 6.1→2.5), regreso 300/120; parallax 400/50 |

Patrón: **el "scroll" es siempre una variable continua suavizada** (exponencial, lerp o muelle) que gobierna una escena. Ninguno usa Lenis, Locomotive ni ScrollTrigger (confirmado en los tres análisis).

### 5.4 Reveals y entradas de UI

| Patrón | Valores | Sitio |
|---|---|---|
| **Cortinilla blanca por bloque** (`cover-wrap`) | Entrada: wrap `opacity 0→1` + `translate3d(0,10%,0)→0` **0.8 s `cubic-bezier(.6,.1,.1,1)`**; `::after` blanco `translate3d(0,−101%,0)` **0.8 s, delay 0.4 s**. Salida: `cover-in` 0.8 s `(.3,.1,.2,1)`, luego wrap fade 0.4 s con delay 0.8 s. Sin stagger | P5 |
| **Texto línea por línea** (`p{overflow:hidden}` > `span` a `y:101%`) | `y:"101%"→"0%"`, **0.9 s**, `easeOut`, **stagger .045**; salida `-101%`, 0.6 s, stagger .025 | P5 (about) |
| **Tarjeta "papel apilado" en cascada** | `scale 0, rot −40°` → `scale 1, rot 1°` (toast .5°), **2 s `inOut3`**, delays **.20 / .35 / .95 / 1.50 s** (sombra → hoja → botón → texto), texto fade .75 s | SA |
| **HUD que entra por deslizamiento** | `x 80→0`, 1.5 s `power2.out`, delay 2.5 s; salida `x:80`, .75 s `inOut1` | SA |
| **HUD que se "corta" por ancho** | `width` 0→contenido con `overflow:hidden`, 800 ms `easeOutQuint` | SBS |
| **Tickers "descodificándose"** | distorsión/pixelado 1→0, **2000 ms easeOutQuint**, delay 500–1000 ms aleatorio; opacidad 500 ms | SBS |
| **Foto que sale del negativo** | 1500 + 2000·rand ms, delay 100 ms·i; velo blanco 1000 ms easeOutQuint, 200 ms·i | SBS |
| **Intro del título** | glitch 1→0 en 1500 ms `easeOutCubic`, delay 1200 ms | SBS |

### 5.5 Hovers y micro-interacciones

| Elemento | Comportamiento | Valores | Sitio |
|---|---|---|---|
| Título del índice | Sólido → contorno fantasma (dos spans, `-webkit-text-stroke:1.5px`) | `.fill` opacity 1→0; `.outline` 0→**.35**; **0.3 s `cubic-bezier(.3,.1,.2,1)`**, solo `@media (hover:hover)` | P5 |
| Ficha de UI | Escala en hover, hunde 2 px al presionar | hover `scale 1.1`; press `x:2,y:2` + sombra a 0; **.15 s `power2.out`**; hover solo con `pointerType==="mouse"` | SA |
| Enlace firma | Guion `::before` 13×3 px que se encoge | `scaleX(.65)`, **.4 s `cubic-bezier(.5,0,.1,1)`**, `transform-origin:0 50%` | SA |
| Iconos/emoji | Relleno negro + `invert` | **in .005 s, out .4 s** (`transition-duration` distinta en `:hover`) | SBS |
| Logo / píldora teléfono | Parpadeo de señal | `invert 0→40 %→0` a **0.05 s linear**; `#FFF↔#EFEFEF` a **0.1 s linear** | SBS |
| Botón magnético (swatch) | El botón sigue 20 % del offset y atrapa al cursor | `k=0.8`, `k2=1.2`, área 64 px, resorte alpha 10 | P5 |
| Foto en mural | Escala .93→.85 + pulso crema `rgb(250,235,175)` | muelle `config.slow` | SBS |
| Mundo 3D | Pasto que se aparta, viento intermitente, cables que ondean | radio `fit(vel,0,.01,0,1.25)` u; amplitud ∝ `(sin(t·(.4+.2·seed)+seed·120.2)+1)/2` | SA |

### 5.6 Cursor
- **P5:** punto blanco 15 px con `mix-blend-mode: difference`, lag exponencial alpha 40 (`exp(−40/60) = 0.513`), estados por clase: `on-title` ×3.5, `on-text` ×2.5, `on-color` ×3.5 + opacity .15; transición 0.3 s `(.3,.1,.2,1)`. Oculta el cursor nativo (`body.no-cursor`).
- **SBS:** cursor DOM encima del nativo (no lo reemplaza), spring 500/50, y es un **narrador**: píldora negra "Drag to explore." → "Nombre — Lugar" (Bold + Regular 19.2 px, `10px 25px`, radio 100 px) → anillo 110 px con X y progreso → "Return to Story Line.". Se voltea a la izquierda a ≤150 px del borde derecho.
- **SA:** sin cursor custom; el mouse es **controlador** (parallax ±6.75°/±4.5°; presionado = steering con 200 px de velocidad máxima; clic derecho corto <.5 s = salto).
- Patrón: o el cursor **se invierte con el fondo** (P5), o **narra** (SBS), o **controla** (SA). Nunca es decorativo.

### 5.7 Transiciones
- **Entre piezas (P5):** SPA `mode:"out-in"`, `css:false`, hooks con `sleep(s)`. Home→Day: leave **1.6 s**; el título 3D sale en **3.6 s** (tira 1.8 s); canvas de la pieza fade 0.9 s; Day→Index: espera 0.6 s y reaparece el título en 3.2 s. Los canvas son **persistentes**.
- **Entre estados (SA):** abrir Info = HUD sale (`x:80`, .75 s) → overlay del shader `mix(color, #FFF9EE, t·0.9)` en **1 s `power2.inOut`** → tarjeta en cascada → audio ×.4 en 1.35 s. La escena sigue animándose debajo.
- **Entre historias (SBS):** no hay transición de página; cámara con muelles (xy 100/40, z 40/30), **lente 1→0** al enfocar una historia ("el mundo se aplana") y 0→1 al cerrar.

### 5.8 WebGL y shaders
- **P5:** título extruido desde SVG (`ExtrudeGeometry` depth 30, sin luces, `pow(uv.y,5)` para degradado de profundidad, wipe por hundimiento en Z con `smoothstep(leave−.4, leave, xmap)`); tira de miniaturas en `CanvasTexture` 1936×288 con onda `10·(1+sin(x·.04−t))·.5`; **N piezas → 1 canvas** vía `WebGLRenderTarget` MSAA ×8 + quad de ajuste de aspecto; DPR ≤1.5 (fondo) / ≤2 (piezas); sin postprocesado [P5 §8.7].
- **SA:** pipeline escena→RT→**triángulo final** (LUT 3D tetraédrica + reveal + lavado) → SMAA; 57 fuentes de shader (43 `ShaderMaterial`); sombra CSM (dinámica 2048² ±12 u + estática 8192² desktop/4096² móvil); **Adaptive DPR** (`dprMinLimit .7`, <30 fps → −.1, ≥60 → +.1, corte tras 4 ping-pongs); pájaros GPGPU; WebGL2 obligatorio [SA §8.7].
- **SBS:** `EffectComposer` con lente (`K1 = −0.11·strength`, matemáticamente *pincushion*) y aurora aditiva (azul/naranja, solo GPUs buenas); glitch `AudioStoryMaterial` (UV desplazado cuantizado cada .033 + `discard` por `mod(gl_FragCoord.y, N)`); texto troika en RT 512×256 a **30 fps**; degradación `we()` 0/1/2 por renderer string [SBS §8.7].
- **Denominador común:** *ninguno depende de efectos pesados de postprocesado genérico*; los efectos son shaders propios pequeños y específicos, y los tres **limitan o adaptan el DPR**.

### 5.9 Tokens de easing y duración (resumen utilizable)

| Token | Valor | Sitio |
|---|---|---|
| Easing UI general | `cubic-bezier(.3,.1,.2,1)` (9 usos) | P5 |
| Easing de entrada | `cubic-bezier(.6,.1,.1,1)` (5 usos) | P5 |
| Easing firma | `inOut3` = `cubic-bezier(.6,0,0,1)` (×7) | SA |
| Easing de link | `cubic-bezier(.5,0,.1,1)` | SA |
| `power2.out` ≈ `cubic-bezier(.33,1,.68,1)` | micro-interacciones .15 s, HUD 1.5 s | SA |
| `easeOutQuint` ≈ `cubic-bezier(.22,1,.36,1)` | etiqueta, barra, velo, tickers | SBS |
| `easeInQuint` ≈ `cubic-bezier(.64,0,.78,0)` | máscara de intro 2000 ms | SBS |
| CustomEase `easeOut` | `M0,0 C0.2,0.1 0.282,0.674 0.44,0.822 0.632,1.002 0.818,1.001 1,1` | P5 |
| Micro | **0.15 s** (SA), **0.3 s** (P5), **0.005/0.4 s** (SBS) | — |
| Entrada de UI | 0.8–0.9 s (P5), 2 s (SA), 0.8–2 s (SBS) | — |
| Muelles (mass 1) | cámara 200/40 · z 300/120 · cursor 500/50 · lente 40/30 | SBS |

### 5.10 Sonido

| Sitio | Rol | Valores |
|---|---|---|
| **P5** | No hay | `audioContexts: 0` |
| **SA** | Ambiente + SFX mínimo | 5 mp3; master **.25** (`setTargetAtTime τ=1 s`); crossfade bosque↔playa `fit(x,35,65,0,1)`; ducking **×.4** (1.35 s) al abrir paneles; arranca muteado y se activa al primer gesto; pestaña oculta → 0 |
| **SBS** | El sonido es el contenido | `AnalyserNode` → 6 trazos de 128 puntos; fallback `muted` → `failed` con botón play/unmute; onda procedural en móvil/Safari/Intel-DX |

Regla común: **el audio nunca arranca solo sin un gesto** y siempre hay fallback visible.

---

## 6. Componentes imprescindibles de la categoría

| Componente | Especificación de referencia | Sitio |
|---|---|---|
| **Preloader indeterminado** | Marca + indicador infinito sobre el color de lienzo; salida con máscara/fade; evitar duración mínima artificial si hay carga real | P5 (`.loading`, z 9999), SA (`#loader`), SBS (`.eXzlnr`, z 999) |
| **Revelado de escena** | Máscara animada (luminancia, ventana o bloques) de 2–4 s con borde casi duro | SA, SBS, P5 |
| **Enunciado / title card** | 1–3 líneas que dicen qué es y de quién; calibrado para llenar la caja (P5: 3.14vw ajustado a "WEB GRAPHIC EXPERIMENTS") | P5 H1; SBS title card en canvas |
| **Índice de piezas** | Fila de 10.5vw con título 12.5vw (`margin-top:-1.3vw`, `overflow:hidden`), número itálico volado `align-items:flex-start`; hover = contorno fantasma | P5 (ver [§9](./p5aholic-experiments.md#9-componentes-inventario-y-especificaciones)) |
| **Selector de tema / personalización** | 7 swatches (17 px visibles en zona 624×110) con magnetismo y tween de 1.2 s `sine.inOut`; persiste en `localStorage` | P5; SA ficha de color aleatorio |
| **Cursor de estados** | Punto 15 px `difference` (P5) o píldora/anillo/Return (SBS) | P5, SBS |
| **HUD mínimo** | Ficha 32×32 `rotate(10deg)`, radio 5, `box-shadow:2px 2px 0`, icono contra-rotado (SA); esquinas a 30 px con `pointer-events:none` y hijos `auto` (SBS) | SA §9.1, SBS §3.7 |
| **Toast / tarjeta "papel apilado"** | Hoja trasera `translate(10px,10px) rotate(1deg)` + hoja clara + botón + texto; autocierre 10 s; nunca dos a la vez | SA §9.4, §9.7 |
| **Panel Info / About** | Tarjeta 720×432 (5:3), `padding 50px 60px`; lavado de escena 90 %; cierra con ✕, clic fuera y `Escape` | SA §9.6; P5 `/about/` como alternativa de manifiesto en escalera (sangrías 15/20/10/20vw) |
| **Contador de coleccionables** | "N/5" 33 px `#F9EFDC` + `text-shadow: 2px 2px 0 #716C66`; Congrats al cerrar el último toast | SA §9.2 |
| **Visor de pieza con chrome efímero** | Marco con fecha 6vh y botones 3vh que se oculta a los 2000 ms de inactividad, en `mix-blend-mode: difference` | P5 §9 |
| **CTA de participación** | Píldora negra 33 px + píldora blanca interior con punto REC 13 px; `tel:` real; parpadeo REC `4s` | SBS §9 #10 |
| **Navegación emocional** | CTA + 6 emojis de línea de 31 px (oculta ≤1000 px) → historia aleatoria de ese mood | SBS §9 #9 |
| **Reproductor audio/video en canvas** | Oscilograma de puntos + círculo rojo (audio); `VideoTexture` + captions DOM (#000, radio 15, 25.6 px, 580 px) | SBS §9 #14–16 |
| **Controles táctiles** | Joystick flotante bajo el dedo (75 px = velocidad máxima), tap <.75 s y <15 px = salto, 2º dedo = salto | SA §9.10 |
| **Botón de rescate** | "Return to Story Line." en el cursor cuando el usuario se aleja del contenido | SBS §3.8 |
| **Fallback honesto** | Aviso de 1 línea, mismo tono tipográfico | SA, SBS, P5 |

Lo que **no** existe en ninguno de los tres y no debe inventarse al replicar: menú hamburguesa, footer, banner de cookies, newsletter, tarjetas de proyecto HTML, indicador de scroll, formularios, marquees [P5 §9; SA §9.12; SBS §9].

---

## 7. Stack técnico típico y alternativas

### 7.1 Núcleo común
- **three.js** como motor (r116 [SBS], r136 [P5], r148 [SA]), WebGL2 en dos de tres [P5, SA].
- **GSAP + CustomEase** para el movimiento del DOM y como reloj de render [P5 3.9.1; SA 3.11.3]; **react-spring** cuando el stack es React [SBS].
- **Scroll/gestos propios**, nunca librerías de scroll [P5 `wheel` propio; SA Pointer Events propios; SBS `react-use-gesture`].
- **Sin CMS**: contenido hardcodeado o JSON estático (`content.json` 36 KB [SBS]; datos embebidos en el bundle [P5]).
- **Sin analítica propia salvo hosting** (P5 un solo host; SA Cloudflare Web Analytics; SBS Ensighten corporativo).

### 7.2 Alternativas por presupuesto y complejidad

| Nivel | Cuándo | Stack sugerido | Tiempo de referencia |
|---|---|---|---|
| **Ligero (3/5)** | Índice-archivo con una escena 3D decorativa (variante A) | Vite o Nuxt/Next + three.js + CSS keyframes (el 80 % del movimiento de P5 es CSS) + GSAP opcional; scroll virtual propio | "1–2 días" para la home de P5 [P5 §0] |
| **Medio** | Mural o galería arrastrable (variante C) | Vite + `@react-three/fiber` + `@react-three/drei` (Text/troika) + `@react-spring/three` + `@use-gesture/react` + `postprocessing` + Zustand | Receta modernizada en [SBS §14](./sbs-storyline.md#14-cómo-replicarlo-receta-paso-a-paso) |
| **Alto (5/5)** | Mundo explorable (variante B) | Vite + TypeScript + three ≥ r150 + GSAP (reloj único) + `three-mesh-bvh` + KTX2/Draco con workers + WebAudio + postprocessing solo SMAA | "2–3 días" para el *lenguaje* (UI de papel + intro + cámara); "semanas" para el mundo [SA §0] |
| **Sin 3D (fallback de presupuesto)** | Cuando WebGL no es viable | DOM/Canvas 2D: renglones CSS + tickers `@keyframes` (baja a 3/5 pero pierde la firma [SBS §0]) | — |

### 7.3 Decisiones técnicas que se repiten
1. **Un solo `WebGLRenderer` o canvas persistentes** entre rutas [P5, SBS].
2. **`pointer-events: none` en el canvas decorativo** y listeners de gesto en `body` [P5, SBS].
3. **DPR limitado**: P5 `min(dpr,1.5)` fondo / `min(dpr,2)` piezas; SA `min(dpr,1.5)×multiplicador .7–1`; SBS `min(dpr, we()<2 ? 1.5 : 2)`.
4. **Pre-carga completa detrás del preloader** (P5 miniaturas, SA ~8 MB) o **lazy por distancia a la cámara** (SBS: carga si |dx|<9 u y |dy|<6 u).
5. **Bucle único** (`gsap.ticker` [SA]; ticker propio [P5]). *(recomendación)* Usar `dt` real, no fijo: P5 usa `dt` fijo 1/60 y un tope de 65 fps que lo ralentiza ~20 % en monitores de 144 Hz.

---

## 8. Lo que hace a cada sitio único (cómo combinar sin clonar)

| Sitio | Idea irrepetible | Cómo reutilizarla sin copiar |
|---|---|---|
| **P5** | **El índice-póster** con título doble sólido/contorno y la **cortinilla blanca** como motivo de marca (aparece en loader, H1, links, OG y favicon) | Tomar el principio "un gesto gráfico único que se repite en todos los puntos de contacto" con otro elemento (barra, círculo, ventana) |
| **P5** | **Temas que repintan solo el mundo WebGL** mientras la UI queda estable | Combinar con SA: temas por hora del día en vez de 7 swatches |
| **P5** | **N experimentos en 1 canvas** (render target MSAA + quad) | Ideal para cualquier archivo de piezas WebGL; mezclable con SBS para un mural de piezas |
| **SA** | **El mundo es la interfaz**; revelado "pintado" por máscara en espiral; UI de papel que entra con giro −40°→1° | Usar la máscara de luminancia con otra forma (la forma de la marca); la UI de papel con otra paleta |
| **SA** | **Shading toon por rampas + LUT 3D** que unifica geometría simple | Aplicar la LUT a un mural fotográfico (SBS) para cohesión de color |
| **SA** | **Secretos por proximidad** con contador y Congrats sin premio | Aplicar como progreso en un archivo (ver 3 historias de cada emoción) |
| **SBS** | **Layout determinista por semilla** (deep links estables) y **cursor-narrador** | Semilla + cursor-narrador en cualquier galería; el cursor puede decir el título de cada pieza (como P5) |
| **SBS** | **Hover de "señal inestable"** (entrada instantánea, salida lenta, parpadeo 50–100 ms) y glitch VHS que "descodifica" texto | Una sola vez y con `prefers-reduced-motion`; evitar combinarlo con la cortinilla de P5 (dos lenguajes de revelado compiten) |
| **SBS** | **Navegación por emoción** | Reemplaza al índice cronológico de P5 cuando el contenido es afectivo |

**Reglas de combinación** *(recomendación derivada)*:
- Elegir **un lenguaje de revelado** (cortinilla, máscara, glitch) y un **lenguaje de hover**; mezclar los tres genera ruido.
- Mantener **una metáfora**: P5 "diario", SA "tarde de verano", SBS "línea telefónica". Si no cabe en una frase, el proyecto no tiene concepto.
- **Un acento o cero** (SBS un rojo; P5 solo color elegido por el usuario).

---

## 9. Checklist de diseño y construcción

### 9.1 Concepto y contenido
- [ ] Una frase de concepto y una metáfora visual única (ver sección 8).
- [ ] Objetivo mínimo del visitante definido (explorar, coleccionar, escuchar) y verificable.
- [ ] Autoría visible sin CTA comercial (firma, handle o panel Info).
- [ ] Copy corto: titulares de 1–5 palabras [P5], CTAs de 2–5 palabras con punto final [SBS], mensajes de 12–18 palabras con remate irónico [SA].
- [ ] Todo el contenido real tiene versión textual (transcripción, `aria-label`, lista oculta).

### 9.2 Estructura
- [ ] Máquina de estados dibujada: preloader → revelado → exploración → panel/historia → cierre → fallback.
- [ ] `html, body, #root {position: fixed/overflow:hidden}` solo si no hay contenido que deba indexarse; si lo hay, mantener HTML semántico en el DOM *(recomendación)*.
- [ ] Deep link por pieza (`/day/NNN`, `/:id`) que entre directo a la pieza (SBS salta la portada).
- [ ] Orden estable de piezas (semilla fija [SBS] o orden cronológico inverso [P5]).
- [ ] Sin footer: créditos bajo demanda.

### 9.3 Visual
- [ ] Fondo del documento = clear color/color inicial del canvas (transición invisible).
- [ ] Paleta de ≤1 acento; tokens definidos como variables (secciones 15 de los análisis).
- [ ] Tipografía: máximo 3 familias; tamaños protagonistas muy separados; sangría óptica en textos grandes.
- [ ] Contraste calculado, incluidos todos los temas y el HUD sobre media oscura (≥4.5:1 en texto, ≥3:1 en iconos).
- [ ] Márgenes de HUD 30–35 px desktop, 15–20 px móvil; safe-area en móvil con notch *(recomendación)*.

### 9.4 Movimiento
- [ ] Un token de easing de UI y otro de entrada, declarados en `:root` (ej. `--ease-ui: cubic-bezier(.3,.1,.2,1)`, `--ease-enter: cubic-bezier(.6,.1,.1,1)`).
- [ ] Micro-interacciones ≤0.3 s; entradas 0.8–2 s; revelado de escena 2–4 s.
- [ ] Suavizado con `dt` real (`1−exp(−k·dt)`), no por frame.
- [ ] Preloader indeterminado, sin porcentaje y con salida animada.
- [ ] Un solo lenguaje de revelado y uno de hover.
- [ ] Cursor custom solo con `(hover: hover)` y con estados con propósito (invertir, narrar o controlar).

### 9.5 WebGL / rendimiento
- [ ] DPR limitado (≤1.5–2) y, si hay 3D pesado, DPR adaptativo (<30 fps → −.1, mínimo .7).
- [ ] Un solo renderer o canvas persistentes; apagar el canvas que no se ve (`needsUpdate=false`) [P5].
- [ ] Texto WebGL a render target pequeño y 30 fps si hay muchos tickers [SBS].
- [ ] Carga: todo detrás del preloader (P5/SA) o lazy por distancia (SBS); medios con `preload:"none"`.
- [ ] Fuente subseteada (SA pesa 957 KB por no subsetear) y `font-display: swap` con `preload`.
- [ ] Audio no se precarga hasta el primer gesto *(recomendación; SA precarga 3.1 MB aunque no se active)*.
- [ ] Degradación por capacidad: sin WebGL2 → fallback textual; GPU débil → sin postproceso, texturas reducidas [SBS `we()`].

### 9.6 Accesibilidad
- [ ] `prefers-reduced-motion` implementado (saltar intro, apagar parallax/shake/glitch/parpadeos) — **ninguno de los tres lo tiene**.
- [ ] Controles con `<button>`/`role` + `aria-label` y foco visible (3 px, offset 4 px como SA, que es el mejor del trío).
- [ ] Navegación con teclado: Escape cierra paneles; flechas/Tab para el índice o la cámara.
- [ ] Parpadeos <3 Hz o desactivados con reduced-motion (SBS parpadea a 10–20 Hz).
- [ ] Audio con toggle visible, mute al perder visibilidad de pestaña, nunca auto-reproducción antes de gesto.
- [ ] `<title>` y OG por pieza (P5 y SBS repiten el mismo para todas las rutas).

### 9.7 Móvil
- [ ] No bloquear por user agent (P5 lo hace y pierde la audiencia móvil).
- [ ] Gestos: un dedo = mover, tap <.75 s y <15 px = acción; `touch-action:none` solo en el canvas.
- [ ] Sin hover pegado en touch (filtrar `pointerType==="mouse"`) [SA].
- [ ] Zoom/FOV pensado para retrato (SA: el niño ocupa ~34 % del alto en móvil vs 26 % en desktop).
- [ ] Probar el encuadre del título (en SBS el punto rojo del título queda cortado en 412 px).

### 9.8 SEO y compartir
- [ ] `title`, `description` y OG completo (1200×630) en todas las rutas.
- [ ] Contenido indexable en el HTML inicial (P5 pre-renderiza título y 34 enlaces; SA y SBS tienen `body` vacío).
- [ ] `canonical` correcto por pieza (en P5 apunta siempre a la home).
- [ ] `sitemap.xml` y `robots.txt` reales (P5 devuelve 200 con el HTML de la SPA).

---

## 10. Anti-patrones y riesgos

### 10.1 Rendimiento
| Riesgo | Evidencia | Mitigación |
|---|---|---|
| **Peso desproporcionado** | SA 8,044 KB (≈15.7 MB decodificados); misma nube en 3 versiones (3.0 MB PNG + 1.2 MB KTX2 + 217 KB) | Una sola versión progresiva; audio tras gesto; fuente subseteada |
| **Preloader por temporizador** | P5: `sleep(1)` + `sleep(.8)`, no espera assets → tira vacía si tardan | Atar el final a la carga real (`Promise.all`) con mínimo opcional |
| **Intro larga sin salto** | SA 12–21 s hasta escena completa; sin forma de saltarla | Botón "skip" o intro más corta; respetar reduced-motion |
| **Ticker/loop dependiente del refresco** | P5: ticker `fps=65` con `dt` fijo → ~48 updates/s a 144 Hz | `dt` real con `Math.exp(-k·dt)` |
| **Carga de todos los assets** | P5 carga las 34 miniaturas a la vez; SBS 66 imágenes | Lazy por distancia (SBS) o por ruta |
| **Cálculo en CPU por frame** | P5 Day 034: 128×64 vértices + normales cada frame; `CanvasTexture` re-subida por frame | Mover a GPU o bajar resolución |
| **Compilación de shaders en el hilo principal** | SA ~28 programas, tirones hasta ~9.5 s | Pre-compilar detrás del loader, `scene._upload()` |
| **Postproceso a pantalla completa** en GPU débil | SBS: degradación `we()` 0/1/2 | Detección por renderer + DPR adaptativo |

### 10.2 Accesibilidad
- **Canvas como único portador de contenido:** SBS tiene cero headings y cero landmarks; 110 historias invisibles a lectores de pantalla y buscadores. *(recomendación)* lista semántica oculta con enlaces a cada `/storyline/<id>`.
- **Controles que son `div` con `onClick`** (emojis, compartir, Return en SBS; fichas de SA con `tabindex=0` pero sin `role`/`aria-label`).
- **Sin `prefers-reduced-motion`** en los tres, con parpadeos de 50–100 ms [SBS], shake y parallax constantes [SA], animación continua [P5].
- **Contraste sacrificado:** SA texto 2.74:1; P5 temas Pale Blue/Pink 2.19/2.32:1; SBS HUD negro sobre video oscuro (~1:1).
- **`user-select: none` global** (P5): no se puede copiar texto. Aplicar solo a controles.
- **Foco invisible o cursor nativo oculto** sin alternativa (P5).
- **Duplicación de texto en el nombre accesible** (P5: "Noise Addict Noise Addict 34" por outline+fill) → `aria-hidden` en el span fantasma.
- **Audio que se activa con cualquier primer gesto** aunque no fuera para el sonido [SA].

### 10.3 Móvil
- **Bloquear móviles** (P5 muestra solo un aviso) elimina a gran parte de la audiencia y es el antipatrón más claro del trío; documentado como "no copiar" [P5 §10].
- **Teclado/táctil ausentes:** el índice de P5 solo responde a `wheel`.
- **Encuadres que recortan la marca** en viewport angosto (SBS título en 412 px).
- **FOV vertical fijo** sin pensar en retrato (SA aprovechó, pero cambia el encuadre).
- **Joystick táctil sin verificar** en los análisis [NV visual en SA]: probar siempre en dispositivo real.
- **HUD que desaparece en landscape** (SBS ≤1024) sin alternativa.

### 10.4 Otros
- **Dependencia de GPU:** WebGL2 obligatorio [SA]; sin fallback informativo estilizado el visitante ve pantalla en blanco.
- **Bugs menores del original que no replicar:** `viewBox="0 0 100% 100%"` inválido [SBS]; `d` del `<path>` como texto hijo que impide ver el icono [P5]; typo `e0USE_EDGE_DITHER` que desactiva el dither [SBS]; distancia de clic con `dy` sin elevar al cuadrado [SBS]; link de logo roto (404) [SBS]; typos en fechas de datos [P5].
- **Robots/ai-train:** el `robots.txt` de SA bloquea crawlers de IA; usar solo como referencia, no copiar assets.
- **Licencias de fuentes:** Neue Machina (comercial salvo uso personal), Aventa, Arges y Oroban son comerciales; Stylish es OFL.

---

## 11. Patrones reutilizables (IDs de la sección 16 de los análisis)

Cada enlace lleva a la sección donde el patrón se ve mejor.

### 11.1 Entrada y revelado
- `preloader-barra-progreso` — barra de 2 px que barre en bucle (1.6 s) · [P5 §8.1](./p5aholic-experiments.md#81-preloader-e-intro-timeline).
- `preloader-logo-reveal` — título apagado + spinner Material, y ventana que gira y crece · [SA §3.1](./summer-afternoon.md#3-recorrido-de-la-home-sección-por-sección) y [SBS §8.1](./sbs-storyline.md#81-preloader-e-intro-timeline).
- `shader-displacement-imagen` — revelado por máscara de luminancia en espiral · [SA §8.1](./summer-afternoon.md#81-preloader-e-intro-timeline).
- `reveal-ventana-mask-blend` — SVG blanco + rect negro con `mix-blend-mode: screen` · [SBS §8.1](./sbs-storyline.md#81-preloader-e-intro-timeline).
- `cover-wipe-bloque-blanco` — cortinilla blanca por bloque · [P5 §8.3](./p5aholic-experiments.md#83-reveals-y-animaciones-de-entrada).
- `reveal-lineas-splittext` — texto línea por línea con máscara · [P5 §8.3](./p5aholic-experiments.md#83-reveals-y-animaciones-de-entrada).
- `reveal-imagen-escala` — tarjeta "papel apilado" con cascada .20/.35/.95/1.5 s · [SA §8.3](./summer-afternoon.md#83-reveals-y-animaciones-de-entrada).
- `shader-glitch-entrelazado` — desplazamiento de UV cuantizado + `discard` por línea · [SBS §8.7](./sbs-storyline.md#87-webgl-3d-y-shaders).

### 11.2 Navegación y scroll
- `smooth-scroll-custom` — scroll virtual propio con `exp(−10·dt)` · [P5 §8.2](./p5aholic-experiments.md#82-scroll).
- `scroll-virtual-webgl` — `progress` del scroll alimenta la escena 3D · [P5 §8.2](./p5aholic-experiments.md#82-scroll) y [SBS §8.2](./sbs-storyline.md#82-scroll).
- `drag-para-explorar` — cámara arrastrable con muelles y zoom por velocidad · [SBS §8.2](./sbs-storyline.md#82-scroll) (también [SA §9.10](./summer-afternoon.md#9-componentes-inventario-y-especificaciones) para controles).
- `galeria-webgl-infinita` — mural 2.5D con lazy por distancia · [SBS §2.3](./sbs-storyline.md#2-arquitectura-de-información-y-navegación).
- `layout-espiral-semilla` — disposición determinista (deep links estables) · [SBS §2.3](./sbs-storyline.md#2-arquitectura-de-información-y-navegación).
- `deep-link-spa-camara` — `/:id?` con cámara que vuela · [SBS §2.2](./sbs-storyline.md#2-arquitectura-de-información-y-navegación).
- `lista-indice-proyectos` — índice 50/50 con número volado · [P5 §3.6](./p5aholic-experiments.md#3-recorrido-de-la-home-sección-por-sección-desktop-1440×900).
- `navegacion-por-emoción` — 6 emojis → historia por mood · [SBS §2.4](./sbs-storyline.md#2-arquitectura-de-información-y-navegación).
- `scrollytelling-editorial` — contar sin scroll con estados de cámara · [SBS §16](./sbs-storyline.md#16-patrones-reutilizables-para-skills).

### 11.3 Cursor e interacción
- `cursor-custom` — punto con estados por clase (P5) / anillo y Return (SBS) · [P5 §8.5](./p5aholic-experiments.md#85-cursor), [SBS §8.5](./sbs-storyline.md#85-cursor).
- `cursor-blend-difference` — cursor y UI que se invierten con el fondo · [P5 §8.5](./p5aholic-experiments.md#85-cursor).
- `cursor-con-etiqueta` — píldora que narra ("Drag to explore." → "Nombre — Lugar") · [SBS §3.6](./sbs-storyline.md#3-recorrido-de-la-home-sección-por-sección).
- `boton-magnetico` — swatches que atraen al cursor · [P5 §8.4](./p5aholic-experiments.md#84-hovers-y-micro-interacciones).
- `titulo-contorno-fantasma-hover` — sólido ↔ contorno · [P5 §8.4](./p5aholic-experiments.md#84-hovers-y-micro-interacciones).
- `hover-subrayado-animado` — guion `scaleX(.65)` · [SA §9.8](./summer-afternoon.md#9-componentes-inventario-y-especificaciones).
- `hover-parpadeo-senal` — entrada .005 s / salida .4 s + parpadeos · [SBS §8.4](./sbs-storyline.md#84-hovers-y-micro-interacciones).
- `tecla-de-papel-ui` — fichas y tarjetas con sombra dura · [SA §9.1](./summer-afternoon.md#9-componentes-inventario-y-especificaciones).
- `ui-autoocultable-por-inactividad` — marco que se oculta a los 2 s · [P5 §9](./p5aholic-experiments.md#9-componentes-inventario-y-especificaciones).
- `hud-esquinas` — HUD fixed con `pointer-events:none` · [SBS §4.2](./sbs-storyline.md#4-layout-grid-y-espaciado).

### 11.4 3D y render
- `hero-3d-interactivo` — escena 3D de fondo con parallax o cámara perezosa · [P5 §8.7](./p5aholic-experiments.md#87-webgl-3d-y-shaders), [SA §8.2](./summer-afternoon.md#82-scroll).
- `camara-perezosa-tercera-persona` — lerps frame-rate independientes y colisión de cámara · [SA §8.2](./summer-afternoon.md#82-scroll).
- `titulo-3d-extruido-svg` — título SVG extruido con degradado de profundidad · [P5 §8.7](./p5aholic-experiments.md#87-webgl-3d-y-shaders).
- `escena-3d-scroll-driven` — tira de tarjetas 3D ligada al scroll · [P5 §8.7](./p5aholic-experiments.md#87-webgl-3d-y-shaders).
- `canvas-render-target-quad` — N escenas en 1 canvas con MSAA ×8 · [P5 §14.4 R8](./p5aholic-experiments.md#14-cómo-replicarlo-receta-paso-a-paso).
- `matcap-rampa-1d` y `rampas-toon-lut` — shading barato y cohesión por LUT · [P5 R9](./p5aholic-experiments.md#14-cómo-replicarlo-receta-paso-a-paso), [SA §8.7](./summer-afternoon.md#87-webgl-3d-y-shaders).
- `lut-3d-grading` — gradación global con LUT 3D · [SA §8.7](./summer-afternoon.md#87-webgl-3d-y-shaders).
- `postprocesado-lente` — lente animable apagada al enfocar · [SBS §8.7](./sbs-storyline.md#87-webgl-3d-y-shaders).
- `texto-webgl-ticker` y `foto-negativo-revela` — texto barato en RT y fotos que salen del negativo · [SBS §3.4–3.5](./sbs-storyline.md#3-recorrido-de-la-home-sección-por-sección).
- `shader-gradiente-noise`, `niebla-hsv-atmosferica`, `particulas` — cielo/mar/niebla/pájaros · [SA §8.7](./summer-afternoon.md#87-webgl-3d-y-shaders).
- `video-textura-captions` — `VideoTexture` con captions DOM · [SBS §3.10](./sbs-storyline.md#3-recorrido-de-la-home-sección-por-sección).

### 11.5 Rendimiento, audio y estructura
- `dpr-adaptativo` — mide FPS y ajusta multiplicador (.7–1) · [SA §8.7](./summer-afternoon.md#87-webgl-3d-y-shaders).
- `degradacion-por-gpu` — niveles 0/1/2 por renderer · [SBS §8.7](./sbs-storyline.md#87-webgl-3d-y-shaders).
- `sonido-ambiente`, `toggle-sonido` — mezcla por zona y ducking · [SA §8.9](./summer-afternoon.md#89-sonido).
- `reproductor-audio-webaudio` — `AnalyserNode` → puntos · [SBS §3.9](./sbs-storyline.md#3-recorrido-de-la-home-sección-por-sección).
- `selector-tema-color-webgl` — presets front/back con `localStorage` · [P5 §6.2](./p5aholic-experiments.md#6-color-superficies-y-texturas).
- `secretos-por-proximidad` y `contador-coleccionables` — progreso mínimo · [SA §2.5](./summer-afternoon.md#2-arquitectura-de-información-y-navegación), [SA §9.2](./summer-afternoon.md#9-componentes-inventario-y-especificaciones).
- `tipografia-display-gigante` — títulos a 12.5vw con recorte de fila · [P5 §5](./p5aholic-experiments.md#5-tipografía).
- `tipografia-unica-un-peso` — una familia/peso con jerarquía por tamaño y tono · [SA §5](./summer-afternoon.md#5-tipografía).
- `grid-editorial-columnas` — retícula 60×60 en vw/vh con overlay dev (tecla D) · [P5 §4.2](./p5aholic-experiments.md#4-layout-grid-y-espaciado).
- `transicion-pagina-overlay` — cortinillas + `out-in` con hooks `sleep` (P5) o panel que lava la escena (SA) · [P5 §8.6](./p5aholic-experiments.md#86-transiciones-de-página), [SA §8.6](./summer-afternoon.md#86-transiciones-de-página).
- `menu-overlay-fullscreen` (análogo) — panel Info que lava la escena al 90 % · [SA §8.6](./summer-afternoon.md#86-transiciones-de-página).
- `bloqueo-movil-aviso` — **antipatrón**: sí el aviso estilizado, no el bloqueo · [P5 §10](./p5aholic-experiments.md#10-responsive-y-móvil).
- `parallax-capas` — parallax por puntero con el personaje de pivote · [SA §8.2](./summer-afternoon.md#82-scroll).
- `texto-vertical-rotado` — handle con `rotate(-90deg)` y `transform-origin:left top` · [P5 §3.5](./p5aholic-experiments.md#3-recorrido-de-la-home-sección-por-sección-desktop-1440×900).

### 11.6 Patrones que NO aplican (documentados para evitar falsos positivos)
`cursor-blend-difference` y `banner-cookies-custom` en SBS; `galeria-webgl-infinita` en P5 (la tira de 34 miniaturas es finita) [P5 §16; SBS §16].

---

## 12. Cómo usar este documento como base de una skill

1. **Elegir la variante** (sección 3.3: índice-archivo, mundo explorable o mural arrastrable).
2. **Fijar la metáfora y el acento** (secciones 1.3, 4.3 y 8).
3. **Copiar los tokens** de la sección 15 del análisis del sitio más cercano: [P5](./p5aholic-experiments.md#15-design-tokens), [SA](./summer-afternoon.md#15-design-tokens), [SBS](./sbs-storyline.md#15-design-tokens).
4. **Construir en el orden recomendado** de cada análisis ([P5 §14.3](./p5aholic-experiments.md#14-cómo-replicarlo-receta-paso-a-paso), [SA §14.3](./summer-afternoon.md#14-cómo-replicarlo-receta-paso-a-paso), [SBS §14.3](./sbs-storyline.md#14-cómo-replicarlo-receta-paso-a-paso)).
5. **Cerrar con la checklist** de la sección 9, priorizando lo que los tres omiten: `prefers-reduced-motion`, teclado, ARIA, SEO por pieza y soporte móvil.
