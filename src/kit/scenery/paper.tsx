// Nền giấy cũ (bản đồ, tiêu đề lịch sử, cổ tích).
import React from "react";
import { AbsoluteFill } from "remotion";
import { C } from "../core/palettes";

export const PaperBg: React.FC<{ color?: string; light?: string; dark?: string }> = ({ color = C.paper, light = C.paperLight, dark = C.paperDark }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 42%, ${light} 0%, ${color} 55%, ${dark} 100%)` }}>
    <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, mixBlendMode: "multiply", opacity: 0.22 }}>
      <filter id="paperNoise">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={3} seed={3} />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#paperNoise)" />
    </svg>
  </AbsoluteFill>
);
