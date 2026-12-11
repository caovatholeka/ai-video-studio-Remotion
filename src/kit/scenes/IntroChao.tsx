// CẢNH MỞ ĐẦU CHUẨN: người dẫn chuyện (host) vẫy tay chào + thẻ "HÔM NAY" giới thiệu chủ đề + tên kênh.
// Lời chào nằm trong kichban.json (cues của cảnh). Host tự "nói" trong lúc có lời (talkWindows).
// Mẫu lời & host theo mô típ: src/kit/motifs.ts (intro). Tên kênh: channel.config.json.
import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { FaceType } from "react-peeps";
import { BustSvg } from "../characters/bust/Bust";
import type { CostumeId } from "../characters/bust/costumes";
import { ip } from "../core/anim";
import { font } from "../core/fonts";
import { INK } from "../core/palettes";
import { Particles } from "../effects/effects";
import CHANNEL from "../../../channel.config.json";

export const IntroChao: React.FC<{
  host: CostumeId;
  hostFace?: FaceType;
  topic: string; // tên chủ đề lớn trên thẻ
  sub?: string; // dòng phụ (năm, thể loại…)
  topicAt?: number; // frame thẻ chủ đề bật ra
  talkWindows?: Array<[number, number]>; // khoảng frame host đang nói (lấy từ cues)
  bg?: string; // màu nền chính
  accent?: string;
  textColor?: string;
  titleFont?: string;
  backdrop?: React.ReactNode; // lớp nền SVG riêng (núi, phòng…) — tuỳ chọn
  particles?: "dust" | "sparkle" | "petal" | "firefly" | "leaf" | "bubble" | "none";
}> = ({ host, hostFace = "SmileBig", topic, sub, topicAt = 75, talkWindows = [], bg = "#efe2c4", accent = "#b23a2b", textColor = INK, titleFont = "title", backdrop, particles = "dust" }) => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const enter = spring({ frame: f - 4, fps, config: { damping: 14, mass: 0.8 } });
  const wave = f < 50 ? 0.62 + 0.1 * Math.sin(f / 3.2) : ip(f, [50, 64], [0.62, 0]);
  const talking = talkWindows.some(([a, b]) => f >= a && f < b);
  const card = spring({ frame: f - topicAt, fps, config: { damping: 13, mass: 0.7 } });
  const out = ip(f, [durationInFrames - 12, durationInFrames], [1, 0.96]);
  const name = (CHANNEL as { name?: string }).name?.trim();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 65% 40%, #fbf4e2, ${bg} 62%)`, transform: `scale(${out})` }}>
      {backdrop && <svg width={1920} height={1080} style={{ position: "absolute" }}>{backdrop}</svg>}
      {particles !== "none" && (
        <svg width={1920} height={1080} style={{ position: "absolute" }}>
          <Particles kind={particles} count={30} color={textColor} />
        </svg>
      )}
      {name && (
        <div style={{ position: "absolute", left: 60, top: 50, padding: "8px 22px", background: accent, color: "#fff", fontFamily: font("body"), fontWeight: 800, fontSize: 34, letterSpacing: 2, border: `5px solid ${INK}`, borderRadius: 12, opacity: enter }}>
          {name.toUpperCase()}
        </div>
      )}
      <div style={{ position: "absolute", left: 90, bottom: -20, transform: `translateY(${(1 - enter) * 500}px)` }}>
        <BustSvg costume={host} face={talking ? hostFace : hostFace} talking={talking} talkFace="Explaining" raise={wave > 0.01 ? wave : undefined} hold="none" width={720} />
      </div>
      <div
        style={{
          position: "absolute",
          right: 110,
          top: 250,
          width: 900,
          padding: "40px 54px 46px",
          background: "#fbf4e2",
          border: `8px solid ${INK}`,
          borderRadius: 26,
          boxShadow: `14px 14px 0 ${INK}`,
          transform: `scale(${card}) rotate(${(1 - card) * -6}deg)`,
          transformOrigin: "left center",
          opacity: Math.min(1, card * 1.4),
        }}
      >
        <div style={{ fontFamily: font("body"), fontWeight: 800, fontSize: 38, letterSpacing: 6, color: accent }}>HÔM NAY</div>
        <div style={{ fontFamily: font(titleFont), fontWeight: 900, fontSize: 96, lineHeight: 1.05, color: textColor, marginTop: 10 }}>{topic}</div>
        {sub && <div style={{ fontFamily: font("body"), fontWeight: 700, fontSize: 40, color: "#5b4a3a", marginTop: 18 }}>{sub}</div>}
      </div>
    </AbsoluteFill>
  );
};
