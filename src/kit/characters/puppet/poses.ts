// Tư thế cho nhân vật TOÀN THÂN (Puppet). Góc tính bằng độ.
// Quy ước (nhân vật nhìn sang PHẢI):
//   vai/hông = 0 → tay/chân buông thẳng xuống; + = vung ra TRƯỚC.
//   khuỷu (elbow) + = gập cẳng tay ra trước/lên;  gối (knee) + = gập cẳng chân ra SAU.
//   lean + = người đổ về trước;  head + = cúi đầu.
import { lerp } from "../../core/anim";

// Kích thước xương (unit). Chiều cao người ≈ 1000 unit.
export const RIG = { TORSO: 330, THIGH: 200, SHIN: 195, UARM: 165, FARM: 150, HEAD: 0.5 };

const rad = (d: number) => (d * Math.PI) / 180;
// Vị trí đầu gối / mắt cá (so với hông) và điểm thấp nhất của một chân — dùng để bám đất và chống trượt.
export const legLow = (hip: number, knee: number) => {
  const kx = RIG.THIGH * Math.sin(rad(hip));
  const ky = RIG.THIGH * Math.cos(rad(hip));
  const ay = ky + RIG.SHIN * Math.cos(rad(hip - knee));
  const ax = kx + RIG.SHIN * Math.sin(rad(hip - knee));
  return { low: Math.max(ky + 30, ay + 26), kx, ky, ax, ay };
};

export type Pose = {
  lean: number;
  head: number;
  fShoulder: number; // tay phía trước (gần người xem)
  fElbow: number;
  bShoulder: number; // tay phía sau
  bElbow: number;
  fHip: number;
  fKnee: number;
  bHip: number;
  bKnee: number;
};

const P = (p: Partial<Pose>): Pose => ({
  lean: 0, head: 0, fShoulder: 8, fElbow: 10, bShoulder: -6, bElbow: 10, fHip: 4, fKnee: 2, bHip: -4, bKnee: 2, ...p,
});

export const POSES = {
  dung: P({}), // đứng
  chaoTay: P({ fShoulder: 120, fElbow: 50 }), // vẫy tay (thêm dao động bằng waveArm)
  chiTay: P({ fShoulder: 85, fElbow: 5, lean: 3 }), // chỉ tay
  reoHo: P({ fShoulder: 140, fElbow: 20, bShoulder: 150, bElbow: 15, head: -8 }), // hai tay giơ cao
  suyNghi: P({ fShoulder: 35, fElbow: 135, head: 10, bShoulder: 20, bElbow: 80 }), // tay chống cằm
  khoanhTay: P({ fShoulder: 30, fElbow: 100, bShoulder: 30, bElbow: 100 }),
  ngoi: P({ fHip: 90, fKnee: 90, bHip: 85, bKnee: 88, fShoulder: 25, fElbow: 40, bShoulder: 20, bElbow: 40 }), // ngồi ghế
  ngoiBet: P({ fHip: 95, fKnee: 150, bHip: 80, bKnee: 155, lean: 5 }), // ngồi xếp bằng/bệt
  quy: P({ fHip: 85, fKnee: 85, bHip: -5, bKnee: 95, lean: 4 }), // quỳ một gối
  cuiChao: P({ lean: 45, head: 12, fShoulder: 10, bShoulder: 5, fElbow: 5, bElbow: 5 }), // cúi chào
  thuThe: P({ lean: 8, fShoulder: 60, fElbow: 80, bShoulder: 40, bElbow: 90, fHip: 25, fKnee: 22, bHip: -22, bKnee: 18 }), // thủ thế
  dam: P({ lean: 14, fShoulder: 90, fElbow: 0, bShoulder: 30, bElbow: 100, fHip: 22, fKnee: 15, bHip: -25, bKnee: 10 }), // đấm
  giuongKiem: P({ fShoulder: 135, fElbow: 35, bShoulder: 30, bElbow: 60, fHip: 15, fKnee: 10, bHip: -18, bKnee: 10 }), // giương kiếm
  chemXuong: P({ lean: 20, fShoulder: 40, fElbow: -5, bShoulder: -20, bElbow: 40, fHip: 30, fKnee: 25, bHip: -25, bKnee: 10 }), // chém xuống
  nga: P({ lean: -35, head: -15, fShoulder: 120, fElbow: 30, bShoulder: 140, bElbow: 30, fHip: 35, fKnee: 10, bHip: 55, bKnee: 20 }), // ngã ngửa
  soHai: P({ lean: -10, head: -8, fShoulder: 70, fElbow: 120, bShoulder: 60, bElbow: 120, fHip: 8, fKnee: 12, bHip: -10, bKnee: 12 }), // sợ hãi co tay
  chongNanh: P({ fShoulder: 25, fElbow: -95, bShoulder: 25, bElbow: -95 }), // chống nạnh (cẳng tay gập ngược vào hông)
  cuoiNgua: P({ fHip: 62, fKnee: 85, bHip: 58, bKnee: 85, lean: 6, fShoulder: 40, fElbow: 50, bShoulder: 30, bElbow: 60 }), // cưỡi ngựa — dùng anchor="hip" đặt hông lên yên
  giuongCung: P({ lean: -4, fShoulder: 92, fElbow: 0, bShoulder: 88, bElbow: 150, fHip: 14, fKnee: 6, bHip: -16, bKnee: 6 }), // giương cung kéo dây (cầm "bow")
  banCung: P({ lean: -2, fShoulder: 92, fElbow: 0, bShoulder: 70, bElbow: 40, fHip: 14, fKnee: 6, bHip: -16, bKnee: 6 }), // vừa buông dây
  cuoiNguaVungKiem: P({ fHip: 62, fKnee: 85, bHip: 58, bKnee: 85, lean: 10, fShoulder: 150, fElbow: 30, bShoulder: 30, bElbow: 60 }), // cưỡi ngựa + giơ vũ khí
} satisfies Record<string, Pose>;

