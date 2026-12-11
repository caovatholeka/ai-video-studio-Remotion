// CHƯƠNG 3: BÌNH MINH THỜI ĐÁ MỚI — HÒA BÌNH & BẮC SƠN
// Cảnh 7: hang-xom-trai (Cửa hang Xóm Trại, bà Madeleine Colani, tầng vỏ ốc suối, Transform rìu ngắn & hạt lúa dại)
// Cảnh 8: thung-lung-bac-son (Khoảnh khắc đắt giá 2: mài lưỡi rìu Bắc Sơn trên đá mài ướt, gốm thừng sơ khai)
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { camKeys, camTransform, ip, shake, easeOut } from "../../../kit/core/anim";
import { Cave } from "../../../kit/scenery/prehistoric";
import { StoneTool, Pottery } from "../../../kit/props/prehistoric";
import { Actor } from "../../../kit/characters/puppet/Actor";
import { Puppet } from "../../../kit/characters/puppet/Puppet";
import { CloseUpObject } from "../../../kit/scenes/CloseUp";
import { ImpactFlash, Transform } from "../../../kit/effects/transform";
import { Particles } from "../../../kit/effects/effects";
import { actionBeat } from "../../../kit/characters/puppet/action";
import { font } from "../../../kit/core/fonts";
import { INK } from "../../../kit/core/palettes";
import { getScene, sec } from "../timeline";

