// Các hiện vật và đạo cụ đặc trưng của Khởi nghĩa Bà Triệu (năm 248)
// Chuẩn phong cách Remotion kit: nét vẽ INK, chuyển động theo frame, không random thời gian thực
import React from "react";
import { useCurrentFrame } from "remotion";
import { INK } from "../core/palettes";

const k = { stroke: INK, strokeWidth: 6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const kThin = { stroke: INK, strokeWidth: 3.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const kThick = { stroke: INK, strokeWidth: 9, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// ── 1. VOI CHIẾN MỘT NGÀ (BẠCH TƯỢNG BÀ TRIỆU) ──
// Box chuẩn: [-280, -250, 560, 480]
export const WhiteWarElephant: React.FC<{ glow?: boolean }> = ({ glow = true }) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame * 0.08) * 6;
  const earFlap = Math.sin(frame * 0.1) * 8;
  const flagWave = Math.sin(frame * 0.15) * 12;

  return (
    <g transform="translate(0 20)">
      {/* Hào quang linh thiêng bao quanh voi trắng */}
      {glow && (
        <g opacity={0.35 + 0.15 * Math.sin(frame * 0.08)}>
          <circle cx={-10} cy={-20} r={230} fill="#fef08a" />
          <circle cx={-10} cy={-20} r={260} fill="#fde047" opacity={0.3} />
        </g>
      )}

      {/* Đuôi voi */}
      <g transform={`translate(-180 80) rotate(${sway * 1.5})`}>
        <path d="M 0 0 C -25 35 -15 80 -20 120" fill="none" stroke="#94a3b8" strokeWidth={16} strokeLinecap="round" />
        <path d="M 0 0 C -25 35 -15 80 -20 120" fill="none" stroke={INK} strokeWidth={4} />
        <path d="M -20 120 C -35 140 -10 155 -15 170 C -5 150 5 140 -15 120 Z" fill="#64748b" stroke={INK} strokeWidth={4} />
      </g>

      {/* Chân sau bên trái (xa) */}
      <g transform="translate(-130 110)">
        <path d="M -30 -10 L -35 120 L 25 120 L 25 -10 Z" fill="#cbd5e1" {...k} />
        <ellipse cx="-5" cy="120" rx="26" ry="10" fill="#64748b" />
      </g>
      {/* Chân trước bên trái (xa) */}
      <g transform="translate(100 110)">
        <path d="M -32 -10 L -35 120 L 25 120 L 28 -10 Z" fill="#cbd5e1" {...k} />
        <ellipse cx="-5" cy="120" rx="26" ry="10" fill="#64748b" />
      </g>

      {/* Thân bạch tượng trắng muốt uy dũng */}
      <g>
        <path
          d="M -180 80 C -210 -20 -150 -80 -20 -85 C 100 -90 190 -20 190 70 C 190 120 150 140 70 145 C -40 150 -130 140 -180 80 Z"
          fill="#f8fafc"
          {...kThick}
        />
        {/* Bóng khối sáng trên lưng và cơ bắp bạch tượng */}
        <path
          d="M -140 -40 C -30 -65 80 -65 140 -30 C 120 20 -20 30 -140 -40 Z"
          fill="#ffffff"
          opacity={0.8}
        />
        <path
          d="M -130 100 C -40 115 50 115 130 90 C 80 135 -30 140 -130 100 Z"
          fill="#cbd5e1"
          opacity={0.6}
        />
      </g>

      {/* Bành voi chiến thếp vàng (Howdah) của Bà Triệu */}
      <g transform="translate(-10 -75)">
        {/* Thảm gấm đỏ viền vàng hoàng gia phủ lưng */}
        <path
          d="M -135 -5 C -75 -18 75 -18 135 -5 C 125 65 105 95 95 105 C 45 95 -45 95 -95 105 C -105 95 -125 65 -135 -5 Z"
          fill="#b91c1c"
          {...kThick}
        />
        {/* Viền thêu gấm hoa văn hoàng gia */}
        <path
          d="M -120 10 C -65 0 65 0 120 10 C 110 65 90 85 80 92 C 40 85 -40 85 -80 92 C -90 85 -110 65 -120 10 Z"
          fill="none"
          stroke="#facc15"
          strokeWidth={8}
        />
        {/* Họa tiết mặt trời và chim Lạc Đông Sơn trên thảm bành */}
        <g transform="translate(0 45) scale(0.65)">
          <circle cx={0} cy={0} r={28} fill="#fde047" stroke={INK} strokeWidth={4} />
          <path d="M -16 6 C -6 -12 14 -12 20 6 Z" fill="#b91c1c" />
        </g>
        {/* Dải tua rua vàng óng ánh rủ xuống */}
        {[-75, -35, 0, 35, 75].map((tx, idx) => (
          <line key={idx} x1={tx} y1={98} x2={tx} y2={122} stroke="#facc15" strokeWidth={6} strokeLinecap="round" />
        ))}

        {/* Khung tháp bành gỗ thếp vàng lộng lẫy */}
        <g transform="translate(0 -55)">
          <rect x="-95" y="10" width="190" height="22" rx="4" fill="#78350f" {...k} />
          <rect x="-85" y="14" width="170" height="14" fill="#e6b800" />
          <path d="M -90 10 L -95 -35 L 95 -35 L 90 10 Z" fill="#b45309" {...k} />
          {[-70, -42, -14, 14, 42, 70].map((cx, i) => (
            <line key={i} x1={cx} y1={10} x2={cx} y2={-30} stroke="#fde047" strokeWidth={6} strokeLinecap="round" />
          ))}
          <path d="M -105 -35 Q 0 -45 105 -35" fill="none" stroke="#facc15" strokeWidth={12} strokeLinecap="round" />
          <path d="M -105 -35 Q 0 -45 105 -35" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        </g>
      </g>

      {/* Cờ lệnh khởi nghĩa cắm sau bành voi */}
      <g transform="translate(-85 -165)">
        <line x1={0} y1={120} x2={0} y2={-100} stroke="#451a03" strokeWidth={10} strokeLinecap="round" />
        <path d="M 0 -125 L 12 -95 L -12 -95 Z" fill="#fbbf24" stroke={INK} strokeWidth={4} />
        <g transform={`rotate(${flagWave * 0.3})`}>
          <path
            d={`M 0 -95 C 60 ${-110 + flagWave} 120 ${-80 - flagWave} 170 ${-95 + flagWave} L 170 ${-15 + flagWave} C 110 ${-35 - flagWave} 60 ${-5 + flagWave} 0 -15 Z`}
            fill="#dc2626"
            {...k}
          />
          <circle cx="80" cy={-55 + flagWave * 0.5} r="22" fill="#fbbf24" stroke={INK} strokeWidth={3} />
          <circle cx="80" cy={-55 + flagWave * 0.5} r="10" fill="#b91c1c" />
          <path
            d={`M 170 ${-95 + flagWave} Q 200 ${-105 - flagWave} 230 ${-85 + flagWave} L 195 ${-55 + flagWave} L 230 ${-25 - flagWave} L 170 ${-15 + flagWave} Z`}
            fill="#facc15"
            {...kThin}
          />
        </g>
      </g>

      {/* Đầu bạch tượng & Giáp trụ đồng */}
      <g transform="translate(160 30)">
        {/* Tai voi trắng */}
        <g transform={`translate(-35 -40) rotate(${earFlap})`}>
          <path
            d="M 0 0 C -60 -45 -110 30 -70 95 C -45 130 5 110 20 60 Z"
            fill="#f1f5f9"
            {...kThick}
          />
          <path
            d="M -15 15 C -55 -20 -90 35 -60 80 C -40 105 -5 85 5 45 Z"
            fill="#e2e8f0"
            opacity={0.7}
          />
        </g>

        {/* Khối đầu voi */}
        <path
          d="M -50 -70 C 20 -95 90 -60 95 10 C 95 60 65 95 20 95 C -30 95 -60 40 -60 -20 Z"
          fill="#f8fafc"
          {...kThick}
        />

        {/* Giáp trán hộ đầu mạ vàng hoa văn mặt trời */}
        <g transform="translate(25 -40)">
          <path d="M -25 -20 L 25 -20 L 15 25 L -15 25 Z" fill="#d97706" {...k} />
          <circle cx="0" cy="2" r="12" fill="#facc15" stroke={INK} strokeWidth={3} />
          <line x1="-20" y1="-20" x2="-20" y2="20" stroke="#facc15" strokeWidth={4} />
          <line x1="20" y1="-20" x2="20" y2="20" stroke="#facc15" strokeWidth={4} />
        </g>

        {/* Mắt voi quắc sáng oai phong */}
        <g transform="translate(42 -22)">
          <ellipse cx="0" cy="0" rx="9" ry="7" fill="#ffffff" stroke={INK} strokeWidth={3} />
          <ellipse cx="2" cy="0" rx="5" ry="5" fill="#1e293b" />
          <circle cx="4" cy="-2" r="2" fill="#ffffff" />
          <path d="M -11 -7 Q 0 -13 11 -7" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
        </g>

        {/* ĐÚNG MỘT NGÀ DUY NHẤT (BẠCH NGÀ VƯƠNG GIẢ) VƯƠN DÀI OAI DŨNG */}
        <g transform="translate(45 52)">
          {/* Ngà trắng muốt vươn dài cong vút */}
          <path
            d="M 0 0 C 60 20 140 -10 180 -80 C 145 -20 80 5 0 -10 Z"
            fill="#fffbeb"
            {...kThick}
          />
          {/* Chóp nhọn bọc đồng thếp vàng sắc bén */}
          <path d="M 145 -50 L 180 -80 L 155 -25 Z" fill="#d97706" {...k} />
          {/* Vạch hoa văn đồng đai ngà */}
          <path d="M 40 4 L 45 -7" stroke="#b45309" strokeWidth={7} strokeLinecap="round" />
          {/* Sống ngà phản chiếu ánh sáng trắng chói */}
          <path d="M 35 3 C 85 2 130 -25 150 -55" fill="none" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" />
        </g>

        {/* Vòi voi cuộn sóng vươn cao */}
        <g transform="translate(75 55) rotate(-30)">
          <path
            d="M -15 -10 C 20 20 30 75 10 120 C -10 160 -45 180 -70 170 C -90 160 -85 130 -60 135 C -40 140 -20 125 -10 95 C 5 60 0 20 -25 5 Z"
            fill="#f8fafc"
            {...kThick}
          />
          {[30, 60, 90, 120].map((ly, idx) => (
            <line key={idx} x1={idx % 2 === 0 ? -12 : -5} y1={ly} x2={idx % 2 === 0 ? 12 : 18} y2={ly + 4} stroke="#cbd5e1" strokeWidth={4} strokeLinecap="round" />
          ))}
          <circle cx="-68" cy="165" r="6" fill="#64748b" />
        </g>
      </g>

      {/* Hai chân trước và sau phía gần */}
      <g transform="translate(-85 110)">
        <path d="M -35 -10 L -40 135 L 30 135 L 30 -10 Z" fill="#f8fafc" {...kThick} />
        {[-25, -5, 15].map((mx, idx) => (
          <ellipse key={idx} cx={mx} cy="135" rx="9" ry="6" fill="#facc15" stroke={INK} strokeWidth={3} />
        ))}
      </g>
      <g transform="translate(145 110)">
        <path d="M -35 -10 L -40 135 L 32 135 L 32 -10 Z" fill="#f8fafc" {...kThick} />
        {[-25, -5, 15].map((mx, idx) => (
          <ellipse key={idx} cx={mx} cy="135" rx="9" ry="6" fill="#facc15" stroke={INK} strokeWidth={3} />
        ))}
      </g>
    </g>
  );
};

// ── 2. GUỐC NGÀ VÀ TRÂM VÀNG (DẤU ẤN NHẬN DIỆN BÀ TRIỆU) ──
// Box chuẩn: [-240, -180, 480, 360]
export const IvoryClogsAndHairpin: React.FC<{ glow?: boolean }> = ({ glow = true }) => {
  const frame = useCurrentFrame();
  const sparkle = Math.sin(frame * 0.12) * 0.3 + 0.7;

  return (
    <g transform="translate(0 15)">
      {/* Vầng sáng vàng kim linh thiêng */}
      {glow && (
        <g opacity={0.3 * sparkle}>
          <ellipse cx="0" cy="10" rx="220" ry="140" fill="#fef08a" />
          <ellipse cx="0" cy="-60" rx="160" ry="90" fill="#fde047" opacity={0.25} />
        </g>
      )}

      {/* ── ĐÔI GUỐC NGÀ VOI CHẠM KHẮC TINH XẢO ── */}
      {/* Chiếc guốc bên trái (hơi chếch sau) */}
      <g transform="translate(-90 40) rotate(-8)">
        {/* Mấu guốc sau */}
        <path d="M -75 25 L -80 65 L -45 65 L -50 25 Z" fill="#f8fafc" {...k} />
        <rect x="-80" y="60" width="35" height="8" rx="2" fill="#d97706" />
        {/* Mấu guốc trước */}
        <path d="M 45 25 L 40 65 L 75 65 L 70 25 Z" fill="#f8fafc" {...k} />
        <rect x="40" y="60" width="35" height="8" rx="2" fill="#d97706" />
        {/* Thân guốc ngà voi uốn lượn duyên dáng */}
        <path
          d="M -95 10 C -95 -5 -60 -15 0 -15 C 60 -15 95 -5 105 10 C 105 25 70 25 0 25 C -70 25 -95 25 -95 10 Z"
          fill="#fffdfa"
          {...k}
        />
        {/* Lòng guốc ngà voi bóng loáng */}
        <path
          d="M -85 8 C -85 -3 -50 -10 0 -10 C 50 -10 85 -3 92 8 C 85 18 50 20 0 20 C -50 20 -85 18 -85 8 Z"
          fill="#fef9c3"
          opacity={0.65}
        />
        {/* Quai guốc bằng gấm đỏ son thêu hoa văn kim tuyến */}
        <path
          d="M -15 15 C -25 -25 25 -25 15 15"
          fill="none"
          stroke="#dc2626"
          strokeWidth={18}
          strokeLinecap="round"
        />
        <path
          d="M -15 15 C -25 -25 25 -25 15 15"
          fill="none"
          stroke="#fde047"
          strokeWidth={5}
          strokeDasharray="6 4"
        />
      </g>

      {/* Chiếc guốc bên phải (ở phía trước, rõ nét hơn) */}
      <g transform="translate(60 65) rotate(6)">
        {/* Mấu guốc sau */}
        <path d="M -75 25 L -80 65 L -45 65 L -50 25 Z" fill="#ffffff" {...k} />
        <rect x="-80" y="60" width="35" height="8" rx="2" fill="#d97706" />
        {/* Mấu guốc trước */}
        <path d="M 45 25 L 40 65 L 75 65 L 70 25 Z" fill="#ffffff" {...k} />
        <rect x="40" y="60" width="35" height="8" rx="2" fill="#d97706" />
        {/* Thân guốc ngà voi trắng muốt */}
        <path
          d="M -95 10 C -95 -5 -60 -15 0 -15 C 60 -15 95 -5 105 10 C 105 25 70 25 0 25 C -70 25 -95 25 -95 10 Z"
          fill="#ffffff"
          {...kThick}
        />
        {/* Hoa văn chạm khắc nổi vân mây sóng nước trên thân guốc */}
        <path
          d="M -70 12 Q -45 5 -20 12 Q 5 18 30 12 Q 55 5 80 12"
          fill="none"
          stroke="#facc15"
          strokeWidth={4}
          strokeLinecap="round"
        />
        <path
          d="M -85 8 C -85 -3 -50 -10 0 -10 C 50 -10 85 -3 92 8 C 85 18 50 20 0 20 C -50 20 -85 18 -85 8 Z"
          fill="#fef08a"
          opacity={0.7}
        />
        {/* Quai guốc bằng gấm lụa đỏ son đính ngọc */}
        <path
          d="M -15 15 C -25 -28 25 -28 15 15"
          fill="none"
          stroke="#b91c1c"
          strokeWidth={20}
          strokeLinecap="round"
        />
        <path
          d="M -15 15 C -25 -28 25 -28 15 15"
          fill="none"
          stroke="#fde047"
          strokeWidth={6}
          strokeDasharray="6 4"
        />
        <circle cx={0} cy={-22} r={7} fill="#10b981" stroke={INK} strokeWidth={2.5} />
      </g>

      {/* ── CHIẾC TRÂM VÀNG BÀ TRIỆU (ĐẶT CHÉO TRÊN NỀN GUỐC) ── */}
      <g transform="translate(-10 -65) rotate(-22)">
        {/* Thân trâm vàng thon dài sáng chói */}
        <path
          d="M -150 0 L 110 -6 L 145 -1 L 110 4 L -150 0 Z"
          fill="#e6b800"
          {...k}
        />
        <line x1="-140" y1="0" x2="105" y2="0" stroke="#ffffff" strokeWidth={3} strokeLinecap="round" />

        {/* Chuôi trâm chạm phượng hoàng / hoa văn Đông Sơn tinh xảo */}
        <g transform="translate(-145 0)">
          {/* Cụm hoa sen vàng cách điệu */}
          <path
            d="M 0 -22 C -25 -40 -45 -15 -25 0 C -45 15 -25 40 0 22 C -10 10 -10 -10 0 -22 Z"
            fill="#fbbf24"
            {...k}
          />
          <circle cx="-16" cy="0" r={15} fill="#f59e0b" stroke={INK} strokeWidth={3} />
          {/* Viên ngọc bích xanh ngọc bảo nạm tâm trâm */}
          <circle cx="-16" cy="0" r={9} fill="#10b981" stroke="#047857" strokeWidth={2} />
          <circle cx="-14" cy="-3" r={3} fill="#ffffff" />

          {/* Dải tua ngọc vàng rủ xuống lung linh */}
          <g transform="translate(-25 15)">
            <line x1="0" y1="0" x2="-8" y2="35" stroke="#b45309" strokeWidth={3} />
            <circle cx="-2" cy="12" r={5} fill="#fbbf24" stroke={INK} strokeWidth={2} />
            <circle cx="-5" cy="24" r={5} fill="#f59e0b" stroke={INK} strokeWidth={2} />
            <circle cx="-8" cy="35" r={7} fill="#dc2626" stroke={INK} strokeWidth={2} />
          </g>
        </g>

        {/* Ánh sao lấp lánh ở đầu trâm */}
        <g transform="translate(145 -1) scale(0.8)">
          <line x1="-15" y1="0" x2="15" y2="0" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" />
          <line x1="0" y1="-15" x2="0" y2="15" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" />
          <circle cx={0} cy={0} r={4} fill="#ffffff" />
        </g>
      </g>
    </g>
  );
};

// ── 3. BẢO KIẾM CỔ ĐÔNG NGÔ (THỜI TAM QUỐC) ──
// Box chuẩn: [-280, -160, 560, 320]
export const AncientEasternWuSword: React.FC<{ glow?: boolean }> = ({ glow = true }) => {
  const frame = useCurrentFrame();
  const gleam = Math.sin(frame * 0.1) * 20;

  return (
    <g transform="translate(0 10)">
      {/* Vầng hào quang kim loại lạnh lẽo */}
      {glow && (
        <ellipse cx="0" cy="0" rx="260" ry="110" fill="#94a3b8" opacity={0.2} />
      )}

      {/* ── 1. VỎ KIẾM (SCABBARD) BẰNG GỖ QUÝ NẠM ĐỒNG TAM QUỐC ── */}
      <g transform="translate(0 35) rotate(-6)">
        {/* Thân vỏ kiếm sơn then đen tuyền */}
        <path
          d="M -160 -15 L 180 -10 L 210 0 L 180 10 L -160 15 Z"
          fill="#18181b"
          {...kThick}
        />
        {/* Đường gân sống vỏ kiếm */}
        <line x1="-155" y1="0" x2="195" y2="0" stroke="#27272a" strokeWidth={3} />

        {/* Khâu miệng vỏ kiếm bằng đồng hoa văn Thao Thiết */}
        <g transform="translate(-140 0)">
          <rect x="-22" y="-19" width="44" height="38" rx="4" fill="#b45309" {...k} />
          <circle cx="0" cy="0" r={8} fill="#f59e0b" stroke={INK} strokeWidth={2.5} />
        </g>

        {/* Đai treo kiếm đúc đồng chạm nổi phương Bắc */}
        <g transform="translate(-20 0)">
          <rect x="-16" y="-18" width="32" height="36" rx="3" fill="#b45309" {...k} />
          <line x1="-12" y1="-10" x2="12" y2="-10" stroke="#fde047" strokeWidth={3} />
          <line x1="-12" y1="10" x2="12" y2="10" stroke="#fde047" strokeWidth={3} />
          {/* Vòng móc dây đeo kiếm da thuộc */}
          <path d="M 0 18 C -15 35 15 35 0 18" fill="none" stroke="#78350f" strokeWidth={6} strokeLinecap="round" />
        </g>
        <g transform="translate(60 0)">
          <rect x="-14" y="-16" width="28" height="32" rx="3" fill="#b45309" {...k} />
        </g>

        {/* Bịt đuôi vỏ kiếm (chape) hình búp nhọn chạm khắc đồng */}
        <g transform="translate(195 0)">
          <path d="M -15 -12 L 20 0 L -15 12 Z" fill="#b45309" {...k} />
          <circle cx="0" cy="0" r={4} fill="#facc15" />
        </g>
      </g>

      {/* ── 2. THANH TRƯỜNG KIẾM (ĐỐI TRƯỢNG CHÍNH ĐẶT PHÍA TRÊN) ── */}
      <g transform="translate(0 -25) rotate(-10)">
        {/* Chuôi kiếm (Hilt) & Núm chuôi (Pommel) */}
        <g transform="translate(-160 0)">
          {/* Núm chuôi kiếm tròn đúc đồng nạm ngọc phong cách Hán - Ngô */}
          <circle cx="-45" cy="0" r={20} fill="#b45309" {...k} />
          <circle cx="-45" cy="0" r={12} fill="#d97706" stroke={INK} strokeWidth={3} />
          <circle cx="-45" cy="0" r={6} fill="#dc2626" />

          {/* Dây tua kiếm đỏ son bay nhẹ */}
          <g transform="translate(-62 0)">
            <path
              d={`M 0 0 C -25 ${10 + gleam * 0.2} -40 ${30 - gleam * 0.2} -55 ${45 + gleam * 0.3}`}
              fill="none"
              stroke="#b91c1c"
              strokeWidth={8}
              strokeLinecap="round"
            />
            <circle cx="-55" cy={45 + gleam * 0.3} r={6} fill="#facc15" stroke={INK} strokeWidth={2} />
          </g>

          {/* Cán cầm bọc dây da đen quấn quả trám */}
          <rect x="-26" y="-11" width="56" height="22" rx="4" fill="#292524" {...k} />
          {[-18, -6, 6, 18].map((cx, idx) => (
            <line key={idx} x1={cx} y1="-11" x2={cx} y2="11" stroke="#dc2626" strokeWidth={3} />
          ))}

          {/* Hộ thủ kiếm (Crossguard) bằng đồng chạm nổi */}
          <g transform="translate(30 0)">
            <path
              d="M 0 -26 L 14 -16 L 8 0 L 14 16 L 0 26 L -8 16 L -4 0 L -8 -16 Z"
              fill="#b45309"
              {...kThick}
            />
            <circle cx="2" cy="0" r={7} fill="#facc15" stroke={INK} strokeWidth={2.5} />
          </g>
        </g>

        {/* Lưỡi trường kiếm thép tôi sắc bén thời Tam Quốc */}
        <g transform="translate(-125 0)">
          {/* Bản kiếm thép hai lưỡi sắc lạnh */}
          <path
            d="M 0 -13 L 260 -9 L 295 0 L 260 9 L 0 13 Z"
            fill="#e2e8f0"
            {...kThick}
          />
          {/* Mặt cắt vát phản quang kiếm */}
          <path
            d="M 0 -13 L 260 -9 L 295 0 L 0 0 Z"
            fill="#f8fafc"
          />
          <path
            d="M 0 0 L 295 0 L 260 9 L 0 13 Z"
            fill="#cbd5e1"
          />
          {/* Rãnh sống kiếm rèn nguội */}
          <line x1="10" y1="0" x2="250" y2="0" stroke="#64748b" strokeWidth={3} strokeLinecap="round" />

          {/* Ánh kim lóe sáng chạy dọc lưỡi kiếm */}
          <g transform={`translate(${120 + gleam * 2} 0)`}>
            <circle cx={0} cy={0} r={16} fill="#ffffff" opacity={0.65} />
            <line x1="-35" y1="0" x2="35" y2="0" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" />
            <line x1="0" y1="-16" x2="0" y2="16" stroke="#ffffff" strokeWidth={3} strokeLinecap="round" />
          </g>
        </g>
      </g>
    </g>
  );
};
