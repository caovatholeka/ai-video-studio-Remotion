// Phong cảnh vẽ bằng code (SVG <g>), sinh theo seed cố định → mọi frame giống nhau.
// Toạ độ thế giới chuẩn 1920x1080; các dải kéo rộng x0..x1 để máy quay lia/zoom không lộ mép.
import React from "react";
import { random, useCurrentFrame } from "remotion";
import { C, INK } from "../core/palettes";

type Span = { x0?: number; x1?: number };

// ─── Bầu trời ───
export type SkyPreset = "day" | "dusk" | "night" | "storm" | "dawn" | "paper";
const SKY: Record<SkyPreset, [string, string]> = {
  day: ["#8fd3f4", "#e6f6ff"],
  dusk: ["#f0b866", "#f9e6bd"],
  dawn: ["#f7c8b3", "#fbefd9"],
  night: ["#0f2342", "#3b5b8c"],
  storm: ["#3d4652", "#7d8794"],
  paper: [C.skyTop, C.skyBottom],
};
export const Sky: React.FC<{ preset?: SkyPreset; top?: string; bottom?: string; horizon?: number; id?: string } & Span> = ({
  preset = "paper",
  top,
  bottom,
  horizon = 1080,
  id = "sky",
  x0 = -1200,
  x1 = 3100,
}) => (
  <g>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={top ?? SKY[preset][0]} />
        <stop offset="1" stopColor={bottom ?? SKY[preset][1]} />
      </linearGradient>
    </defs>
    <rect x={x0} y={-900} width={x1 - x0} height={horizon + 900} fill={`url(#${id})`} />
  </g>
);

export const Sun: React.FC<{ x: number; y: number; r?: number; color?: string; glow?: boolean }> = ({ x, y, r = 85, color = "#fbe7b5", glow = true }) => (
  <g>
    {glow && <circle cx={x} cy={y} r={r * 1.8} fill={color} opacity={0.25} />}
    <circle cx={x} cy={y} r={r} fill={color} />
  </g>
);

export const Moon: React.FC<{ x: number; y: number; r?: number; sky?: string }> = ({ x, y, r = 70, sky = "#1b3157" }) => (
  <g>
    <circle cx={x} cy={y} r={r * 2} fill="#fff6d6" opacity={0.12} />
    <circle cx={x} cy={y} r={r} fill="#fff6d6" />
    <circle cx={x + r * 0.45} cy={y - r * 0.2} r={r * 0.85} fill={sky} />
  </g>
);

export const Stars: React.FC<{ count?: number; seed?: string; maxY?: number } & Span> = ({ count = 120, seed = "st", maxY = 700, x0 = -400, x1 = 2320 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: count }, (_, i) => (
        <circle
          key={i}
          cx={x0 + random(`${seed}x${i}`) * (x1 - x0)}
          cy={random(`${seed}y${i}`) * maxY}
          r={1 + random(`${seed}r${i}`) * 2.4}
          fill="#fff"
          opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 20 + i))}
        />
      ))}
    </g>
  );
};

export const Clouds: React.FC<{ y?: number; count?: number; color?: string; speed?: number; seed?: string; opacity?: number }> = ({
  y = 200,
  count = 5,
  color = "#ffffff",
  speed = 0.4,
  seed = "cl",
  opacity = 0.9,
}) => {
  const f = useCurrentFrame();
  return (
    <g opacity={opacity}>
      {Array.from({ length: count }, (_, i) => {
        const w = 160 + random(`${seed}w${i}`) * 200;
        const x = ((random(`${seed}x${i}`) * 2800 + f * speed * (0.6 + random(`${seed}s${i}`))) % 2800) - 450;
        const cy = y + (random(`${seed}y${i}`) - 0.5) * 160;
        return (
          <g key={i} transform={`translate(${x} ${cy})`}>
            <ellipse cx={0} cy={0} rx={w * 0.5} ry={w * 0.16} fill={color} />
            <circle cx={-w * 0.15} cy={-w * 0.1} r={w * 0.17} fill={color} />
            <circle cx={w * 0.1} cy={-w * 0.14} r={w * 0.21} fill={color} />
          </g>
        );
      })}
    </g>
  );
};

