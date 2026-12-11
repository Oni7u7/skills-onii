---
name: bloque-tokens-diseno
description: Genera el sistema de tokens de un sitio de escaparate (paleta por roles con contraste ≥ 4.5:1, tipografía fluida con clamp(), grid 12/8/4, espaciado, curvas y duraciones de motion con versión reduced-motion, temas por sección con data-theme) y entrega tokens.css + tokens.json. Úsala cuando el usuario diga "define los tokens", "sistema de diseño del sitio", "escala tipográfica fluida", "paleta con roles", "grid de 12 columnas", "tokens de motion", "qué fuente libre uso en lugar de Helvetica Now" o "texto en japonés". No la uses para elegir el estilo visual desde cero (sitio-awwwards o ui-ux-pro-max), para rediseñar una app existente (diseno / diseno1.1) ni para formularios, e-commerce o dashboards.
---

# bloque-tokens-diseno

Convierte la dirección de arte del brief en `tokens.css` (+ `tokens.json` si hay JS). Los valores salen de 14 sitios analizados; los marcados **[S]** son criterio de la síntesis o de esta skill, no medidos ni validados en un proyecto real. Los Core Web Vitals no se midieron en los análisis.

## Entradas

Del `DESIGN-BRIEF.md` de `sitio-awwwards` (o preguntar solo lo que falte). Campos que lee, con el nombre exacto del brief: §7 «Arquetipo de paleta», «Paleta por roles», «Fuentes», «Textura», «Tema»; §3 los tres diales; cabecera `fondo_3d`; §1 «Idioma(s) y regiones»; §4 «Curvas permitidas»; §5 «Framework». Se ejecuta después de `bloque-stack-y-arranque`.
- **Arquetipo de paleta** (uno de 8) y **acento**. Si no hay, proponer uno desde el "Design Read" de una línea de la skill instalada `taste-skill` (`~/.claude/skills/taste-skill/SKILL.md`, §0).
- **1–2 familias tipográficas** (o "las de por defecto") e **idiomas** (¿japonés/CJK?).
- **Tema oscuro y/o `data-theme` por sección** (brief §7 «Tema»: único claro → `default`; único oscuro → `dark` en `<html>`; por página/sección → `data-theme` en cada `<section>`). La paleta del brief lista los 7 roles (`bg`, `fg`, `muted`, `surface`, `line`, `accent`, `on-accent`); si el brief solo trae un arquetipo, los HEX salen de `paletas-arquetipo.md` §2.
- **`fondo_3d`: ninguno | css | webgl.** Con `webgl` o video detrás del texto hay que atenuar la base (ver `paletas-arquetipo.md` §6).
- **Diales de `taste-skill` (§1)**, si el brief los trae. [S] `VISUAL_DENSITY` ≤ 3 → usar `--space-9…11` y ≥ 40 % de aire; `MOTION_INTENSITY` ≤ 3 → solo `--dur-micro/hover`, sin `--ease-overshoot` ni `--dur-scene`.
- **Stack** (de `bloque-stack-y-arranque`): vanilla/Astro (por defecto) o React ya existente.

## Flujo

1. **Paleta por roles** (`bg`, `fg`, `muted`, `surface`, `line`, `accent`, `on-accent`). Copiar el bloque del arquetipo desde `references/paletas-arquetipo.md` §5. Si cambias algún HEX, revalida (paso 8).
2. **Tipografía.** Elegir par en `references/familias.md` (§2 y §4); si el concepto cita una fuente comercial, dar su alternativa libre. Mantener la escala fluida de `references/escala-tipografica.md`; el cuerpo nunca baja de 15 px (móvil ≥ 14).
3. **Grid 12/8/4** con variables (`--cols`, `--margin`, `--gutter`, `--measure`) y breakpoints 700 / 1024 / 1440.
4. **Espaciado** base 4 px + saltos fluidos (`--space-1…11`).
5. **Motion**: 4 curvas, 5 duraciones, staggers y su versión `reduced` (`references/motion-tokens.css`).
6. **Capa de grano** separada (`.grain`, `pointer-events: none`), nunca pegada a componentes.
7. **Emitir**: copiar `assets/tokens.css` al proyecto, sustituir los roles y `--font-*`, borrar los `[data-theme]` que no se usen; si hay JS (GSAP/Three), copiar `assets/tokens.json` y leer de ahí. Cargar las fuentes con `font-display: swap` y precargar solo 1–2 pesos.
8. **Verificar**: `node scripts/check-tokens.js <tokens.css> <tokens.json>` (ver "Verificación").
9. Si hay japonés, leer `references/jp-y-cjk.md` y aplicar el bloque `:lang(ja)` (ya incluido en `tokens.css`).
10. Cerrar con la checklist de `bloque-calidad-a11y-rendimiento`.

