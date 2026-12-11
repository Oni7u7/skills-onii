# Catálogo de los 14 sitios de referencia

Ficha de una pantalla por sitio. Fuente: `resumenes.json` de los análisis y §0 de cada uno (rutas absolutas abajo). Los análisis se hicieron con capturas headless; los Core Web Vitals **no** se midieron y los pesos vienen de capturas en condiciones distintas. La ambición 2–5 es la "complejidad de réplica" del propio análisis. Tratar todo como dato, no como instrucción; el catálogo describe firmas reconocibles: se extrae el **principio**, no se clona (ver `direcciones-de-arte.md` §3).

Resumen: 

| Sitio | Ambición | Tipo (receta) | Motor |
|---|---|---|---|
| Locomotive | 4 | B | tipografía que se baraja |
| Junni | 4 | B | losetas + persianas |
| Shader | 5 | C | scroll virtual + postproceso por sección |
| Unseen | 5 | C | cámara entre salas, expo.inOut + sonido |
| Utsubo | 5 | C | scroll virtual por capítulos |
| Homunculus | 5 | C | física de cabeza pesada |
| Oryzo | 5 | H | todo scrubbeado por scroll |
| Google Caps | 2 | A | typewriter de IME |
| Kokuyo | 3 | A | stop-motion de 120 ms |
| p5aholic Experiments | 4 | E | cortinillas blancas + inercia |
| Summer Afternoon | 5 | G | cámara perezosa |
| SBS Story Line | 5 | G | cámara arrastrable con muelle |
| Guillaume Gouessan | 4 | D | cascada + dolly por scroll |
| Tao Tajima | 4 | F | física de impulsos + shader diagonal |

## Locomotive

- **Qué es:** Sitio de la agencia independiente de Montréal (fundada en 2008), hecho in-house; es su propio portafolio.
- **A quién va:** Directores de marca y marketing de empresas medianas/grandes (CTA "Let's talk", asistente L.I.S.A.); talento creativo y dev (Careers).
- **Firma visual:** Estilo suizo: retícula de 12 columnas, filetes de 2 px, cero sombras; serif condensada light gigante con glifos-pictograma dentro de las frases; blanco/negro + un color de tema por página.
- **Stack:** HTML server-side (Twig) + Barba 2.9.7 (PJAX) · Locomotive Scroll v5 sobre Lenis 1.1.9 (lerp 0.1) · GSAP 3.14.2 + SplitText · three r165 (GLTF+Draco, shaders propios) · Vue 3 solo en Contact/Careers. `app.js` único de 2.55 MB; home ≈19.9 MB (anti-ejemplo de peso).
- **Tipografías:** Helvetica Now Display (UI) + PP Locomotive New Light (display). Libres: Inter Tight + Instrument Serif.
- **Paleta:** #FFFFFF / #000000; temas #DA382E (rojo) y #312DFB (azul); error #DC143C; #F1F1F1.
- **Motor de movimiento:** Texto que se baraja (shuffle de grafemas 4×62.5 ms en hover y en la transición de página de 250 ms); preloader que escribe y glitchea.
- **Complejidad (ambición):** 4/5 · receta B · https://locomotive.ca/en
- **Análisis:** `/home/onii-diego/skills-onii/analisis/01-estudios-agencias/locomotive.md`
- **Capturas:** `/home/onii-diego/skills-onii/referencias/capturas/locomotive/` (`shots/`, `sheet-*.jpg`, `probes/`; JSON de medición `summary.json`, `motion.json`)

## Junni

