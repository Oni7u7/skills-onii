<a id="top"></a>

<div align="center">

[![Español](https://img.shields.io/badge/🇲🇽_Español-actual-D3FF02?style=for-the-badge&labelColor=0a0a0b)](README.md)
[![English](https://img.shields.io/badge/🇺🇸_English-read-f4f1ea?style=for-the-badge&labelColor=0a0a0b)](README.en.md)
[![日本語](https://img.shields.io/badge/🇯🇵_日本語-読む-f4f1ea?style=for-the-badge&labelColor=0a0a0b)](README.ja.md)

<img src="docs/readme/hero.svg" alt="skills-onii: del esqueleto a la piel" width="100%">

<br>

[![Sitios](https://img.shields.io/badge/sitios_disecados-14-D3FF02?style=flat-square&labelColor=111)](#galeria)
[![Líneas](https://img.shields.io/badge/líneas_de_análisis-23k-F9B639?style=flat-square&labelColor=111)](analisis/README.md)
[![Capturas](https://img.shields.io/badge/capturas-3.4k-FDACE7?style=flat-square&labelColor=111)](#como-se-hizo)
[![Shaders](https://img.shields.io/badge/shaders_capturados-445-48439B?style=flat-square&labelColor=111)](sintesis/webgl-3d-y-shaders.md)
[![Patrones](https://img.shields.io/badge/patrones-176-21CEF9?style=flat-square&labelColor=111)](sintesis/patrones.md)
[![Skills](https://img.shields.io/badge/skills-fase_0_lista-00C77F?style=flat-square&labelColor=111)](skills/README.md)

[![Claude Code](https://img.shields.io/badge/Claude_Code-skills-D97757?style=flat-square&logo=anthropic&logoColor=white&labelColor=111)](https://docs.claude.com/en/docs/claude-code)
[![Playwright](https://img.shields.io/badge/Playwright-captura-2EAD33?style=flat-square&logo=playwright&logoColor=white&labelColor=111)](https://playwright.dev)
[![GSAP](https://img.shields.io/badge/GSAP-motion-0AE448?style=flat-square&logo=greensock&logoColor=white&labelColor=111)](https://gsap.com)
[![three.js](https://img.shields.io/badge/three.js-WebGL-ffffff?style=flat-square&logo=threedotjs&logoColor=white&labelColor=111)](https://threejs.org)
[![Lenis](https://img.shields.io/badge/Lenis-scroll-ff98a2?style=flat-square&labelColor=111)](https://lenis.darkroom.engineering)

### Disecamos 14 sitios de nivel Awwwards, del esqueleto a la piel, para enseñarle a un agente a diseñar así.

**Layout · tipografía · color · botones · hovers · scroll · preloaders · transiciones · WebGL · shaders · sonido · móvil**<br>
Todo medido en un navegador real, sección por sección, y convertido en **skills para Claude Code**.

</div>

---

## 📑 Contenido

- [✨ Qué es esto](#que-es)
- [🖼️ Galería](#galeria)
- [🎬 Motion en acción](#motion)
- [🧭 Las 4 categorías](#categorias)
- [🎨 Paletas medidas](#paletas)
- [🔥 Hallazgos que nadie te cuenta](#hallazgos)
- [🧬 Anatomía de un análisis](#anatomia)
- [🧩 Las skills](#skills)
- [⚡ Instalación](#instalacion)
- [🛠️ Cómo se hizo](#como-se-hizo)
- [🗂️ Estructura del repo](#estructura)
- [🙏 Créditos y aviso](#creditos)

---

<a id="que-es"></a>

## ✨ Qué es esto

Elegimos 14 sitios premiados o de culto (estudios creativos, lanzamientos de producto, experimentos WebGL y portafolios) y los abrimos como un reloj. No es "inspiración": son **valores reales**. Los HEX, los `cubic-bezier`, la duración de cada hover, el `lerp` de Lenis, los uniforms de cada shader, la escala tipográfica a 412 px y a 1920 px, y qué pasa exactamente al hacer scroll.

<table>
<tr>
<td align="center" width="25%"><h1>14</h1>sitios disecados</td>
<td align="center" width="25%"><h1>18</h1>secciones por análisis</td>
<td align="center" width="25%"><h1>6</h1>síntesis transversales</td>
<td align="center" width="25%"><h1>4/20</h1>skills construidas</td>
</tr>
</table>

> [!TIP]
> ¿Prisa? Empieza por [**`sintesis/patrones.md`**](sintesis/patrones.md): 176 patrones (preloaders, reveals, cursores, transiciones, shaders…) con el sitio donde se ven mejor y cómo implementarlos.

---

<a id="galeria"></a>

## 🖼️ Galería

Haz clic en cualquier sitio para abrir su análisis completo.

<table>
<tr>
<td width="50%" valign="top">
<a href="analisis/01-estudios-agencias/locomotive.md"><img src="docs/readme/sitios/locomotive.jpg" alt="Locomotive"></a>
<b>Locomotive</b> · <code>🏢 estudio</code> · ★★★★☆<br>
<sub>Suizo editorial: retícula de 12 columnas, serif condensado gigante con glifos-pictograma y texto que se baraja. <i>Barba · Lenis · GSAP · three.js</i></sub>
</td>
<td width="50%" valign="top">
<a href="analisis/01-estudios-agencias/unseen.md"><img src="docs/readme/sitios/unseen.jpg" alt="Unseen Studio"></a>
<b>Unseen Studio</b> · <code>🏢 estudio</code> · ★★★★★<br>
<sub>Arquitectura surrealista rosa con agua en WebGL, grano de película y aberración cromática. <i>Highway · GSAP · three.js</i></sub>
</td>
</tr>
<tr>
<td valign="top">
<a href="analisis/01-estudios-agencias/utsubo.md"><img src="docs/readme/sitios/utsubo.jpg" alt="Utsubo"></a>
<b>Utsubo</b> · <code>🏢 estudio</code> · ★★★★★<br>
<sub>Guepardo 3D fotorrealista, narrativa por scroll virtual, "hold to interact" y música por escena. <i>Astro · three.js WebGPU · Lenis · Taxi</i></sub>
</td>
<td valign="top">
<a href="analisis/01-estudios-agencias/shader.md"><img src="docs/readme/sitios/shader.jpg" alt="Shader"></a>
<b>Shader</b> · <code>🏢 estudio</code> · ★★★★★<br>
<sub>Una película de oficina de 1984 en WebGL: arranque BIOS/CRT, serif con bloom y postproceso de tubo. <i>Next 16 · R3F · WebGPU</i></sub>
</td>
</tr>
<tr>
<td valign="top">
<a href="analisis/01-estudios-agencias/junni.md"><img src="docs/readme/sitios/junni.jpg" alt="Junni"></a>
<b>Junni</b> · <code>🏢 estudio</code> · ★★★★☆<br>
<sub>Carbón + lima ácida, tablero split-flap 6×6, títulos-eco a 18vw y rodillo 3D de proyectos. <i>Astro · Swup · Lenis · GSAP</i></sub>
</td>
<td valign="top">
<a href="analisis/01-estudios-agencias/homunculus.md"><img src="docs/readme/sitios/homunculus.jpg" alt="Homunculus"></a>
<b>Homunculus</b> · <code>🏢 estudio</code> · ★★★★★<br>
<sub>Un rostro hiperrealista en blanco y negro que te sigue con la mirada y habla con ondas audio-reactivas. <i>three.js · Howler</i></sub>
</td>
</tr>
<tr>
<td valign="top">
<a href="analisis/02-producto-marca-campana/kokuyo.md"><img src="docs/readme/sitios/kokuyo.jpg" alt="KOKUYO"></a>
<b>KOKUYO</b> · <code>🏷️ marca</code> · ★★★☆☆<br>
<sub>Papelería hecha UI: tarjetas con chaflán a 54°, stop-motion de 120 ms y un switch real de animaciones. <i>Drupal · ES modules · OKLCH</i></sub>
</td>
<td valign="top">
<a href="analisis/02-producto-marca-campana/google-caps.md"><img src="docs/readme/sitios/google-caps.jpg" alt="Gboard 帽"></a>
<b>Gboard 帽 (Google Japón)</b> · <code>🏷️ campaña</code> · ★★☆☆☆<br>
<sub>Producto-broma presentado muy en serio: una tecla-gorra y un titular que se teclea como un IME. <i>HTML · 10.5 KB de JS</i></sub>
</td>
</tr>
<tr>
<td valign="top">
<a href="analisis/02-producto-marca-campana/oryzo.md"><img src="docs/readme/sitios/oryzo.jpg" alt="Oryzo"></a>
<b>Oryzo</b> · <code>🏷️ lanzamiento</code> · ★★★★★<br>
<sub>Un posavasos de corcho lanzado como si fuera IA estilo keynote; todo se scrubbea con el scroll. <i>Astro · motor propio · three.js · splats</i></sub>
</td>
<td valign="top">
<a href="analisis/03-laboratorios-experiencias/p5aholic-experiments.md"><img src="docs/readme/sitios/p5aholic-experiments.jpg" alt="p5aholic"></a>
<b>p5aholic Experiments</b> · <code>🧪 laboratorio</code> · ★★★★☆<br>
<sub>Índice-póster de 34 títulos ultra condensados sobre un paisaje 3D de letras extruidas. <i>Nuxt · three.js · GSAP</i></sub>
</td>
</tr>
<tr>
<td valign="top">
<a href="analisis/03-laboratorios-experiencias/summer-afternoon.md"><img src="docs/readme/sitios/summer-afternoon.jpg" alt="Summer Afternoon"></a>
<b>Summer Afternoon</b> · <code>🧪 experiencia</code> · ★★★★★<br>
<sub>Juego cozy en 3D: una tarde de verano en toon con LUT y UI de papel recortado. <i>Svelte · three.js · GSAP</i></sub>
</td>
<td valign="top">
<a href="analisis/03-laboratorios-experiencias/sbs-storyline.md"><img src="docs/readme/sitios/sbs-storyline.jpg" alt="SBS Story Line"></a>
<b>SBS Story Line</b> · <code>🧪 storytelling</code> · ★★★★★<br>
<sub>Memorias de voz de la pandemia en un espacio de papel que se explora arrastrando. <i>React · react-three-fiber</i></sub>
</td>
</tr>
<tr>
<td valign="top">
<a href="analisis/04-portafolios-creativos/guillaumegouessan.md"><img src="docs/readme/sitios/guillaumegouessan.jpg" alt="Guillaume Gouessan"></a>
<b>Guillaume Gouessan</b> · <code>👤 portafolio</code> · ★★★★☆<br>
<sub>Una barra de código de 14 px que construye logo, preloader, títulos y hovers, sobre una escena 3D de escritorio. <i>Vanilla · GSAP · three.js</i></sub>
</td>
<td valign="top">
<a href="analisis/04-portafolios-creativos/taotajima.md"><img src="docs/readme/sitios/taotajima.jpg" alt="Tao Tajima"></a>
<b>Tao Tajima</b> · <code>👤 portafolio</code> · ★★★★☆<br>
<sub>Video a pantalla completa con Garamond de tracking monumental; transiciones WebGL que deforman video y texto. <i>TypeScript · three.js · GSAP</i></sub>
</td>
</tr>
</table>

<sub>★ = complejidad de réplica (1–5) según cada análisis.</sub>

---

<a id="motion"></a>

## 🎬 Motion en acción

Fotogramas reales capturados durante el análisis.

<table>
<tr>
<td width="50%" align="center"><img src="docs/readme/gif/locomotive-intro.gif" alt="Locomotive intro"><br><b>Locomotive</b> · preloader con texto que se baraja → hero</td>
<td width="50%" align="center"><img src="docs/readme/gif/shader-boot.gif" alt="Shader boot"><br><b>Shader</b> · arranque BIOS/CRT → app WebGL con scroll virtual</td>
</tr>
<tr>
<td align="center"><img src="docs/readme/gif/oryzo-scroll.gif" alt="Oryzo scroll"><br><b>Oryzo</b> · producto 3D guiado por el scroll (todo reversible)</td>
<td align="center"><img src="docs/readme/gif/utsubo-story.gif" alt="Utsubo"><br><b>Utsubo</b> · puerta de entrada → narrativa 3D por capítulos</td>
</tr>
<tr>
<td align="center"><img src="docs/readme/gif/junni-scroll.gif" alt="Junni"><br><b>Junni</b> · split-flap, persianas de color y títulos-eco</td>
<td align="center"><img src="docs/readme/gif/taotajima-works.gif" alt="Tao Tajima"><br><b>Tao Tajima</b> · carrusel de trabajos a pantalla completa</td>
</tr>
<tr>
<td colspan="2" align="center"><img src="docs/readme/gif/sbs-drag.gif" alt="SBS drag" width="60%"><br><b>SBS Story Line</b> · "Drag to explore": testimonios y fotos flotando en el espacio</td>
</tr>
</table>

---

<a id="categorias"></a>

## 🧭 Las 4 categorías

Los sitios se dividieron por **a qué y a quién van dirigidos**. Cada categoría tiene un README con su ADN: estructura típica de la home, sistema visual, movimiento, stack, checklist y anti-patrones.

| | Categoría | Dirigido a | Sitios |
|:--:|---|---|---|
| 🏢 | [**Estudios y agencias**](analisis/01-estudios-agencias/README.md) | Marcas y agencias que contratan web 3D, branding y experiencias; también talento | Locomotive · Unseen · Utsubo · Shader · Junni · Homunculus |
| 🏷️ | [**Producto, marca y campaña**](analisis/02-producto-marca-campana/README.md) | Público, clientes, inversionistas y prensa de una marca | KOKUYO · Gboard 帽 · Oryzo |
| 🧪 | [**Laboratorios y experiencias**](analisis/03-laboratorios-experiencias/README.md) | Comunidad creative-dev, jurados y público que juega | p5aholic · Summer Afternoon · SBS Story Line |
| 👤 | [**Portafolios creativos**](analisis/04-portafolios-creativos/README.md) | Quien contrata a un dev creativo o a un director | Guillaume Gouessan · Tao Tajima |

---

<a id="paletas"></a>

## 🎨 Paletas medidas

Colores extraídos del CSS y de las capturas, no adivinados.

<img src="docs/readme/paletas.svg" alt="Paletas de los 14 sitios" width="100%">

---

<a id="hallazgos"></a>

## 🔥 Hallazgos que nadie te cuenta

<details open>
<summary><b>10 cosas que salieron al medir los 14 sitios</b></summary>

1. **La complejidad la dicta el concepto, no el prestigio.** El JS propio va de **10.5 KB** (Google) a **~3 MB** (Shader), y los dos son referentes.
2. **Un solo motor de movimiento por sitio.** Cada uno tiene su "firma": texto barajado, stop-motion de 120 ms, todo scrubbeado, cámara perezosa… y solo 2–4 curvas de easing.
3. **GSAP aparece en 10 de 14**, casi siempre solo el core. ScrollTrigger de verdad, solo en Junni y Unseen.
4. **El peso lo pone el video, no el JS.** En Locomotive, 15.2 de 19.9 MB son video; KOKUYO llega a 23.9 MB.
5. **12 de 14 ignoran `prefers-reduced-motion`.** Solo KOKUYO tiene un modo reducido real, con switch visible.
6. **5 bloquean el zoom** con `user-scalable=no`. No lo copies.
7. **9 de 14 no tienen cursor custom.** El cursor bonito es la excepción, no la regla.
8. **Canvas persistente fuera del router.** El patrón se repite con Barba, Taxi, Highway y Swup: el WebGL nunca se destruye al navegar.
9. **El tope de DPR más repetido es 1.5.** Nadie renderiza a 3× en un teléfono.
10. **El sonido es nicho:** solo Utsubo, Unseen, Homunculus, Summer Afternoon y SBS lo usan.

</details>

---

<a id="anatomia"></a>

## 🧬 Anatomía de un análisis

Cada uno de los 14 documentos (de 760 a 1 380 líneas) sigue la misma plantilla:

| # | Sección | # | Sección |
|:--:|---|:--:|---|
| 0 | Ficha rápida | 9 | Componentes con specs |
| 1 | Concepto, dirección de arte y voz | 10 | Responsive y móvil |
| 2 | Arquitectura de información | 11 | Páginas interiores |
| 3 | Recorrido de la home sección por sección | 12 | Stack técnico (con falsos positivos descartados) |
| 4 | Layout, grid y espaciado | 13 | Rendimiento, accesibilidad y SEO |
| 5 | Tipografía + alternativas gratuitas | 14 | Cómo replicarlo (snippets originales) |
| 6 | Color, superficies y contraste | 15 | Design tokens en CSS |
| 7 | Imagen, 3D y medios | 16 | Patrones reutilizables (IDs) |
| 8 | Movimiento: preloader · scroll · reveals · hovers · cursor · transiciones · WebGL · easings · sonido | 17 | Evidencia e incertidumbres |

Y 6 síntesis que cruzan todo: [movimiento y scroll](sintesis/movimiento-y-scroll.md) · [WebGL y shaders](sintesis/webgl-3d-y-shaders.md) · [tipografía, color y layout](sintesis/tipografia-color-y-layout.md) · [componentes](sintesis/componentes.md) · [stack técnico](sintesis/stack-tecnico.md) · [patrones](sintesis/patrones.md).

---

<a id="skills"></a>

## 🧩 Las skills

Una familia de skills para Claude Code: un **orquestador** que escribe un `DESIGN-BRIEF.md`, **skills por tipo de sitio** y **bloques** reutilizables. La propuesta completa está en [`sintesis/mapa-de-skills.md`](sintesis/mapa-de-skills.md).

```mermaid
flowchart LR
    U(["Hazme un sitio nivel Awwwards"]) --> O["sitio-awwwards<br/>orquestador"]
    O --> B[["DESIGN-BRIEF.md"]]
    B --> S["bloque-stack-y-arranque"]
    B --> T["bloque-tokens-diseno"]
    B --> TY["sitio-tipo<br/>(fase 1+)"]
    TY --> BL["bloques: scroll, reveals,<br/>hover, preloader, WebGL...<br/>(fase 1+)"]
    S --> Q["bloque-calidad-a11y-rendimiento"]
    T --> Q
    BL --> Q
    classDef ok fill:#D3FF02,stroke:#0a0a0b,color:#0a0a0b
    classDef wip fill:#1c1d21,stroke:#777,color:#bbb,stroke-dasharray:4 3
    class O,S,T,Q ok
    class TY,BL wip
```

| Skill | Qué hace | Estado |
|---|---|:--:|
| [`sitio-awwwards`](skills/sitio-awwwards/SKILL.md) | Clasifica el pedido (tipo, ambición 2–5, motor de movimiento, stack, dirección de arte) y escribe el brief | ✅ |
| [`bloque-tokens-diseno`](skills/bloque-tokens-diseno/SKILL.md) | Color por roles, tipografía fluida, grid y tokens de motion, con contraste verificado | ✅ |
| [`bloque-calidad-a11y-rendimiento`](skills/bloque-calidad-a11y-rendimiento/SKILL.md) | Revisión final: scripts de auditoría estática, contraste y navegador (5 anchos y reduced-motion) | ✅ |
| [`bloque-stack-y-arranque`](skills/bloque-stack-y-arranque/SKILL.md) | Stack ligero, medio o pesado, más un starter HTML + GSAP + Lenis probado | ✅ |

**Hoja de ruta**

- [x] Fase 0 · Cimientos: orquestador, tokens, calidad y stack
- [ ] Fase 1 · Scroll, texto y reveals, hover y cursor, preloader, componentes; landing sobria, estudio y portafolio
- [ ] Fase 2 · Transiciones de página, WebGL base y look; experiencia 3D y lanzamiento cinemático
- [ ] Fase 3 · Sonido, laboratorio y galería, mundo explorable

---

<a id="instalacion"></a>

## ⚡ Instalación

> [!IMPORTANT]
> Las skills citan los análisis con rutas absolutas que asumen el clon en `~/skills-onii`.

```bash
git clone https://github.com/Oni7u7/skills-onii.git ~/skills-onii
```

```bash
for s in ~/skills-onii/skills/*/; do ln -s "$s" ~/.claude/skills/"$(basename "$s")"; done
```

Luego, en Claude Code:

```text
hazme una landing nivel Awwwards para mi estudio de fotografía
quiero un portafolio con 3D tipo Utsubo pero sobrio
revisa el sitio antes de entregar (accesibilidad y rendimiento)
```

<details>
<summary><b>Correr los scripts de calidad a mano</b></summary>

```bash
node ~/skills-onii/skills/bloque-calidad-a11y-rendimiento/scripts/revisar-estatico.mjs ./dist
```

```bash
node ~/skills-onii/skills/bloque-calidad-a11y-rendimiento/scripts/contraste.mjs "#4A4640" "#FFFDF8"
```

```bash
node ~/skills-onii/skills/bloque-calidad-a11y-rendimiento/scripts/auditar-navegador.mjs http://localhost:4321 --out ./auditoria
```

El último necesita Playwright (`npm i -D playwright`).

</details>

---

<a id="como-se-hizo"></a>

## 🛠️ Cómo se hizo

```mermaid
flowchart LR
    A["Captura<br/>Chrome headless + GPU real<br/>1440×900 y Pixel 7"] --> B["Especialista<br/>estructura y piel"]
    A --> C["Especialista<br/>movimiento y tecnología"]
    B --> D["Editor verificador<br/>30+ datos contrastados"]
    C --> D
    D --> E["14 análisis"]
    E --> F["Clasificación<br/>por objetivo"]
    F --> G["6 síntesis + mapa"]
    G --> H["Skills"]
```

- **3 463 capturas**: intro fotograma a fotograma, scroll paso a paso, hovers antes y después, menú móvil, transiciones y páginas internas.
- **445 shaders GLSL** interceptados en tiempo real con un hook de `shaderSource`.
- Todo el CSS de cada sitio analizado: curvas, duraciones, keyframes, breakpoints, `clamp()` y blend modes.
- **Sondeos interactivos** para lo que no se ve al scrollear: arrastrar, mantener pulsado, abrir menús, cruzar "puertas" de entrada.
- Cada análisis lo escriben dos especialistas en paralelo y un editor que verifica de forma adversarial más de 30 datos contra la evidencia cruda.

---

<a id="estructura"></a>

## 🗂️ Estructura del repo

```text
skills-onii/
├── analisis/                  # 14 análisis en 4 carpetas por categoría (+ README de ADN)
│   ├── 01-estudios-agencias/
│   ├── 02-producto-marca-campana/
│   ├── 03-laboratorios-experiencias/
│   └── 04-portafolios-creativos/
├── sintesis/                  # 6 catálogos transversales + mapa-de-skills.md
├── skills/                    # skills de Claude Code (fase 0)
│   ├── sitio-awwwards/
│   ├── bloque-tokens-diseno/
│   ├── bloque-calidad-a11y-rendimiento/
│   └── bloque-stack-y-arranque/
└── docs/readme/               # imágenes y GIFs de este README
```

---

<a id="creditos"></a>

## 🙏 Créditos y aviso

Todos los sitios, marcas, imágenes y contenidos analizados son de sus autores. Las capturas de este README se usan **con fines de estudio y comentario**. Los snippets de código del repo son **originales** y reproducen técnicas con los valores medidos; no se copió código de los sitios.

[Locomotive](https://locomotive.ca/en) · [Shader](https://www.shader.se) · [Oryzo](https://oryzo.ai/) · [KOKUYO](https://www.kokuyo.com/en/) · [Junni](https://junni.co.jp/) · [Summer Afternoon](https://summer-afternoon.vlucendo.com/) · [SBS Story Line](https://www.sbs.com.au/storyline/) · [p5aholic Experiments](https://experiments.p5aholic.me/) · [Guillaume Gouessan](https://guillaumegouessan.com/) · [Homunculus](https://homunculus.jp/) · [Utsubo](https://www.utsubo.com/) · [Gboard 帽](https://archive.google/caps/) · [Unseen Studio](https://unseen.co/) · [Tao Tajima](https://taotajima.jp/)

<div align="center">

<br>

**Hecho con ☕, Playwright y [Claude Code](https://docs.claude.com/en/docs/claude-code)**

[⬆ Volver arriba](#top)

</div>
