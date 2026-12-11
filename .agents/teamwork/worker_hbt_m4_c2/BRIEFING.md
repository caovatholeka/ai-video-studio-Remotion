# BRIEFING — 2026-11-04T09:56:00Z

## Mission
Xây dựng phân cảnh chi tiết cho chương khoi-nghia (`src/videos/hai-ba-trung/khung/khoi-nghia.json`) cho video hai-ba-trung, vượt qua các cổng kiểm định tự động.

## 🔒 My Identity
- Archetype: worker
- Roles: implementer, qa, specialist
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m4_c2\
- Original parent: f7d8615f-7e5e-4f76-8dcc-7f5c6d231246
- Milestone: M4 — Đạo diễn chương (khoi-nghia)

## 🔒 Key Constraints
- Đọc kịch bản `kichban.json` các cảnh c4, c5, c6 và `phan-canh.json`.
- Tạo `src/videos/hai-ba-trung/khung/khoi-nghia.json`.
- Các khung id: k201, k202, ...
- Mỗi cảnh tu: 0, khung sau nối tiếp khung trước, kết thúc đúng durationInFrames / fps.
- Moment 2 tại c4 cue 2 covered by close-up/detail ("can" hoặc "dacTa", hoặc Artifact/tu-dung).
- Thoại bong bóng: Cảnh c4 có bubbles lời thề Hát Môn: "thoai" khớp 100% text từ bubbles.
- Tỷ lệ khung cận/đặc tả toàn chương >= 25%.
- Nhịp dựng 5-14 khung/phút.
- Không để Cards trống ô giữa.
- Chạy npm run kiem-phan-canh -- hai-ba-trung --code --tu-dong --chuong=khoi-nghia (exit code 0).
- Chạy npm run anh-khung -- hai-ba-trung --chuong=khoi-nghia.
- Viết handoff.md và send_message.

## Current Parent
- Conversation ID: f7d8615f-7e5e-4f76-8dcc-7f5c6d231246
- Updated: not yet

## Task Summary
- **What to build**: Phân cảnh chi tiết chương 2 `khoi-nghia` (c4, c5, c6) vào file `src/videos/hai-ba-trung/khung/khoi-nghia.json`
- **Success criteria**: kiem-phan-canh và anh-khung chạy thành công không có lỗi, đạt chuẩn tỷ lệ cận/đặc tả, nhịp dựng, khớp bubbles và khoảnh khắc đắt giá.
- **Interface contracts**: `src/kit/shots/mau.json`, `phan-canh.json`, `day-chuyen/SKILL.md`
- **Code layout**: `src/videos/hai-ba-trung/khung/khoi-nghia.json`

## Key Decisions Made
- Thiết kế 15 khung (k201-k215) cho 3 cảnh c4, c5, c6: c4 (k201-k205: 45s), c5 (k206-k210: 38.33s), c6 (k211-k215: 39.57s).
- Sử dụng 6 mẫu khung: Establishing, Crowd, Portrait, Artifact, MapShot, Cards.
- Khung k203 có bong bóng thoại khớp 100% lời thề Hát Môn từ bubbles của cảnh c4.
- Khung k204 là Artifact đặc tả cờ khởi nghĩa Mê Linh (cỡ dacTa) phủ trọn cue 2 của c4 đáp ứng khoảnh khắc đắt giá 2.
- 5 khung cận/đặc tả (33.3% >= 25%), 5 khung không phải mặt người.
- Chữ trên hình dùng chữ thuần tiếng Việt khớp 100% lời thoại / tên nhân vật / vai trò, không tự chế số / niên đại.
- Dùng nét mặt "Driven" (thay vì "Determined" không có trong react-peeps) để đảm bảo render trơn tru.

## Artifact Index
- `src/videos/hai-ba-trung/khung/khoi-nghia.json` — Phân cảnh chi tiết chương khoi-nghia
- `out/hai-ba-trung/nhap/khung-ghep-khoi-nghia.png` — Ảnh ghép 15 khung của chương khoi-nghia
- `out/hai-ba-trung/nhap/khung/van-tay.json` — Vân tay phần hình của các khung

## Change Tracker
- **Files modified**: `src/videos/hai-ba-trung/khung/khoi-nghia.json` (tạo mới)
- **Build status**: PASS (`npm run kiem-phan-canh` 0 errors, `npm run anh-khung` 0 errors, `npm run tsc` 0 errors)
- **Pending issues**: None

## Quality Status
- **Build/test result**: PASS
- **Lint status**: Clean
- **Tests added/modified**: 15 khung phân cảnh, đạt chuẩn sàn chất lượng

## Loaded Skills
- **Source**: .agents/skills/day-chuyen/SKILL.md
- **Local copy**: .agents/skills/day-chuyen/SKILL.md
- **Core methodology**: Dây chuyền tự động làm trọn một video từ đề bài bằng /teamwork, các mốc M0-M9 và cổng máy kiem-video/kiem-phan-canh.
- **Source**: .agents/skills/dao-dien-hinh-anh/SKILL.md
- **Local copy**: .agents/skills/dao-dien-hinh-anh/SKILL.md
- **Core methodology**: Tư duy đạo diễn hình ảnh: chia khung, cỡ cảnh, chuyển động máy quay, dựng khoảnh khắc đắt giá.
