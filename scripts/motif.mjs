// GỢI Ý MÔ TÍP + DÀN Ý THỜI LƯỢNG từ yêu cầu của người dùng.
//   node scripts/motif.mjs "Kể chuyện trận Bạch Đằng năm 1288"            → gợi ý mô típ (theo từ khoá) + dàn ý
//   node scripts/motif.mjs "…" --motif su-thi --minutes 4                → dàn ý giai đoạn: giây, nhạc, gợi ý hình
//   node scripts/motif.mjs --list                                         → mọi mô típ
// Số phút ghi trong yêu cầu ("khoảng 10 phút") được tự đọc nếu không có --minutes.
// Agent vẫn TỰ phán đoán cuối cùng (từ khoá chỉ là gợi ý).
import { MOTIFS, motif, suggestMotif } from "../src/kit/motifs.ts";

const args = process.argv.slice(2);
const opt = (n) => (args.includes(`--${n}`) ? args[args.indexOf(`--${n}`) + 1] : undefined);
const list = () => {
  for (const m of MOTIFS) console.log(`${m.id.padEnd(12)} ${m.label}  (${m.minutes[0]}–${m.minutes[1]} phút, giọng ${m.voice.name})`);
};
if (args.includes("--list")) {
  list();
  process.exit(0);
}
const req = args.find((a) => !a.startsWith("--") && a !== opt("motif") && a !== opt("minutes")) ?? "";
const sug = suggestMotif(req);
console.log(`Yêu cầu: "${req}"`);
console.log("Gợi ý theo từ khoá:", sug.length ? sug.map((s) => `${s.id}(${s.score})`).join(", ") : "(không khớp)");
const id = opt("motif") ?? sug[0]?.id;
if (!id) {
  // Không tự rơi về một mô típ mặc định: chọn sai mô típ làm sai cả cấu trúc, nhạc, giọng, thumbnail.
  console.log("\nKhông khớp từ khoá nào. Tự chọn theo bảng ở skill mo-tip mục 1 rồi chạy lại với --motif <id>:\n");
  list();
  process.exit(0);
}
const m = motif(id);
const askedMin = req.match(/(\d+(?:[.,]\d+)?)\s*(?:phút|phut|min)/i)?.[1]?.replace(",", ".");
const minutes = Number(opt("minutes") ?? askedMin ?? (m.minutes[0] + m.minutes[1]) / 2);
const total = minutes * 60;
console.log(`\nMô típ: ${m.id} — ${m.label} | thể loại hình: ${m.genre} | giọng: ${m.voice.name} ×${m.voice.speed} | host: ${m.host}`);
if (sug.length > 1) console.log(`Có thể LAI ghép với: ${sug.slice(1).map((s) => s.id).join(", ")} (skill mo-tip mục 1)`);
console.log(`Thời lượng mục tiêu: ${minutes} phút${askedMin && !opt("minutes") ? " (đọc từ yêu cầu)" : ""} (≈ ${Math.round(total * 4.3 * 0.8)} âm tiết lời đọc, ~4,3 âm tiết/giây, 80% thời gian có lời)`);
if (minutes > m.minutes[1]) console.log(`⚠ Dài hơn khuôn thường của mô típ (${m.minutes[0]}–${m.minutes[1]} phút): chia giai đoạn dài thành nhiều cảnh nhỏ, mỗi cảnh một ý/địa điểm.`);
console.table(m.phases.map((p) => ({ phase: p.id, giai_doan: p.label, giay: Math.round(p.share * total), am_tiet: Math.round(p.share * total * 4.3 * 0.8), nhac: p.music ?? "(im, chỉ SFX)", goi_y: p.hint })));
console.log("Lời chào:", m.intro.join(" "));
console.log("Lời kết:", m.outro.join(" "));
console.log("Công thức tiêu đề:", m.titleFormulas.join("  |  "));
console.log("Thumbnail:", JSON.stringify(m.thumbnail, null, 0));
