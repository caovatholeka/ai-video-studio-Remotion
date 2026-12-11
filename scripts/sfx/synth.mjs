// TỔNG HỢP HIỆU ỨNG ÂM THANH BẰNG CODE (không cần thư viện, không vướng bản quyền — CC0 của dự án).
//   node scripts/sfx/synth.mjs            → public/sfx/gen/*.mp3 + cập nhật src/kit/audio/sfx-library.json
//   node scripts/sfx/synth.mjs kiem-cham  → chỉ tạo các tiếng có id bắt đầu bằng "kiem-cham"
// Mọi tiếng dùng PRNG có seed → chạy lại ra đúng file cũ. Thêm tiếng mới: viết 1 hàm trong RECIPES.
import { mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const SR = 44100;
const OUT = new URL("../../public/sfx/gen/", import.meta.url);
const LIB = new URL("../../src/kit/audio/sfx-library.json", import.meta.url);

// ───────────── DSP cơ bản ─────────────
const rng = (seed) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
const N = (sec) => Math.ceil(sec * SR);
const buf = (sec) => new Float32Array(N(sec));
const white = (sec, r) => buf(sec).map(() => r() * 2 - 1);
const pink = (sec, r) => {
  const out = buf(sec);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < out.length; i++) {
    const w = r() * 2 - 1;
    b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852;
    b3 = 0.8665 * b3 + w * 0.3104856; b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898;
    out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
    b6 = w * 0.115926;
  }
  return out;
};
const brown = (sec, r) => {
  const out = buf(sec);
  let last = 0;
  for (let i = 0; i < out.length; i++) {
    last = (last + 0.02 * (r() * 2 - 1)) / 1.02;
    out[i] = last * 3.5;
  }
  return out;
};

// Bộ lọc biquad (RBJ). freq có thể là hàm theo thời gian (giây) → quét tần số.
const biquad = (x, type, freq, q = 0.707, gainDb = 0) => {
  const y = new Float32Array(x.length);
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0, b0 = 0, b1 = 0, b2 = 0, a1 = 0, a2 = 0;
  const set = (f) => {
    f = Math.min(Math.max(f, 15), SR * 0.45);
    const w0 = (2 * Math.PI * f) / SR, c = Math.cos(w0), s = Math.sin(w0), al = s / (2 * q);
    let B0, B1, B2, A0, A1, A2;
    if (type === "lp") { B0 = (1 - c) / 2; B1 = 1 - c; B2 = (1 - c) / 2; A0 = 1 + al; A1 = -2 * c; A2 = 1 - al; }
    else if (type === "hp") { B0 = (1 + c) / 2; B1 = -(1 + c); B2 = (1 + c) / 2; A0 = 1 + al; A1 = -2 * c; A2 = 1 - al; }
    else if (type === "bp") { B0 = al; B1 = 0; B2 = -al; A0 = 1 + al; A1 = -2 * c; A2 = 1 - al; }
    else { const A = Math.pow(10, gainDb / 40); B0 = 1 + al * A; B1 = -2 * c; B2 = 1 - al * A; A0 = 1 + al / A; A1 = -2 * c; A2 = 1 - al / A; }
    b0 = B0 / A0; b1 = B1 / A0; b2 = B2 / A0; a1 = A1 / A0; a2 = A2 / A0;
  };
  const dyn = typeof freq === "function";
  if (!dyn) set(freq);
  for (let i = 0; i < x.length; i++) {
    if (dyn && (i & 31) === 0) set(freq(i / SR));
    const xi = x[i];
    const yi = b0 * xi + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
    x2 = x1; x1 = xi; y2 = y1; y1 = yi; y[i] = yi;
  }
  return y;
};
const env = (x, fn) => { for (let i = 0; i < x.length; i++) x[i] *= fn(i / SR); return x; };
const expDecay = (tau, attack = 0.002) => (t) => (t < attack ? t / attack : Math.exp(-(t - attack) / tau));
const bell = (dur) => (t) => (t > dur ? 0 : Math.pow(Math.sin((Math.PI * t) / dur), 2));
const adsr = (a, d, s, sustainTime, r) => (t) => {
  if (t < a) return t / a;
  if (t < a + d) return 1 - (1 - s) * ((t - a) / d);
  if (t < a + d + sustainTime) return s;
  const u = t - a - d - sustainTime;
  return u > r ? 0 : s * (1 - u / r);
};
// Dao động: freq là số hoặc hàm(t). type: sine | saw | tri | square
const osc = (sec, freq, type = "sine", phase0 = 0) => {
  const out = buf(sec);
  let ph = phase0;
  const dyn = typeof freq === "function";
  for (let i = 0; i < out.length; i++) {
    const f = dyn ? freq(i / SR) : freq;
    ph += f / SR;
    const p = ph - Math.floor(ph);
    out[i] = type === "sine" ? Math.sin(2 * Math.PI * p) : type === "saw" ? 2 * p - 1 : type === "tri" ? 1 - 4 * Math.abs(p - 0.5) : p < 0.5 ? 1 : -1;
  }
  return out;
};
const add = (dst, src, at = 0, gain = 1) => {
  const o = Math.round(at * SR);
  for (let i = 0; i < src.length && o + i < dst.length; i++) if (o + i >= 0) dst[o + i] += src[i] * gain;
  return dst;
};
const scale = (x, g) => x.map((v) => v * g);

