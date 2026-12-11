// Lớp phủ toàn khung (HTML, đặt trên cùng): nhiễu hạt, viền tối, chỉnh màu theo thể loại, phim cũ, nhiễu kỹ thuật số.
import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";

export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.35 }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "overlay", opacity }}>
      <svg viewBox="0 0 480 270" width="100%" height="100%" preserveAspectRatio="none">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={1} seed={frame % 12} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="480" height="270" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};

export const Vignette: React.FC<{ strength?: number; color?: string }> = ({ strength = 0.5, color = "40,22,5" }) => (
  <AbsoluteFill style={{ pointerEvents: "none", background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(${color},${strength}) 100%)` }} />
);

// Chỉnh màu: bọc nội dung cảnh. preset theo thể loại.
export type GradePreset = "none" | "sepia" | "noir" | "horror" | "cold" | "warm" | "dream" | "neon";
const GRADE: Record<GradePreset, string> = {
  none: "none",
  sepia: "sepia(0.55) contrast(1.05) saturate(0.85)",
  noir: "grayscale(1) contrast(1.25) brightness(0.95)",
  horror: "saturate(0.55) hue-rotate(-20deg) contrast(1.15) brightness(0.85)",
  cold: "saturate(0.8) hue-rotate(10deg) brightness(0.95)",
  warm: "saturate(1.15) sepia(0.15)",
  dream: "saturate(1.2) brightness(1.06) contrast(0.92)",
  neon: "saturate(1.6) contrast(1.15)",
};
export const ColorGrade: React.FC<{ preset: GradePreset; children: React.ReactNode }> = ({ preset, children }) => (
  <AbsoluteFill style={{ filter: GRADE[preset] }}>{children}</AbsoluteFill>
);

// Phim cũ: vết xước dọc, chấm bụi, nhấp nháy sáng — hợp tư liệu lịch sử, hồi tưởng.
export const OldFilm: React.FC<{ intensity?: number }> = ({ intensity = 1 }) => {
  const f = useCurrentFrame();
  const flicker = 0.04 * intensity * (random(`fl${f}`) - 0.5);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={1920} height={1080}>
        <rect width={1920} height={1080} fill="#fff" opacity={Math.max(0, flicker)} />
        <rect width={1920} height={1080} fill="#000" opacity={Math.max(0, -flicker)} />
        {Array.from({ length: 3 }, (_, i) =>
          random(`sc${f}${i}`) > 0.6 ? (
            <line key={i} x1={random(`scx${f}${i}`) * 1920} x2={random(`scx${f}${i}`) * 1920 + 4} y1={0} y2={1080} stroke="#2a2016" strokeWidth={1.5} opacity={0.5 * intensity} />
          ) : null,
        )}
        {Array.from({ length: 6 }, (_, i) => (
          <circle key={`d${i}`} cx={random(`dx${f}${i}`) * 1920} cy={random(`dy${f}${i}`) * 1080} r={1 + random(`dr${f}${i}`) * 3} fill="#2a2016" opacity={0.5 * intensity} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

// Nhiễu kỹ thuật số (viễn tưởng, kinh dị): bật trong các frame `at`.
export const Glitch: React.FC<{ at: number[]; length?: number; children: React.ReactNode }> = ({ at, length = 8, children }) => {
  const f = useCurrentFrame();
  const on = at.some((a) => f >= a && f < a + length);
  if (!on) return <AbsoluteFill>{children}</AbsoluteFill>;
  const dx = (random(`gx${f}`) - 0.5) * 40;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `translateX(${dx}px)`, filter: "hue-rotate(90deg) saturate(2)", opacity: 0.6 }}>{children}</AbsoluteFill>
      <AbsoluteFill style={{ transform: `translateX(${-dx * 0.6}px)`, mixBlendMode: "screen", opacity: 0.8 }}>{children}</AbsoluteFill>
      {Array.from({ length: 5 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 0, right: 0, top: random(`gy${f}${i}`) * 1080, height: 6 + random(`gh${f}${i}`) * 30, background: "rgba(255,255,255,0.15)", transform: `translateX(${(random(`gs${f}${i}`) - 0.5) * 80}px)` }} />
      ))}
    </AbsoluteFill>
  );
};
