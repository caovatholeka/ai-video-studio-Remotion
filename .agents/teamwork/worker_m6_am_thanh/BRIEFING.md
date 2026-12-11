# BRIEFING — 2026-11-03T21:36:00Z

## Mission
Thiết kế âm thanh và nhạc nền cho video `bac-thuoc-khoi-dau` (M6 · Âm thanh trong day-chuyen), đảm bảo độ chênh giọng/nền ≥ 10 dB và vượt qua cổng máy `kiem-video --buoc=am-thanh`.

## 🔒 My Identity
- Archetype: worker
- Roles: implementer, qa, specialist
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m6_am_thanh
- Original parent: 36989de8-8ee6-4dad-b3dd-ca288e04f8d9
- Milestone: M6 · Âm thanh

## 🔒 Key Constraints
- Bố trí `music` trong `src/videos/bac-thuoc-khoi-dau/kichban.json` không để cảnh nào thiếu.
- Bố trí `sfx` trong `src/videos/bac-thuoc-khoi-dau/khung/*.json` dùng ID có trong `sfx-library.json`.
- BẮT BUỘC: 3 khoảnh khắc đắt giá (cảnh 4 C1, cảnh 7 C2, cảnh 12 C3) PHẢI CÓ ÍT NHẤT 1 TIẾNG ĐỘNG SFX bao phủ thời gian câu thoại đó.
- Không sửa trường hình ảnh trong file khung để tránh làm mất vân tay hình ảnh đã soát ở M5.
- Chạy `npm run mix -- bac-thuoc-khoi-dau`: Giọng nổi hơn nền ≥ 10 dB trên phần lớn câu (tối đa 10% câu ở 6-10 dB, 0 câu < 6 dB).
- Cổng `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=am-thanh` phải in `✔ am-thanh` và `✔ Đạt: am-thanh`.

## Current Parent
- Conversation ID: 36989de8-8ee6-4dad-b3dd-ca288e04f8d9
- Updated: 2026-11-03T21:36:00Z

## Task Summary
- **What to build**: Cấu hình nhạc nền `music` và tiếng động `sfx` cho toàn bộ cảnh / khung của `bac-thuoc-khoi-dau`.
- **Success criteria**:
  1. `npm run mix -- bac-thuoc-khoi-dau` đạt yêu cầu loudness / dB chênh lệch: ĐÃ ĐẠT (thấp nhất 9.4 dB, trung vị 19.9 dB, 36/37 câu đạt ✔ rõ, 1 câu ~ tạm, 0 câu át giọng).
  2. `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=am-thanh` PASS: ĐÃ ĐẠT.
  3. `node scripts/kiem-video.mjs bac-thuoc-khoi-dau --buoc=kich-ban,giong,nhan-dien,kit,phan-canh,soat-khung,am-thanh` PASS.
- **Interface contracts**: `src/kit/audio/sfx-library.json`, `scripts/kiem-video.mjs`, `scripts/audio-mix-check.mjs`
- **Code layout**: `src/videos/bac-thuoc-khoi-dau/kichban.json`, `src/videos/bac-thuoc-khoi-dau/khung/*.json`

## Key Decisions Made
- Chọn 6 bản nhạc nền CC0 1.0 chia theo 3 chương và diễn biến tâm lý câu chuyện:
  1. Cảnh 1-4 (Chương 1): `a-dong-asianoriental2` (Á Đông huyền sử, 129s liền mạch).
  2. Cảnh 5-6 (Chương 2): `cang-thang-tension` (Đế chế Tây Hán & khủng hoảng cung đình Nam Việt).
  3. Cảnh 7 (Chương 2): `hung-trang-battle-theme-a` (Đại chiến 111 TCN, Phiên Ngung thất thủ).
  4. Cảnh 8-10 (Chương 2 & 3): `bi-trang-sad-orchestral-theme` (Chia đất 9 quận & ách thống trị bóc lột khắc nghiệt).
  5. Cảnh 11 (Chương 3): `a-dong-solemn-asian-string-melody-l` (Âm mưu đồng hóa và sức sống văn hóa Đông Sơn).
  6. Cảnh 12 (Chương 3): `chien-thang-a-legend-will-rise-orchestra` (Hát Môn dấy binh, Hai Bà Trưng phất cờ khởi nghĩa).
- Bố trí SFX chi tiết cho 17 khung hình Chương 1 (`k101`-`k117`) và tinh chỉnh âm lượng ở Chương 2, 3 (giảm các tiếng lớn xuống 0.3 - 0.35).
- Khoảnh khắc 1 (`k116`, `k117`): gán `dong-dau@4.3:0.35` (đóng dấu ban ấn tín) và `pop@4.5:0.3`.
- Khoảnh khắc 2 (`k212`): tinh chỉnh `lua-chay@1.0:0.3` và `no@2.5:0.35`.
- Khoảnh khắc 3 (`k314`): tinh chỉnh `trong-tran-nhip@2.0:0.35`.
- Bảo toàn 100% vân tay hình ảnh `vanTay` cho toàn bộ 49 khung hình để tránh làm cũ M5 soát khung.

## Artifact Index
- `.agents/teamwork/worker_m6_am_thanh/DISPATCH.md` — Chỉ đạo từ Orchestrator
- `.agents/teamwork/worker_m6_am_thanh/BRIEFING.md` — Bộ nhớ làm việc
- `.agents/teamwork/worker_m6_am_thanh/progress.md` — Tiến độ thực hiện
- `.agents/teamwork/worker_m6_am_thanh/handoff.md` — Báo cáo nghiệm thu

## Change Tracker
- **Files modified**:
  - `src/videos/bac-thuoc-khoi-dau/kichban.json`: gán `music` cấp video và 12 cảnh.
  - `src/videos/bac-thuoc-khoi-dau/khung/nha-trieu-va-nam-viet.json`: thêm `sfx` cho toàn bộ 17 khung.
  - `src/videos/bac-thuoc-khoi-dau/khung/nha-han-thon-tinh.json`: tinh chỉnh volume sfx các khung k204, k207-k212, k216.
  - `src/videos/bac-thuoc-khoi-dau/khung/chinh-sach-cai-tri.json`: tinh chỉnh volume sfx các khung k303, k308, k311, k312, k314-k316.
  - `src/videos/bac-thuoc-khoi-dau/phan-canh.json`: tự động đồng bộ từ khung/ qua loadPlan.
- **Build status**: PASS (`✔ am-thanh`).
- **Pending issues**: None

## Quality Status
- **Build/test result**: PASS
- **Lint status**: Clean
- **Tests added/modified**: N/A

## Loaded Skills
- **Source**: .agents/skills/day-chuyen/SKILL.md
  - **Local copy**: .agents/skills/day-chuyen/SKILL.md
  - **Core methodology**: Quy trình tự động hoá làm trọn video qua các cổng kiểm máy.
- **Source**: .agents/skills/am-thanh/SKILL.md
  - **Local copy**: .agents/skills/am-thanh/SKILL.md
  - **Core methodology**: Thiết kế âm thanh, sfx, nhạc nền, mix âm lượng và đồng bộ thời gian.
