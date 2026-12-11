// ĐO MIX KHI KHÔNG NGHE ĐƯỢC: render riêng "stem" giọng và "stem" nền (hiệu ứng + nhạc), rồi đo
// giọng cao hơn nền bao nhiêu dB trong TỪNG câu thuyết minh.
//   node scripts/audio-mix-check.mjs <slug>
// Mục tiêu: chênh ≥ 10 dB (rõ lời); 6–10 dB tạm được ở cảnh cao trào; < 6 dB là nền át giọng → hạ sfx/nhạc của cảnh đó
// (volume trong kichban.json) hoặc chỉnh MIX trong src/kit/audio/sfx.tsx.
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { nhapDir } from "./paths.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const slug = process.argv[2];
if (!slug) throw new Error("Dùng: node scripts/audio-mix-check.mjs <slug>");
const k = JSON.parse(readFileSync(path.join(ROOT, "src/videos", slug, "kichban.json"), "utf8"));
const dir = nhapDir(slug, "mix"); // stem giọng/nền: nháp, xoá được

const render = (stem) => {
  const out = path.join(dir, `${slug}-${stem}.wav`);
  const t = Date.now();
  const r = spawnSync("npx", ["remotion", "render", `Video-${slug}`, `"${out}"`, "--codec=wav", "--log=error", `--props="{\\"stem\\":\\"${stem}\\"}"`], { cwd: ROOT, shell: true, stdio: "inherit" });
  if (r.status !== 0) process.exit(r.status ?? 1);
  console.log(`  stem ${stem}: ${((Date.now() - t) / 1000).toFixed(0)}s`);
  return out;
};
console.log("Render stem giọng và stem nền (chỉ âm thanh)…");
const voice = render("voice");
const bed = render("bed");

const rms = (file, a, b) => {
  const r = spawnSync("ffmpeg", ["-hide_banner", "-ss", String(a), "-t", String(Math.max(0.1, b - a)), "-i", file, "-af", "volumedetect", "-f", "null", "-"], { encoding: "utf8" });
  const m = r.stderr.match(/mean_volume:\s*(-?[\d.]+|-inf) dB/);
  return m ? (m[1] === "-inf" ? -120 : parseFloat(m[1])) : -120;
};

let start = 0;
const rows = [];
k.scenes.forEach((s, i) => {
  if (i > 0) start += k.scenes[i - 1].durationInFrames - k.transitionFrames;
  for (const c of s.cues) {
    if (!c.voice) continue;
    const a = start / k.fps + c.from;
    const b = a + c.voice.duration;
    const v = rms(voice, a, b);
    const n = rms(bed, a, b);
    const diff = Math.round((v - n) * 10) / 10;
    rows.push({ canh: s.id, giay: `${a.toFixed(1)}–${b.toFixed(1)}`, giong_dB: v.toFixed(1), nen_dB: n <= -100 ? "im" : n.toFixed(1), chenh_dB: n <= -100 ? "∞" : diff, danh_gia: n <= -100 || diff >= 10 ? "✔ rõ" : diff >= 6 ? "~ tạm" : "✘ nền át giọng", cau: c.text.slice(0, 34) });
  }
});
console.table(rows);
const nums = rows.map((r) => r.chenh_dB).filter((x) => typeof x === "number").sort((x, y) => x - y);
if (nums.length) console.log(`Chênh lệch giọng/nền: thấp nhất ${nums[0]} dB, trung vị ${nums[Math.floor(nums.length / 2)]} dB. Mục tiêu ≥ 10 dB.`);
const bad = rows.filter((r) => typeof r.chenh_dB === "number" && r.chenh_dB < 6);
if (bad.length) console.log(`⚠ ${bad.length} câu nền át giọng → hạ "volume" các sfx/nhạc của cảnh: ${[...new Set(bad.map((r) => r.canh))].join(", ")}`);
