# BRIEFING — 2026-11-04T08:58:50Z

## Mission
Xác minh và kiểm chứng lịch sử từng câu thoại trong kịch bản video `hai-ba-trung` (M1), tạo `src/videos/hai-ba-trung/kiem-chung.json`, và thông qua cổng máy `npm run kiem-video -- hai-ba-trung --buoc=kich-ban`.

## 🔒 My Identity
- Archetype: worker
- Roles: implementer, qa, specialist
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_kiem_chung\
- Original parent: f7d8615f-7e5e-4f76-8dcc-7f5c6d231246
- Milestone: M1 (Kiểm chứng)

## 🔒 Key Constraints
- Tuyệt đối không gian lận (Integrity Mandate): không hardcode, không dummy facade.
- nguoiViet phải là `worker_hbt_bien_kich`, nguoiKiem phải là `worker_hbt_kiem_chung`.
- loai: `su-kien` hoặc `truyen-thuyet` (phải có nguon là URL trong mục Nguồn của KE-HOACH.md), hoặc `dan-chuyen` (cho dẫn, cảm xúc, hook). Tuyệt đối không dùng `hu-cau` vì suThat: true.
- Toàn bộ cues trong `kichban.json` phải được map chính xác 100% về text, canh, cue index.
- Vượt qua cổng `npm run kiem-video -- hai-ba-trung --buoc=kich-ban`.

## Current Parent
- Conversation ID: f7d8615f-7e5e-4f76-8dcc-7f5c6d231246
- Updated: 2026-11-04T08:55:09Z

## Task Summary
- **What to build**: File `src/videos/hai-ba-trung/kiem-chung.json` kiểm chứng từng câu của kịch bản `hai-ba-trung`.
- **Success criteria**: Lệnh `npm run kiem-video -- hai-ba-trung --buoc=kich-ban` in "✔ Đạt bước kich-ban", handoff.md hoàn chỉnh.
- **Interface contracts**: `scripts/kiem-video.mjs`, `scripts/kiem-nguon.mjs`, `day-chuyen/SKILL.md`.

## Key Decisions Made
- Phân loại chính xác 40 câu thoại: 30 câu `su-kien`, 4 câu `truyen-thuyet`, 6 câu `dan-chuyen` (mở đầu hook, cảm xúc, tri ân và CTA đăng ký kênh).
- Mọi câu `su-kien` và `truyen-thuyet` đều trỏ trực tiếp đến các link tài liệu Wikipedia/chính sử đã được kiểm tra tính hợp lệ và trích dẫn trong `KE-HOACH.md`.

## Artifact Index
- `src/videos/hai-ba-trung/kiem-chung.json` — file kiểm chứng kịch bản đối chiếu từng câu với nguồn.
- `handoff.md` — báo cáo bàn giao hoàn thành M1.

## Change Tracker
- **Files modified**: `src/videos/hai-ba-trung/kiem-chung.json` (tạo mới 40 bản ghi kiểm chứng câu).
- **Build status**: `npm run kiem-video -- hai-ba-trung --buoc=kich-ban` PASSED (code 0), `npm run tsc` PASSED (code 0).
- **Pending issues**: none

## Quality Status
- **Build/test result**: Pass ✔ Đạt: kich-ban
- **Lint status**: clean
- **Tests added/modified**: validation via kiem-video --buoc=kich-ban

## Loaded Skills
- **Source**: .agents/skills/day-chuyen/SKILL.md
- **Core methodology**: Pipeline tự động làm video bằng Remotion, M1 kiểm chứng đối chiếu từng câu với nguồn thật.
