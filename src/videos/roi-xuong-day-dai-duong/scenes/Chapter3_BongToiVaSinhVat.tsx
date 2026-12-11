// CHƯƠNG 3: BÓNG TỐI NỬA ĐÊM, PHÁT QUANG SINH HỌC & TUYẾT BIỂN
// Cảnh 8: tang-nua-dem (1.000 - 4.000m: Bóng tối tuyệt đối 100%)
// Cảnh 9: phat-quang-sinh-hoc (Cá cần câu phát sáng, mực khổng lồ)
// Cảnh 10: tuyet-bien (Mưa hữu cơ tuyết biển nuôi sống đáy sâu)
// Cảnh 11: tang-day-vuc (4.000 - 6.000m: Đáy vực cô độc, 600 atm)
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, ip } from "../../../kit/core/anim";
import { Tag } from "../../../kit/dialogue/dialogue";
import { Particles } from "../../../kit/effects/effects";
import { Vignette } from "../../../kit/effects/grade";
import { font } from "../../../kit/core/fonts";
import { getScene, sec } from "../timeline";

export const TangNuaDemScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("tang-nua-dem");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: 500, zoom: 1.15, cx: 960, cy: 540 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#010409" }}>
      <svg width={1920} height={1080}>
        <rect x={0} y={0} width={1920} height={1080} fill="#000208" />

        <g transform={camTransform(cam)}>
          {/* Một vài hạt bụi biển mờ mịt trong bóng tối */}
          <Particles kind="dust" count={25} color="#334155" />

          {/* Biểu tượng con mắt không nhìn thấy gì */}
          <g transform="translate(960, 520)">
            <ellipse cx={0} cy={0} rx={160} ry={90} fill="#020617" stroke="#1e293b" strokeWidth={8} />
            <circle cx={0} cy={0} r={45} fill="#0f172a" stroke="#334155" strokeWidth={6} />
            <line x1={-180} y1={-100} x2={180} y2={100} stroke="#ef4444" strokeWidth={10} strokeLinecap="round" />
            <text x={0} y={160} textAnchor="middle" fill="#94a3b8" fontSize={36} fontWeight={800} fontFamily={font("headline")}>
              0% ÁNH SÁNG MẶT TRỜI
            </text>
            <text x={0} y={210} textAnchor="middle" fill="#64748b" fontSize={26} fontFamily={font("body")}>
              Bóng tối vĩnh cửu bao trùm
            </text>
          </g>
        </g>

        <Vignette strength={0.9} />
      </svg>

      {/* Thước đo HUD */}
      <div style={{ position: "absolute", left: 80, top: 120, background: "rgba(15, 23, 42, 0.85)", border: "3px solid #38bdf8", borderRadius: 16, padding: "20px 28px" }}>
        <div style={{ fontFamily: font("headline"), color: "#38bdf8", fontSize: 24 }}>TẦNG 3: NỬA ĐÊM (BATHYPELAGIC)</div>
        <div style={{ fontFamily: font("headline"), color: "#ffffff", fontSize: 56, fontWeight: 900 }}>1.000M – 4.000M</div>
        <div style={{ fontFamily: font("body"), color: "#94a3b8", fontSize: 24 }}>Nhiệt độ: 1°C – 4°C · Áp suất: 100–400 atm</div>
      </div>

      <Tag from={sec(c0.from)} to={sc.durationInFrames - 15} text="BÓNG TỐI TUYỆT ĐỐI (MIDNIGHT ZONE)" x={120} y={880} color="#64748b" />
    </AbsoluteFill>
  );
};

