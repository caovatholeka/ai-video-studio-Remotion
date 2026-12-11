// CHƯƠNG 2: BƯỚC NGOẶT HẬU KỲ ĐÁ CŨ
// Cảnh 5: nguom-than-sa (Mái đá Ngườm Thần Sa, kỹ nghệ mảnh tước silic, thợ săn rượt đuổi thú rừng)
// Cảnh 6: doi-go-son-vi (Đồi gò Sơn Vi Lâm Thao, chòi lá cọ ven sông Thao, công cụ cuội ghè một mặt)
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { camFollow, camKeys, camTransform, ip, shake, easeOut } from "../../../kit/core/anim";
import { Cave, Riverbank } from "../../../kit/scenery/prehistoric";
import { StoneTool } from "../../../kit/props/prehistoric";
import { Actor } from "../../../kit/characters/puppet/Actor";
import { Puppet } from "../../../kit/characters/puppet/Puppet";
import { walkPose, walkTravel } from "../../../kit/characters/puppet/poses";
import { CloseUpObject } from "../../../kit/scenes/CloseUp";
import { ImpactFlash, Transform } from "../../../kit/effects/transform";
import { actionBeat } from "../../../kit/characters/puppet/action";
import { DiChiMap } from "../../../kit/maps/di-chi";
import { font } from "../../../kit/core/fonts";
import { INK } from "../../../kit/core/palettes";
import { getScene, sec } from "../timeline";

