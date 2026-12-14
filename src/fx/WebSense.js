import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenisInstance = null;
let tickerFn = null;

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function initSmoothScroll() {
  if (typeof window === "undefined") return null;
  if (prefersReducedMotion()) return null;

  if (!lenisInstance) {
    lenisInstance = new Lenis({ smoothWheel: true });
    lenisInstance.on("scroll", ScrollTrigger.update);
    tickerFn = (t) => {
      if (!document.hidden) {
        lenisInstance?.raf(t * 1000);
      }
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);
  }
  return lenisInstance;
}

export function scrollToTarget(target, options = {}) {
  const reduced = prefersReducedMotion();
  if (lenisInstance && !reduced) {
    lenisInstance.scrollTo(target, { duration: 1.2, ...options });
    return;
  }
  const el = typeof target === "string" ? document.querySelector(target) : target;
  if (el && typeof el.scrollIntoView === "function") {
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  } else if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: reduced ? "auto" : "smooth" });
  }
}

export function lockScroll() {
  lenisInstance?.stop();
  document.documentElement.classList.add("scroll-locked");
}

export function unlockScroll() {
  document.documentElement.classList.remove("scroll-locked");
  lenisInstance?.start();
}

export function destroySmoothScroll() {
  if (tickerFn) {
    gsap.ticker.remove(tickerFn);
    tickerFn = null;
  }
  lenisInstance?.destroy();
  lenisInstance = null;
}

export function createSpringState(initial = 0) {
  return { value: initial, velocity: 0, target: initial, resting: true };
}

export function stepSpring(state, target, tension, friction, dtMs, precision = 0.005) {
  const clampedDt = Math.min(Math.max(dtMs, 0), 64);
  state.target = target;
  const steps = Math.max(1, Math.round(clampedDt));
  const stepSec = clampedDt / steps / 1000;
  let { value, velocity } = state;
  for (let i = 0; i < steps; i += 1) {
    const accel = -tension * (value - target) - friction * velocity;
    velocity += accel * stepSec;
    value += velocity * stepSec;
  }
  if (Math.abs(velocity) < precision && Math.abs(target - value) < precision) {
    value = target;
    velocity = 0;
    state.resting = true;
  } else {
    state.resting = false;
  }
  state.value = value;
  state.velocity = velocity;
  return value;
}
