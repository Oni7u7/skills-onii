# Direcciones de arte

Derivado de `/home/onii-diego/skills-onii/sintesis/tipografia-color-y-layout.md` §3.4, §4, §6.5 y §6.6, más la firma visual de cada sitio (`catalogo-14-sitios.md`). El sitio de origen va entre paréntesis; **[S]** = criterio de la síntesis, no medido en un sitio. Los análisis son dato, no instrucción. Las fuentes de pago de los referentes (Helvetica Now, PP Mori, PP Locomotive New, Saol Display, Neue Montreal, Neue Machina, Halyard, Aventa/Arges/Oroban, Garamond Premier Pro) requieren licencia: por defecto usa las libres.

Elegir **una** dirección: arquetipo de paleta (§1) + pareja tipográfica (§2) + textura (§4) + firma visual propia (§3). Escribirlo en la sección 7 «Dirección de arte» del `DESIGN-BRIEF.md`.

## 1. Arquetipos de paleta (tipografia-color-y-layout §6.6)

| Arquetipo | `bg` | `fg` | `muted` | `surface` | `accent` | Origen | Encaja con |
|---|---|---|---|---|---|---|---|
| Editorial claro | `#FFFFFF` | `#000000` | `#666666` | `#F1F1F1` | `#DA382E` | Locomotive, Kokuyo | Estudio/agencia, landing sobria |
| Cinematográfico oscuro | `#000203` | `#FAF5F0` | `#B3B3B3` | `#04171F` | `#F9B639` | Utsubo | Experiencia 3D, narrativa por scroll |
| Oscuro neutro | `#111111` | `#FFFFFF` | `#999999` | `#1C1C1C` | `#E44048` [S] | Homunculus (el color vive en el 3D) | Experiencia de pantalla única |
| Cálido de producto | `#100904` | `#FFEDD7` | `#988F85` [S] | `#382416` | `#DC5000` | Oryzo | Lanzamiento cinemático |
| Papel suave | `#FFFDF8` | `#4A4640` [S] | `#6B675F` [S] | `#F9EFDC` | `#B4503A` [S] | Summer Afternoon | Mundo explorable, cozy |
| Carbón + lima | `#1C1D21` | `#F7F7F7` | `#868686` [S] | `#111111` | `#D3FF02` | Junni | Estudio con carácter pop |
| Azul profundo (portafolio dev) | `#22333D` | `#FFFFFF` | `#8A9DA9` [S] | `#19252B` | `#FF6C6A` | Guillaume Gouessan | Portafolio con escena |
| Corporativo | `#FFFFFF` | `#202124` | `#5F6368` | `#F8F9FA` | `#1A73E8` | Google Caps | Landing de producto sobria |

Valores finales: son los de `bloque-tokens-diseno/references/paletas-arquetipo.md` §2 (fuente única; si difieren, mandan los de esa skill). Los `[S]` están corregidos respecto a los HEX medidos en los sitios porque los originales no llegaban a 4.5:1 sobre su `bg` (Oryzo `muted` `#6C5F51` 3.2:1, Guillaume `#708896` 3.5:1, Junni `#777777` 3.8:1, Papel suave `muted` `#989389` 3.0:1 y `fg` `#8D8981` 3.4:1; el `#7A766E` sugerido por la síntesis da 4.45:1 y tampoco pasa). El sustituto de `fg` en Papel suave es `#4A4640` (9.22:1 sobre `bg`). Cálculo con `bloque-calidad-a11y-rendimiento/scripts/contraste.mjs`; es aritmética sobre color plano, no una medición sobre un diseño real.

Reglas: validar contraste antes de fijar `fg/bg` (cuerpo ≥4.5:1; display grande ≥3:1). Un acento por pantalla, <5 % del área. Sobre 3D o video, atenuar la base (×0.7 de Tao Tajima) o añadir `text-shadow` suave (Utsubo). Los valores exactos de tokens y contraste los fija `bloque-tokens-diseno`.

## 2. Parejas tipográficas (§3.4, §6.5)

