// GHÉP ẢNH thành lưới 4 cột, ghi nhãn góc trên trái (anh-khung, xem-kit). Windows không có fontconfig → chỉ thẳng file font.
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";

export const ghepAnh = (items, out, cols = 4, [TW, TH] = [480, 270]) => {
  const FONT = process.platform === "win32" ? "fontfile=/Windows/Fonts/arial.ttf:" : "";
  const rows = Math.ceil(items.length / cols);
  const inputs = items.flatMap((x) => ["-i", x.file]);
  const label = (t) => t.replace(/[':\\]/g, " ");
  const lab = items.map((x, i) => `[${i}]scale=${TW}:${TH}:force_original_aspect_ratio=decrease,pad=${TW}:${TH}:(ow-iw)/2:(oh-ih)/2,drawtext=${FONT}text='${label(x.label)}':x=10:y=10:fontsize=22:fontcolor=white:box=1:boxcolor=black@0.6[v${i}]`).join(";");
  const nPad = rows * cols - items.length;
  const pad = Array.from({ length: nPad }, (_, j) => `color=black:s=${TW}x${TH}:d=1[p${j}]`).join(";");
  const all = [...items.map((_, i) => `[v${i}]`), ...Array.from({ length: nPad }, (_, j) => `[p${j}]`)].join("");
  const layout = Array.from({ length: rows * cols }, (_, i) => `${(i % cols) * TW}_${Math.floor(i / cols) * TH}`).join("|");
  const filter = rows * cols === 1 ? `${lab};[v0]null` : `${lab}${pad ? ";" + pad : ""};${all}xstack=inputs=${rows * cols}:layout=${layout}`;
  const r = spawnSync("ffmpeg", ["-v", "error", "-y", ...inputs, "-filter_complex", filter, "-frames:v", "1", out], { encoding: "utf8" });
  if (r.status !== 0 || !existsSync(out)) console.log("⚠ Không ghép được ảnh:", (r.stderr || r.error?.message || "").slice(0, 400));
};
