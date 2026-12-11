// CHƯƠNG 2: THỜI ĐẠI HÙNG VƯƠNG — DỰNG NƯỚC VĂN LANG
// Cảnh 6: hung-vuong-lap-quoc (Đỉnh núi Nghĩa Lĩnh - Kinh đô Phong Châu: Tôn xưng Vua Hùng & Lập quốc Văn Lang)
// Cảnh 7: muoi-tam-doi-vua-hung (Điện đường 18 đời Vua Hùng: Giải mã con số 18 đời huyền sử)
import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { camKeys, camTransform, ip } from "../../../kit/core/anim";
import { Actor } from "../../../kit/characters/puppet/Actor";
import { NghiaLinhMountain } from "../../../kit/scenery/van-lang";
import { BronzeDrum } from "../../../kit/props/prehistoric";
import { ImpactFlash } from "../../../kit/effects/transform";
import { Flames, Particles } from "../../../kit/effects/effects";
import { font } from "../../../kit/core/fonts";
import { INK } from "../../../kit/core/palettes";
import { getScene, sec } from "../timeline";

export const HungVuongLapQuocScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = getScene("hung-vuong-lap-quoc");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // Máy quay từ toàn cảnh núi non đẩy vào cận Vua Hùng rồi mở rộng muôn dân reo hò
  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: 400, zoom: 1.14, cx: 960, cy: 500 },
    { at: 800, zoom: 1.05, cx: 960, cy: 540 },
  ]);

  // Thời điểm trao vương miện & xưng Vua Hùng (Khoảnh khắc đắt giá 3)
  const fCrown = sec(c1.from + 2.0);

  // Cờ lệnh & biểu tượng quốc hiệu Văn Lang bật ra
  const flagSpring = spring({ frame: f - fCrown, fps, config: { damping: 12, mass: 0.8 } });

  const talkH = [
    [sec(c0.from), sec(c0.to)],
    [sec(c1.from), sec(c1.to)],
    [sec(c2.from), sec(c2.to)],
  ] as [number, number][];

  return (
    <AbsoluteFill style={{ backgroundColor: "#2d1f14" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          {/* Đỉnh núi Nghĩa Lĩnh nhìn xuống ngã ba sông Hạc Trì */}
          <NghiaLinhMountain hasTemple={false} smoke={false} />

          {/* Tia nắng trời rực rỡ soi chiếu đỉnh núi */}
          <g opacity={0.35}>
            <polygon points="960,0 800,1080 1120,1080" fill="#fef08a" />
            <polygon points="960,0 520,1080 740,1080" fill="#fef08a" />
            <polygon points="960,0 1180,1080 1400,1080" fill="#fef08a" />
          </g>

          {/* Trống đồng khai hội đặt trang trọng bên mỏm đá */}
          <g transform="translate(620 750) rotate(10)">
            <BronzeDrum view="nghieng" scale={0.7} glow />
          </g>

          {/* Muôn dân Lạc Việt đứng hai bên đỉnh núi */}
          <g opacity={0.9}>
            {/* Dân bên trái quỳ bái rồi đứng lên reo hò */}
            <Actor
              costume="dongSonNam"
              scale={0.38}
              ground={860}
              start={{ x: 380, pose: "ngoi" }}
              script={[
                { at: 0, do: "pose", pose: "ngoi" },
                { at: sec(c1.from), do: "pose", pose: "cuiChao" },
                { at: sec(c2.from), do: "pose", pose: "reoHo" },
              ]}
            />
            {/* Võ quan bên phải giơ giáo đồng chúc mừng */}
            <Actor
              costume="lacTuong"
              scale={0.4}
              ground={860}
              start={{ x: 1540, pose: "dung" }}
              script={[
                { at: 0, do: "pose", pose: "dung" },
                { at: sec(c1.from), do: "pose", pose: "thuThe" },
                { at: sec(c2.from), do: "pose", pose: "reoHo" },
              ]}
            />
          </g>

          {/* Con trưởng — Vua Hùng uy nghiêm trên đài đá trung tâm */}
          <Actor
            costume="hungVuong"
            scale={0.48}
            ground={840}
            start={{ x: 960, pose: "dung" }}
            talk={talkH}
            script={[
              { at: 0, do: "walk", to: 960 },
              { at: sec(c0.from + 2.0), do: "pose", pose: "chiTay" },
              { at: sec(c1.from), do: "pose", pose: "dung" },
              { at: fCrown, do: "pose", pose: "dung" },
              { at: sec(c2.from), do: "pose", pose: "dung" },
              { at: sec(c2.from + 2.0), do: "pose", pose: "chiTay" },
            ]}
          />

          {/* Hiệu ứng chớp sáng khi tôn xưng Vua Hùng & lập quốc */}
          <ImpactFlash f={f} at={fCrown} x={960} y={480} color="#fbbf24" size={320} dur={18} />

          {/* Cờ lệnh đuôi nheo Văn Lang phấp phới tung bay */}
          {flagSpring > 0.01 && (
            <g
              transform={`translate(1260 ${420 + (1 - flagSpring) * 80}) scale(${flagSpring})`}
              opacity={flagSpring}
            >
              {/* Cột cờ tre */}
              <line x1={0} y1={-180} x2={0} y2={280} stroke="#78350f" strokeWidth={8} strokeLinecap="round" />
              {/* Lá cờ đỏ thêu hình chim lạc hoàng kim */}
              <path
                d="M 4 -160 L 220 -110 L 4 -60 Z"
                fill="#b91c1c"
                stroke={INK}
                strokeWidth={4}
              />
              <path
                d="M 4 -60 L 180 -20 L 4 20 Z"
                fill="#b91c1c"
                stroke={INK}
                strokeWidth={4}
              />
              {/* Thẻ Quốc hiệu Văn Lang */}
              <rect
                x={-180}
                y={-240}
                width={360}
                height={64}
                rx={12}
                fill="#fef3c7"
                stroke={INK}
                strokeWidth={4}
                filter="drop-shadow(0 10px 20px rgba(0,0,0,0.3))"
              />
              <text
                x={0}
                y={-198}
                fontSize={28}
                fontFamily={font("title")}
                fontWeight={800}
                fill="#991b1b"
                textAnchor="middle"
                letterSpacing={2}
              >
                QUỐC HIỆU VĂN LANG
              </text>
            </g>
          )}

          {/* Bụi vàng vinh quang */}
          <Particles kind="dust" count={50} color="#fbbf24" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const MuoiTamDoiVuaHungScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = getScene("muoi-tam-doi-vua-hung");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // Máy quay lia chậm trung cảnh sang toàn cảnh điện đường
  const cam = camKeys(f, [
    { at: 0, zoom: 1.05, cx: 960, cy: 530 },
    { at: 450, zoom: 1.12, cx: 900, cy: 510 },
    { at: 900, zoom: 1.02, cx: 960, cy: 540 },
  ]);

  const talkHost = [
    [sec(c0.from), sec(c0.to)],
    [sec(c1.from), sec(c1.to)],
    [sec(c2.from), sec(c2.to)],
  ] as [number, number][];

  // 18 đời vua Hùng - 18 ngọn đuốc sáng lần lượt
  const torches = Array.from({ length: 18 }, (_, i) => {
    // 9 ngọn bên trái, 9 ngọn bên phải
    const isLeft = i < 9;
    const idx = isLeft ? i : i - 9;
    const x = isLeft ? 140 + idx * 80 : 1240 + idx * 80;
    const y = 320 + (idx % 3) * 60;
    const startF = sec(c0.from) + i * 18;
    const lit = f >= startF;
    const intensity = lit ? Math.min(1, (f - startF) / 25) : 0;
    return { x, y, intensity, num: i + 1 };
  });

  // Đồ họa sơ đồ 18 triều đại / dòng nhánh phả hệ
  const treeSpring = spring({ frame: f - sec(c1.from + 1.0), fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e130b" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          {/* Điện đường truyền thuyết mái vòm gỗ trầm */}
          <rect x={0} y={0} width={1920} height={1080} fill="#24150c" />
          {/* Cột gỗ lim cổ chạm hoa văn Đông Sơn */}
          {[180, 520, 1400, 1740].map((cx, i) => (
            <g key={i}>
              <rect x={cx - 30} y={0} width={60} height={1080} fill="#451a03" stroke={INK} strokeWidth={4} />
              <rect x={cx - 38} y={780} width={76} height={60} rx={6} fill="#78350f" stroke={INK} strokeWidth={3} />
            </g>
          ))}

          {/* Nền sàn đá */}
          <rect x={0} y={840} width={1920} height={240} fill="#3b2012" stroke={INK} strokeWidth={5} />

          {/* 18 ngọn đuốc rực sáng hai bên */}
          {torches.map((t) => (
            <g key={t.num} transform={`translate(${t.x} ${t.y})`}>
              {/* Cán đuốc đồng */}
              <line x1={0} y1={0} x2={0} y2={90} stroke="#b45309" strokeWidth={8} strokeLinecap="round" />
              <polygon points="-16,0 16,0 10,-24 -10,-24" fill="#d97706" stroke={INK} strokeWidth={3} />
              {/* Ngọn lửa */}
              <Flames x={0} y={-24} size={38} intensity={t.intensity} seed={t.num} />
              {/* Số thứ tự đời vua */}
              {t.intensity > 0.5 && (
                <text
                  x={0}
                  y={120}
                  fontSize={16}
                  fontFamily={font("title")}
                  fontWeight={700}
                  fill="#fef08a"
                  textAnchor="middle"
                >
                  Đời {t.num}
                </text>
              )}
            </g>
          ))}

          {/* Sơ đồ phả hệ 18 nhánh tỏa sáng giữa không trung ở câu 2 */}
          {treeSpring > 0.01 && (
            <g
              transform={`translate(960 ${380 + (1 - treeSpring) * 60}) scale(${treeSpring})`}
              opacity={treeSpring}
            >
              <rect
                x={-340}
                y={-140}
                width={680}
                height={260}
                rx={20}
                fill="#2e1a0f"
                stroke="#d97706"
                strokeWidth={4}
                filter="drop-shadow(0 15px 35px rgba(0,0,0,0.6))"
              />
              <text
                x={0}
                y={-90}
                fontSize={24}
                fontFamily={font("title")}
                fontWeight={800}
                fill="#fde047"
                textAnchor="middle"
              >
                18 TRIỀU ĐẠI / DÒNG NHÁNH HÙNG VƯƠNG
              </text>
              <line x1={-260} y1={-70} x2={260} y2={-70} stroke="#d97706" strokeWidth={2} strokeDasharray="6 4" />
              <text
                x={0}
                y={-30}
                fontSize={19}
                fontFamily={font("body")}
                fill="#fef3c7"
                textAnchor="middle"
              >
                Khởi đầu: Kinh Dương Vương — Hùng Dương Vương (2879 TCN)
              </text>
              <text
                x={0}
                y={10}
                fontSize={19}
                fontFamily={font("body")}
                fill="#fef3c7"
                textAnchor="middle"
              >
                Qua các triều: Hùng Định, Hùng Uy, Hùng Nghị, Hùng Chiêu...
              </text>
              <text
                x={0}
                y={50}
                fontSize={19}
                fontFamily={font("body")}
                fill="#fef3c7"
                textAnchor="middle"
              >
                Kết thúc: Hùng Duệ Vương (thế kỷ III TCN nhường cho Thục Phán)
              </text>
              <text
                x={0}
                y={95}
                fontSize={16}
                fontStyle="italic"
                fontFamily={font("body")}
                fill="#fbbf24"
                textAnchor="middle"
              >
                (Biểu trưng cho 18 triều đại thủ lĩnh cha truyền con nối)
              </text>
            </g>
          )}

          {/* Host Thầy Đồ giải thích trang nghiêm */}
          <Actor
            costume="vnThayDo"
            scale={0.45}
            ground={840}
            start={{ x: 960, pose: "dung" }}
            talk={talkHost}
            script={[
              { at: 0, do: "walk", to: 960 },
              { at: sec(c0.from + 2.0), do: "pose", pose: "chiTay" },
              { at: sec(c1.from), do: "pose", pose: "suyNghi" },
              { at: sec(c1.from + 3.0), do: "pose", pose: "chiTay" },
              { at: sec(c2.from), do: "pose", pose: "dung" },
              { at: sec(c2.from + 3.0), do: "pose", pose: "khoanhTay" },
            ]}
          />

          <Particles kind="dust" count={45} color="#fbbf24" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
