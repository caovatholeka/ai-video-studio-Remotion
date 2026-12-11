// CỔNG TỔNG của DÂY CHUYỀN TỰ ĐỘNG (skill day-chuyen). Một mốc chỉ được coi là xong khi bước tương ứng ở đây in ✔.
// Cổng KHÔNG đọc báo cáo của agent: chỉ đọc file, thời gian sửa file và số đo. Mức sàn: scripts/lib/san.mjs.
//   node scripts/kiem-video.mjs <slug> --buoc=kich-ban   → một bước (nhiều bước: --buoc=giong,nhan-dien)
//   node scripts/kiem-video.mjs <slug>                    → mọi bước theo thứ tự, dừng ở bước đầu tiên chưa đạt
//   node scripts/kiem-video.mjs <slug> --het              → chạy hết mọi bước dù có bước chưa đạt
// 6 BƯỚC (gộp 12/11 từ 10): kich-ban · giong · nhan-dien (+ kit) · phan-canh (+ kiểm chữ bằng máy, người dùng duyệt chương đầu,
//   soát cảnh diễn) · am-thanh · render (+ YouTube, soát cuối). Tên bước cũ (kit, soat-khung, dang, soat-cuoi) vẫn gọi được.
// Đạt cả 6 bước → ghi out/<slug>/<slug>-bao-cao.md và thêm ảnh mốc của video này cho kiem-kit.
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { loadKichban, loadPlan, readJson, vanTay, videoDir } from "./lib/plan.mjs";
import { sanCho, SOAT_CUOI, SOAT_KHUNG, SOAT_KIT, SU_THAT_MAC_DINH } from "./lib/san.mjs";
import { outFile, rel, ROOT } from "./paths.mjs";

const slug = process.argv[2];
if (!slug || slug.startsWith("--")) throw new Error("Dùng: node scripts/kiem-video.mjs <slug> [--buoc=a,b] [--het]");
const NHOM = {
  "kich-ban": ["kich-ban"],
  giong: ["giong"],
  "nhan-dien": ["nhan-dien", "kit"],
  "phan-canh": ["phan-canh", "kiem-chu", "duyet", "soat-khung"],
  "am-thanh": ["am-thanh"],
  render: ["dang", "render", "soat-cuoi"],
};
const BUOC = Object.keys(NHOM);
const ALIAS = { kit: "nhan-dien", "soat-khung": "phan-canh", dang: "render", "soat-cuoi": "render" };
const chon = (() => {
  const x = process.argv.find((a) => a.startsWith("--buoc="))?.slice(7).split(",");
  if (!x) return undefined;
  for (const b of x) if (!BUOC.includes(b) && !ALIAS[b]) throw new Error(`Không có bước "${b}" (có: ${BUOC.join(", ")})`);
  return [...new Set(x.map((b) => ALIAS[b] ?? b))];
})();
const het = process.argv.includes("--het");

const dir = videoDir(slug);
const nhap = path.join(ROOT, "out", slug, "nhap");
const k = loadKichban(slug);
const fps = k.fps;
const SAN = sanCho(k.genre); // mức chung + chỉnh theo thể loại
// "motPhien": true trong kichban.json = một agent làm cả dây chuyền (vd Codex một phiên): vẫn phải ghi tên vào file soát,
// nhưng không bắt người soát khác người làm; báo cáo ghi rõ là tự soát.
const motPhien = k.motPhien === true;
const DIEN_MAU = ["tu-dung", "TranDanh"];
const khacNguoi = (a, b) => a && b && (motPhien || a !== b);
const trans = k.transition === "none" ? 0 : k.transitionFrames ?? 0;
const phases = [...new Set(k.scenes.map((s) => s.phase))];
const sceneSec = (s) => s.durationInFrames / fps;
const totalSec = (k.scenes.reduce((a, s) => a + s.durationInFrames, 0) - trans * Math.max(0, k.scenes.length - 1)) / fps;
const report = {};

const node = (script, ...args) => {
  const r = spawnSync(process.execPath, [path.join(ROOT, "scripts", script), ...args], { cwd: ROOT, encoding: "utf8", maxBuffer: 64 << 20 });
  return { code: r.status, out: (r.stdout ?? "") + (r.stderr ?? "") };
};
const tail = (out, n = 20) => out.trim().split(/\r?\n/).slice(-n).map((l) => "      " + l).join("\n");
const mtime = (p) => (existsSync(p) ? statSync(p).mtimeMs : 0);
const newest = (d, re = /./) =>
  existsSync(d) ? Math.max(0, ...readdirSync(d, { withFileTypes: true }).map((e) => (e.isDirectory() ? newest(path.join(d, e.name), re) : re.test(e.name) ? mtime(path.join(d, e.name)) : 0))) : 0;
