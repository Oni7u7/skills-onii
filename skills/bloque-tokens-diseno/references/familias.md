# Familias tipográficas: pares de los referentes y alternativa libre

Fuente: `/home/onii-diego/skills-onii/sintesis/tipografia-color-y-layout.md` §3.4 (pares y alternativas) y §6.5 (familias por defecto), más la sección 5 de cada análisis en `/home/onii-diego/skills-onii/analisis/`. `[S]` = criterio de la síntesis o de esta skill, no medido en un sitio. `[NV]` = no verificado.

Profundizar: [`tipografia-color-y-layout.md` §3.4](/home/onii-diego/skills-onii/sintesis/tipografia-color-y-layout.md).

## 1. Regla de licencias (leer primero)

- **Las fuentes comerciales de los referentes NO se usan sin licencia propia**: Helvetica Now (Monotype), PP Mori, PP Locomotive New, Neue Montreal, Neue Machina (Pangram Pangram), Saol Display (Schick Toikka), Halyard Display, Garamond Premier Pro y Ryo Gothic PlusN (Adobe Fonts, solo con suscripción y para el sitio del suscriptor), Tazugane Gothic StdN (Monotype), Aventa / Arges / Oroban Masuria (licencia web, fundiciones propias). Utsubo declara en su `robots.txt` que sus fuentes son propietarias. En todos los casos se da una alternativa libre abajo.
- Las alternativas libres listadas están en la tabla de abajo con **licencia SIL OFL 1.1** (uso comercial y web permitido, se pueden autoalojar). Verificación: se consultó la licencia declarada y la existencia de cada paquete en el registro de npm de Fontsource (espejo de Google Fonts) el 2026-12-10; para confirmar una licencia en un proyecto real, léela en la ficha de la fuente (`https://fonts.google.com/specimen/<Nombre+Con+Mas>`).
- Excepciones o dudas: **Arimo** (Apache-2.0 en el origen; Fontsource la lista como OFL-1.1: confirmar), **TeX Gyre Heros / Nimbus Sans** (licencias propias GUST / URW, no se verificaron: tratarlas como "revisar" `[NV]`), **Stylish** (OFL según el análisis de Summer Afternoon).
- Si el cliente ya tiene licencia de una comercial, se puede usar manteniendo los mismos tokens; solo cambia `--font-sans`/`--font-serif`.

## 2. Familias por defecto (gratuitas), tokens de `assets/tokens.css`

| Token | Valor | Cuándo | Referencia |
|---|---|---|---|
| `--font-sans` | `"Inter Tight", "Hanken Grotesk", system-ui, sans-serif` | por defecto | Locomotive, Oryzo, Unseen |
| `--font-serif` | `"Instrument Serif", "Cormorant Garamond", Georgia, serif` | concepto editorial | Locomotive, Unseen |
| `--font-serif-text` [S] | `"EB Garamond", "Source Serif 4", serif` | lujo / cine / ficha | Tao Tajima, Shader |
| `--font-tech` [S] | `"Space Grotesk", "Unbounded", sans-serif` | tono técnico / HUD | SBS Story Line |
| `--font-mono` | `"IBM Plex Mono", ui-monospace, monospace` (VT323 solo si el concepto es pixel/BIOS, como Shader; no es una fuente de reserva) | capa de sistema retro | Shader |
| `--font-jp` | `"Noto Sans JP", "Zen Kaku Gothic New", sans-serif` (mincho: `"Shippori Mincho"`) | contenido japonés | Google Caps, Homunculus, Junni |

La síntesis dice: una sola familia con contraste de peso/tamaño es "la opción más segura para una skill". Par serif + sans solo si el concepto es editorial. Máximo 2 familias y 3 pesos (400 / 500 / 600).

## 3. Par de cada referente y su alternativa libre

Licencia de la columna "Original": según el análisis del sitio; "propietaria" = comercial o a medida.

