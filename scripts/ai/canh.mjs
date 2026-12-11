// TẠO CLIP TỪNG CẢNH bằng Muse (skill video-ai B3). Clip nối chờ agent xem ảnh cuối và viết prompt.
//   node scripts/ai/canh.mjs <de-tai> --tap=tap-01                 → mọi bản của tập (dai + short-*), bỏ qua cảnh đã có clip
//   node scripts/ai/canh.mjs <de-tai> --tap=tap-01 --ban=short-1   → một bản
//   node scripts/ai/canh.mjs <de-tai> --tap=tap-01 --ban=dai --canh=c07   → tạo lại một clip, hoặc mọi clip của một cảnh kể (dù đã có)
// Chạy cổng kiem.mjs của tập trước (không tốn lượt vào lời mô tả chắc chắn bị từ chối, nhân vật chưa duyệt).
// Thêm --chi-anh-soat để làm lại ảnh soát từ clip có sẵn, không gọi Muse.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync, statSync } from "node:fs";
import path from "node:path";
import { taoAnhSoat } from "./anh-soat.mjs";
import { nhapDir, rel, ROOT } from "../paths.mjs";
import { canhCua, cheDoCua, clipsCua, danVaiAnh, doc, ghi, khungCua, loadDeTai, promptCanh, pubDir, tenAnh } from "./du-an.mjs";
import { anhBase64, kiemMuse, LoiDangNhap, taiVe, taoCoThuLai, taoVideo } from "./muse.mjs";

const arg = (k) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
const slug = process.argv[2];
const tap = arg("tap");
if (!slug || !tap) throw new Error("Dùng: node scripts/ai/canh.mjs <de-tai> --tap=<tap> [--ban=dai|short-1] [--canh=<id> | --chi-anh-soat]");
const chiBan = arg("ban");
const chiCanh = arg("canh");
const chiAnhSoat = process.argv.includes("--chi-anh-soat");
if (chiAnhSoat && chiCanh) throw new Error("Dùng --chi-anh-soat với --ban, không dùng cùng --canh.");

if (!chiAnhSoat) {
  const g = spawnSync(process.execPath, [path.join(ROOT, "scripts/ai/kiem.mjs"), slug, `--tap=${tap}`], { encoding: "utf8" });
  if (g.status !== 0) {
    console.log(g.stdout + "\n✖ Cổng kiểm chưa đạt — sửa xong mới tạo cảnh (để không phí lượt Muse).");
    process.exit(1);
  }
}
const { dir, deTai, nv } = loadDeTai(slug);
const kbPath = path.join(dir, tap, "kich-ban.json");
const kb = doc(kbPath);
if (!kb?.ban || (chiBan && !kb.ban[chiBan])) throw new Error(`Không có ${tap}${chiBan ? "/" + chiBan : ""} trong kich-ban.json`);
const logPath = path.join(dir, tap, "nhat-ky.json");
const log = doc(logPath, {});
let museReady;

