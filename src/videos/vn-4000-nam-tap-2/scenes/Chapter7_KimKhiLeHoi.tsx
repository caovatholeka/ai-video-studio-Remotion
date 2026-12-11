// CHƯƠNG 7: ĐỈNH CAO LUYỆN KIM ĐỒNG THAU & HỘI HÈ SÔNG NƯỚC
// Cảnh 15: xuong-duc-dong-son (Xưởng đúc đồng Đông Sơn: Lò nung, tách khuôn sa thạch, bóng Thánh Gióng)
// Cảnh 16: le-hoi-trong-dong-va-thuyen-chien (Hội trống đồng sông Hạc Trì: Nện dùi khai hội & Thuyền chiến Đông Sơn lướt sóng)
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { camFollow, camKeys, camTransform, ip, shake } from "../../../kit/core/anim";
import { Actor } from "../../../kit/characters/puppet/Actor";
import { BronzeWorkshop, Riverbank } from "../../../kit/scenery/prehistoric";
import { BronzeDrum, BronzeAxe } from "../../../kit/props/prehistoric";
import { DongSonWarship } from "../../../kit/props/van-lang";
import { ImpactFlash } from "../../../kit/effects/transform";
import { Flames, Particles, Smoke } from "../../../kit/effects/effects";
import { font } from "../../../kit/core/fonts";
import { INK } from "../../../kit/core/palettes";
import { getScene, sec } from "../timeline";

