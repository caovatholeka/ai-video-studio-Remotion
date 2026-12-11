// Video: Hai Bà Trưng: Cuộc khởi nghĩa làm rung chuyển phương Bắc (thể loại: lich-su) — DÂY CHUYỀN TỰ ĐỘNG (skill day-chuyen).
// Mọi cảnh dựng từ phan-canh.json; khung của từng chương nằm trong khung/<chương>.json (máy gộp khi chạy cổng/render).
// Khung "tu-dung": viết component trong scenes/ rồi thêm vào custom: planScenes(plan, kichban, { k031: KhungTuDung }).
import React from "react";
import { VideoShell } from "../../kit/core/VideoShell";
import { PhanCanh, planScenes } from "../../kit/shots/PlanTrack";
import plan from "./phan-canh.json";
import { CongThanh65Thanh } from "./scenes/CongThanh65Thanh";
import { HuyetChienCamKhe } from "./scenes/HuyetChienCamKhe";
import { KichChienLangBac } from "./scenes/KichChienLangBac";
import { XuatQuanVoiTran } from "./scenes/XuatQuanVoiTran";
import { HaiBaTrungThumbnail } from "./thumbnail";
import { G, kichban, total } from "./timeline";

const customScenes: Record<string, React.FC> = {
  k205: XuatQuanVoiTran,
  k206: CongThanh65Thanh,
  k310: KichChienLangBac,
  k313: HuyetChienCamKhe,
};

const scenes = planScenes(plan as unknown as PhanCanh, kichban, customScenes);
const Video: React.FC = () => <VideoShell kichban={kichban} scenes={scenes} grade={G.grade} grain={G.grain} subtitleFont={G.fonts.body} />;

export default { slug: "hai-ba-trung", component: Video, durationInFrames: total, kichban, thumbnail: HaiBaTrungThumbnail };
