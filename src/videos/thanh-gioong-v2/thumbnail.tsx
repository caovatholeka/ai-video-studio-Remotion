// Thumbnail YouTube: Thánh Gióng cưỡi ngựa sắt phun lửa quật tre đằng ngà
import React from "react";
import { Thumbnail } from "../../kit/thumbnail/Thumbnail";
import { Sky, Karst, Sun, Clouds } from "../../kit/scenery/landscape";
import { Flames } from "../../kit/effects/effects";
import { Horse } from "../../kit/characters/animals/Horse";
import { GIONG } from "./costumes";

export const ThanhGioongV2Thumbnail: React.FC = () => (
  <Thumbnail
    world={
      <>
        <Sky top="#7f1d1d" bottom="#f97316" horizon={820} />
        <Sun x={1450} y={320} r={180} color="#fef08a" />
        <Clouds y={140} />
        <Karst base={820} far="#450a0a" mid="#262626" seed="thumb-karst" />

        {/* Lửa thiêu bốc cao từ chiến trường */}
        <Flames x={1120} y={750} size={200} />

        {/* Thánh Gióng dũng mãnh cưỡi ngựa sắt phun lửa quay sang trái */}
        <Horse
          x={1400}
          y={860}
          scale={0.62}
          variant="iron"
          gait="gallop"
          phase={1.8}
          fire={1}
          flip={true}
          rider={{
            costume: GIONG,
            pose: "cuoiNguaVungKiem",
            hold: "bamboo",
            itemAngle: -15,
          }}
        />
      </>
    }
    textSide="left"
    lines={[
      { text: "THÁNH GIÓNG", size: 175, color: "#ffd23f", font: "headline" },
      { text: "QUÉT SẠCH GIẶC", size: 135, color: "#ffffff", font: "headline" },
    ]}
    stamp={{ text: "HÙNG VƯƠNG", x: 90, y: 460, rotate: -6 }}
  />
);
