# Escala tipográfica: medida en 14 sitios y propuesta fluida verificada

Fuente: `/home/onii-diego/skills-onii/sintesis/tipografia-color-y-layout.md` §3 (escalas reales, estrategias fluidas) y §6.4 (propuesta). Valores medidos en cada análisis a 1440 px (desktop) y 412 px (móvil) salvo indicación. `[P]` = estimado visual, `[S]` = criterio propio de la síntesis o de esta skill, no medido en un sitio.

Profundizar: [`tipografia-color-y-layout.md` §3](/home/onii-diego/skills-onii/sintesis/tipografia-color-y-layout.md) y la sección 5 de cada análisis en `/home/onii-diego/skills-onii/analisis/`.

## 1. Escalas reales por sitio (desktop / móvil, en px)

| Sitio | Display | H1 | H2 | Cuerpo | Micro / caption | Line-height | Tracking |
|---|---|---|---|---|---|---|---|
| Locomotive | 110 / 40 (7.6389vw, piso 40) | 70 / 36 | 26 / — | 26 / 18 | 15 / 15 | display 1–1.1; cuerpo 1.2–1.4 | `normal` |
| Utsubo | 96 / 48 (peso 100) | 40 / 33 | 40 / 29 | 16 / 16 | 12 / 12 | 1.2 títulos; 1.6–1.8 cuerpo | .5 px en etiqueta |
| Homunculus | correo 70 / 30 | (títulos son imagen) | 24 / 22 | 18 EN · 22 JA / 16 · 18 | 14–15 / 12–14 | 1.3–1.6 | +.02em UI; −.06em JA |
| Shader | ≈200–220 [P] | ≈100 / ≈40 [P] | ≈84–98 [P] | ≈18–19 / ≈15–16 [P] | ≈13–20 | 1.1–1.25; cuerpo 1.5 | ≈ −.01em en H1 |
| Unseen | 90 / 87.5 (menú) | 57.6 / oculto | ≈80 / ≈52 [P] | 14.4 / 14 | 9–11.5 / 8.75–14 | .9 display; 1.5 cuerpo | −.1rem display; 0 cuerpo |
| Junni | 259 / 74 | 148 / 44 | 63 / 27 | lead 26.5 / 13; caso 17 / 14 | 18–19 / 10–15 | .75–1 display; JP 2.0–2.27 | .05–.1em |
| Oryzo | 227 / 29 | 123 / 105 (164 @1920) | 51 / 42 | 28.5 / 20; body2 18 | 12–13.5 | h1 .9; cuerpo 1.2–1.33 | h1 −.018em |
| Google Caps | — | 90 / 49 (`min(12vw,10vh)`, peso 300) | 36 / 24 | 16–18 / 16–18 | 11.2 | 1.444 | −.25 px h2; +.5 px botón |
| Kokuyo | 45 / 35 | 45 / ≈35 | 35 / — | 15 (lh 28) / 15 | 11–13 | hero 56 px; 28 internas | 0 |
| Summer Afternoon | loader 50 | 45 / 32 | — | 30 / 25 | contador 33 / 27 | 1 | −.03em |
| p5aholic | 180 (12.5vw) | 45 (3.14vw) | — | 45 | link/handle 18; números 22 (no son desktop/móvil) | 1 / 1.15 | 0; +.04em números |
| SBS Story Line | ≈11.9vh (imagen) | — | — | ≈25 / 20.5 | 19 / 13 | 1.33 | 0 |
| Guillaume Gouessan | 50 / 30 | 64 / 32 | 24 / 16 | 20 / 15 | 14 / 16 | 1; cuerpo 1.25 | 4 px en "WORK" |
| Tao Tajima | 50 / 33 | 45 / 31 | 24 / 15 | 15 / 13 | 14 / 12 | 1.25; desc 1.9 | 1.35em nombre; .6em rol |

Lo que se repite (de la síntesis §3.2):
- **Pocos pasos, muy separados.** p5aholic 180 / 45 / 18–22; Locomotive 110 / 70 / 26 + base 15. La escala no es modular.
- **Cuerpo desktop de 13.5–18 px** en sitios de producto/estudio (Oryzo, Kokuyo 15, Utsubo 16); los portafolios suben a 20–30.
- **Display con tracking negativo** (Unseen −.1rem, Oryzo −.018em, Summer Afternoon −.03em); **cuerpo en 0**; **micro con tracking positivo** (Tao Tajima .4–1.38em).
- **Mayúsculas solo en microcopy** (Utsubo, Unseen, Oryzo h2–h4).

