// CHƯƠNG 4: BẰNG CHỨNG KHẢO CỔ — BỐN GIAI ĐOẠN KIM KHÍ TIỀN ĐÔNG SƠN ĐẾN ĐÔNG SƠN
// Cảnh 10: bon-giai-doan-khao-co (Mặt cắt địa tầng khảo cổ: Phùng Nguyên - Đồng Đậu - Gò Mun - Đông Sơn)
import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { camKeys, camTransform, ip } from "../../../kit/core/anim";
import { Actor } from "../../../kit/characters/puppet/Actor";
import { BronzeDrum, BronzeAxe, StoneTool } from "../../../kit/props/prehistoric";
import { ImpactFlash } from "../../../kit/effects/transform";
import { Particles } from "../../../kit/effects/effects";
import { font } from "../../../kit/core/fonts";
import { INK } from "../../../kit/core/palettes";
import { getScene, sec } from "../timeline";

export const BonGiaiDoanKhaoCoScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = getScene("bon-giai-doan-khao-co");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // Máy quay đi từ dưới đáy địa tầng lên đỉnh cao Đông Sơn
  const cam = camKeys(f, [
    { at: 0, zoom: 1.05, cx: 960, cy: 600 },
    { at: 420, zoom: 1.15, cx: 960, cy: 520 },
    { at: 900, zoom: 1.08, cx: 960, cy: 460 },
  ]);

  const talkHost = [
    [sec(c0.from), sec(c0.to)],
    [sec(c1.from), sec(c1.to)],
    [sec(c2.from), sec(c2.to)],
  ] as [number, number][];

  // 4 tầng địa tầng đất
  const layers = [
    { name: "1. VĂN HÓA PHÙNG NGUYÊN (~2000 - 1500 TCN)", desc: "Đồ đá mài tinh xảo · Gốm hoa văn dải cuộn · Dấu vết đồng thau sơ khai", color: "#451a03", bg: "#78350f", y: 790, h: 220 },
    { name: "2. VĂN HÓA ĐỒNG ĐẬU (~1500 - 1000 TCN)", desc: "Nghề đúc đồng phát triển · Mũi giáo, lưỡi câu đồng · Canh tác lúa nước", color: "#3b2012", bg: "#92400e", y: 570, h: 220 },
    { name: "3. VĂN HÓA GÒ MUN (~1000 - 700 TCN)", desc: "Bước nhảy vọt vũ khí đồng · Rìu xéo gót vuông · Lưỡi liềm gặt lúa", color: "#2e1a0f", bg: "#b45309", y: 350, h: 220 },
    { name: "4. VĂN HÓA ĐÔNG SƠN (~700 TCN - TK I SCN)", desc: "Đỉnh cao kim khí đồng thau · Trống đồng, thạp đồng · Khai sinh Nhà nước Văn Lang", color: "#1e130b", bg: "#d97706", y: 130, h: 220 },
  ];

  // Thời điểm chuyển sang Đông Sơn
  const fTrans3 = sec(c2.from);

  const drumSpring = spring({ frame: f - fTrans3, fps, config: { damping: 12 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e130b" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          {/* Nền mặt cắt địa tầng khảo cổ học 4 tầng */}
          {layers.map((l) => (
            <g key={l.name}>
              {/* Tầng đất */}
              <rect x={0} y={l.y} width={1920} height={l.h} fill={l.color} stroke="#1c1917" strokeWidth={3} />
              {/* Vạch ranh giới địa tầng lồi lõm sỏi đá */}
              <line x1={0} y1={l.y} x2={1920} y2={l.y} stroke="#78350f" strokeWidth={5} strokeDasharray="14 8" />

              {/* Bảng nhãn tên tầng văn hóa */}
              <g transform={`translate(160 ${l.y + 35})`}>
                <rect x={0} y={0} width={620} height={70} rx={10} fill={l.bg} stroke={INK} strokeWidth={3} filter="drop-shadow(0 6px 12px rgba(0,0,0,0.5))" />
                <text x={20} y={30} fontSize={20} fontFamily={font("title")} fontWeight={800} fill="#fef3c7">
                  {l.name}
                </text>
                <text x={20} y={55} fontSize={14} fontFamily={font("body")} fill="#fde68a">
                  {l.desc}
                </text>
              </g>
            </g>
          ))}

          {/* Cụm hiện vật bên phải mặt cắt địa tầng */}
          {/* Tầng Phùng Nguyên: Rìu đá mài */}
          <g transform="translate(1080 880) rotate(-15)">
            <StoneTool variant="mai" scale={0.65} />
          </g>

          {/* Tầng Gò Mun: Rìu xéo đồng gót vuông */}
          <g transform="translate(1120 440) rotate(20)">
            <BronzeAxe variant="got-vuong" scale={0.75} />
          </g>

          {/* Tầng Đông Sơn: Trống đồng bừng sáng đỉnh cao */}
          {drumSpring > 0.01 && (
            <g
              transform={`translate(1080 ${230 + (1 - drumSpring) * 60}) scale(${drumSpring * 0.95})`}
              opacity={drumSpring}
            >
              <BronzeDrum view="mat" scale={0.8} glow />
              <ImpactFlash f={f} at={fTrans3} x={0} y={-80} color="#fbbf24" size={260} dur={18} />
            </g>
          )}

          {/* Host Thầy Đồ đứng chỉ tay giải thích tiến trình khảo cổ */}
          <Actor
            costume="vnThayDo"
            scale={0.42}
            ground={980}
            start={{ x: 1540, pose: "dung" }}
            talk={talkHost}
            script={[
              { at: 0, do: "pose", pose: "dung" },
              { at: sec(c0.from + 2.0), do: "pose", pose: "chiTay" },
              { at: sec(c1.from), do: "pose", pose: "suyNghi" },
              { at: sec(c1.from + 4.0), do: "pose", pose: "chiTay" },
              { at: sec(c2.from), do: "pose", pose: "dung" },
              { at: sec(c2.from + 2.5), do: "pose", pose: "chiTay" },
            ]}
          />

          <Particles kind="dust" count={50} color="#fbbf24" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
