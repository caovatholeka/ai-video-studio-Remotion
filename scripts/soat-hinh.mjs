// TỰ SOÁT HÌNH sau khi render (skill dao-dien-hinh-anh mục 8). Dùng cho MỌI video, mọi mô típ.
//   node scripts/soat-hinh.mjs <slug>
// Ra 2 ảnh trong out/<slug>/nhap/:
//   soat-16.png          16 khung rải đều cả video (nhìn tổng thể: phông, cỡ cảnh, nhịp)
//   soat-khoanh-khac.png mỗi KHOẢNH KHẮC ĐẮT GIÁ một hàng 3 ảnh: đầu, giữa, cuối câu thuyết minh tả nó
// Khoảnh khắc đắt giá đánh dấu trong kichban.json, ngay trên câu (cue) tả nó:
//   "khoanhKhac": { "ten": "phát hiện manh mối", "truoc": "thám tử nhìn quanh", "sau": "đặc tả dấu vân tay, mặt thám tử đổi nét" }
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import path from "node:path";
import { nhapDir, outFile, rel, ROOT } from "./paths.mjs";

const slug = process.argv[2];
if (!slug) throw new Error("Dùng: node scripts/soat-hinh.mjs <slug> [--force]");
const force = process.argv.includes("--force");
const video = outFile(slug, ".mp4");
if (!existsSync(video)) throw new Error(`Chưa có ${rel(video)} — render trước (npm run render -- ${slug})`);
const k = JSON.parse(readFileSync(path.join(ROOT, "src/videos", slug, "kichban.json"), "utf8"));
const dir = nhapDir(slug);
const ff = (args) => {
  const r = spawnSync("ffmpeg", ["-v", "error", "-y", ...args], { encoding: "utf8" });
  if (r.status !== 0) throw new Error(r.stderr);
};
const dur = Number(spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", video], { encoding: "utf8" }).stdout);
const videoTime = statSync(video).mtimeMs;

// 1. Ảnh ghép 16 khung
const s16 = path.join(dir, "soat-16.png");
if (force || !existsSync(s16) || statSync(s16).mtimeMs < videoTime) {
  ff(["-i", video, "-vf", `fps=16/${dur},scale=480:270,tile=4x4`, "-frames:v", "1", s16]);
  console.log(`Tổng thể: ${rel(s16)}`);
} else {
  console.log(`Tổng thể: ${rel(s16)} (đã có, mới hơn video)`);
}

// Mốc bắt đầu từng cảnh (giây) — để nói đoạn lỗi nằm ở cảnh nào
const sceneAt = (() => {
  let s = 0;
  const starts = k.scenes.map((sc, i) => (i === 0 ? 0 : (s += k.scenes[i - 1].durationInFrames - k.transitionFrames)) / k.fps);
  return (t) => k.scenes[Math.max(0, starts.findLastIndex((x) => x <= t))].id;
})();
const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

// 3. ĐO CHUYỂN ĐỘNG: độ khác nhau giữa các khung liên tiếp, trung bình theo giây (0 = ảnh tĩnh hoàn toàn).
//    Mưa, hạt bụi nhỏ chỉ cho khoảng 0,2–0,6; nhân vật đi, máy quay lia, vật bay cho > 1. Đoạn "gần đứng yên" ≥ 6 giây = slideshow.
{
  const r = spawnSync("ffmpeg", ["-v", "error", "-i", video, "-vf", "fps=4,scale=320:180,format=gray,tblend=all_mode=difference,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-", "-f", "null", "-"], { encoding: "utf8", maxBuffer: 64 << 20 });
  const v = [...r.stdout.matchAll(/YAVG=([\d.]+)/g)].map((m) => Number(m[1]));
  const sec = [];
  for (let i = 0; i < v.length; i += 4) sec.push(v.slice(i, i + 4).reduce((a, b) => a + b, 0) / Math.min(4, v.length - i));
  const STILL = 0.6;
  const runs = [];
  let st = -1;
  sec.forEach((x, i) => {
    if (x < STILL) st < 0 && (st = i);
    else if (st >= 0) (i - st >= 6 && runs.push([st, i]), (st = -1));
  });
  if (st >= 0 && sec.length - st >= 6) runs.push([st, sec.length]);
  const med = [...sec].sort((a, b) => a - b)[Math.floor(sec.length / 2)] ?? 0;
  const still = sec.filter((x) => x < STILL).length;
  console.log(`\nChuyển động: trung vị ${med.toFixed(2)} · ${Math.round((100 * still) / sec.length)}% số giây gần đứng yên · ${runs.length} đoạn đứng yên ≥ 6 giây`);
  console.log("  (tham khảo: Bạch Đằng trung vị 3,8 · 2% đứng yên · 0 đoạn)");
  for (const [a, b] of runs) console.log(`  ⚠ ${mmss(a)}–${mmss(b)} (${b - a}s) cảnh "${sceneAt(a)}": hình gần như đứng yên — thêm chuyển động có nghĩa (nhân vật làm gì đó, máy quay đẩy/lia, vật xuất hiện)`);
  if (med < 1.5) console.log("  ⚠ Trung vị thấp: cả video ít chuyển động — kiểm tra nhân vật có đứng một tư thế quá lâu không (skill dao-dien-hinh-anh mục 2).");
}

// 4. KẾ HOẠCH vs CODE: thành phần kit được nêu trong KE-HOACH.md nhưng code video không dùng (kế hoạch nói một đằng, dựng một nẻo).
{
  const plan = path.join(ROOT, "src/videos", slug, "KE-HOACH.md");
  if (existsSync(plan)) {
    const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : /\.tsx?$/.test(e.name) ? [path.join(d, e.name)] : []));
    const kitNames = new Set(walk(path.join(ROOT, "src/kit")).flatMap((f) => [...readFileSync(f, "utf8").matchAll(/export (?:const|function) ([A-Za-z]\w{3,})/g)].map((m) => m[1])));
    const planned = new Set([...readFileSync(plan, "utf8").matchAll(/`<?([A-Za-z]\w{3,})/g)].map((m) => m[1]).filter((n) => kitNames.has(n)));
    const code = walk(path.join(ROOT, "src/videos", slug))
      .map((f) => readFileSync(f, "utf8").replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, ""))
      .join("\n");
    const missing = [...planned].filter((n) => !new RegExp(`(<${n}\\b|\\b${n}\\s*\\()`).test(code));
    console.log(`\nKế hoạch ↔ code: ${planned.size} thành phần kit được nêu trong KE-HOACH.md, ${missing.length} chưa thấy dùng trong code.`);
    if (missing.length) console.log(`  ⚠ Kế hoạch có nhưng code KHÔNG dùng: ${missing.join(", ")} — dựng đúng kế hoạch, hoặc sửa kế hoạch và ghi lý do.`);
  }
}

// 2. Khoảnh khắc đắt giá (thời gian tuyệt đối = cùng công thức timeline.ts)
let start = 0;
const moments = [];
k.scenes.forEach((s, i) => {
  if (i > 0) start += k.scenes[i - 1].durationInFrames - k.transitionFrames;
  s.cues.forEach((c, j) => {
    if (!c.khoanhKhac) return;
    const a = start / k.fps + c.from;
    const b = start / k.fps + (c.voice ? c.from + c.voice.duration : c.to);
    moments.push({ ...c.khoanhKhac, scene: s.id, j, a, b });
  });
});
if (!moments.length) {
  console.log("⚠ kichban.json chưa đánh dấu khoảnh khắc đắt giá nào (\"khoanhKhac\" trên cue). Đánh dấu 3–6 khoảnh khắc rồi chạy lại.");
  process.exit(0);
}
const out = path.join(dir, "soat-khoanh-khac.png");
if (force || !existsSync(out) || statSync(out).mtimeMs < videoTime) {
  const tmp = nhapDir(slug, "soat-tmp");
  let n = 0;
  for (const m of moments) {
    const pad = Math.min(0.3, (m.b - m.a) / 4);
    for (const t of [m.a + pad, (m.a + m.b) / 2, m.b - pad]) {
      ff(["-ss", t.toFixed(2), "-i", video, "-frames:v", "1", "-vf", "scale=640:360", path.join(tmp, `k${String(n++).padStart(3, "0")}.png`)]);
    }
  }
  ff(["-i", path.join(tmp, "k%03d.png"), "-vf", `tile=3x${moments.length}`, "-frames:v", "1", out]);
  rmSync(tmp, { recursive: true, force: true });
  console.log(`Khoảnh khắc: ${rel(out)} — mỗi hàng là đầu / giữa / cuối câu. Đối chiếu từng hàng:`);
} else {
  console.log(`Khoảnh khắc: ${rel(out)} (đã có, mới hơn video)`);
}
moments.forEach((m, i) => console.log(`  hàng ${i + 1} · ${m.scene}#${m.j} (${m.a.toFixed(1)}–${m.b.toFixed(1)}s) "${m.ten}": TRƯỚC ${m.truoc ?? "?"} → SAU ${m.sau ?? "?"}`));
console.log("\nMở cả 2 ảnh ra xem và trả lời 6 câu hỏi ở skill dao-dien-hinh-anh mục 8. Báo cáo ghi ≥ 3 điểm yếu.");
