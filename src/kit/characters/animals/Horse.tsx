// NGỰA CÓ KHỚP (nhìn ngang, đầu hướng PHẢI). Dáng: "stand" | "walk" | "gallop" | "rear" (dựng vó).
// (x, y) = điểm mặt đất dưới bụng ngựa; cao ~950 unit × scale (cùng hệ đơn vị với Puppet → cùng scale là đúng tỉ lệ người cưỡi).
// Biến thể "iron" = ngựa sắt (xám kim loại, đinh tán, mắt đỏ) + fire (0..1) phun lửa từ miệng.
// Người cưỡi: rider={{ costume, pose: "cuoiNgua", hold: "sword" … }} — tự đặt hông lên yên.
// Quãng đường không trượt: phi ≈ 34 unit/frame với phase += 0.35/frame (x += horseTravel(f) * scale).
import React from "react";
import { useCurrentFrame } from "remotion";
import { INK } from "../../core/palettes";
import { Flames } from "../../effects/effects";
import { Puppet, PuppetProps } from "../puppet/Puppet";

export type HorseGait = "stand" | "walk" | "gallop" | "rear";
type LegAngles = { hip: number; knee: number };

const UP = 210;
// Người cưỡi thu nhỏ so với ngựa: đầu hoạt hình to nên ở tỉ lệ 1:1 người trên yên trông cao bằng cả con ngựa.
export const RIDER_SCALE = 0.78;
const LOW = 230;
const HOOF = 34;
const rad = (d: number) => (d * Math.PI) / 180;

// Góc 4 chân theo dáng + pha. hip + = chân vung ra TRƯỚC; knee + = gập (chân trước gập ra sau, chân sau gập ra trước).
export const horseLegs = (gait: HorseGait, phase: number) => {
  const S = (o: number) => Math.sin(phase + o);
  const C = (o: number) => Math.max(0, Math.cos(phase + o));
  if (gait === "walk")
    return {
      fNear: { hip: 18 * S(0), knee: 40 * C(0) },
      fFar: { hip: 18 * S(Math.PI), knee: 40 * C(Math.PI) },
      hNear: { hip: 16 * S(Math.PI / 2), knee: -35 * C(Math.PI / 2) },
      hFar: { hip: 16 * S(-Math.PI / 2), knee: -35 * C(-Math.PI / 2) },
      pitch: 0,
      bob: 8 * Math.abs(S(0)),
    };
  if (gait === "gallop")
    return {
      fNear: { hip: 40 * S(0), knee: 85 * C(0) },
      fFar: { hip: 40 * S(0.45), knee: 85 * C(0.45) },
      hNear: { hip: 36 * S(Math.PI), knee: -70 * C(Math.PI) },
      hFar: { hip: 36 * S(Math.PI + 0.45), knee: -70 * C(Math.PI + 0.45) },
      pitch: 5 * Math.sin(phase + 1.2),
      bob: 26 * Math.abs(Math.sin(phase + 0.6)),
    };
  if (gait === "rear")
    return {
      fNear: { hip: 70 + 10 * Math.sin(phase), knee: 110 },
      fFar: { hip: 55 + 10 * Math.sin(phase + 0.8), knee: 100 },
      hNear: { hip: 18, knee: -15 },
      hFar: { hip: 8, knee: -10 },
      pitch: -28,
      bob: 0,
    };
  return { fNear: { hip: 2, knee: 2 }, fFar: { hip: -3, knee: 2 }, hNear: { hip: -3, knee: -2 }, hFar: { hip: 3, knee: -2 }, pitch: 0, bob: 0 };
};

const legEndY = (l: LegAngles) => UP * Math.cos(rad(l.hip)) + (LOW + HOOF) * Math.cos(rad(l.hip - l.knee));

// Quãng đường (unit) khi phi/đi tới frame f — để vó không trượt trên đất (xấp xỉ theo biên độ chân).
export const horseTravel = (f: number, gait: HorseGait = "gallop", rate = gait === "gallop" ? 0.35 : 0.2) => {
  const amp = gait === "gallop" ? 40 : 18;
  const stride = 2 * (UP + LOW) * Math.sin(rad(amp)); // độ dài một nhịp chân
  return gait === "stand" || gait === "rear" ? 0 : (f * rate * stride) / Math.PI;
};

