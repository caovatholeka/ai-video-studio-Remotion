// Chuẩn hoá văn bản tiếng Việt TRƯỚC khi đưa vào TTS: đọc số thành chữ, bỏ ký tự lạ.
// Phụ đề vẫn giữ chữ số ("Năm 938"); chỉ câu ĐỌC ("say") được chuẩn hoá.
//   node scripts/voice/vi-text.mjs "Năm 938, hơn 1.000 năm, 25% quân"   → thử nhanh

const DIGIT = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"];

// Đọc 0..999. `full` = nhóm không đứng đầu (cần "không trăm", "linh").
const readTriple = (n, full) => {
  const h = Math.floor(n / 100), t = Math.floor((n % 100) / 10), u = n % 10;
  const out = [];
  if (h > 0 || full) out.push(DIGIT[h], "trăm");
  if (t === 0) {
    if (u > 0 && (h > 0 || full)) out.push("linh");
  } else if (t === 1) out.push("mười");
  else out.push(DIGIT[t], "mươi");
  if (u > 0) {
    if (u === 1 && t >= 2) out.push("mốt");
    else if (u === 5 && t >= 1) out.push("lăm");
    else if (u === 4 && t >= 2) out.push("tư");
    else out.push(DIGIT[u]);
  }
  return out.join(" ");
};

export const readNumber = (num) => {
  let n = Math.floor(Math.abs(Number(num)));
  if (n === 0) return "không";
  const units = ["", "nghìn", "triệu", "tỷ"];
  const groups = [];
  while (n > 0) {
    groups.push(n % 1000);
    n = Math.floor(n / 1000);
  }
  const parts = [];
  for (let i = groups.length - 1; i >= 0; i--) {
    const g = groups[i];
    if (g === 0) continue;
    const isLead = i === groups.length - 1;
    parts.push(readTriple(g, !isLead) + (units[i % 4] ? " " + units[i % 4] : ""));
    if (i >= 4 && i % 4 === 0) parts.push("tỷ");
  }
  return parts.join(" ").replace(/\s+/g, " ").trim();
};

export const normalizeVi = (text) => {
  let s = text.normalize("NFC");
  s = s.replace(/(\d+)\s*%/g, (_, n) => `${n} phần trăm`);
  s = s.replace(/(\d{1,3}(?:\.\d{3})+)(?![\d,])/g, (m) => m.replace(/\./g, "")); // 1.000 → 1000
  s = s.replace(/(\d+),(\d+)/g, (_, a, b) => `${readNumber(a)} phẩy ${b.split("").map((d) => DIGIT[+d]).join(" ")}`);
  s = s.replace(/(\d+)\s*[-–]\s*(\d+)/g, (_, a, b) => `${readNumber(a)} đến ${readNumber(b)}`);
  s = s.replace(/\d+/g, (m) => readNumber(m));
  s = s.replace(/[“”"«»]/g, "").replace(/…/g, "...").replace(/\s+/g, " ").trim();
  return s;
};

if (process.argv[1]?.endsWith("vi-text.mjs")) {
  const samples = process.argv.slice(2).length ? process.argv.slice(2) : ["Năm 938", "939", "1000", "1005", "21", "15", "24", "105", "2026", "1.000.000", "25%", "3,5", "938-939"];
  for (const x of samples) console.log(`${x.padEnd(14)} → ${normalizeVi(x)}`);
}