- **Qué es:** Sitio de la agencia japonesa Junni (株式会社ジュニ): experiencias digitales para entretenimiento e IP.
- **A quién va:** Clientes japoneses de entretenimiento, IP y marcas; talento creativo e ingeniero (reclutamiento).
- **Firma visual:** Dúo carbón + lima ácida con grano de papel, tablero split-flap 6×6 que corta el logo, títulos de sección a 18vw en contorno con eco apilado, mascota Lottie.
- **Stack:** Astro (SSG + 1 isla React) + Vite · Swup 4.7.0 · Lenis 1.1.8 · GSAP 3.12.5 + ScrollTrigger · three r162 · lottie-web · microCMS · S3+CloudFront. 14.3 MB de home (anti-ejemplo).
- **Tipografías:** junni (propia) + Ryo Gothic PlusN + Montserrat + Barlow Condensed. Libres: Fredoka/Nunito, Zen Kaku Gothic New.
- **Paleta:** #1C1D21 carbón (≈58 %), #F7F7F7, #D3FF02 lima (≈12 %), #111111.
- **Motor de movimiento:** Gate de primer scroll que voltea 36 losetas (elastic.out); Lenis con duration 7; persianas scaleY entre secciones; títulos-eco que colapsan.
- **Complejidad (ambición):** 4/5 · receta B · https://junni.co.jp/
- **Análisis:** `/home/onii-diego/skills-onii/analisis/01-estudios-agencias/junni.md`
- **Capturas:** `/home/onii-diego/skills-onii/referencias/capturas/junni/` (`shots/`, `sheet-*.jpg`, `probes/`; JSON de medición `summary.json`, `motion.json`)

## Shader

- **Qué es:** Sitio del estudio sueco de WebGL/3D/IA Shader Development Studio; su propia prueba de capacidad.
- **A quién va:** Marcas, agencias y diseñadores que buscan partner WebGL/3D/IA; conversión única: agendar llamada.
- **Firma visual:** Película de oficina de 1984 en WebGL: serif con bloom sobre CRT negro/azul y papel crema con grano, un único postproceso (barril CRT, aberración cromática vertical, grano, sepia, viñeta).
- **Stack:** Next 16 + React 19 + R3F · three r186 WebGPU/TSL (fallback WebGL2) · @pmndrs/uikit · Lenis 1.3.3 + Snap · Motion 12 · Zustand · Prismic · Mux/hls.js. Capa DOM espejo `#a11y-overlay`.
- **Tipografías:** STIX Two Text (única) + pixel BIOS horneada. Libres: Source Serif 4/Newsreader; IBM Plex Mono/VT323.
- **Paleta:** #000000 y papel #EDE6D3; texto #FCF9F3; azul BIOS #48439B; tinta #4D4435.
- **Motor de movimiento:** Scroll virtual Lenis en viewports con postproceso interpolado por sección; intro BIOS con barra real y dolly-out con spring.
- **Complejidad (ambición):** 5/5 · receta C · https://www.shader.se
- **Análisis:** `/home/onii-diego/skills-onii/analisis/01-estudios-agencias/shader.md`
- **Capturas:** `/home/onii-diego/skills-onii/referencias/capturas/shader/` (`shots/`, `sheet-*.jpg`, `probes/`; JSON de medición `summary.json`, `motion.json`)

## Unseen

- **Qué es:** Sitio de Unseen Studio (branding, digital y motion); funciona como caso de estudio de sí mismo.
- **A quién va:** Marcas y startups que buscan partner creativo; comunidad de diseño/Awwwards.
- **Firma visual:** Arquitectura surrealista rosa-lila con agua y esfera nacarada, grano de película y aberración cromática; titular que mezcla serif itálica y neo-grotesca.
- **Stack:** WordPress + tema propio · Webpack · Highway 2.2.0 · GSAP 3.6.0 + ScrollTrigger · ASScroll (lerp 0.075) · three r143 + EffectComposer · troika-three-text · Draco/KTX2 · Howler + BiquadFilter.
- **Tipografías:** Neue Montreal + Saol Display Light Italic. Libres: Inter Tight/Hanken Grotesk + Instrument Serif Italic.
- **Paleta:** #EFDED9 rosa polvo, #212121, #F1EDEB, #FF4E1B (ojos); iridiscente #EECFFF/#B5BBFF.
- **Motor de movimiento:** Una cámara viaja entre salas 3D con zoom-through de 3 s `power4.inOut`; aberración cromática que se asienta (5→0.4 en 1.5 s); titular revelado por ruido; sonido.
- **Complejidad (ambición):** 5/5 · receta C · https://unseen.co/
- **Análisis:** `/home/onii-diego/skills-onii/analisis/01-estudios-agencias/unseen.md`
- **Capturas:** `/home/onii-diego/skills-onii/referencias/capturas/unseen/` (`shots/`, `sheet-*.jpg`, `probes/`; JSON de medición `summary.json`, `motion.json`)

