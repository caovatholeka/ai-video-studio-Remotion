// CỔNG KIỂM dây chuyền VIDEO AI (skill video-ai). Không gọi Muse; chỉ đọc file.
//   node scripts/ai/kiem.mjs <de-tai>                 → đề tài + nhân vật + kịch bản mọi tập
//   node scripts/ai/kiem.mjs <de-tai> --tap=tap-01    → một tập
//   node scripts/ai/kiem.mjs <de-tai> --clip          → thêm: đủ clip, đúng khổ, đủ dài
// Thoát mã 1 khi có lỗi.
import { spawnSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { ROOT } from "../paths.mjs";
import { canhCua, CHE_DO, cheDoCua, clipsCua, doc, khungCua, loadDeTai } from "./du-an.mjs";

const slug = process.argv[2];
if (!slug) throw new Error("Dùng: node scripts/ai/kiem.mjs <de-tai> [--tap=tap-01] [--clip]");
const chiTap = process.argv.find((a) => a.startsWith("--tap="))?.slice(6);
const coClip = process.argv.includes("--clip");
const { dir, deTai, nv } = loadDeTai(slug);
const E = [];
const W = [];

// Nội dung Muse không tạo (từ chối): máu me, trẻ em, hai đạo quân giáp chiến. Chỉ kiểm LỜI MÔ TẢ hình (mota, moTa), không kiểm lời đọc.
const CAM = [
  [/\b(blood|bloody|bleed|gore|gory|wound|corpse|dead bod|decapitat|behead|sever(ed|ing|s)?b|massacre|slaughter|execution|impale|stab(s|bed|bing)?b)/i, "máu me / thương tích / giết chóc"],
  [/máu|xác chết|chặt đầu|thảm sát|hành quyết|đâm xuyên/i, "máu me / thương tích / giết chóc"],
  [/\b(child|children|kid|kids|boy|girl|baby|babies|infant|toddler|teen|teenager|minor)\b/i, 'trẻ em (người lớn trẻ thì viết "young man" / "young woman")'],
  [/trẻ em|em bé|cậu bé|cô bé|đứa trẻ|trẻ con/i, "trẻ em"],
  [/\b(two armies (clash|collide|fight|charge|battle)|armies (clash|collide)|army against army|armies? (charging|crashing) into each other|full[- ]scale battle|battle between (two )?(armies|forces)|massive battle)/i, "hai đạo quân lao vào nhau (Muse không tạo) — giữ đội quân ở HẬU CẢNH, máy tập trung vào một người / một cặp đấu / nhóm nhỏ ở tiền cảnh"],
  [/hai đạo quân (lao|xông|giáp|đánh)|đại chiến/i, "hai đạo quân lao vào nhau — giữ quân ở hậu cảnh, tiền cảnh là nhóm nhỏ / cá nhân"],
];
const cam = (txt, tag) => {
  for (const [re, ly] of CAM) if (re.test(txt ?? "")) E.push(`${tag}: lời mô tả có "${(txt.match(re) ?? [""])[0]}" — ${ly}`);
};

// ── đề tài: số tập chốt trước ──
for (const f of ["tieuDe", "phongCach", "boiCanh"]) if (!deTai[f]) E.push(`de-tai.json: thiếu "${f}"`);
if (!Number.isInteger(deTai.soTap) || deTai.soTap < 1) E.push('de-tai.json: "soTap" (số video của đề tài) phải chốt trước khi làm');
if ((deTai.tap ?? []).length !== deTai.soTap) E.push(`de-tai.json: có ${(deTai.tap ?? []).length} tập trong "tap" nhưng soTap = ${deTai.soTap}`);
for (const t of deTai.tap ?? []) for (const f of ["id", "ten", "noiDung", "phut"]) if (t[f] === undefined) E.push(`tập ${t.id ?? "?"}: thiếu "${f}"`);
if (typeof deTai.suThat !== "boolean") E.push('de-tai.json: thiếu "suThat" (true = sự thật, cần nguồn)');
if (deTai.suThat) {
  const nguon = path.join(dir, "NGUON.md");
  if (!existsSync(nguon)) E.push(`chưa có du-an-ai/${slug}/NGUON.md (mục "## Nguồn": dữ kiện — URL — "câu trích")`);
  else {
    const r = spawnSync(process.execPath, [path.join(ROOT, "scripts/kiem-nguon.mjs"), nguon], { encoding: "utf8" });
    if (!/✔ Nguồn đạt/.test(r.stdout)) E.push(`kiem-nguon NGUON.md chưa đạt:\n      ${r.stdout.trim().split("\n").slice(-6).join("\n      ")}`);
  }
}

// ── nhân vật: mô tả cố định, ảnh tham chiếu, người dùng duyệt ──
const NV = nv.nhanVat ?? {};
if (!Object.keys(NV).length) E.push("nhan-vat.json: chưa có nhân vật nào");
for (const [id, n] of Object.entries(NV)) {
  if (!n.ten) E.push(`nhân vật ${id}: thiếu "ten"`);
  if (!n.moTa || n.moTa.length < 80) E.push(`nhân vật ${id}: "moTa" (tiếng Anh) cần ≥ 80 ký tự: tuổi, khuôn mặt, tóc, râu, trang phục, màu, vũ khí`);
  cam(n.moTa, `nhân vật ${id}`);
  const anh = path.join(ROOT, "public", n.anh ?? `ai/${slug}/nhan-vat/${id}.png`);
  if (!existsSync(anh)) E.push(`nhân vật ${id}: chưa có ảnh tham chiếu — node scripts/ai/nhan-vat.mjs ${slug}`);
  // "tuDuyet": true trong de-tai.json = người dùng giao agent tự soát ảnh nhân vật (duyetBoi "tu-dong"), không dừng hỏi
  else if (!(n.duyetBoi === "nguoi-dung" || (deTai.tuDuyet === true && n.duyetBoi === "tu-dong"))) E.push(`nhân vật ${id}: CHỜ NGƯỜI DÙNG DUYỆT ảnh tham chiếu (gửi ảnh ghép, chỉ ghi "duyetBoi": "nguoi-dung" khi người dùng đồng ý)`);
}

// ── kịch bản từng tập: CẢNH KỂ CHUYỆN (đoạn thuyết minh liền mạch) → các clip 10 giây ──
// Ngôn ngữ lời đọc: "vi" (mặc định) hoặc "en-US"/"en-GB" (de-tai.json: "language"). Tiếng Anh đếm TỪ, đọc ~2,5 từ/giây (Kokoro am_michael).
const lang = String(deTai.language ?? deTai.ngonNgu ?? "vi");
const EN = /^en/i.test(lang);
const AM_GIAY = EN ? 2.5 : 3.6; // âm tiết (vi) hoặc từ (en) / giây của giọng đọc
const AM_MIN = EN ? 30 : 45; // lời tối thiểu của một cảnh nội dung
const AM_MAX = EN ? 180 : 260;
const CHAO = EN ? /\b(welcome|hello)\b/i : /xin chào|chào (các )?bạn|chào mừng/i;
const CAM_ON = EN ? /\bthank(s| you)?\b/i : /cảm ơn/i;
const MOI = EN ? /\b(subscribe|follow)\b/i : /đăng ký|theo dõi|kênh/i;
const MOI_SHORT = EN ? /\b(subscribe|follow|full (video|film|episode)|watch)\b/i : /(theo dõi|đăng ký|xem (tiếp|bản đầy đủ)|kênh)/i;
const amTiet = (t) => (t ?? "").trim().split(/\s+/).filter(Boolean).length;
for (const t of (deTai.tap ?? []).filter((x) => !chiTap || x.id === chiTap)) {
  const kb = doc(path.join(dir, t.id, "kich-ban.json"));
  if (!kb) {
    E.push(`${t.id}: chưa có ${t.id}/kich-ban.json`);
    continue;
  }
  const can = ["dai", ...Array.from({ length: t.soShort ?? 0 }, (_, i) => `short-${i + 1}`)];
  for (const b of can) if (!kb.ban?.[b]) E.push(`${t.id}: thiếu bản "${b}"`);
  for (const [b, ban] of Object.entries(kb.ban ?? {})) {
    const tag = `${t.id}/${b}`;
    const scenes = canhCua(ban);
    const list = clipsCua(ban);
    if (!scenes.length) E.push(`${tag}: chưa có cảnh`);
    if (scenes.some((s) => !Array.isArray(s.clip) || s.mota)) E.push(`${tag}: kịch bản kiểu cũ (mỗi cảnh một câu + một clip) — viết lại theo CẢNH KỂ CHUYỆN: mỗi cảnh một đoạn "loi" liền mạch + mảng "clip" (skill video-ai B2)`);
    // lời chào / lời kết
    const dau = scenes[0], cuoi = scenes[scenes.length - 1];
    if (b === "dai") {
      if (dau && (dau.loai !== "mo-dau" || !CHAO.test(dau.loi ?? ""))) E.push(`${tag}: cảnh đầu phải là "loai": "mo-dau" có LỜI CHÀO (${EN ? "Welcome…" : "Xin chào…"}), giới thiệu chủ đề và câu hỏi gây tò mò`);
      if (cuoi && (cuoi.loai !== "ket" || !CAM_ON.test(cuoi.loi ?? "") || !MOI.test(cuoi.loi ?? ""))) E.push(`${tag}: cảnh cuối phải là "loai": "ket": đúc kết, CẢM ƠN và mời đăng ký/theo dõi kênh`);
    } else if (cuoi && !MOI_SHORT.test(cuoi.loi ?? "")) W.push(`${tag}: short nên kết bằng câu mời xem bản đầy đủ / theo dõi kênh`);
    let tong = 0;
    for (const s of scenes) {
      const st = `${tag}/${s.id}`;
      const am = amTiet(s.loi);
      const giay = am / AM_GIAY;
      tong += Math.max(giay, (s.clip?.length ?? 1) * 10);
      if (!s.loi?.trim()) E.push(`${st}: thiếu "loi" (đoạn thuyết minh của cảnh)`);
      // kể chuyện, không phải phụ đề: cảnh nội dung có đoạn văn đủ dài (≥ 2 câu), không gói nhiều năm vào một câu
      if (s.loai !== "mo-dau" && s.loai !== "ket" && b === "dai") {
        if (am < AM_MIN) E.push(`${st}: lời ${am} ${EN ? "từ" : "âm tiết"} (~${giay.toFixed(0)}s) — quá ngắn cho một cảnh kể chuyện; kể đủ: chuyện gì, vì sao, diễn ra thế nào, kết quả (≥ ${AM_MIN})`);
        if ((s.loi ?? "").split(/[.!?…]+/).filter((x) => x.trim()).length < 2) E.push(`${st}: lời chỉ một câu — cảnh kể chuyện cần ≥ 2 câu nối ý`);
      }
      if (am > AM_MAX) E.push(`${st}: lời ${am} ${EN ? "từ" : "âm tiết"} (~${giay.toFixed(0)}s) — quá dài cho một cảnh, tách thành 2 cảnh`);
      if (/\bnăm (một|hai|ba|bốn|năm|sáu|bảy|tám|chín) (trăm|nghìn|ngàn)\b/i.test(s.loi ?? "")) E.push(`${st}: năm viết bằng chữ — ghi chữ số (544), giọng đọc tự đọc`);
      // số clip do agent quyết, nhưng phải đủ phủ lời: mỗi clip 10 giây (chậm lại được tới ~13 giây), không thừa nhiều (thừa = lặng)
      const n = s.clip?.length ?? 0;
      if (!n) E.push(`${st}: chưa có clip nào`);
      else {
        if (n * 13 < giay) E.push(`${st}: lời ~${giay.toFixed(0)}s mà chỉ ${n} clip (${n * 10}s) — cần ≥ ${Math.ceil(giay / 12)} clip`);
        // "khoangLang": số giây CỐ Ý để hình + nhạc tự kể (không lời) — ghi rõ trong kịch bản, cổng mới cho phép thừa hình
        const lang2 = Number(s.khoangLang ?? 0);
        if (n * 10 > giay + 8 + lang2) E.push(`${st}: ${n} clip (${n * 10}s) cho lời ~${giay.toFixed(0)}s${lang2 ? ` + khoảng lặng ${lang2}s` : ""} — thừa hình, bớt clip, kể thêm, hoặc ghi "khoangLang" nếu cố ý để hình và nhạc tự kể`);
      }
    }
    if (b === "dai" && t.phut && Math.abs(tong - t.phut * 60) / (t.phut * 60) > 0.25) W.push(`${tag}: ~${(tong / 60).toFixed(1)} phút, mục tiêu ${t.phut} phút`);
    if (b !== "dai" && tong > 95) E.push(`${tag}: short ~${tong.toFixed(0)}s — giữ ≤ 60–90 giây`);
    const ids = new Set();
    const motaDaDung = new Set();
    list.forEach((c, i) => {
      const ct = `${tag}/${c._canh}/${c.id}`;
      if (ids.has(c.id)) E.push(`${ct}: trùng id clip`);
      ids.add(c.id);
      if (!c.mota || c.mota.length < 60) E.push(`${ct}: "mota" (tiếng Anh, ≥ 60 ký tự): ai, làm gì, ở đâu, cầm gì, góc máy, ánh sáng`);
      cam(c.mota, ct);
      // cảnh GIAO TRANH ("giaoTranh": true): đội quân vẫn phải có trên hình (hậu cảnh) + máy tập trung vào nhóm nhỏ / cá nhân (tiền cảnh)
      if (c.giaoTranh) {
        if (!/\b(background|behind (them|him|her)|in the distance|far behind|rear)\b/i.test(c.mota ?? "") || !/\b(army|armies|troops|ranks|soldiers|warriors|banners|host)\b/i.test(c.mota ?? ""))
          E.push(`${ct}: cảnh giao tranh phải có ĐỘI QUÂN ở hậu cảnh (vd "in the background, ranks of Liang soldiers and banners advance through dust, out of focus")`);
        if (!/\b(foreground|in focus|sharp focus|close-up|medium shot|duel|one soldier|two soldiers|three soldiers|small group|a few soldiers|single)\b/i.test(c.mota ?? ""))
          E.push(`${ct}: cảnh giao tranh phải nói rõ máy TẬP TRUNG vào ai ở tiền cảnh (một người, một cặp đấu, nhóm nhỏ)`);
      } else if (/\b(battles?|fights?|fighting|clash(es)?|combat|charg(e|es|ing)|skirmish|duel)\b/i.test(c.mota ?? "")) W.push(`${ct}: có đánh nhau — ghi "giaoTranh": true để cổng kiểm đủ đội quân hậu cảnh + tiêu điểm tiền cảnh`);
      // nhóm (lính, dân) phải hiện ĐÔNG người, không phải một người như ảnh tham chiếu
      for (const id of c.nhanVat ?? []) if (NV[id]?.nhom && !/\b(soldiers|troops|ranks|warriors|villagers|men|people|crowd|squad|group|column|line of|row of|army|several|many|dozens)\b/i.test(c.mota ?? "")) E.push(`${ct}: có nhóm "${id}" nhưng "mota" không nói có nhiều người — ghi rõ "several/many ${NV[id].tenEn ?? "soldiers"}…", ảnh tham chiếu chỉ là đồng phục`);
      if (c._k > 0 && typeof c.noi !== "boolean") E.push(`${ct}: clip thứ ${c._k + 1} của cảnh phải ghi "noi": true (lấy khung cuối clip trước, hình chảy liền — cùng hành động/cùng chỗ) hoặc "noi": false (cắt sang góc, người, chỗ khác) tuỳ lời đang kể`);
      if (c._k === 0 && c.noi === true && i > 0) W.push(`${ct}: clip đầu cảnh nối từ clip cuối cảnh trước — chỉ nên làm khi hai cảnh liền mạch`);
      if (c.cheDo && !CHE_DO.includes(c.cheDo)) E.push(`${ct}: cheDo "${c.cheDo}" sai (${CHE_DO.join(" | ")})`);
      const cd = cheDoCua(list, i);
      if (cd.startsWith("khung-dau") && i === 0 && !c.khungDau) E.push(`${ct}: chế độ ${cd} ở clip đầu bản — không có clip trước; ghi "khungDau": "<ảnh>" hoặc đổi cheDo`);
      if (cd.includes("tham-chieu") && !(c.nhanVat ?? []).length) E.push(`${ct}: chế độ ${cd} nhưng clip không có nhân vật nào`);
      if (c.khungDau && !existsSync(path.join(ROOT, c.khungDau))) E.push(`${ct}: khungDau "${c.khungDau}" không có`);
      for (const id of c.nhanVat ?? []) if (!NV[id]) E.push(`${ct}: nhân vật "${id}" chưa có trong nhan-vat.json`);
      // clip trùng hệt clip khác trong cùng bản = hình lặp
      const key = (c.mota ?? "").toLowerCase().replace(/\W+/g, " ").trim();
      if (key && motaDaDung.has(key)) E.push(`${ct}: lời mô tả trùng hệt một clip khác trong cùng bản — mỗi clip một việc khác`);
      motaDaDung.add(key);
      if (coClip) {
        const f = path.join(ROOT, "public/ai", slug, t.id, b, `${c.id}.mp4`);
        if (c.lamLai) E.push(`${ct}: đang chờ tạo lại hoặc duyệt prompt nối — hoàn thành B3 trước khi dựng`);
        if (!existsSync(f)) {
          E.push(`${ct}: chưa có clip — node scripts/ai/canh.mjs ${slug} --tap=${t.id} --ban=${b}`);
          return;
        }
        const p = spawnSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height:format=duration", "-of", "json", f], { encoding: "utf8" });
        const j = JSON.parse(p.stdout || "{}");
        const w = j.streams?.[0]?.width, h = j.streams?.[0]?.height, d = Number(j.format?.duration ?? 0);
        if (d < 3) E.push(`${ct}: clip chỉ ${d.toFixed(1)}s`);
        if (w && h && (khungCua(b) === "9:16") !== h > w) E.push(`${ct}: clip ${w}×${h} sai khổ ${khungCua(b)} — làm lại clip này`);
        const truoc = i > 0 && path.join(ROOT, "public/ai", slug, t.id, b, `${list[i - 1].id}.mp4`);
        if (cd.startsWith("khung-dau") && !c.khungDau && truoc && existsSync(truoc) && statSync(truoc).mtimeMs > statSync(f).mtimeMs) E.push(`${ct}: nối tiếp ${list[i - 1].id} nhưng clip trước đã làm lại sau — chạy lại canh.mjs và soát ảnh nối mới`);
      }
    });
  }
}
for (const w of W) console.log("⚠ " + w);
for (const e of E) console.log("✖ " + e);
if (E.length) {
  console.log(`\n✖ CHƯA ĐẠT: ${E.length} lỗi`);
  process.exit(1);
}
console.log(`\n✔ Đạt${coClip ? " (cả clip)" : ""}.`);
