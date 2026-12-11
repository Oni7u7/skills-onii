# decision.md - elegir el stack (ligero / medio / pesado)

Fuente: `/home/onii-diego/skills-onii/sintesis/stack-tecnico.md` §8.0 y §9. Los presupuestos de los tres stacks son **[S]** (criterio de la sintesis, no medidos en proyectos reales; los Core Web Vitals no se midieron en los analisis).

## 1. Tabla de decision (§8.0)

| Pregunta | Ligero | Medio | Pesado |
|---|---|---|---|
| 3D o shaders como protagonista | No | Opcional (un canvas decorativo) | Si |
| Navegacion entre paginas con transicion | No necesariamente | Si (router o View Transitions) | Si, con canvas persistente |
| CMS | Rara vez | Si (headless o archivos) | Depende |
| Referentes | Google Caps, Kokuyo, Guillaume Gouessan (parcial) | Locomotive, Junni, Utsubo (parcial) | Utsubo, Shader, Unseen, Oryzo |

Regla: **elegir por el concepto, no por moda** (§9 punto 1). Ante la duda entre dos, el mas ligero; se sube de stack cuando una pantalla concreta lo exige.

## 2. Arbol de decision rapido [S]

1. Todo el sitio cabe en 1-3 paginas, sin CMS, sin 3D -> **ligero**.
2. Varias paginas / casos de estudio / SEO por ruta / CMS / transiciones -> **medio** (Astro).
3. El 3D es el concepto, o hay canvas persistente entre rutas -> **pesado**.
4. El proyecto **ya es React/Next** -> quedarse en Next (medio o pesado-B). No migrar. La API de Motion la lleva la skill instalada `motion`.
5. El equipo es Vue -> Nuxt (referente: p5aholic). Mismas reglas del stack medio.

## 3. Defaults del mapa (§2.19)

| Decision | Valor | Origen |
|---|---|---|
| Medio por defecto | Astro | Utsubo, Junni, Oryzo |
| Si ya hay React | Next + R3F + Zustand | Shader |
| GSAP | core + SplitText; ScrollTrigger solo si hay pin/scrub | Oryzo (SplitText), Junni/Unseen (ScrollTrigger) |
| Lenis | version fija (la sensacion depende de ella) | leccion de Junni |
| CMS | microCMS / Prismic, o Markdown/JSON si el contenido es pequeno | Junni / Shader |
| Fuera del contenedor del router | canvas, menu, cursor, grano | Utsubo, Junni, Unseen |

## 4. Entradas que cambian la decision

| Entrada del brief | Efecto |
|---|---|
| `fondo_3d: ninguno` | ligero o medio; no instalar three |
| `fondo_3d: css` | ligero o medio; gradientes/CSS, sin three |
| `fondo_3d: webgl` decorativo (1 canvas) | medio + `three` (JS inicial <= 300 KB gzip) |
| `fondo_3d: webgl` como concepto | pesado |
| Framework del equipo (React/Vue/Svelte) | respetarlo; aplicar las reglas del medio dentro de el |
| CMS | Markdown/JSON -> Astro content collections; headless -> medio |
| Hosting | CDN estatico (Cloudflare Pages, S3+CloudFront, Vercel/Netlify). SSR solo si hay datos dinamicos |

## 5. Lo que esta FUERA de esta familia

Formularios complejos, e-commerce/checkout, dashboards y tablas: redirigir a `ui-ux-pro-max` / `taste-skill`. Migrar un proyecto existente: no es esta skill.

## 6. Checklist transversal (§9, 13 puntos)

1. Elegir el stack por el concepto (§8.0), no por moda.
2. Fijar versiones de Lenis, GSAP y three.
3. Un solo reloj: `gsap.ticker` o un rAF propio, nunca dos.
4. Canvas, menu y cursor fuera del contenedor del router.
5. `motion-pref.js` desde el dia 1; toggle visible si hay movimiento fuerte (Kokuyo).
6. HTML semantico con el copy real en el DOM; si el texto vive en WebGL, capa espejo (Shader).
7. Texto partido por letra: `aria-label` en el contenedor y `aria-hidden` en las letras (Oryzo).
8. Foco visible, zoom permitido, `<button>` reales.
9. Video: variante movil, `preload="none"`, `poster`, pausa fuera de vista.
10. Nombres de archivo con hash de contenido; nada de `?v=random`.
11. 3D: Draco + KTX2, tope de DPR, `visibilitychange`, preloader con progreso real.
12. SEO: `title`/description unicos por ruta, canonical, OG/Twitter, JSON-LD (`Organization`/`WebSite`), sitemap, `lang` correcto.
13. Validar el diagnostico del stack con el codigo, no con regex (§5 fila 17 de la sintesis).

## 7. Versiones de los referentes: no fijar por imitacion

Los referentes usan versiones antiguas (three r86-r186, GSAP 1.19-3.15, Lenis 1.1.8-1.3.3). Fijar por **compatibilidad** con lo que se instala hoy, no copiando el numero de un sitio. Versiones verificadas con `npm view` al construir esta skill (2026-12): ver `medio.md` y `pesado.md`; vuelve a consultarlas con `npm view <pkg> version` antes de arrancar.

Profundizar: `/home/onii-diego/skills-onii/sintesis/stack-tecnico.md` §8.0, §9; `/home/onii-diego/skills-onii/sintesis/patrones.md` (recetas de sitio).
