// CHƯƠNG 5: BÌNH MINH KIM KHÍ — PHÙNG NGUYÊN ĐẾN GÒ MUN
// Cảnh 11: lang-phung-nguyen (Làng nhà sàn ven sông Hồng, đồ ngọc nefrit, Khoảnh khắc đắt giá 4: khắc hoa văn chữ S lên bình gốm)
// Cảnh 12: xuong-dong-mun (Khoảnh khắc đắt giá 5: xưởng đúc đồng, rót khuôn sa thạch, ruộng lúa nước gặt bằng liềm đồng)
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { camKeys, camTransform, ip, shake, easeOut } from "../../../kit/core/anim";
import { StiltHouse, BronzeWorkshop, RiceField } from "../../../kit/scenery/prehistoric";
import { Pottery, BronzeAxe } from "../../../kit/props/prehistoric";
import { Actor } from "../../../kit/characters/puppet/Actor";
import { Puppet } from "../../../kit/characters/puppet/Puppet";
import { CloseUpObject } from "../../../kit/scenes/CloseUp";
import { ImpactFlash, Transform } from "../../../kit/effects/transform";
import { actionBeat } from "../../../kit/characters/puppet/action";
import { font } from "../../../kit/core/fonts";
import { INK } from "../../../kit/core/palettes";
import { getScene, sec } from "../timeline";

