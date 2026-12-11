// MẪU KHUNG: CHÂN DUNG (cận/trung) — một nhân vật bán thân LỚN trên phông địa điểm, người phụ phía sau nhỏ và mờ (chiều sâu),
// bảng tên + vai trò chữ lớn, dấu năm. Giống khung Ngô Quyền trong Bạch Đằng. Dùng cho: giới thiệu nhân vật, câu cảm xúc, lời quyết định.
//   <Portrait who="hungVuong" name="Vua Hùng" role="Đứng đầu nhà nước" place="cung-dien" side="left" co="can"
//     faces={[{ at: 2, face: "Driven" }]} others={[{ who: "lacHau" }, { who: "lacTuong" }]} move="day-vao" />
import React from "react";
import { AbsoluteFill, spring } from "remotion";
import type { FaceType } from "react-peeps";
import { Bust, HoldItem, placeBust } from "../characters/bust/Bust";
import type { CostumeDef, CostumeId } from "../characters/bust/costumes";
import type { FaceFeatureId } from "../characters/features";
import { camTransform, parallaxCam } from "../core/anim";
import { Stamp } from "../dialogue/dialogue";
import { CamMove, Haze, moveCam, NamePlate, PlaceBg, PlaceId, PlaceTime, useShot } from "./common";

export type Who = CostumeId | CostumeDef;
export type PortraitProps = {
  who: Who;
  name?: string;
  role?: string;
  nameAt?: number; // giây bảng tên hiện ra (lúc lời đọc nhắc tới tên)
  year?: string; // dấu năm, vd "2879 TCN"
  yearSub?: string;
  place?: PlaceId;
  time?: PlaceTime;
  side?: "left" | "right"; // nhân vật đứng bên nào (bảng tên nằm bên kia)
  co?: "trung" | "can" | "dacTa";
  face?: FaceType;
  faces?: Array<{ at: number; face: FaceType }>; // đổi nét mặt (giây)
  features?: FaceFeatureId[]; // Đặc điểm nhận dạng khuôn mặt
  raiseAt?: number; // giơ tay/vật lúc (giây)
  hold?: HoldItem;
  talking?: Array<[number, number]>; // khoảng đang nói (giây) — chỉ khi nhân vật có thoại
  others?: Array<{ who: Who; face?: FaceType }>; // người phía sau (tối đa 3)
  move?: CamMove;
  seed?: number;
};

const SIZE = {
  trung: { s: 0.55, shoulder: 790 },
  can: { s: 0.82, shoulder: 660 },
  dacTa: { s: 1.45, shoulder: 1050 },
};

export const Portrait: React.FC<PortraitProps> = ({
  who, name, role, nameAt = 0.3, year, yearSub, place = "giay", time = "ngay", side = "left", co = "can",
  face, faces = [], features, raiseAt, hold = "none", talking = [], others = [], move = "day-vao", seed = 1,
}) => {
  const { f, t, s, fps } = useShot();
  const cam = moveCam(t, move, 1.06, 960, 540, f);
  const left = side === "left";
  const { s: sc, shoulder } = SIZE[co];
  const x = co === "dacTa" ? (left ? 720 : 1200) : left ? 600 : 1320;
  const fc = [...faces].sort((a, b) => a.at - b.at).filter((q) => f >= s(q.at)).pop()?.face ?? face;
  const raise = raiseAt !== undefined ? spring({ frame: f - s(raiseAt), fps, config: { damping: 12 } }) : undefined;
  const isTalking = talking.some(([a, b]) => f >= s(a) && f < s(b));
  // người phía sau: phía bên kia, nhỏ, hướng về nhân vật chính
  const backX = left ? [1180, 1420, 1660] : [740, 500, 260];
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={camTransform(parallaxCam(cam, 0.4))}>
          <PlaceBg place={place} time={time} seed={seed} />
          <Haze place={place} time={time} k={0.28} />
        </g>
        <g transform={camTransform(parallaxCam(cam, 0.7))}>
          {others.slice(0, 3).map((o, i) => (
            <Bust key={i} costume={o.who} face={o.face} flip={left} seed={seed + 11 + i} transform={placeBust(backX[i], 830 + (i % 2) * 30, 0.36)} />
          ))}
          {others.length > 0 && <Haze place={place} time={time} k={0.22} />}
        </g>
        <g transform={camTransform(cam)}>
          <Bust costume={who} face={fc} features={features} flip={!left} raise={raise} hold={hold} talking={isTalking} talkFace="Explaining" seed={seed} transform={placeBust(x, shoulder, sc)} />
        </g>
      </svg>
      {name && <NamePlate name={name} role={role} at={nameAt} x={left ? 1180 : 740} y={others.length ? 120 : 300} align={left ? "left" : "right"} />}
      {year && <Stamp at={s(0.8)} text={year} sub={yearSub} x={left ? 1500 : 110} y={others.length ? 560 : 560} />}
    </AbsoluteFill>
  );
};
