// SÂN KHẤU CHÂN DUNG: kể bối cảnh / quan hệ nhân vật (ai giết ai, ai cầu cứu ai, ai kế vị…).
// Tối đa 3 ô (trái / giữa / phải). Mỗi nhân vật: hiện ra, đổi nét mặt, bị gạch đỏ & chuyển xám (mất/bại), giơ kiếm.
// Kèm dấu năm, mũi tên/vật bay giữa các ô, nhãn đích (vd "NAM HÁN"). Mọi mốc là FRAME TỪ ĐẦU CẢNH —
// hãy lấy từ cues: sec(getScene(id).cues[i].from) để hình đi theo lời.
import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { FaceType } from "react-peeps";
import { BustSvg, HoldItem } from "../characters/bust/Bust";
import type { CostumeDef, CostumeId } from "../characters/bust/costumes";
import { ip } from "../core/anim";
import { font } from "../core/fonts";
import { INK } from "../core/palettes";
import { PaperBg } from "../scenery/paper";
import { Icon } from "../props/props";
import { Stamp } from "../dialogue/dialogue";
import { Sfx } from "../audio/sfx";

export type StagePerson = {
  slot: 0 | 1 | 2; // 0 trái, 1 giữa, 2 phải
  costume: CostumeId | CostumeDef;
  name: string;
  role?: string;
  appearAt: number;
  flip?: boolean; // mặc định: ô trái nhìn phải, ô phải nhìn trái
  face?: FaceType;
  faces?: Array<{ at: number; face: FaceType }>; // đổi nét mặt theo thời gian
  fallAt?: number; // gạch đỏ + chuyển xám
  raiseAt?: number; // giơ vũ khí
  hold?: HoldItem;
};
export type StageThrow = { from: 0 | 1 | 2; to: 0 | 1 | 2 | "corner"; at: number; dur?: number; icon: string }; // vật bay (thư, mũi tên…)

const SLOT_X = [380, 960, 1540];

export const PortraitStage: React.FC<{
  people: StagePerson[];
  stamps?: Array<{ at: number; text: string; sub?: string; x: number; y: number }>;
  throws?: StageThrow[];
  corner?: { text: string; color?: string; at: number; flagText?: string }; // nhãn góc phải trên (đích của vật bay)
  bg?: string;
}> = ({ people, stamps = [], throws = [], corner, bg }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <PaperBg color={bg} />
      {people.map((p, i) => {
        const up = spring({ frame: f - p.appearAt, fps, config: { damping: 14, mass: 0.8 } });
        if (f < p.appearAt) return null;
        const face = (p.faces ?? []).filter((x) => f >= x.at).pop()?.face ?? p.face;
        const fallen = p.fallAt !== undefined && f >= p.fallAt;
        const gray = p.fallAt !== undefined ? ip(f, [p.fallAt, p.fallAt + 18], [0, 1]) : 0;
        const slash = p.fallAt !== undefined ? ip(f, [p.fallAt + 4, p.fallAt + 14], [0, 1]) : 0;
        const raise = p.raiseAt !== undefined ? spring({ frame: f - p.raiseAt, fps, config: { damping: 12 } }) : undefined;
        const flip = p.flip ?? p.slot === 2;
        const x = SLOT_X[p.slot];
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: x - 230, top: 105, width: 460, height: 600, borderRadius: 30, background: "#fbf4e2", border: `8px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, overflow: "hidden", transform: `translateY(${(1 - up) * 700}px) rotate(${fallen ? ip(f, [p.fallAt!, p.fallAt! + 14], [0, -3]) : 0}deg)`, filter: `grayscale(${gray}) brightness(${1 - gray * 0.15})` }}>
              <div style={{ position: "absolute", left: -20, top: 40 }}>
                <BustSvg costume={p.costume} face={face} flip={flip} raise={raise} hold={p.hold ?? "sword"} width={500} />
              </div>
            </div>
            <div style={{ position: "absolute", left: x - 230, top: 105, width: 460, height: 600, pointerEvents: "none", transform: `translateY(${(1 - up) * 700}px) rotate(${fallen ? ip(f, [p.fallAt!, p.fallAt! + 14], [0, -3]) : 0}deg)` }}>
              {slash > 0 && (
                <svg width={460} height={600} style={{ position: "absolute", left: -8, top: -8 }}>
                  <line x1={40} y1={40} x2={40 + 380 * slash} y2={40 + 520 * slash} stroke="#c0392b" strokeWidth={26} strokeLinecap="round" />
                  {slash > 0.5 && <line x1={420} y1={40} x2={420 - 380 * (slash * 2 - 1)} y2={40 + 520 * (slash * 2 - 1)} stroke="#c0392b" strokeWidth={26} strokeLinecap="round" />}
                </svg>
              )}
            </div>
            <div style={{ position: "absolute", left: x - 260, top: 728, width: 520, textAlign: "center", transform: `translateY(${(1 - up) * 300}px)` }}>
              <div style={{ display: "inline-block", padding: "8px 24px", background: fallen ? "#555" : "#b23a2b", color: "#fff", fontFamily: font("title"), fontWeight: 900, fontSize: 44, border: `5px solid ${INK}`, borderRadius: 10 }}>{p.name}</div>
              {p.role && <div style={{ marginTop: 8, fontFamily: font("body"), fontWeight: 700, fontSize: 30, color: "#3b2f25" }}>{p.role}</div>}
            </div>
            {p.fallAt !== undefined && <Sfx id="dong-dau" at={p.fallAt + 4} volume={0.7} />}
            <Sfx id="vut-chuyen-canh" at={p.appearAt} volume={0.35} />
          </React.Fragment>
        );
      })}
      {throws.map((t, i) => {
        const dur = t.dur ?? 30;
        if (f < t.at || f > t.at + dur + 6) return null;
        const p = ip(f, [t.at, t.at + dur], [0, 1]);
        const x0 = SLOT_X[t.from], y0 = 380;
        const x1 = t.to === "corner" ? 1700 : SLOT_X[t.to], y1 = t.to === "corner" ? 110 : 380;
        const x = x0 + (x1 - x0) * p, y = y0 + (y1 - y0) * p - Math.sin(Math.PI * p) * 160;
        return (
          <svg key={i} width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <Icon name={t.icon} x={x} y={y} size={110} rotate={p * 20 - 10} />
          </svg>
        );
      })}
      {corner && (
        <div style={{ position: "absolute", right: 60, top: 16, zIndex: 5, display: "flex", alignItems: "center", gap: 16, opacity: ip(f, [corner.at, corner.at + 10], [0, 1]) }}>
          <div style={{ padding: "10px 26px", background: corner.color ?? "#2f4a6b", color: "#fff", fontFamily: font("title"), fontWeight: 900, fontSize: 52, border: `6px solid ${INK}`, borderRadius: 12, boxShadow: `8px 8px 0 ${INK}` }}>
            {corner.flagText ? <span style={{ fontFamily: "'Microsoft YaHei', serif", marginRight: 14 }}>{corner.flagText}</span> : null}
            {corner.text}
          </div>
        </div>
      )}
      {stamps.map((s, i) => (
        <React.Fragment key={i}>
          <Stamp at={s.at} text={s.text} sub={s.sub} x={s.x} y={s.y} />
          <Sfx id="dong-dau" at={s.at + 6} volume={0.6} />
        </React.Fragment>
      ))}
    </AbsoluteFill>
  );
};
