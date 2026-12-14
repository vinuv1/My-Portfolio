import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { destroySmoothScroll, initSmoothScroll } from "./fx/WebSense.js";
import Header from "./components/Header.jsx";
import Loader from "./components/Loader.jsx";
import SpiderCursor from "./fx/SpiderCursor.jsx";
import Intro from "./sections/Intro.jsx";
import Skills from "./sections/Skills.jsx";
import Experience from "./sections/Experience.jsx";
import Projects from "./sections/Projects.jsx";
import Education from "./sections/Education.jsx";
import Certifications from "./sections/Certifications.jsx";
import Footer from "./sections/Footer.jsx";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function App() {
  const [heroEntered, setHeroEntered] = useState(false);
  const [navVisible, setNavVisible] = useState(false);
  const [activeSection, setActiveSection] = useState("skills");
  const rootRef = useRef(null);

  const navItems = useMemo(
    () => [
      { id: "skills", label: "Skills" },
      { id: "experience", label: "Experience" },
      { id: "projects", label: "Projects" },
      { id: "education", label: "Education" },
      { id: "certificates", label: "Certifications" },
      { id: "contact", label: "Contact" },
    ],
    [],
  );

  // One Lenis smooth scroll instance + ScrollTrigger refresh on fonts, load, and resize
  useEffect(() => {
    initSmoothScroll();

    let resizeTimer = 0;
    const refresh = () => ScrollTrigger.refresh();
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(refresh, 150);
    };

    document.fonts?.ready?.then(refresh);
    window.addEventListener("load", refresh);
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener("load", refresh);
      window.removeEventListener("resize", onResize);
      destroySmoothScroll();
    };
  }, []);

  // Active section highlight in DOM order
  useGSAP(
    () => {
      ["intro", ...navItems.map((i) => i.id)].forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top center",
          end: "bottom center",
          onEnter: () => setActiveSection(id),
          onEnterBack: () => setActiveSection(id),
        });
      });
      ScrollTrigger.refresh();
    },
    { scope: rootRef, dependencies: [navItems] },
  );

  const handleHeroReveal = useCallback(() => {
    setHeroEntered(true);
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setNavVisible(true);
    ScrollTrigger.refresh();
  }, []);

  return (
    <div ref={rootRef}>
      <a
        href="#intro"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[95] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[var(--red)] focus:text-[var(--silk)] focus:font-semibold"
      >
        Skip to main content
      </a>

      <SpiderCursor />

      <Header
        navItems={navItems}
        activeSection={activeSection}
        visible={navVisible}
      />

      <Loader
        onHeroReveal={handleHeroReveal}
        onComplete={handleLoaderComplete}
      />

      <main>
        <Intro entered={heroEntered} />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Certifications />
      </main>

      <Footer />
    </div>
  );
}
