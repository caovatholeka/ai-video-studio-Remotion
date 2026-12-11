import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { IntroChao } from "../../../kit/scenes/IntroChao";
import { Rain, Fog } from "../../../kit/effects/effects";
import { G, talkWindows } from "../timeline";

export const IntroScene: React.FC = () => {
  const f = useCurrentFrame();

  const backdrop = (
    <g>
      {/* Khung cửa sổ thời Victoria đêm mưa */}
      <rect x={1100} y={80} width={700} height={700} rx={12} fill="#141824" stroke="#0e1017" strokeWidth={12} />
      {/* Nan cửa sổ hình chữ thập */}
      <line x1={1450} y1={80} x2={1450} y2={780} stroke="#0e1017" strokeWidth={10} />
      <line x1={1100} y1={430} x2={1800} y2={430} stroke="#0e1017" strokeWidth={10} />
      {/* Bầu trời đêm sương mù và ánh đèn vàng xa xa */}
      <circle cx={1350} cy={280} r={180} fill="#f5cf6d" opacity={0.08} />
      <circle cx={1600} cy={550} r={120} fill="#f5cf6d" opacity={0.05} />
      {/* Hiệu ứng mưa bên ngoài cửa sổ */}
      <Rain count={40} speed={1.2} angle={12} />
      <Fog opacity={0.25} />
    </g>
  );

  return (
    <AbsoluteFill style={{ background: "#18181b" }}>
      <IntroChao
        host="victorianDetective"
        hostFace="Serious"
        topic="JACK THE RIPPER"
        sub="HỒ SƠ BÍ ẨN MÙA THU LONDON 1888"
        topicAt={60}
        talkWindows={talkWindows("intro")}
        bg="#181920"
        accent="#9b1d20"
        textColor="#141418"
        titleFont={G.fonts.title}
        backdrop={backdrop}
        particles="none"
      />
    </AbsoluteFill>
  );
};
