// Danh mục các di chỉ khảo cổ học tiêu biểu thời Tiền sử & Sơ sử Việt Nam
// Dùng chung cho series 4.000 năm lịch sử; tích hợp với src/kit/maps/geo.tsx để hiển thị bản đồ.
import type { LonLat } from "./geo";

export interface DiChi {
  id: string;
  ten: string;
  tinh: string;
  lat: number;
  lon: number;
  thoiKy: string;
  nienDai: string;
  nguon: string;
  color?: string;
}

// 18 di chỉ khảo cổ học xác thực từ nguồn nghiên cứu
export const DI_CHI_VIET_NAM: DiChi[] = [
  {
    id: "an-khe",
    ten: "Rộc Tưng - An Khê",
    tinh: "Gia Lai",
    lat: 13.98,
    lon: 108.65,
    thoiKy: "Sơ kỳ Đá cũ",
    nienDai: "~800.000 năm",
    nguon: "https://vi.wikipedia.org/wiki/An_Kh%C3%AA_(th%E1%BB%8B_x%C3%A3)",
    color: "#b91c1c",
  },
  {
    id: "tham-khuyen",
    ten: "Hang Thẩm Khuyên",
    tinh: "Lạng Sơn",
    lat: 21.98,
    lon: 106.35,
    thoiKy: "Sơ kỳ Đá cũ",
    nienDai: "~400.000–500.000 năm",
    nguon: "https://vi.wikipedia.org/wiki/Hang_Th%E1%BA%A9m_Khuy%C3%AAn",
    color: "#b91c1c",
  },
  {
    id: "nui-do",
    ten: "Núi Đọ",
    tinh: "Thanh Hóa",
    lat: 19.82,
    lon: 105.74,
    thoiKy: "Sơ kỳ Đá cũ",
    nienDai: "~300.000–400.000 năm",
    nguon: "https://vi.wikipedia.org/wiki/N%C3%BAi_%C4%90%E1%BB%8D",
    color: "#b91c1c",
  },
  {
    id: "nguom",
    ten: "Mái đá Ngườm",
    tinh: "Thái Nguyên",
    lat: 21.78,
    lon: 105.95,
    thoiKy: "Hậu kỳ Đá cũ",
    nienDai: "~30.000–23.000 năm",
    nguon: "https://vi.wikipedia.org/wiki/M%C3%A1i_%C4%91%C3%A1_Ng%C6%B0%E1%BB%9Dm",
    color: "#c2410c",
  },
  {
    id: "son-vi",
    ten: "Văn hóa Sơn Vi",
    tinh: "Phú Thọ",
    lat: 21.32,
    lon: 105.32,
    thoiKy: "Hậu kỳ Đá cũ",
    nienDai: "~20.000–11.000 năm",
    nguon: "https://vi.wikipedia.org/wiki/V%C4%83n_h%C3%B3a_S%C6%A1n_Vi",
    color: "#c2410c",
  },
  {
    id: "xom-trai",
    ten: "Hang Xóm Trại (Hòa Bình)",
    tinh: "Hòa Bình",
    lat: 20.52,
    lon: 105.35,
    thoiKy: "Văn hóa Hòa Bình",
    nienDai: "~18.000–7.000 năm",
    nguon: "https://vi.wikipedia.org/wiki/V%C4%83n_h%C3%B3a_H%C3%B2a_B%C3%ACnh",
    color: "#d97706",
  },
  {
    id: "bac-son",
    ten: "Văn hóa Bắc Sơn",
    tinh: "Lạng Sơn",
    lat: 21.90,
    lon: 106.32,
    thoiKy: "Sơ kỳ Đá mới",
    nienDai: "~10.000–8.000 năm",
    nguon: "https://vi.wikipedia.org/wiki/V%C4%83n_h%C3%B3a_B%E1%BA%AFc_S%C6%A1n",
    color: "#d97706",
  },
  {
    id: "quynh-van",
    ten: "Cồn sò Quỳnh Văn",
    tinh: "Nghệ An",
    lat: 19.18,
    lon: 105.65,
    thoiKy: "Văn hóa Quỳnh Văn",
    nienDai: "~6.000–5.000 năm",
    nguon: "https://vi.wikipedia.org/wiki/V%C4%83n_h%C3%B3a_Qu%E1%BB%B3nh_V%C4%83n",
    color: "#4d7c0f",
  },
  {
    id: "da-but",
    ten: "Văn hóa Đa Bút",
    tinh: "Thanh Hóa",
    lat: 20.05,
    lon: 105.65,
    thoiKy: "Văn hóa Đa Bút",
    nienDai: "~6.000–5.000 năm",
    nguon: "https://vi.wikipedia.org/wiki/V%C4%83n_h%C3%B3a_%C4%90a_B%C3%BAt",
    color: "#4d7c0f",
  },
  {
    id: "ha-long",
    ten: "Văn hóa Hạ Long",
    tinh: "Quảng Ninh",
    lat: 20.91,
    lon: 107.08,
    thoiKy: "Văn hóa Hạ Long",
    nienDai: "~4.500–3.500 năm",
    nguon: "https://vi.wikipedia.org/wiki/V%C4%83n_h%C3%B3a_H%E1%BA%A1_Long",
    color: "#0d9488",
  },
  {
    id: "phung-nguyen",
    ten: "Văn hóa Phùng Nguyên",
    tinh: "Phú Thọ",
    lat: 21.35,
    lon: 105.35,
    thoiKy: "Sơ kỳ Đồng thau",
    nienDai: "~4.000–3.500 năm",
    nguon: "https://vi.wikipedia.org/wiki/V%C4%83n_h%C3%B3a_Ph%C3%B9ng_Nguy%C3%AAn",
    color: "#0284c7",
  },
  {
    id: "dong-dau",
    ten: "Văn hóa Đồng Đậu",
    tinh: "Vĩnh Phúc",
    lat: 21.25,
    lon: 105.57,
    thoiKy: "Trung kỳ Đồng thau",
    nienDai: "~3.500–3.000 năm",
    nguon: "https://vi.wikipedia.org/wiki/V%C4%83n_h%C3%B3a_%C4%90%E1%BB%93ng_%C4%90%E1%BA%ADu",
    color: "#0284c7",
  },
  {
    id: "go-mun",
    ten: "Văn hóa Gò Mun",
    tinh: "Phú Thọ",
    lat: 21.30,
    lon: 105.38,
    thoiKy: "Hậu kỳ Đồng thau",
    nienDai: "~3.000–2.700 năm",
    nguon: "https://vi.wikipedia.org/wiki/V%C4%83n_h%C3%B3a_G%C3%B2_Mun",
    color: "#0284c7",
  },
  {
    id: "dong-son",
    ten: "Văn hóa Đông Sơn",
    tinh: "Thanh Hóa",
    lat: 19.83,
    lon: 105.77,
    thoiKy: "Đỉnh cao Kim khí",
    nienDai: "TK 8 TCN – TK 2 SCN",
    nguon: "https://vi.wikipedia.org/wiki/V%C4%83n_h%C3%B3a_%C4%90%C3%B4ng_S%C6%A1n",
    color: "#d97706",
  },
  {
    id: "sa-huynh",
    ten: "Văn hóa Sa Huỳnh",
    tinh: "Quảng Ngãi",
    lat: 14.80,
    lon: 109.04,
    thoiKy: "Văn hóa Sa Huỳnh",
    nienDai: "1.000 TCN – TK 2 SCN",
    nguon: "https://vi.wikipedia.org/wiki/V%C4%83n_h%C3%B3a_Sa_Hu%E1%BB%B3nh",
    color: "#e11d48",
  },
  {
    id: "doc-chua",
    ten: "Dốc Chùa (Đồng Nai)",
    tinh: "Bình Dương",
    lat: 11.08,
    lon: 106.84,
    thoiKy: "Văn hóa Đồng Nai",
    nienDai: "~3.500–2.500 năm",
    nguon: "https://vi.wikipedia.org/wiki/V%C4%83n_h%C3%B3a_%C4%90%E1%BB%93ng_Nai",
    color: "#7c3aed",
  },
  {
    id: "binh-da",
    ten: "Bình Đa (Đàn đá)",
    tinh: "Đồng Nai",
    lat: 10.93,
    lon: 106.86,
    thoiKy: "Văn hóa Đồng Nai",
    nienDai: "~3.000 năm",
    nguon: "https://vi.wikipedia.org/wiki/V%C4%83n_h%C3%B3a_%C4%90%E1%BB%93ng_Nai",
    color: "#7c3aed",
  },
  {
    id: "co-loa",
    ten: "Cổ Loa (Kinh đô Âu Lạc)",
    tinh: "Hà Nội",
    lat: 21.11,
    lon: 105.87,
    thoiKy: "Âu Lạc - Đông Sơn",
    nienDai: "TK 3–2 TCN",
    nguon: "https://vi.wikipedia.org/wiki/C%E1%BB%95_Loa",
    color: "#b91c1c",
  },
];

// Bbox bao phủ toàn bộ lãnh thổ đất liền Việt Nam
export const VIETNAM_BBOX: [LonLat, LonLat] = [
  [101.8, 8.2],
  [109.8, 23.5],
];

// Bbox vùng Bắc Bộ (cho các di chỉ cụm Sơ kỳ Đá cũ & Kim khí phía Bắc)
export const BAC_BO_BBOX: [LonLat, LonLat] = [
  [103.5, 19.2],
  [107.8, 23.2],
];

// Xuất lại DiChiMap từ di-chi-map.tsx
export * from "./di-chi-map";
