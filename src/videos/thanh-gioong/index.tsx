// Video: Thánh Gióng (thể loại: co-tich).
import React from "react";
import { VideoShell } from "../../kit/core/VideoShell";
import { G, kichban, total } from "./timeline";
import { IntroScene, LoiKetScene } from "./scenes/OpeningScenes";
import { XuatThanScene } from "./scenes/XuatThanScene";
import { TiengNoiScene } from "./scenes/TiengNoiScene";
import { NuoiGiongScene } from "./scenes/NuoiGiongScene";
import { TrangSiScene } from "./scenes/TrangSiScene";
import { DanhGiacScene } from "./scenes/DanhGiacScene";
import { BayVeTroiScene } from "./scenes/BayVeTroiScene";
import { DauTichScene } from "./scenes/DauTichScene";
import { ThanhGioongThumbnail } from "./thumbnail";

const Video: React.FC = () => (
  <VideoShell
    kichban={kichban}
    scenes={{
      intro: IntroScene,
      "xuat-than": XuatThanScene,
      "tieng-noi": TiengNoiScene,
      "nuoi-giong": NuoiGiongScene,
      "trang-si": TrangSiScene,
      "danh-giac": DanhGiacScene,
      "bay-ve-troi": BayVeTroiScene,
      "dau-tich": DauTichScene,
      "loi-ket": LoiKetScene,
    }}
    grade={G.grade}
    grain={G.grain}
    subtitleFont={G.fonts.body}
  />
);

export default {
  slug: "thanh-gioong",
  component: Video,
  durationInFrames: total,
  kichban,
  thumbnail: ThanhGioongThumbnail,
};
