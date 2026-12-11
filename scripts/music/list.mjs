// Tra kho nhạc nền theo không khí (mood).
//   node scripts/music/list.mjs              → tất cả, nhóm theo mood
//   node scripts/music/list.mjs hung-trang   → chỉ mood đó (hoặc từ khoá trong tên/ghi chú)
import { readFileSync } from "node:fs";

const lib = JSON.parse(readFileSync(new URL("../../src/kit/audio/music-library.json", import.meta.url), "utf8"));
const q = (process.argv[2] ?? "").toLowerCase();
const rows = Object.entries(lib).filter(([id, e]) => !q || e.moods.includes(q) || id.includes(q) || (e.notes ?? "").toLowerCase().includes(q));
const byMood = {};
for (const [id, e] of rows) for (const m of e.moods) (byMood[m] ??= []).push([id, e]);
for (const [m, list] of Object.entries(byMood).sort()) {
  console.log(`\n■ ${m}`);
  for (const [id, e] of list) console.log(`  ${id.padEnd(38)} ${String(e.duration).padStart(6)}s ${e.loopable ? "LẶP" : "   "} ${e.credit ? "[ghi công]" : "[CC0]     "} ${e.title} — ${(e.notes ?? "").slice(0, 70)}`);
}
console.log(`\n${rows.length} bài. Dùng trong kichban.json: "music": "<id>" ở từng cảnh (xem skill am-thanh).`);