## 2. Estrategias de tipografía fluida observadas

| Estrategia | Cómo funciona | Sitio |
|---|---|---|
| rem líquido | la raíz escala con el viewport | Kokuyo (1 rem = vw/1440, tope 1.5 px), Oryzo, Unseen `clamp(14px,1vw,38px)` |
| `min()` con congelado | escala lineal y se congela en 1600 | Junni |
| `clamp` px + vw | interpola entre dos viewports | Junni: `clamp(20px, 12.615px + .962vw, 28px)` = 20 px a 768 → 28 px a 1600 |
| vw/vh puro | sin límites, composición tipo póster | p5aholic, Tao Tajima (móvil), SBS |
| `min(vw, vh)` | el alto manda en pantallas apaisadas | Google Caps H1 `min(12vw,10vh)` |
| root escalonado | la raíz salta por rangos (15→17→19→21 px) | Locomotive |
| escalones fijos por breakpoint | sin fluidez | Summer Afternoon, Guillaume (×1 / ×.75 / ×.5), Utsubo |

Riesgos documentados: Oryzo a 768 px (h1 65.6 px, nav 6.4 px); Kokuyo a 768 px (1 rem = 0.533 px, texto pequeño diminuto); p5aholic (lo que va en px se ve más chico en pantallas grandes). **Lección: la fluidez total necesita piso legible.**

## 3. Escala propuesta (con `clamp()`) [S]

Los máximos coinciden con lo medido a 1440 en los sitios más cercanos. Son los mismos valores que `assets/tokens.css` (los `--fs-*`), con una corrección sobre la síntesis (ver §5).

| Rol | `clamp()` | line-height | tracking | Referencia medida |
|---|---|---|---|---|
| `display` | `clamp(2.5rem, 7.6vw, 11rem)` | .95 (rango .9–1) | −.02em | Locomotive 110 px; p5aholic 180 px |
| `h1` | `clamp(2rem, 4.6vw, 4.5rem)` | 1.08 | −.015em | Locomotive 70; Guillaume 64 |
| `h2` | `clamp(1.75rem, 3vw, 2.8rem)` | 1.15 | −.01em | Utsubo 40; Kokuyo 45 |
| `h3` | `clamp(1.25rem, 2vw, 2.25rem)` | 1.2 | 0 | Google Caps 36/28; Kokuyo 29–35 |
| `lead` | `clamp(1.125rem, 1vw + .75rem, 1.625rem)` | 1.35 | 0 | Locomotive 26; Guillaume 20 |
| `body` | `clamp(.9375rem, .4vw + .85rem, 1.125rem)` | 1.55 (JP 1.9–2.0) | 0 | Utsubo 16; Google Caps 16–18 |
| `caption` | `clamp(.8125rem, .2vw + .75rem, .9375rem)` | 1.35 | 0 a +.02em | Locomotive 15; Kokuyo 13 |
| `micro` (mayúsculas) | `.75rem` fijo | 1.3 | +.04 a +.1em (por defecto .08em) | Utsubo 12; Kokuyo 11 |

Pesos: 400 texto, 500 UI y titulares, 600–700 microcopy. Un peso 100–300 en display solo si la fuente lo soporta (Utsubo usa 100 a 96 px).

## 4. Verificación: px resultantes (1 rem = 16 px)

Calculado con un script que evalúa los `clamp()` leídos de `assets/tokens.css` en cada ancho de viewport. **No es una medición en navegador**: es aritmética del `clamp()`; falta mirarlo en una página real.

