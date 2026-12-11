// Thumbnail VEYOTRA EP01 — ảnh nền Muse (không chữ) + chữ vẽ bằng code cho sắc nét.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { font } from "../../kit/core/fonts";

export const THUMB_BG = "ai/veyotra-exoplanets-ep01/thumbnail/THUMB_BG.png";
const TEXT_SIDE: "left" | "right" = "right";

export const Thumbnail: React.FC = () => {
  const head = font("headline");
  const isRight = TEXT_SIDE === "right";
  const stroke = "0 0 2px #000, 0 6px 0 rgba(0,0,0,0.85), 0 10px 40px rgba(0,0,0,0.9)";
  return (
    <AbsoluteFill style={{ backgroundColor: "#05080D" }}>
      <Img src={staticFile(THUMB_BG)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "saturate(1.18) contrast(1.08)" }} />
      <AbsoluteFill
        style={{
          background: isRight
            ? "linear-gradient(270deg, rgba(3,5,10,0.78) 0%, rgba(3,5,10,0.35) 38%, rgba(3,5,10,0) 60%)"
            : "linear-gradient(90deg, rgba(3,5,10,0.78) 0%, rgba(3,5,10,0.35) 38%, rgba(3,5,10,0) 60%)"
        }}
      />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)" }} />
      <div
        style={{
          position: "absolute",
          top: 70,
          [isRight ? "right" : "left"]: 80,
          width: 860,
          display: "flex",
          flexDirection: "column",
          alignItems: isRight ? "flex-end" : "flex-start",
          textAlign: isRight ? "right" : "left"
        }}
      >
        <div
          style={{
            fontFamily: head,
            fontWeight: 700,
            fontSize: 54,
            letterSpacing: "0.06em",
            color: "#fff",
            background: "#E8352B",
            padding: "6px 26px 10px",
            borderRadius: 10,
            boxShadow: "0 8px 30px rgba(0,0,0,0.6)",
            textTransform: "uppercase"
          }}
        >
          2 Real Planets
        </div>
        <div style={{ fontFamily: head, fontWeight: 700, fontSize: 160, lineHeight: 0.95, marginTop: 24, color: "#fff", textShadow: stroke, textTransform: "uppercase", WebkitTextStroke: "4px #000", whiteSpace: "nowrap" }}>
          Could We
        </div>
        <div style={{ fontFamily: head, fontWeight: 700, fontSize: 270, lineHeight: 0.92, color: "#FFD23F", textShadow: stroke, textTransform: "uppercase", WebkitTextStroke: "5px #000", whiteSpace: "nowrap" }}>
          Live
        </div>
        <div style={{ fontFamily: head, fontWeight: 700, fontSize: 270, lineHeight: 0.92, color: "#FFD23F", textShadow: stroke, textTransform: "uppercase", WebkitTextStroke: "5px #000", whiteSpace: "nowrap" }}>
          Here?
        </div>
      </div>
    </AbsoluteFill>
  );
};
