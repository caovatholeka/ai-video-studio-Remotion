// Thumbnail YouTube: hoàng hôn rực lửa, mây khói sa trường, cờ Mê Linh; Trưng Trắc giơ kiếm; chữ "HAI BÀ TRƯNG / QUẬT KHỞI" + dấu NĂM 40 SCN.
import React from "react";
import { Thumbnail } from "../../kit/thumbnail/Thumbnail";
import { Sky, Sun, Karst, Clouds } from "../../kit/scenery/landscape";
import { Smoke, Flames } from "../../kit/effects/effects";
import { Flag } from "../../kit/props/props";
import { Bust, placeBust } from "../../kit/characters/bust/Bust";

export const HaiBaTrungThumbnail: React.FC = () => (
  <Thumbnail
    world={
      <>
        {/* Bầu trời hoàng hôn rực lửa sa trường */}
        <Sky preset="dusk" top="#7f1d1d" bottom="#f97316" horizon={760} />
        <Sun x={680} y={440} r={160} color="#fef08a" glow />
        <Karst base={760} far="#5c1d18" mid="#3b110e" />
        <Clouds y={160} count={5} color="#fed7aa" opacity={0.4} />

        {/* Cờ khởi nghĩa Mê Linh tung bay kiêu hãnh giữa sa trường */}
        <line x1={950} y1={270} x2={950} y2={820} stroke="#1f2937" strokeWidth={10} strokeLinecap="round" />
        <Flag x={950} y={270} w={170} h={110} color="#b91c1c" text="LẠC" textColor="#fef08a" seed={1} />
        <line x1={1110} y1={320} x2={1110} y2={840} stroke="#1f2937" strokeWidth={8} strokeLinecap="round" />
        <Flag x={1110} y={320} w={150} h={100} color="#ca8a04" text="TRƯNG" textColor="#b91c1c" seed={3} />

        {/* Khói lửa chiến trận sa trường */}
        <Smoke x={780} y={730} size={130} seed={1} intensity={0.8} color="#2b1a18" />
        <Smoke x={960} y={720} size={150} seed={3} intensity={0.85} color="#2b1a18" />
        <Smoke x={1150} y={740} size={140} seed={7} intensity={0.75} color="#261614" />
        <Flames x={790} y={780} size={85} intensity={0.8} seed={6} />
        <Flames x={950} y={780} size={105} intensity={0.9} seed={2} />
        <Flames x={1120} y={800} size={85} intensity={0.8} seed={5} />

        {/* Đất gò chiến địa */}
        <path d="M -100 840 Q 500 770 1200 830 T 2100 810 L 2100 1150 L -100 1150 Z" fill="#2d130e" />
        <path d="M -100 900 Q 800 860 2100 910 L 2100 1150 L -100 1150 Z" fill="#1a0a07" />

        {/* Hình tượng Trưng Trắc hiên ngang giơ kiếm quật khởi */}
        <Bust
          costume="haiBaTrung"
          face="Driven"
          raise={1}
          hold="sword"
          transform={placeBust(1480, 540, 0.88)}
        />
      </>
    }
    textSide="left"
    lines={[
      { text: "HAI BÀ TRƯNG", size: 125, color: "#fff6e0", font: "headline" },
      { text: "QUẬT KHỞI", size: 210, color: "#ffd23f", font: "headline" },
    ]}
    stamp={{ text: "NĂM 40 SCN", x: 80, y: 470, color: "#b91c1c" }}
    vignette={0.6}
  />
);
