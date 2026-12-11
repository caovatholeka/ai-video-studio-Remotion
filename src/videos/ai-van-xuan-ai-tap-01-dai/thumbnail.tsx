import React from "react";
import { Img, staticFile } from "remotion";
import { Thumbnail } from "../../kit/thumbnail/Thumbnail";

export const DaiThumbnail: React.FC = () => (
  <Thumbnail
    textSide="right"
    lines={[
      { text: "VẠN XUÂN", size: 180, color: "#ffd23f" },
      { text: "GIẤC MƠ 60 NĂM", size: 120, color: "#ffffff" },
    ]}
    stamp={{ text: "542–602", x: 1050, y: 720, color: "#c0392b" }}
    overlay={
      <div style={{ position: "absolute", left: -50, top: 0, width: 1000, height: 1080, overflow: "hidden" }}>
        <Img
          src={staticFile("ai/van-xuan-ai/nhan-vat/lyBi.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "contrast(1.1) brightness(0.95)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(90deg, rgba(0,0,0,0) 60%, #111111 100%)",
          }}
        />
      </div>
    }
    vignette={0.65}
  />
);
