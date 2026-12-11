// Video AI: POV: You Approach a Black Hole — What Happens to Space and Time? — dai (16:9).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ClipScene } from "../../kit/ai/ClipScene";
import { VideoShell } from "../../kit/core/VideoShell";
import { DISCLOSURE_OVERLAYS } from "./overlays";
import { VbhThumbnail } from "./thumbnail";
import { G, kichban, total } from "./timeline";

type Canh = { id: string; durationInFrames: number; clips?: Array<{ src: string; giay: number }>; clip?: { src: string; giay: number } };
const scenes = Object.fromEntries(
  (kichban.scenes as unknown as Canh[]).map((s) => {
    const C: React.FC = () => <ClipScene clips={s.clips ?? [s.clip!]} sceneFrames={s.durationInFrames} />;
    C.displayName = "Clip_" + s.id;
    return [s.id, C];
  }),
);

const CUT_TO_BLACK_FRAME = 28656; // 19:54 at 24 fps: final 6 s cut to black + silence

const VeyotraOverlays: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame >= CUT_TO_BLACK_FRAME) {
    return <AbsoluteFill style={{ backgroundColor: "#000000", pointerEvents: "none" }} />;
  }
  const active = DISCLOSURE_OVERLAYS.find((o) => frame >= o.from && frame < o.to);
  if (!active) return null;

  const alpha = Math.min(
    interpolate(frame, [active.from, active.from + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [active.to - 8, active.to], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
  );

  if (active.id === "SH-005") {
    return (
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 52, pointerEvents: "none" }}>
        <div
          style={{
            opacity: alpha,
            textAlign: "center",
            fontFamily: G.fonts.body,
            color: "rgba(255, 255, 255, 0.92)",
            textShadow: "0 2px 12px rgba(0, 0, 0, 0.85)",
          }}
        >
          <div style={{ fontSize: 18, letterSpacing: "0.38em", textTransform: "uppercase", color: "rgba(255,255,255,0.68)", marginBottom: 10 }}>
            VEYOTRA
          </div>
          <div style={{ fontSize: 44, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase" }}>
            BLACK HOLE: BEYOND THE EVENT HORIZON
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "flex-start", paddingLeft: 48, paddingBottom: 152, pointerEvents: "none" }}>
      <div
        style={{
          opacity: alpha * 0.72,
          fontFamily: G.fonts.body,
          fontSize: 18,
          fontWeight: 500,
          letterSpacing: "0.09em",
          fontVariantCaps: "small-caps",
          textTransform: "uppercase",
          color: "#ffffff",
          textShadow: "0 1px 4px rgba(0, 0, 0, 0.9)",
          maxWidth: 1100,
        }}
      >
        {active.text}
      </div>
    </AbsoluteFill>
  );
};

const Video: React.FC = () => (
  <VideoShell
    kichban={kichban}
    scenes={scenes}
    grain={0.12}
    vignette={0.25}
    subtitleFont={G.fonts.body}
    overlay={<VeyotraOverlays />}
  />
);

export default {
  slug: "ai-veyotra-black-hole-001-tap-01-dai",
  component: Video,
  durationInFrames: total,
  kichban,
  thumbnail: VbhThumbnail,
};
