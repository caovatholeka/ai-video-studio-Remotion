// Cảnh 2: Tiếng nói đầu tiên — Giặc Ân xâm lược, sứ giả cầu hiền, Gióng cất tiếng nói rúng động non sông
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, ip } from "../../../kit/core/anim";
import { Sky, Clouds, Hills, Ground, Tree } from "../../../kit/scenery/landscape";
import { Hut } from "../../../kit/scenery/buildings";
import { Puppet } from "../../../kit/characters/puppet/Puppet";
import { POSES, walkPose } from "../../../kit/characters/puppet/poses";
import { Smoke, Aura } from "../../../kit/effects/effects";
import { SpeechBubble, CaptionBox } from "../../../kit/dialogue/dialogue";
import { Icon, Flag } from "../../../kit/props/props";
import { G, cueAt, sec } from "../timeline";
import { SU_GIA, ME_GIONG, GIAC_TUONG, GIAC_LINH } from "../costumes";

const GROUND = 890;

export const TiengNoiScene: React.FC = () => {
  const f = useCurrentFrame();

  const tC1 = cueAt("tieng-noi", 1, -0.4); // Sứ giả cầu hiền
  const tC2 = cueAt("tieng-noi", 2, -0.3); // Gióng cất tiếng nói
  const tC3 = cueAt("tieng-noi", 3, -0.3); // Gặp sứ giả đòi ngựa sắt

  // Chuyển 4 khung hình điện ảnh (K2.1 -> K2.2 -> K2.3 -> K2.4)
  const cam = camKeys(f, [
    { at: 0, zoom: 1.05, cx: 700, cy: 560 }, // K2.1 Quân giặc hung hãn
    { at: tC1, zoom: 1.12, cx: 800, cy: 620 }, // K2.2 Sứ giả triều đình
    { at: tC2, zoom: 1.25, cx: 1300, cy: 640 }, // K2.3 Gióng cất tiếng nói
    { at: tC3, zoom: 1.2, cx: 1100, cy: 620 }, // K2.4 Đối thoại sứ giả
  ]);

  // Hành động sứ giả đi vào rao truyền (K2.2)
  const tSgWalk = tC1 + sec(0.5);
  const sgWalking = f >= tSgWalk && f < tSgWalk + sec(4.0);
  const sgX = ip(f, [tSgWalk, tSgWalk + sec(4.0)], [200, 680]);
  const sgPose = sgWalking ? walkPose((f - tSgWalk) * 0.16) : POSES.chiTay;

  // Lời thoại hiện bong bóng
  const bubbleGiong1 = f >= tC2 + sec(2.8) && f < tC2 + sec(6.5);
  const bubbleGiong2 = f >= tC3 + sec(1.0) && f < tC3 + sec(5.8);

  return (
    <AbsoluteFill style={{ background: G.palette.bg }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={camTransform(cam)}>
          {/* Bầu trời u ám lúc giặc đến, rồi sáng dần khi hy vọng mở ra */}
          <Sky
            top={f < tC1 ? "#475569" : G.palette.skyTop}
            bottom={f < tC1 ? "#dc2626" : G.palette.skyBottom}
            horizon={GROUND}
          />
          <Clouds y={140} />
          <Hills base={GROUND - 120} color={f < tC1 ? "#334155" : G.palette.far} seed="tn-far" />
          <Hills base={GROUND - 40} color={f < tC1 ? "#1e293b" : G.palette.mid} seed="tn-mid" />
          <Ground y={GROUND} color={G.palette.near} />

          {/* Cảnh K2.1: Giặc Ân hung hãn tràn vào bờ cõi */}
          {f < tC1 + sec(1.5) && (
            <g opacity={ip(f, [tC1, tC1 + sec(1.2)], [1, 0])}>
              <Smoke x={500} y={GROUND - 80} size={120} />
              <Smoke x={900} y={GROUND - 100} size={140} />
              <Flag x={450} y={GROUND - 150} w={80} h={50} color="#1e293b" text="ÂN" />
              <Puppet
                costume={GIAC_TUONG}
                pose={POSES.giuongKiem}
                hold="sword"
                x={620}
                y={GROUND}
                scale={0.52}
                face="Angry"
              />
              <Puppet
                costume={GIAC_LINH}
                pose={POSES.thuThe}
                hold="spear"
                x={800}
                y={GROUND}
                scale={0.48}
                face="Angry"
              />
            </g>
          )}

          {/* Rặng tre và nhà tranh Phù Đổng */}
          <Tree kind="bamboo" x={150} y={GROUND} s={1.1} />
          <Tree kind="bamboo" x={1750} y={GROUND} s={1.1} />
          <Hut x={1400} y={GROUND} s={1.2} />

          {/* Sứ giả triều đình vua Hùng (K2.2 & K2.4) */}
          {f >= tC1 && (
            <g>
              <Puppet
                costume={SU_GIA}
                pose={f >= tC3 ? POSES.dung : sgPose}
                hold="book"
                x={f >= tC3 ? 880 : sgX}
                y={GROUND}
                scale={0.52}
                flip={false}
                face="Awe"
              />
              {/* Cờ lệnh chiêu mộ hiền tài của vua Hùng */}
              <Flag x={f >= tC3 ? 800 : sgX - 80} y={GROUND - 160} w={90} h={60} color="#dc2626" text="HÙNG" />
            </g>
          )}

          {/* Cảnh nhà tranh: Mẹ Gióng và Gióng (K2.3 & K2.4) */}
          {f >= tC2 - sec(1.0) && (
            <g>
              {/* Mẹ Gióng bàng hoàng kinh ngạc trước tiếng nói con trai */}
              <Puppet
                costume={ME_GIONG}
                pose={POSES.soHai}
                x={1160}
                y={GROUND}
                scale={0.5}
                flip={true}
                face="Awe"
              />

              {/* Cậu bé Gióng (Puppet age="child") cất tiếng nói vang dội */}
              <Puppet
                costume="vnNongDan"
                pose={POSES.chiTay}
                age="child"
                talking={bubbleGiong1 || bubbleGiong2}
                x={1380}
                y={GROUND}
                scale={0.5}
                flip={true}
                face="Driven"
              />

              {/* Vòng hào quang bừng sáng quanh Gióng */}
              <Aura x={1380} y={GROUND - 260} r={160} color="#f59e0b" />

              {/* Vũ khí thần kỳ hiện lên khi Gióng ra điều kiện với sứ giả (K2.4) */}
              {f >= tC3 + sec(2.0) && (
                <g transform="translate(1120 460)">
                  <g transform="translate(-100 0) scale(0.9)">
                    <circle cx={0} cy={0} r={50} fill="#fbf4e2" stroke="#1d1a16" strokeWidth={4} />
                    <Icon name="fluent-emoji-flat:horse" x={0} y={4} size={65} />
                  </g>
                  <g transform="translate(0 0) scale(0.9)">
                    <circle cx={0} cy={0} r={50} fill="#fbf4e2" stroke="#1d1a16" strokeWidth={4} />
                    <Icon name="fluent-emoji-flat:fire" x={0} y={0} size={60} />
                  </g>
                  <g transform="translate(100 0) scale(0.9)">
                    <circle cx={0} cy={0} r={50} fill="#fbf4e2" stroke="#1d1a16" strokeWidth={4} />
                    <Icon name="game-icons:crossed-swords" x={0} y={0} size={65} />
                  </g>
                </g>
              )}
            </g>
          )}
        </g>
      </svg>

      {/* Lời thoại của Gióng */}
      <SpeechBubble
        from={tC2 + sec(2.8)}
        to={tC2 + sec(6.5)}
        x={1300}
        y={480}
        tailX={1380}
        tailY={620}
        speaker="Gióng"
        text="Mẹ ơi, mẹ ra mời sứ giả vào đây cho con!"
        fontName={G.fonts.title}
      />

      <SpeechBubble
        from={tC3 + sec(1.0)}
        to={tC3 + sec(5.8)}
        x={1100}
        y={360}
        tailX={1380}
        tailY={620}
        speaker="Gióng"
        text="Ông về tâu vua rèn cho ta ngựa sắt, áo giáp sắt và roi sắt!"
        fontName={G.fonts.title}
      />

      {/* Chú thích dẫn truyện */}
      <CaptionBox
        from={cueAt("tieng-noi", 0, -0.2)}
        to={cueAt("tieng-noi", 1, -0.5)}
        text="Giặc Ân hung hãn tràn vào bờ cõi"
        fontName={G.fonts.title}
        y={140}
      />
      <CaptionBox
        from={cueAt("tieng-noi", 1, 0.2)}
        to={cueAt("tieng-noi", 2, -0.5)}
        text="Sứ giả vua Hùng đi khắp chốn tìm hiền tài"
        fontName={G.fonts.title}
        y={140}
      />
    </AbsoluteFill>
  );
};
