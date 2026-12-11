import React from "react";
import { Thumbnail } from "../../kit/thumbnail/Thumbnail";
import { Sky } from "../../kit/scenery/landscape";
import { Bust, placeBust } from "../../kit/characters/bust/Bust";
import { VictorianBuildings, CobblestoneRoad, GasLamp } from "./components/VictorianElements";

export const JackTheRipperThumbnail: React.FC = () => (
  <Thumbnail
    world={
      <>
        {/* Bầu trời đêm sương mù London Noir */}
        <Sky top="#0a0b10" bottom="#181c28" horizon={720} />
        {/* Dãy nhà phố gạch thời Victoria */}
        <VictorianBuildings baseY={760} seed="thumb-vic" />
        {/* Đường đá cuội bóng sương */}
        <CobblestoneRoad baseY={760} height={320} />
        {/* Cột đèn khí ga tỏa quầng sáng vàng rực */}
        <GasLamp x={680} y={760} s={1.1} lightRadius={320} />
        {/* Bóng đen Jack the Ripper với mũ chóp cao Victoria bí hiểm */}
        <g opacity={0.65} transform="translate(1080 340)">
          <Bust costume="victorianRipper" face="Blank" transform={placeBust(0, 420, 0.72)} />
        </g>
        {/* Thám tử điều tra cận cảnh, nét mặt nghiêm nghị điều tra */}
        <Bust
          costume="victorianDetective"
          face="Serious"
          transform={placeBust(1480, 520, 0.88)}
        />
        {/* Vòng tròn đỏ khoanh vùng điểm nhấn trinh thám */}
        <circle cx={1080} cy={340} r={160} fill="none" stroke="#ef4444" strokeWidth={10} strokeDasharray="20 12" />
        <text x={1080} y={540} textAnchor="middle" fill="#ef4444" fontSize={32} fontWeight="bold" letterSpacing={4}>
          HUNG THỦ LÀ AI?
        </text>
      </>
    }
    textSide="left"
    lines={[
      { text: "BÍ ẨN 140 NĂM", size: 100, color: "#ffd23f", font: "headline" },
      { text: "JACK THE RIPPER", size: 165, color: "#ffffff", font: "headline" },
    ]}
    stamp={{ text: "LONDON 1888", x: 90, y: 520 }}
  />
);