// ─── Núi / đồi ───
const ridge = (seed: string, base: number, x0: number, x1: number, minH: number, maxH: number, kind: "karst" | "peak" | "hill") => {
  let d = `M ${x0} ${base + 600} L ${x0} ${base}`;
  let x = x0;
  let i = 0;
  while (x < x1) {
    const w = (kind === "hill" ? 260 : 90) + random(`${seed}w${i}`) * (kind === "hill" ? 300 : 140);
    const h = minH + random(`${seed}h${i}`) * (maxH - minH);
    const lean = (random(`${seed}l${i}`) - 0.5) * w * 0.5;
    if (kind === "karst") {
      d += ` C ${x - 10} ${base - h * 1.05} ${x + w * 0.35 + lean} ${base - h * 1.25} ${x + w * 0.55 + lean} ${base - h}`;
      d += ` C ${x + w * 0.8 + lean} ${base - h * 0.8} ${x + w + 8} ${base - h * 0.6} ${x + w} ${base}`;
    } else if (kind === "peak") {
      d += ` L ${x + w * 0.5 + lean} ${base - h} L ${x + w} ${base}`;
    } else {
      d += ` Q ${x + w * 0.5} ${base - h * 2} ${x + w} ${base}`;
    }
    x += w * (kind === "hill" ? 0.8 : 0.75 + random(`${seed}g${i}`) * 0.5);
    i++;
  }
  return d + ` L ${x1 + 300} ${base} L ${x1 + 300} ${base + 600} Z`;
};

// Núi đá vôi (Hạ Long, Tràng An, Quế Lâm) — hợp lịch sử Việt, kiếm hiệp.
export const Karst: React.FC<{ base: number; far?: string; mid?: string; seed?: string } & Span> = ({ base, far = C.karstFar, mid = C.karstMid, seed = "k", x0 = -1200, x1 = 3100 }) => (
  <g>
    <path d={ridge(`${seed}far`, base, x0, x1, 120, 300, "karst")} fill={far} />
    <path d={ridge(`${seed}mid`, base + 20, x0 + 60, x1, 60, 190, "karst")} fill={mid} />
  </g>
);

// Núi nhọn, có tuyết trên đỉnh — giả tưởng, phiêu lưu.
export const Peaks: React.FC<{ base: number; color?: string; snow?: boolean; seed?: string; minH?: number; maxH?: number } & Span> = ({
  base,
  color = "#7f8fa6",
  snow = true,
  seed = "pk",
  minH = 200,
  maxH = 420,
  x0 = -1200,
  x1 = 3100,
}) => {
  const d = ridge(seed, base, x0, x1, minH, maxH, "peak");
  return (
    <g>
      <defs>
        <clipPath id={`snow${seed}`}>
          <rect x={x0} y={base - maxH - 10} width={x1 - x0 + 600} height={(maxH - minH) * 0.55 + 40} />
        </clipPath>
      </defs>
      <path d={d} fill={color} />
      {snow && <path d={d} fill="#f4f7fb" clipPath={`url(#snow${seed})`} />}
    </g>
  );
};

export const Hills: React.FC<{ base: number; color?: string; seed?: string; minH?: number; maxH?: number } & Span> = ({
  base,
  color = C.grass,
  seed = "hl",
  minH = 40,
  maxH = 110,
  x0 = -1200,
  x1 = 3100,
}) => <path d={ridge(seed, base, x0, x1, minH, maxH, "hill")} fill={color} />;

// Mặt đất phẳng có viền mực.
export const Ground: React.FC<{ y: number; color?: string; outline?: boolean } & Span> = ({ y, color = "#d9c9a3", outline = true, x0 = -1200, x1 = 3100 }) => (
  <rect x={x0} y={y} width={x1 - x0} height={1600} fill={color} stroke={outline ? INK : "none"} strokeWidth={6} />
);

// Cồn cát sa mạc.
export const Dunes: React.FC<{ base: number; seed?: string } & Span> = ({ base, seed = "dn", x0 = -1200, x1 = 3100 }) => (
  <g>
    <path d={ridge(`${seed}a`, base, x0, x1, 60, 160, "hill")} fill="#e8c27a" />
    <path d={ridge(`${seed}b`, base + 60, x0 + 100, x1, 40, 120, "hill")} fill="#d9a85c" />
  </g>
);

