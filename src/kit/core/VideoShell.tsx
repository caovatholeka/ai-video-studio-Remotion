// Khung video chuẩn: chuỗi cảnh + chuyển cảnh + giọng thuyết minh + âm thanh từng cảnh (tự nhỏ đi khi có lời đọc)
// + nhạc nền + chỉnh màu + nhiễu hạt + viền tối + phụ đề (khớp giọng).
import React from "react";
import { AnChu } from "./AnChu";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { ColorGrade, GradePreset, Grain, Vignette } from "../effects/grade";
import { Subtitles } from "../dialogue/dialogue";
import { Kichban, buildTimeline } from "./timeline";
import { DuckProvider, MIX, SceneSfx, stemOn } from "../audio/sfx";
import { MusicBed, musicSegments } from "../audio/music";

const PRESENT = { fade: () => fade(), slide: () => slide(), wipe: () => wipe() };

export const VideoShell: React.FC<{
  kichban: Kichban;
  scenes: Record<string, React.FC>;
  grade?: GradePreset;
  grain?: number; // 0 = tắt
  vignette?: number;
  subtitleFont?: string;
  overlay?: React.ReactNode; // lớp phủ thêm (OldFilm, Rain toàn cục...)
  subtitle?: { size?: number; bottom?: number; maxChars?: number }; // khung dọc 9:16: chữ to hơn, dòng ngắn, đặt cao hơn
}> = ({ kichban, scenes, grade = "none", grain = 0.35, vignette = 0.5, subtitleFont = "body", overlay, subtitle }) => {
  const t = buildTimeline(kichban);
  const kind = kichban.transition ?? "fade";
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <AnChu />
      <ColorGrade preset={grade}>
        <TransitionSeries>
          {kichban.scenes.flatMap((s, i) => {
            const Scene = scenes[s.id];
            if (!Scene) throw new Error(`Thiếu component cho cảnh "${s.id}"`);
            const seq = (
              <TransitionSeries.Sequence key={s.id} durationInFrames={s.durationInFrames}>
                <DuckProvider intervals={t.narrationByScene[i]}>
                  <Scene />
                  <SceneSfx items={s.sfx ?? []} sceneDuration={s.durationInFrames} />
                </DuckProvider>
              </TransitionSeries.Sequence>
            );
            if (i === 0 || kind === "none") return [seq];
            return [<TransitionSeries.Transition key={`t${i}`} presentation={PRESENT[kind]() as any} timing={linearTiming({ durationInFrames: kichban.transitionFrames })} />, seq];
          })}
        </TransitionSeries>
      </ColorGrade>
      {stemOn("voice") &&
        t.cues
        .filter((c) => c.voiceFile)
        .map((c, i) => (
          <Sequence key={"vo" + i} from={c.start} durationInFrames={c.voiceFrames} layout="none" name={"giọng: " + c.text.slice(0, 24)}>
            <Audio src={staticFile(c.voiceFile!)} volume={MIX.voice} />
          </Sequence>
        ))}
      <MusicBed
        segments={musicSegments(kichban.scenes.map((s, i) => ({ start: t.starts[i], duration: s.durationInFrames, music: s.music })), kichban.music)}
        narration={t.narrationAbs}
        fps={kichban.fps}
      />
      {overlay}
      {grain > 0 && <Grain opacity={grain} />}
      {vignette > 0 && <Vignette strength={vignette} />}
      <Subtitles cues={t.cues} fontName={subtitleFont} {...subtitle} />
    </AbsoluteFill>
  );
};
