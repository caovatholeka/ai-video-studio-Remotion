import { spawnSync } from "node:child_process";
import { existsSync, rmSync } from "node:fs";
import path from "node:path";
import { cheDoCua, khungCua } from "./du-an.mjs";
import { ghepAnh } from "../lib/ghep.mjs";
import { nhapDir, rel } from "../paths.mjs";

export const taoAnhSoat = ({ slug, tap, ban, clips, fileClip }) => {
  const thuMuc = nhapDir(`ai-${slug}`, `${tap}-${ban}-soat`);
  const thuMucHang = nhapDir(`ai-${slug}`, `${tap}-${ban}-soat`, "clip");
  const canh = new Map();
  const loi = [];
  const anh = [];
  const [rong, cao] = khungCua(ban) === "9:16" ? [180, 320] : [384, 216];

  for (const [viTri, clip] of clips.entries()) {
    if (!canh.has(clip._canh)) canh.set(clip._canh, []);
    const mp4 = fileClip(clip);
    if (clip._goc.lamLai || !existsSync(mp4)) continue;
    const hang = path.join(thuMucHang, `${clip.id}.png`);
    rmSync(hang, { force: true });
    const dem = spawnSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-count_frames", "-show_entries", "stream=nb_read_frames", "-of", "csv=p=0", mp4], { encoding: "utf8" });
    const soKhung = Number(dem.stdout?.trim());
    if (dem.status !== 0 || !Number.isInteger(soKhung) || soKhung < 4) {
      loi.push(`${clip.id}: không đếm được tối thiểu 4 khung hình`);
      continue;
    }
    const chon = [0, 1 / 3, 2 / 3, 1].map((moc) => `eq(n\\,${Math.round(moc * (soKhung - 1))})`).join("+");
    const loc = `select=${chon},scale=${rong}:${cao}:force_original_aspect_ratio=decrease,pad=${rong}:${cao}:(ow-iw)/2:(oh-ih)/2,tile=4x1`;
    const chup = spawnSync("ffmpeg", ["-v", "error", "-y", "-i", mp4, "-vf", loc, "-frames:v", "1", hang], { encoding: "utf8" });
    if (chup.status !== 0 || !existsSync(hang)) {
      loi.push(`${clip.id}: không trích được ảnh (${chup.error?.message ?? chup.stderr?.trim() ?? ""})`);
      continue;
    }
    canh.get(clip._canh).push({ file: hang, label: `${clip._canh} · ${clip.id} · ${cheDoCua(clips, viTri)}` });
  }

  for (const [id, hang] of canh) {
    const bang = path.join(thuMuc, `${id}.png`);
    rmSync(bang, { force: true });
    if (!hang.length) continue;
    ghepAnh(hang, bang, 1, [rong * 4, cao]);
    if (existsSync(bang)) anh.push(bang);
    else loi.push(`${id}: không ghép được bảng soát`);
  }

  for (const lyDo of loi) console.log(`  ⚠ Ảnh soát ${tap}/${ban}: ${lyDo}`);
  if (anh.length) console.log(`Ảnh soát ${tap}/${ban}: ${rel(thuMuc)} (${anh.length} cảnh; mỗi clip: đầu · 1/3 · 2/3 · cuối)`);
  return { anh, loi };
};
