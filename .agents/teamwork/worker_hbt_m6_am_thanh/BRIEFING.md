# BRIEFING — 2026-11-04T10:25:00Z

## Mission
Thiết kế âm thanh và nhạc nền (M6) cho video `hai-ba-trung`, cấu hình music cho 11 cảnh, thêm sfx cho các khung (đặc biệt 3 khoảnh khắc đắt giá), đạt chuẩn mix và kiểm tra tự động `npm run kiem-video -- hai-ba-trung --buoc=am-thanh`.

## 🔒 My Identity
- Archetype: worker
- Roles: implementer, qa, specialist
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m6_am_thanh
- Original parent: f7d8615f-7e5e-4f76-8dcc-7f5c6d231246
- Milestone: M6 Âm thanh

## 🔒 Key Constraints
- Đảm bảo 3 khoảnh khắc đắt giá có SFX.
- Mọi SFX ID phải có trong `src/kit/audio/sfx-library.json`.
- Mọi cảnh phải có music trong `kichban.json` hoặc k.music; volume vừa phải (0.12 - 0.18).
- Đo mix: 100% câu thoại giọng nổi hơn nền >= 10 dB (hoặc <= 10% ở 6-10 dB, không câu nào < 6 dB).
- Vượt qua `npm run kiem-video -- hai-ba-trung --buoc=am-thanh`.
- Không phá vỡ các video cũ và tuân thủ nguyên tắc tối thiểu thay đổi.

## Current Parent
- Conversation ID: f7d8615f-7e5e-4f76-8dcc-7f5c6d231246
- Updated: 2026-11-04T10:24:12Z

## Task Summary
- **What to build**: Cấu hình music cho 11 cảnh trong `kichban.json`, cấu hình sfx trong `khung/*.json`, kiểm tra mix stem giọng và stem nền, chạy cổng kiểm `am-thanh`.
- **Success criteria**: `npm run kiem-video -- hai-ba-trung --buoc=am-thanh` in `✔ Đạt: am-thanh`.
- **Interface contracts**: `src/videos/hai-ba-trung/kichban.json`, `src/videos/hai-ba-trung/khung/*.json`, `src/kit/audio/sfx-library.json`.
- **Code layout**: `src/videos/hai-ba-trung/`.

## Key Decisions Made
- Cấu hình nhạc nền theo từng cảnh với âm lượng `volume: 0.15` (vừa phải, thuộc dải gợi ý 0.12 - 0.18) để giữ giọng thuyết minh luôn nổi hơn nền >= 10 dB.
- Chọn nhạc theo tiến trình câu chuyện: `a-dong-generic-2-minute-asian-arran` (mở đầu), `a-dong-solemn-asian-string-melody-l` (ách đô hộ), `cang-thang-tension` (Tô Định bạo ngược), `bi-trang-sad-orchestral-theme` (Thi Sách bị hại & tuẫn tiết Cấm Khê), `hung-trang-determined-pursuit-epic-orch` (lời thề Hát Môn & quét sạch 65 thành), `chien-thang-victory` (Tô Định tháo chạy), `chien-thang-new-sunrise-v2` (định đô Mê Linh), `hung-trang-battle-theme-a` (Mã Viện nam chinh), `chien-thang-a-legend-will-rise-orchestra` (kết thúc tri ân).
- Căn chỉnh sfx khung `k204` của khoảnh khắc 2: dời tiếng trống trận và giảm âm lượng nhịp (`trong-tran@0.5:0.6`, `trong-tran-nhip@1.0:0.3`) để đạt 100% câu thoại giọng nổi hơn nền >= 10 dB (thấp nhất 11.6 dB, trung vị 18.1 dB, 0 câu nào < 10 dB).

## Artifact Index
- `.agents/teamwork/worker_hbt_m6_am_thanh/handoff.md` — Handoff report

## Change Tracker
- **Files modified**:
  - `src/videos/hai-ba-trung/kichban.json`: Thêm cấu hình `music` cho 11 cảnh và `music` fallback video.
  - `src/videos/hai-ba-trung/khung/khoi-nghia.json`: Vi chỉnh sfx của khung `k204` để không đè giọng.
  - `src/videos/hai-ba-trung/phan-canh.json`: Đồng bộ tự động từ `khung/*.json`.
- **Build status**: `npm run tsc` PASS, `npm run kiem-video -- hai-ba-trung --buoc=am-thanh` PASS (`✔ Đạt: am-thanh`).
- **Pending issues**: None.

## Quality Status
- **Build/test result**: PASS (`✔ am-thanh (307s) ✔ Đạt: am-thanh`)
- **Lint status**: 0 violations
- **Mix quality**: 40/40 câu (100%) đạt `✔ rõ` (chênh lệch >= 10 dB, min 11.6 dB, median 18.1 dB).

## Loaded Skills
- **Source**: `.agents/skills/am-thanh/SKILL.md`
  - **Local copy**: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m6_am_thanh\am-thanh.SKILL.md`
  - **Core methodology**: Thiết kế âm thanh, hiệu ứng sfx, âm nền lặp, trống, tuốt kiếm, tiếng hô xung trận và nhạc nền, kiểm tra âm lượng mix.
- **Source**: `.agents/skills/day-chuyen/SKILL.md`
  - **Local copy**: `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m6_am_thanh\day-chuyen.SKILL.md`
  - **Core methodology**: Quy trình dây chuyền tự động M0-M9, tiêu chí cổng kiểm M6 `--buoc=am-thanh`.
