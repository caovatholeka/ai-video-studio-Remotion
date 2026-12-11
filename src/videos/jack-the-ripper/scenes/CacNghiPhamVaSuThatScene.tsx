import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, ip } from "../../../kit/core/anim";
import { MemorialPlate } from "../components/VictorianElements";
import { G, cueAt } from "../timeline";

export const CacNghiPhamVaSuThatScene: React.FC = () => {
  const f = useCurrentFrame();

  const c1 = cueAt("cac-nghi-pham-va-su-that", 1);
  const c2 = cueAt("cac-nghi-pham-va-su-that", 2);
  const c3 = cueAt("cac-nghi-pham-va-su-that", 3);
  const c4 = cueAt("cac-nghi-pham-va-su-that", 4);
  const c5 = cueAt("cac-nghi-pham-va-su-that", 5);

  // Khoảnh khắc đắt giá: Ánh sáng ấm áp bừng lên cùng tấm bia tưởng niệm 5 người phụ nữ
  const memorialFade = f >= c5 ? ip(f, [c5, c5 + 30], [0, 1]) : 0;

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: c1, zoom: 1.08, cx: 800, cy: 520 },
    { at: c2, zoom: 1.08, cx: 960, cy: 520 },
    { at: c3, zoom: 1.08, cx: 1120, cy: 520 },
    { at: c4, zoom: 1.15, cx: 960, cy: 540 },
    { at: c5, zoom: 1.0, cx: 960, cy: 540 },
  ]);

  return (
    <AbsoluteFill style={{ background: "#0e1015" }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={camTransform(cam)}>
          {/* Cảnh phân tích các nghi phạm (c0 - c4) */}
          {f < c5 && (
            <g>
              <rect x={-400} y={-400} width={2720} height={1880} fill="#14161f" />

              {/* Tiêu đề trên tường hồ sơ lưu trữ */}
              <g transform="translate(960 140)">
                <text x={0} y={0} textAnchor="middle" fill="#d9a43c" fontSize={38} fontWeight="bold" letterSpacing={3}>
                  HỒ SƠ CÁC NGHI PHẠM LỚN TRONG LỊCH SỬ
                </text>
                <line x1={-380} y1={25} x2={380} y2={25} stroke="#3b4252" strokeWidth={3} />
              </g>

              {/* Nghi phạm 1: Aaron Kosminski */}
              <g transform="translate(480 480)">
                <rect x={-180} y={-240} width={360} height={480} rx={16} fill="#1f232e" stroke={f >= c1 && f < c2 ? "#ef4444" : "#374151"} strokeWidth={f >= c1 && f < c2 ? 6 : 3} />
                <rect x={-140} y={-200} width={280} height={220} rx={8} fill="#12141a" />
                <circle cx={0} cy={-110} r={55} fill="#525d70" />
                <path d="M -70 -20 C -70 -70 70 -70 70 -20 Z" fill="#3b4454" />
                <text x={0} y={70} textAnchor="middle" fill="#f3f4f6" fontSize={26} fontWeight="bold">
                  AARON KOSMINSKI
                </text>
                <text x={0} y={110} textAnchor="middle" fill="#9ca3af" fontSize={18}>
                  Thợ cắt tóc khu Whitechapel
                </text>
                <text x={0} y={145} textAnchor="middle" fill="#f59e0b" fontSize={16} fontStyle="italic">
                  Nghi phạm số 1 của Scotland Yard
                </text>
                <rect x={-120} y={170} width={240} height={36} rx={6} fill="#7f1d1d" />
                <text x={0} y={195} textAnchor="middle" fill="#fef2f2" fontSize={16} fontWeight="bold">
                  CHƯA ĐỦ BẰNG CHỨNG
                </text>
              </g>

              {/* Nghi phạm 2: Montague John Druitt */}
              <g transform="translate(960 480)">
                <rect x={-180} y={-240} width={360} height={480} rx={16} fill="#1f232e" stroke={f >= c2 && f < c3 ? "#ef4444" : "#374151"} strokeWidth={f >= c2 && f < c3 ? 6 : 3} />
                <rect x={-140} y={-200} width={280} height={220} rx={8} fill="#12141a" />
                <circle cx={0} cy={-110} r={55} fill="#626673" />
                <path d="M -70 -20 C -70 -70 70 -70 70 -20 Z" fill="#434752" />
                <text x={0} y={70} textAnchor="middle" fill="#f3f4f6" fontSize={26} fontWeight="bold">
                  MONTAGUE DRUITT
                </text>
                <text x={0} y={110} textAnchor="middle" fill="#9ca3af" fontSize={18}>
                  Luật sư & Bác sĩ quý tộc
                </text>
                <text x={0} y={145} textAnchor="middle" fill="#9ca3af" fontSize={16} fontStyle="italic">
                  Tự vẫn trên sông Thames tháng 12/1888
                </text>
                <rect x={-120} y={170} width={240} height={36} rx={6} fill="#7f1d1d" />
                <text x={0} y={195} textAnchor="middle" fill="#fef2f2" fontSize={16} fontWeight="bold">
                  CHỈ LÀ GIẢ THUYẾT
                </text>
              </g>

              {/* Nghi phạm 3: Bác sĩ William Gull */}
              <g transform="translate(1440 480)">
                <rect x={-180} y={-240} width={360} height={480} rx={16} fill="#1f232e" stroke={f >= c3 && f < c4 ? "#ef4444" : "#374151"} strokeWidth={f >= c3 && f < c4 ? 6 : 3} />
                <rect x={-140} y={-200} width={280} height={220} rx={8} fill="#12141a" />
                <circle cx={0} cy={-110} r={55} fill="#70625a" />
                <path d="M -70 -20 C -70 -70 70 -70 70 -20 Z" fill="#4d423b" />
                <text x={0} y={70} textAnchor="middle" fill="#f3f4f6" fontSize={26} fontWeight="bold">
                  DR. WILLIAM GULL
                </text>
                <text x={0} y={110} textAnchor="middle" fill="#9ca3af" fontSize={18}>
                  Ngự y của Hoàng gia Anh
                </text>
                <text x={0} y={145} textAnchor="middle" fill="#9ca3af" fontSize={16} fontStyle="italic">
                  Thuyết âm mưu bảo vệ Hoàng tộc
                </text>
                <rect x={-120} y={170} width={240} height={36} rx={6} fill="#7f1d1d" />
                <text x={0} y={195} textAnchor="middle" fill="#fef2f2" fontSize={16} fontWeight="bold">
                  KHÔNG CÓ CĂN CỨ
                </text>
              </g>

              {/* Thẻ giám định ADN thế kỷ 21 (ở c4) */}
              {f >= c4 && (
                <g transform="translate(960 840)">
                  <rect x={-360} y={-45} width={720} height={90} rx={12} fill="#111827" stroke="#3b82f6" strokeWidth={3} />
                  <text x={0} y={-10} textAnchor="middle" fill="#60a5fa" fontSize={22} fontWeight="bold">
                    NGHIÊN CỨU GIÁM ĐỊNH ADN THẾ KỶ 21
                  </text>
                  <text x={0} y={24} textAnchor="middle" fill="#e5e7eb" fontSize={19}>
                    Giới khoa học quốc tế vẫn chưa đạt được sự đồng thuận tuyệt đối
                  </text>
                </g>
              )}
            </g>
          )}

          {/* Khoảnh khắc đắt giá: Tưởng niệm trang nghiêm 5 nạn nhân (c5) */}
          {f >= c5 && (
            <g transform="translate(960 540)">
              <MemorialPlate progress={memorialFade} />
            </g>
          )}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
