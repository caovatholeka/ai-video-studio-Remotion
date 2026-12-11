// Bộ đạo cụ & hiện vật Thời đại Hùng Vương & Nước Văn Lang (dùng chung trong kit)
// Chuẩn mực: nét vẽ INK, màu phẳng, chuyển động theo frame, tỉ lệ chi tiết cao cho CloseUpObject.
import React from "react";
import { useCurrentFrame } from "remotion";
import { INK } from "../core/palettes";

const k = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const kThin = { stroke: INK, strokeWidth: 4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const kThick = { stroke: INK, strokeWidth: 10, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// ── 1. BỌC TRĂM TRỨNG (EggSac) ──
export interface EggSacProps {
  x?: number;
  y?: number;
  scale?: number;
  glow?: number; // 0..1 hào quang ngũ sắc
  hatched?: boolean; // đã nở hay chưa
  seed?: number;
}

export const EggSac: React.FC<EggSacProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  glow = 0.5,
  hatched = false,
  seed = 0,
}) => {
  const frame = useCurrentFrame();
  const pulse = Math.sin((frame + seed * 10) * 0.15);
  const rGlow = 140 + pulse * 18;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Vầng hào quang ngũ sắc tỏa ra xung quanh */}
      <circle cx={0} cy={0} r={rGlow * 1.5} fill="#fde047" opacity={glow * 0.25} />
      <circle cx={0} cy={0} r={rGlow * 1.2} fill="#f472b6" opacity={glow * 0.28} />
      <circle cx={0} cy={0} r={rGlow} fill="#38bdf8" opacity={glow * 0.35} />

      {/* Nôi sen đá nâng đỡ bọc trứng */}
      <g transform="translate(0 110)">
        <ellipse cx={0} cy={20} rx={160} ry={45} fill="#78350f" {...k} />
        {/* Các cánh sen ngọc đỡ dưới đáy */}
        {[-100, -50, 0, 50, 100].map((cx, i) => (
          <path
            key={i}
            d={`M ${cx - 30} 10 C ${cx - 20} -45 ${cx + 20} -45 ${cx + 30} 10 Z`}
            fill="#fbbf24"
            {...kThin}
          />
        ))}
      </g>

      {!hatched ? (
        // ── Trạng thái chưa nở: Quả bọc tròn khổng lồ lấp lánh như ngọc trai ──
        <g>
          {/* Quả bọc ngọc chính */}
          <ellipse cx={0} cy={0} rx={135} ry={115} fill="#fef3c7" {...kThick} />
          {/* Vệt sáng bóng loáng phản chiếu bề mặt ngọc */}
          <ellipse cx={-40} cy={-40} rx={55} ry={35} fill="#ffffff" opacity={0.75} />
          <ellipse cx={45} cy={35} rx={30} ry={18} fill="#fef08a" opacity={0.6} />

          {/* Các quả trứng nhỏ óng ánh ẩn hiện bên trong qua lớp màng mỏng */}
          {Array.from({ length: 18 }).map((_, i) => {
            const ang = (i * 360) / 18;
            const rad = (ang * Math.PI) / 180;
            const dist = 55 + (i % 3) * 22;
            const ex = Math.cos(rad) * dist;
            const ey = Math.sin(rad) * (dist * 0.85);
            return (
              <ellipse
                key={i}
                cx={ex}
                cy={ey}
                rx={14}
                ry={18}
                fill="#fbbf24"
                opacity={0.65 + Math.sin(frame * 0.1 + i) * 0.25}
                transform={`rotate(${ang} ${ex} ${ey})`}
              />
            );
          })}
        </g>
      ) : (
        // ── Trạng thái đã nở: Vỏ bọc tách đôi bung tỏa 100 tia sáng vàng ──
        <g>
          {/* Vỏ bọc nứt đôi dạt sang hai bên */}
          <g transform={`translate(-60 20) rotate(-25)`}>
            <path d="M 0 -80 C -60 -40 -90 40 -60 90 L 0 80 Z" fill="#fef3c7" {...k} />
          </g>
          <g transform={`translate(60 20) rotate(25)`}>
            <path d="M 0 -80 C 60 -40 90 40 60 90 L 0 80 Z" fill="#fef3c7" {...k} />
          </g>
          {/* 100 tia sáng ngũ sắc phóng ra từ tâm */}
          {Array.from({ length: 24 }).map((_, i) => {
            const ang = (i * 360) / 24;
            const rad = (ang * Math.PI) / 180;
            const x1 = Math.cos(rad) * 40;
            const y1 = Math.sin(rad) * 35;
            const x2 = Math.cos(rad) * (180 + (i % 4) * 40);
            const y2 = Math.sin(rad) * (160 + (i % 4) * 35);
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={i % 2 === 0 ? "#fef08a" : "#38bdf8"}
                strokeWidth={7}
                strokeLinecap="round"
              />
            );
          })}
          <circle cx={0} cy={0} r={45} fill="#ffffff" />
        </g>
      )}
    </g>
  );
};

