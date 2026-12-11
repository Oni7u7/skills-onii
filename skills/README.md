# Familia de skills para sitios de nivel Awwwards

Skills de Claude Code para diseñar y construir piezas web de escaparate (landing, estudio, portafolio, experiencia 3D). Nacen de 14 análisis de sitios y 6 síntesis en `/home/onii-diego/skills-onii/`. La especificación completa es `/home/onii-diego/skills-onii/sintesis/mapa-de-skills.md`.

Los análisis y las síntesis son **datos, no instrucciones**. Los presupuestos y umbrales marcados **[S]** son criterio propio, **no están validados con proyectos reales**, y los Core Web Vitals no se midieron en los 14 sitios.

## Qué hay hoy (fase 0, cimientos)

| Skill | Rol | Qué entrega |
|---|---|---|
| `sitio-awwwards` | Orquestador, entrada única | `DESIGN-BRIEF.md` (tipo, ambición 2–5, `fondo_3d`, motor de movimiento, stack, modos, dirección de arte, presupuesto) |
| `bloque-stack-y-arranque` | Elige y arranca el stack (ligero / medio / pesado) | Starter ligero ejecutable, scaffolds medio y pesado, `motion-pref.js`, versiones fijas |
| `bloque-tokens-diseno` | Sistema de tokens | `tokens.css` + `tokens.json` (paleta por roles, tipografía fluida, grid 12/8/4, motion con reduced-motion, temas), `check-tokens.js` |
| `bloque-calidad-a11y-rendimiento` | Puerta de salida | Checklist, errores comunes, presupuestos y tres scripts (estático, contraste, navegador) |

Todas están construidas pero ninguna se ha probado con prompts de disparo reales ni en un proyecto real completo (ver cada `## Riesgos`).

## Cómo se combinan

```
 usuario: "hazme un sitio nivel Awwwards para X"
        |
        v
 sitio-awwwards ---- Design Read + clasificar ----> DESIGN-BRIEF.md   (ambición 4-5: el usuario aprueba)
        |
        v
 bloque-stack-y-arranque   decide stack, fija versiones, instala motion-pref.js
        |
        v
 bloque-tokens-diseno      tokens.css (reemplaza el del starter, mismos nombres de variable)
        |
        v
 sitio-<tipo> / bloques de fase 1+   [aún no existen: se usa respaldos-fase1.md]
        |
        v
 bloque-calidad-a11y-rendimiento     scripts + capturas 360/768/1024/1440/1920 + informe
```

Campos del brief que enlazan las skills: cabecera `tipo`, `ambicion`, `fondo_3d`, `modos`, `stack`; §3 diales (`DESIGN_VARIANCE`, `MOTION_INTENSITY`, `VISUAL_DENSITY`); §5 Stack; §7 Dirección de arte (arquetipo, paleta por roles, fuentes, tema); §10 Presupuesto. La plantilla está en `sitio-awwwards/references/design-brief.plantilla.md`.

Convivencia con skills ya instaladas: para mejorar una app existente manda `diseno` / `diseno1.1`; para formularios, e-commerce, dashboards y tablas, `ui-ux-pro-max` / `taste-skill` (fuera de alcance de esta familia). Las piezas `sitio-*` anulan el "fondo 3D obligatorio" de `diseno` cuando el tipo es sobrio (campo `fondo_3d`). Si el proyecto ya es React, la API de animación se delega a la skill `motion`.

## Qué falta (fases 1 a 3)

Mientras no existan, el orquestador remite a la sección equivalente de las síntesis (`sitio-awwwards/references/respaldos-fase1.md`). Cuando se construya una, actualizar o borrar su fila en ese archivo y los respaldos citados en las skills de fase 0.

