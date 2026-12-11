// NƠI LƯU FILE XUẤT RA — mỗi video một thư mục riêng:
//   out/<slug>/            bàn giao: <slug>.mp4, .srt, -thumbnail.jpg, -youtube.txt, -credits.txt
//   out/<slug>/nhap/       nháp: ảnh thử, ảnh ghép tự soát, stem đo mix, giọng đọc thử… (xoá được — npm run don-dep)
//   out/_chung/nhap/       nháp không thuộc video nào (catalog, demo kit)
// Mọi script ghi file đều lấy đường dẫn ở đây; đừng tự ghép "out/…" ở chỗ khác.
import { mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const OUT = path.join(ROOT, "out");

const ensure = (d) => (mkdirSync(d, { recursive: true }), d);
export const outDir = (slug) => ensure(path.join(OUT, slug));
export const nhapDir = (slug, ...sub) => ensure(path.join(OUT, slug, "nhap", ...sub));
export const outFile = (slug, suffix) => path.join(outDir(slug), `${slug}${suffix}`); // suffix: ".mp4", "-thumbnail.jpg"…
export const rel = (p) => path.relative(ROOT, p).replaceAll("\\", "/");
