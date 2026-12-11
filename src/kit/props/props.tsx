// Đạo cụ vẽ tay: cọc, cờ, icon (Iconify đã duyệt giấy phép), avatar DiceBear (CC0) cho đám đông.
import React from "react";
import { useCurrentFrame } from "remotion";
import { createAvatar } from "@dicebear/core";
import * as collection from "@dicebear/collection";
import { C, INK } from "../core/palettes";
import ICONS from "./icons.generated.json";

// Cọc gỗ đẽo nhọn bịt sắt. Gốc = mũi sắt.
export const Stake: React.FC<{ x: number; y: number; lean: number; length?: number }> = ({ x, y, lean, length = 520 }) => (
  <g transform={`translate(${x} ${y}) rotate(${lean})`}>
    <rect x={-13} y={36} width={26} height={length} fill={C.wood} stroke={INK} strokeWidth={5} />
    <path d="M -6 70 L -6 200 M 5 120 L 5 260" stroke={C.woodDark} strokeWidth={3} />
    <path d="M -13 40 L 0 0 L 13 40 Z" fill="#4a4d52" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-15} y={38} width={30} height={10} fill="#33363a" stroke={INK} strokeWidth={3} />
  </g>
);

// Lá cờ phấp phới. Gốc = đỉnh cán cờ, cờ bay sang phải. text: chữ Hán/Việt trên cờ.
export const Flag: React.FC<{ x: number; y: number; w: number; h: number; color: string; text?: string; textColor?: string; seed?: number }> = ({
  x,
  y,
  w,
  h,
  color,
  text = "",
  textColor = C.gold,
  seed = 0,
}) => {
  const frame = useCurrentFrame();
  const wave = (t: number) => Math.sin(frame * 0.25 + seed - t * 4) * h * 0.1 * t;
  const top = Array.from({ length: 9 }, (_, i) => `${(w * i) / 8} ${wave(i / 8)}`).join(" L ");
  const bottom = Array.from({ length: 9 }, (_, i) => `${(w * (8 - i)) / 8} ${h + wave((8 - i) / 8)}`).join(" L ");
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M ${top} L ${bottom} Z`} fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {text && (
        <text x={w * 0.48} y={h * 0.5 + wave(0.5)} fontSize={h * 0.6} fontWeight={700} fill={textColor} textAnchor="middle" dominantBaseline="central" fontFamily="'Microsoft YaHei', 'SimSun', serif">
          {text}
        </text>
      )}
    </g>
  );
};

// Icon từ icons.generated.json. Thêm icon: `node scripts/icons.mjs search <tu-khoa>` rồi `add bo:ten`.
type IconEntry = { body: string; width: number; height: number; license: string; credit: string | null };
export const Icon: React.FC<{ name: string; x: number; y: number; size: number; rotate?: number; flip?: boolean; color?: string }> = ({ name, x, y, size, rotate = 0, flip, color }) => {
  const icon = (ICONS as Record<string, IconEntry>)[name];
  if (!icon) throw new Error(`Icon "${name}" chưa có. Chạy: node scripts/icons.mjs add ${name}`);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) ${flip ? "scale(-1 1)" : ""}`} color={color}>
      <svg x={-size / 2} y={-size / 2} width={size} height={size} viewBox={`0 0 ${icon.width} ${icon.height}`} dangerouslySetInnerHTML={{ __html: icon.body }} />
    </g>
  );
};
export const iconCredits = (names: string[]) =>
  Array.from(new Set(names.map((n) => (ICONS as Record<string, IconEntry>)[n]?.credit).filter(Boolean))) as string[];

// Avatar DiceBear — mặc định CHỈ cho phép style CC0 (không cần ghi nguồn). Dùng cho đám đông, khán giả, danh sách top 10.
export const CC0_AVATAR_STYLES = ["notionists", "lorelei", "openPeeps", "thumbs", "pixelArt", "notionistsNeutral", "loreleiNeutral"] as const;
export type AvatarStyle = (typeof CC0_AVATAR_STYLES)[number];
const avatarCache: Record<string, string> = {};
export const Avatar: React.FC<{ style?: AvatarStyle; seed: string; x: number; y: number; size: number; bg?: string }> = ({ style = "notionists", seed, x, y, size, bg }) => {
  const key = `${style}:${seed}:${bg ?? ""}`;
  if (!avatarCache[key]) {
    const st = (collection as unknown as Record<string, Parameters<typeof createAvatar>[0]>)[style];
    avatarCache[key] = createAvatar(st, { seed, ...(bg ? { backgroundColor: [bg.replace("#", "")] } : {}) }).toDataUri();
  }
  return <image href={avatarCache[key]} x={x - size / 2} y={y - size / 2} width={size} height={size} />;
};