export const PhatQuangSinhHocScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("phat-quang-sinh-hoc");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];

  // Ánh đèn cá cần câu nhấp nháy lân tinh
  const glow = 0.6 + 0.4 * Math.sin(f / 3.5);
  const fishX = ip(f, [0, 600], [1400, 720]);

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: 550, zoom: 1.15, cx: 880, cy: 510 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#00030a" }}>
      <svg width={1920} height={1080}>
        <defs>
          <radialGradient id="anglerGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity={glow} />
            <stop offset="60%" stopColor="#0284c7" stopOpacity={glow * 0.3} />
            <stop offset="100%" stopColor="#0369a1" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x={0} y={0} width={1920} height={1080} fill="#01040d" />

        <g transform={camTransform(cam)}>
          {/* Hạt phát sáng lân tinh trong nước */}
          <Particles kind="sparkle" count={45} color="#38bdf8" />

          {/* Cá cần câu (Anglerfish) bơi từ phải qua trái */}
          <g transform={`translate(${fishX}, 520)`}>
            {/* Vùng phát sáng quanh mồi nhử */}
            <circle cx={-180} cy={-160} r={140} fill="url(#anglerGlow)" />
            {/* Đèn mồi nhử */}
            <circle cx={-180} cy={-160} r={22} fill="#e0f2fe" filter="drop-shadow(0 0 16px #38bdf8)" />

            {/* Cần câu nhô ra từ trán */}
            <path d="M -50 -70 Q -120 -150 -180 -160" stroke="#94a3b8" strokeWidth={6} fill="none" strokeLinecap="round" />

            {/* Thân cá cần câu đen thẫm kỳ dị */}
            <path
              d="M -100 -50 C -40 -120 120 -80 200 -20 C 260 20 280 60 300 40 L 320 0 L 300 -40 L 340 0 L 300 40 C 260 80 180 120 60 110 C -40 100 -120 40 -100 -50 Z"
              fill="#090d16"
              stroke="#1e293b"
              strokeWidth={8}
            />
            {/* Mắt đục ngầu thích nghi bóng tối */}
            <circle cx={-40} cy={-40} r={16} fill="#38bdf8" opacity={0.8} />

            {/* Hàm răng nanh nhọn hoắt phát sáng */}
            <path
              d="M -90 -20 L -80 20 L -70 -15 L -60 25 L -50 -10 L -40 30 L -30 -15 L -20 25 L -10 -20"
              stroke="#f1f5f9"
              strokeWidth={5}
              fill="none"
              strokeLinejoin="round"
            />
          </g>

          {/* Thẻ thông tin phát quang sinh học */}
          <g transform="translate(1150, 240)">
            <rect x={0} y={0} width={620} height={380} rx={20} fill="#0f172a" stroke="#38bdf8" strokeWidth={5} opacity={0.9} />
            <text x={310} y={60} textAnchor="middle" fill="#38bdf8" fontSize={32} fontWeight={900} fontFamily={font("headline")}>
              PHÁT QUANG SINH HỌC
            </text>
            <text x={310} y={110} textAnchor="middle" fill="#ffffff" fontSize={26} fontFamily={font("body")}>
              (BIOLUMINESCENCE)
            </text>
            <line x1={40} y1={140} x2={580} y2={140} stroke="#334155" strokeWidth={2} />
            <text x={50} y={200} fill="#e2e8f0" fontSize={26} fontFamily={font("body")}>
              - Hơn 75% sinh vật tầng này tự phát sáng
            </text>
            <text x={50} y={260} fill="#e2e8f0" fontSize={26} fontFamily={font("body")}>
              - Nhờ phản ứng giữa luciferin & luciferase
            </text>
            <text x={50} y={320} fill="#38bdf8" fontSize={26} fontWeight={800} fontFamily={font("body")}>
              - Dùng để nhử mồi, giao phối và tự vệ
            </text>
          </g>
        </g>
      </svg>

      <Tag from={sec(c0.from)} to={sc.durationInFrames - 15} text="KỲ QUAN: PHÁT QUANG SINH HỌC" x={120} y={120} color="#38bdf8" />
    </AbsoluteFill>
  );
};