| Rol | `clamp()` | 360 px | 768 px | 1024 px | 1440 px | 1920 px |
|---|---|---:|---:|---:|---:|---:|
| `display` | `clamp(2.5rem, 7.6vw, 11rem)` | 40.0 | 58.4 | 77.8 | 109.4 | 145.9 |
| `h1` | `clamp(2rem, 4.6vw, 4.5rem)` | 32.0 | 35.3 | 47.1 | 66.2 | 72.0 |
| `h2` | `clamp(1.75rem, 3vw, 2.8rem)` | 28.0 | 28.0 | 30.7 | 43.2 | 44.8 |
| `h3` | `clamp(1.25rem, 2vw, 2.25rem)` | 20.0 | 20.0 | 20.5 | 28.8 | 36.0 |
| `lead` | `clamp(1.125rem, 1vw + .75rem, 1.625rem)` | 18.0 | 19.7 | 22.2 | 26.0 | 26.0 |
| `body` | `clamp(.9375rem, .4vw + .85rem, 1.125rem)` | 15.0 | 16.7 | 17.7 | 18.0 | 18.0 |
| `caption` | `clamp(.8125rem, .2vw + .75rem, .9375rem)` | 13.0 | 13.5 | 14.0 | 14.9 | 15.0 |
| `micro` | `.75rem` | 12.0 | 12.0 | 12.0 | 12.0 | 12.0 |

Razones entre pasos (para el checklist "separados ≥ ×2.5"):

| Razón | 360 | 768 | 1024 | 1440 | 1920 |
|---|---:|---:|---:|---:|---:|
| display / body | 2.66 | 3.50 | 4.40 | 6.08 | 8.11 |
| h1 / body | 2.13 | 2.12 | 2.66 | 3.68 | 4.00 |
| display / h1 | 1.25 | 1.65 | 1.65 | 1.65 | 2.03 |
| lead / body | 1.20 | 1.18 | 1.26 | 1.44 | 1.44 |

Lectura honesta de los resultados:
- **Pisos cumplidos:** cuerpo ≥ 15 px en todos los anchos (móvil ≥ 14 px, desktop ≥ 15 px); caption ≥ 13 px; micro 12 px.
- **display ↔ cuerpo ≥ ×2.5 en todos los anchos** (mínimo 2.66 a 360). Es la lectura del checklist que esta skill adopta.
- **h1 ↔ cuerpo** llega a ×2.5 solo desde 1024 px; en móvil queda en ×2.1. Es coherente con lo medido (Locomotive 36/18 = ×2.0; Guillaume 32/15 = ×2.1), pero no cumple ×2.5 en móvil. No se forzó para no inflar el h1 móvil.
- **display ≈ h1 en móvil** (40 vs 32 px, ×1.25): no usar los dos en la misma pantalla de 360 px; elegir uno como titular y bajar el otro de rol.
- **h3 y lead se acercan** a 768 px (20.0 vs 19.7 px): se distinguen por peso (h3 500, lead 400), no por tamaño.
- El display llega a ≈146 px a 1920 y no toca el tope de 11 rem (176 px) hasta ≈2320 px. Si se quiere "póster" en pantallas grandes, subir el tope es decisión de diseño.

## 5. Corrección respecto a la síntesis

`tipografia-color-y-layout.md` §6.4 propone `lead = clamp(1.125rem, 1.4vw, 1.625rem)`. Al calcularlo: el término `1.4vw` no supera el piso de 18 px hasta ≈1286 px, así que el `lead` mide **18 px entre 360 y 1024 px**, casi igual al cuerpo (17.7 px a 1024; razón 1.02). Se cambió a `clamp(1.125rem, 1vw + .75rem, 1.625rem)` [S]: da 18 → 19.7 → 22.2 → 26 px y razón ≥ 1.18. Los demás `clamp()` se conservan tal cual.

## 6. Riesgos y qué falta

- **Zoom de texto (WCAG 1.4.4):** los términos solo en `vw` (display, h1, h2, h3, lead) no crecen cuando el usuario hace zoom de navegador (el viewport en px CSS se encoge a la vez). El cuerpo y el caption sí llevan un término en `rem`. Para titulares críticos se puede sumar un término `rem`, p. ej. `clamp(2rem, 1rem + 3.6vw, 4.5rem)`; no se validó. [S]
- **Falta mirar** la escala con texto real a 360 / 768 / 1024 / 1440 / 1920 (la síntesis §7 pide esa validación antes de fijar valores).
- **Titulares largos:** a 360 px el contenido útil mide 320 px (margen 20); un `display` de 40 px con una palabra larga puede desbordar. Probar con el titular real y dejar que parta en líneas (`text-wrap: balance` [S]).
- **Escalas escalonadas** (Summer Afternoon, Guillaume) son una alternativa válida si el diseño es de póster por breakpoint: no son fluidas y no se cubren aquí.
- **Texto en WebGL** (Shader, Unseen): las medidas son visuales `[P]`; no hay CSS que copiar.
