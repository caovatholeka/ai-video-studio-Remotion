// CHƯƠNG 5: ĐỜI SỐNG SẢN XUẤT & ĐẤU TRANH TRỊ THỦY
// Cảnh 11: lua-nuoc-va-tri-thuy (Cánh đồng lúa nước & Sơn Tinh trị thủy đắp lũy đá ngăn sóng lũ)
// Cảnh 12: nha-san-va-lang-xom (Kiến trúc nhà sàn mái thuyền & Sinh hoạt làng chạ ven sông)
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { camKeys, camTransform, ip, shakes } from "../../../kit/core/anim";
import { Actor } from "../../../kit/characters/puppet/Actor";
import { RiceField, StiltHouse, Riverbank } from "../../../kit/scenery/prehistoric";
import { ImpactFlash } from "../../../kit/effects/transform";
import { Flames, Lightning, Particles, Rain, Smoke } from "../../../kit/effects/effects";
import { font } from "../../../kit/core/fonts";
import { INK } from "../../../kit/core/palettes";
import { getScene, sec } from "../timeline";

export const LuaNuocVaTriThuyScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = getScene("lua-nuoc-va-tri-thuy");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // Thời điểm lũ lụt bùng phát & Sơn Tinh đắp đê trị thủy
  const fFlood = sec(c1.from + 1.5);
  const fSonTinhStrike = sec(c2.from + 1.0);

  // Rung lắc máy quay khi lũ va đập & núi dâng
  const shk = shakes(f, [fFlood, fSonTinhStrike], 35, 14);
  const shakeX = shk.x;
  const shakeY = shk.y;

  // Máy quay từ cánh đồng lúa thanh bình lia sang trận địa đắp đê
  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: 400, zoom: 1.1, cx: 960 + shakeX, cy: 520 + shakeY },
    { at: 800, zoom: 1.05, cx: 1040 + shakeX, cy: 530 + shakeY },
  ]);

  const isStorm = f >= fFlood;

  return (
    <AbsoluteFill style={{ backgroundColor: isStorm ? "#0f172a" : "#14532d" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          {/* Cánh đồng lúa nước ven đê sông Hồng */}
          <RiceField time={isStorm ? "chieu" : "ngay"} />

          {/* Sấm sét & mưa bão khi Thủy Tinh dâng nước ở câu 2 */}
          {isStorm && (
            <>
              {/* Mây đen u ám */}
              <rect x={0} y={0} width={1920} height={420} fill="#020617" opacity={0.7} />
              <Rain count={200} angle={-15} speed={42} opacity={0.8} />
              <Lightning at={[fFlood + 15, fFlood + 60]} x={900} />

              {/* Sóng nước lũ cuồn cuộn dâng lên từ mép sông */}
              <path
                d="M 0 740 Q 300 700 600 730 T 1200 710 T 1920 740 L 1920 1080 L 0 1080 Z"
                fill="#1e3a5f"
                opacity={0.75}
              />
            </>
          )}

          {/* Bờ lũy đá cao vút do Sơn Tinh và dân làng đắp lên ở câu 3 */}
          {f >= fSonTinhStrike && (
            <g transform="translate(960 760)">
              {/* Lũy đá ngăn dòng */}
              <polygon
                points="-380,120 -320,-80 320,-80 380,120"
                fill="#78350f"
                stroke={INK}
                strokeWidth={5}
              />
              <polygon
                points="-260,-80 -220,-220 220,-220 260,-80"
                fill="#92400e"
                stroke={INK}
                strokeWidth={5}
              />
              <text
                x={0}
                y={-140}
                fontSize={24}
                fontFamily={font("title")}
                fontWeight={800}
                fill="#fef08a"
                textAnchor="middle"
              >
                LŨY ĐÁ TRỊ THỦY NGĂN NƯỚC LŨ
              </text>
              <ImpactFlash f={f} at={fSonTinhStrike} x={0} y={-100} color="#38bdf8" size={280} dur={18} />
            </g>
          )}

          {/* Nhân vật: Nông dân gặt lúa (câu 1) -> hoảng sợ chạy (câu 2) */}
          <Actor
            costume="dongSonNam"
            scale={0.4}
            ground={840}
            start={{ x: 520, pose: "ngoi" }}
            script={[
              { at: 0, do: "walk", to: 650 },
              { at: sec(c0.from + 2.0), do: "pose", pose: "ngoi" },
              { at: fFlood, do: "pose", pose: "soHai" },
              { at: fFlood + 30, do: "walk", to: 420 },
              { at: fSonTinhStrike, do: "pose", pose: "reoHo" },
            ]}
          />

          {/* Thần Sơn Tinh giơ gậy đắp lũy đá ngăn lũ (câu 3) */}
          {f >= fFlood && (
            <Actor
              costume="sonTinh"
              scale={0.46}
              ground={830}
              start={{ x: 1220, pose: "dung" }}
              script={[
                { at: fFlood, do: "walk", to: 1100 },
                { at: fFlood + 30, do: "pose", pose: "thuThe" },
                { at: fSonTinhStrike, do: "strike", kind: "quetNgang" },
                { at: fSonTinhStrike + 30, do: "pose", pose: "chiTay" },
              ]}
            />
          )}

          <Particles kind="dust" count={30} color={isStorm ? "#94a3b8" : "#fbbf24"} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const NhaSanVaLangXomScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = getScene("nha-san-va-lang-xom");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // Máy quay lướt qua xóm làng ven sông rồi lại gần hiên nhà sàn
  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 860, cy: 540 },
    { at: 420, zoom: 1.12, cx: 960, cy: 520 },
    { at: 850, zoom: 1.06, cx: 1040, cy: 530 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e293b" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          {/* Nền bến sông ngã ba sông êm ả */}
          <Riverbank time="chieu" scale={1} y={320} />

          {/* Dãy nhà sàn uốn lượn ven sông */}
          <g transform="translate(420 540) scale(0.85)">
            <StiltHouse time="chieu" scale={1} />
          </g>
          <g transform="translate(1380 520) scale(0.95)">
            <StiltHouse time="chieu" scale={1} />
          </g>

          {/* Khói lam chiều bốc lên từ mái nhà sàn */}
          <Smoke x={440} y={420} size={40} seed={2} intensity={0.7} color="#e2e8f0" />
          <Smoke x={1400} y={400} size={45} seed={5} intensity={0.8} color="#e2e8f0" />

          {/* Bếp lửa hồng bập bùng trên sàn nhà giữa */}
          <Flames x={960} y={720} size={30} intensity={0.9} seed={1} />

          {/* Cối giã gạo đôi nhịp nhàng dưới bóng mát */}
          <g transform="translate(740 760)">
            {/* Cối đá */}
            <ellipse cx={0} cy={60} rx={45} ry={25} fill="#64748b" stroke={INK} strokeWidth={3} />
            {/* Chày giã nhấp nhô theo nhịp frame */}
            <line
              x1={-15}
              y1={-30 + Math.abs(Math.sin(f * 0.12)) * 50}
              x2={-15}
              y2={55}
              stroke="#b45309"
              strokeWidth={8}
              strokeLinecap="round"
            />
            <line
              x1={15}
              y1={-30 + Math.abs(Math.cos(f * 0.12)) * 50}
              x2={15}
              y2={55}
              stroke="#b45309"
              strokeWidth={8}
              strokeLinecap="round"
            />
          </g>

          {/* Hai phụ nữ Văn Lang cùng giã gạo bên cối */}
          <Actor
            costume="dongSonNu"
            scale={0.38}
            ground={840}
            start={{ x: 670, pose: "dung" }}
            script={[
              { at: 0, do: "pose", pose: "dung" },
              { at: sec(c2.from), do: "pose", pose: "chiTay" },
            ]}
          />
          <Actor
            costume="myNuong"
            scale={0.38}
            ground={840}
            start={{ x: 810, pose: "dung" }}
            script={[
              { at: 0, do: "pose", pose: "dung" },
              { at: sec(c2.from), do: "pose", pose: "chaoTay" },
            ]}
          />

          {/* Già làng kể chuyện bên bếp lửa cho thiếu nhi nghe */}
          <Actor
            costume="boChinh"
            scale={0.42}
            ground={840}
            start={{ x: 1120, pose: "ngoi" }}
            script={[
              { at: 0, do: "pose", pose: "ngoi" },
              { at: sec(c2.from + 1.0), do: "pose", pose: "chiTay" },
            ]}
          />

          {/* Bảng kiến trúc nhà sàn mái thuyền đối chiếu hoa văn trống đồng */}
          <g transform="translate(960 180)">
            <rect x={-260} y={-45} width={520} height={90} rx={14} fill="#fef3c7" stroke={INK} strokeWidth={3} filter="drop-shadow(0 10px 20px rgba(0,0,0,0.3))" />
            <text x={0} y={-12} fontSize={21} fontFamily={font("title")} fontWeight={800} fill="#991b1b" textAnchor="middle">
              NHÀ SÀN MÁI HÌNH THUYỀN VĂN LANG
            </text>
            <text x={0} y={22} fontSize={15} fontFamily={font("body")} fill="#78350f" textAnchor="middle">
              Kiến trúc khắc trên tang Trống đồng Đông Sơn · Tránh bão lũ & thú dữ
            </text>
          </g>

          <Particles kind="dust" count={45} color="#fed7aa" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
