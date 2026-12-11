import React from "react";
import { AbsoluteFill } from "remotion";
import { TitleCard } from "../../../kit/dialogue/dialogue";
import { Particles } from "../../../kit/effects/effects";
import { G, kichban } from "../timeline";

export const MoDau: React.FC = () => (
  <AbsoluteFill style={{ background: G.palette.bg }}>
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <Particles kind="dust" count={40} color={G.palette.text} />
    </svg>
    <TitleCard title={kichban.title.toUpperCase()} subtitle={G.label} fontName={G.fonts.title} color={G.palette.text} accent={G.palette.accent} size={120} />
  </AbsoluteFill>
);
