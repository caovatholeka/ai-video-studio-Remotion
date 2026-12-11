// Video: Điều gì sẽ xảy ra nếu con người rơi xuống đáy đại dương? (thể loại: giai-thich).
import React from "react";
import { VideoShell } from "../../kit/core/VideoShell";
import { G, kichban, total } from "./timeline";
import { RoiXuongDayDaiDuongThumbnail } from "./thumbnail";

import {
  IntroChaoScene,
  CauHoiMoDauScene,
  TangQuangHopScene,
} from "./scenes/Chapter1_MoDau";

import {
  ApSuatTangScene,
  SayNitoScene,
  TangChangVangScene,
  ApSuat1000mScene,
} from "./scenes/Chapter2_ApSuatVaChangVang";

import {
  TangNuaDemScene,
  PhatQuangSinhHocScene,
  TuyetBienScene,
  TangDayVucScene,
} from "./scenes/Chapter3_BongToiVaSinhVat";

import {
  VucThamMarianaScene,
  ApSuat1000AtmScene,
} from "./scenes/Chapter4_RanhMariana";

import {
  HeLoSinhVatScene,
  CoCheTmaoScene,
  CaOcMarianaScene,
  TwistKhamPhaScene,
  LoiKetScene,
} from "./scenes/Chapter5_HeLoVaTwist";

const Video: React.FC = () => (
  <VideoShell
    kichban={kichban}
    scenes={{
      "intro-chao": IntroChaoScene,
      "cau-hoi-mo-dau": CauHoiMoDauScene,
      "tang-quang-hop": TangQuangHopScene,
      "ap-suat-tang": ApSuatTangScene,
      "say-nito": SayNitoScene,
      "tang-chang-vang": TangChangVangScene,
      "ap-suat-1000m": ApSuat1000mScene,
      "tang-nua-dem": TangNuaDemScene,
      "phat-quang-sinh-hoc": PhatQuangSinhHocScene,
      "tuyet-bien": TuyetBienScene,
      "tang-day-vuc": TangDayVucScene,
      "vuc-tham-mariana": VucThamMarianaScene,
      "ap-suat-1000-atm": ApSuat1000AtmScene,
      "he-lo-sinh-vat": HeLoSinhVatScene,
      "co-che-tmao": CoCheTmaoScene,
      "ca-oc-mariana": CaOcMarianaScene,
      "twist-kham-pha": TwistKhamPhaScene,
      "loi-ket": LoiKetScene,
    }}
    grade={G.grade}
    grain={G.grain}
    subtitleFont={G.fonts.body}
  />
);

export { RoiXuongDayDaiDuongThumbnail };

export default {
  slug: "roi-xuong-day-dai-duong",
  component: Video,
  durationInFrames: total,
  kichban,
  thumbnail: RoiXuongDayDaiDuongThumbnail,
};
