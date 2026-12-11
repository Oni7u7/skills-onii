#!/usr/bin/env node
// Browser audit with Playwright: screenshots per breakpoint, reduced-motion pass, weight per
// resource type, console errors, keyboard focus and a JSON summary.
// Usage: node auditar-navegador.mjs <url> [--out folder] [--budget-mb N] [--budget-requests N] [--full] [--wait ms]
// Env:   PLAYWRIGHT_MODULE=/path/to/node_modules/playwright  (if 'playwright' is not resolvable)
// Exit:  0 ok, 1 load failure, budget exceeded or severe finding (GRAVE / reduced-motion NO RESPETA), 2 usage / Playwright missing.

import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { createRequire } from 'node:module';

const argv = process.argv.slice(2);
const opt = (name, def = null) => { const i = argv.indexOf(name); return i >= 0 ? argv[i + 1] : def; };
const flag = name => argv.includes(name);
const valueFlags = new Set(['--out', '--budget-mb', '--budget-requests', '--wait']);
const positional = argv.filter((a, i) => !a.startsWith('--') && !valueFlags.has(argv[i - 1]));
const url = positional[0];
if (!url || flag('--help')) {
  console.log('Uso: node auditar-navegador.mjs <url> [--out carpeta] [--budget-mb N] [--budget-requests N] [--full] [--wait ms]\n' +
    '  --full  capturas de pagina completa (pueden ser enormes en sitios con scroll largo)\n' +
    '  Env PLAYWRIGHT_MODULE=/ruta/a/node_modules/playwright si no esta instalado en el proyecto');
  process.exit(url ? 0 : 2);
}
const outDir = resolve(opt('--out', `auditoria-${new Date().toISOString().replace(/[:.]/g, '-')}`));
const budgetMb = opt('--budget-mb') ? Number(opt('--budget-mb')) : null;
const budgetReq = opt('--budget-requests') ? Number(opt('--budget-requests')) : null;
const settle = Number(opt('--wait', 1500));
const VIEWPORTS = [[360, 800], [768, 1024], [1024, 768], [1440, 900], [1920, 1080]];

async function loadPlaywright() {
  const tried = [];
  const mod = process.env.PLAYWRIGHT_MODULE;
  if (mod) {
    try { return createRequire(resolve(mod, 'package.json'))(resolve(mod)); } catch (e) { tried.push(`PLAYWRIGHT_MODULE=${mod}: ${e.message}`); }
  }
  for (const name of ['playwright', 'playwright-core']) {
    try { return await import(name); } catch (e) { tried.push(`${name}: ${e.code || e.message}`); }
  }
  console.error('No se pudo cargar Playwright.\n  ' + tried.join('\n  ') +
    '\nInstalalo con:  npm i -D playwright   (y opcional: npx playwright install chromium)\n' +
    'o apunta a uno existente:  PLAYWRIGHT_MODULE=/ruta/a/node_modules/playwright node auditar-navegador.mjs <url>');
  process.exit(2);
}

const pw = await loadPlaywright();
const chromium = pw.chromium || pw.default?.chromium;
const GL_ARGS = ['--use-angle=vulkan', '--enable-features=Vulkan', '--ignore-gpu-blocklist'];
async function launch() {
  const attempts = [
    { label: 'Chrome del sistema + flags GL', opts: { channel: 'chrome', args: GL_ARGS } },
    { label: 'Chromium de Playwright + flags GL', opts: { args: GL_ARGS } },
    { label: 'Chromium de Playwright (sin flags)', opts: {} },
  ];
  const errors = [];
  for (const a of attempts) {
    try { const b = await chromium.launch({ headless: true, ...a.opts }); return { browser: b, label: a.label }; }
    catch (e) { errors.push(`${a.label}: ${String(e.message).split('\n')[0]}`); }
  }
  console.error('No se pudo lanzar ningun navegador:\n  ' + errors.join('\n  ') + '\nPrueba: npx playwright install chromium');
  process.exit(2);
}

mkdirSync(join(outDir, 'capturas'), { recursive: true });
const { browser, label: browserLabel } = await launch();
const summary = { url, fecha: new Date().toISOString(), navegador: browserLabel, salida: outDir, viewports: {}, reducedMotion: null, foco: null, peso: null, consola: null, dom: null, avisos: [] };

const typeOf = t => ({ document: 'html', stylesheet: 'css', script: 'js', image: 'imagenes', media: 'video/audio', font: 'fuentes', xhr: 'xhr/fetch', fetch: 'xhr/fetch' }[t] || 'otros');

