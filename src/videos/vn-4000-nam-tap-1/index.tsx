// Video: Việt Nam trước khi có tên Việt Nam: người tiền sử và các nền văn hóa khảo cổ (thể loại: lich-su).
import React from "react";
import { VideoShell } from "../../kit/core/VideoShell";
import { G, kichban, total } from "./timeline";
import { IntroChaoScene, TrucThoiGianScene } from "./scenes/Chapter0_Intro";
import { RocTungAnKheScene, ThamKhuyenScene } from "./scenes/Chapter1_DaCu";
import { NguomThanSaScene, DoiGoSonViScene } from "./scenes/Chapter2_HauKyDaCu";
import { HangXomTraiScene, ThungLungBacSonScene } from "./scenes/Chapter3_DaMoi";
import { ConDiepQuynhVanScene, VinhBienHaLongScene } from "./scenes/Chapter4_VienBien";
import { LangPhungNguyenScene, XuongDongMunScene } from "./scenes/Chapter5_KimKhiSoKy";
import { LangDongSonScene, ConCatSaHuynhScene, VungSongDongNaiScene } from "./scenes/Chapter6_DinhCaoKimKhi";
import { TongKetDiSanScene, HenTapSauScene, LoiKetScene } from "./scenes/Chapter7_KetThuc";
import { Vn4000NamTap1Thumbnail } from "./thumbnail";

const Video: React.FC = () => (
  <VideoShell
    kichban={kichban}
    scenes={{
      "intro-chao": IntroChaoScene,
      "truc-thoi-gian": TrucThoiGianScene,
      "roctung-ankhe": RocTungAnKheScene,
      "tham-khuyen": ThamKhuyenScene,
      "nguom-than-sa": NguomThanSaScene,
      "doi-go-son-vi": DoiGoSonViScene,
      "hang-xom-trai": HangXomTraiScene,
      "thung-lung-bac-son": ThungLungBacSonScene,
      "con-diep-quynh-van": ConDiepQuynhVanScene,
      "vinh-bien-ha-long": VinhBienHaLongScene,
      "lang-phung-nguyen": LangPhungNguyenScene,
      "xuong-dong-mun": XuongDongMunScene,
      "lang-dong-son": LangDongSonScene,
      "con-cat-sa-huynh": ConCatSaHuynhScene,
      "vung-song-dong-nai": VungSongDongNaiScene,
      "tong-ket-di-san": TongKetDiSanScene,
      "hen-tap-sau": HenTapSauScene,
      "loi-ket": LoiKetScene,
    }}
    grade={G.grade}
    grain={G.grain}
    subtitleFont={G.fonts.body}
  />
);

export default {
  slug: "vn-4000-nam-tap-1",
  component: Video,
  durationInFrames: total,
  kichban,
  thumbnail: Vn4000NamTap1Thumbnail,
};