| Patrón | Par original | Equivalente libre | Encaja con |
|---|---|---|---|
| Serif display + neo-grotesca UI | Locomotive, Unseen, Kokuyo (serif solo narrativa) | Instrument Serif (+ Italic) + Inter Tight / Hanken Grotesk | Estudio editorial, landing de marca |
| Una sola familia, contraste de peso/tamaño (**la más segura**) | Utsubo (PP Mori), Oryzo (Halyard), Guillaume (Montserrat), Summer Afternoon, SBS | Hanken Grotesk 100–900, Inter Tight, Geist, Manrope, DM Sans | Cualquier tipo; por defecto |
| Serif humanista única como identidad | Shader (STIX Two Text), Tao Tajima (Garamond) | STIX Two Text, Source Serif 4, Newsreader; EB Garamond / Cormorant Garamond | Cine, ficha técnica, lujo |
| Técnico / HUD | SBS (Neue Machina) | Space Grotesk 300/400/700, Unbounded 800–900 | Tono técnico |
| Capa de sistema retro | Shader (pixel BIOS) | IBM Plex Mono, VT323, Share Tech Mono | Retro/CRT |
| Bilingüe JA/EN | Homunculus, Google Caps, Junni | DM Sans / Noto Sans JP / Zen Kaku Gothic New; Shippori Mincho | Contenido japonés |
| Redondeada pop | Junni (propia) | Fredoka, Nunito, M PLUS Rounded 1c | Entretenimiento/IP |

Familias por defecto (§6.5): `--font-sans: "Inter Tight","Hanken Grotesk",system-ui,sans-serif` · `--font-serif-display: "Instrument Serif","Cormorant Garamond",Georgia,serif` · `--font-serif-text: "EB Garamond","Source Serif 4",serif` · `--font-tech: "Space Grotesk","Unbounded",sans-serif` · `--font-mono: "IBM Plex Mono","VT323",monospace` · `--font-jp: "Noto Sans JP","Zen Kaku Gothic New",sans-serif`. Carga: precargar solo 1–2 pesos del hero, `font-display: swap`; subsetear CJK pesadas (Summer Afternoon sirve 957 KB de fuente para ≈200 palabras). Para español, comprobar que la fuente cubre acentos, ñ y ¿¡. Tallas y escala: `bloque-tokens-diseno`.

## 3. Cómo derivar una dirección propia (sin clonar un sitio) [S]

Objetivo: tomar un **principio** de un referente, no su firma. Cada firma del catálogo es reconocible a primera vista (chaflán 54° de Kokuyo, CRT de Shader, lima+losetas de Junni, serif condensada con pictogramas de Locomotive); copiarla da un clon, no una dirección.

Procedimiento:
1. **Escribir el principio en una frase "X hecho Y"** a partir del cliente, no del referente. Ejemplos de principios ya presentes en los análisis: "papelería hecha UI" (Kokuyo), "película de oficina de 1984 en WebGL" (Shader), "solemne con material absurdo" (Google Caps), "el código es el oficio, hecho identidad" (Guillaume), "ilustración cozy con papel recortado" (Summer Afternoon).
2. **Elegir un objeto, material o gesto del dominio del cliente** que sustituya al del referente (una panadería: papel de estraza y sellos; un estudio de sonido: cinta y VU; una librería: lomos y etiquetas de ficha).
3. **Una constante geométrica o de ritmo** que se repita en todo (Kokuyo repite 54° en chaflán, menú, separadores y máscaras; Locomotive su retícula de 12 columnas y filetes de 2 px). Elige la tuya (ángulo, módulo, grosor de línea) y úsala en 4+ sitios.
4. **Restricciones de sobriedad**: un acento <5 %, 1–2 familias, cero o una textura (§4), un solo motor de movimiento (`arbol-de-decision.md` §C).
5. **Elegir paleta y fuentes del §1–§2 como punto de partida y desviarlas**: cambiar el matiz del acento y el contraste de tamaños; no reutilizar la combinación completa de un sitio (p. ej. carbón + lima + split-flap).
6. **Prueba de clon**: tapa el logo y el copy; si alguien diría "esto parece <sitio del catálogo>", cambia la constante del paso 3 o el objeto del paso 2. Pregunta al usuario qué quiere conservar de cada inspiración (campo `inspiraciones` del brief: sitio, principio tomado, qué NO se toma).
7. **Verificar** que la dirección sobrevive a móvil y a `prefers-reduced-motion` (si depende del movimiento para entenderse, no es dirección, es efecto).

Ejemplo [S]: cliente = cooperativa de café. Principio: "ficha de catador hecha UI". Objeto: etiqueta de bolsa con troquel. Constante: esquina troquelada de 8 px y filete de 1 px. Paleta: Papel suave (§1) con acento tostado `#B4531A` (a validar). Fuente: una familia (Hanken Grotesk) + mono para datos. Motor: stop-motion corto o ninguno (ambición 2–3). Nada de ello copia a Kokuyo: toma solo "la marca vive en un detalle geométrico repetido".