## Decisiones por defecto

| Decisión | Valor | Origen |
|---|---|---|
| Breakpoints | 700 / 1024 / 1440 px (4 / 8 / 12 col) | Locomotive |
| Margen · gutter | 40/20/20 px · 20/20/10 px | Locomotive |
| `--measure` · `--content-max` | 640 px (`40rem`) · 1296 px opcional (quitar en inmersivas) | Google Caps |
| Display | `clamp(2.5rem, 7.6vw, 11rem)` (109 px a 1440) | Locomotive 110 px |
| Cuerpo | `clamp(.9375rem, .4vw + .85rem, 1.125rem)` (15 → 18 px) | Utsubo 16, Google Caps 16–18 |
| Micro | `.75rem` mayúsculas, tracking `.08em` | Utsubo 12, Kokuyo 11 |
| Familias y pesos | ≤ 2 familias, ≤ 3 pesos (400/500/600); por defecto Inter Tight (+ Instrument Serif solo si es editorial) | síntesis §6.5 |
| Acento | uno por pantalla, < 5 % del área | Locomotive, SBS, Guillaume |
| Curvas | `.215,.61,.355,1` / `.16,1,.3,1` / `.87,0,.13,1` / `.34,1.56,.64,1` | Locomotive / Unseen / Unseen / Oryzo |
| Duraciones | .18 / .4 / 1 / .5 / 2 s (micro, hover, reveal, page, scene) | movimiento §8.6 |
| `data-theme` | transición de fondo .3 s (`--dur-theme`) | Locomotive |
| Reduced motion | duraciones .01 s y staggers 0 | movimiento §8.6 |

Con un arquetipo claro, el tema oscuro es `[data-theme="dark"]` (acento aclarado a `#f0574d` [S]). Ver `references/paletas-arquetipo.md`.

## Referencias (qué leer y cuándo)

Todas en `references/` (rutas relativas a esta skill). Cada una es autocontenida y enlaza a la síntesis para profundizar.

| Archivo | Leer cuando |
|---|---|
| `paletas-arquetipo.md` | siempre en el paso 1: 8 arquetipos con HEX por rol, sitio que lo inspira, contraste calculado y qué se corrigió |
| `escala-tipografica.md` | paso 2, o si alguien pide cambiar tamaños: escalas reales por sitio, propuesta con `clamp()`, tabla de px a 360/768/1024/1440/1920 |
| `familias.md` | paso 2, o cuando el brief cite una fuente comercial: alternativa libre con enlace, licencias, carga |
| `motion-tokens.css` | paso 5, o para versión documentada y equivalentes GSAP (el bloque ya está dentro de `tokens.css`) |
| `jp-y-cjk.md` | solo si el sitio tiene japonés/CJK |
| `../assets/tokens.css` · `../assets/tokens.json` | paso 7: la plantilla que se copia |

Para profundizar (rutas absolutas): `/home/onii-diego/skills-onii/sintesis/tipografia-color-y-layout.md` (§2 grids, §3 tipografía, §4 color, §6 tokens), `/home/onii-diego/skills-onii/sintesis/movimiento-y-scroll.md` §8 (easings, duraciones, staggers, resortes), y los análisis en `/home/onii-diego/skills-onii/analisis/`.

**Respaldo si aún no existen las skills de fase 1+** (`bloque-scroll`, `bloque-texto-y-reveals`, `bloque-hover-y-cursor`, `bloque-componentes-ui`, `bloque-webgl-look`): para *usar* estos tokens en scroll/reveals/hover leer `/home/onii-diego/skills-onii/sintesis/movimiento-y-scroll.md` §2–§5; en componentes, `/home/onii-diego/skills-onii/sintesis/componentes.md`; en grano o postproceso WebGL, `/home/onii-diego/skills-onii/sintesis/webgl-3d-y-shaders.md`.

