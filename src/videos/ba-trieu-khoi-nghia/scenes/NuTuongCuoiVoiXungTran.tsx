// Đại cảnh chiến trận cho k308: NỮ TƯỚNG CƯỠI VOI ĐẬP TAN ĐỒN TRẠI GIẶC NGÔ
// Voi chiến khổng lồ húc đổ chiến lũy gỗ, dẫm nát đồn trại, giặc Ngô khiếp sợ tháo chạy tán loạn
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camTransform, ip } from "../../../kit/core/anim";
import { font } from "../../../kit/core/fonts";
import { INK } from "../../../kit/core/palettes";
import { Flames, Particles } from "../../../kit/effects/effects";
import { WarElephant } from "../../../kit/props/elephant";
import { ArrowVolley, DongSonShield, DongSonSpear, HanShield, WeaponClash } from "../../../kit/props/weapons";
import { PlaceBg } from "../../../kit/shots/common";

export const NuTuongCuoiVoiXungTran: React.FC = () => {
  const frame = useCurrentFrame();

  // Máy quay đẩy vào và lia theo bước tiến của voi chiến
  const zoom = ip(frame, [0, 350], [1.02, 1.15]);
  const camX = ip(frame, [0, 350], [900, 1050]);
  // Rung lắc dữ dội theo nhịp dậm chân của bạch tượng
  const shake = Math.sin(frame * 0.4) * (Math.abs(Math.sin(frame * 0.2)) > 0.8 ? 8 : 0);

  // Quân giặc tháo chạy
  const enemyRun = frame * 7.0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e1e1e" }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {/* Nền sa trường Cửu Chân khói lửa */}
        <g transform={camTransform({ cx: 960, cy: 520, zoom: zoom * 0.95 })}>
          <PlaceBg place="sa-truong-cuu-chan" time="chieu" seed={308} />
        </g>

        {/* Khói lửa bốc lên từ các đồn trại giặc bị đốt phá */}
        <Flames x={1380} y={540} size={140} intensity={1.5} seed={3} />
        <Flames x={1700} y={560} size={120} intensity={1.2} seed={4} />

        {/* Hàng rào chông gỗ chiến lũy giặc bị voi húc gãy vụn */}
        <g transform="translate(1220 680) rotate(35)">
          <line x1="-40" y1="0" x2="40" y2="0" stroke="#78350f" strokeWidth={16} strokeLinecap="round" />
          <line x1="-30" y1="-50" x2="-30" y2="50" stroke="#451a03" strokeWidth={12} strokeLinecap="round" />
          <line x1="10" y1="-60" x2="10" y2="40" stroke="#451a03" strokeWidth={12} strokeLinecap="round" />
        </g>

        {/* Lớp voi chiến và nghĩa quân công phá */}
        <g transform={camTransform({ cx: camX, cy: 520, sy: shake, zoom })}>
          {/* Voi chiến thứ hai phía sau */}
          <WarElephant
            x={220 + frame * 2.5}
            y={560}
            scale={0.55}
            walking={true}
            speed={0.16}
            rider="nghiaQuan"
            banner={true}
            dust={true}
            seed={2}
          />

          {/* Nghĩa quân Cửu Chân cầm giáo mác tràn lên hộ giá */}
          {[120, 260, 400].map((gx, idx) => (
            <g key={idx} transform={`translate(${gx + frame * 3.8} ${730 + (idx % 2) * 20})`}>
              <circle cx="0" cy="-60" r="18" fill="#fed7aa" stroke={INK} strokeWidth={4} />
              <path d="M -16 -42 L 16 -42 L 20 20 L -20 20 Z" fill="#b45309" stroke={INK} strokeWidth={5} />
              <rect x="-18" y="-70" width="36" height="8" fill="#dc2626" />
              <DongSonSpear scale={0.6} angle={35 + (idx % 3) * 6} />
              <DongSonShield x={25} y={-30} scale={0.42} seed={idx} />
            </g>
          ))}

          {/* VOI TRẮNG CHIẾN TRẬN KHỔNG LỒ CỦA BÀ TRIỆU */}
          <WarElephant
            x={650 + frame * 3.2}
            y={660}
            scale={0.96}
            walking={true}
            speed={0.2}
            trumpeting={true}
            rider="haiBaTrung"
            banner={true}
            dust={true}
            seed={1}
          />

          {/* Quân giặc Đông Ngô bị húc văng lên không trung */}
          <g
            transform={`translate(${1180 + enemyRun * 0.8} ${500 - Math.sin(frame * 0.15) * 120}) rotate(${frame * 15})`}
          >
            <circle cx="0" cy="-25" r="16" fill="#fecaca" stroke={INK} strokeWidth={4} />
            <path d="M -14 -9 L 14 -9 L 18 35 L -18 35 Z" fill="#7f1d1d" stroke={INK} strokeWidth={5} />
            <HanShield x={-30} y={10} scale={0.45} />
            <ellipse cx="40" cy="-45" rx="15" ry="9" fill="#64748b" stroke={INK} strokeWidth={3} />
          </g>

          {/* Hai tên lính giặc khác tháo chạy hỗn loạn */}
          {[1400, 1600].map((ex, j) => (
            <g key={j} transform={`translate(${ex + enemyRun} ${740 + (j % 2) * 30})`}>
              <circle cx="0" cy="-55" r="17" fill="#fed7aa" stroke={INK} strokeWidth={4} />
              <path d="M -15 -38 L 15 -38 L 18 25 L -18 25 Z" fill="#7f1d1d" stroke={INK} strokeWidth={5} />
              <polygon points="-16,-62 0,-85 16,-62" fill="#475569" stroke={INK} strokeWidth={3} />
              <circle cx="6" cy="-56" r="3" fill={INK} />
              <circle cx="-6" cy="-56" r="3" fill={INK} />
              <ellipse cx="0" cy="-46" rx="5" ry="7" fill={INK} />
              <HanShield x={25} y={-5} scale={0.4} />
            </g>
          ))}
        </g>

        {/* Va chạm binh khí tóe lửa */}
        <WeaponClash x={1080} y={660} atFrame={40} />
        <WeaponClash x={1240} y={620} atFrame={90} />

        {/* Bụi cát sa trường mịt mù */}
        <Particles kind="dust" count={35} seed="nv308" />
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
        TƯỢNG BINH XUẤT TRẬN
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
        Bà Triệu cưỡi voi · Húc đổ chiến lũy đồn trại giặc Ngô
      </div>
    </AbsoluteFill>
  );
};
