// Demo Actor (B-015) + nhân vật tự thở (B-016). Composition "Demo-Actor", 300 frame.
// Cả cảnh chỉ là 3 danh sách việc — không có dòng toán tư thế/quãng đi nào.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Actor } from "../kit/characters/puppet/Actor";
import { ImpactFlash } from "../kit/effects/transform";
import { useCurrentFrame } from "remotion";
import { shake } from "../kit/core/anim";
import { CitySkyline } from "../kit/scenery/buildings";
import { Ground, Sky, Clouds } from "../kit/scenery/landscape";
import { font } from "../kit/core/fonts";
import { INK } from "../kit/core/palettes";

const G = 880;
const S = 0.42;
const HIT = 200;

export const ActorDemo: React.FC = () => {
  const f = useCurrentFrame();
  const sh = shake(f, HIT, 14, 18);
  return (
    <AbsoluteFill style={{ background: "#cfe6f2" }}>
      <svg width={1920} height={1080}>
        <g transform={`translate(${sh.x} ${sh.y})`}>
          <Sky preset="day" horizon={G} />
          <Clouds y={170} />
          <CitySkyline base={G - 20} seed="ad" />
          <Ground y={G} color="#b9b2a4" />
          {/* người qua đường: đứng yên vẫn thở, giật mình, rồi chạy mất */}
          <Actor costume="hocSinh" scale={S * 0.92} ground={G} start={{ x: 1480, flip: true }} seed={3}
            script={[
              { at: HIT + 3, do: "react", kind: "giatMinh" },
              { at: HIT + 6, do: "face", face: "ConcernedFear" },
              { at: 250, do: "exit", dir: 1, run: true },
            ]} />
          {/* tên trộm: chạy vào, thủ thế, bị đánh văng */}
          <Actor costume="haiTac" scale={S} ground={G} start={{ x: 2150, face: "Contempt" }}
            script={[
              { at: 70, do: "run", to: 880, then: "thuThe" },
              { at: HIT, do: "react", kind: "vang" },
              { at: HIT + 2, do: "face", face: "ConcernedFear" },
            ]} />
          {/* thám tử: đi vào, chỉ tay nói, đổi nét mặt, đấm, khoanh tay */}
          <Actor costume="thamTu" scale={S} ground={G} start={{ x: -220 }} talk={[[100, 150], [262, 296]]}
            script={[
              { at: 8, do: "walk", to: 690 },
              { at: 100, do: "pose", pose: "chiTay" },
              { at: 150, do: "face", face: "Rage" },
              { at: 160, do: "pose", pose: "thuThe" },
              { at: HIT, do: "strike", kind: "dam" },
              { at: 250, do: "pose", pose: "khoanhTay" },
              { at: 250, do: "face", face: "Smile" },
            ]} />
          <ImpactFlash f={f} at={HIT} x={835} y={G - 280} size={90} />
        </g>
      </svg>
      <div style={{ position: "absolute", left: 40, top: 32, background: "#fffbe9", border: `5px solid ${INK}`, borderRadius: 14, padding: "10px 20px", fontFamily: font("body") }}>
        <div style={{ fontSize: 34, fontWeight: 900 }}>Actor — khai báo việc theo lời</div>
        <div style={{ fontSize: 22 }}>walk · run · pose · face · strike · react · exit · nhân vật tự thở khi đứng</div>
      </div>
    </AbsoluteFill>
  );
};
