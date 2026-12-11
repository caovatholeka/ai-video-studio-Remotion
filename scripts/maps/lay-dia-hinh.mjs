// LẤY DỮ LIỆU ĐỊA HÌNH cho bản đồ (chạy lại được; Claude chạy, dây chuyền KHÔNG cần chạy).
//   node scripts/maps/lay-dia-hinh.mjs            → cả hai: vector + ảnh bóng núi
//   node scripts/maps/lay-dia-hinh.mjs --vector   → chỉ sông/hồ/đỉnh
// 1. Natural Earth 10m (phạm vi công cộng): sông, hồ, đỉnh núi → src/kit/maps/data/dia-hinh.json
// 2. Độ cao thật: AWS Terrain Tiles (terrarium; vùng Đông Á lấy từ SRTM, GMTED2010, ETOPO1 — phạm vi công cộng)
//    → ảnh bóng núi + màu theo độ cao, CHIẾU MERCATOR như bản đồ kit (khớp từng điểm): public/maps/<vung>.jpg
//    + các điểm núi cao (đỉnh cục bộ) để đặt ký hiệu núi kiểu bản đồ cổ.
// Cần vùng khác (châu Âu…): thêm vào RELIEF rồi chạy lại.
import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { ROOT } from "../paths.mjs";

const BOX = [70, -12, 150, 50]; // vùng lấy vector: kinh Tây, vĩ Nam, kinh Đông, vĩ Bắc
const RELIEF = [
  { id: "dong-a", z: 6, box: [70, -12, 150, 50], buoc: 0.25, nguong: 1500 }, // bản đồ rộng: Đông Á, Đông Nam Á
  { id: "viet-nam", z: 8, box: [100, 7, 112.5, 24.5], buoc: 0.06, nguong: 700 }, // bản đồ một nước / một vùng
];
const NE = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/";
const TILE = (z, x, y) => `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`;
const fetchRetry = async (url, n = 4) => {
  for (let i = 0; ; i++)
    try {
      return await fetch(url);
    } catch (e) {
      if (i >= n) throw e;
      await new Promise((r) => setTimeout(r, 1000 * (i + 1)));
    }
};
const r3 = (n) => Math.round(n * 1000) / 1000;
const inBox = ([x, y]) => x >= BOX[0] && x <= BOX[2] && y >= BOX[1] && y <= BOX[3];
const flat = (c) => (typeof c[0] === "number" ? [c] : c.flatMap(flat));
const round = (c) => (typeof c[0] === "number" ? [r3(c[0]), r3(c[1])] : c.map(round));
const keep = (fs) => fs.filter((x) => x.geometry && flat(x.geometry.coordinates).some(inBox));
const dataDir = path.join(ROOT, "src/kit/maps/data");
const pubDir = path.join(ROOT, "public/maps");
mkdirSync(dataDir, { recursive: true });
mkdirSync(pubDir, { recursive: true });

// ── 1. vector ──
console.log("Tải Natural Earth…");
const get = async (f) => (await (await fetch(NE + f + ".geojson")).json()).features;
const [rivers, lakes, peaks] = await Promise.all(["ne_10m_rivers_lake_centerlines", "ne_10m_lakes", "ne_10m_geography_regions_elevation_points"].map(get));
const prop = (x, k) => x.properties[k] ?? x.properties[k.toUpperCase()];
const out = {
  _nguon: "Natural Earth 10m (public domain); điểm núi tính từ Terrain Tiles (SRTM/GMTED/ETOPO1) — scripts/maps/lay-dia-hinh.mjs",
  song: keep(rivers).map((x) => ({ ten: prop(x, "name"), hang: prop(x, "scalerank"), g: { type: x.geometry.type, coordinates: round(x.geometry.coordinates) } })),
  ho: keep(lakes).map((x) => ({ ten: prop(x, "name"), hang: prop(x, "scalerank"), g: { type: x.geometry.type, coordinates: round(x.geometry.coordinates) } })),
  dinh: keep(peaks).map((x) => ({ ten: prop(x, "name"), cao: prop(x, "elevation"), at: round(x.geometry.coordinates) })),
  anh: {}, // id → { file, z, bounds: [tây, nam, đông, bắc] } ảnh bóng núi
  nuiDiem: {}, // id → [[kinh, vĩ, độ cao]] đỉnh cục bộ để đặt ký hiệu núi
};

