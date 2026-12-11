// Demo 4 thành phần đạo diễn dùng chung (kit-backlog B-009, B-010, B-013, B-014). Composition "Demo-Directing", 480 frame:
//   0–119   camFollow: rượt đuổi, máy quay bám người chạy (không bao giờ khung trống)
//   120–239 actionBeat + reaction + ImpactFlash: lấy đà → ra đòn → bị văng; người đứng xem giật mình
//   240–359 Transform: trẻ em → hiệp sĩ (flash), người → tượng đá (smoke)
//   360–479 shotCam (đẩy máy từ toàn vào cận) → CloseUp iris + CloseUpFace → CloseUpObject (đặc tả vật)
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Puppet } from "../kit/characters/puppet/Puppet";
import { runPose, runTravel } from "../kit/characters/puppet/poses";
import { actionBeat, reaction } from "../kit/characters/puppet/action";
import { COSTUMES, CostumeDef } from "../kit/characters/bust/costumes";
import { Transform, ImpactFlash } from "../kit/effects/transform";
import { CloseUp, CloseUpFace, CloseUpObject } from "../kit/scenes/CloseUp";
import { camFollow, camMix, camTransform, easeInOut, ip, parallaxCam, shake, shotCam, toScreen } from "../kit/core/anim";
import { CitySkyline } from "../kit/scenery/buildings";
import { Room, Table } from "../kit/scenery/interior";
import { Ground, Hills, Sky, Stars } from "../kit/scenery/landscape";
import { font } from "../kit/core/fonts";
import { INK } from "../kit/core/palettes";

const G = 860; // mặt đất
const S = 0.42;

const Tag: React.FC<{ t: string; sub: string }> = ({ t, sub }) => (
  <div style={{ position: "absolute", left: 40, top: 32, background: "#fffbe9", border: `5px solid ${INK}`, borderRadius: 14, padding: "10px 20px", fontFamily: font("body") }}>
    <div style={{ fontSize: 34, fontWeight: 900 }}>{t}</div>
    <div style={{ fontSize: 22 }}>{sub}</div>
  </div>
);

const STONE: CostumeDef = { ...(COSTUMES.vanPhong as CostumeDef), torso: "#8f8f8a", collar: { style: "suit", inner: "#a9a9a3", tie: "#7a7a75" }, skin: "#b9b9b2", face: "Calm" };

// ── A. Rượt đuổi + camFollow ──
const Chase: React.FC<{ f: number }> = ({ f }) => {
  const thief = (k: number): [number, number] => [300 + runTravel(Math.max(0, k), 0.3) * S, G];
  const cop = (k: number): [number, number] => [thief(k)[0] - 380, G];
  const cam = camFollow(f, (k) => [thief(k)[0] - 180, G], { lockY: 560, lead: 10, smooth: 8 });
  const far = parallaxCam(cam, 0.35);
  const posts = Array.from({ length: 24 }, (_, i) => i * 420);
  return (
    <AbsoluteFill style={{ background: "#1b2440" }}>
      <svg width={1920} height={1080}>
        <Sky preset="night" horizon={G} />
        <Stars count={60} maxY={500} />
        <g transform={camTransform(far)}>
          <CitySkyline base={G - 40} night seed="dd" x0={-1500} x1={9000} />
        </g>
        <g transform={camTransform(cam)}>
          <Ground y={G} color="#5b5f6b" x0={-1500} x1={12000} />
          {posts.map((x) => (
            <g key={x} transform={`translate(${x} ${G})`}>
              <rect x={-9} y={-360} width={18} height={360} fill="#2b2f3a" stroke={INK} strokeWidth={6} />
              <circle cx={0} cy={-372} r={26} fill="#ffe08a" stroke={INK} strokeWidth={6} />
            </g>
          ))}
          <Puppet costume="haiTac" pose={runPose(f * 0.3)} x={thief(f)[0]} y={G} scale={S} face="ConcernedFear" />
          <Puppet costume="canhSat" pose={runPose(f * 0.3 + 1.3)} x={cop(f)[0]} y={G} scale={S} face="Driven" />
        </g>
      </svg>
      <Tag t="camFollow" sub="máy quay bám chủ thể — người chạy luôn trong khung" />
    </AbsoluteFill>
  );
};