export type PoseName = keyof typeof POSES;

export const mixPose = (a: Pose, b: Pose, t: number): Pose => {
  const out = {} as Pose;
  (Object.keys(a) as (keyof Pose)[]).forEach((k) => (out[k] = lerp(a[k], b[k], t)));
  return out;
};

// Chu kỳ ĐI BỘ. phase tăng theo frame (vd frame * 0.18 ≈ 1 bước chân / 0.6s).
// Hông = A·sin(phase): khi cos(phase) > 0 chân đang ĐƯA LÊN TRƯỚC (pha vung) → gối GẬP (nhấc chân);
// khi cos < 0 chân đang ĐẠP RA SAU trên mặt đất (pha chống) → gối gần thẳng.
// Gối chân vung LUÔN gập hơn chân trụ → bàn chân vung không bao giờ chạm đất sớm (nguyên nhân trượt chân).
export const walkPose = (phase: number, stride = 1): Pose => {
  const s = Math.sin(phase);
  const kneeF = Math.max(0, Math.cos(phase));
  const kneeB = Math.max(0, Math.cos(phase + Math.PI));
  return P({
    lean: 4,
    fHip: 24 * s * stride,
    bHip: -24 * s * stride,
    fKnee: 6 + 46 * Math.pow(kneeF, 1.4) * stride,
    bKnee: 6 + 46 * Math.pow(kneeB, 1.4) * stride,
    fShoulder: -20 * s * stride,
    bShoulder: 20 * s * stride,
    fElbow: 18,
    bElbow: 18,
  });
};

// Chu kỳ CHẠY. phase tăng nhanh hơn (vd frame * 0.32). Gót chân đá cao ở pha vung, gối hơi chùng ở pha chống.
export const runPose = (phase: number): Pose => {
  const s = Math.sin(phase);
  const kneeF = Math.max(0, Math.cos(phase));
  const kneeB = Math.max(0, Math.cos(phase + Math.PI));
  return P({
    lean: 16,
    head: -6,
    fHip: 42 * s,
    bHip: -42 * s,
    fKnee: 18 + 95 * Math.pow(kneeF, 1.2),
    bKnee: 18 + 95 * Math.pow(kneeB, 1.2),
    fShoulder: -50 * s,
    bShoulder: 50 * s,
    fElbow: 85,
    bElbow: 85,
  });
};

// QUÃNG ĐƯỜNG KHÔNG TRƯỢT: cộng dồn đúng khoảng bàn chân TRỤ bị đẩy lùi qua từng frame → bàn chân trụ đứng yên trên đất.
// Trả về unit → nhân với scale để ra px. Dùng cho mọi chu kỳ (đi, chạy, tư thế tự chế).
//   x = x0 + groundTravel(f, (k) => walkPose(k * 0.18), (k) => stanceOf(k * 0.18)) * scale   (đi sang phải; flip thì trừ)
// stanceAt: chân nào đang trụ ở frame k ("f" trước / "b" sau). Bỏ trống → lấy chân thấp hơn (dùng cho tư thế tự chế).
// LƯU Ý: không lấy "chân thấp hơn" cho chu kỳ đi/chạy — rig không có cổ chân nên chân đang vung tới
// có thể thấp hơn chân trụ (ngoài đời chân sau nhón gót) → sẽ tính sai và gây trượt.
export const groundTravel = (frame: number, poseAt: (f: number) => Pose, stanceAt?: (f: number) => "f" | "b") => {
  let x = 0;
  for (let f = 1; f <= Math.floor(frame); f++) {
    const a = poseAt(f - 1);
    const b = poseAt(f);
    const fa = legLow(a.fHip, a.fKnee);
    const fb = legLow(b.fHip, b.fKnee);
    const ba = legLow(a.bHip, a.bKnee);
    const bb = legLow(b.bHip, b.bKnee);
    const front = stanceAt ? stanceAt(f) === "f" : fb.low >= bb.low;
    x += Math.max(0, front ? fa.ax - fb.ax : ba.ax - bb.ax);
  }
  return x;
};
// Chân trụ theo pha: chân trước trụ khi hông của nó đang lùi về sau (cos(phase) < 0).
export const stanceOf = (phase: number): "f" | "b" => (Math.cos(phase) < 0 ? "f" : "b");
// Tiện dụng: quãng đường đi bộ / chạy (unit) tới frame f với tốc độ pha `rate`.
export const walkTravel = (f: number, rate = 0.18, stride = 1) => groundTravel(f, (k) => walkPose(k * rate, stride), (k) => stanceOf(k * rate));
export const runTravel = (f: number, rate = 0.32) => groundTravel(f, (k) => runPose(k * rate), (k) => stanceOf(k * rate));

// Vẫy tay: cộng dao động vào pose bất kỳ.
export const waveArm = (pose: Pose, frame: number, amp = 18): Pose => ({ ...pose, fElbow: pose.fElbow + Math.sin(frame / 3.5) * amp });

// Timeline tư thế: [{at: frame, pose}] → nội suy mượt giữa các mốc.
export const posePlay = (frame: number, keys: Array<{ at: number; pose: PoseName | Pose }>, ease = (t: number) => t * t * (3 - 2 * t)): Pose => {
  const resolve = (p: PoseName | Pose) => (typeof p === "string" ? POSES[p] : p);
  if (frame <= keys[0].at) return resolve(keys[0].pose);
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (frame <= b.at) return mixPose(resolve(a.pose), resolve(b.pose), ease((frame - a.at) / Math.max(1, b.at - a.at)));
  }
  return resolve(keys[keys.length - 1].pose);
};
