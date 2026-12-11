import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { font } from "../../kit/core/fonts";

export const SolarOdysseyThumbnail: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#02040a", overflow: "hidden" }}>
    <Img
      src={staticFile("solar_odyssey_001/references/thumb_hero.png")}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: "50% 50%",
      }}
    />
    {/* Soft local dark glow behind upper-left typography ONLY, keeping Earth & Milky Way radiant */}
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse 62% 58% at 22% 28%, rgba(2,5,14,0.72) 0%, rgba(2,5,14,0.28) 58%, rgba(2,5,14,0) 100%)",
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 84,
        top: 84,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 18,
      }}
    >
      <div
        style={{
          padding: "10px 24px",
          borderRadius: 6,
          background: "rgba(6, 18, 36, 0.82)",
          border: "2px solid rgba(56, 189, 248, 0.78)",
          fontFamily: font("scifi"),
          fontWeight: 700,
          fontSize: 32,
          letterSpacing: 6,
          color: "#7dd3fc",
          boxShadow: "0 6px 24px rgba(0,0,0,0.65)",
        }}
      >
        8 PLANETS · ONE PROBE
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontFamily: font("headline"),
          fontWeight: 700,
          fontSize: 188,
          lineHeight: 0.9,
          letterSpacing: 5,
        }}
      >
        <span
          style={{
            color: "#ffffff",
            WebkitTextStroke: "8px rgba(2, 6, 14, 0.88)",
            paintOrder: "stroke fill",
            textShadow: "0 12px 36px rgba(0,0,0,0.92)",
          }}
        >
          SOLAR
        </span>
        <span
          style={{
            color: "#ffd23f",
            WebkitTextStroke: "8px rgba(2, 6, 14, 0.92)",
            paintOrder: "stroke fill",
            textShadow: "0 12px 38px rgba(0,0,0,0.95)",
          }}
        >
          ODYSSEY
        </span>
      </div>
    </div>
  </AbsoluteFill>
);
