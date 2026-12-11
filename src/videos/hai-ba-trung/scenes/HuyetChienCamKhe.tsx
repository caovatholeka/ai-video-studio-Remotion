// Cảnh custom cho k313: HUYẾT CHIẾN CẤM KHÊ QUẢ CẢM
// Trận chiến quyết tử bi tráng giữa Hai Bà Trưng và quân xâm lược trong ánh hoàng hôn chiều tà
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camTransform, ip } from "../../../kit/core/anim";
import { font } from "../../../kit/core/fonts";
import { INK } from "../../../kit/core/palettes";
import { Particles } from "../../../kit/effects/effects";
import { WarElephant } from "../../../kit/props/elephant";
import { ArrowVolley, DongSonShield, DongSonSpear, HanShield, WeaponClash } from "../../../kit/props/weapons";
import { PlaceBg } from "../../../kit/shots/common";

export const HuyetChienCamKhe: React.FC = () => {
  const frame = useCurrentFrame();

  const shake = frame % 8 === 0 ? 6 : (frame % 8 === 1 ? -5 : 0);
  const zoom = ip(frame, [0, 210], [1.02, 1.14]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#26130b" }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {/* Nền núi cao Cấm Khê rực lửa hoàng hôn chiều tà */}
        <g transform={camTransform({ cx: 960, cy: 520, zoom: zoom * 0.95 })}>
          <PlaceBg place="nui-cao" time="chieu" seed={313} />
        </g>

        {/* Lớp giao chiến quyết tử giữa thung lũng */}
        <g transform={camTransform({ cx: 960, cy: 520, sy: shake, zoom })}>
          {/* Voi chiến của Hai Bà Trưng kiên cường trụ vững giữa sa trường */}
          <WarElephant
            x={560 + Math.sin(frame * 0.12) * 15}
            y={660}
            scale={0.96}
            walking={true}
            speed={0.16}
            trumpeting={true}
            rider="haiBaTrung"
            banner={true}
            dust={true}
            seed={313}
          />

          {/* Nghĩa quân quả cảm giương giáo chống cự */}
          {[160, 280, 420].map((cx, i) => (
            <g key={i} transform={`translate(${cx} ${730 + (i % 2) * 20})`}>
              <circle cx="0" cy="-55" r="18" fill="#fed7aa" stroke={INK} strokeWidth={4} />
              <path d="M -16 -37 L 16 -37 L 22 25 L -22 25 Z" fill="#991b1b" stroke={INK} strokeWidth={5} />
              <DongSonSpear x={25} y={-25} angle={55} scale={0.7} />
              <DongSonShield x={-20} y={-10} scale={0.45} />
            </g>
          ))}

          {/* Vòng vây quân giặc tầng tầng lớp lớp tràn vào */}
          {[1180, 1300, 1420, 1560].map((ex, j) => (
            <g key={j} transform={`translate(${ex - frame * 1.5} ${720 + (j % 2) * 25})`}>
              <circle cx="0" cy="-50" r="16" fill="#fecaca" stroke={INK} strokeWidth={4} />
              <path d="M -16 -70 L 0 -90 L 16 -70 Z" fill="#334155" stroke={INK} strokeWidth={4} />
              <path d="M -16 -34 L 16 -34 L 20 25 L -20 25 Z" fill="#1e3a8a" stroke={INK} strokeWidth={5} />
              <HanShield x={-25} y={-5} scale={0.65} />
              <line x1="-15" y1="-20" x2="-120" y2="-30" stroke="#334155" strokeWidth={8} strokeLinecap="round" />
            </g>
          ))}

          {/* Điểm va chạm binh khí tóe lửa */}
          <WeaponClash x={980} y={630} atFrame={20} />
          <WeaponClash x={1050} y={590} atFrame={60} />
          <WeaponClash x={960} y={660} atFrame={110} />
          <WeaponClash x={1040} y={620} atFrame={150} />
        </g>

        {/* Mưa tên bay rợp trời trong ánh chiều tà */}
        <ArrowVolley count={14} fromLeft={false} speed={52} />

        {/* Tàn đóm đỏ rực chiều tà và bụi mờ */}
        <Particles kind="ember" count={35} seed="ck313" />
        <Particles kind="dust" count={25} seed="du313" />
      </svg>

      {/* Bảng chữ lớn giật tít sử thi */}
      <div
        style={{
          position: "absolute",
          left: 90,
          top: 90,
          padding: "14px 34px",
          background: "#7f1d1d",
          border: `6px solid ${INK}`,
          boxShadow: `10px 10px 0 ${INK}`,
          fontFamily: font("title"),
          fontWeight: 900,
          fontSize: 52,
          color: "#fff",
          letterSpacing: 2,
        }}
      >
        HUYẾT CHIẾN CẤM KHÊ
      </div>
      <div
        style={{
          position: "absolute",
          left: 95,
          top: 185,
          padding: "8px 20px",
          background: "#fbbf24",
          border: `4px solid ${INK}`,
          fontFamily: font("body"),
          fontWeight: 800,
          fontSize: 28,
          color: INK,
        }}
      >
        Quyết tử vì non sông · Khí phách ngàn thu
      </div>
    </AbsoluteFill>
  );
};
