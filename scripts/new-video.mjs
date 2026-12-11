// Tạo video mới từ mẫu:  node scripts/new-video.mjs <slug> <the-loai> "<Tiêu đề>"
//   the-loai: lich-su | co-tich | kinh-di | vien-tuong | kiem-hiep | giai-thich | hai-huoc | trinh-tham | thieu-nhi
//   --day-chuyen --phut=12   → khung cho DÂY CHUYỀN TỰ ĐỘNG (skill day-chuyen): index.tsx dựng mọi cảnh từ phan-canh.json
//                              (planScenes), phan-canh.json rỗng, thư mục khung/ (mỗi chương một file), mucTieuGiay = 12 phút
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const flags = process.argv.slice(2).filter((a) => a.startsWith("--"));
const [slug, genre = "lich-su", title = "Video mới"] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const dayChuyen = flags.includes("--day-chuyen");
const phut = Number(flags.find((a) => a.startsWith("--phut="))?.slice(7) ?? 0);
if (!slug || !/^[a-z0-9-]+$/.test(slug)) throw new Error('Dùng: node scripts/new-video.mjs <slug-chu-thuong-gach-noi> <the-loai> "<Tiêu đề>"');
const dir = new URL(`../src/videos/${slug}/`, import.meta.url);
if (existsSync(dir)) throw new Error(`Đã có src/videos/${slug}`);
mkdirSync(new URL("scenes/", dir), { recursive: true });
const camel = slug.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase()).replace(/^(\d)/, "v$1");

const kichban = {
  title,
  genre,
  fps: 30,
  width: 1920,
  height: 1080,
  transitionFrames: 15,
  transition: "fade",
  credits: ["Nhân vật: Open Peeps (Pablo Stanley, CC0) qua react-peeps (MIT)"],
  scenes: [
    { id: "mo-dau", durationInFrames: 150, notes: "Thẻ tiêu đề", cues: [{ from: 1.0, to: 4.6, text: "Câu dẫn mở đầu (sửa trong kichban.json)." }] },
    {
      id: "canh-1",
      durationInFrames: 240,
      notes: "Nhân vật đi vào, nói một câu",
      cues: [{ from: 0.4, to: 3.8, text: "Lời dẫn cảnh 1." }],
      bubbles: [{ from: 4.2, to: 7.6, speaker: "Nhân vật", text: "Lời thoại hiện trong bong bóng." }],
    },
  ],
};
if (dayChuyen) {
  // một cảnh giữ chỗ (composition phải dài ≥ 1 frame, nếu không MỌI video khác cũng không render được); biên kịch thay toàn bộ
  kichban.mucTieuGiay = phut * 60 || undefined;
  kichban.scenes = [{ id: "mo-dau", phase: "mo-dau", durationInFrames: 150, cues: [{ from: 1.0, to: 4.6, text: "Câu dẫn mở đầu (sửa trong kichban.json)." }] }];
}
writeFileSync(new URL("kichban.json", dir), JSON.stringify(kichban, null, 2) + "\n");

if (dayChuyen) {
  mkdirSync(new URL("khung/", dir), { recursive: true });
  writeFileSync(new URL("phan-canh.json", dir), JSON.stringify({ nhanVat: {}, diaDiem: {}, khung: [], kitThieu: [] }, null, 2) + "\n");
  writeFileSync(
    new URL("index.tsx", dir),
    `// Video: ${title} (thể loại: ${genre}) — DÂY CHUYỀN TỰ ĐỘNG (skill day-chuyen).
// Mọi cảnh dựng từ phan-canh.json; khung của từng chương nằm trong khung/<chương>.json (máy gộp khi chạy cổng/render).
// Khung "tu-dung": viết component trong scenes/ rồi thêm vào custom: planScenes(plan, kichban, { k031: KhungTuDung }).
import React from "react";
import { VideoShell } from "../../kit/core/VideoShell";
import { PhanCanh, planScenes } from "../../kit/shots/PlanTrack";
import plan from "./phan-canh.json";
import { G, kichban, total } from "./timeline";

const scenes = planScenes(plan as unknown as PhanCanh, kichban);
const Video: React.FC = () => <VideoShell kichban={kichban} scenes={scenes} grade={G.grade} grain={G.grain} subtitleFont={G.fonts.body} />;

export default { slug: "${slug}", component: Video, durationInFrames: total, kichban };
`,
  );
}

writeFileSync(
  new URL("timeline.ts", dir),
  `import { buildTimeline, Kichban } from "../../kit/core/timeline";
import { genre } from "../../kit/genres";
import data from "./kichban.json";

export const kichban = data as Kichban;
export const G = genre(kichban.genre ?? "lich-su");
export const { sec, getScene, total, cues } = buildTimeline(kichban);
`,
);

