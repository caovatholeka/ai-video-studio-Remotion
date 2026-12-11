// HÀNH ĐỘNG CÓ LỰC + PHẢN ỨNG — dùng chung cho mọi mô típ (đánh, chém, quật, đấm, ném, đập; bị văng, ngã, giật lùi, giật mình).
// Nguyên tắc hoạt hình: LẤY ĐÀ (chậm) → RA ĐÒN (rất nhanh, 3–5 frame) → DƯ ÂM (chậm lại) → về tư thế nghỉ.
// Bên bị tác động phản ứng ĐÚNG frame chạm (`impact`) — cùng frame đó rung máy, loé sáng, chèn tiếng (skill dao-dien-hinh-anh mục 1).
//
//   const hit = cueAt("canh", 2, 0.4);                                   // frame chạm, gắn theo lời
//   const a = actionBeat(f, { at: hit, kind: "quetNgang" });             // người ra đòn
//   const r = reaction(f, { at: hit, kind: "vang", dir: 1 });            // người bị đánh (dir = hướng bị đẩy: 1 sang phải)
//   <Puppet pose={a.pose} hold="staff" itemAngle={a.itemAngle} … />
//   <Puppet pose={r.pose} x={x0 + r.dx * scale} y={g + r.dy * scale} rotate={r.rotate} … />
//   const s = shake(f, hit, 14, 18);  <ImpactFlash f={f} at={hit} x y />  + sfx tại giây của `hit`
import { clamp, easeIn, easeOut, ip, lerp } from "../../core/anim";
import { mixPose, Pose, POSES, PoseName } from "./poses";

const P = (p: Partial<Pose>): Pose => ({ ...POSES.dung, ...p });

// Mỗi kiểu đòn: tư thế lấy đà → tư thế lúc chạm → tư thế dư âm, kèm góc vật cầm (itemAngle) từng giai đoạn.
const STRIKES = {
  // chém/bổ từ trên xuống (kiếm, rìu, búa, roi)
  chemXuong: {
    windup: P({ lean: -8, head: -6, fShoulder: 165, fElbow: 50, bShoulder: 20, bElbow: 50, fHip: 10, bHip: -14 }),
    hit: P({ lean: 20, head: 6, fShoulder: 60, fElbow: -4, bShoulder: -20, bElbow: 40, fHip: 30, fKnee: 22, bHip: -26, bKnee: 10 }),
    follow: P({ lean: 26, head: 10, fShoulder: 22, fElbow: 0, bShoulder: -30, bElbow: 40, fHip: 32, fKnee: 26, bHip: -26, bKnee: 10 }),
    item: [20, -10, -20],
  },
  // quét ngang (gậy, tre, roi dài, cành cây): tay đưa từ sau ra trước
  quetNgang: {
    windup: P({ lean: -10, head: -4, fShoulder: -70, fElbow: 30, bShoulder: -30, bElbow: 40, fHip: -6, bHip: -20, bKnee: 12 }),
    hit: P({ lean: 16, fShoulder: 92, fElbow: 0, bShoulder: 40, bElbow: 60, fHip: 26, fKnee: 18, bHip: -24, bKnee: 10 }),
    follow: P({ lean: 18, fShoulder: 140, fElbow: 10, bShoulder: 60, bElbow: 60, fHip: 26, fKnee: 18, bHip: -24, bKnee: 10 }),
    item: [-40, 0, 20],
  },
  // đấm thẳng
  dam: {
    windup: P({ lean: -6, fShoulder: 10, fElbow: 135, bShoulder: 50, bElbow: 100, fHip: 10, bHip: -18, bKnee: 10 }),
    hit: P({ lean: 16, fShoulder: 92, fElbow: 0, bShoulder: 20, bElbow: 110, fHip: 26, fKnee: 16, bHip: -26, bKnee: 8 }),
    follow: P({ lean: 12, fShoulder: 85, fElbow: 10, bShoulder: 25, bElbow: 110, fHip: 24, fKnee: 16, bHip: -24, bKnee: 8 }),
    item: [0, 0, 0],
  },
  // ném (đá, giáo, quả bóng) — vật rời tay ở frame chạm: tự vẽ vật bay từ tay (puppetHand) sau `impact`
  nem: {
    windup: P({ lean: -12, head: -6, fShoulder: 175, fElbow: 80, bShoulder: 60, bElbow: 20, fHip: 8, bHip: -22, bKnee: 14 }),
    hit: P({ lean: 18, fShoulder: 75, fElbow: 5, bShoulder: -10, bElbow: 30, fHip: 28, fKnee: 20, bHip: -26, bKnee: 10 }),
    follow: P({ lean: 24, head: 6, fShoulder: 30, fElbow: 5, bShoulder: -20, bElbow: 30, fHip: 30, fKnee: 22, bHip: -26, bKnee: 10 }),
    item: [0, 0, 0],
  },
  // đâm thẳng (giáo, kiếm, gậy chọc)
  dam2: {
    windup: P({ lean: -8, fShoulder: 40, fElbow: 120, bShoulder: 40, bElbow: 110, fHip: 8, bHip: -20, bKnee: 12 }),
    hit: P({ lean: 22, fShoulder: 95, fElbow: -2, bShoulder: 75, bElbow: 30, fHip: 32, fKnee: 22, bHip: -30, bKnee: 6 }),
    follow: P({ lean: 22, fShoulder: 92, fElbow: 0, bShoulder: 70, bElbow: 30, fHip: 32, fKnee: 22, bHip: -30, bKnee: 6 }),
    item: [-80, -88, -88],
  },
} satisfies Record<string, { windup: Pose; hit: Pose; follow: Pose; item: [number, number, number] }>;
export type StrikeKind = keyof typeof STRIKES;

