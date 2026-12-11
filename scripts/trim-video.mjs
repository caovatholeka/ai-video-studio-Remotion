import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const slug = process.argv[2] || "vn-4000-nam-tap-2";
const videoPath = path.join(ROOT, "out", slug, `${slug}.mp4`);
const backupPath = path.join(ROOT, "out", slug, `${slug}-chua-cat.mp4`);

if (!existsSync(videoPath)) {
  console.error(`Không tìm thấy ${videoPath}`);
  process.exit(1);
}

// Nếu chưa có file backup nguyên bản, tạo backup
if (!existsSync(backupPath)) {
  console.log(`Tạo bản sao lưu video nguyên bản: ${backupPath}`);
  spawnSync("cmd", ["/c", "copy", `"${videoPath}"`, `"${backupPath}"`], { shell: true });
}

const sourceVideo = backupPath;
const k = JSON.parse(readFileSync(path.join(ROOT, "src", "videos", slug, "kichban.json"), "utf8"));

// 1. Tính mốc bắt đầu từng cảnh trong video gốc
let st = 0;
const starts = k.scenes.map((sc, i) => (i === 0 ? 0 : (st += k.scenes[i - 1].durationInFrames - k.transitionFrames)) / k.fps);

const TRANSITION_DUR = 0.4; // 0.4s crossfade

const segments = k.scenes.map((s, i) => {
  const tStart = starts[i];
  const lastCue = s.cues[s.cues.length - 1];
  const tCueEnd = tStart + (lastCue ? lastCue.to : 0);
  const tIn = i === 0 ? 0 : tStart + 0.5;
  const tOut = i === k.scenes.length - 1 ? tCueEnd + 3.0 : tCueEnd + 1.8;
  const originalNextStart = i < k.scenes.length - 1 ? starts[i + 1] : (st + s.durationInFrames) / k.fps;
  const trimmed = originalNextStart - tOut;
  return {
    id: s.id,
    title: s.title,
    tIn: Number(tIn.toFixed(3)),
    tOut: Number(tOut.toFixed(3)),
    dur: Number((tOut - tIn).toFixed(3)),
    tCueEnd: Number(tCueEnd.toFixed(3)),
    trimmedDeadPause: Number(trimmed.toFixed(3)),
  };
});

console.log("=== THỰC THI CẮT BỎ ĐOẠN ĐỨNG YÊN THỪA CUỐI MỖI CẢNH ===");
let totalTrimmed = 0;
segments.forEach((seg, i) => {
  totalTrimmed += seg.trimmedDeadPause;
  console.log(`${i + 1}. [${seg.id}] Lấy: ${seg.tIn}s -> ${seg.tOut}s (dài ${seg.dur}s). Cắt bỏ phần thừa: ${seg.trimmedDeadPause}s`);
});
console.log(`\nTổng thời gian thừa loại bỏ: ${totalTrimmed.toFixed(2)}s (~${(totalTrimmed / 60).toFixed(2)} phút)`);

// 2. Tạo filter complex ghép 18 đoạn với xfade và acrossfade
const ffmpegArgs = [];
segments.forEach((seg) => {
  ffmpegArgs.push("-ss", String(seg.tIn), "-to", String(seg.tOut), "-i", sourceVideo);
});

let filterV = "";
let filterA = "";
let currentDur = segments[0].dur;

for (let i = 0; i < segments.length - 1; i++) {
  const nextIdx = i + 1;
  const inV1 = i === 0 ? "[0:v]" : `[v${i}]`;
  const inV2 = `[${nextIdx}:v]`;
  const outV = i === segments.length - 2 ? "[v]" : `[v${i + 1}]`;
  const offset = Number((currentDur - TRANSITION_DUR).toFixed(3));
  filterV += `${inV1}${inV2}xfade=transition=fade:duration=${TRANSITION_DUR}:offset=${offset}${outV};`;

  const inA1 = i === 0 ? "[0:a]" : `[a${i}]`;
  const inA2 = `[${nextIdx}:a]`;
  const outA = i === segments.length - 2 ? "[a]" : `[a${i + 1}]`;
  filterA += `${inA1}${inA2}acrossfade=d=${TRANSITION_DUR}${outA};`;

  currentDur = Number((currentDur + segments[nextIdx].dur - TRANSITION_DUR).toFixed(3));
}

// Bỏ dấu ; cuối
const fullFilter = (filterV + filterA).replace(/;$/, "");
const tmpOutput = path.join(ROOT, "out", slug, `${slug}.trimmed.tmp.mp4`);

ffmpegArgs.push(
  "-filter_complex", fullFilter,
  "-map", "[v]",
  "-map", "[a]",
  "-c:v", "libx264",
  "-preset", "faster",
  "-crf", "17",
  "-c:a", "aac",
  "-b:a", "256k",
  "-ar", "48000",
  tmpOutput,
  "-y"
);

console.log("\nĐang xuất video mới qua FFmpeg...");
const startTime = Date.now();
const res = spawnSync("ffmpeg", ffmpegArgs, { stdio: "inherit", encoding: "utf8" });
if (res.status !== 0) {
  console.error("Lỗi khi chạy FFmpeg ghép video!");
  process.exit(res.status ?? 1);
}
console.log(`Xong video mới trong ${((Date.now() - startTime) / 1000).toFixed(1)}s!`);