if (!dayChuyen) writeFileSync(
  new URL("scenes/MoDau.tsx", dir),
  `import React from "react";
import { AbsoluteFill } from "remotion";
import { TitleCard } from "../../../kit/dialogue/dialogue";
import { Particles } from "../../../kit/effects/effects";
import { G, kichban } from "../timeline";

export const MoDau: React.FC = () => (
  <AbsoluteFill style={{ background: G.palette.bg }}>
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <Particles kind="dust" count={40} color={G.palette.text} />
    </svg>
    <TitleCard title={kichban.title.toUpperCase()} subtitle={G.label} fontName={G.fonts.title} color={G.palette.text} accent={G.palette.accent} size={120} />
  </AbsoluteFill>
);
`,
);

if (!dayChuyen) writeFileSync(
  new URL("scenes/Canh1.tsx", dir),
  `import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, ip, toScreen } from "../../../kit/core/anim";
import { Clouds, Hills, Sky } from "../../../kit/scenery/landscape";
import { Puppet, puppetMouth } from "../../../kit/characters/puppet/Puppet";
import { POSES, walkPose, walkTravel, mixPose } from "../../../kit/characters/puppet/poses";
import { SpeechBubble } from "../../../kit/dialogue/dialogue";
import { G, getScene, sec } from "../timeline";

const GROUND = 900;

export const Canh1: React.FC = () => {
  const f = useCurrentFrame();
  const b = getScene("canh-1").bubbles![0];
  const cam = camKeys(f, [
    { at: 0, zoom: 1, cx: 960, cy: 540 },
    { at: 240, zoom: 1.08, cx: 1000, cy: 560 },
  ]);
  // Nhân vật đi vào 0–3s rồi đứng lại chỉ tay và nói. walkTravel → bàn chân không trượt.
  const scale = 0.55;
  const walking = f < sec(3);
  const x = 150 + walkTravel(Math.min(f, sec(3))) * scale;
  const pose = walking ? walkPose(f * 0.18) : mixPose(POSES.dung, POSES.chiTay, ip(f, [sec(3), sec(3.5)], [0, 1]));
  const [mx, my] = toScreen(cam, ...puppetMouth(x, GROUND + 20, scale)); // miệng nhân vật trên màn hình
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={camTransform(cam)}>
          <Sky top={G.palette.skyTop} bottom={G.palette.skyBottom} horizon={GROUND} />
          <Clouds y={200} />
          <Hills base={GROUND - 60} color={G.palette.far} seed="a" />
          <Hills base={GROUND} color={G.palette.mid} seed="b" />
          <rect x={-1200} y={GROUND} width={4300} height={800} fill={G.palette.near} />
          <Puppet costume={G.costumes[0]} pose={pose} x={x} y={GROUND + 20} scale={scale} talking={f >= sec(b.from) && f < sec(b.to) - 10} talkFace="Explaining" />
        </g>
      </svg>
      <SpeechBubble from={sec(b.from)} to={sec(b.to)} text={b.text} speaker={b.speaker} variant={b.variant} x={mx + 420} y={my - 140} tailX={mx + 30} tailY={my - 20} fontName={G.fonts.bubble} />
    </AbsoluteFill>
  );
};
`,
);

if (!dayChuyen) writeFileSync(
  new URL("index.tsx", dir),
  `// Video: ${title} (thể loại: ${genre}).
import React from "react";
import { VideoShell } from "../../kit/core/VideoShell";
import { G, kichban, total } from "./timeline";
import { MoDau } from "./scenes/MoDau";
import { Canh1 } from "./scenes/Canh1";

const Video: React.FC = () => <VideoShell kichban={kichban} scenes={{ "mo-dau": MoDau, "canh-1": Canh1 }} grade={G.grade} grain={G.grain} subtitleFont={G.fonts.body} />;

export default { slug: "${slug}", component: Video, durationInFrames: total, kichban };
`,
);

const reg = new URL("../src/videos/index.ts", import.meta.url);
let s = readFileSync(reg, "utf8");
s = s.replace("\nexport const VIDEOS = [", `import ${camel} from "./${slug}";\n\nexport const VIDEOS = [`).replace(/\n\n\nexport/, "\n\nexport");
s = s.replace(/export const VIDEOS = \[([^\]]*)\]/, (m, list) => `export const VIDEOS = [${list.trim() ? list.trim() + ", " : ""}${camel}]`);
writeFileSync(reg, s);
console.log(`Đã tạo src/videos/${slug}/ (composition "Video-${slug}"). Sửa kichban.json và các cảnh trong scenes/.`);
