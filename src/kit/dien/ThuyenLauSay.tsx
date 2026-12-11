import React from "react";
import { random, useCurrentFrame } from "remotion";
import { ip } from "../core/anim";
import { C, INK } from "../core/palettes";

export type ThuyenLauSayProps = {
  x?: number;
  y?: number;
  fromX?: number;
  toX?: number;
  startAt?: number;
  endAt?: number;
  count?: number;
  scale?: number;
  seed?: string;
  flagColor?: string;
};

const Boat: React.FC<{ x: number; y: number; s: number; i: number; frame: number; color: string; flagColor: string }> = ({ x, y, s, i, frame, color, flagColor }) => {
  const rock = Math.sin(frame / 5 + i * 1.7) * 5;
  return (
    <g transform={`translate(${x} ${y + rock}) scale(${s})`}>
      <path d="M -180 0 L 190 -4 Q 155 70 84 92 L -96 92 Q -158 72 -180 0 Z" fill={color} stroke={INK} strokeWidth={8} />
      <path d="M -162 8 Q 0 30 168 5" fill="none" stroke="#5a3519" strokeWidth={7} />
      <circle cx={-65} cy={-28} r={25} fill="#b87c53" stroke={INK} strokeWidth={6} />
      <path d="M -95 -40 Q -65 -83 -35 -40 L -40 -20 L -90 -20 Z" fill="#2f7567" stroke={INK} strokeWidth={6} />
      <path d="M -105 -4 L -28 -4 L -18 46 L -114 46 Z" fill="#245953" stroke={INK} strokeWidth={6} />
      <path d="M 38 25 L 38 -190" stroke="#5c391f" strokeWidth={10} />
      <path d="M 43 -182 Q 112 -205 160 -180 L 150 -105 Q 105 -92 43 -112 Z" fill={flagColor} stroke={INK} strokeWidth={6} />
      <path d="M 80 12 L 198 -78" stroke="#7a4b2a" strokeWidth={8} />
      <path d="M 198 -78 L 220 -96 L 207 -62 Z" fill="#c9cfd4" stroke={INK} strokeWidth={5} />
      <path d="M -230 35 Q -190 0 -150 32 M 200 35 Q 230 0 260 32" fill="none" stroke="#a9d5cc" strokeWidth={8} opacity={0.85} />
    </g>
  );
};

export const ThuyenLauSay: React.FC<ThuyenLauSayProps> = ({ x = 960, y = 780, fromX = -180, toX = 2100, startAt = 0, endAt = 48, count = 3, scale = 0.8, seed = "boats", flagColor = C.red }) => {
  const frame = useCurrentFrame();
  const k = ip(frame, [startAt, endAt], [0, 1]);
  return (
    <g aria-label="Thuyen phuc kich lao ra tu lau say">
      {Array.from({ length: count }, (_, i) => {
        const stagger = i * 0.16;
        const p = ip(k, [stagger, 1], [0, 1]);
        const xx = ip(p, [0, 1], [fromX + i * 150, toX + i * 30]);
        const yy = y + (random(`${seed}-y-${i}`) - 0.5) * 90;
        return <Boat key={i} x={xx} y={yy} s={scale * (0.9 + random(`${seed}-s-${i}`) * 0.18)} i={i} frame={frame} color={i % 2 ? "#8a5a33" : C.wood} flagColor={flagColor} />;
      })}
    </g>
  );
};
