// DỰNG một bản (dài 16:9 hoặc short 9:16) của một tập thành video Remotion thường (skill video-ai B4):
//   node scripts/ai/dung.mjs <de-tai> --tap=tap-01 --ban=dai
// → src/videos/ai-<de-tai>-<tap>-<ban>/ (kichban.json: mỗi cảnh = một clip + một câu lời) + đăng ký trong src/videos/index.ts
// Sau đó dùng đúng các lệnh có sẵn: gen-voice (--rut-canh) → render → dang-youtube. Chạy lại lệnh này an toàn: giữ giọng đã tạo nếu lời không đổi.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { ROOT } from "../paths.mjs";
import { canhCua, clipsCua, doc, khungCua, loadDeTai } from "./du-an.mjs";

const arg = (k) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
const slug = process.argv[2];
const tap = arg("tap");
const ban = arg("ban") ?? "dai";
if (!slug || !tap) throw new Error("Dùng: node scripts/ai/dung.mjs <de-tai> --tap=<tap> --ban=dai|short-1");
const { dir, deTai } = loadDeTai(slug);
const t = deTai.tap.find((x) => x.id === tap);
const kb = doc(path.join(dir, tap, "kich-ban.json"));
const b = kb?.ban?.[ban];
if (!t || !b) throw new Error(`Không có ${tap}/${ban} trong kich-ban.json`);
const doc9 = khungCua(ban) === "9:16";
const vslug = `ai-${slug}-${tap}-${ban}`.toLowerCase();
const vdir = path.join(ROOT, "src/videos", vslug);

const thieu = clipsCua(b).filter((c) => c.lamLai || !existsSync(path.join(ROOT, "public/ai", slug, tap, ban, `${c.id}.mp4`)));
if (thieu.length) throw new Error(`Còn ${thieu.length} clip chưa sẵn sàng (${thieu.map((c) => c.id).join(", ")}) — hoàn thành scripts/ai/canh.mjs trước`);
mkdirSync(path.join(vdir, "scenes"), { recursive: true });
const dur = (f) => Number(spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], { encoding: "utf8" }).stdout) || 10;

