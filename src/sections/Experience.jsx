import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { vinu } from "../data/vinu.js";
import { prefersReducedMotion } from "../fx/WebSense.js";
import SectionHeading from "../components/SectionHeading.jsx";
import TiltCard from "../components/TiltCard.jsx";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Experience() {
  const sectionRef = useRef(null);
  const trailRef = useRef(null);
  const threadFillRef = useRef(null);
  const crawlerRef = useRef(null);
  const cardRefs = useRef([]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        if (threadFillRef.current) threadFillRef.current.style.height = "100%";
        if (crawlerRef.current) crawlerRef.current.style.top = "100%";
        return;
      }

      if (trailRef.current && threadFillRef.current && crawlerRef.current) {
        ScrollTrigger.create({
          trigger: trailRef.current,
          start: "top center",
          end: "bottom center",
          scrub: true,
          onUpdate: (self) => {
            const pct = (self.progress * 100).toFixed(2);
            if (threadFillRef.current) threadFillRef.current.style.height = `${pct}%`;
            if (crawlerRef.current) crawlerRef.current.style.top = `${pct}%`;
          },
        });
      }

      cardRefs.current.filter(Boolean).forEach((cardEl, idx) => {
        const isLeft = idx % 2 === 0;
        gsap.from(cardEl, {
          opacity: 0,
          y: 40,
          x: isLeft ? 28 : -28,
          rotateX: 8,
          rotateY: isLeft ? -10 : 10,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: cardEl,
            start: "top 80%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-[80px] lg:py-[140px] px-5 sm:px-8"
      style={{ background: "var(--surface)" }}
    >
      <div className="max-w-[1200px] mx-auto">
        <SectionHeading title="Internships &" accentWord="Experience" />

        <div ref={trailRef} className="relative pl-8 md:pl-0">
          {/* Glowing vertical silk thread (left on mobile, centred on desktop) */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 md:left-1/2 top-0 bottom-0 md:-translate-x-1/2 w-[2px]"
            style={{ background: "rgba(255, 255, 255, 0.12)" }}
          >
            <div
              ref={threadFillRef}
              className="absolute top-0 left-0 right-0"
              style={{
                height: "0%",
                background: "linear-gradient(to bottom, var(--red) 0%, var(--blue) 100%)",
                boxShadow: "0 0 12px rgba(229, 32, 44, 0.55)",
              }}
            />

            {/* Small spider descending head-down */}
            <div
              ref={crawlerRef}
              style={{
                position: "absolute",
                left: "50%",
                top: "0%",
                width: "24px",
                height: "24px",
                transform: "translate(-50%, -50%)",
              }}
            >
              <svg
                viewBox="0 0 32 32"
                className="w-full h-full drop-shadow-[0_0_8px_rgba(229,32,44,0.8)]"
                style={{ transform: "rotate(180deg)" }}
              >
                <ellipse
                  cx="16"
                  cy="18"
                  rx="4.2"
                  ry="6"
                  fill="var(--red)"
                  stroke="var(--silk)"
                  strokeWidth="1.2"
                />
                <circle
                  cx="16"
                  cy="10"
                  r="2.8"
                  fill="var(--red)"
                  stroke="var(--silk)"
                  strokeWidth="1.2"
                />
                <path
                  d="M12 13L5 7M11.5 16L3.5 15M11.5 19L4 23M12 22L7 28M20 13L27 7M20.5 16L28.5 15M20.5 19L28 23M20 22L25 28"
                  stroke="var(--silk)"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          <div className="space-y-12 lg:space-y-16">
            {vinu.experience.map((exp, idx) => {
              const isLeft = idx % 2 === 0;
              const isCurrent = exp.period === "Currently Working";

              return (
                <div
                  key={exp.company}
                  className="relative grid grid-cols-1 md:grid-cols-12 items-start"
                >
                  {/* Node marker on silk thread */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[27px] md:left-1/2 top-8 md:-translate-x-1/2 w-3 h-3 rounded-full border-2"
                    style={{
                      borderColor: "var(--silk)",
                      background: isCurrent ? "var(--red)" : "var(--surface)",
                      boxShadow: isCurrent ? "0 0 14px var(--red)" : "none",
                    }}
                  />

                  <div
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    className={`md:col-span-5 perspective-1200 ${
                      isLeft ? "md:col-start-1 md:pr-8" : "md:col-start-8 md:pl-8"
                    }`}
                  >
                    <TiltCard maxTilt={6} className="p-6 sm:p-8">
                      <div style={{ transform: "translateZ(20px)" }}>
                        <div className="mb-4">
                          <span
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs uppercase tracking-wider font-semibold border"
                            style={{
                              background: isCurrent
                                ? "rgba(229, 32, 44, 0.16)"
                                : "rgba(255, 255, 255, 0.04)",
                              borderColor: isCurrent
                                ? "rgba(229, 32, 44, 0.55)"
                                : "rgba(255, 255, 255, 0.12)",
                              color: isCurrent ? "var(--red-text)" : "var(--muted)",
                            }}
                          >
                            {isCurrent && (
                              <span
                                className="relative flex h-2 w-2"
                                aria-hidden="true"
                              >
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--red)] opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--red)]" />
                              </span>
                            )}
                            <span>{exp.period}</span>
                          </span>
                        </div>

                        <h3
                          className="uppercase font-bold text-2xl sm:text-3xl"
                          style={{
                            fontFamily: "var(--font-display)",
                            lineHeight: 1.02,
                            color: "var(--silk)",
                          }}
                        >
                          {exp.role}
                        </h3>

                        <p
                          className="mt-1.5 text-sm font-medium"
                          style={{ color: "var(--red-text)" }}
                        >
                          {exp.company}
                        </p>

                        <ul
                          className="mt-5 space-y-2.5 text-sm leading-relaxed"
                          style={{ color: "var(--muted)" }}
                        >
                          {exp.bullets.map((bullet, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                                style={{ background: "var(--red)" }}
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </TiltCard>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
