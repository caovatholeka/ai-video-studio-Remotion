// Cảnh 2: Biến cố — Giặc Ân xâm lược, sứ giả rao tìm người tài, tiếng nói đầu tiên của Gióng
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, ip } from "../../../kit/core/anim";
import { Sky, Hills, Ground, Tree } from "../../../kit/scenery/landscape";
import { Hut } from "../../../kit/scenery/buildings";
import { Puppet } from "../../../kit/characters/puppet/Puppet";
import { POSES, walkPose } from "../../../kit/characters/puppet/poses";
import { Bust, placeBust } from "../../../kit/characters/bust/Bust";
import { SpeechBubble, CaptionBox } from "../../../kit/dialogue/dialogue";
import { Icon } from "../../../kit/props/props";
import { G, cueAt, sec } from "../timeline";

const GROUND = 890;

export const TiengNoiScene: React.FC = () => {
  const f = useCurrentFrame();

  const cam = camKeys(f, [
    { at: 0, zoom: 1, cx: 960, cy: 540 },
    { at: sec(7), zoom: 1.08, cx: 700, cy: 600 },
    { at: sec(14), zoom: 1.18, cx: 1100, cy: 640 },
  ]);

  // Sứ giả đi vào từ trái qua phải
  const tMessenger = cueAt("tieng-noi", 1, -0.5);
  const sgWalk = f >= tMessenger && f < tMessenger + sec(4.5);
  const sgX = ip(f, [tMessenger, tMessenger + sec(4.5)], [100, 580]);
  const sgPose = sgWalk ? walkPose((f - tMessenger) * 0.16) : POSES.chiTay;

  // Lời nói của Gióng
  const tGiong1 = cueAt("tieng-noi", 2, 2.8);
  const tGiong1End = tGiong1 + sec(3.5);

  const tGiong2 = cueAt("tieng-noi", 3, 2.2);
  const tGiong2End = tGiong2 + sec(4.8);

  return (
    <AbsoluteFill style={{ background: G.palette.bg }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={camTransform(cam)}>
          <Sky top="#9fbcd4" bottom="#e8e0cc" horizon={GROUND} />
          <Hills base={GROUND - 120} color="#7a9288" seed="tn-far" />
          <Hills base={GROUND - 40} color="#5e7d6b" seed="tn-mid" />
          <Ground y={GROUND} color={G.palette.near} />

          {/* Cụm tre làng */}
          <Tree kind="bamboo" x={100} y={GROUND} s={1.1} />
          <Tree kind="bamboo" x={1750} y={GROUND} s={1.1} />

          {/* Nhà tranh */}
          <Hut x={1350} y={GROUND} s={1.25} />

          {/* Mẹ Gióng đứng trước cửa nhà, ngạc nhiên */}
          <Puppet
            costume="vnNuTuThan"
            pose={f >= tGiong1 ? POSES.quy : POSES.dung}
            face={f >= tGiong1 ? "Awe" : "Calm"}
            x={1080}
            y={GROUND}
            scale={0.52}
            flip={true}
          />

          {/* Sứ giả triều đình mang loa / lệnh bài */}
          {f >= tMessenger && (
            <Puppet
              costume="vnQuan"
              pose={sgPose}
              face="Serious"
              x={sgX}
              y={GROUND}
              scale={0.55}
              flip={false}
              hold="book"
            />
          )}

          {/* Cậu bé Gióng trong nôi */}
          <g transform="translate(1260 840)">
            <rect x={-45} y={0} width={90} height={35} rx={6} fill="#8c6239" stroke="#1d1a16" strokeWidth={5} />
            <circle cx={-15} cy={-10} r={18} fill="#fad4c0" stroke="#1d1a16" strokeWidth={4} />
            <rect x={-5} y={-18} width={45} height={25} rx={8} fill="#c0392b" stroke="#1d1a16" strokeWidth={4} />
          </g>

          {/* Các biểu tượng giáp sắt, ngựa sắt, roi sắt bay ra khi Gióng yêu cầu */}
          {f >= tGiong2 && (
            <g opacity={ip(f, [tGiong2, tGiong2 + 15], [0, 1])}>
              <g transform="translate(850 480) scale(0.9)">
                <circle cx={0} cy={0} r={55} fill="#fbf4e2" stroke="#1d1a16" strokeWidth={5} />
                <Icon name="fluent-emoji-flat:horse" x={0} y={5} size={70} />
              </g>
              <g transform="translate(1000 450) scale(0.9)">
                <circle cx={0} cy={0} r={55} fill="#fbf4e2" stroke="#1d1a16" strokeWidth={5} />
                <Icon name="game-icons:crossed-swords" x={0} y={0} size={70} />
              </g>
            </g>
          )}
        </g>
      </svg>

      {/* Bong bóng thoại câu nói đầu tiên của Gióng */}
      <SpeechBubble
        from={tGiong1}
        to={tGiong1End}
        speaker="Cậu bé Gióng"
        text="Mẹ hãy mời sứ giả vào đây cho con!"
        x={1200}
        y={390}
        tailX={1260}
        tailY={800}
        fontName={G.fonts.bubble}
        bg="#fffdf5"
      />

      {/* Bong bóng thoại đòi rèn ngựa sắt, áo giáp sắt, roi sắt */}
      <SpeechBubble
        from={tGiong2}
        to={tGiong2End}
        speaker="Cậu bé Gióng"
        text="Nhà vua hãy đúc cho ta một con ngựa sắt, một áo giáp sắt, một roi sắt để đánh giặc!"
        x={1080}
        y={360}
        tailX={1260}
        tailY={800}
        fontName={G.fonts.bubble}
        bg="#fffdf5"
      />

      <CaptionBox
        from={cueAt("tieng-noi", 0, -0.2)}
        to={cueAt("tieng-noi", 1, -0.5)}
        text="Giặc Ân tràn vào bờ cõi nước Văn Lang"
        fontName={G.fonts.title}
        bg="#fee2e2"
      />
    </AbsoluteFill>
  );
};
