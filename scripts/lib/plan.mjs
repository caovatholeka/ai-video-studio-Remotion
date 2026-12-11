// ĐỌC phan-canh.json, GỘP KHUNG THEO CHƯƠNG (skill day-chuyen): mỗi đạo diễn chương ghi file riêng
//   src/videos/<slug>/khung/<chương>.json  = { "chuong": "<phase>", "khung": [ … ] }
// để nhiều người làm song song mà không ghi đè nhau. Có thư mục khung/ thì "khung" trong phan-canh.json
// do máy viết lại (gộp, xếp theo thứ tự cảnh rồi thời gian) — đừng sửa tay ở đó.
// kiem-phan-canh, anh-khung và render đều gọi loadPlan trước, nên phan-canh.json luôn khớp các file chương.
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { ROOT } from "../paths.mjs";

export const videoDir = (slug) => path.join(ROOT, "src/videos", slug);
export const readJson = (p) => JSON.parse(readFileSync(p, "utf8"));
export const loadKichban = (slug) => readJson(path.join(videoDir(slug), "kichban.json"));

// DẤU VÂN TAY PHẦN HÌNH của một khung (bỏ sfx, lyDo, coY, anhAt): anh-khung ghi lại lúc chụp, cổng soat-khung so lại.
// Thêm tiếng động (vai âm thanh) không làm ảnh đã soát thành "cũ"; đổi bất cứ thứ gì nhìn thấy được thì phải chụp + soát lại.
export const vanTay = (plan, kh) => {
  const { sfx, lyDo, coY, anhAt, ...hinh } = kh;
  return createHash("sha1").update(JSON.stringify([hinh, plan.nhanVat, plan.diaDiem])).digest("hex").slice(0, 12);
};

// Trả { plan, planPath, chuong: [{ file, chuong, khung }], loi: [] }
export const loadPlan = (slug, { file = "phan-canh.json", write = true } = {}) => {
  const dir = videoDir(slug);
  const planPath = path.join(dir, file);
  if (!existsSync(planPath)) throw new Error(`Chưa có ${path.relative(ROOT, planPath)} — vai đạo diễn tổng viết file này (skill doi-ngu / day-chuyen)`);
  const plan = readJson(planPath);
  const kDir = path.join(dir, "khung");
  const loi = [];
  const chuong = [];
  if (file !== "phan-canh.json" || !existsSync(kDir)) return { plan, planPath, chuong, loi };
  const k = loadKichban(slug);
  const phaseOf = Object.fromEntries(k.scenes.map((s) => [s.id, s.phase]));
  const order = Object.fromEntries(k.scenes.map((s, i) => [s.id, i]));
  for (const f of readdirSync(kDir).filter((x) => x.endsWith(".json")).sort()) {
    let data;
    try {
      data = readJson(path.join(kDir, f));
    } catch (e) {
      loi.push(`khung/${f}: JSON hỏng (${e.message})`);
      continue;
    }
    const list = Array.isArray(data) ? data : data.khung ?? [];
    const ten = Array.isArray(data) ? f.replace(/\.json$/, "") : data.chuong ?? f.replace(/\.json$/, "");
    for (const kh of list) {
      if (!(kh.canh in phaseOf)) loi.push(`khung/${f} ${kh.id}: cảnh "${kh.canh}" không có trong kichban.json`);
      else if (phaseOf[kh.canh] !== ten) loi.push(`khung/${f} ${kh.id}: cảnh "${kh.canh}" thuộc chương "${phaseOf[kh.canh]}", không phải "${ten}" — mỗi đạo diễn chỉ làm chương mình`);
    }
    chuong.push({ file: f, chuong: ten, khung: list });
  }
  const merged = chuong.flatMap((c) => c.khung).sort((a, b) => (order[a.canh] ?? 1e9) - (order[b.canh] ?? 1e9) || a.tu - b.tu);
  if (JSON.stringify(merged) !== JSON.stringify(plan.khung ?? [])) {
    plan.khung = merged;
    if (write) writeFileSync(planPath, JSON.stringify(plan, null, 2) + "\n", "utf8");
  }
  return { plan, planPath, chuong, loi };
};
