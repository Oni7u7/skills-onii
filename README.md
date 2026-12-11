# skills-onii — referencias para skills de diseño web

Disección "del esqueleto a la piel" de 14 sitios de nivel Awwwards: estructura, layout, tipografía, color, componentes, botones, hovers, scroll, preloaders, transiciones, WebGL/shaders, sonido y móvil, sección por sección. Es la materia prima para construir skills que diseñen páginas de ese nivel.

Capturado el 2026-12-10 con Chrome headless con GPU real (desktop 1440×900 y móvil Pixel 7 412×915), más sondeos interactivos y lectura del CSS/JS de cada sitio.

## Cómo está organizado

| Carpeta | Qué hay | Empieza por |
|---|---|---|
| [`analisis/`](analisis/README.md) | Los 14 análisis, agrupados según **a qué y a quién van dirigidos**. Cada categoría tiene un README con su "ADN" (estructura típica, sistema visual, movimiento, stack, checklist, anti-patrones). | [analisis/README.md](analisis/README.md) |
| [`sintesis/`](sintesis/) | Catálogos transversales que comparan los 14 sitios por tema, con recetas originales. | [sintesis/patrones.md](sintesis/patrones.md) |
| [`sintesis/mapa-de-skills.md`](sintesis/mapa-de-skills.md) | Propuesta de las skills a construir (orquestador + 7 por tipo de sitio + 12 bloques), prioridad y decisiones pendientes. | — |
| [`skills/`](skills/README.md) | Las skills construidas (fase 0: `sitio-awwwards`, `bloque-tokens-diseno`, `bloque-calidad-a11y-rendimiento`, `bloque-stack-y-arranque`). | [skills/README.md](skills/README.md) |
| `referencias/capturas/` | Evidencia local (capturas, hojas de contacto, sondeos y JSON de medición). **No se publica en el repo** (pesa ~134 MB y son imágenes de sitios de terceros); los análisis la citan como trazabilidad. | — |

## Instalar las skills

Las skills citan los análisis y la síntesis con rutas absolutas que asumen el clon en `~/skills-onii`:

```bash
git clone https://github.com/Oni7u7/skills-onii.git ~/skills-onii
```

```bash
for s in ~/skills-onii/skills/*/; do ln -s "$s" ~/.claude/skills/"$(basename "$s")"; done
```

## Las 4 categorías (a qué va dirigido cada sitio)

| Categoría | Sitios |
|---|---|
| [01 · Estudios y agencias que venden servicios creativos](analisis/01-estudios-agencias/README.md) | [Locomotive](analisis/01-estudios-agencias/locomotive.md) · [Unseen](analisis/01-estudios-agencias/unseen.md) · [Utsubo](analisis/01-estudios-agencias/utsubo.md) · [Shader](analisis/01-estudios-agencias/shader.md) · [Junni](analisis/01-estudios-agencias/junni.md) · [Homunculus](analisis/01-estudios-agencias/homunculus.md) |
| [02 · Producto, marca y campaña](analisis/02-producto-marca-campana/README.md) | [KOKUYO](analisis/02-producto-marca-campana/kokuyo.md) · [Google Gboard 帽 (Caps)](analisis/02-producto-marca-campana/google-caps.md) · [Oryzo](analisis/02-producto-marca-campana/oryzo.md) |
| [03 · Laboratorios, experimentos y experiencias](analisis/03-laboratorios-experiencias/README.md) | [p5aholic Experiments](analisis/03-laboratorios-experiencias/p5aholic-experiments.md) · [Summer Afternoon](analisis/03-laboratorios-experiencias/summer-afternoon.md) · [SBS Story Line](analisis/03-laboratorios-experiencias/sbs-storyline.md) |
| [04 · Portafolios de creativos individuales](analisis/04-portafolios-creativos/README.md) | [Guillaume Gouessan](analisis/04-portafolios-creativos/guillaumegouessan.md) · [Tao Tajima](analisis/04-portafolios-creativos/taotajima.md) |

## Plantilla de cada análisis

`0` Ficha rápida · `1` Concepto, dirección de arte y voz · `2` Arquitectura de información · `3` Recorrido de la home sección por sección · `4` Layout y grid · `5` Tipografía (escala desktop/móvil + alternativas gratuitas) · `6` Color (HEX, roles, contraste) · `7` Imagen, 3D y medios · `8` Movimiento (8.1 preloader · 8.2 scroll · 8.3 reveals · 8.4 hovers · 8.5 cursor · 8.6 transiciones · 8.7 WebGL/shaders · 8.8 easings y duraciones · 8.9 sonido) · `9` Componentes · `10` Responsive · `11` Páginas interiores · `12` Stack · `13` Rendimiento, a11y y SEO · `14` Cómo replicarlo · `15` Design tokens (CSS) · `16` Patrones reutilizables (IDs) · `17` Evidencia e incertidumbres.

## Catálogos de síntesis

- [movimiento-y-scroll.md](sintesis/movimiento-y-scroll.md): preloaders, scroll, reveals, hovers, cursores, transiciones, sonido y tokens de easing/duración.
- [webgl-3d-y-shaders.md](sintesis/webgl-3d-y-shaders.md): arquitectura WebGL y catálogo de técnicas con snippets GLSL/three.js.
- [tipografia-color-y-layout.md](sintesis/tipografia-color-y-layout.md): grids, escalas tipográficas, paletas, texturas y voz.
- [componentes.md](sintesis/componentes.md): headers, menús, botones, índices de proyectos, footers, etc., con specs por sitio.
- [stack-tecnico.md](sintesis/stack-tecnico.md): librerías, peso de página, errores comunes y 3 stacks de referencia.
- [patrones.md](sintesis/patrones.md): índice maestro de patrones, el catálogo de "bloques" para las skills.

## Notas

- Los snippets de código son originales (reproducen la técnica con los valores medidos); no se copió código de los sitios.
- Los datos marcados como probable o no verificado están señalados en cada documento (sección 17).
- Las skills todavía **no** están construidas: la propuesta está en [sintesis/mapa-de-skills.md](sintesis/mapa-de-skills.md).
