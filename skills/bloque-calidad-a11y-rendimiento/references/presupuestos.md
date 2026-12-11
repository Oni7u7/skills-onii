# Presupuestos de peso y rendimiento

AVISO: los presupuestos marcados [S] son recomendaciones propias de la síntesis, construidas a partir de cifras medidas en 14 sitios, pero NO están validadas con proyectos reales. Los análisis no midieron Core Web Vitals (LCP/INP/CLS). Úsalos como punto de partida y ajústalos con la primera medición propia.

Fuente: `/home/onii-diego/skills-onii/sintesis/webgl-3d-y-shaders.md` §6 y `/home/onii-diego/skills-onii/sintesis/stack-tecnico.md` §4 y §8.

## 1. Anclas medidas (primera carga de la home)
| Sitio | Requests | Transferido | JS | Nota |
|---|---|---|---|---|
| Google Caps | 21 | 1 577 KB | 10.5 KB propio | Sitio de marca grande con muy poco JS |
| Kokuyo | 250 (sin video) | 2 525 KB + 23.9 MB de video | propio <60 KB | Mucho tercero |
| Guillaume Gouessan | n/d | ≈1 806 KB | 177 KB gzip | 66 % lightmaps HDR |
| Utsubo | 53 (shell) | 1 029 KB + ≈54 MB diferidos | ≈2.3 MB sin comprimir | Preloader con % real |
| Shader | 117 | 3 663 KB | ≈3.07 MB | Boot real ≈8 s |
| Homunculus | 132 | 13.75 MB | 784 KB | `preload="auto"` en videos |
| Junni | 48 | 14 341 KB | ≈1.63 MB | 12.1 MB de video |
| Locomotive | 54 | ≈19.9 MB | 710 KB | 15.2 MB de video |

El tiempo de arranque real puede ser mucho peor que `load` (Shader pinta a ≈2 s pero arranca a ≈8 s; Utsubo ≈11 s en iGPU HD 620): mide también el primer frame interactivo del canvas.

## 2. Presupuestos por perfil de sitio [S]
| Perfil | Peso inicial | Diferido (tras gate) | DPR | Post | Video textura | FPS |
|---|---|---|---|---|---|---|
| Landing con 1 objeto | <=2 MB | <=4 MB | <=1.5 | ninguno o pase final | 0-1 | 60 |
| Narrativa por scroll | <=1.5 MB | <=30 MB con KTX2 | 1.1-1.5 por tier | bloom + final | 0-2 | 45-60 con degradación |
| Galería de video | <=2 MB | 2-4 videos activos | <=1.5 | ninguno | <=2 activas | 60 |

Nota: no confundir las dos cifras de 3D. "Peso inicial" de esta tabla (<=2 MB / <=1.5 MB) es el de webgl §6.2 y cuenta lo que baja hasta mostrar el primer frame; el "Shell" de §3 (<=1.2 MB, <=60 requests) es el de stack §8.3 y cuenta lo que baja antes del preloader. Si el brief fija uno, medir ese; el shell debe caber dentro del peso inicial.

## 3. Por stack [S] (stack-tecnico §8)
| Concepto | Ligero | Medio | Pesado |
|---|---|---|---|
| JS | propio <=60 KB gzip; GSAP+Lenis ≈30 KB gzip (Kokuyo <60 KB, Google Caps 10.5 KB) | inicial <=150 KB gzip sin three; <=300 KB con un canvas three básico (anti-ejemplos: Junni 785 KB, SBS 570 KB) | <=2.5 MB sin comprimir, tree-shaken (Utsubo ≈2.3 MB) |
| CSS | <=35 KB (Locomotive 32.6 KB) | | |
| Fuentes | <=2 familias, <=120 KB, `font-display:swap` (Locomotive 41.6+67.3 KB) | | |
| Peso home | <=1.5 MB sin video; <=4 MB con video hero | <=3 MB sin video; <=8 MB con video (anti-ejemplos: Locomotive 19.9 MB, Junni 14.3 MB) | Shell <=1.2 MB (Utsubo 1 029 KB); diferido <=30 MB con progreso real |
| Requests | <=40 | <=60 al evento load (Locomotive 54) | shell <=60 (Utsubo 53) |
| Video | <=8 MB por variante (<=2.5 MB si es el hero de un home <=4 MB, para que la suma cuadre), variante móvil, `preload="none"`+`poster` | máx. 2 simultáneos; pausar fuera de vista | <=2 texturas de video activas (webgl §6.2) |
| Otros | LCP <=2.5 s en 4G simulado (sin medir en los análisis) | Imágenes AVIF/WebP + placeholder; transición <=600 ms hasta interactivo (Junni bloquea ≈2.5 s) | Ver abajo |

Otros límites del stack pesado [S]: DPR tope 1.5 en móvil y 2 en desktop; frame budget 16.6 ms, degradar si baja de 50 fps; arranque interactivo <=5 s en gama media, <=12 s en iGPU con indicador honesto; `compileAsync` antes del botón de entrada; pausa por `visibilitychange`; fallback DOM estático con el mismo copy si falla WebGL.

## 4. Umbrales sugeridos para `auditar-navegador.mjs` [S]
Los scripts imprimen el peso medido; compáralo así si el brief no trae presupuesto propio:
- Landing sobria/ligera (§3 Ligero): <=1.5 MB sin video, requests <=40, JS propio <=60 KB gzip.
- Estudio/portafolio (§3 Medio): <=3 MB sin video (<=8 MB con video), requests <=60 al `load`, JS inicial <=150 KB gzip sin three.
- 3D: ver §2/§3.
- Video: nada de `preload="auto"` en videos de decenas de MB.
El script permite `--budget-mb N` y `--budget-requests N` para marcar excedidos.

## 5. Anti-patrones de peso (webgl §7)
- `setPixelRatio(devicePixelRatio)` sin tope (DPR 3 = 9x píxeles).
- Render continuo con canvas tapado, sin `visibilitychange`.
- Videos de 15-60 MB con `preload="auto"` (≈290 MB latentes).
- Cache-busting aleatorio en texturas/shaders/modelos/videos.
- XHR síncrono para JSON; 5 `VideoTexture` simultáneas; videos completos por XHR a blob.
- Audio de 3.1 MB precargado sin gesto; misma textura en 3 versiones; lightmaps HDR sin comprimir.
- Todo el copy dentro del canvas.

Profundizar: `/home/onii-diego/skills-onii/sintesis/webgl-3d-y-shaders.md` §6-§7, `/home/onii-diego/skills-onii/sintesis/stack-tecnico.md` §4 y §8.
