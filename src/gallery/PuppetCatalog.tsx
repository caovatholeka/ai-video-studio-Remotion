// Catalog nhân vật toàn thân. Frame 0 = các tư thế; frame 1.. = tủ đồ mặc trên puppet; frame 3 = người que.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Puppet } from "../kit/characters/puppet/Puppet";
import { POSES, PoseName, runPose, runTravel, walkPose, walkTravel } from "../kit/characters/puppet/poses";
import { COSTUMES, COSTUME_IDS, CostumeDef } from "../kit/characters/bust/costumes";
import { font } from "../kit/core/fonts";

export const PUPPET_PAGES = 4;
const POSE_COSTUMES = ["vnTuong", "kiemKhach", "hocSinh", "vnLinh", "nuHiep", "vanPhong", "samurai", "congChua"] as const;
const HOLD: Partial<Record<PoseName, "sword" | "spear">> = { giuongKiem: "sword", chemXuong: "sword", thuThe: "sword" };

const Cell: React.FC<{ label: string; sub: string; i: number; children: React.ReactNode }> = ({ label, sub, i, children }) => (
  <g transform={`translate(${(i % 8) * 240} ${Math.floor(i / 8) * 540})`}>
    <line x1={20} x2={220} y1={455} y2={455} stroke="#cbb994" strokeWidth={4} />
    {children}
    <text x={120} y={492} textAnchor="middle" fontFamily={font("body")} fontWeight={800} fontSize={22}>{label}</text>
    <text x={120} y={516} textAnchor="middle" fontFamily="monospace" fontSize={15} fill="#555">{sub}</text>
  </g>
);

export const PuppetCatalog: React.FC = () => {
  const page = useCurrentFrame() % PUPPET_PAGES;
  let cells: React.ReactNode[] = [];
  if (page === 0) {
    const names = Object.keys(POSES) as PoseName[];
    cells = names.map((n, i) => (
      <Cell key={n} label={n} sub={`pose="${n}"`} i={i}>
        <Puppet costume={POSE_COSTUMES[i % POSE_COSTUMES.length]} pose={n} x={120} y={455} scale={0.36} hold={HOLD[n]} itemAngle={HOLD[n] ? 0 : 0} seed={i} />
      </Cell>
    ));
    cells.push(
      <Cell key="walk" label="walkPose()" sub="đi bộ (phase)" i={names.length}>
        <Puppet costume="vnNongDan" pose={walkPose(1.2)} x={120} y={455} scale={0.36} />
      </Cell>,
      <Cell key="run" label="runPose()" sub="chạy (phase)" i={names.length + 1}>
        <Puppet costume="canhSat" pose={runPose(1.0)} x={120} y={455} scale={0.36} />
      </Cell>,
    );
  } else if (page <= 2) {
    const ids = COSTUME_IDS.slice((page - 1) * 16, page * 16);
    cells = ids.map((id, i) => (
      <Cell key={id} label={(COSTUMES[id] as CostumeDef).label} sub={id} i={i}>
        <Puppet costume={id} pose="dung" x={120} y={455} scale={0.36} seed={i} />
      </Cell>
    ));
  } else {
    const names = Object.keys(POSES) as PoseName[];
    cells = names.map((n, i) => (
      <Cell key={n} label={n} sub='variant="stick"' i={i}>
        <Puppet costume="vanPhong" variant="stick" pose={n} x={120} y={455} scale={0.36} />
      </Cell>
    ));
  }
  return (
    <AbsoluteFill style={{ backgroundColor: "#efe6d2" }}>
      <svg width={1920} height={1080}>{cells}</svg>
    </AbsoluteFill>
  );
};

// Demo chuyển động: đi, chạy — quãng đường tính bằng walkTravel/runTravel nên bàn chân không trượt.
// Vạch kẻ trên mặt đất giúp nhìn ra trượt chân: bàn chân đang chạm đất phải đứng yên so với vạch.
export const PuppetMotionDemo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: "#f6efe0" }}>
      <svg width={1920} height={1080}>
        <rect y={820} width={1920} height={260} fill="#d9c9a3" />
        {Array.from({ length: 40 }, (_, i) => (
          <line key={i} x1={i * 50} x2={i * 50} y1={820} y2={1080} stroke="#c4b087" strokeWidth={2} />
        ))}
        <Puppet costume="vnNongDan" pose={walkPose(f * 0.18)} x={150 + walkTravel(f) * 0.5} y={830} scale={0.5} />
        <Puppet costume="canhSat" pose={runPose(f * 0.32)} x={-150 + runTravel(f) * 0.5} y={880} scale={0.5} />
        <Puppet costume="congChua" pose={walkPose(f * 0.16, 0.8)} x={1750 - walkTravel(f, 0.16, 0.8) * 0.48} y={850} scale={0.48} flip />
      </svg>
    </AbsoluteFill>
  );
};
