import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, parallaxCam, ip } from "../../../kit/core/anim";
import { Fog, Rain } from "../../../kit/effects/effects";
import { Puppet } from "../../../kit/characters/puppet/Puppet";
import { POSES } from "../../../kit/characters/puppet/poses";
import { Bust, placeBust } from "../../../kit/characters/bust/Bust";
import { VictorianBuildings, CobblestoneRoad, GasLamp } from "../components/VictorianElements";
import { G, cueAt } from "../timeline";

export const HaiAnMangDauScene: React.FC = () => {
  const f = useCurrentFrame();

  const c1 = cueAt("hai-an-mang-dau", 1);
  const c2 = cueAt("hai-an-mang-dau", 2);
  const c3 = cueAt("hai-an-mang-dau", 3);
  const c4 = cueAt("hai-an-mang-dau", 4);

  // Máy quay đổi theo nhịp câu chuyện
  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: c1, zoom: 1.15, cx: 650, cy: 520 },
    { at: c2, zoom: 1.05, cx: 1200, cy: 540 },
    { at: c3, zoom: 1.25, cx: 960, cy: 580 },
    { at: c4, zoom: 1.0, cx: 960, cy: 540 },
  ]);

  return (
    <AbsoluteFill style={{ background: "#0e1017" }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {/* Phông nhà gạch tối hẻm Buck's Row và Hanbury St */}
        <g transform={camTransform(parallaxCam(cam, 0.5))}>
          <VictorianBuildings baseY={820} seed="bucks-row" />
        </g>

        {/* Mặt đường đá cuội và nhân vật */}
        <g transform={camTransform(cam)}>
          <CobblestoneRoad baseY={820} height={320} />
          <GasLamp x={380} y={820} s={0.9} flickerSeed="b1" />
          <GasLamp x={1520} y={820} s={0.9} flickerSeed="b2" />

          {/* Cảnh sát London thời Victoria (Bobby) cầm đèn rọi hiện trường */}
          <Puppet costume="victorianBobby" pose={POSES.dung} x={480} y={820} scale={0.42} />

          {/* Dải dây phong tỏa cảnh sát thời Victoria và biển tên Buck's Row */}
          <g transform="translate(420 620)">
            <rect x={-80} y={-18} width={160} height={36} fill="#141824" stroke="#d9a43c" strokeWidth={2} />
            <text x={0} y={6} textAnchor="middle" fill="#d9a43c" fontSize={16} fontWeight="bold">
              POLICE LINE
            </text>
          </g>

          {/* Thẻ chân dung trang nghiêm Mary Ann Nichols (ở c1) */}
          {f >= c1 && f < c2 && (
            <g transform={`translate(680 420) scale(${ip(f, [c1, c1 + 15], [0.85, 1])})`}>
              <rect x={-160} y={-180} width={320} height={360} rx={14} fill="#181a24" stroke="#d9a43c" strokeWidth={4} />
              <Bust costume="victorianWoman" face="Calm" transform={placeBust(0, 30, 0.32)} />
              <rect x={-140} y={110} width={280} height={50} rx={6} fill="#10121a" />
              <text x={0} y={135} textAnchor="middle" fill="#fff" fontSize={18} fontWeight="bold">
                MARY ANN NICHOLS
              </text>
              <text x={0} y={152} textAnchor="middle" fill="#d9a43c" fontSize={13}>
                47 TUỔI • BUCK'S ROW
              </text>
            </g>
          )}

          {/* Thẻ chân dung trang nghiêm Annie Chapman (ở c2) */}
          {f >= c2 && f < c3 && (
            <g transform={`translate(1220 420) scale(${ip(f, [c2, c2 + 15], [0.85, 1])})`}>
              <rect x={-160} y={-180} width={320} height={360} rx={14} fill="#181a24" stroke="#d9a43c" strokeWidth={4} />
              <Bust costume="victorianWoman" face="Calm" transform={placeBust(0, 30, 0.32)} />
              <rect x={-140} y={110} width={280} height={50} rx={6} fill="#10121a" />
              <text x={0} y={135} textAnchor="middle" fill="#fff" fontSize={18} fontWeight="bold">
                ANNIE CHAPMAN
              </text>
              <text x={0} y={152} textAnchor="middle" fill="#d9a43c" fontSize={13}>
                47 TUỔI • 29 HANBURY ST
              </text>
            </g>
          )}

          {/* Bác sĩ pháp y và tài liệu giải phẫu (ở c3) */}
          {f >= c3 && f < c4 && (
            <g transform="translate(960 480)">
              <rect x={-240} y={-120} width={480} height={240} rx={12} fill="#1c1e29" stroke="#9ca3af" strokeWidth={3} />
              <text x={0} y={-70} textAnchor="middle" fill="#f59e0b" fontSize={24} fontWeight="bold">
                BÁO CÁO PHÁP Y THỜI VICTORIA
              </text>
              <text x={0} y={-30} textAnchor="middle" fill="#e5e7eb" fontSize={18}>
                "Vết cắt chuẩn xác bằng dao phẫu thuật dài."
              </text>
              <text x={0} y={5} textAnchor="middle" fill="#9ca3af" fontSize={17}>
                Bác sĩ George Bagster Phillips nhận định:
              </text>
              <text x={0} y={40} textAnchor="middle" fill="#ef4444" fontSize={19} fontWeight="bold">
                KẺ THỦ ÁC CÓ KIẾN THỨC Y KHOA GIẢI PHẪU
              </text>
            </g>
          )}

          {/* Đám đông người dân hoang mang (ở c4) */}
          {f >= c4 && (
            <g>
              <Puppet costume="victorianWoman" pose={POSES.dung} x={750} y={820} scale={0.38} />
              <Puppet costume="vanPhong" pose={POSES.dung} x={860} y={820} scale={0.4} />
              <Puppet costume="victorianWoman" pose={POSES.dung} x={1080} y={820} scale={0.38} flip />
              <Puppet costume="victorianBobby" pose={POSES.dung} x={1240} y={820} scale={0.42} flip />
              {/* Bảng thông báo khẩn của Cảnh sát */}
              <g transform="translate(960 320)">
                <rect x={-200} y={-40} width={400} height={80} rx={8} fill="#991b1b" stroke="#fff" strokeWidth={4} />
                <text x={0} y={10} textAnchor="middle" fill="#fff" fontSize={28} fontWeight="bold">
                  BÁO ĐỘNG TOÀN KHU VỰC
                </text>
              </g>
            </g>
          )}
        </g>
      </svg>

      <svg width={1920} height={1080} style={{ position: "absolute", pointerEvents: "none" }}>
        <Fog opacity={0.32} />
        <Rain count={20} speed={1.0} angle={8} />
      </svg>
    </AbsoluteFill>
  );
};
