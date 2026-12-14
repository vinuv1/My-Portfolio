import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import { vinu } from "../data/vinu.js";
import { prefersReducedMotion } from "../fx/WebSense.js";
import SectionHeading from "../components/SectionHeading.jsx";
import SkillIcon from "../components/SkillIcon.jsx";
import TiltCard from "../components/TiltCard.jsx";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function ThematicProjectArt({ index }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" aria-hidden="true">
        <defs>
          <linearGradient id="agriGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#05060f" />
            <stop offset="60%" stopColor="#0b1d36" />
            <stop offset="100%" stopColor="#123a35" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill="url(#agriGrad)" />
        {[240, 275, 310, 345, 380].map((y, i) => (
          <path
            key={y}
            d={`M0 ${y} Q320 ${y - 36 - i * 4} 640 ${y}`}
            fill="none"
            stroke="#42d392"
            strokeOpacity="0.45"
            strokeWidth="3"
          />
        ))}
        <circle cx="515" cy="95" r="34" fill="#e5202c" opacity="0.85" />
        <path
          d="M440 120C440 100 462 90 480 98C490 80 520 82 528 102C545 102 555 116 550 130H440Z"
          fill="#eef1ff"
          opacity="0.92"
        />
        <path
          d="M200 225C200 135 280 95 345 95C345 170 285 225 200 225Z"
          fill="#2dd4bf"
        />
      </svg>
    );
  }

  if (index === 1) {
    return (
      <svg viewBox="0 0 640 400" className="w-full h-full object-cover" aria-hidden="true">
        <rect width="640" height="400" fill="#05060f" />
        <polygon points="80,400 250,150 390,150 560,400" fill="#0b0f22" />
        <path
          d="M170 280L198 185H442L470 280V330H170Z"
          fill="#121a3d"
          stroke="#eef1ff"
          strokeWidth="3"
        />
        <rect x="190" y="242" width="54" height="22" fill="#e5202c" />
        <rect x="396" y="242" width="54" height="22" fill="#e5202c" />
        <rect x="262" y="256" width="116" height="34" fill="#eef1ff" />
        <text x="320" y="279" textAnchor="middle" fill="#05060f" fontSize="15" fontWeight="700">
          ANPR OCR
        </text>
        <rect
          x="248"
          y="246"
          width="144"
          height="54"
          fill="none"
          stroke="#e5202c"
          strokeWidth="3.5"
          strokeDasharray="10 5"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 640 400" className="w-full h-full object-cover" aria-hidden="true">
      <rect width="640" height="400" fill="#0b0f22" />
      {[120, 230, 340].map((y) => (
        <line key={y} x1="40" y1={y} x2="600" y2={y} stroke="#a9b4d0" strokeOpacity="0.45" strokeWidth="5" />
      ))}
      {[70, 115, 160, 215, 260, 315, 360, 415].map((x, idx) => (
        <rect
          key={x}
          x={x}
          y={140 + (idx % 2) * 10}
          width="34"
          height={90 - (idx % 2) * 10}
          fill={idx % 3 === 0 ? "#e5202c" : idx % 3 === 1 ? "#2457ff" : "#eef1ff"}
        />
      ))}
    </svg>
  );
}

function ProjectImage({ project, index }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative w-full aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-[#05060f]">
      {!failed && project.image ? (
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-center transition-all duration-500"
          style={{
            filter: loaded ? "blur(0px)" : "blur(10px)",
            opacity: loaded ? 1 : 0.6,
          }}
        />
      ) : (
        <ThematicProjectArt index={index} />
      )}
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const imgFrameRefs = useRef([]);
  const [hoveredCard, setHoveredCard] = useState(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      cardRefs.current.filter(Boolean).forEach((cardEl) => {
        gsap.from(cardEl, {
          opacity: 0,
          y: 40,
          rotateX: 8,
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

      imgFrameRefs.current.filter(Boolean).forEach((frameEl, idx) => {
        gsap.from(frameEl, {
          rotateY: idx % 2 === 0 ? 12 : -12,
          rotateX: 6,
          opacity: 0.75,
          duration: 0.9,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: frameEl,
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
      id="projects"
      ref={sectionRef}
      className="py-[80px] lg:py-[140px] px-5 sm:px-8"
      style={{ background: "var(--bg)" }}
    >
      <div className="max-w-[1200px] mx-auto">
        <SectionHeading title="Featured" accentWord="Projects" />

        <div className="space-y-10 lg:space-y-14">
          {vinu.projects.map((project, idx) => {
            const imageOnRight = idx % 2 === 1;
            const isHovered = hoveredCard === idx;

            return (
              <div
                key={project.title}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="perspective-1200"
              >
                <TiltCard
                  maxTilt={5}
                  onHoverChange={(entering) => setHoveredCard(entering ? idx : null)}
                  className="p-6 sm:p-8 lg:p-10"
                >
                  <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center preserve-3d">
                    {/* Image column (tilts in perspective and straightens on enter) */}
                    <div
                      className={`lg:col-span-6 perspective-1200 ${
                        imageOnRight ? "lg:order-2" : ""
                      }`}
                    >
                      <div
                        ref={(el) => {
                          imgFrameRefs.current[idx] = el;
                        }}
                        style={{ transform: "translateZ(20px)" }}
                      >
                        <ProjectImage project={project} index={idx} />
                      </div>
                    </div>

                    {/* Details column (title, date, tech chips, and all bullets visible) */}
                    <div
                      className={`lg:col-span-6 ${imageOnRight ? "lg:order-1" : ""}`}
                      style={{ transform: "translateZ(24px)" }}
                    >
                      <p
                        className="text-xs uppercase tracking-[0.2em] font-semibold mb-3"
                        style={{ color: "var(--red-text)" }}
                      >
                        {project.label}
                      </p>

                      <h3
                        className="uppercase font-bold text-3xl sm:text-4xl"
                        style={{
                          fontFamily: "var(--font-display)",
                          lineHeight: 0.98,
                          color: "var(--silk)",
                        }}
                      >
                        {project.title}
                      </h3>

                      <ul
                        className="mt-5 space-y-3 text-sm sm:text-base leading-relaxed"
                        style={{ color: "var(--muted)" }}
                      >
                        {project.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                              style={{ background: "var(--red)" }}
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 text-xs font-medium"
                            style={{
                              background: "rgba(11, 15, 34, 0.72)",
                              color: "var(--silk)",
                            }}
                          >
                            <SkillIcon name={tech} size={16} hovered={isHovered} />
                            <span>{tech}</span>
                          </span>
                        ))}
                      </div>

                      {(project.github || project.live) && (
                        <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-3">
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 text-xs uppercase tracking-wider font-semibold text-[var(--silk)] hover:border-white/35 transition-colors"
                            >
                              <FiGithub size={14} aria-hidden="true" />
                              <span>GitHub</span>
                            </a>
                          )}
                          {project.live && (
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-wider font-semibold text-[var(--silk)]"
                              style={{ background: "var(--red)" }}
                            >
                              <FiExternalLink size={14} aria-hidden="true" />
                              <span>Live</span>
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                </TiltCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
