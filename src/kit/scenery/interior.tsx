// Nội thất & không gian: phòng (hiện đại / cổ), cửa sổ, bàn, đèn, kệ sách; vũ trụ, hành tinh.
import React from "react";
import { random, useCurrentFrame } from "remotion";
import { INK } from "../core/palettes";

const k = { stroke: INK, strokeWidth: 6, strokeLinejoin: "round" as const };

export type RoomStyle = "modern" | "ancient" | "horror" | "lab";
const ROOM: Record<RoomStyle, { wall: string; floor: string; trim: string }> = {
  modern: { wall: "#e9e2d6", floor: "#b98a5e", trim: "#ffffff" },
  ancient: { wall: "#d9c3a0", floor: "#7a5534", trim: "#8e3b2e" },
  horror: { wall: "#3b3f3a", floor: "#2a2420", trim: "#1a1a1a" },
  lab: { wall: "#dfe9ef", floor: "#a9b8c2", trim: "#ffffff" },
};

// Phòng: tường + sàn + chân tường. floorY = mép sàn (đặt Puppet đứng ở đây).
export const Room: React.FC<{ style?: RoomStyle; floorY?: number; window?: boolean; night?: boolean }> = ({ style = "modern", floorY = 820, window = true, night = false }) => {
  const r = ROOM[style];
  return (
    <g>
      <rect x={-400} y={-400} width={2720} height={floorY + 400} fill={r.wall} />
      {style === "ancient" &&
        Array.from({ length: 12 }, (_, i) => <rect key={i} x={-200 + i * 200} y={-400} width={26} height={floorY + 400} fill="#8a5a33" {...k} strokeWidth={4} />)}
      {style === "horror" &&
        Array.from({ length: 30 }, (_, i) => (
          <path key={i} d={`M ${random(`hc${i}`) * 1920} ${random(`hy${i}`) * floorY} l ${random(`hl${i}`) * 40 - 20} 40 l 10 30`} stroke="#1f221f" strokeWidth={3} fill="none" />
        ))}
      {window && (
        <g>
          <rect x={1250} y={180} width={360} height={300} fill={night ? "#16264a" : "#bfe3f5"} {...k} strokeWidth={10} />
          {night && <circle cx={1530} cy={250} r={34} fill="#fff6d6" />}
          <line x1={1430} y1={180} x2={1430} y2={480} stroke={INK} strokeWidth={8} />
          <line x1={1250} y1={330} x2={1610} y2={330} stroke={INK} strokeWidth={8} />
          <rect x={1230} y={480} width={400} height={22} fill={r.trim} {...k} />
        </g>
      )}
      <rect x={-400} y={floorY - 26} width={2720} height={26} fill={r.trim} {...k} strokeWidth={4} />
      <rect x={-400} y={floorY} width={2720} height={800} fill={r.floor} {...k} />
      {Array.from({ length: 16 }, (_, i) => (
        <line key={i} x1={-400 + i * 180} y1={floorY} x2={-700 + i * 220} y2={1300} stroke={INK} strokeWidth={3} opacity={0.25} />
      ))}
    </g>
  );
};

export const Table: React.FC<{ x: number; y: number; w?: number; color?: string }> = ({ x, y, w = 360, color = "#8a5a33" }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-170} width={w} height={26} fill={color} {...k} />
    <rect x={-w / 2 + 20} y={-144} width={22} height={144} fill={color} {...k} />
    <rect x={w / 2 - 42} y={-144} width={22} height={144} fill={color} {...k} />
  </g>
);

export const Lamp: React.FC<{ x: number; y: number; kind?: "oil" | "desk" | "lantern"; on?: boolean }> = ({ x, y, kind = "oil", on = true }) => {
  const f = useCurrentFrame();
  const flick = 0.85 + 0.15 * Math.sin(f * 0.9);
  return (
    <g transform={`translate(${x} ${y})`}>
      {on && <circle cx={0} cy={-60} r={140 * flick} fill="#ffd86b" opacity={0.18} />}
      {kind === "oil" && (
        <>
          <path d="M -40 0 Q -50 -40 0 -40 Q 50 -40 40 0 Z" fill="#b8862f" {...k} />
          {on && <path d={`M -10 -40 Q 0 ${-90 * flick} 10 -40 Z`} fill="#f39c32" {...k} strokeWidth={3} />}
        </>
      )}
      {kind === "desk" && (
        <>
          <rect x={-40} y={-12} width={80} height={12} fill="#333" {...k} />
          <line x1={0} y1={-12} x2={-20} y2={-100} stroke={INK} strokeWidth={8} />
          <path d="M -60 -100 L 20 -130 L 30 -90 Z" fill="#2a9d8f" {...k} />
        </>
      )}
      {kind === "lantern" && (
        <>
          <line x1={0} y1={-200} x2={0} y2={-120} stroke={INK} strokeWidth={4} />
          <ellipse cx={0} cy={-70} rx={46} ry={56} fill="#e2482f" {...k} />
          <ellipse cx={0} cy={-70} rx={24} ry={36} fill="#ffd36b" opacity={on ? 0.8 * flick : 0.2} />
        </>
      )}
    </g>
  );
};

export const Bookshelf: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-150} y={-420} width={300} height={420} fill="#6b4426" {...k} />
    {[0, 1, 2].map((r) => (
      <g key={r}>
        <rect x={-136} y={-400 + r * 135} width={272} height={10} fill="#4a2e18" />
        {Array.from({ length: 9 }, (_, i) => (
          <rect key={i} x={-130 + i * 29} y={-388 + r * 135 + (i % 3) * 8} width={24} height={110 - (i % 3) * 8} fill={["#b23a2b", "#2f6b8a", "#d9a43c", "#3f7f74"][(i + r) % 4]} {...k} strokeWidth={3} />
        ))}
      </g>
    ))}
  </g>
);

// Vũ trụ: nền tối + sao (dùng Stars ở landscape) + hành tinh.
export const Planet: React.FC<{ x: number; y: number; r: number; color?: string; ring?: boolean; spin?: number }> = ({ x, y, r, color = "#d98c5f", ring = false, spin = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y})`}>
      {ring && <ellipse rx={r * 1.8} ry={r * 0.45} fill="none" stroke="#e8d6b0" strokeWidth={r * 0.12} transform="rotate(-15)" />}
      <circle r={r} fill={color} {...k} />
      <g transform={`rotate(${f * spin})`}>
        <path d={`M ${-r * 0.8} ${-r * 0.2} Q 0 ${-r * 0.4} ${r * 0.8} ${-r * 0.15}`} stroke="#00000030" strokeWidth={r * 0.12} fill="none" />
        <path d={`M ${-r * 0.7} ${r * 0.35} Q 0 ${r * 0.2} ${r * 0.75} ${r * 0.4}`} stroke="#00000022" strokeWidth={r * 0.1} fill="none" />
      </g>
      <circle cx={-r * 0.35} cy={-r * 0.35} r={r * 0.25} fill="#ffffff" opacity={0.18} />
    </g>
  );
};
