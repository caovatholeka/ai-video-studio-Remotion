---
name: mo-rong
description: Hướng dẫn mở rộng bộ công cụ, gồm thêm trang phục, mũ, tư thế, bối cảnh, hiệu ứng, thể loại; tích hợp nguồn nhân vật mới (Humaaans, sprite LPC/Kenney, Lottie, 3D KayKit qua @remotion/three); và làm video dọc cho Shorts. Dùng khi bộ kit hiện tại chưa có thứ người dùng cần.
---

# Mở rộng bộ công cụ

## Nguyên tắc
- Mở rộng **trong `src/kit/`** để mọi video dùng lại được. Không chép code riêng vào từng video.
- Giữ phong cách chung: màu phẳng, viền mực `INK` (#1d1a16) dày 6–12 unit, mọi thứ xác định theo frame.
- Mỗi lần thêm: chạy `npm run tsc`, xuất ảnh catalog hoặc showcase tương ứng **và mở ra xem**, rồi cập nhật bảng trong skill liên quan.
- Đừng phá video cũ: xuất ảnh tĩnh `Video-bach-dang` ở frame 680 và 1440 để so.

## Công thức nhanh
| Muốn thêm | Làm ở | Kiểm tra bằng |
|---|---|---|
| Trang phục | mục mới trong `COSTUMES` (`characters/bust/costumes.ts`) | `Catalog-Bust`, `Catalog-Puppet` frame 1–2 |
| Mũ | `HeadgearId` + `case` trong `Headgear`/`HeadgearBack` (`characters/headgear.tsx`) | như trên |
| Tư thế | mục mới trong `POSES` (`characters/puppet/poses.ts`) | `Catalog-Puppet` frame 0 và 3 |
| Bối cảnh | component `<g>` trong `scenery/*.tsx` | cảnh trong `GenreShowcase` hoặc ảnh tĩnh riêng |
| Hiệu ứng | `effects/effects.tsx` (trong cảnh) hoặc `effects/grade.tsx` (toàn khung) | như trên |
| Thể loại | `PALETTES` + `GENRES` + `SAMPLES` | `Showcase-TheLoai` |
| Font | `core/fonts.ts` (kiểm bằng `scripts/check-font.mjs` trước) | `TitleCard` thử |
| Icon | `node scripts/icons.mjs add …` | `Icon` |

## Video dọc (Shorts 9:16)
Trong `kichban.json` đặt `"width": 1080, "height": 1920`. Các component trong kit đang giả định khung 1920×1080 (`camTransform`, `toScreen`, `Rain`, `Subtitles`…). Cách làm:
1. Dựng thế giới như bình thường, rồi dùng máy quay `zoom` khoảng 1.78 để cắt dọc vùng quan trọng. Lưu ý tâm khung dọc là (540, 960); sửa `camTransform` để nhận kích thước khung, nên thêm tham số `w`/`h` vào `Cam`.
2. Phụ đề đặt cao hơn (prop `bottom` khoảng 380) vì giao diện Shorts che phần đáy.
Đây là việc nên làm khi có video Shorts đầu tiên. Nhớ cập nhật skill này sau khi làm.

## Tích hợp nguồn nhân vật mới (đã nghiên cứu; chi tiết xem `tai-nguyen-giay-phep/nghien-cuu/`)
1. **Humaaans (CC0)**: toàn thân phẳng, đầu, thân và chân tách lớp. Chép path SVG từ `humaaans/src/human/body-parts/*` vào `characters/humaaans/`, rồi ghép 3 lớp và cho xoay thân, chân bằng transform. Hợp với video giải thích hiện đại.
2. **Sprite pixel (LPC / Ninja Adventure / Kenney)**:
   - Viết component `<SpriteSheet src frameW frameH row frames fps />` dùng `<Img>` + `staticFile`, chọn frame theo `Math.floor(f * fps / 30) % frames`.
   - Với LPC (64px, 13 cột): walk là các hàng 8–11, slash 12–15.
   - Thêm `image-rendering: pixelated`.
   - Ghi nguồn đầy đủ (LPC dùng `CREDITS.csv`).
3. **Lottie**: `npm i @remotion/lottie lottie-web` (cùng phiên bản remotion), dùng `<Lottie animationData={json} />` với json được memo. Chỉ dùng file LottieFiles có giấy phép rõ ràng.
4. **3D (KayKit CC0 / Quaternius)**:
   - `npm i @remotion/three three @react-three/fiber @react-three/drei`.
   - Dùng `<ThreeCanvas width height>`, nạp model bằng `useGLTF`, animate bằng `mixer.setTime(frame/fps)`.
   - Render với `--gl=angle`.
   - **Không đưa file gốc Quaternius lên repo công khai.**

## Lộ trình đề xuất
1. Ghép giọng đọc thật cho video Bạch Đằng (skill `giong-doc`).
2. Helper `VoiceTrack` + karaoke.
3. Hỗ trợ khung dọc trong `camTransform`.
4. Thêm Humaaans cho thể loại giải thích.
5. Mở rộng tủ đồ theo các video thực tế.
