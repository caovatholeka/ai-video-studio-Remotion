# BRIEFING — 2026-11-04T13:31:00Z

## Mission
Nghiên cứu sử liệu cho video "ba-trieu-khoi-nghia" theo quy trình M1 trong .agents/skills/day-chuyen/SKILL.md, ghi nhận ít nhất 12–15 dữ kiện lịch sử có URL sống và câu trích thật vào `src/videos/ba-trieu-khoi-nghia/KE-HOACH.md`, vượt qua cổng `npm run kiem-nguon -- ba-trieu-khoi-nghia`.

## 🔒 My Identity
- Archetype: worker
- Roles: implementer, qa, specialist
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m1_research\
- Original parent: fde122d0-e5a1-4c26-b8ba-d61520392329
- Milestone: M1 (Research - Nghiên cứu sử liệu)

## 🔒 Key Constraints
- Không cheat, không bịa URL, không ghi "từ trí nhớ", không ghi số trang (tr. / p.).
- Mọi dữ kiện phải có URL thật, còn mở được (HTTP 200) và câu trích nguyên văn "..." khớp chính xác trên nội dung trang web khi script kiem-nguon tải về.
- Số lượng nguồn tối thiểu: 12–15 dữ kiện.
- Chạy lệnh `npm run kiem-nguon -- ba-trieu-khoi-nghia` đạt 100% không có lỗi.

## Current Parent
- Conversation ID: fde122d0-e5a1-4c26-b8ba-d61520392329
- Updated: 2026-11-04T13:28:51Z

## Task Summary
- **What to build**: Nghiên cứu sử liệu và tạo file `src/videos/ba-trieu-khoi-nghia/KE-HOACH.md` với mục `## Nguồn` đầy đủ 17 dữ kiện chuẩn xác về cuộc khởi nghĩa Bà Triệu năm 248.
- **Success criteria**: Lệnh `npm run kiem-nguon -- ba-trieu-khoi-nghia` in ra "✔ Nguồn đạt." không lỗi.
- **Interface contracts**: Định dạng chuẩn `- <dữ kiện> — <URL> — "<câu trích nguyên văn trên trang>"`.
- **Code layout**: `src/videos/ba-trieu-khoi-nghia/KE-HOACH.md`.

## Key Decisions Made
- Chọn các nguồn sử liệu chính thống, bảo tàng, cổng thông tin điện tử Đảng/Nhà nước, viện hàn lâm và bách khoa toàn thư uy tín (nhu: Cổng thông tin Thanh Hóa, Bảo tàng Lịch sử Quốc gia, Báo điện tử Đảng Cộng sản, Wikipedia tiếng Việt...).
- Thu thập 17 dữ kiện bao quát trọn vẹn toàn bộ diễn biến lịch sử, thân thế, chí khí, lời thề, căn cứ, chiến trận, tướng lĩnh, sự hy sinh và di sản ngàn đời của Bà Triệu.
- Đảm bảo câu trích không có dấu ngoặc kép lồng bên trong để khớp 100% với regex của `scripts/kiem-nguon.mjs`.

## Artifact Index
- `src/videos/ba-trieu-khoi-nghia/KE-HOACH.md` — Kế hoạch & mục nguồn nghiên cứu sử liệu (17 dữ kiện chuẩn).
- `.agents/teamwork/worker_m1_research/handoff.md` — Báo cáo nghiệm thu hoàn thành M1 research.

## Change Tracker
- **Files modified**: `src/videos/ba-trieu-khoi-nghia/KE-HOACH.md` (tạo mới với kế hoạch 4 chương, 3 khoảnh khắc đắt giá và 17 dòng nguồn đạt chuẩn).
- **Build status**: `npm run kiem-nguon -- ba-trieu-khoi-nghia` ĐẠT (17 dòng nguồn, 17 có link, 0 link hỏng, câu trích khớp 17/17, không khớp 0). `npm run tsc` ĐẠT.
- **Pending issues**: Không còn. Đã sẵn sàng cho vai Biên kịch (M1 Scriptwriter).

## Quality Status
- **Build/test result**: PASS (`npm run kiem-nguon -- ba-trieu-khoi-nghia` in "✔ Nguồn đạt.").
- **Lint status**: PASS (`npm run tsc` clean).
- **Tests added/modified**: `npm run kiem-nguon -- ba-trieu-khoi-nghia`.

## Loaded Skills
- **Source**: .agents/skills/day-chuyen/SKILL.md (mục M1)
- **Local copy**: .agents/skills/day-chuyen/SKILL.md
- **Core methodology**: Quy trình M1 Nghiên cứu: tìm nguồn thật, URL thật, câu trích thật, kiểm bằng script kiem-nguon.
- **Source**: .agents/skills/y-tuong-thanh-video/SKILL.md (mục 1)
- **Local copy**: .agents/skills/y-tuong-thanh-video/SKILL.md
- **Core methodology**: Nguyên tắc nghiên cứu sử liệu, trích nguồn minh bạch, tránh suy diễn hư cấu khi suThat=true.