export type ActionBeat = { pose: Pose; itemAngle: number; impact: boolean; phase: "nghi" | "layDa" | "raDon" | "duAm" | "ve" };

// at = frame CHẠM. windup = số frame lấy đà, strike = số frame ra đòn (nhanh), follow = dư âm, recover = về nghỉ.
export const actionBeat = (
  f: number,
  o: { at: number; kind: StrikeKind; rest?: Pose | PoseName; windup?: number; strike?: number; follow?: number; recover?: number },
): ActionBeat => {
  const s = STRIKES[o.kind];
  const rest = typeof o.rest === "string" ? POSES[o.rest] : o.rest ?? POSES.thuThe;
  const { at, windup = 14, strike = 4, follow = 10, recover = 16 } = o;
  const t0 = at - strike - windup; // bắt đầu lấy đà
  const t1 = at - strike; // lấy đà xong, giữ một nhịp rồi ra đòn
  const [iw, ih, ifo] = s.item;
  if (f < t0) return { pose: rest, itemAngle: 0, impact: false, phase: "nghi" };
  if (f < t1) {
    const u = easeOut(clamp((f - t0) / windup, 0, 1));
    return { pose: mixPose(rest, s.windup, u), itemAngle: lerp(0, iw, u), impact: false, phase: "layDa" };
  }
  if (f < at) {
    const u = easeIn(clamp((f - t1) / strike, 0, 1));
    return { pose: mixPose(s.windup, s.hit, u), itemAngle: lerp(iw, ih, u), impact: false, phase: "raDon" };
  }
  if (f < at + follow) {
    const u = easeOut(clamp((f - at) / follow, 0, 1));
    return { pose: mixPose(s.hit, s.follow, u), itemAngle: lerp(ih, ifo, u), impact: f === at, phase: "duAm" };
  }
  const u = easeOut(clamp((f - at - follow) / recover, 0, 1));
  return { pose: mixPose(s.follow, rest, u), itemAngle: lerp(ifo, 0, u), impact: false, phase: u < 1 ? "ve" : "nghi" };
};

// Nhiều đòn liên tiếp (đánh túi bụi): lấy đòn gần nhất theo frame.
export const actionCombo = (f: number, hits: number[], o: Omit<Parameters<typeof actionBeat>[1], "at">) => {
  const at = hits.find((h, i) => f < h + (o.follow ?? 10) || i === hits.length - 1) ?? hits[0];
  const i = hits.indexOf(at);
  const gap = i > 0 ? at - hits[i - 1] - (o.follow ?? 10) : Infinity;
  return actionBeat(f, { ...o, at, windup: Math.min(o.windup ?? 14, Math.max(4, gap - (o.strike ?? 4))) });
};

// ── PHẢN ỨNG của bên bị tác động ──
// dx, dy: độ dời (UNIT → nhân scale ra px). rotate: độ, truyền vào Puppet `rotate` (xoay quanh điểm chạm đất).
export type ReactionKind = "vang" | "nga" | "giatLui" | "giatMinh" | "omDau" | "khuyuXuong";
export type Reaction = { pose: Pose; dx: number; dy: number; rotate: number; down: boolean };

