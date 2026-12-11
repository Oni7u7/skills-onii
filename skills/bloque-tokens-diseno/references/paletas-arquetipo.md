# Paletas por arquetipo (8) con roles y contraste calculado

Fuente: `/home/onii-diego/skills-onii/sintesis/tipografia-color-y-layout.md` §6.6 (arquetipos) y §4.1–§4.2 (HEX medidos por sitio). Los HEX "originales" son los medidos en cada análisis; los **corregidos** pasan 4.5:1 y están marcados. `[S]` = valor propio de esta skill/síntesis, no medido en un sitio. `[NV]` = no verificado en el análisis original.

Profundizar: [`tipografia-color-y-layout.md` §4](/home/onii-diego/skills-onii/sintesis/tipografia-color-y-layout.md) y la sección 6 de cada análisis en `/home/onii-diego/skills-onii/analisis/`.

## 1. Roles

| Rol | Para qué | Contraste exigido |
|---|---|---|
| `bg` | fondo de página/sección | — |
| `fg` | texto principal | ≥ 4.5:1 sobre `bg` y sobre `surface` |
| `muted` | texto secundario | ≥ 4.5:1 sobre `bg` y sobre `surface` |
| `surface` | tarjetas, paneles, píldoras | — |
| `line` | filetes y bordes decorativos (`rgba`) | no es texto; si el borde es el único indicador de un control, ≥ 3:1 |
| `accent` | enlaces, marcas, relleno de CTA; **<5 % del área, uno por pantalla** | ≥ 4.5:1 sobre `bg` (se usa como texto de enlace) |
| `on-accent` | texto sobre un relleno `accent` | ≥ 4.5:1 sobre `accent` |

Regla de los análisis: el display grande tolera ≥ 3:1; el cuerpo necesita ≥ 4.5:1. Esta skill exige 4.5:1 en todos los pares de la tabla porque `fg` y `muted` se usan también en cuerpo.

## 2. Los 8 arquetipos (valores finales)

| Arquetipo | `bg` | `fg` | `muted` | `surface` | `accent` | `on-accent` |
|---|---|---|---|---|---|---|
| Editorial claro | `#FFFFFF` | `#000000` | `#666666` | `#F1F1F1` | `#DA382E` | `#FFFFFF` |
| Cinematográfico oscuro | `#000203` | `#FAF5F0` | `#B3B3B3` | `#04171F` | `#F9B639` | `#000203` |
| Oscuro neutro | `#111111` | `#FFFFFF` | `#999999` | `#1C1C1C` | `#E44048` | `#111111` |
| Cálido de producto | `#100904` | `#FFEDD7` | `#988F85` | `#382416` | `#DC5000` | `#100904` |
| Papel suave | `#FFFDF8` | `#4A4640` | `#6B675F` | `#F9EFDC` | `#B4503A` | `#FFFDF8` |
| Carbón + lima | `#1C1D21` | `#F7F7F7` | `#868686` | `#111111` | `#D3FF02` | `#111111` |
| Azul profundo | `#22333D` | `#FFFFFF` | `#8A9DA9` | `#19252B` | `#FF6C6A` | `#19252B` |
| Corporativo | `#FFFFFF` | `#202124` | `#5F6368` | `#F8F9FA` | `#1A73E8` | `#FFFFFF` |

| Arquetipo | Sitio que lo inspira | Cuándo |
|---|---|---|
| Editorial claro | Locomotive (`#FFF/#000/#DA382E`), Kokuyo | estudio, agencia, landing sobria |
| Cinematográfico oscuro | Utsubo (`#000203/#FAF5F0/#F9B639`) | 3D con UI mínima (≈2 % del área) |
| Oscuro neutro | Homunculus (`#111`/`#FFF`) | experiencia narrativa; el color vive en el 3D |
| Cálido de producto | Oryzo (`#100904/#FFEDD7/#DC5000`) | campaña de producto, tono "estudio fotográfico" |
| Papel suave | Summer Afternoon (`#FFFDF8`) | lúdico, hojas de papel, sombras duras |
| Carbón + lima | Junni (`#1C1D21/#F7F7F7/#D3FF02`) | estudio joven; la lima es un segundo "fondo" |
| Azul profundo | Guillaume Gouessan (`#22333D/#FFF/#FF6C6A`) | portafolio dev |
| Corporativo | Google Caps (`#FFF/#202124/#1A73E8`) | componentes, producto; tres superficies y un azul |

## 3. Contraste calculado (WCAG 2.x, relación de luminancia relativa)

