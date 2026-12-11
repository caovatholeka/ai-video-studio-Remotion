// ẢNH THAM CHIẾU NHÂN VẬT bằng Muse (skill video-ai B1). Mọi cảnh sau gửi kèm ảnh này để nhân vật giữ nguyên mặt và trang phục.
//   node scripts/ai/nhan-vat.mjs <de-tai>            → tạo ảnh cho nhân vật chưa có ảnh, hoặc có "lamLai": true
//   node scripts/ai/nhan-vat.mjs <de-tai> --id=lyBi  → chỉ một nhân vật (tạo lại dù đã có)
// → public/ai/<de-tai>/nhan-vat/<id>.png + out/ai-<de-tai>/nhan-vat-ghep.png (gửi người dùng duyệt)
// Ảnh mới thì xoá "duyetBoi": người dùng phải duyệt lại.
import { spawnSync } from "node:child_process";
import { existsSync, rmSync } from "node:fs";
import path from "node:path";
import { ghepAnh } from "../lib/ghep.mjs";
import { nhapDir, rel, ROOT } from "../paths.mjs";
import { doc, ghi, loadDeTai, promptNhanVat, pubDir } from "./du-an.mjs";
import { kiemMuse, LoiDangNhap, taiVe, taoAnh, taoCoThuLai } from "./muse.mjs";

const slug = process.argv[2];
if (!slug) throw new Error("Dùng: node scripts/ai/nhan-vat.mjs <de-tai> [--id=<id>]");
const chiId = process.argv.find((a) => a.startsWith("--id="))?.slice(5);
const { dir, deTai, nv } = loadDeTai(slug);
const nvPath = path.join(dir, "nhan-vat.json");
const logPath = path.join(dir, "nhat-ky-nhan-vat.json");
const log = doc(logPath, {});
const out = pubDir(slug, "nhan-vat");
await kiemMuse();

const viec = Object.entries(nv.nhanVat).filter(([id, n]) => (chiId ? id === chiId : n.lamLai || !existsSync(path.join(ROOT, "public", n.anh ?? `ai/${slug}/nhan-vat/${id}.png`))));
console.log(`${viec.length} nhân vật cần tạo ảnh tham chiếu`);
let hong = 0;
for (const [id, n] of viec) {
  const prompt = promptNhanVat(deTai, id, n);
  log[id] = log[id] ?? [];
  try {
    const kq = await taoCoThuLai(prompt, (p) => taoAnh({ prompt: p, aspect: n.khung ?? (n.nhom || n.loai === "canh" || n.loai === "vat" ? "16:9" : "3:4") }), log[id], { ten: id });
    ghi(logPath, log);
    if (!kq) {
      hong++;
      console.log(`  ✖ ${id}: chưa tạo được — xem nhat-ky-nhan-vat.json, sửa "moTa" nếu Muse từ chối, rồi chạy lại`);
      continue;
    }
    const tmp = path.join(out, `${id}.tai`);
    await taiVe(kq.url, tmp);
    const png = path.join(out, `${id}.png`);
    spawnSync("ffmpeg", ["-v", "error", "-y", "-i", tmp, png]); // webp/jpg → png
    rmSync(tmp, { force: true });
    Object.assign(n, { anh: `ai/${slug}/nhan-vat/${id}.png`, promptDaDung: kq.prompt, lamLai: false });
    delete n.duyetBoi; // ảnh mới → người dùng duyệt lại
    ghi(nvPath, nv);
    console.log(`  ✔ ${id} → ${rel(png)}`);
  } catch (e) {
    ghi(logPath, log);
    if (e instanceof LoiDangNhap) {
      console.log(`\n✖ ${e.message}\n→ Đăng nhập lại Muse trong muse2api rồi chạy lại lệnh này (ảnh đã tạo được giữ nguyên).`);
      process.exit(2);
    }
    throw e;
  }
}
// ảnh ghép để người dùng duyệt cả dàn nhân vật
const items = Object.entries(nv.nhanVat)
  .map(([id, n]) => ({ file: path.join(ROOT, "public", n.anh ?? ""), label: `${id} ${n.duyetBoi ? "(đã duyệt)" : "(chờ duyệt)"}` }))
  .filter((x) => existsSync(x.file));
if (items.length) {
  const grid = path.join(nhapDir(`ai-${slug}`), "..", "nhan-vat-ghep.png");
  ghepAnh(items, grid, 4, [360, 480]);
  console.log(`\nẢnh ghép nhân vật: ${rel(grid)} — gửi người dùng duyệt từng nhân vật.`);
}
if (hong) process.exit(1);
