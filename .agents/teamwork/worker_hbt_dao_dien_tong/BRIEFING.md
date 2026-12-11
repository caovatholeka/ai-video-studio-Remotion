# BRIEFING — 2026-11-04T09:16:00Z

## Mission
Xác định danh mục nhân vật, địa điểm và kitThieu trong phan-canh.json cho video `hai-ba-trung` (M3a), tuân thủ KN-028 và vượt qua cổng `kiem-video --buoc=nhan-dien`.

## 🔒 My Identity
- Archetype: dao_dien_tong
- Roles: implementer, qa, specialist
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_dao_dien_tong\
- Original parent: f7d8615f-7e5e-4f76-8dcc-7f5c6d231246
- Milestone: M3a (Đạo diễn tổng)

## 🔒 Key Constraints
- Mọi triển khai phải trung thực, không gian lận hay hardcode output.
- BẮT BUỘC tuân thủ KN-028: Cung điện các nhà nước khác nhau phải có place riêng biệt, chiến trường riêng biệt.
- Mỗi nhân vật một trang phục khác nhau, >= 2 dấu hiệu nhận diện.
- Vượt qua cổng tự động `npm run kiem-video -- hai-ba-trung --buoc=nhan-dien`.

## Current Parent
- Conversation ID: f7d8615f-7e5e-4f76-8dcc-7f5c6d231246
- Updated: not yet

## Task Summary
- **What to build**: Hoàn thiện `nhanVat`, `diaDiem`, `kitThieu` trong `src/videos/hai-ba-trung/phan-canh.json`.
- **Success criteria**: Cổng máy `npm run kiem-video -- hai-ba-trung --buoc=nhan-dien` in `✔ Đạt: nhan-dien`.
- **Interface contracts**: `src/videos/hai-ba-trung/phan-canh.json`, `scripts/kiem-phan-canh.mjs`, `scripts/kiem-video.mjs`.
- **Code layout**: `src/videos/hai-ba-trung/`

## Key Decisions Made
- Khai báo 8 nhân vật với trang phục độc nhất (không trùng lặp), mỗi nhân vật có ≥ 2 dấu hiệu nhận diện trực quan rõ rệt.
- Tuân thủ nghiêm ngặt quy tắc KN-028: `kinhDoMeLinh` dùng place riêng `cung-dien-me-linh` đưa vào `kitThieu`, tách biệt hoàn toàn khỏi `kinhDoLacDuong` (`cung-dien`).
- `chienTruongLangBac` dùng place riêng `dam-lay-lang-bac` đưa vào `kitThieu` để thể hiện đúng bối cảnh đầm lầy hiểm trở.
- Khai báo 6 món `kitThieu` đầy đủ thông tin `id`, `loai`, `ten`, `moTa`, `dungO`.

## Artifact Index
- `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_dao_dien_tong\DISPATCH.md` — Chỉ đạo nhiệm vụ
- `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_dao_dien_tong\progress.md` — Liveness & tiến độ
- `c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_hbt_dao_dien_tong\handoff.md` — Báo cáo nghiệm thu bàn giao M3a
- `c:\Users\Admin\Documents\New folder\video-studio\src\videos\hai-ba-trung\phan-canh.json` — Danh mục nhận diện, địa điểm, kit thiếu

## Change Tracker
- **Files modified**: `src/videos/hai-ba-trung/phan-canh.json` (cập nhật nhanVat, diaDiem, kitThieu)
- **Build status**: `npm run kiem-video -- hai-ba-trung --buoc=nhan-dien` PASSED (✔ Đạt: nhan-dien), `npm run tsc` PASSED
- **Pending issues**: Không còn lỗi nào ở bước nhan-dien

## Quality Status
- **Build/test result**: PASS (✔ Đạt: nhan-dien)
- **Lint status**: Clean (`npm run tsc` PASS)
- **Tests added/modified**: Automated gate passed

## Loaded Skills
- None (all referenced skills are system skills loaded from canonical paths)
