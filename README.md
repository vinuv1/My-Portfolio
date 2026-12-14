# VINU V — Interactive 3D Spider-Web Portfolio

Modern night-themed glassmorphic portfolio built with **React 18 + plain JavaScript (JSX)**, **GSAP ScrollTrigger + @gsap/react**, **Lenis**, **WebGL2 `SpiderWebBackground`**, **Tailwind CSS v3**, and **CSS 3D (`perspective` / `preserve-3d`)**.

## Commands

```bash
npm install
npm run dev      # Start local Vite dev server
npm run build    # Production bundle in dist/
npm run lint     # ESLint check across src/
npm run format   # Prettier formatting
```

## Folder Layout

```text
src/
  main.jsx, App.jsx
  data/       vinu.js, assets.js
  sections/   Intro.jsx, Skills.jsx, Experience.jsx, Projects.jsx, Education.jsx, Certifications.jsx, Footer.jsx
  components/ Header.jsx, Loader.jsx, SectionHeading.jsx, TiltCard.jsx, SkillIcon.jsx, SpiderEmblem.jsx
  depth/      usePointerTilt.js
  fx/         SpiderWebBackground.jsx, SpiderCursor.jsx, WebSense.js
  styles/     tokens.css, index.css
```

## Assets & Data

- All copy lives verbatim in `src/data/vinu.js`.
- All asset paths live in `src/data/assets.js`:
  - `public/assets/projects/smart-ai-agriculture.webp`
  - `public/assets/projects/number-plate-detection.webp`
  - `public/assets/projects/library-management.webp`
  - `public/assets/Vinu_V_Resume.pdf`
  - `public/assets/hero-emblem.webp`
  - `public/favicon.png`
# My-Portfolio