export const XuongDucDongSonScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = getScene("xuong-duc-dong-son");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // Thời điểm tách khuôn sa thạch để lộ lưỡi rìu đồng (Khoảnh khắc đắt giá 6)
  const fSplitMold = sec(c1.from + 2.0);
  const isSplit = f >= fSplitMold;

  const cam = camKeys(f, [
    { at: 0, zoom: 1.05, cx: 960, cy: 540 },
    { at: 400, zoom: 1.15, cx: 900, cy: 520 },
    { at: 800, zoom: 1.08, cx: 1020, cy: 530 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e130b" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          {/* Toàn cảnh xưởng đúc đồng Đông Sơn */}
          <BronzeWorkshop scale={1} />

          {/* Lò nung đất nung rực than hồng */}
          <Flames x={420} y={640} size={50} intensity={1} seed={4} />
          <Smoke x={420} y={540} size={50} intensity={0.9} color="#44403c" />

          {/* Cụm khuôn sa thạch mở ra ở trung tâm câu 2 */}
          <g transform="translate(960 720)">
            {/* Hai nửa khuôn sa thạch */}
            <g transform={`translate(${isSplit ? -60 : -10} 0)`}>
              <polygon points="-80,-60 -20,-70 -20,70 -80,60" fill="#a8a29e" stroke={INK} strokeWidth={4} />
              <text x={-50} y={5} fontSize={14} fontFamily={font("title")} fill="#292524" textAnchor="middle">Khuôn A</text>
            </g>
            <g transform={`translate(${isSplit ? 60 : 10} 0)`}>
              <polygon points="20,-70 80,-60 80,60 20,70" fill="#a8a29e" stroke={INK} strokeWidth={4} />
              <text x={50} y={5} fontSize={14} fontFamily={font("title")} fill="#292524" textAnchor="middle">Khuôn B</text>
            </g>

            {/* Lưỡi rìu xéo đồng rực sáng lộ ra bên trong khi khuôn tách */}
            {isSplit && (
              <g transform="translate(0 -10) scale(1.1)">
                <BronzeAxe variant="xoe-can" scale={0.9} />
              </g>
            )}

            <ImpactFlash f={f} at={fSplitMold} x={0} y={-10} color="#f59e0b" size={260} dur={18} />
          </g>

          {/* Thợ đúc đồng quai búa mở khuôn sa thạch */}
          <Actor
            costume="dongSonNam"
            scale={0.44}
            ground={840}
            start={{ x: 740, pose: "dung" }}
            script={[
              { at: 0, do: "walk", to: 780 },
              { at: sec(c0.from + 2.0), do: "pose", pose: "chiTay" },
              { at: fSplitMold, do: "strike", kind: "dam" },
              { at: fSplitMold + 25, do: "pose", pose: "chiTay" },
            ]}
          />

          {/* Chiến binh Văn Lang giương rìu đồng & giáo bảo vệ giang sơn */}
          <Actor
            costume="lacTuong"
            scale={0.44}
            ground={840}
            start={{ x: 1380, pose: "dung" }}
            script={[
              { at: 0, do: "pose", pose: "dung" },
              { at: sec(c1.from), do: "pose", pose: "thuThe" },
              { at: sec(c2.from), do: "pose", pose: "giuongKiem" },
              { at: sec(c2.from + 3.0), do: "pose", pose: "reoHo" },
            ]}
          />

          {/* Hình bóng Thánh Gióng cưỡi ngựa sắt thoáng hiện trên nền mây trời ở câu 3 */}
          {f >= sec(c2.from) && (
            <g transform="translate(1320 220)" opacity={0.65}>
              <rect x={-180} y={-50} width={360} height={90} rx={14} fill="#7f1d1d" stroke="#f59e0b" strokeWidth={3} />
              <text x={0} y={-14} fontSize={20} fontFamily={font("title")} fontWeight={800} fill="#fde047" textAnchor="middle">
                BIỂU TƯỢNG THÁNH GIÓNG
              </text>
              <text x={0} y={20} fontSize={14} fontFamily={font("body")} fill="#fef3c7" textAnchor="middle">
                Ngựa sắt · Giáp sắt · Sức mạnh chống ngoại xâm
              </text>
            </g>
          )}

          <Particles kind="ember" count={35} color="#f59e0b" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const LeHoiTrongDongVaThuyenChienScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = getScene("le-hoi-trong-dong-va-thuyen-chien");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // Thời điểm thủ lĩnh nện dùi khai hội trống đồng (Khoảnh khắc đắt giá 7)
  const fStrikeDrum = sec(c0.from + 2.0);

  // Thuyền lướt sóng từ phải sang trái theo camFollow
  const boatPos = (k: number): [number, number] => [
    ip(k, [sec(c1.from), sec(c2.to)], [1800, 300]),
    760,
  ];
  const boatCam = camFollow(f, boatPos, { zoom: 1.05, lockY: 540, bounds: [620, 1400] });

  const shk = shake(f, fStrikeDrum, 25, 12);
  const cam = f < sec(c1.from) ? camKeys(f, [
    { at: 0, zoom: 1.1, cx: 620 + shk.x, cy: 540 + shk.y },
    { at: sec(c0.to), zoom: 1.05, cx: 960, cy: 530 },
  ]) : boatCam;

  const boatX = boatPos(f)[0];

  return (
    <AbsoluteFill style={{ backgroundColor: "#0284c7" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          {/* Nền bến sông ngã ba sông Hạc Trì ngày hội rực rỡ */}
          <Riverbank time="ngay" scale={1} y={260} />

          {/* Dải sóng nước sông Hồng ngọc bích */}
          <path
            d="M 0 680 Q 400 640 800 670 T 1600 650 T 2400 680 L 2400 1080 L 0 1080 Z"
            fill="#0369a1"
            opacity={0.8}
          />
          <path
            d="M 0 740 Q 300 710 700 730 T 1500 720 T 2400 740 L 2400 1080 L 0 1080 Z"
            fill="#0284c7"
            opacity={0.7}
          />

          {/* Trống đồng Ngọc Lũ đặt trên mũi khán đài bên trái */}
          <g transform="translate(420 720)">
            <BronzeDrum view="mat" scale={1.0} glow />
            <ImpactFlash f={f} at={fStrikeDrum} x={0} y={-80} color="#fbbf24" size={280} dur={18} />
          </g>

          {/* Thủ lĩnh Văn Lang giơ dùi nện mạnh vào mặt trống đồng */}
          <Actor
            costume="lacTuong"
            scale={0.46}
            ground={830}
            start={{ x: 260, pose: "dung" }}
            script={[
              { at: 0, do: "walk", to: 300 },
              { at: fStrikeDrum, do: "strike", kind: "chemXuong" },
              { at: fStrikeDrum + 25, do: "pose", pose: "reoHo" },
              { at: sec(c1.from), do: "pose", pose: "chiTay" },
            ]}
          />

          {/* Dân làng đứng trên bờ reo hò cổ vũ đua thuyền */}
          <Actor
            costume="dongSonNam"
            scale={0.38}
            ground={840}
            start={{ x: 120, pose: "reoHo" }}
            script={[
              { at: 0, do: "pose", pose: "reoHo" },
              { at: sec(c1.from), do: "pose", pose: "reoHo" },
            ]}
          />

          {/* Đoàn thuyền chiến Đông Sơn mũi chim lạc xé sóng lướt nhanh */}
          <g transform={`translate(${boatX} 760)`}>
            <DongSonWarship scale={1.15} rowing />
          </g>

          {/* Bảng hội hè trống đồng và thuyền chiến */}
          <g transform="translate(1380 200)">
            <rect x={-240} y={-45} width={480} height={90} rx={14} fill="#fef3c7" stroke={INK} strokeWidth={3} filter="drop-shadow(0 10px 20px rgba(0,0,0,0.3))" />
            <text x={0} y={-12} fontSize={21} fontFamily={font("title")} fontWeight={800} fill="#991b1b" textAnchor="middle">
              LỄ HỘI CẦU MÙA & ĐUA THUYỀN
            </text>
            <text x={0} y={22} fontSize={15} fontFamily={font("body")} fill="#78350f" textAnchor="middle">
              Nhạc khí Trống đồng · Thuyền chiến mũi chim lạc rẽ sóng
            </text>
          </g>

          <Particles kind="dust" count={45} color="#fed7aa" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
