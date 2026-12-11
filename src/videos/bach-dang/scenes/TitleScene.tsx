import React from "react";
import { AbsoluteFill, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PaperBg } from "../../../kit/scenery/paper";
import { karstPath } from "../../../kit/scenery/landscape";
import { C } from "../../../kit/core/palettes";
import { easeOut, ip, shake } from "../../../kit/core/anim";
import { font } from "../../../kit/core/fonts";

const TITLE = "TRẬN BẠCH ĐẰNG";

export const TitleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = ip(frame, [0, 180], [1, 1.06]);
  const stamp = spring({ frame: frame - 40, fps, config: { damping: 9, mass: 0.7 } });
  const sh = shake(frame, 46, 16, 12);
  const underline = ip(frame, [24, 52], [0, 1], easeOut);
  const sub = ip(frame, [58, 80], [0, 1]);

  return (
    <AbsoluteFill>
      <PaperBg />
      <AbsoluteFill style={{ transform: `translate(${sh.x}px, ${sh.y}px) scale(${zoom})` }}>
        <svg width={1920} height={1080} style={{ position: "absolute" }}>
          <defs>
            <linearGradient id="inkFar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={C.ink} stopOpacity={0.22} />
              <stop offset="0.45" stopColor={C.ink} stopOpacity={0} />
            </linearGradient>
            <linearGradient id="inkNear" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={C.ink} stopOpacity={0.4} />
              <stop offset="0.5" stopColor={C.ink} stopOpacity={0} />
            </linearGradient>
          </defs>
          <g transform={`translate(${-frame * 0.4} 0)`}>
            <path d={karstPath("tf", 860, -200, 2300, 140, 360)} fill="url(#inkFar)" />
          </g>
          <g transform={`translate(${-frame * 0.9} 0)`}>
            <path d={karstPath("tn", 990, -200, 2500, 70, 230)} fill="url(#inkNear)" />
          </g>
          {[0, 1, 2].map((i) => (
            <ellipse
              key={i}
              cx={((i * 700 + frame * (1.2 + i * 0.4)) % 2600) - 300}
              cy={780 + i * 70}
              rx={520}
              ry={46}
              fill={C.paperLight}
              opacity={0.55}
            />
          ))}
          {Array.from({ length: 40 }, (_, i) => {
            const x = random(`dx${i}`) * 1920;
            const y = (random(`dy${i}`) * 1080 - frame * (0.3 + random(`ds${i}`) * 0.6) + 1080) % 1080;
            return <circle key={i} cx={x + Math.sin(frame / 30 + i) * 12} cy={y} r={1.5 + random(`dr${i}`) * 2.5} fill={C.ink} opacity={0.18} />;
          })}
          <path
            d="M 430 610 C 760 588 1150 594 1490 604"
            fill="none"
            stroke={C.redDark}
            strokeWidth={14}
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1 1"
            strokeDashoffset={1 - underline}
          />
        </svg>

        <div
          style={{
            position: "absolute",
            top: 400,
            width: "100%",
            textAlign: "center",
            fontFamily: font("title"),
            fontWeight: 900,
            fontSize: 150,
            letterSpacing: 6,
            color: C.ink,
            whiteSpace: "pre",
          }}
        >
          {TITLE.split("").map((ch, i) => {
            const t = ip(frame, [6 + i * 2, 20 + i * 2], [0, 1], easeOut);
            return (
              <span key={i} style={{ display: "inline-block", opacity: t, transform: `translateY(${(1 - t) * 40}px)`, filter: `blur(${(1 - t) * 8}px)` }}>
                {ch}
              </span>
            );
          })}
        </div>

        <div
          style={{
            position: "absolute",
            top: 650,
            width: "100%",
            textAlign: "center",
            opacity: sub,
            fontFamily: font("body"),
            fontWeight: 700,
            fontSize: 50,
            letterSpacing: 6,
            color: C.redDark,
          }}
        >
          Ngô Quyền đánh tan quân Nam Hán
        </div>

        {frame >= 40 && (
          <div
            style={{
              position: "absolute",
              left: 1490,
              top: 250,
              width: 190,
              height: 190,
              background: C.red,
              border: `8px solid ${C.redDark}`,
              borderRadius: 18,
              transform: `rotate(-9deg) scale(${2.6 - 1.6 * stamp})`,
              opacity: Math.min(1, stamp * 1.5) * 0.92,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: C.paperLight,
              fontFamily: font("title"),
              fontWeight: 900,
              fontSize: 82,
              boxShadow: "inset 0 0 0 6px rgba(255,255,255,0.25)",
            }}
          >
            938
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
