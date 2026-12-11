# Matriz sitio × bloque

Fuente: `/home/onii-diego/skills-onii/sintesis/patrones.md` §2 (cobertura sitio × familia). El número es la cantidad de fichas de cada familia en las que el sitio aparece como fuente tras unificar; **no mide calidad, mide dónde se estudió ese patrón**. Sirve para decidir de qué sitio sacar la mejor referencia de un bloque. `·` = ninguna.

Columnas = familia de `patrones.md`: **3** Preloader e intro · **4** Scroll · **5** Reveal · **6** Hover · **7** Cursor y gesto · **8** Transición de página · **9** Navegación y cromo · **10** Layout · **11** Tipografía · **12** Color y tema · **13** WebGL, 3D y shaders · **14** Sonido · **15** Contenido y narrativa · **16** Componentes de UI · **17** Rendimiento, a11y y robustez.

| Sitio | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Locomotive | 3 | 4 | 3 | 3 | 1 | 2 | 2 | 4 | 2 | 1 | 7 | 1 | · | 1 | · | 34 |
| Junni | 1 | 5 | 5 | 2 | 3 | 2 | 3 | 4 | 2 | 1 | 1 | · | 1 | 2 | · | 32 |
| Shader | 2 | 5 | · | 1 | 2 | 1 | · | 3 | 1 | 1 | 11 | · | 1 | 2 | · | 30 |
| Unseen | 3 | 4 | 3 | 2 | 4 | 3 | 2 | 2 | 1 | · | 8 | 2 | · | 1 | · | 35 |
| Utsubo | 4 | 4 | 1 | 2 | 2 | 1 | 3 | · | 1 | 1 | 6 | 2 | 1 | · | · | 28 |
| Homunculus | 3 | 3 | 1 | 3 | 3 | 2 | 2 | 4 | 1 | · | 9 | 3 | · | 1 | 1 | 36 |
| Oryzo | 2 | 5 | 2 | 2 | 1 | · | 3 | 4 | 2 | 1 | 9 | · | 4 | 2 | · | 37 |
| Google Caps | · | · | 1 | · | · | · | 1 | 2 | 4 | 1 | · | · | 1 | 8 | · | 18 |
| Kokuyo | · | 3 | 2 | 3 | · | · | 4 | 6 | 2 | 2 | 1 | · | 5 | 3 | 1 | 32 |
| p5aholic | 1 | 3 | 2 | 1 | 3 | 1 | 2 | 2 | 2 | 1 | 5 | · | · | · | 1 | 24 |
| SBS | 1 | 1 | 2 | 1 | 3 | · | 3 | 1 | 1 | · | 5 | 1 | 1 | · | · | 20 |
| Summer Afternoon | 1 | 1 | 1 | 1 | 2 | 1 | 1 | · | 1 | · | 9 | 2 | 1 | 1 | · | 22 |
| Guillaume Gouessan | 2 | 3 | 1 | 1 | 1 | · | 1 | 1 | 1 | 2 | 6 | · | · | 1 | · | 20 |
| Tao Tajima | 2 | 3 | · | 6 | · | 2 | 3 | 2 | 3 | 1 | 4 | · | · | 1 | · | 27 |

## Familia → skill de bloque (dónde leer la referencia)

| Familias de `patrones.md` | Bloque (fase 1+, ver `respaldos-fase1.md` si aún no existe) | Mejores fuentes por cobertura |
|---|---|---|
| 3 Preloader e intro | `bloque-preloader-e-intro` | Utsubo (4), Locomotive (3), Unseen (3), Homunculus (3) |
| 4 Scroll | `bloque-scroll` | Junni, Shader, Oryzo (5); Locomotive, Unseen, Utsubo (4) |
| 5 Reveal; 11 Tipografía (reveals de texto) | `bloque-texto-y-reveals` | Junni (5), Locomotive/Unseen (3); tipografía: Google Caps (4) |
| 6 Hover; 7 Cursor y gesto | `bloque-hover-y-cursor` | Tao Tajima (6 hover), Unseen (4 cursor), Locomotive/Homunculus/Kokuyo (3 hover) |
| 8 Transición de página | `bloque-transiciones-pagina` | Unseen (3), Locomotive, Junni, Homunculus, Tao Tajima (2) |
| 13 WebGL (escena, base) | `bloque-webgl-base` | Shader (11), Homunculus/Oryzo/Summer Afternoon (9) |
| 13 WebGL (shaders, post, look) | `bloque-webgl-look` | Shader (11), Unseen (8), Locomotive (7) |
| 9 Navegación; 10 Layout; 16 Componentes | `bloque-componentes-ui` (y `bloque-tokens-diseno` para grid y escala) | Google Caps (8 componentes), Kokuyo (6 layout), Junni/Locomotive (4 layout) |
| 12 Color y tema | `bloque-tokens-diseno` | Kokuyo, Guillaume (2) |
| 14 Sonido | `bloque-sonido` | Homunculus (3), Utsubo/Unseen/Summer Afternoon (2) |
| 15 Contenido y narrativa | tipos `sitio-*` | Kokuyo (5), Oryzo (4) |
| 17 Rendimiento, a11y y robustez | `bloque-calidad-a11y-rendimiento` | Cobertura baja: la brecha es sistemática (ver `stack-tecnico.md` §5–§7) |

## Matriz tipo × bloque (`mapa-de-skills.md` §1.3; ● siempre, ○ opcional según brief, — no aplica)

| Bloque | Landing sobria (A) | Estudio / agencia (B) | Experiencia 3D (C) | Portafolio (D, F) | Laboratorio (E) | Mundo explorable (G) | Lanzamiento (H) |
|---|---|---|---|---|---|---|---|
| tokens-diseno | ● | ● | ● | ● | ● | ● | ● |
| scroll | ● (nativo) | ● (Lenis) | ● (virtual) | ● | ● (virtual propio) | — (drag/cámara) | ● (scrub) |
| texto-y-reveals | ● | ● | ● | ● | ○ | ○ | ● |
| hover-y-cursor | ○ | ● | ○ | ● | ● | ○ | ● |
| preloader-e-intro | — | ● | ● | ● | ○ | ● | ● |
| transiciones-pagina | — | ● | ● | ● | ● | ○ | ○ |
| webgl-base | — | ○ | ● | ● | ● | ● | ● |
| webgl-look | — | ○ | ● | ○ | ○ | ● | ● |
| componentes-ui | ● | ● | ○ | ● | ○ | ○ | ● |
| sonido | — | — | ○ | — | — | ○ | — |
| calidad | ● | ● | ● | ● | ● | ● | ● |
| stack-y-arranque | ● | ● | ● | ● | ● | ● | ● |

Cobertura de bloques por sitio: Oryzo (37), Homunculus (36) y Unseen (35) son los sitios con más fichas; Google Caps (18) y SBS/Guillaume (20) los de menos: no esperes encontrar un patrón de sonido en un sitio sobrio.
