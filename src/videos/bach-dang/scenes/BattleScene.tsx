import React from "react";
import { AbsoluteFill, Easing, random, useCurrentFrame } from "remotion";
import { Tag } from "../../../kit/dialogue/dialogue";
import { Sfx, SfxLoop } from "../../../kit/audio/sfx";
import { Karst } from "../../../kit/scenery/landscape";
import { wavePath, waveLine } from "../../../kit/scenery/water";
import { Stake } from "../../../kit/props/props";
import { HAN_SHIP, HanShip, VIET_BOAT, VietBoat } from "../../../kit/props/ships";
import { SpeechBubble } from "../../../kit/dialogue/dialogue";
import { getScene, sec } from "../timeline";
import { C } from "../../../kit/core/palettes";
import { camT, easeInOut, ip, shake } from "../../../kit/core/anim";

const HORIZON = 560;
const DURATION = 630;
const EBB_START = 285;
const EBB_END = 390;

// Mực nước: triều cao lúc đầu, rút mạnh từ giây 9.5.
const level = (f: number) => ip(f, [EBB_START, EBB_END], [600, 830], easeInOut);

const STAKES = Array.from({ length: 17 }, (_, i) => ({
  x: 540 + i * 62 + (random(`bx${i}`) - 0.5) * 22,
  tip: 690 + random(`bt${i}`) * 26,
  lean: -14 + random(`bl${i}`) * 7,
}));

type ShipDef = {
  scale: number;
  lane: number;
  x0: number;
  x1: number;
  commander?: boolean;
  tiltDir: number;
  sinkMore: number;
  seed: number;
  fireAt: number;
};

const SHIPS: ShipDef[] = [
  { scale: 0.62, lane: -28, x0: -700, x1: 1180, tiltDir: -1, sinkMore: 40, seed: 1, fireAt: 400 },
  { scale: 0.78, lane: 0, x0: -900, x1: 820, commander: true, tiltDir: 1, sinkMore: 80, seed: 2, fireAt: 385 },
  { scale: 0.9, lane: 34, x0: -1500, x1: 280, tiltDir: -1, sinkMore: 150, seed: 3, fireAt: 420 },
];

const shipX = (d: ShipDef, f: number) => ip(f, [0, 290], [d.x0, d.x1], Easing.out(Easing.quad));
const floatY = (d: ShipDef, f: number) => level(f) + d.lane - HAN_SHIP.waterline * d.scale;
const stuckY = (d: ShipDef) => 712 + d.lane - HAN_SHIP.bottom * d.scale;

// Khung hình thuyền chạm cọc (tính sẵn bằng cách quét).
const IMPACTS = SHIPS.map((d) => {
  for (let f = 0; f < DURATION; f++) if (floatY(d, f) >= stuckY(d)) return f;
  return DURATION;
});
const FIRST_IMPACT = Math.min(...IMPACTS);

const shipState = (d: ShipDef, idx: number, f: number) => {
  const impact = IMPACTS[idx];
  const bob = f < impact ? Math.sin(f / 18 + d.seed) * 3 : 0;
  const sink = ip(f, [impact + 90, DURATION], [0, d.sinkMore], Easing.in(Easing.quad));
  const y = Math.min(floatY(d, f), stuckY(d)) + bob + sink;
  const tilt =
    d.tiltDir * (ip(f, [impact, impact + 30], [0, 7], Easing.out(Easing.back(2))) + ip(f, [impact + 60, DURATION], [0, 4 + d.sinkMore / 20]));
  return { x: shipX(d, f), y, tilt, impact, damage: ip(f, [impact, impact + 6], [0, 1]), fire: ip(f, [d.fireAt, d.fireAt + 45], [0, 1]) };
};

const BOATS = [
  { lane: -6, seed: 11, xA: 1480 },
  { lane: 24, seed: 12, xA: 1700 },
  { lane: 50, seed: 13, xA: 1900 },
];

// Thuyền ta: tiến lên khiêu chiến → quay đầu giả thua → rút xa → quay lại đánh.
const boatState = (b: (typeof BOATS)[number], f: number) => {
  let x: number;
  let facingLeft: boolean;
  if (f < 85) {
    x = b.xA - ip(f, [0, 70], [0, 160], easeInOut);
    facingLeft = f < 78;
  } else if (f < 330) {
    x = ip(f, [85, 230], [b.xA - 160, b.xA + 1000], Easing.in(Easing.quad));
    facingLeft = false;
  } else {
    x = ip(f, [330, 450], [b.xA + 1000, b.xA - 60], Easing.out(Easing.cubic));
    facingLeft = true;
  }
  const y = level(f) + b.lane - VIET_BOAT.waterline * 0.85 + Math.sin(f / 10 + b.seed) * 4;
  return { x, y, facingLeft };
};

