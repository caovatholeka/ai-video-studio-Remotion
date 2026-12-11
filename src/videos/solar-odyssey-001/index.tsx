import React from "react";
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, getInputProps, interpolate, staticFile, useCurrentFrame } from "remotion";
import { font } from "../../kit/core/fonts";
import kichban from "./kichban.json";
import timelineData from "./timeline-data.json";
import { SolarOdysseyThumbnail } from "./thumbnail";

type ShotItem = {
  shot_id: string;
  scene_id: string;
  planet_id: string | null;
  start_frame: number;
  end_frame: number;
  duration_frames: number;
  transition: string;
  playback_rate: number;
  muse_audio_gain: number;
  video_file: string;
};

type OverlayItem = {
  overlay_id: string;
  shot_id: string;
  start_frame: number;
  duration_frames: number;
  text: string;
  style: string;
};

type SubtitleItem = {
  start_frame: number;
  end_frame: number;
  lines: string[];
};

const data = timelineData as {
  project_id: string;
  fps: number;
  total_frames: number;
  shots: ShotItem[];
  overlays: OverlayItem[];
  subtitles: SubtitleItem[];
};

type SolarProps = {
  stem?: "all" | "video" | "audio";
  burnSubtitles?: boolean;
};

const ShotClip: React.FC<{ shot: ShotItem; nextTransition?: string }> = ({ shot, nextTransition }) => {
  const f = useCurrentFrame();
  const dur = shot.duration_frames;
  const fadeInFrames = shot.transition.startsWith("scene_transition") ? 12 : 0;
  const fadeOutFrames =
    shot.transition === "fade_to_black_final_1500_ms"
      ? 36
      : nextTransition?.startsWith("scene_transition")
        ? 12
        : 0;

  let opacity = 1;
  if (fadeInFrames > 0) {
    opacity = Math.min(opacity, interpolate(f, [0, fadeInFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  }
  if (fadeOutFrames > 0) {
    opacity = Math.min(opacity, interpolate(f, [Math.max(0, dur - fadeOutFrames), dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#000", opacity }}>
      <OffthreadVideo
        src={staticFile(shot.video_file)}
        playbackRate={shot.playback_rate}
        muted={shot.muse_audio_gain <= 0}
        volume={shot.muse_audio_gain}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </AbsoluteFill>
  );
};

const ScienceOverlay: React.FC<{ ov: OverlayItem }> = ({ ov }) => {
  const f = useCurrentFrame();
  const dur = Math.max(24, ov.duration_frames);
  const op = Math.min(
    interpolate(f, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(f, [dur - 12, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
  );

  if (ov.overlay_id === "OV_SH001") {
    return (
      <AbsoluteFill style={{ pointerEvents: "none", opacity: op, justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            padding: "28px 56px",
            background: "rgba(4, 6, 12, 0.56)",
            borderTop: "1px solid rgba(126, 184, 218, 0.45)",
            borderBottom: "1px solid rgba(126, 184, 218, 0.45)",
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: font("scifi"), fontWeight: 700, fontSize: 22, letterSpacing: 8, color: "#7eb8da" }}>
            {ov.text}
          </div>
          <div style={{ fontFamily: font("headline"), fontWeight: 700, fontSize: 78, letterSpacing: 6, color: "#f8fafc", marginTop: 10 }}>
            SOLAR ODYSSEY
          </div>
          <div style={{ fontFamily: font("body"), fontWeight: 500, fontSize: 24, letterSpacing: 4, color: "#d6dee8", marginTop: 8 }}>
            A POV JOURNEY THROUGH ALL 8 PLANETS
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (ov.overlay_id === "OV_SH082") {
    return (
      <AbsoluteFill style={{ pointerEvents: "none", opacity: op, justifyContent: "flex-start", alignItems: "center", paddingTop: 112 }}>
        <div
          style={{
            padding: "26px 52px",
            background: "rgba(4, 6, 12, 0.72)",
            borderTop: "1px solid rgba(232, 184, 92, 0.45)",
            borderBottom: "1px solid rgba(232, 184, 92, 0.45)",
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: font("headline"), fontWeight: 700, fontSize: 48, letterSpacing: 5, color: "#f8fafc" }}>
            {ov.text}
          </div>
          <div style={{ fontFamily: font("body"), fontWeight: 500, fontSize: 20, letterSpacing: 2, color: "#c9d4e2", marginTop: 10 }}>
            HELIOS-VANGUARD (FICTIONAL PROBE) · SCIENTIFICALLY INFORMED VISUALIZATION GROUNDED IN NASA / JPL PLANETARY DATA
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (ov.style === "mission_card") {
    const sep = ov.text.includes(" | ") ? " | " : ov.text.includes(" — ") ? " — " : null;
    const [topLine, mainLine] = sep ? ov.text.split(sep, 2) : ["TELEMETRY LOG", ov.text];
    const isLong = mainLine.length > 38;
    return (
      <AbsoluteFill style={{ pointerEvents: "none", opacity: op }}>
        <div
          style={{
            position: "absolute",
            left: 68,
            top: 54,
            maxWidth: 1120,
            padding: "14px 26px",
            background: "linear-gradient(90deg, rgba(4,7,14,0.80) 0%, rgba(4,7,14,0.44) 85%, rgba(4,7,14,0) 100%)",
            borderLeft: "4px solid #e8b85c",
          }}
        >
          <div style={{ fontFamily: font("scifi"), fontWeight: 700, fontSize: 20, letterSpacing: 4, color: "#e8b85c" }}>
            {topLine}
          </div>
          <div style={{ fontFamily: font("headline"), fontWeight: 700, fontSize: isLong ? 28 : 38, letterSpacing: 2.2, color: "#f8fafc", marginTop: 4 }}>
            {mainLine}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: op }}>
      <div
        style={{
          position: "absolute",
          left: 68,
          top: 54,
          padding: "11px 22px",
          background: "linear-gradient(90deg, rgba(4,7,14,0.78) 0%, rgba(4,7,14,0.38) 88%, rgba(4,7,14,0) 100%)",
          borderLeft: "3px solid #7eb8da",
          fontFamily: font("scifi"),
          fontWeight: 700,
          fontSize: 22,
          letterSpacing: 3,
          color: "#e6f2fa",
        }}
      >
        {ov.text}
      </div>
    </AbsoluteFill>
  );
};

const SubtitleLayer: React.FC = () => {
  const f = useCurrentFrame();
  const active = data.subtitles.find((s) => f >= s.start_frame && f < s.end_frame);
  if (!active) return null;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 48, pointerEvents: "none" }}>
      <div
        style={{
          maxWidth: 1380,
          padding: "10px 26px",
          borderRadius: 6,
          background: "rgba(4, 6, 12, 0.76)",
          color: "#f8fafc",
          fontFamily: font("body"),
          fontWeight: 600,
          fontSize: 34,
          lineHeight: 1.3,
          textAlign: "center",
          textShadow: "0 2px 8px rgba(0,0,0,0.85)",
        }}
      >
        {active.lines.map((ln, idx) => (
          <div key={idx}>{ln}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const SolarOdysseyVideo: React.FC<SolarProps> = (props) => {
  const input = getInputProps() as SolarProps;
  const stem = props.stem ?? input.stem ?? "all";
  const burnSubtitles = props.burnSubtitles ?? input.burnSubtitles ?? false;
  const showVisuals = stem !== "audio";
  const showAudio = stem !== "video";

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {showVisuals && (
        <>
          {data.shots.map((shot, i) => (
            <Sequence key={shot.shot_id} from={shot.start_frame} durationInFrames={shot.duration_frames} premountFor={12} name={shot.shot_id}>
              <ShotClip shot={shot} nextTransition={data.shots[i + 1]?.transition} />
            </Sequence>
          ))}

          {data.overlays.map((ov) => (
            <Sequence key={ov.overlay_id} from={ov.start_frame} durationInFrames={ov.duration_frames} name={ov.overlay_id}>
              <ScienceOverlay ov={ov} />
            </Sequence>
          ))}

          {burnSubtitles && <SubtitleLayer />}
        </>
      )}

      {showAudio && <Audio src={staticFile("solar_odyssey_001/audio/master_mix_48k.wav")} volume={1.0} />}
    </AbsoluteFill>
  );
};

export default {
  slug: "solar-odyssey-001",
  component: SolarOdysseyVideo,
  thumbnail: SolarOdysseyThumbnail,
  durationInFrames: data.total_frames,
  kichban: kichban as unknown as import("../../kit/core/timeline").Kichban,
};
