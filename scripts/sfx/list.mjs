// Tra cứu thư viện âm thanh.
//   node scripts/sfx/list.mjs              → tất cả
//   node scripts/sfx/list.mjs giao-tranh   → lọc theo tag hoặc từ khoá trong id/nhãn
import { readFileSync } from "node:fs";

const lib = JSON.parse(readFileSync(new URL("../../src/kit/audio/sfx-library.json", import.meta.url), "utf8"));
const q = (process.argv[2] ?? "").toLowerCase();
const rows = Object.entries(lib).filter(([id, e]) => !q || id.includes(q) || e.label.toLowerCase().includes(q) || e.tags.some((t) => t.includes(q)));
const groups = {};
for (const [id] of rows) {
  const g = id.replace(/-\d+$/, "");
  groups[g] = (groups[g] ?? 0) + 1;
}
for (const [id, e] of rows) {
  console.log(`${id.padEnd(28)} ${String(e.duration).padStart(6)}s ${e.loop ? "LẶP " : "    "} ${e.license.padEnd(16)} ${e.label}  [${e.tags.join(", ")}]`);
}
const multi = Object.entries(groups).filter(([, c]) => c > 1).map(([g, c]) => `${g} (${c} biến thể)`);
if (multi.length) console.log(`\nNhóm dùng được bằng tên gọn (tự xoay vòng biến thể): ${multi.join(", ")}`);
console.log(`\n${rows.length} mục.`);
