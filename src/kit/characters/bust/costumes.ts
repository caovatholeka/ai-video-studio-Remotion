// TỦ ĐỒ nhân vật bán thân. Mỗi trang phục = dữ liệu, ghép từ các mảnh vẽ trong Bust.tsx.
// Thêm nhân vật mới: copy 1 mục gần giống, đổi màu / mảnh / mũ, gắn tags thể loại.
import type { AccessoryType, FaceType, FacialHairType, HairType } from "react-peeps";
import type { HeadgearId } from "../headgear";
import type { FaceFeatureId } from "../features";

export type CollarStyle = "cross" | "v" | "round" | "mandarin" | "suit" | "shirt" | "yem" | "none";
export type EmblemKind =
  | "mirror" // hộ tâm kính (giáp tướng)
  | "square" // bổ tử (áo quan)
  | "dragon" // rồng tròn (long bào)
  | "tabard" // áo choàng hiệp sĩ chữ thập
  | "star" // sao cảnh sát trưởng
  | "badge" // phù hiệu khiên
  | "buttons" // hàng cúc giữa
  | "doubleButtons" // hai hàng cúc (đầu bếp, quân phục)
  | "panel" // bảng điều khiển ngực (phi hành gia)
  | "pocketPens" // túi áo + bút (bác sĩ, nhà khoa học)
  | "lamellar" // giáp phiến ngang (samurai)
  | "patches" // miếng vá (nông dân, ăn mày, xác sống)
  | "jewel" // viên ngọc cổ áo
  | "necklace" // chuỗi hạt
  | "neon"; // viền neon (cyberpunk)

export interface CostumeDef {
  label: string;
  tags: string[];
  torso: string;
  sleeve?: string;
  cape?: string;
  capeLining?: string;
  capeHighCollar?: boolean;
  armor?: { fill: string; trim: string };
  pauldrons?: { fill: string; trim: string };
  collar?: { style: CollarStyle; inner?: string; band?: string; tie?: string };
  emblems?: Array<{ kind: EmblemKind; fill?: string; trim?: string }>;
  belt?: { fill: string; buckle?: string; tails?: boolean };
  strap?: string;
  scarf?: string;
  backProp?: "sword" | "spear";
  headgear?: HeadgearId;
  headgearColor?: string;
  headgearAccent?: string;
  hair?: HairType;
  facialHair?: FacialHairType;
  face?: FaceType;
  accessory?: AccessoryType;
  features?: FaceFeatureId[]; // Đặc điểm nhận dạng khuôn mặt (ria mép bàn chải, sẹo, kính tròn, râu dài, nốt ruồi, tẩu...)
  skin?: string;
  special?: "ghost";
  // Chỉ dùng cho nhân vật TOÀN THÂN (Puppet): quần, giày, váy/áo dài.
  body?: { pants?: string; shoes?: string; skirt?: "knee" | "ankle"; skirtColor?: string };
}

const VN_TAGS = ["lich-su", "viet-co"];

