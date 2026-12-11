// Đại cảnh chiến trận cho k405: HUYẾT CHIẾN PHÒNG THỦ BỒ ĐIỀN
// Trận huyết chiến dữ dội giữa nghĩa quân Cửu Chân và 8.000 quân viễn chinh Đông Ngô do Lục Dận chỉ huy
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camTransform, ip } from "../../../kit/core/anim";
import { font } from "../../../kit/core/fonts";
import { INK } from "../../../kit/core/palettes";
import { Flames, Particles } from "../../../kit/effects/effects";
import { ArrowVolley, DongSonShield, DongSonSpear, HanShield, WeaponClash } from "../../../kit/props/weapons";
import { PlaceBg } from "../../../kit/shots/common";

export const HuyetChienBoDien: React.FC = () => {
  const frame = useCurrentFrame();

  // Máy quay rung giật và siết chặt vòng vây
  const zoom = ip(frame, [0, 285], [1.03, 1.16]);
  const camX = ip(frame, [0, 285], [960, 930]);
  const shake = frame % 7 === 0 ? 8 : (frame % 7 === 1 ? -6 : 0);

  return (
    <AbsoluteFill style={{ backgroundColor: "#1c1917" }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {/* Nền chiến lũy Bồ Điền khói lửa mịt mù */}
        <g transform={camTransform({ cx: 960, cy: 520, zoom: zoom * 0.95 })}>
          <PlaceBg place="bo-dien" time="chieu" seed={405} />
        </g>

        {/* Khói lửa bốc cao khắp phòng tuyến */}
        <Flames x={540} y={540} size={120} intensity={1.3} seed={1} />
        <Flames x={1450} y={520} size={140} intensity={1.5} seed={2} />

        {/* Mưa tên đan xen từ cả hai phía sa trường */}
        <ArrowVolley count={14} fromLeft={true} speed={50} />
        <ArrowVolley count={14} fromLeft={false} speed={48} />

        {/* Lớp đối đầu giáp chiến giữa hai đạo quân */}
        <g transform={camTransform({ cx: camX, cy: 520, sy: shake, zoom })}>
          {/* CÁNH TẢ: NGHĨA QUÂN CỬU CHÂN KIÊN CƯỜNG GIỮ CHIẾN LŨY */}
          {[180, 320, 460, 600].map((nx, i) => (
            <g key={`nghia-${i}`} transform={`translate(${nx + frame * 1.2} ${730 + (i % 2) * 20})`}>
              <circle cx="0" cy="-60" r="18" fill="#fed7aa" stroke={INK} strokeWidth={4} />
              <path d="M -16 -42 L 16 -42 L 20 20 L -20 20 Z" fill="#b45309" stroke={INK} strokeWidth={5} />
              <rect x="-18" y="-70" width="36" height="8" fill="#dc2626" />
              <DongSonSpear x={20} y={-30} angle={65} scale={0.65} />
              <DongSonShield x={-15} y={-10} scale={0.42} seed={i} />
            </g>
          ))}

          {/* CÁNH HỮU: QUÂN ĐÔNG NGÔ DÀN HÀNG KHIÊN SẮT GIÁO DÀI VÂY ÉP */}
          {[1250, 1390, 1530, 1670].map((ex, j) => (
            <g key={`ngo-${j}`} transform={`translate(${ex - frame * 1.5} ${730 + (j % 2) * 20})`}>
              <circle cx="0" cy="-60" r="18" fill="#fecaca" stroke={INK} strokeWidth={4} />
              <path d="M -16 -42 L 16 -42 L 20 20 L -20 20 Z" fill="#7f1d1d" stroke={INK} strokeWidth={5} />
              {/* Mũ nón nhọn quân Đông Ngô */}
              <polygon points="-16,-66 0,-90 16,-66" fill="#334155" stroke={INK} strokeWidth={3} />
              <HanShield x={-20} y={-5} scale={0.45} />
              {/* Giáo kích phương Bắc chĩa sang trái */}
              <line x1="-30" y1="-20" x2="-140" y2="-45" stroke="#475569" strokeWidth={8} strokeLinecap="round" />
              <polygon points="-140,-52 -165,-45 -140,-38" fill="#94a3b8" stroke={INK} strokeWidth={2} />
            </g>
          ))}

          {/* TRUNG TÂM GIAO CHIẾN ÁC LIỆT: BINH KHÍ VA CHẠM TÓE LỬA */}
          <WeaponClash x={880} y={660} atFrame={25} />
          <WeaponClash x={980} y={630} atFrame={60} />
          <WeaponClash x={920} y={690} atFrame={100} />
          <WeaponClash x={1050} y={640} atFrame={140} />
          <WeaponClash x={890} y={650} atFrame={190} />
        </g>

        {/* Khói lửa và tàn tro bay ngập tràn chiến trường */}
        <Particles kind="ember" count={30} seed="hc405" />
        <Particles kind="dust" count={25} seed="hc405d" />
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
        HUYẾT CHIẾN BỒ ĐIỀN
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
        Nghĩa quân kiên cường ghìm chân 8.000 quân Lục Dận
      </div>
    </AbsoluteFill>
  );
};
