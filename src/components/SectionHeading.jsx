import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../fx/WebSense.js";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Large centred section heading with a web-strand SVG underline drawn in on scroll.
 * Content stays visible if JS/animation never runs (animated via gsap.from).
 */
export default function SectionHeading({ title, accentWord, eyebrow }) {
  const wrapRef = useRef(null);
  const titleRef = useRef(null);
  const pathRef = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      if (titleRef.current) {
        gsap.from(titleRef.current, {
          opacity: 0,
          y: 40,
          rotateX: 12,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 80%",
            once: true,
          },
        });
      }
      if (pathRef.current) {
        const len = pathRef.current.getTotalLength?.() || 180;
        gsap.fromTo(
          pathRef.current,
          { strokeDasharray: len, strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            duration: 0.85,
            delay: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top 80%",
              once: true,
            },
          },
        );
      }
    },
    { scope: wrapRef },
  );

  return (
    <div
      ref={wrapRef}
      className="text-center mb-14 lg:mb-20 perspective-1200"
    >
      {eyebrow && (
        <p
          className="text-xs uppercase tracking-[0.26em] font-medium mb-3"
          style={{ color: "var(--red-text)" }}
        >
          {eyebrow}
        </p>
      )}
      <h2
        ref={titleRef}
        className="uppercase font-bold tracking-tight"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(40px, 5.4vw, 68px)",
          lineHeight: 0.95,
          color: "var(--silk)",
        }}
      >
        {title}{" "}
        {accentWord && (
          <span style={{ color: "var(--red)" }}>{accentWord}</span>
        )}
      </h2>

      {/* Short web strand underline drawn on scroll */}
      <svg
        viewBox="0 0 180 18"
        className="mx-auto mt-4 w-44 h-4 overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="heading-silk-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#e5202c" />
            <stop offset="50%" stopColor="#eef1ff" />
            <stop offset="100%" stopColor="#2457ff" />
          </linearGradient>
        </defs>
        <path
          ref={pathRef}
          d="M4 7 Q45 14 90 7 T176 7"
          fill="none"
          stroke="url(#heading-silk-grad)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
