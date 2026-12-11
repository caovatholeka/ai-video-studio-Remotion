# BRIEFING — 2026-11-04T09:52:00Z

## Mission
Xây dựng phân cảnh chi tiết cho hai chương `khang-chien` và `ket-thuc` của video `hai-ba-trung` (src/videos/hai-ba-trung/khung/khang-chien.json và ket-thuc.json), vượt qua các cổng kiểm định tự động kiem-phan-canh và xuất ảnh khung.

## 🔒 My Identity
- Archetype: worker
- Roles: implementer, qa, specialist
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_m4_c3\
- Original parent: f7d8615f-7e5e-4f76-8dcc-7f5c6d231246
- Milestone: M4 — Đạo diễn chương (khang-chien & ket-thuc)

## 🔒 Key Constraints
- Mọi thứ phải xác định theo frame (không Math.random, Date.now).
- Cảnh c7, c8, c9 cho khang-chien.json; c10 cho ket-thuc.json.
- Mỗi cảnh tu: 0, khung liên tiếp nối tiếp nhau, khung cuối kết thúc đúng thời lượng cảnh (durationInFrames/fps).
- Khoảnh khắc đắt giá 3 (c9 cue 2) phủ bởi khung co: "can" hoặc "dacTa" (hoặc Artifact / tu-dung).
- kn-028: Cung điện Mê Linh dùng diaDiem kinhDoMeLinh, Lãng Bạc dùng chienTruongLangBac.
- Tỷ lệ cận/đặc tả toàn chương >= 25%.
- Nhịp dựng 5-14 khung/phút.
- Ít nhất 1 khung không phải mặt người (Artifact, MapShot, Establishing).
- Ít nhất 3 mẫu khung khác nhau nếu chương >= 6 khung.
- 100% chữ trên hình có trong lời hoặc thoại (không bịa số/năm).
- Kiểm tra qua cổng: npm run kiem-phan-canh -- hai-ba-trung --code --tu-dong --chuong=khang-chien (và ket-thuc)
- Xuất ảnh khung: npm run anh-khung -- hai-ba-trung --chuong=khang-chien (và ket-thuc)

## Current Parent
- Conversation ID: f7d8615f-7e5e-4f76-8dcc-7f5c6d231246
- Updated: not yet

## Task Summary
- **What to build**: src/videos/hai-ba-trung/khung/khang-chien.json và ket-thuc.json
- **Success criteria**: Cả 2 chương qua npm run kiem-phan-canh --code --tu-dong và npm run anh-khung.
- **Interface contracts**: phan-canh.json, kichban.json, mau.json
- **Code layout**: src/videos/hai-ba-trung/khung/

## Key Decisions Made
- `khang-chien.json`: Gồm 17 khung (k301 -> k317) qua 3 cảnh c7 (5 khung), c8 (6 khung), c9 (6 khung). Đạt 41% cận/đặc tả, 8.2 khung/phút, 6 mẫu khung đa dạng (Crowd, Establishing, Portrait, Cards, Artifact, MapShot), 6 khung không phải mặt người.
- Khoảnh khắc đắt giá 3 (c9 cue 2: Hai Bà Trưng tuẫn tiết nơi dòng Hát Giang) được bố trí tại k315 với cỡ cảnh dacTa (Portrait), địa điểm songHatMon, sfx song-nuoc và toe-nuoc-lon bi tráng.
- Địa điểm tuân thủ triệt để KN-028: kinhDoMeLinh cho điện Mê Linh, chienTruongLangBac cho đầm lầy Lãng Bạc khói lửa sương mù, vungNuiCamKhe cho căn cứ Cấm Khê, songHatMon cho bến sông Hát Giang.
- `ket-thuc.json`: Gồm 4 khung (k401 -> k404) cho cảnh c10 (25.0s), đạt 50% cận/đặc tả, 9.6 khung/phút, 4 mẫu khung (Portrait, Establishing, Cards, Artifact), kết thúc bằng khung Artifact k404 trống đồng Đông Sơn xoay tròn rực rỡ kêu gọi Đăng ký kênh (Subscribe CTA).
- 100% từ ngữ trên hình xuất hiện trong lời đọc / vai diễn, không có chữ lạ, không có số hay năm bịa đặt.

## Artifact Index
- src/videos/hai-ba-trung/khung/khang-chien.json
- src/videos/hai-ba-trung/khung/ket-thuc.json
- out/hai-ba-trung/nhap/khung-ghep-khang-chien.png
- out/hai-ba-trung/nhap/khung-ghep-ket-thuc.png
- .agents/teamwork/worker_hbt_m4_c3/handoff.md

## Change Tracker
- **Files modified**:
  - `src/videos/hai-ba-trung/khung/khang-chien.json`: Tạo 17 khung k301-k317 cho c7, c8, c9
  - `src/videos/hai-ba-trung/khung/ket-thuc.json`: Tạo 4 khung k401-k404 cho c10 kèm Subscribe CTA
- **Build status**: Pass 100% (tsc, kiem-phan-canh, anh-khung)
- **Pending issues**: none

## Quality Status
- **Build/test result**: Passed kiem-phan-canh --code --tu-dong for both khang-chien and ket-thuc; passed anh-khung visual inspection.
- **Lint status**: clean
- **Tests added/modified**: validation via kiem-phan-canh

## Loaded Skills
- Source: .agents/skills/dao-dien-hinh-anh/SKILL.md
- Local copy: loaded directly
- Core methodology: Tư duy đạo diễn hình ảnh, chia khung hình, cỡ cảnh, chuyển cảnh, khoảnh khắc đắt giá.
- Source: .agents/skills/day-chuyen/SKILL.md
- Local copy: loaded directly
- Core methodology: Dây chuyền tự động, quy tắc M4 kiểm tra phân cảnh theo chương.
