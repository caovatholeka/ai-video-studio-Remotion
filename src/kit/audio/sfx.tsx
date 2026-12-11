// Âm thanh: hiệu ứng (SFX), âm nền lặp (ambience), nhạc nền. Thư viện: src/kit/audio/sfx-library.json
// (tạo bởi scripts/sfx/synth.mjs và scripts/sfx/import.mjs). File nằm trong public/.
// Đặt trong CẢNH: thời gian `at`/`from`/`to` là frame tính từ đầu cảnh (giống mọi thứ khác).
import React from "react";
import { Audio, Sequence, getInputProps, interpolate, staticFile, useVideoConfig } from "remotion";
import LIB from "./sfx-library.json";

// Ducking: khi có lời thuyết minh, hiệu ứng tự nhỏ lại cho rõ giọng.
// VideoShell bọc mỗi cảnh bằng DuckProvider (các khoảng có lời đọc, frame tính từ đầu cảnh).
const DuckCtx = React.createContext<Array<[number, number]>>([]);
export const useDuckIntervals = () => React.useContext(DuckCtx);
export const DuckProvider: React.FC<{ intervals: Array<[number, number]>; children: React.ReactNode }> = ({ intervals, children }) => (
  <DuckCtx.Provider value={intervals}>{children}</DuckCtx.Provider>
);
// Hệ số âm lượng tại frame f (từ đầu cảnh): 1 khi im lặng, depth khi đang có lời; vào/ra mềm trong "ramp" frame.
export const duckGain = (intervals: Array<[number, number]>, f: number, depth: number, ramp = 8) => {
  let g = 1;
  for (const [a, b] of intervals) {
    const inside = Math.min(1, Math.max(0, (f - (a - ramp)) / ramp), Math.max(0, (b + ramp - f) / ramp));
    g = Math.min(g, 1 - (1 - depth) * inside);
  }
  return g;
};
// BÀN TRỘN CHUNG (một chỗ duy nhất để chỉnh tương quan âm lượng).
// Giọng thuyết minh = 1. Hiệu ứng & nhạc nhân thêm hệ số dưới; khi có lời đọc tự hạ xuống "duck…".
// Kiểm tra bằng máy: node scripts/audio-mix-check.mjs <slug>  (mục tiêu: giọng cao hơn nền ≥ 10 dB khi đang đọc).
export const MIX = {
  voice: 1.0,
  sfx: 0.8, // hệ số chung cho mọi hiệu ứng
  music: 0.22, // nhạc nền (đã nhân trước khi duck)
  duckOneShot: 0.35, // tiếng một lần (va chạm, trống…) khi đang có lời
  duckLoop: 0.25, // âm nền lặp (sóng, gió, lửa) khi đang có lời
  duckMusic: 0.35, // nhạc nền khi đang có lời
};
export const DUCK = { oneShot: MIX.duckOneShot, loop: MIX.duckLoop };

// Tách "stem" để đo mix khi không nghe được: --props='{"stem":"voice"}' hoặc '{"stem":"bed"}' (hiệu ứng + nhạc).
export const stemOn = (kind: "voice" | "bed") => {
  const st = (getInputProps() as { stem?: string }).stem ?? "all";
  return st === "all" || st === kind;
};

export type SfxEntry = { file: string; duration: number; loop: boolean; label: string; tags: string[]; source: string; license: string; credit: string | null };
export const SFX = LIB as Record<string, SfxEntry>;

// id có thể là tên NHÓM ("kiem-cham") → tự chọn biến thể kiem-cham-1..n theo `variant` (để các lần chém không giống hệt nhau).
export const resolveSfx = (id: string, variant = 0): string => {
  if (SFX[id]) return id;
  const group = Object.keys(SFX).filter((k) => k.startsWith(`${id}-`) && /-\d+$/.test(k));
  if (!group.length) throw new Error(`Không có âm thanh "${id}". Xem src/kit/audio/sfx-library.json hoặc chạy scripts/sfx/synth.mjs`);
  return group[Math.abs(variant) % group.length];
};

// Âm thanh phát MỘT LẦN tại frame `at`.
// offset = bắt đầu từ giây thứ mấy TRONG FILE (bản ghi dài: chọn đoạn hay bằng scripts/sfx/analyze.mjs);
// trim = chỉ phát bấy nhiêu giây (tự fade-out 0.15s cuối để không bị "cụt").
export const Sfx: React.FC<{ id: string; at: number; volume?: number; rate?: number; variant?: number; offset?: number; trim?: number }> = ({
  id,
  at,
  volume = 1,
  rate = 1,
  variant = 0,
  offset = 0,
  trim,
}) => {
  const { fps } = useVideoConfig();
  const e = SFX[resolveSfx(id, variant)];
  const playSec = Math.max(0.05, Math.min(trim ?? Infinity, e.duration - offset));
  const len = Math.ceil((playSec / rate) * fps) + 1;
  const tail = Math.min(len, Math.round(0.15 * fps));
  const duck = React.useContext(DuckCtx);
  const vol = (f: number) => MIX.sfx * volume * (trim ? Math.min(1, (len - f) / tail) : 1) * duckGain(duck, Math.round(at) + f, DUCK.oneShot);
  if (!stemOn("bed")) return null;
  return (
    <Sequence from={Math.round(at)} durationInFrames={len} layout="none" name={`sfx:${id}`}>
      <Audio src={staticFile(e.file)} volume={vol} playbackRate={rate} trimBefore={offset ? Math.round(offset * fps) : undefined} />
    </Sequence>
  );
};

