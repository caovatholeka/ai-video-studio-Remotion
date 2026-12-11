// Mũ / đồ đội đầu vẽ trong hệ toạ độ đầu Open Peeps (dùng chung cho Bust và Puppet).
// Mốc: đỉnh đầu y≈40–60, tai x 270–340 y 310–400, lông mày phải y≈255–290, cằm y≈510, tâm ngang x≈470.
import React from "react";
import { INK } from "../core/palettes";

export type HeadgearId =
  | "none"
  | "hairpin" // trâm cài búi tóc
  | "helmetDome" // mũ trụ da (lính Việt)
  | "helmetSpike" // mũ sắt có chóp + tua (lính phương Bắc)
  | "helmetGeneral" // mũ tướng mạ vàng + lông vũ
  | "nonLa" // nón lá
  | "khanXep" // khăn xếp / khăn đóng
  | "muCanhChuon" // mũ cánh chuồn (quan lại)
  | "crownEast" // mũ vua phương Đông
  | "crownWest" // vương miện châu Âu
  | "tiara" // vương miện nhỏ (công chúa)
  | "wizardHat" // mũ phù thuỷ / pháp sư
  | "knightHelmet" // mũ hiệp sĩ có thanh che mũi
  | "kabuto" // mũ samurai
  | "headband" // băng đô kiếm khách (có đuôi bay)
  | "hood" // mũ trùm
  | "khanMoQua" // khăn mỏ quạ (phụ nữ Bắc Bộ xưa)
  | "policeCap" // mũ cảnh sát
  | "chefHat" // mũ đầu bếp
  | "topHat" // mũ chóp cao Victoria
  | "bowlerHat" // mũ phớt tròn quý ông Victoria
  | "custodianHelmet" // mũ bảo an cảnh sát London
  | "tienSuHeadband" // dải băng trán vỏ cây / sợi gai cài lông chim nhỏ
  | "featherCrown" // mũ lông chim Lạc Việt Đông Sơn uốn cong vút
  | "astronaut"; // mũ phi hành gia (vẽ ĐÈ lên mặt, trong suốt)

export type HeadgearProps = { id: HeadgearId; color?: string; accent?: string; frame: number; seed?: number };

