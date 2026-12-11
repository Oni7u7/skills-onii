# librerias-por-capa.md - que libreria usa cada capa y cual elegir

Fuente: `/home/onii-diego/skills-onii/sintesis/stack-tecnico.md` §3 (14 sitios; versiones = las detectadas en cada sitio, antiguas en varios casos). La columna "Por defecto" es criterio **[S]**. Ficha de sitio: `/home/onii-diego/skills-onii/analisis/<categoria>/<slug>.md`.

## Resumen: que instalar por defecto [S]

| Capa | Por defecto | Cuando cambiar |
|---|---|---|
| Scroll | `lenis@1.3.30` + ticker GSAP | Nativo si el sitio es sobrio (Google Caps, Kokuyo prueban que se puede); scroll virtual propio: **no** (ningun referente respeta bien teclado/tactil) |
| Animacion | `gsap@3.15.1` core (+ SplitText; ScrollTrigger solo con pin/scrub) | CSS/WAAPI para microinteracciones; `motion` (skill instalada) si el proyecto ya es React |
| Transicion de pagina | Swup 4 (Astro) | Taxi/Highway/Barba segun preferencia; View Transitions nativas con fallback [S]; Next: transiciones propias |
| WebGL | `three` plano (variante A) | R3F + drei si ya hay React (Shader) |
| Audio | Howler 2.2.4, tras puerta de click | Web Audio directo si solo hay un analyser |
| CMS | Markdown/JSON; headless si hay editores | microCMS / Prismic |
| Hosting | CDN estatico con hash en nombres | SSR solo si hay datos dinamicos |
| Analitica | Cloudflare Web Analytics o Umami autohospedado | GA4 solo tras consentimiento |

## 3.1 Scroll

| Estrategia | Sitios | Notas |
|---|---|---|
| Lenis | Locomotive 1.1.9 (con ticker GSAP) · Utsubo · Shader 1.3.3 (+ Lenis Snap) · Junni 1.1.8 | Opciones medidas: `lerp:.1` (Locomotive, Utsubo); `duration:7` con curva exponencial (Junni); `wheelMultiplier:.5` y `syncTouchLerp:.02` (Utsubo) |
| Scroll virtual propio | Homunculus · Oryzo · p5aholic · Guillaume Gouessan ("FakeScroll", lerp 0.1) · Tao Tajima (solo PC no Mac) | Reimplementan `wheel` + `translate3d`; ninguno respeta bien teclado/tactil |
| ASScroll | Unseen (con `ScrollTrigger.scrollerProxy`) | Mismo patron con otra libreria |
| Nativo | Google Caps · Kokuyo (con `scroll-snap`) | Sin libreria |
| Sin scroll | Summer Afternoon · SBS | Navegacion por mundo 3D o por gesto |

## 3.2 Animacion

| Libreria | Sitios |
|---|---|
| GSAP core | Locomotive 3.14.2 · Utsubo 3.12.5 · Homunculus 3.15.0 · Unseen 3.6.0 · Junni 3.12.5 · Summer Afternoon 3.11.3 · p5aholic 3.9.1 · Guillaume Gouessan 3.2.6 · Tao Tajima 1.19.1 |
| Solo un plugin de GSAP | Oryzo (SplitText 3.14.2 sin `gsap.to`) |
| Motion (springs imperativos) | Shader 12.x |
| react-spring | SBS |
| Sin libreria (CSS/WAAPI/rAF) | Google Caps · Kokuyo |
| Lottie | Junni 5.12.2 (import dinamico) · Kokuyo 5.13.0 (solo una subpagina) |
| Rive | Oryzo 2.37.0 |

Plugins de GSAP realmente usados: SplitText (Locomotive, Unseen, Oryzo), ScrambleText (Locomotive), ScrollTo (Utsubo, Guillaume Gouessan), MotionPath (Guillaume Gouessan), CustomEase (Unseen, Summer Afternoon, p5aholic), ScrollTrigger (Junni, Unseen).

## 3.3 Transicion de pagina

| Solucion | Sitio | Detalle |
|---|---|---|
| Barba | Locomotive | 2.9.7, 3 transiciones, `schema:{prefix:"data-load"}` |
| Taxi | Utsubo | renderers `top/about/contact`; canvas fuera de `[data-taxi]` |
| Highway | Unseen | 2.2.0, rutas contextuales (`homeToProject`, `toWorld`) |
| Swup | Junni | 4.7.0 + plugins Head, Scripts, RouteName; canvas y overlays **fuera** del contenedor |
| Transiciones de Nuxt | p5aholic | `mode:"out-in"`, `css:false`, hooks con `sleep()` |
| History API propia | Tao Tajima · Guillaume Gouessan | `pushState` manual; en Guillaume falta `popstate` (anti-ejemplo) |
| React Router | SBS | basename `/storyline` |
| Ninguna | Kokuyo (frame blanco ~120 ms) · Google Caps · Oryzo · Homunculus · Summer Afternoon | |

