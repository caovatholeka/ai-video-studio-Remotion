// CHƯƠNG 5: HÉ LỘ BÍ MẬT SINH HỌC & TWIST ĐẠI DƯƠNG CHƯA KHÁM PHÁ
// Cảnh 14: he-lo-sinh-vat (Tại sao sinh vật không bị ép nát?)
// Cảnh 15: co-che-tmao (Phân tử TMAO bảo vệ cấu trúc protein)
// Cảnh 16: ca-oc-mariana (Kỳ quan cá ốc Mariana sống ở 8.000m+)
// Cảnh 17: twist-kham-pha (Twist: Chúng ta biết về Sao Hỏa nhiều hơn đáy biển)
// Cảnh 18: loi-ket (LoiKet chuẩn: Host bacSi + nút đăng ký)
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, ip } from "../../../kit/core/anim";
import { Tag } from "../../../kit/dialogue/dialogue";
import { LoiKet } from "../../../kit/scenes/LoiKet";
import { Particles } from "../../../kit/effects/effects";
import { font } from "../../../kit/core/fonts";
import { getScene, sec } from "../timeline";

export const HeLoSinhVatScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("he-lo-sinh-vat");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: 500, zoom: 1.15, cx: 960, cy: 520 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#020713" }}>
      <svg width={1920} height={1080}>
        <rect x={0} y={0} width={1920} height={1080} fill="#020817" />

        <g transform={camTransform(cam)}>
          <Particles kind="sparkle" count={40} color="#38bdf8" />

          {/* Một đàn sinh vật biển sâu bơi lội thanh thoát */}
          {Array.from({ length: 4 }).map((_, i) => {
            const x = ip(f, [0, 600], [1400 + i * 150, 400 + i * 120]);
            const y = 420 + Math.sin((f + i * 40) / 12) * 45 + i * 80;
            return (
              <g key={i} transform={`translate(${x}, ${y})`}>
                <ellipse cx={0} cy={0} rx={60} ry={22} fill="#bae6fd" opacity={0.75} />
                <path d="M 50 0 L 90 -18 L 85 0 L 90 18 Z" fill="#7dd3fc" opacity={0.8} />
                <circle cx={-35} cy={-5} r={5} fill="#0284c7" />
              </g>
            );
          })}

          {/* Bảng câu hỏi lớn: BÍ MẬT TIẾN HÓA */}
          <g transform="translate(1050, 280)">
            <rect x={0} y={0} width={720} height={460} rx={24} fill="#0f172a" stroke="#38bdf8" strokeWidth={6} opacity={0.92} />
            <text x={360} y={70} textAnchor="middle" fill="#38bdf8" fontSize={38} fontWeight={900} fontFamily={font("headline")}>
              BÍ MẬT TIẾN HÓA PHI THƯỜNG
            </text>
            <line x1={40} y1={110} x2={680} y2={110} stroke="#334155" strokeWidth={3} />
            <text x={60} y={175} fill="#f8fafc" fontSize={28} fontWeight={700} fontFamily={font("body")}>
              1. Cơ thể hoàn toàn KHÔNG CÓ KHOANG KHÍ
            </text>
            <text x={60} y={235} fill="#94a3b8" fontSize={24} fontFamily={font("body")}>
              - Không có phổi, không có bong bóng khí
            </text>
            <text x={60} y={295} fill="#f8fafc" fontSize={28} fontWeight={700} fontFamily={font("body")}>
              2. Cơ thể chứa đầy NƯỚC & CHẤT LỎNG
            </text>
            <text x={60} y={355} fill="#94a3b8" fontSize={24} fontFamily={font("body")}>
              - Nước gần như không thể bị nén ép thêm
            </text>
            <text x={60} y={415} fill="#38bdf8" fontSize={28} fontWeight={800} fontFamily={font("body")}>
              Áp suất bên trong cân bằng hoàn hảo với bên ngoài!
            </text>
          </g>
        </g>
      </svg>

      <Tag from={sec(c0.from)} to={sc.durationInFrames - 15} text="HÉ LỘ: SỰ THÍCH NGHI KỲ DIỆU" x={120} y={120} color="#38bdf8" />
    </AbsoluteFill>
  );
};

