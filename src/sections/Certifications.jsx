import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiAward } from "react-icons/fi";
import { vinu } from "../data/vinu.js";
import { prefersReducedMotion } from "../fx/WebSense.js";
import SectionHeading from "../components/SectionHeading.jsx";
import TiltCard from "../components/TiltCard.jsx";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function HangingCertCard({ cert, index }) {
  const swayRef = useRef(null);
  const [shine, setShine] = useState({ x: 50, y: 50, active: false });

  useGSAP(
    () => {
      if (prefersReducedMotion() || !swayRef.current) return;
      gsap.to(swayRef.current, {
        rotation: index % 2 === 0 ? 2 : -2,
        duration: 2.5 + index * 0.25,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        transformOrigin: "top center",
      });
    },
    { scope: swayRef, dependencies: [index] },
  );

  const handleMove = (e) => {
    const coarse = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    if (coarse || prefersReducedMotion()) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setShine({
      x: ((e.clientX - rect.left) / (rect.width || 1)) * 100,
      y: ((e.clientY - rect.top) / (rect.height || 1)) * 100,
      active: true,
    });
  };

  return (
    <div ref={swayRef} className="flex flex-col items-center h-full">
      {/* Hanging silk thread */}
      <div
        aria-hidden="true"
        className="w-[1px] h-10"
        style={{
          background: "linear-gradient(to bottom, rgba(238,241,255,0.4), var(--red))",
        }}
      />

      <TiltCard
        maxTilt={8}
        onMouseMove={handleMove}
        onMouseLeave={() => setShine((s) => ({ ...s, active: false }))}
        className="w-full h-full p-6 flex flex-col justify-between overflow-hidden"
      >
        {/* Holographic sheen on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[20px] transition-opacity duration-200"
          style={{
            opacity: shine.active ? 0.22 : 0,
            background: `radial-gradient(240px circle at ${shine.x}% ${shine.y}%, rgba(229, 32, 44, 0.7), rgba(36, 87, 255, 0.65) 55%, transparent 80%)`,
          }}
        />

        <div
          className="relative z-10 h-full flex flex-col justify-between gap-6"
          style={{ transform: "translateZ(20px)" }}
        >
          <div className="flex items-center justify-between">
            <span
              className="text-xs uppercase tracking-[0.2em] font-semibold"
              style={{ color: "var(--muted)" }}
            >
              0{index + 1}
            </span>
            <FiAward size={20} style={{ color: "var(--red-text)" }} aria-hidden="true" />
          </div>

          <h3
            className="uppercase font-bold text-xl sm:text-2xl"
            style={{
              fontFamily: "var(--font-display)",
              lineHeight: 1.08,
              color: "var(--silk)",
            }}
          >
            {cert.title}
          </h3>

          <div className="pt-4 border-t border-white/10">
            <p className="text-xs uppercase tracking-wider font-medium" style={{ color: "var(--red-text)" }}>
              {cert.issuer}
            </p>
          </div>
        </div>
      </TiltCard>
    </div>
  );
}

export default function Certifications() {
  const sectionRef = useRef(null);
  const slotRefs = useRef([]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(slotRefs.current.filter(Boolean), {
        opacity: 0,
        y: 40,
        rotateX: 10,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="certificates"
      ref={sectionRef}
      className="py-[80px] lg:py-[140px] px-5 sm:px-8"
      style={{ background: "var(--bg)" }}
    >
      <div className="max-w-[1200px] mx-auto">
        <SectionHeading title="Verified" accentWord="Certifications" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 perspective-1200">
          {vinu.certifications.map((cert, idx) => (
            <div
              key={cert.title}
              ref={(el) => {
                slotRefs.current[idx] = el;
              }}
              className="h-full preserve-3d"
            >
              <HangingCertCard cert={cert} index={idx} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
