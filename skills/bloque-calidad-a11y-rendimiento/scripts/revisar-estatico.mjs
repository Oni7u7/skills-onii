#!/usr/bin/env node
// Static review of HTML/CSS/JS without a browser. Node ESM, zero dependencies.
// Usage: node revisar-estatico.mjs <folder-or-files...> [--json] [--quiet]
// Exit code: 0 = no severe findings, 1 = at least one severe finding, 2 = usage error.
// Heuristic checks: they can produce false positives/negatives. Verify by hand.

import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, extname, relative, resolve } from 'node:path';

const args = process.argv.slice(2);
const flags = new Set(args.filter(a => a.startsWith('--')));
const targets = args.filter(a => !a.startsWith('--'));
if (!targets.length || flags.has('--help')) {
  console.log('Uso: node revisar-estatico.mjs <carpeta-o-archivos...> [--json] [--quiet]\n' +
    '  --json   salida JSON\n  --quiet  oculta las notas informativas (solo graves y avisos)');
  process.exit(targets.length ? 0 : 2);
}

const SKIP_DIRS = new Set(['node_modules', '.git', '.next', '.astro', '.cache', '.svelte-kit', '.nuxt', '.vercel']);
const HTML_EXT = new Set(['.html', '.htm']);
const TPL_EXT = new Set(['.html', '.htm', '.jsx', '.tsx', '.vue', '.astro', '.svelte']);
const CSS_EXT = new Set(['.css', '.scss', '.sass', '.less']);
const JS_EXT = new Set(['.js', '.mjs', '.cjs', '.ts']);
const ALL_EXT = new Set([...TPL_EXT, ...CSS_EXT, ...JS_EXT]);
const MAX_BYTES = 3 * 1024 * 1024;

function walk(p, out) {
  let st;
  try { st = statSync(p); } catch { console.error(`No existe: ${p}`); process.exit(2); }
  if (st.isDirectory()) {
    for (const name of readdirSync(p)) {
      if (SKIP_DIRS.has(name)) continue;
      walk(join(p, name), out);
    }
  } else if (ALL_EXT.has(extname(p).toLowerCase()) && st.size <= MAX_BYTES) out.push(p);
}

const files = [];
for (const t of targets) walk(resolve(t), files);
const base = process.cwd();
const rel = f => relative(base, f) || f;

const findings = []; // {sev, id, file, line, msg}
const add = (sev, id, file, line, msg) => findings.push({ sev, id, file: rel(file), line, msg });
const lineOf = (text, idx) => text.slice(0, idx).split('\n').length;

// Tag regex tolerant to quotes, JSX braces and "=>" inside attributes
const tagRe = name => new RegExp(`<(${name})\\b((?:"[^"]*"|'[^']*'|\\{[^}]*\\}|[^>"'{])*)>`, 'gi');
const hasAttr = (attrs, n) => new RegExp(`(^|\\s)${n}(\\s*=|\\s|/|$)`, 'i').test(attrs);
const attrVal = (attrs, n) => {
  const m = attrs.match(new RegExp(`(?:^|\\s)${n}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|\\{([^}]*)\\}|([^\\s>]+))`, 'i'));
  return m ? (m[1] ?? m[2] ?? m[3] ?? m[4] ?? '') : null;
};
const stripHtmlComments = s => s.replace(/<!--[\s\S]*?-->/g, m => m.replace(/[^\n]/g, ' '));
const stripCssComments = s => s.replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' '));

const data = files.map(f => ({ f, ext: extname(f).toLowerCase(), text: readFileSync(f, 'utf8') }));

// ---------- project-wide signals ----------
let anyFocusVisible = false, anyReducedMotion = false, anyReducedMotionJs = false;
let usesMotion = false, usesMotionLib = false;
const focusVisibleBases = new Set();

