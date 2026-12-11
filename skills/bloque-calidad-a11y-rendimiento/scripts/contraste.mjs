#!/usr/bin/env node
// WCAG 2.x contrast ratio. Node ESM, zero dependencies.
// Usage: node contraste.mjs <fg> <bg> [<fg2> <bg2> ...]
// Colors: #rgb, #rrggbb, rgb, rrggbb (a trailing alpha in #rrggbbaa is composited over the background).
// Exit code: 0 if every pair passes AA normal (4.5), 1 if any fails, 2 on usage error.

function parse(hex) {
  let h = String(hex).trim().replace(/^#/, '');
  if (!/^([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(h)) return null;
  if (h.length <= 4) h = [...h].map(c => c + c).join('');
  const n = i => parseInt(h.slice(i, i + 2), 16);
  return { r: n(0), g: n(2), b: n(4), a: h.length === 8 ? n(6) / 255 : 1 };
}
const lin = c => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = ({ r, g, b }) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const over = (fg, bg) => ({ r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a), a: 1 });
export function ratio(fgHex, bgHex) {
  const fg = parse(fgHex), bg = parse(bgHex);
  if (!fg || !bg) return null;
  const f = fg.a < 1 ? over(fg, bg) : fg;
  const [a, b] = [lum(f), lum(bg)];
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('contraste.mjs')) {
  const a = process.argv.slice(2);
  if (a.length < 2 || a.length % 2) {
    console.log('Uso: node contraste.mjs <hex-fg> <hex-bg> [<hex-fg2> <hex-bg2> ...]\nEjemplo: node contraste.mjs "#767676" "#ffffff"');
    process.exit(2);
  }
  let fail = false;
  const mark = ok => (ok ? 'PASA ' : 'FALLA');
  for (let i = 0; i < a.length; i += 2) {
    const r = ratio(a[i], a[i + 1]);
    if (r === null) { console.log(`${a[i]} sobre ${a[i + 1]}: color invalido`); process.exit(2); }
    // Round to 2 decimals like WCAG tools do, but never display a value that looks like a pass when it is not.
    const d2 = Number(r.toFixed(2));
    const crosses = [3, 4.5, 7].some(t => d2 >= t && r < t);
    const shown = crosses ? (Math.floor(r * 1000) / 1000).toFixed(3) : d2.toFixed(2);
    const aa = r >= 4.5, aaL = r >= 3, aaa = r >= 7, aaaL = r >= 4.5;
    if (!aa) fail = true;
    console.log(`${a[i]} sobre ${a[i + 1]}  ratio ${shown}:1`);
    console.log(`  AA  texto normal (>=4.5): ${mark(aa)}   AA  texto grande o UI (>=3): ${mark(aaL)}`);
    console.log(`  AAA texto normal (>=7):   ${mark(aaa)}   AAA texto grande (>=4.5):   ${mark(aaaL)}`);
  }
  console.log('Texto grande = >=24 px, o >=18.66 px en negrita. Los componentes UI y los iconos necesitan >=3:1. Si el texto va sobre imagen o video, mide contra el punto mas claro/oscuro de la zona o usa un scrim.');
  process.exit(fail ? 1 : 0);
}
