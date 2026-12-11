// GỌI MUSE qua muse2api chạy trên máy (dây chuyền VIDEO AI — skill video-ai). Một tài khoản, gọi lần lượt.
//   MUSE_URL (mặc định http://127.0.0.1:18612), MUSE2API_KEY (khoá quản trị của muse2api; đặt trong biến môi trường, không ghi vào repo)
// taoCoThuLai(): tạo ảnh/video, thất bại thì tự làm lại tối đa 5 lần:
//   - Muse từ chối → ghi lý do để agent sửa lời mô tả trước khi chạy lại
//   - lỗi mạng / hết giờ / trang Muse chậm → chờ rồi gửi lại nguyên lời
//   - lỗi đăng nhập (401, phiên hết hạn) → dừng ngay: người dùng đăng nhập lại Muse rồi chạy tiếp
// Mọi lần thử ghi vào nhật ký (lời đã gửi, lỗi, câu Muse trả lời) để xem lại.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { ROOT } from "../paths.mjs";

// .env.muse ở gốc repo chứa khoá; địa chỉ khác chỉ dùng khi đặt MUSE_URL trong môi trường.
const CFG_FILE = path.join(ROOT, ".env.muse");
const CFG = existsSync(CFG_FILE)
  ? Object.fromEntries(
      readFileSync(CFG_FILE, "utf8")
        .split(/\r?\n/)
        .filter((l) => /^\w+=/.test(l))
        .map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1).trim()]),
    )
  : {};

export const MUSE_URL = (process.env.MUSE_URL || "http://127.0.0.1:18612").replace(/\/$/, "");
const KEY = process.env.MUSE2API_KEY || CFG.MUSE2API_KEY || "";
export const LAN_MAX = 5;

const head = () => ({ "Content-Type": "application/json", ...(KEY ? { Authorization: `Bearer ${KEY}` } : {}) });
const ngu = (ms) => new Promise((r) => setTimeout(r, ms));

export class LoiDangNhap extends Error {}
const goi = async (p, body) => {
  const r = await fetch(MUSE_URL + p, body ? { method: "POST", headers: head(), body: JSON.stringify(body) } : { headers: head() });
  const t = await r.text();
  let j;
  try {
    j = JSON.parse(t);
  } catch {
    j = { raw: t };
  }
  if (r.status === 401 || /MuseAuthError|会话|Cookie 失效|登录/.test(j.detail ?? "")) throw new LoiDangNhap(`Muse cần đăng nhập lại (${r.status}): ${j.detail ?? t.slice(0, 200)}`);
  if (!r.ok) throw new Error(`${r.status} ${typeof j.detail === "string" ? j.detail : t.slice(0, 300)}`);
  return j;
};

export const kiemMuse = async () => {
  const r = await fetch(MUSE_URL + "/healthz").catch((e) => ({ ok: false, statusText: e.message }));
  if (!r.ok) throw new Error(`Không gọi được muse2api ở ${MUSE_URL} (${r.statusText ?? r.status}) — bật muse2api trước`);
};

export const taiVe = async (url, file) => {
  const full = /^https?:/.test(url) ? url : MUSE_URL + url;
  const r = await fetch(full, { headers: head() });
  if (!r.ok) throw new Error(`tải ${full} lỗi ${r.status}`);
  writeFileSync(file, Buffer.from(await r.arrayBuffer()));
  return file;
};

export const anhBase64 = (file) => `data:image/${path.extname(file).slice(1).replace("jpg", "jpeg")};base64,${readFileSync(file).toString("base64")}`;

// Muse chỉ trả về chữ = từ chối (muse2api: MuseModelRefusalError "模型未生成媒体，仅返回文本: …")
export const laTuChoi = (msg = "") => /仅返回文本|未生成媒体|refus|MuseModelRefusal|policy|cannot help|can't help|không thể/i.test(msg);
export const cauMuse = (msg = "") => (msg.split(/仅返回文本[:：]\s*/)[1] ?? msg).slice(0, 1500);

// ── một lần tạo ──
export const taoAnh = async ({ prompt, refs = [], aspect = "3:4" }) => {
  const j = await goi("/v1/images/generations", { model: "muse-image", prompt, aspect_ratio: aspect, images: refs.length ? refs : undefined, timeout: 600 });
  const url = j.data?.[0]?.url;
  if (!url) throw new Error("Muse không trả ảnh: " + JSON.stringify(j).slice(0, 300));
  return url;
};
export const taoVideo = async ({ prompt, refs = [], aspect = "16:9", giay = 10, cho = 20 * 60 }) => {
  const t = await goi("/v1/videos", { model: "muse-video", prompt, aspect_ratio: aspect, duration: giay, images: refs.length ? refs : undefined });
  const id = t.id ?? t.task_id;
  const t0 = Date.now();
  for (;;) {
    await ngu(6000);
    const s = await goi(`/v1/videos/${id}`);
    if (s.status === "completed") return s.url ?? s.video?.url ?? s.result?.url;
    if (s.status === "failed") throw new Error(s.error || "Muse báo thất bại");
    if ((Date.now() - t0) / 1000 > cho) throw new Error(`hết giờ chờ (${cho}s), tác vụ ${id} vẫn ${s.status}`);
  }
};

// ── tạo có thử lại ──
// lam: (prompt) => Promise<url>; nhatKy: mảng để ghi từng lần thử
export const taoCoThuLai = async (prompt, lam, nhatKy = [], { lanMax = LAN_MAX, ten = "" } = {}) => {
  for (let lan = 1; lan <= lanMax; lan++) {
    const t0 = Date.now();
    try {
      const url = await lam(prompt);
      nhatKy.push({ lan, prompt, ketQua: "dat", giay: Math.round((Date.now() - t0) / 1000) });
      return { url, prompt };
    } catch (e) {
      if (e instanceof LoiDangNhap) throw e;
      const msg = String(e.message ?? e);
      const tuChoi = laTuChoi(msg);
      nhatKy.push({ lan, prompt, ketQua: tuChoi ? "tu-choi" : "loi", loi: msg.slice(0, 600), ...(tuChoi ? { muse: cauMuse(msg) } : {}) });
      console.log(`    ✖ ${ten} lần ${lan}/${lanMax}: ${tuChoi ? "Muse từ chối" : "lỗi"} — ${msg.slice(0, 160)}`);
      if (tuChoi || lan === lanMax) break;
      await ngu(15000 * lan);
    }
  }
  return null;
};

