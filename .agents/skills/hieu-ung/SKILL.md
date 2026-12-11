---
name: hieu-ung
description: Máy quay (zoom, lia, parallax, rung), hiệu ứng cảnh (lửa, khói, mưa, tuyết, sương, sét, hạt bay, nổ, tia tốc độ manga, chữ tượng thanh, tia sáng, hào quang), chỉnh màu theo thể loại, phim cũ, glitch và chuyển cảnh. Dùng khi cần làm cảnh sống động, kịch tính, hoặc đổi không khí.
---

# Hiệu ứng và máy quay

## Máy quay (`src/kit/core/anim.ts`)
```ts
const cam = camKeys(f, [{ at: 0, zoom: 1, cx: 960, cy: 540 }, { at: 200, zoom: 1.3, cx: 1100, cy: 600 }]); // nội suy mượt
const rung = shakes(f, [120, 135], 20, 18);             // các mốc va chạm, số frame tắt dần, biên độ px
const c = { ...cam, sx: rung.x, sy: rung.y };
<g transform={camTransform(c)}>…</g>                   // lớp gần
<g transform={camTransform(parallaxCam(c, 0.35))}>…</g> // lớp xa di chuyển chậm hơn
toScreen(c, wx, wy)                                     // đổi toạ độ thế giới → màn hình (đặt chữ HTML)
camT(zoom, cx, cy, sx, sy)                              // dạng gọn
```
Các hàm khác:
- `ip(f, [in], [out], easing)`: interpolate có kẹp hai đầu. Easing: `easeInOut easeOut easeIn easeBack`.
- `wobble(t, seed)`: dao động xác định. `lerp`, `clamp`.
- Lò xo nảy: `spring({ frame: f - at, fps, config: { damping: 10 } })` của Remotion.

**Ngôn ngữ máy quay:**
- Mở cảnh bằng zoom chậm 1.0→1.08.
- Đẩy máy vào khoảnh khắc chính (zoom 1.1–1.5) cộng rung.
- Kết cảnh bằng zoom ra nhẹ.
- Bản đồ: zoom 1.0→1.55 vào điểm đích.

## Hiệu ứng trong cảnh (`src/kit/effects/effects.tsx`), là `<g>` đặt trong SVG
| Component | Props | Dùng cho |
|---|---|---|
| `Flames` | `x y size intensity(0..1) seed smoke colors` | cháy thuyền, đuốc, nhà cháy; `intensity` để lửa bùng dần |
| `Smoke` | `x y size seed intensity color wind` | khói, bụi |
| `Rain` | `count angle speed color opacity` | mưa (phủ cả khung) |
| `Snow` | `count speed color` | tuyết |
| `Fog` | `y bands color opacity speed` | sương, kinh dị, núi tiên |
| `Lightning` | `at: number[]` (frame), `x color` | sét + loé sáng |
| `Particles` | `kind: dust sparkle ember firefly leaf petal bubble`, `count seed color area` | bụi giấy cũ, lấp lánh phép thuật, tàn lửa, đom đóm, lá rơi, hoa rơi, bong bóng |
| `Explosion` | `x y at size seed` | nổ (24 frame) |
| `SpeedLines` | `cx cy count color inner` | tia tốc độ manga (đánh nhau, bất ngờ) |
| `ImpactText` | `text x y at duration size color rotate` | chữ tượng thanh "RẦM!", "VÚT!", "BỐP!" (font Bangers/comic) |
| `LightRays` | `x y count color opacity speed length` | tia sáng xoay: chiến thắng, thần thánh xuất hiện |
| `Aura` | `x y r color` | hào quang phép thuật |

## Lớp phủ toàn khung (`src/kit/effects/grade.tsx`), HTML
- `VideoShell` đã có sẵn `Grain` (nhiễu hạt), `Vignette` (viền tối), `ColorGrade`, và nhận prop `overlay`.
- `ColorGrade preset`: `none sepia noir horror cold warm dream neon`. Bọc cả video qua `VideoShell grade=…`, hoặc chỉ bọc một cảnh.
- `OldFilm intensity`: vết xước, bụi, nhấp nháy, hợp tư liệu và hồi tưởng. Truyền qua `VideoShell overlay={<OldFilm/>}`.
- `Glitch at={[frames]}` bọc nội dung: nhiễu kỹ thuật số, hợp viễn tưởng và kinh dị (jump scare).

## Chuyển cảnh
Đặt trong `kichban.json` → `"transition": "fade" | "slide" | "wipe" | "none"`, độ dài là `transitionFrames`. Do `@remotion/transitions` xử lý.

## Bài học đã gặp
- Grain đổi theo từng frame làm file to (khoảng 150MB/70s). Muốn nhẹ thì hạ `grain` hoặc nén lại bằng ffmpeg.
- Lửa đặt đè lên mặt nhân vật trông rất ghê. Hãy đặt lửa lệch khỏi nhân vật.
- Rung quá 25px làm người xem chóng mặt. Dùng 12–20px, tắt dần trong 15–20 frame.
- Mọi hạt ngẫu nhiên phải dùng `random(\`seed${i}\`)`, **không dùng** `Math.random()`.

## Biến đổi và loé va chạm (thêm 30/10/2026, B-013) — `kit/effects/transform.tsx`
**Biến đổi giữa hai hình bất kỳ** (lớn lên, hoá thân, hoá đá, robot mở ra, trứng nở, nước đóng băng…):
```tsx
<Transform f={f} at={cueAt("x", 1, 0.5)} x={x} y={ground} h={420} style="flash"
  from={<Puppet age="child" … />} to={<Puppet costume={TRANG_SI} … />} />
```
- `style`: `flash` (loé sáng, hình mới nảy ra — phép màu, thức tỉnh) · `spin` (lật như đồng xu — đổi phe, lộ mặt thật) · `grow` (co lại rồi bung — lớn vụt, phình to) · `smoke` (khói che rồi tan — biến hình bí ẩn, ma thuật đen, hoá đá).
- `tension` (mặc định 12 frame): hình cũ rung trước khi biến, báo cho người xem sắp có chuyện. `h` = chiều cao vật (px) để đặt tâm hiệu ứng.
- from/to là SVG bất kỳ, không chỉ Puppet (Icon, đạo cụ tự vẽ…).

**Loé va chạm** `<ImpactFlash f at x y size />`: ngôi sao loé ở chỗ trúng đòn, đúng frame chạm (đi cùng `actionBeat`/`reaction`, skill `nhan-vat` mục 7).

Xem: `Demo-Directing` frame 240–359.
