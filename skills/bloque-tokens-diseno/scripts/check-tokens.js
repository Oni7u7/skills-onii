#!/usr/bin/env node
/*
 * check-tokens.js - sanity checks for the token files of bloque-tokens-diseno.
 *
 * Usage:   node check-tokens.js [path/to/tokens.css] [path/to/tokens.json]
 * Default: ../assets/tokens.css and ../assets/tokens.json (relative to this file).
 *
 * Checks:
 *   1. CSS is syntactically valid (uses `css-tree` if it can be required,
 *      otherwise falls back to a brace/paren/comment balance check).
 *   2. WCAG 2.x contrast for every colour set in tokens.json (archetypes and
 *      themes): fg/bg, muted/bg, fg/surface, muted/surface, accent/bg and
 *      on-accent/accent must be >= 4.5.
 *   3. Fluid type: evaluates every --fs-* clamp() at 360/768/1024/1440/1920 px
 *      and prints the px table; body must stay >= 15 px, caption >= 13 px.
 *   4. The default/dark/accent themes in tokens.json equal those in tokens.css.
 *   5. The motion tokens in assets/tokens.css equal references/motion-tokens.css
 *      (and the reduced-motion block exists); that file is also CSS-checked.
 *   6. tokens.json type / space / motion / grid equal the values in tokens.css,
 *      and the archetype HEX in tokens.json equal the table in
 *      references/paletas-arquetipo.md section 2.
 *
 * Exit code 0 when everything passes, 1 otherwise. No network, no side effects.
 */
const fs = require('fs');
const path = require('path');

const cssPath = path.resolve(process.argv[2] || path.join(__dirname, '../assets/tokens.css'));
const jsonPath = path.resolve(process.argv[3] || path.join(__dirname, '../assets/tokens.json'));
let failures = 0;
const fail = (msg) => { failures++; console.log('  FAIL ' + msg); };
const ok = (msg) => console.log('  ok   ' + msg);

