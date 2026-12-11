import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, parallaxCam, ip } from "../../../kit/core/anim";
import { Sky } from "../../../kit/scenery/landscape";
import { Fog } from "../../../kit/effects/effects";
import { Puppet } from "../../../kit/characters/puppet/Puppet";
import { walkPose } from "../../../kit/characters/puppet/poses";
import { VictorianBuildings, CobblestoneRoad, GasLamp } from "../components/VictorianElements";
import { G, cueAt } from "../timeline";

export const London1888Scene: React.FC = () => {
  const f = useCurrentFrame();

  // 3 khung hình theo mạch lời dẫn
  const c1 = cueAt("london-1888", 1);
  const c2 = cueAt("london-1888", 2);
  const c3 = cueAt("london-1888", 3);

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: c1, zoom: 1.08, cx: 980, cy: 560 },
    { at: c2, zoom: 1.15, cx: 1040, cy: 580 },
    { at: c3, zoom: 1.25, cx: 850, cy: 620 },
  ]);

  // Vị trí bóng đen sát nhân lướt qua dưới ánh đèn
  const ripperX = ip(f, [c3, c3 + 240], [350, 1150]);
  const ripperAlpha = ip(f, [c3, c3 + 30, c3 + 180, c3 + 240], [0, 0.9, 0.9, 0]);

  return (
    <AbsoluteFill style={{ background: "#0c0d12" }}>
      {/* Định nghĩa gradient ánh sáng đèn khí ga */}
      <svg width={0} height={0}>
        <defs>
          <radialGradient id="lampGlowCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffea9f" stopOpacity="0.8" />
            <stop offset="40%" stopColor="#ffd269" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#ffae34" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="lampGlowSoft" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f5cf6d" stopOpacity="0.3" />
            <stop offset="60%" stopColor="#d99b26" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#a86812" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>

      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {/* Lớp xa: Bầu trời đêm sương mù London và bóng các tòa tháp xa */}
        <g transform={camTransform(parallaxCam(cam, 0.25))}>
          <Sky top="#0f1118" bottom="#1d222e" horizon={760} />
          {/* Silhouette tháp Big Ben xa xa */}
          <g opacity={0.35} transform="translate(1420 420)">
            <rect x={-20} y={-220} width={40} height={220} fill="#131620" />
            <path d="M -30 -220 L 0 -310 L 30 -220 Z" fill="#131620" />
            <circle cx={0} cy={-180} r={12} fill="#ffea9f" opacity={0.6} />
          </g>
        </g>

        {/* Lớp trung cảnh: Dãy nhà phố gạch đỏ Whitechapel */}
        <g transform={camTransform(parallaxCam(cam, 0.65))}>
          <VictorianBuildings baseY={820} seed="wh-street" />
        </g>

        {/* Lớp tiền cảnh: Đường đá cuội, cột đèn và nhân vật */}
        <g transform={camTransform(cam)}>
          <CobblestoneRoad baseY={820} height={320} />

          {/* Cột đèn đường khí ga Victoria */}
          <GasLamp x={500} y={820} s={0.95} flickerSeed="l1" />
          <GasLamp x={1250} y={820} s={0.92} flickerSeed="l2" />

          {/* Người lao động nghèo phụ nữ bước đi co ro trong gió lạnh */}
          <Puppet
            costume="victorianWoman"
            pose={walkPose(f * 0.12)}
            x={ip(f, [0, c2], [1400, 1100])}
            y={820}
            scale={0.4}
            flip
          />

          {/* Bóng đen Jack the Ripper lướt qua ở đoạn cao trào */}
          {f >= c3 && (
            <g opacity={ripperAlpha}>
              <Puppet
                costume="victorianRipper"
                pose={walkPose(f * 0.18)}
                x={ripperX}
                y={820}
                scale={0.44}
              />
            </g>
          )}

          {/* Biển tên đường cổ phố Whitechapel */}
          <g transform="translate(180 440)">
            <rect x={-110} y={-24} width={220} height={48} rx={6} fill="#161820" stroke="#f5f5f5" strokeWidth={3} />
            <text x={0} y={8} textAnchor="middle" fill="#f5f5f5" fontSize={20} fontWeight="bold" letterSpacing={2}>
              WHITECHAPEL RD
            </text>
          </g>
        </g>
      </svg>

      {/* Lớp sương mù London (Fog) phủ lên toàn bộ khung hình */}
      <svg width={1920} height={1080} style={{ position: "absolute", pointerEvents: "none" }}>
        <Fog opacity={0.38} />
      </svg>
    </AbsoluteFill>
  );
};

