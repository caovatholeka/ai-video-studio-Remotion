// MẪU KHUNG: TRẬN ĐÁNH — cảnh diễn dựng sẵn bằng nhân vật toàn thân của kit (Actor), không tự vẽ người.
// Hai phe dàn hàng 3 tầng sâu → (cung thủ bắn một loạt, tên bay cong cắm xuống, người trúng giật mình/ngã) → xông vào nhau →
// từng cặp chém, đỡ, trúng đòn → phe thua ngã, số còn lại tháo chạy → phe thắng reo. Mốc tính bằng GIÂY từ đầu khung.
//   <TranDanh place="thanh-co" time="chieu"
//     trai={{ linh: ["vnLinh", "nghiaQuan"], co: "#b23a2b", chuCo: "Vạn Xuân", tuong: "vnTuong" }}
//     phai={{ linh: ["bacLinh"], co: "#334b75", chuCo: "Lương" }}
//     cung={{ ben: "trai", at: 1.2 }} giap={3.5} thang="trai" thangAt={7} />
import React from "react";
import { AbsoluteFill, random } from "remotion";
import type { CostumeId } from "../characters/bust/costumes";
import { Actor, actorAt, ActorProps, ActorStep } from "../characters/puppet/Actor";
import type { PuppetItem } from "../characters/puppet/Puppet";
import { camTransform, ip, parallaxCam, shakes } from "../core/anim";
import { INK } from "../core/palettes";
import { Smoke } from "../effects/effects";
import { Flag } from "../props/props";
import { CamMove, moveCam, PlaceBg, PlaceId, PlaceTime, useShot } from "./common";

export type Phe = {
  linh: CostumeId[]; // trang phục lính (xoay vòng)
  so?: number; // số lính (3–12, mặc định 9)
  vuKhi?: PuppetItem[]; // vũ khí xoay vòng (mặc định kiếm, giáo)
  co?: string; // màu cờ
  chuCo?: string; // chữ trên cờ
  tuong?: CostumeId; // tướng: đứng hàng đầu, to hơn, đánh trước
};
export type TranDanhProps = {
  place: PlaceId;
  time?: PlaceTime;
  trai: Phe;
  phai: Phe;
  cung?: { ben: "trai" | "phai"; at: number }; // loạt tên trước khi giáp chiến (hàng sau của phe đó cầm cung)
  giap?: number; // giây hai hàng đầu giáp nhau
  thang?: "trai" | "phai"; // bỏ trống = đánh giằng co, không ai ngã
  thangAt?: number; // giây phe thua tháo chạy
  move?: CamMove;
  seed?: number;
};

const ROWS = [
  { ground: 800, scale: 0.24 }, // sau
  { ground: 880, scale: 0.31 }, // giữa
  { ground: 985, scale: 0.4 }, // trước
];
const ARROW_FLY = 1.0; // giây tên bay

type Unit = ActorProps & { side: "trai" | "phai"; row: number; key: string };

