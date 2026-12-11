// CHƯƠNG 2: ÁP SUẤT, SAY NITƠ & VÙNG CHẠNG VẠNG
// Cảnh 4: ap-suat-tang (Mỗi 10m tăng 1 atm, màng nhĩ bị rách)
// Cảnh 5: say-nito (Hội chứng say nitơ ở 40m+)
// Cảnh 6: tang-chang-vang (200 - 1.000m: nhiệt độ tụt xuống 4°C, hạ thân nhiệt)
// Cảnh 7: ap-suat-1000m (Áp suất 100 atm, lồng ngực và phổi bị ép nát)
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, ip } from "../../../kit/core/anim";
import { Tag } from "../../../kit/dialogue/dialogue";
import { Vignette } from "../../../kit/effects/grade";
import { Particles } from "../../../kit/effects/effects";
import { font } from "../../../kit/core/fonts";
import { getScene, sec } from "../timeline";

export const ApSuatTangScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("ap-suat-tang");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: 500, zoom: 1.12, cx: 1020, cy: 520 },
  ]);

  // Áp lực nước ép vào màng nhĩ
  const pressureArrow = ip(f, [sec(c1.from), sec(c1.from + 2.5)], [0, 45]);
  const earDrumTension = Math.sin(f / 2) * ip(f, [sec(c1.from + 2), sec(c1.to)], [0, 16]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#075985" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          <rect x={0} y={0} width={1920} height={1080} fill="#0369a1" />

          {/* Sơ đồ giải thích áp suất nước ép màng nhĩ */}
          <g transform="translate(680, 520)">
            {/* Ống tai ngoài */}
            <path d="M -300 -120 L -80 -70 L -80 70 L -300 120" fill="#fed7aa" stroke="#c2410c" strokeWidth={8} />
            {/* Khoang tai giữa */}
            <path d="M -80 -70 C 60 -70 140 -40 140 0 C 140 40 60 70 -80 70 Z" fill="#ffedd5" stroke="#ea580c" strokeWidth={6} />
            {/* Màng nhĩ căng phồng */}
            <path
              d={`M -80 -70 Q ${-80 + earDrumTension + pressureArrow} 0 -80 70`}
              stroke="#ef4444"
              strokeWidth={12}
              fill="none"
              strokeLinecap="round"
            />
            {/* Mũi tên áp suất nước đè vào */}
            <line x1={-260} y1={0} x2={-110} y2={0} stroke="#38bdf8" strokeWidth={16} strokeLinecap="round" />
            <polygon points="-90,0 -120,-15 -120,15" fill="#38bdf8" />

            <text x={-200} y={-160} fill="#ffffff" fontSize={34} fontWeight={800} fontFamily={font("headline")}>
              ÁP SUẤT NƯỚC NGOÀI
            </text>
            <text x={-60} y={-95} fill="#ef4444" fontSize={30} fontWeight={800} fontFamily={font("headline")}>
              MÀNG NHĨ (RÁCH TẠI 3–5M)
            </text>
            <text x={30} y={110} fill="#9a3412" fontSize={26} fontFamily={font("body")}>
              Khoang khí bên trong
            </text>
          </g>

          {/* Cột hiển thị áp suất tăng theo độ sâu */}
          <g transform="translate(1420, 260)">
            <rect x={0} y={0} width={380} height={520} rx={20} fill="#0f172a" stroke="#38bdf8" strokeWidth={6} opacity={0.9} />
            <text x={190} y={60} textAnchor="middle" fill="#38bdf8" fontSize={30} fontWeight={800} fontFamily={font("headline")}>
              QUY LUẬT ÁP SUẤT
            </text>
            <text x={190} y={150} textAnchor="middle" fill="#ffffff" fontSize={56} fontWeight={900} fontFamily={font("headline")}>
              +1 ATM
            </text>
            <text x={190} y={200} textAnchor="middle" fill="#38bdf8" fontSize={28} fontFamily={font("body")}>
              MỖI 10 MÉT NƯỚC
            </text>

            <line x1={40} y1={250} x2={340} y2={250} stroke="#334155" strokeWidth={3} />
            <text x={50} y={310} fill="#94a3b8" fontSize={26} fontFamily={font("body")}>0m (mặt biển): 1 atm</text>
            <text x={50} y={370} fill="#cbd5e1" fontSize={26} fontFamily={font("body")}>10m: 2 atm (gấp đôi)</text>
            <text x={50} y={430} fill="#f87171" fontSize={26} fontWeight={700} fontFamily={font("body")}>30m: 4 atm (nguy hiểm)</text>
            <text x={50} y={490} fill="#ef4444" fontSize={26} fontWeight={800} fontFamily={font("body")}>100m: 11 atm (tử thần)</text>
          </g>
        </g>
      </svg>

      <Tag from={sec(c0.from)} to={sc.durationInFrames - 15} text="CHẤN THƯƠNG ÁP SUẤT (BAROTRAUMA)" x={120} y={120} color="#f59e0b" />
    </AbsoluteFill>
  );
};

