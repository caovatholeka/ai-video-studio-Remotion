// Video: Hùng Vương và nhà nước Văn Lang: truyền thuyết, tổ chức xã hội, đời sống (thể loại: lich-su).
import React from "react";
import { VideoShell } from "../../kit/core/VideoShell";
import { G, kichban, total } from "./timeline";
import { Vn4000NamTap2Thumbnail } from "./thumbnail";

// 18 cảnh trải qua 9 chương của video
import { IntroChaoScene, TrucThoiGianScene } from "./scenes/Chapter0_Intro";
import {
  LacLongQuanAuCoScene,
  BocTramTrungScene,
  ChiaTayLenRungXuongBienScene,
} from "./scenes/Chapter1_HuyenThoai";
import {
  HungVuongLapQuocScene,
  MuoiTamDoiVuaHungScene,
} from "./scenes/Chapter2_DungNuoc";
import {
  BoMayNhaNuocScene,
  MuoiLamBoVaLangChaScene,
} from "./scenes/Chapter3_ToChucXaHoi";
import { BonGiaiDoanKhaoCoScene } from "./scenes/Chapter4_KhaoCo";
import {
  LuaNuocVaTriThuyScene,
  NhaSanVaLangXomScene,
} from "./scenes/Chapter5_DoiSongTriThuy";
import {
  PhongTucTapQuanScene,
  BanhChungBanhGiayScene,
} from "./scenes/Chapter6_PhongTucBanhChung";
import {
  XuongDucDongSonScene,
  LeHoiTrongDongVaThuyenChienScene,
} from "./scenes/Chapter7_KimKhiLeHoi";
import {
  DiSanGioToHungVuongScene,
  HenTapSauVaLoiKetScene,
} from "./scenes/Chapter8_DiSanKetThuc";

const Video: React.FC = () => (
  <VideoShell
    kichban={kichban}
    scenes={{
      "intro-chao": IntroChaoScene,
      "truc-thoi-gian": TrucThoiGianScene,
      "lac-long-quan-au-co": LacLongQuanAuCoScene,
      "boc-tram-trung": BocTramTrungScene,
      "chia-tay-len-rung-xuong-bien": ChiaTayLenRungXuongBienScene,
      "hung-vuong-lap-quoc": HungVuongLapQuocScene,
      "muoi-tam-doi-vua-hung": MuoiTamDoiVuaHungScene,
      "bo-may-nha-nuoc": BoMayNhaNuocScene,
      "muoi-lam-bo-va-lang-cha": MuoiLamBoVaLangChaScene,
      "bon-giai-doan-khao-co": BonGiaiDoanKhaoCoScene,
      "lua-nuoc-va-tri-thuy": LuaNuocVaTriThuyScene,
      "nha-san-va-lang-xom": NhaSanVaLangXomScene,
      "phong-tuc-tap-quan": PhongTucTapQuanScene,
      "banh-chung-banh-giay": BanhChungBanhGiayScene,
      "xuong-duc-dong-son": XuongDucDongSonScene,
      "le-hoi-trong-dong-va-thuyen-chien": LeHoiTrongDongVaThuyenChienScene,
      "di-san-gio-to-hung-vuong": DiSanGioToHungVuongScene,
      "hen-tap-sau-va-loi-ket": HenTapSauVaLoiKetScene,
    }}
    grade={G.grade}
    grain={G.grain}
    subtitleFont={G.fonts.body}
  />
);

export default {
  slug: "vn-4000-nam-tap-2",
  component: Video,
  durationInFrames: total,
  kichban,
  thumbnail: Vn4000NamTap2Thumbnail,
};
