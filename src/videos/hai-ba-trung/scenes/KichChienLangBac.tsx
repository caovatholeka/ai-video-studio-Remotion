// Cảnh custom cho k310: KỊCH CHIẾN ĐẦM LẦY LÃNG BẠC
// Trận giáp lá cà khốc liệt giữa voi chiến Hai Bà Trưng và thiết kỵ quân Hán Mã Viện
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camTransform, ip } from "../../../kit/core/anim";
import { font } from "../../../kit/core/fonts";
import { INK } from "../../../kit/core/palettes";
import { Fog, Particles } from "../../../kit/effects/effects";
import { WarElephant } from "../../../kit/props/elephant";
import { ArrowVolley, DongSonShield, DongSonSpear, HanShield, WeaponClash } from "../../../kit/props/weapons";
import { PlaceBg } from "../../../kit/shots/common";

export const KichChienLangBac: React.FC = () => {
  const frame = useCurrentFrame();

  // Rung lắc màn hình liên tục theo sự khốc liệt của chiến trận
  const shakeX = Math.sin(frame * 0.8) * 5;
  const shakeY = Math.cos(frame * 0.9) * 4;
  const camZoom = ip(frame, [0, 180], [1.03, 1.12]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e1e1e" }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {/* Lớp nền đầm lầy Lãng Bạc mù mịt khói sương */}
        <g transform={camTransform({ cx: 960, cy: 520, zoom: camZoom * 0.95 })}>
          <PlaceBg place="dam-lay-lang-bac" time="ngay" seed={310} />
          <Fog y={450} opacity={0.35} />
        </g>

        {/* LỚP GIAO ĐẤU GIÁP LÁ CÀ Ở GIỮA SA TRƯỜNG */}
        <g transform={camTransform({ cx: 960, cy: 520, sx: shakeX, sy: shakeY, zoom: camZoom })}>
          {/* ── BÊN TRÁI: ĐOÀN VOI CHIẾN HAI BÀ TRƯNG XÔNG VÀO PHÒNG TUYẾN ── */}
          <WarElephant
            x={420 + Math.sin(frame * 0.15) * 20}
            y={660}
            scale={0.96}
            walking={true}
            speed={0.2}
            trumpeting={true}
            rider="haiBaTrung"
            banner={true}
            dust={true}
            seed={310}
          />

          {/* Nghĩa binh Lạc Việt cầm giáo dài Đông Sơn đâm mạnh về phía trước */}
          {[120, 260, 380].map((vx, i) => (
            <g key={i} transform={`translate(${vx + Math.sin(frame * 0.2 + i) * 15} ${720 + (i % 2) * 25})`}>
              <circle cx="0" cy="-55" r="18" fill="#fed7aa" stroke={INK} strokeWidth={4} />
              <path d="M -16 -37 L 16 -37 L 22 25 L -22 25 Z" fill="#b45309" stroke={INK} strokeWidth={5} />
              <DongSonSpear x={25} y={-25} angle={65} scale={0.7} />
              <DongSonShield x={-20} y={-10} scale={0.45} />
            </g>
          ))}

          {/* ── BÊN PHẢI: TƯỜNG KHIÊN VÀ QUÂN THIẾT GIÁP ĐÔNG HÁN ── */}
          {/* Tướng giáp quân Hán cản phá */}
          <g transform={`translate(${1380 - Math.sin(frame * 0.12) * 25} 670)`}>
            {/* Tướng Hán cưỡi ngựa hoặc cầm thương dài */}
            <circle cx="0" cy="-70" r="22" fill="#e2e8f0" stroke={INK} strokeWidth={5} />
            <path d="M -24 -48 L 24 -48 L 30 35 L -30 35 Z" fill="#334155" stroke={INK} strokeWidth={6} />
            {/* Mũ đâu mâu giáp sắt lông đỏ */}
            <path d="M -25 -72 L 0 -105 L 25 -72 Z" fill="#1e293b" stroke={INK} strokeWidth={5} />
            <path d="M 0 -105 Q 35 -130 50 -100" fill="none" stroke="#dc2626" strokeWidth={8} strokeLinecap="round" />
            <HanShield x={-45} y={-10} scale={0.7} />
            {/* Thương dài chĩa về phía quân Lạc Việt */}
            <line x1="-30" y1="-30" x2="-220" y2="-50" stroke="#475569" strokeWidth={10} strokeLinecap="round" />
            <path d="M -220 -50 L -250 -55 L -235 -35 Z" fill="#94a3b8" stroke={INK} strokeWidth={4} />
          </g>

          {/* Hàng bộ binh Hán giương khiên sắt lập trận địa */}
          {[1120, 1220, 1320, 1480].map((hx, j) => (
            <g key={j} transform={`translate(${hx - Math.sin(frame * 0.15 + j) * 15} ${730 + (j % 2) * 20})`}>
              <circle cx="0" cy="-50" r="16" fill="#fecaca" stroke={INK} strokeWidth={4} />
              <path d="M -16 -70 L 0 -90 L 16 -70 Z" fill="#475569" stroke={INK} strokeWidth={4} />
              <path d="M -16 -34 L 16 -34 L 20 25 L -20 25 Z" fill="#1e3a8a" stroke={INK} strokeWidth={5} />
              <HanShield x={-25} y={-5} scale={0.6} />
              <line x1="-15" y1="-20" x2="-140" y2="-35" stroke="#334155" strokeWidth={8} strokeLinecap="round" />
            </g>
          ))}

          {/* ── ĐIỂM VA CHẠM TÓE LỬA Ở TRUNG TÂM CHIẾN TRƯỜNG ── */}
          <WeaponClash x={880} y={620} atFrame={10} />
          <WeaponClash x={940} y={580} atFrame={45} />
          <WeaponClash x={890} y={670} atFrame={85} />
          <WeaponClash x={980} y={610} atFrame={130} />
        </g>

        {/* Hai làn mưa tên bắn đan xen từ cả hai phía */}
        <ArrowVolley count={10} fromLeft={true} speed={50} />
        <ArrowVolley count={10} fromLeft={false} speed={48} />

        {/* Bụi mù và tàn lửa sa trường */}
        <Particles kind="dust" count={35} seed="lb310" />
        <Particles kind="ember" count={30} seed="em310" />
      </svg>

      {/* Bảng chữ lớn giật tít sử thi */}
      <div
        style={{
          position: "absolute",
          left: 90,
          top: 90,
          padding: "14px 34px",
          background: "#b91c1c",
          border: `6px solid ${INK}`,
          boxShadow: `10px 10px 0 ${INK}`,
          fontFamily: font("title"),
          fontWeight: 900,
          fontSize: 52,
          color: "#fff",
          letterSpacing: 2,
        }}
      >
        KỊCH CHIẾN LÃNG BẠC
      </div>
      <div
        style={{
          position: "absolute",
          left: 95,
          top: 185,
          padding: "8px 20px",
          background: "#fef08a",
          border: `4px solid ${INK}`,
          fontFamily: font("body"),
          fontWeight: 800,
          fontSize: 28,
          color: INK,
        }}
      >
        Đầm lầy hiểm trở · Đại chiến thiết kỵ giặc Hán
      </div>
    </AbsoluteFill>
  );
};
