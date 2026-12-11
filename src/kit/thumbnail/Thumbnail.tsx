// KHUÔN THUMBNAIL YOUTUBE (vẽ ở 1920×1080, xuất 1280×720). Công thức chung cho mọi mô típ:
//  - 1 nhân vật/vật chính TO, biểu cảm mạnh (chiếm 40–50% khung), nhìn vào chữ hoặc người xem
//  - ≤ 4 từ chữ LỚN, viền đen dày, 2 màu tương phản; chữ không trùng y nguyên tiêu đề (bổ sung tò mò)
//  - 1 điểm nhấn: con dấu năm / mũi tên / vòng đỏ; nền tối hơn chủ thể, có vignette
//  - Góc phải dưới để trống (YouTube đè thời lượng video lên đó)
import React from "react";
import { AbsoluteFill } from "remotion";
import { font } from "../core/fonts";
import { INK } from "../core/palettes";

export type ThumbLine = { text: string; size: number; color: string; stroke?: string; font?: string; rotate?: number };

export const Thumbnail: React.FC<{
  world?: React.ReactNode; // nền + nhân vật dạng SVG (toạ độ 1920×1080)
  overlay?: React.ReactNode; // lớp HTML phía trên (tuỳ chọn)
  lines: ThumbLine[]; // các dòng chữ lớn (từ trên xuống)
  textSide?: "left" | "right";
  stamp?: { text: string; color?: string; x: number; y: number; rotate?: number };
  vignette?: number;
}> = ({ world, overlay, lines, textSide = "left", stamp, vignette = 0.55 }) => (
  <AbsoluteFill style={{ background: "#111" }}>
    {world && <svg width={1920} height={1080} style={{ position: "absolute" }}>{world}</svg>}
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at ${textSide === "left" ? "70%" : "30%"} 45%, rgba(0,0,0,0) 40%, rgba(0,0,0,${vignette}) 100%)` }} />
    <AbsoluteFill style={{ background: `linear-gradient(${textSide === "left" ? "90deg" : "270deg"}, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 55%)` }} />
    {overlay}
    <div style={{ position: "absolute", top: 80, [textSide]: 70, width: 1050, display: "flex", flexDirection: "column", alignItems: textSide === "left" ? "flex-start" : "flex-end", gap: 0 }}>
      {lines.map((l, i) => (
        <div
          key={i}
          style={{
            fontFamily: font(l.font ?? "headline"), // Oswald: dấu tiếng Việt gọn; Bangers vẽ dấu huyền/ngã rất to
            fontWeight: 900,
            fontSize: l.size,
            lineHeight: 0.98,
            color: l.color,
            WebkitTextStroke: `${Math.round(l.size / 9)}px ${l.stroke ?? INK}`,
            paintOrder: "stroke fill",
            textShadow: `0 ${Math.round(l.size / 14)}px 0 ${l.stroke ?? INK}`,
            transform: `rotate(${l.rotate ?? -2}deg)`,
            letterSpacing: 2,
            whiteSpace: "nowrap",
          }}
        >
          {l.text}
        </div>
      ))}
    </div>
    {stamp && (
      <div style={{ position: "absolute", left: stamp.x, top: stamp.y, padding: "10px 34px", background: stamp.color ?? "#c0392b", color: "#fff6e0", fontFamily: font("title"), fontWeight: 900, fontSize: 130, border: `10px solid ${INK}`, borderRadius: 22, transform: `rotate(${stamp.rotate ?? -8}deg)`, boxShadow: `12px 12px 0 ${INK}` }}>
        {stamp.text}
      </div>
    )}
  </AbsoluteFill>
);
