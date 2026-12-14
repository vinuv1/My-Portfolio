import { useMemo, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { vinu } from "../data/vinu.js";
import { prefersReducedMotion } from "../fx/WebSense.js";
import SectionHeading from "../components/SectionHeading.jsx";
import TiltCard from "../components/TiltCard.jsx";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function WebRadialRing({ percent, targetNumber, suffix, triggerEl }) {
  const circleRef = useRef(null);
  const [displayVal, setDisplayVal] = useState(targetNumber);

  const radius = 44;
  const circumference = 2 * Math.PI * radius;

  useGSAP(
    () => {
      if (!circleRef.current || prefersReducedMotion()) return;

      gsap.fromTo(
        circleRef.current,
        { strokeDashoffset: circumference },
        {
          strokeDashoffset: circumference * (1 - percent / 100),
          duration: 1.25,
          ease: "power3.out",
          scrollTrigger: {
            trigger: triggerEl.current,
            start: "top 80%",
            once: true,
          },
        },
      );

      const obj = { val: 0 };
      gsap.to(obj, {
        val: targetNumber,
        duration: 1.2,
        ease: "power2.out",
        onUpdate: () => {
          setDisplayVal(
            Number.isInteger(targetNumber)
              ? Math.round(obj.val)
              : Number(obj.val.toFixed(1)),
          );
        },
        scrollTrigger: {
          trigger: triggerEl.current,
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: triggerEl, dependencies: [circumference, percent, targetNumber] },
  );

  return (
    <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
      <svg viewBox="0 0 110 110" className="w-full h-full -rotate-90" aria-hidden="true">
        <defs>
          <linearGradient id="edu-ring-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e5202c" />
            <stop offset="100%" stopColor="#2457ff" />
          </linearGradient>
        </defs>
        {/* Subtle web spokes & octagon capture rings behind gauge */}
        <g stroke="rgba(238, 241, 255, 0.14)" strokeWidth="1" fill="none">
          <line x1="55" y1="7" x2="55" y2="103" />
          <line x1="7" y1="55" x2="103" y2="55" />
          <line x1="21" y1="21" x2="89" y2="89" />
          <line x1="89" y1="21" x2="21" y2="89" />
          <circle cx="55" cy="55" r="26" />
        </g>
        <circle
          cx="55"
          cy="55"
          r={radius}
          fill="none"
          stroke="rgba(238, 241, 255, 0.14)"
          strokeWidth="6"
          strokeDasharray="5 4"
        />
        <circle
          ref={circleRef}
          cx="55"
          cy="55"
          r={radius}
          fill="none"
          stroke="url(#edu-ring-grad)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - percent / 100)}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span
          className="font-bold text-xl leading-none"
          style={{ fontFamily: "var(--font-display)", color: "var(--silk)" }}
        >
          {displayVal}
          {suffix}
        </span>
      </div>
    </div>
  );
}

export default function Education() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  // Exact order of Section 8 (B.E. first at 76%, then 2nd PUC at 81%)
  const items = useMemo(
    () => [
      {
        ...vinu.education[0],
        percent: 76,
        targetNumber: 7.6,
        suffix: " / 10",
      },
      {
        ...vinu.education[1],
        percent: 81,
        targetNumber: 81,
        suffix: "%",
      },
    ],
    [],
  );

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(cardRefs.current.filter(Boolean), {
        opacity: 0,
        y: 40,
        rotateX: 10,
        duration: 0.8,
        stagger: 0.14,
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
      id="education"
      ref={sectionRef}
      className="py-[80px] lg:py-[140px] px-5 sm:px-8"
      style={{ background: "var(--surface)" }}
    >
      <div className="max-w-[1200px] mx-auto">
        <SectionHeading title="Academic" accentWord="Education" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 perspective-1200">
          {items.map((edu, idx) => (
            <div
              key={edu.degree}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="h-full preserve-3d"
            >
              <TiltCard maxTilt={6} className="h-full p-6 sm:p-8">
                <article
                  className="h-full flex flex-col justify-between gap-6"
                  style={{ transform: "translateZ(20px)" }}
                >
                  <div className="flex flex-col sm:flex-row items-start justify-between gap-6">
                    <div>
                      <p
                        className="text-xs uppercase tracking-[0.2em] font-semibold mb-3"
                        style={{ color: "var(--red-text)" }}
                      >
                        {edu.period}
                      </p>
                      <h3
                        className="uppercase font-bold text-2xl sm:text-3xl"
                        style={{
                          fontFamily: "var(--font-display)",
                          lineHeight: 1.04,
                          color: "var(--silk)",
                        }}
                      >
                        {edu.degree}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-base" style={{ color: "var(--muted)" }}>
                        {edu.school}
                      </p>
                    </div>

                    <WebRadialRing
                      percent={edu.percent}
                      targetNumber={edu.targetNumber}
                      suffix={edu.suffix}
                      triggerEl={sectionRef}
                    />
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs uppercase tracking-wider">
                    <span style={{ color: "var(--muted)" }}>Score</span>
                    <span className="font-semibold" style={{ color: "var(--silk)" }}>
                      {edu.score}
                    </span>
                  </div>
                </article>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