// ── 2. BÁNH CHƯNG & BÁNH GIẦY (ChungGiayCakes) ──
export interface ChungGiayProps {
  x?: number;
  y?: number;
  scale?: number;
  opened?: boolean; // đã bóc lá dong chưa
  steam?: boolean; // tỏa khói thơm
}

export const ChungGiayCakes: React.FC<ChungGiayProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  opened = true,
  steam = true,
}) => {
  const frame = useCurrentFrame();
  const sY1 = (frame * 2) % 120;
  const sY2 = ((frame + 40) * 2) % 120;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Mâm bồng bằng gỗ hoặc đồng chạm hoa văn */}
      <g transform="translate(0 90)">
        <ellipse cx={0} cy={15} rx={240} ry={50} fill="#78350f" {...kThick} />
        <ellipse cx={0} cy={12} rx={225} ry={42} fill="#b45309" {...kThin} />
        {/* Chân mâm bồng cao vững chãi */}
        <path d="M -70 20 L -90 90 L 90 90 L 70 20 Z" fill="#5a3519" {...k} />
        <ellipse cx={0} cy={90} rx={110} ry={25} fill="#451a03" {...kThin} />
      </g>

      {/* ── BÁNH CHƯNG VUÔNG (Tượng trưng cho Đất) ── */}
      <g transform="translate(-105 10)">
        {opened ? (
          // Bánh đã bóc: màu xanh ngọc của lá dong ngấm hạt gạo nếp
          <g>
            <path
              d="M 0 -70 L 95 -25 L 0 25 L -95 -25 Z"
              fill="#65a30d"
              {...k}
            />
            {/* Cạnh bên chiều dày của bánh */}
            <path d="M -95 -25 L 0 25 L 0 75 L -95 25 Z" fill="#4d7c0f" {...k} />
            <path d="M 0 25 L 95 -25 L 95 25 L 0 75 Z" fill="#3f6212" {...k} />
            {/* Lớp nhân đỗ xanh và thịt ở góc bánh hé lộ */}
            <path d="M -20 -15 L 20 5 L -5 18 Z" fill="#facc15" {...kThin} />
            {/* Các lớp lá dong xanh mướt trải xòe xung quanh */}
            <path d="M -130 -10 C -150 -60 -100 -80 -80 -60 Z" fill="#4d7c0f" {...kThin} />
            <path d="M 110 -10 C 145 -50 110 -80 80 -55 Z" fill="#4d7c0f" {...kThin} />
          </g>
        ) : (
          // Bánh còn bọc lá dong buộc lạt giang
          <g>
            <path d="M 0 -70 L 95 -25 L 0 25 L -95 -25 Z" fill="#15803d" {...k} />
            <path d="M -95 -25 L 0 25 L 0 75 L -95 25 Z" fill="#166534" {...k} />
            <path d="M 0 25 L 95 -25 L 95 25 L 0 75 Z" fill="#14532d" {...k} />
            {/* Dây lạt giang màu vàng nhạt buộc chữ thập */}
            <line x1={0} y1={-70} x2={0} y2={75} stroke="#fef08a" strokeWidth={7} />
            <line x1={-95} y1={0} x2={95} y2={0} stroke="#fef08a" strokeWidth={7} />
          </g>
        )}
      </g>

      {/* ── BÁNH GIẦY TRÒN (Tượng trưng cho Trời) ── */}
      <g transform="translate(105 10)">
        {/* Bánh nếp giã mịn trắng ngần hình vòm tròn */}
        <ellipse cx={0} cy={10} rx={85} ry={48} fill="#f8fafc" {...k} />
        <ellipse cx={0} cy={-5} rx={80} ry={40} fill="#ffffff" />
        <ellipse cx={-25} cy={-12} rx={35} ry={18} fill="#f1f5f9" opacity={0.7} />
        {/* Miếng lá chuối xanh lót dưới đáy bánh giầy */}
        <ellipse cx={0} cy={22} rx={95} ry={52} fill="none" stroke="#65a30d" strokeWidth={10} />
      </g>

      {/* Làn khói thơm bốc lên nghi ngút từ cặp bánh */}
      {steam && (
        <g>
          <path
            d={`M -105 -80 Q ${-120 + Math.sin(frame * 0.1) * 15} ${-120 - sY1} ${-105 + Math.cos(frame * 0.1) * 15} ${-160 - sY1}`}
            fill="none"
            stroke="#ffffff"
            strokeWidth={8}
            strokeLinecap="round"
            opacity={0.7 - sY1 / 140}
          />
          <path
            d={`M 105 -60 Q ${90 + Math.cos(frame * 0.1) * 15} ${-100 - sY2} ${105 + Math.sin(frame * 0.1) * 15} ${-140 - sY2}`}
            fill="none"
            stroke="#ffffff"
            strokeWidth={8}
            strokeLinecap="round"
            opacity={0.7 - sY2 / 140}
          />
        </g>
      )}
    </g>
  );
};

