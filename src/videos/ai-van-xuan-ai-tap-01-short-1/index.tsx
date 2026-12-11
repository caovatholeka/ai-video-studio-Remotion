// Video AI: Một tên nước qua 60 năm — short-1 (9:16). Dựng bằng scripts/ai/dung.mjs (skill video-ai): mỗi cảnh là một clip Muse.
import React from "react";
import { ClipScene } from "../../kit/ai/ClipScene";
import { VideoShell } from "../../kit/core/VideoShell";
import { G, kichban, total } from "./timeline";
import { Short1Thumbnail } from "./thumbnail";

type Canh = { id: string; durationInFrames: number; clips?: Array<{ src: string; giay: number }>; clip?: { src: string; giay: number } };
const scenes = Object.fromEntries(
  (kichban.scenes as unknown as Canh[]).map((s) => {
    const C: React.FC = () => <ClipScene clips={s.clips ?? [s.clip!]} sceneFrames={s.durationInFrames} />;
    C.displayName = "Clip_" + s.id;
    return [s.id, C];
  }),
);
const Video: React.FC = () => (
  <VideoShell kichban={kichban} scenes={scenes} grain={0.12} vignette={0.25} subtitleFont={G.fonts.body} subtitle={{ size: 58, bottom: 430, maxChars: 22 }} />
);

export default { slug: "ai-van-xuan-ai-tap-01-short-1", component: Video, durationInFrames: total, kichban, thumbnail: Short1Thumbnail };