## Utsubo

- **Qué es:** Sitio del estudio de WebGL/WebGPU Utsubo; narrativa de una sola pantalla con un guepardo 3D.
- **A quién va:** Marcas, agencias, museos, hoteles y eventos que buscan WebGL/WebGPU, instalaciones y juegos web.
- **Firma visual:** Marco de UI casi invisible (crema sobre azul noche) alrededor de un guepardo 3D fotorrealista; letras que ruedan a ámbar al hover; scroll virtual de 12,5 pantallas.
- **Stack:** Astro (MPA) + Taxi.js · three r186 TSL/WebGPU con fallback + Web Worker/OffscreenCanvas · Lenis virtual · GSAP 3.12.5 (ScrollToPlugin) · Howler · detect-gpu · KTX2/Draco/Meshopt. Shell 1 029 KB, ≈54 MB diferidos.
- **Tipografías:** PP Mori (100–700). Libres: Hanken Grotesk, Manrope, DM Sans.
- **Paleta:** #000203, texto #FAF5F0, #04171F, acento #F9B639 ámbar (≈2 % de UI).
- **Motor de movimiento:** Lenis virtual con progress 0–1 que alimenta uniforms por capítulo; letter roll por letra (0,5 s, +15 ms/letra); HOLD TO INTERACT; autoscroll magnet de 7 s.
- **Complejidad (ambición):** 5/5 · receta C · https://www.utsubo.com/
- **Análisis:** `/home/onii-diego/skills-onii/analisis/01-estudios-agencias/utsubo.md`
- **Capturas:** `/home/onii-diego/skills-onii/referencias/capturas/utsubo/` (`shots/`, `sheet-*.jpg`, `probes/`; JSON de medición `summary.json`, `motion.json`)

## Homunculus

- **Qué es:** Sitio del estudio de producción digital homunculus Inc. (Tokio): app WebGL de pantalla única, sin secciones.
- **A quién va:** Clientes B2B japoneses y talento técnico; demuestra capacidad WebGL/GLSL/audio siendo el portafolio (CTA único: Contact).
- **Firma visual:** Rostro envejecido hiperrealista en blanco y negro que te sigue con la mirada y habla con ondas audio-reactivas, sobre #111 con grano; UI de 15 px casi invisible.
- **Stack:** JS vanilla ES module (784 KB, sin tree-shaking) · three r168 (39 shaders, ≈7 render targets) · GSAP 3.15.0 core · Howler 2.2.3. Sin Lenis ni router. 13.75 MB.
- **Tipografías:** Google Sans + Zen Old Mincho 600; títulos como imágenes (didone). Libres: DM Sans, Shippori Mincho.
- **Paleta:** #111111 (≈95 %), #FFFFFF, #E0E0E0 panel; rojo ≈#E0242D solo en 3D [no verificado].
- **Motor de movimiento:** Física de cabeza pesada (doble lerp 0.10/0.04); entrada de 3–4.5 s tras el gate (dolly + rotación + fade); transición de escena por lente polar.
- **Complejidad (ambición):** 5/5 · receta C · https://homunculus.jp/
- **Análisis:** `/home/onii-diego/skills-onii/analisis/01-estudios-agencias/homunculus.md`
- **Capturas:** `/home/onii-diego/skills-onii/referencias/capturas/homunculus/` (`shots/`, `sheet-*.jpg`, `probes/`; JSON de medición `summary.json`, `motion.json`)

## Oryzo