const kitNewest = () => newest(path.join(ROOT, "src/kit"), /\.(tsx?|json)$/);
const readOr = (p) => (existsSync(p) ? readJson(p) : null);
const isDat = (v) => typeof v === "string" && v.trim().toLowerCase() === "dat";

// sổ đăng ký của kit (để biết món nào đã có)
const REG = (() => {
  const costumes = new Set([...readFileSync(path.join(ROOT, "src/kit/characters/bust/costumes.ts"), "utf8").matchAll(/^ {2}([A-Za-z]\w*): \{/gm)].map((m) => m[1]));
  const mau = readJson(path.join(ROOT, "src/kit/shots/mau.json"));
  const artifacts = new Set([...readFileSync(path.join(ROOT, "src/kit/shots/Artifact.tsx"), "utf8").matchAll(/^ {2}"([a-z0-9-]+)": \{ label/gm)].map((m) => m[1]));
  const shotsSrc = readFileSync(path.join(ROOT, "src/kit/shots/PlanTrack.tsx"), "utf8").match(/SHOTS[^=]*=\s*\{([^}]*)\}/)?.[1] ?? "";
  const shots = new Set(shotsSrc.split(",").map((x) => x.trim().split(":")[0].trim()).filter(Boolean));
  // đồ diễn = component xuất ra trong src/kit (đoàn quân, mưa tên, thuyền…): tên export viết hoa
  const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : /\.tsx?$/.test(e.name) ? [path.join(d, e.name)] : []));
  const doDien = new Set(walk(path.join(ROOT, "src/kit")).flatMap((f) => [...readFileSync(f, "utf8").matchAll(/export (?:const|function) ([A-Z]\w+)/g)].map((m) => m[1])));
  return { "do-dien": doDien, "trang-phuc": costumes, "dia-diem": new Set(mau.places), "hien-vat": artifacts, "mau-khung": new Set([...shots].filter((x) => mau.shots[x])) };
})();
const planOrNull = () => (existsSync(path.join(dir, "phan-canh.json")) ? loadPlan(slug).plan : null);
const kitItems = (plan) => (plan?.kitThieu ?? []).filter((x) => x && typeof x === "object");

