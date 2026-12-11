import React from "react";
import { useCurrentFrame, random } from "remotion";
import { INK } from "../../../kit/core/palettes";

const k = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const k8 = { ...k, strokeWidth: 8 };

// Cột đèn khí ga Victoria cổ điển với ánh sáng ấm bập bùng
export const GasLamp: React.FC<{ x: number; y: number; s?: number; lightRadius?: number; on?: boolean; flickerSeed?: string }> = ({
  x,
  y,
  s = 1,
  lightRadius = 260,
  on = true,
  flickerSeed = "lamp",
}) => {
  const f = useCurrentFrame();
  const flick = on ? 0.9 + 0.1 * Math.sin(f * 0.15 + random(flickerSeed) * 10) + (random(`${flickerSeed}-${f % 30}`) > 0.95 ? -0.15 : 0) : 0;

  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* Vầng sáng vàng tỏa ra qua sương mù */}
      {on && (
        <>
          <circle cx={0} cy={-280} r={lightRadius * 1.5 * flick} fill="url(#lampGlowSoft)" opacity={0.35} />
          <circle cx={0} cy={-280} r={lightRadius * flick} fill="url(#lampGlowCore)" opacity={0.65} />
          <ellipse cx={0} cy={0} rx={lightRadius * 0.9 * flick} ry={lightRadius * 0.3 * flick} fill="#f5cf6d" opacity={0.15 * flick} filter="blur(8px)" />
        </>
      )}

      {/* Cột đèn sắt rèn */}
      {/* Đế cột */}
      <path d="M -30 0 L 30 0 L 22 -35 L -22 -35 Z" fill="#1b1c20" {...k} />
      <rect x={-14} y={-45} width={28} height={12} fill="#1b1c20" {...k} />
      {/* Thân cột thon dần */}
      <line x1={0} y1={-45} x2={0} y2={-240} stroke="#1b1c20" strokeWidth={16} strokeLinecap="round" />
      <line x1={0} y1={-45} x2={0} y2={-240} stroke="#2b2d35" strokeWidth={8} strokeLinecap="round" />
      {/* Gờ trang trí ngang */}
      <rect x={-18} y={-140} width={36} height={10} rx={4} fill="#1b1c20" {...k} />
      {/* Khung đỡ lồng đèn cong mỹ nghệ */}
      <path d="M 0 -240 C -35 -240 -40 -260 -25 -275 L -18 -280" fill="none" stroke="#1b1c20" strokeWidth={10} strokeLinecap="round" />
      <path d="M 0 -240 C 35 -240 40 -260 25 -275 L 18 -280" fill="none" stroke="#1b1c20" strokeWidth={10} strokeLinecap="round" />
      {/* Chao lồng đèn lục giác */}
      <path d="M -32 -330 L 32 -330 L 24 -275 L -24 -275 Z" fill={on ? "#fff2b2" : "#2a2c33"} stroke="#1b1c20" strokeWidth={6} />
      {on && (
        <>
          {/* Ngọn lửa khí ga bên trong */}
          <ellipse cx={0} cy={-295} rx={6} ry={12 * flick} fill="#ffaa2b" />
          <ellipse cx={0} cy={-293} rx={3} ry={7 * flick} fill="#ffffff" />
        </>
      )}
      {/* Nan sắt bảo vệ lồng kính */}
      <line x1={-12} y1={-330} x2={-8} y2={-275} stroke="#1b1c20" strokeWidth={4} />
      <line x1={12} y1={-330} x2={8} y2={-275} stroke="#1b1c20" strokeWidth={4} />
      {/* Mái che đỉnh chóp */}
      <path d="M -40 -330 L 0 -365 L 40 -330 Z" fill="#1b1c20" {...k} />
      <circle cx={0} cy={-370} r={6} fill="#d9a43c" />
    </g>
  );
};

