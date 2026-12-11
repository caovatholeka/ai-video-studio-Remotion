// Component bản đồ di chỉ khảo cổ học Việt Nam
import React from "react";
import { makeGeo, MapBase, MapMarker, MapLabel, type Geo } from "./geo";
import { DI_CHI_VIET_NAM, VIETNAM_BBOX, type DiChi } from "./di-chi";
import { font } from "../core/fonts";
import { INK } from "../core/palettes";

export interface DiChiMapProps {
  geo?: Geo;
  progress?: number; // 0..1 để hiện dần các điểm theo tiến trình thời gian
  activeId?: string; // Highlight di chỉ đang nói tới
  showLabels?: boolean;
  scale?: number;
  x?: number;
  y?: number;
}

export const DiChiMap: React.FC<DiChiMapProps> = ({
  geo = makeGeo(VIETNAM_BBOX, 70),
  progress = 1,
  activeId,
  showLabels = true,
  scale = 1,
  x = 0,
  y = 0,
}) => {
  const visibleCount = Math.floor(progress * DI_CHI_VIET_NAM.length);

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Nền bản đồ */}
      <MapBase geo={geo} sea="#bae6fd" land="#fef3c7" />

      {/* Nhãn Biển Đông */}
      <MapLabel geo={geo} at={[111.5, 15.5]} text="BIỂN ĐÔNG" size={42} opacity={0.45} color="#0369a1" italic />

      {/* Các điểm di chỉ hiện dần */}
      {DI_CHI_VIET_NAM.slice(0, visibleCount).map((item, idx) => {
        const isActive = activeId === item.id;
        const color = item.color ?? "#b91c1c";
        const [px, py] = geo.P(item.lon, item.lat);

        // Đảo vị trí nhãn để tránh đè chữ nhau ở cụm Bắc Bộ
        const isLeft = idx % 2 === 1 && item.lat > 19;
        const labelW = item.ten.length * 9.5 + 16;
        const lx = isLeft ? px - labelW - 14 : px + 14;
        const ly = py - 12 + ((idx % 3) - 1) * 6;

        return (
          <g key={item.id}>
            <MapMarker
              geo={geo}
              at={[item.lon, item.lat]}
              color={color}
              pulse={isActive ? 0.6 : undefined}
            />
            {showLabels && (
              <g>
                <rect
                  x={lx}
                  y={ly - 14}
                  width={labelW}
                  height={22}
                  rx={4}
                  fill="#ffffff"
                  stroke={INK}
                  strokeWidth={2}
                  opacity={0.94}
                />
                <text
                  x={lx + 8}
                  y={ly + 2}
                  fontSize={13}
                  fontFamily={font("body")}
                  fontWeight={700}
                  fill={color}
                >
                  {item.ten}
                </text>
              </g>
            )}
          </g>
        );
      })}

      {/* Bảng chú giải thời kỳ góc dưới bên phải */}
      <g transform="translate(1420 620)">
        <rect x={0} y={0} width={450} height={380} rx={12} fill="#ffffff" stroke={INK} strokeWidth={4} opacity={0.94} />
        <text x={25} y={45} fontSize={22} fontFamily={font("title")} fontWeight={700} fill={INK}>
          CÁC THỜI KỲ KHẢO CỔ VIỆT NAM
        </text>
        <line x1={25} y1={60} x2={425} y2={60} stroke="#cbd5e1" strokeWidth={2} />

        {[
          { color: "#b91c1c", label: "Sơ kỳ Đá cũ (~800k - 300k năm)" },
          { color: "#c2410c", label: "Hậu kỳ Đá cũ (~30k - 11k năm)" },
          { color: "#d97706", label: "Đá giữa Hòa Bình (~18k - 7k năm)" },
          { color: "#4d7c0f", label: "Đá mới (Bắc Sơn, Quỳnh Văn, Đa Bút)" },
          { color: "#0d9488", label: "Đá mới ven biển (Hạ Long)" },
          { color: "#0284c7", label: "Kim khí Bắc Bộ (Phùng Nguyên, Gò Mun)" },
          { color: "#e11d48", label: "Văn hóa Sa Huỳnh (Miền Trung)" },
          { color: "#7c3aed", label: "Văn hóa Đồng Nai (Nam Bộ)" },
        ].map((legend, li) => (
          <g key={li} transform={`translate(25 ${95 + li * 34})`}>
            <circle cx={10} cy={0} r={8} fill={legend.color} stroke={INK} strokeWidth={2} />
            <text x={30} y={5} fontSize={15} fontFamily={font("body")} fontWeight={600} fill="#334155">
              {legend.label}
            </text>
          </g>
        ))}
      </g>
    </g>
  );
};