const hong = [];
const choNoi = [];
const choClipTruoc = [];
let soBangSoat = 0;
let loiAnhSoat = 0;
for (const [ban, b] of Object.entries(kb.ban).filter(([k]) => !chiBan || k === chiBan)) {
  const khung = khungCua(ban);
  const outDir = pubDir(slug, tap, ban);
  const all = clipsCua(b); // mọi clip của mọi cảnh kể, theo thứ tự
  const clip = (c) => path.join(outDir, `${c.id}.mp4`);
  const anhSoat = () => taoAnhSoat({ slug, tap, ban, clips: all, fileClip: clip });
  if (chiAnhSoat) {
    const ketQua = anhSoat();
    soBangSoat += ketQua.anh.length;
    loiAnhSoat += ketQua.loi.length;
    continue;
  }
  const clipTruoc = (c, i) => !c.khungDau && cheDoCua(all, i).startsWith("khung-dau") ? all[i - 1] : undefined;
  const canTao = new Set();
  for (const [i, c] of all.entries()) {
    const truoc = clipTruoc(c, i);
    const cu = truoc && existsSync(clip(c)) && existsSync(clip(truoc)) && statSync(clip(truoc)).mtimeMs > statSync(clip(c)).mtimeMs;
    if ((chiCanh ? c.id === chiCanh || c._canh === chiCanh : c.lamLai || !existsSync(clip(c)) || cu) || canTao.has(truoc)) canTao.add(c);
  }
  const list = [...canTao];
  for (const c of list) c._goc.lamLai = true;
  if (list.length) ghi(kbPath, kb);
  console.log(`\n${tap}/${ban} (${khung}): ${list.length}/${all.length} clip cần tạo (${canhCua(b).length} cảnh kể)`);
  const concurrency = parseInt(arg("song-song") || "2", 10);
  console.log(`Chế độ tạo song song: ${concurrency} luồng đồng thời (acc 2 & acc 3)`);

  const xuLyClip = async (c) => {
    // ẢNH GỬI KÈM theo chế độ (du-an.mjs: CHE_DO): khung đầu? ảnh nhân vật chỉ để tham chiếu? cả hai?
    const i = all.indexOf(c);
    const cheDo = cheDoCua(all, i);
    const coDau = cheDo.startsWith("khung-dau");
    const key = `${ban}/${c.id}`;
    const nvCanh = cheDo.includes("tham-chieu") ? (c.nhanVat ?? []).slice(0, coDau ? 2 : 3).filter((id) => existsSync(path.join(ROOT, "public", nv.nhanVat[id].anh))) : [];
    const refs = [];
    let mota = c.mota;
    let promptNoi;
    if (coDau) {
      const truoc = clipTruoc(c, i);
      let dau = c.khungDau ? path.join(ROOT, c.khungDau) : null;
      if (truoc) {
        const noiDir = nhapDir(`ai-${slug}`, `${tap}-${ban}-noi`);
        mkdirSync(noiDir, { recursive: true });
        dau = path.join(noiDir, `${c.id}.png`);
        rmSync(dau, { force: true });
        const frame = spawnSync("ffmpeg", ["-v", "error", "-y", "-sseof", "-1", "-i", clip(truoc), "-map", "0:v:0", "-fps_mode", "passthrough", "-update", "1", dau], { encoding: "utf8" });
        if (frame.status !== 0 || !existsSync(dau) || !statSync(dau).size) {
          console.log(`  ✖ ${key}: không trích được ảnh cuối của ${truoc.id}: ${frame.error?.message ?? frame.stderr?.trim() ?? ""}`);
          hong.push(key);
          return;
        }
        const yeuCau = path.join(dir, tap, "prompt-noi", ban, `${c.id}.json`);
        const canh = b.canh.find((s) => s.id === c._canh);
        const sha256 = createHash("sha256").update(readFileSync(dau)).digest("hex");
        const nguon = statSync(clip(truoc), { bigint: true });
        const phienBanClipTruoc = `${nguon.size}:${nguon.mtimeNs}`;
        const mau = { clipTruoc: truoc.id, phienBanClipTruoc, anh: rel(dau), sha256, mucTieu: c.mota, loiCanh: canh?.loi ?? "", quanSat: "", motaNoi: "" };
        let daViet;
        try { daViet = doc(yeuCau); } catch { console.log(`  ⚠ ${rel(yeuCau)} không đọc được, tạo lại mẫu.`); }
        const khop = daViet?.sha256 === sha256 && daViet.clipTruoc === truoc.id && daViet.phienBanClipTruoc === phienBanClipTruoc && daViet.mucTieu === c.mota && daViet.loiCanh === mau.loiCanh;
        if (!khop) ghi(yeuCau, mau);
        if (!khop || (daViet.quanSat?.trim?.().length ?? 0) < 10 || (daViet.motaNoi?.trim?.().length ?? 0) < 60) {
          console.log(`  ⏸ ${key}: mở ${rel(dau)}, ghi quanSat + motaNoi tiếng Anh vào ${rel(yeuCau)}, rồi chạy lại không có --canh.`);
          choNoi.push(key);
          return;
        }
        mota = daViet.motaNoi.trim();
        promptNoi = { anh: mau.anh, sha256, clipTruoc: truoc.id, quanSat: daViet.quanSat.trim(), motaNoi: mota };
      }
      if (!dau || !existsSync(dau)) {
        console.log(`  ✖ ${key}: thiếu ảnh khung đầu đã chỉ định`);
        hong.push(key);
        return;
      }
      refs.push(anhBase64(dau));
    }
    for (const id of nvCanh) refs.push(anhBase64(path.join(ROOT, "public", nv.nhanVat[id].anh)));
    const prompt = [danVaiAnh(cheDo, nvCanh.map((id) => tenAnh(nv.nhanVat[id]))), promptCanh(deTai, nv, { ...c, mota }, khung)].filter(Boolean).join(" ");
    log[key] = log[key] ?? [];
    if (promptNoi) log[key].push({ promptNoi });
    try {
      await (museReady ??= kiemMuse());
      const kq = await taoCoThuLai(prompt, (p) => taoVideo({ prompt: p, refs, aspect: khung, giay: c.giay ?? 10 }), log[key], { ten: key });
      ghi(logPath, log);
      if (!kq) {
        hong.push(key);
        c._goc.hong = log[key].filter((x) => x.muse).map((x) => x.muse).pop() ?? log[key].at(-1)?.loi;
        ghi(kbPath, kb);
        return;
      }
      const f = clip(c);
      await taiVe(kq.url, f);
      Object.assign(c._goc, { promptDaDung: kq.prompt, cheDoDaDung: cheDo, anhGui: refs.length, lan: log[key].filter((x) => x.ketQua).length, lamLai: false });
      delete c._goc.hong;
      ghi(kbPath, kb);
      daDat.add(c);
      console.log(`  ✔ ${key} → ${rel(f)}`);
    } catch (e) {
      ghi(logPath, log);
      if (e instanceof LoiDangNhap) {
        console.log(`\n✖ ${e.message}\n→ Đăng nhập lại Muse rồi chạy lại lệnh này: clip đã có được bỏ qua, làm tiếp từ clip dở.`);
        process.exit(2);
      }
      throw e;
    }
  };

  const conLai = new Set(list);
  const dangChay = new Map();
  const daDat = new Set();

  const coTheChay = (c) => {
    const i = all.indexOf(c);
    const cheDo = cheDoCua(all, i);
    if (!cheDo.startsWith("khung-dau")) return true;
    if (c.khungDau) return true;
    const truoc = clipTruoc(c, i);
    return !!truoc && (canTao.has(truoc) ? daDat.has(truoc) : !truoc._goc.lamLai && existsSync(clip(truoc)));
  };

  while (conLai.size > 0 || dangChay.size > 0) {
    while (dangChay.size < concurrency) {
      const ungVien = Array.from(conLai).find((c) => coTheChay(c) && !dangChay.has(c));
      if (!ungVien) break;
      conLai.delete(ungVien);
      const p = xuLyClip(ungVien).finally(() => {
        dangChay.delete(ungVien);
      });
      dangChay.set(ungVien, p);
    }
    if (dangChay.size === 0 && conLai.size > 0) {
      for (const c of conLai) choClipTruoc.push(`${ban}/${c.id}`);
      break;
    }
    if (dangChay.size > 0) {
      await Promise.race(dangChay.values());
    }
  }
  anhSoat();
}
if (chiAnhSoat) {
  if (!soBangSoat) console.log("Không có bảng soát từ các clip hiện tại.");
  process.exit(soBangSoat && !loiAnhSoat ? 0 : 1);
}
if (choNoi.length) console.log(`\n⏸ Chờ agent xem ảnh và viết prompt nối: ${choNoi.join(", ")}`);
if (choClipTruoc.length) console.log(`⏸ Chờ clip trước hoàn tất: ${choClipTruoc.join(", ")}`);
if (hong.length || (choClipTruoc.length && !choNoi.length)) {
  if (hong.length) console.log(`\n✖ Clip chưa tạo được: ${hong.join(", ")}. Xem lỗi ở trên và "hong" trong kich-ban.json nếu Muse đã được gọi.`);
  process.exit(1);
}
if (choNoi.length) process.exit(3);
console.log("\n✔ Đủ clip.");
