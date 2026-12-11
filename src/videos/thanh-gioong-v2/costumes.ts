import { COSTUMES, CostumeDef } from "../../kit/characters/bust/costumes";

/**
 * Trang phục Thánh Gióng — Tráng sĩ Phù Đổng.
 * Dấu hiệu nhận diện đặc trưng (KN-007, KN-008):
 * - Thiếu niên anh hùng KHÔNG râu (facialHair: "None"), tóc ngắn (hair: "Short"), mặt kiên định (face: "Driven").
 * - Giáp sắt xám ánh kim (#8d96a0 / #dfe4e8), hộ tâm kính sáng (#c9cfd4).
 * - Mũ hộ đầu chỏm sắt (helmetDome).
 * - Áo choàng đỏ thẫm uy dũng (#9b1d20).
 * Tuyệt đối không nhầm lẫn với Ngô Quyền hay tướng lĩnh râu dài.
 */
export const GIONG: CostumeDef = {
  ...(COSTUMES.vnTuong as CostumeDef),
  label: "Tráng sĩ giáp sắt",
  torso: "#4f5862",
  cape: "#9b1d20",
  armor: { fill: "#8d96a0", trim: "#dfe4e8" },
  pauldrons: { fill: "#a7b1bb", trim: "#5f6873" },
  emblems: [{ kind: "mirror", fill: "#c9cfd4" }],
  headgear: "helmetDome",
  headgearColor: "#8d96a0",
  headgearAccent: "#9b1d20",
  hair: "Short",
  facialHair: "None",
  face: "Driven",
};

/** Mẹ Gióng: phụ nữ Bắc Bộ chất phác, khăn mỏ quạ, yếm thắm, áo tứ thân */
export const ME_GIONG: CostumeDef = {
  ...(COSTUMES.vnNuTuThan as CostumeDef),
  label: "Mẹ Gióng",
  face: "Awe",
};

/** Sứ giả triều đình vua Hùng: quan chầu mũ cánh chuồn áo xanh */
export const SU_GIA: CostumeDef = {
  ...(COSTUMES.vnQuan as CostumeDef),
  label: "Sứ giả",
};

/** Quân giặc Ân */
export const GIAC_TUONG: CostumeDef = {
  ...(COSTUMES.bacTuong as CostumeDef),
  label: "Tướng giặc Ân",
};

export const GIAC_LINH: CostumeDef = {
  ...(COSTUMES.bacLinh as CostumeDef),
  label: "Lính giặc Ân",
};

export const DAN_LANG: CostumeDef = {
  ...(COSTUMES.vnNongDan as CostumeDef),
  label: "Dân làng Phù Đổng",
};

export const THAY_DO: CostumeDef = {
  ...(COSTUMES.vnThayDo as CostumeDef),
  label: "Người dẫn chuyện",
};
