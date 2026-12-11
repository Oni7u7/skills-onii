# Respaldos de fase 1: qué leer mientras la skill no exista

Las skills de fase 1+ (`bloque-scroll`, `bloque-texto-y-reveals`, `bloque-hover-y-cursor`, `bloque-preloader-e-intro`, `bloque-transiciones-pagina`, `bloque-webgl-base`, `bloque-webgl-look`, `bloque-componentes-ui`, `bloque-sonido` y los `sitio-<tipo>`) todavía no están construidas. Antes de usar un respaldo, comprobar si ya existe `/home/onii-diego/skills-onii/skills/<nombre>/SKILL.md`: si existe, invocarla y no leer el respaldo.

Mientras tanto, leer la sección indicada de la síntesis (ruta absoluta + número de sección), aplicar el motor de movimiento y los parámetros del `DESIGN-BRIEF.md`, y respetar siempre: tokens de `bloque-tokens-diseno`, `prefers-reduced-motion`, DOM como fuente del copy y la checklist final de `bloque-calidad-a11y-rendimiento`. Los snippets de las síntesis son originales pero **no se ejecutaron**: fijar versiones y probarlos antes de darlos por buenos (`webgl-3d-y-shaders.md` §0 y §9). Cada sección citada fue verificada con `grep` (ver `## Verificación` al final).

Abreviaturas: M = `/home/onii-diego/skills-onii/sintesis/movimiento-y-scroll.md` · W = `/home/onii-diego/skills-onii/sintesis/webgl-3d-y-shaders.md` · P = `/home/onii-diego/skills-onii/sintesis/patrones.md` · C = `/home/onii-diego/skills-onii/sintesis/componentes.md` · T = `/home/onii-diego/skills-onii/sintesis/tipografia-color-y-layout.md` · K = `/home/onii-diego/skills-onii/sintesis/stack-tecnico.md`.

## 1. Bloques

| Bloque aún no construido | Leer (archivo y sección) | Notas |
|---|---|---|
| `bloque-scroll` | M §2 (tabla §2.1, variantes §2.2, recetas §2.4–§2.7, móvil §2.8); P §4 (IDs `smooth-scroll-lenis`, `scroll-nativo-en-movil`, `seccion-pinned-scrub`...); K §8.1 (Lenis + ticker) | Un solo dueño del scroll; `lenis.stop()` al abrir overlays; fijar versión de Lenis |
| `bloque-texto-y-reveals` | M §3 (tabla §3.1, reglas §3.2, recetas §3.3–§3.6); P §5 (reveals) y §11 (tipografía); K §6.1 (texto partido con `aria-label`) | Letras partidas: `aria-label` en el padre y `aria-hidden` en las letras |
| `bloque-hover-y-cursor` | M §4 (hovers, §4.5 guía de elección, recetas §4.6–§4.8) y §5 (cursores, recetas §5.3–§5.4); P §6 y §7 | Un lenguaje de hover; `(hover:hover) and (pointer:fine)`; mantener `:focus-visible` |
| `bloque-preloader-e-intro` | M §1 (tabla §1.1, familias §1.2, recetas §1.3–§1.4); P §3 | Progreso real con mínimo visible, modo rápido, precompilar shaders dentro; no bloquear el scroll sin salida |
| `bloque-transiciones-pagina` | M §6 (tabla §6.1, recetas §6.3–§6.5 incl. View Transitions); P §8; K §3.3 | Canvas, menú, cursor y grano fuera del contenedor del router |
| `bloque-webgl-base` | W §3 (arquitectura, §3.1 canvas persistente, §3.4 loaders, §3.5 compresión, §3.6 DPR, §3.7 ciclo de vida), §5 (fallbacks y modos), §6 (presupuestos), §7 (anti-patrones); P §13.7; K §8.3 | Modos full/lite/static; copy y navegación en DOM |
| `bloque-webgl-look` | W §4 (T01–T19: post-proceso T06, grano/bloom, partículas T08, fondos T09, galerías T04, distorsión T05); P §13.1–§13.5 | Un solo pase final; los snippets dependen de la versión de three |
| `bloque-componentes-ui` | C §1–§16 (headers, menús, botones, enlaces, listas, tarjetas, galerías, case study, footers, cookies, formularios, toggles...) y §19 (checklist accesible); P §9, §10 y §16; T §2 y §6.7 | Formularios complejos quedan fuera de alcance; botones reales |
| `bloque-sonido` | M §7 (receta de audio con gate y toggle); P §14; W §3.4 (gates) | Muteado por defecto, gate + toggle + persistencia, `visibilitychange` |

