import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, ip } from "../../../kit/core/anim";
import { VictorianLetter } from "../components/VictorianElements";
import { G, cueAt } from "../timeline";

export const LaThuDearBossScene: React.FC = () => {
  const f = useCurrentFrame();

  const c1 = cueAt("la-thu-dear-boss", 1);
  const c2 = cueAt("la-thu-dear-boss", 2);
  const c3 = cueAt("la-thu-dear-boss", 3);
  const c4 = cueAt("la-thu-dear-boss", 4);

  // Khoảnh khắc đắt giá: Bức thư "Dear Boss" mở bung ra
  const letterOpen = ip(f, [c1, c1 + 25], [0, 1]);
  const letterZoom = ip(f, [c1, c2], [0.85, 1.15]);

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: c1, zoom: 1.1, cx: 960, cy: 520 },
    { at: c2, zoom: 1.25, cx: 960, cy: 520 },
    { at: c3, zoom: 1.05, cx: 960, cy: 540 },
    { at: c4, zoom: 1.15, cx: 960, cy: 540 },
  ]);

  return (
    <AbsoluteFill style={{ background: "#131418" }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {/* Nền bàn gỗ sồi tòa soạn Central News Agency */}
        <g transform={camTransform(cam)}>
          <rect x={-400} y={-400} width={2720} height={1880} fill="#23170e" />
          {/* Vân gỗ bàn */}
          {Array.from({ length: 18 }, (_, i) => (
            <line
              key={i}
              x1={-400}
              y1={-300 + i * 100}
              x2={2320}
              y2={-300 + i * 100}
              stroke="#1a110a"
              strokeWidth={8}
              opacity={0.4}
            />
          ))}

          {/* Đèn bàn chụp xanh Banker's Lamp tỏa sáng xuống mặt bàn */}
          <g transform="translate(1550 260)">
            <ellipse cx={0} cy={160} rx={420} ry={300} fill="#f5cf6d" opacity={0.16} />
            <rect x={-18} y={-140} width={36} height={280} fill="#a8843f" />
            <path d="M -80 -140 Q 0 -170 80 -140 L 90 -100 L -90 -100 Z" fill="#1b4d3e" stroke="#0e241c" strokeWidth={6} />
            <circle cx={0} cy={-100} r={18} fill="#ffea9f" opacity={0.8} />
          </g>

          {/* Trạng thái TRƯỚC (câu 0): Phong bì thư niêm phong đỏ nằm trên bàn */}
          {f < c1 && (
            <g transform="translate(960 540) rotate(-4)">
              <rect x={-220} y={-140} width={440} height={280} rx={8} fill="#dfd1b6" stroke="#2a1f14" strokeWidth={5} />
              {/* Nắp phong bì tam giác */}
              <path d="M -220 -140 L 0 30 L 220 -140" fill="none" stroke="#2a1f14" strokeWidth={4} />
              {/* Con dấu sáp đỏ */}
              <circle cx={0} cy={30} r={34} fill="#a81f1f" stroke="#540e0e" strokeWidth={3} />
              <text x={0} y={38} textAnchor="middle" fill="#fca5a5" fontSize={22} fontWeight="bold">
                CNA
              </text>
              <text x={0} y={110} textAnchor="middle" fill="#4a3728" fontSize={18} fontFamily="serif" fontStyle="italic">
                Central News Agency, London
              </text>
            </g>
          )}

          {/* Trạng thái SAU (câu 1 & 2): Bức thư mực đỏ mở bung ra và zoom vào chữ ký */}
          {f >= c1 && f < c3 && (
            <g transform={`translate(960 520) scale(${letterZoom})`} opacity={letterOpen}>
              <VictorianLetter
                title="Dear Boss,"
                sender="Yours truly, Jack the Ripper"
                lines={[
                  "I keep on hearing the police have caught me",
                  "but they wont fix me just yet...",
                  "My knife's so nice and sharp I want to get to work",
                  "right away if I get a chance. Good Luck.",
                ]}
                inkColor="#8b1c1c"
              />
            </g>
          )}

          {/* Dán thông báo truy nã khắp nơi & Báo in The Star (ở c3 & c4) */}
          {f >= c3 && (
            <g transform="translate(960 540)">
              {/* Chồng báo The Star giật tít lớn */}
              <g transform="translate(-280 0) rotate(-6)">
                <rect x={-220} y={-280} width={440} height={560} rx={8} fill="#efe9db" stroke="#1f1f1f" strokeWidth={6} />
                <rect x={-200} y={-255} width={400} height={60} fill="#141414" />
                <text x={0} y={-215} textAnchor="middle" fill="#fff" fontSize={34} fontWeight="bold" letterSpacing={3}>
                  THE STAR
                </text>
                <text x={0} y={-175} textAnchor="middle" fill="#991b1b" fontSize={26} fontWeight="bold">
                  LONDON IN TERROR
                </text>
                <line x1={-180} y1={-150} x2={180} y2={-150} stroke="#1f1f1f" strokeWidth={4} />
                <text x={0} y={-110} textAnchor="middle" fill="#1f1f1f" fontSize={22} fontWeight="bold">
                  "JACK THE RIPPER"
                </text>
                <text x={0} y={-80} textAnchor="middle" fill="#444" fontSize={17} fontStyle="italic">
                  Kẻ sát nhân gửi thư thách thức cảnh sát!
                </text>
                {/* Các cột báo in giả lập */}
                {Array.from({ length: 6 }, (_, i) => (
                  <line key={i} x1={-180} y1={-40 + i * 28} x2={180} y2={-40 + i * 28} stroke="#555" strokeWidth={4} />
                ))}
              </g>

              {/* Thông báo sao chép nét chữ của Cảnh sát Scotland Yard */}
              <g transform="translate(280 20) rotate(5)">
                <rect x={-200} y={-260} width={400} height={520} rx={8} fill="#f5f0e1" stroke="#1f2937" strokeWidth={5} />
                <rect x={-180} y={-240} width={360} height={46} fill="#1e3a5f" />
                <text x={0} y={-210} textAnchor="middle" fill="#fff" fontSize={20} fontWeight="bold">
                  METROPOLITAN POLICE
                </text>
                <text x={0} y={-165} textAnchor="middle" fill="#1f2937" fontSize={20} fontWeight="bold">
                  TRUY TÌM NÉT CHỮ HUNG THỦ
                </text>
                <rect x={-160} y={-140} width={320} height={160} fill="#eadbc0" stroke="#8b1c1c" strokeWidth={2} />
                <text x={0} y={-80} textAnchor="middle" fill="#8b1c1c" fontSize={20} fontStyle="italic">
                  "Dear Boss... Jack the Ripper"
                </text>
                <text x={0} y={60} textAnchor="middle" fill="#991b1b" fontSize={24} fontWeight="bold">
                  TIỀN THƯỞNG 500 BẢNG
                </text>
              </g>
            </g>
          )}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