const bezier = (a: number, c: number, b: number, t: number) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * c + t * t * b;

export const BattleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const scene = getScene("battle");
  const bubble = scene.bubbles![0];
  const bFrom = sec(bubble.from);
  const bTo = sec(bubble.to);
  const lv = level(frame);

  const zoom = ip(frame, [0, 290, FIRST_IMPACT, 470, DURATION], [0.92, 1.0, 1.12, 1.12, 1.04], easeInOut);
  const cx = ip(frame, [0, 290, FIRST_IMPACT, 470, DURATION], [900, 1010, 1080, 1080, 1060], easeInOut);
  const cy = ip(frame, [0, 290, FIRST_IMPACT, 470, DURATION], [540, 540, 600, 600, 580], easeInOut);
  const sh = IMPACTS.reduce((acc, imp) => {
    const s = shake(frame, imp, 20, 18);
    return { x: acc.x + s.x, y: acc.y + s.y };
  }, { x: 0, y: 0 });
  const toScreen = (wx: number, wy: number) => [(wx - cx) * zoom + 960 + sh.x, (wy - cy) * zoom + 540 + sh.y];

  const ships = SHIPS.map((d, i) => ({ d, ...shipState(d, i, frame) }));
  const boats = BOATS.map((b) => ({ b, ...boatState(b, frame) }));

  const cmd = ships[1];
  const mouth = toScreen(cmd.x + cmd.d.scale * 140, cmd.y + cmd.d.scale * 148);
  const bubbleX = Math.max(460, Math.min(1460, mouth[0] + 300));

  const bgZoom = 1 + (zoom - 1) * 0.35;
  const bgCx = 960 + (cx - 960) * 0.35;
  const bgCy = 540 + (cy - 540) * 0.35;

  // Tên lửa bắn từ thuyền ta sang thuyền giặc.
  const arrows = Array.from({ length: 12 }, (_, k) => {
    const launch = 372 + k * 9;
    const t = (frame - launch) / 22;
    if (t < 0 || t > 1) return null;
    const from = boatState(BOATS[k % 3], launch);
    const tgtShip = SHIPS[k % 3];
    const st = shipState(tgtShip, k % 3, launch + 22);
    const ax = from.x + 60;
    const ay = from.y - 30;
    const bx = st.x + tgtShip.scale * (300 + (k % 4) * 60);
    const by = st.y + tgtShip.scale * 200;
    const mx = (ax + bx) / 2;
    const my = Math.min(ay, by) - 260;
    const x = bezier(ax, mx, bx, t);
    const y = bezier(ay, my, by, t);
    const dx = bezier(ax, mx, bx, t + 0.02) - x;
    const dy = bezier(ay, my, by, t + 0.02) - y;
    const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
    return (
      <g key={k} transform={`translate(${x} ${y}) rotate(${ang})`}>
        <line x1={-46} y1={0} x2={0} y2={0} stroke={C.ink} strokeWidth={4} />
        <circle cx={2} cy={0} r={8 + Math.sin(frame + k) * 2} fill="#f39c32" stroke={C.ink} strokeWidth={2} />
      </g>
    );
  });

  return (
    <AbsoluteFill style={{ backgroundColor: C.skyBottom }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="btSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={C.skyTop} />
            <stop offset="1" stopColor={C.skyBottom} />
          </linearGradient>
        </defs>
        <g transform={camT(bgZoom, bgCx, bgCy, sh.x * 0.3, sh.y * 0.3)}>
          <rect x={-1200} y={-900} width={4200} height={HORIZON + 920} fill="url(#btSky)" />
          <circle cx={1450} cy={250} r={85} fill="#fbe7b5" />
          <Karst base={HORIZON - 4} x0={-1200} x1={3100} />
        </g>
        <g transform={camT(zoom, cx, cy, sh.x, sh.y)}>
          <rect x={-1200} y={HORIZON - 12} width={4200} height={24} fill={C.karstNear} />
          <rect x={-1200} y={HORIZON} width={4200} height={1400} fill={C.mud} />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M -1200 ${HORIZON + 40 + i * 55} C 0 ${HORIZON + 30 + i * 55} 900 ${HORIZON + 55 + i * 55} 3000 ${HORIZON + 40 + i * 55}`} stroke={C.mudDark} strokeWidth={5} fill="none" opacity={0.6} />
          ))}
          <rect x={-1200} y={lv - 40} width={4200} height={1400} fill={C.water} />
          <path d={waveLine(lv - 40, 3, 300, frame * 0.05)} fill="none" stroke={C.foam} strokeWidth={4} opacity={0.6} />

          {STAKES.map((s, i) => (
            <Stake key={i} x={s.x} y={s.tip} lean={s.lean} length={420} />
          ))}

          {ships.map((s, i) => (
            <g key={i} transform={`translate(${s.x} ${s.y}) scale(${s.d.scale}) rotate(${s.tilt} 320 470)`}>
              <HanShip
                commander={s.d.commander}
                commanderFace={frame >= s.impact ? "Fear" : "Contempt"}
                commanderTalking={s.d.commander && frame >= bFrom + 3 && frame < bTo - 10}
                scared={frame >= s.impact}
                damage={s.damage}
                fire={s.fire}
                seed={s.d.seed}
              />
            </g>
          ))}

          {ships.map((s, i) => {
            const t = (frame - s.impact) / 28;
            if (t < 0 || t > 1) return null;
            return (
              <g key={`sp${i}`}>
                {Array.from({ length: 14 }, (_, k) => {
                  const vx = (random(`spx${i}${k}`) - 0.5) * 520;
                  const vy = -260 - random(`spy${i}${k}`) * 320;
                  return (
                    <circle
                      key={k}
                      cx={s.x + s.d.scale * 320 + vx * t}
                      cy={712 + s.d.lane + vy * t + 600 * t * t}
                      r={7 + random(`spr${i}${k}`) * 9}
                      fill={C.foam}
                      stroke={C.ink}
                      strokeWidth={2}
                      opacity={1 - t}
                    />
                  );
                })}
              </g>
            );
          })}

          {boats.map((s, i) => (
            <g key={i} transform={`translate(${s.x} ${s.y}) scale(0.85)`}>
              <g transform={s.facingLeft ? `translate(${VIET_BOAT.width} 0) scale(-1 1)` : undefined}>
                <VietBoat
                  seed={s.b.seed}
                  rowSpeed={frame > 85 && frame < 330 ? 0.45 : 0.3}
                  faces={frame > 80 && frame < 330 ? ["Cheeky", "SmileTeeth", "Cheeky"] : ["Driven", "Angry", "Driven"]}
                />
              </g>
            </g>
          ))}

          {arrows}

          <path d={wavePath(lv, 7, 260, frame * 0.08)} fill={C.waterDeep} opacity={0.8} />
          <path d={waveLine(lv, 7, 260, frame * 0.08)} fill="none" stroke={C.foam} strokeWidth={5} opacity={0.8} />
        </g>
      </svg>

      <SpeechBubble
        from={bFrom}
        to={bTo}
        text={bubble.text}
        speaker={bubble.speaker}
        x={bubbleX}
        y={Math.max(250, mouth[1] - 150)}
        tailX={mouth[0] + 10}
        tailY={mouth[1] - 10}
        maxWidth={640}
        variant="shout"
      />
      <Tag from={EBB_START + 3} to={EBB_END + 15} x={110} y={110} text="NƯỚC TRIỀU RÚT" arrow="down" />

      {/* Âm thanh theo sự kiện — dùng đúng các mốc khung hình của hình ảnh */}
      {IMPACTS.map((imp, i) => (
        <React.Fragment key={`imp${i}`}>
          <Sfx id="go-vo" at={imp} variant={i} volume={i === 0 ? 0.8 : 0.5} />
          <Sfx id="rec-wood-break-stress" at={imp} offset={[12.75, 44.9, 97.05][i % 3]} trim={1.4} volume={i === 0 ? 0.6 : 0.4} />
          <Sfx id="toe-nuoc-lon" at={imp + 2} volume={i === 0 ? 0.45 : 0.3} />
          <Sfx id="ken-ket-go" at={imp + 24} volume={0.45} />
        </React.Fragment>
      ))}
      {Array.from({ length: 12 }, (_, k) => (
        <React.Fragment key={`arr${k}`}>
          <Sfx id={k % 2 ? "ten-bay" : "rec-arrow-loose-flyby"} at={372 + k * 9} volume={0.45} />
          <Sfx id={k % 2 ? "ten-ghim" : "rec-arrow-wood-impact-1"} at={372 + k * 9 + 22} volume={0.4} trim={0.8} />
        </React.Fragment>
      ))}
      <SfxLoop id="lua-chay" from={385} to={DURATION} volume={[[0, 0], [60, 0.55]]} fadeIn={0} fadeOut={20} />
    </AbsoluteFill>
  );
};
