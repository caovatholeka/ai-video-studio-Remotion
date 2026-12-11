// KIỂM CHỮ BẰNG MÁY (thay người soát ở lỗi hay gặp nhất: chữ bị người/vật đè, chữ tràn mép).
//   node scripts/kiem-chu.mjs <slug> [--chuong=<phase>]
// Mỗi khung chụp 2 ảnh cùng frame: có chữ và ẩn hết chữ (src/kit/core/AnChu.tsx). Chỗ khác nhau = chữ.
// Ngay dưới chữ, trên ảnh KHÔNG chữ, mà nhiều nét/cạnh → chữ nằm đè lên người, vật, hình rối (khó đọc).
// Chữ trên bảng tên, hộp phụ đề, nền trời phẳng → ít cạnh → đạt.
// → out/<slug>/nhap/kiem-chu.json + ảnh khung lỗi out/<slug>/nhap/kiem-chu/<id>.png (vùng lỗi tô đỏ). Thoát mã 1 nếu có lỗi.
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { loadKichban, loadPlan, vanTay } from "./lib/plan.mjs";
import { nhapDir, rel, ROOT } from "./paths.mjs";

const slug = process.argv[2];
if (!slug) throw new Error("Dùng: node scripts/kiem-chu.mjs <slug> [--chuong=<phase>]");
const onlyPhase = process.argv.find((a) => a.startsWith("--chuong="))?.slice(9);
const W = 960, H = 540; // chụp nửa cỡ
const ROI = 0.14; // tỉ lệ điểm chữ nằm trên vùng nhiều cạnh → lỗi (chỉnh theo thử nghiệm, xem cuối file)
const MEP = 10; // px (nửa cỡ) sát mép khung
const k = loadKichban(slug);
const { plan } = loadPlan(slug);
const phaseOf = Object.fromEntries(k.scenes.map((s) => [s.id, s.phase]));
const start = {};
let acc = 0;
k.scenes.forEach((s, i) => {
  if (i > 0) acc += k.scenes[i - 1].durationInFrames - (k.transition === "none" ? 0 : k.transitionFrames ?? 0);
  start[s.id] = acc;
});
const shots = plan.khung
  .filter((x) => start[x.canh] !== undefined && (!onlyPhase || phaseOf[x.canh] === onlyPhase))
  .map((x) => ({ id: x.id, vt: vanTay(plan, x), frame: Math.round(start[x.canh] + (x.tu + (x.den - x.tu) * (x.anhAt ?? 0.8)) * k.fps) }));

const tmp = nhapDir(slug, "kiem-chu");
console.log("Đóng gói…");
const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src/index.ts") });
const comp = await selectComposition({ serveUrl, id: `Video-${slug}` });
const gray = (file) => {
  const r = spawnSync("ffmpeg", ["-v", "error", "-i", file, "-f", "rawvideo", "-pix_fmt", "gray", "-s", `${W}x${H}`, "pipe:1"], { maxBuffer: 1 << 24 });
  return r.stdout;
};
const out = {};
const bad = [];
for (const s of shots) {
  const a = path.join(tmp, `${s.id}-chu.png`), b = path.join(tmp, `${s.id}-nen.png`);
  await renderStill({ serveUrl, composition: comp, frame: s.frame, output: a, scale: 0.5 });
  await renderStill({ serveUrl, composition: comp, frame: s.frame, output: b, scale: 0.5, inputProps: { lop: "khongChu" } });
  const A = gray(a), B = gray(b);
  let n = 0, busy = 0, mep = 0;
  const mask = new Uint8Array(W * H);
  for (let y = 1; y < H - 1; y++)
    for (let x = 1; x < W - 1; x++) {
      const i = y * W + x;
      if (Math.abs(A[i] - B[i]) < 40) continue;
      n++;
      // độ rối của nền ngay dưới chữ: Sobel trên ảnh không chữ, lấy lớn nhất trong ô 5×5 quanh điểm
      let g = 0;
      for (let dy = -2; dy <= 2; dy += 2)
        for (let dx = -2; dx <= 2; dx += 2) {
          const yy = Math.min(H - 2, Math.max(1, y + dy)), xx = Math.min(W - 2, Math.max(1, x + dx)), j = yy * W + xx;
          const gx = B[j - W + 1] + 2 * B[j + 1] + B[j + W + 1] - B[j - W - 1] - 2 * B[j - 1] - B[j + W - 1];
          const gy = B[j + W - 1] + 2 * B[j + W] + B[j + W + 1] - B[j - W - 1] - 2 * B[j - W] - B[j - W + 1];
          g = Math.max(g, Math.abs(gx) + Math.abs(gy));
        }
      // dải phụ đề (đáy khung) có hộp nền riêng → không tính độ rối ở đó, chỉ tính sát mép
      if (y >= H * 0.86) (n--, 0);
      else if (g > 160) (busy++, (mask[i] = 1));
      if (x < MEP || y < MEP || x >= W - MEP || y >= H - MEP) mep++;
    }
  const r = n < 300 ? 0 : busy / n;
  const loi = [];
  if (r > ROI) loi.push(`chữ đè lên hình rối ${Math.round(r * 100)}% (trần ${Math.round(ROI * 100)}%) — dời chữ ra chỗ nền phẳng, hoặc dời người/vật`);
  if (mep > 40) loi.push(`chữ sát/tràn mép khung (${mep} điểm) — đưa vào trong`);
  out[s.id] = { vt: s.vt, roi: Math.round(r * 1000) / 1000, mep, loi };
  if (loi.length) {
    bad.push(`${s.id}: ${loi.join("; ")}`);
    // ảnh đánh dấu: tô đỏ chỗ chữ đè lên hình rối
    const rgb = Buffer.alloc(W * H * 3);
    for (let i = 0; i < W * H; i++) (rgb[i * 3] = mask[i] ? 255 : A[i]), (rgb[i * 3 + 1] = mask[i] ? 0 : A[i]), (rgb[i * 3 + 2] = mask[i] ? 0 : A[i]);
    spawnSync("ffmpeg", ["-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", `${W}x${H}`, "-i", "pipe:0", path.join(tmp, `${s.id}.png`)], { input: rgb });
  }
  console.log(`  ${loi.length ? "✖" : "✔"} ${s.id}: chữ đè hình rối ${Math.round(r * 100)}% · sát mép ${mep}`);
}
const jf = path.join(nhapDir(slug), "kiem-chu.json");
const prev = existsSync(jf) ? JSON.parse(readFileSync(jf, "utf8")) : {};
writeFileSync(jf, JSON.stringify({ ...prev, ...out }, null, 1));
if (bad.length) {
  console.log(`\n✖ ${bad.length} khung lỗi chữ (ảnh tô đỏ: ${rel(tmp)}/<id>.png):\n  ${bad.join("\n  ")}`);
  process.exit(1);
}
console.log(`\n✔ Chữ đạt: ${shots.length} khung, không chữ nào đè lên hình rối hay tràn mép.`);