async function gotoSettled(page) {
  const res = await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(settle);
  return res;
}

// Active animations right now (CSS animations/transitions/WAAPI). Canvas/rAF motion is invisible to this API.
const animationProbe = () => page => page.evaluate(() => {
  const all = document.getAnimations();
  const running = all.filter(a => a.playState === 'running');
  const infinite = running.filter(a => { try { return a.effect.getComputedTiming().iterations === Infinity; } catch { return false; } });
  const kind = a => (a.constructor && a.constructor.name) || 'Animation';
  const names = [...new Set(infinite.map(a => a.animationName || a.transitionProperty || kind(a)))].slice(0, 12);
  return {
    mediaMatches: matchMedia('(prefers-reduced-motion: reduce)').matches,
    total: all.length, running: running.length, infinite: infinite.length, infiniteNombres: names,
    videosReproduciendo: [...document.querySelectorAll('video')].filter(v => !v.paused && !v.ended).length,
  };
});

const domProbe = page => page.evaluate(() => {
  const q = s => document.querySelectorAll(s).length;
  const vp = document.querySelector('meta[name=viewport]')?.getAttribute('content') || null;
  return {
    title: document.title, lang: document.documentElement.lang || null, viewportMeta: vp,
    zoomBloqueado: !!vp && (/user-scalable\s*=\s*(no|0)/i.test(vp) || (/maximum-scale\s*=\s*([\d.]+)/i.test(vp) && parseFloat(vp.match(/maximum-scale\s*=\s*([\d.]+)/i)[1]) < 2)),
    h1: q('h1'), landmarks: { header: q('header,[role=banner]'), main: q('main,[role=main]'), nav: q('nav,[role=navigation]'), footer: q('footer,[role=contentinfo]') },
    imgSinAlt: q('img:not([alt])'), botonesFalsos: q('div[onclick]:not([tabindex]),span[onclick]:not([tabindex]),[role=button]:not(button):not([tabindex])'),
    canvas: q('canvas'), videos: q('video'),
    textoVisibleChars: (document.body?.innerText || '').trim().length,
    metaDescription: !!document.querySelector('meta[name=description]'), canonical: !!document.querySelector('link[rel=canonical]'),
    og: q('meta[property^="og:"]'), jsonLd: q('script[type="application/ld+json"]'),
  };
});

// ---------- 1) breakpoints + network + console ----------
let loadFailed = false;
for (const [w, h] of VIEWPORTS) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 768, hasTouch: w < 768 });
  const page = await ctx.newPage();
  const resources = [], consoleErrors = [], failed = [], httpErrors = [];
  page.on('console', m => { if (m.type() === 'error') consoleErrors.push(m.text().slice(0, 300)); });
  page.on('pageerror', e => consoleErrors.push('pageerror: ' + String(e.message).slice(0, 300)));
  page.on('requestfailed', r => failed.push(`${r.url().slice(0, 140)} (${r.failure()?.errorText})`));
  const pending = [];
  page.on('response', r => {
    if (r.status() >= 400) httpErrors.push(`${r.status()} ${r.url().slice(0, 140)}`);
    pending.push((async () => {
      let bytes = 0;
      try { const s = await r.request().sizes(); bytes = s.responseBodySize + s.responseHeadersSize; } catch {}
      if (!bytes) { const cl = Number(r.headers()['content-length']); if (cl) bytes = cl; }
      resources.push({ url: r.url(), type: typeOf(r.request().resourceType()), bytes });
    })());
  });
  try {
    await gotoSettled(page);
    // sizes() can hang on streaming/never-finishing requests: do not wait forever
    await Promise.race([Promise.allSettled(pending), new Promise(r => setTimeout(r, 10000))]);
    const file = join('capturas', `${w}.png`);
    await page.screenshot({ path: join(outDir, file), fullPage: flag('--full') });
    const overflow = await page.evaluate(() => ({ scrollW: document.documentElement.scrollWidth, innerW: innerWidth }));
    const byType = {};
    let total = 0;
    for (const r of resources) { byType[r.type] ??= { requests: 0, bytes: 0 }; byType[r.type].requests++; byType[r.type].bytes += r.bytes; total += r.bytes; }
    const top = [...resources].sort((a, b) => b.bytes - a.bytes).slice(0, 5).map(r => ({ kb: Math.round(r.bytes / 1024), tipo: r.type, url: r.url.slice(0, 120) }));
    summary.viewports[w] = {
      captura: file, desbordamientoHorizontal: overflow.scrollW > overflow.innerW + 1,
      requests: resources.length, pesoKB: Math.round(total / 1024), porTipoKB: Object.fromEntries(Object.entries(byType).map(([k, v]) => [k, { requests: v.requests, kb: Math.round(v.bytes / 1024) }])), masPesados: top,
      erroresConsola: consoleErrors.length, erroresHttp: httpErrors.length, requestsFallidos: failed.length,
    };
    if (w === 1440) {
      summary.peso = { ...summary.viewports[w], nota: 'Bytes de transferencia segun Playwright (sizes()); ignora cache; videos con streaming parcial pueden subestimarse.' };
      summary.consola = { errores: consoleErrors.slice(0, 20), http: httpErrors.slice(0, 20), fallidos: failed.slice(0, 20) };
      summary.dom = await domProbe(page);
    }
  } catch (e) {
    loadFailed = true;
    summary.viewports[w] = { error: String(e.message).split('\n')[0] };
  }
  await ctx.close();
}