// ─────────────────────────────── các bước ───────────────────────────────
const STEPS = {
  // M1 · Biên kịch + kiểm chứng
  "kich-ban": () => {
    const E = [];
    if (!k.title || k.title === "Video mới") E.push("kichban.title chưa đặt");
    if (!k.mucTieuGiay) E.push('thiếu "mucTieuGiay" (độ dài mục tiêu, giây) ở đầu kichban.json — lấy từ đề bài');
    if (!k.thoiKy || typeof k.thoiKy !== "string") E.push('thiếu "thoiKy" (bối cảnh thời gian/thế giới, chữ thường gạch nối: vd "van-lang", "bac-thuoc", "ly-tran", "hien-dai", "the-gioi-ma") — cổng dùng để chặn mượn đồ thời khác');
    // số viết bằng chữ trong lời → chữ trên hình thành "năm năm trăm bốn mươi bốn". Lời ghi chữ số (544): gen-voice tự đọc (vi-text.mjs)
    for (const s of k.scenes) s.cues?.forEach((c, i) => /\bnăm (một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười) (nghìn|ngàn|trăm)\b/i.test(c.text ?? "") && E.push(`cảnh "${s.id}" câu ${i}: năm viết bằng chữ ("${c.text.match(/\S+ (nghìn|ngàn|trăm)\S*( \S+){0,3}/i)?.[0]}…") — "text" ghi chữ số (544); gen-voice tự đọc thành chữ, chữ trên hình hiện "544"`));
    if (typeof k.suThat !== "boolean") E.push(`thiếu "suThat": true (nói về thế giới thật: lịch sử, kiến thức, vụ án thật) | false (truyện hư cấu) — thể loại "${k.genre}" thường là ${SU_THAT_MAC_DINH[k.genre] ? "true" : "false"}`);
    const tmpl = /sửa trong kichban\.json|Lời dẫn cảnh 1|Lời thoại hiện trong bong bóng/;
    const km = [];
    for (const s of k.scenes) {
      if (!s.phase) E.push(`cảnh "${s.id}": thiếu "phase" (tên chương)`);
      if (!s.cues?.length) E.push(`cảnh "${s.id}": chưa có câu lời nào`);
      s.cues?.forEach((c, i) => {
        if (!c.text?.trim() || tmpl.test(c.text)) E.push(`cảnh "${s.id}" câu ${i}: còn lời mẫu hoặc trống`);
        if (c.khoanhKhac) {
          km.push({ s, c });
          for (const f of ["ten", "truoc", "sau"]) if (!c.khoanhKhac[f]) E.push(`cảnh "${s.id}" câu ${i}: khoanhKhac thiếu "${f}"`);
        }
      });
    }
    if (km.length < SAN.khoanhKhacMin) E.push(`chỉ ${km.length} khoảnh khắc đắt giá (sàn ${SAN.khoanhKhacMin}) — đánh dấu "khoanhKhac" trên câu tả nó`);
    const mid = phases.length >= 3 ? phases.slice(1, -1) : phases;
    for (const p of mid) if (!km.some((x) => x.s.phase === p)) E.push(`chương "${p}" không có khoảnh khắc đắt giá nào`);
    report.khoanhKhac = km.length;
    // nguồn: video sự thật luôn phải có; video hư cấu chỉ khi có câu nêu dữ kiện thật (loai "su-kien")
    const keHoach = path.join(dir, "KE-HOACH.md");
    const kc = readOr(path.join(dir, "kiem-chung.json"));
    const canNguon = k.suThat !== false || (kc?.cau ?? []).some((r) => r.loai === "su-kien" || r.loai === "truyen-thuyet");
    if (!existsSync(keHoach)) E.push("chưa có KE-HOACH.md (dàn ý; video sự thật thêm mục Nguồn: URL + câu trích)");
    else if (canNguon) {
      const r = node("kiem-nguon.mjs", slug);
      const mem = Number(r.out.match(/ghi "từ trí nhớ" (\d+)/)?.[1] ?? 0);
      if (!r.out.includes("✔ Nguồn đạt.")) E.push(`kiem-nguon chưa đạt:\n${tail(r.out, 12)}`);
      if (mem) E.push(`${mem} dòng nguồn ghi "từ trí nhớ" — dây chuyền tự động phải mở được nguồn thật cho mọi dữ kiện`);
    }
    // kiểm chứng từng câu (người kiểm chứng ≠ người viết)
    if (!kc) E.push("chưa có kiem-chung.json (người kiểm chứng đối chiếu TỪNG câu với nguồn — skill day-chuyen M1)");
    else {
      const plan = existsSync(keHoach) ? readFileSync(keHoach, "utf8") : "";
      if (!khacNguoi(kc.nguoiViet, kc.nguoiKiem)) E.push("kiem-chung.json: nguoiViet và nguoiKiem phải là hai agent khác nhau");
      const rows = kc.cau ?? [];
      for (const s of k.scenes)
        s.cues?.forEach((c, i) => {
          const r = rows.find((x) => x.canh === s.id && x.cue === i);
          const tag = `kiem-chung ${s.id}#${i}`;
          if (!r) return E.push(`${tag}: chưa kiểm câu "${c.text.slice(0, 50)}…"`);
          if (r.text !== c.text) E.push(`${tag}: lời đã đổi sau khi kiểm (chép lại "text" và kiểm lại)`);
          if (!["su-kien", "truyen-thuyet", "hu-cau", "dan-chuyen"].includes(r.loai)) E.push(`${tag}: loai phải là su-kien | truyen-thuyet | hu-cau | dan-chuyen`);
          if (r.loai === "hu-cau" && k.suThat !== false) E.push(`${tag}: video sự thật không được có câu hư cấu — bỏ, hoặc tìm nguồn`);
          if ((r.loai === "su-kien" || r.loai === "truyen-thuyet") && !(r.nguon && plan.includes(r.nguon))) E.push(`${tag}: câu ${r.loai} cần "nguon" là một URL có trong mục Nguồn của KE-HOACH.md`);
          if (!isDat(r.ketQua)) E.push(`${tag}: ketQua "${r.ketQua}" — sửa lời theo nguồn rồi kiểm lại`);
        });
    }
    return E;
  },

  // M2 · Giọng
  giong: () => {
    const E = [];
    for (const s of k.scenes) {
      let lastTalk = 0;
      s.cues.forEach((c, i) => {
        const tag = `${s.id}#${i}`;
        if (!c.voice) return E.push(`${tag}: chưa có giọng (gen-voice)`);
        if (!existsSync(path.join(ROOT, "public", c.voice.file))) E.push(`${tag}: thiếu file giọng public/${c.voice.file}`);
        if (c.voice.cer === undefined) E.push(`${tag}: chưa chạy check_voice (chưa có cer)`);
        else if (c.voice.cer > SAN.cerMax) E.push(`${tag}: CER ${c.voice.cer} > ${SAN.cerMax} — đọc sai/nuốt chữ, sửa "say" rồi gen-voice --redo`);
        lastTalk = Math.max(lastTalk, c.from + c.voice.duration);
      });
      const lang = sceneSec(s) - lastTalk - trans / fps;
      if (lang > SAN.langCuoiCanhMax && !s.coY) E.push(`cảnh "${s.id}": ${lang.toFixed(1)}s cuối cảnh không có lời (trần ${SAN.langCuoiCanhMax}s) — gen-voice --rut-canh, hoặc ghi "coY" vào cảnh nếu cố ý`);
    }
    if (k.mucTieuGiay && Math.abs(totalSec - k.mucTieuGiay) / k.mucTieuGiay > SAN.doDaiLech)
      E.push(`tổng ${(totalSec / 60).toFixed(1)} phút lệch mục tiêu ${(k.mucTieuGiay / 60).toFixed(1)} phút quá ${SAN.doDaiLech * 100}% — vai biên kịch thêm/bớt lời`);
    // video ngắn (< 5 phút) không đặt sàn/trần độ dài chương: chia chương chỉ để đạo diễn, không cần đều
    if (totalSec >= 300) phases.forEach((p, i) => {
      const sec = k.scenes.filter((s) => s.phase === p).reduce((a, s) => a + sceneSec(s), 0);
      const dauCuoi = i === 0 || i === phases.length - 1;
      if (sec > SAN.chuongGiay[1]) E.push(`chương "${p}" dài ${sec.toFixed(0)}s (trần ${SAN.chuongGiay[1]}s) — tách chương`);
      if (!dauCuoi && sec < SAN.chuongGiay[0]) E.push(`chương "${p}" chỉ ${sec.toFixed(0)}s (sàn ${SAN.chuongGiay[0]}s) — gộp với chương bên cạnh`);
    });
    report.tongGiay = totalSec;
    return E;
  },

  // M3a · Bộ nhận diện (đạo diễn tổng)
  "nhan-dien": () => {
    const E = [];
    const plan = planOrNull();
    if (!plan) return ["chưa có phan-canh.json (nhanVat, diaDiem, kitThieu)"];
    for (const x of plan.kitThieu ?? []) if (typeof x !== "object" || !x.id || !x.loai || !x.moTa) E.push(`kitThieu ${JSON.stringify(x).slice(0, 60)}: phải là { "id", "loai", "moTa" }`);
    const cho = (loai) => new Set(kitItems(plan).filter((x) => x.loai === loai).map((x) => x.id));
    const seen = {};
    for (const [id, nv] of Object.entries(plan.nhanVat ?? {})) {
      if (!REG["trang-phuc"].has(nv.costume) && !cho("trang-phuc").has(nv.costume)) E.push(`nhanVat.${id}: trang phục "${nv.costume}" chưa có trong kit và không có trong kitThieu`);
      if (!nv.ten || !nv.vai) E.push(`nhanVat.${id}: thiếu "ten" hoặc "vai"`);
      if (!nv.dauHieu || nv.dauHieu.length < 2) E.push(`nhanVat.${id}: cần ≥ 2 dauHieu (dấu hiệu nhận diện)`);
      if (seen[nv.costume] && !nv.coY) E.push(`nhanVat.${id} và ${seen[nv.costume]} cùng trang phục "${nv.costume}" — người xem không phân biệt được`);
      seen[nv.costume] ??= id;
    }
    if (!Object.keys(plan.nhanVat ?? {}).length) E.push("chưa khai nhân vật nào");
    for (const [id, d] of Object.entries(plan.diaDiem ?? {})) if (!REG["dia-diem"].has(d.place) && !cho("dia-diem").has(d.place)) E.push(`diaDiem.${id}: place "${d.place}" chưa có trong kit và không có trong kitThieu`);
    if (!Object.keys(plan.diaDiem ?? {}).length) E.push("chưa khai địa điểm nào");
    // Ý TƯỞNG HÌNH (skill canh-dien): mỗi chương nội dung có hình ảnh chủ đạo + cảnh diễn + đồ diễn cần dùng
    const yt = plan.yTuong ?? {};
    const giua = phases.length >= 3 ? phases.slice(1, -1) : phases;
    for (const p of giua) {
      const y = yt[p];
      if (!y) {
        E.push(`yTuong["${p}"] chưa có: { "chuyen", "hinhChuDao", "canhDien": [{ "ten", "truoc", "bien", "sau", "doDien": [...] }] } (skill canh-dien)`);
        continue;
      }
      for (const f of ["chuyen", "hinhChuDao"]) if (!y[f]?.trim?.()) E.push(`yTuong["${p}"].${f} trống`);
      if (!y.canhDien?.length) E.push(`yTuong["${p}"]: chưa có cảnh diễn nào`);
      for (const c of y.canhDien ?? []) {
        for (const f of ["ten", "truoc", "bien", "sau"]) if (!c[f]) E.push(`yTuong["${p}"] cảnh diễn "${c.ten ?? "?"}": thiếu "${f}"`);
        for (const d of c.doDien ?? []) if (!REG["do-dien"].has(d) && !cho("do-dien").has(d)) E.push(`yTuong["${p}"] "${c.ten}": đồ diễn "${d}" chưa có trong kit — thêm vào kitThieu { id: "${d}", loai: "do-dien", moTa } và tự làm (kỹ sư kit)`);
      }
    }
    const index = existsSync(path.join(dir, "index.tsx")) ? readFileSync(path.join(dir, "index.tsx"), "utf8") : "";
    if (!/planScenes\(/.test(index)) E.push("index.tsx chưa dùng planScenes(plan, kichban) — mọi cảnh phải dựng từ phan-canh.json");
    report.nhanVat = Object.keys(plan.nhanVat ?? {}).length;
    report.diaDiem = Object.keys(plan.diaDiem ?? {}).length;
    return E;
  },

  // M3b · Kit còn thiếu (kỹ sư kit + người soát kit)
  kit: () => {
    const E = [];
    const plan = planOrNull();
    const items = kitItems(plan);
    const kitT = kitNewest();
    const soat = readOr(path.join(nhap, "soat-kit.json"));
    const soatT = mtime(path.join(nhap, "soat-kit.json"));
    for (const x of items) {
      const tag = `kit ${x.id} (${x.loai})`;
      if (x.thayThe) {
        // không làm được → dùng món có sẵn gần nhất; plan không được còn nhắc tới id cũ
        const ok = Object.values(REG).some((r) => r.has(x.thayThe));
        if (!ok) E.push(`${tag}: thayThe "${x.thayThe}" không có trong kit`);
        if (JSON.stringify({ ...plan, kitThieu: [] }).includes(`"${x.id}"`)) E.push(`${tag}: đã thay bằng "${x.thayThe}" nhưng phan-canh.json vẫn dùng "${x.id}"`);
        continue;
      }
      if (REG[x.loai] && !REG[x.loai].has(x.id)) E.push(`${tag}: chưa có trong kit (${x.loai === "trang-phuc" ? "costumes.ts" : x.loai === "hien-vat" ? "ARTIFACTS + mau.json" : x.loai === "dia-diem" ? "PLACES + mau.json places" : x.loai === "do-dien" ? "export const ${x.id} trong src/kit/**" : "SHOTS + mau.json shots"})`);
      if (x.loai === "do-dien") continue; // đồ diễn được soát trong cảnh diễn dùng nó (ảnh từng nhịp, bước soat-khung)
      const png = path.join(nhap, "kit", `${x.id}.png`);
      if (!existsSync(png)) E.push(`${tag}: chưa có ảnh xem thử — npm run xem-kit -- ${slug}`);
      else if (mtime(png) < kitT) E.push(`${tag}: ảnh xem thử cũ hơn lần sửa kit cuối — chạy lại npm run xem-kit -- ${slug}`);
      const r = soat?.mon?.find((m) => m.id === x.id);
      if (!r) E.push(`${tag}: soat-kit.json chưa soát món này`);
      else {
        for (const key of Object.keys(SOAT_KIT)) if (!isDat(r[key])) E.push(`${tag}: soát "${key}" = ${JSON.stringify(r[key] ?? null)} — sửa rồi soát lại`);
        if (existsSync(png) && soatT < mtime(png)) E.push(`${tag}: soat-kit.json cũ hơn ảnh — soát lại ảnh mới`);
      }
    }
    if (items.length && soat && !khacNguoi(soat.nguoiLam, soat.nguoiSoat)) E.push("soat-kit.json: nguoiLam và nguoiSoat phải là hai agent khác nhau");
    const mocT = mtime(path.join(ROOT, "kiem-tra/moc-kit/moc.json"));
    if (items.length || kitT > mocT) {
      const r = node("kiem-kit.mjs");
      if (r.code !== 0) E.push(`kiem-kit chưa đạt (kit làm đổi hình video cũ hoặc tsc lỗi):\n${tail(r.out, 15)}`);
    }
    report.kitMoi = items.filter((x) => !x.thayThe).map((x) => `${x.id} (${x.loai})`);
    report.kitThayThe = items.filter((x) => x.thayThe).map((x) => `${x.id} → ${x.thayThe}`);
    return E;
  },

  // M4 · Đạo diễn từng chương
  "phan-canh": () => {
    const r = node("kiem-phan-canh.mjs", slug, "--code", "--tu-dong");
    report.phanCanh = r.out.split(/\r?\n/).filter((l) => /^Phân cảnh|^\s+cận\/đặc tả|^\s+· /.test(l)).join("\n");
    return r.code === 0 ? [] : [`kiem-phan-canh --tu-dong chưa qua:\n${tail(r.out, 30)}`];
  },

  // Kiểm chữ bằng máy (scripts/kiem-chu.mjs): chữ đè hình rối, chữ sát mép. Bỏ qua khung đã kiểm đạt mà hình chưa đổi.
  "kiem-chu": () => {
    const { plan } = loadPlan(slug);
    const f = path.join(nhap, "kiem-chu.json");
    const kc = readOr(f) ?? {};
    const cu = plan.khung.filter((x) => !kc[x.id] || kc[x.id].vt !== vanTay(plan, x) || kc[x.id].loi?.length);
    if (!cu.length && mtime(f) >= kitNewest()) return [];
    const r = node("kiem-chu.mjs", slug);
    return r.code === 0 ? [] : [`kiem-chu báo lỗi chữ (xem ảnh tô đỏ trong out/${slug}/nhap/kiem-chu/):\n${tail(r.out.split(/\r?\n/).filter((l) => /^\s*✖/.test(l)).join("\n"), 25)}`];
  },

  // Người dùng duyệt chương đầu (ghi "boDuyet": true trong kichban.json để bỏ). Agent CHỈ ghi file sau khi người dùng trả lời.
  duyet: () => {
    if (k.boDuyet === true) return [];
    const p = phases.length >= 3 ? phases[1] : phases[0];
    const f = path.join(nhap, "duyet.json");
    const d = readOr(f);
    if (!d) return [`CHỜ NGƯỜI DÙNG DUYỆT chương "${p}": dừng lại, gửi người dùng ảnh out/${slug}/nhap/khung-ghep-${p}.png và hỏi "duyệt" hay cần sửa gì. Chỉ khi người dùng trả lời mới ghi ${rel(f)} = { "chuong": "${p}", "nguoiDuyet": "nguoi-dung", "ketQua": "dat" | "<điều người dùng muốn sửa>", "loiNguoiDung": "<chép nguyên văn câu trả lời>" }`];
    if (d.nguoiDuyet !== "nguoi-dung" || !d.loiNguoiDung) return ['duyet.json phải có "nguoiDuyet": "nguoi-dung" và "loiNguoiDung" (nguyên văn câu người dùng trả lời) — agent không được tự duyệt'];
    if (!isDat(d.ketQua)) return [`người dùng chưa duyệt chương "${d.chuong}": "${d.ketQua}" — sửa theo ý đó, chụp lại ảnh ghép, hỏi lại`];
    return [];
  },

  // M5 · Soát khung bằng mắt (mỗi chương một người soát, khác người đạo diễn chương)
  "soat-khung": () => {
    const E = [];
    const { plan } = loadPlan(slug);
    const kitT = kitNewest();
    const vt = readOr(path.join(nhap, "khung", "van-tay.json")) ?? {};
    const phaseOf = Object.fromEntries(k.scenes.map((s) => [s.id, s.phase]));
    for (const p of phases) {
      const list = plan.khung.filter((x) => phaseOf[x.canh] === p);
      const ids = list.map((x) => x.id);
      const imgs = ids.map((id) => path.join(nhap, "khung", `${id}.png`));
      // ảnh còn đúng khi: chụp sau lần sửa kit cuối và phần hình của khung chưa đổi kể từ lúc chụp (thêm sfx không tính)
      const stale = list.filter((x, i) => mtime(imgs[i]) < kitT || vt[x.id] !== vanTay(plan, x)).map((x) => x.id);
      if (stale.length) E.push(`chương "${p}": ảnh khung chưa có, hoặc khung/kit đã đổi sau khi chụp (${stale.slice(0, 6).join(", ")}${stale.length > 6 ? "…" : ""}) — npm run anh-khung -- ${slug} --chuong=${p}`);
      const can = motPhien ? list.filter((x) => DIEN_MAU.includes(x.mau)) : list;
      if (!can.length) continue;
      const f = path.join(nhap, "soat-khung", `${p}.json`);
      const s = readOr(f);
      if (!s) {
        E.push(`chương "${p}": chưa có ${rel(f)}`);
        continue;
      }
      if (!khacNguoi(s.nguoiDung, s.nguoiSoat)) E.push(`chương "${p}": nguoiDung và nguoiSoat phải là hai agent khác nhau`);
      if (mtime(f) < Math.max(...imgs.map(mtime))) E.push(`chương "${p}": bản soát cũ hơn ảnh khung — soát lại ảnh mới`);
      for (const id of can.map((x) => x.id)) {
        const r = s.khung?.find((x) => x.id === id);
        if (!r) {
          E.push(`chương "${p}" ${id}: chưa soát`);
          continue;
        }
        const kh = list.find((x) => x.id === id);
        for (const key of Object.keys(SOAT_KHUNG)) if (!isDat(r[key]) && !(key === "dien" && !DIEN_MAU.includes(kh?.mau))) E.push(`chương "${p}" ${id}: "${key}" = ${JSON.stringify(r[key] ?? null)}`);
      }
    }
    return E;
  },

  // M6 · Âm thanh
  "am-thanh": () => {
    const E = [];
    const lib = Object.keys(readJson(path.join(ROOT, "src/kit/audio/sfx-library.json")));
    const has = (id) => lib.some((x) => x === id || x.startsWith(id + "-"));
    const plan = planOrNull();
    for (const s of k.scenes) {
      if (s.music === undefined && !k.music) E.push(`cảnh "${s.id}": chưa có nhạc (music của cảnh hoặc của video; null = cố ý im)`);
      for (const x of s.sfx ?? []) if (!has(x.id)) E.push(`cảnh "${s.id}": sfx "${x.id}" không có trong thư viện (node scripts/sfx/list.mjs)`);
    }
    for (const kh of plan?.khung ?? []) for (const x of kh.sfx ?? []) if (!has(x.split("@")[0])) E.push(`${kh.id}: sfx "${x.split("@")[0]}" không có trong thư viện`);
    for (const s of k.scenes)
      s.cues.forEach((c, i) => {
        if (!c.khoanhKhac) return;
        const end = c.voice ? c.from + c.voice.duration : c.to;
        const kh = (plan?.khung ?? []).filter((x) => x.canh === s.id && x.tu < end && x.den > c.from && x.sfx?.length);
        const sc = (s.sfx ?? []).filter((x) => x.at >= c.from - 0.5 && x.at <= end + 0.5);
        if (!kh.length && !sc.length) E.push(`${s.id}#${i} khoảnh khắc "${c.khoanhKhac.ten}": chưa có tiếng động nào`);
      });
    if (!E.length) {
      const r = node("audio-mix-check.mjs", slug);
      const bad = (r.out.match(/✘ nền át giọng/g) ?? []).length;
      const tam = (r.out.match(/~ tạm/g) ?? []).length;
      const all = bad + tam + (r.out.match(/✔ rõ/g) ?? []).length;
      if (r.code !== 0 || !all) E.push(`npm run mix không chạy được:\n${tail(r.out, 10)}`);
      if (bad) E.push(`${bad} câu nền át giọng (< ${SAN.mixDbSan} dB) — hạ volume sfx/nhạc cảnh đó`);
      if (all && tam / all > SAN.mixTamDuocMax) E.push(`${tam}/${all} câu chỉ ${SAN.mixDbSan}–${SAN.mixDbMin} dB (trần ${SAN.mixTamDuocMax * 100}%)`);
      report.mix = r.out.match(/Chênh lệch giọng\/nền:[^\n]*/)?.[0];
    }
    return E;
  },

  // M7 · Đăng YouTube (tiêu đề, mô tả, thumbnail)
  dang: () => {
    const E = [];
    const index = existsSync(path.join(dir, "index.tsx")) ? readFileSync(path.join(dir, "index.tsx"), "utf8") : "";
    if (!existsSync(path.join(dir, "thumbnail.tsx")) || !/thumbnail/.test(index)) E.push("chưa có thumbnail.tsx + export thumbnail trong index.tsx (skill dang-youtube)");
    if (!existsSync(path.join(dir, "youtube.json"))) E.push("chưa có youtube.json (skill dang-youtube)");
    return E;
  },

  // M8 · Render + số đo chuyển động
  render: () => {
    const E = [];
    const mp4 = outFile(slug, ".mp4");
    if (!existsSync(mp4)) return [`chưa có ${rel(mp4)} — npm run render -- ${slug}`];
    const src = Math.max(newest(dir), kitNewest(), newest(path.join(ROOT, "public/voice", slug)));
    if (mtime(mp4) < src) E.push("mp4 cũ hơn lần sửa code/kịch bản/giọng cuối — render lại (render phải là lệnh cuối có sửa file)");
    for (const suf of [".srt", "-thumbnail.jpg", "-youtube.txt"]) if (!existsSync(outFile(slug, suf))) E.push(`thiếu ${rel(outFile(slug, suf))} — xem thông báo của npm run render`);
    const dur = Number(spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp4], { encoding: "utf8" }).stdout);
    if (Math.abs(dur - totalSec) > 1.5) E.push(`mp4 dài ${dur.toFixed(1)}s, kịch bản ${totalSec.toFixed(1)}s — render lỗi giữa chừng?`);
    const r = node("soat-hinh.mjs", slug);
    const m = r.out.match(/Chuyển động: trung vị ([\d.]+) · (\d+)% số giây gần đứng yên · (\d+) đoạn/);
    if (!m) return [...E, `soat-hinh không chạy được:\n${tail(r.out, 10)}`];
    const [med, still, runs] = m.slice(1).map(Number);
    if (med < SAN.chuyenDongTrungVi) E.push(`trung vị chuyển động ${med} < ${SAN.chuyenDongTrungVi} — thêm việc cho nhân vật, máy đẩy/lia, vật xuất hiện`);
    if (still > SAN.dungYenPhanTramMax) E.push(`${still}% số giây gần đứng yên (trần ${SAN.dungYenPhanTramMax}%)`);
    if (runs > SAN.doanDungYenMax) E.push(`${runs} đoạn đứng yên ≥ 6 giây:\n${r.out.split(/\r?\n/).filter((l) => /hình gần như đứng yên/.test(l)).map((l) => "      " + l.trim()).join("\n")}`);
    if (!existsSync(path.join(nhap, "soat-khoanh-khac.png"))) E.push("soat-hinh chưa ra soat-khoanh-khac.png (kịch bản thiếu khoanhKhac?)");
    report.chuyenDong = m[0];
    return E;
  },

  // M9 · Soát cuối bằng mắt (người soát cuối chưa làm bước nào trước đó)
  "soat-cuoi": () => {
    const E = [];
    const f = path.join(nhap, "soat-cuoi.json");
    const s = readOr(f);
    if (!s) return [`chưa có ${rel(f)}`];
    const need = Math.max(mtime(outFile(slug, ".mp4")), mtime(path.join(nhap, "soat-16.png")), mtime(path.join(nhap, "soat-khoanh-khac.png")));
    if (mtime(f) < need) E.push("soat-cuoi.json cũ hơn mp4 / ảnh soát — xem lại bản render mới");
    if (!s.nguoiSoat) E.push("soat-cuoi.json: thiếu nguoiSoat");
    for (const key of Object.keys(SOAT_CUOI)) if (!isDat(s[key])) E.push(`"${key}" = ${JSON.stringify(s[key] ?? null)}`);
    return E;
  },
};

