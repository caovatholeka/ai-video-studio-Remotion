// Bộ bối cảnh Thời đại Hùng Vương & Nước Văn Lang (dùng chung trong kit)
// Chuẩn mực: nét vẽ INK, màu phẳng, chuyển động theo frame, chuẩn 1920x1080.
import React from "react";
import { useCurrentFrame } from "remotion";
import { INK } from "../core/palettes";

const k = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const kThin = { stroke: INK, strokeWidth: 3.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const kThick = { stroke: INK, strokeWidth: 8, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// ── 1. PHÔNG TRANH CUỘN GIẤY CỔ (PaperScrollBg) ──
export interface PaperScrollBgProps {
  tint?: "warm" | "gold" | "crimson";
  clouds?: boolean;
  seed?: number;
}

export const PaperScrollBg: React.FC<PaperScrollBgProps> = ({
  tint = "warm",
  clouds = true,
  seed = 0,
}) => {
  const frame = useCurrentFrame();
  const TINTS = {
    warm: { top: "#fef3c7", bottom: "#fde68a", cloud: "#ffffff", ink: "#78350f" },
    gold: { top: "#fef08a", bottom: "#f59e0b", cloud: "#fef3c7", ink: "#451a03" },
    crimson: { top: "#fee2e2", bottom: "#fca5a5", cloud: "#fff1f2", ink: "#7f1d1d" },
  }[tint];

  const cOffset1 = Math.sin((frame + seed * 20) * 0.02) * 35;
  const cOffset2 = Math.cos((frame + seed * 20) * 0.015) * 40;

  return (
    <g>
      <defs>
        <linearGradient id={`scroll-grad-${tint}-${seed}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={TINTS.top} />
          <stop offset="100%" stopColor={TINTS.bottom} />
        </linearGradient>
      </defs>
      {/* Nền giấy dó cổ 1920x1080 */}
      <rect x={0} y={0} width={1920} height={1080} fill={`url(#scroll-grad-${tint}-${seed})`} />

      {/* Vân mực loang viền tranh cuộn thủy mặc */}
      <rect x={25} y={25} width={1870} height={1030} rx={16} fill="none" stroke={TINTS.ink} strokeWidth={8} opacity={0.65} />
      <rect x={40} y={40} width={1840} height={1000} rx={10} fill="none" stroke={TINTS.ink} strokeWidth={3} strokeDasharray="16 12" opacity={0.45} />

      {/* Các dải mây tiên cuộn tròn phong cách tranh dân gian */}
      {clouds && (
        <g opacity={0.75}>
          {/* Mây tầng trên bên trái */}
          <g transform={`translate(${180 + cOffset1} 140)`}>
            <path
              d="M 0 0 C 30 -30 90 -30 120 0 C 150 -20 210 -10 230 20 C 260 20 280 50 260 80 C 230 110 50 110 0 70 Z"
              fill={TINTS.cloud}
              stroke={TINTS.ink}
              strokeWidth={4}
            />
            <path d="M 40 40 C 70 10 130 10 160 40" fill="none" stroke={TINTS.ink} strokeWidth={3} />
          </g>
          {/* Mây tầng trên bên phải */}
          <g transform={`translate(${1450 + cOffset2} 180)`}>
            <path
              d="M 0 0 C 40 -40 110 -30 140 10 C 180 -10 240 10 260 50 C 280 90 220 120 160 110 C 80 120 10 100 0 50 Z"
              fill={TINTS.cloud}
              stroke={TINTS.ink}
              strokeWidth={4}
            />
            <path d="M 50 50 C 90 20 150 30 180 60" fill="none" stroke={TINTS.ink} strokeWidth={3} />
          </g>
        </g>
      )}
    </g>
  );
};

// ── 2. NÚI NGHĨA LĨNH & ĐỀN HÙNG (NghiaLinhMountain) ──
export interface NghiaLinhProps {
  time?: "ngay" | "chieu" | "dem";
  hasTemple?: boolean; // có Đền Thượng trên đỉnh
  smoke?: boolean; // khói trầm hương
}

export const NghiaLinhMountain: React.FC<NghiaLinhProps> = ({
  time = "ngay",
  hasTemple = true,
  smoke = true,
}) => {
  const frame = useCurrentFrame();
  const skyPal = {
    ngay: { top: "#38bdf8", bottom: "#fef08a", mFar: "#475569", mNear: "#1e293b", ground: "#15803d" },
    chieu: { top: "#b45309", bottom: "#fed7aa", mFar: "#78350f", mNear: "#451a03", ground: "#713f12" },
    dem: { top: "#0f172a", bottom: "#1e293b", mFar: "#1e293b", mNear: "#0f172a", ground: "#1e293b" },
  }[time];

  const sm1 = (frame * 1.8) % 150;
  const sm2 = ((frame + 60) * 1.8) % 150;

  return (
    <g>
      {/* Bầu trời ngút ngàn */}
      <defs>
        <linearGradient id={`nghia-linh-sky-${time}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyPal.top} />
          <stop offset="100%" stopColor={skyPal.bottom} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1920} height={1080} fill={`url(#nghia-linh-sky-${time})`} />

      {/* ── 1. CÁC DÃY NÚI XA TRÙNG ĐIỆP ── */}
      <path
        d="M -100 750 Q 250 480 600 580 Q 950 440 1350 560 Q 1700 480 2050 720 L 2050 1100 L -100 1100 Z"
        fill={skyPal.mFar}
        opacity={0.8}
        {...kThin}
      />

      {/* ── 2. ĐỈNH NÚI NGHĨA LĨNH HÙNG VĨ Ở GIỮA KHUNG HÌNH ── */}
      <path
        d="M 220 1100 L 520 720 Q 960 360 1420 720 L 1750 1100 Z"
        fill={skyPal.mNear}
        {...kThick}
      />
      {/* Thảm rừng bách cổ thụ phủ xanh sườn núi */}
      <path
        d="M 380 1100 L 580 820 Q 960 480 1360 820 L 1580 1100 Z"
        fill={skyPal.ground}
        {...k}
      />

      {/* Rặng thông cổ thụ nhấp nhô ven sườn núi */}
      {[580, 680, 780, 880, 980, 1080, 1180, 1280].map((tx, i) => (
        <g key={i} transform={`translate(${tx} ${680 + (i % 3) * 35})`}>
          <polygon points="0,-45 -22,0 22,0" fill="#14532d" {...kThin} />
          <polygon points="0,-25 -28,25 28,25" fill="#166534" {...kThin} />
          <line x1={0} y1={25} x2={0} y2={45} stroke="#451a03" strokeWidth={6} />
        </g>
      ))}

      {/* ── 3. CÁC BẬC ĐÁ CỔ KÍNH DẪN LÊN ĐỈNH ── */}
      <path
        d="M 960 1080 L 960 520"
        fill="none"
        stroke="#94a3b8"
        strokeWidth={22}
        strokeLinecap="round"
        strokeDasharray="14 18"
      />

      {/* ── 4. ĐỀN THƯỢNG UY NGHIÊM TRÊN ĐỈNH NGHĨA LĨNH ── */}
      {hasTemple && (
        <g transform="translate(960 460)">
          {/* Nền đá tam cấp */}
          <rect x={-140} y={35} width={280} height={25} rx={4} fill="#64748b" {...k} />
          <rect x={-110} y={15} width={220} height={22} rx={4} fill="#94a3b8" {...kThin} />

          {/* Các cột gỗ lim đỏ son */}
          {[-80, -30, 30, 80].map((cx, i) => (
            <line key={i} x1={cx} y1={15} x2={cx} y2={-50} stroke="#7f1d1d" strokeWidth={14} strokeLinecap="round" />
          ))}

          {/* Gian thờ chính giữa */}
          <rect x={-70} y={-45} width={140} height={60} fill="#991b1b" {...k} />
          {/* Cửa võng son thếp vàng */}
          <rect x={-30} y={-25} width={60} height={40} fill="#fef08a" {...kThin} />
          <circle cx={0} cy={-5} r={8} fill="#78350f" />

          {/* Mái ngói mũi hài cong vút uy nghiêm */}
          <path
            d="M -160 -45 Q 0 -95 160 -45 C 175 -60 180 -85 155 -75 Q 0 -130 -155 -75 C -180 -85 -175 -60 -160 -45 Z"
            fill="#b91c1c"
            {...kThick}
          />
          {/* Đao mái uốn cong chạm rồng */}
          <path d="M -155 -75 Q -190 -105 -165 -115 Q -150 -95 -135 -80" fill="#fbbf24" {...kThin} />
          <path d="M 155 -75 Q 190 -105 165 -115 Q 150 -95 135 -80" fill="#fbbf24" {...kThin} />

          {/* Đỉnh bờ nóc lưỡng long chầu nguyệt */}
          <ellipse cx={0} cy={-110} rx={18} ry={18} fill="#fef08a" {...kThin} />

          {/* Lư hương đá nghi ngút khói trầm */}
          <g transform="translate(0 30)">
            <ellipse cx={0} cy={0} rx={25} ry={12} fill="#334155" {...kThin} />
            <path d="M -18 0 L -12 25 L 12 25 L 18 0 Z" fill="#475569" {...kThin} />
            {smoke && (
              <g>
                <circle cx={Math.sin(frame * 0.1) * 8} cy={-20 - sm1} r={8 + sm1 * 0.12} fill="#ffffff" opacity={0.6 - sm1 / 180} />
                <circle cx={Math.cos(frame * 0.08) * 10} cy={-20 - sm2} r={10 + sm2 * 0.12} fill="#f1f5f9" opacity={0.6 - sm2 / 180} />
              </g>
            )}
          </g>
        </g>
      )}
    </g>
  );
};

// ── 3. SÂN CHẦU NHÀ SÀN THỦ LĨNH PHONG CHÂU (VanLangPalace) ──
export interface VanLangPalaceProps {
  x?: number;
  y?: number;
  scale?: number;
}

export const VanLangPalace: React.FC<VanLangPalaceProps> = ({
  x = 0,
  y = 0,
  scale = 1,
}) => {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Sàn gỗ lim rộng kê cao trên cột đá */}
      <rect x={-800} y={0} width={1600} height={45} rx={8} fill="#5a3519" {...kThick} />

      {/* Các cột gỗ lim tròn chống mái cung điện */}
      {[-650, -350, 350, 650].map((cx, i) => (
        <line key={i} x1={cx} y1={0} x2={cx} y2={-520} stroke="#451a03" strokeWidth={32} strokeLinecap="round" />
      ))}

      {/* Mái nhà sàn uốn cong vút hình mũi thuyền chiến Đông Sơn */}
      <path
        d="M -900 -520 Q 0 -680 900 -520 C 950 -560 960 -600 900 -590 Q 0 -760 -900 -590 C -960 -600 -950 -560 -900 -520 Z"
        fill="#b45309"
        {...kThick}
      />

      {/* Vách nứa phên mắt cáo sau sập ngai */}
      <rect x={-280} y={-440} width={560} height={440} fill="#d97706" {...k} />
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={`v-${i}`} x1={-250 + i * 60} y1={-440} x2={-250 + i * 60} y2={0} stroke="#78350f" strokeWidth={5} />
      ))}

      {/* Sập ngai thủ lĩnh Vua Hùng bọc da hổ */}
      <g transform="translate(0 -10)">
        {/* Bục ngai */}
        <rect x={-180} y={-50} width={360} height={40} rx={6} fill="#78350f" {...k} />
        {/* Tấm da hổ trải trên ngai */}
        <path d="M -150 -50 Q 0 -65 150 -50 L 160 -15 L -160 -15 Z" fill="#d97706" {...kThin} />
        {/* Vằn da hổ */}
        {[-100, -50, 0, 50, 100].map((cx, i) => (
          <path key={i} d={`M ${cx - 15} -45 Q ${cx} -25 ${cx + 15} -45`} fill="none" stroke="#1c1917" strokeWidth={5} />
        ))}
        {/* Tựa lưng ngai đúc hình mặt trời Trống đồng */}
        <circle cx={0} cy={-130} r={55} fill="#fbbf24" stroke={INK} strokeWidth={6} />
        <circle cx={0} cy={-130} r={25} fill="#b45309" />
      </g>
    </g>
  );
};

// ── 4. KINH ĐÔ MÊ LINH (MeLinhPalace / cung-dien-me-linh) ──
// Tuân thủ KN-028: Cung điện triều đại độc lập của người Việt, kiến trúc cột gỗ lim, mái ngói vảy cá mũi thuyền, đại kỳ chim Lạc
export interface MeLinhPalaceProps {
  x?: number;
  y?: number;
  scale?: number;
  smoke?: boolean;
}

export const MeLinhPalace: React.FC<MeLinhPalaceProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  smoke = true,
}) => {
  const frame = useCurrentFrame();
  const flagSway = Math.sin(frame * 0.12) * 12;
  const sm1 = (frame * 1.5) % 120;
  const sm2 = ((frame + 45) * 1.5) % 120;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* ── BẬC THỀM ĐÁ TAM CẤP UY NGHIÊM ── */}
      <rect x={-820} y={40} width={1640} height={40} rx={4} fill="#475569" {...kThick} />
      <rect x={-760} y={15} width={1520} height={30} rx={4} fill="#64748b" {...k} />
      <rect x={-700} y={-10} width={1400} height={28} rx={4} fill="#94a3b8" {...kThin} />

      {/* Hoa văn sóng nước chạm khắc trên mặt thềm đá */}
      {[-550, -350, -150, 150, 350, 550].map((cx, i) => (
        <path key={i} d={`M ${cx - 40} 25 Q ${cx} 15 ${cx + 40} 25`} fill="none" stroke="#334155" strokeWidth={4} />
      ))}

      {/* ── SÀN ĐIỆN VÀ HÀNG CỘT GỖ LIM SẪM MÀU ── */}
      <rect x={-660} y={-35} width={1320} height={30} rx={6} fill="#3b1b0b" {...kThick} />

      {/* Chân tảng đá kê chân cột lim */}
      {[-540, -280, 280, 540].map((cx, i) => (
        <g key={`base-${i}`} transform={`translate(${cx} -35)`}>
          <rect x={-32} y={-15} width={64} height={18} rx={4} fill="#64748b" {...k} />
          <line x1={0} y1={-15} x2={0} y2={-420} stroke="#2e1005" strokeWidth={38} strokeLinecap="round" />
          <line x1={-8} y1={-15} x2={-8} y2={-420} stroke="#451a03" strokeWidth={10} strokeLinecap="round" />
        </g>
      ))}

      {/* ── VÁCH ĐIỆN VÀ SẬP NGAI VƯƠNG MÊ LINH ── */}
      {/* Vách gỗ trầm lọng then hoa */}
      <rect x={-240} y={-380} width={480} height={345} fill="#54250e" {...k} />
      {Array.from({ length: 7 }).map((_, i) => (
        <line key={`p-${i}`} x1={-210 + i * 70} y1={-380} x2={-210 + i * 70} y2={-35} stroke="#2e1005" strokeWidth={6} />
      ))}
      {/* Tấm rèm điều son thêu hoa văn Lạc Việt */}
      <rect x={-180} y={-370} width={360} height={110} rx={6} fill="#991b1b" {...kThin} />
      <path d="M -180 -260 Q 0 -240 180 -260" fill="none" stroke="#fbbf24" strokeWidth={8} strokeDasharray="14 10" />

      {/* Sập ngai Trưng Vương */}
      <g transform="translate(0 -40)">
        <rect x={-140} y={-35} width={280} height={35} rx={6} fill="#78350f" {...k} />
        <rect x={-110} y={-45} width={220} height={15} rx={4} fill="#dc2626" {...kThin} />
        {/* Lưng ngai đúc vầng mặt trời Đông Sơn */}
        <circle cx={0} cy={-110} r={50} fill="#fbbf24" stroke={INK} strokeWidth={6} />
        <circle cx={0} cy={-110} r={24} fill="#b45309" />
        {/* Hình tượng chim Lạc trên lưng ngai */}
        <path d="M -22 -110 Q 0 -130 22 -110 Q 0 -118 -22 -110 Z" fill="#fef08a" />
      </g>

      {/* ── MÁI NGÓI VẢY CÁ CONG MŨI THUYỀN HAI TẦNG ── */}
      {/* Mái tầng hạ */}
      <path
        d="M -750 -420 Q 0 -540 750 -420 C 790 -455 800 -485 750 -480 Q 0 -600 -750 -480 C -800 -485 -790 -455 -750 -420 Z"
        fill="#991b1b"
        {...kThick}
      />
      {/* Đường gờ ngói son */}
      <path d="M -730 -440 Q 0 -560 730 -440" fill="none" stroke="#d97706" strokeWidth={8} strokeDasharray="20 12" />

      {/* Mái tầng thượng uy nghiêm */}
      <path
        d="M -520 -530 Q 0 -660 520 -530 C 560 -565 570 -595 520 -590 Q 0 -720 -520 -590 C -570 -595 -560 -565 -520 -530 Z"
        fill="#b91c1c"
        {...kThick}
      />
      {/* Đao mái uốn cong chạm chim Lạc vàng */}
      <path d="M -520 -590 Q -580 -640 -540 -655 Q -510 -625 -480 -605" fill="#fbbf24" {...kThin} />
      <path d="M 520 -590 Q 580 -640 540 -655 Q 510 -625 480 -605" fill="#fbbf24" {...kThin} />

      {/* Đỉnh bờ nóc nhật huy 12 tia */}
      <ellipse cx={0} cy={-670} rx={22} ry={22} fill="#fbbf24" {...k} />
      <circle cx={0} cy={-670} r={10} fill="#b45309" />

      {/* ── HAI CÂY ĐẠI KỲ KHỞI NGHĨA CẮM HAI BÊN HIÊN ── */}
      {/* Cờ bên trái */}
      <g transform="translate(-620 -40)">
        <line x1={0} y1={0} x2={0} y2={-380} stroke="#3e1a07" strokeWidth={16} strokeLinecap="round" />
        <path d="M -12 -380 L 0 -425 L 12 -380 Z" fill="#fbbf24" {...kThin} />
        {/* Lá cờ đỏ bay sang phải */}
        <path
          d={`M 8 -370 C 50 ${-380 + flagSway} 90 ${-360 + flagSway} 140 ${-375 + flagSway}
              L 140 ${-230 + flagSway}
              C 90 ${-215 + flagSway} 50 ${-235 + flagSway} 8 -230 Z`}
          fill="#dc2626"
          {...k}
        />
        <circle cx={70} cy={-300 + flagSway} r={20} fill="#fbbf24" />
      </g>

      {/* Cờ bên phải */}
      <g transform="translate(620 -40)">
        <line x1={0} y1={0} x2={0} y2={-380} stroke="#3e1a07" strokeWidth={16} strokeLinecap="round" />
        <path d="M -12 -380 L 0 -425 L 12 -380 Z" fill="#fbbf24" {...kThin} />
        {/* Lá cờ đỏ bay sang phải */}
        <path
          d={`M 8 -370 C 50 ${-380 + flagSway} 90 ${-360 + flagSway} 140 ${-375 + flagSway}
              L 140 ${-230 + flagSway}
              C 90 ${-215 + flagSway} 50 ${-235 + flagSway} 8 -230 Z`}
          fill="#dc2626"
          {...k}
        />
        <circle cx={70} cy={-300 + flagSway} r={20} fill="#fbbf24" />
      </g>

      {/* ── ĐỈNH ĐỒNG TRẦM HƯƠNG HAI BÊN BỆ ĐÁ ── */}
      {[-380, 380].map((dx, i) => (
        <g key={`urn-${i}`} transform={`translate(${dx} 15)`}>
          <ellipse cx={0} cy={0} rx={28} ry={14} fill="#334155" {...kThin} />
          <path d="M -20 0 L -14 26 L 14 26 L 20 0 Z" fill="#475569" {...kThin} />
          {smoke && (
            <g opacity={0.65}>
              <circle cx={Math.sin(frame * 0.1 + i) * 6} cy={-15 - sm1} r={6 + sm1 * 0.1} fill="#f1f5f9" />
              <circle cx={Math.cos(frame * 0.08 + i) * 8} cy={-15 - sm2} r={8 + sm2 * 0.1} fill="#e2e8f0" />
            </g>
          )}
        </g>
      ))}
    </g>
  );
};