// ---------- 2) reduced-motion pass (1440) ----------
async function motionPass(reduced) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: reduced ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage();
  try {
    await gotoSettled(page);
    const probe = await animationProbe()(page);
    if (reduced) await page.screenshot({ path: join(outDir, 'capturas', 'reduced-motion-1440.png'), fullPage: flag('--full') });
    return probe;
  } catch (e) { return { error: String(e.message).split('\n')[0] }; }
  finally { await ctx.close(); }
}
const normal = await motionPass(false);
const reduced = await motionPass(true);
let verdict;
if (reduced.error || normal.error) verdict = 'no se pudo medir';
else if (!reduced.mediaMatches) verdict = 'la emulacion de reduced-motion no se activo';
else if (reduced.infinite > 0) verdict = 'NO RESPETA: quedan animaciones infinitas CSS/WAAPI corriendo con reduced-motion';
else if (reduced.running > 0 && reduced.running >= normal.running && normal.running > 0) verdict = 'DUDOSO: las animaciones activas no bajan con reduced-motion';
else if (normal.running === 0 && reduced.running === 0) verdict = 'sin animaciones CSS/WAAPI detectadas (el movimiento por canvas/JS no se ve con esta prueba)';
else verdict = 'parece respetarlo en CSS/WAAPI (revisa canvas/JS y la captura)';
summary.reducedMotion = { normal, reducido: reduced, veredicto: verdict, captura: 'capturas/reduced-motion-1440.png', limite: 'document.getAnimations() no ve requestAnimationFrame, canvas ni WebGL.' };

// ---------- 3) keyboard focus (1440): Tab x10 ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  try {
    await gotoSettled(page);
    const steps = [];
    for (let i = 1; i <= 10; i++) {
      await page.keyboard.press('Tab');
      await page.waitForTimeout(120);
      const info = await page.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body || el === document.documentElement) return { body: true };
        const cs = getComputedStyle(el), r = el.getBoundingClientRect();
        const outline = cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0;
        const shadow = cs.boxShadow && cs.boxShadow !== 'none';
        return {
          el: `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : ''}`,
          texto: (el.getAttribute('aria-label') || el.innerText || el.getAttribute('alt') || '').trim().slice(0, 40),
          indicador: outline || !!shadow, outline: outline ? `${cs.outlineStyle} ${cs.outlineWidth}` : null,
          visible: r.width > 0 && r.height > 0 && r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth,
          rect: { x: r.x, y: r.y, w: r.width, h: r.height },
        };
      });
      const file = join('capturas', `foco-${String(i).padStart(2, '0')}.png`);
      const clip = info.rect && info.visible ? (() => {
        const pad = 40, x = Math.max(0, info.rect.x - pad), y = Math.max(0, info.rect.y - pad);
        return { x, y, width: Math.min(1440 - x, info.rect.w + pad * 2), height: Math.min(900 - y, info.rect.h + pad * 2) };
      })() : null;
      await page.screenshot({ path: join(outDir, file), ...(clip && clip.width > 0 && clip.height > 0 ? { clip } : {}) });
      const { rect, ...rest } = info;
      steps.push({ n: i, captura: file, ...rest });
    }
    const focusable = steps.filter(s => !s.body);
    summary.foco = {
      pasos: steps, elementosEnfocados: focusable.length,
      sinIndicador: focusable.filter(s => !s.indicador).length,
      ocultos: focusable.filter(s => !s.visible).length,
      sinFoco: steps.filter(s => s.body).length,
      nota: 'Heuristica: mira outline y box-shadow computados; un cambio de color/borde/fondo no se detecta. Revisa las capturas foco-NN.png.',
    };
  } catch (e) { summary.foco = { error: String(e.message).split('\n')[0] }; }
  await ctx.close();
}
await browser.close();