// Vang phòng (Schroeder/Freeverb rút gọn). size 0..1, wet 0..1. Trả về [L, R].
const reverb = (x, size = 0.6, wet = 0.3, damp = 0.4) => {
  const make = (offset) => {
    const combs = [1557, 1617, 1491, 1422, 1277, 1356].map((d) => ({ buf: new Float32Array(d + offset), i: 0, store: 0 }));
    const aps = [556, 441, 341].map((d) => ({ buf: new Float32Array(d + offset), i: 0 }));
    const fb = 0.7 + 0.28 * size;
    const y = new Float32Array(x.length);
    for (let n = 0; n < x.length; n++) {
      let s = 0;
      for (const c of combs) {
        const out = c.buf[c.i];
        c.store = out * (1 - damp) + c.store * damp;
        c.buf[c.i] = x[n] * 0.015 + c.store * fb;
        c.i = (c.i + 1) % c.buf.length;
        s += out;
      }
      for (const a of aps) {
        const b = a.buf[a.i];
        a.buf[a.i] = s + b * 0.5;
        a.i = (a.i + 1) % a.buf.length;
        s = b - s;
      }
      y[n] = x[n] * (1 - wet) + s * wet * 3;
    }
    return y;
  };
  return [make(0), make(23)];
};
const pan = (x, p = 0) => [scale(x, Math.cos(((p + 1) * Math.PI) / 4) * 1.414), scale(x, Math.sin(((p + 1) * Math.PI) / 4) * 1.414)];
const mixLR = (len, parts) => {
  const L = buf(len), R = buf(len);
  for (const [lr, at = 0, g = 1] of parts) { add(L, lr[0], at, g); add(R, lr[1], at, g); }
  return [L, R];
};
const padTo = (x, sec) => { const o = buf(sec); o.set(x.subarray(0, Math.min(x.length, o.length))); return o; };
// Vòng lặp liền mạch: tạo dài hơn `fade` giây rồi trộn đuôi vào đầu.
const loopify = ([L, R], sec, fade = 1.5) => {
  const n = N(sec), f = N(fade);
  const cut = (x) => {
    const o = x.slice(0, n);
    for (let i = 0; i < f; i++) { const t = i / f; o[i] = x[i] * t + x[n + i] * (1 - t); }
    return o;
  };
  return [cut(L), cut(R)];
};
const fadeOut = ([L, R], sec) => {
  const n = N(sec);
  for (let i = 0; i < n; i++) { const g = i / n; L[L.length - 1 - i] *= g; R[R.length - 1 - i] *= g; }
  return [L, R];
};

