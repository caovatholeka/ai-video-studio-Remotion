// Chia một câu phụ đề thành các dòng ≤ maxChars để hiện MỘT DÒNG mỗi lúc.
// Chọn chỗ ngắt tối ưu cho cả câu (quy hoạch động): các dòng dài gần bằng nhau, ưu tiên ngắt sau dấu câu,
// tránh dòng quá ngắn và tránh ngắt sau từ nối/từ chỉ lượng ("các", "của", "và", "những"…).
export type Word = { text: string; start: number; end: number };

const STRONG = /[.!?…]["”)]?$/;
const SOFT = /[,;:]["”)]?$/;
// từ không nên đứng cuối dòng (nó đi với từ sau)
const GLUE = new Set(
  "các những mọi một hai ba vài nhiều mấy của và với cho từ tới đến ở tại trong ngoài trên dưới về là thì mà nhưng hay hoặc bởi vì nên để khi nếu rằng như cũng đã đang sẽ được bị rất này đó ấy người ông bà anh chị cô chú vua nhà thời năm ngày tháng thế kỷ con cái chiếc".split(" "),
);

export const splitWords = (words: Word[], maxChars = 44): Word[][] => {
  const n = words.length;
  if (!n) return [];
  const L = words.map((w) => w.text.length);
  const total = L.reduce((a, b) => a + b, 0) + n - 1;
  if (total <= maxChars) return [words];
  const lines = Math.ceil(total / maxChars);
  const target = total / lines;
  const lineLen = (i: number, j: number) => L.slice(i, j).reduce((a, b) => a + b, 0) + (j - i - 1);
  const cost = (i: number, j: number, last: boolean) => {
    const len = lineLen(i, j);
    let c = ((len - target) / target) ** 2 * 100 + 40; // lệch độ dài + phí mỗi dòng
    if (len < 14 && !(i === 0 && last)) c += 120; // dòng quá ngắn
    if (!last) {
      const end = words[j - 1].text;
      if (STRONG.test(end)) c -= 60;
      else if (SOFT.test(end)) c -= 35;
      else if (GLUE.has(end.toLowerCase())) c += 45;
    }
    return c;
  };
  const best = new Array(n + 1).fill(Infinity);
  const from = new Array(n + 1).fill(-1);
  best[0] = 0;
  for (let j = 1; j <= n; j++)
    for (let i = j - 1; i >= 0; i--) {
      if (lineLen(i, j) > maxChars && j - i > 1) break;
      const c = best[i] + cost(i, j, j === n);
      if (c < best[j]) (best[j] = c), (from[j] = i);
    }
  const out: Word[][] = [];
  for (let j = n; j > 0; j = from[j]) out.unshift(words.slice(from[j], j));
  return out;
};

// Mốc thời gian cho từng dòng: dòng bắt đầu khi từ đầu tiên của nó được đọc (Whisper); dòng đầu/cuối bám mốc câu.
// Không có mốc từ → chia thời gian câu theo số ký tự.
export const splitCue = (cue: { start: number; end: number; text: string; words?: Word[] }, maxChars = 44) => {
  let words = cue.words?.length ? cue.words : undefined;
  if (!words) {
    const toks = cue.text.split(/\s+/).filter(Boolean);
    const total = toks.reduce((a, t) => a + t.length + 1, 0);
    let acc = 0;
    words = toks.map((t) => {
      const s = cue.start + ((cue.end - cue.start) * acc) / total;
      acc += t.length + 1;
      return { text: t, start: Math.round(s), end: Math.round(cue.start + ((cue.end - cue.start) * acc) / total) };
    });
  }
  const groups = splitWords(words, maxChars);
  return groups.map((g, i) => ({
    start: i === 0 ? cue.start : g[0].start,
    end: i === groups.length - 1 ? cue.end : groups[i + 1][0].start,
    words: g,
  }));
};
