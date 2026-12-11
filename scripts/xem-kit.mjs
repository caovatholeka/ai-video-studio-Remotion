// ẢNH XEM THỬ ĐỒ KIT MỚI của một video (vai kỹ sư kit + người soát kit, skill day-chuyen M3)
//   node scripts/xem-kit.mjs <slug>
//   node scripts/xem-kit.mjs --dia-diem [--gio=dem]   → mọi địa điểm có sẵn, một ảnh ghép (chọn phông bằng mắt)
// Đọc "kitThieu" trong phan-canh.json: [{ "id", "loai": "trang-phuc"|"dia-diem"|"hien-vat"|"mau-khung"|"khac", "moTa", "vd"? }]
// → out/<slug>/nhap/kit/<id>.png (mỗi món một ảnh) + out/<slug>/nhap/kit-ghep.png
// Mặc định chụp: trang-phuc → Portrait (who = id) · dia-diem → Establishing (place = id) · hien-vat → Artifact (object = id).
// "vd": { "mau", "props", "giay", "anhAt" } ghi đè cách chụp — BẮT BUỘC với "mau-khung" và "khac".
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { readFileSync } from "node:fs";
import path from "node:path";
import { ghepAnh } from "./lib/ghep.mjs";
import { loadPlan } from "./lib/plan.mjs";
import { nhapDir, rel, ROOT } from "./paths.mjs";

const slug = process.argv[2];
if (!slug) throw new Error("Dùng: node scripts/xem-kit.mjs <slug> | --dia-diem [--gio=ngay|chieu|dem]");
// --dia-diem: chụp MỌI địa điểm có sẵn (mau.json places) → out/_chung/nhap/dia-diem-<giờ>.png, để đạo diễn tổng chọn phông bằng mắt
const gio = process.argv.find((a) => a.startsWith("--gio="))?.slice(6) ?? "ngay";
const items =
  slug === "--dia-diem"
    ? JSON.parse(readFileSync(path.join(ROOT, "src/kit/shots/mau.json"), "utf8")).places.map((id) => ({ id, loai: "dia-diem", vd: { mau: "Establishing", props: { place: id, time: gio, name: id } } }))
    : (loadPlan(slug, { write: false }).plan.kitThieu ?? []).filter((x) => x && typeof x === "object" && x.id);
if (!items.length) {
  console.log("phan-canh.json không có món kitThieu nào dạng { id, loai, moTa } — không có gì để chụp.");
  process.exit(0);
}
const MAC_DINH = {
  "trang-phuc": (x) => ({ mau: "Portrait", props: { who: x.id, name: x.ten ?? x.id, role: x.moTa?.slice(0, 40), co: "trung" } }),
  "dia-diem": (x) => ({ mau: "Establishing", props: { place: x.id, name: x.ten ?? x.id } }),
  "hien-vat": (x) => ({ mau: "Artifact", props: { object: x.id, title: x.ten ?? x.id } }),
};
const nhapSlug = slug === "--dia-diem" ? "_chung" : slug;
const out = nhapDir(nhapSlug, "kit");
console.log("Đóng gói…");
const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src/index.ts") });
const done = [];
for (const x of items.filter((x) => x.loai !== "do-dien")) {
  // đồ diễn (loai "do-dien") không chụp ở đây: người soát xem nó trong cảnh diễn (ảnh từng nhịp của anh-khung)
  const vd = x.vd ?? MAC_DINH[x.loai]?.(x);
  if (!vd) {
    console.log(`✖ ${x.id}: loại "${x.loai}" cần "vd": { mau, props } để biết chụp thế nào`);
    continue;
  }
  const inputProps = { mau: vd.mau, props: vd.props ?? {}, giay: vd.giay ?? 10 };
  const composition = await selectComposition({ serveUrl, id: "Xem-Khung", inputProps });
  const frame = Math.round(inputProps.giay * composition.fps * (vd.anhAt ?? 0.6));
  const file = path.join(out, `${x.id}.png`);
  try {
    await renderStill({ serveUrl, composition, inputProps, frame, output: file, scale: 0.5 });
    done.push({ file, label: `${x.id} (${x.loai})` });
    console.log(`  ${x.id} (${x.loai}) → ${rel(file)}`);
  } catch (e) {
    console.log(`✖ ${x.id}: không chụp được — ${String(e.message).split("\n")[0].slice(0, 200)}`);
  }
}
if (done.length) {
  const grid = path.join(nhapDir(nhapSlug), slug === "--dia-diem" ? `dia-diem-${gio}.png` : "kit-ghep.png");
  ghepAnh(done, grid);
  console.log(`\n${done.length}/${items.length} món. Ảnh ghép: ${rel(grid)} — MỞ RA XEM${slug === "--dia-diem" ? "" : `, người soát kit ghi out/${slug}/nhap/soat-kit.json`}`);
}
if (done.length < items.filter((x) => x.loai !== "do-dien").length) process.exit(1);