// ───────────── Khối âm thanh dùng lại ─────────────
// Tiếng kim loại ngân: các họa âm không điều hoà tắt dần.
const metalRing = (sec, base, r, decay = 0.8) => {
  const out = buf(sec);
  [1, 1.53, 2.11, 2.83, 3.47, 4.12, 5.3].forEach((ratio, k) => {
    const f = base * ratio * (1 + (r() - 0.5) * 0.02);
    add(out, env(osc(sec, f, "sine", r()), expDecay(decay / (1 + k * 0.45), 0.001)), 0, [1, 0.7, 0.55, 0.4, 0.3, 0.22, 0.15][k]);
  });
  return out;
};
const thump = (sec, f0, f1, tau, r) => env(osc(sec, (t) => f1 + (f0 - f1) * Math.exp(-t / 0.035)), expDecay(tau, 0.002));
const woodKnock = (sec, r, base = 320) => {
  const out = buf(sec);
  [1, 2.3, 3.9].forEach((m, k) => add(out, env(osc(sec, base * m * (1 + (r() - 0.5) * 0.06)), expDecay(0.09 / (1 + k))), 0, [0.9, 0.5, 0.3][k]));
  add(out, env(biquad(white(sec, r), "bp", 1800, 1.2), expDecay(0.012)), 0, 0.8);
  return out;
};
const crack = (sec, r) => {
  const out = buf(sec);
  const nb = biquad(white(sec, r), "bp", 900 + r() * 1800, 0.9);
  add(out, env(nb, expDecay(0.01 + r() * 0.025, 0.0005)), 0, 1.2);
  add(out, woodKnock(sec, r, 160 + r() * 140), 0, 0.7);
  return out;
};
// Một "đám đông" hô: nhiều giọng răng cưa qua bộ lọc formant nguyên âm.
const crowd = (sec, r, { voices = 28, f0 = [110, 190], glide = 0.18, vowel = [750, 1150, 2500], breath = 0.18, onsetSpread = 0.7, hold = [1.6, 2.6] } = {}) => {
  const groups = [buf(sec), buf(sec)];
  for (let v = 0; v < voices; v++) {
    const base = f0[0] + r() * (f0[1] - f0[0]);
    const start = r() * onsetSpread;
    const len = Math.min(sec - start, hold[0] + r() * (hold[1] - hold[0]));
    const vib = 4.5 + r() * 2, jit = r() * 6;
    const src = osc(len, (t) => base * (1 + glide * Math.min(1, t / 0.35)) * (1 + 0.012 * Math.sin(2 * Math.PI * vib * t)) * (1 + 0.01 * Math.sin(jit + t * 3.1)), "saw", r());
    env(src, adsr(0.12 + r() * 0.15, 0.2, 0.75, Math.max(0.1, len - 0.9), 0.45));
    add(groups[v % 2], src, start, 0.8 + r() * 0.4);
  }
  const shape = (x) => {
    const b = pink(sec, r);
    env(b, adsr(0.2, 0.3, 0.8, sec - 1.2, 0.6));
    const s = add(x, b, 0, breath * voices * 0.12);
    const out = buf(sec);
    add(out, biquad(s, "bp", vowel[0], 5), 0, 1);
    add(out, biquad(s, "bp", vowel[1], 6), 0, 0.6);
    add(out, biquad(s, "bp", vowel[2], 8), 0, 0.3);
    return biquad(out, "lp", 4200);
  };
  return [shape(groups[0]), shape(groups[1])];
};

// ───────────── CÔNG THỨC (id → {label, tags, loop?, make(seed) → [L,R]}) ─────────────
const R = {};
const def = (id, label, tags, make, loop = false) => (R[id] = { label, tags, make, loop });

for (let v = 1; v <= 4; v++)
  def(`kiem-cham-${v}`, "Kiếm chạm kiếm (keng)", ["vu-khi", "giao-tranh"], (s) => {
    const r = rng(s);
    const sec = 1.6;
    const x = metalRing(sec, 1700 + r() * 900, r, 0.7 + r() * 0.4);
    add(x, env(biquad(white(sec, r), "hp", 2500), expDecay(0.006, 0.0003)), 0, 1.4);
    add(x, thump(sec, 420, 180, 0.05, r), 0, 0.5);
    return reverb(x, 0.35, 0.18);
  });
for (let v = 1; v <= 3; v++)
  def(`kiem-vung-${v}`, "Vung kiếm (vút)", ["vu-khi", "giao-tranh", "chuyen-canh"], (s) => {
    const r = rng(s);
    const d = 0.32 + r() * 0.15, sec = d + 0.25;
    const x = env(biquad(pink(sec, r), "bp", (t) => 500 + 2600 * Math.sin(Math.PI * Math.min(1, t / d)), 1.4), bell(d));
    const [L, R2] = pan(scale(x, 3.2), 0);
    for (let i = 0; i < L.length; i++) { const t = Math.min(1, i / N(d)); L[i] *= 1.2 - t * 0.8; R2[i] *= 0.4 + t * 0.8; }
    return [L, R2];
  });
