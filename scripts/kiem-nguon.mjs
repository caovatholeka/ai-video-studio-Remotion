// KIỂM NGUỒN trong KE-HOACH.md trước khi tạo giọng (skill y-tuong-thanh-video mục 1, KN-020).
//   node scripts/kiem-nguon.mjs <slug>          (hoặc đường dẫn một file .md)
// Kiểm: (1) mỗi dòng trong bảng/mục "Nguồn" có link; (2) link còn mở được; (3) câu trích trong ngoặc kép "…" / “…”
// cùng dòng có thật trên trang; (4) không có số trang (tr. / p.) — chỉ ghi khi có sách trong tay; (5) đếm dòng "từ trí nhớ".
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { ROOT } from "./paths.mjs";

const slug = process.argv[2];
if (!slug) throw new Error("Dùng: node scripts/kiem-nguon.mjs <slug>");
const file = slug.endsWith(".md") ? path.resolve(slug) : path.join(ROOT, "src/videos", slug, "KE-HOACH.md");
if (!existsSync(file)) throw new Error(`Chưa có ${file}`);
const lines = readFileSync(file, "utf8").split(/\r?\n/);

// Dòng thuộc mục có tiêu đề chứa "nguồn" (tới tiêu đề cùng cấp kế tiếp)
const rows = [];
let inSrc = false;
let level = 0;
lines.forEach((l, i) => {
  const h = l.match(/^(#{1,6})\s+(.*)/);
  if (h) {
    if (inSrc && h[1].length <= level) inSrc = false;
    if (/nguồn|nguon|nghiên cứu|sources?/i.test(h[2])) (inSrc = true), (level = h[1].length);
    return;
  }
  if (inSrc && /^\s*(\||[-*]\s)/.test(l) && !/^\s*\|[\s:|-]+\|\s*$/.test(l) && !/^\s*\|\s*(Dữ kiện|Nội dung|Sự kiện)/i.test(l)) rows.push({ n: i + 1, l });
});
if (!rows.length) {
  console.log('⚠ Không thấy mục "Nguồn" (tiêu đề có chữ "Nguồn") trong KE-HOACH.md, hoặc mục trống.');
  process.exit(1);
}

const norm = (s) => s.normalize("NFC").toLowerCase().replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();
const strip = (html) =>
  html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const cache = new Map();
const fetchText = async (url) => {
  if (cache.has(url)) return cache.get(url);
  const p = (async () => {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (video-studio kiem-nguon)" }, signal: AbortSignal.timeout(45000), redirect: "follow" });
        return { ok: r.ok, status: r.status, text: r.ok ? norm(strip(await r.text())) : "" };
      } catch (e) {
        if (attempt === 1) return { ok: false, status: String(e.cause?.code ?? e.name), text: "" };
      }
    }
  })();
  cache.set(url, p);
  return p;
};

let noLink = 0, dead = 0, badQuote = 0, okQuote = 0, pages = 0, memory = 0;
for (const r of rows) {
  // link Wikipedia hay có ngoặc "(938)": chỉ bỏ ")" cuối khi nó thừa so với "("
  const trimUrl = (u) => {
    u = u.replace(/[.,;]+$/, "");
    while (u.endsWith(")") && (u.match(/\(/g) ?? []).length < (u.match(/\)/g) ?? []).length) u = u.slice(0, -1);
    return u;
  };
  const urls = [...r.l.matchAll(/https?:\/\/[^\s|>\]"]+/g)].map((m) => trimUrl(m[0]));
  const quotes = [...r.l.matchAll(/[“"]([^“”"]{15,})[”"]/g)].map((m) => m[1]);
  const tag = `dòng ${r.n}`;
  if (/từ trí nhớ|chưa (mở|kiểm)/i.test(r.l)) memory++;
  if (/\b(tr|p|pp)\.\s*\d/i.test(r.l)) (pages++, console.log(`⚠ ${tag}: có số trang — chỉ ghi khi thật sự có sách trong tay`));
  if (!urls.length) {
    noLink++;
    console.log(`⚠ ${tag}: không có link → ${r.l.replace(/\s+/g, " ").slice(0, 110)}`);
    continue;
  }
  const res = await Promise.all(urls.map(fetchText));
  res.forEach((x, i) => !x.ok && (dead++, console.log(`✗ ${tag}: link không mở được (${x.status}) ${urls[i]}`)));
  for (const q of quotes) {
    const found = res.some((x) => x.ok && x.text.includes(norm(q)));
    found ? okQuote++ : (badQuote++, console.log(`✗ ${tag}: câu trích không thấy trên trang: "${q.slice(0, 80)}"`));
  }
}
console.log(`\n${rows.length} dòng nguồn · ${rows.length - noLink} có link · ${dead} link hỏng · câu trích khớp ${okQuote}, không khớp ${badQuote} · số trang ${pages} · ghi "từ trí nhớ" ${memory}`);
if (noLink || dead || badQuote || pages) console.log("→ Sửa các dòng ⚠/✗ (tra web, mở trang, chép câu trích đúng) rồi chạy lại. Chưa sạch thì chưa tạo giọng.");
else console.log("✔ Nguồn đạt.");
