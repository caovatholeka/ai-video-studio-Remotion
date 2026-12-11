// Ba phông riêng cho thế kỷ 6: sân điện Vạn Xuân, đồn nhà Lương và cổng nhà Tùy.
// Mỗi nhà nước có hệ cột, màu cờ và hình khối riêng theo KN-028.
import React from "react";
import { useCurrentFrame } from "remotion";
import { INK } from "../core/palettes";

type Time = "ngay" | "chieu" | "dem";
const line = { stroke: INK, strokeWidth: 6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

const SkyBand: React.FC<{ time: Time; far?: string; near?: string }> = ({ time, far = "#6f9272", near = "#3f5d47" }) => {
  const pal = {
    ngay: { top: "#78b8d8", bottom: "#f5ddb0", ground: "#9a774d" },
    chieu: { top: "#a55245", bottom: "#f0b36d", ground: "#715139" },
    dem: { top: "#111b32", bottom: "#27344b", ground: "#272a2c" },
  }[time];
  return (
    <g>
      <defs>
        <linearGradient id={`vx-sky-${time}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.top} />
          <stop offset="100%" stopColor={pal.bottom} />
        </linearGradient>
      </defs>
      <rect x={-150} y={-150} width={2220} height={1250} fill={`url(#vx-sky-${time})`} />
      <path d="M -100 760 Q 240 580 560 670 Q 930 500 1300 650 Q 1690 520 2050 700 L 2050 930 L -100 930 Z" fill={time === "dem" ? "#1a2636" : far} opacity={0.75} {...line} strokeWidth={3} />
      <path d="M -100 840 Q 300 680 680 760 Q 1080 600 1460 760 Q 1800 650 2050 800 L 2050 980 L -100 980 Z" fill={time === "dem" ? "#111b25" : near} opacity={0.95} {...line} strokeWidth={3} />
      <rect x={-150} y={850} width={2220} height={300} fill={pal.ground} />
    </g>
  );
};

const FlagSilk: React.FC<{ x: number; y: number; color: string; text: string; scale?: number }> = ({ x, y, color, text, scale = 1 }) => {
  const f = useCurrentFrame();
  const wave = Math.sin(f / 8 + x) * 10;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <line x1={0} y1={0} x2={0} y2={260} stroke="#3b2416" strokeWidth={12} />
      <path d={`M 0 8 Q 70 ${-12 + wave} 180 18 L 176 112 Q 75 ${92 - wave} 0 112 Z`} fill={color} {...line} strokeWidth={4} />
      <text x={88} y={76} textAnchor="middle" fontSize={42} fontWeight={900} fontFamily="serif" fill="#f7e9bd">{text}</text>
    </g>
  );
};

export const VanXuanPalace: React.FC<{ time?: Time; x?: number; y?: number; scale?: number }> = ({ time = "ngay", x = 960, y = 880, scale = 1 }) => (
  <g>
    <SkyBand time={time} far="#7d9d76" near="#496849" />
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M -780 0 L 780 0 L 680 -85 L -680 -85 Z" fill="#70462b" {...line} />
    <rect x={-690} y={-380} width={1380} height={300} fill="#b37a42" {...line} />
    {[-600, -380, -160, 160, 380, 600].map((cx) => <rect key={cx} x={cx - 24} y={-455} width={48} height={470} rx={8} fill="#5c361f" {...line} />)}
    <path d="M -810 -420 Q 0 -680 810 -420 Q 850 -455 815 -500 Q 0 -800 -815 -500 Q -850 -455 -810 -420 Z" fill="#8b2e32" {...line} strokeWidth={9} />
    <path d="M -690 -385 L 690 -385" stroke="#edc66d" strokeWidth={14} />
    <rect x={-180} y={-270} width={360} height={260} fill="#5e3122" {...line} />
    <path d="M -230 -270 Q 0 -390 230 -270 Z" fill="#d0a34f" {...line} />
    <rect x={-95} y={-205} width={190} height={205} fill="#1e1b19" {...line} />
    <path d="M -70 -175 L 70 -35 M 70 -175 L -70 -35" stroke="#d2a04f" strokeWidth={10} />
    <circle cx={0} cy={-90} r={25} fill="#d2a04f" {...line} />
    <FlagSilk x={-555} y={-620} color="#b23a2b" text="萬春" scale={0.85} />
    <FlagSilk x={555} y={-620} color="#b23a2b" text="天德" scale={0.85} />
    </g>
  </g>
);

export const LuongFortress: React.FC<{ time?: Time; x?: number; y?: number; scale?: number }> = ({ time = "chieu", x = 960, y = 880, scale = 1 }) => (
  <g>
    <SkyBand time={time} far="#5c6c86" near="#303d57" />
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <rect x={-820} y={-330} width={1640} height={340} fill="#52627a" {...line} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-780 + i * 140} y={-390} width={55} height={75} fill="#202b3e" {...line} />)}
    <path d="M -320 -330 L -320 -710 L 320 -710 L 320 -330 Z" fill="#3c4a61" {...line} />
    <path d="M -380 -710 Q 0 -835 380 -710 L 320 -650 L -320 -650 Z" fill="#252d3e" {...line} />
    <rect x={-120} y={-570} width={240} height={240} fill="#1c2431" {...line} />
    <path d="M -120 -570 L 0 -700 L 120 -570" fill="#7a2e38" {...line} />
    <FlagSilk x={-250} y={-790} color="#3a5685" text="梁" scale={0.9} />
    <FlagSilk x={250} y={-790} color="#7a2e38" text="梁" scale={0.9} />
    <path d="M -820 -20 L 820 -20" stroke="#d3a854" strokeWidth={14} />
    </g>
  </g>
);

