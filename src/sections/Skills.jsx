import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { vinu } from "../data/vinu.js";
import { prefersReducedMotion } from "../fx/WebSense.js";
import SectionHeading from "../components/SectionHeading.jsx";
import SkillIcon from "../components/SkillIcon.jsx";
import TiltCard from "../components/TiltCard.jsx";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Skills() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const [hoveredPill, setHoveredPill] = useState(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const cards = cardRefs.current.filter(Boolean);
      if (!cards.length) return;

      gsap.from(cards, {
        opacity: 0,
        y: 40,
        z: -120,
        rotateX: 12,
        duration: 0.8,
        stagger: 0.08,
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
      id="skills"
      ref={sectionRef}
      className="py-[80px] lg:py-[140px] px-5 sm:px-8"
      style={{ background: "var(--bg)" }}
    >
      <div className="max-w-[1200px] mx-auto">
        <SectionHeading title="Technical" accentWord="Skills" />

        {/* 3x2 glass cards (2 cols tablet, 1 col mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-1200">
          {vinu.skills.map((category, idx) => (
            <div
              key={category.group}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="h-full preserve-3d"
            >
              <TiltCard maxTilt={8} className="h-full p-6 sm:p-7">
                <div style={{ transform: "translateZ(26px)" }}>
                  <h3
                    className="text-xs uppercase tracking-[0.2em] font-semibold mb-5"
                    style={{ color: "var(--red-text)" }}
                  >
                    {category.group}
                  </h3>

                  <div className="flex flex-wrap gap-2.5">
                    {category.items.map((item) => {
                      const key = `${category.group}-${item}`;
                      const isHov = hoveredPill === key;
                      return (
                        <div
                          key={item}
                          onMouseEnter={() => setHoveredPill(key)}
                          onMouseLeave={() => setHoveredPill(null)}
                          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-white/10 transition-all duration-200 hover:border-white/30"
                          style={{
                            background: isHov
                              ? "rgba(255, 255, 255, 0.09)"
                              : "rgba(11, 15, 34, 0.72)",
                            transform: isHov ? "translateZ(12px)" : "translateZ(0px)",
                          }}
                        >
                          <SkillIcon name={item} size={18} hovered={isHov} />
                          <span
                            className="text-xs sm:text-sm font-medium"
                            style={{ color: "var(--silk)" }}
                          >
                            {item}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
