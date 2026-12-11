// Chữ trên màn hình (HTML, đặt NGOÀI svg cảnh): bong bóng thoại, khung dẫn truyện, phụ đề (có karaoke), nhãn, tên nhân vật, thẻ tiêu đề.
import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ip } from "../core/anim";
import { INK } from "../core/palettes";
import { font } from "../core/fonts";
import { splitCue } from "./oneLine";

// ─── Bong bóng thoại ───
// variant: speech (nói) | think (nghĩ, đuôi chấm tròn) | shout (hét, rung, viền dày) | whisper (thì thầm, viền đứt)
export type BubbleVariant = "speech" | "think" | "shout" | "whisper";
export const SpeechBubble: React.FC<{
  from: number;
  to: number;
  text: string;
  speaker?: string;
  x: number; // tâm ngang bong bóng
  y: number; // mép dưới bong bóng
  tailX: number; // điểm đuôi chỉ vào (miệng nhân vật — tính bằng toScreen)
  tailY: number;
  maxWidth?: number;
  variant?: BubbleVariant;
  fontName?: string;
  bg?: string;
}> = ({ from, to, text, speaker, x, y, tailX, tailY, maxWidth = 760, variant = "speech", fontName = "comic", bg = "#fff" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < from || frame > to) return null;
  const pop = spring({ frame: frame - from, fps, config: { damping: 10, mass: 0.55 } });
  const out = ip(frame, [to - 7, to], [1, 0]);
  const scale = pop * (0.8 + 0.2 * out);
  const shout = variant === "shout";
  const jitter = shout ? Math.sin(frame * 2.1) * 3 : 0;
  const words = text.split(" ");
  const shown = Math.floor(ip(frame, [from + 4, from + 4 + words.length * 3], [0, words.length]));
  const base = 40;
  const bx = x + Math.max(-maxWidth * 0.32, Math.min(maxWidth * 0.32, tailX - x));
  const tail = (inset: number) =>
    `${bx - base + inset},${y - 6 - inset} ${bx + base - inset},${y - 6 - inset} ${tailX + (bx - tailX) * (inset / 300)},${tailY + (y - tailY) * (inset / 300)}`;
  const border = variant === "whisper" ? `6px dashed ${INK}` : `${shout ? 10 : 7}px solid ${INK}`;
  return (
    <AbsoluteFill style={{ opacity: out, pointerEvents: "none" }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${scale})`, transformOrigin: `${tailX}px ${tailY}px` }}>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          {variant === "think" ? (
            [0.25, 0.5, 0.75].map((t, i) => (
              <circle key={i} cx={tailX + (bx - tailX) * t} cy={tailY + (y - tailY) * t} r={8 + i * 8} fill={bg} stroke={INK} strokeWidth={6} />
            ))
          ) : (
            <polygon points={tail(0)} fill={INK} stroke={INK} strokeWidth={14} strokeLinejoin="round" />
          )}
        </svg>
        <div
          style={{
            position: "absolute",
            left: x + jitter,
            top: y,
            transform: `translate(-50%, -100%) rotate(${shout ? -2 : 0}deg)`,
            maxWidth,
            width: "max-content",
            padding: "22px 36px 26px",
            background: bg,
            border,
            borderRadius: variant === "think" ? 90 : shout ? 18 : 48,
            boxShadow: shout ? `10px 10px 0 ${INK}` : undefined,
            fontFamily: font(fontName),
            fontSize: shout ? 60 : variant === "whisper" ? 46 : 54,
            fontStyle: variant === "whisper" ? "italic" : "normal",
            lineHeight: 1.15,
            color: INK,
            textAlign: "center",
          }}
        >
          {speaker && (
            <div style={{ position: "absolute", left: 28, top: -30, padding: "2px 16px", background: "#d9a43c", border: `5px solid ${INK}`, borderRadius: 10, fontFamily: font("body"), fontWeight: 800, fontSize: 26, fontStyle: "normal" }}>
              {speaker}
            </div>
          )}
          {words.map((wd, i) => (
            <span key={i} style={{ opacity: i < shown ? 1 : 0 }}>
              {wd}{" "}
            </span>
          ))}
        </div>
        {variant !== "think" && (
          <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
            <polygon points={tail(12)} fill={bg} />
          </svg>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ─── Khung dẫn truyện kiểu truyện tranh (góc trên) ───
export const CaptionBox: React.FC<{ from: number; to: number; text: string; x?: number; y?: number; maxWidth?: number; bg?: string; fontName?: string }> = ({
  from,
  to,
  text,
  x = 60,
  y = 60,
  maxWidth = 760,
  bg = "#f8e08e",
  fontName = "comic",
}) => {
  const frame = useCurrentFrame();
  if (frame < from || frame > to) return null;
  const o = Math.min(ip(frame, [from, from + 6], [0, 1]), ip(frame, [to - 6, to], [1, 0]));
  const chars = Math.floor(ip(frame, [from + 3, from + 3 + text.length * 0.9], [0, text.length]));
  return (
    <div style={{ position: "absolute", left: x, top: y, maxWidth, opacity: o, padding: "16px 26px", background: bg, border: `6px solid ${INK}`, boxShadow: `8px 8px 0 ${INK}`, fontFamily: font(fontName), fontSize: 44, lineHeight: 1.2, color: INK }}>
      <span>{text.slice(0, chars)}</span>
      <span style={{ opacity: 0 }}>{text.slice(chars)}</span>
    </div>
  );
};

// ─── Phụ đề ───
// cues: mốc khung hình TUYỆT ĐỐI. words (tuỳ chọn, từ Whisper): tô sáng từng từ kiểu karaoke.
export type Cue = { start: number; end: number; text: string; words?: Array<{ text: string; start: number; end: number }>; voiceFile?: string; voiceFrames?: number };
// PHỤ ĐỀ MỘT DÒNG: câu dài được chia thành nhiều dòng ≤ maxChars (kit/dialogue/oneLine.ts), hiện lần lượt đúng lúc đọc.
export const Subtitles: React.FC<{ cues: Cue[]; fontName?: string; size?: number; highlight?: string; bottom?: number; maxChars?: number }> = ({
  cues,
  fontName = "body",
  size = 46,
  highlight = "#ffd166",
  bottom = 56,
  maxChars = 44,
}) => {
  const frame = useCurrentFrame();
  const cue = cues.find((c) => frame >= c.start && frame < c.end);
  const parts = React.useMemo(() => (cue ? splitCue(cue, maxChars) : []), [cue, maxChars]);
  if (!cue || !cue.text.trim()) return null;
  const part = parts.find((p) => frame >= p.start && frame < p.end) ?? parts[parts.length - 1];
  // mờ vào/ra chỉ ở đầu và cuối CÂU; giữa các đoạn đổi chữ ngay (đọc liền mạch)
  const opacity = Math.min(ip(frame, [cue.start, cue.start + 5], [0, 1]), ip(frame, [cue.end - 5, cue.end], [1, 0]));
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: bottom, pointerEvents: "none" }}>
      <div style={{ opacity, whiteSpace: "nowrap", padding: "10px 28px", borderRadius: 12, background: "rgba(18,14,10,0.62)", color: "#fff", fontFamily: font(fontName), fontWeight: 700, fontSize: size, lineHeight: 1.25, textAlign: "center", textShadow: "0 2px 4px rgba(0,0,0,0.6)" }}>
        {part.words.map((wd, i) => (
          <span key={i} style={{ color: cue.words && frame >= wd.start ? highlight : "#fff" }}>
            {wd.text}
            {i < part.words.length - 1 ? " " : ""}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ─── Nhãn chú thích kiểu con dấu, có mũi tên ───
export const Tag: React.FC<{ from: number; to: number; x: number; y: number; text: string; arrow?: "up" | "down" | "left" | "right"; color?: string; bg?: string }> = ({
  from,
  to,
  x,
  y,
  text,
  arrow,
  color = "#7d2419",
  bg = "#f8eed6",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < from || frame > to) return null;
  const pop = spring({ frame: frame - from, fps, config: { damping: 11, mass: 0.6 } });
  const out = ip(frame, [to - 8, to], [1, 0]);
  const b = Math.sin((frame - from) / 4) * 10;
  const rot = { up: 0, right: 90, down: 180, left: 270 }[arrow ?? "up"];
  const off = arrow === "up" || arrow === "left" ? -b : b;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${pop * (0.85 + 0.15 * out)}) rotate(-3deg)`, transformOrigin: "left center", opacity: out, display: "flex", alignItems: "center", gap: 18, padding: "12px 26px", background: bg, border: `6px solid ${INK}`, borderRadius: 12, boxShadow: `8px 8px 0 ${INK}`, fontFamily: font("body"), fontWeight: 800, fontSize: 44, letterSpacing: 2, color }}>
      {arrow && (
        <svg width={44} height={56} viewBox="0 0 44 56" style={{ transform: `${arrow === "up" || arrow === "down" ? `translateY(${off}px)` : `translateX(${off}px)`} rotate(${rot}deg)` }}>
          <path d="M22 4 L40 26 L28 26 L28 52 L16 52 L16 26 L4 26 Z" fill="#b23a2b" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        </svg>
      )}
      {text}
    </div>
  );
};

