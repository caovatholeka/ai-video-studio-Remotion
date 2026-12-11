import React from "react";
import { IntroChao } from "../../../kit/scenes/IntroChao";
import { LoiKet } from "../../../kit/scenes/LoiKet";
import { Tree, Hills } from "../../../kit/scenery/landscape";
import { cueAt, talkWindows, G } from "../timeline";

export const IntroScene: React.FC = () => (
  <IntroChao
    host="vnThayDo"
    topic="THÁNH GIÓNG"
    sub="Phù Đổng Thiên Vương đánh tan giặc Ân"
    topicAt={cueAt("intro", 1, -0.2)}
    talkWindows={talkWindows("intro")}
    bg={G.palette.bg}
    titleFont="calligraphy"
    particles="petal"
    backdrop={
      <g opacity={0.4}>
        <Hills base={1020} color={G.palette.far} />
        <Tree kind="bamboo" x={240} y={1000} s={0.9} />
        <Tree kind="bamboo" x={1720} y={1000} s={0.9} />
      </g>
    }
  />
);

export const LoiKetScene: React.FC = () => (
  <LoiKet
    host="vnThayDo"
    talkWindows={talkWindows("loi-ket")}
    line="Hẹn gặp lại!"
    buttonAt={cueAt("loi-ket", 0, 1.2)}
    bg={G.palette.bg}
  />
);

