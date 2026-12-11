// CHƯƠNG 1: BÌNH MINH SƠ KỲ ĐÁ CŨ
// Cảnh 3: roctung-ankhe (Rừng thung lũng An Khê, ghè đẽo rìu tay 800.000 năm, CloseUpObject)
// Cảnh 4: tham-khuyen (Hang Thẩm Khuyên Lạng Sơn, lửa sưởi, răng hóa thạch Homo erectus, Núi Đọ)
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { camKeys, camTransform, ip, shake, easeOut } from "../../../kit/core/anim";
import { Riverbank, Cave } from "../../../kit/scenery/prehistoric";
import { StoneTool } from "../../../kit/props/prehistoric";
import { Actor } from "../../../kit/characters/puppet/Actor";
import { CloseUpObject } from "../../../kit/scenes/CloseUp";
import { ImpactFlash } from "../../../kit/effects/transform";
import { Particles } from "../../../kit/effects/effects";
import { DiChiMap } from "../../../kit/maps/di-chi";
import { font } from "../../../kit/core/fonts";
import { INK } from "../../../kit/core/palettes";
import { getScene, sec } from "../timeline";

export const RocTungAnKheScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("roctung-ankhe");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // Các mốc frame ghè đá
  const HIT_1 = sec(c1.from + 2.0);
  const HIT_2 = sec(c1.from + 4.2);
  const HIT_3 = sec(c1.from + 6.5);
  const sh = shake(f, HIT_2, 12, 16);

  // Máy quay lia từ suối sang người vượn ghè đá và zoom vào đặc tả
  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 960, cy: 540 },
    { at: sec(c1.from), zoom: 1.15, cx: 800, cy: 680 },
    { at: sec(c2.from), zoom: 1.05, cx: 960, cy: 540 },
    { at: 1200, zoom: 1.1, cx: 960, cy: 520 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#1c1917" }}>
      <svg width={1920} height={1080}>
        <g transform={`translate(${sh.x} ${sh.y})`}>
          <g transform={camTransform(cam)}>
            {/* Phông nền: Thung lũng sông Ba - suối Rộc Tưng An Khê */}
            <Riverbank variant="river" time="ngay" seed={15} hasDugoutBoat={false} />

            {/* Tảng đá bazan lớn làm đe kê bên suối */}
            <ellipse cx={800} cy={920} rx={95} ry={35} fill="#475569" stroke={INK} strokeWidth={5} />

            {/* Người vượn đứng thẳng (Homo erectus) đi tới bờ suối rồi ngồi ghè đá */}
            <Actor
              costume="tienSuNam"
              scale={0.46}
              ground={900}
              start={{ x: 300, pose: "dung" }}
              script={[
                { at: 0, do: "walk", to: 660, then: "ngoiBet" },
                { at: sec(c1.from), do: "hold", item: "stoneAxeFlaked" },
                { at: HIT_1, do: "strike", kind: "chemXuong" },
                { at: HIT_2, do: "strike", kind: "chemXuong" },
                { at: HIT_3, do: "strike", kind: "chemXuong" },
                { at: sec(c2.from), do: "pose", pose: "dung" },
                { at: sec(c2.from + 2), do: "pose", pose: "reoHo" },
                { at: sec(c2.from + 5), do: "face", face: "Smile" },
              ]}
            />

            {/* Tia lửa lóe lên khi ghè đá (Khoảnh khắc đắt giá 1) */}
            {[HIT_1, HIT_2, HIT_3].map((hf) => (
              <ImpactFlash
                key={hf}
                f={f}
                at={hf}
                x={780}
                y={890}
                size={70}
                color="#f59e0b"
              />
            ))}

            {/* Cue 1.5: Đặc tả chiếc Rìu tay An Khê 800.000 năm (CloseUpObject) */}
            {f >= sec(c1.from + 4.5) && f < sec(c2.from + 0.5) && (
              <g transform="translate(360 80)">
                <rect x={-220} y={-40} width={440} height={480} rx={18} fill="#ffffff" stroke={INK} strokeWidth={5} opacity={0.96} />
                <text x={0} y={0} fontSize={20} fontFamily={font("title")} fontWeight={800} fill={INK} textAnchor="middle">
                  ĐẶC TẢ RÌU TAY AN KHÊ
                </text>
                <text x={0} y={24} fontSize={14} fontFamily={font("body")} fill="#dc2626" fontWeight={700} textAnchor="middle">
                  800.000 NĂM TRƯỚC (QUARTZITE)
                </text>
                <g transform="translate(0 230)">
                  <StoneTool variant="ghe-deo" scale={0.7} />
                </g>
              </g>
            )}

            {/* Cue 2: Hiện vật bảo vật quốc gia + mảnh thiên thạch tektit */}
            {f >= sec(c2.from) && (
              <g transform="translate(1380 480)">
                <rect x={-240} y={-160} width={480} height={340} rx={16} fill="#ffffff" stroke={INK} strokeWidth={5} opacity={0.95} />
                <text x={0} y={-110} fontSize={22} fontFamily={font("title")} fontWeight={800} fill="#b91c1c" textAnchor="middle">
                  BẢO VẬT QUỐC GIA
                </text>
                {/* Rìu tay */}
                <g transform="translate(-100 50)">
                  <StoneTool variant="ghe-deo" scale={0.5} />
                  <text x={0} y={90} fontSize={13} fontFamily={font("body")} fontWeight={700} fill="#334155" textAnchor="middle">
                    Rìu tay ghè 2 mặt
                  </text>
                </g>
                {/* Thiên thạch Tektit đen bóng */}
                <g transform="translate(100 30)">
                  <ellipse cx={0} cy={0} rx={45} ry={35} fill="#0f172a" stroke={INK} strokeWidth={4} />
                  <path d="M -20 -15 Q 0 -25 20 -10 Q 30 15 10 25 Q -25 20 -20 -15" fill="#1e293b" />
                  <circle cx={-8} cy={-8} r={5} fill="#ffffff" opacity={0.4} />
                  <text x={0} y={70} fontSize={13} fontFamily={font("body")} fontWeight={700} fill="#334155" textAnchor="middle">
                    Thiên thạch tektit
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

export const ThamKhuyenScene: React.FC = () => {
  const f = useCurrentFrame();
  const sc = getScene("tham-khuyen");
  const c0 = sc.cues[0];
  const c1 = sc.cues[1];
  const c2 = sc.cues[2];

  // Chuyển từ cảnh ngoài hang (cue 0) sang trong hang (cue 1) và đặc tả răng cổ (cue 2)
  const isInside = f >= sec(c1.from - 0.5);

  const cam = camKeys(f, [
    { at: 0, zoom: 1.0, cx: 480, cy: 540 },
    { at: sec(c0.from + 4), zoom: 1.08, cx: 850, cy: 550 },
    { at: sec(c1.from), zoom: 1.14, cx: 750, cy: 570 },
    { at: sec(c2.from) - 10, zoom: 1.18, cx: 1100, cy: 540 },
    { at: 1200, zoom: 1.24, cx: 1250, cy: 500 },
  ]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0c0a09" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          {!isInside ? (
            // Cue 0: View ngoài cửa hang Thẩm Khuyên - dãy karst Lạng Sơn
            <g>
              <Cave view="ngoai" time="ngay" seed={77} hasFire={false} />
              {/* Thợ săn tiền sử bước vào cửa hang */}
              <Actor
                costume="tienSuNam"
                scale={0.4}
                ground={860}
                start={{ x: 200, pose: "dung" }}
                script={[
                  { at: 0, do: "walk", to: 1050, then: "dung" },
                  { at: sec(c0.from + 4), do: "pose", pose: "chiTay" },
                ]}
              />
            </g>
          ) : (
            // Cue 1 & 2: Trong lòng hang karst Thẩm Khuyên với đống lửa sưởi ấm
            <g>
              <Cave view="trong" time="dem" seed={88} hasFire />

              {/* Bầy người tiền sử quây quần bên đống lửa trong hang */}
              <Particles kind="firefly" count={45} color="#f59e0b" />
              <Actor
                costume="tienSuNam"
                scale={0.42}
                ground={880}
                start={{ x: 620, pose: "ngoiBet" }}
                script={[
                  { at: 0, do: "pose", pose: "ngoiBet" },
                  { at: sec(c1.from + 2), do: "pose", pose: "suyNghi" },
                  { at: sec(c2.from), do: "pose", pose: "dung" },
                  { at: sec(c2.from + 3), do: "pose", pose: "chiTay" },
                ]}
              />
              <Actor
                costume="tienSuNu"
                scale={0.4}
                ground={880}
                start={{ x: 1250, pose: "ngoi", flip: true }}
                script={[
                  { at: 0, do: "pose", pose: "ngoi" },
                  { at: sec(c1.from + 3), do: "pose", pose: "suyNghi" },
                ]}
              />

              {/* Cue 2: Kính lúp đặc tả răng hóa thạch Homo erectus & Núi Đọ */}
              {f >= sec(c2.from) && (
                <g transform="translate(1320 380)">
                  <rect x={-250} y={-140} width={500} height={320} rx={16} fill="#ffffff" stroke={INK} strokeWidth={5} opacity={0.96} />
                  <text x={0} y={-95} fontSize={20} fontFamily={font("title")} fontWeight={800} fill="#b91c1c" textAnchor="middle">
                    RĂNG NGƯỜI VƯỢN THẨM KHUYÊN
                  </text>
                  <text x={0} y={-70} fontSize={14} fontFamily={font("body")} fill="#64748b" textAnchor="middle">
                    Niên đại 40–50 vạn năm trước (Homo erectus)
                  </text>
                  {/* Chiếc răng hàm hóa thạch */}
                  <g transform="translate(-100 45)">
                    <path
                      d="M -30 -30 C -35 10 -20 45 -15 65 C -10 40 -5 10 0 -15 C 5 10 10 40 15 65 C 20 45 35 10 30 -30 C 20 -40 -20 -40 -30 -30 Z"
                      fill="#e2e8f0"
                      stroke={INK}
                      strokeWidth={4}
                    />
                    <path d="M -20 -28 C 0 -22 20 -28 20 -28" fill="none" stroke="#94a3b8" strokeWidth={3} />
                    <text x={0} y={90} fontSize={13} fontFamily={font("body")} fontWeight={700} fill="#334155" textAnchor="middle">
                      Răng hóa thạch
                    </text>
                  </g>
                  {/* Công cụ đá bazan Núi Đọ */}
                  <g transform="translate(110 35)">
                    <path d="M 0 -45 L 35 30 L -35 30 Z" fill="#334155" stroke={INK} strokeWidth={4} />
                    <text x={0} y={65} fontSize={13} fontFamily={font("body")} fontWeight={700} fill="#334155" textAnchor="middle">
                      Đá bazan Núi Đọ
                    </text>
                  </g>
                </g>
              )}
            </g>
          )}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

