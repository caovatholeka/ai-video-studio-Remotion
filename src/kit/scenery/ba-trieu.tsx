// Bộ bối cảnh cho Khởi nghĩa Bà Triệu (năm 248)
// Chuẩn phong cách Remotion kit: nét vẽ INK, chuyển động theo frame, chuẩn 1920x1080
import React from "react";
import { useCurrentFrame } from "remotion";
import { INK } from "../core/palettes";
import { Clouds, Forest, Ground, Hills, Karst, Moon, Sky, SkyPreset, Stars, Sun, Tree } from "./landscape";

const k = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const kThin = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const kThick = { stroke: INK, strokeWidth: 8, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export type PlaceTime = "ngay" | "chieu" | "dem";
const SKY_PRESETS: Record<PlaceTime, SkyPreset> = { ngay: "day", chieu: "dusk", dem: "night" };

// ── 1. VÙNG NÚI NƯA HIỂM TRỞ (nui-nua) ──
// Vùng căn cứ đầu tiên của nghĩa quân Triệu Quốc Đạt và Bà Triệu
export const NuiNuaScenery: React.FC<{ time?: PlaceTime; seed?: number }> = ({ time = "ngay", seed = 1 }) => {
  const frame = useCurrentFrame();
  const mistOffset1 = Math.sin((frame + seed * 10) * 0.02) * 40;
  const mistOffset2 = Math.cos((frame + seed * 10) * 0.015) * 50;

  return (
    <g>
      {/* 1. Bầu trời */}
      <Sky preset={SKY_PRESETS[time]} horizon={820} x0={-400} x1={2320} />
      {time === "dem" ? (
        <>
          <Stars count={140} seed={`nn-st-${seed}`} maxY={650} x0={-200} x1={2120} />
          <Moon x={1580} y={170} r={65} sky="#0f2342" />
        </>
      ) : (
        <Sun x={1560} y={time === "chieu" ? 220 : 180} color={time === "chieu" ? "#fdba74" : "#fbe7b5"} r={75} />
      )}

      {/* 2. Dãy núi đá Nưa xanh sẫm xa (Karst) */}
      <Karst
        base={760}
        seed={`nn-k1-${seed}`}
        far={time === "dem" ? "#0f172a" : time === "chieu" ? "#1e293b" : "#134e4a"}
        mid={time === "dem" ? "#0b0f19" : time === "chieu" ? "#0f2342" : "#065f46"}
        x0={-200}
        x1={2120}
      />

      {/* 3. Mây mù sương bảng lảng vần vũ lưng chừng núi Nưa */}
      <g opacity={time === "dem" ? 0.35 : 0.6}>
        <path
          d={`M -200 ${520 + mistOffset1} Q 400 ${480 - mistOffset1} 1000 ${530 + mistOffset1} T 2200 ${510 + mistOffset1} L 2200 680 L -200 680 Z`}
          fill={time === "dem" ? "#1e293b" : time === "chieu" ? "#fed7aa" : "#e0f2fe"}
        />
      </g>

      {/* 4. Rặng đồi Nưa trùng điệp (Hills) */}
      <Hills
        base={800}
        seed={`nn-h-${seed}`}
        color={time === "dem" ? "#0f2342" : time === "chieu" ? "#2a3d24" : "#14532d"}
        minH={60}
        maxH={160}
        x0={-200}
        x1={2120}
      />

      {/* 5. Rừng đại ngàn Cửu Chân bao phủ triền núi */}
      <Forest
        y={820}
        kind="pine"
        count={20}
        scale={1.1}
        color={time === "dem" ? "#064e3b" : time === "chieu" ? "#166534" : "#15803d"}
        seed={`nn-f1-${seed}`}
        x0={-100}
        x1={2020}
      />

      {/* 6. Mây mù hạ tầng lượn trên ngọn cây */}
      <Clouds y={650} count={4} speed={0.2} opacity={time === "dem" ? 0.25 : 0.5} seed={`nn-cl-${seed}`} />

      {/* 7. Mặt đất lối mòn căn cứ */}
      <Ground y={880} color={time === "dem" ? "#1e293b" : time === "chieu" ? "#4a3b2c" : "#3f4a3c"} x0={-200} x1={2120} />

      {/* 8. Rừng tre và cây cổ thụ tiền cảnh hai bên đường mòn */}
      <Tree kind="bamboo" x={120} y={880} s={1.15} seed={seed + 1} />
      <Tree kind="bamboo" x={240} y={880} s={1.0} seed={seed + 2} />
      <Tree kind="round" x={1750} y={880} s={1.2} seed={seed + 3} color={time === "dem" ? "#064e3b" : "#166534"} />
      <Tree kind="bamboo" x={1860} y={880} s={1.1} seed={seed + 4} />
    </g>
  );
};

// ── 2. CĂN CỨ 7 ĐỒN LŨY BỒ ĐIỀN (bo-dien) ──
// Đại bản doanh kiên cố của nghĩa quân Bà Triệu với hệ thống chiến lũy gỗ, doanh trại và bãi tập voi chiến
export const BoDienFortressScenery: React.FC<{ time?: PlaceTime; seed?: number }> = ({ time = "ngay", seed = 2 }) => {
  const frame = useCurrentFrame();
  const flagWave = Math.sin((frame + seed * 12) * 0.2) * 10;

  return (
    <g>
      {/* 1. Bầu trời */}
      <Sky preset={SKY_PRESETS[time]} horizon={800} x0={-400} x1={2320} />
      {time === "dem" ? (
        <>
          <Stars count={120} seed={`bd-st-${seed}`} maxY={600} x0={-200} x1={2120} />
          <Moon x={420} y={180} r={65} sky="#0f2342" />
        </>
      ) : (
        <Sun x={1600} y={time === "chieu" ? 210 : 170} color={time === "chieu" ? "#fdba74" : "#fbe7b5"} r={80} />
      )}

      {/* 2. Dãy núi Cửu Chân che chắn phía sau căn cứ */}
      <Karst
        base={750}
        seed={`bd-k-${seed}`}
        far={time === "dem" ? "#0f172a" : time === "chieu" ? "#2e2a3b" : "#475569"}
        mid={time === "dem" ? "#090d16" : time === "chieu" ? "#1e1e2d" : "#334155"}
        x0={-200}
        x1={2120}
      />
      <Hills
        base={780}
        seed={`bd-h-${seed}`}
        color={time === "dem" ? "#1e293b" : time === "chieu" ? "#3f3a2c" : "#4d7a3a"}
        x0={-200}
        x1={2120}
      />

      {/* 3. Chiến lũy gỗ liên hoàn của căn cứ Bồ Điền (Hàng rào cọc gỗ + chòi canh) */}
      <g transform="translate(0 760)">
        {/* Hàng rào cọc gỗ liên hoàn */}
        {Array.from({ length: 36 }).map((_, i) => {
          const px = -100 + i * 60;
          const ph = 80 + (i % 3) * 15;
          return (
            <g key={i}>
              <polygon
                points={`${px},0 ${px + 22},-5 ${px + 11},-${ph} ${px},-${ph - 15}`}
                fill={time === "dem" ? "#292524" : "#78350f"}
                {...k}
                strokeWidth={4}
              />
            </g>
          );
        })}
        {/* Thanh giằng ngang liên kết các cọc lũy */}
        <line x1="-120" y1="-35" x2="2040" y2="-35" stroke="#451a03" strokeWidth={10} />
        <line x1="-120" y1="-35" x2="2040" y2="-35" stroke={INK} strokeWidth={3} />
      </g>

      {/* 4. Các chòi canh gỗ (Watchtowers) của đồn lũy Bồ Điền */}
      {/* Chòi canh bên trái */}
      <g transform="translate(320 620)">
        <line x1="-35" y1="160" x2="-20" y2="0" stroke="#451a03" strokeWidth={10} strokeLinecap="round" />
        <line x1="35" y1="160" x2="20" y2="0" stroke="#451a03" strokeWidth={10} strokeLinecap="round" />
        <line x1="-25" y1="100" x2="25" y2="60" stroke="#78350f" strokeWidth={6} />
        <line x1="25" y1="100" x2="-25" y2="60" stroke="#78350f" strokeWidth={6} />
        {/* Sàn chòi canh */}
        <rect x="-45" y="-15" width="90" height="20" rx="3" fill="#92400e" {...k} />
        <rect x="-40" y="-45" width="80" height="30" fill="none" stroke="#b45309" strokeWidth={5} />
        <path d="M -55 -45 L 0 -85 L 55 -45 Z" fill="#78350f" {...k} />
        {/* Cờ nghĩa quân trên chòi canh */}
        <line x1="0" y1="-85" x2="0" y2="-130" stroke="#451a03" strokeWidth={5} />
        <path d={`M 0 -130 L 40 ${-120 + flagWave} L 0 -105 Z`} fill="#dc2626" {...kThin} />
      </g>
      {/* Chòi canh bên phải */}
      <g transform="translate(1580 620)">
        <line x1="-35" y1="160" x2="-20" y2="0" stroke="#451a03" strokeWidth={10} strokeLinecap="round" />
        <line x1="35" y1="160" x2="20" y2="0" stroke="#451a03" strokeWidth={10} strokeLinecap="round" />
        <line x1="-25" y1="100" x2="25" y2="60" stroke="#78350f" strokeWidth={6} />
        <line x1="25" y1="100" x2="-25" y2="60" stroke="#78350f" strokeWidth={6} />
        <rect x="-45" y="-15" width="90" height="20" rx="3" fill="#92400e" {...k} />
        <rect x="-40" y="-45" width="80" height="30" fill="none" stroke="#b45309" strokeWidth={5} />
        <path d="M -55 -45 L 0 -85 L 55 -45 Z" fill="#78350f" {...k} />
        <line x1="0" y1="-85" x2="0" y2="-130" stroke="#451a03" strokeWidth={5} />
        <path d={`M 0 -130 L 40 ${-120 + flagWave} L 0 -105 Z`} fill="#facc15" {...kThin} />
      </g>

      {/* 5. Doanh trại lều bạt nghĩa quân Bồ Điền */}
      <g transform="translate(860 840)">
        {/* Lều chỉ huy nghĩa quân trung tâm */}
        <polygon points="-140,40 0,-110 140,40" fill={time === "dem" ? "#334155" : "#b45309"} {...k} />
        <polygon points="-110,40 0,-90 110,40" fill={time === "dem" ? "#1e293b" : "#d97706"} />
        <polygon points="-25,40 0,-20 25,40" fill="#18181b" />
        {/* Đại kỳ nghĩa quân trước lều */}
        <line x1="-80" y1="40" x2="-80" y2="-150" stroke="#451a03" strokeWidth={7} />
        <path d={`M -80 -150 C -30 ${-160 + flagWave} 10 ${-140 - flagWave} 40 ${-150 + flagWave} L 40 ${-95 + flagWave} L -80 -105 Z`} fill="#dc2626" {...k} />
      </g>
      {/* Lều phụ bên trái */}
      <g transform="translate(560 860)">
        <polygon points="-90,20 0,-70 90,20" fill={time === "dem" ? "#292524" : "#92400e"} {...k} />
        <polygon points="-18,20 0,-15 18,20" fill="#18181b" />
      </g>
      {/* Lều phụ bên phải */}
      <g transform="translate(1220 860)">
        <polygon points="-90,20 0,-70 90,20" fill={time === "dem" ? "#292524" : "#92400e"} {...k} />
        <polygon points="-18,20 0,-15 18,20" fill="#18181b" />
      </g>

      {/* 6. Mặt đất bãi tập voi chiến / thao trường đất nện */}
      <Ground y={880} color={time === "dem" ? "#1c1917" : time === "chieu" ? "#78593a" : "#9a7b56"} x0={-200} x1={2120} />
    </g>
  );
};

// ── 3. SA TRƯỜNG QUYẾT CHIẾN CỬU CHÂN (sa-truong-cuu-chan) ──
// Bình nguyên đất đỏ khói lửa mịt mù, cọc nhọn, cờ trận rách rưới đối đầu kịch liệt
export const SaTruongCuuChanScenery: React.FC<{ time?: PlaceTime; seed?: number }> = ({ time = "chieu", seed = 3 }) => {
  const frame = useCurrentFrame();
  const smokeSway1 = Math.sin((frame + seed * 8) * 0.05) * 30;
  const smokeSway2 = Math.cos((frame + seed * 12) * 0.04) * 35;
  const flameFlick = Math.sin(frame * 0.4) * 6;

  return (
    <g>
      {/* 1. Bầu trời nhuốm khói lửa chiến trận */}
      <Sky
        preset={time === "dem" ? "night" : time === "chieu" ? "dusk" : "storm"}
        top={time === "chieu" ? "#7f1d1d" : time === "dem" ? "#09090b" : "#451a03"}
        bottom={time === "chieu" ? "#f87171" : time === "dem" ? "#27272a" : "#b45309"}
        horizon={780}
        x0={-400}
        x1={2320}
      />
      {time === "dem" ? (
        <Moon x={1600} y={160} r={60} sky="#18181b" />
      ) : (
        <Sun x={1520} y={230} r={80} color={time === "chieu" ? "#ef4444" : "#f59e0b"} glow />
      )}

      {/* 2. Khói lửa chiến trận bốc lên cuồn cuộn phía chân trời */}
      <g opacity={0.65}>
        {/* Cột khói lớn 1 */}
        <g transform={`translate(${480 + smokeSway1} 620)`}>
          <circle cx="0" cy="0" r="140" fill={time === "dem" ? "#18181b" : "#451a03"} />
          <circle cx="-50" cy="-70" r="110" fill={time === "dem" ? "#27272a" : "#78350f"} />
          <circle cx="60" cy="-120" r="95" fill={time === "dem" ? "#3f3f46" : "#9a3412"} />
        </g>
        {/* Cột khói lớn 2 */}
        <g transform={`translate(${1320 + smokeSway2} 600)`}>
          <circle cx="0" cy="0" r="160" fill={time === "dem" ? "#18181b" : "#571c10"} />
          <circle cx="40" cy="-80" r="120" fill={time === "dem" ? "#27272a" : "#7c2d12"} />
          <circle cx="-50" cy="-140" r="100" fill={time === "dem" ? "#3f3f46" : "#991b1b"} />
        </g>
      </g>

      {/* 3. Đồi gò hoang tàn chiến trường xa */}
      <Hills
        base={790}
        seed={`st-h-${seed}`}
        color={time === "dem" ? "#18181b" : time === "chieu" ? "#571c10" : "#78350f"}
        minH={50}
        maxH={120}
        x0={-200}
        x1={2120}
      />

      {/* 4. Đống lửa sa trường bốc cháy nghi ngút */}
      <g transform="translate(680 820)">
        <polygon points="-40,10 0,-60 40,10" fill="#ea580c" />
        <polygon points={`-25,10 0,${-80 + flameFlick} 25,10`} fill="#facc15" />
        <polygon points={`-12,10 0,${-95 + flameFlick} 12,10`} fill="#ffffff" />
      </g>
      <g transform="translate(1420 830)">
        <polygon points="-35,10 0,-50 35,10" fill="#ea580c" />
        <polygon points={`-20,10 0,${-70 + flameFlick} 20,10`} fill="#facc15" />
      </g>

      {/* 5. Cọc gỗ cắm chéo phòng ngự chống voi/kỵ binh */}
      {[-80, 240, 520, 890, 1150, 1540, 1820].map((cx, idx) => (
        <g key={idx} transform={`translate(${cx} 850) rotate(${idx % 2 === 0 ? 32 : -28})`}>
          <polygon points="-12,40 12,40 0,-140" fill="#451a03" {...k} strokeWidth={4} />
          <polygon points="-6,-100 6,-100 0,-140" fill="#78350f" />
        </g>
      ))}

      {/* 6. Cờ trận rách rưới xiêu vẹo cắm trên sa trường */}
      {/* Cờ nghĩa quân Bà Triệu bên trái */}
      <g transform="translate(380 840) rotate(-14)">
        <line x1="0" y1="40" x2="0" y2="-180" stroke="#451a03" strokeWidth={8} />
        <path d="M 0 -180 L 110 -150 L 70 -125 L 110 -100 L 0 -80 Z" fill="#dc2626" {...k} />
        <circle cx="45" cy="-130" r="16" fill="#fbbf24" />
      </g>
      {/* Cờ quân Đông Ngô bên phải bị chém rách */}
      <g transform="translate(1620 840) rotate(18)">
        <line x1="0" y1="40" x2="0" y2="-170" stroke="#262626" strokeWidth={8} />
        <path d="M 0 -170 L -100 -145 L -65 -120 L -100 -95 L 0 -75 Z" fill="#881337" {...k} />
        <text x="-50" y="-120" fontSize="26" fontWeight="bold" fill="#facc15" textAnchor="middle" dominantBaseline="middle">
          吳
        </text>
      </g>

      {/* 7. Mặt đất bình nguyên đất đỏ Cửu Chân */}
      <Ground y={880} color={time === "dem" ? "#18181b" : time === "chieu" ? "#7f1d1d" : "#991b1b"} x0={-200} x1={2120} />
    </g>
  );
};

// ── 4. QUÂN DOANH ĐÔNG NGÔ (doanh-trai-dong-ngo) ──
// Đại bản doanh quân viễn chinh Đông Ngô của Lục Dận: lều bạt chữ Ngô, cọc nhọn, ánh đuốc đêm
export const DongNgoCampScenery: React.FC<{ time?: PlaceTime; seed?: number }> = ({ time = "dem", seed = 4 }) => {
  const frame = useCurrentFrame();
  const torchFlick = Math.sin(frame * 0.45) * 5;
  const flagWave = Math.sin((frame + seed * 9) * 0.22) * 12;

  return (
    <g>
      {/* 1. Bầu trời */}
      <Sky preset={SKY_PRESETS[time]} horizon={800} x0={-400} x1={2320} />
      {time === "dem" ? (
        <>
          <Stars count={150} seed={`dn-st-${seed}`} maxY={620} x0={-200} x1={2120} />
          <Moon x={1620} y={150} r={65} sky="#0f2342" />
        </>
      ) : (
        <Sun x={1620} y={time === "chieu" ? 220 : 170} color={time === "chieu" ? "#fdba74" : "#fbe7b5"} r={75} />
      )}

      {/* 2. Rặng đồi xa phía sau quân doanh */}
      <Hills
        base={770}
        seed={`dn-h-${seed}`}
        color={time === "dem" ? "#0f172a" : time === "chieu" ? "#2d2438" : "#475569"}
        x0={-200}
        x1={2120}
      />

      {/* 3. Hàng rào cọc gỗ nhọn bao quanh trại Đông Ngô */}
      <g transform="translate(0 770)">
        {Array.from({ length: 34 }).map((_, i) => {
          const px = -80 + i * 65;
          return (
            <polygon
              key={i}
              points={`${px},0 ${px + 24},-6 ${px + 12},-95 ${px},-80`}
              fill={time === "dem" ? "#1c1917" : "#57534e"}
              {...k}
              strokeWidth={4}
            />
          );
        })}
        <line x1="-100" y1="-30" x2="2040" y2="-30" stroke="#292524" strokeWidth={10} />
      </g>

      {/* 4. Chòi canh quân sự phương Bắc */}
      <g transform="translate(280 610)">
        <line x1="-35" y1="170" x2="-20" y2="0" stroke="#1c1917" strokeWidth={11} strokeLinecap="round" />
        <line x1="35" y1="170" x2="20" y2="0" stroke="#1c1917" strokeWidth={11} strokeLinecap="round" />
        <line x1="-25" y1="100" x2="25" y2="60" stroke="#44403c" strokeWidth={7} />
        <line x1="25" y1="100" x2="-25" y2="60" stroke="#44403c" strokeWidth={7} />
        <rect x="-50" y="-15" width="100" height="20" rx="3" fill="#292524" {...k} />
        {/* Mái chòi canh nhọn kiểu phương Bắc */}
        <polygon points="-65,-15 0,-85 65,-15" fill="#881337" {...k} />
        <line x1="0" y1="-85" x2="0" y2="-135" stroke="#1c1917" strokeWidth={6} />
        <path d={`M 0 -135 L 45 ${-125 + flagWave} L 0 -110 Z`} fill="#881337" {...kThin} />
      </g>

      {/* 5. Đại bản doanh Lục Dận: Lều trướng lớn thời Tam Quốc */}
      <g transform="translate(1000 840)">
        {/* Mái lều trướng lớn màu đỏ thẫm viền đen */}
        <polygon points="-220,40 -160,-130 160,-130 220,40" fill={time === "dem" ? "#4c0519" : "#881337"} {...kThick} />
        {/* Chóp đỉnh lều trướng */}
        <polygon points="-160,-130 0,-185 160,-130" fill={time === "dem" ? "#1c1917" : "#4c0519"} {...k} />
        {/* Viền vàng hoàng gia phương Bắc */}
        <line x1="-160" y1="-130" x2="160" y2="-130" stroke="#facc15" strokeWidth={8} />
        {/* Cửa trướng vén sang hai bên */}
        <polygon points="-40,40 0,-40 40,40" fill="#09090b" />
        <path d="M -40 40 Q -20 0 0 -40" fill="none" stroke="#facc15" strokeWidth={6} />
        <path d="M 40 40 Q 20 0 0 -40" fill="none" stroke="#facc15" strokeWidth={6} />

        {/* Đại kỳ Đông Ngô (chữ 吳) dựng trước soái trướng */}
        <g transform="translate(180 -130)">
          <line x1="0" y1="170" x2="0" y2="-130" stroke="#1c1917" strokeWidth={10} strokeLinecap="round" />
          <path d="M 0 -150 L 16 -125 L -16 -125 Z" fill="#d97706" stroke={INK} strokeWidth={3} />
          {/* Lá đại kỳ bay phần phật */}
          <g transform={`rotate(${flagWave * 0.3})`}>
            <rect x="0" y="-125" width="130" height="90" fill="#881337" {...k} />
            <rect x="5" y="-120" width="120" height="80" fill="none" stroke="#facc15" strokeWidth={4} />
            {/* Chữ Ngô (吳) bằng Hán tự vàng kim */}
            <text
              x="65"
              y="-76"
              fontSize="48"
              fontWeight="bold"
              fill="#facc15"
              textAnchor="middle"
              dominantBaseline="middle"
              fontFamily="'Microsoft YaHei', 'SimSun', serif"
            >
              吳
            </text>
          </g>
        </g>
      </g>

      {/* 6. Lều lính phụ hai bên */}
      <g transform="translate(620 860)">
        <polygon points="-110,20 0,-85 110,20" fill={time === "dem" ? "#3f3f46" : "#71717a"} {...k} />
        <polygon points="-22,20 0,-20 22,20" fill="#18181b" />
      </g>
      <g transform="translate(1480 860)">
        <polygon points="-110,20 0,-85 110,20" fill={time === "dem" ? "#3f3f46" : "#71717a"} {...k} />
        <polygon points="-22,20 0,-20 22,20" fill="#18181b" />
      </g>

      {/* 7. Các giá đuốc chiến trại thắp sáng (đặc biệt rực rỡ vào ban đêm) */}
      {[460, 800, 1260, 1720].map((tx, i) => (
        <g key={i} transform={`translate(${tx} 810)`}>
          {/* Chân giá đuốc 3 chạc gỗ */}
          <line x1="-16" y1="70" x2="0" y2="0" stroke="#292524" strokeWidth={6} />
          <line x1="16" y1="70" x2="0" y2="0" stroke="#292524" strokeWidth={6} />
          <line x1="0" y1="70" x2="0" y2="-15" stroke="#292524" strokeWidth={7} />
          {/* Bát đựng dầu đuốc sắt */}
          <path d="M -18 -15 L 18 -15 L 10 5 L -10 5 Z" fill="#1c1917" stroke={INK} strokeWidth={3} />
          {/* Ngọn lửa đuốc bập bùng */}
          <g transform={`translate(0 -15) scale(1 ${1 + torchFlick * 0.08})`}>
            {time === "dem" && <circle cx="0" cy="-25" r="50" fill="#facc15" opacity={0.25} />}
            <polygon points="-16,0 0,-45 16,0" fill="#ea580c" />
            <polygon points={`-10,0 0,${-58 + torchFlick} 10,0`} fill="#facc15" />
            <polygon points={`-5,0 0,${-68 + torchFlick} 5,0`} fill="#ffffff" />
          </g>
        </g>
      ))}

      {/* 8. Mặt đất quân doanh */}
      <Ground y={880} color={time === "dem" ? "#0f172a" : time === "chieu" ? "#44403c" : "#57534e"} x0={-200} x1={2120} />
    </g>
  );
};