// Mặt đường đá cuội London ướt sương đêm
export const CobblestoneRoad: React.FC<{ baseY?: number; height?: number; seed?: string }> = ({
  baseY = 820,
  height = 300,
  seed = "cobble",
}) => {
  return (
    <g>
      {/* Nền đất đá tối màu */}
      <rect x={-400} y={baseY} width={2720} height={height} fill="#14151a" />
      {/* Vỉa hè đá xanh cắt ngang */}
      <rect x={-400} y={baseY - 14} width={2720} height={16} fill="#262832" stroke="#0e1014" strokeWidth={3} />
      {/* Các viên đá cuội với vệt sáng lấp lánh */}
      {Array.from({ length: 48 }, (_, row) => {
        const y = baseY + 10 + row * 18;
        const shift = (row % 2) * 32;
        return (
          <g key={row} opacity={0.65}>
            {Array.from({ length: 44 }, (_, col) => {
              const x = -350 + col * 64 + shift;
              const w = 54 + (random(`${seed}-w-${row}-${col}`) - 0.5) * 12;
              const h = 13 + (random(`${seed}-h-${row}-${col}`) - 0.5) * 4;
              const isWet = random(`${seed}-wet-${row}-${col}`) > 0.75;
              return (
                <rect
                  key={col}
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  rx={4}
                  fill={isWet ? "#2b2d39" : "#1a1b22"}
                  stroke="#101116"
                  strokeWidth={2}
                />
              );
            })}
          </g>
        );
      })}
    </g>
  );
};

// Dãy nhà phố London thời Victoria: gạch đỏ sẫm, ống khói than, cửa sổ chấn song
export const VictorianBuildings: React.FC<{
  baseY?: number;
  x0?: number;
  x1?: number;
  seed?: string;
  foggy?: boolean;
}> = ({ baseY = 820, x0 = -300, x1 = 2300, seed = "vic-build", foggy = false }) => {
  const f = useCurrentFrame();
  const buildings: React.ReactNode[] = [];
  let curX = x0;
  let idx = 0;

  while (curX < x1) {
    const bw = 240 + random(`${seed}-w-${idx}`) * 160;
    const bh = 420 + random(`${seed}-h-${idx}`) * 260;
    const brickColor = ["#2d1b1d", "#24191c", "#332223", "#1e1619"][idx % 4];
    const roofColor = ["#1a1921", "#15161c", "#20212a"][idx % 3];

    buildings.push(
      <g key={idx}>
        {/* Khối nhà gạch chính */}
        <rect x={curX} y={baseY - bh} width={bw} height={bh + 40} fill={brickColor} stroke="#0e0f13" strokeWidth={5} />

        {/* Hàng gạch trang trí ngang */}
        {Array.from({ length: 6 }, (_, gi) => (
          <line
            key={gi}
            x1={curX}
            y1={baseY - bh + 40 + gi * 70}
            x2={curX + bw}
            y2={baseY - bh + 40 + gi * 70}
            stroke="#1b1214"
            strokeWidth={3}
            opacity={0.6}
          />
        ))}

        {/* Mái dốc thời Victoria */}
        <path
          d={`M ${curX - 10} ${baseY - bh} L ${curX + bw / 2} ${baseY - bh - 90} L ${curX + bw + 10} ${baseY - bh} Z`}
          fill={roofColor}
          stroke="#0e0f13"
          strokeWidth={6}
        />

        {/* Ống khói than đặc trưng */}
        <rect x={curX + 24} y={baseY - bh - 130} width={34} height={60} fill="#24191c" stroke="#0e0f13" strokeWidth={4} />
        <rect x={curX + 18} y={baseY - bh - 136} width={46} height={10} fill="#1a1921" />

        {/* Làn khói than bốc lên nhè nhẹ từ ống khói */}
        <circle
          cx={curX + 41 + Math.sin(f * 0.05 + idx) * 8}
          cy={baseY - bh - 150 - ((f * 1.5 + idx * 40) % 80)}
          r={10 + ((f * 0.4 + idx * 10) % 25)}
          fill="#3e434f"
          opacity={0.25 - (((f * 1.5 + idx * 40) % 80) / 80) * 0.25}
        />

        {/* Các khung cửa sổ nhiều ô kính */}
        {Array.from({ length: 3 }, (_, row) => {
          const wy = baseY - bh + 60 + row * 110;
          return Array.from({ length: Math.floor(bw / 85) }, (_, col) => {
            const wx = curX + 25 + col * 80;
            const isLit = random(`${seed}-lit-${idx}-${row}-${col}`) > 0.65;
            const glow = isLit ? 0.8 + 0.2 * Math.sin(f * 0.1 + col) : 0;
            return (
              <g key={`${row}-${col}`}>
                {/* Khung vòm cửa sổ */}
                <rect x={wx} y={wy} width={50} height={75} rx={6} fill={isLit ? "#fff0a3" : "#13161c"} stroke="#0e0f13" strokeWidth={4} />
                {isLit && (
                  <rect x={wx + 2} y={wy + 2} width={46} height={71} rx={4} fill="#ffd76b" opacity={0.35 * glow} />
                )}
                {/* Nan chia ô kính */}
                <line x1={wx + 25} y1={wy} x2={wx + 25} y2={wy + 75} stroke="#0e0f13" strokeWidth={3} />
                <line x1={wx} y1={wy + 37} x2={wx + 50} y2={wy + 37} stroke="#0e0f13" strokeWidth={3} />
              </g>
            );
          });
        })}

        {/* Cửa ra vào tầng trệt */}
        <rect x={curX + bw / 2 - 28} y={baseY - 95} width={56} height={95} fill="#16151a" stroke="#0e0f13" strokeWidth={5} />
        <rect x={curX + bw / 2 - 20} y={baseY - 85} width={40} height={40} fill="#1d1e26" />
        <circle cx={curX + bw / 2 + 14} cy={baseY - 45} r={4} fill="#d9a43c" />
      </g>
    );

    curX += bw + 8;
    idx++;
  }

  return (
    <g>
      {buildings}
      {foggy && <rect x={-400} y={0} width={2720} height={1080} fill="#20222a" opacity={0.25} />}
    </g>
  );
};