// Pull CSS out of .css files and <style> blocks inside templates
function cssChunks(d) {
  if (CSS_EXT.has(d.ext)) return [{ css: stripCssComments(d.text), offset: 0 }];
  if (TPL_EXT.has(d.ext)) {
    const out = [];
    const re = /<style\b[^>]*>([\s\S]*?)<\/style>/gi;
    let m;
    while ((m = re.exec(d.text))) out.push({ css: stripCssComments(m[1]), offset: m.index + m[0].indexOf('>') + 1 });
    return out;
  }
  return [];
}
const baseSel = s => s.replace(/:(focus-visible|focus-within|focus|hover|active)/g, '').replace(/\s+/g, ' ').trim();

for (const d of data) {
  const chunks = cssChunks(d);
  d.chunks = chunks;
  for (const { css } of chunks) {
    if (/:focus-visible/.test(css)) anyFocusVisible = true;
    if (/prefers-reduced-motion|data-reduced-motion|\.reduced-motion|\.reduce-motion|motion-reduce|motionreduced/i.test(css)) anyReducedMotion = true;
    if (/@keyframes|animation\s*:|animation-name|transition\s*:|transition-property/.test(css)) usesMotion = true;
    const ruleRe = /([^{}]+)\{([^{}]*)\}/g;
    let m;
    while ((m = ruleRe.exec(css))) {
      const sels = m[1].trim();
      if (/:focus-visible/.test(sels) && !/:not\(:focus-visible\)/.test(sels) && /outline|box-shadow/.test(m[2]) && !/outline\s*:\s*(0|none)/.test(m[2])) {
        for (const s of sels.split(',')) focusVisibleBases.add(baseSel(s));
      }
    }
  }
  if (!CSS_EXT.has(d.ext)) {
    if (/prefers-reduced-motion|data-reduced-motion|\.reduced-motion|reducedMotion|motion-reduce|motionreduced/i.test(d.text)) {
      anyReducedMotion = true;
      if (JS_EXT.has(d.ext) || /<script/i.test(d.text)) anyReducedMotionJs = true;
    }
    if (/\bgsap\b|requestAnimationFrame|\bLenis\b|ScrollTrigger|three|framer-motion|from ['"]motion|\.animate\(/i.test(d.text)) {
      usesMotion = true; usesMotionLib = true;
    }
  }
}

// ---------- per-file checks ----------
let htmlPages = 0;
for (const d of data) {
  const { f, ext, text } = d;

  // CSS: outline removal without substitute
  for (const { css, offset } of d.chunks) {
    const ruleRe = /([^{}]+)\{([^{}]*)\}/g;
    let m;
    while ((m = ruleRe.exec(css))) {
      const sel = m[1].trim(), body = m[2];
      if (!/outline(-style)?\s*:\s*(0|none)\b/i.test(body)) continue;
      if (/:not\(:focus-visible\)/.test(sel)) continue; // accepted pattern
      if (/box-shadow\s*:(?!\s*none)/i.test(body) || /border(-color)?\s*:/i.test(body) && /:focus/.test(sel)) continue; // visible alternative
      const selFocus = /:focus/.test(sel);
      const bases = sel.split(',').map(baseSel);
      const covered = bases.every(b => focusVisibleBases.has(b));
      if (covered) continue;
      const ln = lineOf(text, offset + m.index + m[1].length);
      if (!anyFocusVisible) {
        add('grave', 'foco-invisible', f, ln, `outline ${'0/none'} en "${sel.slice(0, 60)}" y el proyecto no define ningun :focus-visible.`);
      } else {
        add(selFocus ? 'grave' : 'aviso', 'foco-invisible', f, ln, `outline 0/none en "${sel.slice(0, 60)}" sin un :focus-visible equivalente para ese selector.`);
      }
    }
  }

  // Minified/vendor bundles: skip regex checks that only make sense on hand-written code
  const minified = /\.min\./i.test(f) || (text.length > 2000 && text.split('\n').length < 5);

  // Inline style="outline:0" without a focus alternative
  if (TPL_EXT.has(ext)) {
    const inl = /style\s*=\s*"[^"]*outline\s*:\s*(?:0|none)\b[^"]*"/gi;
    let mi;
    while ((mi = inl.exec(text))) add('aviso', 'foco-invisible', f, lineOf(text, mi.index), 'style inline con outline 0/none: el foco queda invisible (no se puede sustituir con :focus-visible desde inline).');
  }

  // Cache-busting with random/time values
  const cbRe = /\?\w*=?\s*(?:["'`]\s*\+\s*|\$\{\s*)(?:Date\.now\(\)|Math\.random\(\)|new Date\(\)(?:\.getTime\(\))?|performance\.now\(\))/g;
  let m;
  while (!minified && (m = cbRe.exec(text))) add('aviso', 'cache-aleatoria', f, lineOf(text, m.index), `Cache-busting aleatorio (${m[0].slice(0, 50)}): anula la cache. Usa hash de contenido en el nombre del archivo.`);
  const cbRe2 = /\?(?:v|t|_|cb|ts)=(?:Math\.random|Date\.now)/g;
  while (!minified && (m = cbRe2.exec(text))) add('aviso', 'cache-aleatoria', f, lineOf(text, m.index), `Cache-busting aleatorio (${m[0]}).`);

  // Debug leftovers (JS/templates)
  if (!CSS_EXT.has(ext) && !minified) {
    const dbg = /\b(tweakpane|lil-gui|dat\.gui|stats\.js|faflse)\b|^\s*debugger\s*;?/gim;
    const seen = new Set();
    while ((m = dbg.exec(text))) {
      const key = m[0].trim().toLowerCase();
      if (seen.has(key)) continue; seen.add(key);
      add('aviso', 'debug-residual', f, lineOf(text, m.index), `Posible resto de debug: "${m[0].trim()}".`);
    }
  }

  if (!TPL_EXT.has(ext)) continue;
  const clean = ext === '.html' || ext === '.htm' ? stripHtmlComments(text) : text;

  // <img> without alt
  const imgRe = tagRe('img');
  while ((m = imgRe.exec(clean))) {
    if (/\{\s*\.\.\./.test(m[2])) continue; // spread props: cannot tell
    if (!hasAttr(m[2], 'alt')) add('grave', 'img-sin-alt', f, lineOf(clean, m.index), `<img> sin atributo alt: ${m[0].slice(0, 70)}`);
  }

  // <video> attributes
  const vidRe = tagRe('video');
  while ((m = vidRe.exec(clean))) {
    const a = m[2], ln = lineOf(clean, m.index);
    const autop = hasAttr(a, 'autoplay') || hasAttr(a, 'autoPlay');
    const preload = attrVal(a, 'preload');
    if (preload === null) add('aviso', 'video-preload', f, ln, '<video> sin preload explicito (usa preload="none" + poster, o "metadata").');
    else if (preload.toLowerCase() === 'auto') add('aviso', 'video-preload', f, ln, '<video preload="auto">: descarga el archivo completo; usa "none" o "metadata".');
    const decorative = autop || !hasAttr(a, 'controls');
    if (decorative && !hasAttr(a, 'playsinline') && !hasAttr(a, 'playsInline')) add('aviso', 'video-playsinline', f, ln, '<video> decorativo/autoplay sin playsinline (iOS lo abre a pantalla completa).');
    if (decorative && !hasAttr(a, 'muted')) add(autop ? 'grave' : 'aviso', 'video-muted', f, ln, `<video> ${autop ? 'con autoplay ' : ''}sin muted${autop ? ': los navegadores bloquean el autoplay con sonido' : ''}.`);
    if (!hasAttr(a, 'poster')) add('info', 'video-poster', f, ln, '<video> sin poster.');
  }

  // Fake buttons
  const fakeRe = tagRe('div|span|li|p|img|svg|section|article|a|i');
  while ((m = fakeRe.exec(clean))) {
    const a = m[2];
    const click = /(^|\s)(onclick|onClick|@click|v-on:click)\s*=/.test(a);
    const roleBtn = /role\s*=\s*["']?button["']?/i.test(a);
    if (!click && !roleBtn) continue;
    if (m[1].toLowerCase() === 'a' && hasAttr(a, 'href')) continue;
    if (/(^|\s)(tabindex|tabIndex)\s*=/.test(a)) continue;
    add('grave', 'falso-boton', f, lineOf(clean, m.index), `<${m[1]}> usado como boton (${click ? 'onclick' : 'role=button'}) sin tabindex: no es operable con teclado. Usa <button>.`);
  }

  if (!HTML_EXT.has(ext)) continue;
  if (!/<html[\s>]/i.test(clean)) continue; // partial, skip page-level checks
  htmlPages++;
  const head = clean;

  // viewport
  const metaRe = tagRe('meta');
  let viewport = null;
  const metas = [];
  while ((m = metaRe.exec(head))) {
    metas.push({ a: m[2], idx: m.index });
    if (/name\s*=\s*["']?viewport/i.test(m[2])) viewport = { a: m[2], idx: m.index };
  }
  if (!viewport) add('aviso', 'viewport', f, 1, 'Sin <meta name="viewport">.');
  else {
    const c = attrVal(viewport.a, 'content') || '';
    const ln = lineOf(head, viewport.idx);
    if (/user-scalable\s*=\s*(no|0)/i.test(c)) add('grave', 'zoom-bloqueado', f, ln, `viewport con user-scalable=no (WCAG 1.4.4): "${c}".`);
    const ms = c.match(/maximum-scale\s*=\s*([\d.]+)/i);
    if (ms && parseFloat(ms[1]) < 2) add('grave', 'zoom-bloqueado', f, ln, `viewport con maximum-scale=${ms[1]} (<2): limita el zoom.`);
  }

  // lang
  const htmlTag = head.match(/<html\b([^>]*)>/i);
  const lang = htmlTag ? attrVal(htmlTag[1], 'lang') : null;
  if (!lang) add('grave', 'lang', f, 1, '<html> sin atributo lang.');

  // title
  const title = head.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  if (!title || !title[1].trim()) add('grave', 'title', f, 1, 'Falta <title> o esta vacio.');

  const metaByName = n => metas.find(x => new RegExp(`name\\s*=\\s*["']?${n}["']?`, 'i').test(x.a));
  const metaByProp = n => metas.find(x => new RegExp(`property\\s*=\\s*["']?${n}["']?`, 'i').test(x.a));
  const desc = metaByName('description');
  if (!desc || !(attrVal(desc.a, 'content') || '').trim()) add('aviso', 'meta-description', f, 1, 'Falta meta description.');
  else if ((attrVal(desc.a, 'content') || '').trim().split(/\s+/).length < 8) add('info', 'meta-description', f, 1, 'Meta description muy corta (<8 palabras).');

  if (!/<link\b[^>]*rel\s*=\s*["']?canonical/i.test(head)) add('aviso', 'canonical', f, 1, 'Falta <link rel="canonical">.');
  const ogMissing = ['og:title', 'og:description', 'og:image', 'og:url'].filter(p => !metaByProp(p));
  if (ogMissing.length) add('aviso', 'open-graph', f, 1, `Faltan meta Open Graph: ${ogMissing.join(', ')}.`);
  if (!metaByName('twitter:card') && !metaByProp('twitter:card')) add('info', 'twitter-card', f, 1, 'Falta twitter:card.');
  if (!/application\/ld\+json/i.test(head)) add('aviso', 'json-ld', f, 1, 'Sin JSON-LD (Organization/WebSite como minimo).');
  else {
    const ld = [...head.matchAll(/<script\b[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)];
    for (const x of ld) { try { JSON.parse(x[1]); } catch { add('aviso', 'json-ld', f, lineOf(head, x.index), 'JSON-LD con JSON invalido.'); } }
  }

  // headings and landmarks (ignore content inside <script>/<style>)
  const body = head.replace(/<script\b[\s\S]*?<\/script>/gi, m => m.replace(/[^\n]/g, ' ')).replace(/<style\b[\s\S]*?<\/style>/gi, m => m.replace(/[^\n]/g, ' '));
  const h1s = [...body.matchAll(/<h1\b/gi)];
  if (h1s.length === 0) {
    const csr = /<div[^>]+id\s*=\s*["'](root|app|__next|__nuxt)["'][^>]*>\s*<\/div>/i.test(body);
    add('grave', 'h1', f, 1, csr ? 'Sin <h1> en el HTML servido (parece CSR: el contenido llega por JS; considera SSR o capa DOM).' : 'Sin <h1>.');
  } else if (h1s.length > 1) add('aviso', 'h1', f, lineOf(body, h1s[1].index), `Hay ${h1s.length} <h1>; deberia haber uno.`);
  const lm = { header: /<header\b|role\s*=\s*["']banner/i, main: /<main\b|role\s*=\s*["']main/i, nav: /<nav\b|role\s*=\s*["']navigation/i, footer: /<footer\b|role\s*=\s*["']contentinfo/i };
  for (const [k, re] of Object.entries(lm)) if (!re.test(body)) add('aviso', 'landmark', f, 1, `Falta el landmark <${k}>.`);
}

// ---------- reduced motion (project level) ----------
const anchor = files[0] || '.';
if (!anyReducedMotion) {
  if (usesMotion) add('grave', 'reduced-motion', anchor, 0, 'No hay ninguna mencion de prefers-reduced-motion / data-reduced-motion y el proyecto usa animaciones. Ver references/reduced-motion.md.');
  else add('info', 'reduced-motion', anchor, 0, 'Sin prefers-reduced-motion (no se detectaron animaciones; confirma que no hay movimiento).');
} else if (usesMotionLib && !anyReducedMotionJs) {
  add('aviso', 'reduced-motion', anchor, 0, 'prefers-reduced-motion solo aparece en CSS; el JS (GSAP/rAF/Lenis/three) no lo consulta.');
}

if (!files.length) add('aviso', 'sin-archivos', '.', 0, 'No se encontraron archivos HTML/CSS/JS en las rutas dadas.');

// ---------- output ----------
const order = { grave: 0, aviso: 1, info: 2 };
findings.sort((a, b) => order[a.sev] - order[b.sev] || a.file.localeCompare(b.file) || a.line - b.line);
const count = s => findings.filter(x => x.sev === s).length;
const summary = { archivos: files.length, paginasHtml: htmlPages, graves: count('grave'), avisos: count('aviso'), info: count('info') };

if (flags.has('--json')) {
  console.log(JSON.stringify({ summary, findings }, null, 2));
} else {
  const labels = { grave: 'GRAVE', aviso: 'AVISO', info: 'INFO ' };
  console.log(`Revision estatica: ${summary.archivos} archivos (${summary.paginasHtml} paginas HTML completas)\n`);
  for (const x of findings) {
    if (flags.has('--quiet') && x.sev === 'info') continue;
    console.log(`[${labels[x.sev]}] ${x.id.padEnd(17)} ${x.file}${x.line ? ':' + x.line : ''}\n        ${x.msg}`);
  }
  console.log(`\nResumen: ${summary.graves} graves, ${summary.avisos} avisos, ${summary.info} notas.`);
  console.log(summary.graves ? 'RESULTADO: NO APTO (hay fallas graves).' : 'RESULTADO: sin fallas graves (revisa avisos y haz la prueba manual).');
  console.log('Nota: revision heuristica; no sustituye lector de pantalla ni dispositivos reales.');
}
process.exit(summary.graves ? 1 : 0);
