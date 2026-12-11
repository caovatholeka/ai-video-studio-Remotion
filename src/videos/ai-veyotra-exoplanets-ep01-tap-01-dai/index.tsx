// VEYOTRA — Worlds Beyond Earth — Episode 01
// Editable Remotion Master Composition (24 fps, 21,600 frames, 16:9)
import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, getInputProps, interpolate, staticFile, useCurrentFrame } from "remotion";
import { VideoShell } from "../../kit/core/VideoShell";
import overlays from "./overlays.json";
import { G, kichban, total } from "./timeline";

type ShotItem = {
  shot_id: string;
  src: string;
  start_frame_in_scene: number;
  duration_frames: number;
  fallback_ref: string;
};
type SceneItem = { id: string; shots: ShotItem[] };

const ShotPlayer: React.FC<{ shot: ShotItem }> = ({ shot }) => {
  const props = getInputProps() as { previewRefOnly?: boolean; stem?: string };
  if (props?.stem) return null;
  if (props?.previewRefOnly) {
    return <Img src={staticFile("ai/veyotra-exoplanets-ep01/references/" + shot.fallback_ref + ".png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />;
  }
  return <OffthreadVideo src={staticFile(shot.src)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />;
};

const scenes = Object.fromEntries(
  ((kichban as unknown as { scenes: SceneItem[] }).scenes).map((sc) => {
    const Comp: React.FC = () => (
      <AbsoluteFill style={{ backgroundColor: "#05080D" }}>
        {sc.shots.map((sh) => (
          <Sequence key={sh.shot_id} from={sh.start_frame_in_scene} durationInFrames={sh.duration_frames} layout="none" name={sh.shot_id}>
            <ShotPlayer shot={sh} />
          </Sequence>
        ))}
      </AbsoluteFill>
    );
    Comp.displayName = "Scene_" + sc.id;
    return [sc.id, Comp];
  })
);

const ScienceDisclosures: React.FC = () => {
  const frame = useCurrentFrame();
  const active = overlays.find((o) => frame >= o.start_frame && frame < o.end_frame);
  if (!active) return null;
  const alpha = Math.min(
    interpolate(frame, [active.start_frame, active.start_frame + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [active.end_frame - 10, active.end_frame], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "flex-start", paddingLeft: 56, paddingBottom: 132, pointerEvents: "none" }}>
      <div
        style={{
          opacity: alpha * 0.88,
          fontFamily: G.fonts.body,
          fontSize: 20,
          fontWeight: 600,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "#E9EEF0",
          backgroundColor: "rgba(5, 8, 13, 0.56)",
          borderLeft: "3px solid #78D8E7",
          padding: "8px 16px",
          textShadow: "0 1px 6px rgba(0,0,0,0.9)"
        }}
      >
        {active.text}
      </div>
    </AbsoluteFill>
  );
};

const Video: React.FC = () => {
  const props = getInputProps() as { burnSubtitles?: boolean };
  const activeKichban = props?.burnSubtitles
    ? kichban
    : {
        ...kichban,
        scenes: kichban.scenes.map((s) => ({
          ...s,
          cues: s.cues.map((c) => ({ ...c, text: "" }))
        }))
      };
  return (
    <VideoShell
      kichban={activeKichban}
      scenes={scenes}
      grain={0.08}
      vignette={0.2}
      subtitleFont={G.fonts.body}
      overlay={<ScienceDisclosures />}
    />
  );
};

import { Thumbnail } from "./thumbnail";
export { Thumbnail };

export default {
  slug: "ai-veyotra-exoplanets-ep01-tap-01-dai",
  component: Video,
  durationInFrames: total,
  kichban,
  thumbnail: Thumbnail
};
