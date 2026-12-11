// ĐẶC ĐIỂM NHẬN DẠNG KHUÔN MẶT (Face Features / Facial Marks)
// Vẽ đè trực tiếp lên hệ toạ độ đầu Open Peeps (x: 250..670, y: 50..520, tâm x: 470, mũi y: 380..400, nhân trung y: 405..425, miệng y: 440..460, cằm y: 490..530).
// Dùng chung cho cả Bust và Puppet.
import React from "react";
import { INK } from "../core/palettes";

export type FaceFeatureId =
  | "hitlerMustache"     // ria mép bàn chải đen nhánh dưới mũi (Hitler, Charlie Chaplin)
  | "hitlerHairLock"     // lọn tóc đen chải chéo trán đặc trưng
  | "stalinMustache"     // ria mép rậm chữ bát rủ ngang khóe môi (Stalin, Nietzsche)
  | "fuManchu"           // ria mép mảnh dài buông thõng hai bên cằm
  | "longBeard"          // chòm râu dài hiền triết / đạo sĩ / Khổng Tử / Bác Hồ
  | "eyeScarLeft"        // vết sẹo chéo mắt trái (chiến tướng, cướp biển)
  | "eyeScarRight"       // vết sẹo chéo mắt phải
  | "cheekScar"          // vết sẹo xước ngang má
  | "monocle"            // kính một mắt gọng vàng có dây xích (sĩ quan Phổ, quý tộc)
  | "roundGlasses"       // kính tròn trí thức gọng kim loại (Gandhi, John Lennon)
  | "aviatorGlasses"     // kính râm phi công quân sự
  | "eyepatch"           // bịt mắt chột màu đen
  | "moleLip"            // nốt ruồi mép quyền lực / quý bà
  | "cigar"              // điếu xì gà khói đỏ ngậm lệch miệng (Churchill, gangster)
  | "pipe"               // tẩu thuốc gỗ cổ điển (Sherlock Holmes, Einstein)
  | "warPaint";          // vệt sơn chiến binh đỏ ngang gò má

export interface FaceFeatureProps {
  features?: FaceFeatureId[];
  frame?: number;
  seed?: number;
}

