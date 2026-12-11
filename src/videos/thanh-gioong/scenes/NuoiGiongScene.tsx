// Cảnh 3: Thử thách — Vua gom sắt rèn ngựa, cả làng Phù Đổng gom gạo nuôi Gióng lớn nhanh
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, ip } from "../../../kit/core/anim";
import { Sky, Hills, Ground, Tree } from "../../../kit/scenery/landscape";
import { Hut } from "../../../kit/scenery/buildings";
import { Puppet } from "../../../kit/characters/puppet/Puppet";
import { POSES, walkPose } from "../../../kit/characters/puppet/poses";
import { Flames, Particles } from "../../../kit/effects/effects";
import { CaptionBox } from "../../../kit/dialogue/dialogue";
import { Icon } from "../../../kit/props/props";
import { G, cueAt, sec } from "../timeline";

const GROUND = 890;

export const NuoiGiongScene: React.FC = () => {
  const f = useCurrentFrame();

  const cam = camKeys(f, [
    { at: 0, zoom: 1, cx: 960, cy: 540 },
    { at: sec(6), zoom: 1.1, cx: 600, cy: 600 },
    { at: sec(14), zoom: 1.15, cx: 1200, cy: 640 },
  ]);

  // Cậu bé Gióng lớn dần theo thời gian (scale tăng từ 0.35 lên 0.72)
  const giongScale = ip(f, [cueAt("nuoi-giong", 1, 0), cueAt("nuoi-giong", 2, 2.0)], [0.38, 0.75]);

  // Dân làng mang cơm đi tới
  const tVillager = cueAt("nuoi-giong", 2, -0.5);
  const vilWalking = f >= tVillager && f < tVillager + sec(4.5);
  const vilX = ip(f, [tVillager, tVillager + sec(4.5)], [400, 820]);
  const vilPose = vilWalking ? walkPose((f - tVillager) * 0.16) : POSES.chiTay;

  return (
    <AbsoluteFill style={{ background: G.palette.bg }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={camTransform(cam)}>
          <Sky top="#8ec5fc" bottom="#e0c3fc" horizon={GROUND} />
          <Hills base={GROUND - 100} color="#7b9e87" seed="ng-far" />
          <Hills base={GROUND - 30} color="#5a8268" seed="ng-mid" />
          <Ground y={GROUND} color={G.palette.near} />

          {/* Cụm tre làng */}
          <Tree kind="bamboo" x={120} y={GROUND} s={1.1} />
          <Tree kind="bamboo" x={1750} y={GROUND} s={1.1} />

          {/* Lò rèn đúc ngựa sắt và roi sắt phía xa bên trái */}
          <g transform="translate(320 890)">
            {/* Lò than rực lửa */}
            <rect x={-80} y={-90} width={160} height={90} rx={12} fill="#4a3b32" stroke="#1d1a16" strokeWidth={6} />
            <Flames x={0} y={-90} size={110} colors={["#ef4444", "#f97316", "#fde047"]} />
            {/* Đe sắt và búa */}
            <rect x={120} y={-50} width={90} height={50} rx={6} fill="#475569" stroke="#1d1a16" strokeWidth={5} />
            <Icon name="game-icons:crossed-swords" x={165} y={-70} size={50} />
          </g>

          {/* Nhà tranh của làng */}
          <Hut x={1450} y={GROUND} s={1.2} />

          {/* Dân làng Phù Đổng chung sức mang nồi cơm, thúng gạo */}
          {f >= tVillager && (
            <Puppet
              costume="vnNongDan"
              pose={vilPose}
              x={vilX}
              y={GROUND}
              scale={0.52}
              flip={false}
            />
          )}

          {/* Mẹ Gióng ân cần chăm sóc bên cạnh */}
          <Puppet
            costume="vnNuTuThan"
            pose={POSES.dung}
            face="SmileBig"
            x={1320}
            y={GROUND}
            scale={0.54}
            flip={true}
          />

          {/* Cậu bé Gióng lớn nhanh như thổi */}
          <Puppet
            costume="vnNongDan"
            pose={POSES.reoHo}
            face="SmileBig"
            x={1080}
            y={GROUND}
            scale={giongScale}
            flip={true}
          />

          {/* Các nồi cơm, thúng gạo của bà con làng xóm chất đầy */}
          <g transform="translate(940 870)">
            <ellipse cx={0} cy={0} rx={36} ry={20} fill="#fef3c7" stroke="#1d1a16" strokeWidth={4} />
            <rect x={-36} y={-10} width={72} height={20} fill="#78350f" stroke="#1d1a16" strokeWidth={4} />
            <ellipse cx={45} cy={10} rx={30} ry={16} fill="#fef3c7" stroke="#1d1a16" strokeWidth={4} />
          </g>

          {/* Hạt hoa bay ấm áp biểu tượng tình làng nghĩa xóm */}
          <Particles kind="petal" count={20} color="#fbbf24" />
        </g>
      </svg>

      <CaptionBox
        from={cueAt("nuoi-giong", 0, -0.2)}
        to={cueAt("nuoi-giong", 1, -0.5)}
        text="Vua Hùng gom hết đồng sắt đúc ngựa, đúc roi"
        fontName={G.fonts.title}
        bg="#fef3c7"
      />
    </AbsoluteFill>
  );
};
