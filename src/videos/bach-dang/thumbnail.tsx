// Thumbnail YouTube: hoàng hôn đỏ, thuyền Nam Hán cháy trên bãi cọc, Ngô Quyền giơ kiếm; chữ "TRẬN / BẠCH ĐẰNG" + dấu 938.
import React from "react";
import { Thumbnail } from "../../kit/thumbnail/Thumbnail";
import { Sky, Sun, Karst } from "../../kit/scenery/landscape";
import { Water } from "../../kit/scenery/water";
import { Stake } from "../../kit/props/props";
import { HanShip } from "../../kit/props/ships";
import { Bust, placeBust } from "../../kit/characters/bust/Bust";

export const BachDangThumbnail: React.FC = () => (
  <Thumbnail
    world={
      <>
        <Sky preset="dusk" top="#7a1f12" bottom="#f29b4b" horizon={720} />
        <Sun x={760} y={520} r={150} color="#ffd27a" />
        <Karst base={720} far="#5a2a1f" mid="#3d1d16" />
        {[520, 600, 690, 780, 860, 950].map((x, i) => (
          <Stake key={i} x={x} y={760 + (i % 2) * 18} lean={-12 + i * 3} length={400} />
        ))}
        <g transform="translate(330 380) scale(0.95) rotate(-9 320 460)">
          <HanShip damage={1} fire={1} scared seed={3} />
        </g>
        <Water level={860} color="#5a2a1f" foam="#f6c29b" opacity={0.9} />
        <Bust costume="vnTuong" face="Driven" raise={1} hold="sword" transform={placeBust(1500, 560, 0.86)} />
      </>
    }
    textSide="left"
    lines={[
      { text: "TRẬN", size: 120, color: "#fff6e0", font: "headline" },
      { text: "BẠCH ĐẰNG", size: 230, color: "#ffd23f", font: "headline" },
    ]}
    stamp={{ text: "938", x: 90, y: 470 }}
  />
);
