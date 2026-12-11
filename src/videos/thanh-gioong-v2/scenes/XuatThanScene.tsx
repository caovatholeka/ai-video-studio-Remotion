// Cảnh 1: Xuất thân — Làng Phù Đổng, vết chân khổng lồ, mẹ ướm thử, em bé Gióng trong nôi
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, ip } from "../../../kit/core/anim";
import { Sky, Clouds, Hills, Ground, Tree } from "../../../kit/scenery/landscape";
import { Hut } from "../../../kit/scenery/buildings";
import { Puppet } from "../../../kit/characters/puppet/Puppet";
import { POSES, walkPose } from "../../../kit/characters/puppet/poses";
import { Particles, Aura } from "../../../kit/effects/effects";
import { CaptionBox } from "../../../kit/dialogue/dialogue";
import { INK } from "../../../kit/core/palettes";
import { G, cueAt, sec } from "../timeline";
import { ME_GIONG } from "../costumes";

const GROUND = 880;

export const XuatThanScene: React.FC = () => {
  const f = useCurrentFrame();

  const tC1 = cueAt("xuat-than", 1, -0.4);
  const tC2 = cueAt("xuat-than", 2, -0.4);

  // Chuyển 3 khung hình điện ảnh (K1.1 -> K1.2 -> K1.3)
  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: sec(5), zoom: 1.05, cx: 850, cy: 560 },
    { at: tC1, zoom: 1.3, cx: 680, cy: 680 },
    { at: tC1 + sec(5), zoom: 1.3, cx: 720, cy: 700 },
    { at: tC2, zoom: 1.2, cx: 1380, cy: 660 },
  ]);

  // Hành động mẹ bước tới và ướm chân (K1.2)
  const tMomStep = tC1 + sec(0.8);
  const momWalking = f >= tMomStep && f < tMomStep + sec(3.2);
  const momX = ip(f, [tMomStep, tMomStep + sec(3.2)], [360, 640]);
  const momPose = momWalking
    ? walkPose((f - tMomStep) * 0.16)
    : f >= tMomStep + sec(3.2) && f < tC2
    ? POSES.cuiChao // Cúi người ướm bàn chân
    : POSES.dung;

  // Vết chân khổng lồ phát sáng huyền bí
  const footprintGlow = 0.5 + 0.3 * Math.sin(f / 7);

  // Khung 1.3: Em bé Gióng trong nôi tre
  const babyVisible = f >= tC2 - sec(0.5);

  return (
    <AbsoluteFill style={{ background: G.palette.bg }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={camTransform(cam)}>
          <Sky top={G.palette.skyTop} bottom={G.palette.skyBottom} horizon={GROUND} />
          <Clouds y={150} />
          <Hills base={GROUND - 110} color={G.palette.far} seed="xt-far" />
          <Hills base={GROUND - 35} color={G.palette.mid} seed="xt-mid" />
          <Ground y={GROUND} color={G.palette.near} />

          {/* Rặng tre làng Phù Đổng đong đưa thanh bình */}
          <Tree kind="bamboo" x={100} y={GROUND} s={1.15} />
          <Tree kind="bamboo" x={230} y={GROUND} s={0.95} />
          <Tree kind="bamboo" x={1680} y={GROUND} s={1.2} />
          <Tree kind="bamboo" x={1820} y={GROUND} s={1.0} />

          {/* Gian nhà tranh ấm cúng */}
          <Hut x={1380} y={GROUND} s={1.25} />

          {/* Vết chân khổng lồ kỳ bí trên đồng đất (K1.2) */}
          <g transform="translate(730 895) rotate(-12)">
            {/* Hào quang huyền bí dưới chân thần */}
            <Aura x={0} y={-20} r={140} color="#f59e0b" />

            {/* Lòng bàn chân khổng lồ in sâu trên đất */}
            <ellipse cx={0} cy={0} rx={115} ry={62} fill="#3b2b1a" opacity={0.7} stroke={INK} strokeWidth={6} />
            <circle cx={-90} cy={-12} r={34} fill="#3b2b1a" opacity={0.7} stroke={INK} strokeWidth={5} />
            {/* 5 ngón chân thần kỳ */}
            {[
              [-135, -52, 22],
              [-108, -80, 20],
              [-72, -90, 18],
              [-35, -90, 16],
              [2, -84, 15],
            ].map(([dx, dy, r], i) => (
              <circle key={i} cx={dx} cy={dy} r={r} fill="#3b2b1a" opacity={0.7} stroke={INK} strokeWidth={4} />
            ))}
          </g>

          {/* Mẹ Gióng (ME_GIONG) ở K1.1 và K1.2 */}
          {f < tC2 && (
            <Puppet
              costume={ME_GIONG}
              pose={momPose}
              x={momX}
              y={GROUND}
              scale={0.52}
              face={f >= tMomStep + sec(3.2) ? "Awe" : "SmileBig"}
            />
          )}

          {/* Gian phòng ấm áp và nôi em bé Gióng (K1.3) */}
          {babyVisible && (
            <g>
              {/* Mẹ đứng cạnh nôi chăm sóc ân cần */}
              <Puppet
                costume={ME_GIONG}
                pose={POSES.dung}
                x={1260}
                y={GROUND}
                scale={0.52}
                face="SmileBig"
                flip={false}
              />

              {/* Nôi tre mộc mạc */}
              <g transform="translate(1420 830)">
                <rect x={-80} y={-10} width={160} height={55} rx={12} fill="#9c6d3b" stroke={INK} strokeWidth={6} />
                <path d="M -70 45 L -85 75 M 70 45 L 85 75 M -85 75 C -30 90 30 90 85 75" fill="none" stroke={INK} strokeWidth={6} />
                {/* Đệm vải êm ái */}
                <rect x={-70} y={0} width={140} height={25} rx={6} fill="#fde68a" stroke={INK} strokeWidth={3} />
              </g>

              {/* Em bé Gióng trong nôi — dùng Puppet age="baby" */}
              <Puppet
                costume="vnNongDan"
                pose={POSES.ngoiBet}
                age="baby"
                x={1420}
                y={840}
                scale={0.46}
                face="Calm"
              />
            </g>
          )}

          {/* Cánh hoa bay lãng mạn làng quê */}
          <Particles kind="petal" count={22} color="#f472b6" />
        </g>
      </svg>

      {/* Thẻ chú thích dẫn chuyện */}
      <CaptionBox
        from={cueAt("xuat-than", 0, -0.2)}
        to={cueAt("xuat-than", 1, -0.5)}
        text="Làng Phù Đổng đời Hùng Vương thứ sáu"
        fontName={G.fonts.title}
        y={140}
      />
      <CaptionBox
        from={cueAt("xuat-than", 1, 0.2)}
        to={cueAt("xuat-than", 2, -0.5)}
        text="Ướm thử vết chân khổng lồ trên đồng đất"
        fontName={G.fonts.title}
        y={140}
      />
    </AbsoluteFill>
  );
};
