// VỆT CHUYỂN ĐỘNG: vệt sáng/khói đuôi phía sau vật đang bay hoặc lướt (bay về trời, phi ngựa, phép thuật).
// Truyền HÀM vị trí theo frame — vệt được dựng lại từ các vị trí quá khứ nên luôn xác định theo frame.
//   <MotionTrail path={(f) => [x(f), y(f)]} length={20} color="#ffe28a" width={60} sparkles />
import React from "react";
import { random, useCurrentFrame } from "remotion";

export const MotionTrail: React.FC<{
  path: (f: number) => [number, number];
  length?: number; // số frame quá khứ
  color?: string;
  width?: number; // độ dày ở đầu vệt
  from?: number; // chỉ vẽ từ frame này
  sparkles?: boolean;
  opacity?: number;
}> = ({ path, length = 18, color = "#ffe28a", width = 50, from = 0, sparkles = false, opacity = 0.75 }) => {
  const f = useCurrentFrame();
  if (f < from) return null;
  const n = Math.min(length, f - from);
  const pts = Array.from({ length: n + 1 }, (_, i) => path(f - i));
  return (
    <g opacity={opacity}>
      {pts.slice(0, -1).map(([x, y], i) => {
        const [x2, y2] = pts[i + 1];
        const t = i / Math.max(1, n);
        return <line key={i} x1={x} y1={y} x2={x2} y2={y2} stroke={color} strokeWidth={width * (1 - t)} strokeLinecap="round" opacity={1 - t} />;
      })}
      {sparkles &&
        pts.map(([x, y], i) =>
          i % 3 === 1 ? (
            <circle key={`s${i}`} cx={x + (random(`tr${f - i}`) - 0.5) * width * 1.6} cy={y + (random(`ty${f - i}`) - 0.5) * width * 1.6} r={4 + random(`trr${f - i}`) * 6} fill="#fff6c8" opacity={1 - i / (n + 1)} />
          ) : null,
        )}
    </g>
  );
};
