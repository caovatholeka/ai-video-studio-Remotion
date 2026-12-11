# BRIEFING — 2026-11-03T20:14:00Z

## Mission
Thực hiện M0 (khởi tạo dự án & DE-BAI.md) và M1 (nghiên cứu KE-HOACH.md, biên kịch kichban.json) cho video "1.000 Năm Bắc Thuộc Bắt Đầu Như Thế Nào?" (slug: bac-thuoc-khoi-dau), đạt kiểm nguồn tự động `npm run kiem-nguon`.

## 🔒 My Identity
- Archetype: worker_m0_m1_bien_kich
- Roles: implementer, qa, specialist
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m0_m1_bien_kich
- Original parent: 36989de8-8ee6-4dad-b3dd-ca288e04f8d9
- Milestone: M0 & M1

## 🔒 Key Constraints
- Không sửa file kiem-chung.json (do vai kiểm chứng độc lập thực hiện).
- Không hardcode test results hay tạo facade implementations.
- Câu trích trong KE-HOACH.md ## Nguồn phải nằm trong ngoặc kép "" (ít nhất 15 ký tự), có THẬT nguyên văn trên trang web khi fetch về, 0 link hỏng, 0 câu trích sai, 0 từ trí nhớ.
- `node scripts/kiem-nguon.mjs bac-thuoc-khoi-dau` phải in "✔ Nguồn đạt."
- kichban.json phải đảm bảo: title, genre: lich-su, suThat: true, mucTieuGiay: 450, fps: 30, 3 chương (nha-trieu-va-nam-viet, nha-han-thon-tinh, chinh-sach-cai-tri), 15 giây đầu kịch tính, ít nhất 3 khoảnh khắc đắt giá (mỗi chương giữa có ít nhất 1).

## Current Parent
- Conversation ID: 36989de8-8ee6-4dad-b3dd-ca288e04f8d9
- Updated: 2026-11-03T20:14:00Z

## Task Summary
- **What to build**: Khởi tạo video `bac-thuoc-khoi-dau`, viết `DE-BAI.md`, nghiên cứu và tạo `KE-HOACH.md` với mục nguồn chuẩn xác, viết kịch bản `kichban.json` chuẩn dây chuyền.
- **Success criteria**: `npm run kiem-nguon -- bac-thuoc-khoi-dau` đạt ✔ Nguồn đạt; kịch bản sẵn sàng cho kiểm chứng và M2 gen-voice.
- **Interface contracts**: `day-chuyen/SKILL.md`, `y-tuong-thanh-video/SKILL.md`, `the-loai/SKILL.md`.

## Key Decisions Made
- Slug: `bac-thuoc-khoi-dau`
- Thể loại: `lich-su`
- Cấu trúc: 3 chương: nha-trieu-va-nam-viet (~140s), nha-han-thon-tinh (~150s), chinh-sach-cai-tri (~160s)
- Giọng đọc: Thiện Minh
- Dàn ý kịch bản gồm 12 cảnh (mỗi cảnh 35–40s), mở đầu kịch tính trong 15s đầu.
- 3 khoảnh khắc đắt giá phân bố đều cả 3 chương: Triệu Đà khống chế Lạc tướng (Chương 1), Kinh thành Phiên Ngung thất thủ trong biển lửa (Chương 2), Hai Bà Trưng tế cờ khởi nghĩa tại Hát Môn (Chương 3).

## Artifact Index
- `.agents/teamwork/worker_m0_m1_bien_kich/DISPATCH.md` — Chỉ thị từ orchestrator
- `src/videos/bac-thuoc-khoi-dau/DE-BAI.md` — Đề bài và quyết định kỹ thuật
- `src/videos/bac-thuoc-khoi-dau/KE-HOACH.md` — Dàn ý phân cảnh & nguồn tra cứu thực tế (15 nguồn chuẩn, đã qua máy kiểm đạt 100%)
- `src/videos/bac-thuoc-khoi-dau/kichban.json` — Kịch bản chi tiết 3 chương (12 cảnh, 450s, 3 khoảnh khắc đắt giá)
- `.agents/teamwork/worker_m0_m1_bien_kich/progress.md` — Tiến độ thực hiện
- `.agents/teamwork/worker_m0_m1_bien_kich/handoff.md` — Báo cáo bàn giao 5 thành phần

## Change Tracker
- **Files modified**:
  + `src/videos/bac-thuoc-khoi-dau/DE-BAI.md`: Ghi nguyên văn đề bài & các quyết định kỹ thuật.
  + `src/videos/bac-thuoc-khoi-dau/KE-HOACH.md`: Dàn ý chi tiết 3 chương & 15 dòng nguồn chuẩn xác đối chiếu web.
  + `src/videos/bac-thuoc-khoi-dau/kichban.json`: Kịch bản 12 cảnh, 3 chương, 450s, 3 khoảnh khắc đắt giá.
- **Build status**: `npm run tsc` PASS, `node scripts/kiem-nguon.mjs bac-thuoc-khoi-dau` PASS (15/15 nguồn khớp 100%).
- **Pending issues**: Chuyển giao sang vai Kiểm chứng độc lập để lập `kiem-chung.json`.

## Quality Status
- **Build/test result**: `npm run tsc` exited 0; `node scripts/kiem-nguon.mjs bac-thuoc-khoi-dau` in "✔ Nguồn đạt."
- **Lint status**: PASS
- **Tests added/modified**: 15 câu trích nguồn được kiểm chứng tự động bằng script cổng.

## Loaded Skills
- **Source**: .agents/skills/day-chuyen/SKILL.md
- **Core methodology**: Quy trình dây chuyền tự động M0-M9, kiểm tra bằng cổng lệnh.
- **Source**: .agents/skills/y-tuong-thanh-video/SKILL.md
- **Core methodology**: Nghiên cứu web search, lập KE-HOACH.md, định dạng nguồn và câu trích có thật.
- **Source**: .agents/skills/the-loai/SKILL.md
- **Core methodology**: Thể loại lich-su (font Playfair, warm grade, bối cảnh cổ phong, không khí sử thi).
