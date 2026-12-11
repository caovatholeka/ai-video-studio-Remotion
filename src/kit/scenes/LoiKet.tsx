// CẢNH KẾT CHUẨN: host vẫy tay tạm biệt + nút ĐĂNG KÝ bật ra, con trỏ bấm, chuông rung + dòng hẹn gặp lại. Mờ dần về đen.
// Lời kết nằm trong kichban.json (cues). Mẫu lời theo mô típ: src/kit/motifs.ts (outro).
import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BustSvg } from "../characters/bust/Bust";
import type { CostumeId } from "../characters/bust/costumes";
import { ip } from "../core/anim";
import { font } from "../core/fonts";
import { INK } from "../core/palettes";
import { Sfx } from "../audio/sfx";
import CHANNEL from "../../../channel.config.json";

export const LoiKet: React.FC<{
  host: CostumeId;
  talkWindows?: Array<[number, number]>;
  bg?: string;
  accent?: string;
  textColor?: string;
  line?: string; // dòng chữ lớn cuối ("Hẹn gặp lại!")
  buttonAt?: number; // frame nút đăng ký bật ra
}> = ({ host, talkWindows = [], bg = "#efe2c4", accent = "#b23a2b", textColor = INK, line = "Hẹn gặp lại!", buttonAt = 30 }) => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const enter = spring({ frame: f - 2, fps, config: { damping: 14 } });
  const talking = talkWindows.some(([a, b]) => f >= a && f < b);
  const wave = f > durationInFrames - 75 ? 0.6 + 0.1 * Math.sin(f / 3) : 0;
  const btn = spring({ frame: f - buttonAt, fps, config: { damping: 10, mass: 0.6 } });
  const clickAt = buttonAt + 28;
  const clicked = f >= clickAt;
  const cursorX = ip(f, [buttonAt + 8, clickAt], [1700, 1230]);
  const cursorY = ip(f, [buttonAt + 8, clickAt], [960, 610]);
  const press = clicked ? ip(f, [clickAt, clickAt + 4, clickAt + 10], [1, 0.92, 1]) : 1;
  const bell = clicked ? Math.sin((f - clickAt) / 1.6) * ip(f, [clickAt, clickAt + 40], [22, 0]) : 0;
  const fade = ip(f, [durationInFrames - 24, durationInFrames], [0, 1]);
  const name = (CHANNEL as { name?: string }).name?.trim();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 60% 45%, #fbf4e2, ${bg} 62%)` }}>
      <div style={{ position: "absolute", left: 90, bottom: -20, transform: `translateY(${(1 - enter) * 500}px)` }}>
        <BustSvg costume={host} face="SmileBig" talking={talking} talkFace="Explaining" raise={wave > 0.01 ? wave : undefined} hold="none" width={720} />
      </div>
      <div style={{ position: "absolute", left: 980, top: 520, display: "flex", alignItems: "center", gap: 28, transform: `scale(${btn * press})`, transformOrigin: "left center" }}>
        <div style={{ padding: "22px 46px", background: clicked ? "#6b6b6b" : "#e62117", color: "#fff", fontFamily: font("body"), fontWeight: 800, fontSize: 56, borderRadius: 18, border: `6px solid ${INK}`, boxShadow: `8px 8px 0 ${INK}` }}>
          {clicked ? "ĐÃ ĐĂNG KÝ" : "ĐĂNG KÝ"}
        </div>
        <svg width={92} height={92} viewBox="0 0 100 100" style={{ transform: `rotate(${bell}deg)`, opacity: clicked ? 1 : 0.35 }}>
          <path d="M50 10 C30 10 22 28 22 46 L22 64 L12 76 L88 76 L78 64 L78 46 C78 28 70 10 50 10 Z" fill="#ffd166" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <circle cx={50} cy={84} r={9} fill="#ffd166" stroke={INK} strokeWidth={6} />
        </svg>
      </div>
      {f > buttonAt + 4 && f < clickAt + 30 && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d={`M ${cursorX} ${cursorY} l 0 64 l 16 -16 l 14 30 l 12 -6 l -14 -30 l 22 0 Z`} fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        </svg>
      )}
      <div style={{ position: "absolute", left: 980, top: 300, fontFamily: font("title"), fontWeight: 900, fontSize: 110, color: textColor, opacity: ip(f, [buttonAt + 50, buttonAt + 70], [0, 1]) }}>{line}</div>
      {name && <div style={{ position: "absolute", left: 985, top: 700, fontFamily: font("body"), fontWeight: 800, fontSize: 40, color: accent, opacity: btn }}>{name}</div>}
      <Sfx id="pop" at={buttonAt} volume={0.6} />
      <Sfx id="pop" at={clickAt} volume={0.5} rate={1.4} />
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