// Âm nền LẶP từ frame `from` tới `to`, có fade vào/ra. volume có thể là số hoặc mảng keyframe [[frame, vol], ...] (frame tính từ `from`).
export const SfxLoop: React.FC<{ id: string; from: number; to: number; volume?: number | Array<[number, number]>; fadeIn?: number; fadeOut?: number }> = ({
  id,
  from,
  to,
  volume = 0.5,
  fadeIn = 15,
  fadeOut = 15,
}) => {
  const e = SFX[resolveSfx(id)];
  const dur = Math.max(1, Math.round(to - from));
  const duck = React.useContext(DuckCtx);
  const vol = (f: number) => {
    const base = typeof volume === "number" ? volume : interpolate(f, volume.map((k) => k[0]), volume.map((k) => k[1]), { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const fade = Math.min(fadeIn ? Math.min(1, f / fadeIn) : 1, fadeOut ? Math.min(1, (dur - f) / fadeOut) : 1);
    return Math.max(0, MIX.sfx * base * fade * duckGain(duck, Math.round(from) + f, DUCK.loop));
  };
  if (!stemOn("bed")) return null;
  return (
    <Sequence from={Math.round(from)} durationInFrames={dur} layout="none" name={`loop:${id}`}>
      <Audio src={staticFile(e.file)} volume={vol} loop />
    </Sequence>
  );
};

// Chuỗi đều nhau: vd tiếng bước chân, nhịp trống. every = số frame giữa 2 lần.
export const SfxSeries: React.FC<{ id: string; from: number; to: number; every: number; volume?: number; jitter?: number }> = ({ id, from, to, every, volume = 1, jitter = 0 }) => {
  const hits: number[] = [];
  for (let f = from, i = 0; f < to; f += every, i++) hits.push(f + ((i * 7919) % 7 - 3) * jitter);
  return (
    <>
      {hits.map((f, i) => (
        <Sfx key={i} id={id} at={f} volume={volume} variant={i} />
      ))}
    </>
  );
};

// Mục âm thanh khai báo trong kichban.json (giây, tính từ đầu cảnh):
//   { "id": "kiem-cham", "at": 3.2, "volume": 0.8 }                 → phát 1 lần
//   { "id": "song-nuoc", "from": 0, "to": 10, "volume": 0.3 }       → âm nền lặp
//   { "id": "trong-tran", "from": 1, "to": 5, "every": 0.62 }       → chuỗi đều
//   { "id": "rec-war-cry-1", "at": 10.4, "offset": 1.05, "trim": 4 } → bản ghi dài: phát 4 giây bắt đầu từ giây 1.05 của file
export type KichbanSfx = { id: string; at?: number; from?: number; to?: number; every?: number; volume?: number; rate?: number; variant?: number; offset?: number; trim?: number; fadeIn?: number; fadeOut?: number };

export const SceneSfx: React.FC<{ items: KichbanSfx[]; sceneDuration: number }> = ({ items, sceneDuration }) => {
  const { fps } = useVideoConfig();
  const fr = (s: number) => Math.round(s * fps);
  return (
    <>
      {items.map((it, i) => {
        if (it.at !== undefined) return <Sfx key={i} id={it.id} at={fr(it.at)} volume={it.volume} rate={it.rate} variant={it.variant ?? i} offset={it.offset} trim={it.trim} />;
        const from = fr(it.from ?? 0);
        const to = it.to !== undefined ? fr(it.to) : sceneDuration;
        if (it.every) return <SfxSeries key={i} id={it.id} from={from} to={to} every={fr(it.every)} volume={it.volume} />;
        return <SfxLoop key={i} id={it.id} from={from} to={to} volume={it.volume} fadeIn={it.fadeIn !== undefined ? fr(it.fadeIn) : 15} fadeOut={it.fadeOut !== undefined ? fr(it.fadeOut) : 15} />;
      })}
    </>
  );
};

// Nhạc nền: xem kit/audio/music.tsx (MusicBed — nhạc theo từng cảnh).

// Dòng ghi nguồn cho các âm thanh có yêu cầu ghi công (bản ghi CC BY).
export const sfxCredits = (ids: string[]) => Array.from(new Set(ids.map((id) => SFX[resolveSfx(id)]?.credit).filter(Boolean))) as string[];