// ─────────────────────────────── chạy ───────────────────────────────
const list = chon ?? BUOC;
const ketQua = [];
for (const b of list) {
  const t = Date.now();
  const E = [];
  for (const sub of NHOM[b]) {
    let e;
    try {
      e = STEPS[sub]();
    } catch (x) {
      e = [`lỗi khi kiểm: ${x.message.split("\n")[0]}`];
    }
    E.push(...e.map((m) => (NHOM[b].length > 1 ? `[${sub}] ${m}` : m)));
    if (e.length && sub === "duyet") break; // chờ người dùng: đừng chạy soát sau đó
  }
  const s = ((Date.now() - t) / 1000).toFixed(0);
  ketQua.push({ b, ok: !E.length });
  console.log(`${E.length ? "✖" : "✔"} ${b} (${s}s)${E.length ? ` — ${E.length} lỗi` : ""}`);
  for (const e of E.slice(0, 40)) console.log("    · " + e);
  if (E.length > 40) console.log(`    … và ${E.length - 40} lỗi nữa`);
  if (E.length && !het && !chon) {
    console.log(`\n✖ Dừng ở bước "${b}". Sửa xong chạy lại: npm run kiem-video -- ${slug} --buoc=${b}`);
    break;
  }
}
const fail = ketQua.filter((x) => !x.ok);
if (fail.length || ketQua.length < list.length) {
  if (het || chon) console.log(`\n✖ CHƯA ĐẠT: ${fail.map((x) => x.b).join(", ")}`);
  process.exit(1);
}
if (chon) {
  console.log(`\n✔ Đạt: ${list.join(", ")}`);
  process.exit(0);
}

