// Nhân vật TOÀN THÂN có khớp (puppet rig). Đầu Open Peeps + thân/tay/chân vẽ bằng SVG, mặc chung tủ đồ với Bust.
// Đặt bằng (x, y) = điểm CHẠM ĐẤT dưới hông; chân tự bám đất theo tư thế (đi, ngồi, quỳ đều đúng).
// Chiều cao ≈ 1000 unit × scale (scale 0.4 ≈ cao 400px).
import React from "react";
import { useCurrentFrame } from "remotion";
import Head from "react-peeps/lib/peeps/head";
import type { AccessoryType, FaceType, FacialHairType, HairType } from "react-peeps";
import { INK } from "../../core/palettes";
import { Headgear, HeadgearBack } from "../headgear";
import { FaceFeatures, FaceFeatureId } from "../features";
import { COSTUMES, CostumeDef, CostumeId } from "../bust/costumes";
import { legLow, Pose, POSES, PoseName, RIG } from "./poses";

export { RIG };

export type PuppetItem =
  | "none"
  | "sword"
  | "spear"
  | "staff"
  | "torch"
  | "lantern"
  | "book"
  | "fan"
  | "bamboo"
  | "stoneAxeFlaked"
  | "stoneAxePolished"
  | "bambooSpear"
  | "basket"
  | "clayPotSmall"
  | "bronzeAxeHand"
  | "bronzeDrumSmall"
  | "bow"; // cung: cầm ở tay trước, dây hướng về người bắn (tư thế giuongCung / banCung)

// Tuổi: "baby" (em bé), "child" (trẻ em), "adult", hoặc SỐ 0..1 để lớn dần (0 = em bé, 0.5 = trẻ em, 1 = người lớn).
export type PuppetAge = "baby" | "child" | "adult" | number;
// Thân (chân, mình, tay) thu nhỏ theo k; đầu thu nhỏ ít hơn → trẻ em đầu to, đúng tỉ lệ hoạt hình.
export const ageScale = (age: PuppetAge = "adult") => {
  const t = age === "baby" ? 0 : age === "child" ? 0.5 : age === "adult" ? 1 : Math.max(0, Math.min(1, age));
  const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
  return t < 0.5 ? { body: lerp(0.4, 0.62, t * 2), head: lerp(0.8, 0.9, t * 2) } : { body: lerp(0.62, 1, (t - 0.5) * 2), head: lerp(0.9, 1, (t - 0.5) * 2) };
};

export interface PuppetProps {
  costume: CostumeId | CostumeDef;
  pose: Pose | PoseName;
  x: number;
  y: number; // mặt đất
  scale: number;
  flip?: boolean; // mặc định nhìn PHẢI
  rotate?: number; // xoay cả người quanh điểm chạm đất (nằm, bay...)
  face?: FaceType;
  talkFace?: FaceType;
  talking?: boolean;
  hair?: HairType;
  facialHair?: FacialHairType;
  accessory?: AccessoryType;
  features?: FaceFeatureId[];
  skin?: string;
  hold?: PuppetItem;
  itemAngle?: number; // xoay vật cầm so với cẳng tay
  variant?: "peeps" | "stick"; // stick = người que
  age?: PuppetAge; // em bé / trẻ em / lớn dần (xem ageScale)
  anchor?: "feet" | "hip"; // "hip": (x, y) là vị trí HÔNG (ngồi ghế, cưỡi ngựa) — không tự bám đất
  shortSleeve?: boolean;
  seed?: number;
  idle?: boolean; // mặc định true: tự thở/đung đưa khi đứng, gật đầu khi nói. false = đứng im tuyệt đối (tượng, xác ướp…)
}

export const shade = (hex: string, k: number) => {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = Math.round(((n >> 16) & 255) * k);
  const g = Math.round(((n >> 8) & 255) * k);
  const b = Math.round((n & 255) * k);
  return `rgb(${Math.min(255, r)},${Math.min(255, g)},${Math.min(255, b)})`;
};

const Limb: React.FC<{ len: number; w: number; color: string; stick?: boolean }> = ({ len, w, color, stick }) =>
  stick ? (
    <line x1={0} y1={0} x2={0} y2={len} stroke={INK} strokeWidth={18} strokeLinecap="round" />
  ) : (
    <>
      <line x1={0} y1={0} x2={0} y2={len} stroke={INK} strokeWidth={w + 16} strokeLinecap="round" />
      <line x1={0} y1={0} x2={0} y2={len} stroke={color} strokeWidth={w} strokeLinecap="round" />
    </>
  );

