// Hiệu ứng (SVG <g>, đặt trong cảnh): lửa, khói, mưa, tuyết, sương, sét, hạt bay, nổ, tia tốc độ, chữ tượng thanh, tia sáng.
import React from "react";
import { random, useCurrentFrame } from "remotion";
import { INK } from "../core/palettes";
import { font } from "../core/fonts";

// ─── Lửa + khói. intensity 0..1 để lửa bùng dần. ───
export const Flames: React.FC<{ x: number; y: number; size: number; intensity?: number; seed?: number; smoke?: boolean; colors?: [string, string, string] }> = ({
  x,
  y,
  size,
  intensity = 1,
  seed = 0,
  smoke = true,
  colors = ["#e0602a", "#f39c32", "#f8d34b"],
}) => {
  const frame = useCurrentFrame();
  if (intensity <= 0) return null;
  const s = size * intensity;
  const tongue = (cx: number, w: number, h: number) =>
    `M ${cx - w} 0 C ${cx - w} ${-h * 0.5} ${cx - w * 0.2} ${-h * 0.62} ${cx} ${-h} C ${cx + w * 0.2} ${-h * 0.62} ${cx + w} ${-h * 0.5} ${cx + w} 0 Z`;
  const tongues = [-0.55, -0.25, 0, 0.3, 0.58].map((o, i) => {
    const flick = 1 + 0.2 * Math.sin(frame * 0.7 + i * 1.9 + seed) + 0.1 * Math.sin(frame * 1.7 + i + seed * 2);
    const h = s * (i === 2 ? 1.25 : 0.75 + 0.15 * ((i * 7 + seed) % 3)) * flick;
    return { cx: o * s, w: s * 0.32, h };
  });
  return (
    <g transform={`translate(${x} ${y})`}>
      {smoke && <Smoke x={0} y={-s * 1.1} size={s} seed={seed} intensity={intensity} />}
      {tongues.map((t, i) => <path key={`o${i}`} d={tongue(t.cx, t.w, t.h)} fill={colors[0]} stroke={INK} strokeWidth={4} strokeLinejoin="round" />)}
      {tongues.map((t, i) => <path key={`m${i}`} d={tongue(t.cx, t.w * 0.65, t.h * 0.72)} fill={colors[1]} />)}
      {tongues.map((t, i) => <path key={`i${i}`} d={tongue(t.cx, t.w * 0.35, t.h * 0.42)} fill={colors[2]} />)}
    </g>
  );
};

export const Smoke: React.FC<{ x: number; y: number; size: number; seed?: number; intensity?: number; color?: string; wind?: number }> = ({
  x,
  y,
  size,
  seed = 0,
  intensity = 1,
  color = "#4f4a45",
  wind = 0.9,
}) => {
  const frame = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: 7 }, (_, i) => {
        const period = 54;
        const t = ((((frame + i * (period / 7) + seed * 11) % period) + period) % period) / period;
        return (
          <circle
            key={i}
            cx={(random(`smk${seed}${i}`) - 0.5) * size * 0.6 + t * size * wind}
            cy={-t * size * 3.2}
            r={size * (0.25 + t * 0.55)}
            fill={color}
            opacity={0.55 * (1 - t) * Math.min(1, t * 5) * intensity}
          />
        );
      })}
    </g>
  );
};

// ─── Thời tiết (phủ toàn khung 1920x1080, đặt NGOÀI máy quay) ───
export const Rain: React.FC<{ count?: number; angle?: number; speed?: number; color?: string; opacity?: number }> = ({ count = 160, angle = 12, speed = 38, color = "#cfe3f0", opacity = 0.6 }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={opacity}>
      {Array.from({ length: count }, (_, i) => {
        const x = random(`rx${i}`) * 2200 - 140;
        const y = ((random(`ry${i}`) * 1200 + f * speed * (0.8 + random(`rs${i}`) * 0.4)) % 1200) - 60;
        const len = 30 + random(`rl${i}`) * 40;
        return <line key={i} x1={x + (y * angle) / 100} y1={y} x2={x + ((y + len) * angle) / 100} y2={y + len} stroke={color} strokeWidth={3} strokeLinecap="round" />;
      })}
    </g>
  );
};

export const Snow: React.FC<{ count?: number; speed?: number; color?: string }> = ({ count = 120, speed = 2.2, color = "#ffffff" }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const y = ((random(`sy${i}`) * 1150 + f * speed * (0.6 + random(`ss${i}`))) % 1150) - 40;
        const x = random(`sx${i}`) * 1920 + Math.sin(f / 30 + i) * 30;
        return <circle key={i} cx={x} cy={y} r={3 + random(`sr${i}`) * 5} fill={color} opacity={0.85} />;
      })}
    </g>
  );
};