// Bảng hồ sơ điều tra gắn ghim chỉ đỏ (Evidence Board)
export const EvidenceBoardGraphic: React.FC<{ x: number; y: number; w?: number; h?: number }> = ({
  x,
  y,
  w = 1100,
  h = 700,
}) => {
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* Khung gỗ bảng ghim bần */}
      <rect x={-w / 2 - 20} y={-h / 2 - 20} width={w + 40} height={h + 40} rx={16} fill="#462c19" stroke="#1d120a" strokeWidth={10} />
      {/* Mặt bần gỗ ép */}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill="#9c784e" stroke="#2a1b10" strokeWidth={5} />

      {/* Bản đồ khu Whitechapel ở trung tâm */}
      <g transform="translate(-240 -120)">
        <rect x={-180} y={-140} width={360} height={280} fill="#ded3b8" stroke="#332718" strokeWidth={4} />
        <text x={0} y={-110} textAnchor="middle" fill="#5c1f1f" fontSize={22} fontWeight="bold" letterSpacing={2}>
          WHITECHAPEL DISTRICT 1888
        </text>
        {/* Đường phố cách điệu */}
        <line x1={-150} y1={-80} x2={150} y2={-50} stroke="#7d674c" strokeWidth={6} />
        <line x1={-120} y1={-50} x2={80} y2={100} stroke="#7d674c" strokeWidth={6} />
        <line x1={-30} y1={-100} x2={-10} y2={110} stroke="#7d674c" strokeWidth={8} />
        {/* Các vòng tròn đỏ khoanh địa điểm án mạng */}
        <circle cx={-110} cy={-75} r={18} fill="none" stroke="#b22222" strokeWidth={4} strokeDasharray="6 3" />
        <circle cx={40} cy={-60} r={18} fill="none" stroke="#b22222" strokeWidth={4} strokeDasharray="6 3" />
        <circle cx={-5} cy={60} r={18} fill="none" stroke="#b22222" strokeWidth={4} strokeDasharray="6 3" />
        <circle cx={60} cy={80} r={18} fill="none" stroke="#b22222" strokeWidth={4} strokeDasharray="6 3" />
      </g>

      {/* Dây chỉ đỏ nối các đầu mối manh mối */}
      <path
        d="M -350 -195 L -60 -195 L 260 -180 L 320 120 L -60 140 L -350 120 Z"
        fill="none"
        stroke="#c41c1c"
        strokeWidth={5}
        strokeLinecap="round"
      />
      <line x1={-60} y1={-195} x2={-245} y2={-60} stroke="#c41c1c" strokeWidth={4} />
      <line x1={260} y1={-180} x2={-200} y2={-60} stroke="#c41c1c" strokeWidth={4} />

      {/* Hồ sơ 1: Báo The Star */}
      <g transform="translate(-350 -195) rotate(-6)">
        <rect x={-80} y={-100} width={160} height={200} fill="#f0e9d8" stroke="#1d1d1d" strokeWidth={3} />
        <rect x={-70} y={-85} width={140} height={24} fill="#1d1d1d" />
        <text x={0} y={-68} textAnchor="middle" fill="#fff" fontSize={14} fontWeight="bold">THE STAR</text>
        <line x1={-65} y1={-45} x2={65} y2={-45} stroke="#2b2b2b" strokeWidth={4} />
        <line x1={-65} y1={-30} x2={45} y2={-30} stroke="#555" strokeWidth={3} />
        <line x1={-65} y1={-18} x2={60} y2={-18} stroke="#555" strokeWidth={3} />
        <line x1={-65} y1={-6} x2={35} y2={-6} stroke="#555" strokeWidth={3} />
        {/* Đinh ghim đỏ */}
        <circle cx={0} cy={-90} r={8} fill="#d92b2b" stroke="#7a0a0a" strokeWidth={2} />
      </g>

      {/* Hồ sơ 2: Bức thư Dear Boss */}
      <g transform="translate(-60 -195) rotate(4)">
        <rect x={-90} y={-70} width={180} height={140} fill="#eadbc0" stroke="#332415" strokeWidth={3} />
        <text x={0} y={-40} textAnchor="middle" fill="#8b1c1c" fontSize={16} fontWeight="bold">"Dear Boss..."</text>
        <line x1={-70} y1={-15} x2={70} y2={-15} stroke="#705238" strokeWidth={2} strokeDasharray="8 4" />
        <line x1={-70} y1={5} x2={50} y2={5} stroke="#705238" strokeWidth={2} strokeDasharray="8 4" />
        <text x={20} y={45} textAnchor="middle" fill="#8b1c1c" fontSize={14} fontStyle="italic">- Jack the Ripper</text>
        {/* Đinh ghim vàng */}
        <circle cx={0} cy={-60} r={8} fill="#d9a43c" stroke="#8a5a18" strokeWidth={2} />
      </g>

      {/* Hồ sơ 3: Chân dung nghi phạm (Swanson Marginalia) */}
      <g transform="translate(260 -180) rotate(-4)">
        <rect x={-85} y={-95} width={170} height={190} fill="#e6decb" stroke="#1f1f1f" strokeWidth={3} />
        <rect x={-65} y={-75} width={130} height={110} fill="#c7bda5" stroke="#3a3a3a" strokeWidth={2} />
        <circle cx={0} cy={-30} r={32} fill="#695f4e" />
        <path d="M -40 25 C -40 -10 40 -10 40 25 Z" fill="#4d4436" />
        <text x={0} y={65} textAnchor="middle" fill="#1b1b1b" fontSize={14} fontWeight="bold">A. KOSMINSKI</text>
        <circle cx={0} cy={-85} r={8} fill="#d92b2b" stroke="#7a0a0a" strokeWidth={2} />
      </g>

      {/* Hồ sơ 4: Nghi phạm Montague Druitt */}
      <g transform="translate(320 120) rotate(5)">
        <rect x={-85} y={-95} width={170} height={190} fill="#e6decb" stroke="#1f1f1f" strokeWidth={3} />
        <rect x={-65} y={-75} width={130} height={110} fill="#c7bda5" stroke="#3a3a3a" strokeWidth={2} />
        <circle cx={0} cy={-30} r={32} fill="#545b63" />
        <path d="M -40 25 C -40 -10 40 -10 40 25 Z" fill="#363d45" />
        <text x={0} y={65} textAnchor="middle" fill="#1b1b1b" fontSize={14} fontWeight="bold">M. J. DRUITT</text>
        <circle cx={0} cy={-85} r={8} fill="#d92b2b" stroke="#7a0a0a" strokeWidth={2} />
      </g>

      {/* Hồ sơ 5: Bác sĩ William Gull */}
      <g transform="translate(-60 140) rotate(-3)">
        <rect x={-85} y={-95} width={170} height={190} fill="#e6decb" stroke="#1f1f1f" strokeWidth={3} />
        <rect x={-65} y={-75} width={130} height={110} fill="#c7bda5" stroke="#3a3a3a" strokeWidth={2} />
        <circle cx={0} cy={-30} r={32} fill="#635954" />
        <path d="M -40 25 C -40 -10 40 -10 40 25 Z" fill="#423b37" />
        <text x={0} y={65} textAnchor="middle" fill="#1b1b1b" fontSize={14} fontWeight="bold">DR. W. GULL</text>
        <circle cx={0} cy={-85} r={8} fill="#d9a43c" stroke="#8a5a18" strokeWidth={2} />
      </g>

      {/* Hồ sơ 6: Con dấu SCOTLAND YARD */}
      <g transform="translate(-350 120) rotate(8)">
        <rect x={-90} y={-60} width={180} height={120} fill="#f4ebd9" stroke="#332415" strokeWidth={3} />
        <circle cx={0} cy={0} r={42} fill="none" stroke="#253552" strokeWidth={4} strokeDasharray="8 4" />
        <text x={0} y={-6} textAnchor="middle" fill="#253552" fontSize={13} fontWeight="bold">METROPOLITAN</text>
        <text x={0} y={12} textAnchor="middle" fill="#253552" fontSize={13} fontWeight="bold">POLICE 1888</text>
        <circle cx={0} cy={-50} r={8} fill="#d92b2b" stroke="#7a0a0a" strokeWidth={2} />
      </g>
    </g>
  );
};

