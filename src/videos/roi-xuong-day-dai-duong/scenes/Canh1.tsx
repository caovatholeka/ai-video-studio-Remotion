import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, ip, toScreen } from "../../../kit/core/anim";
import { Clouds, Hills, Sky } from "../../../kit/scenery/landscape";
import { Puppet, puppetMouth } from "../../../kit/characters/puppet/Puppet";
import { POSES, walkPose, walkTravel, mixPose } from "../../../kit/characters/puppet/poses";
import { SpeechBubble } from "../../../kit/dialogue/dialogue";
import { G, getScene, sec } from "../timeline";

const GROUND = 900;

export const Canh1: React.FC = () => {
  const f = useCurrentFrame();
  const b = getScene("canh-1").bubbles![0];
  const cam = camKeys(f, [
    { at: 0, zoom: 1, cx: 960, cy: 540 },
    { at: 240, zoom: 1.08, cx: 1000, cy: 560 },
  ]);
  // Nhân vật đi vào 0–3s rồi đứng lại chỉ tay và nói. walkTravel → bàn chân không trượt.
  const scale = 0.55;
  const walking = f < sec(3);
  const x = 150 + walkTravel(Math.min(f, sec(3))) * scale;
  const pose = walking ? walkPose(f * 0.18) : mixPose(POSES.dung, POSES.chiTay, ip(f, [sec(3), sec(3.5)], [0, 1]));
  const [mx, my] = toScreen(cam, ...puppetMouth(x, GROUND + 20, scale)); // miệng nhân vật trên màn hình
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={camTransform(cam)}>
          <Sky top={G.palette.skyTop} bottom={G.palette.skyBottom} horizon={GROUND} />
          <Clouds y={200} />
          <Hills base={GROUND - 60} color={G.palette.far} seed="a" />
          <Hills base={GROUND} color={G.palette.mid} seed="b" />
          <rect x={-1200} y={GROUND} width={4300} height={800} fill={G.palette.near} />
          <Puppet costume={G.costumes[0]} pose={pose} x={x} y={GROUND + 20} scale={scale} talking={f >= sec(b.from) && f < sec(b.to) - 10} talkFace="Explaining" />
        </g>
      </svg>
      <SpeechBubble from={sec(b.from)} to={sec(b.to)} text={b.text} speaker={b.speaker} variant={b.variant} x={mx + 420} y={my - 140} tailX={mx + 30} tailY={my - 20} fontName={G.fonts.bubble} />
    </AbsoluteFill>
  );
};
