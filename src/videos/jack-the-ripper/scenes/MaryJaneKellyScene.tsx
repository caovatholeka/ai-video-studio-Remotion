import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, parallaxCam, ip } from "../../../kit/core/anim";
import { Fog, Rain } from "../../../kit/effects/effects";
import { Bust, placeBust } from "../../../kit/characters/bust/Bust";
import { Puppet } from "../../../kit/characters/puppet/Puppet";
import { walkPose } from "../../../kit/characters/puppet/poses";
import { VictorianBuildings, CobblestoneRoad, GasLamp } from "../components/VictorianElements";
import { G, cueAt } from "../timeline";

export const MaryJaneKellyScene: React.FC = () => {
  const f = useCurrentFrame();

  const c1 = cueAt("mary-jane-kelly", 1);
  const c2 = cueAt("mary-jane-kelly", 2);
  const c3 = cueAt("mary-jane-kelly", 3);
  const c4 = cueAt("mary-jane-kelly", 4);

  // Khoảnh khắc đắt giá: Bóng đen tan biến vào màn sương mù ven sông Thames (c4)
  const ripperWalkX = ip(f, [c4, c4 + 180], [750, 1350]);
  const ripperFade = ip(f, [c4, c4 + 60, c4 + 160], [1, 0.7, 0]);

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: c1, zoom: 1.15, cx: 700, cy: 560 },
    { at: c2, zoom: 1.25, cx: 1250, cy: 520 },
    { at: c3, zoom: 1.1, cx: 960, cy: 540 },
    { at: c4, zoom: 1.15, cx: 1050, cy: 580 },
  ]);

  return (
    <AbsoluteFill style={{ background: "#0c0e14" }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {/* Phông nhà cũ kỹ hẻm cụt Miller's Court (c0 - c3) hoặc Bờ sông Thames (c4) */}
        <g transform={camTransform(parallaxCam(cam, 0.4))}>
          <VictorianBuildings baseY={820} seed="millers-court" />
        </g>

        {/* Lớp tiền cảnh */}
        <g transform={camTransform(cam)}>
          <CobblestoneRoad baseY={820} height={320} />
          <GasLamp x={380} y={820} s={0.9} flickerSeed="m1" />
          <GasLamp x={1550} y={820} s={0.9} flickerSeed="m2" />

          {/* Cửa phòng trọ số 13 Miller's Court (c0 & c1) */}
          {f < c2 && (
            <g transform="translate(680 560)">
              <rect x={-80} y={-180} width={160} height={260} rx={4} fill="#1f1610" stroke="#0e0a07" strokeWidth={6} />
              {/* Ô kính cửa sổ vỡ dán giấy báo */}
              <rect x={-50} y={-150} width={100} height={80} fill="#121824" stroke="#0e0a07" strokeWidth={4} />
              <line x1={-50} y1={-150} x2={50} y2={-70} stroke="#3b2b1d" strokeWidth={3} />
              <text x={0} y={-100} textAnchor="middle" fill="#d9a43c" fontSize={28} fontWeight="bold">
                13
              </text>
              <circle cx={45} cy={-20} r={6} fill="#d9a43c" />
              <text x={0} y={110} textAnchor="middle" fill="#fff" fontSize={18} fontWeight="bold">
                13 MILLER'S COURT
              </text>
            </g>
          )}

          {/* Chân dung trang nghiêm tưởng nhớ Mary Jane Kelly (c2 & c3) */}
          {f >= c2 && f < c4 && (
            <g transform={`translate(1220 440) scale(${ip(f, [c2, c2 + 15], [0.85, 1])})`}>
              <rect x={-170} y={-190} width={340} height={380} rx={16} fill="#181a24" stroke="#d9a43c" strokeWidth={4} />
              <Bust costume="victorianWoman" face="Calm" transform={placeBust(0, 30, 0.34)} />
              <rect x={-150} y={115} width={300} height={55} rx={8} fill="#10121a" />
              <text x={0} y={142} textAnchor="middle" fill="#fff" fontSize={20} fontWeight="bold">
                MARY JANE KELLY
              </text>
              <text x={0} y={160} textAnchor="middle" fill="#d9a43c" fontSize={14}>
                25 TUỔI • NẠN NHÂN TRẺ NHẤT
              </text>
            </g>
          )}

          {/* Trạng thái đắt giá: Bóng đen sát nhân quay lưng tan biến vào sương mù ven sông (c4) */}
          {f >= c4 && (
            <g opacity={ripperFade}>
              <Puppet
                costume="victorianRipper"
                pose={walkPose(f * 0.12)}
                x={ripperWalkX}
                y={820}
                scale={0.44}
              />
              <g transform="translate(960 320)">
                <rect x={-280} y={-35} width={560} height={70} rx={10} fill="#12141c" stroke="#6b7280" strokeWidth={3} />
                <text x={0} y={8} textAnchor="middle" fill="#e5e7eb" fontSize={22} fontWeight="bold" letterSpacing={1}>
                  HUNG THỦ VĨNH VIỄN BIẾN MẤT VÀO MÀN SƯƠNG
                </text>
              </g>
            </g>
          )}
        </g>
      </svg>

      <svg width={1920} height={1080} style={{ position: "absolute", pointerEvents: "none" }}>
        <Fog opacity={0.42} />
        <Rain count={28} speed={1.1} angle={10} />
      </svg>
    </AbsoluteFill>
  );
};
