# BRIEFING — 2026-11-04T09:38:15Z

## Mission
Thẩm định độc lập chất lượng 6 món kitThieu cho video `hai-ba-trung` (M3c), tạo `soat-kit.json` và thông qua cổng máy `npm run kiem-video -- hai-ba-trung --buoc=kit`.

## 🔒 My Identity
- Archetype: qa / implementer / specialist
- Roles: qa, implementer, specialist
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_soat_kit\
- Original parent: f7d8615f-7e5e-4f76-8dcc-7f5c6d231246
- Milestone: M3c (Soát kit)

## 🔒 Key Constraints
- Tuân thủ nguyên tắc trung thực tuyệt đối (Integrity Mandate): không làm giả kết quả kiểm định.
- Thẩm định trực quan qua ảnh chụp mẫu từng món (`out/hai-ba-trung/nhap/kit/*.png` và `kit-ghep.png`).
- Đánh giá theo đúng 4 tiêu chí `SOAT_KIT` (`scripts/lib/san.mjs`): `nhanRa`, `thoiKy`, `tiLe`, `loi`.
- `nguoiLam` và `nguoiSoat` phải là 2 agent khác nhau (`nguoiLam: "worker_hbt_ky_su_kit"`, `nguoiSoat: "worker_hbt_soat_kit"`).
- Cổng tự động bắt buộc vượt qua: `npm run kiem-video -- hai-ba-trung --buoc=kit` in `✔ Đạt: kit`.

## Current Parent
- Conversation ID: f7d8615f-7e5e-4f76-8dcc-7f5c6d231246
- Updated: not yet

## Task Summary
- **What to build**: Thẩm định 6 món kitThieu trong `phan-canh.json`: `trungNhi`, `thiSach`, `maVien`, `cung-dien-me-linh`, `dam-lay-lang-bac`, `co-khoi-nghia`.
- **Success criteria**: `out/hai-ba-trung/nhap/soat-kit.json` được tạo chuẩn xác, các cổng máy `kit` và `nhan-dien` in Đạt.
- **Interface contracts**: `scripts/lib/san.mjs`, `scripts/kiem-video.mjs`.
- **Code layout**: `src/kit/`, `out/hai-ba-trung/nhap/`.

## Key Decisions Made
- Đã xem trực tiếp và phân tích 6 ảnh kết xuất mẫu kit cùng ảnh ghép tổng thể.
- Tất cả 6 món đều đạt đầy đủ 4 tiêu chuẩn SOAT_KIT (nhanRa, thoiKy, tiLe, loi).
- Cổng kiểm định `npm run kiem-video -- hai-ba-trung --buoc=kit` và `npm run kiem-video -- hai-ba-trung --buoc=nhan-dien` đã thông qua thành công 100%.

## Artifact Index
- `out/hai-ba-trung/nhap/soat-kit.json` — file đánh giá soát kit M3c
- `.agents/teamwork/worker_hbt_soat_kit/handoff.md` — báo cáo bàn giao M3c
- `.agents/teamwork/worker_hbt_soat_kit/progress.md` — nhật ký tiến độ

## Change Tracker
- **Files modified**: out/hai-ba-trung/nhap/soat-kit.json
- **Build status**: PASS (`✔ Đạt: kit`, `✔ Đạt: nhan-dien`)
- **Pending issues**: none

## Quality Status
- **Build/test result**: PASS
- **Lint status**: clean
- **Tests added/modified**: none

## Loaded Skills
- **Source**: .agents/skills/day-chuyen/SKILL.md
- **Local copy**: loaded directly
- **Core methodology**: M3c Soát kit độc lập theo tiêu chí SOAT_KIT