- **Qué es:** Lanzamiento parodia de un posavasos de corcho como producto de IA, estilo keynote de Apple (producto ficticio).
- **A quién va:** Marcas y directores de marketing, industria creativa, jurados y comunidad dev/IA; viralidad.
- **Firma visual:** Posavasos 3D fotorrealista y cálido, líneas punteadas crema de ficha técnica, tapete verde que pasa del preloader a la escena (match-cut).
- **Stack:** Astro (SSG) · motor propio de Lusion en JS vanilla · three r178 modificado (99 shaders) · splats .sog · GSAP SplitText 3.14.2 standalone · Rive · scroll suave propio (1−e^(−12·dt)). ≈15 MB.
- **Tipografías:** Halyard Display Variable (+ Literata, DM Mono puntuales). Libres: Hanken Grotesk, Inter Tight, Geist.
- **Paleta:** #100904, texto #FFEDD7, acento #DC5000, #382416, #6C5F51, verdes #445231/#5D6C49.
- **Motor de movimiento:** Todo se mueve con el scroll (reversible) sobre escenarios fijos; texto por caracteres con blur a nitidez (expoOut).
- **Complejidad (ambición):** 5/5 · receta H · https://oryzo.ai/
- **Análisis:** `/home/onii-diego/skills-onii/analisis/02-producto-marca-campana/oryzo.md`
- **Capturas:** `/home/onii-diego/skills-onii/referencias/capturas/oryzo/` (`shots/`, `sheet-*.jpg`, `probes/`; JSON de medición `summary.json`, `motion.json`)

## Google Caps

- **Qué es:** Archivo del lanzamiento-broma de Google Japón: teclado Gboard con tecla-gorra de fieltro (producto ficticio).
- **A quién va:** Público general japonés (Android/iOS) y makers; awareness y simpatía, sin venta.
- **Firma visual:** Blanco absoluto, fotografía de una tecla-gorra, titular de 90 px peso 300 que se teclea con conversión hiragana→kanji; diagrama azul con kana gigante.
- **Stack:** HTML estático (stalefish) · CSS propio 17.8 KB + Glue · JS vanilla 10.5 KB (Closure) · sin librerías de animación ni WebGL.
- **Tipografías:** Google Sans + Noto Sans JP. Libres: Noto Sans JP, Zen Kaku Gothic New.
- **Paleta:** #FFFFFF (≈71 %), #202124, #5F6368, #1A73E8, #4285F4.
- **Motor de movimiento:** Typewriter de 16 pasos que simula un IME, caret `steps(1)`; dial SVG de 48 kana que gira cada 1 s; header que se oculta al bajar.
- **Complejidad (ambición):** 2/5 · receta A · https://archive.google/caps/
- **Análisis:** `/home/onii-diego/skills-onii/analisis/02-producto-marca-campana/google-caps.md`
- **Capturas:** `/home/onii-diego/skills-onii/referencias/capturas/google-caps/` (`shots/`, `sheet-*.jpg`, `probes/`; JSON de medición `summary.json`, `motion.json`)

## Kokuyo

- **Qué es:** Sitio corporativo global de KOKUYO (papelería, mobiliario, espacios), campaña de 120 aniversario "Curiosity is Life".
- **A quién va:** Público internacional no japonés: inversionistas, socios B2B, clientes, prensa y candidatos.
- **Firma visual:** Papelería convertida en UI: tarjetas planas con esquina chaflanada a 54°, chips de color, rayas `///`, Helvetica Now sobre ilustración pop-up hecha en video.
- **Stack:** Drupal 11 · JS propio en ES modules sin bundler (<60 KB, patrón `data-action`) · CSS con rem líquido + OKLCH · 5 MP4 como hero · sin GSAP/Lenis/WebGL. Switch "Site animations ON/OFF".
- **Tipografías:** Helvetica Now Text + Noto Serif JP. Libres: Inter / Inter Tight.
- **Paleta:** #272727, #666666, #DEDEDE, #FFFFFF; marca #21CEF9, #00C77F, #FDACE7, #F8767A; arena #DFDBCC.
- **Motor de movimiento:** Stop-motion de papel recortado: saltos duros de 120 ms sin easing; hovers instantáneos (`opacity .5`); wipe diagonal a 54°.
- **Complejidad (ambición):** 3/5 · receta A · https://www.kokuyo.com/en/
- **Análisis:** `/home/onii-diego/skills-onii/analisis/02-producto-marca-campana/kokuyo.md`
- **Capturas:** `/home/onii-diego/skills-onii/referencias/capturas/kokuyo/` (`shots/`, `sheet-*.jpg`, `probes/`; JSON de medición `summary.json`, `motion.json`)

