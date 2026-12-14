import { useEffect, useMemo, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { FiArrowDown, FiDownload, FiLinkedin, FiMail, FiPhone } from "react-icons/fi";
import { ASSETS } from "../data/assets.js";
import { vinu } from "../data/vinu.js";
import { usePointerTilt } from "../depth/usePointerTilt.js";
import SpiderWebBackground from "../fx/SpiderWebBackground.jsx";
import { prefersReducedMotion, scrollToTarget } from "../fx/WebSense.js";
import SectionHeading from "../components/SectionHeading.jsx";

gsap.registerPlugin(useGSAP);

export default function Intro({ entered }) {
  const sectionRef = useRef(null);
  const heroGroupRef = useRef(null);
  const h1ExtrudeRef = useRef(null);
  const letterRefs = useRef([]);
  const fadeRefs = useRef([]);
  const tiltRef = usePointerTilt({ maxDeg: 6, active: true });

  const nameChars = useMemo(() => Array.from(vinu.name), []);

  // Subtle 3D cursor-driven red/blue extrusion on "VINU V" (no React inline transform conflict)
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const tick = () => {
      if (document.hidden || !h1ExtrudeRef.current) return;
      const t = tiltRef.current;
      const dx = (t.x * 5.5).toFixed(2);
      const dy = (t.y * 4.5).toFixed(2);
      h1ExtrudeRef.current.style.textShadow = [
        `${dx}px ${dy}px 0 rgba(229, 32, 44, 0.72)`,
        `${(-dx).toFixed(2)}px ${(-dy).toFixed(2)}px 0 rgba(36, 87, 255, 0.72)`,
        "0 18px 45px rgba(0, 0, 0, 0.75)",
      ].join(", ");
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [tiltRef]);

  // Entrance: letters rise from depth (translateZ + blur to sharp, 40ms stagger), then the rest fades up
  useGSAP(
    () => {
      if (!entered || prefersReducedMotion()) return;
      const letters = letterRefs.current.filter(Boolean);
      const rests = fadeRefs.current.filter(Boolean);

      const tl = gsap.timeline();
      if (letters.length) {
        tl.from(letters, {
          opacity: 0,
          z: -180,
          y: 28,
          filter: "blur(10px)",
          duration: 0.75,
          stagger: 0.04,
          ease: "power3.out",
          clearProps: "filter,transform",
        });
      }
      if (rests.length) {
        tl.from(
          rests,
          {
            opacity: 0,
            y: 24,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.26,
        );
      }
    },
    { scope: heroGroupRef, dependencies: [entered] },
  );

  return (
    <section
      id="intro"
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ background: "var(--bg)" }}
    >
      {/* Full-viewport interactive WebGL2 spider-web canvas behind Hero */}
      <div className="relative min-h-[100svh] flex flex-col items-center justify-center px-5 sm:px-8 pt-28 pb-16">
        <SpiderWebBackground className="absolute inset-0 h-full w-full" />

        {/* Fade bottom 20% cleanly into #05060f */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[24%]"
          style={{
            background: "linear-gradient(to bottom, transparent 0%, #05060f 85%)",
          }}
        />

        {/* Centered single-column hero content */}
        <div
          ref={heroGroupRef}
          className="relative z-10 max-w-[1200px] w-full mx-auto flex flex-col items-center text-center"
        >
          {/* 1. Hero Spider Emblem */}
          <div
            ref={(el) => {
              fadeRefs.current[0] = el;
            }}
            className="mb-4"
          >
            <img
              src={ASSETS.heroEmblem}
              alt=""
              aria-hidden="true"
              className="w-16 h-16 sm:w-20 sm:h-20 object-contain select-none"
              style={{
                filter: "drop-shadow(0 0 18px rgba(229, 32, 44, 0.38))",
              }}
            />
          </div>

          {/* 2. Giant extruded centered H1 "VINU V" */}
          <div className="perspective-1200">
            <h1
              ref={h1ExtrudeRef}
              className="uppercase font-bold preserve-3d select-none"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(80px, 14vw, 200px)",
                lineHeight: 0.9,
                letterSpacing: "-0.02em",
                color: "var(--silk)",
                textShadow:
                  "3px 3px 0 rgba(229, 32, 44, 0.65), -3px -3px 0 rgba(36, 87, 255, 0.65)",
              }}
            >
              <span className="sr-only-text">{vinu.name}</span>
              {nameChars.map((ch, i) => (
                <span
                  key={`${i}-${ch}`}
                  ref={(el) => {
                    letterRefs.current[i] = el;
                  }}
                  aria-hidden="true"
                  className="inline-block"
                  style={{ whiteSpace: ch === " " ? "pre" : undefined }}
                >
                  {ch === " " ? "\u00A0" : ch}
                </span>
              ))}
            </h1>
          </div>

          {/* 3. Letter-spaced centered subtitle */}
          <p
            ref={(el) => {
              fadeRefs.current[1] = el;
            }}
            className="mt-5 text-sm sm:text-lg md:text-xl uppercase tracking-[0.22em] font-medium"
            style={{ color: "var(--silk)" }}
          >
            {vinu.titleLine}
          </p>

          {/* 4. Contacts in one centered row */}
          <ul
            ref={(el) => {
              fadeRefs.current[2] = el;
            }}
            className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-xs sm:text-sm"
            style={{ color: "var(--muted)" }}
          >
            <li>
              <a
                href={`tel:${vinu.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 hover:text-[var(--silk)] transition-colors"
              >
                <FiPhone style={{ color: "var(--red-text)" }} aria-hidden="true" />
                <span>{vinu.phone}</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${vinu.email}`}
                className="inline-flex items-center gap-2 hover:text-[var(--silk)] transition-colors"
              >
                <FiMail style={{ color: "var(--red-text)" }} aria-hidden="true" />
                <span>{vinu.email}</span>
              </a>
            </li>
            <li>
              <a
                href={vinu.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[var(--silk)] transition-colors"
              >
                <FiLinkedin style={{ color: "var(--red-text)" }} aria-hidden="true" />
                <span>{vinu.linkedin}</span>
              </a>
            </li>
          </ul>

          {/* 5. Buttons: View Projects (solid red) + Download Resume (glass) */}
          <div
            ref={(el) => {
              fadeRefs.current[3] = el;
            }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollToTarget("#projects", { duration: 1.15 })}
              className="px-7 py-3.5 rounded-full text-xs sm:text-sm uppercase tracking-[0.14em] font-semibold transition-all hover:scale-[1.03]"
              style={{
                background: "var(--red)",
                color: "var(--silk)",
                boxShadow: "0 0 28px rgba(229, 32, 44, 0.4)",
              }}
            >
              View Projects
            </button>

            <a
              href={ASSETS.resumePdf}
              download="Vinu_V_Resume.pdf"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs sm:text-sm uppercase tracking-[0.14em] font-semibold border border-white/15 hover:border-white/35 transition-all"
              style={{
                background: "var(--glass-bg)",
                backdropFilter: "blur(14px)",
                WebkitBackdropFilter: "blur(14px)",
                color: "var(--silk)",
              }}
            >
              <span>Download Resume</span>
              <FiDownload size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 6. Hanging thread scroll cue */}
        <a
          href="#career-objective"
          onClick={(e) => {
            e.preventDefault();
            scrollToTarget("#career-objective", { duration: 1 });
          }}
          className="relative z-10 mt-14 flex flex-col items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[var(--muted)] hover:text-[var(--silk)] transition-colors"
          aria-label="Scroll to Career Objective"
        >
          <span className="w-[1px] h-10 bg-gradient-to-b from-white/40 via-[var(--red)] to-[var(--blue)]" />
          <FiArrowDown className="scroll-cue-drop" size={14} aria-hidden="true" />
        </a>
      </div>

      {/* Career Objective block directly below inside Hero section (max-w 820px, centered) */}
      <div
        id="career-objective"
        className="max-w-[820px] mx-auto px-5 sm:px-8 pt-10 pb-[80px] lg:pb-[140px] text-center"
      >
        <SectionHeading title="Career" accentWord="Objective" />
        <p
          className="text-base sm:text-lg md:text-xl leading-relaxed font-normal"
          style={{ color: "var(--muted)" }}
        >
          {vinu.careerObjective}
        </p>
      </div>
    </section>
  );
}
