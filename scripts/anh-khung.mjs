// ẢNH TỪNG KHUNG theo phan-canh.json (skill doi-ngu, vai thợ dựng + người duyệt): mỗi khung một ảnh ở giữa khung + một ảnh ghép.
//   node scripts/anh-khung.mjs <slug> [--file=phan-canh.json] [--at=0.5] [--chuong=<phase>]
// --chuong: chỉ chụp khung của một chương → ảnh ghép khung-ghep-<phase>.png (dây chuyền tự động: mỗi chương một người soát)
// → out/<slug>/nhap/khung/<id>.png  và  out/<slug>/nhap/khung-ghep.png (4 cột, có ghi id)
// Đóng gói một lần rồi chụp lần lượt (nhanh hơn gọi `remotion still` từng khung).
// Khung có chữ/hành động hiện muộn: thêm "anhAt": 0.9 vào khung đó trong phan-canh.json (0..1 của độ dài khung; PlanTrack bỏ qua trường này).
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { ghepAnh } from "./lib/ghep.mjs";
import { loadPlan, vanTay } from "./lib/plan.mjs";
import { nhapDir, rel, ROOT } from "./paths.mjs";

const slug = process.argv[2];
if (!slug) throw new Error("Dùng: node scripts/anh-khung.mjs <slug> [--file=phan-canh.json] [--at=0.5]");
const file = process.argv.find((a) => a.startsWith("--file="))?.slice(7) ?? "phan-canh.json";
const at = Number(process.argv.find((a) => a.startsWith("--at="))?.slice(5) ?? 0.5);
const dir = path.join(ROOT, "src/videos", slug);
const k = JSON.parse(readFileSync(path.join(dir, "kichban.json"), "utf8"));
const onlyPhase = process.argv.find((a) => a.startsWith("--chuong="))?.slice(9);
const { plan } = loadPlan(slug, { file });
const phaseOf = Object.fromEntries(k.scenes.map((s) => [s.id, s.phase]));

// frame bắt đầu từng cảnh (cảnh sau chồng cảnh trước transitionFrames)
const start = {};
let acc = 0;
k.scenes.forEach((s, i) => {
  if (i > 0) acc += k.scenes[i - 1].durationInFrames - (k.transition === "none" ? 0 : k.transitionFrames);
  start[s.id] = acc;
});
const shots = plan.khung
  .filter((x) => start[x.canh] !== undefined && (!onlyPhase || phaseOf[x.canh] === onlyPhase))
  .map((x) => ({ id: x.id, mau: x.mau, vt: vanTay(plan, x), frame: Math.round(start[x.canh] + (x.tu + (x.den - x.tu) * (x.anhAt ?? at)) * k.fps) }));
if (!shots.length) throw new Error("phan-canh chưa có khung nào thuộc kịch bản này");

const out = path.join(nhapDir(slug), "khung");
mkdirSync(out, { recursive: true });
console.log(`Đóng gói…`);
const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src/index.ts") });
const composition = await selectComposition({ serveUrl, id: `Video-${slug}` });
const vtFile = path.join(out, "van-tay.json"); // id → vân tay phần hình lúc chụp (cổng soat-khung đọc)
const vt = existsSync(vtFile) ? JSON.parse(readFileSync(vtFile, "utf8")) : {};
// cảnh diễn: thêm một ảnh ở mỗi nhịp "dien" (<id>-b1.png…) để người soát thấy chuyện xảy ra, không chỉ một khoảnh khắc
const nhip = plan.khung.filter((x) => shots.some((s) => s.id === x.id) && x.dien?.length).flatMap((x) => x.dien.map((d, i) => ({ id: `${x.id}-b${i + 1}`, mau: "nhịp " + (i + 1), frame: Math.round(start[x.canh] + (x.tu + Math.min(d.at, x.den - x.tu - 0.05)) * k.fps) })));
for (const s of [...shots, ...nhip]) {
  await renderStill({ serveUrl, composition, frame: s.frame, output: path.join(out, `${s.id}.png`), scale: 0.5 });
  if (s.vt) vt[s.id] = s.vt;
  writeFileSync(vtFile, JSON.stringify(vt, null, 1));
  console.log(`  ${s.id} (${s.mau}) frame ${s.frame}`);
}
// ảnh ghép: 4 cột, chữ id góc trên trái
const grid = path.join(nhapDir(slug), onlyPhase ? `khung-ghep-${onlyPhase}.png` : "khung-ghep.png");
ghepAnh(shots.flatMap((s) => [s, ...nhip.filter((b) => b.id.startsWith(s.id + "-b"))]).map((s) => ({ file: path.join(out, `${s.id}.png`), label: `${s.id} ${s.mau}` })), grid);
console.log(`\n${shots.length} ảnh: ${rel(out)}\nẢnh ghép: ${rel(grid)} — MỞ RA XEM.`);
