// scroll.js - Lenis driven by the GSAP ticker (ONE clock), off when motion is reduced.
import Lenis from 'lenis';
import gsap from 'gsap';
import { state, onMotionChange } from './motion-pref.js';

let lenis = null;
let tick = null;

function start() {
  if (state.reduced || lenis) return;                 // reduced: native scroll
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true, syncTouch: false });
  tick = (time) => lenis.raf(time * 1000);            // gsap time is in seconds
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);                        // do not "catch up" after a stall
}

function stop() {
  if (!lenis) return;
  gsap.ticker.remove(tick);
  lenis.destroy();
  lenis = null;
  tick = null;
}

export function initScroll() {
  start();
  onMotionChange((reduced) => (reduced ? stop() : start()));
}

export const getLenis = () => lenis;