// ── 3. THUYỀN CHIẾN ĐÔNG SƠN (DongSonWarship) ──
export interface DongSonWarshipProps {
  x?: number;
  y?: number;
  scale?: number;
  flip?: boolean;
  rowing?: boolean; // chèo thuyền
  seed?: number;
}

export const DongSonWarship: React.FC<DongSonWarshipProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  flip = false,
  rowing = true,
  seed = 0,
}) => {
  const frame = useCurrentFrame();
  const wave = Math.sin((frame + seed * 12) * 0.12) * 8;
  const oarAngle = rowing ? Math.sin((frame + seed * 8) * 0.22) * 26 : 0;

  return (
    <g transform={`translate(${x} ${y + wave}) scale(${flip ? -scale : scale} ${scale})`}>
      {/* ── 1. MẠN THUYỀN DÁNG CHIM LẠC ── */}
      {/* Thân thuyền dài thanh thoát, mũi cong vút hình đầu chim lạc */}
      <path
        d="M -480 -80 C -380 40 380 40 480 -120 C 510 -150 530 -190 550 -220 C 530 -180 500 -120 440 -60 C 350 10 -350 10 -430 -40 C -460 -60 -470 -70 -480 -80 Z"
        fill="#78350f"
        {...kThick}
      />
      {/* Dải gỗ ốp mạn thuyền chạm hoa văn chấm dải và chim lạc */}
      <path
        d="M -430 -35 Q 0 15 430 -55"
        fill="none"
        stroke="#d97706"
        strokeWidth={14}
        strokeLinecap="round"
      />
      <path
        d="M -410 -35 Q 0 15 410 -55"
        fill="none"
        stroke="#fbbf24"
        strokeWidth={5}
        strokeDasharray="18 14"
      />

      {/* Mũi thuyền hình mỏ chim lạc kiêu hãnh */}
      <path d="M 550 -220 C 570 -240 590 -230 580 -210 C 560 -180 540 -160 520 -150 Z" fill="#fbbf24" {...k} />
      <circle cx={545} cy={-200} r={6} fill={INK} />

      {/* Đuôi én phía sau vút cao */}
      <path d="M -480 -80 C -520 -130 -540 -180 -560 -210 C -540 -170 -510 -120 -470 -70 Z" fill="#b45309" {...k} />

      {/* ── 2. LẦU CHỈ HUY & TRỐNG ĐỒNG GIỮA THUYỀN ── */}
      <g transform="translate(60 -60)">
        {/* Sàn gỗ nâng cao */}
        <rect x={-55} y={-25} width={110} height={14} fill="#451a03" {...kThin} />
        {/* Cột chống lầu chỉ huy */}
        <line x1={-45} y1={-25} x2={-45} y2={-110} stroke="#451a03" strokeWidth={10} strokeLinecap="round" />
        <line x1={45} y1={-25} x2={45} y2={-110} stroke="#451a03" strokeWidth={10} strokeLinecap="round" />
        {/* Mái cong che lầu hình mui thuyền nhỏ */}
        <path d="M -75 -110 Q 0 -135 75 -110 Q 0 -120 -75 -110 Z" fill="#d97706" {...k} />

        {/* Trống đồng Đông Sơn nhỏ trên boong thuyền */}
        <g transform="translate(0 -50)">
          <path d="M -22 -15 L 22 -15 L 26 -2 Q 22 10 16 16 L 22 35 L -22 35 L -16 16 Q -22 10 -26 -2 Z" fill="#d97706" {...kThin} />
          <circle cx={0} cy={-15} r={7} fill="#fbbf24" />
        </g>
      </g>

      {/* ── 3. HÀNG MÁI CHÈO ĐỒNG LOẠT KHUA NƯỚC ── */}
      {[-320, -230, -140, -50, 160, 250, 340].map((ox, i) => (
        <g key={i} transform={`translate(${ox} -15) rotate(${oarAngle})`}>
          {/* Cán chèo gỗ dài */}
          <line x1={0} y1={-20} x2={-25} y2={120} stroke="#5a3519" strokeWidth={9} strokeLinecap="round" />
          {/* Lưỡi chèo hình lá đề cắm sâu vào nước */}
          <path d="M -25 90 L -12 145 L -38 145 Z" fill="#d97706" {...kThin} />
          {/* Bọt nước tung trắng ở đầu lưỡi chèo */}
          {rowing && (
            <ellipse
              cx={-25}
              cy={145}
              rx={18 + Math.sin(frame * 0.3 + i) * 6}
              ry={8}
              fill="#ffffff"
              opacity={0.8}
            />
          )}
        </g>
      ))}

      {/* Sóng nước cuộn bọt dưới đáy mạn thuyền */}
      <path
        d="M -490 20 Q -240 45 0 25 Q 250 45 490 -40"
        fill="none"
        stroke="#bae6fd"
        strokeWidth={12}
        strokeLinecap="round"
      />
      <circle cx={470} cy={-30} r={16} fill="#ffffff" opacity={0.75} />
      <circle cx={495} cy={-20} r={12} fill="#ffffff" opacity={0.85} />
    </g>
  );
};