def("kiem-rut", "Rút kiếm khỏi vỏ", ["vu-khi"], (s) => {
  const r = rng(s);
  const sec = 1.3;
  const x = env(biquad(white(sec, r), "bp", (t) => 2800 + 3500 * Math.min(1, t / 0.55), 4), (t) => (t < 0.55 ? 0.3 + t : Math.max(0, 0.85 - (t - 0.55) * 6)));
  add(x, metalRing(sec - 0.55, 2600, r, 0.45), 0.55, 0.5);
  return reverb(x, 0.3, 0.15);
});
for (let v = 1; v <= 3; v++)
  def(`dam-trung-${v}`, "Đánh trúng / va chạm người", ["giao-tranh"], (s) => {
    const r = rng(s);
    const sec = 0.5;
    const x = thump(sec, 150 + r() * 40, 45, 0.16, r);
    add(x, env(biquad(white(sec, r), "lp", 1600), expDecay(0.03)), 0, 0.6);
    return pan(x, (r() - 0.5) * 0.4);
  });
for (let v = 1; v <= 3; v++)
  def(`go-vo-${v}`, "Gỗ vỡ / thuyền đâm cọc", ["chien-thuyen", "pha-huy"], (s) => {
    const r = rng(s);
    const sec = 2.4;
    const x = buf(sec);
    add(x, thump(sec, 90, 40, 0.35, r), 0, 1);
    let t = 0;
    const k = 4 + Math.floor(r() * 4);
    for (let i = 0; i < k; i++) { add(x, crack(0.4, r), t, 0.9 - i * 0.08); t += 0.03 + r() * 0.12; }
    const creak = env(biquad(osc(1.2, (tt) => 60 + 40 * Math.sin(tt * 3), "saw"), "bp", 450, 6), bell(1.2));
    add(x, creak, t + 0.1, 0.5);
    return reverb(x, 0.55, 0.25);
  });
for (let v = 1; v <= 3; v++)
  def(`go-coc-${v}`, "Đóng cọc / cọc cắm xuống bùn", ["xay-dung", "chien-thuyen"], (s) => {
    const r = rng(s);
    const sec = 0.8;
    const x = thump(sec, 110, 50, 0.12, r);
    add(x, woodKnock(sec, r, 260 + r() * 120), 0, 0.8);
    add(x, env(biquad(brown(sec, r), "lp", 500), expDecay(0.12)), 0.01, 0.8);
    return reverb(x, 0.3, 0.12);
  });