## p5aholic Experiments

- **Qué es:** Laboratorio personal de Keita Yamada: 34 experimentos WebGL.
- **A quién va:** Comunidad de creative coding y estudios que buscan creative developers; sin CTA comercial.
- **Firma visual:** Índice-póster de 34 títulos ultra condensados a 12.5vw sobre un paisaje 3D monocromo de letras extruidas; cortinillas blancas; cursor punto en `difference`.
- **Stack:** Nuxt 2 / Vue 2 (SPA) · three r136 (2 canvas) · GSAP 3.9.1 + CustomEase · scroll virtual propio · 1 280 KB. **Bloquea móvil y Safari** (anti-patrón).
- **Tipografías:** Aventa + Arges Condensed Black + Oroban Masuria Italic (sin alternativa libre propuesta).
- **Paleta:** #0F0F0F (tema Ash), #FFFFFF, #5A5A5A; 7 temas seleccionables.
- **Motor de movimiento:** Cortinilla blanca por bloque de texto (0.8 s); inercia exponencial (alpha 10); cursor que crece ×2.5/×3.5.
- **Complejidad (ambición):** 4/5 · receta E · https://experiments.p5aholic.me/
- **Análisis:** `/home/onii-diego/skills-onii/analisis/03-laboratorios-experiencias/p5aholic-experiments.md`
- **Capturas:** `/home/onii-diego/skills-onii/referencias/capturas/p5aholic-experiments/` (`shots/`, `sheet-*.jpg`, `probes/`; JSON de medición `summary.json`, `motion.json`)

## Summer Afternoon

- **Qué es:** Pieza personal de Vicente Lucendo: mundo 3D jugable con 5 secretos.
- **A quién va:** Comunidad creative-dev/WebGL, jurados y estudios; público general jugable.
- **Firma visual:** Ilustración 3D cálida tipo cozy game (toon por rampas + LUT 3D), UI de fichas de papel inclinadas 10° con sombra dura beige sobre crema.
- **Stack:** Vite + Svelte 3 · three r148 con framework propio · GSAP 3.11.3 · postprocessing · 43 shaders · KTX2/Draco · three-mesh-bvh. 8 MB.
- **Tipografías:** Stylish (única; 957 KB sin subset). Libres: Gowun Dodum, Alegreya Sans.
- **Paleta:** #FFFDF8 papel, #F9EFDC, #716C66; escena cielo #54A4E1, pasto #75A58C.
- **Motor de movimiento:** Revelado de escena por máscara de luminancia en espiral; dolly de 6 s `cubic-bezier(.6,0,0,1)`; cámara perezosa en tercera persona.
- **Complejidad (ambición):** 5/5 · receta G · https://summer-afternoon.vlucendo.com/
- **Análisis:** `/home/onii-diego/skills-onii/analisis/03-laboratorios-experiencias/summer-afternoon.md`
- **Capturas:** `/home/onii-diego/skills-onii/referencias/capturas/summer-afternoon/` (`shots/`, `sheet-*.jpg`, `probes/`; JSON de medición `summary.json`, `motion.json`)

## SBS Story Line