const build = (p: TranDanhProps, s: (sec: number) => number) => {
  const giap = s(p.giap ?? 3);
  const units: Unit[] = [];
  const hits: number[] = []; // frame va chạm (rung máy, bụi)
  const arrows: Array<{ x0: number; y0: number; x1: number; y1: number; t0: number }> = [];
  const sides = ["trai", "phai"] as const;
  const per: Record<string, Unit[][]> = { trai: [[], [], []], phai: [[], [], []] };
  // 1. dàn hàng: hàng trước xa đối phương nhất về giữa, hàng sau lùi ra mép
  for (const side of sides) {
    const ph = p[side];
    const n = Math.max(3, Math.min(12, ph.so ?? 9));
    const dir = side === "trai" ? 1 : -1;
    const weapons = ph.vuKhi?.length ? ph.vuKhi : (["sword", "spear"] as PuppetItem[]);
    for (let i = 0; i < n; i++) {
      const row = 2 - (i % 3); // lần lượt trước, giữa, sau
      const col = Math.floor(i / 3);
      const R = ROWS[row];
      const isGeneral = !!ph.tuong && i === 0;
      // khoảng cách tới giữa khung: hàng trước gần giữa, hàng sau ra mép — để hàng sau (cung thủ) không bị hàng trước che
      const dist = (row === 2 ? 190 + col * 165 : row === 1 ? 330 + col * 140 : 610 + col * 115) + (random(`td${p.seed ?? 1}${side}${i}`) - 0.5) * 30;
      const x = side === "trai" ? 960 - dist : 960 + dist;
      const archer = p.cung?.ben === side && row === 0;
      const u: Unit = {
        key: `${side}${i}`,
        side,
        row,
        costume: isGeneral ? ph.tuong! : ph.linh[i % ph.linh.length],
        scale: R.scale * (isGeneral ? 1.12 : 1),
        ground: R.ground,
        seed: i + (side === "trai" ? 0 : 50),
        start: { x, flip: dir < 0, pose: archer ? "dung" : "thuThe", hold: archer ? "bow" : weapons[i % weapons.length] },
        script: [],
      };
      per[side][row].push(u);
      units.push(u);
    }
  }
  // 2. loạt tên
  if (p.cung) {
    const shooters = per[p.cung.ben][0];
    const targets = [...per[p.cung.ben === "trai" ? "phai" : "trai"][1], ...per[p.cung.ben === "trai" ? "phai" : "trai"][2]];
    const t = s(p.cung.at);
    shooters.forEach((u, j) => {
      const t0 = t + j * 3;
      u.script.push({ at: t0 - 18, do: "pose", pose: "giuongCung", dur: 10 }, { at: t0, do: "pose", pose: "banCung", dur: 3 }, { at: t0 + 30, do: "pose", pose: "giuongCung", dur: 10 });
      for (let k = 0; k < 3; k++) {
        const tg = targets[(j * 3 + k) % Math.max(1, targets.length)];
        if (!tg) continue;
        const h = 470 * u.scale;
        arrows.push({ x0: u.start.x + (u.side === "trai" ? 60 : -60) * u.scale * 2, y0: u.ground - h, x1: tg.start.x + (random(`ar${j}${k}`) - 0.5) * 60, y1: tg.ground - 330 * tg.scale, t0: t0 + k * 4 });
      }
    });
    targets.forEach((tg, k) => {
      if (k % 2) return;
      const land = t + k * 2 + s(ARROW_FLY);
      tg.script.push(k % 4 === 0 && p.thang && p.thang !== tg.side ? { at: land, do: "react", kind: "nga", dir: tg.side === "trai" ? -1 : 1 } : { at: land, do: "react", kind: "giatMinh" });
    });
  }
  // 3. xông vào: hàng trước + hàng giữa chạy về giữa, từng cặp gặp nhau
  for (const row of [2, 1]) {
    const L = per.trai[row], Rr = per.phai[row];
    const pairs = Math.min(L.length, Rr.length);
    for (let j = 0; j < pairs; j++) {
      const a = L[j], b = Rr[j];
      if (a.script.some((x) => x.do === "react" && x.kind === "nga") || b.script.some((x) => x.do === "react" && x.kind === "nga")) continue;
      const cx = 960 + (j - (pairs - 1) / 2) * (row === 2 ? 300 : 240);
      const gap = 150 * ROWS[row].scale * 2.2;
      const go = giap - s(1.4) + (2 - row) * 6 + j * 4;
      a.script.push({ at: go, do: "run", to: cx - gap / 2, then: "thuThe" });
      b.script.push({ at: go, do: "run", to: cx + gap / 2, then: "thuThe" });
      // tới nơi lúc nào (tính bằng Actor, không đoán) → đòn đầu sau khi cả hai đã tới
      const arrive = (u: Unit) => {
        for (let f = go; f < go + 200; f++) if (Math.abs(actorAt(u, f).x - (u.script[u.script.length - 1] as { to: number }).to) < 2) return f;
        return go + 60;
      };
      const T = Math.max(arrive(a), arrive(b), giap) + j * 7 + (2 - row) * 10;
      const loser = p.thang ? (p.thang === "trai" ? b : a) : null;
      const winner = loser ? (loser === a ? b : a) : null;
      // đổi đòn: a chém – b lùi, b chém – a lùi, rồi (nếu có thắng thua) bên thắng chém, bên thua ngã
      const push = (u: Unit, step: ActorStep) => u.script.push(step);
      const away = (u: Unit) => (u.side === "trai" ? -1 : 1) as 1 | -1;
      push(a, { at: T, do: "strike", kind: j % 2 ? "quetNgang" : "chemXuong" });
      push(b, { at: T, do: "react", kind: "giatLui", dir: away(b) });
      push(b, { at: T + 22, do: "strike", kind: "chemXuong" });
      push(a, { at: T + 22, do: "react", kind: "giatLui", dir: away(a) });
      hits.push(T, T + 22);
      if (winner && loser) {
        push(winner, { at: T + 46, do: "strike", kind: "quetNgang" });
        push(loser, { at: T + 46, do: "react", kind: j % 3 === 2 ? "vang" : "nga", dir: away(loser) });
        hits.push(T + 46);
      } else {
        push(a, { at: T + 46, do: "strike", kind: "chemXuong" });
        push(b, { at: T + 46, do: "react", kind: "giatLui", dir: away(b) });
      }
    }
  }
  // 4. hàng sau: giơ vũ khí cổ vũ lúc giáp chiến; tan trận: phe thua (còn đứng) chạy, phe thắng reo
  for (const side of sides) for (const u of per[side][0]) if (!p.cung || p.cung.ben !== side) u.script.push({ at: giap, do: "pose", pose: "giuongKiem", dur: 12 });
  if (p.thang) {
    const end = s(p.thangAt ?? (p.giap ?? 3) + 3.5);
    for (const u of units) {
      const fell = u.script.some((x) => x.do === "react" && (x.kind === "nga" || x.kind === "vang"));
      if (u.side !== p.thang && !fell) u.script.push({ at: end + (u.row === 0 ? 0 : 8), do: "exit", dir: u.side === "trai" ? -1 : 1, run: true });
      if (u.side === p.thang) u.script.push({ at: end + 12, do: "pose", pose: "reoHo", dur: 10 });
    }
  }
  for (const u of units) u.script.sort((x, y) => x.at - y.at);
  units.sort((x, y) => x.row - y.row); // vẽ từ sau ra trước
  return { units, hits: [...new Set(hits)].sort((x, y) => x - y), arrows };
};

