import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { createSpringState, prefersReducedMotion, stepSpring } from "./WebSense.js";

/**
 * Custom cursor for fine-pointer desktop only:
 * 10px red dot tethered by a fine silk line to a spring-lagged ring.
 */
export default function SpiderCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(mq.matches && !prefersReducedMotion());
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    let visible = false;
    let targetX = -100;
    let targetY = -100;
    let contractUntil = 0;

    const ringX = createSpringState(-100);
    const ringY = createSpringState(-100);
    const scaleSpring = createSpringState(1);

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        ringX.value = targetX;
        ringY.value = targetY;
      }
    };

    const onDown = () => {
      contractUntil = performance.now() + 120;
    };

    const onLeave = () => {
      visible = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("mouseleave", onLeave, { passive: true });

    let lastNow = performance.now();
    const tick = () => {
      if (document.hidden) {
        lastNow = performance.now();
        return;
      }
      const now = performance.now();
      const dt = Math.min(now - lastNow, 64);
      lastNow = now;

      const rx = stepSpring(ringX, targetX, 170, 22, dt, 0.05);
      const ry = stepSpring(ringY, targetY, 170, 22, dt, 0.05);
      const sc = stepSpring(scaleSpring, now < contractUntil ? 0.72 : 1, 220, 22, dt, 0.005);

      if (dotRef.current) {
        dotRef.current.style.opacity = visible ? "1" : "0";
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.opacity = visible ? "0.75" : "0";
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${sc.toFixed(3)})`;
      }
      if (lineRef.current) {
        lineRef.current.style.opacity = visible ? "0.45" : "0";
        lineRef.current.setAttribute("x1", targetX.toFixed(1));
        lineRef.current.setAttribute("y1", targetY.toFixed(1));
        lineRef.current.setAttribute("x2", rx.toFixed(1));
        lineRef.current.setAttribute("y2", ry.toFixed(1));
      }
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 70 }}
      aria-hidden="true"
    >
      <svg className="w-full h-full">
        <line
          ref={lineRef}
          x1="-100"
          y1="-100"
          x2="-100"
          y2="-100"
          stroke="rgba(238, 241, 255, 0.5)"
          strokeWidth="1"
          style={{ opacity: 0 }}
        />
      </svg>

      <div
        ref={dotRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "8px",
          height: "8px",
          borderRadius: "9999px",
          background: "var(--red)",
          boxShadow: "0 0 12px rgba(229, 32, 44, 0.85)",
          opacity: 0,
          willChange: "transform",
        }}
      />

      <div
        ref={ringRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "28px",
          height: "28px",
          borderRadius: "9999px",
          border: "1px solid rgba(238, 241, 255, 0.45)",
          opacity: 0,
          willChange: "transform",
        }}
      />
    </div>
  );
}