export const TuyGate: React.FC<{ time?: Time; x?: number; y?: number; scale?: number }> = ({ time = "dem", x = 960, y = 880, scale = 1 }) => (
  <g>
    <SkyBand time={time} far="#394253" near="#222a36" />
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M -840 0 L -760 -540 L -470 -540 L -400 0 Z M 400 0 L 470 -540 L 760 -540 L 840 0 Z" fill="#59606d" {...line} />
    <path d="M -800 -530 L -430 -530 L -365 -625 L -835 -625 Z M 365 -530 L 800 -530 L 835 -625 L 430 -625 Z" fill="#303743" {...line} />
    <rect x={-420} y={-470} width={840} height={470} fill="#464c57" {...line} />
    <path d="M -490 -470 Q 0 -680 490 -470 L 420 -390 L -420 -390 Z" fill="#202833" {...line} />
    <rect x={-145} y={-330} width={290} height={330} fill="#151a22" {...line} />
    <path d="M -145 -330 L 0 -470 L 145 -330" fill="#a68a4f" {...line} />
    <FlagSilk x={-620} y={-770} color="#1b1f2b" text="隋" scale={1.05} />
    <FlagSilk x={620} y={-770} color="#1b1f2b" text="隋" scale={1.05} />
    <path d="M -840 0 L 840 0" stroke="#242933" strokeWidth={22} />
    </g>
  </g>
);

export const DaTrachSwamp: React.FC<{ time?: Time; x?: number; y?: number; scale?: number }> = ({ time = "dem", x = 960, y = 880, scale = 1 }) => {
  const f = useCurrentFrame();
  const reeds = Array.from({ length: 28 }, (_, i) => {
    const rx = -950 + i * 72;
    const sway = Math.sin(f / 13 + i) * 18;
    return <path key={i} d={`M ${rx} 90 Q ${rx + sway} -70 ${rx + sway * 0.5} -210`} stroke={i % 3 === 0 ? "#6d7c47" : "#405536"} strokeWidth={10} fill="none" />;
  });
  return (
    <g>
      <SkyBand time={time} far="#435b4d" near="#263b32" />
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {time === "dem" && <circle cx={580} cy={-570} r={82} fill="#e7d8ad" stroke={INK} strokeWidth={6} />}
      <path d="M -1000 30 Q -520 -90 0 25 T 1000 30 L 1000 220 L -1000 220 Z" fill="#203d3d" stroke={INK} strokeWidth={7} />
      <path d="M -1000 98 Q -520 8 0 98 T 1000 98" fill="none" stroke="#6eaaa0" strokeWidth={10} opacity={0.7} />
      <g opacity={0.95}>{reeds}</g>
      <path d="M -1000 150 Q -500 78 0 140 T 1000 145" fill="none" stroke="#1d302c" strokeWidth={25} />
      </g>
    </g>
  );
};
