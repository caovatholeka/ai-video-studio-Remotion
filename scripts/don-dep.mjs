// DỌN DẸP cho nhẹ máy (skill don-dep). Mặc định CHỈ BÁO CÁO, không xoá gì.
//   node scripts/don-dep.mjs                    → báo cáo dung lượng từng video + rác có thể xoá
//   node scripts/don-dep.mjs --sap-xep          → chuyển file nằm lẻ ở out/ vào out/<slug>/ (bàn giao) hoặc out/<slug>/nhap/ (không xoá gì)
//   node scripts/don-dep.mjs --xoa              → xoá NHÁP của mọi video + file tạm (out/<slug>/nhap, *.tmp.mp4, out/.voice-tmp, thư mục tạm Remotion cũ)
//   node scripts/don-dep.mjs <slug> --xoa       → chỉ xoá nháp của video đó
//   node scripts/don-dep.mjs <slug> --xoa-mp4   → xoá thêm file .mp4 BÀN GIAO của video đó (chỉ khi người dùng xác nhận đã đăng/đã lưu chỗ khác)
//   node scripts/don-dep.mjs <slug> --xoa-video → XOÁ HẲN một video: src/videos/<slug>, dòng đăng ký trong src/videos/index.ts,
//                                              public/voice/<slug> (nếu không video khác dùng), out/<slug>. Chỉ chạy khi người dùng bảo xoá video đó.
// Không bao giờ đụng: src/, public/music, public/sfx, kichban.json, file .srt/-thumbnail.jpg/-youtube.txt/-credits.txt.
import { existsSync, readdirSync, readFileSync, renameSync, rmSync, statSync, mkdirSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { OUT, ROOT, rel } from "./paths.mjs";

const args = process.argv.slice(2);
const flag = (f) => args.includes(f);
const only = args.find((a) => !a.startsWith("--"));
const XOA = flag("--xoa") || flag("--xoa-mp4");

const size = (p) => {
  if (!existsSync(p)) return 0;
  const st = statSync(p);
  if (!st.isDirectory()) return st.size;
  return readdirSync(p).reduce((s, f) => s + size(path.join(p, f)), 0);
};
const mb = (b) => (b / 1048576).toFixed(b < 10485760 ? 1 : 0).padStart(6) + " MB";
const BAN_GIAO = [".mp4", ".srt", "-thumbnail.jpg", "-youtube.txt", "-credits.txt"];

const videoSlugs = readdirSync(path.join(ROOT, "src/videos"), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
const outSlugs = existsSync(OUT) ? readdirSync(OUT, { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith(".") && d.name !== "_chung" && d.name !== "voice-samples").map((d) => d.name) : [];
const slugs = [...new Set([...videoSlugs, ...outSlugs])].sort((a, b) => b.length - a.length); // dài trước: thanh-gioong-v2 trước thanh-gioong

// File lẻ thuộc video nào? (bỏ tiền tố Video-/Thumb- do nút Render của Studio đặt)
const owner = (name) => {
  const n = name.replace(/^(Video|Thumb)-/, "");
  return slugs.find((s) => n === s || n.startsWith(s + "-") || n.startsWith(s + ".")) ?? "_chung";
};
const move = (from, to) => {
  mkdirSync(path.dirname(to), { recursive: true });
  if (existsSync(to)) rmSync(to, { recursive: true, force: true });
  renameSync(from, to);
  console.log(`  ${rel(from)} → ${rel(to)}`);
};

// ── 1. Sắp xếp file lẻ ở out/ (định dạng cũ) ──
const loose = existsSync(OUT) ? readdirSync(OUT, { withFileTypes: true }).filter((d) => d.isFile()) : [];
const legacyDirs = [".mix", "voice-samples"].filter((d) => existsSync(path.join(OUT, d)));
if (flag("--sap-xep")) {
  console.log("Sắp xếp out/ theo từng video:");
  for (const d of loose) {
    const s = owner(d.name);
    const isFinal = s !== "_chung" && BAN_GIAO.some((x) => d.name === s + x);
    move(path.join(OUT, d.name), isFinal ? path.join(OUT, s, d.name) : path.join(OUT, s, "nhap", d.name));
  }
  if (existsSync(path.join(OUT, ".mix")))
    for (const f of readdirSync(path.join(OUT, ".mix"))) move(path.join(OUT, ".mix", f), path.join(OUT, owner(f), "nhap", "mix", f));
  if (existsSync(path.join(OUT, ".mix"))) rmSync(path.join(OUT, ".mix"), { recursive: true, force: true });
  if (existsSync(path.join(OUT, "voice-samples"))) move(path.join(OUT, "voice-samples"), path.join(OUT, "_chung", "nhap", "voice-samples"));
  console.log("");
} else if (loose.length || legacyDirs.length) {
  console.log(`⚠ Còn ${loose.length} file lẻ ở out/ (định dạng cũ) — chạy: npm run don-dep -- --sap-xep\n`);
}

// ── 2. Báo cáo theo video ──
const rows = (existsSync(OUT) ? readdirSync(OUT, { withFileTypes: true }) : []).filter((d) => d.isDirectory() && !d.name.startsWith(".") && d.name !== "voice-samples" && (!only || d.name === only));
let tongNhap = 0;
console.log("Video                    bàn giao      nháp   ghi chú");
for (const d of rows) {
  const dir = path.join(OUT, d.name);
  const nhap = size(path.join(dir, "nhap"));
  const giao = size(dir) - nhap;
  tongNhap += nhap;
  const note = d.name === "_chung" ? "(catalog, demo kit)" : videoSlugs.includes(d.name) ? "" : "⚠ không còn src/videos/" + d.name;
  console.log(`${d.name.padEnd(22)} ${mb(giao)} ${mb(nhap)}   ${note}`);
}

// ── 3. File tạm ──
const temps = [];
if (existsSync(path.join(OUT, ".voice-tmp"))) temps.push(path.join(OUT, ".voice-tmp"));
for (const d of rows) for (const f of readdirSync(path.join(OUT, d.name))) if (f.endsWith(".tmp.mp4")) temps.push(path.join(OUT, d.name, f));
const TWO_HOURS = 2 * 3600 * 1000;
const remotionTmp = readdirSync(os.tmpdir())
  .filter((n) => /^(remotion-|react-motion-)/.test(n))
  .map((n) => path.join(os.tmpdir(), n))
  .filter((p) => Date.now() - statSync(p).mtimeMs > TWO_HOURS); // đang render/Studio đang mở thì thư mục còn mới → bỏ qua
const tongTam = [...temps, ...remotionTmp].reduce((s, p) => s + size(p), 0);
console.log(`\nNháp: ${mb(tongNhap).trim()} · File tạm (out + Remotion trong ${os.tmpdir()}): ${mb(tongTam).trim()}`);

// ── 4. Giọng đọc mồ côi (báo, KHÔNG tự xoá) ──
const used = new Set();
for (const s of videoSlugs) {
  const k = path.join(ROOT, "src/videos", s, "kichban.json");
  if (existsSync(k)) for (const m of readFileSync(k, "utf8").matchAll(/voice\/([a-z0-9-]+)\//g)) used.add(m[1]);
}
const voiceRoot = path.join(ROOT, "public/voice");
const orphan = existsSync(voiceRoot) ? readdirSync(voiceRoot).filter((v) => !used.has(v)) : [];
if (orphan.length) console.log(`Giọng đọc không video nào dùng (xoá tay nếu chắc chắn): ${orphan.map((v) => "public/voice/" + v).join(", ")}`);

// ── 5. Xoá ──
if (XOA) {
  console.log("\nXoá:");
  const del = (p) => {
    const s = size(p);
    rmSync(p, { recursive: true, force: true });
    console.log(`  ✗ ${p.startsWith(ROOT) ? rel(p) : p} (${mb(s).trim()})`);
  };
  for (const d of rows) if (existsSync(path.join(OUT, d.name, "nhap"))) del(path.join(OUT, d.name, "nhap"));
  for (const p of temps) if (!only || p.includes(path.join(OUT, only))) del(p);
  if (!only) for (const p of remotionTmp) del(p);
  if (flag("--xoa-mp4")) {
    if (!only) throw new Error("--xoa-mp4 cần tên video: npm run don-dep -- <slug> --xoa-mp4");
    const mp4 = path.join(OUT, only, `${only}.mp4`);
    if (existsSync(mp4)) del(mp4);
  }
} else {
  console.log(`\nChưa xoá gì. Xoá nháp + file tạm: npm run don-dep -- ${only ? only + " " : ""}--xoa`);
}

// ── 6. Xoá hẳn một video (gỡ cả đăng ký → Studio/render không lỗi vì import tới thư mục đã mất) ──
if (flag("--xoa-video")) {
  if (!only) throw new Error("--xoa-video cần tên video: npm run don-dep -- <slug> --xoa-video");
  const reg = path.join(ROOT, "src/videos/index.ts");
  let s = readFileSync(reg, "utf8");
  const imp = s.match(new RegExp(`import (\\w+) from "\\./${only}";\\r?\\n`));
  if (imp) {
    s = s.replace(imp[0], "").replace(new RegExp(`,\\s*${imp[1]}\\b|\\b${imp[1]}\\s*,\\s*`), "");
    writeFileSync(reg, s);
    console.log(`  ✗ gỡ đăng ký ${imp[1]} khỏi src/videos/index.ts`);
  }
  const usedElsewhere = videoSlugs.filter((v) => v !== only).some((v) => {
    const k = path.join(ROOT, "src/videos", v, "kichban.json");
    return existsSync(k) && readFileSync(k, "utf8").includes(`voice/${only}/`);
  });
  for (const p of [path.join(ROOT, "src/videos", only), path.join(OUT, only), ...(usedElsewhere ? [] : [path.join(ROOT, "public/voice", only)])])
    if (existsSync(p)) (rmSync(p, { recursive: true, force: true }), console.log(`  ✗ ${rel(p)}`));
  if (usedElsewhere) console.log(`  (giữ public/voice/${only}: video khác đang dùng giọng này)`);
}
