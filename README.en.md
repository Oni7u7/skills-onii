<a id="top"></a>

<div align="center">

[![Español](https://img.shields.io/badge/🇲🇽_Español-leer-f4f1ea?style=for-the-badge&labelColor=0a0a0b)](README.md)
[![English](https://img.shields.io/badge/🇺🇸_English-current-D3FF02?style=for-the-badge&labelColor=0a0a0b)](README.en.md)
[![日本語](https://img.shields.io/badge/🇯🇵_日本語-読む-f4f1ea?style=for-the-badge&labelColor=0a0a0b)](README.ja.md)

<img src="docs/readme/hero-en.svg" alt="skills-onii: from skeleton to skin" width="100%">

<br>

[![Sites](https://img.shields.io/badge/sites_dissected-14-D3FF02?style=flat-square&labelColor=111)](#galeria)
[![Lines](https://img.shields.io/badge/lines_of_analysis-23k-F9B639?style=flat-square&labelColor=111)](analisis/README.md)
[![Screenshots](https://img.shields.io/badge/screenshots-3.4k-FDACE7?style=flat-square&labelColor=111)](#como-se-hizo)
[![Shaders](https://img.shields.io/badge/shaders_captured-445-48439B?style=flat-square&labelColor=111)](sintesis/webgl-3d-y-shaders.md)
[![Patterns](https://img.shields.io/badge/patterns-176-21CEF9?style=flat-square&labelColor=111)](sintesis/patrones.md)
[![Skills](https://img.shields.io/badge/skills-phase_0_ready-00C77F?style=flat-square&labelColor=111)](skills/README.md)

[![Claude Code](https://img.shields.io/badge/Claude_Code-skills-D97757?style=flat-square&logo=anthropic&logoColor=white&labelColor=111)](https://docs.claude.com/en/docs/claude-code)
[![Playwright](https://img.shields.io/badge/Playwright-capture-2EAD33?style=flat-square&logo=playwright&logoColor=white&labelColor=111)](https://playwright.dev)
[![GSAP](https://img.shields.io/badge/GSAP-motion-0AE448?style=flat-square&logo=greensock&logoColor=white&labelColor=111)](https://gsap.com)
[![three.js](https://img.shields.io/badge/three.js-WebGL-ffffff?style=flat-square&logo=threedotjs&logoColor=white&labelColor=111)](https://threejs.org)
[![Lenis](https://img.shields.io/badge/Lenis-scroll-ff98a2?style=flat-square&labelColor=111)](https://lenis.darkroom.engineering)

### We dissected 14 Awwwards-level websites, from skeleton to skin, to teach an agent to design like that.

**Layout · type · color · buttons · hovers · scroll · preloaders · transitions · WebGL · shaders · sound · mobile**<br>
All measured in a real browser, section by section, and turned into **skills for Claude Code**.

</div>

> [!NOTE]
> The analysis documents themselves are written in Spanish. This README is the English entry point; tables, values, code and HEX codes read the same in any language.

---

## 📑 Contents

- [✨ What is this](#que-es)
- [🖼️ Gallery](#galeria)
- [🎬 Motion in action](#motion)
- [🧭 The 4 categories](#categorias)
- [🎨 Measured palettes](#paletas)
- [🔥 Findings nobody tells you](#hallazgos)
- [🧬 Anatomy of an analysis](#anatomia)
- [🧩 The skills](#skills)
- [⚡ Install](#instalacion)
- [🛠️ How it was made](#como-se-hizo)
- [🗂️ Repo structure](#estructura)
- [🙏 Credits and disclaimer](#creditos)

---

<a id="que-es"></a>

## ✨ What is this

We picked 14 award-winning or cult websites (creative studios, product launches, WebGL experiments and portfolios) and took them apart like a watch. This isn't a mood board: these are **real values**. HEX codes, `cubic-bezier` curves, the duration of every hover, the Lenis `lerp`, every shader's uniforms, the type scale at 412 px and at 1920 px, and exactly what happens when you scroll.

<table>
<tr>
<td align="center" width="25%"><h1>14</h1>sites dissected</td>
<td align="center" width="25%"><h1>18</h1>sections per analysis</td>
<td align="center" width="25%"><h1>6</h1>cross-site syntheses</td>
<td align="center" width="25%"><h1>4/20</h1>skills built</td>
</tr>
</table>

> [!TIP]
> In a hurry? Start with [**`sintesis/patrones.md`**](sintesis/patrones.md): 176 patterns (preloaders, reveals, cursors, transitions, shaders…), each with the site where it shines and how to build it.

---

<a id="galeria"></a>

## 🖼️ Gallery

Click any site to open its full analysis.

<table>
<tr>
<td width="50%" valign="top">
<a href="analisis/01-estudios-agencias/locomotive.md"><img src="docs/readme/sitios/locomotive.jpg" alt="Locomotive"></a>
<b>Locomotive</b> · <code>🏢 studio</code> · ★★★★☆<br>
<sub>Swiss editorial: 12-column grid, giant condensed serif with pictogram glyphs and text that scrambles. <i>Barba · Lenis · GSAP · three.js</i></sub>
</td>
<td width="50%" valign="top">
<a href="analisis/01-estudios-agencias/unseen.md"><img src="docs/readme/sitios/unseen.jpg" alt="Unseen Studio"></a>
<b>Unseen Studio</b> · <code>🏢 studio</code> · ★★★★★<br>
<sub>Surreal pink architecture over water in WebGL, film grain and chromatic aberration. <i>Highway · GSAP · three.js</i></sub>
</td>
</tr>
<tr>
<td valign="top">
<a href="analisis/01-estudios-agencias/utsubo.md"><img src="docs/readme/sitios/utsubo.jpg" alt="Utsubo"></a>
<b>Utsubo</b> · <code>🏢 studio</code> · ★★★★★<br>
<sub>Photoreal 3D cheetah, virtual-scroll storytelling, "hold to interact" and per-scene music. <i>Astro · three.js WebGPU · Lenis · Taxi</i></sub>
</td>
<td valign="top">
<a href="analisis/01-estudios-agencias/shader.md"><img src="docs/readme/sitios/shader.jpg" alt="Shader"></a>
<b>Shader</b> · <code>🏢 studio</code> · ★★★★★<br>
<sub>A 1984 office movie in WebGL: BIOS/CRT boot, blooming serif and a tube post-process. <i>Next 16 · R3F · WebGPU</i></sub>
</td>
</tr>
<tr>
<td valign="top">
<a href="analisis/01-estudios-agencias/junni.md"><img src="docs/readme/sitios/junni.jpg" alt="Junni"></a>
<b>Junni</b> · <code>🏢 studio</code> · ★★★★☆<br>
<sub>Charcoal + acid lime, 6×6 split-flap board, echo titles at 18vw and a 3D project drum. <i>Astro · Swup · Lenis · GSAP</i></sub>
</td>
<td valign="top">
<a href="analisis/01-estudios-agencias/homunculus.md"><img src="docs/readme/sitios/homunculus.jpg" alt="Homunculus"></a>
<b>Homunculus</b> · <code>🏢 studio</code> · ★★★★★<br>
<sub>A hyperreal black-and-white face that follows you with its eyes and speaks in audio-reactive waves. <i>three.js · Howler</i></sub>
</td>
</tr>
<tr>
<td valign="top">
<a href="analisis/02-producto-marca-campana/kokuyo.md"><img src="docs/readme/sitios/kokuyo.jpg" alt="KOKUYO"></a>
<b>KOKUYO</b> · <code>🏷️ brand</code> · ★★★☆☆<br>
<sub>Stationery turned into UI: cards with a 54° chamfer, 120 ms stop-motion and a real animations switch. <i>Drupal · ES modules · OKLCH</i></sub>
</td>
<td valign="top">
<a href="analisis/02-producto-marca-campana/google-caps.md"><img src="docs/readme/sitios/google-caps.jpg" alt="Gboard 帽"></a>
<b>Gboard 帽 (Google Japan)</b> · <code>🏷️ campaign</code> · ★★☆☆☆<br>
<sub>A joke product presented dead serious: a keycap-hat and a headline typed like an IME. <i>HTML · 10.5 KB of JS</i></sub>
</td>
</tr>
<tr>
<td valign="top">
<a href="analisis/02-producto-marca-campana/oryzo.md"><img src="docs/readme/sitios/oryzo.jpg" alt="Oryzo"></a>
<b>Oryzo</b> · <code>🏷️ launch</code> · ★★★★★<br>
<sub>A cork coaster launched like a keynote AI product; everything scrubs with the scroll. <i>Astro · custom engine · three.js · splats</i></sub>
</td>
<td valign="top">
<a href="analisis/03-laboratorios-experiencias/p5aholic-experiments.md"><img src="docs/readme/sitios/p5aholic-experiments.jpg" alt="p5aholic"></a>
<b>p5aholic Experiments</b> · <code>🧪 lab</code> · ★★★★☆<br>
<sub>A poster-index of 34 ultra-condensed titles over a 3D landscape of extruded letters. <i>Nuxt · three.js · GSAP</i></sub>
</td>
</tr>
<tr>
<td valign="top">
<a href="analisis/03-laboratorios-experiencias/summer-afternoon.md"><img src="docs/readme/sitios/summer-afternoon.jpg" alt="Summer Afternoon"></a>
<b>Summer Afternoon</b> · <code>🧪 experience</code> · ★★★★★<br>
<sub>A cozy 3D game: a summer afternoon in toon shading with a LUT and paper-cut UI. <i>Svelte · three.js · GSAP</i></sub>
</td>
<td valign="top">
<a href="analisis/03-laboratorios-experiencias/sbs-storyline.md"><img src="docs/readme/sitios/sbs-storyline.jpg" alt="SBS Story Line"></a>
<b>SBS Story Line</b> · <code>🧪 storytelling</code> · ★★★★★<br>
<sub>Pandemic voice memos in a paper space you explore by dragging. <i>React · react-three-fiber</i></sub>
</td>
</tr>
<tr>
<td valign="top">
<a href="analisis/04-portafolios-creativos/guillaumegouessan.md"><img src="docs/readme/sitios/guillaumegouessan.jpg" alt="Guillaume Gouessan"></a>
<b>Guillaume Gouessan</b> · <code>👤 portfolio</code> · ★★★★☆<br>
<sub>A 14 px code bar that builds the logo, preloader, titles and hovers, over a 3D desk scene. <i>Vanilla · GSAP · three.js</i></sub>
</td>
<td valign="top">
<a href="analisis/04-portafolios-creativos/taotajima.md"><img src="docs/readme/sitios/taotajima.jpg" alt="Tao Tajima"></a>
<b>Tao Tajima</b> · <code>👤 portfolio</code> · ★★★★☆<br>
<sub>Full-screen video with monumentally tracked Garamond; WebGL transitions that warp video and text. <i>TypeScript · three.js · GSAP</i></sub>
</td>
</tr>
</table>

<sub>★ = replication complexity (1–5) as rated in each analysis.</sub>

---

<a id="motion"></a>

## 🎬 Motion in action

Real frames captured during the analysis.

<table>
<tr>
<td width="50%" align="center"><img src="docs/readme/gif/locomotive-intro.gif" alt="Locomotive intro"><br><b>Locomotive</b> · scrambling-text preloader → hero</td>
<td width="50%" align="center"><img src="docs/readme/gif/shader-boot.gif" alt="Shader boot"><br><b>Shader</b> · BIOS/CRT boot → WebGL app with virtual scroll</td>
</tr>
<tr>
<td align="center"><img src="docs/readme/gif/oryzo-scroll.gif" alt="Oryzo scroll"><br><b>Oryzo</b> · scroll-driven 3D product (fully reversible)</td>
<td align="center"><img src="docs/readme/gif/utsubo-story.gif" alt="Utsubo"><br><b>Utsubo</b> · entry gate → chaptered 3D story</td>
</tr>
<tr>
<td align="center"><img src="docs/readme/gif/junni-scroll.gif" alt="Junni"><br><b>Junni</b> · split-flap, color blinds and echo titles</td>
<td align="center"><img src="docs/readme/gif/taotajima-works.gif" alt="Tao Tajima"><br><b>Tao Tajima</b> · full-screen works carousel</td>
</tr>
<tr>
<td colspan="2" align="center"><img src="docs/readme/gif/sbs-drag.gif" alt="SBS drag" width="60%"><br><b>SBS Story Line</b> · "Drag to explore": testimonies and photos floating in space</td>
</tr>
</table>

---

<a id="categorias"></a>

## 🧭 The 4 categories

Sites are grouped by **what and who they are for**. Each category has a README with its DNA: typical home structure, visual system, motion, stack, checklist and anti-patterns.

| | Category | Aimed at | Sites |
|:--:|---|---|---|
| 🏢 | [**Studios and agencies**](analisis/01-estudios-agencias/README.md) | Brands and agencies hiring 3D web, branding and experiences; also talent | Locomotive · Unseen · Utsubo · Shader · Junni · Homunculus |
| 🏷️ | [**Product, brand and campaign**](analisis/02-producto-marca-campana/README.md) | The public, customers, investors and press of a brand | KOKUYO · Gboard 帽 · Oryzo |
| 🧪 | [**Labs and experiences**](analisis/03-laboratorios-experiencias/README.md) | The creative-dev community, award juries and people who play | p5aholic · Summer Afternoon · SBS Story Line |
| 👤 | [**Creative portfolios**](analisis/04-portafolios-creativos/README.md) | Whoever hires a creative developer or a director | Guillaume Gouessan · Tao Tajima |

---

<a id="paletas"></a>

## 🎨 Measured palettes

Colors pulled from the CSS and the screenshots, not guessed.

<img src="docs/readme/paletas.svg" alt="Palettes of the 14 sites" width="100%">

---

<a id="hallazgos"></a>

## 🔥 Findings nobody tells you

<details open>
<summary><b>10 things that came out of measuring the 14 sites</b></summary>

1. **The concept sets the complexity, not the prestige.** Custom JS ranges from **10.5 KB** (Google) to **~3 MB** (Shader), and both are references.
2. **One motion engine per site.** Each has its signature (scrambled text, 120 ms stop-motion, everything scrubbed, a lazy camera…) and only 2–4 easing curves.
3. **GSAP shows up in 10 of 14**, almost always just the core. Real ScrollTrigger usage: only Junni and Unseen.
4. **Video is the weight, not JS.** On Locomotive, 15.2 of 19.9 MB is video; KOKUYO reaches 23.9 MB.
5. **12 of 14 ignore `prefers-reduced-motion`.** Only KOKUYO has a real reduced mode, with a visible switch.
6. **5 block zoom** with `user-scalable=no`. Don't copy that.
7. **9 of 14 have no custom cursor.** The fancy cursor is the exception, not the rule.
8. **A persistent canvas outside the router.** The pattern repeats with Barba, Taxi, Highway and Swup: WebGL is never torn down on navigation.
9. **The most common DPR cap is 1.5.** Nobody renders at 3× on a phone.
10. **Sound is niche:** only Utsubo, Unseen, Homunculus, Summer Afternoon and SBS use it.

</details>

---

<a id="anatomia"></a>

## 🧬 Anatomy of an analysis

Each of the 14 documents (760 to 1,380 lines) follows the same template:

| # | Section | # | Section |
|:--:|---|:--:|---|
| 0 | Quick sheet | 9 | Components with specs |
| 1 | Concept, art direction and voice | 10 | Responsive and mobile |
| 2 | Information architecture | 11 | Inner pages |
| 3 | Home walkthrough, section by section | 12 | Tech stack (with false positives ruled out) |
| 4 | Layout, grid and spacing | 13 | Performance, accessibility and SEO |
| 5 | Typography + free alternatives | 14 | How to rebuild it (original snippets) |
| 6 | Color, surfaces and contrast | 15 | Design tokens in CSS |
| 7 | Imagery, 3D and media | 16 | Reusable patterns (IDs) |
| 8 | Motion: preloader · scroll · reveals · hovers · cursor · transitions · WebGL · easings · sound | 17 | Evidence and uncertainties |

Plus 6 syntheses across all sites: [motion and scroll](sintesis/movimiento-y-scroll.md) · [WebGL and shaders](sintesis/webgl-3d-y-shaders.md) · [type, color and layout](sintesis/tipografia-color-y-layout.md) · [components](sintesis/componentes.md) · [tech stack](sintesis/stack-tecnico.md) · [patterns](sintesis/patrones.md).

---

<a id="skills"></a>

## 🧩 The skills

A family of Claude Code skills: an **orchestrator** that writes a `DESIGN-BRIEF.md`, **site-type skills** and reusable **blocks**. The full plan lives in [`sintesis/mapa-de-skills.md`](sintesis/mapa-de-skills.md).

```mermaid
flowchart LR
    U(["Build me an Awwwards-level site"]) --> O["sitio-awwwards<br/>orchestrator"]
    O --> B[["DESIGN-BRIEF.md"]]
    B --> S["bloque-stack-y-arranque"]
    B --> T["bloque-tokens-diseno"]
    B --> TY["site-type skill<br/>(phase 1+)"]
    TY --> BL["blocks: scroll, reveals,<br/>hover, preloader, WebGL...<br/>(phase 1+)"]
    S --> Q["bloque-calidad-a11y-rendimiento"]
    T --> Q
    BL --> Q
    classDef ok fill:#D3FF02,stroke:#0a0a0b,color:#0a0a0b
    classDef wip fill:#1c1d21,stroke:#777,color:#bbb,stroke-dasharray:4 3
    class O,S,T,Q ok
    class TY,BL wip
```

| Skill | What it does | Status |
|---|---|:--:|
| [`sitio-awwwards`](skills/sitio-awwwards/SKILL.md) | Classifies the request (type, ambition 2–5, motion engine, stack, art direction) and writes the brief | ✅ |
| [`bloque-tokens-diseno`](skills/bloque-tokens-diseno/SKILL.md) | Role-based color, fluid type, grid and motion tokens, with verified contrast | ✅ |
| [`bloque-calidad-a11y-rendimiento`](skills/bloque-calidad-a11y-rendimiento/SKILL.md) | Final gate: static audit, contrast and browser scripts (5 widths and reduced motion) | ✅ |
| [`bloque-stack-y-arranque`](skills/bloque-stack-y-arranque/SKILL.md) | Light, medium or heavy stack, plus a tested HTML + GSAP + Lenis starter | ✅ |

**Roadmap**

- [x] Phase 0 · Foundations: orchestrator, tokens, quality and stack
- [ ] Phase 1 · Scroll, text and reveals, hover and cursor, preloader, components; sober landing, studio and portfolio
- [ ] Phase 2 · Page transitions, WebGL base and look; 3D experience and cinematic launch
- [ ] Phase 3 · Sound, lab and gallery, explorable world

---

<a id="instalacion"></a>

## ⚡ Install

> [!IMPORTANT]
> The skills reference the analyses with absolute paths that assume the clone lives at `~/skills-onii`.

```bash
git clone https://github.com/Oni7u7/skills-onii.git ~/skills-onii
```

```bash
for s in ~/skills-onii/skills/*/; do ln -s "$s" ~/.claude/skills/"$(basename "$s")"; done
```

Then, in Claude Code (the skills answer in Spanish, but they understand English prompts):

```text
build me an Awwwards-level landing page for my photo studio
I want a 3D portfolio like Utsubo but more restrained
review the site before shipping (accessibility and performance)
```

<details>
<summary><b>Run the quality scripts by hand</b></summary>

```bash
node ~/skills-onii/skills/bloque-calidad-a11y-rendimiento/scripts/revisar-estatico.mjs ./dist
```

```bash
node ~/skills-onii/skills/bloque-calidad-a11y-rendimiento/scripts/contraste.mjs "#4A4640" "#FFFDF8"
```

```bash
node ~/skills-onii/skills/bloque-calidad-a11y-rendimiento/scripts/auditar-navegador.mjs http://localhost:4321 --out ./audit
```

The last one needs Playwright (`npm i -D playwright`).

</details>

---

<a id="como-se-hizo"></a>

## 🛠️ How it was made

```mermaid
flowchart LR
    A["Capture<br/>headless Chrome + real GPU<br/>1440×900 and Pixel 7"] --> B["Specialist<br/>structure and skin"]
    A --> C["Specialist<br/>motion and tech"]
    B --> D["Verifying editor<br/>30+ facts checked"]
    C --> D
    D --> E["14 analyses"]
    E --> F["Grouped<br/>by purpose"]
    F --> G["6 syntheses + map"]
    G --> H["Skills"]
```

- **3,463 screenshots**: frame-by-frame intros, step-by-step scroll, hovers before and after, mobile menus, transitions and inner pages.
- **445 GLSL shaders** intercepted at runtime with a `shaderSource` hook.
- Every site's full CSS analyzed: curves, durations, keyframes, breakpoints, `clamp()` and blend modes.
- **Interactive probes** for what scrolling doesn't reveal: dragging, press-and-hold, opening menus, passing entry gates.
- Each analysis is written by two specialists in parallel plus an editor that adversarially checks 30+ facts against the raw evidence.

---

<a id="estructura"></a>

## 🗂️ Repo structure

```text
skills-onii/
├── analisis/                  # 14 analyses in 4 category folders (+ DNA READMEs)
│   ├── 01-estudios-agencias/
│   ├── 02-producto-marca-campana/
│   ├── 03-laboratorios-experiencias/
│   └── 04-portafolios-creativos/
├── sintesis/                  # 6 cross-site catalogs + mapa-de-skills.md
├── skills/                    # Claude Code skills (phase 0)
│   ├── sitio-awwwards/
│   ├── bloque-tokens-diseno/
│   ├── bloque-calidad-a11y-rendimiento/
│   └── bloque-stack-y-arranque/
└── docs/readme/               # images and GIFs for this README
```

---

<a id="creditos"></a>

## 🙏 Credits and disclaimer

All analyzed sites, brands, images and content belong to their authors. The screenshots in this README are used **for study and commentary**. The code snippets in this repo are **original** and reproduce techniques with the measured values; no code was copied from the sites.

[Locomotive](https://locomotive.ca/en) · [Shader](https://www.shader.se) · [Oryzo](https://oryzo.ai/) · [KOKUYO](https://www.kokuyo.com/en/) · [Junni](https://junni.co.jp/) · [Summer Afternoon](https://summer-afternoon.vlucendo.com/) · [SBS Story Line](https://www.sbs.com.au/storyline/) · [p5aholic Experiments](https://experiments.p5aholic.me/) · [Guillaume Gouessan](https://guillaumegouessan.com/) · [Homunculus](https://homunculus.jp/) · [Utsubo](https://www.utsubo.com/) · [Gboard 帽](https://archive.google/caps/) · [Unseen Studio](https://unseen.co/) · [Tao Tajima](https://taotajima.jp/)

<div align="center">

<br>

**Made with ☕, Playwright and [Claude Code](https://docs.claude.com/en/docs/claude-code)**

[⬆ Back to top](#top)

</div>
