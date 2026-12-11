// Hàm animation dùng chung. Mọi thứ phải XÁC ĐỊNH theo frame (không Math.random, không Date).
import { Easing, interpolate } from "remotion";

// interpolate có kẹp hai đầu — dùng cho hầu hết animation.
export const ip = (f: number, input: number[], output: number[], easing: (t: number) => number = Easing.linear) =>
  interpolate(f, input, output, { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });

export const easeInOut = Easing.inOut(Easing.cubic);
export const easeOut = Easing.out(Easing.cubic);
export const easeIn = Easing.in(Easing.cubic);
export const easeBack = Easing.out(Easing.back(1.8));

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

// Dao động giả ngẫu nhiên nhưng xác định.
export const wobble = (t: number, seed = 0) =>
  Math.sin(t * 1.3 + seed) * 0.5 + Math.sin(t * 2.7 + seed * 2.1) * 0.3 + Math.sin(t * 5.1 + seed * 3.7) * 0.2;

// Rung máy quay tắt dần sau `duration` khung hình kể từ `start`.
export const shake = (f: number, start: number, duration: number, amp: number) => {
  const t = (f - start) / duration;
  if (t < 0 || t > 1) return { x: 0, y: 0 };
  const k = amp * (1 - t) * (1 - t);
  return { x: wobble(f * 1.9, 1) * k, y: wobble(f * 2.3, 7) * k };
};

// Cộng dồn nhiều cú rung (nhiều va chạm).
export const shakes = (f: number, starts: number[], duration: number, amp: number) =>
  starts.reduce(
    (acc, s) => {
      const v = shake(f, s, duration, amp);
      return { x: acc.x + v.x, y: acc.y + v.y };
    },
    { x: 0, y: 0 },
  );

// Lật ngang path SVG quanh trục x = cx (chỉ path toàn lệnh tuyệt đối M/L/C/Q/Z).
export const mirrorPath = (d: string, cx = 470) => {
  let i = 0;
  return d.replace(/-?\d+(\.\d+)?/g, (n) => (i++ % 2 === 0 ? String(2 * cx - parseFloat(n)) : n));
};

// Máy quay cho cảnh 1920x1080: điểm thế giới (cx, cy) nằm giữa khung hình.
export type Cam = { zoom: number; cx: number; cy: number; sx?: number; sy?: number };
export const camTransform = ({ zoom, cx, cy, sx = 0, sy = 0 }: Cam) =>
  `translate(${960 + sx} ${540 + sy}) scale(${zoom}) translate(${-cx} ${-cy})`;
// Lớp nền xa di chuyển chậm hơn (parallax). depth 0 = đứng yên, 1 = theo máy quay.
export const parallaxCam = (c: Cam, depth: number): Cam => ({
  zoom: 1 + (c.zoom - 1) * depth,
  cx: 960 + (c.cx - 960) * depth,
  cy: 540 + (c.cy - 540) * depth,
  sx: (c.sx ?? 0) * depth,
  sy: (c.sy ?? 0) * depth,
});
// Đổi toạ độ thế giới → toạ độ màn hình (để đặt bong bóng thoại HTML lên đúng nhân vật).
export const toScreen = (c: Cam, wx: number, wy: number) => [
  (wx - c.cx) * c.zoom + 960 + (c.sx ?? 0),
  (wy - c.cy) * c.zoom + 540 + (c.sy ?? 0),
];

// Máy quay theo keyframe: [{at, zoom, cx, cy}] nội suy mượt.
export const camKeys = (f: number, keys: Array<{ at: number; zoom: number; cx: number; cy: number }>, easing = easeInOut): Cam => {
  const at = keys.map((k) => k.at);
  return {
    zoom: ip(f, at, keys.map((k) => k.zoom), easing),
    cx: ip(f, at, keys.map((k) => k.cx), easing),
    cy: ip(f, at, keys.map((k) => k.cy), easing),
  };
};

