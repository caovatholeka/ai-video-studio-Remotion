import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Bust, placeBust } from "../../../kit/characters/bust/Bust";
import { Karst } from "../../../kit/scenery/landscape";
import { wavePath, waveLine } from "../../../kit/scenery/water";
import { Stake } from "../../../kit/props/props";
import { SpeechBubble } from "../../../kit/dialogue/dialogue";
import { getScene, sec } from "../timeline";
import { C } from "../../../kit/core/palettes";
import { camT, easeInOut, ip } from "../../../kit/core/anim";

const NQ = { x: 600, shoulder: 640, s: 0.82 };

export const PlanScene: React.FC = () => {
  const frame = useCurrentFrame();
  const bubble = getScene("plan").bubbles![0];
  const bFrom = sec(bubble.from);
  const bTo = sec(bubble.to);
  const talking = frame >= bFrom + 4 && frame < bFrom + 70;

  const zoom = ip(frame, [0, 300], [1.0, 1.08], easeInOut);
  const cx = ip(frame, [0, 300], [960, 900], easeInOut);
  const cy = ip(frame, [0, 300], [540, 520], easeInOut);
  const toScreen = (wx: number, wy: number) => [(wx - cx) * zoom + 960, (wy - cy) * zoom + 540];
  const mouth = toScreen(NQ.x + 90 * NQ.s, NQ.shoulder - 620 * NQ.s + 420 * NQ.s);

  const nod = frame >= bFrom ? Math.sin((frame - bFrom) / 6) * 3 : ip(frame, [20, 60], [0, -4]);

  return (
    <AbsoluteFill style={{ backgroundColor: C.skyBottom }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="planSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={C.skyTop} />
            <stop offset="1" stopColor={C.skyBottom} />
          </linearGradient>
        </defs>
        <g transform={camT(zoom, cx, cy)}>
          <rect x={-400} y={-400} width={2720} height={1300} fill="url(#planSky)" />
          <circle cx={1500} cy={230} r={90} fill="#fbe7b5" />
          <Karst base={700} />
          <rect x={-400} y={690} width={2720} height={30} fill={C.karstNear} />
          <path d={wavePath(720, 5, 300, frame * 0.06)} fill={C.water} />
          <path d={waveLine(760, 4, 220, frame * 0.08)} fill="none" stroke={C.foam} strokeWidth={4} opacity={0.6} />
          <path d={waveLine(820, 4, 260, frame * 0.07 + 2)} fill="none" stroke={C.foam} strokeWidth={4} opacity={0.4} />
          {[0, 1].map((i) => (
            <ellipse key={i} cx={((i * 1100 + frame * 1.5) % 2800) - 400} cy={640 + i * 40} rx={600} ry={30} fill="#fff" opacity={0.35} />
          ))}

          <path d="M 1100 1100 C 1220 900 1560 860 2100 870 L 2100 1300 L 1100 1300 Z" fill="#7d9a5b" stroke={C.ink} strokeWidth={6} />
          <Bust costume="vnLinh" backProp="spear" flip seed={3} face="Serious" transform={placeBust(1420, 770, 0.3)} />
          <Bust costume="vnLinh" backProp="spear" flip seed={7} face="Driven" transform={placeBust(1660, 790, 0.3)} />
          <path d="M 1150 1300 C 1250 980 1600 940 2100 950 L 2100 1300 Z" fill="#6c8a4c" stroke={C.ink} strokeWidth={6} />
          {[0, 1, 2, 3].map((i) => (
            <Stake key={i} x={1260 + i * 38} y={1010 - i * 8} lean={-78 + i * 3} length={300} />
          ))}

          <Bust
            costume="vnTuong"
            face={frame < bFrom ? "Suspicious" : "Serious"}
            talkFace="Explaining"
            talking={talking}
            headTilt={nod}
            seed={1}
            transform={placeBust(NQ.x, NQ.shoulder, NQ.s)}
          />
        </g>
      </svg>
      <SpeechBubble
        from={bFrom}
        to={bTo}
        text={bubble.text}
        speaker={bubble.speaker}
        x={1190}
        y={415}
        tailX={mouth[0] + 40}
        tailY={mouth[1] - 20}
        maxWidth={820}
      />
    </AbsoluteFill>
  );
};
