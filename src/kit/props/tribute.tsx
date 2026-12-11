// Đạo cụ & hiện vật cống nạp thời Bắc thuộc (dùng chung trong kit)
// Chuẩn mực Open Peeps: nét vẽ INK, màu phẳng, chuyển động theo frame, tỉ lệ chi tiết cao cho CloseUpObject / Artifact.
import React from "react";
import { useCurrentFrame } from "remotion";
import { INK } from "../core/palettes";

const k = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const kThin = { stroke: INK, strokeWidth: 4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const kThick = { stroke: INK, strokeWidth: 10, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export interface TributePearlsProps {
  x?: number;
  y?: number;
  scale?: number;
  glow?: boolean;
  seed?: number;
}

export const TributePearls: React.FC<TributePearlsProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  glow = true,
  seed = 0,
}) => {
  const frame = useCurrentFrame();
  const pulse = glow ? Math.sin((frame + seed * 9) * 0.12) : 0;
  const shimmer = glow ? Math.cos((frame + seed * 7) * 0.16) : 0;

  // Tọa độ các hạt ngọc trai rời trong tráp
  const loosePearls = [
    { cx: -80, cy: 15, r: 16, color: "#f8fafc" },
    { cx: -50, cy: 5, r: 18, color: "#fef08a" },
    { cx: -20, cy: 18, r: 17, color: "#f1f5f9" },
    { cx: 10, cy: 8, r: 19, color: "#fef9c3" },
    { cx: 40, cy: 20, r: 16, color: "#e2e8f0" },
    { cx: 70, cy: 10, r: 18, color: "#f8fafc" },
    { cx: -105, cy: 25, r: 15, color: "#e0f2fe" },
    { cx: -65, cy: 30, r: 17, color: "#f8fafc" },
    { cx: -30, cy: 32, r: 16, color: "#fef08a" },
    { cx: 5, cy: 35, r: 18, color: "#f8fafc" },
    { cx: 45, cy: 32, r: 15, color: "#f1f5f9" },
    { cx: 85, cy: 26, r: 17, color: "#fef9c3" },
    { cx: 110, cy: 18, r: 15, color: "#e2e8f0" },
    { cx: -90, cy: -2, r: 14, color: "#f1f5f9" },
    { cx: -5, cy: -5, r: 16, color: "#fef08a" },
    { cx: 55, cy: -2, r: 15, color: "#f8fafc" },
  ];

  // Chuỗi ngọc trai thứ nhất rủ xuống mép tráp bên trái
  const strandLeft = [
    { cx: -125, cy: 20, r: 12 },
    { cx: -136, cy: 34, r: 12.5 },
    { cx: -145, cy: 50, r: 13 },
    { cx: -150, cy: 68, r: 13.5 },
    { cx: -148, cy: 87, r: 14 },
    { cx: -138, cy: 104, r: 14.5 },
    { cx: -122, cy: 118, r: 15 },
    { cx: -104, cy: 126, r: 15.5 },
    { cx: -85, cy: 128, r: 16 },
  ];

  // Chuỗi ngọc trai thứ hai rủ xuống mép tráp bên phải
  const strandRight = [
    { cx: 95, cy: 25, r: 12 },
    { cx: 110, cy: 38, r: 12.5 },
    { cx: 124, cy: 54, r: 13 },
    { cx: 134, cy: 72, r: 13.5 },
    { cx: 138, cy: 92, r: 14 },
    { cx: 132, cy: 112, r: 14.5 },
    { cx: 118, cy: 128, r: 15 },
  ];

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* ── 1. Bóng đổ dưới đáy tráp sơn mài ── */}
      <ellipse cx={0} cy={155} rx={240} ry={18} fill="#000000" opacity={0.35} />

      {/* ── 2. Nắp tráp mở nghiêng về sau ── */}
      <g>
        {/* Mặt trong nắp tráp (sơn mài đỏ sẫm) */}
        <polygon
          points="-220,-15 -200,-140 200,-140 220,-15"
          fill="#581313"
          {...kThick}
        />
        {/* Khung viền chỉ vàng hoàng gia bên trong nắp tráp */}
        <polygon
          points="-200,-22 -185,-128 185,-128 200,-22"
          fill="#3f0e0e"
          stroke="#eab308"
          strokeWidth={4}
        />
        {/* Họa tiết hoa văn mây lửa chạm khắc cổ thời Chiến Quốc - Hán trên nắp */}
        <path
          d="M -130 -75 Q -80 -115 -20 -75 Q 40 -35 100 -75 Q 140 -105 160 -75"
          fill="none"
          stroke="#ca8a04"
          strokeWidth={5}
          strokeLinecap="round"
        />
        {/* Khớp bản lề đồng cổ hai bên nắp tráp */}
        <rect x={-170} y={-22} width={28} height={14} rx={3} fill="#d97706" {...kThin} />
        <rect x={142} y={-22} width={28} height={14} rx={3} fill="#d97706" {...kThin} />
      </g>

      {/* ── 3. Ngà voi cống phẩm (Cặp ngà voi uốn cong kiêu hãnh) ── */}
      <g>
        {/* Ngà voi trái: uốn cong vút lên cao sang trái */}
        <path
          d="M -40 25 C -90 -20 -180 -50 -255 -135 C -245 -95 -140 10 -20 40 Z"
          fill="#fef9c3"
          {...k}
        />
        {/* Vệt bóng ngà voi trái */}
        <path
          d="M -50 22 C -95 -15 -175 -45 -245 -125 C -225 -85 -135 15 -30 36 Z"
          fill="#fef08a"
          opacity={0.6}
        />
        {/* Ngà voi phải: uốn lượn vươn lên phía phải */}
        <path
          d="M 20 28 C 70 -15 150 -40 235 -115 C 220 -80 130 15 40 42 Z"
          fill="#fffbeb"
          {...k}
        />
        <path
          d="M 30 26 C 75 -12 145 -35 225 -105 C 205 -72 125 18 50 38 Z"
          fill="#fef3c7"
          opacity={0.65}
        />
      </g>

      {/* ── 4. Sừng tê giác cống phẩm phương Nam ── */}
      <g>
        {/* Dáng sừng tê giác cong gồ ghề quý hiếm */}
        <path
          d="M 60 25 C 75 -10 100 -50 135 -70 C 130 -35 115 10 95 32 Z"
          fill="#44403c"
          {...k}
        />
        {/* Vân sừng xám nâu */}
        <path
          d="M 68 20 C 80 -5 100 -35 128 -55 C 122 -25 110 12 90 28 Z"
          fill="#292524"
          opacity={0.7}
        />
      </g>

      {/* ── 5. Lòng tráp lót lụa gấm đỏ thắm ── */}
      <g>
        <polygon
          points="-225,-12 225,-12 215,35 -215,35"
          fill="#7f1d1d"
          {...kThin}
        />
        {/* Nếp gấp lụa gấm quý giá */}
        <path d="M -180 10 Q -100 28 -20 8 Q 60 30 140 12 Q 190 26 210 15" fill="none" stroke="#991b1b" strokeWidth={5} />
      </g>

      {/* ── 6. Vầng hào quang phát sáng của ngọc dạ minh châu ── */}
      {glow && (
        <g opacity={0.45 + pulse * 0.15}>
          <ellipse cx={-5} cy={18} rx={180 + pulse * 14} ry={60 + pulse * 8} fill="#38bdf8" opacity={0.25} />
          <ellipse cx={-5} cy={18} rx={140 + pulse * 10} ry={45 + pulse * 6} fill="#fef08a" opacity={0.35} />
          <circle cx={-15} cy={15} r={80 + pulse * 8} fill="#ffffff" opacity={0.28} />
        </g>
      )}

      {/* ── 7. Thân trước tráp sơn mài ── */}
      <g>
        {/* Khối thân tráp gỗ sơn mài đỏ sẫm phương Nam */}
        <polygon
          points="-225,25 225,25 210,145 -210,145"
          fill="#701a1a"
          {...kThick}
        />
        {/* Đai viền dát vàng trang trí quanh thân tráp */}
        <polygon
          points="-218,34 218,34 213,65 -213,65"
          fill="#854d0e"
          stroke="#eab308"
          strokeWidth={4}
        />
        <polygon
          points="-211,75 211,75 206,136 -206,136"
          fill="#450a0a"
          stroke="#ca8a04"
          strokeWidth={3}
        />

        {/* Góc bọc đồng mạ vàng gia cố 4 góc tráp */}
        <path d="M -225 25 L -190 25 L -220 70 Z" fill="#d97706" {...kThin} />
        <path d="M 225 25 L 190 25 L 220 70 Z" fill="#d97706" {...kThin} />
        <path d="M -210 145 L -180 145 L -207 105 Z" fill="#d97706" {...kThin} />
        <path d="M 210 145 L 180 145 L 207 105 Z" fill="#d97706" {...kThin} />

        {/* Khóa đồng & đĩa khóa tráp sơn mài chạm khắc tinh xảo ở giữa */}
        <circle cx={0} cy={48} r={28} fill="#d97706" {...k} />
        <circle cx={0} cy={48} r={18} fill="#f59e0b" stroke="#78350f" strokeWidth={3} />
        {/* Then cài / khóa gài hình bán nguyệt */}
        <path d="M -12 48 L 12 48 L 8 74 L -8 74 Z" fill="#b45309" {...kThin} />
        <ellipse cx={0} cy={76} rx={7} ry={6} fill="#f59e0b" stroke={INK} strokeWidth={3} />

        {/* Chân đế tráp chạm khắc vững chắc */}
        <rect x={-195} y={145} width={42} height={14} rx={4} fill="#292524" {...k} />
        <rect x={153} y={145} width={42} height={14} rx={4} fill="#292524" {...k} />
      </g>

      {/* ── 8. Chuỗi ngọc trai tràn ra ngoài miệng tráp ── */}
      {/* Chuỗi rủ bên trái */}
      <g>
        {strandLeft.map((p, i) => (
          <g key={`l-${i}`}>
            <circle cx={p.cx} cy={p.cy} r={p.r} fill="#f8fafc" {...kThin} />
            <ellipse
              cx={p.cx - p.r * 0.3}
              cy={p.cy - p.r * 0.3}
              rx={p.r * 0.32}
              ry={p.r * 0.22}
              fill="#ffffff"
            />
          </g>
        ))}
      </g>

      {/* Chuỗi rủ bên phải */}
      <g>
        {strandRight.map((p, i) => (
          <g key={`r-${i}`}>
            <circle cx={p.cx} cy={p.cy} r={p.r} fill="#f8fafc" {...kThin} />
            <ellipse
              cx={p.cx - p.r * 0.3}
              cy={p.cy - p.r * 0.3}
              rx={p.r * 0.32}
              ry={p.r * 0.22}
              fill="#ffffff"
            />
          </g>
        ))}
      </g>

      {/* ── 9. Các hạt ngọc trai biển sâu trong lòng tráp ── */}
      <g>
        {loosePearls.map((p, i) => {
          const shiftX = (i % 3 - 1) * shimmer * 2;
          const shiftY = (i % 2 === 0 ? 1 : -1) * shimmer * 1.5;
          return (
            <g key={`p-${i}`} transform={`translate(${shiftX} ${shiftY})`}>
              {/* Vầng hào quang nhẹ cho từng viên dạ minh châu */}
              {glow && i % 2 === 0 && (
                <circle cx={p.cx} cy={p.cy} r={p.r * 1.45} fill="#38bdf8" opacity={0.35 + pulse * 0.15} />
              )}
              {/* Viên ngọc trai */}
              <circle cx={p.cx} cy={p.cy} r={p.r} fill={p.color} {...kThin} />
              {/* Ánh phản chiếu bóng bề mặt ngọc */}
              <ellipse
                cx={p.cx - p.r * 0.32}
                cy={p.cy - p.r * 0.35}
                rx={p.r * 0.38}
                ry={p.r * 0.26}
                fill="#ffffff"
                opacity={0.85}
              />
              <circle
                cx={p.cx + p.r * 0.3}
                cy={p.cy + p.r * 0.3}
                r={p.r * 0.14}
                fill="#ffffff"
                opacity={0.65}
              />
            </g>
          );
        })}
      </g>

      {/* ── 10. Tia sáng lấp lánh điểm xuyết (Sparkles) ── */}
      {glow && (
        <g opacity={0.7 + pulse * 0.3}>
          {[
            { x: -50, y: -20, s: 14 },
            { x: 30, y: 0, s: 12 },
            { x: -140, y: 70, s: 11 },
            { x: 80, y: -10, s: 13 },
            { x: -10, y: 20, s: 15 },
          ].map((sp, i) => (
            <g key={`sp-${i}`} transform={`translate(${sp.x} ${sp.y}) scale(${(sp.s / 10) * (0.8 + pulse * 0.3)})`}>
              <path d="M 0 -10 L 2 -2 L 10 0 L 2 2 L 0 10 L -2 2 L -10 0 L -2 -2 Z" fill="#ffffff" />
            </g>
          ))}
        </g>
      )}
    </g>
  );
};
