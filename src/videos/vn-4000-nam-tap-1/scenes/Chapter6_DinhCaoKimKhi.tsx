// CHƯƠNG 6: ĐỈNH CAO THỜI ĐẠI KIM KHÍ — ĐÔNG SƠN, SA HUỲNH & ĐỒNG NAI
// Cảnh 13: lang-dong-son (Khoảnh khắc đắt giá 6: Tù trưởng đánh trống đồng Ngọc Lũ rền vang, thạp đồng Đào Thịnh)
// Cảnh 14: con-cat-sa-huynh (Khoảnh khắc đắt giá 7: Mộ chum khổng lồ, khuyên tai hai đầu thú, buồm vượt đại dương)
// Cảnh 15: vung-song-dong-nai (Khuôn đúc 3 mang, đàn đá Bình Đa ngân vang, thế chân kiềng 3 trung tâm văn hóa)
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { camKeys, camTransform, ip, shake, easeOut } from "../../../kit/core/anim";
import { StiltHouse, Riverbank } from "../../../kit/scenery/prehistoric";
import { BronzeDrum, BronzeAxe } from "../../../kit/props/prehistoric";
import { Actor } from "../../../kit/characters/puppet/Actor";
import { Puppet } from "../../../kit/characters/puppet/Puppet";
import { CloseUpObject } from "../../../kit/scenes/CloseUp";
import { ImpactFlash, Transform } from "../../../kit/effects/transform";
import { Particles } from "../../../kit/effects/effects";
import { actionBeat } from "../../../kit/characters/puppet/action";
import { DiChiMap } from "../../../kit/maps/di-chi";
import { font } from "../../../kit/core/fonts";
import { INK } from "../../../kit/core/palettes";
import { getScene, sec } from "../timeline";

