import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, ip } from "../../../kit/core/anim";
import { Fog } from "../../../kit/effects/effects";
import { GoulstonChalkWall, VictorianLetter } from "../components/VictorianElements";
import { G, cueAt } from "../timeline";

export const FromHellScene: React.FC = () => {
  const f = useCurrentFrame();

  const c1 = cueAt("from-hell", 1);
  const c2 = cueAt("from-hell", 2);
  const c3 = cueAt("from-hell", 3);
  const c4 = cueAt("from-hell", 4);

  // Khoảnh khắc đắt giá: Rọi đèn lên dòng chữ phấn trên tường phố Goulston
  const chalkReveal = f >= c2;
  const wipeProg = f >= c3 ? ip(f, [c3, c3 + 60], [0, 1]) : 0;

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: c1, zoom: 1.2, cx: 960, cy: 520 },
    { at: c2, zoom: 1.05, cx: 960, cy: 520 },
    { at: c3, zoom: 1.25, cx: 960, cy: 520 },
    { at: c4, zoom: 1.0, cx: 960, cy: 540 },
  ]);

  return (
    <AbsoluteFill style={{ background: "#111216" }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={camTransform(cam)}>
          {/* Cảnh 0 & 1: Bàn làm việc George Lusk và lá thư "From Hell" */}
          {f < c2 && (
            <g>
              <rect x={-400} y={-400} width={2720} height={1880} fill="#1c1611" />
              {/* Chiếc hộp gỗ gửi tới nhà George Lusk */}
              <g transform="translate(560 520)">
                <rect x={-120} y={-80} width={240} height={160} rx={8} fill="#422e1b" stroke="#1f140a" strokeWidth={6} />
                <rect x={-130} y={-90} width={260} height={30} rx={6} fill="#543b22" stroke="#1f140a" strokeWidth={4} />
                <rect x={-20} y={-60} width={40} height={35} fill="#d9a43c" stroke="#1f140a" strokeWidth={3} />
                <text x={0} y={45} textAnchor="middle" fill="#d9a43c" fontSize={16} fontWeight="bold">
                  HỘP GỖ GỬI GEORGE LUSK
                </text>
              </g>

              {/* Lá thư "From Hell" */}
              <g transform="translate(1260 520) scale(0.95)">
                <VictorianLetter
                  title="From hell"
                  sender="Catch me when you can Mishter Lusk"
                  lines={[
                    "Mr Lusk, Sor",
                    "I send you half the Kidne I took from one women",
                    "prasarved it for you tother piece",
                    "I fried and ate it was very nise.",
                  ]}
                  paperColor="#c7b89d"
                  inkColor="#591414"
                />
              </g>
            </g>
          )}

          {/* Cảnh 2, 3 & 4: Bờ tường gạch phố Goulston với dòng chữ phấn và Cảnh sát trưởng Warren xóa chữ */}
          {f >= c2 && (
            <g>
              <GoulstonChalkWall revealed={chalkReveal} wipeProgress={wipeProg} />

              {/* Đèn bão rọi vào dòng chữ */}
              <g transform="translate(960 520)">
                <circle cx={0} cy={0} r={480} fill="#fff2b2" opacity={0.12} />
              </g>

              {/* Thông tin chú thích dòng chữ bí ẩn */}
              <g transform="translate(960 220)">
                <rect x={-280} y={-35} width={560} height={70} rx={10} fill="#1a1c24" stroke="#d9a43c" strokeWidth={3} />
                <text x={0} y={8} textAnchor="middle" fill="#d9a43c" fontSize={24} fontWeight="bold">
                  BỜ TƯỜNG GẠCH PHỐ GOULSTON STREET
                </text>
              </g>

              {/* Thông báo mệnh lệnh của Cảnh sát trưởng Warren ở c3 & c4 */}
              {f >= c3 && (
                <g transform="translate(960 760)">
                  <rect x={-340} y={-45} width={680} height={90} rx={12} fill="#991b1b" stroke="#ffffff" strokeWidth={4} />
                  <text x={0} y={-10} textAnchor="middle" fill="#fff" fontSize={24} fontWeight="bold">
                    CẢNH SÁT TRƯỞNG CHARLES WARREN RA LỆNH
                  </text>
                  <text x={0} y={24} textAnchor="middle" fill="#fef08a" fontSize={20}>
                    XÓA SẠCH DÒNG CHỮ TRONG ĐÊM VÌ SỢ BẠO LOẠN
                  </text>
                </g>
              )}
            </g>
          )}
        </g>
      </svg>

      <svg width={1920} height={1080} style={{ position: "absolute", pointerEvents: "none" }}>
        <Fog opacity={0.3} />
      </svg>
    </AbsoluteFill>
  );
};

