// ACTOR: nhân vật làm việc theo DANH SÁCH, gắn với lời kể — không phải tự tính toán tư thế, quãng đi, hướng mặt (B-015).
//
//   <Actor costume="thamTu" scale={0.42} ground={860} start={{ x: -200 }} talk={talkWindows("canh")}
//     script={[
//       { at: cueAt("canh", 0), do: "walk", to: 760 },                 // đi tới x=760 (tự quay mặt, bước không trượt)
//       { at: cueAt("canh", 1), do: "pose", pose: "chiTay" },         // đổi tư thế mượt
//       { at: cueAt("canh", 1, 1), do: "face", face: "Awe" },         // đổi nét mặt
//       { at: cueAt("canh", 2, 0.5), do: "strike", kind: "dam" },     // ra đòn — `at` là lúc CHẠM (tự lấy đà trước đó)
//       { at: cueAt("canh", 3), do: "exit", dir: 1 },                 // đi ra khỏi khung bên phải
//     ]} />
//
// Việc có sẵn (`do`):
//   walk / run  {to, speed?, then?}   đi/chạy tới x (toạ độ thế giới); tới nơi thì về tư thế `then` (mặc định "dung")
//   exit        {dir: 1|-1, run?}     đi (hoặc chạy) ra khỏi khung
//   pose        {pose, dur?}          đổi tư thế (tên trong POSES hoặc Pose), chuyển mượt `dur` frame (mặc định 8); đang đi thì làm khi tới nơi
//   face        {face}                đổi nét mặt
//   turn        {flip?}               quay mặt (không truyền flip = quay ngược lại)
//   strike      {kind, windup?}       ra đòn (chemXuong | quetNgang | dam | dam2 | nem) — at = frame chạm
//   react       {kind, dir?, power?}  phản ứng (vang | nga | giatLui | giatMinh | omDau | khuyuXuong) — at = frame bị chạm
//   hold        {item}                cầm / bỏ vật (PuppetItem, "none" = bỏ)
//   hide / show {dur?}                mờ dần đi / hiện dần ra
// Trạng thái ở frame f được tính lại từ đầu danh sách → xác định theo frame, render song song được.
// Cần vị trí nhân vật (để máy quay bám, đặt bong bóng thoại): actorAt(props, f).x
import React from "react";
import { useCurrentFrame } from "remotion";
import type { FaceType } from "react-peeps";
import { clamp, easeInOut, ip } from "../../core/anim";
import type { CostumeDef, CostumeId } from "../bust/costumes";
import { actionBeat, reaction, ReactionKind, StrikeKind } from "./action";
import { mixPose, Pose, PoseName, POSES, runPose, runTravel, walkPose, walkTravel } from "./poses";
import { Puppet, PuppetAge, PuppetItem } from "./Puppet";

export type ActorStep =
  | { at: number; do: "walk" | "run"; to: number; speed?: number; then?: PoseName | Pose }
  | { at: number; do: "exit"; dir?: 1 | -1; run?: boolean }
  | { at: number; do: "pose"; pose: PoseName | Pose; dur?: number }
  | { at: number; do: "face"; face: FaceType }
  | { at: number; do: "turn"; flip?: boolean }
  | { at: number; do: "strike"; kind: StrikeKind; windup?: number }
  | { at: number; do: "react"; kind: ReactionKind; dir?: 1 | -1; power?: number }
  | { at: number; do: "hold"; item: PuppetItem }
  | { at: number; do: "hide" | "show"; dur?: number };

export type ActorProps = {
  costume: CostumeId | CostumeDef;
  scale: number;
  ground: number; // y mặt đất
  start: { x: number; pose?: PoseName | Pose; flip?: boolean; face?: FaceType; hidden?: boolean; hold?: PuppetItem };
  script: ActorStep[];
  talk?: Array<[number, number]>; // khung đang nói (talkWindows của cảnh) → miệng/đầu/tay động
  talkFace?: FaceType;
  age?: PuppetAge;
  seed?: number;
  exitX?: [number, number]; // mép trái/phải để "exit" đi tới (mặc định -300 / 2220 — khung gốc 1920)
};

