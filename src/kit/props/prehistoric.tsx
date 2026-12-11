// Bộ hiện vật khảo cổ học Thời Tiền sử & Sơ sử Việt Nam (dùng chung cho cả series 4.000 năm lịch sử)
// Chuẩn mực Open Peeps: viền mực INK, màu phẳng, chuyển động theo useCurrentFrame(), tỉ lệ chi tiết cao cho CloseUpObject.
import React from "react";
import { useCurrentFrame } from "remotion";
import { INK } from "../core/palettes";

const k = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const k8 = { ...k, strokeWidth: 8 };
const k12 = { ...k, strokeWidth: 12 };

// ── 1. CÔNG CỤ ĐÁ (StoneTool) ──
export type StoneToolVariant = "ghe-deo" | "mai" | "chay-nghien" | "mui-lao";

export interface StoneToolProps {
  variant?: StoneToolVariant;
  x?: number;
  y?: number;
  scale?: number;
  flip?: boolean;
  color?: string;
}

export const StoneTool: React.FC<StoneToolProps> = ({
  variant = "ghe-deo",
  x = 0,
  y = 0,
  scale = 1,
  flip = false,
  color,
}) => {
  const transform = `translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`;

  switch (variant) {
    case "ghe-deo": {
      // Rìu tay sơ kỳ đá cũ An Khê (800.000 năm): đá thạch anh quartzite ghè hai mặt hình giọt nước
      const stoneColor = color ?? "#d1d5db";
      const facetColor = "#9ca3af";
      const shadowColor = "#6b7280";
      return (
        <g transform={transform}>
          {/* Thân rìu tay hình giọt nước thuôn nhọn ở đỉnh */}
          <path
            d="M 0 -220 L 75 -120 L 95 30 L 65 140 L 0 200 L -65 140 L -95 30 L -75 -120 Z"
            fill={stoneColor}
            {...k12}
          />
          {/* Sống gân giữa các mặt ghè đẽo hai bên */}
          <path d="M 0 -220 L 15 -70 L -10 40 L 0 200" fill="none" stroke={shadowColor} strokeWidth={8} strokeLinecap="round" />
          {/* Các diện ghè ziczac lõm sâu hai rìa */}
          <path d="M 0 -220 L 75 -120 L 15 -70 Z" fill={facetColor} opacity={0.65} stroke={INK} strokeWidth={6} />
          <path d="M 75 -120 L 95 30 L 15 -70 Z" fill={shadowColor} opacity={0.5} stroke={INK} strokeWidth={6} />
          <path d="M 95 30 L 65 140 L -10 40 Z" fill={facetColor} opacity={0.7} stroke={INK} strokeWidth={6} />
          <path d="M 65 140 L 0 200 L -10 40 Z" fill={shadowColor} opacity={0.4} stroke={INK} strokeWidth={6} />
          <path d="M 0 -220 L -75 -120 L 15 -70 Z" fill={shadowColor} opacity={0.55} stroke={INK} strokeWidth={6} />
          <path d="M -75 -120 L -95 30 L -10 40 Z" fill={facetColor} opacity={0.6} stroke={INK} strokeWidth={6} />
          <path d="M -95 30 L -65 140 L -10 40 Z" fill={shadowColor} opacity={0.45} stroke={INK} strokeWidth={6} />
          {/* Hạt khoáng thạch anh lấp lánh */}
          <circle cx={-25} cy={-40} r={4} fill="#ffffff" />
          <circle cx={35} cy={60} r={5} fill="#ffffff" opacity={0.8} />
          <circle cx={10} cy={-130} r={3} fill="#ffffff" />
        </g>
      );
    }

    case "mai": {
      // Rìu đá Bắc Sơn: thân đá cuội thô nhẵn, mép lưỡi mài vát sắc bóng + phiến đá mài rãnh
      const pebble = color ?? "#475569";
      const groundEdge = "#e2e8f0";
      return (
        <g transform={transform}>
          {/* Phiến đá mài sa thạch bên dưới */}
          <path d="M -160 110 L 160 90 L 190 180 L -130 190 Z" fill="#94a3b8" {...k12} />
          <ellipse cx={20} cy={135} rx={110} ry={14} fill="#64748b" stroke={INK} strokeWidth={6} />
          {/* Vết mài rãnh lòng chảo có nước suối loang loáng */}
          <path d="M -60 135 Q 20 145 100 135" fill="none" stroke="#38bdf8" strokeWidth={6} opacity={0.6} />

          {/* Rìu đá Bắc Sơn đặt chéo trên bàn mài */}
          <g transform="rotate(-18) translate(-10 -20)">
            {/* Đốc rìu cuội tròn */}
            <path
              d="M -50 -120 C -60 -160 60 -160 50 -120 L 60 40 L 70 90 C 40 105 -40 105 -70 90 L -60 40 Z"
              fill={pebble}
              {...k12}
            />
            {/* Vết ghè thô ở phần thân */}
            <path d="M -55 -60 L -30 -30 L -58 10" fill="none" stroke="#334155" strokeWidth={6} />
            <path d="M 55 -50 L 30 -20 L 58 20" fill="none" stroke="#334155" strokeWidth={6} />
            {/* Lưỡi rìu mài vát sắc bóng sáng loáng */}
            <path d="M -70 90 C -40 105 40 105 70 90 L 60 55 C 30 70 -30 70 -60 55 Z" fill={groundEdge} {...k8} />
            {/* Ánh sáng vát cạnh mài */}
            <path d="M -50 78 Q 0 92 50 78" fill="none" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" />
          </g>
        </g>
      );
    }

    case "chay-nghien": {
      // Hòn chày nghiền và bàn nghiền thức ăn/hạt củ rừng thời Hòa Bình
      return (
        <g transform={transform}>
          {/* Bàn nghiền bằng tảng sa thạch đáy dày lòng lõm */}
          <path d="M -170 20 C -180 120 180 120 170 20 L 150 -30 C 130 -10 -130 -10 -150 -30 Z" fill="#64748b" {...k12} />
          {/* Lòng chảo mòn nhẵn chứa hạt dại */}
          <ellipse cx={0} cy={5} rx={120} ry={25} fill="#475569" stroke={INK} strokeWidth={6} />
          {/* Các hạt ngũ cốc / hạt củ dại nghiền dở màu vàng */}
          {[-70, -35, 0, 40, 75].map((hx, i) => (
            <ellipse key={i} cx={hx} cy={6 + (i % 2) * 5} rx={7} ry={5} fill="#fef08a" stroke={INK} strokeWidth={3} />
          ))}

          {/* Chày nghiền đá cuội trụ tròn cầm tay đặt dựng nghiêng */}
          <g transform="translate(60 -60) rotate(28)">
            <rect x={-32} y={-110} width={64} height={160} rx={28} fill="#78716c" {...k12} />
            {/* Mặt nhai mòn vẹt ở đầu chày */}
            <ellipse cx={0} cy={50} rx={26} ry={12} fill="#57534e" stroke={INK} strokeWidth={5} />
            <path d="M -15 -80 Q 0 -60 15 -80" fill="none" stroke="#a8a29e" strokeWidth={5} />
          </g>
        </g>
      );
    }

    case "mui-lao": {
      // Mảnh tước đá silic Thần Sa nhọn hình tam giác có cuống tra ngọn lao
      const chert = color ?? "#334155";
      return (
        <g transform={transform}>
          {/* Cán gỗ lao dài */}
          <rect x={-10} y={0} width={20} height={260} rx={6} fill="#78350f" {...k12} />
          {/* Dây da/gân thú cuốn chặt quanh cuống mũi đá */}
          <path d="M -22 10 L 22 10 L 18 65 L -18 65 Z" fill="#92400e" {...k8} />
          {[18, 32, 46, 60].map((dy) => (
            <line key={dy} x1={-20} y1={dy} x2={20} y2={dy - 6} stroke="#451a03" strokeWidth={4} />
          ))}

          {/* Mũi tước đá silic tam giác sắc lẹm */}
          <path
            d="M 0 -190 L 55 -60 L 20 20 L -20 20 L -55 -60 Z"
            fill={chert}
            {...k12}
          />
          {/* Sống gân phân đôi hai mép vát sắc của mảnh tước */}
          <path d="M 0 -190 L 0 20" fill="none" stroke="#1e293b" strokeWidth={8} strokeLinecap="round" />
          <path d="M 0 -190 L 55 -60 L 0 -40 Z" fill="#475569" opacity={0.7} />
          <path d="M 0 -190 L -55 -60 L 0 -40 Z" fill="#1e293b" opacity={0.5} />
          {/* Ánh kim cạnh sắc */}
          <path d="M 5 -160 L 45 -65" fill="none" stroke="#94a3b8" strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    }
  }
};

// ── 2. ĐỒ GỐM CỔ (Pottery) ──
export type PotteryVariant = "tho" | "van-thung" | "co-hoa-van";

export interface PotteryProps {
  variant?: PotteryVariant;
  x?: number;
  y?: number;
  scale?: number;
  flip?: boolean;
}

export const Pottery: React.FC<PotteryProps> = ({
  variant = "co-hoa-van",
  x = 0,
  y = 0,
  scale = 1,
  flip = false,
}) => {
  const transform = `translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`;

  switch (variant) {
    case "tho": {
      // Nồi gốm Quỳnh Văn đáy nhọn độc đáo cắm vào cát vỏ điệp
      return (
        <g transform={transform}>
          {/* Cồn cát và vỏ điệp lót đáy */}
          <path d="M -130 190 Q 0 160 130 190 L 110 240 L -110 240 Z" fill="#fde68a" stroke={INK} strokeWidth={6} />
          <circle cx={-50} cy={195} r={12} fill="#ffffff" stroke={INK} strokeWidth={4} />
          <circle cx={40} cy={200} r={14} fill="#ffffff" stroke={INK} strokeWidth={4} />

          {/* Thân nồi đáy nhọn hình nón cụt */}
          <path
            d="M -90 -110 C -110 -20 -95 80 0 190 C 95 80 110 -20 90 -110 Z"
            fill="#b45309"
            {...k12}
          />
          {/* Cổ và miệng loe */}
          <path d="M -90 -110 L -105 -150 L 105 -150 L 90 -110 Z" fill="#92400e" {...k12} />
          <ellipse cx={0} cy={-150} rx={105} ry={20} fill="#78350f" stroke={INK} strokeWidth={8} />

          {/* Vụn vỏ điệp trắng nghiền pha trong xương gốm */}
          {[-40, 20, -10, 50, -60, 30].map((dx, i) => (
            <ellipse key={i} cx={dx} cy={-50 + i * 35} rx={5} ry={3} fill="#fef3c7" />
          ))}
          {/* Vết sần sùi nặn tay */}
          <path d="M -60 -20 Q 0 0 60 -20 M -45 50 Q 0 70 45 50" fill="none" stroke="#78350f" strokeWidth={5} />
        </g>
      );
    }

    case "van-thung": {
      // Nồi gốm Bắc Sơn / Đa Bút đáy tròn phủ hoa văn dấu thừng đập chéo
      return (
        <g transform={transform}>
          {/* Thân nồi bầu tròn đáy tròn xoe */}
          <ellipse cx={0} cy={20} rx={130} ry={110} fill="#a16207" {...k12} />
          {/* Miệng loe có gờ viền dày */}
          <path d="M -85 -80 L -105 -125 L 105 -125 L 85 -80 Z" fill="#854d0e" {...k12} />
          <ellipse cx={0} cy={-125} rx={105} ry={22} fill="#713f12" stroke={INK} strokeWidth={8} />

          {/* Hệ thống hoa văn dấu thừng đập chéo song song */}
          <g opacity={0.65}>
            {[-70, -40, -10, 20, 50, 80].map((lx) => (
              <path
                key={lx}
                d={`M ${lx - 30} -40 Q ${lx} 40 ${lx + 20} 110`}
                fill="none"
                stroke="#451a03"
                strokeWidth={5}
                strokeDasharray="10 8"
              />
            ))}
            {[-50, -20, 10, 40, 70].map((lx) => (
              <path
                key={`b${lx}`}
                d={`M ${lx + 30} -40 Q ${lx} 40 ${lx - 20} 110`}
                fill="none"
                stroke="#451a03"
                strokeWidth={5}
                strokeDasharray="10 8"
              />
            ))}
          </g>
          {/* Vệt đen bồ hóng đáy nồi do đun nấu trên lửa củi */}
          <ellipse cx={0} cy={100} rx={80} ry={25} fill="#1c1917" opacity={0.5} />
        </g>
      );
    }

    case "co-hoa-van": {
      // Bình gốm Phùng Nguyên chân đế cao loe rộng, miệng loe, hoa văn chữ S uốn lượn
      return (
        <g transform={transform}>
          {/* Chân đế choãi cao vững chãi */}
          <path d="M -60 70 L -110 160 L 110 160 L 60 70 Z" fill="#c2410c" {...k12} />
          <ellipse cx={0} cy={160} rx={110} ry={20} fill="#9a3412" stroke={INK} strokeWidth={8} />

          {/* Thân bình dáng quả phật thủ thon gọn */}
          <path
            d="M -60 70 C -135 40 -125 -40 -50 -80 L 50 -80 C 125 -40 135 40 60 70 Z"
            fill="#ea580c"
            {...k12}
          />
          {/* Cổ thắt và miệng loe rộng như hoa loa kèn */}
          <path d="M -50 -80 L -75 -150 L 75 -150 L 50 -80 Z" fill="#c2410c" {...k12} />
          <ellipse cx={0} cy={-150} rx={80} ry={18} fill="#7c2d12" stroke={INK} strokeWidth={8} />

          {/* Băng hoa văn khắc vạch chữ S Phùng Nguyên đối xứng quanh thân */}
          <g>
            {/* Dải băng chữ S viền kép */}
            <path d="M -105 0 Q 0 20 105 0" fill="none" stroke="#7c2d12" strokeWidth={6} />
            <path d="M -95 -35 Q 0 -15 95 -35" fill="none" stroke="#7c2d12" strokeWidth={6} />
            {/* Các họa tiết chữ S nối đuôi nhau cách điệu */}
            {[-70, -25, 20, 65].map((sx, i) => (
              <path
                key={i}
                d={`M ${sx} -28 C ${sx + 15} -35 ${sx + 18} -15 ${sx + 8} -18 C ${sx - 4} -20 ${sx + 2} 5 ${sx + 16} -4`}
                fill="none"
                stroke="#fef08a"
                strokeWidth={6}
                strokeLinecap="round"
              />
            ))}
            {/* Các chấm dải nhỏ lấp đầy khoảng trống */}
            {[-60, -15, 30, 75].map((cx, i) => (
              <circle key={i} cx={cx} cy={-8} r={3.5} fill="#fef08a" />
            ))}
          </g>
        </g>
      );
    }
  }
};

// ── 3. TRỐNG ĐỒNG ĐÔNG SƠN (BronzeDrum) ──
export interface BronzeDrumProps {
  view?: "mat" | "nghieng";
  scale?: number;
  x?: number;
  y?: number;
  glow?: boolean;
}

export const BronzeDrum: React.FC<BronzeDrumProps> = ({
  view = "mat",
  scale = 1,
  x = 0,
  y = 0,
  glow = false,
}) => {
  const frame = useCurrentFrame();
  const transform = `translate(${x} ${y}) scale(${scale})`;
  const patina = "#0d9488"; // xanh rỉ đồng
  const bronze = "#d97706"; // màu đồng thau
  const gold = "#fbbf24"; // ánh vàng kim
  const darkBronze = "#78350f";

  if (view === "mat") {
    // Mặt trống đồng Ngọc Lũ / Hoàng Hạ: 14 tia sao, chim lạc, vòng người nhảy múa
    return (
      <g transform={transform}>
        {/* Hào quang tỏa sáng nếu glow = true */}
        {glow && (
          <circle
            cx={0}
            cy={0}
            r={380}
            fill="#f59e0b"
            opacity={0.18 + 0.08 * Math.sin(frame * 0.1)}
          />
        )}

        {/* Mặt trống nền đồng phủ rỉ cổ */}
        <circle cx={0} cy={0} r={320} fill={patina} {...k12} />
        <circle cx={0} cy={0} r={310} fill="none" stroke={bronze} strokeWidth={8} />

        {/* Vành ngoài cùng: Vành chấm tròn và răng cưa */}
        <circle cx={0} cy={0} r={295} fill="none" stroke={gold} strokeWidth={6} strokeDasharray="10 8" />
        <circle cx={0} cy={0} r={280} fill="none" stroke={darkBronze} strokeWidth={5} />

        {/* Vành 4: Vành Chim Lạc sải cánh bay ngược chiều kim đồng hồ */}
        <circle cx={0} cy={0} r={245} fill="none" stroke={darkBronze} strokeWidth={4} />
        {Array.from({ length: 14 }).map((_, i) => {
          const ang = (i * 360) / 14;
          return (
            <g key={i} transform={`rotate(${ang}) translate(0 -262)`}>
              {/* Thân và cánh chim lạc uốn lượn cổ dài mỏ dài */}
              <path
                d="M -30 6 Q -10 -4 15 0 Q 35 4 45 -6 Q 25 10 -5 12 Z"
                fill={gold}
                stroke={INK}
                strokeWidth={3}
              />
              <path d="M 5 0 Q -5 -16 -20 -18 Q -10 -8 0 0" fill={gold} stroke={INK} strokeWidth={3} />
              <circle cx={42} cy={-4} r={2.5} fill={INK} />
            </g>
          );
        })}

        {/* Vành 3: Vành Người hóa trang lông chim nhảy múa và đôi người giã gạo */}
        <circle cx={0} cy={0} r={215} fill="none" stroke={gold} strokeWidth={4} />
        {Array.from({ length: 12 }).map((_, i) => {
          const ang = (i * 360) / 12;
          return (
            <g key={i} transform={`rotate(${ang}) translate(0 -195)`}>
              {/* Chiến binh Đông Sơn đội mũ lông chim múa giáo */}
              <circle cx={0} cy={-12} r={6} fill={gold} stroke={INK} strokeWidth={2.5} />
              <path d="M 0 -18 L 8 -28" stroke={gold} strokeWidth={3} strokeLinecap="round" />
              <line x1={0} y1={-6} x2={0} y2={10} stroke={gold} strokeWidth={4} strokeLinecap="round" />
              <line x1={0} y1={0} x2={12} y2={-5} stroke={gold} strokeWidth={3} strokeLinecap="round" />
              <line x1={0} y1={10} x2={-8} y2={20} stroke={gold} strokeWidth={3.5} strokeLinecap="round" />
              <line x1={0} y1={10} x2={8} y2={20} stroke={gold} strokeWidth={3.5} strokeLinecap="round" />
            </g>
          );
        })}

        {/* Vành 2: Vòng tròn đồng tâm có chấm giữa */}
        <circle cx={0} cy={0} r={170} fill="none" stroke={darkBronze} strokeWidth={4} />
        {Array.from({ length: 24 }).map((_, i) => {
          const ang = (i * 360) / 24;
          return (
            <g key={i} transform={`rotate(${ang}) translate(0 -155)`}>
              <circle cx={0} cy={0} r={5} fill="none" stroke={gold} strokeWidth={2.5} />
              <circle cx={0} cy={0} r={1.5} fill={gold} />
            </g>
          );
        })}

        {/* Vành 1: Vành hạt nổi / chấm gối */}
        <circle cx={0} cy={0} r={140} fill="none" stroke={gold} strokeWidth={5} strokeDasharray="8 6" />

        {/* Tâm mặt trống: Mặt trời 14 tia sáng nhọn nổi cao */}
        <circle cx={0} cy={0} r={95} fill={darkBronze} stroke={INK} strokeWidth={6} />
        {Array.from({ length: 14 }).map((_, i) => {
          const ang = (i * 360) / 14;
          return (
            <g key={i} transform={`rotate(${ang})`}>
              {/* Tia sáng nhọn hình tam giác */}
              <polygon points="0,-95 -12,-35 12,-35" fill={gold} stroke={INK} strokeWidth={3} />
              {/* Hoa văn lông công cách điệu xen giữa các tia */}
              <circle cx={14} cy={-75} r={3.5} fill={patina} stroke={gold} strokeWidth={2} />
            </g>
          );
        })}
        {/* Nụ tròn tâm mặt trời */}
        <circle cx={0} cy={0} r={28} fill={gold} stroke={INK} strokeWidth={5} />
      </g>
    );
  }

  // view === "nghieng": Trống đồng nhìn nghiêng 3 thớt (tang trống, thân trống, chân trống, đôi quai kép)
  return (
    <g transform={transform}>
      {/* 1. Chân trống choãi rộng hình nón cụt */}
      <path d="M -190 120 L -230 220 L 230 220 L 190 120 Z" fill={darkBronze} {...k12} />
      <path d="M -230 220 C -120 240 120 240 230 220" fill="none" stroke={gold} strokeWidth={8} />

      {/* 2. Thân trống hình trụ đứng có các vành hoa văn thẳng đứng */}
      <rect x={-150} y={-40} width={300} height={160} fill={patina} {...k12} />
      {/* Vành hoa văn dọc thân */}
      {[-100, -50, 0, 50, 100].map((vx) => (
        <line key={vx} x1={vx} y1={-35} x2={vx} y2={115} stroke={bronze} strokeWidth={5} strokeDasharray="12 8" />
      ))}

      {/* Đôi quai kép bện thừng hai bên thân trống */}
      <g>
        <path d="M -150 -10 C -200 -10 -200 80 -150 80" fill="none" stroke={darkBronze} strokeWidth={22} strokeLinecap="round" />
        <path d="M -150 -10 C -200 -10 -200 80 -150 80" fill="none" stroke={gold} strokeWidth={12} strokeLinecap="round" strokeDasharray="14 10" />
        <path d="M 150 -10 C 200 -10 200 80 150 80" fill="none" stroke={darkBronze} strokeWidth={22} strokeLinecap="round" />
        <path d="M 150 -10 C 200 -10 200 80 150 80" fill="none" stroke={gold} strokeWidth={12} strokeLinecap="round" strokeDasharray="14 10" />
      </g>

      {/* 3. Tang trống phình tròn đón gió */}
      <path
        d="M -230 -140 C -255 -80 -210 -40 -150 -40 L 150 -40 C 210 -40 255 -80 230 -140 Z"
        fill={bronze}
        {...k12}
      />
      {/* Thuyền chiến chạm khắc trên tang trống */}
      <path d="M -140 -85 Q 0 -60 140 -85 Q 110 -75 -120 -75 Z" fill={gold} stroke={INK} strokeWidth={3} />

      {/* 4. Mặt trống nhìn nghiêng thành hình elip dẹt */}
      <ellipse cx={0} cy={-140} rx={230} ry={48} fill={patina} {...k12} />
      <ellipse cx={0} cy={-140} rx={215} ry={42} fill="none" stroke={gold} strokeWidth={6} strokeDasharray="14 10" />
      {/* Ngôi sao tâm mặt trống nhìn dẹt */}
      <ellipse cx={0} cy={-140} rx={50} ry={12} fill={gold} stroke={darkBronze} strokeWidth={4} />
    </g>
  );
};

// ── 4. RÌU ĐỒNG ĐÔNG SƠN (BronzeAxe) ──
export type BronzeAxeVariant = "xoe-can" | "xoe-xeo" | "got-vuong";

export interface BronzeAxeProps {
  variant?: BronzeAxeVariant;
  x?: number;
  y?: number;
  scale?: number;
  flip?: boolean;
}

export const BronzeAxe: React.FC<BronzeAxeProps> = ({
  variant = "xoe-can",
  x = 0,
  y = 0,
  scale = 1,
  flip = false,
}) => {
  const transform = `translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`;
  const bronze = "#0d9488"; // xanh rỉ đồng đẹp
  const darkEdge = "#042f2e";
  const wood = "#78350f";

  switch (variant) {
    case "xoe-can": {
      // Rìu xòe cân Đông Sơn lưỡi cong hình đuôi cá đối xứng
      return (
        <g transform={transform}>
          {/* Cán gỗ chữ L truyền thống của rìu chiến Lạc Việt */}
          <path
            d="M 20 220 L 20 -110 C 20 -160 80 -170 140 -160 L 150 -120 C 100 -130 65 -120 60 -90 L 60 220 Z"
            fill={wood}
            {...k12}
          />
          {/* Dây bện buộc gông họng tra cán */}
          <path d="M 18 -105 L 62 -105 L 62 -70 L 18 -70 Z" fill="#b45309" stroke={INK} strokeWidth={5} />

          {/* Lưỡi rìu xòe cân hình đuôi cá cánh bướm */}
          <path
            d="M 60 -115 L 120 -115 C 160 -125 180 -165 210 -180 C 225 -110 225 -30 210 40 C 180 25 160 -15 120 -25 L 60 -25 Z"
            fill={bronze}
            {...k12}
          />
          {/* Lưỡi vát sắc hình vòng cung cong tròn */}
          <path
            d="M 210 -180 C 225 -110 225 -30 210 40 C 195 -30 195 -110 210 -180 Z"
            fill="#5eead4"
            stroke={darkEdge}
            strokeWidth={4}
          />
          {/* Họa tiết hoa văn chữ S và chấm tròn đúc nổi trên thân rìu */}
          <path d="M 100 -80 C 130 -90 140 -50 160 -70" fill="none" stroke="#fef08a" strokeWidth={5} strokeLinecap="round" />
          <circle cx={110} cy={-60} r={4} fill="#fef08a" />
          <circle cx={140} cy={-60} r={4} fill="#fef08a" />
        </g>
      );
    }

    case "xoe-xeo": {
      // Rìu lưỡi xéo Đông Sơn (rìu hình thuyền / hình hài)
      return (
        <g transform={transform}>
          {/* Cán gỗ */}
          <rect x={-15} y={-140} width={30} height={340} rx={8} fill={wood} {...k12} />
          {/* Họng tra cán nghiêng */}
          <path
            d="M -15 -90 L 80 -140 L 190 -80 C 180 10 130 70 60 40 L -15 -10 Z"
            fill={bronze}
            {...k12}
          />
          {/* Mép lưỡi xéo cong vát mạnh xuống dưới */}
          <path d="M 190 -80 C 180 10 130 70 60 40" fill="none" stroke="#5eead4" strokeWidth={8} strokeLinecap="round" />
          {/* Hoa văn hình thuyền chở người múa giáo trên bản rìu */}
          <path d="M 30 -60 Q 80 -45 130 -65" fill="none" stroke="#fef08a" strokeWidth={4} />
          <circle cx={80} cy={-75} r={4} fill="#fef08a" />
        </g>
      );
    }

    case "got-vuong": {
      // Rìu gót vuông Đông Sơn
      return (
        <g transform={transform}>
          <rect x={-15} y={-130} width={30} height={320} rx={8} fill={wood} {...k12} />
          {/* Lưỡi rìu hình chữ nhật gót vuông vức */}
          <path
            d="M -15 -80 L 140 -80 L 170 -60 C 180 -10 180 30 170 80 L 140 100 L -15 100 Z"
            fill={bronze}
            {...k12}
          />
          <path d="M 170 -60 C 180 -10 180 30 170 80" fill="none" stroke="#5eead4" strokeWidth={8} strokeLinecap="round" />
        </g>
      );
    }
  }
};

// ── 5. CỒN SÒ ĐIỆP (ShellMidden) ──
export interface ShellMiddenProps {
  x?: number;
  y?: number;
  scale?: number;
  hasFire?: boolean;
}

export const ShellMidden: React.FC<ShellMiddenProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  hasFire = true,
}) => {
  const frame = useCurrentFrame();
  const transform = `translate(${x} ${y}) scale(${scale})`;
  const sand = "#fef08a";
  const shellWhite = "#ffffff";
  const shellShade = "#e5e7eb";

  return (
    <g transform={transform}>
      {/* Đồi cồn cát vỏ sò điệp nhấp nhô */}
      <path
        d="M -350 140 Q -180 20 0 0 Q 180 20 350 140 L 320 200 L -320 200 Z"
        fill={sand}
        {...k12}
      />

      {/* Lớp vỏ sò điệp hình nan quạt trắng xóa phủ dày kín mặt cồn */}
      {[-240, -180, -120, -60, 0, 60, 120, 180, 240].map((sx, i) => (
        <g key={i} transform={`translate(${sx} ${45 + ((i * 17) % 35)}) scale(0.9)`}>
          {/* Vỏ điệp hình nan quạt mở rộng */}
          <path
            d="M -22 12 C -28 -15 0 -35 22 12 Z"
            fill={i % 2 === 0 ? shellWhite : shellShade}
            stroke={INK}
            strokeWidth={3.5}
          />
          {/* Các rãnh khía nan quạt */}
          <line x1={0} y1={-35} x2={-10} y2={10} stroke="#9ca3af" strokeWidth={2} />
          <line x1={0} y1={-35} x2={0} y2={12} stroke="#9ca3af" strokeWidth={2} />
          <line x1={0} y1={-35} x2={10} y2={10} stroke="#9ca3af" strokeWidth={2} />
        </g>
      ))}

      {/* Mảnh gốm đáy nhọn vỡ vương vãi */}
      <path d="M -80 90 L -55 75 L -45 105 Z" fill="#c2410c" stroke={INK} strokeWidth={3} />
      <path d="M 140 100 L 165 85 L 160 115 Z" fill="#b45309" stroke={INK} strokeWidth={3} />

      {/* Bếp lửa than củi sưởi ấm và nấu ốc nếu hasFire = true */}
      {hasFire && (
        <g transform="translate(0 30)">
          {/* Than củi đen */}
          <rect x={-35} y={-5} width={70} height={18} rx={6} fill="#1c1917" stroke={INK} strokeWidth={4} />
          {/* Ngọn lửa bập bùng chuyển động theo frame */}
          <g transform={`scale(${1 + 0.12 * Math.sin(frame * 0.4)} ${1 + 0.18 * Math.sin(frame * 0.5)})`}>
            <path d="M -26 0 C -35 -40 -10 -75 0 -95 C 10 -75 35 -40 26 0 Z" fill="#dc2626" {...k} />
            <path d="M -14 0 C -20 -25 -5 -45 0 -60 C 5 -45 20 -25 14 0 Z" fill="#facc15" />
          </g>
          {/* Khói cuộn bay nhẹ */}
          <path
            d={`M 0 -90 Q ${15 * Math.sin(frame * 0.1)} -130 ${-15 * Math.sin(frame * 0.1)} -170`}
            fill="none"
            stroke="#9ca3af"
            strokeWidth={6}
            strokeLinecap="round"
            opacity={0.6}
          />
        </g>
      )}
    </g>
  );
};

