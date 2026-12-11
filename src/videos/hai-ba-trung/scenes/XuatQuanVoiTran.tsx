// Cảnh custom cho k205: ĐOÀN VOI TRẬN XUẤT KÍCH TẠI HÁT MÔN
// Hai Bà Trưng cưỡi tháp bành voi chiến khổng lồ dẫn đầu nghĩa quân Lạc Việt rầm rập tiến quân
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { camTransform, ip } from "../../../kit/core/anim";
import { font } from "../../../kit/core/fonts";
import { INK } from "../../../kit/core/palettes";
import { Particles } from "../../../kit/effects/effects";
import { WarElephant } from "../../../kit/props/elephant";
import { DongSonSpear, DongSonShield } from "../../../kit/props/weapons";
import { PlaceBg } from "../../../kit/shots/common";

export const XuatQuanVoiTran: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Máy quay lia chậm từ trái sang phải theo bước tiến của đoàn voi chiến
  const camX = ip(frame, [0, 350], [900, 1020]);
  const camY = 520;
  // Rung màn hình theo nhịp dậm chân của voi
  const shake = Math.sin(frame * 0.35) * (Math.abs(Math.sin(frame * 0.18)) > 0.85 ? 6 : 0);

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e1e1e" }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {/* Lớp nền bờ sông Hát Môn mờ sương buổi sớm */}
        <g transform={camTransform({ cx: 960, cy: 520, zoom: 1.05 })}>
          <PlaceBg place="ben-song" time="ngay" seed={205} />
        </g>

        {/* Lớp xa: Đoàn voi chiến phụ & hàng cờ khởi nghĩa phía sau */}
        <g transform={camTransform({ cx: camX * 0.75, cy: camY, sy: shake * 0.4, zoom: 1.05 })}>
          {/* Thớt voi phụ thứ 2 phía xa */}
          <WarElephant
            x={340 + frame * 1.2}
            y={520}
            scale={0.48}
            walking={true}
            speed={0.16}
            rider="nghiaQuan"
            banner={true}
            dust={true}
            seed={2}
          />
          {/* Thớt voi phụ thứ 3 */}
          <WarElephant
            x={-180 + frame * 1.2}
            y={540}
            scale={0.42}
            walking={true}
            speed={0.15}
            rider="nghiaQuan"
            banner={true}
            dust={true}
            seed={3}
          />
        </g>

        {/* Lớp giữa: Hàng ngũ nghĩa quân Lạc Việt cầm giáo mác, khiên đồng đi theo voi chiến */}
        <g transform={camTransform({ cx: camX * 0.9, cy: camY, sy: shake * 0.6, zoom: 1.05 })}>
          {[-200, -80, 40, 160, 280, 400, 520].map((gx, idx) => (
            <g key={idx} transform={`translate(${gx + frame * 2.0} ${680 + (idx % 2) * 20})`}>
              <DongSonSpear scale={0.55} angle={35 + (idx % 3) * 6} />
              <DongSonShield x={25} y={-30} scale={0.45} seed={idx} />
            </g>
          ))}
        </g>

        {/* Lớp tiền cảnh CHÍNH: VOI CHIẾN KHỔNG LỒ CỦA HAI BÀ TRƯNG */}
        <g transform={camTransform({ cx: camX, cy: camY, sy: shake, zoom: 1.05 })}>
          <WarElephant
            x={780 + frame * 1.8}
            y={660}
            scale={0.92}
            walking={true}
            speed={0.18}
            trumpeting={true}
            rider="haiBaTrung"
            banner={true}
            dust={true}
            seed={1}
          />
        </g>

        {/* Bụi bay mù mịt sa trường */}
        <Particles kind="dust" count={35} seed="xq205" />
      </svg>

      {/* Bảng chữ lớn giật tít sử thi */}
      <div
        style={{
          position: "absolute",
          left: 90,
          top: 90,
          padding: "14px 34px",
          background: "#fef08a",
          border: `6px solid ${INK}`,
          boxShadow: `10px 10px 0 ${INK}`,
          fontFamily: font("title"),
          fontWeight: 900,
          fontSize: 54,
          color: INK,
          letterSpacing: 2,
        }}
      >
        ĐOÀN VOI TRẬN XUẤT KÍCH
      </div>
      <div
        style={{
          position: "absolute",
          left: 95,
          top: 185,
          padding: "8px 20px",
          background: "#dc2626",
          border: `4px solid ${INK}`,
          fontFamily: font("body"),
          fontWeight: 800,
          fontSize: 28,
          color: "#fff",
        }}
      >
        Hát Môn dấy binh · Rung chuyển Giao Chỉ
      </div>
    </AbsoluteFill>
  );
};
