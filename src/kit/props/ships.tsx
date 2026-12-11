// Thuyền: chiến thuyền buồm lớn (HanShip — phương Bắc) và thuyền nhẹ chèo tay (VietBoat). Mũi hướng PHẢI.
// Lính trên thuyền là Bust; đổi trang phục bằng prop crewCostume/commanderCostume.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { FaceType } from "react-peeps";
import { C } from "../core/palettes";
import { Bust, placeBust } from "../characters/bust/Bust";
import type { CostumeId } from "../characters/bust/costumes";
import { Flag } from "./props";
import { Flames } from "../effects/effects";

const ink = { stroke: C.ink, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// Toạ độ cục bộ: rộng ~640, mép nước y = 430, đáy thuyền y ≈ 470.
export const HAN_SHIP = { width: 640, waterline: 430, bottom: 470 };

export const HanShip: React.FC<{
  commander?: boolean;
  commanderFace?: FaceType;
  commanderTalking?: boolean;
  scared?: boolean;
  damage?: number;
  fire?: number;
  crewCostume?: CostumeId;
  commanderCostume?: CostumeId;
  seed?: number;
}> = ({ commander, commanderFace, commanderTalking, scared, damage = 0, fire = 0, seed = 0, crewCostume = "bacLinh", commanderCostume = "bacTuong" }) => {
  const battens = [0.18, 0.36, 0.54, 0.72, 0.9].map((t) => ({
    x1: 290 - 10 * t,
    y1: 40 + 222 * t,
    x2: 510 + 30 * t,
    y2: 20 + 235 * t,
  }));
  const crewFaces: FaceType[] = scared ? ["Fear", "ConcernedFear", "Hectic", "Awe"] : ["Suspicious", "Serious", "Contempt", "Driven"];
  const crewX = [250, 320, 480, 555];
  return (
    <g>
      {/* cột buồm, buồm và cờ */}
      <rect x={392} y={-20} width={16} height={310} fill={C.woodDark} {...ink} strokeWidth={5} />
      <path d="M 290 40 L 510 20 L 540 255 L 280 262 Z" fill="#eadcb8" {...ink} />
      {battens.map((b, i) => (
        <line key={i} x1={b.x1} y1={b.y1} x2={b.x2} y2={b.y2} stroke={C.woodDark} strokeWidth={6} />
      ))}
      <Flag x={408} y={-20} w={90} h={56} color={C.hanBlue} text="漢" textColor="#f2f2f2" seed={seed} />

      {/* lính trên boong (đứng sau mạn thuyền) */}
      {crewX.map((x, i) => (
        <g key={i}>
          {i % 2 === 0 && (
            <g>
              <line x1={x + 34} y1={290} x2={x + 34} y2={scared ? 140 : 70} stroke={C.woodDark} strokeWidth={7} />
              <path d={`M ${x + 34} ${scared ? 105 : 35} l 9 35 l -18 0 Z`} fill="#c9cfd4" stroke={C.ink} strokeWidth={4} />
            </g>
          )}
          <Bust
            costume={crewCostume}
            face={crewFaces[(i + seed) % 4]}
            flip={i === 3 && scared}
            seed={seed * 5 + i}
            headTilt={scared ? Math.sin(i * 2 + seed) * 8 : 0}
            transform={placeBust(x, 268, 0.19)}
          />
        </g>
      ))}

      {/* đài chỉ huy phía đuôi */}
      {commander && (
        <g>
          <line x1={38} y1={300} x2={38} y2={-90} stroke={C.woodDark} strokeWidth={10} />
          <Flag x={38} y={-90} w={110} h={72} color={C.hanBlueDark} text="劉" textColor={C.gold} seed={seed + 3} />
          <Bust
            costume={commanderCostume}
            face={commanderFace}
            talkFace="VeryAngry"
            talking={commanderTalking}
            seed={seed + 9}
            transform={placeBust(118, 196, 0.24)}
          />
        </g>
      )}
      <path d="M 18 300 L 18 196 L 212 196 L 212 300 Z" fill="#8a5a33" {...ink} />
      <rect x={10} y={176} width={210} height={16} fill={C.woodDark} {...ink} strokeWidth={5} />
      {[30, 75, 120, 165, 205].map((x) => (
        <rect key={x} x={x - 5} y={190} width={10} height={14} fill={C.woodDark} />
      ))}
      <rect x={45} y={225} width={40} height={36} fill="#3b2412" {...ink} strokeWidth={5} />
      <rect x={140} y={225} width={40} height={36} fill="#3b2412" {...ink} strokeWidth={5} />

      {/* thân thuyền */}
      <path
        d="M 0 300 L 640 285 C 628 340 605 400 565 440 C 420 470 200 472 85 448 C 40 405 15 355 0 300 Z"
        fill={C.wood}
        {...ink}
      />
      <path d="M 0 300 L 640 285 L 640 266 L 0 281 Z" fill={C.woodDark} {...ink} strokeWidth={5} />
      <path d="M 25 345 C 200 357 450 355 615 338 M 55 395 C 220 410 450 407 590 392" fill="none" stroke={C.woodDark} strokeWidth={5} />
      <circle cx={585} cy={325} r={20} fill="#fff" {...ink} strokeWidth={5} />
      <circle cx={591} cy={325} r={9} fill={C.ink} />
      <path d="M 562 312 Q 585 296 608 310" fill="none" stroke={C.red} strokeWidth={6} />

      {/* hư hại: vết nứt và lỗ thủng */}
      {damage > 0 && (
        <g opacity={damage}>
          <path d="M 300 470 L 318 430 L 300 405 L 330 380 L 315 350 M 318 430 L 350 420 M 300 405 L 270 395" fill="none" stroke={C.ink} strokeWidth={6} />
          <path d="M 470 465 L 455 430 L 480 410 L 462 375 M 455 430 L 425 440" fill="none" stroke={C.ink} strokeWidth={6} />
          <path d="M 280 470 L 300 440 L 330 455 L 352 432 L 372 470 Z" fill="#2a1a10" {...ink} strokeWidth={5} />
        </g>
      )}

      {/* lửa cháy trên buồm, đuôi và boong */}
      <Flames x={420} y={200} size={70} intensity={fire} seed={seed + 1} />
      <Flames x={190} y={188} size={42} intensity={Math.max(0, fire - 0.2) * 1.25} seed={seed + 4} />
      <Flames x={540} y={280} size={50} intensity={Math.max(0, fire - 0.35) * 1.5} seed={seed + 7} />
    </g>
  );
};

// Thuyền nhẹ: rộng ~430, mép nước y = 96.
export const VIET_BOAT = { width: 430, waterline: 96 };

export const VietBoat: React.FC<{ seed?: number; faces?: FaceType[]; rowSpeed?: number; flagText?: string; crewCostume?: CostumeId; flagColor?: string }> = ({
  crewCostume = "vnLinh",
  flagColor = C.red,
  seed = 0,
  faces = ["Driven", "Serious", "Driven"],
  rowSpeed = 0.3,
  flagText = "吳",
}) => {
  const frame = useCurrentFrame();
  const rowers = [140, 230, 320];
  return (
    <g>
      <line x1={30} y1={60} x2={30} y2={-120} stroke={C.woodDark} strokeWidth={8} />
      <Flag x={30} y={-120} w={84} h={58} color={flagColor} text={flagText} seed={seed} />
      {rowers.map((x, i) => (
        <Bust key={i} costume={crewCostume} face={faces[i % faces.length]} seed={seed * 3 + i} transform={placeBust(x, 70, 0.11)} />
      ))}
      <path d="M 0 60 L 430 48 C 410 82 380 100 345 106 L 75 110 C 40 100 15 85 0 60 Z" fill={C.wood} {...ink} strokeWidth={6} />
      <path d="M 0 60 L 430 48 L 428 38 L 2 50 Z" fill={C.red} {...ink} strokeWidth={5} />
      {rowers.map((x, i) => {
        const a = 28 * Math.sin(frame * rowSpeed + i * 0.4 + seed);
        return (
          <g key={`oar${i}`} transform={`rotate(${a} ${x + 30} 58)`}>
            <line x1={x + 30} y1={58} x2={x - 70} y2={122} stroke={C.woodDark} strokeWidth={8} strokeLinecap="round" />
            <path d={`M ${x - 70} 122 l -26 12 l 6 10 l 26 -12 Z`} fill={C.woodDark} />
          </g>
        );
      })}
    </g>
  );
};
