// main.js - boot order: motion-pref -> scroll -> reveals.
// Libraries are resolved by the import map in index.html (pinned versions).
import gsap from 'gsap';
import { state } from './motion-pref.js';
import { initScroll, getLenis } from './scroll.js';
import { initReveal } from './reveal.js';

initScroll();
initReveal();

// Smooth in-page anchors through Lenis when it is active; native otherwise.
document.addEventListener('click', (e) => {
  const link = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
  const lenis = getLenis();
  if (!link || !lenis) return;
  const target = document.querySelector(link.getAttribute('href'));
  if (!target) return;
  e.preventDefault();
  lenis.scrollTo(target, { offset: 0 });
  target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
});

// Debug hook used by the README test; harmless to delete.
window.__starter = {
  gsapVersion: gsap.version,
  get lenisActive() { return !!getLenis(); },
  get reduced() { return state.reduced; },
};