// Bức thư viết tay cổ trên giấy da thời Victoria
export const VictorianLetter: React.FC<{
  title: string;
  sender: string;
  lines: string[];
  paperColor?: string;
  inkColor?: string;
  scale?: number;
}> = ({ title, sender, lines, paperColor = "#e6d7ba", inkColor = "#8a1c1c", scale = 1 }) => {
  return (
    <g transform={`scale(${scale})`}>
      {/* Nền giấy da viền cháy cạnh cổ */}
      <rect x={-360} y={-260} width={720} height={520} rx={14} fill={paperColor} stroke="#422e18" strokeWidth={6} />
      {/* Vết ố giấy cổ */}
      <ellipse cx={220} cy={-160} rx={80} ry={60} fill="#d1be9b" opacity={0.5} />
      <ellipse cx={-250} cy={140} rx={90} ry={70} fill="#d1be9b" opacity={0.4} />

      {/* Con dấu bưu điện London tròn */}
      <circle cx={270} cy={-180} r={48} fill="none" stroke="#9e2a2b" strokeWidth={4} />
      <circle cx={270} cy={-180} r={40} fill="none" stroke="#9e2a2b" strokeWidth={2} />
      <text x={270} y={-185} textAnchor="middle" fill="#9e2a2b" fontSize={12} fontWeight="bold">LONDON</text>
      <text x={270} y={-170} textAnchor="middle" fill="#9e2a2b" fontSize={11}>27 SP 88</text>

      {/* Tiêu đề thư */}
      <text x={-280} y={-160} fill={inkColor} fontSize={38} fontFamily="serif" fontWeight="bold">
        {title}
      </text>

      {/* Các dòng chữ viết tay */}
      {lines.map((line, i) => (
        <text key={i} x={-280} y={-90 + i * 52} fill={inkColor} fontSize={26} fontFamily="serif" fontStyle="italic">
          {line}
        </text>
      ))}

      {/* Chữ ký hung thủ */}
      <text x={240} y={180} textAnchor="end" fill={inkColor} fontSize={34} fontFamily="serif" fontWeight="bold">
        {sender}
      </text>
      {/* Vết sáp niêm phong đỏ góc dưới */}
      <circle cx={-280} cy={180} r={32} fill="#991b1b" stroke="#540e0e" strokeWidth={4} />
      <text x={-280} y={188} textAnchor="middle" fill="#fca5a5" fontSize={24} fontWeight="bold">†</text>
    </g>
  );
};

