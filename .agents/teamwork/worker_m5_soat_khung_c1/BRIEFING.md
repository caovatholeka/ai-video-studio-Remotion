# BRIEFING — 2026-11-04T04:16:30Z

## Mission
Soát độc lập 17 khung hình (k101 - k117) của Chương 1 (nha-trieu-va-nam-viet) trong video `bac-thuoc-khoi-dau`, xuất file `soat-khung/nha-trieu-va-nam-viet.json` và kiểm tra qua cổng M5 của dây chuyền tự động.

## 🔒 My Identity
- Archetype: qa / specialist
- Roles: qa, specialist, implementer
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m5_soat_khung_c1
- Original parent: 36989de8-8ee6-4dad-b3dd-ca288e04f8d9
- Milestone: M5 · Soát khung Chương 1

## 🔒 Key Constraints
- Người làm (`nguoiDung`) và Người soát (`nguoiSoat`) phải là 2 agent khác nhau (`dao-dien-c1` vs `soat-khung-c1`).
- Đủ 17 khung (k101 - k117).
- Đánh giá đúng 5 tiêu chí trong `SOAT_KHUNG` (`chu`, `bocCuc`, `nhanVat`, `khopLoi`, `dep`).
- Timestamp của file `soat-khung/nha-trieu-va-nam-viet.json` phải mới hơn các ảnh khung tương ứng.
- Không gian dối: phải kiểm tra thực tế ảnh và kịch bản.

## Current Parent
- Conversation ID: 36989de8-8ee6-4dad-b3dd-ca288e04f8d9
- Updated: 2026-11-04T04:16:30Z

## Task Summary
- **What to build**: File `out/bac-thuoc-khoi-dau/nhap/soat-khung/nha-trieu-va-nam-viet.json`
- **Success criteria**: Cổng `npm run kiem-video -- bac-thuoc-khoi-dau --buoc=soat-khung` in ✔ Đạt.
- **Interface contracts**: `scripts/kiem-video.mjs`, `scripts/lib/san.mjs`

## Key Decisions Made
- Kiểm tra toàn bộ 17 khung k101-k117 ở độ phân giải đầy đủ và ảnh ghép `khung-ghep-nha-trieu-va-nam-viet.png`.
- Chạy cập nhật ảnh khung cho Chương 1 để đồng bộ dấu vân tay `vanTay` giữa plan và `van-tay.json`.
- Xác nhận cả 17 khung đều đạt chất lượng hình ảnh, bố cục, nhân vật, khớp thuyết minh và thẩm mỹ.
- Xuất file `out/bac-thuoc-khoi-dau/nhap/soat-khung/nha-trieu-va-nam-viet.json` với timestamp mới nhất.

## Artifact Index
- `out/bac-thuoc-khoi-dau/nhap/soat-khung/nha-trieu-va-nam-viet.json` — Phiếu soát khung Chương 1
- `.agents/teamwork/worker_m5_soat_khung_c1/handoff.md` — Báo cáo nghiệm thu bàn giao M5

## Loaded Skills
- **Source**: `.agents/skills/day-chuyen/SKILL.md`
  - Core methodology: Dây chuyền tự động chia mốc M0-M9, mỗi mốc có cổng kiểm máy, người làm != người soát.
- **Source**: `.agents/skills/dao-dien-hinh-anh/SKILL.md`
  - Core methodology: Tự soát hình thật lòng theo 5 tiêu chí SOAT_KHUNG và các câu hỏi soát hình.

## Change Tracker
- **Files modified**: `out/bac-thuoc-khoi-dau/nhap/soat-khung/nha-trieu-va-nam-viet.json` (tạo mới file đánh giá soát khung Chương 1)
- **Build status**: PASS (`npm run tsc` && `npm run kiem-video -- bac-thuoc-khoi-dau --buoc=soat-khung`)
- **Pending issues**: none

## Quality Status
- **Build/test result**: PASS (soat-khung đạt, kiem-phan-canh đạt, tsc đạt)
- **Lint status**: clean
- **Tests added/modified**: không cần thêm mã test mới, dùng cổng kiểm định có sẵn