export const Horse: React.FC<{
  x: number;
  y: number;
  scale: number;
  gait?: HorseGait;
  phase?: number; // mặc định tự chạy theo frame
  flip?: boolean; // quay đầu sang trái
  variant?: "brown" | "white" | "black" | "iron";
  fire?: number; // 0..1 phun lửa (đẹp nhất với variant iron)
  rider?: Omit<PuppetProps, "x" | "y" | "scale" | "anchor" | "flip">;
  saddle?: boolean;
  seed?: number;
}> = ({ x, y, scale, gait = "stand", phase, flip, variant = "brown", fire = 0, rider, saddle = true, seed = 0 }) => {
  const frame = useCurrentFrame();
  const ph = phase ?? frame * (gait === "gallop" ? 0.35 : gait === "walk" ? 0.2 : 0.15) + seed;
  const L = horseLegs(gait, ph);
  const COL = {
    brown: { body: "#8b5a2b", dark: "#6a4120", mane: "#3b2412" },
    white: { body: "#f1ece2", dark: "#cfc6b6", mane: "#bdb2a0" },
    black: { body: "#3a3330", dark: "#262120", mane: "#141010" },
    iron: { body: "#8d96a0", dark: "#5f6873", mane: "#3b4148" },
  }[variant];
  const k = { stroke: INK, strokeWidth: 12, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  const HIP_F = { x: 190, y: -470 };
  const HIP_H = { x: -200, y: -480 };
  // Vó thấp nhất chạm đất: hông ở y≈-470 nên dịch cả ngựa (470 - low).
  const low = Math.max(legEndY(L.fNear), legEndY(L.fFar), legEndY(L.hNear), legEndY(L.hFar));
  const sway = Math.sin(frame / 6 + seed) * 10;
  const tailSwing = gait === "gallop" ? 30 + 10 * Math.sin(ph * 2) : 8 * Math.sin(frame / 10 + seed);

  const leg = (hip: { x: number; y: number }, a: LegAngles, color: string, front: boolean) => (
    <g transform={`translate(${hip.x} ${hip.y}) rotate(${-a.hip})`}>
      <path d={`M -48 -110 L 46 -110 L 28 ${UP} L -26 ${UP} Z`} fill={color} {...k} />
      <g transform={`translate(0 ${UP}) rotate(${front ? a.knee : a.knee})`}>
        <path d={`M -22 0 L 22 0 L 18 ${LOW} L -18 ${LOW} Z`} fill={color} {...k} />
        <path d={`M -26 ${LOW} L 26 ${LOW} L 30 ${LOW + HOOF} L -30 ${LOW + HOOF} Z`} fill={variant === "iron" ? "#3b4148" : INK} {...k} strokeWidth={8} />
        {variant === "iron" && <circle cx={0} cy={0} r={18} fill={COL.dark} {...k} strokeWidth={6} />}
      </g>
    </g>
  );

  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) ${flip ? "scale(-1 1)" : ""}`}>
      <g transform={`translate(0 ${470 - low - L.bob}) rotate(${L.pitch} ${HIP_H.x} ${HIP_H.y})`}>
        {/* chân phía xa (tối hơn) */}
        {leg(HIP_H, L.hFar, COL.dark, false)}
        {leg(HIP_F, L.fFar, COL.dark, true)}
        {/* đuôi */}
        <path
          d={`M -300 -600 C ${-380} ${-560 + tailSwing * 0.3} ${-430 - tailSwing} ${-470 + tailSwing * 0.5} ${-420 - tailSwing * 1.4} ${-330 + tailSwing}`}
          fill="none"
          stroke={INK}
          strokeWidth={58}
          strokeLinecap="round"
        />
        <path
          d={`M -300 -600 C ${-380} ${-560 + tailSwing * 0.3} ${-430 - tailSwing} ${-470 + tailSwing * 0.5} ${-420 - tailSwing * 1.4} ${-330 + tailSwing}`}
          fill="none"
          stroke={COL.mane}
          strokeWidth={36}
          strokeLinecap="round"
        />
        {/* thân */}
        <path d="M -300 -560 C -310 -660 -200 -700 -40 -690 C 120 -700 260 -680 300 -600 C 320 -520 260 -440 140 -430 C 40 -425 -100 -425 -200 -435 C -280 -445 -300 -500 -300 -560 Z" fill={COL.body} {...k} />
        {variant === "iron" &&
          [-220, -140, -60, 20, 100, 180].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy={-640} r={9} fill={COL.dark} />
              <circle cx={cx} cy={-470} r={9} fill={COL.dark} />
            </g>
          ))}
        {variant === "iron" && <path d="M -260 -560 L 280 -560" stroke={COL.dark} strokeWidth={8} />}
        {/* yên */}
        {saddle && (
          <>
            <path d="M -110 -690 C -90 -740 70 -740 90 -690 L 70 -600 L -90 -600 Z" fill="#7d2419" {...k} strokeWidth={9} />
            <line x1={-10} y1={-640} x2={-10} y2={-470} stroke={INK} strokeWidth={8} />
          </>
        )}
        {/* chân phía gần */}
        {leg(HIP_H, L.hNear, COL.body, false)}
        {leg(HIP_F, L.fNear, COL.body, true)}
        {/* cổ + đầu */}
        <g transform={`rotate(${gait === "gallop" ? 6 * Math.sin(ph + 0.4) : gait === "rear" ? -10 : 0} 220 -620)`}>
          <path d="M 170 -660 L 290 -930 C 320 -960 380 -950 400 -900 L 470 -790 C 490 -750 450 -720 420 -735 L 340 -790 L 300 -620 Z" fill={COL.body} {...k} />
          <path d="M 300 -935 L 312 -995 L 345 -940 Z" fill={COL.body} {...k} strokeWidth={9} />
          <circle cx={360} cy={-880} r={13} fill={variant === "iron" ? "#ff3b1f" : INK} />
          {variant === "iron" && <circle cx={360} cy={-880} r={28} fill="#ff3b1f" opacity={0.25 + 0.15 * Math.sin(frame / 3)} />}
          <circle cx={452} cy={-772} r={7} fill={INK} />
          {/* bờm */}
          <path
            d={`M 296 -930 ${[0, 1, 2, 3, 4, 5].map((i) => `L ${280 - i * 22 - sway * (i / 5)} ${-900 + i * 48} L ${262 - i * 22 - sway * (i / 5)} ${-880 + i * 48}`).join(" ")} L 168 -640 L 200 -650 Z`}
            fill={COL.mane}
            {...k}
            strokeWidth={8}
          />
          {saddle && <path d="M 400 -800 L 120 -650" stroke={INK} strokeWidth={6} />}
          {fire > 0 && (
            <g transform="translate(480 -770) rotate(80)">
              <Flames x={0} y={0} size={170} intensity={fire} seed={seed + 2} smoke={false} />
            </g>
          )}
        </g>
        {/* người cưỡi: hông đặt lên yên */}
        {rider && <Puppet {...(rider as PuppetProps)} x={-10} y={-680} scale={RIDER_SCALE} anchor="hip" />}
      </g>
    </g>
  );
};
