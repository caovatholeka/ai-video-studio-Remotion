// DỮ LIỆU MỘT ĐỀ TÀI VIDEO AI (skill video-ai)
//   du-an-ai/<de-tai>/de-tai.json          đề tài, phong cách chung, SỐ TẬP quyết định trước, mỗi tập bao nhiêu short
//   du-an-ai/<de-tai>/nhan-vat.json        hồ sơ nhân vật (mô tả cố định) + ảnh tham chiếu + người dùng duyệt
//   du-an-ai/<de-tai>/<tap>/kich-ban.json  các bản ("dai" 16:9, "short-1"… 9:16), mỗi bản là danh sách cảnh 10 giây
//   du-an-ai/<de-tai>/<tap>/nhat-ky.json   mọi lần gọi Muse (lời đã gửi, từ chối, viết lại)
//   public/ai/<de-tai>/nhan-vat/<id>.png, public/ai/<de-tai>/<tap>/<ban>/<canh>.mp4   ảnh + clip (Remotion đọc được)
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { ROOT } from "../paths.mjs";

export const duAnDir = (slug) => path.join(ROOT, "du-an-ai", slug);
export const pubDir = (slug, ...sub) => {
  const d = path.join(ROOT, "public/ai", slug, ...sub);
  mkdirSync(d, { recursive: true });
  return d;
};
export const doc = (p, macDinh) => (existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : macDinh);
export const ghi = (p, v) => (mkdirSync(path.dirname(p), { recursive: true }), writeFileSync(p, JSON.stringify(v, null, 2) + "\n", "utf8"));

export const loadDeTai = (slug) => {
  const d = duAnDir(slug);
  if (!existsSync(path.join(d, "de-tai.json"))) throw new Error(`Chưa có du-an-ai/${slug}/de-tai.json (bàn sáng tạo viết file này — skill video-ai B0)`);
  return { dir: d, deTai: doc(path.join(d, "de-tai.json")), nv: doc(path.join(d, "nhan-vat.json"), { nhanVat: {} }) };
};
export const khungCua = (ban) => (ban === "dai" ? "16:9" : "9:16");

// KỊCH BẢN theo CẢNH KỂ CHUYỆN: bản → cảnh (một đoạn thuyết minh liền mạch) → clip 10 giây (agent tự quyết số clip mỗi cảnh)
//   { "id", "loai": "mo-dau" | "noi-dung" | "ket", "ten", "loi": "<đoạn văn kể>", "clip": [ { "id", "mota", "nhanVat", "giaoTranh"?, "cat"?, "cheDo"?, "khungDau"? } ] }
// Kịch bản kiểu cũ (mỗi cảnh = 1 clip, có "mota", không có "clip") vẫn đọc được: coi như cảnh có một clip.
export const canhCua = (ban) => (ban.canh ?? []).map((c) => (Array.isArray(c.clip) ? c : { ...c, clip: [c] }));
// danh sách phẳng mọi clip của bản, theo thứ tự; _goc = object clip thật trong kich-ban.json (để ghi kết quả vào)
export const clipsCua = (ban) => canhCua(ban).flatMap((c) => c.clip.map((x, k) => ({ ...x, _canh: c.id, _k: k, _goc: x })));

// Clip có nối tiếp clip trước không (khung cuối clip trước → khung đầu clip này):
//   - "noi": true / false trên từng clip (từ clip thứ 2 của cảnh): agent quyết theo điều lời đang kể — cổng bắt ghi rõ
//   - không ghi (kịch bản cũ): clip sau trong cùng cảnh nối liền, "cat": true thì cắt
//   - "noiTiep": true ép nối; cùng "doan" với clip trước cũng nối (kịch bản kiểu cũ)
export const noiTiep = (list, i) => {
  if (i === 0) return false;
  const a = list[i], b = list[i - 1];
  if (a.noi === true || a.noiTiep === true) return true; // agent quyết theo lời: hình chảy liền từ khung cuối clip trước
  if (a.noi === false || a.cat) return false; // cắt sang góc / chỗ khác
  if (a.doan && a.doan === b.doan) return true;
  return a._k > 0 && a._canh === b._canh;
};

