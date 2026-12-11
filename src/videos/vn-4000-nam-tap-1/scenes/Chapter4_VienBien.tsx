// CHƯƠNG 4: HƯỚNG RA BIỂN CẢ — QUỲNH VĂN & HẠ LONG
// Cảnh 9: con-diep-quynh-van (Khoảnh khắc đắt giá 3: Cồn sò điệp, nồi gốm đáy nhọn nấu sôi trên lửa)
// Cảnh 10: vinh-bien-ha-long (Vịnh đảo Hạ Long, chèo thuyền độc mộc, rìu có vai bôn mài, gốm xốp hoa văn sóng)
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { camKeys, camTransform, ip, shake, easeOut } from "../../../kit/core/anim";
import { Riverbank } from "../../../kit/scenery/prehistoric";
import { ShellMidden, Pottery, StoneTool } from "../../../kit/props/prehistoric";
import { Actor } from "../../../kit/characters/puppet/Actor";
import { Puppet } from "../../../kit/characters/puppet/Puppet";
import { CloseUpObject } from "../../../kit/scenes/CloseUp";
import { Transform } from "../../../kit/effects/transform";
import { font } from "../../../kit/core/fonts";
import { INK } from "../../../kit/core/palettes";
import { getScene, sec } from "../timeline";