// ── 5. CHIẾN TRƯỜNG LÃNG BẠC (LangBacSwamp / dam-lay-lang-bac) ──
// Tuân thủ KN-028: Sa trường chiến trận đầm lầy hiểm trở, nước sình đục, lau sậy rậm rạp, bãi cọc rào sa trường, khói lửa mù mịt
export interface LangBacSwampProps {
  x?: number;
  y?: number;
  time?: "ngay" | "chieu" | "dem";
  seed?: number;
}

export const LangBacSwamp: React.FC<LangBacSwampProps> = ({
  x = 0,
  y = 0,
  time = "ngay",
  seed = 1,
}) => {
  const frame = useCurrentFrame();
  const sway = Math.sin((frame + seed * 12) * 0.08) * 10;
  const smokeSway = Math.sin((frame + seed * 7) * 0.06) * 16;

  // Bảng màu sa trường đầm lầy
  const pal = {
    ngay: { mud: "#3a3427", mudLight: "#4d4535", water: "#2e2b20", reed: "#717148", reedFlower: "#cbd5e1", fog: "#94a3b8" },
    chieu: { mud: "#42281d", mudLight: "#5a3726", water: "#331f17", reed: "#855734", reedFlower: "#fed7aa", fog: "#fdba74" },
    dem: { mud: "#1c1917", mudLight: "#292524", water: "#11100f", reed: "#334155", reedFlower: "#64748b", fog: "#1e293b" },
  }[time];

  return (
    <g transform={`translate(${x} ${y})`}>
      {/* ── MẶT NƯỚC SÌNH LẦY ĐỤC NGẦU PHÙ SA ── */}
      <rect x={-100} y={720} width={2120} height={400} fill={pal.water} />

      {/* Các vệt bùn lầy nhấp nhô phù sa */}
      <path
        d="M -100 750 Q 300 720 700 760 Q 1200 730 1600 765 Q 1850 740 2050 750 L 2050 1100 L -100 1100 Z"
        fill={pal.mud}
        opacity={0.95}
      />
      <path
        d="M -100 830 Q 400 800 900 840 Q 1400 810 2050 840 L 2050 1100 L -100 1100 Z"
        fill={pal.mudLight}
        opacity={0.85}
      />

      {/* Váng bọt sình lầy và gợn nước đục */}
      {[760, 810, 880, 950].map((wy, idx) => (
        <path
          key={`wave-${idx}`}
          d={`M -100 ${wy} Q 450 ${wy - 12 + Math.sin(frame * 0.05 + idx) * 5} 960 ${wy + 6} Q 1500 ${wy - 10} 2050 ${wy}`}
          fill="none"
          stroke={pal.mudLight}
          strokeWidth={6}
          opacity={0.6}
        />
      ))}

      {/* ── BÃI CỌC RÀO SA TRƯỜNG CẮM NGỔN NGANG ── */}
      {/* Hàng cọc xa (nhỏ hơn, mờ trong sương) */}
      {[220, 480, 820, 1150, 1420, 1750].map((cx, i) => {
        const tilt = ((i % 3) - 1) * 8;
        return (
          <g key={`stake-far-${i}`} transform={`translate(${cx} 740) rotate(${tilt})`}>
            {/* Thân cọc gỗ vạt nhọn */}
            <path d="M -8 80 L -8 0 L 0 -35 L 8 0 L 8 80 Z" fill="#2d1c10" {...kThin} />
          </g>
        );
      })}

      {/* Dây thừng chằng rào cản cọc xa */}
      <path d="M 220 760 Q 500 780 820 760 Q 1150 785 1420 760 Q 1600 780 1750 765" fill="none" stroke="#1f140a" strokeWidth={5} />

      {/* Hàng cọc gần (to lớn, uy lực sa trường) */}
      {[120, 340, 650, 980, 1280, 1600, 1860].map((cx, i) => {
        const tilt = (((i * 2) % 5) - 2) * 9;
        const h = 130 + (i % 3) * 25;
        return (
          <g key={`stake-near-${i}`} transform={`translate(${cx} 830) rotate(${tilt})`}>
            {/* Cọc vạt chéo đầu nhọn cắm vào bùn */}
            <path d={`M -14 60 L -14 0 L 0 ${-h} L 14 0 L 14 60 Z`} fill="#1e130b" {...kThick} />
            {/* Vết vạt gỗ sáng màu ở đầu cọc */}
            <path d={`M -10 -5 L 0 ${-h + 6} L 10 -5 Z`} fill="#78350f" />
          </g>
        );
      })}

      {/* Dây thừng chằng rào cọc sa trường tầng gần */}
      <path d="M 100 810 Q 340 840 650 810 Q 980 850 1280 810 Q 1600 840 1880 820" fill="none" stroke="#0f0a05" strokeWidth={7} />

      {/* ── BỤI LAU SẬY RẬM RẠP VEN BỜ VÀ GIỮA BÃI BỒI ── */}
      {[80, 260, 520, 780, 1100, 1380, 1680, 1920].map((rx, idx) => (
        <g key={`reed-clump-${idx}`} transform={`translate(${rx} 860)`}>
          {/* Các thân sậy vươn cao dạt theo gió */}
          {[-25, -12, 0, 14, 28].map((sx, si) => {
            const rh = 160 + ((idx + si) % 4) * 35;
            const bend = 25 + sway + (si % 2) * 10;
            return (
              <g key={`reed-${si}`}>
                <path
                  d={`M ${sx} 20 Q ${sx + bend * 0.4} ${-rh * 0.5} ${sx + bend} ${-rh}`}
                  fill="none"
                  stroke={pal.reed}
                  strokeWidth={6}
                  strokeLinecap="round"
                />
                {/* Bông lau trắng xám phất phơ trên ngọn sậy */}
                <ellipse
                  cx={sx + bend + 4}
                  cy={-rh - 6}
                  rx={9}
                  ry={22}
                  fill={pal.reedFlower}
                  opacity={0.85}
                  transform={`rotate(${25 + sway * 0.8} ${sx + bend + 4} ${-rh - 6})`}
                />
              </g>
            );
          })}
        </g>
      ))}

      {/* ── CỘT KHÓI LỬA CHIẾN TRẬN GÓC XA ── */}
      <g transform="translate(320 620)" opacity={0.65}>
        <path
          d={`M 0 80 Q ${-30 + smokeSway} 20 ${-10 + smokeSway} -60 Q ${25 + smokeSway} -140 ${smokeSway} -220`}
          fill="none"
          stroke="#1f2937"
          strokeWidth={45}
          strokeLinecap="round"
          opacity={0.5}
        />
        {/* Đốm lửa âm ỉ sa trường */}
        <circle cx={smokeSway * 0.4} cy={60} r={18} fill="#ea580c" opacity={0.8} />
        <circle cx={smokeSway * 0.4} cy={55} r={10} fill="#facc15" />
      </g>

      <g transform="translate(1550 640)" opacity={0.65}>
        <path
          d={`M 0 80 Q ${20 + smokeSway} 15 ${-20 + smokeSway} -70 Q ${10 + smokeSway} -150 ${smokeSway * 1.2} -240`}
          fill="none"
          stroke="#1f2937"
          strokeWidth={55}
          strokeLinecap="round"
          opacity={0.55}
        />
        <circle cx={smokeSway * 0.3} cy={65} r={22} fill="#ea580c" opacity={0.8} />
        <circle cx={smokeSway * 0.3} cy={60} r={12} fill="#facc15" />
      </g>

      {/* ── MÀN SƯƠNG MÙ DÀY ĐẶC (HAZE) LA ĐÀ TRÊN MẶT ĐẦM LẦY ── */}
      <g opacity={0.4}>
        <ellipse cx={500 + sway * 3} cy={820} rx={600} ry={70} fill={pal.fog} />
        <ellipse cx={1400 - sway * 3} cy={850} rx={650} ry={85} fill={pal.fog} />
        <ellipse cx={960 + sway * 2} cy={760} rx={800} ry={55} fill={pal.fog} />
      </g>
    </g>
  );
};

