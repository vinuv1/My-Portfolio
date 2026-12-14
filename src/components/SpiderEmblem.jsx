/**
 * Original geometric 8-legged spider comic emblem SVG.
 */
export default function SpiderEmblem({
  size = 40,
  color = "var(--accent)",
  stroke = "#06070d",
  strokeWidth = 2,
  eyeColor = "#ffffff",
  withEyes = false,
  className = "",
  style,
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {/* 8 angular legs + twin-segment body */}
      <path
        d="M32 10 L35 20 L48 11 L40 24 L54 22 L41 30 L52 44 L38 35 L42 54 L32 42 L22 54 L26 35 L12 44 L23 30 L10 22 L24 24 L16 11 L29 20 Z"
        fill={color}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <ellipse cx="32" cy="28" rx="4.2" ry="5.4" fill={stroke} opacity="0.24" />
      <ellipse cx="32" cy="39" rx="5.2" ry="7" fill={stroke} opacity="0.22" />
      {withEyes && (
        <>
          <polygon points="26,23 30,26 28,28" fill={eyeColor} />
          <polygon points="38,23 34,26 36,28" fill={eyeColor} />
        </>
      )}
    </svg>
  );
}