export const COSTUMES = {
  // ───────── Tiền sử & Sơ sử Việt Nam (Đồ đá, Hòa Bình, Bắc Sơn, Đông Sơn, Sa Huỳnh) ─────────
  tienSuNam: {
    label: "Người đồ đá nam", tags: ["tien-su", "do-da", "lich-su", "viet-co"],
    torso: "#a36843", skin: "#a36843",
    collar: { style: "none" }, emblems: [{ kind: "necklace", fill: "#e5e7eb", trim: "#4b5563" }],
    belt: { fill: "#543821", tails: true },
    hair: "Long", facialHair: "None", face: "Serious",
    headgear: "tienSuHeadband", headgearColor: "#543821", headgearAccent: "#d97706",
    body: { pants: "#543821", shoes: "#a36843", skirt: "knee", skirtColor: "#6b4423" },
  },
  tienSuNu: {
    label: "Người đồ đá nữ", tags: ["tien-su", "do-da", "lich-su", "viet-co"],
    torso: "#8c5c35", skin: "#b27752",
    collar: { style: "yem", inner: "#b27752" }, emblems: [{ kind: "necklace", fill: "#f3f4f6", trim: "#374151" }],
    belt: { fill: "#4a2e1b", tails: true },
    hair: "Bun", facialHair: "None", face: "Calm",
    headgear: "tienSuHeadband", headgearColor: "#4a2e1b", headgearAccent: "#f59e0b",
    body: { pants: "#8c5c35", shoes: "#b27752", skirt: "knee", skirtColor: "#784b28" },
  },
  tienSuTreEm: {
    label: "Trẻ em đồ đá", tags: ["tien-su", "do-da", "lich-su", "viet-co"],
    torso: "#a8714c", skin: "#a8714c",
    collar: { style: "none" },
    belt: { fill: "#603b1e" },
    hair: "ShortCurly", facialHair: "None", face: "Smile",
    body: { pants: "#603b1e", shoes: "#a8714c" },
  },
  dongSonNam: {
    label: "Nam Lạc Việt Đông Sơn", tags: ["tien-su", "dong-son", "lich-su", "viet-co"],
    torso: "#334155", skin: "#b87c53",
    collar: { style: "v", inner: "#b87c53", band: "#92400e" }, emblems: [{ kind: "panel", fill: "#92400e", trim: "#d97706" }],
    belt: { fill: "#78350f", tails: true },
    headgear: "tienSuHeadband", headgearColor: "#92400e", headgearAccent: "#fbbf24",
    hair: "BunFancy", facialHair: "None", face: "Driven",
    body: { pants: "#334155", shoes: "#b87c53", skirt: "knee", skirtColor: "#78350f" },
  },
  dongSonNu: {
    label: "Nữ Lạc Việt Đông Sơn", tags: ["tien-su", "dong-son", "lich-su", "viet-co"],
    torso: "#854d0e", skin: "#be845b",
    collar: { style: "round", inner: "#be845b", band: "#d97706" }, emblems: [{ kind: "necklace", fill: "#f59e0b", trim: "#78350f" }],
    belt: { fill: "#78350f", tails: true },
    headgear: "tienSuHeadband", headgearColor: "#b45309", headgearAccent: "#fde68a",
    hair: "BunCurly", facialHair: "None", face: "SmileNM",
    body: { pants: "#854d0e", shoes: "#be845b", skirt: "ankle", skirtColor: "#92400e" },
  },
  dongSonThuLinh: {
    label: "Thủ lĩnh Đông Sơn", tags: ["tien-su", "dong-son", "lich-su", "viet-co"],
    torso: "#4c1d95", skin: "#b87c53", armor: { fill: "#b45309", trim: "#fbbf24" },
    collar: { style: "v", inner: "#b87c53", band: "#fbbf24" }, emblems: [{ kind: "mirror", fill: "#fbbf24", trim: "#78350f" }],
    belt: { fill: "#78350f", buckle: "#fbbf24", tails: true },
    headgear: "featherCrown", headgearColor: "#d97706", headgearAccent: "#fef08a",
    hair: "BunFancy", facialHair: "Goatee", face: "Solemn",
    body: { pants: "#4c1d95", shoes: "#78350f", skirt: "knee", skirtColor: "#b45309" },
  },
  saHuynhNguDan: {
    label: "Cư dân Sa Huỳnh", tags: ["tien-su", "sa-huynh", "lich-su", "viet-co"],
    torso: "#991b1b", skin: "#a1623e",
    collar: { style: "cross", inner: "#a1623e", band: "#1e3a8a" }, emblems: [{ kind: "jewel", fill: "#10b981", trim: "#065f46" }],
    belt: { fill: "#1e293b", tails: true },
    headgear: "tienSuHeadband", headgearColor: "#1e3a8a", headgearAccent: "#10b981",
    hair: "Long", facialHair: "None", face: "Driven",
    body: { pants: "#1e293b", shoes: "#a1623e", skirt: "knee", skirtColor: "#991b1b" },
  },

  // ───────── Thời đại Hùng Vương & Nước Văn Lang (Tập 2) ─────────
  hungVuong: {
    label: "Vua Hùng", tags: ["tien-su", "hung-vuong", "van-lang", "lich-su", "viet-co"],
    torso: "#7c2d12", skin: "#b87c53",
    collar: { style: "v", inner: "#b87c53", band: "#fbbf24" },
    emblems: [{ kind: "mirror", fill: "#fbbf24", trim: "#78350f" }],
    belt: { fill: "#78350f", buckle: "#fbbf24", tails: true },
    headgear: "featherCrown", headgearColor: "#b45309", headgearAccent: "#fbbf24",
    hair: "BunFancy", facialHair: "FullMajestic", face: "Solemn",
    body: { pants: "#451a03", shoes: "#78350f", skirt: "ankle", skirtColor: "#991b1b" },
  },
  lacHau: {
    label: "Quan Lạc hầu", tags: ["tien-su", "van-lang", "lich-su", "viet-co"],
    torso: "#1e3a5f", skin: "#b87c53",
    collar: { style: "cross", inner: "#b87c53", band: "#d97706" },
    belt: { fill: "#78350f", tails: true },
    headgear: "tienSuHeadband", headgearColor: "#78350f", headgearAccent: "#fbbf24",
    hair: "Bun", facialHair: "Goatee", face: "Explaining",
    body: { pants: "#1e3a5f", shoes: "#78350f", skirt: "ankle", skirtColor: "#1e293b" },
  },
  lacTuong: {
    label: "Quan Lạc tướng", tags: ["tien-su", "van-lang", "lich-su", "viet-co"],
    torso: "#334155", skin: "#b87c53", armor: { fill: "#b45309", trim: "#fbbf24" },
    collar: { style: "v", inner: "#b87c53", band: "#fbbf24" },
    emblems: [{ kind: "panel", fill: "#92400e", trim: "#fbbf24" }],
    belt: { fill: "#1e293b", buckle: "#fbbf24", tails: true },
    headgear: "featherCrown", headgearColor: "#92400e", headgearAccent: "#fde68a",
    hair: "BunFancy", facialHair: "MoustacheThin", face: "Driven",
    body: { pants: "#334155", shoes: "#78350f", skirt: "knee", skirtColor: "#78350f" },
  },
  myNuong: {
    label: "Mỵ nương", tags: ["tien-su", "van-lang", "lich-su", "viet-co"],
    torso: "#be185d", skin: "#d4956c",
    collar: { style: "yem", inner: "#fce7f3", band: "#f43f5e" },
    emblems: [{ kind: "necklace", fill: "#10b981", trim: "#047857" }],
    belt: { fill: "#9d174d", tails: true },
    headgear: "tienSuHeadband", headgearColor: "#be185d", headgearAccent: "#fde047",
    hair: "LongBangs", facialHair: "None", face: "Smile",
    body: { pants: "#be185d", shoes: "#d4956c", skirt: "ankle", skirtColor: "#db2777" },
  },
  quanLang: {
    label: "Quan lang", tags: ["tien-su", "van-lang", "lich-su", "viet-co"],
    torso: "#9a3412", skin: "#b87c53",
    collar: { style: "v", inner: "#b87c53", band: "#d97706" },
    belt: { fill: "#78350f", tails: true },
    headgear: "tienSuHeadband", headgearColor: "#9a3412", headgearAccent: "#fbbf24",
    hair: "Short", facialHair: "None", face: "Driven",
    body: { pants: "#9a3412", shoes: "#b87c53", skirt: "knee", skirtColor: "#c2410c" },
  },
  boChinh: {
    label: "Già làng Bồ chính", tags: ["tien-su", "van-lang", "lich-su", "viet-co"],
    torso: "#6b7280", skin: "#a8714c",
    collar: { style: "cross", inner: "#f3f4f6", band: "#4b5563" },
    belt: { fill: "#374151", tails: true },
    hair: "GrayShort", facialHair: "GrayFull", face: "OldAged",
    body: { pants: "#4b5563", shoes: "#1f2937", skirt: "knee", skirtColor: "#6b7280" },
  },
  lacLongQuan: {
    label: "Lạc Long Quân", tags: ["tien-su", "truyen-thuyet", "lich-su", "viet-co"],
    torso: "#0369a1", skin: "#b87c53",
    collar: { style: "none" },
    emblems: [{ kind: "necklace", fill: "#38bdf8", trim: "#0284c7" }],
    belt: { fill: "#0c4a6e", buckle: "#38bdf8", tails: true },
    headgear: "tienSuHeadband", headgearColor: "#0284c7", headgearAccent: "#38bdf8",
    hair: "LongAfro", facialHair: "GoateeCircle", face: "Solemn",
    body: { pants: "#075985", shoes: "#b87c53", skirt: "knee", skirtColor: "#0284c7" },
  },
  auCo: {
    label: "Âu Cơ", tags: ["tien-su", "truyen-thuyet", "lich-su", "viet-co"],
    torso: "#fbcfe8", skin: "#fce7f3",
    collar: { style: "yem", inner: "#ffffff", band: "#f472b6" },
    emblems: [{ kind: "necklace", fill: "#fbbf24", trim: "#f59e0b" }],
    belt: { fill: "#ec4899", tails: true },
    headgear: "tiara", headgearColor: "#fbbf24", headgearAccent: "#f472b6",
    hair: "LongBangs", facialHair: "None", face: "Smile",
    body: { pants: "#fbcfe8", shoes: "#fce7f3", skirt: "ankle", skirtColor: "#f472b6" },
  },
  langLieu: {
    label: "Lang Liêu", tags: ["tien-su", "truyen-thuyet", "van-lang", "lich-su", "viet-co"],
    torso: "#78350f", skin: "#b87c53",
    collar: { style: "cross", inner: "#fef3c7", band: "#92400e" },
    belt: { fill: "#451a03", tails: true },
    hair: "Short", facialHair: "None", face: "Calm",
    body: { pants: "#451a03", shoes: "#78350f", skirt: "knee", skirtColor: "#78350f" },
  },
  sonTinh: {
    label: "Sơn Tinh", tags: ["tien-su", "truyen-thuyet", "lich-su", "viet-co"],
    torso: "#15803d", skin: "#b87c53",
    collar: { style: "v", inner: "#b87c53", band: "#166534" },
    belt: { fill: "#14532d", buckle: "#fbbf24", tails: true },
    headgear: "tienSuHeadband", headgearColor: "#166534", headgearAccent: "#86efac",
    hair: "BunFancy", facialHair: "Full", face: "Driven",
    body: { pants: "#14532d", shoes: "#166534", skirt: "knee", skirtColor: "#15803d" },
  },
  thuyTinh: {
    label: "Thủy Tinh", tags: ["tien-su", "truyen-thuyet", "lich-su", "viet-co"],
    torso: "#1e1b4b", skin: "#94a3b8", armor: { fill: "#1e3a8a", trim: "#38bdf8" },
    collar: { style: "v", inner: "#94a3b8", band: "#38bdf8" },
    belt: { fill: "#0f172a", buckle: "#38bdf8", tails: true },
    hair: "Long", facialHair: "MoustacheThin", face: "Angry",
    body: { pants: "#0f172a", shoes: "#1e293b", skirt: "knee", skirtColor: "#1e3a8a" },
  },

  // ───────── Khởi nghĩa Bà Triệu (Năm 248) ─────────
  baTrieu: {
    label: "Bà Triệu (Triệu Thị Trinh)", tags: [...VN_TAGS, "khoi-nghia", "chien-tranh", "ba-trieu"],
    torso: "#e6b800", cape: "#b23a2b", capeLining: "#f59e0b",
    armor: { fill: "#e6b800", trim: "#fbbf24" }, pauldrons: { fill: "#d97706", trim: "#fde047" },
    collar: { style: "cross", inner: "#fef3c7", band: "#b45309" },
    emblems: [{ kind: "jewel", fill: "#fbbf24", trim: "#b45309" }, { kind: "mirror", fill: "#f59e0b", trim: "#78350f" }],
    belt: { fill: "#78350f", buckle: "#fbbf24", tails: true },
    headgear: "hairpin", headgearColor: "#fbbf24", headgearAccent: "#e6b800",
    hair: "BunFancy", facialHair: "None", face: "Solemn", skin: "#f3d1b5",
    backProp: "sword",
    body: { pants: "#78350f", shoes: "#d4af37", skirt: "ankle", skirtColor: "#b23a2b" },
  },
  trieuQuocDat: {
    label: "Triệu Quốc Đạt", tags: [...VN_TAGS, "khoi-nghia", "dong-son", "ba-trieu"],
    torso: "#1e293b", armor: { fill: "#5c3a21", trim: "#8c532b" }, pauldrons: { fill: "#4a2e1b", trim: "#8c532b" },
    collar: { style: "cross", inner: "#e2e8f0", band: "#334155" },
    emblems: [{ kind: "mirror", fill: "#b45309", trim: "#78350f" }],
    belt: { fill: "#3e2723", buckle: "#b45309", tails: true },
    headgear: "headband", headgearColor: "#78350f", headgearAccent: "#d97706",
    hair: "Bun", facialHair: "Goatee", face: "Driven", skin: "#b87c53",
    backProp: "sword",
    body: { pants: "#1e293b", shoes: "#3e2723", skirt: "knee", skirtColor: "#5c3a21" },
  },
  lucDan: {
    label: "Thứ sử Lục Dận", tags: ["tam-quoc", "dong-ngo", "phan-dien", "chien-tranh"],
    torso: "#18181b", cape: "#7f1d1d", capeLining: "#991b1b", capeHighCollar: true,
    armor: { fill: "#27272a", trim: "#991b1b" }, pauldrons: { fill: "#18181b", trim: "#991b1b" },
    collar: { style: "mandarin", inner: "#e4e4e7", band: "#991b1b" },
    emblems: [{ kind: "square", fill: "#7f1d1d", trim: "#d9a43c" }],
    belt: { fill: "#09090b", buckle: "#d9a43c", tails: true },
    headgear: "muCanhChuon", headgearColor: "#18181b", headgearAccent: "#b91c1c",
    hair: "Short", facialHair: "GoateeCircle", face: "Suspicious", skin: "#e2e8f0",
    body: { pants: "#18181b", shoes: "#09090b", skirt: "ankle", skirtColor: "#7f1d1d" },
  },
  nghiaQuan: {
    label: "Nghĩa quân Cửu Chân", tags: [...VN_TAGS, "khoi-nghia", "ba-trieu"],
    torso: "#1e3a5f", sleeve: "#1e3a5f",
    collar: { style: "v", inner: "#b87c53", band: "#0f172a" },
    belt: { fill: "#dc2626", tails: true },
    headgear: "headband", headgearColor: "#b91c1c", headgearAccent: "#ef4444",
    hair: "Short", facialHair: "None", face: "Driven", skin: "#b87c53",
    backProp: "spear",
    body: { pants: "#0f172a", shoes: "#543821", skirt: "knee", skirtColor: "#1e3a5f" },
  },
  linhDongNgo: {
    label: "Quân lính Đông Ngô", tags: ["tam-quoc", "dong-ngo", "chien-tranh"],
    torso: "#881337", armor: { fill: "#3f3f46", trim: "#9f1239" },
    collar: { style: "cross", inner: "#d4d4d8", band: "#9f1239" },
    belt: { fill: "#1c1917", buckle: "#a1a1aa", tails: true },
    headgear: "helmetSpike", headgearColor: "#52525b", headgearAccent: "#9f1239",
    hair: "Short", facialHair: "MoustacheThin", face: "Angry", skin: "#e5e7eb",
    backProp: "spear",
    body: { pants: "#1c1917", shoes: "#27272a", skirt: "knee", skirtColor: "#881337" },
  },

  // ───────── Lịch sử Việt Nam / cổ trang Á Đông ─────────
  // ───────── Thế kỷ 6: Vạn Xuân và các đạo quân phương Bắc ─────────
  lyNamDe: {
    label: "Lý Nam Đế thế kỷ 6", tags: ["lich-su", "bac-thuoc", "van-xuan", "the-ky-6"],
    torso: "#7f2930", sleeve: "#5b2025", cape: "#9f3d35", capeLining: "#f0c46b",
    armor: { fill: "#65452d", trim: "#d9a43c" }, pauldrons: { fill: "#8f6332", trim: "#f0c46b" },
    collar: { style: "cross", inner: "#f3e8cf", band: "#d9a43c" },
    emblems: [{ kind: "mirror", fill: "#d9a43c", trim: "#5b2025" }],
    belt: { fill: "#34241b", buckle: "#d9a43c", tails: true },
    headgear: "hairpin", headgearColor: "#d9a43c", headgearAccent: "#7f2930",
    hair: "BunFancy", facialHair: "Goatee", face: "Solemn", skin: "#b87c53", backProp: "sword",
    body: { pants: "#34241b", shoes: "#4b2e1e", skirt: "knee", skirtColor: "#7f2930" },
  },
  trieuQuangPhuc: {
    label: "Triệu Quang Phục thế kỷ 6", tags: ["lich-su", "bac-thuoc", "van-xuan", "the-ky-6"],
    torso: "#245953", sleeve: "#193d39", cape: "#2f7567", capeLining: "#c6a35a",
    armor: { fill: "#3d5a40", trim: "#d8b24a" }, pauldrons: { fill: "#466644", trim: "#f0d27a" },
    collar: { style: "cross", inner: "#efe2c4", band: "#c6a35a" },
    emblems: [{ kind: "mirror", fill: "#c6a35a", trim: "#23463f" }],
    belt: { fill: "#2b2118", buckle: "#d8b24a", tails: true },
    headgear: "headband", headgearColor: "#244c44", headgearAccent: "#d8b24a",
    hair: "Bun", facialHair: "MoustacheThin", face: "Driven", skin: "#b87c53", backProp: "sword",
    body: { pants: "#263c35", shoes: "#4b2e1e", skirt: "knee", skirtColor: "#245953" },
  },
  lyPhatTu: {
    label: "Lý Phật Tử thế kỷ 6", tags: ["lich-su", "bac-thuoc", "van-xuan", "the-ky-6"],
    torso: "#5c2b29", sleeve: "#40201f", cape: "#713a31", capeLining: "#d2a04f",
    armor: { fill: "#514338", trim: "#c7a153" }, pauldrons: { fill: "#6f5235", trim: "#e0bd68" },
    collar: { style: "cross", inner: "#e8dcc7", band: "#b9803d" },
    emblems: [{ kind: "mirror", fill: "#c7a153", trim: "#5c2b29" }],
    belt: { fill: "#241b18", buckle: "#c7a153", tails: true },
    headgear: "hairpin", headgearColor: "#8b5a2b", headgearAccent: "#d2a04f",
    hair: "BunFancy", facialHair: "GoateeCircle", face: "Suspicious", skin: "#b87c53",
    body: { pants: "#2b2020", shoes: "#3d281e", skirt: "knee", skirtColor: "#5c2b29" },
  },
  vanXuanQuan: {
    label: "Quan văn Vạn Xuân", tags: ["lich-su", "bac-thuoc", "van-xuan", "the-ky-6"],
    torso: "#27475a", sleeve: "#1b3040",
    collar: { style: "cross", inner: "#f1e7d2", band: "#9e7a43" },
    emblems: [{ kind: "square", fill: "#9e7a43", trim: "#ead28d" }],
    belt: { fill: "#30251e", buckle: "#c9a65a", tails: true },
    headgear: "muCanhChuon", headgearColor: "#1e3545", headgearAccent: "#c9a65a",
    hair: "Short", facialHair: "Goatee", face: "Explaining", skin: "#b87c53",
    body: { pants: "#1f3342", shoes: "#35251b", skirt: "ankle", skirtColor: "#27475a" },
  },
  vanXuanLinh: {
    label: "Lính Vạn Xuân thế kỷ 6", tags: ["lich-su", "bac-thuoc", "van-xuan", "the-ky-6", "chien-tranh"],
    torso: "#526343", sleeve: "#3e4b35", armor: { fill: "#65734c", trim: "#c6a35a" },
    collar: { style: "cross", inner: "#e7dcc7", band: "#5d4c35" },
    belt: { fill: "#2c251d", buckle: "#c6a35a", tails: true },
    headgear: "helmetSpike", headgearColor: "#56604c", headgearAccent: "#c6a35a",
    hair: "Short", facialHair: "None", face: "Driven", skin: "#b87c53", backProp: "spear",
    body: { pants: "#354332", shoes: "#3c2a1e", skirt: "knee", skirtColor: "#526343" },
  },
  luongLinh: {
    label: "Lính Lương thế kỷ 6", tags: ["lich-su", "bac-thuoc", "nha-luong", "the-ky-6", "chien-tranh"],
    torso: "#3c4a6b", sleeve: "#293653", armor: { fill: "#3f5a7d", trim: "#a9bccf" },
    collar: { style: "cross", inner: "#e9e4d6", band: "#28364e" },
    belt: { fill: "#1d1a16", buckle: "#a9bccf", tails: true },
    headgear: "helmetSpike", headgearColor: "#4d5f79", headgearAccent: "#c7d4df",
    hair: "Short", facialHair: "MoustacheThin", face: "Suspicious", skin: "#d0a37b", backProp: "spear",
    body: { pants: "#28364e", shoes: "#1d1a16", skirt: "knee", skirtColor: "#3c4a6b" },
  },
  tuyLinh: {
    label: "Lính Tùy thế kỷ 6", tags: ["lich-su", "bac-thuoc", "nha-tuy", "the-ky-6", "chien-tranh"],
    torso: "#252b36", sleeve: "#171b24", armor: { fill: "#3b424d", trim: "#c8cbd0" },
    collar: { style: "cross", inner: "#e8e8e5", band: "#8f949c" },
    belt: { fill: "#111318", buckle: "#c6a35a", tails: true },
    headgear: "helmetSpike", headgearColor: "#4d535d", headgearAccent: "#d8dbe0",
    hair: "Short", facialHair: "None", face: "Driven", skin: "#c18a62", backProp: "spear",
    body: { pants: "#1c2028", shoes: "#101116", skirt: "knee", skirtColor: "#252b36" },
  },
  luongTuong: {
    label: "Tướng Lương thế kỷ 6", tags: ["lich-su", "bac-thuoc", "nha-luong", "the-ky-6", "chien-tranh"],
    torso: "#202c45", sleeve: "#141e33", cape: "#752533", capeLining: "#c7a153",
    armor: { fill: "#364c66", trim: "#d1a74a" }, pauldrons: { fill: "#c1a04f", trim: "#202c45" },
    collar: { style: "cross", inner: "#e9e4d6", band: "#d1a74a" },
    emblems: [{ kind: "mirror", fill: "#d1a74a", trim: "#202c45" }],
    belt: { fill: "#111827", buckle: "#d1a74a", tails: true },
    headgear: "helmetGeneral", headgearColor: "#4b5e78", headgearAccent: "#d1a74a",
    hair: "Short", facialHair: "Imperial", face: "Contempt", skin: "#d0a37b", backProp: "sword",
    body: { pants: "#202c45", shoes: "#111827", skirt: "ankle", skirtColor: "#752533" },
  },
  tuyTuong: {
    label: "Tướng Tùy thế kỷ 6", tags: ["lich-su", "bac-thuoc", "nha-tuy", "the-ky-6", "chien-tranh"],
    torso: "#2d303c", sleeve: "#1d202a", cape: "#111827", capeLining: "#77613d",
    armor: { fill: "#51525d", trim: "#c6a35a" }, pauldrons: { fill: "#676976", trim: "#e0c477" },
    collar: { style: "cross", inner: "#e8e8e5", band: "#c6a35a" },
    emblems: [{ kind: "mirror", fill: "#c6a35a", trim: "#2d303c" }],
    belt: { fill: "#15161c", buckle: "#c6a35a", tails: true },
    headgear: "helmetGeneral", headgearColor: "#5e606a", headgearAccent: "#c6a35a",
    hair: "Short", facialHair: "Imperial", face: "Contempt", skin: "#d0a37b", backProp: "sword",
    body: { pants: "#242630", shoes: "#101116", skirt: "ankle", skirtColor: "#2d303c" },
  },
  vnTuong: {
    label: "Tướng Việt", tags: [...VN_TAGS, "chien-tranh"],
    torso: "#7d2419", cape: "#b23a2b", armor: { fill: "#5e3a24", trim: "#d9a43c" }, pauldrons: { fill: "#b8862f", trim: "#d9a43c" },
    collar: { style: "cross", inner: "#f4ead3", band: "#d9a43c" }, emblems: [{ kind: "mirror", fill: "#d9a43c" }],
    belt: { fill: "#1d1a16", buckle: "#d9a43c" }, headgear: "hairpin", hair: "Bun", facialHair: "FullMajestic", face: "Serious",
  },
  vnLinh: {
    label: "Lính Việt", tags: [...VN_TAGS, "chien-tranh"],
    torso: "#8a5a35", strap: "#c9a86a", collar: { style: "cross", inner: "#f1e6cc", band: "#efe3c6" },
    belt: { fill: "#b23a2b", tails: true }, headgear: "helmetDome", hair: "Short", face: "Driven",
  },
  vnNongDan: {
    label: "Nông dân Việt", tags: [...VN_TAGS, "co-tich", "doi-thuong"],
    torso: "#7a5534", collar: { style: "cross", inner: "#e9dcc0", band: "#6a4a2c" }, emblems: [{ kind: "patches", fill: "#5f412a" }],
    belt: { fill: "#c9a86a", tails: true }, headgear: "nonLa", hair: "Short", face: "Calm",
    body: { pants: "#3a2a1c" },
  },
  vnNuTuThan: {
    label: "Phụ nữ áo tứ thân", tags: [...VN_TAGS, "co-tich"],
    torso: "#6b4a2f", collar: { style: "yem", inner: "#c0392b", band: "#4e3420" },
    belt: { fill: "#3f7f74", tails: true }, headgear: "khanMoQua", hair: "Long", facialHair: "None", face: "Calm",
    body: { skirt: "ankle", skirtColor: "#2a211c" },
  },
  vnQuan: {
    label: "Quan lại", tags: [...VN_TAGS, "cung-dinh"],
    torso: "#24497a", collar: { style: "cross", inner: "#f4ead3", band: "#1b365c" }, emblems: [{ kind: "square", fill: "#d9a43c", trim: "#b23a2b" }],
    belt: { fill: "#3f7f74", buckle: "#d9a43c" }, headgear: "muCanhChuon", hair: "Short", facialHair: "Goatee", face: "Suspicious",
    body: { skirt: "ankle" },
  },
  vnVua: {
    label: "Vua", tags: [...VN_TAGS, "cung-dinh"],
    torso: "#e0b030", collar: { style: "cross", inner: "#fff7e0", band: "#b23a2b" }, emblems: [{ kind: "dragon", fill: "#b23a2b", trim: "#f5d36b" }],
    belt: { fill: "#b23a2b", buckle: "#3f7f74" }, headgear: "crownEast", hair: "Short", facialHair: "Full", face: "Serious",
    body: { skirt: "ankle" },
  },
  vnThayDo: {
    label: "Thầy đồ / ông lão", tags: [...VN_TAGS, "co-tich"],
    torso: "#e9e1cf", collar: { style: "cross", inner: "#ffffff", band: "#2b2b2b" },
    belt: { fill: "#2b2b2b", tails: true }, headgear: "khanXep", hair: "GrayShort", facialHair: "GrayFull", face: "OldAged",
    body: { skirt: "ankle" },
  },
  bacLinh: {
    label: "Lính phương Bắc", tags: ["lich-su", "chien-tranh", "phan-dien"],
    torso: "#2f4a6b", armor: { fill: "#3c5a7d", trim: "#a9bccf" }, collar: { style: "cross", inner: "#e9e4d6", band: "#1f3149" },
    belt: { fill: "#1d1a16" }, headgear: "helmetSpike", hair: "Short", facialHair: "MoustacheThin", face: "Suspicious",
  },
  bacTuong: {
    label: "Tướng phương Bắc", tags: ["lich-su", "chien-tranh", "phan-dien"],
    torso: "#1f3149", cape: "#1f3149", armor: { fill: "#2c3e57", trim: "#d9a43c" }, pauldrons: { fill: "#d9a43c", trim: "#1f3149" },
    collar: { style: "cross", inner: "#e9e4d6", band: "#d9a43c" }, belt: { fill: "#d9a43c" },
    headgear: "helmetGeneral", hair: "Short", facialHair: "Imperial", face: "Contempt",
  },

  // ───────── Thời kỳ Bắc thuộc & Khởi nghĩa (Tập 3) ─────────
  trieuDa: {
    label: "Triệu Đà (Nam Việt Vũ Vương)", tags: [...VN_TAGS, "cung-dinh", "nam-viet"],
    torso: "#701a1a", sleeve: "#581313", cape: "#450a0a", capeLining: "#d4af37",
    collar: { style: "cross", inner: "#fef3c7", band: "#d4af37" },
    emblems: [{ kind: "dragon", fill: "#d4af37", trim: "#7f1d1d" }],
    belt: { fill: "#1c1917", buckle: "#10b981", tails: true },
    headgear: "hairpin", headgearColor: "#d4af37", headgearAccent: "#10b981",
    hair: "BunFancy", facialHair: "FullMajestic", face: "Solemn",
    body: { pants: "#450a0a", shoes: "#1c1917", skirt: "ankle", skirtColor: "#701a1a" },
  },
  hanVuDe: {
    label: "Hán Vũ Đế Lưu Triệt", tags: ["lich-su", "tay-han", "cung-dinh", "phan-dien"],
    torso: "#18181b", sleeve: "#09090b", cape: "#111827", capeLining: "#991b1b",
    collar: { style: "cross", inner: "#fef2f2", band: "#b91c1c" },
    emblems: [{ kind: "dragon", fill: "#fbbf24", trim: "#991b1b" }],
    belt: { fill: "#991b1b", buckle: "#fbbf24", tails: true },
    headgear: "crownEast", headgearColor: "#fbbf24", headgearAccent: "#991b1b",
    hair: "Short", facialHair: "Imperial", face: "Solemn",
    body: { pants: "#18181b", shoes: "#09090b", skirt: "ankle", skirtColor: "#18181b" },
  },
  toDinh: {
    label: "Thái thú Tô Định", tags: ["lich-su", "tay-han", "quan-lai", "phan-dien"],
    torso: "#374151", sleeve: "#1f2937", cape: "#1f2937",
    collar: { style: "cross", inner: "#f3f4f6", band: "#4b5563" },
    emblems: [{ kind: "square", fill: "#9ca3af", trim: "#4b5563" }],
    belt: { fill: "#111827", buckle: "#9ca3af", tails: true },
    headgear: "muCanhChuon", headgearColor: "#1f2937", headgearAccent: "#6b7280",
    hair: "Short", facialHair: "MoustacheThin", face: "Contempt",
    body: { pants: "#374151", shoes: "#111827", skirt: "ankle", skirtColor: "#1f2937" },
  },
  haiBaTrung: {
    label: "Nữ tướng Hai Bà Trưng", tags: [...VN_TAGS, "khoi-nghia", "nu-tuong", "chien-tranh"],
    torso: "#eab308", sleeve: "#ca8a04", cape: "#b91c1c", capeLining: "#fef08a",
    armor: { fill: "#facc15", trim: "#b91c1c" }, pauldrons: { fill: "#facc15", trim: "#b91c1c" },
    collar: { style: "cross", inner: "#fef2f2", band: "#b91c1c" },
    emblems: [{ kind: "mirror", fill: "#facc15", trim: "#b91c1c" }],
    belt: { fill: "#b91c1c", buckle: "#fef08a", tails: true },
    headgear: "headband", headgearColor: "#b91c1c", headgearAccent: "#dc2626",
    hair: "BunFancy", facialHair: "None", face: "Driven",
    body: { pants: "#854d0e", shoes: "#78350f", skirt: "knee", skirtColor: "#ca8a04" },
  },
  trungNhi: {
    label: "Nữ tướng Trưng Nhị", tags: [...VN_TAGS, "khoi-nghia", "nu-tuong", "chien-tranh"],
    torso: "#dc2626", sleeve: "#b91c1c", cape: "#991b1b", capeLining: "#e2e8f0",
    armor: { fill: "#e2e8f0", trim: "#dc2626" }, pauldrons: { fill: "#cbd5e1", trim: "#dc2626" },
    collar: { style: "cross", inner: "#f8fafc", band: "#cbd5e1" },
    emblems: [{ kind: "mirror", fill: "#e2e8f0", trim: "#dc2626" }],
    belt: { fill: "#991b1b", buckle: "#e2e8f0", tails: true },
    headgear: "headband", headgearColor: "#dc2626", headgearAccent: "#991b1b",
    hair: "BunFancy", facialHair: "None", face: "Driven",
    body: { pants: "#7f1d1d", shoes: "#450a0a", skirt: "knee", skirtColor: "#dc2626" },
  },
  thiSach: {
    label: "Lạc tướng Thi Sách", tags: [...VN_TAGS, "lac-tuong", "chu-dien", "quy-toc"],
    torso: "#1e293b", sleeve: "#0f172a", cape: "#7c2d12", capeLining: "#fef3c7",
    armor: { fill: "#b45309", trim: "#fbbf24" }, pauldrons: { fill: "#92400e", trim: "#fbbf24" },
    collar: { style: "v", inner: "#fde68a", band: "#b45309" },
    emblems: [{ kind: "mirror", fill: "#fbbf24", trim: "#78350f" }],
    belt: { fill: "#78350f", buckle: "#fbbf24", tails: true },
    headgear: "hairpin", headgearColor: "#fbbf24", headgearAccent: "#b45309",
    hair: "BunFancy", facialHair: "Goatee", face: "Solemn",
    body: { pants: "#1e293b", shoes: "#78350f", skirt: "knee", skirtColor: "#92400e" },
  },
  maVien: {
    label: "Phục Ba tướng quân Mã Viện", tags: ["lich-su", "dong-han", "tuong-linh", "phan-dien"],
    torso: "#334155", sleeve: "#1e293b", cape: "#1e293b", capeLining: "#991b1b",
    armor: { fill: "#64748b", trim: "#fbbf24" }, pauldrons: { fill: "#475569", trim: "#fbbf24" },
    collar: { style: "cross", inner: "#f1f5f9", band: "#fbbf24" },
    emblems: [{ kind: "mirror", fill: "#94a3b8", trim: "#fbbf24" }],
    belt: { fill: "#1e293b", buckle: "#fbbf24", tails: true },
    headgear: "helmetGeneral", headgearColor: "#64748b", headgearAccent: "#dc2626",
    hair: "GrayShort", facialHair: "Imperial", face: "Solemn",
    features: ["longBeard"],
    body: { pants: "#1e293b", shoes: "#0f172a", skirt: "ankle", skirtColor: "#334155" },
  },
  // ───────── Kiếm hiệp / tiên hiệp / Nhật ─────────
  kiemKhach: {
    label: "Kiếm khách", tags: ["kiem-hiep"],
    torso: "#ece6d6", collar: { style: "cross", inner: "#ffffff", band: "#3f7f74" }, belt: { fill: "#3f7f74", tails: true },
    backProp: "sword", headgear: "headband", headgearColor: "#9b1d20", hair: "MediumLong", facialHair: "None", face: "Driven",
    body: { skirt: "knee" },
  },
  nuHiep: {
    label: "Nữ hiệp", tags: ["kiem-hiep"],
    torso: "#9b1d20", collar: { style: "cross", inner: "#fff4e0", band: "#d9a43c" }, belt: { fill: "#1d1a16", buckle: "#d9a43c" },
    backProp: "sword", headgear: "hairpin", hair: "Long", facialHair: "None", face: "Serious",
    body: { skirt: "knee" },
  },
  daoSi: {
    label: "Đạo sĩ / tiên ông", tags: ["kiem-hiep", "co-tich"],
    torso: "#f4f1e8", collar: { style: "cross", inner: "#ffffff", band: "#3f7f74" }, belt: { fill: "#3f7f74", tails: true },
    headgear: "hairpin", headgearColor: "#3f7f74", hair: "GrayBun", facialHair: "GrayFull", face: "OldAged",
    body: { skirt: "ankle" },
  },
  nhaSu: {
    label: "Nhà sư", tags: ["lich-su", "co-tich", "kiem-hiep"],
    torso: "#e08a2c", strap: "#b4621a", collar: { style: "cross", inner: "#f2c27a", band: "#b4621a" }, emblems: [{ kind: "necklace", fill: "#6b3d1e" }],
    hair: "Bald", facialHair: "None", face: "Calm",
    body: { skirt: "ankle" },
  },
  samurai: {
    label: "Samurai", tags: ["lich-su", "chien-tranh", "kiem-hiep"],
    torso: "#2b2b2b", armor: { fill: "#3a3a3a", trim: "#c0392b" }, pauldrons: { fill: "#2b2b2b", trim: "#c0392b" },
    collar: { style: "cross", inner: "#f4f1e8", band: "#2b2b2b" }, emblems: [{ kind: "lamellar", fill: "#c0392b" }],
    headgear: "kabuto", hair: "Short", facialHair: "Handlebars", face: "Serious",
  },
  // ───────── Phương Tây / giả tưởng ─────────
  vuaTay: {
    label: "Vua châu Âu", tags: ["gia-tuong", "co-tich"],
    torso: "#7a1f2b", cape: "#b23a2b", capeLining: "#f7f3ea", collar: { style: "round", inner: "#d9a43c" },
    emblems: [{ kind: "buttons", fill: "#d9a43c" }, { kind: "necklace", fill: "#d9a43c" }], belt: { fill: "#d9a43c" },
    headgear: "crownWest", hair: "Short", facialHair: "Full", face: "Calm",
  },
  hiepSi: {
    label: "Hiệp sĩ", tags: ["gia-tuong", "chien-tranh"],
    torso: "#a7b1bb", armor: { fill: "#b7c0c9", trim: "#8c96a0" }, pauldrons: { fill: "#a7b1bb", trim: "#6c7884" },
    collar: { style: "round", inner: "#8c96a0" }, emblems: [{ kind: "tabard", fill: "#f7f3ea", trim: "#c0392b" }],
    headgear: "knightHelmet", hair: "Short", facialHair: "None", face: "Driven",
  },
  phapSu: {
    label: "Pháp sư", tags: ["gia-tuong", "co-tich"],
    torso: "#4b2e83", collar: { style: "v", inner: "#2a1a50" }, belt: { fill: "#f2c94c", tails: true },
    headgear: "wizardHat", hair: "GrayMedium", facialHair: "GrayFull", face: "Calm",
    body: { skirt: "ankle" },
  },
  phuThuyAc: {
    label: "Phù thuỷ ác", tags: ["gia-tuong", "kinh-di", "phan-dien"],
    torso: "#1d1a24", collar: { style: "v", inner: "#4b2e83" }, emblems: [{ kind: "jewel", fill: "#7d3cff" }],
    headgear: "wizardHat", headgearColor: "#1d1a24", headgearAccent: "#7d3cff", hair: "Long", facialHair: "None", face: "Contempt", skin: "#c9d8b6",
    body: { skirt: "ankle" },
  },
  congChua: {
    label: "Công chúa", tags: ["co-tich", "gia-tuong", "thieu-nhi"],
    torso: "#eb8fb0", collar: { style: "round", inner: "#ffe3ef" }, emblems: [{ kind: "necklace", fill: "#f2c94c" }], belt: { fill: "#f2c94c" },
    headgear: "tiara", hair: "Long", facialHair: "None", face: "Smile",
    body: { skirt: "ankle" },
  },
  haiTac: {
    label: "Hải tặc", tags: ["phieu-luu", "hai-huoc"],
    torso: "#f0ebe0", strap: "#7a4b2a", collar: { style: "v", inner: "#ffffff" }, belt: { fill: "#5a3519", buckle: "#d9a43c" },
    headgear: "headband", headgearColor: "#c0392b", hair: "LongCurly", facialHair: "Swashbuckler", accessory: "Eyepatch", face: "Cheeky",
  },
  // ───────── Hiện đại / đời thường ─────────
  vanPhong: {
    label: "Nhân viên văn phòng", tags: ["hien-dai", "giai-thich", "hai-huoc"],
    torso: "#2c3e50", collar: { style: "suit", inner: "#ffffff", tie: "#c0392b" }, hair: "ShortWavy", face: "Calm",
  },
  hocSinh: {
    label: "Học sinh", tags: ["hien-dai", "thieu-nhi", "doi-thuong"],
    torso: "#fafafa", collar: { style: "shirt", inner: "#fafafa" }, scarf: "#d62828", hair: "Short", face: "SmileBig",
  },
  bacSi: {
    label: "Bác sĩ / nhà khoa học", tags: ["hien-dai", "giai-thich"],
    torso: "#f7f9fb", collar: { style: "suit", inner: "#bfe0e8", tie: "#2a9d8f" }, emblems: [{ kind: "pocketPens", fill: "#e9eef2" }],
    hair: "MediumShort", accessory: "GlassRound", face: "Explaining",
  },
  canhSat: {
    label: "Cảnh sát", tags: ["hien-dai", "trinh-tham"],
    torso: "#1f3a5f", collar: { style: "shirt", inner: "#1f3a5f" }, emblems: [{ kind: "badge", fill: "#e2b33c" }, { kind: "buttons", fill: "#c9d1d9" }],
    belt: { fill: "#111111", buckle: "#c9d1d9" }, headgear: "policeCap", hair: "Short", face: "Serious",
  },
  thamTu: {
    label: "Thám tử", tags: ["trinh-tham", "hien-dai"],
    torso: "#8a6d4b", collar: { style: "suit", inner: "#efe6d6", tie: "#3b2f2f" }, emblems: [{ kind: "doubleButtons", fill: "#3b2f2f" }],
    hair: "MediumShort", facialHair: "MoustacheThin", face: "Suspicious",
  },
  victorianDetective: {
    label: "Thám tử Victoria", tags: ["trinh-tham", "noir", "victorian"],
    torso: "#4a382a", sleeve: "#3d2d20", collar: { style: "suit", inner: "#f2ece1", tie: "#2b2118" }, scarf: "#82756a",
    emblems: [{ kind: "doubleButtons", fill: "#231b14" }], headgear: "bowlerHat", headgearColor: "#2a221d",
    hair: "ShortWavy", facialHair: "Full", face: "Serious",
  },
  victorianBobby: {
    label: "Cảnh sát London Victoria", tags: ["trinh-tham", "victorian"],
    torso: "#141f33", sleeve: "#101827", collar: { style: "mandarin", band: "#141f33" },
    emblems: [{ kind: "doubleButtons", fill: "#c5ced8" }, { kind: "badge", fill: "#d9a43c" }],
    belt: { fill: "#111111", buckle: "#c5ced8" }, headgear: "custodianHelmet", headgearColor: "#141f33", headgearAccent: "#d9a43c",
    hair: "Short", facialHair: "MoustacheThin", face: "Driven",
  },
  victorianRipper: {
    label: "Bóng đen Jack the Ripper", tags: ["trinh-tham", "kinh-di", "phan-dien"],
    torso: "#111114", cape: "#0d0d10", capeHighCollar: true, collar: { style: "suit", inner: "#1a1a20", tie: "#8b181b" },
    emblems: [{ kind: "doubleButtons", fill: "#0a0a0c" }], headgear: "topHat", headgearColor: "#111114", headgearAccent: "#8b181b",
    hair: "Short", face: "Blank", skin: "#555b66",
  },
  victorianWoman: {
    label: "Phụ nữ lao động Victoria", tags: ["trinh-tham", "victorian"],
    torso: "#5c4333", scarf: "#8a6d58", collar: { style: "round", inner: "#eae3d2" },
    headgear: "none", hair: "Bun", facialHair: "None", face: "Calm",
  },
  dauBep: {
    label: "Đầu bếp", tags: ["hien-dai", "hai-huoc", "doi-thuong"],
    torso: "#ffffff", collar: { style: "mandarin", band: "#ffffff" }, scarf: "#d62828", emblems: [{ kind: "doubleButtons", fill: "#1d1a16" }],
    headgear: "chefHat", hair: "Short", facialHair: "Handlebars", face: "SmileBig",
  },
  // ───────── Khoa học viễn tưởng ─────────
  phiHanhGia: {
    label: "Phi hành gia", tags: ["vien-tuong", "giai-thich", "thieu-nhi"],
    torso: "#eef2f6", collar: { style: "round", inner: "#cfd8e3" }, emblems: [{ kind: "panel", fill: "#cfd8e3" }],
    headgear: "astronaut", hair: "Short", face: "Awe",
  },
  cyberpunk: {
    label: "Cyberpunk", tags: ["vien-tuong"],
    torso: "#1b1b2f", collar: { style: "mandarin", band: "#00e5ff" }, emblems: [{ kind: "neon", fill: "#00e5ff", trim: "#ff2bd6" }],
    hair: "Mohawk", accessory: "SunglassWayfarer", face: "Contempt",
  },
  // ───────── Kinh dị ─────────
  maCaRong: {
    label: "Ma cà rồng", tags: ["kinh-di", "phan-dien"],
    torso: "#1a1a1a", cape: "#1a1a1a", capeLining: "#9b1d20", capeHighCollar: true, collar: { style: "v", inner: "#f4f4f4" },
    emblems: [{ kind: "jewel", fill: "#c0392b" }], hair: "Pomp", face: "Contempt", skin: "#e8eef0",
  },
  xacSong: {
    label: "Xác sống", tags: ["kinh-di"],
    torso: "#6b7a5a", collar: { style: "v", inner: "#a9c49a" }, emblems: [{ kind: "patches", fill: "#4f5c40" }],
    hair: "ShortMessy", face: "Blank", skin: "#a9c49a",
  },
  honMa: {
    label: "Hồn ma áo trắng", tags: ["kinh-di", "co-tich"],
    torso: "#f4f6f7", special: "ghost",
  },
} satisfies Record<string, CostumeDef>;

export type CostumeId = keyof typeof COSTUMES;
export const COSTUME_IDS = Object.keys(COSTUMES) as CostumeId[];
export const costumesByTag = (tag: string) => COSTUME_IDS.filter((id) => (COSTUMES[id] as CostumeDef).tags.includes(tag));
