// TẠO GIỌNG ĐỌC THUYẾT MINH cho cả video từ kichban.json, rồi CĂN LẠI phụ đề theo độ dài giọng thật.
//   node scripts/voice/gen-voice.mjs <slug>                      → tạo câu mới/đổi, căn thời gian, ghi vào kichban.json
//   node scripts/voice/gen-voice.mjs <slug> --voice "Minh Đức"   → đổi giọng (tạo lại hết)
//   node scripts/voice/gen-voice.mjs <slug> --speed 1.08         → đọc nhanh hơn 8% (giữ cao độ)
//   node scripts/voice/gen-voice.mjs <slug> --force              → tạo lại mọi câu
//   node scripts/voice/gen-voice.mjs <slug> --no-retime          → không sửa from/to
//   node scripts/voice/gen-voice.mjs <slug> --rut-canh           → rút cảnh có > 4s lặng cuối cảnh, chỉ giữ 1,5s (KN-023)
//   node scripts/voice/gen-voice.mjs <slug> --redo battle#1,ending#0 → tạo lại riêng các câu đọc lỗi (lần đọc khác, vì TTS có ngẫu nhiên)
//   node scripts/voice/gen-voice.mjs <slug> --samples "Minh Đức,Thanh Bình,Ngọc Linh"  → chỉ đọc thử câu đầu bằng nhiều giọng (out/<slug>/nhap/voice-samples/)
//   node scripts/voice/gen-voice.mjs <slug> --lang en-US --voice am_michael   → tiếng Anh Mỹ (Kokoro)
// Cấu hình máy TTS: voice.config.json. Cấu hình riêng video: "voice" trong kichban.json.
// Câu đọc = cue.say (nếu có) hoặc cue.text đã chuẩn hoá số (scripts/voice/vi-text.mjs).
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { spawn, spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { normalizeVi } from "./vi-text.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const args = process.argv.slice(2);
const slug = args[0];
const flag = (name) => args.includes(`--${name}`);
const opt = (name) => {
  const i = args.indexOf(`--${name}`);
  return i > 0 ? args[i + 1] : undefined;
};
if (!slug) throw new Error("Dùng: node scripts/voice/gen-voice.mjs <slug> [--lang vi|en-US|en-GB] [--voice ...] [--speed 1.0] [--force] [--no-retime] [--samples a,b]");

const cfgPath = path.join(ROOT, "voice.config.json");
if (!existsSync(cfgPath)) throw new Error("Thiếu voice.config.json (đường dẫn Python của môi trường TTS). Xem skill giong-doc.");
const cfg = JSON.parse(readFileSync(cfgPath, "utf8"));
const kbPath = path.join(ROOT, "src/videos", slug, "kichban.json");
const kb = JSON.parse(readFileSync(kbPath, "utf8"));
const voiceOptions = kb.voice && typeof kb.voice === "object" && !Array.isArray(kb.voice) ? kb.voice : {};
const language = (opt("lang") ?? kb.language ?? voiceOptions.language ?? "vi").replace(/^en$/, "en-US");
if (!["vi", "en-US", "en-GB"].includes(language)) throw new Error(`Ngôn ngữ "${language}" chưa hỗ trợ (vi, en-US, en-GB).`);
const savedLanguage = kb.language ?? voiceOptions.language ?? "vi";
const keptOptions = savedLanguage === language ? voiceOptions : { speed: voiceOptions.speed ?? 1 };
const vcfg = { engine: language === "vi" ? cfg.engine : "kokoro", voice: cfg.voiceByLanguage?.[language] ?? cfg.voice, speed: 1, ...keptOptions, language };
if (opt("voice")) vcfg.voice = opt("voice");
if (opt("engine")) vcfg.engine = opt("engine");
if (opt("speed")) vcfg.speed = Number(opt("speed"));
if (language !== "vi" && vcfg.engine !== "kokoro") throw new Error("Giọng tiếng Anh cần engine kokoro.");
if (language === "vi" && vcfg.engine === "kokoro") throw new Error("Kokoro chưa hỗ trợ tiếng Việt trong pipeline này.");
if (language !== "vi" && vcfg.ref_audio) throw new Error("Kokoro không hỗ trợ ref_audio; chọn một giọng preset tiếng Anh.");
const normalizeText = language === "vi" ? normalizeVi : (s) => s.trim();
const GAP = cfg.gapSec ?? 0.3; // khoảng nghỉ tối thiểu giữa 2 câu
const HOLD = cfg.holdSec ?? 0.25; // phụ đề nán lại sau khi đọc xong
const TAIL_MAX = cfg.tailMaxSec ?? 4; // lặng cuối cảnh quá mức này thì báo
const TAIL_KEEP = Number(opt("tail-keep") ?? vcfg.tailKeepSec ?? cfg.tailKeepSec ?? 1.5); // --rut-canh giữ lại bấy nhiêu giây sau câu cuối
const LUFS = cfg.lufs ?? -18; // độ to mỗi câu (bản cuối sẽ chuẩn hoá lại −14 LUFS khi render)

const ttsRoot = path.resolve(ROOT, cfg.ttsRoot);
const python = path.resolve(ROOT, cfg.pythonByEngine?.[vcfg.engine] ?? cfg.python);
if (!existsSync(python)) throw new Error(`Không thấy Python TTS: ${python}. Cài theo skill giong-doc.`);
const env = {
  ...process.env,
  HF_HOME: path.join(ttsRoot, ".cache/huggingface"),
  TORCH_HOME: path.join(ttsRoot, ".cache/torch"),
  XDG_CACHE_HOME: path.join(ttsRoot, ".cache"),
  HF_HUB_DISABLE_SYMLINKS_WARNING: "1",
  PYTHONIOENCODING: "utf-8",
  PYTHONUTF8: "1",
};
const tmp = path.join(ROOT, "out/.voice-tmp");
mkdirSync(tmp, { recursive: true });

const runWorker = (items) =>
  new Promise((resolve, reject) => {
    const reqFile = path.join(tmp, "request.json");
    const resFile = path.join(tmp, "result.json");
    writeFileSync(reqFile, JSON.stringify({ engine: vcfg.engine, language, items, result: resFile }, null, 1));
    const p = spawn(python, [path.join(ROOT, "scripts/voice/tts_worker.py"), reqFile], { env, cwd: ttsRoot });
    let done = 0;
    const t0 = Date.now();
    p.stdout.on("data", (b) => {
      for (const line of b.toString("utf8").split(/\r?\n/).filter(Boolean)) {
        try {
          const m = JSON.parse(line);
          if (m.event === "loaded") console.log(`  nạp model ${vcfg.engine}: ${m.seconds}s${m.batch ? " · GPU, đọc theo lô" : " · đọc từng câu"}`);
          if (m.event === "done") console.log(`  [${++done}/${items.length}] ${m.key}  ${m.duration.toFixed(1)}s giọng, tạo mất ${m.gen_s}s`);
        } catch {
          /* dòng log khác của thư viện */
        }
      }
    });
    let err = "";
    p.stderr.on("data", (b) => (err += b.toString("utf8")));
    p.on("close", (code) => {
      if (code !== 0) return reject(new Error(`Worker TTS lỗi (mã ${code}):\n${err.slice(-2500)}`));
      console.log(`  tổng thời gian tạo: ${((Date.now() - t0) / 1000).toFixed(1)}s`);
      resolve(JSON.parse(readFileSync(resFile, "utf8")));
    });
  });

// Cắt khoảng lặng 2 đầu, chỉnh tốc độ, đưa về LUFS mục tiêu, xuất mp3.
const finish = (raw, out, speed) => {
  const trim = "silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.08,areverse";
  const tempo = Math.abs(speed - 1) > 0.001 ? `,atempo=${speed}` : "";
  const base = `${trim}${tempo}`;
  const m = spawnSync("ffmpeg", ["-hide_banner", "-i", raw, "-af", `${base},loudnorm=I=${LUFS}:TP=-2:print_format=json`, "-f", "null", "-"], { encoding: "utf8" });
  const j = JSON.parse((m.stderr.match(/\{[\s\S]*?\}/g) ?? ["{}"]).pop());
  const norm = j.input_i
    ? `,loudnorm=I=${LUFS}:TP=-2:measured_I=${j.input_i}:measured_TP=${j.input_tp}:measured_LRA=${j.input_lra}:measured_thresh=${j.input_thresh}:offset=${j.target_offset}:linear=true`
    : "";
  const r = spawnSync("ffmpeg", ["-v", "error", "-y", "-i", raw, "-af", `${base}${norm}`, "-ar", "48000", "-codec:a", "libmp3lame", "-q:a", "2", out]);
  if (r.status !== 0) throw new Error(`ffmpeg lỗi: ${r.stderr}`);
  const d = spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out], { encoding: "utf8" });
  return Math.round(parseFloat(d.stdout) * 1000) / 1000;
};

