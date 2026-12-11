// Video: Trận Bạch Đằng năm 938 (thể loại: lịch sử).
import React from "react";
import { VideoShell } from "../../kit/core/VideoShell";
import { kichban, total } from "./timeline";
import { TitleScene } from "./scenes/TitleScene";
import { MapScene } from "./scenes/MapScene";
import { PlanScene } from "./scenes/PlanScene";
import { StakesScene } from "./scenes/StakesScene";
import { BattleScene } from "./scenes/BattleScene";
import { EndingScene } from "./scenes/EndingScene";
import { BoiCanhScene, IntroScene, LoiKetScene } from "./scenes/OpeningScenes";
import { BachDangThumbnail } from "./thumbnail";

const Video: React.FC = () => (
  <VideoShell kichban={kichban} scenes={{ intro: IntroScene, title: TitleScene, "boi-canh": BoiCanhScene, "loi-ket": LoiKetScene, map: MapScene, plan: PlanScene, stakes: StakesScene, battle: BattleScene, ending: EndingScene }} />
);

export default { slug: "bach-dang", component: Video, durationInFrames: total, kichban, thumbnail: BachDangThumbnail };
