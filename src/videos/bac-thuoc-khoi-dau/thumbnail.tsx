// Thumbnail YouTube: Bầu trời hoàng hôn rực lửa, thành quách cổ xưa, ngọn lửa chiến địa,
// Trưng Trắc giơ kiếm kiên cường quật khởi; chữ "1.000 NĂM / BẮC THUỘC" + dấu 111 TCN.
import React from "react";
import { Thumbnail } from "../../kit/thumbnail/Thumbnail";
import { Sky, Sun, Karst } from "../../kit/scenery/landscape";
import { CityWall } from "../../kit/scenery/buildings";
import { Flames } from "../../kit/effects/effects";
import { Bust, placeBust } from "../../kit/characters/bust/Bust";

export const BacThuocThumbnail: React.FC = () => (
  <Thumbnail
    world={
      <>
        {/* Bầu trời hoàng hôn rực lửa thời loạn chiến */}
        <Sky preset="dusk" top="#4a0f08" bottom="#c2410c" horizon={730} />
        <Sun x={820} y={480} r={170} color="#fde047" />
        <Karst base={730} far="#3d0c06" mid="#240704" />

        {/* Thành quách cổ xưa kiên cố */}
        <CityWall y={840} h={150} color="#451a03" />
        <rect x={-400} y={840} width={2800} height={300} fill="#1c0d02" />

        {/* Khói lửa chiến địa */}
        <Flames x={1060} y={850} size={250} colors={["#dc2626", "#ea580c", "#fde047"]} />

        {/* Hình tượng Trưng Trắc kiên cường phất cờ khởi nghĩa chiếm 40-50% khung hình */}
        <Bust
          costume="haiBaTrung"
          face="Driven"
          raise={1}
          hold="sword"
          backProp="spear"
          flip
          transform={placeBust(1460, 520, 0.94)}
        />
      </>
    }
    textSide="left"
    lines={[
      { text: "1.000 NĂM", size: 120, color: "#fff6e0", font: "headline" },
      { text: "\u00A0", size: 65, color: "transparent", stroke: "transparent" },
      { text: "BẮC THUỘC", size: 200, color: "#ffd23f", font: "headline" },
    ]}
    stamp={{ text: "111 TCN", x: 90, y: 560 }}
  />
);
