import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { lockScroll, prefersReducedMotion, unlockScroll } from "../fx/WebSense.js";
import SpiderEmblem from "./SpiderEmblem.jsx";

const SESSION_KEY = "vinu_v2_intro";

function buildLoaderWeb() {
  const spokes = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return { x2: 200 + Math.cos(a) * 185, y2: 200 + Math.sin(a) * 185 };
  });
  const rings = [46, 86, 128, 170].map((r) => {
    let d = "";
    for (let i = 0; i < 12; i += 1) {
      const a0 = (i / 12) * Math.PI * 2;
      const a1 = ((i + 1) / 12) * Math.PI * 2;
      const am = (a0 + a1) * 0.5;
      const x0 = 200 + Math.cos(a0) * r;
      const y0 = 200 + Math.sin(a0) * r;
      const xm = 200 + Math.cos(am) * r * 0.91;
      const ym = 200 + Math.sin(am) * r * 0.91;
      const x1 = 200 + Math.cos(a1) * r;
      const y1 = 200 + Math.sin(a1) * r;
      d += i === 0 ? `M${x0.toFixed(1)} ${y0.toFixed(1)}` : "";
      d += `Q${xm.toFixed(1)} ${ym.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
    }
    return d + "Z";
  });
  return { spokes, rings };
}

/**
 * Short 1.8s maximum intro loader:
 * - Draws a radial web outward from centre
 * - Emblem drops down a glowing silk thread
 * - Web expands past the camera to reveal the Hero
 * - Plays once per session; skipped under prefers-reduced-motion; skippable via click/Esc.
 */
export default function Loader({ onHeroReveal, onComplete }) {
  const [done, setDone] = useState(() => {
    if (prefersReducedMotion()) return true;
    try {
      return sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      return false;
    }
  });

  const rootRef = useRef(null);
  const webRef = useRef(null);
  const threadRef = useRef(null);
  const emblemRef = useRef(null);
  const tlRef = useRef(null);

  const web = useMemo(() => buildLoaderWeb(), []);

  const onRevealRef = useRef(onHeroReveal);
  const onCompleteRef = useRef(onComplete);
  onRevealRef.current = onHeroReveal;
  onCompleteRef.current = onComplete;

  const finish = useCallback(() => {
    tlRef.current?.kill();
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    unlockScroll();
    onRevealRef.current?.();
    onCompleteRef.current?.();
    setDone(true);
  }, []);

  useEffect(() => {
    if (done) {
      unlockScroll();
      onRevealRef.current?.();
      onCompleteRef.current?.();
      return undefined;
    }

    lockScroll();

    const safety = setTimeout(finish, 2200);
    const onKeyDown = (e) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKeyDown);

    const tl = gsap.timeline();
    tlRef.current = tl;

    if (webRef.current) {
      const lines = webRef.current.querySelectorAll("line, path");
      gsap.set(lines, { strokeDasharray: 520, strokeDashoffset: 520 });
      tl.to(
        lines,
        {
          strokeDashoffset: 0,
          duration: 0.72,
          stagger: 0.015,
          ease: "power2.out",
        },
        0,
      );
    }

    if (threadRef.current) {
      gsap.set(threadRef.current, { strokeDasharray: 260, strokeDashoffset: 260 });
      tl.to(threadRef.current, { strokeDashoffset: 0, duration: 0.5, ease: "power2.inOut" }, 0.15);
    }

    if (emblemRef.current) {
      tl.fromTo(
        emblemRef.current,
        { y: -150, opacity: 0, scale: 0.75 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.4)" },
        0.18,
      );
    }

    // Expand past camera and reveal hero cleanly inside 1.8s
    if (webRef.current && rootRef.current) {
      tl.to(
        webRef.current,
        { scale: 2.8, opacity: 0, duration: 0.65, ease: "power3.in" },
        0.95,
      );
      tl.to(
        emblemRef.current,
        { scale: 1.5, opacity: 0, duration: 0.45, ease: "power2.in" },
        1.0,
      );
      tl.call(() => onRevealRef.current?.(), null, 1.15);
      tl.to(
        rootRef.current,
        { opacity: 0, duration: 0.4, ease: "power2.out" },
        1.35,
      );
    }

    tl.call(finish, null, 1.78);

    return () => {
      clearTimeout(safety);
      tl.kill();
      window.removeEventListener("keydown", onKeyDown);
      unlockScroll();
    };
  }, [done, finish]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      onClick={finish}
      role="dialog"
      aria-modal="true"
      aria-label="Intro animation"
      className="fixed inset-0 z-[90] flex items-center justify-center cursor-pointer select-none overflow-hidden"
      style={{ background: "var(--bg)" }}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          finish();
        }}
        className="fixed top-5 right-5 z-20 px-4 py-2 rounded-full border border-white/15 bg-white/5 text-xs uppercase tracking-widest text-[var(--muted)] hover:text-[var(--silk)] hover:border-white/35 transition-colors"
      >
        Skip (Esc)
      </button>

      <div className="relative flex items-center justify-center w-[min(88vw,420px)] h-[min(88vw,420px)]">
        <svg
          ref={webRef}
          viewBox="0 0 400 400"
          className="w-full h-full overflow-visible"
          aria-hidden="true"
        >
          {web.spokes.map((sp, i) => (
            <line
              key={i}
              x1="200"
              y1="200"
              x2={sp.x2}
              y2={sp.y2}
              stroke="rgba(223, 230, 255, 0.55)"
              strokeWidth="1.2"
            />
          ))}
          {web.rings.map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              stroke={i % 2 === 0 ? "var(--blue)" : "var(--red)"}
              strokeWidth="1.3"
              strokeOpacity="0.85"
            />
          ))}
          <line
            ref={threadRef}
            x1="200"
            y1="-60"
            x2="200"
            y2="200"
            stroke="var(--silk)"
            strokeWidth="1.5"
          />
        </svg>

        <div ref={emblemRef} className="absolute">
          <SpiderEmblem size={64} withEyes strokeWidth={2.2} />
        </div>
      </div>
    </div>
  );
}