| Sitio | Original (licencia) | Rol | Alternativa libre (OFL) | Origen |
|---|---|---|---|---|
| Locomotive | PP Locomotive New Light (propietaria, Pangram Pangram [S]) + Helvetica Now Display (Monotype, comercial) | serif display condensada + neo-grotesca UI | Instrument Serif 400 (o Noto Serif Display `wdth≈70`, Roboto Serif) + Inter Tight 400 (o Geist, Instrument Sans, Hanken Grotesk) | [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif), [Inter Tight](https://fonts.google.com/specimen/Inter+Tight), [Geist](https://fonts.google.com/specimen/Geist) |
| Unseen | Neue Montreal + Saol Display Light Italic (ambas comerciales) | sans informativa + serif itálica de énfasis | Inter Tight / Instrument Sans / Hanken Grotesk + Instrument Serif Italic (o Cormorant Garamond Light Italic, Fraunces 300 italic) | [Instrument Sans](https://fonts.google.com/specimen/Instrument+Sans), [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond), [Fraunces](https://fonts.google.com/specimen/Fraunces) |
| Utsubo | PP Mori 100/400/500/700 (comercial, Pangram Pangram) | una familia, contraste de peso | Hanken Grotesk (100–900), Manrope 200 o DM Sans | [Hanken Grotesk](https://fonts.google.com/specimen/Hanken+Grotesk), [Manrope](https://fonts.google.com/specimen/Manrope), [DM Sans](https://fonts.google.com/specimen/DM+Sans) |
| Shader | STIX Two Text (OFL) + bitmap BIOS horneada en imagen | serif "manual/periódico" + retro | STIX Two Text (ya libre); Source Serif 4, Newsreader, Libre Caslon Text; mono: VT323, Share Tech Mono, IBM Plex Mono | [STIX Two Text](https://fonts.google.com/specimen/STIX+Two+Text), [Source Serif 4](https://fonts.google.com/specimen/Source+Serif+4), [Newsreader](https://fonts.google.com/specimen/Newsreader), [VT323](https://fonts.google.com/specimen/VT323), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) |
| Homunculus | Google Sans + Zen Old Mincho 600 + Noto Sans JP; títulos grandes = imagen | sans latina + mincho japonesa | Google Sans (el análisis de Homunculus dice que es libre en Google Fonts y el sitio la carga de ahí; el de Google Caps ve versiones `_old` no públicas; Fontsource la lista con OFL-1.1: **verificar**), DM Sans / Plus Jakarta Sans / Outfit; Shippori Mincho o Noto Serif JP | [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans), [Outfit](https://fonts.google.com/specimen/Outfit), [Shippori Mincho](https://fonts.google.com/specimen/Shippori+Mincho), [Noto Serif JP](https://fonts.google.com/specimen/Noto+Serif+JP) |
| Junni | `junni` (a medida) + Ryo Gothic PlusN (Adobe, comercial) + Montserrat + Barlow Condensed | display redondo + JP gótica + numerales condensados | Fredoka 600/700, M PLUS Rounded 1c 800 (incluye JP) o Nunito 900; JP: Zen Kaku Gothic New 400/500/700, Noto Sans JP o M PLUS 1p; Montserrat y Barlow Condensed ya son libres | [Fredoka](https://fonts.google.com/specimen/Fredoka), [M PLUS Rounded 1c](https://fonts.google.com/specimen/M+PLUS+Rounded+1c), [Zen Kaku Gothic New](https://fonts.google.com/specimen/Zen+Kaku+Gothic+New), [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed) |
| Oryzo | Halyard Display Variable (Adobe Fonts) | una familia en tres pesos | Hanken Grotesk, Inter Tight / Inter, Geist; wordmark redibujado como SVG | [Inter](https://fonts.google.com/specimen/Inter) |
| Google Caps | Google Sans / Google Sans Text + Noto Sans JP | sans corporativa + JP | Google Sans Flex (**verificar** disponibilidad), DM Sans, Figtree, Albert Sans; JP: Noto Sans JP (la misma del original), Zen Kaku Gothic New, BIZ UDPGothic | [Figtree](https://fonts.google.com/specimen/Figtree), [Albert Sans](https://fonts.google.com/specimen/Albert+Sans), [Noto Sans JP](https://fonts.google.com/specimen/Noto+Sans+JP), [BIZ UDPGothic](https://fonts.google.com/specimen/BIZ+UDPGothic) |
| Kokuyo | Helvetica Now Text (Monotype) + Noto Serif JP / YakuHanMP | sans de UI + serif narrativa | Inter / Inter Tight (UI con 500 real); Noto Serif JP y YakuHanMP ya son libres; Arimo si necesitas métrica de Arial | [Arimo](https://fonts.google.com/specimen/Arimo) |
| Summer Afternoon | Stylish Regular (OFL, 957 KB sin subset) | humanista caligráfica amable | Stylish subseteada a Latin; Gowun Dodum (la más cercana en espíritu [P]), Alegreya Sans, Overlock | [Stylish](https://fonts.google.com/specimen/Stylish), [Gowun Dodum](https://fonts.google.com/specimen/Gowun+Dodum), [Alegreya Sans](https://fonts.google.com/specimen/Alegreya+Sans), [Overlock](https://fonts.google.com/specimen/Overlock) |
| p5aholic | Aventa + Arges Condensed Black + Oroban Masuria Italic (licencia web [P]) | sans neutra + condensada black + itálica para números | el análisis no propone alternativa. [S] Aproximación: Hanken Grotesk (sans) + Barlow Condensed 800–900 en mayúsculas (condensada black) + Instrument Serif Italic (números) | — |
| SBS Story Line | Neue Machina (Pangram Pangram, personal gratis, comercial pago: verificar términos) | display ancho técnico + HUD | Unbounded 800–900 (o Archivo `wdth 125`); Space Grotesk 300/400/700 | [Unbounded](https://fonts.google.com/specimen/Unbounded), [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), [Archivo](https://fonts.google.com/specimen/Archivo) |
| Guillaume Gouessan | Montserrat 400/600 (OFL) | geométrica neutra | ya libre; Poppins, Outfit, Urbanist, Plus Jakarta Sans | [Montserrat](https://fonts.google.com/specimen/Montserrat), [Poppins](https://fonts.google.com/specimen/Poppins), [Urbanist](https://fonts.google.com/specimen/Urbanist) |
| Tao Tajima | Garamond Premier Pro 400/600/400i (Adobe Fonts) | serif clásica con tracking monumental | EB Garamond 400/600/400i; Cormorant Garamond para display fino; Cardo, Sorts Mill Goudy | [EB Garamond](https://fonts.google.com/specimen/EB+Garamond), [Cardo](https://fonts.google.com/specimen/Cardo), [Sorts Mill Goudy](https://fonts.google.com/specimen/Sorts+Mill+Goudy) |

Detalles: el lettering a mano de Junni se aproxima con Yomogi, Klee One o Zen Kurenaido (mejor trazar un SVG propio). Los títulos de Homunculus son imágenes webp (didone ultra-condensada, fuente no identificable [NV]): no hay alternativa que copiar; si se imita, con texto real y no con imagen.

## 4. Patrones de emparejamiento (qué par elegir)

| Patrón | Sitios | Par libre recomendado | Cuándo |
|---|---|---|---|
| Una sola familia con contraste de peso/tamaño | Utsubo, Oryzo, Guillaume, Summer Afternoon, SBS | Inter Tight o Hanken Grotesk, pesos 400/500/600 | **por defecto**; la opción más segura |
| Serif display + neo-grotesca UI | Locomotive, Unseen, Kokuyo (serif solo en narrativa) | Instrument Serif (+ Italic) + Inter Tight | concepto editorial |
| Serif humanista única como identidad | Shader, Tao Tajima | EB Garamond (o STIX Two Text) | lujo, cine, obra |
| Bilingüe JA/EN | Homunculus, Google Caps, Junni | sans latina + Noto Sans JP / Zen Kaku Gothic New; mincho: Shippori Mincho / Noto Serif JP | contenido en japonés (ver `jp-y-cjk.md`) |

## 5. Carga y rendimiento

Fuente: síntesis §6.5 (notas de carga).
- Precargar solo los **1–2 pesos del hero** (`<link rel="preload" as="font" type="font/woff2" crossorigin>`), `font-display: swap` (patrón de Utsubo, p5aholic y Locomotive).
- **Subsetear las fuentes pesadas, sobre todo CJK:** Summer Afternoon sirve 957 KB de Stylish para unas 200 palabras en inglés; Junni descarga subsets de Ryo Gothic de 457 + 612 KB. Para japonés usa `unicode-range` o las variantes por subconjuntos de Fontsource/Google.
- **Autoalojar** en lugar de pedir a `fonts.googleapis.com` cuando importe el rendimiento o la privacidad (Fontsource lo hace con npm; ejemplo de versión consultada: `@fontsource-variable/inter-tight` 5.3.1, `@fontsource-variable/noto-sans-jp` 5.3.2; `instrument-serif` no tiene paquete variable, usar `@fontsource/instrument-serif`). Fija la versión al instalar. [S]
- Fallback con métricas parecidas para evitar saltos de layout (`size-adjust`, `ascent-override`) [S]: no se probó con estas fuentes.
- Presupuesto de fuentes por página: ≤ 2 familias y ≤ 3 pesos (checklist); un peso más implica una petición más. El número en KB es de la skill de calidad, no de esta.

## 6. Riesgos

- **Texto en canvas (MSDF)**, como Shader/Unseen, exige generar un atlas por peso; las medidas de esos sitios son visuales `[P]`.
- **Títulos como imagen** (Homunculus): se pierde accesibilidad y SEO; exige texto alternativo.
- **Cambiar de fuente cambia la métrica:** al sustituir una comercial por su alternativa, revisar line-height y tracking con texto real (las alternativas son "la más cercana", no idénticas; varias son juicio `[P]`).
- **Mayúsculas y tracking:** al pasar de Helvetica Now a Inter Tight, mantener tracking normal y mayúsculas solo en micro (Oryzo).
