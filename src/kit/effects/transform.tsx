// BIẾN ĐỔI giữa hai hình bất kỳ + LOÉ VA CHẠM — dùng chung mọi mô típ.
//   <Transform f={f} at={t} x={x} y={groundY} h={400} style="flash" from={<Puppet age="child" …/>} to={<Puppet …giáp…/>} />
// from/to là hình SVG bất kỳ đặt sẵn trong toạ độ thế giới (người → người lớn, người → đá, trứng → gà, robot gập → mở, băng → nước).
// (x, y) = điểm neo (chân/đáy vật), h = chiều cao vật (px) để đặt tâm hiệu ứng.
//   style: "flash" (loé sáng, hình mới nảy ra) · "spin" (lật như đồng xu) · "grow" (co lại rồi bung ra) · "smoke" (khói che rồi tan)
// tension: số frame RUNG trước khi biến — báo hiệu cho người xem "sắp có chuyện" (0 = không rung).
import React from "react";
import { random } from "remotion";
import { clamp, easeOut, ip, wobble } from "../core/anim";
import { INK } from "../core/palettes";

export type TransformStyle = "flash" | "spin" | "grow" | "smoke";

const about = (x: number, y: number, sx: number, sy = sx) => `translate(${x} ${y}) scale(${sx} ${sy}) translate(${-x} ${-y})`;

const Burst: React.FC<{ x: number; y: number; r: number; k: number; color: string; rays?: number; seed?: string }> = ({ x, y, r, k, color, rays = 14, seed = "b" }) =>
  k <= 0 ? null : (
    <g opacity={k}>
      <circle cx={x} cy={y} r={r * (1.2 - 0.4 * k)} fill={color} opacity={0.55} />
      <circle cx={x} cy={y} r={r * 0.55 * (1.3 - 0.3 * k)} fill="#ffffff" />
      {Array.from({ length: rays }, (_, i) => {
        const a = (i / rays) * Math.PI * 2 + random(`${seed}${i}`) * 0.3;
        const r0 = r * 0.45;
        const r1 = r * (1.1 + random(`${seed}l${i}`) * 0.7) * (1.25 - 0.25 * k);
        return (
          <line key={i} x1={x + Math.cos(a) * r0} y1={y + Math.sin(a) * r0} x2={x + Math.cos(a) * r1} y2={y + Math.sin(a) * r1}
            stroke={color} strokeWidth={10 * k + 2} strokeLinecap="round" />
        );
      })}
    </g>
  );

const Sparkles: React.FC<{ x: number; y: number; r: number; t: number; color: string; seed: string }> = ({ x, y, r, t, color, seed }) =>
  t <= 0 || t >= 1 ? null : (
    <g>
      {Array.from({ length: 16 }, (_, i) => {
        const a = random(`${seed}a${i}`) * Math.PI * 2;
        const d = r * (0.3 + random(`${seed}d${i}`) * 0.9) * easeOut(t);
        const s = 10 + random(`${seed}s${i}`) * 12;
        const cx = x + Math.cos(a) * d;
        const cy = y + Math.sin(a) * d - t * 40;
        return (
          <path key={i} d={`M ${cx} ${cy - s} L ${cx + s * 0.3} ${cy} L ${cx} ${cy + s} L ${cx - s * 0.3} ${cy} Z`} fill={color} opacity={1 - t} />
        );
      })}
    </g>
  );

const Smoke: React.FC<{ x: number; y: number; h: number; k: number; seed: string }> = ({ x, y, h, k, seed }) =>
  k <= 0 ? null : (
    <g opacity={Math.min(1, k * 1.4)}>
      {Array.from({ length: 11 }, (_, i) => {
        const a = random(`${seed}a${i}`) * Math.PI * 2;
        const d = h * 0.32 * random(`${seed}d${i}`);
        const r = h * (0.18 + random(`${seed}r${i}`) * 0.14) * (0.6 + 0.6 * k);
        return <circle key={i} cx={x + Math.cos(a) * d} cy={y - h / 2 + Math.sin(a) * d * 1.3} r={r} fill={i % 3 ? "#e8e4dc" : "#cfc9bf"} stroke={INK} strokeWidth={6} />;
      })}
    </g>
  );