// ── 2. độ cao ──
const lon2x = (lon, z) => Math.floor(((lon + 180) / 360) * 2 ** z);
const lat2y = (lat, z) => Math.floor(((1 - Math.log(Math.tan((lat * Math.PI) / 180) + 1 / Math.cos((lat * Math.PI) / 180)) / Math.PI) / 2) * 2 ** z);
const x2lon = (x, z) => (x / 2 ** z) * 360 - 180;
const y2lat = (y, z) => (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / 2 ** z))) * 180) / Math.PI;
const decode = (buf) => {
  const r = spawnSync("ffmpeg", ["-v", "error", "-i", "pipe:0", "-f", "rawvideo", "-pix_fmt", "rgb24", "pipe:1"], { input: buf, maxBuffer: 1 << 24 });
  return r.stdout; // 256*256*3
};
// màu theo độ cao kiểu bản đồ cổ (nhạt → nâu), nhân bóng núi
const BANDS = [
  [0, [241, 226, 189]],
  [150, [236, 222, 178]],
  [400, [226, 205, 156]],
  [800, [212, 184, 128]],
  [1500, [190, 156, 102]],
  [2500, [166, 132, 86]],
  [4500, [214, 204, 190]],
];
const tint = (e) => {
  for (let i = BANDS.length - 1; i >= 0; i--)
    if (e >= BANDS[i][0]) {
      const [e0, c0] = BANDS[i];
      const [e1, c1] = BANDS[Math.min(i + 1, BANDS.length - 1)];
      const t = e1 === e0 ? 0 : Math.min(1, (e - e0) / (e1 - e0));
      return c0.map((v, k) => v + (c1[k] - v) * t);
    }
  return BANDS[0][1];
};
if (!process.argv.includes("--vector"))
  for (const R of RELIEF) {
    const [w, s, e, n] = R.box;
    const x0 = lon2x(w, R.z), x1 = lon2x(e, R.z), y0 = lat2y(n, R.z), y1 = lat2y(s, R.z);
    const W = (x1 - x0 + 1) * 256, H = (y1 - y0 + 1) * 256;
    const elev = new Float32Array(W * H);
    const jobs = [];
    for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) jobs.push([tx, ty]);
    console.log(`Độ cao "${R.id}": ${jobs.length} ô z${R.z} (${W}×${H} px)…`);
    for (let i = 0; i < jobs.length; i += 12)
      await Promise.all(
        jobs.slice(i, i + 12).map(async ([tx, ty]) => {
          const res = await fetchRetry(TILE(R.z, tx, ty));
          if (!res.ok) return; // ô ngoài vùng có dữ liệu: coi như biển
          const px = decode(Buffer.from(await res.arrayBuffer()));
          for (let yy = 0; yy < 256; yy++)
            for (let xx = 0; xx < 256; xx++) {
              const o = (yy * 256 + xx) * 3;
              elev[((ty - y0) * 256 + yy) * W + (tx - x0) * 256 + xx] = px[o] * 256 + px[o + 1] + px[o + 2] / 256 - 32768;
            }
        }),
      );
    // bóng núi (nắng từ tây bắc, cao 45°), độ dốc phóng đại nhẹ cho dễ thấy ở cỡ khung video
    const rgb = Buffer.alloc(W * H * 3);
    const az = (315 * Math.PI) / 180, zen = (45 * Math.PI) / 180, zf = R.z <= 6 ? 6 : 2.5;
    for (let y = 0; y < H; y++) {
      const lat = y2lat(y0 + y / 256, R.z);
      const res = (156543.03 * Math.cos((lat * Math.PI) / 180)) / 2 ** R.z;
      for (let x = 0; x < W; x++) {
        const i = y * W + x;
        const ev = Math.max(0, elev[i]);
        const L = elev[i - (x > 0 ? 1 : 0)], Rr = elev[i + (x < W - 1 ? 1 : 0)], U = elev[i - (y > 0 ? W : 0)], D = elev[i + (y < H - 1 ? W : 0)];
        const dx = ((Rr - L) / (2 * res)) * zf, dy = ((D - U) / (2 * res)) * zf;
        const slope = Math.atan(Math.hypot(dx, dy));
        const aspect = Math.atan2(dy, -dx);
        const shade = Math.max(0, Math.cos(zen) * Math.cos(slope) + Math.sin(zen) * Math.sin(slope) * Math.cos(az - aspect));
        const k = 0.62 + 0.5 * shade; // 1 ≈ phẳng
        const c = tint(ev);
        for (let j = 0; j < 3; j++) rgb[i * 3 + j] = Math.max(0, Math.min(255, c[j] * Math.min(1.08, k)));
      }
    }
    const file = path.join(pubDir, `${R.id}.jpg`);
    const enc = spawnSync("ffmpeg", ["-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", `${W}x${H}`, "-i", "pipe:0", "-q:v", "4", file], { input: rgb, maxBuffer: 1 << 28 });
    if (enc.status !== 0) throw new Error(String(enc.stderr));
    out.anh[R.id] = { file: `maps/${R.id}.jpg`, z: R.z, bounds: [r3(x2lon(x0, R.z)), r3(y2lat(y1 + 1, R.z)), r3(x2lon(x1 + 1, R.z)), r3(y2lat(y0, R.z))] };
    // điểm núi: đỉnh cục bộ trên lưới bước R.buoc độ, cao hơn ngưỡng
    const at = (lon, lat) => {
      const px = Math.floor(((lon + 180) / 360) * 2 ** R.z * 256) - x0 * 256;
      const py = Math.floor(((1 - Math.log(Math.tan((lat * Math.PI) / 180) + 1 / Math.cos((lat * Math.PI) / 180)) / Math.PI) / 2) * 2 ** R.z * 256) - y0 * 256;
      return px >= 0 && px < W && py >= 0 && py < H ? elev[py * W + px] : -1;
    };
    const pts = [];
    for (let lat = s; lat <= n; lat += R.buoc)
      for (let lon = w; lon <= e; lon += R.buoc) {
        const v = at(lon, lat);
        if (v < R.nguong) continue;
        let top = true;
        for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, 1], [-1, 1], [1, -1]]) if (at(lon + a * R.buoc, lat + b * R.buoc) > v) top = false;
        if (top) pts.push([r3(lon), r3(lat), Math.round(v)]);
      }
    out.nuiDiem[R.id] = pts;
    console.log(`  → public/maps/${R.id}.jpg · ${pts.length} điểm núi`);
  }
const file = path.join(dataDir, "dia-hinh.json");
writeFileSync(file, JSON.stringify(out));
console.log(`✔ ${out.song.length} sông · ${out.ho.length} hồ · ${out.dinh.length} đỉnh → ${path.relative(ROOT, file)}`);
