import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { geoMercator, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology } from "topojson-specification";
import landTopo from "world-atlas/land-50m.json";
import { PaperBg } from "../../../kit/scenery/paper";
import { C } from "../../../kit/core/palettes";
import { camT, easeInOut, ip } from "../../../kit/core/anim";
import { font } from "../../../kit/core/fonts";

// Bản đồ tính một lần lúc nạp module (Natural Earth 1:50m, phạm vi công cộng).
const topo = landTopo as unknown as Topology;
const projection = geoMercator().fitExtent(
  [
    [80, 60],
    [1840, 1020],
  ],
  { type: "MultiPoint", coordinates: [[102.8, 16.8], [116.8, 25.2]] },
);
projection.clipExtent([
  [-400, -400],
  [2320, 1480],
]);
const LAND_D = geoPath(projection)(feature(topo, topo.objects.land) as any) ?? "";
const P = (lon: number, lat: number) => projection([lon, lat]) as [number, number];

// Đường thuỷ quân Nam Hán: Quảng Châu → ven biển → eo Quỳnh Châu → vịnh → cửa Bạch Đằng.
const ROUTE_LL: [number, number][] = [
  [113.27, 23.1],
  [113.55, 22.55],
  [112.4, 21.6],
  [111.1, 21.2],
  [110.7, 20.45],
  [110.2, 20.14],
  [109.55, 20.4],
  [108.7, 21.0],
  [107.7, 20.85],
  [106.92, 20.8],
];

const densify = (pts: [number, number][], n = 16) => {
  const out: [number, number][] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let k = 0; k < n; k++) {
      const t = k / n;
      const t2 = t * t;
      const t3 = t2 * t;
      const f = (a: number, b: number, c: number, d: number) =>
        0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
};

const ROUTE = densify(ROUTE_LL.map(([lon, lat]) => P(lon, lat)));
const CUM = ROUTE.reduce<number[]>((acc, p, i) => {
  acc.push(i === 0 ? 0 : acc[i - 1] + Math.hypot(p[0] - ROUTE[i - 1][0], p[1] - ROUTE[i - 1][1]));
  return acc;
}, []);
const TOTAL = CUM[CUM.length - 1];

const pointAt = (progress: number) => {
  const L = Math.max(0, Math.min(1, progress)) * TOTAL;
  let i = CUM.findIndex((c) => c >= L);
  if (i <= 0) i = 1;
  const t = (L - CUM[i - 1]) / Math.max(1e-6, CUM[i] - CUM[i - 1]);
  const x = ROUTE[i - 1][0] + (ROUTE[i][0] - ROUTE[i - 1][0]) * t;
  const y = ROUTE[i - 1][1] + (ROUTE[i][1] - ROUTE[i - 1][1]) * t;
  return { x, y, i, dx: ROUTE[i][0] - ROUTE[i - 1][0] };
};

const QC = P(113.27, 23.13);
const BD = P(106.88, 20.86);

