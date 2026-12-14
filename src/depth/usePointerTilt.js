import { useEffect, useRef } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "../fx/WebSense.js";

/**
 * Smoothed damped-lerp pointer tracker for 2.5D stages and layers.
 * Reads pointer coords without triggering React re-renders; falls back
 * to a slow automatic sinusoidal sway on touch devices.
 */
export function usePointerTilt({ maxDeg = 8, active = true } = {}) {
  const stateRef = useRef({
    targetX: 0,
    targetY: 0,
    x: 0,
    y: 0,
    rotX: 0,
    rotY: 0,
    maxDeg,
    isCoarse: false,
  });

  useEffect(() => {
    const s = stateRef.current;
    s.maxDeg = maxDeg;

    if (!active || prefersReducedMotion()) {
      s.x = 0;
      s.y = 0;
      s.rotX = 0;
      s.rotY = 0;
      return undefined;
    }

    const mq = window.matchMedia("(hover: none) and (pointer: coarse)");
    const updateCoarse = () => {
      s.isCoarse = mq.matches;
    };
    updateCoarse();
    mq.addEventListener("change", updateCoarse);

    const onMove = (e) => {
      if (s.isCoarse) return;
      s.targetX = (e.clientX / (window.innerWidth || 1)) * 2 - 1;
      s.targetY = (e.clientY / (window.innerHeight || 1)) * 2 - 1;
    };
    const onLeave = () => {
      s.targetX = 0;
      s.targetY = 0;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave, { passive: true });

    const start = performance.now();
    const tick = () => {
      if (document.hidden) return;
      if (s.isCoarse) {
        const t = (performance.now() - start) / 1000;
        s.targetX = Math.sin(t * 0.55) * 0.45;
        s.targetY = Math.cos(t * 0.42) * 0.35;
      }
      const ease = 0.085;
      s.x += (s.targetX - s.x) * ease;
      s.y += (s.targetY - s.y) * ease;
      s.rotY = s.x * maxDeg;
      s.rotX = -s.y * maxDeg;
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      mq.removeEventListener("change", updateCoarse);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [maxDeg, active]);

  return stateRef;
}
