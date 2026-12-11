/**
 * motion-pref.js - single source of truth for "should this site move?".
 *
 * Original pattern (bloque-stack-y-arranque). Zero dependencies, ES module.
 *
 * What it does
 *  - Reads the OS setting (prefers-reduced-motion) and a persistent user toggle
 *    (localStorage). The explicit user choice wins over the OS setting.
 *  - Mirrors the state on <html>: class "reduced-motion" and attribute
 *    data-reduced-motion="true|false". CSS and JS both hang from it.
 *  - Dispatches a "motionchange" CustomEvent on window ({ detail: { reduced } }).
 *  - Wires any <button data-motion-toggle> (aria-pressed kept in sync).
 *
 * How libraries should consult it
 *  - Lenis: do not instantiate when state.reduced (native scroll).
 *  - GSAP: duration 0 / set() final state, or gsap.globalTimeline.timeScale(100).
 *  - Canvas: render one static frame. Video: pause().
 */
const KEY = 'motion-reduced';           // '1' = reduced, '0' = full motion, absent = follow OS
const root = document.documentElement;
const mq = window.matchMedia('(prefers-reduced-motion: reduce)');

const readStored = () => {
  try { return localStorage.getItem(KEY); } catch { return null; }
};
const writeStored = (v) => {
  try { localStorage.setItem(KEY, v ? '1' : '0'); } catch { /* private mode: ignore */ }
};

const stored = readStored();
export const state = { reduced: stored === null ? mq.matches : stored === '1' };

const listeners = new Set();

/** Subscribe to changes. Returns an unsubscribe function. */
export const onMotionChange = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

function apply(reduced) {
  state.reduced = reduced;
  root.classList.toggle('reduced-motion', reduced);
  root.dataset.reducedMotion = String(reduced);
  document.querySelectorAll('[data-motion-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(reduced));
  });
  listeners.forEach((fn) => fn(reduced));
  window.dispatchEvent(new CustomEvent('motionchange', { detail: { reduced } }));
}

/** Explicit user choice (persisted). */
export function setReduced(reduced) {
  writeStored(reduced);
  apply(reduced);
}

// OS setting changes only matter while the user has not chosen explicitly.
mq.addEventListener('change', (e) => {
  if (readStored() === null) apply(e.matches);
});

// Event delegation: works for toggles added later (router swaps, etc.).
document.addEventListener('click', (e) => {
  const btn = e.target instanceof Element ? e.target.closest('[data-motion-toggle]') : null;
  if (btn) setReduced(!state.reduced);
});

// Apply the initial state. Import this module as early as possible (ideally
// from an inline/blocking script) to avoid a flash of motion.
apply(state.reduced);
