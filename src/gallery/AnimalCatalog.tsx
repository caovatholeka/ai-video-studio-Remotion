// Catalog con vật + tuổi nhân vật + hành động đặc biệt (B-001..B-003 trong kit-backlog.md).
// Frame 0: dáng ngựa; frame 1: tuổi & lớn dần, cưỡi ngựa sắt, nhổ tre, bay. Demo chuyển động: "Demo-HorseRide".
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Horse, horseTravel } from "../kit/characters/animals/Horse";
import { Puppet } from "../kit/characters/puppet/Puppet";
import { COSTUMES, CostumeDef } from "../kit/characters/bust/costumes";
import { MotionTrail } from "../kit/effects/trail";
import { Clouds, Hills, Sky } from "../kit/scenery/landscape";
import { font } from "../kit/core/fonts";
import { ip } from "../kit/core/anim";

// Thánh Gióng mẫu: thiếu niên không râu, giáp sắt xám — dấu hiệu nhận diện khác Ngô Quyền.
export const GIONG: CostumeDef = {
  ...(COSTUMES.vnTuong as CostumeDef),
  label: "Tráng sĩ giáp sắt",
  torso: "#4f5862",
  cape: "#9b1d20",
  armor: { fill: "#8d96a0", trim: "#dfe4e8" },
  pauldrons: { fill: "#a7b1bb", trim: "#5f6873" },
  emblems: [{ kind: "mirror", fill: "#c9cfd4" }],
  headgear: "helmetDome",
  headgearColor: "#8d96a0",
  headgearAccent: "#9b1d20",
  hair: "Short",
  facialHair: "None",
  face: "Driven",
};

const Label: React.FC<{ x: number; y: number; t: string }> = ({ x, y, t }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={font("body")} fontWeight={800} fontSize={26} fill="#2b2b2b">
    {t}
  </text>
);

export const ANIMAL_PAGES = 2;
export const AnimalCatalog: React.FC = () => {
  const page = useCurrentFrame() % ANIMAL_PAGES;
  return (
    <AbsoluteFill style={{ background: "#efe6d2" }}>
      <svg width={1920} height={1080}>
        {page === 0 ? (
          <>
            {(["stand", "walk", "gallop", "rear"] as const).map((g, i) => (
              <g key={g}>
                <line x1={60 + i * 470} x2={440 + i * 470} y1={470} y2={470} stroke="#cbb994" strokeWidth={4} />
                <Horse x={250 + i * 470} y={470} scale={0.38} gait={g} phase={1.1} />
                <Label x={250 + i * 470} y={510} t={`gait="${g}"`} />
              </g>
            ))}
            {(["brown", "white", "black", "iron"] as const).map((v, i) => (
              <g key={v}>
                <line x1={60 + i * 470} x2={440 + i * 470} y1={1000} y2={1000} stroke="#cbb994" strokeWidth={4} />
                <Horse x={250 + i * 470} y={1000} scale={0.38} gait="gallop" phase={0.4 + i} variant={v} fire={v === "iron" ? 1 : 0} />
                <Label x={250 + i * 470} y={1040} t={`variant="${v}"${v === "iron" ? " fire={1}" : ""}`} />
              </g>
            ))}
          </>
        ) : (
          <>
            {[0, 0.25, 0.5, 0.75, 1].map((a, i) => (
              <g key={a}>
                <Puppet costume={a < 0.6 ? "hocSinh" : GIONG} pose="dung" age={a} x={90 + i * 160} y={480} scale={0.36} face={a < 0.3 ? "Calm" : "Driven"} />
                <Label x={90 + i * 160} y={520} t={`age=${a}`} />
              </g>
            ))}
            <Label x={410} y={60} t='age: "baby" | "child" | 0..1 (lớn dần)' />
            <line x1={900} x2={1880} y1={480} y2={480} stroke="#cbb994" strokeWidth={4} />
            <Horse x={1300} y={480} scale={0.4} gait="gallop" phase={1.6} variant="iron" fire={1} rider={{ costume: GIONG, pose: "cuoiNguaVungKiem", hold: "staff", itemAngle: 0 }} />
            <Label x={1300} y={520} t='Horse variant="iron" fire rider={{ pose: "cuoiNguaVungKiem" }}' />
            <line x1={60} x2={800} y1={1000} y2={1000} stroke="#cbb994" strokeWidth={4} />
            <Puppet costume={GIONG} pose="giuongKiem" hold="bamboo" itemAngle={-10} x={420} y={1000} scale={0.4} />
            <Label x={420} y={1040} t='hold="bamboo" (nhổ tre)' />
            {/* Ảnh tĩnh: vẽ tay hình dạng vệt (MotionTrail thật cần nhiều frame — xem Demo-HorseRide) */}
            {Array.from({ length: 18 }, (_, i) => [1100 + i * 32, 1000 - i * 36] as [number, number]).map(([x, y], i, arr) =>
              i ? <line key={i} x1={x} y1={y} x2={arr[i - 1][0]} y2={arr[i - 1][1]} stroke="#ffe28a" strokeWidth={60 * (i / 18)} strokeLinecap="round" opacity={(i / 18) * 0.8} /> : null,
            )}
            <Horse x={1700} y={420} scale={0.32} gait="gallop" phase={2} variant="iron" rider={{ costume: GIONG, pose: "cuoiNgua" }} />
            <Label x={1500} y={1040} t="MotionTrail (vệt bay về trời)" />
          </>
        )}
      </svg>
    </AbsoluteFill>
  );
};

// Demo chuyển động: Gióng cưỡi ngựa sắt phi qua (vó không trượt), rồi bay về trời kèm vệt sáng; cậu bé lớn vụt.
export const HorseRideDemo: React.FC = () => {
  const f = useCurrentFrame();
  const S = 0.42;
  // Phi 0–50 (vó không trượt, ~26px/frame), rồi cất cánh bay chéo lên trời chậm lại để thấy vệt sáng.
  const T = 50;
  const runX = (k: number) => -300 + horseTravel(Math.min(k, T)) * S;
  const fly = (k: number): [number, number] => (k <= T ? [runX(k), 900] : [runX(T) + (k - T) * 5, 900 - (k - T) * 6 - Math.pow(k - T, 1.4) * 0.35]);
  const [hx, hy] = fly(f);
  const grow = ip(f, [150, 200], [0.25, 1]);
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080}>
        <Sky preset="day" horizon={900} />
        <Clouds y={180} />
        <Hills base={880} color="#9ed98c" seed="hr" />
        <rect x={-100} y={900} width={2200} height={300} fill="#7cc07a" />
        <MotionTrail path={(k) => { const [x, y] = fly(k); return [x + 60, y - 420 * S]; }} from={T - 10} length={22} sparkles width={70} />
        <g transform={f > T ? `rotate(${-ip(f, [T, T + 30], [0, 18])} ${hx} ${hy})` : undefined}>
          <Horse x={hx} y={hy} scale={S} gait="gallop" variant="iron" fire={ip(f, [10, 30], [0, 1])} rider={{ costume: GIONG, pose: f > T ? "cuoiNguaVungKiem" : "cuoiNgua", hold: "staff" }} />
        </g>
        <Puppet costume={grow > 0.6 ? GIONG : "hocSinh"} pose={grow > 0.6 ? "reoHo" : "dung"} age={grow} x={300} y={1040} scale={0.5} />
      </svg>
    </AbsoluteFill>
  );
};