export const HangXomTraiScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("hang-xom-trai");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // Máy quay lia từ cửa hang nhìn thung lũng mây mù sang lòng hang và đặc tả rìu ngắn
  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 920, cy: 540 },
    { at: sec(c1.from), zoom: 1.12, cx: 980, cy: 600 },
    { at: sec(c2.from) - 1, zoom: 1.18, cx: 1020, cy: 530 },
    { at: 1350, zoom: 1.24, cx: 1020, cy: 510 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#151210" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          {/* Phông trong hang đá vôi Xóm Trại nhìn ra thung lũng Mường */}
          <Cave view="trong" time="ngay" seed={33} hasFire />
          <Particles kind="dust" count={45} color="#fef3c7" />

          {/* Cue 0: Nhà nữ khảo cổ học Pháp Madeleine Colani cầm sổ ghi chép */}
          <Actor
            costume="victorianWoman"
            scale={0.42}
            ground={880}
            start={{ x: 420, pose: "dung" }}
            script={[
              { at: 0, do: "walk", to: 580, then: "dung" },
              { at: sec(c0.from + 3), do: "pose", pose: "suyNghi" },
              { at: sec(c0.from + 7), do: "pose", pose: "chiTay" },
            ]}
          />

          {/* Bảng ghi nhận công lao Madeleine Colani 1932 */}
          {f < sec(c1.from) && (
            <g transform="translate(450 420)">
              <rect x={-180} y={-45} width={360} height={90} rx={14} fill="#ffffff" stroke={INK} strokeWidth={4} opacity={0.92} />
              <text x={0} y={-10} fontSize={18} fontFamily={font("title")} fontWeight={800} fill="#b91c1c" textAnchor="middle">
                MADELEINE COLANI (1866–1943)
              </text>
              <text x={0} y={18} fontSize={13} fontFamily={font("body")} fill="#475569" fontWeight={700} textAnchor="middle">
                Định danh "Văn hóa Hòa Bình" năm 1932
              </text>
            </g>
          )}

          {/* Cue 1: Tầng văn hóa vỏ ốc suối dày hàng mét dưới sàn hang */}
          <g transform="translate(1100 890)">
            <ellipse cx={0} cy={0} rx={320} ry={45} fill="#475569" stroke={INK} strokeWidth={4} />
            {/* Lớp vỏ ốc suối Melania rải khắp sàn */}
            {Array.from({ length: 24 }).map((_, i) => (
              <ellipse
                key={i}
                cx={-240 + (i % 8) * 65 + (i > 8 ? 20 : 0)}
                cy={-20 + Math.floor(i / 8) * 18}
                rx={12}
                ry={7}
                fill="#cbd5e1"
                stroke={INK}
                strokeWidth={2}
              />
            ))}
            <text x={0} y={32} fontSize={14} fontFamily={font("body")} fontWeight={700} fill="#f8fafc" textAnchor="middle">
              Tầng văn hóa vỏ ốc suối (Melania) dày hàng mét
            </text>
          </g>

          {/* Cư dân Hòa Bình nhặt ốc suối cho vào giỏ */}
          <Actor
            costume="tienSuNu"
            scale={0.4}
            ground={870}
            start={{ x: 1200, pose: "ngoi" }}
            script={[
              { at: 0, do: "pose", pose: "ngoi" },
              { at: sec(c1.from + 1), do: "hold", item: "basket" },
              { at: sec(c1.from + 4), do: "pose", pose: "chiTay" },
            ]}
          />

          <Actor
            costume="tienSuNam"
            scale={0.44}
            ground={870}
            start={{ x: 920, pose: "ngoiBet" }}
            script={[
              { at: 0, do: "pose", pose: "ngoiBet" },
              { at: sec(c1.from + 2), do: "hold", item: "stoneAxeFlaked" },
              { at: sec(c2.from), do: "pose", pose: "dung" },
              { at: sec(c2.from + 3), do: "pose", pose: "chiTay" },
            ]}
          />

          {/* Cue 2: Transform từ rìu ngắn Hòa Bình sang mầm mống hạt ngũ cốc dại */}
          {f >= sec(c2.from) && (
            <g transform="translate(1360 480)">
              <rect x={-260} y={-170} width={520} height={340} rx={18} fill="#ffffff" stroke={INK} strokeWidth={5} opacity={0.96} />
              <text x={0} y={-120} fontSize={20} fontFamily={font("title")} fontWeight={800} fill="#b91c1c" textAnchor="middle">
                RÌU NGẮN & MẦM MỐNG NÔNG NGHIỆP
              </text>
              <g transform="translate(0 20)">
                <Transform
                  f={f}
                  at={sec(c2.from + 3)}
                  x={0}
                  y={40}
                  h={180}
                  dur={18}
                  style="flash"
                  from={
                    <g transform="translate(0 -20)">
                      <StoneTool variant="ghe-deo" scale={0.65} />
                      <text x={0} y={85} fontSize={14} fontFamily={font("body")} fontWeight={700} fill="#334155" textAnchor="middle">
                        Rìu ngắn Hòa Bình (hache courte)
                      </text>
                    </g>
                  }
                  to={
                    <g transform="translate(0 -20)">
                      {/* Bông lúa / ngũ cốc dại đơm bông */}
                      <path d="M 0 60 Q 20 10 0 -60" stroke="#16a34a" strokeWidth={5} fill="none" />
                      {[-40, -20, 0, 20].map((y, idx) => (
                        <g key={idx} transform={`translate(${idx % 2 === 0 ? 12 : -12} ${y})`}>
                          <ellipse cx={0} cy={0} rx={12} ry={6} fill="#eab308" stroke={INK} strokeWidth={3} />
                        </g>
                      ))}
                      <text x={0} y={90} fontSize={14} fontFamily={font("body")} fontWeight={700} fill="#15803d" textAnchor="middle">
                        Thuần dưỡng củ & hạt ngũ cốc dại
                      </text>
                    </g>
                  }
                />
              </g>
            </g>
          )}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const ThungLungBacSonScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("thung-lung-bac-son");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // KHOẢNH KHẮC ĐẮT GIÁ 2: Mài lưỡi rìu Bắc Sơn trên rãnh đá mài ướt
  const GRIND_1 = sec(c1.from + 2.0);
  const GRIND_2 = sec(c1.from + 4.2);
  const GRIND_3 = sec(c1.from + 6.5);
  const isGrinding = f >= GRIND_1 && f < sec(c2.from);
  const beat = actionBeat(f, { at: GRIND_2, kind: "dam" });
  const sh = shake(f, GRIND_2, 10, 16);

  // Máy quay tiến vào cận cảnh đặc tả mài đá
  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: sec(c1.from), zoom: 1.18, cx: 800, cy: 680 },
    { at: sec(c2.from) - 1, zoom: 1.08, cx: 960, cy: 540 },
    { at: 1260, zoom: 1.14, cx: 960, cy: 520 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#171a17" }}>
      <svg width={1920} height={1080}>
        <g transform={`translate(${sh.x} ${sh.y})`}>
          <g transform={camTransform(cam)}>
            {/* Phông: Thung lũng đá vôi Bắc Sơn và suối nhỏ róc rách */}
            <Cave view="ngoai" time="ngay" seed={55} hasFire={false} />

            {/* Bờ suối nhỏ với phiến đá mài rãnh đặc trưng Bắc Sơn */}
            <g transform="translate(800 900)">
              <ellipse cx={0} cy={0} rx={140} ry={45} fill="#475569" stroke={INK} strokeWidth={5} />
              {/* Rãnh đá mài lõm sâu và đọng nước */}
              <path d="M -70 -5 Q 0 10 70 -5" stroke="#1e293b" strokeWidth={14} strokeLinecap="round" fill="none" />
              <path d="M -60 -5 Q 0 8 60 -5" stroke="#38bdf8" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.7} />
              {/* Bọt đá trắng sủi lên khi mài */}
              {isGrinding && (
                <g>
                  <circle cx={-15 + Math.sin(f * 0.8) * 30} cy={2} r={8} fill="#ffffff" opacity={0.8} />
                  <circle cx={10 - Math.sin(f * 0.8) * 25} cy={-2} r={6} fill="#ffffff" opacity={0.7} />
                </g>
              )}
            </g>

            {/* Người thợ Bắc Sơn quỳ miết rìu trên đá mài */}
            <Actor
              costume="tienSuNam"
              scale={0.46}
              ground={890}
              start={{ x: 620, pose: "quy" }}
              script={[
                { at: 0, do: "pose", pose: "quy" },
                { at: sec(c0.from + 4), do: "pose", pose: "chiTay" },
                { at: sec(c1.from), do: "hold", item: "stoneAxePolished" },
                { at: GRIND_1, do: "strike", kind: "chemXuong" },
                { at: GRIND_2, do: "strike", kind: "chemXuong" },
                { at: GRIND_3, do: "strike", kind: "chemXuong" },
                { at: sec(c2.from), do: "pose", pose: "dung" },
                { at: sec(c2.from + 3), do: "pose", pose: "reoHo" },
              ]}
            />

            {/* Người phụ nữ Bắc Sơn nặn đồ gốm thô bên đống củi */}
            <Actor
              costume="tienSuNu"
              scale={0.42}
              ground={890}
              start={{ x: 1250, pose: "ngoi" }}
              script={[
                { at: 0, do: "pose", pose: "ngoi" },
                { at: sec(c1.from), do: "pose", pose: "suyNghi" },
                { at: sec(c2.from), do: "hold", item: "clayPotSmall" },
                { at: sec(c2.from + 4), do: "pose", pose: "chiTay" },
              ]}
            />

            {/* Tia sáng và bọt nước bắn ra khi mài lưỡi (Khoảnh khắc đắt giá 2) */}
            {[GRIND_1, GRIND_2, GRIND_3].map((gf) => (
              <ImpactFlash key={gf} f={f} at={gf} x={800} y={880} size={75} color="#38bdf8" />
            ))}

            {/* Cue 1: CloseUpObject đặc tả rìu mài lưỡi Bắc Sơn */}
            {f >= sec(c1.from + 3) && f < sec(c2.from) && (
              <g>
                <rect x={600} y={240} width={720} height={540} rx={22} fill="#ffffff" stroke={INK} strokeWidth={6} opacity={0.96} filter="drop-shadow(0 20px 40px rgba(0,0,0,0.4))" />
                <text x={960} y={310} fontSize={28} fontFamily={font("title")} fontWeight={900} fill="#0284c7" textAnchor="middle">
                  RÌU MÀI LƯỠI BẮC SƠN
                </text>
                <text x={960} y={350} fontSize={16} fontFamily={font("body")} fill="#475569" fontWeight={700} textAnchor="middle">
                  Khoảnh khắc đắt giá 2: Thân cuội thô, lưỡi mài vát bóng sắc lẹm
                </text>
                <CloseUpObject f={f} from={sec(c1.from + 3)} size={480}>
                  <g transform="translate(500 500)">
                    <StoneTool variant="mai" scale={0.8} />
                  </g>
                </CloseUpObject>
              </g>
            )}

            {/* Cue 2: CloseUpObject gốm dấu thừng Bắc Sơn */}
            {f >= sec(c2.from) && (
              <g transform="translate(1360 460)">
                <rect x={-240} y={-160} width={480} height={340} rx={18} fill="#ffffff" stroke={INK} strokeWidth={5} opacity={0.96} />
                <text x={0} y={-110} fontSize={20} fontFamily={font("title")} fontWeight={800} fill="#b45309" textAnchor="middle">
                  GỐM IN DẤU THỪNG BẮC SƠN
                </text>
                <text x={0} y={-85} fontSize={14} fontFamily={font("body")} fill="#475569" fontWeight={700} textAnchor="middle">
                  Đồ gốm sơ khai nặn tay, hoa văn dấu thừng đập chéo
                </text>
                <g transform="translate(0 30)">
                  <Pottery variant="van-thung" scale={0.7} />
                </g>
              </g>
            )}
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