const R = {
  bi: P({ lean: -22, head: -14, fShoulder: 110, fElbow: 40, bShoulder: 130, bElbow: 40, fHip: 30, fKnee: 30, bHip: 10, bKnee: 40 }),
  nam: P({ lean: 0, head: -10, fShoulder: 150, fElbow: 20, bShoulder: 170, bElbow: 20, fHip: 10, fKnee: 20, bHip: -6, bKnee: 10 }),
  giatMinh: P({ lean: -12, head: -10, fShoulder: 95, fElbow: 70, bShoulder: 110, bElbow: 70, fHip: 6, fKnee: 8, bHip: -10, bKnee: 8 }),
  omDau: P({ lean: 10, head: 14, fShoulder: 150, fElbow: 145, bShoulder: 150, bElbow: 145, fHip: 8, fKnee: 10, bHip: -8, bKnee: 10 }),
  quy: P({ lean: 30, head: 18, fShoulder: 20, fElbow: 30, bShoulder: 10, bElbow: 30, fHip: 85, fKnee: 95, bHip: 80, bKnee: 100 }),
};

// at = frame bị chạm. dir = hướng bị đẩy (1 = sang phải màn hình, -1 = sang trái). power 0..2 (mặc định 1).
// rest = tư thế trước khi bị chạm (mặc định thủ thế).
export const reaction = (f: number, o: { at: number; kind: ReactionKind; dir?: 1 | -1; power?: number; rest?: Pose | PoseName }): Reaction => {
  const rest = typeof o.rest === "string" ? POSES[o.rest] : o.rest ?? POSES.thuThe;
  const dir = o.dir ?? 1;
  const pw = o.power ?? 1;
  const t = f - o.at;
  const none: Reaction = { pose: rest, dx: 0, dy: 0, rotate: 0, down: false };
  if (t < 0) return none;
  switch (o.kind) {
    case "vang": {
      // bị hất văng: bay theo cung, xoay dần rồi nằm sóng soài trên đất
      const fly = 16 + 6 * pw;
      const u = clamp(t / fly, 0, 1);
      const dist = 520 * pw;
      const landed = t >= fly;
      const slide = landed ? ip(t, [fly, fly + 10], [0, 60 * pw], easeOut) : 0;
      return {
        pose: landed ? mixPose(R.bi, R.nam, clamp((t - fly) / 8, 0, 1)) : R.bi,
        dx: dir * (dist * easeOut(u) + slide),
        dy: -Math.sin(Math.PI * u) * 260 * pw - 90 * clamp((t - fly + 4) / 6, 0, 1), // -90: khi nằm, nửa bề dày thân nằm trên mặt đất
        rotate: dir * ip(t, [0, fly], [0, 88], easeOut),
        down: landed,
      };
    }
    case "nga": {
      // ngã ngửa tại chỗ
      const u = ip(t, [0, 12], [0, 1], easeIn);
      return { pose: mixPose(R.bi, R.nam, u), dx: dir * 90 * u * pw, dy: -90 * u, rotate: dir * 88 * u, down: u >= 1 };
    }
    case "giatLui": {
      // loạng choạng lùi rồi đứng vững lại
      const back = ip(t, [0, 6, 24], [0, 1, 1], easeOut);
      const rec = ip(t, [10, 30], [0, 1], easeOut);
      return { pose: mixPose(mixPose(rest, R.bi, back * 0.7), rest, rec), dx: dir * 160 * pw * back, dy: 0, rotate: dir * 10 * back * (1 - rec), down: false };
    }
    case "giatMinh": {
      // giật nảy người vì sợ / bất ngờ, rồi co lại
      const jump = Math.sin(Math.PI * clamp(t / 10, 0, 1)) * 60 * pw;
      const u = ip(t, [0, 4], [0, 1], easeOut);
      return { pose: mixPose(rest, R.giatMinh, u), dx: dir * 30 * u, dy: -jump, rotate: dir * 6 * u, down: false };
    }
    case "omDau": {
      const u = ip(t, [0, 6], [0, 1], easeOut);
      return { pose: mixPose(rest, R.omDau, u), dx: dir * 40 * u, dy: 0, rotate: 0, down: false };
    }
    case "khuyuXuong": {
      // khuỵu gối, gục xuống (kiệt sức, đầu hàng, đau đớn)
      const u = ip(t, [0, 14], [0, 1], easeIn);
      return { pose: mixPose(rest, R.quy, u), dx: 0, dy: 0, rotate: 0, down: u >= 1 };
    }
  }
};

// Độ sáng loé tại điểm chạm (0..1) — dùng cho vòng loé/tia trắng; ImpactFlash trong kit/effects/transform.tsx vẽ sẵn.
export const impactPulse = (f: number, at: number, dur = 8) => (f < at || f > at + dur ? 0 : 1 - (f - at) / dur);
