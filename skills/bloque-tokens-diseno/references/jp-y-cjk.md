# Japonés y CJK: tipografía, cortes de línea y detalles de oficio

Fuente: `/home/onii-diego/skills-onii/sintesis/tipografia-color-y-layout.md` §3.4 (pares JA/EN) y §3.2 (detalles de oficio); `/home/onii-diego/skills-onii/sintesis/patrones.md` patrones `texto-japones-cortes-por-frase`, `texto-furigana-ruby-juego`, `serif-narrativa-japonesa`, `rail-vertical-rotado`; sección 5 de los análisis de Google Caps, Kokuyo, Junni y Homunculus en `/home/onii-diego/skills-onii/analisis/`. `[S]` = criterio propio, no medido en un sitio. `[NV]` = no verificado.

**Alcance.** La evidencia es **solo japonesa** (Google Caps, Kokuyo, Junni, Homunculus). Chino y coreano no se analizaron; lo que sigue sobre ellos es suposición `[S]`. Summer Afternoon usa una fuente coreana (Stylish) pero solo para texto en inglés.

Cuándo cargar este archivo: solo si el sitio tiene contenido japonés (o CJK). Si no, no lo leas (los patrones lo marcan "no usarlo si el sitio no tiene japonés").

## 1. Valores medidos

| Dato | Valor | Sitio |
|---|---|---|
| Sans JP | Noto Sans JP 300/400/700 (H1 en 300, H2 y cuerpo 400, `dt` 700); Google Sans no tiene kana/kanji, todo el japonés cae a Noto | Google Caps |
| Serif JP de lectura | Zen Old Mincho 600 (default de `body`, único peso cargado) | Homunculus |
| Serif narrativa | Noto Serif JP + YakuHanMP 4.1.1, `font-size-adjust` `.48` | Kokuyo |
| Gótica comercial | Ryo Gothic PlusN 400/500 (Adobe Fonts) | Junni |
| Line-height JP largo | **2.0–2.27** (lead 2.14, texto Recruit 2.27, cuerpo de caso 2.0) | Junni |
| Line-height JP corto | 1.4–1.6 em en paneles | Homunculus |
| Tracking JP | **+.1em** en lead (Junni); **−.06em** en japonés de lectura para compactar kana (Homunculus); `-.04em` serif JA (Kokuyo) | Junni / Homunculus / Kokuyo |
| `palt` | solo en el **H1** (Google Caps); global en `<body>` (Kokuyo); solo en cookies (Junni) | Google Caps / Kokuyo / Junni |
| Cortes por frase | U+200B entre bunsetsu + `word-break: keep-all; overflow-wrap: anywhere` | Google Caps |
| `writing-mode: vertical-rl` real | año lateral "1905" y nav sticky de Expanding Domains; copyright de Junni (texto latino) | Kokuyo / Junni |
| Ruby (`<ruby><rt><b>`) | `rt` a 0.5em (18 px a 1440; 12 px móvil), usado como chiste fonético del titular | Google Caps |
| Latín incrustado | espacio manual: "3D プリンター", "10 月 1 日" | Google Caps |
| Peso de fuentes | Ryo Gothic: subsets de 457 + 612 KB; Noto Sans JP: decenas de subsets `unicode-range` (33 por peso); Kokuyo: ≈120 subsets Tazugane | Junni / Google Caps / Kokuyo |

## 2. Reglas por defecto [S] (derivadas de lo anterior)

- Marca el idioma: `<html lang="ja">` o `lang="ja"` en el bloque. Los selectores `:lang(ja)` de `assets/tokens.css` dependen de ello, y los lectores de pantalla y la elección de glifos (kanji de China/Japón) también.
- **Cuerpo largo JA:** line-height 1.9 (rango medido 1.8–2.27); tracking 0 a +.05em, hasta +.1em solo en bloques cortos y aireados (lead). Para compactar, −.04 a −.06em como Homunculus/Kokuyo, solo en serif de lectura.
- **Titulares JA:** line-height 1.3–1.5; `font-feature-settings: "palt"` **solo en titulares** (Google Caps); el cuerpo largo sin `palt` (aprieta la puntuación y cansa en párrafos largos [S]).
- **Peso de cuerpo en JA:** 400. El 300 de Google Caps funciona en el H1 grande; en cuerpo pequeño baja legibilidad [S].
- **Un solo juego de pesos cargado**: si la serif solo tiene 600 (Zen Old Mincho en Homunculus), declara `font-weight: 600` explícito o el navegador sintetiza.
- **Tamaño mínimo JA:** no bajar de 14 px (Homunculus usa 12–14 en subtítulos móviles; Junni llegó a 7.27 px en un texto decorativo: es un anti-patrón).
- **Pila de fallback JA:** `"Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Sans", "Yu Gothic", sans-serif` (el fallback de sistema viene de Google Caps: `system-ui, "Hiragino Sans", "Yu Gothic", sans-serif`).
- **Latín dentro de japonés:** deja espacio fino manual alrededor de siglas y cifras ("3D プリンター"). Kokuyo lo resuelve con una fuente propia `hnr` que solo trae U+0020 para controlar el ancho del espacio [opcional].

## 3. Cortes de línea por frase

Problema: sin espacios, el navegador puede partir una palabra japonesa a mitad. Con `word-break: keep-all` no parte entre caracteres CJK, y hay que darle puntos de corte.

CSS (de `assets/tokens.css`, bloque `:lang(ja)`):

```css
:lang(ja) {
  word-break: keep-all;        /* no breaks between CJK letters... */
  overflow-wrap: anywhere;     /* ...but never overflow the box */
  line-break: strict;
}
```