const cu = doc(path.join(vdir, "kichban.json"));
const cuCanh = Object.fromEntries((cu?.scenes ?? []).map((s) => [s.id, s]));
const language = deTai.language ?? deTai.ngonNgu ?? cu?.language ?? "vi";
const voice = deTai.voice && typeof deTai.voice === "object" ? deTai.voice : deTai.giong && typeof deTai.giong === "object" ? deTai.giong : cu?.voice;
const nhac = (duLieu) => Object.hasOwn(duLieu, "nhac") ? { music: duLieu.nhac } : {};
const FPS = Number(deTai.fps ?? 30); // de-tai.json "fps" (mặc định 30)
const TU_GIAY = /^en/i.test(language) ? 2.5 : 3.6; // ước lượng: từ (en) / âm tiết (vi) mỗi giây
const TRANS = Math.round((8 * FPS) / 30);
const kichban = {
  ...(cu ?? {}),
  title: doc9 ? (b.tieuDe ?? `${t.ten} #Shorts`) : (t.tieuDe ?? t.ten),
  genre: deTai.theLoai ?? "lich-su",
  language,
  ...(language === "en-US" || language === "en" ? { voice: { ...voice, engine: "kokoro", language: "en-US", voice: "am_michael", ref_audio: undefined } } : voice ? { voice } : {}),
  ...nhac(deTai),
  fps: FPS,
  width: doc9 ? 1080 : 1920,
  height: doc9 ? 1920 : 1080,
  transitionFrames: TRANS,
  transition: "fade",
  suThat: deTai.suThat,
  credits: [...new Set([...(cu?.credits ?? []), ...(deTai.credits ?? []), "Hình ảnh động: tạo bằng AI (Muse)"])],
  // mỗi CẢNH KỂ = một cảnh Remotion: chuỗi clip + đoạn thuyết minh chia thành từng câu (gen-voice căn lại theo giọng thật)
  scenes: canhCua(b).map((c) => {
    const clips = c.clip.map((x) => {
      const src = `ai/${slug}/${tap}/${ban}/${x.id}.mp4`;
      if (x.amLuongGoc !== undefined && !(typeof x.amLuongGoc === "number" && x.amLuongGoc >= 0 && x.amLuongGoc <= 1)) throw new Error(`${x.id}: amLuongGoc phải là số từ 0 đến 1`);
      return { src, giay: Math.round(dur(path.join(ROOT, "public", src)) * 100) / 100, ...(x.amLuongGoc !== undefined ? { amLuongGoc: x.amLuongGoc } : {}) };
    });
    const cau = (c.loi ?? "").match(/[^.!?…]+[.!?…]*/g)?.map((x) => x.trim()).filter(Boolean) ?? [c.loi];
    const old = cuCanh[c.id];
    const giuGiong = old && ((language !== "en-US" && language !== "en") || cu?.voice?.voice === "am_michael") && (old.cues ?? []).map((q) => q.text).join(" ") === cau.join(" ");
    // ước lượng thời gian từng câu theo số âm tiết (3,6 âm tiết/giây); gen-voice --rut-canh đặt lại theo giọng thật
    let at = 0.4;
    const cues = cau.map((text) => {
      const d = Math.max(1.2, text.split(/\s+/).length / TU_GIAY);
      const q = { from: Math.round(at * 100) / 100, to: Math.round((at + d) * 100) / 100, text };
      at += d + 0.35;
      return q;
    });
    const giayClip = clips.reduce((a, x) => a + x.giay, 0);
    return {
      ...(giuGiong ? old : {}),
      id: c.id,
      phase: c.loai === "mo-dau" ? "mo-dau" : c.loai === "ket" ? "ket" : (c.chuong ?? (doc9 ? "short" : "noi-dung")),
      title: c.ten ?? t.ten,
      durationInFrames: giuGiong ? old.durationInFrames : Math.ceil(Math.max(giayClip, at + 0.6) * FPS) + TRANS,
      clips,
      cues: giuGiong ? old.cues : cues,
      ...nhac(c),
      ...(Array.isArray(c.sfx) ? { sfx: c.sfx } : {}),
    };
  }),
};
writeFileSync(path.join(vdir, "kichban.json"), JSON.stringify(kichban, null, 2) + "\n", "utf8");
writeFileSync(
  path.join(vdir, "timeline.ts"),
  `import { buildTimeline, Kichban } from "../../kit/core/timeline";
import { genre } from "../../kit/genres";
import data from "./kichban.json";

export const kichban = data as Kichban;
export const G = genre(kichban.genre ?? "lich-su");
export const { sec, getScene, total, cues } = buildTimeline(kichban);
`,
);
if (!existsSync(path.join(vdir, "index.tsx")))
  writeFileSync(
    path.join(vdir, "index.tsx"),
    `// Video AI: ${t.ten} — ${ban} (${khungCua(ban)}). Dựng bằng scripts/ai/dung.mjs (skill video-ai): mỗi cảnh là một clip Muse.
import React from "react";
import { ClipScene } from "../../kit/ai/ClipScene";
import { VideoShell } from "../../kit/core/VideoShell";
import { G, kichban, total } from "./timeline";

type Canh = { id: string; durationInFrames: number; clips?: Array<{ src: string; giay: number }>; clip?: { src: string; giay: number } };
const scenes = Object.fromEntries(
  (kichban.scenes as unknown as Canh[]).map((s) => {
    const C: React.FC = () => <ClipScene clips={s.clips ?? [s.clip!]} sceneFrames={s.durationInFrames} />;
    C.displayName = "Clip_" + s.id;
    return [s.id, C];
  }),
);
const Video: React.FC = () => (
  <VideoShell kichban={kichban} scenes={scenes} grain={0.12} vignette={0.25} subtitleFont={G.fonts.body}${doc9 ? " subtitle={{ size: 58, bottom: 430, maxChars: 22 }}" : ""} />
);

export default { slug: "${vslug}", component: Video, durationInFrames: total, kichban };
`,
  );
// đăng ký video (như npm run new)
const reg = path.join(ROOT, "src/videos/index.ts");
let s = readFileSync(reg, "utf8");
const camel = vslug.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase()).replace(/^(\d)/, "v$1");
if (!s.includes(`from "./${vslug}"`)) {
  s = s.replace("\nexport const VIDEOS = [", `import ${camel} from "./${vslug}";\n\nexport const VIDEOS = [`).replace(/\n\n\nexport/, "\n\nexport");
  s = s.replace(/export const VIDEOS = \[([^\]]*)\]/, (m, list) => `export const VIDEOS = [${list.trim() ? list.trim() + ", " : ""}${camel}]`);
  writeFileSync(reg, s);
}
console.log(`✔ Đã dựng src/videos/${vslug}/ (${canhCua(b).length} cảnh kể, ${clipsCua(b).length} clip, ${khungCua(ban)}).
Tiếp:
  node scripts/voice/gen-voice.mjs ${vslug} --rut-canh      (giọng + căn phụ đề; check_voice như skill giong-doc)
  npm run render -- ${vslug}                                (mp4 + srt + thumbnail + youtube.txt → out/${vslug}/)`);
