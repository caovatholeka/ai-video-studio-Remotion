// Đại cảnh chiến trận cho k212: KHỞI NGHĨA HẠ THÀNH TƯ PHỐ
// Cổng thành gỗ sụp đổ ngùn ngụt khói lửa, nghĩa quân Cửu Chân cầm giáo mác lao lên công phá, quân giặc Đông Ngô kinh hoàng tháo chạy
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camTransform, ip } from "../../../kit/core/anim";
import { font } from "../../../kit/core/fonts";
import { INK } from "../../../kit/core/palettes";
import { Flames, Particles } from "../../../kit/effects/effects";
import { ArrowVolley, DongSonShield, DongSonSpear, HanShield, WeaponClash } from "../../../kit/props/weapons";
import { PlaceBg } from "../../../kit/shots/common";

export const CongThanhTuPho: React.FC = () => {
  const frame = useCurrentFrame();

  // Máy quay rung giật và đẩy vào dồn dập
  const zoom = ip(frame, [0, 345], [1.02, 1.16]);
  const camX = ip(frame, [0, 345], [920, 1020]);
  const shake = frame % 8 === 0 ? 9 : (frame % 8 === 1 ? -7 : 0);

  // Quân giặc tháo chạy sang phải
  const enemyRun = frame * 7.5;

  return (
    <AbsoluteFill style={{ backgroundColor: "#18181b" }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {/* Nền thành cổ Tư Phố mịt mù khói lửa hoàng hôn */}
        <g transform={camTransform({ cx: 960, cy: 520, zoom: zoom * 0.95 })}>
          <PlaceBg place="thanh-co" time="chieu" seed={212} />
        </g>

        {/* Lửa bốc ngùn ngụt trên tường thành */}
        <Flames x={1260} y={500} size={150} intensity={1.6} seed={1} />
        <Flames x={1650} y={520} size={130} intensity={1.3} seed={2} />

        {/* Cổng thành gỗ Tư Phố bị phá vỡ nghiêng ngả bốc cháy */}
        <g transform="translate(1180 620) rotate(26)">
          <rect x="-35" y="-190" width="70" height="260" fill="#451a03" stroke={INK} strokeWidth={9} />
          <line x1="-35" y1="-100" x2="35" y2="-100" stroke="#78350f" strokeWidth={14} />
          <line x1="-35" y1="-20" x2="35" y2="-20" stroke="#78350f" strokeWidth={14} />
          {/* Lửa cháy trên cánh cổng gỗ */}
          <Flames x={0} y={-80} size={70} intensity={1.2} seed={5} />
        </g>

        {/* Mưa tên bay rợp trời từ nghĩa quân */}
        <ArrowVolley count={16} fromLeft={true} speed={55} />

        {/* Lớp chiến trận giao tranh giáp lá cà */}
        <g transform={camTransform({ cx: camX, cy: 520, sy: shake, zoom })}>
          {/* Nghĩa quân Cửu Chân cầm giáo mác, khiên đồng lao lên như triều dâng */}
          {[100, 240, 380, 520, 660].map((nx, i) => (
            <g key={i} transform={`translate(${nx + frame * 4.5} ${740 + (i % 2) * 25})`}>
              {/* Thân nghĩa binh áo chẽn gọn gàng */}
              <circle cx="0" cy="-60" r="18" fill="#fed7aa" stroke={INK} strokeWidth={4} />
              <path d="M -16 -42 L 16 -42 L 20 20 L -20 20 Z" fill="#b45309" stroke={INK} strokeWidth={5} />
              {/* Băng quấn đầu đỏ kiên cường */}
              <rect x="-18" y="-70" width="36" height="8" fill="#dc2626" />
              {/* Giáo dài Đông Sơn chĩa thẳng vào đồn lũy */}
              <DongSonSpear x={20} y={-30} angle={70} scale={0.65} />
              <DongSonShield x={-15} y={-10} scale={0.4} seed={i} />
            </g>
          ))}

          {/* Điểm va chạm binh khí tóe lửa liên hoàn */}
          <WeaponClash x={980} y={640} atFrame={30} />
          <WeaponClash x={1120} y={680} atFrame={80} />
          <WeaponClash x={1260} y={620} atFrame={140} />

          {/* Tên lính Đông Ngô bị hất văng nhào lộn */}
          <g
            transform={`translate(${1100 + enemyRun * 0.85} ${520 - Math.sin(frame * 0.14) * 110}) rotate(${frame * 14})`}
          >
            <circle cx="0" cy="-25" r="16" fill="#fecaca" stroke={INK} strokeWidth={4} />
            <path d="M -14 -9 L 14 -9 L 18 35 L -18 35 Z" fill="#7f1d1d" stroke={INK} strokeWidth={5} />
            <HanShield x={-30} y={10} scale={0.45} />
            {/* Mũ sắt rơi văng */}
            <ellipse cx="40" cy="-45" rx="15" ry="9" fill="#64748b" stroke={INK} strokeWidth={3} />
          </g>

          {/* Hai tên lính Đông Ngô ôm khiên hoảng hốt tháo chạy */}
          {[1350, 1530].map((ex, j) => (
            <g key={j} transform={`translate(${ex + enemyRun} ${740 + (j % 2) * 30})`}>
              <circle cx="0" cy="-55" r="17" fill="#fed7aa" stroke={INK} strokeWidth={4} />
              <path d="M -15 -38 L 15 -38 L 18 25 L -18 25 Z" fill="#7f1d1d" stroke={INK} strokeWidth={5} />
              {/* Mũ nhọn quân Đông Ngô */}
              <polygon points="-16,-62 0,-85 16,-62" fill="#475569" stroke={INK} strokeWidth={3} />
              {/* Nét mặt hoảng loạn */}
              <circle cx="6" cy="-56" r="3" fill={INK} />
              <circle cx="-6" cy="-56" r="3" fill={INK} />
              <ellipse cx="0" cy="-46" rx="5" ry="7" fill={INK} />
              <HanShield x={25} y={-5} scale={0.4} />
            </g>
          ))}
        </g>

        {/* Khói bụi mịt mù sa trường */}
        <Particles kind="dust" count={30} seed="ct212" />
      </svg>

      {/* Bảng chữ lớn giật tít sử thi */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 80,
          padding: "14px 34px",
          background: "#fef08a",
          border: `6px solid ${INK}`,
          boxShadow: `10px 10px 0 ${INK}`,
          fontFamily: font("title"),
          fontWeight: 900,
          fontSize: 52,
          color: INK,
          letterSpacing: 2,
        }}
      >
        HẠ THÀNH TƯ PHỐ
      </div>
      <div
        style={{
          position: "absolute",
          left: 85,
          top: 175,
          padding: "8px 22px",
          background: "#dc2626",
          border: `4px solid ${INK}`,
          fontFamily: font("body"),
          fontWeight: 800,
          fontSize: 28,
          color: "#fff",
        }}
      >
        Nghĩa quân phá tan dinh lũy · Quân giặc tháo chạy
      </div>
    </AbsoluteFill>
  );
};
