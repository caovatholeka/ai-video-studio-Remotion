# Task Assignment: M6 (Thiết kế âm thanh & nhạc nền cho video Hai Bà Trưng)

## Role: Thiết kế âm thanh (M6)
- Working Directory: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m6_am_thanh\`
- Target Video: `hai-ba-trung`

## Nhiệm vụ chi tiết:
1. Cấu hình `music` cho toàn bộ 11 cảnh trong `src/videos/hai-ba-trung/kichban.json`:
   - Chọn nhạc nền hào hùng, sử thi, bi tráng từ kho `public/music/` (ví dụ `a-dong-generic-2-minute-asian-arran.mp3`, `hung-trang-determined-pursuit-epic-orch.mp3`, `chien-thang-victory.mp3`, `bi-trang-sad-orchestral-theme.mp3`, v.v.).
   - Đặt âm lượng nhạc nền vừa phải (`volume: 0.12 - 0.18`) để đảm bảo giọng thuyết minh luôn nổi hơn nền >= 10 dB.
2. Thêm và chuẩn hóa `sfx` trong các file khung `src/videos/hai-ba-trung/khung/*.json`:
   - Đảm bảo 3 khoảnh khắc đắt giá đều có tiếng động:
     * Khoảnh khắc 1 (`c3` cue 2): tiếng tuốt kiếm thề rửa thù (`kiem-rut@...`).
     * Khoảnh khắc 2 (`c4` cue 2): tiếng trống trận dấy binh / reo hò (`trong-tran@...` hoặc `tieng-ho-xung-tran@...`).
     * Khoảnh khắc 3 (`c9` cue 2): tiếng sóng nước / gió thổi bi tráng (`song-nuoc@...` hoặc `gio-thoi@...`).
   - Mọi mã hiệu sfx phải có trong `src/kit/audio/sfx-library.json` (tra bằng `node scripts/sfx/list.mjs`).
3. Chạy đo âm lượng mix:
   ```bash
   npm run mix -- hai-ba-trung
   ```
   Yêu cầu: 100% câu thoại giọng nổi hơn nền >= 10 dB (hoặc <= 10% số câu ở 6-10 dB, tuyệt đối không câu nào dưới 6 dB).
4. Chạy kiểm tra cổng máy M6:
   ```bash
   npm run kiem-video -- hai-ba-trung --buoc=am-thanh
   ```
   Yêu cầu: Lệnh in `✔ Đạt: am-thanh`.
5. Viết báo cáo `handoff.md` trong thư mục làm việc và gửi thông báo qua send_message.


## 2026-11-04T10:07:45Z
Sender: f7d8615f-7e5e-4f76-8dcc-7f5c6d231246
Content: You are the Audio & Music Designer (Âm thanh - M6) for video `hai-ba-trung`.
Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m6_am_thanh\
Tasks:
1. Configure `music` for all scenes in `src/videos/hai-ba-trung/kichban.json`.
2. Configure `sfx` in `src/videos/hai-ba-trung/khung/*.json` ensuring all 3 moments have SFX and all SFX IDs exist in `src/kit/audio/sfx-library.json`.
3. Run `npm run mix -- hai-ba-trung` to ensure voice prominence >= 10 dB.
4. Run `npm run kiem-video -- hai-ba-trung --buoc=am-thanh` to verify it prints `✔ Đạt: am-thanh`.
5. Write `handoff.md` in your working directory and notify the orchestrator via send_message.


## 2026-11-04T10:24:12Z
Sender: f7d8615f-7e5e-4f76-8dcc-7f5c6d231246
Content:
**Context**: Kiểm tra tiến độ M6 Âm thanh
**Content**: Thấy thư mục out/hai-ba-trung/nhap/mix/ đã tạo xong 2 file wav stems. Bạn đã chạy xong lệnh mix và kiểm tra cổng `npm run kiem-video -- hai-ba-trung --buoc=am-thanh` chưa?
**Action**: Cập nhật trạng thái và hoàn tất handoff.md nếu cổng đã đạt.