export const LangDongSonScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("lang-dong-son");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // KHOẢNH KHẮC ĐẮT GIÁ 6: Thủ lĩnh gióng dùi lên mặt trống đồng Đông Sơn
  const DRUM_HIT_1 = sec(c1.from + 2.0);
  const DRUM_HIT_2 = sec(c1.from + 4.5);
  const DRUM_HIT_3 = sec(c1.from + 7.0);
  const isHit = f >= DRUM_HIT_1 && f < sec(c2.from);
  const sh = shake(f, DRUM_HIT_1, 14, 20);

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: sec(c1.from), zoom: 1.15, cx: 780, cy: 620 },
    { at: sec(c2.from) - 1, zoom: 1.06, cx: 960, cy: 540 },
    { at: 1440, zoom: 1.14, cx: 960, cy: 520 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e140d" }}>
      <svg width={1920} height={1080}>
        <g transform={`translate(${sh.x} ${sh.y})`}>
          <g transform={camTransform(cam)}>
            {/* Phông làng Đông Sơn mái cong hình thuyền bên sông Mã */}
            <StiltHouse time="ngay" seed={68} scale={1.2} />

            {/* Trống đồng Ngọc Lũ khổng lồ đặt trang trọng giữa sân đình */}
            <g transform="translate(760 760)">
              <BronzeDrum view="mat" scale={0.7} glow={isHit} />
              {/* Vòng sóng âm lan tỏa khi đánh trống */}
              {[DRUM_HIT_1, DRUM_HIT_2, DRUM_HIT_3].map((hf) => {
                if (f < hf || f >= hf + 40) return null;
                const ringR = (f - hf) * 12;
                const ringOp = ip(f, [hf, hf + 40], [0.8, 0]);
                return (
                  <circle
                    key={hf}
                    cx={0}
                    cy={0}
                    r={ringR}
                    fill="none"
                    stroke="#fbbf24"
                    strokeWidth={5}
                    opacity={ringOp}
                  />
                );
              })}
            </g>

            {/* Vị Thủ lĩnh Đông Sơn uy nghi đội mũ lông chim gióng dùi đánh trống */}
            <Actor
              costume="dongSonThuLinh"
              scale={0.46}
              ground={880}
              start={{ x: 500, pose: "dung" }}
              script={[
                { at: 0, do: "walk", to: 620, then: "dung" },
                { at: sec(c0.from + 4), do: "pose", pose: "chiTay" },
                { at: sec(c1.from), do: "hold", item: "bronzeAxeHand" },
                { at: DRUM_HIT_1, do: "strike", kind: "chemXuong" },
                { at: DRUM_HIT_2, do: "strike", kind: "chemXuong" },
                { at: DRUM_HIT_3, do: "strike", kind: "chemXuong" },
                { at: sec(c2.from), do: "pose", pose: "dung" },
                { at: sec(c2.from + 3), do: "pose", pose: "reoHo" },
              ]}
            />

            {/* Các chiến binh Lạc Việt reo hò theo nhịp trống */}
            <Actor
              costume="dongSonNam"
              scale={0.42}
              ground={880}
              start={{ x: 1080, pose: "dung" }}
              script={[
                { at: 0, do: "pose", pose: "dung" },
                { at: sec(c0.from + 3), do: "hold", item: "bronzeDrumSmall" },
                { at: sec(c1.from), do: "pose", pose: "reoHo" },
                { at: sec(c2.from), do: "pose", pose: "chiTay" },
              ]}
            />

            {/* Lóe sáng chấn động khi gõ trống đồng */}
            {[DRUM_HIT_1, DRUM_HIT_2, DRUM_HIT_3].map((hf) => (
              <ImpactFlash key={hf} f={f} at={hf} x={760} y={760} size={110} color="#fbbf24" />
            ))}

            {/* Rìu chiến xòe cân của Đông Sơn */}
            <g transform="translate(600 870) rotate(-35) scale(0.6)">
              <BronzeAxe variant="xoe-can" />
            </g>

            {/* Cue 2: Thạp đồng Đào Thịnh uy nghi */}
            {f >= sec(c2.from) && (
              <g>
                <rect x={600} y={240} width={720} height={540} rx={22} fill="#ffffff" stroke={INK} strokeWidth={6} opacity={0.96} filter="drop-shadow(0 20px 40px rgba(0,0,0,0.4))" />
                <text x={960} y={310} fontSize={28} fontFamily={font("title")} fontWeight={900} fill="#b91c1c" textAnchor="middle">
                  THẠP ĐỒNG ĐÀO THỊNH
                </text>
                <text x={960} y={350} fontSize={16} fontFamily={font("body")} fill="#475569" fontWeight={700} textAnchor="middle">
                  Bảo vật quốc gia — Biểu tượng quyền lực & triết lý phồn thực sinh sôi
                </text>
                <CloseUpObject f={f} from={sec(c2.from)} size={480}>
                  <g transform="translate(500 500)">
                    <BronzeDrum view="nghieng" scale={0.8} />
                  </g>
                </CloseUpObject>
              </g>
            )}
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const ConCatSaHuynhScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("con-cat-sa-huynh");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // KHOẢNH KHẮC ĐẮT GIÁ 7: Nghi thức hạ huyệt Mộ chum Sa Huỳnh
  const BURIAL_AT = sec(c1.from + 2.5);
  const sh = shake(f, BURIAL_AT, 8, 14);

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 580, cy: 540 },
    { at: sec(c1.from), zoom: 1.14, cx: 880, cy: 560 },
    { at: sec(c2.from), zoom: 1.2, cx: 1150, cy: 520 },
    { at: 1260, zoom: 1.25, cx: 1200, cy: 510 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e1b15" }}>
      <svg width={1920} height={1080}>
        <g transform={`translate(${sh.x} ${sh.y})`}>
          <g transform={camTransform(cam)}>
            {/* Phông cồn cát ven biển Sa Huỳnh hoàng hôn rực rỡ */}
            <Riverbank variant="coast" time="chieu" seed={48} hasDugoutBoat />
            <Particles kind="dust" count={50} color="#f59e0b" />

            {/* Sóng biển lăn tăn */}
            {Array.from({ length: 12 }).map((_, i) => (
              <path
                key={i}
                d={`M ${120 + i * 150 + Math.sin(f * 0.1 + i) * 40} ${730 + (i % 2) * 30} q 35 -10 70 0`}
                stroke="#fef08a"
                strokeWidth={3}
                fill="none"
                opacity={0.5 + 0.3 * Math.sin(f * 0.15 + i)}
              />
            ))}

            {/* Cư dân thủy thủ Sa Huỳnh */}
            <Actor
              costume="saHuynhNguDan"
              scale={0.44}
              ground={880}
              start={{ x: 500, pose: "dung" }}
              script={[
                { at: 0, do: "walk", to: 680, then: "dung" },
                { at: sec(c0.from + 4), do: "pose", pose: "chiTay" },
                { at: sec(c1.from), do: "pose", pose: "quy" },
                { at: BURIAL_AT + 30, do: "pose", pose: "cuiChao" },
                { at: sec(c2.from), do: "pose", pose: "dung" },
                { at: sec(c2.from + 3), do: "pose", pose: "chiTay" },
              ]}
            />

            {/* Cue 1: Khoảnh khắc đắt giá 7 — Transform hạ huyệt Mộ chum Sa Huỳnh */}
            {f >= sec(c1.from) && f < sec(c2.from) && (
              <g transform="translate(1360 460)">
                <rect x={-260} y={-180} width={520} height={360} rx={18} fill="#ffffff" stroke={INK} strokeWidth={5} opacity={0.96} />
                <text x={0} y={-130} fontSize={20} fontFamily={font("title")} fontWeight={800} fill="#b45309" textAnchor="middle">
                  TÁNG THỨC MỘ CHUM SA HUỲNH
                </text>
                <text x={0} y={-105} fontSize={13} fontFamily={font("body")} fill="#475569" fontWeight={700} textAnchor="middle">
                  Khoảnh khắc đắt giá 7: Chum gốm hình trụ cao hơn 1m hạ huyệt cồn cát
                </text>
                <g transform="translate(0 30)">
                  <Transform
                    f={f}
                    at={BURIAL_AT}
                    x={0}
                    y={60}
                    h={190}
                    style="grow"
                    color="#b45309"
                    dur={22}
                    from={
                      <g transform="translate(0 -20)">
                        {/* Hố cát trống trải */}
                        <ellipse cx={0} cy={40} rx={90} ry={25} fill="#451a03" stroke={INK} strokeWidth={4} />
                        <text x={0} y={85} fontSize={13} fontFamily={font("body")} fontWeight={700} fill="#78350f" textAnchor="middle">
                          Hố cát đào sâu trên cồn gió biển
                        </text>
                      </g>
                    }
                    to={
                      <g transform="translate(0 -20)">
                        {/* Chum gốm hình trụ nắp nón */}
                        <ellipse cx={0} cy={45} rx={55} ry={16} fill="#78350f" stroke={INK} strokeWidth={4} />
                        <rect x={-55} y={-45} width={110} height={90} fill="#9a3412" stroke={INK} strokeWidth={4} />
                        <polygon points="0,-90 -65,-45 65,-45" fill="#c2410c" stroke={INK} strokeWidth={4} />
                        <text x={0} y={85} fontSize={13} fontFamily={font("body")} fontWeight={700} fill="#9a3412" textAnchor="middle">
                          Mộ chum chôn cùng đồ tùy táng ngọc & sắt
                        </text>
                      </g>
                    }
                  />
                </g>
              </g>
            )}

            {/* Cue 2: Đặc tả khuyên tai hai đầu thú bằng đá ngọc xanh */}
            {f >= sec(c2.from) && (
              <g transform="translate(1360 460)">
                <rect x={-260} y={-170} width={520} height={350} rx={18} fill="#ffffff" stroke={INK} strokeWidth={5} opacity={0.96} />
                <text x={0} y={-120} fontSize={20} fontFamily={font("title")} fontWeight={800} fill="#047857" textAnchor="middle">
                  KHUYÊN TAI HAI ĐẦU THÚ
                </text>
                <text x={0} y={-95} fontSize={13} fontFamily={font("body")} fill="#475569" fontWeight={700} textAnchor="middle">
                  Báu vật ngọc bích độc nhất vô nhị vượt biển giao thương
                </text>
                {/* Vẽ khuyên tai hai đầu thú Sa Huỳnh */}
                <g transform="translate(0 30)">
                  <path
                    d="M -70 10 C -70 -40 -30 -60 0 -40 C 30 -60 70 -40 70 10 C 60 50 20 60 0 50 C -20 60 -60 50 -70 10 Z"
                    fill="#10b981"
                    stroke={INK}
                    strokeWidth={5}
                  />
                  {/* Hai đầu thú hai bên */}
                  <circle cx={-50} cy={-15} r={8} fill={INK} />
                  <circle cx={50} cy={-15} r={8} fill={INK} />
                  {/* Mắt và sừng thú */}
                  <path d="M -75 -25 L -55 -40" stroke={INK} strokeWidth={4} strokeLinecap="round" />
                  <path d="M 75 -25 L 55 -40" stroke={INK} strokeWidth={4} strokeLinecap="round" />
                  <text x={0} y={90} fontSize={14} fontFamily={font("body")} fontWeight={700} fill="#065f46" textAnchor="middle">
                    Đá ngọc nefrit / mã não đỏ
                  </text>
                </g>
              </g>
            )}
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const VungSongDongNaiScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("vung-song-dong-nai");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // Tiếng gõ đàn đá Bình Đa ở câu 1
  const LITHO_1 = sec(c1.from + 2.0);
  const LITHO_2 = sec(c1.from + 4.2);
  const LITHO_3 = sec(c1.from + 6.5);
  const beat = actionBeat(f, { at: LITHO_1, kind: "dam" });

  const mapProgress = ip(f, [sec(c2.from), sec(c2.from + 6)], [0, 1], easeOut);

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 580, cy: 550 },
    { at: sec(c1.from), zoom: 1.15, cx: 820, cy: 600 },
    { at: sec(c2.from), zoom: 1.2, cx: 1120, cy: 520 },
    { at: 1260, zoom: 1.25, cx: 1180, cy: 500 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#171a17" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          {/* Phông lưu vực sông Đồng Nai màu mỡ */}
          <Riverbank variant="river" time="ngay" seed={36} hasDugoutBoat />

          {/* Dàn đàn đá Bình Đa trên giá gỗ */}
          <g transform="translate(800 860)">
            <rect x={-140} y={20} width={280} height={20} rx={6} fill="#78350f" stroke={INK} strokeWidth={4} />
            {/* Các thanh đá dài ngắn khác nhau phát ra các nốt nhạc */}
            {[-100, -50, 0, 50, 100].map((x, idx) => (
              <g key={idx} transform={`translate(${x} 0)`}>
                <rect
                  x={-18}
                  y={-40 - idx * 8}
                  width={36}
                  height={70 + idx * 12}
                  rx={6}
                  fill="#64748b"
                  stroke={INK}
                  strokeWidth={3}
                />
              </g>
            ))}
            <text x={0} y={65} fontSize={14} fontFamily={font("body")} fontWeight={700} fill="#fef3c7" textAnchor="middle">
              Đàn đá Bình Đa (khoảng 3.000 năm trước)
            </text>
          </g>

          {/* Cư dân Đồng Nai tấu đàn đá */}
          <Actor
            costume="dongSonNam"
            scale={0.46}
            ground={890}
            start={{ x: 620, pose: "dung" }}
            script={[
              { at: 0, do: "walk", to: 680, then: "dung" },
              { at: sec(c0.from + 4), do: "pose", pose: "chiTay" },
              { at: LITHO_1, do: "strike", kind: "chemXuong" },
              { at: LITHO_2, do: "strike", kind: "chemXuong" },
              { at: LITHO_3, do: "strike", kind: "chemXuong" },
              { at: sec(c2.from), do: "pose", pose: "reoHo" },
            ]}
          />

          {/* Rìu đồng gót vuông Đồng Nai */}
          <g transform="translate(620 900) scale(0.6)">
            <BronzeAxe variant="got-vuong" />
          </g>

          {/* Sóng âm thanh ngân vang của đàn đá */}
          {[LITHO_1, LITHO_2, LITHO_3].map((lf) => {
            if (f < lf || f >= lf + 35) return null;
            const waveR = (f - lf) * 9;
            const waveOp = ip(f, [lf, lf + 35], [0.8, 0]);
            return (
              <circle
                key={lf}
                cx={800}
                cy={840}
                r={waveR}
                fill="none"
                stroke="#38bdf8"
                strokeWidth={4}
                opacity={waveOp}
              />
            );
          })}

          {/* Cue 2: Bản đồ hội tụ ba trung tâm Đông Sơn - Sa Huỳnh - Đồng Nai */}
          {f >= sec(c2.from) && (
            <g transform="translate(1280 480)">
              <rect x={-280} y={-230} width={560} height={460} rx={20} fill="#0f172a" stroke="#38bdf8" strokeWidth={5} opacity={0.96} />
              <text x={0} y={-180} fontSize={22} fontFamily={font("title")} fontWeight={800} fill="#f59e0b" textAnchor="middle">
                THẾ CHÂN KIỀNG 3 TRUNG TÂM KIM KHÍ
              </text>
              <text x={0} y={-150} fontSize={14} fontFamily={font("body")} fill="#94a3b8" textAnchor="middle">
                Bắc (Đông Sơn) · Trung (Sa Huỳnh) · Nam (Đồng Nai)
              </text>
              <g transform="translate(-160 -120)">
                <DiChiMap progress={mapProgress} scale={0.62} showLabels />
              </g>
            </g>
          )}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