// CHẾ ĐỘ ẢNH của một clip (muse2api: 1 ảnh không ghi chú = KHUNG ĐẦU; thẻ [Character Reference] = chỉ tham chiếu;
// nhiều ảnh ghi [图1] [图2]… = mỗi ảnh một vai theo lời dặn):
//   "khung-dau"            chỉ khung đầu (khung cuối clip trước, hoặc ảnh "khungDau" tự chọn) — clip nối tiếp không có nhân vật
//   "tham-chieu"           chỉ ảnh nhân vật làm mẫu ngoại hình, Muse tự dựng khung mở đầu mới — clip mới có nhân vật
//   "khung-dau+tham-chieu" ảnh 1 = khung đầu, ảnh 2.. = mẫu ngoại hình nhân vật — clip nối tiếp có nhân vật
//   "khong"                không gửi ảnh — cảnh toàn, cảnh vật không có nhân vật
export const CHE_DO = ["khung-dau", "tham-chieu", "khung-dau+tham-chieu", "khong"];
export const cheDoCua = (list, i) => {
  const c = list[i];
  if (c.cheDo) return c.cheDo;
  const dau = noiTiep(list, i) || !!c.khungDau;
  const ai = (c.nhanVat ?? []).length > 0;
  return dau ? (ai ? "khung-dau+tham-chieu" : "khung-dau") : ai ? "tham-chieu" : "khong";
};
// tên một ảnh tham chiếu trong lời dặn: nhóm (lính, dân) = mẫu ĐỒNG PHỤC, không quyết định số người
// "loai": "vat" (tàu, máy, đồ vật, ngôi sao) | "canh" (bối cảnh / tấm nền tham chiếu, vd hố đen nhìn từ một khoảng cách) — không phải người
export const laVatCanh = (n) => n?.loai === "vat" || n?.loai === "canh";
export const tenAnh = (n) => laVatCanh(n) ? `${n.tenEn ?? n.ten} (${n.loai === "canh" ? "environment" : "object"} reference, not a person: match its exact shape, materials, colours, proportions and lighting)` : (n.nhom ? `the uniform and look of ${n.tenEn ?? n.ten} (worn by MANY people in the shot; the image does not limit how many appear)` : n.tenEn ?? n.ten);
// câu dặn đặt TRƯỚC lời mô tả clip; tenNv = tên các ảnh tham chiếu theo thứ tự gửi
export const danVaiAnh = (cheDo, tenNv) => {
  // mọi ảnh tham chiếu là vật / bối cảnh (tenAnh ghi "not a person") → dặn giữ hình dáng, chất liệu, màu thay vì mặt và trang phục
  const vat = tenNv.length > 0 && tenNv.every((t) => /not a person/.test(t));
  if (vat && cheDo === "tham-chieu") return `[Character Reference] The attached image${tenNv.length > 1 ? "s are" : " is"} appearance reference only (${tenNv.map((t, k) => `image ${k + 1} = ${t}`).join(", ")}): keep shape, materials, colours and proportions identical, but compose a brand-new opening frame from the shot description below.`;
  if (vat && cheDo === "khung-dau+tham-chieu") return `[图1] is the STARTING FIRST FRAME: begin exactly on it and continue the motion. ${tenNv.map((t, k) => `[图${k + 2}] is the appearance reference for ${t}`).join("; ")} — keep shapes, materials and colours identical, do NOT use these reference images as frames.`;
  if (cheDo === "khung-dau") return "[图1] is the STARTING FIRST FRAME: begin the video exactly on this image and continue the motion naturally from it.";
  if (cheDo === "tham-chieu") return `[Character Reference] The attached image${tenNv.length > 1 ? "s are" : " is"} appearance reference only (${tenNv.map((t, k) => `image ${k + 1} = ${t}`).join(", ")}): keep face, hair and costume identical, but compose a brand-new opening frame from the shot description below.`;
  if (cheDo === "khung-dau+tham-chieu") return `[图1] is the STARTING FIRST FRAME: begin exactly on it and continue the motion. ${tenNv.map((t, k) => `[图${k + 2}] is the appearance reference for ${t}`).join("; ")} — keep faces and costumes identical, do NOT use these reference images as frames.`;
  return "";
};

// Ảnh tham chiếu: nhân vật = một người toàn thân; NHÓM (lính một phe, dân làng) = cả tiểu đội mặc cùng đồng phục,
// để Muse hiểu đây là đồng phục của nhiều người (ảnh một người tiêu biểu làm Muse chỉ vẽ đúng một người).
export const promptNhanVat = (deTai, id, n) =>
  [
    n.loai === "canh"
      ? "Environment reference plate, widescreen 16:9, one single continuous view exactly as described below, sharp detail, physically plausible lighting."
      : n.loai === "vat"
      ? "Object reference sheet, one single object shown whole, front three-quarter view, centred, plain deep black background, even soft key light from one side, sharp detail."
      : n.nhom
      ? "Group uniform reference sheet: a squad of FIVE people of this group standing in a loose row, all wearing the identical outfit described below, different faces, builds and poses, full body, neutral plain light background, even soft lighting, sharp detail."
      : "Character reference sheet, one single character, full body standing, front three-quarter view, neutral plain light background, even soft lighting, sharp detail.",
    `${n.moTa}`,
    `Visual style: ${deTai.phongCach}.`,
    n.nhom || laVatCanh(n) ? "No text, no watermark, no people." : "No text, no watermark, no other people.",
  ].join(" ");

// Lời mô tả một clip 10 giây: việc trong clip + mô tả cố định của từng nhân vật/nhóm có mặt + bối cảnh + phong cách + khổ hình.
export const promptCanh = (deTai, nv, canh, khung) => {
  const ai = (canh.nhanVat ?? []).map((id) => nv.nhanVat[id]).filter(Boolean);
  return [
    `${canh.mota}`,
    ai.length
      ? `${ai.every(laVatCanh) ? "Reference subjects" : "Characters"} (keep exactly the same look as the reference images): ${ai
          .map((n) => (n.nhom ? `${n.tenEn ?? n.ten}: MANY people (several clearly visible, more behind them), every one dressed like this: ${n.moTa}` : `${n.tenEn ?? n.ten}: ${n.moTa}`))
          .join(" | ")}.`
      : "",
    `Setting and era: ${deTai.boiCanh}.`,
    `Visual style: ${deTai.phongCach}.`,
    khung === "9:16" ? "Vertical 9:16 framing, subject centered, important action in the middle of the frame." : "Widescreen 16:9 cinematic framing.",
    "One continuous shot, natural motion, no text, no subtitles, no watermark.",
  ]
    .filter(Boolean)
    .join(" ");
};
