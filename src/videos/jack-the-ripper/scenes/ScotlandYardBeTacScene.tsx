import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, ip } from "../../../kit/core/anim";
import { EvidenceBoardGraphic } from "../components/VictorianElements";
import { Puppet } from "../../../kit/characters/puppet/Puppet";
import { POSES } from "../../../kit/characters/puppet/poses";
import { G, cueAt } from "../timeline";

export const ScotlandYardBeTacScene: React.FC = () => {
  const f = useCurrentFrame();

  const c1 = cueAt("scotland-yard-be-tac", 1);
  const c2 = cueAt("scotland-yard-be-tac", 2);
  const c3 = cueAt("scotland-yard-be-tac", 3);
  const c4 = cueAt("scotland-yard-be-tac", 4);

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: c1, zoom: 1.15, cx: 720, cy: 500 },
    { at: c2, zoom: 1.25, cx: 1200, cy: 500 },
    { at: c3, zoom: 1.3, cx: 960, cy: 480 },
    { at: c4, zoom: 1.05, cx: 960, cy: 540 },
  ]);

  return (
    <AbsoluteFill style={{ background: "#11141c" }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {/* Nền phòng chỉ huy điều tra Scotland Yard */}
        <g transform={camTransform(cam)}>
          <rect x={-400} y={-400} width={2720} height={1880} fill="#1a1c24" />

          {/* Bảng hồ sơ điều tra gắn ghim chỉ đỏ lớn ở trung tâm */}
          <EvidenceBoardGraphic x={960} y={480} w={1280} h={780} />

          {/* Chánh thanh tra Frederick Abberline đứng quan sát bên bảng */}
          <Puppet costume="victorianDetective" pose={POSES.dung} x={240} y={820} scale={0.48} />

          {/* Cảnh sát tuần tra báo cáo (ở c1 & c2) */}
          {f >= c1 && f < c3 && (
            <Puppet costume="victorianBobby" pose={POSES.dung} x={1680} y={820} scale={0.46} flip />
          )}

          {/* Con dấu lớn "THẨM VẤN > 2.000 NGƯỜI" (ở c1) */}
          {f >= c1 && f < c2 && (
            <g transform="translate(960 220)">
              <rect x={-260} y={-35} width={520} height={70} rx={10} fill="#991b1b" stroke="#ffffff" strokeWidth={3} />
              <text x={0} y={8} textAnchor="middle" fill="#fff" fontSize={24} fontWeight="bold" letterSpacing={2}>
                THẨM VẤN HƠN 2.000 NHÂN CHỨNG
              </text>
            </g>
          )}

          {/* Kính lúp đặc tả dấu vân tay & ghi chú giới hạn khoa học thế kỷ 19 (ở c3) */}
          {f >= c3 && f < c4 && (
            <g transform="translate(960 520)">
              {/* Vầng sáng kính lúp */}
              <circle cx={0} cy={0} r={220} fill="#f8fafc" stroke="#d9a43c" strokeWidth={12} opacity={0.95} />
              {/* Cán kính lúp bằng đồng */}
              <line x1={150} y1={150} x2={280} y2={280} stroke="#99732b" strokeWidth={24} strokeLinecap="round" />
              <line x1={150} y1={150} x2={280} y2={280} stroke="#d9a43c" strokeWidth={12} strokeLinecap="round" />
              {/* Dấu vân tay mờ bên trong kính lúp */}
              {Array.from({ length: 6 }, (_, i) => (
                <ellipse
                  key={i}
                  cx={0}
                  cy={-10}
                  rx={25 + i * 22}
                  ry={35 + i * 26}
                  fill="none"
                  stroke="#374151"
                  strokeWidth={4}
                  strokeDasharray="14 6"
                />
              ))}
              {/* Dấu chéo đỏ biểu thị: CHƯA CÓ CÔNG NGHỆ */}
              <line x1={-120} y1={-120} x2={120} y2={120} stroke="#dc2626" strokeWidth={14} strokeLinecap="round" />
              <line x1={120} y1={-120} x2={-120} y2={120} stroke="#dc2626" strokeWidth={14} strokeLinecap="round" />
              <text x={0} y={160} textAnchor="middle" fill="#dc2626" fontSize={26} fontWeight="bold">
                CHƯA CÓ LƯU TRỮ VÂN TAY & ADN
              </text>
            </g>
          )}

          {/* Con dấu kết luận điều tra bế tắc (ở c4) */}
          {f >= c4 && (
            <g transform="translate(960 540) rotate(-8)">
              <rect x={-320} y={-70} width={640} height={140} rx={16} fill="#7f1d1d" stroke="#fca5a5" strokeWidth={6} strokeDasharray="16 8" />
              <text x={0} y={15} textAnchor="middle" fill="#fef2f2" fontSize={48} fontWeight="bold" letterSpacing={4}>
                HỒ SƠ BẾ TẮC
              </text>
            </g>
          )}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