export const SayNitoScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("say-nito");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];

  // Hiệu ứng mờ ảo giác say nitơ
  const hallucination = Math.sin(f / 4) * 8;
  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: 550, zoom: 1.15, cx: 960 + hallucination, cy: 540 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0c4a6e" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          <rect x={0} y={0} width={1920} height={1080} fill="#082f49" />
          <Particles kind="bubble" count={50} color="#7dd3fc" />

          {/* Thợ lặn mang bình khí nhưng bị choáng váng */}
          <g transform={`translate(780, 520) rotate(${hallucination})`}>
            {/* Bình dưỡng khí sau lưng */}
            <rect x={-80} y={-50} width={40} height={130} rx={18} fill="#f59e0b" stroke="#78350f" strokeWidth={5} />
            <rect x={-75} y={-65} width={30} height={18} rx={6} fill="#94a3b8" />
            {/* Thân thợ lặn */}
            <circle cx={20} cy={-50} r={32} fill="#38bdf8" stroke="#0f172a" strokeWidth={6} />
            <path d="M -15 -15 L 55 -15 L 45 80 L -25 80 Z" fill="#0f172a" stroke="#38bdf8" strokeWidth={5} />
            <line x1={-15} y1={-5} x2={-65} y2={30} stroke="#0f172a" strokeWidth={14} strokeLinecap="round" />
            <line x1={55} y1={-5} x2={95} y2={40} stroke="#0f172a" strokeWidth={14} strokeLinecap="round" />
            {/* Kính lặn */}
            <rect x={25} y={-62} width={30} height={20} rx={8} fill="#e0f2fe" stroke="#0284c7" strokeWidth={4} />

            {/* Dấu chấm hỏi xoay quanh đầu */}
            <text x={90} y={-70} fill="#fbbf24" fontSize={50} fontWeight={900}>?</text>
            <text x={-20} y={-100} fill="#fbbf24" fontSize={42} fontWeight={900}>?</text>
          </g>

          {/* Bảng phân tích hội chứng say nitơ */}
          <g transform="translate(1200, 320)">
            <rect x={0} y={0} width={620} height={460} rx={22} fill="#020617" stroke="#eab308" strokeWidth={6} opacity={0.92} />
            <text x={310} y={65} textAnchor="middle" fill="#eab308" fontSize={36} fontWeight={900} fontFamily={font("headline")}>
              SAY NITƠ (NITROGEN NARCOSIS)
            </text>
            <text x={310} y={115} textAnchor="middle" fill="#94a3b8" fontSize={24} fontFamily={font("body")}>
              "Hiệu ứng Martini dưới đáy biển"
            </text>

            <rect x={40} y={160} width={540} height={70} rx={12} fill="#1e293b" />
            <text x={60} y={205} fill="#f8fafc" fontSize={26} fontWeight={700} fontFamily={font("body")}>
              Mốc 30m - 40m: Phản xạ chậm, mất phương hướng
            </text>

            <rect x={40} y={250} width={540} height={70} rx={12} fill="#1e293b" />
            <text x={60} y={295} fill="#fca5a5" fontSize={26} fontWeight={700} fontFamily={font("body")}>
              Mốc 60m: Ảo giác nặng, cười đùa vô cớ
            </text>

            <rect x={40} y={340} width={540} height={70} rx={12} fill="#450a0a" stroke="#ef4444" strokeWidth={2} />
            <text x={60} y={385} fill="#f87171" fontSize={26} fontWeight={800} fontFamily={font("body")}>
              Mốc 90m+: Hôn mê, ngộ độc oxy, tử vong
            </text>
          </g>
        </g>

        {/* Viền tối ảo giác */}
        <Vignette strength={ip(f, [sec(c1.from), sec(c1.to)], [0.2, 0.75])} />
      </svg>

      <Tag from={sec(c0.from)} to={sc.durationInFrames - 15} text="NGUY CƠ 2: SAY NITƠ & NGỘ ĐỘC KHÍ" x={120} y={120} color="#eab308" />
    </AbsoluteFill>
  );
};