// ─── Tên nhân vật (lower third) trượt vào từ trái ───
export const LowerThird: React.FC<{ from: number; to: number; name: string; title?: string; color?: string; x?: number; y?: number; fontName?: string }> = ({
  from,
  to,
  name,
  title,
  color = "#b23a2b",
  x = 80,
  y = 760,
  fontName = "title",
}) => {
  const frame = useCurrentFrame();
  if (frame < from || frame > to) return null;
  const inX = ip(frame, [from, from + 12], [-700, 0], (t) => 1 - Math.pow(1 - t, 3));
  const o = ip(frame, [to - 8, to], [1, 0]);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translateX(${inX}px)`, opacity: o }}>
      <div style={{ display: "inline-block", padding: "10px 28px", background: color, color: "#fff", fontFamily: font(fontName), fontWeight: 900, fontSize: 56, border: `6px solid ${INK}` }}>{name}</div>
      {title && <div style={{ display: "block", width: "max-content", marginTop: -6, padding: "6px 22px", background: "#f8eed6", color: INK, fontFamily: font("body"), fontWeight: 700, fontSize: 30, border: `6px solid ${INK}` }}>{title}</div>}
    </div>
  );
};

// ─── Thẻ tiêu đề (mở đầu / chương) ───
export const TitleCard: React.FC<{ title: string; subtitle?: string; fontName?: string; color?: string; accent?: string; at?: number; size?: number; top?: number }> = ({
  title,
  subtitle,
  fontName = "title",
  color = INK,
  accent = "#7d2419",
  at = 0,
  size = 150,
  top, // đặt số px để neo tiêu đề ở phía trên thay vì giữa khung
}) => {
  const frame = useCurrentFrame() - at;
  return (
    <AbsoluteFill style={{ justifyContent: top === undefined ? "center" : "flex-start", paddingTop: top, alignItems: "center", flexDirection: "column", pointerEvents: "none" }}>
      <div style={{ fontFamily: font(fontName), fontWeight: 900, fontSize: size, letterSpacing: 6, color, whiteSpace: "pre", textAlign: "center", lineHeight: 1.1 }}>
        {title.split("").map((ch, i) => {
          const t = ip(frame, [6 + i * 2, 20 + i * 2], [0, 1], (x) => 1 - Math.pow(1 - x, 3));
          return (
            <span key={i} style={{ display: "inline-block", opacity: t, transform: `translateY(${(1 - t) * 40}px)`, filter: `blur(${(1 - t) * 8}px)` }}>
              {ch}
            </span>
          );
        })}
      </div>
      {subtitle && (
        <div style={{ marginTop: 26, opacity: ip(frame, [30 + title.length * 2, 50 + title.length * 2], [0, 1]), fontFamily: font("body"), fontWeight: 700, fontSize: size * 0.33, letterSpacing: 6, color: accent }}>{subtitle}</div>
      )}
    </AbsoluteFill>
  );
};

// ─── Con dấu đỏ đóng xuống (năm, chữ ký, "TUYỆT MẬT") ───
export const Stamp: React.FC<{ at: number; text: string; sub?: string; x: number; y: number; color?: string; rotate?: number }> = ({ at, text, sub, x, y, color = "#b23a2b", rotate = -8 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at) return null;
  const s = spring({ frame: frame - at, fps, config: { damping: 9, mass: 0.7 } });
  return (
    <div style={{ position: "absolute", left: x, top: y, padding: "14px 26px", background: color, border: "8px solid rgba(0,0,0,0.25)", borderRadius: 16, transform: `rotate(${rotate}deg) scale(${2.4 - 1.4 * s})`, opacity: Math.min(1, s * 1.5) * 0.93, color: "#f8eed6", textAlign: "center", fontFamily: font("title"), fontWeight: 900, lineHeight: 1 }}>
      <div style={{ fontSize: 76 }}>{text}</div>
      {sub && <div style={{ fontSize: 26, fontFamily: font("body"), fontWeight: 800, letterSpacing: 3, marginTop: 6 }}>{sub}</div>}
    </div>
  );
};
