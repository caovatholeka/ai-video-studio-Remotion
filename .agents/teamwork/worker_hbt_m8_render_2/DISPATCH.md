# Task Assignment: M8 (Render video & kiểm định chuyển động cho Hai Bà Trưng - Replacement Worker)

## Role: Render (M8 Replacement)
- Working Directory: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m8_render_2\`
- Target Video: `hai-ba-trung`

## Context:
Quá trình render `npm run render -- hai-ba-trung` đã chạy thành công trước đó, các file sau đã được kết xuất đầy đủ tại `out/hai-ba-trung/`:
- `out/hai-ba-trung/hai-ba-trung.mp4` (~713 MB, 1080p, âm thanh chuẩn hóa -14 LUFS)
- `out/hai-ba-trung/hai-ba-trung.srt` (phụ đề tiếng Việt)
- `out/hai-ba-trung/hai-ba-trung-thumbnail.jpg` (ảnh thumbnail 1280x720)
- `out/hai-ba-trung/hai-ba-trung-youtube.txt` (thông tin xuất bản)
- `out/hai-ba-trung/hai-ba-trung-credits.txt` (nguồn tài nguyên)

Tuy nhiên, tác nhân render trước đó bị ngắt kết nối mạng ngay khi render xong, chưa kịp chạy công cụ soát hình `soat-hinh.mjs` và cổng kiểm tra `render`.

## Nhiệm vụ chi tiết:
1. Xác nhận các file kết xuất tại `out/hai-ba-trung/` đã đầy đủ và nguyên vẹn.
2. Chạy công cụ soát hình và kiểm định chuyển động:
   ```bash
   node scripts/soat-hinh.mjs hai-ba-trung
   ```
   Kiểm tra các chỉ số theo tiêu chuẩn sàn `scripts/lib/san.mjs`:
   - Trung vị chuyển động >= 2.5
   - Tỷ lệ số giây gần đứng yên <= 5%
   - Số đoạn đứng yên >= 6 giây = 0
   - Xác nhận tạo ra `out/hai-ba-trung/nhap/soat-16.png` và `out/hai-ba-trung/nhap/soat-khoanh-khac.png`.

3. Chạy kiểm tra cổng máy M8:
   ```bash
   npm run kiem-video -- hai-ba-trung --buoc=render
   ```
   Yêu cầu: Lệnh in `✔ Đạt: render`.

4. Viết báo cáo `handoff.md` trong thư mục làm việc và gửi thông báo qua `send_message`.

## 2026-11-04T11:03:46Z
[Message] timestamp=2026-11-04T11:03:46Z sender=f7d8615f-7e5e-4f76-8dcc-7f5c6d231246 priority=MESSAGE_PRIORITY_HIGH content=You are the Video Rendering and Motion Quality Specialist Replacement (Render - M8) for video `hai-ba-trung`.
Your working directory is: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m8_render_2\`

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A teamwork_auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

First, read the authoritative user request at:
`c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\ORIGINAL_REQUEST.md`

Then, read your task assignment at:
`c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m8_render_2\DISPATCH.md`

Read the pipeline guide:
- `.agents/skills/day-chuyen/SKILL.md` (specifically M8 Render section)
- `AGENTS.md`

Context:
The video render `npm run render -- hai-ba-trung` has already succeeded and produced:
- `out/hai-ba-trung/hai-ba-trung.mp4` (~713MB)
- `out/hai-ba-trung/hai-ba-trung.srt`
- `out/hai-ba-trung/hai-ba-trung-thumbnail.jpg`
- `out/hai-ba-trung/hai-ba-trung-youtube.txt`
- `out/hai-ba-trung/hai-ba-trung-credits.txt`

Your tasks:
1. Verify the rendered video files exist and are intact.
2. Run `node scripts/soat-hinh.mjs hai-ba-trung` to evaluate motion statistics and generate `soat-16.png` & `soat-khoanh-khac.png`.
3. Run gate verification: `npm run kiem-video -- hai-ba-trung --buoc=render` to ensure it prints `✔ Đạt: render`.
4. Write `handoff.md` in your working directory and notify the orchestrator via send_message.
