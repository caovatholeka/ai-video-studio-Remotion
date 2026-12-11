import React from "react";
import { RomanSlaveThumbnail } from "./thumbnail";
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  getInputProps,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { font } from "../../kit/core/fonts";
import { duckGain } from "../../kit/audio/sfx";
import data from "./timeline-data.json";
import kichban from "./kichban.json";

type ShotItem = (typeof data.shots)[number];
type OverlayItem = (typeof data.overlays)[number];

const stemOn = (kind: "voice" | "bed") => {
  const st = (getInputProps() as { stem?: string }).stem ?? "all";
  return st === "all" || st === kind;
};

const burnSubtitlesOn = () => {
  const b = (getInputProps() as { burnSubtitles?: boolean }).burnSubtitles;
  return b !== false;
};

const NARR_INTERVALS: Array<[number, number]> = data.narration.map((n) => [n.startFrame, n.startFrame + n.voiceFrames]);

const SFX_VOLUME_BY_ID: Record<string, number> = {
  mat_scrape: 0.45,
  door: 0.55,
  steps: 0.48,
  cloth: 0.35,
  wax: 0.42,
  jar: 0.55,
  pour: 0.52,
  fire: 0.38,
  cart: 0.52,
  murmur: 0.34,
  coin: 0.48,
  keys: 0.52,
  night: 0.28,
};

const MUSIC_VOLUME_BY_CUE: Record<string, number> = {
  SCORE_A: 0.16,
  SCORE_B: 0.17,
  SCORE_C: 0.15,
  SCORE_D: 0.18,
  SCORE_E: 0.16,
};

function wrapTwoLines(text: string, maxChars = 54): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  if (text.length <= maxChars) return [text];
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if (!cur) {
      cur = w;
    } else if (cur.length + 1 + w.length <= maxChars) {
      cur += " " + w;
    } else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  if (lines.length <= 2) return lines;
  // Rebalance into 2 balanced lines if possible
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

