// Cảnh 7: Dấu tích muôn đời — Tre đằng ngà, chuỗi ao hồ vết chân ngựa, biểu tượng bất tử
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform } from "../../../kit/core/anim";
import { Sky, Clouds, Hills, Ground, Tree, Sun } from "../../../kit/scenery/landscape";
import { Particles, LightRays } from "../../../kit/effects/effects";
import { Stamp, CaptionBox } from "../../../kit/dialogue/dialogue";
import { Flag } from "../../../kit/props/props";
import { INK } from "../../../kit/core/palettes";
import { G, cueAt, sec } from "../timeline";

const GROUND = 860;

export const DauTichScene: React.FC = () => {
  const f = useCurrentFrame();

  const tC1 = cueAt("dau-tich", 1, -0.2); // Biểu tượng bất diệt
  const tStamp = cueAt("dau-tich", 1, 1.2); // Dấu ấn vàng son

  // 2 khung hình điện ảnh (K7.1 Thắng cảnh di tích -> K7.2 Biểu tượng muôn đời)
  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 }, // K7.1 Toàn cảnh non sông thanh bình
    { at: tC1, zoom: 1.12, cx: 960, cy: 520 }, // K7.2 Trung cảnh trang trọng
    { at: tStamp, zoom: 1.15, cx: 960, cy: 480 }, // Khắc ghi biểu tượng
  ]);

  return (
    <AbsoluteFill style={{ background: G.palette.bg }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={camTransform(cam)}>
          <Sky top="#38bdf8" bottom="#fef9c3" horizon={GROUND} />
          <Sun x={960} y={220} r={75} color="#fef08a" />
          <LightRays x={960} y={220} count={16} color="#fffbeb" opacity={0.25} />
          <Clouds y={140} />
          <Hills base={GROUND - 120} color="#86efac" seed="dt-far" />
          <Hills base={GROUND - 40} color="#4ade80" seed="dt-mid" />
          <Ground y={GROUND} color="#22c55e" />

          {/* Rặng tre đằng ngà ngả màu vàng óng (màu tre bị lửa thiêu ngả vàng) */}
          <Tree kind="bamboo" x={120} y={GROUND} s={1.15} color="#f59e0b" />
          <Tree kind="bamboo" x={260} y={GROUND} s={1.0} color="#eab308" />
          <Tree kind="bamboo" x={1640} y={GROUND} s={1.2} color="#f59e0b" />
          <Tree kind="bamboo" x={1780} y={GROUND} s={0.95} color="#eab308" />

          {/* Chuỗi ao hồ liên tiếp — Di tích vết chân ngựa sắt */}
          <g transform="translate(0 30)">
            {/* Hồ 1 */}
            <g transform="translate(520 890)">
              <ellipse cx={0} cy={0} rx={140} ry={50} fill="#38bdf8" stroke={INK} strokeWidth={6} />
              <ellipse cx={-15} cy={-5} rx={115} ry={35} fill="#7dd3fc" opacity={0.65} />
              <ellipse cx={-30} cy={-8} rx={70} ry={20} fill="#e0f2fe" opacity={0.8} />
            </g>
            {/* Hồ 2 */}
            <g transform="translate(960 905)">
              <ellipse cx={0} cy={0} rx={170} ry={55} fill="#38bdf8" stroke={INK} strokeWidth={6} />
              <ellipse cx={-10} cy={-5} rx={140} ry={40} fill="#7dd3fc" opacity={0.65} />
              <ellipse cx={-20} cy={-8} rx={85} ry={22} fill="#e0f2fe" opacity={0.8} />
            </g>
            {/* Hồ 3 */}
            <g transform="translate(1400 895)">
              <ellipse cx={0} cy={0} rx={135} ry={48} fill="#38bdf8" stroke={INK} strokeWidth={6} />
              <ellipse cx={-10} cy={-4} rx={110} ry={32} fill="#7dd3fc" opacity={0.65} />
              <ellipse cx={-25} cy={-6} rx={65} ry={18} fill="#e0f2fe" opacity={0.8} />
            </g>
          </g>

          {/* Cờ hội Phù Đổng rực rỡ */}
          <Flag x={380} y={GROUND - 160} w={90} h={60} color="#dc2626" text="GIÓNG" />
          <Flag x={1540} y={GROUND - 160} w={90} h={60} color="#f59e0b" text="ĐỔNG" />

          {/* Cánh hoa và tia nắng thanh bình */}
          <Particles kind="petal" count={22} color="#f472b6" />
        </g>
      </svg>

      {/* Dấu son: BẤT TỬ (K7.2) */}
      <Stamp
        at={tStamp}
        text="BẤT TỬ"
        sub="Khí phách ngàn năm dân tộc Việt"
        x={960}
        y={480}
        color="#b91c1c"
        rotate={-5}
      />

      {/* Chú thích dẫn chuyện */}
      <CaptionBox
        from={cueAt("dau-tich", 0, -0.2)}
        to={cueAt("dau-tich", 1, -0.5)}
        text="Tre đằng ngà ngả vàng và chuỗi ao hồ vết chân ngựa tại Gia Lâm — Sóc Sơn"
        fontName={G.fonts.title}
        y={140}
      />
      <CaptionBox
        from={cueAt("dau-tich", 1, 0.2)}
        to={cueAt("dau-tich", 1, 6.0)}
        text="Biểu tượng bất diệt của lòng yêu nước và ý chí quật cường của non sông"
        fontName={G.fonts.title}
        y={140}
      />
    </AbsoluteFill>
  );
};
