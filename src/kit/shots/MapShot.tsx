// MẪU KHUNG: BẢN ĐỒ — bờ biển thật (Natural Earth), điểm/vùng hiện lần lượt theo lời, đường đi vẽ dần, máy đẩy chậm.
// Vị trí lịch sử chưa chắc chắn (vd 15 bộ Văn Lang) → đặt note="Vị trí phỏng đoán theo sử cũ".
//   <MapShot bbox={[[103.5, 17.5], [108.5, 23]]} title="15 bộ của Văn Lang"
//     markers={[{ at: 1, lonlat: [105.85, 21.03], label: "Giao Chỉ" }, { at: 2.5, lonlat: [105.78, 19.8], label: "Cửu Chân" }]} />
import React from "react";
import { AbsoluteFill } from "remotion";
import { camTransform, clamp, ip } from "../core/anim";
import { font } from "../core/fonts";
import { INK } from "../core/palettes";
import { LonLat, makeGeo, makeRoute, MapBase, MapLabel, MapMarker, MapTerrain, RouteLine } from "../maps/geo";
import { CamMove, moveCam, useShot } from "./common";

export type MapShotProps = {
  bbox: [LonLat, LonLat];
  title?: string;
  note?: string; // ghi chú nhỏ góc dưới phải (độ tin cậy, nguồn)
  labels?: Array<{ lonlat: LonLat; text: string; size?: number; at?: number }>; // nhãn vùng lớn (biển, sông)
  markers?: Array<{ at: number; lonlat: LonLat; label?: string; color?: string; flag?: boolean; side?: "tren" | "duoi" | "trai" | "phai" }>; // side: nhãn nằm phía nào của điểm (tránh đè nhau)
  routes?: Array<{ pts: LonLat[]; from: number; to: number; color?: string }>;
  focus?: LonLat; // điểm máy đẩy vào
  diaHinh?: boolean; // sông, hồ, núi, cao nguyên, đỉnh (mặc định bật); false = chỉ đất liền và biển
  songThem?: Array<{ pts: LonLat[]; rong?: number }>; // sông Natural Earth không có (Bạch Đằng, sông Mã…): toạ độ thật
  tenDinh?: boolean; // ghi tên + độ cao các đỉnh núi
  move?: CamMove;
};

export const MapShot: React.FC<MapShotProps> = ({ bbox, title, note, labels = [], markers = [], routes = [], focus, move = "day-vao", diaHinh = true, songThem, tenDinh }) => {
  const { f, t, s } = useShot();
  const geo = makeGeo(bbox, 60, diaHinh);
  // vùng nhỏ (một nước) thì ký hiệu núi to hơn, vùng lớn (cả châu lục) thì nhỏ lại
  const span = Math.max(bbox[1][0] - bbox[0][0], bbox[1][1] - bbox[0][1]);
  const coMat = Math.min(1.3, Math.max(0.6, 12 / span));
  const [fx, fy] = focus ? geo.P(...focus) : [960, 540];
  const cam = moveCam(t, move, 1.02, fx, fy, f);
  return (
    <AbsoluteFill style={{ backgroundColor: "#c9d3c0" }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={camTransform(cam)}>
          <MapBase geo={geo} grid={[[100, 102, 104, 106, 108, 110, 112], [8, 10, 12, 14, 16, 18, 20, 22, 24]]} />
          {diaHinh && <MapTerrain geo={geo} songThem={songThem} tenDinh={tenDinh} coMat={coMat} />}
          {labels.map((l, i) => (
            <MapLabel key={i} geo={geo} at={l.lonlat} text={l.text} size={l.size ?? 44} italic opacity={clamp((f - s(l.at ?? 0)) / 10, 0, 0.75)} />
          ))}
          {routes.map((r, i) => (
            <RouteLine key={i} route={makeRoute(geo, r.pts)} progress={ip(f, [s(r.from), s(r.to)], [0, 1])} color={r.color} />
          ))}
          {markers.map((m, i) => {
            if (f < s(m.at)) return null;
            const p = ((f - s(m.at)) % 45) / 45;
            const [mx, my] = geo.P(...m.lonlat);
            const side = m.side ?? "duoi";
            const lx = side === "trai" ? mx - 26 : side === "phai" ? mx + 26 : mx;
            const ly = side === "tren" ? my - (m.flag ? 110 : 30) : side === "duoi" ? my + 60 : my + 15;
            const anchor = side === "trai" ? "end" : side === "phai" ? "start" : "middle";
            return (
              <g key={i}>
                <MapMarker geo={geo} at={m.lonlat} color={m.color} flag={m.flag} pulse={p} />
                {m.label && (
                  <text x={lx} y={ly} fontSize={44 / cam.zoom} fontFamily={font("title")} fontWeight={900} textAnchor={anchor} fill={m.color ?? "#b23a2b"} stroke="#f8eed6" strokeWidth={9 / cam.zoom} paintOrder="stroke" opacity={clamp((f - s(m.at)) / 8, 0, 1)}>
                    {m.label}
                  </text>
                )}
              </g>
            );
          })}
        </g>
      </svg>
      {title && (
        <div style={{ position: "absolute", left: 90, top: 80, padding: "12px 32px", background: "#f8eed6", border: `6px solid ${INK}`, boxShadow: `8px 8px 0 ${INK}`, fontFamily: font("title"), fontWeight: 900, fontSize: 60, color: INK, opacity: clamp(f / 10, 0, 1) }}>
          {title}
        </div>
      )}
      {note && <div style={{ position: "absolute", right: 70, top: 92, fontFamily: font("body"), fontWeight: 700, fontSize: 30, color: INK, background: "rgba(248,238,214,0.85)", padding: "6px 16px", borderRadius: 8 }}>{note}</div>}
    </AbsoluteFill>
  );
};
