// SOẠN THÔNG TIN ĐĂNG YOUTUBE: tiêu đề, mô tả (kèm CHƯƠNG tự tính từ cảnh, nguồn, ghi công), thẻ, cài đặt đăng.
//   node scripts/youtube.mjs <slug>   → out/<slug>-youtube.txt   (render.mjs tự gọi)
// Dữ liệu: src/videos/<slug>/youtube.json (tiêu đề, mở đầu mô tả, thẻ) + kichban.json (title của cảnh = tên chương; sources; credits).
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { outFile } from "./paths.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export const buildYoutube = (slug) => {
  const dir = path.join(ROOT, "src/videos", slug);
  const k = JSON.parse(readFileSync(path.join(dir, "kichban.json"), "utf8"));
  const ytPath = path.join(dir, "youtube.json");
  if (!existsSync(ytPath)) throw new Error(`Thiếu ${path.relative(ROOT, ytPath)} — xem skill dang-youtube`);
  const yt = JSON.parse(readFileSync(ytPath, "utf8"));
  const ch = JSON.parse(readFileSync(path.join(ROOT, "channel.config.json"), "utf8"));

  // ── Chương: mỗi cảnh có "title" là một chương; YouTube cần chương đầu 0:00, ≥ 3 chương, mỗi chương ≥ 10 giây ──
  let st = 0;
  const raw = [];
  k.scenes.forEach((s, i) => {
    if (i > 0) st += k.scenes[i - 1].durationInFrames - k.transitionFrames;
    if (s.title) raw.push({ t: st / k.fps, title: s.title });
  });
  const total = (st + k.scenes[k.scenes.length - 1].durationInFrames) / k.fps;
  if (raw.length) raw[0].t = 0;
  // Chương < 10s: nhập vào chương TRƯỚC (chương đầu thì nuốt chương sau) cho tới khi mọi chương ≥ 10s.
  const chapters = raw.slice();
  for (let changed = true; changed; ) {
    changed = false;
    for (let i = 0; i < chapters.length; i++) {
      const end = i + 1 < chapters.length ? chapters[i + 1].t : total;
      if (end - chapters[i].t < 10 && chapters.length > 1) {
        chapters.splice(i === 0 ? 1 : i, 1);
        changed = true;
        break;
      }
    }
  }
  const ts = (sec) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
  const chapterText = chapters.length >= 3 ? chapters.map((c) => `${ts(c.t)} ${c.title}`).join("\n") : "";

  const title = yt.title;
  if ([...title].length > 100) throw new Error(`Tiêu đề dài ${[...title].length} ký tự (> 100)`);
  // Nhãn nội bộ (v2, bản thử, test…) không được lọt ra tiêu đề công khai
  for (const t of [title, ...(yt.titleAlternatives ?? [])]) if (/\bv\d+\b|bản thử|\btest\b|\bdraft\b/i.test(t)) throw new Error(`Tiêu đề có nhãn nội bộ: "${t}" — bỏ "v2/bản thử/test" khỏi youtube.json`);
  const hashtags = [...(yt.hashtags ?? []), ...(ch.hashtags ?? [])].filter((v, i, a) => a.indexOf(v) === i).slice(0, 3);
  const tags = (yt.tags ?? []).filter((v, i, a) => a.indexOf(v) === i);
  while (tags.join(",").length > 480) tags.pop();

  // Ghi công nhạc CC BY đã dùng (tự thêm, khỏi quên).
  const musLib = JSON.parse(readFileSync(path.join(ROOT, "src/kit/audio/music-library.json"), "utf8"));
  const musIds = [k.music, ...k.scenes.map((s) => s.music)].map((m) => (m && typeof m === "object" ? m.id : m)).filter(Boolean);
  const credits = [...new Set([...(k.credits ?? []), ...musIds.map((id) => musLib[id]?.credit).filter(Boolean).map((c) => `Nhạc: ${c}`)])];
  k.credits = credits;

  const desc = [
    yt.description,
    chapterText && `\n⏱ Nội dung:\n${chapterText}`,
    (k.sources ?? []).length ? `\n📚 Nguồn tham khảo:\n${k.sources.map((s) => `- ${s}`).join("\n")}` : "",
    (k.credits ?? []).length ? `\n🎨 Ghi công:\n${k.credits.map((s) => `- ${s}`).join("\n")}` : "",
    ch.name ? `\n🔔 Đăng ký ${ch.name} để xem thêm video mới!` : "\n🔔 Đăng ký kênh để xem thêm video mới!",
    hashtags.length ? `\n${hashtags.join(" ")}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  if (desc.length > 4900) throw new Error("Mô tả quá 5000 ký tự");

  const out = [
    "════ TIÊU ĐỀ ════",
    title,
    ...(yt.titleAlternatives?.length ? ["", "(Phương án khác để thử A/B:)", ...yt.titleAlternatives.map((t) => `- ${t}`)] : []),
    "",
    "════ MÔ TẢ ════",
    desc,
    "",
    "════ THẺ (dán vào ô Thẻ) ════",
    tags.join(", "),
    "",
    "════ CÀI ĐẶT KHI ĐĂNG ════",
    `- Thumbnail: out/${slug}/${slug}-thumbnail.jpg`,
    `- Phụ đề: tải lên out/${slug}/${slug}.srt (ngôn ngữ: Tiếng Việt)`,
    "- Nội dung bị thay đổi/tổng hợp (Altered or synthetic content): CÓ — giọng đọc AI (không ảnh hưởng kiếm tiền)",
    "- Nội dung dành cho trẻ em: KHÔNG (trừ video mô típ thieu-nhi)",
    `- Danh mục: ${yt.category ?? "Giáo dục"} · Ngôn ngữ video: Tiếng Việt`,
    `- Thời lượng: ${ts(total)}`,
  ].join("\n");
  writeFileSync(outFile(slug, "-youtube.txt"), "\uFEFF" + out + "\n", "utf8");
  return { title, chapters: chapters.length, total };
};

if (process.argv[1]?.endsWith("youtube.mjs")) {
  const r = buildYoutube(process.argv[2]);
  console.log(`Đã ghi out/${process.argv[2]}/${process.argv[2]}-youtube.txt — "${r.title}" (${r.chapters} chương)`);
}
