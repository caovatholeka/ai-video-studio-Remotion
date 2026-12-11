// CẬN CẢNH NHANH: chèn một khung cận mặt / đặc tả lên trên cảnh đang chạy, rồi trở về cảnh rộng (skill dao-dien-hinh-anh mục 3).
// Hai cách lấy cận cảnh:
//   1) Đẩy máy quay vào chính nhân vật trong cảnh: shotCam(x, ground, scale, "can") trong kit/core/anim — giữ nguyên bối cảnh.
//   2) Khung CloseUp riêng (file này): nền đơn giản theo tâm trạng + nhân vật bán thân to (CloseUpFace) hoặc vật đặc tả (children tự vẽ).
//      Hợp với: câu nói quan trọng, nét mặt đổi (sợ, giận, nhận ra), vật then chốt (lá thư, dấu vân tay, con dao, chiếc nhẫn).
//
//   <CloseUp f={f} from={a} to={b} enter="iris" focus={toScreen(cam, x, y - 300)} mood="tense">
//     <CloseUpFace costume={THAM_TU} face="Suspicious" talking={isTalking} />
//   </CloseUp>
// Đặt SAU lớp cảnh (trong cùng AbsoluteFill), trước phụ đề.
import React from "react";
import { AbsoluteFill } from "remotion";
import { clamp, easeInOut, easeOut, ip } from "../core/anim";
import { INK } from "../core/palettes";
import { Bust, BustProps, placeBust } from "../characters/bust/Bust";

export type CloseUpMood = "neutral" | "warm" | "tense" | "dark" | "magic" | "cold";
const MOOD: Record<CloseUpMood, [string, string]> = {
  neutral: ["#f3ead7", "#d8c9a8"],
  warm: ["#ffe2b8", "#e39a5b"],
  tense: ["#f2c9a5", "#9c3d2e"],
  dark: ["#3a3f52", "#0e1018"],
  magic: ["#fff3c4", "#a77bd8"],
  cold: ["#dcecf5", "#6f8ea8"],
};

export const CloseUp: React.FC<{
  f: number;
  from: number;
  to: number;
  enter?: "cut" | "iris" | "push";
  exit?: "cut" | "iris" | "push";
  focus?: [number, number] | number[]; // điểm trên MÀN HÌNH nơi chủ thể đứng trong cảnh rộng → iris mở ra/thu vào từ đó (giữ mạch nhìn)
  mood?: CloseUpMood;
  bg?: string; // màu nền tự chọn (thay mood)
  lines?: boolean; // tia tập trung (khoảnh khắc căng, nhận ra)
  dur?: number; // số frame chuyển vào/ra
  children: React.ReactNode;
}> = ({ f, from, to, enter = "iris", exit = "cut", focus = [960, 540], mood = "neutral", bg, lines, dur = 10, children }) => {
  if (f < from || f >= to) return null;
  const [fx, fy] = focus as [number, number];
  const tin = clamp((f - from) / dur, 0, 1);
  const tout = clamp((to - f) / dur, 0, 1);
  const kIn = enter === "cut" ? 1 : easeOut(tin);
  const kOut = exit === "cut" ? 1 : easeInOut(tout);
  const R = 2300;
  const iris = (enter === "iris" ? kIn : 1) * (exit === "iris" ? kOut : 1);
  const push = (enter === "push" ? kIn : 1) * (exit === "push" ? kOut : 1);
  const [c0, c1] = MOOD[mood];
  const id = `cu${from}`;
  // hiệu ứng "đẩy": khung cận phóng từ nhỏ ra đầy màn hình, lấy tâm ở focus
  const pushT = enter === "push" || exit === "push" ? `translate(${fx * (1 - push)} ${fy * (1 - push)}) scale(${0.25 + 0.75 * push})` : "";
  return (
    <AbsoluteFill style={{ opacity: enter === "push" || exit === "push" ? clamp(push * 1.6, 0, 1) : 1 }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <defs>
          <radialGradient id={`${id}g`} cx="50%" cy="45%" r="75%">
            <stop offset="0%" stopColor={bg ?? c0} />
            <stop offset="100%" stopColor={bg ?? c1} />
          </radialGradient>
          <clipPath id={`${id}c`}>
            <circle cx={ip(iris, [0, 1], [fx, 960])} cy={ip(iris, [0, 1], [fy, 540])} r={iris * R} />
          </clipPath>
        </defs>
        <g clipPath={iris < 1 ? `url(#${id}c)` : undefined} transform={pushT}>
          <rect x={0} y={0} width={1920} height={1080} fill={`url(#${id}g)`} />
          {lines &&
            Array.from({ length: 36 }, (_, i) => {
              const a = (i / 36) * Math.PI * 2 + (i % 3) * 0.04;
              return (
                <line key={i} x1={960 + Math.cos(a) * 560} y1={500 + Math.sin(a) * 420} x2={960 + Math.cos(a) * 1300} y2={500 + Math.sin(a) * 1000}
                  stroke={INK} strokeOpacity={0.14} strokeWidth={6 + (i % 4) * 5} />
              );
            })}
          {children}
          {iris < 1 && <circle cx={ip(iris, [0, 1], [fx, 960])} cy={ip(iris, [0, 1], [fy, 540])} r={iris * R} fill="none" stroke={INK} strokeWidth={14} />}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// Mặt nhân vật trong khung cận: Bust phóng to, đầu chiếm ~45% chiều cao khung.
// side: đặt giữa hoặc lệch trái/phải (lệch → chừa chỗ cho bong bóng thoại hoặc vật đặc tả bên cạnh).
// size: "can" (đầu + vai) | "dacTa" (gần kín mặt).
export const CloseUpFace: React.FC<BustProps & { side?: "center" | "left" | "right"; size?: "can" | "dacTa"; nudge?: number }> = ({
  side = "center",
  size = "can",
  nudge = 0,
  ...bust
}) => {
  const s = size === "dacTa" ? 1.65 : 1.0;
  const x = side === "left" ? 620 : side === "right" ? 1300 : 960;
  const headCenterY = size === "dacTa" ? 560 : 470;
  const shoulderY = headCenterY + (620 - 285) * s + nudge;
  return <Bust {...bust} transform={placeBust(x, shoulderY, s)} />;
};

// Đặc tả một VẬT: vật vẽ trong hộp 0..1000 được đặt giữa khung, cao `size` px, có xoay nhẹ và lắc "phát hiện" lúc xuất hiện.
export const CloseUpObject: React.FC<{ f: number; from: number; size?: number; children: React.ReactNode; tilt?: number }> = ({ f, from, size = 700, children, tilt = -4 }) => {
  const k = size / 1000;
  const pop = ip(f, [from, from + 8], [0.85, 1], easeOut);
  return <g transform={`translate(960 ${520}) rotate(${tilt}) scale(${k * pop}) translate(-500 -500)`}>{children}</g>;
};