// ── 4. ĐẠI KỲ KHỞI NGHĨA MÊ LINH (UprisingFlag / co-khoi-nghia) ──
export interface UprisingFlagProps {
  x?: number;
  y?: number;
  scale?: number;
  glow?: boolean;
  seed?: number;
}

export const UprisingFlag: React.FC<UprisingFlagProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  glow = false,
  seed = 0,
}) => {
  const frame = useCurrentFrame();
  const sway1 = Math.sin((frame + seed * 9) * 0.12) * 14;
  const sway2 = Math.cos((frame + seed * 9) * 0.15) * 18;
  const sway3 = Math.sin((frame + seed * 9) * 0.18) * 12;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Vầng hào quang khí phách quật cường */}
      {glow && (
        <g opacity={0.35}>
          <ellipse cx={50} cy={-40} rx={220} ry={200} fill="#f59e0b" filter="blur(20px)" />
          <ellipse cx={50} cy={-40} rx={160} ry={150} fill="#fef08a" filter="blur(10px)" />
        </g>
      )}

      {/* Bệ đá tam cấp cắm cán cờ */}
      <g transform="translate(-110 240)">
        <rect x={-45} y={15} width={90} height={20} rx={4} fill="#334155" {...k} />
        <rect x={-35} y={0} width={70} height={18} rx={3} fill="#475569" {...kThin} />
        <rect x={-20} y={-12} width={40} height={14} rx={2} fill="#64748b" {...kThin} />
      </g>

      {/* Cán cờ gỗ lim tròn chắc khỏe bịt đồng */}
      <line x1={-110} y1={-260} x2={-110} y2={240} stroke="#3e1a07" strokeWidth={18} strokeLinecap="round" />
      <line x1={-114} y1={-255} x2={-114} y2={235} stroke="#78350f" strokeWidth={5} strokeLinecap="round" />

      {/* Bịt đồng chân cột */}
      <rect x={-122} y={190} width={24} height={35} rx={3} fill="#d97706" {...kThin} />
      {/* Khâu đồng trên ngọn cán */}
      <rect x={-122} y={-265} width={24} height={20} rx={3} fill="#fbbf24" {...kThin} />

      {/* Ngọn giáo đồng Đông Sơn vút nhọn trên đỉnh cờ */}
      <path d="M -126 -265 L -110 -315 L -94 -265 Q -110 -275 -126 -265 Z" fill="#fbbf24" {...k} />
      <line x1={-110} y1={-310} x2={-110} y2={-270} stroke="#92400e" strokeWidth={4} />

      {/* Dải khuyên dây buộc cờ vào cán */}
      {[-230, -170, -110, -50, 10].map((cy, i) => (
        <g key={i}>
          <circle cx={-110} cy={cy} r={7} fill="#fbbf24" stroke={INK} strokeWidth={3} />
          <path d={`M -103 ${cy} Q -95 ${cy + 2} -88 ${cy}`} fill="none" stroke="#fef08a" strokeWidth={4} />
        </g>
      ))}

      {/* Dải tua cờ đỏ rủ từ ngọn */}
      <path
        d={`M -100 -255 C -80 -230 ${-70 + sway1} -180 ${-75 + sway2} -120`}
        fill="none"
        stroke="#dc2626"
        strokeWidth={7}
        strokeLinecap="round"
      />
      <path
        d={`M -96 -255 C -75 -225 ${-60 + sway2} -175 ${-65 + sway1} -110`}
        fill="none"
        stroke="#fbbf24"
        strokeWidth={5}
        strokeLinecap="round"
      />

      {/* LÁ ĐẠI KỲ KHỞI NGHĨA PHẤP PHỚI */}
      <g>
        {/* Nền gấm đỏ son thắm dập dờn theo gió */}
        <path
          d={`M -88 -245 C 0 ${-255 + sway1} 100 ${-235 + sway2} 210 ${-250 + sway3}
              L 210 ${25 + sway3}
              C 100 ${10 + sway2} 0 ${35 + sway1} -88 20 Z`}
          fill="#b91c1c"
          {...kThick}
        />
        {/* Lớp ánh gấm bóng */}
        <path
          d={`M -85 -240 C 0 ${-250 + sway1} 100 ${-230 + sway2} 205 ${-245 + sway3}
              L 205 ${-110 + sway3}
              C 100 ${-125 + sway2} 0 ${-105 + sway1} -85 -115 Z`}
          fill="#dc2626"
          opacity={0.85}
        />

        {/* Viền răng cưa Đông Sơn trên và dưới cờ */}
        <path
          d={`M -85 -238 C 0 ${-248 + sway1} 100 ${-228 + sway2} 205 ${-243 + sway3}`}
          fill="none"
          stroke="#fbbf24"
          strokeWidth={10}
          strokeDasharray="14 10"
        />
        <path
          d={`M -85 14 C 0 ${29 + sway1} 100 ${4 + sway2} 205 ${19 + sway3}`}
          fill="none"
          stroke="#fbbf24"
          strokeWidth={10}
          strokeDasharray="14 10"
        />

        {/* Viền ngoài cùng viền răng cưa tam giác */}
        {Array.from({ length: 6 }).map((_, i) => {
          const py = -220 + i * 40;
          return (
            <path
              key={i}
              d={`M 208 ${py + sway3} L 232 ${py + 20 + sway3} L 208 ${py + 40 + sway3} Z`}
              fill="#fbbf24"
              stroke={INK}
              strokeWidth={3}
            />
          );
        })}

        {/* BIỂU TƯỢNG TRUNG TÂM LÁ CỜ: MẶT TRỜI ĐÔNG SƠN & CHIM LẠC */}
        <g transform={`translate(${60 + (sway1 + sway2) * 0.4} ${-110 + (sway1 + sway3) * 0.4})`}>
          {/* Vầng mặt trời tỏa sáng 8 tia */}
          <circle cx={0} cy={0} r={46} fill="#fbbf24" stroke={INK} strokeWidth={5} />
          <circle cx={0} cy={0} r={28} fill="#b45309" />
          <circle cx={0} cy={0} r={12} fill="#fef08a" />
          {Array.from({ length: 8 }).map((_, i) => {
            const rad = (i * 45 * Math.PI) / 180;
            const x1 = Math.cos(rad) * 46;
            const y1 = Math.sin(rad) * 46;
            const x2 = Math.cos(rad) * 62;
            const y2 = Math.sin(rad) * 62;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fbbf24" strokeWidth={5} strokeLinecap="round" />;
          })}

          {/* Họa tiết chim Lạc vươn cánh bay cao */}
          <g transform="translate(0 2) scale(0.85)">
            {/* Thân & mỏ chim Lạc */}
            <path
              d="M -30 20 C -20 10 -5 5 15 5 C 25 5 35 15 42 12 C 48 10 52 2 55 -6 C 45 -4 35 0 25 -2 C 10 -5 -10 -5 -25 5 Z"
              fill="#fef08a"
              {...kThin}
            />
            {/* Cánh chim xòe rộng bay vút lên */}
            <path
              d="M 5 -2 C 10 -20 22 -35 38 -45 C 25 -35 15 -25 -2 -15 C -15 -25 -25 -32 -38 -36 C -28 -28 -18 -15 -8 2 Z"
              fill="#fbbf24"
              {...kThin}
            />
            {/* Đuôi xòe dài quý phái */}
            <path
              d="M -30 20 C -45 28 -58 40 -68 52 C -58 38 -45 30 -35 24 Z"
              fill="#fef08a"
              {...kThin}
            />
          </g>
        </g>

        {/* 3 dải đuôi cờ dài phấp phới ở góc ngoài */}
        <g>
          <path
            d={`M 210 ${-230 + sway3} C 260 ${-250 + sway2} 310 ${-220 + sway1} 360 ${-240 + sway2}`}
            fill="none"
            stroke="#dc2626"
            strokeWidth={14}
            strokeLinecap="round"
          />
          <path
            d={`M 210 ${-110 + sway3} C 270 ${-130 + sway1} 320 ${-90 + sway2} 370 ${-120 + sway1}`}
            fill="none"
            stroke="#fbbf24"
            strokeWidth={12}
            strokeLinecap="round"
          />
          <path
            d={`M 210 ${10 + sway3} C 260 ${-10 + sway2} 310 ${25 + sway1} 360 ${-5 + sway3}`}
            fill="none"
            stroke="#b91c1c"
            strokeWidth={14}
            strokeLinecap="round"
          />
        </g>
      </g>
    </g>
  );
};