export const CoCheTmaoScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("co-che-tmao");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: 550, zoom: 1.15, cx: 960, cy: 520 },
  ]);

  // Phân tử TMAO xoay quanh chuỗi protein
  const rotateAngle = f * 1.5;

  return (
    <AbsoluteFill style={{ backgroundColor: "#020919" }}>
      <svg width={1920} height={1080}>
        <rect x={0} y={0} width={1920} height={1080} fill="#020919" />

        <g transform={camTransform(cam)}>
          {/* Mô hình phân tử TMAO bảo vệ chuỗi protein */}
          <g transform="translate(680, 520)">
            {/* Chuỗi protein ở trung tâm */}
            <circle cx={0} cy={0} r={120} fill="#3b82f6" stroke="#1d4ed8" strokeWidth={8} opacity={0.8} />
            <text x={0} y={12} textAnchor="middle" fill="#ffffff" fontSize={36} fontWeight={900} fontFamily={font("headline")}>
              PROTEIN
            </text>

            {/* Các phân tử bảo hộ TMAO xoay xung quanh tạo lớp khiên */}
            {Array.from({ length: 6 }).map((_, i) => {
              const ang = ((i * 60 + rotateAngle) * Math.PI) / 180;
              const px = Math.cos(ang) * 220;
              const py = Math.sin(ang) * 220;
              return (
                <g key={i} transform={`translate(${px}, ${py})`}>
                  <circle cx={0} cy={0} r={42} fill="#38bdf8" stroke="#0284c7" strokeWidth={5} />
                  <text x={0} y={8} textAnchor="middle" fill="#0f172a" fontSize={18} fontWeight={900} fontFamily={font("headline")}>
                    TMAO
                  </text>
                </g>
              );
            })}

            {/* Mũi tên áp suất đè vào nhưng bị lớp TMAO cản lại */}
            <line x1={-380} y1={0} x2={-270} y2={0} stroke="#ef4444" strokeWidth={14} strokeLinecap="round" />
            <polygon points="-250,0 -280,-15 -280,15" fill="#ef4444" />
            <line x1={380} y1={0} x2={270} y2={0} stroke="#ef4444" strokeWidth={14} strokeLinecap="round" />
            <polygon points="250,0 280,-15 280,15" fill="#ef4444" />
          </g>

          {/* Bảng công thức & cơ chế phân tử TMAO */}
          <g transform="translate(1180, 300)">
            <rect x={0} y={0} width={620} height={440} rx={22} fill="#0f172a" stroke="#38bdf8" strokeWidth={6} opacity={0.92} />
            <text x={310} y={65} textAnchor="middle" fill="#38bdf8" fontSize={36} fontWeight={900} fontFamily={font("headline")}>
              PHÂN TỬ TMAO LÀ GÌ?
            </text>
            <text x={310} y={115} textAnchor="middle" fill="#94a3b8" fontSize={24} fontFamily={font("body")}>
              Trimethylamine N-oxide (Piezolyte)
            </text>
            <line x1={40} y1={145} x2={580} y2={145} stroke="#334155" strokeWidth={2} />
            <text x={50} y={205} fill="#f8fafc" fontSize={26} fontFamily={font("body")}>
              - Khóa chặt các phân tử nước xung quanh đạm
            </text>
            <text x={50} y={260} fill="#f8fafc" fontSize={26} fontFamily={font("body")}>
              - Giữ cho protein không bị áp suất bẻ gãy
            </text>
            <text x={50} y={315} fill="#f8fafc" fontSize={26} fontFamily={font("body")}>
              - Nồng độ TMAO tăng tỷ lệ thuận với độ sâu
            </text>
            <text x={50} y={380} fill="#38bdf8" fontSize={28} fontWeight={800} fontFamily={font("body")}>
              "Áo giáp phân tử" của sinh vật biển sâu!
            </text>
          </g>
        </g>
      </svg>

      <Tag from={sec(c0.from)} to={sc.durationInFrames - 15} text="CƠ CHẾ BẢO VỆ: PHÂN TỬ TMAO" x={120} y={120} color="#38bdf8" />
    </AbsoluteFill>
  );
};