// ── B. Ra đòn + phản ứng ──
const Fight: React.FC<{ f: number }> = ({ f }) => {
  const hit = 34;
  const a = actionBeat(f, { at: hit, kind: "quetNgang", windup: 16 });
  const r = reaction(f, { at: hit, kind: "vang", dir: 1 });
  const by = reaction(f, { at: hit + 2, kind: "giatMinh", dir: -1, rest: "dung" });
  const hit2 = 92;
  const a2 = actionBeat(f, { at: hit2, kind: "dam" });
  const r2 = reaction(f, { at: hit2, kind: "giatLui", dir: -1 });
  const sh = shake(f, hit, 14, 22);
  const sh2 = shake(f, hit2, 10, 12);
  return (
    <AbsoluteFill style={{ background: "#f3e3c3" }}>
      <svg width={1920} height={1080}>
        <g transform={`translate(${sh.x + sh2.x} ${sh.y + sh2.y})`}>
          <Sky preset="dusk" horizon={G} />
          <Hills base={G} seed="fh" />
          <Ground y={G} color="#c9a46a" />
          <Puppet costume="kiemKhach" pose={a.pose} hold="staff" itemAngle={a.itemAngle} x={480} y={G} scale={S} face="Driven" />
          <Puppet costume="haiTac" pose={r.pose} x={760 + r.dx * S} y={G + r.dy * S} rotate={r.rotate} scale={S} flip face={f >= hit ? "ConcernedFear" : "Contempt"} />
          <ImpactFlash f={f} at={hit} x={765} y={G - 300} size={110} />
          <Puppet costume="hocSinh" pose={by.pose} x={190 + by.dx * S} y={G + by.dy * S} rotate={by.rotate} scale={S * 0.9} face={f >= hit ? "Awe" : "Calm"} />
          {/* đòn 2: đấm → giật lùi */}
          <Puppet costume="canhSat" pose={a2.pose} x={1760} y={G} scale={S * 0.8} flip face="Driven" />
          <Puppet costume="vanPhong" pose={r2.pose} x={1580 + r2.dx * S * 0.8} y={G} rotate={r2.rotate} scale={S * 0.8} face={f >= hit2 ? "ConcernedFear" : "Calm"} />
          <ImpactFlash f={f} at={hit2} x={1655} y={G - 270} size={70} />
        </g>
      </svg>
      <Tag t="actionBeat + reaction" sub="lấy đà → ra đòn → dư âm · bị văng / giật lùi / giật mình · ImpactFlash + rung" />
    </AbsoluteFill>
  );
};

// ── C. Biến đổi ──
const Magic: React.FC<{ f: number }> = ({ f }) => (
  <AbsoluteFill style={{ background: "#e9f1f7" }}>
    <svg width={1920} height={1080}>
      <Sky preset="day" horizon={G} />
      <Hills base={G} seed="mh" />
      <Ground y={G} color="#9cc47a" />
      <Transform f={f} at={40} x={620} y={G} h={430} style="flash"
        from={<Puppet costume="hocSinh" age="child" pose="dung" x={620} y={G} scale={S} />}
        to={<Puppet costume="hiepSi" pose="giuongKiem" hold="sword" x={620} y={G} scale={S * 1.05} face="Driven" />} />
      <Transform f={f} at={72} x={1300} y={G} h={430} style="smoke" seed="st"
        from={<Puppet costume="vanPhong" pose="soHai" x={1300} y={G} scale={S} face="ConcernedFear" />}
        to={<Puppet costume={STONE} pose="soHai" x={1300} y={G} scale={S} face="Blank" hair="Short" idle={false} />} />
      <text x={620} y={G + 90} textAnchor="middle" fontFamily={font("body")} fontWeight={800} fontSize={30}>style="flash"</text>
      <text x={1300} y={G + 90} textAnchor="middle" fontFamily={font("body")} fontWeight={800} fontSize={30}>style="smoke"</text>
    </svg>
    <Tag t="Transform" sub="biến giữa hai hình bất kỳ: flash · spin · grow · smoke" />
  </AbsoluteFill>
);

// ── D. Cận cảnh ──
const Fingerprint = () => (
  <g>
    <rect x={80} y={120} width={840} height={760} rx={30} fill="#f8f1de" stroke={INK} strokeWidth={14} />
    {Array.from({ length: 9 }, (_, i) => (
      <ellipse key={i} cx={500} cy={500} rx={60 + i * 32} ry={90 + i * 34} fill="none" stroke="#6b4f3a" strokeWidth={12} strokeDasharray={i % 2 ? "60 18" : "none"} />
    ))}
  </g>
);
const Close: React.FC<{ f: number }> = ({ f }) => {
  const x = 760;
  const wide = shotCam(x, G, S, "toan");
  const can = shotCam(x, G, S, "can");
  const cam = camMix(wide, can, ip(f, [6, 34], [0, 1], easeInOut));
  const focus = toScreen(cam, x + 30, G - 780 * S);
  const label = f < 40 ? 'shotCam "toan" → "can"' : f < 84 ? "CloseUp iris + CloseUpFace" : "CloseUpObject — đặc tả vật";
  return (
    <AbsoluteFill style={{ background: "#d9cbb0" }}>
      <svg width={1920} height={1080}>
        <g transform={camTransform(cam)}>
          <Room style="modern" floorY={G} night />
          <Table x={1250} y={G} w={420} />
          <Puppet costume="thamTu" pose="suyNghi" x={x} y={G} scale={S} face={f > 30 ? "Awe" : "Suspicious"} />
        </g>
      </svg>
      <CloseUp f={f} from={40} to={84} enter="iris" focus={focus} mood="tense" lines>
        <CloseUpFace costume="thamTu" face="Awe" side="center" />
      </CloseUp>
      <CloseUp f={f} from={84} to={120} enter="cut" mood="cold">
        <CloseUpObject f={f} from={84} size={760}>
          <Fingerprint />
        </CloseUpObject>
      </CloseUp>
      <Tag t="Cận cảnh" sub={label} />
    </AbsoluteFill>
  );
};

export const DirectingDemo: React.FC = () => {
  const f = useCurrentFrame();
  if (f < 120) return <Chase f={f} />;
  if (f < 240) return <Fight f={f - 120} />;
  if (f < 360) return <Magic f={f - 240} />;
  return <Close f={f - 360} />;
};
