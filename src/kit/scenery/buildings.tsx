// Công trình: phố hiện đại, phố cổ mái ngói Á Đông, chùa/tháp, lâu đài châu Âu, nhà tranh, thành luỹ.
import React from "react";
import { random, useCurrentFrame } from "remotion";
import { INK } from "../core/palettes";

const k = { stroke: INK, strokeWidth: 6, strokeLinejoin: "round" as const };

// Đường chân trời thành phố hiện đại. night = cửa sổ sáng đèn nhấp nháy.
export const CitySkyline: React.FC<{ base: number; seed?: string; night?: boolean; color?: string; x0?: number; x1?: number }> = ({
  base,
  seed = "ct",
  night = false,
  color,
  x0 = -400,
  x1 = 2320,
}) => {
  const f = useCurrentFrame();
  const out: React.ReactNode[] = [];
  let x = x0;
  let i = 0;
  while (x < x1) {
    const w = 90 + random(`${seed}w${i}`) * 140;
    const h = 160 + random(`${seed}h${i}`) * 420;
    const fill = color ?? (night ? ["#1f2b46", "#26355a", "#1a2440"][i % 3] : ["#9fb3c8", "#b8c7d6", "#8aa1b8"][i % 3]);
    out.push(<rect key={`b${i}`} x={x} y={base - h} width={w} height={h + 400} fill={fill} {...k} strokeWidth={4} />);
    for (let wy = base - h + 24; wy < base - 20; wy += 38) {
      for (let wx = x + 14; wx < x + w - 20; wx += 28) {
        const lit = random(`${seed}${i}-${wx}-${wy}`) > (night ? 0.55 : 0.2);
        const blink = night && random(`${seed}bl${wx}${wy}`) > 0.97 ? Math.sin(f / 7) > 0 : true;
        out.push(<rect key={`w${i}-${wx}-${wy}`} x={wx} y={wy} width={14} height={20} fill={night ? (lit && blink ? "#ffd86b" : "#141c30") : lit ? "#e7f1fb" : "#7b93ab"} />);
      }
    }
    x += w + 6;
    i++;
  }
  return <g>{out}</g>;
};

// Nhà mái ngói cong kiểu Á Đông (phố cổ, cung điện, đình chùa).
export const AsianHouse: React.FC<{ x: number; y: number; w?: number; h?: number; wall?: string; roof?: string; tiers?: number; s?: number }> = ({
  x,
  y,
  w = 300,
  h = 160,
  wall = "#efe2c4",
  roof = "#8e3b2e",
  tiers = 1,
  s = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: tiers }, (_, t) => {
      const tw = w * (1 - t * 0.22);
      const ty = -t * (h * 0.85);
      return (
        <g key={t} transform={`translate(0 ${ty})`}>
          <rect x={-tw / 2 + 20} y={-h} width={tw - 40} height={h} fill={wall} {...k} />
          {t === 0 && <rect x={-35} y={-h * 0.65} width={70} height={h * 0.65} fill="#5a3519" {...k} />}
          {[-tw / 2 + 50, tw / 2 - 80].map((wx) => (
            <rect key={wx} x={wx} y={-h * 0.75} width={34} height={44} fill="#3b2412" {...k} strokeWidth={4} />
          ))}
          <path
            d={`M ${-tw / 2 - 40} ${-h + 5} Q ${-tw / 2 - 10} ${-h - 10} ${-tw / 2 + 10} ${-h - 50} L ${tw / 2 - 10} ${-h - 50} Q ${tw / 2 + 10} ${-h - 10} ${tw / 2 + 40} ${-h + 5} Q 0 ${-h - 20} ${-tw / 2 - 40} ${-h + 5} Z`}
            fill={roof}
            {...k}
          />
          <path d={`M ${-tw / 2 + 10} ${-h - 50} Q 0 ${-h - 80} ${tw / 2 - 10} ${-h - 50}`} fill="none" stroke={INK} strokeWidth={8} />
        </g>
      );
    })}
  </g>
);

// Tháp chùa nhiều tầng.
export const Pagoda: React.FC<{ x: number; y: number; s?: number; roof?: string; wall?: string }> = ({ x, y, s = 1, roof = "#8e3b2e", wall = "#efe2c4" }) => (
  <AsianHouse x={x} y={y} s={s} w={220} h={110} tiers={5} roof={roof} wall={wall} />
);

// Nhà tranh vách đất (làng quê xưa, cổ tích).
export const Hut: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-130} width={240} height={130} fill="#c9a27a" {...k} />
    <rect x={-30} y={-90} width={60} height={90} fill="#5a3519" {...k} />
    <path d="M -170 -110 L 0 -260 L 170 -110 Z" fill="#d8b56a" {...k} />
    {[-120, -70, -20, 30, 80].map((dx) => (
      <line key={dx} x1={dx} y1={-125} x2={dx + 40} y2={-200} stroke="#a8843f" strokeWidth={5} />
    ))}
  </g>
);

// Lâu đài châu Âu.
export const Castle: React.FC<{ x: number; y: number; s?: number; wall?: string; roof?: string }> = ({ x, y, s = 1, wall = "#b9b4aa", roof = "#3b5b8c" }) => {
  const tower = (tx: number, h: number) => (
    <g key={tx}>
      <rect x={tx - 50} y={-h} width={100} height={h} fill={wall} {...k} />
      <path d={`M ${tx - 62} ${-h} L ${tx} ${-h - 120} L ${tx + 62} ${-h} Z`} fill={roof} {...k} />
      <rect x={tx - 12} y={-h + 50} width={24} height={40} rx={12} fill="#2b2b2b" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-260} y={-220} width={520} height={220} fill={wall} {...k} />
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={-260 + i * 60} y={-250} width={36} height={32} fill={wall} {...k} strokeWidth={5} />
      ))}
      <path d="M -60 0 L -60 -110 Q 0 -170 60 -110 L 60 0 Z" fill="#3b2412" {...k} />
      {tower(-280, 360)}
      {tower(280, 360)}
      {tower(0, 460)}
    </g>
  );
};

// Tường thành / luỹ (cổ thành Cổ Loa, kinh thành) — dải dài có lỗ châu mai.
export const CityWall: React.FC<{ y: number; h?: number; color?: string; x0?: number; x1?: number }> = ({ y, h = 160, color = "#9c8a6e", x0 = -400, x1 = 2320 }) => (
  <g>
    <rect x={x0} y={y - h} width={x1 - x0} height={h + 400} fill={color} {...k} />
    {Array.from({ length: Math.ceil((x1 - x0) / 70) }, (_, i) => (
      <rect key={i} x={x0 + i * 70} y={y - h - 34} width={42} height={36} fill={color} {...k} strokeWidth={5} />
    ))}
    {Array.from({ length: Math.ceil((x1 - x0) / 120) }, (_, i) => (
      <line key={`l${i}`} x1={x0 + i * 120} x2={x0 + i * 120 + 120} y1={y - h * 0.5 + (i % 2) * 30} y2={y - h * 0.5 + (i % 2) * 30} stroke={INK} strokeWidth={3} opacity={0.4} />
    ))}
  </g>
);
