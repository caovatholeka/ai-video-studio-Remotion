// KIỂM KIT KHÔNG LÀM HỎNG VIDEO CŨ (quy tắc 5 trong AGENTS.md) — thay người duyệt khi dây chuyền tự động sửa src/kit/**.
//   node scripts/kiem-kit.mjs               → tsc + chụp lại các khung MỐC, so với ảnh mốc trong kiem-tra/moc-kit/ (SSIM)
//   node scripts/kiem-kit.mjs --them=<slug> → thêm mốc cho một video vừa làm xong (dây chuyền chạy ở bước cuối)
//   node scripts/kiem-kit.mjs --tao-moc     → chụp lại TOÀN BỘ mốc. Chỉ Claude/người dùng chạy, sau khi đã xem và đồng ý thay đổi
//                                            hình của video cũ. Dây chuyền tự động KHÔNG được chạy lệnh này.
// Kit chỉ được THÊM (trang phục, địa điểm, hiện vật, mẫu khung, tham số mới có mặc định giữ nguyên hình cũ). Ảnh mốc lệch = đã làm
// đổi hình video cũ → sửa lại cho thay đổi thành tuỳ chọn (prop mới, mặc định như cũ) rồi chạy lại.
import { bundle } from "@remotion/bundler";
import { getCompositions, renderStill } from "@remotion/renderer";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { nhapDir, rel, ROOT } from "./paths.mjs";

const MOC = path.join(ROOT, "kiem-tra/moc-kit");
const LIST = path.join(MOC, "moc.json");
const SCALE = 0.25;
const SSIM_MIN = 0.995;
const BO_QUA = /^Video-thu-khung-[abdr]$/; // bản thử trùng nội dung với thu-khung-c
const taoMoc = process.argv.includes("--tao-moc");
const them = process.argv.find((a) => a.startsWith("--them="))?.slice(7);

// 1. kiểu
const tsc = spawnSync("npx", ["tsc", "--noEmit", "-p", "."], { cwd: ROOT, shell: true, encoding: "utf8" });
if (tsc.status !== 0) {
  console.log((tsc.stdout + tsc.stderr).trim().split("\n").slice(0, 30).join("\n"));
  console.log("\n✖ KIT CHƯA ĐẠT: npm run tsc báo lỗi");
  process.exit(1);
}
console.log("✔ tsc");

console.log("Đóng gói…");
const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src/index.ts") });
const comps = await getCompositions(serveUrl);
const byId = Object.fromEntries(comps.map((c) => [c.id, c]));
const pick = (c) => (c.id === "Video-bach-dang" ? [680, 1440] : [0.2, 0.5, 0.8].map((x) => Math.round(x * (c.durationInFrames - 1))));
const file = (id, fr, dir = MOC) => path.join(dir, `${id}@${fr}.png`);
const shoot = async (id, fr, dir) => renderStill({ serveUrl, composition: byId[id], frame: fr, output: file(id, fr, dir), scale: SCALE });

let list = existsSync(LIST) ? JSON.parse(readFileSync(LIST, "utf8")) : [];
if (taoMoc || them) {
  mkdirSync(MOC, { recursive: true });
  const ids = taoMoc ? comps.filter((c) => c.id.startsWith("Video-") && !BO_QUA.test(c.id)).map((c) => c.id) : [`Video-${them}`];
  for (const id of ids) {
    if (!byId[id]) throw new Error(`Không có composition ${id}`);
    const frames = pick(byId[id]);
    for (const fr of frames) await shoot(id, fr, MOC);
    list = [...list.filter((x) => x.id !== id), { id, frames }];
    console.log(`  mốc ${id}: frame ${frames.join(", ")}`);
  }
  writeFileSync(LIST, JSON.stringify(list, null, 2) + "\n");
  console.log(`\n✔ Đã ghi ${list.reduce((a, x) => a + x.frames.length, 0)} ảnh mốc vào ${rel(MOC)}`);
  process.exit(0);
}
if (!list.length) throw new Error("Chưa có ảnh mốc (kiem-tra/moc-kit/moc.json) — Claude/người dùng chạy: node scripts/kiem-kit.mjs --tao-moc");

// 2. so với mốc
const tmp = nhapDir("_chung", "kiem-kit");
const ssim = (a, b) => {
  const r = spawnSync("ffmpeg", ["-hide_banner", "-i", a, "-i", b, "-lavfi", "ssim", "-f", "null", "-"], { encoding: "utf8" });
  const m = r.stderr.match(/All:([\d.]+)/);
  return m ? Number(m[1]) : 0;
};
const bad = [];
for (const { id, frames } of list) {
  if (!byId[id]) {
    bad.push(`${id}: composition không còn (video bị xoá khỏi src/videos/index.ts?)`);
    continue;
  }
  for (const fr of frames) {
    await shoot(id, fr, tmp);
    const v = ssim(file(id, fr), file(id, fr, tmp));
    const ok = v >= SSIM_MIN;
    console.log(`  ${ok ? "✔" : "✖"} ${id} frame ${fr}: SSIM ${v.toFixed(4)}`);
    if (!ok) bad.push(`${id} frame ${fr}: SSIM ${v.toFixed(4)} < ${SSIM_MIN} — so ${rel(file(id, fr))} với ${rel(file(id, fr, tmp))}`);
  }
}
if (bad.length) {
  console.log(`\n✖ KIT CHƯA ĐẠT: ${bad.length} khung mốc của video cũ bị đổi hình:\n  ${bad.join("\n  ")}`);
  console.log("→ Mở 2 ảnh ra so. Thay đổi kit phải là THÊM; đổi hình đồ cũ thì đưa vào prop mới, mặc định giữ như cũ.");
  process.exit(1);
}
console.log(`\n✔ Kit đạt: tsc sạch, ${list.reduce((a, x) => a + x.frames.length, 0)} khung mốc của video cũ không đổi.`);
