// Video: Bà Triệu và những cuộc nổi dậy chống đô hộ (Năm 248) (thể loại: lich-su) — DÂY CHUYỀN TỰ ĐỘNG (skill day-chuyen).
// Mọi cảnh dựng từ phan-canh.json; khung của từng chương nằm trong khung/<chương>.json (máy gộp khi chạy cổng/render).
// Khung "tu-dung": viết component trong scenes/ rồi thêm vào custom: planScenes(plan, kichban, { k031: KhungTuDung }).
import React from "react";
import { VideoShell } from "../../kit/core/VideoShell";
import { PhanCanh, planScenes } from "../../kit/shots/PlanTrack";
import plan from "./phan-canh.json";
import { G, kichban, total } from "./timeline";
import { BaTrieuThumbnail } from "./thumbnail";
import { CongThanhTuPho } from "./scenes/CongThanhTuPho";
import { NuTuongCuoiVoiXungTran } from "./scenes/NuTuongCuoiVoiXungTran";
import { HuyetChienBoDien } from "./scenes/HuyetChienBoDien";

const scenes = planScenes(plan as unknown as PhanCanh, kichban, {
  k212: CongThanhTuPho,
  k308: NuTuongCuoiVoiXungTran,
  k405: HuyetChienBoDien,
});
const Video: React.FC = () => <VideoShell kichban={kichban} scenes={scenes} grade={G.grade} grain={G.grain} subtitleFont={G.fonts.body} />;

export default { slug: "ba-trieu-khoi-nghia", component: Video, durationInFrames: total, kichban, thumbnail: BaTrieuThumbnail };
