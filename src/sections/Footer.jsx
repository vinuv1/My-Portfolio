import { FiArrowUp, FiDownload, FiLinkedin, FiMail, FiPhone } from "react-icons/fi";
import { ASSETS } from "../data/assets.js";
import { vinu } from "../data/vinu.js";
import { scrollToTarget } from "../fx/WebSense.js";
import SectionHeading from "../components/SectionHeading.jsx";
import SpiderEmblem from "../components/SpiderEmblem.jsx";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="py-[80px] lg:py-[140px] px-5 sm:px-8 border-t border-white/10"
      style={{ background: "var(--surface)" }}
    >
      <div className="max-w-[1200px] mx-auto flex flex-col items-center text-center">
        <div className="mb-6">
          <SpiderEmblem size={40} withEyes strokeWidth={2.2} />
        </div>

        <SectionHeading title="Let's swing" accentWord="together." />

        {/* Contact links */}
        <ul
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm sm:text-base"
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

        {/* Actions */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={ASSETS.resumePdf}
            download="Vinu_V_Resume.pdf"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs sm:text-sm uppercase tracking-[0.14em] font-semibold transition-all hover:scale-[1.03]"
            style={{
              background: "var(--red)",
              color: "var(--silk)",
              boxShadow: "0 0 28px rgba(229, 32, 44, 0.35)",
            }}
          >
            <span>Download Resume</span>
            <FiDownload size={15} aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => scrollToTarget(0, { duration: 1.1 })}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm uppercase tracking-[0.14em] font-semibold border border-white/15 hover:border-white/35 transition-colors"
            style={{
              background: "var(--glass-bg)",
              color: "var(--silk)",
            }}
          >
            <FiArrowUp size={15} aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>

        <p className="mt-14 pt-8 border-t border-white/10 w-full max-w-md text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
          © 2026 Vinu V
        </p>
      </div>
    </footer>
  );
}