Patron repetido: el canvas WebGL persistente vive **fuera** del contenedor que reemplaza el router (Utsubo, Junni, Unseen). Locomotive lo destruye en cada salida.

## 3.4 WebGL / 3D

| Motor | Sitios |
|---|---|
| three plano | Locomotive r165 · Utsubo r186 · Homunculus r168 · Unseen r143 · Junni r162 · Oryzo r178 (modificado) · Summer Afternoon r148 · p5aholic r136 · Guillaume Gouessan r118 · Tao Tajima r86dev |
| React Three Fiber | Shader (con r186) · SBS (R3F 4.2.17 con r116) |
| WebGPU / TSL | Utsubo y Shader (ambos con fallback a WebGL) |
| Sin WebGL | Google Caps · Kokuyo |

- Texto en 3D: troika-three-text (Unseen, SBS); MSDF (Utsubo, Oryzo, Shader).
- Post-proceso: composer de `three/examples` (Unseen); `postprocessing` de pmndrs (Summer Afternoon solo SMAA, SBS); pipeline propio (Oryzo, Homunculus); `RenderPipeline` nativo (Utsubo).
- Texturas y modelos: KTX2/Basis + Draco (Utsubo, Unseen, Summer Afternoon); Draco (Locomotive); GLB sin comprimir (Homunculus); lightmaps HDR (Guillaume Gouessan).
- Fuera del hilo principal: Web Worker + OffscreenCanvas (solo Utsubo); workers de decodificacion y BVH (Summer Afternoon).

## 3.5 Audio

Howler: Utsubo 2.2.4 (reverb y low-pass propios), Homunculus 2.2.3 (sprite + analyser), Unseen (sprite + BiquadFilter). Web Audio via three: Summer Afternoon, SBS (`AnalyserNode`). El resto no tiene audio. Regla: puerta explicita (click) antes de sonar.

## 3.6 CMS y datos

| Tipo | Sitios |
|---|---|
| CMS tradicional | Unseen (WordPress + Yoast) · Kokuyo (Drupal 11) · Locomotive (Charcoal, propio) |
| Headless | Shader (Prismic) · Junni (microCMS, solo casos) |
| JSON estatico | Homunculus (`works.json`, XHR **sincrono**: anti-ejemplo) · p5aholic (34 obras en el bundle) · Tao Tajima (`config.json`) · SBS (`content.json`) |
| Copy en el codigo | Oryzo · Summer Afternoon · Google Caps · Guillaume Gouessan |

## 3.7 Hosting y CDN

Cloudflare: Locomotive, Oryzo, Summer Afternoon. AWS S3 + CloudFront: Junni, Guillaume Gouessan, assets de Utsubo. Vercel (probable): Shader. Akamai (probable): Kokuyo. Firebase + Fastly (probable): p5aholic. Apache clasico: Tao Tajima. Infra de Google: Google Caps. No identificado: Homunculus, Unseen, SBS. (Varios marcados "probable" en la fuente: no verificados.)

## 3.8 Analitica

GA4/GTM en la mayoria (Utsubo, Homunculus, Junni, Google Caps, Kokuyo, Guillaume Gouessan, Tao Tajima). Mas ligeras o privadas: Umami autohospedado (Shader), Cloudflare Web Analytics (Oryzo, Summer Afternoon), Matomo + GA4 tras consentimiento (Locomotive). Sin analitica: p5aholic. Solo Locomotive carga GA4 detras de consentimiento; Unseen carga varios trackers **sin banner** (anti-ejemplo).

## Errores comunes a no copiar (resumen de §5)

No respetar `prefers-reduced-motion` (12 de 14); contenido solo en canvas sin DOM alterno; zoom bloqueado (5 de 14); texto por letra sin `aria-label`; foco invisible; video pesado sin variante movil; cache anulada con query aleatoria; bundle monolitico (GSAP duplicado en Junni); DPR sin tope ni `visibilitychange`; bloquear dispositivos en vez de degradar; JSON por XHR sincrono; trackers sin consentimiento. Detalle: `/home/onii-diego/skills-onii/sintesis/stack-tecnico.md` §5.
