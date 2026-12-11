// Cảnh 1: Xuất thân — Làng Phù Đổng, vết chân khổng lồ, mẹ ướm thử và sinh Gióng
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, ip } from "../../../kit/core/anim";
import { Sky, Clouds, Hills, Ground, Tree } from "../../../kit/scenery/landscape";
import { Hut } from "../../../kit/scenery/buildings";
import { Puppet } from "../../../kit/characters/puppet/Puppet";
import { POSES, walkPose } from "../../../kit/characters/puppet/poses";
import { Particles } from "../../../kit/effects/effects";
import { CaptionBox } from "../../../kit/dialogue/dialogue";
import { INK } from "../../../kit/core/palettes";
import { G, cueAt, sec } from "../timeline";

const GROUND = 880;

export const XuatThanScene: React.FC = () => {
  const f = useCurrentFrame();

  // Máy quay lia từ toàn cảnh làng quê sang cận cảnh vết chân và mẹ
  const cam = camKeys(f, [
    { at: 0, zoom: 1, cx: 960, cy: 540 },
    { at: sec(7), zoom: 1.15, cx: 800, cy: 620 },
    { at: sec(15), zoom: 1.25, cx: 1200, cy: 660 },
  ]);

  const tMomWalk = cueAt("xuat-than", 1, 0.5);
  const momWalking = f >= tMomWalk && f < tMomWalk + sec(3.5);
  const momX = ip(f, [tMomWalk, tMomWalk + sec(3.5)], [400, 720]);
  const momPose = momWalking ? walkPose((f - tMomWalk) * 0.16) : POSES.dung;

  // Vết chân khổng lồ hiện rõ dần từ câu 1
  const footOpacity = ip(f, [cueAt("xuat-than", 1, 0.2), cueAt("xuat-than", 1, 1.2)], [0, 1]);

  // Cậu bé Gióng nằm ngoan ngoãn bên nhà tranh ở phần sau
  const boyAppear = ip(f, [cueAt("xuat-than", 2, -0.5), cueAt("xuat-than", 2, 0.5)], [0, 1]);

  return (
    <AbsoluteFill style={{ background: G.palette.bg }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={camTransform(cam)}>
          <Sky top={G.palette.skyTop} bottom={G.palette.skyBottom} horizon={GROUND} />
          <Clouds y={160} />
          <Hills base={GROUND - 100} color={G.palette.far} seed="xd-far" />
          <Hills base={GROUND - 30} color={G.palette.mid} seed="xd-mid" />
          <Ground y={GROUND} color={G.palette.near} />

          {/* Rặng tre làng Phù Đổng */}
          <Tree kind="bamboo" x={120} y={GROUND} s={1.1} />
          <Tree kind="bamboo" x={240} y={GROUND} s={0.95} />
          <Tree kind="bamboo" x={1650} y={GROUND} s={1.15} />
          <Tree kind="bamboo" x={1780} y={GROUND} s={1.0} />

          {/* Ngôi nhà tranh của mẹ Gióng */}
          <Hut x={1320} y={GROUND} s={1.2} />

          {/* Vết chân khổng lồ kỳ bí trên đồng đất */}
          <g transform="translate(850 910) rotate(-15)" opacity={footOpacity}>
            {/* Lòng bàn chân lớn */}
            <ellipse cx={0} cy={0} rx={110} ry={60} fill="#3b2b1a" opacity={0.65} stroke={INK} strokeWidth={6} />
            <circle cx={-85} cy={-12} r={32} fill="#3b2b1a" opacity={0.65} stroke={INK} strokeWidth={5} />
            {/* Các ngón chân khổng lồ */}
            {[[-130, -50, 20], [-105, -75, 18], [-70, -85, 17], [-35, -85, 15], [0, -80, 14]].map(([dx, dy, r], i) => (
              <circle key={i} cx={dx} cy={dy} r={r} fill="#3b2b1a" opacity={0.65} stroke={INK} strokeWidth={4} />
            ))}
            {/* Ánh sáng thần kỳ le lói quanh vết chân */}
            <circle cx={-30} cy={-20} r={130} fill="#ffd700" opacity={0.15 + 0.08 * Math.sin(f / 8)} />
          </g>

          {/* Người mẹ đi tới ướm thử chân */}
          <Puppet
            costume="vnNuTuThan"
            pose={momPose}
            x={momX}
            y={GROUND}
            scale={0.52}
            flip={false}
          />

          {/* Chiếc nôi mộc mạc và cậu bé Gióng nằm ngoan ngoãn */}
          <g transform="translate(1180 840)" opacity={boyAppear}>
            {/* Chõng tre / nôi */}
            <rect x={-70} y={0} width={140} height={40} rx={8} fill="#8c6239" stroke={INK} strokeWidth={6} />
            <line x1={-55} y1={40} x2={-65} y2={60} stroke={INK} strokeWidth={6} />
            <line x1={55} y1={40} x2={65} y2={60} stroke={INK} strokeWidth={6} />
            {/* Cậu bé sơ sinh nằm */}
            <circle cx={-20} cy={-15} r={24} fill="#fad4c0" stroke={INK} strokeWidth={5} />
            <rect x={-5} y={-25} width={65} height={35} rx={10} fill="#c0392b" stroke={INK} strokeWidth={5} />
          </g>

          {/* Cánh hoa rơi lãng mạn làng quê */}
          <Particles kind="petal" count={25} color="#e87a90" />
        </g>
      </svg>

      {/* Khung chú thích dẫn truyện */}
      <CaptionBox
        from={cueAt("xuat-than", 0, -0.2)}
        to={cueAt("xuat-than", 1, -0.5)}
        text="Làng Phù Đổng đời Hùng Vương thứ sáu"
        fontName={G.fonts.title}
        bg="#fff2cf"
      />
    </AbsoluteFill>
  );
};

