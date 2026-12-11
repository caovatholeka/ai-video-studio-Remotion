import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

export const VbhThumbnail: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000000" }}>
    <Img
      src={staticFile("ai/veyotra-black-hole-001/thumbnail/TH-02.png")}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  </AbsoluteFill>
);