export const Fog: React.FC<{ y?: number; bands?: number; color?: string; opacity?: number; speed?: number }> = ({ y = 700, bands = 4, color = "#ffffff", opacity = 0.35, speed = 1.2 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: bands }, (_, i) => (
        <ellipse key={i} cx={((i * 900 + f * speed * (1 + i * 0.3)) % 3000) - 500} cy={y + i * 55} rx={700} ry={50} fill={color} opacity={opacity} />
      ))}
    </g>
  );
};

// Sét: tia chớp + loé sáng toàn màn hình tại các frame `at`.
export const Lightning: React.FC<{ at: number[]; x?: number; color?: string }> = ({ at, x = 1300, color = "#fffbe6" }) => {
  const f = useCurrentFrame();
  const hit = at.find((a) => f >= a && f < a + 8);
  if (hit === undefined) return null;
  const t = f - hit;
  let d = `M ${x} -20`;
  let cx = x;
  for (let i = 1; i <= 9; i++) {
    cx += (random(`lt${hit}${i}`) - 0.5) * 140;
    d += ` L ${cx} ${i * 80}`;
  }
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill={color} opacity={t < 2 ? 0.7 : 0.25 * (1 - t / 8)} />
      {t < 5 && (
        <>
          <path d={d} fill="none" stroke={color} strokeWidth={14} strokeLinejoin="bevel" />
          <path d={d} fill="none" stroke="#9ad1ff" strokeWidth={5} />
        </>
      )}
    </g>
  );
};

// ─── Hạt bay: bụi, lấp lánh, tàn lửa, đom đóm, lá rơi, cánh hoa ───
export type ParticleKind = "dust" | "sparkle" | "ember" | "firefly" | "leaf" | "petal" | "bubble";
export const Particles: React.FC<{ kind: ParticleKind; count?: number; seed?: string; color?: string; area?: [number, number, number, number] }> = ({
  kind,
  count = 40,
  seed = "pt",
  color,
  area = [0, 0, 1920, 1080],
}) => {
  const f = useCurrentFrame();
  const [ax, ay, aw, ah] = area;
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const r = (n: string) => random(`${seed}${kind}${n}${i}`);
        const up = kind === "ember" || kind === "bubble" || kind === "sparkle" || kind === "firefly";
        const sp = (kind === "leaf" || kind === "petal" ? 1.6 : 0.8) * (0.5 + r("s"));
        const yy = up ? ay + ah - ((r("y") * ah + f * sp) % ah) : ay + ((r("y") * ah + f * sp) % ah);
        const xx = ax + r("x") * aw + Math.sin(f / (20 + r("w") * 20) + i) * (kind === "leaf" || kind === "petal" ? 60 : 15);
        const tw = 0.5 + 0.5 * Math.sin(f / 6 + i * 2);
        switch (kind) {
          case "dust":
            return <circle key={i} cx={xx} cy={yy} r={1.5 + r("r") * 2.5} fill={color ?? INK} opacity={0.2} />;
          case "sparkle":
            return <path key={i} d={`M ${xx} ${yy - 10} L ${xx + 3} ${yy - 3} L ${xx + 10} ${yy} L ${xx + 3} ${yy + 3} L ${xx} ${yy + 10} L ${xx - 3} ${yy + 3} L ${xx - 10} ${yy} L ${xx - 3} ${yy - 3} Z`} fill={color ?? "#fff3c0"} opacity={tw} />;
          case "ember":
            return <circle key={i} cx={xx} cy={yy} r={2 + r("r") * 3} fill={color ?? "#f39c32"} opacity={0.4 + 0.6 * tw} />;
          case "firefly":
            return <circle key={i} cx={xx} cy={yy} r={4} fill={color ?? "#e8ff8a"} opacity={tw} />;
          case "bubble":
            return <circle key={i} cx={xx} cy={yy} r={5 + r("r") * 10} fill="none" stroke={color ?? "#e8f6ff"} strokeWidth={2} opacity={0.6} />;
          case "leaf":
          case "petal":
            return (
              <ellipse
                key={i}
                cx={xx}
                cy={yy}
                rx={kind === "leaf" ? 12 : 8}
                ry={kind === "leaf" ? 6 : 5}
                transform={`rotate(${f * 4 * (r("d") > 0.5 ? 1 : -1) + i * 40} ${xx} ${yy})`}
                fill={color ?? (kind === "leaf" ? "#c9822c" : "#f6b3c9")}
                stroke={INK}
                strokeWidth={1.5}
              />
            );
          default:
            return null;
        }
      })}
    </g>
  );
};

