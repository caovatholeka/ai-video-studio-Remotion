// NHẠC NỀN THEO GIAI ĐOẠN: mỗi cảnh trong kichban.json có "music" (id trong kho nhạc, hoặc null = im).
// Các cảnh LIỀN NHAU cùng id → một đoạn nhạc chạy liền (không phát lại từ đầu). Đổi id → chuyển nhạc mượt (crossfade).
// Nhạc tự nhỏ đi khi có lời thuyết minh. Kho nhạc: src/kit/audio/music-library.json (scripts/music/*.mjs).
import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import LIB from "./music-library.json";
import { MIX, duckGain, stemOn } from "./sfx";

export type MusicEntry = {
  file: string;
  title: string;
  moods: string[];
  duration: number;
  loopable: boolean;
  energy?: string;
  artist?: string;
  license: string;
  credit: string | null;
  source?: string;
  notes?: string;
};
export const MUSIC = LIB as Record<string, MusicEntry>;
export type SceneMusic = string | null | { id: string | null; volume?: number; offset?: number };

const parse = (m: SceneMusic | undefined): { id: string | null; volume: number; offset: number } | undefined => {
  if (m === undefined) return undefined;
  if (m === null) return { id: null, volume: 1, offset: 0 };
  if (typeof m === "string") return { id: m, volume: 1, offset: 0 };
  return { id: m.id, volume: m.volume ?? 1, offset: m.offset ?? 0 };
};

// Tính các đoạn nhạc tuyệt đối từ danh sách cảnh (bắt đầu, độ dài) + nhạc mặc định của video.
export const musicSegments = (
  scenes: Array<{ start: number; duration: number; music?: SceneMusic }>,
  fallback?: SceneMusic,
) => {
  const segs: Array<{ id: string; start: number; end: number; volume: number; offset: number }> = [];
  for (const s of scenes) {
    const m = parse(s.music) ?? parse(fallback);
    if (!m || !m.id) continue;
    const last = segs[segs.length - 1];
    if (last && last.id === m.id && last.end >= s.start - 1) last.end = s.start + s.duration;
    else segs.push({ id: m.id, start: s.start, end: s.start + s.duration, volume: m.volume, offset: m.offset });
  }
  return segs;
};

export const MusicBed: React.FC<{
  segments: ReturnType<typeof musicSegments>;
  narration: Array<[number, number]>; // khoảng có lời đọc (frame tuyệt đối)
  fps: number;
  fade?: number; // số frame fade vào/ra (crossfade khi đổi nhạc)
}> = ({ segments, narration, fps, fade = 45 }) => {
  if (!stemOn("bed")) return null;
  return (
    <>
      {segments.map((sg, i) => {
        const e = MUSIC[sg.id];
        if (!e) throw new Error(`Không có nhạc "${sg.id}" trong kho (src/kit/audio/music-library.json). Xem: node scripts/music/list.mjs`);
        const from = Math.max(0, sg.start - (i > 0 ? Math.round(fade / 2) : 0));
        const dur = sg.end - from + (i < segments.length - 1 ? Math.round(fade / 2) : 0);
        const vol = (f: number) => {
          const fin = Math.min(1, f / fade);
          const fout = Math.min(1, (dur - f) / fade);
          return Math.max(0, MIX.music * sg.volume * Math.min(fin, fout) * duckGain(narration, from + f, MIX.duckMusic, 12));
        };
        return (
          <Sequence key={i} from={from} durationInFrames={dur} layout="none" name={`nhạc: ${sg.id}`}>
            <Audio src={staticFile(e.file)} volume={vol} loop={e.loopable || e.duration * fps < dur} trimBefore={sg.offset ? Math.round(sg.offset * fps) : undefined} />
          </Sequence>
        );
      })}
    </>
  );
};

export const musicCredits = (ids: string[]) => Array.from(new Set(ids.map((id) => MUSIC[id]?.credit).filter(Boolean))) as string[];
