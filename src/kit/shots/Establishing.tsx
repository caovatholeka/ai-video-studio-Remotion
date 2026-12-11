// MẪU KHUNG: TOÀN CẢNH ĐỊA ĐIỂM — mở một nơi mới: phông kín khung, máy trôi, vài người nhỏ đi qua cho cảnh sống, tên địa điểm chữ lớn.
// Dùng ở đầu một địa điểm mới hoặc khi nhảy thời gian. Không giữ lâu: sau 1 câu thì cắt vào khung gần hơn.
//   <Establishing place="nha-san" time="chieu" name="Làng Văn Lang" sub="Đồng bằng sông Hồng" walkers={[{ who: "dongSonNam" }, { who: "dongSonNu", from: "phai", at: 1 }]} />
import React from "react";
import { AbsoluteFill } from "remotion";
import { Actor } from "../characters/puppet/Actor";
import { camTransform, clamp, ip, parallaxCam } from "../core/anim";
import { font } from "../core/fonts";
import { INK } from "../core/palettes";
import { Stamp } from "../dialogue/dialogue";
import { Fog, ParticleKind, Particles, Rain } from "../effects/effects";
import { CamMove, moveCam, PlaceBg, PlaceId, PLACES, PlaceTime, useShot } from "./common";
import type { Who } from "./Portrait";

export type EstablishingProps = {
  place: PlaceId;
  time?: PlaceTime;
  name?: string; // tên địa điểm (chữ lớn góc dưới trái, trên vùng phụ đề; có người đi bộ thì lên góc trên trái để không bị đè)
  sub?: string;
  nameAt?: number; // giây tên địa điểm hiện ra
  year?: string;
  walkers?: Array<{ who: Who; from?: "trai" | "phai"; at?: number; run?: boolean }>; // người nhỏ đi ngang qua (giây)
  particles?: ParticleKind;
  weather?: "mua" | "suong";
  move?: CamMove;
  seed?: number;
};

export const Establishing: React.FC<EstablishingProps> = ({ place, time = "ngay", name, sub, nameAt = 0.4, year, walkers = [], particles, weather, move = "day-vao", seed = 1 }) => {
  const { f, t, s } = useShot();
  const cam = moveCam(t, move, 1.04, 960, 520, f);
  const ground = PLACES[place].ground;
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={camTransform(parallaxCam(cam, 0.6))}>
          <PlaceBg place={place} time={time} seed={seed} />
        </g>
        <g transform={camTransform(cam)}>
          {walkers.map((w, i) => {
            const fromLeft = (w.from ?? (i % 2 ? "phai" : "trai")) === "trai";
            return (
              <Actor key={i} costume={w.who} scale={0.26} ground={ground + (i % 2) * 18} seed={seed + i}
                start={{ x: fromLeft ? -120 - i * 90 : 2040 + i * 90, flip: !fromLeft }}
                script={[{ at: s(w.at ?? i * 0.6), do: w.run ? "run" : "walk", to: fromLeft ? 2100 : -180 }]} />
            );
          })}
          {particles && <Particles kind={particles} count={40} seed={`es${seed}`} />}
        </g>
        {weather === "suong" && <Fog y={ground - 220} opacity={0.3} />}
      </svg>
      {weather === "mua" && (
        <svg width={1920} height={1080} style={{ position: "absolute" }}>
          <Rain />
        </svg>
      )}
      {name && (
        <div style={{ position: "absolute", left: 90, top: walkers.length ? 90 : 640, opacity: clamp((f - s(nameAt)) / 12, 0, 1), transform: `translateY(${ip(f, [s(nameAt), s(nameAt) + 12], [30, 0])}px)` }}>
          <div style={{ fontFamily: font("title"), fontWeight: 900, fontSize: 92, color: "#fff", textShadow: `0 4px 0 ${INK}, 0 0 24px rgba(0,0,0,0.6)`, WebkitTextStroke: `3px ${INK}` }}>{name}</div>
          {sub && <div style={{ marginTop: 4, fontFamily: font("body"), fontWeight: 800, fontSize: 40, color: "#fff", textShadow: `0 3px 0 ${INK}, 0 0 16px rgba(0,0,0,0.7)` }}>{sub}</div>}
        </div>
      )}
      {year && <Stamp at={s(0.9)} text={year} x={1500} y={110} />}
    </AbsoluteFill>
  );
};
