// CHƯƠNG 0: MỞ ĐẦU & TRỤC THỜI GIAN
// Cảnh 1: intro-chao (Lời chào Host Thầy Đồ + Thẻ tên Series Tập 2)
// Cảnh 2: truc-thoi-gian (Sa bàn dòng thời gian, đối chiếu mốc huyền sử 2879 TCN và văn hóa Đông Sơn)
import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { camKeys, camTransform, ip } from "../../../kit/core/anim";
import { Room, Table, Bookshelf, Lamp } from "../../../kit/scenery/interior";
import { Particles } from "../../../kit/effects/effects";
import { Actor } from "../../../kit/characters/puppet/Actor";
import { DiChiMap } from "../../../kit/maps/di-chi";
import { BronzeDrum } from "../../../kit/props/prehistoric";
import { font } from "../../../kit/core/fonts";
import { INK } from "../../../kit/core/palettes";
import { getScene, sec } from "../timeline";

export const IntroChaoScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = getScene("intro-chao");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // Máy quay đẩy nhẹ liên tục vào trung tâm thư phòng
  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 880, cy: 540 },
    { at: 450, zoom: 1.1, cx: 980, cy: 510 },
    { at: 900, zoom: 1.18, cx: 1050, cy: 490 },
  ]);

  // Thẻ tên series bật ra ở câu 1
  const cardSpring = spring({ frame: f - sec(c0.from + 1.2), fps, config: { damping: 13, mass: 0.8 } });

  // Khung nói của Host
  const talkWindows: [number, number][] = [
    [sec(c0.from), sec(c0.to)],
    [sec(c1.from), sec(c1.to)],
    [sec(c2.from), sec(c2.to)],
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#2b1810" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          {/* Thư phòng sử học cổ ấm áp */}
          <Room style="ancient" floorY={780} />
          <Bookshelf x={240} y={480} />
          <Table x={1240} y={780} />
          <Lamp kind="oil" on x={1140} y={690} />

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
              { at: sec(c0.from + 2.0), do: "pose", pose: "chiTay" },
              { at: sec(c0.from + 5.5), do: "pose", pose: "khoanhTay" },
              { at: sec(c1.from), do: "pose", pose: "chiTay" },
              { at: sec(c1.from + 3.5), do: "pose", pose: "suyNghi" },
              { at: sec(c2.from), do: "pose", pose: "dung" },
              { at: sec(c2.from + 2.5), do: "pose", pose: "chiTay" },
              { at: sec(c2.to - 0.5), do: "pose", pose: "cuiChao" },
            ]}
          />

          {/* Thẻ tên Series & Tập 2 trồi lên cạnh Host */}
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
                letterSpacing={1.5}
              >
                HÀNH TRÌNH 4.000 NĂM LỊCH SỬ VIỆT NAM
              </text>
              <text
                x={0}
                y={-40}
                fontSize={32}
                fontFamily={font("title")}
                fontWeight={900}
                fill="#78350f"
                textAnchor="middle"
              >
                TẬP 2: HÙNG VƯƠNG & VĂN LANG
              </text>
              <line x1={-220} y1={-15} x2={220} y2={-15} stroke="#d97706" strokeWidth={3} strokeDasharray="10 8" />
              <text
                x={0}
                y={25}
                fontSize={19}
                fontFamily={font("body")}
                fontWeight={700}
                fill="#1e293b"
                textAnchor="middle"
              >
                Truyền Thuyết · Tổ Chức Xã Hội · Đời Sống
              </text>
              <text
                x={0}
                y={65}
                fontSize={15}
                fontFamily={font("body")}
                fontWeight={600}
                fill="#64748b"
                textAnchor="middle"
              >
                Thuyết minh: Thiện Minh · Đồ họa 2D Canvas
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
  const { fps } = useVideoConfig();
  const sc = getScene("truc-thoi-gian");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // Máy quay lia nhẹ qua sa bàn dòng thời gian
  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: 350, zoom: 1.08, cx: 880, cy: 520 },
    { at: 750, zoom: 1.15, cx: 1040, cy: 510 },
  ]);

  const p0 = spring({ frame: f - sec(c0.from), fps, config: { damping: 14 } });
  const p1 = spring({ frame: f - sec(c1.from), fps, config: { damping: 14 } });
  const p2 = spring({ frame: f - sec(c2.from), fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0c0a09" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          {/* Sa bàn bản đồ Việt Nam chiếu sáng dịu nhẹ */}
          <g transform="translate(480 30)" opacity={0.75}>
            <DiChiMap progress={Math.min(1, f / 300)} showLabels={false} />
          </g>

          {/* Hào quang nền tối sâu thẳm */}
          <circle cx={960} cy={540} r={550} fill="#f59e0b" opacity={0.08} />

          {/* Trống đồng Đông Sơn xoay nhẹ ở góc phải sa bàn */}
          <g transform="translate(1420 540) rotate(15)">
            <BronzeDrum view="mat" scale={0.75} />
          </g>

          {/* ── BẢNG ĐỐI CHIẾU DÒNG THỜI GIAN ── */}
          <g transform="translate(180 220)">
            {/* Nhánh 1: Mốc Huyền Sử 2879 TCN (Hồng Bàng) */}
            {p0 > 0.01 && (
              <g transform={`translate(0 ${1 - p0 * 40})`} opacity={p0}>
                <rect x={0} y={0} width={680} height={150} rx={16} fill="#1c1917" stroke="#dc2626" strokeWidth={4} />
                <rect x={20} y={20} width={180} height={46} rx={8} fill="#991b1b" />
                <text x={110} y={52} fontSize={22} fontFamily={font("title")} fontWeight={900} fill="#fef08a" textAnchor="middle">
                  2879 TCN
                </text>
                <text x={220} y={50} fontSize={22} fontFamily={font("title")} fontWeight={800} fill="#ffffff">
                  KHỞI ĐẦU HỒNG BÀNG
                </text>
                <text x={20} y={105} fontSize={17} fontFamily={font("body")} fill="#cbd5e1">
                  Theo Đại Việt sử ký toàn thư & truyền thuyết
                </text>
                <line x1={0} y1={150} x2={0} y2={210} stroke="#dc2626" strokeWidth={5} strokeDasharray="8 6" />
              </g>
            )}

            {/* Nhánh 2: Giải mã Khoa học Lịch sử */}
            {p1 > 0.01 && (
              <g transform={`translate(0 ${200 + (1 - p1) * 40})`} opacity={p1}>
                <rect x={0} y={0} width={680} height={140} rx={16} fill="#1c1917" stroke="#eab308" strokeWidth={4} />
                <rect x={20} y={20} width={260} height={46} rx={8} fill="#854d0e" />
                <text x={150} y={52} fontSize={19} fontFamily={font("title")} fontWeight={800} fill="#fef9c3" textAnchor="middle">
                  BIỂU TƯỢNG HUYỀN SỬ
                </text>
                <text x={20} y={100} fontSize={17} fontFamily={font("body")} fill="#e2e8f0">
                  Phản ánh cội nguồn lâu đời & ý thức dân tộc ngàn đời
                </text>
                <line x1={0} y1={140} x2={0} y2={190} stroke="#eab308" strokeWidth={5} strokeDasharray="8 6" />
              </g>
            )}

            {/* Nhánh 3: Khảo cổ học Đông Sơn Thế kỷ 7 TCN */}
            {p2 > 0.01 && (
              <g transform={`translate(0 ${380 + (1 - p2) * 40})`} opacity={p2}>
                <rect x={0} y={0} width={680} height={160} rx={16} fill="#1c1917" stroke="#10b981" strokeWidth={5} />
                <rect x={20} y={20} width={220} height={46} rx={8} fill="#065f46" />
                <text x={130} y={52} fontSize={21} fontFamily={font("title")} fontWeight={900} fill="#6ee7b7" textAnchor="middle">
                  THẾ KỶ 7 TCN
                </text>
                <text x={260} y={52} fontSize={22} fontFamily={font("title")} fontWeight={800} fill="#ffffff">
                  NHÀ NƯỚC VĂN LANG
                </text>
                <text x={20} y={102} fontSize={17} fontFamily={font("body")} fill="#cbd5e1">
                  Đỉnh cao Văn hóa Đông Sơn: kinh tế lúa nước & đúc đồng
                </text>
                <text x={20} y={134} fontSize={15} fontFamily={font("body")} fontWeight={600} fill="#10b981">
                  ✓ Khảo cổ học xác thực bằng hiện vật
                </text>
              </g>
            )}
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