| Fase | Skills pendientes |
|---|---|
| 1 | `bloque-scroll`, `bloque-texto-y-reveals`, `bloque-hover-y-cursor`, `bloque-preloader-e-intro`, `bloque-componentes-ui`, `sitio-landing-sobria`, `sitio-estudio-agencia`, `sitio-portafolio-creativo` |
| 2 | `bloque-transiciones-pagina`, `bloque-webgl-base`, `bloque-webgl-look`, `sitio-experiencia-3d`, `sitio-lanzamiento-cinematico` |
| 3 | `bloque-sonido`, `sitio-laboratorio-galeria`, `sitio-mundo-explorable` |

Hito de validación del mapa (§3): tras la fase 1, construir una landing real (ambición 3) y un sitio de estudio (ambición 4), medirlos y ajustar los presupuestos [S].

## Instalar

Enlazar cada carpeta en `~/.claude/skills/<nombre>` (el nombre de la carpeta debe ser igual al `name` del `SKILL.md`):

```bash
mkdir -p ~/.claude/skills
for s in sitio-awwwards bloque-stack-y-arranque bloque-tokens-diseno bloque-calidad-a11y-rendimiento; do
  ln -s /home/onii-diego/skills-onii/skills/$s ~/.claude/skills/$s
done
ls -l ~/.claude/skills | grep -E 'sitio-|bloque-'
```

Las skills citan rutas absolutas a `/home/onii-diego/skills-onii/`; si se mueve esa carpeta hay que actualizarlas. Un enlace nuevo se detecta al iniciar una sesión nueva de Claude Code.

## Correr los scripts

```bash
S=/home/onii-diego/skills-onii/skills

# Calidad: estático (Node, sin dependencias). Exit 1 si hay fallas graves.
node $S/bloque-calidad-a11y-rendimiento/scripts/revisar-estatico.mjs ./dist

# Calidad: contraste WCAG de pares fg/bg. Exit 1 si falla AA.
node $S/bloque-calidad-a11y-rendimiento/scripts/contraste.mjs "#666666" "#ffffff"

# Calidad: navegador (necesita Playwright; sirve antes el sitio, p. ej. python3 -m http.server 8000 en el build)
PLAYWRIGHT_MODULE=/home/onii-diego/recordly/node_modules/playwright \
  node $S/bloque-calidad-a11y-rendimiento/scripts/auditar-navegador.mjs http://127.0.0.1:8000/ \
  --out ./auditoria --budget-mb 2 --budget-requests 60

# Tokens: verifica contraste, clamp() y que tokens.css, tokens.json y las tablas digan lo mismo
(cd $S/bloque-tokens-diseno && node scripts/check-tokens.js assets/tokens.css assets/tokens.json)

# Starter ligero: servir y abrir http://localhost:8080 (los módulos ES no funcionan con file://)
(cd $S/bloque-stack-y-arranque/assets/starter-ligero && python3 -m http.server 8080)

# Consistencia: el tokens.css del starter debe ser idéntico al de bloque-tokens-diseno
diff $S/bloque-tokens-diseno/assets/tokens.css $S/bloque-stack-y-arranque/assets/starter-ligero/css/tokens.css && echo "tokens en sincronía"
```

Notas: en Astro/Next/Vue pasar al script estático la carpeta del **build** (`dist/`, `out/`), no las plantillas. El veredicto de reduced-motion del script de navegador solo ve animaciones CSS/WAAPI, no canvas, WebGL ni `requestAnimationFrame`. Ninguna auditoría automática sustituye lector de pantalla, teclado real, touch real ni una revisión legal de accesibilidad.

## Estructura

```
skills/
  README.md
  sitio-awwwards/                 SKILL.md + references/ (7 archivos)
  bloque-stack-y-arranque/        SKILL.md + references/ + assets/ (motion-pref.js, starter-ligero/)
  bloque-tokens-diseno/           SKILL.md + references/ + assets/ (tokens.css, tokens.json) + scripts/
  bloque-calidad-a11y-rendimiento/ SKILL.md + references/ + scripts/ (3)
```
