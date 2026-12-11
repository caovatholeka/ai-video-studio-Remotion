// MẪU KHUNG: ĐÁM ĐÔNG 3 TẦNG — hàng xa nhỏ và mờ, hàng giữa, hàng gần to bị mép dưới cắt; ai cũng quay về phía người dẫn đầu ở giữa.
// Thay cho kiểu "5 nhân vật đứng thành hàng ngang nhìn thẳng" (KN-023). Dùng cho: dân làng, triều đình, quân lính, lễ hội.
//   <Crowd place="cung-dien" people={["dongSonNam", "dongSonNu"]} leader={{ who: "hungVuong", name: "Vua Hùng" }}
//     action="cui" actionAt={1.5} move="day-vao" />
import React from "react";
import { AbsoluteFill, random, spring } from "remotion";
import type { FaceType } from "react-peeps";
import { Bust, HoldItem, placeBust } from "../characters/bust/Bust";
import { camTransform, clamp, parallaxCam } from "../core/anim";
import { font } from "../core/fonts";
import { INK } from "../core/palettes";
import { CamMove, Haze, moveCam, NamePlate, PlaceBg, PlaceId, PlaceTime, useShot } from "./common";
import type { Who } from "./Portrait";

export type CrowdAction = "dung" | "reo" | "cui" | "gioTay";
export type CrowdProps = {
  people: Who[]; // trang phục đám đông (dùng xoay vòng)
  place?: PlaceId;
  time?: PlaceTime;
  leader?: { who: Who; name?: string; role?: string; face?: FaceType; raiseAt?: number; hold?: HoldItem };
  action?: CrowdAction; // việc cả đám đông làm từ actionAt
  actionAt?: number; // giây
  density?: "thua" | "vua" | "dong";
  move?: CamMove;
  title?: string; // chú thích lớn góc trên trái
  seed?: number;
};

const FACES: FaceType[] = ["Calm", "Smile", "Serious", "Driven", "Cheeky", "SmileBig", "Solemn", "Explaining"];
const ROWS = {
  thua: [5, 3, 2],
  vua: [7, 5, 2],
  dong: [10, 7, 4],
};

export const Crowd: React.FC<CrowdProps> = ({
  people, place = "cung-dien", time = "ngay", leader, action = "dung", actionAt = 1, density = "vua", move = "day-vao", title, seed = 1,
}) => {
  const { f, t, s, fps } = useShot();
  const cam = moveCam(t, move, 1.05, 960, 520, f);
  const [nBack, nMid, nFront] = ROWS[density];
  const act = clamp((f - s(actionAt)) / 12, 0, 1);
  const r = (k: string) => random(`crowd${seed}${k}`);
  const person = (row: number, i: number, n: number, y: number, sc: number, spread: [number, number], gapMid: number) => {
    // rải đều + lệch ngẫu nhiên; chừa khoảng giữa cho người dẫn đầu
    let x = spread[0] + ((spread[1] - spread[0]) * (i + 0.5)) / n + (r(`x${row}${i}`) - 0.5) * 70;
    if (gapMid > 0 && Math.abs(x - 960) < gapMid) x = x < 960 ? 960 - gapMid - r(`g${row}${i}`) * 60 : 960 + gapMid + r(`g${row}${i}`) * 60;
    const k = row * 20 + i;
    const costume = people[k % people.length];
    const phase = r(`p${k}`) * 6.28;
    const bob = Math.sin(f / 9 + phase) * 3 * (1 + row);
    let raise: number | undefined;
    let tilt = 0;
    if (action === "reo") raise = act * (0.6 + 0.4 * Math.sin(f / 5 + phase));
    if (action === "gioTay") raise = act * spring({ frame: f - s(actionAt) - Math.floor(r(`d${k}`) * 10), fps, config: { damping: 12 } });
    if (action === "cui") tilt = act * 10;
    const bow = action === "cui" ? act * 18 : 0;
    const face = action === "reo" ? (k % 2 ? "SmileBig" : "Driven") : FACES[Math.floor(r(`f${k}`) * FACES.length)];
    return (
      <Bust key={`${row}-${i}`} costume={costume} face={face} flip={x > 960} raise={raise} hold="fist" headTilt={tilt} seed={k + seed * 7}
        transform={placeBust(x, y + bob + bow + (r(`y${k}`) - 0.5) * 24, sc * (0.92 + r(`s${k}`) * 0.16))} />
    );
  };
  const leaderRaise = leader?.raiseAt !== undefined ? spring({ frame: f - s(leader.raiseAt), fps, config: { damping: 12 } }) : undefined;
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={camTransform(parallaxCam(cam, 0.35))}>
          <PlaceBg place={place} time={time} seed={seed} />
          <Haze place={place} time={time} k={0.22} />
        </g>
        <g transform={camTransform(parallaxCam(cam, 0.6))}>
          {Array.from({ length: nBack }, (_, i) => person(0, i, nBack, 700, 0.2, [80, 1840], leader ? 120 : 0))}
          <Haze place={place} time={time} k={0.3} />
        </g>
        <g transform={camTransform(parallaxCam(cam, 0.8))}>
          {Array.from({ length: nMid }, (_, i) => person(1, i, nMid, 860, 0.31, [60, 1860], leader ? 340 : 0))}
          {/* người dẫn đầu: to nhất, đứng trên hàng giữa, có khoảng trống hai bên */}
          {leader && (
            <Bust costume={leader.who} face={leader.face} raise={leaderRaise} hold={leader.hold ?? "none"} seed={seed + 99}
              transform={placeBust(960, 790, 0.64)} />
          )}
        </g>
        <g transform={camTransform(cam)}>
          {Array.from({ length: nFront }, (_, i) => person(2, i, nFront, 1150, 0.56, [-40, 1960], leader ? 600 : 0))}
        </g>
      </svg>
      {leader?.name && <NamePlate name={leader.name} role={leader.role} x={1220} y={90} />}
      {title && (
        <div style={{ position: "absolute", left: 90, top: 90, padding: "12px 30px", background: "#f8eed6", border: `6px solid ${INK}`, boxShadow: `8px 8px 0 ${INK}`, fontFamily: font("title"), fontWeight: 900, fontSize: 54, color: INK, opacity: clamp(f / 12, 0, 1) }}>
          {title}
        </div>
      )}
    </AbsoluteFill>
  );
};
