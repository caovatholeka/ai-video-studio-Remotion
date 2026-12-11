// CHƯƠNG 1: MỞ ĐẦU & CÚ RƠI TỰ DO
// Cảnh 1: intro-chao (Host bacSi + thẻ HÔM NAY)
// Cảnh 2: cau-hoi-mo-dau (Rơi tự do từ mặt biển xuống vùng tối)
// Cảnh 3: tang-quang-hop (0 - 200m Vùng Quang hợp: thiếu oxy & ngạt nước)
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { camKeys, camTransform, ip } from "../../../kit/core/anim";
import { IntroChao } from "../../../kit/scenes/IntroChao";
import { Water } from "../../../kit/scenery/water";
import { LightRays, Particles } from "../../../kit/effects/effects";
import { Tag } from "../../../kit/dialogue/dialogue";
import { font } from "../../../kit/core/fonts";
import { getScene, sec } from "../timeline";

export const IntroChaoScene: React.FC = () => {
  const sc = getScene("intro-chao");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const talkWindows: [number, number][] = [
    [sec(c0.from), sec(c0.to)],
    [sec(c1.from), sec(c1.to)],
  ];

  return (
    <IntroChao
      host="bacSi"
      hostFace="SmileBig"
      topic="RƠI XUỐNG ĐÁY ĐẠI DƯƠNG"
      sub="HẢI DƯƠNG HỌC & GIẢI MÃ BÍ ẨN BIỂN SÂU"
      topicAt={sec(c0.from + 1.2)}
      talkWindows={talkWindows}
      bg="#0a2540"
      accent="#0284c7"
      textColor="#f8fafc"
      titleFont="headline"
      particles="bubble"
    />
  );
};

export const CauHoiMoDauScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("cau-hoi-mo-dau");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];

  // Máy quay lia chậm từ mặt trời xuống làn nước sâu
  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 300 },
    { at: 350, zoom: 1.15, cx: 960, cy: 580 },
    { at: 800, zoom: 1.3, cx: 960, cy: 750 },
  ]);

  // Người chìm dần xuống nước
  const humanY = ip(f, [0, 450, 900], [220, 560, 850]);
  const waterDarkness = ip(f, [0, 500, 900], [0, 0.5, 0.88]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0284c7" }}>
      <svg width={1920} height={1080}>
        <defs>
          <linearGradient id="skyOceanGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="30%" stopColor="#0284c7" />
            <stop offset="70%" stopColor="#082f49" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={1920} height={1080} fill="url(#skyOceanGrad)" />

        <g transform={camTransform(cam)}>
          {/* Ánh nắng xuyên qua mặt nước */}
          <LightRays x={960} y={0} count={10} color="#e0f2fe" opacity={1 - waterDarkness * 0.8} />

          {/* Lớp mặt nước */}
          <Water level={320} color="#38bdf8" opacity={0.65} />

          {/* Người rơi tự do / chìm dần */}
          <g transform={`translate(960, ${humanY}) rotate(${ip(f, [0, 900], [0, 35])})`}>
            {/* Hình bóng thợ lặn / người rơi */}
            <circle cx={0} cy={-50} r={28} fill="#f1f5f9" />
            <path d="M -18 -20 L 18 -20 L 25 70 L -25 70 Z" fill="#0284c7" stroke="#0f172a" strokeWidth={4} />
            <line x1={-18} y1={-10} x2={-60} y2={-50} stroke="#f1f5f9" strokeWidth={12} strokeLinecap="round" />
            <line x1={18} y1={-10} x2={60} y2={30} stroke="#f1f5f9" strokeWidth={12} strokeLinecap="round" />
            <line x1={-15} y1={70} x2={-35} y2={150} stroke="#0284c7" strokeWidth={14} strokeLinecap="round" />
            <line x1={15} y1={70} x2={35} y2={145} stroke="#0284c7" strokeWidth={14} strokeLinecap="round" />
          </g>

          {/* Bong bóng nổi lên từ người chìm */}
          <Particles kind="bubble" count={45} color="#e0f2fe" />
        </g>

        {/* Lớp bóng tối phủ dần khi chìm sâu */}
        <rect x={0} y={0} width={1920} height={1080} fill="#020617" opacity={waterDarkness} />
      </svg>

      {/* Thẻ câu hỏi kích thích tò mò */}
      <Tag from={sec(c0.from)} to={sc.durationInFrames - 15} text="ĐIỀU GÌ SẼ GIẾT BẠN ĐẦU TIÊN?" x={120} y={110} color="#ef4444" />
    </AbsoluteFill>
  );
};