| Arquetipo | fg/bg | muted/bg | fg/surface | muted/surface | accent/bg | on-accent/accent | accent/surface |
|---|---:|---:|---:|---:|---:|---:|---:|
| Editorial claro | 21.00 | 5.74 | 18.59 | 5.08 | 4.58 | 4.58 | 4.05 |
| Cinematográfico oscuro | 19.19 | 9.92 | 16.89 | 8.73 | 11.66 | 11.66 | 10.26 |
| Oscuro neutro | 18.88 | 6.63 | 17.04 | 5.98 | 4.61 | 4.61 | 4.16 |
| Cálido de producto | 17.26 | 6.21 | 12.81 | 4.61 | 4.88 | 4.88 | 3.62 |
| Papel suave | 9.22 | 5.54 | 8.21 | 4.93 | 4.98 | 4.98 | 4.44 |
| Carbón + lima | 15.72 | 4.63 | 17.63 | 5.19 | 14.49 | 16.25 | 16.25 |
| Azul profundo | 13.05 | 4.65 | 15.66 | 5.58 | 4.73 | 5.67 | 5.67 |
| Corporativo | 16.10 | 6.05 | 15.27 | 5.74 | 4.51 | 4.51 | 4.27 |
Resultado: **todos los pares exigidos (fg/bg, muted/bg, fg/surface, muted/surface, accent/bg, on-accent/accent) son ≥ 4.5:1.** Mínimos: Corporativo accent/bg 4.51; Editorial claro accent/bg y on-accent 4.58; Cálido muted/surface 4.61; Carbón + lima muted/bg 4.63; Azul profundo muted/bg 4.65. Esos valores pasan por poco: no bajar `muted` ni oscurecer `bg`/`surface` sin recalcular.

La columna **accent/surface** es informativa: en 5 arquetipos queda entre 3.6 y 4.4. Regla: **no pongas `accent` como texto pequeño sobre `surface`**; úsalo ahí solo para relleno, iconos, texto grande (≥ 24 px o 19 px en negrita, umbral 3:1) o subrayados.

Los cálculos los hizo un script propio de la fórmula WCAG (no una herramienta de terceros). Reproducible con `scripts/check-tokens.js` (ver SKILL.md).

## 4. Qué se corrigió respecto a la síntesis y por qué

La síntesis §6.6 lista valores medidos, no valores que pasen contraste. Al calcularlos fallaban estos:

| Arquetipo | Valor original | Contraste original | Valor final | Motivo |
|---|---|---:|---|---|
| Cálido de producto | `muted` `#6C5F51` | 3.19:1 sobre `bg` (2.37 sobre `surface`) | `#988F85` [S] | texto secundario ilegible; se aclara el mismo tono |
| Papel suave | `fg` `#8D8981` | 3.43:1 | `#4A4640` [S] | el gris de Summer Afternoon es bajo a propósito |
| Papel suave | `fg` sugerido por la síntesis `#7A766E` | **4.45:1** (sigue sin pasar) | `#4A4640` [S] | la corrección propuesta en §6.6 no alcanza 4.5 |
| Papel suave | `muted` `#989389` | 3.01:1 | `#6B675F` [S] | idem |
| Papel suave | `accent` ninguno | — | `#B4503A` [S] | coral oscurecido desde el `#EA927A` de la escena; el original no define acento de UI |
| Carbón + lima | `muted` `#777777` | 3.76:1 | `#868686` [S] | |
| Azul profundo | `muted` `#708896` | 3.51:1 | `#8A9DA9` [S] | |
| Oscuro neutro | `surface` `#E0E0E0` | fg/surface 1.32:1 | `#1C1C1C` [S] | `#E0E0E0` es el panel claro de lectura de Homunculus, no una superficie oscura; si necesitas ese panel, usa texto `#111111` sobre él (14.3:1) |
| Oscuro neutro | `accent` ninguno (rojo ≈`#E0242D` [NV] solo en el 3D) | — | `#E44048` [S] | acento de UI aclarado desde ese rojo para pasar 4.5:1 sobre `#111111` |

Los otros tres arquetipos (Editorial claro, Cinematográfico oscuro, Corporativo) pasaron sin cambios. Los números de arriba son del script. Como control cruzado, el script reproduce los que calcularon los propios análisis: Locomotive `#000/#DA382E` 4.59:1 y `#FFF/#DA382E` 4.58:1; Google Caps `#FFF/#1A73E8` 4.51:1.

## 5. Bloques CSS listos (pegar sobre `:root` de `assets/tokens.css`)

Cada bloque define los 7 roles. Para temas por sección, copia el mismo bloque dentro de `[data-theme="..."]`. `line` es [S] (`rgba` negro .12 en claro, blanco .15 en oscuro).

```css
/* Editorial claro */
:root {
  color-scheme: light;
  --bg: #ffffff;
  --fg: #000000;
  --muted: #666666;
  --surface: #f1f1f1;
  --line: rgba(0, 0, 0, .12);
  --accent: #da382e;
  --on-accent: #ffffff;
}
```

