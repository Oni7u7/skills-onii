# medio.md - stack MEDIO: Astro (o Nuxt/Next) + GSAP + Lenis + router

Fuente: `/home/onii-diego/skills-onii/sintesis/stack-tecnico.md` §8.2. Referentes: Junni (Astro + Swup + GSAP/ScrollTrigger + Lenis + three), Utsubo (Astro + Taxi + Lenis), Locomotive (SSR + Barba + GSAP + Lenis). Presupuestos **[S]**.

**Cuando:** estudio o agencia con varias paginas, casos de estudio, CMS, SEO fuerte, transiciones entre paginas y, quiza, un canvas decorativo ligero.

## 1. Scaffold (comandos exactos, no interactivos)

Requisito: Node >= 22.23.4 (motor de astro 7.5.0; verificado con `npm view astro@7.5.0 engines`).

```bash
npm create astro@latest -- mi-sitio --template minimal --install --no-git --no-ai --yes --skip-houston
cd mi-sitio
npm i gsap@3.15.1 lenis@1.3.30 swup@4.10.0 @swup/head-plugin@2.3.1 @swup/scripts-plugin@2.1.0
npm i -D @astrojs/check@0.9.12 typescript@6.0.3    # solo si quieres `astro check`
```
Probado: `npm create astro@latest -- x --template minimal --no-install --no-git --no-ai --yes --skip-houston --dry-run` termina bien (create-astro 5.3.3). Revision: scaffold + `npm install` + `npm run build` + `astro check` ejecutados con estos comandos (Node 26) y el layout/router de abajo: build OK. Falta probar la navegacion en navegador [S].

Alternativas de router: Taxi (`@unseenco/taxi@2.0.0`, ojo: el paquete `taxi.js` 0.3.5 es otro), Barba (`@barba/core@2.10.3`), o View Transitions nativas con fallback (propuesta de Locomotive §14). Elegir **uno**.

## 2. Estructura (§8.2)

```
src/
  pages/ index.astro  about.astro  work/[slug].astro  404.astro
  layouts/Base.astro          # <header>, <main id="swup">; canvas/cursor/grano FUERA del contenedor
  components/ Hero.astro  CaseCard.astro  Footer.astro  Menu.astro
  scripts/
    boot.ts                   # motion-pref -> lenis -> gsap -> router
    motion-pref.ts            # copia de assets/motion-pref.js (renombrar a .ts o dejar .js)
    scroll.ts  router.ts  reveals.ts
    gl/                       # opcional (ver pesado.md)
  styles/ tokens.css  base.css  motion.css
  content/ work/*.md          # o CMS headless
public/ fonts/ img/ video/
```
Copiar `assets/starter-ligero/css/*` a `src/styles/` y `assets/starter-ligero/js/{motion-pref,scroll,reveal}.js` a `src/scripts/` como punto de partida (misma logica).

## 3. Layout base con zonas persistentes (original)

```astro
---
// src/layouts/Base.astro
import '../styles/base.css';
const { title, description } = Astro.props;   // needs `site` in astro.config.mjs (canonical URL)
---
<html lang="es">
<head>
  <meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>{title}</title><meta name="description" content={description} />
  <link rel="canonical" href={new URL(Astro.url.pathname, Astro.site)} />
  <script is:inline>document.documentElement.classList.add('js');</script>
</head>
<body>
  <a class="skip-link" href="#main">Saltar al contenido</a>
  <!-- PERSISTENT: outside the router container -->
  <header class="site-header"><!-- nav + [data-motion-toggle] --></header>
  <div class="cursor" aria-hidden="true"></div>
  <div class="grain" aria-hidden="true"></div>
  <!-- SWAPPED by the router on every visit -->
  <main id="swup" class="transition-fade"><slot /></main>
  <script>import '../scripts/boot.ts';</script>
</body>
</html>
```

## 4. Hooks de transicion (original, patron de Junni con Swup)

```ts
// router.ts - re-initialise everything that depends on the DOM after each visit
import Swup from 'swup';
import SwupHeadPlugin from '@swup/head-plugin';
import SwupScriptsPlugin from '@swup/scripts-plugin';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger'; // only if the site pins/scrubs
import type Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

type RouterDeps = { getLenis: () => Lenis | null; initModules: (scope: Document) => void };

export function initRouter({ getLenis, initModules }: RouterDeps) {
  const swup = new Swup({ containers: ['#swup'], plugins: [new SwupHeadPlugin(), new SwupScriptsPlugin()] });
  swup.hooks.on('visit:start', () => getLenis()?.stop());
  swup.hooks.on('content:replace', () => ScrollTrigger.getAll().forEach((t) => t.kill()));
  swup.hooks.on('page:view', () => {
    getLenis()?.scrollTo(0, { immediate: true });
    getLenis()?.start();
    initModules(document);            // re-reads [data-module] / [data-reveal]
    ScrollTrigger.refresh();
  });
  return swup;
}
```
Revision: los hooks `visit:start`, `content:replace` y `page:view` existen en los tipos de swup 4.10.0; el snippet compila (`astro build` + `astro check`, Astro 7.5.0) pero **la navegacion real con Swup no se ejecuto en navegador** [S]. Si no hay ScrollTrigger, borrar esas lineas (y el registro del plugin).

## 5. Presupuesto [S]

| Concepto | Presupuesto | Ancla |
|---|---|---|
| JS inicial (gzip) | <= 150 KB sin three; <= 300 KB con un canvas three basico | Junni `entry-hoisted` 785 KB con todo (a evitar); SBS 570 KB transferidos |
| Chunks por ruta | Lottie, Matter, formularios e islas React **solo bajo demanda** | Junni (Lottie diferido; GSAP duplicado = anti-ejemplo) |
| Peso total de la home | <= 3 MB sin video; <= 8 MB con video | Locomotive 19.9 MB y Junni 14.3 MB son anti-ejemplos |
| Requests | <= 60 al evento load | Locomotive 54 |
| Imagenes | AVIF/WebP + placeholder tiny (10 px) + IntersectionObserver | Locomotive (`-10w`, `-300w`) |
| Video | max. 2 simultaneos; pausar fuera de vista | Junni falla con 5 en paralelo |
| Transicion | <= 600 ms hasta contenido nuevo interactivo | Junni bloquea ~2.5 s (anti-ejemplo) |
| Hosting | CDN estatico (Cloudflare o S3 + CloudFront) con hash en el nombre | Junni, Oryzo |

## 6. Variantes de framework

- **Nuxt** (Vue): transiciones de pagina nativas `mode:"out-in"`, `css:false`, hooks con `sleep()` (p5aholic). Mismas reglas de zonas persistentes.
- **Next** (React): ver `pesado.md` §variante B. Para la API de Motion en React usar la skill instalada `motion`; los tokens salen de `bloque-tokens-diseno`.
- Hoy no hay referente analizado con Astro **View Transitions** nativas; es propuesta [S].

## 7. CMS

Pequeno: Markdown/JSON en `src/content/` (content collections de Astro). Mayor: Prismic (Shader) o microCMS (Junni, solo casos). Evitar JSON cargado por XHR sincrono (Homunculus, anti-ejemplo).

## 8. Reglas

Un solo reloj; Lenis y ScrollTrigger se reinician en cada visita; canvas/menu/cursor/grano fuera del contenedor; `motion-pref` antes de todo; SEO por ruta (title/description, canonical, OG, JSON-LD, sitemap con `@astrojs/sitemap` si se necesita).