export const TangChangVangScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("tang-chang-vang");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];

  const depth = ip(f, [0, 500], [200, 1000]);
  const temp = ip(f, [0, 500], [20, 4]);

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: 550, zoom: 1.1, cx: 960, cy: 520 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#020617" }}>
      <svg width={1920} height={1080}>
        <defs>
          <linearGradient id="twilightGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#082f49" />
            <stop offset="60%" stopColor="#03162b" />
            <stop offset="100%" stopColor="#010611" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill="url(#twilightGrad)" />

        <g transform={camTransform(cam)}>
          {/* Cột nhiệt kế tụt dốc */}
          <g transform="translate(680, 520)">
            {/* Ống nhiệt kế */}
            <rect x={-30} y={-240} width={60} height={420} rx={30} fill="#1e293b" stroke="#38bdf8" strokeWidth={6} />
            <circle cx={0} cy={210} r={65} fill="#0284c7" stroke="#38bdf8" strokeWidth={6} />
            {/* Cột chất lỏng lạnh buốt */}
            <rect
              x={-18}
              y={ip(f, [0, 500], [-160, 100])}
              width={36}
              height={ip(f, [0, 500], [360, 100])}
              rx={18}
              fill="#38bdf8"
            />
            {/* Vạch đo nhiệt độ */}
            <text x={60} y={-160} fill="#f8fafc" fontSize={32} fontWeight={800}>20°C</text>
            <text x={60} y={-40} fill="#94a3b8" fontSize={32} fontWeight={700}>10°C</text>
            <text x={60} y={80} fill="#38bdf8" fontSize={42} fontWeight={900}>4°C (BĂNG GIÁ)</text>
          </g>

          {/* Bảng phân tích hạ thân nhiệt */}
          <g transform="translate(1150, 340)">
            <rect x={0} y={0} width={640} height={420} rx={22} fill="#0f172a" stroke="#38bdf8" strokeWidth={6} opacity={0.9} />
            <text x={320} y={65} textAnchor="middle" fill="#38bdf8" fontSize={34} fontWeight={900} fontFamily={font("headline")}>
              HẠ THÂN NHIỆT (HYPOTHERMIA)
            </text>
            <text x={320} y={140} textAnchor="middle" fill="#ffffff" fontSize={64} fontWeight={900} fontFamily={font("headline")}>
              NHIỆT ĐỘ: {temp.toFixed(1)}°C
            </text>
            <text x={320} y={200} textAnchor="middle" fill="#38bdf8" fontSize={26} fontFamily={font("body")}>
              Nước dẫn nhiệt nhanh gấp 25 lần không khí!
            </text>
            <line x1={40} y1={240} x2={600} y2={240} stroke="#334155" strokeWidth={2} />
            <text x={50} y={295} fill="#cbd5e1" fontSize={26} fontFamily={font("body")}>
              - Cơ thể mất nhiệt cực nhanh
            </text>
            <text x={50} y={345} fill="#cbd5e1" fontSize={26} fontFamily={font("body")}>
              - Mạch máu co thắt, tim loạn nhịp
            </text>
            <text x={50} y={395} fill="#ef4444" fontSize={26} fontWeight={800} fontFamily={font("body")}>
              - Ngừng tim chỉ sau 15–30 phút
            </text>
          </g>
        </g>

        <Vignette strength={0.65} />
      </svg>

      {/* Thước đo HUD */}
      <div style={{ position: "absolute", left: 80, top: 120, background: "rgba(15, 23, 42, 0.85)", border: "3px solid #38bdf8", borderRadius: 16, padding: "20px 28px" }}>
        <div style={{ fontFamily: font("headline"), color: "#38bdf8", fontSize: 24 }}>TẦNG 2: CHẠNG VẠNG (MESOPELAGIC)</div>
        <div style={{ fontFamily: font("headline"), color: "#ffffff", fontSize: 56, fontWeight: 900 }}>ĐỘ SÂU: {Math.round(depth)} MÉT</div>
        <div style={{ fontFamily: font("body"), color: "#94a3b8", fontSize: 24 }}>Ánh sáng mặt trời tắt hẳn ở 1.000m</div>
      </div>

      <Tag from={sec(c0.from)} to={sc.durationInFrames - 15} text="NGUY CƠ 3: HẠ THÂN NHIỆT (HYPOTHERMIA)" x={120} y={880} color="#38bdf8" />
    </AbsoluteFill>
  );
};

