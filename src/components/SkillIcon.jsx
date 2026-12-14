import { FaCss3Alt, FaJava } from "react-icons/fa6";
import {
  SiEclipseide,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiPython,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

const ICON_MAP = {
  Python: { Icon: SiPython, color: "#4B8BBE" },
  Java: { Icon: FaJava, color: "#ff5a64" },
  ReactJS: { Icon: SiReact, color: "#61DAFB" },
  React: { Icon: SiReact, color: "#61DAFB" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#38BDF8" },
  HTML5: { Icon: SiHtml5, color: "#F16529" },
  HTML: { Icon: SiHtml5, color: "#F16529" },
  CSS3: { Icon: FaCss3Alt, color: "#3B82F6" },
  CSS: { Icon: FaCss3Alt, color: "#3B82F6" },
  JavaScript: { Icon: SiJavascript, color: "#F7DF1E" },
  "Spring Boot": { Icon: SiSpringboot, color: "#6DB33F" },
  MySQL: { Icon: SiMysql, color: "#5FA0D0" },
  Git: { Icon: SiGit, color: "#F05032" },
  "VS Code": { Icon: VscVscode, color: "#38BDF8" },
  "Eclipse IDE": { Icon: SiEclipseide, color: "#A78BFA" },
};

function CustomSvgBadge({ name, size, color }) {
  const s = { width: size, height: size, color };

  if (name === "SQL") {
    return (
      <svg viewBox="0 0 40 40" style={s} aria-hidden="true">
        <ellipse cx="20" cy="10" rx="12" ry="4.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <path
          d="M8 10V29C8 31.5 13.4 33.5 20 33.5C26.6 33.5 32 31.5 32 29V10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <path d="M8 19.5C8 22 13.4 24 20 24C26.6 24 32 22 32 19.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <text x="20" y="30" textAnchor="middle" fill="currentColor" fontSize="7.5" fontWeight="700">
          SQL
        </text>
      </svg>
    );
  }

  if (name === "RESTful APIs") {
    return (
      <svg viewBox="0 0 40 40" style={s} aria-hidden="true">
        <path d="M8 20H15M25 20H32" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <rect x="14" y="13" width="12" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="8" cy="20" r="2.5" fill="currentColor" />
        <circle cx="32" cy="20" r="2.5" fill="currentColor" />
        <path d="M18 17V23M22 17V23" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (name === "JDBC") {
    return (
      <svg viewBox="0 0 40 40" style={s} aria-hidden="true">
        <ellipse cx="25" cy="13" rx="9" ry="3.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M16 13V28C16 30 20 31.5 25 31.5C30 31.5 34 30 34 28V13" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M5 20H15M11 16L15 20L11 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (name.includes("OOP")) {
    return (
      <svg viewBox="0 0 40 40" style={s} aria-hidden="true">
        <polygon points="20,5 32,12 20,19 8,12" fill="none" stroke="currentColor" strokeWidth="2" />
        <polygon points="8,12 20,19 20,33 8,26" fill="none" stroke="currentColor" strokeWidth="2" />
        <polygon points="32,12 20,19 20,33 32,26" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }

  if (name === "Data Structures") {
    return (
      <svg viewBox="0 0 40 40" style={s} aria-hidden="true">
        <circle cx="20" cy="9" r="3.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="10" cy="29" r="3.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="30" cy="29" r="3.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <path d="M18 12L12 26M22 12L28 26M13.5 29H26.5" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }

  if (name === "SDLC") {
    return (
      <svg viewBox="0 0 40 40" style={s} aria-hidden="true">
        <path
          d="M20 7A13 13 0 0 1 32 16M33 20A13 13 0 0 1 20 33M7 20A13 13 0 0 1 17 7.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <polyline points="28,15 33,17 34,11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="23,30 19,33 24,36" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  const short = name.slice(0, 4).toUpperCase();
  return (
    <svg viewBox="0 0 40 40" style={s} aria-hidden="true">
      <polygon
        points="20,4 34,12 34,28 20,36 6,28 6,12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <text x="20" y="23" textAnchor="middle" fill="currentColor" fontSize="9.5" fontWeight="700">
        {short}
      </text>
    </svg>
  );
}

const CUSTOM_BRAND_COLORS = {
  SQL: "#60A5FA",
  "RESTful APIs": "#ff5a64",
  JDBC: "#ff5a64",
  "Object-Oriented Programming (OOP)": "#60A5FA",
  "Data Structures": "#ff5a64",
  SDLC: "#60A5FA",
  ML: "#ff5a64",
  Flask: "#eef1ff",
  OpenCV: "#A78BFA",
  TensorFlow: "#FB923C",
  Pytesseract: "#60A5FA",
  PHP: "#818CF8",
};

/**
 * 40px viewBox skill/tech icon tuned for dark glass surfaces.
 */
export default function SkillIcon({
  name,
  size = 22,
  hovered = false,
  className = "",
}) {
  const entry = ICON_MAP[name];
  const restColor = "var(--muted)";
  const brandColor = entry?.color || CUSTOM_BRAND_COLORS[name] || "var(--red-text)";
  const color = hovered ? brandColor : restColor;

  if (entry) {
    const { Icon } = entry;
    return (
      <span
        className={`inline-flex items-center justify-center shrink-0 transition-colors duration-200 ${className}`}
        style={{ width: size, height: size, color }}
        aria-hidden="true"
      >
        <Icon size={size} />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 transition-colors duration-200 ${className}`}
      style={{ width: size, height: size }}
    >
      <CustomSvgBadge name={name} size={size} color={color} />
    </span>
  );
}