// Bờ tường gạch phố Goulston với dòng chữ phấn trắng
export const GoulstonChalkWall: React.FC<{
  revealed?: boolean;
  wipeProgress?: number; // 0 = nguyên vẹn, 1 = bị xóa sạch
}> = ({ revealed = true, wipeProgress = 0 }) => {
  return (
    <g>
      {/* Bờ tường gạch đen thời Victoria */}
      <rect x={-400} y={-400} width={2720} height={1880} fill="#18191f" />
      {/* Mạch vữa các lớp gạch */}
      {Array.from({ length: 32 }, (_, r) => {
        const y = -350 + r * 50;
        const shift = (r % 2) * 60;
        return (
          <g key={r}>
            <line x1={-400} y1={y} x2={2320} y2={y} stroke="#0e1014" strokeWidth={6} />
            {Array.from({ length: 28 }, (_, c) => (
              <line
                key={c}
                x1={-360 + c * 120 + shift}
                y1={y}
                x2={-360 + c * 120 + shift}
                y2={y + 50}
                stroke="#0e1014"
                strokeWidth={5}
              />
            ))}
          </g>
        );
      })}

      {/* Dòng chữ viết bằng phấn trắng */}
      {revealed && (
        <g opacity={Math.max(0, 1 - wipeProgress)}>
          <text
            x={960}
            y={480}
            textAnchor="middle"
            fill="#e2e8f0"
            fontSize={52}
            fontFamily="monospace"
            letterSpacing={6}
            filter="drop-shadow(0 0 4px rgba(255,255,255,0.6))"
          >
            The Juwes are the men
          </text>
          <text
            x={960}
            y={560}
            textAnchor="middle"
            fill="#e2e8f0"
            fontSize={48}
            fontFamily="monospace"
            letterSpacing={5}
            filter="drop-shadow(0 0 4px rgba(255,255,255,0.6))"
          >
            That Will not be Blamed for nothing
          </text>
        </g>
      )}

      {/* Vết nước và giẻ lau khi Cảnh sát trưởng Warren xóa chữ */}
      {wipeProgress > 0.05 && (
        <rect
          x={420}
          y={410}
          width={1080 * wipeProgress}
          height={200}
          fill="#131418"
          opacity={0.88}
          filter="blur(14px)"
        />
      )}
    </g>
  );
};

