# Task Assignment: M7 (Đăng YouTube — Thumbnail & Metadata cho video Hai Bà Trưng)

## Role: Đăng YouTube (M7)
- Working Directory: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m7_dang_youtube\`
- Target Video: `hai-ba-trung`

## Nhiệm vụ chi tiết:
1. Tạo file `src/videos/hai-ba-trung/youtube.json`:
   - `"title"`: "Hai Bà Trưng: Cuộc Khởi Nghĩa Làm Rung Chuyển Phương Bắc (Năm 40–43)"
   - `"titleAlternatives"`: Ít nhất 2 phương án giật tít hấp dẫn
   - `"description"`: Móc câu mở đầu + tóm tắt 5 chương lịch sử hào hùng + danh mục nguồn và ghi công
   - `"tags"`: 12-15 từ khóa chuẩn SEO (hai bà trưng, trưng trắc, trưng nhị, thi sách, tô định, mã viện, mê linh, hát môn, lãng bạc, cấm khê, khởi nghĩa hai bà trưng, lịch sử việt nam...)
   - `"hashtags"`: ["#HaiBaTrung", "#LichSuVietNam", "#KhoiNghiaHaiBaTrung"]
   - `"category"`: "Giáo dục"

2. Tạo component Thumbnail `src/videos/hai-ba-trung/thumbnail.tsx`:
   - Dùng khuôn `Thumbnail` từ `../../kit/thumbnail/Thumbnail`.
   - Bối cảnh hoàng hôn rực lửa, mây khói sa trường và cờ khởi nghĩa Mê Linh.
   - Hình tượng Trưng Trắc giơ kiếm hiên ngang (`Bust` costume `haiBaTrung`, `face: "Driven"`, `raise: 1`, `hold: "sword"`, chiếm 40-50% khung hình).
   - Chữ lớn tương phản mạnh: "HAI BÀ TRƯNG / QUẬT KHỞI" (hoặc "HAI BÀ TRƯNG / RUNG CHUYỂN BẮC THUỘC", font `headline`, viền đen nổi bật).
   - Con dấu niên đại: "NĂM 40 SCN".
   - Chừa trống góc phải dưới cho nhãn thời lượng YouTube.

3. Cập nhật `src/videos/hai-ba-trung/index.tsx`:
   - Import `HaiBaTrungThumbnail` từ `./thumbnail`.
   - Bổ sung `thumbnail: HaiBaTrungThumbnail` vào default export:
     ```tsx
     export default { slug: "hai-ba-trung", component: Video, durationInFrames: total, kichban, thumbnail: HaiBaTrungThumbnail };
     ```

4. Render thử nghiệm thumbnail và thông tin YouTube:
   - Chạy lệnh xuất thông tin YouTube:
     ```bash
     node scripts/youtube.mjs hai-ba-trung
     ```
   - Chạy render ảnh thumbnail:
     ```bash
     npx remotion still Thumb-hai-ba-trung out/hai-ba-trung/hai-ba-trung-thumbnail.jpg --image-format=jpeg --jpeg-quality=90 --scale=0.6667
     ```
   - Mở xem ảnh tĩnh để kiểm tra độ sắc nét và tính tương phản khi hiển thị ở kích thước nhỏ.

5. Chạy kiểm tra cổng máy M7:
   ```bash
   npm run kiem-video -- hai-ba-trung --buoc=dang
   ```
   Yêu cầu: Lệnh in `✔ Đạt: dang`.

6. Viết báo cáo `handoff.md` trong thư mục làm việc và gửi thông báo qua send_message.


## 2026-11-04T10:27:14Z
From: f7d8615f-7e5e-4f76-8dcc-7f5c6d231246
Priority: MESSAGE_PRIORITY_HIGH

You are the YouTube Publishing & Thumbnail Designer (Đăng YouTube - M7) for video `hai-ba-trung`.
Your working directory is: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m7_dang_youtube\`

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

First, read the authoritative user request at:
`c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\ORIGINAL_REQUEST.md`

Then, read your task assignment at:
`c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m7_dang_youtube\DISPATCH.md`

Read the pipeline guide:
- `.agents/skills/day-chuyen/SKILL.md` (specifically M7 section)
- `.agents/skills/dang-youtube/SKILL.md`
- `AGENTS.md`

Your tasks:
1. Create `src/videos/hai-ba-trung/youtube.json`.
2. Create `src/videos/hai-ba-trung/thumbnail.tsx` with hero Trưng Trắc, bold headline, and year stamp.
3. Export thumbnail in `src/videos/hai-ba-trung/index.tsx`.
4. Run `node scripts/youtube.mjs hai-ba-trung` and `npx remotion still Thumb-hai-ba-trung out/hai-ba-trung/hai-ba-trung-thumbnail.jpg --image-format=jpeg --jpeg-quality=90 --scale=0.6667`.
5. Run gate verification: `npm run kiem-video -- hai-ba-trung --buoc=dang` to ensure it prints `✔ Đạt: dang`.
6. Write `handoff.md` in your working directory and notify the orchestrator via send_message.