export const CaOcMarianaScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("ca-oc-mariana");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: 550, zoom: 1.15, cx: 960, cy: 520 },
  ]);

  // Cá ốc bơi uyển chuyển
  const fishX = ip(f, [0, 550], [1350, 680]);
  const wave = Math.sin(f / 6) * 20;

  return (
    <AbsoluteFill style={{ backgroundColor: "#01040b" }}>
      <svg width={1920} height={1080}>
        <rect x={0} y={0} width={1920} height={1080} fill="#01040c" />

        <g transform={camTransform(cam)}>
          <Particles kind="bubble" count={30} color="#fbcfe8" />

          {/* Cá ốc Mariana (Pseudoliparis swirei) */}
          <g transform={`translate(${fishX}, ${520 + wave})`}>
            {/* Thân trong suốt màu hồng phấn mềm mại */}
            <path
              d="M -120 0 C -120 -60 -40 -70 80 -40 C 180 -10 260 -20 320 0 C 260 20 180 10 80 40 C -40 70 -120 60 -120 0 Z"
              fill="#fbcfe8"
              stroke="#f472b6"
              strokeWidth={5}
              opacity={0.82}
            />
            {/* Đuôi mềm mại */}
            <path d="M 320 0 Q 380 -25 420 -30 Q 380 0 420 30 Q 380 25 320 0 Z" fill="#f472b6" opacity={0.7} />
            {/* Mắt nhỏ thích nghi bóng tối */}
            <circle cx={-80} cy={-18} r={9} fill="#475569" />
            {/* Các cơ quan nội tạng mờ mờ nhìn thấu qua da */}
            <ellipse cx={-10} cy={5} rx={45} ry={22} fill="#fb7185" opacity={0.5} />
            <text x={80} y={-80} fill="#fbcfe8" fontSize={32} fontWeight={800} fontFamily={font("headline")}>
              CÁ ỐC MARIANA (8.076M)
            </text>
          </g>

          {/* Thẻ thành tích của cá ốc Mariana */}
          <g transform="translate(1120, 260)">
            <rect x={0} y={0} width={680} height={420} rx={22} fill="#0f172a" stroke="#f472b6" strokeWidth={5} opacity={0.92} />
            <text x={340} y={65} textAnchor="middle" fill="#f472b6" fontSize={36} fontWeight={900} fontFamily={font("headline")}>
              KỶ LỤC GIA CỦA ĐÁY VỰC
            </text>
            <line x1={40} y1={105} x2={640} y2={105} stroke="#334155" strokeWidth={2} />
            <text x={50} y={170} fill="#f8fafc" fontSize={26} fontFamily={font("body")}>
              - Loài cá có xương sống lặn sâu nhất Trái Đất
            </text>
            <text x={50} y={230} fill="#f8fafc" fontSize={26} fontFamily={font("body")}>
              - Xương mềm bằng sụn, hoàn toàn không có vảy
            </text>
            <text x={50} y={290} fill="#f8fafc" fontSize={26} fontFamily={font("body")}>
              - Cơ thể trong suốt như thạch dẻo
            </text>
            <text x={50} y={360} fill="#fb7185" fontSize={28} fontWeight={800} fontFamily={font("body")}>
              Chúa tể săn mồi đỉnh cao tại Rãnh Mariana!
            </text>
          </g>
        </g>
      </svg>

      <Tag from={sec(c0.from)} to={sc.durationInFrames - 15} text="KỲ QUAN CÁ ỐC MARIANA (PSEUDOLIPARIS)" x={120} y={120} color="#f472b6" />
    </AbsoluteFill>
  );
};

