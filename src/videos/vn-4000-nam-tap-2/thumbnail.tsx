import React from "react";
import { Thumbnail } from "../../kit/thumbnail/Thumbnail";
import { Sky, Hills } from "../../kit/scenery/landscape";
import { Bust, placeBust } from "../../kit/characters/bust/Bust";
import { G } from "./timeline";

export const Vn4000NamTap2Thumbnail: React.FC = () => (
  <Thumbnail
    world={
      <>
        {/* Bầu trời bình minh rực sáng đất Phong Châu */}
        <Sky top="#3b1d11" bottom="#854d0e" horizon={720} />
        {/* Đỉnh núi Nghĩa Lĩnh hùng vĩ */}
        <Hills base={660} color="#451a03" seed="thumb-nghia-linh-far" />
        <Hills base={720} color="#291205" seed="thumb-nghia-linh-near" />
        <rect x={0} y={720} width={1920} height={360} fill="#1c0d02" />

        {/* Hào quang Mặt trời Trống đồng Đông Sơn */}
        <circle cx={1450} cy={480} r={290} fill="#f59e0b" opacity={0.25} />
        <circle cx={1450} cy={480} r={230} fill="#d97706" opacity={0.35} />
        <circle cx={1450} cy={480} r={170} fill="#b45309" opacity={0.5} />
        {/* Vòng tròn mặt trời 14 tia sáng */}
        <circle cx={1450} cy={480} r={95} fill="#fbbf24" stroke="#78350f" strokeWidth={6} />
        {Array.from({ length: 14 }).map((_, i) => {
          const ang = (i * 360) / 14;
          const rad = (ang * Math.PI) / 180;
          const x1 = 1450 + Math.cos(rad) * 100;
          const y1 = 480 + Math.sin(rad) * 100;
          const x2 = 1450 + Math.cos(rad) * 155;
          const y2 = 480 + Math.sin(rad) * 155;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fef3c7" strokeWidth={5} strokeLinecap="round" />;
        })}

        {/* Hình tượng Vua Hùng với vương miện lông chim */}
        <Bust costume="hungVuong" face="Driven" hold="sword" transform={placeBust(1140, 520, 0.9)} />

        {/* Nhãn nhận diện */}
        <rect x={1280} y={760} width={340} height={60} rx={12} fill="#78350f" stroke="#fbbf24" strokeWidth={3} />
        <text x={1450} y={802} textAnchor="middle" fill="#fef3c7" fontSize={26} fontWeight="bold" fontFamily={G.fonts.title}>
          THỜI ĐẠI HÙNG VƯƠNG
        </text>
      </>
    }
    textSide="left"
    lines={[
      { text: "TẬP 2: BÌNH MINH", size: 85, color: "#fbbf24", font: "headline" },
      { text: "VĂN LANG", size: 150, color: "#ffffff", font: "headline" },
    ]}
    stamp={{ text: "HÀNH TRÌNH 4.000 NĂM", x: 90, y: 520 }}
  />
);