const ink4 = { stroke: INK, strokeWidth: 4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const ink6 = { stroke: INK, strokeWidth: 6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export const FaceFeatures: React.FC<FaceFeatureProps> = ({ features, frame = 0, seed = 0 }) => {
  if (!features || features.length === 0) return null;

  return (
    <g className="face-features">
      {features.map((feat, idx) => {
        switch (feat) {
          case "hitlerMustache":
            // Khối ria mép bàn chải hình chữ nhật bo góc nhẹ ngay dưới nhân trung mũi
            return (
              <g key={`feat-${idx}`}>
                <rect x={466} y={402} width={28} height={26} rx={3} fill="#181818" stroke={INK} strokeWidth={4} />
              </g>
            );

          case "hitlerHairLock":
            // Lọn tóc rẽ ngôi chéo rủ xuống trán trái đặc trưng
            return (
              <g key={`feat-${idx}`}>
                <path d="M 370 170 Q 425 210 448 270 Q 430 280 415 275 Q 395 230 360 190 Z" fill="#181818" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
              </g>
            );

          case "stalinMustache":
            // Ria mép rậm rạp hình chữ bát uốn lượn phủ khóe môi
            return (
              <g key={`feat-${idx}`}>
                <path d="M 405 440 Q 440 395 480 405 Q 520 395 555 440 Q 520 425 480 425 Q 440 425 405 440 Z" fill="#181818" {...ink6} />
              </g>
            );

          case "fuManchu":
            // Ria mép mảnh dài buông thõng hai bên cằm
            return (
              <g key={`feat-${idx}`}>
                <path d="M 445 420 Q 430 450 420 510 M 515 420 Q 530 450 540 510" fill="none" {...ink6} />
              </g>
            );

          case "longBeard": {
            // Chòm râu dài bạc hoặc sẫm từ cằm rủ dài phấp phới
            const sway = Math.sin((frame + seed * 5) / 12) * 8;
            return (
              <g key={`feat-${idx}`}>
                <path
                  d={`M 410 480 C 420 540 410 640 ${460 + sway} 720 C ${500 + sway} 640 520 540 540 480 C 490 510 450 510 410 480 Z`}
                  fill="#f3f4f6"
                  stroke={INK}
                  strokeWidth={8}
                  strokeLinejoin="round"
                />
                <path d={`M 450 510 Q 465 600 ${475 + sway * 0.7} 680`} fill="none" stroke="#d1d5db" strokeWidth={4} />
              </g>
            );
          }

          case "eyeScarLeft":
            // Vết sẹo chéo qua mắt trái
            return (
              <g key={`feat-${idx}`}>
                <path d="M 420 260 L 445 340" stroke="#8b2626" strokeWidth={6} strokeLinecap="round" />
                <line x1={426} y1={290} x2={438} y2={286} stroke="#8b2626" strokeWidth={3} strokeLinecap="round" />
                <line x1={432} y1={315} x2={444} y2={311} stroke="#8b2626" strokeWidth={3} strokeLinecap="round" />
              </g>
            );

          case "eyeScarRight":
            // Vết sẹo chéo qua mắt phải
            return (
              <g key={`feat-${idx}`}>
                <path d="M 540 260 L 515 340" stroke="#8b2626" strokeWidth={6} strokeLinecap="round" />
                <line x1={534} y1={290} x2={522} y2={286} stroke="#8b2626" strokeWidth={3} strokeLinecap="round" />
                <line x1={528} y1={315} x2={516} y2={311} stroke="#8b2626" strokeWidth={3} strokeLinecap="round" />
              </g>
            );

          case "cheekScar":
            // Vết sẹo trên gò má
            return (
              <g key={`feat-${idx}`}>
                <path d="M 520 370 L 565 395" stroke="#991b1b" strokeWidth={5} strokeLinecap="round" />
                <line x1={535} y1={370} x2={545} y2={390} stroke="#991b1b" strokeWidth={3} strokeLinecap="round" />
              </g>
            );

          case "monocle":
            // Kính một mắt tròn mắt phải + dây xích vàng
            return (
              <g key={`feat-${idx}`}>
                <circle cx={530} cy={300} r={36} fill="rgba(255,255,255,0.25)" stroke="#d97706" strokeWidth={6} />
                <circle cx={530} cy={300} r={32} fill="none" stroke="#fef3c7" strokeWidth={2} />
                <path d="M 564 315 Q 580 380 550 480" fill="none" stroke="#d97706" strokeWidth={3} strokeDasharray="4 4" />
              </g>
            );

          case "roundGlasses":
            // Kính tròn trí thức gọng kim loại 2 mắt
            return (
              <g key={`feat-${idx}`}>
                <circle cx={430} cy={300} r={34} fill="rgba(255,255,255,0.2)" stroke="#374151" strokeWidth={5} />
                <circle cx={530} cy={300} r={34} fill="rgba(255,255,255,0.2)" stroke="#374151" strokeWidth={5} />
                <path d="M 464 300 Q 480 292 496 300" fill="none" stroke="#374151" strokeWidth={5} />
                <line x1={396} y1={300} x2={360} y2={290} stroke="#374151" strokeWidth={4} />
                <line x1={564} y1={300} x2={600} y2={290} stroke="#374151" strokeWidth={4} />
              </g>
            );

          case "aviatorGlasses":
            // Kính phi công quân sự mắt giọt nước sẫm màu
            return (
              <g key={`feat-${idx}`}>
                <path d="M 395 285 Q 430 270 460 285 C 465 330 425 350 395 330 Z" fill="#111827" stroke="#fbbf24" strokeWidth={4} />
                <path d="M 500 285 Q 530 270 565 285 C 565 330 535 350 500 330 Z" fill="#111827" stroke="#fbbf24" strokeWidth={4} />
                <line x1={458} y1={282} x2={502} y2={282} stroke="#fbbf24" strokeWidth={4} />
                <line x1={458} y1={290} x2={502} y2={290} stroke="#fbbf24" strokeWidth={3} />
              </g>
            );

          case "eyepatch":
            // Bịt mắt chột màu đen kèm dây chéo
            return (
              <g key={`feat-${idx}`}>
                <ellipse cx={430} cy={300} rx={32} ry={28} fill="#181818" stroke={INK} strokeWidth={6} />
                <line x1={360} y1={240} x2={560} y2={340} stroke="#181818" strokeWidth={6} />
              </g>
            );

          case "moleLip":
            // Nốt ruồi mép đen tròn
            return (
              <circle key={`feat-${idx}`} cx={442} cy={446} r={4.5} fill="#111827" />
            );

          case "cigar": {
            // Điếu xì gà ngậm lệch mép, có đốm lửa đỏ và khói nhẹ
            const puff = Math.sin((frame + seed) / 7) * 3;
            return (
              <g key={`feat-${idx}`} transform="translate(500 455) rotate(-12)">
                <rect x={0} y={-6} width={45} height={12} rx={3} fill="#78350f" stroke={INK} strokeWidth={3} />
                <rect x={38} y={-5} width={6} height={10} fill="#ef4444" />
                <ellipse cx={44} cy={0} rx={2} ry={4} fill="#f59e0b" />
                {/* Vệt khói nhỏ */}
                <path d={`M 46 0 Q ${52 + puff} -15 ${48 + puff} -30`} fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth={3} strokeLinecap="round" />
              </g>
            );
          }

          case "pipe": {
            // Tẩu thuốc gỗ ngậm lệch miệng
            return (
              <g key={`feat-${idx}`} transform="translate(490 460) rotate(-5)">
                <path d="M 0 0 C 20 5 35 15 42 30 L 52 30 C 56 15 40 -2 0 -4 Z" fill="#5c2c16" stroke={INK} strokeWidth={3} />
                <path d="M 40 30 L 60 30 L 56 6 C 50 6 44 15 40 30 Z" fill="#451a03" stroke={INK} strokeWidth={3} />
                <ellipse cx={48} cy={8} rx={7} ry={3} fill="#b45309" />
              </g>
            );
          }

          case "warPaint":
            // Vệt sơn đỏ chiến binh ngang gò má
            return (
              <g key={`feat-${idx}`}>
                <path d="M 370 340 L 440 355 M 375 355 L 435 370" stroke="#dc2626" strokeWidth={7} strokeLinecap="round" opacity={0.85} />
                <path d="M 520 355 L 590 340 M 525 370 L 585 355" stroke="#dc2626" strokeWidth={7} strokeLinecap="round" opacity={0.85} />
              </g>
            );

          default:
            return null;
        }
      })}
    </g>
  );
};
