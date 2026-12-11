// Xuất trọn bộ cho một video:
//   node scripts/render.mjs <slug>                → out/<slug>/<slug>.mp4, .srt, -credits.txt, -thumbnail.jpg, -youtube.txt
//   node scripts/render.mjs <slug> --frames=0-299 → chỉ render một đoạn (xem nhanh) → out/<slug>/nhap/<slug>-doan.mp4
// Âm thanh được chuẩn hoá 2 lượt (loudnorm, tuyến tính) về −14 LUFS, đỉnh ≤ −1.5 dBTP — chuẩn YouTube, không rè.
import { spawnSync } from "node:child_process";
import { readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { existsSync } from "node:fs";
import { loadPlan } from "./lib/plan.mjs";
import { makeSrt } from "./make-srt.mjs";
import { nhapDir, outFile, rel } from "./paths.mjs";
import { buildYoutube } from "./youtube.mjs";

const slug = process.argv[2];
if (!slug) throw new Error("Dùng: node scripts/render.mjs <slug> [--frames=a-b]");
const extra = process.argv.slice(3);
const partial = extra.some((a) => a.startsWith("--frames"));
// khung theo chương (khung/*.json) → gộp vào phan-canh.json trước khi render (scripts/lib/plan.mjs)
if (existsSync(new URL(`../src/videos/${slug}/phan-canh.json`, import.meta.url))) loadPlan(slug);
const out = rel(partial ? `${nhapDir(slug)}/${slug}-doan.mp4` : outFile(slug, ".mp4"));
const r = spawnSync("npx", ["remotion", "render", `Video-${slug}`, `"${out}"`, "--log=error", ...extra], { stdio: "inherit", shell: true });
if (r.status !== 0) process.exit(r.status ?? 1);
if (partial) {
  console.log(`Xong đoạn xem nhanh: ${out}`);
  process.exit(0);
}

// ── Chuẩn hoá âm lượng (giữ nguyên hình, chỉ mã hoá lại tiếng) ──
const TARGET = "I=-14:TP=-1.5:LRA=16";
const p1 = spawnSync("ffmpeg", ["-hide_banner", "-i", out, "-af", `loudnorm=${TARGET}:print_format=json`, "-f", "null", "-"], { encoding: "utf8" });
const json = (p1.stderr.match(/\{[\s\S]*?\}/g) ?? []).pop();
if (json) {
  const m = JSON.parse(json);
  const af = `loudnorm=${TARGET}:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true`;
  const tmp = out.replace(/\.mp4$/, ".tmp.mp4");
  const p2 = spawnSync("ffmpeg", ["-v", "error", "-y", "-i", out, "-c:v", "copy", "-af", af, "-c:a", "aac", "-b:a", "256k", "-ar", "48000", tmp]);
  if (p2.status === 0) {
    rmSync(out);
    renameSync(tmp, out);
    console.log(`Âm thanh: ${m.input_i} LUFS → −14 LUFS (đỉnh vào ${m.input_tp} dBTP)`);
  } else console.log("⚠ Không chuẩn hoá được âm thanh:", String(p2.stderr).slice(0, 300));
} else console.log("⚠ Không đo được độ to (video không có tiếng?)");

makeSrt(slug);

// ── Ghi công: credits trong kịch bản + âm thanh và nhạc (bản ghi CC BY) đã dùng ──
const k = JSON.parse(readFileSync(new URL(`../src/videos/${slug}/kichban.json`, import.meta.url), "utf8"));
const sfxLib = JSON.parse(readFileSync(new URL("../src/kit/audio/sfx-library.json", import.meta.url), "utf8"));
const musLib = JSON.parse(readFileSync(new URL("../src/kit/audio/music-library.json", import.meta.url), "utf8"));
const sfxIds = k.scenes.flatMap((s) => (s.sfx ?? []).map((x) => x.id));
const musIds = [k.music, ...k.scenes.map((s) => s.music)].map((m) => (m && typeof m === "object" ? m.id : m)).filter(Boolean);
const sfxCredits = Object.entries(sfxLib).filter(([id, e]) => e.credit && sfxIds.some((u) => id === u || id.startsWith(u + "-"))).map(([, e]) => "Âm thanh: " + e.credit);
const musCredits = musIds.map((id) => musLib[id]?.credit).filter(Boolean).map((c) => "Nhạc: " + c);
const extraCredits = [...new Set([...sfxCredits, ...musCredits])].filter((c) => !(k.credits ?? []).includes(c));
writeFileSync(outFile(slug, "-credits.txt"), ["— Nguồn tài nguyên —", ...(k.credits ?? []), ...extraCredits, "Hiệu ứng âm thanh tổng hợp: Video Studio (CC0).", "Dựng bằng Remotion (remotion.dev)."].join("\n") + "\n", "utf8");
if (extraCredits.length) console.log("⚠ Nên thêm vào credits của kichban.json (để hiện trong mô tả YouTube):\n  " + extraCredits.join("\n  "));

// ── Thumbnail (nếu video export thumbnail) + thông tin đăng YouTube (nếu có youtube.json) ──
const thumb = rel(outFile(slug, "-thumbnail.jpg"));
const th = spawnSync("npx", ["remotion", "still", `Thumb-${slug}`, `"${thumb}"`, "--image-format=jpeg", "--jpeg-quality=90", "--scale=0.6667", "--log=error"], { shell: true, encoding: "utf8" });
console.log(th.status === 0 ? `Thumbnail: ${thumb}` : "⚠ Chưa có thumbnail (thêm thumbnail.tsx + export trong index.tsx — skill dang-youtube)");
try {
  const y = buildYoutube(slug);
  console.log(`YouTube: ${rel(outFile(slug, "-youtube.txt"))} — ${y.chapters} chương`);
} catch (e) {
  console.log("⚠ " + e.message);
}
console.log(`Xong: thư mục out/${slug}/ (mp4, srt, thumbnail, youtube.txt, credits). Nháp nằm ở out/${slug}/nhap/ — dọn bằng npm run don-dep -- ${slug}`);