// Bia tưởng niệm 5 người phụ nữ nạn nhân ("Canonical Five")
export const MemorialPlate: React.FC<{ progress?: number }> = ({ progress = 1 }) => {
  const f = useCurrentFrame();
  const flameFlicker = 0.9 + 0.1 * Math.sin(f * 0.25);

  const victims = [
    { name: "Mary Ann Nichols", age: "47 tuổi", date: "31.08.1888", place: "Buck's Row" },
    { name: "Annie Chapman", age: "47 tuổi", date: "08.09.1888", place: "Hanbury Street" },
    { name: "Elizabeth Stride", age: "44 tuổi", date: "30.09.1888", place: "Dutfield's Yard" },
    { name: "Catherine Eddowes", age: "46 tuổi", date: "30.09.1888", place: "Mitre Square" },
    { name: "Mary Jane Kelly", age: "25 tuổi", date: "09.11.1888", place: "Miller's Court" },
  ];

  return (
    <g opacity={progress}>
      {/* Tấm bia đá cẩm thạch đen sang trọng */}
      <rect x={-540} y={-380} width={1080} height={760} rx={24} fill="#14151b" stroke="#333745" strokeWidth={8} />
      <rect x={-520} y={-360} width={1040} height={720} rx={16} fill="#1b1c24" stroke="#d9a43c" strokeWidth={3} />

      {/* Vòng nguyệt quế và dòng chữ trang nghiêm */}
      <text x={0} y={-290} textAnchor="middle" fill="#d9a43c" fontSize={36} fontWeight="bold" letterSpacing={3}>
        TƯỞNG NHỚ NĂM NẠN NHÂN VÔ TỘI
      </text>
      <text x={0} y={-250} textAnchor="middle" fill="#9ca3af" fontSize={20} letterSpacing={2}>
        WHITECHAPEL, LONDON — MÙA THU NĂM 1888
      </text>
      <line x1={-350} y1={-225} x2={350} y2={-225} stroke="#d9a43c" strokeWidth={2} />

      {/* Danh sách 5 người phụ nữ */}
      {victims.map((v, i) => (
        <g key={i} transform={`translate(0 ${-160 + i * 78})`}>
          <rect x={-450} y={-26} width={900} height={52} rx={10} fill="#232530" stroke="#373c4d" strokeWidth={2} />
          {/* Biểu tượng nén hoa cúc trắng nhỏ */}
          <circle cx={-410} cy={0} r={8} fill="#ffffff" />
          <circle cx={-410} cy={0} r={4} fill="#ffd86b" />
          {/* Tên nạn nhân */}
          <text x={-380} y={7} fill="#f3f4f6" fontSize={26} fontWeight="bold">
            {v.name}
          </text>
          {/* Tuổi và ngày */}
          <text x={60} y={6} fill="#d1d5db" fontSize={20}>
            {v.age} • {v.date}
          </text>
          {/* Địa điểm */}
          <text x={410} y={6} textAnchor="end" fill="#9ca3af" fontSize={18} fontStyle="italic">
            {v.place}
          </text>
        </g>
      ))}

      {/* Chân đèn cầy phát sáng hai bên */}
      {[-480, 480].map((cx, idx) => (
        <g key={idx} transform={`translate(${cx} 300)`}>
          <rect x={-8} y={-50} width={16} height={50} fill="#f8fafc" stroke="#333" strokeWidth={2} />
          <ellipse cx={0} cy={-58} rx={6} ry={14 * flameFlicker} fill="#ffaa2b" />
          <ellipse cx={0} cy={-56} rx={3} ry={8 * flameFlicker} fill="#ffffff" />
          <circle cx={0} cy={-58} r={40 * flameFlicker} fill="#ffd86b" opacity={0.25} />
        </g>
      ))}
    </g>
  );
};