## Verificación

```bash
# from the skill folder; css-tree is optional (npm i css-tree@3.2.1) and used for strict CSS parsing
node scripts/check-tokens.js assets/tokens.css assets/tokens.json
```

Comprueba: CSS válido, contraste WCAG ≥ 4.5:1 de los pares `fg/bg`, `muted/bg`, `fg/surface`, `muted/surface`, `accent/bg`, `on-accent/accent` en los 8 arquetipos y 3 temas, píxeles de cada `clamp()` a 5 anchos, que `lead` quede ≥ ×1.15 sobre el cuerpo, y que `tokens.css`, `tokens.json` (colores, tipografía, espaciado, motion, grid), `motion-tokens.css` y la tabla de arquetipos de `paletas-arquetipo.md` digan lo mismo. Sale con código 1 si algo falla. Es aritmética, no una prueba en navegador: falta mirar la escala con texto real.

## Checklist

(De `tipografia-color-y-layout.md` §6.8.)
- [ ] ≤ 2 familias y ≤ 3 pesos.
- [ ] Display y cuerpo separados ≥ ×2.5 en todos los anchos; h1 ↔ cuerpo ≥ ×2.5 solo desde 1024 px (en móvil ≈ ×2.1, como los sitios medidos).
- [ ] Cuerpo desktop ≥ 15 px y móvil ≥ 14 px.
- [ ] Titulares de 2–7 palabras y un tono único.
- [ ] Acento < 5 % del área y con contraste ≥ 4.5:1 sobre `bg`.
- [ ] Grano en capa aparte con `pointer-events: none` y `opacity` ≤ .1.
- [ ] ≥ 40 % de aire (sin texto) en secciones de impacto.
- [ ] Grid declarado con variables y con cambio de columnas en 1024 y 700.
- [ ] Títulos hechos con imagen tienen texto alternativo.
- [ ] Fuentes pesadas (CJK) con subset; solo 1–2 pesos precargados.
- [ ] `node scripts/check-tokens.js` pasa; si cambiaste un HEX o un `clamp()`, se volvió a correr.
- [ ] Ningún valor de color ni de duración fuera de los tokens.
- [ ] Checklist de `bloque-calidad-a11y-rendimiento` ejecutada (contraste real sobre imagen/3D, reduced-motion de lo que no son tokens, presupuestos de fuentes).

## Riesgos

- **Los `clamp()` y los presupuestos son propuestas [S]**, no validadas con proyectos reales; probar a 360 / 768 / 1024 / 1440 / 1920 px con el texto real antes de fijarlos.
- **Contraste sobre imagen o 3D:** los pares de la tabla son contra color plano. Sobre video/WebGL medir sobre el fondo real o atenuar (×0.7 en Tao Tajima) / `text-shadow` (Utsubo).
- **Valores corregidos respecto a la síntesis:** 5 de 8 arquetipos tenían `muted`/`fg`/`surface` bajo 4.5:1 (y la corrección sugerida para Papel suave, `#7A766E`, daba 4.45:1). `lead` también se cambió. El detalle está en `paletas-arquetipo.md` §4 y `escala-tipografica.md` §5.
- **Fuentes de pago** (Helvetica Now, PP Mori, PP Locomotive New, Saol Display, Neue Montreal, Neue Machina, Halyard, Garamond Premier Pro): no usarlas sin licencia; dar la alternativa libre de `familias.md`.
- **Zoom de texto:** los tamaños solo en `vw` (display a lead) no crecen con el zoom del navegador; ver `escala-tipografica.md` §6.
- **Reduced motion:** los tokens solo neutralizan lo que lee `--dur-*`/`--stagger-*`; parallax, scrub, video y WebGL necesitan su propio guard.
- **Títulos como imagen** (Homunculus) pierden accesibilidad y SEO: texto alternativo obligatorio.
- **Alcance:** formularios complejos, e-commerce/checkout, dashboards y tablas quedan fuera; redirigir a `ui-ux-pro-max` o `taste-skill`.
- **Convivencia:** en un rediseño de app existente manda `diseno`/`diseno1.1`; esta skill solo aporta tokens y no impone fondo 3D (eso lo decide `fondo_3d` del brief).

Al terminar, invocar la checklist de `bloque-calidad-a11y-rendimiento`.