export const TangQuangHopScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("tang-quang-hop");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];

  // Thước đo độ sâu từ 0 đến 200m
  const depth = ip(f, [0, 400, 800], [0, 95, 200]);
  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: 500, zoom: 1.1, cx: 960, cy: 560 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0369a1" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          {/* Lớp nền xanh ngọc biển nông */}
          <rect x={0} y={0} width={1920} height={1080} fill="#0284c7" />
          <LightRays x={960} y={0} count={8} color="#bae6fd" opacity={ip(f, [0, 800], [0.8, 0.25])} />
          <Particles kind="bubble" count={30} color="#e0f2fe" />

          {/* Biểu đồ đồng hồ thiếu oxy / ngạt nước */}
          <g transform="translate(1320, 480)">
            <circle cx={0} cy={0} r={220} fill="#0f172a" stroke="#38bdf8" strokeWidth={8} opacity={0.85} />
            <circle cx={0} cy={0} r={180} fill="none" stroke="#ef4444" strokeWidth={24} strokeDasharray="1130" strokeDashoffset={ip(f, [sec(c1.from), sec(c1.to)], [1130, 200])} />
            <text x={0} y={-40} textAnchor="middle" fill="#f8fafc" fontSize={38} fontWeight={800} fontFamily={font("headline")}>
              LƯỢNG OXY TRONG MÁU
            </text>
            <text x={0} y={45} textAnchor="middle" fill="#ef4444" fontSize={72} fontWeight={900} fontFamily={font("headline")}>
              {Math.max(12, Math.round(ip(f, [sec(c1.from), sec(c1.to)], [100, 15])))}%
            </text>
            <text x={0} y={110} textAnchor="middle" fill="#94a3b8" fontSize={26} fontFamily={font("body")}>
              BẤT TỈNH SAU 1–2 PHÚT
            </text>
          </g>

          {/* Minh họa người chìm lơ lửng */}
          <g transform={`translate(${ip(f, [0, 800], [520, 560])}, ${ip(f, [0, 800], [380, 520])})`}>
            <circle cx={0} cy={-50} r={28} fill="#f1f5f9" />
            <path d="M -18 -20 L 18 -20 L 25 70 L -25 70 Z" fill="#0369a1" stroke="#0f172a" strokeWidth={4} />
            <line x1={-18} y1={-10} x2={-55} y2={20} stroke="#f1f5f9" strokeWidth={12} strokeLinecap="round" />
            <line x1={18} y1={-10} x2={55} y2={10} stroke="#f1f5f9" strokeWidth={12} strokeLinecap="round" />
            <line x1={-15} y1={70} x2={-25} y2={150} stroke="#0369a1" strokeWidth={14} strokeLinecap="round" />
            <line x1={15} y1={70} x2={25} y2={145} stroke="#0369a1" strokeWidth={14} strokeLinecap="round" />
          </g>
        </g>
      </svg>

      {/* Thước đo HUD bên trái */}
      <div style={{ position: "absolute", left: 80, top: 120, background: "rgba(15, 23, 42, 0.85)", border: "3px solid #38bdf8", borderRadius: 16, padding: "24px 32px" }}>
        <div style={{ fontFamily: font("headline"), color: "#38bdf8", fontSize: 26, letterSpacing: 2 }}>TẦNG 1: QUANG HỢP (EPIPELAGIC)</div>
        <div style={{ fontFamily: font("headline"), color: "#ffffff", fontSize: 64, fontWeight: 900, marginTop: 4 }}>
          ĐỘ SÂU: {Math.round(depth)} MÉT
        </div>
        <div style={{ fontFamily: font("body"), color: "#94a3b8", fontSize: 26, marginTop: 6 }}>
          Áp suất: {Math.max(1, Number((depth / 10).toFixed(1)))} atm
        </div>
      </div>

      <Tag from={sec(c1.from)} to={sc.durationInFrames - 15} text="NGUY CƠ 1: NGẠT NƯỚC (DROWNING)" x={120} y={880} color="#ef4444" />
    </AbsoluteFill>
  );
};