export const Transform: React.FC<{
  f: number;
  at: number;
  x: number;
  y: number;
  h?: number;
  from: React.ReactNode;
  to: React.ReactNode;
  style?: TransformStyle;
  dur?: number;
  tension?: number;
  color?: string;
  seed?: string;
}> = ({ f, at, x, y, h = 400, from, to, style = "flash", dur = 18, tension = 12, color = "#ffe27a", seed = "tf" }) => {
  const cy = y - h / 2;
  // rung trước khi biến
  const tens = tension > 0 ? clamp((f - (at - tension)) / tension, 0, 1) * (f < at ? 1 : 0) : 0;
  const jx = wobble(f * 3.1, 3) * 10 * tens;
  const pulse = 1 + 0.04 * tens * Math.sin(f * 1.7);
  const shakeFrom = (node: React.ReactNode) => <g transform={`translate(${jx} 0) ${about(x, y, pulse)}`}>{node}</g>;

  if (style === "flash") {
    const pop = ip(f, [at, at + 8], [1.18, 1], easeOut);
    return (
      <g>
        {f < at ? shakeFrom(from) : <g transform={about(x, y, pop)}>{to}</g>}
        <Burst x={x} y={cy} r={h * 0.7} k={f < at ? ip(f, [at - 3, at], [0, 0.9]) : ip(f, [at, at + dur], [1, 0])} color={color} seed={seed} />
        <Sparkles x={x} y={cy} r={h * 0.9} t={(f - at) / (dur * 1.6)} color={color} seed={seed} />
      </g>
    );
  }
  if (style === "spin") {
    const half = dur / 2;
    const s = f < at ? ip(f, [at - half, at], [1, 0.02]) : ip(f, [at, at + half], [0.02, 1], easeOut);
    return (
      <g>
        <g transform={about(x, y, s, 1)}>{f < at ? shakeFrom(from) : to}</g>
        <Sparkles x={x} y={cy} r={h * 0.8} t={(f - at + half) / (dur * 1.8)} color={color} seed={seed} />
      </g>
    );
  }
  if (style === "grow") {
    const sFrom = ip(f, [at - dur / 2, at], [1, 0.45]);
    const sTo = ip(f, [at, at + dur / 2, at + dur], [0.45, 1.12, 1], easeOut);
    return (
      <g>
        {f < at ? <g transform={about(x, y, sFrom)} opacity={ip(f, [at - 4, at], [1, 0.3])}>{shakeFrom(from)}</g> : <g transform={about(x, y, sTo)}>{to}</g>}
        <Burst x={x} y={cy} r={h * 0.5} k={ip(f, [at - 2, at, at + dur * 0.7], [0, 0.8, 0])} color={color} seed={seed} rays={10} />
      </g>
    );
  }
  // smoke: khói phủ kín lúc `at`, đổi hình dưới làn khói, khói tan
  const k = ip(f, [at - 8, at, at + dur], [0, 1, 0]);
  return (
    <g>
      {f < at ? shakeFrom(from) : to}
      <Smoke x={x} y={y} h={h} k={k} seed={seed} />
    </g>
  );
};

// LOÉ VA CHẠM tại điểm chạm (đặt ở đầu vũ khí / chỗ trúng đòn), xuất hiện đúng frame `at` của actionBeat.
export const ImpactFlash: React.FC<{ f: number; at: number; x: number; y: number; size?: number; color?: string; dur?: number }> = ({ f, at, x, y, size = 120, color = "#fff3b0", dur = 9 }) => {
  const k = f < at || f > at + dur ? 0 : 1 - (f - at) / dur;
  if (k <= 0) return null;
  const n = 10;
  const pts = Array.from({ length: n * 2 }, (_, i) => {
    const a = (i / (n * 2)) * Math.PI * 2;
    const r = (i % 2 ? 0.42 : 1) * size * (1.25 - 0.25 * k);
    return `${x + Math.cos(a) * r},${y + Math.sin(a) * r}`;
  }).join(" ");
  return (
    <g opacity={Math.min(1, k * 1.5)}>
      <polygon points={pts} fill={color} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <circle cx={x} cy={y} r={size * 0.28} fill="#ffffff" />
    </g>
  );
};