```css
/* Cinematográfico oscuro */
:root {
  color-scheme: dark;
  --bg: #000203;
  --fg: #faf5f0;
  --muted: #b3b3b3;
  --surface: #04171f;
  --line: rgba(255, 255, 255, .15);
  --accent: #f9b639;
  --on-accent: #000203;
}
```

```css
/* Oscuro neutro */
:root {
  color-scheme: dark;
  --bg: #111111;
  --fg: #ffffff;
  --muted: #999999;
  --surface: #1c1c1c;
  --line: rgba(255, 255, 255, .15);
  --accent: #e44048;
  --on-accent: #111111;
}
```

```css
/* Cálido de producto */
:root {
  color-scheme: dark;
  --bg: #100904;
  --fg: #ffedd7;
  --muted: #988f85;
  --surface: #382416;
  --line: rgba(255, 255, 255, .15);
  --accent: #dc5000;
  --on-accent: #100904;
}
```

```css
/* Papel suave */
:root {
  color-scheme: light;
  --bg: #fffdf8;
  --fg: #4a4640;
  --muted: #6b675f;
  --surface: #f9efdc;
  --line: rgba(0, 0, 0, .12);
  --accent: #b4503a;
  --on-accent: #fffdf8;
}
```

```css
/* Carbón + lima */
:root {
  color-scheme: dark;
  --bg: #1c1d21;
  --fg: #f7f7f7;
  --muted: #868686;
  --surface: #111111;
  --line: rgba(255, 255, 255, .15);
  --accent: #d3ff02;
  --on-accent: #111111;
}
```

```css
/* Azul profundo */
:root {
  color-scheme: dark;
  --bg: #22333d;
  --fg: #ffffff;
  --muted: #8a9da9;
  --surface: #19252b;
  --line: rgba(255, 255, 255, .15);
  --accent: #ff6c6a;
  --on-accent: #19252b;
}
```

```css
/* Corporativo */
:root {
  color-scheme: light;
  --bg: #ffffff;
  --fg: #202124;
  --muted: #5f6368;
  --surface: #f8f9fa;
  --line: rgba(0, 0, 0, .12);
  --accent: #1a73e8;
  --on-accent: #ffffff;
}
```
## 6. Reglas de uso

- Validar el par `fg/bg` antes de fijarlo (≥ 4.5:1 en cuerpo). Si cambias un HEX, vuelve a correr el script.
- **Un acento por pantalla**, <5 % del área (Locomotive, SBS `#AD0000` <1 %, Guillaume, Utsubo, Oryzo).
- **Fondo 3D o video:** atenuar la base (Tao Tajima multiplica el video ×0.7 en el shader para que el texto blanco lea) o añadir `text-shadow` suave (Utsubo). El contraste de la tabla es contra el color plano; sobre imagen hay que medirlo sobre la imagen real.
- **Tema por sección:** un color dominante por sección con `data-theme` y transición de fondo de .3 s (Locomotive: `html[data-theme]` default/dark/primary/secondary). Para el modo oscuro de un arquetipo claro, ver el bloque `[data-theme="dark"]` de `assets/tokens.css` (acento aclarado a `#f0574d` [S] porque `#da382e` solo da 4.32:1 sobre `#0a0a0a`).
- **Grano:** capa aparte (`.grain`), nunca en componentes; con `opacity` ≤ .1 para no bajar el contraste [S].

## 7. Otras estrategias vistas (no son arquetipos de la tabla)

| Estrategia | Sitio | Nota |
|---|---|---|
| Temas seleccionables (7 pares back/front) | p5aholic: Ash `#0F0F0F/#5A5A5A`, Dark Navy `#050D19/#ADBACC`, Pale Blue, Pale Pink, Vivid Red `#F00A0A/#8C0000`, Vivid Blue `#0A0AF0/#00008C` | el color es un selector de tema; los pares back/front de esos temas **no se verificaron** aquí y varios son claramente de bajo contraste (p. ej. Ash) |
| Paleta de marca multicolor sobre neutros OKLCH | Kokuyo | neutros con croma 0 |
| El color lo pone la escena/contenido | Utsubo, Unseen, SBS, Tao Tajima | UI neutra |
| Gradientes de "IDE" | Guillaume: `#FFDA7A→#FF6969`, `#F29FFF→#7C99FF`, `#6491D6→#43F0C7` | decoración; no para texto |

## 8. Fallas de contraste conocidas en los referentes (qué no copiar)

- Unseen: `#D6D6D6` activo del menú 1.25:1.
- Utsubo: copyright a `opacity .4` ≈3.5:1.
- Locomotive: placeholder ≈2.1:1; `mix-blend-mode: difference` ≈2.2:1 sobre zonas rojas.
- Summer Afternoon: textos grises sobre crema ≈4:1.