export const TwistKhamPhaScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("twist-kham-pha");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: 550, zoom: 1.15, cx: 960, cy: 520 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#020712" }}>
      <svg width={1920} height={1080}>
        <rect x={0} y={0} width={1920} height={1080} fill="#020817" />

        <g transform={camTransform(cam)}>
          {/* Đối chiếu Trái Đất (đại dương bí ẩn) và Sao Hỏa */}
          <g transform="translate(680, 520)">
            {/* Quả cầu đại dương với 80% dấu hỏi */}
            <circle cx={-180} cy={0} r={170} fill="#0284c7" stroke="#38bdf8" strokeWidth={8} />
            <path d="M -300 0 C -250 -120 -100 -120 -50 0 C -100 120 -250 120 -300 0 Z" fill="#047857" opacity={0.4} />
            <circle cx={-180} cy={0} r={170} fill="#0f172a" opacity={0.65} />
            <text x={-180} y={40} textAnchor="middle" fill="#fbbf24" fontSize={110} fontWeight={900}>
              ?
            </text>
            <text x={-180} y={220} textAnchor="middle" fill="#38bdf8" fontSize={32} fontWeight={800} fontFamily={font("headline")}>
              80% ĐÁY ĐẠI DƯƠNG
            </text>
            <text x={-180} y={260} textAnchor="middle" fill="#94a3b8" fontSize={24} fontFamily={font("body")}>
              Chưa được lập bản đồ chi tiết
            </text>

            {/* Quả cầu Sao Hỏa đã vẽ bản đồ rõ nét */}
            <circle cx={220} cy={0} r={170} fill="#ea580c" stroke="#f97316" strokeWidth={8} />
            <text x={220} y={220} textAnchor="middle" fill="#f97316" fontSize={32} fontWeight={800} fontFamily={font("headline")}>
              BỀ MẶT SAO HỎA
            </text>
            <text x={220} y={260} textAnchor="middle" fill="#94a3b8" fontSize={24} fontFamily={font("body")}>
              Đã có bản đồ 100% độ phân giải cao
            </text>
          </g>

          {/* Bảng cú twist kết thúc */}
          <g transform="translate(1250, 280)">
            <rect x={0} y={0} width={580} height={460} rx={22} fill="#0a0f1d" stroke="#fbbf24" strokeWidth={6} opacity={0.92} />
            <text x={290} y={65} textAnchor="middle" fill="#fbbf24" fontSize={36} fontWeight={900} fontFamily={font("headline")}>
              TWIST BẤT NGỜ NHẤT
            </text>
            <line x1={40} y1={105} x2={540} y2={105} stroke="#334155" strokeWidth={2} />
            <text x={50} y={170} fill="#ffffff" fontSize={28} fontWeight={700} fontFamily={font("body")}>
              - Số người đặt chân xuống đáy rãnh
            </text>
            <text x={50} y={210} fill="#fca5a5" fontSize={26} fontFamily={font("body")}>
              chỉ đếm trên đầu ngón tay!
            </text>
            <text x={50} y={270} fill="#ffffff" fontSize={28} fontWeight={700} fontFamily={font("body")}>
              - Ít hơn số phi hành gia lên Mặt Trăng
            </text>
            <text x={50} y={340} fill="#38bdf8" fontSize={28} fontWeight={800} fontFamily={font("body")}>
              Hành tinh của chúng ta...
            </text>
            <text x={50} y={390} fill="#fbbf24" fontSize={34} fontWeight={900} fontFamily={font("body")}>
              Vẫn còn là một bí ẩn khổng lồ!
            </text>
          </g>
        </g>
      </svg>

      <Tag from={sec(c0.from)} to={sc.durationInFrames - 15} text="TWIST CUỐI: ĐẠI DƯƠNG CHƯA KHÁM PHÁ" x={120} y={120} color="#fbbf24" />
    </AbsoluteFill>
  );
};

export const LoiKetScene: React.FC = () => {
  const sc = getScene("loi-ket");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];

  const talkWindows: [number, number][] = [
    [sec(c0.from), sec(c0.to)],
    [sec(c1.from), sec(c1.to)],
  ];

  return (
    <LoiKet
      host="bacSi"
      talkWindows={talkWindows}
      bg="#0a2540"
      accent="#0284c7"
      textColor="#f8fafc"
      line="Hẹn gặp lại các bạn!"
      buttonAt={sec(c1.from + 1.0)}
    />
  );
};