const k = { stroke: INK, strokeWidth: 12, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const k8 = { ...k, strokeWidth: 8 };

export const DOME =
  "M 236 302 C 222 150 320 42 470 38 C 612 36 708 118 710 240 C 640 210 520 204 420 224 C 340 241 280 270 236 302 Z";
export const DOME_RIM = "M 236 302 C 280 270 340 241 420 224 C 520 204 640 210 710 240";
const NECK_GUARD = "M 236 302 C 226 362 238 426 262 452 L 334 432 C 318 384 314 334 322 300 Z";

// Đồ đội đầu cần vẽ TRƯỚC đầu (phía sau gáy), ví dụ cánh mũ, lưới chắn gáy.
export const HeadgearBack: React.FC<HeadgearProps> = ({ id, color, accent }) => {
  switch (id) {
    case "muCanhChuon":
      return (
        <g>
          <ellipse cx={150} cy={170} rx={150} ry={30} transform="rotate(-8 150 170)" fill={color ?? "#1f1f1f"} {...k8} />
          <ellipse cx={150} cy={170} rx={110} ry={14} transform="rotate(-8 150 170)" fill="none" stroke={accent ?? "#d9a43c"} strokeWidth={6} />
        </g>
      );
    case "hood":
      return <path d="M 330 600 C 180 520 150 240 280 100 C 380 0 600 0 700 110 C 740 160 742 220 730 260 L 660 300 C 640 420 600 520 560 600 Z" fill={color ?? "#5b4a3a"} {...k} />;
    case "khanMoQua":
      return <path d="M 250 330 C 200 420 230 520 300 560 L 340 470 Z" fill={color ?? "#2a211c"} {...k8} />;
    case "featherCrown":
      return (
        <g>
          {/* Các chùm lông chim dài uốn cong vút về sau gáy */}
          <path d="M 430 140 C 330 -10 200 -70 100 -50 C 160 0 240 50 360 160 Z" fill={accent ?? "#fbbf24"} {...k8} />
          <path d="M 450 130 C 370 -40 260 -110 140 -110 C 200 -40 300 30 400 150 Z" fill={color ?? "#d97706"} {...k8} />
          <path d="M 480 120 C 420 -70 320 -150 190 -160 C 260 -80 360 0 440 140 Z" fill={accent ?? "#fde68a"} {...k8} />
        </g>
      );
    default:
      return null;
  }
};

// Đồ đội đầu vẽ SAU đầu (đè lên tóc).
export const Headgear: React.FC<HeadgearProps> = ({ id, color, accent, frame, seed = 0 }) => {
  const sway = Math.sin((frame + seed * 13) / 9) * 6;
  switch (id) {
    case "none":
      return null;
    case "hairpin":
      return (
        <g>
          <path d="M 150 150 L 390 40" stroke={INK} strokeWidth={26} strokeLinecap="round" />
          <path d="M 150 150 L 390 40" stroke={color ?? "#d9a43c"} strokeWidth={14} strokeLinecap="round" />
          <circle cx={396} cy={37} r={20} fill={accent ?? "#b23a2b"} {...k8} />
        </g>
      );
    case "helmetDome":
      return (
        <g>
          <path d={DOME} fill={color ?? "#5a3b22"} {...k} />
          <path d={DOME_RIM} fill="none" stroke={accent ?? "#b23a2b"} strokeWidth={30} strokeLinecap="round" />
          <path d={DOME_RIM} fill="none" stroke={INK} strokeWidth={6} transform="translate(0 16)" />
          <circle cx={470} cy={40} r={22} fill={accent ?? "#b23a2b"} {...k8} />
        </g>
      );
    case "helmetSpike":
    case "helmetGeneral": {
      const gold = id === "helmetGeneral";
      const metal = color ?? (gold ? "#d9a43c" : "#7d8c9c");
      return (
        <g>
          <path d={NECK_GUARD} fill={accent ?? (gold ? "#1f3149" : "#2f4a6b")} {...k} />
          <path d={DOME} fill={metal} {...k} />
          <path d={DOME_RIM} fill="none" stroke={gold ? "#b8862f" : "#5b6977"} strokeWidth={24} strokeLinecap="round" />
          <path d="M 448 52 L 470 -48 L 492 52 Z" fill={metal} {...k8} />
          {gold ? (
            <path d={`M 470 -40 C 430 -120 ${360 + sway} -170 ${300 + sway} -150 C 380 -120 420 -80 470 -40 Z`} fill="#b23a2b" {...k8} />
          ) : (
            <path
              d={`M 470 -30 C ${420 + sway} -10 ${410 + sway} 30 430 62 C 450 34 490 34 510 62 C ${530 + sway} 30 ${520 + sway} -10 470 -30 Z`}
              fill="#b23a2b"
              {...k8}
            />
          )}
        </g>
      );
    }
    case "nonLa":
      return (
        <g>
          <path d="M 110 250 L 470 -110 L 830 196 Q 480 262 110 250 Z" fill={color ?? "#e3c67b"} {...k} />
          {[210, 330, 470, 610, 730].map((x) => (
            <line key={x} x1={470} y1={-100} x2={x} y2={x < 470 ? 248 - (470 - x) * 0.02 : 236 - (x - 470) * 0.1} stroke="#b8954a" strokeWidth={6} />
          ))}
          <path d="M 110 250 Q 480 262 830 196" fill="none" stroke={INK} strokeWidth={14} />
        </g>
      );
    case "khanXep":
      return (
        <g>
          <path d="M 245 290 C 230 160 320 66 470 60 C 615 56 705 132 708 236 C 620 206 380 214 245 290 Z" fill={color ?? "#1f2a44"} {...k} />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${255 + i * 4} ${255 - i * 45} C 380 ${185 - i * 45} 600 ${175 - i * 40} ${700 - i * 8} ${205 - i * 42}`} fill="none" stroke={accent ?? "#3c4d75"} strokeWidth={9} />
          ))}
        </g>
      );
    case "muCanhChuon":
      return (
        <g>
          <ellipse cx={330} cy={110} rx={120} ry={95} fill={color ?? "#1f1f1f"} {...k} />
          <path d="M 262 262 C 250 128 345 52 470 50 C 600 48 690 112 700 222 C 620 200 400 206 262 262 Z" fill={color ?? "#1f1f1f"} {...k} />
          <path d="M 262 262 C 400 206 620 200 700 222" fill="none" stroke={accent ?? "#d9a43c"} strokeWidth={14} />
          <ellipse cx={770} cy={150} rx={80} ry={22} transform="rotate(-6 770 150)" fill={color ?? "#1f1f1f"} {...k8} />
        </g>
      );
    case "crownEast":
      return (
        <g>
          <path d={DOME} fill={color ?? "#d9a43c"} {...k} />
          <path d={DOME_RIM} fill="none" stroke={accent ?? "#b23a2b"} strokeWidth={30} strokeLinecap="round" />
          <path d="M 330 150 C 380 100 450 90 520 100" fill="none" stroke="#b8862f" strokeWidth={10} />
          <circle cx={560} cy={150} r={30} fill={accent ?? "#b23a2b"} {...k8} />
          {/* mũ miện: tấm bình thiên + chuỗi ngọc rủ hai đầu */}
          <path d="M 230 70 L 720 30 L 732 72 L 242 112 Z" fill="#1d1a16" {...k8} />
          <path d="M 236 92 L 726 52" stroke={color ?? "#d9a43c"} strokeWidth={8} />
          {[250, 280, 690, 718].map((x, i) =>
            [0, 1, 2, 3].map((j) => (
              <circle key={`${i}-${j}`} cx={x} cy={(i < 2 ? 125 : 85) + j * 30} r={10} fill={j % 2 ? "#b23a2b" : "#d9a43c"} stroke={INK} strokeWidth={3} />
            )),
          )}
        </g>
      );
    case "crownWest":
      return (
        <g>
          <path d="M 300 150 L 290 30 L 365 95 L 430 -10 L 490 85 L 555 -10 L 610 95 L 670 30 L 660 150 Z" fill={color ?? "#e2b33c"} {...k} />
          <rect x={295} y={120} width={370} height={40} rx={8} fill={accent ?? "#c0392b"} {...k8} />
          {[340, 430, 520, 610].map((x, i) => (
            <circle key={x} cx={x} cy={140} r={13} fill={i % 2 ? "#2e86de" : "#27ae60"} stroke={INK} strokeWidth={5} />
          ))}
        </g>
      );
    case "tiara":
      return (
        <g>
          <path d="M 350 120 L 390 55 L 430 100 L 470 25 L 510 100 L 550 55 L 590 120 Z" fill={color ?? "#f2c94c"} {...k8} />
          <circle cx={470} cy={70} r={14} fill={accent ?? "#eb5ea4"} stroke={INK} strokeWidth={5} />
        </g>
      );
    case "wizardHat":
      return (
        <g>
          <path d={`M 290 175 C 360 40 420 -120 ${620 + sway} -250 C ${570 + sway * 0.5} -120 610 20 650 175 Z`} fill={color ?? "#4b2e83"} {...k} />
          <ellipse cx={470} cy={180} rx={330} ry={55} transform="rotate(-6 470 180)" fill={color ?? "#4b2e83"} {...k} />
          <path d="M 300 150 C 420 130 540 125 645 140" fill="none" stroke={accent ?? "#f2c94c"} strokeWidth={22} />
          <path d="M 470 40 l 12 26 l 28 3 l -21 19 l 6 28 l -25 -14 l -25 14 l 6 -28 l -21 -19 l 28 -3 Z" fill={accent ?? "#f2c94c"} stroke={INK} strokeWidth={4} />
        </g>
      );
    case "knightHelmet":
      return (
        <g>
          <path d={NECK_GUARD} fill={color ?? "#a7b1bb"} {...k} />
          <path d={DOME} fill={color ?? "#a7b1bb"} {...k} />
          <path d={DOME_RIM} fill="none" stroke="#6c7884" strokeWidth={22} strokeLinecap="round" />
          <rect x={560} y={205} width={30} height={160} rx={10} fill={color ?? "#a7b1bb"} {...k8} />
          <path d={`M 470 40 C 430 -60 ${380 + sway} -110 ${320 + sway} -100 C 380 -60 420 -20 470 40 Z`} fill={accent ?? "#c0392b"} {...k8} />
        </g>
      );
    case "kabuto":
      return (
        <g>
          <path d="M 236 300 C 196 336 166 386 146 440 L 334 418 C 320 370 315 330 322 300 Z" fill={color ?? "#2b2b2b"} {...k} />
          {[350, 380, 410].map((y) => (
            <path key={y} d={`M ${170 + (y - 350) * 0.5} ${y + 20} L 325 ${y}`} stroke={accent ?? "#c0392b"} strokeWidth={8} />
          ))}
          <path d={DOME} fill={color ?? "#2b2b2b"} {...k} />
          <path d={DOME_RIM} fill="none" stroke={accent ?? "#c0392b"} strokeWidth={20} strokeLinecap="round" />
          <path d="M 470 70 C 520 -50 640 -100 760 -50 C 650 -50 560 0 500 80 Z" fill="#e2b33c" {...k8} />
          <path d="M 470 70 C 420 -50 300 -100 180 -50 C 290 -50 380 0 440 80 Z" fill="#e2b33c" {...k8} />
        </g>
      );
    case "headband": {
      const c = color ?? "#c0392b";
      return (
        <g>
          <path d={`M 262 262 C 200 ${300 + sway} 150 ${330 + sway * 2} ${90 + sway} ${380 + sway * 2}`} fill="none" stroke={INK} strokeWidth={36} strokeLinecap="round" />
          <path d={`M 262 262 C 200 ${300 + sway} 150 ${330 + sway * 2} ${90 + sway} ${380 + sway * 2}`} fill="none" stroke={c} strokeWidth={22} strokeLinecap="round" />
          <path d={`M 262 262 C 210 ${270 - sway} 160 ${270 - sway * 2} ${100 - sway} ${300 - sway}`} fill="none" stroke={INK} strokeWidth={36} strokeLinecap="round" />
          <path d={`M 262 262 C 210 ${270 - sway} 160 ${270 - sway * 2} ${100 - sway} ${300 - sway}`} fill="none" stroke={c} strokeWidth={22} strokeLinecap="round" />
          <path d="M 258 270 C 350 222 520 200 706 222" fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" />
          <path d="M 258 270 C 350 222 520 200 706 222" fill="none" stroke={c} strokeWidth={32} strokeLinecap="round" />
        </g>
      );
    }
    case "hood":
      return <path d="M 280 330 C 250 200 330 60 480 52 C 620 46 720 130 730 250 C 650 205 520 196 420 215 C 340 232 300 280 280 330 Z" fill={color ?? "#5b4a3a"} {...k} />;
    case "khanMoQua":
      return (
        <g>
          <path d="M 238 330 C 214 170 320 52 470 46 C 612 40 706 120 716 226 C 640 206 520 200 430 216 C 340 232 280 272 238 330 Z" fill={color ?? "#2a211c"} {...k} />
          <path d="M 420 75 L 500 -40 L 570 80 Z" fill={color ?? "#2a211c"} {...k8} />
        </g>
      );
    case "policeCap":
      return (
        <g>
          <path d="M 250 230 C 236 120 330 56 470 54 C 604 54 694 108 702 190 L 692 214 C 600 196 380 196 250 230 Z" fill={color ?? "#1f3a5f"} {...k} />
          <path d="M 252 226 C 380 194 600 194 694 212" fill="none" stroke={INK} strokeWidth={26} />
          <path d="M 560 206 Q 700 196 780 238 Q 690 254 556 232 Z" fill={INK} {...k8} />
          <path d="M 500 110 l 22 14 l 0 28 l -22 16 l -22 -16 l 0 -28 Z" fill={accent ?? "#e2b33c"} stroke={INK} strokeWidth={5} />
        </g>
      );
    case "chefHat":
      return (
        <g>
          <path d="M 310 230 L 300 130 C 220 110 230 -10 330 -6 C 350 -84 480 -92 505 -26 C 570 -92 700 -60 668 32 C 740 52 728 146 650 146 L 650 220 C 540 200 420 205 310 230 Z" fill={color ?? "#ffffff"} {...k} />
          <path d="M 310 200 C 420 175 540 172 650 190" fill="none" stroke={INK} strokeWidth={8} />
        </g>
      );
    case "topHat":
      return (
        <g>
          {/* Mũ chóp cao Victoria */}
          {/* Vành mũ cong nhẹ */}
          <path d="M 220 230 Q 470 195 720 220 Q 470 240 220 230 Z" fill={color ?? "#16161a"} {...k} />
          {/* Thân chóp cao ống trụ */}
          <path d="M 310 210 L 330 -110 Q 470 -130 610 -110 L 630 210 Z" fill={color ?? "#16161a"} {...k} />
          {/* Đỉnh phẳng */}
          <ellipse cx={470} cy={-110} rx={140} ry={20} fill={color ?? "#16161a"} {...k8} />
          {/* Dải ruy băng lụa */}
          <path d="M 315 160 Q 470 145 625 160 L 630 210 Q 470 195 310 210 Z" fill={accent ?? "#9b1d20"} {...k8} />
        </g>
      );
    case "bowlerHat":
      return (
        <g>
          {/* Mũ phớt tròn quý ông Victoria (Bowler / Derby) */}
          {/* Vành mũ uốn hai bên */}
          <path d="M 230 225 Q 470 195 710 225 Q 470 242 230 225 Z" fill={color ?? "#2a2421"} {...k} />
          {/* Vòm tròn đỉnh mũ */}
          <path d="M 310 210 C 310 70 630 70 630 210 Z" fill={color ?? "#2a2421"} {...k} />
          {/* Dải ruy băng */}
          <path d="M 310 180 Q 470 165 630 180 L 630 210 Q 470 195 310 210 Z" fill={accent ?? "#3b342f"} {...k8} />
        </g>
      );
    case "custodianHelmet":
      return (
        <g>
          {/* Mũ bảo an cảnh sát London (Custodian helmet) */}
          {/* Chỏm tháp vòm cao */}
          <path d="M 260 220 C 260 50 380 -40 470 -50 C 560 -40 680 50 680 220 Z" fill={color ?? "#141c2b"} {...k} />
          {/* Đỉnh chóp hoa đồng */}
          <path d="M 456 -50 L 470 -80 L 484 -50 Z" fill={accent ?? "#d9a43c"} {...k8} />
          {/* Vành mũ trước */}
          <path d="M 260 220 Q 470 190 680 220 Q 470 236 260 220 Z" fill={INK} {...k} />
          {/* Huy hiệu cảnh sát ngôi sao / giọt nước ở giữa trán */}
          <path d="M 470 100 L 492 130 L 470 160 L 448 130 Z" fill={accent ?? "#d9a43c"} stroke={INK} strokeWidth={4} />
          <circle cx={470} cy={130} r={6} fill="#ffffff" />
        </g>
      );
    case "tienSuHeadband":
      return (
        <g>
          {/* Băng buộc trán bằng vỏ cây / sợi gai bện */}
          {/* mép trước ≤ y 236 để không che lông mày (y≈255–290) */}
          <path d="M 240 196 Q 470 156 700 196 L 702 236 Q 470 196 238 236 Z" fill={color ?? "#78350f"} {...k} />
          <ellipse cx={270} cy={216} rx={18} ry={12} fill={accent ?? "#b45309"} {...k8} />
          <path d="M 270 206 C 250 136 230 76 220 36 C 240 66 260 126 275 206 Z" fill={accent ?? "#fbbf24"} {...k8} />
        </g>
      );
    case "featherCrown":
      return (
        <g>
          {/* Vành mũ trán đúc hoa văn Đông Sơn — mép trước ≤ y 236 để không che lông mày */}
          <path d="M 235 186 Q 470 146 705 186 L 708 236 Q 470 196 232 236 Z" fill={color ?? "#b45309"} {...k} />
          <path d="M 250 214 Q 470 174 690 214" fill="none" stroke={accent ?? "#fbbf24"} strokeWidth={8} strokeDasharray="14 12" />
          {/* Chùm lông vũ phía trước đầu vươn lên cao */}
          <path d="M 460 190 C 470 40 430 -60 380 -140 C 440 -60 480 30 490 190 Z" fill={accent ?? "#fef08a"} {...k8} />
          <path d="M 500 190 C 530 50 510 -50 460 -130 C 510 -50 540 40 530 190 Z" fill={color ?? "#d97706"} {...k8} />
          <path d="M 540 200 C 590 80 600 -10 560 -80 C 600 -10 600 70 565 200 Z" fill={accent ?? "#fbbf24"} {...k8} />
        </g>
      );
    case "astronaut":
      return (
        <g>
          <circle cx={470} cy={300} r={340} fill={color ?? "#bfe6ff"} opacity={0.22} />
          <circle cx={470} cy={300} r={340} fill="none" stroke={INK} strokeWidth={14} />
          <circle cx={470} cy={300} r={325} fill="none" stroke={accent ?? "#dfe6ee"} strokeWidth={18} />
          <path d="M 610 70 C 680 110 730 170 750 240" fill="none" stroke="#ffffff" strokeWidth={22} strokeLinecap="round" opacity={0.85} />
        </g>
      );
    default:
      return null;
  }
};
