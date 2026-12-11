import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { font } from "../../kit/core/fonts";

export const RomanSlaveThumbnail: React.FC = () => {
  const headline = font("headline");
  const body = font("body");

  return (
    <AbsoluteFill style={{ backgroundColor: "#080706", overflow: "hidden" }}>
      {/* Shift flipped 1920x1080 plate +150px right so left headline zone clears Felix's face completely */}
      <Img
        src={staticFile("roman_slave_117/thumbnail_base.png")}
        style={{
          position: "absolute",
          top: 0,
          left: 150,
          width: 1920,
          height: 1080,
          objectFit: "cover",
          objectPosition: "left center",
          filter: "contrast(1.13) saturate(1.16) brightness(1.04)",
        }}
      />

      {/* Seamless left-side charcoal wall extension & headline backdrop stopping cleanly before Felix's face (~665px) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(90deg, #080706 0%, #080706 11%, rgba(8, 7, 6, 0.92) 24%, rgba(8, 7, 6, 0.48) 33%, rgba(8, 7, 6, 0) 39%)",
          pointerEvents: "none",
        }}
      />

      {/* Subtle cinematic vignette keeping bottom-right corner calm for YouTube timestamp */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 86% 86% at 62% 48%, rgba(0, 0, 0, 0) 58%, rgba(4, 3, 3, 0.52) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* High-CTR Left Focal Hook Block: Crimson Roman Badge + 3-Word Giant Typography */}
      <div
        style={{
          position: "absolute",
          top: 138,
          left: 56,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 20,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            padding: "10px 22px",
            background: "linear-gradient(135deg, #B22015 0%, #7B110A 100%)",
            border: "3px solid #FFD23F",
            borderRadius: 6,
            boxShadow: "0 10px 26px rgba(0, 0, 0, 0.88)",
            fontFamily: body,
            fontWeight: 800,
            fontSize: 33,
            letterSpacing: "3px",
            color: "#FFF7E0",
            textTransform: "uppercase",
          }}
        >
          ROME · 117 AD
        </div>

        <div
          style={{
            fontFamily: headline,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "1px",
            lineHeight: 0.92,
            paintOrder: "stroke fill",
            WebkitTextStroke: "14px rgba(7, 5, 4, 0.97)",
            textShadow: "0 14px 34px rgba(0, 0, 0, 0.96), 0 4px 10px rgba(0, 0, 0, 0.98)",
          }}
        >
          <div style={{ fontSize: 152, color: "#FFFFFF" }}>YOU OWN</div>
          <div
            style={{
              fontSize: 168,
              color: "#FFD23F",
              marginTop: 8,
              filter: "drop-shadow(0 0 20px rgba(255, 198, 42, 0.28))",
            }}
          >
            NOTHING
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
