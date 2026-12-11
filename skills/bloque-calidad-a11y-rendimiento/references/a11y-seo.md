# Accesibilidad y SEO observados

Fuente: `/home/onii-diego/skills-onii/sintesis/stack-tecnico.md` §6. Marca [S] = criterio de esta skill.

## 1. Patrones de accesibilidad que sí se pueden aplicar (originales, no copiar código)

| Patrón | Referente | Cómo |
|---|---|---|
| Capa DOM espejo invisible | Shader | `#a11y-overlay` con `nav[aria-label]`, `section[aria-label]`, `address`; todo el copy del canvas duplicado como DOM. Canvas con `aria-hidden="true"` |
| Toggle de animaciones visible + preferencia persistida | Kokuyo | Default desde la media query, override en `localStorage`; switch "Site animations ON/OFF"; reglas CSS de modo reducido |
| Texto dividido accesible | Oryzo (SplitText), Locomotive | `aria-label` en el contenedor y `aria-hidden="true"` en las partes |
| ARIA completo en menú, acordeón, switch | Kokuyo | `aria-expanded/controls`, `role="switch"`, `aria-current`, `aria-live` |
| `<ruby>` semántico, foco visible 2 px, `forced-colors` | Google Caps | |
| Hovers protegidos | Junni, Utsubo | `@media (hover:hover) and (pointer:fine)` |
| Gate explícito antes del audio, mute persistente | Utsubo | |
| Subtítulos en voz y opción "sin sonido" | Homunculus | |
| Focus-trap en menú/modales, `Esc` cierra | Locomotive | |
| Foco visible 3 px | Summer Afternoon | |

## 2. Checklist de semántica y teclado [S] (derivada de los patrones anteriores)
- Un único `<h1>` con el mensaje real; jerarquía h2/h3 sin saltos.
- Landmarks: `header`, `nav` (con `aria-label`), `main`, `footer`. Skip link al contenido (solo Shader lo tiene).
- `lang` correcto en `<html>` (Tao Tajima: `lang="ja"` con contenido en otro idioma).
- `<button>` para acciones, `<a href>` para navegación. Si algo parece botón pero es `div`, añadir `role`, `tabindex="0"` y teclado Enter/Espacio, o mejor, cambiar a `<button>`.
- `:focus-visible` explícito en todo lo que tenga hover; nunca `outline:0` sin sustituto.
- Zoom permitido: `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- Objetivos táctiles >= 44-48 px (componentes.md §19).
- Cambios dinámicos (contadores, "copied", errores) con `aria-live`.
- Foco gestionado al abrir/cerrar overlays; `Esc` cierra.
- `<img>` con `alt` descriptivo (o `alt=""` si es decorativa); titulares hechos con imagen llevan texto alternativo.
- Video decorativo: `muted playsinline` + `preload="none"` + `poster`; si tiene audio relevante, subtítulos.
- Contraste: texto normal >= 4.5:1, grande (>=24 px o >=18.66 px negrita) >= 3:1, componentes UI >= 3:1 (WCAG 2.x). Usa `scripts/contraste.mjs`. Sobre video o imagen, usar scrim.
- Estados activos no solo por color (tipografía/subrayado).

## 3. SEO: lista mínima

Referentes con SEO serio: Locomotive, Utsubo, Shader (JSON-LD, hreflang/sitemap, `llms.txt`). Los de experiencia y portafolio lo descuidan.

| Elemento | Mínimo |
|---|---|
| `<title>` | Único por ruta (p5aholic y SBS repiten el mismo en todas) |
| `meta description` | Descriptiva, no de 7 palabras (Summer Afternoon) |
| Canonical | Propio de cada ruta (p5aholic apunta siempre a la home: mal) |
| Open Graph + Twitter | `og:title`, `og:description`, `og:image` (1200x630), `og:url`, `twitter:card` |
| JSON-LD | `Organization` + `WebSite` (`@graph`); `Service`/lista de proyectos si aplica |
| Sitemap + robots | `sitemap.xml`, `robots.txt` |
| hreflang | Si hay varios idiomas (Locomotive en/fr/x-default) |
| `theme-color`, manifest | Personalizados (Oryzo dejó el manifest de plantilla) |
| HTML servido con contenido | Si es CSR con body vacío (Summer Afternoon) el copy no se indexa: SSR/prerender o capa DOM |
| Opcional | `llms.txt` (Locomotive, Utsubo) |

Honestidad: los análisis no midieron Core Web Vitals (LCP/INP/CLS); no afirmes que un sitio "cumple CWV" sin medirlo (Lighthouse/PageSpeed en dispositivo real).

Profundizar: `/home/onii-diego/skills-onii/sintesis/stack-tecnico.md` §6 y `/home/onii-diego/skills-onii/sintesis/componentes.md` §19.