// đủ 10 bước → báo cáo cho người dùng + ảnh mốc bảo vệ video này khỏi các lần sửa kit sau
const bc = outFile(slug, "-bao-cao.md");
writeFileSync(
  bc,
  [
    `# ${k.title}`,
    `Dây chuyền tự động: đạt đủ 6 bước (${new Date().toLocaleString("vi-VN")})${motPhien ? " — MỘT PHIÊN, tự soát (không có người soát độc lập)" : ""}.`,
    "",
    `- Thời lượng: ${(report.tongGiay / 60).toFixed(1)} phút (mục tiêu ${(k.mucTieuGiay / 60).toFixed(1)}) · ${phases.length} chương · ${k.scenes.length} cảnh`,
    `- Nhân vật ${report.nhanVat} · địa điểm ${report.diaDiem} · khoảnh khắc đắt giá ${report.khoanhKhac}`,
    `- Kit làm mới: ${report.kitMoi?.join(", ") || "không"}${report.kitThayThe?.length ? ` · thay bằng đồ có sẵn: ${report.kitThayThe.join(", ")}` : ""}`,
    `- ${report.chuyenDong}`,
    `- ${report.mix ?? ""}`,
    "",
    "## Phân cảnh",
    "```",
    report.phanCanh ?? "",
    "```",
    "",
    "## File",
    `- Video: out/${slug}/${slug}.mp4 · phụ đề .srt · thumbnail · ${slug}-youtube.txt (tiêu đề, mô tả, thẻ)`,
    `- Ảnh soát: out/${slug}/nhap/soat-16.png, soat-khoanh-khac.png, khung-ghep*.png`,
  ].join("\n") + "\n",
  "utf8",
);
const moc = node("kiem-kit.mjs", `--them=${slug}`);
console.log(`\n✔ ĐẠT ĐỦ 6 BƯỚC. Báo cáo: ${rel(bc)}${moc.code === 0 ? " · đã thêm ảnh mốc cho kiem-kit" : " · ⚠ chưa thêm được ảnh mốc kiem-kit"}`);
