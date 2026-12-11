// Cảnh 5: Quét sạch giặc Ân — Roi sắt gãy, nhổ tre đằng ngà quật tan quân xâm lược
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { camKeys, camTransform, ip, shakes } from "../../../kit/core/anim";
import { Sky, Karst, Hills, Ground, Tree } from "../../../kit/scenery/landscape";
import { Flames, Smoke, SpeedLines, Particles } from "../../../kit/effects/effects";
import { Puppet } from "../../../kit/characters/puppet/Puppet";
import { POSES, runPose } from "../../../kit/characters/puppet/poses";
import { Horse } from "../../../kit/characters/animals/Horse";
import { CaptionBox, Tag } from "../../../kit/dialogue/dialogue";
import { Flag } from "../../../kit/props/props";
import { INK } from "../../../kit/core/palettes";
import { G, cueAt, sec } from "../timeline";
import { GIONG, GIAC_TUONG, GIAC_LINH } from "../costumes";

const GROUND = 890;

export const DanhGiacScene: React.FC = () => {
  const f = useCurrentFrame();

  const tC1 = cueAt("danh-giac", 1, -0.3); // Roi sắt gãy & nhổ tre
  const tBamboo = tC1 + sec(1.8); // Bắt đầu quật tre
  const tC2 = cueAt("danh-giac", 2, -0.3); // Giặc tan tác xin hàng

  // Rung lắc dữ dội lúc xông trận, roi gãy và quật tre
  const rung = shakes(f, [sec(1.5), tC1, tBamboo, tC2], 26, 20);

  // 3 khung hình điện ảnh (K5.1 Múa roi sắt -> K5.2 Nhổ tre đằng ngà -> K5.3 Đại thắng)
  const cam = {
    ...camKeys(f, [
      { at: 0, zoom: 1.1, cx: 800, cy: 580 }, // K5.1 Xông thẳng vào doanh trại giặc
      { at: tC1, zoom: 1.25, cx: 960, cy: 600 }, // K5.2 Cận cảnh đặc tả roi gãy, nhổ tre
      { at: tC2, zoom: 1.05, cx: 960, cy: 540 }, // K5.3 Toàn cảnh đại thắng giặc tan
    ]),
    cx: 960 + rung.x,
    cy: 540 + rung.y,
  };

  // Vị trí phi của ngựa sắt
  const horseX = f < tC2 ? 550 + Math.sin(f / 6) * 40 : 650;

  // Giặc bỏ chạy sang phải
  const enemyRunPhase = f * 0.25;

  return (
    <AbsoluteFill style={{ background: G.palette.bg }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={camTransform(cam)}>
          <Sky top="#450a0a" bottom="#b91c1c" horizon={GROUND} />
          <Karst base={GROUND} far="#1c1917" mid="#292524" seed="dg-karst" />
          <Hills base={GROUND - 90} color="#1c1917" seed="dg-far" />
          <Ground y={GROUND} color="#44403c" />

          {/* Doanh trại giặc bốc cháy */}
          <Smoke x={900} y={GROUND - 120} size={130} />
          <Smoke x={1350} y={GROUND - 140} size={150} />
          <Flames x={1100} y={GROUND - 80} size={160} />
          <Flames x={1450} y={GROUND - 60} size={130} />

          {/* Bụi tre đằng ngà ven đường (bị nhổ gốc ở K5.2) */}
          {f < tBamboo && <Tree kind="bamboo" x={1020} y={GROUND} s={1.2} />}
          {f >= tBamboo && (
            <g transform="translate(1020 890)">
              {/* Gốc tre bị bật rễ */}
              <ellipse cx={0} cy={0} rx={45} ry={15} fill="#78350f" stroke={INK} strokeWidth={4} />
              <path d="M -30 0 L -15 -25 M 0 0 L 10 -30 M 25 0 L 35 -20" stroke="#b45309" strokeWidth={5} />
            </g>
          )}

          {/* Cờ giặc Ân đổ gãy */}
          <g transform="translate(1250 870) rotate(55)">
            <Flag x={0} y={-80} w={85} h={55} color="#0f172a" text="ÂN" />
          </g>

          {/* Quân giặc Ân hỗn loạn */}
          {f < tC2 ? (
            <g>
              {/* Lính giặc ngã nhào */}
              <g transform="translate(1180 880) rotate(40)">
                <Puppet costume={GIAC_LINH} pose={POSES.nga} scale={0.48} face="Awe" x={0} y={0} />
              </g>
              {/* Lính giặc cắm đầu bỏ chạy */}
              <Puppet
                costume={GIAC_LINH}
                pose={runPose(enemyRunPhase)}
                scale={0.48}
                face="Awe"
                x={1450 + Math.min(300, (f - tC1) * 6)}
                y={GROUND}
                flip={false}
              />
              {/* Tướng giặc khiếp sợ */}
              <Puppet
                costume={GIAC_TUONG}
                pose={POSES.soHai}
                hold="sword"
                scale={0.52}
                face="Awe"
                x={1300}
                y={GROUND}
                flip={true}
              />
            </g>
          ) : (
            // Đại thắng: Quân giặc quỳ lạy xin hàng (K5.3)
            <g>
              <Puppet costume={GIAC_TUONG} pose={POSES.quy} scale={0.5} face="Awe" x={1220} y={GROUND} flip={true} />
              <Puppet costume={GIAC_LINH} pose={POSES.cuiChao} scale={0.46} face="Awe" x={1380} y={GROUND} flip={true} />
              <Puppet costume={GIAC_LINH} pose={POSES.quy} scale={0.45} face="Awe" x={1520} y={GROUND} flip={true} />
            </g>
          )}

          {/* THÁNH GIÓNG CƯỠI NGỰA SẮT XÔNG TRẬN */}
          {f < tC1 ? (
            // K5.1: Múa roi sắt quét giặc
            <Horse
              x={horseX}
              y={GROUND}
              scale={0.52}
              variant="iron"
              gait="gallop"
              fire={1}
              rider={{
                costume: GIONG,
                pose: "cuoiNguaVungKiem",
                hold: "staff",
                itemAngle: -25,
              }}
            />
          ) : f < tBamboo ? (
            // Roi sắt gãy đôi!
            <g>
              <Horse
                x={horseX}
                y={GROUND}
                scale={0.52}
                variant="iron"
                gait="gallop"
                fire={1}
                rider={{
                  costume: GIONG,
                  pose: "cuoiNgua",
                }}
              />
              {/* Roi sắt gãy văng trong không trung */}
              <g transform={`translate(${horseX + 220} ${GROUND - 220}) rotate(${(f - tC1) * 18})`}>
                <line x1={-30} y1={0} x2={10} y2={-20} stroke="#cbd5e1" strokeWidth={10} strokeLinecap="round" />
                <line x1={15} y1={-15} x2={50} y2={30} stroke="#cbd5e1" strokeWidth={10} strokeLinecap="round" />
                <Particles kind="sparkle" count={12} color="#f59e0b" />
              </g>
            </g>
          ) : f < tC2 ? (
            // K5.2: Nhổ cả bụi tre đằng ngà quật túi bụi quân thù (hold="bamboo")
            <Horse
              x={horseX + 60}
              y={GROUND}
              scale={0.52}
              variant="iron"
              gait="gallop"
              fire={1}
              rider={{
                costume: GIONG,
                pose: "cuoiNguaVungKiem",
                hold: "bamboo",
                itemAngle: -15,
              }}
            />
          ) : (
            // K5.3: Thắng trận oai hùng — Ngựa sắt hí vang dựng vó
            <Horse
              x={650}
              y={GROUND}
              scale={0.52}
              variant="iron"
              gait="rear"
              fire={0.8}
              rider={{
                costume: GIONG,
                pose: "reoHo",
                hold: "bamboo",
              }}
            />
          )}

          {/* Vệt tốc độ chiến trận */}
          {f < tC2 && <SpeedLines count={18} />}
          <Particles kind="ember" count={20} color="#fca5a5" />
        </g>
      </svg>

      {/* Thẻ báo động roi gãy nhổ tre */}
      {f >= tC1 && f < tBamboo + sec(2.5) && (
        <Tag
          from={tC1}
          to={tBamboo + sec(2.5)}
          x={960}
          y={240}
          text="ROI SẮT GÃY — NHỔ TRE ĐẰNG NGÀ QUẬT GIẶC"
          bg="#b91c1c"
          color="#fef08a"
        />
      )}

      {/* Chú thích dẫn truyện */}
      <CaptionBox
        from={cueAt("danh-giac", 0, -0.2)}
        to={cueAt("danh-giac", 1, -0.5)}
        text="Thúc ngựa sắt xông vào đồn giặc, quét sạch lũ xâm lăng"
        fontName={G.fonts.title}
        y={140}
      />
      <CaptionBox
        from={cueAt("danh-giac", 1, 0.2)}
        to={cueAt("danh-giac", 2, -0.5)}
        text="Roi sắt gãy đôi — Nhổ tre đằng ngà tiếp tục quật tan quân thù"
        fontName={G.fonts.title}
        y={140}
      />
      <CaptionBox
        from={cueAt("danh-giac", 2, 0.2)}
        to={cueAt("danh-giac", 2, 5.5)}
        text="Giặc Ân tháo chạy tan tác — Non sông hoàn toàn sạch bóng quân thù"
        fontName={G.fonts.title}
        y={140}
      />
    </AbsoluteFill>
  );
};