// Trộn hai máy quay (t = 0 → a, 1 → b). Ví dụ chuyển êm từ khung cố định sang khung bám: camMix(camA, camFollow(...), ip(f, [t0, t0 + 20], [0, 1], easeInOut)).
export const camMix = (a: Cam, b: Cam, t: number): Cam => ({
  zoom: lerp(a.zoom, b.zoom, t),
  cx: lerp(a.cx, b.cx, t),
  cy: lerp(a.cy, b.cy, t),
  sx: lerp(a.sx ?? 0, b.sx ?? 0, t),
  sy: lerp(a.sy ?? 0, b.sy ?? 0, t),
});

// MÁY QUAY BÁM CHỦ THỂ đang di chuyển (người chạy, ngựa phi, xe, thuyền, vật bay) — giữ chủ thể luôn trong khung.
//   pos(k) = vị trí THẾ GIỚI của chủ thể ở frame k (cùng hàm dùng để đặt chủ thể). Phải xác định theo frame.
//   lead: nhìn trước bao nhiêu frame → chừa khoảng trống phía chủ thể đang tiến tới (đẹp hơn để chủ thể ở chính giữa).
//   smooth: trung bình bao nhiêu frame gần nhất → máy quay mượt, hơi trễ như người quay thật.
//   lockY: giữ cố định độ cao máy quay (cảnh chạy trên mặt đất); bỏ trống → bám cả chiều dọc (cảnh bay).
//   bounds: [minCx, maxCx] — không lia ra ngoài phần phông đã vẽ.
//   offset: [dx, dy] dời tâm khung so với chủ thể (vd dy âm để thấy cả người khi pos là điểm chạm đất).
export const camFollow = (
  f: number,
  pos: (k: number) => [number, number],
  o: { zoom?: number; lead?: number; smooth?: number; lockY?: number; bounds?: [number, number]; offset?: [number, number] } = {},
): Cam => {
  const { zoom = 1, lead = 12, smooth = 10, lockY, bounds, offset = [0, 0] } = o;
  let sx = 0;
  let sy = 0;
  for (let i = 0; i <= smooth; i++) {
    const [x, y] = pos(f - i + lead);
    sx += x;
    sy += y;
  }
  const n = smooth + 1;
  const cx = sx / n + offset[0];
  return {
    zoom,
    cx: bounds ? clamp(cx, bounds[0], bounds[1]) : cx,
    cy: lockY ?? sy / n + offset[1],
  };
};

// KHUNG THEO CỠ CẢNH cho một Puppet đứng ở (x, groundY) với scale — khỏi tự tính zoom (skill dao-dien-hinh-anh mục 3).
//   "toan": cả cảnh · "trung": cả người chiếm ~80% chiều cao khung · "can": đầu + vai chiếm ~nửa khung · "dacTa": khuôn mặt gần kín khung.
// Dùng với camKeys/camMix: camMix(shotCam(...,"toan"), shotCam(...,"can"), t) = đẩy máy từ toàn vào cận.
export type ShotSize = "toan" | "trung" | "can" | "dacTa";
export const shotCam = (x: number, groundY: number, scale: number, size: ShotSize, o: { flip?: boolean; age?: number } = {}): Cam => {
  const H = 1000 * scale * (o.age ?? 1); // chiều cao người trên khung gốc (px)
  const face = o.flip ? -1 : 1;
  switch (size) {
    case "toan":
      return { zoom: 1, cx: 960, cy: 540 };
    case "trung":
      return { zoom: 860 / H, cx: x + face * 0.04 * H, cy: groundY - 0.52 * H };
    case "can":
      return { zoom: 1080 / (0.62 * H), cx: x + face * 0.06 * H, cy: groundY - 0.8 * H };
    case "dacTa":
      return { zoom: 1080 / (0.34 * H), cx: x + face * 0.06 * H, cy: groundY - 0.86 * H };
  }
};

// Dạng gọn: camT(zoom, cx, cy, rungX, rungY).
export const camT = (zoom: number, cx: number, cy: number, sx = 0, sy = 0) => camTransform({ zoom, cx, cy, sx, sy });
