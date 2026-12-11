// Bản đồ cổ (Natural Earth qua world-atlas — public domain). Chỉ có đường bờ biển, KHÔNG vẽ biên giới hiện đại
// (tránh sai lệch lịch sử). Vùng/lãnh thổ xưa thể hiện bằng nhãn chữ.
// ĐỊA HÌNH (MapTerrain): sông, hồ, dãy núi (ký hiệu núi kiểu bản đồ cổ), cao nguyên, đồng bằng châu thổ, đỉnh núi —
// dữ liệu Natural Earth 10m trong data/dia-hinh.json (tạo lại: node scripts/maps/lay-dia-hinh.mjs).
import React, { useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";
import { geoArea, geoMercator, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology } from "topojson-specification";
import landTopo from "world-atlas/land-50m.json";
import landTopo10 from "world-atlas/land-10m.json";
import diaHinh from "./data/dia-hinh.json";
import { INK } from "../core/palettes";
import { font } from "../core/fonts";

export type LonLat = [number, number];
export type Geo = { landD: string; P: (lon: number, lat: number) => [number, number]; key?: string; path?: (g: any) => string; inv?: (x: number, y: number) => LonLat | null };

const topo = landTopo as unknown as Topology;
const LAND = feature(topo, topo.objects.land) as any;
const topo10 = landTopo10 as unknown as Topology;
// land-10m có 3 đa giác suy biến (diện tích 0) mà d3 hiểu thành cả địa cầu → phủ kín biển. Bỏ chúng.
const LAND10 = ((fc: any) => ({ ...fc, features: fc.features.map((f: any) => ({ ...f, geometry: { ...f.geometry, coordinates: f.geometry.coordinates.filter((poly: any) => geoArea({ type: "Polygon", coordinates: poly } as any) <= 2 * Math.PI) } })) }))(feature(topo10, topo10.objects.land));
const cache: Record<string, Geo> = {};

// bbox = [[kinhĐộTây, vĩĐộNam], [kinhĐộĐông, vĩĐộBắc]] → vừa khít khung 1920x1080 (chừa lề).
// chiTiet = bờ biển 10m (bản đồ một nước/một vùng); mặc định 50m như cũ.
export const makeGeo = (bbox: [LonLat, LonLat], margin = 60, chiTiet = false): Geo => {
  const key = JSON.stringify(bbox) + margin + (chiTiet ? "c" : "");
  if (!cache[key]) {
    const projection = geoMercator().fitExtent(
      [
        [margin + 20, margin],
        [1920 - margin - 20, 1080 - margin],
      ],
      { type: "MultiPoint", coordinates: bbox },
    );
    projection.clipExtent([
      [-600, -600],
      [2520, 1680],
    ]);
    const path = geoPath(projection);
    cache[key] = {
      key,
      landD: path(chiTiet ? LAND10 : LAND) ?? "",
      P: (lon, lat) => projection([lon, lat]) as [number, number],
      path: (g) => path(g) ?? "",
      inv: (x, y) => (projection.invert?.([x, y]) as LonLat) ?? null,
    };
  }
  return cache[key];
};

// Nền bản đồ: biển + lưới kinh vĩ + đất liền viền mực.
export const MapBase: React.FC<{ geo: Geo; sea?: string; land?: string; grid?: number[][] }> = ({ geo, sea = "#c9d3c0", land = "#f1e2bd", grid }) => (
  <g>
    <rect x={-600} y={-600} width={3120} height={2280} fill={sea} opacity={0.55} />
    {grid?.[0]?.map((lon) => {
      const a = geo.P(lon, -80);
      const b = geo.P(lon, 80);
      return <line key={`lo${lon}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={INK} strokeOpacity={0.12} strokeDasharray="6 10" />;
    })}
    {grid?.[1]?.map((lat) => {
      const a = geo.P(-180, lat);
      const b = geo.P(180, lat);
      return <line key={`la${lat}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={INK} strokeOpacity={0.12} strokeDasharray="6 10" />;
    })}
    <path d={geo.landD} fill="none" stroke="#6f8579" strokeWidth={16} strokeOpacity={0.25} />
    <path d={geo.landD} fill={land} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
  </g>
);

export const MapLabel: React.FC<{ geo: Geo; at: LonLat; text: string; size?: number; opacity?: number; color?: string; spacing?: number; italic?: boolean }> = ({
  geo,
  at,
  text,
  size = 40,
  opacity = 1,
  color = INK,
  spacing = 6,
  italic,
}) => {
  const [x, y] = geo.P(...at);
  return (
    <text x={x} y={y} fontSize={size} fontFamily={font("title")} fontWeight={700} fontStyle={italic ? "italic" : "normal"} letterSpacing={spacing} textAnchor="middle" fill={color} opacity={opacity} stroke="#f8eed6" strokeWidth={size * 0.18} paintOrder="stroke">
      {text}
    </text>
  );
};

export const MapMarker: React.FC<{ geo: Geo; at: LonLat; color?: string; pulse?: number; label?: string; flag?: boolean }> = ({ geo, at, color = "#b23a2b", pulse, label, flag }) => {
  const [x, y] = geo.P(...at);
  return (
    <g>
      {pulse !== undefined && <circle cx={x} cy={y} r={18 + pulse * 46} fill="none" stroke={color} strokeWidth={5} opacity={1 - pulse} />}
      <circle cx={x} cy={y} r={12} fill={color} stroke="#f8eed6" strokeWidth={4} />
      {flag && (
        <>
          <line x1={x} y1={y} x2={x} y2={y - 90} stroke={INK} strokeWidth={4} />
          <path d={`M ${x} ${y - 90} l 52 14 l -52 14 Z`} fill={color} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        </>
      )}
      {label && (
        <text x={x} y={y + 52} fontSize={30} fontFamily={font("title")} fontWeight={700} textAnchor="middle" fill={color} stroke="#f8eed6" strokeWidth={6} paintOrder="stroke">
          {label}
        </text>
      )}
    </g>
  );
};

// Đường đi mượt (Catmull-Rom) qua các điểm kinh/vĩ → polyline pixel + hàm lấy điểm theo tiến độ 0..1.
export const makeRoute = (geo: Geo, pts: LonLat[], samples = 16) => {
  const px = pts.map(([lon, lat]) => geo.P(lon, lat));
  const out: [number, number][] = [];
  for (let i = 0; i < px.length - 1; i++) {
    const p0 = px[Math.max(0, i - 1)];
    const p1 = px[i];
    const p2 = px[i + 1];
    const p3 = px[Math.min(px.length - 1, i + 2)];
    for (let k = 0; k < samples; k++) {
      const t = k / samples;
      const f = (a: number, b: number, c: number, d: number) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  out.push(px[px.length - 1]);
  const cum = out.reduce<number[]>((acc, p, i) => (acc.push(i === 0 ? 0 : acc[i - 1] + Math.hypot(p[0] - out[i - 1][0], p[1] - out[i - 1][1])), acc), []);
  const total = cum[cum.length - 1];
  const at = (progress: number) => {
    const L = Math.max(0, Math.min(1, progress)) * total;
    let i = cum.findIndex((c) => c >= L);
    if (i <= 0) i = 1;
    const t = (L - cum[i - 1]) / Math.max(1e-6, cum[i] - cum[i - 1]);
    return { x: out[i - 1][0] + (out[i][0] - out[i - 1][0]) * t, y: out[i - 1][1] + (out[i][1] - out[i - 1][1]) * t, i, dx: out[i][0] - out[i - 1][0] };
  };
  return { points: out, total, at };
};

// Vẽ đường hành quân đến tiến độ `progress` (nét đứt).
export const RouteLine: React.FC<{ route: ReturnType<typeof makeRoute>; progress: number; color?: string; width?: number }> = ({ route, progress, color = "#1f3149", width = 7 }) => {
  const head = route.at(progress);
  const shown = route.points.slice(0, head.i).concat([[head.x, head.y]]);
  if (shown.length < 2) return null;
  return <polyline points={shown.map((p) => p.join(",")).join(" ")} fill="none" stroke={color} strokeWidth={width} strokeDasharray="22 14" strokeLinecap="round" />;
};

// ───────────────────────── ĐỊA HÌNH ─────────────────────────
// Bóng núi + màu theo độ cao: ảnh Mercator (public/maps/*.jpg, từ Terrain Tiles) đặt đúng toạ độ, cắt theo đất liền.
// Ký hiệu núi kiểu bản đồ cổ ở các đỉnh cục bộ thật (nuiDiem), sông/hồ Natural Earth, đỉnh có tên.
type Anh = { file: string; z: number; bounds: [number, number, number, number] };
type DH = {
  song: Array<{ ten: string | null; hang: number; g: any }>;
  ho: Array<{ ten: string | null; hang: number; g: any }>;
  dinh: Array<{ ten: string; cao: number; at: LonLat }>;
  anh: Record<string, Anh>;
  nuiDiem: Record<string, Array<[number, number, number]>>;
};
// Natural Earth xếp đỉnh đa giác ngược chiều d3 → d3 hiểu "hồ" thành "cả địa cầu trừ hồ" (phủ kín khung). Đảo lại các vòng đó.
const rewind = (g: any) => {
  if (!/Polygon/.test(g.type) || geoArea({ type: "Feature", geometry: g, properties: {} } as any) <= 2 * Math.PI) return g;
  const rev = (poly: any[]) => poly.map((ring) => [...ring].reverse());
  return { ...g, coordinates: g.type === "Polygon" ? rev(g.coordinates) : g.coordinates.map(rev) };
};
const RAW = diaHinh as unknown as DH;
const DIA: DH = { ...RAW, ho: RAW.ho.map((x) => ({ ...x, g: rewind(x.g) })) };
const NUOC = "#5f8fae";
const terrainCache: Record<string, ReturnType<typeof buildTerrain>> = {};
const onScreen = ([x, y]: [number, number], pad = 120) => x > -pad && x < 1920 + pad && y > -pad && y < 1080 + pad;

// ảnh chi tiết nhất phủ trọn khung đang xem
const pickAnh = (geo: Geo) => {
  const tl = geo.inv!(0, 0), br = geo.inv!(1920, 1080);
  if (!tl || !br) return null;
  const fits = (a: Anh) => tl[0] >= a.bounds[0] && br[0] <= a.bounds[2] && br[1] >= a.bounds[1] && tl[1] <= a.bounds[3];
  const list = Object.entries(DIA.anh).sort((a, b) => b[1].z - a[1].z);
  return list.find(([, a]) => fits(a)) ?? list[list.length - 1] ?? null;
};

const buildTerrain = (geo: Geo, hangSong: number, mat: number) => {
  const path = geo.path!;
  const song = DIA.song.filter((r) => r.hang <= hangSong).map((r) => ({ d: path(r.g), w: r.hang <= 3 ? 6 : r.hang <= 6 ? 4.5 : 3 })).filter((r) => r.d);
  const ho = DIA.ho.map((r) => path(r.g)).filter(Boolean);
  const pick = pickAnh(geo);
  let anh: null | { href: string; x: number; y: number; w: number; h: number } = null;
  const nui: Array<{ x: number; y: number; s: number }> = [];
  if (pick) {
    const [id, a] = pick;
    const [x0, y0] = geo.P(a.bounds[0], a.bounds[3]);
    const [x1, y1] = geo.P(a.bounds[2], a.bounds[1]);
    anh = { href: staticFile(a.file), x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
    // ký hiệu núi: càng nhìn rộng càng chỉ giữ núi cao, và giữ khoảng cách tối thiểu giữa các ký hiệu
    const tl = geo.inv!(0, 0)!, br = geo.inv!(1920, 1080)!;
    const span = Math.max(br[0] - tl[0], tl[1] - br[1]);
    const nguong = span > 25 ? 2200 : span > 12 ? 1400 : span > 6 ? 1000 : 750;
    const gap = 46 * mat;
    const cands = (DIA.nuiDiem[id] ?? []).filter((p) => p[2] >= nguong).map((p) => ({ xy: geo.P(p[0], p[1]), e: p[2] })).filter((p) => onScreen(p.xy, 40)).sort((a, b) => b.e - a.e);
    for (const c of cands) {
      if (nui.length >= 260) break;
      if (nui.some((q) => Math.hypot(q.x - c.xy[0], q.y - c.xy[1]) < gap)) continue;
      nui.push({ x: c.xy[0], y: c.xy[1], s: mat * (0.75 + Math.min(0.6, (c.e - nguong) / 2500)) });
    }
    nui.sort((p, q) => p.y - q.y);
  }
  const dinh = DIA.dinh.filter((p) => p.cao >= 1500).map((p) => ({ ...p, xy: geo.P(...p.at) })).filter((p) => onScreen(p.xy, 0));
  return { song, ho, anh, nui, dinh };
};

const Nui: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => {
  const w = 20 * s, h = 24 * s;
  return (
    <g opacity={0.9}>
      <path d={`M ${x - w} ${y} L ${x - w * 0.15} ${y - h} L ${x + w} ${y} Z`} fill="#d9bd86" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <path d={`M ${x - w * 0.15} ${y - h} L ${x + w} ${y} L ${x + w * 0.25} ${y} Z`} fill="#a9824e" opacity={0.7} />
    </g>
  );
};

const smooth = (pts: Array<[number, number]>) =>
  pts.length < 3
    ? `M ${pts.map((p) => p.join(" ")).join(" L ")}`
    : `M ${pts[0].join(" ")} ` + pts.slice(1, -1).map((p, i) => { const n = pts[i + 2]; return `Q ${p[0]} ${p[1]} ${(p[0] + n[0]) / 2} ${(p[1] + n[1]) / 2}`; }).join(" ") + ` T ${pts[pts.length - 1].join(" ")}`;

const ReliefImage: React.FC<{ a: { href: string; x: number; y: number; w: number; h: number }; clip: string }> = ({ a, clip }) => {
  const [handle] = useState(() => delayRender("ảnh bóng núi"));
  return <image href={a.href} x={a.x} y={a.y} width={a.w} height={a.h} preserveAspectRatio="none" clipPath={`url(#${clip})`} style={{ mixBlendMode: "multiply" }} onLoad={() => continueRender(handle)} onError={() => continueRender(handle)} />;
};

// Vẽ SAU MapBase, TRƯỚC nhãn/điểm. songThem: sông Natural Earth không có (vd Bạch Đằng, sông Mã) — khai toạ độ thật.
//   <MapTerrain geo={makeGeo(bbox, 60, true)} songThem={[{ pts: [[106.8, 21.0], [106.85, 20.9]] }]} />
export const MapTerrain: React.FC<{ geo: Geo; songThem?: Array<{ pts: LonLat[]; rong?: number }>; hangSong?: number; tenDinh?: boolean; coMat?: number; kyHieuNui?: boolean; bongNui?: boolean }> = ({
  geo,
  songThem = [],
  hangSong = 9,
  tenDinh = false,
  coMat = 1,
  kyHieuNui = true,
  bongNui = true,
}) => {
  if (!geo.path || !geo.inv) throw new Error("MapTerrain cần geo tạo bằng makeGeo (bản mới)");
  const k = `${geo.key}|${hangSong}|${coMat}`;
  const t = (terrainCache[k] ??= buildTerrain(geo, hangSong, coMat));
  const clip = `dat${(geo.key ?? "").replace(/[^a-z0-9]/gi, "").slice(-24)}`;
  return (
    <g>
      <defs>
        <clipPath id={clip}>
          <path d={geo.landD} />
        </clipPath>
      </defs>
      {/* sóng ven bờ kiểu bản đồ cổ */}
      <path d={geo.landD} fill="none" stroke={NUOC} strokeWidth={34} strokeOpacity={0.08} />
      <path d={geo.landD} fill="none" stroke={NUOC} strokeWidth={60} strokeOpacity={0.06} strokeDasharray="2 14" />
      {bongNui && t.anh && <ReliefImage a={t.anh} clip={clip} />}
      <path d={geo.landD} fill="none" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      {t.ho.map((d, i) => <path key={"h" + i} d={d} fill="#a9c6cf" stroke={NUOC} strokeWidth={2} />)}
      {t.song.map((r, i) => <path key={"s" + i} d={r.d} fill="none" stroke={NUOC} strokeWidth={r.w} strokeLinecap="round" strokeLinejoin="round" />)}
      {songThem.map((r, i) => <path key={"st" + i} d={smooth(r.pts.map((p) => geo.P(...p)))} fill="none" stroke={NUOC} strokeWidth={r.rong ?? 4.5} strokeLinecap="round" strokeLinejoin="round" />)}
      {kyHieuNui && t.nui.map((n, i) => <Nui key={"n" + i} {...n} />)}
      {t.dinh.map((p, i) => (
        <g key={"d" + i}>
          <path d={`M ${p.xy[0] - 9} ${p.xy[1] + 6} L ${p.xy[0]} ${p.xy[1] - 10} L ${p.xy[0] + 9} ${p.xy[1] + 6} Z`} fill={INK} />
          {tenDinh && (
            <text x={p.xy[0]} y={p.xy[1] + 34} fontSize={24} fontFamily={font("body")} fontWeight={700} textAnchor="middle" fill={INK} stroke="#f8eed6" strokeWidth={5} paintOrder="stroke">
              {`${p.ten} ${p.cao}m`}
            </text>
          )}
        </g>
      ))}
    </g>
  );
};
