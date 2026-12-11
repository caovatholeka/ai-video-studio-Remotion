import React from "react";
import { Thumbnail } from "../../kit/thumbnail/Thumbnail";
import { Bust, placeBust } from "../../kit/characters/bust/Bust";
import { G } from "./timeline";

export const RoiXuongDayDaiDuongThumbnail: React.FC = () => (
  <Thumbnail
    world={
      <>
        {/* Nền đại dương sâu thẳm chuyển màu từ xanh đậm sang đen kịt */}
        <defs>
          <linearGradient id="oceanThumbGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0a2540" />
            <stop offset="50%" stopColor="#041226" />
            <stop offset="100%" stopColor="#01050d" />
          </linearGradient>
          <radialGradient id="lightGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#0284c7" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#0369a1" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={1080} fill="url(#oceanThumbGrad)" />

        {/* Luồng sáng lân tinh của sinh vật biển sâu */}
        <circle cx={1450} cy={420} r={180} fill="url(#lightGlow)" />

        {/* Đèn cá cần câu phát quang sinh học */}
        <circle cx={1450} cy={420} r={28} fill="#e0f2fe" filter="drop-shadow(0 0 16px #38bdf8)" />

        {/* Sinh vật biển sâu bí ẩn - bóng dáng cá cần câu */}
        <path
          d="M 1320 480 Q 1420 420 1520 460 Q 1600 500 1650 480 Q 1600 560 1480 580 Q 1380 580 1320 480 Z"
          fill="#0f172a"
          stroke="#38bdf8"
          strokeWidth={4}
        />
        {/* Răng nanh sắc nhọn */}
        <path d="M 1330 495 L 1345 520 L 1360 495 L 1375 520 L 1390 495" stroke="#f8fafc" strokeWidth={4} fill="none" />

        {/* Bác sĩ / Nhà khoa học giải thích */}
        <Bust costume="bacSi" face="Explaining" transform={placeBust(1050, 520, 0.88)} />

        {/* Nhãn độ sâu khổng lồ */}
        <rect x={1260} y={750} width={420} height={70} rx={16} fill="#0284c7" stroke="#e0f2fe" strokeWidth={4} />
        <text x={1470} y={798} textAnchor="middle" fill="#ffffff" fontSize={36} fontWeight={900} fontFamily={G.fonts.title}>
          ĐỘ SÂU: 11.000 MÉT
        </text>
      </>
    }
    textSide="left"
    lines={[
      { text: "RƠI XUỐNG ĐÁY", size: 95, color: "#38bdf8", font: "headline" },
      { text: "ĐẠI DƯƠNG", size: 145, color: "#ffffff", font: "headline" },
      { text: "ĐIỀU GÌ GIẾT BẠN TRƯỚC?", size: 68, color: "#f87171", font: "headline" },
    ]}
    stamp={{ text: "HẢI DƯƠNG HỌC", x: 90, y: 560 }}
  />
);
