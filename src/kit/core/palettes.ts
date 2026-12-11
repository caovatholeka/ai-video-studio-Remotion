// Màu nền tảng + bảng màu theo thể loại. Chọn bảng theo chủ đề video (xem skill the-loai).
export const INK = "#1d1a16";

export const C = {
  ink: INK,
  white: "#ffffff",
  paper: "#f2e3c2",
  paperLight: "#f8eed6",
  paperDark: "#d8bf8f",
  red: "#b23a2b",
  redDark: "#7d2419",
  gold: "#d9a43c",
  bronze: "#b8862f",
  wood: "#7a4b2a",
  woodDark: "#5a3519",
  mud: "#8b6b4a",
  mudDark: "#6e5236",
  water: "#5c97a3",
  waterDeep: "#2b5d6b",
  foam: "#e8f1ef",
  hanBlue: "#2f4a6b",
  hanBlueDark: "#1f3149",
  steel: "#7d8c9c",
  grass: "#7d9a5b",
  grassDark: "#6c8a4c",
  karstFar: "#bcc4a6",
  karstMid: "#93a581",
  karstNear: "#6f8a5d",
  skyTop: "#f3d29a",
  skyBottom: "#f8ebcf",
};

// Màu da cho đầu Open Peeps / puppet (đa dạng sắc tộc).
export const SKIN = {
  paper: "#ffffff", // kiểu Open Peeps gốc: trắng
  light: "#f6dcc3",
  warm: "#eec39a",
  tan: "#d9a066",
  brown: "#a8693f",
  dark: "#6e4127",
  ghost: "#e8f0f2",
  zombie: "#a9c49a",
};

export type Palette = {
  name: string;
  skyTop: string;
  skyBottom: string;
  far: string; // núi/nhà xa
  mid: string;
  near: string; // mặt đất gần
  accent: string; // màu nhấn (tiêu đề, dấu)
  accent2: string;
  text: string; // màu chữ chính
  bg: string; // nền phẳng (thẻ tiêu đề)
};

export const PALETTES: Record<string, Palette> = {
  // Lịch sử / cổ trang: giấy cũ, đỏ son, vàng đồng
  lichSu: { name: "Lịch sử", skyTop: "#f3d29a", skyBottom: "#f8ebcf", far: "#bcc4a6", mid: "#93a581", near: "#6f8a5d", accent: "#b23a2b", accent2: "#d9a43c", text: INK, bg: "#f2e3c2" },
  // Cổ tích / thiếu nhi: tươi, bão hoà vừa
  coTich: { name: "Cổ tích", skyTop: "#8fd3f4", skyBottom: "#e0f4ff", far: "#a8d5a2", mid: "#7cc07a", near: "#58a35b", accent: "#ff7a59", accent2: "#ffd166", text: "#2b2d42", bg: "#fff8e7" },
  // Kinh dị: xanh rêu tối, đỏ máu
  kinhDi: { name: "Kinh dị", skyTop: "#0d1b1e", skyBottom: "#2a3d3a", far: "#1c2b2a", mid: "#16201f", near: "#0b1110", accent: "#a4161a", accent2: "#c9d6a3", text: "#e9efe6", bg: "#101615" },
  // Khoa học viễn tưởng: tím than, neon
  vienTuong: { name: "Viễn tưởng", skyTop: "#0b0c2a", skyBottom: "#2d1b4e", far: "#3a2f6b", mid: "#25204a", near: "#151233", accent: "#00e5ff", accent2: "#ff2bd6", text: "#e8f6ff", bg: "#0f1030" },
  // Kiếm hiệp / tiên hiệp: mực tàu, xanh ngọc, đỏ son
  kiemHiep: { name: "Kiếm hiệp", skyTop: "#e8e4d8", skyBottom: "#f6f3ea", far: "#b9c3bd", mid: "#8a9c94", near: "#5d6f68", accent: "#9b1d20", accent2: "#3f7f74", text: "#1a1a1a", bg: "#efeadc" },
  // Giải thích / top 10 / tin tức: sạch, tương phản cao
  giaiThich: { name: "Giải thích", skyTop: "#e9f1ff", skyBottom: "#ffffff", far: "#c9d8f0", mid: "#9db7e0", near: "#6d8fc7", accent: "#2f6bff", accent2: "#ffb703", text: "#0f172a", bg: "#f7f9fc" },
  // Hài / đời thường: pastel ấm
  haiHuoc: { name: "Hài hước", skyTop: "#ffd6a5", skyBottom: "#fff1e6", far: "#cdeac0", mid: "#a0d2a0", near: "#7fb77e", accent: "#ef476f", accent2: "#06d6a0", text: "#22223b", bg: "#fff4e6" },
  // Trinh thám / noir: đen trắng + vàng đèn
  trinhTham: { name: "Trinh thám", skyTop: "#1b1b1f", skyBottom: "#3a3a40", far: "#2a2a30", mid: "#202025", near: "#141418", accent: "#f2c14e", accent2: "#c0392b", text: "#f5f5f5", bg: "#18181b" },
  // Đêm trăng (dùng chung cho cổ tích đêm, tâm linh nhẹ)
  dem: { name: "Đêm", skyTop: "#0f2342", skyBottom: "#3b5b8c", far: "#2c4468", mid: "#1f3352", near: "#14233a", accent: "#ffe08a", accent2: "#9ad1ff", text: "#f2f6ff", bg: "#0f2342" },
};
