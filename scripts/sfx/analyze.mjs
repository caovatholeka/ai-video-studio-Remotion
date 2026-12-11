// PHÂN TÍCH một tiếng trong thư viện khi KHÔNG nghe được: biểu đồ độ to theo thời gian + các "cú đánh" (onset) mạnh nhất
// + đoạn dài N giây to/đều nhất → dùng để chọn `offset` (giây) cho Sfx.
//   node scripts/sfx/analyze.mjs rec-sword-clash-1          → biểu đồ + 8 onset mạnh nhất
//   node scripts/sfx/analyze.mjs rec-victory-cheer-1 4      → thêm: đoạn 4 giây to nhất bắt đầu ở đâu
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const [id, winArg] = process.argv.slice(2);
const lib = JSON.parse(readFileSync(new URL("../../src/kit/audio/sfx-library.json", import.meta.url), "utf8"));
const e = lib[id];
if (!e) throw new Error(`Không có "${id}" trong thư viện`);
const SR = 8000;
const file = fileURLToPath(new URL(`../../public/${e.file}`, import.meta.url));
const pcm = spawnSync("ffmpeg", ["-v", "error", "-i", file, "-ac", "1", "-ar", String(SR), "-f", "s16le", "-"], { maxBuffer: 1 << 30 }).stdout;
const s = new Int16Array(pcm.buffer, pcm.byteOffset, Math.floor(pcm.length / 2));
const hop = SR / 20; // cửa sổ 50 ms
const rms = [];
for (let i = 0; i + hop <= s.length; i += hop) {
  let acc = 0;
  for (let j = 0; j < hop; j++) acc += (s[i + j] / 32768) ** 2;
  rms.push(Math.sqrt(acc / hop));
}
const db = rms.map((v) => 20 * Math.log10(v + 1e-9));
const dur = s.length / SR;
console.log(`${id} — ${dur.toFixed(2)}s — ${e.label}`);

// Biểu đồ: mỗi cột = 1/60 thời lượng.
const cols = 60, rowsH = 8;
const bucket = Array.from({ length: cols }, (_, c) => Math.max(...db.slice(Math.floor((c * db.length) / cols), Math.max(Math.floor(((c + 1) * db.length) / cols), Math.floor((c * db.length) / cols) + 1))));
for (let r = rowsH; r >= 1; r--) console.log(bucket.map((v) => (v > -60 + (r * 60) / rowsH - 7.5 ? "█" : " ")).join(""));
console.log(`0s${" ".repeat(cols - 8)}${dur.toFixed(1)}s`);

// Onset: tăng đột ngột so với 150 ms trước.
const ons = [];
for (let i = 3; i < db.length; i++) {
  const rise = db[i] - Math.min(db[i - 1], db[i - 2], db[i - 3]);
  if (rise > 9 && db[i] > -35) ons.push({ t: i * 0.05, db: db[i], rise });
}
ons.sort((a, b) => b.db - a.db);
const picked = [];
for (const o of ons) if (picked.every((p) => Math.abs(p.t - o.t) > 0.3)) picked.push(o);
console.log("Cú đánh mạnh nhất (giây → dùng làm offset):", picked.slice(0, 8).sort((a, b) => a.t - b.t).map((o) => `${o.t.toFixed(2)}s (${o.db.toFixed(0)}dB)`).join(", ") || "(không rõ onset — tiếng liên tục)");

if (winArg) {
  const w = Math.round(parseFloat(winArg) / 0.05);
  let best = -1e9, at = 0;
  for (let i = 0; i + w <= db.length; i++) {
    const seg = rms.slice(i, i + w);
    const mean = seg.reduce((a, b) => a + b, 0) / w;
    const min = Math.min(...seg);
    const score = 20 * Math.log10(mean + 1e-9) + 0.3 * 20 * Math.log10(min + 1e-9); // to và không có lỗ hổng im lặng
    if (score > best) { best = score; at = i; }
  }
  console.log(`Đoạn ${winArg}s to & đều nhất bắt đầu ở: offset ${(at * 0.05).toFixed(2)}s`);
}