const ShotLayer: React.FC<{ shot: ShotItem }> = ({ shot }) => {
  const f = useCurrentFrame();
  const isEndFade = shot.transition === "fade_to_black_last_750_ms";
  const fadeOutOp = isEndFade ? interpolate(f, [Math.max(0, shot.durationFrames - 18), shot.durationFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;

  // Editorial reuse or fallback still plate with restrained slow breath/crop
  if (shot.generation_method === "editorial_reuse" || !shot.videoSrc) {
    const isS18Crop = shot.shot_id === "S18-SH01";
    const isDarkLamp = shot.shot_id === "S18-SH03" || shot.shot_id === "S17-SH03";
    const scale = isS18Crop ? 1.32 : interpolate(f, [0, shot.durationFrames], [1.0, 1.03]);
    const tx = isS18Crop ? -120 : 0;
    const ty = isS18Crop ? 80 : 0;
    const brightness = isDarkLamp ? interpolate(f, [0, shot.durationFrames], [0.78, 0.35]) : isS18Crop ? 0.58 : 0.92;
    return (
      <AbsoluteFill style={{ backgroundColor: "#000", opacity: fadeOutOp }}>
        {shot.imageSrc ? (
          <Img
            src={staticFile(shot.imageSrc)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${scale}) translate(${tx}px, ${ty}px)`,
              filter: `brightness(${brightness})`,
            }}
          />
        ) : (
          <AbsoluteFill style={{ backgroundColor: "#0d0b09", justifyContent: "center", alignItems: "center", color: "#8c8273", fontFamily: font("serif"), fontSize: 34 }}>
            {shot.shot_id} — MEDIA PENDING
          </AbsoluteFill>
        )}
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#000", opacity: fadeOutOp }}>
      <OffthreadVideo
        src={staticFile(shot.videoSrc)}
        muted={!shot.keepNativeAudio}
        volume={shot.keepNativeAudio ? 0.25 : 0}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </AbsoluteFill>
  );
};

const EditorialOverlay: React.FC<{ ov: OverlayItem }> = ({ ov }) => {
  const f = useCurrentFrame();
  const op = Math.min(
    interpolate(f, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(f, [Math.max(14, ov.durationFrames - 14), ov.durationFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
  );
  const isDay = ov.rawText.startsWith("DAY ");
  const isClosing = ["S17-SH03", "S18-SH01", "S18-SH03"].includes(ov.shot_id);

  if (isDay) {
    const [dayPart, titlePart] = ov.text.split(" — ");
    return (
      <AbsoluteFill style={{ pointerEvents: "none", opacity: op }}>
        <div
          style={{
            position: "absolute",
            left: 84,
            top: 74,
            padding: "16px 26px",
            background: "linear-gradient(90deg, rgba(12,10,8,0.72) 0%, rgba(12,10,8,0.35) 85%, rgba(12,10,8,0) 100%)",
            borderLeft: "3px solid rgba(214, 178, 118, 0.85)",
          }}
        >
          <div style={{ fontFamily: font("body"), fontWeight: 700, fontSize: 22, letterSpacing: 5, color: "#d6b276" }}>{dayPart}</div>
          {titlePart && <div style={{ fontFamily: font("serif"), fontWeight: 700, fontSize: 40, letterSpacing: 2, color: "#f5efe6", marginTop: 4 }}>{titlePart}</div>}
        </div>
      </AbsoluteFill>
    );
  }

  if (ov.shot_id === "S01-SH03") {
    return (
      <AbsoluteFill style={{ pointerEvents: "none", opacity: op, alignItems: "center", justifyContent: "flex-start", paddingTop: 120 }}>
        <div style={{ textAlign: "center", padding: "26px 48px", background: "rgba(10, 8, 7, 0.64)", borderTop: "1px solid rgba(214,178,118,0.45)", borderBottom: "1px solid rgba(214,178,118,0.45)" }}>
          <div style={{ fontFamily: font("body"), fontWeight: 700, fontSize: 22, letterSpacing: 7, color: "#d6b276" }}>SECOND TIMELINE</div>
          <div style={{ fontFamily: font("serif"), fontWeight: 700, fontSize: 64, letterSpacing: 4, color: "#f7f1e7", marginTop: 8 }}>ROME, 117 CE</div>
          <div style={{ fontFamily: font("body"), fontWeight: 500, fontSize: 20, letterSpacing: 4, color: "#cfc6b8", marginTop: 10 }}>
            HISTORICAL FICTION · DRAMATIZED FIRST-PERSON EXPERIENCE
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (isClosing) {
    const subNote =
      ov.shot_id === "S17-SH03"
        ? "Historical context grounded in Roman legal & material comparanda; household characters are dramatized."
        : ov.shot_id === "S18-SH01"
          ? "Individual names and oil-store dispute are fictionalized within documented Roman property law."
          : "You Wake Up as a Roman Slave in 117 AD";
    return (
      <AbsoluteFill style={{ pointerEvents: "none", opacity: op, alignItems: "center", justifyContent: "flex-start", paddingTop: 110 }}>
        <div style={{ maxWidth: 1180, textAlign: "center", padding: "22px 44px", background: "rgba(10, 8, 7, 0.72)", borderRadius: 4 }}>
          <div style={{ fontFamily: font("serif"), fontWeight: 700, fontSize: 44, letterSpacing: 3, color: "#f5efe6" }}>{ov.text}</div>
          <div style={{ fontFamily: font("body"), fontWeight: 500, fontSize: 22, letterSpacing: 1, color: "#d2c8b8", marginTop: 10 }}>{subNote}</div>
        </div>
      </AbsoluteFill>
    );
  }

  return null;
};

const SubtitleLayer: React.FC = () => {
  const f = useCurrentFrame();
  if (!burnSubtitlesOn()) return null;
  const active = data.narration.find((n) => f >= n.startFrame && f < n.subEndFrame);
  if (!active) return null;
  const op = Math.min(
    interpolate(f, [active.startFrame, active.startFrame + 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(f, [active.subEndFrame - 4, active.subEndFrame], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
  );
  const lines = wrapTwoLines(active.text, 56);
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 52, pointerEvents: "none" }}>
      <div
        style={{
          opacity: op,
          maxWidth: 1360,
          padding: "10px 26px",
          borderRadius: 8,
          background: "rgba(12, 10, 8, 0.72)",
          color: "#f7f3ec",
          fontFamily: font("body"),
          fontWeight: 600,
          fontSize: 38,
          lineHeight: 1.28,
          textAlign: "center",
          textShadow: "0 2px 6px rgba(0,0,0,0.75)",
        }}
      >
        {lines.map((ln, idx) => (
          <div key={idx}>{ln}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const RomanSlaveVideo: React.FC = () => {
  const showVisuals = stemOn("voice") && stemOn("bed");
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {showVisuals && (
        <>
          {/* Video / Plate Track */}
          {data.shots.map((shot) => (
            <Sequence key={shot.shot_id} from={shot.startFrame} durationInFrames={shot.durationFrames} name={shot.shot_id}>
              <ShotLayer shot={shot} />
            </Sequence>
          ))}

          {/* Subtle warm cinematic vignette */}
          <AbsoluteFill
            style={{
              pointerEvents: "none",
              background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 58%, rgba(0,0,0,0.34) 100%)",
            }}
          />

          {/* Editorial Day & Historical Cards (upper safe area) */}
          {data.overlays.map((ov) => (
            <Sequence key={`ov-${ov.shot_id}`} from={ov.startFrame} durationInFrames={ov.durationFrames} name={`ov:${ov.shot_id}`}>
              <EditorialOverlay ov={ov} />
            </Sequence>
          ))}

          {/* Lower Safe Area Subtitles */}
          <SubtitleLayer />
        </>
      )}

      {/* Voiceover Stem (Kokoro am_michael) */}
      {stemOn("voice") &&
        data.narration.map((n) => (
          <Sequence key={n.narration_id} from={n.startFrame} durationInFrames={n.voiceFrames} layout="none" name={n.narration_id}>
            <Audio src={staticFile(n.src)} volume={1.0} />
          </Sequence>
        ))}

      {/* Ambience Room-Tone Bed */}
      {stemOn("bed") &&
        data.shots.map((shot) => {
          const base = shot.ambienceIsOutdoor ? 0.22 : 0.16;
          return (
            <Sequence key={`amb-${shot.shot_id}`} from={shot.startFrame} durationInFrames={shot.durationFrames} layout="none" name={`amb:${shot.shot_id}`}>
              <Audio
                src={staticFile(shot.ambienceSrc)}
                loop
                volume={(lf) => {
                  const absF = shot.startFrame + lf;
                  const fade = Math.min(1, lf / 6, (shot.durationFrames - lf) / 6);
                  return Math.max(0, base * fade * duckGain(NARR_INTERVALS, absF, 0.5, 6));
                }}
              />
            </Sequence>
          );
        })}

      {/* Synchronized Foley Track */}
      {stemOn("bed") &&
        data.fx.map((fx) => {
          const base = SFX_VOLUME_BY_ID[fx.sound_id] ?? 0.45;
          return (
            <Sequence key={fx.id} from={fx.startFrame} durationInFrames={fx.maxFrames} layout="none" name={fx.id}>
              <Audio
                src={staticFile(fx.src)}
                volume={(lf) => {
                  const absF = fx.startFrame + lf;
                  const fadeOut = Math.min(1, (fx.maxFrames - lf) / 6);
                  return Math.max(0, base * fadeOut * duckGain(NARR_INTERVALS, absF, 0.4, 6));
                }}
              />
            </Sequence>
          );
        })}

      {/* Independent Music Track (strictly inside approved music_windows, silent in quiet_spans) */}
      {stemOn("bed") &&
        data.music.map((m, idx) => {
          const base = MUSIC_VOLUME_BY_CUE[m.cue_id] ?? 0.16;
          const fadeFrames = Math.min(24, Math.floor(m.durationFrames / 3));
          return (
            <Sequence key={`mus-${idx}`} from={m.startFrame} durationInFrames={m.durationFrames} layout="none" name={`mus:${m.cue_id}`}>
              <Audio
                src={staticFile(m.src)}
                loop
                volume={(lf) => {
                  const absF = m.startFrame + lf;
                  const fade = Math.min(1, lf / fadeFrames, (m.durationFrames - lf) / fadeFrames);
                  return Math.max(0, base * fade * duckGain(NARR_INTERVALS, absF, 0.35, 10));
                }}
              />
            </Sequence>
          );
        })}
    </AbsoluteFill>
  );
};

export default {
  slug: "roman-slave-117",
  component: RomanSlaveVideo,
  thumbnail: RomanSlaveThumbnail,
  durationInFrames: data.totalFrames,
  kichban: kichban as unknown as import("../../kit/core/timeline").Kichban,
};
