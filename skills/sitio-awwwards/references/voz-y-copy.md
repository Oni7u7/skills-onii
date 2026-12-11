# Voz y copy

Derivado de `/home/onii-diego/skills-onii/sintesis/tipografia-color-y-layout.md` §5 y de la §1 (concepto, dirección de arte y voz) de cada análisis en `/home/onii-diego/skills-onii/analisis/`. **[S]** = criterio de la síntesis, no medido. Los 14 referentes están en EN/JA/FR/SV (Locomotive también FR; Junni y Google Caps solo JA): **no hay ejemplos en español**, así que la guía de §3 es propia y sin validar.

## 1. Tono por sitio

| Sitio | Idioma | Tono | Titulares | Rasgos |
|---|---|---|---|---|
| Locomotive | EN (+FR) | Seguridad con humor, insider | 2–6 palabras; manifiestos 3–4 frases | Sentence case; números entre paréntesis y ©; flechas Unicode en vez de iconos; CTA "Let's talk" |
| Utsubo | EN (+JA, FR) | Aspiracional, cinematográfico | 4–6 palabras Title Case; bajadas ≤18 palabras | Imperativos plurales; microcopy en MAYÚSCULAS ≤3 palabras a 12 px |
| Homunculus | JA/EN según `navigator.language` | Sobrio, humilde, declarativo; "nosotros" | Etiquetas de 1–3 palabras | Líneas cortadas a mano con `<br>`; JA arriba, EN debajo |
| Shader | EN | Deadpan, irónico, cálido | 3–7 palabras; párrafos 40–70 | Jerga corporativa usada con ironía |
| Unseen | EN-GB | Frases cortas, seguras, cálidas, sin jerga | Sentence case; eyebrow en mayúsculas | Serif itálica solo en el énfasis ("Creating the *unexpected*") |
| Junni | JA | Cortés (です/ます), aspiracional | Frases cortas centradas, partidas a mano | El inglés es señalética en MAYÚSCULAS (WORKS, SERVICE, JOIN US) |
| Oryzo | EN | Seco e irónico; jerga de IA llevada al absurdo | 3–12 palabras; cuerpos 15–30 | Parodia de keynote de Apple sobre un posavasos |
| Google Caps | JA | Solemne y poético; humor por homófonos | Frases cortas | "Solemne con material absurdo"; el producto falso se explica con UI real |
| Kokuyo | EN | Cálido, aspiracional, conversacional | 3–12 palabras; categorías en pares de dos líneas | Marca siempre en mayúsculas; CTAs en mayúsculas escritas, no por CSS |
| Summer Afternoon | EN | Íntimo, infantil, de firma | Casi sin copy: título + contador "0/5" | "You found all 5 secrets!" |
| p5aholic | EN | Minimalista, sencillo | 1–5 palabras; about de 4 oraciones | HTML en minúsculas; el CSS pasa a MAYÚSCULAS |
| SBS Story Line | EN | Cercano, declarativo, calmado | CTAs de 2–5 palabras | Punto final en CTAs ("Drag to explore.") |
| Guillaume Gouessan | EN | Primera persona, directo, casual | 1–3 palabras | "Hi, I'm Guillaume."; una idea por línea, como código |
| Tao Tajima | EN | Ficha técnica, sin primera persona ni eslóganes | Etiquetas mínimas; descripciones 143–433 caracteres | Etiquetas de sistema en minúsculas |

## 2. Conclusiones sobre voz (§5)

- **Titulares cortos:** 2–7 palabras es la norma. Los párrafos de 40–80 palabras son bloques de lectura, no titulares.
- **Tono único y sostenido:** cada sitio elige uno (humor seco, solemnidad, ficha técnica, calma) y lo aplica hasta el microcopy.
- **El humor vive en el copy, no en la decoración** (Google Caps, Oryzo): la dirección de arte se mantiene seria y la UI es la de un producto real.
- **Microcopy en mayúsculas pequeñas** como capa de "sistema" (Utsubo, Unseen, Oryzo, Junni).
- **Convenciones tipográficas como identidad:** paréntesis y © (Locomotive), flechas Unicode ← → ↗, punto final en CTAs (SBS).
- **No replicar erratas** de los originales (Shader "enquires", Junni "Fangible"/"Aceess", Guillaume con capitalización inconsistente).
- Si el producto es una parodia (Oryzo, Google Caps), debe ser claramente ficticio: no hacer pasar un producto falso por real (honestidad; ver `producto-falso-con-gramatica-real` en `patrones.md` §15).