export const ConDiepQuynhVanScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("con-diep-quynh-van");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // KHOẢNH KHẮC ĐẮT GIÁ 3: Nồi gốm đáy nhọn nung chín đỏ rực cắm ngập vào đống điệp
  const COOK_HIT = sec(c2.from + 2.5);
  const sh = shake(f, COOK_HIT, 8, 14);

  // Máy quay lướt từ toàn cảnh biển lộng gió sang cồn sò điệp và cận cảnh nồi gốm sôi
  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: sec(c1.from), zoom: 1.08, cx: 880, cy: 620 },
    { at: sec(c2.from) - 1, zoom: 1.15, cx: 1200, cy: 580 },
    { at: 1260, zoom: 1.18, cx: 1200, cy: 560 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#1c2430" }}>
      <svg width={1920} height={1080}>
        <g transform={`translate(${sh.x} ${sh.y})`}>
          <g transform={camTransform(cam)}>
            {/* Phông bờ vịnh biển cổ gió lộng */}
            <Riverbank variant="coast" time="chieu" seed={82} hasDugoutBoat={false} />

            {/* Cồn sò điệp Quỳnh Văn nhấp nhô như đồi cát nhỏ */}
            <g transform="translate(620 680)">
              <ShellMidden scale={1.2} />
            </g>
            <g transform="translate(1320 720)">
              <ShellMidden scale={0.9} />
            </g>

            {/* Bếp lửa đun nấu ven biển */}
            <g transform="translate(1220 890)">
              <ellipse cx={0} cy={0} rx={90} ry={28} fill="#475569" stroke={INK} strokeWidth={4} />
              {/* Than hồng và củi khô */}
              <ellipse cx={0} cy={-5} rx={50} ry={16} fill="#dc2626" opacity={0.85} />
              <ellipse cx={0} cy={-7} rx={32} ry={10} fill="#f59e0b" opacity={0.9} />
              {/* Ngọn lửa bập bùng theo frame */}
              <path
                d={`M -20 -10 Q ${Math.sin(f * 0.3) * 12} -65 0 -45 Q ${-Math.sin(f * 0.3) * 12} -65 20 -10 Z`}
                fill="#fbbf24"
                opacity={0.85}
              />
            </g>

            {/* Cư dân Quỳnh Văn sinh hoạt bên cồn điệp */}
            <Actor
              costume="tienSuNam"
              scale={0.44}
              ground={880}
              start={{ x: 400, pose: "dung" }}
              script={[
                { at: 0, do: "walk", to: 650, then: "dung" },
                { at: sec(c0.from + 4), do: "pose", pose: "chiTay" },
                { at: sec(c1.from), do: "pose", pose: "suyNghi" },
                { at: sec(c1.from + 4), do: "pose", pose: "khoanhTay" },
                { at: sec(c2.from), do: "walk", to: 950, then: "dung" },
                { at: sec(c2.from + 3), do: "pose", pose: "chiTay" },
              ]}
            />

            <Actor
              costume="tienSuNu"
              scale={0.4}
              ground={880}
              start={{ x: 820, pose: "ngoi" }}
              script={[
                { at: 0, do: "pose", pose: "ngoi" },
                { at: sec(c1.from + 1), do: "hold", item: "basket" },
                { at: sec(c2.from), do: "hold", item: "clayPotSmall" },
              ]}
            />

            {/* Cue 2: Khoảnh khắc đắt giá 3 — Transform nồi gốm đáy nhọn nung chín cắm ngập vào đống điệp */}
            {f >= sec(c2.from) && (
              <g transform="translate(1420 440)">
                <rect x={-260} y={-180} width={520} height={360} rx={18} fill="#ffffff" stroke={INK} strokeWidth={5} opacity={0.96} />
                <text x={0} y={-130} fontSize={20} fontFamily={font("title")} fontWeight={800} fill="#b91c1c" textAnchor="middle">
                  NỒI GỐM ĐÁY NHỌN QUỲNH VĂN
                </text>
                <text x={0} y={-105} fontSize={13} fontFamily={font("body")} fill="#475569" fontWeight={700} textAnchor="middle">
                  Khoảnh khắc đắt giá 3: Đáy nhọn cắm ngập vào đống vỏ điệp để nấu sôi
                </text>
                <g transform="translate(0 30)">
                  <Transform
                    f={f}
                    at={COOK_HIT}
                    x={0}
                    y={60}
                    h={190}
                    style="smoke"
                    color="#f59e0b"
                    dur={20}
                    from={
                      <g transform="translate(0 -20)">
                        {/* Nồi đất sét xám đục chưa nung */}
                        <path d="M -45 -60 L 45 -60 L 0 60 Z" fill="#94a3b8" stroke={INK} strokeWidth={4} />
                        <text x={0} y={85} fontSize={13} fontFamily={font("body")} fontWeight={700} fill="#64748b" textAnchor="middle">
                          Đất sét nhão pha vụn sò điệp
                        </text>
                      </g>
                    }
                    to={
                      <g transform="translate(0 -20)">
                        {/* Nồi gốm chín đỏ rực, nước sôi sùng sục */}
                        <Pottery variant="tho" scale={0.7} />
                        {/* Làn khói và hơi nước bốc lên */}
                        <path
                          d={`M -10 -70 Q ${Math.sin(f * 0.2) * 15} -100 0 -130`}
                          stroke="#cbd5e1"
                          strokeWidth={4}
                          strokeLinecap="round"
                          fill="none"
                          opacity={0.8}
                        />
                        <path
                          d={`M 10 -70 Q ${-Math.sin(f * 0.2) * 15} -105 5 -135`}
                          stroke="#cbd5e1"
                          strokeWidth={4}
                          strokeLinecap="round"
                          fill="none"
                          opacity={0.7}
                        />
                        <text x={0} y={85} fontSize={13} fontFamily={font("body")} fontWeight={700} fill="#b91c1c" textAnchor="middle">
                          Gốm nung chín đỏ — Cắm ngập cát đun sôi
                        </text>
                      </g>
                    }
                  />
                </g>
              </g>
            )}
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const VinhBienHaLongScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("vinh-bien-ha-long");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // Thuyền độc mộc lướt sóng nhẹ nhàng
  const boatProgress = ip(f, [0, 1260], [280, 880]);

  // Máy quay bao quát vùng vịnh non nước ngọc bích rồi zoom nhẹ vào hiện vật
  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 450, cy: 560 },
    { at: sec(c1.from), zoom: 1.12, cx: 800, cy: 540 },
    { at: sec(c2.from), zoom: 1.18, cx: 1100, cy: 520 },
    { at: 1260, zoom: 1.22, cx: 1250, cy: 500 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f2027" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          {/* Phông non nước đảo karst Hạ Long và thuyền độc mộc */}
          <Riverbank variant="coast" time="ngay" seed={91} hasDugoutBoat />

          {/* Sóng nước lăn tăn chuyển động */}
          {Array.from({ length: 14 }).map((_, i) => (
            <path
              key={i}
              d={`M ${120 + i * 125 + Math.sin(f * 0.09 + i) * 35} ${780 + (i % 3) * 45} q 25 -8 50 0`}
              stroke="#ffffff"
              strokeWidth={3}
              fill="none"
              opacity={0.6 + 0.3 * Math.sin(f * 0.12 + i)}
            />
          ))}

          {/* Người tiền sử Hạ Long chèo thuyền độc mộc lướt trên vịnh */}
          <g transform={`translate(${boatProgress} ${750 + Math.sin(f * 0.15) * 6})`}>
            {/* Thuyền độc mộc khoét từ thân gỗ lớn */}
            <path d="M -140 0 C -100 45 100 45 150 0 C 130 -10 -120 -10 -140 0 Z" fill="#78350f" stroke={INK} strokeWidth={4} />
            {/* Mái chèo nhấp nhô theo nhịp chèo */}
            <line
              x1={-10}
              y1={-30}
              x2={25 + Math.sin(f * 0.25) * 35}
              y2={55 + Math.cos(f * 0.25) * 15}
              stroke="#451a03"
              strokeWidth={6}
              strokeLinecap="round"
            />
            {/* Người chèo thuyền */}
            <Puppet
              costume="tienSuNam"
              pose="ngoi"
              scale={0.34}
              x={-30}
              y={-10}
              flip={false}
            />
          </g>

          {/* Cue 1: CloseUpObject rìu bôn có vai mài nhẵn thín Hạ Long */}
          {f >= sec(c1.from + 2) && f < sec(c2.from) && (
            <g>
              <rect x={600} y={240} width={720} height={540} rx={22} fill="#ffffff" stroke={INK} strokeWidth={6} opacity={0.96} filter="drop-shadow(0 20px 40px rgba(0,0,0,0.4))" />
              <text x={960} y={310} fontSize={28} fontFamily={font("title")} fontWeight={900} fill="#0284c7" textAnchor="middle">
                RÌU BÔN CÓ VAI HẠ LONG
              </text>
              <text x={960} y={350} fontSize={16} fontFamily={font("body")} fill="#475569" fontWeight={700} textAnchor="middle">
                Mài nhẵn toàn thân, có vai tra cán gỗ đẽo thuyền độc mộc
              </text>
              <CloseUpObject f={f} from={sec(c1.from + 2)} size={480}>
                <g transform="translate(500 500)">
                  <StoneTool variant="mai" scale={0.8} />
                </g>
              </CloseUpObject>
            </g>
          )}

          {/* Cue 2: CloseUpObject bát gốm xốp Hạ Long hoa văn chữ S và sóng biển */}
          {f >= sec(c2.from) && (
            <g transform="translate(1360 460)">
              <rect x={-250} y={-160} width={500} height={340} rx={18} fill="#ffffff" stroke={INK} strokeWidth={5} opacity={0.96} />
              <text x={0} y={-110} fontSize={20} fontFamily={font("title")} fontWeight={800} fill="#0d9488" textAnchor="middle">
                GỐM XỐP BIỂN HẠ LONG
              </text>
              <text x={0} y={-85} fontSize={14} fontFamily={font("body")} fill="#475569" fontWeight={700} textAnchor="middle">
                Gốm xốp nhẹ nổi trên thuyền, khắc vạch hoa văn chữ S uốn lượn
              </text>
              <g transform="translate(0 30)">
                <Pottery variant="co-hoa-van" scale={0.65} />
              </g>
            </g>
          )}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

