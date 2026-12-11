import React from "react";
import { AbsoluteFill, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Bust, placeBust } from "../../../kit/characters/bust/Bust";
import { Karst } from "../../../kit/scenery/landscape";
import { wavePath } from "../../../kit/scenery/water";
import { Flag } from "../../../kit/props/props";
import { C } from "../../../kit/core/palettes";
import { ip } from "../../../kit/core/anim";
import { font } from "../../../kit/core/fonts";

const SOLDIERS = [
  { x: 270, y: 860, flip: false, face: "SmileBig" as const, seed: 2 },
  { x: 530, y: 900, flip: false, face: "SmileTeeth" as const, seed: 5 },
  { x: 1390, y: 900, flip: true, face: "Cheeky" as const, seed: 8 },
  { x: 1650, y: 860, flip: true, face: "SmileBig" as const, seed: 4 },
];

export const EndingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const raise = spring({ frame: frame - 18, fps, config: { damping: 12, mass: 0.9 } });
  const stamp = spring({ frame: frame - 40, fps, config: { damping: 9, mass: 0.7 } });
  const fadeOut = 0; // cảnh LoiKet phía sau lo phần mờ dần về đen
  const zoom = ip(frame, [0, durationInFrames], [1.0, 1.05]);

  return (
    <AbsoluteFill style={{ backgroundColor: C.skyBottom }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        <svg width={1920} height={1080} style={{ position: "absolute" }}>
          <defs>
            <linearGradient id="endSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f0b866" />
              <stop offset="1" stopColor="#f9e6bd" />
            </linearGradient>
          </defs>
          <rect width={1920} height={1080} fill="url(#endSky)" />
          <g transform={`translate(960 520) rotate(${frame * 0.25})`}>
            {Array.from({ length: 16 }, (_, i) => (
              <path key={i} d="M 0 0 L 1400 -150 L 1400 150 Z" fill="#fff6d6" opacity={0.22} transform={`rotate(${i * 22.5})`} />
            ))}
          </g>
          <circle cx={960} cy={520} r={150} fill="#fff1c4" opacity={0.7} />
          <Karst base={790} />
          <path d={wavePath(800, 5, 280, frame * 0.07)} fill={C.water} />

          <line x1={150} y1={1080} x2={150} y2={250} stroke={C.woodDark} strokeWidth={14} />
          <Flag x={150} y={250} w={230} h={150} color={C.red} text="吳" seed={1} />
          <line x1={1770} y1={1080} x2={1770} y2={250} stroke={C.woodDark} strokeWidth={14} />
          <g transform="translate(3540 0) scale(-1 1)">
            <Flag x={1770} y={250} w={230} h={150} color={C.red} text="" seed={2} />
          </g>
          <text x={1655} y={325} fontSize={90} fontWeight={700} fill={C.gold} textAnchor="middle" dominantBaseline="central" fontFamily="'Microsoft YaHei', 'SimSun', serif">
            吳
          </text>

          {SOLDIERS.map((s, i) => {
            const bob = Math.abs(Math.sin((frame + s.seed * 7) / 7)) * -26 * ip(frame, [24, 40], [0, 1]);
            return (
              <Bust
                key={i}
                costume="vnLinh"
                backProp="spear"
                flip={s.flip}
                face={s.face}
                seed={s.seed}
                headTilt={Math.sin((frame + s.seed * 5) / 9) * 5}
                transform={placeBust(s.x, s.y + bob, 0.42)}
              />
            );
          })}

          <Bust costume="vnTuong" face="Driven" raise={raise} seed={1} transform={placeBust(960, 660, 0.78)} />

          {Array.from({ length: 36 }, (_, i) => {
            const y = (1080 - ((frame * (1 + random(`gy${i}`) * 2) + random(`go${i}`) * 1080) % 1100));
            return (
              <circle
                key={i}
                cx={random(`gx${i}`) * 1920 + Math.sin(frame / 20 + i) * 15}
                cy={y}
                r={3 + random(`gr${i}`) * 4}
                fill="#fff3c0"
                opacity={0.8}
              />
            );
          })}
        </svg>

        {frame >= 40 && (
          <div
            style={{
              position: "absolute",
              left: 420,
              top: 90,
              padding: "14px 26px",
              background: C.red,
              border: `8px solid ${C.redDark}`,
              borderRadius: 16,
              transform: `rotate(-7deg) scale(${2.4 - 1.4 * stamp})`,
              opacity: Math.min(1, stamp * 1.5) * 0.93,
              color: C.paperLight,
              textAlign: "center",
              fontFamily: font("title"),
              fontWeight: 900,
              lineHeight: 1,
            }}
          >
            <div style={{ fontSize: 76 }}>939</div>
            <div style={{ fontSize: 26, fontFamily: font("body"), fontWeight: 800, letterSpacing: 3, marginTop: 6 }}>NGÔ VƯƠNG</div>
          </div>
        )}
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: "#000", opacity: fadeOut }} />
    </AbsoluteFill>
  );
};
