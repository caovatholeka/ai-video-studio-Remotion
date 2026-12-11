// CỔNG KIỂM của vai ĐẠO DIỄN (skill doi-ngu, B-020): đọc src/videos/<slug>/phan-canh.json đối chiếu kichban.json.
//   node scripts/kiem-phan-canh.mjs <slug>                 → kiểm danh sách khung
//   node scripts/kiem-phan-canh.mjs <slug> --file=x.json    → kiểm một file khác trong thư mục video (vd phan-canh-C.json)
//   node scripts/kiem-phan-canh.mjs <slug> --code           → thêm: khung "tu-dung" đã có component trong scenes/*.tsx chưa
//   node scripts/kiem-phan-canh.mjs <slug> --chuong=<phase>  → chỉ kiểm các cảnh của một chương (đạo diễn chương làm song song)
//   node scripts/kiem-phan-canh.mjs <slug> --tu-dong        → DÂY CHUYỀN TỰ ĐỘNG (skill day-chuyen): mọi cảnh báo thành lỗi,
//                                                            chỉ khung có "coY": "<lý do>" mới được giữ; mức sàn trong scripts/lib/san.mjs
// LỖI (✖, thoát mã 1) = phải sửa. CẢNH BÁO (⚠) = được giữ nếu khung đó ghi "lyDo" (chế độ thường).
// Có thư mục khung/ (mỗi chương một file) thì gộp vào phan-canh.json trước khi kiểm (scripts/lib/plan.mjs).
// Không có luật cứng "x giây đổi khung" (KN-008); chỉ chặn những thứ đã làm hỏng video thật (KN-013, KN-019, KN-023).
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { loadPlan } from "./lib/plan.mjs";
import { sanCho } from "./lib/san.mjs";
import { ROOT } from "./paths.mjs";

const slug = process.argv[2];
if (!slug) throw new Error("Dùng: node scripts/kiem-phan-canh.mjs <slug> [--file=phan-canh.json] [--code]");
const fileArg = process.argv.find((a) => a.startsWith("--file="))?.slice(7) ?? "phan-canh.json";
const withCode = process.argv.includes("--code");
const strict = process.argv.includes("--tu-dong");
const onlyPhase = process.argv.find((a) => a.startsWith("--chuong="))?.slice(9);
const dir = path.join(ROOT, "src/videos", slug);
const k = JSON.parse(readFileSync(path.join(dir, "kichban.json"), "utf8"));
const { plan, planPath, loi: mergeErr } = loadPlan(slug, { file: fileArg });
const SAN = sanCho(k.genre); // mức chung + chỉnh theo thể loại (scripts/lib/san.mjs)
const phaseOf = Object.fromEntries(k.scenes.map((s) => [s.id, s.phase ?? "-"]));
if (onlyPhase && !k.scenes.some((s) => s.phase === onlyPhase)) throw new Error(`kichban.json không có cảnh nào phase "${onlyPhase}" (có: ${[...new Set(Object.values(phaseOf))].join(", ")})`);

