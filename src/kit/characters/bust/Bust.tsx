// Nhân vật BÁN THÂN: đầu Open Peeps (react-peeps) + thân vẽ theo trang phục trong costumes.ts.
// Hệ toạ độ "unit" của Open Peeps: đầu x 250–670 y 50–520, cổ (470, 560), vai y≈600, đáy thân y≈1215.
import React from "react";
import { useCurrentFrame } from "remotion";
import Head from "react-peeps/lib/peeps/head";
import type { AccessoryType, FaceType, FacialHairType, HairType } from "react-peeps";
import { INK } from "../../core/palettes";
import { mirrorPath } from "../../core/anim";
import { Headgear, HeadgearBack } from "../headgear";
import { FaceFeatures, FaceFeatureId } from "../features";
import { COSTUMES, CostumeDef, CostumeId, EmblemKind } from "./costumes";

const SW = 12;
const ink = { stroke: INK, strokeWidth: SW, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const ink8 = { ...ink, strokeWidth: 8 };

export const P = {
  TORSO: "M 330 595 C 220 605 150 635 125 720 L 100 1215 L 840 1215 L 815 720 C 790 635 720 605 610 595 Z",
  NECK: "M 405 430 L 400 640 L 545 640 L 545 430 Z",
  ARM_SEAM: "M 205 760 C 195 900 195 1050 200 1215",
  ARMOR: "M 225 655 C 330 705 610 705 715 655 L 738 1075 L 202 1075 Z",
  PAULDRON: "M 108 735 C 100 640 200 600 300 612 C 332 650 332 722 300 772 C 240 802 160 802 108 772 Z",
  CAPE: "M 300 600 C 140 640 50 800 20 1215 L 920 1215 C 890 800 800 640 640 600 Z",
  BELT: "M 200 1060 L 740 1060 L 742 1118 L 198 1118 Z",
  HIGH_COLLAR: "M 300 650 C 200 540 200 380 250 300 L 360 430 C 350 520 370 580 420 620 Z",
};

export type HoldItem = "none" | "sword" | "torch" | "staff" | "scroll" | "flag" | "fist" | "lantern";

export interface BustProps {
  costume: CostumeId | CostumeDef;
  face?: FaceType;
  talkFace?: FaceType; // mặt luân phiên khi đang nói
  talking?: boolean;
  hair?: HairType;
  facialHair?: FacialHairType;
  accessory?: AccessoryType;
  features?: FaceFeatureId[];
  skin?: string;
  flip?: boolean; // mặc định nhìn sang PHẢI; flip để nhìn sang trái
  headTilt?: number; // độ, + = cúi về trước
  raise?: number; // 0..1 — tay phải giơ lên
  hold?: HoldItem; // vật cầm ở tay giơ
  backProp?: "sword" | "spear" | "none";
  seed?: number;
  transform?: string;
}

const resolve = (c: CostumeId | CostumeDef): CostumeDef => (typeof c === "string" ? (COSTUMES[c] as CostumeDef) : c);

const Scales: React.FC<{ id: string; color: string }> = ({ id, color }) => (
  <pattern id={id} width={56} height={36} patternUnits="userSpaceOnUse">
    <path d="M 0 0 Q 28 44 56 0" fill="none" stroke={color} strokeWidth={5} />
  </pattern>
);

const Collar: React.FC<{ c: NonNullable<CostumeDef["collar"]>; torso: string; skin: string }> = ({ c, torso, skin }) => {
  const inner = c.inner ?? "#f4ead3";
  const band = c.band ?? torso;
  switch (c.style) {
    case "cross":
      return (
        <>
          <path d="M 400 598 L 470 690 L 545 598 Z" fill={inner} {...ink} />
          <path d="M 515 592 L 560 592 L 500 680 L 470 662 Z" fill={band} {...ink} />
          <path d="M 380 592 L 425 592 L 615 850 L 580 872 Z" fill={band} {...ink} />
        </>
      );
    case "v":
      return <path d="M 392 596 L 470 740 L 548 596 Z" fill={inner === "skin" ? skin : inner} {...ink} />;
    case "round":
      return <path d="M 372 598 C 390 670 550 670 568 598 Z" fill={inner} {...ink} />;
    case "mandarin":
      return (
        <>
          <path d="M 392 560 L 392 622 C 440 640 500 640 548 622 L 548 560 C 500 578 440 578 392 560 Z" fill={band} {...ink} />
          <path d="M 500 640 C 560 670 610 720 640 790" fill="none" {...ink8} />
        </>
      );
    case "suit":
      return (
        <>
          <path d="M 398 598 L 470 780 L 542 598 Z" fill={inner} {...ink} />
          {c.tie && <path d="M 452 625 L 488 625 L 505 770 L 470 830 L 435 770 Z" fill={c.tie} {...ink8} />}
          <path d="M 375 594 L 470 820 L 420 850 L 290 650 Z" fill={torso} {...ink} />
          <path d={mirrorPath("M 375 594 L 470 820 L 420 850 L 290 650 Z")} fill={torso} {...ink} />
        </>
      );
    case "shirt":
      return (
        <>
          <path d="M 395 596 L 470 650 L 545 596 Z" fill={skin} {...ink8} />
          <path d="M 392 588 L 430 680 L 470 640 Z" fill={inner} {...ink8} />
          <path d={mirrorPath("M 392 588 L 430 680 L 470 640 Z")} fill={inner} {...ink8} />
          <path d="M 470 660 L 470 1215" fill="none" {...ink8} />
        </>
      );
    case "yem":
      return (
        <>
          <path d="M 352 600 L 470 840 L 588 600 Z" fill={inner} {...ink} />
          <path d="M 352 600 L 440 1215 M 588 600 L 500 1215" fill="none" stroke={band} strokeWidth={34} />
          <path d="M 352 600 L 440 1215 M 588 600 L 500 1215" fill="none" {...ink8} />
        </>
      );
    default:
      return null;
  }
};

const Emblem: React.FC<{ kind: EmblemKind; fill: string; trim: string; frame: number }> = ({ kind, fill, trim, frame }) => {
  switch (kind) {
    case "mirror":
      return (
        <>
          <circle cx={470} cy={870} r={72} fill={fill} {...ink} />
          <circle cx={470} cy={870} r={42} fill="none" stroke={INK} strokeWidth={6} />
        </>
      );
    case "square":
      return (
        <>
          <rect x={385} y={780} width={170} height={160} fill={fill} {...ink} />
          <rect x={410} y={805} width={120} height={110} fill="none" stroke={trim} strokeWidth={8} />
          <path d="M 430 880 C 450 830 500 830 510 860 C 520 890 480 900 470 880" fill="none" stroke={trim} strokeWidth={8} />
        </>
      );
    case "dragon":
      return (
        <>
          <circle cx={470} cy={880} r={95} fill={trim} {...ink} />
          <path d="M 410 920 C 380 840 470 800 510 850 C 550 900 490 950 455 915 C 432 892 462 862 486 878" fill="none" stroke={fill} strokeWidth={16} strokeLinecap="round" />
          <circle cx={512} cy={846} r={9} fill={fill} />
        </>
      );
    case "tabard":
      return (
        <>
          <path d="M 335 640 L 605 640 L 645 1215 L 295 1215 Z" fill={fill} {...ink} />
          <path d="M 455 700 L 485 700 L 485 1000 L 455 1000 Z M 375 790 L 565 790 L 565 822 L 375 822 Z" fill={trim} />
        </>
      );
    case "star":
      return (
        <path d="M 620 760 l 14 30 l 33 4 l -24 23 l 7 33 l -30 -16 l -30 16 l 7 -33 l -24 -23 l 33 -4 Z" fill={fill} {...ink8} />
      );
    case "badge":
      return <path d="M 600 770 L 650 770 C 655 800 650 830 625 850 C 600 830 595 800 600 770 Z" fill={fill} {...ink8} />;
    case "buttons":
      return (
        <>
          {[760, 860, 960, 1060].map((y) => (
            <circle key={y} cx={470} cy={y} r={14} fill={fill} stroke={INK} strokeWidth={5} />
          ))}
        </>
      );
    case "doubleButtons":
      return (
        <>
          {[760, 860, 960, 1060].flatMap((y) => [
            <circle key={`a${y}`} cx={410} cy={y} r={13} fill={fill} stroke={INK} strokeWidth={4} />,
            <circle key={`b${y}`} cx={530} cy={y} r={13} fill={fill} stroke={INK} strokeWidth={4} />,
          ])}
        </>
      );
    case "panel":
      return (
        <>
          <rect x={380} y={760} width={180} height={130} rx={16} fill={fill} {...ink8} />
          {[["#e74c3c", 420], ["#2ecc71", 470], ["#3498db", 520]].map(([c, x]) => (
            <circle key={x as number} cx={x as number} cy={800} r={13} fill={c as string} stroke={INK} strokeWidth={4} opacity={(frame / 8 + (x as number)) % 3 < 2 ? 1 : 0.4} />
          ))}
          <rect x={405} y={835} width={130} height={14} rx={6} fill={INK} />
          <path d="M 560 860 C 640 900 650 1000 600 1080" fill="none" stroke="#9aa5b1" strokeWidth={22} />
        </>
      );
    case "pocketPens":
      return (
        <>
          <path d="M 575 740 L 590 700 M 610 740 L 618 690" stroke="#2e86de" strokeWidth={12} strokeLinecap="round" />
          <path d="M 640 740 L 650 705" stroke="#c0392b" strokeWidth={12} strokeLinecap="round" />
          <rect x={560} y={740} width={110} height={90} fill={fill} {...ink8} />
        </>
      );
    case "lamellar":
      return (
        <>
          {[730, 780, 830, 880, 930, 980, 1030].map((y) => (
            <g key={y}>
              <path d={`M 215 ${y} L 725 ${y}`} stroke={INK} strokeWidth={6} />
              {[260, 340, 420, 500, 580, 660].map((x) => (
                <circle key={x} cx={x} cy={y + 22} r={7} fill={fill} />
              ))}
            </g>
          ))}
        </>
      );
    case "patches":
      return (
        <>
          <rect x={250} y={900} width={86} height={74} transform="rotate(8 293 937)" fill={fill} {...ink8} />
          <path d="M 262 912 l 66 10 M 258 960 l 66 10" stroke="#e8dcc0" strokeWidth={4} strokeDasharray="8 8" />
          <rect x={590} y={1000} width={74} height={64} transform="rotate(-10 627 1032)" fill={fill} {...ink8} />
        </>
      );
    case "jewel":
      return <circle cx={470} cy={680} r={24} fill={fill} stroke={trim === fill ? INK : trim} strokeWidth={8} />;
    case "necklace":
      return (
        <>
          {Array.from({ length: 13 }, (_, i) => {
            const a = Math.PI * (0.12 + (0.76 * i) / 12);
            return <circle key={i} cx={470 - Math.cos(a) * 150} cy={600 + Math.sin(a) * 130} r={14} fill={fill} stroke={INK} strokeWidth={4} />;
          })}
        </>
      );
    case "neon":
      return (
        <>
          <path d="M 210 760 L 205 1215 M 730 760 L 735 1215" stroke={fill} strokeWidth={12} opacity={0.6 + 0.4 * Math.abs(Math.sin(frame / 6))} />
          <path d="M 300 900 L 640 900" stroke={trim} strokeWidth={10} opacity={0.6 + 0.4 * Math.abs(Math.cos(frame / 7))} />
        </>
      );
    default:
      return null;
  }
};

const BackProp: React.FC<{ kind: "sword" | "spear" }> = ({ kind }) =>
  kind === "spear" ? (
    <g>
      <rect x={812} y={120} width={20} height={1100} fill="#7a4b2a" {...ink8} />
      <path d="M 822 -60 L 852 90 L 822 135 L 792 90 Z" fill="#c9cfd4" {...ink8} />
      <path d="M 800 140 L 844 140" stroke="#b23a2b" strokeWidth={18} strokeLinecap="round" />
    </g>
  ) : (
    <g transform="rotate(-28 250 560)">
      <rect x={232} y={330} width={36} height={190} rx={10} fill="#3b2412" {...ink8} />
      <rect x={190} y={515} width={120} height={28} rx={8} fill="#d9a43c" {...ink8} />
      <rect x={228} y={540} width={44} height={600} fill="#2b2b2b" {...ink8} />
    </g>
  );

const HeldItem: React.FC<{ item: HoldItem; frame: number }> = ({ item, frame }) => {
  const flick = 1 + 0.15 * Math.sin(frame * 0.8);
  switch (item) {
    case "sword":
      return (
        <>
          <path d="M 712 1062 L 740 1062 L 740 1380 L 726 1430 L 712 1380 Z" fill="#dfe4e8" {...ink8} />
          <rect x={672} y={1036} width={108} height={24} rx={8} fill="#d9a43c" {...ink8} />
        </>
      );
    case "torch":
      return (
        <>
          <rect x={712} y={1030} width={28} height={300} fill="#7a4b2a" {...ink8} />
          <g transform={`translate(726 1330) scale(1 ${flick})`}>
            <path d="M -50 0 C -60 60 -20 120 0 170 C 20 120 60 60 50 0 Z" fill="#e0602a" {...ink8} />
            <path d="M -25 0 C -30 50 -10 90 0 115 C 10 90 30 50 25 0 Z" fill="#f8d34b" />
          </g>
        </>
      );
    case "staff":
      return (
        <>
          <rect x={714} y={700} width={24} height={720} fill="#7a4b2a" {...ink8} />
          <circle cx={726} cy={1440} r={46} fill="#7fd3ff" {...ink8} opacity={0.7 + 0.3 * Math.sin(frame / 5)} />
        </>
      );
    case "scroll":
      return (
        <>
          <rect x={650} y={1040} width={150} height={210} fill="#f3e6c8" {...ink8} />
          <rect x={636} y={1030} width={178} height={26} rx={12} fill="#7a4b2a" {...ink8} />
          <rect x={636} y={1240} width={178} height={26} rx={12} fill="#7a4b2a" {...ink8} />
        </>
      );
    case "flag":
      return (
        <>
          <rect x={714} y={1030} width={22} height={420} fill="#5a3519" {...ink8} />
          <path d={`M 736 1300 L 900 ${1320 + Math.sin(frame / 4) * 12} L 736 1440 Z`} fill="#b23a2b" {...ink8} />
        </>
      );
    case "lantern":
      return (
        <>
          <line x1={726} y1={1040} x2={726} y2={1110} stroke={INK} strokeWidth={6} />
          <ellipse cx={726} cy={1180} rx={70} ry={80} fill="#e2482f" {...ink8} />
          <ellipse cx={726} cy={1180} rx={40} ry={56} fill="#ffd36b" opacity={0.6 + 0.3 * Math.sin(frame / 4)} />
        </>
      );
    default:
      return null;
  }
};

const RaisedArm: React.FC<{ raise: number; sleeve: string; skin: string; hold: HoldItem; frame: number }> = ({ raise, sleeve, skin, hold, frame }) => (
  <g transform={`rotate(${-158 * raise} 726 690)`}>
    <HeldItem item={hold} frame={frame} />
    <rect x={678} y={668} width={96} height={330} rx={44} fill={sleeve} {...ink} />
    <circle cx={726} cy={1010} r={44} fill={skin} {...ink} />
  </g>
);

const Ghost: React.FC<{ frame: number; seed: number; fill: string }> = ({ frame, seed, fill }) => {
  const s = Math.sin((frame + seed * 9) / 12);
  return (
    <g transform={`rotate(${s * 3} 470 1215)`}>
      <path
        d={`M 470 20 C 270 20 190 200 195 420 C 198 640 120 900 ${90 + s * 20} 1215 L ${850 + s * 20} 1215 C 800 900 742 640 745 420 C 750 200 670 20 470 20 Z`}
        fill={fill}
        {...ink}
      />
      <ellipse cx={400} cy={330} rx={34} ry={50} fill={INK} />
      <ellipse cx={560} cy={320} rx={34} ry={50} fill={INK} />
      <ellipse cx={485} cy={450} rx={34} ry={44 + s * 10} fill={INK} />
    </g>
  );
};

// Bản <g> để nhúng vào SVG lớn của cảnh.
export const Bust: React.FC<BustProps> = (p) => {
  const frame = useCurrentFrame();
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const c = resolve(p.costume);
  const seed = p.seed ?? 0;
  const breath = Math.sin((frame + seed * 23) / 15);
  const skin = p.skin ?? c.skin ?? "#ffffff";
  const baseFace = p.face ?? c.face ?? "Calm";
  const face = p.talking && p.talkFace && Math.floor((frame + seed) / 5) % 2 === 1 ? p.talkFace : baseFace;
  const sleeve = c.sleeve ?? c.torso;
  const backProp = p.backProp ?? c.backProp ?? "none";
  const hg = c.headgear ?? "none";
  const hgProps = { id: hg, color: c.headgearColor, accent: c.headgearAccent, frame, seed };

  if (c.special === "ghost") {
    return (
      <g transform={p.transform}>
        <g transform={p.flip ? "translate(940 0) scale(-1 1)" : undefined}>
          <Ghost frame={frame} seed={seed} fill={c.torso} />
        </g>
      </g>
    );
  }

  return (
    <g transform={p.transform}>
      <g transform={p.flip ? "translate(940 0) scale(-1 1)" : undefined}>
        {backProp !== "none" && <BackProp kind={backProp} />}
        <g transform={`translate(0 ${breath * 2})`}>
          {c.armor && (
            <defs>
              <Scales id={`sc${uid}`} color={c.armor.trim} />
            </defs>
          )}
          {c.cape && <path d={P.CAPE} fill={c.cape} {...ink} />}
          {c.cape && c.capeLining && <path d="M 300 600 C 200 640 140 760 120 900 L 200 900 C 220 780 260 690 330 640 Z" fill={c.capeLining} {...ink8} />}
          {c.capeHighCollar && (
            <>
              <path d={P.HIGH_COLLAR} fill={c.capeLining ?? c.cape} {...ink} />
              <path d={mirrorPath(P.HIGH_COLLAR)} fill={c.capeLining ?? c.cape} {...ink} />
            </>
          )}
          <path d={P.NECK} fill={skin} {...ink} />
          <path d={P.TORSO} fill={c.torso} {...ink} />
          {c.armor && (
            <>
              <path d={P.ARMOR} fill={c.armor.fill} {...ink} />
              <path d={P.ARMOR} fill={`url(#sc${uid})`} opacity={0.85} />
              <path d={P.ARMOR} fill="none" {...ink} />
            </>
          )}
          {c.strap && <path d="M 250 640 L 300 615 L 760 1060 L 715 1100 Z" fill={c.strap} {...ink8} />}
          {(c.emblems ?? []).filter((e) => e.kind === "tabard" || e.kind === "lamellar").map((e, i) => (
            <Emblem key={`u${i}`} kind={e.kind} fill={e.fill ?? "#fff"} trim={e.trim ?? e.fill ?? INK} frame={frame} />
          ))}
          {c.collar && c.collar.style !== "none" && <Collar c={c.collar} torso={c.torso} skin={skin} />}
          {(c.emblems ?? []).filter((e) => e.kind !== "tabard" && e.kind !== "lamellar").map((e, i) => (
            <Emblem key={`o${i}`} kind={e.kind} fill={e.fill ?? "#fff"} trim={e.trim ?? e.fill ?? INK} frame={frame} />
          ))}
          {c.scarf && (
            <>
              <path d="M 470 640 L 425 790 L 465 778 Z" fill={c.scarf} {...ink8} />
              <path d="M 480 640 L 530 770 L 552 742 Z" fill={c.scarf} {...ink8} />
              <path d="M 395 598 L 545 598 L 500 650 L 450 655 Z" fill={c.scarf} {...ink8} />
            </>
          )}
          {c.belt && (
            <>
              <path d={P.BELT} fill={c.belt.fill} {...ink8} />
              {c.belt.buckle && <rect x={432} y={1052} width={76} height={74} rx={10} fill={c.belt.buckle} {...ink8} />}
              {c.belt.tails && <path d="M 560 1110 L 600 1215 M 610 1110 L 660 1210" stroke={c.belt.fill} strokeWidth={26} strokeLinecap="round" />}
            </>
          )}
          <path d={P.ARM_SEAM} fill="none" {...ink} />
          {p.raise !== undefined ? (
            <RaisedArm raise={p.raise} sleeve={sleeve} skin={skin} hold={p.hold ?? "sword"} frame={frame} />
          ) : (
            <path d={mirrorPath(P.ARM_SEAM)} fill="none" {...ink} />
          )}
          {c.pauldrons && (
            <>
              {[P.PAULDRON, mirrorPath(P.PAULDRON)].map((d, i) => (
                <g key={i}>
                  <path d={d} fill={c.pauldrons!.fill} {...ink} />
                  <path
                    d={i === 0 ? "M 130 700 C 180 680 250 680 300 700" : mirrorPath("M 130 700 C 180 680 250 680 300 700")}
                    fill="none"
                    stroke={c.pauldrons!.trim}
                    strokeWidth={8}
                  />
                </g>
              ))}
            </>
          )}
        </g>
        <g transform={`translate(0 ${breath * 4}) rotate(${(p.headTilt ?? 0) + (p.talking ? Math.sin((frame + seed * 7) / 4.5) * 1.8 : Math.sin((frame + seed * 13) / 45) * 1)} 470 520)`}>
          <HeadgearBack {...hgProps} />
          <Head
            hairPiece={p.hair ?? c.hair ?? "Short"}
            facePiece={face}
            facialHairPiece={p.facialHair ?? c.facialHair ?? "None"}
            accessoryPiece={p.accessory ?? c.accessory}
            strokeColor={INK}
            backgroundColor={skin}
          />
          <FaceFeatures features={p.features ?? c.features} frame={frame} seed={seed} />
          <Headgear {...hgProps} />
        </g>
      </g>
    </g>
  );
};

// Đặt nhân vật theo vị trí VAI trên màn hình: (x, vaiY), scale = px/unit (0.8 ≈ cận cảnh, 0.2 ≈ đứng xa).
export const placeBust = (x: number, shoulderY: number, scale: number) =>
  `translate(${x - 470 * scale} ${shoulderY - 620 * scale}) scale(${scale})`;

// Bản <svg> độc lập (dùng trong HTML/gallery).
export const BustSvg: React.FC<BustProps & { width: number; style?: React.CSSProperties }> = ({ width, style, ...p }) => (
  <svg viewBox="-20 -260 960 1480" width={width} height={(width * 1480) / 960} style={{ overflow: "visible", ...style }}>
    <Bust {...p} />
  </svg>
);