// ─── Cây cối ───
export type TreeKind = "pine" | "round" | "palm" | "bamboo" | "dead" | "willow";
export const Tree: React.FC<{ kind: TreeKind; x: number; y: number; s?: number; color?: string; seed?: number }> = ({ kind, x, y, s = 1, color, seed = 0 }) => {
  const f = useCurrentFrame();
  const sway = Math.sin((f + seed * 17) / 25) * 3;
  const k = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`rotate(${sway})`}>
        {kind === "pine" && (
          <>
            <rect x={-10} y={-60} width={20} height={60} fill="#5a3519" {...k} />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M ${-90 + i * 18} ${-50 - i * 70} L 0 ${-170 - i * 70} L ${90 - i * 18} ${-50 - i * 70} Z`} fill={color ?? "#3f6b4a"} {...k} />
            ))}
          </>
        )}
        {kind === "round" && (
          <>
            <path d="M -12 0 L -8 -110 L 8 -110 L 12 0 Z" fill="#6b4426" {...k} />
            <circle cx={0} cy={-170} r={85} fill={color ?? "#5f9a52"} {...k} />
            <circle cx={-55} cy={-130} r={50} fill={color ?? "#5f9a52"} {...k} />
            <circle cx={55} cy={-135} r={55} fill={color ?? "#5f9a52"} {...k} />
          </>
        )}
        {kind === "palm" && (
          <>
            <path d="M -8 0 C -4 -100 12 -200 30 -280 L 46 -276 C 30 -200 14 -100 10 0 Z" fill="#8a6239" {...k} />
            {[-150, -110, -60, -20, 20].map((a, i) => (
              <path key={i} d="M 0 0 C 50 -30 110 -20 160 30 C 100 0 50 0 0 0 Z" transform={`translate(38 -278) rotate(${a + sway * 2})`} fill={color ?? "#4f8a3c"} {...k} />
            ))}
          </>
        )}
        {kind === "bamboo" && (
          <>
            {[-30, 0, 28].map((dx, i) => (
              <g key={i}>
                <rect x={dx - 7} y={-420 + i * 40} width={14} height={420 - i * 40} fill={color ?? "#7aa35a"} {...k} strokeWidth={4} />
                {Array.from({ length: 6 }, (_, j) => (
                  <line key={j} x1={dx - 8} x2={dx + 8} y1={-60 - j * 60} y2={-60 - j * 60} stroke={INK} strokeWidth={4} />
                ))}
                <path d={`M ${dx} ${-380 + i * 40} q 40 -10 70 10 q -40 6 -70 -10 Z`} fill="#5f8a45" {...k} strokeWidth={3} />
                <path d={`M ${dx} ${-300 + i * 30} q -40 -10 -70 10 q 40 6 70 -10 Z`} fill="#5f8a45" {...k} strokeWidth={3} />
              </g>
            ))}
          </>
        )}
        {kind === "dead" && (
          <path d="M -10 0 L -6 -160 L -60 -230 M -6 -160 L 10 -260 L 50 -310 M 8 -200 L 70 -230" fill="none" stroke={color ?? "#2a2320"} strokeWidth={16} strokeLinecap="round" />
        )}
        {kind === "willow" && (
          <>
            <path d="M -14 0 C -10 -80 -20 -150 0 -200 L 16 -200 C 10 -150 14 -80 14 0 Z" fill="#5a3b22" {...k} />
            <ellipse cx={8} cy={-230} rx={120} ry={60} fill={color ?? "#7fb069"} {...k} />
            {Array.from({ length: 9 }, (_, i) => (
              <path key={i} d={`M ${-100 + i * 26} -220 q ${sway * 3} 90 ${sway} 170`} fill="none" stroke={color ?? "#7fb069"} strokeWidth={10} strokeLinecap="round" />
            ))}
          </>
        )}
      </g>
    </g>
  );
};

// Hàng cây (rừng) theo seed.
export const Forest: React.FC<{ y: number; kind?: TreeKind; count?: number; scale?: number; seed?: string; color?: string } & Span> = ({
  y,
  kind = "pine",
  count = 14,
  scale = 1,
  seed = "fr",
  color,
  x0 = -300,
  x1 = 2220,
}) => (
  <g>
    {Array.from({ length: count }, (_, i) => (
      <Tree
        key={i}
        kind={kind}
        x={x0 + ((i + random(`${seed}${i}`) * 0.6) / count) * (x1 - x0)}
        y={y + random(`${seed}y${i}`) * 20}
        s={scale * (0.8 + random(`${seed}s${i}`) * 0.4)}
        color={color}
        seed={i}
      />
    ))}
  </g>
);

// Path dãy núi đá vôi thô (dùng khi cần tô gradient riêng, vd tranh thuỷ mặc).
export const karstPath = (seed: string, base: number, x0: number, x1: number, minH: number, maxH: number) => ridge(seed, base, x0, x1, minH, maxH, "karst");