export const NguomThanSaScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("nguom-than-sa");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // Thời điểm gõ tách mảnh tước ở câu 1
  const STRIKE_AT = sec(c1.from + 2.5);
  const sh = shake(f, STRIKE_AT, 10, 14);
  const beat = actionBeat(f, { at: STRIKE_AT, kind: "dam" });

  // Ở câu 2: thợ săn rượt đuổi với camFollow
  const _wt = walkTravel(f);
  const hunterRunX = (k: number) => ip(k, [sec(c2.from), sec(c2.from + 7.5)], [-100, 1600]);
  const cam = f < sec(c2.from)
    ? camKeys(f, [
        { at: 0, zoom: 1.0, cx: 960, cy: 540 },
        { at: sec(c1.from), zoom: 1.15, cx: 880, cy: 620 },
        { at: sec(c2.from) - 1, zoom: 1.08, cx: 960, cy: 540 },
      ])
    : camFollow(f, (k) => [hunterRunX(k) + 300, 650], { zoom: 1.12, lead: 12, smooth: 8, lockY: 540 });

  return (
    <AbsoluteFill style={{ backgroundColor: "#1c1917" }}>
      <svg width={1920} height={1080}>
        <g transform={`translate(${sh.x} ${sh.y})`}>
          <g transform={camTransform(cam)}>
            {/* Phông: Vách đá vôi xám khổng lồ của Mái đá Ngườm Thần Sa */}
            <Cave view="ngoai" time="ngay" seed={42} hasFire={false} />

            {/* Cue 0: Người khôn ngoan sớm bước đi vững vàng trước mái đá */}
            {f < sec(c2.from) && (
              <Actor
                costume="tienSuNam"
                scale={0.44}
                ground={890}
                start={{ x: 380, pose: "dung" }}
                script={[
                  { at: 0, do: "walk", to: 720, then: "dung" },
                  { at: sec(c0.from + 3), do: "pose", pose: "chiTay" },
                  { at: sec(c0.from + 6), do: "pose", pose: "suyNghi" },
                  { at: sec(c1.from), do: "walk", to: 820, then: "ngoiBet" },
                  { at: STRIKE_AT, do: "strike", kind: "chemXuong" },
                  { at: STRIKE_AT + 30, do: "hold", item: "stoneAxeFlaked" },
                  { at: STRIKE_AT + 60, do: "pose", pose: "reoHo" },
                ]}
              />
            )}

            {/* Đe đá và hòn gõ của thợ tiền sử */}
            {f < sec(c2.from) && (
              <g transform="translate(870 910)">
                <ellipse cx={0} cy={0} rx={60} ry={22} fill="#334155" stroke={INK} strokeWidth={4} />
              </g>
            )}

            {/* Tia lửa và mảnh tước tách ra khi gõ đá */}
            {f < sec(c2.from) && (
              <ImpactFlash f={f} at={STRIKE_AT} x={850} y={870} size={80} color="#fbbf24" />
            )}

            {/* Mảnh tước bay ra sau cú gõ */}
            {f >= STRIKE_AT && f < sec(c2.from) && (
              <g
                transform={`translate(${850 + (f - STRIKE_AT) * 4} ${870 - Math.sin((f - STRIKE_AT) * 0.1) * 30 + (f - STRIKE_AT) * 2}) scale(0.6)`}
              >
                <StoneTool variant="mui-lao" scale={0.4} />
              </g>
            )}
          </g>

          {/* Cue 1: CloseUpObject đặc tả mảnh tước đá silic Thần Sa (đặt ngoài camTransform để chuẩn tâm) */}
          {f >= sec(c1.from + 3) && f < sec(c2.from) && (
            <g>
              <rect x={600} y={240} width={720} height={540} rx={22} fill="#ffffff" stroke={INK} strokeWidth={6} opacity={0.96} filter="drop-shadow(0 20px 40px rgba(0,0,0,0.4))" />
              <text x={960} y={310} fontSize={28} fontFamily={font("title")} fontWeight={900} fill={INK} textAnchor="middle">
                MẢNH TƯỚC ĐÁ SILIC THẦN SA
              </text>
              <text x={960} y={350} fontSize={16} fontFamily={font("body")} fill="#b91c1c" fontWeight={700} textAnchor="middle">
                Kỹ nghệ Ngườm — Mỏng, sắc bén làm dao cắt & mũi lao
              </text>
              <CloseUpObject f={f} from={sec(c1.from + 3)} size={480}>
                <g transform="translate(500 500)">
                  <StoneTool variant="mui-lao" scale={0.8} />
                </g>
              </CloseUpObject>
            </g>
          )}

          <g transform={camTransform(cam)}>

            {/* Cue 2: Nhóm thợ săn tiền sử vung lao tre rượt đuổi thú rừng */}
            {f >= sec(c2.from) && (
              <g>
                {/* Con thú rừng hoảng hốt chạy phía trước */}
                <g transform={`translate(${hunterRunX(f) + 580} 800)`}>
                  <ellipse cx={0} cy={0} rx={90} ry={45} fill="#78350f" stroke={INK} strokeWidth={5} />
                  <ellipse cx={75} cy={-25} rx={30} ry={22} fill="#78350f" stroke={INK} strokeWidth={4} />
                  <path d="M 90 -45 L 100 -25" stroke={INK} strokeWidth={5} strokeLinecap="round" />
                  <path d="M 80 -48 L 88 -25" stroke={INK} strokeWidth={5} strokeLinecap="round" />
                  <line x1={-60} y1={30} x2={-80 + Math.sin(f * 0.4) * 25} y2={90} stroke={INK} strokeWidth={8} strokeLinecap="round" />
                  <line x1={-30} y1={35} x2={-40 - Math.sin(f * 0.4) * 25} y2={90} stroke={INK} strokeWidth={8} strokeLinecap="round" />
                  <line x1={40} y1={35} x2={30 + Math.sin(f * 0.4) * 25} y2={90} stroke={INK} strokeWidth={8} strokeLinecap="round" />
                  <line x1={70} y1={30} x2={85 - Math.sin(f * 0.4) * 25} y2={90} stroke={INK} strokeWidth={8} strokeLinecap="round" />
                </g>

                {/* Thợ săn 1 (nam) cầm giáo tre chạy */}
                <Puppet
                  costume="tienSuNam"
                  pose={walkPose(f * 0.35, 1.2)}
                  scale={0.45}
                  x={hunterRunX(f) + 160}
                  y={890}
                  hold="bambooSpear"
                  itemAngle={-45}
                  flip={false}
                />

                {/* Thợ săn 2 (nữ) cầm lao theo sau hỗ trợ */}
                <Puppet
                  costume="tienSuNu"
                  pose={walkPose(f * 0.35 + 1.5, 1.1)}
                  scale={0.42}
                  x={hunterRunX(f)}
                  y={890}
                  hold="bambooSpear"
                  itemAngle={-50}
                  flip={false}
                />

                {/* Thẻ phụ chú hành động săn bắn */}
                <g transform="translate(960 180)">
                  <rect x={-320} y={-40} width={640} height={80} rx={16} fill="#0f172a" stroke="#f59e0b" strokeWidth={4} opacity={0.92} />
                  <text x={0} y={10} fontSize={22} fontFamily={font("title")} fontWeight={800} fill="#fef08a" textAnchor="middle">
                    SĂN BẮN VỚI MŨI LAO VÀ MẢNH TƯỚC SILIC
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

export const DoiGoSonViScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("doi-go-son-vi");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // Máy quay lướt từ toàn cảnh đồi gò ven sông sang cận cảnh ghè đá cuội và mở ra bản đồ trung du
  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: sec(c1.from), zoom: 1.15, cx: 800, cy: 680 },
    { at: sec(c2.from) - 1, zoom: 1.05, cx: 960, cy: 540 },
    { at: 1200, zoom: 1.14, cx: 960, cy: 520 },
  ]);

  const mapProgress = ip(f, [sec(c2.from), sec(c2.from + 6)], [0, 1], easeOut);

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e1b18" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          {/* Phông thung lũng đồi gò trung du ven sông Thao */}
          <Riverbank variant="river" time="ngay" seed={65} hasDugoutBoat={false} />

          {/* Dựng lều cành cây quây lá cọ hình nón (đặc trưng Sơn Vi) */}
          <g transform="translate(1320 840)">
            <polygon points="0,-180 -110,60 110,60" fill="#a16207" stroke={INK} strokeWidth={5} />
            <polygon points="0,-180 -70,60 70,60" fill="#ca8a04" stroke={INK} strokeWidth={3} />
            {/* Cửa lều hình tam giác sẫm */}
            <polygon points="0,-60 -35,60 35,60" fill="#451a03" stroke={INK} strokeWidth={3} />
            {/* Cọc cành cây nhô lên trên đỉnh */}
            <line x1={-20} y1={-210} x2={10} y2={-170} stroke={INK} strokeWidth={6} strokeLinecap="round" />
            <line x1={20} y1={-210} x2={-10} y2={-170} stroke={INK} strokeWidth={6} strokeLinecap="round" />
            <text x={0} y={90} fontSize={15} fontFamily={font("body")} fontWeight={700} fill="#fef3c7" textAnchor="middle">
              Chòi lá cọ ngoài trời
            </text>
          </g>

          {/* Cụm bếp lửa xếp đá cuội ngoài trời */}
          <g transform="translate(1120 890)">
            {Array.from({ length: 7 }).map((_, i) => {
              const ang = (i * 360) / 7;
              const rad = (ang * Math.PI) / 180;
              return (
                <circle
                  key={i}
                  cx={Math.cos(rad) * 40}
                  cy={Math.sin(rad) * 16}
                  r={12}
                  fill="#64748b"
                  stroke={INK}
                  strokeWidth={3}
                />
              );
            })}
            <ellipse cx={0} cy={0} rx={22} ry={9} fill="#ef4444" opacity={0.8} />
          </g>

          {/* Cư dân Sơn Vi sinh hoạt ngoài trời */}
          <Actor
            costume="tienSuNu"
            scale={0.42}
            ground={890}
            start={{ x: 1040, pose: "ngoi" }}
            script={[
              { at: 0, do: "pose", pose: "ngoi" },
              { at: sec(c0.from + 4), do: "pose", pose: "khoanhTay" },
              { at: sec(c1.from), do: "hold", item: "basket" },
              { at: sec(c1.from + 4), do: "pose", pose: "chiTay" },
            ]}
          />

          {/* Người thợ Sơn Vi ghè cuội một mặt (Chopper) */}
          <Actor
            costume="tienSuNam"
            scale={0.46}
            ground={890}
            start={{ x: 580, pose: "ngoiBet" }}
            script={[
              { at: 0, do: "pose", pose: "ngoiBet" },
              { at: sec(c0.from + 2), do: "hold", item: "stoneAxeFlaked" },
              { at: sec(c1.from + 1), do: "strike", kind: "chemXuong" },
              { at: sec(c1.from + 3), do: "strike", kind: "chemXuong" },
              { at: sec(c1.from + 5), do: "strike", kind: "chemXuong" },
              { at: sec(c2.from), do: "pose", pose: "dung" },
              { at: sec(c2.from + 3), do: "pose", pose: "chiTay" },
            ]}
          />

          {/* Cue 1: CloseUpObject công cụ cuội ghè một mặt Sơn Vi */}
          {f >= sec(c1.from + 2) && f < sec(c2.from) && (
            <g>
              <rect x={600} y={240} width={720} height={540} rx={22} fill="#ffffff" stroke={INK} strokeWidth={6} opacity={0.96} filter="drop-shadow(0 20px 40px rgba(0,0,0,0.4))" />
              <text x={960} y={310} fontSize={28} fontFamily={font("title")} fontWeight={900} fill={INK} textAnchor="middle">
                CÔNG CỤ CUỘI SƠN VI (CHOPPER)
              </text>
              <text x={960} y={350} fontSize={16} fontFamily={font("body")} fill="#b91c1c" fontWeight={700} textAnchor="middle">
                Chỉ ghè đẽo một bên mép, giữ nguyên vỏ cuội mịn ở đốc cầm
              </text>
              <CloseUpObject f={f} from={sec(c1.from + 2)} size={480}>
                <g transform="translate(500 500)">
                  <StoneTool variant="ghe-deo" scale={0.75} />
                </g>
              </CloseUpObject>
            </g>
          )}

          {/* Cue 2: Bản đồ phân bố các di tích Sơn Vi ở vùng trung du */}
          {f >= sec(c2.from) && (
            <g transform="translate(1260 480)">
              <rect x={-280} y={-230} width={560} height={460} rx={20} fill="#0f172a" stroke="#38bdf8" strokeWidth={5} opacity={0.96} />
              <text x={0} y={-180} fontSize={22} fontFamily={font("title")} fontWeight={800} fill="#38bdf8" textAnchor="middle">
                ĐỊA BÀN VĂN HÓA SƠN VI
              </text>
              <text x={0} y={-150} fontSize={14} fontFamily={font("body")} fill="#94a3b8" textAnchor="middle">
                Hơn 160 di chỉ trên vùng đồi gò trung du sông Thao, sông Đà, sông Lô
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
