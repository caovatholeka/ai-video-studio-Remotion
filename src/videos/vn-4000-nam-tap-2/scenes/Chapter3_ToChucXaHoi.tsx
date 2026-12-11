// CHƯƠNG 3: TỔ CHỨC XÃ HỘI & BỘ MÁY NHÀ NƯỚC
// Cảnh 8: bo-may-nha-nuoc (Sân chầu nhà sàn Phong Châu: Vua Hùng, Lạc hầu, Lạc tướng, Quan lang, Mỵ nương)
// Cảnh 9: muoi-lam-bo-va-lang-cha (Sa bàn 15 bộ & Sân đình làng chạ: Già làng Bồ chính, công xã nông thôn)
import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { camKeys, camTransform, ip } from "../../../kit/core/anim";
import { Actor } from "../../../kit/characters/puppet/Actor";
import { VanLangPalace } from "../../../kit/scenery/van-lang";
import { StiltHouse, Riverbank } from "../../../kit/scenery/prehistoric";
import { Particles } from "../../../kit/effects/effects";
import { font } from "../../../kit/core/fonts";
import { INK } from "../../../kit/core/palettes";
import { getScene, sec } from "../timeline";

export const BoMayNhaNuocScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = getScene("bo-may-nha-nuoc");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // Máy quay từ toàn cảnh sân chầu nhà sàn đẩy vào Vua Hùng rồi mở ra triều đình
  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: 400, zoom: 1.12, cx: 960, cy: 520 },
    { at: 800, zoom: 1.05, cx: 960, cy: 540 },
  ]);

  // Sơ đồ bộ máy nhà nước hiện ra ở câu 1 & 2
  const chartSpring = spring({ frame: f - sec(c1.from + 1.0), fps, config: { damping: 13 } });

  const talkVua = [[sec(c0.from), sec(c0.to)]] as [number, number][];
  const talkHau = [[sec(c1.from), sec(c1.from + (c1.to - c1.from) * 0.5)]] as [number, number][];
  const talkTuong = [[sec(c1.from + (c1.to - c1.from) * 0.5), sec(c1.to)]] as [number, number][];
  const talkLang = [[sec(c2.from), sec(c2.to)]] as [number, number][];

  return (
    <AbsoluteFill style={{ backgroundColor: "#2b1810" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          {/* Cung điện nhà sàn thủ lĩnh Phong Châu */}
          <VanLangPalace x={960} y={840} scale={1} />

          {/* Vua Hùng ngồi vị trí tối cao trên sập giữa nhà sàn */}
          <Actor
            costume="hungVuong"
            scale={0.48}
            ground={840}
            start={{ x: 960, pose: "dung" }}
            talk={talkVua}
            script={[
              { at: 0, do: "pose", pose: "dung" },
              { at: sec(c0.from + 2.0), do: "pose", pose: "chiTay" },
              { at: sec(c1.from), do: "pose", pose: "dung" },
              { at: sec(c2.from), do: "pose", pose: "dung" },
            ]}
          />

          {/* Lạc hầu (văn quan) tay cầm thẻ tre/ngà */}
          <Actor
            costume="lacHau"
            scale={0.42}
            ground={850}
            start={{ x: 380, pose: "dung" }}
            talk={talkHau}
            script={[
              { at: 0, do: "walk", to: 650 },
              { at: sec(c1.from), do: "pose", pose: "cuiChao" },
              { at: sec(c1.from + 2.5), do: "pose", pose: "chiTay" },
              { at: sec(c2.from), do: "pose", pose: "khoanhTay" },
            ]}
          />

          {/* Lạc tướng (võ quan) nịt giáp đồng, tay cầm giáo */}
          <Actor
            costume="lacTuong"
            scale={0.43}
            ground={850}
            start={{ x: 1540, pose: "dung" }}
            talk={talkTuong}
            script={[
              { at: 0, do: "walk", to: 1270 },
              { at: sec(c1.from), do: "pose", pose: "thuThe" },
              { at: sec(c1.from + 3.0), do: "pose", pose: "dung" },
              { at: sec(c2.from), do: "pose", pose: "dung" },
            ]}
          />

          {/* Quan lang (hoàng tử khoác bao cung tên) */}
          <Actor
            costume="quanLang"
            scale={0.41}
            ground={860}
            start={{ x: 220, pose: "dung" }}
            talk={talkLang}
            script={[
              { at: sec(c1.to), do: "walk", to: 440 },
              { at: sec(c2.from + 1.0), do: "pose", pose: "dung" },
              { at: sec(c2.from + 3.0), do: "pose", pose: "chaoTay" },
            ]}
          />

          {/* Mỵ nương (công chúa váy xòe hoa văn chim lạc) */}
          <Actor
            costume="myNuong"
            scale={0.4}
            ground={860}
            start={{ x: 1700, pose: "dung" }}
            script={[
              { at: sec(c1.to), do: "walk", to: 1480 },
              { at: sec(c2.from + 1.0), do: "pose", pose: "chaoTay" },
              { at: sec(c2.from + 3.0), do: "face", face: "Smile" },
            ]}
          />

          {/* Sơ đồ bộ máy nhà nước Văn Lang trồi lên góc trên */}
          {chartSpring > 0.01 && (
            <g
              transform={`translate(960 ${220 + (1 - chartSpring) * 60}) scale(${chartSpring})`}
              opacity={chartSpring}
            >
              <rect
                x={-420}
                y={-80}
                width={840}
                height={160}
                rx={16}
                fill="#fffdf5"
                stroke={INK}
                strokeWidth={4}
                filter="drop-shadow(0 12px 25px rgba(0,0,0,0.4))"
              />
              <text
                x={0}
                y={-40}
                fontSize={22}
                fontFamily={font("title")}
                fontWeight={800}
                fill="#991b1b"
                textAnchor="middle"
              >
                BỘ MÁY NHÀ NƯỚC VĂN LANG SƠ KHAI
              </text>
              <line x1={-360} y1={-25} x2={360} y2={-25} stroke="#d97706" strokeWidth={2} />
              <g transform="translate(-240 25)">
                <rect x={-110} y={-22} width={220} height={44} rx={8} fill="#fef3c7" stroke={INK} strokeWidth={2} />
                <text x={0} y={6} fontSize={16} fontFamily={font("title")} fontWeight={700} fill="#92400e" textAnchor="middle">
                  LẠC HẦU (Việc Văn)
                </text>
              </g>
              <g transform="translate(0 25)">
                <rect x={-90} y={-22} width={180} height={44} rx={8} fill="#fee2e2" stroke="#b91c1c" strokeWidth={3} />
                <text x={0} y={6} fontSize={17} fontFamily={font("title")} fontWeight={800} fill="#991b1b" textAnchor="middle">
                  VUA HÙNG (Tối cao)
                </text>
              </g>
              <g transform="translate(240 25)">
                <rect x={-110} y={-22} width={220} height={44} rx={8} fill="#fef3c7" stroke={INK} strokeWidth={2} />
                <text x={0} y={6} fontSize={16} fontFamily={font("title")} fontWeight={700} fill="#92400e" textAnchor="middle">
                  LẠC TƯỚNG (Việc Võ)
                </text>
              </g>
            </g>
          )}

          <Particles kind="dust" count={45} color="#fbbf24" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const MuoiLamBoVaLangChaScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sc = getScene("muoi-lam-bo-va-lang-cha");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // Máy quay lia từ sa bàn 15 bộ sang khung cảnh sân đình làng chạ
  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 880, cy: 540 },
    { at: 420, zoom: 1.1, cx: 960, cy: 520 },
    { at: 850, zoom: 1.05, cx: 1040, cy: 530 },
  ]);

  // Bảng tên 15 bộ Văn Lang
  const boNames = [
    "Giao Chỉ", "Chu Diên", "Vũ Ninh", "Phúc Lộc", "Việt Thường",
    "Ninh Hải", "Dương Tuyền", "Lục Hải", "Vũ Định", "Hoài Hoan",
    "Cửu Chân", "Bình Văn", "Tân Hưng", "Cửu Đức", "Văn Lang"
  ];

  const mapSpring = spring({ frame: f - sec(c0.from), fps, config: { damping: 14 } });

  const talkBoChinh = [
    [sec(c1.from), sec(c1.to)],
    [sec(c2.from), sec(c2.to)],
  ] as [number, number][];

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e293b" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          {/* Nửa bên trái: Bản đồ sa bàn 15 bộ Văn Lang */}
          <rect x={0} y={0} width={960} height={1080} fill="#0f172a" />
          <path
            d="M 120 180 Q 280 280 340 420 T 480 720 T 620 980"
            fill="none"
            stroke="#0284c7"
            strokeWidth={28}
            strokeLinecap="round"
            opacity={0.4}
          />
          {/* Sa bàn 15 bộ */}
          {mapSpring > 0.01 && (
            <g opacity={mapSpring}>
              <rect x={60} y={60} width={840} height={960} rx={16} fill="#1e293b" stroke="#38bdf8" strokeWidth={3} opacity={0.85} />
              <text x={480} y={120} fontSize={24} fontFamily={font("title")} fontWeight={800} fill="#38bdf8" textAnchor="middle">
                SA BÀN 15 BỘ THỜI VĂN LANG
              </text>
              <line x1={140} y1={145} x2={820} y2={145} stroke="#38bdf8" strokeWidth={2} strokeDasharray="6 4" />

              {/* Danh sách 15 bộ xếp dạng lưới 3 cột x 5 hàng */}
              {boNames.map((name, i) => {
                const col = i % 3;
                const row = Math.floor(i / 3);
                const bx = 120 + col * 250;
                const by = 200 + row * 150;
                const active = f >= sec(c0.from) + i * 15;
                return (
                  <g key={name} transform={`translate(${bx} ${by})`} opacity={active ? 1 : 0.35}>
                    <rect
                      x={0}
                      y={0}
                      width={220}
                      height={90}
                      rx={10}
                      fill={name === "Văn Lang" ? "#7c2d12" : "#334155"}
                      stroke={name === "Văn Lang" ? "#f59e0b" : "#94a3b8"}
                      strokeWidth={2}
                    />
                    <circle cx={25} cy={45} r={10} fill={name === "Văn Lang" ? "#f59e0b" : "#38bdf8"} />
                    <text
                      x={50}
                      y={52}
                      fontSize={18}
                      fontFamily={font("title")}
                      fontWeight={700}
                      fill={name === "Văn Lang" ? "#fef08a" : "#f1f5f9"}
                    >
                      {name}
                    </text>
                  </g>
                );
              })}
            </g>
          )}

          {/* Nửa bên phải: Sân đình làng chạ có lũy tre xanh & già làng Bồ chính */}
          <g transform="translate(960 0)">
            <rect x={0} y={0} width={960} height={1080} fill="#14532d" />
            <Riverbank time="ngay" scale={0.7} y={450} />

            {/* Nhà sàn cộng đồng làng chạ */}
            <g transform="translate(480 620) scale(0.75)">
              <StiltHouse time="ngay" scale={1} />
            </g>

            {/* Già làng Bồ chính râu tóc bạc phơ chống gậy tre */}
            <Actor
              costume="boChinh"
              scale={0.44}
              ground={850}
              start={{ x: 380, pose: "dung" }}
              talk={talkBoChinh}
              script={[
                { at: 0, do: "walk", to: 480 },
                { at: sec(c1.from + 2.0), do: "pose", pose: "dung" },
                { at: sec(c2.from), do: "pose", pose: "chiTay" },
                { at: sec(c2.from + 3.0), do: "pose", pose: "khoanhTay" },
              ]}
            />

            {/* Dân làng chạ cấy lúa chia nước */}
            <Actor
              costume="dongSonNam"
              scale={0.38}
              ground={860}
              start={{ x: 740, pose: "ngoi" }}
              script={[
                { at: 0, do: "pose", pose: "ngoi" },
                { at: sec(c2.from), do: "pose", pose: "dung" },
                { at: sec(c2.from + 2.5), do: "pose", pose: "chiTay" },
              ]}
            />

            {/* Khối chữ giải thích Công xã nông thôn */}
            <g transform="translate(480 180)">
              <rect x={-220} y={-50} width={440} height={100} rx={14} fill="#fef3c7" stroke={INK} strokeWidth={3} filter="drop-shadow(0 10px 20px rgba(0,0,0,0.3))" />
              <text x={0} y={-15} fontSize={20} fontFamily={font("title")} fontWeight={800} fill="#991b1b" textAnchor="middle">
                CÔNG XÃ NÔNG THÔN (CHẠ / LÀNG)
              </text>
              <text x={0} y={22} fontSize={16} fontFamily={font("body")} fill="#78350f" textAnchor="middle">
                Đất thuộc cộng đồng · Già làng Bồ chính quản lý
              </text>
            </g>
          </g>

          <Particles kind="dust" count={40} color="#fbbf24" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
