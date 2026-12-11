// Thumbnail YouTube: Thánh Gióng cưỡi ngựa sắt phun lửa oai phong, chữ THÁNH GIÓNG + ĐÁNH GIẶC ÂN
import React from "react";
import { Thumbnail } from "../../kit/thumbnail/Thumbnail";
import { Sky, Karst, Sun } from "../../kit/scenery/landscape";
import { Flames } from "../../kit/effects/effects";
import { Icon } from "../../kit/props/props";
import { Bust, placeBust } from "../../kit/characters/bust/Bust";

export const ThanhGioongThumbnail: React.FC = () => (
  <Thumbnail
    world={
      <>
        <Sky preset="dusk" top="#8b2616" bottom="#f59e0b" horizon={750} />
        <Sun x={800} y={480} r={160} color="#fde047" />
        <Karst base={750} far="#5c1d11" mid="#3e130b" />
        {/* Lửa ngựa sắt */}
        <Flames x={1120} y={880} size={260} colors={["#ef4444", "#f97316", "#fde047"]} />
        {/* Ngựa sắt biểu tượng */}
        <g transform="translate(1380 720) scale(1.6) scale(-1 1)">
          <Icon name="fluent-emoji-flat:horse" x={0} y={0} size={280} />
        </g>
        {/* Thánh Gióng dũng mãnh */}
        <Bust
          costume="vnTuong"
          face="Driven"
          raise={1}
          hold="sword"
          transform={placeBust(1440, 500, 0.95)}
        />
      </>
    }
    textSide="left"
    lines={[
      { text: "THÁNH GIÓNG", size: 170, color: "#ffd23f", font: "headline" },
      { text: "ĐÁNH GIẶC ÂN", size: 140, color: "#ffffff", font: "headline" },
    ]}
    stamp={{ text: "HÙNG VƯƠNG", x: 90, y: 450, rotate: -6 }}
  />
);

