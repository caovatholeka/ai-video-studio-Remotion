// NHẬP NHẠC NỀN vào kho (public/music/ + src/kit/audio/music-library.json), TỰ KIỂM GIẤY PHÉP.
//   node scripts/music/import.mjs <thư-mục-có-manifest.json> [file1,file2,…]
// manifest.json: [{file, mood, title, artist, license, attribution, page_url, license_checked_url, duration_sec, loopable, instruments, notes}]
// Chỉ nhận CC0 / Public Domain / CC BY (ghi công). Từ chối NC, ND, SA, giấy phép riêng.
// Mỗi bài: chuẩn hoá −18 LUFS (để các bài đều nhau), mp3 192k, id = <mood>-<tên-ngắn>.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const [srcDir, only] = process.argv.slice(2);
if (!srcDir) throw new Error("Dùng: node scripts/music/import.mjs <thư-mục> [file1,file2]");
const manifest = JSON.parse(readFileSync(path.join(srcDir, "manifest.json"), "utf8"));
const pick = only ? new Set(only.split(",")) : null;
const LIB = path.join(ROOT, "src/kit/audio/music-library.json");
const lib = existsSync(LIB) ? JSON.parse(readFileSync(LIB, "utf8")) : {};
const OUT = path.join(ROOT, "public/music");
mkdirSync(OUT, { recursive: true });
const ORIGIN = path.join(OUT, "NGUON-GOC.json");
const origin = existsSync(ORIGIN) ? JSON.parse(readFileSync(ORIGIN, "utf8")) : {};

const okLicense = (l) => {
  const s = String(l).toLowerCase();
  if (/\bnc\b|non-?commercial|\bnd\b|no-?deriv|\bsa\b|share-?alike|gpl/.test(s)) return false;
  return /cc0|public domain|publicdomain|cc[- ]?by(?![- ]?(nc|nd|sa))/.test(s);
};
const slug = (t) =>
  t
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/gi, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 28);

let n = 0;
for (const e of manifest) {
  if (pick && !pick.has(e.file)) continue;
  if (!okLicense(e.license)) {
    console.log(`✘ BỎ ${e.file}: giấy phép "${e.license}" không hợp lệ cho kênh kiếm tiền`);
    continue;
  }
  const isBy = /by/i.test(e.license) && !/cc0|public domain/i.test(e.license);
  if (isBy && !e.attribution) {
    console.log(`✘ BỎ ${e.file}: CC BY nhưng thiếu dòng ghi công`);
    continue;
  }
  const id = `${e.mood}-${slug(e.title || path.parse(e.file).name)}`;
  const dst = path.join(OUT, `${id}.mp3`);
  const src = path.join(srcDir, e.file);
  const m = spawnSync("ffmpeg", ["-hide_banner", "-i", src, "-af", "loudnorm=I=-18:TP=-2:print_format=json", "-f", "null", "-"], { encoding: "utf8" });
  const j = JSON.parse((m.stderr.match(/\{[\s\S]*?\}/g) ?? ["{}"]).pop());
  const norm = j.input_i ? `loudnorm=I=-18:TP=-2:measured_I=${j.input_i}:measured_TP=${j.input_tp}:measured_LRA=${j.input_lra}:measured_thresh=${j.input_thresh}:offset=${j.target_offset}:linear=true` : "anull";
  const r = spawnSync("ffmpeg", ["-v", "error", "-y", "-i", src, "-af", norm, "-ar", "48000", "-ac", "2", "-codec:a", "libmp3lame", "-b:a", "192k", dst]);
  if (r.status !== 0) {
    console.log(`✘ LỖI ${e.file}: ${String(r.stderr).slice(0, 200)}`);
    continue;
  }
  const d = spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", dst], { encoding: "utf8" });
  lib[id] = {
    file: `music/${id}.mp3`,
    title: e.title,
    moods: [e.mood],
    duration: Math.round(parseFloat(d.stdout) * 10) / 10,
    loopable: e.loopable === "yes" || e.loopable === true,
    energy: e.notes?.match(/energy[^,.;]*/i)?.[0] ?? undefined,
    artist: e.artist,
    license: e.license,
    credit: isBy ? e.attribution : null,
    source: e.page_url,
    notes: [e.instruments, e.notes].filter(Boolean).join(" · ").slice(0, 300),
  };
  origin[id] = { ...e, imported: new Date().toISOString().slice(0, 10) };
  n++;
  console.log(`✔ ${id.padEnd(36)} ${lib[id].duration}s  ${e.license}${isBy ? " (ghi công)" : ""}`);
}
writeFileSync(LIB, JSON.stringify(Object.fromEntries(Object.entries(lib).sort()), null, 1) + "\n");
writeFileSync(ORIGIN, JSON.stringify(origin, null, 1) + "\n");
console.log(`→ nhập ${n} bài. Kho có ${Object.keys(lib).length} bài. Bằng chứng nguồn: public/music/NGUON-GOC.json`);