const cache: Record<string, ReturnType<typeof build>> = {};

export const TranDanh: React.FC<TranDanhProps> = (p) => {
  const { f, t, s, fps } = useShot();
  const key = JSON.stringify(p) + fps;
  const { units, hits, arrows } = (cache[key] ??= build(p, s));
  const cam = moveCam(t, p.move ?? "day-vao", 1.04, 960, 700, f);
  const sh = shakes(f, hits.slice(0, 6), 14, 10);
  const bui = hits.length ? ip(f, [hits[0], hits[0] + 30], [0, 1]) : 0;
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={camTransform(parallaxCam(cam, 0.5))}>
          <PlaceBg place={p.place} time={p.time ?? "ngay"} seed={p.seed ?? 1} />
        </g>
        <g transform={`translate(${sh.x} ${sh.y}) ${camTransform(cam)}`}>
          {(["trai", "phai"] as const).map((side, i) => {
            // cờ của kit làm cho 1–2 chữ Hán: rộng theo độ dài chữ để chữ Việt không tràn
            const ph = p[side];
            const w = Math.max(150, (ph.chuCo ?? "").length * 38 + 50);
            return <Flag key={side} x={side === "trai" ? 260 : 1660 - w} y={400} w={w} h={100} color={ph.co ?? (side === "trai" ? "#b23a2b" : "#334b75")} text={ph.chuCo} seed={i + 1} />;
          })}
          {units.map(({ key: k, side, row, ...u }) => (
            <Actor key={k} {...u} />
          ))}
          {bui > 0 && [0, 1, 2].map((i) => <Smoke key={i} x={760 + i * 200} y={990} size={120} intensity={bui * 0.55} seed={i + 3} />)}
          {arrows.map((a, i) => {
            const k = (f - a.t0) / s(ARROW_FLY);
            if (k < 0) return null;
            const kk = Math.min(1, k);
            const peak = -220;
            const x = a.x0 + (a.x1 - a.x0) * kk;
            const y = a.y0 + (a.y1 - a.y0) * kk + peak * 4 * kk * (1 - kk);
            const dx = a.x1 - a.x0;
            const dy = a.y1 - a.y0 + peak * 4 * (1 - 2 * kk);
            const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
            return (
              // tên to vừa đủ thấy ở cỡ khung video; rơi xuống rồi cắm lại (không biến mất)
              <g key={i} transform={`translate(${x} ${y}) rotate(${ang}) scale(1.8)`}>
                <line x1={-38} y1={0} x2={10} y2={0} stroke={INK} strokeWidth={4} />
                <path d="M 10 -5 L 22 0 L 10 5 Z" fill={INK} />
                <path d="M -38 0 L -46 -6 M -38 0 L -46 6" stroke="#efe6d2" strokeWidth={3} />
              </g>
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