export const ApSuat1000mScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("ap-suat-1000m");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];

  // Phổi bị nén ép co rúm lại
  const lungScale = ip(f, [sec(c1.from), sec(c1.to)], [1.0, 0.22]);
  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: 450, zoom: 1.18, cx: 960, cy: 530 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#010409" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          <rect x={0} y={0} width={1920} height={1080} fill="#020617" />

          {/* Minh họa hai lá phổi bị ép nén */}
          <g transform="translate(680, 520)">
            <g transform={`scale(${lungScale})`}>
              {/* Phổi trái */}
              <path d="M -20 -100 C -120 -100 -200 -20 -200 80 C -200 180 -120 220 -30 180 C -10 160 -10 80 -20 -100 Z" fill="#f87171" stroke="#dc2626" strokeWidth={8} />
              {/* Phổi phải */}
              <path d="M 20 -100 C 120 -100 200 -20 200 80 C 200 180 120 220 30 180 C 10 160 10 80 20 -100 Z" fill="#f87171" stroke="#dc2626" strokeWidth={8} />
              {/* Khí quản */}
              <path d="M -15 -180 L 15 -180 L 10 -100 L -10 -100 Z" fill="#cbd5e1" stroke="#475569" strokeWidth={6} />
            </g>

            {/* Các mũi tên lực nén khổng lồ ép vào phổi */}
            <g transform={`scale(${ip(f, [sec(c1.from), sec(c1.to)], [1.2, 0.6])})`}>
              <line x1={-380} y1={50} x2={-220} y2={50} stroke="#38bdf8" strokeWidth={18} strokeLinecap="round" />
              <polygon points="-200,50 -230,35 -230,65" fill="#38bdf8" />

              <line x1={380} y1={50} x2={220} y2={50} stroke="#38bdf8" strokeWidth={18} strokeLinecap="round" />
              <polygon points="200,50 230,35 230,65" fill="#38bdf8" />
            </g>

            <text x={0} y={280} textAnchor="middle" fill="#ef4444" fontSize={42} fontWeight={900} fontFamily={font("headline")}>
              THỂ TÍCH PHỔI CO RÚT CÒN 1%
            </text>
          </g>

          {/* Bảng áp suất 100 ATM */}
          <g transform="translate(1300, 320)">
            <rect x={0} y={0} width={520} height={440} rx={20} fill="#0f172a" stroke="#ef4444" strokeWidth={6} opacity={0.9} />
            <text x={260} y={65} textAnchor="middle" fill="#ef4444" fontSize={34} fontWeight={900} fontFamily={font("headline")}>
              ÁP SUẤT Ở 1.000 MÉT
            </text>
            <text x={260} y={160} textAnchor="middle" fill="#ffffff" fontSize={80} fontWeight={900} fontFamily={font("headline")}>
              100 ATM
            </text>
            <text x={260} y={220} textAnchor="middle" fill="#38bdf8" fontSize={30} fontFamily={font("body")}>
              100 KG TRÊN MỖI CM²
            </text>
            <line x1={40} y1={260} x2={480} y2={260} stroke="#334155" strokeWidth={2} />
            <text x={260} y={320} textAnchor="middle" fill="#fca5a5" fontSize={26} fontFamily={font("body")}>
              Theo Định luật Boyle:
            </text>
            <text x={260} y={370} textAnchor="middle" fill="#f8fafc" fontSize={30} fontWeight={800} fontFamily={font("body")}>
              Áp suất tăng gấp 100 lần!
            </text>
          </g>
        </g>
        <Vignette strength={0.8} />
      </svg>

      <Tag from={sec(c0.from)} to={sc.durationInFrames - 15} text="ĐỘ SÂU 1.000M: PHỔI SỤP ĐỔ" x={120} y={120} color="#ef4444" />
    </AbsoluteFill>
  );
};
