import React from "react";
import { Img, staticFile } from "remotion";
import { Thumbnail } from "../../kit/thumbnail/Thumbnail";

export const Short2Thumbnail: React.FC = () => (
  <Thumbnail
    textSide="right"
    lines={[
      { text: "ĐIỂN TRIỆT", size: 170, color: "#ffd23f" },
      { text: "ĐÊM ĐỔI VẬN", size: 120, color: "#ffffff" },
    ]}
    stamp={{ text: "NĂM 546", x: 1100, y: 720, color: "#c0392b" }}
    overlay={
      <div style={{ position: "absolute", left: -50, top: 0, width: 1000, height: 1080, overflow: "hidden" }}>
        <Img
          src={staticFile("ai/van-xuan-ai/nhan-vat/lyBi.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.1) brightness(0.9)" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(0,0,0,0) 60%, #111111 100%)" }} />
      </div>
    }
    vignette={0.65}
  />
);
