// Cảnh 4: Thử thách / Chuyển mình — Vươn vai thành tráng sĩ, cưỡi ngựa sắt phun lửa xông trận
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, ip, shakes } from "../../../kit/core/anim";
import { Sky, Karst, Hills, Ground } from "../../../kit/scenery/landscape";
import { Flames, Lightning, Aura } from "../../../kit/effects/effects";
import { Puppet } from "../../../kit/characters/puppet/Puppet";
import { POSES } from "../../../kit/characters/puppet/poses";
import { Bust, placeBust } from "../../../kit/characters/bust/Bust";
import { CaptionBox } from "../../../kit/dialogue/dialogue";
import { Icon } from "../../../kit/props/props";
import { G, cueAt, sec } from "../timeline";

const GROUND = 880;

export const TrangSiScene: React.FC = () => {
  const f = useCurrentFrame();

  const tTransform = cueAt("trang-si", 0, 4.5);
  const tMount = cueAt("trang-si", 1, -0.2);

  // Rung mạnh lúc vươn vai biến hình và lúc ngựa hí
  const rung = shakes(f, [tTransform, tMount + sec(2)], 24, 18);

  const cam = {
    ...camKeys(f, [
      { at: 0, zoom: 1, cx: 960, cy: 540 },
      { at: tTransform, zoom: 1.15, cx: 960, cy: 520 },
      { at: tMount + sec(3), zoom: 1.25, cx: 1100, cy: 540 },
    ]),
    sx: rung.x,
    sy: rung.y,
  };

  const isTransformed = f >= tTransform;
  const isMounted = f >= tMount;

  // Ngựa sắt phi từ trái qua phải lúc xông trận
  const horseX = ip(f, [tMount + sec(2.5), tMount + sec(6.5)], [750, 1600]);

  return (
    <AbsoluteFill style={{ background: G.palette.bg }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={camTransform(cam)}>
          <Sky preset="dusk" top="#822c1f" bottom="#f6ad55" horizon={GROUND} />
          <Karst base={GROUND - 80} far="#5c2419" mid="#3e1810" />
          <Hills base={GROUND} color="#2d150e" />
          <Ground y={GROUND} color="#452317" />

          {/* Sấm sét báo hiệu người trời xuất thế */}
          {f >= tTransform - 10 && f < tTransform + 20 && (
            <Lightning at={[tTransform]} x={960} color="#fde047" />
          )}

          {/* Hào quang khi biến hình */}
          {f >= tTransform - 5 && f < tTransform + 40 && (
            <Aura x={960} y={GROUND - 250} r={280} color="#fde047" />
          )}

          {/* Trước khi biến hình: cậu bé nhỏ vươn vai */}
          {!isTransformed && (
            <Puppet
              costume="vnNongDan"
              pose={POSES.reoHo}
              face="Driven"
              x={960}
              y={GROUND}
              scale={0.7}
              flip={false}
            />
          )}

          {/* Sau khi biến hình nhưng chưa lên ngựa: tráng sĩ oai phong lẫm liệt */}
          {isTransformed && !isMounted && (
            <g transform="translate(0 -30)">
              <Bust
                costume="vnTuong"
                face="Driven"
                raise={1}
                hold="sword"
                transform={placeBust(960, 480, 0.95)}
              />
            </g>
          )}

          {/* Ngựa sắt phun lửa và tráng sĩ phi ra trận */}
          {isMounted && (
            <g transform={`translate(${horseX} ${GROUND - 150})`}>
              {/* Ngọn lửa ngựa phun đỏ rực */}
              <g transform="translate(220 -80) rotate(-10)">
                <Flames x={0} y={0} size={170} colors={["#ef4444", "#f97316", "#fde047"]} />
              </g>

              {/* Ngựa sắt dũng mãnh */}
              <g transform="translate(40 -20) scale(1.7) scale(-1 1)">
                <Icon name="fluent-emoji-flat:horse" x={0} y={0} size={240} />
              </g>

              {/* Tráng sĩ trên lưng ngựa */}
              <g transform="translate(-100 -240) scale(0.62)">
                <Bust costume="vnTuong" face="Driven" raise={1} hold="sword" />
              </g>
            </g>
          )}
        </g>
      </svg>

      <CaptionBox
        from={cueAt("trang-si", 0, -0.2)}
        to={cueAt("trang-si", 1, -0.5)}
        text="Giặc Ân áp sát chân núi Trâu Sơn"
        fontName={G.fonts.title}
        bg="#fee2e2"
      />
    </AbsoluteFill>
  );
};