export const LangPhungNguyenScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("lang-phung-nguyen");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // KHOẢNH KHẮC ĐẮT GIÁ 4: Khắc vạch hoa văn chữ S lên bình gốm
  const CARVE_1 = sec(c2.from + 2.0);
  const CARVE_2 = sec(c2.from + 4.5);
  const beat = actionBeat(f, { at: CARVE_1, kind: "dam" });

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 920, cy: 540 },
    { at: sec(c1.from), zoom: 1.12, cx: 980, cy: 610 },
    { at: sec(c2.from) - 1, zoom: 1.18, cx: 1040, cy: 530 },
    { at: 1350, zoom: 1.22, cx: 1040, cy: 510 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#2d1a10" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          {/* Phông làng gò nhà sàn mái cong Phùng Nguyên ven sông Hồng */}
          <StiltHouse time="chieu" seed={44} scale={1.15} />

          {/* Làn khói bếp tỏa lên từ mái nhà sàn */}
          {Array.from({ length: 5 }).map((_, i) => {
            const smokeF = (f + i * 24) % 120;
            const sy = 420 - smokeF * 2.2;
            const sx = 960 + Math.sin(smokeF * 0.08) * 35;
            const sr = 12 + smokeF * 0.35;
            const sop = (1 - smokeF / 120) * 0.6;
            return <circle key={i} cx={sx} cy={sy} r={sr} fill="#e2e8f0" opacity={sop} />;
          })}

          {/* Người phụ nữ Phùng Nguyên dệt vải và xoay dọi xe chỉ */}
          <Actor
            costume="dongSonNu"
            scale={0.42}
            ground={890}
            start={{ x: 620, pose: "ngoi" }}
            script={[
              { at: 0, do: "pose", pose: "ngoi" },
              { at: sec(c0.from + 4), do: "pose", pose: "chiTay" },
              { at: sec(c1.from), do: "pose", pose: "suyNghi" },
              { at: sec(c1.from + 5), do: "pose", pose: "dung" },
            ]}
          />

          {/* Nghệ nhân gốm Phùng Nguyên ngồi bên bàn xoay nặn gốm */}
          <Actor
            costume="dongSonNam"
            scale={0.44}
            ground={890}
            start={{ x: 920, pose: "ngoiBet" }}
            script={[
              { at: 0, do: "pose", pose: "ngoiBet" },
              { at: sec(c1.from + 2), do: "hold", item: "clayPotSmall" },
              { at: CARVE_1, do: "strike", kind: "dam" },
              { at: CARVE_2, do: "strike", kind: "dam" },
              { at: sec(c2.from + 6), do: "pose", pose: "reoHo" },
            ]}
          />

          {/* Tia sáng khi khắc hoa văn */}
          <ImpactFlash f={f} at={CARVE_1} x={920} y={850} size={70} color="#fbbf24" />

          {/* Cue 1: Đặc tả vòng tay ngọc nefrit và dọi xe sợi */}
          {f >= sec(c1.from + 2) && f < sec(c2.from) && (
            <g>
              <rect x={600} y={240} width={720} height={540} rx={22} fill="#ffffff" stroke={INK} strokeWidth={6} opacity={0.96} filter="drop-shadow(0 20px 40px rgba(0,0,0,0.4))" />
              <text x={960} y={310} fontSize={28} fontFamily={font("title")} fontWeight={900} fill="#059669" textAnchor="middle">
                TRANG SỨC NGỌC NEFRIT PHÙNG NGUYÊN
              </text>
              <text x={960} y={350} fontSize={16} fontFamily={font("body")} fill="#475569" fontWeight={700} textAnchor="middle">
                Kỹ thuật tiện đá ngọc đạt đỉnh cao tuyệt mỹ bậc nhất Đông Nam Á
              </text>
              {/* Vòng ngọc xanh biếc mài bóng */}
              <g transform="translate(960 550)">
                <ellipse cx={0} cy={0} rx={110} ry={110} fill="none" stroke="#10b981" strokeWidth={32} />
                <ellipse cx={0} cy={0} rx={110} ry={110} fill="none" stroke={INK} strokeWidth={4} />
                <ellipse cx={0} cy={0} rx={94} ry={94} fill="none" stroke={INK} strokeWidth={4} />
                <ellipse cx={0} cy={0} rx={126} ry={126} fill="none" stroke={INK} strokeWidth={4} />
                {/* Ánh sáng lấp lánh phản chiếu */}
                <ellipse cx={-40} cy={-70} rx={25} ry={8} fill="#ffffff" opacity={0.6} transform="rotate(-30 -40 -70)" />
              </g>
            </g>
          )}

          {/* Cue 2: Khoảnh khắc đắt giá 4 — CloseUpObject bình gốm Phùng Nguyên hoa văn chữ S */}
          {f >= sec(c2.from) && (
            <g>
              <rect x={600} y={240} width={720} height={540} rx={22} fill="#ffffff" stroke={INK} strokeWidth={6} opacity={0.96} filter="drop-shadow(0 20px 40px rgba(0,0,0,0.4))" />
              <text x={960} y={310} fontSize={28} fontFamily={font("title")} fontWeight={900} fill="#b45309" textAnchor="middle">
                BÌNH GỐM HOA VĂN CHỮ S PHÙNG NGUYÊN
              </text>
              <text x={960} y={350} fontSize={16} fontFamily={font("body")} fill="#475569" fontWeight={700} textAnchor="middle">
                Khoảnh khắc đắt giá 4: Hệ thống hoa văn chữ S đối xứng kết hợp chấm dải
              </text>
              <CloseUpObject f={f} from={sec(c2.from)} size={480}>
                <g transform="translate(500 500)">
                  <Pottery variant="co-hoa-van" scale={0.7} />
                </g>
              </CloseUpObject>
            </g>
          )}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const XuongDongMunScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("xuong-dong-mun");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // KHOẢNH KHẮC ĐẮT GIÁ 5: Rót dòng đồng nóng chảy và tách khuôn đúc
  const POUR_AT = sec(c1.from + 2.5);
  const SPLIT_AT = sec(c1.from + 5.5);
  const sh = shake(f, POUR_AT, 10, 16);

  // Ở câu 2: chuyển từ xưởng đúc sang cánh đồng lúa nước trĩu hạt
  const isRiceField = f >= sec(c2.from);

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: sec(c1.from), zoom: 1.15, cx: 880, cy: 620 },
    { at: sec(c2.from) - 1, zoom: 1.05, cx: 960, cy: 540 },
    { at: 1350, zoom: 1.12, cx: 960, cy: 520 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#20130d" }}>
      <svg width={1920} height={1080}>
        <g transform={`translate(${sh.x} ${sh.y})`}>
          <g transform={camTransform(cam)}>
            {!isRiceField ? (
              // Cảnh xưởng đúc đồng Đồng Đậu - Gò Mun
              <g>
                <BronzeWorkshop time="chieu" seed={73} />

                {/* Thợ đúc đồng quạt bễ và thao tác */}
                <Actor
                  costume="dongSonNam"
                  scale={0.46}
                  ground={880}
                  start={{ x: 580, pose: "dung" }}
                  script={[
                    { at: 0, do: "walk", to: 720, then: "dung" },
                    { at: sec(c0.from + 3), do: "pose", pose: "chiTay" },
                    { at: sec(c1.from), do: "walk", to: 820, then: "ngoiBet" },
                    { at: POUR_AT, do: "strike", kind: "chemXuong" },
                    { at: SPLIT_AT, do: "pose", pose: "reoHo" },
                  ]}
                />

                <ImpactFlash f={f} at={POUR_AT} x={880} y={850} size={90} color="#f97316" />

                {/* Cue 1: Khoảnh khắc đắt giá 5 — Transform rót đồng vào khuôn và tách khuôn đúc giáo/rìu */}
                {f >= sec(c1.from) && (
                  <g transform="translate(1360 460)">
                    <rect x={-260} y={-180} width={520} height={360} rx={18} fill="#ffffff" stroke={INK} strokeWidth={5} opacity={0.96} />
                    <text x={0} y={-130} fontSize={20} fontFamily={font("title")} fontWeight={800} fill="#b91c1c" textAnchor="middle">
                      ĐÚC ĐỒNG BẰNG KHUÔN SA THẠCH
                    </text>
                    <text x={0} y={-105} fontSize={13} fontFamily={font("body")} fill="#475569" fontWeight={700} textAnchor="middle">
                      Khoảnh khắc đắt giá 5: Rót dòng đồng đỏ rực vào khuôn hai mang ghép đôi
                    </text>
                    <g transform="translate(0 30)">
                      <Transform
                        f={f}
                        at={POUR_AT}
                        x={0}
                        y={60}
                        h={180}
                        style="smoke"
                        color="#ea580c"
                        dur={20}
                        from={
                          <g transform="translate(0 -20)">
                            {/* Cặp khuôn đá sa thạch ghép đôi */}
                            <rect x={-60} y={-50} width={55} height={110} rx={6} fill="#78716c" stroke={INK} strokeWidth={4} />
                            <rect x={5} y={-50} width={55} height={110} rx={6} fill="#a8a29e" stroke={INK} strokeWidth={4} />
                            <line x1={0} y1={-50} x2={0} y2={60} stroke="#44403c" strokeWidth={4} />
                            <text x={0} y={85} fontSize={13} fontFamily={font("body")} fontWeight={700} fill="#44403c" textAnchor="middle">
                              Khuôn đá sa thạch hai mang
                            </text>
                          </g>
                        }
                        to={
                          <g transform="translate(0 -20)">
                            {/* Rìu đồng xòe / lưỡi giáo đúc hoàn thiện */}
                            <BronzeAxe variant="xoe-can" scale={0.7} />
                            <text x={0} y={85} fontSize={13} fontFamily={font("body")} fontWeight={700} fill="#b45309" textAnchor="middle">
                              Rìu đồng xòe & mũi giáo búp mía hoàn hảo
                            </text>
                          </g>
                        }
                      />
                    </g>
                  </g>
                )}
              </g>
            ) : (
              // Cảnh cánh đồng lúa nước chân gò
              <g>
                <RiceField time="chieu" seed={88} farmers={false} />

                {/* Nông dân vung liềm đồng gặt lúa vàng óng */}
                <Actor
                  costume="dongSonNam"
                  scale={0.44}
                  ground={880}
                  start={{ x: 650, pose: "dung" }}
                  script={[
                    { at: 0, do: "pose", pose: "dung" },
                    { at: sec(c2.from + 1), do: "hold", item: "bronzeAxeHand" },
                    { at: sec(c2.from + 2), do: "strike", kind: "chemXuong" },
                    { at: sec(c2.from + 4), do: "strike", kind: "chemXuong" },
                    { at: sec(c2.from + 6), do: "pose", pose: "reoHo" },
                  ]}
                />

                <Actor
                  costume="dongSonNu"
                  scale={0.4}
                  ground={880}
                  start={{ x: 1050, pose: "ngoi" }}
                  script={[
                    { at: 0, do: "pose", pose: "ngoi" },
                    { at: sec(c2.from + 3), do: "hold", item: "basket" },
                  ]}
                />

                {/* Hộp phụ đề nâng cao năng suất mùa màng */}
                <g transform="translate(960 160)">
                  <rect x={-320} y={-40} width={640} height={80} rx={16} fill="#0f172a" stroke="#eab308" strokeWidth={4} opacity={0.92} />
                  <text x={0} y={10} fontSize={22} fontFamily={font("title")} fontWeight={800} fill="#fef08a" textAnchor="middle">
                    LIỀM ĐỒNG GÒ MUN — NÔNG NGHIỆP LÚA NƯỚC BÙNG NỔ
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