// ---------- 1. CSS validity ----------
function checkCss(file) {
  const src = fs.readFileSync(file, 'utf8');
  console.log('CSS: ' + file);
  let parser = null;
  try { parser = require('css-tree'); } catch (_) { /* optional */ }
  if (parser) {
    const errors = [];
    parser.parse(src, { positions: true, onParseError: (e) => errors.push(e) });
    errors.length
      ? errors.forEach((e) => fail('css-tree: ' + e.message + ' at line ' + e.line))
      : ok('parsed with css-tree, 0 errors');
  } else {
    console.log('  (css-tree not found; using the balance fallback)');
  }
  // Balance check (always run): strip comments and strings first.
  const clean = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, '""');
  const count = (c) => (clean.match(new RegExp('\\' + c, 'g')) || []).length;
  count('{') === count('}') ? ok('braces balanced (' + count('{') + ')') : fail('unbalanced braces');
  count('(') === count(')') ? ok('parentheses balanced (' + count('(') + ')') : fail('unbalanced parentheses');
  if (/\/\*(?![\s\S]*\*\/)/.test(src.replace(/\/\*[\s\S]*?\*\//g, ''))) fail('unterminated comment');
  return src;
}

// ---------- 2. Contrast ----------
const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
const rgb = (h) => { h = h.replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const lum = (h) => { const [r, g, b] = rgb(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

function checkColours(tokens) {
  console.log('Contrast (>= 4.5:1 required):');
  const pairs = [['fg', 'bg'], ['muted', 'bg'], ['fg', 'surface'], ['muted', 'surface'], ['accent', 'bg'], ['onAccent', 'accent']];
  const sets = { ...Object.fromEntries(Object.entries(tokens.themes).map(([k, v]) => ['theme:' + k, v])),
                 ...Object.fromEntries(Object.entries(tokens.archetypes).map(([k, v]) => ['archetype:' + k, v])) };
  for (const [name, set] of Object.entries(sets)) {
    const parts = pairs.map(([a, b]) => ({ k: a + '/' + b, r: ratio(set[a], set[b]) }));
    const bad = parts.filter((p) => p.r < 4.5);
    const min = Math.min(...parts.map((p) => p.r)).toFixed(2);
    bad.length ? bad.forEach((p) => fail(name + ' ' + p.k + ' = ' + p.r.toFixed(2))) : ok(name.padEnd(34) + 'min ' + min);
  }
}

// ---------- 3. Fluid type ----------
const WIDTHS = [360, 768, 1024, 1440, 1920];
function term(s, w) {
  const m = s.trim().match(/^(-?[\d.]+)(vw|rem|px)$/);
  if (!m) throw new Error('unsupported term: ' + s);
  const v = parseFloat(m[1]);
  return m[2] === 'vw' ? (v * w) / 100 : m[2] === 'rem' ? v * 16 : v;
}
const expr = (s, w) => s.split('+').reduce((a, t) => a + term(t, w), 0);
function evalSize(val, w) {
  const m = val.match(/^clamp\((.*)\)$/);
  if (!m) return expr(val, w);
  const [mn, pf, mx] = m[1].split(',').map((p) => expr(p, w));
  return Math.min(Math.max(pf, mn), mx);
}
function checkType(css) {
  console.log('Fluid type (px, 1rem = 16px):');
  console.log('  ' + 'role'.padEnd(9) + WIDTHS.map((w) => String(w).padStart(8)).join(''));
  const sizes = {};
  for (const m of css.matchAll(/--fs-([a-z0-9]+):\s*([^;]+);/g)) {
    const val = m[2].replace(/\/\*.*?\*\//g, '').trim();
    sizes[m[1]] = WIDTHS.map((w) => evalSize(val, w));
    console.log('  ' + m[1].padEnd(9) + sizes[m[1]].map((v) => v.toFixed(1).padStart(8)).join(''));
  }
  if (!sizes.body) return fail('--fs-body not found');
  Math.min(...sizes.body) >= 15 ? ok('body >= 15 px at every width') : fail('body below 15 px');
  Math.min(...sizes.caption) >= 13 ? ok('caption >= 13 px at every width') : fail('caption below 13 px');
  if (sizes.display) {
    const r = Math.min(...sizes.display.map((v, i) => v / sizes.body[i]));
    r >= 2.5 ? ok('display/body >= 2.5 at every width (min ' + r.toFixed(2) + ')') : fail('display/body min ' + r.toFixed(2));
  }
  if (sizes.lead) {
    const r = Math.min(...sizes.lead.map((v, i) => v / sizes.body[i]));
    r >= 1.15 ? ok('lead/body >= 1.15 at every width (min ' + r.toFixed(2) + ')') : fail('lead/body min ' + r.toFixed(2) + ' (lead too close to body)');
  }
}

// ---------- 4. css <-> json consistency (colour themes) ----------
function checkSync(css, tokens) {
  console.log('Sync tokens.css <-> tokens.json (themes):');
  const blocks = {
    default: /:root,\s*\[data-theme="default"\]\s*\{([\s\S]*?)\}/,
    dark: /(?:^|\n)\[data-theme="dark"\]\s*\{([\s\S]*?)\}/,
    accent: /(?:^|\n)\[data-theme="accent"\]\s*\{([\s\S]*?)\}/,
  };
  const map = { bg: 'bg', fg: 'fg', muted: 'muted', surface: 'surface', accent: 'accent', 'on-accent': 'onAccent' };
  for (const [theme, re] of Object.entries(blocks)) {
    const body = (css.match(re) || [])[1];
    if (!body) { fail('theme block "' + theme + '" not found in css'); continue; }
    let same = true;
    for (const [cssName, key] of Object.entries(map)) {
      const v = ((body.match(new RegExp('--' + cssName + ':\\s*(#[0-9a-fA-F]{3,8})')) || [])[1] || '').toLowerCase();
      if (v !== tokens.themes[theme][key].toLowerCase()) { same = false; fail(theme + ' --' + cssName + ' css=' + v + ' json=' + tokens.themes[theme][key]); }
    }
    if (same) ok('theme ' + theme + ' matches');
  }
}

// ---------- 5. motion tokens: assets/tokens.css vs references/motion-tokens.css ----------
function motionDecls(src) {
  const out = [];
  for (const m of src.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/(--(?:ease|dur|stagger)-[a-z-]+):\s*([^;]+);/g)) out.push(m[1] + ': ' + m[2].trim().replace(/\s+/g, ' '));
  return out.sort();
}
function checkMotion(css) {
  console.log('Sync motion tokens (assets vs references):');
  const ref = path.join(__dirname, '../references/motion-tokens.css');
  if (!fs.existsSync(ref)) return console.log('  (references/motion-tokens.css not found, skipped)');
  const refSrc = checkCss(ref);
  const a = motionDecls(css), b = motionDecls(refSrc);
  JSON.stringify(a) === JSON.stringify(b)
    ? ok('same ' + a.length + ' declarations in both files')
    : fail('differences: ' + [...a.filter((x) => !b.includes(x)), ...b.filter((x) => !a.includes(x))].join(' | '));
  // Reduced-motion block must exist and zero the staggers.
  /@media \(prefers-reduced-motion: reduce\)/.test(refSrc) ? ok('reduced-motion media query present') : fail('no reduced-motion block');
}

// ---------- 6. json <-> css (type, space, motion, grid) and json <-> md (archetypes) ----------
const norm = (v) => String(v).replace(/\s+/g, '').replace(/\b0(\.\d)/g, '$1').toLowerCase();
const cssVar = (css, name) => { const m = css.replace(/\/\*[\s\S]*?\*\//g, '').match(new RegExp('--' + name + ':\\s*([^;]+);')); return m ? m[1].trim() : null; };
function checkJsonVsCss(css, tokens) {
  console.log('Sync tokens.json <-> tokens.css (type, space, motion, grid):');
  let bad = 0;
  const cmp = (label, a, b) => { if (a === null || norm(a) !== norm(b)) { bad++; fail(label + ' css=' + a + ' json=' + b); } };
  for (const [k, v] of Object.entries(tokens.type)) {
    cmp('--fs-' + k, cssVar(css, 'fs-' + k), v.clamp || v.size);
    cmp('--lh-' + k, cssVar(css, 'lh-' + k), v.lineHeight);
  }
  for (const [k, v] of Object.entries(tokens.space)) cmp('--space-' + k, cssVar(css, 'space-' + k), typeof v === 'number' ? v + 'px' : v);
  const e = tokens.motion.ease;
  for (const [k, css_k] of [['out', 'ease-out'], ['outStrong', 'ease-out-strong'], ['inOut', 'ease-in-out'], ['overshoot', 'ease-overshoot']]) cmp('--' + css_k, cssVar(css, css_k), 'cubic-bezier(' + e[k].join(',') + ')');
  for (const [k, v] of Object.entries(tokens.motion.duration)) cmp('--dur-' + k, cssVar(css, 'dur-' + k), v + 's');
  for (const [k, v] of Object.entries(tokens.motion.stagger)) cmp('--stagger-' + k, cssVar(css, 'stagger-' + k), v + 's');
  cmp('--cols', cssVar(css, 'cols'), tokens.grid.cols.lg);
  cmp('--margin', cssVar(css, 'margin'), tokens.grid.margin.lg + 'px');
  cmp('--gutter', cssVar(css, 'gutter'), tokens.grid.gutter.lg + 'px');
  cmp('--content-max', cssVar(css, 'content-max'), tokens.grid.contentMax + 'px');
  cmp('--bp-md', cssVar(css, 'bp-md'), tokens.breakpoints.md + 'px');
  if (!bad) ok('type, space, motion and grid match');
}
function checkArchetypesVsMd(tokens) {
  console.log('Sync tokens.json archetypes <-> references/paletas-arquetipo.md:');
  const ref = path.join(__dirname, '../references/paletas-arquetipo.md');
  if (!fs.existsSync(ref)) return console.log('  (paletas-arquetipo.md not found, skipped)');
  const md = fs.readFileSync(ref, 'utf8');
  const sec = (md.split(/^## 2\./m)[1] || '').split(/^## 3\./m)[0];
  const rows = {};
  for (const line of sec.split('\n')) {
    const cells = line.split('|').map((c) => c.trim());
    const hex = cells.slice(2, 8).map((c) => (c.match(/^`(#[0-9a-fA-F]{6})`$/) || [])[1]);
    if (cells.length > 8 && hex.every(Boolean)) rows[cells[1].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]+/g, '-').replace(/-$/, '')] = hex.map((h) => h.toLowerCase());
  }
  const keys = ['bg', 'fg', 'muted', 'surface', 'accent', 'onAccent'];
  let bad = 0;
  for (const [name, set] of Object.entries(tokens.archetypes)) {
    const row = Object.entries(rows).find(([k]) => k.startsWith(name.split('-')[0]));
    if (!row) { bad++; fail('archetype ' + name + ' not found in md table'); continue; }
    keys.forEach((k, i) => { if (set[k].toLowerCase() !== row[1][i]) { bad++; fail(name + ' ' + k + ' json=' + set[k] + ' md=' + row[1][i]); } });
  }
  if (!bad) ok('all ' + Object.keys(tokens.archetypes).length + ' archetypes match');
}

const css = checkCss(cssPath);
const tokens = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
checkColours(tokens);
checkType(css);
checkSync(css, tokens);
checkMotion(css);
checkJsonVsCss(css, tokens);
checkArchetypesVsMd(tokens);
console.log(failures ? '\n' + failures + ' check(s) FAILED' : '\nAll checks passed');
process.exit(failures ? 1 : 0);
