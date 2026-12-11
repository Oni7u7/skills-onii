// reveal.js - fade/slide-in for [data-reveal] elements. No ScrollTrigger needed:
// a plain IntersectionObserver is enough for one-shot reveals.
import gsap from 'gsap';
import { state } from './motion-pref.js';

export function initReveal(scope = document) {
  const items = [...scope.querySelectorAll('[data-reveal]')];
  if (!items.length) return;

  const showNow = (el) => gsap.set(el, { opacity: 1, y: 0, clearProps: 'transform' });

  if (state.reduced || !('IntersectionObserver' in window)) {
    items.forEach(showNow);
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      io.unobserve(entry.target);
      if (state.reduced) return showNow(entry.target);
      gsap.to(entry.target, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', clearProps: 'transform' });
    });
  }, { rootMargin: '0px 0px -10% 0px' });

  items.forEach((el) => io.observe(el));
}
