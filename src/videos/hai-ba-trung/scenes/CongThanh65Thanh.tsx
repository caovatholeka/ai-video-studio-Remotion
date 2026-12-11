// Cảnh custom cho k206: NGHĨA QUÂN & VOI CHIẾN CÔNG PHÁ 65 THÀNH TRÌ
// Voi chiến húc vỡ cổng thành, nghĩa quân tràn vào, quân Hán hoảng loạn tháo chạy
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camTransform, ip } from "../../../kit/core/anim";
import { font } from "../../../kit/core/fonts";
import { INK } from "../../../kit/core/palettes";
import { Flames, Particles } from "../../../kit/effects/effects";
import { WarElephant } from "../../../kit/props/elephant";
import { ArrowVolley, DongSonShield, DongSonSpear, HanShield, WeaponClash } from "../../../kit/props/weapons";
import { PlaceBg } from "../../../kit/shots/common";

export const CongThanh65Thanh: React.FC = () => {
  const frame = useCurrentFrame();

  // Máy đẩy vào dồn dập kịch tính
  const zoom = ip(frame, [0, 225], [1.02, 1.15]);
  const camX = ip(frame, [0, 225], [920, 1000]);
  const shake = frame % 9 === 0 ? 8 : (frame % 9 === 1 ? -6 : 0);

  // Quân giặc tháo chạy sang phải
  const enemyRun = frame * 6.5;

  return (
    <AbsoluteFill style={{ backgroundColor: "#1c1917" }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {/* Lớp nền thành cổ mờ khói lửa */}
        <g transform={camTransform({ cx: 960, cy: 520, zoom: zoom * 0.95 })}>
          <PlaceBg place="thanh-co" time="ngay" seed={206} />
        </g>

        {/* Khói lửa bốc lên ngùn ngụt từ tường thành */}
        <Flames x={1300} y={520} size={140} intensity={1.5} seed={1} />
        <Flames x={1620} y={540} size={120} intensity={1.2} seed={2} />

        {/* Cổng thành gỗ bị húc gãy nghiêng ngả */}
        <g transform="translate(1180 620) rotate(22)">
          <rect x="-30" y="-180" width="60" height="240" fill="#451a03" stroke={INK} strokeWidth={8} />
          <line x1="-30" y1="-100" x2="30" y2="-100" stroke="#78350f" strokeWidth={12} />
          <line x1="-30" y1="-20" x2="30" y2="-20" stroke="#78350f" strokeWidth={12} />
        </g>

        {/* LỚP CHIẾN TRẬN GIAO ĐẤU GIÁP LÁ CÀ */}
        <g transform={camTransform({ cx: camX, cy: 520, sy: shake, zoom })}>
          {/* ── 1. VOI CHIẾN DŨNG MÃNH HÚC PHÁ PHÒNG TUYẾN ── */}
          <WarElephant
            x={480 + frame * 3.5}
            y={680}
            scale={0.95}
            walking={true}
            speed={0.22}
            trumpeting={true}
            rider="haiBaTrung"
            banner={true}
            dust={true}
            seed={206}
          />

          {/* ── 2. NGHĨA QUÂN LẠC VIỆT TRÀN LÊN CẦM GIÁO MÁC ĐÂM TỚI TẤP ── */}
          {[120, 260, 390].map((nx, i) => (
            <g key={i} transform={`translate(${nx + frame * 4.2} ${750 + (i % 2) * 25})`}>
              {/* Thân nghĩa binh */}
              <circle cx="0" cy="-60" r="18" fill="#fed7aa" stroke={INK} strokeWidth={4} />
              <path d="M -16 -42 L 16 -42 L 20 20 L -20 20 Z" fill="#b45309" stroke={INK} strokeWidth={5} />
              {/* Băng quấn đầu lông chim Lạc Việt */}
              <rect x="-18" y="-70" width="36" height="8" fill="#dc2626" />
              <line x1="8" y1="-70" x2="16" y2="-92" stroke="#fbbf24" strokeWidth={4} />
              {/* Giáo dài Đông Sơn chĩa thẳng vào giặc */}
              <DongSonSpear x={20} y={-30} angle={72} scale={0.65} />
              <DongSonShield x={-15} y={-10} scale={0.4} />
            </g>
          ))}

          {/* ── 3. QUÂN HÁN BỊ HẤT VĂNG & HOẢNG LOẠN THÁO CHẠY ── */}
          {/* Tên lính giặc bị ngà voi húc bay lên không trung */}
          <g
            transform={`translate(${1150 + enemyRun * 0.8} ${540 - Math.sin(frame * 0.12) * 90}) rotate(${frame * 12})`}
          >
            {/* Lính Hán bay nhào lộn */}
            <circle cx="0" cy="-25" r="16" fill="#fecaca" stroke={INK} strokeWidth={4} />
            <path d="M -14 -9 L 14 -9 L 18 35 L -18 35 Z" fill="#1e3a8a" stroke={INK} strokeWidth={5} />
            <HanShield x={-30} y={10} scale={0.45} />
            {/* Nón sắt bị rơi văng */}
            <ellipse cx="40" cy="-45" rx="15" ry="9" fill="#64748b" stroke={INK} strokeWidth={3} />
          </g>

          {/* Hai tên lính giặc khác ôm khiên tháo chạy tán loạn */}
          {[1320, 1500].map((ex, j) => (
            <g key={j} transform={`translate(${ex + enemyRun} ${740 + (j % 2) * 30})`}>
              <circle cx="0" cy="-55" r="17" fill="#fed7aa" stroke={INK} strokeWidth={4} />
              {/* Nón sắt chóp nhọn phương Bắc */}
              <path d="M -18 -60 L 0 -85 L 18 -60 Z" fill="#475569" stroke={INK} strokeWidth={4} />
              {/* Áo chiến binh đồn trú xanh lam */}
              <path d="M -16 -38 L 16 -38 L 22 25 L -22 25 Z" fill="#1e40af" stroke={INK} strokeWidth={5} />
              <HanShield x={-15} y={-10} scale={0.5} />
            </g>
          ))}

          {/* HIỆU ỨNG TÓE LỬA VA CHẠM BINH KHÍ */}
          <WeaponClash x={1080} y={640} atFrame={15} />
          <WeaponClash x={1190} y={580} atFrame={55} />
          <WeaponClash x={1260} y={660} atFrame={105} />
        </g>

        {/* Mưa tên bắn rợp trời */}
        <ArrowVolley count={14} fromLeft={true} speed={55} />

        {/* Bụi và tàn đóm bốc lên */}
        <Particles kind="dust" count={30} seed="ct206" />
        <Particles kind="ember" count={25} seed="em206" />
      </svg>

      {/* Bảng chữ lớn giật tít sử thi */}
      <div
        style={{
          position: "absolute",
          left: 90,
          top: 90,
          padding: "14px 34px",
          background: "#dc2626",
          border: `6px solid ${INK}`,
          boxShadow: `10px 10px 0 ${INK}`,
          fontFamily: font("title"),
          fontWeight: 900,
          fontSize: 52,
          color: "#fff",
          letterSpacing: 2,
        }}
      >
        QUÉT SẠCH 65 THÀNH TRÌ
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
        Hạ Mê Linh · Phá Cổ Loa · Giải phóng Luy Lâu
      </div>
    </AbsoluteFill>
  );
};
