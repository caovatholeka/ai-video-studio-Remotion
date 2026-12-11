# BRIEFING — 2026-11-04T04:09:00Z

## Mission
Soát khung độc lập cho Chương 3 (chinh-sach-cai-tri) của video bac-thuoc-khoi-dau, tạo file out/bac-thuoc-khoi-dau/nhap/soat-khung/chinh-sach-cai-tri.json, đảm bảo 16 khung k301-k316 đạt chuẩn 5 tiêu chí và vượt qua cổng kiểm tra máy.

## 🔒 My Identity
- Archetype: qa / implementer
- Roles: qa, implementer
- Working directory: c:\Users\Admin\Documents\New folder\video-studio\.agents\teamwork\worker_m5_soat_khung_c3
- Original parent: 36989de8-8ee6-4dad-b3dd-ca288e04f8d9
- Milestone: M5 · Soát khung Chương 3 (chinh-sach-cai-tri)

## 🔒 Key Constraints
- Mọi thứ phải xác định theo frame.
- Tự kiểm tra bằng mắt (mở xem các ảnh khung k301-k316 và khung-ghep-chinh-sach-cai-tri.png).
- Chỉ dùng tài nguyên đã duyệt giấy phép.
- Font phải có dấu tiếng Việt.
- Không sửa bộ kit làm hỏng video cũ.
- nguoiDung và nguoiSoat phải là 2 agent khác nhau ("dao-dien-c3" và "soat-khung-c3").
- Đủ 16 khung k301 đến k316.
- Đánh giá đúng 5 tiêu chí: chu, bocCuc, nhanVat, khopLoi, dep.
- Timestamp của soat-khung/chinh-sach-cai-tri.json phải mới hơn các ảnh khung.

## Current Parent
- Conversation ID: 36989de8-8ee6-4dad-b3dd-ca288e04f8d9
- Updated: not yet

## Task Summary
- **What to build**: Kiểm tra 16 khung Chương 3 (`k301` đến `k316`), tạo file `out/bac-thuoc-khoi-dau/nhap/soat-khung/chinh-sach-cai-tri.json`, xác nhận cổng máy đạt yêu cầu.
- **Success criteria**: File soát khung đầy đủ 16 khung, hợp lệ, cổng kiểm tra `kiem-video --buoc=phan-canh,soat-khung` đạt, báo cáo `handoff.md`.
- **Interface contracts**: scripts/kiem-video.mjs, scripts/lib/san.mjs
- **Code layout**: src/videos/bac-thuoc-khoi-dau/khung/chinh-sach-cai-tri.json, out/bac-thuoc-khoi-dau/nhap/soat-khung/

## Key Decisions Made
- nguoiDung: "dao-dien-c3", nguoiSoat: "soat-khung-c3"
- Chạy lại anh-khung cho Chương 3 để cập nhật dấu vân tay đầy đủ cho k301..k316 trong van-tay.json.
- Đánh giá toàn bộ 16 khung k301..k316 đạt chuẩn 5 tiêu chí SOAT_KHUNG ("dat").

## Artifact Index
- out/bac-thuoc-khoi-dau/nhap/soat-khung/chinh-sach-cai-tri.json — file kết quả soát khung Chương 3
- .agents/teamwork/worker_m5_soat_khung_c3/handoff.md — báo cáo bàn giao công việc

## Change Tracker
- **Files modified**: out/bac-thuoc-khoi-dau/nhap/soat-khung/chinh-sach-cai-tri.json (created)
- **Build status**: pass (tsc: code 0, kiem-phan-canh: code 0, kiem-video c3: 0 lỗi)
- **Pending issues**: none

## Quality Status
- **Build/test result**: pass
- **Lint status**: 0 violations
- **Tests added/modified**: kiem-video --buoc=phan-canh,soat-khung

## Loaded Skills
- **Source**: .agents/skills/day-chuyen/SKILL.md (mục M5)
  - **Local copy**: not required
  - **Core methodology**: Độc lập soát từng khung theo 5 tiêu chí SOAT_KHUNG
- **Source**: .agents/skills/dao-dien-hinh-anh/SKILL.md (mục 8)
  - **Local copy**: not required
  - **Core methodology**: Kiểm tra thẩm mỹ, bố cục, nhân vật, chữ, độ khớp lời