const Item: React.FC<{ item: PuppetItem; frame: number }> = ({ item, frame }) => {
  const k = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const };
  switch (item) {
    case "bow":
      return (
        <g>
          <path d="M -150 -46 Q 0 90 150 -46" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
          <path d="M -150 -46 Q 0 90 150 -46" fill="none" stroke="#8a5a33" strokeWidth={13} strokeLinecap="round" />
          <line x1={-150} y1={-46} x2={150} y2={-46} stroke="#efe6d2" strokeWidth={4} />
        </g>
      );
    case "sword":
      return (
        <g>
          <rect x={-9} y={-50} width={18} height={60} rx={6} fill="#3b2412" {...k} />
          <rect x={-34} y={8} width={68} height={16} rx={6} fill="#d9a43c" {...k} />
          <path d="M -11 24 L 11 24 L 11 300 L 0 340 L -11 300 Z" fill="#dfe4e8" {...k} />
        </g>
      );
    case "spear":
      return (
        <g>
          <rect x={-8} y={-320} width={16} height={700} fill="#7a4b2a" {...k} />
          <path d="M 0 380 L 22 430 L 0 500 L -22 430 Z" fill="#c9cfd4" {...k} />
        </g>
      );
    case "staff":
      return (
        <g>
          <rect x={-9} y={-330} width={18} height={640} fill="#7a4b2a" {...k} />
          <circle cx={0} cy={-350} r={34} fill="#7fd3ff" {...k} opacity={0.75 + 0.25 * Math.sin(frame / 5)} />
        </g>
      );
    case "torch":
      return (
        <g>
          <rect x={-10} y={-200} width={20} height={240} fill="#7a4b2a" {...k} />
          <g transform={`translate(0 -200) scale(1 ${1 + 0.15 * Math.sin(frame * 0.8)})`}>
            <path d="M -40 0 C -48 -50 -16 -100 0 -140 C 16 -100 48 -50 40 0 Z" fill="#e0602a" {...k} />
            <path d="M -20 0 C -24 -40 -8 -70 0 -92 C 8 -70 24 -40 20 0 Z" fill="#f8d34b" />
          </g>
        </g>
      );
    case "lantern":
      return (
        <g>
          <line x1={0} y1={0} x2={0} y2={60} stroke={INK} strokeWidth={5} />
          <ellipse cx={0} cy={120} rx={50} ry={60} fill="#e2482f" {...k} />
          <ellipse cx={0} cy={120} rx={28} ry={40} fill="#ffd36b" opacity={0.6 + 0.3 * Math.sin(frame / 4)} />
        </g>
      );
    case "book":
      return <rect x={-50} y={-10} width={100} height={130} rx={8} fill="#8e3b2e" {...k} />;
    case "bamboo":
      // Bụi tre nhổ cả gốc (cầm ở gốc, ngọn vươn lên). Màu vàng ngà khi itemAngle… tuỳ cảnh.
      return (
        <g>
          <path d="M -30 10 C -50 40 -20 70 0 60 C 20 70 50 40 30 10 Z" fill="#7a5534" {...k} />
          {[-14, 0, 14].map((dx, i) => (
            <g key={i} transform={`rotate(${dx * 0.18})`}>
              <rect x={dx - 9} y={-560 + i * 40} width={18} height={570 - i * 40} fill="#d8b23a" {...k} />
              {[1, 2, 3, 4, 5].map((j) => (
                <line key={j} x1={dx - 10} x2={dx + 10} y1={-560 + i * 40 + j * 100} y2={-560 + i * 40 + j * 100} stroke={INK} strokeWidth={5} />
              ))}
              <path d={`M ${dx} ${-540 + i * 40} q 60 -40 110 -10 q -60 10 -110 10 Z`} fill="#7fae4a" {...k} strokeWidth={4} />
              <path d={`M ${dx} ${-480 + i * 40} q -60 -40 -110 -10 q 60 10 110 10 Z`} fill="#7fae4a" {...k} strokeWidth={4} />
            </g>
          ))}
        </g>
      );
    case "fan":
      return <path d="M 0 0 L -90 -150 A 175 175 0 0 1 90 -150 Z" fill="#f3e6c8" {...k} />;
    case "stoneAxeFlaked":
      return (
        <g>
          <rect x={-8} y={-140} width={16} height={200} rx={5} fill="#5c381e" {...k} />
          <line x1={-18} y1={-135} x2={18} y2={-95} stroke="#3e2311" strokeWidth={5} />
          <line x1={-18} y1={-95} x2={18} y2={-135} stroke="#3e2311" strokeWidth={5} />
          <path d="M -8 -115 L -65 -135 L -85 -115 L -55 -95 L -8 -105 Z" fill="#9ca3af" {...k} />
        </g>
      );
    case "stoneAxePolished":
      return (
        <g>
          <rect x={-7} y={-150} width={14} height={220} rx={4} fill="#78350f" {...k} />
          <path d="M -7 -130 L -55 -142 C -75 -130 -75 -110 -55 -98 L -7 -110 Z" fill="#475569" {...k} />
          <path d="M -55 -142 C -75 -130 -75 -110 -55 -98 Z" fill="#cbd5e1" stroke={INK} strokeWidth={4} />
        </g>
      );
    case "bambooSpear":
      return (
        <g>
          <rect x={-7} y={-380} width={14} height={650} fill="#ca8a04" {...k} />
          {[-300, -200, -100, 0, 100, 200].map((y, i) => (
            <line key={i} x1={-9} y1={y} x2={9} y2={y} stroke="#713f12" strokeWidth={4} />
          ))}
          <path d="M 0 -440 L 14 -380 L -14 -380 Z" fill="#451a03" {...k} />
        </g>
      );
    case "basket":
      return (
        <g>
          <path d="M -25 -20 C -25 -60 25 -60 25 -20" fill="none" stroke="#92400e" strokeWidth={8} strokeLinecap="round" />
          <path d="M -35 -20 L -25 45 Q 0 55 25 45 L 35 -20 Q 0 -15 -35 -20 Z" fill="#d97706" {...k} />
          <path d="M -32 0 Q 0 5 32 0 M -28 22 Q 0 27 28 22" fill="none" stroke="#78350f" strokeWidth={5} />
        </g>
      );
    case "clayPotSmall":
      return (
        <g>
          <ellipse cx={0} cy={10} rx={42} ry={34} fill="#c2410c" {...k} />
          <path d="M -24 -16 L -32 -26 L 32 -26 L 24 -16 Z" fill="#9a3412" {...k} />
          <path d="M -30 10 Q 0 16 30 10" fill="none" stroke="#7c2d12" strokeWidth={5} strokeDasharray="8 6" />
        </g>
      );
    case "bronzeAxeHand":
      return (
        <g>
          <path d="M 0 60 L 0 -110 Q 0 -130 25 -130 L 45 -130" fill="none" stroke="#78350f" strokeWidth={15} strokeLinecap="round" />
          <path d="M 15 -145 L 45 -145 L 75 -170 C 85 -140 85 -110 75 -85 L 45 -115 L 15 -115 Z" fill="#0d9488" {...k} />
        </g>
      );
    case "bronzeDrumSmall":
      return (
        <g>
          <path d="M -30 -30 L 30 -30 L 38 -10 Q 30 15 22 25 L 32 50 L -32 50 L -22 25 Q -30 15 -38 -10 Z" fill="#d97706" {...k} />
          <circle cx={0} cy={-30} r={8} fill="#fbbf24" stroke={INK} strokeWidth={3} />
          <path d="M -32 -5 C -44 -5 -44 15 -26 15" fill="none" stroke="#92400e" strokeWidth={5} />
          <path d="M 32 -5 C 44 -5 44 15 26 15" fill="none" stroke="#92400e" strokeWidth={5} />
        </g>
      );
    default:
      return null;
  }
};

