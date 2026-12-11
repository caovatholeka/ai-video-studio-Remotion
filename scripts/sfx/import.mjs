// NHẬP BẢN GHI ÂM THẬT vào thư viện (chỉ nhận giấy phép cho phép thương mại).
//   node scripts/sfx/import.mjs <thư-mục-có-manifest.json> [file1,file2,...]
// manifest.json = [{ file, category, title, author, license, page_url, file_url, duration_sec, notes }]
// → chuyển sang mp3 vào public/sfx/rec/<id>.mp3, ghi vào src/kit/audio/sfx-library.json với id "rec-<tên-file>".
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { basename, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const [dirArg, onlyArg] = process.argv.slice(2);
if (!dirArg) throw new Error("Dùng: node scripts/sfx/import.mjs <thư-mục-có-manifest.json> [file1,file2]");
const dir = resolve(dirArg);
const manifest = JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8"));
const only = onlyArg ? new Set(onlyArg.split(",")) : null;
const OUT = fileURLToPath(new URL("../../public/sfx/rec/", import.meta.url));
const LIB = new URL("../../src/kit/audio/sfx-library.json", import.meta.url);
mkdirSync(OUT, { recursive: true });
const lib = existsSync(LIB) ? JSON.parse(readFileSync(LIB, "utf8")) : {};

// Giấy phép chấp nhận: CC0 / public domain (không cần ghi nguồn); CC BY (ghi nguồn). TỪ CHỐI: NC, ND, SA, GPL, không rõ.
const classify = (lic = "") => {
  const l = lic.toLowerCase();
  if (/\bnc\b|non-?commercial|\bnd\b|no-?deriv|\bsa\b|share-?alike|gpl|sampling/.test(l)) return "reject";
  if (/cc0|public domain|\bpd\b|creative commons 0|zero/.test(l)) return "free";
  if (/cc[- ]?by|attribution/.test(l)) return "credit";
  return "reject";
};

let n = 0;
for (const e of manifest) {
  if (only && !only.has(e.file)) continue;
  const kind = classify(e.license);
  if (kind === "reject") {
    console.log(`✘ bỏ qua ${e.file} — giấy phép "${e.license}" không dùng được cho video kiếm tiền`);
    continue;
  }
  const id = "rec-" + basename(e.file, extname(e.file)).toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const dst = join(OUT, `${id}.mp3`);
  const r = spawnSync("ffmpeg", ["-v", "error", "-y", "-i", join(dir, e.file), "-ac", "2", "-ar", "44100", "-af", "loudnorm=I=-18:TP=-1.5:LRA=11", "-codec:a", "libmp3lame", "-q:a", "2", dst]);
  if (r.status !== 0) {
    console.log(`✘ lỗi chuyển đổi ${e.file}: ${r.stderr}`);
    continue;
  }
  const probe = spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", dst]);
  const duration = Math.round(parseFloat(String(probe.stdout)) * 100) / 100;
  lib[id] = {
    file: `sfx/rec/${id}.mp3`,
    duration,
    loop: false,
    label: `${e.title}${e.notes ? ` — ${e.notes}` : ""}`,
    tags: [e.category, "ghi-am-that"].filter(Boolean),
    source: e.page_url,
    license: e.license,
    credit: kind === "credit" ? `"${e.title}" by ${e.author} (${e.license}) — ${e.page_url}` : null,
  };
  n++;
  console.log(`✔ ${id.padEnd(28)} ${String(duration).padStart(6)}s  ${e.license.padEnd(12)} ${e.title}`);
}
writeFileSync(LIB, JSON.stringify(Object.fromEntries(Object.entries(lib).sort()), null, 1) + "\n");
console.log(`→ đã nhập ${n} bản ghi. Nhớ thêm dòng credit (nếu có) vào kichban.json → credits.`);
