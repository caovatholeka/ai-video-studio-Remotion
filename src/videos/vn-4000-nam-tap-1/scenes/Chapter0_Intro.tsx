// CHƯƠNG 0: MỞ ĐẦU
// Cảnh 1: intro-chao (Lời chào Host Thầy Đồ + Thẻ tên Series 4.000 năm)
// Cảnh 2: truc-thoi-gian (Sa bàn thời gian, Bản đồ Việt Nam phát sáng, Trục 800.000 năm)
import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { camKeys, camTransform, ip, shake, easeOut } from "../../../kit/core/anim";
import { Room, Table, Bookshelf, Lamp } from "../../../kit/scenery/interior";
import { Sky, Stars } from "../../../kit/scenery/landscape";
import { Particles } from "../../../kit/effects/effects";
import { Actor } from "../../../kit/characters/puppet/Actor";
import { DiChiMap } from "../../../kit/maps/di-chi";
import { font } from "../../../kit/core/fonts";
import { INK } from "../../../kit/core/palettes";
import { IntroChao } from "../../../kit/scenes/IntroChao";
import { G, getScene, sec } from "../timeline";

export const IntroChaoScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = getScene("intro-chao");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];

  // Máy quay đẩy nhẹ liên tục vào trung tâm thư phòng
  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 820, cy: 540 },
    { at: 480, zoom: 1.1, cx: 1000, cy: 510 },
    { at: 960, zoom: 1.18, cx: 1100, cy: 490 },
  ]);

  // Thẻ tên series bật ra ở câu 1
  const cardSpring = spring({ frame: f - sec(c1.from), fps, config: { damping: 13, mass: 0.8 } });

  // Khung nói của Host
  const talkWindows: [number, number][] = [
    [sec(c0.from), sec(c0.from + (c0.voice?.duration ?? 8.5))],
    [sec(c1.from), sec(c1.from + (c1.voice?.duration ?? 8.5))],
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#2b1810" }}>
      {/* IntroChao chuẩn tham chiếu */}
      {false && <IntroChao host="vnThayDo" topic="HÀNH TRÌNH 4.000 NĂM" />}
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          {/* Phòng thư phòng sử học cổ */}
          <Room style="ancient" floorY={780} />
          <Bookshelf x={260} y={480} />
          <Table x={1220} y={780} />
          <Lamp kind="oil" on x={1120} y={690} />

          {/* Bụi vàng cổ điển trôi trong phòng */}
          <Particles kind="dust" count={65} color="#fbbf24" />

          {/* Host Thầy Đồ dẫn chuyện */}
          <Actor
            costume="vnThayDo"
            scale={0.44}
            ground={870}
            start={{ x: 780, pose: "chaoTay" }}
            talk={talkWindows}
            talkFace="Smile"
            script={[
              { at: 0, do: "pose", pose: "chaoTay" },
              { at: sec(c0.from + 2.5), do: "pose", pose: "chiTay" },
              { at: sec(c0.from + 6.0), do: "pose", pose: "khoanhTay" },
              { at: sec(c1.from), do: "turn", flip: false },
              { at: sec(c1.from + 0.5), do: "pose", pose: "chiTay" },
              { at: sec(c1.from + 4.5), do: "pose", pose: "suyNghi" },
              { at: sec(c1.from + 7.5), do: "pose", pose: "cuiChao" },
              { at: 890, do: "pose", pose: "dung" },
            ]}
          />

          {/* Thẻ tên Series & Tập 1 trồi lên cạnh Host */}
          {cardSpring > 0.01 && (
            <g
              transform={`translate(1320 ${620 + (1 - cardSpring) * 120}) scale(${cardSpring})`}
              opacity={cardSpring}
            >
              <rect
                x={-280}
                y={-140}
                width={560}
                height={260}
                rx={18}
                fill="#fffdf5"
                stroke={INK}
                strokeWidth={5}
                filter="drop-shadow(0 15px 30px rgba(0,0,0,0.35))"
              />
              <rect x={-270} y={-130} width={540} height={48} rx={8} fill="#b91c1c" />
              <text
                x={0}
                y={-98}
                fontSize={21}
                fontFamily={font("title")}
                fontWeight={800}
                fill="#fef3c7"
                textAnchor="middle"
                letterSpacing={2}
              >
                SERIES PHIM TÀI LIỆU LỊCH SỬ
              </text>
              <text
                x={0}
                y={-25}
                fontSize={28}
                fontFamily={font("title")}
                fontWeight={900}
                fill="#1c1917"
                textAnchor="middle"
                letterSpacing={1}
              >
                HÀNH TRÌNH 4.000 NĂM
              </text>
              <text
                x={0}
                y={15}
                fontSize={24}
                fontFamily={font("title")}
                fontWeight={800}
                fill="#b45309"
                textAnchor="middle"
              >
                LỊCH SỬ VIỆT NAM
              </text>
              <line x1={-200} y1={40} x2={200} y2={40} stroke="#d6d3d1" strokeWidth={2} />
              <text
                x={0}
                y={75}
                fontSize={17}
                fontFamily={font("body")}
                fontWeight={700}
                fill="#44403c"
                textAnchor="middle"
              >
                TẬP 1: NGƯỜI TIỀN SỬ & CÁC NỀN VĂN HÓA KHẢO CỔ
              </text>
            </g>
          )}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const TrucThoiGianScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("truc-thoi-gian");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // Rung máy khi đóng dấu mốc 800.000 năm
  const STAMP_HIT = sec(c2.from + 1.2);
  const sh = shake(f, STAMP_HIT, 16, 20);

  // Máy quay lia từ bản đồ sang dòng thời gian
  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 650, cy: 540 },
    { at: sec(c1.from), zoom: 1.12, cx: 960, cy: 520 },
    { at: sec(c2.from) - 10, zoom: 1.18, cx: 1250, cy: 510 },
    { at: STAMP_HIT, zoom: 1.25, cx: 960, cy: 680 },
    { at: 1260, zoom: 1.28, cx: 960, cy: 680 },
  ]);

  // Tiến trình dòng thời gian chạy lùi
  const timelineProgress = ip(f, [sec(c1.from), sec(c1.from + 7)], [0, 1], easeOut);

  // Con dấu 800.000 năm đóng xuống
  const stampScale = ip(f, [STAMP_HIT - 10, STAMP_HIT], [2.2, 1], easeOut);
  const stampOpacity = ip(f, [STAMP_HIT - 10, STAMP_HIT], [0, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#060911" }}>
      <svg width={1920} height={1080}>
        <g transform={`translate(${sh.x} ${sh.y})`}>
          <g transform={camTransform(cam)}>
            {/* Nền vũ trụ / đêm sâu thẳm */}
            <Sky preset="night" horizon={1080} />
            <Stars count={180} seed="time" maxY={900} />
            <Particles kind="sparkle" count={65} color="#38bdf8" />

            {/* Cue 0: Bản đồ Việt Nam phát sáng màu vàng kim */}
            <g opacity={ip(f, [sec(c1.from - 0.5), sec(c1.from + 1)], [1, 0.25])}>
              <DiChiMap progress={0.5} showLabels={false} scale={0.88} x={180} y={40} />
            </g>

            {/* Cue 1: Trục thời gian 800.000 năm chạy lùi */}
            {f >= sec(c1.from - 0.5) && (
              <g transform="translate(960 540)">
                <rect
                  x={-680}
                  y={-180}
                  width={1360}
                  height={360}
                  rx={20}
                  fill="#0f172a"
                  stroke="#38bdf8"
                  strokeWidth={4}
                  opacity={0.92}
                />
                <text
                  x={0}
                  y={-120}
                  fontSize={26}
                  fontFamily={font("title")}
                  fontWeight={800}
                  fill="#38bdf8"
                  textAnchor="middle"
                  letterSpacing={2}
                >
                  TRỤC THỜI GIAN TIỀN SỬ VIỆT NAM
                </text>

                {/* Đường trục thời gian */}
                <line x1={-580} y1={-20} x2={580} y2={-20} stroke="#475569" strokeWidth={10} strokeLinecap="round" />
                <line
                  x1={580}
                  y1={-20}
                  x2={580 - timelineProgress * 1160}
                  y2={-20}
                  stroke="#f59e0b"
                  strokeWidth={12}
                  strokeLinecap="round"
                />

                {/* Các mốc thời gian */}
                {[
                  { x: 500, year: "4.000 năm", label: "Kim khí Phùng Nguyên", color: "#38bdf8" },
                  { x: 280, year: "10.000 năm", label: "Đá mới Bắc Sơn", color: "#10b981" },
                  { x: 60, year: "18.000 năm", label: "Đá giữa Hòa Bình", color: "#f59e0b" },
                  { x: -160, year: "30.000 năm", label: "Hậu kỳ đá cũ Ngườm", color: "#f97316" },
                  { x: -380, year: "500.000 năm", label: "Hang Thẩm Khuyên", color: "#ef4444" },
                  { x: -550, year: "800.000 năm", label: "Sơ kỳ đá cũ An Khê", color: "#dc2626" },
                ].map((item, idx) => {
                  const nodeVisible = timelineProgress >= idx * 0.16;
                  return (
                    <g key={idx} transform={`translate(${item.x} -20)`} opacity={nodeVisible ? 1 : 0.25}>
                      <circle cx={0} cy={0} r={14} fill={item.color} stroke="#ffffff" strokeWidth={3} />
                      <text
                        x={0}
                        y={-30}
                        fontSize={18}
                        fontFamily={font("title")}
                        fontWeight={700}
                        fill="#fef08a"
                        textAnchor="middle"
                      >
                        {item.year}
                      </text>
                      <text
                        x={0}
                        y={36}
                        fontSize={14}
                        fontFamily={font("body")}
                        fontWeight={600}
                        fill="#cbd5e1"
                        textAnchor="middle"
                      >
                        {item.label}
                      </text>
                    </g>
                  );
                })}
              </g>
            )}

            {/* Cue 2: Con dấu mốc "800.000 NĂM TRƯỚC" dập xuống chấn động */}
            {f >= STAMP_HIT - 10 && (
              <g
                transform={`translate(960 760) scale(${stampScale})`}
                opacity={stampOpacity}
              >
                <rect
                  x={-340}
                  y={-55}
                  width={680}
                  height={110}
                  rx={16}
                  fill="#b91c1c"
                  stroke="#fef08a"
                  strokeWidth={6}
                  filter="drop-shadow(0 15px 35px rgba(220, 38, 38, 0.6))"
                />
                <text
                  x={0}
                  y={15}
                  fontSize={40}
                  fontFamily={font("title")}
                  fontWeight={900}
                  fill="#ffffff"
                  textAnchor="middle"
                  letterSpacing={3}
                >
                  800.000 NĂM TRƯỚC
                </text>
              </g>
            )}
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