const MAU = JSON.parse(readFileSync(path.join(ROOT, "src/kit/shots/mau.json"), "utf8"));
const costumesSrc = readFileSync(path.join(ROOT, "src/kit/characters/bust/costumes.ts"), "utf8");
const COSTUMES = new Set([...costumesSrc.matchAll(/^ {2}([A-Za-z]\w*): \{/gm)].map((m) => m[1]));
const PLACES = new Set(MAU.places);
const CO = ["toan", "trung", "can", "dacTa"];
// cảnh diễn = khung tự dựng hoặc mẫu diễn dựng sẵn (TranDanh: trận đánh bằng nhân vật kit)
const DIEN_MAU = ["tu-dung", "TranDanh"];
const isDien = (kh) => DIEN_MAU.includes(kh.mau);
const MAY = ["dung", "day-vao", "keo-ra", "lia-trai", "lia-phai", "rung"];

const errors = [];
const warns = [];
const err = (id, m) => errors.push(`✖ ${id}: ${m}`);
// chế độ thường: lyDo che cảnh báo; chế độ tự động: mọi khung đều có lyDo nên chỉ "coY" mới che
const warn = (kh, m) => ((strict ? kh?.coY : kh?.lyDo) ? null : warns.push(`⚠ ${kh?.id ?? "-"}: ${m}${kh ? (strict ? ' (cố ý thì ghi "coY": "<lý do>")' : " (ghi lyDo nếu cố ý)") : ""}`));
for (const m of mergeErr) err("khung/", m);

// ── nhân vật, địa điểm ──
for (const [id, nv] of Object.entries(plan.nhanVat ?? {})) {
  if (!COSTUMES.has(nv.costume)) err(`nhanVat.${id}`, `trang phục "${nv.costume}" không có trong costumes.ts`);
  if (!nv.dauHieu || nv.dauHieu.length < 2) warns.push(`⚠ nhanVat.${id}: nên ghi ≥ 2 dấu hiệu nhận diện (dao-dien-hinh-anh mục 5)`);
}
for (const [id, d] of Object.entries(plan.diaDiem ?? {})) if (!PLACES.has(d.place)) err(`diaDiem.${id}`, `place "${d.place}" không có (có: ${[...PLACES].join(", ")})`);

const khung = (plan.khung ?? []).filter((x) => !onlyPhase || phaseOf[x.canh] === onlyPhase);
if (!khung.length) err("khung", onlyPhase ? `chương "${onlyPhase}" chưa có khung nào` : "chưa có khung nào");
const ids = new Set();
for (const kh of khung) {
  if (ids.has(kh.id)) err(kh.id, "trùng id");
  ids.add(kh.id);
  if (!MAU.shots[kh.mau] && kh.mau !== "tu-dung") err(kh.id, `mẫu "${kh.mau}" không có (có: ${Object.keys(MAU.shots).join(", ")}, tu-dung)`);
  if (kh.co && !CO.includes(kh.co)) err(kh.id, `co "${kh.co}" sai (toan|trung|can|dacTa)`);
  if (!kh.co) err(kh.id, "thiếu cỡ cảnh (co)");
  if (kh.may && !MAY.includes(kh.may)) err(kh.id, `may "${kh.may}" sai (${MAY.join("|")})`);
  if (kh.diaDiem && !plan.diaDiem?.[kh.diaDiem]) err(kh.id, `địa điểm "${kh.diaDiem}" chưa khai trong diaDiem`);
  for (const nv of kh.nhanVat ?? []) if (!plan.nhanVat?.[nv.id]) err(kh.id, `nhân vật "${nv.id}" chưa khai trong nhanVat`);
  const req = MAU.shots[kh.mau]?.can ?? [];
  for (const r of req) {
    const has = kh.props?.[r] !== undefined || (r === "place" && kh.diaDiem);
    if (!has) err(kh.id, `mẫu ${kh.mau} cần props.${r}`);
  }
  if (kh.mau === "tu-dung" && !kh.lyDo) err(kh.id, "khung tự dựng phải ghi lyDo (cảnh diễn này cho thấy chuyện gì)");
  // cảnh diễn: nhịp hành động theo giây từ đầu khung — anh-khung chụp một ảnh mỗi nhịp để người soát thấy chuyện xảy ra
  if (strict && isDien(kh)) {
    const d = kh.dien ?? [];
    if (d.length < SAN.nhipDienMin) err(kh.id, `cảnh diễn cần "dien": ≥ ${SAN.nhipDienMin} nhịp [{ "at": giây, "viec": "ai làm gì / chuyện gì xảy ra" }] (trước → biến cố → sau)`);
    d.forEach((x, i) => {
      if (!(x.at >= 0 && x.at <= kh.den - kh.tu + 0.05) || !x.viec) err(kh.id, `dien[${i}]: cần "at" trong khung và "viec"`);
      if (i && !(x.at > d[i - 1].at)) err(kh.id, `dien[${i}]: "at" phải tăng dần`);
    });
  }
  // thoại: lời nhân vật do biên kịch viết ("bubbles" của cảnh), đạo diễn chỉ đặt vào khung — không tự viết lời mới
  const bubbles = (k.scenes.find((s) => s.id === kh.canh)?.bubbles ?? []).map((b) => b.text);
  for (const b of kh.thoai ?? []) {
    if (!bubbles.includes(b.text)) err(kh.id, `thoại "${String(b.text).slice(0, 40)}" không có trong bubbles của cảnh "${kh.canh}" — chép đúng lời biên kịch viết`);
    if (!(b.den > b.tu) || b.tu < 0 || b.den > kh.den - kh.tu + 0.05) err(kh.id, `thoại "${String(b.text).slice(0, 30)}": tu/den phải nằm trong khung (giây từ đầu khung)`);
  }
  // ≥ 3 người cùng cỡ = xếp hàng (KN-023)
  // BẢN ĐỒ: nhãn trùng chữ hoặc đặt chồng lên nhau (chữ đè chữ — kiem-chu không thấy được)
  if (kh.mau === "MapShot" && kh.props?.bbox) {
    const [[w, sLat], [e, nLat]] = kh.props.bbox;
    const my = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
    const kx = 1800 / (e - w), ky = 960 / (my(nLat) - my(sLat)), kk = Math.min(kx, ky); // fit như makeGeo
    const at = ([lon, lat]) => [(lon - w) * kk, (my(nLat) - my(lat)) * kk * (180 / Math.PI)];
    const nhan = [...(kh.props.labels ?? []).map((l) => ({ t: l.text, p: l.lonlat })), ...(kh.props.markers ?? []).filter((m) => m.label).map((m) => ({ t: m.label, p: m.lonlat, side: m.side ?? "duoi" }))];
    const seenT = {};
    for (const x of nhan) {
      if (seenT[x.t]) warn(kh, `bản đồ ghi "${x.t}" hai lần (labels và markers) — giữ một`);
      seenT[x.t] = 1;
    }
    for (let i = 0; i < nhan.length; i++)
      for (let j = i + 1; j < nhan.length; j++) {
        const [a1, b1] = at(nhan[i].p), [a2, b2] = at(nhan[j].p);
        if (Math.hypot(a1 - a2, b1 - b2) < 90 && nhan[i].side === nhan[j].side) warn(kh, `nhãn "${nhan[i].t}" và "${nhan[j].t}" quá gần nhau trên bản đồ — dùng side khác nhau (tren/duoi/trai/phai) hoặc nới bbox`);
      }
  }
  // Portrait: 1 người chính + người phụ mờ phía sau (props.others) — không phải xếp hàng
  if ((kh.nhanVat?.length ?? 0) >= 3 && !["Crowd", "Cards", "Portrait"].includes(kh.mau)) warn(kh, `${kh.nhanVat.length} nhân vật trong một khung "${kh.mau}" — dễ thành xếp hàng; dùng Crowd/Cards hoặc tách khung`);
  // thẻ ô 0 + ô 2 mà giữa không có gì = khoảng trống lớn giữa màn hình (thu-khung-d k105, k202)
  if (kh.mau === "Cards") {
    const slots = new Set((kh.props?.people ?? []).map((p) => p.slot));
    if (slots.size === 2 && !slots.has(1) && !kh.props?.stamps?.length && !kh.props?.corner) warn(kh, "thẻ người ở ô 0 và ô 2, ô giữa trống — thêm stamps (con dấu ở giữa, vd tên quan hệ), người thứ 3, hoặc dùng ô 0+1");
  }
}

// ── phủ thời gian từng cảnh ──
const fps = k.fps;
const lens = [];
for (const sc of k.scenes.filter((s) => !onlyPhase || s.phase === onlyPhase)) {
  const list = khung.filter((x) => x.canh === sc.id).sort((a, b) => a.tu - b.tu);
  if (!list.length) {
    if (strict) err(sc.id, "cảnh chưa có khung nào");
    continue; // chế độ thường: cảnh chưa thuộc phạm vi phiếu
  }
  const dur = sc.durationInFrames / fps;
  if (Math.abs(list[0].tu) > 0.05) err(list[0].id, `cảnh "${sc.id}" phải có khung bắt đầu từ 0 (đang ${list[0].tu})`);
  for (let i = 0; i < list.length; i++) {
    const a = list[i];
    if (!(a.den > a.tu)) err(a.id, `den (${a.den}) phải lớn hơn tu (${a.tu})`);
    const b = list[i + 1];
    if (b && Math.abs(b.tu - a.den) > 0.05) err(b.id, `hở/chồng ${(b.tu - a.den).toFixed(2)}s với khung trước (${a.id} kết thúc ${a.den})`);
    lens.push({ kh: a, len: a.den - a.tu });
  }
  const last = list[list.length - 1];
  if (Math.abs(last.den - dur) > 0.1) err(last.id, `khung cuối phải kết thúc đúng độ dài cảnh ${dur.toFixed(2)}s (đang ${last.den})`);
  sc.cues.forEach((c, ci) => {
    const covering = list.filter((x) => x.tu < c.to && x.den > c.from);
    if (c.khoanhKhac) {
      // dây chuyền tự động: khoảnh khắc là CHUYỆN XẢY RA → phải là cảnh diễn (khung tự dựng có nhịp "dien"), cận mặt không đủ
      const ok = strict ? covering.some((x) => isDien(x) && (x.dien?.length ?? 0) >= SAN.nhipDienMin) : covering.some((x) => x.co === "can" || x.co === "dacTa" || x.mau === "tu-dung" || x.mau === "Artifact");
      if (!ok) err(`${sc.id}#${ci}`, strict ? `khoảnh khắc đắt giá "${c.khoanhKhac.ten}" phải là CẢNH DIỄN: khung "tu-dung" có ≥ ${SAN.nhipDienMin} nhịp "dien" (skill canh-dien)` : `khoảnh khắc đắt giá "${c.khoanhKhac.ten}" chưa có khung cận/đặc tả hoặc khung tự dựng (KN-013)`);
    }
  });
}

// ── CHỮ TRÊN HÌNH không được nói điều lời không nói (T-002: "2879 TCN" không ghi truyền thuyết, công dụng rìu tự suy) ──
// Số, năm, thế kỷ trên hình phải có trong lời → LỖI. Câu dài mà phần lớn chữ không có trong lời → CẢNH BÁO (luôn hiện, lyDo không che).
// Muốn thêm dữ kiện: vai biên kịch đưa vào lời (có nguồn, qua kiem-nguon), hoặc ghi nguồn đã kiểm vào props.nguon của khung.
const norm = (t) => t.toLowerCase().normalize("NFC").replace(/[^\p{L}\p{N}\s]/gu, " ");
const narration = norm(k.scenes.flatMap((s) => [...s.cues.map((c) => c.text), ...(s.bubbles ?? []).map((b) => `${b.speaker ?? ""} ${b.text}`)]).join(" ") + " " + Object.values(plan.nhanVat ?? {}).map((n) => `${n.ten ?? ""} ${n.vai ?? ""}`).join(" "));
const narrWords = new Set(narration.split(/\s+/).filter(Boolean));
const screenTexts = (p = {}) => {
  const out = [];
  const add = (v) => typeof v === "string" && v.trim() && out.push(v);
  for (const key of ["name", "sub", "year", "yearSub", "title", "role", "note"]) add(p[key]);
  for (const n of p.notes ?? []) add(n.text);
  for (const s of p.stamps ?? []) (add(s.text), add(s.sub));
  for (const l of p.labels ?? []) add(l.text);
  for (const m of p.markers ?? []) add(m.label);
  for (const x of p.people ?? []) if (typeof x === "object") (add(x.name), add(x.role));
  if (p.leader) (add(p.leader.name), add(p.leader.role));
  return out;
};
const contentWarns = [];
for (const kh of khung) {
  if (kh.props?.nguon) continue;
  for (const txt of screenTexts(kh.props)) {
    const t = norm(txt);
    const nums = [...t.matchAll(/\d[\d.,]*/g)].map((m) => m[0].replace(/[.,]$/, "")).filter((n) => !narration.includes(n));
    const century = /thế kỷ\s+[ivxlc]+/.test(t) && !narration.includes(t.match(/thế kỷ\s+[ivxlc]+/)[0]);
    if (nums.length || century) err(kh.id, `chữ trên hình "${txt}" có số/niên đại không có trong lời — đưa vào lời (vai biên kịch, có nguồn) hoặc bỏ`);
    const words = t.split(/\s+/).filter(Boolean);
    const miss = words.filter((w) => !narrWords.has(w));
    const hedge = /theo (sử cũ|truyền thuyết|tương truyền)|phỏng đoán|chưa rõ|còn tranh cãi/.test(t); // câu nói độ tin cậy: nên có, không báo
    if (!hedge && words.length >= 5 && miss.length / words.length > 0.5) contentWarns.push(`⚠ ${kh.id}: chữ trên hình "${txt}" nói ý không có trong lời — cần nguồn (props.nguon) hoặc viết lại theo lời`);
  }
}

// ── nhịp và cỡ cảnh toàn bộ ──
for (const { kh, len } of lens) {
  if (len > SAN.mayDungMaxGiay && (!kh.may || kh.may === "dung")) err(kh.id, `khung ${len.toFixed(1)}s mà máy đứng — thành ảnh tĩnh (KN-019); thêm "may" hoặc tách khung`);
  else if (len > SAN.khungMaxGiay) warn(kh, `khung dài ${len.toFixed(1)}s (quá ${SAN.khungMaxGiay}s) — tách theo ý câu`);
}
const n = lens.length;
const close = lens.filter((x) => x.kh.co === "can" || x.kh.co === "dacTa").length;
const sorted = lens.map((x) => x.len).sort((a, b) => a - b);
const med = sorted[Math.floor(n / 2)] ?? 0;
const total = sorted.reduce((a, b) => a + b, 0);
// ── MỨC SÀN THEO TỪNG CHƯƠNG (phase) — video dài thì một chương làm ẩu không bị chương khác che ──
const byPhase = new Map();
for (const x of lens) {
  const p = phaseOf[x.kh.canh];
  if (!byPhase.has(p)) byPhase.set(p, []);
  byPhase.get(p).push(x);
}
const phaseLines = [];
for (const [p, xs] of byPhase) {
  const sec = xs.reduce((a, x) => a + x.len, 0);
  const perMin = xs.length / Math.max(1e-9, sec / 60);
  const closeN = xs.filter((x) => x.kh.co === "can" || x.kh.co === "dacTa").length;
  const maus = new Set(xs.map((x) => x.kh.mau));
  const noFace = xs.filter((x) => ["Artifact", "MapShot", "Establishing", ...DIEN_MAU].includes(x.kh.mau)).length;
  phaseLines.push(`  · ${p}: ${xs.length} khung · ${sec.toFixed(0)}s · ${perMin.toFixed(1)} khung/phút · cận ${Math.round((100 * closeN) / xs.length)}% · ${maus.size} mẫu · ${noFace} khung không phải mặt người`);
  if (sec >= 30 && perMin < SAN.khungPhutMin) warns.push(`⚠ chương "${p}": ${perMin.toFixed(1)} khung/phút (sàn ${SAN.khungPhutMin}) — tách khung theo ý từng câu (KN-019)`);
  if (perMin > SAN.khungPhutMax) warns.push(`⚠ chương "${p}": ${perMin.toFixed(1)} khung/phút (trần ${SAN.khungPhutMax}) — cắt dồn dập, gộp bớt`);
  if (xs.length >= 4 && closeN / xs.length < SAN.canMin) warns.push(`⚠ chương "${p}": chỉ ${Math.round((100 * closeN) / xs.length)}% khung cận/đặc tả (sàn ${SAN.canMin * 100}%; các bản cũ gần 0% — KN-013)`);
  if (xs.length >= 6 && maus.size < SAN.mauKhacMin) warns.push(`⚠ chương "${p}": chỉ ${maus.size} mẫu khung (${[...maus].join(", ")}), sàn ${SAN.mauKhacMin}`);
  if (xs.length >= 4 && noFace < SAN.khongMatMin) warns.push(`⚠ chương "${p}": toàn mặt người — thêm ít nhất một khung Artifact / MapShot / Establishing`);
}
// ── CẢNH DIỄN và CHỐNG LẶP (chế độ tự động) ──
if (strict) {
  const dien = (xs) => xs.filter((x) => isDien(x.kh)).reduce((a, x) => a + x.len, 0);
  const phs = [...byPhase.keys()];
  for (const [p, xs] of byPhase) {
    const sec = xs.reduce((a, x) => a + x.len, 0);
    const dauCuoi = phs.length >= 3 && (p === phs[0] || p === phs[phs.length - 1]);
    if (!dauCuoi && sec >= 45 && !dien(xs)) warns.push(`⚠ chương "${p}": không có cảnh diễn nào — chương nào cũng phải có chuyện XẢY RA trên hình (skill canh-dien)`);
    // một người làm chân dung quá nhiều lần = video "hao hao" (Lý Bí 3p: cùng một mặt 5 lần)
    const dem = {};
    for (const x of xs) if (x.kh.mau === "Portrait" && x.kh.props?.who) dem[x.kh.props.who] = (dem[x.kh.props.who] ?? 0) + 1;
    for (const [w, c] of Object.entries(dem)) if (c > SAN.chanDungLapMax) warns.push(`⚠ chương "${p}": "${w}" làm khung chân dung ${c} lần (trần ${SAN.chanDungLapMax}) — cho nhân vật LÀM việc trong cảnh diễn thay vì đứng nhìn`);
  }
  for (let i = 1; i < lens.length; i++) {
    const a = lens[i - 1].kh, b = lens[i].kh;
    if (a.mau === "Portrait" && b.mau === "Portrait" && a.props?.who && a.props.who === b.props?.who) warn(b, `hai khung chân dung "${b.props.who}" liền nhau`);
  }
  const vat = {};
  for (const { kh } of lens) if (kh.mau === "Artifact" && kh.props?.object) (vat[kh.props.object] ??= []).push(kh.id);
  for (const [o, ids] of Object.entries(vat)) if (ids.length > 1) warns.push(`⚠ hiện vật "${o}" xuất hiện ${ids.length} lần (${ids.join(", ")}) — mỗi hiện vật một lần`);
  if (!onlyPhase) {
    const tot = lens.reduce((a, x) => a + x.len, 0);
    const r = dien(lens) / Math.max(1, tot);
    if (r < SAN.canhDienMin) warns.push(`⚠ cảnh diễn chiếm ${Math.round(r * 100)}% thời lượng (sàn ${Math.round(SAN.canhDienMin * 100)}%) — biến các khoảnh khắc và sự kiện thành cảnh diễn (skill canh-dien)`);
  }
  // GIỚI THIỆU NHÂN VẬT: nhân vật chính (không ghi "phu": true) phải có khung chân dung/thẻ tên có tên,
  // trước hoặc ngay lần đầu xuất hiện — bản Lý Bí -b có 11 cảnh diễn mà 0 thẻ tên, người xem không biết ai là ai
  if (!onlyPhase) {
    const order = Object.fromEntries(k.scenes.map((s, i) => [s.id, i]));
    const pos = (kh) => order[kh.canh] * 1e5 + kh.tu;
    // xuất hiện = khai trong khung, đứng trong props (id hoặc trang phục, vd tướng của TranDanh), hoặc được gọi tên trong nhịp diễn
    const shows = (kh, id) => {
      const nv = plan.nhanVat[id];
      return (kh.nhanVat ?? []).some((n) => n.id === id) || kh.props?.who === id || kh.props?.leader?.who === id || (kh.props?.people ?? []).some((x) => x === id || x?.who === id) ||
        JSON.stringify(kh.props ?? {}).includes(`"${nv.costume}"`) || (!!nv.ten && JSON.stringify(kh.dien ?? []).includes(nv.ten));
    };
    const intro = (kh, id) => (kh.mau === "Portrait" && kh.props?.who === id) || (kh.mau === "Cards" && (kh.props?.people ?? []).some((x) => x?.who === id && x.name));
    for (const [id, nv] of Object.entries(plan.nhanVat ?? {})) {
      if (nv.phu) continue;
      const seen = khung.filter((kh) => shows(kh, id)).sort((a, b) => pos(a) - pos(b));
      if (!seen.length) continue;
      const first = khung.filter((kh) => intro(kh, id)).sort((a, b) => pos(a) - pos(b))[0];
      if (!first) warns.push(`⚠ nhanVat.${id} (${nv.ten ?? id}): chưa có khung giới thiệu (Portrait hoặc Cards có tên) — nhân vật chính lần đầu xuất hiện phải có thẻ tên; vai phụ/đám đông ghi "phu": true`);
      else if (pos(first) > pos(seen[0])) warns.push(`⚠ nhanVat.${id}: xuất hiện ở ${seen[0].id} trước khung giới thiệu ${first.id} — đưa thẻ tên lên trước hoặc ngay lần đầu`);
    }
    // BẢN ĐỒ: video lịch sử có ít nhất một khung bản đồ (nơi chốn, đường hành quân, lãnh thổ)
    if (k.genre === "lich-su" && !khung.some((kh) => kh.mau === "MapShot")) warns.push("⚠ video lịch sử chưa có khung bản đồ (MapShot) nào — thêm khi lời nói tới địa danh, hành quân hay lãnh thổ (bản đồ có địa hình sẵn)");
  }
  // đúng thời kỳ: không mượn đồ thời khác (Lý Bí thế kỷ 6 đứng trong nhà sàn Văn Lang)
  const TK = MAU.thoiKy ?? {};
  const kTK = k.thoiKy;
  for (const [id, nv] of Object.entries(plan.nhanVat ?? {})) { const t = TK.trangPhuc?.[nv.costume]; if (t && !t.includes(kTK)) err(`nhanVat.${id}`, `trang phục "${nv.costume}" thuộc thời ${t.join("/")}, video là "${kTK}" — làm trang phục đúng thời (kitThieu)`); }
  for (const [id, d] of Object.entries(plan.diaDiem ?? {})) { const t = TK.places?.[d.place]; if (t && !t.includes(kTK)) err(`diaDiem.${id}`, `địa điểm "${d.place}" thuộc thời ${t.join("/")}, video là "${kTK}" — làm địa điểm đúng thời (kitThieu)`); }
}
// ── MỞ ĐẦU giữ chân người xem: 20 giây đầu video có ≥ 3 khung ──
if (!onlyPhase || k.scenes[0].phase === onlyPhase) {
  let acc = 0;
  const startOf = {};
  k.scenes.forEach((s, i) => {
    if (i > 0) acc += k.scenes[i - 1].durationInFrames - (k.transition === "none" ? 0 : k.transitionFrames ?? 0);
    startOf[s.id] = acc / fps;
  });
  const early = khung.filter((x) => startOf[x.canh] !== undefined && startOf[x.canh] + x.tu < SAN.moDauGiay).length;
  if (khung.some((x) => x.canh === k.scenes[0].id) && early < SAN.moDauKhungMin) warns.push(`⚠ mở đầu: ${SAN.moDauGiay} giây đầu video chỉ có ${early} khung (sàn ${SAN.moDauKhungMin}) — mở bằng hình mạnh, đổi khung nhanh hơn`);
}
let run = 1;
for (let i = 1; i < lens.length; i++) {
  const a = lens[i - 1].kh, b = lens[i].kh;
  run = a.co === b.co ? run + 1 : 1;
  if (run === 4) warn(b, `4 khung liền cùng cỡ "${b.co}"`);
  if (a.mau === b.mau && a.diaDiem === b.diaDiem && i > 1 && lens[i - 2].kh.mau === b.mau && lens[i - 2].kh.diaDiem === b.diaDiem) warn(b, `3 khung liền cùng mẫu ${b.mau} + cùng địa điểm`);
}
const mauDung = new Set(lens.map((x) => x.kh.mau));
const placeDung = new Set(lens.map((x) => x.kh.diaDiem).filter(Boolean));

// ── đối chiếu code ──
if (withCode) {
  const sceneDir = path.join(dir, "scenes");
  const code = existsSync(sceneDir) ? readdirSync(sceneDir).filter((f) => f.endsWith(".tsx")).map((f) => readFileSync(path.join(sceneDir, f), "utf8")).join("\n") : "";
  const indexCode = existsSync(path.join(dir, "index.tsx")) ? readFileSync(path.join(dir, "index.tsx"), "utf8") : "";
  const all = code + "\n" + indexCode;
  const viaPlanScenes = /planScenes\(/.test(indexCode); // index.tsx dựng mọi cảnh từ phan-canh.json
  for (const kh of khung.filter((x) => x.mau === "tu-dung")) if (!new RegExp(`\\b${kh.id}\\s*:`).test(all)) err(kh.id, `khung tự dựng chưa có trong custom={{ ${kh.id}: … }} (scenes/*.tsx hoặc index.tsx)`);
  const canhDung = new Set(khung.map((x) => x.canh));
  for (const c of canhDung) if (!viaPlanScenes && !code.includes(`canh="${c}"`)) err(c, `chưa có <PlanTrack … canh="${c}"> trong scenes/*.tsx (hoặc dùng planScenes trong index.tsx)`);
}

console.log(`Phân cảnh ${path.relative(ROOT, planPath)}: ${n} khung · ${total.toFixed(0)} giây · trung vị ${med.toFixed(1)} s/khung · ${(n / Math.max(1, total / 60)).toFixed(1)} khung/phút`);
console.log(`  cận/đặc tả ${Math.round((100 * close) / Math.max(1, n))}% · ${mauDung.size} mẫu (${[...mauDung].join(", ")}) · ${placeDung.size} địa điểm`);
console.log("  (tham chiếu Bạch Đằng: ~13 s/cảnh, gần như mỗi câu một khung)");
if (byPhase.size > 1 || strict) for (const l of phaseLines) console.log(l);
if (strict) errors.push(...[...warns, ...contentWarns].map((w) => w.replace(/^⚠/, "✖"))); // dây chuyền tự động: không có "để đó"
else for (const w of [...warns, ...contentWarns]) console.log("  " + w);
for (const e of errors) console.log("  " + e);
if (errors.length) {
  console.log(`\n✖ CHƯA QUA CỔNG: ${errors.length} lỗi`);
  process.exit(1);
}
console.log(`\n✔ Qua cổng${strict ? " (chế độ tự động)" : warns.length ? ` (còn ${warns.length} cảnh báo)` : ""}.`);
