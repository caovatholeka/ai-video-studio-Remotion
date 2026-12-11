import React from "react";
import { Thumbnail } from "../../kit/thumbnail/Thumbnail";
import { Sky, Hills } from "../../kit/scenery/landscape";
import { Bust, placeBust } from "../../kit/characters/bust/Bust";
import { G } from "./timeline";

export const Vn4000NamTap1Thumbnail: React.FC = () => (
  <Thumbnail
    world={
      <>
        {/* Bầu trời hoàng hôn nguyên thủy */}
        <Sky top="#2c1a12" bottom="#66341d" horizon={720} />
        {/* Dãy núi đá vôi cổ xưa */}
        <Hills base={660} color="#3d281a" seed="thumb-hills-far" />
        <Hills base={720} color="#21150f" seed="thumb-hills-near" />
        <rect x={0} y={720} width={1920} height={360} fill="#18110b" />

        {/* Vầng hào quang mặt trời Trống đồng Đông Sơn */}
        <circle cx={1450} cy={480} r={280} fill="#f59e0b" opacity={0.25} />
        <circle cx={1450} cy={480} r={220} fill="#d97706" opacity={0.35} />
        <circle cx={1450} cy={480} r={160} fill="#b45309" opacity={0.5} />
        {/* Vòng tròn mặt trời 14 tia sáng */}
        <circle cx={1450} cy={480} r={90} fill="#fbbf24" stroke="#78350f" strokeWidth={6} />
        {Array.from({ length: 14 }).map((_, i) => {
          const ang = (i * 360) / 14;
          const rad = (ang * Math.PI) / 180;
          const x1 = 1450 + Math.cos(rad) * 95;
          const y1 = 480 + Math.sin(rad) * 95;
          const x2 = 1450 + Math.cos(rad) * 150;
          const y2 = 480 + Math.sin(rad) * 150;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fef3c7" strokeWidth={5} strokeLinecap="round" />;
        })}

        {/* Nhân vật Host Thầy Đồ dẫn dắt */}
        <Bust costume="vnThayDo" face="Explaining" transform={placeBust(1120, 540, 0.85)} />

        {/* Nhãn hiện vật */}
        <rect x={1300} y={760} width={300} height={60} rx={12} fill="#78350f" stroke="#fbbf24" strokeWidth={3} />
        <text x={1450} y={802} textAnchor="middle" fill="#fef3c7" fontSize={26} fontWeight="bold" fontFamily={G.fonts.title}>
          TRỐNG ĐỒNG ĐÔNG SƠN
        </text>
      </>
    }
    textSide="left"
    lines={[
      { text: "TẬP 1: 800.000 NĂM", size: 85, color: "#fbbf24", font: "headline" },
      { text: "VIỆT NAM TIỀN SỬ", size: 140, color: "#ffffff", font: "headline" },
    ]}
    stamp={{ text: "HÀNH TRÌNH 4.000 NĂM", x: 90, y: 520 }}
  />
);

