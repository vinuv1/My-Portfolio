import { useRef, useState } from "react";
import { prefersReducedMotion } from "../fx/WebSense.js";

/**
 * Modern glass card with 3D pointer tilt (<= maxTilt deg), preserve-3d depth support,
 * and cursor-following red-to-blue border glow. Disabled cleanly on touch/reduced motion.
 */
export default function TiltCard({
  children,
  maxTilt = 8,
  className = "",
  innerClassName = "",
  style,
  onHoverChange,
  ...rest
}) {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const handleMove = (e) => {
    if (prefersReducedMotion() || !cardRef.current) return;
    const coarse = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    if (coarse) return;

    const rect = cardRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    const nx = (relX / (rect.width || 1)) * 2 - 1;
    const ny = (relY / (rect.height || 1)) * 2 - 1;

    cardRef.current.style.setProperty("--mx", `${relX.toFixed(1)}px`);
    cardRef.current.style.setProperty("--my", `${relY.toFixed(1)}px`);
    cardRef.current.style.setProperty("--glow-opacity", "1");
    cardRef.current.style.transform = `perspective(1200px) rotateX(${(-ny * maxTilt).toFixed(2)}deg) rotateY(${(nx * maxTilt).toFixed(2)}deg)`;
  };

  const handleEnter = (e) => {
    setHovered(true);
    onHoverChange?.(true, e);
  };

  const handleLeave = (e) => {
    setHovered(false);
    onHoverChange?.(false, e);
    if (cardRef.current) {
      cardRef.current.style.setProperty("--glow-opacity", "0");
      cardRef.current.style.transform =
        "perspective(1200px) rotateX(0deg) rotateY(0deg)";
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className={`glass-card transition-transform duration-200 ease-out preserve-3d ${className}`}
      style={{ willChange: "transform", ...style }}
      data-hovered={hovered ? "true" : "false"}
      {...rest}
    >
      <div className={`preserve-3d ${innerClassName}`}>{children}</div>
    </div>
  );
}