const res = (p: PoseName | Pose) => (typeof p === "string" ? POSES[p] : p);
const WALK_RATE = 0.18;
const RUN_RATE = 0.32;
// Bảng quãng đi cộng dồn theo frame (px) cho một lần đi: d[k] = quãng đã đi sau k frame, dừng khi đủ `dist`.
// Tính một lần rồi nhớ (mỗi frame render không phải cộng lại từ đầu).
const TABLES = new Map<string, { d: number[] }>();
const pathTable = (run: boolean, rate: number, scale: number, dist: number) => {
  const key = `${run}|${rate}|${scale}|${Math.round(dist)}`;
  let t = TABLES.get(key);
  if (!t) {
    const d = [0];
    const step = (k: number) => (run ? runTravel(k, rate) : walkTravel(k, rate)) * scale;
    // cộng dồn từng frame bằng hiệu groundTravel (rẻ hơn gọi lại từ 0 mỗi frame)
    let prev = 0;
    for (let k = 1; d[d.length - 1] < dist && k < 5000; k++) {
      const cur = step(k);
      d.push(Math.min(dist, d[d.length - 1] + Math.max(0, cur - prev)));
      prev = cur;
    }
    t = { d };
    TABLES.set(key, t);
  }
  return t;
};

type Move = { t0: number; x0: number; x1: number; run: boolean; then: Pose; rate: number };
export type ActorState = {
  x: number; dy: number; rotate: number; flip: boolean; pose: Pose; face?: FaceType; hold?: PuppetItem; itemAngle: number; opacity: number;
};

