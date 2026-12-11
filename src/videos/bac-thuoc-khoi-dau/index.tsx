// Video: 1.000 Năm Bắc Thuộc Bắt Đầu Như Thế Nào? (thể loại: lich-su) — DÂY CHUYỀN TỰ ĐỘNG (skill day-chuyen).
// Mọi cảnh dựng từ phan-canh.json; khung của từng chương nằm trong khung/<chương>.json (máy gộp khi chạy cổng/render).
// Khung "tu-dung": viết component trong scenes/ rồi thêm vào custom: planScenes(plan, kichban, { k031: KhungTuDung }).
import React from "react";
import { VideoShell } from "../../kit/core/VideoShell";
import { PhanCanh, planScenes } from "../../kit/shots/PlanTrack";
import plan from "./phan-canh.json";
import { G, kichban, total } from "./timeline";

import { BacThuocThumbnail } from "./thumbnail";

const scenes = planScenes(plan as unknown as PhanCanh, kichban);
const Video: React.FC = () => <VideoShell kichban={kichban} scenes={scenes} grade={G.grade} grain={G.grain} subtitleFont={G.fonts.body} />;

export default { slug: "bac-thuoc-khoi-dau", component: Video, durationInFrames: total, kichban, thumbnail: BacThuocThumbnail };
