// Đọc kịch bản (kichban.json) → mốc thời gian tuyệt đối cho cảnh & phụ đề. Dùng chung cho mọi video.
import type { Cue } from "../dialogue/dialogue";
import type { KichbanSfx } from "../audio/sfx";
import type { SceneMusic } from "../audio/music";

// say: câu ĐỌC khác câu hiển thị (tuỳ chọn). voice: do scripts/voice/gen-voice.mjs ghi (file giọng + độ dài giây).
export type KichbanCue = { from: number; to: number; text: string; say?: string; voice?: { file: string; duration: number; words?: Array<{ text: string; start: number; end: number }>; cer?: number }; khoanhKhac?: KhoanhKhac };
// Khoảnh khắc đắt giá (skill dao-dien-hinh-anh): đánh dấu trên câu tả nó; scripts/soat-hinh.mjs xuất ảnh đầu/giữa/cuối câu để đối chiếu TRƯỚC → SAU.
export type KhoanhKhac = { ten: string; truoc?: string; sau: string };
export type KichbanBubble = KichbanCue & { speaker: string; variant?: "speech" | "think" | "shout" | "whisper" };
// sfx: âm thanh của cảnh (giây tính từ đầu cảnh) — xem kit/audio/sfx.tsx
// music: id nhạc trong kho cho cảnh này (null = im lặng; bỏ trống = dùng nhạc mặc định của video). Xem skill am-thanh.
export type KichbanScene = { id: string; title?: string; phase?: string; durationInFrames: number; cues: KichbanCue[]; bubbles?: KichbanBubble[]; sfx?: KichbanSfx[]; music?: SceneMusic; notes?: string };
export type Kichban = {
  title: string;
  fps: number;
  width: number;
  height: number;
  transitionFrames: number;
  transition?: "fade" | "slide" | "wipe" | "none";
  genre?: string;
  credits?: string[];
  music?: SceneMusic; // nhạc mặc định cho mọi cảnh không khai báo "music"
  motif?: string; // mô típ đã chọn (src/kit/motifs.ts)
  voice?: { engine?: string; voice?: string; speed?: number; ref_audio?: string }; // giọng thuyết minh (gen-voice.mjs)
  scenes: KichbanScene[];
};

// Karaoke: chữ HIỂN THỊ ("Năm 938") có thể khác chữ ĐỌC ("năm chín trăm ba mươi tám").
// Ghép theo tỉ lệ ký tự: từ hiển thị thứ k sáng lên khi giọng đọc đi được cùng tỉ lệ ký tự (mốc từ Whisper).
const karaoke = (text: string, spoken: Array<{ text: string; start: number; end: number }>, startFrame: number, fps: number) => {
  const total = spoken.reduce((a, w) => a + w.text.length, 0) || 1;
  const timeAt = (p: number) => {
    let acc = 0;
    for (const w of spoken) {
      const next = acc + w.text.length / total;
      if (p <= next) return w.start + ((p - acc) / Math.max(1e-6, next - acc)) * (w.end - w.start);
      acc = next;
    }
    return spoken[spoken.length - 1].end;
  };
  const shown = text.split(" ");
  const letters = shown.reduce((a, w) => a + w.length, 0) || 1;
  let acc = 0;
  return shown.map((w) => {
    const p0 = acc / letters;
    acc += w.length;
    return { text: w, start: startFrame + Math.round(timeAt(p0) * fps), end: startFrame + Math.round(timeAt(acc / letters) * fps) };
  });
};

export const buildTimeline = (k: Kichban) => {
  const sec = (s: number) => Math.round(s * k.fps);
  const starts = k.scenes.reduce<number[]>((acc, s, i) => {
    acc.push(i === 0 ? 0 : acc[i - 1] + k.scenes[i - 1].durationInFrames - k.transitionFrames);
    return acc;
  }, []);
  const total = k.scenes.reduce((sum, s) => sum + s.durationInFrames, 0) - k.transitionFrames * (k.scenes.length - 1);
  const cues: Cue[] = k.scenes.flatMap((s, i) =>
    s.cues.map((c) => ({
      start: starts[i] + sec(c.from),
      end: starts[i] + sec(c.to),
      text: c.text,
      voiceFile: c.voice?.file,
      voiceFrames: c.voice ? Math.ceil(c.voice.duration * k.fps) + 1 : undefined,
      words: c.voice?.words?.length ? karaoke(c.text, c.voice.words, starts[i] + sec(c.from), k.fps) : undefined,
    })),
  );
  // Khoảng có lời đọc, tính theo khung hình TỪ ĐẦU MỖI CẢNH (để hạ âm lượng hiệu ứng trong cảnh đó).
  const narrationByScene = k.scenes.map((s) => s.cues.filter((c) => c.voice).map((c) => [sec(c.from), sec(c.from + c.voice!.duration)] as [number, number]));
  const getScene = (id: string) => {
    const s = k.scenes.find((x) => x.id === id);
    if (!s) throw new Error(`Không có cảnh "${id}" trong kịch bản`);
    return s;
  };
  const narrationAbs = cues.filter((c) => c.voiceFile).map((c) => [c.start, c.start + (c.voiceFrames ?? 0)] as [number, number]);
  // Khoảng frame (từ đầu cảnh) đang có lời đọc — để nhân vật dẫn chuyện "nói" đúng lúc.
  const talkWindows = (id: string) => getScene(id).cues.filter((c) => c.voice).map((c) => [sec(c.from), sec(c.from + c.voice!.duration)] as [number, number]);
  // Frame (từ đầu cảnh) bắt đầu câu thứ i — mốc cho sự kiện hình ảnh đi theo lời.
  const cueAt = (id: string, i: number, offsetSec = 0) => sec(getScene(id).cues[i].from + offsetSec);
  return { sec, starts, total, cues, getScene, narrationByScene, narrationAbs, talkWindows, cueAt };
};
