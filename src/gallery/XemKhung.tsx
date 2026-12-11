// XEM THỬ MỘT MẪU KHUNG với props bất kỳ, không phải sửa code (thợ kit chụp đồ mới, đạo diễn thử props trước khi ghi vào phan-canh).
//   npx remotion still Xem-Khung out/<slug>/nhap/kit/x.png --frame=150 --props=out/<slug>/nhap/kit/x.json
//   x.json = { "mau": "Portrait", "props": { "who": "anDuongVuong", "name": "An Dương Vương" }, "giay": 10 }
// `who` ở đây là id TRANG PHỤC (costumes.ts), không phải id nhân vật trong phan-canh. `npm run xem-kit -- <slug>` tự làm việc này cho kitThieu.
import React from "react";
import { useVideoConfig } from "remotion";
import { AnChu } from "../kit/core/AnChu";
import { ShotCtx } from "../kit/shots/common";
import { SHOTS } from "../kit/shots/PlanTrack";

export const XemKhung: React.FC<{ mau: string; props?: Record<string, unknown>; giay?: number }> = ({ mau, props = {}, giay = 10 }) => {
  const { fps } = useVideoConfig();
  const C = SHOTS[mau];
  if (!C) throw new Error(`Xem-Khung: chưa có mẫu "${mau}" (có: ${Object.keys(SHOTS).join(", ")})`);
  return (
    <ShotCtx.Provider value={{ dur: Math.round(giay * fps) }}>
      <AnChu />
      <C {...props} />
    </ShotCtx.Provider>
  );
};