// 3. Chuẩn hóa âm lượng Loudnorm (đảm bảo đạt chuẩn YouTube -14 LUFS)
console.log("Chuẩn hóa âm thanh LUFS...");
const TARGET = "I=-14:TP=-1.5:LRA=16";
const p1 = spawnSync("ffmpeg", ["-hide_banner", "-i", tmpOutput, "-af", `loudnorm=${TARGET}:print_format=json`, "-f", "null", "-"], { encoding: "utf8" });
const json = (p1.stderr.match(/\{[\s\S]*?\}/g) ?? []).pop();
if (json) {
  const m = JSON.parse(json);
  const af = `loudnorm=${TARGET}:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true`;
  const finalTmp = path.join(ROOT, "out", slug, `${slug}.final.tmp.mp4`);
  const p2 = spawnSync("ffmpeg", ["-v", "error", "-y", "-i", tmpOutput, "-c:v", "copy", "-af", af, "-c:a", "aac", "-b:a", "256k", "-ar", "48000", finalTmp]);
  if (p2.status === 0) {
    rmSync(tmpOutput);
    rmSync(videoPath);
    renameSync(finalTmp, videoPath);
    console.log(`Âm thanh sau cắt: ${m.input_i} LUFS → −14 LUFS (đỉnh ${m.input_tp} dBTP)`);
  } else {
    rmSync(videoPath);
    renameSync(tmpOutput, videoPath);
  }
} else {
  rmSync(videoPath);
  renameSync(tmpOutput, videoPath);
}

// 4. Tính toán timeline mới cho từng cảnh & câu
let newSt = 0;
const newSceneStarts = [];
segments.forEach((seg, i) => {
  newSceneStarts.push(newSt);
  newSt += seg.dur - TRANSITION_DUR;
});

// Cập nhật phụ đề SRT
console.log("Tạo lại tệp phụ đề .srt khớp với video đã cắt...");
const toVttTime = (s) => {
  const ms = Math.round((s % 1) * 1000);
  const totalS = Math.floor(s);
  const sec = totalS % 60;
  const min = Math.floor(totalS / 60) % 60;
  const hr = Math.floor(totalS / 3600);
  return `${String(hr).padStart(2, "0")}:${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")},${String(ms).padStart(3, "0")}`;
};

const allSrtItems = [];
k.scenes.forEach((s, i) => {
  const seg = segments[i];
  const newSceneStart = newSceneStarts[i];
  s.cues.forEach((c) => {
    // Cue bắt đầu tại (c.from) so với đầu cảnh gốc
    // Điểm đầu cắt là seg.tIn - starts[i]
    const origCueStart = starts[i] + c.from;
    const origCueEnd = starts[i] + c.to;
    const newCueStart = newSceneStart + (origCueStart - seg.tIn);
    const newCueEnd = newSceneStart + (origCueEnd - seg.tIn);
    allSrtItems.push({
      start: newCueStart,
      end: newCueEnd,
      text: c.text,
    });
  });
});

const srtContent = allSrtItems
  .map((item, idx) => `${idx + 1}\n${toVttTime(item.start)} --> ${toVttTime(item.end)}\n${item.text}\n`)
  .join("\n");
writeFileSync(path.join(ROOT, "out", slug, `${slug}.srt`), srtContent, "utf8");

// Cập nhật YouTube .txt
console.log("Tạo lại tệp YouTube description với các mốc chương mới...");
const ts = (sec) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
const chaptersText = segments.map((seg, i) => `${ts(newSceneStarts[i])} ${seg.title}`).join("\n");

const ytPath = path.join(ROOT, "src", "videos", slug, "youtube.json");
const yt = existsSync(ytPath) ? JSON.parse(readFileSync(ytPath, "utf8")) : {};
const totalDurationSec = newSt + TRANSITION_DUR;

const ytOutput = `════ TIÊU ĐỀ ════
${yt.title || k.title}

(Phương án khác để thử A/B:)
${(yt.titleAlternatives || []).map((t) => `- ${t}`).join("\n")}

════ MÔ TẢ ════
${yt.description || ""}

⏱ Nội dung:
${chaptersText}

📚 Nguồn tham khảo:
${(k.sources || []).map((s) => `- ${s}`).join("\n")}

🎨 Ghi công:
${(k.credits || []).map((c) => `- ${c}`).join("\n")}

🔔 Đăng ký kênh để xem thêm video mới!

${(yt.hashtags || []).join(" ")}

════ THẺ (dán vào ô Thẻ) ════
${(yt.tags || []).join(", ")}

════ CÀI ĐẶT KHI ĐĂNG ════
- Thumbnail: out/${slug}/${slug}-thumbnail.jpg
- Phụ đề: tải lên out/${slug}/${slug}.srt (ngôn ngữ: Tiếng Việt)
- Nội dung bị thay đổi/tổng hợp (Altered or synthetic content): CÓ — giọng đọc AI (không ảnh hưởng kiếm tiền)
- Nội dung dành cho trẻ em: KHÔNG (trừ video mô típ thieu-nhi)
- Danh mục: Giáo dục · Ngôn ngữ video: Tiếng Việt
- Thời lượng: ${ts(totalDurationSec)}
`;

writeFileSync(path.join(ROOT, "out", slug, `${slug}-youtube.txt`), ytOutput, "utf8");

console.log(`\n🎉 HOÀN TẤT CẮT TRỰC TIẾP VIDEO!`);
console.log(`Thời lượng mới: ${ts(totalDurationSec)} (${totalDurationSec.toFixed(1)}s, ban đầu ${starts[starts.length - 1] + k.scenes[k.scenes.length - 1].durationInFrames / 30}s)`);