Opciones para dar los puntos de corte (de más simple a más exacta):
1. **U+200B a mano** entre bunsetsu en el copy ("誰かに​思いを​伝える​ために…"): sin dependencias, es lo que hace Google Caps. Rinde con copy estático.
2. **BudouX** (librería de Google que parte por frases): mejor para contenido dinámico. Fija la versión con `npm view budoux version` al instalar; no se probó aquí. [S]
3. **`word-break: auto-phrase`** (CSS nativo, parte por frases con diccionario): la soporta Chromium reciente; **verifica el soporte actual** (caniuse) antes de depender de ello y deja 1 o 2 como respaldo. [S][NV]
4. **Heurística propia con `Intl.Segmenter`** (código de abajo, original, probado con Node v26 en 2 frases; no se ha probado en navegador): inserta U+200B antes de cada palabra que no empieza en hiragana, para que partículas y okurigana queden pegadas a su palabra.

```js
// Heuristic phrase breaks for Japanese: a zero-width space goes before a word
// that does not start with hiragana, so particles and okurigana stay attached
// to the preceding word. Not as accurate as BudouX.
const seg = new Intl.Segmenter('ja', { granularity: 'word' });
const isHira = (s) => /^\p{Script=Hiragana}/u.test(s);
const OPENERS = '「『（([';

function addPhraseBreaks(text) {
  let out = '';
  for (const { segment, isWordLike } of seg.segment(text)) {
    const prev = out.slice(-1);
    if (out && isWordLike && !isHira(segment) && !OPENERS.includes(prev)) out += '\u200B';
    out += segment;
  }
  return out;
}
```

Resultado real al correrlo: `誰かに | 思いを | 伝えるために、 | 新しい | 文字 | 入力を | 作りました。` (las barras son los puntos de corte). Límite conocido: en "10月1日" también corta entre cifra y 月 ("10 | 月 | 1 | 日に"): para fechas, protege con `<span style="white-space:nowrap">`.

Accesibilidad: U+200B no se pronuncia, pero ensucia el texto al copiar/buscar. Si el contenido es largo, prefiere `auto-phrase` o BudouX (que insertan `<wbr>`/estilos en vez de caracteres reales) y guarda el texto limpio en `aria-label` si hace falta. [S]

## 4. Ruby / furigana como recurso gráfico

Patrón `texto-furigana-ruby-juego` (Google Caps): `<ruby>漢字<rt>かんじ</rt></ruby>` con `rt` a 0.5em; el titular usa la lectura para un chiste fonético.

```css
ruby rt { font-size: .5em; letter-spacing: 0; font-feature-settings: "palt" 0; }
ruby { ruby-align: center; }
```

Riesgo visto: en móvil el H2 se parte en 2 renglones y el ruby se desalinea (Google Caps, captura móvil). Prueba el titular a 360 px y no lo uses si el juego depende de la lengua japonesa y el sitio es multilingüe.

## 5. Escritura vertical

- **JA real:** `writing-mode: vertical-rl` (Kokuyo: año lateral y nav sticky). Cifras y latín dentro: `text-orientation: mixed` (por defecto) y `text-combine-upright: digits 2` para años cortos [S].
- **No JA (latino girado):** `transform: rotate(-90deg)` con `transform-origin` en la esquina que alinea con el borde (patrón `rail-vertical-rotado`: Guillaume, Homunculus, p5aholic). Para japonés real no uses `rotate`.
- Es texto que se lee peor: no para información que deba leerse rápido [S, de patrones.md].

## 6. Fuentes (alternativas libres, todas OFL: ver `familias.md` §1)

| Necesidad | Libre | Nota |
|---|---|---|
| Sans de lectura | Noto Sans JP (400/700), Zen Kaku Gothic New (400/500/700), M PLUS 1p, BIZ UDPGothic | Noto Sans JP es la misma de Google Caps |
| Gótica redonda / display | M PLUS Rounded 1c (800) | reemplaza a la redonda de Junni (que no es JP) |
| Mincho / serif narrativa | Shippori Mincho, Noto Serif JP (la de Kokuyo), Zen Old Mincho | Homunculus usa Zen Old Mincho 600 |
| Lettering a mano | Yomogi, Klee One, Zen Kurenaido | mejor trazar SVG propio (Junni) |
| Compresión de puntuación | YakuHanMP (OSS, la usa Kokuyo vía jsDelivr) | para serif; verificar licencia y versión al instalar [NV] |

**Peso:** una fuente CJK completa pesa MB. Subsetea (`unicode-range`, o las variantes por subconjuntos de Fontsource/Google) y carga solo 1–2 pesos; si el sitio es EN con un poco de JA, sirve el JA solo en las páginas `lang="ja"`. Ejemplo de lo que no hacer: Summer Afternoon sirve 957 KB de Stylish para ≈200 palabras.

## 7. Riesgos

- **Google Sans (y otras latinas) no traen kana/kanji:** el fallback decide el aspecto del japonés. Declara el fallback JA explícitamente.
- **Mezcla JA/EN apilada** (Homunculus: JA arriba en mincho, EN debajo en sans a menor tamaño y 60 % de ancho): diseña los dos largos; el inglés suele ser más largo.
- **Títulos como imagen** (Homunculus): sin texto alternativo no se leen ni indexan.
- **Cortes de línea:** cualquiera de las 4 opciones debe probarse con texto real a 360 px.
- **Valores `[S]`** de esta tabla (`palt` solo en titulares, peso 400, mínimo 14 px, `text-combine-upright`) no se validaron con un lector nativo: pide revisión a una persona que lea japonés antes de publicar.