// ─── Va chạm / hành động ───
export const Explosion: React.FC<{ x: number; y: number; at: number; size?: number; seed?: number }> = ({ x, y, at, size = 200, seed = 0 }) => {
  const f = useCurrentFrame();
  const t = (f - at) / 24;
  if (t < 0 || t > 1) return null;
  const r = size * (0.3 + t * 0.9);
  const spikes = 14;
  const pts = Array.from({ length: spikes * 2 }, (_, i) => {
    const a = (i / (spikes * 2)) * Math.PI * 2;
    const rr = i % 2 ? r * 0.55 : r * (0.85 + random(`ex${seed}${i}`) * 0.3);
    return `${Math.cos(a) * rr},${Math.sin(a) * rr}`;
  }).join(" ");
  return (
    <g transform={`translate(${x} ${y})`} opacity={1 - t * t}>
      <polygon points={pts} fill="#f39c32" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <circle r={r * 0.45} fill="#f8d34b" />
      <circle r={r * 0.2} fill="#ffffff" />
    </g>
  );
};

// Tia tốc độ kiểu manga, toả từ tâm (cx, cy).
export const SpeedLines: React.FC<{ cx?: number; cy?: number; count?: number; color?: string; inner?: number }> = ({ cx = 960, cy = 540, count = 60, color = INK, inner = 320 }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={0.8}>
      {Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2 + random(`sl${i}${Math.floor(f / 2)}`) * 0.05;
        const r0 = inner + random(`sl0${i}${Math.floor(f / 2)}`) * 160;
        return (
          <polygon
            key={i}
            points={`${cx + Math.cos(a) * r0},${cy + Math.sin(a) * r0} ${cx + Math.cos(a + 0.012) * 1500},${cy + Math.sin(a + 0.012) * 1500} ${cx + Math.cos(a - 0.012) * 1500},${cy + Math.sin(a - 0.012) * 1500}`}
            fill={color}
          />
        );
      })}
    </g>
  );
};

// Chữ tượng thanh kiểu truyện tranh: "RẦM!", "BÙM!", "VÚT!"...
export const ImpactText: React.FC<{ text: string; x: number; y: number; at: number; duration?: number; size?: number; color?: string; rotate?: number }> = ({
  text,
  x,
  y,
  at,
  duration = 24,
  size = 140,
  color = "#f8d34b",
  rotate = -10,
}) => {
  const f = useCurrentFrame();
  const t = (f - at) / duration;
  if (t < 0 || t > 1) return null;
  const pop = t < 0.2 ? 0.4 + (t / 0.2) * 0.8 : 1.2 - Math.min(0.2, (t - 0.2) * 0.5);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${pop})`} opacity={t > 0.8 ? (1 - t) * 5 : 1}>
      <text textAnchor="middle" dominantBaseline="central" fontFamily={font("comic")} fontSize={size} fill={color} stroke={INK} strokeWidth={size * 0.09} paintOrder="stroke" fontWeight={900}>
        {text}
      </text>
    </g>
  );
};

// Tia sáng xoay (thần thánh, chiến thắng, xuất hiện).
export const LightRays: React.FC<{ x: number; y: number; count?: number; color?: string; opacity?: number; speed?: number; length?: number }> = ({
  x,
  y,
  count = 16,
  color = "#fff6d6",
  opacity = 0.22,
  speed = 0.25,
  length = 1500,
}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) rotate(${f * speed})`}>
      {Array.from({ length: count }, (_, i) => (
        <path key={i} d={`M 0 0 L ${length} -150 L ${length} 150 Z`} fill={color} opacity={opacity} transform={`rotate(${(i * 360) / count})`} />
      ))}
    </g>
  );
};

// Hào quang / phép thuật quanh một điểm.
export const Aura: React.FC<{ x: number; y: number; r: number; color?: string }> = ({ x, y, r, color = "#7fd3ff" }) => {
  const f = useCurrentFrame();
  const p = 0.5 + 0.5 * Math.sin(f / 6);
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r * (1 + p * 0.15)} fill={color} opacity={0.15} />
      <circle r={r * 0.75} fill={color} opacity={0.2 + p * 0.1} />
      <circle r={r * (0.9 + p * 0.2)} fill="none" stroke={color} strokeWidth={4} strokeDasharray="12 18" transform={`rotate(${f * 3})`} />
    </g>
  );
};
