import { useEffect, useRef } from "react";

const CONFIG = {
  bgColor: "#05060f",
  blue: "#2457ff",
  red: "#e5202c",
  silk: "#dfe6ff",
  speed: 1.0,
  pull: 0.09,      // how far the cursor drags the silk
  pluck: 0.014,    // vibration amplitude near the cursor
  radius: 0.30,    // cursor influence radius
  maxDpr: 1.5,
};

const VERT = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;
out vec4 fragColor;

uniform vec2  iResolution;
uniform float iTime;
uniform vec2  iMouse, iMouseVel, iMouseWake;
uniform vec3  uClick;      // x, y, seconds since click
uniform float uScroll;     // 0..1 across the hero
uniform vec3  uBgColor, uBlue, uRed, uSilk;
uniform float uPull, uPluck, uRadius;

#define TAU 6.28318530718

float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }

float trail(vec2 uv) {
  float a = 0.0, ws = 0.0;
  for (int i = 0; i < 6; i++) {
    float k = float(i) / 5.0;
    vec2 d = uv - mix(iMouseWake, iMouse, k);
    float w = mix(0.3, 1.0, k);
    a += w * exp(-dot(d, d) / (uRadius * uRadius));
    ws += w;
  }
  return a / ws;
}

float edge(float n, float spokes, float seed) {
  return n + (hash(mod(n, spokes) + seed) - 0.5) * 0.45;
}

/* One orb web. Returns x = spoke light, y = ring light, z = travelling pulse. */
vec3 web(vec2 p, float spokes, float density, float seed, float width, float vib) {
  float r = length(p);
  float sector = TAU / spokes;
  float s = atan(p.y, p.x) / sector;

  // irregular spoke angles, so it reads as spun rather than drawn
  float i = floor(s);
  if (s < edge(i, spokes, seed)) i -= 1.0;
  else if (s >= edge(i + 1.0, spokes, seed)) i += 1.0;
  float a0 = edge(i, spokes, seed), a1 = edge(i + 1.0, spokes, seed);
  float halfA = (a1 - a0) * 0.5 * sector;
  float phi = (s - 0.5 * (a0 + a1)) * sector;
  float x = clamp(phi / halfA, -1.0, 1.0);

  // capture threads: straight chords between spokes, plus a sag toward the hub
  float R = r * cos(phi) / cos(halfA);
  R /= 1.0 - 0.085 * (1.0 - x * x);
  R += vib;

  float px = 1.0 / iResolution.y;
  float dSpoke = r * sin(min(abs(s - a0), abs(s - a1)) * sector) + abs(vib) * 0.35;
  float spoke = 1.0 - smoothstep(width * px, (width + 1.4) * px, dSpoke);
  spoke += 0.22 * exp(-dSpoke / (7.0 * px));

  float u = pow(max(R, 0.0) * density, 0.82);
  float dRing = abs(fract(u + 0.5) - 0.5) / max(fwidth(u), 1e-4);  // in pixels
  float ring = 1.0 - smoothstep(width * 0.8, width * 0.8 + 1.4, dRing);
  ring += 0.16 * exp(-dRing / 6.0);
  ring *= smoothstep(0.035, 0.09, r);

  float lane = hash(mod(i, spokes) * 3.7 + seed);
  float head = fract(r * 0.75 - iTime * (0.10 + 0.08 * lane) + lane);
  float pulse = exp(-pow((head - 0.5) * 14.0, 2.0)) * step(0.55, lane) * spoke;

  return vec3(spoke, ring, pulse);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * iResolution) / iResolution.y;
  float t = iTime;

  vec2 d = uv - iMouse;
  float near = exp(-dot(d, d) / (uRadius * uRadius));
  float tr = trail(uv);
  float speed = clamp(length(iMouseVel) * 6.0, 0.0, 1.0);

  // click shockwave travelling along the silk
  float cd = length(uv - uClick.xy);
  float wave = exp(-pow((cd - uClick.z * 0.9) * 14.0, 2.0)) * exp(-uClick.z * 1.8);

  float vib = tr * uPluck * (0.5 + 1.5 * speed) * sin(length(uv) * 60.0 - t * 14.0)
            + wave * 0.025;

  // fake 3D: the whole plane tilts toward the pointer, scrolling dives into the hub
  vec2 p = uv / (1.0 + dot(uv, iMouse) * 0.16);
  p *= 1.0 - 0.45 * uScroll;
  p -= d * near * uPull;
  vec2 breathe = vec2(sin(t * 0.23), cos(t * 0.19)) * 0.006;

  float aspect = iResolution.x / iResolution.y;

  vec3 col = uBgColor;
  col += uBlue * 0.16 * exp(-length(uv - vec2(-aspect * 0.42, 0.30)) * 2.6);
  col += uRed  * 0.14 * exp(-length(uv - vec2( aspect * 0.42, -0.34)) * 2.6);

  // far layer: two dim corner webs, small parallax
  vec3 f1 = web(p - vec2(-aspect * 0.5, 0.5) - iMouse * 0.015, 17.0, 17.0, 11.0, 0.2, vib * 0.4);
  vec3 f2 = web(p - vec2( aspect * 0.5, -0.5) - iMouse * 0.025, 15.0, 15.0, 29.0, 0.2, vib * 0.4);
  col += uBlue * (f1.x * 0.20 + f1.y * 0.16) * exp(-length(p - vec2(-aspect * 0.5, 0.5)) * 2.2);
  col += uRed  * (f2.x * 0.20 + f2.y * 0.16) * exp(-length(p - vec2( aspect * 0.5, -0.5)) * 2.2);

  // hero web: hub behind the name, strongest parallax
  vec3 m = web(p - breathe - iMouse * 0.05, 18.0, 13.0, 3.0, 0.45, vib);
  float quiet = 0.22 + 0.78 * smoothstep(0.12, 0.62, length(uv * vec2(0.62, 1.25)));
  float fade = 1.0 - smoothstep(0.55, 1.15, length(uv));
  vec3 tint = mix(uSilk, mix(uBlue, uRed, smoothstep(-0.5, 0.5, uv.x)), 0.38);
  float lit = 0.34 + 0.9 * tr + 1.4 * wave;
  col += tint * (m.x * 0.85 + m.y * 0.65) * lit * quiet * (0.35 + 0.65 * fade);
  col += mix(uBlue, uRed, step(0.0, uv.x)) * m.z * 1.1 * quiet;

  col *= 1.0 - 0.28 * dot(uv, uv);
  col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;