export const actorAt = (a: ActorProps, f: number): ActorState => {
  const steps = [...a.script].sort((p, q) => p.at - q.at);
  let x = a.start.x;
  let flip = a.start.flip ?? false;
  let face = a.start.face;
  let hold = a.start.hold;
  let opacity = a.start.hidden ? 0 : 1;
  let fade: { t0: number; from: number; to: number; dur: number } | null = null;
  // tư thế nền: chuyển mượt từ `from` sang `to` bắt đầu ở t0
  let base = { from: res(a.start.pose ?? "dung"), to: res(a.start.pose ?? "dung"), t0: -1e9, dur: 1 };
  let move: Move | null = null;
  let strike: { at: number; kind: StrikeKind; windup?: number } | null = null;
  let react: { at: number; kind: ReactionKind; dir: 1 | -1; power: number } | null = null;

  const baseAt = (t: number) => mixPose(base.from, base.to, easeInOut(clamp((t - base.t0) / base.dur, 0, 1)));
  const travel = (m: Move, t: number) => {
    const tab = pathTable(m.run, m.rate, a.scale, Math.abs(m.x1 - m.x0));
    const d = tab.d[Math.max(0, Math.min(tab.d.length - 1, Math.floor(t - m.t0)))];
    return { pos: m.x0 + Math.sign(m.x1 - m.x0) * d, done: t - m.t0 >= tab.d.length - 1 };
  };
  // frame tới nơi chính xác (bàn chân trụ không trượt suốt quãng đi)
  const arrive = (m: Move) => m.t0 + pathTable(m.run, m.rate, a.scale, Math.abs(m.x1 - m.x0)).d.length - 1;
  const settle = (t: number) => {
    // chốt trạng thái tại frame t trước khi áp bước mới: hết đi, hết phản ứng
    if (move) {
      const tr = travel(move, Math.min(t, arrive(move)));
      x = tr.pos;
      const cyc = move.run ? runPose((t - move.t0) * move.rate) : walkPose((t - move.t0) * move.rate);
      base = { from: t < arrive(move) ? cyc : baseAt(t), to: move.then, t0: t, dur: 8 };
      move = null;
    }
    if (react) {
      const r = reaction(t, { at: react.at, kind: react.kind, dir: react.dir, power: react.power, rest: baseAt(react.at) });
      x += r.dx * a.scale;
      base = { from: r.pose, to: base.to, t0: t, dur: 12 };
      react = null;
    }
  };

  for (const s of steps) {
    if (s.at > f) break;
    switch (s.do) {
      case "walk":
      case "run":
      case "exit": {
        settle(s.at);
        const run = s.do === "run" || (s.do === "exit" && !!s.run);
        const [lx, rx] = a.exitX ?? [-300, 2220];
        const to = s.do === "exit" ? ((s.dir ?? (flip ? -1 : 1)) > 0 ? rx : lx) : s.to;
        const rate = (run ? RUN_RATE : WALK_RATE) * ("speed" in s && s.speed ? s.speed : 1);
        if (Math.abs(to - x) > 1) flip = to < x;
        move = { t0: s.at, x0: x, x1: to, run, rate, then: res(("then" in s && s.then) || "dung") };
        break;
      }
      case "pose":
        // đang đi mà chưa tới nơi → không cắt ngang, để dành tư thế này cho lúc tới nơi
        if (move && s.at < arrive(move)) {
          move.then = res(s.pose);
          break;
        }
        settle(s.at);
        base = { from: baseAt(s.at), to: res(s.pose), t0: s.at, dur: s.dur ?? 8 };
        break;
      case "face":
        face = s.face;
        break;
      case "turn":
        flip = s.flip ?? !flip;
        break;
      case "hold":
        hold = s.item;
        break;
      case "strike":
        settle(s.at - 20);
        strike = { at: s.at, kind: s.kind, windup: s.windup };
        break;
      case "react":
        settle(s.at);
        react = { at: s.at, kind: s.kind, dir: s.dir ?? (flip ? 1 : -1), power: s.power ?? 1 };
        break;
      case "hide":
      case "show":
        fade = { t0: s.at, from: opacity, to: s.do === "show" ? 1 : 0, dur: s.dur ?? 10 };
        opacity = fade.to;
        break;
    }
  }

  // ── trạng thái ở frame f ──
  let pose = baseAt(f);
  let dy = 0;
  let rotate = 0;
  let itemAngle = 0;
  if (move) {
    const tr = travel(move, f);
    x = tr.pos;
    const ta = arrive(move);
    if (f < ta) pose = move.run ? runPose((f - move.t0) * move.rate) : walkPose((f - move.t0) * move.rate);
    else pose = mixPose(move.run ? runPose((ta - move.t0) * move.rate) : walkPose((ta - move.t0) * move.rate), move.then, easeInOut(clamp((f - ta) / 8, 0, 1)));
  }
  if (strike && f <= strike.at + 40) {
    const b = actionBeat(f, { at: strike.at, kind: strike.kind, rest: pose, windup: strike.windup });
    pose = b.pose;
    itemAngle = b.itemAngle;
  }
  if (react) {
    const r = reaction(f, { at: react.at, kind: react.kind, dir: react.dir, power: react.power, rest: pose });
    pose = r.pose;
    x += r.dx * a.scale;
    dy = r.dy * a.scale;
    rotate = r.rotate;
  }
  const op = fade ? ip(f, [fade.t0, fade.t0 + fade.dur], [fade.from, fade.to]) : opacity;
  return { x, dy, rotate, flip, pose, face, hold, itemAngle, opacity: op };
};

export const Actor: React.FC<ActorProps> = (a) => {
  const f = useCurrentFrame();
  const s = actorAt(a, f);
  if (s.opacity <= 0.001) return null;
  const talking = !!a.talk?.some(([p, q]) => f >= p && f < q);
  return (
    <g opacity={s.opacity}>
      <Puppet
        costume={a.costume}
        pose={s.pose}
        x={s.x}
        y={a.ground + s.dy}
        rotate={s.rotate}
        scale={a.scale}
        flip={s.flip}
        face={s.face}
        talking={talking}
        talkFace={a.talkFace}
        hold={s.hold}
        itemAngle={s.itemAngle}
        age={a.age}
        seed={a.seed}
      />
    </g>
  );
};
