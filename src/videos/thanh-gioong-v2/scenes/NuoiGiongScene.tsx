// Cảnh 3: Nuôi Gióng — Vua gom sắt rèn ngựa, Gióng lớn nhanh như thổi, cả làng gom gạo nuôi Gióng
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, ip } from "../../../kit/core/anim";
import { Sky, Clouds, Hills, Ground, Tree } from "../../../kit/scenery/landscape";
import { Hut } from "../../../kit/scenery/buildings";
import { Puppet } from "../../../kit/characters/puppet/Puppet";
import { POSES, walkPose } from "../../../kit/characters/puppet/poses";
import { Flames, Particles, Aura } from "../../../kit/effects/effects";
import { CaptionBox } from "../../../kit/dialogue/dialogue";
import { Icon } from "../../../kit/props/props";
import { INK } from "../../../kit/core/palettes";
import { G, cueAt, sec } from "../timeline";
import { ME_GIONG, DAN_LANG } from "../costumes";

const GROUND = 890;

export const NuoiGiongScene: React.FC = () => {
  const f = useCurrentFrame();

  const tC1 = cueAt("nuoi-giong", 1, -0.4); // Gióng lớn nhanh như thổi
  const tC2 = cueAt("nuoi-giong", 2, -0.4); // Dân làng góp gạo

  // 3 khung hình điện ảnh (K3.1 Lò rèn -> K3.2 Gióng lớn vụt -> K3.3 Cả làng chung sức)
  const cam = camKeys(f, [
    { at: 0, zoom: 1.15, cx: 650, cy: 620 }, // K3.1 Lò rèn kinh đô
    { at: tC1, zoom: 1.25, cx: 1200, cy: 600 }, // K3.2 Cận cảnh Gióng lớn nhanh
    { at: tC2, zoom: 1.05, cx: 960, cy: 560 }, // K3.3 Toàn cảnh nghĩa tình làng Phù Đổng
  ]);

  // Độ tuổi phát triển theo kit: Puppet age={grow} từ em bé/trẻ nhỏ (0.35) vươn lên thiếu niên (0.85)
  const growAge = ip(f, [tC1, tC1 + sec(5.5)], [0.35, 0.85]);

  // Dân làng gánh gùi tới tiếp tế
  const tVil = tC2 + sec(0.5);
  const vilWalking = f >= tVil && f < tVil + sec(4.5);
  const vilX = ip(f, [tVil, tVil + sec(4.5)], [200, 680]);
  const vilPose = vilWalking ? walkPose((f - tVil) * 0.16) : POSES.dung;

  return (
    <AbsoluteFill style={{ background: G.palette.bg }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={camTransform(cam)}>
          <Sky top={f < tC1 ? "#7c2d12" : G.palette.skyTop} bottom={f < tC1 ? "#f97316" : G.palette.skyBottom} horizon={GROUND} />
          <Clouds y={150} />
          <Hills base={GROUND - 110} color={G.palette.far} seed="ng-far" />
          <Hills base={GROUND - 35} color={G.palette.mid} seed="ng-mid" />
          <Ground y={GROUND} color={G.palette.near} />

          {/* Rặng tre và làng xóm */}
          <Tree kind="bamboo" x={120} y={GROUND} s={1.1} />
          <Tree kind="bamboo" x={1750} y={GROUND} s={1.15} />
          <Hut x={1420} y={GROUND} s={1.2} />

          {/* Cảnh K3.1: Lò rèn ngày đêm đúc ngựa sắt và roi sắt */}
          {f < tC1 + sec(1.0) && (
            <g opacity={ip(f, [tC1 - sec(0.5), tC1 + sec(0.8)], [1, 0])}>
              {/* Lò than rực lửa */}
              <g transform="translate(650 780)">
                <rect x={-90} y={-40} width={180} height={150} rx={12} fill="#44403c" stroke={INK} strokeWidth={6} />
                <path d="M -60 110 L -60 -40 L 0 -100 L 60 -40 L 60 110 Z" fill="#292524" stroke={INK} strokeWidth={5} />
                <Flames x={0} y={-30} size={130} />
              </g>

              {/* Đe sắt và thanh sắt đỏ */}
              <g transform="translate(850 830)">
                <path d="M -50 40 L -60 -10 L 60 -10 L 40 40 Z" fill="#71717a" stroke={INK} strokeWidth={6} />
                <rect x={-30} y={-25} width={70} height={15} rx={4} fill="#ef4444" stroke={INK} strokeWidth={3} />
              </g>

              {/* Thợ rèn đập búa */}
              <Puppet
                costume="vnNongDan"
                pose={POSES.dam}
                hold="staff"
                itemAngle={-30}
                x={750}
                y={GROUND}
                scale={0.52}
                face="Driven"
              />

              {/* Biểu tượng ngựa sắt đúc xong */}
              <g transform="translate(450 780)">
                <circle cx={0} cy={0} r={55} fill="#fbf4e2" stroke={INK} strokeWidth={5} />
                <Icon name="fluent-emoji-flat:horse" x={0} y={4} size={70} />
              </g>
              <Particles kind="sparkle" count={25} color="#fbbf24" />
            </g>
          )}

          {/* Cảnh K3.2 & K3.3: Gióng lớn nhanh như thổi và cả làng gom góp nuôi Gióng */}
          {f >= tC1 - sec(1.0) && (
            <g>
              {/* Thánh Gióng lớn dần bằng kit Puppet age={growAge} */}
              <Puppet
                costume="vnNongDan"
                pose={f >= tC2 ? POSES.reoHo : POSES.dung}
                age={growAge}
                x={1200}
                y={GROUND}
                scale={0.5}
                flip={true}
                face="SmileBig"
              />

              {/* Hào quang sức mạnh bừng sáng */}
              <Aura x={1200} y={GROUND - 260} r={170} color="#fbbf24" />

              {/* Mẹ Gióng xúc động chăm lo */}
              <Puppet
                costume={ME_GIONG}
                pose={POSES.dung}
                x={1380}
                y={GROUND}
                scale={0.5}
                flip={true}
                face="SmileBig"
              />

              {/* Những nong cơm, thúng cà chất đầy trước sân */}
              <g transform="translate(1080 850)">
                <ellipse cx={0} cy={10} rx={45} ry={18} fill="#d97706" stroke={INK} strokeWidth={5} />
                <ellipse cx={0} cy={5} rx={40} ry={12} fill="#fef08a" stroke={INK} strokeWidth={3} />
                <ellipse cx={70} cy={15} rx={35} ry={15} fill="#b45309" stroke={INK} strokeWidth={5} />
                <ellipse cx={70} cy={10} rx={30} ry={10} fill="#86efac" stroke={INK} strokeWidth={3} />
              </g>

              {/* Dân làng gánh cơm tới tiếp tế (K3.3) */}
              {f >= tC2 && (
                <g>
                  <Puppet
                    costume={DAN_LANG}
                    pose={vilPose}
                    hold="staff"
                    x={vilX}
                    y={GROUND}
                    scale={0.5}
                    flip={false}
                    face="SmileBig"
                  />
                  {/* Dân làng thứ hai bưng thúng cơm */}
                  <Puppet
                    costume="vnNongDan"
                    pose={POSES.dung}
                    x={vilX - 160}
                    y={GROUND}
                    scale={0.48}
                    flip={false}
                    face="SmileBig"
                  />
                </g>
              )}
            </g>
          )}
        </g>
      </svg>

      {/* Chú thích dẫn truyện */}
      <CaptionBox
        from={cueAt("nuoi-giong", 0, -0.2)}
        to={cueAt("nuoi-giong", 1, -0.5)}
        text="Triệu tập thợ rèn ngày đêm đúc ngựa sắt, rèn roi sắt"
        fontName={G.fonts.title}
        y={140}
      />
      <CaptionBox
        from={cueAt("nuoi-giong", 1, 0.2)}
        to={cueAt("nuoi-giong", 2, -0.5)}
        text="Cậu bé lớn nhanh như thổi, vươn mình thành tráng sĩ"
        fontName={G.fonts.title}
        y={140}
      />
      <CaptionBox
        from={cueAt("nuoi-giong", 2, 0.2)}
        to={cueAt("nuoi-giong", 2, 6.0)}
        text="Cả làng Phù Đổng chung lòng gom góp nuôi người anh hùng"
        fontName={G.fonts.title}
        y={140}
      />
    </AbsoluteFill>
  );
};