## 2. Tipos de sitio (`sitio-<tipo>`)

Para cada tipo: receta en P §18 (fila A–H), el §14 (cómo replicarlo) y §16 (patrones) del análisis de referencia, la matriz de bloques de `matriz-sitio-x-bloque.md` y el stack de K §8.

| Skill de tipo (receta) | Leer | Análisis de referencia |
|---|---|---|
| `sitio-landing-sobria` (A) | P §18 fila A; K §8.1; T §6 | /home/onii-diego/skills-onii/analisis/02-producto-marca-campana/google-caps.md (§14, §16); /home/onii-diego/skills-onii/analisis/02-producto-marca-campana/kokuyo.md (§14, §16) |
| `sitio-estudio-agencia` (B) | P §18 fila B; K §8.2; M §10 fila estudio | /home/onii-diego/skills-onii/analisis/01-estudios-agencias/locomotive.md (§14, §16); /home/onii-diego/skills-onii/analisis/01-estudios-agencias/junni.md (§14, §16) |
| `sitio-experiencia-3d` (C) | P §18 fila C; K §8.3; W §3, §5, §6, §8 | /home/onii-diego/skills-onii/analisis/01-estudios-agencias/utsubo.md; /home/onii-diego/skills-onii/analisis/01-estudios-agencias/shader.md; /home/onii-diego/skills-onii/analisis/01-estudios-agencias/homunculus.md; /home/onii-diego/skills-onii/analisis/01-estudios-agencias/unseen.md (§14, §16 de cada uno) |
| `sitio-portafolio-creativo` (D y F) | P §18 filas D y F; W §8 (puntos 2 y 4) | /home/onii-diego/skills-onii/analisis/04-portafolios-creativos/guillaumegouessan.md; /home/onii-diego/skills-onii/analisis/04-portafolios-creativos/taotajima.md (§14, §16) |
| `sitio-laboratorio-galeria` (E) | P §18 fila E; P §17 (`bloqueo-movil-aviso` es un anti-patrón: degradar, no bloquear) | /home/onii-diego/skills-onii/analisis/03-laboratorios-experiencias/p5aholic-experiments.md (§14, §16) |
| `sitio-mundo-explorable` (G) | P §18 fila G; W §8 (punto 6) | /home/onii-diego/skills-onii/analisis/03-laboratorios-experiencias/summer-afternoon.md; /home/onii-diego/skills-onii/analisis/03-laboratorios-experiencias/sbs-storyline.md (§14, §16) |
| `sitio-lanzamiento-cinematico` (H) | P §18 fila H; W §8 (punto 5); M §10 fila "landing de producto con 3D" | /home/onii-diego/skills-onii/analisis/02-producto-marca-campana/oryzo.md (§14, §16) |

Reglas de compatibilidad al combinar sin skill de tipo: P §18 "Reglas de compatibilidad observadas" (6 reglas).

## 3. Dónde están las skills ya construidas

- `/home/onii-diego/skills-onii/skills/bloque-tokens-diseno/SKILL.md` · `.../bloque-calidad-a11y-rendimiento/SKILL.md` · `.../bloque-stack-y-arranque/SKILL.md` (fase 0; las tres existen en disco a la fecha de la revisión; aun así comprobar antes de invocar).
- Convivencia con skills instaladas: `/home/onii-diego/skills-onii/sintesis/mapa-de-skills.md` §1.4.

## Verificación

Cada encabezado citado (`§N` y `§N.M`) de las seis síntesis se comprobó con `grep -E '^#{2,4} N[. ]'` sobre el archivo correspondiente; los análisis se comprobaron con `grep -E '^## 14\.'` y `'^## 16\.'` (los 14 los tienen). Resultado de la última comprobación: sin secciones faltantes. Si una síntesis se reestructura, repetir la comprobación.
