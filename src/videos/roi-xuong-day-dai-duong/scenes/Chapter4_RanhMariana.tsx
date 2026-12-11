// CHƯƠNG 4: RÃNH MARIANA & ÁP SUẤT KINH HOÀNG
// Cảnh 12: vuc-tham-mariana (Rãnh Mariana sâu gần 11.000m, Everest chìm nghỉm)
// Cảnh 13: ap-suat-1000-atm (Áp suất 1.086 bar: hơn 1 tấn/cm², lon nước ngọt bị ép bẹp)
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, ip } from "../../../kit/core/anim";
import { Tag } from "../../../kit/dialogue/dialogue";
import { Sfx } from "../../../kit/audio/sfx";
import { font } from "../../../kit/core/fonts";
import { getScene, sec } from "../timeline";

export const VucThamMarianaScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("vuc-tham-mariana");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: 550, zoom: 1.15, cx: 960, cy: 620 },
  ]);

  // Đỉnh Everest chìm xuống rãnh Mariana
  const everestY = ip(f, [sec(c1.from), sec(c1.from + 3)], [350, 680]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#010206" }}>
      <svg width={1920} height={1080}>
        <rect x={0} y={0} width={1920} height={1080} fill="#010208" />

        <g transform={camTransform(cam)}>
          {/* Mặt nước biển trên cùng */}
          <line x1={0} y1={180} x2={1920} y2={180} stroke="#38bdf8" strokeWidth={6} strokeDasharray="16 12" />
          <text x={100} y={160} fill="#38bdf8" fontSize={28} fontWeight={800} fontFamily={font("headline")}>
            MẶT NƯỚC BIỂN (0 MÉT)
          </text>

          {/* Hẻm vực rãnh Mariana hình chữ V sâu hun hút */}
          <path d="M 120 180 L 780 1020 L 1140 1020 L 1800 180 Z" fill="#0b0f19" stroke="#1e293b" strokeWidth={6} />

          {/* Đỉnh núi Everest chìm trong rãnh */}
          <g transform={`translate(960, ${everestY})`}>
            {/* Tam giác đỉnh núi Everest */}
            <polygon points="0,-160 -180,240 180,240" fill="#475569" stroke="#64748b" strokeWidth={4} />
            <polygon points="0,-160 -60,-80 60,-80" fill="#e2e8f0" />
            <text x={0} y={40} textAnchor="middle" fill="#ffffff" fontSize={34} fontWeight={900} fontFamily={font("headline")}>
              NÚI EVEREST
            </text>
            <text x={0} y={90} textAnchor="middle" fill="#fbbf24" fontSize={28} fontWeight={800} fontFamily={font("body")}>
              CAO 8.848 MÉT
            </text>
          </g>

          {/* Thước đo so sánh độ sâu */}
          <g transform="translate(1320, 480)">
            <rect x={0} y={0} width={480} height={360} rx={18} fill="#020617" stroke="#ef4444" strokeWidth={5} opacity={0.92} />
            <text x={240} y={60} textAnchor="middle" fill="#ef4444" fontSize={32} fontWeight={900} fontFamily={font("headline")}>
              CHALLENGER DEEP
            </text>
            <text x={240} y={145} textAnchor="middle" fill="#ffffff" fontSize={64} fontWeight={900} fontFamily={font("headline")}>
              10.935 MÉT
            </text>
            <line x1={30} y1={180} x2={450} y2={180} stroke="#334155" strokeWidth={2} />
            <text x={240} y={235} textAnchor="middle" fill="#fca5a5" fontSize={28} fontWeight={800} fontFamily={font("body")}>
              Vẫn còn dư hơn 2.000m nước!
            </text>
            <text x={240} y={290} textAnchor="middle" fill="#94a3b8" fontSize={24} fontFamily={font("body")}>
              Đỉnh núi chìm nghỉm dưới đáy biển
            </text>
          </g>
        </g>
      </svg>

      <Tag from={sec(c0.from)} to={sc.durationInFrames - 15} text="TẦNG 5: VỰC THẲM MARIANA (10.935M)" x={120} y={120} color="#ef4444" />
    </AbsoluteFill>
  );
};

