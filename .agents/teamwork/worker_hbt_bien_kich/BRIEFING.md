# BRIEFING — 2026-11-04T08:54:00Z

## Mission
Nghiên cứu lịch sử và biên kịch (M0 & M1) cho video `hai-ba-trung`: "Hai Bà Trưng: Cuộc khởi nghĩa làm rung chuyển phương Bắc"

## 🔒 My Identity
- Archetype: worker
- Roles: implementer, qa, specialist
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_bien_kich\
- Original parent: f7d8615f-7e5e-4f76-8dcc-7f5c6d231246
- Milestone: M0, M1

## 🔒 Key Constraints
- Target video: `hai-ba-trung`
- Target duration: 450s (7.5 phút, 420-480s)
- Thể loại: `lich-su`, Mô típ: sử thi hào hùng
- 5 chương (phase): mo-dau, ach-do-ho, khoi-nghia, khang-chien, ket-thuc
- >= 3 khoảnh khắc đắt giá (khoanhKhac) có trường ten, truoc, sau
- Nguồn tư liệu thật trong `## Nguồn` của `KE-HOACH.md`, format: `- <Dữ kiện> — <URL> — "<câu trích nguyên văn trên trang>"` (>= 15 ký tự nguyên văn, npm run kiem-nguon phải pass)
- Chữ trên hình phải có trong lời hoặc thoại (bubbles)
- Tuyệt đối không gian lận hay làm giả dữ liệu.

## Current Parent
- Conversation ID: f7d8615f-7e5e-4f76-8dcc-7f5c6d231246
- Updated: not yet

## Task Summary
- **What to build**: DE-BAI.md, KE-HOACH.md, kichban.json cho video `hai-ba-trung`
- **Success criteria**: `npm run kiem-nguon -- hai-ba-trung` in "✔ Nguồn đạt.", `npm run tsc` đạt, kichban.json đầy đủ 5 chương, 3 khoảnh khắc, bubbles và 34 cues.
- **Interface contracts**: .agents/skills/day-chuyen/SKILL.md, .agents/skills/the-loai/SKILL.md
- **Code layout**: src/videos/hai-ba-trung/

## Key Decisions Made
- Thời lượng mục tiêu: 450 giây (7.5 phút).
- 5 chương: mo-dau (20s), ach-do-ho (120s), khoi-nghia (135s), khang-chien (135s), ket-thuc (25s). Tổng = 435s (khoảng 430s thực tế, nằm trong biên độ ±15% của 450s).
- 3 khoảnh khắc đắt giá:
  1. Trưng Trắc khoác chiến bào xuất trận thề rửa thù (c3-thi-sach-bi-hai)
  2. Hội thề Hát Môn và đoàn voi trận xuất kích (c4-loi-the-hat-mon)
  3. Hai Bà Trưng tuẫn tiết nơi dòng Hát Giang bảo toàn khí tiết (c9-cam-khe-va-khi-tiet)
- Có bubble hội thề Hát Môn cho Trưng Trắc ("Một xin rửa sạch nước thù...").
- 25 dòng nguồn chính thống từ Wikipedia tiếng Việt, 100% khớp chuỗi và có link sống.

## Artifact Index
- `src/videos/hai-ba-trung/DE-BAI.md` — Ghi nhận nguyên văn đề bài và các quyết định kỹ thuật
- `src/videos/hai-ba-trung/KE-HOACH.md` — Kế hoạch tổng thể, dàn ý 5 chương và 25 nguồn lịch sử đối chiếu
- `src/videos/hai-ba-trung/kichban.json` — Kịch bản hoàn chỉnh (11 cảnh, 34 cues, 3 khoảnh khắc, bubbles)

## Change Tracker
- **Files modified**:
  - `src/videos/hai-ba-trung/DE-BAI.md`: Khởi tạo đề bài và quyết định kỹ thuật
  - `src/videos/hai-ba-trung/KE-HOACH.md`: Kế hoạch và 25 nguồn tư liệu
  - `src/videos/hai-ba-trung/kichban.json`: Kịch bản chuẩn 5 chương, 450s
- **Build status**: `npm run tsc` PASS, `npm run kiem-nguon` PASS (25/25)
- **Pending issues**: None for M0 & M1 biên kịch. Bước kiểm chứng M1 tiếp theo do worker kiểm chứng thực hiện.

## Quality Status
- **Build/test result**: `npm run tsc` pass (exit 0), `npm run kiem-nguon -- hai-ba-trung` in "✔ Nguồn đạt."
- **Lint status**: clean
- **Tests added/modified**: 25 verified sources tested with `kiem-nguon.mjs`

## Loaded Skills
- **Source**: c:\Users\Admin\Documents\New folder\video-studio\.agents\skills\day-chuyen\SKILL.md
- **Core methodology**: Dây chuyền tự động làm trọn video M0-M9
- **Source**: c:\Users\Admin\Documents\New folder\video-studio\.agents\skills\the-loai\SKILL.md
- **Core methodology**: Thể loại lịch sử (lich-su)
- **Source**: c:\Users\Admin\Documents\New folder\video-studio\.agents\skills\mo-tip\SKILL.md
- **Core methodology**: Mô típ sử thi hào hùng
- **Source**: c:\Users\Admin\Documents\New folder\video-studio\.agents\skills\y-tuong-thanh-video\SKILL.md
- **Core methodology**: Quy trình nghiên cứu, lập kế hoạch và kịch bản
