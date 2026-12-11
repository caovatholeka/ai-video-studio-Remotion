// Cảnh 4: Vươn vai thành tráng sĩ — Biến hình kỳ diệu, ngựa sắt hí vang phun lửa xuất trận
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, ip, shakes } from "../../../kit/core/anim";
import { Sky, Hills, Ground, Karst } from "../../../kit/scenery/landscape";
import { Lightning, Aura, Flames, Particles } from "../../../kit/effects/effects";
import { Puppet } from "../../../kit/characters/puppet/Puppet";
import { POSES } from "../../../kit/characters/puppet/poses";
import { Horse } from "../../../kit/characters/animals/Horse";
import { CaptionBox } from "../../../kit/dialogue/dialogue";
import { G, cueAt, sec } from "../timeline";
import { GIONG, SU_GIA } from "../costumes";

const GROUND = 880;

export const TrangSiScene: React.FC = () => {
  const f = useCurrentFrame();

  const tC1 = cueAt("trang-si", 1, -0.4); // Cưỡi ngựa sắt xuất trận
  const tTransform = cueAt("trang-si", 0, 5.2); // Khoảnh khắc vươn vai biến hình
  const tCharge = tC1 + sec(2.5); // Ngựa phi nước đại

  // Rung máy quay lúc sấm chớp biến hình và khi ngựa hí phun lửa
  const rung = shakes(f, [tTransform, tC1, tCharge], 24, 18);

  const cam = {
    ...camKeys(f, [
      { at: 0, zoom: 1.05, cx: 880, cy: 560 }, // K4.1 Sứ giả mang ngựa tới
      { at: tTransform, zoom: 1.25, cx: 1050, cy: 540 }, // Cận cảnh biến hình thành tráng sĩ
      { at: tC1, zoom: 1.15, cx: 960, cy: 580 }, // Ngựa sắt hí vang dựng vó
      { at: tCharge, zoom: 1.05, cx: 1200, cy: 580 }, // Phi nước đại xuất trận
    ]),
    cx: 960 + rung.x,
    cy: 540 + rung.y,
  };

  const isTransformed = f >= tTransform;
  const isMounted = f >= tC1 + sec(1.0);

  // Vị trí phi của ngựa sắt ở K4.2
  const horseX = f < tCharge ? 750 : 750 + (f - tCharge) * 22;

  return (
    <AbsoluteFill style={{ background: G.palette.bg }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={camTransform(cam)}>
          <Sky top="#0f172a" bottom="#431407" horizon={GROUND} />
          <Karst base={GROUND} far="#1e293b" mid="#334155" seed="ts-karst" />
          <Hills base={GROUND - 100} color="#1e293b" seed="ts-far" />
          <Ground y={GROUND} color="#292524" />

          {/* Sấm sét rạch trời lúc biến hình (K4.1) */}
          {f >= tTransform - 6 && f <= tTransform + 20 && (
            <g>
              <Lightning at={[tTransform, tTransform + 10]} x={1050} color="#fbbf24" />
              <Aura x={1050} y={GROUND - 280} r={260} color="#fbbf24" />
            </g>
          )}

          {/* Sứ giả mang ngựa tới (trước khi xuất trận) */}
          {!isMounted && (
            <Puppet
              costume={SU_GIA}
              pose={POSES.quy}
              x={480}
              y={GROUND}
              scale={0.5}
              face="Awe"
            />
          )}

          {/* Gióng trước khi lên ngựa (K4.1 & đầu K4.2) */}
          {!isMounted && (
            <g>
              {!isTransformed ? (
                // Cậu bé vươn vai
                <Puppet
                  costume="vnNongDan"
                  pose={POSES.reoHo}
                  age={0.8}
                  x={1050}
                  y={GROUND}
                  scale={0.54}
                  flip={true}
                  face="Driven"
                />
              ) : (
                // Tráng sĩ Gióng vĩ đại uy nghi lẫm liệt
                <Puppet
                  costume={GIONG}
                  pose={POSES.giuongKiem}
                  hold="staff"
                  itemAngle={-15}
                  x={1050}
                  y={GROUND}
                  scale={0.62}
                  flip={true}
                  face="Driven"
                />
              )}
            </g>
          )}

          {/* Ngựa sắt: Dựng vó hí vang rồi chở Tráng sĩ Gióng phi nước đại (K4.2) */}
          {!isMounted ? (
            <Horse
              x={750}
              y={GROUND}
              scale={0.5}
              variant="iron"
              gait={f >= tC1 ? "rear" : "stand"}
              fire={f >= tC1 ? 0.7 : 0}
            />
          ) : (
            // Gióng cưỡi ngựa sắt phun lửa xông trận
            <Horse
              x={horseX}
              y={GROUND}
              scale={0.5}
              variant="iron"
              gait="gallop"
              fire={1}
              rider={{
                costume: GIONG,
                pose: "cuoiNguaVungKiem",
                hold: "staff",
                itemAngle: -20,
              }}
            />
          )}

          {/* Ngọn lửa bừng cháy của ngựa sắt khi xuất trận */}
          {f >= tC1 && <Flames x={horseX + 180} y={GROUND - 160} size={120} />}

          <Particles kind="sparkle" count={25} color="#f59e0b" />
        </g>
      </svg>

      {/* Chú thích dẫn truyện */}
      <CaptionBox
        from={cueAt("trang-si", 0, -0.2)}
        to={cueAt("trang-si", 1, -0.5)}
        text="Giặc đến chân núi Trâu Sơn — Gióng vươn vai thành tráng sĩ"
        fontName={G.fonts.title}
        y={140}
      />
      <CaptionBox
        from={cueAt("trang-si", 1, 0.2)}
        to={cueAt("trang-si", 1, 6.5)}
        text="Cưỡi ngựa sắt phun lửa, xông thẳng ra tiền tuyến dẹp giặc"
        fontName={G.fonts.title}
        y={140}
      />
    </AbsoluteFill>
  );
};
