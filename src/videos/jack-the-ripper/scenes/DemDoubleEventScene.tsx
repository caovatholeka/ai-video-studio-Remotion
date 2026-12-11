import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, parallaxCam, ip, shakes } from "../../../kit/core/anim";
import { Fog, Rain } from "../../../kit/effects/effects";
import { Puppet } from "../../../kit/characters/puppet/Puppet";
import { runPose, walkPose } from "../../../kit/characters/puppet/poses";
import { VictorianBuildings, CobblestoneRoad, GasLamp } from "../components/VictorianElements";
import { G, cueAt } from "../timeline";

export const DemDoubleEventScene: React.FC = () => {
  const f = useCurrentFrame();

  const c1 = cueAt("dem-double-event", 1);
  const c2 = cueAt("dem-double-event", 2);
  const c3 = cueAt("dem-double-event", 3);
  const c4 = cueAt("dem-double-event", 4);

  // Rung máy nhẹ khi còi cảnh sát rúc liên hồi ở c4
  const rung = f >= c4 ? shakes(f, [c4, c4 + 60, c4 + 120], 12, 10) : { x: 0, y: 0 };

  const cam = {
    ...camKeys(f, [
      { at: 0, zoom: 1.0, cx: 960, cy: 540 },
      { at: c1, zoom: 1.15, cx: 650, cy: 560 },
      { at: c2, zoom: 1.0, cx: 960, cy: 540 },
      { at: c3, zoom: 1.2, cx: 1350, cy: 560 },
      { at: c4, zoom: 1.1, cx: 960, cy: 540 },
    ]),
    sx: rung.x,
    sy: rung.y,
  };

  // Cỗ xe ngựa lướt qua ở c2
  const cartX = ip(f, [c2, c2 + 120], [-300, 2200]);

  // Cảnh sát chạy gấp đuổi theo ở c4
  const bobby1X = ip(f, [c4, c4 + 160], [200, 1400]);
  const bobby2X = ip(f, [c4 + 20, c4 + 180], [100, 1300]);

  return (
    <AbsoluteFill style={{ background: "#0a0c10" }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {/* Phông nhà tối Dutfield's Yard và Mitre Square */}
        <g transform={camTransform(parallaxCam(cam, 0.4))}>
          <VictorianBuildings baseY={820} seed="double-event" />
          {/* Đồng hồ tháp điểm 1h sáng */}
          <g transform="translate(960 220)">
            <circle cx={0} cy={0} r={55} fill="#fff3bf" stroke="#1f2937" strokeWidth={6} />
            {/* Kim ngắn chỉ số 1, kim dài chỉ số 12 */}
            <line x1={0} y1={0} x2={16} y2={-28} stroke="#111" strokeWidth={5} strokeLinecap="round" />
            <line x1={0} y1={0} x2={0} y2={-42} stroke="#111" strokeWidth={4} strokeLinecap="round" />
            <circle cx={0} cy={0} r={5} fill="#111" />
            <text x={0} y={90} textAnchor="middle" fill="#d9a43c" fontSize={24} fontWeight="bold">
              01:00 AM — 30.09.1888
            </text>
          </g>
        </g>

        {/* Lớp tiền cảnh: Đá cuội, đèn khí ga, xe ngựa và cảnh sát */}
        <g transform={camTransform(cam)}>
          <CobblestoneRoad baseY={820} height={320} />
          <GasLamp x={320} y={820} s={0.9} flickerSeed="d1" />
          <GasLamp x={1600} y={820} s={0.9} flickerSeed="d2" />

          {/* Vụ thứ nhất: Dutfield's Yard (c1) */}
          {f >= c1 && f < c3 && (
            <g transform="translate(620 540)">
              <rect x={-180} y={-100} width={360} height={200} rx={12} fill="#181c26" stroke="#991b1b" strokeWidth={3} />
              <text x={0} y={-50} textAnchor="middle" fill="#ef4444" fontSize={22} fontWeight="bold">
                ÁN MẠNG THỨ NHẤT: 01:00 AM
              </text>
              <text x={0} y={-10} textAnchor="middle" fill="#fff" fontSize={26} fontWeight="bold">
                ELIZABETH STRIDE
              </text>
              <text x={0} y={25} textAnchor="middle" fill="#9ca3af" fontSize={18}>
                44 tuổi • Dutfield's Yard
              </text>
              <text x={0} y={65} textAnchor="middle" fill="#f59e0b" fontSize={16} fontStyle="italic">
                Hung thủ bị người đánh xe ngựa làm gián đoạn!
              </text>
            </g>
          )}

          {/* Cỗ xe ngựa lướt qua ở c2 */}
          {f >= c2 && f < c3 && (
            <g transform={`translate(${cartX} 760)`}>
              {/* Thùng xe ngựa chở hàng */}
              <rect x={-80} y={-70} width={160} height={70} fill="#3b2416" stroke="#1f140d" strokeWidth={4} />
              {/* Bánh xe gỗ lớn */}
              <circle cx={-45} cy={10} r={28} fill="none" stroke="#26160d" strokeWidth={6} />
              <circle cx={45} cy={10} r={28} fill="none" stroke="#26160d" strokeWidth={6} />
              {/* Đèn bão treo mạn xe */}
              <circle cx={75} cy={-40} r={14} fill="#ffd86b" opacity={0.7} />
            </g>
          )}

          {/* Vụ thứ hai: Mitre Square (c3) */}
          {f >= c3 && f < c4 && (
            <g transform="translate(1320 540)">
              <rect x={-180} y={-100} width={360} height={200} rx={12} fill="#181c26" stroke="#991b1b" strokeWidth={3} />
              <text x={0} y={-50} textAnchor="middle" fill="#ef4444" fontSize={22} fontWeight="bold">
                ÁN MẠNG THỨ HAI: 01:45 AM
              </text>
              <text x={0} y={-10} textAnchor="middle" fill="#fff" fontSize={26} fontWeight="bold">
                CATHERINE EDDOWES
              </text>
              <text x={0} y={25} textAnchor="middle" fill="#9ca3af" fontSize={18}>
                46 tuổi • Mitre Square
              </text>
              <text x={0} y={65} textAnchor="middle" fill="#ef4444" fontSize={17} fontWeight="bold">
                CHỈ CÁCH NHAU 45 PHÚT!
              </text>
            </g>
          )}

          {/* Cuộc rượt đuổi dồn dập của cảnh sát (c4) */}
          {f >= c4 && (
            <g>
              <Puppet costume="victorianBobby" pose={runPose(f * 0.28)} x={bobby1X} y={820} scale={0.42} />
              <Puppet costume="victorianBobby" pose={runPose(f * 0.26)} x={bobby2X} y={820} scale={0.42} />
              {/* Còi đồng phát tín hiệu */}
              <g transform="translate(960 300)">
                <rect x={-220} y={-35} width={440} height={70} rx={8} fill="#991b1b" stroke="#fff" strokeWidth={3} />
                <text x={0} y={10} textAnchor="middle" fill="#fff" fontSize={26} fontWeight="bold" letterSpacing={2}>
                  TIẾNG CÒI BÁO ĐỘNG TOÀN THÀNH PHỐ!
                </text>
              </g>
            </g>
          )}
        </g>
      </svg>

      <svg width={1920} height={1080} style={{ position: "absolute", pointerEvents: "none" }}>
        <Fog opacity={0.4} />
        <Rain count={35} speed={1.4} angle={14} />
      </svg>
    </AbsoluteFill>
  );
};
