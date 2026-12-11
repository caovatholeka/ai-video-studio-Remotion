// Component: Voi Chiến Lạc Việt (War Elephant) dùng trong các đại cảnh lịch sử
// Chuẩn phong cách Remotion kit: nét vẽ INK, màu phẳng, chuyển động xác định theo useCurrentFrame()
import React from "react";
import { useCurrentFrame } from "remotion";
import { INK } from "../core/palettes";

const k = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const kThin = { stroke: INK, strokeWidth: 4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const kThick = { stroke: INK, strokeWidth: 10, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export interface WarElephantProps {
  x?: number;
  y?: number;
  scale?: number;
  flip?: boolean; // lật hướng quay mặt (mặc định quay sang phải)
  walking?: boolean; // chân bước đi nhịp nhàng
  speed?: number; // tốc độ bước (mặc định 0.18)
  trumpeting?: boolean; // vòi vươn cao gầm vang
  rider?: "trungTrac" | "trungNhi" | "haiBaTrung" | "nghiaQuan" | "none"; // tướng ngự trên bành
  banner?: boolean; // cắm đại kỳ phía sau bành voi
  dust?: boolean; // khói bụi sa trường dưới chân
  seed?: number;
}

export const WarElephant: React.FC<WarElephantProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  flip = false,
  walking = true,
  speed = 0.18,
  trumpeting = true,
  rider = "haiBaTrung",
  banner = true,
  dust = true,
  seed = 0,
}) => {
  const frame = useCurrentFrame();
  const time = frame * speed + seed * 10;

  // Nhịp bước đi và độ nhấp nhô thân voi
  const bob = walking ? Math.sin(time * 2) * 8 : 0;
  const leg1 = walking ? Math.sin(time) * 18 : 0; // chân trước phải
  const leg2 = walking ? Math.sin(time + Math.PI) * 18 : 0; // chân trước trái
  const leg3 = walking ? Math.sin(time + Math.PI * 0.8) * 16 : 0; // chân sau phải
  const leg4 = walking ? Math.sin(time - Math.PI * 0.2) * 16 : 0; // chân sau trái

  // Chuyển động đầu, tai, vòi, đuôi
  const headBob = walking ? Math.cos(time * 2) * 5 : 0;
  const earFlap = Math.sin(time * 1.5) * 8;
  const trunkSwing = trumpeting
    ? -40 + Math.sin(time * 1.8) * 15
    : 10 + Math.sin(time * 1.2) * 18;
  const tailSway = Math.sin(time * 1.4) * 22;
  const cloakWave = Math.sin(time * 2.2) * 14;
  const flagWave = Math.sin(time * 2.5) * 16;

  return (
    <g transform={`translate(${x} ${y + bob}) scale(${flip ? -scale : scale} ${scale})`}>
      {/* ── 0. BỤI CUỐN SA TRƯỜNG DƯỚI CHÂN VOI ── */}
      {dust && (
        <g opacity={0.65}>
          {[-160, -60, 40, 160].map((dx, i) => {
            const p = (frame * 0.2 + i * 2) % 6;
            const rDust = 12 + p * 8;
            const yDust = 240 - p * 6;
            const op = Math.max(0, 0.8 - p / 6);
            return (
              <circle
                key={i}
                cx={dx - 40 * (walking ? 1 : 0)}
                cy={yDust}
                r={rDust}
                fill="#fde68a"
                opacity={op}
                stroke={INK}
                strokeWidth={3}
              />
            );
          })}
        </g>
      )}

      {/* ── 1. ĐUÔI VOI (ở lớp sâu nhất) ── */}
      <g transform={`translate(-180 80) rotate(${tailSway})`}>
        <path d="M 0 0 C -25 40 -15 90 -20 130" fill="none" stroke="#475569" strokeWidth={16} strokeLinecap="round" />
        <path d="M 0 0 C -25 40 -15 90 -20 130" fill="none" stroke={INK} strokeWidth={4} />
        {/* Túm lông đuôi */}
        <path d="M -20 130 C -35 150 -10 165 -15 180 C -5 160 5 150 -15 130 Z" fill="#1e293b" stroke={INK} strokeWidth={4} />
      </g>

      {/* ── 2. HAI CHÂN PHÍA XA (Tầng sau: chân trước trái & chân sau trái) ── */}
      {/* Chân sau trái */}
      <g transform={`translate(-130 110) rotate(${leg4})`}>
        <path d="M -30 -10 L -35 120 L 25 120 L 25 -10 Z" fill="#334155" {...k} />
        {/* Móng chân */}
        <ellipse cx="-5" cy="120" rx="28" ry="10" fill="#1e293b" />
      </g>
      {/* Chân trước trái */}
      <g transform={`translate(100 110) rotate(${leg2})`}>
        <path d="M -32 -10 L -35 120 L 25 120 L 28 -10 Z" fill="#334155" {...k} />
        <ellipse cx="-5" cy="120" rx="28" ry="10" fill="#1e293b" />
      </g>

      {/* ── 3. THÂN VOI ĐỒ SỘ (Thân màu xám đá khỏe khoắn) ── */}
      <g>
        {/* Thân chính */}
        <path
          d="M -180 80 C -210 -20 -150 -80 -20 -85 C 100 -90 190 -20 190 70 C 190 120 150 140 70 145 C -40 150 -130 140 -180 80 Z"
          fill="#475569"
          {...kThick}
        />
        {/* Vệt khối sáng tối trên lưng và bụng */}
        <path
          d="M -140 -40 C -30 -65 80 -65 140 -30 C 120 20 -20 30 -140 -40 Z"
          fill="#64748b"
          opacity={0.5}
        />
        <path
          d="M -130 100 C -40 115 50 115 130 90 C 80 135 -30 140 -130 100 Z"
          fill="#334155"
          opacity={0.6}
        />
      </g>

      {/* ── 4. YÊN GẤM & BÀNH VOI CHIẾN THẾP VÀNG (HOWDAH) ── */}
      <g transform="translate(-10 -75)">
        {/* Thảm gấm đỏ viền vàng phủ lưng voi */}
        <path
          d="M -140 -5 C -80 -18 80 -18 140 -5 C 130 65 110 95 100 105 C 50 95 -50 95 -100 105 C -110 95 -130 65 -140 -5 Z"
          fill="#b91c1c"
          {...kThick}
        />
        {/* Viền thêu gấm hoa văn hoàng gia */}
        <path
          d="M -125 10 C -70 0 70 0 125 10 C 115 65 95 85 85 92 C 45 85 -45 85 -85 92 C -95 85 -115 65 -125 10 Z"
          fill="none"
          stroke="#facc15"
          strokeWidth={8}
        />
        {/* Họa tiết chim Lạc trên thảm gấm */}
        <g transform="translate(0 45) scale(0.6)">
          <circle cx={0} cy={0} r={28} fill="#fde047" stroke={INK} strokeWidth={4} />
          <path d="M -15 8 C -5 -10 15 -10 20 5 Z" fill="#b91c1c" />
        </g>
        {/* Dải tua rua vàng rủ xuống */}
        {[-80, -40, 0, 40, 80].map((tx, idx) => (
          <line
            key={idx}
            x1={tx}
            y1={98}
            x2={tx}
            y2={120}
            stroke="#facc15"
            strokeWidth={6}
            strokeLinecap="round"
          />
        ))}

        {/* THÁP BÀNH GỖ THẾP VÀNG */}
        <g transform="translate(0 -55)">
          {/* Sàn bành gỗ dày */}
          <rect x="-95" y="10" width="190" height="22" rx="4" fill="#78350f" {...k} />
          <rect x="-85" y="14" width="170" height="14" fill="#d97706" />

          {/* Lan can tháp bành chạm hoa văn Đông Sơn */}
          <path d="M -90 10 L -95 -35 L 95 -35 L 90 10 Z" fill="#b45309" {...k} />
          {/* Chấn song lan can vàng son */}
          {[-70, -40, -10, 20, 50, 75].map((cx, i) => (
            <line key={i} x1={cx} y1={10} x2={cx} y2={-30} stroke="#fde047" strokeWidth={6} strokeLinecap="round" />
          ))}
          {/* Tay vịn lan can bành */}
          <path d="M -105 -35 Q 0 -45 105 -35" fill="none" stroke="#facc15" strokeWidth={12} strokeLinecap="round" />
          <path d="M -105 -35 Q 0 -45 105 -35" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        </g>
      </g>

      {/* ── 5. CỜ LỆNH KHỞI NGHĨA CẮM PHÍA SAU BÀNH VOI ── */}
      {banner && (
        <g transform="translate(-85 -165)">
          {/* Cán cờ tre/gỗ cao vút */}
          <line x1={0} y1={120} x2={0} y2={-110} stroke="#451a03" strokeWidth={10} strokeLinecap="round" />
          {/* Ngọn giáo đồng trên đỉnh cán cờ */}
          <path d="M 0 -135 L 12 -105 L -12 -105 Z" fill="#fbbf24" stroke={INK} strokeWidth={4} />

          {/* Lá đại kỳ đỏ thắm phấp phới trong gió */}
          <g transform={`rotate(${flagWave * 0.4})`}>
            <path
              d={`M 0 -100 C 60 ${-115 + flagWave} 130 ${-85 - flagWave} 180 ${-105 + flagWave} L 180 ${-15 + flagWave} C 120 ${-35 - flagWave} 60 ${-5 + flagWave} 0 -20 Z`}
              fill="#dc2626"
              {...k}
            />
            {/* Mặt trời Đông Sơn giữa lá cờ */}
            <circle cx="85" cy={-60 + flagWave * 0.5} r="22" fill="#fbbf24" stroke={INK} strokeWidth={3} />
            <circle cx="85" cy={-60 + flagWave * 0.5} r="10" fill="#b91c1c" />
            {/* Đuôi nheo cờ */}
            <path
              d={`M 180 ${-105 + flagWave} Q 220 ${-115 - flagWave} 250 ${-95 + flagWave} L 210 ${-60 + flagWave} L 250 ${-25 - flagWave} L 180 ${-15 + flagWave} Z`}
              fill="#facc15"
              {...kThin}
            />
          </g>
        </g>
      )}

      {/* ── 6. TƯỚNG LĨNH CƯỠI TRÊN BÀNH VOI (Hai Bà Trưng oai nghiêm) ── */}
      {rider !== "none" && (
        <g transform="translate(-10 -150)">
          {/* Áo choàng đỏ bay phần phật phía sau */}
          <path
            d={`M -25 -20 C -70 ${-30 + cloakWave} -110 ${-10 - cloakWave} -145 ${15 + cloakWave} C -115 ${35 - cloakWave} -60 ${10 + cloakWave} -15 15 Z`}
            fill="#b91c1c"
            {...k}
          />

          {/* THỦ LĨNH 1: TRƯNG TRẮC (Áo hoàng kim, vung kiếm lệnh) */}
          <g transform="translate(15 0)">
            {/* Thân mình & Chiến bào Hoàng kim */}
            <path d="M -30 20 L -35 -45 L 35 -45 L 30 20 Z" fill="#eab308" {...k} />
            {/* Đai lưng đỏ son thêu ngọc */}
            <rect x="-34" y="-8" width="68" height="14" fill="#dc2626" {...kThin} />
            <circle cx="0" cy="-1" r="7" fill="#fbbf24" stroke={INK} strokeWidth={3} />

            {/* Cổ áo & Giáp hộ tâm Đông Sơn */}
            <path d="M -22 -45 L 0 -15 L 22 -45 Z" fill="#b45309" {...kThin} />
            <circle cx="0" cy="-28" r="9" fill="#fde047" stroke={INK} strokeWidth={3} />

            {/* Đầu & Khuôn mặt uy nghi kiên định */}
            <circle cx="0" cy="-68" r="22" fill="#fed7aa" {...k} />
            {/* Khăn chít đầu đỏ thắm truyền thống */}
            <path d="M -23 -82 C -5 -95 15 -95 24 -82 L 23 -66 L -23 -66 Z" fill="#dc2626" {...k} />
            <path d="M -20 -72 L -35 -50 L -25 -48 Z" fill="#b91c1c" {...kThin} /> {/* Dải khăn rủ */}

            {/* Mắt, mũi, miệng kiên nghị */}
            <ellipse cx="6" cy="-68" rx="4" ry="5" fill={INK} />
            <path d="M 2 -77 L 14 -75" stroke={INK} strokeWidth={3} strokeLinecap="round" /> {/* Lông mày */}
            <path d="M 4 -60 Q 8 -56 12 -60" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />

            {/* CÁNH TAY PHẢI VUNG THANH KIẾM ĐỒNG SÁNG LÓA */}
            <g transform="translate(18 -38) rotate(-35)">
              {/* Cánh tay áo hoàng kim */}
              <path d="M 0 0 L 45 -25 L 35 -40 L 0 -15 Z" fill="#eab308" {...k} />
              {/* Bàn tay nắm chuôi kiếm */}
              <circle cx="48" cy="-30" r="8" fill="#fed7aa" {...kThin} />
              {/* THANH KIẾM ĐỒNG ĐÔNG SƠN OAI HÙNG */}
              <g transform="translate(52 -34) rotate(-50)">
                {/* Chuôi kiếm đồng */}
                <line x1="0" y1="18" x2="0" y2="-12" stroke="#78350f" strokeWidth={8} strokeLinecap="round" />
                <rect x="-14" y="-12" width="28" height="6" rx="2" fill="#d97706" {...kThin} />
                <circle cx="0" cy="18" r="7" fill="#fbbf24" stroke={INK} strokeWidth={3} />
                {/* Lưỡi kiếm bản rộng sáng chói */}
                <path d="M -10 -12 L -7 -105 L 0 -125 L 7 -105 L 10 -12 Z" fill="#fde047" {...k} />
                <line x1="0" y1="-12" x2="0" y2="-115" stroke="#ffffff" strokeWidth={3} strokeLinecap="round" />
                {/* Tia sáng lóe lên ở mũi kiếm */}
                <circle cx="0" cy="-125" r="10" fill="#ffffff" opacity={0.8} />
              </g>
            </g>
          </g>

          {/* THỦ LĨNH 2: TRƯNG NHỊ (Sát cánh bên chị, chiến bào đỏ son) */}
          {(rider === "haiBaTrung" || rider === "trungNhi") && (
            <g transform="translate(-25 5)">
              {/* Chiến bào đỏ son viền bạc */}
              <path d="M -24 15 L -28 -38 L 28 -38 L 24 15 Z" fill="#b91c1c" {...k} />
              <rect x="-27" y="-6" width="54" height="10" fill="#94a3b8" {...kThin} />
              {/* Đầu Trưng Nhị */}
              <circle cx="0" cy="-56" r="18" fill="#fed7aa" {...k} />
              {/* Khăn chít đầu đỏ */}
              <path d="M -19 -68 C -5 -78 12 -78 19 -68 L 18 -55 L -19 -55 Z" fill="#991b1b" {...k} />
              <ellipse cx="5" cy="-56" rx="3.5" ry="4" fill={INK} />
              {/* Tay cầm ngọn giáo hoặc cương ngựa */}
              <path d="M 10 -25 L 35 -10" stroke="#b91c1c" strokeWidth={10} strokeLinecap="round" />
            </g>
          )}
        </g>
      )}

      {/* ── 7. ĐẦU VOI, TAI, VÒI VÀ NGÀ (Tầng trước mặt) ── */}
      <g transform={`translate(160 30) translate(0 ${headBob})`}>
        {/* TAI VOI TO XÒE RỘNG (vẫy theo nhịp) */}
        <g transform={`translate(-35 -40) rotate(${earFlap})`}>
          <path
            d="M 0 0 C -60 -45 -110 30 -70 95 C -45 130 5 110 20 60 Z"
            fill="#475569"
            {...kThick}
          />
          {/* Lòng tai hồng nhạt */}
          <path
            d="M -15 15 C -55 -20 -90 35 -60 80 C -40 105 -5 85 5 45 Z"
            fill="#64748b"
            opacity={0.65}
          />
        </g>

        {/* ĐẦU VOI OAI VỆ */}
        <path
          d="M -50 -70 C 20 -95 90 -60 95 10 C 95 60 65 95 20 95 C -30 95 -60 40 -60 -20 Z"
          fill="#475569"
          {...kThick}
        />

        {/* GIÁP TRÁN ĐỒNG ĐÔNG SƠN CHO VOI CHIẾN */}
        <g transform="translate(25 -40)">
          <path d="M -25 -20 L 25 -20 L 15 25 L -15 25 Z" fill="#d97706" {...k} />
          <circle cx="0" cy="2" r="12" fill="#facc15" stroke={INK} strokeWidth={3} />
          <line x1="-20" y1="-20" x2="-20" y2="20" stroke="#facc15" strokeWidth={4} />
          <line x1="20" y1="-20" x2="20" y2="20" stroke="#facc15" strokeWidth={4} />
        </g>

        {/* MẮT VOI QUẮC SÁNG QUẢ CẢM */}
        <g transform="translate(42 -22)">
          <ellipse cx="0" cy="0" rx="9" ry="7" fill="#ffffff" stroke={INK} strokeWidth={3} />
          <ellipse cx="2" cy="0" rx="5" ry="5" fill="#1e293b" />
          <circle cx="4" cy="-2" r="2" fill="#ffffff" />
          {/* Nếp nhăn mí mắt */}
          <path d="M -11 -7 Q 0 -13 11 -7" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
        </g>

        {/* CẶP NGÀ VOI DÀI SẮC NHỌN BỌC ĐỒNG CHIẾN TRẬN */}
        {/* Ngà phía xa */}
        <path
          d="M 50 40 C 95 50 145 20 170 -35 C 150 15 105 35 60 25 Z"
          fill="#fef08a"
          {...k}
        />
        {/* Chóp bọc đồng ngà xa */}
        <path d="M 140 -5 L 170 -35 L 150 10 Z" fill="#d97706" {...kThin} />

        {/* Ngà phía gần (to hơn và oai phong hơn) */}
        <path
          d="M 40 55 C 95 70 165 40 195 -25 C 165 35 110 55 50 40 Z"
          fill="#fef9c3"
          {...kThick}
        />
        {/* Chóp nhọn bọc đồng sát khí ngà gần */}
        <path d="M 160 5 L 195 -25 L 170 20 Z" fill="#b45309" {...k} />
        {/* Vệt bóng sáng trên ngà */}
        <path d="M 75 56 C 115 56 145 35 160 10" fill="none" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" />

        {/* VÒI VOI CUỘN SÓNG VƯƠN CAO GẦM THẤU TRỜI XANH */}
        <g transform={`translate(75 55) rotate(${trunkSwing})`}>
          {/* Thân vòi chính */}
          <path
            d="M -15 -10 C 20 20 30 75 10 120 C -10 160 -45 180 -70 170 C -90 160 -85 130 -60 135 C -40 140 -20 125 -10 95 C 5 60 0 20 -25 5 Z"
            fill="#475569"
            {...kThick}
          />
          {/* Nếp nhăn khớp vòi */}
          {[30, 60, 90, 120].map((ly, idx) => (
            <line
              key={idx}
              x1={idx % 2 === 0 ? -12 : -5}
              y1={ly}
              x2={idx % 2 === 0 ? 12 : 18}
              y2={ly + 4}
              stroke="#334155"
              strokeWidth={4}
              strokeLinecap="round"
            />
          ))}
          {/* Lỗ mũi vòi */}
          <circle cx="-68" cy="165" r="6" fill="#1e293b" />
        </g>
      </g>

      {/* ── 8. HAI CHÂN PHÍA GẦN (Chân trước phải & Chân sau phải) ── */}
      {/* Chân sau phải */}
      <g transform={`translate(-85 110) rotate(${leg3})`}>
        <path d="M -35 -10 L -40 135 L 30 135 L 30 -10 Z" fill="#475569" {...kThick} />
        {/* 3 móng tròn bọc kim loại */}
        {[-25, -5, 15].map((mx, idx) => (
          <ellipse key={idx} cx={mx} cy="135" rx="9" ry="6" fill="#facc15" stroke={INK} strokeWidth={3} />
        ))}
      </g>
      {/* Chân trước phải */}
      <g transform={`translate(145 110) rotate(${leg1})`}>
        <path d="M -35 -10 L -40 135 L 32 135 L 32 -10 Z" fill="#475569" {...kThick} />
        {[-25, -5, 15].map((mx, idx) => (
          <ellipse key={idx} cx={mx} cy="135" rx="9" ry="6" fill="#facc15" stroke={INK} strokeWidth={3} />
        ))}
      </g>
    </g>
  );
};