// ---------- findings ----------
const av = summary.avisos;
const d = summary.dom;
if (loadFailed) av.push('GRAVE: la pagina no cargo en al menos un viewport.');
if (d) {
  if (d.zoomBloqueado) av.push('GRAVE: viewport bloquea el zoom.');
  if (d.h1 !== 1) av.push(`h1 en el DOM renderizado: ${d.h1} (deberia ser 1).`);
  if (!d.lang) av.push('GRAVE: <html> sin lang.');
  if (d.imgSinAlt) av.push(`GRAVE: ${d.imgSinAlt} <img> sin alt en el DOM renderizado.`);
  if (d.botonesFalsos) av.push(`GRAVE: ${d.botonesFalsos} elementos tipo boton sin tabindex.`);
  if (d.canvas && d.textoVisibleChars < 200) av.push('Hay <canvas> y casi no hay texto en el DOM: el copy podria vivir solo en WebGL (necesita capa DOM espejo).');
}
for (const [w, v] of Object.entries(summary.viewports)) if (v.desbordamientoHorizontal) av.push(`Desbordamiento horizontal a ${w}px.`);
if (summary.consola?.errores.length) av.push(`${summary.consola.errores.length} errores de consola.`);
if (summary.consola?.http.length) av.push(`${summary.consola.http.length} respuestas HTTP >= 400.`);
if (/NO RESPETA|DUDOSO/.test(verdict)) av.push(`reduced-motion: ${verdict}`);
if (summary.foco && !summary.foco.error) {
  if (summary.foco.sinIndicador) av.push(`Foco: ${summary.foco.sinIndicador} de ${summary.foco.elementosEnfocados} elementos enfocados sin outline/box-shadow detectable.`);
  if (summary.foco.sinFoco >= 5) av.push('Foco: el teclado no llega a elementos enfocables en 5 o mas pulsaciones de Tab.');
}
let overBudget = false;
if (summary.peso) {
  if (budgetMb != null && summary.peso.pesoKB / 1024 > budgetMb) { av.push(`GRAVE: peso ${(summary.peso.pesoKB / 1024).toFixed(2)} MB supera el presupuesto de ${budgetMb} MB.`); overBudget = true; }
  if (budgetReq != null && summary.peso.requests > budgetReq) { av.push(`GRAVE: ${summary.peso.requests} requests superan el presupuesto de ${budgetReq}.`); overBudget = true; }
}
writeFileSync(join(outDir, 'resumen.json'), JSON.stringify(summary, null, 2));

// ---------- readable output ----------
console.log(`Auditoria de navegador: ${url}\nNavegador: ${browserLabel}\nSalida: ${outDir}\n`);
for (const [w, v] of Object.entries(summary.viewports)) {
  console.log(v.error ? `  ${w}px: ERROR ${v.error}` : `  ${w}px: ${v.requests} requests, ${v.pesoKB} KB, errores consola ${v.erroresConsola}${v.desbordamientoHorizontal ? ', DESBORDA en horizontal' : ''}`);
}
if (summary.peso) console.log('\nPeso a 1440px por tipo (KB): ' + Object.entries(summary.peso.porTipoKB).map(([k, v]) => `${k} ${v.kb} (${v.requests})`).join(' | '));
console.log(`\nReduced-motion: animaciones activas normal=${normal.running ?? '?'} (infinitas ${normal.infinite ?? '?'}) -> reducido=${reduced.running ?? '?'} (infinitas ${reduced.infinite ?? '?'})\n  Veredicto: ${verdict}`);
if (summary.foco && !summary.foco.error) console.log(`\nFoco (Tab x10): ${summary.foco.elementosEnfocados} elementos, ${summary.foco.sinIndicador} sin indicador detectable, ${summary.foco.sinFoco} pulsaciones sin foco.`);
console.log('\nHallazgos:' + (av.length ? '\n' + av.map(x => '  - ' + x).join('\n') : ' ninguno automatico'));
console.log(`\nResumen JSON: ${join(outDir, 'resumen.json')}\nNota: Core Web Vitals no se miden aqui; WebGL con GPU debil puede no reflejar la experiencia real.`);
// Same rule as revisar-estatico: severe findings (GRAVE, reduced-motion not respected) make the exit code 1.
const severe = av.some(x => /^GRAVE|^reduced-motion: NO RESPETA/.test(x));
process.exit(loadFailed || overBudget || severe ? 1 : 0);
