// Sông / biển: mặt nước gợn sóng, đường bọt sóng. Dùng 2 lớp: nước phía sau vật + lớp nước trước (trong mờ) để che phần chìm.
import React from "react";
import { useCurrentFrame } from "remotion";
import { C } from "../core/palettes";

const yAt = (x: number, level: number, amp: number, len: number, phase: number) =>
  level + amp * Math.sin((x / len) * Math.PI * 2 + phase) + amp * 0.4 * Math.sin((x / len) * 5.3 + phase * 1.7);

export const wavePath = (level: number, amp: number, len: number, phase: number, x0 = -1200, x1 = 3100, bottom = 1800) => {
  let d = `M ${x0} ${bottom} L ${x0} ${yAt(x0, level, amp, len, phase)}`;
  for (let x = x0; x <= x1; x += 24) d += ` L ${x} ${yAt(x, level, amp, len, phase).toFixed(1)}`;
  return d + ` L ${x1} ${bottom} Z`;
};

export const waveLine = (level: number, amp: number, len: number, phase: number, x0 = -1200, x1 = 3100) => {
  let d = `M ${x0} ${yAt(x0, level, amp, len, phase)}`;
  for (let x = x0; x <= x1; x += 24) d += ` L ${x} ${yAt(x, level, amp, len, phase).toFixed(1)}`;
  return d;
};

// Mặt nước hoàn chỉnh: thân nước + đường bọt + vài vệt sóng. opacity < 1 để thấy vật chìm bên dưới.
export const Water: React.FC<{ level: number; color?: string; foam?: string; amp?: number; speed?: number; opacity?: number; streaks?: boolean }> = ({
  level,
  color = C.water,
  foam = C.foam,
  amp = 6,
  speed = 0.08,
  opacity = 1,
  streaks = true,
}) => {
  const f = useCurrentFrame();
  return (
    <g>
      <path d={wavePath(level, amp, 280, f * speed)} fill={color} opacity={opacity} />
      <path d={waveLine(level, amp, 280, f * speed)} fill="none" stroke={foam} strokeWidth={5} opacity={0.85} />
      {streaks &&
        [60, 140].map((dy, i) => (
          <path key={i} d={waveLine(level + dy, amp * 0.6, 220 + i * 40, f * speed * 1.2 + i * 2)} fill="none" stroke={foam} strokeWidth={4} opacity={0.35 - i * 0.1} />
        ))}
    </g>
  );
};