## 3. Guía para copy en español [S] (sin validar con referentes)

1. **Elegir el tono antes de escribir** (una opción de §1 o propia) y fijarlo en el brief (§7, línea "Voz y tono"). Escribir 3 titulares de prueba y leerlos en voz alta.
2. **Longitud**: el español suele ocupar más ancho que el inglés al traducir una frase; apunta a titulares de 2–7 palabras, y probar el diseño con el titular largo y con el corto (el display gigante se rompe antes). Estimación, no medida.
3. **Mayúsculas**: usar *sentence case* (solo la primera letra y nombres propios); el Title Case inglés se lee mal en español. Para microcopy en MAYÚSCULAS usar `text-transform: uppercase` solo en etiquetas de sistema de ≤3 palabras (los acentos se conservan: "ÁREA" no "AREA"); los CTAs con significado, escritos en el HTML (patrón Kokuyo), para que el lector de pantalla no los deletree.
4. **Persona y registro**: elegir "tú" o "usted" una vez y sostenerlo hasta el microcopy ("Hablemos" frente a "Hablemos de su proyecto"). Imperativo plural inclusivo ("Exploremos") como sustituto de "Let's".
5. **Anglicismos de agencia** (branding, engagement, insights): usar los que el cliente usa de verdad; en lo demás, preferir verbos concretos. Evitar traducciones literales de CTAs ("Habla con nosotros" > "Hablemos ahora mismo").
6. **Signos y acentos**: ¿ ¡ siempre; comillas «» o "" según el cliente, una sola; `lang="es"` o `es-MX` en `<html>` y en los fragmentos en otro idioma (`lang="en"`). Guion largo (—) y punto final en CTAs solo si es convención de la marca.
7. **Partidos a mano**: evitar `<br>` fijos en titulares (rompe en móvil y al traducir); preferir `text-wrap: balance` y `max-width` en `ch`.
8. **Fuentes**: comprobar que cubren acentos, ñ y ¿¡ (las familias por defecto de `direcciones-de-arte.md` §2 sí).
9. **Numerales y fechas**: formato regional (1 234,5 / 1,234.5 según país); fechas "10 de diciembre de 2026".
10. **Ortografía**: pasar el copy por revisión antes de entregar; los referentes tienen erratas reales.

## 3.b Producto o marca ficticia (parodia) [S]

Oryzo y Google Caps usan un producto falso con gramática de producto real. Solo se permite si:
1. El brief lo declara (`tipo` y "Voz y tono": "parodia") y el cliente lo pidió; nunca como engaño por defecto.
2. Hay una señal visible y no solo en el pie (nota "producto ficticio / archivo", o un humor tan evidente que no cabe confusión); Oryzo y Caps son obviamente absurdos (un posavasos con IA, una tecla de fieltro).
3. Sin CTAs de compra, formularios de pago ni datos personales falsos que parezcan reales; el CTA es compartir o explorar.
4. No imitar marcas, personas ni organizaciones reales (logos, nombres, tipografía propietaria) como si fueran el emisor.
5. El humor vive en el copy, la UI es real y accesible (ver §2).

## 4. Plantillas de microcopy (para adaptar, no copiar)

- Eyebrow: etiqueta de 1–3 palabras en mayúsculas pequeñas ("PROYECTOS", "SOBRE NOSOTROS").
- CTA principal: verbo + objeto en ≤4 palabras ("Ver proyectos", "Agendar una llamada").
- Indicador de scroll/arrastre: imperativo de ≤3 palabras ("Desliza para explorar").
- Estados: cargando ("Preparando la escena"), error de WebGL ("Tu navegador no puede mostrar la escena 3D. Aquí tienes la versión ligera."), vacío; todos con la misma voz del sitio.
- Contador numérico: "0/5" estilo Summer Afternoon solo si hay colección o progreso real.