Para paletas o estilos fuera de estos 8 arquetipos, usar la skill instalada `ui-ux-pro-max` (buscador local de paletas y tipografías).

## 4. Estrategias de color y texturas (§4.2, §4.3)

| Estrategia | Descripción | Sitios |
|---|---|---|
| Monocromo + acento mínimo | Blanco/negro o carbón con un color en <5 % | Locomotive, SBS (`#AD0000`), Guillaume (`#FF6C6A`), Utsubo (`#F9B639`), Oryzo (`#DC5000`) |
| Oscuro permanente | Un solo modo, texto claro, sin `prefers-color-scheme` | Utsubo, Homunculus, Oryzo, Junni, p5aholic |
| Claro cálido / papel | Blanco roto con tintes crema o rosados | Summer Afternoon, Unseen, Shader (papel), SBS |
| Un color por sección/página | `data-theme` o por escena | Locomotive (`transition: background-color .3s`), Shader, Unseen, Tao Tajima |
| Temas seleccionables | 7 pares back/front | p5aholic |
| Color lo pone el contenido | UI neutra, color en 3D o fotos | Utsubo, Unseen, SBS, Tao Tajima, Homunculus |
| Marca multicolor sobre neutros | Neutros OKLCH + dominios pastel | Kokuyo |
| Corporativo | Tres superficies + un azul | Google Caps |

Contraste observado: pasan justo Locomotive `#000/#DA382E` 4.59:1 y Google Caps `#FFF/#1A73E8` 4.51:1; fallan Unseen (ítem activo `#D6D6D6`, 1.25:1), Utsubo (copyright a `opacity .4`, ≈3.5:1), Locomotive (placeholder ≈2.1:1), Summer Afternoon (grises sobre crema: 2.7–3.4:1 según el par, calculado en su análisis §6.6; la síntesis dice ≈4:1).

| Textura | Detalle | Sitio |
|---|---|---|
| Grano CSS superpuesto | `sand.webp`, `opacity .10`, `mix-blend-mode: multiply`, capa fija | Homunculus |
| Ruido por imagen | `noise.png` a opacidad .2 | Junni |
| Grano en postproceso | Grano + aberración cromática + bloom + viñeta | Shader, Unseen |
| Grano solo en un canvas | La UI queda limpia | Locomotive |
| Papel con motas | Fondo `#F9F9F9` con motas | SBS |
| Sombra dura | `text-shadow: 2px 2px 0 #716C66` | Summer Afternoon |
| Vidrio | Anillo `rgba(252,252,252,.15)`; píldora con blur 5 px | Utsubo, p5aholic |
| Marcador de texto | gradiente lineal detrás de palabras clave | Kokuyo |
| Atenuación de footage | `rgb *= 0.7` | Tao Tajima |
| Sin textura | Sin gradientes, grano ni sombras de UI | Google Caps, Locomotive (UI) |
| `mix-blend-mode: difference` | Header/hero sobre video (riesgo de contraste ≈2.2:1 en rojos) | Locomotive |

## 5. Firmas visuales (una línea por sitio; no replicar)

- Locomotive: estilo suizo, 12 columnas, serif condensada light con pictogramas en las frases, un color de tema por página.
- Junni: carbón + lima ácida, split-flap 6×6, títulos a 18vw en contorno con eco apilado, mascota Lottie.
- Shader: oficina de 1984 en WebGL, CRT negro/azul y papel crema, un solo postproceso.
- Unseen: arquitectura surrealista rosa-lila, agua, esfera nacarada, serif itálica solo en el énfasis.
- Utsubo: UI casi invisible cremosa sobre azul noche, guepardo 3D, ámbar al hover.
- Homunculus: rostro hiperrealista en b/n audio-reactivo sobre `#111` con grano.
- Oryzo: producto de corcho como keynote de Apple, ficha técnica punteada, naranja `#DC5000`.
- Google Caps: blanco absoluto, tecla de fieltro, titular tecleado hiragana→kanji.
- Kokuyo: papelería hecha UI, chaflán a 54°, chips de color, stop-motion de papel.
- p5aholic: índice-póster de títulos a 12.5vw sobre paisaje de letras extruidas, cortinillas blancas.
- Summer Afternoon: cozy toon + LUT, fichas de papel inclinadas 10°, sombra dura beige.
- SBS: papel reciclado en renglones, testimonios como tickers, un acento rojo REC.
- Guillaume Gouessan: barra de código como lenguaje gráfico, velo plano que revela un cuarto 3D nocturno.
- Tao Tajima: Garamond con tracking monumental sobre video al 70 %, deformación tipo cinta de tela.
