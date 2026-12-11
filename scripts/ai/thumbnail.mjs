// THUMBNAIL bằng Muse từ prompt (skill video-ai B4) — không lấy khung trong video, để cùng chất hình với cả đề tài.
//   node scripts/ai/thumbnail.mjs <de-tai>              → tạo mọi phương án chưa có ảnh (hoặc có "lamLai": true)
//   node scripts/ai/thumbnail.mjs <de-tai> --id=TH-01   → chỉ một phương án (tạo lại dù đã có)
// Đọc du-an-ai/<de-tai>/thumbnail.json: { "phuongAn": [ { "id", "prompt", "chuTrongAnh"?, "thamChieu"?: ["<id nhân vật/chủ thể>"] } ] }
// → out/ai-<de-tai>/thumbnail/<id>.png (16:9) + ảnh ghép thumbnail-ghep.png để chọn. Lời đã gửi ghi vào nhat-ky-thumbnail.json.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, rmSync } from "node:fs";
import path from "node:path";
import { ghepAnh } from "../lib/ghep.mjs";
import { rel, ROOT } from "../paths.mjs";
import { doc, ghi, loadDeTai } from "./du-an.mjs";
import { anhBase64, kiemMuse, LoiDangNhap, taiVe, taoAnh, taoCoThuLai } from "./muse.mjs";

const slug = process.argv[2];
if (!slug) throw new Error("Dùng: node scripts/ai/thumbnail.mjs <de-tai> [--id=<id>]");
const chiId = process.argv.find((a) => a.startsWith("--id="))?.slice(5);
const { dir, deTai, nv } = loadDeTai(slug);
const cfgPath = path.join(dir, "thumbnail.json");
const cfg = doc(cfgPath);
if (!cfg?.phuongAn?.length) throw new Error(`Chưa có du-an-ai/${slug}/thumbnail.json với "phuongAn"`);
const out = path.join(ROOT, "out", `ai-${slug}`, "thumbnail");
mkdirSync(out, { recursive: true });
const logPath = path.join(dir, "nhat-ky-thumbnail.json");
const log = doc(logPath, {});
const file = (p) => path.join(out, `${p.id}.png`);
const viec = cfg.phuongAn.filter((p) => (chiId ? p.id === chiId : p.lamLai || !existsSync(file(p))));
console.log(`${viec.length} phương án thumbnail cần tạo`);
if (viec.length) await kiemMuse();
let hong = 0;
for (const p of viec) {
  const refIds = (p.thamChieu ?? []).filter((id) => nv.nhanVat?.[id]?.anh && existsSync(path.join(ROOT, "public", nv.nhanVat[id].anh)));
  const refs = refIds.map((id) => anhBase64(path.join(ROOT, "public", nv.nhanVat[id].anh)));
  const prompt = [
    refs.length ? `[Character Reference] The attached image${refs.length > 1 ? "s are" : " is"} appearance reference only (${refIds.map((id, k) => `image ${k + 1} = ${nv.nhanVat[id].tenEn ?? id}`).join(", ")}): keep shape, materials and colours identical, compose a brand-new image.` : "",
    "YouTube thumbnail, widescreen 16:9, one bold readable focal subject, strong contrast, uncluttered composition that still reads at small size.",
    p.prompt,
    p.chuTrongAnh ? `Large clean bold sans-serif text reading exactly "${p.chuTrongAnh}", spelled exactly, nothing else written.` : "No text, no letters, no logos, no watermark.",
    `Visual style: ${deTai.phongCach}.`,
  ].filter(Boolean).join(" ");
  log[p.id] = log[p.id] ?? [];
  try {
    const kq = await taoCoThuLai(prompt, (x) => taoAnh({ prompt: x, refs, aspect: "16:9" }), log[p.id], { ten: p.id });
    ghi(logPath, log);
    if (!kq) {
      hong++;
      console.log(`  ✖ ${p.id}: chưa tạo được — xem nhat-ky-thumbnail.json, sửa prompt rồi chạy lại`);
      continue;
    }
    const tmp = path.join(out, `${p.id}.tai`);
    await taiVe(kq.url, tmp);
    spawnSync("ffmpeg", ["-v", "error", "-y", "-i", tmp, file(p)]);
    rmSync(tmp, { force: true });
    Object.assign(p, { promptDaDung: kq.prompt, lamLai: false });
    ghi(cfgPath, cfg);
    console.log(`  ✔ ${p.id} → ${rel(file(p))}`);
  } catch (e) {
    ghi(logPath, log);
    if (e instanceof LoiDangNhap) {
      console.log(`\n✖ ${e.message}\n→ Đăng nhập lại Muse rồi chạy lại lệnh này (ảnh đã tạo được giữ nguyên).`);
      process.exit(2);
    }
    throw e;
  }
}
const items = cfg.phuongAn.filter((p) => existsSync(file(p))).map((p) => ({ file: file(p), label: p.id }));
if (items.length) {
  const grid = path.join(out, "..", "thumbnail-ghep.png");
  ghepAnh(items, grid, 3, [640, 360]);
  console.log(`\nẢnh ghép: ${rel(grid)} — mở ra xem, kiểm chữ đúng chính tả và đọc được ở cỡ nhỏ, chọn một phương án.`);
}
if (hong) process.exit(1);
