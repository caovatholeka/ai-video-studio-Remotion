// Video: Bí ẩn Jack the Ripper: Kẻ sát nhân trong sương mù London 1888 (thể loại: trinh-tham).
import React from "react";
import { VideoShell } from "../../kit/core/VideoShell";
import { G, kichban, total } from "./timeline";
import { IntroScene } from "./scenes/IntroScene";
import { London1888Scene } from "./scenes/London1888Scene";
import { HaiAnMangDauScene } from "./scenes/HaiAnMangDauScene";
import { LaThuDearBossScene } from "./scenes/LaThuDearBossScene";
import { DemDoubleEventScene } from "./scenes/DemDoubleEventScene";
import { FromHellScene } from "./scenes/FromHellScene";
import { MaryJaneKellyScene } from "./scenes/MaryJaneKellyScene";
import { ScotlandYardBeTacScene } from "./scenes/ScotlandYardBeTacScene";
import { CacNghiPhamVaSuThatScene } from "./scenes/CacNghiPhamVaSuThatScene";
import { LoiKetScene } from "./scenes/LoiKetScene";
import { JackTheRipperThumbnail } from "./thumbnail";

const scenes = {
  "intro": IntroScene,
  "london-1888": London1888Scene,
  "hai-an-mang-dau": HaiAnMangDauScene,
  "la-thu-dear-boss": LaThuDearBossScene,
  "dem-double-event": DemDoubleEventScene,
  "from-hell": FromHellScene,
  "mary-jane-kelly": MaryJaneKellyScene,
  "scotland-yard-be-tac": ScotlandYardBeTacScene,
  "cac-nghi-pham-va-su-that": CacNghiPhamVaSuThatScene,
  "loi-ket": LoiKetScene,
};

const Video: React.FC = () => (
  <VideoShell
    kichban={kichban}
    scenes={scenes}
    grade={G.grade}
    grain={G.grain}
    subtitleFont={G.fonts.body}
  />
);

export default {
  slug: "jack-the-ripper",
  component: Video,
  durationInFrames: total,
  kichban,
  thumbnail: JackTheRipperThumbnail,
};
