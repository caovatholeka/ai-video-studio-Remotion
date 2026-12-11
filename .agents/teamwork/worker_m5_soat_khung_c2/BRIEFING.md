# BRIEFING — 2026-11-04T04:11:30+07:00

## Mission
Soát khung hình Chương 2 ("nha-han-thon-tinh") cho video "bac-thuoc-khoi-dau" trong dây chuyền tự động day-chuyen M5, độc lập với đạo diễn chương 2.

## 🔒 My Identity
- Archetype: worker
- Roles: implementer, qa, specialist
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m5_soat_khung_c2
- Original parent: 36989de8-8ee6-4dad-b3dd-ca288e04f8d9
- Milestone: M5 (Soát khung)

## 🔒 Key Constraints
- nguoiDung và nguoiSoat phải là 2 tên khác nhau (nguoiDung: "dao-dien-c2", nguoiSoat: "soat-khung-c2").
- Đủ 16 khung k201 đến k216 không sót khung nào.
- Trả lời đúng các tiêu chí trong SOAT_KHUNG (chu, bocCuc, nhanVat, khopLoi, dep) = "dat" (hoặc mô tả chi tiết nếu có lỗi để đạo diễn sửa).
- Timestamp của file `out/bac-thuoc-khoi-dau/nhap/soat-khung/nha-han-thon-tinh.json` phải mới hơn các ảnh khung tương ứng.
- Tuyệt đối không gian lận, kiểm tra thực tế bằng hình ảnh.

## Current Parent
- Conversation ID: 36989de8-8ee6-4dad-b3dd-ca288e04f8d9
- Updated: 2026-11-04T04:11:30+07:00

## Task Summary
- **What to build**: File soát khung `out/bac-thuoc-khoi-dau/nhap/soat-khung/nha-han-thon-tinh.json` và handoff report.
- **Success criteria**: Cổng kiểm tra `npm run kiem-video -- bac-thuoc-khoi-dau --buoc=soat-khung` đạt yêu cầu cho chương 2.
- **Interface contracts**: `scripts/kiem-phan-canh.mjs` / `scripts/kiem-video.mjs`
- **Code layout**: `out/bac-thuoc-khoi-dau/nhap/soat-khung/nha-han-thon-tinh.json`

## Key Decisions Made
- Đã mở và kiểm tra trực tiếp bằng `view_file` cả 16 ảnh khung `k201.png` - `k216.png` và ảnh ghép `khung-ghep-nha-han-thon-tinh.png`.
- Đối chiếu kịch bản `kichban.json` (4 cảnh: `c2-de-che-han-vu-de`, `c2-loan-cung-dinh-nam-viet`, `c2-chien-hoa-nam-111-tcn`, `c2-chia-dat-chin-quan`).
- Xác nhận các tiêu chí `chu`, `bocCuc`, `nhanVat`, `khopLoi`, `dep` đều đạt.
- Tạo file `out/bac-thuoc-khoi-dau/nhap/soat-khung/nha-han-thon-tinh.json` với timestamp mới hơn các ảnh khung.
- Chạy cổng `npm run kiem-video -- bac-thuoc-khoi-dau --buoc=soat-khung`: Chương 2 hoàn toàn sạch lỗi (0 lỗi).

## Artifact Index
- `out/bac-thuoc-khoi-dau/nhap/soat-khung/nha-han-thon-tinh.json` — Kết quả soát khung chương 2
- `.agents/teamwork/worker_m5_soat_khung_c2/handoff.md` — Báo cáo nghiệm thu soát khung
- `.agents/teamwork/worker_m5_soat_khung_c2/progress.md` — Tiến độ công việc

## Change Tracker
- **Files modified**: `out/bac-thuoc-khoi-dau/nhap/soat-khung/nha-han-thon-tinh.json` (tạo mới file soát khung)
- **Build status**: Passed for chapter 2
- **Pending issues**: None for chapter 2

## Quality Status
- **Build/test result**: Pass (0 errors for nha-han-thon-tinh in `kiem-video --buoc=soat-khung`)
- **Lint status**: Clean JSON
- **Tests added/modified**: N/A

## Loaded Skills
- None
