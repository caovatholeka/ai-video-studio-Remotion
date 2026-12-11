// Cảnh 6: Kết thúc — Lên đỉnh Sóc Sơn cởi giáp, người và ngựa bay thẳng về cõi bất tử
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, ip } from "../../../kit/core/anim";
import { Sky, Clouds, Peaks, Sun } from "../../../kit/scenery/landscape";
import { LightRays, Aura, Particles } from "../../../kit/effects/effects";
import { Bust } from "../../../kit/characters/bust/Bust";
import { Stamp, CaptionBox } from "../../../kit/dialogue/dialogue";
import { Icon } from "../../../kit/props/props";
import { G, cueAt, sec } from "../timeline";

export const BayVeTroiScene: React.FC = () => {
  const f = useCurrentFrame();

  const tFly = cueAt("bay-ve-troi", 1, -0.2); // mốc cởi giáp bay lên trời
  const tTitle = cueAt("bay-ve-troi", 2, 0.5); // vua phong hiệu

  const cam = camKeys(f, [
    { at: 0, zoom: 1.05, cx: 960, cy: 540 },
    { at: tFly, zoom: 1.15, cx: 960, cy: 460 },
    { at: tTitle, zoom: 1.25, cx: 960, cy: 400 },
  ]);

  // Độ cao bay lên trời
  const flyY = ip(f, [tFly, tFly + sec(7)], [620, -150]);
  const flyX = ip(f, [tFly, tFly + sec(7)], [960, 1400]);
  const flyScale = ip(f, [tFly, tFly + sec(7)], [1, 0.45]);
  const flyOpacity = ip(f, [tFly + sec(5.5), tFly + sec(7)], [1, 0]);

  return (
    <AbsoluteFill style={{ background: G.palette.bg }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={camTransform(cam)}>
          <Sky preset="dawn" top="#3b82f6" bottom="#fef08a" horizon={850} />
          <Sun x={960} y={320} r={160} color="#fef08a" glow={true} />
          <LightRays x={960} y={320} count={16} length={800} color="#fef08a" />
          <Peaks base={850} color="#64748b" snow={false} />
          <Clouds y={280} opacity={0.65} />

          {/* Đỉnh núi Sóc Sơn */}
          <g transform="translate(960 770)">
            <ellipse cx={0} cy={0} rx={500} ry={120} fill="#475569" stroke="#1d1a16" strokeWidth={6} />
            {/* Bộ áo giáp sắt để lại trên tảng đá thiêng */}
            {f >= tFly && (
              <g transform="translate(-180 -50)">
                <ellipse cx={0} cy={0} rx={70} ry={30} fill="#334155" stroke="#1d1a16" strokeWidth={4} />
                <Icon name="game-icons:crossed-swords" x={0} y={-10} size={70} color="#cbd5e1" />
              </g>
            )}
          </g>

          {/* Tráng sĩ và ngựa sắt bay lên tầng mây vàng */}
          <g transform={`translate(${flyX} ${flyY}) scale(${flyScale})`} opacity={flyOpacity}>
            {/* Vầng hào quang rực rỡ quanh người anh hùng */}
            <Aura x={0} y={-40} r={180} color="#fde047" />

            {/* Ngựa sắt bay tung vó */}
            <g transform="translate(0 20) scale(1.6) scale(-1 1) rotate(20)">
              <Icon name="fluent-emoji-flat:horse" x={0} y={0} size={240} />
            </g>

            {/* Thánh Gióng áo đỏ oai nghiêm */}
            <g transform="translate(0 -160) scale(0.65)">
              <Bust costume="vnTuong" face="SmileBig" raise={0.7} hold="none" />
            </g>
          </g>

          {/* Mây cuộn dưới chân */}
          <Clouds y={650} opacity={0.7} />

          {/* Bụi vàng lấp lánh chốn tiên cảnh */}
          <Particles kind="sparkle" count={35} color="#fef08a" />
        </g>
      </svg>

      {/* Con dấu phong danh hiệu cao quý */}
      {f >= tTitle && (
        <Stamp
          at={tTitle}
          text="PHÙ ĐỔNG"
          sub="THIÊN VƯƠNG"
          x={960}
          y={240}
          color="#dc2626"
        />
      )}

      <CaptionBox
        from={cueAt("bay-ve-troi", 0, -0.2)}
        to={cueAt("bay-ve-troi", 1, -0.5)}
        text="Đỉnh núi Sóc Sơn — Người anh hùng hóa bất tử"
        fontName={G.fonts.title}
        bg="#e0f2fe"
      />
    </AbsoluteFill>
  );
};