const drumHit = (s, f0, sec = 2.4, gain = 1) => {
  const r = rng(s);
  const x = env(osc(sec, (t) => f0 * (1 + 0.25 * Math.exp(-t / 0.04))), expDecay(0.75));
  add(x, env(osc(sec, (t) => f0 * 1.59 * (1 + 0.2 * Math.exp(-t / 0.03))), expDecay(0.3)), 0, 0.45);
  add(x, env(biquad(white(sec, r), "lp", 1200), expDecay(0.025, 0.0005)), 0, 0.9);
  return scale(x, gain);
};
for (let v = 1; v <= 3; v++) def(`trong-tran-${v}`, "Trống trận (1 tiếng)", ["chien-tranh", "nhip"], (s) => reverb(drumHit(s, [62, 70, 56][v - 1]), 0.75, 0.3));
def("trong-tran-nhip", "Trống trận dồn (vòng lặp 10s, 96 BPM)", ["chien-tranh", "nhip"], (s) => {
  const sec = 11.5, beat = 60 / 96;
  const x = buf(sec);
  const pattern = [1, 0, 0.6, 0, 1, 0, 0.6, 0.6, 1, 0, 0.6, 0, 1, 0.7, 1, 0]; // 1 ô = nửa phách
  for (let b = 0, t = 0; t < sec - 0.5; b++, t += beat / 2) {
    const a = pattern[b % pattern.length];
    if (a) add(x, drumHit(s + b, a === 1 ? 60 : 74, 2, a), t, 0.9);
  }
  return loopify(reverb(x, 0.75, 0.28), 10, 1);
}, true);
def("tu-va", "Tù và / kèn hiệu lệnh", ["chien-tranh", "hieu-lenh"], (s) => {
  const r = rng(s);
  const sec = 4.2;
  const f = (t) => (88 + 10 * Math.min(1, t / 0.3)) * (1 + 0.006 * Math.sin(2 * Math.PI * 5 * t));
  const x = osc(sec, f, "saw");
  add(x, osc(sec, (t) => f(t) * 1.003, "saw", 0.3), 0, 0.8);
  let y = biquad(x, "lp", 1000, 0.9);
  y = biquad(y, "peak", 620, 1.5, 6);
  add(y, biquad(pink(sec, r), "bp", 800, 2), 0, 0.15);
  env(y, adsr(0.3, 0.3, 0.85, 2.2, 0.8));
  return reverb(y, 0.85, 0.35);
});
def("song-nuoc", "Sông nước vỗ (vòng lặp 12s)", ["moi-truong", "nuoc"], (s) => {
  const r = rng(s);
  const sec = 13.5;
  const mk = () => {
    const x = biquad(pink(sec, r), "lp", 700);
    env(x, (t) => 0.55 + 0.25 * Math.sin(t * 0.8) + 0.2 * Math.sin(t * 1.9 + 1));
    for (let t = 0.3; t < sec - 0.5; t += 0.4 + r() * 0.9) add(x, env(biquad(white(0.4, r), "bp", 500 + r() * 500, 2), bell(0.25 + r() * 0.15)), t, 0.25);
    return x;
  };
  return loopify([mk(), mk()], 12);
}, true);
def("song-bien", "Sóng biển (vòng lặp 15s)", ["moi-truong", "nuoc"], (s) => {
  const r = rng(s);
  const sec = 17;
  const mk = (off) => {
    const b = brown(sec, r), p = pink(sec, r);
    const swell = (t) => Math.pow(0.5 + 0.5 * Math.sin((2 * Math.PI * (t + off)) / 5), 2);
    const x = biquad(b, "lp", (t) => 300 + 900 * swell(t));
    add(x, env(biquad(p, "hp", 1200), swell), 0, 0.5);
    return env(x, (t) => 0.4 + 0.6 * swell(t));
  };
  return loopify([mk(0), mk(0.6)], 15, 2);
}, true);
def("gio", "Gió (vòng lặp 12s)", ["moi-truong"], (s) => {
  const r = rng(s);
  const sec = 13.5;
  const mk = (o) => env(biquad(white(sec, r), "bp", (t) => 380 + 260 * Math.sin(t * 0.55 + o) + 120 * Math.sin(t * 1.7), 3), (t) => 0.5 + 0.3 * Math.sin(t * 0.4 + o));
  return loopify([mk(0), mk(1.3)], 12);
}, true);
def("lua-chay", "Lửa cháy lách tách (vòng lặp 10s)", ["moi-truong", "lua", "pha-huy"], (s) => {
  const r = rng(s);
  const sec = 11.5;
  const mk = () => {
    const x = scale(biquad(brown(sec, r), "lp", 380), 0.9);
    for (let t = 0; t < sec; t += r() * 0.12) add(x, env(biquad(white(0.02, r), "bp", 2000 + r() * 3500, 1.5), expDecay(0.002 + r() * 0.004, 0.0002)), t, 0.3 + r() * 0.9);
    return x;
  };
  return loopify([mk(), mk()], 10, 1);
}, true);
def("mua", "Mưa (vòng lặp 10s)", ["moi-truong", "thoi-tiet"], (s) => {
  const r = rng(s);
  const sec = 11.5;
  const mk = () => {
    const x = scale(biquad(biquad(white(sec, r), "hp", 900), "lp", 7000), 0.35);
    for (let t = 0; t < sec; t += r() * 0.03) add(x, env(osc(0.01, 2500 + r() * 4000), expDecay(0.002)), t, 0.15 * r());
    return x;
  };
  return loopify([mk(), mk()], 10, 1);
}, true);
def("sam-set", "Sấm sét", ["thoi-tiet", "kinh-di"], (s) => {
  const r = rng(s);
  const sec = 6;
  const x = env(biquad(white(sec, r), "hp", 1500), expDecay(0.06, 0.0005));
  const rumble = biquad(brown(sec, r), "lp", (t) => 1200 * Math.exp(-t / 1.2) + 120);
  env(rumble, (t) => Math.exp(-t / 1.8) * (0.6 + 0.4 * Math.sin(t * 7 + Math.sin(t * 2.3) * 3)));
  add(x, rumble, 0.05, 2.2);
  return reverb(x, 0.9, 0.35);
});
def("no", "Nổ lớn", ["pha-huy", "hanh-dong"], (s) => {
  const r = rng(s);
  const sec = 3;
  const x = env(biquad(white(sec, r), "lp", (t) => 6000 * Math.exp(-t / 0.25) + 250), expDecay(0.5, 0.003));
  add(x, thump(sec, 60, 28, 0.7, r), 0, 1.4);
  for (let t = 0.1; t < 1.5; t += r() * 0.1) add(x, env(biquad(white(0.03, r), "bp", 1500 + r() * 2500, 2), expDecay(0.006)), t, 0.4 * (1.5 - t));
  return reverb(x, 0.8, 0.3);
});
for (const [id, big] of [["toe-nuoc", false], ["toe-nuoc-lon", true]])
  def(id, big ? "Té nước lớn (vật rơi/đâm xuống nước)" : "Té nước nhỏ", ["nuoc"], (s) => {
    const r = rng(s);
    const sec = big ? 2.2 : 1.2;
    const x = env(biquad(white(sec, r), "bp", (t) => (big ? 900 : 1600) * Math.exp(-t / 0.3) + 400, 0.8), expDecay(big ? 0.45 : 0.22, 0.004));
    if (big) add(x, thump(sec, 80, 35, 0.3, r), 0, 0.9);
    for (let i = 0; i < (big ? 16 : 8); i++) add(x, env(osc(0.06, (t) => 400 + r() * 500 + t * 9000), expDecay(0.02)), 0.08 + r() * (sec * 0.5), 0.15);
    return reverb(x, 0.4, 0.15);
  });