export const TuyetBienScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("tuyet-bien");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: 500, zoom: 1.12, cx: 960, cy: 520 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#020713" }}>
      <svg width={1920} height={1080}>
        <rect x={0} y={0} width={1920} height={1080} fill="#020817" />

        <g transform={camTransform(cam)}>
          {/* Tuyết biển rơi chầm chậm */}
          <Particles kind="bubble" count={70} color="#ffffff" />
          <Particles kind="dust" count={50} color="#94a3b8" />

          {/* Sinh vật nhỏ bơi lượn gom tuyết biển */}
          <g transform={`translate(${ip(f, [0, 500], [400, 680])}, ${ip(f, [0, 500], [550, 480])})`}>
            <ellipse cx={0} cy={0} rx={45} ry={20} fill="#38bdf8" opacity={0.6} />
            <path d="M 45 0 L 80 -15 L 75 0 L 80 15 Z" fill="#38bdf8" opacity={0.6} />
            <circle cx={-25} cy={-5} r={4} fill="#ffffff" />
          </g>

          {/* Bảng giải thích Tuyết Biển (Marine Snow) */}
          <g transform="translate(1080, 320)">
            <rect x={0} y={0} width={680} height={440} rx={22} fill="#0f172a" stroke="#38bdf8" strokeWidth={6} opacity={0.9} />
            <text x={340} y={65} textAnchor="middle" fill="#38bdf8" fontSize={36} fontWeight={900} fontFamily={font("headline")}>
              TUYẾT BIỂN (MARINE SNOW)
            </text>
            <text x={340} y={115} textAnchor="middle" fill="#94a3b8" fontSize={26} fontFamily={font("body")}>
              Nguồn sống chính của đáy đại dương
            </text>
            <line x1={40} y1={145} x2={640} y2={145} stroke="#334155" strokeWidth={2} />
            <text x={50} y={205} fill="#f8fafc" fontSize={26} fontFamily={font("body")}>
              - Xác sinh vật & tảo phù du từ tầng mặt
            </text>
            <text x={50} y={260} fill="#f8fafc" fontSize={26} fontFamily={font("body")}>
              - Chìm dần trong suốt nhiều ngày đến vài tuần
            </text>
            <text x={50} y={315} fill="#f8fafc" fontSize={26} fontFamily={font("body")}>
              - Chứa đầy chất đạm, cacbon và khoáng chất
            </text>
            <text x={50} y={375} fill="#38bdf8" fontSize={28} fontWeight={800} fontFamily={font("body")}>
              Nuôi sống toàn bộ hệ sinh thái đáy sâu!
            </text>
          </g>
        </g>
      </svg>

      <Tag from={sec(c0.from)} to={sc.durationInFrames - 15} text="CƠN MƯA HỮU CƠ: TUYẾT BIỂN" x={120} y={120} color="#e0f2fe" />
    </AbsoluteFill>
  );
};

export const TangDayVucScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("tang-day-vuc");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: 550, zoom: 1.15, cx: 960, cy: 620 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#010308" }}>
      <svg width={1920} height={1080}>
        <rect x={0} y={0} width={1920} height={1080} fill="#01040a" />

        <g transform={camTransform(cam)}>
          {/* Đáy biển bình nguyên bùn đất bao la */}
          <path d="M -200 780 Q 400 750 960 770 Q 1500 790 2200 760 L 2200 1200 L -200 1200 Z" fill="#1e293b" />
          <path d="M -200 830 Q 500 810 1100 840 Q 1700 820 2200 850 L 2200 1200 L -200 1200 Z" fill="#0f172a" />

          {/* Một con hải quỳ hoặc giáp xác chân hai loại nhỏ trên nền bùn */}
          <g transform="translate(680, 760)">
            <ellipse cx={0} cy={0} rx={35} ry={12} fill="#334155" />
            <path d="M -15 0 Q -25 -50 -10 -70" stroke="#f472b6" strokeWidth={5} fill="none" />
            <path d="M 0 0 Q 0 -60 5 -80" stroke="#f472b6" strokeWidth={5} fill="none" />
            <path d="M 15 0 Q 25 -50 20 -70" stroke="#f472b6" strokeWidth={5} fill="none" />
          </g>

          {/* Bảng áp suất tầng đáy vực */}
          <g transform="translate(1250, 300)">
            <rect x={0} y={0} width={540} height={380} rx={20} fill="#020617" stroke="#38bdf8" strokeWidth={5} opacity={0.92} />
            <text x={270} y={65} textAnchor="middle" fill="#38bdf8" fontSize={32} fontWeight={900} fontFamily={font("headline")}>
              TẦNG ĐÁY VỰC (ABYSSAL)
            </text>
            <text x={270} y={150} textAnchor="middle" fill="#ffffff" fontSize={68} fontWeight={900} fontFamily={font("headline")}>
              4.000M – 6.000M
            </text>
            <text x={270} y={210} textAnchor="middle" fill="#fca5a5" fontSize={34} fontWeight={800} fontFamily={font("body")}>
              ÁP SUẤT: 400 – 600 ATM
            </text>
            <line x1={40} y1={250} x2={500} y2={250} stroke="#334155" strokeWidth={2} />
            <text x={270} y={310} textAnchor="middle" fill="#94a3b8" fontSize={26} fontFamily={font("body")}>
              Bình nguyên mênh mông chiếm 60% Trái Đất
            </text>
          </g>
        </g>
      </svg>

      <Tag from={sec(c0.from)} to={sc.durationInFrames - 15} text="TẦNG 4: ĐÁY VỰC (ABYSSOPELAGIC)" x={120} y={120} color="#38bdf8" />
    </AbsoluteFill>
  );
};
