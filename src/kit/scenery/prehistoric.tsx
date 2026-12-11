// Bộ phông nền thời Tiền sử & Sơ sử Việt Nam (dùng chung cho cả series 4.000 năm lịch sử)
// Chuẩn mực Open Peeps: viền mực INK, màu phẳng, chuyển động theo useCurrentFrame(), không Math.random/Date.
import React from "react";
import { useCurrentFrame } from "remotion";
import { INK } from "../core/palettes";

export type PrehistoricTime = "ngay" | "chieu" | "dem";

const k = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const kThin = { stroke: INK, strokeWidth: 3.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const kThick = { stroke: INK, strokeWidth: 8, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// Màu sắc bầu trời và ánh sáng theo buổi
const TIME_PALETTES = {
  ngay: {
    skyTop: "#7dd3fc",
    skyBottom: "#e0f2fe",
    sunMoon: "#fef08a",
    sunGlow: "rgba(254, 240, 138, 0.35)",
    farMountain: "#94a3b8",
    midMountain: "#64748b",
    nearKarst: "#475569",
    foliage: "#4d7c0f",
    foliageDark: "#3f6212",
    ground: "#d4b886",
    water: "#38bdf8",
    waterShine: "#bae6fd",
    caveInner: "#1e293b",
  },
  chieu: {
    skyTop: "#ea580c",
    skyBottom: "#fef08a",
    sunMoon: "#f97316",
    sunGlow: "rgba(249, 115, 22, 0.45)",
    farMountain: "#7c2d12",
    midMountain: "#9a3412",
    nearKarst: "#431407",
    foliage: "#713f12",
    foliageDark: "#451a03",
    ground: "#b45309",
    water: "#d97706",
    waterShine: "#fed7aa",
    caveInner: "#291305",
  },
  dem: {
    skyTop: "#090d16",
    skyBottom: "#1e293b",
    sunMoon: "#fef3c7",
    sunGlow: "rgba(254, 243, 199, 0.15)",
    farMountain: "#0f172a",
    midMountain: "#1e293b",
    nearKarst: "#0c1322",
    foliage: "#14251a",
    foliageDark: "#0d1a12",
    ground: "#334155",
    water: "#1e3a5f",
    waterShine: "#38bdf8",
    caveInner: "#0a0d14",
  },
};

// ─── 1. HANG ĐÁ VÔI (Cave) ───
export interface CaveProps {
  view?: "ngoai" | "trong";
  hasFire?: boolean;
  time?: PrehistoricTime;
  seed?: number;
  x?: number;
  y?: number;
  scale?: number;
}

export const Cave: React.FC<CaveProps> = ({
  view = "ngoai",
  hasFire = true,
  time = "ngay",
  seed = 42,
  x = 0,
  y = 0,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const pal = TIME_PALETTES[time];
  const flame1 = Math.sin(frame * 0.28) * 14;
  const flame2 = Math.cos(frame * 0.35) * 12;
  const smokeY1 = (frame * 2.2) % 180;
  const smokeY2 = ((frame + 45) * 2.2) % 180;
  const smokeY3 = ((frame + 90) * 2.2) % 180;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Nền bầu trời (1920x1080) */}
      <defs>
        <linearGradient id={`cave-sky-${time}-${seed}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="100%" stopColor={pal.skyBottom} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1920} height={1080} fill={`url(#cave-sky-${time}-${seed})`} />

      {/* Mặt trời / Mặt trăng */}
      {time === "dem" ? (
        <g>
          {/* Trăng lưỡi liềm */}
          <circle cx={1450} cy={220} r={48} fill={pal.sunMoon} />
          <circle cx={1472} cy={206} r={44} fill={pal.skyTop} />
          {/* Sao đêm */}
          {[
            [300, 150], [480, 220], [680, 110], [950, 180], [1200, 120],
            [1620, 250], [1780, 160], [220, 280], [840, 260], [1340, 290]
          ].map(([sx, sy], i) => (
            <circle
              key={i}
              cx={sx}
              cy={sy}
              r={1.8 + Math.abs(Math.sin(frame * 0.12 + i)) * 1.8}
              fill="#ffffff"
              opacity={0.4 + 0.6 * Math.abs(Math.sin(frame * 0.15 + i))}
            />
          ))}
        </g>
      ) : (
        <g>
          <circle cx={time === "chieu" ? 420 : 1420} cy={time === "chieu" ? 480 : 240} r={110} fill={pal.sunGlow} />
          <circle cx={time === "chieu" ? 420 : 1420} cy={time === "chieu" ? 480 : 240} r={65} fill={pal.sunMoon} {...kThin} stroke={pal.sunMoon} />
        </g>
      )}

      {view === "ngoai" ? (
        // ── VIEW NGOÀI: Dãy karst xa + vách núi đá vôi hùng vĩ với cửa hang vòm lớn
        <g>
          {/* Dãy núi karst xa tầng 1 */}
          <path
            d="M -100 700 Q 200 350 450 620 T 950 560 Q 1200 300 1500 580 T 2050 680 L 2050 1100 L -100 1100 Z"
            fill={pal.farMountain}
            opacity={0.7}
          />
          {/* Dãy núi karst trung cảnh tầng 2 */}
          <path
            d="M -50 780 C 180 420 320 540 560 740 C 780 460 920 580 1150 760 C 1350 510 1520 620 1780 770 L 2000 780 L 2000 1100 L -50 1100 Z"
            fill={pal.midMountain}
            {...kThin}
          />

          {/* Vách núi đá vôi cận cảnh bên phải chứa cửa hang vòm khổng lồ */}
          <path
            d="M 520 1080 L 520 620 C 560 380 750 180 1050 120 C 1450 60 1780 220 1950 460 L 1950 1080 Z"
            fill={pal.nearKarst}
            {...kThick}
          />
          {/* Các đường vân nứt và gờ khối đá karst */}
          <path d="M 720 280 C 850 360 950 480 980 620" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
          <path d="M 1200 160 C 1280 290 1350 420 1420 550" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
          <path d="M 1550 250 C 1600 360 1680 490 1720 640" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
          <path d="M 850 450 L 1120 490" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <path d="M 1320 380 L 1600 420" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />

          {/* Vòm cửa hang khổng lồ hun hút tối tăm */}
          <path
            d="M 850 1080 L 850 750 C 860 520 1100 460 1350 470 C 1600 480 1780 620 1820 1080 Z"
            fill={pal.caveInner}
            {...kThick}
          />
          {/* Vòm tối sâu bên trong */}
          <path
            d="M 980 1080 L 980 820 C 1020 620 1220 580 1420 600 C 1600 620 1690 780 1720 1080 Z"
            fill="#05080f"
          />

          {/* Thạch nhũ buông rủ ở miệng hang */}
          <path d="M 950 560 L 975 690 L 1000 560" fill={pal.nearKarst} {...k} />
          <path d="M 1120 500 L 1150 740 L 1180 500" fill={pal.nearKarst} {...k} />
          <path d="M 1320 480 L 1345 680 L 1370 480" fill={pal.nearKarst} {...k} />
          <path d="M 1520 520 L 1555 710 L 1590 520" fill={pal.nearKarst} {...k} />
          <path d="M 1680 580 L 1705 730 L 1730 580" fill={pal.nearKarst} {...k} />

          {/* Đất bằng trước cửa hang & cây cối rừng nguyên sinh bên trái */}
          <path
            d="M -50 1080 L -50 820 Q 400 810 880 840 L 1950 880 L 1950 1080 Z"
            fill={pal.ground}
            {...k}
          />
          {/* Cụm cây rừng & chuối/dương xỉ nguyên sinh bên trái */}
          <g>
            {/* Cây rừng nhiệt đới */}
            <path d="M 120 860 L 120 550" stroke="#5a3519" strokeWidth={24} strokeLinecap="round" />
            <path d="M 120 620 L 40 520" stroke="#5a3519" strokeWidth={14} strokeLinecap="round" />
            <path d="M 120 580 L 210 500" stroke="#5a3519" strokeWidth={14} strokeLinecap="round" />
            <circle cx={120} cy={440} r={110} fill={pal.foliage} {...k} />
            <circle cx={40} cy={480} r={80} fill={pal.foliageDark} {...k} />
            <circle cx={200} cy={470} r={85} fill={pal.foliage} {...k} />

            {/* Bụi dương xỉ cổ & rào chắn gỗ trước cửa hang */}
            <path d="M 280 850 Q 250 780 210 760 M 280 850 Q 290 770 330 750 M 280 850 Q 280 750 270 720" fill="none" stroke={pal.foliageDark} strokeWidth={9} strokeLinecap="round" />
            <path d="M 360 860 Q 330 790 300 770 M 360 860 Q 380 780 420 760" fill="none" stroke={pal.foliage} strokeWidth={9} strokeLinecap="round" />

            {/* Giá phơi thịt thú hoặc rào tre cành cây */}
            <line x1={540} y1={860} x2={520} y2={760} stroke="#78350f" strokeWidth={8} strokeLinecap="round" />
            <line x1={640} y1={860} x2={660} y2={760} stroke="#78350f" strokeWidth={8} strokeLinecap="round" />
            <line x1={500} y1={775} x2={680} y2={775} stroke="#78350f" strokeWidth={8} strokeLinecap="round" />
          </g>

          {/* Bếp lửa tiền sử trước cửa hang */}
          {hasFire && (
            <g transform="translate(1080 870)">
              {/* Vòng đá xếp quanh bếp lửa */}
              {[-60, -35, -10, 15, 40, 65].map((bx, i) => (
                <ellipse key={bx} cx={bx} cy={35 + (i % 2) * 5} rx={18} ry={12} fill="#64748b" {...k} />
              ))}
              {/* Lớp than hồng */}
              <ellipse cx={5} cy={30} rx={50} ry={14} fill="#dc2626" opacity={0.85} />
              {/* Củi khô xếp chéo */}
              <line x1={-45} y1={36} x2={45} y2={18} stroke="#451a03" strokeWidth={10} strokeLinecap="round" />
              <line x1={-35} y1={18} x2={40} y2={34} stroke="#270e02" strokeWidth={10} strokeLinecap="round" />
              {/* Ngọn lửa bập bùng */}
              <path
                d={`M -28 26 Q -15 ${-40 + flame1} 5 ${-70 + flame2} Q 25 ${-35 + flame2} 32 26 Q 5 15 -28 26 Z`}
                fill="#f97316"
                {...kThin}
              />
              <path
                d={`M -16 26 Q -8 ${-25 + flame2} 4 ${-50 + flame1} Q 16 ${-20 + flame1} 20 26 Z`}
                fill="#fde047"
              />
              {/* Làn khói mảnh uốn lượn */}
              <circle cx={10 + Math.sin(frame * 0.1) * 15} cy={-smokeY1} r={12 + smokeY1 * 0.1} fill="#e2e8f0" opacity={0.35 - (smokeY1 / 180) * 0.3} />
              <circle cx={5 + Math.cos(frame * 0.08) * 18} cy={-smokeY2} r={14 + smokeY2 * 0.1} fill="#cbd5e1" opacity={0.35 - (smokeY2 / 180) * 0.3} />
              <circle cx={15 + Math.sin(frame * 0.12) * 22} cy={-smokeY3} r={16 + smokeY3 * 0.1} fill="#e2e8f0" opacity={0.35 - (smokeY3 / 180) * 0.3} />
            </g>
          )}
        </g>
      ) : (
        // ── VIEW TRONG: Nhìn từ trong hang nhìn ra thung lũng karst
        <g>
          {/* Cảnh sắc bên ngoài nhìn qua vòm cửa hang */}
          <g>
            {/* Núi karst xa */}
            <path
              d="M 400 680 Q 700 380 960 620 Q 1200 420 1480 660 L 1520 850 L 380 850 Z"
              fill={pal.midMountain}
              {...kThin}
            />
            {/* Rừng cây bên ngoài cửa hang */}
            <path
              d="M 350 780 Q 600 740 960 760 Q 1300 740 1550 790 L 1550 850 L 350 850 Z"
              fill={pal.foliage}
              {...k}
            />
          </g>

          {/* Vòm hang bên trong đóng khung toàn cảnh (Karst Cave Interior) */}
          {/* Trần hang và nhũ đá khổng lồ phủ từ trên xuống */}
          <path
            d="M -50 -50 L 1970 -50 L 1970 420 C 1720 380 1580 480 1480 320 C 1320 220 1180 340 1020 280 C 860 210 740 330 620 260 C 480 360 280 290 -50 440 Z"
            fill={pal.caveInner}
            {...kThick}
          />

          {/* Nhũ đá (Stalactites) nhọn buông từ vòm hang */}
          <path d="M 120 340 L 155 640 L 190 340 Z" fill="#334155" {...k} />
          <path d="M 280 300 L 320 540 L 350 300 Z" fill="#1e293b" {...k} />
          <path d="M 520 250 L 560 590 L 590 250 Z" fill="#334155" {...k} />
          <path d="M 820 260 L 850 490 L 870 260 Z" fill="#1e293b" {...k} />
          <path d="M 1240 280 L 1270 510 L 1300 280 Z" fill="#334155" {...k} />
          <path d="M 1480 310 L 1520 620 L 1550 310 Z" fill="#1e293b" {...k} />
          <path d="M 1720 370 L 1765 670 L 1800 370 Z" fill="#334155" {...k} />

          {/* Hai vách hang hai bên trái phải */}
          <path
            d="M -50 300 C 140 420 260 580 320 840 L 320 1100 L -50 1100 Z"
            fill={pal.caveInner}
            {...kThick}
          />
          <path
            d="M 1970 300 C 1780 450 1660 620 1600 840 L 1600 1100 L 1970 1100 Z"
            fill={pal.caveInner}
            {...kThick}
          />

          {/* Măng đá (Stalagmites) mọc từ sàn hang lên */}
          <path d="M 260 920 L 300 700 L 335 920 Z" fill="#475569" {...k} />
          <path d="M 1580 940 L 1615 720 L 1650 940 Z" fill="#475569" {...k} />

          {/* Sàn hang & Tầng văn hóa vỏ ốc suối Hòa Bình (Shell / snail midden layer) */}
          <path
            d="M -50 1100 L -50 820 C 350 840 850 820 1100 830 C 1450 820 1750 840 1970 820 L 1970 1100 Z"
            fill="#3f372e"
            {...k}
          />
          {/* Lớp vỏ ốc suối rải rác trên nền hang */}
          {Array.from({ length: 24 }, (_, i) => {
            const ox = 280 + i * 58;
            const oy = 870 + (i % 4) * 32;
            return (
              <ellipse
                key={i}
                cx={ox}
                cy={oy}
                rx={11}
                ry={7}
                fill={i % 3 === 0 ? "#e2e8f0" : i % 3 === 1 ? "#cbd5e1" : "#94a3b8"}
                stroke={INK}
                strokeWidth={3}
                transform={`rotate(${(i * 37) % 180} ${ox} ${oy})`}
              />
            );
          })}

          {/* Bếp lửa sưởi ấm trong lòng hang */}
          {hasFire && (
            <g transform="translate(960 860)">
              {/* Ánh lửa phản chiếu ấm áp lên nền hang */}
              <ellipse cx={0} cy={40} rx={260} ry={70} fill="#f97316" opacity={0.18 + Math.abs(flame1) * 0.008} />

              {/* Vòng đá cuội tròn vây bếp */}
              {[-80, -50, -20, 10, 40, 75].map((bx, i) => (
                <ellipse key={bx} cx={bx} cy={45 + (i % 2) * 6} rx={22} ry={15} fill="#475569" {...k} />
              ))}
              {/* Lớp than củi hồng */}
              <ellipse cx={0} cy={38} rx={65} ry={18} fill="#ef4444" opacity={0.9} />
              {/* Củi chéo */}
              <line x1={-60} y1={46} x2={60} y2={24} stroke="#270e02" strokeWidth={13} strokeLinecap="round" />
              <line x1={-45} y1={24} x2={55} y2={44} stroke="#1c0a01" strokeWidth={13} strokeLinecap="round" />

              {/* Ngọn lửa lớn bập bùng hắt sáng trong hang tối */}
              <path
                d={`M -40 32 Q -20 ${-55 + flame1} 5 ${-105 + flame2} Q 35 ${-50 + flame2} 48 32 Q 5 18 -40 32 Z`}
                fill="#f97316"
                {...k}
              />
              <path
                d={`M -25 32 Q -10 ${-35 + flame2} 5 ${-75 + flame1} Q 22 ${-30 + flame1} 30 32 Z`}
                fill="#fef08a"
              />

              {/* Khói cuộn lên trần hang */}
              <circle cx={-15 + Math.sin(frame * 0.1) * 20} cy={-smokeY1 * 1.5} r={16 + smokeY1 * 0.15} fill="#94a3b8" opacity={0.35 - (smokeY1 / 180) * 0.3} />
              <circle cx={10 + Math.cos(frame * 0.09) * 22} cy={-smokeY2 * 1.5} r={18 + smokeY2 * 0.15} fill="#cbd5e1" opacity={0.35 - (smokeY2 / 180) * 0.3} />
              <circle cx={-5 + Math.sin(frame * 0.14) * 25} cy={-smokeY3 * 1.5} r={20 + smokeY3 * 0.15} fill="#94a3b8" opacity={0.35 - (smokeY3 / 180) * 0.3} />
            </g>
          )}
        </g>
      )}
    </g>
  );
};

// ─── 2. NHÀ SÀN MÁI CONG HÌNH THUYỀN (StiltHouse) ───
export interface StiltHouseProps {
  time?: PrehistoricTime;
  seed?: number;
  x?: number;
  y?: number;
  scale?: number;
  hasFire?: boolean;
}

export const StiltHouse: React.FC<StiltHouseProps> = ({
  time = "ngay",
  seed = 101,
  x = 0,
  y = 0,
  scale = 1,
  hasFire = true,
}) => {
  const frame = useCurrentFrame();
  const pal = TIME_PALETTES[time];
  const smokeY1 = (frame * 1.8) % 150;
  const smokeY2 = ((frame + 50) * 1.8) % 150;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Nền bầu trời 1920x1080 */}
      <defs>
        <linearGradient id={`stilt-sky-${time}-${seed}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="100%" stopColor={pal.skyBottom} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1920} height={1080} fill={`url(#stilt-sky-${time}-${seed})`} />

      {/* Mặt trời / Mặt trăng */}
      {time === "dem" ? (
        <circle cx={1520} cy={200} r={55} fill={pal.sunMoon} />
      ) : (
        <circle cx={380} cy={260} r={75} fill={pal.sunMoon} {...kThin} stroke={pal.sunMoon} />
      )}

      {/* Dãy núi / đồi trung du xa xa */}
      <path
        d="M -100 680 Q 250 460 600 620 T 1300 580 Q 1650 440 2050 640 L 2050 1100 L -100 1100 Z"
        fill={pal.farMountain}
        opacity={0.65}
      />
      <path
        d="M -50 740 Q 300 560 750 710 T 1600 680 Q 1850 580 2050 730 L 2050 1100 L -50 1100 Z"
        fill={pal.midMountain}
        {...kThin}
      />

      {/* Mặt đất phù sa / gò đất Đông Sơn */}
      <path
        d="M -50 1100 L -50 790 Q 550 760 1100 780 Q 1600 770 2050 790 L 2050 1100 Z"
        fill={pal.ground}
        {...k}
      />

      {/* Cây chuối và rặng tre bao quanh làng */}
      <g>
        {/* Rặng tre bên phải */}
        {[-30, 0, 30, 60].map((bx, i) => (
          <path
            key={bx}
            d={`M ${1650 + bx} 800 Q ${1670 + bx + i * 5} 550 ${1690 + bx + i * 15} 320`}
            fill="none"
            stroke={pal.foliageDark}
            strokeWidth={14}
            strokeLinecap="round"
          />
        ))}
        {/* Tán lá tre uốn cong */}
        <path d="M 1720 320 Q 1820 340 1900 420" fill="none" stroke={pal.foliage} strokeWidth={8} strokeLinecap="round" />
        <path d="M 1720 320 Q 1620 310 1540 370" fill="none" stroke={pal.foliage} strokeWidth={8} strokeLinecap="round" />

        {/* Cây chuối rừng bên trái */}
        <path d="M 280 800 L 280 620" stroke="#65a30d" strokeWidth={24} strokeLinecap="round" />
        {/* Tàu lá chuối to bản */}
        <path d="M 280 620 Q 180 540 100 580 Q 180 620 280 630 Z" fill={pal.foliage} {...k} />
        <path d="M 280 620 Q 380 540 460 590 Q 380 630 280 630 Z" fill={pal.foliage} {...k} />
        <path d="M 280 620 Q 280 480 230 450 Q 270 520 280 620 Z" fill={pal.foliageDark} {...k} />
      </g>

      {/* ── CÔNG TRÌNH NHÀ SÀN MÁI CONG ĐÔNG SƠN (Ngọc Lũ / Điêu Lương) ── */}
      <g transform="translate(960 790)">
        {/* 1. Các hàng cột gỗ lim chôn sâu xuống đất nâng sàn */}
        {[-380, -220, -60, 100, 260, 380].map((cx, i) => (
          <g key={cx}>
            {/* Tảng đá kê chân cột */}
            <ellipse cx={cx} cy={0} rx={22} ry={10} fill="#475569" {...k} />
            {/* Thân cột gỗ tròn */}
            <rect x={cx - 11} y={-230} width={22} height={230} fill="#5a3519" {...k} />
          </g>
        ))}

        {/* 2. Dầm ngang đỡ sàn và sàn nứa / ván gỗ */}
        <rect x={-430} y={-242} width={860} height={22} fill="#78350f" {...kThick} />
        {/* Lan can / vách phên tre mắt cáo */}
        <rect x={-400} y={-380} width={800} height={140} fill="#d97706" {...k} />
        {/* Họa tiết đan phên mắt cáo ziczac */}
        {Array.from({ length: 15 }, (_, i) => {
          const fx = -380 + i * 52;
          return (
            <line
              key={i}
              x1={fx}
              y1={-380}
              x2={fx + 30}
              y2={-245}
              stroke="#92400e"
              strokeWidth={4}
              strokeLinecap="round"
            />
          );
        })}
        {/* Cửa ra vào trên sàn */}
        <rect x={-50} y={-370} width={100} height={128} fill="#451a03" {...k} />

        {/* 3. MÁI NHÀ CONG HÌNH THUYỀN (Đặc trưng mỹ thuật Đông Sơn) */}
        {/* Khung mái chính uốn vút hai đầu hồi như đuôi chim/thuyền */}
        <path
          d="M -540 -590 C -360 -400 -180 -430 0 -430 C 180 -430 360 -400 540 -590 C 380 -360 220 -380 0 -380 C -220 -380 -380 -360 -540 -590 Z"
          fill="#b45309"
          {...kThick}
        />
        {/* Lớp lá cọ / rạ phủ dày trên mái */}
        <path
          d="M -560 -580 C -380 -380 -200 -410 0 -410 C 200 -410 380 -380 560 -580 C 420 -340 260 -360 0 -360 C -260 -360 -420 -340 -560 -580 Z"
          fill="#d97706"
          opacity={0.85}
          {...k}
        />
        {/* Đầu hồi vút nhọn hình chim hóa trang Đông Sơn ở hai chóp mái */}
        {/* Đầu hồi trái */}
        <path d="M -540 -590 L -590 -640 L -550 -610 Z" fill="#78350f" {...k} />
        {/* Đầu hồi phải */}
        <path d="M 540 -590 L 590 -640 L 550 -610 Z" fill="#78350f" {...k} />

        {/* 4. Thang thân cây đẽo bậc bắc từ mặt đất lên sàn */}
        <g transform="translate(180 0)">
          {/* Hai gióng thang */}
          <line x1={-30} y1={-240} x2={60} y2={0} stroke="#5a3519" strokeWidth={16} strokeLinecap="round" />
          {/* Các bậc thang đẽo */}
          {[-200, -160, -120, -80, -40].map((ty, i) => (
            <line
              key={ty}
              x1={-15 + i * 18}
              y1={ty}
              x2={5 + i * 18}
              y2={ty + 10}
              stroke="#78350f"
              strokeWidth={10}
              strokeLinecap="round"
            />
          ))}
        </g>

        {/* 5. Cối giã gạo đôi người chày dưới gầm sàn (Hình khắc Ngọc Lũ) */}
        <g transform="translate(-200 0)">
          {/* Thân cối gỗ tròn */}
          <path d="M -40 0 L -30 -60 L 30 -60 L 40 0 Z" fill="#78350f" {...k} />
          {/* Lòng cối */}
          <ellipse cx={0} cy={-60} rx={30} ry={10} fill="#451a03" {...k} />
          {/* Cặp chày tay dựng nghiêng */}
          <line x1={-15} y1={-58} x2={-35} y2={-130} stroke="#92400e" strokeWidth={9} strokeLinecap="round" />
          <line x1={15} y1={-58} x2={35} y2={-130} stroke="#92400e" strokeWidth={9} strokeLinecap="round" />
        </g>

        {/* 6. Làn khói bếp tỏa ra từ nóc nhà sàn */}
        {hasFire && (
          <g transform="translate(0 -420)">
            <circle cx={-10 + Math.sin(frame * 0.1) * 15} cy={-smokeY1} r={14 + smokeY1 * 0.12} fill="#e2e8f0" opacity={0.35 - (smokeY1 / 150) * 0.3} />
            <circle cx={8 + Math.cos(frame * 0.08) * 16} cy={-smokeY2} r={16 + smokeY2 * 0.12} fill="#cbd5e1" opacity={0.35 - (smokeY2 / 150) * 0.3} />
          </g>
        )}
      </g>
    </g>
  );
};

// ─── 3. RUỘNG NƯỚC LÚA CỔ (RiceField) ───
export interface RiceFieldProps {
  time?: PrehistoricTime;
  seed?: number;
  farmers?: boolean;
  x?: number;
  y?: number;
  scale?: number;
}

export const RiceField: React.FC<RiceFieldProps> = ({
  time = "ngay",
  seed = 202,
  farmers = true,
  x = 0,
  y = 0,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const pal = TIME_PALETTES[time];

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Nền trời */}
      <defs>
        <linearGradient id={`rice-sky-${time}-${seed}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="100%" stopColor={pal.skyBottom} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1920} height={1080} fill={`url(#rice-sky-${time}-${seed})`} />

      {/* Mặt trời / Mặt trăng */}
      {time === "dem" ? (
        <circle cx={1480} cy={180} r={50} fill={pal.sunMoon} />
      ) : (
        <circle cx={1550} cy={220} r={70} fill={pal.sunMoon} {...kThin} stroke={pal.sunMoon} />
      )}

      {/* Núi xa trùng điệp */}
      <path
        d="M -100 520 Q 300 320 700 480 T 1500 450 Q 1800 320 2050 500 L 2050 1100 L -100 1100 Z"
        fill={pal.farMountain}
        opacity={0.6}
      />
      <path
        d="M -50 590 Q 350 430 850 560 T 1750 540 L 2050 610 L 2050 1100 L -50 1100 Z"
        fill={pal.midMountain}
        {...kThin}
      />

      {/* ── CÁC TẦNG BỜ RUỘNG NƯỚC UỐN LƯỢN (Terraced / Bunded Wet Rice Paddies) ── */}
      {/* Tầng 1: Ruộng xa */}
      <path
        d="M -50 610 Q 500 580 1050 600 Q 1550 590 2050 610 L 2050 720 Q 1450 710 950 720 Q 400 700 -50 720 Z"
        fill={pal.water}
        opacity={0.8}
        {...kThin}
      />

      {/* Tầng 2: Ruộng trung cảnh */}
      <path
        d="M -50 710 Q 450 690 980 710 Q 1500 700 2050 720 L 2050 850 Q 1400 830 850 850 Q 350 840 -50 860 Z"
        fill={pal.water}
        opacity={0.9}
        {...k}
      />

      {/* Tầng 3: Ruộng cận cảnh trù phú */}
      <path
        d="M -50 850 Q 400 830 920 850 Q 1450 830 2050 860 L 2050 1100 L -50 1100 Z"
        fill={pal.water}
        {...kThick}
      />

      {/* Các bờ đất đắp uốn lượn ngăn nước (Dikes) */}
      <path
        d="M -50 715 Q 450 695 980 715 Q 1500 705 2050 725"
        fill="none"
        stroke="#78350f"
        strokeWidth={16}
        strokeLinecap="round"
      />
      <path
        d="M -50 855 Q 400 835 920 855 Q 1450 835 2050 865"
        fill="none"
        stroke="#5a3519"
        strokeWidth={22}
        strokeLinecap="round"
      />

      {/* Gợn sóng nước lấp lánh phản chiếu theo frame */}
      {Array.from({ length: 8 }, (_, i) => {
        const rx = 150 + i * 220;
        const ry = 890 + (i % 3) * 45;
        const waveShift = Math.sin(frame * 0.12 + i) * 12;
        return (
          <path
            key={i}
            d={`M ${rx + waveShift} ${ry} Q ${rx + 50 + waveShift} ${ry - 5} ${rx + 100 + waveShift} ${ry}`}
            fill="none"
            stroke={pal.waterShine}
            strokeWidth={4}
            strokeLinecap="round"
            opacity={0.6}
          />
        );
      })}

      {/* Những khóm mạ non / dảnh lúa xanh cấy thẳng hàng */}
      {Array.from({ length: 28 }, (_, i) => {
        const col = i % 7;
        const row = Math.floor(i / 7);
        const px = 120 + col * 260 + (row % 2) * 60;
        const py = 760 + row * 80;
        const sway = Math.sin(frame * 0.08 + i) * 5;
        return (
          <g key={i} transform={`translate(${px} ${py})`}>
            {/* 3 nhánh lúa non cắm xuống bùn */}
            <path d={`M 0 0 Q ${-12 + sway} -25 ${-20 + sway} -45`} fill="none" stroke="#65a30d" strokeWidth={5} strokeLinecap="round" />
            <path d={`M 0 0 Q ${sway} -30 ${sway} -55`} fill="none" stroke="#84cc16" strokeWidth={5.5} strokeLinecap="round" />
            <path d={`M 0 0 Q ${12 + sway} -25 ${20 + sway} -45`} fill="none" stroke="#4d7c0f" strokeWidth={5} strokeLinecap="round" />
            {/* Vệt bóng nước quanh gốc lúa */}
            <ellipse cx={0} cy={2} rx={16} ry={5} fill="#1e3a5f" opacity={0.3} />
          </g>
        );
      })}

      {/* Hình bóng người nông dân Lạc Việt khom lưng cấy lúa */}
      {farmers && (
        <g>
          {/* Nông dân 1 (ở cánh đồng giữa) */}
          <g transform="translate(680 790) scale(0.75)">
            {/* Chân lội bùn */}
            <line x1={-15} y1={50} x2={-15} y2={10} stroke="#a36843" strokeWidth={12} strokeLinecap="round" />
            <line x1={15} y1={50} x2={10} y2={10} stroke="#a36843" strokeWidth={12} strokeLinecap="round" />
            {/* Thân khom lưng cúi gập */}
            <ellipse cx={-10} cy={-10} rx={28} ry={18} fill="#6b4423" {...k} transform="rotate(25 -10 -10)" />
            {/* Đầu cúi xuống */}
            <circle cx={-40} cy={-5} r={16} fill="#a36843" {...k} />
            {/* Mũ/nón lá cọ chóp nhọn thời cổ */}
            <path d="M -60 5 L -40 -35 L -15 5 Z" fill="#d97706" {...k} />
            {/* Tay với xuống cấy mạ */}
            <path d="M -20 -5 L -45 25 L -35 40" fill="none" stroke="#a36843" strokeWidth={8} strokeLinecap="round" />
            {/* Bó mạ cầm ở tay kia */}
            <path d="M 0 -15 L 20 5" stroke="#84cc16" strokeWidth={10} strokeLinecap="round" />
          </g>

          {/* Nông dân 2 (ở bên phải) */}
          <g transform="translate(1320 880) scale(0.95)">
            <line x1={-18} y1={55} x2={-18} y2={10} stroke="#a36843" strokeWidth={14} strokeLinecap="round" />
            <line x1={18} y1={55} x2={12} y2={10} stroke="#a36843" strokeWidth={14} strokeLinecap="round" />
            <ellipse cx={-12} cy={-10} rx={32} ry={20} fill="#6b4423" {...k} transform="rotate(22 -12 -10)" />
            <circle cx={-48} cy={-6} r={18} fill="#a36843" {...k} />
            <path d="M -72 6 L -48 -40 L -18 6 Z" fill="#b45309" {...k} />
            <path d="M -25 -5 L -52 30 L -40 48" fill="none" stroke="#a36843" strokeWidth={9} strokeLinecap="round" />
            <path d="M 0 -15 L 25 5" stroke="#84cc16" strokeWidth={12} strokeLinecap="round" />
          </g>
        </g>
      )}
    </g>
  );
};

// ─── 4. BỜ SÔNG / BỜ BIỂN CÓ THUYỀN ĐỘC MỘC (Riverbank / Coast) ───
export interface RiverbankProps {
  variant?: "river" | "coast";
  time?: PrehistoricTime;
  seed?: number;
  hasDugoutBoat?: boolean;
  x?: number;
  y?: number;
  scale?: number;
}

export const Riverbank: React.FC<RiverbankProps> = ({
  variant = "river",
  time = "ngay",
  seed = 303,
  hasDugoutBoat = true,
  x = 0,
  y = 0,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const pal = TIME_PALETTES[time];
  const boatBob = Math.sin(frame * 0.08) * 8;
  const boatAngle = Math.cos(frame * 0.07) * 2.2;

  const waterColor = variant === "river" ? (time === "chieu" ? "#c2410c" : "#0284c7") : (time === "chieu" ? "#ea580c" : "#0d9488");
  const sandGroundColor = variant === "river" ? pal.ground : (time === "dem" ? "#475569" : "#fde68a");

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Bầu trời */}
      <defs>
        <linearGradient id={`river-sky-${variant}-${time}-${seed}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="100%" stopColor={pal.skyBottom} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1920} height={1080} fill={`url(#river-sky-${variant}-${time}-${seed})`} />

      {/* Mặt trời / Mặt trăng */}
      {time === "dem" ? (
        <circle cx={1450} cy={200} r={52} fill={pal.sunMoon} />
      ) : (
        <circle cx={420} cy={240} r={72} fill={pal.sunMoon} {...kThin} stroke={pal.sunMoon} />
      )}

      {/* Dãy karst / Đảo đá vịnh Hạ Long xa xa */}
      {variant === "coast" ? (
        <g>
          {/* Các hòn đảo đá vôi nhô lên giữa biển Hạ Long */}
          <path d="M 320 620 C 350 380 480 340 540 620 Z" fill={pal.farMountain} {...kThin} />
          <path d="M 680 620 C 720 420 850 390 920 620 Z" fill={pal.midMountain} {...kThin} />
          <path d="M 1250 620 C 1300 350 1520 320 1600 620 Z" fill={pal.farMountain} {...kThin} />
        </g>
      ) : (
        <g>
          {/* Đồi đất phù sa bờ bên kia sông Hồng / Mã */}
          <path
            d="M -100 620 Q 350 480 850 590 T 1750 570 L 2050 630 L 2050 1100 L -100 1100 Z"
            fill={pal.midMountain}
            {...kThin}
          />
        </g>
      )}

      {/* Mặt nước sông / biển trải rộng từ chân trời xuống mép bờ */}
      <rect x={0} y={590} width={1920} height={490} fill={waterColor} />

      {/* Các đợt sóng nhấp nhô theo frame */}
      {Array.from({ length: 9 }, (_, i) => {
        const wx = 80 + i * 210;
        const wy = 620 + (i % 4) * 35;
        const waveMove = Math.sin(frame * 0.1 + i) * 15;
        return (
          <path
            key={i}
            d={`M ${wx + waveMove} ${wy} Q ${wx + 60 + waveMove} ${wy - 8} ${wx + 120 + waveMove} ${wy}`}
            fill="none"
            stroke={pal.waterShine}
            strokeWidth={4.5}
            strokeLinecap="round"
            opacity={0.65}
          />
        );
      })}

      {/* Bờ đất / bãi cát thoai thoải ở tiền cảnh bên trái và phía dưới */}
      <path
        d="M -50 1100 L -50 780 C 400 760 850 820 1200 890 C 1550 960 1850 920 2050 960 L 2050 1100 Z"
        fill={sandGroundColor}
        {...kThick}
      />

      {/* Rặng cỏ dại, lau sậy hoặc dừa nước ven mép bờ */}
      {variant === "river" ? (
        <g>
          {/* Bụi lau sậy ven sông */}
          {Array.from({ length: 14 }, (_, i) => {
            const rx = 100 + i * 45;
            const ry = 810 + (i % 3) * 15;
            const rSway = Math.sin(frame * 0.08 + i) * 12;
            return (
              <g key={i}>
                <line x1={rx} y1={ry} x2={rx + rSway} y2={ry - 95} stroke="#65a30d" strokeWidth={5} strokeLinecap="round" />
                {/* Bông lau trắng ngà */}
                <ellipse cx={rx + rSway} cy={ry - 105} rx={6} ry={16} fill="#fef08a" opacity={0.8} />
              </g>
            );
          })}
        </g>
      ) : (
        <g>
          {/* Đụn cát và đống vỏ sò ven biển Sa Huỳnh / Hạ Long */}
          <ellipse cx={320} cy={880} rx={90} ry={25} fill="#fef08a" opacity={0.6} />
          {/* Vài vỏ sò điệp rải rác */}
          {[180, 260, 340, 420].map((cx, i) => (
            <ellipse key={cx} cx={cx} cy={890 + (i % 2) * 10} rx={12} ry={8} fill="#ffffff" stroke={INK} strokeWidth={2.5} />
          ))}
        </g>
      )}

      {/* ── THUYỀN ĐỘC MỘC TIỀN SỬ (Prehistoric Dugout Canoe) ── */}
      {hasDugoutBoat && (
        <g transform={`translate(1220 ${820 + boatBob}) rotate(${boatAngle} 0 0)`}>
          {/* Vệt bóng nước dưới đáy thuyền */}
          <ellipse cx={0} cy={55} rx={340} ry={25} fill="#0f172a" opacity={0.35} />

          {/* Thân thuyền độc mộc khoét từ thân cây nguyên khối */}
          <path
            d="M -360 -15 C -240 65 240 65 360 -15 C 380 -30 360 -45 320 -40 C 200 -20 -200 -20 -320 -40 C -360 -45 -380 -30 -360 -15 Z"
            fill="#5a3519"
            {...kThick}
          />
          {/* Lòng thuyền khoét rỗng sẫm màu */}
          <path
            d="M -320 -35 C -200 -15 200 -15 320 -35 C 290 -22 150 -10 0 -10 C -150 -10 -290 -22 -320 -35 Z"
            fill="#3b2412"
            {...k}
          />

          {/* Mũi thuyền nhọn vát cao chạm hình mắt thuyền / mỏ chim */}
          <path d="M 340 -20 L 400 -65 L 360 -30 Z" fill="#78350f" {...k} />
          {/* Mắt thuyền khắc tròn bảo vệ người đi biển */}
          <circle cx={355} cy={-28} r={6} fill="#ffffff" stroke={INK} strokeWidth={2.5} />
          <circle cx={355} cy={-28} r={2.5} fill="#000000" />

          {/* Đuôi thuyền vát cong */}
          <path d="M -340 -20 L -390 -55 L -355 -28 Z" fill="#78350f" {...k} />

          {/* Mái chèo gỗ gác ngang mạn thuyền */}
          <line x1={-80} y1={-60} x2={160} y2={45} stroke="#b45309" strokeWidth={10} strokeLinecap="round" />
          <ellipse cx={170} cy={52} rx={22} ry={11} fill="#b45309" {...k} transform="rotate(35 170 52)" />
        </g>
      )}
    </g>
  );
};

// ─── 5. XƯỞNG ĐÚC ĐỒNG TIỀN SỬ (BronzeWorkshop) ───
export interface BronzeWorkshopProps {
  time?: PrehistoricTime;
  seed?: number;
  scale?: number;
  x?: number;
  y?: number;
}

export const BronzeWorkshop: React.FC<BronzeWorkshopProps> = ({
  time = "ngay",
  seed = 404,
  scale = 1,
  x = 0,
  y = 0,
}) => {
  const frame = useCurrentFrame();
  const pal = TIME_PALETTES[time];

  // Chuyển động bập bùng của lửa lò đúc và luồng khói nghi ngút
  const kilnGlow = Math.sin(frame * 0.3) * 15;
  const smokeY1 = (frame * 2.5) % 220;
  const smokeY2 = ((frame + 40) * 2.5) % 220;
  const smokeY3 = ((frame + 80) * 2.5) % 220;
  const smokeY4 = ((frame + 120) * 2.5) % 220;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Bầu trời */}
      <defs>
        <linearGradient id={`bronze-sky-${time}-${seed}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="100%" stopColor={pal.skyBottom} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1920} height={1080} fill={`url(#bronze-sky-${time}-${seed})`} />

      {/* Mặt trời / Mặt trăng */}
      {time === "dem" ? (
        <circle cx={1520} cy={190} r={52} fill={pal.sunMoon} />
      ) : (
        <circle cx={360} cy={220} r={70} fill={pal.sunMoon} {...kThin} stroke={pal.sunMoon} />
      )}

      {/* Đồi gò trung du đất đỏ bazan Phú Thọ / Vĩnh Phúc xa xa */}
      <path
        d="M -100 640 Q 300 490 750 610 T 1600 590 Q 1850 480 2050 640 L 2050 1100 L -100 1100 Z"
        fill={pal.midMountain}
        {...kThin}
      />

      {/* Nền đất xưởng nện chặt bằng đất sét và tro than */}
      <path
        d="M -50 1100 L -50 760 Q 500 740 1000 750 Q 1550 740 2050 760 L 2050 1100 Z"
        fill={time === "dem" ? "#1e293b" : "#78350f"}
        {...k}
      />

      {/* ── MÁI LÁN XƯỞNG ĐÚC ĐỒNG (Thatch Shed / Lean-to) ── */}
      <g>
        {/* Các cột gỗ chịu lực đỡ mái lán */}
        <line x1={220} y1={750} x2={220} y2={280} stroke="#451a03" strokeWidth={24} strokeLinecap="round" />
        <line x1={720} y1={740} x2={720} y2={220} stroke="#451a03" strokeWidth={24} strokeLinecap="round" />
        <line x1={1280} y1={740} x2={1280} y2={220} stroke="#451a03" strokeWidth={24} strokeLinecap="round" />
        <line x1={1750} y1={750} x2={1750} y2={280} stroke="#451a03" strokeWidth={24} strokeLinecap="round" />

        {/* Xà ngang gỗ */}
        <line x1={160} y1={280} x2={1800} y2={280} stroke="#5a3519" strokeWidth={20} strokeLinecap="round" />

        {/* Mái lá rơm / cỏ tranh che xưởng */}
        <path
          d="M 120 280 L 960 140 L 1840 280 L 1800 320 L 960 190 L 160 320 Z"
          fill="#d97706"
          {...kThick}
        />
      </g>

      {/* ── 1. LÒ NUNG ĐÚC ĐỒNG TRÒN BẰNG ĐẤT SÉT (Clay Kiln / Furnace) ── */}
      <g transform="translate(680 750)">
        {/* Vệt ánh sáng than đỏ rực tỏa ra mặt đất */}
        <ellipse cx={0} cy={10} rx={220} ry={60} fill="#dc2626" opacity={0.25 + kilnGlow * 0.006} />

        {/* Thân lò đất sét hình trụ vòm vững chắc */}
        <path
          d="M -160 10 L -130 -220 C -120 -310 120 -310 130 -220 L 160 10 Z"
          fill="#b45309"
          {...kThick}
        />
        {/* Đai gia cố lò bằng tre hoặc dây sắt */}
        <path d="M -140 -120 Q 0 -105 140 -120" fill="none" stroke="#78350f" strokeWidth={9} strokeLinecap="round" />
        <path d="M -132 -180 Q 0 -165 132 -180" fill="none" stroke="#78350f" strokeWidth={9} strokeLinecap="round" />

        {/* Miệng thoát khói / cửa tiếp liệu trên đỉnh lò */}
        <ellipse cx={0} cy={-280} rx={75} ry={25} fill="#451a03" {...k} />
        {/* Lớp than rực đỏ trên miệng lò */}
        <ellipse cx={0} cy={-280} rx={60} ry={18} fill="#ef4444" />

        {/* Cửa trổ dưới chân lò để thông gió và cời than */}
        <path
          d="M -55 10 C -55 -70 55 -70 55 10 Z"
          fill="#270e02"
          {...k}
        />
        {/* Ánh than hồng và dòng đồng nóng chảy le lói */}
        <path
          d={`M -38 10 C -38 ${-50 + kilnGlow} 38 ${-50 + kilnGlow} 38 10 Z`}
          fill="#f97316"
        />
        <ellipse cx={0} cy={-5} rx={22} ry={9} fill="#fef08a" />

        {/* Cặp ống bễ thụt thổi khí (Clay Tuyere / Bellows) cắm vào thân lò */}
        <g transform="translate(-140 -40)">
          <line x1={0} y1={0} x2={-110} y2={35} stroke="#d97706" strokeWidth={16} strokeLinecap="round" />
          <ellipse cx={-120} cy={40} rx={32} ry={22} fill="#78350f" {...k} />
          {/* Cần đẩy ống bễ nhấp nhô theo nhịp frame */}
          <line
            x1={-120}
            y1={40}
            x2={-170 + Math.sin(frame * 0.2) * 15}
            y2={40}
            stroke="#92400e"
            strokeWidth={9}
            strokeLinecap="round"
          />
        </g>

        {/* Làn khói cuồn cuộn bốc lên từ đỉnh lò */}
        <circle cx={-18 + Math.sin(frame * 0.09) * 25} cy={-290 - smokeY1} r={22 + smokeY1 * 0.16} fill="#64748b" opacity={0.45 - (smokeY1 / 220) * 0.4} />
        <circle cx={14 + Math.cos(frame * 0.08) * 22} cy={-290 - smokeY2} r={26 + smokeY2 * 0.16} fill="#475569" opacity={0.45 - (smokeY2 / 220) * 0.4} />
        <circle cx={-5 + Math.sin(frame * 0.12) * 28} cy={-290 - smokeY3} r={30 + smokeY3 * 0.16} fill="#334155" opacity={0.45 - (smokeY3 / 220) * 0.4} />
        <circle cx={18 + Math.cos(frame * 0.11) * 32} cy={-290 - smokeY4} r={34 + smokeY4 * 0.16} fill="#64748b" opacity={0.45 - (smokeY4 / 220) * 0.4} />
      </g>

      {/* ── 2. KHUÔN ĐÚC BẰNG ĐÁ SA THẠCH & ĐỒ NGHỀ (Two-part Sandstone Molds & Tools) ── */}
      <g transform="translate(1320 750)">
        {/* Bàn gỗ thao tác / sạp kê khuôn đúc */}
        <rect x={-220} y={-80} width={440} height={35} fill="#5a3519" {...kThick} />
        <line x1={-180} y1={-45} x2={-180} y2={10} stroke="#451a03" strokeWidth={18} strokeLinecap="round" />
        <line x1={180} y1={-45} x2={180} y2={10} stroke="#451a03" strokeWidth={18} strokeLinecap="round" />

        {/* Cặp khuôn đúc rìu xòe bằng đá sa thạch hai mang ghép đôi */}
        <g transform="translate(-110 -120)">
          {/* Mang khuôn 1 */}
          <rect x={-55} y={-45} width={110} height={85} rx={6} fill="#94a3b8" {...k} />
          {/* Lòng khuôn khắc chìm hình rìu xòe Đông Sơn */}
          <path d="M 0 -35 L 25 15 L -25 15 Z" fill="#475569" {...kThin} />
          {/* Lỗ rót đồng ở cuống khuôn */}
          <circle cx={0} cy={-38} r={6} fill="#1e293b" />
        </g>

        {/* Cặp khuôn đúc mũi giáo / lao đồng */}
        <g transform="translate(40 -120)">
          <rect x={-45} y={-55} width={90} height={105} rx={6} fill="#94a3b8" {...k} />
          <path d="M 0 -45 L 14 35 L -14 35 Z" fill="#334155" {...kThin} />
        </g>

        {/* Nồi rót đồng bằng đất nung chịu nhiệt (Crucible) */}
        <g transform="translate(160 -115)">
          <path d="M -32 -30 C -25 25 25 25 32 -30 Z" fill="#78350f" {...k} />
          {/* Môi rót */}
          <path d="M 28 -30 L 44 -35 L 30 -20 Z" fill="#78350f" {...k} />
          {/* Kim loại đồng lỏng sánh đỏ vàng bên trong */}
          <ellipse cx={0} cy={-28} rx={28} ry={10} fill="#f97316" />
          <ellipse cx={4} cy={-28} rx={16} ry={5} fill="#fef08a" />
        </g>

        {/* Kìm gắp đồng bằng kim loại gác bên bàn */}
        <line x1={-70} y1={-78} x2={-20} y2={-5} stroke="#334155" strokeWidth={8} strokeLinecap="round" />
        <line x1={-60} y1={-78} x2={-10} y2={-5} stroke="#334155" strokeWidth={8} strokeLinecap="round" />

        {/* Đe đá và búa đập xỉ bên dưới mặt đất */}
        <ellipse cx={-110} cy={12} rx={45} ry={22} fill="#64748b" {...k} />
        {/* Chiếc rìu đồng vừa đúc xong ánh xanh ngọc bóng loáng trên mặt đe */}
        <path d="M -125 0 L -95 0 L -80 18 L -140 18 Z" fill="#0d9488" {...kThin} />
      </g>
    </g>
  );
};

