// CON RỒNG THẦN CÓ KHỚP (Dragon Rig - Backlog B-006)
// Thân uốn lượn hình sin theo frame, 4 chân vuốt rồng, râu rồng bay lượn, phun lửa / hào quang.
// Dùng cho Lạc Long Quân hóa rồng, truyền thuyết khởi nguyên, cảnh sông biển.
import React from "react";
import { useCurrentFrame } from "remotion";
import { INK } from "../../core/palettes";
import { Flames } from "../../effects/effects";

export type DragonVariant = "azure" | "green" | "gold" | "red";

export interface DragonProps {
  x: number;
  y: number;
  scale: number;
  flip?: boolean;
  variant?: DragonVariant;
  swim?: boolean; // bơi trong nước
  fire?: number; // 0..1 phun lửa / hào quang
  seed?: number;
}

export const Dragon: React.FC<DragonProps> = ({
  x,
  y,
  scale,
  flip = false,
  variant = "azure",
  swim = true,
  fire = 0,
  seed = 0,
}) => {
  const frame = useCurrentFrame();
  const k = { stroke: INK, strokeWidth: 10, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  const kThin = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

  const PAL = {
    azure: { body: "#0284c7", dark: "#0369a1", light: "#38bdf8", belly: "#bae6fd", mane: "#f59e0b" },
    green: { body: "#059669", dark: "#047857", light: "#34d399", belly: "#a7f3d0", mane: "#d97706" },
    gold: { body: "#d97706", dark: "#b45309", light: "#fbbf24", belly: "#fef3c7", mane: "#dc2626" },
    red: { body: "#dc2626", dark: "#b91c1c", light: "#f87171", belly: "#fee2e2", mane: "#fbbf24" },
  }[variant];

  const t = frame * 0.12 + seed;
  // Chuỗi đốt thân uốn sóng hình sin (7 đốt)
  const segments = 7;
  const segW = 85;
  const pts: Array<{ x: number; y: number; angle: number }> = [];

  for (let i = 0; i < segments; i++) {
    const sx = -i * segW;
    const wave = Math.sin(t - i * 0.55) * 45 * (swim ? 1.2 : 0.8);
    const waveNext = Math.sin(t - (i + 1) * 0.55) * 45 * (swim ? 1.2 : 0.8);
    const ang = Math.atan2(waveNext - wave, -segW) * (180 / Math.PI);
    pts.push({ x: sx, y: wave, angle: ang });
  }

  const clawMotion = (idx: number, offset: number) => {
    const p = Math.sin(t * 1.5 + offset);
    return {
      upper: p * 20,
      lower: 30 + p * 15,
    };
  };

  const leg = (lx: number, ly: number, cM: { upper: number; lower: number }, flipClaw = false) => (
    <g transform={`translate(${lx} ${ly}) rotate(${cM.upper})`}>
      {/* Đùi chân rồng */}
      <path d="M -15 0 L 15 0 L 22 55 L -12 55 Z" fill={PAL.dark} {...kThin} />
      {/* Cẳng và móng vuốt */}
      <g transform={`translate(5 55) rotate(${cM.lower})`}>
        <path d="M -10 0 L 12 0 L 18 45 L -8 45 Z" fill={PAL.body} {...kThin} />
        {/* 4 móng vuốt rồng sắc nhọn */}
        <g transform={`translate(5 45) ${flipClaw ? "scale(-1 1)" : ""}`}>
          <path d="M -15 0 L -25 22 L -18 20 L -8 0 Z" fill="#fef3c7" {...kThin} />
          <path d="M -6 0 L 0 28 L 6 0 Z" fill="#fef3c7" {...kThin} />
          <path d="M 8 0 L 18 20 L 25 22 L 15 0 Z" fill="#fef3c7" {...kThin} />
        </g>
      </g>
    </g>
  );

  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) ${flip ? "scale(-1 1)" : ""}`}>
      {/* ── 1. ĐUÔI RỒNG XÒE ── */}
      <g transform={`translate(${pts[segments - 1].x} ${pts[segments - 1].y}) rotate(${pts[segments - 1].angle})`}>
        <path
          d="M 0 0 C -60 -40 -120 -80 -180 -40 C -140 0 -130 30 -190 50 C -120 70 -60 40 0 10 Z"
          fill={PAL.mane}
          {...k}
        />
        <path d="M 0 0 C -50 -20 -100 -30 -140 -20 M 0 5 C -60 10 -110 20 -150 30" fill="none" stroke="#fef3c7" strokeWidth={5} />
      </g>

      {/* ── 2. CHÂN PHÍA SAU (Đùi & Vuốt phía xa) ── */}
      {leg(pts[4].x, pts[4].y - 10, clawMotion(1, Math.PI))}
      {leg(pts[1].x, pts[1].y - 10, clawMotion(0, Math.PI + 0.5))}

      {/* ── 3. THÂN UỐN LƯỢN (Vảy & Bụng) ── */}
      {/* Vây gai lưng dọc theo các đốt thân */}
      {pts.map((pt, i) => (
        <g key={`fin-${i}`} transform={`translate(${pt.x} ${pt.y}) rotate(${pt.angle})`}>
          <path d="M -30 -25 L 0 -70 L 30 -25 Z" fill={PAL.mane} {...kThin} />
        </g>
      ))}

      {/* Thân chính nối các đốt */}
      <path
        d={`M ${pts[0].x} ${pts[0].y - 35} ${pts.map((p) => `L ${p.x} ${p.y - 30}`).join(" ")} ${pts
          .slice()
          .reverse()
          .map((p) => `L ${p.x} ${p.y + 35}`)
          .join(" ")} Z`}
        fill={PAL.body}
        {...k}
      />

      {/* Bụng rồng màu sáng kẻ ngấn */}
      <path
        d={`M ${pts[0].x} ${pts[0].y} ${pts.map((p) => `L ${p.x} ${p.y + 30}`).join(" ")} ${pts
          .slice()
          .reverse()
          .map((p) => `L ${p.x} ${p.y + 15}`)
          .join(" ")} Z`}
        fill={PAL.belly}
        opacity={0.9}
        {...kThin}
      />

      {/* ── 4. CHÂN PHÍA TRƯỚC (Đùi & Vuốt phía gần) ── */}
      {leg(pts[4].x, pts[4].y + 15, clawMotion(1, 0))}
      {leg(pts[1].x, pts[1].y + 15, clawMotion(0, 0.5))}

      {/* ── 5. ĐẦU RỒNG UY DŨNG ── */}
      <g transform={`translate(${pts[0].x + 30} ${pts[0].y}) rotate(${pts[0].angle * 0.4})`}>
        {/* Bờm rồng sau gáy */}
        <path
          d="M -40 -30 C -90 -80 -140 -70 -190 -50 C -150 -10 -140 20 -180 50 C -120 40 -80 20 -40 10 Z"
          fill={PAL.mane}
          {...k}
        />

        {/* Hộp sọ đầu rồng */}
        <path
          d="M -30 -20 C 0 -60 70 -50 110 -20 C 140 -20 170 0 160 30 C 140 60 70 65 20 45 C -20 50 -40 20 -30 -20 Z"
          fill={PAL.body}
          {...k}
        />

        {/* Mũi rồng và hàm trên */}
        <ellipse cx={145} cy={10} rx={18} ry={12} fill={PAL.dark} {...kThin} />
        <circle cx={148} cy={8} r={5} fill={INK} />

        {/* Mắt rồng sáng rực */}
        <ellipse cx={70} cy={-12} rx={16} ry={12} fill="#fef08a" {...kThin} />
        <ellipse cx={73} cy={-12} rx={6} ry={9} fill={INK} />
        <circle cx={71} cy={-15} r={3} fill="#ffffff" />
        {/* Lông mày rồng uốn lượn */}
        <path d="M 45 -25 Q 70 -42 105 -22" fill="none" stroke={PAL.mane} strokeWidth={9} strokeLinecap="round" />

        {/* Cặp sừng rồng (nhung hươu uốn gạc) */}
        <g transform="translate(10 -40)">
          <path d="M 0 0 C 10 -40 40 -70 80 -85 C 65 -60 60 -45 50 -30 C 70 -45 95 -50 110 -40 C 80 -25 50 0 35 15 Z" fill="#fbbf24" {...kThin} />
        </g>

        {/* Râu rồng dài bay uốn lượn */}
        <g>
          <path
            d={`M 140 18 Q ${190 + Math.sin(t * 1.8) * 20} ${45 + Math.cos(t * 1.5) * 18} ${240 + Math.sin(t * 1.2) * 25} ${20 + Math.sin(t * 1.4) * 25}`}
            fill="none"
            stroke={PAL.mane}
            strokeWidth={9}
            strokeLinecap="round"
          />
          <path
            d={`M 130 30 Q ${175 + Math.cos(t * 1.6) * 18} ${65 + Math.sin(t * 1.3) * 16} ${220 + Math.cos(t * 1.1) * 22} ${50 + Math.cos(t * 1.5) * 20}`}
            fill="none"
            stroke={PAL.mane}
            strokeWidth={7}
            strokeLinecap="round"
          />
        </g>

        {/* Lửa hoặc hào quang phun từ miệng */}
        {fire > 0 && (
          <g transform="translate(170 20) rotate(15)">
            <Flames x={0} y={0} size={190} intensity={fire} seed={seed + 5} smoke={false} />
            <circle cx={60} cy={0} r={40} fill="#fef08a" opacity={0.4} />
          </g>
        )}
      </g>
    </g>
  );
};
