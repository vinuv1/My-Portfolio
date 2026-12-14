import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { FiDownload, FiMenu, FiX } from "react-icons/fi";
import { ASSETS } from "../data/assets.js";
import { vinu } from "../data/vinu.js";
import { lockScroll, prefersReducedMotion, scrollToTarget, unlockScroll } from "../fx/WebSense.js";

export default function Header({ navItems, activeSection, visible = true }) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const progressRef = useRef(null);
  const headerRef = useRef(null);
  const drawerRef = useRef(null);
  const closeBtnRef = useRef(null);
  const burgerBtnRef = useRef(null);

  // Thin fixed red-to-blue top scroll progress line
  useEffect(() => {
    const tick = () => {
      if (document.hidden || !progressRef.current) return;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      progressRef.current.style.transform = `scaleX(${pct.toFixed(4)})`;
    };
    tick();
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);

  useEffect(() => {
    if (!headerRef.current) return;
    if (prefersReducedMotion()) {
      headerRef.current.style.opacity = visible ? "1" : "0";
      return;
    }
    gsap.to(headerRef.current, {
      opacity: visible ? 1 : 0,
      y: visible ? 0 : -18,
      duration: 0.45,
      ease: "power3.out",
    });
  }, [visible]);

  // Mobile drawer keyboard focus trap + Esc + scroll lock
  useEffect(() => {
    if (!sheetOpen) {
      unlockScroll();
      return undefined;
    }

    lockScroll();
    const prevActive = document.activeElement;
    const raf = requestAnimationFrame(() => closeBtnRef.current?.focus());

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setSheetOpen(false);
        return;
      }
      if (e.key === "Tab" && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) setSheetOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      unlockScroll();
      prevActive?.focus?.();
    };
  }, [sheetOpen]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setSheetOpen(false);
    scrollToTarget(`#${id}`, { duration: 1.15 });
  };

  return (
    <>
      {/* Thin fixed red-to-blue top scroll progress line */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none bg-white/5"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left"
          style={{
            background: "linear-gradient(90deg, var(--red) 0%, var(--blue) 100%)",
            transform: "scaleX(0)",
          }}
        />
      </div>

      {/* Floating glass pill navigation */}
      <header
        ref={headerRef}
        className="fixed top-4 inset-x-4 lg:inset-x-auto lg:left-1/2 lg:-translate-x-1/2 z-40"
        style={{ opacity: visible ? 1 : 0 }}
      >
        <div
          className="mx-auto flex items-center justify-between gap-4 px-4 lg:px-5 h-14 rounded-full border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
          style={{
            background: "rgba(11, 15, 34, 0.72)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
          }}
        >
          {/* Emblem home link */}
          <a
            href="#intro"
            onClick={(e) => handleNavClick(e, "intro")}
            className="flex items-center gap-2.5 shrink-0 pr-2 group"
            aria-label={`${vinu.name} — back to top`}
          >
            <img
              src={ASSETS.heroEmblem}
              alt=""
              aria-hidden="true"
              className="w-8 h-8 object-contain transition-transform duration-300 group-hover:scale-110 select-none"
              style={{
                filter: "drop-shadow(0 0 10px rgba(229, 32, 44, 0.35))",
              }}
            />
            <span
              className="lg:hidden font-bold uppercase tracking-wider text-base text-[var(--silk)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {vinu.name}
            </span>
          </a>

          {/* Desktop centered pill links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className="px-3.5 py-1.5 rounded-full text-xs uppercase tracking-[0.14em] font-medium transition-colors whitespace-nowrap"
                  style={{
                    color: isActive ? "var(--silk)" : "var(--muted)",
                    background: isActive ? "rgba(229, 32, 44, 0.24)" : "transparent",
                    border: isActive
                      ? "1px solid rgba(229, 32, 44, 0.55)"
                      : "1px solid transparent",
                  }}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Resume button + Mobile menu trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={ASSETS.resumePdf}
              download="Vinu_V_Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-wider font-semibold transition-all whitespace-nowrap"
              style={{
                background: "var(--red)",
                color: "var(--silk)",
                boxShadow: "0 0 20px rgba(229, 32, 44, 0.35)",
              }}
            >
              <span>Resume</span>
              <FiDownload size={14} aria-hidden="true" />
            </a>

            <button
              ref={burgerBtnRef}
              type="button"
              onClick={() => setSheetOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/15 text-[var(--silk)] hover:border-white/35 transition-colors"
              aria-label="Open navigation menu"
              aria-expanded={sheetOpen}
            >
              <FiMenu size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen focus-trapped mobile drawer (< 1024px) */}
      {sheetOpen &&
        createPortal(
          <div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-[85] flex flex-col justify-between p-6 sm:p-10"
            style={{
              background: "rgba(5, 6, 15, 0.96)",
              backdropFilter: "blur(18px)",
              WebkitBackdropFilter: "blur(18px)",
              color: "var(--silk)",
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src={ASSETS.heroEmblem}
                  alt=""
                  aria-hidden="true"
                  className="w-8 h-8 object-contain select-none"
                />
                <span
                  className="font-bold uppercase tracking-wider text-xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {vinu.name}
                </span>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setSheetOpen(false)}
                className="w-11 h-11 rounded-full border border-white/20 inline-flex items-center justify-center text-[var(--silk)] hover:border-[var(--red)] transition-colors"
                aria-label="Close navigation menu"
              >
                <FiX size={20} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Full screen navigation" className="my-auto">
              <ul className="flex flex-col items-center gap-5">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => handleNavClick(e, item.id)}
                        className="uppercase font-bold text-3xl sm:text-4xl tracking-tight transition-colors"
                        style={{
                          fontFamily: "var(--font-display)",
                          color: isActive ? "var(--red-text)" : "var(--silk)",
                        }}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex flex-col items-center gap-3 pt-4 border-t border-white/10">
              <a
                href={ASSETS.resumePdf}
                download="Vinu_V_Resume.pdf"
                onClick={() => setSheetOpen(false)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs uppercase tracking-wider font-semibold"
                style={{ background: "var(--red)", color: "var(--silk)" }}
              >
                <span>Download Resume</span>
                <FiDownload size={14} aria-hidden="true" />
              </a>
              <p className="text-xs uppercase tracking-widest text-[var(--muted)] text-center">
                {vinu.titleLine}
              </p>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