def("ten-bay", "Tên bay vút qua", ["vu-khi", "giao-tranh"], (s) => {
  const r = rng(s);
  const sec = 0.7;
  const x = env(biquad(white(sec, r), "bp", (t) => 3000 - 1800 * (t / sec), 3), (t) => (t < 0.08 ? t / 0.08 : Math.exp(-(t - 0.08) / 0.18)));
  const [L, R2] = pan(scale(x, 2), 0);
  for (let i = 0; i < L.length; i++) { const t = i / L.length; L[i] *= 1.3 - t; R2[i] *= 0.3 + t; }
  return [L, R2];
});
def("ten-ghim", "Tên cắm vào gỗ (phập)", ["vu-khi", "giao-tranh"], (s) => {
  const r = rng(s);
  const sec = 0.7;
  const x = woodKnock(sec, r, 380);
  add(x, env(osc(sec, (t) => 210 * (1 + 0.04 * Math.sin(t * 60))), expDecay(0.18)), 0.005, 0.4);
  return pan(x, (r() - 0.5) * 0.6);
});
def("dong-dau", "Đóng dấu / chữ đập xuống", ["giao-dien", "tieu-de"], (s) => {
  const r = rng(s);
  const sec = 0.9;
  const x = thump(sec, 100, 48, 0.16, r);
  add(x, env(biquad(white(sec, r), "bp", 1300, 1), expDecay(0.02)), 0, 0.7);
  return reverb(x, 0.5, 0.2);
});
def("pop", "Bật ra (bong bóng thoại, nhãn)", ["giao-dien"], (s) => {
  const sec = 0.25;
  const x = env(osc(sec, (t) => 450 + 900 * Math.min(1, t / 0.06)), expDecay(0.05, 0.003));
  return pan(x, 0);
});
def("vut-chuyen-canh", "Vút chuyển cảnh", ["giao-dien", "chuyen-canh"], (s) => {
  const r = rng(s);
  const sec = 0.9;
  const x = env(biquad(pink(sec, r), "bp", (t) => 300 + 3000 * (t / sec), 1.2), bell(0.8));
  return pan(scale(x, 2.5), 0);
});
def("cheo-thuyen", "Mái chèo khua nước (vòng lặp 8.8s)", ["nuoc", "chien-thuyen"], (s) => {
  const r = rng(s);
  const sec = 10;
  const x = buf(sec);
  for (let t = 0.2; t < sec - 0.6; t += 1.1) {
    add(x, env(biquad(white(0.5, r), "bp", 700 + r() * 300, 1.2), bell(0.32)), t, 0.6);
    for (let k = 0; k < 4; k++) add(x, env(osc(0.05, (tt) => 600 + r() * 600 + tt * 6000), expDecay(0.015)), t + 0.35 + r() * 0.4, 0.08);
  }
  return loopify(pan(x, 0), 8.8, 0.6);
}, true);
def("ken-ket-go", "Gỗ thuyền kẽo kẹt", ["chien-thuyen"], (s) => {
  const r = rng(s);
  const sec = 2.2;
  const x = buf(sec);
  for (let t = 0, rate = 30; t < 1.8; t += 1 / rate, rate = 25 + 35 * Math.sin(t * 2.5) ** 2) add(x, env(biquad(white(0.01, r), "bp", 520, 8), expDecay(0.004)), t, 0.6);
  return reverb(x, 0.4, 0.2);
});
def("am-u", "Âm u ám rùng rợn (vòng lặp 15s)", ["kinh-di", "moi-truong"], (s) => {
  const r = rng(s);
  const sec = 17;
  const mk = (o) => {
    const x = buf(sec);
    [55, 55.6, 82.4, 110.7].forEach((f, k) => add(x, osc(sec, (t) => f * (1 + 0.003 * Math.sin(t * 0.3 + k + o))), 0, [0.5, 0.5, 0.3, 0.15][k]));
    add(x, env(biquad(pink(sec, r), "bp", (t) => 420 + 200 * Math.sin(t * 0.21 + o), 4), (t) => 0.4 + 0.4 * Math.sin(t * 0.33 + o)), 0, 0.6);
    return x;
  };
  return loopify([mk(0), mk(1)], 15, 2);
}, true);
def("ho-xung-tran", "Hô xung trận — đám đông (tổng hợp)", ["chien-tranh", "dam-dong"], (s) => {
  const r = rng(s);
  const [L, R2] = crowd(4.2, r, { voices: 32, f0: [105, 175], glide: 0.22, vowel: [760, 1180, 2450], breath: 0.25 });
  const [a, b] = reverb(L, 0.85, 0.35);
  const [c, d] = reverb(R2, 0.85, 0.35);
  return [add(a, d, 0, 0.3), add(c, b, 0, 0.3)];
});
def("reo-ho", "Reo hò chiến thắng — đám đông (tổng hợp)", ["chien-tranh", "dam-dong", "chien-thang"], (s) => {
  const r = rng(s);
  const sec = 5;
  const p1 = crowd(sec, r, { voices: 30, f0: [150, 260], glide: 0.3, vowel: [620, 1700, 2600], breath: 0.4, onsetSpread: 0.4, hold: [1.0, 1.6] });
  const p2 = crowd(sec, r, { voices: 30, f0: [160, 270], glide: 0.25, vowel: [700, 1300, 2500], breath: 0.4, onsetSpread: 0.5, hold: [1.2, 2.0] });
  const out = mixLR(sec, [[p1, 0, 1], [p2, 1.6, 1]]);
  const [a, b] = reverb(out[0], 0.8, 0.3);
  const [c, d] = reverb(out[1], 0.8, 0.3);
  return [add(a, d, 0, 0.3), add(c, b, 0, 0.3)];
});
def("sfx-instr-01", "Tín hiệu thiết bị tàu: khoá nét ống kính (nội bộ)", ["khoa-hoc", "tau-vu-tru", "giao-dien"], (s) => {
  const sec = 1.4;
  const x = env(osc(sec, 880, "sine"), expDecay(0.28, 0.006));
  add(x, env(osc(sec, 1320, "sine"), expDecay(0.22, 0.01)), 0.14, 0.55);
  return reverb(x, 0.25, 0.12);
});
def("sfx-hull-01", "Tiếng giãn nở nhiệt rất trầm trong khung tàu (nội bộ)", ["khoa-hoc", "tau-vu-tru"], (s) => {
  const r = rng(s);
  const sec = 2.2;
  const x = thump(sec, 58, 34, 0.45, r);
  add(x, env(biquad(brown(sec, r), "bp", 160, 4), expDecay(0.35, 0.02)), 0.05, 0.45);
  add(x, env(biquad(white(sec, r), "bp", 920, 10), expDecay(0.015, 0.001)), 0.12, 0.25);
  return reverb(x, 0.3, 0.15);
});
def("sfx-swell-01", "Âm trầm dâng cao trào (phi thực tế, thiết kế điện ảnh)", ["khoa-hoc", "cao-trao", "giao-dien"], (s) => {
  const r = rng(s);
  const sec = 3.2;
  const x = env(osc(sec, (t) => 42 + 28 * (t / sec), "sine"), (t) => (t < 2.2 ? Math.pow(t / 2.2, 2) : Math.max(0, 1 - (t - 2.2) / 1.0)));
  add(x, env(biquad(pink(sec, r), "lp", (t) => 120 + 600 * Math.pow(t / sec, 2)), (t) => (t < 2.2 ? Math.pow(t / 2.2, 2) * 0.45 : Math.max(0, 0.45 * (1 - (t - 2.2) / 1.0)))), 0, 1);
  return reverb(x, 0.7, 0.25);
});
def("sfx-soni-01", "Âm thanh hoá dữ liệu sóng hấp dẫn GW150914 (chirp 35->150+ Hz)", ["khoa-hoc", "sonification"], (s) => {
  const sec = 2.2;
  const x = buf(sec);
  // Inspiral chirp (t=0.2..1.55) rising from ~55 Hz up to ~280 Hz (audible pitch-shifted GW150914 sweep), then damped ringdown
  const oscChirp = osc(sec, (t) => {
    if (t < 0.2) return 52;
    if (t < 1.55) {
      const u = (t - 0.2) / 1.35;
      return 52 + 225 * Math.pow(u, 3.2);
    }
    return 277;
  }, "sine");
  env(oscChirp, (t) => {
    if (t < 0.2) return t / 0.2 * 0.2;
    if (t < 1.55) return 0.2 + 0.8 * Math.pow((t - 0.2) / 1.35, 1.8);
    return Math.exp(-(t - 1.55) / 0.14);
  });
  add(x, oscChirp, 0, 1);
  return pan(x, 0);
});
def("sfx-amb-01", "Âm nền khoang thiết bị tàu vũ trụ (vòng lặp 12s, nội bộ)", ["khoa-hoc", "tau-vu-tru", "moi-truong"], (s) => {
  const r = rng(s);
  const sec = 13.5;
  const mk = (o) => {
    const x = buf(sec);
    [60, 120, 180].forEach((f, k) => add(x, osc(sec, (t) => f * (1 + 0.001 * Math.sin(t * 0.4 + o)), "sine", o * 0.5), 0, [0.35, 0.12, 0.05][k]));
    add(x, biquad(brown(sec, r), "lp", 180), 0, 0.25);
    return x;
  };
  return loopify([mk(0), mk(0.7)], 12, 1.5);
}, true);