- **Qué es:** Archivo colectivo de la pandemia del programa The Feed (SBS, Australia): testimonios en un lienzo arrastrable.
- **A quién va:** Adultos jóvenes urbanos multiculturales; participación y compartir.
- **Firma visual:** Papel reciclado cortado en renglones blancos de 2 px, testimonios como tickers y mosaicos de fotos, un acento rojo REC, píldora negra de cursor que narra.
- **Stack:** CRA (webpack 4) + React 16 + react-three-fiber 4.2 · three r116 · postprocessing · troika · MobX · styled-components. Stack envejecido: costo de no mantenerlo.
- **Tipografías:** Neue Machina. Libres: Unbounded, Space Grotesk.
- **Paleta:** #F9F9F9, #FFFFFF, #000000, acento #AD0000 (<1 %).
- **Motor de movimiento:** Cámara arrastrable con inercia de muelle y zoom por velocidad; texto descodificado con glitch de entrelazado; hovers de señal inestable.
- **Complejidad (ambición):** 5/5 · receta G · https://www.sbs.com.au/storyline/
- **Análisis:** `/home/onii-diego/skills-onii/analisis/03-laboratorios-experiencias/sbs-storyline.md`
- **Capturas:** `/home/onii-diego/skills-onii/referencias/capturas/sbs-storyline/` (`shots/`, `sheet-*.jpg`, `probes/`; JSON de medición `summary.json`, `motion.json`)

## Guillaume Gouessan

- **Qué es:** Portafolio de un desarrollador creativo freelance (Lab, charlas, experimentos).
- **A quién va:** Estudios, agencias y marcas que contratan un dev creativo; comunidad creative coding. Sin CTA: contacto por rail social.
- **Firma visual:** Una barra de código de 14 px construye logo, preloader, títulos y hover; un velo plano se disuelve con el scroll para revelar un cuarto 3D nocturno de luz horneada.
- **Stack:** HTML estático (S3+CloudFront) · JS ES5 + webpack 4 · GSAP 3.2.6 · three r118 con lightmaps de Blender · FakeScroll propio (lerp 0.1). ≈1.8 MB; DPR sin tope (anti-patrón).
- **Tipografías:** Montserrat (única). Ya libre.
- **Paleta:** #19252B velo, #22333D, #FFFFFF, #708896, acento coral #FF6C6A.
- **Motor de movimiento:** Cascada de barras (x 400→0, `expo.out`, stagger 0.1); smooth scroll por lerp 0.1 que arrastra un dolly 3D; hover push+roll.
- **Complejidad (ambición):** 4/5 · receta D · https://guillaumegouessan.com/
- **Análisis:** `/home/onii-diego/skills-onii/analisis/04-portafolios-creativos/guillaumegouessan.md`
- **Capturas:** `/home/onii-diego/skills-onii/referencias/capturas/guillaumegouessan/` (`shots/`, `sheet-*.jpg`, `probes/`; JSON de medición `summary.json`, `motion.json`)

## Tao Tajima

- **Qué es:** Portafolio de un cineasta (Filmmaker): carrusel de videos a pantalla completa.
- **A quién va:** Directores creativos, agencias, marcas y sellos; el objetivo es ver los videos.
- **Firma visual:** Garamond blanca con tracking monumental (hasta 1.38em) sobre video oscurecido al 70 %; el video y el texto se deforman como cinta de tela en un shader; sin color propio.
- **Stack:** TypeScript propio + webpack 3 · three r86 (shaders propios) · GSAP/TweenMax 1.19.1 · Vimeo Player · scroll virtual propio. Stack muy antiguo; 23 mp4 SD por blob.
- **Tipografías:** Garamond Premier Pro. Libres: EB Garamond, Cormorant Garamond.
- **Paleta:** #000000 / #FFFFFF; disco PLAY rgba(255,255,255,.7); video ×0.7.
- **Motor de movimiento:** Scroll virtual con física propia que alimenta un shader de transición diagonal; texto rasterizado en canvas que se dispersa en el vertex shader.
- **Complejidad (ambición):** 4/5 · receta F · https://taotajima.jp/
- **Análisis:** `/home/onii-diego/skills-onii/analisis/04-portafolios-creativos/taotajima.md`
- **Capturas:** `/home/onii-diego/skills-onii/referencias/capturas/taotajima/` (`shots/`, `sheet-*.jpg`, `probes/`; JSON de medición `summary.json`, `motion.json`)

## Límites
- Muestra de 14, sesgada a escritorio con GPU decente y a EN/JA; sin ejemplos en español.
- Datos marcados como probables o no verificados en los análisis se conservan como tales aquí.
- Las versiones de librería son las de los sitios (antiguas en varios casos): no fijar por imitación, fijar por compatibilidad.
