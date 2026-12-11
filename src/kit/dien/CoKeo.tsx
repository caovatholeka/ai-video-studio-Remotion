import React from "react";
import { useCurrentFrame } from "remotion";
import { ip } from "../core/anim";
import { C, INK } from "../core/palettes";

export type CoKeoProps = {
  x: number;
  ground?: number;
  at?: number;
  duration?: number;
  color?: string;
  text?: string;
  startY?: number;
  endY?: number;
  scale?: number;
};

export const CoKeo: React.FC<CoKeoProps> = ({ x, ground = 860, at = 0, duration = 36, color = C.red, text = "萬春", startY = -180, endY = -520, scale = 1 }) => {
  const frame = useCurrentFrame();
  const k = ip(frame, [at, at + duration], [0, 1]);
  const top = ip(k, [0, 1], [startY, endY]);
  return (
    <g transform={`translate(${x} ${ground}) scale(${scale})`}>
      <line x1={0} y1={0} x2={0} y2={-620} stroke="#4b2f1d" strokeWidth={16} />
      <circle cx={0} cy={-624} r={14} fill="#d4a94e" stroke={INK} strokeWidth={5} />
      <g transform={`translate(0 ${top})`}>
        <path d="M 0 0 Q 125 -18 260 4 L 250 150 Q 120 132 0 150 Z" fill={color} stroke={INK} strokeWidth={8} />
        <path d="M 0 0 L 0 150" stroke="#f0d37b" strokeWidth={7} />
        <text x={125} y={87} textAnchor="middle" dominantBaseline="central" fontSize={48} fontWeight={900} fill="#f8e9be" fontFamily="serif">{text}</text>
      </g>
      <path d="M -42 -18 Q 0 28 42 -18" fill="none" stroke="#c6a35a" strokeWidth={7} />
    </g>
  );
};