// ───────────── Xuất file ─────────────
const writeWav = (path, [L, R2]) => {
  let peak = 1e-9;
  for (let i = 0; i < L.length; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R2[i]));
  const g = 0.89 / peak; // chuẩn hoá đỉnh -1 dBFS
  const n = L.length, data = Buffer.alloc(44 + n * 4);
  data.write("RIFF", 0); data.writeUInt32LE(36 + n * 4, 4); data.write("WAVEfmt ", 8);
  data.writeUInt32LE(16, 16); data.writeUInt16LE(1, 20); data.writeUInt16LE(2, 22); data.writeUInt32LE(SR, 24);
  data.writeUInt32LE(SR * 4, 28); data.writeUInt16LE(4, 32); data.writeUInt16LE(16, 34); data.write("data", 36); data.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) {
    data.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(L[i] * g * 32767))), 44 + i * 4);
    data.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(R2[i] * g * 32767))), 46 + i * 4);
  }
  writeFileSync(path, data);
  return n / SR;
};

mkdirSync(OUT, { recursive: true });
const lib = existsSync(LIB) ? JSON.parse(readFileSync(LIB, "utf8")) : {};
const only = process.argv[2];
const hasFfmpeg = spawnSync("ffmpeg", ["-version"]).status === 0;
let i = 0;
for (const [id, rcp] of Object.entries(R)) {
  if (only && !id.startsWith(only)) continue;
  const lr = rcp.make(1000 + i * 77 + id.length);
  i++;
  const wav = new URL(`${id}.wav`, OUT);
  const duration = writeWav(wav, lr);
  let file = `sfx/gen/${id}.wav`;
  if (hasFfmpeg) {
    const mp3 = new URL(`${id}.mp3`, OUT);
    const ok = spawnSync("ffmpeg", ["-v", "error", "-y", "-i", fileURLToPath(wav), "-codec:a", "libmp3lame", "-q:a", "2", fileURLToPath(mp3)]).status === 0;
    if (ok) { rmSync(wav); file = `sfx/gen/${id}.mp3`; }
  }
  lib[id] = { file, duration: Math.round(duration * 100) / 100, loop: rcp.loop, label: rcp.label, tags: rcp.tags, source: "tổng hợp bằng code (scripts/sfx/synth.mjs)", license: "CC0 (của dự án)", credit: null };
  console.log(`✔ ${id.padEnd(18)} ${duration.toFixed(2)}s  ${rcp.label}`);
}
mkdirSync(new URL("./", LIB), { recursive: true });
writeFileSync(LIB, JSON.stringify(Object.fromEntries(Object.entries(lib).sort()), null, 1) + "\n");
console.log(`→ ${Object.keys(lib).length} tiếng trong src/kit/audio/sfx-library.json`);
