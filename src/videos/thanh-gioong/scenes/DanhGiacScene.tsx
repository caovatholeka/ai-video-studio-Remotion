// Cảnh 5: Cao trào — Quét sạch giặc Ân: roi sắt gãy, nhổ tre đằng ngà quật tan quân thù
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, ip, shakes } from "../../../kit/core/anim";
import { Sky, Karst, Ground, Tree } from "../../../kit/scenery/landscape";
import { Flames, Smoke, SpeedLines } from "../../../kit/effects/effects";
import { Puppet } from "../../../kit/characters/puppet/Puppet";
import { POSES, runPose } from "../../../kit/characters/puppet/poses";
import { Bust } from "../../../kit/characters/bust/Bust";
import { CaptionBox, Tag } from "../../../kit/dialogue/dialogue";
import { Icon } from "../../../kit/props/props";
import { G, cueAt, sec } from "../timeline";

const GROUND = 890;

export const DanhGiacScene: React.FC = () => {
  const f = useCurrentFrame();

  const tBreak = cueAt("danh-giac", 1, -0.2); // mốc roi sắt gãy
  const tBamboo = cueAt("danh-giac", 1, 2.5); // nhổ tre đánh tiếp
  const tVictory = cueAt("danh-giac", 2, -0.2); // thắng trận

  // Rung máy quay lúc đánh mạnh và lúc quật tre
  const rung = shakes(f, [sec(2), tBreak + 10, tBamboo + sec(1.5), tVictory], 22, 16);

  const cam = {
    ...camKeys(f, [
      { at: 0, zoom: 1.05, cx: 800, cy: 560 },
      { at: tBreak, zoom: 1.2, cx: 960, cy: 580 },
      { at: tVictory, zoom: 1.05, cx: 960, cy: 540 },
    ]),
    sx: rung.x,
    sy: rung.y,
  };

  const isBroken = f >= tBreak;
  const hasBamboo = f >= tBamboo;

  // Lính giặc tháo chạy từ phải sang mép màn hình
  const enemyRunX = ip(f, [tBamboo, tVictory + sec(3)], [1400, 2200]);

  return (
    <AbsoluteFill style={{ background: G.palette.bg }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={camTransform(cam)}>
          <Sky preset="dusk" top="#45120d" bottom="#b91c1c" horizon={GROUND} />
          <Karst base={GROUND - 100} far="#2b0a07" mid="#1a0504" />
          <Ground y={GROUND} color="#2d1612" />

          {/* Khói lửa chiến trường */}
          <Flames x={300} y={GROUND} size={160} />
          <Flames x={1600} y={GROUND} size={140} />
          <Smoke x={900} y={GROUND - 100} size={120} />

          {/* Rặng tre bên đường (bị nhổ bớt khi Gióng nhổ tre) */}
          <Tree kind="bamboo" x={150} y={GROUND} s={1.1} />
          {!hasBamboo && <Tree kind="bamboo" x={680} y={GROUND} s={1.15} />}

          {/* Gióng cưỡi ngựa sắt và vung vũ khí */}
          <g transform={`translate(750 ${GROUND - 150})`}>
            {/* Ngọn lửa ngựa phun */}
            <g transform="translate(220 -80) rotate(-10)">
              <Flames x={0} y={0} size={180} colors={["#ef4444", "#f97316", "#fde047"]} />
            </g>

            {/* Ngựa sắt */}
            <g transform="translate(40 -20) scale(1.7) scale(-1 1)">
              <Icon name="fluent-emoji-flat:horse" x={0} y={0} size={240} />
            </g>

            {/* Gióng trên lưng ngựa: vung roi hoặc vung tre */}
            <g transform="translate(-100 -240) scale(0.62)">
              <Bust
                costume="vnTuong"
                face="Driven"
                raise={1}
                hold="sword"
              />
            </g>

            {/* Cụm tre đằng ngà Gióng cầm quật túi bụi */}
            {hasBamboo && (
              <g transform="translate(60 -290) rotate(-45) scale(0.85)">
                <Tree kind="bamboo" x={0} y={0} s={1.2} color="#fbbf24" />
              </g>
            )}
          </g>

          {/* Quân giặc Ân: ban đầu chống cự, sau đó bỏ chạy và quỳ xin hàng */}
          <g transform={`translate(${enemyRunX} ${GROUND})`}>
            <Puppet
              costume="bacTuong"
              pose={f >= tVictory ? POSES.quy : runPose(f * 0.28)}
              face="Fear"
              x={0}
              y={0}
              scale={0.52}
              flip={true}
            />
            <Puppet
              costume="bacLinh"
              pose={f >= tVictory ? POSES.nga : runPose(f * 0.28 + 1)}
              face="Fear"
              x={180}
              y={0}
              scale={0.48}
              flip={true}
            />
          </g>

          {/* Đường tia tốc độ khi vung đòn */}
          {f >= tBamboo && f < tBamboo + 25 && <SpeedLines count={30} color="#fef08a" />}
        </g>
      </svg>

      {/* Nhãn chú thích khi roi sắt gãy và nhổ tre */}
      {isBroken && !hasBamboo && (
        <Tag from={tBreak} to={tBamboo} text="ROI SẮT GÃY ĐÔI!" x={600} y={180} bg="#ef4444" color="#fff" />
      )}
      {hasBamboo && (
        <Tag from={tBamboo} to={tVictory} text="NHỔ TRE ĐẰNG NGÀ ĐÁNH GIẶC!" x={560} y={180} bg="#eab308" color="#1d1a16" />
      )}

      <CaptionBox
        from={cueAt("danh-giac", 0, -0.2)}
        to={cueAt("danh-giac", 1, -0.5)}
        text="Trận huyết chiến dưới chân núi Trâu Sơn"
        fontName={G.fonts.title}
        bg="#fee2e2"
      />
    </AbsoluteFill>
  );
};
