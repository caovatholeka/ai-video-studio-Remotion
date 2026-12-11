// Cảnh 7: Bài học & Dấu tích — Tre đằng ngà, ao hồ vết chân ngựa, biểu tượng bất diệt
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, ip } from "../../../kit/core/anim";
import { Sky, Hills, Ground, Tree } from "../../../kit/scenery/landscape";
import { Water } from "../../../kit/scenery/water";
import { Particles } from "../../../kit/effects/effects";
import { Stamp, CaptionBox } from "../../../kit/dialogue/dialogue";
import { Flag } from "../../../kit/props/props";
import { G, cueAt, sec } from "../timeline";

const GROUND = 860;

export const DauTichScene: React.FC = () => {
  const f = useCurrentFrame();

  const tStamp = cueAt("dau-tich", 1, 1.2);

  const cam = camKeys(f, [
    { at: 0, zoom: 1, cx: 960, cy: 540 },
    { at: sec(6), zoom: 1.08, cx: 960, cy: 560 },
    { at: tStamp, zoom: 1.15, cx: 960, cy: 500 },
  ]);

  return (
    <AbsoluteFill style={{ background: G.palette.bg }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={camTransform(cam)}>
          <Sky preset="day" top="#7dd3fc" bottom="#fef9c3" horizon={GROUND} />
          <Hills base={GROUND - 120} color="#86efac" seed="dt-far" />
          <Hills base={GROUND - 40} color="#4ade80" seed="dt-mid" />
          <Ground y={GROUND} color="#d9f99d" />

          {/* Những ao hồ hình vết chân ngựa liên tiếp quanh vùng */}
          <g transform="translate(480 920)">
            <ellipse cx={0} cy={0} rx={160} ry={45} fill="#38bdf8" opacity={0.8} stroke="#1d1a16" strokeWidth={5} />
            <Water level={940} color="#0284c7" foam="#e0f2fe" opacity={0.6} />
          </g>
          <g transform="translate(960 940)">
            <ellipse cx={0} cy={0} rx={180} ry={50} fill="#38bdf8" opacity={0.8} stroke="#1d1a16" strokeWidth={5} />
            <Water level={960} color="#0284c7" foam="#e0f2fe" opacity={0.6} />
          </g>
          <g transform="translate(1440 910)">
            <ellipse cx={0} cy={0} rx={150} ry={42} fill="#38bdf8" opacity={0.8} stroke="#1d1a16" strokeWidth={5} />
            <Water level={930} color="#0284c7" foam="#e0f2fe" opacity={0.6} />
          </g>

          {/* Những rặng tre đằng ngà vàng óng */}
          <Tree kind="bamboo" x={200} y={GROUND} s={1.15} color="#eab308" />
          <Tree kind="bamboo" x={320} y={GROUND} s={0.95} color="#facc15" />
          <Tree kind="bamboo" x={1680} y={GROUND} s={1.2} color="#eab308" />
          <Tree kind="bamboo" x={1790} y={GROUND} s={1.0} color="#facc15" />

          {/* Lá cờ hội Gióng phấp phới muôn đời */}
          <Flag x={920} y={450} w={120} h={80} color="#b91c1c" text="Gióng" textColor="#fef08a" />

          {/* Hạt bụi vàng thanh bình */}
          <Particles kind="petal" count={25} color="#fef08a" />
        </g>
      </svg>

      {/* Dấu ấn muôn đời bất tử */}
      {f >= tStamp && (
        <Stamp
          at={tStamp}
          text="BẤT TỬ"
          sub="KHÍ PHÁCH ĐẠI VIỆT"
          x={960}
          y={260}
          color="#b91c1c"
        />
      )}

      <CaptionBox
        from={cueAt("dau-tich", 0, -0.2)}
        to={cueAt("dau-tich", 1, -0.5)}
        text="Dấu tích ngàn năm lưu truyền vùng Sóc Sơn"
        fontName={G.fonts.title}
        bg="#fef9c3"
      />
    </AbsoluteFill>
  );
};

