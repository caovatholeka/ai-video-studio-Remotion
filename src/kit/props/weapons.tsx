// Các đạo cụ vũ khí thời Hai Bà Trưng & chiến trận Lạc Việt vs Đông Hán
// Chuẩn phong cách Remotion kit: INK nét vẽ, chuyển động xác định theo frame
import React from "react";
import { useCurrentFrame } from "remotion";
import { INK } from "../core/palettes";

const k = { stroke: INK, strokeWidth: 6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const kThin = { stroke: INK, strokeWidth: 3.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// ── 1. GIÁO ĐỒNG ĐÔNG SƠN (DongSonSpear) ──
export const DongSonSpear: React.FC<{ x?: number; y?: number; scale?: number; angle?: number; ribbon?: boolean }> = ({
  x = 0,
  y = 0,
  scale = 1,
  angle = 45,
  ribbon = true,
}) => {
  const frame = useCurrentFrame();
  const sway = ribbon ? Math.sin((frame + 5) * 0.2) * 15 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${angle})`}>
      {/* Cán giáo tre/gỗ dài */}
      <line x1="0" y1="180" x2="0" y2="-120" stroke="#78350f" strokeWidth={10} strokeLinecap="round" />
      <line x1="0" y1="180" x2="0" y2="-120" stroke={INK} strokeWidth={3} />
      {/* Mũi giáo đồng hình búp sen / lá lúa sắc nhọn */}
      <path d="M 0 -170 L 16 -120 L 6 -110 L -6 -110 L -16 -120 Z" fill="#fbbf24" {...k} />
      <line x1="0" y1="-165" x2="0" y2="-112" stroke="#ffffff" strokeWidth={3} />
      {/* Dải lụa đỏ thắm phấp phới dưới họng giáo */}
      {ribbon && (
        <path
          d={`M 0 -110 C ${20 + sway} -95 ${15 - sway} -70 ${35 + sway} -55 C ${15 + sway} -60 ${10 - sway} -85 0 -105 Z`}
          fill="#dc2626"
          {...kThin}
        />
      )}
    </g>
  );
};

// ── 2. KHIÊN ĐỒNG ĐÔNG SƠN (DongSonShield) ──
export const DongSonShield: React.FC<{ x?: number; y?: number; scale?: number; seed?: number }> = ({
  x = 0,
  y = 0,
  scale = 1,
  seed = 0,
}) => {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Thân khiên tròn bằng đồng */}
      <circle cx={0} cy={0} r={55} fill="#d97706" {...k} />
      <circle cx={0} cy={0} r={46} fill="#fbbf24" stroke={INK} strokeWidth={4} />
      {/* Tâm mặt trời Đông Sơn 8 tia */}
      <circle cx={0} cy={0} r={16} fill="#b45309" stroke={INK} strokeWidth={3} />
      {Array.from({ length: 8 }).map((_, i) => {
        const rad = (i * 45 * Math.PI) / 180;
        return (
          <line
            key={i}
            x1={Math.cos(rad) * 16}
            y1={Math.sin(rad) * 16}
            x2={Math.cos(rad) * 32}
            y2={Math.sin(rad) * 32}
            stroke="#78350f"
            strokeWidth={4}
            strokeLinecap="round"
          />
        );
      })}
      {/* Vành hoa văn răng cưa đồng */}
      <circle cx={0} cy={0} r={38} fill="none" stroke="#78350f" strokeWidth={3} strokeDasharray="6 6" />
    </g>
  );
};

// ── 3. KHIÊN SẮT QUÂN HÁN (HanShield) ──
export const HanShield: React.FC<{ x?: number; y?: number; scale?: number }> = ({ x = 0, y = 0, scale = 1 }) => {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Khiên chữ nhật góc lượn bọc thép */}
      <rect x="-35" y="-65" width="70" height="130" rx="12" fill="#334155" {...k} />
      <rect x="-28" y="-58" width="56" height="116" rx="8" fill="#475569" stroke={INK} strokeWidth={3} />
      {/* Ốp đồng gia cố tâm khiên */}
      <polygon points="0,-25 22,0 0,25 -22,0" fill="#b45309" stroke={INK} strokeWidth={3} />
      <circle cx={0} cy={0} r={7} fill="#facc15" stroke={INK} strokeWidth={2} />
      {/* Đinh tán bốn góc */}
      {[-20, 20].map((dx) =>
        [-45, 45].map((dy) => (
          <circle key={`${dx}-${dy}`} cx={dx} cy={dy} r={4} fill="#94a3b8" stroke={INK} strokeWidth={2} />
        ))
      )}
    </g>
  );
};

// ── 4. MƯA TÊN SA TRƯỜNG (ArrowVolley) ──
export const ArrowVolley: React.FC<{ count?: number; fromLeft?: boolean; speed?: number }> = ({
  count = 12,
  fromLeft = true,
  speed = 45,
}) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: count }).map((_, i) => {
        const offset = i * 65;
        const progress = ((frame * speed + offset * 18) % 2600) - 200;
        const startX = fromLeft ? progress : 1920 - progress;
        const startY = 120 + ((i * 87) % 600) + (progress * 0.22);
        const arrowAngle = fromLeft ? 22 : 158;

        return (
          <g key={i} transform={`translate(${startX} ${startY}) rotate(${arrowAngle})`}>
            {/* Vệt mờ tốc độ xé gió */}
            <line x1="-90" y1="0" x2="-25" y2="0" stroke="#fef08a" strokeWidth={3} opacity={0.6} />
            {/* Thân tên tre */}
            <line x1="-40" y1="0" x2="25" y2="0" stroke="#5a3519" strokeWidth={5} strokeLinecap="round" />
            {/* Lông tên đuôi */}
            <path d="M -40 0 L -55 -8 L -48 0 L -55 8 Z" fill="#dc2626" />
            {/* Mũi tên đồng nhọn */}
            <path d="M 25 -6 L 42 0 L 25 6 Z" fill="#d97706" stroke={INK} strokeWidth={2} />
          </g>
        );
      })}
    </g>
  );
};

// ── 5. HIỆU ỨNG BINH KHÍ TÓE LỬA (WeaponClash) ──
export const WeaponClash: React.FC<{ x: number; y: number; atFrame?: number }> = ({ x, y, atFrame = 0 }) => {
  const frame = useCurrentFrame();
  const rel = frame - atFrame;
  if (rel < 0 || rel > 18) return null;

  const scale = 0.5 + rel * 0.12;
  const op = Math.max(0, 1 - rel / 18);

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={op}>
      {/* Vòng hào quang nổ tung */}
      <circle cx={0} cy={0} r={45} fill="#ffffff" />
      <circle cx={0} cy={0} r={75} fill="#fde047" opacity={0.7} />
      {/* Tia chém xé toạc màn hình */}
      <line x1="-120" y1="-80" x2="120" y2="80" stroke="#ffffff" strokeWidth={10} strokeLinecap="round" />
      <line x1="-80" y1="120" x2="80" y2="-120" stroke="#facc15" strokeWidth={8} strokeLinecap="round" />
      {/* Các tia lửa văng ra */}
      {Array.from({ length: 8 }).map((_, i) => {
        const rad = (i * 45 * Math.PI) / 180;
        const dist = 30 + rel * 8;
        return (
          <circle
            key={i}
            cx={Math.cos(rad) * dist}
            cy={Math.sin(rad) * dist}
            r={6}
            fill="#ea580c"
            stroke="#fef08a"
            strokeWidth={2}
          />
        );
      })}
    </g>
  );
};