const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);

function start(canvas) {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false });
  if (!gl) return () => {}; // the CSS background on the canvas stays visible

  const compile = (type, src) => {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(sh));
    return sh;
  };
  const program = gl.createProgram();
  const vs = compile(gl.VERTEX_SHADER, VERT);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG);
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return () => {};
  gl.useProgram(program);
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);

  const loc = {};
  const U = (n) => (loc[n] ??= gl.getUniformLocation(program, n));
  gl.uniform3fv(U("uBgColor"), rgb(CONFIG.bgColor));
  gl.uniform3fv(U("uBlue"), rgb(CONFIG.blue));
  gl.uniform3fv(U("uRed"), rgb(CONFIG.red));
  gl.uniform3fv(U("uSilk"), rgb(CONFIG.silk));
  gl.uniform1f(U("uPull"), CONFIG.pull);
  gl.uniform1f(U("uPluck"), CONFIG.pluck);
  gl.uniform1f(U("uRadius"), CONFIG.radius);

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const m = { tx: 0, ty: 0, ax: 0, ay: 0, x: 0, y: 0, wx: 0, wy: 0 };
  const click = { x: 0, y: 0, age: 10 };
  let visible = true, raf = 0, prev = performance.now(), clock = 4;

  const toUv = (e) => {
    const b = canvas.getBoundingClientRect();
    return [(e.clientX - b.left - b.width / 2) / b.height, (b.height / 2 - (e.clientY - b.top)) / b.height];
  };
  const move = (e) => { [m.tx, m.ty] = toUv(e); };
  const down = (e) => { move(e); [click.x, click.y] = toUv(e); click.age = 0; };

  const draw = () => {
    const b = canvas.getBoundingClientRect();
    const scroll = Math.min(1, Math.max(0, -b.top / b.height));
    gl.uniform1f(U("iTime"), clock);
    gl.uniform1f(U("uScroll"), reduced ? 0 : scroll);
    gl.uniform2f(U("iMouse"), m.x, m.y);
    gl.uniform2f(U("iMouseVel"), m.ax - m.x, m.ay - m.y);
    gl.uniform2f(U("iMouseWake"), m.wx, m.wy);
    gl.uniform3f(U("uClick"), click.x, click.y, click.age);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, CONFIG.maxDpr);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(U("iResolution"), canvas.width, canvas.height);
    draw();
  };

  const frame = (now) => {
    raf = requestAnimationFrame(frame);
    const ms = Math.min(50, Math.max(4.167, now - prev));
    prev = now;
    if (!visible || document.hidden) return;
    const s = ms * 0.06;
    clock += ms * 0.001 * CONFIG.speed;
    click.age += ms * 0.001;
    const lead = 0.105 * s, body = 0.043 * s, wake = 0.017 * s;
    m.ax += (m.tx - m.ax) * lead; m.ay += (m.ty - m.ay) * lead;
    m.x += (m.ax - m.x) * body;   m.y += (m.ay - m.y) * body;
    m.wx += (m.x - m.wx) * wake;  m.wy += (m.y - m.wy) * wake;
    draw();
  };

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(canvas);
  resize();
  if (!reduced) {
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerdown", down, { passive: true });
    raf = requestAnimationFrame(frame);
  }

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    removeEventListener("pointermove", move);
    removeEventListener("pointerdown", down);
    gl.deleteProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    gl.deleteVertexArray(vao);
  };
}

export default function SpiderWebBackground({ className = "" }) {
  const ref = useRef(null);
  useEffect(() => start(ref.current), []);
  return <canvas ref={ref} aria-hidden="true" className={className} style={{ background: CONFIG.bgColor }} />;
}