export const ApSuat1000AtmScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("ap-suat-1000-atm");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];

  // Lon kim loại bị nén ép bẹp dúm
  const crushProgress = ip(f, [sec(c0.from + 2), sec(c0.from + 4)], [1.0, 0.18]);
  const canHeight = 280 * crushProgress;
  const canWidth = 140 + (1 - crushProgress) * 120;

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: 500, zoom: 1.15, cx: 960, cy: 520 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#000104" }}>
      <svg width={1920} height={1080}>
        <rect x={0} y={0} width={1920} height={1080} fill="#000105" />

        <g transform={camTransform(cam)}>
          {/* Lon kim loại bị bẹp */}
          <g transform="translate(680, 540)">
            <rect
              x={-canWidth / 2}
              y={-canHeight / 2}
              width={canWidth}
              height={canHeight}
              rx={canHeight * 0.15}
              fill="#ef4444"
              stroke="#b91c1c"
              strokeWidth={8}
            />
            {/* Nắp lon */}
            <ellipse cx={0} cy={-canHeight / 2} rx={canWidth / 2} ry={canHeight * 0.15} fill="#94a3b8" stroke="#475569" strokeWidth={4} />

            {/* Mũi tên nén khổng lồ từ hai phía trên dưới */}
            <line x1={0} y1={-320} x2={0} y2={-canHeight / 2 - 30} stroke="#38bdf8" strokeWidth={24} strokeLinecap="round" />
            <polygon points={`0,${-canHeight / 2 - 10} -30,${-canHeight / 2 - 50} 30,${-canHeight / 2 - 50}`} fill="#38bdf8" />

            <line x1={0} y1={320} x2={0} y2={canHeight / 2 + 30} stroke="#38bdf8" strokeWidth={24} strokeLinecap="round" />
            <polygon points={`0,${canHeight / 2 + 10} -30,${canHeight / 2 + 50} 30,${canHeight / 2 + 50}`} fill="#38bdf8" />

            <text x={0} y={canHeight / 2 + 120} textAnchor="middle" fill="#ef4444" fontSize={38} fontWeight={900} fontFamily={font("headline")}>
              VỎ KIM LOẠI BẸP DÚM
            </text>
          </g>

          {/* Bảng so sánh 1 con voi trên đầu ngón tay */}
          <g transform="translate(1180, 300)">
            <rect x={0} y={0} width={620} height={460} rx={22} fill="#0a0f1d" stroke="#ef4444" strokeWidth={6} opacity={0.92} />
            <text x={310} y={65} textAnchor="middle" fill="#ef4444" fontSize={36} fontWeight={900} fontFamily={font("headline")}>
              SỨC ÉP 1.086 BAR
            </text>
            <text x={310} y={150} textAnchor="middle" fill="#ffffff" fontSize={68} fontWeight={900} fontFamily={font("headline")}>
              &gt; 1 TẤN / CM²
            </text>
            <text x={310} y={210} textAnchor="middle" fill="#fbbf24" fontSize={28} fontWeight={800} fontFamily={font("body")}>
              Tương đương 1 con voi 5 tấn
            </text>
            <text x={310} y={250} textAnchor="middle" fill="#fbbf24" fontSize={28} fontWeight={800} fontFamily={font("body")}>
              đứng trên đầu ngón tay cái!
            </text>
            <line x1={40} y1={290} x2={580} y2={290} stroke="#334155" strokeWidth={2} />
            <text x={50} y={350} fill="#fca5a5" fontSize={26} fontFamily={font("body")}>
              - Cơ thể con người bị nghiền nát tức thì
            </text>
            <text x={50} y={410} fill="#fca5a5" fontSize={26} fontFamily={font("body")}>
              - Tàu ngầm thông thường nổ bẹp trong 1/100s
            </text>
          </g>
        </g>
      </svg>

      <Tag from={sec(c0.from)} to={sc.durationInFrames - 15} text="ÁP SUẤT KINH HOÀNG: 1.086 BAR" x={120} y={120} color="#ef4444" />
      <Sfx id="dam-trung-1" at={sec(c0.from + 2.5)} volume={0.8} />
    </AbsoluteFill>
  );
};