// ── Chế độ đọc thử nhiều giọng ──
if (opt("samples")) {
  const voices = opt("samples").split(",").map((s) => s.trim());
  const first = kb.scenes.flatMap((s) => s.cues)[0];
  const say = first.say ?? normalizeText(first.text);
  const dir = path.join(ROOT, "out", slug, "nhap", "voice-samples");
  mkdirSync(dir, { recursive: true });
  const items = voices.map((v) => ({ key: v, text: say, voice: v, out: path.join(tmp, `sample-${v}.wav`) }));
  const res = await runWorker(items);
  for (const r of res) {
    const out = path.join(dir, `${r.key.replace(/\s+/g, "_")}.mp3`);
    finish(items.find((i) => i.key === r.key).out, out, vcfg.speed);
    console.log(`→ ${path.relative(ROOT, out)}`);
  }
  process.exit(0);
}

// ── Tạo giọng cho mọi câu thuyết minh ──
const outDir = path.join(ROOT, "public/voice", slug);
mkdirSync(outDir, { recursive: true });
const all = [];
kb.scenes.forEach((s) => s.cues.forEach((c, i) => all.push({ scene: s, cue: c, idx: i })));
const redo = (opt("redo") ?? "").split(",").map((x) => x.trim()).filter(Boolean);
for (const a of all) {
  if (redo.includes(`${a.scene.id}#${a.idx}`)) a.cue.take = (a.cue.take ?? 0) + 1;
  a.say = a.cue.say ?? normalizeText(a.cue.text);
  const hashParts = [vcfg.engine, vcfg.voice, vcfg.ref_audio ?? "", vcfg.speed, a.say, a.cue.take ?? 0];
  if (language !== "vi") hashParts.unshift(language);
  a.hash = createHash("sha1").update(hashParts.join("|")).digest("hex").slice(0, 12);
  a.file = `voice/${slug}/${a.hash}.mp3`;
  a.abs = path.join(ROOT, "public", a.file);
}
const todo = all.filter((a) => flag("force") || !existsSync(a.abs));
console.log(`Giọng: ${vcfg.engine} / "${vcfg.voice}" / tốc độ ${vcfg.speed} — ${all.length} câu, cần tạo ${todo.length}.`);
if (todo.length) {
  const items = todo.map((a) => ({
    key: `${a.scene.id}#${a.idx}`,
    text: a.say,
    voice: vcfg.voice,
    ref_audio: vcfg.ref_audio ? path.resolve(ROOT, vcfg.ref_audio) : undefined,
    out: path.join(tmp, `${a.hash}.wav`),
  }));
  await runWorker(items);
  for (const a of todo) finish(path.join(tmp, `${a.hash}.wav`), a.abs, vcfg.speed);
}
// Dọn file giọng không còn câu nào dùng (câu đã sửa/đổi giọng).
const used = new Set(all.map((x) => path.basename(x.abs)));
for (const name of readdirSync(outDir)) if (name.endsWith(".mp3") && !used.has(name)) rmSync(path.join(outDir, name));
for (const a of all) {
  const d = spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", a.abs], { encoding: "utf8" });
  a.duration = Math.round(parseFloat(d.stdout) * 1000) / 1000;
  a.cue.voice = { ...(a.cue.voice?.file === a.file ? a.cue.voice : {}), file: a.file, duration: a.duration };
}