const resolve = (c: CostumeId | CostumeDef): CostumeDef => (typeof c === "string" ? (COSTUMES[c] as CostumeDef) : c);

export const Puppet: React.FC<PuppetProps> = (p) => {
  const frame = useCurrentFrame();
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const c = resolve(p.costume);
  const seed = p.seed ?? 0;
  // "Sống" khi đứng yên (B-016): thở, đầu lắc nhẹ, tay đung đưa; nói thì gật đầu theo nhịp. Chỉ đụng thân trên → chân không trượt.
  const raw = typeof p.pose === "string" ? POSES[p.pose] : p.pose;
  const lt = frame + seed * 37;
  const br = Math.sin(lt / 18);
  const pose =
    p.idle === false
      ? raw
      : {
          ...raw,
          lean: raw.lean + br * 1.2,
          head: raw.head + Math.sin(lt / 29) * 2.5 + (p.talking ? Math.sin(lt / 4.2) * 3 : 0),
          fShoulder: raw.fShoulder + br * 2.2,
          bShoulder: raw.bShoulder - br * 2.2,
          fElbow: raw.fElbow + Math.sin(lt / 23) * 3 + (p.talking ? Math.sin(lt / 7) * 6 : 0),
          bElbow: raw.bElbow + Math.sin(lt / 26 + 1) * 3,
        };
  const stick = p.variant === "stick";
  const skin = p.skin ?? c.skin ?? "#ffffff";
  const shirt = c.torso;
  const sleeve = c.sleeve ?? c.torso;
  const pants = c.body?.pants ?? shade(c.torso, 0.62);
  const shoes = c.body?.shoes ?? "#2b2b2b";
  const baseFace = p.face ?? c.face ?? "Calm";
  const face = p.talking && p.talkFace && Math.floor((frame + seed) / 5) % 2 === 1 ? p.talkFace : baseFace;
  const sway = Math.sin((frame + seed * 11) / 10) * 12;

  const fl = legLow(pose.fHip, pose.fKnee);
  const bl = legLow(pose.bHip, pose.bKnee);
  const lift = p.anchor === "hip" ? 0 : Math.max(fl.low, bl.low);
  const ag = ageScale(p.age);
  const ink = { stroke: INK, strokeWidth: 12, strokeLinejoin: "round" as const };

  const leg = (hip: number, knee: number, color: string, shoe: string, hx: number) => (
    <g transform={`translate(${hx} 0) rotate(${-hip})`}>
      <Limb len={RIG.THIGH} w={62} color={color} stick={stick} />
      <g transform={`translate(0 ${RIG.THIGH}) rotate(${knee})`}>
        <Limb len={RIG.SHIN} w={54} color={color} stick={stick} />
        {!stick && <ellipse cx={20} cy={RIG.SHIN + 6} rx={46} ry={24} fill={shoe} {...ink} strokeWidth={10} />}
      </g>
    </g>
  );

  const arm = (sh: number, el: number, color: string, sx: number, front: boolean) => (
    <g transform={`translate(${sx} -290) rotate(${-sh})`}>
      <Limb len={RIG.UARM} w={48} color={color} stick={stick} />
      <g transform={`translate(0 ${RIG.UARM}) rotate(${-el})`}>
        <Limb len={RIG.FARM} w={42} color={p.shortSleeve ? skin : color} stick={stick} />
        {front && p.hold && p.hold !== "none" && (
          <g transform={`translate(0 ${RIG.FARM}) rotate(${p.itemAngle ?? 0})`}>
            <Item item={p.hold} frame={frame} />
          </g>
        )}
        {!stick && <circle cx={0} cy={RIG.FARM + 4} r={27} fill={skin} {...ink} strokeWidth={10} />}
      </g>
    </g>
  );

  // Váy / áo dài: treo từ eo, gấu theo vị trí chân.
  const skirt = c.body?.skirt && !stick ? (() => {
    const hemY = c.body!.skirt === "ankle" ? Math.max(fl.ay, bl.ay) - 10 : Math.max(fl.ky, bl.ky) + 50;
    const xs = c.body!.skirt === "ankle" ? [fl.ax, bl.ax] : [fl.kx, bl.kx];
    const front = Math.max(...xs, 0) + 70;
    const back = Math.min(...xs, 0) - 70 + sway * 0.4;
    return (
      <path
        d={`M -68 -60 L ${back} ${hemY} Q ${(front + back) / 2} ${hemY + 22} ${front} ${hemY} L 70 -60 Z`}
        fill={c.body!.skirtColor ?? shirt}
        {...ink}
      />
    );
  })() : null;

  const hg = c.headgear ?? "none";
  const hgProps = { id: hg, color: c.headgearColor, accent: c.headgearAccent, frame, seed };

  const ghost = c.special === "ghost";

  return (
    <g transform={`translate(${p.x} ${p.y}) rotate(${p.rotate ?? 0}) scale(${p.scale}) ${p.flip ? "scale(-1 1)" : ""}`}>
      {ghost ? (
        <g transform={`translate(0 ${-640 + Math.sin(frame / 12) * 20})`}>
          <path d={`M 0 -300 C -170 -300 -200 -120 -200 60 C -200 260 ${-260 + sway} 480 ${-230 + sway} 560 L ${230 + sway} 560 C 220 480 200 260 200 60 C 200 -120 170 -300 0 -300 Z`} fill={c.torso} {...ink} />
          <ellipse cx={-50} cy={-140} rx={26} ry={40} fill={INK} />
          <ellipse cx={70} cy={-150} rx={26} ry={40} fill={INK} />
          <ellipse cx={20} cy={-40} rx={26} ry={36} fill={INK} />
        </g>
      ) : (
        <g transform={`translate(0 ${-lift * ag.body}) scale(${ag.body})`}>
          {c.cape && !stick && (
            <g transform={`rotate(${pose.lean})`}>
              <path d={`M -56 -300 C -120 -200 -150 0 ${-180 + sway} 300 L ${-10 + sway * 0.5} 310 C 0 100 20 -150 56 -300 Z`} fill={c.cape} {...ink} />
            </g>
          )}
          <g transform={`rotate(${pose.lean})`}>{arm(pose.bShoulder, pose.bElbow, shade(sleeve, 0.8), -16, false)}</g>
          {leg(pose.bHip, pose.bKnee, shade(pants, 0.8), shade(shoes, 0.8), -10)}
          {leg(pose.fHip, pose.fKnee, pants, shoes, 10)}
          {skirt}
          <g transform={`rotate(${pose.lean})`}>
            {stick ? (
              <line x1={0} y1={0} x2={0} y2={-RIG.TORSO} stroke={INK} strokeWidth={18} strokeLinecap="round" />
            ) : (
              <>
                {c.armor && (
                  <defs>
                    <pattern id={`ps${uid}`} width={40} height={26} patternUnits="userSpaceOnUse">
                      <path d="M 0 0 Q 20 32 40 0" fill="none" stroke={c.armor.trim} strokeWidth={4} />
                    </pattern>
                  </defs>
                )}
                <rect x={-20} y={-372} width={40} height={80} fill={skin} {...ink} strokeWidth={10} />
                <path d="M -66 14 C -76 -100 -86 -230 -76 -285 C -68 -336 68 -336 78 -285 C 88 -230 80 -100 68 14 Z" fill={shirt} {...ink} />
                {c.armor && (
                  <>
                    <path d="M -62 -268 C -20 -248 30 -248 70 -268 L 72 -50 L -66 -50 Z" fill={c.armor.fill} {...ink} strokeWidth={9} />
                    <path d="M -62 -268 C -20 -248 30 -248 70 -268 L 72 -50 L -66 -50 Z" fill={`url(#ps${uid})`} />
                  </>
                )}
                {c.collar && c.collar.style !== "none" && (
                  <path d="M -22 -326 L 12 -262 L 38 -324 Z" fill={c.collar.inner === "skin" ? skin : c.collar.inner ?? "#f4ead3"} {...ink} strokeWidth={8} />
                )}
                {c.collar?.tie && <path d="M 6 -300 L 20 -300 L 24 -200 L 12 -180 L 2 -200 Z" fill={c.collar.tie} {...ink} strokeWidth={6} />}
                {c.scarf && <path d="M -30 -330 L 40 -330 L 20 -290 L 8 -230 L -6 -290 Z" fill={c.scarf} {...ink} strokeWidth={6} />}
                {c.belt && <rect x={-72} y={-52} width={150} height={26} fill={c.belt.fill} {...ink} strokeWidth={8} />}
                {c.pauldrons && <ellipse cx={0} cy={-290} rx={62} ry={36} fill={c.pauldrons.fill} {...ink} strokeWidth={9} />}
              </>
            )}
            <g transform={`translate(8 ${-RIG.TORSO - 10}) rotate(${pose.head}) scale(${ag.head / ag.body})`}>
              {stick ? (
                <g transform="translate(0 -70)">
                  <circle r={78} fill="#fff" stroke={INK} strokeWidth={16} />
                  <circle cx={26} cy={-10} r={9} fill={INK} />
                  <circle cx={56} cy={-12} r={9} fill={INK} />
                  <path d="M 24 30 Q 44 44 62 26" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
                </g>
              ) : (
                <g transform={`scale(${RIG.HEAD}) translate(-478 -505)`}>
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
              )}
            </g>
            {arm(pose.fShoulder, pose.fElbow, sleeve, 16, true)}
          </g>
        </g>
      )}
    </g>
  );
};

// Vị trí MIỆNG (toạ độ thế giới) của Puppet đang ĐỨNG — để đặt đuôi bong bóng thoại (đổi sang màn hình bằng toScreen).
export const puppetMouth = (x: number, y: number, scale: number, flip = false): [number, number] => [x + (flip ? -50 : 50) * scale, y - 780 * scale];
