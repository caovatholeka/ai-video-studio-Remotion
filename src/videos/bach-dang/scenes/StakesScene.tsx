import React from "react";
import { AbsoluteFill, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Tag } from "../../../kit/dialogue/dialogue";
import { Sfx, SfxLoop } from "../../../kit/audio/sfx";
import { Karst } from "../../../kit/scenery/landscape";
import { wavePath, waveLine } from "../../../kit/scenery/water";
import { Stake } from "../../../kit/props/props";
import { HanShip } from "../../../kit/props/ships";
import { C } from "../../../kit/core/palettes";
import { camT, easeInOut, ip } from "../../../kit/core/anim";

// Mặt cắt lòng sông: cọc cắm xuống bùn, rồi nước triều lên che kín.
const BED = 880;
const STAKES = Array.from({ length: 9 }, (_, i) => ({
  x: 430 + i * 132 + (random(`sx${i}`) - 0.5) * 30,
  tip: 540 + random(`st${i}`) * 36,
  lean: -10 + (random(`sl${i}`) - 0.5) * 8,
  start: 10 + i * 9,
}));
const CALLOUT = STAKES[4];

export const StakesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const level = ip(frame, [165, 275], [720, 400], easeInOut);
  const zoom = ip(frame, [0, 330], [1.0, 1.05]);
  const shipX = ip(frame, [245, 330], [260, 800]);
  const shipIn = ip(frame, [245, 262], [0, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: C.skyBottom }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="stSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={C.skyTop} />
            <stop offset="1" stopColor={C.skyBottom} />
          </linearGradient>
        </defs>
        <g transform={camT(zoom, 960, 615)}>
          <rect x={-400} y={-400} width={2720} height={1900} fill="url(#stSky)" />
          <Karst base={430} />

          {STAKES.map((s, i) => {
            const sp = spring({ frame: frame - s.start, fps, config: { damping: 16, stiffness: 170 } });
            return <g key={i} transform={`translate(0 ${(1 - sp) * -900})`}>{frame >= s.start && <Stake x={s.x} y={s.tip} lean={s.lean} length={560} />}</g>;
          })}

          <path d={wavePath(level, 6, 280, frame * 0.08)} fill={C.waterDeep} opacity={0.82} />
          <path d={waveLine(level, 6, 280, frame * 0.08)} fill="none" stroke={C.foam} strokeWidth={6} opacity={0.85} />

          {frame > 240 && (
            <g transform={`translate(${shipX} ${level - 430 * 0.55}) scale(0.55)`} opacity={shipIn}>
              <HanShip seed={5} />
            </g>
          )}
          {frame > 240 && <path d={wavePath(level + 4, 5, 200, frame * 0.1)} fill={C.waterDeep} opacity={0.55} />}

          <path
            d={`M -400 ${BED} C 200 ${BED - 20} 500 ${BED + 25} 900 ${BED + 5} C 1300 ${BED - 15} 1600 ${BED + 20} 2400 ${BED} L 2400 1500 L -400 1500 Z`}
            fill={C.mud}
            stroke={C.ink}
            strokeWidth={6}
          />
          {Array.from({ length: 50 }, (_, i) => (
            <ellipse
              key={i}
              cx={random(`pb${i}`) * 2000 - 40}
              cy={BED + 40 + random(`pby${i}`) * 180}
              rx={6 + random(`pr${i}`) * 12}
              ry={4 + random(`pr${i}`) * 6}
              fill={C.mudDark}
            />
          ))}
          {STAKES.map((s, i) => {
            const t = (frame - s.start - 8) / 22;
            if (t < 0 || t > 1) return null;
            return (
              <g key={i} opacity={1 - t}>
                {[-1, 1].map((d) => (
                  <circle key={d} cx={s.x + 60 * (s.tip - 540) * 0.01 + d * (20 + t * 70)} cy={BED - t * 30} r={10 + t * 20} fill={C.mudDark} />
                ))}
              </g>
            );
          })}

          <path d="M -400 300 L 200 300 C 260 340 300 620 380 940 L -400 1100 Z" fill="#7d9a5b" stroke={C.ink} strokeWidth={6} />
          <path d="M 2320 300 L 1760 300 C 1690 340 1640 620 1560 940 L 2320 1100 Z" fill="#7d9a5b" stroke={C.ink} strokeWidth={6} />

          <g transform="translate(1690 0)">
            <rect x={-10} y={340} width={20} height={620} fill="#d9c27a" stroke={C.ink} strokeWidth={4} />
            {Array.from({ length: 12 }, (_, i) => (
              <line key={i} x1={-10} x2={i % 2 ? 6 : 18} y1={380 + i * 48} y2={380 + i * 48} stroke={C.ink} strokeWidth={3} />
            ))}
            <path d={`M -40 ${level} l -26 -16 l 0 32 Z`} fill={C.red} stroke={C.ink} strokeWidth={3} />
          </g>

          {frame >= 95 && frame < 168 && (
            <g opacity={ip(frame, [95, 105, 158, 168], [0, 1, 1, 0])}>
              <circle cx={CALLOUT.x} cy={CALLOUT.tip + 18} r={42} fill="none" stroke={C.red} strokeWidth={6} strokeDasharray="12 8" />
              <line x1={760} y1={250} x2={CALLOUT.x - 30} y2={CALLOUT.tip - 10} stroke={C.ink} strokeWidth={4} />
            </g>
          )}
        </g>
      </svg>
      <Tag from={95} to={168} x={240} y={170} text="Cọc gỗ đẽo nhọn, bịt sắt" />
      <Tag from={172} to={300} x={240} y={170} text="NƯỚC TRIỀU LÊN" arrow="up" />

      {/* Mỗi cọc cắm xuống bùn một tiếng "phập"; nước to dần khi triều lên */}
      {STAKES.map((s, i) => (
        <Sfx key={i} id="go-coc" at={s.start + 9} variant={i} volume={0.75} />
      ))}
      <SfxLoop id="song-nuoc" from={0} to={330} volume={[[0, 0.18], [165, 0.18], [275, 0.55]]} />
    </AbsoluteFill>
  );
};