// ── Căn thời gian: câu bắt đầu ở mốc đã định (from), lùi lại nếu câu trước chưa đọc xong; kéo dài cảnh nếu tràn ──
const fps = kb.fps;
const trans = kb.transitionFrames / fps;
const r2 = (x) => Math.round(x * 100) / 100;
const report = [];
const warns = [];
if (!flag("no-retime")) {
  for (const s of kb.scenes) {
    let prevEnd = -Infinity;
    for (const c of s.cues) {
      const planned = c.from;
      const start = Math.max(planned, prevEnd + GAP);
      const end = start + Math.max(c.voice.duration + HOLD, 1.0);
      if (start - planned > 0.3) warns.push(`Cảnh "${s.id}": câu "${c.text.slice(0, 40)}…" lùi ${r2(start - planned)}s so với kế hoạch — hình có thể lệch lời.`);
      c.from = r2(start);
      c.to = r2(end);
      prevEnd = c.from + c.voice.duration;
      report.push({ canh: s.id, bat_dau: c.from, ket_thuc: c.to, giong_s: c.voice.duration, ke_hoach: planned, cau: c.text.slice(0, 48) });
    }
    const durSec = s.durationInFrames / fps;
    const last = s.cues.length ? s.cues[s.cues.length - 1].to : 0;
    const limit = durSec - trans;
    if (last > limit) {
      const newFrames = Math.ceil((last + trans + 0.2) * fps);
      warns.push(`Cảnh "${s.id}": lời đọc dài hơn cảnh → kéo dài ${s.durationInFrames} → ${newFrames} khung hình (+${r2((newFrames - s.durationInFrames) / fps)}s).`);
      s.durationInFrames = newFrames;
    }
    // KHOẢNG LẶNG CUỐI CẢNH (KN-023: tập 2 có 31% thời lượng không lời vì cảnh đặt dài hơn lời). Chỉ báo; --rut-canh mới rút.
    const lastTalk = Math.max(last, ...(s.bubbles ?? []).map((b) => b.to));
    const tail = s.durationInFrames / fps - trans - lastTalk;
    if (tail > TAIL_MAX || (flag("rut-canh") && tail < TAIL_KEEP - 0.1)) {
      if (flag("rut-canh")) {
        const nf = Math.ceil((lastTalk + trans + TAIL_KEEP) * fps);
        if (nf !== s.durationInFrames) {
          const verb = nf < s.durationInFrames ? "rút" : "chỉnh";
          warns.push(`Cảnh "${s.id}": ${verb} ${s.durationInFrames} → ${nf} khung hình (${r2(TAIL_KEEP)}s lặng cuối cảnh).`);
          s.durationInFrames = nf;
        }
      } else warns.push(`Cảnh "${s.id}": ${r2(tail)}s cuối cảnh KHÔNG có lời — chạy lại với --rut-canh để chỉ giữ ${TAIL_KEEP}s, hoặc thêm lời. Cố ý để lặng (nhạc, cảnh đắt giá) thì bỏ qua.`);
    }
    for (const b of s.bubbles ?? []) {
      for (const c of s.cues) if (b.from < c.to && c.from < b.to) warns.push(`Cảnh "${s.id}": bong bóng "${b.text.slice(0, 30)}…" (${b.from}–${b.to}s) trùng lời đọc (${c.from}–${c.to}s).`);
    }
  }
}
kb.voice = vcfg;
kb.language = language;
if (language !== "vi") kb.credits = [...new Set([...(kb.credits ?? []), "Giọng đọc tiếng Anh: Kokoro-82M (Apache-2.0)"])];
writeFileSync(kbPath, JSON.stringify(kb, null, 2) + "\n");
console.table(report);
for (const w of warns) console.log("⚠ " + w);
const total = kb.scenes.reduce((a, s) => a + s.durationInFrames, 0) - kb.transitionFrames * (kb.scenes.length - 1);
console.log(`Xong. Tổng thời lượng video: ${(total / fps).toFixed(1)}s. Đã ghi giọng + thời gian vào src/videos/${slug}/kichban.json`);
rmSync(tmp, { recursive: true, force: true });