const MiniShip: React.FC<{ x: number; y: number; flip: boolean; s?: number }> = ({ x, y, flip, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M -26 -4 L 26 -6 L 18 8 L -18 8 Z" fill={C.hanBlue} stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
    <path d="M -6 -6 L -6 -40 L 16 -10 Z" fill={C.paperLight} stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
  </g>
);

const Label: React.FC<{ x: number; y: number; text: string; size: number; opacity: number; color?: string; spacing?: number; italic?: boolean }> = ({
  x,
  y,
  text,
  size,
  opacity,
  color = C.ink,
  spacing = 6,
  italic,
}) => (
  <text
    x={x}
    y={y}
    fontSize={size}
    fontFamily={font("title")}
    fontWeight={700}
    fontStyle={italic ? "italic" : "normal"}
    letterSpacing={spacing}
    textAnchor="middle"
    fill={color}
    opacity={opacity}
    stroke={C.paperLight}
    strokeWidth={size * 0.18}
    paintOrder="stroke"
  >
    {text}
  </text>
);

export const MapScene: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = ip(frame, [24, 200], [0, 1], easeInOut);
  const head = pointAt(progress);
  const shown = ROUTE.slice(0, head.i).concat([[head.x, head.y]]);
  const zoom = ip(frame, [0, 200, 300], [1.0, 1.05, 1.55], easeInOut);
  const cx = ip(frame, [0, 200, 300], [960, 940, BD[0] + 120], easeInOut);
  const cy = ip(frame, [0, 200, 300], [540, 560, BD[1] - 30], easeInOut);
  const mark = ip(frame, [196, 214], [0, 1]);
  const pulse = (frame % 30) / 30;

  return (
    <AbsoluteFill>
      <PaperBg />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={camT(zoom, cx, cy)}>
          <rect x={-400} y={-400} width={2720} height={1880} fill="#c9d3c0" opacity={0.55} />
          {[104, 106, 108, 110, 112, 114, 116].map((lon) => {
            const a = P(lon, 15);
            const b = P(lon, 27);
            return <line key={lon} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.ink} strokeOpacity={0.12} strokeDasharray="6 10" />;
          })}
          {[18, 20, 22, 24].map((lat) => {
            const a = P(100, lat);
            const b = P(120, lat);
            return <line key={lat} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.ink} strokeOpacity={0.12} strokeDasharray="6 10" />;
          })}
          <path d={LAND_D} fill="none" stroke="#6f8579" strokeWidth={16} strokeOpacity={0.25} />
          <path d={LAND_D} fill="#f1e2bd" stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />

          <Label x={P(113.4, 24.2)[0]} y={P(113.4, 24.2)[1]} text="NAM HÁN" size={64} opacity={ip(frame, [6, 26], [0, 1])} color={C.hanBlueDark} spacing={14} />
          <Label x={P(105.3, 21.25)[0]} y={P(105.3, 21.25)[1]} text="TĨNH HẢI QUÂN" size={46} opacity={ip(frame, [14, 34], [0, 1])} color={C.redDark} spacing={10} />
          <Label x={P(113.6, 19.2)[0]} y={P(113.6, 19.2)[1]} text="BIỂN ĐÔNG" size={44} opacity={ip(frame, [20, 40, 200, 230], [0, 0.75, 0.75, 0])} color="#45685f" spacing={18} italic />

          <circle cx={QC[0]} cy={QC[1]} r={11} fill={C.hanBlueDark} stroke={C.paperLight} strokeWidth={4} />
          <Label x={QC[0] + 10} y={QC[1] - 24} text="Quảng Châu" size={34} opacity={ip(frame, [10, 28], [0, 1])} spacing={1} />

          {shown.length > 1 && (
            <polyline
              points={shown.map((p) => p.join(",")).join(" ")}
              fill="none"
              stroke={C.hanBlueDark}
              strokeWidth={7}
              strokeDasharray="22 14"
              strokeLinecap="round"
            />
          )}
          {progress > 0.02 &&
            [0.06, 0.03, 0].map((lag, k) => {
              const p = pointAt(progress - lag);
              return <MiniShip key={k} x={p.x} y={p.y} flip={p.dx < 0} s={1.15 - k * 0.1} />;
            })}

          {mark > 0 && (
            <g opacity={mark}>
              <circle cx={BD[0]} cy={BD[1]} r={18 + pulse * 46} fill="none" stroke={C.red} strokeWidth={5} opacity={1 - pulse} />
              <circle cx={BD[0]} cy={BD[1]} r={13} fill={C.red} stroke={C.paperLight} strokeWidth={4} />
              <line x1={BD[0]} y1={BD[1]} x2={BD[0]} y2={BD[1] - 90 * mark} stroke={C.ink} strokeWidth={4} />
              <path d={`M ${BD[0]} ${BD[1] - 90} l 52 14 l -52 14 Z`} fill={C.red} stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
              <Label x={BD[0] - 30} y={BD[1] + 58} text="Cửa sông Bạch Đằng" size={30} opacity={mark} color={C.redDark} spacing={1} />
            </g>
          )}
        </g>

        <g transform="translate(1760 930)" opacity={ip(frame, [200, 230], [0.75, 0])}>
          <circle r={58} fill="none" stroke={C.ink} strokeWidth={3} />
          <path d="M 0 -70 L 12 0 L 0 70 L -12 0 Z" fill={C.ink} />
          <path d="M -70 0 L 0 12 L 70 0 L 0 -12 Z" fill={C.ink} opacity={0.5} />
          <text y={-80} textAnchor="middle" fontFamily={font("title")} fontWeight={700} fontSize={28} fill={C.ink}>
            B
          </text>
        </g>
        <rect x={24} y={24} width={1872} height={1032} fill="none" stroke={C.ink} strokeWidth={4} opacity={0.7} />
        <rect x={38} y={38} width={1844} height={1004} fill="none" stroke={C.ink} strokeWidth={1.5} opacity={0.6} />
      </svg>
    </AbsoluteFill>
  );
};
