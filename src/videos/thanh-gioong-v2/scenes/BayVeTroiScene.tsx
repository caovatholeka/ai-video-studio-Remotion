// Cảnh 6: Bay về trời — Lên đỉnh Sóc Sơn, cởi giáp sắt, cưỡi ngựa bay về cõi bất tử
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, ip } from "../../../kit/core/anim";
import { Sky, Clouds, Peaks, Sun } from "../../../kit/scenery/landscape";
import { LightRays, Particles } from "../../../kit/effects/effects";
import { MotionTrail } from "../../../kit/effects/trail";
import { Horse } from "../../../kit/characters/animals/Horse";
import { Stamp, CaptionBox } from "../../../kit/dialogue/dialogue";
import { INK } from "../../../kit/core/palettes";
import { G, cueAt, sec } from "../timeline";
import { GIONG } from "../costumes";

const GROUND = 860;

export const BayVeTroiScene: React.FC = () => {
  const f = useCurrentFrame();

  const tFly = cueAt("bay-ve-troi", 1, -0.2); // Cởi giáp bay lên trời
  const tTitle = cueAt("bay-ve-troi", 2, 0.4); // Vua phong hiệu Phù Đổng Thiên Vương

  // 3 khung hình điện ảnh (K6.1 Đỉnh núi Sóc Sơn -> K6.2 Bay về trời -> K6.3 Phong thần)
  const cam = camKeys(f, [
    { at: 0, zoom: 1.05, cx: 800, cy: 560 }, // K6.1 Tráng sĩ phi lên đỉnh núi non hùng vĩ
    { at: tFly, zoom: 1.15, cx: 1050, cy: 460 }, // K6.2 Bay chéo lên trời cao mây xanh
    { at: tTitle, zoom: 1.1, cx: 960, cy: 480 }, // K6.3 Khắc dấu son Phù Đổng Thiên Vương
  ]);

  // Quỹ đạo bay của người và ngựa sắt: từ đỉnh núi phi thẳng lên chín tầng mây
  const flyPath = (k: number): [number, number] => {
    if (k < tFly) return [700, 780];
    const dt = k - tFly;
    const x = 700 + dt * 11;
    const y = 780 - dt * 8 - Math.pow(dt, 1.25) * 0.4;
    return [x, y];
  };

  const [hx, hy] = flyPath(f);
  const isFlying = f >= tFly;
  const flyScale = isFlying ? ip(f, [tFly, tFly + sec(7)], [0.46, 0.28]) : 0.46;
  const flyOpacity = isFlying ? ip(f, [tFly + sec(5.5), tFly + sec(7)], [1, 0]) : 1;
  const flyAngle = isFlying ? -ip(f, [tFly, tFly + 30], [0, 18]) : 0;

  return (
    <AbsoluteFill style={{ background: G.palette.bg }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={camTransform(cam)}>
          <Sky top="#38bdf8" bottom="#fef08a" horizon={GROUND} />
          <Sun x={1550} y={220} r={80} color="#fef08a" />
          <LightRays x={1550} y={220} count={20} color="#fffbeb" opacity={0.3} />
          <Clouds y={160} />
          <Peaks base={GROUND} color="#0f766e" seed="bvt-peaks" />
          <Clouds y={380} />

          {/* Đỉnh núi Sóc Sơn — Phiến đá lớn nơi tráng sĩ cởi bỏ áo giáp sắt */}
          <g transform="translate(680 820)">
            {/* Tảng đá lớn uy nghiêm */}
            <path
              d="M -160 50 C -150 -30 -60 -70 20 -70 C 100 -70 170 -20 180 50 Z"
              fill="#475569"
              stroke={INK}
              strokeWidth={6}
            />
            {/* Áo giáp sắt và mũ hộ đầu để lại trên phiến đá */}
            {isFlying && (
              <g transform="translate(20 -70) scale(0.75)">
                {/* Mũ sắt */}
                <ellipse cx={0} cy={-40} rx={22} ry={18} fill="#8d96a0" stroke={INK} strokeWidth={4} />
                <path d="M 0 -58 L 0 -68" stroke="#9b1d20" strokeWidth={4} />
                {/* Giáp sắt */}
                <path d="M -30 -20 L 30 -20 L 24 35 L -24 35 Z" fill="#8d96a0" stroke={INK} strokeWidth={5} />
                <circle cx={0} cy={6} r={12} fill="#c9cfd4" stroke={INK} strokeWidth={3} />
                {/* Áo choàng đỏ gấp gọn */}
                <path d="M -45 10 C -40 35 -10 38 -15 20 Z" fill="#9b1d20" stroke={INK} strokeWidth={4} />
              </g>
            )}
          </g>

          {/* Vệt hào quang rực rỡ khi bay về trời (MotionTrail) */}
          <MotionTrail
            path={(k) => {
              const [x, y] = flyPath(k);
              return [x + 50, y - 120];
            }}
            from={tFly}
            length={26}
            sparkles
            width={72}
            color="#fde047"
            opacity={0.85}
          />

          {/* NGƯỜI VÀ NGỰA SẮT BAY VỀ CÕI BẤT TỬ */}
          <g opacity={flyOpacity} transform={`rotate(${flyAngle} ${hx} ${hy})`}>
            <Horse
              x={hx}
              y={hy}
              scale={flyScale}
              variant="iron"
              gait="gallop"
              fire={isFlying ? 0.9 : 0.4}
              rider={{
                costume: GIONG,
                pose: isFlying ? "cuoiNgua" : "cuoiNguaVungKiem",
              }}
            />
          </g>

          {/* Bụi tiên và hào quang lung linh */}
          <Particles kind="sparkle" count={30} color="#fef08a" />
        </g>
      </svg>

      {/* Dấu son uy nghiêm: PHÙ ĐỔNG THIÊN VƯƠNG (K6.3) */}
      <Stamp
        at={tTitle}
        text="PHÙ ĐỔNG THIÊN VƯƠNG"
        sub="Dực Thánh Tối Linh Thần Vương"
        x={960}
        y={480}
        color="#b91c1c"
        rotate={-6}
      />

      {/* Chú thích dẫn chuyện */}
      <CaptionBox
        from={cueAt("bay-ve-troi", 0, -0.2)}
        to={cueAt("bay-ve-troi", 1, -0.5)}
        text="Không màng bổng lộc, một mình một ngựa phi lên đỉnh Sóc Sơn"
        fontName={G.fonts.title}
        y={140}
      />
      <CaptionBox
        from={cueAt("bay-ve-troi", 1, 0.2)}
        to={cueAt("bay-ve-troi", 2, -0.5)}
        text="Cởi giáp sắt để lại đỉnh non, cả người lẫn ngựa bay về cõi bất tử"
        fontName={G.fonts.title}
        y={140}
      />
    </AbsoluteFill>
  );
};
